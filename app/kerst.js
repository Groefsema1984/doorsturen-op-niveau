// ===== Kerst op Niveau · quiz en training =====
// Geen account, niets naar een server: de voortgang staat alleen in de browser op dit apparaat (localStorage).
const KERST_SLEUTEL = 'opn-kerst';
const KERST_NIVNAAM = n => n <= 3 ? 'Kerstbeginner' : n <= 6 ? 'Kerstkenner' : n <= 9 ? 'Kerstexpert' : 'Kerstprofessor';
const KERST_START = [
  { t: 'Groep 3 tot en met 5', n: 2 }, { t: 'Groep 6 tot en met 8', n: 5 },
  { t: 'Middelbare school', n: 8 }, { t: 'Volwassene', n: 10 }
];
// Specials: dezelfde quiz en training voor elk thema. Welke er speelt, kiest schil.js via het adres (#kerst, #nieuwjaar).
const NJ_NIVNAAM = n => n <= 3 ? 'Nieuwsbeginner' : n <= 6 ? 'Nieuwsvolger' : n <= 9 ? 'Nieuwskenner' : 'Nieuwsprofessor';
const SPECIALS = {
  kerst: { id: 'kerst', sleutel: KERST_SLEUTEL, nivnaam: KERST_NIVNAAM, start: KERST_START, cats: KERST_CATS, vragen: KERST_VRAGEN, bron: BRON,
    titel: 'Wat is jouw kerstniveau?', woord: 'kerstniveau', Woord: 'Kerstniveau', quiz: 'kerstquiz', emoji: '🎄', icoon: () => boomSvg(),
    intro: 'Tien vragen over kerst: de betekenis, de geschiedenis, tradities in de wereld, taal en een paar sommen. De vragen passen zich aan jou aan. Daarna weet je welk kerstniveau je hebt, van 1 tot 12. En dat kun je omhoog trainen.',
    deelTitel: 'Kerst op Niveau', deelUrl: 'https://op-niveau.nl/kerst/', plaatjeKop: 'WAT IS JOUW KERSTNIVEAU?', plaatjeUrl: 'op-niveau.nl/kerst', plaatjeKleur: '#2E7D4F', bestand: 'mijn-kerstniveau.png', klas: true },
  nieuwjaar: { id: 'nieuwjaar', sleutel: 'opn-nieuwjaar-2026', nivnaam: NJ_NIVNAAM, cats: typeof NJ_CATS !== 'undefined' ? NJ_CATS : [], vragen: typeof NJ_VRAGEN !== 'undefined' ? NJ_VRAGEN : [], bron: typeof NJ_BRON !== 'undefined' ? NJ_BRON : {},
    start: [{ t: 'Groep 3 tot en met 5', n: 2, kind: true }, { t: 'Groep 6 tot en met 8', n: 4, kind: true }, { t: 'Middelbare school', n: 7, naar: 'tieners' }, { t: 'Volwassene', n: 9 }],
    titel: 'Hoe goed ken jij 2026?', woord: 'nieuwsniveau', Woord: 'Nieuwsniveau', quiz: 'jaaroverzichtquiz', emoji: '🎆', icoon: () => vuurwerkSvg(), klas: true,
    intro: 'Tien vragen over 2026: sport, Nederland, de wereld, de ruimte, feesten en een paar sommen. De vragen passen zich aan jou aan. Daarna weet je je nieuwsniveau, van 1 tot 12. En dat kun je omhoog trainen.',
    deelTitel: 'Jaaroverzicht 2026 · Op Niveau', deelUrl: 'https://op-niveau.nl/2026/', plaatjeKop: 'HOE GOED KEN JIJ 2026?', plaatjeUrl: 'op-niveau.nl/2026', plaatjeKleur: '#7B55D6', bestand: 'mijn-nieuwsniveau-2026.png' },
  // Nieuwjaarsquiz voor tieners (12-18 jaar, Sander 15-12): 104 vragen, 2 per week. Klassikaal kan het hele jaar week voor week.
  tieners: { id: 'tieners', map: 'nieuwjaar', sleutel: 'opn-2026-tieners', nivnaam: NJ_NIVNAAM, cats: typeof NJT_CATS !== 'undefined' ? NJT_CATS : [], vragen: typeof NJT_VRAGEN !== 'undefined' ? NJT_VRAGEN : [], bron: typeof NJT_BRON !== 'undefined' ? NJT_BRON : {},
    start: [{ t: 'Klas 1 en 2', n: 5 }, { t: 'Klas 3 en 4', n: 7 }, { t: 'Klas 5 en 6', n: 9 }],
    titel: 'Nieuwjaarsquiz 2026', woord: 'nieuwsniveau', Woord: 'Nieuwsniveau', quiz: 'nieuwjaarsquiz', emoji: '🎆', icoon: () => vuurwerkSvg(), klas: true, jaar: true,
    intro: 'Hoe goed heb jij het nieuws van 2026 gevolgd? Tien vragen over sport, muziek, games, Nederland en de wereld. De vragen passen zich aan jou aan. Daarna weet je je nieuwsniveau, van 1 tot 12. En dat kun je omhoog trainen.',
    deelTitel: 'Nieuwjaarsquiz 2026 · Op Niveau', deelUrl: 'https://op-niveau.nl/2026/', plaatjeKop: 'HOE GOED KEN JIJ 2026?', plaatjeUrl: 'op-niveau.nl/2026', plaatjeKleur: '#7B55D6', bestand: 'mijn-nieuwsniveau-2026.png' }
};
const spMap = () => SP.map || SP.id;
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const weekMaand = w => MAANDEN[Math.min(11, new Date(2026, 0, 1 + (w - 1) * 7 + 3).getMonth())];
let SP = SPECIALS.kerst;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b };
const kies = v => v === 'mc' || v === 'wn' || v === 'plaatje';

