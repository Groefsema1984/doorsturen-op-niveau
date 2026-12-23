// Weekoverzicht voor de ouder (23-12-2026): Begrijpend Lezen stuurt per beantwoorde vraag één telsignaal {t:'oefen', goed}
// mee met sync2, en houdt de oefentijd per dag bij in B.tijd. Gebruik: node tools/bl-weektellingtest.js [poort]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const poort = +(process.argv[2] || 8797);
let goed = 0, fout = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); c ? goed++ : fout++ };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(poort), '--bind', '127.0.0.1'], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch(); const c = await b.newContext();
  const verzoeken = [];
  await c.route(u => !u.href.startsWith(`http://127.0.0.1:${poort}`), r => {
    const url = r.request().url();
    if (/functions\/v1\//.test(url)) {
      let d = {}; try { d = JSON.parse(r.request().postData() || '{}') } catch (e) { }
      verzoeken.push(d);
      return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ toegang: { ok: true }, verwerkt: (d.events || []).map(e => e.eid), staat: null }) });
    }
    return r.abort();
  });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${poort}/begrijpend-lezen/`); await p.waitForTimeout(1200);
  const aan = await p.evaluate(() => typeof blGzAan === 'function' && blGzAan());
  ok(aan, 'koppeling met de server staat aan');
  // niet gekoppeld: geen telsignaal
  await p.evaluate(() => { B.gezin = null; blTel(true) });
  ok(await p.evaluate(() => !(B.ev || []).length), 'niet gekoppeld: geen telsignaal');
  await p.evaluate(() => { B.gezin = { id: 'test-id', code: 'test-code', toegang: { ok: true } }; blTel(true); blTel(false) });
  const ev = await p.evaluate(() => B.ev);
  ok(ev.length === 2 && ev[0].t === 'oefen' && ev[0].goed === true && ev[1].goed === false, 'twee telsignalen (goed en fout)');
  ok(ev.every(e => Object.keys(e).sort().join() === 'eid,goed,t,tijd'), 'telsignaal bevat alleen t, goed, eid en tijd');
  await p.evaluate(() => blGzSync()); await p.waitForTimeout(300);
  const s = verzoeken.filter(d => d.actie === 'sync2' && (d.events || []).length).pop();
  ok(s && s.events.length === 2 && s.events.every(e => e.t === 'oefen'), 'sync2 stuurt de telsignalen mee');
  ok(s && !('ev' in s.staat) && !('gezin' in s.staat), 'de staat zelf bevat geen wachtrij en geen koppelgegevens');
  ok(await p.evaluate(() => (B.ev || []).length === 0), 'na verwerken is de wachtrij leeg');
  // oefentijd: telt alleen als het kind bezig is
  await p.evaluate(() => { SES = SES || {}; document.dispatchEvent(new Event('pointerdown')) });
  await p.waitForTimeout(15800);
  const d = await p.evaluate(() => B.tijd && B.tijd[blDag()]);
  ok(d === 15, 'oefentijd van vandaag in B.tijd: ' + d + ' s');
  // samenvoegen met de server: per dag het grootste getal
  await p.evaluate(() => { B.tijd = { '2026-12-20': 300 }; B.upd = 1; blGzNeemOver({ upd: 2, tijd: { '2026-12-20': 120, '2026-12-21': 60 } }) });
  const t = await p.evaluate(() => B.tijd);
  ok(t['2026-12-20'] === 300 && t['2026-12-21'] === 60, 'samenvoegen: per dag het grootste getal');
  ok(!errs.length, 'geen scriptfouten' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close(); srv.kill();
  console.log(`bl-weektellingtest: ${goed} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
})();
