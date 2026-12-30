// Bouwt de zoekpagina's van Pabo op Niveau (thread 25 Vindbaarheid): één pagina per RWT-domein
// en een gratis oefentoets met uitwerking. De voorbeeldopgaven komen uit de bestaande, gekeurde
// generator pabo/rwt-vragen.js, met een vaste startwaarde zodat de pagina's niet bij elke bouw veranderen.
// Gebruik: node tools/vindbaar/bouw-pabo.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const CHECK = process.argv.includes('--check');
const SITE = 'https://op-niveau.nl/';
const VANDAAG = '2026-12-20';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fouten = [];

// generator laden met een vaste, herhaalbare toevalsreeks (mulberry32)
const ctx = { console };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(`var __s = 1; Math.random = function () { __s |= 0; __s = __s + 0x6D2B79F5 | 0; var t = Math.imul(__s ^ __s >>> 15, 1 | __s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };`, ctx);
vm.runInContext(fs.readFileSync(path.join(R, 'pabo/rwt-vragen.js'), 'utf8'), ctx);
const RWT = ctx.RWT;
const zaad = n => vm.runInContext(`__s = ${n};`, ctx);

// Eén opgave. De vraagtekst (q.v) is HTML uit onze eigen generator, net als in de app (rwt.js):
// grafieken en tabellen staan er als svg of tabel in. Uitleg en antwoorden worden ge-escapet.
// moet: verplicht patroon in de vraag, zodat het voorbeeld bij de aanpak past (D.3: mediaan of modus).
const MOET = {};
// Aanpak die op deze pagina's bij het voorbeeld past (keuring 16, 20-12): de generator van D.3 maakt
// cirkeldiagramvragen, terwijl STRATEGIE['D.3'] alleen over mediaan en modus gaat.
const AANPAK = { 'D.3': 'Zet de gegevens eerst op volgorde of in een tabel. Mediaan is de middelste waarde, modus de waarde die het vaakst voorkomt. In een cirkeldiagram hoort bij 1% een hoek van 3,6°, want 360° : 100 = 3,6°.' };
function opgave(id, startzaad, f3) {
  for (let p = 0; p < 60; p++) {
    zaad(startzaad + p * 7919);
    const q = f3 ? RWT.F3[id]() : RWT.G[id].f(false);
    if (!MOET[id] || MOET[id].test(q.v)) return q;
  }
  return null;
}

const DOMEINEN = [
  { d: 'A', slug: 'hele-getallen', kort: 'hele getallen',
    titel: 'Pabo-rekentoets (RWT) oefenen: hele getallen, rekenvolgorde en schatten',
    omschr: 'Oefen domein A van de pabo-rekentoets (RWT): negatieve en grote getallen, rekentaal, afronden, rekenvolgorde en gemiddelde. Per eindterm een voorbeeld met uitwerking.',
    intro: 'Domein A gaat over hele getallen: negatieve en grote getallen, rekentaal, afronden en schatten, de rekenvolgorde en het gemiddelde. Hier haal je op de toets snel punten, maar slordigheid kost ook snel punten.' },
  { d: 'B', slug: 'procenten-breuken-kommagetallen', kort: 'verhoudingen, procenten, breuken en kommagetallen',
    titel: 'Pabo-rekentoets (RWT) oefenen: procenten, breuken, kommagetallen en verhoudingen',
    omschr: 'Oefen domein B van de pabo-rekentoets (RWT): procenten, breuken, kommagetallen, verhoudingen en kans. Per eindterm een voorbeeld met uitwerking.',
    intro: 'Domein B gaat over verhoudingen, procenten, breuken en kommagetallen, en hoe je ze in elkaar omzet. Wie de vaste paren kent, zoals 1/4 = 0,25 = 25%, rekent hier veel sneller.' },
  { d: 'C', slug: 'meten-en-meetkunde', kort: 'meten en meetkunde',
    titel: 'Pabo-rekentoets (RWT) oefenen: meten, meetkunde, oppervlakte en inhoud',
    omschr: 'Oefen domein C van de pabo-rekentoets (RWT): eenheden omrekenen, schaal, tijd, oppervlakte, omtrek en inhoud. Per eindterm een voorbeeld met uitwerking.',
    intro: 'Domein C gaat over meten en meetkunde: eenheden omrekenen, samengestelde grootheden zoals snelheid, schaal, klokkijken, oppervlakte, omtrek en inhoud. Let vooral op de eenheden.' },
  { d: 'D', slug: 'verbanden-en-statistiek', kort: 'verbanden en statistiek',
    titel: 'Pabo-rekentoets (RWT) oefenen: grafieken, tabellen, formules en statistiek',
    omschr: 'Oefen domein D van de pabo-rekentoets (RWT): grafieken en tabellen lezen, mediaan en modus, woordformules en verbanden. Per eindterm een voorbeeld met uitwerking.',
    intro: 'Domein D gaat over verbanden: grafieken en tabellen lezen en combineren, gegevens ordenen (mediaan en modus) en rekenen met woordformules.' },
];

