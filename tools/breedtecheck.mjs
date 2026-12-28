// Startscherm van de app (op-niveau.nl/app): op telefoon, iPad en tablet staand en liggend mag niets
// rechts uit beeld lopen. Alle vakken staan open, zodat elke tegel meedoet.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const POORT = 8823;
const web = spawn('python3', ['-m', 'http.server', String(POORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const bron = (await import('node:fs')).readFileSync(path.join(root, 'app/schil.js'), 'utf8');
const vakken = {};
for (const m of bron.matchAll(/\{ id: '([a-z]+)'[^}]*?url: '(https:\/\/[^']+)'/g)) vakken[m[1]] = m[2];
const MATEN = [[390, 844, 'telefoon'], [768, 1024, 'iPad staand'], [800, 1280, 'tablet staand'], [820, 1180, 'iPad Air staand'], [1024, 768, 'iPad liggend'], [1280, 800, 'laptop']];
let fouten = 0;
const browser = await chromium.launch();
try {
  for (const [w, h, naam] of MATEN) {
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    await p.addInitScript(v => { localStorage.setItem('opn-vakken', JSON.stringify(v)); /* testvakken staan er alleen met een sleutel */ localStorage.setItem('opn-koppel-sleutels', JSON.stringify(Object.fromEntries(['digitaal', 'economie'].map(k => [k, { i: '00000000-0000-4000-8000-000000000000', t: 'gz_testsleutel_0123456789' }])))); localStorage.setItem('opn-groep', '6'); }, vakken);
    await p.goto(`http://127.0.0.1:${POORT}/app/?winkel=1`);
    await p.waitForSelector('.s-vak');
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const uit = [...document.querySelectorAll('.s-vak, .s-ring, .s-ringen, .s-slimgroot, .s-kerst')]
        .filter(e => e.getBoundingClientRect().right > W + 1 || (e.classList.contains('s-ringen') && e.scrollWidth > e.clientWidth + 1));
      return { W, sw: document.documentElement.scrollWidth, uit: uit.length, tegels: document.querySelectorAll('.s-vak').length };
    });
    const ok = r.sw <= r.W && r.uit === 0 && r.tegels >= Object.keys(vakken).length;
    if (!ok) fouten++;
    console.log(`${ok ? '✓' : '✗'} ${naam} (${w}x${h}): ${r.tegels} tegels, ${r.uit} buiten beeld, paginabreedte ${r.sw}`);
    await p.close();
  }
} finally { await browser.close(); web.kill(); }
console.log(`\nBreedtecheck startscherm: ${MATEN.length - fouten} goed, ${fouten} fout.`);
process.exit(fouten ? 1 : 0);
