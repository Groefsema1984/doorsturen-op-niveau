// Bouwt de zoekpagina's voor de drie toelatingstoetsen van Pabo op Niveau (thread 25 Vindbaarheid):
// /pabo/<vak>/oefenvragen/ met uitleg over de toets, tips en 12 gratis oefenvragen met uitleg.
// De vragen komen uit de bestaande, gekeurde vragenbank pabo/tt-<vak>.js. Proeftoetsvragen (vast) slaan we over.
// Gebruik: node tools/vindbaar/bouw-pabo-tt.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const CHECK = process.argv.includes('--check');
const SITE = 'https://op-niveau.nl/';
const VANDAAG = '2026-12-21';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fouten = [];

// Vaste teksten per toets. De feiten over de toets komen van de gekeurde uitlegpagina's (pabo/<vak>/uitleg/).
const VAKKEN = [
  {
    vak: 'aardrijkskunde', naam: 'aardrijkskunde',
    titel: 'Toelatingstoets aardrijkskunde pabo oefenen: 12 gratis oefenvragen met uitleg',
    omschr: 'Oefen gratis voor de toelatingstoets aardrijkskunde van de pabo. Wat er gevraagd wordt, tips en 12 oefenvragen uit alle onderdelen, met uitleg. Zonder account.',
    wie: 'Kom je van het mbo, dan maak je deze toets. Met een havodiploma maak je hem als je geen eindexamen aardrijkskunde hebt gedaan. Met een vwo-diploma, een hbo- of wo-diploma of een propedeuse ben je vrijgesteld. Kijk voor de precieze regels altijd bij je eigen pabo.',
    vorm: 'De toets bestaat uit 60 digitale meerkeuzevragen. Hij heeft twee delen: geografische vaardigheden, zoals vragen stellen en kaarten lezen, en de acht kernthema’s. Je moet de basistopografie kennen: die wordt niet los gevraagd, maar zit in de vragen verwerkt.',
    tips: [
      'Leer de acht kernthema’s als verhaal: waarom ligt iets daar, en wat zijn de gevolgen? Losse feiten vergeet je sneller.',
      'Oefen kaartlezen. Veel vragen beginnen met een kaart, een tabel of een stukje tekst. Lees die bron eerst goed.',
      'Ken de basistopografie van Nederland, Europa en de wereld. Je hebt die nodig om de vragen te begrijpen.',
      'Let op het soort vraag: beschrijvend (wat en waar), verklarend (waarom), oplossend (hoe los je het op) of voorspellend (hoe gaat het verder).',
    ],
  },
  {
    vak: 'geschiedenis', naam: 'geschiedenis',
    titel: 'Toelatingstoets geschiedenis pabo oefenen: 12 gratis oefenvragen met uitleg',
    omschr: 'Oefen gratis voor de toelatingstoets geschiedenis van de pabo. Wat er gevraagd wordt, tips en 12 oefenvragen over vaardigheden en tijdvakken, met uitleg. Zonder account.',
    wie: 'Kom je van het mbo, dan maak je deze toets. Met een havodiploma maak je hem als je geen eindexamen geschiedenis hebt gedaan. Met een vwo-diploma, een hbo- of wo-diploma of een propedeuse ben je vrijgesteld. Kijk voor de precieze regels altijd bij je eigen pabo.',
    vorm: 'De toets bestaat uit 60 digitale meerkeuzevragen. Hij heeft twee domeinen: historische vaardigheden (werken met bronnen, de tijdbalk, tijdvakken, oorzaak en gevolg, continuïteit en verandering) en de tien tijdvakken, van jagers en boeren tot televisie en computer. Het niveau is dat van de onderbouw havo of de bovenbouw vmbo-tl.',
    tips: [
      'Leer de tien tijdvakken op volgorde, met de jaartallen en per tijdvak een paar kenmerkende aspecten. Dan kun je elke gebeurtenis plaatsen.',
      'Oefen met bronnen: wie heeft het gemaakt, wanneer en waarom? Daarmee beantwoord je vragen over betrouwbaarheid en standpunt.',
      'Let bij oorzaak en gevolg op wat eerst kwam. Een gevolg kan nooit vóór de oorzaak liggen.',
      'Leer rekenen met eeuwen: de 17e eeuw loopt van 1601 tot 1700, en jaartallen voor Christus tellen terug.',
    ],
  },
  {
    vak: 'natuur-en-techniek', naam: 'natuur en techniek',
    titel: 'Toelatingstoets natuur en techniek pabo oefenen: 12 gratis oefenvragen met uitleg',
    omschr: 'Oefen gratis voor de toelatingstoets natuur en techniek van de pabo. Wat er gevraagd wordt, tips en 12 oefenvragen over biologie, natuurkunde en techniek, met uitleg. Zonder account.',
    wie: 'Kom je van het mbo, dan maak je deze toets. Met een havodiploma maak je hem als je geen eindexamen natuurkunde of biologie hebt gedaan. Met een vwo-diploma, een hbo- of wo-diploma of een propedeuse ben je vrijgesteld. Kijk voor de precieze regels altijd bij je eigen pabo.',
    vorm: 'De toets bestaat uit 60 digitale meerkeuzevragen. De helft van de vragen gaat over biologie (cellen, het lichaam, gedrag, voortplanting en evolutie), de andere helft over natuurkunde en techniek (stoffen, energie, licht en geluid, krachten, weer en heelal). Daartussen zitten vragen over onderzoeken en ontwerpen. Het niveau is dat van de onderbouw havo of de bovenbouw vmbo-tl.',
    tips: [
      'Ken de stappen van de onderzoekscyclus en de ontwerpcyclus. Daar komen elk jaar vragen over.',
      'Leer de grootheden met hun eenheden, zoals kracht in newton en energie in joule.',
      'Oefen met tabellen en grafieken: lees eerst wat er op de assen staat en in welke eenheid.',
      'Verbind vorm en functie: waarom ziet een orgaan, een plant of een brug er zo uit?',
    ],
  },
];

