// Bouwt de leerstofpagina's van Pabo op Niveau (grote ronde 22-12, Wat kan erbij 1):
// /pabo/<vak>/leerstof/ met per onderdeel van de toelatingstoets een korte samenvatting en een begrippenlijst.
// De teksten staan in pabo/ls-<vak>.js; de onderdelen en leerdoelen komen uit pabo/tt-<vak>.js.
// De app linkt bij een fout antwoord naar #<onderdeel> op deze pagina.
// Gebruik: node tools/vindbaar/bouw-pabo-leerstof.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const CHECK = process.argv.includes('--check');
const SITE = 'https://op-niveau.nl/';
const VANDAAG = '2026-12-22';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fouten = [];
const VAKKEN = [
  { vak: 'aardrijkskunde', naam: 'aardrijkskunde' },
  { vak: 'geschiedenis', naam: 'geschiedenis' },
  { vak: 'natuur-en-techniek', naam: 'natuur en techniek' },
];
export const anker = id => id.replace(/\./g, '-');

function laad(bestand, naam) {
  const ctx = { window: {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(R, bestand), 'utf8'), ctx);
  return ctx.window[naam];
}

function kopVoet(vak) {
  const BRON = fs.readFileSync(path.join(R, `pabo/${vak}/index.html`), 'utf8');
  const dieper = s => s.replace(/(href|src)="\.\.\/\.\.\//g, '$1="../../../').replace(/(href|src)="\.\.\/(?!\.\.)/g, '$1="../../');
  const KOP = dieper(BRON.slice(BRON.indexOf('<body'), BRON.indexOf('<section class="licht-held">')));
  const VOET = dieper(BRON.slice(BRON.indexOf('<footer'), BRON.indexOf('</footer>') + 9))
    + `\n<script src="../../../config.js"></script>\n<script src="../../../js/sociaal.js"></script>\n<script src="../../../pabo/sociaal-pabo.js?v=1"></script>\n</body>\n</html>\n`;
  const HEAD = BRON.slice(0, BRON.indexOf('<title>'));
  const STIJL = dieper(BRON.slice(BRON.indexOf('<link rel="icon"'), BRON.indexOf('<script type="application/ld+json">')))
    + `<link rel="stylesheet" href="../../../vindbaar.css?v=4">\n`;
  return { KOP, VOET, HEAD, STIJL };
}

// Leesnorm voor studenten: geen zin langer dan 25 woorden. Een kern-item dat een lijst is, wordt een opsomming.
const zinnen = t => t.split(/(?<=[.?!])\s+(?=[A-Z0-9“"])/);
const uit = {};
for (const V of VAKKEN) {
  const TT = laad(`pabo/tt-${V.vak}.js`, 'TT');
  const LS = laad(`pabo/ls-${V.vak}.js`, 'LS');
  const { KOP, VOET, HEAD, STIJL } = kopVoet(V.vak);
  for (const g of TT.groepen) {
    const l = LS[g.id];
    if (!l) { fouten.push(`${V.vak} ${g.id}: geen leerstof`); continue; }
    if (!l.kern?.length || !l.begrippen?.length) fouten.push(`${V.vak} ${g.id}: kern of begrippen ontbreken`);
    for (const t of l.kern.flat().concat(l.begrippen.map(b => b[1]))) for (const z of zinnen(t)) {
      const n = z.split(/\s+/).length;
      if (n > 25) fouten.push(`${V.vak} ${g.id}: zin van ${n} woorden: ${z}`);
    }
  }
  for (const id of Object.keys(LS)) if (!TT.groepen.some(g => g.id === id)) fouten.push(`${V.vak}: leerstof voor onbekend onderdeel ${id}`);

  const titel = `Leerstof toelatingstoets ${V.naam} pabo: samenvatting en begrippen per onderdeel`;
  const omschr = `Gratis leerstof voor de toelatingstoets ${V.naam} van de pabo: per onderdeel een korte samenvatting en de belangrijkste begrippen. Lees eerst, oefen daarna.`;
  const url = `${SITE}pabo/${V.vak}/leerstof/`;
  const doms = Object.entries(TT.domeinen);
  const inhoud = doms.map(([d, dn]) => `  <h3>${esc(dn.replace(/^[A-Z]\. /, ''))}</h3>\n  <ul class="vb-lijst ls-inhoud">${TT.groepen.filter(g => g.dom === d).map(g => `<li><a href="#${anker(g.id)}">${esc(g.naam)}</a></li>`).join('')}</ul>`).join('\n');
  const blokken = TT.groepen.filter(g => LS[g.id]).map(g => {
    const l = LS[g.id];
    const doelen = Object.entries(TT.doelen).filter(([k]) => k.startsWith(g.id + '.'));
    return `  <section class="ls-blok" id="${anker(g.id)}">
    <h2>${esc(g.naam)}</h2>
${l.kern.map(t => Array.isArray(t) ? `    <ul class="vb-lijst">${t.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `    <p>${esc(t)}</p>`).join('\n')}
    <h3>Begrippen</h3>
    <dl class="ls-begrippen">${l.begrippen.map(([w, b]) => `<dt>${esc(w)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
${doelen.length ? `    <details class="ls-doelen"><summary>De leerdoelen van dit onderdeel</summary><ul>${doelen.map(([k, d]) => `<li>${esc(d)}</li>`).join('')}</ul></details>\n` : ''}    <p class="ls-oefen"><a href="../#oefen-${esc(g.id)}">Oefen dit onderdeel</a> · <a href="#inhoud">Terug naar de inhoud</a></p>
  </section>`;
  }).join('\n');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LearningResource', '@id': url, url, name: titel, description: omschr, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' },
      educationalLevel: 'hbo (pabo, toelating)', learningResourceType: 'samenvatting', isAccessibleForFree: true, dateModified: VANDAAG,
      keywords: `leerstof toelatingstoets ${V.naam} pabo, samenvatting ${V.naam} pabo, begrippen ${V.naam} pabo` },
    { '@type': 'BreadcrumbList', itemListElement: [['Pabo op Niveau', SITE + 'pabo/'], [`Toelatingstoets ${V.naam}`, SITE + `pabo/${V.vak}/`], ['Leerstof', url]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) },
  ] };
  uit[`pabo/${V.vak}/leerstof/index.html`] = `${HEAD}<title>${esc(titel)} · Pabo op Niveau</title>
<meta name="description" content="${esc(omschr)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(omschr)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}huisstijl/logo/png/og-algemeen-v2.png">
<meta name="theme-color" content="#0C1D48">
${STIJL}<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
${KOP}<section class="licht-held">
  <div class="held held-klein">
    <div class="on-label geel">Leerstof</div>
    <h1>Leerstof voor de toelatingstoets ${esc(V.naam)}</h1>
    <p class="lead">Per onderdeel een korte samenvatting en de belangrijkste begrippen. Lees eerst, oefen daarna.</p>
  </div>
</section>
<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="vb-kruimel"><a href="../../">Pabo op Niveau</a> › <a href="../">Toelatingstoets ${esc(V.naam)}</a> › Leerstof</p>
  <p class="intro">Deze samenvattingen volgen de onderdelen van de toelatingstoets. Ze geven de kern, geen volledig lesboek. Gaat een vraag mis bij het oefenen, dan kom je via de uitleg op de goede plek op deze pagina.</p>
  <h2 id="inhoud">Inhoud</h2>
${inhoud}
${blokken}
  <p class="knoppen"><a class="on-knop on-knop-actie" href="../../voortgang/#${V.vak}">Doe de gratis instaptoets</a><a class="on-knop on-knop-rand" href="../oefenvragen/">Probeer 12 oefenvragen</a></p>
  <p class="onder">Op Niveau is niet verbonden aan een pabo of aan de makers van de toets. Alle teksten zijn eigen teksten, gemaakt bij de officiële leerdoelen.</p>
</article>
</main>

${VOET}`;
}

for (const [f, html] of Object.entries(uit)) {
  const vol = path.join(R, f);
  if (/\bhang\w*|\bhing(en)?\b|afhang\w*|ophang\w*|opgehangen/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fouten.push(`${f}: woord met "hang"`);
  if (/€|\beuro\b/i.test(html.replace(/<footer[\s\S]*?<\/footer>/, '').replace(/de euro\b/g, ''))) fouten.push(`${f}: prijs`);
  if (CHECK) { if (!fs.existsSync(vol) || fs.readFileSync(vol, 'utf8') !== html) fouten.push(`${f} is niet (opnieuw) gebouwd`); }
  else { fs.mkdirSync(path.dirname(vol), { recursive: true }); fs.writeFileSync(vol, html); }
}
if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
console.log(`Leerstofpagina's ${CHECK ? 'in orde' : 'gebouwd'}: ${Object.keys(uit).length}`);
