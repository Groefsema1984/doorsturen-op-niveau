// ===== Op Niveau-app (App Store en Google Play) · © 2026 Op Niveau =====
// De winkel-app zet "OpNiveauApp" in de user-agent. Dan: geen uitleg over het beginscherm, geen betaalknoppen (inStoreApp),
// een knop terug naar alle vakken, en na het koppelen terug naar op-niveau.nl (zo koppelt één link alle vakken achter elkaar).
// Ook vanaf het startscherm op op-niveau.nl/app in de browser (?schil=1): knop terug, voortgang mee terug, Slimme Start.
// Zelfde bestand in Rekenen, Taal, Topo en Typen. Wat per vak anders is, staat in OPN_VAK (src/opnvak.js).
const OPN_APP = /OpNiveauApp/.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
const OPN_START = 'https://op-niveau.nl/app/?winkel=1';
const OPN_SCHIL = OPN_APP || (() => { try {
  if (/[?&]schil=0/.test(location.search)) { ['opn-schil', 'opn-test', 'opn-terug', 'opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => sessionStorage.removeItem(k)); return false; }   // ?schil=0: gewone site (bv. 'Meer over' na de instaptoets)
  if (/[?&]schil=1/.test(location.search)) sessionStorage.setItem('opn-schil', '1');
  return sessionStorage.getItem('opn-schil') === '1';
} catch (e) { return false; } })();
const OPN_TERUG = (() => { try {
  const t = new URLSearchParams(location.search).get('terug') || '';
  if (/^https:\/\/op-niveau\.nl\/[^\s<>"']*$/.test(t)) sessionStorage.setItem('opn-terug', t);
  return sessionStorage.getItem('opn-terug') || '';
} catch (e) { return ''; } })();
// ?koppelen=1: de app opent dit vak om een koppelcode in te typen (knop op het startscherm van de app)
let OPN_KOPPELEN = OPN_APP && (() => { try { return /[?&]koppelen=1/.test(location.search); } catch (e) { return false; } })();
// Slimme Start (?slim=15): meteen oefenen, een kwartier lang. Daarna terug naar alle vakken.
// Slimme Start voor alle vakken bestaat uit twee delen van 10 minuten: ?slim=10&deel=herhaal&volgend=Taal (eerst herhalen in dit vak),
// daarna via het startscherm ?slim=10&deel=nieuw in een ander vak (nieuwe stof).
(() => { try {
  const q = new URLSearchParams(location.search), m = /^\d+$/.exec(q.get('slim') || '');
  if (m) {
    sessionStorage.setItem('opn-slim-tot', String(Date.now() + Math.min(30, Math.max(5, +m[0])) * 60000)); sessionStorage.setItem('opn-slim-start', '1');
    const deel = q.get('deel'), volgend = q.get('volgend') || '';
    if (deel === 'herhaal' || deel === 'nieuw') sessionStorage.setItem('opn-slim-deel', deel); else sessionStorage.removeItem('opn-slim-deel');
    if (deel === 'herhaal' && /^[A-Za-z &]{2,30}$/.test(volgend)) sessionStorage.setItem('opn-slim-volgend', volgend); else sessionStorage.removeItem('opn-slim-volgend');
  }
} catch (e) { } })();
const opnSlimDeel = () => { try { return sessionStorage.getItem('opn-slim-deel') || ''; } catch (e) { return ''; } };
const opnSlimVolgend = () => { try { return sessionStorage.getItem('opn-slim-volgend') || ''; } catch (e) { return ''; } };
// Een oude Slimme Start (tabblad bleef bv. 's nachts open, tijd al meer dan een uur om) telt niet meer: dan verdwijnt
// het klokje en begint de Slimme Start vanaf het startscherm weer met de volle tijd. Zo kan een oud tabblad ook niet
// meteen "deel 1 klaar" zeggen. Een Slimme Start die over middernacht loopt, loopt gewoon door.
const OPN_SLIM_OUD = 3600000;
const opnSlimTot = () => { try {
  const tot = +sessionStorage.getItem('opn-slim-tot') || 0;
  if (tot && Date.now() - tot > OPN_SLIM_OUD) { ['opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => sessionStorage.removeItem(k)); return 0; }
  return +sessionStorage.getItem('opn-slim-tot') || 0; } catch (e) { return 0; } };
if (typeof document !== 'undefined') { const opnWeerInBeeld = () => { if (!document.hidden && typeof opnSlimBalk === 'function' && document.body) opnSlimBalk(); };
  document.addEventListener('visibilitychange', opnWeerInBeeld); window.addEventListener('pageshow', opnWeerInBeeld); }
// Gratis instaptoets (?test=1, vanaf het startscherm bij een vak dat nog niet open is): zonder account één keer per vak
// per apparaat de instaptoets (Typen: de proefles). Daarna gaat het vak dicht: uitslag en "vraag je ouder om te koppelen".
// Er gaat niets naar de server; de uitslag (alleen getallen) staat in localStorage 'opn-test-<vak>'. Zie OPN_VAK.test.
let OPN_TEST = OPN_SCHIL && (() => { try {
  if (/[?&]test=1/.test(location.search)) sessionStorage.setItem('opn-test', '1');
  return sessionStorage.getItem('opn-test') === '1';
} catch (e) { return false; } })();
const opnTestSleutel = () => 'opn-test-' + (typeof OPN_VAK !== 'undefined' ? OPN_VAK.id : '');
function opnTestUitslag() { try { return JSON.parse(localStorage.getItem(opnTestSleutel()) || 'null'); } catch (e) { return null; } }
// true: dit scherm is overgenomen door de instaptoets (beginnen of het dichte vak)
function opnTestStap(scherm) {
  const T = typeof OPN_VAK !== 'undefined' && OPN_VAK.test;
  if (!T || typeof document === 'undefined' || !document.body) return false;
  if (T.heeftAccount()) { if (OPN_TEST) { OPN_TEST = false; try { sessionStorage.removeItem('opn-test'); } catch (e) { } } return false; }
  if (scherm === 'gezinKoppel') return false;   // koppelen mag altijd: dan vervangt het account de test
  // gewone browser zonder startscherm: de voorpagina en inloggen blijven gewoon bereikbaar (bijvoorbeeld voor de ouder)
  if (!OPN_SCHIL && ['voorpagina', 'welkom', 'inloggen', 'installeren', 'kopen'].includes(scherm)) return false;
  if (!T.isTest()) {
    if (!OPN_TEST) return false;
    if (!opnTestUitslag()) { setTimeout(() => T.start(), 0); return true; }
    opnTestDicht(); return true;                  // de test is op dit apparaat al gedaan
  }
  if (T.klaar() && !opnTestUitslag()) {
    const u = T.uitslag(); u.t = Date.now();
    try { localStorage.setItem(opnTestSleutel(), JSON.stringify(u)); } catch (e) { }
    if (scherm === T.uitslagScherm) return false;   // eerst de gewone uitslag van de toets laten zien
  }
  if (opnTestUitslag()) { opnTestDicht(); return true; }
  if (!T.mag(scherm)) { setTimeout(() => T.start(), 0); return true; }
  return false;
}
function opnTestDicht() {
  const u = opnTestUitslag() || {}, naam = OPN_VAK.naam || '', wat = OPN_VAK.test.wat || 'instaptoets', el = document.getElementById('app') || document.body;
  const esc2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const delen = (u.delen || []).map(([d, n]) => '<li style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0;border-bottom:1px solid rgba(12,29,72,.1)"><span>' + esc2(d) + '</span><b>' + (typeof n === 'number' ? 'niveau ' + n : esc2(n || '–')) + '</b></li>').join('');
  // groep 3-4: korte zinnen (hooguit 8 woorden), geen niveaugetal, en de stem leest het voor (keuring 16, 22-12)
  const gr = (() => { try { const g = Number(globalThis.OPN_GROEP || 0); if (g) return g; const k = typeof S !== 'undefined' && S ? String(S.groep || S.klas || '') : ''; return /^(groep )?[3-8]$/i.test(k.trim()) ? Number(k.replace(/\D/g, '')) : 0; } catch (e) { return 0; } })();
  if (gr >= 3 && gr <= 4) {
    // net klaar (minder dan 10 minuten geleden): "Goed gedaan" en vanzelf voorlezen; later terug: "al gedaan" en wachten op de knop
    const vers = !!(u.t && Date.now() - u.t < 10 * 60 * 1000);
    const kop = vers ? 'Goed gedaan, je bent klaar!' : 'Deze toets heb je al gedaan.', zin = 'Wil je verder oefenen? Vraag thuis of op school om hulp.', slot = 'Deze toets doe je één keer.';
    el.innerHTML = '<div style="max-width:560px;margin:28px auto 90px;padding:0 16px"><div style="background:#fff;border:1px solid rgba(12,29,72,.12);border-radius:18px;padding:24px 20px;text-align:center;box-shadow:0 6px 24px rgba(12,29,72,.08);color:#0C1D48;font-size:20px">' +
      '<h2 id="opnTestKop" tabindex="-1" style="margin:6px 0 14px">' + kop + '</h2><p style="margin:0 0 6px">' + zin + '</p>' +
      (OPN_APP ? '' : '<p style="margin:0 0 6px;font-size:15px;color:#4A5578">Voor ouders: op <a href="https://op-niveau.nl/" style="color:#0C1D48;font-weight:700">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>') +
      '<div style="display:flex;flex-direction:column;gap:10px;margin-top:16px"><button type="button" id="opnTestLees" style="font:700 16px system-ui,sans-serif;min-height:48px;border-radius:12px;border:' + (vers ? '2px solid #0C1D48;background:#fff' : '0;background:#F28C28') + ';color:#0C1D48;cursor:pointer"><span aria-hidden="true">🔊 </span>Lees voor</button>' +
      '<button type="button" id="opnTestKoppel" style="font:700 16px system-ui,sans-serif;min-height:48px;border-radius:12px;border:' + (vers ? '0;background:#F28C28' : '2px solid #0C1D48;background:#fff') + ';color:#0C1D48;cursor:pointer">Ik heb een koppelcode</button>' +
      '<a id="opnTestTerug" href="' + esc2(opnStartUrl()) + '" style="font:700 16px/48px system-ui,sans-serif;min-height:48px;border-radius:12px;border:2px solid #0C1D48;color:#0C1D48;text-decoration:none"><span aria-hidden="true">← </span>Alle vakken</a></div>' +
      '<p style="margin:14px 0 0;font-size:15px;color:#4A5578">' + slot + '</p></div></div>';
    // voorlezen met de eigen stem en het eigen tempo van het vak
    const lees = () => { const t = kop + ' ' + zin + ' ' + slot; try {
      if (typeof zegNu === 'function') zegNu(t);
      else if (typeof speelStukken === 'function') speelStukken([{ taal: 'nl', t }]);
      else if (typeof aoedeLees === 'function') aoedeLees([{ taal: 'nl', t }], typeof roosTempo === 'function' ? { aoedeTempo: roosTempo() } : {});
    } catch (e) { } };
    clearTimeout(globalThis.OPN_JONG_TIMER);
    const l = document.getElementById('opnTestLees'); if (l) l.onclick = () => { clearTimeout(globalThis.OPN_JONG_TIMER); lees(); };
    if (vers && !globalThis.OPN_JONG_GELEZEN) globalThis.OPN_JONG_TIMER = setTimeout(() => { globalThis.OPN_JONG_GELEZEN = true; lees(); }, 500);   // hooguit één keer per bezoek vanzelf
    const k = document.getElementById('opnTestKoppel'); if (k) k.onclick = () => { clearTimeout(globalThis.OPN_JONG_TIMER); if (typeof go === 'function') go('gezinKoppel'); };
    const a = document.getElementById('opnAlle'); if (a) a.hidden = true;
    window.scrollTo(0, 0); try { document.getElementById('opnTestKop').focus({ preventScroll: true }); } catch (e) { }
    return;
  }
  el.innerHTML = '<div style="max-width:560px;margin:28px auto 90px;padding:0 16px"><div style="background:#fff;border:1px solid rgba(12,29,72,.12);border-radius:18px;padding:24px 20px;text-align:center;box-shadow:0 6px 24px rgba(12,29,72,.08);color:#0C1D48">' +
    '<div style="font:700 12px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#A4520F">Gratis ' + wat + '</div>' +
    '<h2 style="margin:10px 0 14px">' + (u.t ? 'Je ' + wat + ' voor ' + esc2(naam) + ' is klaar!' : 'Je hebt de ' + wat + ' voor ' + esc2(naam) + ' al gedaan') + '</h2>' +
    (u.n ? '<div style="display:inline-grid;place-items:center;width:110px;height:110px;border-radius:50%;border:10px solid #F28C28;font:800 40px/1 system-ui,sans-serif">' + u.n + '</div><p style="margin:8px 0 0"><b>Jij zit op niveau ' + u.n + '</b> van de ' + (typeof NIVEAUS !== 'undefined' ? NIVEAUS.length : 12) + ' niveaus.</p>' : '') +
    (delen ? '<ul style="list-style:none;padding:0;margin:16px auto;max-width:340px;text-align:left">' + delen + '</ul>' : '') +
    '<p style="margin:16px 0 6px">Wil je verder oefenen op jouw niveau? Vraag je ouder of verzorger om ' + esc2(naam) + ' te koppelen.</p>' +
    (OPN_APP ? '' : '<p style="margin:0 0 6px;font-size:15px;color:#4A5578">Voor ouders: op <a href="https://op-niveau.nl/" style="color:#0C1D48;font-weight:700">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>') +
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:16px"><button type="button" id="opnTestKoppel" style="font:700 16px system-ui,sans-serif;min-height:48px;border-radius:12px;border:0;background:#F28C28;color:#0C1D48;cursor:pointer">Ik heb een koppelcode</button>' +
    '<a id="opnTestTerug" href="' + esc2(opnStartUrl()) + '" style="font:700 16px/48px system-ui,sans-serif;min-height:48px;border-radius:12px;border:2px solid #0C1D48;color:#0C1D48;text-decoration:none">← Alle vakken</a></div>' +
    '<p style="margin:14px 0 0;font-size:14px;color:#4A5578">De gratis ' + wat + ' kun je één keer per vak doen.</p></div></div>';
  const k = document.getElementById('opnTestKoppel'); if (k) k.onclick = () => { if (typeof go === 'function') go('gezinKoppel'); };
  const a = document.getElementById('opnAlle'); if (a) a.hidden = true;
  window.scrollTo(0, 0);
}
// Het adres van het startscherm, met de voortgang van dit vak erbij (alleen getallen: niveau, procent, per onderdeel).
function opnStartUrl() {
  let u = OPN_APP ? OPN_START : 'https://op-niveau.nl/app/';
  try {
    const v = typeof OPN_VAK !== 'undefined' && OPN_VAK.voortgang && OPN_VAK.voortgang();
    if (v && v.d) u += (u.indexOf('?') > -1 ? '&' : '?') + 'vg=' + [OPN_VAK.id, v.n || 0, Math.round(v.p || 0), v.d.map(x => Math.max(0, Math.min(100, Math.round(x || 0)))).join('.'), Math.max(0, Math.min(999, Math.round(v.h || 0)))].join('~');
  } catch (e) { }
  return u;
}
// na het koppelen (of als dit apparaat al gekoppeld was): terug naar de koppelpagina op op-niveau.nl voor het volgende vak
function opnNaKoppelen() { if (!OPN_TERUG) return false; try { sessionStorage.removeItem('opn-terug'); } catch (e) { } location.href = OPN_TERUG; return true; }
// knop "Alle vakken" (in de winkel-app en vanaf het startscherm, alleen op het beginscherm van het vak).
// reclame: dit scherm is de voorpagina of het koopscherm van het vak (standaard: schermnaam 'voorpagina' of 'kopen').
function opnKnop(scherm, reclame) {
  if (opnTestStap(scherm)) return;
  if (!OPN_SCHIL || typeof document === 'undefined' || !document.body) return;
  if (OPN_KOPPELEN && scherm !== 'gezinKoppel') {
    OPN_KOPPELEN = false;
    const al = typeof S !== 'undefined' && S && S.gezin;
    if (al && opnNaKoppelen()) return;   // al gekoppeld: meteen terug
    if (!al && typeof go === 'function') { setTimeout(() => go('gezinKoppel'), 0); return; }
  }
  if (OPN_SCHIL) {
    // de voorpagina en het koopscherm van een vak (met prijzen en aanmelden) horen niet in de winkel-app: terug naar alle vakken
    if (reclame === undefined ? (scherm === 'voorpagina' || scherm === 'kopen') : reclame) { location.replace(opnStartUrl()); return; }
    // winkelregels: geen links naar prijzen, het ouderportaal of aanmelden, ook niet in het menu of de voettekst
    document.querySelectorAll('a[href]').forEach(l => { if (/prijzen|account\.html|aanmelden|kopen/.test(l.getAttribute('href') || '')) opnLinkWeg(l); });
  }
  // Slimme Start: zodra het kind op het beginscherm van het vak is (ingelogd), meteen beginnen (herhalen of slim oefenen)
  try {
    if (scherm === 'home' && sessionStorage.getItem('opn-slim-start') && typeof OPN_VAK !== 'undefined' && OPN_VAK.slim) {
      sessionStorage.removeItem('opn-slim-start');
      const herhaal = opnSlimDeel() === 'herhaal' && OPN_VAK.herhaal;
      setTimeout(() => herhaal ? OPN_VAK.herhaal() : OPN_VAK.slim(), 0);
    }
  } catch (e) { }
  let a = document.getElementById('opnAlle');
  if (!a) {
    a = document.createElement('a'); a.id = 'opnAlle'; a.textContent = '← Alle vakken';
    a.style.cssText = 'position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;background:#0C1D48;color:#fff;font:700 15px/1 system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)';
    a.onclick = () => { a.href = opnStartUrl(); };
    document.body.appendChild(a);
  }
  a.href = opnStartUrl();
  a.hidden = !['home', 'welkom', 'voorpagina', 'instapIntro'].includes(scherm);
  opnSlimBalk();
}
// Knopje rechtsboven tijdens Slimme Start: hoeveel minuten nog, daarna terug naar alle vakken (of door naar deel 2).
function opnSlimBalk() {
  const tot = opnSlimTot(); let b = document.getElementById('opnSlim');
  if (!tot) { if (b) b.hidden = true; return; }
  const deel = opnSlimDeel(), volgend = opnSlimVolgend();
  const klaarUrl = () => { const u = opnStartUrl(); return volgend ? u + (u.indexOf('?') > -1 ? '&' : '?') + 'verder=1' : u; };
  if (!b) {
    b = document.createElement('a'); b.id = 'opnSlim'; b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;right:12px;top:calc(10px + env(safe-area-inset-top));z-index:61;background:#F28C28;color:#0C1D48;font:700 15px/1.2 system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:70vw';
    b.onclick = e => { if (Date.now() < opnSlimTot()) { e.preventDefault(); return; } b.href = klaarUrl(); try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); } catch (x) { } };
    document.body.appendChild(b);
    setInterval(opnSlimBalk, 20000);
  }
  b.hidden = false;
  const rest = Math.ceil((tot - Date.now()) / 60000);
  const wat = deel === 'herhaal' ? 'Deel 1 · herhalen' : deel === 'nieuw' ? 'Deel 2 · nieuwe stof' : 'Slimme Start';
  if (rest > 0) { b.textContent = '⏱ ' + wat + ' · nog ' + rest + ' min'; b.removeAttribute('href'); b.style.pointerEvents = 'none'; b.style.opacity = '.92'; }
  else {
    b.textContent = volgend ? '✓ Deel 1 klaar! Door naar deel 2: ' + volgend : deel === 'nieuw' ? '✓ Klaar voor vandaag! Terug naar alle vakken' : '✓ Kwartier geoefend! Terug naar alle vakken';
    b.href = klaarUrl(); b.style.pointerEvents = 'auto'; b.style.opacity = '1';
  }
}

// Groep uit de app: op-niveau.nl/app geeft ?groep= mee, alleen een getal 3-14 (3-8 = groep 3-8, 9-14 = klas 1-6).
// Het vak kiest daarmee zelf de groep voor als die nog niet bekend is. Er wordt niets anders bewaard dan dit getal, alleen in deze sessie.
globalThis.OPN_GROEP = (() => { try {
  const q = new URLSearchParams(location.search).get('groep'), n = +(q || sessionStorage.getItem('opn-groep') || 0);
  if (n >= 3 && n <= 14) { if (q) sessionStorage.setItem('opn-groep', String(n)); return n; }
} catch (e) { } return 0; })();

// In de app (winkel-app of het startscherm van op-niveau.nl/app) leidt niets naar buiten: geen andere sites, geen prijzen,
// aanmelden, sociale media of winkels. Alleen links binnen dit scherm, bestanden die de app zelf maakt (blob:/data:)
// en de knop terug naar alle vakken mogen. Ook wat later op het scherm komt, wordt meteen nagekeken.
// Een link die niet mag, verdwijnt. Staat het adres midden in een zin ("Je ouder maakt die op op-niveau.nl."), dan blijft het als gewone
// tekst staan, anders houd je een halve zin over.
function opnLinkWeg(a) { const t = a.textContent.trim(); if (/^op-niveau\.nl$/.test(t) && a.closest('p,li')) a.replaceWith(t); else a.style.display = 'none'; }
(function opnLinkWacht() {
  if (typeof OPN_SCHIL === 'undefined' || !OPN_SCHIL || typeof document === 'undefined') return;
  const magLink = h => {
    if (!h || /^(#|javascript:|blob:|data:)/i.test(h)) return true;
    let u; try { u = new URL(h, location.href); } catch (e) { return false; }
    if (u.origin === location.origin && u.pathname === location.pathname) return true;
    try { const s = new URL(opnStartUrl(), location.href); return u.origin === s.origin && u.pathname === s.pathname; } catch (e) { return false; }
  };
  const ruim = () => document.querySelectorAll('a[href]').forEach(a => {
    if (a.id !== 'opnAlle' && a.style.display !== 'none' && !magLink(a.getAttribute('href'))) opnLinkWeg(a);
  });
  const begin = () => {
    const st = document.createElement('style'); st.textContent = '.voettekst{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
    ruim(); if (document.body) new MutationObserver(ruim).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin); else begin();
  document.addEventListener('click', e => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a && a.id !== 'opnAlle' && !magLink(a.getAttribute('href'))) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  const open = window.open; window.open = function (u) { return magLink(String(u || '')) ? open.apply(window, arguments) : null; };
})();

// ===== Kop voor bezoekers van een vaksite: hetzelfde menu als op op-niveau.nl (gedeeld bestand, in elk vak gelijk) =====
// Nodig in shell.html: <nav class="opmenu" id="opmenu" aria-label="Hoofdmenu"></nav> in .topnav .rij1, na de logoknop.
// Roep opnMenuVul() aan bij elke render (bijvoorbeeld in ui.js naast het vullen van #menu).
const OPN_SITE = 'https://op-niveau.nl/';
function opnMenuHtml() {
  return '<a href="' + OPN_SITE + '#vakken">De vakken</a>'
    + '<a href="' + OPN_SITE + '#zo-werkt-het" onclick="return opnZoWerktHet()">Zo werkt het</a>'
    + '<a href="' + OPN_SITE + 'prijzen.html">Prijzen</a>'
    + '<a href="' + OPN_SITE + 'scholen.html">Voor scholen</a>';
}
// "Zo werkt het": naar het blok op de eigen voorpagina als dat er is, anders naar op-niveau.nl
function opnZoWerktHet() {
  if (typeof vpNaar === 'function') { vpNaar('zo-werkt-het'); if (document.getElementById('zo-werkt-het')) return false; }
  return true;
}
// alleen voor bezoekers: niet als een kind is ingelogd en niet op een schoolaccount
function opnMenuVul() {
  const om = document.getElementById('opmenu'); if (!om) return;
  const kind = typeof S !== 'undefined' && S && S.naam, school = typeof SCHOOL !== 'undefined' && SCHOOL;
  om.innerHTML = !kind && !school ? opnMenuHtml() : '';
}

// ===== Master-ontwikkelaarsinlog van Op Niveau (in alle apps precies hetzelfde bestand; de code zelf wordt niet bewaard) =====
// Eén persoonlijke code die in elke app alles opent: alle niveaus en levels, alles bekijken, het docentscherm.
// - In de app staat alleen een PBKDF2-hash van de code (SHA-256, 310.000 rondes, eigen zout). De code zelf staat nergens.
// - Intypen kan in elk docent-inlogveld. Daarna blijft dit apparaat ontgrendeld.
// - De code staat NIET leesbaar in localStorage (keuring 16 P09, 24-12-2026; eerst gebouwd in Digitaal, 64eb26d).
//   Bewaard wordt een sleutel (CryptoKey, extractable:false) in IndexedDB: de browser kan ermee rekenen, maar niemand kan hem uitlezen.
//   In localStorage 'opn-master-sleutel' staat alleen 'aan'. Bij ELKE keer laden rekent de app de sleutel na. Klopt hij niet of is hij er niet,
//   dan gaat alles meteen weer op slot. De vlag in sessionStorage voorkomt alleen dat een goed apparaat steeds twee keer laadt.
// - Nieuwe code? node tools/masterhash.js "nieuwe code" en vervang GS_MASTER hieronder in elke app (ook Digitaal): apps op hetzelfde adres
//   met dezelfde opslagnaam moeten dezelfde GS_MASTER hebben, anders vergrendelt de ene app de andere.
const GS_MASTER = { zout:'53f9cf2edac16f4de9305d71fdc2f092', rondes:310000, hash:'41f70387e1bb11cb9e56b02b26b86c39e4dff6f9023a4f742132232142dabbea' };
const GS_MASTER_KEY = 'opn-master-sleutel', GS_MASTER_OUD = 'gs-master';   // gedeelde naam in alle vakken (en Digitaal); 'gs-master' was de oude, leesbare code
const gsMasterNorm = c => String(c||'').trim().toLowerCase();
const gsMasterSleutel = code => crypto.subtle.importKey('raw',new TextEncoder().encode(gsMasterNorm(code)),'PBKDF2',false,['deriveBits']);
async function gsMasterCheck(code){ try{ return !!gsMasterNorm(code)&&!!(window.crypto&&crypto.subtle)&&await gsSleutelKlopt(await gsMasterSleutel(code)) }catch(e){ return false } }
async function gsSleutelKlopt(sleutel){
  try{
    const zout=new Uint8Array(GS_MASTER.zout.match(/../g).map(h=>parseInt(h,16)));
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:zout,iterations:GS_MASTER.rondes},sleutel,256);
    return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('')===GS_MASTER.hash;
  }catch(e){ return false }
}
// de sleutel in IndexedDB; lukt dat niet (bijvoorbeeld in een privévenster), dan geldt de inlog alleen voor dit tabblad
function gsOpslag(doe){ return new Promise((ok,mis)=>{ const r=indexedDB.open('opn-master',1); r.onupgradeneeded=()=>r.result.createObjectStore('s'); r.onerror=()=>mis(r.error);
  r.onblocked=()=>mis(new Error('bezet')); r.onsuccess=()=>{ const db=r.result; try{ const t=db.transaction('s','readwrite'), q=doe(t.objectStore('s')); t.oncomplete=()=>{ db.close(); ok(q&&q.result) }; t.onerror=()=>{ db.close(); mis(t.error) } }catch(e){ db.close(); mis(e) } } }) }
const GS_MASTER_OK = 'opn-master-ok';
const gsLees = (o,k) => { try{ return o().getItem(k)||'' }catch(e){ return '' } };
const gsMaster = () => gsLees(()=>localStorage,GS_MASTER_KEY)==='aan'&&gsLees(()=>sessionStorage,GS_MASTER_OK)==='1';
// controleert de code; klopt hij, dan wordt dit apparaat ontgrendeld en geeft hij true. De code staat daarna alleen nog in het geheugen van deze pagina.
let _gsCode='';
const gsMasterCode = () => _gsCode;
async function gsMasterIn(code){
  if(!await gsMasterCheck(code)) return false;
  _gsCode=gsMasterNorm(code);
  try{ const s=await gsMasterSleutel(code); await gsOpslag(o=>o.put(s,'m')) }catch(e){}
  try{ localStorage.setItem(GS_MASTER_KEY,'aan'); sessionStorage.setItem(GS_MASTER_OK,'1') }catch(e){}
  return true;
}
// vergrendelt dit apparaat weer
function gsMasterUit(){ _gsCode=''; try{ localStorage.removeItem(GS_MASTER_KEY); sessionStorage.removeItem(GS_MASTER_OK) }catch(e){} try{ gsOpslag(o=>o.delete('m')).catch(()=>{}) }catch(e){} }
// Elke keer laden: de sleutel narekenen. Zelf een vlag in de opslag zetten helpt dus niet: zonder geldige sleutel gaat het apparaat op slot.
// Geen antwoord binnen 5 seconden telt als fout: dan ook op slot.
const gsNarekenen = () => Promise.race([gsOpslag(o=>o.get('m')).then(s=>!!s&&gsSleutelKlopt(s)).catch(()=>false),new Promise(ok=>setTimeout(()=>ok(false),5000))]);
{ const oud=gsLees(()=>localStorage,GS_MASTER_OUD);   // een eerdere versie bewaarde de code leesbaar: die verdwijnt
  if(oud){ try{ localStorage.removeItem(GS_MASTER_OUD) }catch(e){} } }
if(gsMaster()) gsNarekenen().then(goed=>{ if(!goed){ gsMasterUit(); location.reload() } });
else if(gsLees(()=>localStorage,GS_MASTER_KEY)){   // nieuw tabblad op een ontgrendeld apparaat: eerst narekenen, dan pas de app starten
  gsNarekenen().then(goed=>{ if(goed){ try{ sessionStorage.setItem(GS_MASTER_OK,'1') }catch(e){} } else gsMasterUit(); location.reload() });
  throw new Error('De inlog wordt gecontroleerd');
}
// Makerstoegang vanaf het startscherm van de Op Niveau-app: het startscherm opent het vak met #gsm=<code>.
// De code gaat meteen uit het adres. Is dit tabblad nog niet ontgrendeld, dan stopt de app even (de rest van dit script
// draait niet, zodat het vak niet doorstuurt), wordt de code gecontroleerd tegen GS_MASTER en laadt de pagina opnieuw.
if(/^#gsm=/.test(location.hash)){
  const c=gsMasterNorm(decodeURIComponent(location.hash.slice(5)));
  history.replaceState(null,'',location.pathname+location.search);
  if(!gsMaster()){ gsMasterIn(c).then(()=>location.reload()); throw new Error('De code wordt gecontroleerd'); }
}

// Economie op Niveau © 2026 Op Niveau. Alle rechten voorbehouden. Zie LICENSE.
// ===== Economie op Niveau · kern: instellingen, hulpfuncties, staat, opslag en synchronisatie =====
// Zusje van de andere Op Niveau-vakken: dezelfde opbouw (niveaus, domeinen, instaptoets, adaptief oefenen, niveautoets),
// maar met eigen opslag-sleutels, zodat de apps naast elkaar op hetzelfde apparaat (en dezelfde website) werken.
const TON_SERVER = "";   // geen eigen Google-server: Economie op Niveau werkt via de ouderomgeving (gezin.js); leeg = testmodus
const DATA_ENDPOINT_URL = (typeof window!=="undefined"&&"TON_ENDPOINT" in window)?String(window.TON_ENDPOINT||""):TON_SERVER;   // window.TON_ENDPOINT='' geeft testmodus (alleen op dit apparaat)
const BOUW = '6ee7d3bb7a';
const APP_NAAM = 'Economie op Niveau';
// Alleen voortgezet onderwijs. De niveaus houden de nummers van het hele platform: niveau 7, 8 en 9 = klas 1, 2 en 3
// (kerndoelen Mens en maatschappij onderbouw vo 27A en 27B). Niveau 10-12 (examenstof) volgt in fase 2.
const GROEPEN = [];
const VER = 3;                            // versie van de opgeslagen staat (zelfde nummering als de andere apps)
// Ontwikkelaarsmodus (ontgrendeld met de docentcode): eigen opslag, niets naar de server, telt niet mee in statistieken.
const DEV_VLAG='econiveau-dev', DEV = (()=>{ try{ const v=localStorage.getItem(DEV_VLAG); return gsMaster()&&v!=='0' }catch(e){ return false } })();   // alleen na de master-inlog (master.js); '0' = bewust uit
// Laagste en hoogste niveau van dit vak. Gebruik nivInfo(n) in plaats van NIVEAUS[n-1]: de lijst begint bij niveau 7.
const NIV_LAAG = 7, NIV_OPEN = 9, NIV_TOP = NIV_OPEN;
// Vmbo: klas 1 en 2 (niveau 7 en 8). Klas 3 vmbo is bovenbouw en krijgt eigen examenstof in fase 2; niveau 9 bevat stof die bij de
// aanvulling voor havo en vwo hoort (modellen, financiële overzichten).
const SCHOOLTYPEN = [['vmbo',2],['havo',3],['vwo',3]].map(([id,jaren])=>({id,jaren,start:NIV_LAAG,doel:NIV_LAAG+jaren-1}));
// hoogste niveau dat bij een klas hoort, en dat van de leerling die nu oefent (een ontwikkelaar ziet alles)
const topVan = klas => { const t=SCHOOLTYPEN.find(x=>String(klas||'').endsWith(' '+x.id)); return t?Math.min(NIV_TOP,t.doel):NIV_TOP };
const nivPlafond = () => typeof S!=='undefined'&&S&&!S.dev?topVan(S.klas):NIV_TOP;
const KLASSEN = GROEPEN.concat(...SCHOOLTYPEN.map(t=>Array.from({length:t.jaren},(_,i)=>`klas ${i+1} ${t.id}`)));
const KEY = DEV ? 'econiveau-dev-staat' : 'econiveau-v1';
const OUTBOX = 'econiveau-outbox';
const IDLE_MS = 90*1000;

// ref = de klas waar het niveau bij hoort.
const NIVEAUS = [
  {n:7,ref:'Klas 1',titel:'Kiezen met geld',sub:'Schaarste, begroting, sparen en lenen, vraag en aanbod'},
  {n:8,ref:'Klas 2',titel:'Markt, werk en overheid',sub:'Evenwichtsprijs, kosten en winst, loon, belasting en verzekeren'},
  {n:9,ref:'Klas 3',titel:'Verbanden zien',sub:'Eindniveau onderbouw: marktmacht, inkomensverdeling, handel en welvaart'}
];
const nivInfo = n => NIVEAUS.find(x=>x.n===n);
// Subdomeinen (onderdelen) = de thema's. Het wiel op de domeinpagina heeft per thema een ring per niveau.
// De thema's zelf (met kernpunten en begrippen) staan in src/inhoud/b0-themas.js.
const SUBDOMEINEN = {
  K:[{id:'keuzes',naam:'Schaarste en keuzes'},{id:'kopen',naam:'Slim kopen'}],
  G:[{id:'rondkomen',naam:'Rondkomen'},{id:'bank',naam:'Betalen, sparen en lenen'}],
  M:[{id:'markt',naam:'Vraag en aanbod'},{id:'marktvormen',naam:'Concurrentie'}],
  W:[{id:'werk',naam:'Werk en loon'},{id:'bedrijf',naam:'Een eigen bedrijf'}],
  O:[{id:'belasting',naam:'Belasting en overheid'},{id:'zekerheid',naam:'Inkomen en zekerheid'}],
  I:[{id:'handel',naam:'Handel met de wereld'},{id:'welvaart',naam:'Welvaart en milieu'}]
};
// Startniveau van de instaptoets: klas 1 = 7, klas 2 = 8, klas 3 = 9.
function startNiveau(klas){ const m=String(klas||'').match(/^klas (\d)/); return m?Math.max(NIV_LAAG,Math.min(topVan(klas),6+ +m[1])):NIV_LAAG }
function doelNiveau(klas){ return topVan(klas) }
const STARTNIVEAU_KLAS = Object.fromEntries(KLASSEN.map(k=>[k,startNiveau(k)]));
// Niveaus boven de schoolsoort (vmbo: niveau 9) doen niet mee, ook niet na een klaswissel of met een oud profiel. De echte stand gaat niet
// verloren: die staat in nivDicht (zelfde vorm als bij Digitaal), gaat mee naar de server en komt terug als de klas het niveau weer toelaat.
function nivBegrens(st){ if(!st||typeof st!=='object'||st.dev) return st;
  const top=topVan(st.klas), d=st.nivDicht, hoog=x=>!!x&&x.niv>top, dicht=['niv','max','recNiv'].some(k=>st[k]>top)||hoog(st.plaatsing)||(!!st.meting&&(hoog(st.meting.voor)||hoog(st.meting.na)));
  if(dicht){
    if(!d||d.klaar||st.niv>(d.niv||0)||st.max>(d.max||0)) st.nivDicht={u:Date.now(),niv:st.niv,max:st.max,recNiv:st.recNiv,plaatsing:st.plaatsing||null,meting:st.meting||null};
    if(st.niv>top) st.rec=[];
    for(const k of ['niv','max','recNiv']) if(st[k]>top) st[k]=top;
    if(hoog(st.plaatsing)) st.plaatsing=Object.assign({},st.plaatsing,{niv:top});
    if(st.meting&&(hoog(st.meting.voor)||hoog(st.meting.na))) st.meting={};
  } else if(d&&!d.klaar&&Math.max(d.niv||0,d.max||0)<=top){
    if(d.niv>st.niv){ st.niv=d.niv; st.recNiv=d.recNiv||d.niv; st.rec=[]; if(d.plaatsing) st.plaatsing=d.plaatsing }
    st.max=Math.max(st.max||0,d.max||0); if(d.meting&&!(st.meting&&st.meting.voor)) st.meting=d.meting;
    st.nivDicht={u:Date.now(),klaar:true};
  }
  return st }
// naar de server gaat het echte hoogste niveau: die bewaart altijd het hoogste getal en zou de staat anders steeds terugsturen
const nivUit = st => st.nivDicht&&!st.nivDicht.klaar&&st.nivDicht.max>st.max?Object.assign({},st,{max:st.nivDicht.max}):st;
const ldOpen = id => !!LD[id]&&LD[id].niv<=nivPlafond();   // leerdoel bestaat en hoort bij de schoolsoort van deze leerling
function migreer(st){ if(st&&typeof st==='object'&&!st.ver) st.ver=VER; return st }
// Zes domeinen bij de conceptkerndoelen 27A (het economisch systeem) en 27B (keuzes met gevolgen).
const DOMEINEN = [
  {id:'K',naam:'Kiezen en kopen',kort:'Kiezen',k:'#A4520F',ic:'🛒'},
  {id:'G',naam:'Geld en bank',kort:'Geld',k:'#127F76',ic:'💶'},
  {id:'M',naam:'Markt en prijs',kort:'Markt',k:'#2F6FB3',ic:'📈'},
  {id:'W',naam:'Werk en bedrijf',kort:'Werk',k:'#7B55D6',ic:'🏭'},
  {id:'O',naam:'De overheid',kort:'Overheid',k:'#596278',ic:'🏛️'},
  {id:'I',naam:'Nederland en de wereld',kort:'Wereld',k:'#B03A48',ic:'🌍'}
];
const DOM = Object.fromEntries(DOMEINEN.map(d=>[d.id,d]));
const DREMPEL = 80;                       // beheersing waarbij een domein "Klaar voor de check" is
const MEDAILLES = [{n:'brons',e:'🥉',min:50},{n:'zilver',e:'🥈',min:80},{n:'goud',e:'🥇',min:95}];

// ---------- hulpfuncties ----------
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
// Maakt alle teksten in een serverantwoord onschadelijk: tekens waarmee HTML of script te maken is, worden gelijkende leestekens.
// Zo kan een leerling via zijn naam, antwoord of opgeslagen voortgang nooit code laten draaien in het docentenscherm.
const ONTSMET={'<':'‹','>':'›','"':'”',"'":'’','`':'ˋ','&':'＆','\\':'∖'};
const ontsmet = x => typeof x==='string'?x.replace(/[<>"'`&\\]/g,c=>ONTSMET[c]):Array.isArray(x)?x.map(ontsmet)
  :x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[ontsmet(k),ontsmet(v)])):x;
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rondaf = (x,d=2)=>{ const f=Math.pow(10,d); return Math.round((x+Number.EPSILON*Math.sign(x||1))*f)/f };
const duiz = s => s.replace(/\B(?=(\d{3})+(?!\d))/g,'.');
// getal in Nederlandse notatie: max d decimalen, geen overbodige nullen; duizendtallen met punt (vanaf 10.000)
function nl(x,d=4){
  if(typeof x!=='number'||!isFinite(x)) return String(x);
  const neg=x<0; let s=String(rondaf(Math.abs(x),d));
  if(/e/.test(s)) s=Math.abs(x).toFixed(d).replace(/0+$/,'').replace(/\.$/,'');
  let [h,dd]=s.split('.'); if(h.length>4) h=duiz(h);
  return (neg?'−':'')+h+(dd?','+dd:'');
}
const eur = (x,altijdCent=false) => { const c=Math.abs(rondaf(x,2)%1)>1e-9||altijdCent; const [h,d]=Math.abs(x).toFixed(2).split('.'); return '€ '+(x<0?'−':'')+(h.length>3?duiz(h):h)+(c?','+d:',-') };
const pct = x => nl(x,2)+'%';
function parseGetal(s){
  if(s==null) return NaN;
  s=String(s).trim().replace(/[−–]/g,'-');
  const gem=s.replace(/[€%]/g,'').trim().match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)\s*[a-zA-Z]*$/); // gemengd getal: 1 1/6
  if(gem) return (gem[1]?-1:1)*(Number(gem[2])+Number(gem[3])/Number(gem[4]));
  s=s.replace(/[€%\s]/g,'').replace(/[a-zA-Z²³\/]+$/,'');
  if(/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s=s.replace(/\./g,'');
  s=s.replace(',','.');
  if(/^-?\d+\/\d+$/.test(s)){ const [a,b]=s.split('/'); return Number(a)/Number(b) }
  return s===''||!/^-?(\d+\.?\d*|\.\d+)$/.test(s)?NaN:Number(s);
}
const vandaag = ()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function weekId(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const dn=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-dn);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+String(Math.ceil(((t-y)/864e5+1)/7)).padStart(2,'0')}
const datumKort = t => t?new Date(t).toLocaleDateString('nl-NL',{day:'numeric',month:'short'}):'–';
const eid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function shuffle(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// ---------- seeded random (spiegelvragen = zelfde generator, andere seed) ----------
function RNG(seed){
  let a=seed>>>0||1;
  const f=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const r={ f,
    int:(lo,hi)=>lo+Math.floor(f()*(hi-lo+1)),
    pick:arr=>arr[Math.floor(f()*arr.length)],
    stap:(lo,hi,s)=>lo+s*Math.floor(f()*(Math.floor((hi-lo)/s)+1)),
    shuffle:arr=>shuffle(arr,f),
    naam:()=>r.pick(NAMEN), naam2:()=>{const a=r.pick(NAMEN);let b;do{b=r.pick(NAMEN)}while(b===a);return [a,b]},
    ja:(p=.5)=>f()<p
  };
  return r;
}
const NAMEN=['Sem','Noor','Daan','Aya','Milan','Sara','Mohammed','Lotte','Finn','Yara','Luuk','Emma','Bram','Fenna','Jayden','Zoë','Ravi','Lina','Thijs','Iris','Ilias','Julia','Mees','Nora','Jesse','Hanna','Ayoub','Sophie','Tim','Elif'];
const nieuweSeed = () => (Math.random()*2**31)>>>0;

// ---------- staat ----------
function nieuweStaat(){
  return { id:'', code:'', naam:'', klas:'', upd:0, aangemaakt:Date.now(),
    niv:0, max:0, plaatsing:null,            // niv 0 = nog geen instaptoets gemaakt
    ld:{}, dom:{}, fb:{}, toetsen:[], diplomas:{}, rec:[], recNiv:0,
    tijd:0, week:{}, dag:{}, aantal:0, goed:0, badges:[], th:'', ver:VER };
}
let S = null;

function laad(){
  const lees=k=>{ const r=localStorage.getItem(k); if(!r) return null; const o=JSON.parse(r); if(!o.ver) o.ver=1; return Object.assign(nieuweStaat(),o) };
  try{ S=lees(KEY) }catch(e){ S=null }
  if(!S){ try{ S=lees(KEY+'-reserve') }catch(e){} }
  if(S&&(S.ver||1)<VER){ try{ localStorage.setItem(KEY+'-v1-kopie',JSON.stringify(S)) }catch(e){} S=migreer(S); bewaar(false) }
  if(S&&(S.gv||0)<3){ try{ gegevenOpschonen(S); bewaar(false); localStorage.setItem(KEY+'-reserve',JSON.stringify(S)); const vk=lees(KEY+'-v1-kopie'); if(vk){ gegevenDiep(vk,0); localStorage.setItem(KEY+'-v1-kopie',JSON.stringify(vk)) } }catch(e){} }   // getypte tekst volgens de witte lijst van 24-12 (privacy), ook de reservekopieën
  nivBegrens(S);
}
function bewaar(sync=true){
  if(!S) return; nivBegrens(S); S.upd=Date.now();
  try{ const oud=localStorage.getItem(KEY); if(oud) localStorage.setItem(KEY+'-reserve',oud); localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){}
  if(sync) planSync();
}

// ---------- samenvoegen (zelfde regels als server/Code.gs) ----------
const MAX_VELDEN = new Set(['tijd','aantal','goed','max']);
function merge(a,b,pad=''){
  if(a===undefined||a===null) return b; if(b===undefined||b===null) return a;
  if(Array.isArray(a)&&Array.isArray(b)){
    const ab=a.concat(b);
    if(ab.length&&ab.every(x=>x&&typeof x==='object'&&x.eid)){ const s=new Set(),u=[]; ab.forEach(x=>{if(!s.has(x.eid)){s.add(x.eid);u.push(x)}}); return u.sort((x,y)=>(x.tijd||0)-(y.tijd||0)) }
    if(ab.length&&ab.every(x=>typeof x==='string')){ const u=a.slice(); b.forEach(x=>{if(!u.includes(x))u.push(x)}); return u }
    return b;
  }
  if(typeof a==='object'&&typeof b==='object'){
    if('u' in a||'u' in b) return (a.u||0)>(b.u||0)?a:b;
    const o={}; for(const k of Object.keys(a).concat(Object.keys(b))) if(!(k in o)) o[k]=merge(a[k],b[k],pad+'.'+k); return o;
  }
  if(typeof a==='number'&&typeof b==='number'){ const v=pad.split('.').pop(); if(MAX_VELDEN.has(v)||pad.startsWith('.week.')||pad.startsWith('.dag.')||pad.startsWith('.tpa.')) return Math.max(a,b) }
  return b;
}
function mergeStaat(p,q){ const [o,n]=(p.upd||0)<=(q.upd||0)?[p,q]:[q,p]; const m=merge(o,n); m.upd=Math.max(o.upd||0,n.upd||0); return m }

// ---------- events (fouten, toetsen) voor de Sheet ----------
function outbox(){ try{ return JSON.parse(localStorage.getItem(OUTBOX)||'[]') }catch(e){ return [] } }
function zetOutbox(l){ try{ localStorage.setItem(OUTBOX,JSON.stringify(l.slice(-800))) }catch(e){} }
function event(ev){ if(!S||demoModus||S.demo) return; ev.eid=ev.eid||eid(); ev.tijd=ev.tijd||Date.now(); const l=outbox(); l.push(ev); zetOutbox(l); planSync(4000,ev.t==='toets') }

// ---------- server ----------
const serverModus = ()=>!!DATA_ENDPOINT_URL||!!(S&&S.srv);   // S.srv: thuis met ouderaccount (gezin.js)
let syncStatus='lokaal', syncTimer=null, bezig=false, syncTijd=0, syncFout='', demoModus=DEV, syncPoging=0, syncMislukt=0, serverVersie=0;
// De app vraagt om deze versie van server/Code.gs. Is de server ouder, dan ziet de docent een melding in het docentenscherm.
const SERVER_MIN = 3;
// welke server: docentacties altijd naar de eigen server, leerlingacties naar die van het ouderaccount als dat gekoppeld is
function serverUrl(data){ if(data&&data.docentcode!==undefined) return DATA_ENDPOINT_URL; return (S&&S.srv)||DATA_ENDPOINT_URL }
async function api(actie,data,url){
  let r; try{ r=await fetch(url||serverUrl(data),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({actie},data))}) }
  catch(e){ throw new Error('Geen verbinding met de server ('+(e.message||e)+')') }
  const t=await r.text(); let j;
  try{ j=JSON.parse(t) }catch(e){ throw new Error('De server gaf geen geldig antwoord (HTTP '+r.status+'). Controleer de implementatie van Code.gs: '+t.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,140)) }
  serverVersie=j.sv||1; if(!j.ok){ const f=new Error(j.fout||'Serverfout'); f.status=r.status; throw f }
  // docentenscherm: gegevens die (deels) door leerlingen zijn ingevuld, kunnen nooit HTML of script worden
  return data&&data.docentcode!==undefined?ontsmet(j):j;
}
// Opslaan naar de server: hooguit eens per 45 seconden tijdens het oefenen (een hele klas tegelijk blijft zo binnen wat de
// server aankan), direct bij een toets, aan het eind van een ronde, als de app naar de achtergrond gaat of weer online komt.
// Een kleine willekeurige wachttijd voorkomt dat 30 iPads op exact hetzelfde moment versturen.
const SYNC_MIN_MS = 45000;
const SYNC_KEY = KEY+'-sync';
let syncGepland=0, syncNietVoor=0;
let syncNaSamen=false;
function planSync(ms=4000,dringend=false){
  if(!serverModus()||!S||!S.id||demoModus||S.demo) return;
  const nu=Date.now(); let wacht=ms; if(!dringend) wacht=Math.max(ms,SYNC_MIN_MS-(nu-syncPoging));
  wacht=Math.max(wacht,syncNietVoor-nu)+Math.floor(Math.random()*(dringend?800:3000));   // na een fout: eerst even wachten
  if(syncTimer&&syncGepland>nu&&syncGepland<=nu+wacht) return;                           // er staat al een eerdere opslag gepland
  clearTimeout(syncTimer); syncGepland=nu+wacht; syncTimer=setTimeout(()=>{ syncTimer=null; sync() },wacht);
}
function laatstVerstuurd(){ try{ return +localStorage.getItem(SYNC_KEY)||0 }catch(e){ return 0 } }
async function sync(){
  if(!serverModus()||!S||!S.id||bezig||demoModus||S.demo) return;
  if(typeof navigator!=='undefined'&&navigator.onLine===false){ syncStatus='offline'; toonSync(); return }
  bezig=true; syncStatus='bezig'; syncPoging=Date.now(); toonSync();
  const alle=outbox(), evs=alle.slice(0,300); evs.forEach(e=>{ e.n=(e.n||0)+1 }); zetOutbox(alle);   // n > 1: al eens verstuurd
  const upd=S.upd, metStaat=upd!==laatstVerstuurd();
  try{
    // gezin: naam en groep beheert de ouder in het portaal; de stand van het abonnement hoort niet in de staat
    // school: de voornaam die de leerling zelf koos blijft op dit apparaat (de server kent alleen het nummer)
    const uit=()=>nivUit(S.gezin?Object.assign({},S,{naam:'',toegang:undefined}):S.school?Object.assign({},S,{naam:'',eigenNaam:undefined}):S);
    let j=await api('sync2',Object.assign({id:S.id,code:S.code,events:evs},metStaat?{staat:uit()}:{},typeof opnDossierVak==='function'&&opnDossierVak()?{vak:opnDossierVak()}:{}));
    if(j.vraagStaat) j=await api('sync2',{id:S.id,code:S.code,staat:uit(),events:[]});
    if(j.staat){ const bew={code:S.code,naam:S.naam,srv:S.srv,gezin:S.gezin,toegang:S.toegang}, sch=S.school?{naam:S.naam,eigenNaam:S.eigenNaam,school:S.school,srv:S.srv,klasinst:S.klasinst}:null; S=gegevenOpschonen(mergeStaat(S,migreer(j.staat))); S.code=bew.code; if(bew.gezin) Object.assign(S,bew); if(sch) Object.assign(S,sch); nivBegrens(S) }
    if(j.toegang&&typeof gezinStand==='function') gezinStand(j.toegang);
    const nietBewaard=j.toegang&&j.toegang.ok===false;   // gezin zonder lopend abonnement: de server bewaarde niets
    if(j.klasinst) S.klasinst=j.klasinst;
    // na samenvoegen met de server: meteen nog één keer sturen, zodat de klassamenvatting de samengevoegde stand heeft
    if(j.staat&&S.pilot&&!syncNaSamen){ syncNaSamen=true; setTimeout(()=>planSync(1000,true),0) } else if(!j.staat) syncNaSamen=false;
    const klaar=new Set(j.verwerkt||[]); zetOutbox(outbox().filter(e=>!klaar.has(e.eid)));
    // onthouden welke versie van de staat de server heeft; dan hoeft die de volgende keer niet opnieuw mee
    try{ localStorage.setItem(KEY,JSON.stringify(S)); if(!j.staat&&!nietBewaard&&S.upd===upd) localStorage.setItem(SYNC_KEY,String(upd)) }catch(e){}
    syncStatus='ok'; syncTijd=Date.now(); syncFout=''; syncMislukt=0; syncNietVoor=0;
    if(evs.length>=300&&outbox().length) setTimeout(()=>planSync(2000,true),0);   // er staat nog meer klaar
  }catch(e){
    if(e.status===401&&S&&S.gezin&&typeof gezinOntkoppeld==='function'){ bezig=false; gezinOntkoppeld(); toonSync(); return }
    syncStatus=navigator.onLine===false?'offline':'fout'; syncFout=String(e.message||e); syncMislukt++;
    const terug=Math.min(300000,30000*Math.pow(2,Math.min(4,syncMislukt-1)));   // 30 s, 1, 2, 4, 5 minuten
    syncNietVoor=Date.now()+terug; setTimeout(()=>planSync(terug,true),0);
  }
  bezig=false; toonSync();
}
function toonSync(){ const el=$('#syncStatus'); if(el) el.innerHTML=syncLabel() }
// oudste antwoord dat nog niet verstuurd is (voor de waarschuwing na een dag)
function oudsteNietVerstuurd(){ const l=outbox(); return l.length?Math.min(...l.map(e=>e.tijd||Date.now())):0 }
function syncLabel(){
  if(!serverModus()) return '<span class="sync">Testmodus: alleen op dit apparaat</span>';
  const n=outbox().length, oud=oudsteNietVerstuurd(), dag=oud&&Date.now()-oud>864e5;
  if(dag) return `<span class="sync fout" title="Maak verbinding met internet zodat je docent je werk ziet.">⚠ Werk sinds ${datumKort(oud)} nog niet verstuurd</span>`;
  if(syncStatus==='offline'||(typeof navigator!=='undefined'&&navigator.onLine===false)) return `<span class="sync offline" title="Alles wordt op deze iPad bewaard en verstuurd zodra er weer internet is.">Offline · je werk is veilig${n?` (${n} wacht)`:''}</span>`;
  if(syncStatus==='ok') return `<span class="sync ok">✓ Opgeslagen ${new Date(syncTijd).toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'})}</span>`;
  if(syncStatus==='fout') return `<span class="sync fout" title="${esc(syncFout)}">Niet verstuurd, probeert het straks opnieuw</span>`;
  if(syncStatus==='bezig') return '<span class="sync">Opslaan…</span>';
  return '<span class="sync">Op dit apparaat opgeslagen</span>';
}
window.addEventListener('offline',()=>{ syncStatus='offline'; toonSync(); try{ melding('Je bent offline. Je kunt gewoon doorwerken: alles wordt bewaard en later verstuurd.',5000) }catch(e){} });
window.addEventListener('online',()=>{ syncStatus='lokaal'; syncNietVoor=0; toonSync(); planSync(500,true) });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden'&&S&&S.id){ bewaar(false); clearTimeout(syncTimer); sync() } });

// ---------- oefentijd ----------
// Oefentijd per apparaat per dag (23-12-2026). S.dag neemt bij samenvoegen het hoogste getal van twee apparaten; hier
// telt elk apparaat zijn eigen seconden, zodat school + thuis op dezelfde dag samen optellen (server en ouderportaal).
// Het apparaatnummer is willekeurig en blijft op dit apparaat; het zegt niets over wie er oefent.
function apparaatNr(){ try{ let a=localStorage.getItem('opn-apparaat'); if(!a){ a=Math.random().toString(36).slice(2,10); localStorage.setItem('opn-apparaat',a) } return a }catch(e){ return 'x' } }
function tijdPerApparaat(d,sec){
  S.tpa=S.tpa||{}; const a=apparaatNr(), t=S.tpa[a]=S.tpa[a]||{}; t[d]=(t[d]||0)+sec;
  // niet langer bewaren dan 62 dagen (afspraak privacy 23-12-2026): oudere datums en lege apparaten gaan eruit
  const g=new Date(); g.setDate(g.getDate()-62); const grens=g.getFullYear()+'-'+String(g.getMonth()+1).padStart(2,'0')+'-'+String(g.getDate()).padStart(2,'0');
  for(const [x,m] of Object.entries(S.tpa)){ for(const k of Object.keys(m||{})) if(k<grens) delete m[k]; if(!m||!Object.keys(m).length) delete S.tpa[x] }
  if(!S.tpa[a]) S.tpa[a]=t;
  const as=Object.keys(S.tpa); if(as.length>8) as.sort((x,y)=>Math.max(0,...Object.keys(S.tpa[x]).map(Date.parse))-Math.max(0,...Object.keys(S.tpa[y]).map(Date.parse))).slice(0,as.length-8).forEach(k=>delete S.tpa[k]);
}
// Oefenseconden op één dag ('JJJJ-MM-DD'): de som over de apparaten, of S.dag als dat meer is (staat van vóór 23-12-2026).
function tijdOpDag(d){ let som=0; for(const t of Object.values((S&&S.tpa)||{})) som+=(t&&t[d])||0; return Math.max(som,((S&&S.dag)||{})[d]||0) }
// Oefenseconden van dag van t/m dag tot (beide 'JJJJ-MM-DD', tot telt mee). Voor het docentdashboard en het ouderdeel.
function secTussen(van,tot){
  const dagen=new Set(Object.keys((S&&S.dag)||{})); for(const t of Object.values((S&&S.tpa)||{})) Object.keys(t||{}).forEach(d=>dagen.add(d));
  let s=0; for(const d of dagen) if(d>=van&&d<=tot) s+=tijdOpDag(d); return s;
}
let laatsteTik=Date.now(), oefenActief=false;
['pointerdown','keydown'].forEach(e=>document.addEventListener(e,()=>{laatsteTik=Date.now()},{passive:true}));
setInterval(()=>{
  if(!S||!S.id||!oefenActief||document.visibilityState!=='visible'||Date.now()-laatsteTik>IDLE_MS) return;
  S.tijd=(S.tijd||0)+15; const w=weekId(); S.week[w]=(S.week[w]||0)+15; const d=vandaag(); S.dag[d]=(S.dag[d]||0)+15; tijdPerApparaat(d,15);
  if(S.tijd%120===0) bewaar(); else { try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} }
},15000);

// ---------- Getallen in woorden (eigenaar 25-12) ----------
// Bij een getalvraag telt "vijf", "de vijf" of "five" net zo goed als 5 (tot ver boven de 100), ook met dezelfde eenheid
// erachter ("vijf jaar" = "5 jaar"). Niet andersom: is het goede antwoord een woord (Engels five), dan telt 5 niet. Niet bij ld.streng en niet als de vraag om het getal in letters vraagt.
const GW_NL={nul:0,een:1,'één':1,twee:2,drie:3,vier:4,vijf:5,zes:6,zeven:7,acht:8,negen:9,tien:10,elf:11,twaalf:12,dertien:13,veertien:14,vijftien:15,zestien:16,zeventien:17,achttien:18,negentien:19};
const GW_NL10={twintig:20,dertig:30,veertig:40,vijftig:50,zestig:60,zeventig:70,tachtig:80,negentig:90};
const GW_EN={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
function getalNl(s){ if(s==='') return 0;
  let m=/^(.*?)duizend(.*)$/.exec(s); if(m){ const a=m[1]===''?1:getalNl(m[1]), b=getalNl(m[2]); return a==null||b==null||a<1?null:a*1000+b }
  m=/^(.*?)honderd(.*)$/.exec(s); if(m){ const a=m[1]===''?1:getalNl(m[1]), b=getalNl(m[2]); return a==null||b==null||a<1||a>9?null:a*100+b }
  if(s in GW_NL) return GW_NL[s]; if(s in GW_NL10) return GW_NL10[s];
  m=/^(een|één|twee|drie|vier|vijf|zes|zeven|acht|negen)(?:en|ën)(twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig)$/.exec(s);
  return m?GW_NL[m[1]]+GW_NL10[m[2]]:null }
function getalEn(w){ let tot=0, nu=0, ok=false;
  for(const x of w){ if(x==='and') continue; if(x==='a'&&!ok){ nu=1; ok=true; continue }
    if(x in GW_EN){ nu+=GW_EN[x]; ok=true } else if(x==='hundred'&&ok){ nu*=100 } else if(x==='thousand'&&ok){ tot+=nu*1000; nu=0 } else return null }
  return ok?tot+nu:null }
// de waarde van een getal in woorden (Nederlands of Engels), of null
function getalUitWoord(t){ const s=String(t||'').toLowerCase().normalize('NFC').replace(/[‐-]/g,'-').trim(); if(!s||/\d/.test(s)) return null;
  const nl=getalNl(s.replace(/[\s-]+/g,'')); if(nl!=null) return nl;
  return getalEn(s.split(/[\s-]+/).filter(Boolean)) }
const GETAL_IN_LETTERS=/\b(?:in letters|in woorden|in words|voluit|uitschrijven|uit in letters|spell|spelling|schrijf je het getal|hoe schrijf je|in cijfers|in digits)\b/i;
function getalGelijk(x,goed,ld,vraag){ if(ld&&ld.streng||GETAL_IN_LETTERS.test(String(vraag||'').replace(/<[^>]+>/g,' '))) return false;
  const kaal=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').toLowerCase().replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'').replace(/^(?:de|het|the)\s+/,'');
  const delen=t=>{ const w=kaal(t).split(' ');   // [waarde, rest]: het langste begin dat een getal is (5, 5,5 of vijf / twenty one)
    for(let k=w.length;k>=1;k--){ const kop=w.slice(0,k).join(' '), rest=w.slice(k).join(' ');
      if(/^-?\d+(?:[.,]\d+)?$/.test(kop)) return [Number(kop.replace(',','.')),rest];
      const n=getalUitWoord(kop); if(n!=null) return [n,rest] } return null };
  const a=delen(x); if(!a) return false;
  return [].concat(goed).some(g=>{ const b=delen(g); return !!b&&b[0]===a[0]&&b[1]===a[1]&&!/\d/.test(kaal(x).split(' ')[0])&&/\d/.test(kaal(g).split(' ')[0]) }) }   // alleen: goed antwoord is een getal, ingetypt in woorden
// ---------- Kringloop (eigenaar 25-12) ----------
// volgorde met kring:true (waterkringloop, levenscyclus) zonder begin in de vraag: elke draaiing van de goede volgorde telt
const kringRotaties = n => Array.from({length:n},(_,k)=>Array.from({length:n},(_,i)=>(i+k)%n));

// ---------- Bedragen en eenheden bij rekenopgaven (keuring 16, 25-12) ----------
// Een rekenopgave (v.goed is een getal, v.een zijn de eenheden waar de vraag naar vraagt) telt goed op de waarde: 954, €954, € 954,-, 954,00,
// 1.089, 1 089, 954 euro en "negenhonderdvierenvijftig euro". Een andere eenheid dan gevraagd (dollar bij euro) telt niet. NaN = geen getal.
const EENHEID_OOK={euro:['€','eur','euros',"euro's"],dollar:['$','usd','dollars'],procent:['%','procenten'],producten:['product'],stuks:['stuk'],kaartjes:['kaartje']};
function getalInvoer(x,een=[]){
  const mag=een.flatMap(e=>[e].concat(EENHEID_OOK[e]||[])).sort((a,b)=>b.length-a.length);
  let t=String(x==null?'':x).toLowerCase().normalize('NFC').replace(/[’‘`´]/g,"'").replace(/[−–—]/g,'-').replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'').trim();
  const voor=mag.find(e=>t.startsWith(e)&&/^\s*-?\d/.test(t.slice(e.length))); if(voor) t=t.slice(voor.length).trim();
  else { const na=mag.find(e=>t.endsWith(e)&&/(?:[\d,-]\s*|\s)$/.test(t.slice(0,-e.length))); if(na) t=t.slice(0,-na.length).trim() }
  t=t.replace(/(\d),-{1,2}$/,'$1');
  if(/^-?[1-9]\d{0,2}(?:([. ])\d{3})(?:\1\d{3})*(?:,\d+)?$/.test(t)) t=t.replace(/[. ]/g,'');
  if(/^-?\d+(?:[.,]\d+)?$/.test(t)) return Number(t.replace(',','.'));
  const w=getalUitWoord(t); return w==null?NaN:w }

/* Socialemediaknoppen Op Niveau: in de voettekst van elke site en app, in deze vaste volgorde.
   DIT IS DE ENIGE PLEK MET DE PROFIELLINKS. Dit bestand is in elke Op Niveau-repo precies hetzelfde:
   pas je een link aan, kopieer het bestand dan naar alle repo's (zie de README van op-niveau.nl).
   - TikTok: de gebruikersnaam kan pas na 31-12-2026 worden gewijzigd; pas daarna de link hieronder aan.
   - LinkedIn: bedrijfspagina Op Niveau.
   - YouTube: kanaal Op Niveau (@opniveau). LEEG = GEEN KNOP. Pas invullen (https://www.youtube.com/@opniveau) als het kanaal
     openbare filmpjes heeft en de eigenaar akkoord gaf; zie YOUTUBE.md. Alleen een gewone link, nooit een ingebed filmpje (cookies).
   Iconen: Simple Icons (CC0). Ze nemen de tekstkleur over (currentColor), dus de rustige kleur van de voettekst.
   - Winkels: adressen van de Op Niveau-app in de App Store en Google Play (OP_NIVEAU_WINKELS hieronder).
     LEEG = GEEN KNOPPEN. Vul een adres pas in als de app in Nederland echt te downloaden is. */
var OP_NIVEAU_SOCIAAL = [
  { naam: 'Instagram', url: 'https://www.instagram.com/op_niveau.nl/',
    pad: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077' },
  { naam: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597145458784',
    pad: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z' },
  { naam: 'TikTok', url: 'https://www.tiktok.com/@taalenrekenenopniveau',
    pad: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' },
  { naam: 'LinkedIn', url: 'https://www.linkedin.com/company/op-niveau/',
    pad: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  { naam: 'YouTube', url: 'https://www.youtube.com/@opniveau',
    pad: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' }
];

var OP_NIVEAU_WINKELS = {
  ios: '',       // https://apps.apple.com/nl/app/id6844096679 (in de EU zichtbaar na de controle van de handelaarsgegevens door Apple)
  android: ''    // https://play.google.com/store/apps/details?id=nl.opniveau.app (na goedkeuring door Google)
};

/* De knoppen als HTML, met de winkelknoppen erachter (als die er zijn). Elke link opent in een nieuw tabblad; de naam staat in aria-label en title. */
function sociaalKnoppen() {
  var a = OP_NIVEAU_SOCIAAL.filter(function (s) { return s.url; }).map(function (s) {
    return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="Op Niveau op ' + s.naam + ' (opent in een nieuw tabblad)" title="' + s.naam + '">' +
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + s.pad + '"/></svg></a>';
  }).join('');
  return (a ? '<nav class="on-sociaal" aria-label="Op Niveau op sociale media">' + a + '</nav>' : '') + winkelKnoppen();
}

/* Kleine rij socials bovenin de banner (element met data-sociaal-kop). Niet in de app zelf. */
function sociaalKop() {
  var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  if (/OpNiveauApp/.test(ua)) return '';
  return OP_NIVEAU_SOCIAAL.filter(function (s) { return s.url; }).map(function (s) {
    return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" aria-label="Op Niveau op ' + s.naam + ' (opent in een nieuw tabblad)" title="' + s.naam + '">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + s.pad + '"/></svg></a>';
  }).join('');
}

/* Winkelknoppen (App Store, Google Play). Leeg als er nog geen adres is, of als we al in de app zitten
   (de winkels staan in de app geen verwijzing naar een winkel of de site toe). Op een Apple-apparaat de App Store eerst. */
function winkelKnoppen() {
  var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  if (/OpNiveauApp/.test(ua)) return '';
  var w = typeof OP_NIVEAU_WINKELS === 'object' ? OP_NIVEAU_WINKELS : {};
  var k = [];
  if (w.ios) k.push('<a class="on-winkel" href="' + w.ios + '" target="_blank" rel="noopener" aria-label="Download Op Niveau in de App Store (opent in een nieuw tabblad)"><small>Download in de</small><b>App Store</b></a>');
  if (w.android) k.push('<a class="on-winkel" href="' + w.android + '" target="_blank" rel="noopener" aria-label="Download Op Niveau in Google Play (opent in een nieuw tabblad)"><small>Ontdek het op</small><b>Google Play</b></a>');
  if (k.length > 1 && /Android/.test(ua)) k.reverse();
  return k.length ? '<span class="on-winkels">' + k.join('') + '</span>' : '';
}

/* Statische pagina's: zet de knoppen in elk leeg element met data-sociaal (socials, met de winkelknoppen erbij)
   en data-winkels (alleen winkelknoppen). Een blok met data-winkels-blok staat verborgen (hidden) en
   verschijnt pas als er een winkeladres is; een blok met data-zonder-winkels verdwijnt dan. */
(function () {
  if (typeof document === 'undefined') return;
  function vul() {
    var winkels = winkelKnoppen(), el = document.querySelectorAll('[data-sociaal]'), i;
    for (i = 0; i < el.length; i++) if (!el[i].firstChild) el[i].outerHTML = sociaalKnoppen();
    el = document.querySelectorAll('[data-sociaal-kop]');
    for (i = 0; i < el.length; i++) if (!el[i].firstChild) { el[i].innerHTML = sociaalKop(); el[i].classList.add('on-sociaal', 'on-sociaal-kop'); }
    el = document.querySelectorAll('[data-winkels]');
    for (i = 0; i < el.length; i++) if (!el[i].firstChild) el[i].innerHTML = winkels;
    if (!winkels) return;
    el = document.querySelectorAll('[data-winkels-blok]');
    for (i = 0; i < el.length; i++) el[i].hidden = false;
    el = document.querySelectorAll('[data-zonder-winkels]');
    for (i = 0; i < el.length; i++) el[i].hidden = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vul); else vul();
})();

// ===== Leerdoelen, opgaven maken, tonen en nakijken =====
// Een leerdoel heeft een generator gen(r) die met een seed een opgave kiest uit een vragenbank (woordenlijst,
// zinnen, teksten) of hem opbouwt met een regel (werkwoordspelling). Elke opgave, spiegelvraag en toetsvraag
// wordt daaruit gemaakt; tools/controleer.js maakt elk leerdoel honderden keren en controleert het resultaat.
//
// Velden van een leerdoel (alle optioneel behalve id, niv, dom, sub, naam, uitleg, gen, vraag):
//   opties(v)  → [[tekst, goed, feedback, denkfout]]       meerkeuze
//   antw(v)    → 'tekst'  (+ alt(v) → andere goede antwoorden, hoofd:true = hoofdletters tellen mee,
//                leesteken:true = leestekens tellen mee) open vraag; fouten(v) → [[fout antwoord, feedback, denkfout]]
//   stappen(v) → [[tekst met {?}, invulwaarde of null]]  uitgewerkt voorbeeld (fase 1) en invulstap (fase 2)
//   waarom     → {vraag, opties:[goed, fout, fout]}       checkvraag bij het uitgewerkte voorbeeld
//   sab(v)     → {intro, stappen:[zinnen], fout, juist, vraag, uitleg}   De Saboteur: zoek de foute zin en verbeter
//   volg(v)    → {vraag, delen:[in goede volgorde], ook:[[andere goede volgorde als indexen]]}
//   tik(v)     → {vraag, woorden:[...], goed:[indexen]}   tik de goede woorden in een zin
//   koppel(v,r)→ {vraag, paren:[[links, rechts]]}
//   v3(v)      → {vraag, goed, bijna, fout, kijkwijzer:[...]}   drie antwoorden vergelijken (schrijven)
//   tekst(v)   → leestekst (html) die boven de vraag staat
//   dictee(v)  → woord of zin die de app voorleest (dictee); de leerling schrijft het op
const LD = {}; const LDS = [];
function L(def){
  def.rm = false;
  if(def.niv>NIV_OPEN) return def;   // dicht niveau (core.js): het leerdoel bestaat dan niet in de app
  def.verwar = def.verwar||[];
  if(LD[def.id]) throw new Error('Dubbel leerdoel '+def.id);
  LD[def.id]=def; LDS.push(def); return def;
}
const ldsVan = (niv,dom,sub) => LDS.filter(l=>l.niv===niv&&(!dom||l.dom===dom)&&(!sub||l.sub===sub));
// in de instaptoets en de niveautoets: geen leerdoelen die alleen voor oefenen zijn (luisteren: niet elke klas heeft koptelefoons)
const toetsLds = (niv,dom) => { const l=ldsVan(niv,dom).filter(x=>!x.oefen); return l.length?l:ldsVan(niv,dom) };
const subVan = (dom,id) => (SUBDOMEINEN[dom]||[]).find(s=>s.id===id)||{id,naam:id};
const eenheidVan = () => '';
const antwTekst = (ld,v,x=ld.antw?ld.antw(v):'') => String(x);
// stap in een uitwerking: [tekst, invulwaarde]
const st = (t,x=null) => [t,x];

// welke vraagvormen kan dit leerdoel op trede 3 (zelf doen)?
function vormen(ld){
  const v=[];
  if(ld.opties){ v.push('mc'); if(!ld.antw) v.push('mc') }
  if(ld.antw) v.push('open','open');
  if(ld.sab) v.push('sab'); if(ld.volg) v.push('volgorde'); if(ld.tik) v.push('tik','tik');
  if(ld.koppel) v.push('koppel'); if(ld.v3) v.push('v3');
  return v;
}

// ---------- tekst vergelijken ----------
const NORM_QUOTES = s => String(s==null?'':s).replace(/[’‘`´]/g,"'").replace(/[“”„]/g,'"');
function normTekst(s,ld={}){
  let t=NORM_QUOTES(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  if(!ld.hoofd) t=t.toLowerCase();
  if(!ld.leesteken) t=t.replace(/[.!?;:,]+$/,'').trim();
  return t;
}
// checkronde 17-12: een open antwoord telt ook goed met of zonder lidwoord ervoor ("de Noordzee" = "Noordzee"),
// zonder trema of accent (hindoeïsme zonder trema) en met spatie in plaats van koppelteken ("wij zij denken"). Kennisvak: de inhoud telt, niet de spelling.
// ld.streng: precies zo nakijken (bijvoorbeeld als het lidwoord zelf het antwoord is).
const soepelTekst = t => t.normalize('NFD').replace(/\p{M}/gu,'').replace(/([\p{L}\p{N}])\s*-+\s*(?=\p{L})/gu,'$1 ').replace(/\s+/g,' ').trim();
const zonderLidwoord = t => t.replace(/^(?:de|het|een|'t)\s+(?=\S)/,'');   // alleen van de invoer: "de Ruyter" mag niet als "Ruyter" goed tellen
function tekstGelijk(x,goed,ld){ const a=normTekst(x,ld), soepel=!(ld&&ld.streng), alle=[].concat(goed);
  // bij een gewoon zelfstandig naamwoord ("het huishouden", "het Franse leger") mag het lidwoord ook in het antwoord wegvallen,
  // bij een naam niet ("de Ruyter", "De Gelderlander", "De Nachtwacht van Rembrandt"). Naam = een van de goede antwoorden
  // eindigt op een woord met hoofdletter (keuring 16: over álle goede antwoorden samen, zodat een alt 'de ruyter' niet telt als gewoon woord)
  const kaal=g=>NORM_QUOTES(g).replace(/<[^>]+>/g,'').trim();
  const naam=alle.some(g=>/\p{Lu}[\p{L}\p{N}'’.-]*$/u.test(kaal(g)));
  return alle.some(g=>{ const b=normTekst(g,ld); if(a===b) return true; if(!soepel||!a) return false; const sa=soepelTekst(a), sz=soepelTekst(zonderLidwoord(a)), sb=soepelTekst(b);
    return sa===sb||sz===sb||(!naam&&(sa===soepelTekst(zonderLidwoord(b))||sz===soepelTekst(zonderLidwoord(b)))) }) }
// 25-12 (eigenaar: "lampje" bij licht; voorstel en keuring 16): bij een gewoon woord tellen enkelvoud, meervoud, verkleinwoord
// en de vorm met -e als hetzelfde woord (lamp, lampen, lampje, lampjes), en mag er "je" voor of "aan" achter staan ("je lampjes aan").
// Niet bij ld.streng, niet bij vakbegrippen uit BEGRIP (daar alleen de lijst), niet bij namen en niet bij getallen.
let VORMEN_SOEPEL=true;
const BEGRIP=new Set(['beleggen']);   // vakbegrippen waar een andere vorm een ander begrip is (keuring 16, 25-12)
const isBegrip=(goed,ld)=>!!(ld&&ld.streng)||[].concat(goed).some(g=>BEGRIP.has(soepelTekst(normTekst(g,{}))));
// ---------- Nederlandse woordvormen (soepel nakijken, keuring 16 r2, 25-12) ----------
// Twee woorden zijn "hetzelfde woord" als ze allebei een vorm zijn van één grondwoord: het woord zelf, het meervoud,
// het verkleinwoord (ook meervoud) of de vorm met -e (rode, witte). De vormen worden met de echte spellingregels gemaakt,
// dus lamp/lampen/lampje/lampjes en boom/bomen/boompje tellen gelijk, maar mol/molen, kok/koken en bom/bomen niet.
const nlOnbeklemtoond = w => /[^aeiou]e[lnrm]$/.test(w) && (w.match(/[aeiouy]+/g) || []).length >= 2;   // tafel, vader, bezem, wagen
const NL_KORT_RE = /^(.*[^aeiou])?([aeiou])([bdfgklmnprst])$/;
const NL_KORT = { test: w => NL_KORT_RE.test(w) && !nlOnbeklemtoond(w), exec: w => nlOnbeklemtoond(w) ? null : w.match(NL_KORT_RE) };   // korte klinker + één medeklinker: bal, mol, kat
// meervoud met een lange klinker na een korte (vat/vaten, dag/dagen) en andere uitzonderingen
const NL_ONREGELMATIG = { dag: ['dagen'], vat: ['vaten'], glas: ['glazen'], pad: ['paden'], gat: ['gaten'], slot: ['sloten'], schip: ['schepen'], lid: ['leden'], weg: ['wegen'], bad: ['baden'], blad: ['bladen', 'bladeren'], dak: ['daken'], hof: ['hoven'], god: ['goden'], staf: ['staven'], spel: ['spelen'], verbod: ['verboden'], gebod: ['geboden'], gebed: ['gebeden'], oorlog: ['oorlogen'], kind: ['kinderen'], ei: ['eieren'], kalf: ['kalveren'], lam: ['lammeren'], rund: ['runderen'], volk: ['volken', 'volkeren'], stad: ['steden'], smid: ['smeden'], koe: ['koeien'], vlo: ['vlooien'], stoel: ['stoelen'] };
// kleuren zijn bijvoeglijke naamwoorden: alleen de vorm met -e (rode), geen meervoud of verkleinwoord (witten, blauws)
const NL_KLEUR = new Set(['rood', 'wit', 'geel', 'groen', 'blauw', 'zwart', 'oranje', 'paars', 'roze', 'grijs', 'bruin']);
const NL_LANG = /^(.*[^aeiou])?(aa|ee|oo|uu)([^aeiouyj])$/;          // lange klinker + één medeklinker: boom, maag, been
const nlZv = x => x.replace(/s$/, 'z').replace(/f$/, 'v');
function nlMeervouden(w) {
  const r = [];
  if (NL_ONREGELMATIG[w]) return NL_ONREGELMATIG[w];
  if (/heid$/.test(w)) return [w.slice(0, -4) + 'heden'];
  if (nlOnbeklemtoond(w) || /(?:je)$/.test(w)) return [w + 's'];   // tafels, vaders, bezems, lampjes
  if (/[aiouy]$/.test(w)) return [w + 's'];                                          // auto's (zonder apostrof)
  if (/e$/.test(w)) return [w + 's', w + 'n'];                                       // ziektes, ziekten, bacterie(e)n
  let m = w.match(NL_LANG); if (m) return [(m[1] || '') + m[2][0] + nlZv(m[3]) + 'en'];  // bomen, magen, benen
  m = NL_KORT.exec(w); if (m) return [w + m[3] + 'en'];                              // ballen, mollen, katten
  r.push(w + 'en'); const z = nlZv(w); if (z !== w) r.push(z + 'en');                // lampen, huizen, brieven
  return r;
}
function nlVerkleinwoorden(w) {
  const r = [];
  if (NL_KORT.test(w) && /[lnrm]$/.test(w) || /[aeiou]ng$/.test(w)) r.push((/ng$/.test(w) ? w : w + w.slice(-1)) + 'etje');   // balletje, kammetje, ringetje
  if (/m$/.test(w) && !NL_KORT.test(w)) r.push(w + 'pje', w + 'etje');                // boompje, bloempje, bloemetje (niet lampje van lam)
  if (/(?:[aeiouy]|[aeiou][lnrw]|[lnr]w|e[lnr])$/.test(w) && !NL_KORT.test(w)) r.push(w + 'tje');   // stoeltje, deurtje, tafeltje, beentje
  if (/(?:[aiouy])$/.test(w)) r.push(w + w.slice(-1) + 'tje');                        // autootje
  if (/[bcdfgkpstxz]$/.test(w)) r.push(w + 'je');                                     // lampje, hartje, lichtje
  return r.concat(r.map(x => x + 's'));
}
function nlEvorm(w) {                                                                 // rode, witte, groene
  let m = w.match(NL_LANG); if (m) return (m[1] || '') + m[2][0] + nlZv(m[3]) + 'e';
  m = NL_KORT.exec(w); if (m) return w + m[3] + 'e';
  return /[^aeiouy]$/.test(w) ? nlZv(w) + 'e' : w;
}
function nlVormen(b) { if (b.length < 3) return new Set([b]); if (NL_KLEUR.has(b)) return new Set([b, nlEvorm(b)]); return new Set([b, ...nlMeervouden(b), ...nlVerkleinwoorden(b), nlEvorm(b)]); }
function nlGrondwoorden(x) {                                                          // mogelijke grondwoorden van een vorm
  const s = new Set([x]), voeg = y => { if (y && y.length >= 3) { s.add(y); s.add(y.replace(/z$/, 's').replace(/v$/, 'f')); } };
  const kaal = x.replace(/s$/, '');
  [/etje$/, /pje$/, /tje$/, /je$/].forEach(re => { if (re.test(kaal)) { const y = kaal.replace(re, ''); voeg(y); if (/(.)\1$/.test(y)) voeg(y.slice(0, -1)); if (/(.)\1$/.test(y.slice(0, -1) + 'x')) { } } });
  if (/heden$/.test(x)) voeg(x.slice(0, -5) + 'heid');
  if (/en$/.test(x)) { const y = x.slice(0, -2); voeg(y); if (/(.)\1$/.test(y)) voeg(y.slice(0, -1)); const m = y.match(/^(.*[^aeiou])?([aeiou])([^aeiou])$/); if (m) voeg((m[1] || '') + m[2] + m[2] + m[3]); }
  if (/n$/.test(x)) voeg(x.slice(0, -1));
  if (/s$/.test(x)) voeg(x.slice(0, -1));
  if (/e$/.test(x)) { const y = x.slice(0, -1); voeg(y); if (/(.)\1$/.test(y)) voeg(y.slice(0, -1)); const m = y.match(/^(.*[^aeiou])?([aeiou])([^aeiou])$/); if (m) voeg((m[1] || '') + m[2] + m[2] + m[3]); }
  return s;
}
// getallen in woorden altijd precies (zeven is ook het meervoud van zeef)
const NL_GETAL = /^(?:nul|een|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig|honderd|duizend|miljoen|miljard|eerste|tweede|derde|vierde|vijfde|zesde|zevende|achtste|negende|tiende|helft|kwart)$/;
function nlZelfdeWoord(t, g) {
  if (t === g) return true; if (t.length < 3 || g.length < 3 || NL_GETAL.test(t) || NL_GETAL.test(g)) return false;
  for (const b of new Set([...nlGrondwoorden(t), ...nlGrondwoorden(g)])) { const v = nlVormen(b); if (v.has(t) && v.has(g)) return true; }
  return false;
}
function vormGelijk(x,goed,ld){ if(!VORMEN_SOEPEL||isBegrip(goed,ld)) return false;
  const alle=[].concat(goed), naam=alle.some(g=>/\p{Lu}[\p{L}\p{N}'’.-]*$/u.test(NORM_QUOTES(g).replace(/<[^>]+>/g,'').trim())); if(naam) return false;
  const kaal=t=>soepelTekst(zonderLidwoord(normTekst(t,Object.assign({},ld,{hoofd:false})))).replace(/'/g,''), woorden=t=>t.split(/[\s/]+/).filter(Boolean);
  const a=kaal(x); if(!a||/\d/.test(a)) return false;
  return alle.some(g=>{ const b=kaal(g); if(!b||/\d/.test(b)) return false; let wa=woorden(a); const wb=woorden(b);
    if(wa[0]==='je'&&wb[0]!=='je') wa=woorden(zonderLidwoord(wa.slice(1).join(' ')));
    if(wa.length>1&&wa[wa.length-1]==='aan'&&wb[wb.length-1]!=='aan') wa=wa.slice(0,-1);
    if(wa.join(' ')===b) return true; if(!wa.length||wa.length!==wb.length) return false;
    return wa.every((w,k)=>w===wb[k]||nlZelfdeWoord(w,wb[k])) }) }
// Economie (keuring 16, E10): open vragen gaan hier over vakbegrippen. Daar telt naast het begrip zelf alleen het meervoud
// (uitkering, uitkeringen), geen verkleinwoord of vorm met -e. Bij 'goed' en 'vraag' ook het meervoud niet: dat is een ander woord.
const GEEN_MEERVOUD=new Set(['goed','vraag']);
const begripVorm=(x,goed,ld)=>!(ld&&ld.streng)&&tekstGelijk(x,[].concat(goed).filter(g=>!GEEN_MEERVOUD.has(g)&&!isBegrip(g,ld)&&!/\d/.test(g)).flatMap(g=>{ const w=String(g).split(' '), l=w.pop(); return /^\p{Ll}{3,}$/u.test(l)?nlMeervouden(l).map(m=>w.concat(m).join(' ')):[] }),ld);
const zonderHtml = s => String(s==null?'':s).replace(/<[^>]+>/g,'');

// checkronde 17-12: een vrije verbetering (~) telt alleen goed als hij echt iets verbetert: hij deelt een inhoudswoord
// met de voorbeeldverbetering, of zet de bewering om (niet, geen, wel, nooit, soms, ander, verander...). "abc" telt dus niet.
// Vrije verbetering (~), keuring 16 ronde 6: nakijken op de goede voorbeelden (juist + alt). Goed als bij één voorbeeld:
// alle inhoudswoorden erin staan (volgorde vrij, tikfout mag bij woorden van 5+ letters), de ontkenningen van het voorbeeld erin
// staan en er geen extra ontkenning bij komt ("niet vanwege de veiligheid" is fout), en er hooguit 2 onbekende woorden bij staan.
const KORT_WOORD=/^(de|het|een|je|ik|we|wij|ze|zij|hij|is|in|op|en|of|te|om|bij|als|dat|die|dan|nu|er|al|zo|met|van|voor|naar|kan|kun|mag|wel|ook|wordt|worden|heeft|hebben|zijn|omdat|want|maar)$/u;
function vrijeVerbetering(getypt,sb){ const w=s=>soepelTekst(normTekst(s,{})).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const tw=w(getypt); if(!tw.length) return false; const fw=new Set(w(sb.fw)), ontk=x=>/^(niet|geen|nooit)$/.test(x), neg=a=>a.filter(ontk).length;
  const inhoud=x=>!KORT_WOORD.test(x)&&!ontk(x), lijkt=(x,y)=>x===y||(y.length>=5&&bijnaGoed(x,y));
  return [sb.juist].concat(sb.alt||[]).some(v=>{ const k=w(v), ki=k.filter(inhoud); if(!ki.length||neg(tw)>neg(k)||!k.filter(ontk).every(n=>tw.includes(n))) return false;
    if(!ki.every(y=>tw.some(x=>lijkt(x,y)))) return false;
    // extra woorden: uit de foute zin mag (het kind schrijft de hele zin goed); anders hooguit 2, en alleen echte woorden uit dit vak (geen "abc")
    const extra=tw.filter(x=>inhoud(x)&&!/^\d+$/.test(x)&&!fw.has(x)&&!ki.some(y=>lijkt(x,y)));
    return extra.length<=2&&extra.every(x=>VAKWOORDEN.has(x)) }) }
// alle woorden (4+ letters) uit de vakteksten; build.py vult de lijst bij het bouwen
const VAKWOORDEN=new Set("aaeafaaabaagazgf aanbieden aanbieder aanbieders aanbieding aanbiedingen aanbod aanbodlijn aanbodoverschot aandachtspunten aandeel aandeelhouders aandelen aaneind aangaf aangeboden aangemaakt aangemeld aangetikt aangevinkt aangifte aanhalingsteken aankan aankoop aankopen aanleg aanleggen aanmaning aanmaningen aanmelden aanpak aanroepen aansprakelijk aansprakelijkheid aansprakelijkheidsverzekering aanstaat aantal aantallen aantik aantikken aantonen aantoonbaar aantrekkelijk aantrekkelijker aanvoer aanvragen aanvulling aanzet aanzetten aardappels aardbeien aarde aardgas abalk abbr abcd abcde abcdef abcdefghijklmnopqrstuvwxyzaaaaaaæceeeeiiiiðnoooooøuuuuyþ abonnement abonnementen abort abortcontroller absoluut abstracte accent accenten accept accepted acceptnode accijns accijnzen account accountcode accounts acht achter achteraf achtergrond achternaam achterstanden achteruit achteruitgaan achteruitgaat achtste achttien actie actief actieprijs acties activa activeelement activeer activity adaptief adaptieve addeventlistener adres adresbalk adressen adverteert advertentie adverteren advies aeiou aeiouy aeiouyj afbetaling afbrandt afbreekt afgedrukt afgehaakt afgelopen afgesproken afgetrokken afgewisseld afgewogen afhaken afhalen afhankelijk afhankelijkheid afkomst afleider afleiders aflezen afloop aflossen aflossing afrekenen afrekent afronden afschaffen afschrijving afsluiten afspeeltempo afspelen afspraak afspraken afspreken afstand afstanden afterbegin aftrek aftrekken aftrekpost aftrekt afval afvalbakken afweegt afwegen afweging afwisseling afwisselregel afzet afziet agent aiouy akkerbouwer akkoord albert alcohol algehad algemeen algemene algevraagd align alle allebei alleen alleenprint alleenrecht allemaal alles alsapp alsnog alternatieve altijd altijdcent alvast ambtenaar amerikaan amerikanen amira amsterdam analyse analysecsv anchor ander andere anderen anderevorm anderhalf anders andershtml andersom android anker annuleren anoniem anonieme anonymous antw antwoord antwoorden antwtekst aoede aoedeapparaat aoedebalkels aoedebalkstart aoedebalkstop aoedebalktik aoedebalkzet aoedebalkzin aoedebalkzinklaar aoedelees aoedeontgrendel aoedespeel aoedestop aoedetempo aoedeurl aoedezinnen apart aplijst apostrof apparaat apparaatnr apparaatnummer apparaatsleutel apparaatstem apparaten appelmarkt appels appelsap append appendchild appinstalled appje apple application apply appreciatie apps arbeid arbeidscontract arbeidsmarkt arbeidsproductiviteit arbeidsverdeling archief area argument arguments aria armoede armoedeval armste arnaud array aside assign assortiment async atelier atob audio auto autocapitalize autocomplete autocorrect autofabrieken autolees autoleesknop autolezen automatisch automatische automatiseren automatisering autootje autorijden autoriteit autoverzekering avatar averechtse await ayoub baan baas background bacterie baden badge badges badgesbijwerken bahh bakken bakker bakkerij bakkers bakt balans balie balk balkje ballen balletje banaan bananen band banen banenbeurs bang bangladesh bank bankbiljetten banken bankkantoor banklening bankmedewerker bankpas bankrekening bankrun bankruns banner base baseline basis basisbehoefte basisbehoeften basisinkomen basisscholen basisschool basisverzekering bcdfgkpstxz bdfgklmnprst beantwoorde bedacht bedenk bedenken bedenkt bedenktijd bedoeld bedoelde bedoelt bedrag bedragen bedreigd bedrijf bedrijfskolom bedrijfspagina bedrijfstak bedrijven beeindigd beeld been beentje beforeend beforeinstallprompt begeleider begin beginletter beginnen beginscherm beginstof begint begonnen begrepen begrijpen begrijpend begrijpt begrip begripbetekent begripkern begrippen begrippenflits begrippenvraag begripskeuze begripsvraag begripvorm begripvraag begroten begroting begrotingsjaar begrotingstekort behalve behavior beheerder beheers beheersing beheerst beheerste beheert beheren behoefte behoeften beide bekeken bekend bekende bekers bekijk bekijken bekijkt belang belangen belangrijk belangrijke belangrijker belangrijkst belangrijkste belastbaar belasting belastingaangifte belastingbetaler belastingbetalers belastingdienst belastingen belastinggeld belastingschijf belastingschijven beleggen belegging beleggingen beleggingsfonds beleggingsrekening belegt belemmeringen belg belgie bellen bells belofte beloning belooft beloont belt benen bent benzine beoordeel beoordeeld beoordeling beoordelingen bepaald bepaalde bepaalt bepalen beperking beperkt beperkte bereikbaar bereiken bereikt bereken berekenen berekening berekent bericht berichtenapp beroep beroepen beroepsbevolking beschermd beschermen bescherming beschermt beschikbaar beschrijving beslist bespaart besparen bespreek bespreekt bespreken best bestaan bestaande bestaat bestand bestanden beste besteden bestedingen besteld bestellen bestelling bestelt bestestem betaal betaalbaar betaald betaalde betaalknoppen betaalrekening betaalscherm betaalt betalen betalers betaling betalingsachterstand betalingsbereidheid betalingsproblemen betalingstermijn betekenen betekenis betekenisvorm betekent beter betere beters betrouwbare between beurs beurt bevat bevolking bevolkingsgroei bevonden bevrijdingsdag bewaakt bewaar bewaard bewaarde bewaart bewaken bewaren bewegingen bewering bewerken bewijs bewijslast bewijst bewijzen bewoners bewust bezem bezems bezet bezig bezigmetvoorlezen bezit bezitten bezittingen bezoek bezoekers bezorgd bezorgen bezorgers bezorging bezuinigen bgbuur bgpool bgvraag bibliotheek bieden biedt bier bierbrouwerij bijbaan bijdrage bijdragen bijgewerkt bijhouden bijkomen bijleren bijna bijnaam bijnagoed bijstand bijv bijvoeglijke bijvoorbeeld bijwerken bijzonder biljetten bindend binnen binnenkomt binnenlands bioscoop bioscoopkaartje bits blad bladen bladeren bladgroen blank blauw blauws bleef bleven blijf blijft blijven blijvend blind blinde blob block bloemen bloementeler bloemenveiling bloemetje bloempje blok blokkeer blokken blokkeren bodemprijs body boek boeken boekhouding boekt boer boeren boete boetes boing bolletje bomen bonden bonus boodschap boodschappen boodschappenlijst boog bool boolean boom boompje bord borden border bordercolor bordopgave bordspel borduit bordvoet bosbouw boswachter boten boter botsing botst botste bottom bouw bouwbedrijven bouwen bouwt bouwvakker bouwvakkers boven bovenaan bovenbouw bovenin bovenop bovenste bram brand brandschade brandstof break brede breed breekt breken brengen brengt brief briefje brieven britse broden broek broeken broers broertje brommertheorie bron bronnen brons brood broodfabriek broodjes broodjeszaak browser brug brugklas bruikbare bruin bruto brutoloon brutowinst bubbles budget budgetlijn buffer buigt build buiten buitenland buitenlands buitenlandse buitensluiten buitenstaander bureaustoel buren burger burgers burgerschap burgerschapopniveau busrit button buur buurgetal buurgevraagd buurjongen buurman buurt buurtfeest cacao cache caches cadeau cadeaubon calc camera campagne camping cancel cancelanimationframe canon captions capture case casten catch categorie cateraar ceil cellos cent center centimeter centrale centrum cesuur characters charat charcodeat charset chartaal chauffeur check checkbox checked checken checklist checkniveauomlaag checkronde checkvastgelopen checkvraag childlist china chip chips chirp chlorofyl chocola chrome chromebook cijfer cijfers circle circulaire cirkel claim claire clamp class classlist classname claude clearinterval cleartimeout click clipboard clonenode close closest code codes codevelden colette collectief collectieve collega color colspan column combinaties combineer commerciele company comparatief compleet complementair complementaire computer computers computerstem concat concentrische conceptkerndoelen concert concrete concurren concurrent concurrenten concurrentie concurreren confirm conjuncturele conjunctuur conservatief consolas console const consument consumenten consumentenbescherming consumentenbond consumentenorganisatie consumentensurplus consumptie contact contactformulier contactkaart contactmail contactmailto contains contant content continue contract contracten contrast contrasthtml contributie controle controleer controleert controlescripts controls cookie cookies core coulance createelement createobjectstore createobjecturl createrange createtreewalker crios crisis cros crossorigin crypto cryptokey csstext ctxlds curator currentcolor currentnode currenttime cursor curve daalt daan daar daarachter daarbij daarbinnen daarboven daarbuiten daardoor daarin daarmee daarna daarnet daarom daarop daarover daartegen daaruit daarvan daarvoor dabbea dacht dagelijkse dagen dagenteller dagentot dagrem dagsleutel dagstart daken dalen daling dank dark dashboard data database dataset datatabel date datum datumkort datums dcode decimalen decodeuricomponent decoration deed deeg deel deelde deels deelt default defaultplaybackrate deflatie degressief dekerkuil delen delete deletecontents demo demoacc democode democratie demofilm demofilmknop demofilmpje demofilmsluit demofilmtoets demomodus demostart demovideo dena denemarken denivelleren denk denken denkfout denkfouten denkt denkvormen deranged derde derivebits dertien dertig detail details deugt deur deuren deurtje deurwaarder devaan devinstap devitem devklas devklassel devlabel devmodus devniv devniveau devreset devstaat devtab devtoets devuit devvergrendel devvormen devzetaan deze dezelfde diabetes diagonaal dialog dicht dichtbij dichte dichter dichtst dictee dicteegehad dicteeknop didactiek didactieklabels diefstal dienst diensten dieren dieven digest digit digitaal digits dijk dijken dilemma ding dingen diploma diplomas direct directe direction disabled discr discriminatie display ditkan ditkunjenugesprek ditkunjenuhtml dividend dkbody dkkop dkvoet docanalyse doceffect docent docentacties docentanalyse docentcode docentdashboard docentdemo docenteffect docentendashboard docentenscherm docentextrahtml docentin docentleerling docentlogin docentlokaal docentscherm docentstem docentvernieuw dock docstem document documentelement doel doelen doelgroep doelniveau doen doet dokter dollar dollars domb domcontentloaded domein domeinen domeinpagina domeinstatus domgrid domkaart domkey domlayout doms domstatus donatie donkere donut donutgetal donuts donutsvg door doorberekend doorbetaald doordat doorgaan doorgeven doorloopt doorstroomtoets doorstuurt doortoetsen doorvoer doorwerken doos dorp dorpsplein dosis dots download downloaden draagt draaien draaiing draait dragen drank drempel drie dringend drinken drinkwater druk drukmiddel drukt dubbel dubbele duen duet duidelijk duidelijke duidelijkst duitse duitsers duitsland duiz duizend duizendtallen duration dure duren durf durven dutch duur duurder duurdere duurmin duurs duurst duurste duurt duurzaam duurzaamst duurzame duwen duwtje dwang dwingen dyslexie echt echte econiveau economen economie economiekaart economieopniveau economisch economische econoom ecuador edac eddy edge edgios eenh eenheden eenheid eenheidvan eenmalig eenmanszaak eens eentonig eenvoudige eenvoudiger eerder eerdere eerlijk eerlijke eerlijker eerst eerste eeuw effect effecten effectgrootte effectmeting efgh ehbo eieren eigen eigenaar eigenaren eigenbelang eigendom eigenlijk eigennaam eight eighteen eighty eind einddatum eindesessie eindetoets eindetoetsgewoon eindigt eindmeting eindniveau eindtermen eindtoets elastisch elastische element eleven elevenlabs elif elkaar elkaars elke ellen else emissiehandel emma encode encodeuricomponent endpoint endswith energie energiebron engels engelsopniveau engine enhanced enige enigen enkel enkele enkelvoud enter entergedrukt entries epsilon eraan erachter eraf erbij erfbelasting erfgenaam ergens erger erin ermee ernaast eromheen eronder erop erover error ertoe ertussen eruit ervan ervaren ervaring ervaringen ervoor escape eten etiketten etje euro eurolanden europa europees europese euros eurozone even evenlang evenpunt event events eventueel evenveel evenwicht evenwichtsprijs every exact examen examens examenstof examples exec expertise expliciet expliciete export exportcsv exporteert exporteffect exporteur exportjson exportleerling exports expres extended extern externe extra extractable eyebrow fabriek fabrieken fabrikant facebook factor factuur faded failliet faillissement fair false familie family fase favoriete fbdue fbicoon fbitem fbna fbnieuw fbopen feedback feedbackscherm feedbacktekst feestje feit femke fenna festival fetch fghjk fiets fietsen fietsenmaker fietsfabriek fietspad fietst fifteen fifty figcaption figure figuren figuur figuurlabel fijn files fill film filmbijnieuw filmdag filmgroep filmkaart filmkaarthtml filmkaartvullen filmkader filmknop filmlaag filmlocal filmlocalzet filmnafout filmonder filmopen filmpje filmpjes filmprobeer filmrij films filmsladen filmsluit filmtegel filmurl filmvak filmvenster filmvoorld filmzin filter finally financiele financien find findindex finn firefox firstchild firstelementchild fiscus fitantw fitbalk fitfb fitkaart fitklaar fitopties fitscherm fitscore fitsom fittijd fittik fitvolgende fitvraag five fixed flatmap flemish fles flesje flesjes flessen flex flexibel flink flits flitsleerdoelen floor focus focusable focusopscherm folder font fooi footer foreach formatieve formeel formulier forty foto fotodienst fotosynthese four fourteen fout foutanalysevraag foute fouten foutenbank foutenlijst foutenlijsthtml foutenlog foutgetallen foutloos foutnr foutonder fouttype fouttypering foutuitleghtml frac franchise franchisezaak frank frankrijk franse frictiewerkloosheid friet frij frisdrank frisdrankmerk from fromentries fruit frustratie functie functies function functions fuseren fusie fusies fxios gaan gaat garage garandeert garantie gast gaten geautomatiseerd gebed gebeden gebeurd gebeuren gebeurt gebied gebleven geblokkeerd geblokkeerde gebod geboden geboortedatum gebouw gebouwd gebruik gebruiken gebruikers gebruikersnaam gebruikmaken gebruiksgoed gebruikt gebruikte gecontroleerd gedaan gedachten gedeeld gedeelde gedraagt gedrag gedroogd geduld geef geeft geel geen geendriemc geenprint geentweeling gegaan gegenereerde gegeven gegevenafstand gegevendiep gegevenjuist gegevenkaal gegevenkeuze gegevenklein gegevenlengte gegevenlijkt gegevenoplijst gegevenopschonen gegevenplek gegevens gegevenschoon gegeventekst gegevenveilig gegroepeerd gehaald gehaalde gehad gehashte geheim geheime geheugen geheugenkaart gehouden geinstalleerd gekocht gekomen gekopieerd gekoppeld gekozen gekregen geladen geld gelden gelderlander geldig geldige geldproblemen geldschieter geldstroom geldt geleden geleend geleende geleerd gelezen gelijk gelijkende gelijker geluid geluidsbestand geluisterd geluk gelukkig gelukkiger gemaakt gemaakte gemeente gemeentehuis gemeenten gemeld gemengd gemengde gemeten gemiddeld gemiddelde gemist gemiste geneesmiddel generator generatoren generatorrangtest genest genoeg genoemd geoefend geoogst geopend geparkeerd gepensioneerde gepensioneerden gepest geplakt gepland geplande geprobeerd geproduceerd gepseudonimiseerd gerapporteerd gereedschap gericht gerichte gescheiden geschiedenis geschiedenisopniveau geschoolde geschopt geschudde geslaagd geslagen gespaard gespreide gesprek gesprekgehad gesprekhtml gespreknoteer gespreksvraag gespreksvragen gesprekthema gesprekvraag gesprekzc gestapt gestart gestegen gestippeld gestopt getal getalen getalgelijk getalinvoer getalld getallen getallenlijn getalnl getaluitwoord getalvraag getattribute getclientrects getdate getday getelementbyid getfullyear getitem getmonth getoond getoonde gettime gettimezoneoffset getutcdate getutcday getutcfullyear getvoices getypt getypte getypts gevaar gevaarlijk geval gevallen gevangen geven gevoel gevoelig gevolg gevolgen gevonden gevraagd gevraagde gevuld geweest geweigerd gewenst gewerkt gewerkte geweten gewicht gewichten gewijzigd gewist gewogen gewone gewoon gewoonte geworden gezamenlijke gezegd gezellig gezet gezien gezin gezinbeginschermuitleg gezinblok gezineerstbeginscherm gezingesloten gezinisontkoppeld gezinkoekjeweg gezinkoppel gezinnen gezinontkoppeld gezinopstart gezinstand gezinstart gezintoegang gezinurl gezond gezonde gezondheid gezondheidszorg ging gingen giraal gist glas glazen globaal globalisering globalthis goden goed goede goederen goedkeuring goedkoop goedkoopste goedkope goedkoper goedkopere goedop goeduitleg goeduitleghtml goedvindt gofilm gokkans gokknop gokte golfbeweging good google gooi gooien gooit gotdash goud graag graaien graden grafiek gram grammatica grandma grandpa grapstemmen gratis greenwashing grens grenzen grid grijs groei groeien groeikaart groeimeter groeit groeitekst groeiteksttop groeiweek groen groene groener groenste groente groep groepen groepje groepjes groepsgetal groepsgetallen groepsopdracht grond grondstof grondstoffen grondwet grondwoord grondwoorden groot groothandel groots grootste grote groter grotere group gscode gslees gsmaster gsmastercheck gsmastercode gsmasterin gsmasternorm gsmastersleutel gsmasteruit gsnarekenen gsopslag gssleutelklopt gunstig gzcode gzios gzstart gzuitleg haakjes haakt haal haalde haalsjablonen haalt haar haast hadden haken halen half halve halverwege hand handel handelaar handelaarsgegevens handelen handeling handelsoorlog handelsoorlogen handelsoverschot handelspraktijk handelsregister handelstekort handelt handig handige handschoenen hanna hard harder hardnekkige hardnekkigste hardop hartje hasattribute hash hashtag haven havens havo hbol hcode hdag head headers hebben hebt heden heeft heeftaccount heeftantwoord heeftinvulstap heeftopen heeftwoord heel heen heet heffing heffingen heffingskorting heid height held heldknoppen hele helemaal helft helpen helpt hergebruik hergebruiken herhaal herhaald herhaalinfo herhaalmoment herhaalmomenten herhaalnu herhaalplanning herhaalstap herhaalvelden herhaalvraag herhalen herhaler herhaling herhalingen herhalingsmoment herhalingsmomenten herinnering herk herkansing herkend herkennen herkent herstel herstelaccount herstelcode hersteld herverdeling heten heterogeen heterogene hetzelfde heuristiek hidden hier hierbij hiermee hierna hieronder hiervan hindoeisme hinfo hint hintladder hintmogelijk hinttekst hist history hladder hoede hoef hoeft hoek hoesje hoeveel hoeveelheid hoeven hoge hoger hogere home homogeen homogene hond hondenbelasting honderd honderden honger hongerige hoofd hoofdletter hoofdletters hoofdmenu hoofdzaken hoog hoogconjunctuur hoogst hoogste hoogstens hoogte hooguit hoor hoorbaar hoort hopen horen horloge hotel houd houdbaar houden houding houdt hour hout hoven href hsoort hstrip hteller html http https huidig huidige huis huishoudelijke huishouden huishoudens huisstijl huisstijlkleuren huisvestingskosten huisvuil huizen huizenmarkt hulp hulpfuncties hulpmiddel hulpmiddelen hulpstandtoepassen hundred huren huur huurcontract huurtoeslag huurwoningen hypercorrectie hypotheek hysterical ibaaaaabaaeaqb iconen icons icoon icoonknoppen ideaal idee ideeel ideele idle ieder iedere iedereen ieders iemand iets ijsfilm ijsje ijsjes ijsmachine ijssalon ijsverkoper ilias implementatie implementaties implementeer implementeren import important importeert importeren importheffing importkey importproduct impulsaankoop imul inboedelverzekering incasso incassokosten incidenteel incidentele incl includes inclusief indeling index indexeddb indexen indexof indicatie indicatiegrens indienen indirect indirecte inelastisch infinity inflatie influencer info informatie informatiebalie informeel informele ingebed ingedeeld ingehouden ingekochte ingelogd ingeschreven ingesteld ingetypt ingevuld ingredienten ingrijpen inhoud inhouding inhoudingen inhoudswoord inhoudswoorden inhoudt inkleuren inkomen inkomens inkomensverdeling inkomensverschillen inkomsten inkomstenbelasting inkoop inkoopprijs inkoopwaarde inkt inlevert inlezen inline inlog inlogcode inloggen inlogpagina inlogveld innen innerhtml input inputmode inputtype inruilen inschrijfcode inschrijven inscope insertadjacenthtml insertnode inset inspectie inst instagram installeer installeernu installeren installlink instap instapantwoord instapblok instapintro instapintrojong instapjong instapklaar instaplaagste instapmin instapniveau instapniveaujong instapplafond instapprofiel instappunt instaptoets instapuitslagjong instapvorm instapvraag instellingen instkaart instoreapp instructie instructiegroepjes instructiegroepjeshtml instructietafel inststappen insuline interactie interleaving intern internationale interne internet intervalladder intervallen intro introband introbegrippen introgehad introkaart introklaar intronodig introscherm introsleutel introstop introthema introvoorlezen introwoorden intussen intypen intypt invloed invoer invoerkosten invoerrecht invoerrechten invoerstap invoervak invoervakken invullen invuloefening invulsom invulstap invulvak invulwaarde inwoner inwoners inzet ipad ipados ipads iphone ipod iris isarray isbegrip isfinite isoleren istest italie item itemanalyse itemevent itemextra itemhtml items itemsleutel itemvoor iterations jaagt jaar jaarlijkse jaarverslag jacht jagen jager januari japan jaren jarenlang javascript jayden jesse jester jezelf jjjj join jong jonge jongeren jongvoorbeeld jongvorm jouw json juist juiste julia juni juridische justify kaal kaart kaartje kaartjes kaartkop kaas kaasmaker kaasmarkt kabinet kaldi kalf kalveren kamer kamers kammetje kanaal kand kans kansgoed kant kanten kantine kantoren kapot kapotte kapper kappers karin kartel kasboek kassa kassabon kassamedewerker kast katoen katten kauwgom kcheck kdcel kdcodes kdsec kdtabel keepalive keer keert kenmerk kenmerken kenmerkend kennis kennisvak kennisvraag kent keren kerkuil kern kerndoel kerndoelaanbod kerndoelen kerndoelenkaart kerngoed kernpunten kernwoord kernwoorden kerstmarkt keten kettingen keuken keuring keurmerk keus keuze keuzes keuzescherm keuzestatus keydown keys kies kiesfouttype kiesklas kiesoptie kiessab kiest kiesv kiezen kijk kijken kijkje kijkt kijkwijzer kilo kilogram kilometer kind kindcentrum kinderachtig kinderarbeid kinderbijslag kinderen kinderkleding kiosk kklas klaar klaargezet klaarstaat klaarurl klaarvoortoets klaarzetten klacht klant klanten klantenkaarten klantenkring klantenservice klantgegevens klas klasgrenzen klasinst klasinstelling klasinstellingen klasinstzet klaskiezen klasnaam klassamenvatting klasse klasselect klassen klassenactie klassenoverzicht klassikaal klasu klasvanapp klaswissel kleding kledingafval kledingmaker kledingstukken kledingwinkel klein kleine kleiner kleinere kleinste kleur kleuren kleurt klik klikken kliksignaal klikt klimaat klimaatakkoord klimaatverandering klinker klinkt klok klokje klokzien kloon kloppen klopt klopte knap knipbeurt knippen knop knopje knoppen kocht koeien koekje koelkast koen koerier koers koersverlies koffertje koffie koffiebonen koffiefilter koffiezaak koffiezaken koffiezetapparaat koken kolom kolommen komen komma komt koning koningsdag koninkrijk kookt koop koophandel koopkracht koopovereenkomst koopscherm koopt koos kopen koper kopers kopie kopieer kopieren koppel koppelcode koppelen koppelgrid koppeling koppellink koppelpaar koppelpagina koppelt koppelteken koppelvraag koptelefoon koptelefoons kort korte korter kortere korting kortingsbedrag kortingskaart kortlijst kost kosten kostenpercentage kostenpost kostprijs kostte kraam kraampje kraan kraanwater krachtigst kramen krant krap krappe krediet kreeg kregen krijg krijgen krijgt krimp krimpt kring kringloop kringlopen kringrotaties kristalsuiker kunnen kunstmatig kunt kvraag kwaliteit kwaliteitscontrole kwaliteitsmeting kwaliteitsronde kwam kwamen kwart kwartalen kwartier kwartje kwetsbaar kwijt kwijtraakt laad laadt laag laagconjunctuur laagste laarzen laat laatst laatste laatstetik laatstverstuurd label labels ladder laden lage lager lagere lammeren lamp lampen lampje lampjes land landbouw landen lang langdurige lange langer langere langs langskomen langst langste langzaam langzamer laptop lasser last lasten lastig lastige lastiger laten later laura lawaai lazy ldfout ldid ldids ldopen ldsvan leden leeftijd leeg leegmelding leegstand leegstap leende leent leer leerdoel leerdoelen leereffect leergedrag leerkracht leerlaag leerlijn leerling leerlingaccount leerlingacties leerlingdetail leerlingdossier leerlingen leerlingsterk leeropdracht leeropdrachthtml leert lees leesbaar leesbare leeslangzaam leeslijst leesniveau leesnorm leesregel leesstrategieen leest leesteken leestekens leestekst leesteksten leestempo leesvragen left lege legenda leger leges leggen legt leiden leidend leidingen leidt lekker lelijk lenen lengte lengteverschil length lening leningen leraar leren lesnaoefenhtml lessen letten letter letterhint letters leuke leuker leukers leuks levelkaart levels leven levenscyclus levenshtein leverancier leveren levert lezen license lichaam licht lichtje lidmaatschap lidwoord liefst liegen lievelingskleur liever lift liggen ligt lijken lijkt lijn lijnen lijst lijsten limonade lina lineaire linecap linejoin link linkedin linkerkant links linksboven linksonder list liter live lnrm lnrw loading local localecompare localstorage location loggen logisch logo logoknop lokaal lokale lokmiddel lokt lonen long loon loonbelasting loondienst loonkosten loonstijging loonstrook loont loop loopt looptijd loost lopen lopend lorenzcurve losgekoppeld losse lossen lost loterij lotte lozen lucht luister luisteraar luisterbalk luisteren luisterknop luistert luistervraag lukken lukt lukte luuk luxe maag maak maakitem maakitemkern maakitemletter maakitemorigineel maaknietmc maakt maakte maaktoetsitems maaktoetsvolgenswijzer maaltijd maaltijden maand maandcontrole maandelijkse maanden maandlasten maar maarten maat maatregel maatregelen maatschappelijk maatschappij machine machines macht machtsvorming macintosh made magazijn magen maglink mail mailadres mailprogramma mailto main maken maker makers makerstoegang makkelijk makkelijker makkelijkere malware manier manieren manifest margarine margin marginaal marginale marketingmix markt marktaandeel markten marktmacht marktprijs marktspel markttabel marktvorm marktvormen master masterbezig masterhash masterin match matches matchmedia mate maten materiaal materialen math maximaal maximum maximumprijs maxlength maxtouchpoints mdicht medaille medailles mede mededinging medeklinker medewerkers media mediawijsheid medicijn medicijnen meebetaalt meebetalen meedoen meegaan meegaat meegeven meel meelfabriek meeliften meelifter meeliftersgedrag meeloopbalk meenemen meer meerdere meerderheid meerkeuze meerkeuzevorm meerkeuzevraag meerkeuzevragen meervoud mees meest meestal meeste meestijgt meet meetellen meetkunde meevaller meld meldanoniem melddicht melden melding meldknop meldopen meldreden meldstuur meldt meldtekst meldvak melk melkt melkveebedrijf mening menlo mens mensen menu merge mergestaat merk merkartikel merken merkreclame merkt message meta metadata meteen meten meter methint method methode meting metingbezig metingeerst metingeffect metingen metingklaar metingstaat metpunt metstaat meubelfabriek meubelmaker meubels middag middel middelbare middelen middelgroot midden middernacht middle migreer mijn mijnen milan milieu miljard miljarden miljoen miljoenen miljoenennota miljonair milliliter millimeter mime mindagen minder mini minimum minimumprijs minirij minister minst minste minstens minute minuten minuut misbruikt misc misconceptie misconcepties misging mishandeld misleidende misleiding misleidt misloopt mislukt missen misser mist mistag mistip mkop mobiel mobiele mobile modal mode model modelhtml modellen modelpaneel modelsteun module modus moeilijk moeilijker moeilijkste moeite moest moesten moet moeten mogelijk mogelijke mogelijkheden mogen mohammed molen mollen moment momenten mondeling monopolie monopolistische monospace monteur month mooi mooiere mooist mooiste moreel morgen motivatie motor motortekst mpeg mtab multinational multinationals munt munten muntje museum mutationobserver muziek muziekschool naam naamwoord naamwoorden naar naareuro naarspiegel naartoe naast nachtblauwe nachts nachtwacht nadeel nadelen nadenken nadia nadruk nagedacht nagekeken nagoed nakijk nakijken nalopen namaken name namen namens nameting narekenen narender narenderjong narendertoets nareview naties nationalisatie natural natuur natuurbescherming natuurentechniekopniveau natuurgebied natuurlijk nauw nauwelijks navigator navraag nbsp nearest nederland nederlander nederlanders nederlands nederlandse neem neemt neer neerbuigend neerzetten negatief negatieve negen negende negenhonderdvierenvijftig negentien negentig negeren nemen nepaftelklok nergens netbeheerders netjes netto nettoloon nettowinst netwerk netwerkeffect netwerken neural news nextnode niemand niet nietbewaard nietld nietmcitem nietmcvormen niets nieuw nieuwaccount nieuwe nieuweseed nieuwestaat nieuwrecord nieuws nieuwste nine nineteen ninety nivb nivbadge nivbegrens nivdicht niveau niveaugetal niveaukop niveaus niveautoets nivelleren nivellerend nivellerende nivinfo nivkeuze nivmax nivmin nivnaam nivplafond nivs nivtekst nivuit nlevorm nlgrondwoorden nlmeervouden nlonbeklemtoond nlverkleinwoorden nlvormen nlzelfdewoord nlzv node nodefilter nodes nodevalue nodig noem noemde noemen noemt noemtaantal nominale none noodrem noodremtekst noodzakelijk nooit noopener noor noordzee noorwegen nora noreferrer norm normaal normale normalize normtekst notatie noten nudge null nullen number numeric nummer nummering nummers nuttig nuttiger ober object objectstore obligatie obligaties observe odom oefen oefenactief oefendag oefendagen oefende oefenen oefening oefenmomenten oefenprogramma oefenronde oefenseconden oefensessie oefensessies oefent oefentel oefentijd oefentoets oefentoetsen oefentoetsscherm oefenvoortgang oefenvormen oefenvraag officiele offline offsetheight offsetwidth ogen olie oliebedrijf oligopolie omdat omgedraaid omgerekend omgeving omhoog omlaag omlaagmelding omlaagnu omrekenen omscholing omschrijvingen omslagstelsel omvang omwonenden omzet omzetbelasting onaangeroerd onafhankelijk onafhankelijke onbekend onbekende onblocked once onchange onclick oncomplete onder onderaan onderbouw onderdak onderdeel onderdelen onderdelenwiel onderhandelen onderhoud onderhoudbij onderhouddue onderhouden onderin ondernemen ondernemer ondernemers ondernemingsplan onderpand onderscheiden ondertekenen ondertiteling ondertitels onderwerpen onderwijs onderwijskwaliteit onderzoek onderzoekt onduidelijk onduidelijke onend onended onerror ongelijke ongelijker ongeluk ongeoefende ongeveer oninput oniv onjuiste onkeydown online onregelmatig onroerendezaakbelasting onschadelijk onsuccess ontbinden ontbrak ontbreekt ontdek ontdekt ontgrendel ontgrendeld ontgrendelen onthoud onthoudbegin onthouden onthoudt ontk ontkenning ontkenningen ontkoppeld ontkoppelen ontmaskerd ontmoeten ontouchstart ontslaan ontslag ontslagen ontsmet ontstaan ontstaat ontvangen ontvangers ontvangt ontwerp ontwikkelaar ontwikkelaarscode ontwikkelaarsinlog ontwikkelaarsmodus ontwikkelaarsprofiel ontwikkelen ontwikkelingsland onupgradeneeded onverstandig onverwachte onvoorzichtiger onze onzeker onzichtbare ooghoogte oogst ooit ookgoed oordeel oorlog oorlogen oortjes oorzaak oorzaken opacity opbouw opbouwt opbrengst opbrengsten opdr opdracht opdrachtbijwerken opdrachtdocenthtml opdrachten opdrachtform opdrachtkaart opdrachtleerdoelen opdrachtnu opdrachtopslaan opdrachtsleutel opdrachtvoortgang opdrachtzin opeens open openbare openen openklikken openstaande opent openzet openzetten opgave opgaven opgaveoverslaan opgavesjabloon opgavesoorten opgavetekst opgebouwd opgeeft opgegeven opgelost opgeloste opgelostop opgenomen opgeslagen opgeteld opgeven opgezegd ophaalt ophalen opios opkomt opleiding opleveren oplevert oplichter oplichting oplossing opmaak opmenu opnalle opname opnapp opndossiervak opneemt opnemen opnieuw opniveau opniveauapp opnk opnknop opnlinkwacht opnlinkweg opnmenuhtml opnmenuvul opnnakoppelen opnslim opnslimbalk opnslimdeel opnslimtot opnslimvolgend opnstarturl opntest opntestdicht opntestkop opntestkoppel opntestlees opntestsleutel opnteststap opntestterug opntestuitslag opnvak opnweerinbeeld opnzowerkthet oppassen oproepkracht opruimen opruimer opschrijven opslaan opslag opslagnaam opstalverzekering opstart optellen optgroup optie opties option optioneel opts opvallen opvallends opvoeden opweg opzeggen opzegknop opzegtermijn opzij opzijzetten opzoeken oranje orde ordenen organ organisatie organisatievormen origin otot oude ouder ouderabonnement ouderaccount ouderdata ouderdeel ouderdom oudere ouderen ouderkopieer ouderlijst ouderomgeving ouderoverzicht ouderplatform ouderportaal ouders oudertekst oudste oudstenietverstuurd outbox outcome outerhtml oven over overal overblijft overblijven overbodige overboeking overdracht overdrachtsinkomen overeenkomst overgebleven overgenomen overgeslagen overheid overhoudt overig overige overleg overmaken overname overnames overschot overslaan overstappen overtreding overval overweegt overwerk overwerken overzicht overzichten paar paars pacht padding paden padstart padterug pageshow pagina paginakop paginakoppen pakje pakjes pakken pakt papier param paren parentelement parfum parken parkeren parse parsegetal parseint partij partner paspoort paspoorten passen passend passive password past pasta patent path pathname pattern patterns pause pauze pauzescherm pbkdf pctcel pech pensioen pensioenen percentage percentages perdom perdomein peren perfect perid periode perld perll perniv perref personeel personeelslijst personen persoon persoonlijk persoonlijke persoonlijks persoonsgegevens petten pgdnappzbdlukhtjpkhk pgoed pick pictographic pijlen pijltje pilot piloteind pilotmeting pilotmetingnodig pilots pilotscherm pilotwelkom pincode pinnen pinpas pipe pitch pizza pizzabezorger pizzadozen pizzeria plaatje plaatjes plaats plaatsing plaatsingsniveau place placeholder plafond plain plak plakken plakt plan plande planeconomie plank plannen planning planningkaart plansync plant planten plantje plastic platform platforms play playbackrate playsinline plein plek plezier plicht plichten plus poging pogingen pointer pointerdown pointerevents polen polis polite politie politieagent politiek politieke pols pool poolse popstate populair populaire populairst populariteit portaal portemonnee positief position post posten poster posters praat praatje praten precies preload premie premies premium prepend presentatie preservespitch pressed pretpark preventdefault preventscroll prijs prijsafspraak prijsafspraken prijsdiscriminatie prijselastisch prijselastische prijsinelastisch prijsinelastische prijskaartje prijspeil prijsstijging prijsvergelijking prijsverhoging prijsverschil prijzen prijzenoorlog prikkel prikkelgevoelig prikkels primair primaire prinsjesdag print printen printer prioriteit prioriteiten privacy privacybescherming privacyregels privatisering prive privegeld privevenster probeer probeert proberen probleem problematische procent procenten procentpunt produceert producent produceren product productcontrole producten productie productieketen productiemiddel productiviteit proefjes proefleerling proefles proeftijd prof profiel profiellinks profile profiteert profiteren programma progressbar progressief progressiemeter progressieve project projectinstellingen promise promotie prompt protectionisme prullenbak punt punten puntenregen puntje puntjes push pushstate puur qbody qknoppen qkop quartair quartaire queryselector queryselectorall quitte quiz quizhtml quizscherm quot quota quotes quotum quotums raadt raakt race raden radio radius raken rand random rang rapport rapportage rapporten rapportje rate rationeel rationele ravi reactie readme readwrite readystate reageert reageren recent recente recentpool recessie recht rechten rechter rechterkol rechts rechtsboven rechtsonder rechtspersoon rechtsvorm rechtsvormen reclame reclamefilm reclames reclamezuil recniv record rect recyclen redelijk reden redenen redmiddel reduce reed reeks reeksen reele referentieniveau referrer refniv regel regelen regeling regelingen regelkaart regelkaartknop regels regelt regelversie regen regenlaarzen regering regeringen regexp regio register reis reisbureau reistijd reisverzekering reizen reizigers reject reken rekende rekenen rekenend rekenenopniveau rekenfout rekening rekeningen rekeningnummer rekenmachine rekenmiddel rekenopgave rekenopgaven rekenstap rekent rekentrainer rekenvragen relatief reload rembrandt remove removeattribute removeeventlistener removeitem remt rendement render rendert rendertgoed rente rentebeleid rentelasten rentes reparatie reparaties repareert repareren repetition replace replacestate replacewith repo reputatieschade requestanimationframe reserve reservekopieen reserveren resolve response rest restafval restaurant restaurantbezoek restaurants restbedrag resterende restwaarde result resultaat resultaten resultatenrekening retouren return reversal reverse rgba richt richten richtingen richtwaarde right rijdt rijen rijk rijkdom rijke rijksoverheid rijtje ring ringen ringensvg ringetje ringgetal risico riskant rivaal rkgebruikt rmknop robot rocko rode roep roept roken role rommelmarkt rond rondaf ronde rondes rondetweeling rondheid rondje rondkijken rondkomen rondste rood rooft rookt roos roostempo rooster root rotterdam round route router rows roze rubber ruben rugzak ruil ruileconomie ruilen ruilhandel ruilmiddel ruilt ruim ruime ruimte ruit rund runderen rustig rustige rustiger rustigst rustpauze ruyter saai saaie sabgoed saboteur saboteurs sabstap sabstappen sabverb safari safe salaris saldo salt samen samengevat samengevoegde samenhang samenkomen samenleven samenleving samenvoegen samenwerken samesite sandy sans sapmerk sara scan schaamt schaars schaarse schaarste schade schades schakelen schap schat schatting schema schepen scherm schermen schermfocus schermlezer schermlezers schermnaam schermwissel schever schijf schijven schil schip schoenen schoenwinkel scholen scholenkop scholenplatform scholier scholieren scholing schone schoner schonere school schoolaccount schoolaccounthtml schooleigennaam schoolinlog schoolinloggen schoolkaarthtml schoolklas schoolomgeving schooloordeel schoolpilot schoolsoort schoolthema schooltype schooltypen schoolurl schoolvakantie schoon schouders schrappen schrijf schrijft schrijven schrikt schud schudden schudt schudtik schuif schuift schuld schulden schuldhulpverlening scode scooters scope score scores screenshot script scripteigenschappen scripts scroll scrollintoview scrollto search seconde seconden sectie section sector sectoren sectussen secundair secundaire secure seed seeded seeds segment seizoen seizoenswerkloosheid select selected selectie selectionstart sentences september serieuze serif server serverantwoord serverfout servermelding servermeldinghtml servermodus serverurl serverversie service sessie sessionstorage setattribute setdate setend sethours setinterval setitem setselectionrange setstart settimeout setutcdate seven seventeen seventy sfeer shadow shampoo sheet shell shelley shift shirt short show shuffle sigaretten sign signaal signaalsamenvatting signal signalen signalenhtml signalenvan simple sinaasappeloogst sinaasappels sinaasappelsap sinds sindsdien sindstussen site sites situatie situaties situatievragen sixteen sixty size sjablonen sjabloon sjabloonfilter sjabloonhtml sjabloonstatus sjgeblokkeerd sjkey sjmin skip slaagregel slaapt slaat slagen slager slecht slechte slechter slechtere sleutel sleutels sleutelsvan slice slim slimme slimste slordiger slot sloten slots sluit sluiten smal small smeden smelt smid smooth smoothies snaam snackbar snacks snap snel snelheid snelle sneller snelwegen snoep sociaal sociaalknoppen sociaalkop sociale socialemediaknoppen socials soepel soepeltekst software soldaten solid solidariteit sollicitatie some sommen sommige soms soort soorten sophie sort sorteren source spaans spaaractie spaarbedrag spaarde spaarders spaargeld spaarmiddel spaaropbrengst spaarrekening spaarrente spaart space spaced spacing span spanje sparen spatie spaties speak speaking specialisatie specialiseren speechsynthesis speechsynthesisutterance speel speelgoed speelgoedfabriek speelstukken speelt speelveld spel spelcomputer spelcomputers spelen speler spell spellcheck spellen spelletje spelling spellingprobleem spellingregels spiegel spiegelgoed spiegelknop spiegellater spiegelopgaven spiegelvan spiegelvraag spiegelvragen spijkerbroek spijt spits splice split sponsorloop sport sportclub sporten sporters sportschoen sportschoenen sportschool sportwinkel spotje spreek spreekdictee spreekmodus spreekt spreid spreiden spreiding spreken spullen srclang srgb sstart staakt staal staalfabrieken staan staangeld staat staatsobligatie staatsschuld stabiel stad staf stagiair staken staking stam stand standaard standaardkeuze standaardroutine standalone standpunt stap stapgoed stappen stapt start startadres starten startfit startinstap startk startkop startkosten startmeting startniveau startoefen startoefengesprek startoefentoets startopdracht startpagina startpilotmeting startscherm startswith starttoets stat statiegeld statische statistieken statstrook status staven steden steeds steelt steenkool stegen stel stelen stellen stelt stem stemgezocht steminstelling stemmen stemmenklaar stemming stemroos stemscore stemserver stemsleutel stemt sterk sterke sterker sterkte steun steunen steunvanserver stevig stichting stiekem stijgen stijging stijgt stijl stil stilzwijgend stimuleren stoel stoelen stoeltje stof stond stoot stop stoplijst stoppen stoppropagation stopsessie stopt stopte stopvoorlezen store storten stoten straat straatlantaarn straatlantaarns straatverlichting straf straks strand straten streeft streepje streng strenge strepen strijd strijden strikte string stringify stripfiguren stroke strook stroom stroomkabels structurele studeert student studenten studentenkorting studeren studiefinanciering studieschuld stuk stukje stukjes stukken stuks sturen stuur stuurt style subb subdomeinen subject subs subsidie subsidies substituten substitutiegoed substituut subtle subtree subvan succes succeservaring succesitem succesvraag suiker summary supabase supermarkt supermarkten superstar switch sync syncfout syncgepland synchronisatie synclabel syncmislukt syncnasamen syncnietvoor syncpoging syncstatus synctijd synctimer systeem system taak taakstraf taal taaladvies taalenrekenenopniveau taalfout taalin taalladder taaltoets taartpunten tabak tabblad tabel tabelhtml tabelwrap tabindex table tablet tachtig tafel tafelkaart tafels tafeltje taken tandarts tandartsbezoek tanken target tarief tarieven tarwe tasjes taxi tbody tbpool techniek technisch teelt tegel tegelijk tegels tegen tegengehouden tegenover tegenovergestelde tegenstanders tegoed teherhalen teken tekenen tekenkoppel tekens tekent tekort tekortkomt tekst tekstalternatief tekstblok teksten tekstgelijk tekstkleur tekstvak tekstveld telang telde telefoon telefoonabonnement telefoonnummer telefoons telefoonverzekering telefoonwinkel televisie tellen teller tellers telmee telsignaal telt tempo tempoknop tennisbal tennisracket tenzij terechtkomen term termijn termijnen tertiair tertiaire terug terugbetaalt terugbetalen terugbetaling terugblik terugblikhtml terugbrengt terugdraaien teruggaat teruggegaan teruggeven terugkijken terugknop terugkomen terugkomst terugkomt terugkrijgen terugkrijgt teruglezen terugrekenen terugsturen terugval terugvalt terugverdienen terugvragen terwijl test testen testmodus tests teveel tevoren text textarea textcontent textencoder thead theaterkaartje thee thema themakaart themakern themaleerdoelen themas themascherm then thijs thirteen thirty this thlds thnivstand thousand thread three thref throw thstart thuis thuisblijft thuistip thuisvraag tien tiende tijd tijdelijk tijdelijke tijden tijdens tijdje tijdlijn tijdlijnen tijdopdag tijdperapparaat tijdschriften tijdsdruk tijdslimiet tijdvak tijdvakken tikfout tikiszin tikken tikkop tiktok tikvolg tikvormen tikvraag tikvraagmetaantal tikwoord tikwoorden tikzin timer tips titel title tlbalk tldomein tlkenmerk tlkop tllegenda tlnaam tlnr tlpct tlrij tlrijen tlvensters toch todo todoitem todokaart toegang toegankelijk toegankelijkheid toegevoegde toekomst toekomstige toelaat toepassen toepast toeren toerist toeslag toeslagen toestand toetredingsdrempel toetredingsdrempels toets toetsangst toetsdomeinuitslag toetsen toetsenbord toetsherkdoms toetsintro toetsklok toetsklokstart toetskloktik toetskloktimer toetslds toetsnietmc toetsomstandigheden toetsopen toetsopgaven toetsscore toetst toetsverlengen toetsvraag toetsvragen toetsvrij toeval toevoegen toezicht toezichthouder toezien tofixed toggle token tolocaledatestring tolocaletimestring tolowercase tomaten tomatenoogst tonen tools toon toonde toonfeedback toonfeedbackfilm toonhint toonitem toonitemintro toonregelkaart toonreview toonsync toont toontoetsuitslag toonwoord topfouten topmisc topmiscvandaag topnav topo topoopniveau toptarief topvan tostring totaal totaaloverzicht totale touchend touppercase track tracking trade trager tram transaction transform transport trap trapje trapsgewijs trapt trede treden treffen trein treinreis treinspoor trek trekken trekt trema trim trinoids trok truc true trui trusted tuin tuinder tulpen turkije tussen tussendoor tussenvraag tvkop twaalf twee tweede tweedehands tweekeermc tweeling tweelingen tweelingsleutel tweelingsleutels tweelingvraag tweelingvragen twelve twenty twijfel twijfelgeval twijfelgevallen twijfellijst twijfelvraag twijfelvragen twintig typbaar typdiploma type typen typenopniveau typeof types typvraag uint uitbetaald uitbreidende uitbreiding uitdelen uitdrukken uiteindelijk uiterlijk uitgaan uitgaat uitgave uitgaven uitgedeeld uitgeeft uitgegeven uitgestelde uitgeven uitgevonden uitgewerkt uitgewerkte uitgezet uitgezette uitje uitkeert uitkeren uitkering uitkeringen uitkomst uitkomsten uitkomt uitleent uitleg uitlegbibliotheek uitlegblok uitlegfilmpje uitlegfilmpjes uitleggen uitlegopdrachten uitlegopgave uitlegpagina uitlenen uitlezen uitlink uitloggen uitschrijven uitslag uitslagscherm uitsluiten uitspraak uitspreken uitstel uitstellen uitstoot uitstootrechten uitstoten uitvalt uitverkocht uitverkoop uitvinder uitvinding uitvoer uitwerking uitwerkinghtml uitzendbureau uitzendkracht uitzet uitzetten uitzien uitzonderingen uklgrigaaabxqvzfzm undefined unie uniek uniekitem uniekitemkern uniekofniets updates uppercase uren urls urlsearchparams user useragent userchoice uurloon vaak vaakst vaardig vaarroute vacature vacatures vaccinatie vader vaders vakantie vakantiedagen vakantiegeld vakbegrippen vakbond vakbonden vaker vakgenoot vakje vakjes vakken vaksite vakteksten vakwoorden valgoed vallen vals valse valt value valuemax valuemin valuenow values valuta vanaf vandaag vandaagis vandaan vangen vangnet vangt vanuit vanwege vanzelf variabel variabele vast vaste vastgelopen vasthouden vastleggen vastloopt vastpakken vaststellen vastzetten vaten veel veertien veertig veilig veilige veiligheid veiligheidsregels veiling veld velden vennoot vennootschap vennootschapsbelasting venster ventilatoren verander veranderen verandering verandert verantwoord verantwoordelijk verantwoordelijkheid verb verbanden verberg verbergen verbeter verbeterd verbeteren verbetering verbeterronde verbetert verbetervraag verbetervragen verbieden verbiedt verbinding verbod verboden verbogen verbonden verbondenheid verborgen verbouwing verbranden verbruik verbruiksgoed verdacht verdampt verdeeld verdeelt verdelen verdeling verder verdergaat verderop verdien verdiend verdiende verdienen verdient verdrag verdubbelt verdwijnen verdwijnt verenigd verenigde vereniging vergeet vergeleek vergeleken vergelijk vergelijkbaar vergelijken vergelijking vergelijkingsgroep vergelijkt vergeten vergissing vergoeding vergrendelt vergrijzing vergroot vergroten vergunning verhaal verhogen verhoog verhoogt verhouding verhoudingen verhuist verhuizen verhuren verhuurt verjaardag verkeer verkeerd verkeerde verkeeropniveau verkeersexamen verkiezingen verklaart verklapt verkleint verkleinwoord verkocht verkochte verkoop verkoopopbrengst verkoopprijs verkoopt verkoopwaarde verkopen verkoper verkopers verlaag verlaagt verlagen verlaten verleidelijk verlengd verlengen verlies verliest verliezen verliezers verloopt verlopen verloren vermenigvuldig vermenigvuldigd vermogen vernieuw vernieuwen veroorzaker verpakking verpakkingen verpleegkundige verpleegkundigen verplicht verplichte verplichting verraden verre vers verschijnen verschijnt verschil verschillen verschillend verschillende verschilt verschuift versie verslaan verspilt verspreidt verst verstand verstandig verstandige versterken verstopte versturen verstuurd verteld vertellen vertical verticale vertrouwen vervalt vervang vervangen vervangende vervangt vervoer vervoeren vervoermiddel vervuilen vervuilend vervuilende vervuiler vervuiling vervuilt vervul vervullen verwacht verwachte verwachten verwar verwarbaar verwarde verwart verwerk verwerken verwerkstil verwerkt verwijderd verwijzing verwisseld verzameld verzamelt verzeker verzekeraar verzekerd verzekeren verzekering verzekert verzendkosten verzonken verzonnen verzorger verzorgers vestigingen video vier vierde vieren viewbox vieze vijf vijfde vijftien vijftig vind vinden vindt vingen vingers vink vinkje vinkjes vinkjestotaal vinkt virus visgebied visibilitychange visibilitystate visible visser visserij vissers vlaams vlaamse vlag vlak vlakbij vlammetjes vliegen vliegreis vliegtuig vliegvakantie vliegveld vlogger vlooien vlot vlucht vmbo vochtig voedsel voedselbank voeg voegt voelen voelt voeren voert voet voetbal voetballer voetsociaal voettekst voice voiceschanged void vold volg volgbron volgdoel volgen volgend volgende volgendeitem volgens volgorde volgordes volgt volk volken volkeren volksverzekering volksverzekeringen volle volledig volledige volloopt voluit volwassen voor vooraan vooraf vooral voorbeeld voorbeeldantwoord voorbeeldbeurten voorbeelden voorbeeldverbetering voorbehouden voorbij voordat voordeel voordelen voorgelezen voorgoed voorkomen voorkomend voorkomt voorkwamen voorleesknop voorleesstem voorleest voorleestekst voorlezen voorlichting voorloopnul voormeting voornaam voorpagina voorraad voorrang voorschot voorspellen voorstanders voorstel voortaan voortgang voortgangsgrafieken voortgezet vooruit vooruitgang voorwaarde voorwaarden voorzichtig voorzien voorziening voorzieningen voren vorig vorige vorigefout vorm vormen vormgelijk vormgetoond vormgeving vormkern vormmodel vormnaam vormvraag vorstperiode vpactie vpblok vpdoel vpey vpfilm vpgrijs vpheld vpicoon vpin vpinlog vpinlogknop vpkenmerk vpkenmerken vpladder vplead vplink vpnaar vpnaarinloggen vpnaarvoorpagina vpnavlink vpprivacy vprij vpschermen vpschool vpslim vpslimey vpslimic vpslimkop vpstart vptegel vptegels vpterug vptwee vpzuskaart vpzussen vraag vraagcode vraagcontrole vraagkern vraagkeuze vraaglijn vraaglijnen vraagoverschot vraagstaat vraagt vraagtekst vraagtekstvan vraagtype vraaguit vraagvorm vraagvormen vraagzin vrachtwagen vragen vragenbank vragenlijst vrager vragers vrede vreemd vreemde vrezen vriend vrienden vriendschap vrij vrije vrijeverbetering vrijgegeven vrijhandel vrijhandelsverdrag vrijheid vrijitem vrijwillig vrijwilligers vrijwilligerswerk vroeger vroegste vrolijke vstap vuil vuile vuilnisbelt vuistregel vulin vullen vult vvraag waar waaraan waarbij waard waarde waardebon waardedaling waardering waardeverlies waardoor waarin waarmee waarom waarop waarover waarschijnlijk waarschuwing waaruit waarvan waarvoor wacht wachten wachtlijst wachtlijsten wachtrij wachtrijvragen wachttijd wachtwoord wachtwoorden wafel wafelkraam wafels wagen wanbetaling wandelen wangedrag wanneer wanneertekst want waren warm warme warmer warmere warn wasmachine wasmachinemaker wasmachines water waterkringloop waterleidingen wcag wcode wdag wdagen webshop website websiteontwerp webwinkel webwinkels weegt week weekbegin weekday weekdoel weekend weekid weekkaart weekmarkt weekoverzicht weer weerbericht wees weet wegblijven wegen weggegeven weggegooid weggehaald weggelaten weggezakt weggooien weghalen wegvallen wegvalt weigeren weigert weight weinig wekelijks wekelijkse weken wekenlang welk welke welkom welkomstscherm welvaart welzijn wens wensen werden wereld wereldhandel wereldoorlog wereldwijd werk werkdagen werkdombij werkelijkheid werken werkend werkende werkenden werkgever werkgevers werkkleding werkloos werkloosheid werklozen werknemer werknemers werknemersverzekering werkomstandigheden werkt werkte werktijd werktijden werkvergunning werkwijze werkwoordspelling weten wettelijk wettelijke wetten while whisper width wiel wielcel wielkaart wielkop wiellabel wiellegenda wielmidden wielsvg wijzigen wijziging wilden willekeurig willekeurige willen wilt wind window winkel winkeladres winkelhuur winkelier winkeliers winkelknoppen winkelpersoneel winkelprijs winkelregels winkels winnaar winnaars winnen winst winstbelasting winstdoel wint winter wisselen wisselende wisselkoers wisselt wissen wist wisvolg witte witten wklas wmaak wnaam wobble wonen woning woont woord woorden woordenlijst woordenmarkeren woordenschat woordgroep woordgroepen woordvormen worden words wordt wrap wrapper wrappers writetext xander yara yoghurt youtube yqqaaacagica zaak zacht zakelijk zaken zakgeld zakjes zakt zakte zarvox zaterdag zcadvies zcbeoordeel zcbevat zcesc zchtml zclaadbegrippen zclijst zcna zcnakijken zcnorm zctel zcuitkomst zcvink zcvoorbeeld zcwoorden zeef zeggen zegnu zegt zeker zekerfout zekerheid zekerknop zelden zeldzaam zelf zelfcheck zelfchecks zelfde zelfstandig zelfstandige zelfuitleg zelfvoorziening zero zesde zestien zestig zetautolezen zetleeslangzaam zetoutbox zetregelkaart zetrustig zetsjabloon zette zetten zeven zevende zeventien zeventig zfweekklaar zich zicht zichtbaar zichzelf ziek zieke ziekenhuis ziekenhuizen ziekte ziektekosten ziekten ziektes zien ziet zijn zilver zing zinnen zinsnummer zinvol zitplaats zitten zoals zodat zodra zoek zoekactie zoeken zoekt zolang zomaar zomer zonder zonderhtml zonderlidwoord zondertekens zondertweelingen zonlicht zonnepanelen zorg zorgen zorgkosten zorgpremie zorgt zorgtoeslag zorgverzekeraar zorgverzekering zouden zout zoveel zowel zuiver zuivering zulke zusje zussen zwaar zwaarst zwaarste zwak zwakdom zwakke zwakste zwakte zwart zwartrijden zweden zwembad zwitserland".split(' '));
// ---------- opgave maken ----------
// opt: {vorm, trede, seed, bron:'oefen'|'spiegel'|'herhaal'|'toets'|'instap'}
function maakItem(ldId,opt={}){
  const ld=LD[ldId]; const seed=opt.seed||nieuweSeed(); const r=RNG(seed); const v=ld.gen(r);
  const trede=opt.trede||3;
  let vorm=opt.vorm;
  if(!vorm){
    const blok=k=>typeof sjGeblokkeerd==='function'&&sjGeblokkeerd(ldId+'|'+k);
    if(trede===1&&ld.stappen&&!blok('faded1')) vorm='faded1';
    else if(trede<=2&&ld.stappen&&heeftInvulstap(ld,v)&&!blok('faded2')) vorm='faded2';
    else if(typeof invoerStap==='function'&&invoerStap(ld)==='tik'&&ld.opties&&!blok('mc')) vorm='mc';   // jonge leerlingen: eerst tikken, later typen
    else { let vs=vormen(ld); if(typeof sjabloonFilter==='function') vs=sjabloonFilter(ld,vs); vorm=vs[Math.floor(RNG(seed+7).f()*vs.length)] }
  }
  if(vorm==='faded2'&&!heeftInvulstap(ld,v)) vorm=ld.antw?'open':'mc';
  const it={ key:ldId+'#'+seed, ld:ldId, niv:ld.niv, dom:ld.dom, sub:ld.sub, seed, v, vorm, trede, bron:opt.bron||'oefen', rm:false, r:RNG(seed+99) };
  it.vraag = ld.vraag?ld.vraag(v):'';
  it.tekst = ld.tekst?ld.tekst(v):'';
  it.fig = ld.fig&&vorm!=='volgorde'&&vorm!=='koppel'?ld.fig(v):'';   // het plaatje hoort bij de vraag zelf, niet bij een tijdlijn of koppelvraag (N&T 25-12)
  it.dictee = ld.dictee?ld.dictee(v):'';
  if(ld.antw) it.antw = ld.antw(v);
  it.eenheid = '';
  if(vorm==='mc'){
    if(ld.opties) it.opties=it.r.shuffle(ld.opties(v).map((o,n)=>({n,t:o[0],goed:!!o[1],fb:o[2]||'',tag:o[3]||''})));
    else { // meerkeuze uit het goede antwoord en de bekende fouten
      const f=(ld.fouten?ld.fouten(v):[]).filter(x=>!tekstGelijk(x[0],it.antw,ld));
      const uniek=[]; f.forEach(x=>{ if(!uniek.some(u=>normTekst(u[0],ld)===normTekst(x[0],ld))) uniek.push(x) });
      it.opties=it.r.shuffle([{n:0,t:esc(it.antw),goed:true}].concat(uniek.slice(0,3).map((x,j)=>({n:j+1,t:esc(x[0]),goed:false,fb:x[1]||'',tag:x[2]||''}))));
    }
  }
  if(vorm==='faded1'||vorm==='faded2'){ it.stappen=ld.stappen(v) }
  if(vorm==='faded1'){ const w=ld.waarom?(typeof ld.waarom==='function'?ld.waarom(v):ld.waarom):foutAnalyseVraag(ld,v,it.r);
    it.check={vraag:w.vraag,opties:it.r.shuffle(w.opties.map((t,i)=>({t,goed:i===0})))} }
  if(vorm==='faded2'){ const kand=it.stappen.map((s,i)=>i).filter(i=>typeof it.stappen[i][1]==='string'&&it.stappen[i][1]!=='');
    const midden=kand.filter(i=>i<it.stappen.length-1);
    it.leeg=(midden.length&&it.r.f()<.6)?it.r.pick(midden):kand[kand.length-1] }
  if(vorm==='volgorde'){ const g=ld.volg(v); it.vvraag=g.vraag; it.stappen=g.delen.map(d=>[d]); it.ook=g.ook||[]; it.kring=!!g.kring;
    it.volg=it.r.shuffle(it.stappen.map((s,i)=>i)); if(it.volg.every((x,i)=>x===i)) it.volg.reverse() }
  if(vorm==='sab') it.sab=ld.sab(v);
  if(vorm==='tik') it.tik=schudTik(ld.tik(v),it.r);
  if(vorm==='koppel'){ const k=ld.koppel(v,it.r); it.kvraag=k.vraag; it.paren=k.paren; it.rechts=it.r.shuffle(k.paren.map((p,i)=>i)) }
  if(vorm==='v3'){ const k=ld.v3(v); it.v3=k; it.v3volg=it.r.shuffle([0,1,2]) }
  return it;
}
function heeftInvulstap(ld,v){ try{ return !!ld.stappen&&ld.stappen(v).some(s=>typeof s[1]==='string'&&s[1]!=='') }catch(e){ return false } }
const spiegelVan = (it,bron='spiegel') => maakItem(it.ld,{trede:3,vorm:LD[it.ld].antw?'open':(LD[it.ld].opties?'mc':null),bron});

// ---------- tonen ----------
const TREDE_LABEL={faded1:'Voorbeeld',faded2:'Invuloefening',open:'Zelf doen',mc:'Kies het goede antwoord',sab:'De Saboteur',volgorde:'Zet in de goede volgorde',koppel:'Koppel',v3:'Drie antwoorden vergelijken',tik:'Tik de goede woorden aan'};
// Contrast bij het uitgewerkte voorbeeld: naast de goede vorm ook de meest gemaakte fout laten zien.
function contrastHtml(it){
  try{ const ld=LD[it.ld]; if(!ld.fouten||it.antw==null) return ''; const f=ld.fouten(it.v).find(x=>x&&x[1]&&!tekstGelijk(x[0],it.antw,ld)); if(!f) return '';
    return `<div class="contrast"><span class="eyebrow">Zo gaat het vaak mis</span><p>Iemand anders schrijft <b>${esc(f[0])}</b>. ${f[1]}</p></div>` }catch(e){ return '' }
}
function invoerVak(id,extra=''){
  return `<div class="reken taalin"><input type="text" id="${id}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Jouw antwoord" ${extra}></div>`;
}
const tekstBlok = it => it.tekst?`<div class="leestekst" tabindex="0">${it.tekst}</div>`:'';
const dicteeKnop = it => it.dictee?`<button type="button" class="knop zacht dicteeknop" onclick="spreekDictee()">🔊 ${it.dom==='L'?'Luister (nog een keer)':'Luister nog een keer'}</button>`:'';
function itemHtml(it){
  const ld=LD[it.ld]; let h='';
  const vraag=`${tekstBlok(it)}<div class="vraag">${it.vraag}</div>${it.fig?`<div class="figuur">${it.fig}</div>`:''}${dicteeKnop(it)}`;
  switch(it.vorm){
    case 'open': h=vraag+invoerVak('antw'); break;
    case 'mc':
      h=vraag+`<div class="opties">${it.opties.map((o,i)=>`<button class="optie" data-i="${i}" onclick="kiesOptie(${i})"><span class="l">${'ABCDEF'[i]}</span><span>${o.t}</span></button>`).join('')}</div>`;
      break;
    case 'faded1':
      h=`<div class="uitlegblok"><span class="eyebrow">Zo werkt het</span><p>${ld.uitleg}</p></div>`+vraag+
        `<ol class="stappen">${it.stappen.map(s=>`<li>${vulIn(s)}</li>`).join('')}</ol>`+contrastHtml(it)+
        `<div class="checkvraag"><b>Checkvraag:</b> ${esc(it.check.vraag)}</div><div class="opties">${it.check.opties.map((o,i)=>`<button class="optie" data-i="${i}" onclick="kiesOptie(${i})"><span class="l">${'ABC'[i]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>`;
      break;
    case 'faded2':
      h=vraag+`<ol class="stappen">${it.stappen.map((s,i)=>i===it.leeg?`<li class="leegstap">${s[0].replace(/\{\?\}/,'<b>…</b>')}<div style="margin-top:8px">${invoerVak('antw')}</div></li>`:`<li>${vulIn(s)}</li>`).join('')}</ol><p class="zacht klein">Vul de lege stap in.</p>`;
      break;
    case 'sab':
      h=`${tekstBlok(it)}<div class="vraag">${it.sab.intro||it.vraag}</div><p class="zacht">In één zin zit een fout. Tik op die zin. Schrijf dan op hoe het wel moet.</p>`+
        `<div class="sabstappen">${it.sab.stappen.map((s,i)=>`<button class="sabstap" data-i="${i}" onclick="kiesSab(${i})"><span class="nr">${i+1}</span><span>${s}</span></button>`).join('')}</div>`+
        `<div id="sabverb" hidden><label class="label">${esc(it.sab.vraag||'Hoe moet het wel?')}</label>${invoerVak('antw')}</div>`;
      break;
    case 'volgorde':
      h=`${tekstBlok(it)}<div class="vraag">${it.vvraag||it.vraag}</div><p class="zacht">Tik de delen aan in de goede volgorde.</p><div class="volgorde" id="volgBron">${it.volg.map(i=>`<button class="vstap" data-i="${i}" onclick="tikVolg(${i})">${it.stappen[i][0]}</button>`).join('')}</div><ol class="stappen" id="volgDoel"></ol><button class="knop zacht klein" onclick="wisVolg()">Opnieuw</button>`;
      break;
    case 'tik':
      h=`${tekstBlok(it)}<div class="vraag">${tikVraagMetAantal(it.tik)}</div><div class="tikzin">${it.tik.woorden.map((w,i)=>`<button type="button" class="tikwoord" data-i="${i}" onclick="tikWoord(${i})">${esc(w)}</button>`).join(' ')}</div><p class="zacht klein">${it.tik.goed.length>1?'Tik nog een keer om het weg te halen.':'Tik het woord aan. Tik nog een keer om het weg te halen.'}</p>`;
      break;
    case 'koppel':
      h=`${tekstBlok(it)}<div class="vraag">${it.kvraag}</div><p class="zacht">Tik links, dan rechts om een paar te maken.</p><div class="koppelgrid"><div>${it.paren.map((p,i)=>`<button class="kp links" data-i="${i}" onclick="tikKop('l',${i})">${p[0]}</button>`).join('')}</div><div>${it.rechts.map(i=>`<button class="kp rechts" data-i="${i}" onclick="tikKop('r',${i})">${it.paren[i][1]}</button>`).join('')}</div></div>`;
      break;
    case 'v3':
      h=`${tekstBlok(it)}<div class="vraag">${it.v3.vraag}</div><label class="label">Stap 1 · Schrijf eerst zelf je antwoord</label><textarea id="eigen" rows="3" placeholder="Mijn antwoord…" autocapitalize="sentences"></textarea><div id="v3deel2" hidden></div>`;
      break;
  }
  return h;
}
const vulIn = s => String(s[0]).replace(/\{\?\}/,s[1]!=null?`<b>${esc(s[1])}</b>`:'');
// ---------- Tikwoorden schudden (keuring 16, 24-12) ----------
// Een lijst met keuzes komt elke keer in een andere volgorde, zodat de goede woorden niet steeds vooraan staan
// en een kind niet kan raden. Een echte zin (alleen losse woorden, met een leesteken aan het eind of een
// hoofdletter vooraan) blijft in de volgorde van de zin, en de zinnen van een tekst in de volgorde van de tekst.
// Bron kan het vastleggen met zin:true of schud:false (nooit schudden) of zin:false of schud:true (altijd schudden).
function tikIsZin(t){
  if(t.zin===true||t.schud===false) return true;
  if(t.zin===false||t.schud===true) return false;
  const w=(t.woorden||[]).map(x=>String(x).trim());
  // een zin in losse woorden: leesteken aan het eind, of een hoofdletter vooraan en verder vooral kleine letters (geen lijst als "AOW | WW | WIA")
  if(w.length>0&&w.every(x=>x&&!/\s/.test(x))&&(/[.?!…]$/.test(w[w.length-1])||(/^\p{Lu}/u.test(w[0])&&w.slice(1).filter(x=>/^\p{Ll}/u.test(x)).length*2>=w.length-1))) return true;
  // de zinnen van een tekst ("Tik op de zin met het antwoord", "Zoek het bewijs in de tekst") blijven in de volgorde van de tekst
  const vr=String(t.vraag||'').replace(/<[^>]+>/g,' ');
  return /\b(?:op|naar) de zin\b|\bde zin(?:nen)? (?:met|waarin|waarmee|waaruit|die|dat|uit)\b|\b(?:in|uit|van) de tekst\b|\bde (?:eerste|laatste|volgende) zin\b/i.test(vr) }
function schudTik(t,r){
  if(!t||!Array.isArray(t.woorden)||t.woorden.length<2||tikIsZin(t)) return t;
  const goed=new Set([].concat(t.goed==null?[]:t.goed)), idx=t.woorden.map((_,i)=>i);
  const volg=r&&typeof r.shuffle==='function'?r.shuffle(idx):shuffle(idx);
  return Object.assign({},t,{woorden:volg.map(i=>t.woorden[i]),goed:volg.map((i,j)=>goed.has(i)?j:-1).filter(j=>j>=0)}) }


// ---------- interactie per vorm (houdt de keuze bij in Q) ----------
let Q=null;
function kiesOptie(i){ if(Q.klaar) return; Q.keuze=i; $$('.optie').forEach(b=>b.classList.toggle('kies',+b.dataset.i===i)) }
function kiesSab(i){ if(Q.klaar) return; Q.sabStap=i; $$('.sabstap').forEach(b=>b.classList.toggle('kies',+b.dataset.i===i)); const v=$('#sabverb'); v.hidden=false; setTimeout(()=>$('#antw').focus(),50) }
function tikVolg(i){ if(Q.klaar) return; Q.volg=Q.volg||[]; if(Q.volg.includes(i)) return; Q.volg.push(i); $(`.vstap[data-i="${i}"]`).disabled=true; $('#volgDoel').insertAdjacentHTML('beforeend',`<li>${Q.it.stappen[i][0]}</li>`) }
function wisVolg(){ if(Q.klaar) return; Q.volg=[]; $$('.vstap').forEach(b=>b.disabled=false); $('#volgDoel').innerHTML='' }
function tikWoord(i){ if(Q.klaar) return; Q.tik=Q.tik||[]; const j=Q.tik.indexOf(i);
  if(j>=0) Q.tik.splice(j,1); else { if(Q.tik.length>=Q.it.tik.goed.length) Q.tik.shift(); Q.tik.push(i) }
  $$('.tikwoord').forEach(b=>b.classList.toggle('kies',Q.tik.includes(+b.dataset.i))) }
// Vaste regel van de eigenaar (21-12): vraagt een vraag om 2 of 3 goede antwoorden, dan staat dat aantal in de vraag en kan het kind
// precies zoveel aantikken, niet meer (een nieuwe tik haalt de eerste keuze weg). Nakijken kan pas als dat aantal is aangetikt.
const AANTAL_WOORD=['nul','één','twee','drie','vier','vijf','zes','zeven','acht','negen','tien'];
// het aantal staat in de opdracht zelf ("Tik de twee plaatjes aan", "Kies 3 zinnen"), niet alleen ergens anders ("Je hoort twee zinnen")
function noemtAantal(v,n){ const t=String(v).replace(/<[^>]+>/g,' ').toLowerCase(); return new RegExp('(tik|kies|klik)[^.?!]*?(^|[^0-9a-zà-ÿ])('+n+'|'+AANTAL_WOORD[n]+')([^0-9a-zà-ÿ]|$)').test(t) }
function tikVraagMetAantal(t){ const n=t.goed.length; if(n<2||noemtAantal(t.vraag,n)) return t.vraag;
  const N=AANTAL_WOORD[n];
  // "alle"/"allemaal"/"het woord of de woorden" botst met een vast aantal: zeg dan meteen hoeveel
  let v=String(t.vraag).replace(/het woord of de woorden/,'de '+N+' woorden').replace(/Tik ze allemaal aan\./,'Tik er '+N+' aan.')
    .replace(/Tik alle (\p{L}+) aan\b/u,'Tik de '+N+' $1 aan').replace(/Tik alle (\p{L}+) (die|met|waar|dat)\b/u,'Tik de '+N+' $1 aan $2');
  if(noemtAantal(v,n)) return v;
  const k=v.search(/(<br>\s*)?<button/), los=t.woorden.every(w=>{ const x=String(w).trim(); return x.length>1&&!/\s/.test(x)&&!/\p{Extended_Pictographic}/u.test(x) }), z=` Tik er ${N}${los?' woorden':''} aan.`;   // vóór een luisterknop in de vraag
  return k>=0?v.slice(0,k).replace(/\s+$/,'')+z+v.slice(k):v+z }
function leegMelding(){ const it=Q&&Q.it; if(it&&it.vorm==='tik'){ const n=it.tik.goed.length, k=(Q.tik||[]).length; if(n>1) return `Tik er ${AANTAL_WOORD[n]} aan. Je hebt er nu ${k}.` } return 'Vul eerst je antwoord in.' }
function tikKop(kant,i){
  if(Q.klaar) return; Q.paar=Q.paar||{};
  if(kant==='l'){ Q.links=i; $$('.kp.links').forEach(b=>b.classList.toggle('kies',+b.dataset.i===i)); return }
  if(Q.links==null) return;
  for(const k in Q.paar) if(Q.paar[k]===i) delete Q.paar[k];
  Q.paar[Q.links]=i; Q.links=null; tekenKoppel();
}
function tekenKoppel(){
  const kl=['#f08a09','#1b8fb0','#3f8f3a','#7a5bd6','#d6453d','#c49a00'];
  $$('.kp').forEach(b=>{b.style.borderColor='';b.classList.remove('kies');b.querySelector('.kb')?.remove()});
  Object.entries(Q.paar).forEach(([l,r])=>{ const c=kl[+l%kl.length]; const bl=$(`.kp.links[data-i="${l}"]`), br=$(`.kp.rechts[data-i="${r}"]`); [bl,br].forEach(b=>{b.style.borderColor=c;b.insertAdjacentHTML('afterbegin',`<i class="kb" style="background:${c}"></i>`)}) });
}

// is er iets ingevuld? (voordat Zeker/Gok werkt)
function heeftAntwoord(){
  const it=Q.it;
  switch(it.vorm){
    case 'mc': case 'faded1': return Q.keuze!=null;
    case 'open': case 'faded2': return $('#antw').value.trim()!=='';
    case 'sab': return Q.sabStap!=null && $('#antw').value.trim()!=='';
    case 'volgorde': return (Q.volg||[]).length===it.stappen.length;
    case 'tik': return (Q.tik||[]).length===it.tik.goed.length;
    case 'koppel': return Object.keys(Q.paar||{}).length===it.paren.length;
    case 'v3': return true;
  }
  return true;
}
const zelfde = (a,b) => a===b;

// nakijken → {goed, gegeven, juist, fb (html), mis (denkfout)}
function nakijk(){
  const it=Q.it, ld=LD[it.ld]; let goed=false, gegeven='', fb='', mis='', juist='';
  switch(it.vorm){
    case 'open': {
      gegeven=$('#antw').value.trim(); const alle=[it.antw].concat(ld.alt?ld.alt(it.v):[]);
      const getal=typeof it.v.goed==='number'?getalInvoer(gegeven,it.v.een):NaN;   // rekenopgave: nakijken op de waarde, met de gevraagde eenheid
      goed=getal===it.v.goed||tekstGelijk(gegeven,alle,ld)||begripVorm(gegeven,alle,ld)||getalGelijk(gegeven,alle,ld,it.vraag); juist=typeof it.v.goed==='number'&&it.v.een?nl(it.v.goed)+' '+it.v.een[0]:it.antw;
      if(!goed&&ld.fouten){ const m=ld.fouten(it.v).find(f=>getal===Number(f[0])||tekstGelijk(gegeven,f[0],ld)); if(m){ fb=m[1]; mis=m[2]||'misconceptie' } }
      if(!goed&&!fb&&normTekst(gegeven,Object.assign({},ld,{hoofd:false}))===normTekst(it.antw,Object.assign({},ld,{hoofd:false}))) fb='Bijna: let op de hoofdletter.';
      if(!goed&&!fb&&bijnaGoed(gegeven,it.antw)) fb='Je zit er dichtbij. Kijk letter voor letter.';
      break; }
    case 'mc': case 'faded1': {
      const l=it.vorm==='mc'?it.opties:it.check.opties; const o=l[Q.keuze]; goed=o.goed; gegeven=zonderHtml(o.t);
      if(!goed){ fb=o.fb||''; mis=o.tag||(o.fb?'misconceptie':'') }
      $$('.optie').forEach((b,i)=>{ if(l[i].goed) b.classList.add('goed'); else if(i===Q.keuze) b.classList.add('fout') });
      juist=zonderHtml(l.find(o=>o.goed).t);
      break; }
    case 'faded2': {
      const s=it.stappen[it.leeg]; gegeven=$('#antw').value.trim(); goed=tekstGelijk(gegeven,s[1],ld)||getalGelijk(gegeven,s[1],ld,it.vraag); juist=s[1];
      if(!goed) fb=`In deze stap hoort <b>${esc(s[1])}</b>.`;
      break; }
    case 'sab': {
      const sb=it.sab; gegeven='zin '+(Q.sabStap+1)+': '+$('#antw').value.trim(); const stapGoed=Q.sabStap===sb.fout;
      const getypt=$('#antw').value, valGoed=tekstGelijk(getypt,[sb.juist].concat(sb.alt||[]),Object.assign({},ld,{hoofd:false}))||(sb.vrij&&getypt.trim().length>2&&normTekst(getypt,{})!==normTekst(sb.fw,{})&&!normTekst(sb.fw,{}).includes(normTekst(getypt,{}))&&vrijeVerbetering(getypt,sb));
      goed=stapGoed&&valGoed; juist=sb.juist;
      $$('.sabstap').forEach((b,i)=>{ if(i===sb.fout) b.classList.add('goed'); else if(i===Q.sabStap) b.classList.add('fout') });
      if(!stapGoed) fb=`De fout zit in zin ${sb.fout+1}. ${sb.uitleg}`;
      else if(!valGoed) fb=`Goed gezien: zin ${sb.fout+1} is fout. ${sb.uitleg} Maar je verbetering klopt nog niet.`;
      else fb=sb.uitleg+(sb.vrij?` Een mogelijke verbetering: <b>${esc(sb.juist)}</b>.`:'');
      if(!goed) mis=sb.tag||'';
      break; }
    case 'volgorde': {
      const ok=[it.stappen.map((s,i)=>i)].concat(it.ook||[]).concat(it.kring?kringRotaties(it.stappen.length):[]);   /* kringloop: elke draaiing goed */ goed=ok.some(o=>o.length===Q.volg.length&&o.every((x,i)=>x===Q.volg[i]));
      gegeven=Q.volg.map(x=>zonderHtml(it.stappen[x][0])).join(' / '); juist=it.stappen.map(s=>zonderHtml(s[0])).join(' / ');
      if(!goed) fb='De goede volgorde staat hieronder.';
      break; }
    case 'tik': {
      const g=it.tik.goed.slice().sort((a,b)=>a-b), k=(Q.tik||[]).slice().sort((a,b)=>a-b);
      goed=g.length===k.length&&g.every((x,i)=>x===k[i]);
      const sep=it.tik.woorden.some(w=>/\s/.test(w))?', ':' ';   // losse woordgroepen met komma's
      gegeven=k.map(i=>it.tik.woorden[i]).join(sep); juist=g.map(i=>it.tik.woorden[i]).join(sep);
      $$('.tikwoord').forEach(b=>{ const i=+b.dataset.i; if(g.includes(i)) b.classList.add('goed'); else if(k.includes(i)) b.classList.add('fout') });
      if(!goed) fb=it.tik.uitleg||'';
      if(!goed) mis=it.tik.tag||'';
      break; }
    case 'koppel': {
      goed=it.paren.every((p,i)=>Q.paar[i]===i); gegeven=Object.entries(Q.paar).map(([l,r])=>zonderHtml(it.paren[l][0])+' = '+zonderHtml(it.paren[r][1])).join('; ');
      $$('.kp.links').forEach(b=>{ const i=+b.dataset.i; b.classList.add(Q.paar[i]===i?'goed':'fout') });
      juist=it.paren.map(p=>zonderHtml(p[0])+' = '+zonderHtml(p[1])).join('; ');
      if(!goed) fb='Zo hoort het: '+it.paren.filter((p,i)=>Q.paar[i]!==i).map(p=>`${p[0]} ↔ ${p[1]}`).join(' · ');   // alleen de paren die nog niet goed waren
      break; }
  }
  return {goed,gegeven,juist:zonderHtml(juist),fb,mis};
}
// één letter anders, erbij of eraf (tikfout of klein spellingprobleem)
function bijnaGoed(a,b){ a=normTekst(a); b=normTekst(b); if(!a||!b||Math.abs(a.length-b.length)>1||a===b) return false;
  let i=0; while(i<a.length&&a[i]===b[i]) i++; return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i) }

// uitwerking van een opgave en andere uitleg
function uitwerkingHtml(it){
  const ld=LD[it.ld];
  if(it.vorm==='sab') return it.sab.goed?`<ol class="stappen klein">${it.sab.goed.map(s=>`<li>${s}</li>`).join('')}</ol>`:'';
  if(it.vorm==='volgorde') return `<ol class="stappen klein">${it.stappen.map(s=>`<li>${s[0]}</li>`).join('')}</ol>`;
  if(!ld.stappen) return '';
  return `<ol class="stappen klein">${ld.stappen(it.v).map(s=>`<li>${vulIn(s)}</li>`).join('')}</ol>`;
}
function vormModel(){ return '' }
function modelHtml(){ return '' }
function andersHtml(it){
  const ld=LD[it.ld]; if(!ld.anders) return `<p>${ld.uitleg}</p>`;
  const a=ld.anders(it.v); return `<p>${typeof a==='string'?a:a.tekst}</p>`;
}
// Zelfuitleg bij het uitgewerkte voorbeeld: "Iemand schrijft X. Welke fout is dat?" (uit fouten(v) van het leerdoel)
function foutAnalyseVraag(ld,v,r){
  let f=[]; try{ f=(ld.fouten?ld.fouten(v):[]).filter(x=>x&&zonderHtml(x[1]).trim()) }catch(e){}
  const juist=ld.antw?ld.antw(v):null;
  f=f.filter((x,i)=>!tekstGelijk(x[0],juist,ld)&&f.findIndex(y=>zonderHtml(y[1])===zonderHtml(x[1]))===i);
  if(!f.length) return {vraag:'Wat is het belangrijkste om te onthouden?',opties:[zonderHtml(ld.uitleg).split('. ')[0].slice(0,140)+'.','Je kiest het woord dat het mooist klinkt.','Je schrijft het op zoals je het hoort.']};
  const k=r.pick(f); const andere=f.filter(x=>x!==k).map(x=>zonderHtml(x[1]));
  const vul=['Er gaat niets mis: zo mag het ook.','Het is alleen een tikfout, de regel klopt wel.','Het woord is te lang, daarom is het fout.'];
  return {vraag:`Stel: iemand schrijft "${zonderHtml(k[0])}". Wat gaat er dan mis?`,opties:[zonderHtml(k[1])].concat(andere.slice(0,2)).concat(vul).slice(0,3)};
}
// dictee: het woord of de zin laten horen (zonder het in beeld te zetten)
function spreekDictee(){ try{ if(Q&&Q.it&&Q.it.dictee) spreek(Q.it.dictee) }catch(e){} }

// ===== Adaptieve engine: beheersing, treden, foutenbank (spaced repetition), vraagkeuze en niveau omhoog/omlaag =====
// Gewichten van de beheersing (lopend gemiddelde). Een fout weegt iets minder zwaar dan vroeger (.40/.30), zodat één
// misser een beheerst leerdoel niet meteen van 80% naar 48% gooit (nu 56%). Een goed antwoord bij meerkeuze telt
// voor 60%: daar zit 25% gokkans in. Een goed antwoord na een hint telt als een invulsom.
const GEWICHT = { t3zg:.30, t3zf:.30, t3gg:.20, t3gf:.25, t2g:.15, t2f:.15, t1g:.05, t1f:.08, spg:.15, spf:.25, hint:.10 };
const MC_FACTOR = .6;
// Een goed antwoord bij meerkeuze telt voor 60% als het leerdoel ook een open vorm heeft (zelf schrijven is het doel).
// Leesvragen zijn altijd meerkeuze (zoals in de doorstroomtoets): die tellen volledig.
const AUTO_SEC = 5;                      // binnen 5 seconden goed (incl. tikken of typen op de iPad) = geautomatiseerd
// Leerdoelen met een open vorm gelden pas als beheerst (80%) na minstens één goed open antwoord. Alleen voor
// leerdoelen die na deze versie voor het eerst geoefend worden (og===0), zodat bestaande voortgang niet zakt.
const heeftOpen = ld => !!(ld&&ld.antw&&!ld.opties);
const ldS = id => S.ld[id] || {b:0,n:0,tr:0,rij:0,frij:0,l:0,u:0};
const domKey = (n,d) => n+'.'+d;

// beheersing van een domein op een niveau = gemiddelde van de leerdoelen (niet geoefend = 0)
const telMee = x => !x.sinds || (S&&S.aangemaakt&&S.aangemaakt>=x.sinds) || ldS(x.id).n>0;   // uitbreiding: ongeoefende nieuwe leerdoelen tellen bij oudere accounts nog niet mee
function domB(n,d){ const l=ldsVan(n,d).filter(telMee); if(!l.length) return 0; return Math.round(l.reduce((s,x)=>s+ldS(x.id).b,0)/l.length) }
function subB(n,d,sub){ const l=ldsVan(n,d,sub).filter(telMee); if(!l.length) return null; return Math.round(l.reduce((s,x)=>s+ldS(x.id).b,0)/l.length) }
function nivB(n){ return Math.round(DOMEINEN.reduce((s,d)=>s+domB(n,d.id),0)/DOMEINEN.length) }
const medaille = b => [...MEDAILLES].reverse().find(m=>b>=m.min)||null;
function domStatus(n,d){
  if(S.diplomas[n]) return 'beheerst';
  const b=domB(n,d); const x=S.dom[domKey(n,d)]||{};
  if(x.herk&&b<DREMPEL) return 'herkansing';
  return b>=DREMPEL?'check':'oefenen';
}
const toetsOpen = n => DOMEINEN.every(d=>domB(n,d.id)>=DREMPEL) && !S.diplomas[n] && (!S.klasinst||S.klasinst.toetsVrij!==false);
// aandachtspunten: zwakste onderdelen van een domein op het huidige niveau
function aandachtspunten(n,d,max=3){
  return (SUBDOMEINEN[d]||[]).map(s=>({s,b:subB(n,d,s.id)})).filter(x=>x.b!==null&&x.b<DREMPEL).sort((a,b)=>a.b-b.b).slice(0,max);
}

// ---------- verwerken van een antwoord ----------
// ---------- Getypte tekst naar de server (24-12, privacy; keuring 16 GV2/GV3, ronde 5) ----------
// Een kind kan in een open vraag iets persoonlijks typen. Naar de server (fout-event, melding, toets en de foutenbank in de
// staat) gaat daarom alleen een waarde die op één strikte witte lijst staat:
//   een getal of som met hooguit 6 cijfers, eventueel met een gewone eenheid (geen datum); "zin N" of "stap N" (saboteur)
//   met daarachter zo'n waarde; één letter A-F (keuze); een rijtje korte tekens (koppel, volgorde: "A-2, B-1", "1 → 3 → 2";
//   hooguit 8 cijfers en geen voorloopnul); ja, nee, waar, niet waar, goed, fout; het eigen oordeel bij v3
//   ("Eigen aanpak: goed|bijna|nog niet");
//   precies één woord (hooguit 20 letters, alleen letters, hooguit één koppelteken, geen hoofdletter midden in het woord),
//   en dan alleen als het op het goede antwoord ('juist') lijkt: op het hele goede antwoord of een woord daaruit van minstens
//   3 letters, met een lengteverschil van hoogstens 1 (2 bij 8 letters of meer) en Levenshtein 0 (3 letters), ≤ 1 (4), ≤ 2 (5-7)
//   of ≤ 3 (8+). Zonder 'juist' gaat een woord nooit door (een losse naam valt zo weg); een woord van de stoplijst nooit.
// Al het andere wordt "[eigen antwoord, N tekens]". Een zin gaat er nooit door. De server (regels.js) en de database
// (prive.gegeven_veilig) doen precies hetzelfde. Op het scherm ziet het kind zijn eigen antwoord gewoon (dat blijft op het apparaat).
const GEGEVEN_MAX = 40;
const GEGEVEN_EENHEDEN = ['millimeter', 'centimeter', 'kilometer', 'milliliter', 'kilogram', 'seconden', 'procent', 'minuten', 'seconde', 'graden', 'meter', 'liter', 'gram', 'kilo', 'euro', 'cent', 'minuut', 'dagen', 'weken', 'jaar', 'keer', 'stuks', 'g/cm³', 'km/u', 'km/h', 'm/s', 'mm²', 'cm²', 'dm²', 'km²', 'mm³', 'cm³', 'dm³', 'kWh', 'ton', 'sec', 'min', 'uur', 'dag', '°C', 'm²', 'm³', 'mm', 'cm', 'dm', 'km', 'ha', 'ml', 'cl', 'dl', 'mg', 'kg', 'kW', 'kN', 'Pa', 'Hz', 'dB', 'm', 'l', 'g', 's', 'u', 'h', 'N', 'W', 'V', 'J', '€', '%'];
const GEGEVEN_DEEL = "[A-Za-zÀ-ÖØ-öø-ÿĀ-ž][a-zß-öø-ÿĀ-ž]*";
const GEGEVEN_WOORD = new RegExp('^' + GEGEVEN_DEEL + '(-' + GEGEVEN_DEEL + ')?$');
const GEGEVEN_TOKEN = '([A-Ha-h]|[1-9]\\d?|0)';
const GEGEVEN_RIJTJE = new RegExp('^' + GEGEVEN_TOKEN + '(\\s*[,;→>–-]\\s*' + GEGEVEN_TOKEN + ')+$');
const GEGEVEN_HOOG = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞ', GEGEVEN_KLEIN = 'abcdefghijklmnopqrstuvwxyzàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþ';
const GEGEVEN_STOP = ['gepest', 'geslagen', 'mishandeld', 'misbruikt', 'geschopt', 'bedreigd'];
function gegevenLengte(t) { return [...String(t)].length; }
function gegevenPlek(t) { return '[eigen antwoord, ' + gegevenLengte(t) + ' tekens]'; }
function gegevenKlein(t) { return [...String(t)].map(c => { const i = GEGEVEN_HOOG.indexOf(c); return i < 0 ? c : GEGEVEN_KLEIN[i]; }).join(''); }
// 'juist' als tekst: een rijtje wordt met spaties aan elkaar gezet, een object telt niet.
function gegevenJuist(j) { return j == null ? '' : Array.isArray(j) ? j.map(x => x == null || typeof x === 'object' ? '' : String(x)).join(' ') : typeof j === 'object' ? '' : String(j); }
function gegevenAfstand(a, b) {
  a = [...a]; b = [...b]; let v = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const w = [i]; for (let j = 1; j <= b.length; j++) w[j] = Math.min(v[j] + 1, w[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = w; }
  return v[b.length];
}
// Lijkt één woord op het goede antwoord (of op een woord daaruit)?
function gegevenLijkt(w, juist) {
  const j = gegevenKlein(gegevenJuist(juist).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); if (!j) return false;
  const x = gegevenKlein(w), n = gegevenLengte(w), tol = n <= 3 ? 0 : n <= 4 ? 1 : n <= 7 ? 2 : 3, lv = n >= 8 ? 2 : 1;
  if (GEGEVEN_STOP.includes(x)) return false;
  return [j].concat(j.split(/[^a-zß-öø-ÿĀ-ž-]+/)).some(c => gegevenLengte(c) >= 3 && Math.abs(gegevenLengte(c) - n) <= lv && gegevenAfstand(x, c) <= tol);
}
// De bewaarde vorm van een waarde op de witte lijst, of null als de waarde er niet op staat.
function gegevenOpLijst(t, juist) {
  if (/\d{1,2}\s*[-/.]\s*\d{1,2}\s*[-/.]\s*\d{2,4}/.test(t)) return null;   // een datum (1-1-2015, 3.3.15) nooit
  if (/^[A-Fa-f]$/.test(t)) return t.toUpperCase();
  if (/^(ja|nee|waar|niet waar|goed|fout)$/i.test(t)) return t.toLowerCase();
  const v3 = /^Eigen aanpak: (goed|bijna|nog niet)( · .*)?$/.exec(t); if (v3) return 'Eigen aanpak: ' + v3[1];
  let k = t, e = '';
  for (const u of GEGEVEN_EENHEDEN) {
    if (k.endsWith(' ' + u)) { e = ' ' + u; k = k.slice(0, -e.length); break; }
    if (k.length > u.length && k.endsWith(u) && /\d$/.test(k.slice(0, -u.length))) { e = u; k = k.slice(0, -u.length); break; }
  }
  k = k.trim(); const cijfers = (k.match(/\d/g) || []).length;
  if (k && /^[-+]?[\d\s.,:/%€()=x×·-]+$/.test(k) && cijfers >= 1 && cijfers <= 6) return (k + e).slice(0, GEGEVEN_MAX);
  if (GEGEVEN_RIJTJE.test(t) && (t.match(/\d/g) || []).length <= 8) return t.slice(0, GEGEVEN_MAX);   // geen telefoonnummer als rijtje
  if (gegevenLengte(t) <= 20 && GEGEVEN_WOORD.test(t) && gegevenLijkt(t, juist)) return t;
  return null;
}
function gegevenSchoon(v, juist) {
  if (v == null || typeof v === 'number' || typeof v === 'boolean') return v;
  if (Array.isArray(v)) return v.every(x => typeof x === 'number' || (typeof x === 'string' && /^([A-Ha-h]|[1-9]\d?|0)$/.test(x))) ? v : gegevenPlek(v.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(', '));
  if (typeof v === 'object') return '[eigen antwoord]';
  const g = String(v).replace(/\s+/g, ' ').trim(); if (!g) return '';
  if (/^((zin|stap) \d{1,2}: )?(\[eigen antwoord(, \d+ tekens)?\]|\[weggelaten\])$/.test(g) || g === '(niet gemaakt)') return g;   // al schoon
  const z = /^(zin|stap) (\d{1,2}):? ?(.*)$/.exec(g);
  if (z) { const r = z[3].trim(), kop = z[1] + ' ' + z[2]; if (!r) return kop; const w = gegevenOpLijst(r, juist); return kop + ': ' + (w === null ? gegevenPlek(r) : w); }
  const w = gegevenOpLijst(g, juist); return w === null ? gegevenPlek(g) : w;
}
// In de app: een keuze uit onze eigen lijst gaat als letter (A-F) mee, in de vaste volgorde van de opties vóór het schudden
// (o.n), zodat de letter overal hetzelfde betekent. Bij v3 alleen het eigen oordeel. De rest via gegevenSchoon, met 'juist'.
function gegevenVeilig(it, res) {
  const g = String(res && res.gegeven != null ? res.gegeven : '').replace(/\s+/g, ' ').trim(); if (!g) return '';
  if (it && it.vorm === 'v3') { const o = g.split(' · ')[0]; return /^Eigen aanpak: (goed|bijna|nog niet)$/.test(o) ? o : gegevenPlek(g); }
  if (it && Array.isArray(it.opties)) { const z = t => gegevenKaal(t).toLowerCase().replace(/\s+/g, ''); const i = it.opties.findIndex(o => z(o && o.t) === z(g)); if (i >= 0) { const n = typeof it.opties[i].n === 'number' ? it.opties[i].n : i; return n < 6 ? 'ABCDEF'[n] : gegevenPlek(g); } }
  return gegevenSchoon(g, res && res.juist);
}
function gegevenKaal(t) { return String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
// Zo staat een bewaard antwoord op het scherm (foutenbank, docentenscherm): een keuze heet "keuze B".
function gegevenTekst(v) { return /^[A-F]$/.test(String(v || '')) ? 'keuze ' + v : (v == null ? '' : String(v)); }
// De gekozen optie als onze eigen tekst ('kz'), of '' als het geen keuze uit onze lijst was. Gaat mee in het fout-event en
// staat in de foutenbank, zodat kind en docent zien wat er gekozen is. Het is altijd onze eigen tekst, nooit iets getypts.
function gegevenKeuze(it, res) {
  if (!it || !Array.isArray(it.opties) || !res || res.goed) return '';
  const g = gegevenKaal(res.gegeven).toLowerCase().replace(/\s+/g, ''); if (!g) return '';
  const o = it.opties.find(x => gegevenKaal(x && x.t).toLowerCase().replace(/\s+/g, '') === g); return o ? gegevenKaal(o.t).slice(0, 80) : '';
}
// Alles wat 'gegeven' heet, in de staat en in de wachtrij naar de server, opnieuw door de witte lijst (ook genest).
function gegevenDiep(o, d) {
  if (!o || typeof o !== 'object' || d > 12) return;
  if (Array.isArray(o)) { o.forEach(x => gegevenDiep(x, d + 1)); return; }
  for (const k of Object.keys(o)) { if (k === 'gegeven') o[k] = gegevenSchoon(o[k], o.juist); else if (o[k] && typeof o[k] === 'object') gegevenDiep(o[k], d + 1); }
}
// Bij het laden (één keer per regelversie) en na elke sync met de server.
function gegevenOpschonen(st) {
  if (!st || typeof st !== 'object') return st;
  gegevenDiep(st, 0);
  try { if (typeof outbox === 'function') { const l = outbox(); if (Array.isArray(l) && JSON.stringify(l).indexOf('"gegeven"') >= 0) { gegevenDiep(l, 0); zetOutbox(l); } } } catch (e) {}
  st.gv = 3; try { localStorage.removeItem(KEY + '-keuzes'); } catch (e) {} return st;
}
// res: {goed, zeker(bool|null), gegeven, juist, mis, fouttype}
function verwerk(it,res){
  const ld=LD[it.ld]; const x=Object.assign({},ldS(it.ld)); const nu=Date.now();
  const zelfstandig = it.trede===3 && it.bron!=='instap-oefen';
  // 1. beheersing
  let w;
  if(it.bron==='spiegel') w=res.goed?GEWICHT.spg:GEWICHT.spf;
  else if(it.trede===1) w=res.goed?GEWICHT.t1g:GEWICHT.t1f;
  else if(it.trede===2) w=res.goed?GEWICHT.t2g:GEWICHT.t2f;
  else if(res.metHint) w=res.goed?GEWICHT.hint:GEWICHT.t3gf;
  else if(res.zeker===false) w=res.goed?GEWICHT.t3gg:GEWICHT.t3gf;
  else w=res.goed?GEWICHT.t3zg:GEWICHT.t3zf;
  if(it.trede===1&&!res.goed) w=0;                 // checkvraag fout: geen straf, wel extra uitleg
  if(res.goed&&it.vorm==='mc'&&it.trede===3&&ld.antw) w*=MC_FACTOR;   // er bestaat ook een open vorm: meerkeuze telt minder   // gokkans
  if(x.n===0&&x.og===undefined) x.og=0;
  if(res.goed&&!res.metHint&&it.trede===3&&['open','sab','tik','volgorde'].includes(it.vorm)) x.og=(x.og||0)+1;
  x.b = rondaf(x.b + w*((res.goed?100:0)-x.b),1);
  if(x.og===0&&heeftOpen(ld)&&x.b>=DREMPEL) x.b=DREMPEL-1;
  // tempo bij automatiseren (tafels, sommen tot 20): lopend gemiddelde van de tijd bij goede antwoorden, los van de beheersing
  if(ld.auto&&res.goed&&!res.metHint&&it.trede===3&&Q&&Q.t0){ const sec=Math.min(60,(Date.now()-Q.t0)/1000); x.tempo=x.tempo?rondaf(.7*x.tempo+.3*sec,1):rondaf(sec,1); x.snel=(x.snel||0)+(sec<=AUTO_SEC?1:0) }
  if(zelfstandig||it.bron==='spiegel') x.n++;
  // itemanalyse: eerste zelfstandige pogingen (geen herhaling/spiegel) → p-waarde per leerdoel voor de docent
  if(it.trede===3&&!['spiegel','herhaal','instap','onderhoud','succes'].includes(it.bron)){ x.p3=(x.p3||0)+1; if(res.goed) x.g3=(x.g3||0)+1; else if(res.zeker===true) x.zf3=(x.zf3||0)+1 }
  // 2. treden (faded examples)
  if(it.bron==='spiegel'){ if(!res.goed) x.tr=Math.min(x.tr||3,2) }
  else if(x.tr===0&&it.trede!==1){ x.tr = res.goed ? (res.zeker!==false?3:2) : 1 }      // instapvraag van een nieuw leerdoel
  // groep 3-4 (niveau 1-2): twee voorbeeldbeurten (trede 1) voordat het kind zelf ophaalt (rapport 22-12 punt 4.2, Káldi e.a. 2025)
  else if(it.trede===1){ if(jongVoorbeeld(it.ld)&&!x.t1r&&!(res.goed&&res.zeker===true)){ x.t1r=1 } else { x.tr=2; delete x.t1r } }
  else if(it.trede===2){ if(res.goed){ x.tr=3; x.frij=0 } else { x.frij=(x.frij||0)+1; if(x.frij>=2){ x.tr=1; x.frij=0 } } }
  else if(res.metHint){ x.rij=0; if(!res.goed){ x.frij=(x.frij||0)+1; if(x.frij>=2){ x.tr=2; x.frij=0 } } }
  else { if(res.goed){ x.rij=(x.rij||0)+1; x.frij=0 } else { x.rij=0; x.frij=(x.frij||0)+1; if(x.frij>=2){ x.tr=2; x.frij=0 } } }
  // signaal 'snel klikken': 5 van de laatste 10 zelfstandige antwoorden binnen 3 seconden én fout = waarschijnlijk niet gelezen
  if(it.trede===3&&Q&&Q.t0&&!res.metHint){ const sec=(Date.now()-Q.t0)/1000; S.klik=(S.klik||[]).concat([sec<3&&!res.goed?1:0]).slice(-10);
    if(S.klik.length>=10&&S.klik.reduce((a,b)=>a+b,0)>=5&&S.klikSignaal!==vandaag()){ S.klikSignaal=vandaag(); S.klik=[]; event({t:'signaal',soort:'snel klikken',niveau:S.niv}) } }
  onderhoudBij(it,res,x);
  x.l=nu; x.u=nu; S.ld[it.ld]=x;
  // 3. foutenbank
  if(it.trede===3||it.bron==='spiegel') foutenbank(it,res.metHint&&res.goed?Object.assign({},res,{goed:false,zeker:res.zeker1}):res);
  // 4. tellers, recente resultaten (voor niveau omlaag), domeinstatus
  S.aantal=(S.aantal||0)+1; if(res.goed) S.goed=(S.goed||0)+1;
  if(it.niv===S.niv&&it.trede===3&&it.bron!=='spiegel'){ if(S.recNiv!==S.niv){S.rec=[];S.recNiv=S.niv} S.rec=S.rec.concat([res.goed?1:0]).slice(-24) }
  werkDomBij(it.niv,it.dom);
  // 5. log voor de Sheet
  if(!res.goed&&it.trede!==1) event({t:'fout',niveau:it.niv,domein:it.dom,leerdoel:it.ld,opgave:it.key,type:TREDE_LABEL[it.vorm]||it.vorm,trede:it.trede,
    gegeven:gegevenVeilig(it,res),kz:gegevenKeuze(it,res),juist:res.juist,zeker:res.zeker,fouttype:res.fouttype||(res.mis?'Misconceptie: '+res.mis:''),misc:misTag(res.fb,res.mis),regelkaart:!!it.rkGebruikt});
  if(it.bron==='spiegel'&&Q&&Q.vorigeFout) event({t:'fout',eid:Q.vorigeFout+'-sp',niveau:it.niv,domein:it.dom,leerdoel:it.ld,opgave:it.key,type:'Spiegelvraag',trede:3,gegeven:gegevenVeilig(it,res),kz:gegevenKeuze(it,res),juist:res.juist,zeker:res.zeker,spiegelGoed:res.goed});
  badgesBijwerken();
  bewaar();
}
function werkDomBij(n,d){
  const k=domKey(n,d); const oud=S.dom[k]||{}; const b=domB(n,d);
  const nieuw=Object.assign({},oud,{b,n:(oud.n||0)+1,l:Date.now(),u:Date.now()});
  if(oud.herk&&b>=DREMPEL) nieuw.herk=false;
  nieuw.st=domStatus(n,d); S.dom[k]=nieuw;
}

// ---------- foutenbank ----------
// één item per leerdoel; komt terug in dezelfde sessie (na 6-10 vragen) en daarna na 1 en 3 dagen.
// opgelost na 2 keer achter elkaar zelfstandig goed (3 keer bij "Zeker én fout").
function foutenbank(it,res){
  const k=it.ld; const f=S.fb[k]; const nu=Date.now();
  // Zeker-fout opgelost: na een week komt hij nog één keer terug (hypercorrectie, rapport 22-12 punt 4.10). Goed = klaar; fout = weer in de foutenbank.
  if(it.bron==='herhaal'&&f&&f.opgelost&&f.na){ if(res.goed){ S.fb[k]=Object.assign({},f,{na:0,naGoed:nu,u:nu}); return } }
  if(it.bron==='herhaal'&&f&&!f.opgelost){
    const g=Object.assign({},f,{u:nu});
    if(res.goed){ g.rij=(g.rij||0)+1; if(g.rij>=g.nodig){ g.opgelost=true; g.opgelostOp=nu; if(g.zf) g.na=nu+ZF_NA_DAGEN*864e5 } else { g.dueN=1e12; g.dueT=nu+[1,1,3][g.rij]*864e5 } }
    else { g.rij=0; g.dueN=S.aantal+6; g.dueT=0; if(res.zeker===true){ g.zf=true; g.nodig=3 } g.gegeven=gegevenVeilig(it,res); g.kz=gegevenKeuze(it,res); g.juist=res.juist; g.keer=(g.keer||1)+1 }
    g.geparkeerd=false; S.fb[k]=g; return;
  }
  // Frustratie-noodrem: is na hint en uitleg ook de spiegelvraag fout, dan komt dit leerdoel niet nog eens in deze
  // ronde terug. We parkeren het voor 2 dagen; de leerling krijgt eerst een opgave die hij al beheerst (succesItem).
  if(it.bron==='spiegel'&&!res.goed&&f&&!f.opgelost){ S.fb[k]=Object.assign({},f,{dueN:1e12,dueT:nu+NOODREM_DAGEN*864e5,geparkeerd:true,u:nu}); return }
  if(res.goed||it.bron==='spiegel') return;
  const zf=res.zeker===true;   // alleen als het kind echt Zeker koos (niet bij zeker=null: uitgewerkt voorbeeld, opdracht)
  const basis=f&&(!f.opgelost||f.na)?f:{keer:0,t0:nu};   // fout bij de week-terugkomst: verder op het oude item (keer, zf)
  S.fb[k]=Object.assign({},basis,{ld:it.ld,niv:it.niv,dom:it.dom,sub:it.sub,vorm:it.vorm,gegeven:gegevenVeilig(it,res),kz:gegevenKeuze(it,res),juist:res.juist,zeker:res.zeker,
    zf:!!(basis.zf||zf), nodig:(basis.zf||zf)?3:2, rij:0, na:0, keer:(basis.keer||0)+1, dueN:S.aantal+6+Math.floor(Math.random()*5), dueT:0, opgelost:false, t:nu, u:nu});
}
const NOODREM_DAGEN = 2;
// Na de noodrem: een opgave uit een leerdoel dat de leerling al beheerst (liefst hetzelfde domein), zodat de ronde
// verdergaat met een succeservaring. Geen beheerst leerdoel? Dan een leerdoel van het niveau eronder. Anders null.
function succesItem(ctx,nietLd){
  const niv=ctx.niv||S.niv, dom=LD[nietLd]?LD[nietLd].dom:ctx.dom;
  const vrij=l=>l.id!==nietLd&&!(S.fb[l.id]&&!S.fb[l.id].opgelost)&&!l.oefen;
  const kan=l=>vrij(l)&&ldS(l.id).b>=DREMPEL&&ldS(l.id).tr===3;
  const lijsten=[LDS.filter(l=>l.niv<=niv&&l.dom===dom&&kan(l)), LDS.filter(l=>l.niv<=niv&&kan(l)), LDS.filter(l=>l.niv===niv-1&&l.dom===dom&&vrij(l))];
  const kand=lijsten.find(x=>x.length); if(!kand) return null;
  kand.sort((a,b)=>ldS(b.id).b-ldS(a.id).b);
  const it=itemVoor(kand[Math.floor(Math.random()*Math.min(3,kand.length))].id); if(!it) return null; it.bron='succes'; return it;
}
const fbOpen = () => Object.entries(S.fb).filter(([k,f])=>!f.opgelost&&ldOpen(k));
const ZF_NA_DAGEN = 7;
const fbNa = () => Object.entries(S.fb).filter(([k,f])=>f.opgelost&&f.na&&f.na<=Date.now()&&ldOpen(k));   // opgeloste Zeker-fouten waarvan de week om is
const fbDue = () => fbOpen().filter(([k,f])=>(f.dueN<=S.aantal)||(f.dueT&&f.dueT<=Date.now())).concat(fbNa());

// ---------- welke vraag komt nu? ----------
// ctx: {modus:'slim'|'domein'|'sub'|'ld'|'tijdvak'|'fouten', niv, tv, dom, sub, ld, recent:[ldIds]}
function volgende(ctx){
  const niv=ctx.niv||S.niv; const recent=ctx.recent||[];
  const inScope = id => { const l=LD[id]; if(!l) return false;
    if(ctx.modus==='fouten'||ctx.modus==='herhaal') return true;
    if(ctx.modus==='ld') return id===ctx.ld;
    if(ctx.modus==='tijdvak') return l.tv===ctx.tv&&l.niv<=niv;
    if(l.niv!==niv && !(ctx.modus==='slim'&&l.niv<niv)) return false;
    if(ctx.dom&&l.dom!==ctx.dom) return false; if(ctx.sub&&l.sub!==ctx.sub) return false; return true };
  // 1. foutenbank (Zeker én fout eerst)
  const due=fbDue().filter(([k])=>inScope(k)).sort((a,b)=>(b[1].zf-a[1].zf)||(a[1].t-b[1].t));
  const kans = ctx.modus==='fouten'||ctx.modus==='herhaal'?1 : due.length&&due[0][1].zf?.6:.35;
  // herhaalvraag uit de foutenbank: geen tweeling van een vraag die net in de ronde was (keuring 16 R1, 24-12); anders het volgende leerdoel
  const fbItem=lijst=>{ for(const [k] of lijst.slice(0,4)) for(let p=0;p<3;p++){ const x=maakItem(k,{trede:3,vorm:LD[k].antw?'open':'mc',bron:'herhaal'}); if(!rondeTweeling(x)) return x } return null };
  if(due.length&&Math.random()<kans){ const x=fbItem(due); if(x) return x }
  if(ctx.modus==='fouten'){ const open=fbOpen().sort((a,b)=>(b[1].zf-a[1].zf)||(a[1].t-b[1].t)); if(open.length) return fbItem(open)||maakItem(open[0][0],{trede:3,vorm:LD[open[0][0]].antw?'open':'mc',bron:'herhaal'}); return null }
  // 1b. herhaalmomenten (gespreide herhaling van beheerste leerdoelen)
  if(['slim','domein','herhaal'].includes(ctx.modus)){ const od=onderhoudDue().filter(([k])=>ctx.modus==='herhaal'||(LD[k].niv<=niv&&(!ctx.dom||LD[k].dom===ctx.dom)&&!recent.includes(k)));
    if(od.length&&(ctx.modus==='herhaal'||Math.random()<.3)) return maakItem(od[0][0],{trede:3,bron:'onderhoud'}); }
  if(ctx.modus==='herhaal') return null;
  if(ctx.modus==='ld') return itemVoor(ctx.ld);
  // oefenen per thema (vanuit de economiekaart; intern heet de modus nog 'tijdvak'): alle leerdoelen van dat thema tot en met het eigen niveau, zwakste eerst
  if(ctx.modus==='tijdvak'){ const tk=LDS.filter(l=>l.tv===ctx.tv&&l.niv<=niv); if(tk.length){
    const sc=l=>{ const x=ldS(l.id); return (100-x.b)+(x.tr===0?12:0)+Math.random()*25-(recent.slice(-2).includes(l.id)?40:0)-(x.b>=95?30:0) };
    tk.sort((a,b)=>sc(b)-sc(a)); return itemVoor(tk[0].id) } }
  // 2. interleaving: na 3 keer hetzelfde leerdoel een verwarbaar leerdoel
  const laatste=recent.slice(-3);
  if(laatste.length===3&&laatste.every(x=>x===laatste[0])){
    const opties=(LD[laatste[0]].verwar||[]).filter(id=>LD[id]&&LD[id].niv<=niv);
    if(opties.length) return itemVoor(opties[Math.floor(Math.random()*opties.length)]);
  }
  // 3. domein kiezen (slim: zwakste domein krijgt voorrang) en daarbinnen het zwakste leerdoel
  let doms=ctx.dom?[ctx.dom]:DOMEINEN.map(d=>d.id);
  if(doms.length>1){
    const g=doms.map(d=>Math.max(5,105-domB(niv,d))+(recent.length&&LD[recent[recent.length-1]]?.dom===d?-20:0));
    let t=Math.random()*g.reduce((a,b)=>a+Math.max(1,b),0); let i=0; for(;i<g.length;i++){ t-=Math.max(1,g[i]); if(t<=0) break } doms=[doms[Math.min(i,doms.length-1)]];
  }
  let kand=LDS.filter(l=>l.niv===niv&&l.dom===doms[0]&&(!ctx.sub||l.sub===ctx.sub));
  // af en toe onderhoud van lagere niveaus; vaker (35%) in een domein waar de instaptoets een lager niveau aangaf, tot dat lagere niveau op 80% staat
  const prof=S.plaatsing&&S.plaatsing.profiel&&S.plaatsing.profiel[doms[0]]; const zwakDom=ctx.modus==='slim'&&prof&&prof<niv&&domB(prof,doms[0])<DREMPEL;
  if(ctx.modus==='slim'&&Math.random()<(zwakDom?.35:.12)){ const lager=LDS.filter(l=>l.niv<niv&&l.niv>=(zwakDom?prof:niv-2)&&l.dom===doms[0]); if(lager.length) kand=lager }
  if(!kand.length) kand=LDS.filter(l=>l.niv===niv);
  const score=l=>{ const x=ldS(l.id); return (100-x.b) + (x.tr===0?12:0) + Math.random()*25 - (recent.slice(-2).includes(l.id)?40:0) - (x.b>=95?30:0) };
  kand.sort((a,b)=>score(b)-score(a));
  return itemVoor(kand[0].id);
}
// Afwisselregel (standaardroutine vraagvormen): nooit meer dan twee keer achter elkaar meerkeuze als het leerdoel ook een andere vorm heeft.
// groep 3-4: een nieuw leerdoel met een uitgewerkt voorbeeld (stappen) begint met 2 voorbeeldbeurten. Alleen voor een kind dat zelf op
// niveau 1-2 zit (bij een ouder kind werken voorbeelden minder goed: expertise-reversal) en alleen als er echt een voorbeeld is.
const jongVoorbeeld = id => !!(LD[id] && LD[id].niv <= 2 && LD[id].stappen && S && (S.niv || 1) <= 2);
// ---------- Afwisselregel voor het hele oefenen (24-12) ----------
// Nooit drie meerkeuzevragen achter elkaar. Elke getoonde oefenvraag telt mee (ook spiegel-, herhaal-, onderhoud-, succes- en
// wachtrijvragen): vormGetoond() zet hem in SES.vormen. Na twee keer meerkeuze krijgt de volgende vraag eerst een andere vorm
// van hetzelfde leerdoel (afgewisseld); kan dat leerdoel alleen meerkeuze, dan kiest volgendeItem een ander leerdoel.
const oefenVormen = () => (typeof SES!=='undefined'&&SES&&SES.soort==='oefen')?(SES.vormen=SES.vormen||[]):null;
const tweeKeerMc = () => { const h=oefenVormen(); return !!h&&h.length>=2&&h.slice(-2).every(v=>v==='mc') };
function nietMcVormen(ld){ let vs=[...new Set(vormen(ld))].filter(v=>v!=='mc');
  if(typeof sjabloonFilter==='function'&&vs.length) vs=[...new Set(sjabloonFilter(ld,vs))];
  if(typeof invoerStap==='function'&&invoerStap(ld)==='tik') vs=vs.filter(v=>['koppel','volgorde','tik','twee'].concat(TIKVORMEN).includes(v));
  return vs }
// tweelingvragen: de hele ronde telt mee, spiegelvragen ook (keuring 16)
const RONDE_TW = 60;
function rondeTweeling(x){ if(!x||typeof SES==='undefined'||!SES||!SES.tw) return false; const gehad=[].concat(...SES.tw); return tweelingSleutels(x).some(k=>gehad.includes(k)) }
function andereVorm(it){
  const ld=LD[it.ld]; if(!ld) return null; const vs=nietMcVormen(ld);
  const gehad=(typeof SES!=='undefined'&&SES&&SES.tw)?[].concat(...SES.tw):[];   // geen tweelingvraag van wat net geweest is
  for(const vorm of shuffle(vs)) for(let k=0;k<30;k++){   // sommige opgaven kunnen een vorm niet (dan wordt het meerkeuze): andere seed proberen
    try{ const n=maakItem(it.ld,{trede:it.trede,bron:it.bron,vorm}); if(n.vorm!=='mc'&&!tweelingSleutels(n).some(x=>gehad.includes(x))){ if(it.leeropdracht) n.leeropdracht=it.leeropdracht; return it.lang?taalladder(n):n } }catch(e){} }
  return null }
function afgewisseld(it){ if(!it||it.vorm!=='mc'||!tweeKeerMc()) return it;
  if(typeof SES!=='undefined'&&SES&&SES.ctx&&SES.ctx.modus==='denkfout') return it;   // oefen je denkfout: bewust meerkeuze met die denkfout als keuze
  return andereVorm(it)||it }
// laatste redmiddel na twee keer meerkeuze: een leerdoel van dit niveau (of één lager) dat echt een andere vorm kan
function nietMcItem(ctx,gehad){ const niv=ctx.niv||S.niv, recent=ctx.recent||[];
  const kan=l=>{ const t=ldS(l.id).tr; return t===1||t===2||nietMcVormen(l).length>0 };
  const kand=shuffle(LDS.filter(l=>l.niv<=niv&&l.niv>=niv-1&&(!ctx.dom||l.dom===ctx.dom)&&(!ctx.sub||l.sub===ctx.sub)&&!l.oefen&&!recent.slice(-2).includes(l.id)&&kan(l)));
  for(const l of kand.slice(0,8)){ let x=null; try{ x=afgewisseld(itemVoor(l.id)) }catch(e){}
    if(x&&x.vorm!=='mc'&&!tweelingSleutels(x).some(k=>(gehad||[]).includes(k))) return x }
  return null }
function vormGetoond(it){ const h=oefenVormen(); if(h&&it){ h.push(it.vorm); if(h.length>10) h.shift();
  // één leerdoel oefenen: een getoonde vraag uit een ander leerdoel is een tussenvraag (label, telt niet mee); tel hoeveel vragen sindsdien
  if(SES.ctx&&SES.ctx.modus==='ld'&&SES.ctx.ld){ if(it.ld!==SES.ctx.ld) it.tussen=true; SES.sindsTussen=it.tussen?0:(SES.sindsTussen==null?99:SES.sindsTussen)+1 } } }
function itemVoor(id){ const x=ldS(id), opt={trede:x.tr===0?(jongVoorbeeld(id)?1:3):x.tr,bron:x.tr===0?'nieuw':'oefen'};
  let it=maakItem(id,opt);
  it=afgewisseld(it);
  return it }

// ---------- niveau omlaag ----------
// als op het huidige niveau 24 zelfstandige vragen gemaakt zijn en minder dan 40% goed is, gaat de leerling een niveau terug
// Eerder ingrijpen: na 10 zelfstandige vragen onder 40% komen bij de zwakste leerdoelen de uitgewerkte voorbeelden
// terug en krijgt de docent een signaal "vastgelopen" (één keer per niveau).
function checkVastgelopen(){
  if(!S.niv||S.recNiv!==S.niv||S.rec.length<10) return false;
  const laatste=S.rec.slice(-10); if(laatste.reduce((a,b)=>a+b,0)/10>=.4) return false;
  S.vast=S.vast||{}; if(S.vast[S.niv]) return false; S.vast=Object.assign({},S.vast,{[S.niv]:Date.now()});
  const zwak=LDS.filter(l=>l.niv===S.niv&&ldS(l.id).n>0&&l.stappen).sort((a,b)=>ldS(a.id).b-ldS(b.id).b).slice(0,4);
  zwak.forEach(l=>{ const x=ldS(l.id); if(x.tr===3) S.ld[l.id]=Object.assign({},x,{tr:2,frij:0,u:Date.now()}) });
  event({t:'signaal',soort:'vastgelopen',niveau:S.niv,leerdoelen:zwak.map(l=>l.id).join(' '),pGoed:Math.round(100*laatste.reduce((a,b)=>a+b,0)/10)});
  bewaar(); return true;
}
function checkNiveauOmlaag(){
  if(!S.niv||S.niv<=nivMin()||S.recNiv!==S.niv||S.rec.length<24) return false;
  const p=S.rec.reduce((a,b)=>a+b,0)/S.rec.length;
  if(p>=.4) return false;
  const van=S.niv; S.niv=van-1; S.rec=[]; S.recNiv=S.niv;
  event({t:'niveau',van,naar:S.niv,reden:'beheersing te laag'});
  bewaar(); return true;
}

// ---------- badges ----------
const BADGES = [
  {id:'start',e:'🚀',naam:'Gestart',uit:'Instaptoets gemaakt',test:()=>!!S.plaatsing},
  // badges voor leergedrag, niet voor het aantal vragen (rapport 22-12 punt 4.9, Li, Ma & Shi 2023)
  // al verdiend blijft verdiend: 100 en 500 opgaven worden niet meer uitgedeeld, maar wie ze heeft, ziet ze nog
  {id:'o100',e:'💯',naam:'100 opgaven',uit:'100 opgaven gemaakt',oud:true,test:()=>false},
  {id:'o500',e:'🏋️',naam:'500 opgaven',uit:'500 opgaven gemaakt',oud:true,test:()=>false},
  {id:'h10',e:'🔁',naam:'Herhaler',uit:'10 keer goed onthouden bij het herhalen',test:()=>Object.values(S.ld||{}).reduce((t,x)=>t+(x.hg||0),0)>=10},
  {id:'h50',e:'🧠',naam:'Sterk geheugen',uit:'50 keer goed onthouden bij het herhalen',test:()=>Object.values(S.ld||{}).reduce((t,x)=>t+(x.hg||0),0)>=50},
  {id:'zf5',e:'💡',naam:'Denkfout gevonden',uit:'5 fouten opgelost waarbij je eerst zeker was',test:()=>Object.values(S.fb||{}).filter(f=>f.opgelost&&f.zf).length>=5},
  {id:'sab',e:'🕵️',naam:'Saboteur-jager',uit:'10 Saboteurs ontmaskerd (fout in een tekst gevonden en verbeterd)',test:()=>(S.sabGoed||0)>=10},
  {id:'fb10',e:'🧹',naam:'Opruimer',uit:'10 fouten uit je foutenbank opgelost',test:()=>Object.values(S.fb).filter(f=>f.opgelost).length>=10},
  {id:'zilver4',e:'🎯',naam:'Klaar voor de check',uit:'Alle zes domeinen op zilver',test:()=>S.niv&&DOMEINEN.every(d=>domB(S.niv,d.id)>=80)},
  {id:'dip1',e:'🎓',naam:'Eerste diploma',uit:'Een niveautoets gehaald',test:()=>Object.keys(S.diplomas).length>=1},
  {id:'alle',e:'🏆',naam:'Economisch vaardig',uit:'Niveautoets van Niveau 9 gehaald',test:()=>!!S.diplomas[9]}
];
function badgesBijwerken(){ BADGES.forEach(b=>{ if(!S.badges.includes(b.id)&&b.test()){ S.badges=S.badges.concat([b.id]); setTimeout(()=>melding(`${b.e} Badge: ${b.naam}`),600) } }) }

// ===== Tweelingvragen (regel 12-12): dezelfde vraag in een andere vorm (open, meerkeuze) of met andere keuzes is hetzelfde item =====
// Twee sleutels: (1) leerdoel + de gegenereerde opgave (it.v), los van vorm en extra tips; (2) leestekst + vraagtekst + goed antwoord,
// voor dezelfde vraag in een ander leerdoel. Een spiegelvraag heeft een andere opgave en blijft een ander item.
function tweelingSleutels(it){ if(!it) return [];
  const schoon=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').toLowerCase().replace(/\s+/g,' ').trim(), uit=[];
  if(it.ld&&it.v!==undefined){ let v; try{ v=JSON.stringify(it.v) }catch(e){} if(v&&v!=='{}'&&v!=='null') uit.push(it.ld+'#'+v) }
  const vr=schoon(it.vorm==='sab'?it.sab&&it.sab.intro:it.vorm==='koppel'?it.kvraag:it.vorm==='tik'?it.tik&&it.tik.vraag:it.vorm==='volgorde'?it.vvraag:it.vraag);
  const goed=(it.opties||[]).filter(o=>o.goed).map(o=>o.t)[0], antw=schoon(it.antw!=null&&it.antw!==''&&typeof it.antw!=='object'?it.antw:goed);
  if(vr&&antw&&!['koppel','volgorde','tik','sab'].includes(it.vorm)) uit.push(schoon(it.tekst).slice(0,80)+'|'+vr+'|'+antw);   // bij koppel, volgorde, tik en sab zegt de opdrachtzin alleen niet genoeg
  if(it.vorm==='tik'&&it.tik&&vr){ const w=(it.tik.woorden||[]).map(String), g=[].concat(it.tik.goed==null?[]:it.tik.goed);   // zelfde tikvraag = zelfde opdracht, zelfde woorden en dezelfde goede woorden (24-12). Op de woorden zelf en niet op hun plek: een geschudde luistervraag blijft dezelfde, twee zinnen met de goede op plek 0 zijn verschillend
    uit.push('tik|'+vr+'|'+w.slice().sort().join(' ')+'|'+g.map(i=>w[i]==null?String(i):w[i]).sort().join(' ')) }
  // zelfde vraagtekst en zelfde goede antwoord in hetzelfde leerdoel = zelfde vraag, welke vorm of keuzes er ook bij staan
  const nrm=t=>(t!=null&&typeof t==='object'?JSON.stringify(t):String(t==null?'':t)).replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').toLowerCase().replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim();
  const q=it.sab?nrm('sab '+(it.sab.intro||'')+' '+(it.sab.fw||'')):nrm(it.vraag||it.v), gd=nrm(it.antw!=null?it.antw:(it.opties||[]).filter(o=>o.goed).map(o=>o.t).join(' '));
  if(it.ld&&q.length>=6&&gd) uit.push('q:'+it.ld+'|'+q+'|'+gd);
  if(it.v&&it.v.kern) uit.push('kern|'+it.v.kern);   // vak kan zelf zeggen waar de vraag over gaat (bijv. begrip in twee richtingen)
  return uit }
// Is het item een tweeling van een vraag die net geweest is (gehad = lijst sleutels)? Dan opnieuw maken: zelfde leerdoel en vorm, andere opgave.
function geenTweeling(it,gehad,n){ if(!it||it.bron==='spiegel'||!gehad||!gehad.length) return it;
  const tw=x=>tweelingSleutels(x).some(k=>gehad.includes(k));
  for(let i=0;i<(n||20)&&tw(it);i++){
    try{ const x=maakItem(it.ld,{trede:it.trede,vorm:it.vorm,bron:it.bron}); if(it.leeropdracht) x.leeropdracht=it.leeropdracht; it=x }catch(e){ break } }
  return it }
// Een lijst (toets, oefentoets, meting) zonder tweelingen: een tweeling wordt een nieuw item van hetzelfde leerdoel en dezelfde vorm
function zonderTweelingen(items,gehad){ const g=(gehad||[]).slice();
  return items.map(it=>{ if(!it) return it; let x=it;
    for(let i=0;i<40&&tweelingSleutels(x).some(k=>g.includes(k));i++){ try{ const n=maakItem(it.ld,{trede:it.trede||3,vorm:it.vorm,bron:it.bron}); if(n.vorm===it.vorm) x=n }catch(e){ break } }
    for(let i=0;i<40&&tweelingSleutels(x).some(k=>g.includes(k));i++){ try{ x=maakItem(it.ld,{trede:it.trede||3,bron:it.bron}) }catch(e){ break } }
    g.push(...tweelingSleutels(x)); return x }) }

// ===== Voortgangsgrafieken (huisstijlkleuren): ringen, donuts en het onderdelenwiel =====
function boog(cx,cy,r,a0,a1){ // a in graden, 0 = boven, met de klok mee
  const p=a=>[cx+r*Math.sin(a*Math.PI/180), cy-r*Math.cos(a*Math.PI/180)];
  const [x0,y0]=p(a0),[x1,y1]=p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}
// concentrische ringen (totaaloverzicht): vals [{b,k,label}]
function ringenSvg(vals,midden){
  const S0=230,c=S0/2; let o='';
  vals.forEach((v,i)=>{ const r=c-14-i*19;
    o+=`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--ring)" stroke-width="13"/>`;
    if(v.b>0) o+=`<path d="${boog(c,c,r,0,Math.min(359.9,3.6*v.b))}" fill="none" stroke="${v.k}" stroke-width="13" stroke-linecap="round"/>`;
  });
  o+=`<text x="${c}" y="${c+4}" text-anchor="middle" class="ringgetal">${esc(midden)}</text>`;
  return `<svg class="ringen" viewBox="0 0 ${S0} ${S0}" role="img" aria-label="Totaaloverzicht">${o}</svg>`;
}
function donutSvg(b,k,klein=false){
  const S0=klein?90:130,c=S0/2,r=c-12,sw=klein?11:15;
  return `<svg class="donut" viewBox="0 0 ${S0} ${S0}" role="img" aria-label="${b}%"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--ring)" stroke-width="${sw}"/>${b>0?`<path d="${boog(c,c,r,0,Math.min(359.9,3.6*b))}" fill="none" stroke="${k}" stroke-width="${sw}" stroke-linecap="round"/>`:''}<text x="${c}" y="${c+(klein?6:8)}" text-anchor="middle" class="donutgetal" style="font-size:${klein?19:26}px">${b}%</text></svg>`;
}
// onderdelenwiel: taartpunten = onderdelen, ringen = het laagste niveau (binnen) t/m het hoogste (buiten)
function wielSvg(dom,huidig){
  const subs=SUBDOMEINEN[dom]; const k=DOM[dom].k; const m=subs.length; const W=520,c=W/2, r0=48, dr=Math.floor(196/NIVEAUS.length), gap=3;
  let o='';
  subs.forEach((s,i)=>{
    const a0=i*360/m+gap/2, a1=(i+1)*360/m-gap/2;
    for(let n=NIV_LAAG;n<=nivPlafond();n++){
      const ri=r0+(n-NIV_LAAG)*dr, ro=ri+dr-2; const b=subB(n,dom,s.id);
      const p=a=>[c+Math.sin(a*Math.PI/180),-Math.cos(a*Math.PI/180)];
      const [sx,sy]=p(a0),[ex,ey]=p(a1); const gr=a1-a0>180?1:0;
      const d=`M${(c+ (sx-c)*ri).toFixed(1)} ${(c+sy*ri).toFixed(1)} A${ri} ${ri} 0 ${gr} 1 ${(c+(ex-c)*ri).toFixed(1)} ${(c+ey*ri).toFixed(1)} L${(c+(ex-c)*ro).toFixed(1)} ${(c+ey*ro).toFixed(1)} A${ro} ${ro} 0 ${gr} 0 ${(c+(sx-c)*ro).toFixed(1)} ${(c+sy*ro).toFixed(1)} Z`;
      const op = b===null?0: b>=DREMPEL?1: b>=50?.62: b>0?.32:.1;
      const fill = b===null?'var(--ring-leeg)':k;
      o+=`<path d="${d}" fill="${fill}" fill-opacity="${b===null?1:Math.max(op,.1)}" stroke="${n===huidig?'var(--ink)':'none'}" stroke-width="${n===huidig?1.5:0}" class="wielcel" data-sub="${s.id}" data-n="${n}" onclick="go('domein',{dom:'${dom}',niv:${n},sub:'${s.id}'})"><title>${esc(s.naam)} · Niveau ${n}${b===null?' (geen opgaven)':': '+b+'%'}</title></path>`;
    }
    const am=(a0+a1)/2, rl=r0+NIVEAUS.length*dr+18, lx=c+rl*Math.sin(am*Math.PI/180), ly=c-rl*Math.cos(am*Math.PI/180);
    const anchor=Math.abs(lx-c)<20?'middle':lx>c?'start':'end';
    o+=`<text x="${lx.toFixed(1)}" y="${(ly+5).toFixed(1)}" text-anchor="${anchor}" class="wiellabel">${esc(s.naam)}</text>`;
  });
  o+=`<circle cx="${c}" cy="${c}" r="${r0-6}" fill="var(--kaart)" stroke="var(--lijn)"/><text x="${c}" y="${c-4}" text-anchor="middle" class="wielmidden">Niveau</text><text x="${c}" y="${c+22}" text-anchor="middle" class="wielmidden groot">${huidig||'–'}</text>`;
  return `<svg class="wiel" viewBox="-130 -10 ${W+260} ${W+20}" role="img" aria-label="Voortgang per onderdeel en niveau">${o}</svg>`;
}

// ===== Economie op Niveau · de thema's en de vragenbank-motor =====
// Bron: SLO, conceptkerndoelen Mens en maatschappij onderbouw vo, 27A (economisch systeem) en 27B (keuzes en gevolgen). Zie BRONNEN.md.
// Zelfde motor als Digitaal en Burgerschap op Niveau; alleen de thema's, NIET_SAMEN, OOK_GOED, ALGEMEEN en EIGEN_KERN zijn eigen.
// Elk thema hoort bij één domein (K, G, M, W, O, I) en loopt van niveau 7 tot en met 9. Per niveau maakt de motor drie leerdoelen:
// kennis, begrippen en begrippen invullen. De rekenvragen maakt b8-generatoren.js.
const TEKSTEN = [];   // (taal-app: leesteksten) hier niet gebruikt, wel verwacht door de controlescripts
const ODD = (a,n,r,uit=[]) => { const s=new Set(uit.map(x=>String(x).toLowerCase())); const o=[]; for(const x of r.shuffle(a)){ const k=String(x).toLowerCase(); if(!s.has(k)){ s.add(k); o.push(x) } if(o.length>=n) break } return o };
const Cap = s => /^één\b/.test(s)||s.startsWith('één ')?'Eén'+s.slice(3):s.charAt(0).toUpperCase()+s.slice(1);   // aan het begin van een zin: Eén (Taaladvies)
// blinde controle 15-12: begrippen die zo dicht bij elkaar liggen dat ze nooit samen als keuze of koppelpaar mogen staan
// (anders zijn er twee goede antwoorden)
const NIET_SAMEN = [['welvaart','welzijn'],['schaarste','keuze'],['rente','rendement'],['sparen','buffer'],['schuld','lening'],['lening','krediet'],['inkomen','loon'],['brutoloon','loon'],['nettoloon','loon'],
  ['concurrentie','volledige mededinging'],['monopolie','marktmacht'],['oligopolie','marktmacht'],['kartel','prijsafspraak'],['omzet','winst'],['kosten','vaste kosten'],['kosten','variabele kosten'],['btw','belasting'],['btw','indirecte belasting'],['accijns','indirecte belasting'],['inkomstenbelasting','directe belasting'],['accijns','btw'],
  ['uitkering','sociale zekerheid'],['volksverzekering','sociale zekerheid'],['werknemersverzekering','sociale zekerheid'],['bijstand','uitkering'],['bijstand','sociale voorziening'],['AOW','volksverzekering'],['invoerrechten','protectionisme'],['economische groei','bbp'],['extern effect','negatief extern effect'],['collectief goed','collectieve voorziening'],['chartaal geld','contant geld'],['prijsdiscriminatie','korting'],['nudge','standaardkeuze'],['begroting','budget'],['consument','klant']];
const botst = (a,b) => NIET_SAMEN.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));
// bij zelf intypen ook goed (zelfde betekenis, zelfde beginletter)
const OOK_GOED = {goed:['goederen'],toeslag:['toeslagen'],quotum:['quota','quotums'],handelsoorlog:['handelsoorlogen'],multinational:['multinationals'],bankrun:['bankruns'],'dark pattern':['dark patterns'],'primaire sector':['primaire sectoren'],'secundaire sector':['secundaire sectoren'],'tertiaire sector':['tertiaire sectoren'],'informele sector':['informele sectoren'],btw:['omzetbelasting'],bbp:['bruto binnenlands product'],'vaste lasten':['vaste last'],zzp:['zzp-er','zelfstandige'],invoerrechten:['invoerrecht','importheffing'],import:['invoer'],export:['uitvoer'],accijns:['accijnzen'],'algemene voorwaarden':['algemene voorwaarde']};
// en de vorm zonder trema/accent of zonder koppelteken (op een telefoon typ je die vaak niet)
const zonderTekens = w => { const z=w.normalize('NFD').replace(/[\u0300-\u036f]/g,''); return [...new Set([z,w.replace(/-/g,' '),z.replace(/-/g,' '),w.replace(/-/g,'')])].filter(x=>x!==w) };
const ookGoed = w => (OOK_GOED[w]||[]).concat(zonderTekens(w));
const metPunt = s => /[.?!]$/.test(s)?s:s+'.';
// uitleg bij een foute begripskeuze: wat het gekozen begrip wél betekent (hooguit 20 woorden, zie controleer.js)
// uitleg vooraf bij een begrippen-leerdoel: de begrippen die op dit niveau nieuw zijn (hooguit 8); zijn dat er minder dan 2, dan de gevraagde
// checkronde 17-12: de vragen gaan over precies de begrippen die in de uitleg vooraf staan
const recentPool = (lijst,n) => { const s=lijst.map((b,i)=>[b,i]).sort((x,y)=>(y[0][2]-x[0][2])||(x[1]-y[1])).map(x=>x[0]);
  const k=Math.max(4,s.filter(b=>b[2]>=n-1).length); return s.slice(0,Math.min(8,k)) };
const kortLijst = lijst => lijst.map(b=>b[0]).join(', ');
// het goede antwoord mag niet opvallen door zijn lengte: meestal zit er minstens één foute keuze bij die even lang of langer is
const evenLang = (lijst,n,r) => { const l=lijst.filter(x=>x.length>=n); if(!l.length||r.ja(.15)) return lijst; const een=r.pick(l); return [een].concat(ODD(lijst.filter(x=>x!==een),2,r)) };
// keuring 16 (23-12): per niveau krijgt een begrip één vraagvorm (Wat betekent X? of Welk begrip hoort hierbij?); op het volgende
// niveau de andere. De kern zorgt dat een ronde hetzelfde begrip maar één keer vraagt, ook niet als typvraag of gewone vraag.
// Is er in die vorm geen foute keuze die even lang is, dan de andere vorm: anders valt het goede antwoord op door zijn lengte.
const betekenisVorm = (b,n,ander) => { const v=([...b[0]].reduce((a,c)=>a+c.charCodeAt(0),0)+n)%2===0, kan=bet=>ander.some(x=>x[bet?1:0].length>=b[bet?1:0].length);
  return kan(v)||!kan(!v)?v:!v };
const begripKern = w => 'begrip '+w.toLowerCase();
// Waar gaat een gewone vraag over? Keuring 16 (23-12, r3): een vraag die een begrip toetst, krijgt dezelfde kern als dat begrip,
// zodat ze nooit samen in een ronde komen. Volgorde: vraag naar het begrip zelf ('Wat is een router?'), het begrip als antwoord,
// het begrip in het antwoord, het begrip in de vraag (het moeilijkste begrip eerst).
// ALGEMEEN = woorden die in veel vragen langskomen zonder dat de vraag erover gaat: die tellen alleen in de eerste twee gevallen.
const ALGEMEEN = new Set(['prijs','geld','consument','producent','loon','winst','kosten','omzet','markt','belasting','inkomen','lening','rente','sparen','overheid','vraag','aanbod','import','export','reclame','goed','dienst','schuld','werknemer','werkgever','welvaart']);
const EIGEN_KERN = [];   // vragen over hetzelfde zonder dat het begrip erin staat: [/stukje van de vraag/, 'begrip x']
const heeftWoord = (zin,w) => new RegExp('(^|[^\\p{L}\\p{N}])'+w.toLowerCase().replace(/[^\p{L}\p{N} -]/gu,'')+"(s|en|'s)?($|[^\\p{L}\\p{N}])",'u').test(zin);
function vraagKern(t,q){ const kaal=x=>String(x||'').replace(/<[^>]+>/g,'').toLowerCase(), v=kaal(q.vraag), g=kaal(q.goed);
  const eigen=EIGEN_KERN.find(([re])=>re.test(v)); if(eigen) return eigen[1];
  const zelf=g.replace(/^(met|naar|uit|in|op|bij) /,'').replace(/^(een|het|de|je|mijn) /,'').replace(/[.?!]$/,'');
  const lijst=t.begrippen.slice().sort((a,b)=>b[2]-a[2]||b[0].length-a[0].length), kies=f=>lijst.find(b=>f(b[0].toLowerCase()));
  const smal=w=>!ALGEMEEN.has(w), b=kies(w=>['','een ','het ','de ','je '].some(l=>['is','zijn','doet','betekent'].some(d=>v.startsWith(`wat ${d} ${l}${w}`)&&/^[ ?]/.test(v.slice(`wat ${d} ${l}${w}`.length)))))
    ||kies(w=>w===zelf)||kies(w=>smal(w)&&heeftWoord(g,w))||kies(w=>smal(w)&&heeftWoord(v,w));
  return b?begripKern(b[0]):undefined }
// de kern van een volgorde-, aantik- of verbetervraag; zie kern.js
const vormKern = (t,soort,x) => vraagKern(t,soort==='sab'?{vraag:x.fw,goed:x.juist}:{vraag:x.vraag,goed:''});
const begripBetekent = x => `${Cap(x[0])}: ${metPunt(x[1])}`;
// meerkeuze-leerdoel: maak(r) geeft {vraag, goed, fout:[...], uitleg}
function MC(def){
  const d=Object.assign({
    gen:r=>{ const v=def.maak(r); v.fout=ODD(v.fout,3,r,[v.goed]); return v },
    vraag:v=>v.vraag,
    opties:v=>[[v.goed,true]].concat(v.fout.map(f=>{ const e=v.ffb&&v.ffb[f]; return [f,false,e?e[0]:(v.fb||''),e&&e[1]?e[1]:(def.tag||'')] })),
    goedUitleg:v=>v.uitleg||''
  },def);
  return L(d);
}
// één regel uit een vragenlijst: 'niveau | vraag | goed | fout | fout | fout | uitleg'
// Een foute keuze mag een eigen uitleg en denkfout hebben, net als bij Taal: 'fout § uitleg bij deze keuze § denkfout'.
function leesRegel(regel){ const d=regel.split('|').map(x=>x.trim()); const niv=+d[0]; const uitleg=d.pop(); const [vraag,goed,...fr]=d.slice(1);
  const ffb={}; const fout=fr.map(x=>{ const [t,fb,tag]=x.split('§').map(y=>(y||'').trim()); if(fb) ffb[t]=[fb,tag||'']; return t });
  return {niv,vraag,goed,fout,uitleg,ffb} }
const leesLijst = t => String(t||'').split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('//')).map(leesRegel);

// De thema's. kern = wat je moet weten (staat op het themascherm), begrippen = [begrip, betekenis, vanaf niveau].
// kd = de kerndoelen en eindtermen waar het thema bij hoort.
const THEMAS = [];
const TH = {};
function thema(t){ t.tot=Math.min(t.tot,NIV_OPEN); t.nr=THEMAS.length+1; t.vragen=[]; t.volg=[]; t.tik=[]; t.sab=[]; t.begrippen=t.begrippen||[]; THEMAS.push(t); TH[t.id]=t; return t }
// tag = de denkfout bij foute keuzes die zelf geen denkfout noemen ('fout § uitleg'); achter de uitleg van de vraag mag een eigen denkfout staan
function vragen(id,lijst,tag,sit){ const l=leesLijst(lijst); l.forEach(q=>{ const [u,eigen]=q.uitleg.split('§').map(x=>x.trim()); q.uitleg=u;
  Object.values(q.ffb).forEach(e=>{ if(!e[1]) e[1]=eigen||tag||'begrip' }); if(sit) q.sit=true }); TH[id].vragen.push(...l) }
// situatievragen: hetzelfde, maar dan een situatie waarin de leerling het begrip toepast
const situaties = (id,lijst,tag) => vragen(id,lijst,tag,true);
// andere vraagvormen (b7-vormen.js): volgorde, aantikken en De Saboteur
const regels = t => String(t||'').split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('//')).map(x=>x.split('|').map(y=>y.trim()));
function volgordes(id,lijst){ for(const [n,vraag,delen,uitleg] of regels(lijst)) TH[id].volg.push({niv:+n,vraag,delen:delen.split('>').map(x=>x.trim()),uitleg}) }
function tikken(id,lijst){ for(const [n,vraag,w,uitleg] of regels(lijst)){ const ws=w.split(';').map(x=>x.trim());
  TH[id].tik.push({niv:+n,vraag,woorden:ws.map(x=>x.replace(/^\*/,'')),goed:ws.map((x,i)=>x.startsWith('*')?i:-1).filter(i=>i>=0),uitleg}) } }
function saboteurs(id,lijst){ for(const [n,intro,z,verb,uitleg] of regels(lijst)){ const zs=z.split(';').map(x=>x.trim()), fout=zs.findIndex(x=>x.startsWith('*'));
  const vrij=verb.startsWith('~'), opts=verb.replace(/^~/,'').split('/').map(x=>x.trim()).filter(Boolean);
  TH[id].sab.push({niv:+n,intro,stappen:zs.map(x=>x.replace(/^\*/,'')),fout,juist:opts[0],alt:opts.slice(1),vrij,fw:zs[fout].replace(/^\*/,''),uitleg,vraag:/^\d/.test(opts[0])?'Hoe moet het wel? Schrijf het goede getal op.':'Hoe moet het wel? Schrijf het goede woord of de goede woordgroep op.'}) } }
// begrippen die je goed kunt intypen: hooguit drie woorden, alleen letters
const typbaar = b => /^[\p{L}][\p{L} '\-]*$/u.test(b[0]) && b[0].split(' ').length<=3 && !/ en /.test(b[0]);   // geen paren als 'progressief en conservatief'

// Maakt de leerdoelen van alle thema's (na het inlezen van alle vragen, in b9-leerdoelen.js).
function themaLeerdoelen(t){
  for(let n=t.van;n<=t.tot;n++){
    const alle=t.vragen.filter(q=>q.niv<=n);
    let pool=alle.filter(q=>q.niv>=n-3); if(pool.length<6) pool=alle;
    // niveau-pool (ronde 9, zoals N&T): eigen niveau telt 8 keer, het niveau eronder 2 keer, ouder 1 keer.
    // Zo krijgt een leerling die een niveau stijgt vooral nieuwe vragen; oudere komen af en toe terug.
    const gewogen=[]; for(const q of pool) for(let i=q.niv===n?8:q.niv===n-1?2:1;i>0;i--) gewogen.push(q);
    // andere vormen vanaf hun eigen niveau; nieuw op dit niveau telt dubbel
    // checkronde 17-12: in het vo (niveau 7+) geen tik-, volgorde- of verbetervragen uit groep 3-5 (niveau 1-3), die zijn te kinderachtig.
    // Is er in het vo niets van niveau 4 of hoger, dan vervalt die vorm op dit niveau.
    const kies=l=>{ const a=l.filter(x=>x.niv<=n&&(n<7||x.niv>=4)); return a.concat(a.filter(x=>x.niv===n)) };
    const vo=kies(t.volg), ti=kies(t.tik), sa=kies(t.sab);
    if(pool.length) MC(Object.assign({id:`${t.id}.${n}`,niv:n,dom:t.dom,sub:t.id,tv:t.nr,naam:t.naam,
      uitleg:t.kern.join(' '),
      maak:r=>{ const q=r.pick(gewogen); const v={vraag:q.vraag,goed:q.goed,fout:q.fout.slice(),uitleg:q.uitleg,ffb:q.ffb}, kern=vraagKern(t,q); if(kern) v.kern=kern;
        if(vo.length) v.vo=r.pick(vo); if(ti.length) v.ti=r.pick(ti)   /* vraag.js schudt de woorden */; if(sa.length) v.sa=r.pick(sa); return v },
      // na het antwoord: de uitleg bij de vorm die de leerling kreeg
      goedUitleg:(v,it)=>{ const vorm=it&&it.vorm;
        if(vorm==='volgorde') return v.vo.uitleg;   // de goede volgorde zelf toont de app al (uitwerking)
        if(vorm==='tik') return v.ti.uitleg;
        return v.uitleg||'' }},
      vo.length?{volg:v=>({vraag:v.vo.vraag,delen:v.vo.delen})}:{},
      ti.length?{tik:v=>({vraag:v.ti.vraag,woorden:v.ti.woorden,goed:v.ti.goed})}:{},
      sa.length?{sab:v=>v.sa}:{}));
    const bg=t.begrippen.filter(b=>b[2]<=n&&!(b[3]<n));   // b[3]: tot welk niveau (eenvoudige begrippen voor groep 3-5)
    // begrippen die het thema-leerdoel zelf al vraagt ("Wat betekent X?") niet nog eens als begripvraag
    const gevraagd=f=>new Set(t.vragen.filter(f).map(q=>{ const m=String(q.vraag).match(/^Wat (?:betekent|is|zijn) (?:het |de |een |je )?'?([^'?(]+?)'?\s*(?:\([^)]*\))?\??$/i); return m?m[1].toLowerCase():'' }).filter(Boolean));
    const alGevraagd=gevraagd(q=>q.niv<=n+1), buurGevraagd=gevraagd(q=>q.niv>=n-1&&q.niv<=n+1);
    const bgVraag=bg.filter(b=>!alGevraagd.has(b[0].toLowerCase())), bgBuur=bg.filter(b=>!buurGevraagd.has(b[0].toLowerCase()));
    // checkronde 17-12: te weinig over? Sla dan in elk geval de begrippen over die op dit niveau of een niveau ernaast al gevraagd worden.
    // Vanaf groep 7 (niveau 5) vervalt de begrippenvraag als er dan geen 2 begrippen overblijven: het thema-leerdoel vraagt ze al.
    const bgPool=recentPool(bgVraag.length>=2?bgVraag:bgBuur.length>=2?bgBuur:bg,n);
    if(bg.length>=4&&(n<5||bgBuur.length>=2)) MC({id:`${t.id}.${n}b`,niv:n,dom:t.dom,sub:t.id,tv:t.nr,naam:(n<=2?'Woorden: ':'Begrippen: ')+(/^(Internet)\b/.test(t.naam)?t.naam:t.naam.charAt(0).toLowerCase()+t.naam.slice(1)),flits:true,
      // twijfellijst 15-12 (eigenaar): alleen de begrippen noemen die op dit niveau echt gevraagd worden
      uitleg:(n<=2?'Woorden':'Begrippen')+' bij dit thema: '+kortLijst(bgPool)+'.',
      maak:r=>{ const b=r.pick(bgPool), ander=bg.filter(x=>x!==b&&!botst(x[0],b[0]));   // ronde 14-12: ook bij 2 of 3 overgebleven begrippen alleen die vragen (minder bijna-dubbel)
        // uitleg per foute keuze (verbeterronde 8): laat zien wat het verkeerd gekozen begrip wél betekent
        return betekenisVorm(b,n,ander) ? {kern:begripKern(b[0]),vraag:`Wat betekent <b>${b[0]}</b>?`,goed:Cap(b[1]),fout:evenLang(ander.map(x=>Cap(x[1])),b[1].length,r),uitleg:`${Cap(b[0])}: ${metPunt(b[1])}`,
              ffb:Object.fromEntries(ander.map(x=>[Cap(x[1]),[`Dat is de uitleg bij ${x[0]}. Je zoekt ${b[0]}.`,'begrip']]))}
          : {kern:begripKern(b[0]),vraag:`${n<=2?'Welk woord hoort hierbij?':'Welk begrip past bij deze uitleg?'}<br><i>${metPunt(Cap(b[1]))}</i>`,goed:b[0],fout:evenLang(ander.map(x=>x[0]),b[0].length,r),uitleg:`${Cap(b[0])}: ${metPunt(b[1])}`,
              ffb:Object.fromEntries(ander.map(x=>[x[0],[begripBetekent(x),'begrip']]))} },
      koppel:(v,r)=>{ const ks=[]; for(const x of r.shuffle(bg)){ if(ks.length<4&&!ks.some(y=>botst(x[0],y[0]))) ks.push(x) } return {vraag:n<=2?'Wat hoort bij elkaar?':'Koppel elk begrip aan de goede uitleg.',paren:ks.map(x=>[x[0],Cap(x[1])])} },
      // bij koppelen gaat de uitleg over de paren zelf; het losse begrip van de andere vormen zat niet in de vraag
      goedUitleg:(v,it)=>it&&it.vorm==='koppel'?'':v.uitleg||'', ...(n>=3?{anders:()=>t.kern.join(' ')}:{})});
    // zelf het begrip intypen (vanaf niveau 4): met de eerste letter als hulp; jonge leerlingen kiezen uit vier
    const tb=bg.filter(typbaar), tbPool=recentPool(tb,n);
    if(n>=4&&tb.length>=4) L({id:`${t.id}.${n}w`,niv:n,dom:t.dom,sub:t.id,tv:t.nr,naam:'Begrippen invullen: '+(/^(Internet)\b/.test(t.naam)?t.naam:t.naam.charAt(0).toLowerCase()+t.naam.slice(1)),
      uitleg:'Begrippen bij dit thema: '+kortLijst(tbPool)+'.',
      // afleiders eerst uit dezelfde nieuwe begrippen (anders is het goede antwoord vaak het langste woord)
      gen:r=>{ const b=r.pick(tbPool), mag=x=>x!==b&&!botst(x[0],b[0]); let f=ODD(tbPool.filter(mag).map(x=>x[0]),3,r,[b[0]]);
        if(f.length<3) f=f.concat(ODD(bg.filter(mag).map(x=>x[0]),3-f.length,r,[b[0]].concat(f))); return {b,fout:f,kern:begripKern(b[0])} },
      alt:v=>ookGoed(v.b[0]),
      vraag:v=>`Welk begrip past bij deze uitleg?<br><i>${metPunt(Cap(v.b[1]))}</i><br><span class="zacht klein letterhint">Het begint met de letter <b>${v.b[0].charAt(0).toUpperCase()}</b>.</span>`,
      antw:v=>v.b[0],
      opties:v=>[[v.b[0],true]].concat(v.fout.map(f=>{ const x=bg.find(y=>y[0]===f); return [f,false,x?begripBetekent(x):'',x?'begrip':''] })),
      goedUitleg:v=>`${Cap(v.b[0])}: ${metPunt(v.b[1])}`});
  }
}

// ---------------- Kiezen en kopen (K) ----------------
thema({id:'keuzes',dom:'K',naam:'Schaarste en keuzes',ic:'⚖️',van:7,tot:9,kd:'vo 27B',
  kern:['Je hebt meer wensen dan middelen. Dat heet schaarste.','Kies je het ene, dan geef je iets anders op.','Mensen kiezen niet altijd met hun verstand. Gevoel en gewoonte tellen mee.','Wat goed is voor jou, kan slecht zijn voor de hele groep.'],
  begrippen:[['schaarste','je hebt minder middelen dan je nodig hebt voor al je wensen',7],['basisbehoefte','iets wat je nodig hebt om te leven',7],['goed','product dat je kunt vastpakken',7],['dienst','werk dat iemand voor een ander doet',7],['prioriteit','wat voor jou het eerst komt',7],['zelfvoorziening','iets zelf maken in plaats van het te kopen',7],
   ['alternatieve kosten','opbrengst van de beste keuze die je niet maakt',8],['impulsaankoop','iets kopen zonder plan, op gevoel',8],['rationeel kiezen','voordelen en nadelen tegen elkaar afwegen',8],['budgetlijn','lijn met alles wat je van twee producten kunt betalen',8],['collectief belang','voordeel voor de hele groep',8],['eigenbelang','voordeel voor alleen jezelf',8],
   ['sociaal dilemma','ieder kiest voor zichzelf en samen is iedereen slechter af',9],['meeliftersgedrag','profiteren zonder zelf mee te betalen',9],['verzonken kosten','uitgaven die je niet meer kunt terugkrijgen',9],['nudge','duwtje dat je keuze stuurt en je vrij laat',9],['anker','eerste getal waarmee je al het volgende vergelijkt',9],['marginaal','over één extra stuk of stap',9]]});
thema({id:'kopen',dom:'K',naam:'Slim kopen',ic:'🛍️',van:7,tot:9,kd:'vo 27A · vo 27B',
  kern:['Reclame wil dat je koopt. Vergelijk daarom prijzen en bronnen.','Bij een koop horen rechten en plichten, voor de koper en de verkoper.','Online heb je meestal 14 dagen bedenktijd.','Een product moet zo lang werken als je redelijk mag verwachten.'],
  begrippen:[['consument','iemand die koopt voor eigen gebruik',7],['producent','iemand die goederen of diensten maakt',7],['commerciële reclame','boodschap om een product te verkopen',7],['ideële reclame','boodschap voor een goed doel of beter gedrag',7],['kassabon','papier of bericht dat bewijst wat je kocht',7],['merk','naam of logo waaraan je een product herkent',7],
   ['koopovereenkomst','afspraak waarbij de een levert en de ander betaalt',8],['bedenktijd','dagen waarin je een aankoop op afstand mag terugdraaien',8],['doelgroep','de klanten op wie een bedrijf zich richt',8],['marketingmix','product, prijs, plaats en promotie samen',8],['promotie','reclame en acties om meer te verkopen',8],['garantie','belofte dat een kapot product wordt hersteld of vervangen',8],
   ['dark pattern','websiteontwerp dat je misleidt',9],['prijsdiscriminatie','klanten betalen verschillende bedragen voor hetzelfde',9],['misleidende reclame','boodschap met onjuiste informatie om te verkopen',9],['bewijslast','de plicht om aan te tonen wat er is gebeurd',9],['opzegtermijn','periode tussen stoppen aanvragen en echt stoppen',9],['algemene voorwaarden','vaste regels van een bedrijf die bij elk contract horen',9]]});
// ---------------- Geld en bank (G) ----------------
thema({id:'rondkomen',dom:'G',naam:'Rondkomen',ic:'🧾',van:7,tot:9,kd:'vo 27B',
  kern:['Met een begroting zie je vooraf of je geld genoeg is.','Vaste lasten komen steeds terug. Een buffer is voor onverwachte kosten.','Met een verzekering deel je een groot risico met anderen.','Wacht bij schulden niet af, maar vraag snel hulp.'],
  begrippen:[['begroting','plan van je inkomsten en uitgaven',7],['vaste lasten','uitgaven die elke periode terugkomen',7],['incidentele uitgave','grote aankoop die je af en toe doet',7],['buffer','spaargeld voor onverwachte kosten',7],['tekort','je geeft meer uit dan er binnenkomt',7],['overschot','er blijft geld over',7],
   ['premie','bedrag dat je betaalt om verzekerd te zijn',8],['eigen risico','deel van de schade dat je zelf betaalt',8],['polis','bewijs van je verzekering',8],['reserveren','elke maand geld opzijzetten voor later',8],['aansprakelijkheid','je moet betalen voor schade aan een ander',8],['automatische incasso','een bedrijf schrijft een bedrag zelf van je rekening af',8],
   ['solidariteit','gezonde en zieke mensen betalen samen',9],['moreel wangedrag','slordiger worden omdat je verzekerd bent',9],['averechtse selectie','vooral mensen met een grote kans op schade doen mee',9],['vermogen','wat iemand echt bezit als alle leningen eraf zijn',9],['schuldhulpverlening','steun van de gemeente bij grote betalingsproblemen',9],['aanmaning','brief dat je nog steeds moet betalen',9]]});
thema({id:'bank',dom:'G',naam:'Betalen, sparen en lenen',ic:'🏦',van:7,tot:9,kd:'vo 27A · vo 27B',
  kern:['Geld is een ruilmiddel, een rekenmiddel en een spaarmiddel.','Wie spaart, krijgt rente. Wie leent, betaalt rente.','Door inflatie kun je met hetzelfde bedrag minder kopen.','Meer kans op winst betekent meestal ook meer risico.'],
  begrippen:[['giraal geld','tegoed op een bankrekening',7],['chartaal geld','munten en biljetten',7],['rente','vergoeding voor het lenen of sparen van geld',7],['aflossen','een lening terugbetalen',7],['saldo','bedrag dat op je rekening staat',7],['ruilmiddel','functie van geld bij het betalen',7],
   ['inflatie','gemiddelde stijging van de prijzen',8],['koopkracht','hoeveel goederen en diensten je van je inkomen kunt betalen',8],['hypotheek','lening met een huis als zekerheid',8],['onderpand','bezit dat de bank mag verkopen als jij niet betaalt',8],['rente op rente','ook over eerdere spaaropbrengst krijg je een vergoeding',8],['achteraf betalen','nu kopen en later het geld overmaken',8],
   ['aandeel','bewijs dat je mede-eigenaar bent van een bedrijf',9],['obligatie','lening aan een bedrijf of overheid',9],['dividend','deel van de winst voor de mede-eigenaren',9],['spreiding','je geld verdelen over verschillende beleggingen',9],['reële rente','spaaropbrengst na aftrek van de inflatie',9],['bankrun','veel klanten halen tegelijk hun geld weg',9]]});
// ---------------- Markt en prijs (M) ----------------
thema({id:'markt',dom:'M',naam:'Vraag en aanbod',ic:'📈',van:7,tot:9,kd:'vo 27A',
  kern:['Op een markt komen vragers en aanbieders samen.','Stijgt de prijs, dan willen kopers meestal minder en verkopers juist meer.','In het evenwicht is de gevraagde hoeveelheid gelijk aan de aangeboden hoeveelheid.','Veranderen vraag of aanbod, dan verandert ook de prijs.'],
  begrippen:[['markt','vragers en aanbieders van een product samen',7],['vraag','hoeveel kopers willen kopen bij een prijs',7],['aanbod','hoeveel verkopers willen verkopen bij een prijs',7],['aanbieder','iemand die iets verkoopt',7],['vrager','iemand die iets wil kopen',7],['concrete markt','plek waar kopers en verkopers elkaar echt ontmoeten',7],
   ['evenwichtsprijs','bedrag waarbij gevraagde en aangeboden hoeveelheid gelijk zijn',8],['vraaglijn','lijn die laat zien hoeveel kopers willen bij elke prijs',8],['aanbodlijn','lijn die laat zien hoeveel verkopers willen bij elke prijs',8],['vraagoverschot','kopers willen meer dan er te koop is',8],['aanbodoverschot','er is meer te koop dan kopers willen',8],['betalingsbereidheid','het hoogste bedrag dat een koper wil geven',8],
   ['substitutiegoed','product dat een ander product kan vervangen',9],['complementair goed','product dat je samen met een ander product gebruikt',9],['prijselastisch','de gevraagde hoeveelheid reageert sterk op de prijs',9],['prijsinelastisch','de gevraagde hoeveelheid reageert weinig op de prijs',9],['maximumprijs','bedrag waar een verkoper van de overheid niet boven mag',9],['consumentensurplus','verschil tussen wat een koper wil betalen en echt betaalt',9]]});
thema({id:'marktvormen',dom:'M',naam:'Concurrentie',ic:'🏪',van:7,tot:9,kd:'vo 27A',
  kern:['Bedrijven die hetzelfde verkopen, zijn concurrenten van elkaar.','Meer concurrentie zorgt vaak voor lagere prijzen en betere producten.','Een bedrijf zonder concurrenten heeft veel macht over de prijs.','De ACM controleert of bedrijven eerlijk concurreren.'],
  begrippen:[['concurrent','ander bedrijf dat dezelfde klanten wil',7],['marktaandeel','jouw deel van de totale verkoop',7],['assortiment','alle producten die een winkel verkoopt',7],['prijsvergelijking','kijken waar je het minst betaalt',7],['franchise','een eigen zaak onder de naam van een bekende keten',7],['webwinkel','bedrijf dat online verkoopt',7],
   ['monopolie','marktvorm met maar één aanbieder',8],['oligopolie','marktvorm met een paar grote aanbieders',8],['monopolistische concurrentie','veel aanbieders met producten die net iets verschillen',8],['volledige mededinging','heel veel aanbieders van precies hetzelfde product',8],['homogeen product','voor de koper precies hetzelfde bij elke aanbieder',8],['heterogeen product','in de ogen van de koper verschillend per aanbieder',8],
   ['kartel','verboden afspraak tussen bedrijven die elkaars rivaal zijn',9],['marktmacht','invloed van een bedrijf op de prijs',9],['toetredingsdrempel','iets wat het voor nieuwe bedrijven moeilijk maakt om te beginnen',9],['fusie','twee bedrijven gaan samen verder als één',9],['patent','recht om als enige een uitvinding te gebruiken',9],['netwerkeffect','een dienst wordt nuttiger als meer mensen hem gebruiken',9]]});
// ---------------- Werk en bedrijf (W) ----------------
thema({id:'werk',dom:'W',naam:'Werk en loon',ic:'👷',van:7,tot:9,kd:'vo 27A',
  kern:['Mensen werken voor een inkomen, maar ook voor contact en plezier.','Van je brutoloon gaan belasting en premies af. Je houdt je nettoloon over.','In een arbeidscontract en een cao staan afspraken over werk.','Op de arbeidsmarkt bieden mensen werk aan en vragen bedrijven werknemers.'],
  begrippen:[['werknemer','iemand die in dienst is bij een baas',7],['werkgever','iemand die personeel in dienst heeft',7],['loon','beloning voor arbeid',7],['primaire sector','landbouw, visserij en bosbouw',7],['secundaire sector','fabrieken en bouw',7],['tertiaire sector','winkels, vervoer en andere commerciële diensten',7],
   ['brutoloon','verdiende bedrag vóór aftrek van belasting en premies',8],['nettoloon','bedrag dat je echt op je rekening krijgt',8],['cao','afspraken over werk voor een hele bedrijfstak of een groot bedrijf',8],['vakbond','vereniging die opkomt voor mensen in loondienst',8],['proeftijd','eerste weken waarin beide kanten meteen mogen stoppen',8],['vacature','baan waarvoor een bedrijf iemand zoekt',8],
   ['beroepsbevolking','iedereen die werkt of werk zoekt en kan beginnen',9],['arbeidsproductiviteit','hoeveel iemand in een bepaalde tijd maakt',9],['krappe arbeidsmarkt','meer banen dan mensen die een baan zoeken',9],['frictiewerkloosheid','korte tijd zonder baan tussen twee banen in',9],['zzp','zelfstandige zonder personeel',9],['automatisering','machines en software nemen taken over',9]]});
thema({id:'bedrijf',dom:'W',naam:'Een eigen bedrijf',ic:'🏭',van:7,tot:9,kd:'vo 27A · vo 27B',
  kern:['Omzet is het geld dat binnenkomt door verkopen. Winst is omzet min kosten.','Vaste kosten blijven gelijk. Variabele kosten groeien mee met de productie.','De rechtsvorm bepaalt wie de schulden van een bedrijf moet betalen.','Op de balans staan bezittingen en schulden op één moment.'],
  begrippen:[['omzet','alles wat een bedrijf met verkopen ontvangt',7],['winst','wat overblijft als alle kosten betaald zijn',7],['verlies','de kosten zijn hoger dan de verkoopopbrengst',7],['afzet','aantal verkochte producten',7],['ondernemer','iemand met een eigen bedrijf',7],['inkoopprijs','bedrag dat een winkel zelf voor een product betaalt',7],
   ['vaste kosten','uitgaven die niet veranderen als je meer maakt',8],['variabele kosten','uitgaven die stijgen als je meer maakt',8],['brutowinst','omzet min de inkoopwaarde',8],['eenmanszaak','bedrijf met één eigenaar die zelf aansprakelijk is',8],['bv','rechtsvorm waarbij het bedrijf zelf aansprakelijk is',8],['ondernemingsplan','uitgewerkt idee voor een nieuw bedrijf',8],
   ['balans','overzicht van bezittingen en schulden op één moment',9],['resultatenrekening','overzicht van opbrengsten en kosten over een periode',9],['afschrijving','jaarlijkse waardedaling van een machine of auto',9],['break-evenpunt','aantal waarbij je geen winst en geen verlies hebt',9],['eigen vermogen','bezittingen min schulden van een bedrijf',9],['toegevoegde waarde','verkoopopbrengst min ingekochte goederen en diensten',9]]});
// ---------------- De overheid (O) ----------------
thema({id:'belasting',dom:'O',naam:'Belasting en overheid',ic:'🏛️',van:7,tot:9,kd:'vo 27A',
  kern:['Van belasting betaalt de overheid wegen, scholen, politie en veel meer.','Btw en accijns zitten al in de prijs. Inkomstenbelasting betaal je over wat je verdient.','Met belasting en subsidie stuurt de overheid ook gedrag.','Geeft de overheid meer uit dan ze ontvangt, dan is er een begrotingstekort.'],
  begrippen:[['belasting','verplichte betaling aan de overheid',7],['btw','heffing die bij bijna elke aankoop in de prijs zit',7],['gemeente','laag van de overheid die het dichtst bij je staat',7],['collectieve voorziening','iets voor iedereen dat de overheid regelt',7],['Belastingdienst','organisatie die geld int voor het Rijk',7],['ambtenaar','iemand die voor de overheid werkt',7],
   ['accijns','extra heffing op benzine, alcohol en tabak',8],['inkomstenbelasting','heffing over wat je verdient',8],['subsidie','geld van de overheid om iets te stimuleren',8],['directe belasting','heffing die je zelf aan de fiscus betaalt',8],['indirecte belasting','heffing die via de winkelprijs bij de overheid komt',8],['Prinsjesdag','dag waarop het kabinet de plannen voor volgend jaar toont',8],
   ['progressief tarief','wie meer verdient, betaalt een hoger percentage',9],['begrotingstekort','de overheid geeft in een jaar meer uit dan ze ontvangt',9],['staatsschuld','alles wat het Rijk nog moet terugbetalen',9],['collectief goed','niemand is uit te sluiten en gebruik kost een ander niets',9],['aftrekpost','bedrag waardoor je belastbaar inkomen lager wordt',9],['heffingskorting','bedrag dat van je te betalen belasting af gaat',9]]});
thema({id:'zekerheid',dom:'O',naam:'Inkomen en zekerheid',ic:'🤝',van:7,tot:9,kd:'vo 27A · vo 27B',
  kern:['Wie geen inkomen uit werk heeft, kan soms een uitkering krijgen.','Werkenden betalen premies en belasting voor de sociale zekerheid.','Inkomens zijn niet gelijk verdeeld. Belasting en uitkeringen maken de verschillen kleiner.','Over de hoogte van uitkeringen verschillen mensen van mening.'],
  begrippen:[['uitkering','geld van de overheid voor wie geen of te weinig loon heeft',7],['kinderbijslag','bijdrage voor ouders in de kosten van opvoeden',7],['toeslag','bijdrage van het Rijk aan bijvoorbeeld huur of zorg',7],['pensioen','inkomen voor later, opgebouwd tijdens het werken',7],['AOW','basisinkomen van de overheid voor ouderen',7],['huishouden','mensen die samen wonen en kosten delen',7],
   ['WW','tijdelijk inkomen als je je baan verliest',8],['bijstand','laatste vangnet als je geen ander inkomen hebt',8],['volksverzekering','sociale regeling voor iedereen die hier woont',8],['werknemersverzekering','sociale regeling voor mensen in loondienst',8],['sociale premie','verplichte bijdrage voor regelingen zoals de AOW',8],['vangnet','regeling die voorkomt dat je zonder inkomen zit',8],
   ['herverdeling','geld gaat via de overheid van hoge naar lage inkomens',9],['Lorenzcurve','lijn die de verdeling van inkomens laat zien',9],['nivelleren','inkomensverschillen kleiner maken',9],['denivelleren','inkomensverschillen groter maken',9],['armoedeval','meer werken levert nauwelijks extra geld op',9],['vergrijzing','het aandeel ouderen in de bevolking groeit',9]]});
// ---------------- Nederland en de wereld (I) ----------------
thema({id:'handel',dom:'I',naam:'Handel met de wereld',ic:'🚢',van:7,tot:9,kd:'vo 27A',
  kern:['Landen handelen, omdat niet elk land alles goed of goedkoop kan maken.','In de Europese Unie gaan goederen zonder invoerrechten de grens over.','Een invoerrecht beschermt eigen bedrijven, maar maakt producten duurder.','Een andere wisselkoers verandert de prijs van buitenlandse producten.'],
  begrippen:[['import','goederen en diensten kopen uit andere landen',7],['export','goederen en diensten verkopen aan andere landen',7],['Europese Unie','groep van 27 landen die nauw samenwerken',7],['eurozone','landen met dezelfde Europese munt',7],['doorvoer','goederen gaan via ons land naar een ander land',7],['vreemde valuta','geld uit een ander land',7],
   ['wisselkoers','prijs van een munt in een andere munt',8],['invoerrechten','heffing op producten uit het buitenland',8],['interne markt','vrij verkeer van goederen, diensten, geld en mensen in de EU',8],['globalisering','landen raken wereldwijd steeds meer met elkaar verbonden',8],['multinational','bedrijf met vestigingen in meerdere landen',8],['handelsoverschot','een land verkoopt meer aan het buitenland dan het er koopt',8],
   ['protectionisme','eigen bedrijven beschermen tegen buitenlandse concurrentie',9],['vrijhandel','kopen en verkopen tussen landen zonder belemmeringen',9],['comparatief voordeel','een land geeft minder op om iets te maken dan een ander land',9],['appreciatie','een munt wordt meer waard door vraag en aanbod',9],['quotum','grens aan de hoeveelheid die een land binnen mag',9],['handelsoorlog','landen verhogen steeds elkaars heffingen',9]]});
thema({id:'welvaart',dom:'I',naam:'Welvaart en milieu',ic:'🌱',van:7,tot:9,kd:'vo 27A · vo 27B',
  kern:['Het bbp laat zien hoeveel een land in een jaar produceert.','Brede welvaart kijkt ook naar gezondheid, natuur en vrije tijd.','Productie en consumptie kunnen schade geven aan anderen en aan het milieu.','Kringlopen en hergebruik besparen grondstoffen voor later.'],
  begrippen:[['welzijn','hoe gelukkig en gezond je je voelt',7],['duurzaam','goed voor nu en voor mensen die na ons komen',7],['recyclen','van afval nieuwe grondstof maken',7],['consumptie','goederen en diensten gebruiken',7],['fair trade','boeren krijgen betere voorwaarden, vaak met een minimumprijs',7],['grondstof','materiaal waar je een product van maakt',7],
   ['bbp','waarde van alles wat een land in een jaar produceert',8],['economische groei','de productie van een land neemt toe',8],['recessie','de economie krimpt twee kwartalen op rij',8],['extern effect','gevolg voor anderen dat niet in de prijs zit',8],['circulaire economie','systeem waarin materialen steeds opnieuw worden gebruikt',8],['ontwikkelingsland','land waar veel mensen een laag inkomen hebben',8],
   ['brede welvaart','inkomen, gezondheid, natuur en veiligheid samen',9],['conjunctuur','golfbeweging in de groei van de economie',9],['emissiehandel','bedrijven kopen en verkopen rechten om uit te stoten',9],['bbp per hoofd','waarde van de productie gedeeld door het aantal inwoners',9],['informele sector','werk dat niet bij de overheid bekend is',9],['greenwashing','een bedrijf doet zich groener voor dan het is',9]]});

// ===== Kiezen en kopen (K) · onderbouw vo 27B (keuzes en gevolgen) en 27A (regels en contracten) =====
// Eigen vragen. Regels over kopen: Rijksoverheid en ACM (zie BRONNEN.md).
vragen('keuzes',`
7 | Wat bedoelt een econoom met schaarste? | Je wilt meer dan je met je middelen kunt krijgen | Er is van een product bijna niets meer te koop § Dat heet zeldzaam. Schaars betekent dat je moet kiezen, ook als er genoeg te koop is. | Mensen hebben te weinig geld om eten te kopen § Dat is armoede. Ook rijke mensen hebben met schaarste te maken. | Een product is zo duur dat niemand het koopt § Een hoge prijs is iets anders dan schaarste. | Iedereen heeft meer wensen dan middelen. Daarom moet je kiezen.
7 | Welke behoefte is een basisbehoefte? | Een dak boven je hoofd | Een abonnement op een sportschool § Dat is fijn, maar je kunt zonder leven. | Een nieuwe telefoon met betere camera § Dat is een wens. Zonder nieuwe telefoon kun je leven. | Een weekend weg met je vrienden § Dat is luxe, geen basisbehoefte. | Basisbehoeften heb je nodig om te leven: eten, drinken, kleding, onderdak en zorg.
7 | Wat is een dienst? | De chauffeur brengt je naar huis | Je koopt een kaart om op te sturen § Een kaart kun je vastpakken. Dat is een goed. | De bakker verkoopt een vers brood § Brood kun je vastpakken. Dat is een goed. | Je bestelt een boek bij een webwinkel § Een boek kun je vastpakken. Dat is een goed. | Een goed kun je vastpakken. Een dienst is iets wat iemand voor je doet.
7 | Welk voorbeeld is een verbruiksgoed? | Een fles shampoo | Een wasmachine van tien jaar oud § Een wasmachine gebruik je jarenlang. Dat is een gebruiksgoed. | Een fiets waarmee je naar school gaat § Een fiets gaat lang mee. Dat is een gebruiksgoed. | Een bureaustoel op je kamer § Een stoel gebruik je steeds opnieuw. Dat is een gebruiksgoed. | Een verbruiksgoed is op na gebruik. Een gebruiksgoed gaat langer mee.
7 | Wat zijn jouw middelen in de economie? | Het geld en de tijd die je kunt gebruiken | De spullen die je later nog wilt kopen § Dat zijn je wensen of behoeften. | De winkels waar je iets kunt kopen § Winkels zijn aanbieders, niet jouw middelen. | De reclames die je elke dag ziet § Reclame maakt je wensen groter, niet je middelen. | Met je middelen, zoals geld en tijd, vervul je je behoeften.
7 | Waarom heeft ook een miljonair met schaarste te maken? | Ook zijn tijd is beperkt | Zijn geld is minder waard dan dat van anderen § Een euro van een miljonair is evenveel waard. | Hij betaalt in de winkel altijd meer § Iedereen betaalt daar dezelfde prijs. | Hij mag niet alles kopen wat hij wil § Het gaat niet om verboden, maar om beperkte middelen. | Een dag heeft voor iedereen 24 uur. Ook een miljonair moet dus kiezen.
7 | Wat is een vrij goed? | Zonlicht op het strand | Kraanwater uit de keuken § Voor kraanwater zijn zuivering en leidingen nodig. Je betaalt ervoor. | Een gratis tas bij een aankoop § Iemand heeft de tas gemaakt. De winkel betaalt ervoor. | Een boek uit de bibliotheek § Het boek is gemaakt met geld en werk. Het is dus schaars. | Een vrij goed is er vanzelf. Niemand hoeft er iets voor te maken.
7 | Wat betekent prioriteiten stellen? | Bepalen wat je het belangrijkst vindt | Alles kopen wat in de aanbieding is § Dan kies je juist niet. | Zo lang mogelijk wachten met betalen § Dat is uitstellen, geen keuze maken. | Doen wat je beste vrienden ook doen § Dan laat je anderen kiezen. | Je middelen zijn beperkt. Dus zet je op volgorde wat het belangrijkst is.
7 | Wat gebeurt er met je welvaart als je meer van je behoeften kunt vervullen? | Die stijgt | Die daalt § Meer behoeften vervullen betekent juist meer welvaart. | Die blijft altijd gelijk § Welvaart kan stijgen en dalen. | Die is niet meer van belang § Welvaart gaat juist over het vervullen van behoeften. | Welvaart is de mate waarin je in je behoeften kunt voorzien.
7 | Je kookt zelf in plaats van eten te bestellen. Hoe heet dat? | Zelfvoorziening | Ruilhandel § Bij ruilhandel geef je iets en krijg je iets anders terug. | Reclame maken § Reclame moet mensen laten kopen. | Een baan zoeken § Je krijgt geen loon voor je eigen eten. | Bij zelfvoorziening maak of doe je zelf iets wat je ook had kunnen kopen.
8 | Wat zijn de alternatieve kosten van een keuze? | De opbrengst van de beste andere keuze die je opgeeft | De prijs van het product dat je hebt gekozen § Dat is wat je betaalt. Alternatieve kosten gaan over wat je misloopt. | Alle dingen samen die je niet hebt gekozen § Alleen de beste andere keuze telt. | Het geld dat je na je aankoop nog over hebt § Dat is je restbedrag, niet wat je opgeeft. | Kies je het ene, dan loop je het andere mis. De beste gemiste keuze telt.
8 | Waarom kost een dag studeren ook geld als de les gratis is? | Je kunt in die tijd niet werken | Je moet de leraar achteraf betalen § De les is gratis. Het gaat om gemist inkomen. | Je betaalt meer belasting als je studeert § Studeren zelf verhoogt je belasting niet. | De school rekent de uren door aan je ouders § De les is gratis. Het gaat om je tijd. | Wat je had kunnen verdienen, loop je mis. Dat zijn alternatieve kosten.
8 | Wanneer kiest iemand rationeel? | Als hij voordelen en nadelen afweegt | Als hij koopt wat zijn vrienden mooi vinden § Dat is sociale invloed. | Als hij snel iets koopt omdat het gezellig is § Dat is kopen op gevoel. | Als hij altijd het goedkoopste product neemt § Goedkoop is niet altijd de beste keuze. | Rationeel kiezen is nadenken over kosten en opbrengsten.
8 | Welke aankoop is een impulsaankoop? | Snoep dat je ziet liggen bij de kassa | Melk die op je boodschappenlijst staat § Die aankoop was gepland. | Een fiets waar je een jaar voor spaarde § Sparen betekent dat je het plande. | Een laptop na het lezen van drie tests § Vergelijken is juist het tegenovergestelde. | Bij een impulsaankoop koop je op gevoel, zonder plan.
8 | Wat laat een budgetlijn zien? | Welke combinaties je met je geld kunt kopen | Hoeveel geld je elke maand moet sparen § Een budgetlijn gaat over twee producten, niet over sparen. | Welke producten in de winkel het populairst zijn § Populariteit staat niet in een budgetlijn. | Hoe de prijs van een product verandert § De lijn hoort bij vaste prijzen. | Op de lijn geef je precies je hele budget uit aan twee producten.
8 | Je budget blijft gelijk, maar alle prijzen stijgen. Wat gebeurt er met je keuzes? | Je kunt minder kopen | Je kunt meer kopen § Je budget blijft gelijk. Met hogere prijzen koop je er minder van. | Je kunt precies evenveel kopen § Dat kan alleen als je budget meestijgt. | Je hoeft niet meer te kiezen § De schaarste wordt juist groter. | Met hetzelfde geld krijg je minder. Je koopkracht daalt.
8 | Welke keuze is goed voor jou, maar kan slecht zijn voor iedereen samen? | Overal met de auto naartoe gaan | Je afval in de juiste bak gooien § Dat is ook goed voor de rest. | Met de trein naar je werk gaan § Dat zorgt juist voor minder files en uitstoot. | Een les EHBO volgen bij jou in de buurt § Daar hebben anderen ook voordeel van. | De auto is handig, maar geeft files en vieze lucht. Dat raakt iedereen.
8 | Wat is een collectief belang? | Schone lucht in de stad | Een lagere prijs voor jouw schoenen § Daar heb alleen jij voordeel van. | Een hoger cijfer op jouw rapport § Dat is een persoonlijk belang. | Meer winst voor één enkel bedrijf § Dat is het belang van de eigenaren. | Bij een collectief belang heeft een hele groep voordeel.
8 | Waarom maken mensen soms geen verstandige keuze, ook al weten ze beter? | Ze kiezen voor plezier nu | Ze hebben altijd te weinig geld § Ook mensen met veel geld kiezen soms onverstandig. | Ze mogen van de wet niet zelf kiezen § Mensen mogen meestal zelf kiezen. | Ze krijgen nooit genoeg informatie § In deze vraag weten ze het juist wel. | Veel mensen kiezen liever iets leuks nu dan iets beters later.
9 | Wat is een sociaal dilemma? | Ieders eigen voordeel leidt samen tot een slechter resultaat | Mensen kunnen niet kiezen tussen twee dure producten § Dat is een gewone keuze van één persoon. | Een groep stemt over een plan en de meerderheid wint § Dat is een stemming, geen dilemma. | Iemand schaamt zich omdat hij weinig geld heeft § Dat is een gevoel, geen botsing van belangen. | Wat voor één persoon slim is, pakt voor de groep slecht uit.
9 | Wat is meeliftersgedrag? | Wel profiteren, maar niet meebetalen | Samen een taxi nemen en de prijs delen § Dan betaalt iedereen juist mee. | Voor een ander betalen zonder dat hij het weet § Dan betaal je juist te veel. | Goedkoop reizen met een kortingskaart § Dat is gewoon gebruikmaken van korting. | Een meelifter heeft voordeel van iets waar anderen voor betalen.
9 | Hoe kun je meeliftersgedrag bij een dijk voorkomen? | Iedereen verplicht laten meebetalen | Alleen de buren van de dijk beschermen § Een dijk beschermt iedereen erachter. Je kunt niemand uitsluiten. | Hopen dat genoeg mensen vrijwillig betalen § Dan is meeliften juist aantrekkelijk. | De dijk lager maken om kosten te besparen § Dan is niemand goed beschermd. | Omdat je niemand kunt uitsluiten, regelt de overheid dit met een belasting.
9 | Wat zijn verzonken kosten? | Kosten die je niet meer terugkrijgt | Kosten die je pas volgende maand betaalt § Dat zijn toekomstige kosten. | Kosten die lager zijn dan je had verwacht § Dat is een meevaller. | Kosten die je met een ander kunt delen § Dat zijn gedeelde kosten. | Wat je al kwijt bent, zou bij een nieuwe keuze niet mee moeten tellen.
9 | Waarom is een contract handig als twee mensen samenwerken? | Ze kunnen elkaar aan de afspraak houden | Ze hoeven elkaar dan nooit meer te spreken § Overleg blijft nodig. | Ze betalen daardoor geen belasting meer § Een contract verandert daar niets aan. | Ze maken daardoor allebei zeker winst § Een contract geeft geen garantie op winst. | Een contract maakt afspraken bindend. Dat geeft vertrouwen.
9 | Een winkel zet eerst een jas van 400 euro neer en daarna één van 200 euro. Waarom? | De tweede jas lijkt daardoor goedkoop | De eerste jas moet van de wet vooraan § Zo'n wet bestaat niet. | De tweede jas is altijd van betere kwaliteit § De volgorde zegt niets over kwaliteit. | De klant kan daardoor beter prijzen vergelijken § Het doel is juist om je gevoel over de prijs te sturen. | De eerste prijs is een anker. Daarmee vergelijk je de rest.
9 | Wat is een nudge? | Een duwtje dat je keuze stuurt, maar je vrij laat | Een boete als je de verkeerde keuze maakt § Een boete is dwang. Bij een nudge blijf je vrij. | Een wet die een product helemaal verbiedt § Bij een verbod kun je niet meer kiezen. | Een prijsverhoging om minder te verkopen § Dat is een financiële prikkel. | Fruit op ooghoogte in de kantine is een voorbeeld van een nudge.
9 | Wat is een marginale afweging? | Kijken wat één extra stuk je oplevert en kost | Kijken naar het gemiddelde van alle stuks samen § Marginaal gaat juist over één extra. | Kijken welke keuze de minste mensen maken § Marginaal betekent hier niet zeldzaam. | Kijken wat je vorig jaar aan iets hebt uitgegeven § Dat is terugkijken. Marginaal gaat over de volgende stap. | Je vergelijkt de extra opbrengst met de extra kosten van één stap meer.
9 | Waarom levert samenwerken vaak meer welvaart op? | Ieder kan doen waar hij goed in is | Niemand hoeft dan nog kosten te maken § Ook samenwerken kost tijd en geld. | Er is dan geen schaarste meer § Schaarste blijft altijd bestaan. | Iedereen verdient dan precies evenveel § De opbrengst wordt niet vanzelf gelijk verdeeld. | Door specialisatie maak je samen meer dan ieder apart.
9 | Welke uitspraak past bij keuzes over tijd (nu of later)? | Wie nu spaart, kan later meer uitgeven | Wie nu leent, hoeft later minder te betalen § Een lening betaal je juist later terug, vaak met rente. | Wie nu niets koopt, heeft later altijd spijt § Dat hoeft helemaal niet. | Wie nu werkt, betaalt later geen belasting § Werken nu verandert die regel niet. | Sparen verschuift koopkracht van nu naar later.
9 | In een groepsopdracht krijgt iedereen hetzelfde cijfer. Welk probleem kan ontstaan? | Iemand doet weinig en lift mee | Niemand wil een hoog cijfer halen § Een hoog cijfer blijft aantrekkelijk. | De opdracht wordt voor iedereen veel duurder § Het gaat hier om inzet, niet om geld. | Alle leerlingen gaan juist te hard werken § Het cijfer beloont eigen inzet hier juist niet. | Je krijgt het cijfer toch wel. Dan is meeliften verleidelijk.
`,'keuze');
situaties('keuzes',`
7 | Noor heeft 30 euro. Een spel kost 25 euro en een trui 20 euro. Wat is het economische probleem? | Haar middelen zijn te klein voor beide wensen | De winkel heeft te weinig spellen op voorraad § Daar staat niets over in de tekst. | Zij heeft te weinig wensen voor haar geld § Ze heeft juist meer wensen dan geld. | De trui is duurder dan hij in het echt waard is § Dat weet je niet. Het gaat om kiezen. | Samen kosten ze 45 euro. Ze moet dus kiezen.
7 | Sem laat zijn haar knippen en koopt daar ook gel. Wat klopt? | Knippen is een dienst, gel is een goed | Knippen is een goed, gel is een dienst § Je hebt ze omgedraaid. Gel kun je vastpakken. | Knippen en gel zijn allebei een dienst § Gel kun je vastpakken en meenemen. | Knippen en gel zijn allebei een goed § Knippen kun je niet vastpakken. | Een dienst doet iemand voor je. Een goed kun je meenemen.
7 | Twee vrienden ruilen een voetbal tegen een paar handschoenen. Wat gebruiken ze niet? | Geld | Goederen § De bal en de handschoenen zijn goederen. | Hun eigen spullen § Ze ruilen juist hun eigen spullen. | Een afspraak § Ze spreken samen af wat ze ruilen. | Bij directe ruil geef je goederen zonder geld te gebruiken.
8 | Milan kan op zaterdag 40 euro verdienen, maar gaat naar een festival van 25 euro. Wat kost de dag hem echt? | 65 euro | 25 euro § Je vergeet het loon dat hij misloopt. | 40 euro § Je vergeet het kaartje dat hij betaalt. | 15 euro § Je trekt af. De twee bedragen horen bij elkaar opgeteld. | Hij betaalt 25 euro en loopt 40 euro mis. Samen is dat 65 euro.
8 | Fenna ziet in de rij bij de kassa kauwgom liggen en koopt het. Waarop speelt de winkel in? | Op een impulsaankoop | Op een basisbehoefte § Kauwgom heb je niet nodig om te leven. | Op een rationele keuze § Ze heeft er juist niet over nagedacht. | Op een collectief belang § Alleen Fenna en de winkel hebben hiermee te maken. | Kleine dingen bij de kassa neem je snel mee zonder plan.
8 | In een dorp vangen alle vissers zoveel mogelijk vis. Na een paar jaar is de vis op. Wat ging mis? | Ieder dacht alleen aan zijn eigen voordeel | De vissers hadden samen te weinig boten § Ze vingen juist te veel. | Er waren te weinig mensen die vis wilden § Dan was er minder gevangen. | De vis was te goedkoop om te vangen § De tekst gaat over te veel vangen, niet over de prijs. | Het eigen belang botste met het belang van de hele groep.
9 | Yara vindt de film saai, maar blijft zitten omdat het kaartje 14 euro kostte. Welke denkfout maakt ze? | Ze laat verzonken kosten meetellen | Ze vergeet haar alternatieve kosten van vorig jaar § Het gaat om het kaartje dat al betaald is. | Ze laat zich sturen door een nudge § Niemand geeft haar hier een duwtje. | Ze lift mee op de kosten van anderen § Ze heeft zelf betaald. | De 14 euro is ze toch kwijt. Alleen haar tijd telt nu nog.
9 | Een website zet een donatie van 2 euro alvast aan. Je kunt hem uitzetten. Wat is dit? | Een nudge via de standaardkeuze | Een verplichte belasting op je aankoop § Je kunt hem uitzetten, dus hij is niet verplicht. | Een verzonken deel van de prijs § Je hebt nog niets betaald. | Een boete voor wie niets geeft § Je betaalt niets extra als je hem uitzet. | Veel mensen laten de standaardkeuze staan. Toch blijf je vrij.
9 | Twee winkels spreken af om niet te adverteren. Winkel A houdt zich eraan, winkel B niet. Wat gebeurt er waarschijnlijk? | B wint klanten van A | A wint klanten van B § A adverteert niet en valt dus minder op. | Beide winkels krijgen evenveel klanten § B heeft een voordeel door de reclame. | Beide winkels verliezen al hun klanten § Klanten blijven gewoon kopen. | Wie de afspraak breekt, heeft voordeel. Daarom is samenwerken soms lastig.
`,'keuze');
vragen('kopen',`
7 | Wat is het doel van reclame van een bedrijf? | Zorgen dat jij iets koopt | Jou eerlijk vertellen wat de nadelen zijn § Reclame laat vooral de voordelen zien. | Jou leren hoe je goed kunt sparen § Een bedrijf wil juist dat je geld uitgeeft. | Zorgen dat jij minder spullen nodig hebt § Reclame maakt je wensen juist groter. | Een bedrijf maakt reclame om meer te verkopen.
7 | Wat is commerciële reclame? | Reclame om een product te verkopen | Reclame om mensen te laten stoppen met roken § Dat is ideële reclame, voor een goed doel of gedrag. | Reclame die alleen op televisie te zien is § Het gaat om het doel, niet om de plek. | Reclame die door de overheid wordt betaald § De overheid maakt meestal voorlichting. | Bij commerciële reclame gaat het om verkopen en winst.
7 | Wat is ideële reclame? | Reclame voor een beter gedrag of goed doel | Reclame voor het duurste merk in de winkel § Dat is commerciële reclame. | Reclame waarin alles perfect lijkt § Het woord ideëel gaat over een ideaal, niet over perfect. | Reclame die je alleen online kunt zien § Het gaat om het doel, niet om de plek. | Een voorbeeld is een campagne voor veilig verkeer.
7 | Waarom vergelijk je de prijs per kilo of liter? | Verpakkingen hebben verschillende maten | Grote verpakkingen zijn altijd goedkoper § Dat hoeft niet. Juist daarom reken je het na. | De kassa rekent altijd per kilo af § Je betaalt per verpakking. | Dure producten hebben geen prijs per kilo § Ook daar kun je de prijs per kilo berekenen. | Met de prijs per kilo vergelijk je eerlijk.
7 | Wat is een kassabon vooral? | Een bewijs van je aankoop | Een belofte dat de prijs niet meer daalt § De winkel mag prijzen later verlagen. | Een lijst van producten die je nog wilt § Dat is een boodschappenlijst. | Een verzekering tegen diefstal § Een bon beschermt je niet tegen diefstal. | Met de bon laat je zien wat, waar en wanneer je kocht.
7 | Welke informatie is het meest onafhankelijk? | Een test van een consumentenorganisatie | Een filmpje van een influencer die betaald wordt § Wie betaald wordt, heeft er belang bij om positief te zijn. | De folder van de fabrikant § De fabrikant wil zelf verkopen. | Het verhaal van de verkoper in de winkel § De verkoper wil graag dat je koopt. | Een consumentenorganisatie verdient niet aan de verkoop van het product.
7 | Wat betekent het als een influencer '#advertentie' bij een post zet? | Hij krijgt er iets voor terug | Hij heeft het product zelf uitgevonden § De hashtag zegt niets over de maker. | Hij raadt het product juist af § Een advertentie is bedoeld om te verkopen. | Hij heeft het product nooit gezien § Dat zegt de hashtag niet. | De maker moet laten zien dat het reclame is.
7 | Wie is een consument? | Iemand die iets koopt voor eigen gebruik | Iemand die producten maakt in een fabriek § Dat is een producent. | Iemand die goederen koopt om door te verkopen § Dat is een handelaar. | Iemand die geld uitleent aan een bedrijf § Dat is een geldschieter. | Consumenten kopen goederen en diensten voor zichzelf.
7 | Een winkel zet '2 halen, 1 betalen' bij chips. Wat wil de winkel? | Dat je meer koopt dan je van plan was | Dat je minder chips gaat eten § De actie laat je juist meer kopen. | Dat je voortaan naar een ander gaat § De winkel wil juist dat je terugkomt. | Dat je de prijs per zak niet meer betaalt § Je betaalt nog wel één zak. | Zo'n actie lokt klanten en verhoogt de verkoop.
7 | Wat is een merkartikel? | Een product met een bekende naam | Een product dat altijd beter is § Een bekend merk is niet altijd de beste keuze. | Een product dat gratis wordt weggegeven § Een merk zegt niets over gratis. | Een product zonder verpakking § Merken staan juist vaak groot op de verpakking. | Je herkent een merk aan de naam, het logo of de verpakking.
8 | Hoeveel dagen bedenktijd heb je meestal na een aankoop in een webwinkel? | 14 dagen | 7 dagen § De wettelijke bedenktijd is twee keer zo lang. | 30 dagen § Sommige winkels geven dat, maar het moet niet van de wet. | 60 dagen § Zo lang is de wettelijke bedenktijd niet. | Online kun je het product niet zien of passen. Daarom geeft de wet 14 dagen.
8 | Je koopt een trui in de winkel en hij past thuis toch niet. Wat klopt? | Ruilen mag alleen als de winkel dat goedvindt | De winkel moet je altijd je geld teruggeven § Dat hoeft niet als er niets mis is met de trui. | Je hebt altijd 14 dagen wettelijke bedenktijd § Die geldt voor kopen op afstand, zoals online. | De fabrikant moet je een nieuwe trui sturen § Je kocht bij de winkel. Er is ook niets kapot. | In een gewone winkel is ruilen service, geen wettelijk recht.
8 | Je nieuwe oortjes gaan na vier maanden zomaar stuk. Bij wie moet je zijn? | Bij de winkel waar je ze kocht | Bij de fabriek die ze heeft gemaakt § Je koopovereenkomst heb je met de winkel. | Bij de bank waarmee je hebt betaald § De bank regelt alleen de betaling. | Bij niemand, want vier maanden is te lang § Oortjes horen langer mee te gaan. | De verkoper moet zorgen voor reparatie, een nieuw product of geld terug.
8 | Een product gaat binnen een jaar stuk. Wie moet bewijzen dat het jouw schuld is? | De verkoper | De koper § Pas na het eerste jaar moet jij iets bewijzen. | De fabrikant § Jij hebt met de verkoper te maken. | De politie § Dit is een zaak tussen koper en verkoper. | In het eerste jaar gaat de wet ervan uit dat het product niet goed was.
8 | Wat is een koopovereenkomst? | Een afspraak over kopen en verkopen | Een papier dat je altijd moet ondertekenen § Een overeenkomst kan ook mondeling. | Een belofte om later nog iets te kopen § Het gaat om deze koop, niet om een volgende. | Een garantie van de fabrikant op het product § Garantie is iets anders dan de koop zelf. | De verkoper moet leveren en de koper moet betalen.
8 | Welke P van de marketingmix gaat over de winkel en de webshop? | Plaats | Promotie § Promotie gaat over reclame en acties. | Product § Product gaat over wat je verkoopt. | Prijs § Prijs gaat over wat de klant betaalt. | Plaats gaat over waar de klant het product kan kopen.
8 | Welke P van de marketingmix gaat over reclame en acties? | Promotie | Plaats § Plaats gaat over waar je verkoopt. | Product § Product gaat over kwaliteit en uiterlijk. | Personeel § Personeel gaat over de mensen die helpen. | Met promotie maakt een bedrijf zijn product bekend.
8 | Waarom kiest een bedrijf een doelgroep? | Dan passen product en reclame beter | Dan hoeft het geen belasting te betalen § Belasting staat los van de doelgroep. | Dan mag niemand anders het product kopen § Iedereen mag het kopen. | Dan verdwijnen alle concurrenten vanzelf § Concurrenten kunnen dezelfde doelgroep kiezen. | Een doelgroep is de groep klanten op wie een bedrijf zich richt.
8 | Waarom kost een spelletje op je telefoon vaak niets? | De maker verdient aan reclame en aankopen in het spel | De maker krijgt er altijd subsidie voor § Voor zulke spellen is dat meestal niet zo. | Het maken van een spel kost geen geld § Makers besteden er veel tijd en geld aan. | De telefoonwinkel betaalt voor elk spel § Die heeft er niets mee te maken. | Ook aan gratis apps wordt vaak verdiend.
9 | Hoe lang heb je recht op een goed werkend product? | Zolang je dat redelijk mag verwachten | Precies één jaar na de aankoop § Na een jaar verandert alleen wie iets moet bewijzen. | Precies twee jaar na de aankoop § In Nederland staat er geen vast aantal jaren in de wet. | Alleen zolang de fabrikant garantie geeft § De wettelijke garantie staat los van de fabriek. | Een wasmachine moet langer meegaan dan een goedkoop paar schoenen.
9 | Een product is na anderhalf jaar stuk. Wie moet nu aantonen waar het aan ligt? | De koper | De verkoper § Dat geldt in het eerste jaar. | De ACM § De toezichthouder lost jouw losse klacht niet op. | De fabrikant § Je hebt een overeenkomst met de verkoper. | Na het eerste jaar moet jij aantonen dat het niet jouw schuld is.
9 | Welk ontwerp is een dark pattern? | Een vinkje dat al aanstaat voor een dure extra | Een website met een donkere achtergrond § Het gaat om misleiding, niet om kleur. | Een virus dat je wachtwoorden steelt § Dat is malware. | Een duidelijke knop om op te zeggen § Die helpt je juist. | Een dark pattern stuurt je naar een keuze die je niet bewust maakt.
9 | Een site toont steeds 'Nog 1 op voorraad!', maar dat klopt niet. Wat is dit? | Een misleidende handelspraktijk | Een normale vorm van klantenservice § Liegen over de voorraad is geen service. | Een eerlijke waarschuwing voor de klant § De melding klopt niet. | Een verplichte melding volgens de wet § Geen wet vraagt om onjuiste informatie. | Verkopers mogen geen valse druk zetten met onjuiste informatie.
9 | Wat betekent prijsdiscriminatie? | Verschillende klanten betalen een andere prijs | Een product is voor iedereen te duur § Het gaat om verschil tussen klanten. | Winkels spreken samen een vaste prijs af § Dat is een kartel. | Een winkel weigert klanten om hun afkomst § Dat is discriminatie van mensen. Hier gaat het om prijzen. | Denk aan korting voor studenten of een hogere prijs in de vakantie.
9 | Waarom geeft een museum korting aan jongeren? | Jongeren kunnen of willen minder betalen | Jongeren kosten het museum altijd minder geld § Een bezoek kost het museum ongeveer evenveel. | Jongeren mogen van de wet nooit de volle prijs betalen § Zo'n wet bestaat niet. | Jongeren blijven korter binnen dan ouderen § Dat is niet de reden voor de korting. | Met een lagere prijs trekt het museum ook deze groep.
9 | Wat doet de Autoriteit Consument en Markt (ACM)? | Toezien op eerlijke handel | Producten testen en het beste kiezen § Dat doet een consumentenorganisatie. | De prijs van elk product vaststellen § Winkels bepalen hun prijzen meestal zelf. | Geld uitlenen aan consumenten § Dat doen banken. | De ACM kan bedrijven die de regels breken een boete geven.
9 | Wat klopt over een abonnement dat na een jaar stilzwijgend doorloopt? | Je kunt daarna meestal per maand opzeggen | Je zit dan weer een heel jaar vast § Voor consumenten mag dat meestal niet meer. | Je hoeft daarna niet meer te betalen § Als het doorloopt, betaal je ook door. | Je kunt het alleen nog opzeggen via een rechter § Opzeggen kan gewoon bij het bedrijf. | Na de eerste periode is de opzegtermijn hooguit een maand.
9 | Waarom is een contract tekenen een serieuze stap? | Je kunt aan de afspraken worden gehouden | Je mag daarna nooit meer iets anders kopen § Een contract gaat alleen over wat erin staat. | Je betaalt daardoor altijd te veel § Een contract kan ook gunstig zijn. | Je geeft daarmee al je rechten als koper op § Wettelijke rechten blijven gelden. | Lees dus eerst de prijs, de looptijd en de opzegtermijn.
9 | Wat gebeurt er als een bedrijf klantgegevens gebruikt voor persoonlijke reclame? | Het laat zien wat bij jouw gedrag past | Het laat iedereen precies dezelfde reclame zien § Persoonlijk betekent juist verschillend per klant. | Het stopt met verkopen aan bekende klanten § Het doel is juist meer verkopen. | Het mag jouw gegevens aan iedereen geven § Daar zijn strenge privacyregels voor. | Met gegevens over je klikken en aankopen kiest het bedrijf jouw reclame.
`,'recht');
situaties('kopen',`
7 | Daan wil een koptelefoon. Zijn favoriete vlogger krijgt geld om er één te laten zien. Wat kan Daan het best doen? | Ook onafhankelijke tests lezen | De koptelefoon meteen bestellen § Dan weet hij alleen wat de betaalde vlogger zegt. | De vlogger vragen of hij wel eerlijk is § De vlogger heeft er belang bij om ja te zeggen. | De duurste koptelefoon nemen § Duur is niet altijd beter. | Wie betaald wordt, is niet onafhankelijk. Vergelijk dus meer bronnen.
7 | Aya ziet een pak van 500 gram voor 2 euro en één van 1 kilo voor 5 euro. Welk pak is per kilo goedkoper? | Het kleine pak | Het grote pak § Reken na: 1 kilo kost daar 5 euro. | Ze zijn precies even duur § Reken het kleine pak om: 2 keer 2 euro. | Dat kun je niet berekenen § Je kunt beide omrekenen naar 1 kilo. | Het kleine pak kost 4 euro per kilo. Het grote pak kost 5 euro.
7 | Een poster zegt: 'Leg je telefoon weg op de fiets.' Welke reclame is dit? | Ideële reclame | Commerciële reclame § Er wordt niets verkocht. | Verborgen reclame § Het doel is juist heel duidelijk. | Persoonlijke reclame § De poster is voor iedereen gelijk. | De poster wil gedrag verbeteren, niet iets verkopen.
8 | Lina bestelt online schoenen. Ze passen, maar ze vindt de kleur lelijk. Wat mag ze? | De koop binnen 14 dagen ontbinden | Alleen ruilen voor een andere maat § Ze mag de koop helemaal terugdraaien. | Niets, want er is niets stuk § Bij online kopen hoef je geen reden te geven. | De schoenen dragen en daarna terugsturen § Passen mag, maar echt dragen niet. | Bij kopen op afstand mag je binnen 14 dagen zonder reden van de koop af.
8 | Bram koopt een laptop. Na acht maanden doet het scherm het niet meer. De winkel zegt: 'Dat is jouw schuld.' Wat klopt? | De winkel moet dat bewijzen | Bram moet zelf bewijzen dat hij niets deed § In het eerste jaar ligt het bewijs bij de verkoper. | Bram moet de fabriek een brief sturen § De verkoper is verantwoordelijk. | De winkel heeft altijd gelijk § De wet beschermt Bram juist. | Het is nog geen jaar geleden. Dan ligt de bewijslast bij de verkoper.
8 | Een sapmerk maakt vrolijke pakjes met stripfiguren en zet ze laag in het schap. Wat is de doelgroep? | Jonge kinderen | Mensen die veel sporten § Voor sporters zou de verpakking er anders uitzien. | Bezorgers van supermarkten § Zij brengen het product alleen rond. | Oudere mensen die alleen wonen § Stripfiguren laag in het schap richten zich op anderen. | Kinderen zien het schap op hun ooghoogte.
9 | Ravi wil zijn abonnement opzeggen. De site stuurt hem langs acht schermen met 'Weet je het zeker?'. Wat is dit? | Een dark pattern | Een wettelijke bedenktijd § Bedenktijd beschermt jou, niet het bedrijf. | Een koopovereenkomst § Die had hij al. Nu wil hij eraf. | Een vorm van garantie § Garantie gaat over kapotte producten. | De site maakt opzeggen expres lastig.
9 | Een treinreis kost in de spits 20 euro en daarbuiten 12 euro. Waarom doet het bedrijf dat? | Reizigers in de spits hebben minder keus | De trein rijdt in de spits een langere afstand § De afstand is gelijk. | Reizigers buiten de spits krijgen geen zitplaats § Buiten de spits is er juist meer plek. | De wet verplicht een hogere prijs in de spits § Het bedrijf gebruikt hier zelf prijsverschil. | Wie op tijd op zijn werk moet zijn, betaalt eerder een hogere prijs.
9 | Sara's telefoon van 700 euro stopt na twee jaar en drie maanden. De winkel zegt dat de garantie voorbij is. Wat klopt? | Zij kan nog recht hebben op herstel | De winkel heeft altijd gelijk na twee jaar § In Nederland geldt geen vaste termijn van twee jaar. | Zij krijgt altijd het hele bedrag terug § Dat staat niet vast. Zij moet nu ook iets aantonen. | Zij moet eerst een nieuwe telefoon kopen § Dat is nergens voor nodig. | Van een dure telefoon mag je verwachten dat hij langer meegaat.
`,'recht');

// ===== Geld en bank (G) · onderbouw vo 27B: inkomsten, uitgaven, bezittingen en schulden van huishoudens =====
vragen('rondkomen',`
7 | Wat is een begroting? | Een plan van je inkomsten en uitgaven | Een lijst van alles wat je al hebt betaald § Dat is een overzicht achteraf, zoals een kasboek. | Een rekening die je nog moet betalen § Dat is een factuur. | Een lening waarmee je iets groots koopt § Een begroting is een plan, geen lening. | Met een begroting kijk je vooruit.
7 | Wat zijn vaste lasten? | Uitgaven die elke periode terugkomen | Uitgaven die je maar één keer doet § Dat zijn incidentele uitgaven. | Uitgaven voor leuke dingen in het weekend § Die kun je elke keer anders kiezen. | Inkomsten die elke maand gelijk zijn § Lasten zijn uitgaven, geen inkomsten. | Denk aan huur, een telefoonabonnement of een verzekering.
7 | Welke uitgave hoort bij de huishoudelijke uitgaven? | Boodschappen | De huur § De huur is een vaste last. | Een nieuwe wasmachine § Dat is een incidentele uitgave. | De zorgverzekering § Dat is een vaste last. | Huishoudelijke uitgaven doe je bijna elke dag, maar het bedrag wisselt.
7 | Welke uitgave is incidenteel? | Een nieuwe laptop | Je maandelijkse abonnement op muziek § Dat komt elke maand terug. Het is een vaste last. | De wekelijkse boodschappen van je ouders § Dat zijn huishoudelijke uitgaven. | De huur van een woning § Dat is een vaste last. | Een incidentele uitgave doe je af en toe, en vaak is die groot.
7 | Wat heb je als je uitgaven hoger zijn dan je inkomsten? | Een tekort | Een overschot § Dan houd je juist geld over. | Een voorschot § Dat is geld dat je alvast krijgt. | Een tegoed § Dat is geld dat je nog krijgt. | Bij een tekort moet je bezuinigen, meer verdienen of je spaargeld gebruiken.
7 | Welk inkomen krijg je uit arbeid? | Loon van je bijbaan | Rente op je spaarrekening § Dat is inkomen uit bezit. | Zakgeld van je ouders § Daar werk je meestal niet voor. | Kinderbijslag van de overheid § Dat is een overdracht van de overheid. | Inkomen uit arbeid krijg je voor werk.
7 | Waarvoor is een buffer bedoeld? | Voor onverwachte kosten | Voor je vaste lasten van elke maand § Die betaal je uit je gewone inkomen. | Voor de rente op je lening § Een buffer is er juist om niet te hoeven lenen. | Voor een cadeau dat je lang van tevoren plant § Dat kun je gewoon begroten. | Met een buffer kun je een kapotte fiets of telefoon betalen.
7 | Wat is een handige eerste stap om geld over te houden? | Opschrijven waar je geld heen gaat | Een lening nemen bij je beste vriend § Dan heb je straks juist een schuld. | Alleen nog contant betalen in winkels § Dat kan helpen, maar je weet dan nog niet waar het heen gaat. | Al je abonnementen een jaar verlengen § Dan leg je juist meer uitgaven vast. | Pas als je je uitgaven kent, weet je waar je kunt bezuinigen.
7 | Wat betekent bezuinigen? | Minder uitgeven | Meer verdienen § Dat vergroot je inkomsten. Bezuinigen gaat over uitgaven. | Later betalen § Uitstellen maakt je uitgaven niet lager. | Geld lenen § Lenen geeft je later juist extra uitgaven. | Door te bezuinigen maak je een tekort kleiner.
7 | Wat is een abonnement voor je begroting? | Een vaste last | Een extra inkomen § Je betaalt ervoor. Het is een uitgave. | Een vorm van sparen § Je krijgt het geld niet terug. | Een incidentele uitgave § Een abonnement betaal je juist steeds opnieuw. | Kleine abonnementen samen kunnen toch veel geld kosten.
8 | Hoe werkt een verzekering? | Veel mensen betalen premie en delen het risico | Jij spaart zelf een bedrag voor je eigen schade § Dat is sparen. Bij verzekeren deel je met anderen. | De overheid betaalt altijd jouw schade § Een verzekeraar keert uit, niet de overheid. | Je krijgt je premie terug als er niets gebeurt § De premie betaal je voor de zekerheid. Die krijg je niet terug. | Van alle premies samen betaalt de verzekeraar de schades.
8 | Wat is het eigen risico bij een verzekering? | Het deel van de schade dat je zelf betaalt | De kans dat jij schade krijgt § Het gaat om een bedrag, niet om een kans. | Het bedrag dat je elke maand betaalt § Dat is de premie. | De schade die een ander door jou krijgt § Daarvoor is een aansprakelijkheidsverzekering. | De verzekeraar betaalt pas wat boven je eigen risico uitkomt.
8 | Voor welke verplichte verzekering betaal je premie zodra je 18 bent? | De zorgverzekering | De reisverzekering § Die mag je zelf kiezen. | De inboedelverzekering § Die is verstandig, maar niet verplicht. | De telefoonverzekering § Die is niet verplicht en vaak duur. | Ook kinderen zijn verplicht verzekerd, maar voor hen betaal je geen premie.
8 | Je trapt een bal door de ruit van de buren. Welke verzekering helpt? | De aansprakelijkheidsverzekering | De inboedelverzekering van je ouders § Die is voor hun eigen spullen. | De zorgverzekering van je buren § Die is voor ziektekosten. | De reisverzekering van je gezin § Die is voor schade op reis. | Deze verzekering betaalt schade die je per ongeluk aan anderen geeft.
8 | Je kiest een hoger eigen risico. Wat gebeurt er meestal met je premie? | Die wordt lager | Die wordt hoger § Je draagt zelf meer risico. De verzekeraar vraagt dan minder. | Die blijft altijd gelijk § De premie past zich aan het risico aan. | Die hoef je niet meer te betalen § Zonder premie ben je niet verzekerd. | De verzekeraar loopt minder risico en vraagt dus minder.
8 | Wanneer is een verzekering vooral verstandig? | Als de schade te groot voor je is | Als de schade klein is en vaak voorkomt § Kleine schade kun je beter zelf betalen. | Als je zeker weet dat er niets gebeurt § Dan betaal je premie voor niets. | Als het product in de aanbieding was § De aanbieding zegt niets over het risico. | Verzeker vooral grote risico's, zoals brand of schade aan anderen.
8 | Wat is reserveren in een begroting? | Elke maand geld apart zetten | Een tafel in een restaurant vastleggen § Dat is de gewone betekenis, niet die in een begroting. | Een rekening pas na een maand betalen § Dat is uitstel van betaling. | Geld uitgeven dat je nog moet krijgen § Dat is juist riskant. | Zo heb je genoeg geld als de fiets of laptop vervangen moet worden.
8 | Waarom betaal je de meeste rekeningen automatisch? | Dan vergeet je ze niet | Dan hoef je minder te betalen § Het bedrag blijft meestal gelijk. | Dan betaalt de bank het voor je § Het geld gaat gewoon van jouw rekening. | Dan staat er altijd genoeg op je rekening § Je moet zelf zorgen voor genoeg geld. | Bij automatische incasso schrijft een bedrijf het bedrag zelf af.
8 | Wat gebeurt er vaak als je een rekening niet betaalt? | Er komen kosten bovenop | De rekening vervalt na een week § Een rekening verdwijnt niet vanzelf. | Het bedrijf krijgt het geld van de bank § De bank betaalt niet voor jou. | Je krijgt een lagere rekening § De schuld wordt juist hoger. | Na aanmaningen kunnen er incassokosten bijkomen.
9 | Wat betekent solidariteit bij een zorgverzekering? | Gezonde mensen betalen mee voor zieke mensen | Zieke mensen betalen een hogere premie § Dat mag bij de basisverzekering juist niet. | Iedereen betaalt alleen zijn eigen dokter § Dan was er geen verzekering nodig. | De overheid betaalt alle zorg zonder premies § Mensen betalen premie en belasting voor de zorg. | Voor dezelfde basisverzekering betaalt iedereen bij een verzekeraar dezelfde premie.
9 | Wat is moreel wangedrag bij verzekeren? | Slordiger zijn omdat je verzekerd bent | Geen verzekering nemen omdat het te duur is § Dan ben je juist niet verzekerd. | Een verzekering kopen die je niet begrijpt § Dat is onverstandig, maar geen moreel wangedrag. | Je premie te laat betalen aan de verzekeraar § Dat is een betalingsachterstand. | Wie verzekerd is, let soms minder goed op. Een eigen risico helpt daartegen.
9 | Waarom vraagt een verzekeraar een eigen risico? | Dan blijven klanten voorzichtig | Dan krijgen klanten vaker schade § Het doel is juist minder schade. | Dan hoeft niemand nog premie te betalen § Zonder premie kan een verzekering niet bestaan. | Dan betaalt de overheid een deel mee § De klant betaalt het eigen risico zelf. | Je betaalt zelf een deel. Dus let je beter op.
9 | Wat is averechtse selectie? | Vooral mensen met een hoog risico verzekeren zich | Vooral rijke mensen kiezen een dure verzekering § Het gaat om risico, niet om rijkdom. | Een verzekeraar kiest de goedkoopste garage § Dat is besparen op reparaties. | Klanten kiezen per ongeluk de verkeerde polis § Dat is een vergissing. | Goede risico's haken af. Daardoor stijgt de premie voor de rest.
9 | Hoe voorkomt een verplichte basisverzekering averechtse selectie? | Iedereen doet mee, ook gezonde mensen | Alleen zieke mensen mogen zich verzekeren § Dan wordt het probleem juist groter. | De verzekeraar mag zieke mensen weigeren § Bij de basisverzekering mag dat niet. | De premie wordt voor zieke mensen hoger § Dat mag bij de basisverzekering niet. | Zo betalen hoge en lage risico's samen.
9 | Wat gebeurt er in schuldhulpverlening? | Je krijgt hulp om schulden op te lossen | Je krijgt een nieuwe lening voor leuke dingen § Dat maakt het probleem groter. | Je schulden verdwijnen meteen zonder afspraken § Er komt een plan waar je je aan moet houden. | Je mag nooit meer een bankrekening hebben § Je houdt een rekening. | De gemeente helpt mensen met problematische schulden.
9 | Wat is het vermogen van een huishouden? | Bezittingen min schulden | Inkomsten min uitgaven § Dat is wat je in een periode overhoudt. | Alle leningen bij elkaar § Dat zijn alleen de schulden. | Het loon van een heel jaar § Dat is inkomen, geen vermogen. | Een huis en spaargeld tellen mee. Een hypotheek gaat eraf.
9 | Waarom kan een gezin met een hoog inkomen toch geldproblemen krijgen? | De uitgaven kunnen nog hoger zijn | Een hoog inkomen wordt niet uitbetaald § Het loon komt gewoon binnen. | Een hoog inkomen betekent altijd een schuld § Dat is niet zo. | Bij een hoog inkomen zijn er geen vaste lasten § Die zijn dan vaak juist hoger. | Rondkomen gaat over inkomsten én uitgaven.
9 | Wat is een problematische schuld? | Een schuld die je niet meer kunt aflossen | Elke lening die je bij een bank hebt § Een lening die je goed kunt betalen is geen probleem. | Een schuld die je aan je ouders hebt § Het gaat er niet om aan wie, maar of je kunt betalen. | Een rekening die je morgen betaalt § Dat is een gewone betaling. | Als de achterstanden groeien, is hulp zoeken belangrijk.
9 | Welke keuze verlaagt je vaste lasten? | Overstappen naar een goedkoper abonnement | Een week geen snoep kopen § Dat verlaagt je dagelijkse uitgaven. | Een cadeau voor een vriend uitstellen § Dat is een incidentele uitgave. | Je spaargeld op een andere rekening zetten § Daardoor worden je lasten niet lager. | Lagere vaste lasten merk je elke maand opnieuw.
`,'keuze');
situaties('rondkomen',`
7 | Emma krijgt 40 euro per maand en geeft 46 euro uit. Wat klopt? | Ze heeft een tekort van 6 euro | Ze heeft een overschot van 6 euro § Ze geeft meer uit dan ze krijgt. | Ze heeft een tekort van 46 euro § Je moet haar inkomsten er nog afhalen. | Ze houdt elke maand 40 euro over § Ze geeft alles uit, en nog meer. | 46 min 40 is 6. Ze komt dus 6 euro tekort.
7 | Finn heeft vier abonnementen van 5 euro per maand. Hij kijkt er bijna nooit naar. Wat is de slimste stap? | Abonnementen opzeggen die hij niet gebruikt | Nog een abonnement nemen met korting § Dan geeft hij juist meer uit. | Geld lenen om ze te betalen § Dan komt er een schuld bij. | Wachten tot ze vanzelf stoppen § Abonnementen lopen meestal door. | Vier keer 5 euro is 20 euro per maand. Dat is 240 euro per jaar.
7 | De fiets van Iris gaat kapot. De reparatie kost 60 euro. Ze betaalt het van haar spaargeld. Wat gebruikt ze? | Haar buffer | Haar begroting § Een begroting is een plan, geen geld. | Haar vaste lasten § Dat zijn uitgaven die steeds terugkomen. | Haar inkomen uit arbeid § Ze gebruikt geld dat ze eerder opzij zette. | Een buffer is spaargeld voor onverwachte kosten.
8 | Jayden heeft 300 euro schade. Zijn eigen risico is 100 euro. Hoeveel betaalt de verzekeraar? | 200 euro | 300 euro § Je vergeet het eigen risico. | 100 euro § Dat is het deel dat Jayden zelf betaalt. | 400 euro § Je hebt opgeteld. Het eigen risico gaat eraf. | 300 min 100 is 200 euro.
8 | Hanna wil over tien maanden een telefoon van 350 euro kopen. Hoeveel moet ze per maand reserveren? | 35 euro | 350 euro § Dat is het hele bedrag in één keer. | 10 euro § Dat is het aantal maanden, niet het bedrag. | 45 euro § Reken na: 350 gedeeld door 10. | 350 gedeeld door 10 is 35 euro per maand.
8 | Een winkel biedt een verzekering aan van 8 euro per maand voor een telefoon van 150 euro. Wat is slim om te bedenken? | Na twee jaar heb je meer betaald dan de telefoon kost | Zonder verzekering mag je de telefoon niet gebruiken § De verzekering is niet verplicht. | Met de verzekering gaat de telefoon nooit stuk § Een verzekering voorkomt geen schade. | De verzekering betaalt je altijd 150 euro per maand § Een verzekering betaalt alleen bij schade. | 24 keer 8 euro is 192 euro. Kleine risico's kun je vaak beter zelf dragen.
9 | Thijs doet zijn fiets niet meer op slot, want hij is toch verzekerd. Hoe heet dit? | Moreel wangedrag | Averechtse selectie § Dat gaat over wie zich wel of niet verzekert. | Solidariteit § Dat is samen betalen voor elkaar. | Eigen risico § Dat is een bedrag dat je zelf betaalt. | Hij gedraagt zich onvoorzichtiger omdat hij verzekerd is.
9 | Een gezin heeft een huis van 300.000 euro, een hypotheek van 220.000 euro en 10.000 euro spaargeld. Hoe groot is het vermogen? | 90.000 euro | 530.000 euro § Je telt de schuld op. Die moet eraf. | 80.000 euro § Je vergeet het spaargeld. | 310.000 euro § Je vergeet de hypotheek eraf te halen. | 300.000 plus 10.000 min 220.000 is 90.000 euro.
9 | Nora heeft drie openstaande rekeningen en maakt haar post niet meer open. Wat kan ze het best doen? | Overzicht maken en hulp vragen | Wachten tot de bedrijven het vergeten § Dan komen er alleen kosten bij. | Een nieuwe lening nemen om alles te betalen § Dan schuift ze het probleem door, vaak met rente. | Haar telefoonnummer veranderen § Daar verdwijnt de schuld niet door. | Hoe eerder je hulp zoekt, hoe kleiner de schuld blijft.
`,'keuze');
vragen('bank',`
7 | Welke functie heeft geld als je een brood afrekent? | Ruilmiddel | Spaarmiddel § Dat is geld bewaren voor later. | Rekenmiddel § Dat is geld gebruiken om prijzen te vergelijken. | Productiemiddel § Een productiemiddel gebruik je om iets te maken. | Je ruilt geld tegen een product.
7 | Je vergelijkt twee prijzen met elkaar. Welke functie van geld gebruik je? | Rekenmiddel | Ruilmiddel § Je koopt nog niets. | Spaarmiddel § Je bewaart hier geen geld. | Lokmiddel § Dat is geen functie van geld. | Met geld kun je de waarde van dingen uitdrukken en vergelijken.
7 | Je zet geld opzij voor een vakantie. Welke functie van geld gebruik je? | Spaarmiddel | Rekenmiddel § Dan vergelijk je prijzen. | Ruilmiddel § Dan betaal je iets. | Drukmiddel § Dat is geen functie van geld. | Geld houdt zijn waarde lang genoeg om later te gebruiken.
7 | Wat is giraal geld? | Geld op een bankrekening | Munten in je portemonnee § Dat is chartaal geld. | Geld uit een ander land § Dat heet vreemde valuta. | Een waardebon van een winkel § Die is alleen in die winkel iets waard. | Giraal geld gebruik je met je pas, je telefoon of een overboeking.
7 | Je betaalt met een briefje van 10 euro. Wat voor geld is dat? | Chartaal geld | Giraal geld § Dat staat op een bankrekening. | Vreemde valuta § Dat is geld uit een ander land. | Geleend geld § Dat zegt hoe je eraan komt, niet welke soort geld het is. | Munten en bankbiljetten zijn chartaal geld. Je kunt ze vastpakken.
7 | Wat is rente bij sparen? | Een beloning van de bank | Een bedrag dat jij aan de winkel betaalt § Rente heeft met sparen en lenen te maken. | Een belasting op je zakgeld § Rente is geen belasting. | Een boete als je geld opneemt § Rente is juist een beloning. | De bank mag jouw geld gebruiken en betaalt daarvoor rente.
7 | Je leent geld bij een bank. Wat betaal je terug? | Het geleende bedrag en rente | Alleen het bedrag dat je hebt geleend § De bank wil een vergoeding voor het lenen. | Alleen de rente over het bedrag § Je moet ook het bedrag zelf terugbetalen. | Minder dan je hebt geleend § Lenen kost juist geld. | Daarom is lenen duurder dan eerst sparen.
7 | Wat betekent rood staan? | Je saldo is lager dan nul | Je bankpas is geblokkeerd § Een pas kan ook om andere redenen blokkeren. | Je hebt precies nul euro § Dan sta je net niet rood. | Je hebt veel spaargeld § Dan heb je juist een positief saldo. | Je leent dan eigenlijk geld van de bank.
7 | Wat is aflossen? | Een lening terugbetalen | Een lening afsluiten § Dat is het begin van de lening. | Rente ontvangen § Dat krijg je bij sparen. | Een rekening openen § Dat heeft niets met terugbetalen te maken. | Bij elke aflossing wordt je schuld kleiner.
7 | Waarom geef je je pincode nooit aan een ander? | Dan kan die persoon bij je geld | De pincode werkt dan niet meer § De code blijft gewoon werken. Dat is het gevaar. | De bank verandert dan je rekeningnummer § Dat gebeurt niet. | Je moet dan extra belasting betalen § Belasting heeft hier niets mee te maken. | Ook een bankmedewerker vraagt nooit om je pincode.
8 | Producten werden dit jaar gemiddeld 4 procent duurder. Hoe heet dat? | Inflatie | Deflatie § Dan dalen de prijzen gemiddeld juist. | Recessie § Dan krimpt de economie. | Rente § Dat is de vergoeding voor lenen of sparen. | Bij inflatie wordt geld minder waard.
8 | Je loon blijft gelijk en er is inflatie. Wat gebeurt er met je koopkracht? | Die daalt | Die stijgt § Dat kan alleen als je loon harder stijgt dan de prijzen. | Die blijft gelijk § De prijzen stijgen, dus je kunt minder kopen. | Die wordt nul § Je kunt nog steeds iets kopen, maar minder. | Koopkracht is wat je met je geld kunt kopen.
8 | Waarom is achteraf betalen in een webwinkel eigenlijk lenen? | Je moet het geld later nog betalen | Je krijgt er altijd rente voor terug § Je krijgt niets terug. | Je hoeft het bedrag nooit te betalen § Je moet het later gewoon betalen. | Je krijgt het product pas na een jaar § Je krijgt het product juist meteen. | Je hebt een schuld tot je betaalt. Te laat betalen kost extra geld.
8 | Hoe verdient een bank aan sparen en lenen? | De rente op leningen is hoger dan op spaargeld | De rente op spaargeld is hoger dan op leningen § Dan zou de bank juist verlies maken. | De bank houdt het spaargeld zelf § Jij krijgt je spaargeld gewoon terug. | De overheid betaalt de bank per klant § Zo verdient een bank niet. | Het verschil tussen de twee rentes is voor de bank.
8 | Wat is een hypotheek? | Een lening met een huis als onderpand | Een verzekering voor als je huis afbrandt § Dat is een opstalverzekering. | Een spaarrekening voor je pensioen § Een hypotheek is een lening. | Een contract om een huis te huren § Dat is een huurcontract. | Betaal je niet, dan mag de bank het huis verkopen.
8 | Waarom vraagt de bank om een onderpand? | Dan loopt de bank minder risico | Dan hoeft de klant geen rente te betalen § Rente betaal je ook met onderpand. | Dan mag de bank er zelf gaan wonen § Het gaat om zekerheid, niet om wonen. | Dan krijgt de klant het geld sneller § De snelheid is niet de reden. | Bij wanbetaling verkoopt de bank het onderpand om het geld terug te krijgen.
8 | Wat is rente op rente? | Ook je oude rente levert rente op | Je krijgt twee keer per dag rente § Het gaat niet om hoe vaak, maar waarover. | Je betaalt rente aan twee banken tegelijk § Het gaat om één spaarbedrag. | Je krijgt rente en betaalt die meteen terug § De rente blijft juist staan. | Laat je de rente staan, dan groeit je spaargeld steeds sneller.
8 | Wat doet het BKR? | Bijhouden wie welke leningen heeft | Geld uitlenen aan mensen met schulden § Het BKR leent geen geld uit. | De rente voor alle banken bepalen § Dat doet het BKR niet. | Schulden van jongeren betalen § Het BKR betaalt geen schulden. | Banken kijken bij het BKR of iemand een nieuwe lening kan betalen.
8 | Welke lening is het duurst als je 1000 euro een jaar leent? | Die met de hoogste kosten en rente samen | Die met de mooiste reclame § Reclame zegt niets over de kosten. | Die met het laagste jaarlijkse kostenpercentage § Dat is juist de goedkoopste. | Die van de bank die het verst weg is § Afstand heeft er niets mee te maken. | Vergelijk het jaarlijkse kostenpercentage (JKP). Daar zitten alle kosten in.
9 | Wat is reële rente? | De rente min de inflatie | De rente plus de inflatie § Inflatie maakt je spaargeld minder waard. Die gaat er dus af. | De rente die in de reclame staat § Dat is de nominale rente. | De rente die de overheid betaalt § Het gaat om koopkracht, niet om wie betaalt. | De reële rente laat zien hoeveel meer je echt kunt kopen.
9 | De spaarrente is 2 procent en de inflatie is 3 procent. Wat gebeurt er met de koopkracht van je spaargeld? | Die daalt | Die stijgt § De prijzen stijgen harder dan je spaargeld. | Die blijft precies gelijk § Dat gebeurt alleen als rente en inflatie gelijk zijn. | Die verdubbelt § Zo snel gaat het zeker niet. | Je hebt meer euro's, maar je kunt er ongeveer 1 procent minder mee kopen.
9 | Wat is een aandeel? | Een stukje eigendom van een bedrijf | Een lening die jij aan een bedrijf geeft § Dat is een obligatie. | Een spaarrekening met een vaste rente § Bij aandelen is de opbrengst onzeker. | Een korting voor vaste klanten § Een aandeel is een deel van het bedrijf zelf. | Aandeelhouders kunnen winst delen, maar ook geld verliezen.
9 | Wat is dividend? | Winst voor de aandeelhouders | De prijs van een aandeel op de beurs § Dat is de koers. | De rente op een obligatie § Dividend hoort bij aandelen. | De kosten van een beleggingsrekening § Dividend krijg je juist. | Een bedrijf mag zelf kiezen of het dividend uitkeert.
9 | Wat is een obligatie? | Een lening aan een bedrijf of overheid | Een deel van het eigendom van een bedrijf § Dat is een aandeel. | Een verplichting om elke maand te sparen § Een obligatie is een belegging. | Een verzekering tegen koersverlies § Zo'n zekerheid geeft een obligatie niet. | Je krijgt meestal een vaste rente en aan het eind je geld terug.
9 | Waarom spreid je je beleggingen? | Je loopt dan minder risico | Je weet dan zeker dat je winst maakt § Beleggen geeft nooit zekerheid. | Je betaalt dan nergens meer kosten § Er blijven kosten. | Je krijgt dan een vaste rente § Bij beleggen wisselt de opbrengst. | Daalt het ene aandeel, dan kan het andere stijgen.
9 | Wat klopt over risico en rendement? | Meer kans op winst geeft meestal ook meer kans op verlies | Een hoog rendement betekent altijd weinig risico § Het is meestal andersom. | Risico en rendement hebben niets met elkaar te maken § Ze gaan juist vaak samen op. | Een laag risico geeft altijd het hoogste rendement § Veilig sparen levert meestal minder op. | Belooft iemand veel winst zonder risico? Wees dan op je hoede.
9 | Wat doet de Europese Centrale Bank vooral? | De prijzen stabiel houden | Leningen geven aan gewone gezinnen § Dat doen gewone banken. | De belasting van alle eurolanden innen § Dat doen de landen zelf. | De prijs van elk product vaststellen § Bedrijven bepalen hun eigen prijzen. | De ECB streeft op langere termijn naar ongeveer 2 procent inflatie.
9 | De ECB verhoogt de rente. Wat is het bedoelde gevolg? | Mensen lenen minder en de inflatie daalt | Mensen lenen meer en de inflatie stijgt § Bij een hogere rente is lenen juist duurder. | Mensen sparen minder en kopen meer § Een hogere rente maakt sparen aantrekkelijker. | Bedrijven betalen geen rente meer § Zij betalen juist meer rente. | Duurder lenen remt de bestedingen. Daardoor stijgen prijzen minder hard.
9 | Wat is een bankrun? | Veel klanten halen tegelijk hun geld weg | Een bank opent in één jaar veel kantoren § Dat is groei. | Een groep dieven rooft een bank leeg § Dat is een overval. | Klanten lopen samen voor een goed doel § Dat is een sponsorloop. | Een bank heeft niet al het spaargeld in kas. Daarom is een run gevaarlijk.
`,'rente');
situaties('bank',`
7 | Luuk leent 50 euro van zijn zus en betaalt 55 euro terug. Hoeveel rente is dat? | 5 euro | 50 euro § Dat is het bedrag dat hij leende. | 55 euro § Dat is alles samen: de lening en de rente. | 105 euro § Je hebt de bedragen opgeteld. | 55 min 50 is 5 euro rente.
7 | Zoë krijgt een appje: 'Hoi mam, nieuw nummer. Kun je snel 80 euro overmaken?' Wat kan ze het best doen? | Eerst bellen met het oude nummer | Meteen een klein bedrag overmaken § Ook een klein bedrag ben je dan kwijt. | Het geld sturen en daarna bellen § Dan is het geld al weg. | Haar pincode sturen in plaats van geld § Dan kan de oplichter nog meer stelen. | Dit is een bekende truc. Controleer altijd eerst wie het is.
7 | Mees heeft 12 euro op zijn rekening en betaalt automatisch 15 euro. Zijn bank staat dat toe. Wat klopt? | Hij staat 3 euro rood | Hij staat 15 euro rood § Er stond al 12 euro op. | Hij heeft nog 3 euro over § Hij betaalde meer dan hij had. | Hij staat 27 euro rood § Je hebt opgeteld in plaats van afgetrokken. | 12 min 15 is min 3. Hij leent dus 3 euro van de bank.
8 | Een telefoon kost 480 euro. Je kunt ook 24 maanden 23 euro betalen. Wat klopt? | Op afbetaling betaal je 72 euro meer | Op afbetaling betaal je evenveel § Reken na: 24 keer 23. | Op afbetaling betaal je 23 euro meer § Dat is maar één termijn. | Op afbetaling betaal je minder § 24 keer 23 is meer dan 480. | 24 keer 23 is 552 euro. Dat is 72 euro meer dan 480 euro.
8 | Elif verdient dit jaar 3 procent meer. De prijzen stijgen 5 procent. Wat merkt ze? | Ze kan minder kopen dan vorig jaar | Ze kan meer kopen dan vorig jaar § De prijzen stegen harder dan haar loon. | Ze kan precies evenveel kopen § Dan moesten loon en prijzen evenveel stijgen. | Ze kan 8 procent meer kopen § Je mag deze percentages niet optellen. | Haar koopkracht daalt, want de inflatie is hoger dan haar loonstijging.
8 | Ilias koopt drie keer op dezelfde dag iets met achteraf betalen. Wat is het grootste gevaar? | Hij raakt het overzicht kwijt | Hij krijgt de spullen nooit thuis § De spullen worden gewoon bezorgd. | Hij betaalt nu te veel belasting § Belasting verandert niet door later betalen. | Hij mag de spullen niet terugsturen § Bedenktijd geldt ook bij achteraf betalen. | Veel kleine bedragen samen kunnen een grote schuld worden.
9 | Een site belooft 20 procent winst per maand, zonder risico. Wat denk je? | Dit is waarschijnlijk oplichting | Dit is een gewone spaarrekening § Geen bank geeft zulke rente. | Dit is een staatsobligatie § Die geeft een veel lager rendement. | Dit is veilig, want er is geen risico § Hoge winst zonder risico bestaat niet. | Een hoog rendement gaat altijd samen met risico.
9 | Julia belegt al haar geld in één bedrijf. Het bedrijf gaat failliet. Wat had haar risico kleiner gemaakt? | Haar geld spreiden | Meer aandelen van hetzelfde bedrijf § Dan had ze juist nog meer verloren. | De aandelen langer vasthouden § Het bedrijf is failliet. Wachten helpt niet. | Elke dag naar de koers kijken § Kijken verandert het risico niet. | Bij spreiding ben je niet alles kwijt als één bedrijf stopt.
9 | Een gezin heeft een hypotheek met een rente die elke maand kan veranderen. De rente stijgt. Wat gebeurt er? | De maandlasten stijgen | De maandlasten dalen § Een hogere rente kost juist meer. | De schuld verdwijnt sneller § Meer rente betalen is geen aflossen. | De waarde van het huis verdubbelt § De rente zorgt daar niet voor. | Bij een variabele rente loop je het risico op hogere lasten.
`,'rente');

// ===== Markt en prijs (M) · onderbouw vo 27A: markten en marktvormen vergelijken =====
vragen('markt',`
7 | Wat is een markt voor een econoom? | Alle vragers en aanbieders van een product | Een plein met kramen op zaterdag § Dat is één soort markt. Een econoom bedoelt meer dan alleen kramen. | Een grote winkel met lage prijzen § Een winkel is één aanbieder op een markt. | Een folder met alle aanbiedingen § Een folder is reclame. | Ook alle kopers en verkopers van huizen of telefoons vormen een markt.
7 | Welke markt is een abstracte markt? | De huizenmarkt | De kaasmarkt § Daar komen kopers en verkopers op één plek samen. | De rommelmarkt § Dat is een echte plek met kramen. | De bloemenveiling § Daar wordt op een vaste plek verkocht. | Voor huizen is er niet één plek waar alle kopers en verkopers samenkomen.
7 | Wat gebeurt er meestal met de gevraagde hoeveelheid als de prijs stijgt? | Die daalt | Die stijgt § Bij een hogere prijs willen of kunnen minder mensen kopen. | Die blijft altijd gelijk § De meeste kopers letten wel op de prijs. | Die wordt meteen nul § Sommige mensen blijven kopen. | Een hogere prijs schrikt een deel van de kopers af.
7 | Wat gebeurt er meestal met de aangeboden hoeveelheid als de prijs stijgt? | Die stijgt | Die daalt § Verkopen is bij een hoge prijs juist aantrekkelijker. | Die blijft altijd gelijk § Verkopers reageren meestal op de prijs. | Die wordt meteen nul § Een hogere prijs jaagt verkopers niet weg. | Bij een hogere prijs willen verkopers graag meer verkopen.
7 | Wie zijn de vragers op de markt voor fietsen? | Mensen die een fiets willen kopen | Fabrieken die fietsen in elkaar zetten § Zij bieden fietsen aan. | Winkels die fietsen aan klanten verkopen § Tegenover de klant zijn zij aanbieder. | Verkopers die vragen of ze kunnen helpen § Vrager betekent hier koper. | Vragers willen kopen. Aanbieders willen verkopen.
7 | De oogst van aardbeien mislukt voor een groot deel. Wat gebeurt er waarschijnlijk met de prijs? | Die gaat omhoog | Die gaat omlaag § Er zijn juist minder aardbeien te koop. | Die blijft gelijk § Minder aanbod heeft meestal gevolgen voor de prijs. | Die wordt nul § Dat gebeurt niet als het aanbod kleiner wordt. | Het aanbod daalt, terwijl mensen nog evenveel willen. Dan stijgt de prijs.
7 | Een spel is opeens heel populair. Wat verandert er het eerst? | De vraag wordt groter | De vraag wordt kleiner § Populair betekent dat meer mensen het willen. | Het aanbod wordt kleiner § Populariteit verandert eerst de wens van kopers. | Het spel wordt een basisbehoefte § Een spel heb je niet nodig om te leven. | Meer mensen willen het spel kopen. De vraag stijgt dus.
7 | Waarom zijn ijsjes op een strand vaak duurder dan in de supermarkt? | Er is veel vraag en weinig andere keus | Een ijsje op het strand is altijd groter § Dat hoeft niet zo te zijn. | De overheid bepaalt de prijs op het strand § Verkopers kiezen daar zelf hun prijs. | De supermarkt mag geen winst op ijs maken § Winst maken mag gewoon. | Veel mensen willen daar nu een ijsje. Dan kan de prijs hoger zijn.
7 | Wat doet een winkel vaak met kleding die blijft liggen? | De prijs verlagen | De prijs verhogen § Dan kopen nog minder mensen het. | Meer van dezelfde kleding bestellen § Er ligt juist al te veel. | De winkel een week sluiten § Dan verkoopt de winkel niets. | Een lagere prijs lokt kopers die eerst niet wilden betalen.
7 | Wat is een veiling? | Een verkoop waarbij kopers op een product bieden | Een winkel waar alles dezelfde prijs heeft § Bij een veiling staat de prijs juist niet vast. | Een markt waar je alleen mag ruilen § Op een veiling betaal je met geld. | Een beurs waar bedrijven personeel zoeken § Dat is een banenbeurs. | Op een veiling ontstaat de prijs door te bieden.
8 | Wat is de evenwichtsprijs? | De prijs waarbij vraag en aanbod even groot zijn | De gemiddelde prijs van alle producten in een winkel § Het gaat om één product op één markt. | De laagste prijs die een winkel ooit heeft gevraagd § Dat is een bodemprijs. | De prijs die de overheid voor een product kiest § In een vrije markt ontstaat de prijs vanzelf. | Bij die prijs blijft er niets over en komt niemand tekort.
8 | De prijs ligt boven de evenwichtsprijs. Wat ontstaat er? | Een aanbodoverschot | Een vraagoverschot § Dat ontstaat juist bij een te lage prijs. | Een monopolie § Dat gaat over het aantal aanbieders. | Een evenwicht § Bij een te hoge prijs is er juist geen evenwicht. | Verkopers willen veel verkopen, maar kopers willen weinig kopen.
8 | De prijs ligt onder de evenwichtsprijs. Wat ontstaat er? | Een vraagoverschot | Een aanbodoverschot § Dat ontstaat juist bij een te hoge prijs. | Een oligopolie § Dat gaat over het aantal aanbieders. | Een evenwicht § Bij een te lage prijs is er juist geen evenwicht. | Kopers willen dan meer dan verkopers willen verkopen.
8 | Hoe loopt een normale vraaglijn als de prijs op de verticale as staat? | Van linksboven naar rechtsonder | Van linksonder naar rechtsboven § Zo loopt de aanbodlijn. | Helemaal recht omhoog § Dan reageren kopers nooit op de prijs. | Helemaal vlak § Dan is er maar één prijs mogelijk. | Bij een lagere prijs hoort een grotere gevraagde hoeveelheid.
8 | Hoe loopt een normale aanbodlijn als de prijs op de verticale as staat? | Van linksonder naar rechtsboven | Van linksboven naar rechtsonder § Zo loopt de vraaglijn. | Helemaal recht omlaag § Dan reageren verkopers nooit op de prijs. | In een rondje terug § Zo ziet een aanbodlijn er niet uit. | Bij een hogere prijs hoort een grotere aangeboden hoeveelheid.
8 | Waardoor verschuift de vraaglijn van regenlaarzen naar rechts? | Er valt wekenlang veel regen | De laarzen worden zelf goedkoper § Dan schuif je langs de lijn. De lijn zelf blijft liggen. | De fabriek krijgt goedkoper rubber § Dat verandert het aanbod. | De laarzen worden zelf duurder § Dan schuif je langs de lijn. | Door de regen willen mensen bij elke prijs meer laarzen.
8 | Waardoor verschuift de aanbodlijn van brood naar links? | Meel wordt veel duurder | Meel wordt veel goedkoper § Dan willen bakkers juist meer aanbieden. | Mensen eten liever pasta § Dat verandert de vraag. | Brood staat in een reclamefilm § Dat verandert de vraag. | Hogere kosten maken bakken minder aantrekkelijk. Het aanbod daalt bij elke prijs.
8 | Wat is betalingsbereidheid? | Het hoogste bod van een koper | Het bedrag dat een product kost om te maken § Dat is de kostprijs. | Het geld dat iemand op zijn rekening heeft § Dat is een saldo. | De tijd waarin je een rekening moet betalen § Dat is een betalingstermijn. | Is de prijs hoger dan je betalingsbereidheid, dan koop je niet.
8 | De vraag stijgt en het aanbod blijft gelijk. Wat gebeurt er met het evenwicht? | Prijs en hoeveelheid stijgen | Prijs en hoeveelheid dalen § Dat gebeurt juist als de vraag daalt. | De prijs daalt en de hoeveelheid stijgt § Dat hoort bij een groter aanbod. | De prijs stijgt en de hoeveelheid daalt § Dat hoort bij een kleiner aanbod. | Meer kopers zorgen voor een hogere prijs. Daardoor bieden verkopers meer aan.
8 | Het aanbod stijgt en de vraag blijft gelijk. Wat gebeurt er met het evenwicht? | De prijs daalt en de hoeveelheid stijgt | Prijs en hoeveelheid stijgen § Dat gebeurt juist als de vraag stijgt. | De prijs stijgt en de hoeveelheid daalt § Dat hoort bij een kleiner aanbod. | Prijs en hoeveelheid dalen § Dat gebeurt juist als de vraag daalt. | Meer aanbod maakt het product goedkoper. Daardoor kopen mensen meer.
9 | Welk product is een substituut voor koffie? | Thee | Suiker § Suiker gebruik je juist bij koffie. | Een koffiezetapparaat § Dat heb je nodig om koffie te maken. | Een koffiefilter § Dat gebruik je samen met koffie. | Thee kan koffie vervangen als warme drank.
9 | Welke twee goederen zijn complementair? | Een printer en inkt | Boter en margarine § Die kunnen elkaar juist vervangen. | Een bus en een trein § Je kunt de een in plaats van de ander nemen. | Appels en peren § Je kunt de een in plaats van de ander eten. | Complementaire goederen gebruik je samen.
9 | Koffie wordt duurder. Wat gebeurt er waarschijnlijk met de vraag naar thee? | Die stijgt | Die daalt § Een deel van de kopers stapt juist over op thee. | Die verdwijnt § Thee wordt juist aantrekkelijker. | Die blijft zeker gelijk § Thee en koffie kunnen elkaar vervangen. | Bij substituten zorgt een hogere prijs van het ene voor meer vraag naar het andere.
9 | Wat betekent prijselastische vraag? | Kopers reageren sterk op een andere prijs | Kopers reageren nauwelijks op een andere prijs § Dat is prijsinelastische vraag. | Verkopers veranderen elke dag hun prijs § Elastisch gaat over de reactie van kopers. | Kopers mogen de prijs altijd zelf kiezen § Het gaat over hoeveel zij kopen. | Bij een kleine prijsstijging kopen dan veel mensen minder.
9 | Voor welk product is de vraag het minst gevoelig voor de prijs? | Insuline voor diabetes | Een vliegreis voor de lol § Bij een hoge prijs blijven veel mensen thuis. | Een bepaald merk chips § Je kunt makkelijk een ander merk kiezen. | Een bioscoopkaartje § Mensen kunnen iets anders gaan doen. | Wie insuline nodig heeft, kan niet zonder. De vraag is inelastisch.
9 | De vraag is prijsinelastisch. De prijs stijgt. Wat gebeurt er met de omzet? | Die stijgt | Die daalt § Dat gebeurt juist bij elastische vraag. | Die wordt nul § Bijna iedereen blijft juist kopen. | Die blijft altijd gelijk § De prijs stijgt harder dan de verkoop daalt. | Er wordt maar iets minder verkocht, tegen een hogere prijs.
9 | Wat is een maximumprijs? | Een grens die de overheid stelt om kopers te beschermen | Een grens die de overheid stelt om boeren te helpen § Dat is meestal een minimumprijs. | De hoogste prijs die een klant in gedachten heeft § Dat is de betalingsbereidheid. | De prijs die een winkel rekent zonder korting § Dat is de gewone verkoopprijs. | Een voorbeeld is de hoogste huur bij veel sociale huurwoningen.
9 | De maximumprijs ligt onder de evenwichtsprijs. Welk probleem ontstaat? | Er komt een tekort | Er komt een overschot § Dat ontstaat bij een prijs boven het evenwicht. | Er komen te veel verkopers § Een lage prijs maakt verkopen juist minder aantrekkelijk. | De prijs wordt te hoog voor kopers § De prijs is juist lager dan het evenwicht. | Veel mensen willen kopen, maar weinig aanbieders willen verkopen.
9 | Jij wilt hooguit 50 euro betalen voor schoenen. Ze kosten 35 euro. Hoe groot is jouw consumentensurplus? | 15 euro | 35 euro § Dat is de prijs. | 50 euro § Dat is je betalingsbereidheid. | 85 euro § Je hebt opgeteld in plaats van afgetrokken. | 50 min 35 is 15 euro. Zoveel voordeel heb je.
9 | Waarom gebruiken economen modellen, zoals vraaglijnen? | Om de werkelijkheid eenvoudiger te maken | Om de toekomst precies te voorspellen § Een model geeft geen zekerheid. | Om alle details van een markt te laten zien § Een model laat juist details weg. | Om te bepalen wat eerlijk is § Dat is een mening, geen uitkomst van een model. | Een model laat de hoofdzaken zien. Let dus ook op wat ontbreekt.
`,'markt');
situaties('markt',`
7 | Op Koningsdag verkoopt Lotte om 9 uur geen enkel boek voor 3 euro. Om 12 uur vraagt ze 1 euro. Wat verwacht je? | Ze verkoopt meer boeken | Ze verkoopt minder boeken § Een lagere prijs trekt meestal juist kopers. | Er komen minder kopers langs § Een lage prijs jaagt kopers niet weg. | De boeken worden meer waard § De prijs gaat juist omlaag. | Bij een lagere prijs willen meer mensen kopen.
7 | Het is 32 graden en alle ventilatoren zijn uitverkocht. Wat is hier aan de hand? | De vraag is groter dan het aanbod | Het aanbod is groter dan de vraag § Dan zouden er juist ventilatoren over zijn. | De vraag en het aanbod zijn gelijk § Er is te weinig, dus er is geen evenwicht. | Er is geen vraag meer naar ventilatoren § Ze zijn juist allemaal verkocht. | Veel mensen willen er één, maar er zijn er niet genoeg.
7 | Een boer verkoopt zijn appels op het dorpsplein. Een andere boer verkoopt via internet. Wat klopt? | Ze zijn allebei aanbieder op de appelmarkt | Alleen de boer op het plein is op een markt § Ook online verkopen hoort bij de markt. | Alleen de online boer is een aanbieder § Ook de boer op het plein biedt aan. | Ze zijn allebei vrager op de appelmarkt § Ze willen verkopen, niet kopen. | De appelmarkt is meer dan één plein.
8 | Bij 4 euro willen kopers 60 broodjes en biedt de bakker er 100 aan. Hoeveel blijven er over? | 40 broodjes | 60 broodjes § Dat is het aantal dat verkocht wordt. | 100 broodjes § Dat is het hele aanbod. | 160 broodjes § Je hebt opgeteld in plaats van afgetrokken. | 100 min 60 is 40. Er is een aanbodoverschot van 40 broodjes.
8 | Kaartjes voor een concert kosten 30 euro. Er zijn 5000 kaartjes en 20.000 mensen willen er één. Wat klopt? | De prijs is te laag voor evenwicht | De prijs ligt boven de evenwichtsprijs § Dan bleven er juist kaartjes over. | De prijs is precies de evenwichtsprijs § Dan was er voor iedereen die wil betalen een kaartje. | Er is een groot aanbodoverschot § Er zijn juist te weinig kaartjes. | Er is een vraagoverschot. Bij een hogere prijs haken mensen af.
8 | Door goed weer is de tomatenoogst twee keer zo groot. Mensen eten evenveel tomaten als anders. Wat verwacht je? | De prijs van tomaten daalt | De prijs van tomaten stijgt § Dat past bij een kleinere oogst. | De vraaglijn schuift naar rechts § De wensen van kopers veranderen niet. | De aanbodlijn schuift naar links § Het aanbod wordt juist groter. | Meer aanbod bij dezelfde vraag maakt tomaten goedkoper.
9 | Benzine wordt 10 procent duurder. Mensen tanken 2 procent minder. Wat klopt? | De vraag is prijsinelastisch | De vraag is prijselastisch § Dan zou de verkoop meer dan 10 procent dalen. | De vraaglijn schuift naar rechts § De prijs zelf verandert, dus je schuift langs de lijn. | De omzet van benzine daalt § De prijs stijgt harder dan de verkoop daalt. | De hoeveelheid verandert veel minder dan de prijs.
9 | Spelcomputers worden veel goedkoper. Wat verwacht je op de markt voor spellen? | De vraag naar spellen stijgt | De vraag naar spellen daalt § Meer spelcomputers betekent juist meer spellen. | Het aanbod van spellen verdwijnt § Makers zien juist meer klanten. | Er verandert niets, want het zijn twee markten § De twee producten horen bij elkaar. | Spellen en spelcomputers zijn complementair.
9 | In een stad mag een kamer hooguit 400 euro kosten. Het evenwicht ligt op 600 euro. Wat merk je als student? | Er zijn lange wachtlijsten | Er staan veel kamers leeg § Leegstand past bij een te hoge prijs. | Er komen snel veel kamers bij § Verhuren wordt juist minder aantrekkelijk. | Elke kamer kost 600 euro § De maximumprijs verbiedt dat. | Bij 400 euro is er meer vraag dan aanbod.
`,'markt');
vragen('marktvormen',`
7 | Wat is een concurrent van een bedrijf? | Een bedrijf dat dezelfde klanten wil | Een bedrijf dat grondstoffen aan jou levert § Dat is een leverancier. | Een klant die vaak terugkomt § Dat is een vaste klant. | Een werknemer die ontslag neemt § Die werkte juist voor het bedrijf. | Concurrenten verkopen iets wat op elkaar lijkt.
7 | Wat levert concurrentie klanten vaak op? | Lagere prijzen en meer keus | Hogere prijzen en minder keus § Dat past juist bij weinig concurrentie. | Overal precies dezelfde winkels § Bedrijven willen zich juist onderscheiden. | Producten zonder kosten § Elk product kost iets om te maken. | Bedrijven doen hun best om klanten te winnen.
7 | Hoe kan een kleine winkel opvallen naast een grote keten? | Met goed persoonlijk advies | Met minder producten én hogere prijzen § Dat maakt de winkel juist minder aantrekkelijk. | Met kortere tijden waarop hij open is § Dan kunnen klanten juist minder vaak komen. | Met een verbod voor de keten § Een winkel mag een ander niet verbieden. | Service en advies zijn manieren om je te onderscheiden.
7 | Wat is een marktaandeel? | Jouw deel van de hele verkoop | Een bewijs dat je mede-eigenaar bent § Dat is een aandeel in een bedrijf. | De prijs van een kraam op de markt § Dat is staangeld. | Het aantal klanten in één winkel per dag § Dat zegt niets over de hele markt. | Verkoopt een bedrijf 3 van de 10 fietsen, dan is het marktaandeel 30 procent.
7 | Wat hoort bij het assortiment van een sportwinkel? | Alles wat er te koop is | Alle mensen die in de winkel werken § Dat is het personeel. | Alle klanten die iets komen kopen § Dat is de klantenkring. | Alle reclame die de winkel maakt § Dat hoort bij promotie. | Een breed assortiment geeft klanten meer keus.
7 | Welke twee bedrijven zijn elkaars directe concurrent? | Twee pizzeria's in dezelfde straat | Een bakker en een fietsenmaker § Ze verkopen iets heel anders. | Een kapper en een slager § Ze verkopen iets heel anders. | Een boer en zijn eigen winkel § De winkel is van de boer zelf. | Ze proberen dezelfde klanten te krijgen met hetzelfde soort eten.
7 | Wat is een voordeel van een webwinkel voor de verkoper? | Hij bespaart op winkelhuur | Hij hoeft nooit iets te bezorgen § Een webwinkel moet juist veel bezorgen. | Hij heeft geen concurrenten meer § Online zijn er juist veel concurrenten. | Hij hoeft geen belasting te betalen § Ook webwinkels betalen belasting. | Daar staat tegenover dat bezorgen en retouren geld kosten.
7 | Wat is franchise? | Een eigen zaak onder de naam van een keten | Een winkel die alleen Franse producten verkoopt § Het woord heeft niets met Frankrijk te maken. | Een winkel die van de gemeente is § Een franchisezaak heeft een eigen ondernemer. | Een korting voor klanten die vaak komen § Dat is een spaaractie. | De ondernemer betaalt de keten voor de naam en de hulp.
7 | Twee winkels verlagen steeds hun prijs om de ander te verslaan. Hoe heet dat? | Een prijzenoorlog | Een prijsafspraak § Dan werken ze juist samen. | Een veiling § Bij een veiling bieden kopers. | Een fusie § Dan worden twee bedrijven één. | Klanten hebben voordeel, maar de winkels verdienen minder.
7 | Waarom geven winkels klantenkaarten? | Zodat klanten terugkomen | Zodat klanten minder kopen § Een winkel wil juist meer verkopen. | Zodat klanten langer moeten wachten § Dat jaagt klanten weg. | Zodat klanten bij een ander kopen § De kaart moet dat juist voorkomen. | Met korting en acties blijven klanten bij dezelfde winkel. De winkel leert ook wat ze kopen.
8 | Wat is een monopolie? | Een markt met één aanbieder | Een markt met één koper § Bij een monopolie gaat het om de aanbieder. | Een markt met heel veel kleine aanbieders § Dat lijkt op volledige mededinging. | Een markt met een paar grote aanbieders § Dat is een oligopolie. | Een voorbeeld is het bedrijf dat in jouw regio het kraanwater levert.
8 | Welke markt is een oligopolie? | De markt voor mobiele netwerken | De markt voor kraanwater in jouw regio § Daar is maar één aanbieder. | De markt voor kappers in Nederland § Daar zijn heel veel aanbieders. | De markt voor tarwe in de wereld § Daar zijn heel veel boeren. | In Nederland zijn er maar een paar bedrijven met een eigen mobiel netwerk.
8 | Wat past bij monopolistische concurrentie? | Veel aanbieders met net andere producten | Eén aanbieder met één product § Dat is een monopolie. | Een paar aanbieders met grote fabrieken § Dat past bij een oligopolie. | Veel aanbieders met precies hetzelfde product § Dat is volledige mededinging. | Kappers en restaurants zijn voorbeelden. Ze zijn allemaal net anders.
8 | Wat past bij volledige mededinging? | Eén aanbieder kan de prijs niet bepalen | Eén aanbieder bepaalt de prijs voor iedereen § Dat past bij een monopolie. | De overheid bepaalt de prijs elke dag § De prijs ontstaat door vraag en aanbod. | Elke klant krijgt een andere prijs § Iedereen verkoopt hetzelfde product tegen de marktprijs. | Er zijn zoveel aanbieders dat één bedrijf geen invloed heeft.
8 | Wat is een homogeen product? | Een product dat overal gelijk is | Een product dat elke maker anders maakt § Dat is een heterogeen product. | Een product dat alleen in Nederland te koop is § Het gaat niet om de plaats. | Een product dat uit één stuk bestaat § Het gaat om hoe de koper het ziet. | Voor een meelfabriek maakt het niet uit welke boer de tarwe levert.
8 | Welk product is het duidelijkst heterogeen? | Een paar sportschoenen | Een kilo witte kristalsuiker § Suiker van verschillende makers lijkt sterk op elkaar. | Een zak tarwe voor meel § Tarwe van verschillende boeren is bijna gelijk. | Een kilo fijn zout § Zout van verschillende makers is bijna gelijk. | Kopers zien verschil in merk, model en kwaliteit.
8 | Waarom letten grote supermarkten sterk op elkaars prijzen? | Klanten stappen makkelijk over | De wet verplicht ze tot dezelfde prijzen § Dezelfde prijzen afspreken is juist verboden. | Ze zijn allemaal van dezelfde eigenaar § Het zijn verschillende bedrijven. | Ze hebben geen andere concurrenten nodig § Dat verklaart het gedrag niet. | In een oligopolie heeft de actie van één bedrijf direct gevolgen voor de andere.
8 | Waarom maken bedrijven bij heterogene producten veel reclame? | Ze willen opvallen met hun product | Ze willen dat alle producten op elkaar lijken § Dan zou reclame juist minder zin hebben. | Ze mogen de prijs niet zelf bepalen § Dat mogen ze meestal wel. | Ze hebben helemaal geen concurrenten § Er zijn juist vaak veel concurrenten. | Een bekend merk kan een iets hogere prijs vragen.
8 | Wat bepaalt vooral welke marktvorm er is? | Het aantal aanbieders en het soort product | Het aantal straten en het soort winkel § De plek is niet het belangrijkste. | De leeftijd en het inkomen van de kopers § Dat is van belang voor een doelgroep. | De hoogte van de belasting op het product § Belasting bepaalt de marktvorm niet. | Kijk ook of nieuwe bedrijven makkelijk kunnen beginnen.
9 | Wat is een kartel? | Een verboden afspraak tussen bedrijven | Een strijd tussen bedrijven om de prijs § Dat is juist concurrentie. | Een overname van een grote leverancier § Dat is een overname. | Een vergunning voor maar één bedrijf § Dat kan een monopolie zijn. | Denk aan afspraken over prijzen of het verdelen van klanten.
9 | Waarom zijn prijsafspraken tussen concurrenten verboden? | Klanten betalen daardoor te veel | Winkels verdienen daardoor te weinig § Bedrijven verdienen er juist meer door. | Klanten krijgen daardoor te veel keus § De keus wordt juist minder echt. | De overheid mist daardoor alle btw § Over de prijs wordt nog steeds btw betaald. | Zonder echte concurrentie blijft de prijs kunstmatig hoog.
9 | Wat doet de ACM als twee grote bedrijven willen fuseren? | De concurrentie bewaken | De nieuwe naam van het bedrijf bedenken § Dat doen de bedrijven zelf. | De aandelen van beide bedrijven kopen § De ACM is een toezichthouder, geen koper. | De fusie altijd meteen verbieden § Veel fusies mogen gewoon. | Krijgt het nieuwe bedrijf te veel macht, dan kan de ACM het verbieden.
9 | Wat is een hoge toetredingsdrempel? | Beginnen kost heel veel geld | Klanten moeten een trapje op § Het gaat om nieuwe bedrijven, niet om een echte drempel. | Producten zijn heel goedkoop te maken § Dat maakt beginnen juist makkelijker. | Iedereen mag zonder regels beginnen § Dan is de drempel juist laag. | Een eigen treinspoor of netwerk aanleggen kan bijna niemand betalen.
9 | Wat is het doel van een patent? | Een idee een tijd beschermen | Bedrijven mogen hun product nooit meer veranderen § Verbeteren mag altijd. | Klanten krijgen een uitvinding gratis § Een patent maakt het product niet gratis. | Alle bedrijven mogen een uitvinding meteen namaken § Dat voorkomt een patent juist. | Zo kan de uitvinder de kosten van het onderzoek terugverdienen.
9 | Wat is een netwerkeffect? | Een app wordt nuttiger als meer mensen hem gebruiken | Een app wordt trager als het internet uitvalt § Dat is een technisch probleem. | Een app wordt duurder als er meer reclame is § Dat heeft niets met een netwerkeffect te maken. | Een app wordt beter als hij minder gebruikers heeft § Het is precies andersom. | Daarom blijven veel mensen bij dezelfde berichtenapp als hun vrienden.
9 | Waarom kan een groot platform marktmacht krijgen? | Iedereen zit daar al | De wet verbiedt andere platforms § Andere platforms mogen gewoon beginnen. | Een platform heeft nooit kosten § Een platform heeft hoge kosten. | Gebruikers zijn verplicht om lid te worden § Niemand is verplicht. | Door het netwerkeffect trekt het grootste platform steeds meer mensen.
9 | Wat is een natuurlijk monopolie? | Eén netwerk is goedkoper dan meerdere | Eén bedrijf verkoopt alleen producten uit de natuur § Het woord natuurlijk betekent hier vanzelf ontstaan. | Eén bedrijf koopt al zijn concurrenten op § Dat is machtsvorming door overnames. | Eén bedrijf is eigenaar van een natuurgebied § Het gaat om de kosten van een netwerk. | Twee waterleidingen naar elk huis leggen is veel te duur.
9 | Hoe beschermt de overheid klanten bij een monopolie op stroomkabels? | Met toezicht op de tarieven | Met een verbod op stroom § Dan heeft niemand meer stroom. | Met reclame voor het bedrijf § Reclame beschermt klanten niet. | Met een hogere winst voor het bedrijf § Dan betalen klanten juist meer. | De ACM bepaalt hoeveel netbeheerders hooguit mogen rekenen.
9 | Waarom verkoopt een bedrijf soms tijdelijk onder de kostprijs? | Om concurrenten weg te jagen | Om minder klanten te krijgen § Een lage prijs trekt juist klanten. | Om meer winst per product te maken § Per product maakt het bedrijf juist verlies. | Om de btw niet te hoeven betalen § Ook bij een lage prijs betaal je btw. | Een bedrijf met veel macht mag dat niet zomaar doen.
9 | Wat is een nadeel van heel veel concurrentie voor werknemers? | Bedrijven kunnen op lonen willen besparen | Bedrijven hebben dan nooit personeel nodig § Ook dan is er personeel nodig. | Werknemers mogen dan niet van baan wisselen § Dat mag altijd. | Werknemers betalen dan hogere btw § De btw is voor iedereen gelijk. | Lage prijzen zijn fijn voor kopers, maar zetten ook druk op de kosten.
`,'markt');
situaties('marktvormen',`
7 | In een dorp opent een tweede snackbar. De eerste snackbar verlaagt de prijs van friet. Waarom? | Om klanten te houden | Om minder friet te verkopen § Een lagere prijs trekt juist kopers. | Omdat de tweede snackbar dat bepaalt § Elke snackbar kiest zijn eigen prijs. | Omdat friet maken goedkoper is geworden § Daar staat niets over in de tekst. | Door de concurrentie moet de eerste snackbar beter zijn best doen.
7 | Van de 200 scooters in een stad verkocht winkel A er 50. Wat is het marktaandeel van winkel A? | 25 procent | 50 procent § Dat is het aantal scooters, niet het deel. | 75 procent § Dat is het deel van alle andere winkels samen. | 4 procent § Je hebt 200 door 50 gedeeld. Het moet andersom. | 50 gedeeld door 200 is een kwart. Dat is 25 procent.
7 | Amira begint een koffiezaak onder de naam van een bekende keten. Ze betaalt de keten elke maand. Wat is dit? | Franchise | Een kartel § Dat is een verboden afspraak tussen concurrenten. | Een webwinkel § Zij heeft een echte zaak. | Een monopolie § Er zijn nog veel andere koffiezaken. | Zij gebruikt de naam en de regels van de keten.
8 | In een straat zitten twaalf restaurants. Ze hebben allemaal een eigen keuken en sfeer. Welke marktvorm is dit? | Monopolistische concurrentie | Volledige mededinging § Dan zou het eten overal precies gelijk zijn. | Oligopolie § Daar zijn maar een paar grote aanbieders. | Monopolie § Daar is maar één aanbieder. | Er zijn veel aanbieders en hun producten verschillen.
8 | Vier grote bedrijven verkopen samen bijna alle benzine in een land. Welke marktvorm is dit? | Oligopolie | Monopolie § Dan was er maar één bedrijf. | Volledige mededinging § Dan waren er heel veel kleine bedrijven. | Monopolistische concurrentie § Dan waren er veel bedrijven. | Een paar grote aanbieders hebben samen bijna de hele markt.
8 | Een boer wil zijn tarwe 10 procent duurder verkopen dan alle andere boeren. Wat gebeurt er? | Kopers gaan naar een andere boer | Kopers betalen de hogere prijs graag § Ze kunnen precies dezelfde tarwe goedkoper krijgen. | Alle boeren verhogen meteen hun prijs § Eén boer heeft daar geen invloed op. | Zijn tarwe wordt een ander product § Tarwe blijft voor de koper gelijk. | Tarwe is homogeen. Eén boer kan de prijs dus niet bepalen.
9 | Drie bouwbedrijven spreken stiekem af wie welke opdracht krijgt. Wat is dit? | Een kartel | Een fusie § Dan zouden ze één bedrijf worden. | Een franchise § Dan gebruiken ze de naam van een keten. | Een patent § Dat beschermt een uitvinding. | Ze schakelen de concurrentie uit. De ACM kan een hoge boete geven.
9 | Iedereen in je klas gebruikt berichtenapp A. App B is beter, maar bijna niemand heeft hem. Waarom stap je niet over? | Het netwerkeffect houdt je bij app A | App B is te duur om te maken § Dat zegt niets over jouw keuze. | App A heeft een maximumprijs § Een maximumprijs speelt hier geen rol. | App B is verboden door de ACM § Een betere app is niet verboden. | Een berichtenapp is pas nuttig als je vrienden hem ook hebben.
9 | Het patent op een medicijn is afgelopen. Nu mogen anderen het ook maken. Wat verwacht je? | De prijs daalt | De prijs stijgt § Meer aanbieders zorgen meestal voor een lagere prijs. | Het medicijn verdwijnt § Er komen juist meer makers. | Er blijft één aanbieder § Anderen mogen het nu ook maken. | Er komt concurrentie bij. Dat drukt de prijs.
`,'markt');

// ===== Werk en bedrijf (W) · onderbouw vo 27A: sectoren, organisatievormen, contracten; 27B: financiële overzichten =====
vragen('werk',`
7 | Wat is loon? | Een beloning voor arbeid | Een beloning voor spaargeld § Dat is rente. | Een beloning voor het verhuren van grond § Dat is pacht. | Een beloning voor ondernemen § Dat is winst. | Voor elke manier om inkomen te verdienen bestaat een eigen woord.
7 | Welk bedrijf hoort bij de primaire sector? | Een melkveebedrijf | Een fabriek voor kaas § Die verwerkt melk en hoort bij de secundaire sector. | Een winkel met kaas § Die verkoopt en hoort bij de tertiaire sector. | Een ziekenhuis § Dat hoort bij de quartaire sector. | De primaire sector haalt producten direct uit de natuur.
7 | Welk bedrijf hoort bij de secundaire sector? | Een meubelfabriek | Een visser § Die hoort bij de primaire sector. | Een winkel met meubels § Die hoort bij de tertiaire sector. | Een basisschool § Die hoort bij de quartaire sector. | De secundaire sector maakt producten van grondstoffen.
7 | De quartaire sector geeft diensten zonder winstdoel. Welk beroep hoort daarbij? | Verpleegkundige | Bakker in een broodfabriek § Die maakt een product. Dat is de secundaire sector. | Kassamedewerker in een supermarkt § Een winkel hoort bij de tertiaire sector. | Bloementeler § Die hoort bij de primaire sector. | Zorg, onderwijs en politie horen bij de quartaire sector.
7 | In welke sectoren werken de meeste mensen in Nederland? | In de diensten | In de landbouw § Daar werkt maar een klein deel. | In de fabrieken § Daar werken minder mensen dan in de diensten. | In de visserij § Daar werkt maar een heel klein deel. | Denk aan winkels, vervoer, zorg, onderwijs en kantoren.
7 | Wie is de werkgever? | De baas van het personeel | De collega die het langst werkt § Ook die collega is een werknemer. | De klant die de rekening betaalt § De klant koopt een product of dienst. | De stagiair die het vak leert § Die leert juist van de werkgever. | De werkgever geeft werk. De werknemer doet het werk.
7 | Wat staat er in een arbeidscontract? | Afspraken over loon en werktijd | Afspraken over de prijs in de winkel § Dat is iets tussen winkel en klant. | Een lijst van alle klanten § Dat hoort niet in een contract over werk. | De cijfers van je school § Die staan op een rapport. | Lees een contract goed voordat je tekent.
7 | Wat is vrijwilligerswerk? | Werk zonder gewoon loon | Werk waar je dubbel voor betaald krijgt § Vrijwilligers krijgen geen gewoon loon. | Werk dat je van de rechter moet doen § Dat is een taakstraf. | Werk dat je baas je extra geeft § Dat is overwerk. | Vrijwilligers helpen bijvoorbeeld bij een sportclub of voedselbank.
7 | Waarom werken mensen, behalve voor het geld? | Voor het contact | Voor meer vaste lasten § Niemand werkt om meer kosten te krijgen. | Voor een hogere huur § Dat is geen reden om te werken. | Voor minder vrije tijd § Dat is een gevolg, geen reden. | Werk kan ook plezier, waardering en een doel geven.
7 | Waarom zijn er extra regels voor werk door jongeren? | School en gezondheid gaan voor | Jongeren zijn altijd slechter in hun werk § Dat klopt niet en is niet de reden. | Jongeren hebben geen geld nodig § Ook jongeren kunnen geld gebruiken. | Bedrijven willen geen jongeren § Veel bedrijven hebben jongeren in dienst. | Daarom mag je bijvoorbeeld niet elk werk doen en niet 's nachts werken.
8 | Op een loonstrook staat 2000 euro bruto en 1700 euro netto. Waar gaat het verschil naartoe? | Naar belasting en premies | Naar de winst van de werkgever § De werkgever draagt het af. Het is geen winst. | Naar de rente van de bank § De bank houdt niets in op je loon. | Naar het loon van je collega's § Ieder krijgt eigen loon. | Je nettoloon komt op je rekening.
8 | Supermarkten en vakbonden spreken loon en vakantie af voor al het winkelpersoneel. Hoe heten die afspraken samen? | Een cao | Een proeftijd § Dat is de eerste tijd in een nieuwe baan. | Een loonstrook § Daarop staat wat jij verdient. | Een polis § Die krijg je bij een verzekering. | Een cao geldt voor veel werknemers tegelijk.
8 | Wie onderhandelen er over een cao? | Bonden en werkgevers | Klanten en winkeliers samen § Zij hebben niets met de cao te maken. | Scholen en leerlingen § Een cao gaat over werk. | Banken en spaarders § Een cao gaat over arbeid, niet over sparen. | De vakbond spreekt namens de werknemers.
8 | Wat is een flexibel contract? | Een contract met minder zekerheid | Een contract zonder afspraken over loon § Ook dan heb je recht op loon. | Een contract waarbij je zelf je loon bepaalt § Over loon maak je samen afspraken. | Een contract dat altijd voor je leven geldt § Dat past eerder bij een vaste baan. | Denk aan een uitzendkracht, een oproepkracht of een tijdelijke baan.
8 | Wat is een voordeel van een vast contract voor de werknemer? | Meer zekerheid over inkomen | Elke dag ander werk § Dat staat los van het soort contract. | Geen belasting over je loon § Ook met een vast contract betaal je belasting. | Je kunt nooit ontslagen worden § Ontslag kan, maar er zijn strenge regels. | Met een vast contract is ook een huis kopen vaak makkelijker.
8 | Wat mag in de proeftijd? | Beide kanten mogen meteen stoppen | Alleen de werkgever mag stoppen § Ook de werknemer mag stoppen. | De werkgever hoeft geen loon te betalen § Je hebt gewoon recht op loon. | De werknemer mag gratis overwerken § De proeftijd verandert niets aan het recht op loon. | Zo kunnen werkgever en werknemer kijken of het werk past.
8 | Wat is een voordeel van arbeidsverdeling? | Het werk gaat sneller | Iedereen moet alles kunnen § Bij arbeidsverdeling doet ieder juist een deel. | Er zijn nooit meer fouten § Fouten kunnen altijd gebeuren. | Het werk wordt altijd leuker § Eentonig werk kan juist saai zijn. | Ieder doet waar hij goed in is. Samen maken ze meer.
8 | Waarom staakt een groep werknemers soms? | Om betere afspraken af te dwingen | Om extra vakantie zonder reden te nemen § Een staking heeft een doel, zoals meer loon. | Om klanten korting te geven § Klanten hebben juist last van een staking. | Om de winst van het bedrijf te verhogen § Een staking kost het bedrijf juist geld. | Staken is een drukmiddel als het overleg vastloopt.
8 | Wat bepaalt mede hoe hoog je loon is? | Je opleiding en ervaring | De kleur van je werkkleding § Kleding bepaalt je loon niet. | Het aantal broers en zussen § Je gezin bepaalt je loon niet. | De afstand tot de supermarkt § Dat heeft niets met je werk te maken. | Ook verantwoordelijkheid en schaarste aan personeel tellen mee.
9 | Wie hoort bij de beroepsbevolking? | Iemand die werk zoekt en kan beginnen | Een scholier van 13 jaar zonder baan § De beroepsbevolking begint bij 15 jaar. | Een gepensioneerde die geen werk zoekt § Wie niet werkt en niet zoekt, telt niet mee. | Een ouder die thuisblijft en niet zoekt § Wie niet werkt en niet zoekt, telt niet mee. | Werkenden en werklozen vormen samen de beroepsbevolking.
9 | Wanneer telt iemand volgens het CBS als werkloos? | Geen betaald werk, maar wel op zoek | Geen betaald werk en ook niet op zoek § Dan hoor je niet bij de beroepsbevolking. | Wel werk, maar te weinig vrije tijd § Wie betaald werk heeft, is niet werkloos. | Wel werk, maar op zoek naar iets leukers § Wie betaald werk heeft, is niet werkloos. | Ook moet je op korte termijn kunnen beginnen.
9 | Wat is frictiewerkloosheid? | Even zonder werk tussen twee banen | Zonder werk door een lange economische crisis § Dat is conjuncturele werkloosheid. | Zonder werk doordat een beroep verdwijnt § Dat is structurele werkloosheid. | Zonder werk doordat het winter is § Dat is seizoenswerkloosheid. | Een nieuwe baan vinden kost gewoon wat tijd.
9 | Welk voorbeeld past bij conjuncturele werkloosheid? | Mensen kopen minder, dus fabrieken ontslaan personeel | Een ijsverkoper heeft in de winter geen werk § Dat is seizoenswerkloosheid. | Een robot neemt het werk voorgoed over § Dat is structurele werkloosheid. | Een kok zoekt twee weken naar een nieuwe baan § Dat is frictiewerkloosheid. | De oorzaak is een tijdelijke daling van de bestedingen.
9 | Wat is arbeidsproductiviteit? | De productie per werknemer in een bepaalde tijd | Het aantal werknemers in een bedrijf § Dat is de omvang van het personeel. | De tijd die je nodig hebt om naar je werk te reizen § Dat is reistijd. | Het loon dat iemand per uur verdient § Dat is het uurloon. | Betere machines en scholing kunnen de productiviteit verhogen.
9 | Wat is een krappe arbeidsmarkt? | Er zijn meer vacatures dan werklozen | Er zijn meer werklozen dan vacatures § Dat is een ruime arbeidsmarkt. | Er zijn te weinig bedrijven die mensen zoeken § Bedrijven zoeken juist veel mensen. | Er zijn alleen banen in kleine kantoren § Krap gaat niet over de ruimte. | Werkgevers moeten dan moeite doen om personeel te vinden.
9 | Wat gebeurt er vaak met lonen op een krappe arbeidsmarkt? | Die stijgen | Die dalen § Werkgevers moeten juist meer bieden. | Die verdwijnen § Werknemers krijgen altijd loon. | Die worden overal gelijk § Er blijven verschillen tussen beroepen. | De vraag naar personeel is groter dan het aanbod.
9 | Wat is een zzp'er? | Iemand die voor zichzelf werkt zonder personeel | Iemand die een vaste baan heeft bij de overheid § Dat is een ambtenaar. | Iemand die een groot bedrijf leidt § Een zzp'er heeft geen personeel. | Iemand die voor een uitzendbureau werkt § Dat is een uitzendkracht. | De letters betekenen: zelfstandige zonder personeel.
9 | Welk risico heeft een zzp'er vooral? | Geen inkomen bij ziekte | Een baas die te veel bepaalt § Een zzp'er is zijn eigen baas. | Een te lange opzegtermijn § Een zzp'er heeft geen gewoon arbeidscontract. | Te veel collega's in dienst § Een zzp'er heeft geen personeel. | Een werknemer krijgt bij ziekte loon doorbetaald. Een zzp'er moet het zelf regelen.
9 | Welk gevolg kan automatisering hebben? | Sommige banen verdwijnen en andere ontstaan | Er is voor niemand ooit nog werk § Er komen ook nieuwe banen bij. | Alle lonen worden precies gelijk § Automatisering kan verschillen juist groter maken. | Mensen hoeven nooit meer iets te leren § Bijleren wordt juist belangrijker. | Machines nemen taken over, maar iemand moet ze maken en onderhouden.
9 | Wat klopt over de loonkosten voor een werkgever? | Die zijn hoger dan het brutoloon | Die zijn gelijk aan het nettoloon § De werkgever betaalt veel meer dan het nettoloon. | Die zijn lager dan het nettoloon § Dat kan niet. Het nettoloon zit erin. | Die zijn altijd gelijk aan het brutoloon § Er komen nog premies bij. | De werkgever betaalt ook sociale premies en vaak pensioen.
`,'werk');
situaties('werk',`
7 | Een boer melkt koeien. Een fabriek maakt er yoghurt van. Een winkel verkoopt de yoghurt. Welke sectoren zie je, in volgorde? | Primair, secundair, tertiair | Tertiair, secundair, primair § Je hebt de volgorde omgedraaid. | Primair, tertiair, secundair § De fabriek maakt iets. Dat is secundair. | Secundair, primair, tertiair § De boer hoort bij de primaire sector. | Van natuur, naar fabriek, naar winkel.
7 | Sophie werkt op zaterdag 6 uur en verdient 7 euro per uur. Hoeveel verdient ze die dag? | 42 euro | 13 euro § Je hebt opgeteld in plaats van vermenigvuldigd. | 48 euro § Je rekende met 8 euro per uur. | 36 euro § Je rekende met 6 euro per uur. | 6 keer 7 is 42 euro.
7 | Ayoub helpt elke week gratis bij de voedselbank. Wat levert het hem vooral op? | Ervaring en contact | Een vast salaris per maand § Hij werkt gratis. | Rente op zijn spaargeld § Rente krijg je bij sparen. | Winst uit een eigen bedrijf § Hij heeft hier geen bedrijf. | Werk kan waarde hebben zonder loon.
8 | Jesse verdient 2400 euro bruto. Er gaat 500 euro aan belasting en premies af. Hoeveel krijgt hij netto? | 1900 euro | 2900 euro § Belasting en premies gaan eraf, niet erbij. | 2400 euro § Dat is het brutoloon. | 500 euro § Dat is wat er wordt ingehouden. | 2400 min 500 is 1900 euro.
8 | Een oproepkracht werkt de ene week 20 uur en de andere week 4 uur. Wat is voor haar het grootste nadeel? | Haar inkomen is onzeker | Haar loon is altijd te hoog § Wisselende uren betekenen geen hoog loon. | Ze mag geen lid worden van een vakbond § Dat mag iedereen. | Ze heeft geen recht op loon § Voor gewerkte uren krijgt ze loon. | Bij wisselende uren is een begroting maken lastig.
8 | In een fietsfabriek doet iedere werknemer één handeling. Samen maken ze meer fietsen dan eerst. Hoe heet dat? | Arbeidsverdeling | Zelfvoorziening § Dan maakt iemand alles zelf. | Vrijwilligerswerk § Ze krijgen gewoon loon. | Concurrentie § Ze werken juist samen. | Door het werk te verdelen stijgt de productie.
9 | In een land werken 9 miljoen mensen. 1 miljoen mensen zijn werkloos. Hoe hoog is de werkloosheid? | 10 procent | 11 procent § Je deelt door de werkenden. Deel door de hele beroepsbevolking. | 1 procent § Het gaat om 1 van de 10 miljoen, niet om 1 van de 100. | 90 procent § Dat is het deel dat wel werkt. | De beroepsbevolking is 10 miljoen. 1 van de 10 is 10 procent.
9 | Een reisbureau sluit, omdat bijna iedereen online boekt. De medewerkers vinden geen baan meer in dit vak. Welke werkloosheid is dit? | Structurele werkloosheid | Seizoenswerkloosheid § Het werk komt niet na een seizoen terug. | Frictiewerkloosheid § Ze zijn niet even tussen twee banen. | Conjuncturele werkloosheid § De oorzaak is blijvend, geen tijdelijke daling. | Het werk verandert blijvend. Omscholing kan helpen.
9 | Een bakkerij maakt met 4 mensen 800 broden per dag. Na een nieuwe oven zijn het er 1000. Hoeveel broden zijn dat nu per werknemer? | 250 broden | 200 broden § Dat was de productiviteit vóór de nieuwe oven. | 1000 broden § Dat is de productie van iedereen samen. | 50 broden § Dat is de stijging per werknemer. | 1000 gedeeld door 4 is 250. De productiviteit is gestegen.
`,'werk');
vragen('bedrijf',`
7 | Wat is omzet? | Wat een bedrijf met verkopen ontvangt | Wat een bedrijf aan het eind overhoudt § Dat is winst. | Wat een bedrijf aan personeel betaalt § Dat zijn loonkosten. | Wat een bedrijf van de bank leent § Dat is een lening. | Omzet is de prijs keer het aantal verkochte producten.
7 | Hoe bereken je winst? | Omzet min kosten | Omzet plus kosten § Kosten gaan van je omzet af. | Kosten min omzet § Je hebt het omgedraaid. | Prijs keer aantal § Zo bereken je de omzet. | Pas als alle kosten betaald zijn, weet je de winst.
7 | Wat is de afzet van een ijssalon? | Het aantal verkochte ijsjes | Het geld van alle verkochte ijsjes § Dat is de omzet. | Het aantal ijsjes dat smelt § Dat is verlies van voorraad. | De prijs van één ijsje § Dat is de verkoopprijs. | Afzet tel je in stuks, omzet in euro's.
7 | Wanneer maakt een bedrijf verlies? | Als de kosten hoger zijn dan de omzet | Als de omzet hoger is dan de kosten § Dan maakt het bedrijf juist winst. | Als de prijs in de winkel gelijk blijft § Dat zegt nog niets over verlies. | Als er een klant minder binnenkomt § Eén klant minder betekent nog geen verlies. | Te lang verlies maken kan leiden tot een faillissement.
7 | Wat is de inkoopprijs? | Wat de winkel zelf voor een product betaalt | Wat de klant in de winkel betaalt § Dat is de verkoopprijs. | Wat de winkel aan huur betaalt § Dat zijn huisvestingskosten. | Wat de klant met korting bespaart § Dat is het kortingsbedrag. | De verkoopprijs is hoger, want de winkel heeft ook andere kosten.
7 | Welke kosten heeft een fietsenmaker? | Huur en gereedschap | Klanten en omzet § Omzet komt binnen. Dat zijn geen kosten. | Winst en spaargeld § Winst is wat overblijft. | Rente op zijn spaargeld § Die krijgt hij juist. | Ook onderdelen, energie en loon zijn kosten.
7 | Wat is een ondernemer? | Iemand die een eigen bedrijf heeft | Iemand die elke dag iets nieuws koopt § Dat is een consument. | Iemand die in een winkel in dienst is § Dat is een werknemer. | Iemand die geld van de overheid krijgt § Dat kan iemand met een uitkering zijn. | Een ondernemer beslist zelf en loopt ook risico.
7 | Wat is een bedrijfskolom? | De weg van grondstof tot klant | De rij klanten die voor de kassa staat § Het gaat om bedrijven na elkaar. | De reclamezuil voor een winkel § Dat is een plek voor reclame. | De lijst met namen van het personeel § Dat is een personeelslijst. | Denk aan boer, fabriek, groothandel en winkel.
7 | Wat doet een groothandel? | Veel tegelijk aan winkels verkopen | Losse producten aan mensen uitlenen § Een groothandel verkoopt. | Grondstoffen uit de natuur halen § Dat doen bijvoorbeeld boeren en mijnen. | Alleen heel grote producten maken § Groot gaat hier over de hoeveelheid. | De groothandel staat tussen de fabriek en de winkel.
7 | Waarom maakt een bedrijf niet alleen producten, maar ook een plan? | Om te weten of het genoeg kan verdienen | Om geen klanten meer nodig te hebben § Zonder klanten verdient een bedrijf niets. | Om nooit belasting te betalen § Elk bedrijf heeft met belasting te maken. | Om zeker te zijn van winst § Een plan helpt, maar geeft geen zekerheid. | In een plan staan bijvoorbeeld de klanten, de kosten en de prijs.
8 | Welke kosten zijn vaste kosten voor een bakker? | De huur van de winkel | Het meel voor het brood § Meer brood betekent meer meel. Dat is variabel. | De zakjes om het brood § Meer brood betekent meer zakjes. | De gist in het deeg § Meer brood betekent meer gist. | De huur blijft gelijk, ook als de bakker meer brood bakt.
8 | Welke kosten zijn variabele kosten voor een kledingmaker? | De stof voor de broeken | De verzekering van het atelier § Die blijft gelijk bij meer broeken. | De huur van het atelier § Die blijft gelijk bij meer broeken. | Het abonnement op internet § Dat blijft gelijk bij meer broeken. | Voor elke extra broek is meer stof nodig.
8 | Wat is brutowinst van een winkel? | Omzet min inkoop | Omzet min alle kosten § Dat is de nettowinst. | Inkoopwaarde min omzet § Je hebt het omgedraaid. | Omzet plus btw § Btw is niet voor de winkel zelf. | Van de brutowinst betaalt de winkel nog huur, loon en andere kosten.
8 | Wat is kenmerkend voor een eenmanszaak? | De eigenaar is privé aansprakelijk | Er mag maar één persoon werken § Een eenmanszaak mag personeel hebben. | De eigenaar loopt nooit risico § De eigenaar loopt juist veel risico. | Er zijn altijd meerdere aandeelhouders § Dat past bij een bv of nv. | Zakelijk en privé zijn voor de wet niet gescheiden.
8 | Waarom kiest een ondernemer soms voor een bv? | Hij loopt privé minder risico | Hij hoeft dan geen kosten te maken § Een bv heeft ook kosten. | Hij maakt dan altijd meer winst § De rechtsvorm zorgt niet voor winst. | Hij hoeft zich nergens in te schrijven § Een bv staat juist in het Handelsregister. | De bv is zelf een rechtspersoon met eigen bezit en schulden.
8 | Waar moet een nieuw bedrijf zich inschrijven? | Bij de Kamer van Koophandel | Bij de Consumentenbond § Die komt op voor kopers. | Bij een vakbond § Die komt op voor werknemers. | Bij de Tweede Kamer § Die maakt wetten. | De Kamer van Koophandel beheert het Handelsregister.
8 | Wat is een vof? | Een bedrijf van een paar eigenaren | Een bedrijf dat van de overheid is § Een vof is van gewone ondernemers. | Een bedrijf met aandelen op de beurs § Dat is een nv. | Een bedrijf dat geen winst wil maken § Dat past eerder bij een stichting. | Elke vennoot is privé aansprakelijk voor de hele schuld.
8 | Wat is het doel van een stichting? | Een ideaal steunen | Winst uitkeren aan aandeelhouders § Dat past bij een bv of nv. | Zo veel mogelijk producten verkopen § Een stichting draait niet om verkoop. | Leden laten stemmen over de winst § Een stichting heeft geen leden. | Een stichting mag winst maken, maar gebruikt die voor haar doel.
8 | Wat betekent maatschappelijk verantwoord ondernemen? | Ook letten op mens en milieu | Geen winst meer willen maken § Winst mag, maar is niet het enige doel. | Alleen zaken doen met de overheid § Ook gewone bedrijven kunnen dit doen. | Elke klant hetzelfde product verkopen § Dat heeft er niets mee te maken. | Denk aan schone productie en goede werkomstandigheden.
9 | Wat staat er op een balans? | Bezittingen en schulden | Opbrengsten en kosten § Dat staat op een resultatenrekening. | Alle klanten van een bedrijf § Klanten staan niet op een balans. | De werktijden van het personeel § Dat is een rooster. | Een balans is een foto van het bedrijf op één dag.
9 | Wat laat een resultatenrekening zien? | Hoeveel winst er is gemaakt | Hoeveel bezit er op één dag was § Dat laat een balans zien. | Hoeveel klanten er in de winkel kwamen § Dat telt een bedrijf ergens anders. | Hoeveel geld de eigenaar privé heeft § Privégeld staat er niet op. | Opbrengsten min kosten geeft het resultaat.
9 | Aan welke kant van de balans staat een machine van het bedrijf? | Bij de bezittingen | Bij de schulden § Een machine is iets wat je hebt, geen schuld. | Aan beide kanten van de balans § Een bezit staat alleen aan de linkerkant. | Aan geen van beide kanten § Een machine is juist een belangrijk bezit. | Bezittingen staan links, bij de activa.
9 | Van wie is het eigen vermogen van een bedrijf? | Van de eigenaren | Van de bank § De bank leent juist vreemd vermogen uit. | Van de werknemers § Zij krijgen loon, maar bezitten het bedrijf niet. | Van de Belastingdienst § Die krijgt alleen de belasting. | Eigen vermogen is wat overblijft als je de schulden van de bezittingen aftrekt.
9 | Wat is afschrijving? | Een bezit wordt elk jaar minder waard | Een klant zegt zijn abonnement op § Dat is opzeggen. | Een bank schrijft geld van je rekening af § Dat is een afschrijving bij de bank, niet in een boekhouding. | Een schuld wordt in één keer betaald § Dat is aflossen. | Een bedrijf telt dit waardeverlies mee als kosten.
9 | Een machine kost 10.000 euro. Na 4 jaar is hij nog 2000 euro waard. Hoeveel schrijf je per jaar af? | 2000 euro | 2500 euro § Je vergeet de restwaarde eraf te halen. | 8000 euro § Dat is het bedrag van vier jaar samen. | 3000 euro § De restwaarde gaat eraf, niet erbij. | 10.000 min 2000 is 8000. Gedeeld door 4 is dat 2000 euro.
9 | Wat is het break-evenpunt? | De afzet waarbij de winst nul is | De afzet waarbij de winst het hoogst is § Op dit punt is er nog geen winst. | De afzet waarbij het magazijn vol is § Het gaat om kosten en opbrengst. | De afzet waarbij de prijs verandert § De prijs blijft in de berekening gelijk. | Verkoop je meer dan dit aantal, dan maak je winst.
9 | Wat is toegevoegde waarde? | Verkoopwaarde min inkoop | Verkoopwaarde plus de btw § Dat is de prijs voor de klant. | Verkoopwaarde min alle lonen § Lonen worden juist van de toegevoegde waarde betaald. | Verkoopwaarde van vorig jaar § Het gaat niet om een vergelijking in de tijd. | Een bakker maakt van meel brood. Hij voegt daarmee waarde toe.
9 | Wat is een nadeel als een bedrijf veel leent? | Het moet altijd rente betalen | Het krijgt altijd nieuwe eigenaren § Dat gebeurt bij aandelen, niet bij een lening. | Het mag geen winst meer maken § Winst maken mag gewoon. | Het hoeft niets meer terug te betalen § Een lening moet je altijd aflossen. | Vaste rentelasten maken een bedrijf kwetsbaar.
9 | Wie zijn de eigenaren van een nv? | De aandeelhouders | De werknemers § Zij zijn in dienst, tenzij ze ook aandelen hebben. | De klanten § Zij kopen alleen producten. | De banken § Zij lenen vooral geld uit. | Aandelen van sommige nv's kun je op de beurs kopen.
9 | Wat is een faillissement? | Een bedrijf kan niet meer betalen | Een bedrijf verhuist naar een ander land § Verhuizen is geen faillissement. | Een bedrijf gaat samen met een ander § Dat is een fusie. | Een bedrijf stopt met één product § Het bedrijf zelf kan gewoon doorgaan. | De rechter spreekt het uit. Een curator verdeelt wat er nog is.
`,'bedrijf');
situaties('bedrijf',`
7 | Tim verkoopt 20 broodjes voor 3 euro. Zijn kosten zijn 25 euro. Hoeveel winst maakt hij? | 35 euro | 60 euro § Dat is de omzet. De kosten moeten er nog af. | 85 euro § Je hebt de kosten opgeteld. | 25 euro § Dat zijn de kosten. | De omzet is 20 keer 3 is 60 euro. 60 min 25 is 35 euro.
7 | Hanna maakt kettingen. Ze heeft 40 euro omzet en 46 euro kosten. Wat klopt? | Ze heeft 6 euro verlies | Ze heeft 6 euro winst § Haar kosten zijn hoger dan haar omzet. | Ze heeft 40 euro winst § Je vergeet haar kosten. | Ze heeft 46 euro verlies § Haar omzet gaat er nog af. | 40 min 46 is min 6. Dat is verlies.
7 | Een winkel koopt een trui in voor 15 euro en verkoopt hem voor 35 euro. Waar gaat het verschil onder andere naartoe? | Naar huur, loon en btw | Alleen naar de zak van de eigenaar § De winkel heeft ook nog andere kosten. | Terug naar de klant § De klant betaalt juist de volle prijs. | Naar de fabriek van de trui § Die kreeg al 15 euro. | Het verschil is niet alleen winst. Een winkel heeft veel kosten.
8 | Een pizzeria heeft 3000 euro vaste kosten per maand. Een pizza kost 4 euro aan ingrediënten. Hoeveel zijn de totale kosten bij 500 pizza's? | 5000 euro | 3000 euro § Je vergeet de ingrediënten. | 2000 euro § Je vergeet de vaste kosten. | 3004 euro § Je rekent de ingrediënten van maar één pizza. | 500 keer 4 is 2000. Plus 3000 is 5000 euro.
8 | Ravi heeft een eenmanszaak met 20.000 euro schuld. Het bedrijf stopt. Wat klopt? | Ravi moet de schuld ook privé betalen | De schuld verdwijnt als het bedrijf stopt § Een schuld verdwijnt niet vanzelf. | De Kamer van Koophandel betaalt de schuld § Die beheert alleen het register. | De klanten moeten de schuld betalen § Klanten zijn niet aansprakelijk. | Bij een eenmanszaak zijn bedrijf en eigenaar voor de wet één.
8 | Een winkel heeft 50.000 euro omzet. De inkoopwaarde is 30.000 euro en de andere kosten zijn 12.000 euro. Hoeveel is de nettowinst? | 8000 euro | 20.000 euro § Dat is de brutowinst. De andere kosten moeten er nog af. | 38.000 euro § Je vergeet de inkoopwaarde. | 42.000 euro § Dat zijn alle kosten samen. | 50.000 min 30.000 min 12.000 is 8000 euro.
9 | Een cateraar heeft 600 euro vaste kosten. Een maaltijd kost 5 euro en levert 8 euro op. Bij hoeveel maaltijden speelt hij quitte? | 200 maaltijden | 75 maaltijden § Je deelt door de prijs. Haal eerst de kosten per maaltijd eraf. | 120 maaltijden § Je deelt door de kosten per maaltijd. | 600 maaltijden § Dat is het bedrag van de vaste kosten. | Per maaltijd blijft 3 euro over. 600 gedeeld door 3 is 200.
9 | Een bedrijf heeft een gebouw van 90.000 euro, een voorraad van 10.000 euro en 60.000 euro schuld. Hoe groot is het eigen vermogen? | 40.000 euro | 160.000 euro § De schuld gaat eraf, niet erbij. | 100.000 euro § Je vergeet de schuld. | 30.000 euro § Je vergeet de voorraad. | 90.000 plus 10.000 min 60.000 is 40.000 euro.
9 | Een meubelmaker koopt hout voor 200 euro en verkoopt een tafel voor 750 euro. Hoeveel waarde voegt hij toe? | 550 euro | 950 euro § Je hebt opgeteld. Het hout gaat eraf. | 750 euro § Je vergeet het ingekochte hout. | 200 euro § Dat is de waarde van het hout. | 750 min 200 is 550 euro.
`,'bedrijf');

// ===== De overheid (O) · onderbouw vo 27A: belasting, regels en voorzieningen; 27B: inkomen van huishoudens =====
// Geen bedragen of percentages die elk jaar veranderen. Btw-tarieven staan met bron en datum in tools/houdbaar.json.
vragen('belasting',`
7 | Welke uitgave betaalt de overheid van belastinggeld? | Een nieuwe brug over het kanaal | De verbouwing van een kledingwinkel § Die betaalt de winkelier zelf. | Het zakgeld van je buurjongen § Zakgeld komt van ouders of verzorgers. | De reclame van een frisdrankmerk § Bedrijven betalen hun eigen reclame. | Met belasting betalen we samen voor dingen die iedereen gebruikt.
7 | Wat is een collectieve voorziening? | Een straatlantaarn | Een telefoonabonnement § Dat betaal en gebruik je zelf. | Een fles frisdrank § Die koop je voor jezelf. | Een kaartje voor een pretpark § Een pretpark is een bedrijf. | De overheid zorgt voor straatlantaarns. Iedereen heeft er voordeel van.
7 | Wie betaalt uiteindelijk de btw op een product? | De consument | De winkelier § Die geeft de btw alleen door aan de Belastingdienst. | De fabrikant § Die mag betaalde btw meestal terugvragen. | De bank § De bank regelt alleen de betaling. | De btw zit in de prijs die jij in de winkel betaalt.
7 | Welke btw betaal je op een boek of een brood? | Het lage tarief | Het hoge tarief § Dat geldt voor bijvoorbeeld kleding en telefoons. | Helemaal geen btw § Ook in de prijs van brood en boeken zit btw. | Een vast bedrag per stuk § Btw is een percentage van de prijs. | Voor onder andere eten en boeken geldt het lage tarief.
7 | Wat regelt vooral de gemeente? | Het huisvuil | Het leger § Dat regelt het Rijk. | De hoogte van de btw § Dat regelt het Rijk. | De snelwegen § Dat regelt het Rijk. | De gemeente zorgt ook voor parken, straten en het zwembad.
7 | Waarom is belasting betalen verplicht? | Anders is er geld tekort | Anders hebben mensen te veel geld over § Dat is niet de reden. | Anders mogen winkels niet open § Winkels hebben hier een andere rol. | Anders komt er geen rente op spaargeld § Rente krijg je van de bank. | Als iedereen zelf mag kiezen, betalen sommige mensen niet mee.
7 | Wat is een voorbeeld van regels die de overheid aan bedrijven geeft? | Eten moet veilig zijn | Elk bedrijf moet rood als kleur kiezen § Een bedrijf kiest zijn eigen kleuren. | Elk product moet evenveel kosten § Bedrijven kiezen meestal zelf hun prijs. | Elk bedrijf moet winst maken § Winst is geen plicht. | Regels beschermen klanten, werknemers en de natuur.
7 | Wie werkt er voor de overheid? | Een politieagent | Een kassamedewerker in de supermarkt § Een supermarkt is een bedrijf. | Een monteur van een garage § Een garage is een bedrijf. | Een ober in een restaurant § Een restaurant is een bedrijf. | Ook soldaten en medewerkers van het gemeentehuis werken voor de overheid.
7 | Voor een dienst van de gemeente betaal je soms leges. Waarvoor bijvoorbeeld? | Voor een nieuw paspoort | Voor een boete als je te hard rijdt § Een boete is een straf. Die heet geen leges. | Voor het salaris dat je verdient § Daarover betaal je inkomstenbelasting. | Voor een brood bij de bakker § Daarin zit btw. | Leges zijn kosten voor een dienst van de overheid aan jou.
7 | Wat gebeurt er als de overheid minder belasting ophaalt en evenveel wil blijven doen? | Er is geld tekort | Er is geld over § Er komt juist minder binnen. | Er verandert niets § De inkomsten en uitgaven passen niet meer bij elkaar. | Er is geen overheid meer § De overheid blijft bestaan, maar moet kiezen. | De overheid moet dan bezuinigen, lenen of andere inkomsten zoeken.
8 | Wat is accijns? | Belasting op benzine en alcohol | Belasting op het loon dat je verdient § Dat is loonbelasting of inkomstenbelasting. | Belasting op de winst van bv's § Dat is vennootschapsbelasting. | Belasting op het bezit van een hond § Dat is hondenbelasting, van sommige gemeenten. | Met accijns haalt de overheid geld op en remt zij het gebruik.
8 | Welke belasting is een indirecte belasting? | Btw | Inkomstenbelasting § Die betaal je zelf aan de Belastingdienst. | Vennootschapsbelasting § Die betaalt een bv zelf over de winst. | Erfbelasting § Die betaalt de erfgenaam zelf. | Jij betaalt de btw aan de winkel. De winkel geeft die door.
8 | Wat is vennootschapsbelasting? | Belasting over de winst van een bv of nv | Belasting over de omzet van elke winkel § Omzetbelasting is een ander woord voor btw. | Belasting over het loon van werknemers § Dat is loonbelasting. | Belasting over een huis dat je bezit § Dat is onroerendezaakbelasting (ozb). | Een vennootschap is een bedrijf, zoals een bv.
8 | Wat is een subsidie? | Geld van de overheid als steun | Geld aan de overheid voor een overtreding § Dat is een boete. | Geld van de bank dat je moet terugbetalen § Dat is een lening. | Geld van klanten voor een product § Dat is omzet. | Een voorbeeld is geld voor het isoleren van huizen.
8 | De overheid verhoogt de accijns op sigaretten. Welk gedrag wil ze daarmee bereiken? | Mensen roken minder | Mensen roken meer § Een hogere prijs remt juist. | Mensen kopen meer benzine § Dat is een ander product. | Mensen sparen minder § Dat is niet het doel. | Een hogere prijs maakt roken minder aantrekkelijk.
8 | Het kabinet wil volgend jaar meer geld uitgeven aan wegen. Wanneer maakt het de begroting bekend? | Op Prinsjesdag | Op Koningsdag § Dan vieren we de verjaardag van de koning. | Op Bevrijdingsdag § Dan vieren we de vrijheid. | Op de dag van de verkiezingen § Dan kiezen burgers een nieuwe Tweede Kamer. | De minister van Financiën brengt het koffertje met de Miljoenennota.
8 | Je wilt weten hoeveel geld het Rijk volgend jaar wil uitgeven. Waar zoek je dat op? | In de Miljoenennota | In het jaarverslag van een bank § Dat gaat alleen over die bank. | In de Grondwet § Daarin staan rechten en regels, geen bedragen. | In je eigen belastingaangifte § Die gaat over jouw inkomen. | Je leest erin waar het geld vandaan komt en waar het heen gaat.
8 | Wat is loonbelasting? | Belasting die je werkgever alvast inhoudt | Belasting die je baas over de winst betaalt § Dat is winstbelasting. | Belasting die je in de winkel betaalt § Dat is btw. | Belasting die je alleen als oudere betaalt § Ook jongeren met loon kunnen ermee te maken krijgen. | Het is een voorschot op de inkomstenbelasting.
8 | Waarom krijgen jongeren met een bijbaan soms geld terug van de Belastingdienst? | Er is te veel belasting ingehouden | Ze hebben te weinig gewerkt § De reden is de ingehouden belasting. | Ze krijgen een beloning voor goede cijfers § De Belastingdienst kijkt niet naar cijfers. | Ze hebben hun loon niet opgegeven § Wie geen aangifte doet, krijgt juist niets terug. | Met een aangifte kun je teveel betaalde loonbelasting terugvragen.
9 | Wie 20.000 euro verdient, betaalt 20 procent belasting. Wie 80.000 euro verdient, betaalt 40 procent. Hoe heet zo'n tarief? | Progressief | Degressief § Dan betaalt een hoger inkomen juist een lager percentage. | Vlak § Dan betaalt iedereen hetzelfde percentage. | Indirect § Zo heet belasting die in de prijs zit, zoals btw. | Het idee is dat sterke schouders de zwaarste lasten dragen.
9 | Wat klopt over het inkomen dat in een hogere belastingschijf valt? | Alleen over dat deel betaal je meer | Over je hele inkomen betaal je dan meer § Het hogere tarief geldt alleen boven de grens. | Over dat deel betaal je niets meer § Over dat deel betaal je juist het hoge tarief. | Over je spaargeld betaal je dan dubbel § Sparen valt niet in deze schijven. | Meer verdienen betekent dus niet dat je er door de schijf op achteruitgaat.
9 | Wat is een begrotingstekort van de overheid? | In een jaar gaat er te veel uit | In een jaar komt er meer binnen dan er uitgaat § Dat is een overschot. | Alle schulden van het Rijk bij elkaar § Dat is de staatsschuld. | Een fout in de berekening van de begroting § Een tekort is geen rekenfout. | De overheid leent geld om het tekort te betalen.
9 | Wat gebeurt er met de staatsschuld als er elk jaar een begrotingstekort is? | Die groeit | Die krimpt § Daarvoor is juist een overschot nodig. | Die blijft gelijk § Elk tekort betekent nieuwe leningen. | Die verdwijnt § Een schuld verdwijnt niet door meer te lenen. | Elk tekort wordt betaald met een nieuwe lening.
9 | Welk goed is een zuiver collectief goed? | Een dijk | Een theaterkaartje § Zonder kaartje kom je er niet in. | Een ijsje § Als jij het eet, kan een ander dat niet. | Een plek op een camping § Een plek kan maar door één groep gebruikt worden. | Je kunt niemand uitsluiten. Ook wordt de dijk niet minder door een extra inwoner.
9 | Waarom bouwt een bedrijf niet snel zelf een dijk? | Niet iedereen zal meebetalen | Bedrijven mogen nooit iets bouwen § Bedrijven bouwen juist heel veel. | Niemand heeft voordeel van een dijk § Iedereen achter de dijk heeft voordeel. | Een dijk kost niets om te maken § Een dijk is juist heel duur. | Je kunt niet-betalers niet buitensluiten. Daarom regelt de overheid het.
9 | Wat is een aftrekpost? | Een bedrag dat van je inkomen af gaat | Een bedrag dat je werkgever extra betaalt § Dat is een toeslag of bonus. | Een bedrag dat je als boete betaalt § Een boete verlaagt je belasting niet. | Een bedrag dat van je belasting zelf af gaat § Dat is een heffingskorting. | Je betaalt belasting over een kleiner deel van je inkomen.
9 | Wat is een argument vóór een hogere belasting op vervuilende producten? | De vervuiler betaalt voor de schade | De vervuiler mag dan meer vervuilen § Het doel is juist minder vervuiling. | De producten worden goedkoper voor de koper § Ze worden juist duurder. | De overheid krijgt dan minder geld § De overheid krijgt juist meer inkomsten. | De prijs past dan beter bij de echte kosten voor de samenleving.
9 | Wat is een mogelijk nadeel van een hogere btw op eten? | Het raakt lage inkomens relatief zwaar | Het raakt alleen de hoogste inkomens § Iedereen koopt eten. | Het maakt eten in de winkel goedkoper § Een hogere btw maakt eten juist duurder. | Het zorgt dat de overheid niets ontvangt § De overheid ontvangt juist meer. | Mensen met een laag inkomen geven er een groter deel van hun geld aan uit.
9 | Wat is een privatisering? | De overheid verkoopt een bedrijf of taak aan de markt | De overheid koopt een bedrijf van de eigenaren § Dat is nationalisatie. | Een bedrijf beschermt de gegevens van klanten § Dat is privacybescherming. | Een burger sluit zijn tuin af met een hek § Dat heeft niets met economie te maken. | Voorstanders verwachten meer concurrentie. Tegenstanders vrezen minder invloed.
9 | In een recessie geeft de overheid extra geld uit aan wegen. Wat wil ze bereiken? | Meer werk en bestedingen | Minder werk en bestedingen § Dan zou de recessie juist erger worden. | Een lagere staatsschuld § Extra uitgaven vergroten de schuld juist. | Een hoger spaargeld bij banken § Het geld moet juist worden uitgegeven. | Bouwbedrijven nemen mensen aan. Die geven hun loon weer uit.
`,'belasting');
situaties('belasting',`
7 | Je fietst gratis over een fietspad. Wie heeft het fietspad betaald? | Alle belastingbetalers samen | De fabriek die jouw fiets maakte § Een fabriek legt geen openbare weg aan. | De winkels die langs het pad staan § Zij betalen belasting, maar niet als enigen. | Niemand, want het pad is gratis § Aanleg en onderhoud kosten veel geld. | Ook wie weinig belasting betaalt, gebruikt voorzieningen.
7 | Een buurt wil een nieuw speelveld. Bij wie kunnen de bewoners het best zijn? | Bij de gemeente | Bij de Belastingdienst § Die haalt geld op, maar legt geen speelveld aan. | Bij de Europese Unie § Die gaat niet over een speelveld in jouw buurt. | Bij de Kamer van Koophandel § Daar staan bedrijven ingeschreven. | De gemeente gaat over de openbare ruimte in de buurt.
7 | Yara koopt een trui van 60 euro. Op de bon staat een bedrag aan btw. Wat doet de winkel met dat bedrag? | Doorgeven aan het Rijk | Houden als extra winst § De btw is niet voor de winkel. | Teruggeven aan Yara § Een consument krijgt geen btw terug. | Doorgeven aan de gemeente § De btw gaat naar het Rijk. | De winkel int de btw voor het Rijk.
8 | Een spel kost zonder btw 50 euro. De btw is 21 procent. Wat betaal je in de winkel? | 60,50 euro | 71 euro § Je telde 21 euro op. Reken 21 procent van 50 uit. | 50,21 euro § Je telde 21 cent op in plaats van 21 procent. | 39,50 euro § De btw komt erbij. Die gaat er niet af. | 21 procent van 50 is 10,50. Samen is dat 60,50 euro.
8 | De overheid geeft korting op zonnepanelen. Daardoor kopen meer mensen ze. Welk middel gebruikt de overheid? | Een subsidie | Een accijns § Die maakt een product juist duurder. | Een verbod § Mensen mogen zelf kiezen. | Een boete § Er is niemand die een straf krijgt. | Met een subsidie wordt gewenst gedrag goedkoper.
8 | Koen rookt en rijdt veel auto. Zijn buurman doet geen van beide. Wie betaalt waarschijnlijk meer accijns? | Koen | De buurman § Hij koopt geen tabak en weinig benzine. | Ze betalen precies evenveel § Accijns betaal je per product dat je koopt. | Ze betalen allebei niets § In de prijs van tabak en benzine zit accijns. | Accijns zit in de prijs van tabak en brandstof.
9 | In een verzonnen land betaal je tot 40.000 euro 30 procent. Daarboven betaal je 50 procent. Je verdient 50.000 euro. Hoeveel belasting is dat? | 17.000 euro | 25.000 euro § Je rekende 50 procent over alles. Dat geldt alleen boven de grens. | 15.000 euro § Je rekende 30 procent over alles. | 5000 euro § Je vergeet de belasting over de eerste 40.000 euro. | 30 procent van 40.000 is 12.000. 50 procent van 10.000 is 5000.
9 | Een land heeft 300 miljard euro inkomsten en 312 miljard euro uitgaven. Wat klopt? | Het tekort is 12 miljard euro | Het overschot is 12 miljard euro § Er gaat juist meer uit dan er binnenkomt. | De staatsschuld is 12 miljard euro § Het tekort is van één jaar, de schuld van alle jaren. | De staatsschuld daalt met 12 miljard euro § Bij een tekort stijgt de schuld. | 312 min 300 is 12 miljard. Daarvoor moet het land lenen.
9 | Een stad wil minder auto's in het centrum. Welk plan gebruikt een financiële prikkel? | Parkeren wordt duurder | Er komt een bord met uitleg over schone lucht § Dat is voorlichting. | Auto's mogen er niet meer komen § Dat is een verbod. | De gemeente telt elke dag de auto's § Dat is onderzoek. | Een hogere prijs maakt autorijden naar het centrum minder aantrekkelijk.
`,'belasting');
vragen('zekerheid',`
7 | Wat is een uitkering? | Geld voor wie te weinig inkomen heeft | Geld van een winkel voor wie iets terugbrengt § Dat is een terugbetaling. | Geld van de bank dat je later terugbetaalt § Dat is een lening. | Geld van je baas voor gewerkte uren § Dat is loon. | Je kunt een uitkering krijgen bij ziekte, ontslag of ouderdom.
7 | Wie krijgt AOW? | Mensen die oud genoeg zijn | Mensen die net van school komen § AOW is er voor ouderen. | Mensen die kinderen hebben § Zij krijgen kinderbijslag. | Mensen die een bedrijf beginnen § Daar is de AOW niet voor. | De AOW is een basisinkomen voor ouderen.
7 | Voor wie is de kinderbijslag bedoeld? | Voor gezinnen met kinderen | Voor kinderen met hoge cijfers § Cijfers spelen geen rol. | Voor winkels die kinderkleding verkopen § Het geld gaat naar gezinnen. | Voor scholen met veel leerlingen § Scholen krijgen ander geld van de overheid. | Het is een bijdrage in de kosten van het opvoeden.
7 | Femke verdient weinig. De overheid betaalt een deel van haar huur. Hoe heet dat geld? | Een toeslag | Een boete § Een boete betaal je zelf, als straf. | Een lening § Een toeslag hoef je meestal niet terug te betalen. | Een korting § Korting krijg je van een winkel. | Of je een toeslag krijgt, wordt mede bepaald door je inkomen.
7 | Waarom heeft Nederland sociale zekerheid? | Om mensen te helpen als hun inkomen wegvalt | Om te zorgen dat niemand meer hoeft te werken § Werk blijft voor de meeste mensen de basis. | Om iedereen precies even rijk te maken § Er blijven verschillen in inkomen. | Om banken extra winst te geven § Banken hebben hier geen rol in. | Iedereen kan ziek worden of zijn baan verliezen.
7 | Wat is pensioen? | Inkomen voor na je werk | Inkomen voor als je nog op school zit § Dat kan studiefinanciering zijn. | Inkomen uit een loterij § Dat is een prijs. | Inkomen uit een bijbaan § Dat is loon. | Veel werknemers bouwen naast de AOW een pensioen op via hun werk.
7 | Overdrachtsinkomen krijg je zonder dat je er op dat moment voor werkt. Wat is een voorbeeld? | Een uitkering | Loon van je baas § Loon is inkomen uit arbeid. | Winst uit een zaak § Winst is inkomen uit ondernemen. | Rente van de bank § Rente is inkomen uit bezit. | De overheid draagt hier geld aan jou over.
7 | Waarom hebben niet alle mensen hetzelfde inkomen? | Ze doen ander werk | Ze hebben een andere voornaam § Een naam bepaalt je loon niet. | Ze gebruiken andere munten § In Nederland betaalt iedereen met euro's. | Ze doen op een andere dag boodschappen § Dat verandert het inkomen niet. | Ook uren, ervaring en geluk spelen een rol.
7 | Iedereen in de straat geeft geld voor een buur met brandschade. Hoe heet dat? | Solidariteit | Concurrentie § Dan strijden mensen of bedrijven juist met elkaar. | Ruilhandel § Bij ruilhandel krijg je iets terug. | Eigenbelang § Dan denk je juist aan jezelf. | Samen betalen we voor wie het nodig heeft.
7 | Wat hoort bij het inkomen van een huishouden? | Alles wat de bewoners samen ontvangen | Alles wat de bewoners samen uitgeven § Dat zijn de uitgaven. | Alles wat de bewoners samen bezitten § Dat is het bezit. | Alles wat de bewoners samen lenen § Dat zijn schulden. | Tel loon, uitkeringen en toeslagen bij elkaar op.
8 | Wanneer kun je een WW-uitkering krijgen? | Als je je baan kwijtraakt | Als je zelf zomaar ontslag neemt § Dan krijg je meestal geen WW. | Als je nog nooit hebt gewerkt § Voor de WW moet je eerst gewerkt hebben. | Als je een eigen bedrijf begint § De WW is voor werknemers die werkloos worden. | De WW is tijdelijk. Je moet in die tijd werk zoeken.
8 | Wie betaalt de bijstand uit? | De gemeente | De laatste werkgever § De bijstand is geen loon. | De zorgverzekeraar § Die betaalt zorgkosten. | De bank waar je spaart § Een bank betaalt geen uitkering. | De bijstand is het laatste vangnet. Er zijn strenge voorwaarden.
8 | Noor woont al haar hele leven in Nederland. Ze heeft nooit een baan gehad. Krijgt ze later AOW? | Ja, want de AOW is een volksverzekering | Nee, want de AOW is alleen voor werknemers § Dat geldt voor een werknemersverzekering, zoals de WW. | Nee, want ze heeft nooit loon verdiend § De AOW kijkt naar waar je woont, niet naar je loon. | Ja, maar alleen als ze zelf een polis koopt § Een volksverzekering is verplicht en gaat vanzelf in. | Een volksverzekering is er voor iedereen. Een werknemersverzekering is er voor mensen in loondienst.
8 | Welke regeling is een volksverzekering? | De AOW | De WW § Dat is een werknemersverzekering. | De reisverzekering § Die koop je zelf bij een verzekeraar. | De bijstand § Dat is een sociale voorziening, betaald uit belasting. | Iedereen die in Nederland woont, bouwt AOW op.
8 | Waaruit wordt de bijstand betaald? | Uit belastinggeld | Uit de premies voor de WW § Die pot is er voor werknemers die hun baan verliezen. | Uit de winst van banken § Banken betalen de bijstand niet. | Uit boetes van winkels § Dat klopt niet. | De bijstand is een sociale voorziening, geen verzekering.
8 | Wie betalen nu de AOW van de ouderen van nu? | Vooral de werkenden van nu | Alleen de ouderen zelf § Zij krijgen de AOW juist. | De werkgevers van vroeger § Die betalen niet meer mee. | De banken waar ouderen sparen § Banken betalen geen AOW. | Dat heet een omslagstelsel. De premies gaan meteen naar de ouderen. De rest komt uit belasting.
8 | Waarvoor is de zorgtoeslag? | Voor hulp bij de zorgpremie | Voor een gratis bezoek aan de tandarts § De toeslag is geld voor de premie. | Voor het loon van verpleegkundigen § Dat betaalt het ziekenhuis. | Voor mensen die nooit ziek zijn § Je gezondheid bepaalt de toeslag niet. | Mensen met een lager inkomen kunnen de toeslag aanvragen.
8 | Waarom zijn er voorwaarden voor een uitkering? | Zodat geld komt bij wie het nodig heeft | Zodat niemand ooit een uitkering krijgt § De uitkering is er juist om te helpen. | Zodat de overheid winst kan maken § De overheid maakt hier geen winst op. | Zodat mensen niet meer hoeven te werken § Vaak moet je juist werk zoeken. | Iedereen betaalt mee. Daarom moet het geld goed terechtkomen.
8 | Wat is het sociaal minimum? | Het laagste bedrag om van te leven | Het kleinste aantal vrienden dat je nodig hebt § Het woord sociaal gaat hier over inkomen. | Het laagste loon dat een voetballer verdient § Het geldt niet voor één beroep. | Het laagste bedrag op een spaarrekening § Het gaat om inkomen, niet om sparen. | Regelingen zoals de bijstand horen bij dit bedrag.
9 | Wat laat een Lorenzcurve zien? | Hoe het inkomen verdeeld is | Hoe hoog het gemiddelde inkomen is § Het gaat om de verdeling, niet om de hoogte. | Hoe het inkomen per maand verandert § De curve laat één moment zien. | Hoe snel de prijzen stijgen § Dat laat de inflatie zien. | De lijn toont welk deel van het inkomen de armste groepen samen hebben.
9 | De Lorenzcurve komt dichter bij de diagonaal. Wat betekent dat? | De inkomens zijn gelijker verdeeld | De inkomens zijn ongelijker verdeeld § Dan buigt de lijn juist verder weg. | De inkomens zijn gemiddeld hoger § De curve zegt niets over de hoogte. | De inkomens zijn gemiddeld lager § De curve zegt niets over de hoogte. | Op de diagonaal verdient iedereen precies evenveel.
9 | Wat is nivelleren? | Inkomensverschillen kleiner maken | Inkomensverschillen groter maken § Dat is denivelleren. | Alle inkomens met evenveel euro's verhogen § Dan blijft het verschil in euro's gelijk. | Alle prijzen in winkels gelijk maken § Nivelleren gaat over inkomen. | Een progressieve belasting is een manier om te nivelleren.
9 | Welke maatregel werkt nivellerend? | Hogere tarieven voor hoge inkomens | Lagere tarieven voor alleen hoge inkomens § Dan worden de verschillen juist groter. | Lagere uitkeringen voor iedereen § Dan gaan lage inkomens er juist op achteruit. | Hogere btw op alleen brood § Lage inkomens geven relatief meer uit aan eten. | De verschillen in netto-inkomen worden kleiner.
9 | Iemand met een uitkering vindt werk. Wanneer spreek je van een armoedeval? | Als er netto bijna niets bij komt | Als het nieuwe loon erg hoog is § Dan loont werken juist wel. | Als de werkgever failliet gaat § Dat is een faillissement. | Als de prijzen in de winkels dalen § Dat heet deflatie. | Wie meer verdient, kan toeslagen verliezen.
9 | Wat is een gevolg van vergrijzing voor de AOW? | Er zijn minder werkenden per oudere | Er zijn minder ouderen per werkende § Bij vergrijzing groeit juist het aandeel ouderen. | De AOW wordt goedkoper voor het Rijk § Er zijn meer mensen die AOW krijgen. | Niemand krijgt nog AOW § De regeling blijft bestaan, maar wordt duurder. | De kosten worden over minder schouders verdeeld.
9 | Welke maatregel kan helpen om de AOW betaalbaar te houden? | De AOW-leeftijd laten stijgen | De AOW-leeftijd laten dalen § Dan krijgen juist meer mensen AOW. | Minder mensen laten werken § Dan zijn er juist minder premies. | Alle premies afschaffen § Dan is er juist minder geld. | Andere keuzes zijn een hogere premie of een lagere uitkering.
9 | Wat is het verschil tussen primair en secundair inkomen? | Bij secundair inkomen zijn belasting en uitkeringen verwerkt | Bij secundair inkomen gaat het om een bijbaan § Secundair betekent hier niet tweede baan. | Bij primair inkomen zijn belasting en uitkeringen verwerkt § Je hebt de twee omgedraaid. | Bij primair inkomen telt alleen spaargeld mee § Loon, winst, huur en rente tellen mee. | Primair inkomen verdien je op de markt. Daarna verdeelt de overheid opnieuw.
9 | Wat is een mogelijk nadeel van heel hoge uitkeringen? | Werken loont minder | Mensen kunnen geen eten meer kopen § Bij een hoge uitkering kan dat juist wel. | De overheid houdt geld over § Hoge uitkeringen kosten de overheid juist geld. | De inkomensverschillen worden groter § Ze worden juist kleiner. | De politiek zoekt steeds een evenwicht tussen zekerheid en prikkels.
9 | Wat is een mogelijk nadeel van heel lage uitkeringen? | Meer mensen leven in armoede | Meer mensen betalen te weinig rente § Rente heeft hier niets mee te maken. | De inkomensverschillen verdwijnen § Ze worden juist groter. | De belasting moet direct omhoog § Lage uitkeringen kosten de overheid minder. | Een vangnet dat te laag is, beschermt mensen niet goed.
`,'belasting');
situaties('zekerheid',`
7 | De vader van Lina wordt ontslagen, omdat de fabriek sluit. Welk geld kan het gezin helpen? | Een WW-uitkering | Een hogere btw § Btw is een belasting. Die kost juist geld. | Een kassabon § Dat is een bewijs van een aankoop. | Een prijzenoorlog § Daar kan een gezin niet op rekenen. | De WW vervangt een deel van het loon, voor een bepaalde tijd.
7 | Oma krijgt elke maand AOW en geld van haar oude werk. Hoe heet dat tweede bedrag? | Pensioen | Kinderbijslag § Die is voor ouders met jonge kinderen. | Rente § Rente krijg je over spaargeld. | Zakgeld § Dat krijgt een kind van zijn ouders. | Tijdens haar werk heeft oma dit pensioen opgebouwd.
7 | Een gezin krijgt 2100 euro loon, 300 euro huurtoeslag en 100 euro kinderbijslag per maand. Hoe groot is het inkomen? | 2500 euro | 2100 euro § Je vergeet de toeslag en de kinderbijslag. | 1700 euro § Je hebt afgetrokken. Dit is allemaal inkomen. | 400 euro § Dat is alleen het geld van de overheid. | 2100 plus 300 plus 100 is 2500 euro.
8 | Nadia heeft drie jaar niet gewerkt. Ze heeft geen spaargeld en geen partner. Welke regeling past bij haar? | De bijstand | De AOW § Die is voor ouderen. | De WW § Daarvoor moet je kort ervoor gewerkt hebben. | Het vakantiegeld § Dat hoort bij loon of een uitkering die je al hebt. | De bijstand is het laatste vangnet. Zij moet wel naar werk zoeken.
8 | Rob heeft altijd werk. Toch betaalt zijn werkgever elke maand WW-premie voor hem. Waarom is dat logisch? | De premie geeft zekerheid, net als bij een verzekering | Rob krijgt de premie aan het eind van het jaar terug § Een premie krijg je niet terug. | De werkgever mag zelf kiezen of hij de premie betaalt § De premie is verplicht. | De premie komt op de spaarrekening van Rob te staan § De premie gaat naar een gezamenlijke pot. | Wie zijn baan verliest, krijgt een uitkering uit de gezamenlijke pot.
8 | Een student meldt niet dat hij meer verdient. Hij krijgt daardoor te veel zorgtoeslag. Wat gebeurt er meestal? | Hij moet geld terugbetalen | Hij mag het geld houden § Een toeslag moet kloppen met je inkomen. | Hij krijgt volgend jaar het dubbele § Er is juist te veel betaald. | Zijn werkgever moet het betalen § De student is zelf verantwoordelijk. | Geef een ander inkomen dus snel door.
9 | In land A heeft de armste helft 35 procent van het inkomen. In land B is dat 20 procent. Wat klopt? | In land A is het inkomen gelijker verdeeld | In land B is het inkomen gelijker verdeeld § De armste helft heeft daar juist minder. | In land A verdient iedereen meer § Dit gaat over de verdeling, niet over de hoogte. | In land B verdient iedereen evenveel § Dan had de armste helft 50 procent. | Hoe dichter bij 50 procent, hoe gelijker de verdeling.
9 | Karin kan een dag extra werken voor 300 euro. Ze verliest dan 260 euro aan toeslagen en belasting. Hoe heet dit probleem? | De armoedeval | De staatsschuld § Dat is de schuld van het Rijk. | De vergrijzing § Dat gaat over het aandeel ouderen. | De Lorenzcurve § Dat is een grafiek van inkomensverdeling. | Ze houdt maar 40 euro over. Meer werken loont dan nauwelijks.
9 | Partij X wil hogere uitkeringen. Partij Y wil lagere belastingen op loon. Wat klopt? | Beide keuzes hebben voordelen en nadelen | Alleen partij X heeft economisch gelijk § Economie laat gevolgen zien, geen winnaar. | Alleen partij Y heeft economisch gelijk § Economie laat gevolgen zien, geen winnaar. | Geen van beide keuzes kost geld § Allebei hebben ze gevolgen voor de begroting. | Wat je het belangrijkst vindt, is een politieke keuze.
`,'belasting');

// ===== Nederland en de wereld (I) · onderbouw vo 27A: internationale handel en EU; 27B: welvaart, welzijn en gevolgen voor later =====
vragen('handel',`
7 | Wat is import? | Iets kopen uit het buitenland | Iets verkopen aan het buitenland § Dat is export. | Iets maken voor je eigen land § Dan gaat er niets over de grens. | Iets ruilen met je buurman § Dat is geen handel tussen landen. | Bij import komen goederen of diensten het land in.
7 | Welk product exporteert Nederland veel? | Bloemen | Bananen § Die groeien hier niet. Wij voeren ze in. | Koffiebonen § Die groeien hier niet. Wij voeren ze in. | Sinaasappels § Die komen vooral uit warmere landen. | Nederland verkoopt bloemen en planten over de hele wereld.
7 | Waarom importeert Nederland cacao? | De bomen groeien hier niet | Niemand in Nederland eet chocola § Nederlanders eten juist veel chocola. | Cacao maken is hier verboden § De reden is het klimaat. | Nederland heeft te veel cacao § Dan was import niet nodig. | Cacao heeft een warm en vochtig klimaat nodig.
7 | Wat is de eurozone? | De landen die met de euro betalen | Alle landen van Europa § Niet elk Europees land heeft de euro. | De winkels waar alles een euro kost § De naam gaat over landen. | Het gebied rond de haven van Rotterdam § Daar geldt alleen dezelfde munt als in heel Nederland. | Sommige EU-landen, zoals Denemarken, hebben een eigen munt.
7 | Wat is een voordeel van de euro op vakantie in Spanje? | Je hoeft geen geld te wisselen | Alles kost daar precies evenveel § Prijzen verschillen ook met dezelfde munt. | Je hoeft daar niets te betalen § Je betaalt gewoon, maar met dezelfde munt. | Je krijgt daar altijd korting § Dezelfde munt geeft geen korting. | Je kunt ook de prijzen makkelijk vergelijken.
7 | Waarom is de haven van Rotterdam belangrijk voor de handel? | Er komen heel veel goederen aan | Er worden alle Nederlandse auto's gemaakt § Een haven is vooral voor vervoer en opslag. | Er wonen de meeste mensen van Nederland § Dat maakt een haven niet belangrijk. | Er mogen alleen Nederlandse schepen komen § Er komen schepen uit de hele wereld. | Veel goederen gaan daarna door naar andere landen, zoals Duitsland.
7 | Een Nederlandse kaasmaker verkoopt kaas aan een winkel in Duitsland. Moet er invoerrecht worden betaald? | Nee, want beide landen zitten in de EU | Ja, want het is een ander land § Tussen EU-landen zijn er geen invoerrechten. | Ja, want kaas is voedsel § Ook voor voedsel zijn er binnen de EU geen invoerrechten. | Nee, want Duitsland ligt vlakbij § De afstand maakt niet uit. | Dat heet vrij verkeer van goederen.
7 | Wat is export van een dienst? | Een Duitse toerist slaapt in een Nederlands hotel | Een Nederlander koopt een Duitse auto § Dat is import van een goed. | Een Nederlander slaapt in een Spaans hotel § Dat is import van een dienst. | Een Nederlandse boer verkoopt kaas aan België § Dat is export van een goed. | Buitenlands geld komt Nederland binnen voor een dienst.
7 | Waarom staat op veel kleding 'Made in Bangladesh'? | Kleding maken is daar goedkoper | Daar wonen de meeste kopers § De meeste van deze kleding is voor andere landen. | Katoen mag alleen daar groeien § Katoen groeit in meer landen. | Nederland mag geen kleding maken § Dat mag wel, maar het is duurder. | De lonen zijn er lager. Let ook op de werkomstandigheden.
7 | Wat gebeurt er met Nederlandse bedrijven als het buitenland minder bij ons koopt? | Ze verkopen minder | Ze verkopen meer § Er vallen juist klanten weg. | Ze merken er nooit iets van § Veel bedrijven verdienen aan export. | Ze krijgen meer personeel nodig § Bij minder verkoop is er juist minder werk. | Een open economie, zoals de onze, merkt veel van het buitenland.
8 | Wat is een wisselkoers? | De prijs van een munt in een andere munt | De kosten van een pakje naar het buitenland § Dat zijn verzendkosten. | De prijs van een product in de uitverkoop § Dat is een actieprijs. | De route van een schip naar een haven § Dat is een vaarroute. | Bijvoorbeeld: voor 1 euro krijg je 1,10 dollar.
8 | Wat is het gevolg van een invoerrecht op buitenlandse fietsen? | Die fietsen worden duurder | Die fietsen worden goedkoper § Een heffing komt juist bovenop de prijs. | Nederlandse fietsen worden verboden § De heffing geldt voor buitenlandse fietsen. | Er verandert niets aan de prijs § De heffing wordt meestal doorberekend. | Eigen fabrieken krijgen minder last van concurrentie. Kopers betalen meer.
8 | Een speelgoedfabriek volgt één set veiligheidsregels en mag dan in alle EU-landen verkopen. Waar hoort dat bij? | De interne markt | De wisselkoers § Die gaat over de waarde van munten. | Protectionisme § Dat maakt handel juist moeilijker. | Een monopolie § Dan is er maar één aanbieder. | Op de interne markt gelden voor veel producten in alle EU-landen dezelfde regels.
8 | Wat is globalisering? | Landen raken sterker verbonden | Landen sluiten steeds vaker hun grenzen § Dat is juist minder verbondenheid. | De aarde wordt langzaam warmer § Dat is klimaatverandering. | Mensen kopen vaker bij de boer om de hoek § Dat is juist lokaal kopen. | Denk aan handel, reizen, internet en bedrijven in veel landen.
8 | Wat is een multinational? | Een bedrijf in meerdere landen | Een persoon met twee paspoorten § Een multinational is een bedrijf. | Een winkel met producten uit één land § Het gaat om vestigingen in meer landen. | Een afspraak tussen twee regeringen § Dat is een verdrag. | Multinationals kiezen vaak per land wat ze daar maken.
8 | De export is 50 miljard en de import 40 miljard. Wat heeft het land? | Een handelsoverschot van 10 miljard | Een handelstekort van 10 miljard § De export is hier juist groter. | Een handelsoverschot van 90 miljard § Je hebt opgeteld in plaats van afgetrokken. | Een handelstekort van 90 miljard § Je hebt opgeteld en omgedraaid. | 50 min 40 is 10 miljard.
8 | Wat is een nadeel van globalisering? | Hier kan werk verdwijnen | Er is minder keus in de winkel § Door wereldhandel is er juist meer keus. | Producten worden bijna altijd duurder § Veel producten worden juist goedkoper. | Landen leren niets meer van elkaar § Kennis verspreidt zich juist sneller. | Ook vervuilt het vervoer over lange afstanden.
8 | Waarom werken landen in de EU economisch samen? | Handel wordt daardoor makkelijker | Handel wordt daardoor verboden § De EU wil handel juist makkelijker maken. | Elk land kan dan alles zelf maken § Landen kopen juist meer bij elkaar. | Elk land heeft dan dezelfde regering § Elk land houdt zijn eigen regering. | Na de Tweede Wereldoorlog was samenwerken ook een manier om vrede te houden.
8 | Wat betekent het als de euro duurder wordt tegenover de dollar? | Je krijgt meer dollars voor een euro | Je krijgt minder dollars voor een euro § Dan wordt de euro juist goedkoper. | Je krijgt geen dollars meer voor een euro § Wisselen blijft gewoon mogelijk. | Je betaalt in Nederland met dollars § In Nederland blijf je betalen met euro's. | Een vakantie in de VS wordt dan goedkoper voor ons.
9 | De euro wordt meer waard. Wat merkt een Nederlandse exporteur buiten de eurozone? | Zijn producten worden daar duurder | Zijn producten worden daar goedkoper § Dat gebeurt juist bij een goedkopere euro. | Zijn producten worden daar verboden § Een koers verbiedt niets. | Zijn kosten in Nederland vallen weg § Hij blijft gewoon kosten houden. | Buitenlandse klanten moeten meer van hun munt betalen.
9 | Wat is protectionisme? | De eigen bedrijven beschermen | Eigen klanten beschermen tegen dure winkels § Dat is consumentenbescherming. | Alle grenzen openzetten voor handel § Dat is vrijhandel. | Dieren beschermen tegen de jacht § Dat is natuurbescherming. | Middelen zijn invoerrechten, quota en subsidies voor eigen bedrijven.
9 | Wat is een nadeel van protectionisme voor consumenten? | Hogere prijzen en minder keus | Lagere prijzen en meer keus § Dat past juist bij vrijhandel. | Te veel buitenlandse producten § Die worden juist tegengehouden. | Geen eigen bedrijven meer § Eigen bedrijven worden juist beschermd. | Er is minder concurrentie uit het buitenland.
9 | Wat is een quotum bij import? | Een grens aan de hoeveelheid | Een heffing per product § Dat is een invoerrecht. | Een korting voor kopers § Een quotum is een beperking. | Een keuring op veiligheid § Dat is een productcontrole. | Is het quotum bereikt, dan mag er niets meer bij.
9 | Wat is comparatief voordeel? | Een product maken tegen de laagste gemiste opbrengst | Een product maken met de meeste reclame § Reclame bepaalt dit voordeel niet. | Alle producten sneller maken dan ieder ander § Dat is absoluut voordeel in alles. | Een product kopen op het beste moment § Het gaat over produceren, niet over kopen. | Een land kiest wat het vergeleken met andere producten het best kan.
9 | Waarom kan handel voor beide landen gunstig zijn? | Ieder land maakt waar het relatief goed in is | Ieder land betaalt dan nooit meer belasting § Belasting staat hier los van. | Het ene land wint precies wat het andere verliest § Bij handel kunnen beide landen winnen. | Beide landen hoeven dan niet meer te werken § Er moet nog steeds gewerkt worden. | Door specialisatie is er samen meer te verdelen.
9 | Land A verhoogt zijn invoerrechten. Land B doet hetzelfde terug. Hoe heet dit? | Een handelsoorlog | Een vrijhandelsverdrag § Daarin spreken landen juist lagere heffingen af. | Een interne markt § Daar zijn geen invoerrechten tussen leden. | Een handelsoverschot § Dat gaat over export en import. | Beide landen kunnen erop achteruitgaan.
9 | Waarom heeft een land met de euro geen eigen rentebeleid? | De ECB bepaalt dat voor de hele eurozone | De winkels bepalen dat per product § Winkels gaan niet over het rentebeleid. | De Verenigde Naties bepalen dat voor de wereld § Die gaan niet over de rente. | De grootste bank bepaalt dat voor zijn klanten § Banken volgen juist vaak de ECB. | Eén rente past niet altijd even goed bij elk land.
9 | Wat is een argument om belangrijke producten zelf te blijven maken? | Je bent dan minder afhankelijk | Je bent dan altijd goedkoper uit § Zelf maken is vaak juist duurder. | Je hebt dan meer handel met het buitenland § Je handelt dan juist minder. | Je hebt dan geen grondstoffen meer nodig § Ook dan zijn grondstoffen nodig. | Denk aan medicijnen of chips, als de aanvoer opeens stopt.
9 | Wat is een productieketen over meerdere landen? | Elk land maakt een deel | Eén land maakt alles van begin tot eind § Dan is er geen keten over meer landen. | Winkels in elk land verkopen iets anders § Het gaat om maken, niet om verkopen. | Klanten uit elk land geven een cijfer § Dat heeft niets met productie te maken. | Een telefoon wordt bedacht, gemaakt en in elkaar gezet in veel landen.
`,'wereld');
situaties('handel',`
7 | Een Nederlands bedrijf koopt speelgoed in China. Het verkoopt dat aan winkels in België. Wat is die verkoop voor Nederland? | Export | Import § De aankoop in China was import. | Een lening § Niemand leent hier geld uit. | Ruilhandel § Er wordt gewoon met geld betaald. | Het bedrijf verkoopt aan een ander land.
7 | Jij bestelt een hoesje bij een winkel buiten de EU. Bij de deur moet je extra betalen. Wat is dat waarschijnlijk? | Btw en invoerkosten | Een fooi voor de verkoper § Een fooi is vrijwillig. | Een lidmaatschap van de EU § Dat bestaat niet voor personen. | Rente over je aankoop § Je hebt geen geld geleend. | Pakjes van buiten de EU kunnen extra kosten hebben. Kijk dat vooraf na.
7 | Een Nederlandse kaasmaker verkoopt 40 procent van zijn kaas aan Duitsland. Duitsers eten opeens minder kaas. Wat is slim? | Ook klanten in andere landen zoeken | Meer kaas maken voor Duitsland § Daar is juist minder vraag. | De koeien harder laten werken § Daar komt geen extra klant door. | De grens met Duitsland sluiten § Dat kan een bedrijf niet, en het helpt niet. | Met klanten in meer landen loopt hij minder risico.
8 | 1 euro is 1,20 dollar. Een jas kost 60 dollar. Hoeveel euro is dat? | 50 euro | 72 euro § Je hebt vermenigvuldigd. Deel door 1,20. | 60 euro § Je bent vergeten om te rekenen. | 58,80 euro § Je hebt 1,20 eraf gehaald. | 60 gedeeld door 1,20 is 50 euro.
8 | Een land zet een heffing van 25 procent op buitenlands staal. Wie heeft daar waarschijnlijk voordeel van? | Staalfabrieken in dat land | Autofabrieken in dat land § Zij betalen meer voor hun staal. | Staalfabrieken in het buitenland § Zij verkopen er juist minder. | Kopers van auto's in dat land § Auto's worden waarschijnlijk duurder. | De eigen staalfabrieken hebben minder last van buitenlandse concurrentie.
8 | Een Poolse bouwvakker werkt in Nederland zonder werkvergunning. Dat mag. Waardoor? | Vrij verkeer van mensen in de EU | Vrij verkeer van geld in de EU § Hij komt zelf werken. Dat is geen geldstroom. | Een quotum voor bouwvakkers § Een quotum zou juist een grens stellen. | Een subsidie van de gemeente § Hij heeft geen subsidie nodig om hier te werken. | Inwoners van EU-landen mogen in elk EU-land werken.
9 | Eén euro was 1,00 dollar en is nu 1,25 dollar. Een Nederlandse fiets kost 800 euro. Hoeveel dollar betaalt een Amerikaan nu meer? | 200 dollar | 1000 dollar § Dat is de hele nieuwe prijs. | 25 dollar § Je rekende 25 cent over 100 euro. | 160 dollar § Je hebt gedeeld. Vermenigvuldig met 1,25. | Eerst 800 dollar, nu 800 keer 1,25 is 1000 dollar.
9 | In één uur maakt land A 4 tafels of 8 stoelen. Land B maakt 2 tafels of 2 stoelen. Waar kan land B zich het best op richten? | Op tafels | Op stoelen § Per stoel geeft B een hele tafel op. A geeft maar een halve tafel op. | Op allebei evenveel § Specialiseren levert samen meer op. | Op geen van beide § Ook een langzamer land kan winnen met handel. | Een tafel kost B 1 stoel en kost A 2 stoelen. B geeft dus minder op.
9 | Een regering overweegt een heffing op buitenlandse kleding. Welk gevolg klopt het best? | Kleding wordt duurder, maar eigen makers worden beschermd | Kleding wordt goedkoper en eigen makers verdwijnen § Een heffing werkt precies andersom. | Kleding blijft even duur en er verandert niets § De heffing werkt door in de prijs. | Kleding wordt gratis voor lage inkomens § Een heffing maakt niets gratis. | Bijna elke maatregel heeft winnaars en verliezers.
`,'wereld');
vragen('welvaart',`
7 | Wat is het verschil tussen welvaart en welzijn? | Welzijn gaat over hoe je je voelt | Welzijn gaat over hoeveel geld je hebt § Geld hoort eerder bij welvaart. | Welvaart gaat alleen over gezondheid § Welvaart gaat over het vervullen van behoeften. | Er is geen enkel verschil § Je kunt rijk zijn en je toch slecht voelen. | Welvaart gaat over het vervullen van behoeften met schaarse middelen.
7 | Welke keuze is het duurzaamst? | Je telefoon laten repareren | Je telefoon elk jaar vervangen § Dan zijn steeds nieuwe grondstoffen nodig. | Je oude telefoon bij het restafval doen § Dan gaan bruikbare materialen verloren. | Een tweede telefoon als reserve kopen § Dan wordt er een extra telefoon gemaakt. | Langer gebruiken spaart grondstoffen en energie.
7 | Een fabriek smelt oude flessen om tot nieuw glas. Hoe heet dat? | Recyclen | Storten § Dan gaat het afval naar een vuilnisbelt. | Repareren § Dan maak je iets wat kapot is weer heel. | Importeren § Dat is kopen in het buitenland. | Bij recyclen wordt afval weer materiaal voor iets nieuws.
7 | Wat garandeert een keurmerk voor fair trade vooral? | Betere voorwaarden voor boeren | Een lagere prijs voor kopers § Fair trade is vaak juist iets duurder. | Een product zonder suiker § Het keurmerk gaat niet over suiker. | Een product uit Nederland § Veel producten komen uit verre landen. | Boeren krijgen bijvoorbeeld een minimumprijs voor hun cacao of koffie.
7 | Welke behoefte kun je niet met geld kopen? | Echte vriendschap | Een warme jas § Die koop je in de winkel. | Een abonnement op een krant § Dat kun je betalen. | Een les op een muziekschool § Dat is een dienst die je kunt kopen. | Welzijn is meer dan spullen en diensten.
7 | Wat is een nadeel van heel goedkope mode? | Er ontstaat veel kledingafval | Er is te weinig keus voor kopers § Er is juist heel veel keus. | Er is geen water nodig om het te maken § Voor katoen is juist veel water nodig. | Er werken te weinig mensen aan mee § Er werken juist heel veel mensen in deze sector. | Ook zijn de lonen van de makers vaak laag.
7 | Wat is consumptie? | Goederen en diensten gebruiken | Goederen en diensten maken § Dat is productie. | Goederen en diensten vergelijken § Dat doe je vóór een aankoop. | Goederen en diensten vervoeren § Dat is transport. | Consumenten kopen en gebruiken producten voor zichzelf.
7 | Hoe kan de overheid mensen helpen om minder plastic te gebruiken? | Statiegeld vragen op flesjes | Plastic tasjes gratis uitdelen § Dan gebruiken mensen juist meer plastic. | Minder afvalbakken neerzetten § Dan komt er juist meer afval op straat. | Water uit de kraan duurder maken § Dan kopen mensen juist meer flesjes. | Wie het flesje inlevert, krijgt geld terug.
7 | Waarom zijn grondstoffen zoals olie een keer op? | Ze groeien niet snel genoeg terug | Ze zijn verboden door de wet § Gebruik van olie is niet verboden. | Ze worden te weinig gebruikt § We gebruiken er juist heel veel van. | Ze lossen op in de lucht § Dat is niet de reden. | Olie ontstaat in miljoenen jaren.
7 | Wat is een groene energiebron? | Wind | Steenkool § Bij verbranden komt veel CO2 vrij, en de voorraad raakt op. | Aardgas § Bij verbranden komt CO2 vrij, en de voorraad raakt op. | Benzine § Die wordt gemaakt van olie. | Wind raakt niet op en geeft bij gebruik geen CO2.
8 | Wat meet het bbp? | De productie van een land | De waarde van alle huizen in een land § Dat is een deel van het bezit. | Het geluk van de inwoners in een jaar § Geluk zit niet in het bbp. | Het spaargeld van alle inwoners samen § Dat is vermogen. | Bbp betekent: bruto binnenlands product.
8 | Wat is economische groei? | Het bbp stijgt | Het aantal inwoners stijgt § Dat is bevolkingsgroei. | Het aantal winkels daalt § Dat zegt niet dat de productie groeit. | Het prijspeil stijgt § Dat is inflatie. | Bij economische groei maakt een land meer goederen en diensten.
8 | Wat is een negatief extern effect? | Schade voor mensen buiten de koop | Schade aan je eigen product na een jaar § Daarvoor is er garantie. | Een te hoge prijs voor de koper § De koper is geen buitenstaander. | Een slechte beoordeling op internet § Dat is reputatieschade. | Omwonenden van een vliegveld hebben last van lawaai, ook als ze niet vliegen.
8 | Wat is een positief extern effect? | Jouw vaccinatie beschermt ook anderen | Jouw nieuwe schoenen zitten lekker § Daar heb alleen jij voordeel van. | Jouw vliegreis geeft lawaai § Dat is een negatief extern effect. | Jouw spaarrekening geeft rente § Daar heb alleen jij voordeel van. | Anderen hebben voordeel, zonder ervoor te betalen.
8 | Een bedrijf verhuurt wasmachines, repareert ze en gebruikt oude onderdelen opnieuw. Welke economie past daarbij? | Een circulaire economie | Een lineaire economie § Daarin gooi je spullen na gebruik weg. | Een planeconomie § Daarin bepaalt de overheid wat er wordt gemaakt. | Een ruileconomie § Daarin ruilen mensen zonder geld. | Er ontstaat zo weinig mogelijk afval.
8 | Wat is een recessie? | De economie krimpt een tijdje | De economie groeit heel snel § Dat is hoogconjunctuur. | De prijzen stijgen heel snel § Dat is hoge inflatie. | De winkels sluiten voor vakantie § Dat is geen economische krimp. | Meestal spreken economen van een recessie na twee kwartalen krimp op rij.
8 | Waarom zegt het bbp niet alles over hoe goed het gaat? | Natuur en vrije tijd tellen niet mee | Winkels en fabrieken tellen niet mee § Die tellen juist wel mee. | Het wordt maar één keer per eeuw gemeten § Het wordt veel vaker gemeten. | Het telt alleen het geld van de overheid § Het telt de productie van het hele land. | Ook vrijwilligerswerk en zorg voor familie zitten er niet in.
8 | Hoe kan een land met een laag inkomen zich ontwikkelen? | Met goed onderwijs en gezondheidszorg | Met minder scholen en ziekenhuizen § Dan kunnen mensen juist minder. | Met slechtere wegen en havens § Handel wordt dan juist moeilijker. | Met meer kinderarbeid § Die kinderen missen dan juist school. | Gezonde en geschoolde mensen kunnen meer produceren.
8 | Wat is een voorbeeld van 'de vervuiler betaalt'? | Een heffing op uitstoot | Een subsidie voor vervuilende fabrieken § Dan betaalt juist de belastingbetaler. | Een gratis vergunning om te lozen § Dan kost vervuilen niets. | Een reclame voor schone lucht § Dan betaalt de vervuiler niet. | De kosten van vervuiling komen zo bij de veroorzaker.
9 | Wat hoort wel bij brede welvaart, maar niet bij het bbp? | Schone natuur | De bouw van nieuwe huizen § Die productie telt mee in het bbp. | De omzet van een kapper § Die dienst zit in het bbp. | De productie van auto's § Die productie zit in het bbp. | Brede welvaart kijkt ook naar gezondheid, veiligheid en later.
9 | Waarom deel je het bbp door het aantal inwoners? | Om landen eerlijker te vergelijken | Om de inflatie weg te rekenen § Daarvoor gebruik je het reële bbp. | Om te zien hoe het inkomen verdeeld is § Een gemiddelde laat geen verdeling zien. | Om de staatsschuld te berekenen § Dat is een ander cijfer. | Een groot land heeft vanzelf een groter bbp dan een klein land.
9 | Een land heeft een hoog bbp per hoofd. Wat weet je dan nog niet? | Of het inkomen gelijk verdeeld is | Of er iets geproduceerd wordt § Dat weet je juist wel. | Of het land inwoners heeft § Zonder inwoners kun je niet delen. | Of er een gemiddelde te berekenen is § Dit cijfer is juist een gemiddelde. | Een kleine rijke groep kan het gemiddelde hoog maken.
9 | Wat is hoogconjunctuur? | Een tijd met veel bestedingen en weinig werkloosheid | Een tijd met weinig bestedingen en veel werkloosheid § Dat is laagconjunctuur. | Een tijd zonder enige verandering in de economie § De conjunctuur verandert juist steeds. | Een tijd waarin alleen de overheid geld uitgeeft § Ook gezinnen en bedrijven besteden dan veel. | De vraag is groot. Daardoor kunnen ook prijzen en lonen stijgen.
9 | Een fabriek stoot minder CO2 uit en houdt uitstootrechten over. Wat kan de fabriek doen? | De rechten verkopen aan een ander bedrijf | De rechten gebruiken om lonen te betalen § Een recht is geen geld. Je moet het eerst verkopen. | De rechten inruilen voor lagere btw § Btw staat hier los van. | De rechten aan klanten geven als korting § Alleen bedrijven die CO2 uitstoten, hebben er iets aan. | Dat heet emissiehandel. Zo loont het om schoner te werken.
9 | Op een doos staat 'goed voor het klimaat'. Wanneer is dat greenwashing? | Als er geen bewijs voor is | Als de doos groen van kleur is § Het gaat om de claim, niet om de kleur. | Als het product meer kost § De prijs zegt niets over de claim. | Als een onafhankelijk keurmerk het heeft gecontroleerd § Dan is er juist bewijs. | Vraag bij een groene claim altijd om bewijs.
9 | Wat is een argument vóór economische groei in een arm land? | Er komt geld voor zorg en onderwijs | Er is dan nooit meer vervuiling § Groei kan juist extra vervuiling geven. | Er zijn dan geen verschillen meer § Groei kan verschillen ook vergroten. | Er is dan geen handel meer nodig § Handel helpt vaak juist bij groei. | Let wel op: niet iedereen profiteert vanzelf mee.
9 | Waarom is klimaatverandering een sociaal dilemma tussen landen? | Elk land heeft voordeel als vooral anderen minder uitstoten | Elk land heeft precies evenveel uitstoot § De uitstoot verschilt juist sterk. | Geen enkel land heeft last van het klimaat § Veel landen hebben er juist last van. | Alleen kleine landen kunnen er iets aan doen § Alle landen kunnen bijdragen. | Afspraken zoals het klimaatakkoord moeten meeliften voorkomen.
9 | Wat is de informele sector? | Werk dat niet bij de overheid is aangemeld | Werk waarbij je geen net pak draagt § Informeel gaat hier niet over kleding. | Werk bij een informatiebalie § Het woord lijkt erop, maar betekent iets anders. | Werk voor een grote multinational § Dat is meestal juist formeel werk. | Mensen betalen er geen belasting, maar hebben ook geen bescherming.
9 | Wat laat reële groei van het bbp zien? | De groei zonder de prijsstijging | De groei met de prijsstijging erbij § Dat is nominale groei. | De groei van alleen de export § Het bbp gaat over alle productie. | De groei die een bedrijf belooft § Het gaat om een heel land. | Stijgt het bbp 5 procent en stijgen de prijzen 3 procent, dan is de reële groei ongeveer 2 procent.
`,'wereld');
situaties('welvaart',`
7 | Een T-shirt kost 3 euro. Wat kan een reden zijn dat het zo goedkoop is? | De makers kregen een laag loon | De makers kregen een hoog loon § Dan zou het shirt juist duurder zijn. | De stof is van heel goede kwaliteit § Goede stof maakt het shirt juist duurder. | De winkel betaalt extra belasting § Dan zou de prijs juist hoger zijn. | Een lage prijs betekent soms dat een ander de rekening betaalt.
7 | Fenna wil minder afval maken. Ze heeft een kapotte broek. Wat is de beste eerste stap? | De broek repareren | De broek in de prullenbak doen § Dan is het meteen afval. | Drie nieuwe broeken kopen § Dan zijn er juist meer spullen nodig. | De broek verbranden § Dan gaat het materiaal verloren. | Eerst repareren, dan hergebruiken, dan pas recyclen.
7 | Familie A verdient veel, maar heeft nooit tijd voor elkaar. Familie B verdient minder en doet veel samen. Wat klopt? | Meer geld betekent niet altijd meer welzijn | Familie A is zeker gelukkiger § Geld alleen zegt dat niet. | Familie B heeft geen inkomen § Ze verdienen minder, maar niet niets. | Welzijn kun je alleen in euro's meten § Tijd en contact tellen ook mee. | Welzijn gaat over meer dan inkomen.
8 | Een fabriek loost vuil water. De vissers verderop vangen minder vis. Wat is dit? | Een negatief extern effect | Een positief extern effect § De vissers hebben juist nadeel. | Een handelstekort § Dat gaat over import en export. | Een vaste last van de fabriek § De fabriek betaalt juist niet voor deze schade. | De vissers betalen de prijs, maar hebben niets met de fabriek te maken.
8 | Het bbp van een land was 200 miljard en is nu 206 miljard. Hoeveel procent is de groei? | 3 procent | 6 procent § Dat is de stijging in miljarden, niet in procenten. | 103 procent § Dat is het nieuwe bbp vergeleken met het oude. | 2,9 procent § Je deelde door het nieuwe bbp. Deel door het oude. | 6 gedeeld door 200 is 0,03. Dat is 3 procent.
8 | Een wasmachinemaker verhuurt zijn machines en haalt ze later terug voor onderdelen. Bij welk idee past dat? | Circulaire economie | Lineaire economie § Daar worden producten na gebruik weggegooid. | Informele sector § Dat is werk dat niet is aangemeld. | Protectionisme § Dat is bescherming tegen buitenlandse concurrentie. | De maker heeft er belang bij dat de machine lang meegaat.
9 | Land A heeft een bbp van 400 miljard en 20 miljoen inwoners. Hoe hoog is het bbp per hoofd? | 20.000 euro | 2000 euro § Je bent een nul vergeten. | 200.000 euro § Je hebt een nul te veel. | 8000 euro § Je hebt vermenigvuldigd in plaats van gedeeld. | 400.000 miljoen gedeeld door 20 miljoen is 20.000 euro.
9 | Een oliebedrijf plant tien bomen en noemt zich in een spotje 'het groenste bedrijf'. Wat is dit? | Greenwashing | Emissiehandel § Dat is handel in uitstootrechten. | Een positief extern effect van olie § Olie gebruiken geeft juist schade. | Ideële reclame § Het bedrijf wil een beter beeld van zichzelf verkopen. | Tien bomen wegen niet op tegen de uitstoot van een oliebedrijf.
9 | Een dorp kan een fabriek krijgen. Dat geeft 200 banen, maar ook meer lawaai. Hoe kijkt een econoom naar deze keuze? | Alle voordelen en nadelen voor iedereen tegen elkaar afwegen | Alleen het aantal nieuwe banen in het dorp bekijken § Dan mist hij de last voor omwonenden. | Alleen de winst van de fabriek per jaar bekijken § Dan mist hij de gevolgen voor anderen. | Alleen het lawaai in de buurt van de fabriek bekijken § Dan mist hij de voordelen. | Welk belang het zwaarst weegt, blijft een keuze van mensen.
`,'wereld');

// ===== Andere vraagvormen dan meerkeuze: volgorde, aantikken en verbeteren (zie b0-themas.js) =====
volgordes('keuzes',`
7 | Je wilt een goede keuze maken. Zet het op volgorde. | Bedenken wat je nodig hebt > Mogelijkheden zoeken > Voordelen en nadelen vergelijken > Kiezen en kopen | Eerst denken en vergelijken. Daarna pas kopen.
8 | Je berekent de alternatieve kosten van een middag. Zet het op volgorde. | Alles opschrijven wat je kunt doen > Bij elk plan de opbrengst zetten > De plannen op volgorde van opbrengst zetten > De opbrengst van de tweede plek aflezen | De beste keuze die je opgeeft, bepaalt de alternatieve kosten.
9 | Een visgebied raakt leeg. Zet het op volgorde. | Eén visser vangt meer dan is afgesproken > Andere vissers doen hem na > Er wordt te veel gevangen > Er is te weinig vis voor iedereen | Zo ontstaat een sociaal dilemma.
`);
tikken('keuzes',`
7 | Tik drie diensten aan. | *knipbeurt ; brood ; *busrit ; fiets ; *tandartsbezoek ; boek | Een dienst kun je niet vastpakken.
7 | Tik drie basisbehoeften aan. | *drinkwater ; spelcomputer ; *onderdak ; parfum ; *voedsel ; vakantie | Zonder basisbehoeften kun je niet leven.
8 | Tik drie signalen van een impulsaankoop aan. | *geen plan ; prijzen vergeleken ; *kopen op gevoel ; lang gespaard ; *snel beslist ; boodschappenlijst gemaakt | Bij een impulsaankoop denk je vooraf niet goed na.
8 | Tik twee voorbeelden van een collectief belang aan. | *schone lucht ; nieuwe schoenen ; *een veilige dijk ; hoger zakgeld ; een eigen kamer | Hier heeft een hele groep voordeel van.
9 | Tik twee voorbeelden van een nudge aan. | *trap met vrolijke strepen ; boete voor afval ; *fruit vooraan in de kantine ; verbod op roken ; hogere belasting | Een nudge stuurt je, maar je blijft vrij om te kiezen.
9 | Tik twee voorbeelden van meeliften aan. | *zwartrijden in de tram ; een kaartje kopen ; *niets doen in een groepsopdracht ; samen de taxi betalen ; belasting betalen | Een meelifter profiteert zonder mee te betalen of mee te werken.
`);
saboteurs('keuzes',`
7 | Iemand legt schaarste uit. | *Door schaarste hoef je nooit te kiezen ; Mensen hebben veel wensen ; Hun geld en tijd zijn beperkt ; Dat geldt voor arm en rijk | ~moet je altijd kiezen/altijd/wel | Juist door schaarste moet iedereen kiezen.
8 | Milan kiest tussen werken en een festival. | *Naar het festival gaan kost Milan echt 25 euro ; Hij kan in die tijd 40 euro verdienen ; Het kaartje kost 25 euro ; Hij kan maar één ding tegelijk doen | 65 euro/65/€ 65 | Het gemiste loon telt mee: 25 plus 40 is 65 euro.
9 | Een uitleg over een dijk. | Een dijk beschermt iedereen erachter ; Je kunt niemand uitsluiten ; *Daarom betalen alle mensen vanzelf vrijwillig mee ; De overheid regelt het met belasting | ~niet/verplicht | Meeliften is hier juist aantrekkelijk. Daarom is betalen verplicht.
`);
volgordes('kopen',`
7 | Je koopt iets in een winkel. Zet het op volgorde. | Je vergelijkt prijzen > Je kiest een product > Je betaalt aan de kassa > Je bewaart de bon | Met de bon kun je later bewijzen dat je het product daar kocht.
8 | Je stuurt een online aankoop terug. Zet het op volgorde. | Het pakje komt aan > Je meldt binnen 14 dagen dat je ervan afziet > Je stuurt het product terug > Je krijgt je geld terug | Na je melding heb je nog 14 dagen om het product terug te sturen.
9 | Je telefoon gaat snel kapot. Zet het op volgorde. | Je meldt het probleem bij de verkoper > De verkoper onderzoekt de telefoon > De verkoper biedt herstel of een nieuwe aan > Lukt dat niet, dan kun je geld terugvragen | Eerst krijgt de verkoper de kans om het op te lossen.
`);
tikken('kopen',`
7 | Tik drie voorbeelden van commerciële reclame aan. | *spotje voor frisdrank ; campagne tegen roken ; *folder van een supermarkt ; poster over veilig verkeer ; *filmpje over een nieuwe telefoon | Commerciële reclame wil iets verkopen.
7 | Tik twee betrouwbare bronnen aan voordat je iets duurs koopt. | *test van een consumentenorganisatie ; reclame van de fabrikant ; *ervaringen van veel verschillende kopers ; betaalde post van een influencer ; praatje van de verkoper | Kies bronnen die niets verdienen aan jouw aankoop.
8 | Tik de vier P's van de marketingmix aan. | *product ; *prijs ; pensioen ; *plaats ; premie ; *promotie | Met deze vier P's probeert een bedrijf klanten te trekken.
8 | Tik twee aankopen met wettelijke bedenktijd aan. | *trui uit een webwinkel ; brood van de bakker ; *koptelefoon via een app besteld ; boek uit een winkel ; jas van de markt | Bij de meeste aankopen op afstand heb je 14 dagen bedenktijd.
9 | Tik drie dark patterns aan. | *verstopte opzegknop ; duidelijke prijs vooraf ; *nepaftelklok ; *vakje dat al is aangevinkt ; foto van het product ; zichtbaar telefoonnummer | Zo'n ontwerp laat je iets doen wat je niet echt wilt.
9 | Tik twee voorbeelden van prijsdiscriminatie aan. | *studentenkorting ; vaste prijs voor iedereen ; *duurdere vlucht in de schoolvakantie ; gratis bezorging voor alle klanten ; prijskaartje op een trui | Klanten betalen dan een verschillend bedrag voor bijna hetzelfde.
`);
saboteurs('kopen',`
7 | Over een influencer met een betaalde post. | De influencer krijgt geld van het merk ; *Zijn mening is daarom onafhankelijk ; Hij moet laten zien dat het reclame is ; Vergelijk dus ook andere bronnen | ~niet/afhankelijk | Wie betaald wordt, is niet onafhankelijk.
8 | Over kopen in een webwinkel. | Je bestelt schoenen online ; *Je hebt 30 dagen wettelijke bedenktijd ; Je mag ze passen ; Je hoeft geen reden te geven | 14 dagen/14/veertien | De wettelijke bedenktijd is 14 dagen. Een winkel mag wel langer geven.
9 | Over een kapotte wasmachine. | *De koper moet bewijzen dat het niet zijn schuld is ; De machine is 8 maanden oud ; Hij stopte opeens met werken ; De winkel moet een oplossing bieden | verkoper/winkel/de verkoper/de winkel | In het eerste jaar ligt de bewijslast bij de verkoper.
`);
volgordes('rondkomen',`
7 | Je maakt een begroting. Zet het op volgorde. | Al je inkomsten opschrijven > Al je uitgaven opschrijven > Uitgaven van inkomsten aftrekken > Bekijken of je overhoudt of tekortkomt | Pas na het aftrekken weet je of het uitkomt.
8 | Je krijgt schade en bent verzekerd. Zet het op volgorde. | Je ontdekt de schade > Je meldt de schade bij de verzekeraar > De verzekeraar bekijkt de schade > Je krijgt het bedrag min je eigen risico | Het eigen risico betaal je zelf.
9 | Een rekening blijft liggen. Zet het op volgorde. | Je krijgt de rekening > Je krijgt een herinnering > Er komen incassokosten bij > Een deurwaarder komt langs | Hoe langer je wacht, hoe duurder het meestal wordt.
`);
tikken('rondkomen',`
7 | Tik drie vaste lasten aan. | *huur ; ijsje ; *telefoonabonnement ; bioscoop ; *verzekering ; nieuwe jas | Vaste lasten komen elke periode terug.
7 | Tik twee vormen van inkomen aan. | *zakgeld ; huur betalen ; *loon van een bijbaan ; cadeau kopen ; contributie | Inkomen is geld dat je krijgt.
8 | Tik drie risico's aan die je goed kunt verzekeren. | *brand in huis ; een slecht cijfer ; *schade aan een ander ; een saaie film ; *hoge zorgkosten ; verlies bij een bordspel | Verzekeren is zinvol bij grote financiële schade.
8 | Tik drie manieren aan om een tekort kleiner te maken. | *minder uitgeven ; *meer werken ; extra lenen ; *een abonnement opzeggen ; rekeningen weggooien ; vaker bestellen | Verlaag je uitgaven of verhoog je inkomsten.
9 | Tik drie bezittingen van een huishouden aan. | *spaargeld ; hypotheek ; *eigen huis ; studieschuld ; *aandelen ; rood staan | Hypotheek, studieschuld en rood staan zijn schulden.
9 | Tik twee signalen van problematische schulden aan. | *lenen om een lening te betalen ; elke maand sparen ; *aanmaningen niet durven openen ; een begroting maken ; prijzen vergelijken | Zoek bij deze signalen snel hulp.
`);
saboteurs('rondkomen',`
7 | De begroting van Noor. | Ze krijgt 50 euro per maand ; Haar abonnement kost 10 euro ; Ze geeft 45 euro uit aan andere dingen ; *Ze houdt 5 euro over | ~komt 5 euro tekort/tekort | 10 plus 45 is 55 euro. Ze komt dus 5 euro tekort.
8 | Bram heeft 450 euro schade. | Zijn eigen risico is 150 euro ; *De verzekeraar betaalt 450 euro ; Zijn premie is 8 euro per maand ; Bram betaalt een deel zelf | 300 euro/300/€ 300 | 450 min 150 is 300 euro.
9 | Over verzekeren. | *Door moreel wangedrag let iemand juist beter op ; Iedereen betaalt premie ; Niet iedereen krijgt schade ; Een eigen risico helpt tegen moreel wangedrag | slechter/minder/minder goed | Bij moreel wangedrag wordt iemand slordiger, omdat hij verzekerd is.
`);
volgordes('bank',`
7 | Je leent geld. Zet het op volgorde. | Je vraagt de lening aan > De bank bekijkt of je kunt betalen > Je krijgt het geld > Je lost af en betaalt rente | De bank controleert eerst of de lening verantwoord is.
8 | Zet de gevolgen van hoge inflatie op volgorde. | Producten worden duurder > Je krijgt minder voor hetzelfde geld > Werknemers vragen om hoger loon > Bedrijven krijgen hogere loonkosten | Zo kunnen prijzen en lonen elkaar omhoog duwen.
9 | De ECB verhoogt de rente. Zet de bedoelde gevolgen op volgorde. | De ECB verhoogt de rente > Banken vragen meer rente voor leningen > Mensen en bedrijven lenen minder > De bestedingen nemen af > De inflatie daalt | Dit gaat niet van de ene op de andere dag.
`);
tikken('bank',`
7 | Tik de drie functies van geld aan. | *ruilmiddel ; lokmiddel ; *rekenmiddel ; geneesmiddel ; *spaarmiddel ; vervoermiddel | Je betaalt, vergelijkt en spaart met geld.
7 | Tik twee voorbeelden van giraal geld aan. | *saldo op je betaalrekening ; muntje van een euro ; *tegoed op je spaarrekening ; briefje van tien ; cadeaubon | Giraal geld staat op een rekening.
8 | Tik twee vormen van lenen aan. | *achteraf betalen ; contant afrekenen ; *rood staan ; geld opnemen van je spaarrekening ; pinnen met genoeg saldo | In beide gevallen moet je het geld nog terugbetalen.
8 | Tik twee signalen van oplichting aan. | *haast ; bekend nummer dat je zelf belt ; *vraag om je pincode ; duidelijke factuur ; afspraak op het bankkantoor | Een bank vraagt nooit om je pincode.
9 | Tik drie beleggingen aan. | *aandelen ; *obligaties ; hypotheek ; *beleggingsfonds ; pinpas ; huurcontract | Bij beleggen kun je winst maken, maar ook geld verliezen.
9 | Tik twee manieren aan om minder risico te lopen bij beleggen. | *spreiden ; alles in één aandeel ; *geld beleggen dat je lang kunt missen ; beleggen met geleend geld ; elke tip van internet volgen | Risico blijft er altijd, maar je kunt het kleiner maken.
`);
saboteurs('bank',`
7 | Over sparen en lenen. | Wie spaart, krijgt meestal rente ; *Wie leent, krijgt ook rente ; Een lening moet je aflossen ; Daarom is eerst sparen vaak goedkoper | betaalt/betaalt rente | Wie leent, betaalt rente aan de bank.
8 | Over koopkracht. | Het loon van Elif stijgt 2 procent ; De prijzen stijgen 4 procent ; *Haar koopkracht stijgt ; Ze kan minder kopen dan vorig jaar | daalt | De prijzen stijgen harder dan haar loon. Haar koopkracht daalt.
9 | Over beleggen. | *Een hoog rendement past meestal bij een laag risico ; Een aandeel is een stukje van een bedrijf ; De koers kan stijgen en dalen ; Spreiden verkleint het risico | hoog/hoog risico/hoger/groot/groot risico | Meer kans op winst gaat meestal samen met meer risico.
`);
volgordes('markt',`
7 | Een spel wordt opeens populair. Zet het op volgorde. | Veel mensen willen het spel > De winkels raken uitverkocht > De prijs gaat omhoog > Een deel van de kopers haakt af | Een hogere prijs maakt de vraag weer kleiner.
8 | De prijs is te hoog voor een evenwicht. Zet het op volgorde. | De prijs ligt boven het evenwicht > Verkopers blijven met producten zitten > Verkopers verlagen de prijs > Vraag en aanbod worden gelijk | Zo komt de markt vanzelf bij de evenwichtsprijs.
9 | Een vorstperiode raakt de sinaasappeloogst. Zet het op volgorde. | De oogst mislukt voor een deel > Er zijn minder sinaasappels te koop > Sinaasappelsap wordt duurder > Meer mensen kopen appelsap | Appelsap is een substituut. Daar stijgt dus de vraag.
`);
tikken('markt',`
7 | Tik drie concrete markten aan. | *weekmarkt ; huizenmarkt ; *rommelmarkt ; arbeidsmarkt ; *kerstmarkt ; markt voor telefoons | Op een concrete markt komen kopers en verkopers echt bij elkaar.
7 | Tik twee aanbieders op de markt voor brood aan. | *bakker ; hongerige klant ; *supermarkt ; schoolklas ; koerier | Zij verkopen brood. De anderen verkopen het niet.
8 | Tik twee oorzaken aan waardoor de vraag naar ijs groter wordt. | *een warme zomer ; duurdere melk ; *een populaire ijsfilm ; een kapotte ijsmachine ; een hogere prijs van ijs | Bij de goede antwoorden willen meer mensen ijs. De prijs van ijs zelf schuift de vraaglijn niet.
8 | Tik twee oorzaken aan waardoor het aanbod van brood kleiner wordt. | *duurder meel ; meer honger ; *hogere loonkosten ; reclame voor brood ; meer inwoners | Hogere kosten maken verkopen minder aantrekkelijk. De andere drie raken de vraag.
9 | Tik twee paren complementaire goederen aan. | *printer en inkt ; koffie en thee ; *tennisracket en tennisbal ; boter en margarine ; bus en trein | Complementaire goederen gebruik je samen.
9 | Tik twee producten met een prijsinelastische vraag aan. | *kraanwater ; bioscoopkaartje ; *noodzakelijk medicijn ; luxe horloge ; vliegvakantie | Hier kun je moeilijk zonder. Je blijft dus kopen.
`);
saboteurs('markt',`
7 | Over de prijs van aardbeien. | *In juni is de prijs meestal hoog ; Er zijn dan veel aardbeien ; Het aanbod is dan groot ; In de winter zijn ze vaak duurder | laag/lager | Bij een groot aanbod is de prijs meestal lager.
8 | Een markt voor broodjes. | Bij 4 euro willen kopers 60 broodjes ; Verkopers bieden er dan 100 aan ; *Er is een vraagoverschot van 40 broodjes ; De prijs zal waarschijnlijk dalen | aanbodoverschot | Er is meer te koop dan mensen willen kopen.
9 | Over een maximumprijs voor kamers. | De evenwichtsprijs is 600 euro ; De maximumprijs is 400 euro ; *Er ontstaat een overschot aan kamers ; De wachtlijst wordt langer | tekort/vraagoverschot | Bij een te lage prijs is de vraag groter dan het aanbod.
`);
volgordes('marktvormen',`
7 | Er opent een nieuwe bakker in het dorp. Zet het op volgorde. | Eén bakker heeft alle klanten > Een tweede bakker opent zijn deuren > De bakkers strijden om klanten > De prijs daalt of de service wordt beter | Concurrentie is vaak goed voor de klant.
8 | Zet de marktvormen op volgorde van weinig naar veel aanbieders. | monopolie > oligopolie > volledige mededinging | Van één aanbieder, naar een paar, naar heel veel.
9 | De ACM onderzoekt een kartel. Zet het op volgorde. | Bedrijven maken een geheime prijsafspraak > Klanten betalen te veel > De ACM verzamelt bewijs > De bedrijven krijgen een boete | De ACM moet eerst bewijs hebben.
`);
tikken('marktvormen',`
7 | Tik drie manieren aan waarop een winkel kan concurreren. | *lagere prijs ; *betere service ; minder klanten helpen ; *meer keus ; hogere huur betalen ; vaker dicht zijn | Zo wordt een winkel aantrekkelijker dan een ander.
7 | Tik twee directe concurrenten van een pizzeria aan. | *andere pizzeria ; schoenwinkel ; *pizzabezorger ; fietsenmaker ; bibliotheek | Zij willen dezelfde klanten.
8 | Tik drie homogene producten aan. | *suiker ; spijkerbroek ; *tarwe ; restaurantbezoek ; *zout ; sportschoen | Bij deze producten ziet de koper bijna geen verschil.
8 | Tik twee kenmerken van volledige mededinging aan. | *heel veel aanbieders ; één grote aanbieder ; *homogeen product ; veel merkreclame ; hoge toetredingsdrempel | Eén bedrijf heeft dan geen invloed op de prijs.
9 | Tik drie afspraken aan die concurrenten niet mogen maken. | *dezelfde prijs vragen ; samen een buurtfeest houden ; *klanten verdelen ; *samen minder produceren ; elkaar een sleutel lenen | Zulke afspraken schakelen de concurrentie uit.
9 | Tik twee toetredingsdrempels aan. | *patent van een ander ; veel klanten ; *heel hoge startkosten ; gratis advies ; lage huur | Ze maken het moeilijk om een nieuw bedrijf te beginnen.
`);
saboteurs('marktvormen',`
7 | Over marktaandeel. | Winkel A verkocht 40 van de 100 fietsen ; *Het marktaandeel van winkel A is 60 procent ; De rest is van andere winkels ; Winkel A is dus niet de enige aanbieder | 40 procent/40/40% | 40 van de 100 is 40 procent.
8 | Over mobiele netwerken. | *Een markt met een paar grote aanbieders heet een monopolie ; De aanbieders letten sterk op elkaar ; Een nieuw netwerk bouwen is heel duur ; Klanten kunnen wel overstappen | oligopolie/een oligopolie | Een paar grote aanbieders vormen een oligopolie.
9 | Over een patent. | Een bedrijf krijgt een patent op een medicijn ; *Andere bedrijven mogen het medicijn meteen namaken ; Het onderzoek was heel duur ; Die kosten kan het bedrijf zo terugverdienen | ~niet/later/pas later | Een patent geeft tijdelijk het alleenrecht.
`);
volgordes('werk',`
7 | Van koe naar koelkast. Zet het op volgorde. | De boer melkt de koe > De fabriek maakt yoghurt > De vrachtwagen brengt de yoghurt weg > De winkel verkoopt de yoghurt | Primair, secundair en daarna twee keer een dienst.
8 | Je krijgt een nieuwe baan. Zet het op volgorde. | Je ziet een vacature > Je stuurt een sollicitatie > Je voert een gesprek > Je tekent het contract > Je proeftijd begint | De proeftijd begint pas als je in dienst bent.
9 | De economie krimpt. Zet het op volgorde. | Mensen geven minder uit > Bedrijven verkopen minder > Bedrijven hebben minder personeel nodig > De werkloosheid stijgt | Dit is conjuncturele werkloosheid.
`);
tikken('werk',`
7 | Tik drie beroepen in de primaire sector aan. | *visser ; bakker ; *akkerbouwer ; leraar ; *boswachter die hout oogst ; kapper | De primaire sector haalt producten uit de natuur.
7 | Tik twee beroepen in de quartaire sector aan. | *leraar ; kassamedewerker ; *verpleegkundige ; lasser ; tuinder | Zorg en onderwijs zijn er niet om winst te maken.
8 | Tik drie onderwerpen aan die vaak in een cao staan. | *loon ; *vakantiedagen ; lievelingskleur ; *werktijden ; prijs van producten ; weerbericht | Een cao bevat afspraken over werk.
8 | Tik twee inhoudingen op je brutoloon aan. | *loonbelasting ; boodschappen ; *sociale premies ; huur ; zakgeld | Daarna blijft je nettoloon over.
9 | Tik twee groepen aan die bij de beroepsbevolking horen. | *mensen met een baan ; kinderen van tien ; *werklozen die werk zoeken ; gepensioneerden die geen werk zoeken ; scholieren zonder baan die niet zoeken | Je werkt, of je zoekt werk en kunt beginnen.
9 | Tik twee oorzaken van hogere arbeidsproductiviteit aan. | *betere machines ; minder scholing ; *meer ervaring ; kapotte computers ; onduidelijke taken | Dan maakt een werknemer meer in dezelfde tijd.
`);
saboteurs('werk',`
7 | Over sectoren. | Een boer teelt aardappels ; *Een fabriek maakt friet en hoort bij de primaire sector ; De snackbar verkoopt de friet ; De snackbar hoort bij de tertiaire sector | secundaire/secundaire sector | Een fabriek hoort bij de secundaire sector.
8 | Het loon van Jesse. | Hij verdient 2000 euro bruto ; Er gaat 350 euro belasting en premie af ; *Zijn nettoloon is 2350 euro ; Dat bedrag komt op zijn rekening | 1650 euro/1650/€ 1650 | 2000 min 350 is 1650 euro.
9 | Over werkloosheid. | De beroepsbevolking is 200 mensen ; 190 mensen werken ; 10 mensen zoeken werk ; *De werkloosheid is 10 procent | 5 procent/5/5%/vijf procent | 10 van de 200 is 5 procent.
`);
volgordes('bedrijf',`
7 | Tim begint een broodjeszaak. Zet het op volgorde. | Hij bedenkt een plan > Hij koopt ingrediënten in > Hij verkoopt broodjes > Hij berekent de winst | Winst bereken je pas als je omzet en kosten weet.
8 | Van omzet naar nettowinst. Zet het op volgorde. | omzet > inkoopwaarde eraf > brutowinst > overige kosten eraf > nettowinst | Brutowinst is omzet min inkoopwaarde.
9 | Je berekent het break-evenpunt. Zet het op volgorde. | De vaste kosten opzoeken > De variabele kosten per stuk van de prijs aftrekken > De vaste kosten delen door dat verschil > De afzet aflezen | Elk product levert een stukje op om de vaste kosten te betalen.
`);
tikken('bedrijf',`
7 | Tik drie kosten van een ijssalon aan. | *huur ; verkochte ijsjes ; *melk ; omzet ; *loon ; winst | Kosten zijn dingen waar de ijssalon voor betaalt.
7 | Tik de drie bedrijven aan die een product maken. | *meubelfabriek ; kledingwinkel ; *bierbrouwerij ; bank ; *broodfabriek ; kapper | De andere bedrijven verkopen iets of geven een dienst.
8 | Tik drie variabele kosten van een pizzeria aan. | *deeg ; huur ; *kaas ; verzekering ; *pizzadozen ; afschrijving van de oven | Meer pizza's betekent meer van deze kosten.
8 | Tik twee rechtsvormen aan waarbij je privé aansprakelijk bent. | *eenmanszaak ; bv ; *vof ; nv ; stichting | Bij een bv, nv en stichting is de rechtspersoon zelf aansprakelijk.
9 | Tik drie bezittingen op een balans aan. | *voorraad ; lening van de bank ; *gebouw ; eigen vermogen ; *geld in kas ; nog te betalen rekeningen | Bezittingen staan aan de linkerkant.
9 | Tik twee posten van een resultatenrekening aan. | *loonkosten ; gebouw ; *omzet ; voorraad ; banklening | De andere posten staan op de balans.
`);
saboteurs('bedrijf',`
7 | Hanna verkoopt limonade. | Ze verkoopt 30 bekers voor 2 euro ; Haar kosten zijn 20 euro ; Haar omzet is 60 euro ; *Haar winst is 80 euro | 40 euro/40/€ 40 | Winst is omzet min kosten: 60 min 20 is 40 euro.
8 | Over een bakker. | *Het meel hoort bij de vaste kosten ; Voor meer brood is meer meel nodig ; De huur is 1500 euro per maand ; De huur blijft gelijk bij meer brood | variabele/variabele kosten | Meel is een variabele kostenpost. Die groeit mee met de productie.
9 | De balans van een winkel. | De bezittingen zijn 80.000 euro ; De schulden zijn 50.000 euro ; *Het eigen vermogen is 130.000 euro ; De balans geldt voor één dag | 30.000 euro/30.000/30000/€ 30.000 | 80.000 min 50.000 is 30.000 euro.
`);
volgordes('belasting',`
7 | Je koopt een broek. Zet de weg van de btw op volgorde. | Jij betaalt de broek met btw > De winkel zet de btw apart > De winkel betaalt de btw aan de Belastingdienst > De overheid gebruikt het geld voor voorzieningen | Jij betaalt de btw, de winkel geeft die door.
8 | De begroting van het Rijk. Zet het op volgorde. | Het kabinet maakt plannen > De plannen worden op Prinsjesdag getoond > De Tweede Kamer bespreekt de plannen > Het nieuwe begrotingsjaar begint | Prinsjesdag is in september. Het nieuwe jaar begint op 1 januari.
9 | Een land heeft steeds een tekort. Zet het op volgorde. | De uitgaven zijn hoger dan de inkomsten > Het Rijk leent geld > De staatsschuld groeit > Het Rijk betaalt meer rente | Meer rente betekent minder geld voor andere dingen.
`);
tikken('belasting',`
7 | Tik drie collectieve voorzieningen aan. | *straatverlichting ; frisdrank ; *politie ; telefoon ; *dijken ; kleding | Deze voorzieningen betalen we samen.
7 | Tik twee taken van de gemeente aan. | *afval ophalen ; het leger leiden ; *paspoorten uitgeven ; de btw bepalen ; brood verkopen | De andere taken horen bij het Rijk of bij bedrijven.
8 | Tik twee directe belastingen aan. | *inkomstenbelasting ; btw ; *erfbelasting ; accijns ; statiegeld | Die betaal je zelf aan de Belastingdienst.
8 | Tik twee producten met accijns aan. | *bier ; brood ; *benzine ; appels ; boeken | Met accijns wil de overheid ook gedrag sturen.
9 | Tik twee kenmerken van een zuiver collectief goed aan. | *niemand is uit te sluiten ; je koopt een kaartje ; *gebruik kost een ander niets ; wie eerst komt, heeft voorrang ; alleen leden mogen meedoen | Een dijk is een goed voorbeeld.
9 | Tik twee manieren aan om een begrotingstekort kleiner te maken. | *uitgaven verlagen ; belastingen verlagen ; *belastingen verhogen ; extra subsidies geven ; meer lenen | De inkomsten moeten omhoog of de uitgaven omlaag.
`);
saboteurs('belasting',`
7 | Over btw. | Btw zit in de prijs van bijna elk product ; *De winkelier betaalt uiteindelijk de btw ; De winkel geeft de btw door ; Op eten zit het lage tarief | consument/klant/de consument/de klant/koper | De consument betaalt de btw via de prijs.
8 | Een spel kost 40 euro zonder btw. | De btw is 21 procent ; 21 procent van 40 is 8,40 euro ; *In de winkel betaal je 31,60 euro ; De winkel geeft de btw door | 48,40 euro/48,40/€ 48,40 | De btw komt erbij: 40 plus 8,40 is 48,40 euro.
9 | Over de staatsschuld. | *Door een tekort wordt de staatsschuld kleiner ; Het land geeft dan meer uit dan er binnenkomt ; Het land leent om dat te betalen ; Over de schuld betaalt het land rente | groter/hoger | Elk tekort maakt de staatsschuld groter.
`);
volgordes('zekerheid',`
7 | Iemand verliest zijn baan. Zet het op volgorde. | De fabriek sluit > De werknemer wordt ontslagen > Hij krijgt een uitkering > Hij vindt een nieuwe baan > De uitkering stopt | De uitkering is een tijdelijke hulp.
8 | Je vraagt een toeslag aan. Zet het op volgorde. | Je schat je inkomen voor dit jaar > Je vraagt de toeslag aan > Je krijgt elke maand een voorschot > Achteraf wordt je echte inkomen bekeken | Was je inkomen hoger, dan moet je geld terugbetalen.
9 | De overheid verdeelt inkomen opnieuw. Zet het op volgorde. | Mensen verdienen loon, winst of rente > De overheid haalt daar belasting van op > Van dat geld betaalt ze uitkeringen > De ontvangers geven hun uitkering uit | Zo verdeelt de overheid inkomens opnieuw.
`);
tikken('zekerheid',`
7 | Tik drie soorten geld van de overheid aan. | *AOW ; loon van een winkel ; *kinderbijslag ; rente van de bank ; *huurtoeslag ; winst | Deze bedragen komen van de overheid.
7 | Tik drie situaties aan waarin je inkomen kan wegvallen. | *langdurige ziekte ; een feestje ; *ontslag ; een nieuwe fiets ; *je bedrijf gaat failliet ; een verjaardag | Daarom is er sociale zekerheid.
8 | Tik twee volksverzekeringen aan. | *AOW ; WW ; *Wlz (langdurige zorg) ; reisverzekering ; autoverzekering | Volksverzekeringen gelden voor iedereen die hier woont.
8 | Tik twee voorwaarden voor de WW aan. | *je hebt gewerkt ; je bent boven de AOW-leeftijd ; *je zoekt nieuw werk ; je nam zomaar ontslag ; je hebt een hoog cijfer | De WW is een verzekering voor werknemers.
9 | Tik twee nivellerende maatregelen aan. | *hogere zorgtoeslag voor lage inkomens ; lager toptarief ; *hoger tarief voor hoge inkomens ; lagere bijstand ; hogere btw op eten | Deze maatregelen maken inkomensverschillen kleiner.
9 | Tik twee gevolgen van vergrijzing aan. | *hogere zorgkosten ; minder ouderen ; *hogere AOW-uitgaven ; meer basisscholen ; minder pensioenen | Het aandeel ouderen in de bevolking groeit.
`);
saboteurs('zekerheid',`
7 | Over het inkomen van een gezin. | Het loon is 1800 euro ; De huurtoeslag is 250 euro ; *Het totale inkomen is 1550 euro ; Een toeslag is ook inkomen | 2050 euro/2050/€ 2050 | 1800 plus 250 is 2050 euro.
8 | Over de WW. | *Je krijgt de WW je hele leven ; De WW is er voor werknemers ; Je krijgt de uitkering als je werkloos wordt ; Je moet nieuw werk zoeken | ~tijdelijk/niet | De WW is tijdelijk.
9 | Over de Lorenzcurve. | De curve laat de verdeling van inkomen zien ; *Hoe verder van de diagonaal, hoe gelijker de verdeling ; Op de diagonaal verdient iedereen evenveel ; Belasting kan de curve veranderen | ongelijker/schever | Een curve ver van de diagonaal betekent een ongelijke verdeling.
`);
volgordes('handel',`
7 | De weg van een banaan. Zet het op volgorde. | De bananen worden geoogst in Ecuador > Een schip brengt ze naar Rotterdam > Een groothandel verkoopt ze door > Jij koopt ze in de supermarkt | De banaan is voor Nederland een importproduct.
8 | Een land voert een invoerrecht in op fietsen. Zet het op volgorde. | Het land voert een heffing in > Buitenlandse fietsen worden duurder > Mensen kopen vaker een fiets uit eigen land > Eigen fabrieken verkopen meer | Consumenten betalen wel een hogere prijs.
9 | De euro wordt duurder. Zet het op volgorde. | De koers van de euro stijgt > Nederlandse producten worden duurder in de VS > Amerikanen kopen minder bij ons > De export daalt | Import uit de VS wordt juist goedkoper.
`);
tikken('handel',`
7 | Tik drie producten aan die Nederland vooral moet importeren. | *bananen ; melk ; *koffiebonen ; tulpen ; *cacao ; aardappels | Deze planten groeien hier niet buiten.
7 | Tik drie landen met de euro aan. | *Duitsland ; Zweden ; *Spanje ; Zwitserland ; *Italië ; Denemarken | Zweden, Denemarken en Zwitserland hebben een eigen munt.
8 | Tik drie landen aan die lid zijn van de EU. | *België ; Noorwegen ; *Frankrijk ; Verenigd Koninkrijk ; *Polen ; Turkije | Het Verenigd Koninkrijk is in 2020 uit de EU gestapt.
8 | Tik twee voordelen van globalisering aan. | *meer keus ; meer vervuiling door vervoer ; *lagere prijzen ; verlies van werk in fabrieken ; meer afhankelijkheid | De andere drie zijn juist nadelen.
9 | Tik drie middelen van protectionisme aan. | *invoerrecht ; vrijhandelsverdrag ; *quotum ; open grenzen ; *subsidie voor eigen bedrijven ; dezelfde munt | Ze beschermen eigen bedrijven tegen concurrentie.
9 | Tik twee gevolgen van een goedkopere euro aan. | *export naar de VS wordt makkelijker ; reizen naar de VS wordt goedkoper ; *import uit de VS wordt duurder ; export stopt helemaal ; import wordt verboden | Voor een euro krijg je dan minder dollars.
`);
saboteurs('handel',`
7 | Over handel. | Een Nederlandse boer verkoopt tulpen aan Japan ; *Dat is voor Nederland import ; Japan betaalt Nederland ; De tulpen gaan met het vliegtuig | export | Verkopen aan het buitenland is export.
8 | Een jas uit de VS kost 90 dollar. | 1 euro is 1,20 dollar ; Je rekent dollars om naar euro's ; *De jas kost 108 euro ; Daar kunnen nog invoerkosten bij komen | 75 euro/75/€ 75 | 90 gedeeld door 1,20 is 75 euro.
9 | Over invoerrechten. | Een land zet een heffing op buitenlands staal ; *Autofabrieken in dat land gaan minder betalen ; Buitenlands staal wordt duurder ; Eigen staalfabrieken hebben voordeel | meer | Autofabrieken gebruiken staal. Zij betalen dus meer.
`);
volgordes('welvaart',`
7 | Wat is het beste voor het milieu? Zet het op volgorde, het beste eerst. | niet kopen als het niet nodig is > een kapot product repareren > materialen recyclen > afval verbranden | Hoe hoger op deze ladder, hoe minder grondstoffen je verspilt.
8 | De economie groeit. Zet het op volgorde. | Mensen kopen meer > Bedrijven maken meer > Bedrijven nemen personeel aan > Meer mensen krijgen loon | Dat extra loon kan weer tot meer kopen leiden.
9 | Een heffing op CO2. Zet de bedoelde gevolgen op volgorde. | Uitstoot krijgt een prijs > Vervuilend produceren wordt duurder > Bedrijven zoeken schonere techniek > De uitstoot daalt | Zo komt het externe effect in de prijs.
`);
tikken('welvaart',`
7 | Tik drie duurzame keuzes aan. | *repareren ; weggooien ; *tweedehands kopen ; elke week iets nieuws ; *spullen lenen ; licht aan laten | Zo gebruik je minder grondstoffen.
7 | Tik twee dingen aan die vooral bij welzijn horen. | *vriendschap ; spaarrekening ; *gezondheid ; loonstrook ; kassabon | Welzijn gaat over hoe goed je je voelt.
8 | Tik twee negatieve externe effecten aan. | *lawaai van een vliegveld ; kosten van personeel ; *vuile lucht door een fabriek ; huur van een winkel ; prijs van een product | Anderen hebben er last van, maar het zit niet in de prijs.
8 | Tik drie dingen aan die meetellen in het bbp. | *omzet van een kapper ; zelf je kamer opruimen ; *bouw van een huis ; oppassen op je broertje zonder loon ; *productie van kaas ; wandelen in het bos | Werk waar niemand voor betaalt, zit niet in het bbp.
9 | Tik drie onderdelen van brede welvaart aan. | *gezondheid ; *veiligheid ; merk van je telefoon ; *natuur ; aantal reclames | Brede welvaart is meer dan geld alleen.
9 | Tik twee kenmerken van laagconjunctuur aan. | *hogere werkloosheid ; veel vacatures ; *minder bestedingen ; snelle groei ; fabrieken op volle toeren | Bij laagconjunctuur gaat het minder goed met de economie.
`);
saboteurs('welvaart',`
7 | Over goedkope kleding. | Een shirt kost maar 3 euro ; De makers krijgen vaak weinig loon ; Voor katoen is veel water nodig ; *Goedkope kleding is dus altijd duurzaam | ~niet/zelden/vaak niet | Een lage prijs betekent vaak dat mens of milieu meebetaalt.
8 | Het bbp van een land. | Het bbp was 500 miljard euro ; Nu is het 510 miljard euro ; *De groei is 10 procent ; Er is dus economische groei | 2 procent/2/2%/twee procent | 10 gedeeld door 500 is 2 procent.
9 | Over het bbp per hoofd. | *Het bbp per hoofd laat zien hoe het inkomen verdeeld is ; Je deelt het bbp door het aantal inwoners ; Zo kun je landen vergelijken ; Natuur zit niet in dit cijfer | ~niet/geen | Een gemiddelde laat de verdeling niet zien.
`);

// ===== Rekenopgaven: elke keer nieuwe getallen =====
// Leerdoel-id's: <thema>.<niveau> met een eigen letter. b en w zijn van de begrippen (b0-themas.js).
// Elke foute keuze komt uit een echte denkfout en krijgt daar een eigen uitleg bij. Alle uitkomsten zijn hele getallen.
// kern: twee opgaven uit hetzelfde leerdoel met hetzelfde antwoord komen niet samen in een ronde of toets
const gen_ = (id,n,naam,uitleg,def) => { const t=TH[id.split('.')[0]], maak=def.gen; def.gen=r=>{ const v=maak(r); v.kern=`antwoord ${id} ${v.goed}`; return v }; return L(Object.assign({id,niv:n,dom:t.dom,sub:t.id,tv:t.nr,naam,uitleg},def)) };
// foute getallen: uniek en niet gelijk aan het goede. Keuring 16 (24-12): de plek van het goede antwoord (op volgorde van klein naar groot)
// mag niets verraden. Daarom kiest dit eerst hoeveel foute getallen er onder het goede komen, en pas dan welke. Denkfouten gaan voor;
// is er aan die kant geen denkfout meer, dan komt er een getal uit de buurt bij. tools/generatorrangtest.js bewaakt de spreiding.
// de grootste stap (1, 5, 10, 50, 100 ...) die precies in het getal past en er minstens twee keer in gaat
const rondheid = g => { let s=1; for(const x of [5,10,50,100,500,1000,5000,10000,50000]) if(g%x===0&&g/x>=2) s=x; return s };
function foutGetallen(r,goed,lijst,tag,min=0,buur,max=Infinity){ const mag=x=>Number.isFinite(x)&&x>=min&&x<=max&&x!==goed;
  const denk=[]; for(const [x,fb,t] of lijst) if(mag(x)&&!denk.some(d=>d[0]===x)) denk.push([x,fb,t||tag]);
  // Keuring 16 (24-12, E02): een buurgetal is net zo rond als het goede antwoord (228.000 krijgt 227.000 naast zich, niet 228.100).
  // Anders wint wie het rondste getal kiest. tools/generatorrangtest.js bewaakt ook dit.
  const stap=rondheid(goed), ruimte=Math.floor((goed-min)/stap), boven=max===Infinity?3:Math.floor((max-goed)/stap);
  const kan=[0,1,2,3].filter(k=>(k<=ruimte||k<=denk.filter(d=>d[0]<goed).length)&&3-k<=Math.max(boven,denk.filter(d=>d[0]>goed).length));
  const echt=k=>Math.min(k,denk.filter(d=>d[0]<goed).length)+Math.min(3-k,denk.filter(d=>d[0]>goed).length);   // zoveel keuzes zijn dan een echte denkfout
  const best=kan.filter(k=>echt(k)>0);
  const k=r.pick(best.length>2?best:kan);
  const kant=(n,laag)=>{ const uit=r.shuffle(denk.filter(d=>laag?d[0]<goed:d[0]>goed)).slice(0,n); for(let i=1;uit.length<n&&i<50;i++){ const x=goed+(laag?-i:i)*stap;
    if(mag(x)&&!uit.some(u=>u[0]===x)) uit.push(denk.find(d=>d[0]===x)||[x,buur?buur(x-goed):`Dit is ${Math.abs(x-goed)} te ${x>goed?'veel':'weinig'}. Loop elke stap nog eens na.`,tag]) } return uit };
  return kant(k,true).concat(kant(3-k,false)) }
const getalLd = maak => ({ gen:maak, vraag:v=>v.vraag, fig:v=>v.fig||'', antw:v=>String(v.goed), alt:v=>(v.een||[]).flatMap(e=>[v.goed+' '+e,v.goed+e]),
  opties:v=>[[String(v.goed),true]].concat(v.fout.map(f=>[String(f[0]),false,f[1],f[2]])), fouten:v=>v.fout.map(f=>[String(f[0]),f[1],f[2]]), goedUitleg:v=>v.uitleg });
const heel = (r,a,b) => a+Math.floor(r.f()*(b-a+1));
// som(id, niveau, naam, hint, maker): de maker geeft {vraag, goed, fout:[[getal, uitleg]], uitleg, min}
const reken = (id,naam,hint,maak,een=['euro']) => gen_(id,+id.match(/\.(\d+)/)[1],naam,hint,getalLd(r=>{ const o=maak(r);
  return {vraag:o.vraag,goed:o.goed,een:o.een||een,fout:foutGetallen(r,o.goed,o.fout,'reken',o.min||0,undefined,o.max),uitleg:o.uitleg} }));
const e_ = x => nl(x)+' euro';
const tabelHtml = (kop,rijen) => `<div class="tabelwrap"><table class="kdtabel datatabel"><thead><tr>${kop.map(k=>`<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${rijen.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// ---------- kiezen en kopen ----------
reken('keuzes.8ra','Rekenen: alternatieve kosten','Tel wat je betaalt op bij wat je misloopt.',r=>{ const n=r.naam(), loon=heel(r,8,12), uren=heel(r,3,6), prijs=heel(r,9,25), mis=loon*uren;
  return {vraag:`${n} kan zaterdag ${uren} uur werken voor ${e_(loon)} per uur. ${n} gaat toch naar een concert van ${e_(prijs)}. Hoeveel euro kost die keuze in totaal?`,goed:mis+prijs,
    fout:[[mis,'Je vergeet het kaartje dat betaald moet worden.'],[prijs,'Je vergeet het loon dat je misloopt.'],[Math.abs(mis-prijs),'Je hebt afgetrokken. Beide bedragen horen bij de kosten.'],[loon+prijs,'Je rekende maar één uur loon.']],
    uitleg:`Gemist loon: ${uren} keer ${loon} is ${mis} euro. Plus ${prijs} euro is ${mis+prijs} euro.`} });
reken('kopen.7rp','Rekenen: prijs per kilo','Reken eerst uit hoe vaak het pak in een kilo past.',r=>{ const g=r.pick([[250,4],[500,2],[200,5]]), p=heel(r,2,6), wat=r.pick(['noten','kaas','koffie','gedroogd fruit']);
  return {vraag:`Een pak ${wat} van ${g[0]} gram kost ${e_(p)}. Hoeveel euro is dat per kilo?`,goed:p*g[1],min:1,
    fout:[[p,'Dit is de prijs van één pak. Een kilo is 1000 gram.'],[p*g[1]*2,'Je nam twee keer te veel pakken.'],[p+g[1],'Je hebt opgeteld. Vermenigvuldig de prijs met het aantal pakken.'],[p*10,`Er gaan geen 10 pakken in een kilo, maar ${g[1]}.`]],
    uitleg:`In 1000 gram passen ${g[1]} pakken van ${g[0]} gram. ${g[1]} keer ${p} is ${p*g[1]} euro.`} });
reken('kopen.8rk','Rekenen: korting','Bereken eerst het kortingsbedrag. Trek dat van de oude prijs af.',r=>{ const pc=r.pick([10,20,25,30,40]), p=20*heel(r,2,9), k=p*pc/100, wat=r.pick(['trui','rugzak','jas','koptelefoon']);
  return {vraag:`Een ${wat} van ${e_(p)} is ${pc} procent goedkoper. Hoeveel euro betaal je nu?`,goed:p-k,
    fout:[[k,'Dit is de korting. Trek die nog van de prijs af.'],[p+k,'De korting gaat eraf, niet erbij.'],[p-pc,`Je trok ${pc} euro af. Het gaat om ${pc} procent.`]],
    uitleg:`${pc} procent van ${p} is ${k} euro. ${p} min ${k} is ${p-k} euro.`} });
// ---------- geld en bank ----------
reken('rondkomen.7rg','Rekenen: een begroting','Tel eerst alle inkomsten op. Tel dan alle uitgaven op. Trek die van elkaar af.',r=>{ const n=r.naam(), z=5*heel(r,6,9), l=5*heel(r,9,16), a=heel(r,8,18), s=heel(r,15,30), o=heel(r,10,25), uit=a+s+o, over=z+l-uit;
  return {vraag:`De begroting van ${n} voor een maand.${tabelHtml(['Post','Bedrag'],[['Zakgeld',e_(z)],['Loon bijbaan',e_(l)],['Abonnement',e_(a)],['Sport',e_(s)],['Snacks en uitgaan',e_(o)]])}Hoeveel euro houdt ${n} over?`,goed:over,
    fout:[[z+l,'Dit zijn alleen de inkomsten.'],[uit,'Dit zijn alleen de uitgaven.'],[l-uit,'Je vergeet het zakgeld.'],[over+a,'Je vergeet het abonnement.'],[over+o,'Je vergeet snacks en uitgaan.']],
    uitleg:`Inkomsten: ${z+l} euro. Uitgaven: ${uit} euro. Verschil: ${over} euro.`} });
reken('rondkomen.8rr','Rekenen: verzekering','Trek het eigen risico van de schade af.',r=>{ const n=r.naam(), er=25*heel(r,2,8), sch=er+25*heel(r,3,20), pr=r.pick([25,50]);
  return {vraag:`${n} heeft ${e_(sch)} schade. De premie is ${e_(pr)} per maand en het eigen risico is ${e_(er)}. Hoeveel euro betaalt de verzekeraar?`,goed:sch-er,
    fout:[[sch,'Je vergeet het eigen risico.'],[er,'Dit is het deel dat de klant zelf betaalt.'],[sch+er,'Het eigen risico gaat eraf, niet erbij.'],[sch-er-pr,'De premie telt hier niet mee. Die betaal je altijd.']],
    uitleg:`${sch} min ${er} is ${sch-er} euro. De premie verandert daar niets aan.`} });
reken('rondkomen.9rv','Rekenen: vermogen','Tel alle bezittingen op. Trek alle schulden eraf.',r=>{ const h=10000*heel(r,24,45), hy=10000*heel(r,10,20), sp=1000*heel(r,5,20), st=1000*heel(r,2,9), v=h+sp-hy-st;
  return {vraag:`Een gezin heeft dit.${tabelHtml(['Post','Bedrag'],[['Huis',e_(h)],['Spaargeld',e_(sp)],['Hypotheek',e_(hy)],['Studieschuld',e_(st)]])}Hoeveel euro is het vermogen?`,goed:v,
    fout:[[h+sp,'Dit zijn alleen de bezittingen. Haal de schulden eraf.'],[v+st,'Je vergeet de studieschuld.'],[v-sp,'Je vergeet het spaargeld.'],[hy+st,'Dit zijn alleen de schulden.']],
    uitleg:`Bezittingen: ${nl(h+sp)} euro. Schulden: ${nl(hy+st)} euro. Vermogen: ${nl(v)} euro.`} });
reken('bank.7rl','Rekenen: rente','Bereken eerst 1 procent. Vermenigvuldig dat met de rente.',r=>{ const b=100*heel(r,2,15), pc=heel(r,2,9), t=b*pc/100, sp=r.ja();
  return {vraag:sp?`Je zet ${e_(b)} op een spaarrekening. De rente is ${pc} procent per jaar. Hoeveel euro rente krijg je na een jaar?`:`Je leent ${e_(b)} voor een jaar. De rente is ${pc} procent. Hoeveel euro betaal je na een jaar in totaal terug?`,goed:sp?t:b+t,
    fout:sp?[[b+t,'Dit is je spaargeld met de rente erbij. Alleen de rente is gevraagd.'],[t*10,'Je hebt gedeeld door 10. Procent is per 100.'],[pc,'Dit is het percentage, niet het bedrag.'],[b/100,'Dit is 1 procent.']]
      :[[t,'Dit is alleen de rente. Je betaalt ook de lening terug.'],[b,'Je vergeet de rente.'],[b+pc,`Je telde ${pc} euro op. Het gaat om ${pc} procent.`],[b-t,'De rente komt erbij. Die gaat er niet af.']],
    uitleg:`1 procent van ${nl(b)} is ${b/100} euro. ${pc} keer ${b/100} is ${t} euro.${sp?'':` Samen met de lening is dat ${nl(b+t)} euro.`}`} });
reken('bank.8rk','Rekenen: kopen op afbetaling','Reken alle termijnen samen uit. Trek de gewone prijs eraf.',r=>{ const m=r.pick([12,24]), t=heel(r,12,40), extra=heel(r,20,60), p=m*t-extra, wat=r.pick(['telefoon','laptop','spelcomputer','fiets']);
  return {vraag:`Een ${wat} kost ${e_(p)}. Op afbetaling betaal je ${m} maanden lang ${e_(t)}. Hoeveel euro betaal je dan extra?`,goed:extra,
    fout:[[m*t,'Dit is alles wat je op afbetaling betaalt. Trek de gewone prijs eraf.'],[t,'Dit is één termijn.'],[Math.abs(p-(m-1)*t),'Je rekende een maand te weinig.'],[extra+t,'Je rekende een maand te veel.']],
    uitleg:`${m} keer ${t} is ${nl(m*t)} euro. Min ${nl(p)} is ${extra} euro.`} });
reken('bank.9ri','Rekenen: rente op rente','Bereken eerst het bedrag na jaar 1. Neem dat bedrag voor jaar 2.',r=>{ const [pc,b]=r.ja()?[10,100*heel(r,3,20)]:[5,400*heel(r,2,9)], e1=b+b*pc/100, e2=e1+e1*pc/100;
  return {vraag:`Je zet ${e_(b)} op een rekening. De rente is ${pc} procent per jaar. De rente blijft op de rekening staan. Hoeveel euro heb je na 2 jaar?`,goed:e2,
    fout:[[b+2*b*pc/100,'In jaar 2 krijg je ook rente over de rente van jaar 1.'],[e1,'Dit is het bedrag na 1 jaar.'],[e2-b,'Dit is alleen de rente. Het gaat om het hele bedrag.'],[b+2*pc,'Je telde euro’s op in plaats van procenten.']],
    uitleg:`Na jaar 1: ${nl(e1)} euro. ${pc} procent daarvan is ${nl(e1*pc/100)} euro. Na jaar 2: ${nl(e2)} euro.`} });
// ---------- markt en prijs ----------
const marktTabel = r => { const s=heel(r,2,4), p0=heel(r,1,3), k=heel(r,1,3), a=10*heel(r,1,2), b=10*heel(r,1,3), q=10*heel(r,8,12); // evenwicht op rij k
  const rij=[0,1,2,3,4].map(i=>({p:p0+i*s,v:q-(i-k)*b,a:q+(i-k)*a})); return {rij,k,q} };
const mTab = (rij,wat) => tabelHtml(['Prijs','Vraag','Aanbod'],rij.map(x=>[e_(x.p),x.v,x.a]));
reken('markt.8re','Rekenen: de evenwichtsprijs','Zoek de rij waar de vraag en het aanbod gelijk zijn.',r=>{ const {rij,k,q}=marktTabel(r), wat=r.pick(['broodjes','smoothies','petten','posters']);
  return {vraag:`De markt voor ${wat} op een festival.${mTab(rij)}Hoeveel euro is de evenwichtsprijs?`,goed:rij[k].p,min:1,
    fout:rij.filter((_,i)=>i!==k).map(x=>[x.p,x.v>x.a?`Bij deze prijs is de vraag groter dan het aanbod.`:`Bij deze prijs is het aanbod groter dan de vraag.`]),
    uitleg:`Bij ${e_(rij[k].p)} zijn vraag en aanbod allebei ${q}.`} });
reken('markt.8rt','Rekenen: tekort of overschot','Lees de vraag en het aanbod bij die prijs af. Bereken het verschil.',r=>{ const {rij,k}=marktTabel(r), i=r.pick([0,1,2,3,4].filter(x=>x!==k)), x=rij[i], d=Math.abs(x.v-x.a), over=x.a>x.v;
  return {vraag:`De markt voor kaartjes.${mTab(rij)}De prijs is ${e_(x.p)}. Hoe groot is het ${over?'aanbodoverschot':'vraagoverschot'}?`,goed:d,
    fout:[[x.v,'Dit is alleen de gevraagde hoeveelheid.'],[x.a,'Dit is alleen de aangeboden hoeveelheid.'],[x.v+x.a,'Je hebt opgeteld. Bereken het verschil.'],[Math.abs(rij[k].v-x.v),'Je vergeleek met het evenwicht. Vergelijk vraag en aanbod in dezelfde rij.']],
    uitleg:`Bij ${e_(x.p)} is de vraag ${x.v} en het aanbod ${x.a}. Het verschil is ${d}.`} },['stuks','kaartjes']);
reken('markt.9ro','Rekenen: prijs en omzet','Bereken de omzet voor en na de prijsverhoging. Omzet is prijs keer aantal.',r=>{ const p=heel(r,3,8), q=10*heel(r,30,50), dp=heel(r,1,2), dq=10*heel(r,1,3), o1=p*q, o2=(p+dp)*(q-dq), d=o2-o1;
  return {vraag:`Een kiosk verkoopt ${q} tijdschriften voor ${e_(p)}. Na een prijsverhoging van ${e_(dp)} zijn het er ${q-dq}. Hoeveel euro stijgt de omzet?`,goed:d,
    fout:[[o2,'Dit is de nieuwe omzet. De stijging is gevraagd.'],[dp*q,'Je vergeet dat er minder tijdschriften worden verkocht.'],[dp*(q-dq),'Je vergeet de omzet van de klanten die wegblijven.'],[dp*dq,'Bereken eerst de oude en de nieuwe omzet.']],
    uitleg:`Oude omzet: ${nl(o1)} euro. Nieuwe omzet: ${nl(o2)} euro. Verschil: ${nl(d)} euro.`} });
reken('markt.9rc','Rekenen: consumentensurplus','Trek voor elke koper de prijs af van wat die wil betalen. Wie niet koopt, telt niet mee.',r=>{ const p=heel(r,10,20), w=[p+heel(r,8,14),p+heel(r,2,7),p-heel(r,1,5)], [a,b]=r.naam2(), c=NAMEN.find(x=>x!==a&&x!==b), g=w[0]+w[1]-2*p;
  return {vraag:`Een pet kost ${e_(p)}. Dit willen drie mensen hooguit betalen.${tabelHtml(['Koper','Wil hooguit betalen'],[[a,e_(w[0])],[b,e_(w[1])],[c,e_(w[2])]])}Hoeveel euro is het consumentensurplus samen?`,goed:g,
    fout:[[w[0]+w[1]+w[2]-3*p,`${c} koopt niet en telt dus niet mee.`],[w[0]+w[1],'Trek voor elke koper nog de prijs af.'],[w[0]-p,'Er zijn twee kopers met voordeel.'],[w[0]+w[1]-p,'Je trok de prijs maar één keer af.']],
    uitleg:`${a} heeft ${w[0]-p} euro voordeel en ${b} ${w[1]-p} euro. ${c} koopt niet. Samen ${g} euro.`} });
reken('marktvormen.8rm','Rekenen: marktaandeel','Deel de afzet van het bedrijf door de totale afzet. Maak er procenten van.',r=>{ const tot=r.pick([200,400,500]), pc=5*heel(r,3,9), eigen=tot*pc/100, x=tot*5*heel(r,3,6)/100, y=tot-eigen-x;
  return {vraag:`Drie winkels verkopen fietsen in een stad.${tabelHtml(['Winkel','Fietsen'],[['A',eigen],['B',x],['C',y]])}Hoeveel procent is het marktaandeel van winkel A?`,goed:pc,max:100,
    fout:[[100-pc,'Dit is het aandeel van winkel B en C samen.'],[Math.round(x*100/tot),'Dit is het aandeel van winkel B.'],[Math.round(y*100/tot),'Dit is het aandeel van winkel C.'],[Math.round(eigen*100/(x+y)),'Je deelde door B en C. Tel winkel A ook mee in het totaal.']],
    uitleg:`Samen zijn het ${tot} fietsen. ${eigen} gedeeld door ${tot} is ${pc} procent.`} },['procent','%']);
// ---------- werk en bedrijf ----------
reken('werk.7ru','Rekenen: loon','Vermenigvuldig de uren met het uurloon. Doe dat voor alle weken.',r=>{ const n=r.naam(), u=heel(r,4,9), l=heel(r,6,12), w=heel(r,2,4);
  return {vraag:`${n} werkt ${u} uur per week voor ${e_(l)} per uur. Hoeveel euro verdient ${n} in ${w} weken?`,goed:u*l*w,
    fout:[[u*l,'Dit is het loon van één week.'],[u*w,'Dit zijn de gewerkte uren.'],[(u+w)*l,'Je telde uren en weken op. Vermenigvuldig ze.'],[l*w,'Je rekende maar één uur per week.']],
    uitleg:`${u} keer ${l} is ${u*l} euro per week. Keer ${w} is ${u*l*w} euro.`} });
reken('werk.8rn','Rekenen: van bruto naar netto','Bereken de inhouding in euro. Trek die van het brutoloon af.',r=>{ const b=100*heel(r,18,38), pc=r.pick([20,25,30]), i=b*pc/100;
  return {vraag:`Het brutoloon is ${e_(b)}. Er gaat ${pc} procent aan belasting en premies af. Hoeveel euro is het nettoloon?`,goed:b-i,
    fout:[[i,'Dit is wat er wordt ingehouden.'],[b+i,'Belasting en premies gaan eraf, niet erbij.'],[b,'Dit is het brutoloon.'],[b-pc,`Je trok ${pc} euro af. Het gaat om ${pc} procent.`]],
    uitleg:`${pc} procent van ${nl(b)} is ${nl(i)} euro. Netto blijft ${nl(b-i)} euro over.`} });
reken('werk.9rp','Rekenen: werkloosheid','De beroepsbevolking is iedereen met werk plus de werklozen. Deel de werklozen daardoor.',r=>{ const bb=100*heel(r,3,12), pc=heel(r,3,12), wl=bb*pc/100, rest=100*heel(r,1,4);
  return {vraag:`Een dorp in cijfers.${tabelHtml(['Groep','Mensen'],[['Werkenden',nl(bb-wl)],['Werklozen',wl],['Niet op zoek naar werk',rest]])}Hoeveel procent is de werkloosheid?`,goed:pc,max:100,min:1,
    fout:[[wl,'Dit is het aantal werklozen, niet het percentage.'],[Math.round(wl*100/(bb+rest)),'Mensen die geen werk zoeken, horen niet bij de beroepsbevolking.'],[100-pc,'Dit is het deel dat wel werk heeft.'],[Math.round(wl*100/rest),'Deel door de beroepsbevolking, niet door de groep zonder zoekactie.']],
    uitleg:`Beroepsbevolking: ${nl(bb-wl)} plus ${wl} is ${nl(bb)}. ${wl} gedeeld door ${nl(bb)} is ${pc} procent.`} },['procent','%']);
reken('bedrijf.7rw','Rekenen: omzet en winst','Bereken eerst de omzet: prijs keer aantal. Trek dan alle kosten eraf.',r=>{ const n=r.naam(), a=5*heel(r,5,16), p=heel(r,3,8), ink=heel(r,1,p-1), h=5*heel(r,1,4), w=a*(p-ink)-h;
  if(w<=0) return {vraag:`${n} verkoopt ${a} wafels voor ${e_(p)}. De kosten zijn samen ${e_(a)}. Hoeveel euro is de winst?`,goed:a*p-a,fout:[[a*p,'Dit is de omzet.'],[a*p+a,'De kosten gaan eraf, niet erbij.'],[a,'Dit zijn de kosten.']],uitleg:`Omzet: ${a} keer ${p} is ${a*p} euro. Min ${a} is ${a*p-a} euro.`};
  return {vraag:`${n} verkoopt ${a} wafels voor ${e_(p)} per stuk. De ingrediënten kosten ${e_(ink)} per wafel. De kraam kost ${e_(h)}. Hoeveel euro is de winst?`,goed:w,
    fout:[[a*p,'Dit is de omzet. De kosten moeten er nog af.'],[w+h,'Je vergeet de huur van de kraam.'],[a*p-h,'Je vergeet de ingrediënten.'],[a*p-ink-h,'Je rekende de ingrediënten van maar één wafel.']],
    uitleg:`Omzet: ${a*p} euro. Kosten: ${a*ink} plus ${h} is ${a*ink+h} euro. Winst: ${w} euro.`} });
reken('bedrijf.8rk','Rekenen: vaste en variabele kosten','Vermenigvuldig de variabele kosten per stuk met het aantal. Tel de vaste kosten erbij.',r=>{ const v=100*heel(r,8,30), k=heel(r,2,9), a=100*heel(r,1,6);
  return {vraag:`Een pizzeria heeft ${e_(v)} vaste kosten per maand. Een pizza kost ${e_(k)} aan ingrediënten. Hoeveel euro zijn de totale kosten bij ${a} pizza's?`,goed:v+k*a,
    fout:[[k*a,'Je vergeet de vaste kosten.'],[v,'Je vergeet de ingrediënten.'],[v+k,'Je rekende de ingrediënten van maar één pizza.'],[v+a,'Vermenigvuldig het aantal pizza’s eerst met de kosten per stuk.']],
    uitleg:`${a} keer ${k} is ${nl(k*a)} euro. Plus ${nl(v)} is ${nl(v+k*a)} euro.`} });
reken('bedrijf.9re','Rekenen: het break-evenpunt','Bereken wat er per stuk overblijft. Deel de vaste kosten daardoor.',r=>{ const vk=heel(r,2,9), m=heel(r,2,6), a=10*heel(r,8,40), V=m*a;
  return {vraag:`Een bedrijf heeft ${e_(V)} vaste kosten. Een product kost ${e_(vk)} om te maken en levert ${e_(vk+m)} op. Bij hoeveel producten speelt het bedrijf quitte?`,goed:a,
    fout:[[Math.round(V/(vk+m)),'Je deelde door de prijs. Trek eerst de variabele kosten per stuk eraf.'],[Math.round(V/vk),'Je deelde door de variabele kosten per stuk.'],[V,'Dit zijn de vaste kosten.'],[Math.round(V/(2*vk+m)),'Trek de variabele kosten van de prijs af. Tel ze niet op.']],
    uitleg:`Per product blijft ${vk+m} min ${vk} is ${m} euro over. ${nl(V)} gedeeld door ${m} is ${a} producten.`} },['producten','stuks']);
// ---------- de overheid ----------
reken('belasting.8rt','Rekenen: btw','Bereken eerst het btw-bedrag. Tel dat bij de prijs op.',r=>{ const [pc,p,wat]=r.ja()?[21,100*heel(r,1,9),r.pick(['telefoon','fiets','kast'])]:[9,100*heel(r,1,5),r.pick(['partij boeken','bestelling groente'])], t=p*pc/100;
  return {vraag:`Een ${wat} kost zonder btw ${e_(p)}. De btw is ${pc} procent. Hoeveel euro is de prijs met btw?`,goed:p+t,
    fout:[[t,'Dit is alleen de btw. Tel de prijs er nog bij.'],[p-t,'De btw komt erbij. Die gaat er niet af.'],[p+pc,`Je telde ${pc} euro op. Het gaat om ${pc} procent.`],[p+(pc===21?p*.09:p*.21),`Je gebruikte het andere tarief. Hier geldt ${pc} procent.`]],
    uitleg:`${pc} procent van ${p} is ${t} euro. ${p} plus ${t} is ${nl(p+t)} euro.`} });
reken('belasting.9rs','Rekenen: belastingschijven','Bereken elke schijf apart. Tel de bedragen daarna op.',r=>{ const g=10000*heel(r,2,4), i=g+10000*heel(r,1,3), t1=r.pick([20,30]), t2=r.pick([40,50]), b1=g*t1/100, b2=(i-g)*t2/100;
  return {vraag:`In een verzonnen land betaal je tot ${e_(g)} ${t1} procent belasting. Over het deel daarboven betaal je ${t2} procent. Je verdient ${e_(i)}. Hoeveel euro belasting betaal je?`,goed:b1+b2,
    fout:[[i*t2/100,'Je rekende het hoge tarief over alles. Dat geldt alleen boven de grens.'],[i*t1/100,'Je rekende het lage tarief over alles.'],[b2,'Je vergeet de eerste schijf.'],[b1,'Je vergeet de tweede schijf.']],
    uitleg:`Schijf 1: ${nl(b1)} euro. Schijf 2: ${t2} procent van ${nl(i-g)} is ${nl(b2)} euro. Samen ${nl(b1+b2)} euro.`} });
reken('zekerheid.9ra','Rekenen: loont meer werken?','Trek van het extra loon alles af wat je verliest of betaalt.',r=>{ const n=r.naam(), x=10*heel(r,24,40), b=10*heel(r,5,9), t=10*heel(r,6,11), o=x-b-t;
  return {vraag:`${n} gaat een dag meer werken en verdient ${e_(x)} extra per maand. Daardoor betaalt ${n} ${e_(b)} meer belasting en krijgt ${e_(t)} minder toeslag. Hoeveel euro houdt ${n} over?`,goed:o,
    fout:[[x-b,'Je vergeet de lagere toeslag.'],[x-t,'Je vergeet de extra belasting.'],[b+t,'Dit is het bedrag dat er juist af gaat.'],[x-b+t,'De toeslag wordt lager. Die gaat er dus af.']],
    uitleg:`${x} min ${b} min ${t} is ${o} euro.`} });
// ---------- Nederland en de wereld ----------
reken('handel.8rk','Rekenen: wisselkoers','Van dollar naar euro deel je door de koers. Van euro naar dollar vermenigvuldig je.',r=>{ const k=r.pick([1.10,1.20,1.25]), e=20*heel(r,2,15), d=Math.round(e*k), naarEuro=r.ja();
  return {vraag:`1 euro is ${k.toFixed(2).replace('.',',')} dollar. ${naarEuro?`Een jas kost ${d} dollar. Hoeveel euro is dat?`:`Je wisselt ${e} euro. Hoeveel dollar krijg je?`}`,goed:naarEuro?e:d,een:[naarEuro?'euro':'dollar'],
    fout:naarEuro?[[Math.round(d*k),'Je hebt vermenigvuldigd. Deel door de koers.'],[d,'Je hebt nog niet omgerekend.'],[d-1,'Je trok ongeveer de koers af. Deel door de koers.']]:[[Math.round(e/k),'Je hebt gedeeld. Vermenigvuldig met de koers.'],[e,'Je hebt nog niet omgerekend.'],[e+1,'Je telde ongeveer de koers op. Vermenigvuldig met de koers.']],
    uitleg:naarEuro?`${d} gedeeld door ${k.toFixed(2).replace('.',',')} is ${e} euro.`:`${e} keer ${k.toFixed(2).replace('.',',')} is ${d} dollar.`} });
reken('welvaart.8rg','Rekenen: economische groei','Bereken eerst de stijging. Deel die door het oude bbp.',r=>{ const o=100*heel(r,2,9), pc=heel(r,2,8), n=o+o*pc/100;
  return {vraag:`Het bbp van een land was ${o} miljard euro. Een jaar later is het ${n} miljard euro. Hoeveel procent is de groei?`,goed:pc,min:1,max:100,
    fout:[[n-o,'Dit is de stijging in miljarden euro. Maak er nog procenten van.'],[pc*10,'Je maakte de uitkomst tien keer te groot.'],[(n-o)*2,'Deel de stijging door het oude bbp.']],
    uitleg:`De stijging is ${n-o} miljard. ${n-o} gedeeld door ${o} is ${pc} procent.`} },['procent','%']);
reken('welvaart.9rh','Rekenen: bbp per hoofd','Deel het bbp door het aantal inwoners. Een miljard is duizend miljoen.',r=>{ const inw=heel(r,2,30), ph=heel(r,5,50), bbp=inw*ph;
  return {vraag:`Een land heeft een bbp van ${nl(bbp)} miljard euro en ${inw} miljoen inwoners. Hoeveel euro is het bbp per hoofd?`,goed:ph*1000,
    fout:[[ph,'Je vergeet dat een miljard duizend miljoen is.'],[ph*100,'Je bent een nul vergeten.'],[ph*10000,'Je hebt een nul te veel.'],[bbp*1000,'Je vergeet te delen door het aantal inwoners.']],
    uitleg:`${nl(bbp)} miljard is ${nl(bbp*1000)} miljoen. Gedeeld door ${inw} miljoen is ${nl(ph*1000)} euro.`} });

// ===== Economie op Niveau · alle leerdoelen maken (na het inlezen van alle thema's en vragen) =====
THEMAS.forEach(themaLeerdoelen);

// ===== Didactiek: uitleg terug bij een fout, geheugenkaart als hulpmiddel, extra informatie voor de docent =====
// Bij rekenen zakt een leerling na een fout terug naar het model (strook, getallenlijn). Bij economie is dat de uitleg
// van het begrip of de vaste stappen (programma nalopen, bron checken): na een fout op trede 3 staat bij de volgende opgave
// van dat leerdoel de uitleg er meteen bij (expliciete instructie + direct toepassen). Alleen bij oefenen, niet in toetsen.
function modelSteun(it){
  try{
    if(!SES||SES.soort!=='oefen'||it.trede!==3||it.bron==='spiegel') return '';
    const x=ldS(it.ld); if(!(x.frij>=1)) return '';
    return `<div class="uitlegblok modelsteun"><span class="eyebrow">Vorige keer ging het mis · denk aan de regel</span><p>${LD[it.ld].uitleg}</p></div>`;
  }catch(e){ return '' }
}
// Leerdoelen waarbij snelheid ertoe doet (automatiseren). Bij economie geen: begrip en afwegen gaan hier vóór snelheid.
const AUTOMATISEREN = [];
function didactiekLabels(){ LDS.forEach(ld=>{ if(AUTOMATISEREN.includes(ld.id)||ld.auto) ld.auto=true }) }
// ----- geheugenkaart: de kern van elk thema in een paar regels (zoals de regelkaart bij Taal). Aan te zetten bij Account. -----
// Alleen bij oefenen; in toetsen niet. Gebruik wordt bij de opgave bewaard. Eén kaart per thema (sub = thema-id).
const REGELKAART = {
  keuzes:["Je middelen zijn beperkt. Kies dus wat voor jou het belangrijkst is.", "Alternatieve kosten = de opbrengst van de beste keuze die je opgeeft.", "Geld dat je al kwijt bent, telt niet mee bij een nieuwe keuze."],
  kopen:["Vergelijk de prijs per kilo, liter of stuk.", "Online gekocht? Meestal heb je 14 dagen bedenktijd.", "Gaat iets kapot? Ga naar de verkoper, niet naar de fabriek."],
  rondkomen:["Inkomsten min uitgaven = wat je overhoudt of tekortkomt.", "Vaste lasten komen steeds terug. Incidentele uitgaven doe je af en toe.", "De verzekeraar betaalt de schade min je eigen risico."],
  bank:["1 procent = het bedrag gedeeld door 100. Daarna keer het percentage.", "Sparen geeft rente. Lenen kost rente.", "Stijgen de prijzen harder dan je inkomen? Dan daalt je koopkracht."],
  markt:["Hogere prijs: kopers willen minder, verkopers willen meer.", "Evenwicht: vraag = aanbod.", "Verandert de prijs zelf? Dan schuif je langs de lijn. Verandert iets anders? Dan schuift de lijn."],
  marktvormen:["Eén aanbieder: monopolie. Een paar: oligopolie. Heel veel: mededinging of monopolistische concurrentie.", "Homogeen = overal gelijk. Heterogeen = verschillend in de ogen van de koper.", "Marktaandeel = eigen verkoop gedeeld door de totale verkoop."],
  werk:["Brutoloon min belasting en premies = nettoloon.", "Primair haalt uit de natuur, secundair maakt, tertiair en quartair geven diensten.", "Werkloosheid in procenten = werklozen gedeeld door de beroepsbevolking."],
  bedrijf:["Omzet = prijs keer afzet. Winst = omzet min kosten.", "Vaste kosten blijven gelijk. Variabele kosten stijgen mee met het aantal.", "Break-even = vaste kosten gedeeld door wat er per stuk overblijft."],
  belasting:["Btw komt bovenop de prijs. De consument betaalt de btw.", "Direct: je betaalt zelf aan de Belastingdienst. Indirect: via de prijs.", "Bij schijven reken je elk deel van het inkomen met het eigen tarief."],
  zekerheid:["WW is voor werknemers die hun baan verliezen. Bijstand is het laatste vangnet.", "Volksverzekering: voor iedereen. Werknemersverzekering: voor wie in loondienst is.", "Nivelleren maakt inkomensverschillen kleiner."],
  handel:["Import = kopen uit het buitenland. Export = verkopen aan het buitenland.", "Van dollar naar euro: delen door de koers. Van euro naar dollar: keer de koers.", "Een duurdere euro maakt export moeilijker en import goedkoper."],
  welvaart:["Groei in procenten = stijging gedeeld door het oude bbp.", "Bbp per hoofd = bbp gedeeld door het aantal inwoners.", "Extern effect = een gevolg voor anderen dat niet in de prijs zit."]
};
function regelkaartKnop(it){
  if(!S.regelkaart||!SES||SES.soort!=='oefen'||!REGELKAART[it.sub]) return '';
  return `<button class="rmknop" onclick="toonRegelkaart()" title="Geheugenkaart">📋 Geheugenkaart</button>`;
}
function toonRegelkaart(){
  const el=$('#rekenmachine'); if(!el) return; if(!el.hidden&&el.dataset.soort==='rk'){ el.hidden=true; return }
  const it=Q&&Q.it; if(!it) return; it.rkGebruikt=true;
  el.dataset.soort='rk'; el.hidden=false;
  el.innerHTML=`<div class="kaart tafelkaart regelkaart"><div class="mkop"><b>Geheugenkaart · ${esc(subVan(it.dom,it.sub).naam)}</b><button class="mdicht" onclick="$('#rekenmachine').hidden=true" aria-label="Sluiten">✕</button></div><ul>${REGELKAART[it.sub].map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`;
}
function zetRegelkaart(aan){ S.regelkaart=aan; bewaar(); melding(aan?'De geheugenkaart staat aan bij het oefenen.':'De geheugenkaart staat uit.'); if(scherm==='account') go('account') }
// ----- docent: vastgelopen, opdrachten, hulpmiddelen -----
function docentExtraHtml(){
  const op=Object.entries(S.opdr||{}); const opd=op.length?`<p class="klein"><b>Opdrachten:</b> ${op.map(([k,v])=>`${v.g} van ${v.n} goed (${datumKort(v.u)})`).join(' · ')}</p>`:'';
  const vast=S.vast&&Object.keys(S.vast).length?`<p class="klein"><b>Vastgelopen op:</b> ${Object.entries(S.vast).map(([n,t])=>`Niveau ${n} (${datumKort(t)})`).join(', ')}</p>`:'';
  const hulp=(S.regelkaart||S.rustig)?`<p class="klein"><b>Hulpmiddelen aan:</b> ${[S.regelkaart?'geheugenkaart':'',S.rustig?'rustige modus (50% extra tijd bij oefentoetsen)':''].filter(x=>x).join(', ')}</p>`:'';
  const zwak=LDS.filter(l=>l.niv===S.niv&&ldS(l.id).n>0&&ldS(l.id).b<50);
  const per={}; zwak.forEach(l=>{ per[l.dom]=(per[l.dom]||0)+1 });
  const tip=zwak.length?`<p class="klein"><b>Lastige leerdoelen op dit niveau:</b> ${Object.entries(per).map(([k,v])=>`${DOM[k].kort} ${v}`).join(' · ')}.${(per.M||0)>=2?' Tip: speel een marktspel met kopers en verkopers en teken de lijnen op het bord.':''}${(per.W||0)>=2?' Tip: reken samen de omzet, de kosten en de winst van een klassenactie door.':''}${(per.G||0)>=2?' Tip: laat leerlingen een begroting maken en bespreek een onverwachte uitgave.':''}</p>`:'';
  return tip+opd+vast+hulp;
}
didactiekLabels();

// ===== Opdracht van de docent: een leerdoel, domein of niveau klaarzetten voor de klas, met einddatum =====
// De opdracht komt via de klasinstelling van de server mee (S.klasinst.opdracht). De leerling ziet hem bovenaan
// het dashboard tot en met de einddatum; de voortgang staat in S.opdr (zichtbaar in het leerlingdetail van de docent).
function opdrachtNu(){
  const o=S&&S.klasinst&&S.klasinst.opdracht; if(!o||!o.niv||o.niv>nivPlafond()) return null;
  if(o.tot&&vandaag()>o.tot) return null;
  if(o.ld&&!ldOpen(o.ld)) return null;
  return o;
}
const opdrachtSleutel = o => String(o.gemaakt||o.titel);
function opdrachtVoortgang(o){ return (S.opdr||{})[opdrachtSleutel(o)]||{n:0,g:0} }
function opdrachtKaart(){
  const o=opdrachtNu(); if(!o) return '';
  const v=opdrachtVoortgang(o); const klaar=v.n>=o.n;
  return `<div class="kaart opdracht"><span class="eyebrow" style="color:var(--knop)">Opdracht van je docent${o.tot?' · tot en met '+new Date(o.tot+'T12:00').toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long'}):''}</span>
    <h3 style="margin:6px 0">${esc(o.titel)}</h3><p class="zacht klein">${klaar?`Klaar: ${v.g} van de ${v.n} goed.`:`${Math.min(v.n,o.n)} van de ${o.n} opgaven gemaakt.`}</p>
    <button class="knop ${klaar?'zacht':''}" onclick="startOpdracht()">${klaar?'Nog een keer oefenen':v.n?'Verder met de opdracht':'Start de opdracht'}</button></div>`;
}
function startOpdracht(){
  const o=opdrachtNu(); if(!o) return go('home');
  const modus=o.ld?'ld':o.tv&&THEMAS[o.tv-1]?'tijdvak':o.dom?'domein':'slim';
  startOefen({modus,niv:o.niv,dom:o.dom,ld:o.ld,tv:o.tv,opdracht:opdrachtSleutel(o),n:o.n});
}
// na elke oefensessie: telt de sessie mee voor de opdracht?
function opdrachtBijwerken(){
  if(!SES||!SES.ctx||!SES.ctx.opdracht) return;
  const k=SES.ctx.opdracht; const oud=(S.opdr||{})[k]||{n:0,g:0};
  S.opdr=Object.assign({},S.opdr||{},{[k]:{n:oud.n+SES.res.length,g:oud.g+SES.res.filter(x=>x).length,u:Date.now()}});
  bewaar();
}

// ===== Schermen voor de leerling =====
// Paginakoppen: geen foto's meer (huisstijl Op Niveau: nachtblauwe banner, geen externe verbinding met een fotodienst).
// foto(k) bestaat nog zodat oude aanroepen blijven werken; de kleur komt uit .foto in huisstijl-app.css.
const foto=()=>'';
const VOET=()=>`<footer class="voettekst"><div class="in"><b>Economie op <span class="o">Niveau</span></b><span>Economie, adaptief geoefend in klas 1 tot en met 3.</span><a href="#" onclick="go('contact');return false">Contact</a><span style="margin-left:auto">© 2026 Op Niveau · Alle rechten voorbehouden${typeof STEM!=='undefined'&&STEM.actief?' · Voorleesstem: ElevenLabs':''}</span>${voetSociaal()}</div></footer>`;
// socialemediaknoppen (src/sociaal.js), niet in de schoolomgeving: daar alleen de app zelf
const voetSociaal=()=>((typeof SCHOOL!=='undefined'&&SCHOOL)||(typeof S!=='undefined'&&S&&S.pilot)||(typeof schoolthema==='function'&&schoolthema()))?'':sociaalKnoppen();

let scherm='welkom', param={};
function go(naam,p={}){
  if(typeof gezinBlok==='function') naam=gezinBlok(naam);   // ouderabonnement verlopen: alleen het pauzescherm
  if(typeof metingEerst==='function') naam=metingEerst(naam);   // klas met meting: eerst de startmeting of de eindmeting (meting.js)
  if(naam!=='quiz') oefenActief=false;
  try{ if(typeof stopVoorlezen==='function') stopVoorlezen() }catch(e){}
  scherm=naam; param=p; document.body.dataset.scherm=naam;
  { const n=(naam==='quiz'&&typeof Q!=='undefined'&&Q&&Q.it)?Q.it.niv:(S&&S.niv)||0; document.body.dataset.fase=!n?'':n<=2?'jong':n<=4?'midden':n<=6?'po':'vo' }   // vormgeving past zich aan het niveau aan
  const f=SCHERMEN[naam]||SCHERMEN.home; $('#app').innerHTML=f(p); menu(); profiel(); window.scrollTo(0,0);
  if(naam==='quiz') naRender();
  try{ toegankelijk($('#app')) }catch(e){}
  if(_gestart) focusOpScherm(); _gestart=true;
  if(typeof opnKnop==='function') opnKnop(naam, naam==='welkom');   // winkel-app (opnapp.js)
}
// WCAG 2.4.3: na een schermwissel begint wie met toetsenbord of schermlezer werkt bij de vraag of de kop, niet weer boven aan de
// pagina. Niet bij het openen van de app, en niet als een invoervak de focus al heeft.
let _gestart=false;
function focusOpScherm(){ const a=document.activeElement; if(a&&a!==document.body&&a.closest&&a.closest('#app')) return;
  const e=$('#qbody .vraag')||$('#app h1')||$('#app h2'); if(!e) return; if(!e.hasAttribute('tabindex')) e.setAttribute('tabindex','-1'); e.classList.add('schermfocus'); try{ e.focus({preventScroll:true}) }catch(x){} }
// WCAG 4.1.2: gekozen antwoorden zijn ook hoorbaar. Alles wat met de klasse 'kies' gekozen is, krijgt aria-pressed.
function keuzeStatus(){ $$('#qbody .optie,#qbody .tikwoord,#qbody .sabstap,#qbody .kp,#qbody .vstap').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('kies')||!!b.querySelector('.kb')||b.matches('.vstap:disabled')?'true':'false')) }
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('#qbody')) keuzeStatus() });
// Toegankelijkheid na elke render: figuren krijgen een tekstalternatief (de teksten en getallen uit de figuur),
// feedback wordt voorgelezen door schermlezers (aria-live), invoervakken en icoonknoppen krijgen een naam.
function figuurLabel(svg){
  if(svg.getAttribute('aria-label')||svg.getAttribute('aria-hidden')==='true') return;
  const t=[...svg.querySelectorAll('text')].map(x=>x.textContent.trim()).filter(Boolean);
  svg.setAttribute('role','img'); svg.setAttribute('aria-label',t.length?'Figuur met de teksten: '+t.slice(0,30).join(', '):'Figuur bij de opgave');
}
function toegankelijk(root){
  if(!root) return;
  $$('.figuur svg, .model svg',root).forEach(figuurLabel);
  const fb=$('#qfb',root); if(fb){ fb.setAttribute('aria-live','polite'); fb.setAttribute('role','status') }
  $$('input:not([aria-label]):not([id^="r"]), select:not([aria-label]), textarea:not([aria-label])',root).forEach(x=>{ if(!x.labels||!x.labels.length) x.setAttribute('aria-label',x.id==='antw'?'Jouw antwoord':x.id==='eenh'?'Eenheid':x.placeholder||'Invulvak') });
  keuzeStatus();
  $$('button',root).forEach(b=>{ if(!b.getAttribute('aria-label')&&b.title&&!/[A-Za-z]{3}/.test(b.textContent)) b.setAttribute('aria-label',b.title) });
}
function menu(){
  opnMenuVul();
  const m=$('#menu'); if(!m) return;
  if(!S||!S.naam||!S.niv){ m.innerHTML=''; return }
  const items=[['home','Dashboard'],['niveaus','Niveaus'],['planning','Planning'],['fouten','Foutenbank'],['oefentoets','Oefentoets'],['ouders','Ouders'],['account','Account']];
  if(DEV) items.push(['dev','🛠 Ontwikkelaar']);
  m.innerHTML=items.map(([k,t])=>`<button class="${scherm===k||(k==='home'&&scherm==='domein')?'aan':''}" onclick="go('${k}')">${t}</button>`).join('')+
    `<button onclick="go('docentLogin')" style="margin-left:auto">Docent</button>`;
}
function profiel(){
  const p=$('#profiel'); if(!p) return;
  if(!S||!S.naam){ p.innerHTML=`<a class="vpnavlink" href="https://op-niveau.nl/">Voor ouders</a>${['inloggen','docentLogin','gezinKoppel'].includes(scherm)?'':`<a class="knop klein vpinlogknop" href="#inloggen" onclick="vpNaarInloggen();return false">Inloggen</a>`}`; return }
  p.innerHTML=`<span id="syncStatus">${syncLabel()}</span><button class="profiel" onclick="go('account')"><span class="avatar">${esc(S.naam.trim()[0]||'?').toUpperCase()}</span><span>${esc(S.naam.split(' ')[0])}${S.niv?' · Niveau '+S.niv:''}</span></button>`;
}
function melding(t,ms=3500){ const d=document.createElement('div'); d.className='melding'; d.innerHTML=t; document.body.appendChild(d); setTimeout(()=>d.remove(),ms) }
const balk=(b,k)=>`<div class="balk"><i style="width:${Math.max(0,Math.min(100,b))}%;${k?`background:${k}`:''}"></i></div>`;

// ---------- account ----------
function klasSelect(id,gekozen=''){ if(!gekozen&&globalThis.OPN_GROEP&&KLASSEN.includes('groep '+OPN_GROEP)) gekozen='groep '+OPN_GROEP; const opt=k=>`<option ${k===gekozen?'selected':''}>${esc(k)}</option>`;
  return `<select id="${id}" aria-label="Klas"><option value="" disabled ${gekozen?'':'selected'}>Kies…</option>${SCHOOLTYPEN.map(t=>`<optgroup label="${t.id}">${KLASSEN.filter(k=>k.endsWith(' '+t.id)).map(opt).join('')}</optgroup>`).join('')}</select>` }
async function nieuwAccount(){
  const naam=$('#wNaam').value.trim().replace(/\s+/g,' '), klas=$('#wKlas').value;
  if(!KLASSEN.includes(klas)){ melding('Kies je klas.'); return }
  if(naam.length<2){ melding('Vul een bijnaam in.'); return }  // anoniem door ontwerp: nooit om een echte naam vragen
  const inschrijfcode=($('#wCode')&&$('#wCode').value||'').trim();
  if(serverModus()&&inschrijfcode.length<6){ melding('Vul de inschrijfcode in. Die krijg je van je leerkracht of via Contact onderaan de pagina.'); return }
  const btn=$('#wMaak'); btn.disabled=true; btn.textContent='Bezig…';
  S=nieuweStaat(); S.naam=naam; S.klas=klas;
  if(serverModus()){
    try{ const j=await api('nieuw2',{naam,klas,inschrijfcode}); S.id=j.id; S.code=j.code; S.klasinst=j.klasinst; bewaar(false); go('code'); return }
    catch(e){ btn.disabled=false; btn.textContent='Account maken'; melding('Account maken lukte niet: '+esc(e.message)+'. Controleer je internet.'); S=null; return }
  }
  S.id='LOKAAL-'+Math.random().toString(36).slice(2,6).toUpperCase(); bewaar(false); go('instapIntro');
}
// demo: proberen zonder account, er gaat niets naar de server
// eerst de groep of klas kiezen; daarna meteen oefenen op het niveau van die groep (de instaptoets is ?test=1)
function demoStart(){ S=nieuweStaat(); Object.assign(S,{id:'DEMO-'+Math.random().toString(36).slice(2,6).toUpperCase(),code:'DEMO',naam:'Demo',demo:true}); bewaar(false); melding('Demo: er gaat niets naar de server. Log als docent in met de code DEMO voor een voorbeeld van het docentendashboard.',7000); go('klasKiezen');
}
async function herstelAccount(){
  const id=$('#hId').value.trim().toUpperCase(), code=$('#hCode').value.trim();
  if(!id||code.length!==6){ melding('Vul je leerling-ID en je herstelcode van 6 cijfers in.'); return }
  try{ const j=await api('herstel2',{id,code}); S=Object.assign(nieuweStaat(),migreer(j.staat)); S.id=id; S.code=code; S.klasinst=j.klasinst; bewaar(false); melding('Welkom terug, '+esc(S.naam.split(' ')[0])+'!'); go(S.niv?'home':'instapIntro') }
  catch(e){ melding(esc(e.message)) }
}
// Eén instap: het kind kiest zijn groep één keer in de app (OPN_GROEP 3-8, zie opnapp.js). Het vak neemt die over
// zonder het opnieuw te vragen. Alleen een klas op de middelbare school (welk schooltype?) of een groep waarvoor het vak
// nog niets heeft (TE_JONG) is een twijfelgeval: dan toont het vak het keuzescherm.
function klasVanApp(){ const g=+globalThis.OPN_GROEP, k='groep '+g; return g>=3&&g<=8&&KLASSEN.includes(k)&&!(typeof TE_JONG!=='undefined'&&TE_JONG.includes(k))?k:'' }
function kiesKlas(gekozen){ const k=gekozen||$('#kKlas').value; if(!KLASSEN.includes(k)){ melding('Kies je klas.'); return } S.klas=k; S.klasU=Date.now();
  if(S.demo&&!S.opnTest&&!S.niv){ const n=startNiveau(k); S.niv=n; S.max=n; S.rec=[]; S.recNiv=n; DOMEINEN.forEach(d=>werkDomBij(n,d.id)) }
  bewaar(); go(S.niv?'home':'instapIntro') }
function uitloggen(){ if(!confirm(S&&S.school?'Weet je zeker dat je wilt uitloggen? Met de inlogcode van je kaartje kom je later weer binnen.':S&&S.gezin?'Weet je zeker dat je dit apparaat wilt ontkoppelen? Je voortgang blijft bewaard; met een nieuwe koppelcode van je ouder ga je verder.':'Weet je zeker dat je wilt uitloggen? Schrijf eerst je leerling-ID en herstelcode op.')) return; sync().finally(()=>{ try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-reserve');localStorage.removeItem(OUTBOX);localStorage.removeItem(SYNC_KEY)}catch(e){} S=null; go('welkom') }) }

const SCHERMEN = {
// welkom (voorpagina) en inloggen staan in voorpagina.js
code(){
  return `<div class="wrap" style="max-width:560px"><div class="kaart mid"><div class="groot">🔐</div>
   <h2 style="margin-top:0">Bewaar deze gegevens goed</h2><p>Hiermee haal je je voortgang terug op een andere iPad of als de app gewist is. <b>Maak nu een screenshot.</b></p>
   <p class="zacht" style="margin-bottom:2px">Leerling-ID</p><div class="code">${esc(S.id)}</div>
   <p class="zacht" style="margin-bottom:2px">Herstelcode</p><div class="code">${esc(S.code)}</div>
   <p class="zacht" style="font-size:14px">Je vindt ze later ook onder Account. Je docent kan ze ook opzoeken.</p>
   <div class="voet" style="justify-content:center"><button class="knop" onclick="go(S.niv?'home':'instapIntro')">Ik heb een screenshot gemaakt</button></div></div></div>`;
},
instapIntro(){
  if(instapJong(S.klas)){ setTimeout(()=>{ try{ if(document.querySelector('.instapjong')) voorlezen() }catch(e){} },500); return instapIntroJong() }   // groep 3-4: korte zinnen, korte toets
  const opnieuw=!!S.plaatsing;
  return `<section class="foto paginakop" style="${foto('instap')};border-radius:0;min-height:260px"><div class="wrap" style="width:100%;padding-bottom:0"><span class="eyebrow" style="color:var(--acc)">Instaptoets</span><h1>${opnieuw?'Instaptoets opnieuw maken':'Eerst kijken wat je al kunt'}</h1></div></section>
   <div class="wrap smal"><div class="kaart">
   <p>Deze toets bepaalt op welk niveau je begint.</p>
   ${opnieuw?'<p class="zacht">Je huidige niveau wordt vervangen door de uitslag van deze toets. Je oefenvoortgang blijft bewaard.</p>':''}
   <div class="voet" style="justify-content:flex-start"><button class="knop groot" onclick="startInstap()">Start de instaptoets</button></div>
   <p>Je krijgt ${INSTAP_N} vragen over alle zes domeinen. Je begint op het niveau van je klas. Na een fout wordt de vraag makkelijker. Na twee keer goed wordt hij moeilijker. Zo vinden we jouw niveau.</p>
   <ul class="lijst"><li>Het duurt ongeveer 20 minuten.</li><li>Uitleg krijg je pas later, bij het oefenen.</li><li>Kies steeds <b>Zeker (!)</b> of <b>Gok (?)</b>. Wees eerlijk. Een goede gok telt maar half.</li><li>Lees elke vraag rustig. Met 🔊 Lees voor hoor je de vraag.</li></ul></div></div>`;
},
home(){
  if(!S.niv) return SCHERMEN.instapIntro();
  const n=S.niv, N=nivInfo(n); const totaal=nivB(n);
  const due=fbDue().length, open=fbOpen().length, zf=fbOpen().filter(([k,f])=>f.zf).length;
  const omlaagNu = S.omlaagMelding; if(omlaagNu){ S.omlaagMelding=false; bewaar(false) }
  const domKaart=d=>{ const b=domB(n,d.id), st=domStatus(n,d.id), med=medaille(b), ap=aandachtspunten(n,d.id);
    return `<div class="domkaart" style="--k:${d.k}"><div class="dkkop"><h3>${esc(d.naam)} <span>${b}%</span></h3>${med?`<span class="med" title="${med.n}">${med.e}</span>`:''}</div>
      <div class="dkbody">${donutSvg(b,d.k)}<div><small class="ap">Aandachtspunten</small>${ap.length?`<ul class="aplijst">${ap.map(x=>`<li><button onclick="startOefen({modus:'sub',dom:'${d.id}',sub:'${x.s.id}'})">${esc(x.s.naam)}</button></li>`).join('')}</ul>`:`<p class="zacht klein">${st==='beheerst'?'Dit domein is beheerst.':'Geen: alles staat op zilver.'}</p>`}
      ${st==='check'?'<span class="status check">Klaar voor de check</span>':st==='herkansing'?'<span class="status herk">Terug naar oefenen</span>':''}</div></div>
      <div class="dkvoet"><button class="knop klein" style="background:color-mix(in srgb,${d.k} 70%,#000)" onclick="go('domein',{dom:'${d.id}'})">Bekijk je voortgang</button><button class="knop zacht klein" onclick="startOefen({modus:'domein',dom:'${d.id}'})">Oefen</button></div></div>` };
  const toets = S.diplomas[n] ? `<p>Je hebt de niveautoets van Niveau ${n} gehaald. 🎓</p>` :
    toetsOpen(n) ? `<p>Alle domeinen staan op 80% of hoger. Je mag de niveautoets van Niveau ${n} maken.</p><button class="knop vol" onclick="go('toetsIntro',{niv:${n}})">Start de niveautoets</button>` :
    `<p class="zacht klein">De niveautoets van Niveau ${n} gaat open als alle zes domeinen op 80% staan.</p>${DOMEINEN.map(d=>`<div class="minirij"><span>${d.kort}</span>${balk(domB(n,d.id),d.k)}<b>${domB(n,d.id)}%</b></div>`).join('')}`;
  return `<section class="foto niveaukop" style="${foto('start',1800)}"><div class="in">
     <div><span class="eyebrow">Niveau ${n} · ${esc(N.ref)}</span><h1>${esc(N.titel)}</h1><p>${esc(N.sub)}</p>
     <div class="ladder">${NIVEAUS.filter(x=>x.n<=nivPlafond()).map(x=>`<span class="${x.n<n||S.diplomas[x.n]?'af':x.n===n?'nu':''}" title="Niveau ${x.n}">${S.diplomas[x.n]?'✓':x.n}</span>`).join('')}</div></div>
     <button class="knop groot" onclick="startOefen({modus:'slim'})">Verder oefenen</button></div></section>
   <div class="wrap">
   ${omlaagNu?`<div class="kaart melden"><b>We zijn een niveau teruggegaan.</b> De laatste opgaven op Niveau ${n+1} gingen nog lastig. Op Niveau ${n} maak je de basis eerst sterker. Haal de niveautoets van Niveau ${n} en je gaat weer omhoog.</div>`:''}
   ${opdrachtKaart()}
   ${themaKaart()}
   <div class="gotdash">
    <aside class="kaart totaal"><h3 class="kaartkop">Totaaloverzicht</h3>
      ${ringenSvg(DOMEINEN.map(d=>({b:domB(n,d.id),k:d.k})),totaal+'%')}
      <div class="legenda">${DOMEINEN.map(d=>`<span><i style="background:${d.k}"></i>${d.kort} ${domB(n,d.id)}%</span>`).join('')}</div>
      <div class="cijfers"><div><span class="getal">${S.aantal||0}</span><small>opgaven</small></div><div><span class="getal">${Object.keys(S.diplomas).length}</span><small>toetsen gehaald</small></div><div><span class="getal">${Math.round((S.tijd||0)/60)}</span><small>minuten</small></div></div>
    </aside>
    <div class="domgrid">${DOMEINEN.map(domKaart).join('')}</div>
    <aside class="rechterkol">
      ${weekKaart()}
      <div class="kaart"><h3 class="kaartkop">Verder werken</h3>
        <button class="verder" onclick="startOefen({modus:'slim'})"><b>Slim oefenen</b><small>10 opgaven, precies op wat je nodig hebt</small><span>›</span></button>
        <button class="verder" onclick="startFit()"><b>Begrippenflits · 2 minuten</b><small>Begrippen vlot en foutloos herkennen${S.fit?` · record ${S.fit.best}`:''}</small><span>›</span></button>
        ${due?`<button class="verder rood" onclick="startOefen({modus:'fouten'})"><b>Herhaal je fouten (${due})</b><small>${zf?zf+' keer "Zeker én fout": die eerst':'Ze komen terug tot je ze 2× goed hebt'}</small><span>›</span></button>`:''}
      </div>
      ${planningKaart()}
      <div class="kaart"><h3 class="kaartkop">Jouw niveautoets</h3>${toets}</div>
      <div class="kaart"><h3 class="kaartkop">Foutenbank</h3><p class="klein" style="margin:0 0 10px">${open?`${open} onderdelen staan nog open${zf?`, waarvan ${zf} "Zeker én fout"`:''}.`:'Je foutenbank is leeg. Netjes!'}</p><button class="knop zacht klein vol" onclick="go('fouten')">Bekijk foutenbank</button></div>
      <div class="kaart"><h3 class="kaartkop">Badges</h3><div class="badges">${BADGES.filter(b=>!b.oud||S.badges.includes(b.id)).map(b=>`<span class="${S.badges.includes(b.id)?'':'nee'}" title="${esc(b.naam+': '+b.uit)}">${b.e}</span>`).join('')}</div></div>
    </aside></div></div>${VOET()}`;
},
domein(p){
  const d=DOM[p.dom]; const n=Math.min(p.niv||S.niv,nivPlafond()); const subs=SUBDOMEINEN[p.dom]; const b=domB(n,p.dom);
  const todo=subs.map(s=>{ const lds=ldsVan(n,p.dom,s.id); if(!lds.length) return '';
    return `<div class="todo ${p.sub===s.id?'uit':''}"><h4>${esc(s.naam)} <span>${subB(n,p.dom,s.id)}%</span></h4>${lds.map(l=>{ const x=ldS(l.id); const fase=x.tr===0?'Nog niet gestart':x.b>=DREMPEL?'Beheerst':['','Fase 1 · voorbeeld','Fase 2 · invulsom','Fase 3 · zelf doen'][x.tr];
      return `<button class="todoitem" onclick="startOefen({modus:'ld',ld:'${l.id}',niv:${n}})"><span class="vink ${x.b>=DREMPEL?'ja':x.n?'half':''}">${x.b>=DREMPEL?'✓':''}</span><span><b>${esc(l.naam)}</b><small>${fase}${x.n?` · ${Math.round(x.b)}%`:''}${x.hd?` · 📅 herhalen ${wanneerTekst(x.hd)}`:''}</small></span>${S.fb[l.id]&&!S.fb[l.id].opgelost?'<em title="In je foutenbank">!</em>':''}</button>` }).join('')}</div>` }).join('');
  const nivKeuze=`<div class="nivkeuze">${NIVEAUS.filter(x=>x.n<=nivPlafond()).map(x=>`<button class="${x.n===n?'aan':''}" ${x.n>S.niv?'disabled':''} onclick="go('domein',{dom:'${p.dom}',niv:${x.n}})">${x.n}</button>`).join('')}</div>`;
  return `<section class="foto paginakop" style="${foto(p.dom)};border-radius:0;min-height:230px"><div class="wrap" style="width:100%;padding-bottom:0"><button class="terug" onclick="go('home')">← Dashboard</button><span class="eyebrow" style="color:${d.k};display:block;margin-top:10px">Niveau ${n} · ${b}%</span><h1>${esc(d.naam)}</h1></div></section>
   <div class="wrap"><div class="domlayout">
    <div class="kaart wielkaart"><div class="wielkop"><h3 class="kaartkop">Jouw voortgang per onderdeel</h3>${nivKeuze}</div>${wielSvg(p.dom,n)}
      <div class="wiellegenda"><span><i style="background:${d.k}"></i>beheerst (80%+)</span><span><i style="background:${d.k};opacity:.62"></i>op weg (50%+)</span><span><i style="background:${d.k};opacity:.32"></i>gestart</span><span><i style="background:var(--ring-leeg)"></i>nog niet gestart</span></div>
      <p class="zacht klein mid">Binnen is Niveau ${NIV_LAAG}, buiten Niveau ${nivPlafond()}. Tik op een vakje om dat onderdeel en niveau te bekijken.</p>
      <div class="voet" style="justify-content:center"><button class="knop" style="background:color-mix(in srgb,${d.k} 70%,#000)" onclick="startOefen({modus:'domein',dom:'${p.dom}',niv:${n}})">Oefen ${esc(d.naam.toLowerCase())}${n!==S.niv?' (Niveau '+n+')':''}</button></div></div>
    <aside class="kaart todokaart"><h3 class="kaartkop">To do · Niveau ${n}</h3>${todo||'<p class="zacht">Geen onderdelen op dit niveau.</p>'}</aside>
   </div></div>${VOET()}`;
},
niveaus(){
  return `<section class="foto paginakop" style="${foto('niveaus')};border-radius:0;min-height:210px"><div class="wrap" style="width:100%;padding-bottom:0"><span class="eyebrow" style="color:var(--acc)">Jouw route</span><h1>Niveau ${NIV_LAAG} tot en met ${nivPlafond()}</h1></div></section>
   <div class="wrap"><div class="levels">${NIVEAUS.filter(x=>x.n<=nivPlafond()).map(x=>{ const dicht=x.n>S.niv; const b=dicht?0:nivB(x.n); const dip=S.diplomas[x.n];
    return `<div class="levelkaart ${dicht?'dicht':''}"><div class="boven"><span>Niveau ${x.n} · ${esc(x.ref)}</span><span>${dip?'🎓':x.n===S.niv?'📍':dicht?'🔒':''}</span></div><h3>${esc(x.titel)}</h3><p>${esc(x.sub)}</p>
     ${dicht?'':`${DOMEINEN.map(d=>`<div class="minirij"><span>${d.kort}</span>${balk(domB(x.n,d.id),d.k)}<b>${domB(x.n,d.id)}%</b></div>`).join('')}`}
     <div class="onder">${dicht?'<span class="zacht">Haal eerst de toets van het niveau ervoor</span>':`<button class="knop zacht klein" onclick="startOefen({modus:'slim',niv:${x.n}})">Oefen dit niveau</button>`}${dip?`<span class="zacht">${dip.score}%</span>`:''}</div></div>` }).join('')}</div>
   <p class="zacht" style="margin-top:20px">Niveau 7 hoort bij klas 1 en niveau 8 bij klas 2.${nivPlafond()>8?' Niveau 9 hoort bij klas 3 van havo en vwo.':''} Jouw doel: Niveau ${doelNiveau(S.klas)}.</p></div>${VOET()}`;
},
fouten(){
  const open=fbOpen().sort((a,b)=>(b[1].zf-a[1].zf)||(b[1].t-a[1].t));
  const opgelost=Object.entries(S.fb).filter(([k,f])=>f.opgelost&&LD[k]).length;
  return `<section class="foto paginakop" style="${foto('fouten')};border-radius:0;min-height:210px"><div class="wrap" style="width:100%;padding-bottom:0"><span class="eyebrow" style="color:var(--acc)">Foutenbank</span><h1>Fouten zijn er om van te leren</h1></div></section>
   <div class="wrap smal"><div class="kaart">
   <p>Elke fout komt hier terug, met een andere opgave van dezelfde soort. Na <b>2 keer achter elkaar goed</b> is hij opgelost. Bij <b>Zeker én fout</b> (je dacht dat je het wist) moet het 3 keer goed. ${opgelost?`Je hebt al ${opgelost} fouten opgelost.`:''}</p>
   ${open.length?`<div class="voet" style="justify-content:flex-start"><button class="knop" onclick="startOefen({modus:'fouten'})">Herhaal nu (${Math.min(10,open.length)})</button></div>`:''}
   ${open.map(([k,f])=>{ const l=LD[k]; return `<div class="rij"><span class="fbicoon ${f.zf?'zf':''}">${f.zf?'!':'?'}</span><div style="flex:1"><b>${esc(l.naam)}</b><br><small class="zacht">Niveau ${l.niv} · ${DOM[l.dom].naam} · ${f.kz||f.gegeven?`jouw antwoord: “${esc(f.kz||gegevenTekst(f.gegeven))}” · `:''}goed antwoord: “${esc(f.juist||'–')}” · ${f.rij||0}/${f.nodig} keer goed · terug ${wanneerTekst(f.dueT||Date.now())}</small></div><button class="knop zacht klein" onclick="startOefen({modus:'ld',ld:'${k}',niv:${l.niv}})">Oefen</button></div>` }).join('')||'<p class="zacht">Er staan geen open fouten in je foutenbank.</p>'}
   </div></div>${VOET()}`;
},
klasKiezen(){
  if(!S.klas&&klasVanApp()){ const k=klasVanApp(); setTimeout(()=>kiesKlas(k),0); return '<div class="wrap"></div>' }   // groep al gekozen in de app
  return `<div class="wrap" style="max-width:560px"><div class="kaart"><span class="eyebrow" style="color:var(--knop)">${S.opnTest?'Gratis instaptoets':S.demo?'Demo':'Nieuw in Economie op Niveau'}</span><h2 style="margin-top:6px">In welke klas zit je?</h2>
   <p>${S.demo?'Dan begin je op het niveau dat bij je klas past.':'Economie op Niveau is er voor klas 1 tot en met 3. Kies je klas. Je voortgang blijft gewoon bewaard.'}</p>${klasSelect('kKlas',S.klas)}
   <div class="voet"><button class="knop vol" onclick="kiesKlas()">Opslaan</button></div></div></div>`;
},
account(){
  return `<div class="wrap smal"><h1>Account</h1>${typeof schoolAccountHtml==='function'?schoolAccountHtml():''}<div class="kaart">
   ${S.gezin?`<p><b>${esc(S.naam)}</b> · ${esc(S.klas)} · thuis met ouderaccount</p>
   <p class="klein zacht">Naam en klas past je ouder aan in <a href="${esc(GEZIN.portaal)}" target="_blank" rel="noopener">het ouderportaal</a>.${S.toegang&&S.toegang.tot?' Abonnement loopt tot '+datumKort(S.toegang.tot)+'.':''}</p>`:
   `<p><b>${esc(S.naam)}</b> · ${esc(S.klas)} · <a href="#" onclick="go('klasKiezen');return false">klas wijzigen</a></p>
   <p class="zacht" style="margin-bottom:2px">Leerling-ID</p><div class="code">${esc(S.id||'–')}</div>
   <p class="zacht" style="margin-bottom:2px">Herstelcode</p><div class="code">${esc(S.code||'–')}</div>`}
   <p>${syncLabel()}</p>${syncStatus==='fout'&&syncFout?`<p class="klein zacht">Reden: ${esc(syncFout)}</p>`:''}
   <div class="voet" style="justify-content:flex-start"><button class="knop zacht" onclick="sync().then(()=>{ go('account'); if(syncStatus==='fout') melding('Opslaan lukte niet: '+esc(syncFout),9000) })">Nu opslaan</button><button class="knop zacht" onclick="zetRustig(!S.rustig)">${S.rustig?'Rustige modus uitzetten':'Rustige modus aanzetten'}</button><button class="knop zacht" onclick="zetRegelkaart(!S.regelkaart)">${S.regelkaart?'Geheugenkaart uitzetten':'Geheugenkaart als hulpmiddel'}</button><button class="knop zacht" onclick="go('instapIntro')">Instaptoets opnieuw</button><button class="knop rand" onclick="uitloggen()">Uitloggen</button></div></div>${installLink()}</div>`;
},
quiz(){ return quizHtml() },
uitslag(p){ return p.html },
};

// ===================================================================
// Oefensessies, instaptoets en taaltoets (één quizscherm)
// ===================================================================
let SES=null;
function startOefen(ctx){
  ctx=Object.assign({niv:ctx.niv||S.niv},ctx);
  const titel = ctx.opdracht?'Opdracht van je docent': ctx.modus==='fouten'?'Herhaal je fouten': ctx.modus==='herhaal'?'Herhaalmomenten': ctx.modus==='ld'?LD[ctx.ld].naam : ctx.modus==='tijdvak'?'Thema: '+THEMAS[ctx.tv-1].naam : ctx.modus==='sub'?subVan(ctx.dom,ctx.sub).naam : ctx.modus==='domein'?DOM[ctx.dom].naam : 'Slim oefenen';
  SES={soort:'oefen',ctx,titel,n:ctx.modus==='fouten'?Math.min(10,Math.max(1,fbOpen().length)):ctx.modus==='herhaal'?Math.min(10,Math.max(1,herhaalNu())):ctx.n||10,i:0,res:[],recent:[],start:{b:DOMEINEN.map(d=>domB(ctx.niv,d.id)),ld:{}}};
  volgendeItem();
}
// zoekt een vraag die nog niet geweest is: eerst op dit niveau, bij de slimme ronde en een thema daarna ook lager, binnen het gekozen domein, onderdeel of thema
function vrijItem(ctx,tw){ const niv=ctx.niv||S.niv, kort=(SES.recent||[]).slice(-2);
  const kan=LDS.filter(l=>l.niv<=niv&&l.niv>=(['slim','tijdvak'].includes(ctx.modus)?niv-2:niv)&&!l.oefen&&(!ctx.dom||l.dom===ctx.dom)&&(!ctx.sub||l.sub===ctx.sub)&&(ctx.modus!=='tijdvak'||l.tv===ctx.tv)&&!kort.includes(l.id));
  for(const l of shuffle(kan).sort((a,b)=>b.niv-a.niv)){ let x=null; try{ x=itemVoor(l.id) }catch(e){} for(let k=0;k<4&&x&&tw(x);k++){ try{ x=itemVoor(l.id) }catch(e){} } if(x&&!tw(x)) return x }
  return null }
function volgendeItem(){
  if(SES.i>=SES.n) return eindeSessie();
  let it;
  if(SES.soort==='oefen'){ if(SES.noodrem&&(SES.ctx.modus!=='ld'||(SES.sindsTussen==null?99:SES.sindsTussen)>=2)){ const ld=SES.noodrem; SES.noodrem=null; for(let p=0;p<4&&!it;p++){ let x=succesItem(SES.ctx,ld); if(x&&SES.ctx.modus==='ld'&&x.vorm==='mc') x=andereVorm(x); if(x&&!rondeTweeling(x)) it=x } }   /* bij één leerdoel is de succesvraag een tussenvraag: dan geen meerkeuze */   // ook de succesvraag niet als tweeling (keuring 16 C4)
    if(!it){ const gehad=[].concat(...(SES.tw||[])), tw=x=>x&&tweelingSleutels(x).some(k=>gehad.includes(k));   // tweelingvragen: dezelfde vraag niet twee keer in een ronde
      for(let p=0;p<6;p++){ it=geenTweeling(volgende(Object.assign({},SES.ctx,{recent:SES.recent})),gehad); if(!tw(it)) break }
      if(tw(it)&&SES.ctx.modus!=='ld'){ for(let p=0;p<6;p++){ const x=geenTweeling(volgende(Object.assign({},SES.ctx,{recent:SES.recent.concat([it.ld,it.ld,it.ld])})),gehad); if(!tw(x)){ it=x; break } } }   /* nog steeds een tweeling: een ander leerdoel */
      if(tw(it)&&SES.ctx.modus!=='ld'){ const x=nietMcItem(Object.assign({},SES.ctx,{recent:SES.recent.concat([it.ld])}),gehad); if(x&&!tw(x)) it=x }   /* ook dan nog een tweeling (bijv. een herhaalvraag die net al was): een leerdoel dat nog wel een nieuwe vraag heeft (24-12) */
      if(tw(it)&&!['ld','fouten','herhaal'].includes(SES.ctx.modus)){ it=vrijItem(SES.ctx,tw)||(SES.ctx.modus==='slim'?it:null); if(!it) SES.alGehad=true }   // nog steeds een tweeling (klein thema, veel vragen gehad): alle leerdoelen nalopen; niets nieuws meer: ronde klaar
      if(tw(it)&&SES.ctx.modus==='ld'){ it=null; SES.alGehad=true } }   // één leerdoel en alle vragen al gehad: de ronde is klaar
    // afwisselregel: na twee keer meerkeuze een andere vorm, en kan dit leerdoel alleen meerkeuze, dan een ander leerdoel
    it=afgewisseld(it);
    if(it&&it.vorm==='mc'&&tweeKeerMc()&&SES.ctx.modus!=='denkfout'){ const gehad=[].concat(...(SES.tw||[]));
      for(let p=0;p<6;p++){ let x=null; try{ x=afgewisseld(geenTweeling(volgende(Object.assign({},SES.ctx,{recent:SES.recent})),gehad)) }catch(e){}
        if(x&&x.vorm!=='mc'&&!tweelingSleutels(x).some(k=>gehad.includes(k))){ it=x; break } }
      if(it.vorm==='mc'&&(SES.ctx.modus!=='ld'||(SES.sindsTussen==null?99:SES.sindsTussen)>=2)){ const l0=SES.ctx.modus==='ld'&&LD[SES.ctx.ld], c=Object.assign({},SES.ctx,{recent:SES.recent});
        const x=(l0&&(nietMcItem(Object.assign({},c,{dom:l0.dom,sub:l0.sub}),gehad)||nietMcItem(Object.assign({},c,{dom:l0.dom}),gehad)))||nietMcItem(c,gehad); if(x) it=x } }
    if(!it) return eindeSessie() }
  else if(SES.soort==='instap') it=SES.blok[SES.bi];
  else it=SES.items[SES.i];
  if(SES.soort==='oefen'){ (SES.tw=SES.tw||[]).push(tweelingSleutels(it)); if(SES.tw.length>RONDE_TW) SES.tw.shift() }   // tweelingvragen: onthoud wat net geweest is
  toonItem(it);
}
function toonItem(it){ if(SES&&SES.soort==='oefen') vormGetoond(it);   /* wisselen gebeurt in volgendeItem en bij de spiegel; een vraag die hier expliciet komt (dev, na de toets) blijft zoals hij is */ Q={it,keuze:null,klaar:false,start:Date.now()}; oefenActief=true; go('quiz') }
function quizHtml(){
  const it=Q.it, ld=LD[it.ld], d=DOM[it.dom];
  const dots = `<div class="voortgang">${Array.from({length:SES.n},(_,i)=>`<i class="${i<SES.res.length?(SES.res[i]?'g':'f'):i===SES.i?'nu':''}"></i>`).join('')}</div>`;
  const label = it.tussen&&it.bron!=='spiegel'&&it.bron!=='succes'?'Even iets anders, daarna weer verder met je onderdeel':it.bron==='spiegel'?'Spiegelvraag · zelfde regel, andere opgave':it.bron==='succes'?'Even iets wat je al goed kunt':it.bron==='herhaal'?'Uit je foutenbank':it.bron==='onderhoud'?'Herhaalmoment · haal op wat je al kon':TREDE_LABEL[it.vorm];
  const fase = SES.soort==='oefen'&&it.bron!=='spiegel'&&it.bron!=='succes'&&it.bron!=='herhaal'&&it.bron!=='onderhoud'?(it.trede===1?'Fase 1':it.trede===2?'Fase 2':'Fase 3'):'';
  const tk = regelkaartKnop(it);
  const knoppen = (it.vorm==='faded1'||it.vorm==='v3') ? `<button class="knop" id="kCheck" onclick="indienen(null)">Controleer</button>`
     : `<button class="knop zekerknop" onclick="indienen(true)" title="Ik weet het zeker"><b>!</b> Zeker</button><button class="knop gokknop" onclick="indienen(false)" title="Ik gok"><b>?</b> Gok</button>`;
  return `<div class="wrap" id="qz"><div class="top"><button class="terug" onclick="stopSessie()">← Stoppen</button><h1>${esc(SES.titel)}</h1>${SES.soort==='instap'?`<span class="chip">Niveau ${it.niv}</span>`:''}${SES.soort==='toets'?`<span class="chip">Vraag ${SES.i+1} van ${SES.n}</span>`:''}</div>${dots}
   <div class="kaart" style="--k:${d.k}"><div class="qkop"><span class="eyebrow" style="color:${d.k}">${esc(d.naam)} · ${esc(subVan(it.dom,it.sub).naam)}</span><span class="zacht klein">${esc(label)}${fase?' · '+fase:''}</span><button class="rmknop" onclick="voorlezen()" title="Lees de opgave voor">🔊 Lees voor</button>${tk}</div>
   <div id="qbody">${modelSteun(it)}${itemHtml(it)}</div>
   <div id="modelpaneel" class="modelpaneel" hidden></div>
   <div id="qfb"></div>
   <div class="voet" id="qknoppen">${knoppen}</div></div></div><div id="rekenmachine" hidden></div>`;
}
function naRender(){
  if(Q&&!Q.t0) Q.t0=Date.now();
  if(Q.it.dictee&&!Q.dicteeGehad){ Q.dicteeGehad=true; setTimeout(spreekDictee,400) }
  const a=$('#antw'); if(a&&!('ontouchstart' in window)) a.focus();
  $$('#qbody input').forEach(x=>x.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); enterGedrukt() } }));
  if(Q.it.vorm==='v3') $('#kCheck').textContent='Verder';
  if(!rendertGoed()) return opgaveOverslaan(); _overslaan=0;
}
// Vangnet: rendert een opgave niet goed (lege kolom, onzichtbare knoppen, NaN in de tekst),
// dan krijgt de leerling een vervangende opgave in plaats van vast te lopen.
let _overslaan=0;
function rendertGoed(){
  try{ const it=Q.it, b=$('#qbody'); if(!b) return false;
    const zicht=e=>!!e&&e.getClientRects().length>0&&e.offsetWidth>0&&e.offsetHeight>0;
    if(/undefined|NaN|\[object Object\]/.test(b.textContent)) return false;
    if(it.vorm==='tik'){ const k=$$('#qbody .tikwoord'); return k.length===it.tik.woorden.length&&k.every(zicht) }
    if(it.vorm==='koppel'){ const k=$$('#qbody .kp'); return k.length===2*it.paren.length&&k.every(zicht) }
    if(it.vorm==='mc'||it.vorm==='faded1'){ const o=$$('#qbody .optie'); return o.length>=2&&o.every(zicht) }
    if(it.vorm==='open'||it.vorm==='faded2'){ const i=$$('#qbody input'); return !i.length||i.some(zicht) }
    return true }catch(e){ return true }
}
function opgaveOverslaan(){
  const it=Q.it; _overslaan++;
  try{ if(typeof SJ!=='undefined'&&SJ.blok&&!SJ.blok.includes(it.ld+'|'+it.vorm)) SJ.blok.push(it.ld+'|'+it.vorm) }catch(e){}
  try{ event({t:'item',sj:it.ld+'|'+it.vorm,ld:it.ld,vorm:it.vorm,niv:it.niv,skip:true,render:false}) }catch(e){}
  if(_overslaan>5){ _overslaan=0; melding('Deze opgave kon niet worden getoond. Probeer het zo nog eens.'); return go('home') }
  if(SES.soort==='oefen'){ if(SES.vormen&&SES.vormen.length) SES.vormen.pop(); if(SES.tw&&SES.tw.length) SES.tw.pop(); return setTimeout(volgendeItem,0) }   // niet getoond: telt niet mee
  // instap of toets: vervang door een opgave van hetzelfde niveau (liefst hetzelfde domein), open of meerkeuze
  const zelfde=LDS.filter(l=>l.niv===it.niv&&l.id!==it.ld&&l.dom===it.dom), kand=zelfde.length?zelfde:LDS.filter(l=>l.niv===it.niv&&l.id!==it.ld);
  let nieuw=null; for(const l of shuffle(kand)){ try{ nieuw=maakItem(l.id,{trede:3,vorm:l.antw?'open':'mc',bron:it.bron}); break }catch(e){} }
  if(!nieuw){ melding('Deze opgave kon niet worden getoond.'); return go('home') }
  if(SES.soort==='instap') SES.blok[SES.bi]=nieuw; else if(SES.items) SES.items[SES.i]=nieuw;
  setTimeout(()=>toonItem(nieuw),0);
}
// Enter is geen keuze: de leerling kiest zelf Zeker of Gok (anders klopt "Zeker én fout" niet)
function enterGedrukt(){
  if(!Q||Q.klaar) return; if(Q.it.vorm==='faded1'||Q.it.vorm==='v3') return indienen(null);
  const k=$$('.zekerknop,.gokknop'); k.forEach(b=>{ b.classList.toggle('pols',false); void b.offsetWidth; b.classList.add('pols') }); if(k[0]) k[0].focus();
  melding('Kies <b>! Zeker</b> of <b>? Gok</b>.',2500);
}
function stopSessie(){
  if(SES&&SES.soort==='toets'&&!confirm('Wil je stoppen met de toets? Je antwoorden tellen dan niet.')) return;
  if(SES&&SES.soort==='instap'&&!confirm('Wil je stoppen met de instaptoets? Je kunt hem later opnieuw starten.')) return;
  try{ if(Q&&!Q.klaar&&Q.it&&Q.t0&&Date.now()-Q.t0>15000) itemEvent(Q.it,{},true) }catch(e){}   // gestopt midden in een opgave = overgeslagen
  bewaar(); go(S.niv?'home':'instapIntro');
}

function indienen(zeker){
  if(!Q||Q.klaar) return;
  const it=Q.it;
  if(it.vorm==='v3') return v3Stap();
  if(!heeftAntwoord()){ melding(leegMelding()); return }
  Q.klaar=true; const res=nakijk(); res.zeker=zeker; Q.res=res;
  if(Q.hint){ res.metHint=true; res.zeker1=Q.hint.zeker }
  // Hintladder (oefenen, open vraag): bij de eerste fout eerst een hint en nog één poging, pas daarna de uitwerking.
  if(!res.goed&&!Q.hint&&hintMogelijk(it)) return toonHint(it,res);
  $$('#qbody input,#qbody select,#qbody textarea').forEach(x=>x.disabled=true);
  if(it.vorm==='sab'&&res.goed) S.sabGoed=(S.sabGoed||0)+1;
  try{ if(!Q.hint) itemEvent(it,res) }catch(e){}   // na een hint geen tweede event: de eerste poging ging al als item mee (toonHint)
  if(SES.soort==='instap') return instapAntwoord(res);
  if(SES.soort==='toets'){ SES.res.push(res.goed); SES.antw.push({it,res}); SES.i++; return volgendeItem() }
  // oefenen: verwerken + feedback
  onthoudBegin(it); verwerk(it,res);
  if(it.bron!=='spiegel'){ if(!it.tussen) SES.res.push(res.goed); SES.recent.push(it.ld) }
  toonFeedback(it,res);
}
// ---------- hintladder ----------
// Stap 1: een hint (de denkfout die bij het antwoord past, of de eerste stap van de uitwerking zonder uitkomst) en nog één
// poging. Stap 2 (weer fout): de gewone feedback met model en uitwerking. Goed na een hint telt als invulsom en de
// opgave komt terug in de foutenbank. De itemanalyse gebruikt alleen de eerste poging.
function hintMogelijk(it){ const ld=LD[it.ld]; return SES&&SES.soort==='oefen'&&it.vorm==='open'&&it.trede===3&&it.bron!=='spiegel'&&!!ld.stappen }
function hintTekst(it,res){
  const ld=LD[it.ld];
  if(res.fb&&res.mis&&res.mis!=='eenheid') return `<p><b>Je antwoord past bij een bekende denkfout.</b> ${res.fb}</p>`;
  if(res.fb) return `<p>${res.fb}</p>`;
  let st=[]; try{ st=ld.stappen(it.v) }catch(e){}
  const eerste=st.find(x=>x&&x[0]); if(!eerste) return '';
  return `<p><b>Hint · begin zo:</b> ${String(eerste[0]).replace(/\{\?\}/,'…')}</p>`;
}
function toonHint(it,res){
  try{ itemEvent(it,res) }catch(e){}
  Q.hint={zeker:res.zeker,gegeven:res.gegeven}; Q.klaar=false;
  const h=hintTekst(it,res)||'<p>Lees de vraag nog eens rustig. Welke regel hoort hierbij?</p>';
  $('#qfb').innerHTML=`<div class="fb hint" role="status"><b>Nog niet goed. Probeer het nog één keer.</b>${h}</div>`;
  const a=$('#antw'); if(a){ a.value=''; a.focus() }
  try{ woordenMarkeren($('#qfb')) }catch(e){}
}
const goedUitlegHtml = (it,kl) => { const u=it.vorm!=='sab'&&LD[it.ld].goedUitleg?LD[it.ld].goedUitleg(it.v,it):''; return u?`<p${kl}>${u}</p>`:'' };
function toonFeedback(it,res){
  const fb=$('#qfb'), kn=$('#qknoppen');
  if(res.goed){
    const extra = res.metHint?'Goed! Met de hint lukte het. Deze opgave komt later nog eens terug, dan zonder hint.': it.bron==='spiegel'?'Het kwartje is gevallen. 👍': it.vorm==='faded1'?(jongVoorbeeld(it.ld)&&ldS(it.ld).t1r?'Goed zo. Nog één voorbeeld, dan jij.':'Precies. Nu ga je het zelf proberen.'): res.zeker===false?'Goed! Je gokte, maar het klopte. Volgende keer durf je vast "Zeker".':it.niv<=4?['Goed zo! ⭐','Knap gedaan! 🌟','Top, helemaal goed! ⭐'][Math.floor(Math.random()*3)]:'Goed!';
    fb.innerHTML=`<div class="fb goed"><b>${extra}</b>${res.fb&&it.vorm==='sab'?`<p>${res.fb}</p>`:''}${goedUitlegHtml(it,' class="klein"')}${herhaalInfo(it,res)}${uitwerkingHtml(it)?`<details><summary>Bekijk de uitwerking</summary>${uitwerkingHtml(it)}</details>`:''}</div>`;
    kn.innerHTML=`<button class="knop" onclick="naVraag()">Volgende →</button>`;
  } else {
    const zf=res.zeker===true&&it.bron!=='spiegel'?`<p class="zf">Je was zeker, maar het was fout. Juist deze vraag komt extra vaak terug.</p>`:'';
    fb.innerHTML=`<div class="fb fout"><b>Nog niet goed.</b>${res.fb?`<p>${res.fb}</p>`:''}${!['sab','faded1','koppel','volgorde'].includes(it.vorm)&&res.juist?`<p>Het goede antwoord is <b>${esc(res.juist)}</b>${/[.?!]$/.test(res.juist)?'':'.'}</p>`:''}${goedUitlegHtml(it,'')}${zf}${herhaalInfo(it,res)}</div>
      <div class="anders"><span class="eyebrow" style="color:var(--knop)">Andere uitleg</span>${andersHtml(it)}${uitwerkingHtml(it)?`<details ${it.vorm==='faded1'?'':'open'}><summary>Uitwerking stap voor stap</summary>${uitwerkingHtml(it)}</details>`:''}</div>`;
    // spiegelvraag alvast maken: zou het de derde meerkeuzevraag op rij worden en kan dit leerdoel niets anders, dan geen spiegelvraag maar Volgende
    let sp=null; if(it.bron!=='spiegel'&&it.vorm!=='faded1'&&!it.tussen){ for(let p=0;p<5;p++){ let x=null; try{ x=afgewisseld(spiegelVan(it)) }catch(e){} if(x&&!rondeTweeling(x)){ sp=x; break } } } Q.spiegel=sp; Q.spiegelVan=null;   // ook een spiegelvraag is geen tweeling van wat al geweest is
    const spiegel = it.bron!=='spiegel' && it.vorm!=='faded1' && !!sp && !(sp.vorm==='mc'&&tweeKeerMc());
    if(!spiegel&&sp&&SES&&SES.soort==='oefen') SES.spiegelLater=it;   // zou het de derde meerkeuzevraag op rij worden: na de volgende vraag met een andere vorm alsnog aanbieden
    kn.innerHTML = spiegel?`<button class="knop" onclick="naarSpiegel()">Probeer een spiegelvraag →</button>`:`<button class="knop" onclick="naVraag()">Volgende →</button>`;
    if(it.bron==='spiegel'){   // frustratie-noodrem: niet nog een keer dezelfde stap, eerst weer succes
      const f=S.fb[it.ld]; if(SES.soort==='oefen') SES.noodrem=it.ld;
      fb.insertAdjacentHTML('beforeend',`<p class="noodrem">Deze is nog even lastig, en dat is helemaal normaal. ${f&&f.geparkeerd?'We parkeren hem: over 2 dagen komt hij terug in je foutenbank.':'Je oefent dit onderdeel later nog eens.'} Nu eerst iets wat je al goed kunt.</p>`) }
  }
  // uitgestelde spiegelvraag: na een vraag met een andere vorm alsnog aanbieden (keuring 16)
  if(SES&&SES.soort==='oefen'&&SES.spiegelLater&&SES.spiegelLater!==it&&it.vorm!=='mc'&&!kn.querySelector('.spiegelknop')&&!/naarSpiegel/.test(kn.innerHTML)){ const oud=SES.spiegelLater; SES.spiegelLater=null;
    let sp2=null; for(let p=0;p<5&&!sp2;p++){ let x=null; try{ x=spiegelVan(oud) }catch(e){} if(x&&!rondeTweeling(x)) sp2=x }
    if(sp2){ Q.spiegel=sp2; Q.spiegelVan=oud; kn.insertAdjacentHTML('afterbegin',`<button class="knop zacht spiegelknop" onclick="naarSpiegel()">Spiegelvraag van daarnet →</button> `) } }
  try{ meldKnop(it,res) }catch(e){}
  try{ woordenMarkeren(fb) }catch(e){}
  fb.setAttribute('tabindex','-1'); fb.classList.add('schermfocus'); try{ fb.focus({preventScroll:true}) }catch(e){}   // Zeker en Gok zijn weg: anders valt de focus terug naar het begin
  fb.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function naarSpiegel(){ const vorig=Q.spiegelVan||Q.it; const sp=Q.spiegel||afgewisseld(spiegelVan(vorig)); vormGetoond(sp); if(SES&&SES.soort==='oefen'){ (SES.tw=SES.tw||[]).push(tweelingSleutels(sp)); if(SES.tw.length>RONDE_TW) SES.tw.shift() } Q={it:sp,keuze:null,klaar:false,vorigeFout:vorig.key}; go('quiz') }
function naVraag(){
  SES.i=SES.res.length;
  if(checkVastgelopen()) melding('Dit gaat nog lastig. Bij een paar onderdelen krijg je weer eerst een uitgewerkt voorbeeld.',5000);
  if(checkNiveauOmlaag()){ S.omlaagMelding=true; bewaar(); melding('We gaan een niveau terug om de basis sterker te maken.',5000); return go('home') }
  volgendeItem();
}
function eindeSessie(){
  oefenActief=false; planSync(800,true); try{ opdrachtBijwerken() }catch(e){} const g=SES.res.filter(x=>x).length, n=SES.res.length; const niv=SES.ctx.niv;
  const nu=DOMEINEN.map(d=>domB(niv,d.id));
  const rijen=DOMEINEN.map((d,i)=>{ const v=SES.start.b[i], w=nu[i]; return w!==v?`<div class="minirij"><span>${d.kort}</span>${balk(w,d.k)}<b>${w}%</b><small class="${w>v?'plus':'min'}">${w>v?'+':''}${w-v}</small></div>`:'' }).join('');
  const open=toetsOpen(S.niv);
  go('uitslag',{html:`<div class="wrap smal"><div class="kaart mid"><div class="groot">${g/n>=.8?'🚀':g/n>=.5?'💪':'🧠'}</div><h2 style="margin-top:0">${g} van de ${n} goed</h2>
    <p class="zacht">${g/n>=.8?'Sterk gewerkt!':g/n>=.5?'Goed bezig. De fouten komen later terug in je foutenbank.':'Lastige ronde. Juist hiervan leer je het meest: je fouten komen terug met uitleg.'}</p>
    ${SES.alGehad?'<p class="zacht">Je hebt alle vragen van dit onderdeel gehad. Kies een ander onderdeel of oefen later nog eens.</p>':''}
    ${rijen?`<div style="text-align:left;margin:18px 0">${rijen}</div>`:''}
    ${ditKunJeNuHtml()}
    ${SES.ctx.les?lesNaOefenHtml(SES.ctx.les):''}
    ${open?`<div class="kaart melden"><b>Alle domeinen staan op 80% of meer.</b> Je mag de niveautoets van Niveau ${S.niv} maken.</div>`:''}
    <div class="voet" style="justify-content:center"><button class="knop zacht" onclick="go('home')">Naar dashboard</button>${open?`<button class="knop" onclick="go('toetsIntro',{niv:${S.niv}})">Naar de niveautoets</button>`:`<button class="knop" onclick="startOefen(SES.ctx)">Nog een ronde</button>`}</div></div></div>`});
}

// ---------- drie antwoorden vergelijken ----------
function v3Stap(){
  const it=Q.it; Q.v3fase=(Q.v3fase||0)+1;
  if(Q.v3fase===1){
    if(($('#eigen').value||'').trim().length<5){ Q.v3fase=0; melding('Schrijf eerst kort je eigen aanpak op.'); return }
    $('#eigen').disabled=true; const a=[it.v3.goed,it.v3.bijna,it.v3.fout];
    $('#v3deel2').hidden=false; $('#v3deel2').innerHTML=`<label class="label">Stap 2 · Beoordeel deze drie antwoorden</label>${it.v3volg.map((k,j)=>`<div class="v3ant"><p>${a[k]}</p><div class="segment" data-j="${j}">${['Goed','Bijna goed','Fout'].map((t,x)=>`<button onclick="kiesV3(${j},${x})" data-x="${x}">${t}</button>`).join('')}</div></div>`).join('')}`;
    $('#kCheck').textContent='Controleer'; return;
  }
  if(Q.v3fase===2){
    Q.v3k=Q.v3k||{}; if(Object.keys(Q.v3k).length<3){ Q.v3fase=1; melding('Beoordeel alle drie de antwoorden.'); return }
    const goed=it.v3volg.every((k,j)=>Q.v3k[j]===k);
    $$('.segment').forEach(s=>{ const j=+s.dataset.j; $$('button',s).forEach(b=>{ const x=+b.dataset.x; if(x===it.v3volg[j]) b.classList.add('goed'); else if(x===Q.v3k[j]) b.classList.add('fout'); b.disabled=true }) });
    Q.v3goed=goed;
    $('#qfb').innerHTML=`<div class="fb ${goed?'goed':'fout'}"><b>${goed?'Je hebt alle drie goed beoordeeld.':'Niet alle beoordelingen kloppen. Kijk naar de groene vakjes.'}</b><p><b>Kijkwijzer</b></p><ul>${it.v3.kijkwijzer.map(k=>`<li>${k}</li>`).join('')}</ul></div>
      <label class="label">Stap 3 · Vergelijk met jouw aanpak. Hoe was die?</label><div class="segment" id="zelf">${['Goed','Bijna goed','Nog niet goed'].map((t,x)=>`<button onclick="Q.zelf=${x};$$('#zelf button').forEach((b,i)=>b.classList.toggle('kies',i===${x}))">${t}</button>`).join('')}</div>`;
    $('#kCheck').textContent='Afronden'; return;
  }
  if(Q.zelf==null){ Q.v3fase=2; melding('Kies hoe jouw eigen aanpak was.'); return }
  Q.klaar=true; const res={goed:Q.v3goed,zeker:null,gegeven:'Eigen aanpak: '+['goed','bijna','nog niet'][Q.zelf]+' · '+($('#eigen').value||'').slice(0,120),juist:'',mis:''};
  try{ itemEvent(it,res) }catch(e){}
  if(SES.soort==='toets'){ SES.res.push(res.goed); SES.antw.push({it,res}); SES.i++; return volgendeItem() }
  onthoudBegin(it); verwerk(it,res); if(!it.tussen) SES.res.push(res.goed); SES.recent.push(it.ld);
  $('#qknoppen').innerHTML=`<button class="knop" onclick="naVraag()">Volgende →</button>`;
}
function kiesV3(j,x){ Q.v3k=Q.v3k||{}; Q.v3k[j]=x; $$(`.segment[data-j="${j}"] button`).forEach(b=>b.classList.toggle('kies',+b.dataset.x===x)) }

// ---------- opstart ----------
function start(){
  laad();
  if(S&&S.rustig) document.body.classList.add('rustig');
  if(location.hash==='#docent') return go('docentLogin');
  if(location.hash==='#kerndoelen') return go('kerndoelen');
  if(gezinOpstart()) return;
  if(location.hash==='#installeren') return go('installeren');
  // gewone browser zonder account: ?test=1 = gratis instaptoets (eerst groep kiezen); zonder ?test=1 na een demo of
  // instaptoets weer de uitlegpagina. Het startscherm van de app (OPN_SCHIL) regelt dit zelf in opnapp.js.
  // ook in het startscherm: een Gast van de gratis instaptoets neemt zonder ?test=1 de site niet meer over (zoals N&T)
  if(S&&S.opnTest&&!/[?&]test=1/.test(location.search)){ OPN_TEST=false; try{ sessionStorage.removeItem('opn-test') }catch(e){} S=null; return go('welkom') }
  if(!OPN_SCHIL&&!(S&&S.naam&&!S.demo)){
    if(/[?&]test=1/.test(location.search)) return OPN_VAK.test.start();
    if(S&&S.demo&&!location.hash) return go('welkom');
  }
  if(!S||!S.naam) return go(location.hash==='#inloggen'?'inloggen':'welkom');
  // één keer kiezen in de app: de groep uit de app wint van een oude groep in dit vak (alleen de groep, nooit het niveau).
  // Bij een gekoppeld account (ouder, school of pilot) blijft de groep van de server leidend.
  if(S&&S.klas&&!S.gezin&&!S.school&&!S.pilot&&!S.srv&&klasVanApp()&&S.klas!==klasVanApp()){ S.klas=klasVanApp(); bewaar() }
  if(!KLASSEN.includes(S.klas)&&true) return go('klasKiezen');
  if(!S.niv) return go('instapIntro');
  go('home'); planSync(1500); setTimeout(()=>{ try{ haalSjablonen() }catch(e){} },2500);
}

// Rustige modus (dyslexie, prikkelgevoelig): meer ruimte, rustiger beeld, geen bewegingen, 50% extra tijd bij oefentoetsen.
function zetRustig(aan){ S.rustig=aan; bewaar(false); document.body.classList.toggle('rustig',aan); melding(aan?'Rustige modus staat aan.':'Rustige modus staat uit.'); if(scherm==='account') go('account') }

// ===== Thuis met ouderaccount (ouderabonnement) =====
// De ouder maakt op op-niveau.nl (account) een koppelcode. Op het apparaat van het kind vult het kind (of de ouder) die code in,
// of opent de link …/?koppel=ABCD-EFGH. Daarna slaat de app de voortgang op in de ouderomgeving (Supabase, EU) in plaats
// van in de Google Sheet. Het kind heeft geen e-mailadres of wachtwoord nodig.
// GEZIN.url = de ouderomgeving (Supabase-project Op Niveau, EU). Leeg maken = in de app niets meer van te zien.
const GEZIN = { url:(typeof window!=='undefined'&&window.GEZIN_URL)||'https://pgdnappzbdlukhtjpkhk.supabase.co', portaal:'https://op-niveau.nl/account.html' };
const GEZIN_APP = 'economie';   // product in het ouderplatform (Supabase)
// Codevelden (data-code="aantal groepen van 4"): hoofdletters vanzelf, het streepje komt vanzelf, plakken van een hele code werkt ook.
if (typeof document !== "undefined") document.addEventListener('input', e => {
  const el = e.target, n = el && el.dataset ? +el.dataset.code : 0; if (!n) return;
  const max = n * 4, schoon = t => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  let ruw = el.value;
  // geplakt met tekst eromheen (bijvoorbeeld "Accountcode: ABCD-EFGH-…")? Pak dan alleen de code.
  if (schoon(ruw).length > max) { const m = ruw.toUpperCase().match(new RegExp('[A-Z0-9]{4}(?:[-\\s]?[A-Z0-9]{4}){' + (n - 1) + '}')); if (m) ruw = m[0]; }
  const pos = el.selectionStart == null ? ruw.length : el.selectionStart, aanEind = pos >= el.value.length;
  const s = schoon(ruw).slice(0, max), voor = Math.min(schoon(el.value.slice(0, pos)).length, s.length);
  let v = (s.match(/.{1,4}/g) || []).join('-');
  if (s.length && s.length % 4 === 0 && s.length < max && !String(e.inputType || '').startsWith('delete')) v += '-';
  if (v === el.value) return;
  el.value = v;
  const p = aanEind ? v.length : voor + Math.floor(Math.max(voor - 1, 0) / 4);
  try { el.setSelectionRange(p, p); } catch (_) {}
});
const gezinUrl = ()=>GEZIN.url?GEZIN.url.replace(/\/$/,'')+'/functions/v1/app?app='+GEZIN_APP:'';
const GEZIN_SCHOON = c=>String(c||'').toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,12);
// iPad/iPhone in Safari (niet vanaf het beginscherm)
const GEZIN_IOS_SAFARI = (()=>{ try{ const ua=navigator.userAgent||'', ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  return ios&&!OPN_APP&&!(navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)) }catch(e){ return false } })();
// Economie komt op op-niveau.nl/economie/: het koekje met de koppelcode geldt alleen in die map, niet voor de rest van op-niveau.nl
const GEZIN_PAD = (()=>{ try{ return location.pathname.replace(/[^/]*$/,'')||'/' }catch(e){ return '/' } })();
const GEZIN_KOPPEL = (()=>{ try{
  const uitLink=GEZIN_SCHOON(new URLSearchParams(location.search).get('koppel'));
  if(uitLink&&GEZIN_IOS_SAFARI){
    // Koppellink geopend in Safari op de iPad: zonder manifest neemt iOS bij "Zet op beginscherm" dit adres (met de code) als startadres.
    // Zo koppelt de app op het beginscherm zichzelf bij de eerste keer openen. Als reserve bewaren we de code ook 7 dagen in een cookie.
    document.querySelectorAll('link[rel="manifest"]').forEach(l=>l.remove());
    document.cookie='opn-koppel='+uitLink+';max-age=604800;path='+GEZIN_PAD+';SameSite=Lax;Secure';
  }
  if(uitLink) return uitLink;
  const m=GEZIN_IOS_SAFARI?null:document.cookie.match(/(?:^|;\s*)opn-koppel=([A-Z0-9-]{8,12})/);
  return m?GEZIN_SCHOON(m[1]):'';
}catch(e){ return '' } })();
// Koppelen in één keer: het startscherm op op-niveau.nl geeft de apparaatsleutel van dit vak mee in het #-deel (#opnk=id.sleutel).
// Is dit apparaat nog niet gekoppeld, dan haalt het vak daarmee naam, groep en voortgang op. De sleutel verloopt niet.
let GEZIN_SLEUTEL = (()=>{ try{
  const m=/[#&]opnk=([0-9a-fA-F-]{8,40})\.([A-Za-z0-9_-]{16,100})/.exec(decodeURIComponent(location.hash||''));
  if(!m) return null;
  try{ history.replaceState(null,'',location.pathname+location.search) }catch(e){}
  return {i:m[1],t:m[2]};
}catch(e){ return null } })();
function gezinKoekjeWeg(){ try{ document.cookie='opn-koppel=;max-age=0;path='+GEZIN_PAD+';SameSite=Lax;Secure' }catch(e){} }
// opstart met een koppelcode (uit de link of het cookie): al gekoppeld → negeren; anders koppelen (op de iPad in Safari eerst naar het beginscherm)
function gezinOpstart(){
  if(!(GEZIN_KOPPEL||GEZIN_SLEUTEL)||!GEZIN.url) return false;
  // Demo voor scholen: "Opnieuw beginnen" op het startscherm geeft ?opnieuw=1 mee. Alleen bij een proefleerling van een democode
  // (S.demoAcc, of de bijnaam Demo die de server daar altijd geeft) begint dit vak dan met een nieuwe proefleerling.
  if(GEZIN_KOPPEL&&/[?&]opnieuw=1/.test(location.search)&&S&&S.gezin&&(S.demoAcc||S.naam==='Demo')){ try{ [KEY,KEY+'-reserve',OUTBOX,SYNC_KEY].forEach(k=>localStorage.removeItem(k)) }catch(e){} S=null }
  if(S&&S.gezin&&S.id&&!gezinIsOntkoppeld()){ gezinKoekjeWeg(); if(opnNaKoppelen()) return true; try{ if(location.search) history.replaceState(null,'',location.pathname) }catch(e){} return false }
  go('gezinKoppel');
  if(!gezinEerstBeginscherm()) setTimeout(()=>{ if(scherm==='gezinKoppel'&&$('#gzCode')) gezinStart() },60);
  return true;
}
// Mag dit kind nu oefenen? De server stuurt bij elke opslag mee tot wanneer het abonnement loopt (inclusief coulance).
function gezinToegang(){ if(!S||!S.gezin) return true; const t=S.toegang; if(!t) return true; return t.ok!==false&&(!t.tot||Date.now()<t.tot) }
function gezinBlok(naam){ return S&&S.gezin&&!gezinToegang()&&!['gezinGesloten','account','welkom','inloggen','gezinKoppel','docentLogin'].includes(naam)?'gezinGesloten':naam }
// na elke opslag: de server meldt de stand van het abonnement
// de server kent dit apparaat niet meer: ontkoppeld door de ouder, of het account is verwijderd
function gezinIsOntkoppeld(){ return !!(S&&S.gezin&&S.toegang&&S.toegang.status==='ontkoppeld') }
function gezinOntkoppeld(){ if(!S||!S.gezin) return; S.toegang={ok:false,tot:0,status:'ontkoppeld'}; try{ localStorage.setItem(KEY,JSON.stringify(S)); localStorage.removeItem(OUTBOX) }catch(e){} syncStatus='ok'; syncFout=''; if(scherm!=='quiz') go('gezinGesloten') }
function gezinStand(t){ if(!S||!S.gezin||!t) return; const was=gezinToegang(); S.toegang={ok:!!t.ok,tot:t.tot||0,status:t.status||''}; try{ localStorage.setItem(KEY,JSON.stringify(S)) }catch(e){}
  if(was&&!gezinToegang()&&scherm!=='quiz') go('gezinGesloten'); else if(!was&&gezinToegang()&&scherm==='gezinGesloten') go(S.niv?'home':'instapIntro') }
// iPad/iPhone in de browser: de app op het beginscherm heeft een eigen geheugen, los van Safari.
// Daarom eerst op het beginscherm zetten en dan in die app koppelen, anders moet het twee keer.
function gezinEerstBeginscherm(){ if((typeof OPN_TERUG!=='undefined'&&OPN_TERUG)||(typeof OPN_SCHIL!=='undefined'&&OPN_SCHIL)) return false; try{ const a=apparaat(); return (a==='ios'||a==='ios-ander')&&!alsApp() }catch(e){ return false } }
function gezinBeginschermUitleg(){
  return `<div class="kaart" id="gzIos" style="border:2px solid var(--knop)"><h3 style="margin-top:0">📲 Zet ${esc(INST_APP)} op je beginscherm</h3>
   <ol class="inststappen"><li>Tik op het deel-icoon ${INST_DEEL} en kies <b>Zet op beginscherm</b> ${INST_PLUS}, daarna <b>Voeg toe</b>.</li>
   <li>Open ${esc(INST_APP)} vanaf het beginscherm. De app koppelt dan vanzelf. Je hoeft niets te typen.</li></ol>
   ${GEZIN_KOPPEL?`<p class="klein zacht">Vraagt de app toch om een code? Typ dan <b style="letter-spacing:1px">${esc(GEZIN_KOPPEL)}</b>. De code werkt 7 dagen, één keer.</p>`:''}</div>`;
}
async function gezinStart(){
  const sl=GEZIN_SLEUTEL, code=sl?'':$('#gzCode').value.trim();
  if(!sl&&code.replace(/[^A-Za-z0-9]/g,'').length!==8){ melding('Een koppelcode heeft 8 tekens, bijvoorbeeld ABCD-EFGH.'); return }
  if(S&&S.id&&!S.gezin&&!S.demo&&!confirm('Op dit apparaat staat al een account van '+S.naam+'. Dat wordt vervangen door het account van je ouder. Doorgaan?')) return;
  const btn=$('#gzStart'); btn.disabled=true; btn.textContent='Bezig…';
  try{ const url=gezinUrl(), j=await api('koppel',sl?{id:sl.i,token:sl.t}:{code},url);
    S=j.staat?Object.assign(nieuweStaat(),migreer(j.staat)):nieuweStaat();
    Object.assign(S,{id:j.id,code:j.code,naam:j.naam,klas:j.klas,srv:url,gezin:true,demoAcc:!!j.demo,toegang:j.toegang?{ok:!!j.toegang.ok,tot:j.toegang.tot||0}:null});
    // demo voor scholen: de proefleerling zit in de groep die op het startscherm is gekozen (?groep=3..8), anders groep 6
    if(j.demo&&globalThis.OPN_GROEP>=3&&globalThis.OPN_GROEP<=8) S.klas='groep '+globalThis.OPN_GROEP;
    try{ localStorage.removeItem(SYNC_KEY); localStorage.removeItem(OUTBOX) }catch(e){}
    if(j.steun&&typeof steunVanServer==='function') steunVanServer(j.steun);
    bewaar(false); if(typeof hulpstandToepassen==='function') hulpstandToepassen(); gezinKoekjeWeg(); try{ history.replaceState(null,'',location.pathname) }catch(e){}
    if(opnNaKoppelen()) return;
    melding((j.staat?'Welkom terug, ':'Welkom, ')+esc(j.naam)+'!'); go(S.niv?'home':'instapIntro'); planSync(1500,true);
  }catch(e){ GEZIN_SLEUTEL=null; btn.disabled=false; btn.textContent='Koppelen'; if(navigator.onLine!==false) gezinKoekjeWeg(); melding(esc(e.message),6000)
    // de melding verdwijnt na een paar seconden; de uitleg op het scherm blijft staan (geen "Even geduld" meer)
    const u=$('#gzUitleg'); if(u){ u.className='melden'; u.innerHTML='<b>Koppelen lukte niet.</b> '+esc(e.message)+' Vraag je ouder om een nieuwe koppellink, of typ hieronder een nieuwe code.' } }
}
Object.assign(SCHERMEN,{
gezinKoppel(){
  return `<div class="wrap" style="max-width:600px"><div class="kaart">
   <span class="eyebrow" style="color:var(--knop)">Thuis met ouderaccount</span><h2 style="margin-top:6px">Koppel dit apparaat</h2>
   ${gezinEerstBeginscherm()?gezinBeginschermUitleg():''}
   <p id="gzUitleg">${gezinEerstBeginscherm()?'Liever gewoon hier in de browser oefenen? Dat kan ook: koppel dan hieronder.':(GEZIN_KOPPEL||GEZIN_SLEUTEL)?'Even geduld, we koppelen dit apparaat…':'Je ouder of verzorger maakt op op-niveau.nl een koppelcode voor jou. Vul die hier in.'}</p>
   <label class="label" for="gzCode">Koppelcode</label><input type="text" id="gzCode" data-code="2" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABCD-EFGH" maxlength="30" style="font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.1em;text-transform:uppercase" onkeydown="if(event.key==='Enter')gezinStart()" value="${esc(GEZIN_KOPPEL)}">
   <div class="voet"><button class="knop vol${gezinEerstBeginscherm()?' zacht':''}" id="gzStart" onclick="gezinStart()">${gezinEerstBeginscherm()?'Toch hier in de browser koppelen':'Koppelen'}</button></div>
   <p class="klein zacht">Nog geen code? Je ouder maakt die op ${OPN_APP?'op-niveau.nl':`<a href="${esc(GEZIN.portaal)}" target="_blank" rel="noopener">op-niveau.nl</a>`}. Een code werkt één keer en 7 dagen lang.</p></div>
   <p class="mid"><a href="#" onclick="go('inloggen');return false">Terug</a></p></div>${VOET()}`;
},
gezinGesloten(){
  const st=(S&&S.toegang&&S.toegang.status)||'';
  if(st==='ontkoppeld') return `<div class="wrap" style="max-width:600px"><div class="kaart mid"><div class="groot">🔌</div>
   <h2 style="margin-top:0">Dit apparaat is niet meer gekoppeld</h2>
   <p>Je ouder of verzorger heeft dit apparaat losgekoppeld of het account gestopt. Wil je weer oefenen? Vraag je ouder om een nieuwe koppellink van op-niveau.nl en open die op dit apparaat.</p>
   <div class="voet" style="justify-content:center"><button class="knop" onclick="go('gezinKoppel')">Ik heb een nieuwe code</button></div></div></div>${VOET()}`;
  return `<div class="wrap" style="max-width:600px"><div class="kaart mid"><div class="groot">⏸️</div>
   <h2 style="margin-top:0">Even pauze</h2>
   <p>${st==='opgezegd'||st==='beeindigd'?'Het abonnement is gestopt.':'Het abonnement loopt op dit moment niet.'} Je voortgang is veilig bewaard. Vraag je ouder of verzorger om in te loggen op op-niveau.nl.</p>
   <div class="voet" style="justify-content:center"><button class="knop" onclick="sync().then(()=>{ if(gezinToegang()) go(S.niv?'home':'instapIntro'); else melding('Het abonnement loopt nog niet weer.') })">Opnieuw proberen</button>
   <a class="knop zacht" href="${esc(GEZIN.portaal)}" target="_blank" rel="noopener">Inloggen op op-niveau.nl</a></div></div></div>${VOET()}`;
},
});

// ===== Op school: leerlingen loggen in met de inlogcode van hun kaartje (scholenplatform van Op Niveau) =====
// Zelfde kaartje als bij Rekenen op Niveau: één code per leerling, voor elk vak dat de school gebruikt.
// Op de server staat van een leerling alleen een nummer in de groep; een voornaam die de leerling hier intypt, blijft op dit apparaat.
// Wat de leerkracht ziet (niveau, procent, oefendagen per vak) komt in het docentendashboard van Rekenen, bij "Alle vakken".
// Aan zodra het adres een school noemt (?school=KU). De server weigert netjes als de school Economie (nog) niet gebruikt.
const SCHOOL = (()=>{ try{ const s=new URLSearchParams(location.search).get('school')||(/\/dekerkuil\//.test(location.pathname)?'KU':''); return /^[A-Za-z]{2}$/.test(s||'')?s.toUpperCase():'' }catch(e){ return '' } })();
const PILOTS = { KU: { school:'Kindcentrum De Kerkuil' } };
const SCHOOL_AAN = !!SCHOOL || ((typeof window!=='undefined'&&'SCHOOL_AAN' in window)?!!window.SCHOOL_AAN:false);
const schoolUrl = ()=>SCHOOL_AAN&&GEZIN.url?GEZIN.url.replace(/\/$/,'')+'/functions/v1/school?app='+GEZIN_APP:'';

async function schoolInloggen(){
  const code=$('#sCode').value.trim();
  if(code.replace(/[^A-Za-z0-9]/g,'').length<10){ melding('Een inlogcode heeft 10 tekens, bijvoorbeeld ABCDE-FGHJK.'); return }
  if(S&&S.id&&!S.school&&!S.demo&&!confirm('Op dit apparaat staat al een account van '+S.naam+'. Dat wordt vervangen door je schoolaccount. Doorgaan?')) return;
  const btn=$('#sStart'); btn.disabled=true; btn.textContent='Bezig…';
  try{ const url=schoolUrl(), j=await api('activeer',{code},url);
    const eigenNaam=S&&S.school&&S.id===j.id&&S.eigenNaam?S.eigenNaam:'';
    S=j.staat?Object.assign(nieuweStaat(),migreer(j.staat)):nieuweStaat();
    Object.assign(S,{id:j.id,code:j.code,naam:eigenNaam||j.naam,eigenNaam,klas:j.klas,srv:url,klasinst:j.klasinst,school:{naam:String(j.school||''),klas:String(j.klasnaam||''),nr:String(j.naam||'')}});
    try{ localStorage.removeItem(SYNC_KEY); localStorage.removeItem(OUTBOX) }catch(e){}
    bewaar(false); melding('Welkom, '+esc(S.naam)+'!'); go(S.niv?'home':'instapIntro'); planSync(1500,true);
  }catch(e){ btn.disabled=false; btn.textContent='Inloggen'; melding(esc(e.message),6000) }
}
function schoolKaartHtml(){
  return `<div class="kaart"><span class="eyebrow" style="color:var(--knop)">Op school</span><h3 style="margin:6px 0 0">Ik heb een kaartje van school</h3>
   <p class="zacht" style="margin:6px 0 0;font-size:15px">Gebruik dezelfde inlogcode als bij Rekenen op Niveau. Daarmee kom je op elk apparaat terug bij je eigen voortgang.</p>
   <label class="label" for="sCode">Inlogcode</label><input type="text" id="sCode" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABCDE-FGHJK" maxlength="15" onkeydown="if(event.key==='Enter')schoolInloggen()">
   <div class="voet"><button class="knop vol" id="sStart" onclick="schoolInloggen()">Inloggen</button></div></div>`;
}
SCHERMEN.pilotWelkom=function(){
  const p=PILOTS[SCHOOL]||{};
  return `<div class="wrap smal"><h1>${esc(p.school||'Op school')}</h1><p class="zacht">Log in met de code op je kaartje.</p>${schoolKaartHtml()}</div>`;
};
// de leerling mag een voornaam kiezen; die blijft op dit apparaat en gaat nooit naar de server
function schoolEigenNaam(){
  const n=($('#sNaam')?$('#sNaam').value:'').trim().replace(/[<>"&'`\\]/g,'').replace(/\s+/g,' ').slice(0,20);
  S.eigenNaam=n; S.naam=n||S.school.nr; bewaar(false); melding(n?'Opgeslagen op dit apparaat.':'Je naam staat weer op je nummer.'); go('account');
}
function schoolAccountHtml(){
  if(!S||!S.school) return '';
  return `<div class="kaart" style="margin-bottom:16px"><span class="eyebrow" style="color:var(--knop)">Schoolaccount</span>
   <p style="margin:6px 0">${esc(S.school.naam)} · ${esc(S.school.klas)} · ${esc(S.school.nr)}</p>
   <label class="label" for="sNaam">Hoe wil je heten in de app? (blijft op dit apparaat)</label><input type="text" id="sNaam" maxlength="20" value="${esc(S.eigenNaam||'')}" placeholder="${esc(S.school.nr)}">
   <div class="voet" style="justify-content:flex-start"><button class="knop zacht klein" onclick="schoolEigenNaam()">Opslaan</button></div>
   <p class="klein zacht">Inloggen op een ander apparaat? Gebruik de inlogcode van je kaartje. Kwijt? Vraag je leerkracht om een nieuwe.</p></div>`;
}

// © 2026 Op Niveau · De app installeren: op de iPad (Safari: Zet op beginscherm), Chromebook, Android en computer.
// Zelfde bestand in Rekenen op Niveau en Taal op Niveau. Geen tracking: alleen een vlag op het apparaat.
const INST={prompt:null,klaar:false};
const INST_APP=(document.querySelector('meta[name="apple-mobile-web-app-title"]')||{}).content||document.title;
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); INST.prompt=e; if(typeof scherm!=='undefined'&&scherm==='installeren') go('installeren') });
window.addEventListener('appinstalled',()=>{ INST.prompt=null; INST.klaar=true; if(typeof scherm!=='undefined'&&scherm==='installeren') go('installeren') });
// Geopend vanuit de Google Play-app (Trusted Web Activity start met ?bron=play): onthouden op dit apparaat,
// zodat de app daar geen betaalscherm toont (Google Play staat betalen buiten Play om niet toe).
(function(){ try{ const b=new URLSearchParams(location.search).get('bron'); if(b==='play') localStorage.setItem('opniveau-bron','play'); if(b==='web') localStorage.removeItem('opniveau-bron') }catch(e){} })();
function inStoreApp(){ try{ return OPN_APP||localStorage.getItem('opniveau-bron')==='play'||/^android-app:\/\//.test(document.referrer) }catch(e){ return false } }
function alsApp(){ return OPN_APP||INST.klaar||inStoreApp()||navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches) }
function apparaat(){
  const ua=navigator.userAgent||'';
  const ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);   // iPadOS doet zich voor als Mac
  if(ios) return /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)?'ios-ander':'ios';
  if(/CrOS/.test(ua)) return 'chromebook';
  if(/Android/.test(ua)) return 'android';
  return 'computer';
}
async function installeerNu(){
  if(!INST.prompt) return go('installeren');
  INST.prompt.prompt(); const k=await INST.prompt.userChoice.catch(()=>({})); INST.prompt=null;
  if(k&&k.outcome==='accepted'){ INST.klaar=true; melding(INST_APP+' staat nu bij je apps.') }
  go('installeren');
}
// korte link voor het welkomstscherm, het pilotscherm en Account (niet tonen als de app al geïnstalleerd is)
function installLink(){
  if(alsApp()) return '';
  const a=apparaat(), w=a==='ios'||a==='ios-ander'?'op je iPad of iPhone':a==='chromebook'?'op je Chromebook':a==='android'?'op je tablet of telefoon':'op je apparaat';
  return `<p class="zacht mid klein" style="margin-top:22px">📲 <a href="#" onclick="go('installeren');return false">Zet ${esc(INST_APP)} als app ${w}</a></p>`;
}
const INST_DEEL=`<svg viewBox="0 0 24 24" width="22" height="22" aria-label="deel-icoon" style="vertical-align:-5px"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11H6v9h12v-9h-2" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linejoin="round"/></svg>`;
const INST_PLUS=`<svg viewBox="0 0 24 24" width="22" height="22" aria-label="plus-icoon" style="vertical-align:-5px"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const INST_STAPPEN={
  ios:['iPad of iPhone (Safari)',[
    `Open deze pagina in <b>Safari</b>.`,
    `Tik op het deel-icoon ${INST_DEEL} (op de iPad rechtsboven, op de iPhone onderin). Zie je het niet? Tik dan eerst op de drie puntjes ⋯ naast het adres.`,
    `Scroll omlaag en kies <b>Zet op beginscherm</b> ${INST_PLUS}.`,
    `Laat de naam staan en tik op <b>Voeg toe</b>. Het icoon van ${'{APP}'} staat nu tussen je apps en opent zonder adresbalk.`]],
  'ios-ander':['iPad of iPhone (Chrome, Edge of Firefox)',[
    `Tik op het deel-icoon ${INST_DEEL} in de adresbalk of in het menu.`,
    `Kies <b>Zet op beginscherm</b> ${INST_PLUS}. Staat het er niet tussen? Open de pagina dan in <b>Safari</b> en volg de stappen voor Safari.`,
    `Tik op <b>Voeg toe</b>.`]],
  chromebook:['Chromebook',[
    `Klik rechts in de adresbalk op het installeer-icoon (een scherm met een pijltje), of open het menu ⋮ en kies <b>Casten, opslaan en delen › Pagina installeren</b> (soms heet het <b>App installeren</b>).`,
    `Klik op <b>Installeren</b>. ${'{APP}'} staat nu in je lijst met apps en kun je vastzetten op de plank.`,
    `Lukt het niet? Op een Chromebook van school kan de beheerder installeren hebben uitgezet. Je kunt de app gewoon in Chrome gebruiken.`]],
  android:['Android-tablet of telefoon',[
    `Open deze pagina in <b>Chrome</b>.`,
    `Tik op het menu ⋮ rechtsboven en kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b>.`,
    `Tik op <b>Installeren</b>. ${'{APP}'} staat nu tussen je apps.`]],
  computer:['Computer (Chrome of Edge)',[
    `Klik rechts in de adresbalk op het installeer-icoon, of open het menu en kies <b>App installeren</b> (Edge: <b>Apps › Deze site als app installeren</b>).`,
    `Klik op <b>Installeren</b>. Op een Mac met Safari: kies <b>Archief › Voeg toe aan Dock</b>.`]],
};
function instKaart(k,open){
  const [titel,stappen]=INST_STAPPEN[k];
  const lijst=`<ol class="inststappen">${stappen.map(s=>`<li>${s.split('{APP}').join(esc(INST_APP))}</li>`).join('')}</ol>`;
  return open?`<div class="kaart"><h2 style="margin-top:0">${titel}</h2>${lijst}</div>`:`<details class="kaart"><summary><b>${titel}</b></summary>${lijst}</details>`;
}
SCHERMEN.installeren=function(){
  const a=apparaat(), terug=S&&S.naam?'account':(typeof SCHOOL!=='undefined'&&SCHOOL?'pilotWelkom':'welkom');
  const kop=alsApp()?`<div class="kaart"><h2 style="margin-top:0">✓ ${esc(INST_APP)} staat als app op dit apparaat</h2><p style="margin:0">Je kunt hem openen via het icoon tussen je apps. Je voortgang blijft gewoon bewaard.</p></div>`
    :INST.prompt?`<div class="kaart mid"><h2 style="margin-top:0">Installeren met één klik</h2><p>Dit apparaat kan ${esc(INST_APP)} direct installeren.</p><div class="voet" style="justify-content:center"><button class="knop" onclick="installeerNu()">Installeer ${esc(INST_APP)}</button></div></div>`
    :instKaart(a,true);
  const rest=Object.keys(INST_STAPPEN).filter(k=>k!==a||alsApp()||INST.prompt);
  return `<div class="wrap smal"><div class="top"><button class="terug" onclick="go('${terug}')">← Terug</button><h1>Als app gebruiken</h1></div>
   <p class="zacht">Je hebt geen App Store of Play Store nodig. Zet ${esc(INST_APP)} op je beginscherm: dan opent hij met één tik, zonder adresbalk, en werkt hij ook als het internet even weg is.</p>
   ${kop}<h3 style="margin:22px 0 8px">Ander apparaat?</h3>${rest.map(k=>instKaart(k,false)).join('')}
   <p class="zacht klein" style="margin-top:18px"><b>Let op bij de iPad:</b> de app op je beginscherm heeft een eigen geheugen, los van Safari. Open de app na het installeren en log één keer in met je inlogcode van school, of met je leerling-ID en herstelcode. Je voortgang staat op de server en komt dan terug.</p></div>${VOET()}`;
};

// ===== Groep 3 t/m 6 (niveau 1–4): eerst tikken, dan zelf schrijven; voorlezen op niveau 1–2 =====
// Opbouw per leerdoel:  'tik'   – de eerste opgaven zijn meerkeuze (grote tegels om op te tikken), als het leerdoel dat heeft
//                       'typen' – daarna zelf schrijven (open vraag)
// Op niveau 1–2 wordt de opdracht vanzelf voorgelezen (uit te zetten).
function invoerStap(ld){
  if(!ld||ld.niv>4||typeof S==='undefined'||!S||!S.ld) return 'typen';
  const x=S.ld[ld.id]||{n:0,b:0};
  if(x.n<3) return 'tik';
  return 'typen';
}
const autoLezen = () => !!(S&&S.autoLees!==false);
function zetAutoLezen(aan){ S.autoLees=aan; bewaar(false); const b=$('#autoLeesKnop'); if(b){ b.textContent=aan?'🔊 Voorlezen: aan':'🔈 Voorlezen: uit'; b.classList.toggle('aan',aan) } if(!aan) try{ stopVoorlezen() }catch(e){} }

const _naRenderJong=naRender;
naRender=function(){
  _naRenderJong();
  try{
    const it=Q&&Q.it; if(!it||it.niv>4) return;
    { const k=$('.qkop'); if(k&&!$('#tempoKnop')) k.insertAdjacentHTML('beforeend',`<button class="rmknop ${leesLangzaam()?'aan':''}" id="tempoKnop" onclick="zetLeesLangzaam(!leesLangzaam())" title="Voorlezen nog langzamer of gewoon">${leesLangzaam()?'🐢 Langzaam':'🐇 Gewoon tempo'}</button>`); }
    const kop=$('.qkop'); if(kop&&!$('#autoLeesKnop')&&it.niv<=2) kop.insertAdjacentHTML('beforeend',`<button class="rmknop ${autoLezen()?'aan':''}" id="autoLeesKnop" onclick="zetAutoLezen(!autoLezen())">${autoLezen()?'🔊 Voorlezen: aan':'🔈 Voorlezen: uit'}</button>`);
    // niveau 1–2: de opdracht wordt vanzelf voorgelezen, uit te zetten met de knop
    if(it.niv<=2&&autoLezen()&&it.dom!=='L'&&!it.dictee){ stopVoorlezen(); setTimeout(()=>{ try{ if(!bezigMetVoorlezen()) voorlezen() }catch(e){} },350) }
  }catch(e){ console.warn(e) }
};

// ===== Automatische kwaliteitscontrole van opgaven (itemanalyse per opgavesjabloon) =====
// Een opgavesjabloon = leerdoel + vraagvorm (bv. "V4.terugrekenen|mc"). Na elke opgave stuurt de app
// een klein event naar de Sheet: goed/fout, Zeker/Gok, tijd, overgeslagen, en of de leerling sterk is.
// Code.gs telt alles op en zet sjablonen die slecht werken op "Geblokkeerd" (bv. bijna iedereen fout,
// vaak overgeslagen, of sterke leerlingen maken hem vaker fout dan zwakke). De app haalt die lijst op
// en biedt geblokkeerde sjablonen niet meer aan; sjablonen die goed werken krijgen vaker een beurt.
const SJ_KEY='econiveau-sjablonen';
let SJ=(()=>{ try{ const x=JSON.parse(localStorage.getItem(SJ_KEY)||'null'); if(x&&x.blok) return x }catch(e){} return {blok:[],sterk:[],kans:{},t:0} })();
const sjKey = (ld,vorm) => ld+'|'+vorm;
const sjGeblokkeerd = k => (SJ.blok.includes(k)&&!VRIJGEGEVEN.includes(k))||UITGEZET.includes(k);
// welke vormen mag maakItem kiezen? geblokkeerde eruit (behalve als er dan niets overblijft), sterke dubbel
function sjabloonFilter(ld,vs){
  const ok=vs.filter(v=>!sjGeblokkeerd(sjKey(ld.id,v))); const l=ok.length?ok:vs;
  return l.concat(l.filter(v=>SJ.sterk.includes(sjKey(ld.id,v)))).concat(l.filter(v=>kansGoed(ld,v)));
}
// Vuistregel (rapport 22-12 punt 4.1): oefenen werkt goed bij ongeveer 80% kans goed (richtwaarde, heuristiek; band 75-85%). De server geeft per sjabloon
// de p-waarde voor sterke en voor zwakke leerlingen (alleen groepsgetallen). Ligt de verwachte kans voor dit kind in die band,
// dan krijgt die vorm een extra beurt. Geen gegevens: alles blijft zoals het was.
const KANS_BAND = [75,85];
function kansGoed(ld,v){ const k=SJ.kans&&SJ.kans[sjKey(ld.id,v)]; if(!k) return false;
  const p=leerlingSterk({niv:ld.niv,dom:ld.dom})?k.s:k.z; return typeof p==='number'&&p>=KANS_BAND[0]&&p<=KANS_BAND[1] }
async function haalSjablonen(){
  if(!serverModus()||demoModus) return;
  if(Date.now()-(SJ.t||0)<6*36e5) return;          // hooguit eens per 6 uur
  try{ const j=await api('sjablonen',S&&S.gezin?{id:S.id,code:S.code}:{}); SJ={blok:j.blok||[],sterk:j.sterk||[],kans:j.kans&&typeof j.kans==='object'?j.kans:{},t:Date.now()}; localStorage.setItem(SJ_KEY,JSON.stringify(SJ)) }catch(e){ /* offline: laatste lijst blijft gelden */ }
}
// is de leerling sterk op dit onderdeel? (voor de discriminatie: maken sterke leerlingen hem vaker goed?)
const leerlingSterk = it => !!S&&(it.niv<(S.niv||1)||domB(it.niv,it.dom)>=DREMPEL);
function itemEvent(it,res,skip=false){
  if(!it||!S) return;
  const sec=Math.round((Date.now()-(Q&&Q.t0||Date.now()))/1000);
  if(['spiegel','herhaal','succes'].includes(it.bron)){ if(!skip) oefenTel(res); return }   // gekozen op zwakte of sterkte: geen eerlijke meting, wel meetellen voor de ouder
  event({t:'item',sj:sjKey(it.ld,it.vorm),ld:it.ld,vorm:it.vorm,niv:it.niv,soort:SES?SES.soort:'',goed:skip?null:!!res.goed,zeker:skip?null:res.zeker,skip:!!skip,sec:Math.min(sec,1800),sterk:leerlingSterk(it),bron:it.bron||'',...herhaalVelden(it),...itemExtra(it,res,skip)});
}
// Onthouden meten (rapport 22-12 §5.1): bij een herhalingsmoment ook de stap in het schema (h, 0-4) en het aantal dagen
// sinds de vorige keer (dg). Herhalingsmomenten komen omdat ze aan de beurt zijn, dus ze meten eerlijk hoeveel een kind onthoudt
// na 2, 7, 14, 30 en 60 dagen. Alleen getallen; opgeslagen bij het kind (gepseudonimiseerd), alleen als groepsgetal gerapporteerd.
function herhaalVelden(it){
  const x=it.bron==='onderhoud'&&S.ld&&S.ld[it.ld]; if(!x||!x.hd) return {};
  const h=x.h||0, vorige=x.hd-HERHAAL_DAGEN[h]*DAG; return {h,dg:Math.max(0,Math.round((Date.now()-vorige)/DAG))};
}
// Telsignaal voor het weekoverzicht van de ouder (23-12-2026): een beantwoorde vraag die NIET als t:'item' meegaat
// (herhaling, spiegel, succes) telt zo toch mee. Een tweede poging na een hint stuurt niets: de eerste ging al als item. Precies één van de twee per vraag, dus nooit dubbel.
// Los van de kwaliteitsmeting: zonder leerdoel, sjabloon of vraagcode.
function oefenTel(res){
  if(!S||!res) return;
  const sec=Math.round((Date.now()-(Q&&Q.t0||Date.now()))/1000);
  event({t:'oefen',goed:!!res.goed,sec:Math.max(0,Math.min(sec,1800))});
}
// Per losse vraag (sinds 11-12-2026): vraagcode, korte vraagtekst en bij een fout meerkeuze-antwoord de gekozen keuze.
// Zo ziet de maandcontrole welke losse vraag of afleider niet werkt. Alleen tekst uit de app zelf: wat een kind intypt gaat nooit mee.
function itemExtra(it,res,skip){
  const kaal=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  const x={vc:vraagCode(it)}, vt=kaal(it.vraag); if(vt) x.vt=vt.slice(0,120);
  if(!skip&&res&&!res.goed&&Array.isArray(it.opties)&&it.opties.some(o=>kaal(o.t)===kaal(res.gegeven))) x.kz=kaal(res.gegeven).slice(0,80);
  return x;
}

// ===== Twijfelvragen: melden, uitzetten en vervangen (zie KWALITEIT.md, punt 5) =====
// 1. Onder de feedback staat "Klopt deze vraag niet?". Een melding gaat als event mee met de gewone opslag.
// 2. De server zet een vraag automatisch uit als twee of meer kinderen hem melden, en een opgavesjabloon als de
//    cijfers slecht zijn (bijna iedereen fout, vaak overgeslagen, sterke leerlingen fout). De app haalt die lijst op.
// 3. Elke maand komt er een rapport (kwaliteit/rapporten/ in de repo rekentrainer). Claude kijkt elke twijfelvraag na,
//    vervangt hem door een betere en zet hem tot die tijd hieronder vast uit.
// Sleutels: 'leerdoel|vorm' (een hele opgavesjabloon) of 'vq:…' (één vraag, zie vraagCode).
const UITGEZET = [
];
// door de maandcontrole nagekeken en in orde bevonden: niet meer automatisch uitzetten
const VRIJGEGEVEN = [
];
// vaste code per vraag: vraagtekst + goed antwoord (de vraagtekst alleen is vaak gelijk, bv. "Welke zin is goed?")
function vraagCode(it){
  const goed=it&&it.opties?((it.opties.find(o=>o.goed)||{}).t||''):(it&&it.antw!=null?it.antw:'');
  const t=String((it&&it.vraag||'')+'|'+goed).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  let h=2166136261; for(let i=0;i<t.length;i++){ h^=t.charCodeAt(i); h=Math.imul(h,16777619) }
  return 'vq:'+(h>>>0).toString(36);
}
const GEMELD_KEY=SJ_KEY+'-gemeld';
let GEMELD=(()=>{ try{ return JSON.parse(localStorage.getItem(GEMELD_KEY)||'[]') }catch(e){ return [] } })();
function vraagUit(it){ const c=vraagCode(it); return !VRIJGEGEVEN.includes(c)&&(UITGEZET.includes(c)||SJ.blok.includes(c)||GEMELD.includes(c)) }
// maakItem: een uitgezette vraag niet tonen, maar een andere uit hetzelfde leerdoel
if(typeof maakItem==='function'){
  const maakItemOrigineel=maakItem;
  maakItem=function(ldId,opt={}){
    let it=maakItemOrigineel(ldId,opt);
    for(let i=1;i<=12&&vraagUit(it);i++) it=maakItemOrigineel(ldId,Object.assign({},opt,{seed:(opt.seed||it.seed||1)+i*7919}));
    return it;
  };
}
let MELD=null;
// Meldknop zonder koppeling (eigenaar 14-12-2026): voor elk kind en elke ouder, ook in de demo. Anoniem: geen account,
// geen tekstveld, niets wat het kind intypt. Alleen de vraag zoals de app hem toonde en de gekozen reden.
function meldAnoniem(m){
  const basis=(typeof GEZIN!=='undefined'&&GEZIN.url)?GEZIN.url.replace(/\/$/,''):'https://pgdnappzbdlukhtjpkhk.supabase.co';
  const app=typeof GEZIN_APP!=='undefined'?GEZIN_APP:'onbekend';
  try{ fetch(basis+'/functions/v1/teller',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({actie:'melding',app},m)),keepalive:true}).catch(()=>{}) }catch(e){}
}
const MELD_REDENEN=[['antwoord','Het goede antwoord klopt niet'],['meer','Er zijn meer goede antwoorden'],['onduidelijk','De vraag is onduidelijk'],['taal','Er staat een taalfout in']];
function meldKnop(it,res){
  MELD=null; const fb=$('#qfb');
  if(!fb||!it) return;   // sinds 14-12 voor iedereen: zonder koppeling gaat de melding anoniem naar de server
  MELD={it,res};
  fb.insertAdjacentHTML('beforeend',`<div id="meldVak" style="margin-top:10px"><button type="button" class="knop zacht klein" onclick="meldOpen()">Klopt deze vraag niet?</button></div>`);
}
function meldOpen(){
  const vak=$('#meldVak'); if(!vak||!MELD) return;
  vak.innerHTML=`<div class="kaart" style="padding:14px"><b>Wat klopt er niet?</b>
    ${MELD_REDENEN.map(([k,t],i)=>`<label style="display:block;margin-top:8px"><input type="radio" name="meldReden" value="${k}"${i?'':' checked'}> ${t}</label>`).join('')}
    <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="knop klein" onclick="meldStuur()">Versturen</button><button type="button" class="knop zacht klein" onclick="meldDicht()">Annuleren</button></div></div>`;
}
function meldDicht(){ const vak=$('#meldVak'); if(vak) vak.innerHTML=`<button type="button" class="knop zacht klein" onclick="meldOpen()">Klopt deze vraag niet?</button>` }
const meldTekst=(s,n)=>String(s==null?'':s).replace(/<svg[\s\S]*?<\/svg>/g,'[figuur]').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
function meldStuur(){
  if(!MELD) return; const {it,res}=MELD; const r=document.querySelector('input[name="meldReden"]:checked');
  const vc=vraagCode(it);
  if(!S||!S.id||S.demo||demoModus||!serverModus()) meldAnoniem({vc,sj:sjKey(it.ld,it.vorm),ld:it.ld,niv:it.niv,reden:r?r.value:'antwoord',
    vraag:meldTekst(it.vraag,400),opties:it.opties?it.opties.map(o=>meldTekst(o.t,80)).join(' | ').slice(0,400):''});
  else event({t:'melding',vc,sj:sjKey(it.ld,it.vorm),ld:it.ld,vorm:it.vorm,niv:it.niv,reden:r?r.value:'antwoord',
    vraag:meldTekst(it.vraag,400),opties:it.opties?it.opties.map(o=>meldTekst(o.t,80)).join(' | ').slice(0,400):'',
    juist:meldTekst(res&&res.juist,120),gegeven:meldTekst(gegevenVeilig(it,res),GEGEVEN_MAX),goed:!!(res&&res.goed)});
  if(!GEMELD.includes(vc)){ GEMELD.push(vc); try{ localStorage.setItem(GEMELD_KEY,JSON.stringify(GEMELD.slice(-200))) }catch(e){} }
  MELD=null; const vak=$('#meldVak'); if(vak) vak.innerHTML=`<p class="zacht klein">Dank je! We kijken deze vraag na. Jij krijgt hem niet meer.</p>`;
}

// ===== Gespreide herhaling, zichtbaar voor de leerling =====
// Een beheerst leerdoel komt terug na 2 dagen, 1 week, 2 weken, 1 maand en 2 maanden (uitbreidende intervallen).
// Goed bij een herhaalmoment: de volgende herhaling schuift verder op. Fout: terug naar 2 dagen (en de foutenbank in).
// De leerling ziet in een planning wat er vandaag, morgen en later terugkomt, en waarom.
const HERHAAL_DAGEN = [2,7,14,30,60];
const DAG = 864e5;
function onderhoudBij(it,res,x){
  if(it.trede!==3||it.bron==='spiegel'||it.bron==='instap') return;
  const nu=Date.now();
  if(it.bron==='onderhoud'){ x.h=res.goed?Math.min((x.h||0)+1,HERHAAL_DAGEN.length-1):0; x.hd=nu+HERHAAL_DAGEN[x.h]*DAG; x.hk=(x.hk||0)+1; if(res.goed&&res.zeker===true&&!res.metHint) x.hg=(x.hg||0)+1; return }
  if(x.b>=DREMPEL&&!x.hd){ x.h=0; x.hd=nu+HERHAAL_DAGEN[0]*DAG }
}
const zfWeekKlaar = k => { const f=S.fb[k]; return !!(f&&f.opgelost&&((f.na&&f.na<=Date.now())||(f.naGoed&&Date.now()-f.naGoed<DAG))) };   // Zeker-fout komt vandaag al terug (of kwam net terug): geen tweede keer als onderhoud
const onderhoudDue = () => Object.entries(S.ld).filter(([k,x])=>ldOpen(k)&&x.hd&&x.hd<=Date.now()&&!(S.fb[k]&&!S.fb[k].opgelost)&&!zfWeekKlaar(k)).sort((a,b)=>a[1].hd-b[1].hd);
const herhaalNu = () => fbDue().length+onderhoudDue().length;
// alle geplande herhalingen: foutenbank + onderhoud
function herhaalPlanning(){
  const nu=Date.now(), p=[];
  fbOpen().forEach(([k,f])=>p.push({k,soort:'fout',t:f.dueT||nu,f}));
  Object.entries(S.fb).forEach(([k,f])=>{ if(ldOpen(k)&&f.opgelost&&f.na) p.push({k,soort:'zekerfout',t:f.na,f}) });
  Object.entries(S.ld).forEach(([k,x])=>{ if(ldOpen(k)&&x.hd&&!(S.fb[k]&&!S.fb[k].opgelost)&&!(S.fb[k]&&S.fb[k].opgelost&&S.fb[k].na)) p.push({k,soort:'onderhoud',t:x.hd,x}) });
  return p.sort((a,b)=>a.t-b.t);
}
const dagStart = t => { const d=new Date(t); d.setHours(0,0,0,0); return d.getTime() };
const dagenTot = t => Math.round((dagStart(t)-dagStart(Date.now()))/DAG);
function wanneerTekst(t){
  const d=dagenTot(t);
  if(d<=0) return 'vandaag'; if(d===1) return 'morgen';
  if(d<7) return 'op '+new Date(t).toLocaleDateString('nl-NL',{weekday:'long'});
  return 'over '+d+' dagen ('+new Date(t).toLocaleDateString('nl-NL',{day:'numeric',month:'short'})+')';
}
function intervalLadder(h){ return `<span class="hladder" title="Herhaalstap ${h+1} van ${HERHAAL_DAGEN.length}">${HERHAAL_DAGEN.map((d,i)=>`<i class="${i<h?'af':i===h?'nu':''}">${d<7?d+'d':d<30?(d/7)+'w':(d/30)+'m'}</i>`).join('')}</span>` }
// regel onder de feedback: wanneer komt dit terug?
function herhaalInfo(it,res){
  if(SES&&SES.soort!=='oefen') return '';
  if(it.bron==='onderhoud'){ const x=ldS(it.ld);
    return `<p class="hinfo">📅 ${res.goed?`Goed onthouden! Volgende herhaling ${wanneerTekst(x.hd)}.`:`Weggezakt. Dat is normaal. Hij staat in je foutenbank en komt ${wanneerTekst(x.hd)} weer als herhaalmoment.`} ${intervalLadder(x.h||0)}</p>` }
  const f=S.fb[it.ld]; if(!f) return '';
  if(it.bron==='herhaal'&&f.opgelost&&f.naGoed&&Date.now()-f.naGoed<6e4) return `<p class="hinfo">🎉 Nog steeds goed. Die ken je echt!</p>`;
  if(it.bron==='herhaal'&&f.opgelost&&f.na&&Date.now()-(f.opgelostOp||0)<6e4) return `<p class="hinfo">🎉 Opgelost uit je foutenbank. Je was eerst zeker, maar het was fout. Over een week komt hij nog één keer.</p>`;
  if(it.bron==='herhaal'&&f.opgelost) return `<p class="hinfo">🎉 Opgelost uit je foutenbank. ${ldS(it.ld).hd?`Hij komt ${wanneerTekst(ldS(it.ld).hd)} nog terug als herhaalmoment.`:''}</p>`;
  if(!f.opgelost&&!res.goed&&f.geparkeerd&&it.bron==='spiegel') return '';   // de noodremtekst staat al in de feedback
  if(!f.opgelost&&!res.goed) return `<p class="hinfo">📅 Deze komt terug in je foutenbank: nog in deze of de volgende ronde, daarna na 1 en 3 dagen.</p>`;
  if(it.bron==='herhaal'&&res.goed) return `<p class="hinfo">📅 ${f.rij}/${f.nodig} keer goed. Volgende keer: ${wanneerTekst(f.dueT)}.</p>`;
  return '';
}
function planningKaart(){
  const p=herhaalPlanning(); const v=p.filter(x=>dagenTot(x.t)<=0).length, m=p.filter(x=>dagenTot(x.t)===1).length, w=p.filter(x=>dagenTot(x.t)>1&&dagenTot(x.t)<7).length;
  return `<div class="kaart"><h3 class="kaartkop">Herhaalplanning</h3>
    <div class="hteller"><div><b>${v}</b><small>vandaag</small></div><div><b>${m}</b><small>morgen</small></div><div><b>${w}</b><small>deze week</small></div></div>
    ${p.length?'':'<p class="klein zacht">Nog niets gepland. Beheers je een onderdeel (80%), dan komt het na 2 dagen terug.</p>'}
    <div class="voet" style="margin-top:8px">${v?`<button class="knop klein" onclick="startOefen({modus:'herhaal'})">Herhaal nu (${Math.min(10,v)})</button>`:''}<button class="knop zacht klein" onclick="go('planning')">Bekijk planning</button></div></div>`;
}
SCHERMEN.planning=()=>{
  const p=herhaalPlanning(); const v=p.filter(x=>dagenTot(x.t)<=0).length;
  const dagen=Array.from({length:14},(_,i)=>{ const t=dagStart(Date.now())+i*DAG; const n=p.filter(x=>Math.max(0,dagenTot(x.t))===i).length;
    return `<div class="hdag ${i===0?'nu':''}"><small>${i===0?'vandaag':new Date(t).toLocaleDateString('nl-NL',{weekday:'short'})}</small><b>${new Date(t).getDate()}</b><span style="height:${n?Math.min(48,10+n*7):0}px" title="${n} herhalingen">${n||''}</span></div>` }).join('');
  const groep=(titel,f)=>{ const l=p.filter(x=>f(dagenTot(x.t))); if(!l.length) return '';
    return `<h3 class="kaartkop" style="margin-top:18px">${titel} <span class="zacht">(${l.length})</span></h3>${l.map(x=>{ const ld=LD[x.k];
      const info=x.soort==='fout'?`<span class="hsoort fout">Foutenbank</span> nog ${x.f.nodig-(x.f.rij||0)}× goed nodig`:x.soort==='zekerfout'?`<span class="hsoort fout">Zeker-fout</span> nog één keer`:`<span class="hsoort">Onderhoud</span> ${intervalLadder(x.x.h||0)}`;
      return `<div class="rij"><span class="hbol" style="background:${DOM[ld.dom].k}"></span><div style="flex:1"><b>${esc(ld.naam)}</b><br><small class="zacht">${hoofdletter(nivTekst(ld.niv))} · ${esc(DOM[ld.dom].naam)} · ${wanneerTekst(x.t)}</small><div class="klein">${info}</div></div></div>` }).join('')}` };
  return `<section class="foto paginakop" style="${foto('fouten')};border-radius:0;min-height:210px"><div class="wrap" style="width:100%;padding-bottom:0"><span class="eyebrow" style="color:var(--acc)">Herhaalplanning</span><h1>Op tijd herhalen = langer onthouden</h1></div></section>
   <div class="wrap smal"><div class="kaart">
   <p>Wat je net geleerd hebt, zakt na een paar dagen weer weg. Daarom komt elk onderdeel dat je beheerst <b>op vaste momenten terug</b>. Heb je het goed, dan duurt het steeds langer tot de volgende keer:</p>
   <p class="mid">${intervalLadder(-1).replace('hladder','hladder groot')}</p>
   <p class="klein zacht">2 dagen → 1 week → 2 weken → 1 maand → 2 maanden. Is het weggezakt, dan begin je weer bij 2 dagen. Fouten uit je foutenbank komen sneller terug: dezelfde of volgende ronde, dan na 1 en 3 dagen. Was je zeker en toch fout? Dan komt hij na een week terug.</p>
   <div class="hstrip">${dagen}</div>
   ${v?`<div class="voet" style="justify-content:flex-start"><button class="knop" onclick="startOefen({modus:'herhaal'})">Herhaal nu (${Math.min(10,v)})</button></div>`:''}
   ${groep('Vandaag',d=>d<=0)}${groep('Morgen',d=>d===1)}${groep('Deze week',d=>d>1&&d<7)}${groep('Later',d=>d>=7)}
   ${p.length?'':'<p class="zacht">Er staat nog niets gepland. Oefen een onderdeel tot je het beheerst: dan verschijnt het hier.</p>'}
   </div></div>${VOET()}`;
};

// Naam van een niveau: een vak kan globaal nivNaam(n) geven (bijv. 'groep 6'); anders 'Niveau n'.
function nivTekst(n){ return (typeof nivNaam==='function' && nivNaam(n)) || 'Niveau '+n; }
function hoofdletter(t){ return t.charAt(0).toUpperCase()+t.slice(1); }
// ===== Motivatie: progressiemeter "niveau omhoog", dagenteller en "dit kun je nu" na een ronde =====
// Geen weekdoel meer (keuze eigenaar): niets om te missen en niets dat terugvalt naar nul. Wel laten zien dat oefenen werkt.
// Rustig en volwassen: geen vlammetjes of puntenregen.
const OEFENDAG_SEC = 300;                  // een dag telt als oefendag vanaf 5 minuten oefenen
const dagSleutel = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const oefendag = d => ((S.dag||{})[dagSleutel(d)]||0)>=OEFENDAG_SEC;
// Dagenteller: alle dagen waarop je 5 minuten of meer oefende. Telt alleen op en gaat nooit terug naar nul.
const oefendagen = () => Object.values(S.dag||{}).filter(s=>s>=OEFENDAG_SEC).length;
// Progressiemeter: hoe ver je op weg bent in je niveau (gemiddelde van de domeinen, zelfde getal als op het startscherm).
function opWeg(n=S.niv){ if(!n) return 0; const l=DOMEINEN.map(d=>domB(n,d.id)); return Math.round(l.reduce((a,b)=>a+b,0)/l.length) }
const klaarVoorToets = (n=S.niv) => !!n && DOMEINEN.every(d=>domB(n,d.id)>=DREMPEL);
// Groei deze week: de stand bij het eerste bezoek van de week onthouden. Alleen vooruitgang wordt getoond, nooit een min.
function groeiWeek(){
  const w=weekId(), p=opWeg();
  if(!S.groei||S.groei.w!==w||S.groei.n!==S.niv) S.groei={w,n:S.niv,p};
  return Math.max(0,p-S.groei.p);
}
function groeiTekst(n,p,g){
  if(S.diplomas&&S.diplomas[n]&&n>=nivPlafond()) return 'Je hebt het hoogste niveau gehaald. Knap gedaan!';
  if(klaarVoorToets(n)) return `<b>Klaar voor de toets van ${nivTekst(n)}.</b> Haal je hem, dan ga je naar ${nivTekst(n+1)}.`;
  if(g>0) return `Deze week ben je <b>${g}% verder</b> gekomen.`;
  return 'Elke ronde brengt je een stukje verder.';
}
function weekKaart(){
  const n=S.niv, p=opWeg(n), g=groeiWeek(), od=oefendagen(), top=n>=nivPlafond();
  const ma=new Date(); ma.setDate(ma.getDate()-((ma.getDay()+6)%7));
  const dagen=['ma','di','wo','do','vr','za','zo'].map((t,i)=>{ const d=new Date(ma); d.setDate(ma.getDate()+i); const vandaagIs=dagSleutel(d)===dagSleutel(new Date());
    return `<span class="wdag ${oefendag(d)?'ja':''} ${vandaagIs?'nu':''}" title="${oefendag(d)?'Geoefend':'Nog niet (of minder dan 5 minuten)'}">${t}</span>` }).join('');
  return `<div class="kaart weekkaart groeikaart"><h3 class="kaartkop">Jouw groei</h3>
    <p class="klein" style="margin:0 0 6px">${top?hoofdletter(nivTekst(n)):`Op weg naar <b>${nivTekst(n+1)}</b>`}</p>
    <div class="groeimeter">${balk(p,klaarVoorToets(n)?'var(--goed)':'')}<b>${p}%</b></div>
    <p class="klein" style="margin:8px 0 0">${groeiTekst(n,p,g)}</p>
    <div class="wdagen">${dagen}</div>
    <p class="klein" style="margin:10px 0 0">${od?`Je hebt al <b>${od} oefendag${od===1?'':'en'}</b>.`:'Oefen 5 minuten en je eerste oefendag staat erop.'} Elke dag dat je 5 minuten oefent, telt erbij.</p></div>`;
}
// Na een ronde: welke leerdoelen kun je nu (net boven de 80%), en welke gingen flink vooruit.
function onthoudBegin(it){ if(SES&&SES.start&&SES.start.ld&&it&&it.ld&&!(it.ld in SES.start.ld)) SES.start.ld[it.ld]=Math.round(ldS(it.ld).b||0) }
function ditKunJeNuHtml(){
  if(!SES||!SES.start||!SES.start.ld) return '';
  const l=Object.entries(SES.start.ld).map(([k,v])=>({k,v,w:Math.round(ldS(k).b||0)})).filter(x=>LD[x.k]);
  const nu=l.filter(x=>x.v<DREMPEL&&x.w>=DREMPEL), beter=l.filter(x=>x.w<DREMPEL&&x.w-x.v>=10);
  const n=S.niv, p=opWeg(n), g=groeiWeek(), od=oefendagen();
  const regels=[];
  if(nu.length) regels.push(`<div class="ditkan"><span class="eyebrow">Dit kun je nu</span><ul>${nu.map(x=>`<li><b>${esc(LD[x.k].naam)}</b> <span class="zacht">${x.w}%</span></li>`).join('')}</ul></div>`);
  if(beter.length) regels.push(`<div class="ditkan"><span class="eyebrow">Flink vooruit</span><ul>${beter.slice(0,3).map(x=>`<li>${esc(LD[x.k].naam)} <span class="zacht">${x.v}% → ${x.w}%</span></li>`).join('')}</ul></div>`);
  regels.push(`<p class="klein zacht" style="margin:12px 0 0">${n<nivPlafond()?`Op weg naar ${nivTekst(n+1)}: ${p}%`:`${hoofdletter(nivTekst(n))}: ${p}%`}${g>0?` (deze week +${g}%)`:''} · ${od} oefendag${od===1?'':'en'}.</p>`);
  return `<div style="text-align:left;margin:16px 0">${regels.join('')}</div>`;
}

// ===== Instaptoets (plaatsing) en formatieve niveautoets =====
const VAST = it => { const l=LD[it.ld]; if(!l.antw) return 'mc'; return !l.opties||Math.random()<.65?'open':'mc' };

// Vaste regel: nooit twee keer dezelfde vraag in één toets of meting. Een begrip kan als kennisvraag én als begripsvraag
// (b-leerdoel, een niveau hoger) bestaan; dan trekt de toets bij een herhaling een andere vraag (hooguit 60 pogingen).
// Elke vorm heeft zijn eigen vraagzin (24-12, melding thread 10): bij tik staat de echte vraag in it.tik, bij koppel en volgorde
// in kvraag en vvraag; it.vraag is daar de meerkeuzevraag van het leerdoel. De vorm hoort bij de sleutel, zodat een tikvraag
// niet met een meerkeuzevraag botst die er niets mee te maken heeft.
const vormVraag = it => it.vorm==='tik'?(it.tik?(w=>[it.tik.vraag,w.slice().sort().join(' '),[].concat(it.tik.goed||[]).map(i=>w[i]==null?String(i):w[i]).sort().join(' ')].join('|'))((it.tik.woorden||[]).map(String)):''):it.vorm==='koppel'?it.kvraag:it.vorm==='volgorde'?it.vvraag:it.vraag;
const itemSleutel = it => [['tik','koppel','volgorde'].includes(it.vorm)?it.vorm:'',vormVraag(it),it.tekst,it.sab&&it.sab.intro,it.vo&&it.vo.vraag].map(x=>String(x||'').replace(/<[^>]+>/g,' ')).join(' ').toLowerCase().replace(/[^a-zà-ÿ0-9]+/g,' ').trim();
// tweelingvragen (12-12): ook dezelfde vraag in een andere vorm of met andere keuzes telt als dubbel (tweelingSleutel in adaptief.js)
const sleutelsVan = it => [itemSleutel(it)].concat(tweelingSleutels(it)).filter(Boolean);
function uniekItem(maak,gezien,reserve){ const nieuw=x=>!sleutelsVan(x).some(k=>gezien.has(k)); let it; for(let i=0;i<60;i++){ it=maak(); if(nieuw(it)) break }
  if(!nieuw(it)&&reserve) zoek: for(const m of reserve) for(let i=0;i<5;i++){ const x=m(); if(nieuw(x)){ it=x; break zoek } }   // geen nieuwe vraag meer in dit leerdoel: een ander leerdoel (keuring 16 G1)
  sleutelsVan(it).forEach(k=>gezien.add(k)); return it }

// Zoals uniekItem, maar geeft null als er geen nieuwe vraag meer is (dan liever een extra vraag minder dan een tweeling; keuring 16 G1).
function uniekOfNiets(maak,gezien,reserve){ const voor=new Set(gezien); const it=uniekItem(maak,gezien,reserve); return sleutelsVan(it).some(k=>voor.has(k))?null:it }
// Vaste regel (norm A6): nooit drie meerkeuzevragen achter elkaar, ook niet in de niveautoets en bij doortoetsen (24-12).
// De derde wordt een andere vorm (zelfde leerdoel, anders een ander leerdoel van hetzelfde domein en niveau), anders wisselen
// vragen van plek; nooit een ander domein of niveau. vanaf = de eerste vraag die nog niet getoond is.
function toetsNietMc(ld,bron){ if(!ld) return null; const vs=(typeof nietMcVormen==='function'?nietMcVormen(ld):[]).filter(v=>v!=='mc'&&v!=='v3'&&v!=='volgorde'&&!(typeof DENKVORMEN!=='undefined'&&DENKVORMEN.includes(v)));
  for(const vorm of shuffle(vs)){ try{ const it=maakItem(ld.id,{trede:3,vorm,bron}); if(it&&it.vorm!=='mc') return it }catch(e){} } return null }
function geenDrieMc(items,bron,vanaf=0,gezien=null){
  const drie=k=>k>=2&&k<items.length&&items[k].vorm==='mc'&&items[k-1].vorm==='mc'&&items[k-2].vorm==='mc';
  for(let i=Math.max(2,vanaf);i<items.length;i++){ if(!drie(i)) continue;
    const bezet=new Set(items.filter((x,k)=>k!==i).flatMap(sleutelsVan)); if(gezien) gezien.forEach(k=>bezet.add(k));
    const eigen=new Set(sleutelsVan(items[i])); const vrij=x=>!!x&&!sleutelsVan(x).some(k=>bezet.has(k)&&!eigen.has(k));
    const poging=ld=>{ for(let t=0;t<8;t++){ const x=toetsNietMc(ld,bron); if(vrij(x)) return x } return null };   // een paar seeds proberen: één botsing betekent niet dat het leerdoel op is (keuring 16 B2)
    const it0=items[i]; let n=poging(LD[it0.ld]);
    if(!n) for(const ld of shuffle(LDS.filter(l=>l.dom===it0.dom&&l.niv===it0.niv&&l.id!==it0.ld&&!l.kort))){ const x=poging(ld); if(x){ n=x; break } }
    if(n){ items[i]=n; if(gezien) sleutelsVan(n).forEach(k=>gezien.add(k)); continue }
    // geen andere vorm binnen dit leerdoel of domein: vragen van plek wisselen (de verdeling over domeinen blijft gelijk)
    const j=items.findIndex((x,k)=>k>i&&x.vorm!=='mc'); if(j>0){ items[i]=items[j]; items[j]=it0; continue }
    // aan het eind: een eerdere vraag in een andere vorm (nog niet getoond) naar voren halen, als dat daar geen drie op rij maakt
    if(i-1>=vanaf) for(let k=i-3;k>=vanaf;k--){ if(items[k].vorm==='mc') continue; const t=items[k]; items[k]=items[i-1]; items[i-1]=t;
      if(![k,k+1,k+2,i-1,i,i+1].some(drie)) break; items[i-1]=items[k]; items[k]=t } }
  return items }

const nivMax=()=>Math.min(nivPlafond(),Math.max(...LDS.map(l=>l.niv)));
const nivMin=()=>Math.min(...LDS.map(l=>l.niv));
// ---------- instaptoets: blokken van 6 (één per domein), trapsgewijs omhoog of omlaag ----------
function instapBlok(k){
  return DOMEINEN.map(d=>{ const l=toetsLds(k,d.id); const ld=l[Math.floor(Math.random()*l.length)]; const it=maakItem(ld.id,{trede:3,bron:'instap'}); if(!['open','mc'].includes(it.vorm)) return maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'instap'}); return it });
}
// Per vraag adaptief (trap): start op het niveau van de klas. Fout → volgende vraag één niveau lager.
// Twee keer achter elkaar goed op hetzelfde niveau → één niveau hoger. Zo komt de leerling uit op het
// niveau waar hij ongeveer 70% goed heeft. Domeinen wisselen elke vraag (T, P, C, B, R, V), 20 vragen (3 à 4 per domein).
// Plaatsing is voorzichtig: een niveau telt pas met minstens 3 vragen op dat niveau en 60% goed; een goed
// antwoord met "Gok" telt half (de gokkans bij meerkeuze is 25%). Bij twijfel het lagere niveau: omhoog gaat vanzelf.
const INSTAP_N = 20;
// Groep 3-4 (eigenaar 22-12): succes ervaren gaat voor. De toets is korter, begint op het laagste niveau en blijft bij de stof
// van de eigen groep: groep 3 krijgt groep-3-vragen, groep 4 een mix van groep 3 en 4. Pas na drie keer zeker goed achter
// elkaar gaat de toets één niveau omhoog, hooguit één niveau boven de eigen groep. Pas na twee fouten achter elkaar omlaag.
const INSTAP_JONG_N = 10;
const instapJong = klas => /^groep [34]$/.test(String(klas||''));
const instapLaagste = () => typeof instapMin==='function' ? instapMin() : nivMin();
// Plafond groep 3-4 (eigenaar 22-12): groep 3 krijgt alleen groep-3-stof; groep 4 mag door naar groep 5, pas na 4x zeker goed op rij op groep-4-stof.
function instapPlafond(J){ return Math.min(nivMax(),J.klas==='groep 3'?J.eigen:J.eigen+1) }
// Plaatsing groep 3-4: groep 3 hooguit de eigen groep; groep 4 alleen op groep 5 als alle vragen op groep-5-stof zeker goed waren (minstens 3).
function instapNiveauJong(niv){
  const J=SES&&SES.jong; if(!J) return niv;
  if(niv<=J.eigen) return niv;
  if(J.klas==='groep 3') return J.eigen;
  const boven=SES.log.filter(x=>x.niv>J.eigen);
  return boven.length>=3&&boven.every(x=>x.goed&&x.zeker!==false)?Math.min(niv,J.eigen+1):J.eigen;
}
// Uitslag groep 3-4: korte zinnen (max 8 woorden), voorlezen kan met de knop.
function instapUitslagJong(niv){
  const g=S.plaatsing.goed, n=S.plaatsing.vragen;
  go('uitslag',{html:`<div class="wrap smal"><div class="kaart mid instapjong"><div id="qbody"><span class="eyebrow" style="color:var(--knop)">Klaar!</span><div class="nivbadge">${niv}</div>
   <h2 style="margin:6px 0">Je had er ${g} van de ${n} goed.</h2>
   <ul class="lijst" style="text-align:left"><li>${g*2>=n?'Goed gedaan!':'Fout is niet erg.'}</li><li>Je oefent nu op niveau ${niv}.</li><li>Eerst doen we het samen.</li><li>Daarna doe je het zelf.</li></ul></div>
   <div class="voet" style="justify-content:center"><button class="knop zacht" onclick="voorlezen()">🔊 Lees voor</button><button class="knop groot" onclick="go('home')">Verder</button></div>${foutenLijstHtml(SES.log.filter(x=>!x.goed&&x.it),true)}</div></div>`});
  setTimeout(()=>{ try{ if(document.querySelector('.instapjong')) voorlezen() }catch(e){} },500);   // groep 3-4: uitslag ook vanzelf voorlezen
}
function instapIntroJong(){
  return `<div class="wrap smal"><div class="kaart instapjong"><div id="qbody"><span class="eyebrow" style="color:var(--knop)">Instaptoets</span><h1 style="margin-top:6px">We kijken wat je al kunt.</h1>
   <ul class="lijst"><li>Je krijgt ${INSTAP_JONG_N} korte vragen.</li><li>Kies eerst een antwoord.</li><li>Weet je het zeker? Tik dan op <b>Zeker</b>.</li><li>Weet je het niet zeker? Tik dan op <b>Gok</b>.</li><li>Fout is niet erg. Zo leer je.</li></ul></div>
   <div class="voet"><button class="knop zacht" onclick="voorlezen()">🔊 Lees voor</button><button class="knop groot" onclick="stopVoorlezen();startInstap()">Begin</button></div></div></div>`;
}
// open vraag waar het kan (geen gokkans); jonge leerlingen (tikken) en leerdoelen zonder open vorm: meerkeuze
function nietMcVormen(ld){ const v=[]; if(ld.tik) v.push('tik'); if(ld.volg) v.push('volgorde'); if(ld.koppel) v.push('koppel'); if(ld.antw) v.push('open'); return v }
function maakNietMc(ld,bron){ for(const vorm of shuffle(nietMcVormen(ld))){ try{ const it=maakItem(ld.id,{trede:3,vorm,bron}); if(it.vorm!=='mc') return it }catch(e){} } return null }
function instapVorm(ld){ if(!ld.antw) return 'mc'; if(ld.opties&&typeof invoerStap==='function'&&invoerStap(ld)==='tik') return 'mc'; return 'open' }
function instapVraag(){
  const d=DOMEINEN[SES.log.length%DOMEINEN.length].id; let l=toetsLds(SES.k,d).filter(x=>!SES.gebruikt.includes(x.id)); if(!l.length) l=toetsLds(SES.k,d);
  const ld=l[Math.floor(Math.random()*l.length)]; SES.gebruikt.push(ld.id);
  const vorm=instapVorm(ld); SES.gezien=SES.gezien||new Set();
  let it=uniekItem(()=>{ let it=maakItem(ld.id,{trede:3,bron:'instap',vorm:vorm||undefined}); if(!['open','mc'].includes(it.vorm)) it=maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'instap'}); return it },SES.gezien);
  // vaste regel (norm A6): nooit drie meerkeuzevragen achter elkaar, ook niet in de instaptoets. Na twee keer meerkeuze
  // wordt de derde tikken, koppelen, ordenen of typen (zelfde leerdoel, anders een ander leerdoel op dit niveau).
  const vormen=SES.vormen=SES.vormen||[];
  if(it.vorm==='mc'&&vormen.length>=2&&vormen.slice(-2).every(v=>v==='mc')){
    let n=maakNietMc(ld,'instap');
    if(!n){ const alle=shuffle([...new Set(DOMEINEN.flatMap(dd=>toetsLds(SES.k,dd.id)))]); for(const x of alle.filter(x=>!SES.gebruikt.includes(x.id)).concat(alle)){ n=maakNietMc(x,'instap'); if(n){ SES.gebruikt.push(x.id); break } } }
    if(n) it=n }
  else if(it.vorm==='mc'&&(vormen.slice(-1)[0]==='mc'?Math.random()<0.7:Math.random()<0.2)){ const n=maakNietMc(ld,'instap'); if(n) it=n }   // niet steeds mc, mc, iets anders: vaker al na één meerkeuzevraag (en soms meteen) een andere vorm
  vormen.push(it.vorm);
  SES.blok=[it]; SES.bi=0;
}
function startInstap(){
  const k=Math.max(nivMin(),Math.min(startNiveau(S.klas),nivMax()));
  SES={soort:'instap',titel:'Instaptoets',k,startK:k,reeks:0,gebruikt:[],log:[],res:[],i:0,n:INSTAP_N,start:Date.now()};
  if(instapJong(S.klas)){ const eigen=Math.max(nivMin(),Math.min(nivMax(),typeof startNiveau==='function'?startNiveau(S.klas):nivMin()));
    SES.jong={eigen,fout:0,klas:S.klas}; SES.n=INSTAP_JONG_N; SES.k=SES.startK=Math.max(instapLaagste(),eigen-1) }   // groep 3: de beginstof, groep 4: de stof van groep 3
  instapVraag(); volgendeItem();
}
const instapPunt = x => x.goed ? (x.zeker===false?.5:1) : 0;
function instapNiveau(log){
  const st={}; log.forEach(x=>{ st[x.niv]=st[x.niv]||[0,0]; st[x.niv][1]++; st[x.niv][0]+=instapPunt(x) });
  const ok=Object.keys(st).map(Number).filter(n=>st[n][1]>=3&&st[n][0]/st[n][1]>=.6);
  if(ok.length) return Math.max(...ok);
  // geen niveau met genoeg bewijs: het laagste niveau van de laatste 6 vragen (daar kwam de trap op uit)
  return Math.max(nivMin(),Math.min(...log.slice(-6).map(x=>x.niv)));
}
// Profiel per domein: op welk niveau zit de leerling in dit domein ongeveer? Hoogste niveau waarop dit domein
// een (zeker) goed antwoord had, maar nooit hoger dan het plaatsingsniveau; een fout op of onder het plaatsingsniveau
// zonder goed antwoord daarboven = één niveau lager. Met 3 à 4 vragen per domein is dit een indicatie, geen oordeel.
function instapProfiel(log,niv){
  const p={}; DOMEINEN.forEach(d=>{ const l=log.filter(x=>x.dom===d.id); if(!l.length){ p[d.id]=niv; return }
    const goedOp=l.filter(x=>x.goed&&x.zeker!==false).map(x=>x.niv); const foutOnder=l.filter(x=>!x.goed&&x.niv<=niv).map(x=>x.niv);
    let e=goedOp.length?Math.min(niv,Math.max(...goedOp)):niv-1;
    if(foutOnder.length&&!goedOp.some(g=>g>=Math.min(...foutOnder))) e=Math.min(e,Math.min(...foutOnder)-1);
    p[d.id]=Math.max(nivMin(),Math.min(niv,e)) });
  return p;
}
function instapAntwoord(res){
  const it=Q.it; SES.log.push({niv:it.niv,dom:it.dom,ld:it.ld,goed:res.goed,zeker:res.zeker,it,res}); SES.res.push(res.goed); SES.i++;
  if(SES.jong){ const J=SES.jong;
    // groep 3-4: omhoog na 3x zeker goed op rij (4x op rij als het naar boven de eigen groep gaat), nooit boven het plafond;
    // omlaag na 2 fouten op rij. Gok-goed telt niet mee en breekt beide reeksen (op rij = zonder iets ertussen).
    if(res.goed&&res.zeker!==false){ J.fout=0; SES.reeks++; const nodig=SES.k>=J.eigen?4:3; if(SES.reeks>=nodig&&SES.k<instapPlafond(J)){ SES.k++; SES.reeks=0 } }
    else if(!res.goed){ SES.reeks=0; J.fout++; if(J.fout>=2&&SES.k>instapLaagste()){ SES.k--; J.fout=0 } }
    else { SES.reeks=0; J.fout=0 } }
  else if(res.goed){ SES.reeks++; if(SES.reeks>=2&&SES.k<nivMax()){ SES.k++; SES.reeks=0 } }
  else { SES.reeks=0; if(SES.k>nivMin()) SES.k--; }
  if(SES.log.length>=(SES.n||INSTAP_N)) return instapKlaar(instapNiveauJong(instapNiveau(SES.log)));
  instapVraag(); volgendeItem();
}
// Leer van je fouten: na de instaptoets kun je elke foute vraag openklikken (zoals in Rekenen, Taal en Engels; ontbrak hier, melding eigenaar 25-12).
// Per vraag: jouw antwoord, het goede antwoord, de uitleg bij jouw foute keuze en de uitleg bij de vraag zelf.
function vraagTekstVan(it){ return it.vorm==='sab'?it.sab.intro:it.vorm==='koppel'?it.kvraag:it.vorm==='tik'?(typeof tikVraagMetAantal==='function'?tikVraagMetAantal(it.tik):it.tik.vraag):it.vorm==='volgorde'?it.vvraag:it.vraag }
function foutUitlegHtml(it){ const ld=LD[it.ld]; let u=''; try{ u=ld.goedUitleg?ld.goedUitleg(it.v,it):'' }catch(e){} return uitwerkingHtml(it)||(u?`<p>${u}</p>`:andersHtml(it)) }
function foutenLijstHtml(fout,jong){
  if(!fout.length) return '';
  return `<div class="foutenlijst"><h3>${jong?'Kijk nog eens':'Leer van je fouten'}</h3><p class="zacht klein">${jong?'Tik op een vraag. Dan zie je het goede antwoord.':'Tik op een vraag. Je ziet dan het goede antwoord en waarom het zo is.'}</p>${fout.map((a,n)=>{ const it=a.it, d=DOM[it.dom]; return `<details class="kaart fout-open" style="--k:${d.k}"><summary><span class="foutnr">${n+1}</span>${esc(d.naam)} · ${esc(LD[it.ld].naam)}</summary>
   ${it.tekst?`<details><summary>Bekijk de tekst</summary><div class="leestekst">${it.tekst}</div></details>`:''}<div class="vraag">${vraagTekstVan(it)}</div>${it.fig?`<div class="figuur">${it.fig}</div>`:''}
   <div class="fb fout"><p>Jouw antwoord: <b>${esc(a.res.gegeven||'')}</b></p>${a.res.juist?`<p>Goed antwoord: <b>${esc(a.res.juist)}</b></p>`:''}${a.res.fb?`<p>${a.res.fb}</p>`:''}</div>
   <div class="anders"><span class="eyebrow" style="color:var(--knop)">Zo zit het</span>${foutUitlegHtml(it)}</div></details>` }).join('')}</div>`;
}
function instapKlaar(niv){
  oefenActief=false;
  // goed beantwoorde leerdoelen hoeven niet met het uitgewerkte voorbeeld te beginnen
  SES.log.forEach(x=>{ const s=ldS(x.ld); if(x.goed&&s.tr===0) S.ld[x.ld]=Object.assign({},s,{b:Math.max(s.b,x.zeker===false?20:35),n:1,tr:x.zeker===false?2:3,l:Date.now(),u:Date.now()}) });
  const vorige=S.niv;
  S.niv=niv; S.max=Math.max(S.max||0,niv); S.rec=[]; S.recNiv=niv;
  S.plaatsing={niv,tijd:Date.now(),vragen:SES.log.length,goed:SES.log.filter(x=>x.goed).length,profiel:instapProfiel(SES.log,niv)};
  DOMEINEN.forEach(d=>werkDomBij(niv,d.id));
  const perNiv={}; SES.log.forEach(x=>{ perNiv[x.niv]=perNiv[x.niv]||[0,0]; perNiv[x.niv][1]++; if(x.goed) perNiv[x.niv][0]++ });
  const perDom={}; DOMEINEN.forEach(d=>{ const l=SES.log.filter(x=>x.dom===d.id); perDom[d.id]=l.length?Math.round(100*l.filter(x=>x.goed).length/l.length):'' });
  event({t:'toets',soort:'Instaptoets',niveau:niv,profiel:S.plaatsing.profiel,poging:1,totaal:Math.round(100*S.plaatsing.goed/S.plaatsing.vragen),perDomein:perDom,geslaagd:true,duurMin:Math.round((Date.now()-SES.start)/60000)});
  badgesBijwerken(); bewaar();
  if(SES.jong) return instapUitslagJong(niv);   // groep 3-4: korte uitslag
  const N=nivInfo(niv);
  go('uitslag',{html:`<div class="wrap smal"><div class="kaart mid"><span class="eyebrow" style="color:var(--knop)">Uitslag instaptoets</span><div class="nivbadge">${niv}</div>
   <h2 style="margin:6px 0">Je start op Niveau ${niv}</h2><p class="zacht">${esc(N.titel)} · ${esc(N.ref)}</p>
   <p>Je maakte ${S.plaatsing.vragen} opgaven en had er ${S.plaatsing.goed} goed. ${vorige&&vorige!==niv?`Je stond eerst op Niveau ${vorige}.`:''}</p>
   <div style="text-align:left;margin:16px auto;max-width:380px">${Object.keys(perNiv).sort().map(n=>`<div class="minirij"><span>Niveau ${n}</span>${balk(100*perNiv[n][0]/perNiv[n][1])}<b>${perNiv[n][0]}/${perNiv[n][1]}</b></div>`).join('')}</div>
   ${DOMEINEN.some(d=>S.plaatsing.profiel[d.id]<niv)?`<div class="kaart melden" style="text-align:left"><b>Dit ging nog wat lastiger:</b><ul class="lijst">${DOMEINEN.filter(d=>S.plaatsing.profiel[d.id]<niv).map(d=>`<li>${d.naam}: rond Niveau ${S.plaatsing.profiel[d.id]}</li>`).join('')}</ul>Daar krijg je eerst vaker makkelijkere vragen.</div>`:''}
   ${foutenLijstHtml(SES.log.filter(x=>!x.goed&&x.it))}
   <p>${typeof OPN_TEST!=='undefined'&&OPN_TEST?'Dit is jouw niveau. Wil je hierna verder oefenen? Vraag je ouder of verzorger om dit vak te koppelen.':'Vanaf nu oefen je op jouw niveau. Staan alle zes domeinen op 80%? Dan maak je de niveautoets.'}</p>
   <div class="voet" style="justify-content:center"><button class="knop groot" onclick="go('home')">Naar mijn dashboard</button></div></div></div>`});
}

// ---------- niveautoets ----------
function toetsHerkDoms(n){ // domeinen die na een niet-gehaalde toets nog moeten
  const laatste=[...S.toetsen].reverse().find(t=>t.niveau===n&&t.soort==='Niveautoets'); if(!laatste||laatste.geslaagd) return null;
  return laatste.terug&&laatste.terug.length?laatste.terug:null;
}
SCHERMEN.toetsIntro=function(p){
  if(p&&p.niv>nivMax()){ setTimeout(()=>go('home'),0); return '<div class="wrap"></div>' }   // dicht niveau
  const n=p.niv, herk=toetsHerkDoms(n); const doms=herk||DOMEINEN.map(d=>d.id); const per=herk?8:6;
  return `<section class="foto paginakop" style="${foto('toets')};border-radius:0;min-height:240px"><div class="wrap" style="width:100%;padding-bottom:0"><button class="terug" onclick="go('home')">← Dashboard</button><span class="eyebrow" style="color:var(--acc);display:block;margin-top:10px">Niveautoets</span><h1>${herk?'Herkansing ':''}Niveau ${n}</h1></div></section>
   <div class="wrap smal"><div class="kaart">
   <p>${herk?`Je maakt alleen opgaven uit de domeinen die de vorige keer onder 80% bleven: <b>${doms.map(d=>DOM[d].naam).join(', ')}</b>.</p>`:`Een gemengde toets over alle zes domeinen:</p><ul class="lijst">${DOMEINEN.map(d=>`<li>${d.naam}</li>`).join('')}</ul><p>Zo werkt de toets:</p>`}
   <ul class="lijst"><li>${doms.length*per} opgaven. Je krijgt pas na de toets te zien wat goed en fout was.</li><li>Gehaald als je per domein minstens 80% goed hebt. Zit je in een domein net onder die grens, dan krijg je daar 4 extra vragen. Met 70% van alle vragen in dat domein goed haal je het dan alsnog.${n<nivMax()?` Dan ga je door naar Niveau ${n+1}.`:''}</li><li>Lees rustig. Bij leesvragen mag je de tekst zo vaak teruglezen als je wilt.</li></ul>
   <div class="voet"><button class="knop groot" onclick="startToets(${n})">Start de toets</button></div></div></div>`;
};
// Jonge leerlaag: een deel van de meerkeuzevragen wordt een tik- of koppelvraag, voor de afwisseling.
function jongVorm(it,ld,kans=0.4){
  if(!it||it.vorm!=='mc'||typeof invoerStap!=='function'||invoerStap(ld)!=='tik'||Math.random()>=kans) return it;
  const vs=(typeof nietMcVormen==='function'?nietMcVormen(ld):[]).filter(v=>v==='tik'||v==='koppel');
  for(const vorm of shuffle(vs)){ try{ const n=maakItem(ld.id,{trede:3,vorm,bron:it.bron}); if(n&&n.vorm===vorm) return n }catch(e){} }
  return it }
function startToets(n){ if(n>nivMax()) return go('home');
  const herk=toetsHerkDoms(n); const doms=herk||DOMEINEN.map(d=>d.id); const per=herk?8:6; const items=[]; const gezien=new Set();
  doms.forEach(d=>{ const lds=shuffle(toetsLds(n,d)); for(let i=0;i<per;i++){ const ld=lds[i%lds.length]; items.push(uniekItem(()=>{ let it=maakItem(ld.id,{trede:3,bron:'toets'}); if(it.vorm==='volgorde'||it.vorm==='v3') it=maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'toets'}); it=jongVorm(it,ld); return it },gezien)) } });
  // minstens 3 toetsopgaven in de stijl van de doorstroomtoets (als het niveau ze heeft)
  const ctxLds=shuffle(LDS.filter(l=>l.niv===n&&l.ctx&&doms.includes(l.dom)));
  for(const ld of ctxLds){ if(items.filter(x=>LD[x.ld].ctx).length>=3) break; if(items.some(x=>x.ld===ld.id)) continue; const j=items.findIndex(x=>x.dom===ld.dom&&!LD[x.ld].ctx); if(j>=0){ items[j]=uniekItem(()=>{ let it=maakItem(ld.id,{trede:3,bron:'toets'}); if(!['open','mc'].includes(it.vorm)) it=maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'toets'}); return it },gezien) } }
  if(!items.some(x=>x.vorm==='sab')){ const kan=items.map((x,i)=>i).filter(i=>LD[items[i].ld].sab); if(kan.length){ const i=kan[Math.floor(Math.random()*kan.length)]; items[i]=uniekItem(()=>maakItem(items[i].ld,{trede:3,vorm:'sab',bron:'toets'}),gezien) } }
  SES={soort:'toets',titel:'Niveautoets Niveau '+n,niv:n,herk,gezien,items:geenDrieMc(shuffle(items),'toets',0,gezien),antw:[],res:[],i:0,n:items.length,start:Date.now()};
  volgendeItem();
}
// Slaagregel met doortoetsen. Met 6 vragen per domein en 80% in álle domeinen zakte een leerling die 85% echt
// beheerst in ongeveer 2 van de 3 keer, puur door toeval. Nu: per domein 80% of meer = gehaald; tussen 60% en 80%
// (bij 6 vragen: 4 goed) = twijfel, dan 4 extra vragen in dat domein en gehaald bij 70% over alle vragen van dat domein.
// Kans om te slagen (alle 4 domeinen): echte beheersing 70% ≈ 16%, 85% ≈ 76%, 90% ≈ 92% (was 36% en 62%).
const TOETS_EXTRA = 4, TOETS_TWIJFEL = .6, TOETS_NA_EXTRA = .7;
function toetsDomeinUitslag(d){
  const l=SES.antw.filter(a=>a.it.dom===d); const g=l.filter(a=>a.res.goed).length; const p=g/Math.max(1,l.length);
  const verlengd=(SES.verlengd||[]).includes(d);
  return {n:l.length,g,p,verlengd,gehaald: verlengd ? p>=TOETS_NA_EXTRA-1e-9 : p>=DREMPEL/100-1e-9, twijfel:!verlengd&&p<DREMPEL/100-1e-9&&p>=TOETS_TWIJFEL-1e-9};
}
function toetsVerlengen(){
  const doms=SES.herk||DOMEINEN.map(d=>d.id); if(SES.verlengd) return false;
  const twijfel=doms.filter(d=>toetsDomeinUitslag(d).twijfel); SES.verlengd=twijfel; if(!twijfel.length) return false;
  const extra=[]; twijfel.forEach(d=>{ const gehad=SES.antw.filter(a=>a.it.dom===d).map(a=>a.it.ld); const lds=shuffle(toetsLds(SES.niv,d)).sort((a,b)=>gehad.filter(x=>x===a.id).length-gehad.filter(x=>x===b.id).length);
    const gezien=SES.gezien||new Set(SES.items.flatMap(sleutelsVan));
    const maak=ld=>()=>{ let it=maakItem(ld.id,{trede:3,bron:'toets'}); if(!['open','mc','sab','tabel'].includes(it.vorm)) it=maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'toets'}); it=jongVorm(it,ld,0.7); return it }; for(let i=0;i<TOETS_EXTRA;i++){ const ld=lds[i%lds.length]; { const x=uniekOfNiets(maak(ld),gezien,shuffle(lds.filter(x=>x!==ld)).map(maak)); if(x) extra.push(x) } } });
  SES.items=geenDrieMc(SES.items.concat(shuffle(extra)),'toets',SES.i,SES.gezien||null); SES.n=SES.items.length;
  melding(`Bijna! In ${twijfel.map(d=>DOM[d].naam).join(' en ')} zit je net onder de grens. Je krijgt nog ${extra.length} vragen om het zeker te weten.`,6000);
  return true;
}
function eindeToets(){
  if(toetsVerlengen()) return _volgendeItem();
  oefenActief=false; const n=SES.niv; const per={}; const doms=SES.herk||DOMEINEN.map(d=>d.id);
  const uit={}; doms.forEach(d=>{ uit[d]=toetsDomeinUitslag(d); per[d]=Math.round(100*uit[d].p) });
  const totaal=Math.round(100*SES.antw.filter(a=>a.res.goed).length/SES.antw.length);
  const terug=doms.filter(d=>!uit[d].gehaald); const geslaagd=!terug.length;
  const poging=S.toetsen.filter(t=>t.niveau===n&&t.soort==='Niveautoets').length+1;
  const t={eid:eid(),tijd:Date.now(),soort:'Niveautoets',niveau:n,poging,totaal,perDomein:per,verlengd:SES.verlengd||[],geslaagd,terug:geslaagd?[]:(terug.length?terug:doms),duurMin:Math.round((Date.now()-SES.start)/60000)};
  S.toetsen=S.toetsen.concat([t]);
  // foute toetsvragen gaan de foutenbank in; ook de leerdoelen worden bijgewerkt
  SES.antw.forEach(a=>verwerkStil(a.it,a.res));
  if(geslaagd){
    S.diplomas[n]={tijd:Date.now(),score:totaal,poging};
    doms.forEach(d=>{ const k=domKey(n,d); S.dom[k]=Object.assign({},S.dom[k]||{},{herk:false,st:'beheerst',u:Date.now()}) });
    if(S.niv===n&&n<nivMax()){ S.niv=n+1; S.max=Math.max(S.max||0,n+1); S.rec=[]; S.recNiv=n+1 }
  } else {
    t.terug.forEach(d=>{ ldsVan(n,d).forEach(l=>{ const x=ldS(l.id); if(x.b>75) S.ld[l.id]=Object.assign({},x,{b:75,u:Date.now()}) }); const k=domKey(n,d); S.dom[k]=Object.assign({},S.dom[k]||{},{herk:true,u:Date.now()}); werkDomBij(n,d) });
  }
  event(Object.assign({t:'toets'},t));
  badgesBijwerken(); bewaar();
  SES.uitslag=t; toonToetsUitslag();
}
function verwerkStil(it,res){ // toetsvraag: beheersing en foutenbank bijwerken zonder feedbackscherm
  const x=Object.assign({},ldS(it.ld)); x.b=rondaf(x.b+(res.goed?.15:.25)*((res.goed?100:0)-x.b),1); x.n++; x.u=Date.now(); if(x.tr===0) x.tr=res.goed?3:1; S.ld[it.ld]=x;
  if(!res.goed){ foutenbank(it,res); event({t:'fout',niveau:it.niv,domein:it.dom,leerdoel:it.ld,opgave:it.key,type:'Toets: '+(TREDE_LABEL[it.vorm]||it.vorm),trede:3,gegeven:gegevenVeilig(it,res),kz:gegevenKeuze(it,res),juist:res.juist,zeker:res.zeker,misc:misTag(res.fb,res.mis)}) }
  S.aantal=(S.aantal||0)+1; if(res.goed) S.goed=(S.goed||0)+1;
}
function toonToetsUitslag(){
  const t=SES.uitslag, n=t.niveau; const fout=SES.antw.filter(a=>!a.res.goed).length;
  go('uitslag',{html:`<div class="wrap smal"><div class="kaart mid"><span class="eyebrow" style="color:var(--knop)">Niveautoets Niveau ${n}</span>
   <div class="cijfer ${t.geslaagd?'vold':''}">${t.totaal}%</div>
   <h2>${t.geslaagd?(n<nivMax()?`Gehaald! Je gaat door naar Niveau ${n+1}.`:`Gehaald! Niveau ${n} is het hoogste niveau. Knap gedaan!`):'Nog niet gehaald'}</h2>
   ${t.geslaagd&&n>=nivMax()?`<p>Je hebt de toets van ${esc(nivInfo(n).ref.toLowerCase())} gehaald. Blijf af en toe herhalen. Dan onthoud je het goed.</p>`:''}
   <div style="text-align:left;margin:16px auto;max-width:420px">${Object.keys(t.perDomein).map(d=>`<div class="minirij"><span>${DOM[d].kort}</span>${balk(t.perDomein[d],DOM[d].k)}<b>${t.perDomein[d]}%</b></div>`).join('')}</div>
   ${(t.verlengd||[]).length?`<p class="zacht klein">Extra vragen gehad in ${t.verlengd.map(d=>DOM[d].naam).join(', ')}. Daar telde 70% over alle vragen van dat domein.</p>`:''}
   ${t.geslaagd?'':`<p>Je gaat terug naar <b>${t.terug.map(d=>DOM[d].naam).join(', ')}</b>. Staat dat weer op 80%, dan maak je een herkansing met alleen die domeinen.</p>`}
   ${fout?`<p>Je had ${fout} vragen fout. Bekijk ze nu: per vraag zie je de uitwerking en kies je zelf wat er misging.</p>`:''}
   <div class="voet" style="justify-content:center">${fout?`<button class="knop" onclick="SES.ri=0;toonReview()">Bekijk je fouten</button>`:`<button class="knop" onclick="go('home')">Naar dashboard</button>`}</div></div></div>`});
}
// na de toets: per foute vraag de uitwerking, zelf het fouttype kiezen, daarna 2 spiegelopgaven uit het zwakste onderdeel
function toonReview(){
  const fout=SES.antw.filter(a=>!a.res.goed); const a=fout[SES.ri]; if(!a) return naReview();
  const it=a.it; const d=DOM[it.dom];
  go('uitslag',{html:`<div class="wrap" id="qz"><div class="top"><h1>Fout ${SES.ri+1} van ${fout.length}</h1></div><div class="kaart" style="--k:${d.k}">
   <span class="eyebrow" style="color:${d.k}">${esc(d.naam)} · ${esc(LD[it.ld].naam)}</span>
   ${it.tekst?`<details><summary>Bekijk de tekst</summary><div class="leestekst">${it.tekst}</div></details>`:''}<div class="vraag">${it.vorm==='sab'?it.sab.intro:it.vorm==='koppel'?it.kvraag:it.vorm==='tik'?(typeof tikVraagMetAantal==='function'?tikVraagMetAantal(it.tik):it.tik.vraag):it.vorm==='volgorde'?it.vvraag:it.vraag}</div>${it.fig?`<div class="figuur">${it.fig}</div>`:''}
   <div class="fb fout"><p>Jouw antwoord: <b>${esc(a.res.gegeven)}</b>${a.res.zeker===true?' (zeker)':a.res.zeker===false?' (gok)':''}</p>${a.res.juist?`<p>Goed antwoord: <b>${esc(a.res.juist)}</b></p>`:''}${a.res.fb?`<p>${a.res.fb}</p>`:''}</div>
   <div class="anders"><span class="eyebrow" style="color:var(--knop)">Uitwerking (kijkwijzer)</span>${uitwerkingHtml(it)||andersHtml(it)}</div>
   <label class="label">Wat ging er mis? Kies zelf.</label><div class="segment breed">${['Niet geweten','Begrippen door elkaar','Niet goed gelezen','Te snel gewerkt'].map(f=>`<button onclick="kiesFouttype('${f}')">${f}</button>`).join('')}</div></div></div>`});
}
function kiesFouttype(f){
  const fout=SES.antw.filter(a=>!a.res.goed); const a=fout[SES.ri]; a.fouttype=f;
  event({t:'fout',eid:a.it.key+'-ft',niveau:a.it.niv,domein:a.it.dom,leerdoel:a.it.ld,opgave:a.it.key,type:'Fouttypering na toets',trede:3,gegeven:gegevenVeilig(a.it,a.res),kz:gegevenKeuze(a.it,a.res),juist:a.res.juist,zeker:a.res.zeker,fouttype:f});
  SES.ri++; toonReview();
}
function naReview(){
  // zwakste onderdeel: domein met laagste toetsscore, daarbinnen leerdoel met laagste beheersing
  const t=SES.uitslag; const d=Object.keys(t.perDomein).sort((a,b)=>t.perDomein[a]-t.perDomein[b])[0];
  const ld=ldsVan(t.niveau,d).sort((a,b)=>ldS(a.id).b-ldS(b.id).b)[0];
  const ctx={modus:'ld',ld:ld.id,niv:t.niveau};
  SES={soort:'oefen',ctx,titel:'Gericht oefenen: '+ld.naam,n:2,i:0,res:[],recent:[],start:{b:DOMEINEN.map(x=>domB(t.niveau,x.id))}};
  melding('Nu 2 gerichte opgaven uit je zwakste onderdeel.');
  toonItem(maakItem(ld.id,{trede:3,vorm:LD[ld.id].antw?'open':'mc',bron:'oefen'}));
}
// toets: na de laatste vraag naar de uitslag
const _volgendeItem=volgendeItem;
volgendeItem=function(){ if(SES&&SES.soort==='toets'&&SES.i>=SES.n) return eindeToets(); return _volgendeItem() };

// ===== Begrippenflits: ronde van 2 minuten (begrippen van economie: snel en foutloos) =====
// Wie de begrippen vlot kent, begrijpt het nieuws en de uitleg in de klas beter.
// De flits gebruikt korte leerdoelen (vlag flits:true) van het eigen niveau en de twee niveaus eronder.
const FIT_TIJD = 120;
let FIT=null;
function flitsLeerdoelen(niv){ const l=LDS.filter(x=>x.flits&&x.opties&&x.niv<=niv&&x.niv>=niv-2); return l.length?l:LDS.filter(x=>x.flits&&x.opties&&x.niv<=Math.max(niv,3)) }
function startFit(){
  const niv=Math.max(1,S.niv||1);
  FIT={lds:flitsLeerdoelen(niv),start:Date.now(),goed:0,fout:[],n:0,it:null}; oefenActief=true;
  go('fit'); fitVolgende(); FIT.tik=setInterval(fitTik,250);
}
function fitVolgende(){
  const ld=FIT.lds[Math.floor(Math.random()*FIT.lds.length)]; let it; try{ it=maakItem(ld.id,{trede:3,vorm:'mc',bron:'flits'}) }catch(e){ return fitVolgende() }
  FIT.it=it; $('#fitSom').innerHTML=it.vraag;
  $('#fitOpties').innerHTML=it.opties.map((o,i)=>`<button class="optie" onclick="fitAntw(${i})"><span class="l">${'ABCD'[i]}</span><span>${o.t}</span></button>`).join('');
}
function fitTik(){ const over=Math.max(0,FIT_TIJD-(Date.now()-FIT.start)/1000); const b=$('#fitBalk'); if(!b){ clearInterval(FIT.tik); return } b.style.width=(100*over/FIT_TIJD)+'%'; $('#fitTijd').textContent=Math.ceil(over)+' s'; if(over<=0) fitKlaar() }
function fitAntw(i){
  const it=FIT.it; if(!it) return; FIT.n++; laatsteTik=Date.now(); const o=it.opties[i]; const ok=o.goed; const juist=it.opties.find(x=>x.goed).t;
  if(ok) FIT.goed++; else FIT.fout.push({vraag:zonderHtml(it.vraag),juist:zonderHtml(juist),type:LD[it.ld].naam});
  const f=$('#fitFb'); f.className='fitfb '+(ok?'g':'f'); f.innerHTML=ok?'Goed!':`Net niet: <b>${juist}</b>`;
  $('#fitScore').textContent=FIT.goed; fitVolgende();
}
function fitKlaar(){
  clearInterval(FIT.tik); oefenActief=false;
  const f=S.fit||{best:0,keer:0,hist:[]}; const nieuwRecord=FIT.goed>f.best;
  S.fit={best:Math.max(f.best,FIT.goed),keer:(f.keer||0)+1,hist:(f.hist||[]).concat([{t:Date.now(),g:FIT.goed,n:FIT.n}]).slice(-30),u:Date.now()};
  bewaar();
  const pct=FIT.n?Math.round(100*FIT.goed/FIT.n):0; const types={}; FIT.fout.forEach(x=>types[x.type]=(types[x.type]||0)+1);
  $('#app').innerHTML=`<div class="wrap smal"><div class="kaart mid"><span class="eyebrow" style="color:var(--knop)">Begrippenflits</span>
    <div class="nivbadge">${FIT.goed}</div><h2 style="margin:6px 0">${nieuwRecord?'Nieuw record!':'goed in 2 minuten'}</h2>
    <p class="zacht">${FIT.n} geprobeerd · ${pct}% goed · jouw record: ${S.fit.best}</p>
    ${FIT.fout.length?`<div style="text-align:left;max-width:460px;margin:14px auto"><b>Kijk hier nog even naar:</b><ul class="lijst">${FIT.fout.slice(0,8).map(x=>`<li>${esc(x.vraag)} <b>${esc(x.juist)}</b></li>`).join('')}</ul>${Object.keys(types).length?`<p class="klein zacht">Meeste fouten bij: ${esc(Object.entries(types).sort((a,b)=>b[1]-a[1])[0][0])}</p>`:''}</div>`:'<p>Geen enkele fout. Knap!</p>'}
    <p class="klein">Tip: doe de Begrippenflits aan het begin van de les. Wie de begrippen kent, begrijpt het nieuws beter.</p>
    <div class="voet" style="justify-content:center"><button class="knop zacht" onclick="go('home')">Naar dashboard</button><button class="knop" onclick="startFit()">Nog een ronde</button></div></div></div>`;
}
SCHERMEN.fit=()=>`<div class="wrap smal" id="fitScherm"><div class="top"><button class="terug" onclick="clearInterval(FIT&&FIT.tik);go('home')">← Stoppen</button><h1>Begrippenflits</h1><span class="chip">Goed: <b id="fitScore">0</b></span><span class="chip" id="fitTijd">120 s</span></div>
  <div class="fitbalk"><i id="fitBalk"></i></div>
  <div class="kaart mid fitkaart"><div class="fitsom fitvraag" id="fitSom"></div>
  <div class="opties" id="fitOpties"></div>
  <div id="fitFb" class="fitfb"></div></div>
  <p class="klein zacht mid">Kies zo snel mogelijk het goede antwoord. Een fout kost geen punten, maar je ziet hem wel terug aan het eind.</p></div>`;

// ===== Denkfouten: elke fout krijgt een categorie (over leerdoelen heen) =====
// Een vraag kan de categorie zelf meegeven (derde deel van een foute keuze: 'fout § uitleg § stap').
// Anders wordt de feedbacktekst herkend. De docent ziet per klas welke denkfouten het vaakst voorkomen, met een tip
// voor een korte instructie aan de instructietafel.
const MISCONCEPTIES = [
  {id:'keuze',naam:'Gevolgen van een keuze niet afgewogen',re:/keuze|schaars|behoefte|uitgaven|inkomsten|begroting/,
   tip:'Laat leerlingen bij één keuze twee kolommen maken: wat levert het op en wat geef je op? Bespreek ook wat er later gebeurt.'},
  {id:'recht',naam:'Rechten en plichten bij kopen verwisseld',re:/verkoper|winkel|garantie|bedenktijd|contract|wet\b/,
   tip:'Speel een gesprek aan de balie na. Eén leerling is de koper, één de verkoper. De klas zoekt op wie gelijk heeft.'},
  {id:'rente',naam:'Sparen, lenen en rente verwisseld',re:/rente|lening|sparen|inflatie|aflossen|koopkracht/,
   tip:'Teken de bank in het midden. Laat met pijlen zien waar geld en rente heen gaan bij sparen en bij lenen.'},
  {id:'markt',naam:'Vraag, aanbod en prijs door elkaar gehaald',re:/vraag|aanbod|prijs|aanbieder|concurren/,
   tip:'Speel een marktspel met kopers en verkopers die elk een geheim bedrag hebben. Zet de afgesproken prijzen op het bord en zoek het evenwicht.'},
  {id:'werk',naam:'Soort werk, contract of werkloosheid verwisseld',re:/sector|loon|werk|contract/,
   tip:'Laat leerlingen beroepen uit hun omgeving op kaartjes schrijven en per sector sorteren. Bespreek de twijfelgevallen.'},
  {id:'bedrijf',naam:'Omzet, kosten en winst verwisseld',re:/omzet|winst|kosten|balans|bezit/,
   tip:'Reken samen een klassenactie door, zoals een wafelkraam. Zet omzet, kosten en winst in drie vakken op het bord.'},
  {id:'belasting',naam:'Geldstroom van de overheid verkeerd begrepen',re:/belasting|btw|overheid|uitkering|premie|toeslag/,
   tip:'Neem een kassabon mee. Volg samen de weg van de btw: klant, winkel, Belastingdienst en voorziening.'},
  {id:'wereld',naam:'Handel of welvaart van één kant bekeken',re:/import|export|euro|land|milieu|bbp/,
   tip:'Kies één product en teken de weg over de wereld. Bespreek bij elke stap wie voordeel heeft en wie nadeel.'},
  {id:'reken',naam:'Rekenstap vergeten of verkeerd gekozen',re:/reken|procent|gedeeld|opgeteld|afgetrokken|keer/,
   tip:'Laat leerlingen eerst in woorden zeggen wat ze gaan doen, zonder getallen. Pas daarna rekenen ze het uit.'},
  {id:'begrip',naam:'Begrippen verwisseld',re:/betekent|heet|is iets anders|omgedraaid|dat is een|begrip/,
   tip:'Zet de verwarde begrippen naast elkaar in een tabel met een kenmerk en een voorbeeld. Laat leerlingen zelf een voorbeeld bij elk begrip bedenken.'},
];
function misTag(fb,tag){
  if(tag){ const m=MISCONCEPTIES.find(x=>x.id===tag); if(m) return m.naam }
  const t=String(fb||'').replace(/<[^>]+>/g,' ').toLowerCase(); if(!t.trim()) return '';
  const m=MISCONCEPTIES.find(x=>x.re.test(t)); return m?m.naam:'Overige denkfout';
}
const misTip = naam => (MISCONCEPTIES.find(m=>m.naam===naam||ontsmet(m.naam)===naam)||{}).tip||'';

// Op Niveau · voorleesstem Aoede (Google Chirp 3 HD). Zelfde bestand in alle vakken: bij een wijziging overal bijwerken.
// De app stuurt alleen de tekst van een zin en de taal naar de server van Op Niveau (functie "stem"), nooit iets over het kind.
// De server neemt elke zin één keer op en geeft een vast geluidsbestand terug. Lukt dat niet (geen internet, dagrem vol, oude browser),
// dan proberen we het nog een keer. Lukt het dan nog niet, dan stopt het voorlezen met een korte melding.
// Vaste regel van de eigenaar (12-12): alleen Aoede, NOOIT de computerstem als terugval (aoedeApparaat wordt niet meer gebruikt).
// Is de dagrem vol, dan blijven zinnen die al zijn opgenomen gewoon werken: de server geeft die eerst, vóór de dagrem (14-12).
const AOEDE = { url: 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/stem', uit: false, vol: false, urls: new Map(), el: null, beurt: 0, klaar: null, bezig: false };
function aoedeOntgrendel() {   // iPhone/iPad: geluid mag pas na een tik; tijdens de tik het audio-element even stil laten spelen
  try { if (AOEDE.el || typeof Audio === 'undefined') return; const a = new Audio(); AOEDE.el = a;
    a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA'; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { }
}
function aoedeUrl(t, taal) {
  t = String(t).replace(/\s+/g, ' ').trim(); const k = taal + '|' + t;
  if (AOEDE.urls.has(k)) return AOEDE.urls.get(k);
  if (AOEDE.uit || !t || t.length > 300 || !/[A-Za-zÀ-ÿ0-9]/.test(t) || typeof fetch !== 'function') return Promise.resolve(null);
  const p = new Promise(ok => {
    const stop = typeof AbortController === 'function' ? new AbortController() : null; const tijd = setTimeout(() => { try { stop && stop.abort(); } catch (e) { } AOEDE.urls.delete(k); ok(null); }, 12000);
    fetch(AOEDE.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ t, taal }), signal: stop ? stop.signal : undefined })
      .then(r => r.json()).then(j => { clearTimeout(tijd); if (j && j.ok && j.url) return ok(j.url); if (j && j.fout === 'vol') AOEDE.vol = true; AOEDE.urls.delete(k); ok(null); })
      .catch(() => { clearTimeout(tijd); AOEDE.urls.delete(k); ok(null); });
  });
  AOEDE.urls.set(k, p); return p;
}
function aoedeSpeel(url, tempo) {
  return new Promise(klaar => {
    let af = false; const k = x => { if (af) return; af = true; AOEDE.klaar = null; klaar(x); }; AOEDE.klaar = k;
    try { const a = AOEDE.el || (AOEDE.el = new Audio()); a.onended = () => k(true); a.onerror = () => k(false); a.src = url;
      try { a.preservesPitch = true; a.defaultPlaybackRate = tempo; a.playbackRate = tempo; } catch (e) { }
      const p = a.play(); if (p && p.catch) p.catch(() => k(false)); } catch (e) { k(false); }
  });
}
function aoedeApparaat(z, taal, tempo, stem) {   // één zin met de stem van het apparaat, wacht tot hij klaar is
  return new Promise(klaar => {
    if (typeof speechSynthesis === 'undefined') return klaar(false);
    let af = false; const k = x => { if (af) return; af = true; clearTimeout(t); AOEDE.klaar = null; klaar(x); }; AOEDE.klaar = k;
    const t = setTimeout(() => k(true), 4000 + z.length * 150);
    try { const u = new SpeechSynthesisUtterance(z); u.lang = stem ? stem.lang : (taal === 'en' ? 'en-GB' : 'nl-NL'); if (stem) u.voice = stem; u.rate = tempo; u.pitch = 1;
      u.onend = () => k(true); u.onerror = () => k(false); speechSynthesis.speak(u); } catch (e) { k(false); }
  });
}
// ----- meeloopbalk: loopt mee met de stem, zodat je ziet hoe ver het voorlezen is (eigenaar 10-12, zoals bij Engels) -----
// Staat er een .luisterbalk op het scherm, dan loopt die mee; anders verschijnt bovenaan het scherm een dun balkje.
// Voortgang = voorgelezen tekens / alle tekens; binnen een zin met de opname (currentTime/duration) of een schatting.
const ABALK = { aan: false, tot: 1, klaar: 0, zin: 0, frac: 0, start: 0, duur: 1, audio: false, raf: 0 };
function aoedeBalkEls() {
  if (typeof document === 'undefined' || !document.body) return [];
  let els = Array.from(document.querySelectorAll('.luisterbalk'));
  if (!els.length) { const b = document.createElement('div'); b.className = 'luisterbalk vast'; b.setAttribute('role', 'progressbar'); b.setAttribute('aria-label', 'Voorlezen');
    b.setAttribute('aria-valuemin', '0'); b.setAttribute('aria-valuemax', '100'); b.appendChild(document.createElement('span')); document.body.appendChild(b); els = [b]; }
  return els;
}
function aoedeBalkZet(p) { const w = Math.max(0, Math.min(1, p)); aoedeBalkEls().forEach(b => { b.classList.toggle('aan', ABALK.aan); const s = b.firstElementChild; if (s) s.style.width = (w * 100).toFixed(1) + '%'; b.setAttribute('aria-valuenow', String(Math.round(w * 100))); }); }
function aoedeBalkTik() {
  try { cancelAnimationFrame(ABALK.raf); } catch (e) { } if (!ABALK.aan) return;
  let f = ABALK.frac; const a = AOEDE.el;
  if (ABALK.audio && a && a.duration > 0 && isFinite(a.duration)) f = Math.min(1, a.currentTime / a.duration);
  else if (!ABALK.audio && ABALK.start) f = Math.min(.97, (Date.now() - ABALK.start) / ABALK.duur);
  ABALK.frac = f; aoedeBalkZet((ABALK.klaar + ABALK.zin * f) / ABALK.tot);
  try { ABALK.raf = requestAnimationFrame(aoedeBalkTik); } catch (e) { }
}
function aoedeBalkStart(tot) { Object.assign(ABALK, { aan: true, tot: Math.max(1, tot), klaar: 0, zin: 0, frac: 0, start: 0, audio: false }); aoedeBalkZet(0); aoedeBalkTik(); }
function aoedeBalkZin(len, audio, tempo) { Object.assign(ABALK, { zin: len, frac: 0, audio: !!audio, start: audio ? 0 : Date.now(), duur: Math.max(600, len * 75 / (tempo || 1)) }); }
function aoedeBalkZinKlaar() { ABALK.klaar += ABALK.zin; Object.assign(ABALK, { zin: 0, frac: 0, start: 0 }); }
function aoedeBalkStop(af) { try { cancelAnimationFrame(ABALK.raf); } catch (e) { } if (!ABALK.aan) return; if (af) aoedeBalkZet(1); ABALK.aan = false; setTimeout(() => { if (!ABALK.aan) aoedeBalkZet(af ? 1 : 0); }, af ? 600 : 0); }
const aoedeZinnen = t => String(t).replace(/([.!?])\s+/g, '$1\n').split('\n').map(z => z.trim()).filter(Boolean);
function aoedeStop() { AOEDE.beurt++; AOEDE.bezig = false; aoedeBalkStop(false); try { if (AOEDE.el) AOEDE.el.pause(); } catch (e) { } try { if (AOEDE.klaar) AOEDE.klaar(false); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } }
// stukken: [{taal:'nl'|'en', t:'tekst'}]. o.tempo: tempo voor de apparaatstem; o.aoedeTempo: afspeeltempo van de opname; o.stem(taal): stem van het apparaat
async function aoedeLees(stukken, o = {}) {
  aoedeStop(); aoedeOntgrendel(); const beurt = AOEDE.beurt; AOEDE.bezig = true;
  const rij = []; stukken.forEach(x => aoedeZinnen(x.t).forEach(z => rij.push({ z, taal: x.taal || 'nl' })));
  rij.slice(0, 3).forEach(x => aoedeUrl(x.z, x.taal));   // alvast ophalen
  aoedeBalkStart(rij.reduce((n, x) => n + x.z.length, 0));
  for (let i = 0; i < rij.length; i++) {
    if (beurt !== AOEDE.beurt) return;
    if (rij[i + 3]) aoedeUrl(rij[i + 3].z, rij[i + 3].taal);
    const { z, taal } = rij[i]; let url = await aoedeUrl(z, taal);
    if (!url && !AOEDE.vol && beurt === AOEDE.beurt) url = await aoedeUrl(z, taal);   // een nieuwe zin opnemen duurt soms even: nog één keer proberen
    if (beurt !== AOEDE.beurt) return;
    aoedeBalkZin(z.length, !!url);
    if (url && await aoedeSpeel(url, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; }
    if (url && beurt === AOEDE.beurt && await aoedeSpeel(url, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; }   // afspelen geweigerd (bijv. nog geen tik gehad): nog één keer
    if (beurt !== AOEDE.beurt) return;
    if (!url && !AOEDE.vol) { await new Promise(r => setTimeout(r, 1500)); if (beurt !== AOEDE.beurt) return; url = await aoedeUrl(z, taal);   // derde poging na een korte pauze
      if (url && await aoedeSpeel(url, o.aoedeTempo || 1)) { aoedeBalkZinKlaar(); continue; } }
    if (beurt !== AOEDE.beurt) return;
    // geen computerstem: stoppen met een korte melding
    AOEDE.bezig = false; aoedeBalkStop(false);
    try { if (typeof melding === 'function') melding('Voorlezen lukt nu even niet. Probeer het zo nog eens.', 4000); } catch (e) { }
    return;
  }
  if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(true); }
}
// iPhone/iPad: geluid mag pas na een tik. Ontgrendel het audio-element bij de eerste tik op de pagina,
// zodat ook het vanzelf voorlezen bij de volgende vraag met Aoede gaat (en niet met de stem van het apparaat).
try { if (typeof document !== 'undefined') ['pointerdown', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, aoedeOntgrendel, { capture: true, passive: true })); } catch (e) { }

// ===== Steun: voorlezen en een woordenlijst met economische begrippen =====
// Voorlezen (stem Aoede via de server van Op Niveau, of de Nederlandse stem van het apparaat) helpt leerlingen met dyslexie en NT2-leerlingen.
// Begrippen (inflatie, premie, ...) zijn in de feedback aan te tikken voor een korte uitleg. Niet in de vraag zelf:
// veel leerdoelen vragen juist naar de betekenis van een begrip, dan zou de uitleg het antwoord verraden.
const WOORDEN = {
  "schaarste":"Je hebt minder middelen dan je wensen hebt.",
  "inflatie":"De prijzen stijgen gemiddeld.",
  "koopkracht":"Wat je met je geld kunt kopen.",
  "omzet":"Al het geld dat een bedrijf met verkopen ontvangt.",
  "premie":"Het bedrag dat je betaalt voor een verzekering.",
  "eigen risico":"Het deel van de schade dat je zelf betaalt.",
  "hypotheek":"Een lening met een huis als onderpand.",
  "consument":"Iemand die iets koopt voor eigen gebruik.",
  "aanbieder":"Iemand die iets verkoopt.",
  "monopolie":"Een markt met één aanbieder.",
  "oligopolie":"Een markt met een paar grote aanbieders.",
  "kartel":"Een verboden afspraak tussen concurrenten.",
  "accijns":"Extra belasting op bijvoorbeeld benzine en alcohol.",
  "subsidie":"Geld van de overheid om iets te stimuleren.",
  "brutoloon":"Je loon vóór belasting en premies.",
  "nettoloon":"Het loon dat je echt krijgt.",
  "cao":"Afspraken over werk voor een hele groep werknemers.",
  "rechtsvorm":"De juridische vorm van een bedrijf, zoals een bv.",
  "aandeel":"Een bewijs dat je mede-eigenaar bent van een bedrijf.",
  "dividend":"Het deel van de winst voor aandeelhouders.",
  "bbp":"De waarde van alles wat een land in een jaar maakt.",
  "recessie":"Een tijd waarin de economie krimpt.",
  "wisselkoers":"De prijs van een munt in een andere munt.",
  "acm":"De toezichthouder op eerlijke handel: Autoriteit Consument en Markt."
};
const WOORD_RE = new RegExp('\\b('+Object.keys(WOORDEN).sort((a,b)=>b.length-a.length).map(w=>w.replace(/ /g,'\\s')).join('|')+')\\b','i');
function woordenMarkeren(root){
  if(!root) return; const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest('button,abbr,.term,svg,input,select,textarea,script')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  const nodes=[]; while(w.nextNode()) nodes.push(w.currentNode);
  const gehad=new Set();
  nodes.forEach(n=>{ const m=n.nodeValue.match(WOORD_RE); if(!m) return; const k=m[1].toLowerCase().replace(/\s+/g,' '); if(gehad.has(k)||!WOORDEN[k]) return; gehad.add(k);
    const r=document.createRange(); r.setStart(n,m.index); r.setEnd(n,m.index+m[1].length);
    const s=document.createElement('button'); s.type='button'; s.className='term'; s.textContent=m[1]; s.title=WOORDEN[k]; s.onclick=e=>{ e.preventDefault(); toonWoord(k) }; r.deleteContents(); r.insertNode(s) });
}
function toonWoord(k){ melding(`<b>${esc(k)}</b>: ${esc(WOORDEN[k])}`) }
// voorlezen: met de stem Aoede (Google, via de stemserver van Op Niveau, zie aoede.js), anders met de Nederlandse stem van het apparaat.
// Alleen de opgavetekst gaat naar de server, nooit gegevens van de leerling. Elke zin wordt op het apparaat bewaard, zodat hij maar één keer tekens kost.
let STEM={uit:false,audio:null,bezig:false,actief:(()=>{ try{ return localStorage.getItem('eco-stem-actief')==='1' }catch(e){ return false } })()};
function voorleesTekst(){
  // Standaard voorleestekst (alle vakken, thread Onderwijskwaliteit): wat het kind ziet, één keer, in losse stukjes.
  const el=document.querySelector('#qbody'); if(!el) return '';
  const kloon=el.cloneNode(true); kloon.querySelectorAll('svg,input,select,.dicteeknop,#padTerug,.l,[hidden],[aria-hidden="true"],.verborgen').forEach(x=>x.remove());
  // keuring 16 (24-12): een rooster of grafiek met een echte beschrijving hoort bij de vraag; regels van een programma krijgen hun nummer
  // (niet op niveau 1-2: daar wordt vanzelf voorgelezen, is de beschrijving te lang en kijkt het kind naar het plaatje)
  if(!(Q&&Q.it&&Q.it.niv<=2)) el.querySelectorAll('.figuur svg[aria-label]').forEach((s,i)=>{ const f=kloon.querySelectorAll('.figuur')[i]; if(f&&!/^Figuur (met|bij)/.test(s.getAttribute('aria-label'))) f.append(' '+s.getAttribute('aria-label')+' ') });
  kloon.querySelectorAll('ol.programma li').forEach((l,i)=>l.prepend(`Regel ${i+1}: `));
  // keuzes van meer dan één zin lopen in elkaar over: noem dan de letter erbij
  const kz=[...kloon.querySelectorAll('.optie')]; if(kz.some(o=>/[.?!]\s+\S/.test(o.textContent.trim()))) kz.forEach((o,i)=>o.prepend(`Keuze ${'ABCDEF'[i]}: `));
  kloon.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
  // checkronde 17-12: knoppen als "Opnieuw" niet voorlezen; zinsnummer los van de zin ("2. Amsterdam", ook met aanhalingsteken);
  // een vraag zonder leesteken aan het eind (ook na een open plek) krijgt een pauze, anders plakt de stem hem aan de eerste keuze
  kloon.querySelectorAll('.knop').forEach(x=>x.remove());
  kloon.querySelectorAll('.nr').forEach(n=>{ n.textContent=n.textContent.trim().replace(/[.:]?$/,'. ') });
  kloon.querySelectorAll('.vraag').forEach(v=>{ const t=v.textContent.trim(); if(t&&!/[.?!:]$/.test(t)||/(…|\.{3}|_{2,})[\s"'”’)]*$/.test(t)) v.append('. ') });
  kloon.querySelectorAll('.optie,.sabstap,.kp,li,td,th,button').forEach(o=>{ const t=o.textContent.trim().replace(/^(\d+)(?=\p{Lu})/u,'$1. ');
    // een keuze die al op een leesteken (eventueel met aanhalingsteken erachter) eindigt, krijgt geen tweede punt
    o.textContent=t?' '+(/[.?!]["'”’)]*$/.test(t)?t+' ':t.replace(/:$/,'')+'. '):' ' });
  kloon.querySelectorAll('p,div,h2,h3').forEach(e=>e.append(' '));
  return kloon.textContent.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,' ').replace(/…+|\.{3,}|_{2,}/g,' puntje puntje puntje ').replace(/\s+/g,' ').trim();
}
function stopVoorlezen(){ try{ aoedeStop() }catch(e){} try{ if(STEM.audio){ STEM.audio.pause(); STEM.audio=null } }catch(e){} try{ speechSynthesis.cancel() }catch(e){} STEM.bezig=false }
const bezigMetVoorlezen=()=>STEM.bezig||AOEDE.bezig||!!(window.speechSynthesis&&speechSynthesis.speaking);
// dictee: één woord of zin uitspreken (rustig tempo)
// stem Aoede (aoede.js), anders de stem van het apparaat; met een meeloopbalk
function spreek(t){ stopVoorlezen(); const r=Math.min(t.length>120?.9:.8,leesTempo()); aoedeLees([{taal:'nl',t}],{tempo:r,aoedeTempo:Math.max(.75,Math.min(1,r+.05)),stem:()=>_stem||besteStem()}) }
function voorlezen(){
  if(bezigMetVoorlezen()){ stopVoorlezen(); return }
  const t=voorleesTekst(); if(!t) return;
  // stem Aoede (aoede.js), met een meeloopbalk; zinnen die niet lukken leest het apparaat voor
  aoedeLees([{taal:'nl',t}],{tempo:leesTempo(),aoedeTempo:roosTempo(),stem:()=>_stem||besteStem()});
}
const STEM_SLEUTEL='eco-stem';
// ----- stem van het apparaat: altijd een Nederlandse (nl-NL) stem, rustig tempo -----
// Veel apparaten hebben ook een Vlaamse stem (nl-BE, bv. "Ellen" op iPad/Mac, "Arnaud"/"Dena" in Edge). Die kwam vaak als eerste
// uit de lijst. We geven daarom elke stem punten en kiezen de beste uit Nederland. Chrome laadt de stemmen pas na een moment in.
const STEM_VL=/belg|vlaams|flemish|ellen|arnaud|dena\b/i;
const STEM_GEK=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
function stemScore(v){
  const lang=String(v.lang||'').replace('_','-').toLowerCase(), naam=String(v.name||'');
  if(!/^nl/.test(lang)&&!/dutch|nederlands/i.test(naam)) return -1;
  if(STEM_GEK.test(naam)) return -1;   // zing- en grapstemmen van de Mac: nooit kiezen
  let p=10;
  if(lang==='nl-nl') p+=100; else if(lang!=='nl-be') p+=40;
  if(lang==='nl-be'||STEM_VL.test(naam)) p-=8;     // Vlaams: alleen als er niets anders is
  if(/natural|online|neural|premium|enhanced|verbeterd/i.test(naam)) p+=25;     // Edge/Safari: de mooiere stemmen
  if(/google/i.test(naam)) p+=20;                                               // Chrome en Chromebook: "Google Nederlands"
  if(/xander|claire|fenna|colette|maarten|laura|frank|hanna|ruben/i.test(naam)) p+=8;
  return p;
}
let _stem=null, _stemGezocht=false;
function besteStem(){
  if(!('speechSynthesis' in window)) return null;
  const lijst=speechSynthesis.getVoices()||[]; if(!lijst.length) return null;
  let beste=null, top=-1; lijst.forEach(v=>{ const p=stemScore(v); if(p>top){ top=p; beste=v } });
  _stemGezocht=true; _stem=top>=0?beste:null; return _stem;
}
function stemmenKlaar(){
  return new Promise(ok=>{
    if(!('speechSynthesis' in window)) return ok(null);
    if(speechSynthesis.getVoices().length) return ok(besteStem());
    let klaar=false; const af=()=>{ if(klaar) return; klaar=true; ok(besteStem()) };
    try{ speechSynthesis.addEventListener('voiceschanged',af,{once:true}) }catch(e){}
    setTimeout(af,1200);
  });
}
try{ if('speechSynthesis' in window){ speechSynthesis.getVoices(); speechSynthesis.addEventListener('voiceschanged',()=>{ _stem=null; besteStem() }) } }catch(e){}
// tempo: groep 3–4 (niveau 1–2) het rustigst, daarna iets sneller. Met de knop 🐢 kan het nog langzamer.
const leesLangzaam=()=>{ try{ if(typeof S!=='undefined'&&S&&S.leesLangzaam!==undefined) return !!S.leesLangzaam; return localStorage.getItem(STEM_SLEUTEL+'-langzaam')==='1' }catch(e){ return false } };
function zetLeesLangzaam(aan){
  try{ if(typeof S!=='undefined'&&S){ S.leesLangzaam=aan; bewaar(false) } }catch(e){}
  try{ localStorage.setItem(STEM_SLEUTEL+'-langzaam',aan?'1':'0') }catch(e){}
  const b=document.getElementById('tempoKnop'); if(b){ b.textContent=aan?'🐢 Langzaam':'🐇 Gewoon tempo'; b.classList.toggle('aan',aan) }
  if(bezigMetVoorlezen()){ stopVoorlezen(); setTimeout(()=>{ try{ voorlezen() }catch(e){} },150) }
}
function leesNiveau(){ try{ if(typeof Q!=='undefined'&&Q&&Q.it&&Q.it.niv) return Q.it.niv; if(typeof S!=='undefined'&&S&&S.niv) return S.niv }catch(e){} return 6 }
function leesTempo(){ const n=leesNiveau(); const t=n<=2?.75:n<=4?.85:.95; return leesLangzaam()?Math.round(t*.8*100)/100:t }
// ElevenLabs-stem: dezelfde verhouding, maar die stem praat van zichzelf al rustiger
const roosTempo=()=>Math.max(.7,Math.min(1,leesTempo()+.1));
function zinnen(t){ return String(t).replace(/([.!?])\s+/g,'$1\n').split('\n').map(z=>z.trim()).filter(Boolean) }   // alleen bij punt + spatie: 1.000 blijft heel
function apparaatStem(t,tempo){
  if(!('speechSynthesis' in window)){ melding('Voorlezen werkt niet in deze browser.'); return }
  const s=window.speechSynthesis; s.cancel();
  const r=tempo||leesTempo();
  STEM.bezig=true;
  stemmenKlaar().then(stem=>{
    if(!STEM.bezig) return;   // intussen gestopt
    STEM.bezig=false;
    // zin voor zin: geeft een korte rustpauze en voorkomt dat Chrome lange teksten halverwege afbreekt
    zinnen(t).forEach(z=>{ const u=new SpeechSynthesisUtterance(z); u.lang=stem?stem.lang:'nl-NL'; if(stem) try{ u.voice=stem }catch(e){} u.rate=r; u.pitch=1; s.speak(u) });
  });
}
async function stemSleutel(t){ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('roos|'+t)); return [...new Uint8Array(b)].slice(0,16).map(x=>x.toString(16).padStart(2,'0')).join('') }
async function stemRoos(t){
  if(STEM.uit||!serverModus()||t.length>400||!window.crypto||!crypto.subtle) return false;
  try{
    const k=await stemSleutel(t), url='https://stem.economieopniveau.local/'+k; let blob=null, cache=null;
    try{ cache=await caches.open('eco-stem'); const hit=await cache.match(url); if(hit) blob=await hit.blob() }catch(e){}
    if(!blob){
      const j=await fetch(DATA_ENDPOINT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({actie:'tts',tekst:t})}).then(r=>r.json());
      if(!j.ok||!j.audio){ if(j.uit||j.op||/Onbekende actie/i.test(j.fout||'')){ STEM.uit=true; if(j.uit){ STEM.actief=false; try{ localStorage.removeItem('eco-stem-actief') }catch(e){} } } return false }
      const bin=atob(j.audio), u8=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
      blob=new Blob([u8],{type:j.mime||'audio/mpeg'});
      try{ if(cache) await cache.put(url,new Response(blob.slice(0),{headers:{'Content-Type':blob.type}})) }catch(e){}
    }
    if(!STEM.bezig) return true;   // intussen gestopt
    const a=new Audio(URL.createObjectURL(blob)); STEM.audio=a; try{ a.preservesPitch=true; a.playbackRate=roosTempo() }catch(e){} a.onended=()=>{ STEM.bezig=false; STEM.audio=null };
    await a.play(); if(!STEM.actief){ STEM.actief=true; try{ localStorage.setItem('eco-stem-actief','1') }catch(e){} } return true;
  }catch(e){ return false }
}
// ----- docent: voorleesstem aan/uit en verbruik -----
async function docStem(aan){
  if(DOC.data&&DOC.data.lokaal){ melding('Dit werkt alleen met de server.'); return }
  try{ DOC.stem=await api('steminstelling',Object.assign({docentcode:DOC.code},aan===undefined?{}:{aan})); if(aan!==undefined){ STEM.uit=!aan } go('docentStem') }
  catch(e){ melding(/Onbekende actie/i.test(e.message)?'Implementeer eerst de nieuwe versie van Code.gs.':esc(e.message)) }
}
SCHERMEN.docentStem=function(){
  const s=DOC.stem||{}; const pct=s.max?Math.round(100*s.gebruikt/s.max):0;
  return `<div class="wrap smal"><div class="top"><h1>Voorleesstem</h1><button class="knop zacht klein" onclick="go('docent')">← Terug</button></div><div class="kaart">
   <p style="margin-top:0">Status: <b>${!s.ingesteld?'nog niet ingesteld':s.aan?'aan (stem van ElevenLabs)':'uit (stem van het apparaat)'}</b></p>
   ${s.ingesteld?`<p>Verbruik deze maand: <b>${s.gebruikt} van ${s.max}</b> tekens (${pct}%).</p>${balk(pct,'var(--knop)')}<p class="zacht klein">Is het maximum bereikt, dan leest de app voor met de stem van het apparaat. Een zin die al eens is voorgelezen, kost op hetzelfde apparaat geen tekens meer.</p>`:
   `<p class="zacht">Vul in Apps Script bij Projectinstellingen › Scripteigenschappen <b>ELEVENLABS_KEY</b> en <b>ELEVENLABS_VOICE</b> in en implementeer opnieuw.</p>`}
   ${s.fout?`<p class="zacht klein">Laatste melding van ElevenLabs: ${esc(s.fout)}</p>`:''}
   <div class="voet" style="justify-content:flex-start">${s.ingesteld?(s.aan?`<button class="knop zacht" onclick="docStem(false)">Stem uitzetten</button>`:`<button class="knop" onclick="docStem(true)">Stem aanzetten</button>`):''}<button class="knop zacht" onclick="docStem()">Vernieuwen</button></div></div></div>`;
};

// ===== Docentendashboard: klassenoverzicht, leerlingdetail, hardnekkige fouten, klasinstellingen en export =====
let DOC={code:'',data:null,klas:''};
function metStaat(st,f){ const oud=S; S=Object.assign(nieuweStaat(),st); try{ return f() } finally { S=oud } }

SCHERMEN.docentLogin=function(){
  if(gsMaster()&&gsMasterCode()&&serverModus()&&!DOC.data&&!DOC.masterBezig){ DOC.masterBezig=true; setTimeout(()=>masterIn(gsMasterCode(),true),0) }
  return `<div class="wrap" style="max-width:520px"><div class="kaart"><span class="eyebrow" style="color:var(--knop)">Docent</span><h2 style="margin:6px 0 10px">Docentendashboard</h2>
   ${serverModus()?`<label class="label">Docentcode</label><input type="password" id="dCode" autocomplete="off" autocapitalize="off" onkeydown="if(event.key==='Enter')docentIn()"><div class="voet"><button class="knop vol" onclick="docentIn()">Inloggen</button></div>`:
   `<p>Werkt u met Op Niveau op school? Dan ziet u uw groep in het dashboard van Rekenen op Niveau, met alle vakken bij elkaar. Hier ziet u alleen de leerling op dit apparaat.</p><div class="voet"><button class="knop vol" onclick="docentLokaal()">Bekijk leerling op dit apparaat</button></div>
   <label class="label" for="dCode">Ontwikkelaarscode</label><input type="password" id="dCode" autocomplete="off" autocapitalize="off" onkeydown="if(event.key==='Enter')docentIn()"><div class="voet"><button class="knop zacht" onclick="docentIn()">Ontgrendel</button></div>`}
   <div class="voet" style="justify-content:flex-start"><button class="terug" onclick="go(S&&S.naam?'home':'inloggen')">← Terug</button></div></div>
   <div class="kaart" style="margin-top:16px"><h3 style="margin:0 0 8px">Kerndoelenkaart</h3><p class="zacht klein">Welke kerndoelen economie komen op welk niveau aan bod? Ook te bekijken zonder inloggen.</p><div class="voet" style="justify-content:flex-start"><button class="knop zacht klein" onclick="go('kerndoelen')">Bekijk de kaart</button></div></div></div>`;
};
async function docentIn(){
  const code=$('#dCode')?$('#dCode').value.trim():''; if(!code) return;
  if(/^demo$/i.test(code)) return docentDemo();
  if(await gsMasterIn(code)) return masterIn(gsMasterCode(),false);
  try{ const j=await api('overzicht',{docentcode:code}); DOC.code=code; DOC.data=j; go('docent') }catch(e){ melding(esc(e.message)) }
}
// master-ontwikkelaarscode (master.js): ontwikkelaarsmodus aan en, als de server de code kent, het docentendashboard
// auto = vanzelf ingelogd met de opgeslagen code: dan de ontwikkelaarsmodus niet opnieuw aanzetten
async function masterIn(code,auto){
  if(!DEV&&!auto){ if(!devZetAan()){ melding('Opslaan lukt niet op dit apparaat.'); return } location.hash=serverModus()?'#docent':''; location.reload(); return }
  if(!serverModus()) return go(DEV?'dev':'docentLogin');
  try{ const j=await api('overzicht',{docentcode:code}); DOC.code=code; DOC.data=j; go('docent') }
  catch(e){ go(DEV?'dev':'docentLogin'); melding((DEV?'Ontwikkelaarsmodus staat aan. ':'')+'Docentendashboard: '+esc(e.message)+' (zet MASTER_CODE in de scripteigenschappen van de server).') }
}
// demo voor een presentatie: verzonnen leerlingen (alleen nummers), niets naar een server
function docentDemo(){
  let z=17; const rnd=()=>(z=(z*9301+49297)%233280)/233280; const kl=['klas 1 havo','klas 2 vmbo']; const L=[];
  kl.forEach(k=>{ const g=+k.split(' ')[1]; for(let i=1;i<=26;i++){ const nr=String(i).padStart(2,'0'), niv=Math.max(NIV_LAAG,Math.min(topVan(k),g+6+Math.round((rnd()-.45)*3))), pc=()=>Math.round(25+rnd()*72);
    const r={'Leerling-ID':`G${g}-${nr}`,'Naam':`Groep ${g} nr ${nr}`,'Klas':k,'Herstelcode':'demo','Laatst gezien':Date.now()-Math.floor(rnd()*6)*864e5,'Huidig niveau':niv,'Hoogst ontgrendeld':niv,
      'Oefentijd totaal (min)':Math.round(60+rnd()*400),'Oefentijd deze week (min)':Math.round(rnd()*75),'Opgaven gemaakt':Math.round(40+rnd()*600),'Open fouten':Math.round(rnd()*12),'Zeker én fout (open)':Math.round(rnd()*4),'Toetsen geslaagd':Math.round(rnd()*2),Signalen:[]};
    KOLOM.forEach(c=>r[c]=pc()); L.push(r) } });
  DOC.code='DEMO'; DOC.klas=''; DOC.data={klassen:kl,leerlingen:L,topfouten:[],klasinst:{},lokaal:true,demo:true}; go('docent');
}
function docentLokaal(){
  if(!S||!S.naam){ melding('Er staat geen leerling op dit apparaat.'); return }
  const r={'Leerling-ID':S.id,'Naam':S.naam,'Klas':S.klas,'Herstelcode':S.code,'Laatst gezien':S.upd,'Huidig niveau':S.niv,'Hoogst ontgrendeld':S.max,'Oefentijd totaal (min)':Math.round(S.tijd/60),'Oefentijd deze week (min)':Math.round((S.week[weekId()]||0)/60),'Opgaven gemaakt':S.aantal,
    ...Object.fromEntries(DOMEINEN.map(d=>[d.naam+' %',domB(S.niv,d.id)])),'Open fouten':fbOpen().length,'Zeker én fout (open)':fbOpen().filter(([k,f])=>f.zf).length,'Toetsen geslaagd':Object.keys(S.diplomas).length};
  DOC.data={klassen:KLASSEN,leerlingen:[r],topfouten:[],klasinst:{},lokaal:true}; go('docent');
}
async function docentVernieuw(){ if(DOC.data&&DOC.data.lokaal) return docentLokaal(); try{ DOC.data=await api('overzicht',{docentcode:DOC.code}); go('docent') }catch(e){ melding(esc(e.message)) } }

// Eén kolom per domein; de server (Code.gs) gebruikt dezelfde namen.
const KOLOM=DOMEINEN.map(d=>d.naam+' %');
SCHERMEN.docent=function(){
  if(!DOC.data) return SCHERMEN.docentLogin();
  const d=DOC.data; const ll=d.leerlingen.filter(l=>!DOC.klas||l.Klas===DOC.klas).sort((a,b)=>String(a.Klas).localeCompare(String(b.Klas))||String(a.Naam).localeCompare(String(b.Naam)));
  const pc=v=>v===''||v==null?'<td class="zacht">–</td>':`<td><span class="pctcel ${v>=80?'hoog':v<50?'laag':''}">${v}%</span></td>`;
  const perNiv={}; ll.forEach(l=>{ const n=l['Huidig niveau']||0; perNiv[n]=(perNiv[n]||0)+1 });
  const inst=DOC.klas&&d.klasinst?d.klasinst[DOC.klas]:null;
  return `<div class="wrap"><div class="top"><h1>Docentendashboard</h1><button class="knop zacht klein" onclick="docentVernieuw()">↻ Vernieuwen</button><button class="knop zacht klein" onclick="go('kerndoelen')">🗂 Kerndoelenkaart</button><button class="knop zacht klein" onclick="docAnalyse()">Analyse van de vragen</button><button class="knop zacht klein" onclick="docEffect()">Effectmeting</button><button class="knop zacht klein" onclick="docStem()">Voorleesstem</button><button class="knop zacht klein" onclick="exportCsv()">CSV</button><button class="knop zacht klein" onclick="exportJson()">JSON</button>${d.lokaal?'':(DEV?'<button class="knop zacht klein" onclick="go(\'dev\')">🛠 Ontwikkelaar</button>':'<button class="knop zacht klein" onclick="devAan()">🛠 Ontwikkelaarsmodus</button>')}</div>
   <div class="nivkeuze klassen"><button class="${!DOC.klas?'aan':''}" onclick="DOC.klas='';go('docent')">Alle klassen</button>${d.klassen.map(k=>`<button class="${DOC.klas===k?'aan':''}" onclick="DOC.klas='${esc(k)}';go('docent')">${esc(k)}</button>`).join('')}</div>
   <div class="statstrook" style="margin:16px 0 22px"><div><small>Leerlingen</small><span class="getal">${ll.length}</span></div><div><small>Gemiddeld niveau</small><span class="getal">${ll.length?nl(ll.reduce((s,l)=>s+(+l['Huidig niveau']||0),0)/ll.length,1):'–'}</span></div><div><small>Opgaven deze selectie</small><span class="getal">${ll.reduce((s,l)=>s+(+l['Opgaven gemaakt']||0),0)}</span></div><div><small>Verdeling niveaus</small><span class="klein">${Object.keys(perNiv).sort().map(n=>`N${n}: ${perNiv[n]}`).join(' · ')||'–'}</span></div></div>
   ${inst?`<div class="kaart" style="margin-bottom:18px"><b>Instellingen ${esc(DOC.klas)}</b> <label style="margin-left:16px"><input type="checkbox" ${inst.toetsVrij?'checked':''} onchange="klasInst('${esc(DOC.klas)}',this.checked)"> Niveautoets mag automatisch open</label><label style="margin-left:16px"><input type="checkbox" ${inst.meting?'checked':''} onchange="klasInstZet('${esc(DOC.klas)}','meting',this.checked)"> Start- en eindmeting</label>${inst.meting?`<label style="margin-left:16px"><input type="checkbox" ${inst.nameting?'checked':''} onchange="klasInstZet('${esc(DOC.klas)}','nameting',this.checked)"> Eindmeting open</label>`:''}${opdrachtDocentHtml(DOC.klas,inst)}</div>`:''}
   ${serverMeldingHtml()}
   ${terugblikHtml(d)}
   ${signaalSamenvatting(ll)}
   <div class="kaart tabelwrap"><table><thead><tr><th>Naam</th><th>Klas</th><th>Niveau</th>${DOMEINEN.map(d=>`<th>${esc(d.kort)}</th>`).join('')}<th>Open fouten</th><th>Zeker&nbsp;én&nbsp;fout</th><th>Toetsen</th><th>Min. week</th><th>Laatst</th><th>Signalen</th><th>ID / code</th></tr></thead><tbody>
   ${ll.map(l=>`<tr class="klik" onclick="docentLeerling('${esc(l['Leerling-ID'])}')"><td><b>${esc(l.Naam)}</b></td><td>${esc(l.Klas)}</td><td><b>${l['Huidig niveau']||'–'}</b></td>${KOLOM.map(k=>pc(l[k])).join('')}<td>${l['Open fouten']||0}</td><td>${l['Zeker én fout (open)']?`<b style="color:var(--fout)">${l['Zeker én fout (open)']}</b>`:0}</td><td>${l['Toetsen geslaagd']||0}</td><td>${l['Oefentijd deze week (min)']||0}</td><td>${datumKort(l['Laatst gezien'])}</td><td class="klein">${signalenHtml(l)}</td><td class="zacht klein">${esc(l['Leerling-ID'])}<br>${esc(l.Herstelcode||'')}</td></tr>`).join('')||'<tr><td colspan="13" class="zacht">Nog geen leerlingen.</td></tr>'}
   </tbody></table></div>
   ${d.topmisc&&d.topmisc.length?`<h2 class="sectie">Denkfouten${DOC.klas?' in '+esc(DOC.klas):''}</h2><p class="zacht klein">Fouten gegroepeerd per misconceptie, over alle leerdoelen heen. Begin bij de bovenste: die komt bij de meeste leerlingen voor.</p><div class="kaart tabelwrap"><table><thead><tr><th>Denkfout</th><th>Leerlingen</th><th>Keer</th><th>Waarvan zeker</th><th>Komt voor bij</th><th>Tip voor een mini-instructie</th></tr></thead><tbody>${d.topmisc.map(t=>`<tr><td><b>${esc(t.naam)}</b></td><td>${t.leerlingen}</td><td>${t.keer}</td><td>${t.zeker}</td><td class="klein">${t.leerdoelen.map(x=>esc(LD[x]?LD[x].naam:x)).join('<br>')}</td><td class="klein">${esc(misTip(t.naam))}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${instructieGroepjesHtml(d)}
   ${d.topfouten&&d.topfouten.length?`<h2 class="sectie">Hardnekkigste fouten${DOC.klas?' in '+esc(DOC.klas):''}</h2><div class="kaart tabelwrap"><table><thead><tr><th>Leerdoel</th><th>Niveau</th><th>Domein</th><th>Keer fout</th><th>Waarvan zeker</th><th>Leerlingen</th></tr></thead><tbody>${d.topfouten.map(t=>`<tr><td>${esc(LD[t.leerdoel]?LD[t.leerdoel].naam:t.leerdoel)}</td><td>${t.niveau}</td><td>${esc(t.domein)}</td><td>${t.keer}</td><td>${t.zeker}</td><td>${t.leerlingen}</td></tr>`).join('')}</tbody></table></div>`:''}
   </div>`;
};
// ---------- signalen: wie oefent niet, wie zit vast, wie klikt zonder te lezen ----------
function signalenVan(l){ const s=[]; const laatst=+l['Laatst gezien']||0;
  if(laatst&&Date.now()-laatst>7*DAG) s.push({k:'stil',t:`${Math.floor((Date.now()-laatst)/DAG)} dagen niet geoefend`});
  (l.Signalen||[]).forEach(x=>{ const t=String(x.tekst||''); s.push({k:/^vastgelopen/.test(t)?'vast':/^snel/.test(t)?'snel':'overig',t:(/^vastgelopen/.test(t)?'Vastgelopen':/^snel/.test(t)?'Klikt snel zonder te lezen':t.split(' · ')[0])+' ('+datumKort(x.tijd)+')'}) });
  return s }
function signalenHtml(l){ const s=signalenVan(l); return s.length?s.map(x=>`<span class="chip ${x.k==='stil'?'zacht':'rood'}" title="${esc(x.t)}">${esc(x.t)}</span>`).join(' '):'' }
function signaalSamenvatting(ll){ const tel=k=>ll.filter(l=>signalenVan(l).some(x=>x.k===k)).length; const a=tel('stil'),b=tel('vast'),c=tel('snel'); if(!a&&!b&&!c) return '';
  return `<div class="kaart melden" style="margin-bottom:18px"><b>Signalen:</b> ${[b?`${b} leerling(en) vastgelopen (minder dan 40% goed in de laatste 10 opgaven)`:'',c?`${c} leerling(en) klikken snel zonder te lezen`:'',a?`${a} leerling(en) al een week niet geoefend`:''].filter(x=>x).join(' · ')}. Zie de kolom Signalen.</div>` }

// ---------- opdracht klaarzetten voor een klas ----------
function opdrachtDocentHtml(klas,inst){ const o=inst.opdracht; const nivs=NIVEAUS.filter(x=>x.n<=topVan(klas)).map(x=>`<option value="${x.n}">Niveau ${x.n} · ${esc(x.ref)}</option>`).join('');
  return `<div style="margin-top:12px"><b>Opdracht voor de klas</b> ${o?`<span class="chip">${esc(o.titel)}${o.tot?' · tot '+esc(o.tot):''}</span> <button class="knop zacht klein" onclick="opdrachtOpslaan('${esc(klas)}',null)">Opdracht weghalen</button>`:'<span class="zacht klein">geen</span>'}
   <div class="opdrachtform" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><select id="oNiv" onchange="opdrachtLeerdoelen()" aria-label="Niveau">${nivs}</select><select id="oDom" onchange="opdrachtLeerdoelen()" aria-label="Domein"><option value="">Alle domeinen</option>${DOMEINEN.map(d=>`<option value="${d.id}">${d.naam}</option>`).join('')}</select><select id="oLd" aria-label="Leerdoel"><option value="">Alle leerdoelen</option></select><input type="number" id="oN" value="10" min="5" max="40" style="width:80px" aria-label="Aantal opgaven"><input type="date" id="oTot" aria-label="Tot en met"><button class="knop klein" onclick="opdrachtOpslaan('${esc(klas)}')">Klaarzetten</button></div>
   <p class="zacht klein">Leerlingen zien de opdracht bovenaan hun dashboard tot en met de datum. Tip: zet een opdracht klaar bij het blok dat de klas nu in de methode heeft.</p></div>` }
function opdrachtLeerdoelen(){ const n=+$('#oNiv').value, d=$('#oDom').value; $('#oLd').innerHTML='<option value="">Alle leerdoelen</option>'+LDS.filter(l=>l.niv===n&&(!d||l.dom===d)).map(l=>`<option value="${l.id}">${esc(l.naam)}</option>`).join('') }
async function opdrachtOpslaan(klas,leeg){
  let opdracht=null;
  if(leeg!==null){ const niv=+$('#oNiv').value, dom=$('#oDom').value, ld=$('#oLd').value; const titel=ld?LD[ld].naam:dom?`${DOM[dom].naam} · Niveau ${niv}`:`Niveau ${niv} gemengd`;
    opdracht={titel,niv,dom:ld?LD[ld].dom:dom||undefined,ld:ld||undefined,n:+$('#oN').value||10,tot:$('#oTot').value||undefined} }
  try{ const j=await api('klasinstelling',{docentcode:DOC.code,klas,opdracht}); DOC.data.klasinst[klas]=j.klasinst; melding(opdracht?'Opdracht klaargezet.':'Opdracht weggehaald.'); go('docent') }catch(e){ melding(esc(e.message)) }
}
async function klasInstZet(klas,veld,waarde){ try{ const j=await api('klasinstelling',{docentcode:DOC.code,klas,[veld]:waarde}); DOC.data.klasinst[klas]=j.klasinst; melding(veld==='nameting'?(waarde?'De eindmeting staat open: leerlingen krijgen hem bij de volgende keer inloggen.':'De eindmeting staat weer dicht.'):veld==='meting'?(waarde?'Leerlingen van deze klas maken eerst één keer de startmeting.':'De meting staat uit voor deze klas.'):'Opgeslagen'); go('docent') }catch(e){ melding(esc(e.message)) } }
async function klasInst(klas,vrij){ try{ const j=await api('klasinstelling',{docentcode:DOC.code,klas,toetsVrij:vrij}); DOC.data.klasinst[klas]=j.klasinst; melding('Opgeslagen') }catch(e){ melding(esc(e.message)) } }
async function docentLeerling(id){
  let j;
  if(DOC.data.demo&&(!S||!S.naam)){ melding('In de demo zijn de leerlingen verzonnen. Kies op de startpagina "Bekijk de demo" om als leerling rond te kijken.',7000); return }
  if(DOC.data.lokaal) j={leerling:{id:S.id,naam:S.naam,klas:S.klas,code:S.code},staat:S,fouten:[],toetsen:S.toetsen.map(t=>({'Datum/tijd':t.tijd,'Niveau':t.niveau,'Poging':t.poging,'Totaal %':t.totaal,'Geslaagd':t.geslaagd?'ja':'nee','Terug naar domeinen':(t.terug||[]).map(d=>DOM[d].naam).join(', ')}))};
  else try{ j=await api('leerling',{docentcode:DOC.code,id}) }catch(e){ melding(esc(e.message)); return }
  DOC.detail=j; go('docentLeerling');
}
SCHERMEN.docentLeerling=function(){
  const j=DOC.detail; const st=j.staat||{};
  return metStaat(st,()=>{
    const n=S.niv||1; const open=fbOpen().sort((a,b)=>(b[1].zf-a[1].zf)||(b[1].keer-a[1].keer));
    return `<div class="wrap"><div class="top"><button class="terug" onclick="go('docent')">← Klassenoverzicht</button><h1>${esc(j.leerling.naam)}</h1><span class="chip">${esc(j.leerling.klas)}</span><span class="chip">Niveau ${S.niv||'–'}</span><button class="knop zacht klein" onclick="exportLeerling()">JSON</button></div>
    <p class="zacht">ID ${esc(j.leerling.id)} · herstelcode ${esc(j.leerling.code)} · ${S.aantal||0} opgaven · ${Math.round((S.tijd||0)/60)} minuten · instaptoets: ${S.plaatsing?`Niveau ${S.plaatsing.niv} (${datumKort(S.plaatsing.tijd)})${S.plaatsing.profiel?' · per domein: '+DOMEINEN.map(d=>d.kort+' '+S.plaatsing.profiel[d.id]).join(', '):''}`:'nog niet gemaakt'}</p>
    ${docentExtraHtml()}
    <div class="gotdash docent"><aside class="kaart totaal"><h3 class="kaartkop">Niveau ${n}</h3>${ringenSvg(DOMEINEN.map(d=>({b:domB(n,d.id),k:d.k})),nivB(n)+'%')}
      <div class="legenda">${DOMEINEN.map(d=>`<span><i style="background:${d.k}"></i>${d.kort} ${domB(n,d.id)}%</span>`).join('')}</div></aside>
     <div class="kaart"><h3 class="kaartkop">Voortgang per niveau</h3><div class="tabelwrap"><table><thead><tr><th>Niveau</th>${DOMEINEN.map(d=>`<th>${d.kort}</th>`).join('')}<th>Toets</th></tr></thead><tbody>${NIVEAUS.filter(x=>x.n<=Math.max(n,S.max||0)).map(x=>`<tr><td><b>${x.n}</b> <small class="zacht">${x.ref}</small></td>${DOMEINEN.map(d=>`<td>${domB(x.n,d.id)}%</td>`).join('')}<td>${S.diplomas[x.n]?'🎓 '+S.diplomas[x.n].score+'%':''}</td></tr>`).join('')}</tbody></table></div>
      <h3 class="kaartkop" style="margin-top:18px">Onderdelen op Niveau ${n}</h3>${DOMEINEN.map(d=>`<p class="klein" style="margin:4px 0"><b style="color:${d.k}">${d.kort}:</b> ${SUBDOMEINEN[d.id].map(s=>{const b=subB(n,d.id,s.id);return b===null?'':`${esc(s.naam)} ${b}%`}).filter(x=>x).join(' · ')}</p>`).join('')}</div></div>
    <h2 class="sectie">Foutenbank (open)</h2><div class="kaart tabelwrap"><table><thead><tr><th></th><th>Leerdoel</th><th>Niveau</th><th>Domein</th><th>Keer fout</th><th>Laatste antwoord</th><th>Goed</th><th>Herhaald goed</th></tr></thead><tbody>${open.map(([k,f])=>`<tr><td>${f.zf?'<b style="color:var(--fout)" title="Zeker én fout">!</b>':''}</td><td>${esc(LD[k].naam)}</td><td>${LD[k].niv}</td><td>${DOM[LD[k].dom].kort}</td><td>${f.keer||1}</td><td>${esc(f.kz||gegevenTekst(f.gegeven)||'')}</td><td>${esc(f.juist||'')}</td><td>${f.rij||0}/${f.nodig}</td></tr>`).join('')||'<tr><td colspan="8" class="zacht">Geen open fouten.</td></tr>'}</tbody></table></div>
    <h2 class="sectie">Toetsen</h2><div class="kaart tabelwrap"><table><thead><tr><th>Datum</th><th>Soort</th><th>Niveau</th><th>Poging</th><th>Totaal</th><th>Geslaagd</th><th>Terug naar</th></tr></thead><tbody>${(j.toetsen||[]).slice().reverse().map(t=>`<tr><td>${datumKort(t['Datum/tijd'])}</td><td>${esc(t.Soort||'Niveautoets')}</td><td>${t.Niveau}</td><td>${t.Poging||''}</td><td>${t['Totaal %']}%</td><td>${t.Geslaagd}</td><td>${esc(t['Terug naar domeinen']||'')}</td></tr>`).join('')||'<tr><td colspan="7" class="zacht">Nog geen toetsen.</td></tr>'}</tbody></table></div>
    ${(j.fouten||[]).length?`<h2 class="sectie">Laatste fouten</h2><div class="kaart tabelwrap"><table><thead><tr><th>Datum</th><th>Niveau</th><th>Leerdoel</th><th>Vraagtype</th><th>Antwoord</th><th>Goed</th><th>Zeker/gok</th><th>Fouttype</th></tr></thead><tbody>${j.fouten.slice(-40).reverse().map(f=>`<tr><td>${datumKort(f['Datum/tijd'])}</td><td>${f.Niveau}</td><td>${esc(LD[f.Leerdoel]?LD[f.Leerdoel].naam:f.Leerdoel)}</td><td>${esc(f.Vraagtype)}</td><td>${esc(f['Gekozen optie']||gegevenTekst(f['Gegeven antwoord']))}</td><td>${esc(f['Juiste antwoord'])}</td><td>${esc(f['Zeker/gok'])}</td><td>${esc(f.Fouttype)}</td></tr>`).join('')}</tbody></table></div>`:''}
    </div>`;
  });
};
function download(naam,tekst,type){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([tekst],{type})); a.download=naam; document.body.appendChild(a); a.click(); setTimeout(()=>a.remove(),100) }
function exportCsv(){
  const ll=DOC.data.leerlingen.filter(l=>!DOC.klas||l.Klas===DOC.klas); if(!ll.length) return;
  const kop=Object.keys(ll[0]); const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  download('econiveau-'+(DOC.klas||'alle')+'-'+vandaag()+'.csv','﻿'+[kop.map(q).join(';')].concat(ll.map(l=>kop.map(k=>q(l[k])).join(';'))).join('\n'),'text/csv');
}
function exportJson(){ download('econiveau-'+vandaag()+'.json',JSON.stringify(DOC.data,null,1),'application/json') }
function exportLeerling(){ download('econiveau-'+DOC.detail.leerling.id+'.json',JSON.stringify(DOC.detail,null,1),'application/json') }

// ---------- itemanalyse: welke leerdoelen zijn te makkelijk of te moeilijk? ----------
async function docAnalyse(){
  let items;
  if(DOC.data.lokaal){ items=Object.keys(S.ld).filter(k=>S.ld[k].p3).map(k=>({ld:k,pogingen:S.ld[k].p3,goed:S.ld[k].g3||0,zekerFout:S.ld[k].zf3||0,leerlingen:1})) }
  else try{ items=(await api('analyse',{docentcode:DOC.code,klas:DOC.klas})).items }catch(e){ melding(esc(e.message)); return }
  DOC.sj=null; if(!DOC.data.lokaal) try{ const j=await api('itemanalyse',{docentcode:DOC.code}); DOC.sj=j.sjablonen||[]; DOC.sjMin=j.min||30 }catch(e){ DOC.sj=null }
  DOC.analyse=items.filter(x=>LD[x.ld]).map(x=>Object.assign(x,{p:Math.round(100*x.goed/x.pogingen),zf:Math.round(100*x.zekerFout/x.pogingen)})); go('docentAnalyse');
}
const signaal = x => x.pogingen<10?['te weinig data','zacht']:x.p>=90?['erg makkelijk: eerder overslaan of naar een lager niveau','groen']:x.p<40?['erg moeilijk: extra instructie of later aanbieden','rood']:x.zf>=25?['veel zeker-fout: hardnekkige misconceptie','rood']:['passend','groen'];
SCHERMEN.docentAnalyse=function(){
  const a=(DOC.analyse||[]).slice().sort((x,y)=>LD[x.ld].niv-LD[y.ld].niv||x.p-y.p);
  return `<div class="wrap"><div class="top"><button class="terug" onclick="go('docent')">← Dashboard</button><h1>Analyse van de vragen${DOC.klas?' · '+esc(DOC.klas):''}</h1><button class="knop zacht klein" onclick="analyseCsv()">CSV</button></div>
   <p class="zacht">Per leerdoel: het percentage goed bij de <b>eerste zelfstandige poging</b> (p-waarde). Tussen 40% en 90% is een opgave goed op niveau. Gebruik dit om instructie te plannen en om de indeling van leerdoelen over niveaus bij te stellen.</p>
   ${a.length?`<div class="kaart tabelwrap"><table><thead><tr><th>Leerdoel</th><th>Niveau</th><th>Pogingen</th><th>Leerlingen</th><th>% goed</th><th>% zeker-fout</th><th>Signaal</th></tr></thead><tbody>${a.map(x=>{ const [t,k]=signaal(x); return `<tr><td>${esc(LD[x.ld].naam)}</td><td>${LD[x.ld].niv}</td><td>${x.pogingen}</td><td>${x.leerlingen}</td><td>${balk(x.p)} ${x.p}%</td><td>${x.zf}%</td><td><span class="chip ${k}">${t}</span></td></tr>` }).join('')}</tbody></table></div>`:'<div class="kaart"><p>Nog geen gegevens. Zodra leerlingen oefenen, verschijnt hier per leerdoel hoe moeilijk het is.</p></div>'}${sjabloonHtml()}</div>${VOET()}`;
};
function analyseCsv(){ download('itemanalyse-'+vandaag()+'.csv',['leerdoel;niveau;domein;pogingen;leerlingen;% goed;% zeker-fout'].concat((DOC.analyse||[]).map(x=>[x.ld,LD[x.ld].niv,LD[x.ld].dom,x.pogingen,x.leerlingen,x.p,x.zf].join(';'))).join('\n'),'text/csv') }

// ---------- automatische kwaliteitscontrole per opgavesjabloon (leerdoel + vraagvorm) ----------
const VORMNAAM={open:'Zelf schrijven',mc:'Meerkeuze',sab:'Saboteur',tik:'Woorden aantikken',volgorde:'Volgorde',koppel:'Koppel',v3:'Drie antwoorden',faded1:'Voorbeeld (fase 1)',faded2:'Invuloefening (fase 2)'};
function sjabloonHtml(){
  if(DOC.data&&DOC.data.lokaal) return '<div class="kaart"><p class="zacht">De automatische kwaliteitscontrole werkt met de gegevens van alle leerlingen in de Sheet. In de lokale test is die niet beschikbaar.</p></div>';
  if(!DOC.sj) return '<div class="kaart"><p class="zacht">De kwaliteitscontrole kon niet worden geladen. Staat de nieuwste Code.gs in Apps Script (Implementeren › Nieuwe versie)?</p></div>';
  const rang={Verdacht:0,Geblokkeerd:1,'Werkt goed':3,Actief:2,'Te weinig gegevens':4};
  const l=DOC.sj.filter(x=>x.Sjabloon).sort((a,b)=>(rang[a.Status]??4)-(rang[b.Status]??4)||(b.Pogingen||0)-(a.Pogingen||0));
  const tel=st=>l.filter(x=>x.Status===st).length;
  const knop=x=>{ const sj=esc(x.Sjabloon); return x.Docent?`<button class="knop zacht klein" onclick="zetSjabloon('${sj}','')">Automatisch</button>`:x.Status==='Geblokkeerd'?`<button class="knop klein" onclick="zetSjabloon('${sj}','vrijgegeven')">Herstel</button>`:`<button class="knop zacht klein" onclick="zetSjabloon('${sj}','geblokkeerd')">Blokkeer</button>` };
  const chip={Verdacht:'rood',Geblokkeerd:'rood','Werkt goed':'groen',Actief:'groen','Te weinig gegevens':'zacht'};
  return `<h2 style="margin-top:28px">Automatische kwaliteitscontrole</h2>
   <p class="zacht">Per opgavesjabloon (leerdoel + vraagvorm) houdt het systeem bij hoe vaak hij goed gaat, hoe lang het duurt, hoe vaak leerlingen afhaken, en of <b>sterke leerlingen</b> hem vaker goed hebben dan zwakke (discriminatie). Vanaf ${DOC.sjMin} pogingen krijgt een sjabloon dat slecht lijkt te werken de status <b>verdacht</b>. Hij wordt dan nog wel aangeboden: bekijk hem zelf (of laat een vakgenoot kijken) en kies <b>Blokkeer</b> als hij echt niet deugt. Automatisch blokkeren staat uit, omdat de aantallen in een pilot klein zijn. Sjablonen die goed onderscheiden krijgen vaker een beurt. Met <b>Herstel</b> zet je een sjabloon terug.</p>
   <div class="hteller" style="max-width:520px"><div><b>${tel('Verdacht')}</b><small>verdacht</small></div><div><b>${tel('Geblokkeerd')}</b><small>geblokkeerd</small></div><div><b>${tel('Werkt goed')}</b><small>werkt goed</small></div><div><b>${tel('Te weinig gegevens')}</b><small>te weinig gegevens</small></div></div>
   ${l.length?`<div class="kaart tabelwrap"><table><thead><tr><th>Leerdoel</th><th>Vorm</th><th>Pogingen</th><th>% goed</th><th>Discr.</th><th>Afgehaakt</th><th>Tijd</th><th>Status</th><th></th></tr></thead><tbody>${l.map(x=>{ const ld=LD[x.Leerdoel]; const n=+x.Pogingen||0, sk=+x.Overgeslagen||0;
     return `<tr><td>${esc(ld?ld.naam:x.Leerdoel)}<br><small class="zacht">Niveau ${ld?ld.niv:x.Niveau} · ${esc(x.Leerdoel)}</small></td><td>${esc(VORMNAAM[x.Vorm]||x.Vorm)}</td><td>${n}</td><td>${n?Math.round(100*(+x.Goed||0)/n)+'%':'–'}</td><td>${x.Discriminatie===''||x.Discriminatie==null?'–':nl(+x.Discriminatie,2)}</td><td>${n+sk?Math.round(100*sk/(n+sk))+'%':'–'}</td><td>${x['Gem. tijd (s)']?x['Gem. tijd (s)']+' s':'–'}</td><td><span class="chip ${chip[x.Status]||'zacht'}">${esc(x.Status||'')}</span>${x.Reden?`<br><small class="zacht">${esc(x.Reden)}</small>`:''}</td><td>${knop(x)}</td></tr>` }).join('')}</tbody></table></div>`:'<div class="kaart"><p class="zacht">Nog geen gegevens. Na elke gemaakte opgave komt er een regel bij in het tabblad Sjablonen van de Sheet.</p></div>'}`;
}
async function zetSjabloon(sj,status){
  try{ await api('sjabloonstatus',{docentcode:DOC.code,sj,status}); const j=await api('itemanalyse',{docentcode:DOC.code}); DOC.sj=j.sjablonen||[]; SJ.t=0; melding(status==='vrijgegeven'?'Sjabloon hersteld: hij wordt weer aangeboden.':status==='geblokkeerd'?'Sjabloon geblokkeerd.':'Sjabloon staat weer op automatisch.'); go('docentAnalyse') }catch(e){ melding(esc(e.message)) }
}

// Instructiegroepjes: leerlingen met dezelfde denkfout samen, plus per leerling de eigen denkfouten.
function instructieGroepjesHtml(d){
  const m=(d.topmisc||[]).filter(t=>t.wie&&t.wie.length);
  if(!m.length) return d.topmisc&&d.topmisc.length?'<p class="zacht klein">Instructiegroepjes verschijnen zodra Code.gs is bijgewerkt (nieuwe versie implementeren).</p>':'';
  const groepen=m.filter(t=>t.wie.length>=2).slice(0,6);
  const perLl={}; m.forEach(t=>t.wie.forEach(w=>{ (perLl[w.id]=perLl[w.id]||{naam:w.naam,mis:[]}).mis.push({naam:t.naam,keer:w.keer}) }));
  const ll=Object.values(perLl).sort((a,b)=>String(a.naam).localeCompare(String(b.naam)));
  return `<h2 class="sectie">Voorstel instructiegroepjes${DOC.klas?' in '+esc(DOC.klas):''}</h2><p class="zacht klein">Leerlingen met dezelfde denkfout bij elkaar. Een groepje van 3 tot 6 leerlingen, tien minuten aan de instructietafel, werkt het best. Leerlingen kunnen in meer groepjes staan: begin bij de bovenste.</p>
   <div class="groepjes">${groepen.length?groepen.map((t,i)=>`<div class="kaart"><span class="eyebrow" style="color:var(--knop)">Groepje ${i+1} · ${t.wie.length} leerlingen</span><h3 style="margin:6px 0">${esc(t.naam)}</h3><p class="klein">${t.wie.slice(0,8).map(w=>esc(w.naam)+` <span class="zacht">(${w.keer}×)</span>`).join(', ')}${t.wie.length>8?` en nog ${t.wie.length-8}`:''}</p><p class="zacht klein">${esc(misTip(t.naam))}</p></div>`).join(''):'<p class="zacht">Nog geen denkfout die bij twee of meer leerlingen voorkomt.</p>'}</div>
   <details style="margin-top:10px"><summary><b>Denkfouten per leerling</b></summary><div class="kaart tabelwrap"><table><thead><tr><th>Leerling</th><th>Denkfouten (meest voorkomend eerst)</th></tr></thead><tbody>${ll.map(l=>`<tr><td>${esc(l.naam)}</td><td class="klein">${l.mis.sort((a,b)=>b.keer-a.keer).slice(0,4).map(x=>esc(x.naam)+` (${x.keer}×)`).join(' · ')}</td></tr>`).join('')}</tbody></table></div></details>`;
}

// ---------- terugblik van vandaag: de drie meest gemaakte denkfouten, met een uitlegopgave voor op het bord ----------
function serverMeldingHtml(){
  if(!serverModus()||!serverVersie||serverVersie>=SERVER_MIN) return '';
  return `<div class="kaart servermelding"><b>De server is ouder dan de app.</b> Plak de nieuwe <code>server/Code.gs</code> in Apps Script en kies Implementeren › Implementaties beheren › bewerken › Nieuwe versie. Zet daarna bij Projectinstellingen › Scripteigenschappen je docentcode als <code>DOCENT_CODE</code>, dan blijft die bij volgende updates staan. <span class="zacht">(server ${serverVersie}, app vraagt ${SERVER_MIN})</span></div>`;
}
function terugblikHtml(d){
  if(!d.topmiscVandaag) return '';   // oude server
  const t=d.topmiscVandaag.slice(0,3); const waar=DOC.klas?' in '+esc(DOC.klas):'';
  if(!t.length) return `<div class="kaart" style="margin-bottom:18px"><h3 class="kaartkop">Terugblik van vandaag</h3><p class="klein zacht" style="margin:0">Vandaag nog geen denkfouten${waar}. Vernieuw aan het eind van de les.</p></div>`;
  DOC.terug=t;
  return `<div class="kaart" style="margin-bottom:18px"><h3 class="kaartkop">Terugblik van vandaag${waar}</h3>
    <p class="klein zacht" style="margin:0 0 8px">De denkfouten die vandaag het vaakst voorkwamen. Bespreek de bovenste klassikaal: zet een uitlegopgave op het bord, laat leerlingen eerst zelf antwoorden en toon dan de uitleg met de denkfout ernaast.</p>
    ${t.map((x,i)=>{ const ld=(x.leerdoelen||[]).find(k=>LD[k]);
      return `<div class="rij" style="align-items:flex-start;gap:12px"><div style="flex:1"><b>${i+1}. ${esc(x.naam)}</b> <span class="zacht klein">· ${x.leerlingen} leerling${x.leerlingen===1?'':'en'}, ${x.keer} keer${x.zeker?`, ${x.zeker} keer zeker`:''}${ld?` · vooral bij ${esc(LD[ld].naam)}`:''}</span><div class="klein">${esc(misTip(x.naam))}</div></div>${ld?`<button class="knop klein" onclick="bordOpgave('${ld}',${i})">Op het bord</button>`:''}</div>` }).join('')}</div>`;
}
function bordOpgave(ldId,i){
  const ld=LD[ldId]; if(!ld) return;
  const it=maakItem(ldId,{trede:3,vorm:ld.opties?'mc':'open',bron:'bord'});
  const juist=it.vorm==='mc'?((it.opties||[]).find(o=>o.goed)||{}).t:(ld.antw?antwTekst(ld,it.v):'');
  const naam=DOC.terug&&DOC.terug[i]?DOC.terug[i].naam:'';
  const oud=$('#bord'); if(oud) oud.remove();
  const el=document.createElement('div'); el.id='bord'; el.className='bord';
  el.innerHTML=`<div class="wrap"><span class="eyebrow">${esc(naam||'Uitlegopgave')} · Niveau ${ld.niv} · ${esc(ld.naam)}</span>
    ${it.tekst?`<div class="leestekst">${it.tekst}</div>`:''}<div class="vraag" style="margin-top:12px">${it.vraag}${it.dictee?` <span class="zacht">(dictee: ${esc(it.dictee)})</span>`:''}</div>${it.fig?`<div class="figuur">${it.fig}</div>`:''}
    ${it.vorm==='mc'?`<ol type="A" class="vraag" style="font-size:clamp(18px,2vw,26px)">${it.opties.map(o=>`<li>${o.t}</li>`).join('')}</ol>`:''}
    <div id="bordUit" hidden style="margin-top:18px"><div class="fb goed"><b>Antwoord: ${juist||'zie de uitwerking'}</b></div>${uitwerkingHtml(it)||`<p>${ld.uitleg}</p>`}${contrastHtml(it)}</div>
    <div class="bordvoet"><button class="knop" onclick="const u=$('#bordUit');u.hidden=!u.hidden;this.textContent=u.hidden?'Toon de uitwerking':'Verberg de uitwerking'">Toon de uitwerking</button><button class="knop zacht" onclick="bordOpgave('${ldId}',${i})">Andere opgave</button><button class="knop zacht" onclick="$('#bord').remove()">Sluiten</button></div></div>`;
  document.body.appendChild(el); try{ toegankelijk(el) }catch(e){}
}

// ===== Kerndoelenkaart: welke kerndoelen economie komen aan bod, per niveau =====
// Voor de leerkracht, de intern begeleider en het gesprek met de inspectie. De kaart leest de kerndoelen uit de thema's (veld kd).
// Omschrijvingen zijn in eigen woorden; de officiële tekst staat bij SLO (zie BRONNEN.md).
const KERNDOELEN = {
  vo:{naam:'Onderbouw voortgezet onderwijs',niv:[7,8,9],doelen:[
    ['27A','Het economisch systeem','sectoren, markten, organisatievormen, handel en EU, en de rol van de overheid'],
    ['27B','Keuzes en gevolgen','schaarste, eigen en algemeen belang, inkomen en schulden, samenwerken, en gevolgen voor mens en milieu']]}
};
// kd-tekst naar codes: 'vo 27A · vo 27B' -> vo:27A, vo:27B
function kdCodes(kd){ const uit=new Set();
  String(kd||'').split('·').forEach(seg=>{ const sec=(seg.match(/\b(po|vo)\b/)||[])[1]; if(sec) (seg.match(/\b27[AB]\b/g)||[]).forEach(c=>uit.add(sec+':'+c)) });
  return [...uit] }
const kerndoelAanbod = (sec,code,niv) => { const th=THEMAS.filter(t=>niv>=t.van&&niv<=t.tot&&kdCodes(t.kd).includes(sec+':'+code));
  return {th,lds:LDS.filter(l=>l.niv===niv&&th.some(t=>t.nr===l.tv))} };
SCHERMEN.kerndoelen=function(p){
  const open=Object.entries(KERNDOELEN).filter(([,x])=>Math.max(...x.niv)<=NIV_OPEN), wens=(p&&p.sec)||DOC.kdSec, sec=open.some(([k])=>k===wens)?wens:'vo'; DOC.kdSec=sec; const K=KERNDOELEN[sec];
  const cel=(code,n)=>{ const a=kerndoelAanbod(sec,code,n); return a.lds.length?`<td class="kdcel"><span title="${esc(a.th.map(t=>t.naam).join(', '))}">${a.lds.length}</span></td>`:'<td class="kdcel leeg">–</td>' };
  return `<div class="wrap"><div class="top geenprint"><button class="terug" onclick="go(S&&S.niv?'home':DOC.data?'docent':'welkom')">← Terug</button><h1>Kerndoelenkaart</h1><button class="knop zacht klein" onclick="window.print()">🖨 Printen</button></div>
   <h1 class="alleenprint">Kerndoelenkaart economie · ${esc(K.naam)}</h1>
   <p class="zacht">Het getal is het aantal leerdoelen in de app bij dit kerndoel, op dit niveau. Alles in de app is op het scherm te oefenen. Zelf onderzoek doen en samen praten over keuzes hoort bij uw eigen lessen.</p>
   ${open.length<2?'':`<div class="nivkeuze geenprint" role="group" aria-label="Schoolsoort">${open.map(([k,x])=>`<button class="${k===sec?'aan':''}" onclick="go('kerndoelen',{sec:'${k}'})">${esc(x.naam)}</button>`).join('')}</div>`}
   <div class="kaart tabelwrap" style="margin-top:12px"><table class="kdtabel"><thead><tr><th>Kerndoel</th>${K.niv.map(n=>`<th>Niv. ${n}<br><span class="zacht klein">${esc(nivInfo(n).ref)}</span></th>`).join('')}</tr></thead>
   <tbody>${K.doelen.map(([code,naam,uit])=>`<tr><th scope="row">${esc(code)} ${esc(naam)}<br><span class="zacht klein">${esc(uit)}</span></th>${K.niv.map(n=>cel(code,n)).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="zacht klein">Bron: SLO, conceptkerndoelen Mens en maatschappij, onderbouw vo, kerndoel 27, hier kort samengevat. Afgedrukt op ${new Date().toLocaleDateString('nl-NL')}.</p>
  </div>${VOET()}`;
};

// ===== Ouderoverzicht: wekelijks rapportje (sterk, moeite, tip voor thuis), te printen of te delen =====
// Gebruikt alleen wat al op het apparaat staat; er worden geen nieuwe persoonsgegevens verzameld.
// Tips: samen praten over nieuws, regels en keuzes thuis is het krachtigst (gesprek aan tafel, voorbeelden uit de buurt).
const THUISTIP = {
  keuzes:["Bespreek een echte keuze in het gezin, zoals een uitje. Wat geeft u ervoor op?", "Bespreek een echte keuze in het gezin, zoals een uitje. Wat geeft u ervoor op?"],
  kopen:["Vergelijk samen twee verpakkingen in de winkel op prijs per kilo of liter.", "Vergelijk samen twee verpakkingen in de winkel op prijs per kilo of liter."],
  rondkomen:["Maak samen een begroting van zakgeld of het loon van een bijbaan.", "Maak samen een begroting van zakgeld of het loon van een bijbaan."],
  bank:["Zoek samen op wat een lening van 1000 euro na een jaar kost.", "Zoek samen op wat een lening van 1000 euro na een jaar kost."],
  markt:["Volg samen een paar weken de prijs van één product. Wat kan de oorzaak zijn?", "Volg samen een paar weken de prijs van één product. Wat kan de oorzaak zijn?"],
  marktvormen:["Tel samen hoeveel aanbieders er zijn van internet, brood en kraanwater.", "Tel samen hoeveel aanbieders er zijn van internet, brood en kraanwater."],
  werk:["Bekijk samen een loonstrook en zoek het bruto- en het nettoloon op.", "Bekijk samen een loonstrook en zoek het bruto- en het nettoloon op."],
  bedrijf:["Reken samen uit wat een kraampje op een markt kost en kan opleveren.", "Reken samen uit wat een kraampje op een markt kost en kan opleveren."],
  belasting:["Zoek samen de btw op een kassabon en bedenk waar dat geld heen gaat.", "Zoek samen de btw op een kassabon en bedenk waar dat geld heen gaat."],
  zekerheid:["Praat over wat er in uw gezin zou gebeuren als een inkomen wegvalt.", "Praat over wat er in uw gezin zou gebeuren als een inkomen wegvalt."],
  handel:["Zoek samen op de etiketten van vijf kledingstukken waar ze gemaakt zijn.", "Zoek samen op de etiketten van vijf kledingstukken waar ze gemaakt zijn."],
  welvaart:["Bedenk samen één ding dat u kunt repareren in plaats van vervangen.", "Bedenk samen één ding dat u kunt repareren in plaats van vervangen."]
};
// Wat ouders beter niet doen: één zin per thema.
const NIET_DOEN = {
  keuzes:"Noem een keuze niet meteen dom; vraag eerst welke voordelen uw kind zag.",
  kopen:"Zeg niet dat een bon altijd nodig is om te ruilen; een ander bewijs kan ook.",
  rondkomen:"Vul een tekort niet meteen aan; laat uw kind eerst zelf een oplossing bedenken.",
  bank:"Zeg niet dat lenen altijd slecht is; bespreek liever wanneer het past.",
  markt:"Zeg niet dat een hoge prijs altijd graaien is; zoek samen naar de oorzaak.",
  marktvormen:"Gebruik monopolie niet voor elk groot bedrijf; het gaat om één aanbieder.",
  werk:"Noem bruto en netto niet door elkaar; dat verwart.",
  bedrijf:"Gebruik omzet en winst niet als hetzelfde woord.",
  belasting:"Geef uw politieke mening niet als feit; laat uw kind zelf afwegen.",
  zekerheid:"Praat niet neerbuigend over mensen met een uitkering; pech kan iedereen treffen.",
  handel:"Zeg niet dat import altijd slecht is voor Nederland.",
  welvaart:"Maak uw kind niet bang over het klimaat; bespreek wat mensen kunnen doen."
};
// In woorden in plaats van percentages: ouders zien inzet en groei, geen cijfer dat zorgen geeft.
const stand = b => b>=80?'stevig':b>=50?'op weg':b>0?'in opbouw':'nog niet geoefend';
function weekBegin(d=new Date()){ const t=new Date(d.getFullYear(),d.getMonth(),d.getDate()); const dn=t.getDay()||7; t.setDate(t.getDate()-dn+1); return t.getTime() }
function ouderData(){
  const wb=weekBegin(); const n=S.niv;
  const geoefend=Object.entries(S.ld).filter(([id,x])=>LD[id]&&(x.u||x.l||0)>=wb).map(([id,x])=>({ld:LD[id],x}));
  const subs={}; geoefend.forEach(({ld,x})=>{ const k=ld.dom+'|'+ld.sub; (subs[k]=subs[k]||{dom:ld.dom,sub:ld.sub,b:[],n:0}).b.push(x.b); subs[k].n+=x.n||0 });
  const lijst=Object.values(subs).map(s=>Object.assign(s,{gem:Math.round(s.b.reduce((a,b)=>a+b,0)/s.b.length)}));
  const sterk=lijst.filter(s=>s.gem>=70).sort((a,b)=>b.gem-a.gem).slice(0,3);
  let moeite=lijst.filter(s=>s.gem<55).sort((a,b)=>a.gem-b.gem).slice(0,3);
  const fbNieuw=fbOpen().filter(([k,f])=>(f.t||0)>=wb);
  if(!moeite.length){ const m={}; fbOpen().forEach(([k])=>{ const l=LD[k]; const key=l.dom+'|'+l.sub; m[key]=m[key]||{dom:l.dom,sub:l.sub,gem:ldS(k).b,b:[],n:0} }); moeite=Object.values(m).slice(0,2) }
  const min=Math.round((S.week&&S.week[weekId()]||0)/60);
  return {n,min,geoefend:geoefend.length,sterk,moeite,fbNieuw:fbNieuw.length,dom:DOMEINEN.map(d=>({d,b:domB(n,d.id)}))};
}
function ouderTekst(o){
  const naam=S.naam.split(' ')[0];
  const r=[`Economie op Niveau · weekoverzicht van ${naam} (${S.klas}), week van ${new Date(weekBegin()).toLocaleDateString('nl-NL',{day:'numeric',month:'long'})}`,'',
    `Niveau ${o.n}${nivInfo(o.n)&&nivInfo(o.n).ref?' ('+nivInfo(o.n).ref+')':''}. Deze week ${o.min} minuten geoefend aan ${o.geoefend} onderwerpen.`,
    'Per domein: '+o.dom.map(x=>`${x.d.naam}: ${stand(x.b)}`).join(', ')+'.',''];
  r.push('Gaat goed: '+(o.sterk.length?o.sterk.map(s=>subVan(s.dom,s.sub).naam).join(', '):'nog niets duidelijk sterk deze week; meer oefenen helpt.'));
  r.push('Kost nog moeite: '+(o.moeite.length?o.moeite.map(s=>subVan(s.dom,s.sub).naam).join(', '):'niets opvallends.'));
  const tip=o.moeite[0]?THUISTIP[o.moeite[0].sub]:null; if(tip) r.push('','Tip voor thuis: '+tip[S.niv<=6?0:1]);
  const niet=o.moeite[0]?NIET_DOEN[o.moeite[0].sub]:null; if(niet) r.push('Doe liever niet: '+niet);
  return r.join('\n');
}
SCHERMEN.ouders=function(){
  const o=ouderData(), naam=esc(S.naam.split(' ')[0]);
  const tip=o.moeite[0]?THUISTIP[o.moeite[0].sub]:null;
  const chip=s=>`<li><b style="color:${DOM[s.dom].k}">${esc(subVan(s.dom,s.sub).naam)}</b> <span class="zacht">${esc(DOM[s.dom].naam)}</span></li>`;
  const niet=o.moeite[0]?NIET_DOEN[o.moeite[0].sub]:null;
  return `<div class="wrap smal ouders"><div class="top"><h1>Voor ouders</h1><span class="chip">Week van ${new Date(weekBegin()).toLocaleDateString('nl-NL',{day:'numeric',month:'long'})}</span></div>
   <div class="kaart"><p style="margin-top:0">Dit is het weekoverzicht van <b>${naam}</b> (${esc(S.klas)}), nu op <b>niveau ${o.n}</b>${nivInfo(o.n)&&nivInfo(o.n).ref?' · '+esc(nivInfo(o.n).ref):''}.</p>
    <div class="statstrook"><div><b>${o.min}</b><span>minuten deze week</span></div><div><b>${o.geoefend}</b><span>onderwerpen geoefend</span></div><div><b>${o.fbNieuw}</b><span>nieuwe fouten om te herhalen</span></div></div>
    <div style="margin-top:14px">${o.dom.map(x=>`<div class="minirij"><span>${esc(x.d.kort||x.d.naam)}</span>${balk(x.b,x.d.k)}<b>${stand(x.b)}</b></div>`).join('')}</div></div>
   <div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:#1b6e4c">Gaat goed</span>${o.sterk.length?`<ul class="ouderlijst">${o.sterk.map(chip).join('')}</ul>`:`<p class="zacht">Deze week nog niets duidelijk sterk. Een paar korte oefenmomenten helpen al.</p>`}
    <span class="eyebrow" style="color:var(--fout);display:block;margin-top:14px">Kost nog moeite</span>${o.moeite.length?`<ul class="ouderlijst">${o.moeite.map(chip).join('')}</ul>`:`<p class="zacht">Niets opvallends.</p>`}</div>
   ${tip?`<div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:var(--knop)">Tip voor thuis</span><p>${esc(tip[S.niv<=6?0:1])}</p>${niet?`<p><b>Doe liever niet:</b> ${esc(niet)}</p>`:''}<p class="zacht klein">Kort en vaak werkt beter dan lang: tien minuten per dag is genoeg. Samen praten over het nieuws en over keuzes helpt het meest. Vraag vooral: "Waarom vind je dat?" en "Hoe weet je dat?" Uw eigen mening hoeft uw kind niet over te nemen.</p></div>`:''}
   <p class="zacht klein" style="margin-top:14px">Wat de woorden betekenen: <b>stevig</b> = gaat meestal goed, <b>op weg</b> = gaat steeds beter, <b>in opbouw</b> = net begonnen of nog lastig. Het niveau in de app is een indicatie, geen schooloordeel. Wie ziet wat: de docent ziet de voortgang en fouten van de klas; u ziet dit overzicht hier, en het niveau en de voortgang in het ouderportaal op op-niveau.nl.</p>
   <div class="voet" style="justify-content:flex-start"><button class="knop" onclick="window.print()">Printen of als pdf bewaren</button><button class="knop zacht" onclick="ouderKopieer()">Tekst kopiëren</button><button class="knop zacht" onclick="go('home')">Terug</button></div></div>`;
};
function ouderKopieer(){ const t=ouderTekst(ouderData()); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>melding('Gekopieerd. Plak het in een mail of app.')).catch(()=>{ prompt('Kopieer deze tekst:',t) }) }

// ===== Oefentoetsen onder toetsomstandigheden: toetsen voor de onderbouw van het voortgezet onderwijs =====
// Vaste tijd met klok, geen uitleg of hulp tijdens de toets. De verdeling over de domeinen volgt de nadruk van de
// kerndoelen 27A en 27B.
// Een oefentoets verandert het niveau niet en levert geen diploma op; fouten gaan wel naar de foutenbank.
const EXAMENS=[
  {id:'kl2',naam:'Oefentoets economie · klas 1 en 2',ref:'klas 1-2',niveaus:[7,8],n:30,min:40,voor:'Voor klas 1 en 2',info:'Alle zes domeinen door elkaar, op het niveau van klas 1 en 2.',verdeling:{K:.15,G:.2,M:.2,W:.2,O:.15,I:.1}},
  {id:'ob',naam:'Eindtoets onderbouw · economie',ref:'klas 3',niveaus:[8,9],n:30,min:45,voor:'Voor klas 2 en 3 havo en vwo',info:'Alle zes domeinen door elkaar, op het niveau van het eind van de onderbouw.',verdeling:{K:.15,G:.2,M:.2,W:.2,O:.15,I:.1}},
].filter(e=>Math.max(...e.niveaus)<=NIV_OPEN);
SCHERMEN.oefentoets=function(){
  const laatste=id=>(S.toetsen||[]).filter(t=>t.soort==='Oefentoets'&&t.examen===id).slice(-1)[0];
  return `<div class="wrap smal"><div class="top"><h1>Oefentoets</h1></div><p class="zacht">Oefen onder toetsomstandigheden: met een vaste tijd en zonder uitleg tussendoor. De klok is verborgen tot je hem zelf aanzet; in de laatste 5 minuten zie je hem altijd. Na afloop zie je je score per domein en bekijk je je fouten.</p>
   ${EXAMENS.filter(e=>Math.max(...e.niveaus)<=nivPlafond()).map(e=>{ const l=laatste(e.id); return `<div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:var(--knop)">${esc(e.voor)} · ${e.ref}</span><h2 style="margin:6px 0">${esc(e.naam)}</h2><p>${esc(e.info)}</p><p class="zacht klein">${e.n} opgaven · ${Math.round(e.min*(S.rustig?1.5:1))} minuten${S.rustig?' (met extra tijd)':''}${l?` · vorige keer ${l.totaal}% (${datumKort(l.tijd)})`:''}</p><div class="voet" style="justify-content:flex-start"><button class="knop" onclick="startOefentoets('${e.id}')">Start oefentoets</button></div></div>` }).join('')}</div>`;
};
// toets volgens de verdeling over de domeinen, met de niveaus door elkaar; liefst toetsopgaven (ld.ctx) en elk leerdoel hooguit één keer
function maakToetsVolgensWijzer(e,bron){
  const per={}; let rest=e.n; DOMEINEN.forEach(d=>{ per[d.id]=Math.round(e.n*e.verdeling[d.id]); rest-=per[d.id] }); per[DOMEINEN[0].id]+=rest;
  const slots=[]; DOMEINEN.forEach(d=>{ for(let i=0;i<per[d.id];i++) slots.push({dom:d.id,niv:e.niveaus[i%e.niveaus.length]}) });
  const items=[];
  const gezien=new Set();   // nooit twee keer dezelfde vraag (zie uniekItem in toets.js)
  const maak=id=>uniekItem(()=>{ let it=maakItem(id,{trede:3,bron}); if(!['open','mc','tik','sab'].includes(it.vorm)) it=maakItem(id,{trede:3,vorm:VAST(it),bron}); return it },gezien);
  slots.forEach(x=>{ const lds=shuffle(LDS.filter(l=>l.niv===x.niv&&l.dom===x.dom&&!l.oefen)).sort((a,b)=>(b.ctx?1:0)-(a.ctx?1:0)); let gekozen=null;
    const vrij=lds.filter(l=>!items.some(y=>y.ld===l.id)); for(const ld of (vrij.length?vrij:lds)){ try{ gekozen=maak(ld.id); break }catch(err){} }
    if(gekozen) items.push(gekozen) });
  return shuffle(items);
}
const maakToetsItems=(niveaus,n,bron)=>maakToetsVolgensWijzer({n,niveaus,verdeling:Object.fromEntries(DOMEINEN.map(d=>[d.id,1/DOMEINEN.length]))},bron);
function startOefentoets(id){
  const e=EXAMENS.find(x=>x.id===id); if(!e||Math.max(...e.niveaus)>nivPlafond()) return go('home'); const items=maakToetsVolgensWijzer(e,'toets');
  SES={soort:'toets',oefentoets:e,titel:'Oefentoets '+e.naam,niv:Math.max(...e.niveaus),herk:null,items:zonderTweelingen(items),antw:[],res:[],i:0,n:items.length,start:Date.now(),eind:Date.now()+e.min*60000*(S.rustig?1.5:1)};
  toetsKlokStart(); volgendeItem();
}
const REF_GRENS=70;   // eigen indicatiegrens per referentieniveau (geen officiële cesuur)
let toetsKlokTimer=null;
function toetsKlokStart(){ clearInterval(toetsKlokTimer); toetsKlokTimer=setInterval(toetsKlokTik,1000) }
function toetsKlokTik(){
  if(!SES||!SES.eind){ clearInterval(toetsKlokTimer); return }
  const rest=Math.max(0,SES.eind-Date.now()); const el=$('#toetsKlok');
  // De klok staat standaard verborgen (tijdsdruk kan toetsangst versterken); de leerling kan hem zelf tonen.
  // In de laatste 5 minuten is hij altijd zichtbaar.
  if(el){ const m=Math.floor(rest/60000), s=Math.floor(rest/1000)%60; const zien=S.klokZien||rest<5*60000; el.textContent=zien?`⏱ ${m}:${String(s).padStart(2,'0')}`:'⏱ Toon tijd'; el.title=zien?'Tik om de klok te verbergen':'Tik om de resterende tijd te zien'; el.classList.toggle('bijna',rest<5*60000) }
  if(rest<=0&&SES.soort==='toets'){ clearInterval(toetsKlokTimer); melding('De tijd is om.');
    // niet-gemaakte opgaven tellen als fout
    for(let i=SES.antw.length;i<SES.items.length;i++){ SES.antw.push({it:SES.items[i],res:{goed:false,gegeven:'(niet gemaakt)',juist:'',zeker:null}}); SES.res.push(false) }
    SES.i=SES.n; eindeToets() }
}
const _naRenderToets=naRender;
naRender=function(){ _naRenderToets(); try{ if(SES&&SES.eind&&SES.soort==='toets'){ const top=$('#qz .top'); if(top&&!$('#toetsKlok')) top.insertAdjacentHTML('beforeend','<button type="button" class="chip toetsklok" id="toetsKlok" onclick="S.klokZien=!S.klokZien;bewaar(false);toetsKlokTik()"></button>'); toetsKlokTik() } }catch(e){} };
const _eindeToetsGewoon=eindeToets;
eindeToets=function(){
  if(!SES||!SES.oefentoets&&!SES.meting) return _eindeToetsGewoon();
  clearInterval(toetsKlokTimer); oefenActief=false;
  const e=SES.oefentoets||SES.meting, per={};
  DOMEINEN.forEach(d=>{ const l=SES.antw.filter(a=>a.it.dom===d.id); if(l.length) per[d.id]=Math.round(100*l.filter(a=>a.res.goed).length/l.length) });
  const totaal=Math.round(100*SES.antw.filter(a=>a.res.goed).length/Math.max(1,SES.antw.length));
  const perRef={}; if(e.refNiv) Object.entries(e.refNiv).forEach(([n,ref])=>{ const l=SES.antw.filter(a=>a.it.niv===+n); if(l.length) perRef[ref]=Math.round(100*l.filter(a=>a.res.goed).length/l.length) });
  const soort=SES.meting?SES.meting.soort:'Oefentoets';
  const t={eid:eid(),tijd:Date.now(),soort,examen:e.id,niveau:SES.niv,totaal,perDomein:per,geslaagd:totaal>=DREMPEL,duurMin:Math.round((Date.now()-SES.start)/60000),terug:[]}; if(Object.keys(perRef).length) t.perRef=perRef;
  S.toetsen=S.toetsen.concat([t]); SES.antw.forEach(a=>{ if(a.it&&a.res.gegeven!=='(niet gemaakt)') verwerkStil(a.it,a.res) });
  event(Object.assign({t:'toets'},t)); bewaar();
  SES.uitslag=Object.assign({},t,{perDomein:per});
  const fout=SES.antw.filter(a=>!a.res.goed).length;
  if(SES.meting) return metingKlaar(t);
  go('uitslag',{html:`<div class="wrap smal"><div class="kaart mid"><span class="eyebrow" style="color:var(--knop)">Oefentoets ${esc(e.naam)}</span>
   <div class="cijfer ${totaal>=DREMPEL?'vold':''}">${totaal}%</div>
   <h2>${totaal>=80?'Sterk! Op dit niveau ben je klaar voor de echte toets.':totaal>=60?'Bijna. Oefen nog gericht op je zwakste domein.':'Hier valt nog veel te winnen. Begin bij je zwakste domein.'}</h2>
   <div style="text-align:left;margin:16px auto;max-width:420px">${Object.keys(per).map(d=>`<div class="minirij"><span>${DOM[d].kort}</span>${balk(per[d],DOM[d].k)}<b>${per[d]}%</b></div>`).join('')}</div>
   ${Object.keys(perRef).length?`<div style="text-align:left;margin:16px auto;max-width:420px"><span class="eyebrow">Per niveau</span>${Object.entries(perRef).map(([r,x])=>`<div class="minirij"><span>${r}</span>${balk(x,'var(--knop)')}<b>${x}%</b></div>`).join('')}<p class="zacht klein">${perRef['2F']>=REF_GRENS?'Je beheerst 1F en zit op 2F-niveau.':perRef['1F']>=REF_GRENS?'Je beheerst 1F. Voor 2F valt nog wat te winnen.':'Oefen eerst verder op 1F-niveau.'} Dit is een indicatie: de echte doorstroomtoets maakt geen grens bekend, wij rekenen met ${REF_GRENS}% goed.</p></div>`:''}
   <p class="zacht">${SES.antw.length} opgaven in ${t.duurMin} minuten.</p>
   <div class="voet" style="justify-content:center">${fout?`<button class="knop" onclick="SES.ri=0;toonReview()">Bekijk je fouten</button>`:''}<button class="knop zacht" onclick="go('oefentoets')">Naar oefentoetsen</button></div></div></div>`});
};

// ===== Effectmeting: voormeting en nameting (zelfde opgavesoorten, andere opgaven) met rapportage =====
// De voormeting legt vast welke leerdoelen en welk niveau gemeten zijn; de nameting gebruikt precies dezelfde leerdoelen,
// met nieuwe opgaven. Zo zijn de twee metingen vergelijkbaar. Geen feedback tijdens de meting, wel een tijdslimiet.
const METING = {n:24, min:30, minDagen:28};   // 4 vragen per domein (6 domeinen)
const metingStaat = () => S.meting||{};
function startMeting(soort){
  const m=metingStaat(); let niv, lds;
  if(soort==='Voormeting'){ niv=S.niv; lds=[]; DOMEINEN.forEach(d=>{ const l=shuffle(LDS.filter(x=>x.niv===niv&&x.dom===d.id&&!x.oefen&&(x.antw||x.opties))); for(let i=0;i<METING.n/DOMEINEN.length&&l.length;i++) lds.push(l[i%l.length].id) }) }
  else { if(!m.voor){ melding('Maak eerst de voormeting.'); return } niv=m.voor.niv; lds=m.voor.lds }
  const gezien=new Set(); const items=lds.map(id=>uniekItem(()=>{ let it=maakItem(id,{trede:3,bron:'toets'}); if(!['open','mc'].includes(it.vorm)) it=maakItem(id,{trede:3,vorm:VAST(it),bron:'toets'}); return it },gezien));
  SES={soort:'toets',meting:{id:soort.toLowerCase(),naam:soort,soort,lds},titel:soort+' · niveau '+niv,niv,herk:null,items:shuffle(items),antw:[],res:[],i:0,n:items.length,start:Date.now(),eind:Date.now()+METING.min*60000*(S.rustig?1.5:1)};
  toetsKlokStart(); volgendeItem();
}
function metingKlaar(t){
  const m=Object.assign({},metingStaat()); const reg={tijd:t.tijd,niv:t.niveau,totaal:t.totaal,per:t.perDomein,lds:SES.meting.lds};
  // per leerdoel: aantal opgaven en aantal goed, en hoe vaak het kind dat leerdoel al zelf oefende (controle binnen het kind)
  try{ reg.perLd={}; (SES.antw||[]).forEach(a=>{ if(a&&a.it&&a.it.ld){ const p=reg.perLd[a.it.ld]||[0,0]; p[0]++; if(a.res&&a.res.goed) p[1]++; reg.perLd[a.it.ld]=p } });
    reg.oef=Object.fromEntries(reg.lds.map(id=>[id,(S.ld&&S.ld[id]&&S.ld[id].p3)||0])) }catch(e){}
  if(t.soort==='Voormeting') m.voor=reg; else { m.na=reg; try{ const e=metingEffect(m.voor,reg); if(e) event(e) }catch(e){} }
  S.meting=m; bewaar();
  go('meting');
}
// Leereffect binnen hetzelfde kind (rapport 22-12 §5.2, keuring 16 LE-4): groei per leerdoel uit de meting, ingedeeld naar hoe vaak
// het kind dat leerdoel tussen start- en eindmeting zelf oefende (0, 1-2, 3-5, 6 of meer keer). Leerdoelen die bij de start al
// helemaal goed waren, tellen niet mee (die kunnen niet groeien). Dit is een samenhang, geen bewijs van effect: een kind oefent vooral
// wat het nog niet kon. Alleen getallen naar de server (gepseudonimiseerd bij het kind, alleen als groepsgetal gerapporteerd).
const METING_DOSIS = [[0,0,'0'],[1,2,'12'],[3,5,'35'],[6,1e9,'6']];
function metingEffect(voor,na){
  if(!voor||!voor.perLd||!voor.oef||!na||!na.perLd||!na.oef) return null;
  const gr={};
  for(const id of Object.keys(na.perLd)){ const pv=voor.perLd[id], pn=na.perLd[id]; if(!pv||!pv[0]||!pn[0]||pv[1]>=pv[0]) continue;
    const k=Math.max(0,(na.oef[id]||0)-(voor.oef[id]||0)), d=METING_DOSIS.find(([a,b])=>k>=a&&k<=b)[2];
    const x=gr[d]||(gr[d]={n:0,v:0,a:0}); x.n++; x.v+=pv[1]/pv[0]; x.a+=pn[1]/pn[0] }
  const groepen={}; for(const [d,x] of Object.entries(gr)) groepen[d]={n:x.n,voor:Math.round(100*x.v/x.n),na:Math.round(100*x.a/x.n)};
  if(!Object.keys(groepen).length) return null;
  return {t:'metingeffect',niv:na.niv,dagen:Math.round((na.tijd-voor.tijd)/864e5),groepen};
}
SCHERMEN.meting=function(){
  const m=metingStaat(), dagen=m.voor?Math.floor((Date.now()-m.voor.tijd)/864e5):0;
  const rij=(x,l)=>x?`<div class="minirij"><span>${l}</span>${balk(x.totaal,'var(--knop)')}<b>${x.totaal}%</b></div>`:'';
  return `<div class="wrap smal"><div class="top"><h1>Voor- en nameting</h1></div>
   <div class="kaart"><p style="margin-top:0">Met een voormeting en later een nameting zie je hoeveel je vooruit bent gegaan. Beide metingen hebben ${METING.n} opgaven van dezelfde soort (met andere opgaven) en duren maximaal ${Math.round(METING.min*(S.rustig?1.5:1))} minuten. Tijdens de meting krijg je geen uitleg.</p>
    ${rij(m.voor,'Voormeting')}${rij(m.na,'Nameting')}
    ${m.voor&&m.na?`<p><b>${m.na.totaal-m.voor.totaal>=0?'+':''}${m.na.totaal-m.voor.totaal} procentpunt</b> ${m.na.totaal>m.voor.totaal?'vooruit. Goed gedaan!':m.na.totaal===m.voor.totaal?'gelijk gebleven.':'achteruit. Bespreek dit met je docent.'}</p>`:''}
    <div class="voet" style="justify-content:flex-start">
     ${(S.pilot||(S.klasinst&&S.klasinst.meting))?(m.na?'':`<p class="zacht klein" style="margin:0 12px 0 0">${m.voor?'De eindmeting komt vanzelf als je leerkracht hem openzet.':'De startmeting komt vanzelf als je naar je startscherm gaat.'}</p>`):!m.voor?`<button class="knop" onclick="startMeting('Voormeting')">Start voormeting (niveau ${S.niv})</button>`:
       `<button class="knop ${dagen<METING.minDagen?'zacht':''}" onclick="${dagen<METING.minDagen?`if(confirm('De voormeting is pas ${dagen} dagen geleden. Een nameting zegt meer na minstens ${METING.minDagen} dagen. Toch starten?'))`:''}startMeting('Nameting')">Start nameting (niveau ${m.voor.niv})</button>`}
     <button class="knop zacht" onclick="go('oefentoets')">Terug</button></div>
    ${m.voor?`<p class="zacht klein">Voormeting gemaakt op ${datumKort(m.voor.tijd)} (${dagen} dagen geleden).</p>`:''}</div></div>`;
};
// link vanaf het oefentoetsscherm
const _oefentoetsScherm=SCHERMEN.oefentoets;
SCHERMEN.oefentoets=function(){ return _oefentoetsScherm().replace(/<\/div>$/,`<div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:var(--knop)">Effectmeting</span><h2 style="margin:6px 0">Voor- en nameting</h2><p>Meet waar je nu staat, en kijk na een paar weken oefenen hoeveel je vooruit bent gegaan.</p><div class="voet" style="justify-content:flex-start"><button class="knop zacht" onclick="go('meting')">Naar de voor- en nameting</button></div></div></div>`) };

// ----- docent: rapportage -----
async function docEffect(){
  if(DOC.data&&DOC.data.lokaal){ melding('De rapportage werkt alleen met de server.'); return }
  try{ DOC.effect=await api('effect',{docentcode:DOC.code,klas:DOC.klas}); go('docentEffect') }catch(e){ melding(/Onbekende actie/i.test(e.message)?'Implementeer eerst de nieuwe versie van Code.gs.':esc(e.message)) }
}
SCHERMEN.docentEffect=function(){
  const e=DOC.effect||{leerlingen:[]}, s=e.stat; const f=x=>x==null?"–":nl(Math.round(x*10)/10);
  const oordeel=d=>d==null?'':d>=.8?'groot effect':d>=.5?'middelgroot effect':d>=.2?'klein effect':'geen aantoonbaar effect';
  return `<div class="wrap"><div class="top"><h1>Effectmeting${DOC.klas?' · '+esc(DOC.klas):''}</h1><button class="knop zacht klein" onclick="go('docent')">← Terug</button><button class="knop zacht klein" onclick="exportEffect()">CSV</button></div>
   <div class="kaart">${s?`<div class="statstrook"><div><span>Leerlingen met voor- én nameting</span><b>${s.n}</b></div><div><span>Gemiddeld bij voormeting</span><b>${f(s.voor)}%</b></div><div><span>Gemiddelde winst</span><b>${s.winst>=0?'+':''}${f(s.winst)} pp</b></div><div><span>Effectgrootte (d)</span><b>${s.d==null?'–':nl(Math.round(s.d*100)/100)}</b></div></div>
    <p>${s.beter} van de ${s.n} leerlingen gingen vooruit. ${s.d!=null?`Effectgrootte d = ${nl(Math.round(s.d*100)/100)}: <b>${oordeel(s.d)}</b> (gemiddelde winst gedeeld door de spreiding van de voormeting; vanaf 0,2 klein, 0,5 middelgroot, 0,8 groot). Ter vergelijking: een jaar gewoon onderwijs levert vaak al een effect van rond de 0,4 op, dus een groei is pas bijzonder als hij daar duidelijk boven ligt.`:''}</p>
    <p class="zacht klein">Anoniem: het rapport toont geen namen, alleen de klas en de scores. Gemeten worden kennis en begrip, nooit een mening of wat iemand stemt.</p>
    <p class="zacht klein">Let op: zonder vergelijkingsgroep laat dit de groei zien, niet alleen het effect van de app. Ook het opnieuw maken van dezelfde soort opgaven geeft al wat winst. Voor een pilot: laat een andere klas dezelfde metingen maken zonder de app, of vergelijk met de groei van vorig jaar.</p>`:'<p class="zacht">Nog geen leerlingen met zowel een voor- als een nameting.</p>'}</div>
   <div class="kaart tabelwrap" style="margin-top:14px"><table><thead><tr><th>Leerling</th><th>Klas</th><th>Niveau</th><th>Voormeting</th><th>Nameting</th><th>Verschil</th></tr></thead><tbody>${e.leerlingen.map((l,i)=>`<tr><td>${i+1}</td><td>${esc(l.klas)}</td><td>${l.voor?l.voor.niveau:'–'}</td><td>${l.voor?l.voor.totaal+'% <span class="zacht klein">'+datumKort(l.voor.tijd)+'</span>':'–'}</td><td>${l.na?l.na.totaal+'% <span class="zacht klein">'+datumKort(l.na.tijd)+'</span>':'–'}</td><td>${l.voor&&l.na?`<b>${l.na.totaal-l.voor.totaal>=0?'+':''}${l.na.totaal-l.voor.totaal}</b>`:'–'}</td></tr>`).join('')||'<tr><td colspan="6" class="zacht">Nog geen metingen.</td></tr>'}</tbody></table></div></div>`;
};
function exportEffect(){
  const e=DOC.effect||{leerlingen:[]}; const r=[['Leerling','Klas','Niveau','Voormeting %','Datum voor','Nameting %','Datum na','Verschil']].concat(e.leerlingen.map((l,i)=>[i+1,l.klas,l.voor?l.voor.niveau:'',l.voor?l.voor.totaal:'',l.voor?new Date(l.voor.tijd).toLocaleDateString('nl-NL'):'',l.na?l.na.totaal:'',l.na?new Date(l.na.tijd).toLocaleDateString('nl-NL'):'',l.voor&&l.na?l.na.totaal-l.voor.totaal:'']));
  const csv=r.map(x=>x.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(';')).join('\n'); const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'})); a.download='effectmeting.csv'; a.click();
}
// ===== Klas met meting: start- en eindmeting, anoniem per klas (zelfde werkwijze als de schoolpilot van Rekenen) =====
// Zet de leerkracht bij de klasinstellingen "Start- en eindmeting" aan, dan maakt elke leerling van die klas bij de volgende
// keer openen één keer de startmeting (= voormeting). De eindmeting (= nameting, dezelfde leerdoelen met andere opgaven) gaat
// open als de leerkracht "Eindmeting open" aanzet, en ten vroegste na METING.minDagen dagen. Er wordt alleen kennis en
// begrip gemeten, nooit een mening of houding. Het rapport voor de leerkracht toont geen namen.
const PILOT_EIND_DAGEN = 14;
function pilotMetingNodig(){
  if(!S||!S.niv||S.metingBezig) return null;
  const k=S.klasinst||{};
  if(!S.pilot&&k.meting!==true) return null;
  const m=metingStaat();
  if(!m.voor) return 'Voormeting';
  if(m.na) return null;
  const dagen=Math.floor((Date.now()-m.voor.tijd)/864e5);
  if(dagen<METING.minDagen) return null;
  const eind=S.pilotEind?Math.floor((new Date(S.pilotEind+'T23:59:59')-Date.now())/864e5):null;
  return (k.nameting===true||(eind!==null&&eind<=PILOT_EIND_DAGEN))?'Nameting':null;
}
function metingEerst(naam){ return (naam==='home'&&pilotMetingNodig())?'pilotMeting':naam }
SCHERMEN.pilotMeting=function(){
  const soort=pilotMetingNodig()||'Voormeting', start=soort==='Voormeting';
  return `<div class="wrap smal"><div class="top"><h1>${start?'Startmeting':'Eindmeting'}</h1></div>
   <div class="kaart"><p style="margin-top:0">${start
     ?'Voordat je gaat oefenen, maak je één keer de startmeting. Zo kunnen we later zien hoeveel je groeit.'
     :'Je hebt een tijd geoefend. Maak nu de eindmeting. Dan zie je hoeveel je vooruit bent gegaan.'}</p>
    <ul><li>${METING.n} vragen, maximaal ${Math.round(METING.min*(S.rustig?1.5:1))} minuten.</li><li>Je krijgt geen uitleg tussendoor. Doe gewoon je best.</li><li>Weet je iets niet? Dat is niet erg. Kies dan wat je denkt.</li><li>Er zijn geen vragen over wat jij vindt of wat je stemt. Het gaat alleen om wat je weet.</li></ul>
    <div class="voet" style="justify-content:flex-start"><button class="knop" onclick="startPilotMeting('${soort}')">Start de ${start?'startmeting':'eindmeting'}</button></div></div></div>`;
};
function startPilotMeting(soort){ startMeting(soort) }

// ===== Ontwikkelaarsmodus: alle niveaus open, elke opgave en elk vraagtype direct bekijken =====
// Ontgrendelen: Docent › inloggen met de docentcode (de server controleert die) › Ontwikkelaarsmodus,
// of met de master-ontwikkelaarscode (master.js): dan staat deze modus op dit apparaat meteen aan.
// Het ontwikkelaarsprofiel staat apart opgeslagen; het gewone leerlingaccount op dit apparaat blijft onaangeroerd.
// In deze modus gaat er niets naar de server: geen synchronisatie, geen foutenlog, niet in de vraagcontrole.
function devStaat(niv){ return Object.assign(nieuweStaat(),{naam:'Ontwikkelaar',klas:'klas 3 vwo',niv:niv||9,max:9,plaatsing:{niv:niv||9},ver:VER,dev:true}) }
function devAan(){
  if(!gsMaster()){ melding('Vul eerst de ontwikkelaarscode in.'); return }
  if(!devZetAan()){ melding('Opslaan lukt niet op dit apparaat.'); return }
  location.hash=''; location.reload();
}
function devZetAan(){ try{ localStorage.setItem(DEV_VLAG,'1'); if(!localStorage.getItem(DEV_VLAG+'-staat')) localStorage.setItem(DEV_VLAG+'-staat',JSON.stringify(devStaat())); return true }catch(e){ return false } }
// '0' = bewust uit; met de master-inlog gaat de modus dan niet vanzelf weer aan
function devUit(){ try{ localStorage.setItem(DEV_VLAG,'0') }catch(e){} location.hash=''; location.reload() }
function devVergrendel(){ if(!confirm('Master-inlog op dit apparaat uitzetten? Daarna heb je de code weer nodig.')) return; gsMasterUit(); try{ localStorage.removeItem(DEV_VLAG) }catch(e){} location.hash=''; location.reload() }
// via de master-inlog aan, maar nog geen ontwikkelaarsprofiel: maak het aan
if(DEV){ try{ if(!localStorage.getItem(DEV_VLAG+'-staat')) devZetAan();
  else { const d=JSON.parse(localStorage.getItem(DEV_VLAG+'-staat')); if(d.niv>NIV_TOP) localStorage.setItem(DEV_VLAG+'-staat',JSON.stringify(devStaat(NIV_TOP))) } }catch(e){} }
function devReset(){ if(!confirm('Voortgang van het ontwikkelaarsprofiel wissen?')) return; S=devStaat(S.niv||NIV_TOP); bewaar(false); melding('Voortgang gewist.'); go('dev') }
function devNiveau(n){ S.niv=n; S.max=NIV_TOP; bewaar(false); go('dev') }
function devKlas(k){ S.klas=k; bewaar(false); go('dev') }
const devVormen=ld=>[...new Set(vormen(ld).concat(ld.stappen?['faded1','faded2']:[]))];
function devItem(id,vorm){
  const ld=LD[id];
  SES={soort:'oefen',ctx:{modus:'ld',ld:id,niv:ld.niv},titel:'Ontwikkelaar · '+ld.naam,n:1,i:0,res:[],recent:[],start:{b:DOMEINEN.map(d=>domB(ld.niv,d.id))}};
  try{ toonItem(maakItem(id,{vorm,trede:vorm==='faded1'?1:vorm==='faded2'?2:3,bron:'oefen'})) }catch(e){ melding('Fout bij maken van '+id+'|'+vorm+': '+esc(e.message)) }
}
function devToets(){ startToets(S.niv) }
function devInstap(){ go('instapIntro'); startInstap() }
SCHERMEN.dev=function(){
  if(!DEV) return SCHERMEN.home();
  const n=S.niv, N=nivInfo(n);
  const lds=d=>LDS.filter(l=>l.niv===n&&l.dom===d.id);
  return `<div class="wrap"><div class="top"><h1>🛠 Ontwikkelaar</h1><span class="chip">Niets gaat naar de server</span></div>
   <div class="kaart"><span class="eyebrow" style="color:var(--knop)">Niveau kiezen</span>
    <div class="devniv">${NIVEAUS.map(x=>`<button class="${x.n===n?'aan':''}" onclick="devNiveau(${x.n})">${x.n}</button>`).join('')}</div>
    <p class="zacht" style="margin:8px 0 0">Niveau ${n}${N&&N.ref?' · '+esc(N.ref):''}${N&&N.titel?' · '+esc(N.titel):''}</p>
    <div class="voet" style="justify-content:flex-start;flex-wrap:wrap">
     <button class="knop" onclick="go('home')">Dashboard van niveau ${n}</button>
     <button class="knop zacht" onclick="devToets()">Niveautoets niveau ${n} starten</button>
     <button class="knop zacht" onclick="devInstap()">Instaptoets starten</button>
     <button class="knop zacht" onclick="startFit()">Begrippenflits</button>
    </div>
    <label class="label">Groep of klas (bepaalt waar de instaptoets begint)</label>${klasSelect('devKlasSel',S.klas)}
    <div class="voet" style="justify-content:flex-start"><button class="knop zacht klein" onclick="devKlas($('#devKlasSel').value)">Klas opslaan</button><button class="knop zacht klein" onclick="devReset()">Voortgang wissen</button><button class="knop zacht klein" onclick="devUit()">Ontwikkelaarsmodus verlaten</button>${gsMaster()?'<button class="knop zacht klein" onclick="devVergrendel()">Master-inlog uitzetten op dit apparaat</button>':''}</div></div>
   ${DOMEINEN.map(d=>`<div class="kaart" style="--k:${d.k};margin-top:14px"><span class="eyebrow" style="color:${d.k}">${esc(d.naam)} · niveau ${n} · ${lds(d).length} leerdoelen</span>
    <table class="devtab">${lds(d).map(l=>`<tr><td><b>${esc(l.naam)}</b><br><small class="zacht">${esc(l.id)} · ${esc(subVan(l.dom,l.sub).naam)}</small></td><td>${devVormen(l).map(v=>`<button class="knop zacht klein" onclick="devItem('${l.id}','${v}')">${esc(TREDE_LABEL[v]||v)}</button>`).join(' ')}</td></tr>`).join('')}</table></div>`).join('')}
  </div>`;
};
// zichtbaar label en waarschuwing bij het vangnet
if(DEV){
  document.body.classList.add('devmodus');
  const _profiel=profiel; profiel=function(){ _profiel(); const p=$('#profiel'); if(p&&!p.querySelector('.devlabel')) p.insertAdjacentHTML('afterbegin','<button class="devlabel" onclick="go(\'dev\')">🛠 Ontwikkelaar</button>') };
  const _over=opgaveOverslaan; opgaveOverslaan=function(){ try{ melding('Vangnet: '+Q.it.ld+'|'+Q.it.vorm+' rendert niet goed en is overgeslagen.') }catch(e){} return _over() };
}

// Economie op Niveau © 2026 Op Niveau. Contactformulier en demofilmpje.
// Contact: een knop die het eigen mailprogramma opent. Geen formulier: er is geen server die het bericht ontvangt, en zo vraagt de
// app niet om een naam of adres. De naam van het kind staat nergens vooraf ingevuld (keuring 16, 24-12-2026).
// Demofilm: een kort filmpje (demo/demo.mp4) in een venster boven de pagina, met ondertiteling (demo/ondertitels.vtt).
const CONTACT_MAIL = 'info@op-niveau.nl';
const DEMOFILM = null;   // nog geen demofilmpje voor Economie op Niveau: zet hier {src,poster,vtt,duur} zoals in Rekenen op Niveau

const contactMailto = () => `mailto:${CONTACT_MAIL}?subject=${encodeURIComponent('Vraag over Economie op Niveau')}`;
SCHERMEN.contact = function(){
  return `<section class="foto held klein"><div class="in"><div><span class="eyebrow">Contact</span><h1>Stel je vraag</h1>
     <p>Een vraag over de app, een idee, of wilt u met uw school meedoen? Stuur ons een e-mail. U krijgt binnen een paar werkdagen antwoord.</p></div></div></section>
   <div class="wrap" style="max-width:680px"><div class="kaart mid" id="contactKaart">
     <p><a class="knop groot" id="contactMail" href="${contactMailto()}">Stuur een e-mail</a></p>
     <p>Of mail zelf naar <b>${CONTACT_MAIL}</b>.</p>
     <p class="zacht klein">We gebruiken uw e-mailadres alleen om te antwoorden. Zet geen achternaam of school van uw kind in de mail. Ben je leerling? Vraag het eerst aan je ouder of leerkracht.</p></div>
    <p class="mid"><a href="#" onclick="go(S&&S.niv?'home':'welkom');return false">← Terug</a></p></div>${VOET()}`;
};

// ---------- demofilmpje ----------
function demoFilm(){
  if(!DEMOFILM||document.getElementById('filmVenster')) return;
  const d=document.createElement('div'); d.id='filmVenster'; d.className='filmvenster'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-label','Demofilmpje: zo werkt het');
  d.innerHTML=`<div class="filmkader"><button class="filmsluit" onclick="demoFilmSluit()" aria-label="Sluiten">✕</button>
    <video id="demoVideo" controls playsinline preload="metadata" poster="${DEMOFILM.poster}"><source src="${DEMOFILM.src}" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="${DEMOFILM.vtt}" default></video>
    <p class="filmonder">Noor uit groep 6 laat zien hoe ze oefent. Ondertiteling staat aan; zet hem uit met de knop in de speler.</p></div>`;
  d.addEventListener('click',e=>{ if(e.target===d) demoFilmSluit() });
  document.body.appendChild(d); document.addEventListener('keydown',demoFilmToets);
  const v=$('#demoVideo'); try{ v.play().catch(()=>{}) }catch(e){} v.focus();
}
function demoFilmToets(e){ if(e.key==='Escape') demoFilmSluit() }
function demoFilmSluit(){ const d=document.getElementById('filmVenster'); if(!d) return; try{ $('#demoVideo').pause() }catch(e){} d.remove(); document.removeEventListener('keydown',demoFilmToets) }
const demoFilmKnop=(licht)=>!DEMOFILM?'':`<button class="knop groot ${licht?'':'filmknop'}" onclick="demoFilm()" type="button">▶ Bekijk hoe het werkt <span style="opacity:.75;font-weight:600">(${DEMOFILM.duur})</span></button>`;

// ===== De economiekaart die volloopt (dashboard) =====
// Zoals de tijdlijn bij Geschiedenis op Niveau en de kaart bij Topo: per domein de thema's, met een balk die volloopt
// met wat de leerling beheerst en per thema een bolletje voor elk niveau waarop het thema terugkomt. Een bolletje kleurt
// vol als dat niveau van het thema beheerst is (80% of meer), half als er al aan gewerkt is, en is gestippeld als het
// niveau nog komt. Een thema is "beheerst" bij 80% (gemiddelde van alle leerdoelen tot en met het eigen niveau).
const thLds = (nr,niv=S.niv) => LDS.filter(l=>l.tv===nr&&l.niv<=niv);
function thB(nr,niv=S.niv){ const l=thLds(nr,niv); if(!l.length) return 0; return Math.round(l.reduce((a,x)=>a+ldS(x.id).b,0)/l.length) }
function thNivStand(t,n){ if(n>S.niv) return 'later'; const l=LDS.filter(x=>x.tv===t.nr&&x.niv===n); if(!l.length) return 'nog';
  const b=l.reduce((a,x)=>a+ldS(x.id).b,0)/l.length; return b>=DREMPEL?'af':l.some(x=>ldS(x.id).n)?'bezig':'nog' }
const thRef = n => (nivInfo(n)||{}).ref||'';
function themaKaart(){
  const n=S.niv, open=THEMAS.filter(t=>t.van<=n), af=open.filter(t=>thB(t.nr)>=DREMPEL).length;
  const rij=t=>{ const later=t.van>n, b=later?0:thB(t.nr), nu=!later&&t.van>=n-1;
    return `<button class="tlrij${b>=DREMPEL?' af':''}${nu?' focus':''}${later?' later':''}" onclick="go('thema',{th:${t.nr}})" title="${esc(t.naam)}">
      <span class="tlnr">${t.ic||''}</span><span class="tlnaam"><b>${esc(t.naam)}</b><small>${later?'vanaf '+esc(thRef(t.van).toLowerCase()):nu?'nieuw op jouw niveau':esc(thRef(t.van))+' t/m '+esc(thRef(t.tot).toLowerCase())}</small></span>
      <span class="tlbalk"><i style="width:${b}%"></i></span><span class="tlpct">${later?'🔒':b>=DREMPEL?'✓':b+'%'}</span>
      <span class="tlvensters">${Array.from({length:Math.min(t.tot,nivPlafond())-t.van+1},(_,i)=>t.van+i).map(k=>`<i class="${thNivStand(t,k)}" title="Niveau ${k}"></i>`).join('')}</span></button>` };
  return `<div class="kaart tijdlijn"><div class="tlkop"><h3 class="kaartkop">Jouw economiekaart</h3><span class="zacht klein">${af} van ${open.length} thema's beheerst</span></div>
    ${DOMEINEN.map(d=>`<div class="tldomein" style="--k:${d.k}"><h4>${d.ic} ${esc(d.naam)} <span>${domB(n,d.id)}%</span></h4><div class="tlrijen">${THEMAS.filter(t=>t.dom===d.id).map(rij).join('')}</div></div>`).join('')}
    <p class="tllegenda zacht klein"><span><i class="af"></i>niveau beheerst</span><span><i class="bezig"></i>mee bezig</span><span><i class="nog"></i>nog niet geoefend</span><span><i class="later"></i>komt op een hoger niveau</span></p></div>`;
}
SCHERMEN.thema=function(p){
  const t=THEMAS[(+p.th||1)-1]||THEMAS[0], n=S.niv, later=t.van>n, b=later?0:thB(t.nr), d=DOM[t.dom];
  const bg=t.begrippen.filter(x=>x[2]<=Math.max(n,t.van)&&!(x[3]<Math.max(n,t.van))).sort((a,c)=>a[0].localeCompare(c[0],'nl'));
  const buren=THEMAS.filter(x=>x.dom===t.dom), i=buren.indexOf(t);
  return `<section class="foto paginakop tvkop" style="border-radius:0;min-height:210px"><div class="wrap" style="width:100%;padding-bottom:0"><button class="terug" onclick="go('home')">← Dashboard</button>
     <span class="eyebrow" style="display:block;margin-top:10px">${esc(d.naam)} · ${esc(thRef(t.van))} t/m ${esc(thRef(t.tot).toLowerCase())}${later?'':' · '+b+'%'}</span><h1>${t.ic||''} ${esc(t.naam)}</h1></div></section>
   <div class="wrap smal">
    <div class="kaart"><div class="tlbalk groot"><i style="width:${b}%"></i></div>
     <p class="klein zacht" style="margin:10px 0 14px">${later?`Dit thema komt vanaf Niveau ${t.van} (${esc(thRef(t.van).toLowerCase())}). Je kunt de uitleg al lezen.`:b>=DREMPEL?'Dit thema heb je beheerst. Herhaal af en toe, dan onthoud je het.':'Bij 80% heb je dit thema beheerst.'}</p>
     ${later?'':`<button class="knop vol" onclick="startOefen({modus:'tijdvak',tv:${t.nr}})">Oefen dit thema</button>`}</div>
    <h2 class="sectie">Wat je moet weten</h2>
    <div class="kaart"><ul class="tlkenmerk">${themaKern(t,Math.max(n,t.van)).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    ${bg.length?`<h2 class="sectie">Begrippen (${bg.length})</h2><div class="kaart"><dl class="begrippen">${bg.map(x=>`<dt>${esc(x[0])}</dt><dd>${esc(Cap(x[1]))}.</dd>`).join('')}</dl></div>`:''}
    <p class="zacht klein" style="margin-top:14px">Hoort bij: conceptkerndoelen Mens en maatschappij (${esc(t.kd||'')}).</p>
    <div class="voet" style="justify-content:center;margin-top:24px">${i>0?`<button class="knop rand" onclick="go('thema',{th:${buren[i-1].nr}})">← ${esc(buren[i-1].naam)}</button>`:''}${i<buren.length-1?`<button class="knop rand" onclick="go('thema',{th:${buren[i+1].nr}})">${esc(buren[i+1].naam)} →</button>`:''}</div>
   </div>${VOET()}`;
};

// ===== Zelfcheck: open opdracht zelf nakijken (gedeeld bestand, in elk vak gelijk) =====
// Regel (eigenaar 12-12): open schrijf-, spreek- en uitlegopdrachten blijven. De app geeft een gratis check
// (kernwoorden, lengte, checklist) en een kort advies. Het telt NOOIT mee voor het niveau.
// De tekst van het kind wordt NOOIT opgeslagen of verstuurd: geen S-veld, geen localStorage, geen server, geen AI.
//
// Gebruik:
//   html = zcHtml('uniek-id', {
//     vraag: 'Leg uit hoe een plant voedsel maakt.',
//     kern: ['fotosynthese', 'zonlicht|licht', 'bladgroen|chlorofyl'],   // | = één van deze woorden is goed
//     begrippen: ['fotosynthese'],          // optioneel: uitleg uit begrippen.json bij een gemist woord
//     min: 30, max: 120,                    // aantal woorden (optioneel)
//     checklist: ['Ik begin met een duidelijke zin.', 'Ik noem een voorbeeld.'],
//     voorbeeld: 'Een plant maakt voedsel met ...',  // optioneel, pas zichtbaar na de check
//     spreken: false,                       // true: kind spreekt het uit en vinkt alleen de checklist af (geen tekstvak)
//     klaar: r => {}                        // optioneel: krijgt alleen getallen {woorden, kern, kernGoed, vinkjes, vinkjesTotaal}
//   });
//   Zet html in de pagina; de knop roept zcNakijken('uniek-id') aan.
//   Begrippen laden (eenmalig, optioneel): zcLaadBegrippen('begrippen/begrippen.json').

const ZC = { opdr: {}, begrip: {} };

function zcLaadBegrippen(url) {
  return fetch(url).then(r => r.ok ? r.json() : null).then(j => { if (j && j.begrippen) Object.assign(ZC.begrip, j.begrippen); }).catch(() => {});
}

// kleine letters, zonder accenten en leestekens
function zcNorm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s-]/g, ' '); }
function zcWoorden(t) { return zcNorm(t).split(/\s+/).filter(Boolean); }

// Komt een kernwoord voor? Ook verbogen vormen tellen (planten, plantje, verdampt): de stam moet aan het begin van een woord staan.
function zcBevat(woorden, kern) {
  return String(kern).split('|').some(k => {
    const delen = zcWoorden(k); if (!delen.length) return false;
    const stam = w => w.length >= 6 ? w.slice(0, w.length - 2) : w;
    if (delen.length === 1) { const s = stam(delen[0]); return woorden.some(w => w === delen[0] || (s.length >= 4 && w.startsWith(s))); }
    const zin = ' ' + woorden.join(' ') + ' ';
    return zin.includes(' ' + delen.join(' ') + ' ');   // woordgroep: precies zo
  });
}

// De check zelf: alleen getallen en lijsten met kernwoorden, nooit de tekst
function zcBeoordeel(tekst, o) {
  const w = zcWoorden(tekst), n = w.length;
  const kern = o.kern || [], mist = kern.filter(k => !zcBevat(w, k));
  const r = { woorden: n, kern: kern.length, kernGoed: kern.length - mist.length, mist: mist.map(k => String(k).split('|')[0]) };
  r.teKort = !o.spreken && o.min ? n < o.min : false;
  r.teLang = !o.spreken && o.max ? n > o.max : false;
  return r;
}

// Kort advies, hoogstens drie zinnen, het belangrijkste eerst
function zcAdvies(r, o, open) {
  const zinnen = [];
  if (!o.spreken && r.woorden === 0) return ['Schrijf eerst je antwoord in het vak.'];
  if (r.teKort) zinnen.push(`Schrijf nog wat meer: minstens ${o.min} woorden. Nu zijn het er ${r.woorden}.`);
  if (r.mist.length) {
    const m = r.mist.slice(0, 2), b = m.map(k => ZC.begrip[k] && ZC.begrip[k].uitleg).find(Boolean);
    zinnen.push(`Je noemde ${m.map(k => '"' + k + '"').join(' en ')} nog niet.` + (b && (o.begrippen || []).includes(m[0]) ? ` Weet je nog? ${m[0]}: ${b}` : ''));
  }
  if (open.length) zinnen.push('Kijk nog eens naar dit punt van de lijst: "' + open[0].replace(/\.$/, '') + '".');
  if (r.teLang && zinnen.length < 3) zinnen.push(`Maak het wat korter: hoogstens ${o.max} woorden.`);
  if (!zinnen.length) zinnen.push(o.spreken ? 'Goed gedaan! Je hebt alles van de lijst gedaan.' : 'Sterk! Je gebruikte de belangrijke woorden en je antwoord is goed van lengte.');
  return zinnen.slice(0, 3);
}

const zcEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function zcHtml(id, o) {
  ZC.opdr[id] = o;
  const lijst = (o.checklist || []).map((c, i) => `<label class="zcvink"><input type="checkbox" id="zc-${zcEsc(id)}-v${i}"> ${zcEsc(c)}</label>`).join('');
  const lengte = !o.spreken && (o.min || o.max) ? `<p class="klein zacht">${o.min && o.max ? `${o.min} tot ${o.max} woorden` : o.min ? `minstens ${o.min} woorden` : `hoogstens ${o.max} woorden`} · <span id="zc-${zcEsc(id)}-n">0 woorden</span></p>` : '';
  return `<div class="zelfcheck kaart" id="zc-${zcEsc(id)}">
    ${o.vraag ? `<p><b>${zcEsc(o.vraag)}</b></p>` : ''}
    ${o.spreken ? '<p class="klein zacht">Zeg je antwoord hardop, tegen iemand thuis of tegen jezelf. Vink daarna af wat je gedaan hebt.</p>'
      : `<textarea id="zc-${zcEsc(id)}-t" rows="6" autocomplete="off" aria-label="Jouw antwoord" data-zc-tel="${zcEsc(id)}"></textarea>${lengte}`}
    ${lijst ? `<div class="zclijst"><p class="klein"><b>Controleer zelf:</b></p>${lijst}</div>` : ''}
    <button class="knop" type="button" data-zc-na="${zcEsc(id)}">Kijk mijn antwoord na</button>
    <div class="zcadvies" id="zc-${zcEsc(id)}-a" aria-live="polite"></div>
    <p class="klein zacht">Je antwoord blijft op dit scherm. We bewaren het niet en sturen het nergens heen. Dit telt niet mee voor je niveau.</p>
  </div>`;
}

function zcTel(id) {
  const t = document.getElementById('zc-' + id + '-t'), n = document.getElementById('zc-' + id + '-n');
  if (t && n) { const k = zcWoorden(t.value).length; n.textContent = k + (k === 1 ? ' woord' : ' woorden'); }
}

function zcNakijken(id) {
  const o = ZC.opdr[id]; if (!o) return;
  const t = document.getElementById('zc-' + id + '-t'), tekst = t ? t.value : '';
  const r = zcBeoordeel(tekst, o);
  const vinkjes = (o.checklist || []).map((c, i) => { const v = document.getElementById('zc-' + id + '-v' + i); return v && v.checked; });
  const open = (o.checklist || []).filter((c, i) => !vinkjes[i]);
  const zinnen = zcAdvies(r, o, open);
  const a = document.getElementById('zc-' + id + '-a');
  if (a) a.innerHTML = `<div class="zcuitkomst">${zinnen.map(z => `<p>${zcEsc(z)}</p>`).join('')}</div>`
    + (o.voorbeeld && (o.spreken || r.woorden) ? `<details class="zcvoorbeeld"><summary>Bekijk een voorbeeldantwoord</summary><p>${zcEsc(o.voorbeeld)}</p></details>` : '');
  if (typeof o.klaar === 'function') o.klaar({ woorden: r.woorden, kern: r.kern, kernGoed: r.kernGoed, vinkjes: vinkjes.filter(Boolean).length, vinkjesTotaal: vinkjes.length });
}

// Geen onclick/oninput in de HTML (strenge CSP met alleen gehashte scripts): één luisteraar voor alle zelfchecks
if (typeof document !== 'undefined' && !ZC.luistert) {
  ZC.luistert = true;
  document.addEventListener('input', e => { const id = e.target && e.target.dataset && e.target.dataset.zcTel; if (id) zcTel(id); });
  document.addEventListener('click', e => { const k = e.target && e.target.closest && e.target.closest('[data-zc-na]'); if (k) zcNakijken(k.dataset.zcNa); });
}

if (typeof module !== 'undefined') module.exports = { zcNorm, zcWoorden, zcBevat, zcBeoordeel, zcAdvies, zcHtml, ZC };

// ===== Uitleg vooraf per thema en een gespreksvraag na een thema (verbetering B, 12-12) =====
// Uitleg vooraf: begint een leerling aan een thema op een nieuw niveau (groep 3-4, groep 5-6 of vanaf groep 7), dan ziet hij
// eerst kort waar het over gaat en de belangrijkste begrippen. Hoogstens één uitleg per oefenronde (zoals N&T, src/intro.js).
// Voor groep 3-6 staan hieronder eenvoudige teksten; vanaf groep 7 is het de kern van het thema (b0-themas.js).
// Gespreksvraag: na een oefenronde over een thema (of als een thema net beheerst is) een vraag om thuis of in de klas te
// bespreken, met een korte checklist (gedeelde zelfcheck.js, spreekmodus). Er is geen tekstvak: wat het kind vindt,
// wordt nergens getypt, bewaard of verstuurd. Alleen "deze vraag is al getoond" staat op het apparaat (localStorage).
// Raakt de gedeelde motor niet: haakt in via wrappers om toonItem, startOefen en ditKunJeNuHtml.

const INTRO_JONG = {};   // alleen vo: de uitleg vooraf is altijd de kern van het thema

// Gespreksvragen: [groep 3-6, vanaf groep 7]. Altijd vrijwillig; het antwoord wordt nergens bewaard.
const GESPREK = {
  keuzes:["Welke keuze heb jij laatst gemaakt waar je iets voor moest opgeven? Zou je weer zo kiezen?", "Welke keuze heb jij laatst gemaakt waar je iets voor moest opgeven? Zou je weer zo kiezen?"],
  kopen:["Welke reclame werkt bij jou echt? Hoe komt dat?", "Welke reclame werkt bij jou echt? Hoe komt dat?"],
  rondkomen:["Wat zou jij als eerste schrappen als je minder te besteden had?", "Wat zou jij als eerste schrappen als je minder te besteden had?"],
  bank:["Wanneer vind jij lenen verstandig, en wanneer niet?", "Wanneer vind jij lenen verstandig, en wanneer niet?"],
  markt:["Is het eerlijk als kaartjes duurder worden bij veel vraag? Waarom wel of niet?", "Is het eerlijk als kaartjes duurder worden bij veel vraag? Waarom wel of niet?"],
  marktvormen:["Welke app zou jij moeilijk kunnen missen? Hoeveel macht heeft de maker daardoor?", "Welke app zou jij moeilijk kunnen missen? Hoeveel macht heeft de maker daardoor?"],
  werk:["Wat vind jij belangrijker aan werk: het loon of het plezier?", "Wat vind jij belangrijker aan werk: het loon of het plezier?"],
  bedrijf:["Welk bedrijf zou jij willen beginnen? Wat zijn je eerste kosten?", "Welk bedrijf zou jij willen beginnen? Wat zijn je eerste kosten?"],
  belasting:["Waar mag van jou meer belastinggeld naartoe, en waar minder?", "Waar mag van jou meer belastinggeld naartoe, en waar minder?"],
  zekerheid:["Wanneer moet de overheid iemand helpen, en wanneer kan iemand het zelf?", "Wanneer moet de overheid iemand helpen, en wanneer kan iemand het zelf?"],
  handel:["Welke spullen in je kamer komen van ver? Wat merk je als die handel stopt?", "Welke spullen in je kamer komen van ver? Wat merk je als die handel stopt?"],
  welvaart:["Wat maakt een land een goed land om in te wonen, behalve geld?", "Wat maakt een land een goed land om in te wonen, behalve geld?"]
};

// ---------- uitleg vooraf ----------
const introBand = n => n<=2?1:n<=4?3:5;
// de tekst voor dit niveau: eenvoudige tekst voor groep 3-6 (of die van groep 3-4 als er geen groep 5-6 is), anders de kern
function themaKern(t,n){
  const j=INTRO_JONG[t.id]||{}, b=introBand(n);
  if(b===1) return j[1]||j[3]||t.kern;
  if(b===3) return j[3]||j[1]||t.kern;
  return t.kern;
}
function introBegrippen(t,n){
  return t.begrippen.filter(x=>x[2]<=n&&!(x[3]<n)).sort((a,c)=>c[2]-a[2]).slice(0,4);
}
const introSleutel = (t,n) => t.id+'.'+introBand(n);
function introThema(it){ const ld=it&&LD[it.ld]; return ld&&THEMAS[ld.tv-1] }
function introNodig(it){
  if(!it||typeof SES==='undefined'||!SES||SES.soort!=='oefen'||['herhaal','spiegel','onderhoud','succes'].includes(it.bron)) return false;
  if(SES.introGehad||SES.ctx&&(SES.ctx.opdracht||SES.ctx.les||['fouten','herhaal'].includes(SES.ctx.modus))) return false;   // bij een opdracht van de docent
  const t=introThema(it); if(!t) return false;
  return !((S.intro||{})[introSleutel(t,it.niv)]);
}
let INTRO_IT=null;
const _toonItemIntro=toonItem;
toonItem=function(it){
  if(introNodig(it)){ INTRO_IT=it; SES.introGehad=true; const t=introThema(it); go('intro',{th:t.nr,niv:it.niv}); introVoorlezen(it.niv); return }
  return _toonItemIntro(it);
};
function introVoorlezen(niv){ if(niv<=2&&typeof autoLezen==='function'&&autoLezen()) setTimeout(()=>{ try{ if(!bezigMetVoorlezen()) voorlezen() }catch(e){} },450) }
function introKlaar(){
  const p=param||{}, t=THEMAS[(+p.th||1)-1]; S.intro=S.intro||{}; if(t) S.intro[introSleutel(t,+p.niv||S.niv)]=Date.now(); bewaar(false);
  try{ stopVoorlezen() }catch(e){}
  const it=INTRO_IT; INTRO_IT=null; if(it) _toonItemIntro(it); else go('thema',{th:p.th});
}
function introStop(){ try{ stopVoorlezen() }catch(e){} if(INTRO_IT){ INTRO_IT=null; stopSessie() } else go('thema',{th:(param||{}).th}) }
SCHERMEN.intro=function(p){
  const t=THEMAS[(+p.th||1)-1]; if(!t) return SCHERMEN.home();
  const n=+p.niv||S.niv, d=DOM[t.dom], bg=introBegrippen(t,n), oefenen=!!INTRO_IT;
  return `<div class="wrap smal" id="introScherm"><div class="top"><button class="terug" onclick="introStop()">← ${oefenen?'Stoppen':'Terug'}</button><h1>${esc(t.naam)}</h1></div>
   <div class="kaart introkaart" style="--k:${d.k}"><div class="qkop"><span class="eyebrow" style="color:${d.k}">${esc(d.naam)} · uitleg vooraf</span><button class="rmknop" onclick="voorlezen()" title="Lees de uitleg voor">🔊 Lees voor</button></div>
   <div id="qbody"><h2>Waar gaat het over?</h2>${themaKern(t,n).map(x=>`<p>${esc(x)}</p>`).join('')}
   ${bg.length?`<h3>Belangrijke woorden</h3><ul class="introwoorden">${bg.map(x=>`<li><b>${esc(x[0])}</b>: ${esc(x[1])}.</li>`).join('')}</ul>`:''}</div>
   <div class="voet"><button class="knop vol" onclick="introKlaar()">${oefenen?'Begin met oefenen':'Klaar'}</button></div></div></div>`;
};

// ---------- gespreksvraag na een thema ----------
const GESPREK_SLEUTEL='eco-gesprek';   // alleen welke vragen al getoond zijn (thema.band), nooit een antwoord
function gesprekGehad(){ try{ return JSON.parse(localStorage.getItem(GESPREK_SLEUTEL)||'{}')||{} }catch(e){ return {} } }
function gesprekNoteer(k){ try{ const g=gesprekGehad(); g[k]=1; localStorage.setItem(GESPREK_SLEUTEL,JSON.stringify(g)) }catch(e){} }
function gesprekVraag(t,n){ const v=GESPREK[t.id]; if(!v) return null; return n<=4?(v[0]||null):(v[1]||null) }
const _startOefenGesprek=startOefen;
startOefen=function(ctx){ if(ctx&&(ctx.niv>nivPlafond()||(ctx.ld&&!ldOpen(ctx.ld)))) return go('home');   // niveau dat niet bij de schoolsoort hoort (core.js)
  const r=_startOefenGesprek(ctx); try{ if(SES&&SES.soort==='oefen'){ const n=(ctx&&ctx.niv)||S.niv; SES.thStart=THEMAS.map(t=>thB(t.nr,n)) } }catch(e){} return r };
// Welk thema hoort bij deze ronde? Een thema-ronde, of een thema dat in deze ronde de 80% haalde.
function gesprekThema(){
  if(!SES||SES.soort!=='oefen'||!SES.ctx||SES.ctx.opdracht) return null;
  const n=SES.ctx.niv||S.niv;
  if(SES.ctx.modus==='tijdvak') return THEMAS[SES.ctx.tv-1]||null;
  if(SES.ctx.modus==='ld'&&LD[SES.ctx.ld]) return THEMAS[LD[SES.ctx.ld].tv-1]||null;
  if(SES.thStart) return THEMAS.find((t,i)=>t.van<=n&&SES.thStart[i]<DREMPEL&&thB(t.nr,n)>=DREMPEL)||null;
  return null;
}
function gesprekHtml(){
  if(!SES||!SES.res||SES.res.length<5) return '';
  const t=gesprekThema(); if(!t) return '';
  const n=SES.ctx.niv||S.niv, v=gesprekVraag(t,n), k=t.id+'.'+(n<=4?'j':'o'); if(!v||gesprekGehad()[k]) return '';
  gesprekNoteer(k);
  const zc=gesprekZc('gesprek-'+t.id,v,n);
  return `<div class="gesprek" style="text-align:left;margin:16px 0"><span class="eyebrow">💬 Praat erover · ${esc(t.naam)}</span>
    <p class="klein zacht" style="margin:6px 0 8px">Bespreek deze vraag thuis of in de klas. Er is geen goed of fout antwoord.</p>${zc}</div>`;
}
// gespreksvraag of thuisvraag met de gedeelde zelfcheck (spreekmodus: geen tekstvak, alleen een checklist)
function gesprekZc(id,vraag,n){
  const lijst=n<=4?['Ik heb verteld wat ik vind.','Ik heb gezegd waarom.','Ik heb naar de ander geluisterd.']
    :['Ik heb mijn mening gegeven.','Ik heb een argument genoemd.','Ik heb gevraagd wat de ander vindt, en waarom.'];
  return typeof zcHtml==='function'?zcHtml(id,{vraag,spreken:true,checklist:lijst}):`<p><b>${esc(vraag)}</b></p>`;
}
const _ditKunJeNuGesprek=ditKunJeNuHtml;
ditKunJeNuHtml=function(){ let h=_ditKunJeNuGesprek(); try{ h+=gesprekHtml() }catch(e){} return h };

// Kwaliteitsronde 14-12 (leesnorm per zin): de uitleg bij een thema-leerdoel in groep 3-6 is de eenvoudige tekst
// van de uitleg vooraf (INTRO_JONG), niet de kern voor de bovenbouw. Zo leest een kind in groep 3-4 korte zinnen.
(function(){ try{ for(const ld of LDS){ if(ld.niv>4||!ld.tv||/[bw]$/.test(ld.id)) continue; const t=THEMAS[ld.tv-1]; if(!t||!INTRO_JONG[t.id]) continue;
  if(ld.uitleg===t.kern.join(' ')) ld.uitleg=themaKern(t,ld.niv).join(' ') } }catch(e){} })();

// Hoogste open niveau en alles beheerst: de motortekst belooft dan een volgend niveau dat er niet is.
const _groeiTekstTop=groeiTekst;
groeiTekst=function(n,p,g){ return n>=nivPlafond()&&!(S.diplomas&&S.diplomas[n])&&klaarVoorToets(n)?`<b>Klaar voor de toets van ${nivTekst(n)}.</b> Dat is het hoogste niveau. Je bent er bijna!`:_groeiTekstTop(n,p,g) };

// Economie op Niveau © 2026 Op Niveau. Keuring 16 (23-12-2026): twee vragen over hetzelfde komen nooit samen in een ronde of toets.
// De motor vergelijkt it.v.kern (tweelingSleutels in adaptief.js). Een leerdoel met meer vormen maakt eerst een gewone vraag en kiest
// daarna de vorm. Bij volgorde, aantikken en verbeteren hoort dus de kern van die vorm. Wrapper om maakItem, zodat de motor gelijk blijft.
const _maakItemKern=maakItem;
maakItem=function(id,opt){ const it=_maakItemKern(id,opt), v=it&&it.v; if(!v||typeof v!=='object') return it;
  const soort={volgorde:'vo',tik:'ti',sab:'sa'}[it.vorm], x=soort&&v[soort], t=TH[LD[id].sub];
  if(x&&t) v.kern=vormKern(t,it.vorm,x);
  // wie één rekenend leerdoel oefent, mag hetzelfde antwoord wel vaker krijgen (anders is de ronde te snel klaar)
  if(/^antwoord /.test(v.kern||'')&&!(opt&&opt.bron==='toets')&&typeof SES!=='undefined'&&SES&&SES.soort==='oefen'&&SES.ctx&&SES.ctx.modus==='ld') delete v.kern;
  return it };
// Lukt het in een toets niet om binnen het gekozen leerdoel een vraag over iets anders te maken, dan komt er een vraag uit een ander
// leerdoel van hetzelfde domein en niveau: eerst in dezelfde vorm, anders in een gewone vorm.
const _uniekItemKern=uniekItem;
uniekItem=function(maak,gezien,reserve){ const voor=new Set(gezien), it=_uniekItemKern(maak,gezien,reserve), dubbel=x=>sleutelsVan(x).some(k=>voor.has(k));
  if(!it||!dubbel(it)) return it;
  const lds=shuffle(LDS.filter(l=>l.niv===it.niv&&l.dom===it.dom)), past=lds.filter(l=>it.vorm!=='sab'||l.sab);
  for(let p=0;p<160;p++){ const zelfde=p<80&&past.length, l=zelfde?past[p%past.length]:lds[p%lds.length];
    const n=maakItem(l.id,zelfde&&it.vorm==='sab'?{trede:3,vorm:'sab',bron:it.bron}:{trede:3,bron:it.bron});
    if((n.vorm==='sab')===(it.vorm==='sab'&&!!zelfde)&&!['volgorde','v3','koppel'].includes(n.vorm)&&!dubbel(n)){ sleutelsVan(n).forEach(k=>gezien.add(k)); return n } }
  return it };

// Op Niveau © 2026. Checkronde 17-12: bij "Begrippen invullen" helpt de beginletter alleen bij zelf typen.
// In de meerkeuzevorm verklapt die letter vaak het antwoord (maar één keuze begint ermee). Daar valt de hint weg,
// op het scherm en in het voorlezen. Wrapper om maakItem, zodat de gedeelde motor (vraag.js) gelijk blijft.
const _maakItemLetter=maakItem;
maakItem=function(id,opt){ const it=_maakItemLetter(id,opt);
  if(it&&it.vorm==='mc'&&typeof it.vraag==='string') it.vraag=it.vraag.replace(/<br><span class="zacht klein letterhint">[\s\S]*?<\/span>/,'');
  return it };

// ===== Uitlegfilmpjes (Economie op Niveau, overgenomen van Rekenen PR 179) =====
// De filmpjes staan op op-niveau.nl/uitleg/films (één plek voor alle vakken). films.json geeft {id,vak,groep,titel},
// koppeling.json per vak: film-id -> lijst leerdoel-id's. Lukt het laden niet (offline, nog niet live), dan is er
// gewoon geen filmknop. Wat het kind bekeken heeft, blijft alleen op dit apparaat (localStorage, nooit naar de server).
// Adaptief: na 2 fouten op hetzelfde leerdoel in één sessie een kaartje met één zin uitleg en "Bekijk de uitleg"
// (nooit verplicht, hoogstens 1x per dag per leerdoel). Na het filmpje: een makkelijkere vraag van hetzelfde leerdoel.
const FILM_BASIS='https://op-niveau.nl/uitleg/films/', FILM_VAK='economie', FILM_SLEUTEL='opn-films-'+FILM_VAK, FILM_FOUTEN=2;
let FILMS=null;   // null = nog niet geladen, false = niet beschikbaar, anders {lijst,perLd,perId}
function filmsLaden(){
  if(FILMS!==null||filmsLaden.bezig||typeof fetch!=='function') return; filmsLaden.bezig=true;
  const haal=f=>fetch(FILM_BASIS+f,{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject(r.status));
  Promise.all([haal('films.json'),haal('koppeling.json')]).then(([lijst,kop])=>{
    const k=(kop&&kop[FILM_VAK])||{}, perLd={}, perId={};
    const eigen=(Array.isArray(lijst)?lijst:[]).filter(f=>f&&f.vak===FILM_VAK&&/^[a-z0-9-]+$/.test(f.id||'')&&f.titel);
    eigen.forEach(f=>{ perId[f.id]=f; (Array.isArray(k[f.id])?k[f.id]:[]).forEach(ld=>{ if(LD[ld]) (perLd[ld]=perLd[ld]||[]).push(f) }) });
    FILMS=eigen.length?{lijst:eigen,perLd,perId}:false;
  }).catch(()=>{ FILMS=false }).finally(()=>{ filmsLaden.bezig=false; filmKaartVullen(); if(scherm==='films') go('films') });
}
const filmLocal=()=>{ try{ return JSON.parse(localStorage.getItem(FILM_SLEUTEL))||{} }catch(e){ return {} } };
function filmLocalZet(f){ const d=filmLocal(); f(d); try{ localStorage.setItem(FILM_SLEUTEL,JSON.stringify(d)) }catch(e){} }
const filmDag=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const filmUrl=(f,ext)=>FILM_BASIS+FILM_VAK+'/'+f.id+ext;
const filmGroep=niv=>(niv||1)+2;   // niveau 1 = groep 3
// bij meer films voor één leerdoel: de film waarvan de groep het dichtst bij het niveau van het leerdoel ligt
function filmVoorLd(ld){
  const l=FILMS&&FILMS.perLd[ld]; if(!l||!l.length||!LD[ld]) return null; const g=filmGroep(LD[ld].niv);
  return l.slice().sort((a,b)=>Math.abs(a.groep-g)-Math.abs(b.groep-g)||a.groep-b.groep)[0];
}
// één zin uitleg: de eerste zin van de uitleg van het leerdoel, zonder opmaak
function filmZin(ld){
  const t=String((LD[ld]&&LD[ld].uitleg)||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  const m=t.match(/^.{10,160}?[.!?](\s|$)/); return m?m[0].trim():t.length<=160?t:'';
}
// kaartje in de feedback bij een fout antwoord (ui.js toonFeedback)
function filmNaFout(it){
  if(!it||!FILMS||typeof SES==='undefined'||!SES||it.bron==='voorbeeld') return '';
  SES.ldFout=SES.ldFout||{}; const n=SES.ldFout[it.ld]=(SES.ldFout[it.ld]||0)+1;
  if(n<FILM_FOUTEN) return ''; const f=filmVoorLd(it.ld); if(!f) return '';
  const d=filmLocal(); if(d.a&&d.a[it.ld]===filmDag()) return '';
  filmLocalZet(x=>{ x.a=Object.assign({},x.a,{[it.ld]:filmDag()}) });
  const zin=filmZin(it.ld);
  return `<div class="filmkaart"><span class="eyebrow">Uitlegfilmpje</span>${zin?`<p>${zin}</p>`:''}<p class="klein zacht">In het filmpje "${esc(f.titel)}" zie je hoe het werkt.</p><button class="knop zacht klein" type="button" onclick="filmOpen('${f.id}','${it.ld}')">▶ Bekijk de uitleg</button></div>`;
}
// knop bij de leeropdracht van een nieuw leerdoel (vraag.js leeropdrachtHtml)
function filmBijNieuw(ld){
  const f=filmVoorLd(ld); if(!f) return '';
  return `<p><button class="knop zacht klein" type="button" onclick="filmOpen('${f.id}')">▶ Bekijk ook het uitlegfilmpje</button></p>`;
}
function filmOpen(id,ld){
  const f=FILMS&&FILMS.perId[id]; if(!f) return;
  try{ if(typeof stopVoorlezen==='function') stopVoorlezen() }catch(e){}
  filmSluit(); const terug=document.activeElement;
  const probeer=ld&&LD[ld]&&scherm==='quiz'&&typeof SES!=='undefined'&&SES&&SES.soort==='oefen';
  const laag=document.createElement('div'); laag.className='filmlaag'; laag.id='filmLaag';
  laag.setAttribute('role','dialog'); laag.setAttribute('aria-modal','true'); laag.setAttribute('aria-label',f.titel);
  laag.innerHTML=`<div class="filmvak"><h2>${esc(f.titel)}</h2>
    <video controls playsinline preload="metadata" crossorigin="anonymous" poster="${filmUrl(f,'-poster.jpg')}"><source src="${filmUrl(f,'.mp4')}" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="${filmUrl(f,'.vtt')}" default></video>
    <div class="knoppen">${probeer?`<button class="knop" type="button" onclick="filmProbeer('${ld}')">Probeer er nu zelf een →</button>`:''}<button class="knop zacht" type="button" onclick="filmSluit()">Sluiten</button></div></div>`;
  laag.addEventListener('click',e=>{ if(e.target===laag) filmSluit() });
  laag._terug=terug; document.body.appendChild(laag); document.body.classList.add('filmopen');
  const v=laag.querySelector('video'); v.addEventListener('play',()=>filmLocalZet(x=>{ x.b=Object.assign({},x.b,{[id]:1}) }),{once:true});
  try{ v.focus() }catch(e){}
}
function filmSluit(){
  const l=document.getElementById('filmLaag'); if(!l) return;
  try{ l.querySelector('video').pause() }catch(e){}
  l.remove(); document.body.classList.remove('filmopen'); try{ l._terug&&l._terug.focus() }catch(e){}
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&document.getElementById('filmLaag')) filmSluit() });
// na het filmpje: een makkelijkere vraag van hetzelfde leerdoel (invulsom met de stappen, als het leerdoel die heeft)
function filmProbeer(ld){
  filmSluit(); let it; try{ it=maakItem(ld,{trede:2,bron:'film'}) }catch(e){ return }
  Q={it,keuze:null,klaar:false}; go('quiz');
}
// kaart op het beginscherm (gevuld zodra de lijst geladen is)
function filmKaartHtml(){
  if(!FILMS) return '';
  const g=filmGroep(S&&S.niv), n=FILMS.lijst.filter(f=>f.groep===g).length;
  return `<div class="kaart"><h3 class="kaartkop">Uitlegfilmpjes</h3><p class="klein" style="margin:0 0 10px">${n?`${n} filmpjes bij jouw niveau.`:'Korte filmpjes die stap voor stap uitleggen hoe het werkt.'}</p><button class="knop zacht klein vol" onclick="go('films')">Bekijk de uitlegfilmpjes</button></div>`;
}
function filmKaartVullen(){ const el=document.getElementById('filmKaart'); if(el) el.innerHTML=filmKaartHtml() }
// de uitlegbibliotheek: filmpjes van het eigen niveau bovenaan, de rest per groep om door te bladeren
SCHERMEN.films=function(){
  const kop=`<section class="paginakop" style="border-radius:0;min-height:120px"><div class="wrap" style="width:100%;padding-bottom:0"><span class="eyebrow" style="color:var(--acc)">Uitlegfilmpjes</span><h1>Kijk hoe het werkt</h1></div></section>`;
  if(FILMS===null){ filmsLaden(); return kop+`<div class="wrap smal"><div class="kaart"><p>Even laden…</p></div></div>` }
  if(!FILMS) return kop+`<div class="wrap smal"><div class="kaart"><p>De filmpjes zijn nu niet te laden. Probeer het later nog eens.</p><button class="knop zacht" onclick="go('home')">Terug</button></div></div>`;
  const b=filmLocal().b||{}, g=filmGroep(S&&S.niv);
  const tegel=f=>`<button class="filmtegel" type="button" onclick="filmOpen('${f.id}')"><img src="${filmUrl(f,'-poster.jpg')}" alt="" loading="lazy"><span><b>${esc(f.titel)}</b>${b[f.id]?'<small>✓ bekeken</small>':''}</span></button>`;
  const groepen=[...new Set(FILMS.lijst.map(f=>f.groep))].sort((x,y)=>Math.abs(x-g)-Math.abs(y-g)||x-y);
  const naam=x=>x<=8?'groep '+x:'klas '+(x-8);
  const blok=x=>{ const l=FILMS.lijst.filter(f=>f.groep===x); return `<div class="filmrij">${l.map(tegel).join('')}</div>` };
  const eigen=groepen[0];
  return kop+`<div class="wrap smal"><div class="kaart"><h3 class="kaartkop">${eigen===g?'Bij jouw niveau':'Het dichtst bij jouw niveau'} <span class="zacht">(${naam(eigen)})</span></h3>${blok(eigen)}</div>
    ${groepen.slice(1).map(x=>`<details class="kaart"><summary class="kaartkop">${naam(x)}</summary>${blok(x)}</details>`).join('')}
    <p><button class="knop zacht" onclick="go('home')">Terug</button></p></div>${VOET()}`;
};

// ===== Haakjes in dit vak (zonder de gedeelde motor te wijzigen) =====
// kaartje na 2 fouten op hetzelfde leerdoel: onder de feedback
const _toonFeedbackFilm=toonFeedback;
toonFeedback=function(it,res){ const u=_toonFeedbackFilm.apply(this,arguments);
  try{ if(res&&!res.goed){ const h=filmNaFout(it), fb=document.getElementById('qfb'); if(h&&fb&&!fb.querySelector('.filmkaart')) fb.insertAdjacentHTML('beforeend',h) } }catch(e){}
  return u };
// kaart op het beginscherm, zodra de lijst geladen is
const _goFilm=go;
go=function(s){ const u=_goFilm.apply(this,arguments);
  try{ if(s==='home'&&!document.getElementById('filmKaart')){ const w=document.querySelector('#app .wrap'); if(w) w.insertAdjacentHTML('beforeend','<div id="filmKaart">'+filmKaartHtml()+'</div>') } }catch(e){}
  return u };
setTimeout(()=>{ try{ filmsLaden() }catch(e){} },1200);

// ===== Voorpagina en inlogpagina =====
// Economie op Niveau opent met een gewone voorpagina: wat is het, voor wie, hoe ziet het eruit.
// Rechtsboven staat de knop Inloggen. Die opent de inlogpagina (#inloggen) met alle manieren om in te loggen.
// Leerlingen die al ingelogd zijn gaan meteen naar hun dashboard.
const VP = {
  app: 'Economie op Niveau',
  basis: 'https://op-niveau.nl/',
  kop: 'Snap hoe geld, markt en overheid werken',
  intro: 'Economie op Niveau is een online oefenprogramma voor de onderbouw van het voortgezet onderwijs. Leerlingen oefenen met keuzes, geld, markten, werk, belasting en handel. Ze werken op hun eigen niveau en krijgen uitleg bij elke fout.',
  usp: ['Op jouw niveau', 'Gebouwd op de conceptkerndoelen', 'Een kaart die volloopt'],
  domeinen: 'Kiezen en kopen · Geld en bank · Markt en prijs · Werk en bedrijf · De overheid · Nederland en de wereld',
  niveaus: 'Drie niveaus: niveau 7, 8 en 9 horen bij klas 1, 2 en 3.',
  kenmerken: [
    ['🎯', 'Op het eigen niveau', 'Een korte instaptoets bepaalt waar je begint. Gaat het goed, dan worden de vragen moeilijker. Gaat het mis, dan makkelijker.'],
    ['🧮', 'Rekenen met echte situaties', 'Een begroting, btw, winst of een wisselkoers. Elke keer met nieuwe getallen.'],
    ['💡', 'Uitleg bij elke fout', 'Bij een fout lees je waarom. De vraag komt later in een andere vorm terug, tot je het echt weet.'],
    ['🗺️', 'Gemaakt bij de kerndoelen', 'Twaalf thema\'s in zes domeinen, gemaakt bij de conceptkerndoelen Mens en maatschappij van SLO.']
  ],
  schermen: [
    ['dashboard', 'Je eigen kaart', 'Zes domeinen met hun thema\'s, die inkleuren als je ze beheerst.'],
    ['vraag', 'Vragen één voor één', 'Een keuze afwegen, een tabel lezen of een prijs berekenen. Elke vraag kan worden voorgelezen.'],
    ['uitleg', 'Uitleg bij een fout', 'Je ziet waarom het fout was. De fout komt later terug.'],
    ['domein', 'Elk domein apart', 'Je ziet per onderdeel hoe ver je bent en wat je nog kunt oefenen.']
  ],
  scholenKop: 'Economie op Niveau in de klas',
  startKop: 'Al een account?',
  scholen: 'Scholen kunnen Economie op Niveau gebruiken naast hun eigen methode. De kerndoelenkaart laat per niveau zien wat er aan bod komt. Onderzoek doen en samen een standpunt bespreken doet u in de klas.'
};

// De andere vakken, met dezelfde tekst als op op-niveau.nl (zelfde lijst als in Engels op Niveau, plus Engels)
const VP_VAKKEN = [
  ['rekenen', 'Rekenen op Niveau', 'Groep 3 tot en met 6 vwo', 'Getallen, verhoudingen, meten en meetkunde, verbanden.', 'https://rekenenopniveau.nl/'],
  ['taal', 'Taal op Niveau', 'Groep 3 tot en met 6 vwo', 'Lezen, woordenschat, spelling en grammatica, met voorleesknop.', 'https://taal-op-niveau.nl/'],
  ['topo', 'Topo op Niveau', 'Groep 4 tot en met de brugklas', 'Nederland, Europa en de wereld op een echte kaart.', 'https://topoopniveau.nl/'],
  ['engels', 'Engels op Niveau', 'Groep 3 tot en met 6 vwo', 'Woorden, grammatica, lezen en luisteren, met een Britse voorleesstem.', 'https://engelsopniveau.nl/'],
  ['lezen', 'Begrijpend Lezen op Niveau', 'Groep 3 tot en met 6 vwo', 'Teksten begrijpen met vaste leesstrategieën, stap voor stap.', 'https://op-niveau.nl/begrijpend-lezen/uitleg/'],
  ['natuur', 'Natuur & Techniek op Niveau', 'Groep 3 tot en met klas 3', 'Planten, dieren, het lichaam, techniek en proefjes om zelf te doen.', 'https://natuurentechniekopniveau.nl/uitleg/'],
  ['burgerschap', 'Burgerschap op Niveau', 'Groep 3 tot en met 6 vwo', 'Samenleven, democratie, rechten en mediawijsheid.', 'https://burgerschapopniveau.nl/uitleg/'],
  ['geschiedenis', 'Geschiedenis op Niveau', 'Groep 5 tot en met klas 3', 'De tien tijdvakken en de canon, met tijdlijnen en bronnen.', 'https://geschiedenisopniveau.nl/uitleg/'],
  ['verkeer', 'Verkeer op Niveau', 'Groep 3 tot en met klas 4', 'Borden, voorrang en veilig fietsen, tot verkeersexamen en brommertheorie.', 'https://verkeeropniveau.nl/uitleg/'],
  ['typen', 'Typen op Niveau', 'Groep 5 tot volwassen', 'Blind typen met tien vingers, tot het typdiploma.', 'https://typenopniveau.nl/']
];
// Slimme Start: een kwartier oefenen dat de app zelf kiest, op het startscherm van Op Niveau (zelfde tekst als de andere vakken)
function vpSlim() {
  return `<div class="kaart vpslim"><div class="vpslimkop"><span class="vpslimic" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="22" r="14" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M20 22V14M20 22l6 4M15 4h10" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></span>
     <div><span class="eyebrow vpslimey">Nieuw</span><h3>Slimme Start: de app kiest wat uw kind oefent</h3></div></div>
     <p>Met Slimme Start kiest de app zelf wat uw kind het beste kan oefenen: vragen die het bijna kan, en vragen die het eerder fout had. Een klokje laat zien hoeveel minuten er nog over zijn.</p>
     <ul><li><b>Slimme Start bij Economie:</b> 15 minuten oefenen in dit vak.</li>
      <li><b>Slimme Start voor alle vakken:</b> 20 minuten. Eerst 10 minuten herhalen in het vak waar het meeste klaarstaat om te herhalen, daarna 10 minuten nieuwe stof in een ander vak.</li>
      <li><b>Niveau en voortgang:</b> op het startscherm ziet uw kind per vak het niveau. Een percentage laat zien hoe ver het volgende niveau nog is. Per onderdeel vult zich een cirkel.</li></ul>
     <p class="klein zacht">U vindt Slimme Start op het startscherm van Op Niveau: <a href="https://op-niveau.nl/app/">op-niveau.nl/app</a>.</p></div>`;
}

const vpSchool = () => typeof SCHOOL !== 'undefined' && !!SCHOOL;
const vpNaarInloggen = () => { try { if (location.hash !== '#inloggen') history.pushState(null, '', '#inloggen') } catch (e) {} go('inloggen') };
const vpNaarVoorpagina = () => { try { if (location.hash) history.replaceState(null, '', location.pathname + location.search) } catch (e) {} go('welkom') };
// terugknop van de browser: van de inlogpagina terug naar de voorpagina (en weer vooruit)
window.addEventListener('popstate', () => {
  if (S && S.naam) return;
  if (location.hash === '#inloggen' && scherm !== 'inloggen') go('inloggen');
  else if (location.hash !== '#inloggen' && scherm === 'inloggen') go('welkom');
});

SCHERMEN.welkom = function () {
  if (vpSchool() && !(S && S.naam)) return SCHERMEN.pilotWelkom();
  const ladder = NIVEAUS.map(x => `<li><b>${x.n}</b><span>${esc(x.ref)}</span></li>`).join('');
  return `<section class="foto held vpheld" style="${foto('start', 1800)}"><div class="in"><div>
    <span class="eyebrow">${esc(VP.app)} · klas 1 tot en met 3</span>
    <h1>${esc(VP.kop)}</h1>
    <p>${esc(VP.intro)}</p>
    <div class="heldknoppen"><a class="knop groot vpactie" href="${VP.basis}account.html?aanmelden=1">Probeer 7 dagen gratis</a><button class="knop groot zacht" onclick="vpNaarInloggen()">Inloggen</button>${typeof DEMOFILM !== 'undefined' && DEMOFILM ? demoFilmKnop() : typeof demoStart === 'function' ? '<button class="knop groot filmknop" type="button" onclick="demoStart()">Probeer de demo</button>' : ''}</div>
    <ul class="usp">${VP.usp.map(u => `<li>${esc(u)}</li>`).join('')}</ul></div></div></section>
   <main class="vp">
   <section class="vpblok"><div class="vpin">
    <span class="eyebrow vpey">Wat is ${esc(VP.app)}?</span>
    <h2>Eén leerlijn zonder klasgrenzen</h2>
    <p class="vplead">Niet het niveau van de klas telt, maar dat van de leerling. Wie verder is, gaat door, tot en met het niveau van klas 3. Voor vmbo zijn er nu klas 1 en 2. Wie iets nog lastig vindt, krijgt extra oefening en uitleg. Het werkt in de browser op Chromebook, iPad, laptop en telefoon.</p>
    <div class="vpkenmerken">${VP.kenmerken.map(([i, t, x]) => `<div class="kaart vpkenmerk"><span class="vpicoon" aria-hidden="true">${i}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div>
    ${vpSlim()}
   </div></section>
   <section class="vpblok vpgrijs"><div class="vpin">
    <span class="eyebrow vpey">Voor wie?</span>
    <h2>Voor klas 1 tot en met 3</h2>
    <p class="vplead">${esc(VP.niveaus)} Iedere leerling begint op het niveau dat bij hem of haar past. Onderdelen: ${esc(VP.domeinen)}.</p>
    <ol class="vpladder" aria-label="De drie niveaus">${ladder}</ol>
   </div></section>
   <section class="vpblok" id="zo-ziet-het-eruit"><div class="vpin">
    <span class="eyebrow vpey">Zo ziet het eruit</span>
    <h2>Een kijkje in de app</h2>
    <div class="vpschermen">${VP.schermen.map(([f, t, x]) => `<figure class="kaart"><img src="voorpagina/${f}.jpg" alt="${esc(t)}" loading="lazy" width="960" height="640"><figcaption><b>${esc(t)}</b>${esc(x)}</figcaption></figure>`).join('')}</div>
    ${typeof DEMOFILM !== 'undefined' && DEMOFILM ? `<div class="kaart vpfilm"><div><h3>Liever een filmpje?</h3><p class="zacht">${esc(VP.film||'')}</p></div><button class="knop" onclick="demoFilm()" type="button">▶ Speel het filmpje af</button></div>` : ''}
   </div></section>
   <section class="vpblok vpgrijs"><div class="vpin"><div class="vptwee">
    <div class="kaart vpdoel"><span class="eyebrow vpey">Voor ouders</span><h3>Thuis oefenen</h3>
     <p>U regelt alles op op-niveau.nl: een ouderaccount maken, Economie of Compleet kiezen en uw kind toevoegen. De eerste 7 dagen zijn gratis. Uw kind heeft geen e-mailadres of wachtwoord nodig: u koppelt het apparaat met een QR-code of link.</p>
     <div class="vprij"><a class="knop vpactie" href="${VP.basis}account.html?aanmelden=1">Probeer 7 dagen gratis</a><a class="knop zacht" href="${VP.basis}prijzen.html">Prijzen</a><a class="vplink" href="${VP.basis}">Meer voor ouders →</a></div></div>
    <div class="kaart vpdoel"><span class="eyebrow vpey">Voor scholen</span><h3>${esc(VP.scholenKop)}</h3>
     <p>${esc(VP.scholen)}</p>
     <div class="vprij"><button class="knop" onclick="go('kerndoelen')">Bekijk de kerndoelenkaart</button><button class="knop zacht" onclick="go('contact')">Neem contact op</button></div></div>
   </div></div></section>
   <section class="vpblok"><div class="vpin">
    <div class="kaart vpprivacy"><h3>Veilig en zonder reclame</h3><ul>
     <li>Geen reclame, geen tracking-cookies en geen verkoop van gegevens.</li>
     <li>Van een leerling bewaren we zo weinig mogelijk: geen foto's, geen adres, geen geboortedatum.</li>
     ${VP.privacy ? `<li>${esc(VP.privacy)}</li>` : ''}</ul></div>
    <div class="kaart vpstart"><div><h3>${esc(VP.startKop)}</h3><p class="zacht">Log in en ga verder waar je gebleven was.</p></div><button class="knop" onclick="vpNaarInloggen()">Inloggen</button></div>
    <span class="eyebrow vpey">Ook Op Niveau</span>
    <h2>Combineer met een andere app</h2>
    <div class="vpzussen">${VP_VAKKEN.filter(v => v[0] !== 'economie').map(([k, n, g, x, u]) => `<a class="kaart vpzuskaart" data-vak="${k}" href="${u}"><span class="eyebrow">${esc(g)}</span><h3>${esc(n)}</h3><p>${esc(x)}</p><b>Meer over ${esc(n.replace(' op Niveau', ''))} →</b></a>`).join('')}</div>
    ${installLink()}
   </div></section></main>${VOET()}`;
};

// Inlogpagina: alle manieren om binnen te komen op één plek.
SCHERMEN.inloggen = function () {
  if (vpSchool() && !(S && S.naam)) return SCHERMEN.pilotWelkom();
  if (location.hash === '#school') window.VP_SCHOOLINLOG = true;
  if (!window.VP_SCHOOLINLOG && typeof GEZIN !== 'undefined' && GEZIN.url) return `<div class="wrap vpinlog" style="max-width:640px">
   <p class="vpterug"><a href="#" onclick="vpNaarVoorpagina();return false">← Terug naar de voorpagina</a></p>
   <h1>Inloggen</h1>
   <div class="kaart"><h3 style="margin-top:0">Met een ouderaccount</h3>
    <p>Uw ouderaccount regelt u op op-niveau.nl. Daar koppelt u ook dit apparaat: scan de QR-code of open de koppellink op dit apparaat. Dan gaat ${esc(typeof INST_APP !== 'undefined' ? INST_APP : 'de app')} vanzelf open.</p>
    <div class="vprij"><a class="knop" href="${VP.basis}account.html">Inloggen op op-niveau.nl</a><a class="knop zacht" href="${VP.basis}account.html?aanmelden=1">Aanmelden</a></div>
    <p class="klein zacht" style="margin-bottom:0">Heb je een koppelcode gekregen? <a href="#" onclick="go('gezinKoppel');return false">Typ hem hier in</a>. Op school? <a href="#school" onclick="window.VP_SCHOOLINLOG=true;go('inloggen');return false">Inloggen met een kaartje of als leerkracht</a>.</p></div>
   ${installLink()}</div>${VOET()}`;
  const tegel = (ey, t, x, knop, actie) => `<div class="kaart vptegel"><span class="eyebrow vpey">${ey}</span><h3>${t}</h3><p class="zacht">${x}</p><button class="knop vol" onclick="${actie}">${knop}</button></div>`;
  const tegels = [
    typeof PILOTS !== 'undefined' ? tegel('School', 'Ik heb een kaartje van school', 'Log in met de code op je kaartje.', 'Inloggen met kaartje', "go('pilotWelkom')") : '',
    typeof GEZIN !== 'undefined' && GEZIN.url ? tegel('Thuis', 'Thuis met een ouderaccount', 'Je ouder stuurt je een koppellink van op-niveau.nl. Open die op dit apparaat, of typ hier de code.', 'Koppel dit apparaat', "go('gezinKoppel')") : '',
    typeof demoStart === 'function' ? tegel('Demo', 'Eerst rondkijken', 'Probeer de app zonder account. Er wordt niets bewaard.', 'Bekijk de demo', 'demoStart()') : ''
  ].filter(Boolean);
  return `<div class="wrap vpinlog" style="max-width:1000px">
   <p class="vpterug"><a href="#" onclick="vpNaarVoorpagina();return false">← Terug naar de voorpagina</a></p>
   <h1>Inloggen</h1><p class="zacht vplead">Kies hoe je wilt inloggen.</p>
   ${tegels.length ? `<div class="vptegels">${tegels.join('')}</div>` : ''}
   ${!serverModus() ? `<div class="kaart" id="aanmelden" style="margin-top:22px"><h3 style="margin-top:0">Geen kaartje of code?</h3><p class="zacht" style="margin:0">Economie op Niveau oefen je thuis met een ouderaccount: je ouder of verzorger meldt je aan op <a href="${VP.basis}">de site van Op Niveau</a> en maakt daar een koppelcode. Ben je leerkracht en wil je het in de klas gebruiken? <a href="#" onclick="go('contact');return false">Neem contact op</a>.</p></div>` : `
   <div class="welkom-grid" id="aanmelden" style="margin-top:22px">
   ${serverModus() ? `<div class="kaart"><span class="eyebrow" style="color:var(--knop)">Terugkomen</span><h3 style="margin:6px 0 0">Ik heb al een account</h3>
    <p class="zacht" style="margin:6px 0 0;font-size:15px">Nieuw apparaat, of de app opnieuw geopend? Vul je leerling-ID en herstelcode in. Je voortgang komt terug.</p>
    <label class="label" for="hId">Leerling-ID</label><input type="text" id="hId" autocapitalize="characters" placeholder="bijv. K1-K7QM">
    <label class="label" for="hCode">Herstelcode (6 cijfers)</label><input type="text" id="hCode" inputmode="numeric" maxlength="6" onkeydown="if(event.key==='Enter')herstelAccount()">
    <div class="voet"><button class="knop vol" onclick="herstelAccount()">Herstel mijn voortgang</button></div></div>` :
    `<div class="kaart"><h3 style="margin-top:0">Testmodus</h3><p class="zacht" style="margin:0">Er is nog geen server ingesteld. De voortgang staat alleen op dit apparaat.</p></div>`}
   <div class="kaart"><span class="eyebrow" style="color:var(--knop)">Eerste keer</span><h3 style="margin:6px 0 0">Ik ben nieuw</h3>
    <label class="label" for="wNaam">Je bijnaam (geen echte naam)</label><input type="text" id="wNaam" autocomplete="off">
    <label class="label" for="wKlas">Je klas</label>${klasSelect('wKlas')}
    ${serverModus() ? `<label class="label" for="wCode">Inschrijfcode</label><input type="text" id="wCode" autocomplete="off" autocapitalize="characters">
    <p class="zacht" style="margin:6px 0 0;font-size:14px">Een nieuw account maken kan alleen met een inschrijfcode. Die krijg je van je leerkracht. Thuis oefenen? Dan maakt je ouder een <a href="${VP.basis}">ouderaccount</a>.</p>` : ''}
    <div class="voet"><button class="knop zacht vol" id="wMaak" onclick="nieuwAccount()">Account maken</button></div></div></div>
   <p class="mid zacht" style="margin-top:22px">Ben je leerkracht? <a href="#" onclick="go('docentLogin');return false">Log hier in als docent</a>.</p>`}
   ${installLink()}</div>${VOET()}`;
};

// ===== Op Niveau-app: dit vak op het startscherm · © 2026 Op Niveau =====
// Voortgang die mee teruggaat naar het startscherm (alleen getallen) en hoe Slimme Start begint. Zie opnapp.js.
// n = niveau (7 t/m 9), p = hoe ver op weg in dat niveau (gemiddelde van de domeinen), d = procent per domein.
// Zelfde opbouw als Engels op Niveau; Economie heeft zes domeinen (K, G, M, W, O, I) die op elk niveau meedoen.
const OPN_VAK = {
  id: 'economie', naam: 'Economie',
  voortgang() {
    if (typeof S === 'undefined' || !S || !S.niv) return null;
    const d = DOMEINEN.map(x => domB(S.niv, x.id));
    return { n: S.niv, p: d.reduce((a, b) => a + b, 0) / (d.length || 1), d, h: this.teHerhalen() };
  },
  // h = hoeveel er klaarstaat om te herhalen: herhalingen die op tijd terug moeten komen + fouten uit de foutenbank
  teHerhalen() { return onderhoudDue().length + fbDue().length; },
  slim() { if (S && S.niv) startOefen({ modus: 'slim' }); },
  // Slimme Start deel 1 (herhalen): eerst wat op tijd terug moet komen, dan de foutenbank; is er niets, dan gewoon slim oefenen
  herhaal() { if (!S || !S.niv) return; startOefen({ modus: onderhoudDue().length ? 'herhaal' : fbDue().length ? 'fouten' : 'slim' }); },
  // Gratis instaptoets in de app (zie opnapp.js): een anonieme toestand op dit apparaat ('Gast', demo: er gaat niets naar
  // de server), groep of klas kiezen, de instaptoets, daarna dicht. Uitslag: niveau en per domein het niveau van de plaatsing.
  test: {
    uitslagScherm: 'uitslag',
    heeftAccount() { return !!(S && !S.opnTest && (S.gezin || S.pilot || S.code || (S.id && S.naam))); },
    isTest() { return !!(S && S.opnTest); },
    start() { S = nieuweStaat(); Object.assign(S, { id: 'TEST-' + Math.random().toString(36).slice(2, 6).toUpperCase(), naam: 'Gast', demo: true, opnTest: true }); bewaar(false); go('klasKiezen'); },
    klaar() { return !!(S && S.opnTest && S.niv); },
    mag(scherm) { return ['klasKiezen', 'instapIntro', 'quiz', 'uitslag'].includes(scherm) || (scherm === 'home' && !S.niv && !!S.klas); },
    uitslag() { const pr = (S.plaatsing && S.plaatsing.profiel) || {}; return { n: S.niv, delen: DOMEINEN.map(d => [d.naam, pr[d.id] || S.niv]) }; }
  }
};

// Leerlingdossier: dezelfde getallen gaan bij het opslaan mee naar de server (alleen getallen, geen naam), zodat het
// startscherm, het ouderportaal en de leerkracht alle vakken samen kunnen laten zien. od = aantal oefendagen (5 min of meer).
function opnDossierVak() {
  try {
    const v = OPN_VAK.voortgang(); if (!v || !v.n) return null;
    const dag = (typeof S !== 'undefined' && S && S.dag) || {};
    return { n: v.n, p: Math.round(v.p || 0), d: (v.d || []).map(x => Math.round(x || 0)), h: v.h || 0, od: Object.values(dag).filter(s => s >= 300).length };
  } catch (e) { return null; }
}