function kLaad(sl){ try { const x = JSON.parse(localStorage.getItem(sl || SP.sleutel) || 'null'); if (x && x.v === 1) return x } catch (e) {} return { v: 1, niv: 0, best: 0, start: 0, cats: {}, gezien: [], quizzen: 0, rondes: 0 } }
let K = kLaad();
function kBewaar(){ if (SES && SES.modus === 'klas') return; try { localStorage.setItem(SP.sleutel, JSON.stringify(K)) } catch (e) {} }
let SES = null;
// Wissel van special (kerst, nieuwjaar): andere vragen en een eigen voortgang op dit apparaat
// Plaatjes van deze special alvast ophalen (klein, samen een paar tientallen kB), zodat ze er meteen staan
function laadPlaatjes(){ if (SP.geladen) return; SP.geladen = true; const f = new Set(); SP.vragen.forEach(q => { if (q.beeld) f.add(q.beeld); if (q.film) f.add(q.film + '.jpg'); if (q.vorm === 'plaatje') q.opties.forEach(o => f.add(o)) }); f.forEach(n => { const i = new Image(); i.src = spMap() + '/' + n }) }
function kiesSpecial(id){ const x = SPECIALS[id] || SPECIALS.kerst; if (x !== SP) { SP = x; K = kLaad(); SES = null } }
// Kinderversie en klassikaal: alleen vragen die voor de basisschool geschreven zijn
// Kinderset: alleen als de special vragen met kind: true heeft (nieuwjaar). Kerst kiest voor kinderen op niveau.
// Proefstand (11-12): vaste plekken voor plaatjes en filmpjes alleen met ?beeld=1 (blijft onthouden op dit apparaat), ?beeld=0 zet het uit.
// Zonder proefstand doen de filmpjesvragen niet mee. Weg te halen zodra Sander het op op-niveau.nl goedkeurt.
const KERST_BEELD = (() => { try { const m = /[?&]beeld=([01])/.exec(location.search); if (m) localStorage.setItem('kerst-beeld', m[1]); return localStorage.getItem('kerst-beeld') === '1' } catch (e) { return false } })();
const spVragen = () => { const v = (K.kind || (SES && SES.modus === 'klas')) && SP.vragen.some(q => q.kind) ? SP.vragen.filter(q => q.kind) : SP.vragen; return KERST_BEELD ? v : v.filter(q => !q.film) };

// ---------- vragen kiezen ----------
// Soort: 'beeld' = vraag met een plaatje, 'film' = vraag met een filmpje (Sander 11-12: per quiz 4 plaatjes en 2 filmpjes)
const isBeeld = q => !q.film && (q.vorm === 'plaatje' || !!q.beeld);
function kiesVraag(L, cat, gebruikt, vormen, soort){
  const twee = vormen.length >= 2 && kies(vormen[vormen.length - 1]) && kies(vormen[vormen.length - 2]);  // nooit 3x meerkeuze achter elkaar
  const past = q => !soort || (soort === 'film' ? !!q.film : soort === 'geenfilm' ? !q.film : isBeeld(q));
  let kand = spVragen().filter(q => !gebruikt.includes(q.id) && (!cat || q.cat === cat) && past(q) && !(twee && kies(q.vorm)));
  if (!kand.length) kand = spVragen().filter(q => !gebruikt.includes(q.id) && (!cat || q.cat === cat) && past(q));
  if (!kand.length) return null;
  const score = q => Math.abs(q.niv - L) + (K.gezien.includes(q.id) ? 1.5 : 0) + Math.random() * 0.9;
  return kand.map(q => [score(q), q]).sort((a, b) => a[0] - b[0])[0][1];
}
function cirkel(b, k, maat = 56){
  const c = maat / 2, r = c - 6, sw = 7, a = Math.min(359, 3.6 * b);
  const p = x => [c + r * Math.sin(x * Math.PI / 180), c - r * Math.cos(x * Math.PI / 180)];
  const [x1, y1] = p(a); const boog = b >= 100 ? `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${k}" stroke-width="${sw}"/>` : b > 0 ? `<path d="M${c} ${c - r} A${r} ${r} 0 ${a > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${k}" stroke-width="${sw}" stroke-linecap="round"/>` : '';
  return `<svg viewBox="0 0 ${maat} ${maat}" width="${maat}" height="${maat}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--on-ring)" stroke-width="${sw}"/>${boog}</svg>`;
}
const catPct = id => { const x = K.cats[id]; return x && x.t ? Math.round(100 * x.g / x.t) : 0 };

// ---------- schermen ----------
function kerstVoet(){ return winkelApp()
  ? `<p class="sterretje">* Je voortgang van de specials staat alleen op dit apparaat, in deze app. Verwijder je de app, dan begin je opnieuw. Er gaat niets naar ons toe.</p>`
  : `<p class="sterretje">* Je ${SP.woord} wordt alleen in deze browser op dit apparaat bewaard. Wis je de geschiedenis van de browser, of speel je op een ander apparaat, dan begin je weer bij het begin. Er gaat niets naar ons toe.</p>` }
