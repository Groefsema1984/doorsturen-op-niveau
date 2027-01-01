// ===== Op Niveau · startscherm (de schil) =====
// Alle vakken zijn zichtbaar, elk met een cirkel per onderdeel. Op dit adres speel je gratis de specials
// (nu: de kerstquiz). De vakken zelf open je met een account; tik je op een dicht vak, dan zie je hoe dat werkt.
// Geen account en geen server: alles wat hier gebeurt, staat alleen in de browser op dit apparaat.
// van/tot: voor welke groep er materiaal is (3-8 = groep 3-8, 9-14 = klas 1-6). De Slimme Start kiest alleen vakken die passen.
const SCHIL_VAKKEN = [
  { id: 'rekenen', van: 3, tot: 14, naam: 'Rekenen', k: '#C8651A', ic: '🔢', url: 'https://rekenenopniveau.nl/', delen: ['Getallen', 'Verhoudingen', 'Meten', 'Verbanden'] },
  { id: 'taal', van: 3, tot: 14, naam: 'Taal', k: '#127F76', ic: '📖', url: 'https://taal-op-niveau.nl/', delen: ['Lezen', 'Woorden', 'Spelling', 'Zinnen'] },
  { id: 'topo', van: 4, tot: 9, naam: 'Topo', k: '#9A6B00', ic: '🗺️', url: 'https://topoopniveau.nl/', delen: ['Nederland', 'Europa', 'Wereld'] },
  { id: 'typen', van: 5, tot: 14, naam: 'Typen', k: '#B23A6E', ic: '⌨️', url: 'https://typenopniveau.nl/', delen: ['Toetsen', 'Vlot typen', 'Voor school'] },
  { id: 'engels', van: 3, tot: 14, naam: 'Engels', k: '#6544B8', ic: '💬', url: 'https://engelsopniveau.nl/', delen: ['Luisteren', 'Woorden', 'Lezen', 'Grammatica', 'Spreken'] },
  { id: 'lezen', van: 3, tot: 14, naam: 'Begrijpend Lezen', k: '#2F6BC4', ic: '📚', url: 'https://op-niveau.nl/begrijpend-lezen/', delen: ['Woorden', 'Opbouw', 'Afleiden', 'Kritisch'] },
  { id: 'natuur', van: 3, tot: 11, naam: 'Natuur & Techniek', k: '#2F7D45', ic: '🌱', url: 'https://op-niveau.nl/natuur-en-techniek/', delen: ['Mens', 'Natuur', 'Stoffen', 'Energie', 'Aarde', 'Techniek'] },
  { id: 'burgerschap', van: 3, tot: 14, naam: 'Burgerschap', k: '#B03A48', ic: '🗳️', url: 'https://op-niveau.nl/burgerschap/', delen: ['Democratie', 'Rechtsstaat', 'Waarden', 'Samenleven', 'Meedoen en geld', 'Media'] },
  { id: 'verkeer', van: 3, tot: 12, naam: 'Verkeer', k: '#B73A3A', ic: '🚦', url: 'https://op-niveau.nl/verkeer/', delen: ['Lopen', 'Fietsen', 'Borden', 'Voorrang', 'Veilig', 'Brommer'] },
  { id: 'geschiedenis', van: 5, tot: 11, naam: 'Geschiedenis', k: '#8A4B2A', ic: '📜', url: 'https://geschiedenisopniveau.nl/', delen: ['Tijd', 'Tijdvakken', 'Canon', 'Begrippen', 'Bronnen', 'Verbanden'] }
];
// Testvakken: nog niet gelanceerd. De tegel komt er alleen bij als de server dit apparaat een sleutel voor het vak gaf (beheer zet dat
// per kind aan) of met makerstoegang. Voor alle anderen staat er niets, ook geen slotje. Livegang: de regel naar SCHIL_VAKKEN verplaatsen.
const SCHIL_TESTVAKKEN = [
  { id: 'digitaal', van: 3, tot: 11, naam: 'Digitaal', k: '#9A2F86', ic: '💻', url: 'https://op-niveau.nl/digitaal/', delen: ['Systemen', 'Data en AI', 'Programmeren', 'Maken', 'Informatie', 'Veilig'] },
  { id: 'economie', van: 5, tot: 11, naam: 'Economie', k: '#5E6B12', ic: '📈', url: 'https://op-niveau.nl/economie/', delen: ['Kiezen', 'Geld', 'Werk', 'Overheid', 'Wereld', 'Markt'] }
];
// Vaste volgorde op het startscherm (Sander 28-12): basis eerst, Typen als laatste. Alleen voor de weergave:
// SCHIL_VAKKEN zelf blijft zoals hij is, zodat de Slimme Start bij gelijke stand hetzelfde vak kiest als voorheen.
const SCHIL_VOLGORDE = ['rekenen', 'taal', 'lezen', 'engels', 'natuur', 'geschiedenis', 'topo', 'burgerschap', 'verkeer', 'economie', 'digitaal', 'typen'];
const schilOpVolgorde = l => l.slice().sort((a, b) => { const i = x => { const n = SCHIL_VOLGORDE.indexOf(x.id); return n < 0 ? 99 : n }; return i(a) - i(b) });
// zoeken op id, ook tussen de testvakken (voor wat de server terugstuurt)
const schilVakVanId = id => SCHIL_VAKKEN.concat(SCHIL_TESTVAKKEN).find(x => x.id === id);
function schilTestvakkenBij(){
  let sl = {}; try { sl = JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {} } catch (e) {}
  for (const v of SCHIL_TESTVAKKEN) {
    const i = SCHIL_VAKKEN.indexOf(v), aan = !!(sl[v.id] && sl[v.id].t) || schilMaker();
    if (aan && i < 0) SCHIL_VAKKEN.push(v); else if (!aan && i > -1) SCHIL_VAKKEN.splice(i, 1);
  }
}
// In de winkel-app (App Store, Google Play) staat nergens een link om te kopen; in de browser wel.
function winkelApp(){
  try {
    if (/[?&]winkel=1/.test(location.search)) sessionStorage.setItem('opn-winkel', '1');
    return sessionStorage.getItem('opn-winkel') === '1' || /OpNiveauApp/.test(navigator.userAgent);
  } catch (e) { return false }
}

// Links naar de site: in de browser relatief, in de winkel-app (lokale bestanden) naar https://op-niveau.nl.
const SITE = /^https?:$/.test(location.protocol) && !winkelApp() ? '..' : 'https://op-niveau.nl';

