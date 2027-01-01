// Bouwt de zoekpagina's van op-niveau.nl (thread 25 Vindbaarheid) en zet ze in sitemap.xml.
// Gebruik: node tools/vindbaar/bouw.mjs           (bouwen)
//          node tools/vindbaar/bouw.mjs --check   (controleren dat alles gebouwd en up-to-date is)
import fs from 'node:fs';
import path from 'node:path';
import { REKENEN, ALGEMEEN_FAQ } from './inhoud-rekenen.mjs';
import { TAAL } from './inhoud-taal.mjs';
import { LEZEN } from './inhoud-lezen.mjs';
import { OUDERS } from './inhoud-ouders.mjs';
import { ENGELS } from './inhoud-engels.mjs';
import { TOPO } from './inhoud-topo.mjs';

// Vakken met een pagina per groep. map = adres op op-niveau.nl.
const VAKKEN = [
  { map: 'rekenen', naam: 'Rekenen', lijst: REKENEN, meer: 'https://rekenenopniveau.nl/uitleg/', vragen: 'voorbeeldsommen', klein: 'rekenen', tik: 'op de som' },
  { map: 'taal', naam: 'Taal', lijst: TAAL, meer: 'https://taal-op-niveau.nl/uitleg/', vragen: 'voorbeeldvragen', klein: 'taal', tik: 'op de vraag' },
  { map: 'engels', naam: 'Engels', lijst: ENGELS, meer: 'https://engelsopniveau.nl/uitleg/', vragen: 'voorbeeldvragen', klein: 'Engels', tik: 'op de vraag' },
  { map: 'topografie', naam: 'Topografie', lijst: TOPO, meer: 'https://topoopniveau.nl/uitleg/', vragen: 'topovragen', klein: 'topografie', tik: 'op de vraag' },
  { map: 'begrijpend-lezen-oefenen', naam: 'Begrijpend lezen', lijst: LEZEN, meer: '../../begrijpend-lezen/uitleg/', vragen: 'vragen bij een korte tekst', klein: 'begrijpend lezen', tik: 'op de vraag' },
];

const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const CHECK = process.argv.includes('--check');
const SITE = 'https://op-niveau.nl/';
const VANDAAG = '2026-12-20';
const VANDAAG_OUDERS = '2026-12-21';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fouten = [];

function kop(diepte, titel, omschrijving, url, ld) {
  const p = '../'.repeat(diepte);
  return `<!doctype html>
<html lang="nl" data-thema="licht">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="light">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="index, follow">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self' https://pgdnappzbdlukhtjpkhk.supabase.co; base-uri 'none'; form-action 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(titel)} · Op Niveau</title>
<meta name="description" content="${esc(omschrijving)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(omschrijving)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="article">
<meta property="og:image" content="${SITE}huisstijl/logo/png/og-algemeen-v2.png">
<meta name="theme-color" content="#0C1D48">
<link rel="icon" href="${p}huisstijl/logo/icoon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${p}huisstijl/logo/png/icoon-vierkant-180.png">
<link rel="stylesheet" href="${p}huisstijl/op-niveau.css">
<link rel="stylesheet" href="${p}site.css?v=34">
<link rel="stylesheet" href="${p}voorpagina.css?v=19">
<link rel="stylesheet" href="${p}vindbaar.css?v=3">
<script src="${p}js/winkel.js"></script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="on-body vp vp-sub">

<header class="on-banner on-raster">
  <div class="on-balk">
    <a href="${p}"><img class="on-woordmerk" src="${p}huisstijl/logo/woordmerk-algemeen-licht.svg" alt="Op Niveau" width="150" height="44"></a>
    <nav aria-label="Hoofdmenu">
      <a class="on-tab" href="${p}#vakken">De vakken</a><a class="on-tab" href="${p}#hoe">Zo werkt het</a><a class="on-tab" href="${p}prijzen.html">Prijzen</a><a class="on-tab" href="${p}scholen.html">Voor scholen</a>
    <span data-sociaal-kop role="group" aria-label="Op Niveau op sociale media"></span></nav>
    <div class="on-rechts menu-rechts"><a href="${p}account.html">Inloggen</a><a class="on-knop on-knop-actie" href="${p}account.html?aanmelden=1">Aanmelden</a></div>
  </div>
</header>
`;
}