// Links naar de app in de winkels. Leeg = nog niet beschikbaar: dan staat er "binnenkort" en de uitleg voor het beginscherm.
// 8-12: de app staat nog niet in de Nederlandse App Store (de link gaf 'niet gevonden'). Pas invullen als de pagina in Nederland opent:
// ios: 'https://apps.apple.com/nl/app/id6844096679'
const KERST_WINKEL = { ios: '', android: 'https://play.google.com/store/apps/details?id=nl.opniveau.app' };
// Tip in de browser: blijf spelen in de app of zet de pagina op het beginscherm (niet in de winkel-app zelf)
function kerstAppTip(){
  if (winkelApp()) return '';
  const knoppen = [KERST_WINKEL.ios && `<a class="on-knop on-knop-actie" href="${KERST_WINKEL.ios}" rel="noopener">Download in de App Store</a>`,
    KERST_WINKEL.android && `<a class="on-knop on-knop-actie" href="${KERST_WINKEL.android}" rel="noopener">Download in Google Play</a>`].filter(Boolean).join('');
  return `<div class="k-kaart k-tip"><b>📱 Blijf spelen op je telefoon</b>
    <p>${knoppen ? `Zet de Op Niveau-app op je telefoon. Daar kun je de ${SP.quiz} blijven spelen, en je kunt er ook alle tien de vakken oefenen.` : 'De Op Niveau-app komt binnenkort in de App Store en Google Play. Tot die tijd zet je deze pagina op je beginscherm, dan werkt hij als een app.'}</p>
    ${knoppen ? `<div class="k-knoppen">${knoppen}</div>${KERST_WINKEL.android ? '' : `<p class="zacht klein">Heb je Android? De app komt binnenkort in Google Play. Tot die tijd tik je op de drie puntjes en kies je "Toevoegen aan startscherm".</p>`}` : `<p>Op een iPhone: tik op het deelknopje en kies "Zet op beginscherm". Op Android: tik op de drie puntjes en kies "Toevoegen aan startscherm".</p>`}
    <p class="zacht klein">Kwam je hier via WhatsApp, Instagram of Facebook? Open de pagina dan eerst in Safari of Chrome. Anders onthoudt je telefoon je ${SP.woord} misschien niet.</p></div>`;
}
function kerstIntro(){
  if (K.niv) return kerstUitslag();
  app(`<section class="k-held"><div class="k-boom" aria-hidden="true">${SP.icoon()}</div>
    <span class="on-label geel">Gratis · zonder account</span><h1>${esc(SP.titel)}</h1>
    <p>${esc(SP.intro)}</p></section>
    <div class="k-kaart"><h2>Wie speelt er?</h2><p class="zacht">Dan beginnen we op een passend niveau.</p>
    <div class="k-start">${SP.start.map((s, i) => `<button class="on-knop k-startknop" data-s="${i}">${esc(s.t)}</button>`).join('')}</div></div>
    ${klasKaart()}${kerstVoet()}`);
  $$('.k-startknop').forEach(b => b.onclick = () => { const s = SP.start[+b.dataset.s]; if (s.naar) { location.hash = s.naar; return } K.start = s.n; K.kind = !!s.kind; kBewaar(); startQuiz(s.n) });
  koppelKlas();
}
// Klassikaal: de basisschoolquiz heeft tien vragen; de jaarquiz (tieners) kiest een korte ronde, een kwartaal of het hele jaar week voor week
const KLAS_KEUZES = [{ t: 'Korte ronde: 15 vragen door het jaar', n: 15 }, { t: 'Januari tot en met maart', w: [1, 13] }, { t: 'April tot en met juni', w: [14, 26] }, { t: 'Juli tot en met september', w: [27, 39] }, { t: 'Oktober tot en met december', w: [40, 52] }, { t: 'Heel 2026, week voor week (104 vragen)', w: [1, 52] }];
function klasKaart(){
  if (!SP.klas) return '';
  if (!SP.jaar) return `<div class="k-kaart k-klaskaart"><h2>Samen in de klas</h2><p class="zacht">Voor op het digibord: tien vragen voor de basisschool, met grote letters. Bespreek elke vraag en kies samen een antwoord. Bij een fout krijgt de klas eerst een tip. Er wordt niets bewaard.</p>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="kKlas">Start in de klas</button></div></div>`;
  return `<div class="k-kaart k-klaskaart"><h2>Samen in de klas</h2><p class="zacht">Voor op het digibord, met grote letters. De vragen komen in de volgorde van het jaar. Bespreek elke vraag en kies samen een antwoord. Bij een fout krijgt de klas eerst een tip. Er wordt niets bewaard.</p>
    <div class="k-start">${KLAS_KEUZES.map((k, i) => `<button class="on-knop ${i ? 'on-knop-rand donker' : 'on-knop-actie'} k-klasknop" data-k="${i}">${esc(k.t)}</button>`).join('')}</div></div>`;
}
function koppelKlas(){
  const kl = $('#kKlas'); if (kl) kl.onclick = () => startKlas();
  $$('.k-klasknop').forEach(b => b.onclick = () => startKlas(KLAS_KEUZES[+b.dataset.k]));
}
// Vanaf de uitslag naar de klaskeuze van de jaarquiz
function kerstIntroKlas(){ app(`${klasKaart()}${kerstVoet()}`); koppelKlas() }
function startQuiz(L){
  laadPlaatjes();
  const cats = schud([1, 2, 3, 4, 5, 6]).concat(schud([1, 2, 3, 4, 5, 6]).slice(0, 4));
  SES = { modus: 'quiz', cats, n: 10, i: 0, L, Ls: [], goed: 0, gebruikt: [], vormen: [], log: [] };
  volgende();
}
function startKlas(keuze){
  laadPlaatjes();
  const cats = schud([1, 2, 3, 4, 5, 6]).concat(schud([1, 2, 3, 4, 5, 6]).slice(0, 4));
  SES = { modus: 'klas', cats, n: 10, i: 0, L: 3, Ls: [], goed: 0, gebruikt: [], vormen: [], log: [], keuze };
  if (keuze) { SES.lijst = klasLijst(keuze); SES.n = SES.lijst.length }
  volgende();
}
// Vragen in de volgorde van het jaar. Korte ronde: per stuk van het jaar één vraag, nooit drie keer meerkeuze achter elkaar.
function klasLijst(k){
  const alle = spVragen().slice().sort((a, b) => a.week - b.week || 0);
  if (k.w) return alle.filter(q => q.week >= k.w[0] && q.week <= k.w[1]);
  const drie = l => l.some((q, i) => i > 1 && kies(q.vorm) && kies(l[i - 1].vorm) && kies(l[i - 2].vorm));
  let l = [];
  for (let poging = 0; poging < 60; poging++) {
    l = [];
    for (let j = 0; j < k.n; j++) { const van = Math.floor(j * alle.length / k.n), tot = Math.floor((j + 1) * alle.length / k.n); l.push(alle[van + Math.floor(Math.random() * (tot - van))]) }
    if (!drie(l)) break;
  }
  return l;
}
function startTraining(cat){
  laadPlaatjes();
  SES = { modus: 'train', cat, n: 6, i: 0, L: K.niv || K.start || 5, Ls: [], goed: 0, gebruikt: [], vormen: [], log: [] };
  volgende();
}
function volgende(){
  if (SES.i >= SES.n) return klaarSessie();
  if (SES.lijst) { const q = SES.lijst[SES.i]; SES.q = q; SES.poging = 0; SES.klaar = false; SES.gebruikt.push(q.id); SES.vormen.push(q.vorm); return toonVraag(q) }
  const cat = SES.modus === 'train' ? SES.cat : SES.cats[SES.i];
  // Vaste plekken in de quiz van tien: vraag 2, 5, 7 en 9 met een plaatje, vraag 4 en 8 met een filmpje (categorie mag dan wisselen)
  const soort = KERST_BEELD && SES.modus !== 'train' && SP.id === 'kerst' ? ({ 1: 'beeld', 4: 'beeld', 6: 'beeld', 8: 'beeld', 3: 'film', 7: 'film' })[SES.i] : '';
  const q = (soort && kiesVraag(SES.L, 0, SES.gebruikt, SES.vormen, soort)) || kiesVraag(SES.L, cat, SES.gebruikt, SES.vormen, KERST_BEELD && SES.modus !== 'train' && SP.id === 'kerst' ? 'geenfilm' : '') || kiesVraag(SES.L, 0, SES.gebruikt, SES.vormen, '');
  if (!q) return klaarSessie();
  SES.q = q; SES.poging = 0; SES.klaar = false; SES.gebruikt.push(q.id); SES.vormen.push(q.vorm);
  toonVraag(q);
}
function toonVraag(q){
  stopLezen();
  const c = SP.cats.find(x => x.id === q.cat);
  const kop = SES.modus !== 'train' ? `Vraag ${SES.i + 1} van ${SES.n}${SES.lijst && q.week ? ` · week ${q.week}, ${weekMaand(q.week)}` : ''}` : `Training ${esc(c.naam)} · ${SES.i + 1} van ${SES.n}`;
  app(`<div class="k-vraagkop"><button class="k-stop" id="kStop">✕ Stoppen</button><span>${kop}</span></div>
    <div class="k-balk" aria-hidden="true"><i data-css="width:${100 * SES.i / SES.n}%"></i></div>
    <div class="k-kaart k-vraag" data-css="--ck:${c.k}"><div class="k-vraagboven"><span class="k-cat">${c.ic} ${esc(c.naam)}</span>${kanLezen() ? '<button class="k-lees" id="kLees" aria-label="Lees de vraag voor">🔊 Lees voor</button>' : ''}</div>
    ${q.beeld ? `<img class="k-beeld" src="${spMap()}/${esc(q.beeld)}" alt="${esc(q.alt || '')}" width="300" height="200">${q.foto ? `<p class="k-fotobron">Foto: ${esc(q.foto)}, via Wikimedia Commons</p>` : ''}` : ''}${q.film ? `<div class="k-film"><video id="kFilm" poster="${spMap()}/${esc(q.film)}.jpg" playsinline muted preload="none" data-src="${spMap()}/${esc(q.film)}.mp4" aria-label="${esc(q.alt || 'Filmpje bij de vraag')}"></video><button class="k-filmknop" id="kFilmOpnieuw" type="button">↻ Bekijk opnieuw</button></div>` : ''}<h2 id="kVraag">${esc(q.vraag)}</h2><div id="kAntw">${antwoordVak(q)}</div><div id="kFb" aria-live="polite"></div>
    <div class="k-knoppen" id="kKnoppen"><button class="on-knop on-knop-actie" id="kCheck">Controleer</button></div></div>${kerstVoet()}`);
  document.body.classList.toggle('k-klas', SES.modus === 'klas');
  $('#kStop').onclick = () => { SES = null; document.body.classList.remove('k-klas'); kerstIntro() };
  $('#kCheck').onclick = controleer;
  koppelInvoer(q);
  const fv = $('#kFilm'); if (fv) laadFilm(fv);
  if (kanLezen()) $('#kLees').onclick = () => leesVoor(voorleesVraag(q));
}
// Filmpje: eerst helemaal ophalen en als blob afspelen. Zo werkt het ook op servers zonder byte-ranges (Safari eist die bij een gewone mp4-link).
function laadFilm(fv){
  const knop = $('#kFilmOpnieuw');
  const speel = () => { try { fv.currentTime = 0 } catch (e) {} const p = fv.play(); if (p && p.catch) p.catch(() => { knop.textContent = '▶ Speel het filmpje af' }) };
  knop.onclick = speel; fv.onclick = speel;
  if (SP.blobUrl) { URL.revokeObjectURL(SP.blobUrl); SP.blobUrl = '' }
  fetch(fv.dataset.src).then(r => { if (!r.ok) throw new Error(r.status); return r.blob() }).then(b => {
    if (!document.body.contains(fv)) return;
    SP.blobUrl = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'video/mp4' }));
    fv.src = SP.blobUrl; speel();
  }).catch(() => { fv.src = fv.dataset.src; knop.textContent = '▶ Speel het filmpje af' });
}
// Voorlezen alleen met Aoede (zelfde stem en server als de vakken, begrijpend-lezen/aoede.js), alleen als je op de knop tikt.
// Nooit de stem van het apparaat (Sander 10-12): lukt een zin niet, dan stopt het voorlezen met een korte melding.
const kanLezen = () => typeof aoedeUrl === 'function' && typeof aoedeSpeel === 'function';
async function leesVoor(t){
  if (!kanLezen()) return;
  stopLezen(); aoedeOntgrendel(); const beurt = AOEDE.beurt; AOEDE.bezig = true;
  const rij = aoedeZinnen([].concat(t).join(' '));
  rij.slice(0, 3).forEach(z => aoedeUrl(z, 'nl'));
  aoedeBalkStart(rij.reduce((n, z) => n + z.length, 0));
  for (let i = 0; i < rij.length; i++) {
    if (beurt !== AOEDE.beurt) return;
    if (rij[i + 3]) aoedeUrl(rij[i + 3], 'nl');
    let url = null;
    for (let x = 0; x < 3 && !url && !AOEDE.vol && beurt === AOEDE.beurt; x++) url = await aoedeUrl(rij[i], 'nl');   // een nieuwe zin opnemen duurt soms even
    if (beurt !== AOEDE.beurt) return;
    aoedeBalkZin(rij[i].length, true);
    if (!url || !(await aoedeSpeel(url, 1) || (beurt === AOEDE.beurt && await aoedeSpeel(url, 1)))) {
      if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(false); melding('Voorlezen lukt nu even niet. Probeer het straks nog eens.') }
      return;
    }
    aoedeBalkZinKlaar();
  }
  if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(true) }
}
function stopLezen(){ if (typeof aoedeStop === 'function') aoedeStop() }
function voorleesVraag(q){
  const punt = t => /[.!?]$/.test(t) ? t : t + '.';
  if (q.vorm === 'wn') return ['Waar of niet waar?', punt(q.vraag)];
  if (q.vorm === 'mc') return [punt(q.vraag)].concat(SES.volg.map(i => punt(q.opties[i])));
  return [punt(q.vraag)];
}
function antwoordVak(q){
  if (q.vorm === 'mc') { SES.volg = schud(q.opties.map((_, i) => i)); return `<div class="k-opties" role="radiogroup" aria-labelledby="kVraag">${SES.volg.map(i => `<button class="k-optie" role="radio" aria-checked="false" data-i="${i}">${esc(q.opties[i])}</button>`).join('')}</div>` }
  if (q.vorm === 'plaatje') { SES.volg = schud(q.opties.map((_, i) => i)); return `<div class="k-opties k-plaatjes" role="radiogroup" aria-labelledby="kVraag">${SES.volg.map(i => `<button class="k-optie k-plaatje" role="radio" aria-checked="false" data-i="${i}"><img src="${spMap()}/${esc(q.opties[i])}" alt="${esc(q.alts[i])}" width="120" height="120"></button>`).join('')}</div>` }
  if (q.vorm === 'wn') return `<div class="k-opties twee" role="radiogroup" aria-labelledby="kVraag"><button class="k-optie" role="radio" aria-checked="false" data-i="1">Waar</button><button class="k-optie" role="radio" aria-checked="false" data-i="0">Niet waar</button></div>`;
  if (q.vorm === 'invul') return `<input class="k-invoer" id="kIn" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-labelledby="kVraag" placeholder="Typ je antwoord">`;
  if (q.vorm === 'getal') return `<div class="k-getal"><input class="k-invoer" id="kIn" type="text" inputmode="decimal" autocomplete="off" aria-labelledby="kVraag" placeholder="Je antwoord">${q.eenheid ? `<span>${esc(q.eenheid)}</span>` : ''}</div>`;
  if (q.vorm === 'volgorde') { SES.rij = []; SES.items = schud(q.items); return `<p class="zacht klein">Tik de onderdelen aan in de goede volgorde.</p><ol class="k-rij" id="kRij"></ol><div class="k-opties" id="kPool">${SES.items.map(t => `<button class="k-optie" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div><button class="k-opnieuw" id="kLeeg">Opnieuw beginnen</button>` }
  if (q.vorm === 'koppel') { const rechts = schud([...new Set(q.paren.map(p => p[1]))]); return `<div class="k-koppel">${q.paren.map((p, i) => `<label class="k-paar"><span>${esc(p[0])}</span><select data-i="${i}"><option value="">Kies…</option>${rechts.map(r => `<option>${esc(r)}</option>`).join('')}</select></label>`).join('')}</div>` }
  return '';
}
function koppelInvoer(q){
  $$('.k-opties:not(#kPool) .k-optie').forEach(b => b.onclick = () => { if (SES.klaar) return; $$('.k-optie').forEach(x => { x.classList.remove('kies'); x.setAttribute('aria-checked', 'false') }); b.classList.add('kies'); b.setAttribute('aria-checked', 'true'); SES.keuze = +b.dataset.i });
  SES.keuze = null;
  const inv = $('#kIn'); if (inv) { inv.focus(); inv.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); SES.klaar ? $('#kVerder') && $('#kVerder').click() : controleer() } } }
  if (q.vorm === 'volgorde') {
    const teken = () => { $('#kRij').innerHTML = SES.rij.map(t => `<li>${esc(t)}</li>`).join(''); $$('#kPool .k-optie').forEach(b => b.disabled = SES.rij.includes(b.dataset.t)) };
    $$('#kPool .k-optie').forEach(b => b.onclick = () => { if (SES.klaar) return; SES.rij.push(b.dataset.t); teken() });
    $('#kLeeg').onclick = () => { if (SES.klaar) return; SES.rij = []; teken() };
  }
}
const norm = s => String(s || '').toLowerCase().normalize('NFC').replace(/[.,!?;:'"()]/g, ' ').replace(/\s+/g, ' ').trim();
function getalVan(s, q){
  let t = String(s || '').trim().toLowerCase().replace(/€|%|°c|°|graden|procent|dagen|km\/u|cm³|cm3|kwh|minuten|minuut|min|jaar|cm|gram|meter|uur|\s/g, '');
  if (q.eenheid === 'uur') t = t.replace(/[:.]00$/, '');
  const br = t.match(/^(-?\d+)\/(\d+)$/); if (br) return +br[1] / +br[2];
  t = t.replace(/[−–]/g, '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  return t === '' || isNaN(+t) ? null : +t;
}
// antwoord beoordelen: true, false of null (nog niets ingevuld)
function beoordeel(q){
  if (q.vorm === 'mc' || q.vorm === 'plaatje') return SES.keuze == null ? null : SES.keuze === q.antw;
  if (q.vorm === 'wn') return SES.keuze == null ? null : (SES.keuze === 1) === q.antw;
  if (q.vorm === 'invul') { const v = norm($('#kIn').value); return v ? q.antw.map(norm).includes(v) : null }
  if (q.vorm === 'getal') { const v = getalVan($('#kIn').value, q); return v == null ? null : Math.abs(v - q.antw) <= (q.marge || 1e-9) }
  if (q.vorm === 'volgorde') return SES.rij.length < q.items.length ? null : SES.rij.every((t, i) => t === q.items[i]);
  if (q.vorm === 'koppel') { const s = $$('.k-koppel select'); if (s.some(x => !x.value)) return null; return s.every(x => x.value === q.paren[+x.dataset.i][1]) }
  return false;
}
function goedAntwoord(q){
  if (q.vorm === 'mc') return q.opties[q.antw];
  if (q.vorm === 'plaatje') return q.alts[q.antw];
  if (q.vorm === 'wn') return q.antw ? 'Waar' : 'Niet waar';
  if (q.vorm === 'invul') return q.antw[0];
  if (q.vorm === 'getal') return String(q.antw).replace('.', ',') + (q.eenheid ? ' ' + q.eenheid : '');
  if (q.vorm === 'volgorde') return q.items.join(' → ');
  if (q.vorm === 'koppel') return q.paren.map(p => p[0] + ': ' + p[1]).join(' · ');
  return '';
}
function gegevenAntwoord(q){
  if (q.vorm === 'mc') return SES.keuze == null ? '' : q.opties[SES.keuze];
  if (q.vorm === 'plaatje') return SES.keuze == null ? '' : q.alts[SES.keuze];
  if (q.vorm === 'wn') return SES.keuze == null ? '' : (SES.keuze === 1 ? 'Waar' : 'Niet waar');
  if (q.vorm === 'invul' || q.vorm === 'getal') { const v = $('#kIn'); return v ? v.value.trim() : '' }
  if (q.vorm === 'volgorde') return SES.rij.join(' → ');
  if (q.vorm === 'koppel') return $$('.k-koppel select').map(x => q.paren[+x.dataset.i][0] + ': ' + (x.value || '–')).join(' · ');
  return '';
}
// Lijst met fouten na een quiz of training: tik op een vraag voor je eigen antwoord, het goede antwoord en de uitleg
function foutenLijst(log){
  const f = (log || []).filter(x => !x.goed); if (!f.length) return '';
  return `<div class="k-kaart k-fouten"><h2>Bekijk je fouten</h2><p class="zacht">Tik op een vraag om te zien wat het goede antwoord is en waarom.</p>
    ${f.map(x => `<details class="k-fout"><summary>${esc(x.vraag)}</summary><div class="k-fb fout"><p>Jouw antwoord: <b>${esc(x.gegeven || '–')}</b></p><p>Goed antwoord: <b>${esc(x.juist)}</b></p><p>${esc(x.uitleg)}</p></div></details>`).join('')}</div>`;
}
function bronTekst(q){ const b = SP.bron[q.bron]; if (!b) return ''; return `<p class="k-bron">Bron: ${b.u ? `<a href="${esc(b.u)}" target="_blank" rel="noopener">${esc(b.n)}</a>` : esc(b.n)}</p>` }
function controleer(){
  const q = SES.q; if (SES.klaar) return;
  const r = beoordeel(q);
  if (SES.poging === 0 && r === false) { SES.eerste = gegevenAntwoord(q); SES.eersteKeuze = SES.keuze }
  if (r === null) { $('#kFb').innerHTML = `<div class="k-fb">Kies of vul eerst een antwoord in.</div>`; return }
  SES.poging++;
  // training: bij de eerste fout eerst een hint en nog een kans
  if (!r && (SES.modus !== 'quiz' || K.kind || (K.start && K.start <= 2)) && SES.poging === 1) { $('#kFb').innerHTML = `<div class="k-fb fout"><b>Nog niet goed.</b> Tip: ${esc(q.hint)}</div>`; return }
  SES.klaar = true;
  const telt = SES.poging === 1 && r;
  if (SES.modus !== 'klas') { const x = K.cats[q.cat] || { g: 0, t: 0 }; x.t++; if (telt) x.g++; K.cats[q.cat] = x;
    if (!K.gezien.includes(q.id)) K.gezien.push(q.id) }
  SES.log.push({ id: q.id, niv: q.niv, goed: telt, vraag: q.vraag, gegeven: SES.eerste || gegevenAntwoord(q), juist: goedAntwoord(q), uitleg: q.uitleg }); SES.eerste = '';
  if (telt) SES.goed++;
  SES.L = Math.max(1, Math.min(12, SES.L + (telt ? 1 : -1))); SES.Ls.push(SES.L);
  kBewaar();
  $$('#kAntw button, #kAntw input, #kAntw select').forEach(e => e.disabled = true);
  if (q.vorm === 'mc' || q.vorm === 'wn' || q.vorm === 'plaatje') $$('.k-opties .k-optie').forEach(b => { const i = +b.dataset.i; const juist = q.vorm !== 'wn' ? i === q.antw : (i === 1) === q.antw; if (juist) b.classList.add('goed'); else if (b.classList.contains('kies')) b.classList.add('fout') });
  const waarom = !telt && q.waarom && SES.eersteKeuze != null ? q.waarom[SES.eersteKeuze] || '' : ''; SES.eersteKeuze = null;
  $('#kFb').innerHTML = `<div class="k-fb ${r ? 'goed' : 'fout'}"><b>${r ? (telt ? 'Goed zo!' : 'Nu goed!') : 'Helaas, dit is het goede antwoord: ' + esc(goedAntwoord(q))}</b>${waarom ? `<p>${esc(waarom)}</p>` : ''}<p>${esc(q.uitleg)}</p>${bronTekst(q)}</div>`;
  $('#kKnoppen').innerHTML = `<button class="on-knop on-knop-actie" id="kVerder">${SES.i + 1 >= SES.n ? 'Bekijk je uitslag' : 'Volgende vraag →'}</button>`;
  $('#kVerder').onclick = () => { SES.i++; volgende() }; $('#kVerder').focus();
  if (kanLezen()) { const lb = document.createElement('button'); lb.className = 'k-lees'; lb.textContent = '🔊 Lees de uitleg voor'; lb.onclick = () => leesVoor([r ? (telt ? 'Goed zo!' : 'Nu goed!') : 'Het goede antwoord is: ' + goedAntwoord(q) + '.'].concat(waarom ? [waarom] : [], [q.uitleg])); $('#kFb .k-fb').appendChild(lb) }
}
function klaarSessie(){ stopLezen(); document.body.classList.remove('k-klas'); return SES.modus === 'quiz' ? klaarQuiz() : SES.modus === 'klas' ? klaarKlas() : klaarTraining() }
function klaarKlas(){
  const goed = SES.goed, n = SES.log.length, log = SES.log, keuze = SES.keuze; SES = null;
  app(`<div class="k-kaart k-midden"><span class="k-groot" aria-hidden="true">${SP.emoji}</span><h1>Klaar!</h1>
    <p>Jullie hadden er ${goed} van de ${n} in één keer goed.</p>
    <p>${goed >= 0.8 * n ? `Wat een ${SP.id === 'kerst' ? 'kerstkenners' : 'nieuwskenners'}!` : goed >= 0.5 * n ? 'Goed gedaan samen!' : 'Knap geprobeerd! Bekijk hieronder de uitleg bij de fouten.'}</p>
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="kNogKlas">Nog een ronde</button><button class="on-knop on-knop-rand donker" id="kTerug">Terug naar het begin</button></div></div>${foutenLijst(log)}${kerstVoet()}`);
  $('#kNogKlas').onclick = () => keuze ? startKlas(keuze) : startKlas();
  $('#kTerug').onclick = kerstIntro;
}
function klaarQuiz(){
  const laatste = SES.Ls.slice(-5); let n = laatste.length ? Math.round(laatste.reduce((a, b) => a + b, 0) / laatste.length) : 1;
  if (!SES.goed) n = 1; n = Math.max(1, Math.min(12, n));
  const oud = K.niv; K.niv = n; K.best = Math.max(K.best || 0, n); K.quizzen++; K.klaarRonde = K.rondes; kBewaar();
  const log = SES.log; SES = null; kerstUitslag(oud, log);
}
function klaarTraining(){
  const goed = SES.goed, n = SES.log.length, cat = SES.cat, log = SES.log; K.rondes++; kBewaar(); SES = null;
  const c = SP.cats.find(x => x.id === cat);
  app(`<div class="k-kaart k-midden"><span class="k-groot" aria-hidden="true">${c.ic}</span><h1>Training klaar</h1>
    <p>Je had er ${goed} van de ${n} in één keer goed bij ${esc(c.naam)}.</p>
    <p>Klaar voor een nieuwe quiz? Daarmee kan je ${SP.woord} omhoog.</p>
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="kNieuw">Doe een nieuwe quiz</button><button class="on-knop on-knop-rand donker" id="kMeer">Nog een onderdeel trainen</button></div></div>${foutenLijst(log)}${kerstVoet()}`);
  $('#kNieuw').onclick = () => startQuiz(K.niv || K.start || 5);
  $('#kMeer').onclick = () => kerstUitslag();
}
function deelTekst(){ return SP.id === 'kerst'
  ? `Mijn kerstniveau is ${K.niv} (${KERST_NIVNAAM(K.niv)})! 🎄 Wat is jouw kerstniveau? Doe gratis de kerstquiz van Op Niveau:`
  : `Mijn nieuwsniveau over 2026 is ${K.niv} (${SP.nivnaam(K.niv)})! ${SP.emoji} Hoe goed ken jij 2026? Doe gratis het jaaroverzicht van Op Niveau:` }
function kerstUitslag(oud, log){
  const n = K.niv, omhoog = oud && n > oud, mag = K.rondes > (K.klaarRonde || 0);
  app(`<section class="k-uitslag"><span class="on-label geel">${omhoog ? 'Je bent gestegen!' : 'Jouw uitslag'}</span>
    <div class="k-niveau" aria-label="${SP.Woord} ${n} van 12"><b>${n}</b><small>van 12</small></div>
    <h1>${esc(SP.nivnaam(n))}</h1>
    <p>${omhoog ? `Van niveau ${oud} naar ${n}. Goed getraind!` : `Dit is je ${SP.woord}. Train een onderdeel en doe daarna een nieuwe quiz om hoger te komen.`}</p>
    <div class="k-delen"><button class="on-knop on-knop-actie" id="kDeel">Deel je ${SP.woord}</button>${winkelApp() ? '<button class="on-knop on-knop-rand" id="kPl">Deel als plaatje</button></div>' : `<a class="on-knop on-knop-rand" id="kWa" href="https://wa.me/?text=${encodeURIComponent(deelTekst() + ' ' + SP.deelUrl)}" target="_blank" rel="noopener">WhatsApp</a><a class="on-knop on-knop-rand" id="kFb" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SP.deelUrl)}" target="_blank" rel="noopener">Facebook</a><button class="on-knop on-knop-rand" id="kIg">Instagram</button><button class="on-knop on-knop-rand" id="kTt">TikTok</button></div>
    <p class="zacht klein k-deeluitleg">Bij Instagram en TikTok maken we een plaatje van je ${SP.woord}. Kies daarna Instagram of TikTok, of zet het plaatje in je foto's en plaats het zelf.</p>`}</section>
    ${foutenLijst(log)}
    <div class="k-kaart"><h2>Train een onderdeel</h2><p class="zacht">De cirkel laat zien hoeveel je goed had. Kies een onderdeel om te oefenen.</p>
    <div class="k-cats">${SP.cats.map(c => `<button class="k-catknop" data-c="${c.id}" data-css="--ck:${c.k}">${cirkel(catPct(c.id), c.k)}<span><b>${c.ic} ${esc(c.naam)}</b><small>${catPct(c.id)}% goed</small></span></button>`).join('')}</div>
    <div class="k-knoppen"><button class="on-knop ${mag ? 'on-knop-actie' : 'on-knop-rand donker'}" id="kNieuw" ${mag ? '' : 'disabled'}>Doe een nieuwe quiz</button>${mag ? '' : '<span class="zacht klein">Train eerst één onderdeel, daarna kun je een nieuwe quiz doen.</span>'}</div></div>
    ${kerstAppTip()}
    <div class="k-kaart k-brug"><b>Vond je het leuk om op je eigen niveau te oefenen?</b> Met Op Niveau oefen je ook rekenen, taal, begrijpend lezen, topo, Engels, typen, geschiedenis, natuur en techniek, verkeer en burgerschap. Maak je een fout, dan krijg je uitleg en onthoudt de app wat je nog moet herhalen. ${winkelApp() ? '<a href="./">Bekijk alle vakken</a>' : `<span class="k-knoppen"><a class="on-knop on-knop-actie" href="../account.html?aanmelden=1&amp;van=${SP.id}">Start 7 dagen gratis</a><a class="on-knop on-knop-rand" href="../demo/">Probeer de demo</a></span><span class="zacht klein k-ouder">Vraag het aan je ouder: aanmelden doet een volwassene.</span>`}</div>
    ${SP.klas ? '<p class="k-wis"><button class="k-opnieuw" id="kKlas2">Samen in de klas spelen (digibord)</button></p>' : ''}${kerstVoet()}<p class="k-wis"><button class="k-opnieuw" id="kWis">Alles wissen en opnieuw beginnen</button></p>`);
  $$('.k-catknop').forEach(b => b.onclick = () => startTraining(+b.dataset.c));
  const nw = $('#kNieuw'); if (nw && mag) nw.onclick = () => startQuiz(K.niv);
  const k2 = $('#kKlas2'); if (k2) k2.onclick = () => SP.jaar ? (SES = null, kerstIntroKlas()) : startKlas();
  $('#kDeel').onclick = async () => {
    const t = deelTekst();
    if (navigator.share) { try { await navigator.share({ title: SP.deelTitel, text: t, url: SP.deelUrl }); return } catch (e) { if (e && e.name === 'AbortError') return } }
    try { await navigator.clipboard.writeText(t + ' ' + SP.deelUrl); melding('Gekopieerd! Plak het in een bericht.') } catch (e) { melding(t + ' ' + SP.deelUrl) }
  };
  const kn = (id, f) => { const e = $(id); if (e) e.onclick = f };
  kn('#kIg', () => deelPlaatje('Instagram')); kn('#kTt', () => deelPlaatje('TikTok')); kn('#kPl', () => deelPlaatje(''));
  $('#kWis').onclick = () => { if (!$('#kWis').dataset.zeker) { $('#kWis').dataset.zeker = '1'; $('#kWis').textContent = 'Weet je het zeker? Tik nog een keer om alles te wissen'; return } try { localStorage.removeItem(SP.sleutel) } catch (e) {} K = kLaad(); kerstIntro() };
}
// Deelplaatje (1080x1920, staand voor verhalen) met het kerstniveau; delen via het deelmenu van de telefoon, anders downloaden
function maakPlaatje(){
  const n = K.niv, c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, '#0C1D48'); g.addColorStop(1, '#16307A'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 1080; i += 60) x.fillRect(i, 0, 2, 1920); for (let j = 0; j < 1920; j += 60) x.fillRect(0, j, 1080, 2);
  x.textAlign = 'center'; x.fillStyle = '#F7C948'; x.font = '800 54px Montserrat, sans-serif'; x.fillText(SP.plaatjeKop, 540, 360);
  x.beginPath(); x.arc(540, 820, 300, 0, Math.PI * 2); x.fillStyle = SP.plaatjeKleur; x.fill(); x.lineWidth = 24; x.strokeStyle = '#F7C948'; x.stroke();
  x.fillStyle = '#fff'; x.font = '800 300px Montserrat, sans-serif'; x.fillText(String(n), 540, 920); x.font = '600 60px Montserrat, sans-serif'; x.fillText('van 12', 540, 1020);
  x.font = '800 92px Montserrat, sans-serif'; x.fillText(SP.nivnaam(n), 540, 1300);
  x.fillStyle = '#C9D2EA'; x.font = '500 54px Lexend, sans-serif'; x.fillText(SP.id === 'kerst' ? 'Doe ook de gratis kerstquiz:' : 'Doe ook het gratis jaaroverzicht:', 540, 1500);
  x.fillStyle = '#F28C28'; x.font = '800 76px Montserrat, sans-serif'; x.fillText(SP.plaatjeUrl, 540, 1610);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function deelPlaatje(waar){
  let blob; try { blob = await maakPlaatje() } catch (e) { blob = null }
  if (!blob) { melding(`Het plaatje maken lukte niet. Deel je ${SP.woord} met de knop hierboven.`); return }
  const f = new File([blob], SP.bestand, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) {
    try { await navigator.share({ files: [f], text: deelTekst() + ' ' + SP.deelUrl }); return } catch (e) { if (e && e.name === 'AbortError') return }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = SP.bestand; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 2000);
  melding(waar ? `Het plaatje is opgeslagen. Open ${waar} en plaats het in je verhaal of bericht.` : 'Het plaatje is opgeslagen bij je downloads.');
}
function melding(t){ const m = document.createElement('div'); m.className = 'k-melding'; m.setAttribute('role', 'status'); m.textContent = t; document.body.appendChild(m); setTimeout(() => m.remove(), 3500) }
function boomSvg(){
  return `<svg viewBox="0 0 120 140" width="120" height="140"><polygon points="60,10 66,24 81,24 69,33 73,47 60,38 47,47 51,33 39,24 54,24" fill="#F7C948"/>
    <polygon points="60,30 95,80 25,80" fill="#2E7D4F"/><polygon points="60,55 105,115 15,115" fill="#2E7D4F"/>
    <rect x="52" y="115" width="16" height="18" rx="2" fill="#8A4B2A"/>
    <circle cx="48" cy="70" r="5" fill="#C2453D"/><circle cx="72" cy="66" r="4" fill="#F28C28"/><circle cx="40" cy="100" r="5" fill="#F7C948"/><circle cx="66" cy="95" r="5" fill="#22B8A7"/><circle cx="84" cy="106" r="4" fill="#C2453D"/><circle cx="58" cy="108" r="4" fill="#7B55D6"/></svg>`;
}
function vuurwerkSvg(){
  return `<svg viewBox="0 0 120 140" width="120" height="140"><g stroke-width="5" stroke-linecap="round" fill="none">
    <g stroke="#F7C948">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<line x1="${(60 + 12 * Math.cos(r)).toFixed(1)}" y1="${(50 + 12 * Math.sin(r)).toFixed(1)}" x2="${(60 + 34 * Math.cos(r)).toFixed(1)}" y2="${(50 + 34 * Math.sin(r)).toFixed(1)}"/>` }).join('')}</g>
    <g stroke="#F28C28">${[20, 80, 140, 200, 260, 320].map(a => { const r = a * Math.PI / 180; return `<line x1="${(28 + 6 * Math.cos(r)).toFixed(1)}" y1="${(98 + 6 * Math.sin(r)).toFixed(1)}" x2="${(28 + 18 * Math.cos(r)).toFixed(1)}" y2="${(98 + 18 * Math.sin(r)).toFixed(1)}"/>` }).join('')}</g>
    <g stroke="#22B8A7">${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<line x1="${(94 + 6 * Math.cos(r)).toFixed(1)}" y1="${(106 + 6 * Math.sin(r)).toFixed(1)}" x2="${(94 + 18 * Math.cos(r)).toFixed(1)}" y2="${(106 + 18 * Math.sin(r)).toFixed(1)}"/>` }).join('')}</g></g>
    <circle cx="60" cy="50" r="6" fill="#fff"/><text x="60" y="136" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="800" font-size="22" fill="#fff">2026</text></svg>`;
}
