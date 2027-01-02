#!/usr/bin/env node
// Voortgang naar het startscherm (melding App Store 2-1-2027): na Stoppen bij de instaptoets gaat er geen vg= mee,
// zodat de tegel "Gratis instaptoets" blijft. Met een uitslag, een gelezen tekst of het overslaan van de instaptoets wel.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  if (p.endsWith('bl-gezin.js')) return r.end(fs.readFileSync(f, 'utf8').replace('BL_DICHT = true', 'BL_DICHT = false'));
  fs.createReadStream(f).pipe(r) });
let fout = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FOUT ') + m); if (!c) fout++ };
(async () => {
  await new Promise(r => srv.listen(0, r)); const poort = srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', e => { console.log('paginafout: ' + e.message); fout++ });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await p.goto(`http://127.0.0.1:${poort}/begrijpend-lezen/`);
  const r = await p.evaluate(() => { const u = {};
    B = Object.assign(blLeeg(), { groep: 8, niv: 6 }); startInstap(6, 'a', []); document.querySelector('#blStop') && document.querySelector('#blStop').click();
    u.gestopt = blStartUrl();
    B = Object.assign(blLeeg(), { groep: 8, niv: 6, instap: { d: '2027-01-02', g: 8, niv: 6 } }); u.uitslag = blStartUrl();
    B = Object.assign(blLeeg(), { groep: 8, niv: 6, instap: { d: '2027-01-02', g: 8, niv: 6, overgeslagen: true } }); u.over = blStartUrl();
    B = Object.assign(blLeeg(), { groep: 8, niv: 6, klaar: { 'n6-ru-1': 3 } }); u.oud = blStartUrl();
    return u });
  ok(!/[?&]vg=/.test(r.gestopt), 'instaptoets gestopt zonder uitslag: geen voortgang naar het startscherm (' + r.gestopt + ')');
  ok(/[?&]vg=lezen~6~/.test(r.uitslag), 'met een uitslag van de instaptoets: wel voortgang');
  ok(/[?&]vg=lezen~6~/.test(r.over), 'instaptoets overgeslagen: wel voortgang');
  ok(/[?&]vg=lezen~6~/.test(r.oud), 'al een tekst gelezen (van vóór de instaptoets): wel voortgang');
  await b.close(); srv.close();
  console.log(fout ? fout + ' fouten' : 'Voortgang naar het startscherm klopt');
  process.exit(fout ? 1 : 0);
})();
