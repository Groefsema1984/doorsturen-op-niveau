// Meldknop voor iedereen (thread 20, 14-12-2026): ook zonder gekoppelde app kan een kind of ouder "Klopt deze vraag
// niet?" gebruiken. Zonder koppeling gaat de melding anoniem naar de server: alleen app, vraagcode, vaste reden en de
// vraag zoals de app hem toonde. Geen tekstveld, niets wat het kind intypt.
// Gebruik: repo serveren (python3 -m http.server 8765), dan node tools/bl-meldtest.js 8765 /begrijpend-lezen/
const { chromium } = require('playwright');
const poort = process.argv[2] || 8765, pad = process.argv[3] || '/';
let f = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) f++ };
(async () => {
  const b = await chromium.launch(); const c = await b.newContext(); const verstuurd = [];
  await c.route(u => !u.href.startsWith(`http://127.0.0.1:${poort}`), r => {
    if (/functions\/v1\/teller/.test(r.request().url())) { verstuurd.push(r.request().postData()); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' }) }
    return r.abort() });
  const p = await c.newPage(); const fouten = []; p.on('pageerror', e => fouten.push(e.message));
  await p.goto(`http://127.0.0.1:${poort}${pad}?schil=0`); await p.waitForTimeout(1200);
  const r = await p.evaluate(() => ({ kan: !/blGekoppeld/.test(blMeldKan.toString()), heeft: typeof blMeldAnoniem === 'function',
    gezin: typeof blGekoppeld === 'function' && blGekoppeld() }));
  ok(r.heeft, 'blMeldAnoniem bestaat');
  ok(r.kan, 'zonder koppeling mag de meldknop er staan');
  ok(!r.gezin, 'test draait zonder koppeling');
  await p.evaluate(() => blMeldAnoniem({ t: 'melding', vc: 'vq:test1', sj: 'x|mk', ld: 'x', niv: 3, reden: 'taal', vraag: 'Een vraag', opties: 'a | b', juist: 'a', gegeven: 'GETYPT-DOOR-KIND' }));
  await p.waitForTimeout(500);
  const m = verstuurd.length ? JSON.parse(verstuurd[0]) : {};
  ok(verstuurd.length === 1 && m.actie === 'melding' && m.reden === 'taal' && m.vc === 'vq:test1' && m.app && m.app !== 'onbekend', 'melding anoniem naar de server (app ' + m.app + ')');
  ok(!JSON.stringify(m).includes('GETYPT') && Object.keys(m).every(k => ['actie', 'app', 'vc', 'sj', 'ld', 'niv', 'reden', 'vraag', 'opties'].includes(k)), 'niets wat het kind intypt en geen andere gegevens');
  ok(!fouten.length, 'geen fouten in de app' + (fouten.length ? ': ' + fouten[0] : ''));
  await b.close(); console.log(f ? `${f} fout(en)` : 'Meldknoptest geslaagd'); process.exit(f ? 1 : 0);
})();