// vaste, herhaalbare keuze en volgorde (mulberry32)
function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function laad(vak) {
  const ctx = { window: {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(R, `pabo/tt-${vak}.js`), 'utf8'), ctx);
  return ctx.window.TT;
}

const tabel = tb => `<div class="p-tabelwrap" tabindex="0" role="region" aria-label="${esc(tb.titel || 'Tabel')}"><table class="p-tabel">${tb.titel ? `<caption>${esc(tb.titel)}</caption>` : ''}<thead><tr>${tb.kop.map(k => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${tb.rijen.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${tb.bron ? `<p class="p-bijschrift">Bron: ${esc(tb.bron)}</p>` : ''}</div>`;

// Geschikt voor een pagina: meerkeuze, toetsniveau, zonder plaatje (figuur of foto) en geen proeftoetsvraag.
// Keuring 16 (21-12, PR 180): deze vragen niet op de pagina (verkeerd onderdeel, antwoord staat in de inleiding,
// of tekst die eerst in de vragenbank verbeterd moet worden). Liever een vraag waarbij het goede antwoord niet het langste is.
const NIET = /WIC|octrooi|CO₂ vrij|Plinius|NSDAP|cholera|mest|€|landinwaarts|Ruimte voor de Rivier|Toledo|Schuman|Pericles|KNMI|fossiele/i;
const langsteGoed = q => q.opties[0].length >= Math.max(...q.opties.slice(1).map(o => o.length));
const geschikt = q => q.soort === 'mc' && Array.isArray(q.opties) && q.opties.length >= 3 && q.opties.length <= 5 && q.niv === 't' && !q.fig && !q.beeld && !q.vast && !q.combi && !NIET.test(q.v + ' ' + (q.ctx || '') + ' ' + (q.bron || '') + ' ' + q.opties.join(' '));

