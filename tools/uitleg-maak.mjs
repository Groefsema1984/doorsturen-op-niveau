// Maakt de uitlegpagina's op op-niveau.nl/uitleg/ uit uitleg/films.json en de bestanden in uitleg/<vak>/.
// Nieuwe filmpjes: zet mp4 + vtt + poster in uitleg/<vak>/ en draai `node tools/uitleg-maak.mjs <filmmap> <films.json>`
// (filmmap = map met <vak>/<id>.mp4, zoals /home/user/filmkijker). Zonder argumenten wordt alleen HTML opnieuw gemaakt.
import fs from 'node:fs'; import path from 'node:path';
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), U = path.join(R, 'uitleg');
const VAK = {
  rekenen: { slug: 'rekenen', naam: 'Rekenen', site: 'https://rekenenopniveau.nl/' },
  taal: { slug: 'taal', naam: 'Taal', site: 'https://taal-op-niveau.nl/' },
  lezen: { slug: 'begrijpend-lezen', naam: 'Begrijpend lezen', site: 'https://op-niveau.nl/begrijpend-lezen/' },
  engels: { slug: 'engels', naam: 'Engels', site: 'https://engelsopniveau.nl/' },
  geschiedenis: { slug: 'geschiedenis', naam: 'Geschiedenis', site: 'https://op-niveau.nl/' },
  nt: { slug: 'natuur-en-techniek', naam: 'Natuur en techniek', site: 'https://op-niveau.nl/' },
  verkeer: { slug: 'verkeer', naam: 'Verkeer', site: 'https://op-niveau.nl/' },
  burgerschap: { slug: 'burgerschap', naam: 'Burgerschap', site: 'https://op-niveau.nl/' },
};
const [bron, lijstBron] = process.argv.slice(2);
if (bron) {
  const L = JSON.parse(fs.readFileSync(lijstBron, 'utf8')).filter(f => f.klaar && VAK[f.vak]);
  for (const f of L) { const d = path.join(U, 'films', f.vak); fs.mkdirSync(d, { recursive: true });
    for (const x of ['.mp4', '.vtt', '-poster.jpg']) fs.copyFileSync(path.join(bron, f.vak, f.id + x), path.join(d, f.id + x)); }
  fs.writeFileSync(path.join(U, 'films', 'films.json'), JSON.stringify(L.map(({ id, vak, groep, titel }) => ({ id, vak, groep, titel })), null, 1) + '\n');
}
const FILMS = JSON.parse(fs.readFileSync(path.join(U, 'films', 'films.json'), 'utf8'));
const sjabloon = fs.readFileSync(path.join(R, 'kerst/index.html'), 'utf8');
const kop = sjabloon.slice(0, sjabloon.indexOf('<main')), voet = sjabloon.slice(sjabloon.indexOf('</main>') + 7);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function pagina({ diep, url, titel, beschr, label, h1, lead, knoppen, schema, inhoud }) {
  const up = diep ? '../../' : '../';
  let k = kop.replace(/<title>[^<]*<\/title>/, `<title>${esc(titel)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(beschr)}">`)
    .replace(/https:\/\/op-niveau\.nl\/kerst\//g, url)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(h1)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(beschr)}">`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .replace("img-src 'self' data:;", "img-src 'self' data: https://media.op-niveau.nl; media-src 'self' https://media.op-niveau.nl;")
    .replace(/(connect-src [^;"]*)/, '$1 https://media.op-niveau.nl')
    .replace('</head>', `<link rel="stylesheet" href="${up}uitleg/uitleg.css?v=2">\n</head>`)
    .replace(/<div class="held">[\s\S]*?\n  <\/div>\n<\/header>/, `<div class="held">\n    <div class="on-label geel">${esc(label)}</div>\n    <h1>${esc(h1)}</h1>\n    <p class="kq-lead">${esc(lead)}</p>\n    <p class="kq-knoppen">${knoppen}</p>\n  </div>\n</header>`);
  let v = voet;
  if (diep) { k = k.replace(/(href|src)="\.\.\//g, '$1="../../'); v = v.replace(/(href|src)="\.\.\//g, '$1="../../'); }
  return k + `<main class="wrap uitleg">\n${inhoud}\n</main>` + v;
}
// Sander 11-12: op de site per vak EEN filmpje; alle andere filmpjes alleen in de app (uitleg/films/films.json).
const VOLGORDE = ['rekenen', 'taal', 'lezen', 'topo', 'typen', 'engels', 'geschiedenis', 'nt', 'verkeer', 'burgerschap'];
const NAAM = { topo: 'Topo', typen: 'Typen' };
const TOON = { rekenen: 'g6-breuken', taal: 't4-d-of-t', lezen: 'b5-verwijswoorden', engels: 'e4-tellen', geschiedenis: 'gs6-gouden-eeuw', nt: 'n5-waterkringloop', verkeer: 'v5-rechts-gaat-voor', burgerschap: 'bs7-kinderrechten' };
const BASIS = 'https://op-niveau.nl/uitleg/';
const MEDIA = 'https://media.op-niveau.nl/uitleg/films/';   // filmpjes op eigen media-site (29-12), zodat op-niveau.nl onder 1 GB blijft
const toon = VOLGORDE.map(k => [k, FILMS.find(f => f.id === TOON[k])]);
const kaart = ([k, f]) => { const naam = VAK[k]?.naam || NAAM[k];
  return f ? `<figure class="ul-film" id="${k}"><video crossorigin="anonymous" controls preload="none" playsinline poster="${MEDIA}${k}/${f.id}-poster.jpg"><source src="${MEDIA}${k}/${f.id}.mp4" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="${MEDIA}${k}/${f.id}.vtt"></video><figcaption><span class="ul-vaknaam">${esc(naam)} · groep ${f.groep}</span>${esc(f.titel)}</figcaption></figure>`
    : `<div class="ul-film ul-straks"><div class="ul-leeg">binnenkort</div><figcaption><span class="ul-vaknaam">${esc(naam)}</span>Uitlegfilmpje volgt</figcaption></div>`; };
const schema = { '@context': 'https://schema.org', '@graph': toon.filter(x => x[1]).map(([k, f]) => ({ '@type': 'VideoObject', name: `${f.titel} (groep ${f.groep})`, description: `Uitlegfilmpje ${(VAK[k]?.naam || NAAM[k]).toLowerCase()} voor groep ${f.groep}: ${f.titel}.`, thumbnailUrl: `${MEDIA}${k}/${f.id}-poster.jpg`, contentUrl: `${MEDIA}${k}/${f.id}.mp4`, uploadDate: '2026-12-11', inLanguage: 'nl', isFamilyFriendly: true })) };
fs.writeFileSync(path.join(U, 'index.html'), pagina({ diep: false, url: BASIS,
  titel: 'Uitlegfilmpjes voor groep 3 tot en met 8 | Op Niveau', beschr: 'Bekijk per vak een uitlegfilmpje van Op Niveau: rustige uitleg, voorleesstem, ondertitels en een vraag om zelf te proberen. In de app staan honderden filmpjes, op het niveau van je kind.',
  label: 'Uitleg die past', h1: 'Uitlegfilmpjes', lead: 'Hier zie je per vak één voorbeeld. In de app staat bij elk onderdeel een filmpje. Gaat een onderdeel twee keer mis, dan biedt de app vanzelf het filmpje aan dat daarbij past.',
  knoppen: `<a class="on-knop on-knop-actie vp-groot" href="../app/">▶ Probeer het zelf</a>`, schema,
  inhoud: `<div class="ul-rek">\n${toon.map(kaart).join('\n')}\n</div>\n<section class="ul-uitleg"><h2>Zo werken de filmpjes in de app</h2><ul><li><b>Op het eigen niveau.</b> In de uitlegbibliotheek ziet je kind eerst de filmpjes van zijn eigen niveau.</li><li><b>Op het juiste moment.</b> Gaat een onderdeel twee keer mis, dan verschijnt een korte tip en het filmpje dat erbij hoort.</li><li><b>Meteen weer oefenen.</b> Na het filmpje volgt een makkelijkere vraag over hetzelfde onderdeel.</li><li><b>Nooit verplicht.</b> Kijken mag, oefenen gaat gewoon door.</li></ul></section>` }));
console.log('uitleg:', FILMS.length, 'filmpjes in de app,', toon.filter(x => x[1]).length, 'op de site');
