// Dagelijkse rooktest van de schooldemo (op-niveau.nl/scholen/demo), op de ECHTE websites en server.
// Doel: een fout zien vóór een schoolleider hem ziet. Er wordt niets aangemaakt of gewijzigd en er zijn geen geheimen nodig:
// alleen een verzonnen democode (telt 1x per dag mee in de rem), één korte zin voor de voorleesstem en alleen-lezen.
// Controleert:
//  1. de demopagina, al haar links, plaatjes en scripts, en het voorbeeldfilmpje per vak
//  2. elk vak: de pagina en de scripts die hij laadt
//  3. de server: democode nakijken, demoklas, voorleesstem (ook of de daglimiet niet vol is)
//  4. in een echte browser: demopagina meldt een onbekende code, voorbeelddashboards openen zonder code
//  5. Rekenen: bij elk leerdoel klopt de laatste stap van de uitwerking met het goede antwoord
// Gebruik: node tools/demo-rooktest.mjs   (Playwright nodig: npm i --no-save playwright && npx playwright install chromium)
const SITE = 'https://op-niveau.nl/scholen/demo/';
const SERVER = 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/';
const NEP_CODE = 'ZZZZ-ZZZ2';   // verzonnen code die de server niet kent
let fouten = 0;
const ok = (v, t) => { console.log((v ? '✓ ' : '✗ ') + t); if (!v) fouten++; };
async function stap(naam, fn) { try { await fn(); } catch (e) { ok(false, naam + ': ' + (e.message || e)); } }
async function status(u) {
  for (let i = 0; i < 3; i++) {
    try { let r = await fetch(u, { method: 'HEAD', redirect: 'follow' }); if (r.status === 405) r = await fetch(u, { redirect: 'follow' }); return r.status; }
    catch (e) { if (i === 2) return 'geen verbinding'; await new Promise(z => setTimeout(z, 2000)); }
  }
}
const adressen = (html, basis) => [...html.matchAll(/(?:href|src|poster)="([^"#]+)/g)].map(m => m[1])
  .filter(u => !/^(mailto:|tel:|data:|javascript:)/.test(u)).map(u => new URL(u, basis).href);
async function post(pad, body, origin) {
  const r = await fetch(SERVER + pad, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8', origin }, body: JSON.stringify(body) });
  let j = null; try { j = await r.json(); } catch (e) {}
  return { status: r.status, j };
}

let demoHtml = '';
await stap('demopagina', async () => {
  const r = await fetch(SITE); demoHtml = await r.text();
  ok(r.status === 200 && /democode/i.test(demoHtml), `demopagina laadt (HTTP ${r.status})`);
  const lijst = [...new Set(adressen(demoHtml, SITE))];
  const kapot = [];
  for (const u of lijst) { const s = await status(u); if (s !== 200) kapot.push(u + ' (' + s + ')'); }
  ok(!kapot.length, `demopagina: ${lijst.length} links, plaatjes en scripts bereikbaar` + (kapot.length ? ': ' + kapot.join(', ') : ''));
});

await stap('filmpjes', async () => {
  const bron = new URL('../../uitleg/films/', SITE).href, lijst = await (await fetch(bron + 'films.json')).json();
  const vakken = [...new Set(lijst.map(f => f.vak))], kapot = [];
  for (const vak of vakken) {
    const f = lijst.find(x => x.vak === vak);
    for (const ext of ['.mp4', '.vtt', '-poster.jpg']) { const u = bron + vak + '/' + f.id + ext, s = await status(u); if (s !== 200) kapot.push(u + ' (' + s + ')'); }
  }
  ok(!kapot.length, `filmpjes: voorbeeld van ${vakken.length} vakken compleet` + (kapot.length ? ': ' + kapot.join(', ') : ''));
});

await stap('vakken', async () => {
  const vakken = [...new Set([...demoHtml.matchAll(/data-vak="([^"]+)"/g)].map(m => m[1]))];
  ok(vakken.length >= 10, `vakken: ${vakken.length} vakken op de demopagina`);
  for (const u of vakken) {
    const r = await fetch(u + (u.includes('?') ? '&' : '?') + 'schil=1'), html = await r.text();
    const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => new URL(m[1], u).href).filter(x => !/googletagmanager|plausible/.test(x));
    const kapot = [];
    for (const s of scripts) { const st = await status(s); if (st !== 200) kapot.push(s.replace(/^https:\/\/[^/]+/, '') + ' (' + st + ')'); }
    ok(r.status === 200 && scripts.length > 0 && !kapot.length, `vak ${new URL(u).host}${new URL(u).pathname}: pagina en ${scripts.length} scripts` + (kapot.length ? ': ' + kapot.join(', ') : ''));
  }
});

await stap('server', async () => {
  const c = await post('app?app=rekenen', { actie: 'democheck', code: NEP_CODE }, 'https://op-niveau.nl');
  ok(c.status === 200 && c.j && c.j.ok && c.j.geldig === false, `server: democode nakijken werkt (HTTP ${c.status})`);
  const k = await post('app?app=rekenen', { actie: 'demoklas', democode: NEP_CODE }, 'https://rekenenopniveau.nl');
  ok(k.status === 404 && k.j && k.j.ok === false, `server: demoklas weigert een onbekende code (HTTP ${k.status})`);
  const vast = await post('stem', { taal: 'nl', t: 'Goed zo!' }, 'https://rekenenopniveau.nl');
  ok(vast.status === 200 && vast.j && vast.j.ok && /^https:\/\//.test(vast.j.url || ''), `voorleesstem: opgenomen zin komt terug (HTTP ${vast.status})`);
  if (vast.j && vast.j.url) { const s = await status(vast.j.url); ok(s === 200, `voorleesstem: geluidsbestand te downloaden (HTTP ${s})`); }
  // Een nieuwe zin per dag (± 25 tekens): alleen zo zien we of de daglimiet vol is. Dan lezen alle apps met de computerstem voor.
  const d = new Date(), zin = `Controle van ${d.getUTCDate()}-${d.getUTCMonth() + 1}-${d.getUTCFullYear()}.`;
  const nieuw = await post('stem', { taal: 'nl', t: zin }, 'https://rekenenopniveau.nl');
  ok(nieuw.status === 200 && nieuw.j && nieuw.j.ok, nieuw.status === 429 || (nieuw.j && nieuw.j.fout === 'vol')
    ? 'voorleesstem: DAGLIMIET VOL, de apps lezen nu met de computerstem voor'
    : `voorleesstem: nieuwe zin opnemen lukt (HTTP ${nieuw.status})`);
});

let chromium = null;
try { ({ chromium } = await import('playwright')); } catch (e) { ok(false, 'browser: Playwright ontbreekt'); }
if (chromium) {
  const b = await chromium.launch();
  await stap('browser: demopagina', async () => {
    const p = await b.newPage(), fout = []; p.on('pageerror', e => fout.push(e.message));
    await p.goto(SITE, { waitUntil: 'networkidle' });
    await p.fill('#dmCode', NEP_CODE); await p.click('#dmStart');
    await p.waitForFunction(() => /onbekend of verlopen/.test(document.getElementById('dmUitleg').textContent), null, { timeout: 15000 });
    ok(true, 'browser: demopagina meldt een onbekende democode');
    const films = await p.$$eval('.dm-vakfilm', a => a.length);
    ok(films >= 1, `browser: ${films} voorbeeldfilmpjes op de pagina`);
    ok(!fout.length, 'browser: geen scriptfouten op de demopagina' + (fout.length ? ': ' + fout.join('; ') : ''));
    await p.close();
  });
  await stap('browser: dashboards', async () => {
    const p = await b.newPage(), fout = []; p.on('pageerror', e => fout.push(e.message));
    await p.goto('https://rekenenopniveau.nl/uwschool/#docent-voorbeeld', { waitUntil: 'networkidle' });
    await p.waitForFunction(() => /verzonnen leerlingen/.test(document.body.textContent), null, { timeout: 15000 });
    ok(true, 'browser: voorbeeld leerkrachtdashboard opent zonder code');
    await p.goto('https://rekenenopniveau.nl/kwaliteit/?demo#overzicht', { waitUntil: 'networkidle' });
    await p.waitForFunction(() => /verzonnen gegevens/.test(document.body.textContent), null, { timeout: 15000 });
    ok(true, 'browser: voorbeeld kwaliteitsdashboard opent zonder code');
    ok(!fout.length, 'browser: geen scriptfouten in de dashboards' + (fout.length ? ': ' + fout.join('; ') : ''));
    await p.close();
  });
  await stap('Rekenen: antwoorden', async () => {
    const p = await b.newPage();
    await p.goto('https://rekenenopniveau.nl/', { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      let n = 0; const mis = [];
      for (const ld of LDS) for (let k = 0; k < 3; k++) {
        let it, s; try { it = maakItem(ld.id, { vorm: 'open', bron: 'toets' }); } catch (e) { continue; }
        if (!ld.stappen || typeof it.antw !== 'number') continue;
        try { s = ld.stappen(it.v); } catch (e) { continue; }
        const w = s && s.length && s[s.length - 1][1]; if (typeof w !== 'number') continue; n++;
        if (Math.abs(w - it.antw) > 1e-6) mis.push(ld.id + ': uitwerking ' + w + ', antwoord ' + it.antw);
      }
      return { n, mis };
    });
    ok(r.n > 500 && !r.mis.length, `Rekenen: ${r.n} opgaven, uitwerking en antwoord gelijk` + (r.mis.length ? ': ' + r.mis.slice(0, 10).join('; ') : ''));
    await p.close();
  });
  await b.close();
}
console.log(fouten ? `\ndemo-rooktest: ${fouten} fout(en)` : '\ndemo-rooktest: schooldemo werkt');
process.exit(fouten ? 1 : 0);
