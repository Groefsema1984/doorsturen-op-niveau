// Testvakken op het startscherm (app/schil.js, Sander 28-12): Digitaal en Economie zijn nog niet gelanceerd. Een tegel staat er
// alleen als de server dit apparaat een sleutel voor dat vak gaf. Voor alle anderen staat er niets, ook geen slotje.
// Draai: node tools/testvakkentest.mjs
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), POORT = 8797;
const web = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1', '--directory', root], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
let fouten = 0; const ok = (v, t) => { if (!v) fouten++; console.log((v ? '✓ ' : '✗ ') + t) };
const sl = { i: '00000000-0000-4000-8000-000000000000', t: 'gz_testsleutel_0123456789' };
const b = await chromium.launch();
// open het startscherm; bij = wat de server teruggeeft op 'vakkenbij'
async function start(opslag, bij = {}, zoek = '?winkel=1') {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }), p = await c.newPage(), js = [];
  p.on('pageerror', e => js.push(e.message));
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => {
    let d = {}; try { d = JSON.parse(r.request().postData() || '{}') } catch (e) {}
    return d.actie === 'vakkenbij' ? r.fulfill({ json: { ok: true, sleutels: bij }, headers: { 'access-control-allow-origin': '*' } }) : r.abort();
  });
  await p.addInitScript(o => { if (sessionStorage.getItem('klaar')) return; sessionStorage.setItem('klaar', '1'); localStorage.setItem('opn-groep', '6'); for (const k in o) localStorage.setItem(k, JSON.stringify(o[k])) }, opslag);
  await p.goto(`http://127.0.0.1:${POORT}/app/${zoek}`); await p.waitForSelector('.s-vak'); await p.waitForTimeout(1300);
  const tegels = await p.$$eval('.s-vakknop', l => l.map(x => x.dataset.v)), tekst = await p.innerText('#app');
  return { p, c, js, tegels, tekst };
}
const REK = { 'opn-vakken': { rekenen: 'https://rekenenopniveau.nl/' }, 'opn-koppel-sleutels': { rekenen: sl } };
const test = l => l.filter(x => x === 'digitaal' || x === 'economie');
try {
  let r = await start({});
  ok(!test(r.tegels).length && !/Digitaal|Economie/.test(r.tekst) && !r.js.length, 'zonder account: geen Digitaal en Economie'); await r.c.close();
  r = await start(REK);
  ok(!test(r.tegels).length && !/Digitaal|Economie/.test(r.tekst) && !r.js.length, 'gewoon gekoppeld account: geen Digitaal en Economie, ook geen slotje'); await r.c.close();
  r = await start({}, {}, '?winkel=1&gekoppeld=digitaal');
  ok(!test(r.tegels).length, 'zelf ?gekoppeld=digitaal typen helpt niet'); await r.c.close();
  r = await start(REK, { digitaal: sl, economie: sl });
  ok(test(r.tegels).length === 2 && r.tegels.length === new Set(r.tegels).size && !r.js.length, 'server geeft sleutels: beide tegels komen er vanzelf bij');
  ok(await r.p.$$eval('.s-vakknop[data-v=digitaal] img, .s-vakknop[data-v=economie] img', l => l.length === 2 && l.every(i => i.complete && i.naturalWidth > 0)), 'de tegels hebben hun eigen plaatje');
  await r.p.reload(); await r.p.waitForSelector('.s-vak');
  ok(test(await r.p.$$eval('.s-vakknop', l => l.map(x => x.dataset.v))).length === 2, 'na opnieuw openen staan ze er nog');
  const naar = await r.p.evaluate(() => ['digitaal', 'economie'].map(v => schilVakUrl(schilOpen()[v], false)));
  ok(naar.every((u, i) => u.startsWith('https://op-niveau.nl/' + ['digitaal', 'economie'][i] + '/') && u.includes('#opnk=')), 'het vak opent met de sleutel van dit kind');
  await r.p.goto(`http://127.0.0.1:${POORT}/app/?winkel=1&vg=economie~2~40~50.30.20~3`); await r.p.waitForSelector('.s-vak');
  ok(/Niveau 2/.test(await r.p.innerText('.s-vakknop[data-v=economie]')), 'terug uit het vak: de voortgang staat op de tegel');
  if (process.argv[2]) await r.p.screenshot({ path: process.argv[2], fullPage: true });
  await r.c.close();
} finally { await b.close(); web.kill() }
console.log(fouten ? `\nTestvakken: ${fouten} fout.` : '\nTestvakken: alles goed.');
process.exit(fouten ? 1 : 0);