function antwoordBlok(q) {
  const opties = q.soort === 'mc' && q.opties ? `<p>Kies uit: ${q.opties.map(esc).join(' · ')}</p>`
    : q.soort === 'volgorde' && q.items ? `<p>${q.items.map(esc).join(' · ')}</p>` : '';
  const uitleg = (q.uitleg || []).map(u => `<li>${esc(u)}</li>`).join('');
  return `${opties}<details><summary>Bekijk het antwoord en de uitwerking</summary><p><strong>Antwoord: ${esc(RWT.antwoordTekst(q))}</strong></p>${uitleg ? `<ol>${uitleg}</ol>` : ''}</details>`;
}

// kop en voet overnemen van pabo/rekentoets/index.html (zelfde menu, stijl en onderkant), één map dieper
const BRON = fs.readFileSync(path.join(R, 'pabo/rekentoets/index.html'), 'utf8');
const dieper = s => s.replace(/(href|src)="\.\.\/\.\.\//g, '$1="../../../').replace(/(href|src)="\.\.\/(?!\.\.)/g, '$1="../../');
const KOP = dieper(BRON.slice(BRON.indexOf('<body'), BRON.indexOf('<section class="licht-held">')))
  .replace(' class="on-tab aan" aria-current="page"', ' class="on-tab aan"');
const VOET = dieper(BRON.slice(BRON.indexOf('<footer'), BRON.indexOf('<script src="../rwt-vragen.js')))
  + `<script src="../../../config.js"></script>\n<script src="../../../js/sociaal.js"></script>\n<script src="../../../pabo/sociaal-pabo.js?v=1"></script>\n<script src="../../../js/teller.js?v=4" defer></script>\n</body>\n</html>\n`;
const HEAD = BRON.slice(0, BRON.indexOf('<title>'));
const STIJL = dieper(BRON.slice(BRON.indexOf('<link rel="icon"'), BRON.indexOf('<script type="application/ld+json">')))
  + `<link rel="stylesheet" href="../../../vindbaar.css?v=3">\n`;

function pagina(slug, titel, omschr, ld, inhoud) {
  const url = `${SITE}pabo/rekentoets/${slug}/`;
  return `${HEAD}<title>${esc(titel)} · Pabo op Niveau</title>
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
    <h1>${esc(titel)}</h1>
  </div>
</section>
<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="vb-kruimel"><a href="../../">Pabo op Niveau</a> › <a href="../">Rekentoets (RWT)</a> › ${esc((t => t[0].toUpperCase() + t.slice(1))(titel.split(': ')[1] || titel))}</p>
${inhoud}
  <p class="knoppen"><a class="on-knop on-knop-actie" href="../">Doe de gratis instaptoets</a><a class="on-knop on-knop-rand" href="../uitleg/">Zo werkt Pabo op Niveau</a></p>
</article>
</main>

${VOET}`;
}

const ldPagina = (url, naam, omschr, extra = {}) => ({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'LearningResource', '@id': url, url, name: naam, description: omschr, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' },
    educationalLevel: 'hbo (pabo, eerste jaar)', learningResourceType: 'oefenopgaven met uitwerking', isAccessibleForFree: true, dateModified: VANDAAG,
    keywords: 'pabo-rekentoets, RWT, reken- en wiskundetoets pabo', ...extra },
  { '@type': 'BreadcrumbList', itemListElement: [['Pabo op Niveau', SITE + 'pabo/'], ['Rekentoets (RWT)', SITE + 'pabo/rekentoets/'], [naam, url]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) },
] });

