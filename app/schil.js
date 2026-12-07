// ===== Op Niveau · startscherm (de schil) =====
// Alle vakken zijn zichtbaar, elk met een cirkel per onderdeel. Op dit adres speel je gratis de specials
// (nu: de kerstquiz). De vakken zelf open je met een account; tik je op een dicht vak, dan zie je hoe dat werkt.
// Geen account en geen server: alles wat hier gebeurt, staat alleen in de browser op dit apparaat.
const SCHIL_VAKKEN = [
  { id: 'rekenen', naam: 'Rekenen', k: '#C8651A', ic: '🔢', url: 'https://rekenenopniveau.nl/', delen: ['Getallen', 'Verhoudingen', 'Meten', 'Verbanden'] },
  { id: 'taal', naam: 'Taal', k: '#127F76', ic: '📖', url: 'https://taal-op-niveau.nl/', delen: ['Lezen', 'Woorden', 'Spelling', 'Zinnen'] },
  { id: 'topo', naam: 'Topo', k: '#9A6B00', ic: '🗺️', url: 'https://topoopniveau.nl/', delen: ['Nederland', 'Europa', 'Wereld'] },
  { id: 'typen', naam: 'Typen', k: '#B23A6E', ic: '⌨️', url: 'https://typenopniveau.nl/', delen: ['Toetsen', 'Vlot typen', 'Voor school'] }
];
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
  const terug = location.hash === '#kerst' ? `<p class="app-terug"><a href="./">← Alle vakken</a></p>` : '';
  m.innerHTML = terug + html;
  m.classList.toggle('breed', html.indexOf('s-vakken') > -1);   // startscherm: op een tablet of laptop de vakken in een ruit
  m.querySelectorAll('[data-css]').forEach(el => { el.style.cssText = el.getAttribute('data-css') });
  window.scrollTo(0, 0);
  m.focus({ preventScroll: true });
}
// Cirkels per onderdeel in de vier Op Niveau-kleuren (oranje, turkoois, paars, geel), in elk vak dezelfde volgorde.
// Bij een open vak staat de cirkel licht in zijn kleur klaar; de voortgang zelf staat in het vak.
const SCHIL_KLEUREN = ['#F28C28', '#22B8A7', '#7B55D6', '#F7C948'];
function schilRing(naam, i, open){
  const W = 52, c = W / 2, r = c - 6, k = SCHIL_KLEUREN[i % SCHIL_KLEUREN.length];
  return `<figure class="s-ring"><svg viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-label="${esc(naam)}${open ? '' : ': nog niet open'}"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${open ? k : 'var(--on-ring)'}" stroke-opacity="${open ? .35 : 1}" stroke-width="7"/></svg><figcaption>${esc(naam)}</figcaption></figure>`;
}
function schilKerst(){
  const n = K && K.niv;
  return `<button class="s-kerst" id="sKerst">
    <span class="s-kerstboom" aria-hidden="true">${boomSvg()}</span>
    <span class="s-kersttekst"><span class="on-label geel">Gratis · speciaal</span><b>Hoe is jouw kerstniveau?</b>
    <small>${n ? `Jouw kerstniveau: ${n} van 12. Train het omhoog!` : 'Tien vragen, op jouw niveau. Daarna train je je niveau omhoog.'}</small></span>
    <span class="s-pijl" aria-hidden="true">→</span></button>`;
}
// Vakken die in de app gekoppeld zijn (koppel.html zet ze klaar): { rekenen: 'https://rekenenopniveau.nl/', ... }
function schilOpen(){
  try {
    const v = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {}, o = {};
    for (const k in v) if (/^https:\/\/[a-z0-9.-]+\.nl\/[^\s"'<>]*$/.test(v[k])) o[k] = v[k];
    return o;
  } catch (e) { return {} }
}
// ?gekoppeld=taal: dat vak is net in de app gekoppeld met een getypte code
function schilGekoppeld(){
  const m = /[?&]gekoppeld=([a-z]+)/.exec(location.search), v = m && SCHIL_VAKKEN.find(x => x.id === m[1]);
  if (!v) return;
  try { const o = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {}; o[v.id] = v.url; localStorage.setItem('opn-vakken', JSON.stringify(o)) } catch (e) {}
}
function schilScherm(){
  schilGekoppeld();
  const van = /[?&]van=kerst/.test(location.search), OPEN = schilOpen();
  app(`<section class="s-welkom"><h1>Alle vakken</h1><p class="zacht">Kies wat je wilt doen.</p></section>
    <div class="${van ? 's-uitgelicht' : ''}">${schilKerst()}</div>
    <h2 class="s-tussen">Vakken</h2>
    <div class="s-vakken">${SCHIL_VAKKEN.map(v => { const open = !!OPEN[v.id]; return `<button class="s-vak${open ? ' open' : ''}" data-v="${v.id}" data-css="--vk:${v.k}">
      <span class="s-vakkop"><img class="s-ic" src="../huisstijl/logo/vak/${v.id}.svg?v=3" alt="" width="48" height="48"><span><b>${esc(v.naam)}</b><small>${open ? 'Tik om te oefenen' : '<svg class="s-slot" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="2.5" y="7" width="11" height="8" rx="2" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg> Open met een account'}</small></span>${open ? '<span class="s-pijl" aria-hidden="true">→</span>' : ''}</span>
      <span class="s-ringen">${v.delen.map((d, i) => schilRing(d, i, open)).join('')}</span></button>` }).join('')}</div>
    ${kerstVoet()}`);
  $('#sKerst').onclick = () => { location.hash = 'kerst' };
  $$('.s-vak').forEach(b => b.onclick = () => { const u = OPEN[b.dataset.v]; if (u) location.href = u; else schilDicht(b.dataset.v) });
  if (/[?&]gekoppeld=/.test(location.search)) { melding('Je vakken staan klaar!'); try { history.replaceState(null, '', location.pathname + '?winkel=1') } catch (e) {} }
}
function schilDicht(id){
  const v = SCHIL_VAKKEN.find(x => x.id === id), winkel = winkelApp();
  schilSluit();
  const d = document.createElement('div'); d.id = 'sDlg'; d.className = 's-dlg';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sDlgKop');
  const knoppen = winkel
    ? `<a class="on-knop on-knop-actie" href="${esc(v.url + '?koppelen=1&terug=' + encodeURIComponent('https://op-niveau.nl/app/?winkel=1&gekoppeld=' + v.id))}">Ik heb een koppelcode voor ${esc(v.naam)}</a>`
    : `<a class="on-knop on-knop-actie" href="${SITE}/#apps">Bekijk hoe ${esc(v.naam)} werkt</a><a class="on-knop on-knop-rand" href="${SITE}/account.html">Ik heb al een account</a>`;
  d.innerHTML = `<div class="s-dlgin"><img class="s-ic groot" src="../huisstijl/logo/vak/${v.id}.svg?v=3" alt="" width="76" height="76">
    <h2 id="sDlgKop">${esc(v.naam)} open je met een account</h2>
    <p>Bij ${esc(v.naam)} oefen je op je eigen niveau, met uitleg bij elke fout.</p>
    <p class="zacht">${winkel ? 'Voor ouders: heeft u al een account? Koppel dan dit apparaat.' : 'Voor ouders: u kunt alle vakken 7 dagen gratis proberen.'}</p>
    <div class="s-dlgknoppen">${knoppen}<button class="k-opnieuw" id="sDlgDicht">Terug naar alle vakken</button></div></div>`;
  d.addEventListener('click', e => { if (e.target === d) schilSluit() });
  document.body.appendChild(d);
  $('#sDlgDicht').onclick = schilSluit;
  d.querySelector('a,button').focus();
}
function schilSluit(){ const d = document.getElementById('sDlg'); if (d) d.parentNode.removeChild(d) }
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
if (winkelApp()) { const a = document.querySelector('.app-site'); if (a) a.hidden = true; document.documentElement.classList.add('winkel') }
function route(){
  schilSluit();
  if (location.hash === '#kerst') { if (!SES) kerstIntro() } else { SES = null; schilScherm() }
}
window.addEventListener('hashchange', route);
// In de winkel-app: een koppellink opniveau://koppel#n=...&rekenen=... opent de koppelpagina in de app.
(function(){
  const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (!A) return;
  const naar = url => { const m = /^opniveau:\/\/koppel(#\S*)$/.exec(url || ''); if (m) location.href = 'https://op-niveau.nl/koppel.html' + m[1] };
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
