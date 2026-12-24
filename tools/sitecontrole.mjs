// op-niveau.nl: controle van knoppen, links, menu's en toegankelijkheid.
// Gebruik: node tools/sitecontrole.mjs          (alles, ook axe in een browser)
//          node tools/sitecontrole.mjs --snel   (zonder browser)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const lees = f => fs.readFileSync(path.join(R, f), 'utf8');
const fouten = [];
const fout = (pagina, tekst) => fouten.push(`${pagina}: ${tekst}`);
const ont = s => s.replace(/&amp;/g, '&');

// Openbare pagina's van de site (geen pabo, app, beheer of oude opties).
const PAGINAS = ['index.html', 'prijzen.html', 'scholen.html', 'over.html', 'wetenschap.html', 'contact.html',
  'privacy.html', 'voorwaarden.html', 'demo/index.html', 'begrijpend-lezen/uitleg/index.html',
  'scholen/uitleg/index.html', 'scholen/demo/index.html', 'uitleg/index.html', 'oefenen/index.html', 'ouders/index.html',
  ...['groep-5', 'groep-6', 'groep-7', 'groep-8', 'brugklas'].map(g => `engels/${g}/index.html`),
  ...['groep-4', 'groep-5', 'groep-6', 'groep-7', 'groep-8', 'brugklas'].map(g => `topografie/${g}/index.html`),
  ...['kind-thuis-helpen-met-rekenen', 'kind-thuis-helpen-met-lezen-en-taal', 'thuis-oefenen-basisschool', 'oefenen-in-de-vakantie', 'bijles-of-oefenapp', 'kind-heeft-moeite-met-rekenen', 'oefenapp-kiezen'].map(o => `ouders/${o}/index.html`),
  ...['rekenen', 'taal'].flatMap(v => ['groep-3', 'groep-4', 'groep-5', 'groep-6', 'groep-7', 'groep-8', 'brugklas'].map(g => `${v}/${g}/index.html`)),
  ...['groep-3', 'groep-4', 'groep-5', 'groep-6', 'groep-7', 'groep-8'].map(g => `begrijpend-lezen-oefenen/${g}/index.html`)];
const MENU = ['De vakken', 'Zo werkt het', 'Prijzen', 'Voor scholen'];
const EIGEN_MENU = ['scholen/demo/index.html'];
const ONDERAAN = ['Prijzen', 'Voor scholen', 'Over', 'Waarom het werkt', 'Contact', 'Privacy', 'Voorwaarden'];
const tekst = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const linksIn = h => [...h.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gs)].map(m => ({ href: ont(m[1]), tekst: tekst(m[2]) }));