function voet(diepte) {
  const p = '../'.repeat(diepte);
  // onderbalk "Oefenen per onderwerp" overnemen van de voorpagina, zodat alle zoekpagina's elkaar linken
  const idx = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
  let onderwerpen = (idx.match(/<nav class="vp-onderwerpen"[\s\S]*?<\/nav>/) || [''])[0];
  onderwerpen = onderwerpen.replace(/href="(?!https?:|#|mailto:)([^"]*)"/g, (m, h) => `href="${p}${h}"`);
  return `<section class="vp-cta">
  <div class="vp-appband">
    <div>
      <div class="on-label geel">Gratis proberen</div>
      <h2>Zie in een paar tellen hoe het werkt</h2>
      <p class="vp-cta-tekst">Beantwoord een paar vragen, zonder account. Of doe meteen de gratis instaptoets en zie op welk niveau uw kind zit.</p>
      <div class="vp-knoppen">
        <a class="on-knop on-knop-actie vp-groot" href="${p}demo/">▶ Probeer nu: 10 vragen</a>
        <a class="on-knop on-knop-rand vp-groot" href="${p}app/">Doe de instaptoets</a>
      </div>
    </div>
  </div>
</section>
</main>

<footer class="on-onder vp-voet">
  ${onderwerpen}
  <div class="on-in">
    <img class="on-woordmerk wm-klein" src="${p}huisstijl/logo/woordmerk-algemeen-licht.svg" alt="Op Niveau" width="102" height="30">
    <span>© 2027 Op Niveau</span>
    <nav aria-label="Onderaan"><a href="${p}prijzen.html">Prijzen</a><a href="${p}scholen.html">Voor scholen</a><a href="${p}over.html">Over</a><a href="${p}wetenschap.html">Waarom het werkt</a><a href="${p}contact.html">Contact</a><a href="${p}privacy.html">Privacy</a><a href="${p}voorwaarden.html">Voorwaarden</a></nav>
    <span data-sociaal></span>
  </div>
</footer>
<aside class="vp-plak" aria-label="Snel beginnen"><a class="on-knop on-knop-actie" href="${p}demo/">▶ Probeer nu gratis</a></aside>
<script src="${p}js/sociaal.js?v=8"></script>
<script src="${p}js/voorpagina.js"></script>
<script src="${p}js/teller.js?v=4" defer></script>
</body>
</html>
`;
}

const kruimel = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([naam, url], i) => ({ '@type': 'ListItem', position: i + 1, name: naam, item: url })) });
const faqLd = (url, lijst) => ({ '@type': 'FAQPage', '@id': url + '#vragen', mainEntity: lijst.map(q => ({ '@type': 'Question', name: q.v, acceptedAnswer: { '@type': 'Answer', text: q.a } })) });

const pagina = {};