// Alles tekenen in <main>. Inline style-attributen mogen niet (CSP), dus kleuren gaan via data-css.
function app(html){
  const m = document.getElementById('app');
  const terug = /^#(kerst|nieuwjaar|tieners)$/.test(location.hash) ? `<p class="app-terug"><a href="./">← Alle vakken</a></p>` : '';
  m.innerHTML = terug + html;
  m.classList.toggle('breed', html.indexOf('s-vakken') > -1);   // startscherm: op een tablet of laptop de vakken in een ruit
  m.querySelectorAll('[data-css]').forEach(el => { el.style.cssText = el.getAttribute('data-css') });
  window.scrollTo(0, 0);
  m.focus({ preventScroll: true });
}
// Cirkels per onderdeel in de vier Op Niveau-kleuren (oranje, turkoois, paars, geel), in elk vak dezelfde volgorde.
// Bij een open vak staat de cirkel licht in zijn kleur klaar en vult hij zich met wat je al kunt (pct, 0 t/m 100).
const SCHIL_KLEUREN = ['#F28C28', '#22B8A7', '#7B55D6', '#F7C948'];
function schilRing(naam, i, open, pct){
  const W = 52, c = W / 2, r = c - 6, k = SCHIL_KLEUREN[i % SCHIL_KLEUREN.length], omtrek = 2 * Math.PI * r;
  const heeft = open && typeof pct === 'number', p = heeft ? Math.max(0, Math.min(100, Math.round(pct))) : 0;
  const boog = heeft && p > 0 ? `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${k}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(omtrek * p / 100).toFixed(1)} ${omtrek.toFixed(1)}" transform="rotate(-90 ${c} ${c})"/>` : '';
  const getal = heeft ? `<text x="${c}" y="${c}" text-anchor="middle" dominant-baseline="central" class="s-ringpct">${p}%</text>` : '';
  const label = esc(naam) + (open ? (heeft ? `: ${p} procent` : '') : ': nog niet open');
  return `<figure class="s-ring"><svg viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-label="${label}"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${open ? k : 'var(--on-ring)'}" stroke-opacity="${open ? .3 : 1}" stroke-width="7"/>${boog}${getal}</svg><figcaption>${esc(naam)}</figcaption></figure>`;
}
// Voortgang die een vak meegeeft als je terugkomt: ?vg=rekenen~5~42~40.50.30.48~6~120 (vak, niveau 1-12, procent op weg,
// procent per onderdeel, hoeveel er klaarstaat om te herhalen, en eventueel het aantal antwoorden in dat vak).
// Alleen getallen, geen naam; bewaard op dit apparaat in localStorage 'opn-voortgang'.
function schilVoortgang(){
  let o = {};
  try { o = JSON.parse(localStorage.getItem('opn-voortgang') || '{}') || {} } catch (e) {}
  const m = /[?&]vg=([a-z]+)~(\d{1,2})~(\d{1,3})~([\d.]*)(?:~(\d{1,3}))?(?:~(\d{1,5}))?/.exec(location.search), v = m && schilVakVanId(m[1]);
  if (v) {
    const n = +m[2], d = m[4] ? m[4].split('.').slice(0, v.delen.length).map(x => Math.min(100, +x || 0)) : [];
    if (v) schilDemoGeopend(v.id);   // demo: dit vak is na Opnieuw beginnen al geopend
    if (n >= 1 && n <= 12) { o[v.id] = { n, p: Math.min(100, +m[3]), d, h: +m[5] || 0, a: +m[6] || (o[v.id] && o[v.id].a) || 0, t: Date.now() }; try { localStorage.setItem('opn-voortgang', JSON.stringify(o)) } catch (e) {} }
    try { history.replaceState(null, '', location.pathname + location.search.replace(/[?&]vg=[^&]*/, '').replace(/^&/, '?') + location.hash) } catch (e) {}
  }
  return o;
}
// Stand van alle vakken van de server halen (leerlingdossier), met een apparaatsleutel van dit apparaat.
// Zo ziet een net gekoppeld apparaat meteen hoe ver het kind is, ook in vakken die hier nog niet open zijn geweest.
let SCHIL_STAND_BEZIG = false;
async function schilStandOphalen(){
  if (SCHIL_STAND_BEZIG) return;
  let sl = {}; try { sl = JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {} } catch (e) {}
  const app = Object.keys(sl).find(a => sl[a] && sl[a].i && sl[a].t); if (!app) return;
  try { if (Date.now() - (+localStorage.getItem('opn-stand-t') || 0) < 60e3) return } catch (e) {}
  SCHIL_STAND_BEZIG = true;
  try {
    localStorage.setItem('opn-stand-t', String(Date.now()));
    const r = await fetch('https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/app?app=' + app, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ actie: 'dossier', id: sl[app].i, code: sl[app].t }) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || !j.vakken) return;
    const o = JSON.parse(localStorage.getItem('opn-voortgang') || '{}') || {}; let anders = false;
    for (const id in j.vakken) {
      const v = schilVakVanId(id), x = j.vakken[id]; if (!v || !x) continue;
      const n = +x.n; if (!(n >= 1 && n <= 12)) continue;
      if (o[id] && (+o[id].t || 0) > (+x.t || 0)) continue;   // wat hier net is teruggemeld, is nieuwer
      const d = Array.isArray(x.d) ? x.d.slice(0, v.delen.length).map(y => Math.max(0, Math.min(100, +y || 0))) : [];
      o[id] = { n, p: Math.max(0, Math.min(100, +x.p || 0)), d, h: +x.h || 0, a: +x.a || (o[id] && o[id].a) || 0, t: +x.t || Date.now() }; anders = true;
    }
    if (anders) { localStorage.setItem('opn-voortgang', JSON.stringify(o)); if (!location.hash && document.getElementById('sKop')) schilScherm() }
  } catch (e) {} finally { SCHIL_STAND_BEZIG = false }
}
function schilVoortgangVan(id){ try { return (JSON.parse(localStorage.getItem('opn-voortgang') || '{}') || {})[id] || null } catch (e) { return null } }
function schilNiveau(g){
  if (!g) return 'Tik om te oefenen';
  const p = Math.round(g.p);
  return g.n >= 12 ? `Niveau 12 · ${p}% klaar` : `Niveau ${g.n} · ${p}% op weg naar niveau ${g.n + 1}`;
}
// Adres van een vak, met Slimme Start (?slim=15) of gewoon. In de browser met ?schil=1, zodat het vak de weg terug kent.
function schilVakUrl(u, slim){
  const gr = schilGroep(), extra = [slim ? 'slim=15' + (typeof slim === 'number' ? '&slims=' + slim : '') : '', winkelApp() ? '' : 'schil=1', gr ? 'groep=' + gr : ''].filter(Boolean).join('&');
  const sl = schilSleutel(u), k = sl ? '' : schilKoppelCode(u), nw = k && schilDemoNieuw(schilVakVan(u)), alles = [extra, k ? 'koppel=' + k : '', nw ? 'opnieuw=1' : ''].filter(Boolean).join('&');
  return (alles ? u + (u.indexOf('?') > -1 ? '&' : '?') + alles : u) + (schilMakerHash(u) || (sl ? '#opnk=' + encodeURIComponent(sl) : ''));
}
// Extra instelling toevoegen vóór het #-deel (daar staat de koppelsleutel; erachter plakken maakt hem kapot).
function schilMetParam(u, extra){
  const i = u.indexOf('#'), voor = i > -1 ? u.slice(0, i) : u, na = i > -1 ? u.slice(i) : '';
  return voor + (voor.indexOf('?') > -1 ? '&' : '?') + extra + na;
}
// welk vak hoort bij dit adres (op basis van de open vakken)
function schilVakVan(u){
  try {
    const a = new URL(u, location.href), open = schilOpen();
    for (const id in open) { const b = new URL(open[id], location.href); if (b.origin === a.origin && a.pathname.indexOf(b.pathname) === 0) return id; }
  } catch (e) {}
  return '';
}
// Apparaatsleutel van dit vak (koppel.html wisselt de codes in één keer in). Gaat in het #-deel mee: dat komt niet bij een server.
// Het vak gebruikt hem alleen als het nog niet gekoppeld is; daarna haalt het zelf naam en voortgang op.
function schilSleutel(u){
  try {
    const id = schilVakVan(u), x = id && (JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {})[id];
    if (x && /^[0-9a-f-]{8,40}$/i.test(x.i || '') && /^[A-Za-z0-9_-]{16,100}$/.test(x.t || '')) return x.i + '.' + x.t;
  } catch (e) {}
  return '';
}
// Koppelen in één keer: koppel.html zet per vak de code klaar (opn-koppel-links). De eerste keer dat het kind een vak opent,
// geven we die code mee en koppelt het vak zichzelf stil. Een vak dat al gekoppeld is, negeert de code. Na 7 dagen is een code verlopen.
function schilKoppelCode(u){
  try {
    const l = JSON.parse(localStorage.getItem('opn-koppel-links') || '{}') || {}, a = new URL(u, location.href), open = schilOpen();
    for (const id in l) {
      const x = l[id], vu = open[id];
      if (!x || !vu || !/^[A-Z0-9-]{8,12}$/.test(x.c || '') || Date.now() - (+x.t || 0) > 7 * 864e5) continue;
      const b = new URL(vu, location.href);
      if (b.origin === a.origin && a.pathname.indexOf(b.pathname) === 0) return x.c;
    }
  } catch (e) {}
  return '';
}
// Groep één keer kiezen: alleen een getal 3-14 op dit apparaat (3-8 = groep 3-8, 9-14 = klas 1-6). Elk vak leest ?groep= en kiest dan zelf de groep voor.
// De groep die de ouder bij het aanmelden koos ("groep 5", "klas 2 havo") als getal voor het startscherm: groep 3-8 = 3-8, klas 1-6 = 9-14.
// De groep die de ouder (of school) instelde, telt: met een account past het kind zijn groep niet zelf aan (Sander 25-12, zoals Rekenen).
function schilGroepVanOuder(t){
  const m = /^\s*(groep|klas)\s+(\d+)/i.exec(String(t || '')); if (!m) return;
  const n = m[1].toLowerCase() === 'groep' ? +m[2] : 8 + +m[2];
  if (n < 3 || n > 14) return;
  const t2 = /\b(vmbo|havo|vwo)\b/i.exec(String(t));
  try { localStorage.setItem('opn-groep', String(n)); localStorage.setItem('opn-groep-jaar', String(schilSchooljaar())); localStorage.setItem('opn-groep-bron', 'ouder');
    if (t2) localStorage.setItem('opn-groep-niveau', t2[1].toLowerCase()) } catch (e) {}
}
// Schooljaar als jaartal van 1 augustus (Nederlandse tijd): 1-8-2026 t/m 31-7-2027 = 2026.
function schilSchooljaar(d){
  const t = new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: 'numeric' }).formatToParts(d || new Date());
  const j = +t.find(x => x.type === 'year').value, m = +t.find(x => x.type === 'month').value;
  return m >= 8 ? j : j - 1;
}
// Elk schooljaar vanzelf een groep hoger (Sander 25-12), op dit apparaat (zonder account). Met een account doet de server dit.
// Na groep 8 eerst vmbo, havo of vwo kiezen; na het laatste leerjaar (vmbo klas 4, havo 5, vwo 6) blijft de groep staan.
const SCHIL_LAATSTE = { vmbo: 12, havo: 13, vwo: 14 };
function schilGroepJaarwissel(){
  if (schilDemo() || (schilKindGekoppeld() && localStorage.getItem('opn-groep-bron') === 'ouder')) return;   /* de groep van de ouder of school schuift de server door; een eigen keuze schuift hier door */
  let n = schilGroep(); if (!n) return;
  const nu = schilSchooljaar();
  let jaar = +localStorage.getItem('opn-groep-jaar') || 0;
  if (!jaar) { try { localStorage.setItem('opn-groep-jaar', String(nu)) } catch (e) {} return }
  const niv = localStorage.getItem('opn-groep-niveau') || '';
  while (jaar < nu) {
    if (n === 8) break;                                   /* wacht op de keuze vmbo, havo of vwo */
    if (n < 8) n++; else if (n < (SCHIL_LAATSTE[niv] || 14)) n++;
    jaar++;
  }
  try { localStorage.setItem('opn-groep', String(n)); localStorage.setItem('opn-groep-jaar', String(jaar)) } catch (e) {}
}
// Groep 8 uit een vorig schooljaar: het kind gaat naar de middelbare school.
function schilMoetKlasKiezen(){
  if (schilDemo()) return false;
  if (schilKindGekoppeld()) return localStorage.getItem('opn-kies-klas') === '1' && localStorage.getItem('opn-klas-later') !== new Date().toDateString();   /* 'nog in groep 8': vandaag niet meer vragen */
  return schilGroep() === 8 && (+localStorage.getItem('opn-groep-jaar') || schilSchooljaar()) < schilSchooljaar();
}
function schilKlasKiesDlg(){
  if (document.getElementById('sDlg')) return;
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin"><h2 id="sDlgKop">Je zit nu in klas 1!</h2><p>Naar welke school ga je?</p>
    <p class="s-groeprij">${['vmbo', 'havo', 'vwo'].map(x => `<button class="s-groepknop s-klasknop" data-k="${x}">${x}</button>`).join('')}</p>
    <p class="s-dlgfout" id="sKlasFout" role="alert"></p>
    <div class="s-dlgknoppen"><button class="k-opnieuw" id="sNogG8">Ik zit nog in groep 8</button></div></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('.s-klasknop').forEach(b => b.onclick = async () => {
    const k = b.dataset.k;
    if (schilKindGekoppeld()) {
      const sl = JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {}, s1 = Object.values(sl).find(x => x && x.i && x.t);
      try {
        const r = await fetch(SCHIL_SERVER + '/functions/v1/app?app=alle', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ actie: 'klaskeuze', sleutel: { i: s1.i, t: s1.t }, keuze: k }) });
        const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.fout || '');
        schilGroepVanOuder(j.groep || ('klas 1 ' + k));
      } catch (e) { d.querySelector('#sKlasFout').textContent = 'Dat lukte nu niet. Controleer je internet en probeer het opnieuw.'; return }
      try { localStorage.removeItem('opn-kies-klas') } catch (e) {}
    } else {
      try { localStorage.setItem('opn-groep', '9'); localStorage.setItem('opn-groep-niveau', k); localStorage.setItem('opn-groep-jaar', String(schilSchooljaar())) } catch (e) {}
    }
    schilSluit(); schilScherm(); melding('Jij zit in klas 1 ' + k + '.');
  });
  /* uitweg voor een kind dat in groep 8 blijft (keuring 16): zonder account blijft het een jaar groep 8; met account past de ouder het aan */
  d.querySelector('#sNogG8').onclick = () => {
    if (schilKindGekoppeld()) { try { localStorage.setItem('opn-klas-later', new Date().toDateString()) } catch (e) {} schilSluit(); melding('Dan past je ouder je groep aan.'); return }
    try { localStorage.setItem('opn-groep-jaar', String(schilSchooljaar())) } catch (e) {}
    schilSluit(); schilScherm(); melding('Jij zit in groep 8.');
  };
  d.querySelector('.s-klasknop').focus();
}
// Gekoppeld met een ouder- of schoolaccount (koppelcode of koppellink): dan bepaalt de ouder of school de groep. De makerscode telt niet als koppeling.
function schilKindGekoppeld(){
  try { const sl = JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {}, vk = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {};
    return Object.keys(sl).length > 0 || Object.keys(vk).length > 0 } catch (e) { return false }
}
function schilGroep(){ try { const n = +localStorage.getItem('opn-groep'); return n >= 3 && n <= 14 ? n : 0 } catch (e) { return 0 } }
const schilGroepNaam = n => { if (n <= 8) return 'groep ' + n; const v = localStorage.getItem('opn-groep-niveau'); return 'klas ' + (n - 8) + (v ? ' ' + v : '') };
function schilGroepKnoppen(n){
  const k = a => a.map(x => `<button class="s-groepknop${x === n ? ' gekozen' : ''}" data-g="${x}" aria-pressed="${x === n}">${x <= 8 ? x : x - 8}</button>`).join('');
  const klas = schilDemo() ? '' : `<p class="s-groeprij"><span>Klas</span>${k([9, 10, 11, 12, 13, 14])}</p>`;   // demo voor scholen: alleen groep 3-8
  return `<p class="s-groeprij"><span>Groep</span>${k([3, 4, 5, 6, 7, 8])}</p>${klas}`;
}
function schilGroepBlok(){
  const n = schilGroep();
  if (n && schilKindGekoppeld() && localStorage.getItem('opn-groep-bron') === 'ouder') return `<p class="s-groep">Jij zit in ${schilGroepNaam(n)}. Je groep past je ouder of school aan.</p>`;   /* eigen keuze van een gekoppeld kind blijft te herstellen (keuring 16, S5-RAND) */
  if (n) return `<p class="s-groep">Jij zit in ${schilGroepNaam(n)}. <button class="s-watis" id="sGroepWijzig">Klopt dit niet? Vraag je ouder</button></p>`;
  return `<div class="s-groepkies" id="sGroepKies"><b>In welke groep of klas zit je?</b><small>Dan begint elk vak meteen bij jouw groep.</small>${schilGroepKnoppen(0)}</div>`;
}
function schilGroepKlik(root){
  root.querySelectorAll('.s-groepknop').forEach(b => b.onclick = () => {
    const g = +b.dataset.g, was = schilGroep();
    if (schilDemo() && g !== was) { schilDemoLeeg(); try { localStorage.setItem('opn-groep', String(g)) } catch (e) {} schilSluit(); schilScherm(); melding('Elk vak begint nu opnieuw, in ' + schilGroepNaam(g) + '.'); return }
    if (root.id === 'sDlg') { schilGroepZet(g); return }   /* ouder past aan in het venster */
    schilGroepBevestig(g) });
}
function schilGroepZet(g){
  try { localStorage.setItem('opn-groep', String(g)); localStorage.setItem('opn-groep-jaar', String(schilSchooljaar())); if (g < 9) localStorage.removeItem('opn-groep-niveau') } catch (e) {}
  schilSluit(); schilScherm();
  if (g === 8 && !schilDemo()) schilOt8Keuze(); else melding('Jij zit in ' + schilGroepNaam(g));
}
// Het kind kiest één keer; daarna past alleen de ouder de groep aan. Daarom eerst bevestigen (Sander 25-12).
function schilGroepBevestig(g){
  schilSluit();
  const naam = g <= 8 ? 'groep ' + g : 'klas ' + (g - 8);
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin"><h2 id="sDlgKop">Zit je in ${naam}?</h2><p>Je kiest dit één keer. Klopt het later niet? Dan past je ouder het aan.</p>
    <div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sGrJa">Ja, ${naam}</button><button class="k-opnieuw" id="sDlgDicht">Nee, terug</button></div></div>`;
  document.body.appendChild(d);
  d.querySelector('#sGrJa').onclick = () => { if (g >= 9 && !localStorage.getItem('opn-groep-niveau')) { schilSluit(); schilKlasNiveauDlg(g); return } schilGroepZet(g) };
  d.querySelector('#sDlgDicht').onclick = schilSluit;
  d.querySelector('#sGrJa').focus();
}
// Klas 1-6 gekozen: welke school? (vmbo, havo of vwo; Sander 25-12: geen onderscheid basis, kader of tl)
function schilKlasNiveauDlg(g){
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin"><h2 id="sDlgKop">Naar welke school ga je?</h2>
    <p class="s-groeprij">${['vmbo', 'havo', 'vwo'].map(x => `<button class="s-groepknop s-klasknop" data-k="${x}">${x}</button>`).join('')}</p>
    <div class="s-dlgknoppen"><button class="k-opnieuw" id="sDlgDicht">Terug</button></div></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('.s-klasknop').forEach(b => b.onclick = () => { try { localStorage.setItem('opn-groep-niveau', b.dataset.k) } catch (e) {} schilGroepZet(Math.min(g, SCHIL_LAATSTE[b.dataset.k])) });
  d.querySelector('#sDlgDicht').onclick = schilSluit;
  d.querySelector('.s-klasknop').focus();
}
function schilGroepWijzig(){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin"><h2 id="sDlgKop">Voor ouders: in welke groep zit uw kind?</h2><p>Is uw kind blijven zitten of heeft het een groep overgeslagen? Pas het hier aan. Elk jaar op 1 augustus gaat de groep vanzelf omhoog.</p>${schilGroepKnoppen(schilGroep())}
    <div class="s-dlgknoppen"><button class="k-opnieuw" id="sDlgDicht">Terug</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  schilGroepKlik(d);
  const g = d.querySelector('.s-groepknop.gekozen') || d.querySelector('.s-groepknop'); if (g) g.focus();
}
// Makerstoegang: geef de (al gecontroleerde) code door aan vakken met master.js, zolang hij in het geheugen staat; het vak haalt hem meteen uit het adres
function schilMakerHash(u){
  if (!schilMaker()) return '';
  const v = SCHIL_VAKKEN.find(x => u.indexOf(x.url) === 0);
  const c = typeof gsMasterCode === 'function' ? gsMasterCode() : '';
  return v && c && SCHIL_MASTER_VAKKEN.includes(v.id) ? '#gsm=' + encodeURIComponent(c) : '';
}
// Slimme Start voor alle vakken: 10 minuten herhalen in het vak waar het meeste klaarstaat om te herhalen,
// daarna 10 minuten nieuwe stof in een ander vak (het vak waarin het langst niet is geoefend). Eén vak open: beide delen daarin.
const schilPastBijGroep = (v, g) => !g || (g >= (v.van || 3) && g <= (v.tot || 14));
// ---------- Verdeling van de nieuwe stof over de vakken (Sander 28-12, "met bijsturen per kind"; advies Onderwijskwaliteit) ----------
// Per week 10 blokjes nieuwe stof, per groep verdeeld over Lezen, Taal, Rekenen, Engels, Wereld en Overig. Alleen open vakken tellen;
// het gewicht van een dicht vak gaat naar verhouding naar de open vakken. Typen telt niet mee (cursus). Deel 1 (herhalen) blijft zoals het was.
const SCHIL_SOORT = { lezen: 'L', taal: 'T', rekenen: 'R', engels: 'E', geschiedenis: 'W', natuur: 'W', topo: 'W', burgerschap: 'O', verkeer: 'O', digitaal: 'O', economie: 'O' };
function schilSlimGewicht(g){
  if (g && g <= 4) return { L: 4, T: 2, R: 3, E: 0, W: 1, O: 0 };
  if (g && g <= 6) return { L: 3, T: 2, R: 3, E: 1, W: 1, O: .5 };   // Overig 1x per 2 weken
  if (g && g <= 8) return { L: 2, T: 2, R: 3, E: 1, W: 1, O: 1 };
  if (g >= 9) return { L: 3, T: 2, R: 2, E: 1, W: 1, O: 1 };
  return { L: 3, T: 2, R: 3, E: 1, W: 1, O: .5 };   // groep onbekend: zoals groep 5-6
}
// Welk vak de Slimme Start kreeg, per dag en deel; alleen op dit apparaat, 14 dagen (Sander 28-12 punt 5)
function schilSlimVakLog(){ try { const l = JSON.parse(localStorage.getItem('opn-slimvak') || '[]'); return Array.isArray(l) ? l.filter(x => x && typeof x.v === 'string') : [] } catch (e) { return [] } }
function schilSlimVakBewaar(deel, id){
  try {
    const d = schilDatum(0), weg = {}; for (let i = 0; i < 14; i++) weg[schilDatum(-i)] = 1;
    const l = schilSlimVakLog().filter(x => weg[x.d]);
    if (!l.some(x => x.d === d && x.deel === deel && x.v === id)) l.push({ d, deel, v: id });
    localStorage.setItem('opn-slimvak', JSON.stringify(l.slice(-80)));
  } catch (e) {}
}
// Doelaandeel per open vak (som 1). Bijsturen per kind pas na 20 antwoorden in dat vak (VG.a): het vak met de grootste
// achterstand onder het verwachte niveau +1, een vak minstens 1 niveau erboven -1. Plafond: één vak nooit meer dan de helft.
function schilSlimAandeel(lijst, VG, g){
  const W = schilSlimGewicht(g), w = {}, per = {};
  for (const v of lijst) { const s = SCHIL_SOORT[v.id]; if (s) per[s] = (per[s] || 0) + 1 }
  for (const v of lijst) { const s = SCHIL_SOORT[v.id]; w[v.id] = s ? (W[s] || 0) / per[s] : 0 }
  const verwacht = g ? g - 2 : 0, rijp = lijst.filter(v => VG[v.id] && (+VG[v.id].a || 0) >= 20);
  if (verwacht && rijp.length > 1) {
    const ach = v => verwacht - ((+VG[v.id].n || 0) + (+VG[v.id].p || 0) / 100);
    const zwak = rijp.slice().sort((a, b) => ach(b) - ach(a))[0];
    if (zwak && ach(zwak) > 0) w[zwak.id] += 1;
    for (const v of rijp) if (v !== zwak && ach(v) <= -1) w[v.id] = Math.max(0, w[v.id] - 1);   /* sterk = minstens 1 niveau boven groep-2 (keuring 16) */
  }
  let som = lijst.reduce((a, v) => a + w[v.id], 0);
  if (!som) { for (const v of lijst) w[v.id] = 1; som = lijst.length }
  const a = {}; for (const v of lijst) a[v.id] = w[v.id] / som;
  if (lijst.length > 1) for (let k = 0; k < 4; k++) {   // plafond 50%, het teveel naar verhouding naar de rest
    const over = lijst.filter(v => a[v.id] > .5 + 1e-9); if (!over.length) break;
    let teveel = 0; for (const v of over) { teveel += a[v.id] - .5; a[v.id] = .5 }
    const rest = lijst.filter(v => a[v.id] < .5 - 1e-9), rs = rest.reduce((x, v) => x + a[v.id], 0);
    for (const v of rest) a[v.id] += rs ? teveel * a[v.id] / rs : teveel / rest.length;
  }
  return a;
}
// Kiest het vak voor deel 2 (nieuwe stof): eerst een open vak dat 14 dagen niet aan de beurt was (vloer 1x per 2 weken,
// alleen vakken met een gewicht), anders het vak dat het verst achterloopt op zijn aandeel van de laatste 7 dagen.
function schilSlimNieuwVak(kies, alle, VG, g, t){
  const lijst = alle.filter(v => v.id !== 'typen'); if (!lijst.length) return null;
  const mag = kies.filter(v => v.id !== 'typen'); if (!mag.length) return null;
  const a = schilSlimAandeel(lijst, VG, g), log = schilSlimVakLog().filter(x => x.deel === 'nieuw');
  const week = {}; for (let i = 0; i < 7; i++) week[schilDatum(-i)] = 1;
  const twee = {}; for (let i = 0; i < 14; i++) twee[schilDatum(-i)] = 1;
  const n7 = id => log.filter(x => x.v === id && week[x.d]).length, n14 = id => log.filter(x => x.v === id && twee[x.d]).length;
  const totaal = log.filter(x => week[x.d]).length + 1;
  const vloer = mag.filter(v => a[v.id] > 0 && !n14(v.id)).sort((x, y) => (a[y.id] - a[x.id]) || (t(x) - t(y)));
  if (vloer.length && log.length >= lijst.length) return vloer[0];   // pas als er al een paar blokjes zijn geweest
  return mag.slice().sort((x, y) => ((a[y.id] * totaal - n7(y.id)) - (a[x.id] * totaal - n7(x.id))) || (t(x) - t(y)))[0];
}
function schilSlimPlan(OPEN, VG){
  const g = schilGroep();
  let open = SCHIL_VAKKEN.filter(v => OPEN[v.id] && schilPastBijGroep(v, g));
  /* ontwikkelaarsstand: alle vakken staan open, maar de Slimme Start kiest alleen vakken die op dit apparaat echt gekoppeld zijn
     (een niet-gekoppeld vak stuurt terug of toont zijn voorpagina, en dan wordt de ronde nooit afgerond; melding Sander 25-12) */
  if (typeof schilMaker === 'function' && schilMaker()) { let echt = {}; try { echt = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {} } catch (e) {}
    const k = open.filter(v => echt[v.id]); if (k.length) open = k; }
  if (!open.length) return null;
  const t = v => (VG[v.id] && VG[v.id].t) || 0, h = v => (VG[v.id] && VG[v.id].h) || 0;
  // de keuze staat vast voor de hele dag, ook als het startscherm opnieuw laadt (keuring 16 SB5)
  let vast = null; try { vast = JSON.parse(localStorage.getItem('opn-slimdag') || 'null') } catch (e) {}
  if (vast && vast.d !== schilDatum(0)) vast = null;
  if (vast && vast.een) { const e = open.find(v => v.id === vast.een), w = open.find(v => v.id === vast.twee); if (e && w) return { een: e, twee: w } }
  // Nog een Slimme Start op dezelfde dag (Sander 25-12): de vakken die vandaag al aan de beurt waren, komen pas terug
  // als alle open vakken geweest zijn. Zo herhaal je in een ander vak en krijg je nieuwe stof in weer een ander vak.
  let gehad = (vast && Array.isArray(vast.gehad)) ? vast.gehad : [];
  let kies = open.filter(v => !gehad.includes(v.id));
  const vorigEen = gehad.length >= 2 ? gehad[gehad.length - 2] : null;
  let opnieuw = false;
  if (!kies.length) { gehad = []; kies = open; opnieuw = true; }
  let een = kies.slice().sort((a, b) => (h(b) - h(a)) || (t(a) - t(b)))[0];
  /* alles is vandaag al geweest: herhaal dan niet weer in hetzelfde vak als de vorige keer (bij 2 vakken wisselen ze om) */
  if (opnieuw && een.id === vorigEen) { const om = kies.filter(v => v !== een).sort((a, b) => (h(b) - h(a)) || (t(a) - t(b)))[0]; if (om) een = om; }
  // niet twee dagen achter elkaar hetzelfde herhaalvak, als er in een ander vak ook iets te herhalen is (Sander 25-12)
  const laatst = schilSlimLaatst();
  if (laatst && laatst.v === een.id && laatst.d === schilDatum(-1)) {
    const ander = kies.filter(v => v !== een && h(v) > 0).sort((a, b) => (h(b) - h(a)) || (t(a) - t(b)))[0];
    if (ander) een = ander;
  }
  /* aandeel over alle open vakken (ook het herhaalvak van vandaag), kiezen uit de andere */
  const twee = schilSlimNieuwVak(kies.filter(v => v !== een), open, VG, g, t) || schilSlimNieuwVak(open.filter(v => v !== een), open, VG, g, t)
    || kies.filter(v => v !== een).sort((a, b) => t(a) - t(b))[0] || open.filter(v => v !== een).sort((a, b) => t(a) - t(b))[0] || een;
  schilSlimVakBewaar('herhaal', een.id); schilSlimVakBewaar('nieuw', twee.id);
  try { localStorage.setItem('opn-slimdag', JSON.stringify({ d: schilDatum(0), een: een.id, twee: twee.id, gehad })) } catch (e) {}
  return { een, twee };
}
// ---------- Verder waar je gestopt bent (Sander 25-12) ----------
// Stopt een kind midden in een blok, dan geeft het vak de resterende seconden mee (?slimrest=240&slimdeel=herhaal).
// Het startscherm onthoudt die rest voor vandaag (localStorage 'opn-slimrest', alleen op dit apparaat). De grote knop
// gaat dan verder met alleen die resterende tijd, in hetzelfde vak en hetzelfde deel. De volgende dag weer 10 minuten.
function schilSlimRestLees(){
  /* Slimme Start van één vak (15 minuten) gestopt: de rest per vak voor vandaag, voor "speel nog 5 minuten voor een ster" (Sander 27-12).
     Alleen voor het vak waarvan hier vandaag een kwartier begon (opn-slimvakbezig, < 3 uur); een los adres geeft niets. */
  const mv = /[?&]slimrest=([^&]*)&slimdeel=vak(?:&slimvak=([a-z]{2,20}))?/.exec(location.search);
  if (mv) { try { const rest = /^\d{1,5}$/.test(mv[1]) ? Math.min(900, +mv[1]) : 0, vak = JSON.parse(localStorage.getItem('opn-slimvakbezig') || 'null');
      /* alleen het vak dat zijn kwartier begon (slimvak, keuring 16 V1). Een rest kan nooit kleiner zijn dan het kwartier min de tijd
         die echt voorbij is (V2): een vervalst ?slimrest=15 geeft dus geen ster na 15 s. */
      if (rest >= 15 && vak && vak.v && mv[2] === vak.v && Date.now() - (+vak.t || 0) < 3 * 3600000) {
        const c = schilVakTijd(vak); localStorage.removeItem('opn-slimvakbezig');
        schilVakZet(vak.v, { rest: Math.max(rest, Math.ceil(900 - c - 60)), c }) }
      history.replaceState(null, '', location.pathname + location.search.replace(/[?&]slimrest=[^&]*&slimdeel=[a-z]+(&slimvak=[^&]*)?/, '').replace(/^&/, '?') + location.hash) } catch (e) {}
    return }
  const m = /[?&]slimrest=(\d{1,5})&slimdeel=(herhaal|nieuw)/.exec(location.search);
  if (!m) return;
  try { const rest = Math.min(600, +m[1]), oud = JSON.parse(localStorage.getItem('opn-slimrest') || 'null');
    /* alleen als de Slimme Start hier vandaag begon (dan staat er al een regel); een los adres met ?slimrest geeft niets (keuring 16 SR5) */
    /* deel 2 (nieuw) alleen als deel 2 al liep; een regel van deel 1 springt niet naar deel 2 (keuring 16 SR5) */
    if (rest >= 15 && oud && oud.d === schilDatum(0) && (m[2] === 'herhaal' ? oud.deel === 'herhaal' : oud.deel === 'nieuw')) localStorage.setItem('opn-slimrest', JSON.stringify({ d: schilDatum(0), deel: m[2], rest }));
    history.replaceState(null, '', location.pathname + location.search.replace(/[?&]slimrest=\d+&slimdeel=[a-z]+/, '').replace(/^&/, '?') + location.hash) } catch (e) {}
}
// een regel 'opn-slimrest' betekent: een deel van de Slimme Start loopt nog. Met rest = de echte resterende seconden (na Stoppen);
// zonder rest (geschat) is de app midden in een deel dichtgegaan: dan weet het vak zelf hoeveel er over is (?slimverder=1, keuring 16 SR1)
function schilSlimRest(){ try { const o = JSON.parse(localStorage.getItem('opn-slimrest') || 'null'); return o && o.d === schilDatum(0) && (o.geschat || o.rest >= 15) && (o.deel === 'herhaal' || o.deel === 'nieuw') ? o : null } catch (e) { return null } }
// STRENGE VARIANT (kwaliteitscontrole 1-1, expert-verslaving + expert-gedrag; NIET live zonder Sanders keuze op zijn kaart):
// Slimme Start is 10 minuten in één vak, na afloop "Klaar voor vandaag" zonder "Nog een keer?" en zonder +1,
// geen ster per vak en geen "speel nog ... voor een ster", week als "Deze week: N dagen" (zoals het ouderaccount: 10 minuten, 3-5 dagen per week).
const SCHIL_STRENG = true;
function schilSlimBlok(OPEN, VG){
  schilSlimRestLees();
  const p = schilSlimPlan(OPEN, VG);
  if (!p) return '';
  const r = schilSlimRest(), min = r && !r.geschat ? Math.max(1, Math.round(r.rest / 60)) : 0;
  const tijd = r ? (r.geschat ? 'slim=10&slimverder=1' : 'slims=' + r.rest) : 'slim=10';
  const href = r && r.deel === 'nieuw' ? schilMetParam(schilVakUrl(OPEN[p.twee.id], false), tijd + '&deel=nieuw')
    : schilMetParam(schilVakUrl(OPEN[p.een.id], false), tijd + '&deel=herhaal' + (SCHIL_STRENG ? '' : '&volgend=' + encodeURIComponent(p.twee.naam)));
  /* korte zinnen (groep 3-4, hooguit 8 woorden; keuring 16 SR7); de knop noemt de echte rest (SR3) */
  const mn = r && !r.geschat && r.rest < 60 ? 'even' : `${min} ${min === 1 ? 'minuut' : 'minuten'}`;   /* onder een minuut: 'Nog even' (SR6) */
  const nieuwKind = !((VG[p.een.id] && VG[p.een.id].h) > 0);
  const uitleg = SCHIL_STRENG && !r ? (nieuwKind ? `We beginnen met nieuwe stof bij ${esc(p.een.naam)}, stap voor stap.` : `10 minuten herhalen bij ${esc(p.een.naam)}.`)
    : !r ? `10 minuten herhalen bij ${esc(p.een.naam)}. Daarna 10 minuten nieuwe stof bij ${esc(p.twee.naam)}.`
    : r.deel === 'nieuw' ? (r.geschat ? `Ga verder met nieuwe stof bij ${esc(p.twee.naam)}.` : `Nog ${mn} nieuwe stof bij ${esc(p.twee.naam)}.`)
    : (r.geschat ? `Ga verder met herhalen bij ${esc(p.een.naam)}.` : `Nog ${mn} herhalen bij ${esc(p.een.naam)}.`) + (SCHIL_STRENG ? '' : ` Daarna nieuwe stof bij ${esc(p.twee.naam)}.`);
  const klaar = schilSlimWeek().includes(schilDatum(0)), feest = /[?&]slimklaar=1/.test(schilSlimVan);
  /* streng: na afloop geen knop die uitnodigt tot nog een ronde; vrij oefenen kan bij de vakken hieronder */
  if (SCHIL_STRENG && klaar && !r) return `<div class="s-slimblok">${feest ? `<div class="s-slimfeest" id="sSlimFeest" role="status" tabindex="-1"><b>Goed gewerkt!</b> Je hebt de Slimme Start afgerond.</div>` : ''}<div class="s-slimgroot klaar" id="sSlimGroot" data-een="${p.een.id}" data-twee="${p.twee.id}">
    <span class="s-slimic" aria-hidden="true">${schilVinkSvg()}</span>
    <span class="s-slimtekst"><b>Klaar voor vandaag</b><small>Morgen weer 10 minuten. Wil je nu nog iets doen? Kies hieronder een vak.</small></span>
    ${schilWeekBalk()}</div>
    <button class="s-watis" id="sWatIs">Wat is Slimme Start?</button></div>`;
  return `<div class="s-slimblok">${feest ? `<div class="s-slimfeest" id="sSlimFeest" role="status" tabindex="-1"><b>🎉 Goed gedaan!</b> Je hebt de Slimme Start afgerond.</div>` : ''}<a class="s-slimgroot${klaar && !r ? ' klaar' : ''}" id="sSlimGroot" data-een="${p.een.id}" data-twee="${p.twee.id}" data-deel="${r ? r.deel : ''}" href="${esc(href)}">
    <span class="s-slimic" aria-hidden="true">${klaar && !r ? schilVinkSvg() : schilKlokSvg()}</span>
    <span class="s-slimtekst"><b>${r ? 'Ga verder waar je was' : klaar ? 'Vandaag gedaan! Nog een keer?' : SCHIL_STRENG ? 'Slimme Start · 10 minuten' : 'Slimme Start · 20 minuten'}</b><small>${uitleg}</small></span>
    ${schilWeekBalk()}<span class="s-pijl" aria-hidden="true">→</span></a>
    <button class="s-watis" id="sWatIs">Wat is Slimme Start?</button></div>`;
}
// ---------- Weekvinkjes Slimme Start (Sander 25-12) ----------
// Alleen op dit apparaat (localStorage), niets naar de server. Een dag telt als het kind de Slimme Start helemaal afmaakte:
// het vak stuurt dan terug met ?slimklaar=1 (opnapp.js). Elke maandag begint een nieuwe week met lege vinkjes.
function schilDatum(dagen){ const d = new Date(); d.setDate(d.getDate() + dagen); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() }
function schilSlimWeek(){ try { const l = JSON.parse(localStorage.getItem('opn-slimweek') || '[]'); return Array.isArray(l) ? l : [] } catch (e) { return [] } }
function schilSlimTeller(){ try { return Math.max(0, parseInt(localStorage.getItem('opn-slimteller') || '0', 10) || 0) } catch (e) { return 0 } }
// hoeveel keer vandaag afgemaakt: staat als +1, +2, +3 ... boven de ster en begint elke dag opnieuw (Sander 25-12)
function schilSlimVandaag(){ try { const o = JSON.parse(localStorage.getItem('opn-slimvandaag') || 'null'); return o && o.d === schilDatum(0) ? Math.max(0, +o.n || 0) : 0 } catch (e) { return 0 } }
function schilSlimLaatst(){ try { return JSON.parse(localStorage.getItem('opn-slimlaatst') || 'null') } catch (e) { return null } }
function schilVinkSvg(){ return '<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M12 20.5l5.5 5.5L28.5 14" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
function schilWeekBalk(){
  // 8 rondjes rechts in de balk van de Slimme Start: ma t/m zo (groen met vinkje = afgerond) en helemaal rechts de teller
  const terug = (new Date().getDay() + 6) % 7, week = schilSlimWeek(), namen = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], tel = schilSlimTeller();
  if (SCHIL_STRENG) { let k = 0; for (let i = 0; i <= terug; i++) if (week.includes(schilDatum(i - terug))) k++;
    return k ? `<span class="s-week s-weektekst">Deze week: ${k} ${k === 1 ? 'dag' : 'dagen'}</span>` : '' }
  let n = 0;
  const dagen = namen.map((nm, i) => { const ok = week.includes(schilDatum(i - terug)); if (ok) n++;
    return `<span class="s-dag${ok ? ' ok' : ''}${i === terug ? ' nu' : ''}"><span class="s-dagbol">${ok ? '✓' : ''}</span>${nm}</span>` }).join('');
  return `<span class="s-week"><span class="s-weekdagen" aria-hidden="true">${dagen}<span class="s-dag s-teller${/[?&]slimklaar=1/.test(schilSlimVan) ? ' plus' : ''}">${schilSlimVandaag() > 0 ? '<span class="s-plus">+' + schilSlimVandaag() + '</span>' : ''}<span class="s-dagbol"><b${tel >= 100 ? ' class=lang' : ''}>${tel}</b></span>keer</span></span><span class="s-vh">Deze week ${n} van de 7 dagen afgerond. In totaal ${tel} keer afgerond${schilSlimVandaag() > 0 ? ', vandaag ' + schilSlimVandaag() + ' keer' : ''}.</span></span>`;
}
// terug uit een vak na de hele Slimme Start: vinkje voor vandaag en een compliment
let schilSlimVan = '', schilVakFeest = '';
// 'nog 5 minuten', '1 minuut', onder een minuut 'even'; naar boven afgerond, net als het klokje in het vak (keuring 16 T1, T2)
function schilMinuten(sec){ const r = Math.ceil(sec / 60); return sec < 60 ? 'even' : r === 1 ? '1 minuut' : r + ' minuten' }
// rest van een gestopte Slimme Start per vak, alleen van vandaag: { rekenen: { d, rest, c } }, c = tijd die voorbij is (Sander 27-12)
// Klik op het kwartier: welk vak begon, en de rest is onbekend tot het vak terugkomt (geschat).
function schilVakKlik(v){ try { const oud = JSON.parse(localStorage.getItem('opn-slimvakbezig') || 'null'), r = schilVakResten()[v];
  let c = r && r.d === schilDatum(0) ? Math.max(0, +r.c || 0) : 0;
  if (oud && oud.v === v && Date.now() - (+oud.t || 0) < 24 * 3600000) c = schilVakTijd(oud);
  schilVakZet(v, { geschat: true, c });
  localStorage.setItem('opn-slimvakbezig', JSON.stringify({ v, t: Date.now() })); localStorage.removeItem('opn-slimbezig') } catch (e) {} }