// 1. Vakkaarten op de voorpagina: alleen "Meer over <vak>", nooit naar een instaptoets (Sander 14-12).
const VAKKEN = {
  'Rekenen': 'rekenenopniveau.nl', 'Taal': 'taal-op-niveau.nl', 'Topo': 'topoopniveau.nl', 'Engels': 'engelsopniveau.nl',
  'Begrijpend Lezen': 'begrijpend-lezen/', 'Natuur & Techniek': 'natuurentechniekopniveau.nl', 'Burgerschap': 'burgerschapopniveau.nl',
  'Geschiedenis': 'geschiedenisopniveau.nl', 'Verkeer': 'verkeeropniveau.nl', 'Typen': 'typenopniveau.nl'
};
// vakken met een eigen uitlegpagina: daar moeten "Meer over" en de onderbalk naartoe
const UITLEG = { 'Rekenen': 'https://rekenenopniveau.nl/uitleg/', 'Taal': 'https://taal-op-niveau.nl/uitleg/', 'Topo': 'https://topoopniveau.nl/uitleg/',
  'Engels': 'https://engelsopniveau.nl/uitleg/', 'Typen': 'https://typenopniveau.nl/uitleg/', 'Natuur & Techniek': 'https://natuurentechniekopniveau.nl/uitleg/', 'Burgerschap': 'https://burgerschapopniveau.nl/uitleg/',
  'Geschiedenis': 'https://geschiedenisopniveau.nl/uitleg/', 'Verkeer': 'https://verkeeropniveau.nl/uitleg/', 'Begrijpend Lezen': 'begrijpend-lezen/uitleg/', 'Digitaal': 'digitaal/uitleg/' };
{
  const h = lees('index.html');
  const blokAlles = h.slice(h.indexOf('id="vakken"'), h.indexOf('</section>', h.indexOf('id="vakken"')))
  // Een vakkaart met hidden (nieuw vak dat nog niet live is) telt niet mee.
  const blok = blokAlles.replace(/<div class="vp-vak"[^>]*\shidden[^>]*>.*?<\/div>/g, '');
  if (/class="vp-vk-doe"|>Instaptoets</.test(blok)) fout('index.html', 'vakkaarten hebben nog een knop Instaptoets');
  const uit = [...blok.matchAll(/<a class="vp-vk-uitleg" href="([^"]*)">([^<]*)<\/a>/g)].map(m => ({ href: ont(m[1]), t: ont(m[2]) }));
  if (uit.length !== 10) fout('index.html', `${uit.length} Meer over-knoppen, verwacht 10`);
  for (const [vak, adres] of Object.entries(VAKKEN)) {
    const u = uit.find(x => x.t === 'Meer over ' + vak);
    if (!u) { fout('index.html', `geen knop "Meer over ${vak}"`); continue; }
    if (!u.href.includes(adres)) fout('index.html', `"Meer over ${vak}" wijst naar ${u.href}`);
    if (/[?&]test=1\b/.test(u.href)) fout('index.html', `"Meer over ${vak}" opent de instaptoets`);
    if (UITLEG[vak] && !u.href.endsWith(UITLEG[vak])) fout('index.html', `"Meer over ${vak}" moet naar ${UITLEG[vak]}`);
    if (/^https:/.test(u.href) && !/[?&]schil=0\b/.test(u.href) && !/\/uitleg\/$/.test(u.href)) fout('index.html', `"Meer over ${vak}" zonder schil=0 (dan kan de toets openen)`);
  }
}