// 1. Per vak een pagina per groep
for (const V of VAKKEN) for (const [i, g] of V.lijst.entries()) {
  const url = `${SITE}${V.map}/${g.slug}/`;
  const REK = V.lijst;
  const faq = [...g.faq, ...ALGEMEEN_FAQ];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: g.titel, description: g.omschrijving, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' }, dateModified: VANDAAG,
      keywords: `${V.klein} ${g.groep}, ${V.klein} oefenen ${g.groep}`, audience: { '@type': 'Audience', audienceType: 'ouders' } },
    kruimel([['Op Niveau', SITE], ['Oefenen per groep', SITE + 'oefenen/'], [`${V.naam} ${g.kort.toLowerCase()}`, url]]),
    faqLd(url, faq),
  ] };
  const vorige = REK[i - 1], volgende = REK[i + 1];
  pagina[`${V.map}/${g.slug}/index.html`] = kop(2, g.titel, g.omschrijving, url, ld) + `<section class="licht-held" aria-label="Inleiding">
  <div class="held">
    <div class="on-label geel">${esc(V.naam)} · ${esc(g.kort)}</div>
    <h1>${esc(g.titel)}</h1>
  </div>
  <div class="vp-golf"></div>
</section>

<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="vb-kruimel"><a href="../../">Op Niveau</a> › <a href="../../oefenen/">Oefenen per groep</a> › ${esc(V.naam)} ${esc(g.kort.toLowerCase())}</p>
  <p class="intro">${esc(g.intro)}</p>

  <h2>Wat leert uw kind bij ${esc(V.klein)} in ${esc(g.groep)}?</h2>
  <ul>
${g.leerstof.map(l => `    <li>${esc(l)}</li>`).join('\n')}
  </ul>
  <p>Elke school en methode heeft een eigen volgorde. Gebruik dit lijstje als richting, niet als vaste eis.</p>

  <h2>Vijf ${esc(V.vragen)} voor ${esc(g.groep)}</h2>
${g.tekst ? `  <p>Laat uw kind de tekst lezen. Tik daarna ${V.tik} om het antwoord en de uitleg te zien.</p>\n  <blockquote class="vb-tekst">${g.tekst.map(z => esc(z)).join(' ')}</blockquote>` : `  <p>Laat uw kind eerst zelf antwoorden. Tik daarna ${V.tik} om het antwoord en de uitleg te zien.</p>`}
  <ol class="vb-vragen">
${g.vragen.map(q => `    <li><details><summary>${esc(q.v)}</summary><p><strong>Antwoord: ${esc(q.a)}</strong></p><p>${esc(q.u)}</p></details></li>`).join('\n')}
  </ol>
  <p>Zo werkt het ook in Op Niveau: bij een fout ziet uw kind meteen uitleg, en wat al goed gaat komt later terug zodat het onthouden wordt.</p>

  <h2>Tips om thuis te oefenen</h2>
  <ul>
${g.tips.map(t => `    <li>${esc(t)}</li>`).join('\n')}
  </ul>

  <h2>Vragen van ouders</h2>
${faq.map(q => `  <h3>${esc(q.v)}</h3>\n  <p>${esc(q.a)}</p>`).join('\n')}

  <p class="knoppen"><a class="on-knop on-knop-actie" href="../../demo/">Probeer gratis een paar vragen</a><a class="on-knop on-knop-rand" href="${V.meer}">Meer over ${esc(V.naam)}</a></p>
  <nav class="vb-buren" aria-label="Andere groepen">${vorige ? `<a href="../${vorige.slug}/">‹ ${esc(V.naam)} ${esc(vorige.kort.toLowerCase())}</a>` : '<span></span>'}${volgende ? `<a href="../${volgende.slug}/">${esc(V.naam)} ${esc(volgende.kort.toLowerCase())} ›</a>` : '<span></span>'}</nav>
</article>
` + voet(2);
}

// 2. Overzichtspagina "Oefenen per groep"
{
  const url = SITE + 'oefenen/';
  const titel = 'Oefenen per groep: rekenen, taal, lezen, Engels en topo';
  const omschr = 'Wat leert uw kind in welke groep? Per groep wat er bij rekenen, taal, begrijpend lezen, Engels en topografie aan bod komt, met voorbeelden en tips.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url, url, name: titel, description: omschr, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' },
      hasPart: VAKKEN.flatMap(V => V.lijst.map(g => ({ '@id': `${SITE}${V.map}/${g.slug}/` }))) },
    kruimel([['Op Niveau', SITE], ['Oefenen per groep', url]]),
  ] };
  pagina['oefenen/index.html'] = kop(1, titel, omschr, url, ld) + `<section class="licht-held" aria-label="Inleiding">
  <div class="held">
    <div class="on-label geel">Oefenen per groep</div>
    <h1>${esc(titel)}</h1>
  </div>
  <div class="vp-golf"></div>
</section>

<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="intro">Kies het vak en de groep van uw kind. U ziet wat er aan bod komt, vijf voorbeelden met uitleg en tips om thuis te oefenen.</p>
${VAKKEN.map(V => `  <h2>${esc(V.naam)}</h2>
  <ul class="vb-lijst">
