#!/usr/bin/env node
// Toets hervatten na herladen (Sander 1-1-2027): in de browser een niveautoets half maken, herladen, Verder kiezen.
// Controleert: sleutel opn-toets-bl bestaat na een antwoord, vraag "Verder met je toets?" na herladen, zelfde vraagnummer,
// Opnieuw beginnen wist de sleutel, Stoppen wist de sleutel, ouder dan 24 uur wordt genegeerd, en er staat geen naam in.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  // zoals de andere BL-tests: de app open zetten zonder account (BL_DICHT uit)
  if (p.endsWith('bl-gezin.js')) return r.end(fs.readFileSync(f, 'utf8').replace('BL_DICHT = true', 'BL_DICHT = false'));
  fs.createReadStream(f).pipe(r) });
let fout = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FOUT ') + m); if (!c) fout++ };
(async () => {
  await new Promise(r => srv.listen(0, r)); const poort = srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', e => { console.log('paginafout: ' + e.message); fout++ });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const url = `http://127.0.0.1:${poort}/begrijpend-lezen/`;
  await p.goto(url);
  // kind in groep 6 op niveau 4, klaar voor de niveautoets
  await p.evaluate(() => { B.groep = 6; B.niv = 4; B.instap = { d: '2027-01-01', g: 6, niv: 4 }; blBewaar() });
  await p.reload(); await p.waitForTimeout(300);
  await p.evaluate(() => startToets());
  const kies = async () => { await p.evaluate(() => { const k = document.querySelector('#blAntw .k-optie, #blTekst .klikbaar, #blTekst .bl-w, #blAntw button'); if (k) k.click() }); await p.waitForTimeout(80); await p.evaluate(() => { const v = document.querySelector('#blVerder'); if (v) v.click() }); await p.waitForTimeout(120) };
  await kies(); await kies();
  const x = await p.evaluate(() => JSON.parse(localStorage.getItem('opn-toets-bl') || 'null'));
  ok(x && x.soort === 'niveau' && x.i === 2 && x.rij.length >= 10, 'na 2 antwoorden staat de niveautoets bewaard (vraag 3 van ' + (x && x.rij.length) + ')');
  ok(x && !/naam|[A-Z][a-z]+ [A-Z]/.test(JSON.stringify(Object.keys(x))), 'geen naamveld in de bewaarde toets');
  await p.reload(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !!document.querySelector('#blHervatVerder') && /niveautoets/.test(document.body.innerText)), 'na herladen: "Verder met je toets?" over de niveautoets');
  await p.click('#blHervatVerder'); await p.waitForTimeout(200);
  const st = await p.evaluate(() => SES && { i: SES.i, modus: SES.modus, res: SES.res.length });
  ok(st && st.modus === 'toets' && st.i === 2 && st.res === 2, 'Verder: de toets gaat door bij vraag 3, met de 2 eerdere antwoorden');
  ok(await p.evaluate(() => document.querySelectorAll('.bl-stippen i.m').length === 2), 'de balk toont 2 gemaakte vragen (blauw)');
  await p.click('#blStop'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => localStorage.getItem('opn-toets-bl') === null), 'Stoppen wist de bewaarde toets');
  // opnieuw: bewaren, herladen, Opnieuw beginnen
  await p.evaluate(() => startToets()); await kies();
  await p.reload(); await p.waitForTimeout(400);
  await p.click('#blHervatOpnieuw'); await p.waitForTimeout(200);
  const st2 = await p.evaluate(() => SES && { i: SES.i, modus: SES.modus });
  ok(st2 && st2.modus === 'toets' && st2.i === 0, 'Opnieuw beginnen start de niveautoets bij vraag 1');
  // ouder dan 24 uur: geen vraag, sleutel weg
  await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('opn-toets-bl')); x.start = Date.now() - 25 * 3600 * 1000; localStorage.setItem('opn-toets-bl', JSON.stringify(x)) });
  await p.reload(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !document.querySelector('#blHervatVerder') && localStorage.getItem('opn-toets-bl') === null), 'ouder dan 24 uur: geen vraag en de sleutel is gewist');
  // afmaken: na de uitslag is de sleutel weg
  await p.evaluate(() => startToets());
  for (let n = 0; n < 40 && await p.evaluate(() => !!SES); n++) await kies();
  ok(await p.evaluate(() => !SES && localStorage.getItem('opn-toets-bl') === null), 'na de uitslag is de bewaarde toets gewist');
  // instaptoets: hervatten houdt de fase en de eerdere fouten vast
  await p.evaluate(() => { localStorage.removeItem('opn-toets-bl'); startInstap(4, 'a', []) }); await kies();
  await p.reload(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => /instaptoets/.test(document.body.innerText)), 'instaptoets: na herladen de vraag over de instaptoets');
  await p.click('#blHervatVerder'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => SES && SES.instap && SES.instap.fase === 'a' && SES.instap.niv === 4 && SES.i === 1), 'instaptoets gaat verder in dezelfde fase bij vraag 2');
  await b.close(); srv.close();
  console.log(fout ? fout + ' fouten' : 'Toets hervatten: alles goed');
  process.exit(fout ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