function schilVakResten(){ try { const o = JSON.parse(localStorage.getItem('opn-slimvakrest') || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {} } catch (e) { return {} } }
function schilVakRest(v){ const r = schilVakResten()[v]; return r && r.d === schilDatum(0) && !r.geschat && +r.rest >= 15 ? Math.min(900, +r.rest) : 0 }
// Kwartier begonnen, maar het vak kwam niet terug (app dicht): de rest kent alleen het vak zelf. De knop zegt dan "ga verder" (keuring 16 V3).
function schilVakGeschat(v){ const r = schilVakResten()[v]; return !!(r && r.d === schilDatum(0) && r.geschat) }
// Tijd die vandaag echt voorbij is in het kwartier van dit vak (seconden, per beurt hooguit een kwartier). Een vak kan niet meer
// tijd hebben geoefend dan er voorbij is; zo kan een los adres geen ster geven (keuring 16 V2). Alleen op dit apparaat.
function schilVakTijd(vak){ const r = schilVakResten()[vak.v], c = r && r.d === schilDatum(0) ? Math.max(0, +r.c || 0) : 0;
  return Math.min(3600, c + Math.max(0, Math.min(900, (Date.now() - (+vak.t || 0)) / 1000))) }
function schilVakZet(v, x){ const o = schilVakResten(); o[v] = Object.assign({ d: schilDatum(0) }, x); localStorage.setItem('opn-slimvakrest', JSON.stringify(o)) }
// Het lopende kwartier stopt (grote Slimme Start, of een ster van een ander vak): eerst de tijd bewaren die al voorbij is,
// anders valt een eerlijk verdiende ster weg (keuring 16 V2b). De rest is dan onbekend: de knop zegt "ga verder".
function schilVakBezigWeg(){ try { const b = JSON.parse(localStorage.getItem('opn-slimvakbezig') || 'null'); localStorage.removeItem('opn-slimvakbezig');
  if (b && b.v && Date.now() - (+b.t || 0) < 24 * 3600000) schilVakZet(b.v, { geschat: true, c: schilVakTijd(b) }) } catch (e) {} }
// sterren per vak: hoe vaak de Slimme Start van dat vak (15 min) is afgemaakt; telt alleen op, in de kleur van het vak
function schilVakSterren(){ try { const o = JSON.parse(localStorage.getItem('opn-slimvakster') || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {} } catch (e) { return {} } }
function schilVakSter(v, naam){ const n = Math.max(0, parseInt(schilVakSterren()[v], 10) || 0), nu = schilVakFeest === v;
  return `<span class="s-vakster${n ? '' : ' leeg'}${nu ? ' plus' : ''}" role="img" aria-label="${n} ${n === 1 ? 'ster' : 'sterren'}: ${n} keer een kwartier ${esc(naam)} geoefend">${nu ? '<span class="s-plus">+1</span>' : ''}<b${n > 99 ? ' class="lang"' : ''}>${n}</b></span>` }
function schilSlimKlaar(){
  if (!/[?&]slimklaar=1/.test(location.search)) return false;
  schilSlimVan = location.search; const sv = (/[?&]slimvak=([a-z]{2,20})/.exec(location.search) || [])[1] || '';
  try { history.replaceState(null, '', location.pathname + location.search.replace(/[?&]slimklaar=1/, '').replace(/[?&]slimvak=[^&]*/, '').replace(/^&/, '?')) } catch (e) {}
  // alleen tellen als de Slimme Start hier echt begon (minder dan 3 uur geleden): een link met ?slimklaar=1 alleen telt niet (SB6)
  let begon = 0, vak = null; try { begon = +localStorage.getItem('opn-slimbezig') || 0; vak = JSON.parse(localStorage.getItem('opn-slimvakbezig') || 'null');
    localStorage.removeItem('opn-slimbezig') } catch (e) {}
  // Slimme Start van één vak (15 min) afgemaakt: een ster bij dat vak, los van de grote ster en de weekvinkjes (Sander 25-12)
  /* alleen het vak dat zijn kwartier begon (V1), en pas als er vandaag echt een kwartier voorbij is (V2, ruim een minuut speling) */
  if (sv) { if (vak && vak.v === sv && Date.now() - (+vak.t || 0) < 3 * 3600000 && !(begon > +vak.t)) {
      const c = schilVakTijd(vak); try { localStorage.removeItem('opn-slimvakbezig') } catch (e) {}
      if (c >= 840) { schilSlimVan = ''; schilVakFeest = vak.v;
        try { const o = schilVakSterren(); o[vak.v] = (o[vak.v] || 0) + 1; localStorage.setItem('opn-slimvakster', JSON.stringify(o));
          const r = schilVakResten(); delete r[vak.v]; localStorage.setItem('opn-slimvakrest', JSON.stringify(r)) } catch (e) {}
        return true }
      try { schilVakZet(vak.v, { rest: Math.max(15, Math.ceil(900 - c)), c }) } catch (e) {} }
    else schilVakBezigWeg();   /* ster van een ander vak: de tijd van het lopende kwartier blijft bewaard (V2b) */
    schilSlimVan = ''; return false }
  schilVakBezigWeg();
  try { localStorage.removeItem('opn-slimrest') } catch (e) {}
  if (!(begon > 0 && Date.now() - begon < 3 * 3600000)) return false;
  const vandaag = schilDatum(0), maandag = schilDatum(-((new Date().getDay() + 6) % 7));
  try {
    const oud = new Date(maandag.split('-')[0], maandag.split('-')[1] - 1, maandag.split('-')[2]).getTime();
    const l = schilSlimWeek().filter(d => { const x = d.split('-'); return new Date(x[0], x[1] - 1, x[2]).getTime() >= oud - 7 * 864e5 });
    if (!l.includes(vandaag)) l.push(vandaag);
    localStorage.setItem('opn-slimweek', JSON.stringify(l));
    // teller: hoe vaak de Slimme Start in totaal is afgemaakt; telt alleen op, nooit terug (Sander 25-12)
    localStorage.setItem('opn-slimteller', String(schilSlimTeller() + 1));
    localStorage.setItem('opn-slimvandaag', JSON.stringify({ d: vandaag, n: schilSlimVandaag() + 1 }));
    // nog een keer vandaag: de vakken van deze ronde zijn geweest, de volgende ronde kiest andere vakken
    const dag = JSON.parse(localStorage.getItem('opn-slimdag') || 'null');
    if (dag && dag.d === vandaag && dag.een) localStorage.setItem('opn-slimdag', JSON.stringify({ d: vandaag, gehad: [...new Set((dag.gehad || []).concat([dag.een, dag.twee]))] }));
  } catch (e) {}
  return true;
}
// vandaag als datum (lokale tijd), om een Slimme Start van gisteren te herkennen
const schilVandaag = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() };
// Deel 2: het vak stuurt na deel 1 terug met ?verder=1; dan meteen door naar het tweede vak (nieuwe stof).
function schilSlimVerder(OPEN){
  if (!/[?&]verder=1/.test(location.search)) return false;
  let plan = null, oud = null;
  try { oud = schilSlimRest(); plan = JSON.parse(localStorage.getItem('opn-slimplan') || 'null'); localStorage.removeItem('opn-slimplan'); localStorage.removeItem('opn-slimrest') } catch (e) {}
  if (!plan || !OPEN[plan.v] || !(plan.tot > Date.now())) {
    /* plan al gebruikt (terugknop in deel 2, keuring 16 SR18): de grote knop blijft naar deel 2 wijzen */
    if (!plan && oud) try { localStorage.setItem('opn-slimrest', JSON.stringify({ d: schilDatum(0), deel: 'nieuw', geschat: true })) } catch (e) {}   // een plan telt 3 uur (ook over middernacht); daarna begint de Slimme Start opnieuw
    try { history.replaceState(null, '', location.pathname + location.search.replace(/[?&]verder=1/, '').replace(/^&/, '?')) } catch (e) {}
    return false;
  }
  try { localStorage.setItem('opn-slimrest', JSON.stringify({ d: schilDatum(0), deel: 'nieuw', geschat: true })) } catch (e) {}   /* deel 2 loopt; app dicht = later verder (SR1) */
  const h = schilMetParam(schilVakUrl(OPEN[plan.v], false), 'slim=10&deel=nieuw'); schilDemoGeopend(plan.v);
  schilSlimVerderScherm(plan.v, h);   /* nooit een leeg scherm (melding Sander 28-12): laadt het tweede vak niet, dan staat hier een knop */
  location.replace(h);
  return true;
}
// Scherm terwijl deel 2 opent: meteen een knop naar het tweede vak en een weg terug, voor als het laden blijft steken.
function schilSlimVerderScherm(id, h){
  const v = SCHIL_VAKKEN.find(x => x.id === id), naam = v ? v.naam : 'het volgende vak', esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  try {
    app(`<section class="s-welkom s-verder"><h1 id="sKop">Deel 2: ${esc(naam)}</h1><p class="zacht">Even geduld, ${esc(naam)} gaat open.</p>
      <p><a class="knop s-verderknop" href="${esc(h)}">Ga naar ${esc(naam)} →</a></p><p><a href="${esc(location.pathname + (winkelApp() ? '?winkel=1' : ''))}">← Alle vakken</a></p></section>`);
  } catch (e) {}
}
function schilKlokSvg(){
  return '<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="22" r="14" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M20 22V14M20 22l6 4" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M15 4h10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M20 8 A14 14 0 0 1 34 22 L20 22 Z" fill="currentColor" opacity=".45"/></svg>';
}
function schilUitleg(){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin s-uitleg"><span class="s-slimic groot" aria-hidden="true">${schilKlokSvg()}</span>
    <h2 id="sDlgKop">Wat is Slimme Start?</h2>
    <p>Bij Slimme Start kiest de app voor jou wat je het beste kunt oefenen. Je hoeft zelf niets te zoeken.</p>
    <ul>
      <li><b>Slimme Start bij een vak:</b> 15 minuten oefenen in dat vak. Je krijgt vragen die je bijna kunt, en vragen die je eerder fout had. Die komen terug op het goede moment, zodat je ze echt onthoudt.</li>
      ${SCHIL_STRENG ? '<li><b>De grote knop bovenaan:</b> 10 minuten in één vak. Je herhaalt wat klaarstaat om te herhalen. Is er nog niets te herhalen, dan begin je met nieuwe stof. Drie tot vijf dagen per week is genoeg.</li>' : '<li><b>De grote knop bovenaan:</b> 20 minuten, in twee delen. Eerst 10 minuten herhalen in het vak waar het meeste klaarstaat om te herhalen. Daarna 10 minuten nieuwe stof in een ander vak: het vak waarin je het langst niet hebt geoefend. Zo blijft alles bij.</li>'}
      <li><b>Linksonder</b> zie je hoeveel minuten je nog hebt. Is de tijd om? Dan ben je klaar. Stop je eerder? Later die dag ga je verder.</li>
    </ul>
    <h3>Niveau en cirkels</h3>
    <p>Elk vak heeft 12 niveaus, van groep 3 tot de middelbare school. Bij elk vak zie je op welk niveau je zit en hoe ver je op weg bent naar het volgende niveau. De cirkels laten per onderdeel zien hoeveel je al kunt.</p>
    <p class="zacht klein">Voor ouders: zonder koppeling staat de voortgang alleen op dit apparaat. Is het kind gekoppeld, dan bewaren we de voortgang ook bij uw account, tot u het kind of het account wist. Er gaat geen echte naam of ander persoonsgegeven mee.</p>
    <div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sDlgDicht">Begrepen</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  $('#sDlgDicht').focus();
}
// Jaaroverzicht 2026: de tegel staat er vanaf 20 december (eerder alleen via ?nj=1 of #nieuwjaar, om te bekijken)
const NJ_VANAF = new Date(2026, 11, 20);
// Kerstspecial en jaaroverzicht staan uit (Sander 30-12: "afgelopen, vol inzetten op onze producten"). Code en vragen blijven
// bewaard voor volgend jaar: zet dit dan weer op true. De oefentoets groep 8 staat hier los van.
const SCHIL_SPECIALS_AAN = false;
function schilNieuwjaar(){
  if (!(SPECIALS.nieuwjaar.vragen.length && (new Date() >= NJ_VANAF || /[?&](nj=1|van=nieuwjaar)/.test(location.search)))) return '';
  const n = kLaad(SPECIALS.nieuwjaar.sleutel).niv;
  return `<button class="s-kerst s-nieuwjaar" id="sNieuwjaar">
    <span class="s-kerstboom" aria-hidden="true">${vuurwerkSvg()}</span>
    <span class="s-kersttekst"><span class="on-label geel">Gratis · jaaroverzicht</span><b>Hoe goed ken jij 2026?</b>
    <small>${n ? `Jouw nieuwsniveau: ${n} van 12. Train het omhoog!` : 'Tien vragen over het jaar 2026. Ook samen in de klas te spelen.'}</small></span>
    <span class="s-pijl" aria-hidden="true">→</span></button>`;
}
// Privacybelofte voor kinderen (Code voor Kinderrechten, beginsel 4: uitleg die een kind begrijpt)
function schilPrivacy(){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin s-uitleg">
    <h2 id="sDlgKop">Wat gebeurt er met jouw gegevens?</h2>
    <ul>
      <li>We vragen niet je echte naam, je e-mailadres of je school. Je kiest zelf een bijnaam.</li>
      <li>We onthouden alleen wat je goed en fout doet. Zo krijg je vragen op jouw niveau.</li>
      <li>Er is geen reclame. We geven niets door aan andere bedrijven.</li>
      <li>Alleen je ouder kan zien hoe het gaat. Oefen je op school, dan ziet je juf of meester het ook.</li>
      <li>Je ouder kan alles wissen met één knop.</li>
    </ul>
    <p class="zacht klein">Voor ouders: alles staat in de <a href="${SITE}/privacy.html">privacyverklaring</a>.</p>
    <div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sDlgDicht">Begrepen</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  $('#sDlgDicht').focus();
}
function schilKerst(){
  const n = kLaad(SPECIALS.kerst.sleutel).niv;
  return `<button class="s-kerst" id="sKerst">
    <span class="s-kerstboom" aria-hidden="true">${boomSvg()}</span>
    <span class="s-kersttekst"><span class="on-label geel">Gratis · speciaal</span><b>Wat is jouw kerstniveau?</b>
    <small>${n ? `Jouw kerstniveau: ${n} van 12. Train het omhoog!` : 'Tien vragen, op jouw niveau. Daarna train je je niveau omhoog.'}</small></span>
    <span class="s-pijl" aria-hidden="true">→</span></button>`;
}
// ===== Gratis oefentoets groep 8 (pagina van 14: /oefentoets-groep-8/, Sander 28-12) =====
// Een oefentoets van Op Niveau, geen officiële doorstroomtoets; voorspelt geen advies. Zonder account, niets bewaard.
// In de winkel-app krijgt de pagina ?app=1 mee: dan geen menu, prijzen of aanmeldknop, en onderaan terug naar alle vakken.
const schilOt8Url = () => (SITE === '..' ? '../' : 'https://op-niveau.nl/') + 'oefentoets-groep-8/' + (winkelApp() || schilGeinstalleerd() ? '?app=1' : '');
const schilOt8Tekst = 'Twee delen: rekenen (24 vragen) en taal met lezen (36 vragen). Elk deel maak je los.';
// Heb je de oefentoets al (deels) gemaakt, dan staat de kaart er ook buiten groep 8, met een knop naar je uitslag (Sander 28-12).
// De uitslag zelf bewaart de toetspagina 60 dagen op dit apparaat (opn-ot8-uitslag); hier lezen we alleen welke delen klaar zijn.
function schilOt8Gemaakt(){
  try { const b = JSON.parse(localStorage.getItem('opn-ot8-uitslag') || 'null'); if (!b || !b.d || Date.now() - (b.t || 0) > 60 * 864e5) return [];
    return [1, 2].filter(n => b.d[n]) } catch (e) { return [] }
}
function schilOt8Blok(){
  if (schilDemo()) return '';
  const gem = schilOt8Gemaakt();
  if (gem.length) { const u = schilOt8Url(); return `<a class="s-kerst s-ot8" id="sOt8" href="${esc(u + (u.indexOf('?') < 0 ? '?' : '&') + 'uitslag=1')}">
    <span class="s-kerstboom s-ot8ic" aria-hidden="true"><svg viewBox="0 0 64 64" width="56" height="56"><rect x="12" y="8" width="40" height="50" rx="7" fill="#fff"/><rect x="24" y="4" width="16" height="9" rx="3" fill="#F7C948"/><path d="M20 24l4 4 7-8M20 38l4 4 7-8" fill="none" stroke="#F28C28" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 25h10M35 39h10" stroke="#0C1D48" stroke-width="3.5" stroke-linecap="round"/></svg></span>
    <span class="s-kersttekst"><span class="on-label geel">Gratis · groep 8</span><b>Jouw oefentoets groep 8</b>
    <small>${gem.length === 2 ? 'Je hebt de oefentoets gemaakt. Bekijk je uitslag, je oefenplan en je uitwerkingen.' : `Je hebt ${gem[0] === 1 ? 'Rekenen' : 'Lezen en Taalverzorging'} gemaakt. Bekijk je uitslag of maak ${gem[0] === 1 ? 'Lezen en Taalverzorging' : 'Rekenen'}.`}</small></span>
    <span class="s-pijl" aria-hidden="true">→</span></a>` }
  if (schilGroep() !== 8) return '';
  return `<a class="s-kerst s-ot8" id="sOt8" href="${esc(schilOt8Url())}">
    <span class="s-kerstboom s-ot8ic" aria-hidden="true"><svg viewBox="0 0 64 64" width="56" height="56"><rect x="12" y="8" width="40" height="50" rx="7" fill="#fff"/><rect x="24" y="4" width="16" height="9" rx="3" fill="#F7C948"/><path d="M20 24l4 4 7-8M20 38l4 4 7-8" fill="none" stroke="#F28C28" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 25h10M35 39h10" stroke="#0C1D48" stroke-width="3.5" stroke-linecap="round"/></svg></span>
    <span class="s-kersttekst"><span class="on-label geel">Gratis · groep 8</span><b>Oefentoets groep 8</b>
    <small>${schilOt8Tekst} Een oefentoets, geen officiële toets.</small></span>
    <span class="s-pijl" aria-hidden="true">→</span></a>`;
}
// Wie groep 8 kiest (of via de link ?toets=groep8 binnenkomt), kiest eerst: de oefentoets of de instaptoetsen per vak.
function schilOt8Keuze(){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  // in de browser (niet in de app): ook de winkelknoppen, op een iPhone of iPad alleen de App Store, op Android alleen Google Play
  const W = typeof KERST_WINKEL === 'object' ? KERST_WINKEL : {}, ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), andr = /Android/.test(ua);
  const winkels = schilGeinstalleerd() ? '' : [!andr && W.ios && `<a class="on-knop on-knop-rand donker" href="${W.ios}" rel="noopener">Download in de App Store</a>`,
    !ios && W.android && `<a class="on-knop on-knop-rand donker" href="${W.android}" rel="noopener">Download in Google Play</a>`].filter(Boolean).join('');
  d.innerHTML = `<div class="s-dlgin"><h2 id="sDlgKop">Wat wil je eerst doen?</h2>
    <div class="s-dlgknoppen">
      <a class="on-knop on-knop-actie" id="sOt8Start" href="${esc(schilOt8Url())}">Gratis oefentoets groep 8</a>
      <p class="zacht s-ot8uitleg">${schilOt8Tekst} Een oefentoets van Op Niveau, geen officiële toets.</p>
      <button class="on-knop on-knop-rand donker" id="sOt8Vakken">Instaptoetsen per vak</button>
      <p class="zacht s-ot8uitleg">Kies een vak en ontdek op welk niveau je zit. Gratis, één keer per vak.</p>
    </div>
    ${winkels ? `<p class="zacht">Liever in de app? Download Op Niveau gratis.</p><div class="s-dlgknoppen">${winkels}</div>` : ''}</div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sOt8Vakken').onclick = () => { schilSluit(); const v = document.querySelector('.s-vakken'); if (v) v.scrollIntoView({ block: 'start' }) };
  $('#sOt8Start').focus();
}
// ===== Makerstoegang (alleen voor de maker van Op Niveau) =====
// Tik vijf keer op "Alle vakken" en typ de master-code. De controle en de opslag doet master.js (dezelfde als in de vakken):
// de code zelf wordt NIET bewaard, alleen een sleutel die niet uit te lezen is (IndexedDB 'opn-master', keuring 16 P09, 24-12).
// Vakken op op-niveau.nl (Begrijpend Lezen, Digitaal) delen die inlog meteen. Vakken op een eigen domein krijgen de code
// één keer mee in het adres (#gsm=), alleen zolang hij in het geheugen van deze pagina staat (net ingetypt); daarna onthoudt het vak het zelf.
// Oude versie: opn-maker + opn-maker-code (leesbaar). Die zetten we één keer om en wissen we.
(function(){ try {
  const oud = localStorage.getItem('opn-maker-code');
  if (oud !== null || localStorage.getItem('opn-maker') !== null) {
    localStorage.removeItem('opn-maker'); localStorage.removeItem('opn-maker-code');
    if (oud && typeof gsMasterIn === 'function') gsMasterIn(oud).then(ok => { if (ok && typeof schilScherm === 'function') schilScherm() });
  }
} catch (e) {} })();
// Vakken met master.js: die krijgen de code mee in het adres (#gsm=) en zetten dan zelf alles open
const SCHIL_MASTER_VAKKEN = ['rekenen', 'taal', 'topo', 'engels', 'geschiedenis', 'natuur', 'burgerschap', 'typen', 'verkeer'];
const schilMaker = () => typeof gsMaster === 'function' && gsMaster();
function schilMakerVraag(){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = schilMaker()
    ? `<div class="s-dlgin"><h2 id="sDlgKop">Makerstoegang staat aan</h2><p>Alle vakken staan open op dit apparaat.</p>
      <div class="s-dlgknoppen"><button class="on-knop on-knop-rand donker" id="sMakerUit">Makerstoegang uitzetten</button><button class="k-opnieuw" id="sDlgDicht">Terug</button></div></div>`
    : `<div class="s-dlgin"><h2 id="sDlgKop">Makerstoegang</h2><p><label for="sMakerCode">Code</label></p>
      <p><input id="sMakerCode" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" class="s-makercode"></p><p class="zacht" id="sMakerMelding" role="status"></p>
      <div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sMakerOk">Open alles</button><button class="k-opnieuw" id="sDlgDicht">Terug</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  const uit = $('#sMakerUit');
  if (uit) { uit.onclick = () => { if (typeof gsMasterUit === 'function') gsMasterUit(); schilSluit(); schilScherm() }; uit.focus(); return }
  const inv = $('#sMakerCode'), ok = $('#sMakerOk');
  const doe = async () => {
    ok.disabled = true; $('#sMakerMelding').textContent = 'Even controleren…';
    if (typeof gsMasterIn === 'function' && await gsMasterIn(inv.value)) { schilSluit(); schilScherm(); melding('Alle vakken staan open') }
    else { ok.disabled = false; inv.value = ''; $('#sMakerMelding').textContent = 'Die code klopt niet.'; inv.focus() }
  };
  ok.onclick = doe; inv.onkeydown = e => { if (e.key === 'Enter') doe() };
  inv.focus();
}
// Vakken die in de app gekoppeld zijn (koppel.html zet ze klaar): { rekenen: 'https://rekenenopniveau.nl/', ... }
function schilOpen(){
  try {
    const v = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {}, o = {};
    for (const k in v) if (/^https:\/\/[a-z0-9.-]+\.nl\/[^\s"'<>]*$/.test(v[k])) o[k] = v[k];
    if (schilMaker()) for (const x of SCHIL_VAKKEN) if (!o[x.id]) o[x.id] = x.url;
    return o;
  } catch (e) { return {} }
}
// ?gekoppeld=taal: dat vak is net in de app gekoppeld met een getypte code
function schilGekoppeld(){
  const m = /[?&]gekoppeld=([a-z]+)/.exec(location.search), v = m && SCHIL_VAKKEN.find(x => x.id === m[1]);
  if (!v) return;
  try { const o = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {}; o[v.id] = v.url; localStorage.setItem('opn-vakken', JSON.stringify(o)) } catch (e) {}
}
// iPad/iPhone in Safari met gekoppelde vakken: geen manifest. Dan maakt "Zet op beginscherm" een icoon dat in Safari opent
// (zelfde opslag, dus de koppeling blijft), ook op iOS zonder de schakelaar "Open als webapp".
(function(){ try {
  const ua = navigator.userAgent || '', ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const v = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {};
  if (ios && navigator.standalone !== true && !/OpNiveauApp/.test(ua) && Object.keys(v).length) document.querySelectorAll('link[rel="manifest"]').forEach(l => l.remove());
} catch (e) {} })();
// iPad/iPhone: een beginschermicoon met "Open als webapp" AAN heeft een eigen, lege opslag. De koppeling uit Safari is daar niet.
// Dan leggen we uit hoe het wel goed gaat (icoon opnieuw zetten met "Open als webapp" uit).
// Mac: Safari-webapp (Archief > Voeg toe aan Dock) heeft eigen opslag en opent koppellinks en vakken in gewone Safari
function schilMacDock(){ try { const ua = navigator.userAgent; return /Macintosh/.test(ua) && !(navigator.maxTouchPoints > 1) && /Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua) && matchMedia('(display-mode: standalone)').matches } catch (e) { return false } }
function schilWebappLet(OPEN){
  if (winkelApp() || Object.keys(OPEN).length) return '';
  if (schilMacDock()) return `<div class="s-let" role="note"><b>Deze Dock-app ziet je koppeling niet</b>
    <p>Een koppellink opent op de Mac altijd in Safari, niet in deze app. Gebruik daarom Safari met een bladwijzer op op-niveau.nl/app. Of open op-niveau.nl/app in Chrome of Edge en kies Installeren.</p></div>`;
  if (navigator.standalone !== true) return '';
  return `<div class="s-let" role="note"><b>Zijn je vakken in Safari wel gekoppeld?</b>
    <p>Dit icoon kan die koppeling niet zien. Verwijder dit icoon. Open op-niveau.nl/app in Safari, tik op het deelknopje en kies Zet op beginscherm. Staat daar de schakelaar Open als webapp? Zet die dan uit.</p></div>`;
}
// Demo voor scholen (op-niveau.nl/scholen/demo zet 'opn-demo' klaar): alle vakken open met de democode, 30 dagen.
// Bovenaan het startscherm staat dan een balk met "Opnieuw beginnen": dat maakt het startscherm leeg en laat elk vak bij
// de volgende keer openen met een nieuwe proefleerling beginnen (?opnieuw=1, het vak doet dat alleen bij een proefleerling).
// Echt gekoppeld (?gekoppeld=...): een oude schooldemo op dit apparaat mag het startscherm niet meer overnemen
if (/[?&]gekoppeld=/.test(location.search)) { try { localStorage.removeItem('opn-demo') } catch (e) {} }
function schilDemo(){ try { const d = JSON.parse(localStorage.getItem('opn-demo') || 'null'); return d && /^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(d.c || '') && Date.now() - (+d.t || 0) < 30 * 864e5 ? d : null } catch (e) { return null } }
function schilDemoNieuw(id){ const d = schilDemo(); return !!(d && id && (d.nieuw || []).includes(id)) }
// vak geopend: de volgende keer niet nog eens opnieuw beginnen
function schilDemoGeopend(id){ const d = schilDemo(); if (!d || !(d.nieuw || []).includes(id)) return; d.nieuw = d.nieuw.filter(x => x !== id); try { localStorage.setItem('opn-demo', JSON.stringify(d)) } catch (e) {} }
function schilDemoBalk(){
  if (!schilDemo() || winkelApp()) return '';
  return `<div class="s-demo" role="note"><b>Demo voor scholen</b>
    <p>U ziet wat een leerling ziet. Kies een vak en doe de instaptoets. Met ← Alle vakken komt u hier terug en kiest u het volgende vak. De voortgang per vak ziet u hieronder groeien.</p>
    <p class="s-demoknoppen"><button class="on-knop on-knop-rand donker" id="sDemoNieuw">Opnieuw beginnen</button><a class="k-opnieuw" href="../scholen/demo/">Terug naar de demopagina</a></p></div>`;
}
// Demo: alles leeg; elk vak begint bij de volgende keer openen met een nieuwe proefleerling (?opnieuw=1)
function schilDemoLeeg(){
    const dm = schilDemo(), open = schilOpen(), nu = Date.now(), links = {};
    try {
      ['opn-voortgang', 'opn-slimplan', 'opn-koppel-sleutels', 'opn-slimweek', 'opn-slimteller', 'opn-slimlaatst', 'opn-slimdag', 'opn-slimbezig', 'opn-slimrest', 'opn-slimvakbezig', 'opn-slimvakster', 'opn-slimvakrest', 'opn-slimvak'].forEach(k => localStorage.removeItem(k));
      for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.indexOf('opn-test-') === 0) localStorage.removeItem(k) }
      // Begrijpend Lezen bewaart op deze site zelf (opn-bl): een proefleerling daar meteen leegmaken
      const bl = JSON.parse(localStorage.getItem('opn-bl') || 'null'); if (bl && bl.gezin && bl.gezin.naam === 'Demo') localStorage.removeItem('opn-bl');
      for (const id in open) links[id] = { c: dm.c, t: nu };
      localStorage.setItem('opn-koppel-links', JSON.stringify(links));
      localStorage.setItem('opn-demo', JSON.stringify({ c: dm.c, t: dm.t, nieuw: Object.keys(open) }));
    } catch (e) {}
}
function schilDemoOpnieuw(){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin"><h2 id="sDlgKop">Opnieuw beginnen?</h2>
    <p>De voortgang op dit startscherm wordt leeggemaakt. Elk vak begint bij de volgende keer openen weer met de instaptoets, met een nieuwe proefleerling.</p>
    <div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sDemoJa">Ja, maak alles leeg</button><button class="k-opnieuw" id="sDlgDicht">Nee, terug</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  $('#sDemoJa').onclick = () => {
    schilDemoLeeg(); try { localStorage.removeItem('opn-groep') } catch (e) {}
    schilSluit(); schilScherm(); melding('Alles is leeg. U begint opnieuw.');
  };
  $('#sDemoJa').focus();
}
function schilScherm(){
  schilGroepJaarwissel();
  schilGekoppeld();
  schilTestvakkenBij();
  const van = /[?&]van=kerst/.test(location.search), vanNj = /[?&]van=nieuwjaar/.test(location.search), OPEN = schilOpen(), VG = schilVoortgang();
  if (schilSlimVerder(OPEN)) return;
  const slimKlaar = schilSlimKlaar();
  // in de demo voor scholen staan de vakken vooraan; kerst- en nieuwjaarsquiz onder de vakken
  const DM = !!schilDemo(), feest = !SCHIL_SPECIALS_AAN ? '' : `<div class="${vanNj ? 's-uitgelicht' : ''}">${schilNieuwjaar()}</div>
    <div class="${van ? 's-uitgelicht' : ''}">${schilKerst()}</div>`;
  app(`${schilDemoBalk()}<section class="s-welkom"><h1 id="sKop">Alle vakken</h1><p class="zacht">Kies wat je wilt doen.</p>${schilGroepBlok()}</section>
    ${schilWebappLet(OPEN)}
    ${schilSlimBlok(OPEN, VG)}
    ${schilOt8Blok()}
    ${DM ? '' : feest}
    <h2 class="s-tussen">Vakken</h2>
    <div class="s-vakken">${schilOpVolgorde(SCHIL_VAKKEN).map(v => { const open = !!OPEN[v.id], g = open ? VG[v.id] : null; return `<div class="s-vak${open ? ' open' : ''}" data-css="--vk:${v.k}">
      <button class="s-vakknop" data-v="${v.id}"><span class="s-vakkop"><img class="s-ic" src="../huisstijl/logo/vak/${v.id}.svg?v=3" alt="" width="48" height="48"><span><b>${esc(v.naam)}</b><small>${open ? schilNiveau(g) : '<svg class="s-slot" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="2.5" y="7" width="11" height="8" rx="2" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg> ' + (VG[v.id] && VG[v.id].n && v.id !== 'typen' ? `Instaptoets: niveau ${VG[v.id].n}` : v.id === 'typen' ? 'Gratis proefles' : 'Gratis instaptoets')}</small></span>${open ? '<span class="s-pijl" aria-hidden="true">→</span>' : ''}</span>
      ${g && g.n < 12 ? `<span class="s-balk" aria-hidden="true"><i data-css="width:${Math.round(g.p)}%"></i></span>` : ''}
      <span class="s-ringen${v.delen.length > 5 ? ' vijf zes' : v.delen.length > 4 ? ' vijf' : ''}">${v.delen.map((d, i) => schilRing(d, i, open, g ? g.d[i] : undefined)).join('')}</span></button>
      ${open && schilPastBijGroep(v, schilGroep()) ? `<span class="s-slimvakrij"><a class="s-slimvak" href="${esc(schilVakUrl(OPEN[v.id], schilVakRest(v.id) || true))}">${schilKlokSvg()}<span>${schilVakRest(v.id) ? (SCHIL_STRENG ? `${esc(v.naam)}: ga verder <span class="s-nw">· nog ${schilMinuten(schilVakRest(v.id))}</span>` : `${esc(v.naam)}: speel nog ${schilMinuten(schilVakRest(v.id))} <span class="s-nw">voor een ster</span>`) : schilVakGeschat(v.id) ? (SCHIL_STRENG ? `${esc(v.naam)}: ga verder` : `${esc(v.naam)}: ga verder <span class="s-nw">voor je ster</span>`) : `Slimme Start ${esc(v.naam)} <span class="s-nw">· 15 minuten</span>`}</span></a>${SCHIL_STRENG ? '' : schilVakSter(v.id, v.naam)}</span>${schilVakFeest === v.id ? `<span class="s-vakfeest" id="sVakFeest" role="status" tabindex="-1">${SCHIL_STRENG ? 'Klaar: je hebt een kwartier geoefend.' : '🎉 Goed gedaan! Je hebt een kwartier geoefend.'}</span>` : ''}` : ''}</div>` }).join('')}</div>
    ${DM ? feest : ''}
    <p class="s-privacy"><button class="s-watis" id="sPrivacy">Wat gebeurt er met jouw gegevens?</button></p>
    ${SCHIL_SPECIALS_AAN ? kerstVoet() : ''}`);
  $('#sPrivacy').onclick = schilPrivacy;
  schilStandOphalen();
  schilKoppelKnop();
  const gk = $('#sGroepKies'); if (gk) schilGroepKlik(gk);
  const gw = $('#sGroepWijzig'); if (gw) gw.onclick = schilGroepWijzig;
  let tik = 0, tikT = 0; $('#sKop').onclick = () => { const nu = Date.now(); tik = nu - tikT < 800 ? tik + 1 : 1; tikT = nu; if (tik >= 5) { tik = 0; schilMakerVraag() } };
  const ke = $('#sKerst'); if (ke) ke.onclick = () => { location.hash = 'kerst' };
  if (slimKlaar) { const k = $('#sSlimFeest') || $('#sVakFeest'); if (k) { k.focus(); if (k.id === 'sVakFeest') k.scrollIntoView({ block: 'center' }) } schilSlimVan = ''; schilVakFeest = '' }
  const nj = $('#sNieuwjaar'); if (nj) nj.onclick = () => { location.hash = 'nieuwjaar' };
  const w = $('#sWatIs'); if (w) w.onclick = schilUitleg;
  const g = $('a#sSlimGroot'); if (g) g.onclick = () => { try { schilVakBezigWeg();
      /* nieuwe start: deel 1 loopt (rest nog onbekend). Gaat de app dicht, dan biedt het startscherm "Ga verder waar je was" (SR1) */
      if (!g.dataset.deel) localStorage.setItem('opn-slimrest', JSON.stringify({ d: schilDatum(0), deel: 'herhaal', geschat: true })) } catch (e) {}
    /* verder met deel 2 (nieuwe stof): geen plan voor een volgend deel, wel opnieuw 'bezig' voor het vinkje straks */
    if (g.dataset.deel === 'nieuw') { schilDemoGeopend(g.dataset.twee); try { localStorage.setItem('opn-slimbezig', String(Date.now())) } catch (e) {} return; }
    schilDemoGeopend(g.dataset.een); try { localStorage.setItem('opn-slimplan', JSON.stringify({ v: g.dataset.twee, tot: Date.now() + 3 * 3600000 })); localStorage.setItem('opn-slimlaatst', JSON.stringify({ v: g.dataset.een, d: schilDatum(0) })); localStorage.setItem('opn-slimbezig', String(Date.now())) } catch (e) {} };
  $$('.s-vakknop').forEach(b => b.onclick = () => { const u = OPEN[b.dataset.v]; if (u) { const h = schilVakUrl(u, false); schilDemoGeopend(b.dataset.v); location.href = h } else schilDicht(b.dataset.v) });
  $$('.s-slimvak').forEach(a => a.addEventListener('click', () => { const b = a.closest('.s-vak').querySelector('.s-vakknop'); if (b) { schilDemoGeopend(b.dataset.v);
    const v = b.dataset.v, rest = schilVakRest(v);
    /* het adres opnieuw: het scherm kan over middernacht open zijn gebleven (keuring 16 N1) */
    if (OPEN[v]) a.href = schilVakUrl(OPEN[v], rest || true);
    /* onthouden welk vak zijn kwartier begon (voor de ster); een half afgemaakte grote Slimme Start telt dan niet meer mee.
       Kwam een eerder kwartier niet terug (app dicht), dan telt die tijd mee (per beurt hooguit een kwartier).
       Tot het vak terugkomt is de rest onbekend: de knop zegt dan "ga verder" (V3). */
    schilVakKlik(v) } }));
  const dn = $('#sDemoNieuw'); if (dn) dn.onclick = schilDemoOpnieuw;
  // vanaf de demopagina een vaktegel gekozen (?open=rekenen): meteen door naar dat vak
  const om = /[?&]open=([a-z]+)/.exec(location.search);
  if (om && OPEN[om[1]]) { try { history.replaceState(null, '', location.pathname) } catch (e) {} const h = schilVakUrl(OPEN[om[1]], false); schilDemoGeopend(om[1]); location.href = h; return }
  // vanaf de uitslag van de oefentoets (?vak=rekenen): het vak openen als het open is, anders de gratis instaptoets ervan aanbieden
  const vm = /[?&]vak=([a-z]+)/.exec(location.search), vv = vm && SCHIL_VAKKEN.find(x => x.id === vm[1] && !x.later);
  if (vm) { try { history.replaceState(null, '', location.pathname + (winkelApp() ? '?winkel=1' : '')) } catch (e) {} }
  if (vv && !DM) { if (OPEN[vv.id]) { location.href = schilVakUrl(OPEN[vv.id], false); return } schilDicht(vv.id); return }
  if (/[?&]toets=groep8\b/.test(location.search) && !DM) { try { history.replaceState(null, '', location.pathname + (winkelApp() ? '?winkel=1' : '')) } catch (e) {} schilOt8Keuze(); return }
  if (/[?&]gekoppeld=/.test(location.search)) { melding('Je vakken staan klaar!'); try { history.replaceState(null, '', location.pathname + (winkelApp() ? '?winkel=1' : '')) } catch (e) {} }
}
// Nieuwjaarsactie (Sander 30-12): nieuwe accounts die zich van 31 december t/m 31 januari aanmelden, proberen 30 dagen gratis
const schilNieuwjaarsactie = () => { const d = new Date(); return d >= new Date(2026, 11, 31) && d < new Date(2027, 1, 1) };
function schilDicht(id){
  const v = SCHIL_VAKKEN.find(x => x.id === id), winkel = winkelApp();
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  // Gratis instaptoets (Typen: proefles): één keer per vak, zonder account (zie opnapp.js in de vakken)
  const wat = v.id === 'typen' ? 'proefles' : 'instaptoets', gedaan = !!(schilVoortgangVan(v.id));
  const test = `<a class="on-knop on-knop-actie" id="sTest" href="${esc(schilMetParam(schilVakUrl(v.url, false), 'test=1'))}">${gedaan ? `Bekijk je ${wat}` : `Doe gratis de ${wat}`}</a>`;
  const knoppen = winkel
    ? test + `<a class="on-knop on-knop-rand donker" href="${esc(v.url + '?koppelen=1&terug=' + encodeURIComponent('https://op-niveau.nl/app/?winkel=1&gekoppeld=' + v.id))}">Ik heb een koppelcode voor ${esc(v.naam)}</a>`
    : test + `<a class="on-knop on-knop-rand donker" href="${SITE}/#apps">Bekijk hoe ${esc(v.naam)} werkt</a><a class="on-knop on-knop-rand donker" href="${SITE}/account.html">Ik heb al een account</a>`;
  d.innerHTML = `<div class="s-dlgin"><img class="s-ic groot" src="../huisstijl/logo/vak/${v.id}.svg?v=3" alt="" width="76" height="76">
    <h2 id="sDlgKop">${esc(v.naam)} open je met een account</h2>
    <p>Bij ${esc(v.naam)} oefen je op je eigen niveau, met uitleg bij elke fout.</p>
    <p>${v.id === 'typen' ? 'Probeer eerst gratis les 1. Dat kan één keer.' : 'Wil je weten op welk niveau je zit? Doe gratis de instaptoets. Dat kan één keer.'}</p>
    <p class="zacht">${winkel ? 'Voor ouders: heeft u al een account? Koppel dan dit apparaat.' : (schilNieuwjaarsactie() ? 'Voor ouders: wie zich vóór 1 februari aanmeldt, probeert alle vakken 30 dagen gratis.' : 'Voor ouders: u kunt alle vakken 7 dagen gratis proberen.')}</p>
    <div class="s-dlgknoppen">${knoppen}<button class="k-opnieuw" id="sDlgDicht">Terug naar alle vakken</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  d.querySelector('a,button').focus();
}
// ---- Koppelen in de app: knop rechtsboven zolang niet alle vakken open zijn ----
// Koppelen gebeurt in het programma zelf (zelfde opslag), met de QR-code of de koppellink uit het ouderportaal.
function schilKoppelNodig(){ if (schilMaker()) return false; const o = schilOpen(); return SCHIL_VAKKEN.some(v => !o[v.id]) }
function schilKoppelKnop(){
  const kop = document.querySelector('.app-kop'); let b = document.getElementById('sKoppel');
  if (!kop) return;
  if (!schilKoppelNodig()) { if (b) b.remove(); return }
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'sKoppel'; b.className = 'app-koppel'; b.textContent = 'Koppelen'; kop.appendChild(b) }
  b.onclick = schilKoppelVraag;
}
// Koppellink (https://op-niveau.nl/koppel.html#... of opniveau://koppel#...) naar het adres in dit programma
function schilKoppelDoel(t){
  const m = /(?:https:\/\/(?:www\.)?op-niveau\.nl\/koppel\.html|opniveau:\/\/koppel)(#[^\s"'<>]+)/.exec(String(t || ''));
  if (!m) return '';
  return (SITE === '..' ? '../koppel.html' : 'https://op-niveau.nl/koppel.html') + m[1];
}
function schilGeinstalleerd(){
  try { return winkelApp() || navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: window-controls-overlay)').matches } catch (e) { return false }
}
function schilKanScannen(){
  const ua = navigator.userAgent || '';
  if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) return false;
  return !winkelApp() || /OpNiveauScan/.test(ua);   // winkel-app: pas vanaf de versie met cameratoestemming
}
function schilKoppelDlg(html){
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  d.innerHTML = `<div class="s-dlgin">${html}</div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  const t = d.querySelector('#sDlgDicht'); if (t) t.onclick = schilSluit;
  return d;
}
function schilKoppelVraag(){
  const ua = navigator.userAgent || '', ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const tip = !schilGeinstalleerd() && !ios
    ? `<p class="s-let">Tip: zet Op Niveau eerst op je beginscherm of bureaublad (in de browser: Installeren of Toevoegen aan startscherm) en koppel daar. Dan zitten je vakken in dat programma.</p>` : '';
  const d = schilKoppelDlg(`<h2 id="sDlgKop">Koppelen</h2>
    <p>Koppel dit apparaat één keer. Daarna staan al je vakken open.</p>${tip}
    <div class="s-dlgknoppen">
      ${schilKanScannen() ? '<button class="on-knop on-knop-actie" id="sKpScan">Ik scan de QR-code</button>' : ''}
      <button class="on-knop ${schilKanScannen() ? 'on-knop-rand donker' : 'on-knop-actie'}" id="sKpLink">Ik heb een koppelcode</button>
      <button class="on-knop on-knop-rand donker" id="sKpGeen">Ik heb nog geen code</button>
      <button class="k-opnieuw" id="sDlgDicht">Terug</button></div>`);
  const sc = d.querySelector('#sKpScan'); if (sc) sc.onclick = schilScan;
  d.querySelector('#sKpLink').onclick = schilKoppelLink;
  d.querySelector('#sKpGeen').onclick = schilKoppelGeen;
  d.querySelector('button').focus();
}
const SCHIL_SERVER = 'https://pgdnappzbdlukhtjpkhk.supabase.co';
function schilKoppelLink(){
  const d = schilKoppelDlg(`<h2 id="sDlgKop">Koppelcode</h2>
    <p><label for="sKpIn">Typ de koppelcode uit het ouderportaal. Eén code opent al je vakken.</label></p>
    <input id="sKpIn" class="s-kpin s-kpcode" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="300" placeholder="ABCD-EFGH">
    <p class="s-kpfout" id="sKpFout" role="alert"></p>
    <div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sKpOk">Koppel</button><button class="k-opnieuw" id="sDlgDicht">Terug</button></div>`);
  const i = d.querySelector('#sKpIn'), fout = t => { d.querySelector('#sKpFout').textContent = t }, knop = d.querySelector('#sKpOk');
  const ok = async () => {
    const u = schilKoppelDoel(i.value); if (u) { location.href = u; return }   // een geplakte koppellink werkt ook
    const code = i.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 8) { fout('Een koppelcode heeft 8 tekens, bijvoorbeeld ABCD-EFGH.'); return }
    knop.disabled = true; fout(''); knop.textContent = 'Even geduld...';
    try {
      const r = await fetch(SCHIL_SERVER + '/functions/v1/app?app=alle', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ actie: 'koppelalles', code }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.sleutels) throw new Error(j.fout || j.error || 'Koppelen lukte niet. Probeer het opnieuw.');
      const sl = JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {}, vk = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {};
      for (const a in j.sleutels) { const v = schilVakVanId(a); if (!v) continue; sl[a] = { i: j.sleutels[a].i, t: j.sleutels[a].t }; vk[a] = v.url }
      localStorage.setItem('opn-koppel-sleutels', JSON.stringify(sl)); localStorage.setItem('opn-vakken', JSON.stringify(vk));
      schilGroepVanOuder(j.groep);
      localStorage.removeItem('opn-demo');
      location.replace(location.pathname + (winkelApp() ? '?winkel=1&gekoppeld=1' : '?gekoppeld=1'));
    } catch (e) { fout(e.message || 'Koppelen lukte niet. Controleer je internet en probeer het opnieuw.'); knop.disabled = false; knop.textContent = 'Koppel' }
  };
  knop.onclick = ok; i.onkeydown = e => { if (e.key === 'Enter') ok() };
  i.focus();
}
function schilKoppelGeen(){
  schilKoppelDlg(winkelApp()
    ? `<h2 id="sDlgKop">Nog geen code?</h2><p>Vraag je ouder of verzorger om Op Niveau voor je aan te zetten. Die krijgt dan een QR-code voor jou.</p>
      <p>Tot die tijd kun je bij elk vak gratis de instaptoets doen.</p><div class="s-dlgknoppen"><button class="on-knop on-knop-actie" id="sDlgDicht">Begrepen</button></div>`
    : `<h2 id="sDlgKop">Nog geen code?</h2><p>Voor ouders: maak een account op op-niveau.nl. Daarna maakt u in het ouderportaal per kind een QR-code en koppellink.</p>
      <div class="s-dlgknoppen"><a class="on-knop on-knop-actie" href="${SITE}/#apps">Bekijk hoe het werkt</a><a class="on-knop on-knop-rand donker" href="${SITE}/account.html">Ik heb al een account</a><button class="k-opnieuw" id="sDlgDicht">Terug</button></div>`);
}
let SCAN = null;
function schilScanStop(){ if (SCAN) { SCAN.uit = true; try { SCAN.stream.getTracks().forEach(t => t.stop()) } catch (e) {} SCAN = null } }
async function schilScan(){
  const d = schilKoppelDlg(`<h2 id="sDlgKop">Scan de QR-code</h2>
    <p>Houd de QR-code uit het ouderportaal voor de camera.</p>
    <div class="s-scan"><video id="sScanV" playsinline muted autoplay></video></div>
    <p class="s-kpfout" id="sKpFout" role="alert"></p>
    <div class="s-dlgknoppen"><button class="k-opnieuw" id="sScanStop">Stoppen</button></div>`);
  const fout = t => { d.querySelector('#sKpFout').textContent = t };
  d.querySelector('#sScanStop').onclick = () => { schilScanStop(); schilSluit() };
  d.addEventListener('click', e => { if (e.target === d) schilScanStop() });
  schilScanStop();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }) }
  catch (e) { fout('De camera gaat niet aan. Geef toestemming voor de camera, of kies Ik heb een koppelcode.'); return }
  const s = SCAN = { stream, uit: false }, v = d.querySelector('#sScanV');
  v.srcObject = stream; try { await v.play() } catch (e) {}
  let det = null;
  try { if ('BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code')) det = new BarcodeDetector({ formats: ['qr_code'] }) } catch (e) {}
  if (!det && !window.jsQR) await new Promise(r => { const x = document.createElement('script'); x.src = 'jsqr.js?v=1'; x.onload = x.onerror = r; document.head.appendChild(x) });
  const c = document.createElement('canvas'), cx = c.getContext('2d', { willReadFrequently: true });
  const lees = async () => {
    if (s.uit || !document.body.contains(v)) { schilScanStop(); return }
    let tekst = '';
    try {
      if (v.readyState >= 2 && v.videoWidth) {
        if (det) { const r = await det.detect(v); tekst = r && r[0] ? r[0].rawValue : '' }
        else if (window.jsQR) {
          const w = Math.min(640, v.videoWidth), h = Math.round(v.videoHeight * w / v.videoWidth);
          c.width = w; c.height = h; cx.drawImage(v, 0, 0, w, h);
          const r = window.jsQR(cx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' }); tekst = r ? r.data : '';
        }
      }
    } catch (e) {}
    if (tekst) {
      const u = schilKoppelDoel(tekst);
      if (u) { schilScanStop(); location.href = u; return }
      fout('Dit is geen QR-code van Op Niveau. Scan de code uit het ouderportaal.');
    }
    setTimeout(lees, 250);
  };
  lees();
}
function schilSluit(){ if (typeof schilScanStop === 'function') schilScanStop(); const d = document.getElementById('sDlg'); if (d) d.parentNode.removeChild(d) }
document.addEventListener('keydown', e => { if (e.key === 'Escape') schilSluit() });