${V.lijst.map(g => `    <li><a href="../${V.map}/${g.slug}/">${esc(V.naam)} ${esc(g.kort.toLowerCase())}</a>: ${esc(g.leerstof.slice(0, 3).map(l => /^(Duitsland|België|Nederland|Europa|Engelse)\b/.test(l) ? l : l[0].toLowerCase() + l.slice(1)).join(', '))}</li>`).join('\n')}
  </ul>`).join('\n')}
  <p>Weet u niet precies op welk niveau uw kind zit? De gratis instaptoets laat het zien. Uw kind begint daarna op het eigen niveau, niet op dat van de klas.</p>
</article>
` + voet(1);
}


// 2b. Ouderpagina's: een vraag van ouders per pagina, plus overzicht /ouders/
for (const o of OUDERS) {
  const url = `${SITE}ouders/${o.slug}/`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: o.titel, description: o.omschrijving, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' }, author: { '@id': SITE + '#organisatie' }, dateModified: VANDAAG_OUDERS, audience: { '@type': 'Audience', audienceType: 'ouders' } },
    kruimel([['Op Niveau', SITE], ['Voor ouders', SITE + 'ouders/'], [o.kort, url]]),
    faqLd(url, o.faq),
  ] };
  const lnk = l => `<a href="../../${l[1]}">${esc(l[0])}</a>`;
  const andere = OUDERS.filter(x => x !== o);
  pagina[`ouders/${o.slug}/index.html`] = kop(2, o.titel, o.omschrijving, url, ld) + `<section class="licht-held" aria-label="Inleiding">
  <div class="held">
    <div class="on-label geel">Voor ouders</div>
    <h1>${esc(o.titel)}</h1>
  </div>
  <div class="vp-golf"></div>
</section>

<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="vb-kruimel"><a href="../../">Op Niveau</a> › <a href="../">Voor ouders</a> › ${esc(o.kort)}</p>
  <p class="intro">${esc(o.intro)}</p>
${o.secties.map(x => `
  <h2>${esc(x.kop)}</h2>
${(x.alinea || []).map(a => `  <p>${esc(a)}</p>`).join('\n')}${x.kaarten ? `\n  <div class="vb-kaarten">\n${x.kaarten.map(([k, t]) => `    <div class="vb-kaart"><h3>${esc(k)}</h3><p>${esc(t)}</p></div>`).join('\n')}\n  </div>` : ''}${x.lijst ? `\n  <ul>\n${x.lijst.map(l => `    <li>${esc(l)}</li>`).join('\n')}\n  </ul>` : ''}${x.links ? `\n  <p class="vb-verder">Lees verder: ${x.links.map(lnk).join(' · ')}</p>` : ''}`).join('\n')}

  <h2>Vragen van ouders</h2>
${o.faq.map(q => `  <h3>${esc(q.v)}</h3>\n  <p>${esc(q.a)}</p>`).join('\n')}

  <p class="knoppen"><a class="on-knop on-knop-actie" href="../../demo/">Probeer gratis een paar vragen</a><a class="on-knop on-knop-rand" href="../../oefenen/">Oefenen per groep</a></p>
  <nav class="vb-buren" aria-label="Meer voor ouders"><ul class="vb-lijst">
${andere.map(x => `    <li><a href="../${x.slug}/">${esc(x.titel)}</a></li>`).join('\n')}
  </ul></nav>
</article>
` + voet(2);
}
{
  const url = SITE + 'ouders/';
  const titel = 'Voor ouders: uw kind thuis helpen met leren';
  const omschr = 'Praktische hulp voor ouders van basisschoolkinderen: thuis helpen met rekenen, lezen en taal, oefenen in de vakantie, en kiezen tussen bijles en een oefenapp.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url, url, name: titel, description: omschr, inLanguage: 'nl-NL', isPartOf: { '@id': SITE + '#website' }, publisher: { '@id': SITE + '#organisatie' }, hasPart: OUDERS.map(o => ({ '@id': `${SITE}ouders/${o.slug}/` })) },
    kruimel([['Op Niveau', SITE], ['Voor ouders', url]]),
  ] };
  pagina['ouders/index.html'] = kop(1, titel, omschr, url, ld) + `<section class="licht-held" aria-label="Inleiding">
  <div class="held">
    <div class="on-label geel">Voor ouders</div>
    <h1>${esc(titel)}</h1>
  </div>
  <div class="vp-golf"></div>
</section>

<main class="wrap">
<article class="verhaal vb-pagina">
  <p class="intro">U wilt uw kind helpen, maar hoe pakt u dat aan? Hier vindt u korte, praktische antwoorden op vragen die veel ouders hebben.</p>
  <ul class="vb-lijst">
${OUDERS.map(o => `    <li><a href="${o.slug}/">${esc(o.titel)}</a></li>`).join('\n')}
  </ul>
  <p>Wilt u weten wat uw kind per groep leert? Kijk bij <a href="../oefenen/">Oefenen per groep</a>.</p>
</article>
` + voet(1);
}

