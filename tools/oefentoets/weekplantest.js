// Weekplan in de uitslag (keuring 16, 28-12): vakken om en om, weken op papier op volgorde 1..n, vinkjes blijven bewaard.
// Draait met een eigen kleine server op de repo-map.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end() } else { r.writeHead(200, { 'Content-Type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(d) } }) });
let fout = 0; const ok = (b, t) => { if (!b) { fout++; console.error('FOUT: ' + t) } };
srv.listen(0, async () => {
  const url = 'http://localhost:' + srv.address().port + '/oefentoets-groep-8/?app=1&uitslag=1';
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }), err = [];
  p.on('pageerror', e => err.push(e.message));
  await p.goto(url.replace('&uitslag=1', ''));
  // nep-uitslag: van elk onderdeel de eerste helft fout, zodat er oefenpunten zijn
  await p.evaluate(() => {
    const V = OT_VRAGEN, d = { 1: { tijd: 60000, a: V.rekenen.map(() => null) }, 2: { tijd: 60000, a: [] } };
    V.lezen.teksten.forEach(t => t.vragen.forEach(() => d[2].a.push(null))); V.taal.forEach(() => d[2].a.push(null));
    const per = od => ({ basis: [0, 1], pittig: [0, 1], punten: od === 'rekenen' ? ['R1', 'R2', 'R3'] : od === 'lezen' ? ['L1', 'L2'] : ['T1', 'T2', 'T3'] });
    d[1].per = { rekenen: per('rekenen') }; d[2].per = { lezen: per('lezen'), taal: per('taal') };
    localStorage.setItem('opn-ot8-uitslag', JSON.stringify({ t: Date.now(), d })); localStorage.removeItem('opn-ot8-plan');
  });
  await p.goto(url); await p.waitForSelector('#otWeekplan');
  const vak = await p.$$eval('#otWeekplan .ot-dag span', x => x.map(s => s.textContent.split('·')[1].trim()));
  ok(vak.length === 16, 'standaard 4 weken x 4 dagen, nu ' + vak.length);
  let blok = 0; for (let i = 1; i < 8; i++) if (vak[i] === vak[i - 1]) blok++;
  ok(blok === 0, 'eerste ronde wisselt de vakken af: ' + vak.slice(0, 8).join(', '));
  await p.check('#otWeekplan input[data-dag="2"]'); await p.selectOption('#otDagen', '3');
  await p.goto(url); await p.waitForSelector('#otWeekplan');
  ok(await p.$eval('#otDagen', x => x.value) === '3', 'keuze dagen bewaard');
  ok(await p.$eval('#otWeekplan input[data-dag="2"]', x => x.checked), 'vinkje bewaard');
  // op papier: de weken op volgorde (van boven naar beneden, links naar rechts)
  await p.setViewportSize({ width: 794, height: 1123 }); await p.emulateMedia({ media: 'print' });
  const pos = await p.$$eval('#otWeekplan .ot-week', x => x.map(w => { const r = w.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.left), w.querySelector('.ot-weekkop').textContent] }));
  const leesvolgorde = pos.slice().sort((a, c) => a[0] - c[0] || a[1] - c[1]).map(x => x[2]);
  ok(leesvolgorde.every((t, i) => t === 'Week ' + (i + 1)), 'weken op papier op volgorde: ' + leesvolgorde.join(', '));
  ok(!err.length, 'geen fouten op de pagina: ' + err.join('; '));
  await b.close(); srv.close();
  if (fout) process.exit(1); console.log('weekplan: vakken om en om, weken op volgorde, keuzes bewaard');
});