const KOP_VOET = {};
function kopVoet(vak) {
  const BRON = fs.readFileSync(path.join(R, `pabo/${vak}/index.html`), 'utf8');
  const dieper = s => s.replace(/(href|src)="\.\.\/\.\.\//g, '$1="../../../').replace(/(href|src)="\.\.\/(?!\.\.)/g, '$1="../../');
  const KOP = dieper(BRON.slice(BRON.indexOf('<body'), BRON.indexOf('<section class="licht-held">')));
  const VOET = dieper(BRON.slice(BRON.indexOf('<footer'), BRON.indexOf('</footer>') + 9))
    + `\n<script src="../../../config.js"></script>\n<script src="../../../js/sociaal.js"></script>\n<script src="../../../pabo/sociaal-pabo.js?v=1"></script>\n</body>\n</html>\n`;
  const HEAD = BRON.slice(0, BRON.indexOf('<title>'));
  const STIJL = dieper(BRON.slice(BRON.indexOf('<link rel="icon"'), BRON.indexOf('<script type="application/ld+json">')))
    + `<link rel="stylesheet" href="../../../vindbaar.css?v=3">\n`;
  return { KOP, VOET, HEAD, STIJL };
}

const uit = {};
for (const [vi, V] of VAKKEN.entries()) {
  const TT = laad(V.vak);
  const { KOP, VOET, HEAD, STIJL } = kopVoet(V.vak);
  const r = rng(2026 + vi * 101);
  // één vraag per onderdeel; heeft het vak meer dan 12 onderdelen, dan de eerste 12 na een vaste spreiding
  let groepen = TT.groepen.slice();
  if (groepen.length > 12) {
    const a = groepen.filter(g => g.dom === 'A');
    const rest = groepen.filter(g => g.dom !== 'A');
    const nA = Math.min(a.length, 4);
    const stap = rest.length / (12 - nA);
    groepen = a.slice(0, nA).concat(Array.from({ length: 12 - nA }, (_, i) => rest[Math.floor(i * stap)]));
  }
  while (groepen.length < 12) groepen.push(TT.groepen.filter(g => g.dom !== 'A')[groepen.length % TT.groepen.filter(g => g.dom !== 'A').length]);
  const gebruikt = new Set();
  const vragen = groepen.map((g, gi) => {
    const kandidaten = TT.vragen.filter(q => (q.ld === g.id || q.ld.startsWith(g.id + '.')) && geschikt(q) && !gebruikt.has(q));
    if (!kandidaten.length) { fouten.push(`${V.vak} ${g.id}: geen geschikte vraag`); return null; }
    const kort = kandidaten.filter(q => !langsteGoed(q));
    // ongeveer een kwart mag het langste goede antwoord hebben, anders wordt 'nooit het langste' zelf een hint
    const pool = gi % 4 === 3 || !kort.length ? kandidaten : kort;
    const q = pool[Math.floor(r() * pool.length)];
    gebruikt.add(q);
    // goede antwoord staat in de bank altijd eerst: vaste schudding
    const opties = q.opties.map((t, i) => ({ t, goed: i === 0 }));
    for (let i = opties.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [opties[i], opties[j]] = [opties[j], opties[i]]; }
    return { g, q, opties };
  }).filter(Boolean);

  const blokken = vragen.map(({ g, q, opties }) => {
    const goedI = opties.findIndex(o => o.goed);
    const bron = (q.ctx ? `<p class="p-context">${esc(q.ctx)}</p>` : '') + (q.tabel ? tabel(q.tabel) : '') + (q.bron ? `<blockquote class="p-bron">${esc(q.bron)}</blockquote>` : '');
    return `    <li><p class="vb-onderdeel"><em>${esc(g.naam)}</em></p>${bron}<p class="vb-vraag">${esc(q.v)}</p>
      <ol class="vb-keuzes" type="A">${opties.map(o => `<li>${esc(o.t)}</li>`).join('')}</ol>
      <details><summary>Bekijk het antwoord en de uitleg</summary><p><strong>Antwoord: ${LETTERS[goedI]}. ${esc(opties[goedI].t)}</strong></p><p>${esc(q.uitleg)}</p></details></li>`;
  }).join('\n');

  const onderdelen = Object.entries(TT.domeinen).map(([d, naam]) => `    <li><strong>${esc(naam.replace(/^[A-Z]\. /, ''))}</strong>: ${TT.groepen.filter(g => g.dom === d).map(g => esc(g.naam.replace(/ \(.*\)$/, ''))).join(', ')}</li>`).join('\n');
  const url = `${SITE}pabo/${V.vak}/oefenvragen/`;
  const faq = [
    [`Wie moet de toelatingstoets ${V.naam} maken?`, V.wie],
    ['Hoe ziet de echte toets eruit?', V.vorm],
    ['Hoe vaak mag ik de echte toets maken?', 'Je kunt de toets één keer maken voordat je opleiding begint en daarna nog twee keer in het eerste jaar. Haal je hem niet, dan kun je niet verder met de opleiding. Kijk voor de data bij je eigen pabo.'],
    ['Zijn dit echte toetsvragen?', 'Nee. Alle vragen zijn eigen vragen van Op Niveau, gemaakt bij de officiële leerdoelen van de toets. Op Niveau is niet verbonden aan een pabo of aan de makers van de toets.'],
  ];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LearningResource', '@id': url, url, name: V.titel, description: V.omschr, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' },
      educationalLevel: 'hbo (pabo, toelating)', learningResourceType: 'oefenvragen met uitleg', isAccessibleForFree: true, dateModified: VANDAAG,
      keywords: `toelatingstoets ${V.naam} pabo, pabo toelatingstoets oefenen, oefenvragen ${V.naam} pabo` },
    { '@type': 'FAQPage', '@id': url + '#vragen', mainEntity: faq.map(([n, a]) => ({ '@type': 'Question', name: n, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [['Pabo op Niveau', SITE + 'pabo/'], [`Toelatingstoets ${V.naam}`, SITE + `pabo/${V.vak}/`], ['Oefenvragen', url]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) },
  ] };
  const andere = VAKKEN.filter(x => x !== V).map(x => `<a href="../../${x.vak}/oefenvragen/">${esc(x.naam)}</a>`).join(' en ');

  uit[`pabo/${V.vak}/oefenvragen/index.html`] = `${HEAD}<title>${esc(V.titel)} · Pabo op Niveau</title>
<meta name="description" content="${esc(V.omschr)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(V.titel)}">
<meta property="og:description" content="${esc(V.omschr)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}huisstijl/logo/png/og-algemeen-v2.png">
<meta name="theme-color" content="#0C1D48">
${STIJL}<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
${KOP}<section class="licht-held">
  <div class="held held-klein">
    <h1>${esc(V.titel)}</h1>
  </div>
</section>
<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="vb-kruimel"><a href="../../">Pabo op Niveau</a> › <a href="../">Toelatingstoets ${esc(V.naam)}</a> › Oefenvragen</p>
  <p class="intro">Ga je naar de pabo en moet je de toelatingstoets ${esc(V.naam)} maken? Op deze pagina lees je wat er gevraagd wordt en hoe je je voorbereidt. Daarna probeer je 12 oefenvragen, uit verschillende onderdelen van de toets, met uitleg bij het antwoord.</p>
  <h2>Wie maakt deze toets?</h2>
  <p>${esc(V.wie)}</p>
  <h2>Wat wordt er gevraagd?</h2>
  <p>${esc(V.vorm)}</p>
  <ul class="vb-lijst">
${onderdelen}
  </ul>
  <h2>Tips om je voor te bereiden</h2>
  <ul class="vb-lijst">
${V.tips.map(t => `    <li>${esc(t)}</li>`).join('\n')}
    <li>Begin op tijd en oefen een paar keer per week kort. Wat je verspreid oefent, onthoud je beter dan wat je in één avond leert.</li>
  </ul>
  <h2>12 gratis oefenvragen</h2>
  <p>Kies eerst zelf een antwoord en klik daarna op de uitleg. Dit zijn eigen vragen van Pabo op Niveau, geen echte toetsvragen.</p>
  <ol class="vb-vragen vb-toets">
${blokken}
  </ol>
  <h2>Verder oefenen</h2>
  <p>Wil je weten hoe je per onderdeel ervoor staat? Doe dan de <a href="../../voortgang/#${V.vak}">gratis instaptoets</a>: twintig vragen uit alle onderdelen, met daarna per onderdeel je niveau en uitleg bij je fouten. Oefen ook de toelatingstoetsen ${andere}, of de <a href="../../rekentoets/gratis-oefentoets/">gratis oefentoets voor de rekentoets</a>.</p>
  <h2>Veelgestelde vragen</h2>
${faq.slice(2).map(([n, a]) => `  <h3>${esc(n)}</h3>\n  <p>${esc(a)}</p>`).join('\n')}
  <p class="knoppen"><a class="on-knop on-knop-actie" href="../../voortgang/#${V.vak}">Doe de gratis instaptoets</a><a class="on-knop on-knop-rand" href="../uitleg/">Zo werkt Pabo op Niveau</a></p>
  <p>Eerst de stof nog eens doornemen? Lees de <a href="../leerstof/">leerstof per onderdeel</a>, met een samenvatting en de belangrijkste begrippen.</p>
</article>
</main>

${VOET}`;
}

for (const [f, html] of Object.entries(uit)) {
  const vol = path.join(R, f);
  if (/\bhang\w*|\bhing(en)?\b|afhang\w*|ophang\w*|opgehangen/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fouten.push(`${f}: woord met "hang"`);
  if (/€|\beuro\b/i.test(html.replace(/<footer[\s\S]*?<\/footer>/, ''))) fouten.push(`${f}: prijs`);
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
if (fouten.length) { console.error('Pabo-toelatingstoetspagina\'s: ' + fouten.length + ' fout(en)\n- ' + fouten.join('\n- ')); process.exit(1); }
console.log(`Pabo-toelatingstoetspagina's: ${Object.keys(uit).length} pagina's ${CHECK ? 'in orde' : 'gebouwd'}.`);
