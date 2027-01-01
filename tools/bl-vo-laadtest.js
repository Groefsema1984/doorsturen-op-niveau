// Begrijpend Lezen · browsertest: de VO-inhoud (bl-teksten-vo.js) wordt alleen geladen als het kind die nodig heeft.
// Gebruik: node tools/bl-vo-laadtest.js (start zelf een server)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
let fouten = 0; const ok = (v, t) => { if (!v) { fouten++; console.log('✗ ' + t) } else console.log('✓ ' + t) };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', '8792', '--bind', '127.0.0.1'], { cwd: path.join(__dirname, '..'), stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch(); const errs = [];
  const pagina = async (url, opslag) => {
    const ctx = await b.newContext(), p = await ctx.newPage(), vo = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('request', r => { if (/bl-teksten-vo\.js/.test(r.url())) vo.push(r.url()) });
    await p.route(/supabase|google|unsplash/, r => r.abort());
    // zonder account is de app dicht; voor de test openen we hem (zoals de andere browsertests)
    await p.route('**/bl-gezin.js*', async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()).replace('BL_DICHT = true', 'BL_DICHT = false') }) });
    if (opslag) await ctx.addInitScript(o => { if (!localStorage.getItem('opn-bl')) localStorage.setItem('opn-bl', o) }, JSON.stringify(opslag));
    await p.goto('http://127.0.0.1:8792/begrijpend-lezen/index.html' + (url || '')); await p.waitForTimeout(800);
    return { p, vo, ctx };
  };
  // 1. groep 5 kiezen: geen VO-bestand
  let { p, vo, ctx } = await pagina();
  ok(await p.$$eval('#blGroepKies option', os => os.some(o => o.value === '15')), 'groepkeuze toont ook havo/vwo, zonder dat de VO-teksten geladen zijn');
  await p.selectOption('#blGroepKies', '5'); await p.click('#blGroepOk'); await p.waitForTimeout(500);
  if (await p.$('#blMeteen')) await p.click('#blMeteen');
  ok(!vo.length && !(await p.evaluate(() => !!globalThis.BL_VO)), 'groep 5: bl-teksten-vo.js niet geladen');
  ok(await p.evaluate(() => BL_TEKSTEN.every(t => t.niv <= 6)), 'groep 5: alleen teksten van groep 3-8 in het geheugen');
  await ctx.close();
  // 2. klas 1 kiezen: eerst laden, dan de instaptoets-keuze
  ({ p, vo, ctx } = await pagina());
  await p.selectOption('#blGroepKies', '9'); await p.click('#blGroepOk');
  await p.waitForFunction(() => !document.getElementById('blGroepOk'), null, { timeout: 10000 }).catch(() => {});
  ok(vo.length === 1 && await p.evaluate(() => !!globalThis.BL_VO && BL_TEKSTEN.some(t => t.niv === 7)), 'klas 1 gekozen: VO-teksten geladen');
  ok(!!(await p.$('#blInstap')) || !!(await p.$('#blMeteen')), 'klas 1: daarna gewoon de instaptoets-keuze');
  await ctx.close();
  // 3. bewaarde klas 3 havo: VO-bestand meteen bij het openen, vóór bl.js
  ({ p, vo, ctx } = await pagina('', { v: 1, groep: 11, niv: 9, hoogst: 9, klaar: {}, vh: {}, micro: {}, dagen: [], toets: [], instap: { d: '2026-12-14', g: 11, niv: 9 } }));
  ok(vo.length === 1, 'bewaarde klas: VO-bestand meteen geladen');
  ok(await p.evaluate(() => !!document.querySelector('[data-b]') || /Oefenexamen|examen/i.test(document.body.textContent)), 'bewaarde klas: overzicht met examenbegrippen');
  ok(await p.evaluate(() => !!document.querySelector('[data-sv]')), 'eerste scherm: ook de aanvullingen (Leer samenvatten) staan er meteen');
  await ctx.close();
  // 4. via het account binnengekomen VO-niveau: overzicht laadt eerst de VO-teksten
  ({ p, vo, ctx } = await pagina('', { v: 1, groep: 6, niv: 4, hoogst: 4, klaar: {}, vh: {}, micro: {}, dagen: [], toets: [], instap: { d: '2026-12-14', g: 6, niv: 4 } }));
  await p.evaluate(() => { B.groep = 15; B.niv = 10; B.hoogst = 10; thuis() }); await p.waitForTimeout(800);
  ok(vo.length === 1 && await p.evaluate(() => !!globalThis.BL_VO), 'VO-niveau via account: VO-teksten geladen bij het overzicht');
  ok(await p.evaluate(() => BL_TEKSTEN.some(t => t.niv === 10) && !!document.querySelector('#app h1, #app h2')), 'VO-niveau via account: overzicht getekend');
  await ctx.close();
  // 4b. groep 8 (niveau 6): VO-bestand meteen, zodat de niveautoets naar klas 1 en de instaptoets verder kunnen (kwaliteitscontrole 1-1-2027)
  ({ p, vo, ctx } = await pagina('', { v: 1, groep: 8, niv: 6, hoogst: 6, klaar: {}, vh: {}, micro: {}, dagen: [], toets: [], instap: { d: '2026-12-14', g: 8, niv: 6 } }));
  ok(vo.length === 1, 'groep 8: VO-bestand meteen geladen');
  const g8 = await p.evaluate(() => { BL_TEKSTEN.filter(t => !t.toets && t.niv === 6).forEach(t => B.klaar[t.id] = 5);
    B.nv = { 6: {} }; routeStand().forEach(x => B.nv[6][x.vh] = '1111111111');
    const kt = kanToets(); blOefentoets(); return { kt, knop: !!document.getElementById('blToets'), instap7: !!instapTekst(7) } });
  ok(g8.kt && g8.knop, 'groep 8: alles gelezen en 10 van de 10 goed, dan gaat de niveautoets open');
  ok(g8.instap7, 'groep 8: de instaptoets kan door naar de tekst van klas 1');
  await ctx.close();
  // 5. demo: VO meteen mee (de demo kan elke groep tonen)
  ({ p, vo, ctx } = await pagina('?demo=1'));
  ok(vo.length === 1, 'demo: VO-bestand meteen geladen');
  await ctx.close();
  ok(!errs.length, 'geen JavaScript-fouten ' + errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten ? `\n${fouten} test(s) mislukt` : '\nVO-inhoud laadt alleen als het nodig is'); process.exit(fouten ? 1 : 0);
})();