// Korte opening ("flash"), één keer per bezoek; niet bij 'minder beweging'.
function schilOpening(){
  try { if (sessionStorage.getItem('opn-opening')) return; sessionStorage.setItem('opn-opening', '1') } catch (e) { return }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const o = document.createElement('div'); o.className = 's-opening'; o.setAttribute('aria-hidden', 'true');
  o.innerHTML = `<div class="s-opin"><img src="../huisstijl/logo/icoon.svg" alt="" width="112" height="112"><b>Op Niveau</b><small>Oefenen op je eigen niveau</small></div>`;
  const weg = () => { o.classList.add('weg'); setTimeout(() => { if (o.parentNode) o.parentNode.removeChild(o) }, 500) };
  o.onclick = weg; document.body.appendChild(o); setTimeout(weg, 1700);
}
// In de winkel-app: geen link naar de site met prijzen (regels App Store en Google Play).
// in het geïnstalleerde programma (winkel-app of beginscherm) geen link naar de website
if (schilGeinstalleerd()) { const a = document.querySelector('.app-site'); if (a) a.hidden = true }
if (winkelApp()) document.documentElement.classList.add('winkel')
function route(){
  schilSluit();
  const sp = SCHIL_SPECIALS_AAN && /^#(kerst|nieuwjaar|tieners)$/.exec(location.hash);
  document.body.classList.remove('k-klas');
  if (sp) { kiesSpecial(sp[1]); if (!SES) kerstIntro() } else { SES = null; kiesSpecial('kerst'); schilSchermVeilig() }
}
// Startscherm opbouwen; gaat er iets mis, dan nooit een leeg scherm maar een knop om opnieuw te laden (melding Sander 28-12)
function schilSchermVeilig(){
  try { schilScherm() } catch (e) {
    try { app(`<section class="s-welkom"><h1 id="sKop">Alle vakken</h1><p class="zacht">Er ging iets mis bij het openen.</p><p><button class="knop" type="button" id="sHerlaad">Opnieuw laden</button></p></section>`); const hl = document.getElementById('sHerlaad'); if (hl) hl.addEventListener('click', () => location.replace(location.pathname + (winkelApp() ? '?winkel=1' : ''))) } catch (e2) {}
  }
}
/* terug uit een vak (iPad bewaart de pagina): staat er niets in beeld, dan het startscherm opnieuw opbouwen */
window.addEventListener('pageshow', e => { const m = document.getElementById('app'); if (e.persisted && m && !m.textContent.trim() && !location.hash) schilSchermVeilig() });
window.addEventListener('hashchange', route);
// In de winkel-app: een koppellink (opniveau://koppel#... of vanaf versie 1.2 de gewone link op-niveau.nl/koppel.html#...) opent de koppelpagina in de app.
(function(){
  const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (!A) return;
  // opniveau://koppel#..., of een directe link (https://op-niveau.nl/koppel.html#... of /app/...) die de app opende
  const naar = url => {
    const k = schilKoppelDoel(url); if (k) { location.href = /^https:/.test(k) ? k : 'https://op-niveau.nl/koppel.html' + k.slice(k.indexOf('#')); return }
    const a = /^https:\/\/(?:www\.)?op-niveau\.nl(\/app\/[^\s"'<>]*)$/.exec(url || ''); if (a && location.href !== 'https://op-niveau.nl' + a[1]) location.href = 'https://op-niveau.nl' + a[1];
  };
  try {
    A.addListener('appUrlOpen', e => naar(e && e.url));
    A.getLaunchUrl().then(x => {
      const u = x && x.url;
      try { if (u && sessionStorage.getItem('opn-launch') !== u) { sessionStorage.setItem('opn-launch', u); naar(u) } } catch (e) {}
    });
  } catch (e) {}
})();
schilOpening();
route();

// ---- Vakken erbij zonder opnieuw koppelen (Sander 15-12) ----
// Stapt de ouder over naar Compleet (of zet een vak erbij), dan vraagt dit apparaat bij het openen met een sleutel die het al heeft
// of er vakken open zijn gekomen. Die komen er meteen bij; het kind hoeft niets te doen. Hooguit één keer per 10 minuten.
async function schilVakkenBij(){
  if (schilDemo() || schilMaker()) return;
  let sl = {}, vk = {};
  try { sl = JSON.parse(localStorage.getItem('opn-koppel-sleutels') || '{}') || {}; vk = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {} } catch (e) { return }
  const heeft = Object.keys(sl), s = heeft.map(a => sl[a]).find(x => x && x.i && x.t);
  if (!s) return;
  try { if (Date.now() - (+localStorage.getItem('opn-vakkenbij') || 0) < 10 * 60e3) return; localStorage.setItem('opn-vakkenbij', String(Date.now())) } catch (e) { return }
  try {
    const r = await fetch(SCHIL_SERVER + '/functions/v1/app?app=alle', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ actie: 'vakkenbij', sleutel: { i: s.i, t: s.t }, heeft }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.sleutels) return;
    if (j.groep) { const was = schilGroep(); schilGroepVanOuder(j.groep); if (schilGroep() !== was) schilScherm() }
    try { if (j.kiesKlas) localStorage.setItem('opn-kies-klas', '1'); else localStorage.removeItem('opn-kies-klas') } catch (e) {}
    if (j.kiesKlas && schilMoetKlasKiezen()) schilKlasKiesDlg();   /* niet als het kind vandaag 'nog in groep 8' koos (keuring 16) */
    let n = 0;
    for (const a in j.sleutels) { const v = schilVakVanId(a); if (!v || sl[a]) continue; sl[a] = { i: j.sleutels[a].i, t: j.sleutels[a].t }; vk[a] = v.url; n++ }
    if (!n) return;
    localStorage.setItem('opn-koppel-sleutels', JSON.stringify(sl)); localStorage.setItem('opn-vakken', JSON.stringify(vk));
    schilScherm(); melding(n === 1 ? 'Er staat een nieuw vak voor je open.' : 'Er staan ' + n + ' nieuwe vakken voor je open.');
  } catch (e) {}
}
setTimeout(schilVakkenBij, 600);
if (schilMoetKlasKiezen()) setTimeout(schilKlasKiesDlg, 400);
// Bleef het startscherm sinds gisteren open (iPad, tabblad op de achtergrond)? Dan opnieuw laden zodra het weer
// in beeld komt, zodat de Slimme Start van vandaag een vers plan krijgt en weer de volle 20 minuten duurt.
const SCHIL_DAG = schilVandaag();
const schilNieuweDag = () => { if (!document.hidden && schilVandaag() !== SCHIL_DAG) location.reload() };
document.addEventListener('visibilitychange', schilNieuweDag);
window.addEventListener('pageshow', e => { if (e.persisted) schilNieuweDag() });