// 2. Menu bovenaan, onderkant en interne links op elke pagina.
for (const p of PAGINAS) {
  if (!fs.existsSync(path.join(R, p))) { fout(p, 'bestaat niet'); continue; }
  const h = lees(p);
  // demopagina voor scholen: eigen menu (Sander 14-12), geen prijzen en geen aanmelden voor ouders
  if (EIGEN_MENU.includes(p)) {
    if (!/<nav[^>]*aria-label="Demo">/.test(h)) fout(p, 'geen menu Demo');
    if (/prijzen\.html|aanmelden=1/.test(h)) fout(p, 'link naar prijzen of aanmelden (scholenmateriaal zonder prijzen)');
  } else {
  const menu = (h.match(/<nav[^>]*aria-label="Hoofdmenu">([\s\S]*?)<\/nav>/) || [])[1];
  if (!menu) fout(p, 'geen Hoofdmenu');
  else { const t = linksIn(menu).map(l => l.tekst).filter(Boolean); if (t.join('|') !== MENU.join('|')) fout(p, `menu is ${t.join(', ')}`); }
  const onder = (h.match(/<nav[^>]*aria-label="Onderaan">([\s\S]*?)<\/nav>/) || [])[1];
  if (!onder) fout(p, 'geen menu Onderaan');
  else { const t = linksIn(onder).map(l => l.tekst); if (t.join('|') !== ONDERAAN.join('|')) fout(p, `onderaan staat ${t.join(', ')}`); }
  }
  // onderbalk "Meer vakken": vakken met een uitlegpagina gaan daarheen, nooit naar de instaptoets (Sander 14-12)
  const meer = (h.match(/<h2>Meer vakken<\/h2>([\s\S]*?)<\/ul>/) || [])[1];
  if (meer) for (const l of linksIn(meer)) {
    const vak = l.tekst.replace(/&amp;/g, '&');
    if (/[?&]test=1\b/.test(l.href)) fout(p, `onderbalk: ${vak} opent de instaptoets`);
    if (UITLEG[vak] && !l.href.endsWith(UITLEG[vak].replace(/^begrijpend/, '/begrijpend'))) fout(p, `onderbalk: ${vak} moet naar ${UITLEG[vak]} (nu ${l.href})`);
  }
  if (/data-thema="donker"/.test(h) || !/<html[^>]*data-thema="licht"/.test(h)) fout(p, 'niet altijd licht (data-thema="licht" ontbreekt)');
  if (/style="/.test(h)) fout(p, 'inline style (mag niet door de CSP)');
  if (/blijft hangen|blijven hangen/i.test(h)) fout(p, '"hangen" gebruikt (vaste regel: onthouden)');
  // Links in een verborgen vakkaart (vak nog niet live) hoeven nog niet te bestaan.
  for (const l of linksIn(h.replace(/<div class="vp-vak"[^>]*\shidden[^>]*>.*?<\/div>/g, ''))) {
    if (/^(https?:|mailto:|tel:|#|javascript:)/.test(l.href) || l.href === '') continue;
    const zonder = l.href.split('#')[0].split('?')[0];
    if (!zonder) continue;
    let doel = path.join(R, path.dirname(p), zonder);
    if (zonder.endsWith('/') || (fs.existsSync(doel) && fs.statSync(doel).isDirectory())) doel = path.join(doel, 'index.html');
    if (!fs.existsSync(doel)) fout(p, `link naar ${l.href} bestaat niet`);
  }
  for (const l of linksIn(h)) if (/op-niveau\.nl\/#scholen\b/.test(l.href)) fout(p, `link naar ${l.href} (die plek bestaat niet)`);
}

// 3. Prijzen voor Google gelijk aan de prijzen op de pagina.
{
  const h = lees('prijzen.html');
  const zicht = tekst(h.replace(/<script[\s\S]*?<\/script>/g, ''));
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const j = JSON.parse(m[1]);
    const prijzen = JSON.stringify(j).match(/"price":"[\d.]+"/g) || [];
    for (const pr of new Set(prijzen)) {
      const g = pr.match(/[\d.]+/)[0];
      const euro = '€' + g.replace(/\.00$/, '').replace('.', ',');
      if (!zicht.includes(euro)) fout('prijzen.html', `prijs ${euro} staat wel voor Google maar niet op de pagina`);
    }
  }
}
// Bedragen alleen op prijzen en voorwaarden.
for (const p of PAGINAS) {
  if (['prijzen.html', 'voorwaarden.html'].includes(p)) continue;
  const zicht = tekst(lees(p).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<head>[\s\S]*?<\/head>/, ''));
  const m = zicht.match(/€\s?\d+(,\d\d)?/);
  if (m) fout(p, `bedrag ${m[0]} buiten de prijzenpagina`);
}

// 4. Toegankelijkheid (axe, WCAG 2.1 AA) in een browser.
if (!process.argv.includes('--snel')) {
  let pw;
  try { pw = require('playwright'); } catch (e) { pw = require('/opt/node-tools/node_modules/playwright'); }
  const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
  const best = p => { let f = path.join(R, decodeURIComponent(p)); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); return fs.existsSync(f) ? f : null; };
  const SOORT = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', json: 'application/json' };
  const b = await pw.chromium.launch();
  for (const [naam, opties] of [['laptop', { viewport: { width: 1366, height: 900 } }], ['telefoon', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
    for (const p of PAGINAS.concat(['account.html?aanmelden=1'])) {
      const c = await b.newContext({ ...opties, serviceWorkers: 'block', bypassCSP: true });
      await c.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== 'op-niveau.nl') return r.abort(); const f = best(u.pathname); if (!f) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ status: 200, contentType: SOORT[path.extname(f).slice(1)] || 'application/octet-stream', body: fs.readFileSync(f) }); });
      const pg = await c.newPage();
      const jsFout = []; pg.on('pageerror', e => jsFout.push(e.message));
      const url = 'https://op-niveau.nl/' + p.replace(/index\.html$/, '');
      await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(600);
      for (const e of jsFout) fout(`${p} (${naam})`, 'JavaScript-fout: ' + e.slice(0, 100));
      const breed = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (breed > 1) fout(`${p} (${naam})`, `pagina ${breed}px te breed (horizontaal scrollen)`);
      await pg.addScriptTag({ content: AXE });
      const v = await pg.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map(x => ({ id: x.id, n: x.nodes.length, d: x.nodes[0].target.join(' ') })));
      for (const x of v) fout(`${p} (${naam})`, `axe ${x.id} (${x.n}x, bv. ${x.d})`);
      await c.close();
    }
  }
  await b.close();
}

if (fouten.length) { console.log(fouten.length + ' problemen:\n- ' + fouten.join('\n- ')); process.exit(1); }
console.log('sitecontrole: knoppen, menu\'s, links, prijzen' + (process.argv.includes('--snel') ? '' : ' en toegankelijkheid') + ' in orde');