// 3. Schrijven of controleren
for (const [f, html] of Object.entries(pagina)) {
  const vol = path.join(R, f);
  if (CHECK) { if (!fs.existsSync(vol) || fs.readFileSync(vol, 'utf8') !== html) fouten.push(`${f} is niet (opnieuw) gebouwd`); }
  else { fs.mkdirSync(path.dirname(vol), { recursive: true }); fs.writeFileSync(vol, html); }
}

// 4. Sitemap: nieuwe pagina's erin
{
  const sm = path.join(R, 'sitemap.xml');
  let s = fs.readFileSync(sm, 'utf8');
  const urls = Object.keys(pagina).map(f => SITE + f.replace(/index\.html$/, ''));
  const mist = urls.filter(u => !s.includes(`<loc>${u}</loc>`));
  if (CHECK) { for (const u of mist) fouten.push(`sitemap mist ${u}`); }
  else if (mist.length) {
    s = s.replace('</urlset>', mist.map(u => `  <url><loc>${u}</loc><lastmod>${VANDAAG}</lastmod><priority>0.7</priority></url>`).join('\n') + '\n</urlset>');
    fs.writeFileSync(sm, s);
  }
}

// 5. Inhoudscontrole: elke pagina eigen titel en omschrijving, nooit "hangen", geen prijzen in euro behalve in sommen
const titels = new Set();
for (const g of VAKKEN.flatMap(V => V.lijst)) {
  if (titels.has(g.titel)) fouten.push(`dubbele titel ${g.titel}`); titels.add(g.titel);
  if (g.omschrijving.length > 170) fouten.push(`${g.slug}: omschrijving te lang (${g.omschrijving.length})`);
  if (g.vragen.length !== 5) fouten.push(`${g.slug}: ${g.vragen.length} voorbeeldsommen, verwacht 5`);
  const alles = JSON.stringify(g);
  if (/\bhang\w*|\bhing(en)?\b|afhang\w*|afhankelijk|ophang\w*|opgehangen/i.test(alles)) fouten.push(`${g.slug}: "hangen" gebruikt`);
  if (/€\s?\d+,\d\d\s*(per|\/)\s*(maand|jaar)|abonnement kost/i.test(alles)) fouten.push(`${g.slug}: prijs van Op Niveau genoemd`);
}

for (const o of OUDERS) {
  if (titels.has(o.titel)) fouten.push(`dubbele titel ${o.titel}`); titels.add(o.titel);
  if (o.omschrijving.length > 170) fouten.push(`${o.slug}: omschrijving te lang (${o.omschrijving.length})`);
  const alles = JSON.stringify(o);
  if (/\bhang\w*|\bhing(en)?\b|afhang\w*|afhankelijk|ophang\w*|opgehangen/i.test(alles)) fouten.push(`${o.slug}: "hangen" gebruikt`);
  if (/€|euro/i.test(alles)) fouten.push(`${o.slug}: bedrag genoemd`);
  for (const x of o.secties) for (const l of x.links || []) { const doel = path.join(R, l[1].endsWith('/') ? l[1] + 'index.html' : l[1]); if (!fs.existsSync(doel) && !pagina[l[1] + 'index.html']) fouten.push(`${o.slug}: link naar ${l[1]} bestaat niet`); }
}

if (fouten.length) { console.error('Zoekpagina\'s: ' + fouten.length + ' fout(en)\n- ' + fouten.join('\n- ')); process.exit(1); }
console.log(`Zoekpagina's: ${Object.keys(pagina).length} pagina's ${CHECK ? 'in orde' : 'gebouwd'}.`);