const uit = {};
for (const [di, dom] of DOMEINEN.entries()) {
  const termen = RWT.lijst().filter(g => g.domein === dom.d);
  const blokken = termen.map((g, i) => {
    const q = opgave(g.id, 1000 * (di + 1) + i);
    if (!q) { fouten.push(`${g.id}: geen opgave zonder plaatje gevonden`); return ''; }
    return `  <h3>${esc(g.id)} ${esc(g.naam)}</h3>
  <p>${esc(AANPAK[g.id] || RWT.STRATEGIE[g.id] || '')}</p>
  <div class="vb-opgave"><p><em>Voorbeeld</em></p><div class="p-vraag vb-vraag">${q.v}</div>${antwoordBlok(q)}</div>`;
  }).join('\n');
  const url = `${SITE}pabo/rekentoets/${dom.slug}/`;
  const andere = DOMEINEN.filter(x => x !== dom).map(x => `<a href="../${x.slug}/">${esc(x.kort)}</a>`).join(', ');
  uit[`pabo/rekentoets/${dom.slug}/index.html`] = pagina(dom.slug, dom.titel, dom.omschr, ldPagina(url, dom.titel, dom.omschr), `  <p class="intro">${esc(dom.intro)}</p>
  <p>Hieronder staan ${dom.d === 'A' ? `de ${termen.length - 2} eindtermen van domein A en de 2 algemene eindtermen (0.1 en 0.2)` : `alle ${termen.length} eindtermen van domein ${dom.d}`} uit de handreiking van Cito, elk met een aanpak en een voorbeeldopgave met uitwerking. Dit zijn eigen opgaven van Pabo op Niveau, geen Cito-opgaven. In de app krijg je bij elke eindterm steeds nieuwe getallen.</p>
  <h2>De eindtermen van domein ${dom.d}</h2>
${blokken}
  <h2>De andere domeinen</h2>
  <p>Oefen ook ${andere}. Of maak de <a href="../gratis-oefentoets/">gratis oefentoets met uitwerking</a>.</p>
`);
}

// gratis oefentoets: 12 opgaven verspreid over de vier domeinen
{
  // alleen eindtermen met een 3F-opgave in meer stappen (RWT.F3), zoals op de echte toets
  const keuze = ['A.1', 'A.4', 'A.5', 'B.3', 'B.6', 'B.7', 'B.9', 'B.10', 'C.2', 'C.4', 'C.10', 'D.4'];
  const lijst = keuze.map((id, i) => {
    if (!RWT.F3[id]) { fouten.push(`oefentoets ${id}: geen 3F-opgave`); return ''; }
    const q = opgave(id, 50000 + i * 13, true);
    if (!q) { fouten.push(`oefentoets ${id}: geen opgave`); return ''; }
    return `    <li><div class="p-vraag vb-vraag">${q.v}</div>${antwoordBlok(q)}</li>`;
  }).join('\n');
  const slug = 'gratis-oefentoets';
  const titel = 'Gratis oefentoets pabo-rekentoets (RWT) met uitwerking';
  const omschr = 'Maak gratis 12 oefenopgaven voor de pabo-rekentoets (RWT), verspreid over alle vier de domeinen, met antwoord en uitwerking in stappen. Zonder account.';
  uit[`pabo/rekentoets/${slug}/index.html`] = pagina(slug, titel, omschr, ldPagina(SITE + `pabo/rekentoets/${slug}/`, titel, omschr), `  <p class="intro">Twaalf opgaven op toetsniveau (3F), uit alle vier de domeinen, de meeste in meer stappen. Pak pen en papier, reken eerst zelf en kijk daarna de uitwerking.</p>
  <p>Wil je weten op welk niveau je per eindterm zit? Doe dan de gratis instaptoets: die laat per domein zien wat al goed gaat en wat je nog moet oefenen.</p>
  <h2>De opgaven</h2>
  <ol class="vb-vragen vb-toets">
${lijst}
  </ol>
  <h2>Oefen per domein</h2>
  <ul class="vb-lijst">
${DOMEINEN.map(x => `    <li><a href="../${x.slug}/">Domein ${x.d}: ${esc(x.kort)}</a></li>`).join('\n')}
  </ul>
`);
}

for (const [f, html] of Object.entries(uit)) {
  const vol = path.join(R, f);
  if (/blijft hangen|blijven hangen/i.test(html)) fouten.push(`${f}: "hangen"`);
  if (CHECK) { if (!fs.existsSync(vol) || fs.readFileSync(vol, 'utf8') !== html) fouten.push(`${f} is niet (opnieuw) gebouwd`); }
  else { fs.mkdirSync(path.dirname(vol), { recursive: true }); fs.writeFileSync(vol, html); }
}
{
  const sm = path.join(R, 'sitemap.xml');
  let s = fs.readFileSync(sm, 'utf8');
  const mist = Object.keys(uit).map(f => SITE + f.replace(/index\.html$/, '')).filter(u => !s.includes(`<loc>${u}</loc>`));
  if (CHECK) mist.forEach(u => fouten.push(`sitemap mist ${u}`));
  else if (mist.length) { s = s.replace('</urlset>', mist.map(u => `  <url><loc>${u}</loc><lastmod>${VANDAAG}</lastmod><priority>0.7</priority></url>`).join('\n') + '\n</urlset>'); fs.writeFileSync(sm, s); }
}
if (fouten.length) { console.error('Pabo-zoekpagina\'s: ' + fouten.length + ' fout(en)\n- ' + fouten.join('\n- ')); process.exit(1); }
console.log(`Pabo-zoekpagina's: ${Object.keys(uit).length} pagina's ${CHECK ? 'in orde' : 'gebouwd'}.`);
