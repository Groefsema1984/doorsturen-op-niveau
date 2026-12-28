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
  const q = new URLSearchParams(location.search), m = /^\d+$/.exec(q.get('slim') || ''), s = (x => x && +x[0] >= 15 ? x : null)(/^[1-9]\d{1,4}$/.exec(q.get('slims') || ''));   /* slims onder 15 is ongeldig, niet ophogen (keuring 16 V2) */
  if (m || s) {   // slims: de resterende seconden van een blok dat eerder vandaag gestopt is (Sander 25-12)
    sessionStorage.setItem('opn-slim-tot', String(Date.now() + (s ? Math.min(q.get('deel') ? 600 : 900, +s[0]) * 1000 : Math.min(30, Math.max(5, +m[0])) * 60000))); sessionStorage.setItem('opn-slim-start', '1');
    const deel = q.get('deel'), volgend = q.get('volgend') || '';
    if (deel === 'herhaal' || deel === 'nieuw') sessionStorage.setItem('opn-slim-deel', deel); else sessionStorage.removeItem('opn-slim-deel');
    // werd dit blok vandaag al eens afgebroken (app helemaal afgesloten)? Dan verder met de bewaarde rest (Sander 25-12)
    // alleen via "Ga verder waar je was" (?slimverder=1); een nieuwe Slimme Start begint met de volle tijd (keuring 16 SR1)
    if (!s && (deel === 'herhaal' || deel === 'nieuw')) { const d = new Date(), vandaag = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const o = JSON.parse(localStorage.getItem('opn-slimrest-vak') || 'null');
      if (q.get('slimverder') === '1' && o && o.d === vandaag && o.deel === deel) { sessionStorage.setItem('opn-slim-tot', String(Date.now() + (o.rest >= 15 ? Math.min(600, o.rest) * 1000 : 0)));
        if (o.rest < 15) sessionStorage.removeItem('opn-slim-start'); }   /* niets meer over: meteen de klaar-knop, geen nieuwe ronde (SR2b) */   /* minder dan 15 s over telt als klaar (SR2) */
      else localStorage.removeItem('opn-slimrest-vak'); }
    /* Slimme Start van één vak (15 min): app dicht of tabblad weg? Dan verder met de rest, op weg naar de ster (27-12).
       Gestopt via Stoppen of het menu: dan geeft het startscherm de rest mee als ?slims=. */
    if (!s && !deel) { const d = new Date(), vandaag = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const o = JSON.parse(localStorage.getItem('opn-slimrest-vak') || 'null');
      if (o && o.d === vandaag && o.deel === 'vak' && o.rest >= 15) sessionStorage.setItem('opn-slim-tot', String(Date.now() + Math.min(900, o.rest) * 1000));
      else localStorage.removeItem('opn-slimrest-vak'); }
    if (deel === 'herhaal' && /^[A-Za-z &]{2,30}$/.test(volgend)) sessionStorage.setItem('opn-slim-volgend', volgend); else sessionStorage.removeItem('opn-slim-volgend');
    /* gelezen: weg uit het adres. De terugknop (Android, iOS vegen) in deel 2 start zo geen nieuw deel 1 (keuring 16 SR18) */
    ['slim', 'slims', 'slimverder', 'deel', 'volgend'].forEach(k => q.delete(k)); const z = q.toString();
    history.replaceState(history.state, '', location.pathname + (z ? '?' + z : '') + location.hash);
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
// De resterende tijd van een blok ook op dit apparaat bewaren (Sander 25-12): wordt de app midden in een blok helemaal
// afgesloten, dan gaat dit vak bij de volgende Slimme Start van vandaag verder met die rest ('opn-slimrest-vak', alleen hier).
// 'nog 5 minuten', 'nog 1 minuut', onder een minuut 'nog even' (keuring 16 T1: 'min' kent groep 3 niet, en in Rekenen is het het minteken)
const opnMinuten = tot => { const ms = tot - Date.now(), r = Math.ceil(ms / 60000); return ms < 60000 ? 'even' : r === 1 ? '1 minuut' : r + ' minuten'; };
function opnSlimBewaar() { try {
  const tot = +sessionStorage.getItem('opn-slim-tot') || 0, deel = opnSlimDeel() || (tot ? 'vak' : ''); if (!deel) return;   /* 'vak' = Slimme Start van één vak (27-12) */
  const d = new Date(), rest = Math.round((tot - Date.now()) / 1000);
  if (tot) localStorage.setItem('opn-slimrest-vak', JSON.stringify({ d: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), deel, rest: rest >= 15 ? rest : 0 }));   /* 0 = klaar (SR2) */
  else localStorage.removeItem('opn-slimrest-vak'); } catch (e) { } }
if (typeof document !== 'undefined') { const opnWeerInBeeld = () => { if (document.hidden) { opnSlimBewaar(); return; } if (typeof opnSlimBalk === 'function' && document.body) opnSlimBalk(); };
  document.addEventListener('visibilitychange', opnWeerInBeeld); window.addEventListener('pageshow', opnWeerInBeeld); window.addEventListener('pagehide', opnSlimBewaar); }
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
  try {   // nog tijd over in een blok van de Slimme Start? Dan onthoudt het startscherm die rest voor vandaag (Sander 25-12)
    const tot = opnSlimTot(), deel = opnSlimDeel() || (tot ? 'vak' : '');
    /* slimvak: het startscherm geeft rest en ster alleen aan het vak dat ze stuurt (keuring 16 V1) */
    const sv = deel === 'vak' && typeof OPN_VAK !== 'undefined' && /^[a-z]{2,20}$/.test(OPN_VAK.id || '') ? 'slimvak=' + OPN_VAK.id : '';
    if (deel && tot - Date.now() >= 15000) u += (u.indexOf('?') > -1 ? '&' : '?') + 'slimrest=' + Math.round((tot - Date.now()) / 1000) + '&slimdeel=' + deel + (sv ? '&' + sv : '');
    else if (sv) u += (u.indexOf('?') > -1 ? '&' : '?') + sv;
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
  opnSchermNu = scherm;
  opnSlimBalk();
  // Slimme Start: ronde klaar, maar het blok van 10 minuten loopt nog: verder in dit vak (zie opnSlimNaRonde)
  if (scherm === 'uitslag' && typeof SES !== 'undefined' && SES && SES.soort === 'oefen') opnSlimNaRonde(document.querySelector('#app .kaart'), SES);
}
// Klokje bovenaan (strook onder de kop) tijdens Slimme Start: hoeveel minuten nog, daarna terug naar alle vakken (of door naar deel 2).
// Na de tijd is het klokje alleen klikbaar buiten een vraag (keuring 16 SR20); in een vraag maakt het kind die eerst af.
let opnSchermNu = '';
const OPN_SLIM_BEZIG = ['quiz', 'oefentoets', 'examen', 'exTaalQ', 'lokaalQuiz', 'begrippenspel', 'spel', 'les', 'instap', 'typen', 'oefen',
  'herhaal', 'foutloos', 'haas', 'luister', 'paren', 'regen', 'schrijf', 'snel', 'niveautoets', 'opfris', 'echt', 'eigen', 'accent'];   /* alleen op een scherm met een vraag of een opdracht moet het kind eerst afmaken (keuring 16 SR28) */
// Komt de volgende vraag in beeld terwijl het klokje boven uit beeld is gescrold, dan terug naar boven (Topo, keuring 25-12).
function opnSlimInBeeld() {
  const b = document.getElementById('opnSlim');
  if (b && !b.hidden && b.getBoundingClientRect().top < 0) window.scrollTo(0, 0);   /* ook half uit beeld telt (keuring 16) */
}
function opnSlimBalk() {
  opnSlimBewaar();   /* elke 20 seconden (en bij terugkomen) de rest bewaren */
  const tot = opnSlimTot(); let b = document.getElementById('opnSlim');
  if (!tot) { if (b) b.hidden = true; const a = document.getElementById('opnAlle'); if (a) a.style.bottom = 'calc(12px + env(safe-area-inset-bottom))'; return; }
  const deel = opnSlimDeel(), volgend = opnSlimVolgend();
  const klaarUrl = () => { const u = opnStartUrl(); return u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1'); /* slimklaar: vinkje van vandaag op het startscherm */ };
  if (!b) {
    b = document.createElement('a'); b.id = 'opnSlim'; b.setAttribute('role', 'status');   /* -webkit-touch-callout:none in de stijl hieronder: iPad opent dan geen voorvertoning bij lang indrukken (melding Sander 25-12) */
    b.style.cssText = 'display:block;position:relative;z-index:9;box-sizing:border-box;width:100%;background:#F28C28;color:#0C1D48;font:700 15px/1.25 system-ui,sans-serif;padding:9px 16px;text-align:center;text-decoration:none;-webkit-touch-callout:none';
    /* niet meer zwevend: zwevend viel de klok over de naamknop (iPad) en over antwoorden (iPhone, meldingen 25-12) */
    b.onclick = e => { if (Date.now() < opnSlimTot()) { e.preventDefault(); return; } b.href = klaarUrl(); try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); localStorage.removeItem('opn-slimrest-vak'); } catch (x) { } };
    /* Een strook in de pagina, direct onder de kop: zo dekt het klokje nooit een antwoord af (melding 25-12, iPhone: knop lag over antwoord C) */
    const kop = document.querySelector('body>header,body>.topnav,body>.app-kop');
    if (kop && kop.parentNode === document.body) kop.after(b); else document.body.insertBefore(b, document.body.firstChild);
    setInterval(opnSlimBalk, 20000);
  }
  b.hidden = false;
  const rest = Math.ceil((tot - Date.now()) / 60000);
  const wat = deel === 'herhaal' ? 'Deel 1 · herhalen' : deel === 'nieuw' ? 'Deel 2 · nieuwe stof' : 'Slimme Start';
  if (rest > 0) { b.textContent = '⏱ ' + (deel ? wat + ' · nog ' + opnMinuten(tot) : 'Nog ' + opnMinuten(tot) + ' voor een ster'); b.removeAttribute('href'); b.style.pointerEvents = 'none'; b.style.opacity = '.92'; }
  else {
    const vrij = !OPN_SLIM_BEZIG.includes(opnSchermNu);
    b.textContent = !vrij ? '⏱ Tijd is om · maak dit af' : volgend ? '✓ Klaar! Naar deel 2 →' : '✓ Klaar! Terug naar alle vakken →';   /* kort: 1-2 regels (SR20) */
    if (vrij) { b.href = klaarUrl(); b.style.pointerEvents = 'auto'; b.style.opacity = '1'; } else { b.removeAttribute('href'); b.style.pointerEvents = 'none'; b.style.opacity = '.92'; }
    b.style.fontSize = '17px'; b.style.padding = '12px 16px';
  }
  /* 'Alle vakken' blijft linksonder; het klokje staat nu bovenaan in de pagina en dekt niets af */
  try { const a = document.getElementById('opnAlle'); if (a) a.style.bottom = 'calc(12px + env(safe-area-inset-bottom))'; } catch (e) { }
}

// Slimme Start-blok van 10 minuten (Sander 25-12): is een ronde klaar en loopt de tijd nog, dan gaat het kind in hetzelfde
// vak verder (OPN_VAK.verder: na het herhalen nieuwe stof, bij voorkeur in hetzelfde onderdeel). Er komt dus geen herhaling
// van steeds dezelfde twee of drie vragen. Is de tijd om, dan wijst één grote knop naar deel 2 of terug naar alle vakken.
// el: de kaart met de uitslag van de ronde; vorig: de ronde die net klaar is (alleen om het onderdeel te kiezen).
// Tijd om tijdens een ronde die binnen de Slimme Start begon: de ronde stopt na de vraag van nu (keuring 16 SB2).
// Een ronde die pas na de tijd begint (bijvoorbeeld Nog een ronde) loopt gewoon door.
function opnSlimVoorbij(ses) {
  const t = opnSlimTot(); if (!t || !ses) return false;
  if (ses.slimTot == null) ses.slimTot = Date.now() < t ? t : 0;
  return !!ses.slimTot && Date.now() >= ses.slimTot;
}
function opnSlimNaRonde(el, vorig) {
  try {
    const tot = opnSlimTot(); if (!tot || !el || typeof OPN_VAK === 'undefined' || typeof document === 'undefined') return false;
    const volgend = opnSlimVolgend(), deel = opnSlimDeel(), rest = Math.ceil((tot - Date.now()) / 60000);
    const knop = document.createElement('div'); knop.id = 'opnSlimVerder';
    knop.style.cssText = 'margin:0 0 16px;padding:14px 16px;border-radius:14px;background:#FFF3E6;border:2px solid #F28C28;color:#0C1D48;text-align:center';
    const b = document.createElement(rest > 0 ? 'button' : 'a'); b.type = 'button';
    b.style.cssText = 'display:block;width:100%;font:700 18px/1.2 system-ui,sans-serif;min-height:52px;border-radius:12px;border:0;background:#F28C28;color:#0C1D48;cursor:pointer;text-decoration:none;padding:14px 12px;margin-top:8px';
    b.style.webkitTouchCallout = 'none'; b.setAttribute('draggable', 'false');
    const p = document.createElement('p'); p.style.cssText = 'margin:0;font:600 16px/1.35 system-ui,sans-serif';
    if (rest > 0 && typeof OPN_VAK.verder === 'function') {
      const herh = vorig && vorig.ctx && (vorig.ctx.modus === 'herhaal' || vorig.ctx.modus === 'fouten');
      const nog = 'Nog ' + opnMinuten(tot);   /* minuten voluit, onder een minuut 'Nog even' (keuring 16 SB2b, T1, T3) */
      p.textContent = herh ? 'Goed herhaald! Nu krijg je nieuwe vragen. ' + nog + '.' : 'Goed bezig! ' + nog + ' oefenen.';
      /* Slimme Start van één vak: de knop noemt de minuten tot de ster (27-12) */
      if (!deel) { p.textContent = herh ? 'Goed herhaald! Nu krijg je nieuwe vragen.' : 'Goed bezig!'; b.textContent = 'Speel nog ' + opnMinuten(tot) + ' voor een ster →'; }
      else b.textContent = 'Verder oefenen →';
      b.onclick = () => { if (Date.now() >= opnSlimTot()) { knop.remove(); opnSlimNaRonde(el, vorig); return; }   /* tijd intussen om: geen nieuwe ronde meer */
        try { OPN_VAK.verder(vorig); } catch (e) { } };
    } else if (rest <= 0) {
      p.textContent = volgend ? 'Deel 1 is klaar!' : 'Je Slimme Start is klaar!';
      b.textContent = volgend ? 'Door naar deel 2: ' + volgend + ' →' : 'Terug naar alle vakken →';
      const u = opnStartUrl(); b.href = u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1');
      b.onclick = () => { try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => sessionStorage.removeItem(k)); localStorage.removeItem('opn-slimrest-vak'); } catch (e) { } };
      const vanzelf = document.createElement('small'); vanzelf.style.cssText = 'display:block;margin-top:8px;font:500 14px/1.3 system-ui,sans-serif';
      /* vanzelf verder pas na 20 s rust: tikken, scrollen of een toets zet de teller terug, en een open feestvenster (nieuwe ster) of
         een tabblad op de achtergrond houdt hem stil (keuring 16 SR21). De tekst telt zichtbaar af. */
      let n = 20; const zet = () => { vanzelf.textContent = 'Over ' + n + (n === 1 ? ' seconde' : ' seconden') + ' ga je vanzelf verder.'; }; zet(); setTimeout(() => knop.appendChild(vanzelf), 0);
      const rust = () => { n = 20; zet(); }, ev = ['scroll', 'touchstart', 'pointerdown', 'keydown', 'wheel'];
      ev.forEach(x => addEventListener(x, rust, { passive: true }));
      const tik = setInterval(() => { if (!document.body.contains(b)) { clearInterval(tik); ev.forEach(x => removeEventListener(x, rust)); return; }
        if (document.hidden || document.querySelector('.feest')) return; n--; zet();
        if (n <= 0) { clearInterval(tik); ev.forEach(x => removeEventListener(x, rust)); b.onclick(); location.href = b.href; } }, 1000);
    } else return false;
    knop.appendChild(p); knop.appendChild(b);
    if (rest > 0) {   // stoppen mag altijd; het startscherm onthoudt de resterende tijd voor vandaag (Sander 25-12)
      const st = document.createElement('button'); st.type = 'button'; st.textContent = 'Stoppen';
      st.style.cssText = 'display:block;margin:10px auto 0;background:none;border:0;color:#0C1D48;font:600 15px/1.2 system-ui,sans-serif;text-decoration:underline;cursor:pointer;min-height:44px;min-width:120px;padding:8px 16px;border-radius:10px';
      st.onfocus = () => { st.style.outline = '3px solid #0C1D48'; st.style.outlineOffset = '2px'; }; st.onblur = () => { st.style.outline = ''; };
      st.onclick = () => { const u = opnStartUrl(), bijna = opnSlimTot() - Date.now() < 15000;   /* minder dan 15 s over: telt als klaar (keuring 16 SR2) */
        try { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-start'].forEach(k => sessionStorage.removeItem(k)); localStorage.removeItem('opn-slimrest-vak'); } catch (e) { }
        location.href = bijna ? u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1') : u; };
      knop.appendChild(st);
    }
    el.insertBefore(knop, el.firstChild);
    // tijdens het blok geen andere wegen uit de uitslag: de andere knoppen onderaan verdwijnen (stoppen mag; de rest blijft bewaard)
    el.querySelectorAll('.voet button, .voet a, .rij button, .rij a').forEach(x => { if (!knop.contains(x)) x.style.display = 'none'; });
    try { b.focus({ preventScroll: true }); } catch (e) { }
    return true;
  } catch (e) { return false; }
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

/* iPhone/iPad-app: de statusbalk (klok, batterij) krijgt de achtergrond van de pagina, zodat tekst die omhoog schuift
   er niet onderdoor loopt (Sander 25-12, titel "Instaptoets" onder de klok). In een gewone browser is de hoogte 0. */
function opnStatusBalk(){ try { if (document.getElementById('opnStatusBalk') || !document.body) return;
  const kl = x => x && x !== 'transparent' && !/rgba\(0, 0, 0, 0\)/.test(x) ? x : '';
  const d = document.createElement('div'); d.id = 'opnStatusBalk'; d.setAttribute('aria-hidden', 'true');
  d.style.cssText = 'position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top);z-index:9997;pointer-events:none;background:' + (kl(getComputedStyle(document.body).backgroundColor) || kl(getComputedStyle(document.documentElement).backgroundColor) || '#fff');
  document.body.appendChild(d) } catch (e) { } }
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', opnStatusBalk); else opnStatusBalk() }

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

// Digitaal op Niveau © 2026 Op Niveau. Alle rechten voorbehouden. Zie LICENSE.
// ===== Digitaal op Niveau · kern: instellingen, hulpfuncties, staat, opslag en synchronisatie =====
// Zusje van Rekenen, Taal en Geschiedenis op Niveau: dezelfde opbouw (niveaus, domeinen, instaptoets, adaptief oefenen, niveautoets),
// maar met eigen opslag-sleutels, zodat de apps naast elkaar op hetzelfde apparaat (en dezelfde website) werken.
const TON_SERVER = "";   // geen eigen Google-server: Digitaal op Niveau werkt via de ouderomgeving (gezin.js); leeg = testmodus
const DATA_ENDPOINT_URL = (typeof window!=="undefined"&&"TON_ENDPOINT" in window)?String(window.TON_ENDPOINT||""):TON_SERVER;   // window.TON_ENDPOINT='' geeft testmodus (alleen op dit apparaat)
const BOUW = '930a20c475';
const APP_NAAM = 'Digitaal op Niveau';
// Groepen en klassen. De leerlijn loopt van groep 3 tot en met klas 3: de kerndoelen digitale geletterdheid gelden voor po en onderbouw vo.
// Niveau 1-6 = groep 3-8 (kerndoelen po 22-24), niveau 7-9 = klas 1-3 (kerndoelen onderbouw vo 21-23).
const GROEPEN = ['groep 3','groep 4','groep 5','groep 6','groep 7','groep 8'];
const VER = 3;                            // versie van de opgeslagen staat (zelfde nummering als de andere apps)
// Ontwikkelaarsmodus (ontgrendeld met de docentcode): eigen opslag, niets naar de server, telt niet mee in statistieken.
try{ localStorage.removeItem('don-master') }catch(e){}   // opslagnaam van de eerste master-inlog (24-12): opruimen
const DEV_VLAG='diginiveau-dev', DEV = (()=>{ try{ const v=localStorage.getItem(DEV_VLAG); return gsMaster()&&v!=='0' }catch(e){ return false } })();   // alleen na de master-inlog (master.js); '0' = bewust uit
// Keuze Sander 24-12-2026: eerst live voor groep 3 tot en met 8. Niveau 7-9 (klas 1-3) blijft dicht tot er genoeg gekeurde vragen zijn.
// Zolang NIV_OPEN 6 is, bestaan de leerdoelen, niveaus en schoolklassen daarboven niet in de app (alleen in de ontwikkelaarsmodus).
// Openzetten: NIV_OPEN op 9, en de teksten 'groep 3 tot en met 8' aanpassen (tools/niveaudichttest.js bewaakt het tot die tijd).
const NIV_OPEN = DEV ? 9 : 6;
const SCHOOLTYPEN = NIV_OPEN<9 ? [] : [{id:'vmbo',jaren:3,start:6,doel:9},{id:'havo',jaren:3,start:6,doel:9},{id:'vwo',jaren:3,start:6,doel:9}];
const KLASSEN = GROEPEN.concat(...SCHOOLTYPEN.map(t=>Array.from({length:t.jaren},(_,i)=>`klas ${i+1} ${t.id}`)));
const KEY = DEV ? 'diginiveau-dev-staat' : 'diginiveau-v1';
const OUTBOX = 'diginiveau-outbox';
const IDLE_MS = 90*1000;

// De niveaus volgen de opbouw van de kerndoelen: ervaren en verkennen (1-2), verkennen en beschrijven (3-6), inzicht en redeneren (7-9).
// ref = groep of klas waar het niveau bij hoort.
const NIVEAUS = [
  {n:1,ref:'Groep 3',titel:'Wat doet een computer?',     sub:'Apparaten, knoppen, stap voor stap en veilig klikken'},
  {n:2,ref:'Groep 4',titel:'Jij bent de baas',           sub:'Opslaan, een robot sturen, iets maken en netjes online'},
  {n:3,ref:'Groep 5',titel:'Zoeken en sorteren',         sub:'Mappen, internet, tabellen, herhalen en slimme zoekwoorden'},
  {n:4,ref:'Groep 6',titel:'Als dit, dan dat',           sub:'Voorwaarden, grafieken, wachtwoorden en slimme apparaten'},
  {n:5,ref:'Groep 7',titel:'Hoe werkt het echt?',        sub:'Netwerken, variabelen, AI-hulpjes en beeldrechten'},
  {n:6,ref:'Groep 8',titel:'Klaar voor de brugklas',     sub:'Eindniveau basisschool: programma\'s, data, AI, bronnen en privacy'},
  {n:7,ref:'Klas 1',titel:'Systemen begrijpen',          sub:'Bestandstypen, cloud, functies, datasets en bronnen vergelijken'},
  {n:8,ref:'Klas 2',titel:'Ontwerpen en onderzoeken',    sub:'Prototypes, licenties, trainingsdata, versleuteling en nudging'},
  {n:9,ref:'Klas 3',titel:'Kritisch en digitaal vaardig',sub:'Eindniveau onderbouw: algoritmes, modellen, wetgeving en grote techbedrijven'}
].filter(x=>x.n<=NIV_OPEN);
// Subdomeinen (onderdelen) = de thema's. Het wiel op de domeinpagina heeft per thema een ring per niveau.
// De thema's zelf (met kernpunten en begrippen) staan in src/inhoud/b0-themas.js.
const SUBDOMEINEN = {
  S:[{id:'apparaten',naam:'Apparaten en onderdelen'},{id:'bestanden',naam:'Bestanden en programma\'s'},{id:'netwerk',naam:'Internet en netwerken'}],
  D:[{id:'data',naam:'Gegevens verzamelen en lezen'},{id:'ai',naam:'Slimme computers (AI)'}],
  P:[{id:'stappen',naam:'Stap voor stap'},{id:'code',naam:'Programmeren'}],
  M:[{id:'maken',naam:'Digitale dingen maken'}],
  I:[{id:'zoeken',naam:'Zoeken en beoordelen'}],
  V:[{id:'veilig',naam:'Veilig en privé'},{id:'samen',naam:'Jij en de ander online'},{id:'wereld',naam:'Techniek en samenleving'}]
};
// Startniveau van de instaptoets: groep 3 = Niveau 1 ... groep 8 = 6; klas 1 = 7, klas 2 = 8, klas 3 = 9, maar nooit hoger dan NIV_OPEN.
function startNiveau(klas){ const k=String(klas||''); const g=k.match(/^groep (\d)/); if(g) return Math.max(1,Math.min(6,+g[1]-2));
  const m=k.match(/^klas (\d)/); if(m) return Math.min(NIV_OPEN,6+ +m[1]); return 5 }
function doelNiveau(klas){ return /^klas \d/.test(String(klas||''))?NIV_OPEN:6 }
// een gekoppeld kind uit klas 1-6 (de ouder of school koos die klas) oefent zolang op het hoogste open niveau
const klasGekoppeld = st => !!(st&&(st.gezin||st.school||st.pilot||st.srv)&&/^klas \d/.test(String(st.klas||'')));
const STARTNIVEAU_KLAS = Object.fromEntries(KLASSEN.map(k=>[k,startNiveau(k)]));
function migreer(st){ if(st&&typeof st==='object'&&!st.ver) st.ver=VER; return nivBegrens(st) }
// Een profiel dat al op een dicht niveau stond, oefent zolang op het hoogste open niveau. De echte stand gaat niet verloren (keuring 16, D1):
// die staat in nivDicht, gaat mee naar de server en komt terug zodra het niveau opengaat. Het veld u laat merge() de nieuwste kiezen;
// is alleen het oude maximum nog hoog, dan is u 1 en wint een echte stand van een ander apparaat of de server.
function nivBegrens(st){ if(!st||typeof st!=='object') return st;
  const d=st.nivDicht, hoog=x=>!!x&&x.niv>NIV_OPEN, dicht=['niv','max','recNiv'].some(k=>st[k]>NIV_OPEN)||hoog(st.plaatsing)||(!!st.meting&&(hoog(st.meting.voor)||hoog(st.meting.na)));
  if(dicht){
    if(!d||d.klaar||st.niv>(d.niv||0)||st.max>(d.max||0)) st.nivDicht={u:st.niv>NIV_OPEN?Date.now():1,niv:st.niv,max:st.max,recNiv:st.recNiv,plaatsing:st.plaatsing||null,meting:st.meting||null};
    if(st.niv>NIV_OPEN) st.rec=[];
    for(const k of ['niv','max','recNiv']) if(st[k]>NIV_OPEN) st[k]=NIV_OPEN;
    if(hoog(st.plaatsing)) st.plaatsing=Object.assign({},st.plaatsing,{niv:NIV_OPEN});
    if(st.meting&&(hoog(st.meting.voor)||hoog(st.meting.na))) st.meting={};
  } else if(d&&!d.klaar&&Math.max(d.niv||0,d.max||0)<=NIV_OPEN){   // het niveau is weer open: terug naar de echte stand
    if(d.niv>st.niv){ st.niv=d.niv; st.recNiv=d.recNiv||d.niv; st.rec=[]; if(d.plaatsing) st.plaatsing=d.plaatsing }
    st.max=Math.max(st.max||0,d.max||0); if(d.meting&&!(st.meting&&st.meting.voor)) st.meting=d.meting;
    st.nivDicht={u:Date.now(),klaar:true};
  }
  return st }
// Zes domeinen, afgeleid van de kerndoelen digitale geletterdheid (SLO, 2025): systemen, data en AI, programmeren, maken, informatie, veilig en samen.
const DOMEINEN = [
  {id:'S',naam:'Digitale systemen',kort:'Systemen',k:'#2F6FB3',ic:'💻'},
  {id:'D',naam:'Data en AI',kort:'Data en AI',k:'#7B55D6',ic:'📊'},
  {id:'P',naam:'Programmeren',kort:'Programmeren',k:'#127F76',ic:'🤖'},
  {id:'M',naam:'Ontwerpen en maken',kort:'Maken',k:'#A4520F',ic:'🎨'},
  {id:'I',naam:'Zoeken en informatie',kort:'Informatie',k:'#596278',ic:'🔎'},
  {id:'V',naam:'Veilig en samen',kort:'Veilig',k:'#B03A48',ic:'🔒'}
];
const DOM = Object.fromEntries(DOMEINEN.map(d=>[d.id,d]));
const DREMPEL = 80;                       // beheersing waarbij een domein "Klaar voor de toets" is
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
  nivBegrens(S);
  if(S&&(S.ver||1)<VER){ try{ localStorage.setItem(KEY+'-v1-kopie',JSON.stringify(S)) }catch(e){} S=migreer(S); bewaar(false) }
  if(S&&(S.gv||0)<3){ try{ gegevenOpschonen(S); bewaar(false); localStorage.setItem(KEY+'-reserve',JSON.stringify(S)); const vk=lees(KEY+'-v1-kopie'); if(vk){ gegevenDiep(vk,0); localStorage.setItem(KEY+'-v1-kopie',JSON.stringify(vk)) } }catch(e){} }   // getypte tekst volgens de witte lijst van 24-12 (privacy), ook de reservekopieën
}
function bewaar(sync=true){
  if(!S) return; S.upd=Date.now();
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
    const uit=()=>S.gezin?Object.assign({},S,{naam:'',toegang:undefined}):S.school?Object.assign({},S,{naam:'',eigenNaam:undefined}):S;
    let j=await api('sync2',Object.assign({id:S.id,code:S.code,events:evs},metStaat?{staat:uit()}:{},typeof opnDossierVak==='function'&&opnDossierVak()?{vak:opnDossierVak()}:{}));
    if(j.vraagStaat) j=await api('sync2',{id:S.id,code:S.code,staat:uit(),events:[]});
    if(j.staat){ const bew={code:S.code,naam:S.naam,srv:S.srv,gezin:S.gezin,toegang:S.toegang}, sch=S.school?{naam:S.naam,eigenNaam:S.eigenNaam,school:S.school,srv:S.srv,klasinst:S.klasinst}:null; S=tpaNaSync(gegevenOpschonen(mergeStaat(S,migreer(j.staat)))); S.code=bew.code; if(bew.gezin) Object.assign(S,bew); if(sch) Object.assign(S,sch) }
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
// apparaatnummer per account (privacy, 26-12): op één apparaat krijgen een schoolaccount en een thuisaccount elk een eigen
// willekeurig nummer ('p' + 8 tekens), zodat de server ze niet via S.tpa aan elkaar kan koppelen. De sleutel op het apparaat
// bevat alleen een hash van het account. Het oude gedeelde nummer van vóór 26-12 schrijft de app niet meer bij; de server zet
// het per account om naar 'o' + 8 tekens (hash van nummer en account), zonder tijd weg te gooien (keuring 16 r3: oefentijd mag
// niet zakken). Na een sync met zo'n omgezet nummer haalt de app de oude nummers weg (tpaNaSync), want die staan dan op de server.
function apparaatNr(){ try{ const acc=(S&&S.id)?((S.pilot||S.school?'s':S.gezin?'g':'a')+':'+S.id):'los'; let h=2166136261; for(const c of acc){ h^=c.charCodeAt(0); h=Math.imul(h,16777619)>>>0 } const k='opn-apparaat:'+h.toString(16).padStart(8,'0'); let a=localStorage.getItem(k);
  if(!a){ a='p'+(Math.random().toString(36)+'00000000').slice(2,10); localStorage.setItem(k,a) } return a }catch(e){ return 'x' } }
const TPA_NR=/^(p[a-z0-9]{8}|o[0-9a-f]{8}|x)$/;   /* p: nummer per account, o: oud nummer door de server omgezet, x: zonder localStorage */
function tpaNaSync(st){ const t=st&&st.tpa; if(!t||typeof t!=='object') return st; const ks=Object.keys(t); if(ks.some(k=>/^o[0-9a-f]{8}$/.test(k))) ks.forEach(k=>{ if(!TPA_NR.test(k)) delete t[k] }); return st }
function tijdPerApparaat(d,sec){
  S.tpa=S.tpa||{}; const a=apparaatNr(), t=S.tpa[a]=S.tpa[a]||{}; t[d]=(t[d]||0)+sec;
  try{ localStorage.removeItem('opn-apparaat') }catch(e){}   /* oud gedeeld nummer: niet meer bijschrijven; de server zet de tijd ervan om */   /* oud gedeeld nummer omzetten (max: zo telt niets dubbel als de server het nog eens terugstuurt) */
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

// ---------- Getallen in woorden (verzoek 25-12) ----------
// Bij een getalvraag telt "vijf", "de vijf" of "five" net zo goed als 5 (tot ver boven de 100), ook met dezelfde eenheid
// erachter ("vijf jaar" = "5 jaar"). Niet andersom: is het goede antwoord een woord (Engels five), dan telt 5 niet. Niet bij ld.streng en niet als de vraag om het getal in letters vraagt.
const GW_NL={nul:0,een:1,'één':1,twee:2,drie:3,vier:4,vijf:5,zes:6,zeven:7,acht:8,negen:9,tien:10,elf:11,twaalf:12,dertien:13,veertien:14,vijftien:15,zestien:16,zeventien:17,achttien:18,negentien:19};
const GW_NL10={twintig:20,dertig:30,veertig:40,vijftig:50,zestig:60,zeventig:70,tachtig:80,negentig:90};
const GW_EN={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
function getalNl(s){ if(s==='') return 0;
  let m=/^(.*?)duizend(.*)$/.exec(s); if(m){ const a=m[1]===''?1:getalNl(m[1]), b=getalNl(m[2]); return a==null||b==null||a<1?null:a*1000+b }
  m=/^(.*?)honderd(.*)$/.exec(s); if(m){ const a=m[1]===''?1:getalNl(m[1]), b=getalNl(m[2]); return a==null||b==null||a<1||a>99||b>99?null:a*100+b }   /* ook twaalfhonderd */
  if(s in GW_NL) return GW_NL[s]; if(s in GW_NL10) return GW_NL10[s];
  m=/^(een|één|twee|drie|vier|vijf|zes|zeven|acht|negen)(?:en|ën)(twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig)$/.exec(s);
  return m?GW_NL[m[1]]+GW_NL10[m[2]]:null }
function getalEn(w){ let tot=0, nu=0, ok=false;
  for(const x of w){ if(x==='and') continue; if(x==='a'&&!ok){ nu=1; ok=true; continue }
    if(x in GW_EN){ const v=GW_EN[x], l=nu%100; if(ok&&l!==0&&!(l>=20&&l%10===0&&v<10)) return null; nu+=v; ok=true }   /* twenty one wel, one one niet */ else if(x==='hundred'&&ok){ nu*=100 } else if(x==='thousand'&&ok){ tot+=nu*1000; nu=0 } else return null }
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
// ---------- Kringloop (verzoek 25-12) ----------
// volgorde met kring:true (waterkringloop, levenscyclus) zonder begin in de vraag: elke draaiing van de goede volgorde telt
const kringRotaties = n => Array.from({length:n},(_,k)=>Array.from({length:n},(_,i)=>(i+k)%n));

/* Socialemediaknoppen Op Niveau: in de voettekst van elke site en app, in deze vaste volgorde.
   DIT IS DE ENIGE PLEK MET DE PROFIELLINKS. Dit bestand is in elke Op Niveau-repo precies hetzelfde:
   pas je een link aan, kopieer het bestand dan naar alle repo's (zie de README van op-niveau.nl).
   - TikTok: de gebruikersnaam kan pas na 31-12-2026 worden gewijzigd; pas daarna de link hieronder aan.
   - LinkedIn: bedrijfspagina Op Niveau.
   - YouTube: kanaal Op Niveau (@opniveau). LEEG = GEEN KNOP. Pas invullen (https://www.youtube.com/@opniveau) als het kanaal
     openbare filmpjes heeft en Sander akkoord gaf; zie YOUTUBE.md. Alleen een gewone link, nooit een ingebed filmpje (cookies).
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
// 25-12 (Sander: "lampje" bij licht; voorstel en keuring 16): bij een gewoon woord tellen enkelvoud, meervoud, verkleinwoord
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
// Latijnse woorden op -tor/-sor/-nor/-mor (sector, motor, sensor, donor): meervoud op -en en -s, geen korte klinker
// (sectoren/sectors, niet sectorren). Niet bij andere -or (bevror, gebor: stammen van werkwoorden; keuring K1, 25-12)
const nlOpOr = w => /[tsnm]or$/.test(w) && (w.match(/[aeiouy]+/g) || []).length >= 2;
const NL_KORT = { test: w => NL_KORT_RE.test(w) && !nlOnbeklemtoond(w) && !nlOpOr(w), exec: w => nlOnbeklemtoond(w) || nlOpOr(w) ? null : w.match(NL_KORT_RE) };   // korte klinker + één medeklinker: bal, mol, kat
// meervoud met een lange klinker na een korte (vat/vaten, dag/dagen) en andere uitzonderingen
const NL_ONREGELMATIG = { dag: ['dagen'], vat: ['vaten'], glas: ['glazen'], pad: ['paden'], gat: ['gaten'], slot: ['sloten'], schip: ['schepen'], lid: ['leden'], weg: ['wegen'], bad: ['baden'], blad: ['bladen', 'bladeren'], dak: ['daken'], hof: ['hoven'], god: ['goden'], staf: ['staven'], spel: ['spellen', 'spelen'], schildpad: ['schildpadden'], verbod: ['verboden'], gebod: ['geboden'], gebed: ['gebeden'], oorlog: ['oorlogen'], slag: ['slagen'], gebrek: ['gebreken'], bevel: ['bevelen'], kind: ['kinderen'], ei: ['eieren'], kalf: ['kalveren'], lam: ['lammeren'], rund: ['runderen'], volk: ['volken', 'volkeren'], stad: ['steden'], smid: ['smeden'], koe: ['koeien'], vlo: ['vlooien'], stoel: ['stoelen'] };
// geen samenstelling, al lijkt het einde op een woord uit de lijst hierboven (over+dag, is+lam; keuring K2/K3)
const NL_GEEN_SAMEN = new Set(['overdag', 'onderweg', 'islam', 'bevat', 'omvat']);
// kleuren zijn bijvoeglijke naamwoorden: alleen de vorm met -e (rode), geen meervoud of verkleinwoord (witten, blauws)
const NL_KLEUR = new Set(['rood', 'wit', 'geel', 'groen', 'blauw', 'zwart', 'oranje', 'paars', 'roze', 'grijs', 'bruin']);
const NL_LANG = /^(.*[^aeiou])?(aa|ee|oo|uu)([^aeiouyj])$/;          // lange klinker + één medeklinker: boom, maag, been
const nlZv = x => x.replace(/s$/, 'z').replace(/f$/, 'v');
// Kwaliteitsronde 27-12 (16, A3): korte Engelse leenwoorden krijgen een meervoud op -s (bots, robots, prompts, bugs).
// Een vaste lijst, zodat gewone Nederlandse woorden (bom/bommen, pot/potten) niet ook op -s goed tellen.
const NL_LEEN_S = new Set('robot chatbot prompt bug account app chip game link website blog vlog laptop hacker tablet gamer influencer like post tweet selfie meme cookie update download upload chat podcast trend hashtag'.split(' '));
function nlMeervouden(w) {
  const r = [];
  if (NL_ONREGELMATIG[w]) return NL_ONREGELMATIG[w];
  if (NL_LEEN_S.has(w)) return [w + 's'];
  // 16 A3: -aar na een onbeklemtoonde lettergreep krijgt -s en -en (verzamelaars, leraren/leraars, jagers-verzamelaars)
  if (/[^aeiou]aar$/.test(w) && !/(jaar|haar|baar)$/.test(w) && (w.match(/[aeiouy]+/g) || []).length >= 3) return [w + 's', w.slice(0, -3) + 'aren'];   // niet bij -jaar, -haar, -baar (keuring 16: schrikkeljaren, isobaren)
  // samenstelling: het laatste deel bepaalt het meervoud (toeslag/toeslagen, werkdag/werkdagen, fietspad/fietspaden).
  // Voorstuk minstens 3 letters en niet op ge-/be- (geslot, beweg, opgeslag zijn werkwoordstammen; keuring K2)
  if (!NL_GEEN_SAMEN.has(w)) for (let i = 3; i <= w.length - 3; i++) { const st = w.slice(i), vs = w.slice(0, i);
    if (NL_ONREGELMATIG[st] && !/(?:ge|be)$/.test(vs)) return NL_ONREGELMATIG[st].map(x => vs + x); }
  if (nlOpOr(w)) return [w + 'en', w + 's'];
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
const zonderHtml = s => String(s==null?'':s).replace(/<[^>]+>/g,'');
// Kwaliteitsronde 27-12 (16, A4): een korte inleiding vooraan telt niet mee ("het is bezetting", "dat is filtreren",
// "ik denk de Unie van Utrecht"). Alleen van de invoer, en niet als een goed antwoord zelf zo begint.
const INLEIDING=/^(?:ik denk(?: dat)?(?: het)?|het is|dat is|dit is|het zijn|dat zijn|dit zijn|dat heet|het heet|dat heten|dat noem je)\s+(?=\S)/i;
function zonderInleiding(x,goed){ const t=String(x==null?'':x).replace(/\s+/g,' ').trim();
  if(!INLEIDING.test(t)||[].concat(goed).some(g=>INLEIDING.test(zonderHtml(g).replace(/\s+/g,' ').trim()))) return null;
  const rest=t.replace(INLEIDING,''); return /\S/.test(rest)?rest:null }
// Kwaliteitsronde 27-12 (16, A3): volksnamen tellen in enkelvoud en meervoud, met of zonder hoofdletter (Germaan = Germanen).
// Alleen voor een vaste lijst volken (16: persoonsnamen blijven streng, dus "Karels" telt niet bij Karel).
// geen ['frank','franken']: de Franken telde dan goed bij Anne Frank (keuring 16, 27-12)
const VOLKEN=[['romein','romeinen'],['germaan','germanen'],['bataaf','bataven'],['batavier','batavieren'],['kelt','kelten'],['fries','friezen'],
  ['saks','saksen'],['viking','vikingen'],['noorman','noormannen'],['griek','grieken'],['egyptenaar','egyptenaren'],
  ['geus','geuzen'],['hugenoot','hugenoten'],['patriot','patriotten'],['prinsgezinde','prinsgezinden'],['kanunnefaat','kanunnefaten'],
  ['hun','hunnen'],['moor','moren'],['spanjaard','spanjaarden'],['indiaan','indianen'],['azteek','azteken'],['mongool','mongolen']];
function volkGelijk(x,goed,ld){ if(ld&&ld.streng) return false;
  const k=t=>soepelTekst(zonderLidwoord(normTekst(t,Object.assign({},ld,{hoofd:false})))).replace(/['’]/g,"'");
  const paar=w=>VOLKEN.find(p=>p.includes(w)); const pa=paar(k(x)); if(!pa) return false;
  return [].concat(goed).some(g=>{ const pb=paar(k(g)); return !!pb&&pb===pa }) }

// checkronde 17-12: een vrije verbetering (~) telt alleen goed als hij echt iets verbetert: hij deelt een inhoudswoord
// met de voorbeeldverbetering, of zet de bewering om (niet, geen, wel, nooit, soms, ander, verander...). "abc" telt dus niet.
// Vrije verbetering (~), keuring 16 ronde 6: nakijken op de goede voorbeelden (juist + alt). Goed als bij één voorbeeld:
// alle inhoudswoorden erin staan (volgorde vrij, tikfout mag bij woorden van 5+ letters), de ontkenningen van het voorbeeld erin
// staan en er geen extra ontkenning bij komt ("niet vanwege de veiligheid" is fout), en er hooguit 2 onbekende woorden bij staan.
const KORT_WOORD=/^(de|het|een|je|ik|we|wij|ze|zij|hij|is|in|op|en|of|te|om|bij|als|dat|die|dan|nu|er|al|zo|met|van|voor|naar|kan|kun|mag|wel|ook|wordt|worden|heeft|hebben|zijn|omdat|want|maar)$/u;
/* Getallen bij een vrije verbetering (melding Economie 26-12; keuring 16 r4: klein en voorspelbaar). Gedeeld door Burgerschap,
   Geschiedenis, N&T, Economie en Digitaal (kopie: project-files platform/verbetering/getalregel.js). Gebruikt getalNl uit core.js als die er is.
   Wat telt als getal: cijfers (1.000 = 1 000 = 1000; 2,5 = 2,50 = 2.50; 9:30 = 9.30; 1/2; 2 euro 50; 18 miljoen; -5, min vijf, 5 graden onder nul;
   eenheid of uitgang erachter valt weg: 5km, 17e, 3x, 50%), Nederlandse getalwoorden (twee, twintig, tweeduizend, eenentwintig),
   rangtelwoorden (eerste, zeventiende, twintigste), half tien, helft/half/halve, kwart, anderhalf, dozijn, tiental, een Romeins
   cijfer na een naam (Willem V), en vage woorden (paar, enkele) die precies zo terug moeten komen.
   Nooit een getal: "een"/"één" als lidwoord, "ten", "in acht", cijfers vast aan letters (CO2, H2O). Vast geval: "een euro" = 1 euro.
   Regel: de nieuwe getallen uit het goede antwoord moeten erin staan, en elk getypt getal staat in het goede antwoord of elders in de
   opgave, maar is nooit het foute getal in het [stuk]. De regel maakt een
   antwoord nooit goed, alleen fout; de gewone woordcontrole beslist de rest. Zonder [stuk] is er geen verbod op getallen uit de foute zin.
   "een of" en "een paar" tellen als vaag: bij een exact getal fout. */
const SAB_GW={nul:0,twee:2,drie:3,vier:4,vijf:5,zes:6,zeven:7,acht:8,negen:9,tien:10,elf:11,twaalf:12,dertien:13,veertien:14,vijftien:15,zestien:16,zeventien:17,achttien:18,negentien:19,twintig:20,dertig:30,veertig:40,vijftig:50,zestig:60,zeventig:70,tachtig:80,negentig:90,honderd:100,duizend:1000};
const SAB_RANG={eerste:1,derde:3,achtste:8};
const SAB_DEEL={half:0.5,halve:0.5,helft:0.5,kwart:0.25,anderhalf:1.5,anderhalve:1.5,dozijn:12,tiental:10};
const SAB_VAAG=new Set(['paar','enkele','tientallen','honderden','duizenden','miljoenen','talloze']);
function sabWoordGetal(w){ if(w==='een'||w==='één'||w==='ten') return null;
  const n=typeof getalNl==='function'?getalNl(w):(w in SAB_GW?SAB_GW[w]:null); return n==null||w===''?null:n }
function sabRang(w){ if(w in SAB_RANG) return SAB_RANG[w]; const m=/^(\p{L}+?)(?:ste|de)$/u.exec(w); return m?sabWoordGetal(m[1]):null }
/* gelijk: ook 18 = 18 miljoen (het kind of het goede antwoord laat "miljoen" weg), maar 1 is nooit 1 miljoen */
function sabZelfde(a,b){ if(a===b) return true; if(typeof a!=='number'||typeof b!=='number') return false; const z=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(1,Math.abs(y));
  return z(a,b)||a!==1&&b!==1&&(z(a,b*1e6)||z(b,a*1e6)||z(a,b*1e9)||z(b,a*1e9)) }
function sabGetallen(t,opgave){ const s0=String(t||'').normalize('NFC'), tal=[], zelfde=sabZelfde;
  let s=' '+s0.toLowerCase().replace(/eén/g,'één')+' ';
  /* Romeins cijfer direct na een naam: Willem V, Lodewijk XIV */
  const ro=s0.split(/[^\p{L}\d]+/u); for(let i=1;i<ro.length;i++) if(/^\p{Lu}\p{Ll}+$/u.test(ro[i-1])&&/^(?=[IVX])X{0,3}(?:IX|IV|V?I{0,3})$/.test(ro[i])){
    let v=0,p=0; for(const c of ro[i].split('').reverse()){ const x={I:1,V:5,X:10}[c]; v+=x<p?-x:x; p=Math.max(p,x) } tal.push(v) }
  const neem=(v,voor,na)=>{ if(/(?:^|[^\d\s])\s*min\s+$/u.test(voor)) v=-v;
    if(/^\s*(?:graden\s+|°c?\s*)?onder (?:nul|het vriespunt)/.test(na)) v=-Math.abs(v); tal.push(v); return ' ' };
  const getal=x=>/^\d{1,3}(?:[. \u00a0]\d{3})+(?:,\d+)?$/.test(x)?+x.replace(/[. \u00a0]/g,'').replace(',','.'):+x.replace(',','.');
  const NUM='\\d{1,3}(?:[. \\u00a0]\\d{3})+(?:,\\d+)?(?!\\d)|\\d+(?:[.,:]\\d+)?';
  s=s.replace(new RegExp('([^\\p{L}\\d])(-?)('+NUM+')(?:\\s*/\\s*(\\d+))?(?:\\s*euro\\s+(\\d{2})(?!\\d))?(?:\\s*(miljoen|miljard))?','gu'),(m,voor,min,a,b,c,mil,off,str)=>{
    let v=/^\d{1,2}:\d{2}$/.test(a)?+a.split(':')[0]+a.split(':')[1]/100:getal(a);
    if(b) v=v/+b; if(c) v=v+c/100; if(mil) v*=mil==='miljoen'?1e6:1e9; if(min) v=-v;
    return voor+neem(v,str.slice(0,off+voor.length),str.slice(off+m.length)) });
  const w=s.split(/[^\p{L}]+/u).filter(Boolean);
  for(let i=0;i<w.length;i++){ const x=w[i], volg=w[i+1]||'', vorig=w[i-1]||'';
    if((x==='een'||x==='één')&&volg==='of'){ tal.push('vaag:een-of'); continue }   /* een of twee: geen exact getal (een paar: via paar) */
    if(x==='een'||x==='één'){ if(volg==='euro'||opgave&&!SAB_DEEL[volg]&&!SAB_VAAG.has(volg)&&volg!=='miljoen'&&volg!=='miljard') tal.push(1); continue }
    if(x==='acht'&&vorig==='in'||x==='nul'&&vorig==='onder') continue;
    if(x==='half'&&sabWoordGetal(volg)!=null){ tal.push(sabWoordGetal(volg)-1+0.3); i++; continue }
    if(x==='miljoen'||x==='miljard'){ const f=x==='miljoen'?1e6:1e9; if(sabWoordGetal(vorig)!=null) tal[tal.length-1]*=f; else tal.push(f); continue }
    if(x in SAB_DEEL){ tal.push(SAB_DEEL[x]); continue }
    if(SAB_VAAG.has(x)){ tal.push('vaag:'+x); continue }
    let v=sabWoordGetal(x); if(v==null) v=sabRang(x); if(v==null) continue;
    if(vorig==='min'&&!/\d/.test(w[i-2]||'')) v=-v; if(/^(?:graden )?onder (?:nul|het vriespunt)/.test(w.slice(i+1,i+4).join(' '))) v=-Math.abs(v);
    tal.push(v) }
  tal.heeft=x=>tal.some(y=>zelfde(x,y)); return tal }
function sabIsGetalWoord(x){ x=String(x).toLowerCase(); return /^\d/.test(x)||sabWoordGetal(x)!=null||sabRang(x)!=null||x in SAB_DEEL||SAB_VAAG.has(x)||x==='miljoen'||x==='miljard' }
function sabGetallenKloppen(getypt,goed,sb){ sb=sb||{};
  const T=sabGetallen(getypt), G=sabGetallen(goed), O=sabGetallen([sb.fw].concat(Array.isArray(sb.stappen)?sb.stappen:[],sb.vraag||'').join(' . '),true);
  const F=sb.stuk&&sb.stuk.fout!=null?sabGetallen(sb.stuk.fout):[];   /* zonder [ ] geen verbod: dan geldt alleen de lijst (keuring 16 r4) */
  const nieuw=G.filter(x=>!O.heeft(x));
  if(nieuw.length?!nieuw.every(x=>T.heeft(x)):G.length&&!G.some(x=>T.heeft(x))) return false;   /* het goede getal moet erin */
  return T.every(x=>G.heeft(x)||(O.heeft(x)&&!F.some(y=>sabZelfde(x,y)))) }   /* geen ander getal, nooit het foute */
function vrijeVerbetering(getypt,sb){ const w=s=>soepelTekst(normTekst(s,{})).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const tw=w(getypt); if(!tw.length) return false; const fw=new Set(w([sb.fw].concat(Array.isArray(sb.stappen)?sb.stappen:[]).join(' '))), ontk=x=>/^(niet|geen|nooit)$/.test(x), neg=a=>a.filter(ontk).length;
  const inhoud=x=>!KORT_WOORD.test(x)&&!ontk(x)&&!sabIsGetalWoord(x), lijkt=(x,y)=>x===y||(y.length>=5&&bijnaGoed(x,y));
  return [sb.juist].concat(sb.alt||[]).some(v=>{ const k=w(v), ki=k.filter(inhoud); if((!ki.length&&!k.some(sabIsGetalWoord))||neg(tw)>neg(k)||!k.filter(ontk).every(n=>tw.includes(n))) return false;
    if(!sabGetallenKloppen(getypt,v,sb)) return false;
    if(!ki.every(y=>tw.some(x=>lijkt(x,y)))) return false;
    // extra woorden: uit de foute zin mag (het kind schrijft de hele zin goed); anders hooguit 2, en alleen echte woorden uit dit vak (geen "abc")
    const extra=tw.filter(x=>inhoud(x)&&!/^\d+$/.test(x)&&!fw.has(x)&&!ki.some(y=>lijkt(x,y)));
    return extra.length<=2&&extra.every(x=>VAKWOORDEN.has(x)) }) }
// alle woorden (4+ letters) uit de vakteksten; build.py vult de lijst bij het bouwen
const VAKWOORDEN=new Set("aaeafaaabaagazgf aaien aanbevelen aanbeveling aanbevelingsalgoritme aanbieden aanbieder aandacht aandachtseconomie aandachtspunten aandoen aaneind aangeboden aangemaakt aangenomen aangepast aangesproken aangeven aanhalingstekens aanklikt aanknop aankomen aanmelden aanpak aanpassen aanraakscherm aanraden aanraken aanroept aansluit aansluiten aanstaat aansteekt aanstelt aansturen aantal aantallen aantikken aantoonbaar aantrekken aanvaller aanvallers aanvoelen aanvullen aanvult aanzet aanzetten aardbei aarde aardig aardige abalk abbr abcd abcde abcdef abcdefghijklmnopqrstuvwxyzaaaaaaæceeeeiiiiðnoooooøuuuuyþ abonnement abort abortcontroller abstractie abstraheren accent accept accepted accepteren acceptnode account accounts accu acht achter achteraan achteren achtergrond achtergronden achterlaat achternaam achterstand achteruit achtste achttien actie actief activeelement activeer actualiteit actuator actueel adaptief addeventlistener adelaar adem adopteert adres adresbalk adressen adverteerder adverteerders advertentie advertenties advies aeiou aeiouy aeiouyj aeou afbeelding afbeeldingen afdrogen afdrukken afgedrukt afgehaakt afgeleid afgelopen afgesloten afgewisseld afhaken afhankelijk afleiding aflezen afloop afpakken afrekenen afronden afspelen afspoelen afspraak afspraken afspreken afstand afstanden afstandsbediening after afterbegin afval afwachten afwassen afweging afzender aiouy albert alfabet algehad algemeen algemene algevraagd algoritme algoritmes align alineas allang alle allebei alleen alleenprint allemaal allerlaatste allerlei alles alsapp alsnog alsof altijd altijdcent alts amerika amir analyse analysecsv anchor ander andere anderen anderevorm anderhalf anderhalve anders andershtml andersom android angst animatie annuleren anoniem anonimiseren anonimiteit anonymous antw antwoord antwoorden antwoordt antwtekst aoede aoedeapparaat aoedebalkels aoedebalkstart aoedebalkstop aoedebalktik aoedebalkzet aoedebalkzin aoedebalkzinklaar aoedelees aoedeontgrendel aoedespeel aoedestop aoedetempo aoedeurl aoedezinnen apart aplijst apparaat apparaatnr apparaatstem apparaten appel appelfoto appels append appendchild appinstalled appje apple application apply apps archief archieven area aren argument arguments aria arnaud array artificial artificiele artikel aside assen assign assistent async atob audio australie auteur auteursrecht auto autocapitalize autocomplete autocorrect autolees autoleesknop autolezen automatisch automatische automatiseren avatar avond avonds await ayoub azijn azteek azteken baan baar baas back background backgroundcolor backup baden badge badges badgesbijwerken bahh bait bakken bakker bakt balans balie balk balken ballen banaan bananenschil band bandbreedte bandje bang banger bank bankgegevens base baseline basis basisschool bataaf bataven batavier batavieren batterij batterijen bcdfgkpstxz bdfgklmnprst bedacht bedenk bedenken bedenkt bediening bedoeld bedoeling bedoelt bedrag bedreigd bedreigen bedrijf bedrijfsnaam bedrijven bedtijd beeindigd beeld beelden beeldkwaliteit beeldpunt beeldpunten beeldrechten beeldscherm beer beetje beetjes beforeend beforeinstallprompt begin beginnen beginscherm begint beginwaarde begon begonnen begrepen begrijp begrijpen begrijpend begrijpt begrip begripanders begripbetekent begripkern begrippen begrippenflits begrippenspel begripvoorbeeld behalve behandeld behandelt behavior beheerder beheers beheersing beheerst beheert beheren beide bekeek bekeken bekend bekende bekendste beker bekijk bekijken bekijkt belang belangenverstrengeling belangrijk belangrijke belangrijker belangrijkst belangrijkste belast belediging beleggen belg bellen bells beloning belooft beloven belt beneden bent beoordeel beoordeeld beoordelen beoordelingen bepaal bepaald bepaalt bepalen beperking beperkingen bereik bereiken bereikt bereken berekenbtw berekend berekenen berekent berg bergen bericht berichten berichtenapp berichtje berichtjes beroemd beroemde bescherm beschermd beschermt beschikbaar beschrijving beslag beslissen beslissing beslist besloten besluit besluiten besparen besparing bespreek bespreken best bestaan bestaat bestand bestanden bestandje bestandsextensie bestandsgrootte bestandsnaam bestandsnamen bestandstypen bestandsvorm beste besteedt bestellen bestestem bestond bestraffen besturen besturingssysteem betaal betaald betaalde betaalt betalen betaler betekenen betekenis betekenisvorm betekent beter betere beterschap betrokken betrouwbaar betrouwbaarder betrouwbaarheid between beurt beurten bevat bevatten beveiligd beveiligde beveiligen beveiliging bevel bevelen bevestiging bevestigingsvooroordeel bevragen bewaar bewaard bewaarde bewaarplek bewaart bewaren beweeg beweegt beweert bewegen beweging bewegingsmelder bewegingsmeter bewering beweringen bewerken bewerkt bewezen bewijs bewijst bewijzen bewolkt bewoners bewust bewuste bezet bezig bezigmetvoorlezen bezoekers bezorgbedrijf bezorgrobot bezorgt bezwaar bgbuur bgpool bgvraag bias bibliotheek bijbehorende bijen bijgewerkt bijna bijnaam bijnagoed bijnavorm bijsnijden bijten bijv bijvoorbeeld bijwerken bijzonder bijzondere bijzonders binair binaire binnen binnenblijven binnendringen binnenhalen binnenkomen binnenste bits blaadjes blaas blad bladen bladeren blaft blank blauw blauwe blazen bleven blij blije blijf blijft blijven blind blob block bloem blog blok blokkeer blokkeert blokken blokkendoos blokkeren bluetooth bochten body boek boeken boekje boete boing boodschap boodschappen boog boogjes booleaanse boolean boom boos boot bord borden border bordercolor bordopgave borduit bordvoet borstel boter boterham botsen botst bottom bouw bouwen bouwplan boven bovenaan bovenin bovenste boze bozer bram brand brandoefening brandweerauto break breder breed breedte breekt brei breien breken breng brengen brengt brief briefje brieven bril britse broden broekzak broer brommertheorie bron bronbestand broncode bronnen bronnenlijst brons bronvermelding brood browser browsers brugklas bruikbaar bruikbare bruin bubbelsorteren bubbles buiten buitengesloten buitenlands buitenlandse buitenshuis buitensluiten bureau bureaublad buren burgerschap burgerschapopniveau button buur buurgevraagd buurjongen buurman buurt buurtfeest buurtkrant bwel byte bytes cache caches cafe calc callout camera canada cancel cancelanimationframe canon captions capture case casten catch ceil cellos cent center centimeter centimeters chantage characters charat charcodeat charset chat chatbot chatje check checkbox checked checken checklist checkniveauomlaag checkvastgelopen checkvraag childlist chip chrome chromebook chtw cijfer cijfers circle cirkel cirkeldiagram cirkels citaat citaatrecht claire clamp class classlist classname claude clearinterval cleartimeout click clickbait clipboard clonenode close closest cloud club code codeblok cola colette color colspan column combinatie combinaties combineer combineert combineren comment commentaar commentaren commercieel commons company compleet complimenten compressie computer computerkaart computerprogramma computers computervirus concat conceptkerndoelen concluderen conclusie conclusies concurrent confirm consolas console const contact contacten contactkaart contactmail contactmailto contains content continue contrast contrasthtml controle controleer controleert controleren controls cookie cookies copyright correlatie createelement createobjectstore createobjecturl createrange createtreewalker creative crios croppen cros crossorigin crypto csstext ctxlds currentcolor currentnode currenttime cursor cyberpesten daalde daalt daan daar daaraan daarachter daarbij daardoor daarin daarmee daarna daarnet daarom daarop daaruit daarvan daarvoor dabbea dacht daders dagboek dagen dagentot dagsleutel dagstart daken dambord dank dark dashboard data datacenter datacenters datalek dataminimalisatie datapakket datapakketje dataset datasets datatabel datavisualisatie date datum datumfilter datumkort dcode debat debuggen debugging decodeuricomponent decomponeren decompositie decoration deden deed deel deelde deelden deelt deelwoord deepfake deepfakes deepfakevideo default defaultplaybackrate definitieve degene dekerkuil delen delete deletecontents deling demo demoacc democratie demofilm demofilmknop demofilmpje demofilmsluit demofilmtoets demomodus demostart demovideo dena denk denken denkfout denkfouten denkt denktaken denkvormen deranged derde derivebits dertien dertig deskundig deskundige detail details deugt deur deurbel deuren devaan devinstap devitem devklas devklassel devlabel devmodus devniv devniveau devreset devstaat devtab devtoets devuit devvergrendel devvormen devzetaan deze dezelfde dialog dicht dichtbij dichtdoen dichten dichter dichterbij dichtst dictee dicteegehad dicteeknop didactieklabels dieetpillen dief diefstal diegene dienst dient diep dier dieren dierenarts dierenpark dierentuin dieven digest diginiveau digit digitaal digitaalopniveau digitale digits dikke dikker ding dingen dino dinsdag diploma diplomas direct directeur direction disabled discr discriminatie discrimineren discussie disinhibitie display ditkan ditkunjenugesprek ditkunjenuhtml dkbody dkkop dkvoet docanalyse doceffect docent docentanalyse docentcode docentdemo docenteffect docentendashboard docentextrahtml docentin docentleerling docentlogin docentlokaal docentstem docentvernieuw dock docstem document documentelement documentnummer docx doei doekje doel doelen doelgroep doelniveau doen doet dokter dokters domb domcontentloaded domein domeinen domeinnaam domgrid domkaart domkey domlayout doms domstatus domsvan domtoren donderdag donker donkerblauw donkerder donkere donut donutgetal donutsvg dood door doordat doorgaan doorgeven doorheen doorkijken doorstroomtoets doorsturen doorstuurt doorverkopen doorvertellen doorvertelt doorwerken doos dorp dorpen dorst dosis dots douche download downloaden downloadt downloadtijd doxing dozijn draad draadloos draadloze draai draaien draait draak dragen draggable draken dreigen dreigt drempel drie drieen dringend drink drinken drinkt driver dromen droog droom droomde droomt druif druk drukken drukste drukt dubbel dubbele dubbelpunt duen duet duidelijk duidelijke duidelijker duidelijkst duif duimpje duimpjes duin duitsland duiven duiz duizend duizenden duration dure duren durf durft durven dutch duur duurde duurmin duurt duwt dwars ebca echokamer echt echte echter echtheid echtplus echtwoorden edac eddy edge edgios eekhoorn eenh eenheden eenheid eenheidvan eens eerder eerdere eerlijk eerlijke eerst eerste effect effectgrootte effectmeting efficient efficienter efficientie efgh egel egels egyptenaar egyptenaren eieren eigen eigenaar eigenlijk eigennaam eigens eight eighteen eighty eind einde eindeloos eindesessie eindetoets eindetoetsgewoon eindigen eindigt eindmeting eindniveau eindproduct eindtoets eindvanzin eisen elders elektronica elektronicaafval elektronisch eleven elevenlabs elif elkaar elkaars elke ellen else embedded emma emmer emoji encode encodeuricomponent encryptie encyclopedie endpoint endswith endversleuteling enen energie energiedrankje enge engels engelse engelsopniveau engineering engs enhanced enige enkel enkele enkelen enorm enquete enter entergedrukt entries epsilon eraan erachter eraf erbij erboven erdoor ergens erger erin ermee erna ernaar ernaast ernstig erom eromheen eronder erop erover eroverheen error ertegen ertussen eruit eruitzien eruitziet ervoor erwt escape eten etensresten ethische etiket etje etjes euro europa europese even evenlang event events evenveel every examen examens exec expertsysteem exportcsv exporteffect exportjson exportleerling exports expres extaalq extended extensie extensies extra eyebrow faalt fabriek facebook factcheck factchecker factor faded false familie familieapp familielid family fase fbdue fbicoon fbitem fbna fbnieuw fbopen feedback feest feit feiten feitencheck feitencontrole fenna fetch fghjk fiets fietsen fietsenhok fietsers fietslamp fietst fifteen fifty figcaption figure figuren figuur figuurlabel fijn fijnste fill film filmbeeld filmbijnieuw filmdag filmen filmgroep filmkaart filmkaarthtml filmkaartvullen filmkader filmknop filmlaag filmlocal filmlocalzet filmna filmnafout filmonder filmondertitel filmopen filmpje filmpjes filmpjesapp filmpjesapps filmprobeer filmref filmrij films filmsladen filmsluit filmtegel filmurl filmvak filmvenster filmvideo filmvoorld filmzin filter filterbubbel filteren finally find findindex finn firefox firstchild firstelementchild fitantw fitbalk fitfb fitkaart fitklaar fitopties fitscherm fitscore fitsom fittijd fittik fitvolgende fitvraag five fixed flatmap flemish fleur flex flink flits flitsleerdoelen floor fluisteren focus focusable focusopscherm fomo font fontsize footer foreach formaat formulier formulieren forty foto fotograaf fotografeert fotoprogramma four fourteen fout foutanalysevraag foute fouten foutenbank foutenlijst foutenlijsthtml foutgetallen fouti foutje foutloos foutmelding foutnr foutonder foutparen foutpool fouts fouttype fouttypering foutuitleghtml frac frank fries friezen frij from fromentries fruit functie functies functiewoord function functionele functions fxios gaan gaat gaatje game gamer gamet gang gast gaten geavanceerde gebed gebeden gebeurd gebeurde gebeuren gebeurt gebeurtenis gebeurtenissen gebleven geblokkeerd gebod geboden geboortedata geboortedatum gebouw gebouwd gebouwen gebrek gebreken gebruik gebruiken gebruiker gebruikers gebruikt gebruikte gecontroleerd gedaald gedaan gedachten gedeeld gedicht gedraaid gedrag geduld geef geeft geel geen geendriemc geeninstap geenprint geentweeling gegaan gegeven gegevenafstand gegevendiep gegevenjuist gegevenkaal gegevenkeuze gegevenklein gegevenlengte gegevenlijkt gegevenoplijst gegevenopschonen gegevenplek gegevens gegevenschoon gegeventekst gegevenveilig gegroepeerd gehaald gehackt gehad geheel geheim geheime geheimen geheimhouden geheims geheugen geheugenkaart geholpen gekeurd gekleurde geklikt geknipt gekocht gekomen gekopieerd gekoppeld gekozen gekregen gekwetst geladen geld gelden geldig geldt gele geleden geleerd gelekt gelekte geletterdheid gelezen gelijk gelijke geloof gelooft gelopen geloven geluid geluidsknop geluidsmeter geluisterd geluk gemaakt gemaakte gemeen gemeens gemeente gemeld gemene gemener gemengd gemengde gemeten gemiddeld gemiddelde gemiste genai geneest generatieve genoeg genoemd genomen genummerd geoefend geopend geparkeerd gepest gepland gepleegd geprint geprobeerd geraden gericht gerichte germaan germanen gerucht gerust geruststellen geschiedenis geschiedenisopniveau geschopt geschreven geslaagd geslacht geslagen gesloten gesorteerd gesorteerde gespeeld gesponsord gesprek gesprekgehad gesprekhtml gespreknoteer gesprekthema gesprekvraag gesprekzc gestart gestegen gestolen gestopt gestuurd getal getalen getalgelijk getalld getallen getalnl getalschrijf getaluitwoord getattribute getboundingclientrect getclientrects getcomputedstyle getdate getday getekend getekende geteld getelementbyid getest geteste getfullyear getinte getitem getmonth getoond getraind getroffen gettime gettimezoneoffset getutcdate getutcday getutcfullyear getvoices getypt geur geus geuzen gevaar gevaarlijk gevaarlijker geval gevallen geven gevoel gevoelens gevolgen gevonden gevraagd gewandeld geweigerde geweldig gewenste gewerkt geweten gewicht gewist gewogen gewone gewonnen gewoon geworden gezegd gezellig gezet gezicht gezichten gezichtje gezichtsherkenning gezien gezin gezinbeginschermuitleg gezinblok gezineerstbeginscherm gezingesloten gezinisontkoppeld gezinkoekjeweg gezinkoppel gezinontkoppeld gezinopstart gezinstand gezinstart gezintoegang gezinurl gezond gezonde gezondheid giet gieten gigabyte gigabytes gijzelsoftware gijzelt ging gingen gisteren githack glas glazen glimlach globalthis goden goed goede goedkoop goedkope goedop goedtxt goeduitleg goeduitleghtml gofilm gokken gokknop gokte good google gooi gooien gooit gotdash goud graag graden grafiek grafieken grafische gram grammatica grandma grandpa grap grapje grapjes grappig grappige grappigere gras gratis grens grenzen gretige grid griek grieken grijs groefsema groei groeikaart groeimeter groeit groeitekst groeiteksttop groeitoets groeitoetskop groeiweek groen groene groep groepen groepje groepjes groepsapp groepschat groepsfoto groet groetjes grond grondstoffen groot grootst grootste grootte grote groter grotere group gscode gslees gsmaster gsmastercheck gsmastercode gsmasterin gsmasternorm gsmastersleutel gsmasteruit gsnarekenen gsopslag gssleutelklopt gymles gzcode gzios gzstart gzuitleg haai haaien haakje haakjes haal haalsjablonen haalt haar haas haast haastig haat haatberichten hack hacken hacker hackt hadden haken halen half hallucinatie halve halveert halveren hamer hand handen handig handigst hanna hapert hard harde harder hardere hardnekkige hardnekkigste hardop hardware hart hartslag hartslagmeter hasattribute hash hashes hashtag haten havo hbol hcode hdag head header headers hebben hebt heden heeft heeftaccount heeftantwoord heeftinvulstap heeftopen heeftwoord heel heen heerlijke heet heid height held heldknoppen hele helemaal helft help helpdesk helpen helpt hergebruik herh herhaal herhaald herhaalinfo herhaalmoment herhaalmomenten herhaalnu herhaalplanning herhaalstap herhaalt herhaalvelden herhalen herhaler herhaling herhalingen herk herkansing herken herkenbaar herkenbare herkennen herkent herkomst herschrijf herst herstarten herstel herstelaccount herstelcode hersteld heten hetzelfde hidden hier hieraan hierbij hiermee hierna hieronder hierop hiervan hinfo hint hintmogelijk hinttekst hist history hladder hobbysite hoed hoef hoefde hoeft hoek hoeken hoelang hoes hoesje hoeveel hoewel hoger hogere home hond honden honderd honderden honger hongerig honing hoofd hoofdletter hoofdletters hoog hoogst hoogste hoogstens hoogte hooguit hoop hoopte hoor hoort hopen horen horloge hostname houd houden houdt hour hout houten hoven href hsoort hstrip hteller html http https hugenoot hugenoten huid huidig huidige huilende huilt huis huisadres huisdier huisdieren huiswerk hulp hulpjes hulpmiddel hulpmiddelen hulpstandtoepassen hundred hunnen hyperlink hysterical ibaaaaabaaeaqb icoon idee ideeen identiteit idle ieder iedere iedereen iemand iemands iets ijsjes ijsverkoop ijswinkel ijzer ilias illegale implementatie implementaties implementeer implementeren important importkey imul inbrekers includes inclusief indeling index indexeddb indexof indiaan indianen indicatie indienen indienenrest ineens infinity influencer influencers info informatica informatie informeert ingebouwd ingebouwde ingedrukt ingekort ingepakte ingesteld ingevoerd inhoud inkleuren inkomsten inleiding inleveren inleverpunt inline inlog inlogcode inloggen inlogt inneemt innerhtml inpakken inpakt input inputmode inputtype inschrijfcode inscope insertadjacenthtml insertbefore insertnode inset inst instagram installatie installeer installeernu installeren installlink instap instapantwoord instapblok instapintro instapintrojong instapjong instapklaar instaplaagste instapmin instapniv instapniveau instapniveaujong instapnivkaart instapnivnaam instapplafond instapprofiel instappunt instaptoets instapuitslagjong instapvorm instapvraag instelling instellingen instkaart instoreapp instructie instructiegroepjes instructiegroepjeshtml instructietafel inststappen intelligence intelligentie internet internetadres internetbedrijven internetbrowser internetkabels internetverbinding intervalladder intro introband introbegrippen introgehad introkaart introklaar introniv intronodig intropool introscherm introsleutel introstop introthema introvoorlezen introwoorden intypen intypt invloed invoer invoerstap invoervak invullen invuloefening invulsom invulvak inzage inzageverzoek inzameling inzamelpunt inzien inzin ipad iphone ipod iris isarray isbegrip isbos isduin isfinite isinteger islam isnaam istest itamines item itemanalyse itemevent itemextra itemhtml items itemsleutel itemvoor iteratie iterations jaar jaartal jager jaguar japan jaren jarig jarige javascript jayden jesse jester jezelf join jong jongeren jongvoorbeeld jongvorm jouw jouwe json judo juist juiste juli julia jullie juni jury justify kaal kaars kaarsjes kaart kaarten kaartje kaartjes kaartkop kaas kabel kabels kalf kalveren kamer kamers kammen kand kano kans kansen kansgoed kant kanten kantine kanunnefaat kanunnefaten kapot kapotte kapper kapster karton kassa kassaprogramma kast kastje katten kattenfoto kattenliedje kcheck kdcel kdcodes kdsec kdtabel keek keepalive keer keerwoord kelt kelten kenmerk kenmerken kennen kennis kent keren kerkuil kern kerndoel kerndoelaanbod kerndoelen kerndoelenkaart kerngoed kernwoord ketel keus keuze keuzelabels keuzes keuzestatus keydown keys kies kiesfouttype kiesklas kiesoptie kiessab kiest kiesv kiezen kijk kijken kijker kijkers kijkgedrag kijkgeschiedenis kijkje kijkminuten kijkt kijktijd kijkwijzer kilo kilobyte kilogram kilometer kind kindcentrum kinderen kiwi kklas klaar klaargezet klaarliggen klaarstaat klaartekst klaarurl klaarvoortoets klaarzet klaarzetten klagen klant klanten klantenservice klap klappen klapt klas klasgekoppeld klasgenoot klasgenoten klasgrenzen klasinst klasinstelling klasinstzet klaskiezen klasnaam klasselect klassen klassenoverzicht klassikaal klasu klasvanapp klein kleine kleiner kleinst kleinste klep kleren kleur kleuren kleurenblind kleuters klik klikaas klikken kliks kliksignaal klikt klikte klimt klinken klinkt klok klokje klokzien kloof kloon kloppen klopt klopte kluis klus knap knikkers knip knippen knipperende knippert knipt knoop knop knopjes knoppen knuffel knuffels koeien koekjes koeriers koken kolom kolommen komen komt konijn kook kookt koop koopt koos kopen koper kopie kopieen kopieer kopieert kopieren kopjes kopkop koppel koppelcode koppelen koppelgrid koppeling koppelkoppen koppellink koppelt koppeluitleg koptelefoon koptelefoons koptitels kopuitvraag kopzinnen kort korte korter kortere korting kortlijst kortst kortste kost kostbaar kosten koud kozen kppool krabt kracht krant kras kreeg kriebel krijg krijgen krijgt kring kringrotaties kritisch krokodil kruising kruisingen krullen kunnen kunst kunstenaars kunstmatige kunt kussen kussens kvraag kwaad kwadraat kwaliteit kwaliteitscontrole kwam kwamen kwart kwartje kwast kwets kwetsen kwetst kwijt laad laadt laag laagste laarzen laat laatst laatste laatstetik laatstverstuurd label labels lach lachebekje lachen lachend lachende lacht ladder laden lader laders lagen lager lagere lammeren lamp lampen lampje land landen lang lange langer langere langs langsloopt langst langste langzaam langzamer laptop laptops last lastig lastige lastiger laten latency latentie later laura lawaai lazy ldfout ldid ldsvan learning leden ledenlijst ledlamp ledlampje leeft leeftijd leeg leegdrinken leegmaken leegmelding leegstap leen leent leer leerde leerdoel leerdoelen leerkracht leerlijn leerling leerlingen leerlingsterk leeropdracht leert lees leesbaar leeslangzaam leeslijst leesniveau leesregel leesstrategieen leest leesteken leestekst leestempo leesvragen leeuw left lege legenda leggen legt leiding leidt lekken lekker lekkerder lelijk lena lengte lengtes length lens lepel leraar leren lesnaoefenhtml lessen letten letter letterhint letters lettertype leuk leukst leukste level levelkaart levels leven levens lever leveren levert lezen lezer lezers licentie licenties lichaam licht lichte lichter lichtgele lichtgrijs lichtgrijze lichtmeter lied liedje liedjes lief liefde liegen liegt liep lieve lievelingsdier lievelingsfruit lievelingskleur lievelingssport lievelingstrui liever liggen ligt lijf lijken lijkt lijn lijndiagram lijngrafiek lijst lijsten like liken likes lina line lineair linecap linejoin liniaal link linkedin linker linkerhand links lisa list liter live lmnr lnrm lnrw loading local localecompare localstorage locatie location loggen logische logo logt lokaal lokaalquiz lokale lokken long loodgieter loont loop loopt lopen losgekoppeld losgekoppelde losinzin losse lossen lost loterijnummer lotte lucht luidspreker luister luisterbalk luisteren luistert lukt lukte luuk maaier maait maak maakitem maakitemkern maakitemletter maakitemorigineel maaknietmc maakt maakte maakten maaktoetsitems maaktoetsvolgenswijzer maan maand maandag maanden maar maarten maat machine machinelearning machines macht macintosh maglink magnetron mail mailadres mailen mails mailt mailto main maken maker makers makkelijk makkelijke makkelijker makkelijkere makkelijkst makkelijkste malware mama manier manieren manifest mannen mappen margin mark master masterbezig masterin match matchall matches matchmedia maten math maximaal maximum maxlength maxtouchpoints mdicht medaille medailles media mediaan mediawijsheid medische meebeslissen meedoen meegeeft meel meelachen meelezen meer meerdere meerkeuze mees meest meestal meeste meesten meester meet meetellen meetelt meetkunde meetlint meevoelen megabit megabyte megabytes meld meldanoniem melddicht melden meldgegeven melding meldingen meldknop meldlijst meldlijstuittekst meldopen meldreden meldstammen meldstuur meldt meldtekst meldvak meldvraagtekst meldvraagvoor meldwoorden melk melkfabriek meme mengen mening meningen menlo mens mensen menu menukaart merge mergestaat merk merken merkt message meta metaal metadata meteen meten meter meters methint method methode meting metingbezig metingeerst metingeffect metingen metingklaar metingstaat metpunt metrokaart metstaat microfoon middelbare middelgroot middelste midden middle mier migreer mijn mijnbouw mila milan milieu milieuschade milieustraten miljard miljoen miljoenen milliliter millimeter million mime mindagen minder mini minirij minister minst minste minstens minteken minute minuten minuut misbruiken misbruikt misc misconceptie misconcepties misdaad misdoet misgaan misgaat misgegaan misging mishandeld misleid misleiden misleidend misleidende misleidt mislukt mislukte misschien missen mist mistag miste mistip mkop mobiele mobile mocht modal mode model modelhtml modellen modelpaneel modelsteun moderns module modulo modus moeder moeilijk moeilijke moeilijker moeilijkheid moeite moest moet moeten mogelijk mogelijke mogelijkheden mogen mohammed moment momenten mond mongolen mongool monospace month mooi mooie mooier mooiere moois mooist mooiste moor moren morgen motor mpeg muis muismat munt munten muren mutationobserver muur muziek naaktfoto naam naamletter naar naardoel naarspiegel naartoe naast nacht nachts nadeel nadelen nadelig nadenken nadenkt nagaan nagemaakt nagoed nakijk nakijken nalopen name namen nameting nare narender narenderjong narendertoets nareview natte natural natuur natuurentechniekopniveau natuurfilmpjes nauwelijks navigatie navigator navraag nazoeken nbsp nearest nederland nederlands neem neemt neer neerleggen negatief negeer negen negende negentien negentig nemen nepbericht nepberichten nepfoto nepinformatie nepnaam nepsite nepvideo nergens netjes nette nettiquette netwerk netwerken netwerkfout netwerkkabel neuraal neural neus neutraal neutrale news nextnode nfkc niemand niet nietbewaard nietld nietlezen nietmcitem nietmcvormen niets nietvoorlezen nieuw nieuwaccount nieuwe nieuwer nieuwere nieuweseed nieuwestaat nieuwnietmc nieuwrecord nieuws nieuwsbrief nieuwsgierig nieuwsgierigheid nieuwssites nieuwste nieuwtje nine nineteen ninety nivb nivbadge nivbegrens nivdicht niveau niveaukop niveaus niveautoets nivkeuze nivmax nivmin nivnaam nivs nivtekst nlevorm nlgrondwoorden nlmeervouden nlonbeklemtoond nlopor nlverkleinwoorden nlvormen nlzelfdewoord nlzv noch nodefilter nodes nodevalue nodig noem noemde noemen noemt noemtaantal nogonderdelen none noodrem nooit noopener noor noorman noormannen nora noreferrer norm normaal normalize normtekst notificatie notificaties nudging null nullen number numeric nummer nummers nutteloos nuttig object objectstore observe oceaan octrooi odom oefen oefenactief oefendag oefendagen oefenen oefening oefenmomenten oefenprogramma oefent oefentel oefentijd oefentoets oefentoetsen oefentoetsscherm oefenvoortgang oefenvormen offline offsetheight offsetparent offsetwidth ogen olifant omcirkelen omdat omdraaien omgaan omgaat omgedraaid omgekeerd omgekeerde omgeving omgewisseld omgezet omhoog omlaag omlaagmelding omlaagnu omvat omweg omwisselen omzetten onafhankelijk onafhankelijke onbekend onbekende onbelangrijk onbeleefd onblocked onblur once onchange onclick oncomplete onder onderaan onderbouw onderdeel onderdelen onderhoud onderhoudbij onderhouddue onderin onderschat onderscheiden onderste ondertiteling ondertitels onderweg onderwerp onderwerpen onderwijs onderzoek onderzoeken onderzoeksvraag onderzoekt onduidelijk oneerlijk onend onended onerror oneven onfocus ongelezen ongeluk ongelukken ongesorteerde ongeveer oniv onjuiste onkeydown onleesbaar online onlineplatforms onnodig onnodige onregelmatig onrust onrustig onscherp onsuccess ontbrak ontbreekt ontbreken ontdek ontdekken ontgrendel ontgrendeld onthoud onthoudbegin onthouden onthoudt ontk ontken ontkoppeld ontkoppelen ontmaskerd ontouchstart ontsmet ontstaan ontstaat ontvanger ontwerp ontwerpen ontwerper ontwerpstap ontwerpt ontwikkelaar ontwikkelaarscode ontwikkelaarsmodus ontwikkelaarsprofiel onupgradeneeded onveilig onwaar onwaarschijnlijk onware onzeker onzichtbaar onzin ooit ookgoed oordeel oordelen oorlog oorlogen oorsprong oortjes oorzaak opacity opbergen opbouw opdr opdracht opdrachtbijwerken opdrachtdocenthtml opdrachten opdrachtform opdrachtkaart opdrachtleerdoelen opdrachtnu opdrachtopslaan opdrachtsleutel opdrachttekst opdrachtvoortgang opdrinken opeens open openbaar openbare openen opengaat openschroeven opensource openstaan opent openzet operatie operaties opeten opfris opgave opgaven opgaveoverslaan opgavesjabloon opgehaald opgelost opgelostop opgeslagen opgeteld opgezegd ophalen opios opladen oplader oplet opletten oplichter oplichters oplichting oplossen oplossing oplossingen opmaak opmaken opmenu opmerkingen opnalle opnam opndossiervak opnemen opnieuw opniveau opniveauapp opnk opnknop opnlinkwacht opnlinkweg opnmenuhtml opnmenuvul opnminuten opnnakoppelen opnschermnu opnslim opnslimbalk opnslimbewaar opnslimdeel opnsliminbeeld opnslimnaronde opnslimtot opnslimverder opnslimvolgend opnslimvoorbij opnstarturl opnstatusbalk opntest opntestdicht opntestkop opntestkoppel opntestlees opntestsleutel opnteststap opntestterug opntestuitslag opnweerinbeeld opnzowerkthet oppervlakte oproep opruimen opruimer opschrijft opschrijven opslaan opslaat opslag opslagruimte opsporen optellen optgroup optie opties option opts opvallends opvalt opweg opzet opzoeken oranje orde ordenen organ organisaties organiseert origin origineel originele otdelen otfoutplekken otin otkaal otletter otmarkeer otmelding otot otvak otvakin otvakjes otvast otzacht oude ouder ouderaccount ouderdata ouderkopieer ouderlijst ouderportaal ouders oudertekst oudste oudstenietverstuurd outbox outcome outerhtml outline outlineoffset output ovaal oven over overal overblijft overbodig overdag overdreven overfitten overfitting overgeslagen overhalen overheid overheidsgegevens overhoort overig overige overkomen overkomt overleg overmaken overnemen overslaan overslaat overstappen overstroming overtik overtiktoon overtuigen overtuigend overtuigt overtypen overzetten overzicht paar paarden paars padding paden padstart padterug pagehide pageshow pagina paginakop pakjes pakken pakkende pakket pakketje pakketjes pakt pannenkoeken papa papier papierbak papieren param parameter parameters paraplu paren parenhtml parentelement parentnode park parkeren parlement parse parsegetal parseint partijen partikels passen passend passive password past pasta path pathname patient patienten patriot patriotten patronen patroon pattern pause pauze pbkdf pctcel peer pellen penningmeester percentage percentages perdom perdomein peren perfect perfecte perid perld perll perniv perref persbericht personage persoon persoonlijk persoonlijke persoonsgegeven persoonsgegevens pest pesten pester pgdnappzbdlukhtjpkhk pgoed phishing phishingbericht phishingmail pick pictographic pijl pijlen pijltje pijn pikt pilot piloteind pilotmeting pilotmetingnodig pilots pilotwelkom ping pinguin pinguinknuffels pinguins pinpas pipe pitch pizza pjes plaatje plaatjes plaats plaatsen plaatsing plaatst plaatste place placeholder plagen plain plak plakken plakt plan planeet plank plannen planning planningkaart plansync plant planten plantje plastic plat play playbackrate playsinline plein plek plekken plezier plichten plus podcast poes poetsen poetst poging pogingen pointer pointerdown pointerevents points polite politie pols polsbandjes polygon pool poppen popstate populair portaal portretrecht positief positieve position post postbode postcode postduif posten poster poten potlood praat praatje praten pratende precies precieze preciezer preload premium prentenboek prepend presentatie presenteren preservespitch pressed prettig preventdefault preventscroll prijs prijzen prima primaire prinsgezinde prinsgezinden print printen printer privacy privacywet prive priveaccount priveberichten probeer probeert proberen probleem problemen procent procenten procentpunt procentuele processor product producten productie proef proefgroep proefitem proefjes proefversie proeven prof profiel profile prog programma programmeerfout programmeert programmeertalen programmeren programmeur programmeurs progressbar progs progtekst project projectinstellingen promise prompt protocol protocollen prototype prototypes prullenbak pseudocode publiceren publiek publieke punt punten puntje puntjes push pushstate puzzel python pythons qbody qknoppen qkop queryselector queryselectorall quiz quizhtml quot quotes qwertyuiopasdf raad raadt raak raakt raam raar raars race racespel raden radio radius raken ramen ramp rand randapparaat randen randgevallen random rang ransomware rapport rapportage rapportcijfers rapporteren rate ravi reactie reacties reactietijd readwrite readystate reageer reageert reageren recensie recent recentpool recept recht rechte rechten rechter rechterkol rechthoek rechtop rechts rechtsboven reclame reclamecookies recniv record rect recycling reden redenen redt reduce reed reeks referrer refniv regel regelen regelkaart regelkaartknop regelmatig regels regelt regen regenen regenmeter regent regering regexp regio reis reist reizen reject reken rekenblad rekende rekenen rekenenopniveau rekening rekenkracht rekenmachine rekenpunten rekenregels rekensom rekent rekenwerk rekenwonder relative reload remove removeattribute removeeventlistener removeitem render rendert rendertgoed rennen rent repareer repareren replace replacestate replacewith representatief reputatie requestanimationframe reserve reservekopie resolve respect respectvol response rest restaurant resterende result resultaat resultaten return reverse rgba richt richten richting right rijbewijs rijd rijden rijdt rijen rijk rijn rijtje ring ringen ringensvg ringgetal risico riskant rits ritten rivier rkgebruikt rmknop robot robotfouten robotloop robotopgave robotprog robots rocko rode roep roepen roept roer role rollen rolstoel romein romeinen rommelige rommelmarkt romp rond rondaf ronde rondes rondetweeling rondgaan rondje rondkijken rondlopen rondt rood roos roostempo rooster roostersvg root rotate round route routebeschrijving routeplanner router routers routes rows roze ruben ruik ruiken ruikt ruim ruimte ruit rund runderen rust rusten rustig rustige rustiger rustigste ruzie saai saballeenniet sabeigen sabgekozen sabgetallen sabgetallenkloppen sabgoed sabisgetalwoord sabkeuze sabkies sabkiesdrie sabkozengoed sabmetstuk saboteur saboteurs sabrang sabruim sabstap sabstapgoed sabstappen sabverb sabwoorden sabwoordgetal sabzelfde sabzingoed safari safe saks saksen salt samen samengevat samenleven samenleving samenloop samenvatting samenvoegen samenwerking samesite sandy sanne sans sara satelliet satellieten scan schaadt schaam schaar schade schadelijk schadelijke schaden schat scheef scheiden schelden schelp schelpen schema schep schepen scherm schermafbeelding schermafbeeldingen schermafdruk schermen schermfocus schermlezer schermtijd scherp scherper schets scheve schijf schijnen schijnt schil schilderde schildpad schildpadden schillen schip schoen schoenen schokkende scholen scholenkop schone schoner school schoolaccount schoolaccounthtml schoolboek schoolcomputer schooleigennaam schoolfeest schoolfoto schoolgebouw schoolinlog schoolinloggen schoolkaarthtml schooloordeel schoolplein schoolreisje schoolsoort schoolthema schooltypen schoolurl schoolwerk schoon schoonmaken schoot schrap schreef schreven schrift schrijf schrijfregels schrijft schrijven schrijver schrikken schrikt schud schudden schudtik schuif schuifdeur schuift schuin schuld scode scoort scooterrijbewijs scope score scores screen screenshot script scripteigenschappen scroll scrollintoview scrollto search seconde seconden secretaris sectie section sectussen secure seed segment seksueel select selected selectie selectionstart selfie sensor sensoren sentences serieus serif server serverfout servermelding servermeldinghtml servermodus servers serverurl serverversie sessionstorage setattribute setdate setend sethours setinterval setitem setselectionrange setstart settimeout setutcdate seven seventeen seventy sexting shadow sheet shelley shift shirt short shot show shuffle sign signaal signaalsamenvatting signal signalen signalenhtml signalenvan simkaart sinds sindstussen site sites situaties sixteen sixty size sizing sjaal sjablonen sjabloon sjabloonfilter sjabloonhtml sjabloonstatus sjgeblokkeerd sjkey sjmin skip slaan slaap slaapt slaaptekort slaat slag slagen slapen slaperig slecht slechte slechter slechts slechtziend sleept slepen sleutel sleutelsvan slice slide slim slimdeel slimklaar slimme slimmer slimrest slims slimst slimste slimtot slimvak slimverder sloot slot sloten slots sluit sluiten smaak smal small smalle smartphone smeden smeert smeren smid smiley smooth snaam snap snappen snapt sneeuw sneeuwpop sneeuwt snel snelheid snelkoppeling snelle sneller snellere snelst snelste snelweg snoep snoepfabriek snoepjes snoer sociaal sociaalknoppen sociaalkop social sociale soep soepel soepeltekst soepkat soevereiniteit software sokken solid sollicitaties somber sombere some sommen sommige soms soort soorten sophie sorry sort sorteer sorteert sorteren source spaart space spacing spam spamfilter span spanjaard spanjaarden spanje spannend spannende speak speaker speaking specht speechsynthesis speechsynthesisutterance speel speelfilm speelstukken speelt spel spelbedrijf spelcomputer spelen speler spelers spelfout spelfouten spell spellcheck spellen spelletje spelletjes spelling spellingcontrole spelsite spiegel spiegelgoed spiegelknop spiegellater spiegelvan spiegelvraag spijt spin spinnen spionagesoftware splice split splits splitsen splitst spoelen spoor sporen sport sportclub sporten spraakassistent spreek spreekbeurt spreekdictee spreeuw spreiding spreken spring springen springt sprong sprongen spruitjes spugen spullen srclang srgb sstart staafdiagram staafgrafiek staafjesgrafiek staafsvg staan staat stad staf stagiair stam stammag stammen stamp stampen stand standalone standpunt stap stapel stapgoed stapje stapjes stappen stappenplan stappenteller staps stapwoord start startblok starten startfit startinstap startk startkop startmeting startniveau startoefen startoefengesprek startoefentoets startopdracht startpagina startpilotmeting startscherm startswith startte starttoets stat state statstrook status staven steden steeds steekproef steekt steen steken stekker stel stelen stellen stelt stem stemassistent stemgezocht steminstelling stemmenklaar stemroos stemscore stemsleutel stemt step ster sterk sterke sterker sterkst sterkste sterren sterrenkunde steun steunen steunt steunvanserver stevig stick sticks stiekem stijgt stil stilzitten stippen stoel stoelen stoep stof stoffen stofzuigen stofzuigt stom stond stop stoppen stoppropagation stopsessie stopt stopvoorlezen stopwatch store storm storyboard straat straatlamp straf strafbaar strafbare straks strand streep streepje streepjes streng strenge strenger string stringify stripverhaal stroke stroom stroomdiagram stroomkabel stroomschema stuk stukgaat stukje stukjes stukken stukmaken stuks sturen stuur stuurde stuurprogramma stuurt style subb subdomeinen subject submap subs subtle subtree subvan succes succesitem suggestie summary supabase superstar switch sync syncfout syncgepland synclabel syncmislukt syncnasamen syncnietvoor syncpoging syncstatus synctijd synctimer synoniemen syntaxfout syntaxisfout systeem system systemen taak taal taalenrekenenopniveau taalfout taalin taalladder taalmodel taalregels taart taarten tabblad tabel tabellen tabelwrap tabindex table tablet tachtig tafel tafelkaart taken talloze talstelsel tandarts tanden tandenborstel tandenpoetsen tandpasta tante target tbafl tbody tbpool tbuit tech techbedrijven techniek technisch technische technologie tegel tegelijk tegels tegen tegenargument tegenkomt tegenover tegenvallen teherhalen teken tekenaar tekenapp tekenen tekening tekeningen tekenkoppel tekenprogramma tekens tekent tekort tekst tekstblok teksten tekstgelijk tekstje tekstschrijver telang telde telefoon telefoonboek telefoonnummer telefoons tellen teller telling telmee telt temperatuur temperatuurmeter tempo tempoknop tennis tenzij terecht term terug terugblik terugblikhtml teruggeeft teruggegaan terughalen terugkomen terugkomt teruglezen terugsturen terugvinden terwijl test testdeel testen testers testmodus testversie text textarea textcontent textencoder thead thee thema themakaart themakern themaleerdoelen themas then thermometer thermostaat thijs thirteen thirty this thlds thnivstand thousand thread three thref throw thstart thuis thuisblijft thuisblijven thuistip tien tiende tiental tientallen tijd tijdelijk tijden tijdens tijdje tijdlijn tijdlijnen tijdopdag tijdperapparaat tijdstip tijdvak tijdvakken tikfout tikfoutgoed tikfoutmag tikiszin tikken tikkeuzeiszin tikkop tiklossewoorden tikt tiktok tikvolg tikvormen tikvraagmetaantal tikwoord tikzijnzinnen tikzin timer tips titel titels title tjes tlbalk tldomein tlkenmerk tlkop tllegenda tlnaam tlnr tlpct tlrij tlrijen tlvensters toch todo todoitem todokaart toegang toegankelijk toegankelijkheid toen toepassingen toespraak toestaan toestel toestemming toets toetsdomeinen toetsdomeinuitslag toetsen toetsenbord toetsenborden toetsherkdoms toetsintro toetsklok toetsklokstart toetskloktik toetskloktimer toetslds toetsnietmc toetsomstandigheden toetsopen toetsopslot toetsverlengen toetsvrij toeval toevoegen toezichthouder tofixed toggle token tolocaledatestring tolocaletimestring tolowercase tomaat tonen toon toonfeedback toonfeedbackfilm toonhint toonitem toonitemintro toonregelkaart toonreview toonsync toont toontoetsuitslag toonwoord topfouten topmisc topmiscvandaag topnav topo topoopniveau tostring totaal totaaloverzicht touch touchend touchscreen touchstart touppercase tpanasync traag traan track tracking trage tragere trainen training trainingsdata trainingsgegevens transaction transform translate transparent trap trappen trede treft trefwoord trefwoorden trein trek trekken trekt trend trillen trillende trilling trilt trim trinoids trol troll troosten trots truc trucjes true trui truien tsnm tuin tunnel turf turft turnen turven tussen tussendoor tvkop twaalf twee tweede tweefactorauthenticatie tweefactorverificatie tweekeermc tweelingsleutels tweestapsinlog tweestapsverificatie tweet twelve twenty twijfel twijfelen twijfelt twijfeluitleg twijfelvoorlees twintig typbaar typdiploma type typefout typen typenopniveau typeof types typsnelheid typt uilen uint uitbarst uitbarsting uitdelen uitdoen uitdrukking uitgaan uitgaat uitgelachen uitgeleend uitgeleende uitgevoerd uitgewerkt uitgezet uitgezonderd uitkomst uitkomsten uitlachen uitlachte uitlaten uitleg uitlegblok uitlegfilmpje uitlegfilmpjes uitleggen uitlegopgave uitlekken uitlink uitloggen uitpakken uitpool uitprinten uitroeptekens uitrusten uitschelden uitschieter uitschrijven uitslag uitslagscherm uitsluiten uitstaat uitstellen uitvallen uitvalt uitvinden uitvinding uitvoer uitvoerapparaat uitvoeren uitvoert uitwerking uitwerkinghtml uitwisselen uitzet uitzette uitzetten uitzien uitziet uitzondering uklgrigaaabxqvzfzm undefined underline unie uniek uniekitem uniekitemkern uniekofniets unshift update updaten updates upload uploaden uploadt uppercase urls urlsearchparams useragent userchoice uzelf vaag vaak vaakst vaardig vaart vaccinaties vader vakantie vakantiefoto vaker vakgebied vakgenoot vakje vakjes vakken vakwoorden valgoed vallen vals valt value valuemax valuemin valuenow values vanaf vanavond vandaag vandaagis vandaan vangen vangnet vangt vanuit vanzelf variabele variabelen varken varkens vast vaste vastgelopen vastklikken vastloopt vastlopen vastpakken vaststaat vastzetten vaten vechten veeg veegt veel veertien veertig veilig veilige veiliger veiligheid veiligst veiligste veld velden velen venster verander veranderd veranderde veranderen verandering verandert verantwoord verantwoordelijk verantwoordelijkheid verb verband verbanden verberg verbergen verbergt verbeter verbeterd verbeteren verbetering verbeteringen verbetert verbiedt verbinden verbinding verbindingen verbindt verbod verboden verbonden verborgen verbruik verdacht verdeeld verdelen verdeling verder verdiend verdienen verdienmodel verdient verdriet verdrietig verdrietiger verdrinken verdrinking verdubbel verdubbelingen verdwenen verdwijnen verdwijnt vereniging verf verft vergat vergeet vergeleken vergelijk vergelijken vergelijking vergelijkingsgroep vergelijkt vergeten vergissen vergrendelen vergrendeling vergroot verhaal verhouding verhoudingen verhuisd verhuizen verificatie verjaardag verjaardagskaarten verkeer verkeerd verkeerde verkeerds verkeeropniveau verkeersexamen verklaart verklaring verkleinen verkocht verkoop verkopen verkoper verlaat verlagen verlaten verlengd verliesangst verliest verliezen verloren vermelden vermeldt vermenigvuldig vermenigvuldigen vernieuw vernieuwen veroorzaakt verordening verouderd verplaats verplaatsen verplaatst verraadt verraden vers verschijnen verschijnt verschil verschillen verschillend verschillende verschilt versie versiegeschiedenis versiering versies verslag versleuteld versleutelde versleuteling verspilling verspreid verspreiden verspreiding verstand verstandig versterk verstond verstoppen versturen verstuurd verstuurt vertaalapp vertaald vertaalt vertalen verte vertekening vertel verteld vertellen vertelt verticaal vertical vertraging vertrouwd vertrouwen vertrouwt vervangen vervangt vervelend vervelende verven vervoert vervuilt verwacht verwar verwarde verwarmen verwarming verwarring verwart verwerk verwerken verwerking verwerkstil verwerkt verwijder verwijderen verwijst verwijzen verwijzingen verwisseld verzamel verzamelen verzameling verzamelnaam verzamelt verzin verzinnen verzinsel verzint verzonnen verzorger verzwijgen video videobellen videogesprek videosite vier vierde vieren vierkant viewbox vijf vijfde vijftien vijftig viking vikingen vind vinden vindt vinger vingers vink vinkjes vinkjestotaal virus virussen visibilitychange visibilitystate visible vissen vlaams vlag vlek vleugels vliegen vlinders vloed vlog vlooien vlot vmbo voeding voeg voegt voegwoord voel voelen voelt voeren voert voet voetafdruk voetbal voetsociaal voettekst vogel vogelboek vogels vogezien voice voiceschanged void vold voldoet volg volgbron volgdoel volgen volgend volgende volgendeitem volgens volgorde volgordes volgt volhouden volk volken volkeren volkgelijk volle volledigst voller volloopt voluit volume volwassen volwassene volwassenen vond vonden voor vooraan vooraf vooral voorbeeld voorbeeldantwoord voorbeelden voorbehouden voordat voordeel voordelen voordeuren voordoen voorgelezen voorkomen voorkomend voorkomt voorkwamen voorleesknop voorleesstem voorleest voorleestekst voorlezen voormeting vooroordeel voorpagina voorrang voorspellen voorspelling voorspelt voorstanders voorstel voortgang voortgezet vooruit voorwaarde voorwaarden voorzien vorig vorige vorigefout vorm vormen vormenvan vormgelijk vormgetoond vormgeving vormkern vormlabel vormmodel vormnaam vormt vormvraag vormweer vpactie vpblok vpdoel vpey vpfilm vpgrijs vpheld vpicoon vpin vpinlog vpinlogknop vpkenmerk vpkenmerken vpladder vplead vplink vpnaar vpnaarinloggen vpnaarvoorpagina vpnavlink vpprivacy vprij vpschermen vpschool vpslim vpslimey vpslimic vpslimkop vpstart vptegel vptegels vpterug vptwee vpzuskaart vpzussen vraag vraagcode vraagkern vraagstaat vraagt vraagtekstvan vraagtype vraaguit vraagvorm vragen vragenlijst vreemd vreemde vreemden vriend vrienden vriendin vriendschap vriespunt vrij vrijdag vrije vrijeverbetering vrijgegeven vrijitem vroeg vroeger vrolijk vrolijke vrouwen vstap vuile vuilnisbak vulin vulkaan vulkanen vullen vult vuur vvraag waait waar waaraan waarbij waard waarde waarden waardoor waarheid waarin waarmee waarom waaronder waarop waarschijnlijk waarschijnlijke waarschijnlijkst waarschuw waarschuwing waarschuwingsteken waarschuwingstekens waarschuwt waaruit waarvan waarvoor wacht wachten wachtwoord wachtwoorden wachtwoordmanager wachtwoordzin wachtzin wakker wanneer wanneertekst want ware waren warm warme warmer warms warmste warmte warn wasmachine wasmachines wassen wast waste water wcode wdag wdagen webadres webbrowser webformulier webkit webkittouchcallout webpagina website websiteadres websites webwinkel wedstrijd weeg weegt week weekbegin weekday weekid weekkaart weekoverzicht weer weerbericht weermetingen weerstation wees weet wegduwen wegen weggehaald weggelaten weggeven weggezakt weggooide weggooien weggooit weghalen wegkijkt weglaten wegloopt weigeren weigert weight weinig weken wekker weleens welk welke welkom wens werd werden wereld werelddelen wereldoorlog wereldwijd werk werkdagen werkdombij werken werkgeheugen werking werkje werkstuk werkt werkte werkten weten wetenschap wetenschapper wetenschappers wetgeving wetten wheel while whisper wide width wiel wielcel wielen wielkaart wielkop wiellabel wiellegenda wielmidden wielsvg wifi wifikastje wifikastjes wifisignaal wijst wijzelf wijzigen wilde willekeurig willen wilt window winkel winkelknoppen winkelmandje winkels winnen winst wint winter winterslaap wissel wisselen wisselt wissen wist wisvolg witregels witruimte witte wklas wmaak wnaam wobble woensdag wolk wollen wonen woon woont woord woorden woordenboek woordenmarkeren woordenschat woordgroep woordjes woordvorm word worden words wordt world wrap wrijven writetext xander xlsx yara youtube yqqaaacagica zaadje zaait zacht zachte zachter zachtjes zakgeld zaklamp zakt zand zanger zangeres zarvox zcadvies zcbeoordeel zcbevat zcesc zchtml zclaadbegrippen zclijst zcna zcnakijken zcnorm zcscheidbaar zcstam zctel zcuitkomst zcvink zcvoorbeeld zcvormen zcwoorden zeebodem zeekabel zeekabels zeep zeggen zeggenschap zegnu zegt zeker zekerfout zekerheid zekerknop zelden zelf zelfaflezen zelfcheck zelfde zelfgemaakt zelfgemaakte zelfrijdende zelfscankassa zelfstandig zelfstandige zenders zero zesde zestien zestig zetautolezen zetleeslangzaam zetoutbox zetregelkaart zetrustig zetsjabloon zetten zeven zevende zeventien zeventig zfweekklaar zich zicht zichtbaar zichzelf ziek zieken ziekenhuis ziekenhuizen ziekte zien ziet zijn zijwaarts zilver zingt zinnen zinvan zinvol zitten zoals zodat zodra zoek zoeken zoekfunctie zoekhulp zoekmachine zoekopdracht zoekopdrachten zoekoperator zoekresultaat zoekresultaten zoekstrategieen zoekt zoekvraag zoekwoord zoekwoorden zoet zolang zolder zomaar zonder zonderhtml zonderhtmlkp zonderinleiding zonderlidwoord zondertekens zondertweelingen zonnebril zoomknop zorg zorgen zorgt zorgvuldigheid zouden zout zoveel zowel zuinig zuivelindustrie zulke zwaar zwaardere zwaarst zwaarste zwak zwakdom zwakke zwakker zwakste zwart zwarte zwembad zwemkleding zwemleraar zwemmen".split(' '));
const ECHTPLUS=new Set("aanbraden aangebonden aankomend aanranden aanroep aanturen aanvullend aarding achtereen achtergaan achterplaat achterruit achterstaand acteren ader aderen afgerukt afgronden afhakken afharken afpelen afplakken afpreken afrukken afspelden afstaand afstandbediening alert anonymus antoniem arena arend arren auctie aval baard baars baken baker baksis balen balije bande banden bangerd baron baseliner bazen beat bede bedekt bedeling bedreigend bedrijvend beeldend beentje beest beestje beet begijn beheer beier beits bekken beladen beleg belegen belet beleven belwaarde beng bepalend bepreken berekenend beren berijpt beril berken berokken berst beslissend besneden bestaand bestek bestel bestelen bestraat bete beuker beuren bevelend beven bever beviel bevoelen bevoordelen bewaarder beweren bewerking bezwaard bezwaarde bezwaren bezwering bief biest biets bijas bijeen bijtend blaar bladderen blaf blak blazoen bleker blieven blijde blijk blijvend blikje blits blokker blom blonk bloot blouwen board bock boden boeker boem boer boeter bokje bokken bons bood boord boorden boort boost boots bootsen boren boring bost bostel boten bots botter bouwplank bovenstel bovenstem bovien braam braden brak brakken brallen brandje brandy breek brein breipen breker bren brie brijen brits brod broeden broeder broei broeien broek broeken broekje broker bronst broom broos bros brouwen broze buien buitenhuis buitenslands burlen buten buut cachet camp canyon catchy chant checklijst chimp closet clou coaches codec codex complet contract correlatief creatie crypt daad daadloos daalder daarmede daderes dakvoet damar danken dealen degel deken deletie delgen delging delling delven democrate denkend deren dezer diaken dialoog diens diezelfde dikkerd dikkop diner dineren dingo dode doden doken dokteres dolen dombo domen donkerte donor doods doom dooreen doorgaand doorweken dopen doren dors doven dracht drank dreigend drenken driegen drijver dringen drive drom drommen drukkend drukte dubbelepunt duwen dwingen eest einder eindig eindje eitje energiek engel engte enigen enten ermede erven eter etsen ever extensief faal factoor fade falset fijnte fileren filmvlak filtreren fits flik flor foor format formuleren fort forto frak franc frase frezen fris frites front futloos gaden gameet gamel gasopslag gasten gazen gebeft gebel gebied gebieden gebobd gebuikt gedag gedraai gedrang geest gehakt gehard geien gein gekef gekleurd geklik gelaagd geldend gelding geleed gelei geleiden gelen gelid gelieerd gelig gelik gelikt gelui geluimd gemeden gemeend gemenerd genus geplekt gepluk geram gereken geren geroep geroepen gerst geruststellend gesel gesmaakt gespeel gespreksthema gesteld gestropt getalm getintel gevel gevlekt gevraag geween gewis gewonde gewricht gezel gezind gezoet giek gilet glans glanzen gloed glooien goedachten goedje goelijk golden goot gorden gouden graan graat grafie green grenen grepen gres griet grijns grind groede groente grofte groots grot haagt haaks haard haarde haker hakje hakken halal hallen halt halzen hamas hanig hardtop harken harst harten have heft heften heiden heien heier hekel helen heler heller hemel henen herfst herik hert hesen hevel hiaat hield hielp hiermede hoede hoeden hoeks hoen hoer hoeren hoest hoeven hoge honen honig hoppen hopsen horden horren hort horten hysterica icon inclusie indicatief indictie informatief inplakken insect instructief interne iteratief jaden jaeger jodin joint jongleren jurist juriste kaar kaats kabas kamfer kamper kanen kanis kaper kapo kappen karnton karst kart karten kassen kaste katje keel keen keker kelen kenen kenmerkend keper kering kerken kermen kernen kersen kerven keten kets ketsen keur keuren keurs keutel kever kezen kieren kikken kinken kippen kist klaas klamp klapper klats kleien kleinte kliek klieren kliko klim klink klinket klis klit kloek klom klonk klop klote kluns klussen kluts knaap knapper kneus kniezen knijp knipper knoeien knook knopen koeken koen koer koeren koest kokend kokken kokos kolken kolos komend kommen komst koof koon koot koperen koppen kopper kopt kopten korst korsten kortte koten koter kraag kraal krab krach kramer krammen krans kransen krat krats kreek krent krijt kroken kroop kroos kropen krozen kruisigen kuis kulas kullen kuras kust kwaal kwant kwarto kweek laagte labiel lade lading lage lambel langen langoer lans lasten laster latent latten lauden leader leder leestest legen leger leges leiden leien leken lemen lenen lener lengteas lente lentes lenzen lesniveau lest leuren leuzen leve levend lezeres liane lieden lier lieren lies liet lieven lieverd lifter liggend lijk lijs likken linde linie linken linkerd linze locatief loding loens loepen loeren loeven loever logen loken lompen lont loon loot lopend losser luiken luster maart mach machineas magma mais makken makker malen mals mamba mamma mand mandag manen maner manie manken marker markt masker masten mater matsen matten medica medina meent meers meeting meetpunt meetstaat meier melen memel menen menging menig mensa mentaal merel meren mergel mest mesten mester mesting metier metsen metser metten meuren mieter mieters milt mimer misbruik mistel mixer modaal modem modest moede moel moeren moes molest moord moreen morren morsen most motet moto murwen nadar nadenkend neder neen neet negatie neger neggen negus neigen nemer netetiquette netter nietes nieuwstaat noes nomen nonet noord noot noria nozem numeri oever omgaand omver omverhalen omverslaan onderbouwd onderdaan ondergaan onderkin onderscheidend onderstel ondier onlesbaar ontrust onwaard ootjes opaak opalen opeen openstaand operatief opgraven oplettend opmeten opnoemen opruien opruier opschrift opstellen optiek order orgaan oudje ounce overall overkomst overlaat overtal overtappen overval overwal paard paart paas padden pampa panden pannen paper pappa para paraat parement pareren parka pars parsen parten pasar passie patch patent peen pekken pelen pelster penster peper perfectie perken persen pesto peter petsen peuren pieren piket pilo piloot pinas pingo pint pinten piot pipet piraat plaat placet plaggen plaket plano plassen platen platje pleier plot ploten plots pluis poef poen poeren poets pointe polak polis politiek polster polygoon pools popster porster portal poses positie potent poter potten prakken prat precieus pref prisma producen productief profiler proppen quota raat racer radar radars raio rakken rammen ranken rapte ratel reactief rechtse rechtte rechute recto redactie redden reder reel reen rees refactie regelgen regeren reien reiken reizend rekken relatie remover rendier renen renet repen representatie reset responsie rexist rezen richtig rieken rijgen rijken rijmen rijpen rijten rijven rijzen rist ritus rock rodeo roede roeipen roerpen roest roet roker romen romer rondo rondte rookster rooms rotatie rotte routier rover rozet ruien rundleren rusting saam sabra sagen salet salto salut samenkleven sater saven schaard schadde schaft schande schandelijk schap schar scharde schart schee scheen scheet scheien schel schelen schenen scheper scheppen scheren scherpen scherts schiep schijn schijt schijven schikken schild schimp schoener schoep schoepen schol schonen schoren schort schot schoten schoven schraap schrijnen schrik schril schroeven schroot schuit scone scorer scrip seizing selectief serve shit sids siste sits sjans sjokken slagpen slang slangen slap slappen slat slechtje sleep sleet slempen slijm slimmerd sloep sloepen slokken slome smak smalt smeer smeet smokken snaai sneed snep sneven snokken snor sober solide solied somberte soppen sores spaan spaat spang spanne spannen spant sparing sparingen speed speek speen speer speet spek speken speld spelden speling speller spellingscontrole spelt spint spion spionnen spit spits spitsen spoel spoeler spong spongen spot spoten sprekend spreuken sprint staaf staand staart staarten staartpagina stans star staren startknop stater statie steek steel stegen steil stek steker stekken stelp stelpen sten stenen steng sterken sterkte steur steuren steven stiel stier stijl stik stoepa stoer stokken stol stolp stoma stomp stoned stoof stoom stoop storing stort stram stras stratus streken strelen strippen strop stroppen stuik stuken stunt sturing suggestief suite suizing sullen superstart taalstelsel taan tabak takken tanen tanken tappen tarten teelt teen tehuis tekenpaar tekenpen tekstdeel tekstversie telen teler telgang teling telkens tengel tengels tergen terugkomst tets teug teugel teugen these tiend tier tijde tijdslijn tijdsvak tijdvlak tijen tillen time timen tintel tipsy tittel tocht toean toemaat toeten togen tokken tolken tomen tongen tonnen toorn toosten toot toren tornen tramp tranen translatie tred tree treeft treek tref trendy triage trien trips troel tronen troon tros truck tuien tuit turen tweed typediploma uitdelgen uitdelven uitdoven uitgaand uitgevloerd uitlogen uitsluitend uittellen uitval uitvloeren uitvoerend uitzetter unief vaalt vaar vaat vagen vake vale vang vangst varen vasten vastplakken vatten vedel vedelen veder veen veilen veiling velgen vellen venter ventster veracht veraf verarmen verarming verblinden verblinding verbond verbood verbrand verbranden verbruikt verdelgen verdelging verderf verdween veredelen veredeling veren verenging verfwerk vergelijkend vergieten vergoelijken vergoelijking verhuis verijzen verknocht verknopen verkoperd verlangen verlezen verlies verliet vermeld vernieuwd verraad versificatie verslagen verso verst verstaald verstalen verstek versteld verstellen versterkt vervagen vervelen vervoer verward verweken verweking verweren verwering verwijderd verwijt verzien vete veulen vezel vide vierdubbel vigeren viseren vlaag vladder vlakken vlechten vlerk vliegden vliegend vlier vloek vloeren vloog vloot voeger voer voerder voerplaats vogelbek vogelen volley volt vomeren voord voorgaan voorgang voorhal voorruit voorspel voorspelen voorste voorstoel voort voortaan voortdoen voortkomen voorval voorwal voren vormelijk vormend vort voteren vouwen vraagstaart vraat vrijer vrind vroor vuilte waak waardin waarmede waarzonder wagen waker wakke walsmachine warmen warren wars wecken weder weel ween weeps weger wegeren weide wekken welken welker wener wenken weren wering werkend westen wever whist wiegen wieken wiens wijde wijs winde winti wisse wisselend witter woerd wonden wonnen woonst wrakker wreken zager zakker zede zeden zeen zeer zegen zeiker zeken zieke ziekten zittend zoden zoeker zoel zoeven zogen zonde zonet zowaar zwaard zwaarte zwakte zwanger zware zwartje zweep zwemband zwemen zweven zwijn".split(' '));   // bestaande woorden met een letter erbij of eraf, geen buiging (build.py, keuring 16 T2)
const ECHTWOORDEN=new Set("aanbevolen aanbidden aanbidder aanbinden aandak aandikken aanfluiten aangeboren aangetast aangever aanhaken aanhikken aankoop aankopen aanladen aanlassen aanmaken aanmelder aanpikken aanrader aanrazen aanroken aansluipen aanstaan aanstaren aanstuwen aantrekker aanval aanvallen aanvetten aanvoegen aanvoeren aanwassen aanwetten aanzetter aanzitten aapje aards achten achterban achterin achterlast achterman achternaad achterraam acteur adam adder adderen adel ader adoptief afbakken afdragen afgemaakt afgestoten afhaker afhakken afhalen afijn afkoop aflakken afleren aflezer afmaken afpassen afpikken afraken afregenen aftakken aftekenen afwasser afweking afwering afwezen afwissen afzakken afzenden ahob albe alge alia alla allee allo altemaal alter alto amen ampel andoren anjer anker ankeren ante anti apert apis aride artificieel arts asem assem aster atol audit azen baadje baai baak baal baat babe backen baco bader bagger baht baken baker bakkes baksen balderen balen balg balkan balkon ballet ballon balpen bamis banaal banaat banen banier banjer banken bankje bannen bara bard baren bark bars basen bast bataat baten baud bauwen bazen bazig beaat beat bebaard bedaard bedanken bedankt bedaren bedeeld bedekken bedelen bedenker bedijken bedoeld bedoening bedragen bedreiger bedriegen bedrijver bedrog beducht beek beemd been beet begeren beginner behaard behalen behang beharen beheerser behoren beiaard beier beieren beige bejaard bejaarde bekeerder bekeren bekering bekijven bekken beklag bekoeling beleden belegen belegger belening beleren belet beleven belezen belichten belle beller belonen beloofd belopen belust bemalen bematten bemerken bemerking beminnen bende benemen benepen beng benig benoemd benoemde beogen bepaald beperken beperkt berd berecht berechten bereden beregenen bereid bereiden bereizen berekend beren berger berin berk berken berm bermen beroerd beroken beroven berucht beruste beschermd besje beslaan beslikt beslisser besluipen besnaren bespoten bespreker bespuiten besteller betaald betamen bete betel betelen beten beteren betering betichten beton betonnen betrekken beug beugen beulen beurs beurzen bevak beval bevaren beveiliger bevek beven bever bevitten bevolen bevolkt bewaakt bewaasd bewaken bewaring beweerd beweger bewenen bewening beweren bewerker bewerking bewogen bewoning bezatten bezem bezeren bezie bezinnen bezit bezonnen bezorgd bieder biel bier bies bietje bijeen bijl bijt bijter biker bikken bikker billen bindbreedte binden bink binken binnendringer binnenhaven binnenkomer bint bios bips bitten blaag blaam blaar blaf blak blaken blakeren blameren blaren blaten blazer blei blek bleken blekken blieven blijk blijken blijver blik blikken blikkeren blink bloed bloei bloes blokker blom blond blonk blos blow blozen bock bode boden boede boef boefje boeg boegen boei boeien boeker boeket boel boelen boem boenen boer boeren boes boeten boezen bogen bokken boksen bolder bolk bollen bomen bomer bond bonden bonder bonk bonken bons bont bood boodschapper boon boor boost bordes boren borg borgen borst borsten bossen bost botel boten bots botte botten boud bout bouten bouwer boxen boxer bozig braak braden brak braken bras brat breek breeks breier brein breker brem bren brenger bres breuk brie briefen bries briesen briesje briet brij brik brio brod broed broei broek broekpak broes brok brokken brol brom bronzen broom broos bros brosser browsen brui bruid bruis brul bubbels buien buigen buiken buil builen buit buizen bukken bulk bulken bullen bult bulten buret burg burin buste buten buts butsen buuf buurten buut cachet cake cape cash cashen cast ceel chai charta chatbox chic chick chroma chromo claus clip coat coca coda coke colt coma commenteren conform consent contant contanten contest context contract controleur controller convent creatine crypte daad daas dabben dada dager dalen daling damboek dame danken dans darm dart datakabel datanet daten dato dazen deal debet debugger decaan decent deck deeg deelgroep deels deftig degen deken dekken dekker deler demi denker dennen deren derven desa desk deugd deugen deuk deuken deun deunen dezen diaken dictie dieet dieken dienen diens diepen dies dijker dikken dikte dinges diode dirk disco dito dixit doch docht dochter docu doden doding dodo doeg doek doeken doem doemen does doetje doft doken dokker doks dolen doling dolk dollen domp dompen donder dong donk donkey dons doodgaan doodwerken doof dooi dook dool doom doop doorgever doorleven doornat doorverkoper doorweven doorzeven doping doppen doren dorpel dorper dorren dors dorsen dotter down downloader draaier draden dragee drager dragon dralen drank draven draver dreggen dreinen drek drenken dreven driegen dril dringen drinker droeg drogen dromer drong dronk dronken droop drop dropen drost drozen drug druil drukker drum drup dubben duchten duel duiden duig duik duiken duim duimen duit duivel duiver duivin dunk dunken dupe duro duts duurte duwen dwaas dwingend echo echten edel eden eend eender eenhoorn eggen eikel eiken einze eiser eken elpen elzen emmes engel engelen enne enten entrijs erachten eren erker eros ervan ervoer essen ester eter etsen etter ever evers extensief ezel fade fake falie feil feilen feut ficus fietser file filekaart filmer filmzon fine fint firn fitter flank fleer fles flets floer floot flox fluit fluor flut flux folteren fond fonograaf foor form formant fort forte forto frak franc frees friet frieten frik fris frust frutje functioneel fuut gaaf gaai gaal gaap gaar gaas gaasje gade gaden gage gakken galg gamel gamen gans gapen gaper garen gasteren gate gave gaven gazen gazet gebaar gebal gebedel gebeente gebekt gebel gebinte geboren gebruis gedaas gedekt gedoemd gedogen gedram geducht geep geer geest gegeerd gehaaid gehaakt geheid geheimhouder gehoon gehucht geien geil gein geit geiten gejoel gejouw gekken geknikt geknopt gekraagd gekte gelal gelaten gelegen geleid gelen gelik gelikt geloken gelood geloop gelubd gelui gelul geluw gemarkeerd gemeden gemeend gemeier gemet gemond gems gene genet genezen genist gepaald gepast geporteerd gepost gepruikt geraakt geraken gerecht gerekt geren geronnen geruit geschept gespeend gestaagd gesteeld gestipt getapt getogen getouw getrek geul geuren geut gevat geveerd gevel gever gevest gevoeg gevuld gewaar gewagen geween geweld gewennen gewest geweven gewezen gewin gewinnen gewoel gewond gewonde gezel gezellin gezeten gezind gezindheid gezocht gezoden giek gier gieren gieter gift gild gist gisten gitten glad glee glos godin gokker gold golden gong goog goor goot gouw graad graaf graai graal graan graat graf grafen grafiet grafteken granen grapjas gratie gratig gratin graven grazen green greep gres grief griel grielen grienen griep gries griet grieven grif grijn grijp gril grim grimlach grind griot grip grit groede groef groeien groenen groeten groeve groeven groeze grom grootje gros gulden gust guur haaf haag haagje haagt haak haam haan haft hagen haker hakken hakker haler hall halm halo hals halt halte hamei hamel handeg handel hang hangen hanger hangerig hans hanzen hard harden haren hark harken harp hars harst hart hasj hater have haven haver hazen healer heao heat hebber hebbes hebe hebi heek heem heer hees heft heien heil hekken hela helder helen heli hellen helm helmen helper hels hemd henen henna herder herhaald herkenner herstraten hert hertalen hertaling hese hesen hesp heup hief hiel hiep hierom hiken hing hoeden hoeker hoen hoep hoepel hoer hoeren hoest hoetel hoeven hoge hogen hogers hoging hokken hole holen homo homp honen honk honken honnig hoofs hoogzit hooi hoon hoorn hoos horde horden hork hors horst hort horten host hosten hotten houder housen hout houw houwen hoving hozen huif huig huik huisbier huiskerk huismerk hulk huls hunner hups huren hurken huur hypen ibis idem ijker ijver ijzel ijzen inbakken inbegrip indien indiener indo informatici ingevoegd inhakken inkakken inkoud inkt inlage inleg inlegeren inleggen inpakker inpekken inpikken intapen intens invallen invuller inzake inzakken inzet jaap jaden jagen japen japon jein joeg jonk joon joule junk jura jurk kaag kaai kaak kaaltjes kaam kaan kaantje kaap kaar kaard kaarden kaarter kaats kader kaft kaften kakel kaken kaker kali kalk kalm kalmeren kalot kampen kamper kansel kant kantje kanton kapel kapen kaper kapo kapok kapotje kappen karen karn karot karper kart karten karting kasba kassen kasten kastie kater katoen kattin kavel kazen kazer kcal keef keel keen keep kees keet kegel keken kelen kelk kelp kemel kenen kennel kenner kepen keper kepie keppel kerel kerf kerk kerkgoed kerndeel kernen kers keten kets keur keut keuzen kevel keven kezen kick kicken kief kiek kieken kiekje kiel kielen kiem kiemen kien kienen kiep kiepen kier kieren kiezel kiezer kijven kijver kijvers kikken kikker kilt kimmen kina kindeken kine kink kinken kipper kissen kist kisten kistje kits kitten klaaf klaarleggen klaarstaan klaarzitten klaas klacht klad klager klak klakken klam klampen klank klanken klappei klapper klaren klaveren kleden klef klei kleien kleinen klem kleppen klets kletsen kleumen kleun kleunen kleven klieken klif klikker kliko klim kling klinker klinket klip klis klissen klit kloef kloet klokken kloksignaal klom klont klooi kloot klop klopje klopper klos klossen kluif kluit kluns klussen kluts knagen knak knal knapjes knappen knar knie knijpen knik knikken knipper knippers knok knol knook knor knot knus knut koek koeken koelen koep koepel koer koeren koes koest koet koets koetsen kohieren koker koket kolen kolf kolk kolos komijn kommen kompel kond kont koof koog kooi kooien kool koon koor koot kopij koppen kopper kops kopt kopten koren korf korist koriste korten kostbaas koster koten koter kots kotsen kotter kous kout kouten kouter kozijn krab krag kragen krak kram kramen krank krans krap krassen krat kraton kreek krees kreet krek kreng krent kriegel kriezel krijger krijn krijs krijsen krijt krijten krik krikken kringen krip kris krocht kroeg krok krollen kroon kroop krop kroppen krot kruiding kruis kruller kuip kuisen kuist kuit kulas kuren kust kutten kwaal kwab kwadrant kwak kwaken kwal kwant kwark kwats kwatsen kwek kwijl kwik kwint laaf laai laan laar laas laat lacher lady lage laken lakken lama lamel lammen lamoen langen lans lansen lapel lappen laren large laser lasers lassen latei latex latten lauden laven laveren lazen lazer lbgo leasen leba lede leder lederen leed leefbaar leefniveau leefregel leegte leek leem leep leerbaar leerdoek leerregel leertijd leesdoel leesjaar leesopdracht leestijd legen legende leger legeren legger leghen leien leis leken lemen lenen lener leng lengen lest lets leugen leur leus leut leuter leve levend lias libel lichten lichtgeel lieden liefje liefjes lier lieren lies liet lieven lift liga ligger lijden lijk lijm lijmen lijnen lijp lijs lijster lijven lijzen likken likker lila limes linden linken linkerrand linkerwand lino lint lira lire lissen listig loco lodder loden loef loep loer loet loever loge logen logger lokaas loken lokker lomp lompen lonen lonk lonken lont lood loof loog looi look loom loon loops loos loot loper losser loten lotje lotto loven lover loyaal lozen luchter luchtmeter lues luid luik luit lukken luns lussen lust lustig luur luwte maag maagd maaien maal maart maarte maas mach macho made mager mais malen maler mall mallen mams mand manen maner mani maning mank manken mankeren mannin mans mare maren marge markt markten marlen mars marter masker massage mast mastel masten mata matchen mate mater matter mazen mede mediaal medio meed meedingen meeleven meelezer meent meevoeren mega megahit meid meien meier mekken melde melder melen melken melklijst meloen memo menen menger mennen meppen meren merg merkel merker mespunt mess messen mest mester metsen metten meuk meuken meun mica microtoon middel midi miep mies mijden mijl mijt mild milt mimi mink minnen mirt mirte misbruiker misdoen misleider miss misser missing misten mistig mits mitsen mobiel modder modem modiste moed moei moeien moeken moel moer moeren moes moker molen molk monist mono moot moppen more moreen morel mores morren morsen mossen most motel motie motten mout mouten move moven muik muil muilen muiskat muit muiten munter must muts naad naaf naakt naan nabuur nadele naderen nagelen naken naloper natie nattig naturel neef neeg neen neep neerliggen neet neger nemer nepen neren neten netto netwerker neut neven nicht nier niks nimmer nipt nixe njet node noden noemer noen noes noest noga nollen nomen noni nood noot nors nota nova ober octaan oker ombouw omen omhalen omkat omladen omroep omschrijven omslaan omslag omzet omzetter omzitten onderdeken onderen onderhout onderlijk onderwerk onderwerken onderwijl onderworpen onderzoeker oneens oneer onfris ongaar ongekend ongelegen ongeslagen ongeteld ongezegd onheilig onleefbaar onlust onmin onpaar ontdekker onthouder ontslaan ontvangen onvast onzacht onze onzen onzer ooft oost opaal opbellen opdat opdelen opdoeken opdraaien opdringen opener opengaan openslaan operatief opgaan opgelegd opgeven opgezet ophaler oplaag oplassen oplaten oplazer opleg oplichten oplosser opluchting opmaat opmaker opmalen opnamen opnemer opraken oprichter oprichting oproer opsparen opstaan opteller optiek optillen opus opwellen opzeg opzetten opzichter oraal orante order ordi orgaan ouderdeel oudere ouwe overhead overhemd overkoken overkopen overnemer overstaan overstapper overtuigd overweg overwicht overzetter overzitten oxer paal paan paap paaps paard paarlen paart paas pacen pack pact pair pakker palen pallen panding panen pang pappen paps para parel paret pari parket pars parsen part parten pasja pasjes paspen pass passer passiva patch patina patrones pats patsen pauk pauken paus pausen peel peen pees peet peilen pekken pelen peller pels pelsen pelzen penter peppen perk peso pets petsen peulen peur peut peuten peuter pezen pica piek piel pielen piep pier pies piet pijler pijnen pijntje pijp pijpen pikken pillen pils pink pint pinten pion piot pips pissen plaat plaatser plag plager plaid plakker plane planken planket planner plano planter planting planton plas platen platten plee plegen pleit pletsen plevier plint plof plok plokken plot plug pluk plukken poef poeh poel poen poep poepen poer poet poetser pogen pointe poken pokken polen poli polk poll pollen polo pompen pons pont pook poon poos poot pope popper port pose positie positron postaal poter pots potten potter pozen praal praam prak prakken pralen pramen prat prater preciezen pref prefect prent prenten pressen prijken prime primo prins procentueel proefles proever professor prol pront prop prove puck pudding puit pullen puls punk punter puren pussen putt putten quoten raaf raai raap raat racen rader radijs radium radix radon rage ragen raid rake rakel raket raki rallen ramee ramin ranggetal rank ranken rans rapen rara rasp rata ratio rato rats ratten raven razen reactief reader rebel rebels recessie redder rede reder reeds reef reeg reek reel reen reep rees reet refutatie regeling regenmachine regeren regest regie reien reiken reilen rein rekel rekest rellen renderen renen reng renner renten repel repelen repen resten reten reus reut reuter revelen reven revier rezen richter ried riek rieten rietje rijdek rijder rijer rijf rijgen rijken rijm rijmen rijp rijpen rijs rijst rijten rijven rijzen riks rild rillen rink rins rips rist risten rite ritsen robe roden roede roef roeien roek roem roemen roeper roeren roes roest roet roeten roeven roezen roken roller romen rondas ronden rondo rondom rondte rong rood roof rooi rook room roosten root rost rots rotte rotten rouge ruften ruien ruif ruig ruigte ruiker ruil ruilen ruimen ruin ruinen ruis ruisen ruiten ruiven ruizen rukken rullen rune runnen rush russen ruwen saam saga sage sagen sake saki samenweven sant sari sarong sassen satan saus sausen saven sawa schaaf schaak schaal schaap schab schaken schalen schallen schalm schamen schap schar schare scharen schaven schede schee scheel scheen scheer scheet scheg schei scheider scheien schel schelder schele schelen schelf schellen schelm schelven schenden schenen schepel scheper scheppen schepper scheren scherf schermer scherpen scherven scheten schijn schijt schijten schijven schik schild schiller schim schoeien schoener schoenmaken schoep schoepen schoft schol schold schond schonen schonk schoof schoolmeisje schoolpoort schoolsport schoolweek schoonmaker schoonwerk schoor schootcomputer schop schoren schort schot schoten schots schout schoven schrab schram schreed schreien schrijden schrijn schrijnen schroef schrokken schrot schub schuim schuit schulp schulpen schurft schut schuw scone scones scoren scorer scrip scullen secretarie sectio sein seks seksen senior sensueel seraf sereen serie sering servet setting shag shell shit shop shoppen shopsessie sier sieren simmen sinas sinus sire sits situatief sjap sjappen sjoel sjoelen skaat skai skeet skin slaaf slaak slab slacht slachter slager slak slaken slap slaper slapjes slappen slat slaven slechten slede sleden sleet sleeuw sleg slem sleper slet sleten slib slijmer slik slip slippen sloep slof sloffen slok slons sloof sloom sloop sloor slop slopen sloven sluif sluik sluiken sluipen sluis sluiter sluizen slum smaad smack smaden smak smalt smalte smart smarten smeder smeet smeken smelt smeten smis smoel smoor smoren smos smuk smukken smul smullen snaai snaak snaar snak snapper sneaker sneb sneden snee sneep sneer sneeuwtop snek snellen snep snepen sneren sneu snip snippen snode snoei snoek snoes snoet snol snoot snot snoten snuit snuiten snul soap soek soes soft soit sokkel somp sompen soos spaak spaan spaat spade spalling spammen spanne spannen spar sparen sparing spat speed speek speels speen speer speet spek speken spekking speld spelden speller spelles spelt spenen sperren speten spicht spie spieken spijk spijl spijs spil spillen spinner spint spinzen spit spleen splitpen splitser splitten spoeden spoel spoeler spogen spoken spon sponnen spoog spook spoot spore sporter spot spoten spotten sprang spreien spreker spreng sprengen spreuk springeb springer sprint sprinten sprits spritsen sproke sprot spuien spuit spuiten spul spurt spurten spuwen staaf staag staak staal staand staar staart stad stads stag stage stagen stak staken stakker stal stalen stallen stamgoed stampei stamper stamroos stamwoord stang stank stans stapper star staren starren starter statten steak stee steef steeg steek steel steels stegen stek stekel steker stekken stele steler stelfouten steller stelletje stelling stelp stelpen stemloos stemmen sten stenen stenig steppen steps sterken stern sterven steur steuren steven stiel stift stik stikken stikker stillen stilzetten stip stippel stipt stoa stock stocks stoefen stoeien stoepen stoer stoet stoffel stoffer stofzuiger stok stoken stokken stol stollen stolp stolpen stomp stompen stonk stool stoom stoop stoot stoppel stopper stopwoord storen stort storten stoten stout stoven straal straallamp strak stram stras straten streed streek strek streken streks strelen strengen strike strofe strook stroop stuc stuf stuffen stug stuiken stuit stuiten stuken stukgaan stut stuurs stuw stuwen stylen stylo superster swap taai taan tabee tabla taboe takel takken talen talk tandem tanen tank tanken tape tapen taps tarnen tassen tast tasten teak team teek teem teen tegenvaller teilen tekenaap tekstschrijven telen telg teling temen temer tenen tent tenten tepel teren terig terp terugkomer terugkopen tester tets teut teuten tevens tezen thuisblijver thuistap tiend tier tiet tijdstap tijgen tijk tijken tijm tikkel tikker tiktak tilde tillen timen tinken tint tipi titer tjap tjappen tochtig toef toer toeslaan toet toetser toevoeren toezang togen tokken toko tollen tomen tonaal toner toog tooi tool toom toost toot tops topsnelheid toren torn tornen tossen toto trad train trainee trainer tram transparant trapper tras tray tred tree tref treil treinen trekker trekpen trema trens tres trien trijs triller trio trip trippen trits troel trof trog trok trom trooster tros truck trut tuig tuil tuinen tuisen tuit tukken tullen turk turken turner tweed twen typo uitbakken uitbaten uitdeler uiten uitfluiten uitgaaf uitgebeend uitgeleefd uitgeleerd uitgeveend uithakken uitkakken uitlaat uitladen uitlegger uitlikken uitlokken uitloten uitpakker uitpikken uitpoot uitrekken uitscheiden uitschieten uitschrijver uitspellen uitspuiten uitstaan uitstallen uitsteller uitvaller uitvieren uitvinder uitvinken uitvoegen uitvullen uitweg uitwerping uitzakken uitzetter uitzitten unief unit uploader vaal vaalt vaam vaan vaar vaardag vaars vaas vaat vadem vagen valavond vale valhoed valies valk vallei vamen vandaal vandaar vaneen vang vanger varen vastbakken vastklinken vastloper vaststaan vastzitten vechter veder veekoper veem veen veer veest vegen veil vele velg velgen vellen velo vemen vendelen venen verankeren verankering verbaal verbannen verbeten verbidden verbieden verbolgen verbond verbruid verdagen verdek verdeler verdicht verdiend verdiener verdiepen verdiept verdolen verdoling verdopen verdringen verdringing verdronken verdroot veredeld vereelt veren vergaf vergassen vergeeld vergelden vergelen vergeling vergen vergeven vergiet vergisten vergoden verguizen verhalen verhangen verhelen verhopen verhoren verhouting verhuizer verjagen verkiezen verklaard verkoken verkolen verkonden verkoren verkwijnen verladen verlakt verlangd verlangen verlegen verlelijken verlelijking verleren verlies verlieven verliezer verloden verlonen verloop verlopen verloten verloven vermalen vermeld vermengd vermenigvuldiger vermeten vermissen vernieuwer vernissen verpand verpanden verrader verre verrekening verrel verrijzen versagen verschiet verslond verspreider verst verstappen verstard versterf verstilling verstomd verstompen verstoren verstuwen vertaler vertanden verteerd verteller vertillen vertinnen vertinsel vertrouwd vervagen vervalen vervanger verveeld vervelen verveling vervellen verver vervuild verwant verward verwarren verwaten verweer verweerd verwekken verwekking verwelken verwelking verwelkt verwerker verwerpen verwerping verwerven verwerving verwijden verwijlen verwijten verwijven verwijzer verwilderen verwinden verwinnen verwonden verzaden verzagen verzanden verziend verzinken verzoenen verzonken verzopen verzorgen vest veste vette vezen vief viel vierel vies view vijfje vijg vijl vijs villen vilt vinder ving vinken vinker visben visser vitsen vlaag vlagen vlak vlam vlas vlet vlieden vlieger vliemen vlieten vliezen vlij vloei vloeien vloek vloer vlogen vlok vlood vlos vlug vochten voeden voegen voeging voeler voeling voer voering voetbad voeten voeting voetval voile volder voldoen volger volgorden volhouder volkoren vollen volleren volley volt volte volute voluut vondel vonder vonk vonken vont vooras voordien voordoek voorgang voorhang voorkoken voorkopen voorlang voorleden voorleven voorlezer voorman voornoen voorrand voorspel voorspeld voorspelden voorspeller voorstellen voorstelling voort voorzang voos vore vork vorken vormer vormleer vorsen vorst vort vossen vraat vrager vrek vroed vuiligheid vuilniszak vulpen vurig waag waak waal waan waardin waas wachtel wachter wade waden wagen wake waken waker walen walker wallen walm walsen wamen wand wanen wang wankel wannen wapen warmen wars wasi wasser watt watten wave weck wecken wedden wede wedren weed weekbericht weekdag weel ween weerkaart weeroverzicht wegel weger weiden wekken welken welker wellen welp wenden wenen wenk wenken wennen wereldtijd wereldwijf wereldwijs weren werf werker werkkaart werpen werping werst werven werving west westen weven wezen whister wicht wied wieden wieg wiegen wiek wieken wieldop wiemen wiep wier wies wiet wijde wijl wijlen wikkel wild wilg wilgen wind winde windel winden winket winner wisi wispelen wisser witje witsel witten witter woeden woelen woerd wogen wolf wolken wolven wond wonden wonnen woog worgen worm worp worst woud wouden wraak wrak wrat wreken wreking wulk wurm xlix yard zaad zaak zaakje zachts zalf zander zang zeden zeef zeeg zeek zeel zeem zeen zeer zeet zege zegen zegger zeiden zeik zeiken zeken zemen zenden zender zenen zengen zepen zeper zerk zerp zetel zetter zever zichter zieden ziel zier zift ziften zijnen zijp zilt zingen zink zinken zitter zocht zoef zoeker zoel zoelen zoemen zoen zoenen zoeten zoeven zona zond zonden zong zonk zonnen zoog zouten zowaar zowat zucht zulks zulte zwaai zwaan zwad zwakken zwakte zwalker zwam zwammen zware zwemmer zwermen zwik zwoel".split(' '));   // bestaande woorden buiten de app, één letter van een vakwoord (build.py)
// ---------- opgave maken ----------
// opt: {vorm, trede, seed, bron:'oefen'|'spiegel'|'herhaal'|'toets'|'instap'}
/* Verbetervraag (sab): het foute stuk van de foute zin mag tussen [ ] staan, bijv. "*Het idee met de [minste] stemmen won."
   Dan telt naast de lijst met goede antwoorden ook een goede woordgroep of de hele verbeterde zin goed: elk stuk van de
   verbeterde zin waar het goede antwoord helemaal in staat ("de meeste stemmen", "Het idee met de meeste stemmen won.").
   Zonder [ ] blijft alleen de lijst gelden: de plek van de fout raden is niet betrouwbaar genoeg (keuring 16, 25-12). */
function sabMetStuk(sb){
  if(!sb||typeof sb.fw!=='string') return sb;
  /* [stuk]{alt1/alt2}: alleen die antwoorden passen op de plek van het stuk (keuring 16 batch J). Zonder {…} past
     alleen sb.juist in de zin; de andere alts tellen dan alleen als los antwoord. */
  const m=/\[([^\]]+)\](?:\{([^}]*)\})?/.exec(sb.fw); const weg=x=>typeof x==='string'?x.replace(/\[([^\]]+)\](?:\{[^}]*\})?/g,'$1'):x;
  const uit=Object.assign({},sb,{fw:weg(sb.fw)});
  if(Array.isArray(sb.stappen)) uit.stappen=sb.stappen.map(weg);
  if(m){ const voor=weg(sb.fw.slice(0,m.index)); uit.stuk={voor,fout:m[1],inZin:m[2]!=null?m[2].split('/').map(x=>x.trim()).filter(Boolean):[sb.juist]} }
  return uit }
function sabWoorden(s){ return (typeof soepelTekst==='function'?soepelTekst:x=>x)(normTekst(String(s||'').replace(/<[^>]+>/g,' '),{})).split(/[^\p{L}\p{N}]+/u).filter(Boolean) }
function sabZinGoed(getypt,sb){
  if(!sb||!sb.stuk) return false;
  const T=sabWoorden(getypt), F=sabWoorden(sb.fw), s=sabWoorden(sb.stuk.voor).length, k=sabWoorden(sb.stuk.fout).length;
  if(!T.length||!k) return false;
  return (sb.stuk.inZin||[sb.juist]).map(sabWoorden).filter(a=>a.length).some(a=>{
    /* de rest van de zin blijft gelijk aan de foute zin: staat een woord van het goede antwoord al voor of na het
       gemarkeerde stuk ('de meeste' na 'de'), dan telt dat woord maar één keer (keuring 16: geen 'de de meeste') */
    let pre=F.slice(0,s), post=F.slice(s+k);
    /* alleen als het antwoord meer is dan de overlap: 'Ik weet [wat] dat waar is.' met 'dat' blijft 'dat dat' */
    for(let n=Math.min(a.length-1,pre.length);n>0;n--) if(a.slice(0,n).join(' ')===pre.slice(pre.length-n).join(' ')){ pre=pre.slice(0,pre.length-n); break }
    for(let n=Math.min(a.length-1,post.length);n>0;n--) if(a.slice(a.length-n).join(' ')===post.slice(0,n).join(' ')){ post=post.slice(n); break }
    const C=pre.concat(a,post), b=pre.length, e=b+a.length;
    for(let i=0;i<=b;i++){ const j=i+T.length; if(j<e||j>C.length) continue; if(T.every((x,n)=>C[i+n]===x)) return true }
    return false }) }
// Eigen vraag (bijv. Geschiedenis: "Bij welk tijdvak hoort die zin wel?"): geen verbetering van de zin zelf. Burgerschap vraagt
// "Hoe moet het wel?": dat is wel een verbetering (keuring 16 B1, 27-12).
const sabEigen = sb => !!(sb&&sb.vraag&&!/^(hoe moet\b[^?]*\bwel\?|herschrijf\b)/i.test(String(sb.vraag).trim()));   // ook 'Hoe moet "snuffeld" wel?' (Taal, Engels)
const SAB_ONTKEN=new Set(['niet','geen','nooit','nergens','niemand','alleen','maar','behalve','zonder','uitgezonderd','soms','weinig']);
const SAB_NIET_NA=new Set(['altijd','alleen','alle','allemaal','iedereen','overal','elke','ieder','nooit']);
/* Ruimer nakijken van een verbetering (keuring 16, 27-12). Alleen in de feitenvakken, alleen als het foute stuk [ ] bekend is,
   niet bij een eigen vraag en niet als de foute zin een getal heeft (ook als woord: "vijf procent").
   Een ontkenning telt NIET via een regel (keuring 16 r2: een plaatsregel gaf vaak geen goed Nederlands): goede ontkenningen staan per
   vraag met de hand in {…} achter het foute stuk ("niet door de inwoners gekozen").
   Wel: het goede stuk met ervoor (een deel van) het begin van de zin en erachter (een deel van) wat in de zin op het foute stuk volgt,
   of een zin die precies eindigt zoals een zin uit de uitleg ("voor alle kinderen in de wereld"). Geen vrije extra woorden. */
function sabRuim(getypt,sb){
  if(!sb||sabEigen(sb)||!sb.stuk) return false;
  const F=sabWoorden(sb.fw), T=sabWoorden(getypt); if(!T.length||!F.length||F.some(sabIsGetalWoord)) return false;
  const s=sabWoorden(sb.stuk.voor).length, k=sabWoorden(sb.stuk.fout).length, pre=F.slice(0,s), post=F.slice(s+k);
  const A=(sb.stuk.inZin||[sb.juist]).map(sabWoorden).filter(a=>a.length);
  // zinnen uit de uitleg, elk apart (een stuk mag niet over een zinsgrens lopen)
  const Z=String(sb.uitleg||'').replace(/<[^>]+>/g,' ').split(/[.!?:;]+(?:\s|$)/).map(sabWoorden).filter(z=>z.length);
  const eindVanZin=x=>Z.some(z=>z.length>=x.length&&x.every((w,n)=>z[z.length-x.length+n]===w));
  return A.some(a=>{ for(let i=0;i+a.length<=T.length;i++){ if(!a.every((x,n)=>T[i+n]===x)) continue;
    const voor=T.slice(0,i), na=T.slice(i+a.length);
    if(voor.length&&voor.join(' ')!==pre.slice(pre.length-voor.length).join(' ')) continue;   // ervoor: (een deel van) het begin van de zin
    if(!na.length) continue;                                                                   // zonder extra woorden is het sabZinGoed
    if(T.length<=12&&eindVanZin(T)) return true;                                               // het einde van een zin uit de uitleg
    if(na.length<=post.length&&na.every((w,n)=>w===post[n])) return true }                    // erachter: wat in de zin op het foute stuk volgt
    return false }) }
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
  if(ld.proef&&typeof proefGroep==='function'){ const a=proefGroep(ldId,ld.proef); if(a){ it.proef={[ld.proef]:a}; it.pi=v&&v.proefItem&&vorm!=='volgorde'&&vorm!=='koppel'?1:0 } }   /* werkvormen meten; bij volgorde of koppel geen plaatje */
  it.vraag = ld.vraag?ld.vraag(v):'';
  it.tekst = ld.tekst?ld.tekst(v):'';
  it.fig = ld.fig&&vorm!=='volgorde'&&vorm!=='koppel'?ld.fig(v):'';   // het plaatje hoort bij de vraag zelf, niet bij een tijdlijn of koppelvraag (25-12)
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
  if(vorm==='sab') it.sab=sabMetStuk(ld.sab(v));
  if(vorm==='tik') it.tik=schudTik(ld.tik(v),it.r);
  if(vorm==='koppel'){ const k=ld.koppel(v,it.r); it.kvraag=k.vraag; it.paren=k.paren; it.rechts=it.r.shuffle(k.paren.map((p,i)=>i)) }
  if(vorm==='v3'){ const k=ld.v3(v); it.v3=k; it.v3volg=it.r.shuffle([0,1,2]) }
  return it;
}
function heeftInvulstap(ld,v){ try{ return !!ld.stappen&&ld.stappen(v).some(s=>typeof s[1]==='string'&&s[1]!=='') }catch(e){ return false } }
const spiegelVan = (it,bron='spiegel') => maakItem(it.ld,{trede:3,vorm:LD[it.ld].antw?'open':(LD[it.ld].opties?'mc':null),bron});

// ---------- tonen ----------
const TREDE_LABEL={faded1:'Voorbeeld',faded2:'Invuloefening',open:'Zelf doen',mc:'Kies het goede antwoord',sab:'De Saboteur',volgorde:'Zet in de goede volgorde',koppel:'Koppel',v3:'Drie antwoorden vergelijken',tik:'Tik de goede woorden aan'};
/* Kopje boven de vraag. Bij een tikvraag volgt het kopje de keuzes: hele zinnen geven 'zinnen', losse woorden 'woorden', woordgroepen 'antwoorden' (keuring 16, 25-12). */
function tikLosseWoorden(t){ return ((t&&t.woorden)||[]).every(x=>!/\s/.test(String(x).replace(/<[^>]+>/g,' ').trim())) }   /* woordgroepen ('je schoolfoto') geven 'antwoorden' */
/* een keuze is een zin als hij met een hoofdletter begint en op een leesteken eindigt (keuring 16): 'op je telefoon kijken' is geen zin */
function tikKeuzeIsZin(x){ const s=String(x).replace(/<[^>]+>/g,' ').trim().replace(/^["'‘“(]+/,''); const c=s.charAt(0);
  return s.split(/\s+/).length>=2&&c!==c.toLowerCase()&&/[.!?]["'’”)]*$/.test(s) }
function tikZijnZinnen(t){ if(t&&t.kopZinnen===true) return true;   /* kopZinnen = kopje 'zinnen' vastleggen; los van zin (= niet schudden, tikIsZin) */ const w=((t&&t.woorden)||[]).map(x=>String(x).replace(/<[^>]+>/g,' ').trim()).filter(Boolean);
  return w.length>0&&w.filter(tikKeuzeIsZin).length*2>w.length }
function vormLabel(it){ if(it&&it.vorm==='tik'&&it.tik&&!it.tik.alineas) return tikZijnZinnen(it.tik)?'Tik de goede zinnen aan':tikLosseWoorden(it.tik)?'Tik de goede woorden aan':'Tik de goede antwoorden aan';
  return TREDE_LABEL[it.vorm] }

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
      h=vraag+`<div class="opties">${it.opties.map((o,i)=>`<button class="optie" data-i="${i}" onclick="kiesOptie(${i})"><span class="l">${keuzeLabels(vraag,it.opties)[i]}</span><span>${o.t}</span></button>`).join('')}</div>`;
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
      h=`${tekstBlok(it)}<div class="vraag">${it.kvraag}</div><p class="zacht">${koppelUitleg(koppelKoppen(it))}</p><div class="koppelgrid"><div><div class="kopkop">${koppelKoppen(it)[0]}</div>${it.paren.map((p,i)=>`<button class="kp links" data-i="${i}" onclick="tikKop('l',${i})">${p[0]}</button>`).join('')}</div><div><div class="kopkop">${koppelKoppen(it)[1]}</div>${it.rechts.map(i=>`<button class="kp rechts" data-i="${i}" onclick="tikKop('r',${i})">${it.paren[i][1]}</button>`).join('')}</div></div>`;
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
// Vaste regel Sander (21-12): vraagt een vraag om 2 of 3 goede antwoorden, dan staat dat aantal in de vraag en kan het kind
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
// Koppelvragen (Sander 25-12): op een telefoon staan de twee rijtjes onder elkaar, dus elk rijtje krijgt een kopje
// ("Oorzaak" / "Gevolg"), gehaald uit de vraag "Koppel elke oorzaak aan het gevolg." Lukt dat niet, dan algemene kopjes.
function kopUitVraag(v){ const s=String(v||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  /* de laatste zin die met Koppel begint, ook midden in de vraag (keuring 16 SR31) */
  const m=[...s.matchAll(/(?:^|[.!?] )Koppel (?:elke?|iedere?|het|de|alle) (.+?) aan (?:het |de |een |haar |zijn |hun )?(.+?)(?=[.(?]|$)/gi)].pop(); if(!m) return null;
  const kort=x=>{ x=x.replace(/^(?:goede|juiste|bijbehorende) /i,'').split(/ (?:die|dat|waar|waarin|over|op|in|van|met|bij|voor|om|en) /)[0].trim();
    return x&&x.split(' ').length<=3&&!/^(?:wat|wie|hoe|waar|welke?)\b/i.test(x)?x[0].toUpperCase()+x.slice(1):null };
  const l=kort(m[1]), r=kort(m[2]); return l?[l,r||'Hoort erbij']:null }
function koppelKoppen(it){ if(it.kop) return it.kop; return (typeof kopTitels==='function'?kopTitels(it):null)||kopUitVraag(it.kvraag)||['Kies eerst','Hoort erbij'] }
function koppelUitleg(k){ return k[0]==='Kies eerst'?'Tik eerst iets aan. Tik dan wat erbij hoort.':`Tik eerst iets aan bij <b>${k[0]}</b>. Tik dan wat erbij hoort.` }
// elk paar: eigen kleur én hetzelfde cijfer in beide vakjes (ook voor wie kleuren slecht ziet); geen groen of rood, dat is goed/fout
const KOPPEL_KLEUR=['#B35F00','#1B6FB0','#6F4FC9','#B0287A','#7A4E22','#0C1D48'];
function zonderHtmlKp(b){ const c=b.cloneNode(true); c.querySelectorAll('.kb').forEach(x=>x.remove()); return c.textContent.trim() }   /* alleen het paarcijfer weg, niet de getallen van het antwoord (keuring 16 SR30) */
function tekenKoppel(){
  const kl=KOPPEL_KLEUR;
  $$('.kp').forEach(b=>{b.style.borderColor='';b.classList.remove('kies');b.querySelector('.kb')?.remove();b.removeAttribute('aria-label')});
  Object.entries(Q.paar).forEach(([l,r])=>{ const c=kl[+l%kl.length]; const bl=$(`.kp.links[data-i="${l}"]`), br=$(`.kp.rechts[data-i="${r}"]`); [bl,br].forEach(b=>{b.style.borderColor=c;b.insertAdjacentHTML('afterbegin',`<i class="kb" style="background:${c}" aria-hidden="true">${+l+1}</i>`)}); bl.setAttribute('aria-label',zonderHtmlKp(bl)+', paar '+(+l+1)); br.setAttribute('aria-label',zonderHtmlKp(br)+', paar '+(+l+1)) });
}

// is er iets ingevuld? (voordat Zeker/Twijfel werkt)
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
      goed=tekstGelijk(gegeven,alle,ld)||vormGelijk(gegeven,alle,ld)||getalGelijk(gegeven,alle,ld,it.vraag)||volkGelijk(gegeven,alle,ld)||(z=>!!z&&(tekstGelijk(z,alle,ld)||vormGelijk(z,alle,ld)||volkGelijk(z,alle,ld)))(zonderInleiding(gegeven,alle)); juist=it.antw;
      if(!goed&&ld.fouten){ const m=ld.fouten(it.v).find(f=>tekstGelijk(gegeven,f[0],ld)); if(m){ fb=m[1]; mis=m[2]||'misconceptie' } }
      if(!goed&&!fb&&normTekst(gegeven,Object.assign({},ld,{hoofd:false}))===normTekst(it.antw,Object.assign({},ld,{hoofd:false}))) fb='Bijna: let op de hoofdletter.';
      // begrip bijna goed gespeld (één tikfout, geen ander woord): goed voor het begrip, overtikken in overtik.js (27-12, zoals N&T en Geschiedenis)
      if(!goed&&!fb&&(ld.tikfout||(VORMEN_SOEPEL&&!isBegrip(alle,ld)&&soepelTekst(normTekst(gegeven)).replace(/^(?:de|het|een) /,'').length>=5))&&!/\d/.test(gegeven)&&normTekst(gegeven).length>=4&&alle.some(a=>tikfoutGoed(gegeven,a,alle))){ goed=true; fb=`Goed! Let op de spelling: <b>${esc(it.antw)}</b>.`; Q.spelling=true }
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
      const sb=it.sab; gegeven='zin '+(Q.sabStap+1)+': '+$('#antw').value.trim(); const stapGoed=Q.sabStap===sb.fout; Q.sabStapGoed=stapGoed;
      const goedTxt=sabEigen(sb)?'Het goede antwoord':'Een goede verbetering';   /* eigen vraag (bijv. tijdvak): geen 'verbetering' (keuring 16 batch J) */
      const getypt=$('#antw').value, valGoed=tekstGelijk(getypt,[sb.juist].concat(sb.alt||[]),Object.assign({},ld,{hoofd:false}))||(sb.vrij&&getypt.trim().length>2&&normTekst(getypt,{})!==normTekst(sb.fw,{})&&!normTekst(sb.fw,{}).includes(normTekst(getypt,{}))&&vrijeVerbetering(getypt,sb))||sabZinGoed(getypt,sb)||sabRuim(getypt,sb);
      goed=stapGoed&&valGoed; juist=sb.juist;
      $$('.sabstap').forEach((b,i)=>{ if(i===sb.fout) b.classList.add('goed'); else if(i===Q.sabStap) b.classList.add('fout') });
      if(!stapGoed) fb=`De fout zit in zin ${sb.fout+1}. ${sb.uitleg} ${goedTxt}: <b>${esc(sb.juist)}</b>.`;
      else if(!valGoed) fb=`Goed gezien: zin ${sb.fout+1} is fout. ${sb.uitleg} Maar je ${sabEigen(sb)?'antwoord':'verbetering'} klopt nog niet. ${goedTxt}: <b>${esc(sb.juist)}</b>.`;   /* keuring 16, 25-12: altijd het goede antwoord laten zien */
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
  return {goed,gegeven,juist:zonderHtml(juist),fb,mis,spelling:!!Q.spelling};
}
// keuring 16 (17-12, ronde 6): een tikfout telt alleen goed in het woord waar het verschil zit, en niet als dat woord daardoor
// een ander woord uit dit vak wordt (holle/bolle, orkaan/orgaan, licht/lucht, stoom/stroom: VAKWOORDEN). Niet in een kort
// woord van 1-3 letters (Willem II/III, vitamine A/D) en niet in de eerste letter. Lidwoorden en voorzetsels mogen wel een tikfout hebben.
const FUNCTIEWOORD=/^(de|het|een|van|der|da|di|du|le|la|von|ten|ter|in|op|en|te|om|bij|met|voor|naar|aan|uit)$/;
// tikfout na een lidwoord (lidwoord plus een letter fout bij een antwoord zonder lidwoord): ook vergelijken zonder het lidwoord
// van de invoer, als het goede antwoord zelf geen lidwoord heeft. Niet als een van de goede antwoorden een naam is (zoals tekstGelijk).
const isNaam = g => /\p{Lu}[\p{L}\p{N}'’.-]*$/u.test(NORM_QUOTES(g).replace(/<[^>]+>/g,'').trim());
function tikfoutGoed(g,a,alle){ const lijst=[].concat(alle||a), naam=lijst.some(isNaam);
  const ander=new Set(lijst.filter(x=>x!==a).flatMap(x=>soepelTekst(normTekst(x)).split(' ')));   // woorden uit de andere goede antwoorden
  if(bijnaGoed(g,a)&&tikfoutMag(g,a,naam,ander)) return true;
  const n=normTekst(g), kaal=zonderLidwoord(n), an=normTekst(a);
  return !naam&&kaal!==n&&!/^(?:de|het|een|'t) /.test(an)&&bijnaGoed(kaal,a)&&tikfoutMag(kaal,a,naam,ander) }
function tikfoutMag(a,b,naam,ander){ const zacht=t=>t.normalize('NFD').replace(/\p{M}/gu,'');   // trema's en accenten tellen niet als verschil
  const wa=zacht(normTekst(a)).split(' '), wb=zacht(normTekst(b)).split(' ');
  if(wa.join('')===wb.join('')) return true;   // alleen een spatie vergeten of te veel (schoon water aan elkaar getypt)
  if(wa.length!==wb.length) return false;
  const d=wa.map((x,i)=>x!==wb[i]?i:-1).filter(i=>i>=0); if(d.length!==1) return false;
  const x=wa[d[0]], y=wb[d[0]];
  if(!naam&&d[0]<wb.length-1&&!FUNCTIEWOORD.test(wb[d[0]+1])&&(x+'e'===y||y+'e'===x)) return true;   // buigings-e vergeten of erbij bij een bijvoeglijk naamwoord vóór een ander woord (vast stof, elektrisch energie); nooit bij het laatste woord (de zon/de zone)
  // lidwoord of voorzetsel mag een tikfout hebben, maar alleen naast andere woorden: "één" of "uit" als heel antwoord niet (even, ruit)
  if(FUNCTIEWOORD.test(y)&&wb.length>=2) return x.length<=4&&!/^(geen|niet|nooit)$/.test(x);   // "een" mag nooit "geen" worden
  if(y.length<4||x[0]!==y[0]) return false;
  // d/t-fout aan het eind van dezelfde stam (verbrand/verbrandt, word/wordt): een spelfout, geen ander woord,
  // tenzij het woord in een ander goed antwoord van deze vraag staat. Niet: een losse d of t erbij of eraf (maan/maand, plan/plant).
  const dt=(p,q)=>p.length>=4&&/[dt]$/.test(p)&&(q===p.slice(0,-1)+'d'||q===p.slice(0,-1)+'t'||(/d$/.test(q)&&p===q+'t'));
  // een d die een t wordt (of andersom) en zo een bestaand woord maakt, is wel een ander woord (hard/hart, keuring 21-12): gewone controle hieronder
  if((dt(x,y)||dt(y,x))&&!(ander&&ander.has(x))&&!(x.length===y.length&&ECHTWOORDEN.has(x))) return true;
  // anders: geen ander woord uit de app (orkaan/orgaan) en, behalve bij namen, geen bestaand woord daarbuiten bij een
  // letter anders of twee omgedraaid (kurk/kruk, vlucht/vrucht, keizer/kiezer). Bij een letter erbij of eraf niet: dat zijn
  // vaak verbuigingen of zeldzame woorden (tiend, zede), en dan zou een gewone tikfout fout tellen.
  return !VAKWOORDEN.has(x)&&(naam||(x.length!==y.length?!ECHTPLUS.has(x):!ECHTWOORDEN.has(x))) }
// één letter anders, erbij of eraf (tikfout of klein spellingprobleem)
function bijnaGoed(a,b){ a=soepelTekst(normTekst(a)); b=soepelTekst(normTekst(b));   // trema's tellen niet als tikfout
  if(!a||!b||Math.abs(a.length-b.length)>1||a===b) return false;
  let i=0; while(i<a.length&&a[i]===b[i]) i++; return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)
    ||(a.length===b.length&&a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)) }   // twee letters omgedraaid (zoals Geschiedenis)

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
  const ld=LD[it.ld], a=ld.anders?ld.anders(it.v,it):null, t=a==null?'':typeof a==='string'?a:a.tekst;
  if(!ld.anders||t===ld.uitleg) return typeof document!=='undefined'&&document.querySelector('#qbody .modelsteun')?'':`<p>${ld.uitleg}</p>`;   // de regel staat al boven de vraag: niet twee keer dezelfde tekst (melding Engels 27-12; ook als anders = uitleg, keuring 16 r2)
  return `<p>${t}</p>`;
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

/* Keuzeletters (keuring 16, 27-12; gelijk in de zes motorvakken). Staan er losse letters in het plaatje (svg-tekst), in een
   tabelcel of in de keuzes zelf ("Toren C", "B", "Land A"), dan krijgen de keuzeknoppen cijfers, zodat knop A nooit "Toren C" is. */
function keuzeLabels(html, opties){
  /* Keuzeletters A-F botsen niet met letters die in de vraag of de keuzes al iets betekenen (keuring 16 punt 6, 27-12):
     een letter in de tekening of een tabel, "woord + losse letter" (Standpunt A, Tekst B, Land C, Spreker A, "A:"),
     of een keuze met een losse letter ("B, want", "Alleen A klopt"). Dan cijfers. Het Engelse lidwoord ("A dog") telt niet. */
  const h=String(html||''), kaal=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ');
  const los=/^\s*(?:[A-F]|(?![Vv]itamines?\s)[\p{L}]+\s+[A-F])\s*$/u;
  const naamLetter=/(?:^|[^\p{L}])(?![Vv]itamines?\s)[\p{L}]{3,}\s+[A-F](?![\p{L}\p{N}'’-])/u;
  const losInZin=/^\s*(?:[B-F]|A(?=\s*[,.:;)!?]|\s+(?:en|of|klopt|kloppen|is|zijn|want|heeft|zegt)\b))(?=\s*$|[\s,.:;)!?])/u;   // keuze begint met een losse letter
  const dubbelpunt=/(?:^|\s)[A-F]:/;
  if(/<svg[\s\S]*>\s*[A-F]\s*<\/text>/.test(h)) return '123456';
  if(/<t[dh][^>]*>\s*(?:[\p{L}]+\s+)?[A-F]\s*<\/t[dh]>/u.test(h)) return '123456';
  const tekst=kaal(h); if(naamLetter.test(tekst)||dubbelpunt.test(tekst)) return '123456';
  if(Array.isArray(opties)&&opties.some(o=>{ const t=kaal(o&&o.t!==undefined?o.t:o); return los.test(t)||losInZin.test(t)||naamLetter.test(t)||dubbelpunt.test(t) })) return '123456';
  return 'ABCDEF';
}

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
  if(it.trede===3||it.bron==='spiegel') foutenbank(it,(res.metHint||res.spelling)&&res.goed&&!res.woordvorm?Object.assign({},res,{goed:false,zeker:res.metHint?res.zeker1:false}):res);   // met hint of met een spelfout goed: komt later nog eens terug (27-12)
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
    zf:!!(basis.zf||zf), nodig:(basis.zf||zf)?3:(res.vormWeer&&!basis.keer?1:2), vormWeer:!!res.vormWeer, rij:0, na:0, keer:(basis.keer||0)+1, dueN:S.aantal+6+Math.floor(Math.random()*5), dueT:0, opgelost:false, t:nu, u:nu});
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
const fbOpen = () => Object.entries(S.fb).filter(([k,f])=>!f.opgelost&&LD[k]);
const ZF_NA_DAGEN = 7;
const fbNa = () => Object.entries(S.fb).filter(([k,f])=>f.opgelost&&f.na&&f.na<=Date.now()&&LD[k]);   // opgeloste Zeker-fouten waarvan de week om is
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
  // oefenen per thema (vanuit de computerkaart; intern heet de modus nog 'tijdvak'): alle leerdoelen van dat thema tot en met het eigen niveau, zwakste eerst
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
  {id:'zilver4',e:'🎯',naam:'Klaar voor de toets',uit:'Alle zes domeinen op zilver',test:()=>S.niv&&DOMEINEN.every(d=>domB(S.niv,d.id)>=80)},
  {id:'dip1',e:'🎓',naam:'Eerste diploma',uit:'Een niveautoets gehaald',test:()=>Object.keys(S.diplomas).length>=1},
  {id:'po',e:'🏅',naam:'Klaar voor de brugklas',uit:'Niveautoets van Niveau 6 gehaald: alles van de basisschool',test:()=>!!S.diplomas[6]},
  {id:'alle',e:'🏆',naam:'Digitaal vaardig',uit:'Niveautoets van Niveau 9 gehaald',oud:NIV_OPEN<9,test:()=>!!S.diplomas[9]}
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
// onderdelenwiel: taartpunten = onderdelen, ringen = niveau 1 (binnen) t/m 12 (buiten)
function wielSvg(dom,huidig){
  const subs=SUBDOMEINEN[dom]; const k=DOM[dom].k; const m=subs.length; const W=520,c=W/2, r0=48, dr=Math.floor(196/NIVEAUS.length), gap=3;
  let o='';
  subs.forEach((s,i)=>{
    const a0=i*360/m+gap/2, a1=(i+1)*360/m-gap/2;
    for(let n=1;n<=NIVEAUS.length;n++){
      const ri=r0+(n-1)*dr, ro=ri+dr-2; const b=subB(n,dom,s.id);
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

// ===== Digitaal op Niveau · de thema's en de vragenbank-motor =====
// Bron: SLO, Definitieve conceptkerndoelen burgerschap en digitale geletterdheid (juli 2025): po kerndoel 22-24, onderbouw vo 21-23.
// Zie BRONNEN.md. Zelfde motor als Burgerschap op Niveau (b0-themas.js daar); alleen de thema's, NIET_SAMEN en OOK_GOED zijn eigen.
// Elk thema hoort bij één domein (S, D, P, M, I, V) en loopt over een reeks niveaus (van-tot). Per niveau maakt de motor
// twee of drie leerdoelen: kennis, begrippen en (vanaf niveau 4) begrippen invullen. De rekenende vragen (robot op een rooster,
// programma's nalopen, tabellen, grafieken en bestandsgrootte) maakt b8-generatoren.js.
const TEKSTEN = [];   // (taal-app: leesteksten) hier niet gebruikt, wel verwacht door de controlescripts
const ODD = (a,n,r,uit=[]) => { const s=new Set(uit.map(x=>String(x).toLowerCase())); const o=[]; for(const x of r.shuffle(a)){ const k=String(x).toLowerCase(); if(!s.has(k)){ s.add(k); o.push(x) } if(o.length>=n) break } return o };
const Cap = s => /^één\b/.test(s)||s.startsWith('één ')?'Eén'+s.slice(3):s.charAt(0).toUpperCase()+s.slice(1);   // aan het begin van een zin: Eén (Taaladvies)
// blinde controle 15-12: begrippen die zo dicht bij elkaar liggen dat ze nooit samen als keuze of koppelpaar mogen staan
// (anders zijn er twee goede antwoorden)
const NIET_SAMEN = [['algoritme','stappenplan'],['algoritme','programma'],['app','programma'],['computer','laptop'],['computer','tablet'],['laptop','tablet'],['opdracht','stap'],
  ['bug','fout'],['bug','debuggen'],['wachtwoord','code'],['wachtwoord','wachtzin'],['router','wifi'],['server','cloud'],['gegevens','dataset'],['gegevens','tabel'],['tabel','kolom'],['tabel','rij'],['zoekmachine','zoekwoord'],
  ['bron','bronvermelding'],['auteursrecht','licentie'],['auteursrecht','portretrecht'],['licentie','Creative Commons'],['machinelearning','trainingsdata'],['machinelearning','neuraal netwerk'],['chatbot','taalmodel'],['chatbot','generatieve AI'],['taalmodel','generatieve AI'],
  ['privacy','persoonsgegevens'],['phishing','malware'],['malware','virus'],['malware','ransomware'],['virus','ransomware'],['cyberpesten','pesten'],['cyberpesten','online'],['schermtijd','hoe lang je kijkt of gamet'],['herhaling','lus'],['voorwaarde','als-dan'],
  ['prototype','ontwerp'],['ontwerp','schets'],['prototype','testversie'],['besturingssysteem','programma'],['besturingssysteem','app'],['hardware','processor'],['hardware','werkgeheugen'],['software','programma'],['software','app'],['bestand','map'],['IP-adres','domeinnaam'],['webadres','website'],['webadres','domeinnaam'],['algoritme','aanbevelingsalgoritme'],['profiel','digitale voetafdruk'],['functie','parameter'],['gemiddelde','mediaan'],['bias','trainingsdata'],['bias','vooroordeel'],['netwerk','internet'],['correlatie','oorzaak'],['trol','cyberpesten'],['nettiquette','respect'],
  // keuring 16 (23-12): twee verdedigbare antwoorden
  ['geheim','wachtwoord'],['trefwoord','zoekwoord'],['trainen','machinelearning'],['advertentie','reclame'],['melding','rapporteren'],['logische fout','bug'],['logische fout','debuggen'],['vraag','antwoord'],['hulp vragen','toestemming'],['plan','ontwerp'],['downloaden','uploaden'],['meer','minder'],['slot','wachtwoord'],['slot','inloggen'],['slot','uitloggen'],['slot','vergrendelen'],['slot','privé'],['plan','schets'],['opdracht','algoritme'],['opdracht','stappenplan'],['online identiteit','reputatie']];
const botst = (a,b) => NIET_SAMEN.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));
// bij zelf intypen ook goed (zelfde betekenis, zelfde beginletter)
const OOK_GOED = {'als-dan':['als dan','als...dan'],wifi:['wi-fi'],herhaling:['lus','herhalen','loop'],lus:['loop','herhaling'],machinelearning:['machine learning'],persoonsgegevens:['persoonsgegeven','persoonlijke gegevens'],
  cyberpesten:['online pesten'],'back-up':['backup','reservekopie'],debuggen:['debugging'],tweestapsverificatie:['tweestapsinlog','2FA','tweefactorauthenticatie','tweefactorverificatie','twee-staps-verificatie'],versleuteling:['encryptie'],bug:['programmeerfout'],
  cookie:['cookies'],zoekwoord:['zoekwoorden'],variabele:['variabelen'],algoritme:['algoritmes'],'digitale voetafdruk':['voetafdruk','digitaal spoor','digitale sporen'],syntaxfout:['syntaxisfout'],wachtzin:['wachtwoordzin'],'open source':['opensource'],'online identiteit':['online-identiteit'],bias:['vertekening'],cloud:['de cloud'],
  // ronde 27-12 (keuring 16): andere gewone woorden en woordvormen die bij dezelfde uitleg passen. Een woord dat al in de uitleg van de vraag
  // staat (vragenlijst, reclame, chip) of dat te ruim is (geheugen) staat er bewust niet bij.
  staafdiagram:['staafgrafiek','staafjesgrafiek'],lijngrafiek:['lijndiagram'],screenshot:['schermafbeelding','schermafdruk','screen shot'],trainen:['training'],herhalen:['herhaling'],
  'e-waste':['e-afval','elektronisch afval','elektronicaafval','elektronica-afval'],AI:['artificiële intelligentie','artificiele intelligentie','artificial intelligence','kunstmatige intelligentie','A.I.'],
  stroomschema:['stroomdiagram'],trainingsdata:['trainingsgegevens'],feitencheck:['factcheck','feitencontrole'],groepsapp:['groepschat'],spraakassistent:['stemassistent','slimme assistent'],
  'betalen met data':['betalen met gegevens','betalen met je gegevens','betalen met je data'],'omgekeerd zoeken':['omgekeerde zoekopdracht','omgekeerd zoeken met afbeelding','omgekeerd zoeken met een afbeelding','omgekeerd afbeeldingen zoeken'],
  extensie:['bestandsextensie'],megabyte:['MB'],browser:['webbrowser'],webadres:['websiteadres','internetadres','URL'],website:['site','webpagina'],link:['hyperlink'],datapakket:['pakket','pakketje'],
  'kopiëren':['kopie maken','een kopie maken','kopie'],filteren:['filter'],vergrendelen:['vergrendeling','vergrendelen van je scherm'],voorspelling:['voorspellen'],betrouwbaar:['betrouwbaarheid'],
  bronvermelding:['bronnen vermelden'],installeren:['installatie'],aanbeveling:['aanbevelen','suggestie'],decompositie:['decomponeren'],reactie:['reageren','comment'],uitvinding:['uitvinden'],actueel:['actualiteit'],
  virus:['computervirus'],blok:['codeblok'],'generatieve AI':['genAI'],gezichtsherkenning:['gezichten herkennen'],accu:['batterij','batterijen'],trol:['troll'],gegevens:['data'],invoer:['input'],uitvoer:['output'],
  processor:['CPU'],werkgeheugen:['RAM','RAM-geheugen'],besturingssysteem:['OS'],lettertype:['font'],dia:['slide'],auteursrecht:['copyright'],bijsnijden:['croppen'],gebeurtenis:['event'],melding:['notificatie','notificaties'],
  rapporteren:['melden'],auteur:['schrijver'],trefwoord:['kernwoord']};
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
// de woorden van een aantikvraag in willekeurige volgorde, zodat de plek niets verraadt
const begripKern = w => 'begrip '+w.toLowerCase();
// Waar gaat een gewone vraag over? Keuring 16 (23-12, r3): een vraag die een begrip toetst, krijgt dezelfde kern als dat begrip,
// zodat ze nooit samen in een ronde komen. Volgorde: vraag naar het begrip zelf ('Wat is een router?'), het begrip als antwoord,
// het begrip in het antwoord, het begrip in de vraag (het moeilijkste begrip eerst).
// ALGEMEEN = woorden die in veel vragen langskomen zonder dat de vraag erover gaat: die tellen alleen in de eerste twee gevallen.
const ALGEMEEN = new Set(['foto','app','naam','robot','ai','chatbot','filmpje','tekening','internet','programma','groep','meer','minder','stap','volgorde','maker','titel','kleur','opdracht','website','bestand','map','tellen','boek','vraag','antwoord','zoeken','plaatje','bron','kijken','online','samen','bericht','reactie','links','rechts','fout','bewaren','gegevens','tabel','scherm','vreemde','melding','lijst','ontwerp','megabyte','server','netwerk','rij','route','camera','geheim','slot','afspraak','online identiteit']);
const EIGEN_KERN = [[/op slot als je even wegloopt/,'begrip vergrendelen'],[/inclusief ontwerpen/,'inclusief ontwerpen'],
  [/phishingmail/,'begrip phishing'],[/lied\.mp3|foto\.jpg in foto\.mp3/,'begrip extensie'],[/boek dat niet bestaat/,'begrip hallucinatie'],[/plaatje van een dokter|voor sollicitaties leerde/,'begrip bias'],
  [/dingen die ze in het echt niet durven/,'begrip online disinhibitie'],[/online gepest\. wat bewaar/,'begrip screenshot'],[/onrustig als je je telefoon/,'begrip fomo'],[/slimme lamp van een bedrijf/,'begrip cloud'],
  [/meer ijs wordt verkocht/,'begrip correlatie'],[/protocollen nodig/,'begrip protocol'],[/vraag die je kunt tellen|twee kinderen tellen/,'begrip tellen'],[/waar zijn er minder/,'begrip minder'],
  [/waarvoor is een titel/,'begrip titel'],[/waarvoor is een map/,'begrip map'],[/welke route is het kortst/,'begrip route'],[/wat is de goede volgorde\?$|roer, doe meel/,'begrip volgorde'],[/vreemde (stuurt je|vertel)|niet aan een vreemde/,'begrip vreemde'],[/goed geheim woord/,'begrip geheim'],
  [/zet de maten van klein|welke rij loopt van klein/,'maten van bestanden'],[/zet de bestanden van klein|film een groter bestand/,'grootte van een film'],[/iets downloadt/,'begrip downloaden'],[/wat doet een factchecker/,'begrip zijwaarts lezen'],[/wat staat er in een tabel/,'begrip tabel'],[/waarvoor is een oplader/,'begrip opladen'],[/steeds dezelfde mening/,'begrip filterbubbel'],[/alleen waar of onwaar/,'begrip booleaanse waarde'],[/voor je een filmpje maakt|^je maakt een filmpje\. zet het/,'filmpje maken']];
const heeftWoord = (zin,w) => new RegExp('(^|[^\\p{L}\\p{N}])'+w.toLowerCase().replace(/[^\p{L}\p{N} -]/gu,'')+"(s|en|'s)?($|[^\\p{L}\\p{N}])",'u').test(zin);
function vraagKern(t,q){ const kaal=x=>String(x||'').replace(/<[^>]+>/g,'').toLowerCase(), v=kaal(q.vraag), g=kaal(q.goed);
  const eigen=EIGEN_KERN.find(([re])=>re.test(v)); if(eigen) return eigen[1];
  const zelf=g.replace(/^(met|naar|uit|in|op|bij) /,'').replace(/^(een|het|de|je|mijn) /,'').replace(/[.?!]$/,'');
  const lijst=t.begrippen.slice().sort((a,b)=>b[2]-a[2]||b[0].length-a[0].length), kies=f=>lijst.find(b=>f(b[0].toLowerCase()));
  const smal=w=>!ALGEMEEN.has(w), b=kies(w=>['','een ','het ','de ','je '].some(l=>['is','zijn','doet','betekent'].some(d=>v.startsWith(`wat ${d} ${l}${w}`)&&/^[ ?]/.test(v.slice(`wat ${d} ${l}${w}`.length)))))
    ||kies(w=>w===zelf)||kies(w=>smal(w)&&heeftWoord(g,w))||kies(w=>smal(w)&&heeftWoord(v,w));
  return b?begripKern(b[0]):undefined }
// de kern van een volgorde-, aantik- of verbetervraag; zie kern.js
const vormKern = (t,soort,x) => vraagKern(t,soort==='sab'?{vraag:sabMetStuk(x).fw,goed:x.juist}:{vraag:x.vraag,goed:''});
// andere uitleg na een fout antwoord: een voorbeeld of het verschil met een woord dat erop lijkt (b0b-voorbeelden.js); bij koppelen
// de voorbeelden van alle paren. Is er (nog) geen voorbeeld, zoals in het vo, dan de betekenis zelf.
const begripVoorbeeld = b => VOORBEELD[b[0]]||begripBetekent(b);
const begripAnders = (v,it) => it&&it.vorm==='koppel'&&it.paren ? it.paren.map(p=>`<b>${Cap(p[0])}</b>: ${VOORBEELD[p[0]]||metPunt(p[1])}`).join('<br>') : begripVoorbeeld(v.b);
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
        if(vo.length) v.vo=r.pick(vo); if(ti.length) v.ti=r.pick(ti); if(sa.length) v.sa=r.pick(sa); return v },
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
    // zoals Burgerschap (feedback eigenaar 25-12, eerst leren, dan oefenen): de uitleg vooraf toont precies de begrippen die dit niveau
    // vraagt (t.introPool), koppelen gebruikt alleen die begrippen, en de instaptoets van groep 3-8 vraagt geen begrippen
    const kpPool=bgPool.length>=3?bgPool:recentPool(bg,n);
    (t.introPool=t.introPool||{})[n]=bgPool.concat(kpPool.filter(x=>!bgPool.includes(x)));
    if(bg.length>=4&&(n<5||bgBuur.length>=2)) MC({id:`${t.id}.${n}b`,niv:n,dom:t.dom,sub:t.id,tv:t.nr,geenInstap:n<=6,naam:(n<=2?'Woorden: ':'Begrippen: ')+(/^(Internet)\b/.test(t.naam)?t.naam:t.naam.charAt(0).toLowerCase()+t.naam.slice(1)),flits:true,
      // twijfellijst 15-12 (Sander): alleen de begrippen noemen die op dit niveau echt gevraagd worden
      uitleg:(n<=2?'Woorden':'Begrippen')+' bij dit thema: '+kortLijst(bgPool)+'.',
      maak:r=>{ const b=r.pick(bgPool), ander=bg.filter(x=>x!==b&&!botst(x[0],b[0]));   // ronde 14-12: ook bij 2 of 3 overgebleven begrippen alleen die vragen (minder bijna-dubbel)
        // uitleg per foute keuze (verbeterronde 8): laat zien wat het verkeerd gekozen begrip wél betekent
        const uitPool=ander.filter(x=>bgPool.includes(x));
        return betekenisVorm(b,n,ander) ? {b,foutPool:uitPool.map(x=>Cap(x[1])),kern:begripKern(b[0]),vraag:`Wat betekent <b>${b[0]}</b>?`,goed:Cap(b[1]),fout:evenLang(ander.map(x=>Cap(x[1])),b[1].length,r),uitleg:`${Cap(b[0])}: ${metPunt(b[1])}`,
              ffb:Object.fromEntries(ander.map(x=>[Cap(x[1]),[`Dat is de uitleg bij ${x[0]}. Je zoekt ${b[0]}.`,'begrip']]))}
          : {b,foutPool:uitPool.map(x=>x[0]),kern:begripKern(b[0]),vraag:`${n<=2?'Welk woord hoort hierbij?':'Welk begrip past bij deze uitleg?'}<br><i>${metPunt(Cap(b[1]))}</i>`,goed:b[0],fout:evenLang(ander.map(x=>x[0]),b[0].length,r),uitleg:`${Cap(b[0])}: ${metPunt(b[1])}`,
              ffb:Object.fromEntries(ander.map(x=>[x[0],[begripBetekent(x),'begrip']]))} },
      // de eerste 3 keer oefenen, na de uitleg vooraf van precies dit niveau: kiezen uit 3 woorden van die uitleg; daarna uit 4
      gen:function(r){ const v=this.maak(r), oefen=typeof SES!=='undefined'&&SES&&SES.soort==='oefen'&&typeof S!=='undefined'&&S&&S.ld,
          gezien=oefen&&!!(S.intro||{})[t.id+'.g'+n], k=gezien&&(ldS(this.id).n||0)<3?2:3;
        let f=k===2?ODD(evenLang(v.foutPool,String(v.goed).length,r).slice(0,v.foutPool.length),k,r,[v.goed]):[];
        if(!(k===2&&f.length===1)&&f.length<k) f=f.concat(ODD(v.fout,k-f.length,r,[v.goed].concat(f)));
        v.fout=f; return v },
      koppel:(v,r)=>{ const ks=[]; for(const x of r.shuffle(kpPool)){ if(ks.length<4&&!ks.some(y=>botst(x[0],y[0]))) ks.push(x) } return {vraag:n<=2?'Wat hoort bij elkaar?':'Koppel elk begrip aan de goede uitleg.',paren:ks.map(x=>[x[0],Cap(x[1])])} },
      // bij koppelen gaat de uitleg over de paren zelf; het losse begrip van de andere vormen zat niet in de vraag
      goedUitleg:(v,it)=>it&&it.vorm==='koppel'?'':v.uitleg||'', anders:begripAnders});
    // zelf het begrip intypen (vanaf niveau 4): met de eerste letter als hulp; jonge leerlingen kiezen uit vier
    const tb=bg.filter(typbaar), tbAfl=recentPool(tb,n), tbUit=bgPool.filter(typbaar), tbPool=tbUit.length>=2?tbUit:tbAfl;   // vraagt alleen woorden uit de uitleg vooraf
    if(tbUit.length<2&&n>=4&&tb.length>=4) t.introPool[n]=t.introPool[n].concat(tbPool.filter(x=>!t.introPool[n].includes(x)));
    if(n>=4&&tb.length>=4) L({id:`${t.id}.${n}w`,niv:n,dom:t.dom,sub:t.id,tv:t.nr,geenInstap:n<=6,naam:'Begrippen invullen: '+(/^(Internet)\b/.test(t.naam)?t.naam:t.naam.charAt(0).toLowerCase()+t.naam.slice(1)),
      uitleg:'Begrippen bij dit thema: '+kortLijst(tbPool)+'.',
      // afleiders eerst uit dezelfde nieuwe begrippen (anders is het goede antwoord vaak het langste woord)
      gen:r=>{ const b=r.pick(tbPool), mag=x=>x!==b&&!botst(x[0],b[0]); let f=ODD(tbAfl.filter(mag).map(x=>x[0]),3,r,[b[0]]);
        if(f.length<3) f=f.concat(ODD(bg.filter(mag).map(x=>x[0]),3-f.length,r,[b[0]].concat(f))); return {b,fout:f,kern:begripKern(b[0])} },
      alt:v=>ookGoed(v.b[0]), anders:begripAnders,
      vraag:v=>`Welk begrip past bij deze uitleg?<br><i>${metPunt(Cap(v.b[1]))}</i><br><span class="zacht klein letterhint">Het begint met de letter <b>${v.b[0].charAt(0).toUpperCase()}</b>.</span>`,
      antw:v=>v.b[0],
      opties:v=>[[v.b[0],true]].concat(v.fout.map(f=>{ const x=bg.find(y=>y[0]===f); return [f,false,x?begripBetekent(x):'',x?'begrip':''] })),
      goedUitleg:v=>`${Cap(v.b[0])}: ${metPunt(v.b[1])}`});
  }
}

// ---------------- Digitale systemen (S) · po 22A, vo 21A ----------------
thema({id:'apparaten',dom:'S',naam:'Apparaten en onderdelen',ic:'💻',van:1,tot:9,kd:'po 22A · vo 21A',
  kern:['Een digitaal apparaat krijgt invoer, verwerkt die en geeft uitvoer.','Hardware kun je aanraken, zoals een scherm of een chip. Software zijn de programma\'s.','De processor voert de opdrachten uit. Het werkgeheugen houdt vast waar je nu mee bezig bent.','Een sensor meet iets in de omgeving, zoals licht, warmte of beweging.'],
  begrippen:[['muis','beweegt de pijl op het scherm',1],['toetsenbord','hiermee typ je letters',1],['scherm','hierop zie je beeld',1],['printer','zet iets op papier',1],
   ['opladen','stroom in de accu doen',2],['microfoon','vangt geluid op',2],['luidspreker','laat geluid horen',2],['camera','maakt foto\'s en filmpjes',2],
   ['invoer','alles wat je in een computer stopt',3],['uitvoer','alles wat een computer aan jou teruggeeft',3],['accu','levert stroom als de stekker er niet in zit',3],
   ['sensor','onderdeel dat warmte of licht meet',4],['hardware','alle onderdelen die je kunt aanraken',4],['software','de programma\'s die op een apparaat draaien',4],
   ['processor','de chip die alle opdrachten uitvoert',5],['werkgeheugen','bewaart tijdelijk waar je nu mee bezig bent',6],['besturingssysteem','regelt het apparaat en start andere programma\'s',6],
   ['actuator','onderdeel dat iets doet, zoals een motor of een lampje',7],['randapparaat','los apparaat dat je aansluit, zoals een koptelefoon',7],['embedded systeem','kleine computer die in een ander product is ingebouwd',8],['binair','met alleen nullen en enen',7]]});
thema({id:'bestanden',dom:'S',naam:'Bestanden en programma\'s',ic:'📁',van:1,tot:9,kd:'po 22A · vo 21A',
  kern:['Een bestand bewaar je, zoals een foto of een filmpje.','Mappen en duidelijke namen helpen om een bestand terug te vinden.','De extensie, zoals .jpg of .pdf, vertelt wat voor bestand het is.','Een back-up is een kopie op een andere plek. Zo ben je niets kwijt als een apparaat stukgaat.'],
  begrippen:[['naam','zo heet je werk',1,2],['foto','beeld van de camera',1,2],['liedje','muziek om te horen',1,2],['bewaren','houden voor later',1,2],
   ['opslaan','je werk bewaren',2],['app','een spelletje of programma op een telefoon',2],['map','plek om bestanden in te bewaren',2],['prullenbak','hier komt wat je weggooit',2],
   ['bestand','iets wat je bewaart, zoals een foto of een tekst',3],['kopiëren','iets precies hetzelfde nog een keer maken',3],['downloaden','iets van internet op je eigen apparaat zetten',3],['installeren','een app klaarzetten om te gebruiken',3],
   ['uploaden','iets van je eigen apparaat op internet zetten',4],['update','nieuwe versie van een app met verbeteringen',4],['back-up','kopie op een andere plek, voor als er iets misgaat',5],['extensie','de letters na de punt in de naam, zoals jpg',5],
   ['cloud','opslag op computers van een bedrijf, via internet',5],['megabyte','ongeveer een miljoen bytes',6],['zip-bestand','ingepakte verzameling die minder ruimte inneemt',7],['versiegeschiedenis','eerdere vormen van je document',7],
   ['compressie','iets kleiner maken zodat het minder ruimte kost',8],['open source','iedereen mag de code zien en aanpassen',8],['metadata','gegevens over een bestand, zoals datum en plaats van een foto',9]]});
thema({id:'netwerk',dom:'S',naam:'Internet en netwerken',ic:'🌐',van:3,tot:9,kd:'po 22A · vo 21A',
  kern:['Een netwerk is een groep apparaten die met elkaar verbonden zijn.','Internet verbindt netwerken over de hele wereld, vooral via kabels, ook onder de zee.','Een website staat op een server. Je browser vraagt de pagina op en laat hem zien.','Gegevens reizen in kleine pakketjes. Een router stuurt ze de goede kant op.'],
  begrippen:[['internet','computers en telefoons die met elkaar praten',3],['wifi','verbinding zonder draad met het kastje in huis',3],['website','pagina\'s die je op internet bekijkt',3],['browser','programma waarmee je pagina\'s op het web bekijkt',3],
   ['link','klik hierop en je gaat naar een andere pagina',3],['webadres','dit typ je bovenin om naar een site te gaan',4],['router','kastje dat apparaten thuis met internet verbindt',4],['netwerk','groep apparaten die gegevens met elkaar kunnen delen',5],
   ['server','computer die gegevens klaarzet voor andere computers',5],['bluetooth','verbinding zonder draad over een korte afstand',5],['datapakket','klein stukje van een bericht dat los over internet reist',6],['IP-adres','nummer waarmee een apparaat op internet te vinden is',7],
   ['domeinnaam','naam die je onthoudt in plaats van een nummer, zoals voorbeeld.nl',7],['DNS','zoekt bij een naam op internet het goede nummer',8],['bandbreedte','hoeveel gegevens er per seconde door een verbinding kunnen',8],['protocol','vaste afspraken over hoe apparaten gegevens uitwisselen',8],['datacenter','groot gebouw vol servers',7],['latentie','de vertraging tussen versturen en aankomen',9]]});

// ---------------- Data en AI (D) · po 22C, 22D, vo 21C, 21D ----------------
thema({id:'data',dom:'D',naam:'Gegevens verzamelen en lezen',ic:'📊',van:1,tot:9,kd:'po 22C · vo 21C',
  kern:['Data zijn gegevens, zoals getallen, woorden, foto\'s en metingen.','In een tabel of grafiek zie je sneller wat gegevens betekenen.','Een kleine of scheve groep geeft een verkeerd beeld van alle mensen.','Apps en websites verzamelen ook gegevens over jou.'],
  begrippen:[['meer','een groter aantal',1,2],['minder','een kleiner aantal',1,2],['evenveel','precies hetzelfde aantal',1,2],['groep','dingen bij elkaar',1,2],
   ['tellen','kijken hoeveel er zijn',2],['sorteren','bij elkaar leggen wat hetzelfde is',2],['turven','streepjes zetten bij het tellen',2],['tabel','lijst met rijen en kolommen',2],
   ['gegevens','dingen die je weet of meet, zoals leeftijd of lengte',3],['staafdiagram','grafiek met balken',3],['kolom','vakjes onder elkaar in een tabel',3],['rij','vakjes naast elkaar in een tabel',3],
   ['enquête','vragenlijst om te weten wat mensen vinden of doen',4],['lijngrafiek','laat zien hoe iets verandert in de tijd',4],['filteren','alleen laten zien wat aan een voorwaarde voldoet',5],['gemiddelde','alles optellen en delen door het aantal',5],
   ['dataset','grote verzameling gegevens over één onderwerp',6],['steekproef','klein deel van een groep dat je onderzoekt',6],['representatief','lijkt goed op de hele groep waar je iets over wilt zeggen',7],['mediaan','de middelste waarde als je alles op volgorde zet',7],
   ['uitschieter','waarde die ver van alle andere ligt',7],['correlatie','twee dingen veranderen samen, zonder dat de oorzaak vaststaat',8],['open data','gegevens die iedereen vrij mag gebruiken',8],['anonimiseren','alles weghalen waaraan je iemand herkent',9]]});
thema({id:'ai',dom:'D',naam:'Slimme computers (AI)',ic:'🧠',van:3,tot:9,kd:'po 22D · vo 21D',
  kern:['AI is software voor denktaken, zoals beelden herkennen of taal maken.','Veel AI leert patronen uit heel veel voorbeelden. Dat heet trainen.','AI begrijpt niet zoals een mens en kan overtuigend iets fouts zeggen. Controleer belangrijke antwoorden.','Zijn de voorbeelden scheef, dan zijn de uitkomsten dat ook. Dat heet bias.'],
  begrippen:[['AI','computers laten doen wat slim lijkt, zoals leren en herkennen',3],['spraakassistent','luistert naar je stem en geeft antwoord',3],['gezichtsherkenning','computer die ziet wie er op een foto staat',3],['chatbot','computer waarmee je kunt praten door te typen',3],['robot','machine die zelf taken kan doen',3],
   ['aanbeveling','tip van een app over wat je misschien leuk vindt',4],['trainen','een AI laten leren van heel veel voorbeelden',5],['patroon','iets wat steeds op dezelfde manier terugkomt',5],['prompt','de vraag of opdracht die je aan een chatbot geeft',5],
   ['trainingsdata','de voorbeelden waar een AI van leert',6],['deepfake','nepvideo of nepfoto gemaakt met kunstmatige intelligentie',6],['generatieve AI','maakt zelf nieuwe teksten, beelden of muziek',6],['bias','scheve uitkomsten doordat de voorbeelden niet eerlijk verdeeld zijn',7],['hallucinatie','een AI verzint iets en brengt het als feit',7],
   ['expertsysteem','werkt met regels die mensen zelf hebben ingevoerd',8],['machinelearning','de computer leert zelf patronen uit voorbeelden',8],['taalmodel','voorspelt steeds welk woord waarschijnlijk volgt',8],['neuraal netwerk','lagen van rekenpunten die samen patronen leren',9],['overfitting','het model kent de voorbeelden uit het hoofd en faalt bij nieuwe',9]]});

// ---------------- Programmeren (P) · po 23B, vo 22B ----------------
thema({id:'stappen',dom:'P',naam:'Stap voor stap',ic:'👣',van:1,tot:9,kd:'po 23B · vo 22B',
  kern:['Een algoritme is een precies stappenplan om een probleem op te lossen.','Een computer doet precies wat er staat, niet wat je bedoelt.','Splits een groot probleem in kleine stukken. Dat heet decompositie.','Vaak zijn er meer oplossingen. De ene is korter of sneller dan de andere.'],
  begrippen:[['stap','een ding dat je doet',1],['links','de kant van je linkerhand',1],['volgorde','wat eerst komt en wat daarna',1],['robot','machine die doet wat jij zegt',1],
   ['opdracht','één ding dat de robot moet doen',2],['rooster','vakjes naast en onder elkaar',2],['route','de weg van start naar eind',2],['fout','iets wat niet klopt',2],
   ['stappenplan','lijst met alles wat je na elkaar moet doen',3],['herhalen','hetzelfde nog een keer doen',3],['algoritme','een precies stappenplan om iets op te lossen',4],['patroon','iets wat steeds op dezelfde manier terugkomt',4],
   ['stroomschema','tekening van stappen en keuzes met pijlen',5],['decompositie','een groot probleem in kleine stukken verdelen',6],['abstractie','weglaten wat je niet nodig hebt',7],['pseudocode','programma in gewone taal, nog niet voor de computer',7],
   ['lineair zoeken','van voor naar achter elk item bekijken',8],['binair zoeken','steeds de helft van een gesorteerde lijst weggooien',8],['efficiëntie','een probleem oplossen met weinig stappen, tijd of geheugen',9]]});
thema({id:'code',dom:'P',naam:'Programmeren',ic:'🤖',van:3,tot:9,kd:'po 23B · vo 22B',
  kern:['Een programma is een algoritme in een taal die de computer kan uitvoeren.','Met een herhaling doe je iets vaker zonder het steeds opnieuw te schrijven.','Met als-dan-anders laat je het programma kiezen.','Een variabele onthoudt een waarde, zoals een score. Testen en fouten zoeken heet debuggen.'],
  begrippen:[['programma','opdrachten voor een computer achter elkaar',3],['blok','stukje code dat je kunt slepen en vastklikken',3],['herhaling','doet dezelfde opdracht een paar keer',3],['bug','fout in een programma',3],['testen','proberen of je programma doet wat je wilt',3],
   ['als-dan','laat de computer kiezen',4],['voorwaarde','moet waar zijn voordat iets gebeurt',4],['debuggen','fouten opsporen en verbeteren in code',4],['gebeurtenis','iets wat een programma start, zoals een klik',4],
   ['variabele','plek met een naam waarin je een waarde bewaart',5],['lus','stuk code dat steeds opnieuw wordt uitgevoerd',5],['functie','stukje code met een naam dat je vaker kunt gebruiken',7],['parameter','waarde die je meegeeft als je een stuk code aanroept',8],
   ['lijst','één naam met meerdere waarden op volgorde',7],['booleaanse waarde','iets wat alleen waar of onwaar kan zijn',7],['syntaxfout','typefout waardoor de computer de code niet kan lezen',7],['logische fout','de code draait, maar de uitkomst klopt niet',8],['commentaar','uitleg in de code die de computer overslaat',8],['modulo','geeft de rest van een deling',9]]});

// ---------------- Ontwerpen en maken (M) · po 23A, vo 22A ----------------
thema({id:'maken',dom:'M',naam:'Digitale dingen maken',ic:'🎨',van:1,tot:9,kd:'po 23A · vo 22A',
  kern:['Begin met de vraag: voor wie maak ik dit, en wat wil ik bereiken?','Je ontwerpt in rondes: bedenken, maken, testen en verbeteren.','Tekst, beeld en geluid van een ander mag je niet zomaar gebruiken. Daar geldt auteursrecht.','Een goed product is duidelijk. Ook mensen die slecht zien of horen kunnen het gebruiken.'],
  begrippen:[['tekening','beeld dat jij met je hand maakt',1,2],['gum','haalt een streep weg',1,2],['kleur','rood, geel of blauw',1,2],['plan','wat je eerst bedenkt',1,2],
   ['titel','naam boven je werk',2],['filmpje','beeld dat beweegt',2],['ontwerp','plan voor wat je gaat maken',2],['maker','persoon die iets bedacht heeft',2],
   ['dia','één pagina van een presentatie',3],['lettertype','hoe de tekens eruitzien, dik, dun of schuin',3],['feedback','tips en complimenten van een ander over je werk',3],['bijsnijden','de randen van een foto weghalen',3],
   ['doelgroep','de groep mensen voor wie een boodschap bedoeld is',4],['bronvermelding','erbij zetten van wie je iets hebt gebruikt',4],['auteursrecht','de maker bepaalt wat anderen met zijn werk mogen doen',5],['prototype','eerste proefversie om uit te proberen',5],['storyboard','stripverhaal dat laat zien hoe een film gaat lopen',5],
   ['contrast','verschil tussen licht en donker, zodat je tekst goed leest',6],['licentie','regels waaronder je werk van een ander mag gebruiken',6],['Creative Commons','makers geven vooraf toestemming voor hergebruik',7],['iteratie','één ronde van maken, testen en verbeteren',7],['programma van eisen','wat een product moet kunnen',7],
   ['portretrecht','jij mag meebeslissen over foto\'s van jou',8],['toegankelijkheid','iedereen kan het gebruiken, ook met een beperking',8],['citaatrecht','je mag een kort stukje overnemen om erover te schrijven, met de naam van de maker',9]]});

// ---------------- Informatie (I) · po 22B, vo 21B ----------------
thema({id:'zoeken',dom:'I',naam:'Zoeken en beoordelen',ic:'🔎',van:1,tot:9,kd:'po 22B · vo 21B',
  kern:['Bedenk eerst je vraag. Kies daarna een paar precieze zoekwoorden.','De bovenste zoekresultaten zijn niet altijd de beste. Soms zijn het advertenties.','Kijk bij een bron naar de maker, het doel, de datum en het bewijs.','Vergelijk altijd meer dan één bron voordat je iets gelooft of doorstuurt.'],
  begrippen:[['boek','blaadjes met tekst om te lezen',1,2],['antwoord','wat iemand op je vraag zegt',1,2],['nep','het lijkt waar, maar het klopt niet',1,2],['kijken','met je ogen iets zien',1,2],
   ['zoeken','iets proberen te vinden',2],['vraag','wat je wilt weten',2],['reclame','wil dat je iets koopt',2],['plaatje','beeld bij een tekst',2],
   ['zoekwoord','woord dat je intypt om iets te vinden',3],['zoekmachine','site die pagina\'s voor je vindt',3],['bron','waar informatie vandaan komt',3],['zoekresultaat','pagina in de lijst die je na het intypen krijgt',3],
   ['advertentie','vak met reclame waar een bedrijf voor betaalt',4],['betrouwbaar','je kunt erop rekenen dat het klopt',4],['trefwoord','kort woord dat precies zegt waar een tekst over gaat',4],['actueel','van nu, niet verouderd',5],['auteur','persoon die de tekst schreef',5],
   ['clickbait','pakkende kop om je te laten klikken',6],['omgekeerd zoeken','met een afbeelding opsporen waar die eerder stond',6],['feitencheck','onderzoek of een bewering klopt',6],['primaire bron','stuk uit de tijd zelf of van iemand die erbij was',7],['zijwaarts lezen','op andere sites kijken wat zij over deze site zeggen',7],
   ['bevestigingsvooroordeel','je gelooft sneller wat past bij wat je al vond',8],['zoekoperator','teken dat het zoeken preciezer maakt, zoals aanhalingstekens',8],['belangenverstrengeling','de maker heeft er zelf voordeel bij wat jij gelooft',9]]});

// ---------------- Veilig en samen (V) · po 24A-C, vo 23A-C ----------------
thema({id:'veilig',dom:'V',naam:'Veilig en privé',ic:'🔒',van:1,tot:9,kd:'po 24A · vo 23A',
  kern:['Een sterk wachtwoord is lang, uniek en geheim. Een wachtzin werkt goed.','Persoonsgegevens zijn gegevens over jou. Deel ze alleen als dat echt nodig is.','Nepberichten maken je bang of haastig, zodat je klikt. Stop, kijk en controleer.','Updates dichten gaten in de beveiliging. Een back-up redt je bestanden.'],
  begrippen:[['wachtwoord','jouw sleutel om in te loggen',1],['geheim','iets wat je niet mag doorvertellen',1,4],['vreemde','iemand die je niet kent',1,4],['hulp vragen','praten met een volwassene',1,4],['slot','zorgt dat iets dicht blijft',1,3],['afspraak','wat je samen hebt beslist',1,3],
   ['inloggen','binnenkomen met je naam en code',2],['uitloggen','je account weer dichtdoen',2],['privé','alleen voor jou, niet voor iedereen',2],['toestemming','iemand zegt tegen jou dat het mag',2],
   ['account','jouw eigen plek waar je inlogt',3],['persoonsgegevens','gegevens die over jou gaan, zoals naam, adres en foto',3],['virus','programma dat je apparaat kwaad doet',3],['privacy','jouw persoonlijke dingen blijven van jou',4],['vergrendelen','je apparaat op slot zetten als je even weg bent',4],
   ['phishing','oplichting via een nepbericht of nepsite om je wachtwoord of bankgegevens te stelen',5],['wachtzin','code van een paar losse woorden',5],['tweestapsverificatie','extra controle bij inloggen, bijvoorbeeld met een code op je telefoon',6],['cookie','bestandje waarmee een site jou herkent',6],['malware','schadelijke software, zoals een virus',7],
   ['AVG','Europese privacywet die je persoonsgegevens beschermt',7],['ransomware','gijzelt je bestanden tot je betaalt',8],['versleuteling','gegevens zo omzetten dat je ze zonder sleutel niet kunt lezen',8],['datalek','gegevens komen terecht bij mensen die ze niet mogen hebben',7],['dataminimalisatie','alleen verzamelen wat echt nodig is',9]]});
thema({id:'samen',dom:'V',naam:'Jij en de ander online',ic:'💬',van:1,tot:9,kd:'po 24B · vo 23B',
  kern:['Achter elk scherm zit een mens. Schrijf niets wat je niet hardop zou zeggen.','Vraag toestemming voordat je een foto van iemand anders deelt.','Schermen zijn handig en leuk, maar je lijf heeft ook slaap en beweging nodig.','Wat je online laat zien, vormt het beeld dat anderen van je hebben.'],
  begrippen:[['aardig','lief zijn voor een ander',1,4],['pauze','even stoppen en uitrusten',1,4],['bericht','iets wat je stuurt',1,4],['samen','niet alleen',1,4],
   ['online','bezig op internet',2],['schermtijd','hoe lang je kijkt of gamet',2],['delen','iets online zetten zodat anderen het zien',2],['emoji','klein gezichtje in een appje',2],
   ['reactie','wat je onder een filmpje of foto schrijft',3],['blokkeren','zorgen dat iemand je niets meer kan sturen',3],['groepsapp','gesprek op je telefoon met meer mensen tegelijk',3],['melding','geluid of tekstje dat zegt dat er iets nieuws is',3],
   ['cyberpesten','pesten via internet, apps of sociale media',4],['rapporteren','aan de app laten weten dat iets niet mag',4],['online identiteit','zo laat jij op internet zien wie je bent',5],['digitale voetafdruk','alle sporen die je online achterlaat',5],['screenshot','foto van wat er op je scherm staat',6],
   ['sexting','het versturen van seksueel getinte berichten of beelden',7],['fomo','bang zijn iets te missen als je niet kijkt',7],['trol','iemand die online expres ruzie of verwarring zaait',6],['online disinhibitie','achter een scherm durf je meer dan in het echt',8],['digitale balans','bewust kiezen wanneer je wel en niet op een scherm zit',7],['reputatie','hoe anderen over je denken',8]]});
thema({id:'wereld',dom:'V',naam:'Techniek en samenleving',ic:'🌍',van:3,tot:9,kd:'po 24C · vo 23C',
  kern:['Techniek verandert hoe mensen leven, leren en werken. Mensen bepalen ook hoe techniek wordt gemaakt.','Veel gratis apps verdienen aan reclame, gegevens en jouw aandacht.','Niet iedereen kan even makkelijk meedoen met digitale techniek.','Apparaten en datacenters kosten grondstoffen, water en stroom.'],
  begrippen:[['uitvinding','iets nieuws dat iemand heeft bedacht',3],['slim apparaat','ding in huis dat met internet verbonden is',3],['betalen met data','een app is gratis, maar verzamelt gegevens over jou',4],['e-waste','oude apparaten en kapotte elektronica',4],['voorspelling','wat je denkt dat er gaat gebeuren',3],['automatisch','het gaat vanzelf, zonder dat iemand iets doet',3],
   ['algoritme','een precies stappenplan, bijvoorbeeld om te kiezen welke video je ziet',5],['digitale kloof','verschil tussen mensen die wel en niet goed kunnen meedoen online',6],['verdienmodel','de manier waarop een bedrijf aan zijn inkomsten komt',6],['aandachtseconomie','bedrijven verdienen aan hoe lang jij blijft kijken',7],
   ['dark pattern','ontwerp dat je stiekem laat kiezen wat goed is voor het bedrijf',8],['filterbubbel','je ziet online vooral informatie die past bij wat je al denkt',7],['big tech','de grootste internetbedrijven van de wereld',8],['AI-verordening','Europese wet met regels voor slimme systemen, strenger bij meer risico',9],['digitale soevereiniteit','als land of regio niet te afhankelijk zijn van techniek van anderen',9],['DSA','Europese wet met regels voor onlineplatforms, zoals tegen illegale inhoud',9]]});

// ===== Andere uitleg bij de begrippen van groep 3 tot en met 8 =====
// Na een fout antwoord op een begripsvraag krijgt de leerling een voorbeeld, of het verschil met een woord dat erop lijkt
// (kwaliteitsronde 28-12: eerst stond er alleen een lijst met woorden). Regel: begrip | uitleg.
// Zinslengte volgens de leesnorm van het niveau waarop het begrip voor het eerst gevraagd wordt.
const VOORBEELD = Object.fromEntries(`
muis | Je schuift de muis. De pijl schuift mee.
toetsenbord | Druk op de A. Dan komt er een a.
scherm | Kijk naar een tablet. Het beeld zit op het scherm.
printer | Jij maakt een tekening. De printer zet hem op papier.
opladen | De tablet is leeg. Je doet de stekker erin.
microfoon | Jij praat. De microfoon hoort je stem.
luidspreker | Je zet muziek aan. De luidspreker laat hem horen.
camera | Je drukt op de knop. De camera maakt een foto.
invoer | Jij typt of praat: dat gaat de computer in. Uitvoer komt er juist uit.
uitvoer | Je ziet beeld of hoort geluid: dat komt uit de computer. Invoer gaat er juist in.
accu | Je loopt met je tablet door het huis. De stroom komt dan uit de accu.
sensor | De straatlamp gaat aan als het donker wordt. Een sensor meet het licht.
hardware | Een scherm kun je vastpakken: hardware. Een spel kun je niet vastpakken: software.
software | Een tekenprogramma is software. De tablet waar het op staat, is hardware.
processor | Jij klikt, en de processor rekent uit wat er moet gebeuren. Hij is het rekenwonder van het apparaat.
werkgeheugen | Het werkgeheugen lijkt op je bureau: daar ligt waar je nu mee werkt. De opslag lijkt op een kast.
besturingssysteem | Zet je een laptop aan, dan start eerst het besturingssysteem. Pas daarna kun je een spel openen.
naam | Je maakt een werkje. Je noemt het Kat. Dat is de naam.
foto | Je maakt een beeld van je hond. Dat is een foto.
liedje | Je zingt mee met een liedje. Je hoort het.
bewaren | Je tekening is af. Morgen wil je hem weer zien. Dan bewaar je hem.
opslaan | Je verhaal is nog niet af. Sla het op. Morgen ga je verder.
app | Je tikt op een plaatje. Dan start de app.
map | De map heet Dieren. Daarin zitten foto's van dieren.
prullenbak | Een foto is mislukt. Je sleept hem naar de prullenbak.
bestand | Eén foto is één bestand. In een map passen veel bestanden.
kopiëren | Je kopieert een foto. Nu heb je er twee. Verplaats je hem, dan heb je er één.
downloaden | Je haalt een plaatje van een website naar je tablet. Het gaat dus naar jou toe.
installeren | Eerst haal je een spel op. Daarna zet de tablet het klaar. Dan pas kun je spelen.
uploaden | Je zet een filmpje op een website. Het gaat van jou weg. Bij downloaden komt het naar je toe.
update | Je spel had een fout. Na de update is de fout weg.
back-up | Je tablet valt in het water. Je foto's staan ook op een schijf thuis. Die kopie is je back-up.
extensie | In hond.jpg is jpg de extensie. Daaraan zie je dat het een foto is.
cloud | Je begint op school aan een werkstuk en gaat thuis verder op een andere computer. Dat kan via de cloud.
megabyte | Een foto is vaak een paar megabyte groot. Een film is veel groter: die meet je in gigabytes.
internet | Je stuurt een foto naar oma in een ander land. Dat gaat via internet.
wifi | Wifi is het stukje zonder draad in huis. Internet gaat de hele wereld over.
website | De dierentuin heeft een website. Daar lees je wanneer hij open is.
browser | Eerst open je de browser. Daarin bekijk je de website.
link | Je tikt op een blauw woord. Dan opent er een andere pagina.
webadres | Je typt www.voorbeeld.nl. Dan opent die ene site.
router | De tablet praat met de router. De router geeft het door aan internet.
netwerk | Op school kunnen alle laptops bij dezelfde printer. Ze zitten samen in één netwerk.
server | Jij opent een website. Je laptop vraagt de pagina, en de server stuurt hem op.
bluetooth | Je oortjes krijgen muziek van je telefoon via bluetooth. Loop je te ver weg, dan stopt het.
datapakket | Een foto wordt in stukjes geknipt voordat hij op reis gaat. Elk stukje is een datapakket.
meer | Ik heb 5 knikkers. Jij hebt 3 knikkers. Ik heb er meer.
minder | Ik heb 2 koekjes. Jij hebt 4 koekjes. Ik heb er minder.
evenveel | Ik heb 3 blokken. Jij hebt 3 blokken. Dat is evenveel.
groep | Alle rode blokken liggen bij elkaar. Dat is een groep.
tellen | Je wijst elk blok aan. Je zegt: 1, 2, 3.
sorteren | Rode blokken links. Blauwe blokken rechts. Dat is sorteren.
turven | Je ziet een auto. Je zet een streepje. Nog een auto? Nog een streepje.
tabel | Links staan de dieren. Rechts staat hoeveel er zijn.
gegevens | Juf meet hoe lang iedereen is. Die getallen zijn gegevens.
staafdiagram | Er zijn 8 katten en 3 honden. De balk van de katten is hoger.
kolom | Een kolom loopt van boven naar beneden. Een rij loopt van links naar rechts.
rij | Een rij loopt van links naar rechts. Een kolom loopt van boven naar beneden.
enquête | Je vraagt aan elke klasgenoot: wat is je lievelingssport? Iedereen krijgt dezelfde vraag.
lijngrafiek | Je meet elke dag hoe lang een plant is. De lijn gaat steeds verder omhoog.
filteren | In een webwinkel kies je alleen rode truien. De andere truien verdwijnen even van je scherm.
gemiddelde | Drie kinderen hebben 2, 3 en 4 snoepjes. Samen is dat 9, en 9 gedeeld door 3 is 3.
dataset | Een weerstation bewaart elke dag de temperatuur. Alle metingen van tien jaar vormen samen een dataset.
steekproef | De soep proef je met één lepel, je eet niet de hele pan leeg. Zo vraag je ook niet iedereen iets.
AI | Je praat, en de computer schrijft op wat je zegt. Dat is AI.
spraakassistent | Je vraagt hardop hoe warm het is. De telefoon zegt het antwoord.
gezichtsherkenning | Je kijkt naar je telefoon. Hij ziet dat jij het bent en gaat open.
chatbot | Je typt een vraag. Er komt meteen een antwoord, maar er zit geen mens achter.
robot | Een robot kan stofzuigen. Hij doet precies wat hij moet doen.
aanbeveling | Je keek een filmpje over paarden. Nu krijg je de tip om er nog een te kijken.
trainen | Een AI krijgt duizenden foto's van katten te zien. Daarna herkent hij ook een nieuwe kat.
patroon | Rood, blauw, rood, blauw. Je weet wat er nu komt: rood. Dat is een patroon.
prompt | Je typt: schrijf een gedicht over een egel. Dat is de prompt. Het gedicht is het antwoord.
trainingsdata | Een AI leerde van foto's van honden. Die foto's zijn de trainingsdata, het leren zelf heet trainen.
deepfake | Je ziet een bekende zangeres iets raars zeggen, maar ze heeft het nooit gezegd. De video is nep.
generatieve AI | Je vraagt om een plaatje van een blauwe olifant en je krijgt een nieuw plaatje. Zoeken vindt juist iets wat er al was.
stap | Je pakt je tandenborstel. Dat is één stap.
links | Doe je linkerhand omhoog. Die kant is links.
volgorde | Eerst je sok. Dan je schoen. Dat is de volgorde.
opdracht | Je zegt: ga vooruit. Dat is één opdracht.
rooster | Een dambord heeft vakjes. Dat lijkt op een rooster.
route | Je loopt van huis naar school. Dat is je route.
fout | De robot moest naar links. Hij ging naar rechts. Dat is een fout.
stappenplan | Eerst water koken. Dan thee erin. Dan wachten. Dat is een stappenplan.
herhalen | Je springt, springt en springt. Je zegt: herhaal 3 keer springen.
algoritme | Een recept zegt precies wat je na elkaar doet. Een algoritme doet dat ook.
stroomschema | In een ruit staat: regent het? De pijl bij ja gaat naar je paraplu, de pijl bij nee naar buiten.
decompositie | Een feest regelen is veel werk. Je knipt het op: eten, muziek en versiering.
programma | Vooruit, vooruit, draai. Die opdrachten samen zijn een programma.
blok | Je sleept een blok met: loop 10 stappen. De kat loopt dan 10 stappen.
herhaling | Zonder herhaling schrijf je vier keer: spring. Met herhaling schrijf je het één keer.
bug | De kat moet springen, maar hij valt. Er zit een bug in de code.
testen | Je drukt op start en kijkt goed. Doet de kat wat jij wilt?
als-dan | Als je de muur raakt, dan stopt de kat. Raak je niets, dan loopt hij door.
voorwaarde | Als het regent, dan pak ik een jas. Het stukje 'het regent' is de voorwaarde.
debuggen | De bug is de fout. Debuggen is zoeken waar de fout zit en hem oplossen.
gebeurtenis | Je klikt op de vlag en het spel start. De klik is de gebeurtenis.
variabele | In een spel staat: punten = 3. Pak je een ster, dan wordt punten 4.
lus | Een spel kijkt steeds opnieuw of je op een toets drukt. Dat doet het met een lus.
tekening | Je pakt een potlood. Je maakt een huis. Dat is een tekening.
gum | Een streep is fout. Je veegt hem weg met de gum.
kleur | Een banaan is geel. Geel is een kleur.
plan | Je wilt een hut maken. Je denkt eerst na. Dat is je plan.
titel | Je verhaal gaat over een beer. Erboven staat: De beer.
filmpje | Een foto staat stil. Een filmpje beweegt.
ontwerp | Je tekent eerst je hut. Daarna bouw je hem.
maker | Sem maakt een lied. Sem is de maker.
dia | Je houdt een spreekbeurt. Bij elk stukje laat je een nieuwe dia zien.
lettertype | Je schrijft hoi met dikke letters. Daarna met krullen. Het woord blijft gelijk.
feedback | Een klasgenoot zegt: mooi, maar maak de letters groter. Daar kun je iets mee.
bijsnijden | Aan de rand van je foto staat een prullenbak. Die knip je eraf.
doelgroep | Een spel voor kleuters heeft grote plaatjes. Kleuters zijn de doelgroep.
bronvermelding | Onder de foto schrijf je wie hem gemaakt heeft. Zo weet iedereen het.
auteursrecht | Jij maakt een tekening. Een ander mag hem niet zomaar op een T-shirt zetten.
prototype | Je maakt een app eerst van papier. Een klasgenoot tikt op de getekende knoppen, en jij kijkt wat er misgaat.
storyboard | Je tekent in vakjes wat er in je film gebeurt. Daarna ga je pas filmen.
contrast | Gele letters op wit lees je slecht. Zwarte letters op wit lees je goed.
licentie | Bij een foto staat: gebruiken mag, als je mijn naam erbij zet. Dat is een licentie.
boek | Je slaat een blad om. Dan lees je verder.
antwoord | Jij vraagt: hoe laat is het? Papa zegt: vier uur.
nep | Een plastic appel lijkt echt. Je kunt hem niet eten.
kijken | Je ziet een vogel. Je kijkt met je ogen.
zoeken | Je bent je schoen kwijt. Je kijkt overal.
vraag | Je wilt iets weten. Je zegt: waarom regent het?
reclame | Je ziet een filmpje over snoep. De winkel wil dat jij het koopt.
plaatje | In je boek staat een hond. Dat is een plaatje.
zoekwoord | Een zoekwoord typ jij in. Een zoekresultaat krijg je terug.
zoekmachine | Je typt een woord. De zoekmachine laat pagina's zien die erbij passen.
bron | Je leest in een boek dat een spin acht poten heeft. Dat boek is je bron.
zoekresultaat | Een zoekresultaat krijg je terug. Een zoekwoord typ jij in.
advertentie | Boven een lijst staat soms: gesponsord. Daar heeft een bedrijf voor betaald.
betrouwbaar | Het weer zoek je op bij een weerstation. Die mensen meten het echt.
trefwoord | Een tekst gaat over bijen en honing. Dan zijn bijen en honing goede trefwoorden.
actueel | Het weerbericht van vandaag is actueel. Aan dat van vorige week heb je niets meer.
auteur | Onder een artikel staat: door Noor. Noor is de auteur. De site is alleen de plek waar het staat.
clickbait | Een kop zegt: dit raad je NOOIT! De tekst zelf valt tegen, maar je hebt al geklikt.
omgekeerd zoeken | Normaal typ je woorden en vind je foto's. Nu geef je een foto en vind je de plekken waar hij staat.
feitencheck | Iemand zegt dat haaien nooit ziek worden. Je zoekt het na bij twee goede bronnen.
wachtwoord | Een deur gaat open met een sleutel. Je spel gaat open met je wachtwoord.
geheim | Je wachtwoord vertel je niet door. Dat is geheim.
vreemde | Je kent die man niet. Hij is een vreemde.
hulp vragen | Je schrikt van een filmpje. Je gaat naar papa, mama of de juf.
slot | Je fiets staat op slot. Niemand kan ermee weg.
afspraak | Samen zeg je: om vijf uur gaat de tablet uit.
inloggen | Je wilt een spel in. Je typt je naam en code.
uitloggen | Je bent klaar op school. Je gaat uit je account.
privé | Je dagboek is privé. Een poster is voor iedereen.
toestemming | Je vraagt: mag ik een foto van je maken? Lena zegt ja.
account | Je logt in en ziet jouw punten. Een ander kind ziet zijn eigen punten.
persoonsgegevens | Je naam en je adres horen bij jou. De kleur van de lucht hoort bij niemand.
virus | Je opent een vreemd bestand. Daarna doet je laptop raar. Het kan een virus zijn.
privacy | Niemand leest jouw dagboek zonder te vragen. Zo is het ook met je berichten.
vergrendelen | Je loopt even weg en zet het scherm op slot. Uitloggen is anders: dan sluit je je account.
phishing | Een bericht zegt dat je snel moet inloggen bij je bank. De site is nep en pikt je wachtwoord.
wachtzin | Een wachtwoord kan één woord zijn. Een wachtzin is langer, zoals maan-kaas-fiets-boom.
tweestapsverificatie | Een dief weet je wachtwoord. Hij komt toch niet binnen, want hij heeft de code op je telefoon niet.
cookie | Je zet iets in een winkelmandje. Morgen zit het er nog in, want een cookie heeft het onthouden.
aardig | Je zegt: wat een mooie tekening! Dat is aardig.
pauze | Je speelt al lang. Je legt de tablet weg. Dat is pauze.
bericht | Je stuurt oma: ik kom eraan! Dat is een bericht.
samen | Jij speelt met Finn. Jullie spelen samen.
online | Je kijkt een filmpje op internet. Dan ben je online.
schermtijd | Je gamet van vier tot vijf. Dat is een uur.
delen | Je zet een foto in de groep. Nu ziet iedereen hem.
emoji | Je bent blij. Je stuurt een lachend gezichtje.
reactie | Eva zet een foto online. Jij schrijft eronder: wat leuk!
blokkeren | Iemand stuurt steeds gemene berichten. Je blokkeert hem. Nu komt er niets meer.
groepsapp | De hele klas zit in één gesprek. Jij stuurt iets en iedereen leest het.
melding | Je telefoon doet ping. Er is een nieuw bericht.
cyberpesten | Een kind krijgt elke dag gemene berichten op zijn telefoon. Eén keer ruzie is geen pesten.
rapporteren | Bij blokkeren zie jij het niet meer. Bij rapporteren kijkt de app of het weg moet.
online identiteit | Je kiest een naam, een plaatje en wat je plaatst. Zo leren anderen je online kennen.
digitale voetafdruk | Loop door nat zand en je laat sporen achter. Online doe je dat met elke zoekvraag en elke reactie.
screenshot | Iemand stuurt je een gemeen bericht. Je maakt een foto van je scherm, zodat je het kunt laten zien.
trol | Iemand schrijft onder elk filmpje iets gemeens, alleen om anderen boos te maken. Reageer niet, want dat wil hij juist.
uitvinding | Eerst was er geen fiets. Toen bedacht iemand hem. De fiets is een uitvinding.
slim apparaat | Je zet de lamp uit met een telefoon. Een gewone lamp kan dat niet.
betalen met data | Je betaalt geen geld voor een spel. Het spel onthoudt wel wat je doet en waar je bent.
e-waste | Een kapotte telefoon hoort niet in de prullenbak. Er zitten stoffen in die je opnieuw kunt gebruiken.
voorspelling | De lucht is donker. Je denkt: het gaat regenen. Dat is een voorspelling.
automatisch | De schuifdeur gaat open als je komt. Je hoeft niets te doen.
digitale kloof | De een regelt alles met een telefoon. De ander heeft er geen, of weet niet hoe het moet.
verdienmodel | Een gratis spel laat reclame zien. Het bedrijf krijgt geld van de adverteerder, niet van jou.
`.split('\n').map(x=>x.split('|').map(y=>y.trim())).filter(x=>x[1]));

// ===== Domein S · Digitale systemen (po 22A, vo 21A) =====
// 'niveau | vraag | goed | fout § uitleg bij deze keuze § denkfout | ... | uitleg' (zie b0-themas.js)
vragen('apparaten',`
1 | Waarmee typ je letters? | Met het toetsenbord | Met de luidspreker § Uit de luidspreker komt geluid. | Met de oplader § De oplader geeft stroom. | Met de printer § De printer zet iets op papier. | Op het toetsenbord staan alle letters.
1 | Waar kijk je naar bij een tablet? | Naar het scherm | Naar de oplader § De oplader geeft alleen stroom. | Naar de stekker § De stekker gaat in de muur. | Naar de koptelefoon § Daar luister je mee. | Op het scherm zie je beeld.
1 | De tablet is leeg. Wat doe je? | Ik laad hem op | Ik schud hem hard § Schudden geeft geen stroom. | Ik maak hem nat § Water maakt een tablet stuk. | Ik leg hem in de zon § Van te veel zon wordt hij te heet. | Een lege tablet heeft stroom nodig.
1 | Waarmee maak je een foto? | Met de camera | Met het toetsenbord § Daar typ je letters mee. | Met de luidspreker § Daar komt geluid uit. | Met de oplader § Die geeft stroom. | De camera maakt foto's.
1 | Waar komt geluid uit? | Uit de luidspreker | Uit de camera § De camera maakt foto's. | Uit het toetsenbord § Daar typ je mee. | Uit de muismat § Daar ligt de muis op. | De luidspreker laat geluid horen.
1 | Wat is ook een computer? | Een telefoon | Een potlood § Een potlood werkt zonder stroom. | Een kussen § In een kussen zit geen computer. | Een boterham § Die kun je opeten. | Een telefoon is een kleine computer.
1 | Je tikt op een plaatje. Wat doet de tablet? | Hij laat iets anders zien | Hij gaat altijd stuk § Van tikken gaat hij niet stuk. | Hij wordt boos op jou § Een tablet heeft geen gevoel. | Hij loopt van tafel § Een tablet kan niet lopen. | Jij doet iets. De tablet doet iets terug.
1 | Wat doet een printer? | Hij zet iets op papier | Hij speelt een liedje § Dat doet een luidspreker. | Hij maakt een foto van jou § Dat doet een camera. | Hij laadt de tablet op § Dat doet een oplader. | Uit de printer komt papier.
1 | Waarmee beweeg je de pijl op het scherm? | Met de muis | Met de printer § De printer zet iets op papier. | Met de luidspreker § Daar komt geluid uit. | Met de microfoon § Daar praat je in. | Schuif de muis en de pijl schuift mee.
1 | Waar praat je in? | In de microfoon | In de camera § De camera ziet jou. | In de printer § De printer zet iets op papier. | In het toetsenbord § Daar typ je op. | De microfoon hoort jouw stem.
1 | Mag er water op een laptop? | Nee, dan gaat hij stuk | Ja, dan wordt hij schoon § Water maakt hem juist stuk. | Ja, dan is hij sneller vol § Hij heeft stroom nodig, geen water. | Ja, een laptop heeft dorst § Een laptop drinkt niet. | Houd drinken ver van een laptop.
1 | Je bent klaar met de tablet. Wat doe je? | Ik zet hem uit | Ik gooi hem op de grond § Dan gaat hij stuk. | Ik laat hem buiten liggen § Buiten kan hij nat worden. | Ik leg hem bij het bad § Water maakt hem stuk. | Zet hem uit en leg hem veilig weg.
2 | Waarvoor is een oplader? | Om stroom te geven | Om geluid te maken § Dat doet een luidspreker. | Om letters mee te typen § Dat doe je met een toetsenbord. | Om foto's te bewaren § Dat gebeurt in de tablet. | De oplader vult de accu met stroom.
2 | Welk ding heeft een computer erin? | Een slimme wasmachine | Een houten blokkendoos § Daar zit geen stroom in. | Een gewone wollen sjaal § Een sjaal werkt zonder stroom. | Een papieren prentenboek § Een boek van papier heeft geen computer. | In veel apparaten zit een kleine computer.
2 | Het geluid staat te hard. Wat doe je? | Ik zet het zachter | Ik zet het scherm lichter § Dan verandert het beeld, niet het geluid. | Ik haal de camera weg § De camera maakt geen geluid. | Ik typ heel zachtjes § Het geluid komt uit de luidspreker. | Met de geluidsknop maak je het zachter.
2 | De app doet niets meer. Wat probeer je eerst? | De app opnieuw openen | De tablet laten vallen § Dan gaat hij juist stuk. | Een nieuwe tablet kopen § Vaak helpt opnieuw openen al. | Heel hard op het scherm slaan § Daar kan het scherm van breken. | Sluit de app en open hem opnieuw. Vaak helpt dat.
2 | Wat doet een touchscreen? | Het voelt je vinger | Het ruikt je vinger § Een scherm kan niet ruiken. | Het hoort je vinger § Geluid horen doet een microfoon. | Het verft je vinger § Er komt geen verf uit. | Een touchscreen voelt waar jij tikt.
3 | Je praat tegen een tablet. Wat is dat? | Invoer | Uitvoer § Uitvoer komt juist uit de tablet. | Een back-up § Dat is een kopie van je werk. | Een update § Dat is een nieuwe versie. | Alles wat je erin stopt, is invoer. Praten ook.
3 | Wat is uitvoer? | Beeld op het scherm | Typen op het toetsenbord § Typen gaat de computer in. Dat is invoer. | Klikken met de muis § Klikken gaat de computer in. Dat is invoer. | Praten in de microfoon § Je stem gaat de computer in. Dat is invoer. | Uitvoer is wat de computer aan jou teruggeeft.
3 | Waarom heeft een laptop een accu? | Dan werkt hij ook zonder stekker | Dan wordt het scherm veel groter § De accu verandert het scherm niet. | Dan kan hij foto's afdrukken § Dat doet een printer. | Dan heb je altijd internet § Een accu geeft stroom, geen internet. | De accu bewaart stroom voor later.
3 | Een deur gaat vanzelf open als jij komt. Hoe kan dat? | Hij meet dat jij er bent | Hij kent jouw naam § De deur weet niet wie jij bent. | Hij hoort wat je denkt § Denken kan een deur niet horen. | Hij gaat elke minuut open § Hij gaat open als er iemand komt. | Een sensor merkt dat er iemand voor de deur staat. § stap
4 | Welk onderdeel is een sensor? | Een lichtmeter | Een beeldscherm § Een beeldscherm laat iets zien. Het meet niets. | Een luidspreker § Een luidspreker maakt geluid. Hij meet niets. | Een ledlampje § Een lampje geeft licht. Het meet niets. | Een sensor meet iets, zoals hoeveel licht er is.
4 | Wat is software? | Een tekenprogramma | Een draadloze muis § Een muis kun je aanraken. Dat is hardware. | Een los toetsenbord § Dit kun je aanraken. Dat is hardware. | Een beeldscherm § Een scherm kun je aanraken. Dat is hardware. | Software zijn programma's. Hardware kun je vastpakken.
4 | Wat is de goede volgorde in een computer? | Invoer, verwerken, uitvoer | Uitvoer, invoer, verwerken § Er komt pas iets uit als er iets in is gegaan. § stap | Verwerken, uitvoer, invoer § Zonder invoer valt er niets te verwerken. § stap | Invoer, uitvoer, verwerken § De computer verwerkt eerst, daarna komt de uitvoer. § stap | Eerst gaat er iets in. Dan rekent de computer. Daarna komt er iets uit.
5 | Wat doet de processor? | Opdrachten uitvoeren | Foto's voor altijd bewaren § Dat doet de opslag. | Stroom leveren als de stekker eruit is § Dat doet de accu. | Zorgen voor draadloos internet § Dat doet de wifi. | De processor is de chip die alle opdrachten uitvoert.
5 | Welke twee dingen zijn allebei invoer? | Toetsenbord en microfoon | Beeldscherm en printer § Deze geven allebei iets terug. Dat is uitvoer. | Luidspreker en beeldscherm § Geluid en beeld komen eruit. Dat is uitvoer. | Printer en luidspreker § Papier en geluid komen eruit. Dat is uitvoer. | Met een toetsenbord en een microfoon stop je iets in de computer.
5 | Waarom heeft een magnetron een chip? | Om de tijd en de kracht te regelen | Om het eten lekkerder te laten ruiken § Een chip kan de geur niet veranderen. | Om filmpjes van je eten te maken § Daarvoor is een camera nodig. | Om het glas van de deur schoon te houden § Een chip maakt niet schoon. | De chip in een apparaat regelt wat het doet en hoe lang.
6 | Je laptop valt uit en je had niet opgeslagen. Waarom is je werk weg? | Het stond in het werkgeheugen | Het stond al op de harde schijf § Wat op de schijf staat, blijft juist bewaard. § opslag | Het stond in het beeldscherm § Een scherm bewaart niets. § opslag | Het stond in het toetsenbord § Een toetsenbord geeft alleen letters door. § opslag | Het werkgeheugen is leeg zodra de stroom weg is.
6 | Wat is een taak van het besturingssysteem? | Andere programma's starten | De accu van buiten schoonmaken § Een besturingssysteem is software. Het kan niets schoonmaken. | Nieuwe websites schrijven § Dat doen mensen, met een ander programma. | Het papier in de printer aanvullen § Papier aanvullen doe je zelf. | Het besturingssysteem regelt het apparaat en start andere programma's.
6 | Een laptop is traag met twintig programma's open. Wat helpt het eerst? | Programma's sluiten | Een groter scherm aansluiten § Een scherm maakt het rekenen niet sneller. | Het geluid uitzetten § Geluid kost bijna geen rekenkracht. | Een andere achtergrond kiezen § Een achtergrond maakt nauwelijks verschil. | Elk open programma gebruikt werkgeheugen. Sluit wat je niet nodig hebt.
7 | Een thermostaat meet dat het koud is en zet de verwarming aan. Wat is hier de actuator? | De klep die de verwarming opent | De meter die de temperatuur meet § Dat is de sensor. Die meet alleen. | De gewenste temperatuur van 20 graden § Dat is een instelling, geen onderdeel dat iets doet. | Het programma dat de waarden vergelijkt § Dat is de software die beslist. | Een actuator voert iets uit. Hier opent de klep.
7 | Hoeveel verschillende waarden kan één bit hebben? | 2 | 8 § Acht bits samen vormen een byte. | 10 § Tien cijfers horen bij ons gewone talstelsel. | 256 § Zoveel waarden kan een byte van acht bits hebben. | Een bit is een 0 of een 1.
7 | Waarom krijgt een nieuwe koptelefoon soms eerst een stuurprogramma? | Zodat de computer hem goed kan aansturen | Zodat de koptelefoon meer stroom krijgt § Een stuurprogramma levert geen stroom. | Zodat het beeldscherm scherper wordt § Een koptelefoon heeft geen invloed op het scherm. | Zodat je hem kunt terugvinden als je hem kwijt bent § Daar is een stuurprogramma niet voor. | Een stuurprogramma (driver) is software waarmee het systeem een apparaat kan gebruiken.
8 | Wat is een embedded systeem? | De computer in een wasmachine | Een laptop met een extra beeldscherm § Een laptop is een gewone computer voor allerlei taken. | Een website over wasmachines § Een website is geen systeem in een apparaat. | Een usb-stick vol foto's § Een usb-stick slaat alleen op. | Een embedded systeem zit ingebouwd in een ander product en heeft één vaste taak.
8 | Hoeveel verschillende waarden kun je maken met 3 bits? | 8 | 3 § Drie is het aantal bits, niet het aantal combinaties. | 6 § Je moet niet 3 keer 2 doen, maar 2 x 2 x 2. | 9 § Elke bit heeft 2 mogelijkheden, niet 3. | 2 x 2 x 2 = 8, van 000 tot en met 111.
8 | Waarom is een slimme speaker meer dan alleen een luidspreker? | Hij heeft ook een microfoon, chip en netwerk | Hij kan veel harder geluid maken dan andere § Hard geluid maakt een apparaat niet slim. | Hij heeft nooit stroom of een stekker nodig § Ook een slimme speaker heeft stroom nodig. | Hij begrijpt gevoelens net zo goed als een mens § Hij verwerkt geluid, maar voelt niets. | Een slim apparaat combineert invoer, verwerking en verbinding.
9 | Welk gewoon getal hoort bij het binaire getal 11011? | 27 | 3 § Je las alleen de laatste drie plekken. | 4 § Je telde de enen. Elke plek heeft een eigen waarde. | 54 § Je begon rechts met 2. De plek rechts is 1 waard. | De enen staan op de plekken 16, 8, 2 en 1. Samen is dat 27.
9 | Een grafische kaart kan duizenden kleine sommen tegelijk maken. Waar is dat vooral handig voor? | Beelden berekenen in een spel | Een korte brief typen § Typen vraagt nauwelijks rekenkracht. | De tijd in de hoek tonen § Een klok is een heel kleine taak. | Een wachtwoord onthouden § Onthouden is opslag, geen zwaar rekenwerk. | Een beeld bestaat uit miljoenen punten die tegelijk berekend worden.
9 | Een computer heeft snelle, dure opslag en trage, goedkope opslag. Wat is een slimme verdeling? | Wat je vaak gebruikt op de snelle opslag | Alles zonder uitzondering op de trage opslag § Dan start het systeem onnodig langzaam. § opslag | Oude archieven op de snelle opslag § Die open je zelden, dus dat is verspilling. § opslag | Elk bestand op allebei de soorten opslag § Dat kost dubbele ruimte en maakt niets sneller. § opslag | Snelle opslag loont het meest voor wat je vaak opent.
`,'systeem');
situaties('apparaten',`
4 | Een lamp in de gang gaat aan als jij langsloopt. Wat gebeurt er eerst? | De sensor meet beweging | De lamp geeft al licht § Dat is de laatste stap, niet de eerste. § stap | De lamp kiest een kleur § Daar gaat het hier niet om. § stap | De chip zet zichzelf uit § Dan zou er niets gebeuren. § stap | Eerst meten, dan beslissen, dan het licht aan.
4 | Je wilt je stem opnemen, maar er komt niets binnen. Wat controleer je? | De microfoon | De luidspreker § Die laat geluid horen, maar neemt niets op. | De printer § Die zet iets op papier. | De camera § Die neemt beeld op. | Je stem opnemen is invoer. Daar is de microfoon voor.
5 | Een kas zet zelf de ramen open als het binnen 25 graden of warmer is. Welke sensor is nodig? | Een temperatuurmeter | Een bewegingsmeter § Die merkt alleen of er iemand loopt. | Een geluidsmeter § Warmte maakt geen geluid. | Een regenmeter § Die meet water, geen warmte. | Het gaat om warmte, dus meet je de temperatuur.
6 | Je speler doet het niet met een nieuwe koptelefoon. Een vriend leent je een andere, en die werkt wel. Wat weet je nu? | De eerste koptelefoon is het probleem | De speler is helemaal kapot § Met de andere koptelefoon werkt de speler goed. § stap | Het geluid van de speler stond gewoon uit § Dan had de tweede koptelefoon ook niets laten horen. § stap | Alle koptelefoons zijn stuk § De tweede werkt juist wel. § stap | Je veranderde één ding, en toen werkte het. Zo vind je de oorzaak.
7 | Een fietslamp gaat aan als het donker is én de fiets beweegt. Hoeveel sensoren zijn er minstens nodig? | Twee | Geen enkele § Zonder sensor weet de lamp niet dat het donker is. | Eén § Dan mis je licht of beweging. | Drie § Licht en beweging zijn samen twee metingen. | Eén voor licht en één voor beweging.
8 | Een slimme deurbel werkt niet meer als internet uitvalt, een gewone bel wel. Wat laat dat zien? | Slimme apparaten zijn afhankelijk van verbinding | Gewone bellen gebruiken nooit stroom § Ook een gewone bel gebruikt vaak stroom. | Internet maakt alle bellen onveilig § Uitvallen is iets anders dan onveilig zijn. | Een deurbel heeft geen chip nodig om slim te zijn § Zonder chip is er niets slims aan. | Meer functies via internet betekent ook: meer dat kan uitvallen.
`,'systeem');
vragen('bestanden',`
1 | Je tekening is klaar. Wat doe je? | Ik sla hem op | Ik zet de tablet snel uit § Dan kan je tekening weg zijn. | Ik gooi hem in de prullenbak § Dan is je tekening weg. | Ik maak hem helemaal wit § Dan zie je niets meer. | Opslaan is bewaren. Dan is je tekening er morgen nog.
1 | Wat is opslaan? | Je werk bewaren | Je werk weggooien § Dan is het juist weg. | Je werk uitprinten § Dan staat het op papier. | Je werk voorlezen § Dan hoor je het alleen. | Als je opslaat, blijft je werk bewaard.
1 | Je wilt een foto weggooien. Waar doe je dat? | In de prullenbak | In de camera § Daar maak je foto's mee. | In het geluid § Geluid kun je alleen horen. | In de oplader § De oplader geeft stroom. | Op de tablet zit ook een prullenbak.
1 | Je maakt een tekening van een kat. Hoe noem je hem? | Kat | Hond § Dan denk je aan een hond. | Tekening 1 § Dan weet je niet wat het is. | Liedje § Het is geen liedje. | Een goede naam zegt wat het is.
1 | Hoe open je een app? | Ik tik op het plaatje | Ik blaas op het scherm § De tablet voelt je adem niet. | Ik draai de tablet om § Dan gaat er geen app open. | Ik roep heel hard § Hard roepen helpt niet. | Tik op het plaatje van de app.
1 | Hoe ga je uit een app? | Ik sluit de app | Ik trek aan het scherm § Dan kan het scherm stuk. | Ik gooi de tablet weg § De tablet is nog goed. | Ik maak het scherm nat § Water maakt hem stuk. | Als je klaar bent, sluit je de app.
1 | Waar vind je een foto terug? | Bij je foto's | Bij je liedjes § Daar staat muziek. | Bij het weer § Daar zie je zon of regen. | Bij de klok § Daar zie je hoe laat het is. | Foto's staan samen op één plek.
1 | Wat kun je bewaren op een tablet? | Een foto | Een appel § Een appel past niet in een tablet. | Een jas § Een jas berg je op in de kast. | Een stoel § Een stoel is een echt ding. | Op een tablet bewaar je foto's en filmpjes.
1 | Je wilt een spel niet meer. Wat kun je doen? | Het spel weghalen | De tablet nat maken § Dan is de tablet stuk. | Het scherm verven § Dan zie je niets meer. | De muis weggooien § De muis kan er niets aan doen. | Vraag het eerst aan een volwassene. Dan haal je het weg.
1 | Je hebt twee foto's. Hoe houd je ze uit elkaar? | Ik geef ze een naam | Ik noem ze allebei foto § Dan weet je het nog niet. | Ik gooi ze allebei weg § Dan heb je niets meer. | Ik doe mijn ogen dicht § Dan zie je de foto's niet. | Met een naam vind je alles terug.
1 | Je bent niet klaar met je tekening. Hoe ga je morgen verder? | Ik sla hem nu op | Ik wis hem nu § Dan moet je opnieuw beginnen. | Ik laat hem vallen § Dan is de tablet stuk. | Ik begin steeds opnieuw § Dat hoeft niet als je opslaat. | Sla op. Dan ga je morgen verder.
1 | Een map heet Dieren. Wat zit erin? | Foto's van dieren | Foto's van auto's § Die horen in een andere map. | Echte dieren § Een map bewaart geen echte dieren. | Helemaal niets, nooit § In de map zitten foto's van dieren. | De naam zegt wat erin zit.
2 | Waarvoor is een map? | Om dingen bij elkaar te bewaren | Om de tablet mee op te laden § Dat doe je met de oplader. | Om het geluid harder te zetten § Daar is een geluidsknop voor. | Om foto's mee te maken § Dat doe je met de camera. | In een map zit wat bij elkaar hoort.
2 | Je hebt een foto van je hond. Hij rent op het strand. Hoe noem je de foto? | Hond op het strand | Foto § Zo heten al je foto's. | Mijn foto § Dat zegt niets over wat je ziet. | Verjaardag van oma § Dat past niet bij deze foto. | De naam zegt wat je ziet.
2 | Je gooit per ongeluk een foto weg. Waar kijk je eerst? | In de prullenbak | In de luidspreker § Daar komt alleen geluid uit. | In de batterij § Daar zit alleen stroom in. | Achter de tablet § Een foto valt er niet uit. | Vaak kun je iets uit de prullenbak terughalen.
2 | De tablet zegt: vol. Wat helpt? | Oude foto's weghalen | De tablet opladen § Opladen geeft stroom, geen ruimte. | Het scherm schoonmaken § Dan blijft de tablet vol. | Het geluid uitzetten § Geluid neemt hier geen ruimte in. | Haal weg wat je niet nodig hebt. Dan komt er ruimte.
2 | Wat is een app? | Een programma op je tablet | Een kabel aan je tablet § Een kabel is een ding. | Een hoes om je tablet § Een hoes beschermt je tablet. | Een vlek op je tablet § Een vlek veeg je weg. | Een app is een programma, zoals een spel.
3 | Je kopieert een foto. Hoeveel foto's zijn er dan? | Twee dezelfde | Geen enkele § Kopiëren gooit niets weg. | Eén, op een andere plek § Dan heb je de foto verplaatst. | Eén, maar kleiner § Kopiëren maakt iets niet kleiner. | Bij kopiëren komt er precies dezelfde bij.
3 | Wat doe je als je iets downloadt? | Van internet naar je tablet halen | Van je tablet naar internet sturen § Dan stuur je juist iets weg. | Van je tablet naar de printer sturen § Dat is afdrukken. | Van je tablet naar de prullenbak slepen § Dat is weggooien. | Downloaden is iets naar je eigen apparaat halen.
3 | Hoe vind je een werkstuk snel terug? | Met een goede naam in een map | Met een hele korte naam zoals a § Dan weet je later niet wat het is. | Door alles op één hoop te zetten § Dan moet je lang zoeken. | Door het vijf keer op te slaan § Dan weet je niet welke de goede is. | Een duidelijke naam en een map helpen je zoeken.
3 | Wat is een bestand? | Een foto die je hebt bewaard | De knop waarmee je de tablet aanzet § Dat is een onderdeel van de tablet. | Het kastje van de wifi § Dat zorgt voor internet. | De kabel van de oplader § Een kabel geeft stroom door. | Foto's, teksten en filmpjes die je bewaart zijn bestanden.
4 | Wat doet een update meestal? | Fouten verbeteren in een app | Alle foto's op je tablet wissen § Een update verbetert de app, je foto's blijven staan. | De accu groter maken § Een accu is een onderdeel, dat verandert niet. | Je wachtwoord aan iedereen geven § Een update maakt een app juist veiliger. | Een update lost fouten op en maakt een app vaak veiliger.
4 | Je zet een filmpje van je tablet op een website. Hoe heet dat? | Uploaden | Downloaden § Dan haal je juist iets naar je tablet toe. | Installeren § Dat doe je met een app. | Afdrukken § Dan komt het op papier. | Uploaden is van jou naar internet.
4 | In een map Vakantie zit een map Strand. Wat is waar? | Strand is een submap | Strand staat buiten Vakantie § De map zit er juist in. | Vakantie zit in Strand § Het is precies andersom. | Een map mag nooit in een map § Dat mag juist wel en is handig. | Een map in een andere map heet een submap.
5 | Wat voor bestand is lied.mp3? | Geluid | Foto § Een foto eindigt vaak op .jpg of .png. | Tekst § Een tekst eindigt bijvoorbeeld op .docx of .txt. | Rekenblad § Een rekenblad eindigt bijvoorbeeld op .xlsx. | De extensie .mp3 hoort bij geluid.
5 | Welke back-up is het veiligst? | Een kopie op een andere plek | Een kopie in dezelfde map § Gaat de laptop stuk, dan ben je allebei kwijt. | Hetzelfde bestand met een langere naam § Een andere naam is geen kopie. | Een snelkoppeling op het bureaublad § Een snelkoppeling verwijst alleen naar het bestand. | Een kopie helpt pas als die niet samen met het origineel verdwijnt.
5 | Je zet je werkstuk in de cloud. Waar staat het dan? | Op computers van een bedrijf | In de lucht boven je huis § Cloud betekent wolk, maar de bestanden staan gewoon op computers. | Alleen in het geheugen van je muis § Een muis bewaart geen bestanden. | Nergens, het is alleen een plaatje § Het bestand staat echt ergens opgeslagen. | De cloud is opslag in grote gebouwen vol computers.
6 | Waarom is een film een groter bestand dan een foto? | Een film bestaat uit heel veel beelden | Een film kijk je op een groter scherm § De grootte van het scherm verandert het bestand niet. | Een film heeft altijd een langere naam § De naam telt bijna niet mee voor de grootte. | Een film maak je met een betere camera § Vaak maak je allebei met dezelfde camera. | Elk beeld van een film is eigenlijk een foto. Daar komt het geluid nog bij.
6 | Waarom stuur je een tekst vaak als pdf op? | Dan ziet hij er overal hetzelfde uit | Dan kan niemand hem ooit kopiëren § Een pdf kun je gewoon kopiëren. | Dan wordt de spelling vanzelf goed § Een pdf verbetert geen fouten. | Dan verdwijnt het bestand na één keer lezen § Een pdf blijft gewoon bestaan. | Een pdf houdt de opmaak vast, op elk apparaat.
6 | Welke rij loopt van klein naar groot? | kilobyte, megabyte, gigabyte | gigabyte, megabyte, kilobyte § Dat is juist van groot naar klein. | megabyte, kilobyte, gigabyte § Een kilobyte is kleiner dan een megabyte. | kilobyte, gigabyte, megabyte § Een megabyte is kleiner dan een gigabyte. | Elke stap is ongeveer 1000 keer zo groot.
7 | Wat gebeurt er als je bestanden inpakt tot een zip-bestand? | Ze komen samen in één pakket | Ze worden voor altijd onleesbaar § Na uitpakken heb je precies dezelfde bestanden terug. | Ze worden vanzelf naar iedereen gestuurd § Inpakken verstuurt niets. | Ze worden omgezet in foto's § De soort bestanden verandert niet. | Een zip-bestand is één pakket. Het is vaak kleiner dan de losse bestanden.
7 | Jullie werken met zijn drieën in één online document. Iemand wist per ongeluk alles. Wat helpt? | De versiegeschiedenis | De spellingcontrole § Die zoekt alleen spelfouten. | Een ander lettertype § Dat brengt de tekst niet terug. | De printer opnieuw aansluiten § De tekst staat niet in de printer. | In de versiegeschiedenis zet je een eerdere versie terug.
7 | Je verandert de naam foto.jpg in foto.mp3. Wat gebeurt er? | Alleen de naam verandert | De foto wordt een liedje § De inhoud verandert niet door een andere naam. | De foto krijgt meer kleuren § Een naam heeft geen invloed op het beeld. | De foto wordt twee keer zo groot § De grootte blijft gelijk. | De extensie is een etiket. De inhoud blijft een foto.
8 | Wat is het nadeel van een foto sterk verkleinen met compressie als jpg? | Je verliest beeldkwaliteit | De foto kan niet meer op internet § Kleine foto's zijn juist handig op internet. | Het bestand wordt daar groter van § Compressie maakt een bestand kleiner. | De naam van de foto verdwijnt § De naam blijft gewoon staan. | Jpg gooit details weg. Die krijg je niet meer terug.
8 | Wat betekent open source bij software? | Iedereen mag de code bekijken en aanpassen | De software werkt alleen met internet § Open source zegt niets over internet. | De maker houdt alle code geheim voor anderen § Dat is juist gesloten software. | Het programma is altijd helemaal veilig en foutloos § Ook open source kan fouten bevatten. | Bij open source is de broncode openbaar.
8 | Waarom slaat een ontwerper het originele bestand op én een pdf? | Het origineel blijft goed te bewerken | De pdf is altijd het grootste bestand § Vaak is de pdf juist kleiner. | Het origineel kan niemand ooit openen § De ontwerper kan het juist wel openen. | De pdf past zich elke dag vanzelf aan § Een pdf verandert niet vanzelf mee. | Een pdf is om te delen, het bronbestand om in te werken.
9 | De 3-2-1-regel voor back-ups zegt: 3 kopieën, 2 soorten opslag en 1 op een andere locatie. Waarom die laatste? | Tegen brand of diefstal | Omdat opslag buitenshuis altijd sneller is § Een andere locatie is vaak juist langzamer. | Omdat bestanden dan kleiner worden § De plek verandert de grootte niet. | Omdat je dan geen wachtwoord nodig hebt § Ook daar moet je de kopie beveiligen. | Bij een ramp in huis blijft de kopie elders bestaan.
9 | Wat kan een vakantiefoto verraden, ook als er niets bijzonders op staat? | De plek en tijd in de metadata | Het wachtwoord van je telefoon § Een wachtwoord wordt niet in een foto opgeslagen. | De inhoud van je andere foto's § Een bestand bevat alleen zijn eigen gegevens. | De namen van al je contacten § Contacten staan niet in een foto. | In metadata staan vaak datum, toestel en soms de locatie.
9 | Je bewaart onderzoek in een bestandsvorm die maar één programma kan lezen. Wat is het grootste risico? | Later kun je het niet meer openen | Het bestand wordt elk jaar groter § Een bestand groeit niet vanzelf. | Het bestand verandert vanzelf van inhoud § De inhoud blijft gelijk. | Anderen kunnen het te makkelijk lezen § Juist weinig mensen kunnen het lezen. | Verdwijnt het programma, dan heb je er niets meer aan. Een open formaat is veiliger.
`,'opslag');
situaties('bestanden',`
4 | Je tablet gaat stuk. Welke foto's ben je niet kwijt? | Die ook op een andere plek staan | Die een mooie naam hebben § Een naam beschermt een foto niet. | Die in een map zitten § De map zit ook op de kapotte tablet. | Die je het laatst hebt gemaakt § Nieuwe foto's zijn net zo goed weg. | Een kopie op een andere plek is een back-up.
4 | Je juf vraagt om je werkstuk over vulkanen. Je hebt vier bestanden. Welke is het? | werkstuk vulkanen groep 6 | document 1 § Hieraan zie je niet waar het over gaat. | nieuw nieuw echt § Hieraan zie je niet waar het over gaat. | plaatje van een kat § Dat gaat niet over vulkanen. | Een goede naam vertelt meteen wat erin zit.
5 | Je maakt samen een werkstuk. Iedereen mailt steeds een nieuwe versie rond. Wat werkt beter? | Eén gedeeld online document | Elke dag een nieuwe bestandsnaam zonder datum § Dan weet je nog steeds niet welke de nieuwste is. | Alle versies in één map zetten en gokken § Dan pak je makkelijk een oude versie. | De tekst steeds overtypen in een berichtje § Dat kost tijd en geeft fouten. | In een gedeeld document werkt iedereen in dezelfde versie.
6 | Je telefoon heeft nog 1 gigabyte vrij. Een film is 1500 megabyte. Past dat? | Nee, hij is te groot | Ja, want gigabyte is meer dan megabyte § Dat klopt, maar 1 gigabyte is maar 1000 megabyte. | Ja, films nemen geen ruimte in § Films nemen juist veel ruimte in. | Nee, films kunnen nooit op een telefoon § Dat kan wel als er genoeg ruimte is. | 1 gigabyte is 1000 megabyte. Dat is minder dan 1500.
7 | Je krijgt een bestand met de naam vakantiefoto.jpg.exe. Wat is verdacht? | Het is een programma, geen foto | Het is een foto van slechte kwaliteit § De laatste extensie is .exe, dus het is geen foto. | Het is een foto met een te lange naam § Een lange naam is geen gevaar, .exe wel. | Het is een tekst over een vakantie § Een tekst eindigt niet op .exe. | De laatste extensie telt. Met .exe start je een programma. § veilig
8 | Een vereniging bewaart de ledenlijst alleen op de laptop van de secretaris. Wat is de beste verbetering? | Een beveiligde kopie op een andere plek | De lijst openbaar op de website zetten § Dan liggen persoonsgegevens op straat. § veilig | De lijst op dezelfde laptop nog een keer opslaan § Gaat de laptop stuk, dan zijn beide kopieën weg. | De laptop een mooiere naam geven § Een naam beschermt de gegevens niet. | Zo raak je niets kwijt en blijven de gegevens beschermd.
`,'opslag');
vragen('netwerk',`
3 | Wat heb je nodig om een website te bekijken? | Een browser | Een printer § Een printer zet iets op papier. | Een koptelefoon § Die is alleen voor geluid. | Een rekenmachine § Die maakt alleen sommen. | Met een browser bekijk je websites.
3 | Wat doet wifi? | Je verbinden zonder draad | Je tablet van stroom voorzien § Stroom komt uit de accu of de oplader. | Je foto's mooier maken § Dat doe je met een fotoprogramma. | Je scherm lichter maken § Dat doe je bij de instellingen. | Wifi verbindt je apparaat zonder draad met het kastje in huis.
3 | Wat gebeurt er als je op een link klikt? | Je gaat naar een andere pagina | Je tablet gaat altijd uit § Een link opent een pagina. | Je foto's zijn meteen weg § Een link opent alleen iets. | Je toetsenbord verandert van taal § Een link verandert je toetsen niet. | Een link brengt je naar een andere pagina.
3 | Je tablet heeft geen internet. Wat kun je nog wel? | Een bewaarde foto bekijken | Een nieuwe website met filmpjes openen § Daar is internet voor nodig. | Een videogesprek voeren § Daar is internet voor nodig. | Een filmpje online kijken § Daar is internet voor nodig. | Wat op je tablet staat, werkt ook zonder internet.
3 | Wat is internet? | Heel veel computers die verbonden zijn | Eén grote computer in de lucht § Internet bestaat uit heel veel computers. | Een app die je moet kopen § Een app gebruikt internet, maar is het niet. | De naam van het kastje in de gang thuis § Dat is alleen het kastje voor wifi. | Internet verbindt computers over de hele wereld.
3 | Waar begin je als je een site zoekt en het adres weet? | Boven in de browser typen | Onder in de prullenbak kijken § In de prullenbak staat wat je weggooide. | Achter op de tablet schrijven § De tablet leest dat niet. | In de camera praten § Een camera neemt beeld op. | Het adres typ je bovenin de browser.
3 | Een filmpje stopt steeds even. Hoe kan dat? | Het internet is traag | De film is te grappig § Dat maakt voor het laden niet uit. | Het geluid staat te zacht § Geluid maakt het laden niet langzamer. | Je zit te ver van het scherm § Jouw plek maakt voor het laden niet uit. | Het filmpje komt stukje voor stukje binnen. Soms duurt dat even.
3 | Wat werkt alleen met internet? | Een appje sturen naar oma | Een bewaarde foto bekijken § Die staat al op je tablet. | Sommen maken met de rekenmachine § Die rekent op je tablet zelf. | De wekker zetten § Dat kan ook zonder internet. | Een appje reist via internet naar oma.
3 | Je drukt op het pijltje terug in de browser. Wat gebeurt er? | Je ziet de vorige pagina | Je wist alle websites § Websites blijven gewoon bestaan. | Je maakt de letters groter § Dat doe je met de zoomknop. | Je zet de wifi uit § Dat doe je bij de instellingen. | Terug brengt je naar de pagina van daarnet.
3 | Hoe weet je dat je tablet wifi heeft? | Je ziet een teken met boogjes | Je hoort de hele tijd zachte muziek § Wifi maakt geen geluid. | Je voelt dat hij warm wordt § Warmte zegt niets over wifi. | Je ziet een lege batterij § Dat gaat over stroom. | De boogjes boven in het scherm laten zien dat er wifi is.
3 | Wat is een website? | Pagina's die je online bekijkt | Een kabel in de grond § Een kabel vervoert gegevens. | Een map met foto's op je tablet § Die staat niet op internet. | Het kastje dat wifi geeft § Dat is het wifikastje. | Een website bestaat uit pagina's op internet.
3 | Thuis werkt het internet niet meer. Waar kijk je eerst? | Bij het wifikastje | Bij de wasmachine § Die regelt het internet niet. | Bij de printer § Die zorgt niet voor internet. | Bij de lampen § Lampen geven geen internet. | Werkt niets meer? Dan is er vaak iets met het kastje. § stap
4 | Wat doet een router? | Hij verbindt je huis met internet | Hij bewaart al je foto's thuis § Dat doet de opslag van je apparaat. | Hij maakt alle websites en filmpjes § Websites worden door mensen gemaakt. | Hij laadt alle telefoons op § Dat doet een oplader. | De router stuurt gegevens tussen je apparaten en internet heen en weer.
4 | Wat is het verschil tussen wifi en internet? | Wifi is alleen de verbinding in de buurt | Wifi is hetzelfde, maar dan sneller § Wifi is alleen het laatste stukje, tot aan de router. | Internet werkt alleen met een nieuwe telefoon § Ook laptops en tv's gebruiken internet. | Internet is de naam van je browser § De browser is een programma. | Wifi brengt je tot de router. Daarachter begint internet.
4 | Welk stuk van www.dierenpark.nl zegt dat het om Nederland gaat? | .nl | www § Dit staat voor world wide web. | dierenpark § Dat is de naam van de site. | De punten § Punten scheiden de delen van elkaar. | De letters .nl horen bij Nederland.
4 | Waarom kun je een website uit Japan gewoon bekijken? | Computers wereldwijd zijn verbonden | Alle websites staan op jouw tablet § Een site komt van een computer ergens anders. | Japan stuurt je de site met de post § Gegevens gaan via kabels en zenders. | Je browser verzint de pagina zelf § De browser haalt de pagina op. | Internet verbindt computers in alle landen.
5 | Waar staat een website? | Op een server | In je beeldscherm § Je scherm laat de site alleen zien. | In je router § De router stuurt gegevens alleen door. | In je toetsenbord § Daarmee typ je alleen het adres. | Een server bewaart de site en stuurt hem op als je erom vraagt.
5 | Hoe gaan de meeste gegevens van Europa naar Amerika? | Door kabels op de zeebodem | Met satellieten boven de aarde § Dat kan, maar het is maar een klein deel. | Met wifi over de oceaan § Wifi komt maar tientallen meters ver. | Met schepen vol usb-sticks § Dat zou veel te langzaam zijn. | Bijna al het verkeer tussen werelddelen loopt door zeekabels.
5 | Voor welke taak is bluetooth handig? | Draadloze oortjes gebruiken | Een website in Spanje openen § Daar heb je internet voor nodig. | Een mail naar Canada sturen § Bluetooth komt maar een paar meter ver. | Foto's bewaren voor later § Bluetooth verstuurt alleen, het bewaart niet. | Bluetooth verbindt apparaten die dicht bij elkaar zijn.
5 | Wat is een netwerk? | Verbonden apparaten | Eén heel snelle computer § Voor een netwerk heb je er minstens twee nodig. | Een programma om te tekenen § Dat is software voor beeld. | De stroomkabel van een laptop § Die geeft stroom, geen gegevens. | In een netwerk kunnen apparaten gegevens met elkaar delen.
6 | Waarom wordt een groot bestand in pakketjes verstuurd? | Een kapot stukje kan dan opnieuw | Dan heeft niemand meer een router nodig § Routers sturen de pakketjes juist door. | Dan kan de ontvanger maar de helft lezen § Alle pakketjes samen vormen weer het hele bestand. | Dan komt alles per post aan § De pakketjes gaan digitaal. | Raakt één pakketje kwijt, dan hoeft alleen dat opnieuw. Ook kunnen ze verschillende routes nemen.
6 | Wat gebeurt er als pakketjes in een andere volgorde aankomen? | De computer zet ze goed | Het bericht is dan verloren § De pakketjes zijn genummerd, dus het komt goed. | De ontvanger leest alles door elkaar § De computer sorteert eerst op nummer. | De afzender moet alles overtypen § Dat gaat allemaal vanzelf. | Elk pakketje heeft een nummer. Zo komt alles weer op zijn plek.
6 | Wat betekent https aan het begin van een webadres? | De verbinding is versleuteld | De site vertelt altijd de waarheid § Ook een nepsite kan https gebruiken. § veilig | De site is door de politie gekeurd § Er kijkt geen politie naar elk webadres. § veilig | De site is alleen voor volwassenen § Https gaat niet over leeftijd. | Niemand kan onderweg meelezen. Https zegt niet of de maker eerlijk is.
7 | Waarvoor dient een IP-adres? | Om gegevens bij het goede apparaat te krijgen | Om de spelling van een webpagina te controleren § Dat doet een spellingcontrole. | Om een foto scherper te maken § Een adres verandert geen beeld. | Om de accu van een server op te laden § Een adres geeft geen stroom. | Net als een huisadres zegt een IP-adres waar iets naartoe moet.
7 | Wat is het verschil tussen internet en het web? | Het web is één dienst op internet | Het web is de draadloze vorm van internet § Draadloos heeft met wifi of 5G te maken. | Internet is de nieuwste versie van het web § Internet bestond juist eerder dan het web. | Er is geen verschil, het zijn twee namen § E-mail en apps gebruiken internet zonder het web. | Internet is het netwerk. Het web, e-mail en videobellen maken er gebruik van.
7 | Wat staat er in een datacenter? | Heel veel servers | Heel veel wifikastjes voor de buurt § Die staan bij mensen thuis. | Papieren kopieën van alle websites § Websites staan digitaal opgeslagen. | De browsers van alle gebruikers § Een browser staat op je eigen apparaat. | Een datacenter is een gebouw vol servers die dag en nacht draaien.
8 | Wat doet DNS als je een webadres intypt? | Het zoekt het IP-adres erbij | Het controleert of de site eerlijk is § DNS kijkt niet naar de inhoud van een site. | Het maakt een kopie van de site § DNS geeft alleen een nummer terug. | Het vertaalt de site in het Nederlands § Vertalen doet een ander programma. | DNS werkt als een telefoonboek: bij een naam hoort een nummer.
8 | Een verbinding haalt 100 megabit per seconde. Hoeveel megabyte per seconde is dat? | 12,5 megabyte | 100 megabyte § Een byte is 8 bits, dus je moet nog delen. | 800 megabyte § Je moet delen door 8, niet keer 8. | 10 megabyte § Je moet delen door 8, niet door 10. | 1 byte is 8 bits. 100 : 8 = 12,5.
8 | Waarom zijn er protocollen nodig op internet? | Apparaten moeten dezelfde afspraken volgen | Anders zijn alle websites even saai § Protocollen gaan niet over hoe een site eruitziet. | Anders betaalt niemand voor internet § Protocollen gaan niet over geld. | Alle computers zijn van hetzelfde merk § Juist omdat ze verschillen, zijn er afspraken nodig. | Met vaste afspraken begrijpen verschillende apparaten elkaar.
9 | Bij een online spel reageert je personage een halve seconde te laat. Wat is het probleem? | De latentie is hoog | De bandbreedte is te groot § Meer bandbreedte is juist fijn en geeft geen vertraging. | De opslag is bijna vol § Opslag gaat over bewaren, niet over reactietijd. | Het IP-adres is te lang § De lengte van een adres maakt geen verschil. | Latentie is de vertraging tussen versturen en aankomen.
9 | Een website gebruikt servers op veel plekken in de wereld met dezelfde kopie. Wat is het voordeel? | Bezoekers krijgen hem sneller en betrouwbaarder | De eigenaar heeft geen beveiliging meer nodig § Meer servers vragen juist om goede beveiliging. | De bezoekers hebben geen internet meer nodig § De pagina moet nog steeds worden opgehaald. | De inhoud kan nooit meer worden aangepast § De kopieën worden gewoon bijgewerkt. | Een server dichtbij is sneller. Valt er één uit, dan neemt een andere het over.
9 | Wat verbergt een VPN vooral? | Je verkeer voor het lokale netwerk | Alles wat je doet voor de VPN-aanbieder § Die aanbieder kan juist wel zien waar je verkeer heen gaat. | Je naam op een site waar je inlogt § Als je inlogt, weet de site wie je bent. | Virussen in een bestand dat je opent § Een VPN controleert geen bestanden. | Een VPN maakt een versleutelde tunnel naar de aanbieder. Daarna gaat het verkeer gewoon verder.
`,'systeem');
situaties('netwerk',`
4 | Op zolder is de wifi slecht, naast de router is hij goed. Hoe komt dat? | De muren en de afstand | De website is kapot § Naast de router werkt de site wel. § stap | De zolder heeft geen ramen § Het gaat om afstand en muren, niet om ramen. § stap | De tablet is te nieuw § Naast de router werkt dezelfde tablet goed. § stap | Het wifisignaal wordt zwakker door afstand en muren.
5 | Eén website doet het niet, alle andere wel. Waar zit het probleem waarschijnlijk? | Bij de server van die site | Bij jouw wifi § Dan zouden de andere sites ook niet werken. § stap | Bij jouw toetsenbord § Je kunt de andere sites wel openen. § stap | Bij alle zeekabels § Dan zou veel meer uitvallen. § stap | Werkt de rest wel, dan is jouw verbinding in orde.
6 | Je zit in een café met open wifi zonder wachtwoord. Wat doe je daar liever niet? | Inloggen bij je bank | De menukaart lezen § Dat is openbare informatie. § veilig | Het weer bekijken § Dat is niet geheim. § veilig | Een puzzel zonder account spelen § Daar deel je niets mee. § veilig | Op open wifi weet je niet wie het netwerk beheert. Gebruik voor je bank liever je eigen mobiele verbinding. § veilig
7 | In het schoolgebouw staat een server met lessen. Internet valt uit, maar de lessen op die server werken nog. Hoe kan dat? | Het lokale netwerk werkt nog | De server heeft een eigen satelliet § Voor een server in het gebouw is dat niet nodig. | De lessen staan in de browser § De browser haalt ze nog steeds op bij de server. | Internet is dan toch niet uit § Alleen de verbinding naar buiten is weg. | Binnen het gebouw blijven apparaten met elkaar verbonden, ook zonder internet.
8 | Je typt een webadres goed in, maar krijgt: server niet gevonden. Met het IP-adres lukt het wel. Wat is er waarschijnlijk stuk? | De DNS | De website zelf § Via het IP-adres opent de site gewoon. § stap | Je beeldscherm § Je ziet de foutmelding en de site prima. § stap | Je browser § Die opent de site via het IP-adres wel. § stap | De naam wordt niet meer in een nummer vertaald. Dat is het werk van DNS.
9 | Een slimme lamp van een bedrijf doet niets meer, omdat het bedrijf de servers uitzette. Wat was de zwakke plek in het ontwerp? | Alles liep via de cloud van de maker | De lamp gebruikte te weinig stroom § Zuinig zijn was niet het probleem. | De lamp gaf te veel verschillende kleuren § De kleuren hadden hier niets mee te maken. | De gebruiker had te veel lampen gekocht § Ook met één lamp was dit gebeurd. | Kan een apparaat ook lokaal werken, dan blijft het bruikbaar zonder de maker.
`,'systeem');

// ===== Domein D · Data en AI (po 22C en 22D, vo 21C en 21D) =====
vragen('data',`
1 | Hoe weet je hoeveel appels er zijn? | Ik tel ze | Ik ruik eraan § Dan weet je niet hoeveel er zijn. | Ik eet ze op § Dan zijn ze weg. | Ik verf ze blauw § Dan weet je het nog niet. | Tellen vertelt je hoeveel er zijn.
1 | Je hebt rode en blauwe blokken. Hoe sorteer je ze? | Rood bij rood | Alles op één hoop § Dan is het niet gesorteerd. | Alles in de prullenbak § Dan heb je geen blokken meer. | Alles onder de kast § Dan zie je ze niet. | Sorteren is: hetzelfde bij elkaar.
1 | Drie kinderen kiezen appel. Eén kiest peer. Wat kiezen de meeste? | Appel | Peer § Peer is maar één keer gekozen. | Banaan § Niemand koos banaan. | Kiwi § Niemand koos kiwi. | Drie is meer dan één.
1 | Je zet een streepje voor elke vogel. Waarom? | Om te onthouden hoeveel | Om de vogel te vangen § Een streepje vangt geen vogel. | Om een mooie tekening te maken § Het gaat om tellen. | Om de vogel te roepen § Een streepje maakt geen geluid. | Streepjes helpen bij het tellen.
1 | Wat kun je meten? | Hoe lang je bent | Hoe lief je bent § Daar is geen liniaal voor. | Wat je droomt § Een droom kun je niet meten. | Hoe je heet § Een naam meet je niet. | Lengte meet je in centimeters.
1 | Wat hoort niet bij de dieren? | Een stoel | Een hond § Een hond is een dier. | Een vis § Een vis is een dier. | Een koe § Een koe is een dier. | Een stoel is een ding.
1 | Er zijn 5 ballen en 2 auto's. Waar zijn er minder van? | Auto's | Ballen § Dat zijn er 5. Dat is meer. | Van allebei evenveel § 5 en 2 zijn niet gelijk. | Poppen § Die staan er niet bij. | 2 is minder dan 5.
1 | Hoe zie je wat de klas graag eet? | Met een rijtje stippen | Met een gesloten doos § Dan zie je niets. | Met een liedje over eten § Dan weet je het nog niet. | Met een lege muur § Daar staat niets op. | Bij het langste rijtje horen de meeste kinderen.
1 | Je legt blokken van klein naar groot. Wat komt eerst? | Het kleinste blok | Het grootste blok § Dat komt juist als laatste. | Het rode blok § Kleur telt nu niet mee. | Het mooiste blok § Mooi is geen maat. | Je begint klein. Daarna wordt het steeds groter.
1 | Je wilt weten hoeveel dagen het regent. Wat doe je? | Elke dag kijken | Eén keer gokken § Gokken is niet zeker. | Alleen vandaag kijken § Dan weet je maar één dag. | De paraplu tellen § Dan tel je geen dagen. | Kijk elke dag en zet een streepje.
1 | Wat is een vraag die je kunt tellen? | Hoeveel huisdieren heb je? | Waarom is de lucht blauw? § Daar kun je niets bij tellen. | Hoe heet de kat van jouw buren? § Een naam tel je niet. | Waar woont de maan? § Dat is niet te tellen. | Bij hoeveel hoort een getal.
1 | Twee kinderen tellen. De een zegt 6, de ander 7. Wat nu? | Nog een keer tellen | De oudste heeft gelijk § Ook een ouder kind kan fout tellen. | Er 100 van maken § Dan klopt het zeker niet. | Niet meer tellen § Dan weet je het nog niet. | Leg ze op een rij en tel opnieuw.
2 | Wat staat er in een tabel? | Dingen in rijen en vakjes | Alleen één groot plaatje § Een tabel heeft vakjes. | Een verhaal zonder getallen § Een tabel is geen verhaal. | Een spel met kaarten § Een tabel is geen spel. | In een tabel staat alles netjes in vakjes.
2 | Je zet vier streepjes en een streep erdoor. Hoeveel is dat? | 5 | 4 § De streep erdoor telt ook mee. | 1 § Je telt alle streepjes. | 10 § Dat zijn twee van zulke groepjes. | Vier streepjes met een streep erdoor is vijf.
2 | De klas kiest een dier. Hond 8, kat 6, vis 3. Welke is het minst gekozen? | Vis | Hond § Hond is juist het meest gekozen. | Kat § 6 is meer dan 3. | Konijn § Konijn staat er niet bij. | 3 is het kleinste getal.
2 | Welk fruit vindt de klas lekker? Wat doe je? | Het aan alle kinderen vragen | Het aan één kind vragen § Eén kind is niet de hele klas. | Het zelf bedenken § Dan weet je alleen wat jij vindt. | Fruit kopen in een grote winkel § Dan weet je het nog niet. | Vraag het aan iedereen. Dan weet je het echt.
2 | Welke hoort niet bij de groep met wielen? | De boot | De auto § Een auto heeft vier wielen. | De fiets § Een fiets heeft twee wielen. | De step § Een step heeft ook wielen. | Een boot vaart. Hij heeft geen wielen.
3 | Wat is een kolom in een tabel? | De vakjes onder elkaar | De vakjes naast elkaar § Dat is een rij. | De titel boven de tabel § De titel zegt waar de tabel over gaat. | Het hoogste getal § Dat is gewoon één vakje. | Een kolom gaat van boven naar beneden.
3 | In een staafdiagram is de balk van maandag het hoogst. Wat betekent dat? | Op maandag was het aantal het grootst | Op maandag was het aantal het kleinst § Bij het kleinste aantal hoort de laagste balk. | Maandag is de leukste dag § De balk zegt niets over leuk. | Maandag duurde langer dan andere dagen § De balk gaat over een aantal, niet over tijd. | Hoe hoger de balk, hoe groter het aantal.
3 | Wat zijn gegevens? | De lengtes van alle kinderen | Een leeg blad papier § Daar staat nog niets op. | De kleur potlood die je pakt om te schrijven § Dat is een ding, je hebt niets gemeten. | De stoel waar je op zit § Dat is een ding, geen meting. | Gegevens zijn dingen die je meet, telt of opschrijft.
3 | Wat wil de hele school eten? Aan wie vraag je dat? | Kinderen uit alle groepen | Alleen je beste vrienden § Die lijken misschien erg op jou. | Alleen groep 8 § Groep 3 wil misschien iets anders. | Alleen de juf § De juf is niet alle kinderen. | Vraag kinderen uit elke groep. Dan klopt het beter.
4 | Je meet een week lang de temperatuur. Welke grafiek laat de verandering zien? | Een lijngrafiek | Een cirkeldiagram § Dat laat delen van een geheel zien. | Een tekening van een zon § Daar lees je geen getallen in. | Een lijst met namen § Daar zie je geen verandering in. | Een lijn laat goed zien hoe iets stijgt of daalt.
4 | Welke vraag past het best in een enquête over lezen? | Hoeveel dagen per week lees je? | Vind je lezen niet ook geweldig? § Deze vraag stuurt naar een antwoord. | Waarom lees jij zo weinig? § Deze vraag gaat er al van uit dat je weinig leest. | Lees je en sport je graag? § Dat zijn twee vragen in één. | Een goede vraag is duidelijk en stuurt je niet.
4 | Je vraagt aan 5 van de 300 kinderen wat ze willen. Wat is het probleem? | Het zijn er te weinig | Het zijn er te veel § 5 van de 300 is juist heel weinig. | Kinderen weten niet wat ze willen § Je vraagt gewoon aan te weinig kinderen. | Je mag kinderen niets vragen § Vragen mag, als je netjes met de antwoorden omgaat. | Hoe kleiner de groep, hoe sneller het toeval beslist.
5 | Vijf kinderen hebben 2, 4, 4, 5 en 10 boeken. Wat is het gemiddelde? | 5 | 4 § Dat is de middelste waarde, niet het gemiddelde. | 10 § Dat is het grootste getal. | 25 § Dat is het totaal. Je moet nog delen door 5. | 2 + 4 + 4 + 5 + 10 = 25 en 25 : 5 = 5.
5 | Je hebt een tabel met alle leerlingen en wilt alleen groep 7 zien. Wat doe je? | Filteren op groep | Sorteren op naam § Dan staan alle leerlingen er nog steeds. | De tabel afdrukken § Dan zie je ook iedereen. | Alle andere leerlingen wissen § Dan ben je hun gegevens kwijt. | Een filter verbergt de rest. De gegevens blijven bewaard.
5 | Een app telt je stappen. Welk gegeven verzamelt hij dan? | Hoeveel je beweegt | Wat je vanavond gaat dromen § Dat kan een app niet meten. | Of je een goed mens bent § Dat valt niet in stappen te meten. | Wat je broer op school leert § Dat weet de stappenteller niet. | Met een sensor houdt de app je beweging bij.
6 | Waarom is een grafiek waarvan de as begint bij 90 soms misleidend? | Kleine verschillen lijken enorm | De getallen zijn dan altijd verzonnen § De getallen kunnen kloppen. Het beeld misleidt. | Een grafiek mag geen getallen hebben § Zonder getallen zegt een grafiek weinig. | Grote verschillen worden onzichtbaar § Juist het omgekeerde gebeurt: verschillen lijken groter. | Kijk altijd waar de as begint. Bij 0 zie je de echte verhouding.
6 | Je onderzoekt hoe kinderen naar school komen. Je vraagt het bij het fietsenhok. Wat gaat er mis? | Je mist kinderen die lopen | Je krijgt te veel antwoorden § Veel antwoorden is juist goed. | Fietsers geven altijd foute antwoorden § Ze kunnen gewoon eerlijk antwoorden. | Een fietsenhok is te klein voor onderzoek § Het gaat om wie je daar tegenkomt. | Bij het fietsenhok staan vooral fietsers. De steekproef is scheef.
6 | Wat hoort in een goede dataset over het weer? | Bij elke meting de datum | Alleen de warmste dagen § Dan krijg je een verkeerd beeld. | Bij elke dag een mening over het weer § Meningen zijn geen metingen. | Voor elke dag een andere eenheid § Dan kun je niets vergelijken. | Zonder datum weet je niet wanneer iets gemeten is.
7 | Zes leerlingen krijgen zakgeld: 5, 5, 6, 7, 7 en 60 euro. Waarom zegt het gemiddelde hier weinig? | De uitschieter trekt het omhoog | Je mag van geld geen gemiddelde nemen § Dat mag wel. Het zegt hier alleen weinig door die 60 euro. | Zes getallen kun je niet optellen § Dat kan prima: samen 90. | Het gemiddelde is altijd het middelste getal § Dat is de mediaan. | Het gemiddelde is 15, maar vijf van de zes krijgen 7 euro of minder.
7 | Een steekproef is representatief als hij... | lijkt op de hele groep | uit zo veel mogelijk vrienden bestaat § Vrienden lijken vaak op elkaar. | precies de helft van de groep telt § De grootte alleen maakt hem niet eerlijk. | de uitkomst geeft die je hoopte § Dan stuur je het onderzoek. | De verhoudingen in de steekproef moeten passen bij de hele groep.
7 | Wat is de mediaan van 3, 9, 4, 7 en 5? | 5 | 4 § Zet de getallen eerst op volgorde. | 5,6 § Dat is het gemiddelde. | 9 § Dat is de grootste waarde. | Op volgorde: 3, 4, 5, 7, 9. De middelste is 5.
8 | Als er meer ijs wordt verkocht, verdrinken er ook meer mensen. Wat is de beste verklaring? | Warm weer zorgt voor allebei | IJs eten zorgt voor verdrinking § Samen gebeuren is nog geen oorzaak. | Verdrinking zorgt voor ijsverkoop § Ook dit verwart samenloop met oorzaak. | De cijfers moeten verzonnen zijn § De cijfers kunnen gewoon kloppen. | Een derde factor, warm weer, verklaart beide. Correlatie is geen oorzaak.
8 | Wat is een voorbeeld van open data? | Weermetingen die iedereen mag downloaden | De foto's op de telefoon van je buurman § Die zijn privé. | De wachtwoorden van een webwinkel § Die moeten juist geheim zijn. | De medische gegevens van een ziekenhuis § Die zijn streng beschermd. | Open data mag iedereen vrij gebruiken.
8 | Een app wil je locatie de hele dag volgen. Welke vraag is het belangrijkst? | Waarvoor is dat nodig? | Welke kleur heeft de app? § Dat zegt niets over je gegevens. | Hoeveel sterren kreeg de app? § Veel sterren betekent niet dat je gegevens veilig zijn. | Is de app nieuw? § De leeftijd van een app zegt hier weinig. | Verzamelt een app meer dan nodig, dan kun je beter weigeren. § veilig
9 | Een dataset zonder namen bevat postcode, geboortedatum en geslacht. Waarom is die niet echt anoniem? | De combinatie wijst vaak één persoon aan | Een postcode is hetzelfde als een naam § Los is een postcode geen naam, maar de combinatie verraadt je. | Zonder namen zijn gegevens altijd anoniem § Juist niet: combineren maakt mensen herkenbaar. | Geboortedata zijn in Nederland openbaar § Dat is niet zo. | Door gegevens te combineren kun je iemand toch terugvinden. Weghalen van namen is niet genoeg.
9 | Een bedrijf meet het succes van een les in kijkminuten. Wat is het zwakke punt? | Kijken is nog geen leren | Minuten kun je niet betrouwbaar meten § Minuten meten lukt prima. | Kijkminuten zijn altijd negatief § Dat is onzin, een tijd kan niet onder nul. | Er zijn te veel verschillende minuten § Dat is geen probleem van de maat. | De maat past niet bij wat je wilt weten. Meet dan of iemand het begrijpt.
9 | Je test 40 mogelijke verbanden in gegevens van 20 scholen. Eén verband lijkt te kloppen. Wat doe je nu? | Het verband opnieuw testen met nieuwe data | Het gevonden verband meteen als bewezen publiceren § Bij veel testen vind je altijd wel iets door toeval. | De andere 39 uitkomsten verzwijgen § Dan misleid je de lezer. | De scholen zonder verband weghalen § Zo pas je de data aan je conclusie aan. | Wie veel test, vindt vaak iets door toeval. Nieuwe gegevens laten zien of het echt klopt.
`,'data');
situaties('data',`
4 | Een krant schrijft: de helft van de kinderen haat spruitjes. Er zijn 4 kinderen gevraagd. Wat denk je? | Dat zijn er te weinig | De helft is altijd te veel § Het gaat om hoeveel kinderen er zijn gevraagd. | Een krant heeft altijd gelijk § Ook een krant kan te snel een conclusie trekken. | Alle kinderen haten dus spruitjes § Dat staat er niet eens. | Met vier kinderen weet je bijna niets over alle kinderen.
5 | Je turft een week lang hoeveel vogels er in de tuin zijn. Op woensdag was je weg. Wat zet je in de tabel? | Niet gemeten | 0 vogels § Nul betekent dat je keek en er geen zag. | Hetzelfde als dinsdag § Dan verzin je een meting. | Het hoogste getal van de week § Dan klopt je onderzoek niet. | Een lege meting is iets anders dan nul.
6 | Een reclame zegt: 9 van de 10 kinderen kiezen ons spel. Wat wil je eerst weten? | Welke kinderen er gevraagd zijn | Welke kleur het spel heeft § Dat zegt niets over het onderzoek. | Of jouw vriend het spel ook heeft § Eén vriend bewijst niets. | Hoe de reclame gemaakt is § Het gaat om de cijfers. | Zijn het alleen kinderen die het spel al hadden? Dan zegt het weinig.
7 | Een videosite weet dat je drie natuurfilmpjes keek en toont er daarna meer. Welke gegevens gebruikt hij? | Je kijkgeschiedenis | Je rapportcijfers § Die heeft de site niet. | Je lievelingsdier uit een gesprek thuis § Dat hoeft de site niet te weten: je kijkgedrag is genoeg. | De mening van je ouders § Daar hoeft de site niet naar te vragen. | Van wat je aanklikt en bekijkt maakt de site een profiel.
8 | Een gemeente wil weten hoe druk een plein is. Welke manier is het beste voor de privacy? | Alleen aantallen tellen | Gezichten herkennen en bewaren § Dan verzamel je veel meer dan nodig is. | Telefoons met naam opslaan § Dat zijn persoonsgegevens die je niet nodig hebt. | Iedereen om een adres vragen § Voor een telling is een adres overbodig. | Verzamel nooit meer dan je voor je doel nodig hebt. § veilig
9 | Twee ziekenhuizen: A geneest 90 procent, B geneest 80 procent. B behandelt vooral de zwaarste gevallen. Wat kun je concluderen? | Je moet eerst gelijke patiënten vergelijken | Ziekenhuis A is dus voor iedereen zeker het beste § Je vergelijkt nu verschillende groepen patiënten. | Ziekenhuis B geneest te weinig en moet meteen dicht § Het verschil kan door de zwaardere patiënten komen. | Percentages zijn bij ziekenhuizen verboden § Ze zijn juist nuttig, als je eerlijk vergelijkt. | Verschillen de groepen, dan zegt het totaal weinig. Vergelijk per soort patiënt.
`,'data');
vragen('ai',`
3 | Wat is een robot? | Een machine die iets zelf kan | Een mens met een pak aan § Een mens is geen machine. | Een dier van ijzer § Een robot leeft niet. | Een foto die beweegt § Dat is een filmpje. | Een robot is een machine met een computer erin.
3 | Wat doet een spraakassistent? | Hij luistert en geeft antwoord | Hij maakt je kamer schoon § Dat kan een stem in een apparaat niet. | Hij kookt het eten § Hij kan alleen praten en dingen aanzetten. | Hij leest wat jij denkt § Hij hoort alleen wat je zegt. | Je praat, en de computer geeft antwoord.
3 | Voelt een pratende computer zich weleens verdrietig? | Nee, hij heeft geen gevoel | Ja, als je hem uitzet § Een computer merkt niet hoe dat is. | Ja, als je boos praat § Hij zegt misschien sorry, maar hij voelt niets. | Ja, als het regent § Een computer heeft geen gevoel. | Een computer kan over gevoel praten, maar voelt zelf niets.
3 | Een chatbot geeft een antwoord. Klopt dat altijd? | Nee, hij kan fout zijn | Ja, een computer weet alles § Ook een computer kan het fout hebben. | Ja, als het lang is § Lang betekent niet goed. | Ja, als er geen spelfouten in staan § Netjes geschreven is nog niet waar. | Controleer het antwoord in een boek of vraag het.
3 | Hoe leert een computer wat een kat is? | Van heel veel kattenfoto's | Van een kat op schoot § Een computer kan niet aaien. | Van een kattenliedje § Van een liedje ziet hij geen kat. | Van één keer kijken § Eén voorbeeld is veel te weinig. | De computer krijgt heel veel voorbeelden en zoekt wat hetzelfde is.
3 | Wat vertel je niet aan een chatbot? | Waar je woont | Hoeveel 3 plus 4 is § Dat is geen geheim. § veilig | Welk dier je zoekt § Dat mag gerust. § veilig | Wat een vulkaan is § Dat is geen geheim. § veilig | Je adres is privé. Dat deel je niet met een chatbot. § veilig
3 | Een app zegt: dit filmpje vind jij vast leuk. Hoe weet de app dat? | Van wat je eerder keek | Van wat je gisteren droomde § Een app kan niet in je dromen kijken. | Van wat je juf zei § De app hoort je juf niet. | Van je lievelingstrui § Die ziet de app niet. | De app houdt bij wat je bekijkt.
3 | Een chatbot zegt: ik ben je beste vriend. Wat is waar? | Het is een computer | Het is een echt kind § Er zit geen kind achter. | Het is een dier § Een dier kan niet typen. | Het is een echte vriend § Een vriend geeft echt om jou. Een computer niet. | Een chatbot is een programma. Praat ook met echte mensen.
3 | Wat doet een telefoon met AI? | Je gezicht herkennen | De tijd laten zien § Een klok heeft geen AI nodig. | Uitgaan als hij leeg is § Zonder stroom gaat hij gewoon uit. | Trillen als hij valt § Dat komt door de klap. | Je gezicht herkennen is een taak voor AI.
3 | Wie heeft AI gemaakt? | Mensen | Dieren § Dieren kunnen geen programma's maken. | De natuur § AI groeit niet aan een boom. | Niemand, het was er altijd § AI bestaat nog niet zo lang. | Mensen bedenken en maken AI.
3 | Een robot maait het gras. Wat doet hij als er een egel zit? | Dat weet hij soms niet | Hij vindt egels altijd lief § Een robot heeft geen gevoel. | Hij belt de dierenarts § Daar is hij niet voor gemaakt. | Hij neemt de egel mee naar huis § Dat kan een maaier niet. | Een robot herkent niet alles. Daarom moeten mensen opletten.
3 | De computer noemt een hond een kat. Wat is er gebeurd? | De computer maakt een fout | De hond is nu een kat § De hond is niet veranderd. | De computer maakt een grap § Een computer maakt geen grapjes met opzet. | De foto is jarig § Dat bestaat niet. | AI raadt op voorbeelden en kan het mis hebben.
4 | Welke app gebruikt waarschijnlijk AI? | Een vertaalapp | Een zaklamp-app § Die zet alleen een lampje aan. | Een stopwatch § Die telt alleen de tijd. | Een rekenmachine § Die volgt vaste rekenregels. | Vertalen lukt doordat de AI van heel veel teksten heeft geleerd.
4 | Waarom krijg jij andere filmpjes te zien dan je broer? | De app kijkt naar wat jij aanklikt | De app kiest elke dag een loterijnummer § Het is geen toeval, het past bij je kijkgedrag. | Jouw scherm is kleiner § De grootte van je scherm bepaalt dit niet. | Je broer heeft ze allemaal al gemaakt § Dat heeft er niets mee te maken. | De tips passen bij wat je eerder bekeek.
4 | Je laat een chatbot je spreekbeurt schrijven. Wat mis je dan vooral? | Dat je er zelf van leert | Dat er woorden in staan § Er staan juist veel woorden in. | Dat het netjes getypt is § Dat is het vaak wel. | Dat het lang genoeg is § Lengte is geen probleem voor een chatbot. | Van zelf nadenken en schrijven leer je. Gebruik AI hooguit als hulp.
4 | Wat kan een mens beter dan AI? | Echt voelen wat een ander voelt | Heel snel duizend sommen maken § Dat doet een computer juist sneller. | Heel veel foto's sorteren § Dat doet AI juist sneller. | Dag en nacht doorwerken § Een computer wordt niet moe. | Meevoelen kan een computer niet. Hij doet het hooguit na.
5 | Een AI ziet alleen foto's van zwarte katten. Hij krijgt een witte kat. Wat kan er gebeuren? | Hij herkent de kat niet | Hij verft de kat zwart § Een AI kan niets verven. | Hij leert meteen alle kleuren § Zonder voorbeelden leert hij dat niet. | Hij weigert nog foto's te zien § Een AI heeft geen eigen wil. | Een AI kent alleen wat op de voorbeelden lijkt.
5 | Welke prompt geeft het meest bruikbare antwoord? | Leg uit hoe eb en vloed ontstaan, voor groep 7 | Vertel iets wat ik nog niet weet, het maakt niet uit wat § Dan weet de chatbot niet wat je wilt. | Zee? § Eén woord is te vaag. | Doe je best en maak iets heel moois § Er staat niet bij waar het over gaat. | Zeg wat je wilt weten en voor wie het is.
5 | Waarom noemen we een rekenmachine meestal geen AI? | Hij volgt alleen vaste regels | Hij is veel te klein § Grootte maakt niet uit. | Hij kan niet praten § Veel AI praat ook niet. | Hij werkt op een kleine batterij § Stroom heeft er niets mee te maken. | Een rekenmachine leert niet en herkent geen patronen.
6 | Een chatbot noemt een boek dat niet bestaat. Hoe kan dat? | Hij voorspelt woorden die goed klinken | Hij heeft het boek zelf geschreven § Hij verzint een titel die echt lijkt. | Hij wil je expres voor de gek houden § Een chatbot heeft geen bedoeling. | Hij heeft het boek in een winkel gezien § Een chatbot gaat niet naar de winkel. | Een chatbot kiest woorden die vaak bij elkaar staan. Hij controleert niet of het waar is.
6 | Hoe kun je het best nagaan of een filmpje een deepfake is? | Checken of andere bronnen het melden | Kijken of het filmpje kleuren heeft § Bijna elk filmpje heeft kleuren. | Kijken of het filmpje veel likes heeft § Likes zeggen niets over echtheid. | Luisteren of het geluid hard staat § Volume zegt niets over echtheid. | Het beeld kan perfect lijken. Zoek dus wie het nog meer meldt. § bron
6 | Wie is verantwoordelijk als jij een fout antwoord van AI in je werkstuk zet? | Jij zelf | De chatbot § Een programma kan geen verantwoordelijkheid nemen. | Niemand, het is AI § Jij koos ervoor om het over te nemen. | Je computer § Een computer kan niet kiezen. | Jij levert het in, dus jij controleert het.
7 | Een AI voor sollicitaties leerde van oude keuzes waarin bijna alleen mannen werden aangenomen. Wat is het gevaar? | Vrouwen krijgen lagere scores | De AI wordt vanzelf eerlijk na een tijdje § Zonder andere voorbeelden herhaalt hij het patroon. | De AI kan geen brieven meer lezen § Lezen lukt nog, maar de uitkomst is scheef. | De AI kiest alleen nog robots § Zo'n patroon zat niet in de voorbeelden. | De AI neemt het oude, scheve patroon over. Dat heet bias.
7 | Wat is een hallucinatie van een chatbot? | Een verzonnen feit | Een te traag antwoord § Dat gaat over snelheid. | Een antwoord in een andere taal § Dat kan kloppen of niet. | Een geweigerde vraag § Dat is een ingebouwde grens. | De chatbot brengt iets wat niet klopt alsof het waar is.
7 | Wat hoort bij verantwoord gebruik van AI op school? | Melden dat je het gebruikte | Het antwoord ongelezen inleveren § Dan controleer je niets en leer je niets. | Foto's van klasgenoten uploaden § Dat mag niet zonder toestemming. § veilig | De bron verzwijgen als het goed klinkt § Eerlijk zijn over je hulpmiddelen hoort erbij. | Wees open, volg de regels van je school en controleer wat eruit komt.
8 | Welk systeem werkt met vaste regels en niet met machinelearning? | Als temperatuur boven 20, zet uit | Een app die leert welke mail spam is § Die leert van voorbeelden. | Een app die gezichten leert herkennen § Die leert van voorbeelden. | Een taalmodel dat zinnen aanvult § Dat leerde van heel veel tekst. | Hier schreef een mens de regel zelf op. Er wordt niets geleerd.
8 | Waarom houd je bij machinelearning een deel van de voorbeelden apart? | Om het model eerlijk te testen | Om het model sneller te laten vergeten § Het apart houden is voor de controle. | Om minder stroom te gebruiken § Daar gaat het hier niet om. | Om de beste voorbeelden geheim te houden § Het gaat om testen met iets nieuws. | Test je met bekende voorbeelden, dan lijkt het model beter dan het is.
8 | Een taalmodel kiest steeds een waarschijnlijk volgend woord. Wat volgt daaruit? | Vlot geschreven is nog niet waar | Elk antwoord komt uit een encyclopedie § Het model zoekt geen feiten op, het voorspelt tekst. | Het model geeft altijd hetzelfde antwoord § Vaak zit er toeval in, dus het verschilt. | Het model begrijpt vragen zoals een mens § Het rekent met patronen in taal. | Waarschijnlijke woorden vormen vaak goede zinnen, maar niet altijd ware.
9 | Een model scoort 99 procent op de trainingsdata en 60 procent op nieuwe data. Wat is er aan de hand? | Overfitting | Te weinig rekenkracht § Dat verklaart het verschil niet. | Een te makkelijke test § Dan was de score op nieuwe data juist hoog. | Een bug in het beeldscherm § Een scherm heeft hier geen invloed op. | Het model leerde de voorbeelden uit het hoofd en niet het algemene patroon.
9 | Een ziekte komt bij 1 op de 1000 mensen voor. Een AI zegt altijd: niet ziek. Hoe vaak klopt dat? | 99,9 procent van de keren | ongeveer 50 procent van de keren § Bijna iedereen is gezond, dus het klopt veel vaker. | 1 procent van de keren § Het klopt juist bij alle gezonde mensen. | 0,1 procent van de keren § Zo vaak gaat het juist fout. | De AI klopt bijna altijd en is toch nutteloos. Kijk dus naar gemiste zieken.
9 | Een school wil AI laten beslissen wie blijft zitten. Welke eis is het belangrijkst? | Een mens beslist en kan het uitleggen | Het systeem is zo snel en goedkoop mogelijk § Bij zo'n grote beslissing gaat zorgvuldigheid voor. | De leerling hoort niet hoe het besluit is genomen § Iemand moet juist weten waarom iets besloten is. | De uitslag komt binnen één seconde § Snelheid maakt een besluit niet eerlijk. | Bij grote gevolgen moet een mens het besluit kunnen controleren en uitleggen.
`,'ai');
situaties('ai',`
4 | Je praat met de klantenservice in een chatje. Het antwoord komt steeds binnen één seconde. Wat denk je? | Dit is misschien een chatbot | Dit is zeker de directeur § Aan snelheid herken je geen directeur. | Dit is zeker een klasgenoot § Een klasgenoot werkt niet bij de klantenservice. | Dit is zeker een mens die snel typt § Zo snel typt niemand een lang antwoord. | Zo snel antwoorden lukt een mens bijna niet. Vraag gerust of het een chatbot is.
5 | Je vraagt AI om een plaatje van een dokter en krijgt tien keer een man. Hoe komt dat? | De voorbeelden waren niet eerlijk verdeeld | Alleen mannen mogen dokter zijn § Vrouwen zijn ook dokter. | De computer kan helemaal geen vrouwen tekenen § Dat kan hij wel als je erom vraagt. | Jij hebt de vraag te snel getypt § Typsnelheid maakt niet uit. | De AI leerde van beelden waarop dokters vaak mannen waren.
6 | Je hoort de stem van je oom aan de telefoon: maak snel geld over. Wat doe je? | Stoppen en hem zelf bellen | Meteen geld overmaken § Een stem kan met AI zijn nagemaakt. § veilig | Je wachtwoord doorgeven § Geef nooit een wachtwoord door. § veilig | Zijn nummer aan iedereen doorsturen § Dat helpt je niet en deelt gegevens. § veilig | Een stem is na te maken. Bel zelf terug op het nummer dat je kent. § veilig
7 | Je zoekt hulp omdat je je al weken rot voelt. Een chatbot antwoordt aardig. Wat is de beste volgende stap? | Praten met iemand die je vertrouwt | Alleen nog met de chatbot praten § Een chatbot kent je niet en kan niet echt helpen. | Doen wat de chatbot zegt, zonder overleg § Zijn advies kan verkeerd zijn. | Het voor jezelf houden § Juist delen met een mens helpt. | Een chatbot kan je op weg helpen, maar een mens kan echt voor je zorgen. § gedrag
8 | Jullie trainen een AI om appels en peren te herkennen. Alle appelfoto's hebben een witte achtergrond, alle peren een groene. Wat kan de AI leren? | Alleen op de achtergrond letten | Het verschil in smaak proeven § Een AI kan foto's niet proeven. | Precies wat een appel is § Dat hoopte je, maar er is een makkelijker patroon. | Dat groen fruit niet bestaat § Zo'n idee haalt een AI niet uit deze foto's. | De AI pakt het makkelijkste patroon. Wissel dus de achtergronden af.
9 | Een webwinkel gebruikt AI en vraagt klanten: was dit product een goede tip? Waarom kan dat het systeem scheef trekken? | Alleen sommige klanten antwoorden | Klanten geven altijd hetzelfde antwoord § Klanten verschillen juist in hun mening. | AI kan geen antwoorden van klanten opslaan § Opslaan is geen probleem. | Goede tips zijn verboden § Dat is niet zo. | Vaak reageren vooral heel blije of heel boze mensen. De rest zie je niet terug in de data. § data
`,'ai');

// ===== Domein P · Programmeren (po 23B, vo 22B). De robot-, programma- en variabelevragen maakt b8-generatoren.js. =====
vragen('stappen',`
1 | Je trekt schoenen en sokken aan. Wat eerst? | De sokken | De schoenen § Dan passen de sokken er niet meer in. | Allebei samen § Je doet ze na elkaar aan. | De jas § Die hoort er niet bij. | Eerst de sokken, dan de schoenen.
1 | Je poetst je tanden. Wat komt eerst? | Pasta op de borstel | Je mond spoelen § Dat doe je aan het eind. | De borstel opbergen § Dat doe je als je klaar bent. | Naar bed gaan § Dat doe je na het poetsen. | Eerst pasta, dan poetsen, dan spoelen.
1 | Wat doet een robot? | Precies wat jij zegt | Wat hij zelf leuk vindt § Een robot vindt niets leuk. | Wat jij alleen denkt § Een robot hoort je gedachten niet. | Altijd niets § Een robot doet wat je zegt. | Een robot volgt jouw opdrachten.
1 | Je wilt melk drinken. Wat doe je eerst? | Een beker pakken | Het glas leegdrinken § Er zit nog niets in. | De beker afwassen § Dat doe je na het drinken. | De melk opdrinken § Je hebt nog geen beker. | Eerst een beker, dan melk erin.
1 | De robot staat voor een muur. Je zegt: loop. Wat gebeurt er? | Hij botst | Hij klimt eroverheen § Dat heb je niet gezegd. | Hij verft de muur § Dat heb je niet gezegd. | Hij loopt eromheen § Dat bedenkt hij niet zelf. | Een robot doet precies wat je zegt.
1 | Je plant een zaadje. Wat doe je als laatste? | Water geven | Een gat maken § Dat doe je als eerste. | Het zaadje in het gat leggen § Daarna moet er nog aarde op. | Aarde op het zaadje doen § Daarna doe je nog iets. | Eerst een gat, dan het zaadje, dan aarde. Aan het eind geef je water.
1 | Rood, blauw, rood, blauw. Wat komt nu? | Rood | Blauw § Blauw was net aan de beurt. | Geel § Geel zit niet in de rij. | Groen § Groen zit niet in de rij. | De kleuren wisselen steeds.
1 | Klap, stamp, klap, stamp. Wat doe je nu? | Klappen | Stampen § Stampen deed je net. | Springen § Dat zit niet in de rij. | Zitten § Dat zit niet in de rij. | Na stampen komt klappen.
1 | De robot moet twee stappen lopen. Hoe vaak zeg je: stap? | Twee keer | Eén keer § Dan loopt hij maar één stap. | Drie keer § Dat is er één te veel. | Nul keer § Dan loopt hij niet. | Voor elke stap zeg je één keer stap.
1 | Je wilt brood met kaas. Je pakt brood. Wat nu? | Kaas erop doen | De tafel verven § Dat hoort er niet bij. | Je jas aandoen § Dat hoort er niet bij. | De kaas kopen in Spanje § Dat hoeft niet. | De kaas moet nog op het brood.
1 | Groot, klein, klein, groot, klein, klein. Wat komt nu? | Groot | Klein § Klein was al twee keer. | Rood § Het gaat om groot en klein. | Dik § Het gaat om groot en klein. | Na twee keer klein komt groot.
1 | De robot moet naar de deur. Hij loopt verkeerd. Wat doe je? | De stappen nakijken | Boos worden op de robot § De robot deed wat je zei. | De deur weghalen § De stappen moeten beter. | Hetzelfde nog eens zeggen § Dan gaat het weer fout. | Zoek welke stap fout was.
2 | Je bakt een ei. Wat is de goede volgorde? | Pan warm, ei erin, ei eruit | Ei eruit, ei erin, pan warm § Er zit nog geen ei in de pan. | Ei erin, ei eruit, pan warm § De pan is dan nog koud. | Pan warm, ei eruit, ei erin § Het ei moet er eerst in. | Eerst wordt de pan warm. Dan bak je het ei.
2 | De robot kijkt naar rechts. Je zegt: draai om. Waar kijkt hij nu heen? | Naar links | Naar rechts § Daar keek hij eerst naar. | Naar boven § Dan heeft hij maar half gedraaid. | Naar beneden § Dan heeft hij maar half gedraaid. | Omdraaien is de andere kant op kijken.
2 | Drie keer: zet een stap. Hoeveel stappen zijn dat? | 3 | 1 § Je doet het drie keer. | 6 § Je doet één stap per keer. | 0 § Je zet wel stappen. | Drie keer één stap is drie stappen.
2 | Je zegt: robot, doe de jas aan. Hij doet niets. Waarom? | Hij kent de kleine stapjes niet | Hij vindt de jas lelijk § Een robot vindt niets lelijk. | Hij heeft het te warm § Een robot voelt dat niet. | Hij is boos § Een robot wordt niet boos. | Zeg elk stapje: pak, arm erin, rits dicht.
2 | De bal ligt 2 vakjes naar rechts. Welke route is het kortst? | 2 naar rechts | 3 naar rechts, 1 naar links § Je gaat te ver. Dan moet je terug. | 1 omhoog, 2 naar rechts, 1 omlaag § Je komt er wel. Maar het is een omweg. | 2 naar links § Dat is de verkeerde kant op. | De kortste route heeft de minste vakjes.
3 | Welke opdracht is het duidelijkst voor een robot? | Loop 4 stappen vooruit | Loop een klein stukje § De robot weet niet hoe ver dat is. | Ga daar maar heen § De robot weet niet waar daar is. | Doe wat je denkt dat goed is § Een robot kan niet zelf denken wat goed is. | Een robot heeft een precies aantal nodig.
3 | Je recept zegt: roer, doe meel in de kom, eet op. Wat is er mis? | De volgorde klopt niet | Er staan te veel woorden in § Het zijn er juist weinig. | Er moet een plaatje bij § Dat kan, maar daardoor gaat het niet mis. | Meel mag nooit in een kom § Dat mag juist wel. | Eerst moet het meel in de kom. Dan pas roer je.
3 | Je schrijft: klap, klap, klap, klap, klap. Hoe zeg je dat korter? | Herhaal 5 keer: klap | Herhaal 1 keer: klap § Dan klap je maar één keer. | Herhaal 10 keer: klap § Dan klap je tien keer. | Klap en stop § Dan klap je maar één keer. | Met herhalen schrijf je de opdracht maar één keer op.
3 | Twee kinderen vinden een andere weg naar de schat. Mag dat? | Ja, als ze er allebei komen | Nee, er is altijd één weg § Vaak zijn er meer goede wegen. | Nee, de eerste wint altijd § Het gaat erom of de weg klopt. | Ja, maar dan is er geen schat § De schat ligt er gewoon nog. | Er zijn vaak meer goede oplossingen.
4 | Wat is een algoritme? | Een recept voor pannenkoeken | Een foto van pannenkoeken § Een foto vertelt niet wat je moet doen. | Een bord met warme pannenkoeken § Dat is het resultaat, niet de stappen. | De smaak van pannenkoeken § Een smaak is geen stappenplan. | Een algoritme is een precies stappenplan. Een recept dus ook.
4 | Wat komt er na 2, 4, 8, 16? | 32 | 18 § Er komt niet steeds 2 bij. | 20 § Er komt niet steeds 4 bij. | 24 § Er komt niet steeds 8 bij. | Elk getal is twee keer het getal ervoor.
4 | Je stappenplan werkt niet. Wat doe je het eerst? | Stap voor stap nalopen | Alles weggooien § Vaak is er maar één stap fout. | Nog sneller lezen § Dan mis je de fout juist. | Een andere kleur kiezen § Een kleur verandert de stappen niet. | Loop de stappen na tot je ziet waar het misgaat.
5 | Wat hoort bij de ruit in een stroomschema? | Een vraag met ja of nee | Het einde van het schema § Dat heeft een eigen vorm, vaak een ovaal. | Een lange uitleg § Uitleg zet je niet in een ruit. | Een opdracht zonder keuze § Een gewone opdracht staat in een rechthoek. | Bij een ruit splitst het schema: ja gaat de ene kant op, nee de andere.
5 | Je zoekt een naam in een stapel ongesorteerde kaartjes. Hoe zoek je zeker goed? | Kaartje voor kaartje | Alleen het bovenste kaartje § De naam kan overal zitten. | Alleen in het midden kijken § Dat helpt pas als de stapel op volgorde ligt. | Tien kaartjes overslaan § Dan kun je de naam missen. | Ligt niets op volgorde, dan moet je alles langs tot je het vindt.
5 | Plan A heeft 12 stappen, plan B heeft 7 stappen. Beide werken altijd. Welk plan is efficiënter? | Plan B | Plan A § Meer stappen kost meer tijd. | Allebei evenveel § Ze werken beide, maar het ene is korter. | Dat weet je nooit § Je kunt de stappen gewoon tellen. | Efficiënt is: hetzelfde bereiken met minder werk.
6 | Je organiseert een schoolfeest. Je splitst het in muziek, eten en versiering. Hoe heet dat? | Decompositie | Debuggen § Dat is fouten zoeken. | Programmeren § Je schrijft nog geen code. | Sorteren § Je zet niets op volgorde. | Een groot probleem in stukken knippen heet decompositie.
6 | Je raadt een getal van 1 tot 100. Je hoort alleen hoger of lager. Wat is de snelste manier? | Steeds in het midden raden | Bij 1 beginnen en optellen § Dat kan wel 100 beurten duren. | Steeds een willekeurig getal zeggen § Dan heb je geluk nodig. | Eerst alle even getallen van 1 tot 100 noemen § Dat zijn er al 50. | Bij elke beurt valt de helft weg. In 7 beurten vind je het altijd.
6 | Welke test is het belangrijkst voor een plan dat getallen sorteert? | Ook een rij met twee gelijke getallen | Alleen de rij 1, 2, 3 § Die staat al op volgorde, dus je test bijna niets. | Alleen een rij getallen die je mooi vindt § Mooi zegt niets over goed werken. | Een rij woorden over dieren § Het plan is voor getallen. | Test ook bijzondere gevallen. Daar gaat het vaak mis.
7 | Een metrokaart laat bochten en afstanden weg. Hoe heet dat in de informatica? | Abstractie | Compressie § Dat is een bestand kleiner maken. | Decompositie § Dat is een probleem in stukken verdelen. | Versleuteling § Dat is gegevens onleesbaar maken. | Je laat weg wat niet nodig is om je doel te bereiken.
7 | Waarvoor gebruik je pseudocode? | Om je idee uit te werken voor je programmeert | Om de computer sneller te laten rekenen § De computer voert pseudocode niet uit. | Om de code geheim te houden voor andere makers § Pseudocode is juist makkelijk te lezen. | Om fouten van gebruikers te bestraffen § Daar heeft het niets mee te maken. | In gewone taal denk je eerst de stappen uit. Daarna schrijf je de code.
7 | Lees: herhaal tot de emmer vol is: giet een beker water erin. Wanneer stopt dit? | Als de emmer vol is | Na precies één beker § Je blijft gieten tot de voorwaarde klopt. | Als het water warm is § De temperatuur staat niet in het plan. | Nooit, want er staat geen getal § De voorwaarde bepaalt het einde. | Een herhaling met een voorwaarde stopt als die waar is. § voorwaarde
8 | Je zoekt met binair zoeken in een gesorteerde lijst van 1000 namen. Hoeveel stappen heb je hooguit nodig? | 10 | 100 § Je gooit steeds de helft weg, dat gaat sneller. | 500 § Dat is ongeveer het gemiddelde bij één voor één zoeken. | 1000 § Dat is het maximum bij lineair zoeken. | 2 tot de tiende macht is 1024. Na 10 keer halveren blijft er één over.
8 | Welke voorwaarde geldt voor binair zoeken? | De lijst moet gesorteerd zijn | De lijst mag alleen getallen bevatten § Met namen op alfabet kan het ook. | De lijst moet korter zijn dan 100 § Juist bij lange lijsten is het handig. | De lijst mag geen even aantal hebben § Een even aantal is geen probleem. | Alleen op volgorde weet je zeker welke helft weg kan.
8 | Bubbelsorteren vergelijkt steeds twee buren en wisselt ze als ze verkeerd staan. Wat staat na één ronde zeker goed? | Het grootste getal achteraan | Het kleinste getal vooraan § Dat schuift per ronde maar één plek op. | De hele rij van klein naar groot § Vaak zijn er meer rondes nodig. | Het middelste getal in het midden § Dat is na één ronde niet zeker. | Van klein naar groot sorteren schuift het grootste getal in één ronde naar achteren.
9 | Een algoritme vergelijkt elke leerling met elke andere leerling. Het aantal leerlingen wordt 10 keer zo groot. Hoeveel meer werk is dat ongeveer? | 100 keer | 10 keer § Elke leerling vergelijkt ook met 10 keer zo veel anderen. | 20 keer § Je telt op, maar je moet vermenigvuldigen. | 1000 keer § Dat hoort bij groepjes van drie. | Het aantal paren groeit met het kwadraat: 10 x 10 = 100.
9 | Een routeplanner kiest bij elke kruising de kortste volgende weg. Waarom vindt hij soms niet de kortste route? | De beste stap nu is niet altijd het beste geheel | Kortste wegen zijn altijd afgesloten § Dat is niet zo en ook niet de reden. | Computers kunnen geen afstanden vergelijken § Dat kunnen ze juist heel goed. | Kruisingen veranderen elke seconde van plek § Kruisingen liggen vast. De fout zit in de manier van kiezen. | Zo'n gretige aanpak kijkt niet vooruit. Een omweg nu kan later winst zijn.
9 | Waarom controleer je een algoritme met een lege lijst? | Randgevallen geven vaak fouten | Lege lijsten komen het meest voor § Ze komen zelden voor, maar moeten wel werken. | Dan hoef je verder niet te testen § Je test ook gewone lijsten. | Een lege lijst duurt het langst § Een lege lijst is juist het snelst. | Programma's gaan vaak stuk op grenzen: niets, één ding of het maximum.
`,'stap');
situaties('stappen',`
4 | Je legt aan een robot uit hoe hij thee zet. Hij giet het water naast de beker. Welke opdracht ontbrak? | Zet de beker onder de ketel | Drink de warme thee langzaam op § Dat komt pas aan het eind. | Koop nieuwe thee § Daardoor giet hij niet mis. | Ruim de tafel af § Daarmee staat de beker nog niet goed. | De robot raadt niet waar de beker moet staan.
5 | Een plan zegt: als het regent, pak een paraplu, anders een zonnebril. Het is bewolkt en droog. Wat pakt de robot? | Een zonnebril | Een paraplu en laarzen § Dat geldt alleen als het regent. | Allebei § Het plan kiest één van de twee. | Niets § Bij anders staat ook een opdracht. | Het regent niet. Dan volgt de robot het deel na anders. § voorwaarde
6 | De hele school gaat nu door één deur naar buiten. Dat duurt 10 minuten. Wat maakt het plan efficiënter? | Twee deuren tegelijk gebruiken | Iedereen twee keer naar buiten laten gaan § Dat duurt langer. | De deur blauw verven § Een kleur maakt het niet sneller. | De langste rij eerst tellen § Tellen kost extra tijd. | Twee rijen tegelijk halveert de tijd bijna.
7 | Een postbode heeft 8 adressen. Hij wil zo min mogelijk fietsen. Wat is het belangrijkste gegeven? | De afstanden tussen de adressen | De kleuren van alle voordeuren in de straat § Die hebben geen invloed op de afstand. | De namen van alle bewoners in die straat § Die maken de route niet korter. | Het gewicht van zijn fiets § Dat is bij elke route gelijk. | Laat weg wat niet nodig is en houd de afstanden over.
8 | Een app zoekt in een lijst van 1 miljoen klanten van voor naar achter. Hij is traag. Wat is de beste verbetering? | De lijst sorteren en binair zoeken | De lijst in een groter lettertype tonen § Dat verandert niets aan het zoeken. | De klanten een nieuwsbrief sturen § Dat heeft niets met zoeken te maken. | De app elke minuut herstarten § Het algoritme blijft even traag. | Binair zoeken heeft hier hooguit 20 stappen nodig in plaats van een miljoen.
9 | Een ziekenhuis plant operaties met een algoritme dat altijd de kortste operatie eerst doet. Wat is het nadeel? | Lange operaties blijven steeds wachten | Er worden te weinig operaties gedaan § Zo haal je er juist veel op een dag. | Het algoritme kan geen tijden lezen § Dat kan het prima. | Korte operaties zijn altijd gevaarlijk § Kort is niet vanzelf gevaarlijker. Het probleem zit in de volgorde. | Snel voor de meesten kan oneerlijk zijn voor enkelen. Je kiest dus ook een waarde. § wereld
`,'stap');
vragen('code',`
3 | Wat is een programma? | Een rij opdrachten voor de computer | Een kabel naar de computer § Een kabel is een ding. | Een hoes voor de computer § Een hoes beschermt alleen. | Een tafel voor de computer § Daar staat de computer op. | De computer voert de opdrachten één voor één uit.
3 | Wat is een bug? | Een fout in een programma | Een klein dier in de tuin § Dat is ook een bug in het Engels, maar niet hier. | Een snelle computer § Een bug maakt een programma juist minder goed. | Een knop op het toetsenbord § Er is geen toets die zo heet. | Bij programmeren is een bug een fout.
3 | Herhaal 4 keer: spring. Hoe vaak springt de kat? | 4 keer | 1 keer § De opdracht wordt herhaald. | 5 keer § Je telt er één te veel. | 8 keer § Per keer is het één sprong. | Bij elke herhaling springt de kat één keer.
3 | Herhaal 2 keer: stap, draai. Wat doet de robot? | Stap, draai, stap, draai | Stap, stap, draai, draai § De twee opdrachten horen steeds bij elkaar. | Eén stap en één draai § Dat is maar één keer. | Draai, stap, draai, stap § De robot begint met stap. | De robot doet het hele rijtje twee keer.
3 | Waarom test je je programma? | Om te zien of het goed werkt | Om de computer wakker te maken § Een computer slaapt niet zoals jij. | Om het langer te maken § Testen voegt niets toe. | Om de muis te vinden § Daar is testen niet voor. | Met testen vind je fouten.
3 | Als je op de vlag klikt, loopt de kat. Je wilt dat de kat loopt. Wat doe je? | Op de vlag klikken | Op de kat blazen § De computer voelt dat niet. | Heel lang wachten § Zonder klik begint het niet. | De computer uitzetten § Dan gebeurt er niets meer. | Het programma start pas als je klikt.
3 | De kat moet naar rechts, maar gaat naar links. Wat verander je? | De richting | Het geluid § Geluid verandert de richting niet. | De naam van de kat § Een naam verandert niets aan het lopen. | De kleur van de kat § Een kleur verandert niets aan het lopen. | In de opdracht staat de verkeerde richting.
3 | Welke opdracht past in een herhaling? | Trap 10 keer met je voet | Word één keer wakker § Dat doe je maar één keer. | Trek één keer je jas aan § Dat doe je maar één keer. | Doe één keer de deur open § Dat doe je maar één keer. | Een herhaling is handig als je iets vaker doet.
3 | Loop 2 stappen. Loop 3 stappen. Hoe ver ben je? | 5 stappen | 2 stappen § Je loopt daarna nog verder. | 3 stappen § Je had er al 2 gelopen. | 6 stappen § Je deed keer. Hier tel je op. | 2 en 3 is samen 5.
3 | Waar begint de computer met je programma? | Bij de bovenste opdracht | Bij de onderste opdracht § De computer leest van boven naar beneden. | Bij de mooiste opdracht § Een computer weet niet wat mooi is. | Bij de langste opdracht § De lengte maakt niet uit. | De computer leest van boven naar beneden.
3 | De robot zegt hoi. Dan zegt hij doei. Wat staat bovenaan? | Zeg hoi | Zeg doei § Dat komt als tweede. | Zeg niets § Hij zegt wel iets. | Hoi en doei samen § Hij zegt ze na elkaar. | Wat eerst gebeurt, staat bovenaan.
3 | Je spel is te moeilijk. Wat verander je? | De snelheid | Je stoel § Daar wordt het spel niet anders van. | De oplader § Die geeft alleen stroom. | Je tafel § Daar wordt het spel niet anders van. | In het programma maak je alles wat langzamer. § maker
4 | Als het donker is, dan gaat de lamp aan. Het is licht. Wat doet de lamp? | Niets | Hij gaat aan § Dat gebeurt alleen als het donker is. | Hij gaat stuk § Daar staat niets over in de opdracht. | Hij knippert § Daar staat niets over in de opdracht. | De voorwaarde is niet waar. Er gebeurt dus niets.
4 | Wat is debuggen? | Fouten zoeken en oplossen | Een nieuw spel kopen § Dat heeft niets met code te maken. | Je computer schoonmaken § Een bug zit in de code. | Een programma sneller typen § Typsnelheid lost geen fouten op. | Debuggen is een bug vinden en weghalen.
4 | Herhaal 3 keer: zeg hoi, zeg hoi. Hoe vaak hoor je hoi? | 6 keer | 3 keer § Per ronde hoor je twee keer hoi. | 2 keer § Je hebt het herhalen vergeten. | 5 keer § Je moet keer doen, niet plus. | Per ronde 2 keer. 3 rondes: 3 x 2 = 6.
4 | Wat is een gebeurtenis in een programma? | Een klik van de speler | De naam van het programma § Een naam start niets. | De kleur van het scherm § Een kleur start niets. | Een fout in de code § Dat is een bug. | Een gebeurtenis start een stuk code.
5 | De variabele punten is 5. Dan staat er: maak punten 3 meer. Hoeveel is punten nu? | 8 | 3 § De 3 komt erbij, hij vervangt de 5 niet. | 53 § Je telt de getallen op, je plakt ze niet aan elkaar. | 5 § Er komt juist iets bij. | 5 + 3 = 8. De variabele onthoudt de nieuwe waarde.
5 | Waarom gebruik je in een spel een variabele voor de levens? | Het aantal verandert steeds | De levens krijgen dan een kleur § Een variabele bewaart een waarde, geen kleur op zich. | Het spel laadt dan veel sneller § Een variabele maakt het laden niet sneller. | De speler kan dan niet verliezen § Bij nul levens stopt het spel gewoon. | Een variabele onthoudt een waarde die kan veranderen.
5 | Als score groter is dan 10, dan win je. Je score is 10. Wat gebeurt er? | Je wint nog niet | Nu win je § 10 is niet groter dan 10. | Je score wordt 0 § Dat staat er niet. | Het spel is kapot § Het programma doet precies wat er staat. | 10 is gelijk aan 10, niet groter. Pas bij 11 win je.
5 | Een kat loopt een vierkant. Herhaal 4 keer: loop 10, draai ... Hoeveel graden? | 90 graden | 45 graden § Dan loop je na 4 keer pas een halve ronde. | 180 graden § Dan loop je steeds heen en terug. | 360 graden § Dan kijk je weer dezelfde kant op. | Een vierkant heeft vier rechte hoeken van 90 graden.
6 | Welke code laat 10 keer een ster zien met de minste regels? | Herhaal 10 keer: teken ster | Tien keer onder elkaar: teken ster § Dat werkt, maar kost tien regels. | Teken ster en stop § Dan zie je er maar één. | Als ster, dan teken 10 § Dat is geen herhaling, maar een keuze. | Een lus schrijft de opdracht maar één keer op.
6 | Als het regent EN het koud is, blijf je binnen. Het regent, maar het is warm. Wat doe je? | Niet binnenblijven | Binnenblijven § Bij EN moeten allebei de delen waar zijn. | De helft van de tijd binnenblijven § Een voorwaarde is waar of niet waar. | Wachten tot het sneeuwt § Daar staat niets over. | Maar één deel is waar, dus de hele voorwaarde is niet waar.
6 | Als het regent OF waait, gaat het feest niet door. Het waait en het is droog. Wat gebeurt er? | Het feest gaat niet door | Het feest gaat door § Bij OF is één ware voorwaarde genoeg. | Het feest gaat half door § Een voorwaarde is waar of niet waar. | Het feest begint later § Daar staat niets over. | Bij OF is het genoeg als één van de twee waar is.
7 | Wat is het voordeel van een functie? | Je schrijft de code één keer | Het programma bevat nooit meer fouten § Ook in een functie kan een fout zitten. | De code werkt zonder computer § Code heeft altijd iets nodig dat hem uitvoert. | De gebruiker ziet alle code van het programma § Dat heeft niets met functies te maken. | Je roept een functie steeds opnieuw aan. Een fout herstel je op één plek.
7 | Een lijst heet dieren en bevat kat, hond, vis. In veel programmeertalen begint tellen bij 0. Wat is dieren[1]? | hond | kat § Kat staat op plek 0. | vis § Vis staat op plek 2. | dieren § Dat is de naam van de lijst. | Plek 0 is kat, plek 1 is hond, plek 2 is vis.
7 | Je programma stopt meteen en meldt dat er een haakje ontbreekt. Wat voor fout is dit? | Een syntaxfout | Een logische fout § Dan draait het programma wel, maar met een verkeerde uitkomst. | Een netwerkfout § Het gaat om de tekst van de code. | Een fout van de gebruiker § De fout staat in de code zelf. | De code volgt de schrijfregels van de taal niet.
8 | Een functie heet oppervlakte(lengte, breedte). Wat zijn lengte en breedte? | Parameters | Herhalingen § Er wordt niets herhaald. | Gebeurtenissen § Een gebeurtenis start code, zoals een klik. | Commentaren § Commentaar slaat de computer over. | Via parameters geef je waarden mee aan een functie.
8 | x = 2. Herhaal 3 keer: x = x * 2. Wat is x aan het eind? | 16 | 6 § Je doet 3 keer keer 2, niet één keer keer 3. | 8 § Je begint al bij 2, dus 2, 4, 8, 16. | 12 § Je telt op, maar je moet vermenigvuldigen. | 2 wordt 4, dan 8, dan 16.
8 | Waarom zet je commentaar in je code? | Zodat anderen je keuzes begrijpen | Zodat de computer sneller rekent § De computer slaat commentaar over. | Zodat gebruikers een reactie kunnen sturen § Dit commentaar staat alleen in de code. | Zodat fouten vanzelf verdwijnen § Commentaar verbetert geen fouten. | Over een half jaar begrijp je zo zelf ook nog wat je deed.
9 | Wat is 17 modulo 5? | 2 | 3 § Dat is hoe vaak 5 erin past, niet de rest. | 3,4 § Dat is de gewone deling. | 12 § Dat is 17 min 5. | 5 past 3 keer in 17, dat is 15. De rest is 2.
9 | teller = 0. Zolang teller kleiner is dan 5: print teller. Wat gaat er mis? | De lus stopt nooit | De lus begint nooit § 0 is kleiner dan 5, dus hij begint wel. | De lus stopt na 5 keer § Teller verandert nergens, dus blijft de voorwaarde waar. | De lus print alleen de 5 § Teller blijft steeds 0. | Er ontbreekt: maak teller 1 meer. Daardoor blijft de voorwaarde altijd waar.
9 | NIET (A OF B) is hetzelfde als... | NIET A EN NIET B | NIET A OF NIET B § Dan is het al waar als één van de twee onwaar is. | A EN B § Dan zijn ze juist allebei waar. | A OF NIET B § Dan mag A waar zijn, en dat mag hier niet. | Geen van beide mag waar zijn: A niet en B ook niet.
`,'voorwaarde');
situaties('code',`
4 | In je spel gaat de deur open als je de sleutel hebt. De deur gaat altijd open. Wat vergat je? | De voorwaarde bij de deur | Een mooie kleur voor de deur § Een kleur bepaalt niet of hij opengaat. | Een geluid bij de deur § Geluid bepaalt niet of hij opengaat. | Een tweede deur § Dan heb je twee deuren met dezelfde fout. | Zonder als-dan controleert het spel niet of je de sleutel hebt.
5 | Je telt punten in je spel. Een nieuwe ronde begint niet op 0. Wat voeg je toe? | Maak score 0 bij de start | Maak score 1 meer bij de start § Dan komt er nog een punt bij. | Verberg de score bij de start § Dan zie je hem niet, maar hij is nog niet 0. | Herhaal de score 10 keer § Daarmee zet je hem niet terug. | Een variabele houdt zijn waarde tot jij hem verandert.
6 | Een kassaprogramma geeft korting als je 3 of meer broden koopt. Welke test is het slimst? | 2, 3 en 4 broden | Alleen 100 broden § Dan test je de grens niet. | 1 brood op drie dagen § Dan test je steeds hetzelfde geval. | 3 taarten § Het gaat om broden. | Test net onder, op en net boven de grens. Daar zitten vaak fouten. § stap
7 | Je programma berekent het gemiddelde van 4 en 6 en zegt 7. In de code staat 4 + 6 / 2. Wat is de fout? | Er ontbreken haakjes | Een computer kan niet delen § Dat kan hij prima. | Er staan te weinig getallen § De twee getallen staan er. | De computer rondt af § 7 komt door de volgorde, niet door afronden. | De computer deelt eerst: 6 / 2 = 3 en 4 + 3 = 7. Met (4 + 6) / 2 krijg je 5.
8 | Een klasgenoot schrijft een functie a(x) die de btw berekent. Wat maakt de code beter leesbaar? | Een naam als berekenBtw(bedrag) | Alle code op één regel zetten § Dat is juist lastiger te lezen. | De functie b noemen in plaats van a § Dat zegt nog steeds niets. | Alle witregels verwijderen § Witruimte helpt juist bij het lezen. | Een goede naam vertelt wat een functie doet. § maker
9 | Een webformulier vraagt je leeftijd. Iemand typt: elf. Het programma loopt vast. Wat is de beste oplossing? | De invoer controleren voor je ermee rekent | De gebruiker de schuld geven § Een programma moet tegen verkeerde invoer kunnen. | De leeftijd zelf verzinnen § Dan reken je met onjuiste gegevens. | Het veld onzichtbaar maken § Dan kan niemand nog iets invullen. | Goede programma's controleren invoer en geven een duidelijke melding. § maker
`,'voorwaarde');

// ===== Domein M · Ontwerpen en maken (po 23A, vo 22A) en domein I · Zoeken en informatie (po 22B, vo 21B) =====
vragen('maken',`
1 | Wat kun je op een tablet maken? | Een tekening | Een echte taart § Een taart bak je in de oven. | Een warme trui § Een trui brei je. | Een natte sneeuwpop § Die maak je buiten. | Met een tekenapp maak je een tekening.
1 | Je maakt een kaart voor oma. Wat past erop? | Een lieve tekst voor oma | De naam van een vreemde § De kaart is voor oma. | Een som over vis § Dat past niet bij een kaart. | Helemaal niets § Dan is het geen kaart. | Denk aan wie de kaart krijgt.
1 | Je tekent iets fout op de tablet. Wat doe je? | Ik gum het weg | Ik gooi de tablet weg § De tablet is nog goed. | Ik kras op het scherm § Dan gaat het scherm stuk. | Ik verf het scherm wit § Dan zie je niets meer. | In een tekenapp zit een gum.
1 | Je maakt een filmpje van je beer. Wat heb je nodig? | Een camera | Een printer § Een printer zet iets op papier. Filmen kan hij niet. | Een lamp met verf § Daar maak je geen film mee. | Een lege doos § Daar kun je niet mee filmen. | De camera neemt het beeld op.
1 | Mila maakte een tekening. Mag jij zeggen dat jij het deed? | Nee, Mila maakte hem | Ja, als hij mooi is § Ook dan is hij van Mila. | Ja, als Mila weg is § Ook dan is hij van Mila. | Ja, als jij hem vindt § Vinden is niet maken. | Wees eerlijk over wie iets maakte.
1 | Wat doe je voor je een filmpje maakt? | Bedenken wat je laat zien | Meteen stoppen § Dan heb je geen filmpje. | De camera nat maken § Dan gaat hij stuk. | Het licht uitdoen § Dan zie je niets. | Eerst een plan, dan maken.
1 | Je verhaal gaat over een hond. Welke foto past? | Een foto van een hond | Een foto van een fiets § Die past niet bij het verhaal. | Een foto van de regen § Die past niet bij het verhaal. | Een foto van een brood § Die past niet bij het verhaal. | Het beeld hoort bij het verhaal.
1 | Je vriend zegt: de letters zijn te klein. Wat doe je? | Ik maak ze groter | Ik word heel boos § Je vriend helpt je. | Ik maak ze nog kleiner § Dan lees je ze helemaal niet. | Ik haal ze allemaal weg § Dan staat er niets meer. | Met een tip wordt je werk beter.
1 | Wat hoor je bij een filmpje? | Geluid | Een geur § Een scherm heeft geen geur. | Een smaak § Je kunt een film niet proeven. | Een kriebel § Een film voel je niet. | In een film hoor je praten of muziek.
1 | Donkere letters of lichte letters op wit papier? Wat lees je goed? | Donkere letters | Witte letters § Wit op wit zie je niet. | Lichtgele letters § Geel op wit zie je slecht. | Letters zonder kleur § Die zie je niet. | Donker op wit kun je goed lezen.
1 | Je tekening is af. Aan wie vraag je een tip? | Aan mijn juf of vriend | Aan de tafel § Een tafel praat niet. | Aan mijn schoen § Een schoen praat niet. | Aan de deur § Een deur praat niet. | Een ander ziet soms iets nieuws.
1 | Mag Sem in jouw filmpje? | Alleen als Sem ja zegt | Ja, altijd § Sem mag ook nee zeggen. | Ja, als Sem slaapt § Vraag het als hij wakker is. | Ja, als hij grappig kijkt § Misschien vindt Sem dat niet leuk. | Vraag het eerst. § gedrag
2 | Wat komt eerst als je een poster maakt? | Bedenken wat erop komt | De poster ophalen bij de printer § Hij is nog niet klaar. | De poster op de muur plakken § Hij moet eerst gemaakt worden. | De poster weggooien § Je hebt nog niets. | Eerst denken, dan maken.
2 | Waarvoor is een titel? | Dan weet je waar het over gaat | Dan is het papier voller § Daar is een titel niet voor. | Dan gaat de computer sneller § Een titel verandert dat niet. | Dan hoef je niets te schrijven § De rest moet er ook nog staan. | De titel staat boven je werk.
2 | Je maakt een spel voor kleuters. Wat past goed? | Grote plaatjes | Heel lange teksten § Kleuters kunnen nog niet goed lezen. | Moeilijke sommen § Die kennen kleuters nog niet. | Heel kleine knopjes § Die zijn lastig te raken. | Denk aan de kinderen die het spel spelen.
2 | Je laat je filmpje zien. Niemand hoort je stem. Wat doe je? | Het opnieuw opnemen, harder | Zeggen dat ze beter moeten luisteren § Het geluid staat te zacht. | Het filmpje zo laten § Dan hoort nog steeds niemand je. | Alle kleuren veranderen § Kleuren helpen niet bij geluid. | Eerst test je het. Daarna maak je het beter.
2 | Je gebruikt een tekening van Noor. Wat zet je erbij? | Gemaakt door Noor | Gemaakt door mij § Noor maakte de tekening. | Gemaakt door niemand § Iemand maakte hem wel. | Helemaal niets § Dan weet niemand dat Noor het maakte. | Schrijf de naam van de maker erbij.
3 | Hoeveel tekst zet je op één dia? | Een paar korte zinnen | Je hele verhaal § Dan gaat iedereen lezen en niet luisteren. | Honderd woorden in kleine letters § Kleine letters kan niemand achter in de klas lezen. | Alleen losse letters § Dan begrijpt niemand het. | Jij vertelt. De dia helpt met een paar woorden of een beeld.
3 | Wat is goede feedback? | Je titel is goed, je letters zijn klein | Ik vind het stom en ik snap het niet § Daar kan de maker niets mee. | Het is wel oké, denk ik, of toch niet § De maker weet niet wat beter kan. | Mijn werk is veel mooier § Dat gaat niet over het werk van de ander. | Zeg wat goed is en wat beter kan.
3 | Op je foto staat links een prullenbak. Je wilt alleen je hond. Wat doe je? | De foto bijsnijden | De foto lichter maken § De prullenbak blijft dan staan. | De foto een andere naam geven § Dan zie je hem nog steeds. | De foto kopiëren § Dan heb je hem twee keer. | Met bijsnijden haal je een stuk van de rand weg.
3 | Voor wie maak je een poster over een buurtfeest? | Voor mensen uit de buurt | Voor mensen in een ander land § Die komen niet naar je feest. | Voor dieren in het bos § Die kunnen niet lezen. | Voor niemand § Dan hoef je hem niet te maken. | Bedenk altijd wie jouw poster gaat lezen.
4 | Je zoekt een foto voor je werkstuk. Welke mag je zeker gebruiken? | Een foto die je zelf maakte | De eerste foto die je vindt § Die is van iemand anders. | Een foto uit de krant § Die is van een fotograaf. | De mooiste foto van een site § Mooi betekent niet dat het mag. | Van je eigen foto ben jij de maker.
4 | Wat is het beste moment om je spel te laten testen? | Als er een eerste versie is | Als het al in de winkel ligt § Dan kun je moeilijk nog iets veranderen. | Voordat je iets hebt bedacht § Dan valt er nog niets te testen. | Nooit, want jij kent het al § Juist anderen zien wat onduidelijk is. | Test vroeg. Dan kun je nog makkelijk iets veranderen.
4 | Waarom maakt een ontwerper eerst een schets? | Die is snel te veranderen | Die is mooier dan het echte werk § Een schets is juist ruw. | Die hoef je niet te bekijken § Je bekijkt hem juist om te kiezen. | Die werkt meteen als app § Een schets doet nog niets. | Op papier probeer je snel een paar ideeën.
5 | Voor wie geldt auteursrecht op een tekening? | Voor de maker, ook als die een kind is | Alleen voor beroemde kunstenaars § Iedereen die iets maakt, krijgt auteursrecht. | Alleen voor wie ervoor betaalt bij de overheid § Je krijgt het vanzelf en gratis. | Voor degene die hem het eerst deelt § Delen maakt je geen maker. | Auteursrecht krijg je vanzelf als je iets eigens maakt.
5 | Waarom maak je een storyboard voor een film? | Dan weet je welke beelden je nodig hebt | Dan hoef je niet meer te filmen § De tekeningen zijn alleen het plan. | Dan krijgt de film vanzelf veel meer kijkers § Een plan levert geen kijkers op. | Dan is het geluid beter § Een storyboard gaat over beeld. | Met kleine tekeningen plan je de film vooraf.
5 | Je maakt een website voor opa's en oma's. Wat kies je? | Grote letters en duidelijke knoppen | Kleine letters en veel beweging § Dat is lastig te lezen. | Zo veel mogelijk moeilijke Engelse woorden § Niet iedereen begrijpt die. | Lichtgrijze tekst op wit § Dat heeft te weinig contrast. | Je past je ontwerp aan de doelgroep aan.
6 | Bij welke kleuren is het contrast het grootst? | Zwart op wit | Geel op wit § Die zijn allebei licht. | Donkerblauw op zwart § Die zijn allebei donker. | Rood op oranje § Die lijken veel op elkaar. | Hoe groter het verschil tussen licht en donker, hoe beter leesbaar.
6 | Je filmpje heeft muziek van een bekende zanger. Je zet het online. Wat klopt? | Je hebt toestemming nodig | Het mag altijd als je er de naam bij zet § Een naam noemen is geen toestemming. | Het mag altijd als het kort is § Er bestaat geen vaste veilige lengte. | Het mag altijd als je er niets aan verdient § Ook gratis delen vraagt om toestemming. | Kies liever muziek die je vrij mag gebruiken en kijk naar de licentie.
6 | Tijdens het testen klikt iedereen op de verkeerde knop. Wat is de beste conclusie? | De knop is niet duidelijk genoeg | De testers zijn niet slim genoeg § Als iedereen hetzelfde misdoet, ligt het aan het ontwerp. | Je had niet moeten testen § Juist door testen weet je dit nu. | De knop moet helemaal weg § Misschien is hij wel nodig, maar dan duidelijker. | Een goed ontwerp begrijp je zonder uitleg.
7 | Een foto heeft de licentie CC BY. Wat moet je doen? | De maker noemen | De maker betalen § Bij CC BY is hergebruik gratis. | De foto geheim houden § Je mag hem juist delen. | De foto na een maand verwijderen § Daar staat niets over in de licentie. | BY betekent: door. Je vermeldt dus de naam van de maker.
7 | Welke eis is goed te testen? | De pagina laadt binnen 3 seconden | De site moet mooi zijn § Mooi is voor iedereen anders. | De app moet leuk aanvoelen § Dat kun je zo niet meten. | De knoppen moeten goed zijn § Goed is te vaag om te controleren. | Een goede eis kun je meten of controleren.
7 | Je maakt een filmpje dat mensen wil overhalen minder plastic te gebruiken. Wat hoort daarbij? | Een duidelijke oproep aan het eind | Alle nadelen van je eigen idee § Dat past bij een neutraal verslag. | Zo weinig mogelijk beeld § Beeld helpt juist om te overtuigen. | Een lijst met de namen van alle vissen § Dat leidt af van je doel. | Wil je overtuigen, zeg dan duidelijk wat de kijker kan doen.
8 | Waarom zet je een beschrijving (alt-tekst) bij een afbeelding op een website? | Voor mensen die het beeld niet zien | Voor een snellere internetverbinding § Een beschrijving maakt de verbinding niet sneller. | Voor een hogere prijs van de foto § Dat heeft er niets mee te maken. | Voor het geheimhouden van de maker § Daar is de beschrijving niet voor. | Een schermlezer leest de beschrijving voor aan iemand die blind of slechtziend is.
8 | Je fotografeert een klasgenoot die duidelijk herkenbaar is en wilt de foto op je site zetten. Wat klopt? | Vraag eerst toestemming | Jij maakte de foto, dus het mag altijd § Ook de persoon op de foto heeft rechten. | Het mag als je de naam erbij zet § Dat maakt het juist minder privé. | Het mag als de foto grappig is § Voor de ander is dat misschien niet zo. | Als maker heb je auteursrecht, maar je klasgenoot heeft portretrecht en privacy.
8 | Je test twee versies van een knop bij dezelfde soort gebruikers. Waarom verander je maar één ding tegelijk? | Dan weet je waardoor het verschil komt | Dan hoef je geen gebruikers te zoeken § Voor een test heb je altijd gebruikers nodig. | Dan is de test altijd positief § De uitkomst kan ook tegenvallen. | Dan is het ontwerp na de test meteen klaar § Na de test verbeter je verder. | Verander je drie dingen, dan weet je niet welke het deed. § data
9 | Een foto heeft de licentie CC BY-NC. Voor welk gebruik heb je extra toestemming nodig? | In een reclame voor een winkel | In een werkstuk voor school § Dat is niet commercieel, dus het mag met naam. | In een gratis buurtkrant zonder winst § Dat is niet commercieel. | Op je eigen hobbysite zonder advertenties § Dat is niet commercieel. | NC betekent niet-commercieel. Reclame is wel commercieel.
9 | Hoelang duurt auteursrecht in Nederland na de dood van de maker? | 70 jaar | 7 jaar § Het duurt tien keer zo lang. | 20 jaar § Zo lang duurt een octrooi. | Voor altijd § Daarna komt het werk in het publieke domein. | Na 70 jaar mag iedereen het werk vrij gebruiken.
9 | Je app wordt veel gebruikt, maar mensen met een trillende hand haken af. Wat past bij inclusief ontwerpen? | Grotere knoppen voor iedereen | Een waarschuwing dat de app moeilijk is § Dan sluit je mensen nog steeds uit. | Een verbod voor deze gebruikers § Dat is uitsluiten en onnodig. | Een snellere animatie bij elke knop § Dat maakt het juist lastiger. | Wat nodig is voor de een, is vaak prettig voor iedereen.
`,'maker');
situaties('maken',`
4 | Je maakt een poster voor de rommelmarkt. Er komen weinig mensen, want niemand wist wanneer het was. Wat miste er? | De datum en de tijd | Een extra kleur § Een kleur vertelt niet wanneer het is. | Een grotere rand § Een rand vertelt niet wanneer het is. | Een plaatje van een kat § Dat vertelt niet wanneer het is. | Wat moet de lezer weten? Wat, waar en wanneer.
5 | Je wilt een liedje onder je filmpje voor school. Welke keuze is het veiligst? | Muziek die jullie zelf maakten | Een hit van de radio § Daar heb je toestemming voor nodig. | Een hit, maar dan zachter § Het blijft het werk van een ander. | Een hit zonder te vertellen welke § Dan gebruik je het nog steeds zonder toestemming. | Van eigen muziek ben jij de maker.
6 | Je prototype is van papier. Een klasgenoot zegt: dat is geen echte app. Wat antwoord je? | Zo test ik snel of het idee werkt | Klopt, daarom gooi ik het weg § Je kunt er juist veel van leren. | Papier is altijd beter dan een app § Het gaat om vroeg testen, daarna bouw je verder. | Dan stop ik met het project § Een prototype is juist het begin. | Met papier ontdek je fouten voordat je tijd in bouwen steekt.
7 | Je hebt met AI een afbeelding laten maken voor een wedstrijd zelfgemaakte kunst. Wat is eerlijk? | Vragen of AI mag en het melden | Zeggen dat je het zelf schilderde § Dat is niet waar. | Niets zeggen en hopen op winst § Dan misleid je de jury. | Er de naam van een klasgenoot onder zetten § Die heeft het ook niet gemaakt. | Wees open over hoe je werk is gemaakt.
8 | Een klant wil een site voor een zwembad. Hij zegt alleen: maak iets moderns. Wat doe je eerst? | Vragen wat bezoekers er moeten kunnen vinden | Meteen de hele site bouwen § Dan bouw je misschien het verkeerde. | De site van een ander groot zwembad kopiëren § Dat mag niet en past misschien niet. | De site zo vol mogelijk zetten § Dan vindt niemand wat hij zoekt. | Eerst het doel en de gebruikers, dan pas de vorm.
9 | Je site met informatie over vaccinaties krijgt pas veel bezoekers met een overdreven titel die niet klopt. Wat weegt het zwaarst? | De informatie moet eerlijk zijn | Zo veel mogelijk kliks halen § Kliks met een onware titel misleiden lezers. | De titel moet lang genoeg zijn § De lengte is hier niet het punt. | De concurrent doet het ook § Dat maakt misleiden niet goed. | Een maker heeft ook verantwoordelijkheid voor wat lezers gaan geloven. § bron
`,'maker');
vragen('zoeken',`
1 | Je wilt weten wat een uil eet. Wat zoek je? | Uil eten | Schoen kopen § Dat gaat niet over een uil. | Mooi weer § Dat gaat niet over een uil. | Groen § Dat gaat niet over een uil. | Kies woorden die bij je vraag passen.
1 | Waar vind je iets over vissen? | In een boek over dieren | In een lege doos § Daar staat niets in. | Op een witte muur § Daar staat niets op. | In je broekzak § Daar zit geen boek in. | Ook in boeken kun je dingen opzoeken.
1 | Is alles op internet waar? | Nee | Ja, altijd § Iedereen kan iets op internet zetten. | Ja, met een plaatje § Ook een plaatje kan nep zijn. | Ja, als het lang is § Lang is niet hetzelfde als waar. | Vraag een volwassene als je twijfelt.
1 | Op een foto heeft een varken vleugels. Is dat echt? | Nee, de foto is veranderd | Ja, varkens vliegen § Een varken heeft geen vleugels. | Ja, elke foto is echt § Een foto kun je veranderen. | Ja, in de winter § Ook dan vliegen varkens niet. | Met een computer kun je foto's veranderen.
1 | Je zoekt iets en vindt het niet. Wat doe je? | Een ander woord proberen | Op het scherm slaan § Dan gaat het scherm stuk. | Hetzelfde woord blijven typen § Dan vind je weer niets. | De tablet laten vallen § Dan gaat hij stuk. | Met een ander woord lukt het soms.
1 | Waar zie je vaak reclame? | Tussen twee filmpjes | In je eigen tekening § Die maak je zelf. | In een droom § Een droom maak je zelf. | In je eigen dagboek § Dat schrijf je zelf. | Reclame wil dat je iets koopt.
1 | Wie kan je helpen met zoeken? | Mijn juf | Mijn knuffel § Een knuffel kan niet zoeken. | De stoel § Een stoel kan niet helpen. | De regen § De regen kan niet helpen. | Vraag hulp aan iemand die het weet.
1 | Je wilt een plaatje van een olifant. Welk woord helpt? | Olifant | Muis § Dan krijg je een muis. | Dier § Dan krijg je allerlei dieren. | Grijs § Dan krijg je van alles in het grijs. | Typ precies wat je zoekt.
1 | Twee boeken zeggen hetzelfde. Wat denk je? | Dan klopt het waarschijnlijk | Het is vast niet waar § Twee keer hetzelfde helpt juist. | De boeken zijn stuk § Daar is niets mis mee. | Ik lees nooit meer § Lezen helpt je juist. | Zeggen meer boeken hetzelfde? Dat is een goed teken.
1 | Je zoekt en ziet een eng plaatje. Wat doe je? | Een volwassene roepen | Blijven kijken § Dan word je banger. | Het aan iedereen sturen § Dan schrikken anderen ook. | Het nog een keer openen § Dan zie je het weer. | Vertel het aan iemand die je vertrouwt. § veilig
1 | Welke vraag kun je goed opzoeken? | Hoe oud wordt een kat? | Wat denk ik nu? § Dat weet alleen jij. | Wat droomde ik? § Dat weet alleen jij. | Hoe heet mijn beer? § Dat bedenk jij zelf. | Over katten kun je veel vinden.
1 | Je zoekt een liedje over een beer. Waar kijk je? | Bij muziek | Bij het weer § Daar zie je zon of regen. | Bij de klok § Daar zie je de tijd. | Bij sommen § Daar zie je getallen. | Een liedje vind je bij muziek.
2 | Hoe oud wordt een olifant? Wat zijn goede zoekwoorden? | Olifant leeftijd | Grijs groot § Dan krijg je van alles, behalve je antwoord. | Hoe § Dit ene woord zegt te weinig. | Dieren in de tuin § Een olifant woont niet in de tuin. | Kies de twee woorden die het belangrijkst zijn.
2 | Hoe herken je reclame op een site? | Er staat een ding dat je kunt kopen | Er staat geen enkel plaatje § Reclame heeft vaak juist plaatjes. | Er staat een som § Een som is geen reclame. | Er staat een vraag van je juf § Dat is een opdracht. | Reclame wil dat je iets koopt.
2 | Je vriend zegt: haaien eten elke dag mensen. Wat doe je? | Het opzoeken | Het meteen doorvertellen § Misschien klopt het niet. | Bang worden en niet meer zwemmen § Kijk eerst of het waar is. | Zeggen dat haaien niet bestaan § Haaien bestaan echt. | Zoek het op. Haaien bijten bijna nooit een mens.
2 | Je wilt iets leren over vlinders. Welke site past? | Een site over dieren | Een site met schoenen § Daar vind je niets over vlinders. | Een site met een racespel § Daar leer je niets over vlinders. | Een site over pizza § Daar vind je niets over vlinders. | Kies een site die past bij je vraag.
2 | Er staat: je hebt een prijs! Klik hier. Wat doe je? | Niet klikken | Snel klikken § Zo'n prijs is bijna altijd nep. § veilig | Je naam invullen § Geef je naam niet zomaar weg. § veilig | Een vriend laten klikken § Dan gaat het bij je vriend mis. § veilig | Je deed niet mee. Je won dus niets. § veilig
3 | Je wilt weten hoe een vulkaan uitbarst. Wat zijn de beste zoekwoorden? | vulkaan uitbarsting uitleg | Ik wil graag iets weten over iets warms § Dat is te lang en niet precies. | Berg § Dan krijg je alle soorten bergen. | Vulkaan kopen § Je wilt er niets van kopen. | Een paar precieze woorden werken beter dan een lange zin.
3 | Bovenaan je zoekresultaten staat: gesponsord. Wat betekent dat? | Er is voor deze plek betaald | Dit is altijd het beste antwoord § De plek is gekocht, niet verdiend. | Dit is door de juf gekozen § De juf heeft hier niets mee te maken. | Dit is alleen voor grote mensen § Het woord zegt niets over leeftijd. | Gesponsord betekent: het is een advertentie.
3 | Wat is een bron? | De site waar je het las | De kleur van je werkstuk § Dat is de opmaak. | De tijd die je nodig had § Dat zegt niets over de informatie. | De map waarin je het bewaart § Dat is alleen een bewaarplek. | De bron is waar je informatie vandaan komt.
3 | Twee sites zeggen iets anders. Wat doe je? | Een derde bron zoeken | De mooiste site geloven § Mooi is niet hetzelfde als waar. | De kortste tekst geloven § Kort is niet hetzelfde als waar. | Allebei opschrijven als waar § Ze kunnen niet allebei kloppen. | Met nog een bron zie je beter wat klopt.
4 | Je zoekt hoe laat het zwembad vandaag open is. Welke bron is het best? | De site van het zwembad | Een blog van vijf jaar geleden § De tijden kunnen nu anders zijn. | Een reactie onder een filmpje § Je weet niet of die klopt. | Een foto van het zwembad § Daar zie je de tijden niet op. | De eigen site is actueel en weet het zelf.
4 | Aan welk woord zie je dat iets een mening is? | Mooiste | Kilometer § Dat is een maat. Die kun je controleren. | Gisteren § Dat is een tijd. | Nederland § Dat is een land. | Wat het mooiste is, verschilt per persoon.
4 | Je zoekt op jaguar en krijgt auto's, maar je wilt het dier. Wat doe je? | Het woord dier erbij typen | Alleen de letter j typen § Dan krijg je nog meer andere dingen. | Tien keer opnieuw zoeken § Hetzelfde woord geeft dezelfde soort resultaten. | Een andere toets van je toetsenbord gebruiken § Het gaat om het zoekwoord. | Een extra woord maakt je zoekopdracht precies.
5 | Wat zegt het meeste over de betrouwbaarheid van een site? | Wie de maker is en waarom | Hoeveel kleuren er zijn gebruikt § Vormgeving zegt weinig over de waarheid. | Hoe hoog hij in de zoekresultaten staat § Hoog kan ook betaald of populair zijn. | Hoeveel plaatjes erop staan § Plaatjes bewijzen niets. | Kijk naar de maker, het doel, de datum en het bewijs.
5 | Een snoepfabriek schrijft: van snoep word je slim. Waarom twijfel je? | De fabriek wil snoep verkopen | Een fabriek kan niet schrijven § Er werken mensen die dat doen. | Snoep is altijd verboden § Dat klopt niet en is niet het punt. | De tekst staat op internet § Op internet staan ook goede bronnen. | De maker heeft er voordeel bij dat jij dit gelooft.
5 | Je leest een artikel uit 2009 over het nieuwste model telefoon. Wat is het probleem? | Het is niet actueel | Het is te lang § Lengte is niet het probleem. | Het heeft een schrijver § Een schrijver is juist goed. | Het staat op een website § Een website kan prima actueel zijn. | Bij techniek veranderen dingen snel. Kijk naar de datum.
6 | Een kop zegt: Je gelooft NOOIT wat deze hond deed! Wat is de bedoeling? | Dat je klikt | Dat je de hond adopteert § Daar gaat de kop niet over. | Dat je iets leert over honden § Dan stond er wat de hond deed. | Dat je juist niet kijkt § De kop wil je nieuwsgierig maken. | Dit is clickbait: je wordt nieuwsgierig gemaakt, want kliks leveren geld op.
6 | Je ziet een schokkende foto van een overstroming in je eigen stad. Hoe controleer je hem? | De foto omgekeerd zoeken | Kijken hoeveel mensen hem deelden § Ook nepfoto's worden veel gedeeld. | Hem zelf snel doorsturen § Zo verspreid je misschien iets wat niet klopt. | Kijken of de foto scherp is § Ook een oude foto kan scherp zijn. | Met omgekeerd zoeken zie je of de foto ouder is of ergens anders is gemaakt.
6 | Wat vind je als je zoekt met "de kat krabt" tussen aanhalingstekens? | Pagina's met precies die woorden | Pagina's zonder het woord kat § Daarvoor gebruik je een minteken. | Alleen pagina's met foto's van katten § Daarvoor kies je zoeken op afbeeldingen. | Alleen pagina's van vandaag § Daarvoor gebruik je een datumfilter. | Aanhalingstekens zoeken de woorden samen en in deze volgorde.
7 | Je kent een site niet. Wat doet een factchecker als eerste? | Kijken wat andere bronnen over de site zeggen | De hele site van boven tot onder lezen § Een misleidende site overtuigt je juist met zijn eigen tekst. | Kijken of het logo er netjes uitziet § Een logo is zo gemaakt. | Vertrouwen op het gevoel bij de foto's § Beelden worden juist gekozen om gevoel op te roepen. | Dit heet zijwaarts lezen: verlaat de site en zoek wie erachter zit.
7 | Wat is een primaire bron over de Tweede Wereldoorlog? | Een dagboek uit 1943 | Een schoolboek uit 2020 § Dat is later gemaakt en vat andere bronnen samen. | Een speelfilm over de oorlog § Dat is een later, verzonnen verhaal. | Een spreekbeurt van een klasgenoot § Die gebruikt weer andere bronnen. | Een primaire bron komt uit de tijd zelf.
7 | Jij en je vriend zoeken hetzelfde en krijgen andere resultaten. Hoe kan dat? | De zoekmachine past resultaten aan | Eén van jullie heeft een virus § Verschillende resultaten zijn heel gewoon. | De zoekmachine is kapot § Zo werkt een zoekmachine juist vaak. | Jullie toetsenborden verschillen § Een toetsenbord verandert de resultaten niet. | Je locatie, taal en eerdere zoekopdrachten tellen vaak mee.
8 | Je zoekt: schermtijd slecht voor slaap bewijs. Waarom is dat geen neutrale zoekopdracht? | Je zoekt alleen wat je al denkt | Er staan te weinig woorden in § Het aantal woorden is niet het probleem. | Slaap mag je niet opzoeken § Je mag alles opzoeken. Let op hoe je de vraag stelt. | Bewijs bestaat niet op internet § Er staat veel onderzoek online. | Dit is het bevestigingsvooroordeel. Zoek liever: schermtijd slaap onderzoek.
8 | Welke zoekopdracht vindt pagina's over pythons, maar niet over programmeren? | python -programmeren | python programmeren § Dan zoek je juist naar allebei. | python EN programmeren § Dan moeten allebei de woorden op de pagina staan. | python OF programmeren § Dan krijg je er nog meer over programmeren. | Een minteken direct voor een woord sluit dat woord uit.
8 | Een onderzoek over melk is betaald door de zuivelindustrie. Wat doe je? | Ook onafhankelijk onderzoek zoeken | Het onderzoek meteen weggooien § Het kan toch kloppen. Vergelijk het eerst. | Het onderzoek zonder vragen overnemen § De betaler heeft belang bij de uitkomst. | De betaler niet noemen in je werkstuk § Dat moet je lezer juist weten. | Een belang bewijst geen fout, maar vraagt om extra controle.
9 | Drie nieuwssites melden hetzelfde en verwijzen alle drie naar één persbericht. Hoeveel onafhankelijke bronnen heb je? | Eén | Drie § Ze herhalen allemaal dezelfde bron. | Geen enkele § Het persbericht zelf is er één. | Vier § Het bericht en de drie sites tellen niet los. | Herhaling is geen bevestiging. Ga terug naar de oorsprong.
9 | Een wetenschapper is beroemd om sterrenkunde en schrijft over dieetpillen. Hoe weeg je dat? | De titel telt hier minder | De titel maakt alles waar § Kennis van sterren is geen kennis van voeding. | Een wetenschapper liegt altijd § Wetenschappers liegen niet zomaar. Het gaat erom of dit hun eigen vakgebied is. | Sterrenkunde bestaat uit meningen § Sterrenkunde is een wetenschap. | Kijk of iemand deskundig is op dit onderwerp en welk bewijs er is.
9 | Welke bewering is met bronnen te controleren? | In 2024 daalde het aantal ongelukken | Iedereen zou vaker moeten fietsen § Dit is een mening over wat zou moeten. | Fietsen is de fijnste manier van reizen § Dit is een smaak. | Steden zijn te druk § Wat te druk is, verschilt per persoon. | Een aantal in een bepaald jaar kun je nazoeken. Een mening niet.
`,'bron');
situaties('zoeken',`
4 | Voor je spreekbeurt over pinguïns vind je een webwinkel met pinguïnknuffels. Gebruik je die als bron? | Nee, die wil iets verkopen | Ja, er staan foto's van pinguïns op § Foto's van knuffels vertellen niets over het dier. | Ja, want het woord pinguïn staat erop § Eén woord maakt het nog geen goede bron. | Ja, want hij stond bovenaan § De eerste plek is niet altijd de beste. | Kies een site die je iets wil leren, zoals van een dierentuin.
5 | Een klasgenoot vindt een feit op een site waar iedereen teksten kan aanpassen. Wat raad je aan? | Het controleren met een tweede bron | Het nooit meer gebruiken § Zo'n site kan een goed begin zijn. | Het zonder controle overnemen § Er kan net iets fouts in staan. | De tekst zelf veranderen tot die past § Dan verzin je je eigen bron. | Een site van velen is een goed begin, maar controleer belangrijke feiten.
6 | In de groepsapp staat: morgen zijn alle scholen dicht. Wat doe je? | Op de site van je school kijken | Het meteen naar iedereen sturen § Zo verspreid je misschien een gerucht. | Morgen gewoon thuisblijven § Je weet nog niet of het klopt. | Vragen wie er ook thuisblijft § Dan weet je nog steeds niet of het klopt. | Ga naar de bron die het zeker weet: je school.
7 | Een filmpje met 2 miljoen kijkers zegt dat azijn elke ziekte geneest. Hoe reageer je? | Medische bronnen erbij zoeken | Geloven, want miljoenen kijken ernaar § Populair is niet hetzelfde als waar. | Azijn drinken om het te testen § Dat kan slecht voor je zijn. | Delen met de vraag of het klopt § Dan verspreid je het toch. | Grote beweringen vragen om sterk bewijs.
8 | Voor een debat vind je een sterk citaat van een minister op een plaatje zonder bron. Wat doe je? | De originele toespraak zoeken | Het citaat gebruiken, want het past goed § Juist wat goed past, controleer je extra. | Zelf een datum erbij verzinnen § Dan maak je zelf nepinformatie. | Het plaatje in betere kwaliteit zoeken § Scherper beeld is geen bewijs. | Een citaat zonder bron kan verzonnen of ingekort zijn.
9 | Een AI-zoekhulp geeft een samenvatting met drie links. Hoe gebruik je die goed voor een verslag? | De links openen en de tekst vergelijken | De samenvatting overnemen, want er staan links bij § De links kunnen iets anders zeggen dan de samenvatting. | Alleen de links in je bronnenlijst zetten § Je hebt ze dan niet gelezen. | De AI vragen of het echt klopt § Die kan zijn eigen fout herhalen. | Controleer of de bron echt zegt wat de samenvatting beweert. § ai
`,'bron');

// ===== Domein V · Veilig en samen (po 24A-C, vo 23A-C) =====
// Bronnen bij feiten (AVG, auteursrecht, AI-verordening, DSA, energie en e-waste): zie BRONNEN.md en tools/houdbaar.json.
vragen('veilig',`
1 | Wie mag jouw wachtwoord weten? | Mijn papa, mama of verzorger | Iedereen in de klas § Dan is het niet meer geheim. | Een vreemde § Een vreemde mag het nooit weten. | Mijn buurjongen § Ook een vriend hoeft het niet te weten. | Een wachtwoord is geheim. Thuis mogen ze het weten.
1 | Een filmpje is heel eng. Wat doe je? | Ik vraag een volwassene | Ik kijk verder § Dan word je banger. | Ik zeg niets § Vertellen helpt juist. | Ik stuur het door § Dan schrikt een ander ook. | Leg de tablet weg en vertel het.
1 | Iemand die je niet kent, vraagt je adres. Wat doe je? | Ik zeg het niet | Ik typ het snel in § Je adres is van jou. | Ik zeg waar mijn school is § Ook dat vertel je niet. | Ik stuur een foto van mijn huis § Dan weet hij waar je woont. | Je adres geef je niet aan een vreemde.
1 | Wat is een goed geheim woord? | Een woord dat niemand raadt | Mijn naam § Je naam weet iedereen. | 1 2 3 4 § Dat raadt iedereen. | Het woord wachtwoord § Dat raadt iedereen. | Kies iets wat een ander niet kan raden.
1 | Een spel vraagt om geld. Wat doe je? | Ik vraag het thuis | Ik klik op ja § Dan kost het echt geld. | Ik pak de pinpas § Die is niet van jou. | Ik klik tien keer § Dan kost het nog meer. | Vraag altijd eerst aan een volwassene.
1 | Je tikt en er gebeurt iets raars. Wat doe je? | Ik vertel het | Ik houd het geheim § Vertellen is slim. Je hebt geen straf verdiend. | Ik gooi de tablet weg § De tablet kan weer goed worden. | Ik tik nog meer aan § Dan wordt het misschien erger. | Een volwassene kan je helpen.
1 | Een vreemde stuurt je een bericht. Wat doe je? | Niet antwoorden | Een foto sturen § Stuur nooit een foto aan een vreemde. | Mijn naam zeggen § Je naam is van jou. | Zeggen waar ik woon § Dat vertel je niet. | Laat het zien aan een volwassene.
1 | Je mag even op de tablet van school. Je bent klaar. Wat doe je? | Ik ga uit mijn spel | Ik neem hem mee naar huis § De tablet is van school. | Ik schrijf mijn code erop § Dan ziet iedereen je code. | Ik laat alles openstaan § Dan kan een ander in jouw werk. | Sluit af. Dan kan niemand in jouw werk.
1 | Wat vertel je niet aan een vreemde? | Waar ik slaap | Dat de zon schijnt § Dat ziet iedereen. | Dat een hond blaft § Dat weet iedereen. | Dat gras groen is § Dat weet iedereen. | Waar je woont en slaapt is van jou.
1 | Op het scherm staat: klik snel! Wat doe je? | Eerst vragen | Heel snel klikken § Juist bij haast moet je stoppen. | Met je ogen dicht klikken § Dan weet je niet wat je doet. | Een vriend laten klikken § Dan gaat het ook mis. | Stop en vraag het aan een volwassene.
1 | Waarom zit er een code op een telefoon? | Dan kan niet iedereen erin | Dan is hij mooier § Een code is niet voor mooi. | Dan is hij sneller leeg § Een code kost bijna geen stroom. | Dan maakt hij muziek § Dat doet de luidspreker. | Een code houdt je telefoon op slot.
1 | Je typt je code. Je vriend kijkt mee. Wat doe je? | Ik vraag of hij wegkijkt | Ik zeg de code hardop § Dan weet iedereen hem. | Ik schrijf de code op zijn hand § Dan is hij niet geheim. | Ik geef hem de telefoon § Dan kan hij in jouw spullen. | Een code typ je zonder dat iemand kijkt.
2 | Welk wachtwoord is het sterkst? | paars-kano-9-soep | 1234567890 § Dit raadt een computer meteen. | sam § Dat is veel te kort. | wachtwoord § Dat raadt iedereen als eerste. | Een lang wachtwoord is lastig te raden.
2 | Wat is privé? | Waar jij woont | Wat er in de krant staat § Dat mag iedereen lezen. | Hoe laat de winkel opent § Dat mag iedereen weten. | Dat de zon warm is § Dat weet iedereen. | Privé is van jou. Niet iedereen hoeft het te weten.
2 | Een spel vraagt je echte naam. Wat kies je? | Een verzonnen naam | Mijn hele naam en adres § Geef dat niet aan een spel. | De naam van mijn juf § Ook die geef je niet weg. | Mijn wachtwoord § Dat is geheim. | Zo weet niemand wie je echt bent.
2 | Waarom log je uit op school? | Dan kan niemand in jouw werk | Dan gaat de computer stuk § Uitloggen maakt niets stuk. | Dan is je werk weg § Je werk blijft bewaard. | Dan krijg je een prijs § Je krijgt niets. Je werk blijft wel veilig. | Na jou gebruikt een ander kind de computer.
2 | Je wilt een nieuwe app. Wat doe je? | Eerst toestemming vragen | Stiekem de app halen § Een app kan geld kosten. | De app aan een vreemde vragen § Vraag het thuis. | Op elke knop drukken § Dan weet je niet wat je doet. | Vraag het thuis. Kijk samen of de app goed is.
3 | Wat hoort bij persoonsgegevens? | Het adres van je huis | De naam van een planeet § Die gaat niet over jou. | De regels van een spel § Die gaan niet over jou. | De tafel van zes § Die gaat niet over jou. | Persoonsgegevens gaan over een persoon. Je adres hoort bij jou.
3 | Je gebruikt overal hetzelfde wachtwoord. Wat is het gevaar? | Eén keer geraden is overal geraden | Je vergeet het dan sneller § Je onthoudt het juist makkelijk, maar het is niet veilig. | Je computer wordt er langzaam van § Een wachtwoord maakt niets langzaam. | Je moet dan elke dag betalen § Een wachtwoord kost geen geld. | Kies voor elke app een ander wachtwoord.
3 | Je krijgt een appje. Er staat: hoi, dit is mama. Ik heb een nieuw nummer. Wat doe je? | Mama op haar oude nummer bellen | Het nieuwe nummer meteen opslaan § Misschien is het mama niet. | Je code doorgeven § Geef nooit een code door. | Een foto terugsturen § Je weet niet wie het is. | Controleer het altijd op een andere manier.
3 | Wat kan een computervirus doen? | Je bestanden stukmaken | Jou ziek maken § Een computervirus maakt mensen niet ziek. | De stekker eruit trekken § Een virus is een programma. | Je kamer opruimen § Dat kan een programma niet. | Een computervirus is een programma dat kwaad doet.
4 | Waarom zet je je tablet op slot als je even wegloopt? | Dan kan niemand erin kijken | Dan laadt hij sneller op § Vergrendelen heeft weinig met opladen te maken. | Dan wordt het scherm schoner § Daar helpt een doekje voor. | Dan krijg je meer internet § Vergrendelen verandert dat niet. | Zo kan niemand jouw berichten lezen of iets versturen.
4 | Een spel wil je contacten, je camera en je locatie gebruiken. Het is een app om te kleuren. Wat doe je? | Weigeren wat niet nodig is | Alles toestaan, anders is het onbeleefd § Een app heeft geen gevoelens. Je mag weigeren. | Je contacten zelf doorsturen § Die gegevens zijn ook van anderen. | Het spel aan iedereen aanraden § Kijk eerst of de app te vertrouwen is. | Kleuren kan zonder je locatie en je contacten.
4 | Welk stukje informatie kun je beter niet in je profiel zetten? | De naam van je school | Je lievelingskleur § Daarmee kan niemand je vinden. | Dat je van voetbal houdt § Dat past bij heel veel kinderen. | Een tekening van een draak § Daarmee kan niemand je vinden. | Met de naam van je school weet een vreemde waar je bent.
5 | Waaraan herken je een phishingmail het best? | Haast en een vreemde link | Een nette groet aan het begin § Echte mails beginnen ook netjes. | Een plaatje van een bloem § Een plaatje zegt niets over de afzender. Let op haast en de link. | Een mail van je juf over de gymles § Dat is een gewoon bericht. | Oplichters maken je bang of haastig, zodat je niet nadenkt.
5 | Welk wachtwoord kost een computer de meeste tijd om te raden? | fiets-wolk-soep-lamp | W@chtw00rd § Zulke trucjes kennen computers allang. | Voetbal2015 § Een woord met een jaartal is een van de eerste pogingen. | qwertyuiopasdf § Dit is een rijtje toetsen, dat wordt snel geprobeerd. | Lengte telt het meest. Vier losse woorden zijn lang en goed te onthouden.
5 | Een vriend stuurt jouw telefoonnummer door zonder te vragen. Wat is er mis? | Het is jouw gegeven, dus jij beslist | Niets, een nummer is geen geheim § Je mag zelf bepalen wie je nummer krijgt. | Hij had het alleen aan vrienden mogen geven § Ook dan moet hij het eerst aan jou vragen. | Je nummer werkt nu niet meer § Het werkt nog, maar meer mensen hebben het. | Een telefoonnummer is een persoonsgegeven. Vraag het eerst.
6 | Wat voegt tweestapsverificatie toe? | Een tweede bewijs dat jij het bent | Een tweede account met dezelfde naam § Je houdt gewoon één account. | Een tweede kans om je wachtwoord te delen § Je deelt een wachtwoord juist nooit. | Een tweede scherm naast je computer § Je hebt geen extra scherm nodig. | Wie alleen je wachtwoord heeft, komt er dan nog niet in.
6 | Waarom moet je updates niet te lang uitstellen? | Ze dichten gaten in de beveiliging | Anders verdwijnt je wachtwoord § Je wachtwoord blijft gewoon bestaan. | Anders wordt het scherm kleiner § Een update verandert je scherm niet. | Anders moet je opnieuw leren typen § Dat heeft er niets mee te maken. | Inbrekers gebruiken bekende gaten in oude versies.
6 | Een website vraagt om cookies. Welke zijn er nodig om de site te laten werken? | Functionele cookies | Reclamecookies § Die volgen je om advertenties te tonen. | Alle cookies die er zijn § Voor de werking zijn er maar een paar nodig. | Cookies van andere bedrijven § Die zijn vaak voor reclame. | Functionele cookies onthouden bijvoorbeeld je winkelmandje. De rest mag je weigeren.
7 | Een webwinkel is gehackt. Jouw wachtwoord ligt op straat. Wat doe je als eerste? | Het wachtwoord overal veranderen waar je het gebruikt | De webwinkel overal op internet een slechte recensie geven § Dat beschermt je accounts niet. | Wachten tot er iets misgaat § Dan ben je misschien te laat. | Een nieuwe telefoon kopen § Het probleem is je wachtwoord, niet je telefoon. | Aanvallers proberen een gelekt wachtwoord ook op andere sites.
7 | Je wilt weten wat een webwinkel over jou bewaart. Wat kun je doen? | Een inzageverzoek sturen | Zelf in de computers van de winkel kijken § Zonder toestemming binnendringen is hacken. | Wachten tot de winkel het vanzelf vertelt § Een winkel hoeft dat niet uit zichzelf toe te sturen. | De website van de winkel laten sluiten § Dat gaat veel te ver. Je hebt recht op inzage. | Volgens de AVG mag je je gegevens inzien en fouten laten verbeteren. De winkel moet meestal binnen een maand antwoorden.
7 | Wat is het verschil tussen een virus en malware? | Een virus is één soort malware | Malware is een goed virus § Malware is altijd schadelijk. | Een virus zit alleen in telefoons § Virussen bestaan ook op computers. | Er is geen verschil, het zijn synoniemen § Malware is de verzamelnaam. | Malware omvat virussen, spionagesoftware, ransomware en meer.
8 | Een bedrijf wordt getroffen door ransomware. Wat had het meest geholpen? | Een losgekoppelde, geteste back-up | Een back-up die altijd aan het netwerk zit § Die wordt vaak ook versleuteld. | Een langere bedrijfsnaam § Een naam beschermt niet. | Een groter beeldscherm voor iedereen § Dat heeft niets met beveiliging te maken. | Met een losse kopie zet je alles terug zonder te betalen.
8 | Wat betekent end-to-endversleuteling bij een berichtenapp? | Alleen afzender en ontvanger kunnen het lezen | Het bericht verdwijnt vanzelf na een dag § Dat is een andere functie. | De maker van de app leest eerst elk bericht mee § Juist de maker kan de inhoud niet lezen. | Niemand weet dat jullie contact hebben § Wie met wie contact heeft, is vaak wel bekend. | De inhoud is onderweg onleesbaar, ook voor het bedrijf zelf.
8 | Iemand belt en zegt van de helpdesk te zijn. Hij vraagt je inlogcode. Hoe heet deze truc? | Social engineering | Compressie § Dat is bestanden kleiner maken. | Debuggen § Dat is fouten in code zoeken. | Datavisualisatie § Dat is gegevens in beeld brengen. | De aanvaller hackt niet de computer, maar misbruikt het vertrouwen van mensen.
9 | Een school wil een app die alleen woordjes overhoort. Welke gegevens mag de app volgens dataminimalisatie vragen? | Alleen wat nodig is om te oefenen | Alles, zolang het in de voorwaarden staat § Ook dan mag je niet meer vragen dan nodig is. | Naam, adres en geboortedatum van iedereen § Voor woordjes oefenen is dat niet nodig. | Alles, als er een wachtwoord op zit § Beveiligen is iets anders dan minder verzamelen. | Wat je niet verzamelt, kan ook niet lekken.
9 | Je zegt: ik heb niets te verbergen, dus privacy is onbelangrijk. Welk tegenargument is het sterkst? | Gegevens kunnen later tegen je gebruikt worden | Iedereen heeft wel een misdaad gepleegd § Privacy gaat niet alleen over misdaad. | Privacy bestaat al niet meer § Dat is geen argument en klopt ook niet: er zijn wetten. | Alleen beroemde mensen hebben privacy nodig § Privacy geldt voor iedereen. | Je weet niet wie later over je gegevens beslist, en waarvoor.
9 | Een systeem slaat wachtwoorden niet leesbaar op, maar als hash. Waarom? | Bij een lek zijn ze niet direct bruikbaar | Dan kan de beheerder ze sneller mailen § Een goede site kan je wachtwoord niet eens mailen. | Dan kunnen gebruikers elkaars wachtwoord zien § Dat wil je juist voorkomen. | Dan nemen ze geen ruimte in § Ook een hash neemt ruimte in. | Een hash is niet terug te rekenen. Het systeem vergelijkt alleen of de hashes gelijk zijn.
`,'veilig');
situaties('veilig',`
4 | Een speler vraagt je wachtwoord. Hij geeft er 1000 munten voor. Wat doe je? | Weigeren en het melden | Je wachtwoord geven en dan veranderen § Hij kan er meteen in en jou buitensluiten. | Een deel van je wachtwoord geven § Ook een deel helpt hem raden. | Het wachtwoord van je broer geven § Dan gaat het bij je broer mis. | Een eerlijke speler vraagt nooit om je wachtwoord.
5 | Je krijgt een bericht: je pakket is er niet, betaal 1 euro via deze link. Je verwacht geen pakket. Wat doe je? | Verwijderen | Betalen, het is maar 1 euro § Via de link stelen ze je bankgegevens. | Op de link klikken om te kijken § Alleen klikken kan al gevaarlijk zijn. | Antwoorden dat je geen pakket hebt § Dan weten ze dat je nummer werkt. | Een klein bedrag moet je geruststellen. Het gaat ze om je gegevens.
6 | Je vindt op het schoolplein een usb-stick met het woord cijfers erop. Wat doe je? | Inleveren zonder hem te openen | Thuis kijken wat erop staat § Er kan malware op staan. | Hem in een computer op school steken § Dan breng je misschien het hele netwerk in gevaar. | Hem aan een vriend geven § Dan loopt je vriend het risico. | Nieuwsgierigheid is een bekende truc van aanvallers.
7 | Je zet een foto van je nieuwe scooterrijbewijs online. Wat is het risico? | Je gegevens zijn te misbruiken | Je mag dan niet meer rijden § Het rijbewijs blijft geldig. | De foto wordt vanzelf onscherp § De foto blijft scherp. Juist daarom is alles te lezen. | Je krijgt te veel likes § Dat is niet het echte gevaar. | Met je naam, geboortedatum en documentnummer kan iemand zich als jou voordoen.
8 | Op vakantie wil je met openbare wifi iets bestellen. Wat is de veiligste keuze? | Je eigen mobiele verbinding gebruiken | Het netwerk met de mooiste naam kiezen § Een aanvaller kan elke naam kiezen. | Je wachtwoord vooraf hardop oefenen § Dan horen anderen het. | Het scherm donkerder zetten § Dat beschermt je verbinding niet. | Bij een onbekend netwerk weet je niet wie het beheert.
9 | Je sportclub zet een bestand met namen en medische gegevens per ongeluk open op de site. Wat moet de club doen? | Het lek dichten en melden | Hopen dat niemand het zag § Afwachten vergroot de schade en mag niet. | Alleen de penningmeester een berichtje sturen § Dat is niet genoeg bij een ernstig lek. | De hele site voor altijd verwijderen § Het lek moet dicht, maar ook gemeld. | Een ernstig datalek meld je bij de toezichthouder en vaak ook bij de mensen zelf.
`,'veilig');
vragen('samen',`
1 | Je stuurt een bericht. Hoe doe je dat? | Aardig | Gemeen § Dan wordt een ander verdrietig. | Heel boos § Wacht tot je niet meer boos bent. | Stiekem § Een aardig bericht hoeft niet stiekem. | Ook op een scherm ben je aardig.
1 | Sem wil niet op de foto. Wat doe je? | Ik maak geen foto | Ik maak hem snel § Sem zei nee. | Ik maak hem stiekem § Dat is niet eerlijk. | Ik word boos § Sem mag nee zeggen. | Nee is nee.
1 | Je speelt al lang op de tablet. Wat is nu goed? | Even buiten spelen | Nog veel langer spelen § Je lijf wil bewegen. | Niet meer slapen § Slapen heb je nodig. | Niet meer eten § Eten heb je nodig. | Je ogen en je lijf hebben pauze nodig.
1 | Je verliest een spel. Wat zeg je? | Goed gespeeld | Jij bent stom § Dat is gemeen. | Ik gooi de tablet weg § Daar gaat de tablet van stuk. | Jij mag nooit meer meedoen § Dat is niet aardig. | Winnen is leuk. Samen spelen ook.
1 | Een kind stuurt jou iets gemeens. Wat doe je? | Ik vertel het de juf | Ik stuur iets gemeens terug § Dan wordt het erger. | Ik houd het geheim § Vertellen helpt. | Ik geef het door aan de klas § Dan wordt het erger. | De juf kan je helpen.
1 | Een smiley met een traan. Hoe voelt je vriend zich? | Verdrietig | Blij § Dan lacht de smiley. | Slaperig § Dan zijn de ogen dicht. | Hongerig § Dat laat een traan niet zien. | Een traan past bij verdriet.
1 | Je wilt een foto van oma sturen. Wat doe je eerst? | Oma vragen | De foto sturen § Vraag het eerst. | De foto weggooien § Misschien vindt oma het goed. | Oma laten schrikken § Dat is niet aardig. | Vraag altijd eerst of het mag.
1 | Mama praat met jou. Jij kijkt op de tablet. Wat doe je? | Ik kijk naar mama | Ik kijk naar het spel § Dan hoor je mama niet goed. | Ik zet het geluid harder § Dan hoor je mama nog minder. | Ik loop weg § Mama praat met jou. | Luister eerst. Je spel kan even wachten.
1 | Je zit naast Noor met één tablet. Wat doe je? | Om de beurt spelen | Alleen zelf spelen § Dan zit Noor stil. | De tablet afpakken § Dat is niet aardig. | De tablet verstoppen § Dan speelt niemand. | Om de beurt is eerlijk.
1 | Het is bijna bedtijd. Wat is goed voor je slaap? | De tablet weg | Een spannend spel § Dan kun je niet goed slapen. | Een enge film § Dan droom je misschien eng. | De tablet in bed § Dan blijf je langer wakker. | Zonder scherm val je makkelijker in slaap.
1 | Je oom zit ver weg. Hoe zie je hem toch? | Met videobellen | Met de wasmachine § Die wast kleren. | Met de lamp § Een lamp geeft licht. | Met een bal § Daar speel je mee. | Met een scherm zie en hoor je elkaar.
1 | Je maakt een grapje in een bericht. Lisa huilt. Wat doe je? | Ik zeg sorry | Ik lach haar uit § Dan wordt Lisa nog verdrietiger. | Ik stuur het nog eens § Dan doet het weer pijn. | Ik zeg dat Lisa stom is § Dat is gemeen. | Een grapje kan pijn doen. Zeg dan sorry.
2 | Waarom neem je pauze van een scherm? | Dan kunnen je ogen rusten | Dan is het scherm blij § Een scherm voelt niets. | Dan is het spel vanzelf uit § Een spel stopt niet vanzelf. | Dan wordt de tablet groter § Je tablet blijft even groot. | Kijk in de verte en ga even bewegen.
2 | Je bent boos. Je typt een gemeen bericht. Wat doe je? | Even wachten en het wissen | Het snel versturen § Daar krijg je later spijt van. | Het naar twee kinderen sturen § Dan doe je twee kinderen pijn. | Er nog iets gemeens bij typen § Dan wordt het erger. | Word eerst rustig. Dan denk je beter.
2 | Wie mag jouw foto online zetten? | Alleen wie het van jou mag | Iedereen die hem heeft § Jij staat erop, dus jij mag kiezen. | Alle kinderen uit de klas § Ook voor hen moet jij eerst ja zeggen. | Een vreemde § Een vreemde al helemaal niet. | Jij kiest wat er met jouw foto gebeurt.
2 | Je vriend mag niet meedoen met een spel. Hoe voelt hij zich? | Buitengesloten | Heel trots § Niet mee mogen doen is niet fijn. | Heel slaperig § Daar gaat het niet om. | Heel rijk § Dat heeft er niets mee te maken. | Iedereen wil graag meedoen, ook online.
2 | Eén tablet voor twee kinderen. Wat is leuk? | Samen een verhaal maken | Elkaar wegduwen § Dan heeft niemand plezier. | Om de tablet vechten § Dan gaat hij misschien stuk. | Stiekem kijken naar iemands code § Een code is geheim. | Samen iets maken is leuk.
3 | Waarom kan een berichtje sneller gemeen lijken dan iets wat je zegt? | Je ziet het gezicht niet | De letters zijn te klein § Ook grote letters kunnen gemeen lijken. | Berichtjes zijn altijd gemeen § Veel berichtjes zijn juist aardig. | De telefoon verandert de woorden § De telefoon stuurt precies wat je typt. | Je hoort geen stem en ziet geen lach. Een grapje kan dan verkeerd vallen.
3 | In de groepsapp lacht iedereen om Yara. Jij vindt het niet leuk. Wat helpt Yara? | Je stuurt haar een aardig bericht | Je lacht mee, want dat is gezellig § Dan voelt Yara zich nog slechter. | Je stuurt het door § Dan lachen nog meer mensen. | Je zegt dat ze zich aanstelt § Dat doet extra pijn. | Laat merken dat ze niet alleen is. Vertel het ook aan een volwassene.
3 | Iemand stuurt je steeds vervelende berichten. Welke knop helpt? | Blokkeren | Opladen § Dat geeft alleen stroom. | Kopiëren § Dan heb je het bericht twee keer. | Harder zetten § Daar stoppen de berichten niet van. | Na blokkeren kan die persoon je niets meer sturen.
3 | Je zet een foto online. Hoe lang kan hij blijven bestaan? | Heel lang, ook als je hem wist | Precies één dag § Een foto verdwijnt niet vanzelf. | Tot de batterij van je tablet leeg is § De foto staat niet alleen op jouw tablet. | Tot je jarig bent § Dat heeft er niets mee te maken. | Een ander kan de foto al hebben bewaard.
4 | Wanneer is het cyberpesten en geen ruzie? | Als het steeds weer één kind treft | Als twee vrienden één keer boos zijn § Dat is ruzie. | Als iemand een foutje typt § Dat is geen pesten. | Als iemand niet meteen antwoordt § Misschien is diegene bezig. | Pesten gebeurt vaker en is oneerlijk verdeeld.
4 | Je wordt online gepest. Wat bewaar je? | Schermafbeeldingen | Niets, je wist alles meteen § Dan kun je niet laten zien wat er gebeurde. | Alleen de aardige berichten § Dan zie je het pesten er niet op. | Het wachtwoord van de pester § Dat hoor je niet te hebben. | Met bewijs kan een volwassene je beter helpen.
4 | Je telefoon trilt steeds tijdens het huiswerk. Wat werkt het best? | Hem in een andere kamer leggen | Hem naast je schrift leggen § Dan zie en hoor je hem nog. | Bij elke trilling snel kijken § Dan ben je steeds afgeleid. | Het scherm lichter maken § Dan valt hij juist meer op. | Wat je niet ziet of hoort, leidt je minder af.
5 | Een influencer laat alleen perfecte foto's zien. Wat is slim om te onthouden? | Je ziet een gekozen stukje | Zijn leven is altijd perfect § Niemand heeft een perfect leven. | Foto's kunnen niet bewerkt worden § Dat kan juist heel makkelijk. | Jij moet er ook zo uitzien § Je hoeft jezelf niet te vergelijken met een gekozen beeld. | Mislukte foto's en vervelende dagen zie je niet.
5 | Wat hoort bij je digitale voetafdruk? | Een reactie die je ooit plaatste | Een gesprek op het schoolplein § Dat is niet digitaal. | De maat van je schoenen § Dat is een gewone voetafdruk. | Een brief op papier in je la § Die staat niet online. | Alles wat je online doet, laat een spoor na.
5 | Je klasgenoot plaatst iets waar hij later spijt van heeft. Hij vraagt jou het te wissen uit jullie app. Wat doe je? | Het wissen en niet doorsturen | Het bewaren voor een grap later § Daarmee kun je hem kwetsen. | Het aan de rest laten zien § Dan wordt het voor hem erger. | Er geld voor vragen § Dat is chantage. | Je behandelt een ander zoals je zelf behandeld wilt worden.
6 | Waarom stoppen veel filmpjesapps nooit met nieuwe filmpjes tonen? | Dan blijf je langer kijken | Dan leer je sneller lezen § Dat is niet het doel van de maker. | Dan is de telefoon eerder vol § Daar gaat het de maker niet om. | Dan gebruikt de app minder stroom § Lang kijken kost juist meer stroom. | Zonder einde is er geen moment waarop je vanzelf stopt.
6 | Iemand stuurt jou een foto die een ander kwetst. Wat doe je? | Niet doorsturen en het melden | Doorsturen met een huilende emoji § Dan verspreid je hem nog steeds. | Bewaren om later te gebruiken § Dat kan de ander schaden. | Doorsturen naar maar één vriend § Eén is al genoeg om het te verspreiden. | Door niet door te sturen, stop jij de verspreiding.
6 | Wat is een eerlijke manier om schermtijd te bespreken? | Kijken waar je de tijd aan besteedt | Elke minuut op een scherm is slecht § Leren of videobellen is iets anders dan eindeloos kijken. | Wie het langst kijkt, wint § Het is geen wedstrijd. | Alleen naar je vrienden kijken § Wat bij hen past, past niet altijd bij jou. | Kijk wat je doet op het scherm, hoe je slaapt en hoe je je voelt.
7 | Iemand dreigt een naaktfoto van een klasgenoot te verspreiden. Wat klopt? | Dat is strafbaar, zoek hulp | Het mag, want de klasgenoot stuurde hem zelf § Sturen aan één persoon is geen toestemming om te delen. | Het is een grapje onder leerlingen § Dreigen en verspreiden richt grote schade aan. | De klasgenoot moet dan maar betalen § Betalen stopt het vaak niet. Zoek hulp. | Zonder toestemming delen of ermee dreigen is strafbaar. Praat met een volwassene of de politie.
7 | Wat is het beste antwoord aan een trol? | Geen reactie geven | Een nog hardere belediging § Dat is precies wat een trol wil. | Een heel lang verhaal met uitleg § Een trol zoekt aandacht, geen uitleg. | Je adres, om het uit te praten § Geef nooit je adres aan een onbekende. § veilig | Een trol leeft van reacties. Negeer, blokkeer en meld.
7 | Je voelt je onrustig als je je telefoon niet kunt checken. Wat is een goede eerste stap? | Meldingen uitzetten die niet nodig zijn | Je telefoon onder je kussen leggen § Dan slaap je slechter en check je vaker. | Een tweede telefoon kopen § Dan heb je dubbel zo veel meldingen. | De hele nacht online blijven § Slaaptekort maakt de onrust groter. | Zo bepaal jij wanneer je kijkt, en niet de app.
8 | Waarom zeggen mensen online soms dingen die ze in het echt niet durven? | Ze zien de reactie van de ander niet | Online gelden er geen wetten § Bedreigen en discrimineren is ook online strafbaar. | Toetsenborden maken mensen boos § Het gaat om afstand en anonimiteit. | Online praat iedereen een andere taal § Dat verklaart het gedrag niet. | Afstand en anonimiteit verlagen de drempel. Dat heet online disinhibitie.
8 | Een bedrijf zoekt een stagiair en kijkt online. Wat helpt jou het meest? | Bewust kiezen wat openbaar is | Al je accounts op naam van een vriend zetten § Dat is oneerlijk en schaadt een ander. | Overal schelden, dan val je op § Zo val je op de verkeerde manier op. | Elk bericht van vroeger opnieuw plaatsen § Dan maak je oude berichten juist zichtbaar. | Zoek jezelf eens op en kijk wat een ander ziet.
8 | Een vriend post ineens sombere teksten. Wat doe je? | Persoonlijk vragen hoe het gaat | Er een grappig plaatje onder zetten § Dat kan voelen alsof je hem niet serieus neemt. | Er openbaar een discussie over beginnen § Dan voelt hij zich misschien bekeken. | Afwachten tot hij stopt § Soms is iemand juist blij dat je het vraagt. | Neem het serieus en vraag samen hulp als je je zorgen maakt.
9 | Onderzoek vindt dat jongeren die veel sociale media gebruiken, gemiddeld iets vaker somber zijn. Wat mag je concluderen? | Er is een verband, de oorzaak is onzeker | Sociale media maken iedereen somber § Een gemiddeld verband geldt niet voor iedereen. | Sombere jongeren gebruiken nooit een telefoon § Het verband wijst juist de andere kant op. | Er is geen enkel verband § Het onderzoek vindt wel een verband. | Misschien maakt het somber, misschien zoeken sombere jongeren vaker afleiding, of allebei. § data
9 | Je ziet dat een kennis online steeds meer haatberichten over een groep deelt. Wat werkt vaak het best? | Rustig één op één in gesprek gaan | Hem openbaar uitschelden § Daardoor zet iemand zich vaak nog harder schrap. | Dezelfde berichten ook delen § Dan versterk je de haat. | Zijn adres online zetten § Dat heet doxing. Het is strafbaar als je iemand ermee bang wilt maken. | Een persoonlijk gesprek werkt vaak beter dan een openbare ruzie. Meld strafbare berichten wel.
9 | Wat maakt een account op school en een privéaccount apart houden zinvol? | Je kiest wat je in welke rol laat zien | Je hoeft dan nergens meer op te letten § Ook privéberichten kunnen uitlekken. | Je mag dan in één account wel pesten § Pesten mag nergens. | Scholen mogen dan alles lezen § Dat staat hier los van en mag ook niet zomaar. | In elke omgeving laat je een ander deel van jezelf zien. Dat is gewoon en slim.
`,'gedrag');
situaties('samen',`
4 | In een groepsapp met 25 kinderen krijg je 200 berichten per avond. Wat is een goede afspraak? | Na acht uur niets meer sturen | Iedereen moet alles meteen lezen § Dat geeft juist druk. | Wie niet reageert, moet eruit § Zo sluit je kinderen buiten. | Alleen nog 's nachts sturen § Dan slaapt niemand goed. | Met een duidelijke tijd heeft iedereen rust.
5 | Bram plaatst een filmpje waarin Fleur valt. Iedereen lacht, maar Fleur niet. Wat had Bram moeten doen? | Fleur eerst vragen | Het filmpje korter maken § Fleur staat er dan nog steeds in. | Er muziek onder zetten § Daarmee heeft hij nog geen toestemming. | Het alleen 's avonds plaatsen § Het tijdstip maakt niet uit. | Fleur is herkenbaar, dus zij beslist mee.
6 | Je speelt online met een aardige onbekende van dertien. Hij wil afspreken in het park, maar vertel het niemand, zegt hij. Wat doe je? | Niet gaan en het thuis vertellen | Alleen gaan, want hij is aardig § Je weet niet wie het echt is. | Gaan met je beste vriend § Ook samen is dit niet veilig. | Eerst je adres geven § Dan weet hij waar je woont. | Een geheim houden is een groot waarschuwingsteken. § veilig
7 | Een vriendin vraagt je om op een account vol nare opmerkingen over een docent te reageren. Wat is verstandig? | Niet meedoen en het melden | Meedoen met een nepnaam § Ook met een nepnaam doe je mee. | Alleen een duimpje geven § Ook dat steunt de nare opmerkingen. | Het account delen in de klas § Dan wordt het groter. | Meelachen of liken maakt het pesten groter.
8 | Je groepje werkt online samen, maar twee mensen doen niets. Wat werkt het best? | Taken en een datum afspreken | In de app klagen zonder namen te noemen § Dan voelt niemand zich aangesproken. | Hun werk stiekem zelf doen § Dan verandert er niets. | Ze zonder overleg uit het document gooien § Dat lost de samenwerking niet op. | Duidelijke taken maken zichtbaar wie wat doet.
9 | Een spelbedrijf geeft elke dag een beloning, die je kwijt bent als je een dag mist. Hoe noem je het effect? | Je speelt uit angst iets te verliezen | Je leert er beter door plannen § Het doel is dat je terugkomt, niet dat je plant. | Je spaart er echt geld mee § De beloning heeft geen waarde buiten het spel. | Je wordt er vanzelf rustiger van § Elke dag moeten spelen geeft juist druk. | Zo'n ontwerp speelt in op verliesangst. Als je dat ziet, kun je zelf kiezen. § wereld
`,'gedrag');
vragen('wereld',`
3 | Wat deden mensen vroeger zonder telefoon? | Een brief schrijven | Een lang appje sturen § Daar heb je een telefoon voor nodig. | Videobellen § Daar heb je een scherm voor nodig. | Een filmpje posten § Toen was er geen internet. | Een brief deed er soms dagen over.
3 | Een app is gratis. Hoe verdient de maker toch geld? | Met reclame | Met de zon § De zon betaalt niet. | Met jouw glimlach § Daar kun je niets mee kopen. | Met een lege batterij § Dat levert niets op. | Bedrijven betalen om reclame te laten zien.
3 | Waar breng je een kapotte tablet heen? | Naar een inleverpunt | In de sloot achter het huis § Er zit gif in. Dat is slecht voor de vissen. | In de gft-bak § Die is voor schillen en etensresten. | In het bos § Daar vervuilt hij de grond. | Van oude apparaten kun je onderdelen opnieuw gebruiken.
3 | Wat is een slim apparaat? | Een lamp die je met je telefoon aanzet | Een kaars die je met vuur aansteekt § Een kaars is niet verbonden met internet. | Een houten stoel met zachte kussens erop § Daar zit geen computer in. | Een papieren boek § Een boek heeft geen internet. | Een slim apparaat is verbonden met internet.
3 | Een scherm in de winkel helpt je afrekenen. Voor wie is dat lastig? | Voor iemand die slecht ziet | Voor iemand met een rode jas § Een jas maakt niet uit. | Voor iemand die snel loopt § Snel lopen maakt afrekenen niet moeilijker. | Voor iemand met een kat § Een kat maakt afrekenen niet moeilijker. | Techniek moet voor iedereen werken.
3 | Wat kan een computer in een ziekenhuis doen? | De dokter helpen kijken | Een kind troosten als een mens § Een computer voelt niet met je mee. | Zelf besluiten zonder dokter § De dokter beslist. | Altijd iedereen beter maken § Dat kan niemand beloven. | Een computer helpt. De dokter beslist.
3 | Waarom is een kapotte telefoon maken beter dan een nieuwe kopen? | Dat geeft minder afval | Dan wordt hij twee keer zo groot § Repareren verandert de grootte niet. | Dan heeft hij nooit meer stroom nodig § Een telefoon heeft altijd stroom nodig. | Dan is hij van iemand anders § Hij blijft gewoon van jou. | Voor een nieuwe telefoon is veel nodig uit de natuur.
3 | Welke uitvinding helpt iemand die niet kan horen? | Tekst onder een filmpje | Een hardere bel § Als je niet hoort, helpt harder niet genoeg. | Een vrolijk liedje op de radio § Dat moet je kunnen horen. | Een donkere bril § Die helpt tegen de zon. | Met ondertitels lees je wat er wordt gezegd.
3 | Waar is stroom voor nodig als je een filmpje kijkt? | Voor het scherm en de computers van de site | Alleen voor de stoel waar je op zit § Een stoel gebruikt geen stroom. | Voor de zon buiten § De zon werkt zonder stroom. | Nergens voor, want filmpjes komen draadloos binnen § Ook draadloos kost stroom. | Ook ver weg staan er computers aan voor jouw filmpje.
3 | Iemand heeft nooit met apps leren werken. Wat is dan lastig? | Een kaartje kopen met een app | Een verhaal vertellen § Daar is geen app voor nodig. | Uit het raam kijken § Daar is geen techniek voor nodig. | Een kop warme thee drinken § Daar is geen techniek voor nodig. | Niet iedereen leerde met apps werken. Help elkaar.
3 | Een robot brengt eten in een restaurant. Wat doet een mens beter? | Een praatje maken | Borden dragen zonder pauze § Dat kan een robot juist lang volhouden. | Steeds hetzelfde rondje rijden § Dat kan een robot heel goed. | De weg naar tafel 4 onthouden § Dat kan een robot heel goed. | Een mens begrijpt jouw gevoel en grapjes.
3 | Wie bedenkt hoe een app werkt? | De makers van de app | De telefoon van je moeder § Een telefoon bedenkt niets. | De wifi in huis § Wifi is alleen een verbinding. | De batterij § Die geeft alleen stroom. | Mensen maken keuzes. Die zie je terug in de app.
4 | Een gratis spel wil weten waar je bent. Waarom misschien? | Om reclame bij jou te laten passen | Om jou eten te brengen § Een spel bezorgt geen eten. | Om het spel moeilijker te maken § Daar is je plek niet voor nodig. | Om je batterij te vullen § Dat kan een spel niet. | Je plek is een gegeven waar bedrijven geld mee kunnen verdienen.
4 | Wat zit er in een telefoon dat je opnieuw kunt gebruiken? | Goud en koper | Hout en wol § Die zitten niet in een telefoon. | Zand en water § Een telefoon bevat geen los zand of water. | Papier en karton § Die zitten in de doos. | In elektronica zitten kleine beetjes kostbaar metaal.
4 | De bibliotheek leent alleen nog boeken uit met een app. Wie heeft daar last van? | Mensen zonder smartphone | Mensen die van lezen houden § Zij kunnen de app gewoon gebruiken als ze een telefoon hebben. | Mensen die dichtbij wonen § De afstand is hier niet het probleem. | Mensen met veel boeken thuis § Dat maakt hier niet uit. | Zorg dat er ook een manier is zonder app.
5 | Op basis waarvan kiest een filmpjesapp wat jij als volgende ziet? | Wat jou waarschijnlijk laat doorkijken | Wat het beste is voor je schoolwerk § Daar is de app niet op gemaakt. | Wat het oudste filmpje is § De leeftijd van een filmpje is zelden de reden. | Wat de directeur van je school kiest § Die heeft geen invloed op de app. | De regels van de app letten vooral op kijktijd.
5 | Wat is een voordeel én een nadeel van navigatie? | Je vindt de weg, maar leert hem minder kennen | Je rijdt sneller dan mag, maar krijgt geen boete § Navigatie verandert de regels niet. | Je hebt geen fiets nodig, maar wel een stoel § Je moet nog steeds zelf reizen. | Je bent nooit te laat, maar altijd te vroeg § Dat belooft navigatie niet. | Techniek neemt iets over. Wat je niet meer oefent, leer je minder goed.
5 | Wie maakt in Nederland de wetten over wat techbedrijven mogen? | De overheid | De snelste computer § Een computer maakt geen wetten. | De bekendste influencer § Een influencer maakt geen wetten. | Het bedrijf met de meeste gebruikers § Een bedrijf moet zich aan de wet houden. | Regering en parlement maken wetten. Veel regels over techniek komen ook uit de Europese Unie.
6 | Wat is een voorbeeld van de digitale kloof? | Een kind zonder laptop kan huiswerk niet maken | Een kind kiest een andere kleur telefoon § Dat is een smaak, geen achterstand. | Een kind speelt liever buiten § Dat is een keuze. | Een kind heeft thuis alleen twee heel oude spelletjes § Dat zegt niets over kunnen meedoen. | De digitale kloof gaat over kansen: wie kan er meedoen en wie niet?
6 | Wat betekent: als het gratis is, ben jij het product? | Je aandacht en gegevens leveren geld op | Je kunt straks in een winkel gekocht worden § Het is een uitdrukking over gegevens. | Je moet zelf producten maken § Daar gaat de uitdrukking niet over. | Gratis apps zijn altijd verboden § Dat is niet zo. | Adverteerders betalen om jou te bereiken.
6 | Waar komt de meeste milieuschade van een smartphone vandaan? | Het maken van het toestel | Het opladen thuis § Dat kost maar weinig stroom vergeleken met het maken. | Het hoesje eromheen § Dat is maar een klein deel. | Het geluid van de meldingen § Geluid veroorzaakt deze schade niet. | Mijnbouw en productie tellen het zwaarst. Langer gebruiken helpt dus het meest.
7 | Hoe komt het dat een filmpjesapp je steeds dezelfde mening laat zien? | De app voorspelt wat je wilt zien | Er bestaan geen andere meningen over dat onderwerp § Andere meningen zijn er wel, maar jij krijgt ze niet te zien. | De makers hebben alle andere filmpjes gewist § De filmpjes staan er nog. Zoek ze zelf op. | Je telefoon heeft te weinig opslagruimte § Opslagruimte heeft hier niets mee te maken. | Het algoritme kiest wat lijkt op wat je al keek. Zo kom je in een filterbubbel.
7 | Waarom is een algoritme van een app nooit helemaal neutraal? | Mensen kozen waar het op let | Computers hebben een eigen mening § Een computer heeft geen mening. | Algoritmes veranderen elke seconde vanzelf § Mensen maken en veranderen ze. | Neutraal is technisch verboden § Zo'n verbod bestaat niet. | Kies je kijktijd als doel, dan krijg je andere filmpjes dan met leren als doel.
7 | Welke baan verandert het meest door AI die teksten schrijft? | Tekstschrijver | Kapper of kapster § Knippen gebeurt met de handen. | Loodgieter § Een leiding repareer je niet met tekst. | Zwemleraar § Die staat bij het zwembad en let op kinderen. | De taak verandert: minder zelf typen, meer kiezen, controleren en verbeteren.
8 | Een knop Alles accepteren is groot en groen. Weigeren staat klein in een menu. Hoe heet zo'n ontwerp? | Dark pattern | Openbare data § Dat zijn vrij te gebruiken gegevens. | Prototype § Dat is een proefversie. | Algoritme § Dat is een stappenplan. | Het ontwerp duwt je naar de keuze die goed is voor het bedrijf.
8 | Een zelfrijdende auto veroorzaakt een ongeluk. Waarom is de vraag naar schuld lastig? | Er waren meer partijen bij betrokken | Zulke auto's kunnen nooit een ongeluk krijgen § Dat kunnen ze wel. | Schuld bestaat niet bij techniek § Mensen en bedrijven blijven verantwoordelijk. | De auto heeft zelf een rijbewijs § Een auto heeft geen rijbewijs. | Daarom moeten wetten vooraf duidelijk maken wie waarvoor verantwoordelijk is.
8 | Bijna alle scholen gebruiken software van hetzelfde grote bedrijf. Wat is een risico? | Overstappen wordt moeilijk | De software kan dan niets meer § Die blijft gewoon werken. | Leerlingen mogen niet meer schrijven § Dat volgt er niet uit. | Het bedrijf moet zich niet meer aan de wet houden § De wet geldt voor elk bedrijf. | Wie afhankelijk is van één bedrijf, heeft weinig keus als prijs of regels veranderen.
9 | Hoe werkt de Europese AI-verordening? | Hoe groter het risico, hoe strenger de regels | Alle AI is in Europa sinds 2024 helemaal verboden § Veel AI mag gewoon. | Alleen AI van buiten Europa krijgt strenge regels § De regels gelden voor alle AI die hier gebruikt wordt. | Alleen kinderen moeten zich eraan houden § De regels gelden vooral voor makers en organisaties. | Een spamfilter heeft weinig regels, AI bij sollicitaties veel, en sommige toepassingen zijn verboden.
9 | Een stad wil camera's met gezichtsherkenning. Welke afweging is het volledigst? | Veiligheid tegenover privacy en fouten | Alleen de prijs van de camera's § Geld is maar één kant. | Alleen of de camera's scherp genoeg zijn § Dat is een technische vraag, geen afweging. | Alleen de mening van de verkoper van het systeem § Die heeft belang bij de verkoop. | Kijk wie er voordeel en nadeel van heeft, en of het met minder kan.
9 | Datacenters gebruiken veel stroom, maar AI kan ook energie besparen. Wat heb je nodig voor een eerlijk oordeel? | Cijfers over beide kanten | Eén voorbeeld dat jou overtuigt § Eén voorbeeld laat niet het geheel zien. | De reclame van een AI-bedrijf § Een bedrijf laat vooral de voordelen zien. | Het gevoel van de meeste mensen § Gevoel vertelt niet hoeveel energie het kost. | Weeg verbruik en besparing met cijfers van onafhankelijke bronnen. § data
`,'wereld');
situaties('wereld',`
4 | De gemeente vervangt alle papieren formulieren door een website. Wat is een goede extra oplossing? | Een balie waar iemand helpt | Een snellere website § Wie niet online kan, heeft daar niets aan. | Een moeilijker wachtwoord § Dat maakt het voor hen lastiger. | Een website met meer reclame § Dat helpt niemand die vastloopt. | Zo kunnen ook mensen meedoen die niet goed met computers zijn.
5 | Je klas wil minder e-waste. Wat helpt het meest? | Oude apparaten repareren en doorgeven | Elk jaar een nieuw model kopen § Dan komt er juist meer afval. | Oude laders in de vuilnisbak gooien § Die horen bij het inleverpunt. | Oude telefoons in een la bewaren § Dan worden de onderdelen niet opnieuw gebruikt. | Langer gebruiken is beter dan nieuw maken.
6 | Een school wil polsbandjes die meten of je oplet. Welke vraag moet je eerst stellen? | Is dit nodig en wie ziet de gegevens? | Welke kleur krijgen we? § Kleur is niet het belangrijkste. | Kan ik er muziek mee luisteren? § Dat zegt niets over de gevolgen. | Kan het bandje mee onder de douche? § Dat is een detail. | Bij nieuwe techniek vraag je naar doel, nut en privacy.
7 | Een merk betaalt influencers voor positieve filmpjes over een energiedrankje. Zij melden dat niet. Wat is het probleem? | Kijkers weten niet dat het reclame is | Influencers mogen in een filmpje nooit iets drinken § Dat mag gewoon. | Filmpjes mogen niet over eten gaan § Dat mag gewoon. | De filmpjes duren te lang § De duur is niet het probleem. | Betaalde reclame moet herkenbaar zijn. Anders word je misleid.
8 | Een bezorgbedrijf laat een algoritme bepalen wie werk krijgt. Koeriers weten niet waarom ze minder ritten krijgen. Wat is een eerlijke eis? | Uitleg over de regels van het algoritme | Een snellere app voor de koeriers § Snelheid legt niet uit waarom. | Een nieuwe naam voor het algoritme § Een naam verandert niets. | Minder klanten en minder ritten voor het bedrijf § Dat lost het probleem van de koeriers niet op. | Wie door een algoritme wordt beoordeeld, moet kunnen weten hoe en bezwaar kunnen maken.
9 | Een land wil zijn overheidsgegevens niet meer bij een buitenlands bedrijf opslaan. Welk argument past bij digitale soevereiniteit? | Zelf kunnen beslissen, ook bij ruzie | Buitenlandse servers zijn altijd langzaam § Dat klopt niet en is hier niet het punt. | Eigen software heeft nooit fouten § Elke software kan fouten bevatten. | Het is gratis om zelf servers te bouwen § Dat kost juist veel geld. | Het gaat om zeggenschap: wie heeft de macht over belangrijke systemen?
`,'wereld');

// ===== Meer vaste vragen voor groep 6, 7 en 8 (niveau 4-6) =====
// Kwaliteitsronde 28-12: per thema en niveau waren er 4 vaste vragen. Hier komen er 4 bij, vooral situaties.
// Bronnen bij feiten: BRONNEN.md. Regel: zie b1-systemen.js. Zinslengte: niveau 4 hoogstens 12 woorden, niveau 5 en 6 hoogstens 15.
situaties('apparaten',`
4 | Je belt met oma. Zij hoort jou niet, maar jij hoort haar wel. Welk onderdeel van jouw tablet controleer je? | De microfoon | De luidspreker § Jij hoort oma, dus je luidspreker werkt. § stap | De camera § De camera maakt beeld en geen geluid. | Het toetsenbord § Daarmee typ je. Oma hoort dat niet. | Jouw stem gaat door de microfoon naar oma.
4 | De verwarming gaat uit als het warm genoeg is. Hoe weet de verwarming dat? | Een sensor meet hoe warm het is | Een luidspreker luistert naar de warmte § Een luidspreker maakt geluid en meet niets. | De verwarming raadt het elke avond § Raden is niet nodig, want warmte kun je meten. | Iemand kijkt de hele dag op de meter § Dat hoeft niet. Het gaat vanzelf. | De sensor geeft door hoe warm het is. Dan stopt de verwarming.
5 | Je tekent met een pen op een tablet. De lijn verschijnt meteen. Wat is hier de uitvoer? | De lijn op het scherm | De beweging van je pen § Dat gaat het apparaat in: het is invoer. § stap | De batterij in de tablet § De batterij levert alleen stroom. | Het idee in je hoofd § De tablet kan je idee niet lezen. | De beweging gaat erin, de lijn komt eruit.
5 | Een laptop doet niets als je op de aanknop drukt. Wat probeer je het eerst? | De oplader erin doen en even wachten | De laptop openschroeven § Dat is gevaarlijk en meestal niet nodig. § stap | Een nieuw spel erop zetten § Dat kan niet als hij uit staat. § stap | De laptop meteen weggooien § Misschien is alleen de accu leeg. § stap | Begin met de oorzaak die je het makkelijkst kunt nakijken.
6 | Je tablet zegt dat een nieuw spel niet past bij het besturingssysteem. Wat helpt misschien? | Het besturingssysteem bijwerken | Een groter hoesje kopen voor de tablet § Een hoesje verandert niets aan de software. | Het geluid een stuk zachter zetten § Geluid heeft er niets mee te maken. | De tablet een nacht in de kast leggen § Van rust wordt de software niet nieuwer. | Nieuwe apps hebben soms een nieuwere versie van het systeem nodig.
6 | Een hartslagmeter op een horloge geeft na het sporten opeens 0 aan. Wat is de meest logische oorzaak? | De sensor raakt je huid niet goed | Je hart is na het rennen even gestopt § Dan zou je niet meer rondlopen. De meting klopt niet. § data | Het horloge vindt sporten niet leuk § Een horloge vindt niets. Het meet alleen. § ai | De tijd op je horloge staat verkeerd § De tijd zegt niets over je hartslag. | Een sensor kan verkeerd meten. Denk dus na of de uitkomst kan kloppen.
`,'systeem');
vragen('apparaten',`
4 | Welk rijtje heeft alleen hardware? | Muis, scherm, printer | Muis, spel, printer § Een spel is software. Je kunt het niet vastpakken. | App, browser, tekenprogramma § Dit zijn allemaal programma's: software. | Toetsenbord, app, scherm § Een app is software. | Hardware kun je aanraken.
5 | Wat gebeurt er in de computer tussen invoer en uitvoer? | Verwerken | Opladen § Opladen is stroom in de accu doen. | Afdrukken § Afdrukken is al uitvoer. § stap | Typen § Typen is juist invoer. § stap | De processor verwerkt wat erin gaat. Daarna komt er iets uit.
5 | Welk apparaat geeft uitvoer én krijgt invoer? | Een aanraakscherm | Een gewone muis § Een gewone muis geeft alleen invoer aan de computer. | Een printer zonder knoppen § Die zet alleen iets op papier. | Een losse luidspreker § Die laat alleen geluid horen. | Op een aanraakscherm zie je beeld, en je tikt er ook op.
6 | Waarom gaat een computer sneller met meer werkgeheugen? | Er kan meer tegelijk klaarliggen | Het scherm wordt er een stuk groter van § Geheugen verandert het scherm niet. | De stroom loopt sneller door het snoer § Het snoer heeft er niets mee te maken. | Je hoeft je werk nooit meer op te slaan § Werkgeheugen raakt leeg als de stroom weg is. § opslag | Zijn er veel programma's open, dan is er veel ruimte in het werkgeheugen nodig.
`,'systeem');

situaties('bestanden',`
4 | Je krijgt een nieuwe tablet. Je tekeningen staan nog op de oude. Wat doe je eerst? | De tekeningen overzetten | De oude tablet leegmaken § Dan ben je je tekeningen kwijt. § stap | De oude tablet weggeven § Dan geef je je tekeningen ook weg. § stap | Alle tekeningen opnieuw maken § Dat hoeft niet. Je kunt ze kopiëren. | Zet eerst alles over. Maak daarna pas de oude tablet leeg.
4 | Je zoekt je verhaal over draken. Je weet niet meer waar het staat. Wat is slim? | Zoeken op het woord draken | Elk bestand één voor één openen § Dat werkt, maar het kost heel veel tijd. | Het verhaal helemaal opnieuw typen § Het staat er nog. Je moet het alleen vinden. | De tablet uitzetten en weer aanzetten § Daar komt je verhaal niet mee boven. | Met de zoekfunctie vind je een bestand op zijn naam.
5 | Je werkstuk heet nieuw2echt. Morgen wil Sara eraan werken. Welke naam helpt haar het meest? | werkstuk-vulkanen-versie-3 | nieuw3-nu-echt-de-allerlaatste § Zo weet Sara nog niet waar het over gaat. | document-van-mij-en-van-sara § Van wie het is, helpt niet om de inhoud te vinden. | abc § Dat zegt niets over je werkstuk. | In een goede naam staan het onderwerp en de versie.
5 | Iemand stuurt je een bestand dat je niet verwacht. Het heet leuk-spel.exe. Wat is het? | Een programma dat kan starten | Een foto van een leuk spel § Een foto eindigt op bijvoorbeeld jpg of png. | Een liedje uit een leuk spel § Een liedje eindigt op bijvoorbeeld mp3. | Een lege map om spellen in te doen § Een map heeft meestal geen extensie. | De letters exe horen bij een programma. Open het niet als je de maker niet kent.
6 | Je maakt elke vrijdag een back-up. Op donderdag gaat je laptop stuk. Wat ben je kwijt? | Wat je na vrijdag maakte | Alles wat je ooit hebt gemaakt § Alles tot en met vrijdag staat in je back-up. | Helemaal niets, want er is een back-up § Het werk van na vrijdag zit er niet in. | Alleen de foto's en niet de teksten § De soort bestand maakt hier niets uit. | Een back-up is een kopie van dat moment. Daarom maak je er vaak een.
6 | Je wilt een filmpje van 900 megabyte mailen. De mail laat maar 20 megabyte toe. Wat werkt wel? | Een link naar het filmpje in de cloud sturen | Het filmpje een kortere naam geven § De naam verandert de grootte niet. | De mail een paar keer opnieuw versturen § Het bestand blijft elke keer te groot. | Eerst het geluid van je laptop uitzetten § Daar wordt het bestand niet kleiner van. | De ander opent de link en bekijkt het filmpje vanuit de cloud.
`,'opslag');
vragen('bestanden',`
4 | Je kopieert een foto naar een andere map. Hoeveel keer heb je hem nu? | Twee keer | Eén keer § Dat is zo bij verplaatsen. Bij kopiëren blijft de oude staan. | Nul keer § Kopiëren maakt niets weg. | Tien keer § Je maakte maar één kopie. | De eerste foto blijft staan. De kopie komt erbij.
4 | Wat is downloaden? | Iets van internet halen | Iets op internet zetten § Dat is juist uploaden. § begrip | Iets in de prullenbak doen § Dat is verwijderen. | Iets een nieuwe naam geven § De plek verandert daar niet van. | Bij downloaden komt het naar jou toe.
5 | Wat hoort bij een back-up? | Hij staat op een andere plek | Hij staat in dezelfde map op dezelfde laptop § Gaat de laptop stuk, dan ben je beide kwijt. | Hij is altijd kleiner dan het echte bestand § Een kopie kan net zo groot zijn. | Hij mag je nooit meer openen § Je opent hem juist als je iets kwijt bent. | Zo heb je je werk nog als je apparaat stukgaat of kwijt is.
6 | Welk bestand is meestal het kleinst? | Een kort verhaal zonder plaatjes | Een foto van je vakantie § In een foto zitten miljoenen gekleurde puntjes. | Een lied van drie minuten § Geluid heeft meer ruimte nodig dan een korte tekst. | Een filmpje van tien minuten § Een film heeft heel veel beelden en is juist groot. | Tekst neemt weinig ruimte in. Beeld en geluid hebben veel meer nodig.
`,'opslag');

situaties('netwerk',`
4 | De wifi thuis doet het niet. Op een telefoon met een simkaart werkt internet wel. Waar kijk je? | Bij de router thuis | Bij de website zelf § Op de telefoon werkt internet, dus de sites doen het. § stap | Bij de simkaart in de telefoon § Die telefoon werkt juist goed. § stap | Bij het geluid van je tablet § Geluid heeft niets met internet te maken. | De telefoon gebruikt hier geen wifi. Dus zit het bij de verbinding thuis.
4 | Je typt een webadres en je krijgt een heel andere site. Wat controleer je eerst? | Of het adres goed getypt is | Of het scherm wel schoon is § Een vlek verandert het adres niet. | Of het buiten regent § Regen verandert geen webadres. | Of de printer aan staat § Die heb je hier niet voor nodig. | Eén letter verschil is al een ander webadres.
5 | Iedereen thuis kijkt tegelijk een film via wifi. Jouw spel hapert. Hoe komt dat waarschijnlijk? | Jullie delen samen één verbinding | Het spel is boos omdat je even weg was § Een spel heeft geen gevoelens. § ai | De films zitten in de weg op je scherm § Ze staan op andere schermen. | De router slaapt overdag altijd § Dan zouden de films ook niet werken. | Er gaat veel tegelijk door. Dan blijft er minder over voor jouw spel.
5 | Je zit in het bos zonder bereik. Welke app werkt waarschijnlijk nog gewoon? | De rekenmachine | Een site met het laatste nieuws § Het nieuws moet van internet komen. | Een videogesprek met je tante § Jullie beelden gaan via internet. | Een online spel met anderen § Andere spelers bereik je alleen via internet. | De rekenmachine staat helemaal op je telefoon. Hij heeft geen server nodig.
6 | Je speelt online. Een vriend in hetzelfde huis heeft geen last, maar jouw spel hapert. Wat probeer je eerst? | Dichter bij de router gaan zitten | De maker van het spel een boze mail sturen § Bij je vriend werkt het spel goed. § stap | Alle apparaten in het huis weggooien § Daarmee los je niets op. § stap | Wachten tot er een nieuw internet komt § Het internet werkt, want je vriend speelt. § stap | Bij je vriend werkt het. Dus zit het bij jouw apparaat of jouw plek.
`,'systeem');
vragen('netwerk',`
4 | Wat heb je nodig om een website te bekijken? | Een browser | Een printer § Printen kan, maar het hoeft niet. | Een microfoon § Daarmee neem je geluid op. | Een extra muis § Met een tablet kan het ook zonder muis. | De browser haalt de pagina op en laat hem zien.
4 | Wat gebeurt er als je op een link tikt? | Er opent iets anders | Je tablet gaat altijd uit § Een link zet je tablet niet uit. | Je krijgt altijd een virus § Meestal niet. Kijk wel eerst waar hij heen gaat. § veilig | Je wachtwoord verandert § Dat doe je zelf bij je account. | Een link brengt je naar een andere pagina of plek.
5 | Wat stuurt jouw browser naar de server als je een site opent? | Een vraag om de pagina | Een foto van je kamer § De browser maakt niet zomaar foto's. | De hele site § Die staat al op de server en komt juist naar jou. § stap | Het scherm van je laptop § Je scherm is hardware en gaat nergens heen. | De browser vraagt, de server antwoordt met de pagina.
6 | Waarom werkt het internet nog als er ergens één kabel breekt? | Pakketjes kunnen een andere weg nemen | De kabel groeit vanzelf weer aan elkaar § Een kabel moet iemand repareren. | Er is altijd iemand die alles onthoudt § Zo werkt het niet: computers sturen de gegevens door. | Internet gebruikt helemaal geen kabels § Het meeste internet gaat juist door kabels. | Er zijn veel routes. Routers kiezen dan een andere.
6 | Wat staat er allemaal in een datapakketje? | Een stukje inhoud en het adres | Altijd een compleet filmpje § Een filmpje wordt juist in heel veel stukjes verdeeld. | Alleen de naam van de afzender § Zonder inhoud heb je er niets aan. | Een klein geprint briefje § Er gaat geen papier door de kabel. | Door het adres komt elk pakketje op de goede plek aan.
`,'systeem');

situaties('data',`
4 | Je turft auto's: 6 rode, 9 witte en 3 blauwe. Welke zin klopt? | Wit kwam het vaakst langs | Rood kwam het vaakst langs § Rood is 6, en 9 is meer. | Er kwamen 9 auto's langs § Dat zijn alleen de witte. Samen zijn het er 18. | Iedereen in Nederland rijdt wit § Je keek maar in één straat. | Het hoogste getal hoort bij wit.
4 | In een grafiek staan huisdieren van de klas. De balk van vissen ontbreekt. Wat kan dat betekenen? | Niemand in de klas heeft vissen | Vissen zijn geen huisdieren § Vissen kunnen best huisdieren zijn. | Iedereen in de klas heeft vissen § Dan was de balk juist heel hoog. | De grafiek is altijd verkeerd § Bij nul is er geen balk. Dat kan kloppen. | Is het aantal nul, dan zie je geen balk.
5 | De ijswinkel verkocht maandag 20 ijsjes, dinsdag 22 en woensdag 95. Wat zoek je uit? | Wat er woensdag anders was | Waarom maandag de drukste dag was § Maandag was juist de rustigste dag. | Hoeveel ijsjes er op de maan zijn § Dat zegt niets over de winkel. | Waarom elke dag precies gelijk was § De getallen verschillen juist. | Een getal dat opvalt, heeft vaak een reden. Misschien was het warm.
5 | Twee kinderen meten dezelfde tafel. De een schrijft 120, de ander 1,2. Wat ging er mis? | Ze schreven er geen maat bij | De tafel werd tijdens het meten korter § Een tafel verandert niet zomaar. | Eén van de twee kan niet tellen § 120 centimeter is even lang als 1,2 meter. | Een tafel kun je niet meten § Dat kan prima met een meetlint. | Zonder cm of m weet je niet wat een getal betekent.
6 | Een school meet hoe hard het lawaai in de kantine is. Dat gebeurt alleen op de dag van het schoolreisje. Wat klopt er niet? | Die dag is niet zoals andere dagen | Lawaai kun je nergens mee meten § Dat kan wel, met een geluidsmeter. | Er zijn te veel dagen gemeten § Het was juist maar één dag. | Een kantine is altijd even stil § Dat weet je pas als je vaker meet. | Meet op gewone dagen en vaker dan één keer.
6 | Een app telt 12.000 stappen op een dag dat je ziek in bed lag. Wat denk je? | Er is iets misgegaan bij het meten | Je hebt in je slaap ver gewandeld § 12.000 stappen is ongeveer 8 kilometer. | De app weet het beter dan jij § Een app kan ook verkeerd meten. § ai | Ziek zijn telt als extra stappen § Een stappenteller telt alleen beweging. | Vergelijk gegevens altijd met wat je zelf weet.
`,'data');
vragen('data',`
4 | Waarvoor gebruik je een staafdiagram het best? | Om aantallen te vergelijken | Om een verhaal te vertellen § Dat doe je met tekst. | Om de weg te vinden § Daarvoor gebruik je een kaart. | Om iets uit te rekenen § Je leest een grafiek af. Rekenen doe je zelf. | Aan de balken zie je wat meer of minder is.
4 | Welk gegeven is een getal? | Hoe zwaar je kat is | De kleur van je kat § Een kleur is een woord. | De naam van je kat § Een naam is een woord. | De foto van je kat § Een foto is beeld. | Gewicht meet je, zoals 4 kilo.
5 | In welke vraag stuurt de maker jouw antwoord? | Je vindt ons heerlijke eten toch ook lekker? | Wat vind je van het eten? § Hier mag je alles antwoorden. | Welk cijfer geef je het eten? § Je kiest zelf een hoog of een laag cijfer. | Wat at je gisteren in de pauze? § Dit vraagt alleen wat er gebeurde. | In een eerlijke vraag staat nog geen mening.
6 | In dorp A fietsen 30 van de 60 kinderen. In dorp B zijn dat er 40 van de 200. Waar fietst het grootste deel? | In dorp A | In dorp B § 40 is meer, maar van 200 kinderen is dat maar 1 op de 5. | In beide dorpen evenveel § De helft is veel meer dan 1 op de 5. | Dat kun je zo niet weten § Je kent van beide dorpen het aantal fietsers en het totaal. | In A is het de helft. In B is het 1 op de 5.
`,'data');

situaties('ai',`
4 | Je vraagt aan een spraakassistent: speel mijn liedje. Er komt een verkeerd lied. Wat ging er mis? | Hij verstond je niet goed | Hij wilde je plagen § Een computer wil niets. Hij maakt fouten. | Hij vindt jouw lied lelijk § Een computer heeft geen smaak. | Hij was even in slaap gevallen § Een computer slaapt niet zoals jij. | AI herkent je stem met patronen. Dat gaat soms fout.
4 | Een app raadt welke vogel op je foto staat. Hij zegt: adelaar. Jij ziet een duif. Wat doe je? | Het nakijken in een vogelboek | De app altijd geloven § Een app kan het mis hebben. | Zeggen dat duiven niet bestaan § Jij ziet er zelf een. | De vogel een andere naam geven § De vogel verandert niet door de app. | AI kan zich vergissen. Zoek het dus na.
5 | Een chatbot zegt zonder te twijfelen dat Australië naast Duitsland ligt. Wat laat dit zien? | Zeker klinken is iets anders dan gelijk hebben | Australië is vorige week verhuisd § Een land kan niet zomaar verhuizen. | De chatbot maakt een grapje om te lachen § Hij wil je niet laten lachen. Het is een fout. | Een chatbot weet alles over landen § Dan had hij dit goed gehad. | Een chatbot maakt zinnen die goed klinken. Controleer feiten altijd.
5 | Je wilt met AI een quiz over de ruimte maken voor je klas. Wat doe je voordat je hem gebruikt? | Alle antwoorden zelf nakijken | De moeilijke woorden dikker maken § Dan kunnen er nog fouten in staan. | Je naam en adres in de chatbot typen § Die heeft hij niet nodig. Geef ze niet. § veilig | De quiz meteen uitdelen § Er kunnen fouten in de antwoorden zitten. | Jij bent de baas over de quiz. AI helpt alleen.
6 | Een AI kiest wie een baan krijgt. Hij leerde van een bedrijf waar alleen mannen werkten. Wat is het gevaar? | Hij wijst vrouwen vaker af | Hij kiest altijd de slimste persoon § Hij herhaalt vooral wat hij in de voorbeelden zag. | Hij wil zelf in het bedrijf werken § Een AI wil niets. | Hij neemt iedereen aan die zich meldt § Hij kiest juist op patronen uit de voorbeelden. | Uit scheve voorbeelden leert een AI een scheef patroon.
6 | Je wilt een tekst van een vriend beter maken met een chatbot. In de tekst staat iets geheims over hem. Wat doe je? | Het geheime stuk eerst weghalen | De tekst er helemaal in plakken § Dan deel je zijn geheim met een bedrijf. | Er alleen zijn achternaam bij zetten § Dan geef je nog meer weg. | Vragen of de chatbot het niet doorvertelt § Je weet niet wat er met de tekst gebeurt. | Typ nooit iets geheims van jezelf of een ander in een chatbot.
`,'ai');
vragen('ai',`
4 | Hoe leert een AI een kat herkennen? | Van heel veel foto's | Van één goede uitleg § Eén voorbeeld is te weinig. | Door katten te aaien § Een computer kan niet voelen. | Door goed na te denken § AI zoekt patronen en denkt niet zoals jij. | In veel voorbeelden vindt hij wat bij een kat hoort.
4 | Wat mag je nooit in een chatbot typen? | Je adres | Een vraag over haaien § Dat mag gewoon. | Een rekensom § Dat mag. Kijk wel of het klopt. | Een zin om te vertalen § Dat mag, als er niets geheims in staat. | Je weet niet wie je adres later kan zien.
5 | Je vindt het antwoord van een chatbot te moeilijk. Welk bericht helpt je verder? | Leg het uit voor een kind van tien | Waarom ben je zo dom § Daar wordt de uitleg niet beter van. | Hetzelfde nog eens, in hoofdletters § Dan weet hij nog niet wat jij nodig hebt. | Helemaal niets § Dan krijg je geen beter antwoord. | Zeg voor wie het is en wat je wilt. Dan past het antwoord beter.
6 | Wat is het verschil tussen zoeken en generatieve AI? | AI maakt iets nieuws, zoeken vindt wat er al is | AI heeft altijd gelijk, zoeken nooit § Bij allebei moet je controleren of het klopt. | Zoeken kan alleen met foto's, AI alleen met tekst § Allebei kunnen met tekst en met beeld werken. | Er is geen verschil, het is hetzelfde § Een zoekmachine wijst je pagina's aan. AI schrijft zelf iets. | Bij een zoekresultaat zie je de bron. Bij AI moet je die vaak zelf zoeken.
`,'ai');

situaties('stappen',`
4 | Een robot moet een boterham smeren. Je zegt: doe de kaas erop. Hij legt het hele pak neer. Hoe komt dat? | Je opdracht was niet precies genoeg | De robot houdt niet van kaas § Een robot heeft geen smaak. § ai | De robot kent de weg niet § Hij hoefde nergens heen. | De kaas was te oud § Dat maakt voor de robot niet uit. | Een robot doet precies wat je zegt. Zeg dus: pak één plak kaas.
4 | Jij en Amir maken allebei een route naar de kluis. Beide routes komen aan. Wat klopt? | Er zijn meer goede oplossingen | Alleen de langste route is goed § Beide routes komen bij de kluis. | Eén route moet wel fout zijn § Ze komen allebei aan, dus ze werken allebei. | De robot kiest zelf de mooiste § De robot volgt de route die jij geeft. | Een probleem kun je vaak op meer manieren oplossen.
5 | In een recept staat stap 3: bak de taart. Stap 4 is: doe eieren in het beslag. Wat doe je? | Stap 3 en 4 omwisselen | Stap 4 weglaten § Dan mist je taart de eieren. | Stap 3 twee keer doen § Dan bak je nog steeds zonder eieren. | Alle stappen tegelijk doen § Je kunt niet mengen en bakken tegelijk. | De eieren moeten in het beslag voordat de taart de oven in gaat.
5 | Een robot stofzuigt een kamer. Hij botst steeds tegen dezelfde stoel. Welke regel voeg je toe? | Als je iets raakt, draai dan om | Rijd altijd een stukje harder § Dan botst hij nog harder tegen de stoel. | Stop als de kamer groot is § Dan maakt hij grote kamers niet schoon. | Herhaal alles precies hetzelfde § Dan botst hij weer tegen de stoel. | Met als-dan doet de robot iets anders als er iets in de weg staat.
6 | Je sorteert 100 toetsen op naam. Samen met drie vrienden wil je sneller klaar zijn. Wat werkt het best? | Ieder een deel van het alfabet geven | Alle vier dezelfde stapel doorkijken § Dan doen jullie vier keer hetzelfde werk. | Eén sorteert en drie kijken toe § Dan gaat het niet sneller. | De toetsen op kleur leggen § Dan staan ze nog niet op naam. | Je splitst het probleem op. Zo kunnen jullie tegelijk werken.
6 | Een plan voor de brandoefening werkt goed met 20 kinderen. Er komen er 400. Wat moet je weten? | Of het ook met veel kinderen werkt | Of het plan een mooie titel heeft § Een titel helpt niemand naar buiten. | Of de 20 kinderen het leuk vonden § Dat zegt niets over een grote groep. | Of je het plan kunt uitprinten § Printen zegt niet of het plan werkt. | Een plan dat klein goed werkt, kan bij een grote groep vastlopen.
`,'stap');
vragen('stappen',`
4 | Je maakt een stappenplan voor tandenpoetsen. Welke stap komt het eerst? | Tandpasta op de borstel doen | Je mond spoelen § Dat doe je pas aan het eind. | De borstel weer opbergen § Eerst moet je nog poetsen. | Twee minuten poetsen § Eerst moet er tandpasta op. | Denk bij elke stap: wat moet er al klaar zijn?
4 | Het patroon is: 2 stappen, draai, 2 stappen, draai. Wat komt er na draai? | 2 stappen | Nog een draai § Na draai komen steeds eerst 2 stappen. | 3 stappen § Het zijn er steeds 2. | Stoppen § Het patroon gaat door. | Een patroon herhaalt zich steeds op dezelfde manier.
5 | Wat betekent efficiënt? | Klaar met weinig stappen | Zo mooi mogelijk § Mooi zegt niets over het aantal stappen. | Zo langzaam mogelijk § Efficiënt is juist zonder extra werk. | Met heel veel mensen § Meer mensen is niet altijd slimmer. | Een efficiënt plan kost weinig tijd of moeite en werkt wel goed.
6 | Je zoekt een woord in een papieren woordenboek. Waarom sla je het in het midden open? | Je kunt dan de helft overslaan | In het midden staan de makkelijkste woorden § De woorden staan op alfabet en niet op moeilijkheid. | Het woord staat altijd in het midden § Dat is maar heel soms zo. | Dan hoef je het alfabet niet te kennen § Je moet juist weten of je verder of terug moet. | De woorden zijn gesorteerd. Zo weet je steeds aan welke kant je verder zoekt.
`,'stap');

situaties('code',`
4 | Je kat moet stoppen bij de muur. Hij loopt er dwars doorheen. Wat mist er in je code? | Een regel voor als hij de muur raakt | Een mooiere kleur voor de muur § Van een kleur stopt de kat niet. | Een liedje op de achtergrond § Geluid laat de kat niet stoppen. | Een tweede kat die harder loopt § Dan lopen er twee door de muur. | Je hebt een als-dan-blok nodig: als je de muur raakt, stop dan.
4 | Je klikt op start en er gebeurt niets. Wat kijk je eerst na? | Of er een startblok boven je code staat | Of de kat wel zin heeft § Een kat in een spel wil niets. § ai | Of je tablet zwaar genoeg is § Het gewicht maakt niets uit. | Of het spel een goede naam heeft § Een naam start geen code. | Zonder gebeurtenis weet de code niet wanneer hij moet beginnen.
5 | In je spel verdwijnt een leven als je valt. Na één keer vallen ben je er drie kwijt. Wat is er waarschijnlijk mis? | De opdracht wordt te vaak uitgevoerd | De speler doet te lang over het spel § Tijd haalt hier geen levens weg. | Er zijn te weinig kleuren gebruikt § Kleuren tellen geen levens. | Het spel wil dat je verliest § Een spel wil niets. Het doet wat er in de code staat. | Misschien staat de opdracht in een lus. Dan wordt hij steeds herhaald.
5 | Je hebt tien regels code veranderd. Nu werkt niets meer. Hoe had je dit slimmer kunnen doen? | Na elke kleine verandering testen | Alle regels nog eens tegelijk veranderen § Dan weet je weer niet waar het misgaat. § stap | Nooit meer iets aan code veranderen § Dan wordt je programma ook niet beter. | De code met grotere letters typen § De grootte van letters verandert de code niet. | Test je steeds, dan weet je meteen welke verandering de fout gaf.
6 | Een spel zegt: als leeftijd groter is dan 8, dan mag je meedoen. Een kind van 8 wil meedoen. Wat gebeurt er? | Het mag niet meedoen | Het mag wel meedoen § 8 is niet groter dan 8. | Het spel wacht tot het jarig is § Er staat geen opdracht om te wachten. | Het wordt vanzelf 9 in het spel § De code verandert de leeftijd niet. | Wil je dat 8 ook mag? Schrijf dan: groter dan of gelijk aan 8.
6 | Je programma vraagt een getal. Iemand typt het woord vijf, en het programma stopt. Wat voeg je toe? | Een controle of het een getal is | Een langere vraag met plaatjes § Dan kan iemand nog steeds een woord typen. | Een tweede scherm voor de speler § Dat verandert de invoer niet. | Een regel die woorden verbiedt te bestaan § Zo'n regel kan een programma niet uitvoeren. | Een goed programma kan ook tegen invoer die je niet verwacht.
`,'voorwaarde');
vragen('code',`
4 | Herhaal 4 keer: klap 2 keer. Hoe vaak klap je? | 8 keer | 6 keer § Je telde 4 en 2 op. Het is 4 keer 2. | 4 keer § Je klapt elke ronde 2 keer. | 2 keer § Dat is maar één ronde. | 4 rondes van 2 keer klappen is 8.
4 | Welke zin is een voorwaarde? | Als het donker is | Zet de lamp aan § Dit is een opdracht. | De lamp is mooi § Dit is een mening. | Lampen zijn van glas § Dit vertelt alleen waar een lamp van gemaakt is. | Een voorwaarde kan waar zijn of niet waar.
5 | De variabele kaarsjes is 9. Er staat: maak kaarsjes 2 minder. Wat is kaarsjes nu? | 7 | 11 § Je telde er 2 bij op. | 2 § Er gaan er 2 af. Het worden er geen 2. | 9 § De opdracht verandert de waarde wel. | 9 min 2 is 7. De nieuwe waarde komt op de plek van de oude.
6 | Herhaal 3 keer: herhaal 2 keer: spring. Hoe vaak spring je? | 6 keer | 5 keer § Je telde 3 en 2 op. Het is 3 keer 2. | 3 keer § In elke ronde spring je 2 keer. | 32 keer § De getallen horen niet achter elkaar. | De binnenste lus geeft 2 sprongen. Dat gebeurt 3 keer.
`,'voorwaarde');

situaties('maken',`
4 | Je maakt een spel voor kleuters. Zij kunnen nog niet lezen. Wat doe je? | De uitleg laten voorlezen | De letters heel klein maken § Kleuters kunnen nog niet lezen. | Meer tekst erbij schrijven § Dan wordt het juist moeilijker. | De knoppen verstoppen § Dan weten ze niet waar ze moeten tikken. | Denk aan je doelgroep. Met geluid en plaatjes snappen kleuters het wel.
4 | Iemand zegt: ik kan de tekst op je dia niet lezen. Wat verander je? | De letters groter maken | Een dia met dezelfde letters erbij § Die kun je ook niet lezen. | De tekst harder voorlezen § De dia wordt daar niet beter van. | Een ander laten presenteren § De dia blijft hetzelfde. | Gebruik de tip om je werk beter te maken.
5 | Drie kinderen testen je spel. Alle drie snappen ze level 2 niet. Wat doe je? | Level 2 aanpassen en weer testen | Andere kinderen zoeken die het wel snappen § Dan blijft level 2 onduidelijk. | Zeggen dat ze beter moeten opletten § Drie keer hetzelfde probleem ligt aan het spel. | Level 2 nog moeilijker maken § Dan snappen ze het nog minder. | Testen, verbeteren en weer testen: zo wordt een ontwerp beter.
5 | Je presentatie heeft op elke dia dertig regels tekst. De klas let niet op. Wat werkt beter? | Een paar woorden en een plaatje | Dezelfde tekst in een kleiner lettertype § Dan is hij nog moeilijker te lezen. | Alle regels heel snel voorlezen § Dan kan niemand het volgen. | De tekst in tien vrolijke kleuren zetten § Veel kleuren maken lezen juist lastiger. | De klas luistert naar jou. Op de dia staat alleen het belangrijkste.
6 | Je maakt een app met rode en groene knoppen. Een vriend ziet het verschil niet. Wat is een goede oplossing? | Er ook een teken of woord op zetten | Je vriend vragen om beter te kijken § Hij kan er niets aan doen. Sommige mensen zijn kleurenblind. | Het scherm wat dichterbij houden § De kleuren lijken dan nog steeds op elkaar. | De knoppen allebei groter maken § Dan zie je nog steeds geen verschil. | Gebruik nooit alleen kleur om iets duidelijk te maken.
6 | Je klas maakt een filmpje voor de site van school. Er moet een lied van een band onder. Wat is de juiste stap? | Toestemming vragen aan de maker | Alleen de eerste tien seconden gebruiken § Ook een kort stukje is van de maker. | De naam van de band eronder zetten § Dat is netjes, maar het is nog geen toestemming. | Het lied een beetje sneller afspelen § Het blijft het lied van de band. | Zonder toestemming mag het meestal niet. Kies anders muziek met een vrije licentie.
`,'maker');
vragen('maken',`
4 | Welke feedback helpt het meest? | De titel is mooi, maar de foto is te donker | Dit vind ik helemaal niets § Nu weet je niet wat je moet veranderen. | Goed gedaan hoor § Dat is aardig, maar je kunt er niets mee. | Mijn werkstuk is beter § Dat gaat niet over jouw werk. | Goede feedback zegt precies wat goed is en wat beter kan.
4 | Je zet een foto van een ander in je werkstuk. Wat zet je erbij? | Wie de foto maakte | Hoe laat je hem vond § De tijd zegt niet van wie hij is. | Dat jij hem maakte § Dat is niet waar. | Welke kleur je mooi vindt § Dat heeft niets met de maker te maken. | Dat heet bronvermelding.
5 | Waarom maak je eerst een prototype? | Fouten kosten dan nog weinig tijd | Het is meteen het eindproduct § Een prototype is juist nog niet af. | Dan hoef je niets meer te testen § Je maakt het juist om te testen. | Een prototype gaat altijd langer mee § Vaak gooi je het later weg. | In een snelle proefversie kun je makkelijk nog iets veranderen.
6 | Welke stap komt meteen na het testen van je prototype? | Kijken wat er beter kan en dat aanpassen | Het ontwerp weggooien en stoppen § Je hebt net geleerd wat er beter kan. § stap | Bedenken voor wie je iets wilt maken § Dat doe je helemaal aan het begin. § stap | Het product meteen overal verkopen § Eerst los je de problemen op. § stap | Je leert van de test, verbetert je ontwerp en test nog eens.
`,'maker');

situaties('zoeken',`
4 | Je zoekt: hoeveel tanden heeft een krokodil. Twee sites geven een ander getal. Wat doe je? | Een derde bron zoeken | Het hoogste getal kiezen § Hoger is niet vanzelf waar. | Zelf een getal ertussen verzinnen § Verzinnen is geen antwoord. | De mooiste site geloven § Mooi zegt niets over de waarheid. | Vergelijk meer bronnen. Kijk ook wie de site maakte.
4 | Je zoekt schoenen. Bovenaan staat een winkel met het woord gesponsord. Wat betekent dat? | De winkel betaalt voor die plek | De winkel heeft de beste schoenen § Dat weet je niet. De plek is gekocht. | De winkel is van de zoekmachine § Het is een ander bedrijf dat betaalt. | De winkel is het dichtst bij jou § Gesponsord zegt niets over afstand. | Gesponsord is een ander woord voor reclame.
5 | Je typt: ik wil graag weten wat egels in de winter doen. Je krijgt rommelige resultaten. Welke zoekwoorden zijn beter? | egel winterslaap | wat doen ze eigenlijk allemaal § Hier staat niet eens dat het over egels gaat. | dieren § Dan krijg je veel te veel resultaten. | graag weten winter § Zo mist het belangrijkste woord: egel. | Gebruik een paar woorden die precies over je onderwerp gaan.
5 | Een filmpje zegt dat je met cola je tanden wit krijgt. Er staan duizend duimpjes bij. Wat doe je? | Kijken wat een tandarts erover zegt | Het proberen, want duizend mensen vinden het leuk § Een duimpje betekent niet dat het klopt. | Het doorsturen naar de hele klas § Dan help je misschien onzin verspreiden. | Zelf ook een duimpje geven § Dan weet je nog niet of het waar is. | Kies een bron die er verstand van heeft. Cola is juist slecht voor je tanden.
6 | Een foto van een haai op een snelweg gaat rond na een storm. Het nieuws meldt niets. Wat is het waarschijnlijkst? | De foto is nep of bewerkt | Het nieuws durft het niet te vertellen § Zo'n bijzonder bericht zou juist overal staan. | Haaien komen na elke storm de weg op § Een haai kan niet op het land leven. | De foto is echt, want je ziet het zelf § Ook een foto kan bewerkt of gemaakt zijn. | Iets heel bijzonders dat nergens anders staat, controleer je extra goed.
6 | Voor je werkstuk over melk lees je alleen de site van een melkfabriek. Wat mis je? | Wat anderen over melk zeggen | De prijs van de melk in de winkel § Dat is een klein feit en geen ander standpunt. | De naam van alle koeien § Die heb je niet nodig. | Een plaatje van een glas melk § Een plaatje geeft je geen andere kant. | De fabriek wil melk verkopen. Zoek dus ook een bron zonder dat belang.
`,'bron');
vragen('zoeken',`
4 | Welke zin is een feit? | Een spin heeft acht poten | Spinnen zijn eng § Dat vindt niet iedereen. Het is een mening. | Iedereen moet van spinnen houden § Dit is een mening over anderen. | Spinnen zijn mooier dan vliegen § Mooi is een mening. | Een feit kun je nakijken.
4 | Je opent een site met heel veel tekst. Hoe begin je? | Eerst titels en kopjes lezen | Alleen het laatste woord lezen § Dan weet je niet waar het over gaat. | Alles overtypen § Dat kost veel tijd en je leert er weinig van. | De plaatjes tellen § Dat zegt niets over de tekst. | Zo zie je snel of je antwoord erin staat.
5 | Een site heeft geen naam van een maker en geen datum. Wat betekent dat? | Je kunt hem slecht controleren | De site is altijd nep § Dat kan, maar dat weet je niet zeker. | De site is net nieuw § Zonder datum kun je dat juist niet weten. | De site is van je school § Een school zet haar naam er juist bij. | Weet je niet wie iets schreef en wanneer? Zoek dan een tweede bron.
6 | Waarom is het eerste zoekresultaat niet altijd waar? | Een zoekmachine controleert niet of iets klopt | De zoekmachine zet alles op alfabet § De zoekmachine kijkt naar heel andere dingen. | Het eerste resultaat is altijd fout § Vaak is het juist bruikbaar. | De oudste pagina staat altijd bovenaan § Een pagina komt niet bovenaan door zijn leeftijd. | De volgorde komt door je woorden, door links en soms door reclame.
`,'bron');

situaties('veilig',`
4 | Je beste vriend vraagt je wachtwoord. Hij wil je helpen in een spel. Wat doe je? | Het niet geven en samen spelen | Het geven, want hij is je vriend § Ook een vriend hoeft het niet te weten. | Het op het bord schrijven § Dan ziet de hele klas het. | Het fluisteren in de pauze § Dan weet hij het ook. | Je wachtwoord is alleen voor jou en je ouders.
4 | Op een schoolcomputer staat het account van Yara nog open. Wat doe je? | Haar account uitloggen | Haar berichten lezen § Die zijn van Yara. | Een grap sturen uit haar naam § Dan denkt iedereen dat Yara het deed. § gedrag | Het open laten staan § Dan kan een ander erin. | Log haar uit en vertel het aan Yara.
5 | Er komt een venster: je hebt een virus, bel nu dit nummer! Wat doe je? | Het venster sluiten en hulp vragen | Meteen het nummer bellen § Dan krijg je de oplichter aan de telefoon. | Je naam en adres invullen § Dan geef je gegevens aan een onbekende. | Snel op de grote knop klikken § Zo kun je juist iets slechts downloaden. | Oplichters maken je bang, zodat je snel iets doet. Blijf rustig.
5 | Je hebt overal hetzelfde wachtwoord. Eén spelsite is gehackt. Wat is het gevaar? | Dieven proberen het ook bij je andere accounts | Alle sites op internet gaan dan uit § Een hack bij één site zet de rest niet uit. | Je tablet wordt er langzamer van § Een gelekt wachtwoord maakt je tablet niet traag. | Er is geen gevaar, want het was maar een spel § Je wachtwoord past ook op je andere accounts. | Kies voor elk account een ander wachtwoord. Verander het gelekte wachtwoord meteen.
6 | Je krijgt een code op je telefoon, maar je was niet aan het inloggen. Wat betekent dat waarschijnlijk? | Iemand anders probeert in te loggen | Je hebt een prijs gewonnen § Bij een prijs hoort geen inlogcode. | Je telefoon is bijna leeg § Dan zie je een melding over de batterij. | Je account is heel goed beveiligd en klaar § De ander kent waarschijnlijk al je wachtwoord. | Geef de code aan niemand. Verander je wachtwoord.
6 | Een gratis quiz vraagt je geboortedatum, je huisdier en je eerste school. Waarom is dat verdacht? | Zulke antwoorden helpen om accounts te openen | Een quiz mag nooit meer dan één vraag hebben § Dat is geen regel. | Je weet de antwoorden toch niet § Je weet ze juist wel. Dat maakt het riskant. | De maker wil alleen verjaardagskaarten sturen § Dat is heel onwaarschijnlijk. | Sommige sites vragen dit soort dingen als je je wachtwoord kwijt bent.
`,'veilig');
vragen('veilig',`
4 | Wat is het sterkste wachtwoord? | Lamp7soepKat!wolk | sanne2016 § Een naam en een jaar raad je snel. | 12345678 § Dat proberen dieven als eerste. | voetbal § Eén gewoon woord is snel geraden. | Een lang wachtwoord met losse woorden is moeilijk te raden.
4 | Je krijgt een vreemde link. Wat doe je? | Het vragen aan een volwassene | Erop klikken en kijken § Dan kan het al misgaan. | Hem doorsturen naar een vriend § Dan breng je ook hem in gevaar. | Kijken of er een lachebekje bij staat § Dat zet een oplichter er ook bij. | Klik niet als je twijfelt. Vraag het eerst.
5 | Wat is een persoonsgegeven? | Je telefoonnummer | De naam van een planeet § Die hoort niet bij één mens. | De uitslag van een wedstrijd § Daar herken je jou niet aan. | Het recept voor pannenkoeken § Dat zegt niets over jou. | Met een persoonsgegeven weet je om wie het gaat.
6 | Een nepbericht heeft je gegevens gestolen. Wat is de slimste eerste stap? | Je wachtwoord veranderen en het vertellen | Het bericht bewaren en verder niets doen § Dan houdt de dief toegang tot je account. | Een boos bericht terugsturen § Dan weet hij dat je nummer werkt. | Wachten of er iets gebeurt § Hoe langer je wacht, hoe meer hij kan doen. | Wees snel en schaam je niet. Iedereen kan erin trappen.
`,'veilig');

situaties('samen',`
4 | Je ziet dat Mila in de groepsapp steeds wordt uitgelachen. Wat helpt haar het meest? | Haar steunen en het de juf vertellen | Een lachende emoji sturen § Dan doe je mee. | Uit de groep gaan en niets zeggen § Dan staat Mila er alleen voor. | Een gemene grap over een ander sturen § Dan wordt er nog iemand gepest. | Laat Mila merken dat ze niet alleen is.
4 | Je stuurt: leuk hoor, die trui. Je vriendin wordt boos. Wat kan er gebeurd zijn? | Ze dacht dat je haar uitlachte | Haar telefoon werd boos op jou § Een telefoon heeft geen gevoel. § ai | Ze kan geen truien dragen § Daar gaat het bericht niet over. | Ze kreeg het bericht niet § Dan kon ze er ook niet boos om worden. | In een bericht hoor je geen stem. Zeg wat je bedoelt.
5 | Je bent boos op Daan en typt een gemeen bericht. Wat doe je voordat je op versturen drukt? | Even wachten en het nog eens lezen | Er nog drie uitroeptekens achter zetten § Dan klinkt het alleen maar bozer. | Het naar de hele klas sturen § Dan maak je de ruzie groter. | Je telefoon tegen de muur gooien § Dan heb je er nog een probleem bij. | Wat je verstuurt, haal je niet zomaar terug.
5 | Je speelt een spel dat elke dag een beloning geeft. Ook als je geen zin hebt, log je toch in. Waarom doet het spel dat? | Zodat je elke dag terugkomt | Omdat de makers je verjaardag vieren § Dan kreeg je maar één keer per jaar iets. | Zodat je minder gaat spelen § Een beloning zorgt juist dat je blijft komen. | Om te testen of je kunt tellen § Met tellen heeft het niets te maken. | De beloning moet je steeds terughalen. Jij beslist zelf wanneer je speelt.
6 | Je broer van 11 heeft op zijn profiel staan dat hij 18 is. Welk risico is er? | Hij krijgt berichten en reclame voor volwassenen | Hij wordt op school een klas hoger gezet § School kijkt niet naar zijn profiel. | Hij krijgt een tragere telefoon § Zijn leeftijd verandert de telefoon niet. | Er is geen risico, het is maar een getal § Apps kiezen met dat getal wat hij ziet. | Een app beschermt kinderen soms extra. Dat werkt niet met een verkeerde leeftijd.
6 | In een groepsapp stuurt iemand een foto van een leraar met een gemene tekst. Iedereen lacht. Wat is het beste? | Zeggen dat dit niet kan en het melden | Hem opslaan om later te lachen § Dan blijft de foto rondgaan. | Er een nog grappigere tekst bij maken § Dan kwets je de leraar ook. | Niets doen, want een leraar kan ertegen § Ook een leraar kan gekwetst zijn. | Een foto van iemand gebruiken om te kwetsen is nooit oké.
`,'gedrag');
vragen('samen',`
4 | Wat doe je voordat je een foto van een vriend online zet? | Vragen of het mag | De foto mooier maken § Mooi of niet: je vraagt het eerst. | Hem snel plaatsen § Dan kan je vriend niets meer zeggen. | Er een grappige tekst bij zetten § Dat kan je vriend juist vervelend vinden. | Jouw vriend beslist over zijn eigen foto.
4 | Wat is een goede reden om iemand te blokkeren? | Hij stuurt steeds nare berichten | Hij heeft een andere mening over voetbal § Daar kun je gewoon over praten. | Hij antwoordt niet meteen § Misschien is hij even bezig. | Hij heeft een nieuw spel § Dat is geen reden. | Door te blokkeren kan hij je niets meer sturen.
5 | Je haalt een foto weg van internet. Kan iemand hem nu nog hebben? | Ja, iemand kan hem opgeslagen hebben | Nee, wat weg is, is overal weg § Een ander kan al een kopie hebben. | Nee, internet onthoudt nooit iets § Er blijven juist vaak sporen over. | Ja, want elke foto komt vanzelf terug § Dat gaat niet vanzelf, maar kopieën blijven bestaan. | Denk dus na voordat je iets plaatst.
6 | Waarom is iemand online soms gemener dan in het echt? | Hij ziet niet hoe de ander zich voelt | Online tellen woorden niet echt § Woorden doen online net zo veel pijn. | Een toetsenbord maakt iedereen boos § Een toetsenbord verandert je gevoel niet. | Online mag je alles zeggen § Ook online gelden regels en wetten. | Je ziet geen gezicht. Bedenk dus: zou ik dit ook in het echt zeggen?
`,'gedrag');

situaties('wereld',`
4 | De kassa in de winkel is vervangen door een zelfscankassa. Opa vindt dat lastig. Wat is een goed idee? | Ook een gewone kassa open houden | Opa mag niet meer naar de winkel § Iedereen moet boodschappen kunnen doen. | Alle prijzen van het scherm halen § Dan wordt het voor iedereen lastiger. | Het scherm sneller laten gaan § Dan wordt het voor opa nog moeilijker. | Techniek is handig, maar niet voor iedereen op dezelfde manier.
4 | Je horloge telt hoe je slaapt. Het bedrijf bewaart dat. Wat is een goede vraag? | Wie kan mijn gegevens zien? | Welke kleur heeft mijn bed? § Dat heeft niets met het horloge te maken. | Hoe laat begint de school? § Dat weet het bedrijf niet. | Kan een horloge zelf slapen? § Een horloge slaapt niet. | Je slaap zegt iets over jou. Vraag dus wat ermee gebeurt.
5 | Je telefoon is drie jaar oud en doet het nog goed. Er komt een nieuw model. Wat is het best voor het milieu? | De oude nog een tijd blijven gebruiken | Meteen de nieuwe kopen § Voor een nieuwe zijn weer veel grondstoffen nodig. | De oude in de prullenbak gooien § Oude telefoons horen bij de inzameling. | Twee nieuwe kopen, dan heb je reserve § Dat kost dubbel zoveel grondstoffen. | Vooral het maken van een telefoon belast het milieu.
5 | Een bezorgrobot rijdt over de stoep. Iemand in een rolstoel kan er niet langs. Wat vergat de maker? | Te denken aan iedereen op de stoep | De robot een grappige naam te geven § Een naam maakt geen ruimte. | De robot meer pakjes mee te geven § Dan wordt hij misschien nog breder. | De robot 's nachts op te laden § Opladen lost het probleem op de stoep niet op. | Bij een uitvinding denk je ook aan mensen die er last van kunnen hebben.
6 | De stad wil overal camera's tegen diefstal. Sommige mensen zijn tegen. Welk argument past bij hen? | Je wordt dan de hele dag bekeken | Een camera kan een dief filmen § Dat is juist een argument voor de camera's. | Winkels hebben minder last van dieven § Dat is ook een argument voor. | De politie vindt daders sneller § Ook dit past bij de voorstanders. | Hier botsen twee dingen die mensen belangrijk vinden: veiligheid en privacy.
6 | Een tekenaar verliest opdrachten, omdat bedrijven plaatjes met AI maken. Wat laat dit zien? | Techniek kan werk veranderen | Tekenen is verboden geworden § Iedereen mag nog tekenen. | AI heeft nooit nadelen § Voor de tekenaar is er juist een nadeel. | Bedrijven hebben geen plaatjes meer nodig § Ze gebruiken nog plaatjes, maar maken ze anders. | Voor de een is een uitvinding handig. Voor de ander kan ze juist nadelig zijn.
`,'wereld');
vragen('wereld',`
4 | Waar breng je een kapotte telefoon naartoe? | Naar een inzamelpunt | In de papierbak § Een telefoon is geen papier. | In de vuilnisbak § Dan gaan goede stoffen verloren. | In de sloot § Dan komen er slechte stoffen in het water. | Veel winkels en milieustraten nemen oude apparaten aan.
4 | Welke techniek helpt iemand die slecht ziet? | Een app die tekst voorleest | Een spel met kleine letters § Kleine letters zijn juist lastig. | Een stil filmpje zonder uitleg § Dan mist diegene wat er gebeurt. | Een donkerder scherm § Dan zie je nog minder. | Techniek kan mensen helpen om mee te doen.
5 | Waarom zijn veel apps gratis? | Ze verdienen aan reclame of gegevens | Het maken van een app kost niets § Programmeurs moeten ook betaald worden. | Dat moet van de politie § Zo'n regel bestaat niet. | Niemand gebruikt gratis apps § Heel veel mensen gebruiken ze juist. | Je betaalt vaak met je aandacht of je gegevens.
6 | Wat gebruikt stroom als jij een filmpje op internet kijkt? | Je apparaat, het netwerk en de server | Alleen je eigen scherm § Het filmpje komt van een server, en die gebruikt ook stroom. | Alleen de lamp in je kamer § Die heeft met het filmpje niets te maken. | Niets, want internet is van lucht § Achter internet zitten echte machines en kabels. | Digitaal lijkt onzichtbaar, maar er draaien overal computers voor.
`,'wereld');

// ===== Andere vraagvormen dan meerkeuze: volgorde, aantikken en verbeteren (zie b0-themas.js) =====
volgordes('apparaten',`
2 | Je maakt een foto. Zet het op volgorde. | De camera openen > De camera richten > Op de knop tikken > De foto bekijken | Eerst open je de camera. Pas na de tik zie je de foto.
4 | Een automatische deur gaat open. Zet het op volgorde. | Iemand loopt naar de deur > De sensor merkt beweging > De computer geeft een opdracht > De motor schuift de deur open | Meten, beslissen en dan pas bewegen.
6 | Je typt een letter. Zet het op volgorde. | Je drukt op een toets > De toets stuurt een signaal > De processor verwerkt het signaal > De letter staat op het scherm | Invoer, verwerken, uitvoer.
8 | Een slimme thermostaat werkt. Zet het op volgorde. | De sensor meet 17 graden > De software vergelijkt met 20 graden > De software kiest: verwarmen > De actuator opent de klep | Eerst meten, dan vergelijken en beslissen, daarna pas doen.
`);
tikken('apparaten',`
2 | Tik drie dingen aan met een computer erin. | potlood ; *telefoon ; kussen ; *spelcomputer ; stoel ; *tablet | In deze drie zit een computer.
3 | Tik drie soorten uitvoer aan. | typen ; *geluid uit de luidspreker ; *beeld op het scherm ; *papier uit de printer ; klikken ; praten in de microfoon | Uitvoer komt uit de computer. Typen, klikken en praten gaan erin.
5 | Tik drie voorbeelden van hardware aan. | *accu ; *toetsenbord ; *processor ; besturingssysteem ; tekenprogramma ; browser | Hardware kun je vastpakken. Programma's zijn software.
7 | Tik de drie sensoren aan. | ledlamp ; *lichtmeter ; *bewegingsmelder ; luidspreker ; *thermometer ; motor | Sensoren meten iets. Een motor, luidspreker en lamp doen iets.
`);
volgordes('bestanden',`
2 | Je bewaart een tekening. Zet het op volgorde. | Je maakt de tekening > Je slaat hem op met een naam > Je sluit de app > Je vindt hem morgen terug | Met een naam vind je je werk terug.
4 | Je zet een foto van je camera op een website. Zet het op volgorde. | Je maakt de foto > Je zet hem op de computer > Je geeft hem op de computer een duidelijke naam > Je uploadt hem naar de site | Uploaden is de laatste stap.
6 | Zet de bestanden van klein naar groot. | een berichtje van één zin > een foto > een film van een uur | Tekst is het kleinst. Een film bestaat uit heel veel beelden en geluid.
7 | Zet de maten van klein naar groot. | bit > byte > kilobyte > megabyte > gigabyte | Acht bits zijn een byte. Daarna is elke stap duizend keer zo groot.
`);
tikken('bestanden',`
3 | Tik de drie goede namen voor een bestand aan. | aaa ; xx ; *rekenen les 4 ; *foto strand juli ; nieuw ; *spreekbeurt over uilen | Een goede naam vertelt wat erin zit.
5 | Tik drie extensies van een afbeelding aan. | mp4 ; *jpg ; docx ; *png ; *gif ; mp3 | jpg, png en gif zijn beelden. mp3 is geluid, mp4 is film en docx is tekst.
8 | Tik aan wat bij een goede back-up hoort. Tik er drie aan. | *testen of het werkt ; *regelmatig maken ; *een andere plek ; dezelfde map ; nooit controleren ; alleen op de laptop zelf | Een back-up staat ergens anders, is recent en is getest.
`);
volgordes('netwerk',`
4 | Je opent een website. Zet het op volgorde. | Je typt het adres > De browser vraagt de pagina op > De server stuurt de pagina > Je ziet de pagina op je scherm | De browser vraagt, de server antwoordt.
6 | Een bericht reist over internet. Zet het op volgorde. | Het bericht wordt in pakketjes geknipt > Routers sturen de pakketjes door > De pakketjes komen aan > De computer zet ze weer op volgorde | De nummers op de pakketjes zorgen dat alles goed terugkomt.
8 | Je typt een domeinnaam in. Zet het op volgorde. | De browser vraagt DNS om het nummer > DNS geeft het IP-adres > De browser vraagt de pagina aan de server > De server stuurt de pagina terug | Zonder nummer weet de browser niet waar de server is.
`);
tikken('netwerk',`
3 | Tik aan waar je internet voor nodig hebt. Tik er drie aan. | de wekker zetten ; een bewaarde foto bekijken ; *videobellen ; *een filmpje online kijken ; een som op de rekenmachine ; *een website openen | Websites, online filmpjes en videobellen komen via internet binnen.
5 | Tik drie draadloze verbindingen aan. | netwerkkabel ; *bluetooth ; *5G ; zeekabel ; *wifi ; stroomkabel | Wifi, bluetooth en 5G werken zonder draad.
`);
volgordes('data',`
3 | Je onderzoekt welk fruit de klas lekker vindt. Zet het op volgorde. | Je bedenkt een vraag > Je vraagt het aan iedereen > Je turft de antwoorden > Je tekent een staafdiagram | Eerst vragen en tellen, dan pas tekenen.
5 | Je doet onderzoek. Zet het op volgorde. | Onderzoeksvraag bedenken > Gegevens verzamelen > Gegevens in een tabel zetten > Grafiek maken > Conclusie trekken | De conclusie komt altijd als laatste.
7 | Zo vind je de mediaan van 5 getallen. Zet het op volgorde. | Schrijf alle getallen op > Zet ze van klein naar groot > Streep van beide kanten evenveel weg > Het getal dat overblijft is de mediaan | Zonder sorteren klopt de mediaan niet.
`);
tikken('data',`
2 | Tik aan wat je kunt tellen. Tik er drie aan. | vriendschap ; liefde ; geluk ; *knikkers ; *stoelen ; *boeken | Geluk, vriendschap en liefde kun je niet tellen.
4 | Tik de drie goede vragen voor een enquête aan. | *Hoe laat ga je naar bed? ; *Welk vak vind je het leukst? ; Waarom sport jij nooit? ; Vind jij slapen ook zo saai? ; *Hoeveel boeken las je deze maand? | Een goede vraag stuurt niet naar een antwoord.
6 | Tik aan wat een persoonsgegeven is. Tik er drie aan. | de tafel van acht ; *je geboortedatum ; *je telefoonnummer ; de hoogte van de Domtoren ; *je schoolfoto ; het weer van gisteren | Persoonsgegevens gaan over één herkenbare persoon.
`);
volgordes('ai',`
5 | Zo leert AI katten herkennen. Zet het op volgorde. | Mensen verzamelen veel foto's > Mensen zetten erbij: kat of geen kat > De computer zoekt patronen > De AI krijgt een nieuwe foto en raadt | Zonder goede voorbeelden kan de computer niets leren.
8 | Een model wordt gemaakt. Zet het op volgorde. | Data verzamelen > Data splitsen in oefen- en testdeel > Het model trainen > Het model testen met het testdeel > Het model gebruiken | Test altijd met voorbeelden die het model nog niet zag.
`);
tikken('ai',`
3 | Tik aan wat een chatbot niet mag weten. Tik er drie aan. | *je adres ; een woord dat je zoekt ; een rekensom ; je vraag over dino's ; *je telefoonnummer ; *je wachtwoord | Je adres, wachtwoord en telefoonnummer zijn privé.
4 | Tik drie dingen aan waar AI bij kan helpen. | *gezichten herkennen ; honger voelen ; een echte vriend zijn ; *een filmpje aanraden ; echt van je houden ; *een tekst vertalen | AI rekent met patronen, maar voelt niets.
7 | Tik aan wat bij verstandig gebruik van AI hoort. Tik er drie aan. | foto's van anderen uploaden ; *zelf blijven nadenken ; alles overnemen ; *antwoorden controleren ; geheimen delen ; *zeggen dat je AI gebruikte | Controleer, wees eerlijk en bescherm gegevens.
`);
volgordes('stappen',`
1 | Je wast je handen. Zet het op volgorde. | Handen nat maken > Zeep op je handen doen > Wrijven > Afspoelen > Afdrogen | Afdrogen doe je als laatste.
2 | Je maakt een sneeuwpop. Zet het op volgorde. | Sneeuw pakken > Grote bal rollen > Kleine bal erop > Neus erin | Eerst het hoofd. Dan pas de neus.
3 | Je plant een zaadje. Zet het op volgorde. | Een gaatje maken > Het zaadje erin leggen > Aarde erover doen > Water geven | Het zaadje moet eerst in de grond.
5 | Zo los je een fout in een plan op. Zet het op volgorde. | Je merkt dat het misgaat > Je loopt de stappen na > Je verbetert de foute stap > Je test het opnieuw | Na het verbeteren test je altijd nog een keer.
7 | Zo pak je een groot probleem aan. Zet het op volgorde. | Het probleem begrijpen > Het splitsen in stukken > Per stuk een algoritme bedenken > Alles samenvoegen en testen | Eerst begrijpen, dan verdelen, dan bouwen.
`);
tikken('stappen',`
2 | Welke drie opdrachten snapt een robot? | *loop 2 stappen ; *stop ; *draai naar links ; doe leuk ; wees lief ; doe maar iets | Een robot heeft een duidelijke opdracht nodig.
4 | Tik drie voorbeelden van een algoritme aan. | *een recept ; een geur ; *een bouwplan met stappen ; een foto ; een kleur ; *een routebeschrijving | Een algoritme vertelt stap voor stap wat je moet doen.
`);
volgordes('code',`
4 | Zo maak je een spel. Zet het op volgorde. | Bedenken wat er gebeurt > De code schrijven > Het spel testen > De fouten verbeteren | Testen kan pas als er code is.
6 | De variabele x is 2. Eerst komt er 6 bij x. Dan gaat x keer 2. Dan gaat er 10 af. Welke waarden krijgt x achter elkaar? | 2 > 8 > 16 > 6 | 2 plus 6 is 8. 8 keer 2 is 16. 16 min 10 is 6.
`);
tikken('code',`
3 | Tik aan waar je een herhaling voor gebruikt. Tik er drie aan. | *10 keer springen ; *5 keer klappen ; *20 stappen lopen ; één keer stoppen ; één keer beginnen | Een herhaling is handig als je iets vaker doet.
5 | Je maakt een spel. Waarvoor gebruik je een variabele? Tik er drie aan. | de naam van het spel ; *het aantal levens ; *de score ; *de tijd die over is ; de kleur van je stoel | Een variabele bewaart een waarde die in het spel verandert.
7 | Tik aan wat alleen waar of onwaar kan zijn. Tik er drie aan. | *het spel is afgelopen ; *5 is groter dan 3 ; de naam van de speler ; *de knop is ingedrukt ; de lengte van een lijst ; het aantal punten | Zo'n waarde heet een booleaanse waarde.
`);
volgordes('maken',`
2 | Je maakt een kaart op de tablet. Zet het op volgorde. | Bedenken voor wie > De kaart maken > De kaart nakijken > De kaart sturen | Nakijken doe je voor je hem stuurt.
4 | Zo ontwerp je iets. Zet het op volgorde. | Een idee bedenken > Een schets maken > Een proefversie bouwen > Laten testen > Verbeteren | Na het testen maak je het beter.
7 | Zet de stappen van een ontwerp op volgorde. | Doelgroep onderzoeken > Eisen opschrijven > Prototype maken > Prototype testen > Ontwerp aanpassen | Je eisen komen uit wat de doelgroep nodig heeft.
`);
tikken('maken',`
3 | Tik drie goede tips voor je klasgenoot aan. | Ik kan het beter ; Het is stom ; *Maak de letters groter ; *Je foto's passen goed ; *Praat iets langzamer ; Bah | Een goede tip helpt de maker verder.
5 | Tik aan wat jij zonder vragen mag gebruiken. Tik er drie aan. | een foto uit de krant ; een hit van de radio ; *je eigen foto ; *een geluid dat je zelf opnam ; *je eigen tekening | Van wat je zelf maakt, ben jij de maker.
6 | Tik aan wat een site voor iedereen beter leesbaar maakt. Tik er drie aan. | *korte zinnen ; heel smalle letters ; *veel contrast ; *grote letters ; lichtgrijs op wit ; knipperende tekst | Duidelijke tekst en contrast helpen elke lezer.
`);
volgordes('zoeken',`
3 | Je zoekt iets op. Zet het op volgorde. | Je bedenkt je vraag > Je kiest zoekwoorden > Je kiest een goede site > Je schrijft het antwoord op | Eerst weet je wat je wilt weten. Dan pas zoek je.
6 | Je controleert een nieuwtje. Zet het op volgorde. | Je stopt voordat je deelt > Je bekijkt de maker en andere bronnen > Je beslist of het klopt > Je deelt het wel of niet | Eerst stoppen, dan pas oordelen.
`);
tikken('zoeken',`
2 | Je zoekt iets over egels in de winter. Tik drie goede zoekwoorden aan. | schoen ; *slapen ; voetbal ; taart ; *winter ; *egel | Kies woorden die bij je vraag passen.
4 | Tik de drie feiten aan. | Zwemmen is leuk ; *Een week heeft zeven dagen ; *De Rijn is een rivier ; *Een spin heeft acht poten ; Maandag is een nare dag | Een feit kun je controleren. Een mening is wat iemand vindt.
7 | Tik aan wat een bron betrouwbaarder maakt. Tik er drie aan. | *een deskundige maker ; veel uitroeptekens ; heel veel likes ; *een duidelijke datum ; *verwijzingen naar onderzoek ; een spannende kop | Kijk naar maker, datum en bewijs.
`);
volgordes('veilig',`
4 | Je krijgt een raar bericht. Zet het op volgorde. | Je stopt en klikt niet > Je laat het bericht aan een volwassene zien > Samen verwijder je het bericht | Eerst stoppen. Verwijder pas als een volwassene het heeft gezien.
7 | Je account is gehackt. Zet het op volgorde. | Je merkt vreemde berichten op > Je verandert je wachtwoord en zet tweestapsverificatie aan > Je waarschuwt je contacten | Eerst sluit je de aanvaller buiten, daarna waarschuw je anderen.
`);
tikken('veilig',`
2 | Wat vertel je niet aan een vreemde? Tik er drie aan. | *mijn code ; *mijn adres ; mijn lievelingskleur ; *mijn telefoonnummer ; dat het regent ; dat ik van soep houd | Dit is privé. Dat houd je voor jezelf.
5 | Tik de drie waarschuwingstekens van een nepbericht aan. | *Doe het binnen 10 minuten ; *Geef je wachtwoord ; Tot morgen op school ; *Klik op deze vreemde link ; Groetjes van juf over de gymles | Haast, een vreemde link en vragen om je wachtwoord zijn verdacht.
8 | Tik aan wat je accounts veiliger maakt. Tik er drie aan. | overal hetzelfde wachtwoord ; *tweestapsverificatie ; je code delen ; *een wachtwoordmanager ; oude software ; *snel updaten | Meer lagen maken het een aanvaller moeilijker.
`);
volgordes('samen',`
3 | Iemand doet online gemeen tegen je. Zet het op volgorde. | Je krijgt een gemeen bericht > Je bewaart het bericht > Je blokkeert de ander > Je krijgt geen berichten meer | Bewaar het bericht voordat je blokkeert. Vertel het altijd aan een volwassene.
6 | Je hebt een groepsfoto gemaakt. Zet het op volgorde. | Je vraagt of iedereen het goed vindt > Je haalt weg wie nee zegt > Je deelt de foto | Vragen doe je voor het delen, niet erna.
`);
tikken('samen',`
2 | Tik de drie aardige berichten aan. | Ga weg ; Jij bent dom ; *Beterschap! ; *Kom je spelen? ; *Mooie tekening! | Aardige woorden maken iemand blij.
4 | Tik aan wat je doet als iemand online gepest wordt. Tik er drie aan. | *zeggen dat het moet stoppen ; *een aardig bericht sturen ; meelachen ; het filmpje delen ; *het aan de juf vertellen | Niets doen helpt de pester. Jij kunt het verschil maken.
7 | Tik aan wat bij digitale balans hoort. Tik er drie aan. | de telefoon mee in bed ; *bewust kiezen wat je kijkt ; *vaste tijden zonder scherm ; elke melding meteen lezen ; *meldingen uitzetten | Jij kiest wanneer je kijkt, niet je telefoon.
`);
volgordes('wereld',`
4 | Zet van oud naar nieuw. | brief met een postduif > vaste telefoon met draad > mobiele telefoon met knoppen > smartphone met een touchscreen | Berichten gaan steeds sneller.
7 | Het leven van een smartphone. Zet het op volgorde. | Grondstoffen uit de mijn halen > Het toestel maken in een fabriek > Het toestel jaren gebruiken > Inleveren voor recycling | De meeste schade ontstaat in de eerste twee stappen.
`);
tikken('wereld',`
3 | Tik aan wat bij het inleverpunt voor apparaten hoort. Tik er drie aan. | glazen pot ; *oude telefoon ; *kapotte tablet ; krant ; *kapotte lader ; bananenschil | Alles met een stekker, accu of batterij lever je in.
6 | Tik aan hoe een gratis app geld kan verdienen. Tik er drie aan. | de zon laten schijnen ; *gegevens gebruiken ; *reclame laten zien ; stroom maken ; *extra dingen in de app verkopen | Gratis betekent niet dat er niets verdiend wordt.
`);
// Verbeteropdrachten (De Saboteur): één zin klopt niet; de leerling tikt die aan en schrijft het goede woord op.
saboteurs('apparaten',`
5 | Eén zin klopt niet. | *Een beeldscherm is [invoer]{uitvoer/output/geen invoer/een uitvoerapparaat}. ; Een toetsenbord is invoer. ; Een microfoon is invoer. | uitvoer / output / geen invoer / uitvoerapparaat / een uitvoerapparaat | Een scherm geeft beeld terug. Dat is uitvoer.
7 | Eén zin klopt niet. | Een sensor meet iets. ; *Een [sensor]{actuator/motor} voert een beweging uit. ; De processor voert opdrachten uit. | actuator / een actuator / motor / een motor | Bewegen doet een actuator. Een sensor meet alleen.
`);
saboteurs('bestanden',`
4 | Eén zin klopt niet. | Je bewaart bestanden in een map. ; Een update verbetert een app. ; *Iets van internet naar je tablet halen heet [uploaden]{downloaden/een download}. | downloaden / download / binnenhalen | Uploaden gaat naar internet toe. Downloaden komt naar jou toe.
6 | Eén zin klopt niet. | *1 gigabyte is [100]{1000/duizend/1.000} megabyte. ; Een lied kan eindigen op mp3. ; Een foto kan eindigen op jpg. | 1000 / duizend / 1.000 / 1024 / 1.024 | 1 gigabyte is 1000 megabyte.
`);
saboteurs('netwerk',`
5 | Eén zin klopt niet. | Een website staat op een server. ; Wifi werkt zonder draad. ; *Met een [router]{browser/webbrowser/internetbrowser} bekijk je websites. | browser / een browser / webbrowser / een webbrowser / internetbrowser / een internetbrowser | Websites bekijk je met een browser. De router stuurt gegevens door.
8 | Eén zin klopt niet. | DNS zoekt een IP-adres bij een naam. ; *1 byte is [10]{8/acht} bits. ; Een protocol is een afspraak tussen apparaten. | 8 / acht | 1 byte is 8 bits.
`);
saboteurs('data',`
4 | Eén zin klopt niet. | *Een kolom gaat [van links naar rechts]{van boven naar beneden/van onder naar boven/naar beneden/van boven naar onder/van beneden naar boven/omlaag}. ; Een rij gaat van links naar rechts. ; Een tabel heeft vakjes. | van boven naar beneden / boven naar beneden / naar beneden / van onder naar boven / van boven naar onder / boven naar onder / van beneden naar boven / omlaag / recht omlaag / recht naar beneden / verticaal | Een kolom gaat van boven naar beneden.
7 | Eén zin klopt niet. | Een uitschieter ligt ver van de rest. ; *De middelste waarde heet [het gemiddelde]{de mediaan/mediaan}. ; Een steekproef is een deel van een groep. | mediaan / de mediaan | De middelste waarde is de mediaan.
`);
saboteurs('ai',`
6 | Eén zin klopt niet. | AI leert van voorbeelden. ; Een chatbot kan fouten maken. ; *Een nepvideo die echt lijkt, heet een [prompt]{deepfake/deepfakevideo}. | deepfake / een deepfake / deepfakes / deepfakevideo / een deepfakevideo | Een nepvideo die echt lijkt, heet een deepfake. Een prompt is de vraag aan AI.
8 | Eén zin klopt niet. | *Een verzonnen feit van een chatbot heet [bias]{hallucinatie/een hallucinatie}. ; Scheve trainingsdata geven scheve uitkomsten. ; Een taalmodel voorspelt woorden. | hallucinatie / een hallucinatie | Bias is een scheve uitkomst. Een verzinsel heet een hallucinatie.
`);
saboteurs('stappen',`
5 | Een robot staat stil. Eén regel klopt niet. | Loop 3 stappen vooruit: hij staat nu 3 verder. ; Loop 2 stappen achteruit: hij staat nu 1 verder. ; *Loop 4 stappen vooruit: hij staat nu [6]{5/vijf} verder. | 5 / vijf / 5 stappen / vijf stappen / 5 stappen verder | 1 + 4 = 5.
7 | Eén zin klopt niet. | Een groot probleem splitsen heet decompositie. ; Pseudocode is gewone taal. ; *Onnodige details weglaten heet [debuggen]{abstractie/abstraheren}. | abstractie / abstraheren | Debuggen is fouten zoeken. Details weglaten heet abstractie.
`);
saboteurs('code',`
5 | Punten begint op 0. Eén regel klopt niet. | Tel er 2 bij: punten is 2. ; Tel er 3 bij: punten is 5. ; *Tel er 1 bij: punten is [8]{6/zes}. | 6 / zes / 6 punten / zes punten | 5 + 1 = 6.
7 | Eén zin klopt niet. | Een functie is code met een naam. ; *Code die niet volgens de taalregels is geschreven, geeft een [logische fout]{syntaxfout/syntaxisfout}. ; Een lijst bevat meerdere waarden. | syntaxfout / een syntaxfout / syntaxisfout / een syntaxisfout | Bij een logische fout draait de code wel, maar is de uitkomst verkeerd.
`);
saboteurs('maken',`
6 | Eén zin klopt niet. | *De mensen voor wie je iets maakt, heten [de bron]{de doelgroep/doelgroep/het publiek/je publiek}. ; Een prototype is een proefversie. ; Contrast maakt tekst leesbaar. | doelgroep / de doelgroep / publiek / het publiek / je publiek | De doelgroep zijn de mensen voor wie je iets maakt.
`);
saboteurs('zoeken',`
6 | Eén zin klopt niet. | Een advertentie is betaald. ; *Een kop die alleen kliks wil lokken, heet [een feitencheck]{clickbait/click bait/klikaas}. ; Een auteur schreef de tekst. | clickbait / click bait / klikaas | Zo'n kop heet clickbait. Een feitencheck onderzoekt juist of iets klopt.
`);
saboteurs('veilig',`
6 | Eén zin klopt niet. | Een sterk wachtwoord is lang. ; Updates dichten gaten. ; *Een nepbericht dat je gegevens wil stelen, heet [een cookie]{phishing/een phishingbericht/een phishingmail}. | phishing / phishingbericht / een phishingbericht / phishingmail / een phishingmail | Zo'n nepbericht heet phishing. Een cookie is een bestandje van een website.
8 | Eén zin klopt niet. | *Malware die je bestanden gijzelt, heet [phishing]{ransomware/gijzelsoftware}. ; Een virus is een soort malware. ; Versleutelde tekst is onleesbaar zonder sleutel. | ransomware / gijzelsoftware | Phishing is een nepbericht. Ransomware gijzelt je bestanden.
`);
saboteurs('samen',`
5 | Eén zin klopt niet. | Vraag toestemming voor een foto. ; Bewaar bewijs als je gepest wordt. ; *Een foto die je wist, is [altijd overal]{niet altijd overal/soms overal/misschien overal/niet overal/nooit overal/niet altijd/soms/misschien} verdwenen. | niet altijd overal / niet altijd / soms / soms overal / misschien / misschien overal / niet overal / nooit overal / nooit zeker / niet zeker / niet verdwenen / nog niet verdwenen | Een ander kan de foto al hebben opgeslagen.
`);
saboteurs('wereld',`
7 | Eén zin klopt niet. | Veel gratis apps verdienen aan reclame. ; *Als je alleen meningen ziet die op de jouwe lijken, zit je in een [datacenter]{filterbubbel/echokamer}. ; Een algoritme kiest wat je ziet. | filterbubbel / een filterbubbel / echokamer / een echokamer | Dan zit je in een filterbubbel. Een echokamer lijkt daarop: daar praten vooral mensen die hetzelfde vinden. Een datacenter is een gebouw met servers.
`);
// Groep 3 (niveau 1): in elk thema ook een vorm zonder vier keuzes
tikken('apparaten',`
1 | Tik drie dingen met een scherm aan. | lepel ; *telefoon ; *laptop ; schoen ; bal ; *tablet | Op een scherm zie je beeld.
`);
volgordes('bestanden',`
1 | Je bewaart een tekening. Zet het op volgorde. | Tekenen > Opslaan > Morgen verder tekenen | Eerst teken je. Dan sla je op.
`);
tikken('data',`
1 | Tik de drie dieren aan. | *hond ; *vis ; stoel ; fiets ; *kat ; tafel | Hond, kat en vis zijn dieren.
`);
volgordes('maken',`
1 | Je maakt een filmpje. Zet het op volgorde. | Iets bedenken > Filmen > Laten zien | Eerst bedenken, dan maken.
`);
tikken('zoeken',`
1 | Je zoekt iets over een kat. Tik drie goede woorden aan. | *dier ; auto ; brood ; regen ; *kat ; *poes | Kies woorden die bij een kat passen.
`);
tikken('veilig',`
1 | Wat houd je voor jezelf? Tik er drie aan. | een boom ; de maan ; *waar ik woon ; de zon ; *mijn telefoonnummer ; *mijn wachtwoord | Dit vertel je niet aan een vreemde.
`);
tikken('samen',`
1 | Tik de drie lieve woorden aan. | *dank je ; ga weg ; stom ; bah ; *goed zo ; *sorry | Lieve woorden maken een ander blij.
`);
// Klas 3 (niveau 9): ook vormen zonder vier keuzes (keuring 16)
volgordes('code',`
9 | De variabele x is 7. Herhaal drie keer: is x even, deel x dan door 2, tel er anders 5 bij. Welke waarden krijgt x achter elkaar? | 7 > 12 > 6 > 3 | 7 is oneven, dus er komt 5 bij: 12. Daarna is x twee keer even: 6 en 3.
`);
tikken('veilig',`
9 | Tik aan wat past bij dataminimalisatie. Tik er drie aan. | gegevens doorverkopen ; extra vragen voor de zekerheid ; *oude gegevens wissen ; *alleen vragen wat nodig is ; *minder velden in een formulier ; alles bewaren voor later | Je verzamelt en bewaart niet meer dan nodig is.
`);
saboteurs('netwerk',`
9 | Eén zin klopt niet. | *De vertraging tussen versturen en aankomen heet [bandbreedte]{latentie/de latentie/latency}. ; Een protocol is een vaste afspraak tussen apparaten. ; DNS zoekt een IP-adres bij een domeinnaam. | latentie / de latentie / latency | Bandbreedte is hoeveel gegevens er per seconde door kunnen. De vertraging heet latentie.
`);
saboteurs('ai',`
9 | Eén zin klopt niet. | Een model leert van trainingsdata. ; *Een model dat de voorbeelden uit het hoofd kent en faalt bij nieuwe, heeft last van [hallucinatie]. ; Test een model met data die het nog niet zag. | overfitting / de overfitting / overfitten | Dit heet overfitting. Een hallucinatie is een verzonnen feit van een AI.
`);
volgordes('stappen',`
9 | Je zoekt 9 met binair zoeken in deze rij: 1, 3, 5, 7, 9, 11, 13. Zet de getallen die je bekijkt op volgorde. | 7 > 11 > 9 | Je bekijkt steeds het middelste getal van het stuk dat overblijft.
`);
tikken('maken',`
9 | Tik aan wat past bij inclusief ontwerpen. Tik er drie aan. | tekst die alleen in een plaatje staat ; informatie alleen met kleur aangeven ; *bediening met het toetsenbord ; heel kleine letters ; *grote knoppen ; *ondertiteling bij video | Zo kan iedereen de site gebruiken. Tekst in een plaatje, alleen kleur en kleine letters sluiten mensen juist uit.
`);


// ===== Extra aantikvragen voor niveau 1 tot en met 3 (groep 3 tot en met 5), 25-12 =====
// Met alleen b7-vormen.js had de niveautoets hier te weinig vragen in een andere vorm (tools/toetsafwisseltest.js).
// Zelfde opmaak: niveau | vraag | woorden (* = goed, altijd drie) | uitleg

tikken('apparaten',`
1 | Tik drie dingen aan die stroom nodig hebben. | *de tv; het boek; *de tablet; de bal; *de lamp; de schep | Zonder stroom doen ze het niet.
1 | Waar komt geluid uit? Tik er drie aan. | het kussen; *de radio; *de telefoon; de sok; *de tv; de stoel | Uit deze drie kan geluid komen.
1 | Wat kun je doen op een tablet? Tik er drie aan. | *een filmpje kijken; je haar wassen; *een spel spelen; brood bakken; *een foto maken; een trui breien | Een tablet kan veel. Maar geen brood bakken.
1 | Tik drie dingen met knoppen aan. | *rekenmachine; kussen; *toetsenbord; lepel; *afstandsbediening; peer | Op een knop kun je drukken.
2 | Hoe ben je zuinig op een tablet? Tik er drie aan. | *schone handen; ermee gooien; *een hoes erom; mee in bad nemen; *zacht neerleggen; erop gaan staan | Pas op met water. En laat hem niet vallen.
3 | Tik drie apparaten aan die bij een computer horen. | *de printer; de gum; *de muis; de liniaal; *het toetsenbord; het schrift | Met een muis en een toetsenbord geef je opdrachten. De printer zet je werk op papier.
`);

tikken('bestanden',`
1 | Wat kun je bewaren op een tablet? Tik er drie aan. | *een foto; een appel; *een filmpje; een schoen; *een liedje; een knuffel | Op een tablet bewaar je geen echte spullen.
1 | Je maakt een foto van je poes. Tik drie goede namen aan. | *poes; auto; *mijn poes; aaa; *foto van poes; sok | De naam zegt wat je ziet.
1 | Wat kun je met een foto doen? Tik er drie aan. | *bekijken; opeten; *wissen; aantrekken; *sturen; opdrinken | Zo werkt een foto op de tablet.
2 | Jouw map heet Dieren. Welke drie foto's horen erin? | *foto van een koe; foto van een taart; *foto van een leeuw; foto van een auto; *foto van een konijn; foto van een huis | In deze map bewaar je foto's van dieren.
3 | Hoe raak je een bestand niet kwijt? Tik er drie aan. | *in een map bewaren; het bestand wissen; *een goede naam geven; het bestand aaa noemen; *een kopie maken; stoppen zonder opslaan | Met een goede naam en een vaste map vind je het terug. Een kopie helpt als het misgaat.
`);

tikken('netwerk',`
3 | De website opent niet. Wat kun je proberen? Tik er drie aan. | *kijken of de wifi aanstaat; harder typen; *de tablet opnieuw starten; de tablet schudden; *hulp vragen; het scherm poetsen | Kijk eerst naar de wifi. Vaak helpt opnieuw starten ook.
`);

tikken('data',`
1 | Tik drie soorten fruit aan. | *appel; stoel; *peer; jas; *banaan; bal | Deze drie horen bij elkaar.
1 | Je telt wat kan rijden. Tik er drie aan. | *auto; boom; *bus; huis; *fiets; bank | Auto, bus en fiets hebben wielen.
1 | Tik drie dingen aan die rood zijn. | *tomaat; gras; *aardbei; wolk; *brandweerauto; banaan | Je legt bij elkaar wat rood is.
1 | Wat is kleiner dan je hand? Tik er drie aan. | *mier; huis; *knoop; auto; *erwt; boom | Een mier, een knoop en een erwt zijn klein.
1 | Tik drie dingen aan die je kunt eten. | *kaas; stoel; *brood; schoen; *soep; lamp | Kaas, brood en soep horen bij eten.
1 | Tik drie dingen aan die rond zijn. | *bal; boek; *munt; deur; *wiel; ladder | Bal, munt en wiel zijn rond.
2 | Je houdt een week het weer bij. Tik drie soorten weer aan. | *zon; brood; *regen; fiets; *sneeuw; lepel | Zon, regen en sneeuw zijn soorten weer.
3 | Je maakt een grafiek over huisdieren. Wat hoort erin? Tik er drie aan. | *een titel; een mop; *de namen van de dieren; je adres; *de aantallen; je lievelingskleur | Zo ziet iedereen waar de grafiek over gaat.
`);

tikken('ai',`
3 | Wat klopt er over AI? Tik er drie aan. | *AI maakt soms fouten; AI weet alles; *AI leert van voorbeelden; AI voelt verdriet; *AI is geen mens; AI heeft altijd gelijk | AI leert van voorbeelden en voelt niets. Controleer het antwoord dus zelf.
`);

tikken('stappen',`
1 | Je poetst je tanden. Welke drie stappen horen erbij? | *pasta op de borstel; je jas aandoen; *poetsen; een bal gooien; *spugen; de hond uitlaten | Deze drie stappen horen bij tanden poetsen.
1 | Je maakt een boterham met kaas. Welke drie stappen horen erbij? | *brood pakken; je schoen aandoen; *boter smeren; het licht uitdoen; *kaas erop doen; een bal gooien | Zo maak je stap voor stap een boterham.
1 | Je gaat zwemmen. Welke drie stappen horen erbij? | *zwemkleding aandoen; een taart bakken; *in het water gaan; je bed opmaken; *afdrogen; een brief schrijven | Deze drie stappen horen bij zwemmen.
1 | Je tekent een huis. Welke drie stappen horen erbij? | *papier pakken; je jas aandoen; *een dak tekenen; soep koken; *een deur tekenen; de fiets pakken | Zo teken je stap voor stap een huis.
1 | Welke opdrachten snapt een robot? Tik er drie aan. | *ga vooruit; doe eens leuk; *draai naar links; doe maar wat; *stop; misschien straks | Een robot wil precies weten wat hij moet doen.
1 | Je kookt een ei. Welke drie stappen horen erbij? | *water in de pan doen; je haar wassen; *het ei in de pan leggen; de muur verven; *het ei pellen; een boek lezen | Zo kook je stap voor stap een ei.
1 | Waar kan een robot heen? Tik er drie aan. | *naar links; blij; *naar rechts; zoet; *vooruit; rood | Een robot moet weten waar hij heen moet.
2 | Je plant een zaadje. Welke drie stappen horen erbij? | *zaadje in de aarde doen; een deur verven; *water geven; je haar kammen; *in het licht zetten; een spel spelen | Een plantje heeft aarde, water en licht nodig.
2 | De robot botst tegen een muur. Welke drie opdrachten helpen? | *stop; loop door; *draai om; loop harder; *ga terug; ga vooruit | De robot moet weg van de muur.
3 | Jouw stappenplan werkt niet. Wat helpt? Tik er drie aan. | *elke stap nalopen; harder praten; *de foute stap verbeteren; alle stappen overslaan; *het plan opnieuw testen; het plan weggooien | Zoek de fout, maak hem beter en probeer het opnieuw.
`);

tikken('code',`
3 | Tik drie als-dan-regels aan. | *als het regent, dan pak ik een paraplu; loop drie stappen; *als de score 10 is, dan win je; druk op start; *als je klikt, dan klinkt er een bel; speel een liedje | Bij als-dan gebeurt iets alleen als het eerste deel klopt.
`);

tikken('maken',`
1 | Je tekent op een tablet. Wat heb je nodig? Tik er drie aan. | *een gum; een bed; *kleuren; soep; *een kwast; een jas | Daarmee kun je tekenen in een app.
1 | Je maakt een filmpje. Wat helpt? Tik er drie aan. | *genoeg licht; een hand voor de lens; *stil houden; hard schudden; *duidelijk praten; het licht uit | Zo kun je alles goed zien en horen.
1 | Je maakt een kaart voor oma. Wat past erop? Tik er drie aan. | *een hart; gemene woorden; *een bloem; een vuile sok; *lieve woorden; een natte steen | Bedenk wat oma mooi vindt.
1 | Je tekent het strand op je tablet. Wat past erbij? Tik er drie aan. | *zee; bed; *zand; kast; *schelp; bus | Zee, zand en schelpen horen bij het strand.
2 | Je maakt een boekje op de computer. Wat zet je erin? Tik er drie aan. | *een titel; een stoel; *plaatjes; een bord; *zinnen; een bal | In een boekje kun je lezen en kijken.
2 | Hoe maak je jouw werk nog beter? Tik er drie aan. | *fouten eruit halen; alles weggooien; *iemand laten kijken; niet meer kijken; *nog eens lezen; snel stoppen | Kijk je werk na. Vraag ook een ander om te kijken.
`);

tikken('zoeken',`
1 | Je zoekt iets over een vis. Tik drie goede woorden aan. | *vis; hoed; *water; trein; *zwemmen; kaas | Kies woorden die bij een vis passen.
1 | Je zoekt iets over sneeuw. Tik drie goede woorden aan. | *sneeuw; stoel; *winter; banaan; *koud; boek | Kies woorden die bij sneeuw passen.
1 | Je zoekt iets over brood. Tik drie goede woorden aan. | *brood; maan; *bakker; hamer; *meel; fiets | Kies woorden die bij brood passen.
1 | Je wilt iets weten. Wat helpt? Tik er drie aan. | *een boek; een sok; *de juf; een lepel; *een site voor kinderen; een steen | Hier vind je een antwoord op je vraag.
2 | Je zoekt iets over de maan. Tik drie goede zoekwoorden aan. | *maan; soep; *ruimte; trui; *nacht; schaar | Kies woorden die bij de maan passen.
3 | Is een site goed? Tik aan waar je op let. Tik er drie aan. | *wie hem maakte; de kleur van de knoppen; *hoe oud de tekst is; hoe grappig de foto's zijn; *of een andere site hetzelfde zegt; hoe snel je hem vond | Een mooie site kan nog steeds fout zijn. Kijk dus naar de maker en vergelijk.
`);

tikken('veilig',`
1 | Je ziet iets engs op de tablet. Wat doe je? Tik er drie aan. | *ik stop; ik kijk door; *ik leg hem weg; ik klik op alles; *ik vertel het thuis; ik stuur het door | Stop en vertel het aan een volwassene.
1 | Wie mag jou helpen op de tablet? Tik er drie aan. | *mijn vader of moeder; een vreemde in een spel; *de juf of meester; iemand die ik niet ken; *mijn opa of oma; een vreemde in een app | Vraag hulp aan iemand die je goed kent.
1 | Wanneer vraag je het eerst thuis? Tik er drie aan. | *een spel kost geld; je zit op de bank; *je wilt een nieuwe app; je moet lachen; *een vreemde vraagt je naam; je bent blij | Weet je het niet zeker? Vraag het dan altijd.
2 | Wat past bij een goed wachtwoord? Tik er drie aan. | *lang; heel kort; *geheim; je eigen naam; *moeilijk te raden; bekend bij de hele klas | Een lang en geheim wachtwoord raadt niemand snel.
3 | Een vreemde stuurt je een link. Wat doe je? Tik er drie aan. | *niet klikken; je adres sturen; *het aan een volwassene laten zien; de link doorsturen; *de afzender blokkeren; vragen wie het is | Je weet niet wat er achter de link zit. Klik niet en vraag hulp.
`);

tikken('samen',`
1 | Wat kun je doen zonder scherm? Tik er drie aan. | *buiten spelen; een app openen; *een boek lezen; een filmpje kijken; *een hut bouwen; een foto sturen | Spelen kan ook heel goed zonder scherm.
1 | Je wilt een foto van je vriend maken. Wat is aardig? Tik er drie aan. | *eerst vragen; stiekem doen; *stoppen bij nee; hem uitlachen; *de foto laten zien; de foto zomaar delen | Vraag het eerst. Nee is nee.
1 | Een kind is verdrietig door een bericht. Wat doe je? Tik er drie aan. | *troosten; lachen; *vragen wat er is; ook iets gemeens sturen; *het de juf vertellen; het bericht doorsturen | Zo help je een ander.
2 | Je verliest een spel op de tablet. Wat zeg je tegen de ander? Tik er drie aan. | *Goed gespeeld!; Jij bent stom!; *Nog een keer?; Jij speelt vals!; *Dat was leuk!; Ga weg! | Aardige woorden houden het spel leuk.
3 | Hoe zorg je goed voor jezelf bij een scherm? Tik er drie aan. | *op tijd pauze nemen; de hele dag stilzitten; *rechtop zitten; tot diep in de nacht spelen; *stoppen voor het slapen; met je neus op het scherm | Je ogen en je lijf hebben rust en beweging nodig.
`);

// ===== Rekenende opgaven: elke keer een nieuwe robotroute, een nieuw programma, een nieuwe tabel of grafiek =====
// Leerdoel-id's: <thema>.<niveau> met achtervoegsel r (robot), k (kies het programma), p (programma nalopen), g (gegevens), q (tabel bevragen),
// m (bestandsgrootte) of n (nullen en enen). b en w zijn van de begrippen (b0-themas.js).
// Elke foute keuze komt uit een echte denkfout en krijgt daar een eigen uitleg bij.
// kern: twee opgaven uit hetzelfde leerdoel met hetzelfde antwoord (of dezelfde robotroute) komen niet samen in een ronde of toets
const gen_ = (id,n,naam,uitleg,def) => { const t=TH[id.split('.')[0]], maak=def.gen; def.gen=r=>{ const v=maak(r); v.kern=v.p&&v.G?'antwoord robot '+(v.p.some(o=>o.d||o.h)?progTekst(v.p):v.p.map(opdrachtTekst).sort().join(', ')):`antwoord ${id} ${v.goed===undefined?v.x:v.goed}`; return v }; return L(Object.assign({id,niv:n,dom:t.dom,sub:t.id,tv:t.nr,naam,uitleg},def)) };
// foute getallen: uniek en niet gelijk aan het goede. Keuring 16 (24-12): de plek van het goede antwoord (op volgorde van klein naar groot)
// mag niets verraden. Daarom kiest dit eerst hoeveel foute getallen er onder het goede komen, en pas dan welke. Denkfouten gaan voor;
// is er aan die kant geen denkfout meer, dan komt er een getal uit de buurt bij. tools/generatorrangtest.js bewaakt de spreiding.
function foutGetallen(r,goed,lijst,tag,min=0,buur,max=Infinity){ const mag=x=>Number.isFinite(x)&&x>=min&&x<=max&&x!==goed;
  const denk=[]; for(const [x,fb,t] of lijst) if(mag(x)&&!denk.some(d=>d[0]===x)) denk.push([x,fb,t||tag]);
  const stap=goed>=1000?100:goed>=100?10:1, ruimte=Math.floor((goed-min)/stap), boven=max===Infinity?3:Math.floor((max-goed)/stap);
  const kan=[0,1,2,3].filter(k=>(k<=ruimte||k<=denk.filter(d=>d[0]<goed).length)&&3-k<=Math.max(boven,denk.filter(d=>d[0]>goed).length));
  const echt=k=>Math.min(k,denk.filter(d=>d[0]<goed).length)+Math.min(3-k,denk.filter(d=>d[0]>goed).length);   // zoveel keuzes zijn dan een echte denkfout
  const best=kan.filter(k=>echt(k)>0);
  const k=r.pick(best.length>2?best:kan);
  const kant=(n,laag)=>{ const uit=r.shuffle(denk.filter(d=>laag?d[0]<goed:d[0]>goed)).slice(0,n); for(let i=1;uit.length<n&&i<50;i++){ const x=goed+(laag?-i:i)*stap;
    if(mag(x)&&!uit.some(u=>u[0]===x)) uit.push(denk.find(d=>d[0]===x)||[x,buur?buur(x-goed):`Dit is ${Math.abs(x-goed)} te ${x>goed?'veel':'weinig'}. Loop elke stap nog eens na.`,tag]) } return uit };
  return kant(k,true).concat(kant(3-k,false)) }
// ook goed: de eenheid uit de vraag erachter (12 stappen, 48%) en een duizendtal met punt of spatie (6.000). Keuring 16, 25-12.
const getalSchrijf = (goed,een=[]) => { const g=String(goed), n=/^\d{4,}$/.test(g)?[g,g.replace(/\B(?=(\d{3})+$)/g,'.'),g.replace(/\B(?=(\d{3})+$)/g,' ')]:[g]; return n.slice(1).concat(n.flatMap(x=>een.flatMap(e=>[x+' '+e,x+e]))) };
const getalLd = maak => ({ gen:maak, vraag:v=>v.vraag, fig:v=>v.fig||'', antw:v=>String(v.goed), alt:v=>getalSchrijf(v.goed,v.een),
  opties:v=>[[String(v.goed),true]].concat(v.fout.map(f=>[String(f[0]),false,f[1],f[2]])), fouten:v=>v.fout.map(f=>[String(f[0]),f[1],f[2]]), goedUitleg:v=>v.uitleg });
const programma = regels => `<ol class="programma">${regels.map(x=>`<li>${x}.</li>`).join('')}</ol>`;
const keerWoord = n => n===1?'1 keer':n+' keer';
const stapWoord = n => n===1?'1 stap':n+' stappen';

// ---------- robot op een rooster ----------
const RICHTING = [['boven',0,-1],['rechts',1,0],['beneden',0,1],['links',-1,0]];
// opdracht: {a:richting,n} = n vakjes die kant op · {v:n} = vooruit · {d:1|-1} = draai rechts|links · {h:keer,lijf:[...]} = herhaal
function robotLoop(prog,s,G){ let {x,y,k}=s, ok=true; const doe=p=>{ for(const o of p){
    if(o.h){ for(let i=0;i<o.h;i++) doe(o.lijf) } else if(o.d) k=(k+o.d+4)%4;
    else { const [,dx,dy]=RICHTING[o.a!==undefined?o.a:k], n=o.n||o.v; x+=dx*n; y+=dy*n; if(x<0||y<0||x>=G||y>=G) ok=false } } };
  doe(prog); return {x,y,k,ok} }
const opdrachtTekst = o => o.h?`herhaal ${keerWoord(o.h)}: ${o.lijf.map(opdrachtTekst).join(', ')}`:o.d?`draai naar ${o.d>0?'rechts':'links'}`:o.v?`${stapWoord(o.v)} vooruit`:`${o.n} naar ${RICHTING[o.a][0]}`;
const zinVan = t => t.charAt(0).toUpperCase()+t.slice(1);
const progTekst = p => p.map(o=>zinVan(opdrachtTekst(o))+'.').join(' ');   // korte zinnen: makkelijker te lezen en voor te lezen
const spiegel = p => p.map(o=>o.h?{h:o.h,lijf:spiegel(o.lijf)}:o.d?{d:-o.d}:o.a!==undefined&&o.a%2?{a:(o.a+2)%4,n:o.n}:o);
function robotProg(n,r){ const kort=()=>r.pick([1,1,2]);
  if(n<=3){ const aantal=n+1, p=[]; let vorig=-1; for(let i=0;i<aantal;i++){ let a; do{ a=r.pick([0,1,2,3]) }while(a===vorig||(vorig>=0&&(a+2)%4===vorig)); p.push({a,n:n===1?kort():r.pick([1,2,3])}); vorig=a } return p }
  if(n===4) return [{v:r.pick([1,2,3])},{d:r.pick([1,-1])},{v:r.pick([1,2,3])}];
  if(n===5) return [{v:r.pick([1,2,3])},{d:r.pick([1,-1])},{v:r.pick([1,2,3])},{d:r.pick([1,-1])},{v:kort()}];
  return [{h:r.pick([2,3]),lijf:[{v:r.pick([1,2])},{d:r.pick([1,-1])}]},{v:r.pick([1,2,3])}] }
// programma's met precies één denkfout, met de uitleg die daarbij hoort
function robotFouten(p){ const uit=[[spiegel(p),'Links en rechts zijn omgewisseld.'],[p.slice(0,-1),'Je bent de laatste opdracht vergeten.'],[p.slice(1),'Je bent de eerste opdracht vergeten.']];
  const l=p[p.length-1], plus=d=>p.slice(0,-1).concat([l.a!==undefined?{a:l.a,n:l.n+d}:{v:l.v+d}]);
  if((l.n||l.v)>1) uit.push([plus(-1),'Je stopt aan het eind te vroeg.']);
  uit.push([plus(1),'Je gaat aan het eind te ver.']);
  if(p[0].h){ uit.unshift([p[0].lijf.concat(p.slice(1)),'Je hebt het stuk maar één keer gedaan. Er staat: herhaal.']); uit.push([[{h:p[0].h+1,lijf:p[0].lijf}].concat(p.slice(1)),'Je hebt één keer te vaak herhaald.']) }
  if(p.some(o=>o.d)) uit.push([p.filter(o=>!o.d),'Je bent het draaien vergeten.']);
  return uit }
function robotOpgave(n,r){ const G=n<=2?4:5;
  for(let poging=0;poging<400;poging++){ const p=robotProg(n,r), s={x:r.pick([...Array(G).keys()]),y:r.pick([...Array(G).keys()]),k:n>=4?r.pick([0,1,2,3]):0};
    // elke opdracht apart nalopen: de robot mag ook onderweg niet van het rooster af
    let q=s, goed=true; const los=[]; p.forEach(o=>o.h?[...Array(o.h)].forEach(()=>los.push(...o.lijf)):los.push(o)); for(const o of los){ q=robotLoop([o],q,G); if(!q.ok){ goed=false; break } }
    if(!goed||(q.x===s.x&&q.y===s.y)) continue;
    const vakken=[], progs=[], zelfde=(a,b)=>a.x===b.x&&a.y===b.y;
    for(const [f,fb] of r.shuffle(robotFouten(p))){ if(!f.length) continue; const e=robotLoop(f,s,G); if(zelfde(e,q)) continue;
      if(e.ok&&!zelfde(e,s)&&!vakken.some(v=>zelfde(v,e))) vakken.push({x:e.x,y:e.y,fb});
      if(!progs.some(v=>progTekst(v.p)===progTekst(f))) progs.push({p:f,fb}) }
    if(vakken.length<3||progs.length<3) continue;
    return {G,p,s,eind:q,vakken:vakken.slice(0,3),progs:progs.slice(0,3),plaatjes:r.shuffle([0,1,2,3]),doel:r.pick([0,1,2,3])} }
  throw new Error('geen robotopgave op niveau '+n) }
// het doel wisselt per opgave, zodat twee routevragen in één toets echt verschillen: [woord met lidwoord, tekening rond (0,0)]
const DOELEN = [['de ster','<polygon points="0,-15 3.5,-4.9 14.3,-4.6 5.7,1.9 8.8,12.1 0,6 -8.8,12.1 -5.7,1.9 -14.3,-4.6 -3.5,-4.9" fill="#f2b01e" stroke="#8a5a00" stroke-width="1.5"/>'],
  ['de vlag','<path d="M-8 15V-15" stroke="#1d2433" stroke-width="2.5"/><path d="M-7-14L12-7L-7 0Z" fill="#c0392b" stroke="#7a1f14" stroke-width="1.5"/>'],
  ['de bal','<circle r="12" fill="#2f80c4" stroke="#174a75" stroke-width="1.5"/><path d="M-12 0Q0 7 12 0" fill="none" stroke="#fff" stroke-width="2.5"/>'],
  ['het huis','<path d="M-11 0H11V13H-11Z" fill="#fff" stroke="#1d2433" stroke-width="1.5"/><path d="M-15 0L0-14L15 0Z" fill="#2e8b57" stroke="#1b5636" stroke-width="1.5"/><path d="M-3 13V5H3V13Z" fill="#1d2433"/>']];
// ronde 27-12 (keuring 16): plaatjes in het rooster, geen letters; de keuzeknoppen heten al A tot en met D
const plaatje = (v,i) => DOELEN[v.plaatjes[i]][0];
function roosterSvg(v,naarDoel){ const c=46, m=4, G=v.G, W=G*c+2*m, px=i=>m+i*c, mid=i=>px(i)+c/2;
  let s=''; for(let y=0;y<G;y++) for(let x=0;x<G;x++) s+=`<rect x="${px(x)}" y="${px(y)}" width="${c}" height="${c}" fill="#fff" stroke="#8a93a6" stroke-width="1.5"/>`;
  const plek=(o)=>`rij ${o.y+1}, vak ${o.x+1}`; let label=`Rooster van ${G} bij ${G}, geteld van boven en van links. De robot staat op ${plek(v.s)}`;
  const kijkt=v.p.some(o=>o.v||o.h); if(kijkt) label+=` en kijkt naar ${RICHTING[v.s.k][0]}`; label+='.';
  if(naarDoel){ const [w,vorm]=DOELEN[v.doel]; s+=`<g transform="translate(${mid(v.eind.x)} ${mid(v.eind.y)})">${vorm}</g>`; label+=` ${zinVan(w)} staat op ${plek(v.eind)}.` }
  else [v.eind].concat(v.vakken).forEach((o,i)=>{ const [w,vorm]=DOELEN[v.plaatjes[i]]; s+=`<g transform="translate(${mid(o.x)} ${mid(o.y)})">${vorm}</g>`; label+=` ${zinVan(w)} staat op ${plek(o)}.` });
  const X=mid(v.s.x),Y=mid(v.s.y);
  s+=`<g transform="rotate(${kijkt?v.s.k*90:0} ${X} ${Y})">${kijkt?`<polygon points="${X-8},${Y-13} ${X+8},${Y-13} ${X},${Y-21}" fill="#9A2F86"/>`:''}<rect x="${X-13}" y="${Y-12}" width="26" height="25" rx="6" fill="#9A2F86"/><circle cx="${X-5}" cy="${Y-3}" r="3.2" fill="#fff"/><circle cx="${X+5}" cy="${Y-3}" r="3.2" fill="#fff"/><rect x="${X-6}" y="${Y+5}" width="12" height="2.6" rx="1.3" fill="#fff"/></g>`;
  return `<svg viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" style="max-width:100%;height:auto" role="img" aria-label="${label}">${s}</svg>` }
for(const n of [1,2,3,4,5,6]){
  const draai=n>=4;
  const hoe=draai?'De punt laat zien welke kant de robot op kijkt. Loop elke opdracht na met je vinger. Bij draaien blijft de robot in zijn vakje staan.':'Zet je vinger op de robot. Doe elke opdracht na, vakje voor vakje.';
  gen_('stappen.'+n+'r',n,'Robot: waar komt hij uit?',hoe,{ gen:r=>robotOpgave(n,r),
    vraag:v=>`${n===1?'De robot doet dit.':'De robot voert dit uit.'}${programma(v.p.map(o=>zinVan((o.h||o.d?'':'ga ')+opdrachtTekst(o))))}Bij welk plaatje komt hij uit?`, fig:v=>roosterSvg(v,false),
    opties:v=>[[plaatje(v,0),true]].concat(v.vakken.map((o,i)=>[plaatje(v,i+1),false,o.fb,'stap'])),
    goedUitleg:v=>`De robot komt uit bij ${plaatje(v,0)}. Dat is rij ${v.eind.y+1}, vak ${v.eind.x+1}.` });
  if(n<=5) gen_('stappen.'+n+'k',n,'Robot: kies de goede route',hoe,{ gen:r=>robotOpgave(n,r),
    vraag:v=>`De robot wil naar ${DOELEN[v.doel][0]}. Welke opdrachten kloppen?`, fig:v=>roosterSvg(v,true),
    opties:v=>[[progTekst(v.p),true]].concat(v.progs.map(o=>[progTekst(o.p),false,`Zo komt hij niet bij ${DOELEN[v.doel][0]}. `+(/omgewisseld/.test(o.fb)?'Links en rechts zijn omgewisseld.':'Loop het na met je vinger.'),'stap'])),
    goedUitleg:v=>`Zo komt de robot bij ${DOELEN[v.doel][0]}.` });
}

// ---------- een programma nalopen ----------
const heel = (r,a,b) => a+Math.floor(r.f()*(b-a+1));
const PROG = {
  3:r=>{ const k=heel(r,2,5),a=heel(r,1,3),b=heel(r,1,4); return {regels:[`Herhaal ${k} keer: ga ${stapWoord(a)} vooruit`,`Ga daarna ${stapWoord(b)} vooruit`],v:'Hoeveel stappen zet de robot in totaal?',een:['stappen','stap','stappen vooruit'],goed:k*a+b,
    fout:[[a+b,'Je bent het herhalen vergeten.'],[k*a,'Je bent de laatste regel vergeten.'],[k*(a+b),'De laatste regel hoort niet bij het herhalen.']],u:`${k} keer ${a} is ${k*a}. Daar komt ${b} bij. Samen ${k*a+b}.`} },
  4:r=>{ const g=heel(r,8,15),x=r.ja()?heel(r,g-4,g):heel(r,g+1,g+5),a=heel(r,2,5),b=heel(r,6,9),ja=x>g; return {regels:[`Het getal is ${x}`,`Als het getal groter is dan ${g}: tel er ${a} bij`,`Anders: tel er ${b} bij`],v:'Wat is het getal aan het eind?',goed:ja?x+a:x+b,
    fout:[[ja?x+b:x+a,ja?`${x} is groter dan ${g}. Dan sla je de regel met anders over.`:`${x} is niet groter dan ${g}. Dan doe je de regel met anders.`],[x+a+b,'Je doet een van de twee regels, niet allebei.'],[x,'Er komt altijd iets bij: dan of anders.']],u:ja?`${x} is groter dan ${g}. Dus ${x} plus ${a} is ${x+a}.`:`${x} is niet groter dan ${g}. Dus ${x} plus ${b} is ${x+b}.`} },
  5:r=>{ const a=heel(r,4,12),b=heel(r,3,9),c=heel(r,1,Math.min(a,b)-1); return {regels:[`Zet punten op ${a}`,`Maak punten ${b} hoger`,`Maak punten ${c} lager`],v:'Hoeveel is punten aan het eind?',een:['punten','punt'],goed:a+b-c,
    fout:[[a+b,'Je bent de laatste regel vergeten.'],[a+b+c,'De laatste regel haalt er punten af.'],[a-c,'Je bent de tweede regel vergeten.']],u:`${a} plus ${b} is ${a+b}. Min ${c} is ${a+b-c}.`} },
  6:r=>{ const a=heel(r,2,10),k=heel(r,3,6),b=heel(r,2,5); return {regels:[`Zet score op ${a}`,`Herhaal ${k} keer: maak score ${b} hoger`],v:'Hoeveel is score aan het eind?',een:['punten','punt'],goed:a+k*b,
    fout:[[a+b,'Je bent het herhalen vergeten.'],[k*b,`De score begon niet bij 0, maar bij ${a}.`],[(a+b)*k,'De eerste regel hoort niet bij het herhalen.']],u:`${k} keer ${b} is ${k*b}. De score begon op ${a}. Samen ${a+k*b}.`} },
  7:r=>{ const a=heel(r,1,5),b=heel(r,3,5),c=heel(r,1,2),k=heel(r,4,5),g=a+b+heel(r,1,b); const loop=(K,c2)=>{ let x=a; const w=[x]; for(let i=0;i<K;i++){ x=x<g?x+b:x-c2; w.push(x) } return w }; const w=loop(k,c), e=w[k];
    return {regels:[`Zet x op ${a}`,`Herhaal ${k} keer: als x kleiner is dan ${g}, maak x dan ${b} hoger, maak x anders ${c} lager`],v:'Hoeveel is x aan het eind?',goed:e,
    fout:[[a+k*b,'Je deed steeds hetzelfde. Kijk elke ronde opnieuw of de voorwaarde waar is.'],[w[k-1],'Je bent een ronde te vroeg gestopt.'],[loop(k+1,c)[k+1],'Je deed een ronde te veel.']],u:`De waarden van x zijn achter elkaar: ${w.join(', ')}.`} },
  8:r=>{ const k=heel(r,3,6),m=heel(r,2,5); return {regels:[`Herhaal ${k} keer regel 2 en 3`,`Herhaal ${m} keer: teken een ster`,'Teken een cirkel'],v:'Hoeveel figuren staan er aan het eind?',een:['figuren'],goed:k*(m+1),
    fout:[...(r.ja(.6)?[[(k+1)*(m+1),'Je telde een ronde te veel.']]:[]),[k*m,'Je bent de cirkels vergeten.'],[k*m+1,'De cirkel wordt ook elke ronde getekend.'],[k+m+1,'De herhalingen zitten in elkaar. Dan vermenigvuldig je.']],u:`Per ronde ${m} sterren en 1 cirkel, dus ${m+1} figuren. ${k} keer ${m+1} is ${k*(m+1)}.`} },
  9:r=>{ const a=heel(r,1,4),g=heel(r,20,90); let x=a,t=0; const w=[a]; while(x<g){ x*=2; t++; w.push(x) } return {regels:[`Zet x op ${a} en zet teller op 0`,`Zolang x kleiner is dan ${g}: verdubbel x en maak teller 1 hoger`],v:'Hoeveel is teller aan het eind?',goed:t,
    fout:[[t-1,`Je stopt een ronde te vroeg. x is dan nog kleiner dan ${g}.`],[t+1,`Je telt de beginwaarde mee, of je gaat door terwijl x al ${g} of meer is.`],[x,'Dit is de waarde van x. Er wordt gevraagd naar teller.']],u:`De waarden van x zijn: ${w.join(', ')}. Dat zijn ${t} verdubbelingen.`} }
};
for(const n of [3,4,5,6,7,8,9]) gen_('code.'+n+'p',n,'Programma nalopen',['','','','Lees regel voor regel van boven naar beneden. Bij herhalen doe je hetzelfde een paar keer.','Kijk eerst of het klopt wat achter als staat. Kies dan de goede regel.','Schrijf na elke regel op hoeveel punten er zijn.','Een variabele houdt zijn waarde. Bij elke herhaling verandert die weer.','Maak een tabel met een rij per ronde. Kijk elke ronde opnieuw naar de voorwaarde.','Bij een lus in een lus doe je de binnenste lus helemaal, elke keer opnieuw.','Zolang betekent: controleer eerst, doe dan een ronde, en controleer daarna weer.'][n],
  getalLd(r=>{ const p=PROG[n](r); return {vraag:`Het programma doet dit.${programma(p.regels)}${p.v}`,goed:p.goed,fout:foutGetallen(r,p.goed,p.fout,'voorwaarde'),een:p.een,uitleg:p.u} }));

// ---------- tabellen en grafieken ----------
const ONDERWERP = [['Lievelingsfruit van de klas','kinderen kozen',['appel','banaan','druif','peer','kiwi']],['Huisdieren in groep 6','kinderen hebben als huisdier een',['hond','kat','konijn','vis','vogel']],['Sport na school','kinderen kozen',['voetbal','zwemmen','turnen','judo','tennis']],['Lievelingskleur van de klas','kinderen kozen',['rood','blauw','groen','geel','paars']]];
// zelfAflezen: geen getallen boven de balken en een lijn bij elk getal, zodat een kind echt van de as afleest (ronde 27-12, keuring 16)
function staafSvg(titel,labels,w,zelfAflezen){ const max=Math.max(...w), stap=zelfAflezen?1:max>12?5:2, top=Math.ceil(max/stap)*stap, H=170,B=54,L0=34,T=36, y=v=>T+H-v/top*H, W=L0+labels.length*B+8;
  let s=`<text x="${W/2}" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="#1d2433">${titel}</text>`;
  for(let v=0;v<=top;v+=stap) s+=`<line x1="${L0}" x2="${W-4}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#d5d9e2':'#4b5568'}"/><text x="${L0-6}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="#1d2433">${v}</text>`;
  labels.forEach((l,i)=>{ const x=L0+i*B+9; s+=`<rect x="${x}" y="${y(w[i])}" width="${B-18}" height="${T+H-y(w[i])}" fill="#9A2F86"/>${zelfAflezen?'':`<text x="${x+(B-18)/2}" y="${y(w[i])-4}" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2433">${w[i]}</text>`}<text x="${x+(B-18)/2}" y="${T+H+16}" text-anchor="middle" font-size="11.5" fill="#1d2433">${l}</text>` });
  return `<svg viewBox="0 0 ${W} ${T+H+24}" width="${Math.round(W*1.25)}" style="max-width:100%;height:auto" role="img" aria-label="Staafdiagram: ${titel}${/[?]$/.test(titel)?"":"."} ${labels.map((l,i)=>l+' '+w[i]).join(', ')}.">${s}</svg>` }
const verschillend = (r,n,a,b) => { const s=new Set(); while(s.size<n) s.add(heel(r,a,b)); return r.shuffle([...s]) };
const som = w => w.reduce((a,b)=>a+b,0);
const DATA = {
  2:r=>{ const [t,z,l0]=r.pick(ONDERWERP), l=r.shuffle(l0).slice(0,4), w=verschillend(r,4,1,10), i=heel(r,0,3); return {fig:staafSvg(t,l,w,true),vraag:`Kijk naar de balk bij ${l[i]}. Welk getal hoort erbij?`,een:['kinderen','kind'],goed:w[i],
    fout:l.map((x,j)=>[w[j],`Dat getal hoort bij ${x}.`]).filter((x,j)=>j!==i),uitleg:`Zoek het woord ${l[i]}. Kijk waar de balk stopt. Ga daar naar links. Je leest ${w[i]}.`} },
  3:r=>{ const [t,z,l0]=r.pick(ONDERWERP), l=r.shuffle(l0).slice(0,4), w=verschillend(r,4,3,16); const [i,j]=w[0]>w[1]?[0,1]:[1,0]; return {fig:staafSvg(t,l,w),vraag:`Hoeveel meer kinderen horen er bij ${l[i]} dan bij ${l[j]}?`,een:['kinderen','kind','meer','kinderen meer','kind meer','meer kinderen'],goed:w[i]-w[j],
    fout:[...(w[i]-w[j]>1&&r.ja()?[[w[i]-w[j]-1,'Bijna. Lees de twee balken nog eens af.']]:[]),[w[i]+w[j],'Je hebt opgeteld. Hoeveel meer is een verschil.'],[w[i],`Dat is alleen het getal bij ${l[i]}.`],[w[j],`Dat is alleen het getal bij ${l[j]}.`]],uitleg:`${w[i]} min ${w[j]} is ${w[i]-w[j]}.`} },
  4:r=>{ const [t,z,l0]=r.pick(ONDERWERP), l=r.shuffle(l0).slice(0,4), w=verschillend(r,4,3,12), i=heel(r,0,3), S=som(w); return {fig:staafSvg(t,l,w),vraag:`Elk kind koos één ding. Hoeveel kinderen kozen niet ${l[i]}?`,een:['kinderen','kind'],goed:S-w[i],
    fout:[[S,`Dit is iedereen. De kinderen bij ${l[i]} tellen niet mee.`],[w[i],`Dit zijn juist de kinderen bij ${l[i]}.`],[S-w[i]-w[(i+1)%4],'Je bent één balk vergeten.']],uitleg:`Tel de andere drie balken op. ${w.filter((x,j)=>j!==i).join(' plus ')} is ${S-w[i]}.`} },
  5:r=>{ let w; do{ w=verschillend(r,4,3,16) }while(som(w)%4); const d=['maandag','dinsdag','woensdag','donderdag'], g=som(w)/4, s=w.slice().sort((a,b)=>a-b); return {fig:staafSvg('Uitgeleende boeken',['ma','di','wo','do'],w),vraag:'Hoeveel boeken zijn er gemiddeld per dag uitgeleend?',een:['boeken','boek','per dag','boeken per dag','boek per dag'],goed:g,
    fout:[[som(w),'Dit is het totaal. Deel nog door het aantal dagen.'],[s[3],'Dit is de drukste dag.'],[s[3]-s[0],'Dit is het verschil tussen de drukste en de rustigste dag.'],[w[3],'Dit is alleen donderdag. Tel eerst alle dagen op en deel door 4.']],uitleg:`Samen ${som(w)}. Gedeeld door 4 dagen is ${g}.`} },
  6:r=>{ const T=r.pick([20,25,50]), l=['ja','nee','soms']; let a,b; do{ a=heel(r,3,T-6); b=heel(r,2,T-a-2) }while(a===b||a*100/T===a||T-a-b<2); const p=a*100/T; return {fig:staafSvg('Lees jij elke dag?',l,[a,b,T-a-b]),vraag:`Er zijn ${T} kinderen gevraagd. Hoeveel procent zei ja?`,een:['procent','%'],goed:p,
    fout:[[a,'Dit is het aantal kinderen, niet het percentage.'],[100-p,'Dit is het percentage dat geen ja zei.'],[b*100/T,'Dit is het percentage dat nee zei.'],[(T-a-b)*100/T,'Dit is het percentage dat soms zei.']],uitleg:`${a} van de ${T} is ${p} van de 100. Dat is ${p} procent.`} },
  7:r=>{ const n=r.pick([5,7]); let w,s,m; do{ w=verschillend(r,n,2,30); s=w.slice().sort((a,b)=>a-b); m=s[(n-1)/2] }while(w[(n-1)/2]===m); const gem=som(w)/n; return {vraag:`Een app meet elke dag de schermtijd in minuten: <b>${w.join(', ')}</b>.<br>Wat is de mediaan?`,een:['minuten','minuut'],goed:m,
    fout:[[w[(n-1)/2],'Zet de getallen eerst op volgorde van klein naar groot.'],[Number.isInteger(gem)?gem:Math.round(gem),'Dit ligt bij het gemiddelde. De mediaan is de middelste waarde.'],[s[n-1]-s[0],'Dit is het verschil tussen de hoogste en de laagste waarde.'],[som(w),'Dit is het totaal. De mediaan is de middelste waarde.']],uitleg:`Op volgorde: ${s.join(', ')}. De middelste is ${m}.`} },
  9:r=>{ let a,p,op,d,b; do{ a=r.pick([40,50,80,200]); p=r.pick(a===50?[10,20,30,40]:[10,20,25,30,40]); op=r.ja(); d=a*p/100; b=op?a+d:a-d }while(new Set([p,d,Math.round(d/b*100),Math.round(b/a*100)]).size<4); return {vraag:`Een site had in mei <b>${a}</b> bezoekers per dag en in juni <b>${b}</b>. Met hoeveel procent is dat ${op?'gestegen':'gedaald'}?`,een:['procent','%'],goed:p,
    fout:[[d,'Dit is het verschil in bezoekers. Deel het nog door het begin.'],[Math.round(d/b*100),'Je deelde door de nieuwe waarde. Vergelijk met het begin.'],[Math.round(b/a*100),'Dit is de nieuwe waarde als percentage van de oude, niet de verandering.']],uitleg:`Het verschil is ${d}. ${d} gedeeld door ${a} is ${p} procent.`} }
};
for(const n of Object.keys(DATA).map(Number)) gen_('data.'+n+'g',n,n===7?'De mediaan bepalen':n===9?'Procentuele verandering':'Grafiek aflezen',{2:'Zoek het woord onder de balk. Kijk waar de balk stopt. Ga daar naar links. Lees het getal.',3:'Lees eerst beide balken af. Bereken dan het verschil.',4:'Lees goed wie je moet meetellen en wie niet.',5:'Gemiddelde: tel alles op en deel door het aantal.',6:'Procent betekent: van de honderd. Maak van het totaal 100.',7:'Mediaan: zet alles op volgorde en neem de middelste.',9:'Verandering in procenten: het verschil gedeeld door de beginwaarde, keer 100.'}[n],
  getalLd(r=>{ const d=DATA[n](r); return Object.assign(d,{fout:n===2?d.fout.map(f=>[f[0],f[1],'data']):foutGetallen(r,d.goed,d.fout,'data',0,undefined,/procent/.test(d.vraag)?100:Infinity)}) }));
// een tabel bevragen met een of twee voorwaarden (filteren)
const DIEREN_TABEL=['egel','vos','uil','eekhoorn','ree','das','mol','specht','haas','spreeuw'];
// per niveau een eigen soort vraag: 3-4 één voorwaarde, 5 EN, 6 OF of NIET, 7 haakjes met twee plekken, 8 drie voorwaarden
// p = welke rijen passen, fout = [welke rijen een leerling met deze denkfout telt, uitleg]
const isBos=x=>x[1]==='bos', isDuin=x=>x[1]==='duin';
const TABEL = {
  3:(r,g)=>({v:'Hoeveel soorten dieren zijn er in het bos gezien?',p:isBos,fout:[[x=>true,'Dit zijn alle rijen. Tel alleen het bos.'],[x=>x[1]==='tuin','Dit is de tuin, niet het bos.'],[x=>x[1]!=='bos','Dit zijn juist de rijen zonder bos.']]}),
  4:(r,g)=>({v:`Van hoeveel soorten dieren zijn er meer dan ${g} gezien?`,p:x=>x[2]>g,fout:[[x=>x[2]<=g,`Dit zijn de rijen met ${g} of minder.`],[x=>x[2]>=g,`Meer dan ${g} betekent dat ${g} zelf niet meetelt.`],[x=>true,'Dit zijn alle rijen.']]}),
  5:(r,g)=>({v:`De plek is bos <b>EN</b> het aantal is groter dan ${g}. Hoeveel rijen passen?`,p:x=>isBos(x)&&x[2]>g,fout:[[x=>isBos(x)||x[2]>g,'Bij EN moeten allebei de voorwaarden kloppen.'],[isBos,'Je keek alleen naar de plek.'],[x=>x[2]>g,'Je keek alleen naar het aantal.']]}),
  6:(r,g)=>r.ja()?{v:`De plek is bos <b>OF</b> het aantal is groter dan ${g}. Hoeveel rijen passen?`,p:x=>isBos(x)||x[2]>g,fout:[[x=>isBos(x)&&x[2]>g,'Bij OF is één van de twee genoeg.'],[isBos,'Je keek alleen naar de plek.'],[x=>x[2]>g,'Je keek alleen naar het aantal.']]}
    :{v:`De plek is <b>NIET</b> bos <b>EN</b> het aantal is groter dan ${g}. Hoeveel rijen passen?`,p:x=>!isBos(x)&&x[2]>g,fout:[[x=>isBos(x)&&x[2]>g,'Je las over het woord NIET heen.'],[x=>!isBos(x),'Je keek alleen naar de plek.'],[x=>x[2]>g,'Je keek alleen naar het aantal.']]},
  7:(r,g)=>({v:`(De plek is bos <b>OF</b> duin) <b>EN</b> het aantal is groter dan ${g}. Hoeveel rijen passen?`,p:x=>(isBos(x)||isDuin(x))&&x[2]>g,fout:[[x=>isBos(x)||isDuin(x)&&x[2]>g,'Het aantal geldt voor bos en voor duin. Kijk eerst naar de haakjes.'],[x=>isBos(x)&&x[2]>g,'Ook rijen met duin tellen mee.'],[x=>isBos(x)||isDuin(x),'Je keek alleen naar de plek.'],[x=>x[2]>g,'Je keek alleen naar het aantal.']]}),
  8:(r,g)=>({v:`(De plek is bos <b>OF</b> het aantal is groter dan ${g}) <b>EN</b> er is <b>GEEN</b> foto. Hoeveel rijen passen?`,foto:true,p:x=>(isBos(x)||x[2]>g)&&x[3]==='nee',fout:[[x=>(isBos(x)||x[2]>g)&&x[3]==='ja','Je las over het woord GEEN heen.'],[x=>isBos(x)||x[2]>g,'Je vergat de voorwaarde over de foto.'],[x=>isBos(x)&&x[2]>g&&x[3]==='nee','Tussen de haakjes staat OF. Dan is één van de twee genoeg.'],[x=>x[3]==='nee','Je keek alleen naar de foto.']]})
};
for(const n of [3,4,5,6,7,8]) gen_('data.'+n+'q',n,'Tabel bevragen',n<5?'Loop de tabel rij voor rij langs. Tel alleen de rijen die passen.':n===5?'EN betekent: allebei moet kloppen. Loop de tabel rij voor rij langs.':n===6?'OF: één van de twee is genoeg. NIET draait een voorwaarde om.':'Kijk eerst wat tussen de haakjes staat. Controleer daarna de rest.',
  getalLd(r=>{ const m=n<5?5:7; let rij,q,goed,fout,poging=0; const tel=p=>rij.filter(p).length;
    do{ const g=heel(r,3,8); q=TABEL[n](r,g); rij=r.shuffle(DIEREN_TABEL).slice(0,m).map(d=>[d,r.pick(['bos','tuin','duin']),heel(r,1,12),r.pick(['ja','nee'])]); goed=tel(q.p);
      fout=[]; for(const [p,fb] of r.shuffle(q.fout)){ const t=tel(p); if(t!==goed&&!fout.some(f=>f[0]===t)) fout.push([t,fb]) }
    }while((goed<(n===5?2:1)||goed>=m||fout.length<2)&&++poging<500);
    if(r.ja()&&goed>1) fout.splice(r.pick([0,1]),0,[goed-1,'Je miste een rij. Loop de tabel nog eens langs.']);
    fout=fout.filter((f,i)=>fout.findIndex(x=>x[0]===f[0])===i);
    const kop=['Dier','Plek','Aantal'].concat(q.foto?['Foto']:[]), pas=rij.filter(q.p).map(x=>x[0]).join(', ');
    return {fig:`<div class="tabelwrap"><table class="kdtabel datatabel"><thead><tr>${kop.map(k=>`<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${rij.map(x=>`<tr>${kop.map((k,i)=>`<td>${x[i]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
      vraag:`Kijk in de tabel. ${q.v}`,een:n<5?['soorten','soort','soorten dieren','soort dier','dieren','dier']:['rijen','rij'],goed,fout:foutGetallen(r,goed,fout,'data',0,d=>d>0?`Je telde ${d===1?'een rij':d+' rijen'} te veel. Kijk bij elke rij of die past.`:`Je miste ${d===-1?'een rij':-d+' rijen'}. Loop de tabel nog eens langs.`),uitleg:`${goed===1?'Deze past':'Deze passen'}: ${pas}. Dat ${goed===1?'is':'zijn'} er ${goed}.`} }));

// ---------- bestandsgrootte en snelheid ----------
const MAAT = {
  6:r=>{ const g=heel(r,2,9),h=r.ja(),m=g*1000+(h?500:0); return {vraag:`Een map is ${h?g+',5':g} gigabyte. Hoeveel megabyte is dat?`,een:['megabyte','megabytes','MB'],goed:m,fout:[[m/10,'Je deed keer 100. Het moet keer 1000.'],[m/1000*8,'Keer 8 reken je van bytes naar bits. Van gigabyte naar megabyte is keer 1000.'],...(h?[[g*1000+50,'0,5 gigabyte is 500 megabyte, niet 50.']]:[]),[m*10,'Je deed keer 10.000. Het moet keer 1000.']],uitleg:`1 gigabyte is 1000 megabyte. ${h?g+',5':g} keer 1000 is ${m}.`} },
  7:r=>{ const f=r.pick([4,5,8,10]),g=r.pick([1,2,4]),n=g*1000/f; return {vraag:`Je hebt nog ${g} gigabyte vrij. Eén foto is ${f} megabyte. Hoeveel foto's passen erop?`,een:["foto's"],goed:n,fout:[[Math.floor(n/10),'Je rekende 1 gigabyte als 100 megabyte. Het is 1000.'],[g*1000,'Dit is de ruimte in megabyte. Deel nog door de grootte van een foto.'],[g*f,'Je deed keer. Reken om naar megabyte en deel door de grootte van één foto.']],uitleg:`${g} gigabyte is ${g*1000} megabyte. ${g*1000} gedeeld door ${f} is ${n}.`} },
  8:r=>{ const v=r.pick([40,80,160]),t=heel(r,3,12),M=v/8*t; return {vraag:`Een bestand is ${M} megabyte. De verbinding haalt ${v} megabit per seconde. Hoeveel seconden duurt het downloaden?`,een:['seconden','seconde'],goed:t,fout:[[M/v,'Je vergat dat 1 byte 8 bits is.'],[t*8,'Je deed een keer te veel keer 8.'],[M*8,'Dit is het aantal megabit. Deel nog door de snelheid.'],[v/8,'Dit is het aantal megabyte per seconde. Deel de bestandsgrootte daardoor.']].filter(x=>Number.isInteger(x[0])),uitleg:`${v} megabit per seconde is ${v/8} megabyte per seconde. ${M} gedeeld door ${v/8} is ${t}.`} },
  9:r=>{ const b=r.pick([2000,3000,4000,5000,6000]),h=r.pick([1000,2000,3000,4000].filter(x=>x<=b&&b*x!==4e6)),M=b*h*3/1e6; return {vraag:`Een foto is ${b} bij ${h} beeldpunten. Elk beeldpunt kost 3 bytes. Hoeveel megabyte is de foto zonder compressie?`,een:['megabyte','MB'],goed:M,fout:[[b*h/1e6,'Je vergat dat elk beeldpunt 3 bytes kost.'],[(b+h)*3/1000,`Je telde ${b/1000} en ${h/1000} op. Vermenigvuldig breedte en hoogte.`],[M*8,'Dit is het aantal megabit, niet megabyte.'],[b*h*4/1e6,'Je rekende met 4 bytes per beeldpunt. Het zijn er 3.']],uitleg:`${b} keer ${h} is ${b*h/1e6} miljoen beeldpunten. Keer 3 bytes is ${M} megabyte.`} }
};
for(const n of [6,7,8,9]) gen_('bestanden.'+n+'m',n,n===8?'Downloadtijd berekenen':'Bestandsgrootte berekenen',{6:'Van gigabyte naar megabyte: keer 1000.',7:'Reken eerst alles om naar megabyte. Deel daarna.',8:'1 byte is 8 bits. Deel de snelheid in megabit door 8 voor megabyte per seconde.',9:'Aantal beeldpunten is breedte keer hoogte. Keer 3 bytes voor de kleur.'}[n],
  getalLd(r=>{ const d=MAAT[n](r); return Object.assign(d,{fout:foutGetallen(r,d.goed,d.fout,'opslag',1)}) }));

// ---------- nullen en enen ----------
const bin = (x,l) => x.toString(2).padStart(l||1,'0');
for(const n of [7,8]) gen_('apparaten.'+n+'n',n,'Van binair naar gewoon','Van rechts naar links zijn de plekken 1, 2, 4 en 8 waard. Tel de waarden op waar een 1 staat.',
  getalLd(r=>{ const l=n===7?3:4, x=n===7?heel(r,1,7):heel(r,8,15), b=bin(x,l), om=parseInt(b.split('').reverse().join(''),2), w=[8,4,2,1].slice(4-l).filter((q,i)=>b[i]==='1');
    return {vraag:`Welk gewoon getal hoort bij het binaire getal <b>${b}</b>?`,goed:x,fout:foutGetallen(r,x,[[om,'Je las van de verkeerde kant. Rechts staat de 1.'],[b.split('1').length-1,'Je telde de enen. Elke plek heeft een eigen waarde.'],[x-w[0],`Je bent de ${b.split('1').length>2?'linker ':''}1 vergeten. Die is ${w[0]} waard.`],...(x%2?[[x-1,'Je bent de rechter 1 vergeten. Die is 1 waard.']]:[]),[x*2,'Je begon rechts met 2. De plek rechts is 1 waard.'],[+b,'Je las het als een gewoon getal. Elke plek is hier 1, 2, 4 of 8 waard.']],'begrip'),uitleg:`${w.join(' plus ')} is ${x}.`} }));
gen_('apparaten.9n',9,'Van gewoon naar binair','Begin bij de grootste macht van 2 die past: 16, 8, 4, 2 of 1. Trek die eraf en ga verder met de rest.',
  { gen:r=>{ const x=heel(r,16,31), g=bin(x), // even lang als het goede antwoord (16 t/m 31) en met een wisselend aantal kleinere getallen ertussen
      onder=r.shuffle([1,2,3,4].map(d=>x-d).filter(y=>y>=16)), op=r.shuffle([1,2,3,4].map(d=>x+d).filter(y=>y<=31)), k=r.pick([0,1,2,3].filter(k=>k<=onder.length&&3-k<=op.length));
      // de echte denkfout gaat voor: van de verkeerde kant gelezen (alleen als dat ook 5 tekens is)
      const om=parseInt([...g].reverse().join(''),2); if(om!==x&&om>=16){ const l=om<x?onder:op, i=l.indexOf(om); if(i>=0) l.splice(i,1); l.unshift(om) }
      return {x,g,f:r.shuffle(onder.slice(0,k).concat(op.slice(0,3-k))).map(y=>[bin(y),`${y===om?'Je begon aan de verkeerde kant. ':''}Dit is ${[16,8,4,2,1].filter(q=>y&q).join(' plus ')}. Samen is dat ${y}.`,'begrip'])} },
    vraag:v=>`Hoe schrijf je <b>${v.x}</b> binair?`, antw:v=>v.g, opties:v=>[[v.g,true]].concat(v.f.map(q=>[q[0],false,q[1],q[2]])), fouten:v=>v.f,
    goedUitleg:v=>{ const w=[16,8,4,2,1].filter(q=>v.x&q); return `${v.x} is ${w.join(' plus ')}. Dus ${v.g}.` } });

// ===== Digitaal op Niveau · alle leerdoelen maken (na het inlezen van alle thema's en vragen) =====
THEMAS.forEach(themaLeerdoelen);

// ===== Didactiek: uitleg terug bij een fout, geheugenkaart als hulpmiddel, extra informatie voor de docent =====
// Bij rekenen zakt een leerling na een fout terug naar het model (strook, getallenlijn). Bij digitale geletterdheid is dat de uitleg
// van het begrip of de vaste stappen (programma nalopen, bron checken): na een fout op trede 3 staat bij de volgende opgave
// van dat leerdoel de uitleg er meteen bij (expliciete instructie + direct toepassen). Alleen bij oefenen, niet in toetsen.
function modelSteun(it){
  try{
    if(!SES||SES.soort!=='oefen'||it.trede!==3||it.bron==='spiegel') return '';
    const x=ldS(it.ld); if(!(x.frij>=1)) return '';
    return `<div class="uitlegblok modelsteun"><span class="eyebrow">Vorige keer ging het mis · denk aan de regel</span><p>${LD[it.ld].uitleg}</p></div>`;
  }catch(e){ return '' }
}
// Leerdoelen waarbij snelheid ertoe doet (automatiseren). Bij digitale geletterdheid geen: begrip en afwegen gaan hier vóór snelheid.
const AUTOMATISEREN = [];
function didactiekLabels(){ LDS.forEach(ld=>{ if(AUTOMATISEREN.includes(ld.id)||ld.auto) ld.auto=true }) }
// ----- geheugenkaart: de kern van elk thema in een paar regels (zoals de regelkaart bij Taal). Aan te zetten bij Account. -----
// Alleen bij oefenen; in toetsen niet. Gebruik wordt bij de opgave bewaard. Eén kaart per thema (sub = thema-id).
const REGELKAART = {
  apparaten:['Invoer gaat erin (toetsenbord, microfoon, sensor). Uitvoer komt eruit (scherm, luidspreker, printer).','Hardware kun je aanraken. Software zijn de programma\'s.','Werkgeheugen is tijdelijk. Opslag blijft bewaard als het apparaat uitgaat.'],
  bestanden:['Geef een bestand een naam die zegt wat erin zit. Bewaar het in een map die daarbij past.','De extensie zegt wat voor bestand het is: .jpg is een foto, .mp3 is geluid, .mp4 is film, .pdf is een document.','1 kB = 1000 bytes, 1 MB = 1000 kB, 1 GB = 1000 MB.'],
  netwerk:['Internet is het netwerk. Het web bestaat uit de pagina\'s die je via internet bekijkt.','Browser vraagt, server antwoordt. De router stuurt de pakketjes door.','Wifi is alleen de draadloze verbinding in de buurt, niet het hele internet.'],
  data:['Lees eerst de titel en de kopjes van de tabel of de assen van de grafiek.','Kijk hoeveel mensen er zijn gevraagd, en wie. Een kleine of scheve groep zegt weinig.','Gemiddelde = alles optellen en delen door het aantal.'],
  ai:['AI zoekt patronen in voorbeelden. AI begrijpt of voelt niet zoals een mens.','Een antwoord van AI kan mooi klinken en toch fout zijn. Controleer het.','Geef een AI geen geheimen of gegevens van jou of een ander.'],
  stappen:['Loop het plan stap voor stap na, met je vinger erbij.','Een computer doet precies wat er staat.','Is het probleem groot? Knip het in kleine stukken.'],
  code:['Herhaling: tel hoe vaak, en wat er elke keer gebeurt.','Als-dan: kijk eerst of de voorwaarde waar is. Kies daarna de weg.','Variabele: schrijf na elke regel de nieuwe waarde op.'],
  maken:['Vier vragen vooraf: wat, voor wie, waarom en hoe?','Bedenken, maken, testen, verbeteren. En dan nog een ronde.','Werk van een ander? Vraag toestemming of kijk naar de licentie, en noem de maker.'],
  zoeken:['Kies twee of drie precieze zoekwoorden.','Check de bron: wie, waarom, wanneer en welk bewijs?','Vergelijk met een tweede bron die er niets mee te maken heeft.'],
  veilig:['Wachtwoord: lang, uniek en geheim.','Haast, angst of een prijs? Stop. Klik niet, maar controleer het op een andere manier.','Iets engs gezien of iets fout gedaan? Vertel het aan een volwassene die je vertrouwt.'],
  samen:['Zou je het ook in het echt zeggen? Zo niet, stuur het dan niet.','Foto van een ander? Eerst vragen, dan pas delen.','Gepest online? Reageer niet, bewaar bewijs, blokkeer en vraag hulp.'],
  wereld:['Vraag bij nieuwe techniek: wie heeft er voordeel van, en wie nadeel?','Is een app gratis? Bedenk dan hoe de maker er geld mee verdient.','Techniek is niet goed of slecht uit zichzelf. Het gaat om keuzes van makers en gebruikers.']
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
  const tip=zwak.length?`<p class="klein"><b>Lastige leerdoelen op dit niveau:</b> ${Object.entries(per).map(([k,v])=>`${DOM[k].kort} ${v}`).join(' · ')}.${(per.P||0)>=2?' Tip: laat leerlingen elkaar als robot besturen met losse opdrachten.':''}${(per.D||0)>=2?' Tip: houd samen een week iets bij in een tabel en maak er een grafiek van.':''}${(per.V||0)+(per.I||0)>=2?' Tip: beoordeel samen hardop één bericht: van wie is het, en wat wil de maker?':''}</p>`:'';
  return tip+opd+vast+hulp;
}
didactiekLabels();

// ===== Opdracht van de docent: een leerdoel, domein of niveau klaarzetten voor de klas, met einddatum =====
// De opdracht komt via de klasinstelling van de server mee (S.klasinst.opdracht). De leerling ziet hem bovenaan
// het dashboard tot en met de einddatum; de voortgang staat in S.opdr (zichtbaar in het leerlingdetail van de docent).
function opdrachtNu(){
  const o=S&&S.klasinst&&S.klasinst.opdracht; if(!o||!o.niv||o.niv>NIV_OPEN) return null;
  if(o.tot&&vandaag()>o.tot) return null;
  if(o.ld&&!LD[o.ld]) return null;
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
const VOET=()=>`<footer class="voettekst"><div class="in"><b>Digitaal op <span class="o">Niveau</span></b><span>Digitale geletterdheid, adaptief geoefend van groep 3 tot en met 8.</span><a href="#" onclick="go('contact');return false">Contact</a><span style="margin-left:auto">© 2026 Op Niveau · Alle rechten voorbehouden${typeof STEM!=='undefined'&&STEM.actief?' · Voorleesstem: ElevenLabs':''}</span>${voetSociaal()}</div></footer>`;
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
  return `<select id="${id}" aria-label="${NIV_OPEN<9?'Groep':'Groep of klas'}"><option value="" disabled ${gekozen?'':'selected'}>Kies…</option><optgroup label="Basisschool">${GROEPEN.map(opt).join('')}</optgroup>${SCHOOLTYPEN.map(t=>`<optgroup label="${t.id}">${KLASSEN.filter(k=>k.endsWith(' '+t.id)).map(opt).join('')}</optgroup>`).join('')}</select>` }
async function nieuwAccount(){
  const naam=$('#wNaam').value.trim().replace(/\s+/g,' '), klas=$('#wKlas').value;
  if(!KLASSEN.includes(klas)){ melding('Kies je groep.'); return }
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
function kiesKlas(gekozen){ const k=gekozen||$('#kKlas').value; if(!KLASSEN.includes(k)){ melding('Kies je groep.'); return } S.klas=k; S.klasU=Date.now();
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
   <p>Je krijgt ${INSTAP_N} vragen over alle zes domeinen. Je begint op het niveau van je groep. Na een fout wordt de vraag makkelijker. Na twee keer goed wordt hij moeilijker. Zo vinden we jouw niveau.</p>
   <ul class="lijst"><li>Het duurt ongeveer 20 minuten.</li><li>Uitleg krijg je pas later, bij het oefenen.</li><li>Kies steeds <b>Zeker (!)</b> of <b>Twijfel (?)</b>. Wees eerlijk. Een goed antwoord met twijfel telt maar half.</li><li>Lees elke vraag rustig. Met 🔊 Lees voor hoor je de vraag.</li></ul></div></div>`;
},
home(){
  if(!S.niv) return SCHERMEN.instapIntro();
  const n=S.niv, N=NIVEAUS[n-1]; const totaal=nivB(n);
  const due=fbDue().length, open=fbOpen().length, zf=fbOpen().filter(([k,f])=>f.zf).length;
  const omlaagNu = S.omlaagMelding; if(omlaagNu){ S.omlaagMelding=false; bewaar(false) }
  const domKaart=d=>{ const b=domB(n,d.id), st=domStatus(n,d.id), med=medaille(b), ap=aandachtspunten(n,d.id);
    return `<div class="domkaart" style="--k:${d.k}"><div class="dkkop"><h3>${esc(d.naam)} <span>${b}%</span></h3>${med?`<span class="med" title="${med.n}">${med.e}</span>`:''}</div>
      <div class="dkbody">${donutSvg(b,d.k)}<div><small class="ap">Aandachtspunten</small>${ap.length?`<ul class="aplijst">${ap.map(x=>`<li><button onclick="startOefen({modus:'sub',dom:'${d.id}',sub:'${x.s.id}'})">${esc(x.s.naam)}</button></li>`).join('')}</ul>`:`<p class="zacht klein">${st==='beheerst'?'Dit domein is beheerst.':'Geen: alles staat op zilver.'}</p>`}
      ${st==='check'?`<span class="status check">${klaarTekst(n)}</span>`:st==='herkansing'?'<span class="status herk">Terug naar oefenen</span>':''}</div></div>
      <div class="dkvoet"><button class="knop klein" style="background:color-mix(in srgb,${d.k} 70%,#000)" onclick="go('domein',{dom:'${d.id}'})">Bekijk je voortgang</button><button class="knop zacht klein" onclick="startOefen({modus:'domein',dom:'${d.id}'})">Oefen</button></div></div>` };
  const toets = S.diplomas[n] ? `<p>Je hebt de niveautoets van Niveau ${n} gehaald. 🎓</p>` :
    (klaarVoorToets(n)&&toetsOpSlot()) ? `<p>Alle onderdelen staan op 80% of hoger.</p>` :
    toetsOpen(n) ? `<p>Alle onderdelen staan op 80% of hoger. Je mag de niveautoets van Niveau ${n} maken.</p><button class="knop vol" onclick="go('toetsIntro',{niv:${n}})">Start de niveautoets</button>` :
    `<p class="zacht klein">De niveautoets van Niveau ${n} gaat open als alle zes onderdelen op 80% staan.${toetsOpSlot()?' Daarna zet je juf of meester hem open.':''}</p>${DOMEINEN.map(d=>`<div class="minirij"><span>${d.kort}</span>${balk(domB(n,d.id),d.k)}<b>${domB(n,d.id)}%</b></div>`).join('')}`;
  return `<section class="foto niveaukop" style="${foto('start',1800)}"><div class="in">
     <div><span class="eyebrow">Niveau ${n} · ${esc(N.ref)}</span><h1>${esc(N.titel)}</h1><p>${esc(N.sub)}</p>
     <div class="ladder">${NIVEAUS.map(x=>`<span class="${x.n<n||S.diplomas[x.n]?'af':x.n===n?'nu':''}" title="Niveau ${x.n}">${S.diplomas[x.n]?'✓':x.n}</span>`).join('')}</div></div>
     <button class="knop groot" onclick="startOefen({modus:'slim'})">Verder oefenen</button></div></section>
   <div class="wrap">
   ${omlaagNu?`<div class="kaart melden"><b>We zijn een niveau teruggegaan.</b> De laatste opgaven op Niveau ${n+1} gingen nog lastig. Op Niveau ${n} maak je de basis eerst sterker. Haal de niveautoets van Niveau ${n} en je gaat weer omhoog.</div>`:''}
   ${klasGekoppeld(S)&&NIV_OPEN<9&&!S.voGezien?`<div class="kaart melden"><b>Digitaal op Niveau gaat nu tot en met groep 8.</b> De stof van de middelbare school komt later. Je oefent nu de basis. <button class="knop zacht klein" onclick="S.voGezien=true;bewaar();go('home')">Oké</button></div>`:''}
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
      ${weekKaart(`<h4 class="groeitoetskop">Jouw niveautoets</h4>${toets}`)}
      <div class="kaart"><h3 class="kaartkop">Verder werken</h3>
        <button class="verder" onclick="startOefen({modus:'slim'})"><b>Slim oefenen</b><small>10 opgaven, precies op wat je nodig hebt</small><span>›</span></button>
        <button class="verder" onclick="startFit()"><b>Begrippenflits · 2 minuten</b><small>Begrippen vlot en foutloos herkennen${S.fit?` · record ${S.fit.best}`:''}</small><span>›</span></button>
        ${due?`<button class="verder rood" onclick="startOefen({modus:'fouten'})"><b>Herhaal je fouten (${due})</b><small>${zf?zf+' keer "Zeker én fout": die eerst':'Ze komen terug tot je ze 2× goed hebt'}</small><span>›</span></button>`:''}
      </div>
      ${planningKaart()}
      <div class="kaart"><h3 class="kaartkop">Foutenbank</h3><p class="klein" style="margin:0 0 10px">${open?`${open} onderdelen staan nog open${zf?`, waarvan ${zf} "Zeker én fout"`:''}.`:'Je foutenbank is leeg. Netjes!'}</p><button class="knop zacht klein vol" onclick="go('fouten')">Bekijk foutenbank</button></div>
      <div class="kaart"><h3 class="kaartkop">Badges</h3><div class="badges">${BADGES.filter(b=>!b.oud||S.badges.includes(b.id)).map(b=>`<span class="${S.badges.includes(b.id)?'':'nee'}" title="${esc(b.naam+': '+b.uit)}">${b.e}</span>`).join('')}</div></div>
    </aside></div></div>${VOET()}`;
},
domein(p){
  const d=DOM[p.dom]; const n=p.niv||S.niv; const subs=SUBDOMEINEN[p.dom]; const b=domB(n,p.dom);
  const todo=subs.map(s=>{ const lds=ldsVan(n,p.dom,s.id); if(!lds.length) return '';
    return `<div class="todo ${p.sub===s.id?'uit':''}"><h4>${esc(s.naam)} <span>${subB(n,p.dom,s.id)}%</span></h4>${lds.map(l=>{ const x=ldS(l.id); const fase=x.tr===0?'Nog niet gestart':x.b>=DREMPEL?'Beheerst':['','Fase 1 · voorbeeld','Fase 2 · invulsom','Fase 3 · zelf doen'][x.tr];
      return `<button class="todoitem" onclick="startOefen({modus:'ld',ld:'${l.id}',niv:${n}})"><span class="vink ${x.b>=DREMPEL?'ja':x.n?'half':''}">${x.b>=DREMPEL?'✓':''}</span><span><b>${esc(l.naam)}</b><small>${fase}${x.n?` · ${Math.round(x.b)}%`:''}${x.hd?` · 📅 herhalen ${wanneerTekst(x.hd)}`:''}</small></span>${S.fb[l.id]&&!S.fb[l.id].opgelost?'<em title="In je foutenbank">!</em>':''}</button>` }).join('')}</div>` }).join('');
  const nivKeuze=`<div class="nivkeuze">${NIVEAUS.map(x=>`<button class="${x.n===n?'aan':''}" ${x.n>S.niv?'disabled':''} onclick="go('domein',{dom:'${p.dom}',niv:${x.n}})">${x.n}</button>`).join('')}</div>`;
  return `<section class="foto paginakop" style="${foto(p.dom)};border-radius:0;min-height:230px"><div class="wrap" style="width:100%;padding-bottom:0"><button class="terug" onclick="go('home')">← Dashboard</button><span class="eyebrow" style="color:${d.k};display:block;margin-top:10px">Niveau ${n} · ${b}%</span><h1>${esc(d.naam)}</h1></div></section>
   <div class="wrap"><div class="domlayout">
    <div class="kaart wielkaart"><div class="wielkop"><h3 class="kaartkop">Jouw voortgang per onderdeel</h3>${nivKeuze}</div>${wielSvg(p.dom,n)}
      <div class="wiellegenda"><span><i style="background:${d.k}"></i>beheerst (80%+)</span><span><i style="background:${d.k};opacity:.62"></i>op weg (50%+)</span><span><i style="background:${d.k};opacity:.32"></i>gestart</span><span><i style="background:var(--ring-leeg)"></i>nog niet gestart</span></div>
      <p class="zacht klein mid">Binnen is Niveau 1, buiten Niveau ${NIVEAUS.length}. Tik op een vakje om dat onderdeel en niveau te bekijken.</p>
      <div class="voet" style="justify-content:center"><button class="knop" style="background:color-mix(in srgb,${d.k} 70%,#000)" onclick="startOefen({modus:'domein',dom:'${p.dom}',niv:${n}})">Oefen ${esc(d.naam.toLowerCase())}${n!==S.niv?' (Niveau '+n+')':''}</button></div></div>
    <aside class="kaart todokaart"><h3 class="kaartkop">To do · Niveau ${n}</h3>${todo||'<p class="zacht">Geen onderdelen op dit niveau.</p>'}</aside>
   </div></div>${VOET()}`;
},
niveaus(){
  return `<section class="foto paginakop" style="${foto('niveaus')};border-radius:0;min-height:210px"><div class="wrap" style="width:100%;padding-bottom:0"><span class="eyebrow" style="color:var(--acc)">Jouw route</span><h1>Niveau 1 tot en met ${NIVEAUS.length}</h1></div></section>
   <div class="wrap">${instapNivKaart()}<div class="levels">${NIVEAUS.map(x=>{ const dicht=x.n>S.niv; const b=dicht?0:nivB(x.n); const dip=S.diplomas[x.n];
    return `<div class="levelkaart ${dicht?'dicht':''}"><div class="boven"><span>Niveau ${x.n} · ${esc(x.ref)}</span><span>${dip?'🎓':x.n===S.niv?'📍':dicht?'🔒':''}</span></div><h3>${esc(x.titel)}</h3><p>${esc(x.sub)}</p>
     ${dicht?'':`${DOMEINEN.map(d=>`<div class="minirij"><span>${d.kort}</span>${balk(domB(x.n,d.id),d.k)}<b>${domB(x.n,d.id)}%</b></div>`).join('')}`}
     <div class="onder">${dicht?'<span class="zacht">Haal eerst de toets van het niveau ervoor</span>':`<button class="knop zacht klein" onclick="startOefen({modus:'slim',niv:${x.n}})">Oefen dit niveau</button>`}${dip?`<span class="zacht">${dip.score}%</span>`:''}</div></div>` }).join('')}</div>
   <p class="zacht" style="margin-top:20px">Niveau 1 tot en met 6 horen bij groep 3 tot en met 8. Niveau 6 is het eindniveau van de basisschool. ${NIV_OPEN>6?'Niveau 7, 8 en 9 horen bij klas 1, 2 en 3.':''} Jouw doel: Niveau ${doelNiveau(S.klas)}.</p></div>${VOET()}`;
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
  return `<div class="wrap" style="max-width:560px"><div class="kaart"><span class="eyebrow" style="color:var(--knop)">${S.opnTest?'Gratis instaptoets':S.demo?'Demo':'Nieuw in Digitaal op Niveau'}</span><h2 style="margin-top:6px">In welke groep zit je?</h2>
   <p>${S.demo?'Dan begin je op het niveau dat bij je groep past.':'Digitaal op Niveau is er voor groep 3 tot en met 8. Kies je groep. Je voortgang blijft gewoon bewaard.'}${NIV_OPEN<9?' Zit je al op de middelbare school? Kies dan groep 8.':''}</p>${klasSelect('kKlas',S.klas)}
   <div class="voet"><button class="knop vol" onclick="kiesKlas()">Opslaan</button></div></div></div>`;
},
account(){
  return `<div class="wrap smal"><h1>Account</h1>${typeof schoolAccountHtml==='function'?schoolAccountHtml():''}<div class="kaart">
   ${S.gezin?`<p><b>${esc(S.naam)}</b> · ${esc(S.klas)} · thuis met ouderaccount</p>
   <p class="klein zacht">Naam en groep past je ouder aan in <a href="${esc(GEZIN.portaal)}" target="_blank" rel="noopener">het ouderportaal</a>.${S.toegang&&S.toegang.tot?' Abonnement loopt tot '+datumKort(S.toegang.tot)+'.':''}</p>`:
   `<p><b>${esc(S.naam)}</b> · ${esc(S.klas)} · <a href="#" onclick="go('klasKiezen');return false">groep wijzigen</a></p>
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
function startOefen(ctx,vormenVan){   // vormenVan: de laatste vormen van de vorige ronde (Slimme Start: nooit 3x meerkeuze over de rondegrens)
  ctx=Object.assign({niv:ctx.niv||S.niv},ctx);
  const titel = ctx.opdracht?'Opdracht van je docent': ctx.modus==='fouten'?'Herhaal je fouten': ctx.modus==='herhaal'?'Herhaalmomenten': ctx.modus==='ld'?LD[ctx.ld].naam : ctx.modus==='tijdvak'?'Thema: '+THEMAS[ctx.tv-1].naam : ctx.modus==='sub'?subVan(ctx.dom,ctx.sub).naam : ctx.modus==='domein'?DOM[ctx.dom].naam : 'Slim oefenen'+(ctx.niv<S.niv?' · Niveau '+ctx.niv:'');
  SES={soort:'oefen',ctx,titel,n:ctx.modus==='fouten'?Math.min(10,Math.max(1,fbOpen().length)):ctx.modus==='herhaal'?Math.min(10,Math.max(1,herhaalNu())):ctx.n||10,i:0,res:[],recent:[],vormen:(vormenVan||[]).slice(-2),start:{b:DOMEINEN.map(d=>domB(ctx.niv,d.id)),ld:{}}};
  volgendeItem();
}
// zoekt een vraag die nog niet geweest is: eerst op dit niveau, bij de slimme ronde en een thema daarna ook lager, binnen het gekozen domein, onderdeel of thema
function vrijItem(ctx,tw){ const niv=ctx.niv||S.niv, kort=(SES.recent||[]).slice(-2);
  const kan=LDS.filter(l=>l.niv<=niv&&l.niv>=(['slim','tijdvak'].includes(ctx.modus)?niv-2:niv)&&!l.oefen&&(!ctx.dom||l.dom===ctx.dom)&&(!ctx.sub||l.sub===ctx.sub)&&(ctx.modus!=='tijdvak'||l.tv===ctx.tv)&&!kort.includes(l.id));
  for(const l of shuffle(kan).sort((a,b)=>b.niv-a.niv)){ let x=null; try{ x=itemVoor(l.id) }catch(e){} for(let k=0;k<4&&x&&tw(x);k++){ try{ x=itemVoor(l.id) }catch(e){} } if(x&&!tw(x)) return x }
  return null }
function volgendeItem(){
  if(SES.i>=SES.n) return eindeSessie();
  if(SES.soort==='oefen'&&typeof opnSlimVoorbij==='function'&&opnSlimVoorbij(SES)) return eindeSessie();   /* Slimme Start: tijd om, de ronde stopt na de vraag van nu */
  let it;
  if(SES.soort==='oefen'){ if(SES.noodrem&&(SES.ctx.modus!=='ld'||(SES.sindsTussen==null?99:SES.sindsTussen)>=2)){ const ld=SES.noodrem; SES.noodrem=null; for(let p=0;p<4&&!it;p++){ let x=succesItem(SES.ctx,ld); if(x&&SES.ctx.modus==='ld'&&x.vorm==='mc') x=andereVorm(x); if(x&&!rondeTweeling(x)) it=x } }   /* bij één leerdoel is de succesvraag een tussenvraag: dan geen meerkeuze */   // ook de succesvraag niet als tweeling (keuring 16 C4)
    if(!it){ const gehad=[].concat(...(SES.tw||[])), tw=x=>x&&tweelingSleutels(x).some(k=>gehad.includes(k));   // tweelingvragen: dezelfde vraag niet twee keer in een ronde
      for(let p=0;p<6;p++){ it=geenTweeling(volgende(Object.assign({},SES.ctx,{recent:SES.recent})),gehad); if(!tw(it)) break }
      if(tw(it)&&SES.ctx.modus!=='ld'){ for(let p=0;p<6;p++){ const x=geenTweeling(volgende(Object.assign({},SES.ctx,{recent:SES.recent.concat([it.ld,it.ld,it.ld])})),gehad); if(!tw(x)){ it=x; break } } }   /* nog steeds een tweeling: een ander leerdoel */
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
  const herst = i => !!(SES.herst&&SES.herst.includes(i));   // gestreept groen: fout, daarna de spiegelvraag goed (strepen, dus ook zonder kleur te zien)
  const dicht = SES.soort!=='oefen';   // toets, instaptoets, meting: pas bij de uitslag goed of fout (Sander 28-12: blauwe streepjes)
  const dots = `<div class="voortgang${dicht?' dicht':''}">${Array.from({length:SES.n},(_,i)=>`<i class="${i<SES.res.length?(dicht?'b':SES.res[i]?'g':herst(i)?'h':'f'):i===SES.i?'nu':''}"${i<SES.res.length?` title="${dicht?'gemaakt':SES.res[i]?'goed':herst(i)?'hersteld':'nog fout'}"`:''}></i>`).join('')}</div>`
    + (SES.soort==='oefen'&&SES.res.some(x=>!x)?`<div class="voortgang-uitleg" aria-hidden="true"><span><i class="g"></i>goed</span><span><i class="h"></i>hersteld</span><span><i class="f"></i>nog fout</span></div>`:'');
  const label = it.tussen&&it.bron!=='spiegel'&&it.bron!=='succes'?'Even iets anders, daarna weer verder met je onderdeel':it.bron==='spiegel'?'Spiegelvraag · zelfde regel, andere opgave':it.bron==='succes'?'Even iets wat je al goed kunt':it.bron==='herhaal'?'Uit je foutenbank':it.bron==='onderhoud'?'Herhaalmoment · haal op wat je al kon':vormLabel(it);
  const fase = SES.soort==='oefen'&&it.bron!=='spiegel'&&it.bron!=='succes'&&it.bron!=='herhaal'&&it.bron!=='onderhoud'?(it.trede===1?'Fase 1':it.trede===2?'Fase 2':'Fase 3'):'';
  const tk = regelkaartKnop(it);
  const knoppen = (it.vorm==='faded1'||it.vorm==='v3') ? `<button class="knop" id="kCheck" onclick="indienen(null)">Controleer</button>`
     : `<button class="knop zekerknop" onclick="indienen(true)" title="Ik weet het zeker"><b>!</b> Zeker</button><button class="knop gokknop" onclick="indienen(false)" title="Ik twijfel"><b>?</b> Twijfel</button>`;
  return `<div class="wrap" id="qz"><div class="top"><button class="terug" onclick="stopSessie()">← Stoppen</button><h1>${esc(SES.titel)}</h1>${SES.soort==='instap'?`<span class="chip">Niveau ${it.niv}</span>`:''}${SES.soort==='toets'?`<span class="chip">Vraag ${SES.i+1} van ${SES.n}</span>`:''}</div>${dots}
   <div class="kaart" style="--k:${d.k}"><div class="qkop"><span class="eyebrow" style="color:${d.k}">${esc(d.naam)} · ${esc(subVan(it.dom,it.sub).naam)}</span><span class="zacht klein">${esc(label)}${fase?' · '+fase:''}</span><button class="rmknop" onclick="voorlezen()" title="Lees de opgave voor">🔊 Lees voor</button>${tk}</div>
   <div id="qbody">${modelSteun(it)}${itemHtml(it)}</div>${twijfelUitleg(it)}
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
// Enter is geen keuze: de leerling kiest zelf Zeker of Twijfel (anders klopt "Zeker én fout" niet)
function enterGedrukt(){
  if(!Q||Q.klaar) return; if(Q.it.vorm==='faded1'||Q.it.vorm==='v3') return indienen(null);
  const k=$$('.zekerknop,.gokknop'); k.forEach(b=>{ b.classList.toggle('pols',false); void b.offsetWidth; b.classList.add('pols') }); if(k[0]) k[0].focus();
  melding('Kies <b>! Zeker</b> of <b>? Twijfel</b>.',2500);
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
  if(Q.hint){ res.metHint=true; res.zeker1=Q.hint.zeker; if(Q.hint.vorm) res.woordvorm=true }   // woordvorm: betekenis was al goed
  if(Q.hint&&Q.hint.vorm&&!res.goed&&res.mis==='woordvorm'){ res.zeker=null; res.vormWeer=true }   // weer een woordvorm: het woord kent het kind, dus geen zekere fout; de vorm komt nog één keer terug (melding Engels 28-12, keuring 16)
  // Hintladder (oefenen, open vraag): bij de eerste fout eerst een hint en nog één poging, pas daarna de uitwerking.
  if(!res.goed&&!Q.hint&&(hintMogelijk(it)||bijnaVorm(it,res))){ if(bijnaVorm(it,res)) res.zeker=null; return toonHint(it,res) }   // andere woordvorm: telt niet als zekere fout
  // verbetervraag: na een tweede foute verbetering kiest het kind uit drie verbeteringen (de eerste poging telt; 27-12)
  if(!res.goed&&it.vorm==='sab'&&Q.hint&&Q.sabStapGoed&&!Q.sabKeuze&&SES&&SES.soort==='oefen'&&it.sab) return sabKiesDrie(it,res);
  indienenRest(it,res);
}
function indienenRest(it,res){
  $$('#qbody input,#qbody select,#qbody textarea').forEach(x=>x.disabled=true);
  if(it.vorm==='sab'&&res.goed) S.sabGoed=(S.sabGoed||0)+1;
  try{ if(!Q.hint) itemEvent(it,res) }catch(e){}   // na een hint geen tweede event: de eerste poging ging al als item mee (toonHint)
  if(SES.soort==='instap') return instapAntwoord(res);
  if(SES.soort==='toets'){ SES.res.push(res.goed); SES.antw.push({it,res}); SES.i++; return volgendeItem() }
  // oefenen: verwerken + feedback
  onthoudBegin(it); verwerk(it,res);
  // hersteld-balkje (27-12): onthoud waar een fout in het balkje staat; een goede spiegelvraag maakt dat streepje 'hersteld'.
  // De eerste poging blijft tellen (SES.res, uitslag, leereffect); alleen de kleur van het streepje verandert.
  if(it.bron!=='spiegel'){ if(!it.tussen){ SES.res.push(res.goed); if(!res.goed) (SES.foutI=SES.foutI||{})[it.key]=SES.res.length-1 } SES.recent.push(it.ld) }
  else if(res.goed&&SES.foutI&&Q.vorigeFout!=null&&SES.foutI[Q.vorigeFout]!=null) (SES.herst=SES.herst||[]).push(SES.foutI[Q.vorigeFout]);
  toonFeedback(it,res);
}
// ---------- hintladder ----------
// Stap 1: een hint (de denkfout die bij het antwoord past, of de eerste stap van de uitwerking zonder uitkomst) en nog één
// poging. Stap 2 (weer fout): de gewone feedback met model en uitwerking. Goed na een hint telt als invulsom en de
// opgave komt terug in de foutenbank. De itemanalyse gebruikt alleen de eerste poging.
function hintMogelijk(it){ if(it.vorm==='sab') return !!(SES&&SES.soort==='oefen'&&Q&&Q.sabStapGoed&&it.bron!=='spiegel');   // verbetervraag: goede zin gekozen, verbetering nog niet goed: nog één poging (27-12)
  const ld=LD[it.ld]; return SES&&SES.soort==='oefen'&&it.vorm==='open'&&it.trede===3&&it.bron!=='spiegel'&&!!ld.stappen }
// Bijna goed: het goede woord in een andere vorm (fouten-regel met tag 'woordvorm', bijv. Engels winning/win). Nog één poging,
// zonder 'bekende denkfout' en niet als zekere fout (melding Engels 27-12).
function bijnaVorm(it,res){ return !!(res&&res.mis==='woordvorm'&&res.fb&&SES&&SES.soort==='oefen'&&it.vorm==='open'&&it.bron!=='spiegel') }
// verbetering die alleen 'niet' of 'geen' toevoegt aan het foute stuk ('CO2 maakt de aarde niet kouder'): klopt, maar is niet precies (keuring 16 r4)
function sabAlleenNiet(sb,res){   // keuring 16 r5/r6: hint alleen bij precies één niet/geen direct vóór het foute stuk (niet na een lidwoord), of bij alleen 'niet <stuk>'
  if(!sb||!sb.stuk||sb.stuk.fout==null||typeof sabWoorden!=='function') return false;
  const lc=w=>w.toLowerCase(), g=String(res&&res.gegeven||'').replace(/^\s*zin\s+\d+\s*:\s*/i,'');   // in de app staat er 'zin 2: ' voor
  const T=sabWoorden(g).map(lc), F=sabWoorden(sb.fw).map(lc), S=sabWoorden(sb.stuk.fout).map(lc), s=sabWoorden(sb.stuk.voor).length, k=S.length;
  if(!k) return false; const niet=w=>w==='niet'||w==='geen';
  if(T.length===k+1&&niet(T[0])&&T.slice(1).join(' ')===S.join(' ')) return true;   // alleen het zinsdeel: 'niet kouder'
  if(T.length!==F.length+1||!niet(T[s])||['de','het','een',"'n",'the','a','an'].includes(F[s-1])) return false;
  return T.slice(0,s).join(' ')===F.slice(0,s).join(' ')&&T.slice(s+1).join(' ')===F.slice(s).join(' ') }
function hintTekst(it,res){
  if(it.vorm==='sab'){ const sb=it.sab;   // keuring 16 K3/K4: in Taal en Engels gaat het om de vorm van het woord; groep 3-4 kort
    if((it.niv||9)<=2) return `<p>Goed gezien. Lees de zin nog eens.</p>`;
    return `<p>Goed gezien: zin ${sb.fout+1} is fout. Maar je ${sabEigen(sb)?'antwoord':'verbetering'} klopt nog niet. ${typeof sabRuim==='function'||sabEigen(sb)?(sabAlleenNiet(sb,res)?'Je zin klopt, maar maak hem precies: wat is er wél zo?':'Lees de zin nog eens: wat is er niet waar?'):/^herschrijf\b/i.test(String(sb.vraag||''))?'Lees de zin nog eens: wat kan er beter?':'Kijk nog eens goed naar de spelling of de vorm van het woord.'}</p>` }
  const ld=LD[it.ld];
  if(res.fb&&res.mis&&res.mis!=='eenheid'&&res.mis!=='woordvorm') return `<p><b>Je antwoord past bij een bekende denkfout.</b> ${res.fb}</p>`;
  if(res.fb) return `<p>${res.fb}</p>`;
  let st=[]; try{ st=ld.stappen(it.v) }catch(e){}
  const eerste=st.find(x=>x&&x[0]); if(!eerste) return '';
  return `<p><b>Hint · begin zo:</b> ${String(eerste[0]).replace(/\{\?\}/,'…')}</p>`;
}
function toonHint(it,res){
  try{ itemEvent(it,res) }catch(e){}
  Q.hint={zeker:res.zeker,gegeven:res.gegeven,vorm:res.mis==='woordvorm'}; Q.klaar=false;
  const h=hintTekst(it,res)||'<p>Lees de vraag nog eens rustig. Welke regel hoort hierbij?</p>';
  $('#qfb').innerHTML=`<div class="fb hint" role="status"><b>${Q.hint.vorm?'Bijna! Probeer het nog één keer.':'Nog niet goed. Probeer het nog één keer.'}</b>${h}</div>`;
  const a=$('#antw'); if(a){ a.value=''; a.focus() }
  try{ woordenMarkeren($('#qfb')) }catch(e){}
}
const goedUitlegHtml = (it,kl) => { const u=it.vorm!=='sab'&&LD[it.ld].goedUitleg?LD[it.ld].goedUitleg(it.v,it):''; return u?`<p${kl}>${u}</p>`:'' };
function toonFeedback(it,res){
  const fb=$('#qfb'), kn=$('#qknoppen');
  if(res.goed){
    const extra = res.woordvorm&&res.goed?'Goed! Nu klopt de vorm ook.':res.metHint?'Goed! Met de hint lukte het. Deze opgave komt later nog eens terug, dan zonder hint.': it.bron==='spiegel'?'Het kwartje is gevallen. 👍': it.vorm==='faded1'?(jongVoorbeeld(it.ld)&&ldS(it.ld).t1r?'Goed zo. Nog één voorbeeld, dan jij.':'Precies. Nu ga je het zelf proberen.'): res.zeker===false?'Goed! Je gokte, maar het klopte. Volgende keer durf je vast "Zeker".':it.niv<=4?['Goed zo! ⭐','Knap gedaan! 🌟','Top, helemaal goed! ⭐'][Math.floor(Math.random()*3)]:'Goed!';
    const ot=res.spelling&&it.vorm==='open'&&!!it.antw&&SES&&SES.soort==='oefen'&&typeof overtikToon==='function';   // spelfout bij een begrip: eerst overtikken (27-12)
    if(ot) res.fb='';
    fb.innerHTML=`<div class="fb goed"><b>${ot?'Goed!':extra}</b>${res.fb&&it.vorm==='sab'?`<p>${res.fb}</p>`:''}${goedUitlegHtml(it,' class="klein"')}${herhaalInfo(it,res)}${uitwerkingHtml(it)?`<details><summary>Bekijk de uitwerking</summary>${uitwerkingHtml(it)}</details>`:''}</div>`;
    kn.innerHTML=`<button class="knop" onclick="naVraag()">Volgende →</button>`;
    if(ot){ kn.innerHTML=''; overtikToon(fb.querySelector('.fb.goed')||fb,it,res,()=>{ kn.innerHTML=`<button class="knop" onclick="naVraag()">Volgende →</button>`; const v=kn.querySelector('button'); if(v) v.focus() }) }
  } else {
    const zf=res.zeker===true&&it.bron!=='spiegel'&&!(Q&&Q.sabKozenGoed)?`<p class="zf">Je was zeker, maar het was fout. Juist deze vraag komt extra vaak terug.</p>`:'';
    fb.innerHTML=`<div class="fb fout"><b>${Q&&Q.sabKozenGoed?'Goed gekozen.':'Nog niet goed.'}</b>${res.fb?`<p>${res.fb}</p>`:''}${!['sab','faded1','koppel','volgorde'].includes(it.vorm)&&res.juist?`<p>Het goede antwoord is <b>${esc(res.juist)}</b>${/[.?!]$/.test(res.juist)?'':'.'}</p>`:''}${goedUitlegHtml(it,'')}${zf}${herhaalInfo(it,res)}</div>
      ${andersHtml(it)||uitwerkingHtml(it)?`<div class="anders"><span class="eyebrow" style="color:var(--knop)">Andere uitleg</span>${andersHtml(it)}${uitwerkingHtml(it)?`<details ${it.vorm==='faded1'?'':'open'}><summary>Uitwerking stap voor stap</summary>${uitwerkingHtml(it)}</details>`:''}</div>`:''}`;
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
  fb.setAttribute('tabindex','-1'); fb.classList.add('schermfocus'); try{ fb.focus({preventScroll:true}) }catch(e){}   // Zeker en Twijfel zijn weg: anders valt de focus terug naar het begin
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
  const lager=niv<S.niv&&!['herhaal','fouten'].includes(SES.ctx.modus);   // zelf een lager niveau gekozen: de knop blijft op dat niveau (Sander 28-12)
  const open=toetsOpen(S.niv);
  go('uitslag',{html:`<div class="wrap smal"><div class="kaart mid"><div class="groot">${g/n>=.8?'🚀':g/n>=.5?'💪':'🧠'}</div><h2 style="margin-top:0">${g} van de ${n} goed</h2>
    <p class="zacht">${g/n>=.8?'Sterk gewerkt!':g/n>=.5?'Goed bezig. De fouten komen later terug in je foutenbank.':'Lastige ronde. Juist hiervan leer je het meest: je fouten komen terug met uitleg.'}</p>
    ${SES.alGehad?'<p class="zacht">Je hebt alle vragen van dit onderdeel gehad. Kies een ander onderdeel of oefen later nog eens.</p>':''}
    ${rijen?`<div style="text-align:left;margin:18px 0">${rijen}</div>`:''}
    ${ditKunJeNuHtml()}
    ${SES.ctx.les?lesNaOefenHtml(SES.ctx.les):''}
    ${open?`<div class="kaart melden"><b>Alle domeinen staan op 80% of meer.</b> Je mag de niveautoets van Niveau ${S.niv} maken.</div>`:''}
    <div class="voet" style="justify-content:center"><button class="knop zacht" onclick="go('home')">Naar dashboard</button>${open&&!lager?`<button class="knop" onclick="go('toetsIntro',{niv:${S.niv}})">Naar de niveautoets</button>`:`<button class="knop" onclick="startOefen(SES.ctx)">Nog een ronde${lager?' op Niveau '+niv:''}</button>`}</div></div></div>`});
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
  if(!KLASSEN.includes(S.klas)&&!klasGekoppeld(S)) return go('klasKiezen');
  if(!S.niv) return go('instapIntro');
  go('home'); planSync(1500); setTimeout(()=>{ try{ haalSjablonen() }catch(e){} },2500);
}

// Rustige modus (dyslexie, prikkelgevoelig): meer ruimte, rustiger beeld, geen bewegingen, 50% extra tijd bij oefentoetsen.
function zetRustig(aan){ S.rustig=aan; bewaar(false); document.body.classList.toggle('rustig',aan); melding(aan?'Rustige modus staat aan.':'Rustige modus staat uit.'); if(scherm==='account') go('account') }
// ---------- verbetervraag: kiezen uit drie (27-12) ----------
// Na twee foute verbeteringen kiest het kind uit drie: de goede verbetering, het foute stuk zelf en een goede verbetering uit een andere
// vraag van hetzelfde leerdoel (die hier niet past). Zo blijft het een denkvraag, zonder dat het kind op de formulering vastloopt.
// Het telt als fout (de eerste poging telt); daarna de gewone feedback met het goede antwoord en een spiegelvraag.
function sabKiesDrie(it,res){
  Q.sabKeuze=true; const sb=it.sab, kaal=t=>zonderHtml(String(t||'')).trim(), juist=kaal(sb.juist), fout=kaal(sb.stuk?sb.stuk.fout:sb.fw);
  /* keuring 16 K1 (27-12): een derde keuze ook uit andere leerdoelen met een verbetervraag, eerst uit hetzelfde onderwerp.
     Verschillen het goede en het foute antwoord alleen in hoofdletters (saturday/Saturday), dan hoofdlettergevoelig vergelijken. */
  const sleutel=normTekst(juist,{})===normTekst(fout,{})?(x=>String(x).trim()):(x=>normTekst(x,{})), alts=new Set((sb.alt||[]).map(x=>normTekst(kaal(x),{}))), eigen=sabEigen(sb), soort=x=>/^tijdvak\s*\d/i.test(x), kan=j=>j&&j.split(' ').length<=6&&soort(j)===soort(juist)&&sleutel(j)!==sleutel(juist)&&sleutel(j)!==sleutel(fout)&&normTekst(j,{})!==normTekst(juist,{})&&!alts.has(normTekst(j,{}));
  // bij een eigen vraag (bijv. tijdvak) is de foute zin zelf geen keuze: dan twee andere antwoorden (keuring 16 r2, Gesch K1)
  const andere=[]; let ander=''; const romp=String(it.ld).replace(/[.\-_]?[^.\-_]*$/,''), lds=[it.ld].concat(Object.keys(LD).filter(k=>k!==it.ld&&LD[k].sab).sort((a,b)=>b.startsWith(romp)-a.startsWith(romp)));
  for(const ld of lds.slice(0,25)){ for(let n=1;n<(ld===it.ld?12:3)&&!ander;n++){ try{ const x=maakItem(ld,{vorm:'sab',trede:3,seed:it.seed+n*7919}); const j=x.sab&&kaal(x.sab.juist); if(kan(j)&&!andere.some(y=>sleutel(y)===sleutel(j))){ andere.push(j); if(andere.length>=(eigen?2:1)) ander=j } }catch(e){} } if(ander) break }
  const opties=it.r.shuffle((eigen?[juist].concat(andere):[juist,fout,andere[0]]).filter((x,i,l)=>x&&l.findIndex(y=>sleutel(y)===sleutel(x))===i));
  $$('#qbody input,#qbody select,#qbody textarea').forEach(x=>x.disabled=true);
  $('#qfb').innerHTML=`<div class="fb hint" role="status"><b>Nog niet goed. Kies ${sabEigen(sb)?'het goede antwoord':'de goede verbetering'} voor zin ${sb.fout+1}:</b><div class="sabkies">${opties.map((o,i)=>`<button type="button" class="optie" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`;
  $('#qknoppen').innerHTML='';
  $$('.sabkies>.optie').forEach(b=>b.addEventListener('click',()=>{ if(Q.sabGekozen) return; Q.sabGekozen=true; const o=opties[+b.dataset.i], goed=o===juist;
    $$('.sabkies>.optie').forEach((x,i)=>{ x.disabled=true; if(opties[i]===juist) x.classList.add('goed'); else if(x===b) x.classList.add('fout') });
    Q.sabKozenGoed=goed;   // keuring 16 K2: na een goede keuze geen 'Nog niet goed' of 'klopt nog niet'
    res.fb=goed?`Deze vraag komt later terug. ${sb.uitleg||''}`:`Dat is niet ${sabEigen(sb)?'het goede antwoord':'de goede verbetering'}. ${sabEigen(sb)?'Het goede antwoord':'De goede verbetering'} is <b>${esc(juist)}</b>. ${sb.uitleg||''}`;
    setTimeout(()=>indienenRest(it,res),goed?700:1100) })) }
// Zeker en Twijfel (Sander 28-12): bij de allereerste vraag met deze knoppen staat één keer de uitleg erbij. Daarna hoort het kind hem bij voorlezen.
function twijfelUitleg(it){ if(it.vorm==='faded1'||it.vorm==='v3'||S.twijfelUitleg) return '';
  // pas onthouden als de knoppen echt in beeld staan; anders de uitleg weer weghalen (keuring 16)
  setTimeout(()=>{ const g=document.querySelector('.gokknop'); if(g&&g.offsetParent!==null){ S.twijfelUitleg=1; try{ bewaar() }catch(e){} } else { const p=document.querySelector('.twijfeluitleg'); if(p) p.remove() } },60);
  return '<p class="zacht klein nietlezen nietvoorlezen twijfeluitleg" style="margin-top:12px">Weet je het niet zeker? Kies dan <b>? Twijfel</b>.</p>' }
// alleen bij de eerste 3 vragen van een ronde, anders wordt het voorlezen lang en saai (keuring 16)
function twijfelVoorlees(){ return document.querySelector('.gokknop:not([disabled])')&&typeof SES!=='undefined'&&SES&&(SES.i||0)<3?' Weet je het niet zeker? Kies dan Twijfel.':'' }

// ===== Spelfout bij een begrip: goed rekenen, één keer goed overtikken, later nog eens terug (27-12, voorstel + keuring 16) =====
// Een open antwoord met één tikfout (tikfoutGoed in vraag.js) telt goed voor het begrip. Het kind ziet de foute letters gemarkeerd en
// tikt het woord één keer goed over voordat het verder kan ("copy, cover, compare"). Niveau 1-4 (groep 3-6): in vakjes, één per letter,
// zoals in Topo. Vanaf groep 7: het hele woord typen; gaat dat mis, dan alsnog vakjes. Bij een begrip van meer woorden alleen het foute
// woord. Komt de vraag later terug (bron herhaal): nooit vakjes, dan haalt het kind het woord zelf op. Gelijk in Burgerschap, N&T en Geschiedenis.
const otKaal = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const otZacht = t => otKaal(t).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
// plekken in het goede woord b die anders zijn dan in het getypte woord a (zelfde begin en eind eraf)
function otFoutPlekken(a, b) {
  const x = Array.from(otZacht(a)), y = Array.from(otZacht(b)); let p = 0, s = 0;
  while (p < x.length && p < y.length && x[p] === y[p]) p++;
  while (s < x.length - p && s < y.length - p && x[x.length - 1 - s] === y[y.length - 1 - s]) s++;
  const uit = []; for (let i = p; i < y.length - s; i++) uit.push(i);
  if (!uit.length) uit.push(Math.min(p, y.length - 1), Math.max(0, p - 1));   // een letter te veel getypt: de letters eromheen
  return uit;
}
// welk woord van het goede antwoord is anders? {voor, woord, na, fout}; lukt dat niet, dan het hele antwoord
function otDelen(gegeven, juist) {
  const wj = otKaal(juist).split(' '); let wg = otKaal(gegeven).split(' ');
  if (wg.length === wj.length + 1 && /^(de|het|een|'t)$/i.test(wg[0]) && !/^(de|het|een|'t)$/i.test(wj[0])) wg = wg.slice(1);
  if (wg.length === wj.length) {
    const d = wj.map((w, k) => otZacht(w) !== otZacht(wg[k]) ? k : -1).filter(k => k >= 0);
    if (d.length === 1) { const i = d[0]; return { voor: wj.slice(0, i).join(' '), woord: wj[i], na: wj.slice(i + 1).join(' '), fout: otFoutPlekken(wg[i], wj[i]) }; }
  }
  return { voor: '', woord: otKaal(juist), na: '', fout: otFoutPlekken(gegeven, juist) };
}
const otLetter = c => /[\p{L}\p{N}]/u.test(c);
function otMarkeer(woord, fout) { return Array.from(woord).map((c, i) => fout.includes(i) ? `<mark class="spelfout">${esc(c)}</mark>` : esc(c)).join(''); }
function overtikToon(doos, it, res, klaar) {
  const d = otDelen(res.gegeven, it.antw), herhaal = it.bron === 'herhaal';
  const heel = (d.voor ? esc(d.voor) + ' ' : '') + `<b>${otMarkeer(d.woord, d.fout)}</b>` + (d.na ? ' ' + esc(d.na) : '');
  // keuring 16 U1/U2/K4: 'Je kent het begrip!'; komt de vraag later terug, dan het goede woord pas laten zien na een fout; groep 3-4 kort
  const jong = (it.niv || 9) <= 2;
  doos.insertAdjacentHTML('beforeend', `<div class="overtik"><p><b>Je kent het begrip!</b> ${herhaal ? 'Alleen de spelling is net anders.' : jong ? heel : 'Alleen de spelling is net anders: ' + heel}</p><div class="otvak"></div></div>`);
  const alle = doos.querySelectorAll('.otvak'), vak = alle[alle.length - 1];
  const vakjes = () => otVakjes(vak, d.woord, klaar, jong);
  if (!herhaal && it.niv <= 4) return vakjes();
  vak.innerHTML = `<label class="klein" for="otin">Typ ${d.voor || d.na ? 'het woord' : 'het'} goed over:</label><div class="reken taalin"><input type="text" id="otin" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Typ ${esc(d.woord)} goed over"></div><button class="knop klein" type="button">Klaar</button><p class="otmelding klein" role="status"></p>`;
  const inp = vak.querySelector('#otin'), kn = vak.querySelector('button'), m = vak.querySelector('.otmelding');
  const kijk = () => {
    if (!inp.value.trim()) return;
    if (otZacht(inp.value) === otZacht(d.woord) && otKaal(inp.value).length === otKaal(d.woord).length) { inp.disabled = true; kn.remove(); m.textContent = 'Goed geschreven!'; return klaar(); }
    if (herhaal) { m.innerHTML = `Nog niet goed. Zo schrijf je het: ${heel}. Probeer het nog eens.`; inp.select(); return; }
    m.textContent = 'Nog niet goed. Typ het nu letter voor letter in de vakjes.'; setTimeout(vakjes, 900);
  };
  kn.addEventListener('click', kijk); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); kijk(); } });
  setTimeout(() => inp.focus(), 50);
}
// één vakje per letter; alleen de goede letter komt in het vakje (zoals de spellingsoefening in Topo)
function otVakjes(vak, woord, klaar, jong) {
  const tekens = Array.from(woord), basis = c => otZacht(c); let pos = 0;
  const volgende = () => { while (pos < tekens.length && !otLetter(tekens[pos])) pos++; };
  vak.innerHTML = `<p class="klein">${jong ? '<b>Typ het woord in de vakjes.</b>' : `<b>Schrijf het goed:</b> typ de ${tekens.filter(otLetter).length} letters in de vakjes.`}</p><div class="vakjes">` +
    tekens.map((c, i) => otLetter(c) ? `<span class="vakje" data-i="${i}"></span>` : `<span class="otvast">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('') +
    `<input class="otvakin" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Typ de letters van ${esc(woord)}"></div>`;
  const inp = vak.querySelector('.otvakin'), cel = i => vak.querySelector(`.vakje[data-i="${i}"]`);
  const teken = () => vak.querySelectorAll('.vakje').forEach(v => v.classList.toggle('nu', +v.dataset.i === pos));
  volgende(); teken();
  inp.addEventListener('input', () => {
    const typ = Array.from(inp.value); inp.value = '';
    for (const c of typ) {
      if (pos >= tekens.length) break; if (!otLetter(c)) continue;
      const v = cel(pos);
      if (basis(c) === basis(tekens[pos])) { v.textContent = tekens[pos]; v.classList.add('goed'); pos++; volgende(); }
      else { v.classList.remove('mis'); void v.offsetWidth; v.classList.add('mis'); break; }
    }
    teken();
    if (pos >= tekens.length) { inp.disabled = true; vak.querySelector('.vakjes').classList.add('klaar'); klaar(); }
  });
  setTimeout(() => inp.focus(), 50);
}

// ===== Thuis met ouderaccount (ouderabonnement) =====
// De ouder maakt op op-niveau.nl (account) een koppelcode. Op het apparaat van het kind vult het kind (of de ouder) die code in,
// of opent de link …/?koppel=ABCD-EFGH. Daarna slaat de app de voortgang op in de ouderomgeving (Supabase, EU) in plaats
// van in de Google Sheet. Het kind heeft geen e-mailadres of wachtwoord nodig.
// GEZIN.url = de ouderomgeving (Supabase-project Op Niveau, EU). Leeg maken = in de app niets meer van te zien.
const GEZIN = { url:(typeof window!=='undefined'&&window.GEZIN_URL)||'https://pgdnappzbdlukhtjpkhk.supabase.co', portaal:'https://op-niveau.nl/account.html' };
const GEZIN_APP = 'digitaal';   // product in het ouderplatform (Supabase)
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
// Digitaal staat op op-niveau.nl/digitaal/: het koekje met de koppelcode geldt alleen in die map, niet voor de rest van op-niveau.nl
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
// Aan zodra het adres een school noemt (?school=KU). De server weigert netjes als de school Digitaal (nog) niet gebruikt.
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
// een klein event naar de Sheet: goed/fout, Zeker/Twijfel, tijd, overgeslagen, en of de leerling sterk is.
// Code.gs telt alles op en zet sjablonen die slecht werken op "Geblokkeerd" (bv. bijna iedereen fout,
// vaak overgeslagen, of sterke leerlingen maken hem vaker fout dan zwakke). De app haalt die lijst op
// en biedt geblokkeerde sjablonen niet meer aan; sjablonen die goed werken krijgen vaker een beurt.
const SJ_KEY='diginiveau-sjablonen';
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
  if(it.proef&&typeof it.proef==='object'){ x.proef=it.proef; x.pi=it.pi?1:0 }   /* werkvormen meten: {vorm:'n'|'o'} en of dit de proefvorm was */
  return x;
}
// Werkvormen meten (besluit 25-12, keuring 16 en 19; r2 26-12): bij een leerdoel met een proef (ld.proef = vorm) komt een
// thuiskind in groep n (met de nieuwe vorm) of o (zonder). De groep komt uit de pseudoniem-id van het kind (S.id), dus op elk
// apparaat dezelfde en niets nieuws op het apparaat of de server. Per leerdoel en vorm onafhankelijk (murmur3-menging).
// School, pilot en demo doen niet mee: die krijgen altijd de gewone stof. Beide groepen krijgen volwaardige lesstof.
function proefGroep(ldId,vorm){
  if(!S||!S.id||!S.gezin||S.pilot||S.school||S.demo||S.demoAcc||(typeof demoModus!=='undefined'&&demoModus)) return '';
  let h=2166136261; for(const c of String(S.id)+'|'+vorm+'|'+ldId){ h^=c.charCodeAt(0); h=Math.imul(h,16777619)>>>0 }
  h^=h>>>16; h=Math.imul(h,0x85ebca6b)>>>0; h^=h>>>13; h=Math.imul(h,0xc2b2ae35)>>>0; h^=h>>>16;
  return (h>>>31)?'o':'n';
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
// Meldknop zonder koppeling (Sander 14-12-2026): voor elk kind en elke ouder, ook in de demo. Anoniem: geen account,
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
// Getypt antwoord bij een melding "Er zijn meer goede antwoorden" (Sander 25-12-2026; keuring 16 en privacy 19, ronde 3):
// een WITTE LIJST met alleen de woordenschat van DIT vak. Mee gaat alleen een antwoord van hooguit 2 woorden met alleen
// letters (na NFKC), waarvan elk woord in de lesstof van het vak staat, of een gewone vorm daarvan is (lampjes, katten,
// bomen, verdampt), of uit twee woorden van de lesstof bestaat (fietslampje). Woorden uit de vraag of de opties mogen
// ook. Een woord van de stoplijst (contact, social, school, familie, 'ik', 'mijn') of een telwoord mag alleen als het in
// de vraag of de opties staat. Een voornaam alleen als hij zelf in de lesstof staat (roos, merel), nooit via een
// vorm of samenstelling. Al het andere wordt null. De lijst per vak: meldwoorden.txt (gemaakt door
// tools/meldwoorden/maak.py in Rekenen). Opgeslagen in kleine letters. Letterlijk dezelfde regel in de app
// (src/kwaliteit.js) en op de server (_shared/regels.js). In beheer is een getypt antwoord pas te zien als het minstens
// 3 keer los gemeld is.
const MELD_GEGEVEN_MAX=30;
const MELD_TEL=/^(nul|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig|honderd|duizend|miljoen|zero|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)(de|ste|e|en|s)?$/;
function meldLijstUitTekst(t){
  const w={blok:new Set(),naam:new Set(),nl:new Set(),en:new Set(),groep:new Set()};let deel=null;
  for(const r of String(t).split('\n')){ if(r==='#blok'||r==='#naam'||r==='#nl'||r==='#en'||r==='#groep'){deel=w[r.slice(1)];continue} if(deel&&r&&r[0]!=='#') deel.add(r) }
  return w;
}
// de vormen van een getypt woord terug naar het woord uit de lesstof: lampjes -> lamp, katten -> kat, bomen -> boom,
// verdampt -> verdampen. Alleen gewone uitgangen; een meervoud op -s alleen na -el, -er, -en, -em of -je (tafels).
const MELD_AF=['etjes','etje','tjes','pjes','jes','tje','pje','je','en','e'], MELD_WW=['ten','den','te','de','t','d'], MELD_EN=['ies','es','ed','ing','s'];
function meldStammen(k,engels){
  const uit=new Set([k]);
  const stam=b=>{ uit.add(b);
    if(b.length>=4&&b[b.length-1]===b[b.length-2]) uit.add(b.slice(0,-1));
    const l=/[^aeiou][aeiou][^aeiou]$/.test(b)?b.slice(0,-2)+b[b.length-2]+b.slice(-2):null;
    for(const x of l?[b,l]:[b]){ uit.add(x); if(x.endsWith('v')) uit.add(x.slice(0,-1)+'f'); if(x.endsWith('z')) uit.add(x.slice(0,-1)+'s') } };
  for(const s of MELD_AF) if(k.endsWith(s)&&k.length-s.length>=3) stam(k.slice(0,-s.length));
  if(/(el|er|en|em|je)s$/.test(k)) uit.add(k.slice(0,-1));
  for(const s of MELD_WW) if(k.endsWith(s)&&k.length-s.length>=3){ const b=k.slice(0,-s.length); uit.add(b+'en'); if(b.endsWith('v')) uit.add(b.slice(0,-1)+'ven'); if(b.endsWith('z')) uit.add(b.slice(0,-1)+'zen') }
  if(k.length>=6&&k.startsWith('ge')) for(const s of ['t','d']) if(k.endsWith(s)) uit.add(k.slice(2,-1)+'en');
  if(engels) for(const s of MELD_EN) if(k.endsWith(s)&&k.length-s.length>=3){ const b=k.slice(0,-s.length); uit.add(b); if(s==='ies'||s==='ied') uit.add(b+'y'); if(s==='ed'||s==='ing') uit.add(b+'e') }
  return uit;
}
function meldGegeven(g,vraag,opties,w,engels){
  if(typeof g!=='string'||!w||!w.nl||!w.nl.size) return null;
  const n=g.normalize('NFKC');
  if(/[\p{C}\p{N}<>&@:\/]/u.test(n)) return null;
  const s=n.toLowerCase().replace(/\s+/g,' ').trim();
  if(s.length<2||s.length>MELD_GEGEVEN_MAX||!/^[a-zà-öø-ÿ' -]+$/.test(s)) return null;
  // ronde 5 (keuring 16, 25-12): één woord, eventueel met een lidwoord ervoor. Meer woorden alleen als die hele woordgroep
  // letterlijk zo een antwoord van dit vak is (tweede kamer, rode loper): een lijst van woordgroepen, niet per woord.
  // Zo kan een voornaam + achternaam of een naam + woonplaats er nooit door. Geen samenstellingen buiten de lijst.
  const kern=s.replace(/^(?:de|het|een|'t|the|an|a) /,'');
  if(kern.indexOf(' ')>-1||kern.indexOf('-')>-1) return w.groep&&w.groep.has(kern)?s:null;
  const k=kern.replace(/^'+|'+$/g,'');
  if(k.length<2) return null;
  for(const y of meldStammen(k,engels)) if(w.blok.has(y)) return null;   // ook mailtje, appjes: de stoplijst geldt voor elke vorm
  const bekend=new Set(String((vraag==null?'':vraag)+' '+(opties==null?'':opties)).normalize('NFKC').toLowerCase().split(/[^a-zà-öø-ÿ'-]+/));
  if(k.length>2&&bekend.has(k)) return s;   // staat in de vraag of de opties van deze melding
  if(MELD_TEL.test(k)||/^(een|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)(jarig|jarige|jaar)/.test(k)) return null;
  if(w.nl.has(k)) return s;   // precies een antwoordwoord van dit vak (ook roos de bloem)
  if(w.naam&&w.naam.has(k)) return null;
  // een gewone vorm van een antwoordwoord (lampjes -> lamp), maar nooit van een voornaam of plaats (roosje, merels: keuring R4-09)
  const st=[...meldStammen(k,engels)];
  if(w.naam&&st.some(y=>w.naam.has(y))) return null;
  for(const y of st) if(y.length>=2&&w.nl.has(y)) return s;
  return null;
}
// De woordenlijst van dit vak (meldwoorden.txt, rond 100 kB) laden we pas bij een melding met een getypt antwoord.
// Lukt dat niet (offline, oude browser), dan gaat het getypte antwoord niet mee. Relatief pad: werkt ook als het vak
// later onder op-niveau.nl/<vak>/ staat (privacy 19, R2-11).
let MELD_LIJST=null;
function meldLijst(){
  if(!MELD_LIJST) MELD_LIJST=fetch('meldwoorden.txt').then(r=>r.ok?r.text():Promise.reject(r.status)).then(meldLijstUitTekst).catch(()=>{MELD_LIJST=null;return null});
  return MELD_LIJST;
}
const meldTekst=(s,n)=>String(s==null?'':s).replace(/<svg[\s\S]*?<\/svg>/g,'[figuur]').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
// Kwaliteitsronde 27-12 (16): de melding bewaart de vraag zoals het kind hem zag. Bij een koppel-, volgorde-, tik-,
// verbeter- of stappenvraag staat die niet in it.vraag maar in een eigen veld.
function meldVraagTekst(it){ if(!it) return '';
  /* de vraag zoals het kind hem op het scherm zag (keuring 16 punt 7): bij een tikvraag met het aantal (tikVraagMetAantal) en de
     woorden om aan te tikken, bij 'twee' de inleiding met beide deelvragen, bij een schrijfopdracht de taak */
  if(it.vorm==='tik'&&it.tik){ const t=it.tik, q=typeof tikVraagMetAantal==='function'&&Array.isArray(t.goed)?tikVraagMetAantal(t):t.vraag;
    const w=(t.woorden||[]).map(String), g=Array.isArray(t.goed)?t.goed:[];
    /* hele zinnen om aan te tikken (bewijszinnen): eerst de goede, anders valt die bij 400 tekens weg (keuring 16 punt 7 r2) */
    if(!t.zin&&w.join(' | ').length+String(q||'').length>300&&g.length) return [q,'Goed: '+g.map(i=>w[i]).filter(Boolean).join(' | '),'Andere: '+w.filter((x,i)=>!g.includes(i)).join(' | ')].filter(x=>typeof x==='string'&&x.trim()).join(' ');
    return [q,w.join(t.zin?' ':' | ')].filter(x=>typeof x==='string'&&x.trim()).join(' ') }
  if(it.vorm==='twee'&&it.twee) return [it.twee.intro].concat((it.twee.delen||[]).map((d,k)=>(k+1)+'. '+d.vraag)).filter(x=>typeof x==='string'&&x.trim()).join(' ');
  if(it.vorm==='opdracht'&&it.opdr&&typeof it.opdr.taak==='string') return it.opdr.taak;
  const v=[it.sab&&it.sab.intro, it.vorm==='volgorde'&&it.vvraag, it.vorm==='koppel'&&it.kvraag,
  it.v3&&it.v3.vraag, it.vraag].find(x=>typeof x==='string'&&x.trim()); return meldVraagVoor(v||'') }
/* een lange vraag met eerst een tekst (Taal schrijfopdracht, Engels L11): de vraagzin zelf vooraan, anders valt hij bij 400 tekens weg */
function meldVraagVoor(t){ const plat=String(t).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); if(plat.length<=400) return t;
  const m=/([^.!?:]{3,}\?)[^?]*$/.exec(plat); return m?m[1].trim()+' · '+plat:t }
function meldStuur(){
  if(!MELD) return; const {it,res}=MELD; const r=document.querySelector('input[name="meldReden"]:checked');
  const vc=vraagCode(it), reden=r?r.value:'antwoord', vraag=meldTekst(meldVraagTekst(it),400), opties=it.opties?it.opties.map(o=>meldTekst(o.t,80)).join(' | ').slice(0,400):'';
  const basis={vc,sj:sjKey(it.ld,it.vorm),ld:it.ld,niv:it.niv,reden,vraag,opties};
  const anoniem=!S||!S.id||S.demo||demoModus||!serverModus();
  const gewoon=()=>{ if(anoniem) meldAnoniem(basis); else event({t:'melding',vc,sj:sjKey(it.ld,it.vorm),ld:it.ld,vorm:it.vorm,niv:it.niv,reden,vraag,opties,
    juist:meldTekst(res&&res.juist,120),gegeven:meldTekst(gegevenVeilig(it,res),GEGEVEN_MAX),goed:!!(res&&res.goed)}) };
  // getypt antwoord alleen bij "meer goede antwoorden" en een typvraag, door de witte lijst (Sander 25-12-2026, keuring 16 + 19).
  // Rekenen stuurt nooit een getypt antwoord mee: daar zijn het bijna altijd getallen (keuring R4-11).
  // Gaat het mee, dan alleen in een losse melding zonder koppeling; een gekoppeld meldevent slaan we dan over (MG-07).
  const getypt=reden==='meer'&&!it.opties&&!(typeof GEZIN_APP!=='undefined'&&GEZIN_APP==='rekenen')&&res&&!res.goed&&typeof res.gegeven==='string'&&res.gegeven.trim()?res.gegeven:null;
  if(!getypt) gewoon();
  else meldLijst().then(w=>{ const g=meldGegeven(getypt,vraag,opties,w,typeof GEZIN_APP!=='undefined'&&GEZIN_APP==='engels');
    if(g) meldAnoniem(Object.assign({},basis,{gegeven:g})); else gewoon() });   /* geen vlag kg: die koppelde meldingen aan elkaar (R5-01) */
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
const onderhoudDue = () => Object.entries(S.ld).filter(([k,x])=>LD[k]&&x.hd&&x.hd<=Date.now()&&!(S.fb[k]&&!S.fb[k].opgelost)&&!zfWeekKlaar(k)).sort((a,b)=>a[1].hd-b[1].hd);
const herhaalNu = () => fbDue().length+onderhoudDue().length;
// alle geplande herhalingen: foutenbank + onderhoud
function herhaalPlanning(){
  const nu=Date.now(), p=[];
  fbOpen().forEach(([k,f])=>p.push({k,soort:'fout',t:f.dueT||nu,f}));
  Object.entries(S.fb).forEach(([k,f])=>{ if(LD[k]&&f.opgelost&&f.na) p.push({k,soort:'zekerfout',t:f.na,f}) });
  Object.entries(S.ld).forEach(([k,x])=>{ if(LD[k]&&x.hd&&!(S.fb[k]&&!S.fb[k].opgelost)&&!(S.fb[k]&&S.fb[k].opgelost&&S.fb[k].na)) p.push({k,soort:'onderhoud',t:x.hd,x}) });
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
// Geen weekdoel meer (keuze Sander): niets om te missen en niets dat terugvalt naar nul. Wel laten zien dat oefenen werkt.
// Rustig en volwassen: geen vlammetjes of puntenregen.
const OEFENDAG_SEC = 300;                  // een dag telt als oefendag vanaf 5 minuten oefenen
const dagSleutel = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const oefendag = d => ((S.dag||{})[dagSleutel(d)]||0)>=OEFENDAG_SEC;
// Dagenteller: alle dagen waarop je 5 minuten of meer oefende. Telt alleen op en gaat nooit terug naar nul.
const oefendagen = () => Object.values(S.dag||{}).filter(s=>s>=OEFENDAG_SEC).length;
// Progressiemeter: hoe ver je op weg bent in je niveau (gemiddelde van de domeinen, zelfde getal als op het startscherm).
function opWeg(n=S.niv){ if(!n) return 0; const l=DOMEINEN.map(d=>domB(n,d.id)); return Math.round(l.reduce((a,b)=>a+b,0)/l.length) }
const toetsDomeinen = n => typeof domsVan==='function'?domsVan(n):DOMEINEN;   // Engels: niet elk domein op elk niveau
const klaarVoorToets = (n=S.niv) => !!n && toetsDomeinen(n).every(d=>domB(n,d.id)>=DREMPEL);
// "Klaar voor de toets. Nog 4 onderdelen." (Sander 27-12): hoeveel domeinen staan nog onder de drempel
const nogOnderdelen = (n=S.niv) => toetsDomeinen(n).filter(d=>domB(n,d.id)<DREMPEL).length;
// keuring 16: zet de leerkracht de toets op slot, dan zegt het dashboard dat ook (zoals toetsOpen)
const toetsOpSlot = () => !!(S.klasinst&&S.klasinst.toetsVrij===false);
const klaarTekst = (n=S.niv) => { const k=nogOnderdelen(n); if(toetsOpSlot()) return !k?'Klaar. Je juf of meester zet de toets open.':`Klaar. Nog ${k===1?'1 onderdeel':k+' onderdelen'}, dan zet je juf of meester de toets open.`; return k===1?'Klaar voor de toets. Nog 1 onderdeel.':k?`Klaar voor de toets. Nog ${k} onderdelen.`:'Klaar voor de toets.' };
// Groei deze week: de stand bij het eerste bezoek van de week onthouden. Alleen vooruitgang wordt getoond, nooit een min.
function groeiWeek(){
  const w=weekId(), p=opWeg();
  if(!S.groei||S.groei.w!==w||S.groei.n!==S.niv) S.groei={w,n:S.niv,p};
  return Math.max(0,p-S.groei.p);
}
function groeiTekst(n,p,g){
  if(S.diplomas&&S.diplomas[n]&&n>=NIVEAUS.length) return 'Je hebt het hoogste niveau gehaald. Knap gedaan!';
  if(klaarVoorToets(n)&&toetsOpSlot()) return `<b>Je bent klaar voor de toets van ${nivTekst(n)}.</b> Je juf of meester zet de toets open.`;
  if(klaarVoorToets(n)) return `<b>Klaar voor de toets van ${nivTekst(n)}.</b> Haal je hem, dan ga je naar ${nivTekst(n+1)}.`;
  if(g>0) return `Deze week ben je <b>${g}% verder</b> gekomen.`;
  return 'Elke ronde brengt je een stukje verder.';
}
function weekKaart(toets=''){   // toets: het blok van de niveautoets, bovenaan bij Jouw groei (Sander 27-12)
  const n=S.niv, p=opWeg(n), g=groeiWeek(), od=oefendagen(), top=n>=NIVEAUS.length;
  const ma=new Date(); ma.setDate(ma.getDate()-((ma.getDay()+6)%7));
  const dagen=['ma','di','wo','do','vr','za','zo'].map((t,i)=>{ const d=new Date(ma); d.setDate(ma.getDate()+i); const vandaagIs=dagSleutel(d)===dagSleutel(new Date());
    return `<span class="wdag ${oefendag(d)?'ja':''} ${vandaagIs?'nu':''}" title="${oefendag(d)?'Geoefend':'Nog niet (of minder dan 5 minuten)'}">${t}</span>` }).join('');
  return `<div class="kaart weekkaart groeikaart"><h3 class="kaartkop">Jouw groei</h3>
    <p class="klein" style="margin:0 0 6px">${top?hoofdletter(nivTekst(n)):`Op weg naar <b>${nivTekst(n+1)}</b>`}</p>
    <div class="groeimeter">${balk(p,klaarVoorToets(n)?'var(--goed)':'')}<b>${p}%</b></div>
    <p class="klein" style="margin:8px 0 0">${groeiTekst(n,p,g)}</p>
    ${toets?`<div class="groeitoets">${toets}</div>`:''}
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
  regels.push(`<p class="klein zacht" style="margin:12px 0 0">${n<NIVEAUS.length?`Op weg naar ${nivTekst(n+1)}: ${p}%`:`${hoofdletter(nivTekst(n))}: ${p}%`}${g>0?` (deze week +${g}%)`:''} · ${od} oefendag${od===1?'':'en'}.</p>`);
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

const nivMax=()=>Math.max(...LDS.map(l=>l.niv));
const nivMin=()=>Math.min(...LDS.map(l=>l.niv));
// ---------- instaptoets: blokken van 6 (één per domein), trapsgewijs omhoog of omlaag ----------
function instapBlok(k){
  return DOMEINEN.map(d=>{ const l0=toetsLds(k,d.id), l=l0.filter(x=>!x.geenInstap).length?l0.filter(x=>!x.geenInstap):l0; const ld=l[Math.floor(Math.random()*l.length)]; const it=maakItem(ld.id,{trede:3,bron:'instap'}); if(!['open','mc'].includes(it.vorm)) return maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'instap'}); return it });
}
// Per vraag adaptief (trap): start op het niveau van de klas. Fout → volgende vraag één niveau lager.
// Twee keer achter elkaar goed op hetzelfde niveau → één niveau hoger. Zo komt de leerling uit op het
// niveau waar hij ongeveer 70% goed heeft. Domeinen wisselen elke vraag (T, P, C, B, R, V), 20 vragen (3 à 4 per domein).
// Plaatsing is voorzichtig: een niveau telt pas met minstens 3 vragen op dat niveau en 60% goed; een goed
// antwoord met "Twijfel" telt half (de gokkans bij meerkeuze is 25%). Bij twijfel het lagere niveau: omhoog gaat vanzelf.
const INSTAP_N = 20;
// Groep 3-4 (22-12): succes ervaren gaat voor. De toets is korter, begint op het laagste niveau en blijft bij de stof
// van de eigen groep: groep 3 krijgt groep-3-vragen, groep 4 een mix van groep 3 en 4. Pas na drie keer zeker goed achter
// elkaar gaat de toets één niveau omhoog, hooguit één niveau boven de eigen groep. Pas na twee fouten achter elkaar omlaag.
const INSTAP_JONG_N = 10;
const instapJong = klas => /^groep [34]$/.test(String(klas||''));
const instapLaagste = () => typeof instapMin==='function' ? instapMin() : nivMin();
// Plafond groep 3-4 (22-12): groep 3 krijgt alleen groep-3-stof; groep 4 mag door naar groep 5, pas na 4x zeker goed op rij op groep-4-stof.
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
   ${foutenLijstHtml(SES.log.filter(x=>!x.goed&&x.it),true)}<div class="voet" style="justify-content:center"><button class="knop zacht" onclick="voorlezen()">🔊 Lees voor</button><button class="knop groot" onclick="go('home')">Verder</button></div></div></div>`});
  setTimeout(()=>{ try{ if(document.querySelector('.instapjong')) voorlezen() }catch(e){} },500);   // groep 3-4: uitslag ook vanzelf voorlezen
}
function instapIntroJong(){
  return `<div class="wrap smal"><div class="kaart instapjong"><div id="qbody"><span class="eyebrow" style="color:var(--knop)">Instaptoets</span><h1 style="margin-top:6px">We kijken wat je al kunt.</h1>
   <ul class="lijst"><li>Je krijgt ${INSTAP_JONG_N} korte vragen.</li><li>Kies eerst een antwoord.</li><li>Weet je het zeker? Tik dan op <b>Zeker</b>.</li><li>Weet je het niet zeker? Tik dan op <b>Twijfel</b>.</li><li>Fout is niet erg. Zo leer je.</li></ul></div>
   <div class="voet"><button class="knop zacht" onclick="voorlezen()">🔊 Lees voor</button><button class="knop groot" onclick="stopVoorlezen();startInstap()">Begin</button></div></div></div>`;
}
// open vraag waar het kan (geen gokkans); jonge leerlingen (tikken) en leerdoelen zonder open vorm: meerkeuze
function nietMcVormen(ld){ const v=[]; if(ld.tik) v.push('tik'); if(ld.volg) v.push('volgorde'); if(ld.koppel) v.push('koppel'); if(ld.antw) v.push('open'); return v }
function maakNietMc(ld,bron){ for(const vorm of shuffle(nietMcVormen(ld))){ try{ const it=maakItem(ld.id,{trede:3,vorm,bron}); if(it.vorm!=='mc') return it }catch(e){} } return null }
function instapVorm(ld){ if(!ld.antw) return 'mc'; if(ld.opties&&typeof invoerStap==='function'&&invoerStap(ld)==='tik') return 'mc'; return 'open' }
function instapVraag(){
  const d=DOMEINEN[SES.log.length%DOMEINEN.length].id;
  // geenInstap: leerdoelen die je pas na de uitleg kunt kennen (zoals begrippen in Burgerschap) niet in de instaptoets
  const tl=()=>{ const a=toetsLds(SES.k,d), b=a.filter(x=>!x.geenInstap); return b.length?b:a };
  let l=tl().filter(x=>!SES.gebruikt.includes(x.id)); if(!l.length) l=tl();
  const ld=l[Math.floor(Math.random()*l.length)]; SES.gebruikt.push(ld.id);
  const vorm=instapVorm(ld); SES.gezien=SES.gezien||new Set(); const voor=new Set(SES.gezien);
  let it=uniekItem(()=>{ let it=maakItem(ld.id,{trede:3,bron:'instap',vorm:vorm||undefined}); if(!['open','mc'].includes(it.vorm)) it=maakItem(ld.id,{trede:3,vorm:VAST(it),bron:'instap'}); return it },SES.gezien);
  // vaste regel (norm A6): nooit drie meerkeuzevragen achter elkaar, ook niet in de instaptoets. Na twee keer meerkeuze
  // wordt de derde tikken, koppelen, ordenen of typen (zelfde leerdoel, anders een ander leerdoel op dit niveau).
  const vormen=SES.vormen=SES.vormen||[];
  // ook de vraag in een andere vorm mag nog niet geweest zijn (melding Sander 28-12: één volgordevraag kwam drie keer). De
  // meerkeuzevraag die hij vervangt, is niet getoond en telt dus niet als geweest.
  const nieuwNietMc=x=>{ for(let t=0;t<8;t++){ const n=maakNietMc(x,'instap'); if(!n) return null; if(!sleutelsVan(n).some(k=>voor.has(k))) return n } return null };
  const neem=n=>{ it=n; SES.gezien=new Set(voor); sleutelsVan(n).forEach(k=>SES.gezien.add(k)) };
  if(it.vorm==='mc'&&vormen.length>=2&&vormen.slice(-2).every(v=>v==='mc')){
    let n=nieuwNietMc(ld);
    if(!n){ const alle=shuffle([...new Set(DOMEINEN.flatMap(dd=>toetsLds(SES.k,dd.id).filter(x=>!x.geenInstap)))]); for(const x of alle.filter(x=>!SES.gebruikt.includes(x.id)).concat(alle)){ n=nieuwNietMc(x); if(n){ SES.gebruikt.push(x.id); break } } }
    if(n) neem(n) }
  else if(it.vorm==='mc'&&(vormen.slice(-1)[0]==='mc'?Math.random()<0.7:Math.random()<0.2)){ const n=nieuwNietMc(ld); if(n) neem(n) }   // niet steeds mc, mc, iets anders: vaker al na één meerkeuzevraag (en soms meteen) een andere vorm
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
  const it=Q.it; if(it.vorm==='koppel'&&Q.paar) res.paar=Object.assign({},Q.paar);   // voor de foutenlijst: welke paren waren fout?
  SES.log.push({niv:it.niv,dom:it.dom,ld:it.ld,goed:res.goed,zeker:res.zeker,it,res}); SES.res.push(res.goed); SES.i++;
  if(SES.jong){ const J=SES.jong;
    // groep 3-4: omhoog na 3x zeker goed op rij (4x op rij als het naar boven de eigen groep gaat), nooit boven het plafond;
    // omlaag na 2 fouten op rij. Twijfel-goed telt niet mee en breekt beide reeksen (op rij = zonder iets ertussen).
    if(res.goed&&res.zeker!==false){ J.fout=0; SES.reeks++; const nodig=SES.k>=J.eigen?4:3; if(SES.reeks>=nodig&&SES.k<instapPlafond(J)){ SES.k++; SES.reeks=0 } }
    else if(!res.goed){ SES.reeks=0; J.fout++; if(J.fout>=2&&SES.k>instapLaagste()){ SES.k--; J.fout=0 } }
    else { SES.reeks=0; J.fout=0 } }
  else if(res.goed){ SES.reeks++; if(SES.reeks>=2&&SES.k<nivMax()){ SES.k++; SES.reeks=0 } }
  else { SES.reeks=0; if(SES.k>nivMin()) SES.k--; }
  if(SES.log.length>=(SES.n||INSTAP_N)) return instapKlaar(instapNiveauJong(instapNiveau(SES.log)));
  instapVraag(); volgendeItem();
}
// Leer van je fouten: na de instaptoets kun je elke foute vraag openklikken (zoals in Rekenen, Taal en Engels; ontbrak hier, 25-12).
// Per vraag: jouw antwoord, het goede antwoord, de uitleg bij jouw foute keuze en de uitleg bij de vraag zelf.
function vraagTekstVan(it){ return it.vorm==='sab'?it.sab.intro:it.vorm==='koppel'?it.kvraag:it.vorm==='tik'?(typeof tikVraagMetAantal==='function'?tikVraagMetAantal(it.tik):it.tik.vraag):it.vorm==='volgorde'?it.vvraag:it.vraag }
function foutUitlegHtml(it){ const ld=LD[it.ld]; let u=''; try{ u=ld.goedUitleg?ld.goedUitleg(it.v,it):'' }catch(e){} const w=uitwerkingHtml(it); return it.vorm==='volgorde'&&u?`<p>${u}</p>`:w||(u?`<p>${u}</p>`:andersHtml(it)) }   // volgorde: de goede volgorde staat al bij het goede antwoord, hier het waarom
// koppelen: elk paar op een eigen regel met ✓ of ✗, en bij een fout paar wat het moet zijn (keuring 16, 25-12)
function parenHtml(it,paar){ const goed=it.paren.filter((p,i)=>paar[i]===i).length;
  return `<p>Jouw antwoord: <b>${goed} van de ${it.paren.length} goed</b></p><ul class="foutparen">${it.paren.map((p,i)=>{ const k=it.paren[paar[i]];
    return paar[i]===i?`<li class="ok"><span aria-hidden="true">✓</span> <b>${p[0]}</b>: ${p[1]}</li>`:`<li class="mis"><span aria-hidden="true">✗</span> <b>${p[0]}</b>${k?`: jij koos <i>${k[1]}</i>`:''}<br>Goed antwoord: <b>${p[1]}</b></li>` }).join('')}</ul>` }
function foutenLijstHtml(fout,jong){
  if(!fout.length) return '';
  return `<div class="foutenlijst"><h3>${jong?'Kijk nog eens':'Leer van je fouten'}</h3><p class="zacht klein">${jong?'Tik op een vraag. Dan zie je het goede antwoord.':'Tik op een vraag. Je ziet dan het goede antwoord en waarom het zo is.'}</p>${fout.map((a,n)=>{ const it=a.it, d=DOM[it.dom], uitleg=foutUitlegHtml(it), paren=it.vorm==='koppel'&&a.res.paar; return `<details class="kaart fout-open" style="--k:${d.k}"><summary><span class="foutnr">${n+1}</span>${esc(d.naam)} · ${esc(LD[it.ld].naam)}</summary>
   ${it.tekst?`<details><summary>Bekijk de tekst</summary><div class="leestekst">${it.tekst}</div></details>`:''}<div class="vraag">${vraagTekstVan(it)}</div>${it.fig?`<div class="figuur">${it.fig}</div>`:''}
   ${paren?`<div class="fb fout">${parenHtml(it,paren)}</div></details>`:`<div class="fb fout"><p>Jouw antwoord: <b>${esc(a.res.gegeven||'')}</b></p>${a.res.juist?`<p>Goed antwoord: <b>${esc(a.res.juist)}</b></p>`:''}${a.res.fb&&!['koppel','volgorde'].includes(it.vorm)&&!uitleg.includes(a.res.fb)?`<p>${a.res.fb}</p>`:''}</div>
   <div class="anders"><span class="eyebrow" style="color:var(--knop)">Zo zit het</span>${uitleg}</div></details>`}` }).join('')}</div>`;
}
function instapKlaar(niv){
  oefenActief=false;
  // goed beantwoorde leerdoelen hoeven niet met het uitgewerkte voorbeeld te beginnen
  SES.log.forEach(x=>{ const s=ldS(x.ld); if(x.goed&&s.tr===0) S.ld[x.ld]=Object.assign({},s,{b:Math.max(s.b,x.zeker===false?20:35),n:1,tr:x.zeker===false?2:3,l:Date.now(),u:Date.now()}) });
  const vorige=S.niv;
  S.niv=(S.gezin||S.pilot)&&vorige>niv?vorige:niv; S.max=Math.max(S.max||0,niv);   /* met een account zakt het niveau nooit door een instaptoets (keuring 16, IP-5) */ S.rec=[]; S.recNiv=niv;
  S.plaatsing={niv,tijd:Date.now(),vragen:SES.log.length,goed:SES.log.filter(x=>x.goed).length,profiel:instapProfiel(SES.log,niv)};
  DOMEINEN.forEach(d=>werkDomBij(niv,d.id));
  const perNiv={}; SES.log.forEach(x=>{ perNiv[x.niv]=perNiv[x.niv]||[0,0]; perNiv[x.niv][1]++; if(x.goed) perNiv[x.niv][0]++ });
  const perDom={}; DOMEINEN.forEach(d=>{ const l=SES.log.filter(x=>x.dom===d.id); perDom[d.id]=l.length?Math.round(100*l.filter(x=>x.goed).length/l.length):'' });
  event({t:'toets',soort:'Instaptoets',niveau:niv,profiel:S.plaatsing.profiel,poging:1,totaal:Math.round(100*S.plaatsing.goed/S.plaatsing.vragen),perDomein:perDom,geslaagd:true,duurMin:Math.round((Date.now()-SES.start)/60000)});
  badgesBijwerken(); bewaar();
  if(SES.jong) return instapUitslagJong(niv);   // groep 3-4: korte uitslag
  const N=NIVEAUS[niv-1];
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
   <p>${herk?`Je maakt alleen opgaven uit de domeinen die de vorige keer onder 80% bleven: <b>${doms.map(d=>DOM[d].naam).join(', ')}</b>.`:'Een gemengde toets over alle zes domeinen: digitale systemen, data en AI, programmeren, maken, informatie, en veilig en samen.'}</p>
   <ul class="lijst"><li>${doms.length*per} opgaven. Je krijgt pas na de toets te zien wat goed en fout was.</li><li>Gehaald als je per domein minstens 80% goed hebt. Zit je in een domein net onder die grens, dan krijg je daar 4 extra vragen. Met 70% van alle vragen in dat domein goed haal je het dan alsnog.${n<nivMax()?` Dan ga je door naar Niveau ${n+1}.`:''}</li><li>Lees rustig. Bij leesvragen mag je de tekst zo vaak teruglezen als je wilt.</li></ul>
   <div class="voet"><button class="knop groot" onclick="startToets(${n})">Start de toets</button></div></div></div>`;
};
// Jonge leerlingen (invoer met tikken) krijgen bij trede 3 standaard meerkeuze. Heeft het leerdoel ook tikken of koppelen,
// dan komt in de niveautoets ongeveer 4 op 10 keer die vorm (bij de extra vragen na doortoetsen 7 op 10), zodat ook de lage niveaus afwisselen (24-12).
function jongVorm(it,ld,kans=0.4){ if(!it||it.vorm!=='mc'||typeof invoerStap!=='function'||invoerStap(ld)!=='tik'||Math.random()>=kans) return it;
  const vs=(typeof nietMcVormen==='function'?nietMcVormen(ld):[]).filter(v=>v==='tik'||v==='koppel');
  for(const vorm of shuffle(vs)){ try{ const n=maakItem(ld.id,{trede:3,vorm,bron:it.bron}); if(n&&n.vorm===vorm) return n }catch(e){} } return it }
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
   ${t.geslaagd&&n>=nivMax()?`<p>Je hebt de toets van ${esc(NIVEAUS[n-1].ref.toLowerCase())} gehaald. Blijf af en toe herhalen. Dan onthoud je het goed.</p>`:''}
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
   <div class="fb fout"><p>Jouw antwoord: <b>${esc(a.res.gegeven)}</b>${a.res.zeker===true?' (zeker)':a.res.zeker===false?' (twijfel)':''}</p>${a.res.juist?`<p>Goed antwoord: <b>${esc(a.res.juist)}</b></p>`:''}${a.res.fb?`<p>${a.res.fb}</p>`:''}</div>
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
// Instaptoets op een vaste plek: de eerste kaart onder Niveaus, in alle vakken (Sander 25-12). Korte zinnen, ook voor groep 3-4.
function instapNivNaam(n){ return typeof nivNaam==='function'?nivNaam(n):'Niveau '+n }
function instapNivKaart(){
  const p=S.plaatsing, acc=!!(S.gezin||S.pilot);
  /* met een account en al een niveau (van de ouder, de school of van vroeger) geen instaptoets: die zou het niveau kunnen laten zakken (keuring 16, IP-2) */
  if((!p||!p.tijd)&&acc&&S.niv>0) return `<div class="kaart instapniv" style="margin-bottom:18px"><span class="eyebrow" style="color:var(--knop)">Instaptoets</span><h3 style="margin:6px 0">Je zit op ${esc(instapNivNaam(S.niv))}</h3><p class="zacht">Je niveau past je ouder of school aan. Omhoog? Haal de toets van je niveau.</p></div>`;
  if(!p||!p.tijd) return `<div class="kaart instapniv" style="margin-bottom:18px"><span class="eyebrow" style="color:var(--knop)">Instaptoets</span><h3 style="margin:6px 0">Vind je niveau</h3><p class="zacht">Met de instaptoets zie je waar je begint.</p><div class="voet" style="justify-content:flex-start"><button class="knop" onclick="go('instapIntro')">Start de instaptoets</button></div></div>`;
  const d=new Date(p.tijd), dat=d.getDate()+'-'+(d.getMonth()+1)+'-'+d.getFullYear();
  return `<div class="kaart instapniv" style="margin-bottom:18px"><span class="eyebrow" style="color:var(--knop)">Instaptoets ✓</span><h3 style="margin:6px 0">Je startte op ${esc(instapNivNaam(p.niv))}</h3><p class="zacht">Gemaakt op ${dat}. Je had ${p.goed} van de ${p.vragen} goed. Omhoog? Haal de toets van je niveau.</p></div>`;
}

// ===== Begrippenflits: ronde van 2 minuten (begrippen van digitale geletterdheid: snel en foutloos) =====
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
  $('#fitOpties').innerHTML=it.opties.map((o,i)=>`<button class="optie" onclick="fitAntw(${i})"><span class="l">${keuzeLabels([it.vraag,it.fig,it.tekst].join(' '),it.opties)[i]}</span><span>${o.t}</span></button>`).join('');   // zelfde letters of cijfers als in het oefenen (keuring 16)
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
  {id:'stap',naam:'Stappen of volgorde verwisseld',re:/stap|volgorde|route|eerst|daarna/,
   tip:'Laat een leerling als robot door de klas lopen. De groep geeft opdrachten, de robot doet precies wat er gezegd wordt. Bespreek bij welke stap het misging.'},
  {id:'voorwaarde',naam:'Herhaling, als-dan of variabele verkeerd gelezen',re:/herhaal|keer|voorwaarde|als-dan|variabele|waarde/,
   tip:'Loop een programma samen regel voor regel na in een tabel met een kolom per variabele. Vraag steeds: is de voorwaarde nu waar?'},
  {id:'systeem',naam:'Apparaat, programma en internet verwisseld',re:/apparaat|wifi|internet|server|browser|invoer|uitvoer|sensor/,
   tip:'Teken de weg van een bericht: vinger, tablet, wifi, router, internet, server en terug. Laat leerlingen de kaartjes op volgorde leggen.'},
  {id:'opslag',naam:'Opslaan, bestanden en grootte verkeerd begrepen',re:/opslaan|bestand|map|back-up|cloud|geheugen/,
   tip:'Sorteer losse kaartjes met bestandsnamen in mappen. Bespreek welke namen je over een jaar nog begrijpt.'},
  {id:'data',naam:'Gegevens verkeerd gelezen of te snel een conclusie',re:/tabel|grafiek|gegevens|steekproef|gemiddelde|aantal/,
   tip:'Vraag bij elke grafiek: wat staat er op de assen, wie zijn er gevraagd en wat weet je dus nog niet?'},
  {id:'ai',naam:'AI gezien als mens of als altijd juist',re:/\bai\b|chatbot|robot|voorbeelden|getraind/,
   tip:'Laat leerlingen zelf een AI spelen: ze krijgen tien voorbeelden en moeten een patroon raden. Geef daarna een voorbeeld dat er niet in past.'},
  {id:'bron',naam:'Bron of zoekresultaat te snel vertrouwd',re:/bron|zoek|site|advertentie|betrouwbaar|maker/,
   tip:'Open samen twee sites over hetzelfde onderwerp. Laat leerlingen eerst op andere sites zoeken wie de maker is.'},
  {id:'veilig',naam:'Digitaal risico onderschat',re:/wachtwoord|gegevens|klik|link|geheim|virus/,
   tip:'Bekijk samen een nepbericht op het bord en laat leerlingen de signalen omcirkelen: haast, geld, vreemd adres.'},
  {id:'gedrag',naam:'Online gedrag of gevolgen voor een ander onderschat',re:/foto|gemeen|pest|toestemming|scherm|reactie/,
   tip:'Lees een appje hardop voor op drie manieren: boos, vrolijk en neutraal. Bespreek hoe hetzelfde bericht anders overkomt.'},
  {id:'maker',naam:'Ontwerpstap overgeslagen of recht van de maker vergeten',re:/maker|ontwerp|doelgroep|auteursrecht|licentie|testen/,
   tip:'Laat leerlingen een product door een andere groep testen zonder uitleg te geven. Wat ging mis, en wat verbeter je?'},
  {id:'wereld',naam:'Eén kant van techniek gezien',re:/techniek|gratis|reclame|bedrijf|milieu/,
   tip:'Kies één techniek en vul samen een tabel in: wie heeft er voordeel van, wie nadeel, en wie beslist?'},
  {id:'begrip',naam:'Begrippen verwisseld',re:/betekent|heet|is iets anders|omgedraaid|dat is een|begrip/,
   tip:'Zet de verwarde begrippen naast elkaar in een tabel met een kenmerk en een voorbeeld. Laat leerlingen zelf een voorbeeld bij elk begrip bedenken.'},
];
function misTag(fb,tag){
  if(tag==='woordvorm') return 'Woordvorm (betekenis goed)';   // geen spelling: het woord klopt, de vorm niet
  if(tag){ const m=MISCONCEPTIES.find(x=>x.id===tag); if(m) return m.naam }
  const t=String(fb||'').replace(/<[^>]+>/g,' ').toLowerCase(); if(!t.trim()) return '';
  const m=MISCONCEPTIES.find(x=>x.re.test(t)); return m?m.naam:'Overige denkfout';
}
const misTip = naam => (MISCONCEPTIES.find(m=>m.naam===naam||ontsmet(m.naam)===naam)||{}).tip||'';

// Op Niveau · voorleesstem Aoede (Google Chirp 3 HD). Zelfde bestand in alle vakken: bij een wijziging overal bijwerken.
// De app stuurt alleen de tekst van een zin en de taal naar de server van Op Niveau (functie "stem"), nooit iets over het kind.
// De server neemt elke zin één keer op en geeft een vast geluidsbestand terug. Lukt dat niet (geen internet, dagrem vol, oude browser),
// dan proberen we het nog een keer. Lukt het dan nog niet, dan stopt het voorlezen met een korte melding.
// Vaste regel Sander (12-12): alleen Aoede, NOOIT de computerstem als terugval (aoedeApparaat wordt niet meer gebruikt).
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
// ----- meeloopbalk: loopt mee met de stem, zodat je ziet hoe ver het voorlezen is (Sander 10-12, zoals bij Engels) -----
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

// ===== Steun: voorlezen en een woordenlijst met digitale begrippen =====
// Voorlezen (stem Aoede via de server van Op Niveau, of de Nederlandse stem van het apparaat) helpt leerlingen met dyslexie en NT2-leerlingen.
// Begrippen (server, algoritme, ...) zijn in de feedback aan te tikken voor een korte uitleg. Niet in de vraag zelf:
// veel leerdoelen vragen juist naar de betekenis van een begrip, dan zou de uitleg het antwoord verraden.
const WOORDEN = {
  'algoritme':'Een precies stappenplan om iets op te lossen.',
  'browser':'Het programma waarmee je websites bekijkt.',
  'server':'Een computer die gegevens klaarzet voor andere computers.',
  'router':'Het kastje dat apparaten met internet verbindt.',
  'sensor':'Een onderdeel dat iets meet, zoals warmte of licht.',
  'processor':'De chip die alle opdrachten uitvoert.',
  'cloud':'Opslag op computers van een bedrijf, die je via internet gebruikt.',
  'back-up':'Een kopie op een andere plek, voor als er iets misgaat.',
  'extensie':'De letters na de punt in een bestandsnaam, zoals jpg.',
  'variabele':'Een plek met een naam waarin een programma een waarde bewaart.',
  'voorwaarde':'Iets wat waar moet zijn voordat er iets gebeurt.',
  'dataset':'Een grote verzameling gegevens over één onderwerp.',
  'steekproef':'Een klein deel van een groep dat je onderzoekt.',
  'trainingsdata':'De voorbeelden waar een AI van leert.',
  'chatbot':'Een computerprogramma waarmee je een gesprek kunt voeren.',
  'phishing':'Oplichting via een nepbericht of nepsite om je wachtwoord of bankgegevens te stelen.',
  'persoonsgegevens':'Alles wat over jou gaat, zoals je naam, adres of foto.',
  'auteursrecht':'De maker bepaalt wat anderen met zijn werk mogen doen.',
  'licentie':'De regels waaronder je werk van een ander mag gebruiken.',
  'prototype':'Een eerste proefversie om uit te proberen.',
  'doelgroep':'De mensen voor wie je iets maakt.',
  'versleuteling':'Gegevens onleesbaar maken voor wie de sleutel niet heeft.',
  'cookie':'Een klein bestandje waarmee een website jou herkent.'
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
let STEM={uit:false,audio:null,bezig:false,actief:(()=>{ try{ return localStorage.getItem('don-stem-actief')==='1' }catch(e){ return false } })()};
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
  const t0=voorleesTekst(); if(!t0) return; const t=t0+twijfelVoorlees();   // Zeker/Twijfel uitleggen (Sander 28-12)
  // stem Aoede (aoede.js), met een meeloopbalk; zinnen die niet lukken leest het apparaat voor
  aoedeLees([{taal:'nl',t}],{tempo:leesTempo(),aoedeTempo:roosTempo(),stem:()=>_stem||besteStem()});
}
const STEM_SLEUTEL='don-stem';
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
    const k=await stemSleutel(t), url='https://stem.digitaalopniveau.local/'+k; let blob=null, cache=null;
    try{ cache=await caches.open('don-stem'); const hit=await cache.match(url); if(hit) blob=await hit.blob() }catch(e){}
    if(!blob){
      const j=await fetch(DATA_ENDPOINT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({actie:'tts',tekst:t})}).then(r=>r.json());
      if(!j.ok||!j.audio){ if(j.uit||j.op||/Onbekende actie/i.test(j.fout||'')){ STEM.uit=true; if(j.uit){ STEM.actief=false; try{ localStorage.removeItem('don-stem-actief') }catch(e){} } } return false }
      const bin=atob(j.audio), u8=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
      blob=new Blob([u8],{type:j.mime||'audio/mpeg'});
      try{ if(cache) await cache.put(url,new Response(blob.slice(0),{headers:{'Content-Type':blob.type}})) }catch(e){}
    }
    if(!STEM.bezig) return true;   // intussen gestopt
    const a=new Audio(URL.createObjectURL(blob)); STEM.audio=a; try{ a.preservesPitch=true; a.playbackRate=roosTempo() }catch(e){} a.onended=()=>{ STEM.bezig=false; STEM.audio=null };
    await a.play(); if(!STEM.actief){ STEM.actief=true; try{ localStorage.setItem('don-stem-actief','1') }catch(e){} } return true;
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
   <div class="kaart" style="margin-top:16px"><h3 style="margin:0 0 8px">Kerndoelenkaart</h3><p class="zacht klein">Welke kerndoelen digitale geletterdheid komen op welk niveau aan bod? Ook te bekijken zonder inloggen.</p><div class="voet" style="justify-content:flex-start"><button class="knop zacht klein" onclick="go('kerndoelen')">Bekijk de kaart</button></div></div></div>`;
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
  let z=17; const rnd=()=>(z=(z*9301+49297)%233280)/233280; const kl=['groep 6','groep 7']; const L=[];
  kl.forEach(k=>{ const g=+k.split(' ')[1]; for(let i=1;i<=26;i++){ const nr=String(i).padStart(2,'0'), niv=Math.max(1,Math.min(NIVEAUS.length,g-2+Math.round((rnd()-.45)*3))), pc=()=>Math.round(25+rnd()*72);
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
function opdrachtDocentHtml(klas,inst){ const o=inst.opdracht; const nivs=NIVEAUS.map(x=>`<option value="${x.n}">Niveau ${x.n} · ${esc(x.ref)}</option>`).join('');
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
    ${(j.fouten||[]).length?`<h2 class="sectie">Laatste fouten</h2><div class="kaart tabelwrap"><table><thead><tr><th>Datum</th><th>Niveau</th><th>Leerdoel</th><th>Vraagtype</th><th>Antwoord</th><th>Goed</th><th>Zeker/twijfel</th><th>Fouttype</th></tr></thead><tbody>${j.fouten.slice(-40).reverse().map(f=>`<tr><td>${datumKort(f['Datum/tijd'])}</td><td>${f.Niveau}</td><td>${esc(LD[f.Leerdoel]?LD[f.Leerdoel].naam:f.Leerdoel)}</td><td>${esc(f.Vraagtype)}</td><td>${esc(f['Gekozen optie']||gegevenTekst(f['Gegeven antwoord']))}</td><td>${esc(f['Juiste antwoord'])}</td><td>${esc(String(f['Zeker/twijfel']||f['Zeker/gok']||'').replace(/^Gok/,'Twijfel'))}</td><td>${esc(f.Fouttype)}</td></tr>`).join('')}</tbody></table></div>`:''}
    </div>`;
  });
};
function download(naam,tekst,type){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([tekst],{type})); a.download=naam; document.body.appendChild(a); a.click(); setTimeout(()=>a.remove(),100) }
function exportCsv(){
  const ll=DOC.data.leerlingen.filter(l=>!DOC.klas||l.Klas===DOC.klas); if(!ll.length) return;
  const kop=Object.keys(ll[0]); const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  download('diginiveau-'+(DOC.klas||'alle')+'-'+vandaag()+'.csv','﻿'+[kop.map(q).join(';')].concat(ll.map(l=>kop.map(k=>q(l[k])).join(';'))).join('\n'),'text/csv');
}
function exportJson(){ download('diginiveau-'+vandaag()+'.json',JSON.stringify(DOC.data,null,1),'application/json') }
function exportLeerling(){ download('diginiveau-'+DOC.detail.leerling.id+'.json',JSON.stringify(DOC.detail,null,1),'application/json') }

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
    ${it.vorm==='mc'?`<ol type="${keuzeLabels([it.vraag,it.fig,it.tekst].join(' '),it.opties)[0]==='1'?'1':'A'}" class="vraag" style="font-size:clamp(18px,2vw,26px)">${it.opties.map(o=>`<li>${o.t}</li>`).join('')}</ol>`:''}
    <div id="bordUit" hidden style="margin-top:18px"><div class="fb goed"><b>Antwoord: ${juist||'zie de uitwerking'}</b></div>${uitwerkingHtml(it)||`<p>${ld.uitleg}</p>`}${contrastHtml(it)}</div>
    <div class="bordvoet"><button class="knop" onclick="const u=$('#bordUit');u.hidden=!u.hidden;this.textContent=u.hidden?'Toon de uitwerking':'Verberg de uitwerking'">Toon de uitwerking</button><button class="knop zacht" onclick="bordOpgave('${ldId}',${i})">Andere opgave</button><button class="knop zacht" onclick="$('#bord').remove()">Sluiten</button></div></div>`;
  document.body.appendChild(el); try{ toegankelijk(el) }catch(e){}
}

// ===== Kerndoelenkaart: welke kerndoelen digitale geletterdheid komen aan bod, per niveau =====
// Voor de leerkracht, de intern begeleider en het gesprek met de inspectie. De kaart leest de kerndoelen uit de thema's (veld kd).
// Omschrijvingen zijn in eigen woorden; de officiële tekst staat bij SLO (zie BRONNEN.md).
const KERNDOELEN = {
  po:{naam:'Basisschool',niv:[1,2,3,4,5,6],doelen:[
    ['22A','Digitale systemen','apparaten en software gebruiken, bestanden beheren, weten hoe een systeem werkt'],
    ['22B','Media en informatie','gericht zoeken en beoordelen of een bron betrouwbaar is'],
    ['22C','Data','gegevens verzamelen, ordenen en lezen'],
    ['22D','Artificiële intelligentie','AI herkennen en er verantwoord mee omgaan'],
    ['23A','Digitale producten maken','in rondes ontwerpen en rekening houden met makers'],
    ['23B','Programmeren','algoritmes bedenken, testen en verbeteren'],
    ['24A','Veiligheid en privacy','veilig omgaan met systemen en gegevens'],
    ['24B','Jezelf en de ander','respectvol en bewust online'],
    ['24C','Technologie en samenleving','hoe techniek en samenleving elkaar veranderen']]},
  vo:{naam:'Onderbouw voortgezet onderwijs',niv:[7,8,9],doelen:[
    ['21A','Digitale systemen','netwerken, slimme apparaten en geavanceerde software'],
    ['21B','Media en informatie','zoekstrategieën combineren en bronnen beoordelen'],
    ['21C','Data','werken met datasets en hun beperkingen'],
    ['21D','Artificiële intelligentie','mogelijkheden en grenzen van AI, regels en leren uit voorbeelden'],
    ['22A','Digitale producten maken','een product ontwerpen dat informeert of overtuigt'],
    ['22B','Programmeren','programma\'s ontwerpen, testen en uitleggen'],
    ['23A','Veiligheid en privacy','rechten, plichten en risico\'s bij gegevens'],
    ['23B','Jezelf en de ander','bewuste keuzes, gezondheid en online identiteit'],
    ['23C','Technologie en samenleving','regels, ethische vragen en macht van techbedrijven']]}
};
// kd-tekst naar codes: 'po 22A · vo 21A' -> po:22A, vo:21A
function kdCodes(kd){ const uit=new Set();
  String(kd||'').split('·').forEach(seg=>{ const sec=(seg.match(/\b(po|vo)\b/)||[])[1]; if(sec) (seg.match(/\b2[1-4][A-D]\b/g)||[]).forEach(c=>uit.add(sec+':'+c)) });
  return [...uit] }
const kerndoelAanbod = (sec,code,niv) => { const th=THEMAS.filter(t=>niv>=t.van&&niv<=t.tot&&kdCodes(t.kd).includes(sec+':'+code));
  return {th,lds:LDS.filter(l=>l.niv===niv&&th.some(t=>t.nr===l.tv))} };
SCHERMEN.kerndoelen=function(p){
  const open=Object.entries(KERNDOELEN).filter(([,x])=>Math.max(...x.niv)<=NIV_OPEN), wens=(p&&p.sec)||DOC.kdSec, sec=open.some(([k])=>k===wens)?wens:'po'; DOC.kdSec=sec; const K=KERNDOELEN[sec];
  const cel=(code,n)=>{ const a=kerndoelAanbod(sec,code,n); return a.lds.length?`<td class="kdcel"><span title="${esc(a.th.map(t=>t.naam).join(', '))}">${a.lds.length}</span></td>`:'<td class="kdcel leeg">–</td>' };
  return `<div class="wrap"><div class="top geenprint"><button class="terug" onclick="go(S&&S.niv?'home':DOC.data?'docent':'welkom')">← Terug</button><h1>Kerndoelenkaart</h1><button class="knop zacht klein" onclick="window.print()">🖨 Printen</button></div>
   <h1 class="alleenprint">Kerndoelenkaart digitale geletterdheid · ${esc(K.naam)}</h1>
   <p class="zacht">Het getal is het aantal leerdoelen in de app bij dit kerndoel, op dit niveau. Alles in de app is op het scherm te oefenen. Echt samen ontwerpen, bouwen en presenteren hoort bij uw eigen lessen.</p>
   ${open.length<2?'':`<div class="nivkeuze geenprint" role="group" aria-label="Schoolsoort">${open.map(([k,x])=>`<button class="${k===sec?'aan':''}" onclick="go('kerndoelen',{sec:'${k}'})">${esc(x.naam)}</button>`).join('')}</div>`}
   <div class="kaart tabelwrap" style="margin-top:12px"><table class="kdtabel"><thead><tr><th>Kerndoel</th>${K.niv.map(n=>`<th>Niv. ${n}<br><span class="zacht klein">${esc(NIVEAUS[n-1].ref)}</span></th>`).join('')}</tr></thead>
   <tbody>${K.doelen.map(([code,naam,uit])=>`<tr><th scope="row">${esc(code)} ${esc(naam)}<br><span class="zacht klein">${esc(uit)}</span></th>${K.niv.map(n=>cel(code,n)).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="zacht klein">Bron: SLO, definitieve conceptkerndoelen burgerschap en digitale geletterdheid (juli 2025), hier kort samengevat. Afgedrukt op ${new Date().toLocaleDateString('nl-NL')}.</p>
  </div>${VOET()}`;
};

// ===== Ouderoverzicht: wekelijks rapportje (sterk, moeite, tip voor thuis), te printen of te delen =====
// Gebruikt alleen wat al op het apparaat staat; er worden geen nieuwe persoonsgegevens verzameld.
// Tips: samen praten over nieuws, regels en keuzes thuis is het krachtigst (gesprek aan tafel, voorbeelden uit de buurt).
const THUISTIP = {
  apparaten:['Zoek samen in huis naar apparaten met een computer erin. Wat is de invoer en wat is de uitvoer?','Kijk samen bij de instellingen van een telefoon: hoeveel opslag is er, en wat neemt de meeste ruimte in?'],
  bestanden:['Laat uw kind een tekening of foto opslaan met een duidelijke naam en die later zelf terugvinden.','Ruim samen een volle map op en maak een back-up van foto\'s die u niet kwijt wilt.'],
  netwerk:['Zoek samen het kastje dat thuis voor wifi zorgt en praat over wat er gebeurt als het uitstaat.','Bekijk samen een kaart van de internetkabels onder zee. Welke landen zijn met Nederland verbonden?'],
  data:['Turf samen een week iets, zoals het weer of de vogels in de tuin, en maak er een grafiek van.','Zoek samen een grafiek in het nieuws: wat laat hij zien, en wie zijn er gevraagd?'],
  ai:['Stel samen een vraag aan een chatbot en controleer het antwoord in een boek of op een goede site.','Praat over huiswerk en AI: wanneer helpt het bij leren, en wanneer sla je het leren over?'],
  stappen:['Speel robot: uw kind geeft u opdrachten om door de kamer te lopen. Doe precies wat het zegt.','Laat uw kind een recept schrijven dat iemand anders kan volgen zonder vragen te stellen.'],
  code:['Bedenk samen als-dan-regels voor thuis: als het regent, dan nemen we de paraplu.','Vraag uw kind een zelfgemaakt programma uit te leggen, regel voor regel.'],
  maken:['Maak samen een filmpje of kaart voor een familielid. Laat uw kind eerst een plan tekenen.','Bekijk samen van wie een foto op internet is en of je die mag gebruiken.'],
  zoeken:['Laat uw kind een vraag bedenken en zelf twee goede zoekwoorden kiezen.','Vergelijk samen twee websites over hetzelfde onderwerp. Welke vertrouwt u meer, en waarom?'],
  veilig:['Bedenk samen een wachtzin van een paar losse woorden (en gebruik die van het voorbeeld niet echt).','Bekijk samen een nepbericht en zoek de signalen: haast, een vreemde link, een vraag om geld.'],
  samen:['Spreek samen af wanneer de schermen uitgaan, ook die van uzelf.','Vraag uw kind of een foto gedeeld mag worden voordat u hem in de familieapp zet.'],
  wereld:['Vraag opa of oma welke apparaten er vroeger niet waren. Wat was toen makkelijker of moeilijker?','Kies samen een gratis app en zoek uit hoe de maker eraan verdient.']
};
// Wat ouders beter niet doen: één zin per thema.
const NIET_DOEN = {
  apparaten:'Neem het apparaat niet meteen over als iets niet lukt; laat uw kind eerst zelf zoeken.',
  bestanden:'Ruim de bestanden van uw kind niet zelf op; laat het zelf namen en mappen kiezen.',
  netwerk:'Zeg niet dat "de wifi" en "het internet" hetzelfde zijn; dat brengt uw kind in de war.',
  data:'Trek geen grote conclusies uit een paar voorbeelden; vraag samen: over hoeveel mensen gaat dit?',
  ai:'Doe niet alsof een chatbot een persoon is die altijd gelijk heeft.',
  stappen:'Verbeter een foute stap niet meteen; laat uw kind zelf ontdekken waar het misgaat.',
  code:'Zeg niet dat programmeren alleen iets is voor wie goed is in rekenen; oefenen telt.',
  maken:'Verbeter het werk niet zelf; vraag wat uw kind er nog aan wil veranderen.',
  zoeken:'Geef niet meteen het antwoord; laat uw kind eerst zelf een zoekwoord bedenken.',
  veilig:'Word niet boos als uw kind op iets verkeerds klikte; dan vertelt het de volgende keer niets.',
  samen:'Gebruik schermtijd niet als enige beloning of straf; dan wordt het alleen maar belangrijker.',
  wereld:'Zeg niet dat techniek alleen maar slecht of alleen maar goed is; zoek samen beide kanten.'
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
  const r=[`Digitaal op Niveau · weekoverzicht van ${naam} (${S.klas}), week van ${new Date(weekBegin()).toLocaleDateString('nl-NL',{day:'numeric',month:'long'})}`,'',
    `Niveau ${o.n}${NIVEAUS[o.n-1]&&NIVEAUS[o.n-1].ref?' ('+NIVEAUS[o.n-1].ref+')':''}. Deze week ${o.min} minuten geoefend aan ${o.geoefend} onderwerpen.`,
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
   <div class="kaart"><p style="margin-top:0">Dit is het weekoverzicht van <b>${naam}</b> (${esc(S.klas)}), nu op <b>niveau ${o.n}</b>${NIVEAUS[o.n-1]&&NIVEAUS[o.n-1].ref?' · '+esc(NIVEAUS[o.n-1].ref):''}.</p>
    <div class="statstrook"><div><b>${o.min}</b><span>minuten deze week</span></div><div><b>${o.geoefend}</b><span>onderwerpen geoefend</span></div><div><b>${o.fbNieuw}</b><span>nieuwe fouten om te herhalen</span></div></div>
    <div style="margin-top:14px">${o.dom.map(x=>`<div class="minirij"><span>${esc(x.d.kort||x.d.naam)}</span>${balk(x.b,x.d.k)}<b>${stand(x.b)}</b></div>`).join('')}</div></div>
   <div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:#1b6e4c">Gaat goed</span>${o.sterk.length?`<ul class="ouderlijst">${o.sterk.map(chip).join('')}</ul>`:`<p class="zacht">Deze week nog niets duidelijk sterk. Een paar korte oefenmomenten helpen al.</p>`}
    <span class="eyebrow" style="color:var(--fout);display:block;margin-top:14px">Kost nog moeite</span>${o.moeite.length?`<ul class="ouderlijst">${o.moeite.map(chip).join('')}</ul>`:`<p class="zacht">Niets opvallends.</p>`}</div>
   ${tip?`<div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:var(--knop)">Tip voor thuis</span><p>${esc(tip[S.niv<=6?0:1])}</p>${niet?`<p><b>Doe liever niet:</b> ${esc(niet)}</p>`:''}<p class="zacht klein">Kort en vaak werkt beter dan lang: tien minuten per dag is genoeg. Samen praten over het nieuws en over keuzes helpt het meest. Vraag vooral: "Waarom vind je dat?" en "Hoe weet je dat?" Uw eigen mening hoeft uw kind niet over te nemen.</p></div>`:''}
   <p class="zacht klein" style="margin-top:14px">Wat de woorden betekenen: <b>stevig</b> = gaat meestal goed, <b>op weg</b> = gaat steeds beter, <b>in opbouw</b> = net begonnen of nog lastig. Het niveau in de app is een indicatie, geen schooloordeel. Wie ziet wat: de docent ziet de voortgang en fouten van de klas; u ziet dit overzicht hier, en het niveau en de voortgang in het ouderportaal op op-niveau.nl.</p>
   <div class="voet" style="justify-content:flex-start"><button class="knop" onclick="window.print()">Printen of als pdf bewaren</button><button class="knop zacht" onclick="ouderKopieer()">Tekst kopiëren</button><button class="knop zacht" onclick="go('home')">Terug</button></div></div>`;
};
function ouderKopieer(){ const t=ouderTekst(ouderData()); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>melding('Gekopieerd. Plak het in een mail of app.')).catch(()=>{ prompt('Kopieer deze tekst:',t) }) }

// ===== Oefentoetsen onder toetsomstandigheden: eindtoets basisschool en toetsen per leerjaar in de onderbouw =====
// Vaste tijd met klok, geen uitleg of hulp tijdens de toets. De verdeling over de domeinen volgt de nadruk van de
// kerndoelen (po en onderbouw).
// Een oefentoets verandert het niveau niet en levert geen diploma op; fouten gaan wel naar de foutenbank.
const EXAMENS=[
  {id:'po',naam:'Eindtoets basisschool · digitale geletterdheid',ref:'groep 8',niveaus:[5,6],n:30,min:40,voor:'Voor groep 7 en 8',info:'Systemen, data en AI, programmeren, maken, informatie en veiligheid door elkaar. Zo zie je of je klaar bent voor de brugklas.',verdeling:{S:.2,D:.2,P:.2,M:.1,I:.1,V:.2}},
  {id:'ob',naam:'Eindtoets onderbouw · digitale geletterdheid',ref:'klas 2-3',niveaus:[8,9],n:30,min:45,voor:'Voor klas 2 en 3',info:'Alle domeinen door elkaar, op het niveau van het eind van de onderbouw.',verdeling:{S:.2,D:.2,P:.2,M:.1,I:.1,V:.2}},
].filter(e=>Math.max(...e.niveaus)<=NIV_OPEN);
SCHERMEN.oefentoets=function(){
  const laatste=id=>(S.toetsen||[]).filter(t=>t.soort==='Oefentoets'&&t.examen===id).slice(-1)[0];
  return `<div class="wrap smal"><div class="top"><h1>Oefentoets</h1></div><p class="zacht">Oefen onder toetsomstandigheden: met een vaste tijd en zonder uitleg tussendoor. De klok is verborgen tot je hem zelf aanzet; in de laatste 5 minuten zie je hem altijd. Na afloop zie je je score per domein en bekijk je je fouten.</p>
   ${EXAMENS.map(e=>{ const l=laatste(e.id); return `<div class="kaart" style="margin-top:14px"><span class="eyebrow" style="color:var(--knop)">${esc(e.voor)} · ${e.ref}</span><h2 style="margin:6px 0">${esc(e.naam)}</h2><p>${esc(e.info)}</p><p class="zacht klein">${e.n} opgaven · ${Math.round(e.min*(S.rustig?1.5:1))} minuten${S.rustig?' (met extra tijd)':''}${l?` · vorige keer ${l.totaal}% (${datumKort(l.tijd)})`:''}</p><div class="voet" style="justify-content:flex-start"><button class="knop" onclick="startOefentoets('${e.id}')">Start oefentoets</button></div></div>` }).join('')}</div>`;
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
  const e=EXAMENS.find(x=>x.id===id); if(!e) return go('home'); const items=maakToetsVolgensWijzer(e,'toets');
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
  else { const d=JSON.parse(localStorage.getItem(DEV_VLAG+'-staat')); if(d.niv>NIVEAUS.length) localStorage.setItem(DEV_VLAG+'-staat',JSON.stringify(devStaat(NIVEAUS.length))) } }catch(e){} }
function devReset(){ if(!confirm('Voortgang van het ontwikkelaarsprofiel wissen?')) return; S=devStaat(S.niv||NIVEAUS.length); bewaar(false); melding('Voortgang gewist.'); go('dev') }
function devNiveau(n){ S.niv=n; S.max=NIVEAUS.length; bewaar(false); go('dev') }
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
  const n=S.niv, N=NIVEAUS[n-1];
  const lds=d=>LDS.filter(l=>l.niv===n&&l.dom===d.id);
  return `<div class="wrap"><div class="top"><h1>🛠 Ontwikkelaar</h1><span class="chip">Niets gaat naar de server</span></div>
   <div class="kaart"><span class="eyebrow" style="color:var(--knop)">Niveau kiezen</span>
    <div class="devniv">${NIVEAUS.map((x,i)=>`<button class="${i+1===n?'aan':''}" onclick="devNiveau(${i+1})">${i+1}</button>`).join('')}</div>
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

// Digitaal op Niveau © 2026 Op Niveau. Contactformulier en demofilmpje.
// Contact: een knop die het eigen mailprogramma opent. Geen formulier: er is geen server die het bericht ontvangt, en zo vraagt de
// app niet om een naam of adres. De naam van het kind staat nergens vooraf ingevuld (keuring 16, 24-12-2026).
// Demofilm: een kort filmpje (demo/demo.mp4) in een venster boven de pagina, met ondertiteling (demo/ondertitels.vtt).
const CONTACT_MAIL = 'info@op-niveau.nl';
const DEMOFILM = null;   // nog geen demofilmpje voor Digitaal op Niveau: zet hier {src,poster,vtt,duur} zoals in Rekenen op Niveau

const contactMailto = () => `mailto:${CONTACT_MAIL}?subject=${encodeURIComponent('Vraag over Digitaal op Niveau')}`;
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

// ===== De computerkaart die volloopt (dashboard) =====
// Zoals de tijdlijn bij Geschiedenis op Niveau en de kaart bij Topo: per domein de thema's, met een balk die volloopt
// met wat de leerling beheerst en per thema een bolletje voor elk niveau waarop het thema terugkomt. Een bolletje kleurt
// vol als dat niveau van het thema beheerst is (80% of meer), half als er al aan gewerkt is, en is gestippeld als het
// niveau nog komt. Een thema is "beheerst" bij 80% (gemiddelde van alle leerdoelen tot en met het eigen niveau).
const thLds = (nr,niv=S.niv) => LDS.filter(l=>l.tv===nr&&l.niv<=niv);
function thB(nr,niv=S.niv){ const l=thLds(nr,niv); if(!l.length) return 0; return Math.round(l.reduce((a,x)=>a+ldS(x.id).b,0)/l.length) }
function thNivStand(t,n){ if(n>S.niv) return 'later'; const l=LDS.filter(x=>x.tv===t.nr&&x.niv===n); if(!l.length) return 'nog';
  const b=l.reduce((a,x)=>a+ldS(x.id).b,0)/l.length; return b>=DREMPEL?'af':l.some(x=>ldS(x.id).n)?'bezig':'nog' }
const thRef = n => (NIVEAUS[n-1]||{}).ref||'';
function themaKaart(){
  const n=S.niv, open=THEMAS.filter(t=>t.van<=n), af=open.filter(t=>thB(t.nr)>=DREMPEL).length;
  const rij=t=>{ const later=t.van>n, b=later?0:thB(t.nr), nu=!later&&t.van>=n-1;
    return `<button class="tlrij${b>=DREMPEL?' af':''}${nu?' focus':''}${later?' later':''}" onclick="go('thema',{th:${t.nr}})" title="${esc(t.naam)}">
      <span class="tlnr">${t.ic||''}</span><span class="tlnaam"><b>${esc(t.naam)}</b><small>${later?'vanaf '+esc(thRef(t.van).toLowerCase()):nu?'nieuw op jouw niveau':esc(thRef(t.van))+' t/m '+esc(thRef(t.tot).toLowerCase())}</small></span>
      <span class="tlbalk"><i style="width:${b}%"></i></span><span class="tlpct">${later?'🔒':b>=DREMPEL?'✓':b+'%'}</span>
      <span class="tlvensters">${Array.from({length:t.tot-t.van+1},(_,i)=>t.van+i).map(k=>`<i class="${thNivStand(t,k)}" title="Niveau ${k}"></i>`).join('')}</span></button>` };
  return `<div class="kaart tijdlijn"><div class="tlkop"><h3 class="kaartkop">Jouw computerkaart</h3><span class="zacht klein">${af} van ${open.length} thema's beheerst</span></div>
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
    <p class="zacht klein" style="margin-top:14px">Hoort bij: kerndoelen digitale geletterdheid (${esc(NIV_OPEN<9?String(t.kd||'').replace(/ · vo .*/,''):t.kd||'')}).</p>
    <div class="voet" style="justify-content:center;margin-top:24px">${i>0?`<button class="knop rand" onclick="go('thema',{th:${buren[i-1].nr}})">← ${esc(buren[i-1].naam)}</button>`:''}${i<buren.length-1?`<button class="knop rand" onclick="go('thema',{th:${buren[i+1].nr}})">${esc(buren[i+1].naam)} →</button>`:''}</div>
   </div>${VOET()}`;
};

// ===== Zelfcheck: open opdracht zelf nakijken (gedeeld bestand, in elk vak gelijk) =====
// Regel (Sander 12-12): open schrijf-, spreek- en uitlegopdrachten blijven. De app geeft een gratis check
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
// Een samenstelling telt alleen als ze in de kernlijst staat (keuring 16, punt 5 r3): 'cel|eicel|zaadcel', 'geld|zakgeld'.
// Een vrije regel voor woorddelen achteraan gaf te vaak een vals goed (scheidsrechter/echter, controleren/leren, voorbeelden/beelden).
function zcBevat(woorden, kern) {
  return String(kern).split('|').some(k => {
    const delen = zcWoorden(k); if (!delen.length) return false;
    if (delen.length > 1) { const zin = ' ' + woorden.join(' ') + ' '; return zin.includes(' ' + delen.join(' ') + ' '); }   // woordgroep: precies zo
    const d = delen[0], s = zcStam(d), vormen = zcVormen(d), stamMag = s.length >= 4 && !ZC_VOEGWOORD.has(d);
    return woorden.some(w => vormen.has(w) || (stamMag && w.startsWith(s))) || zcScheidbaar(woorden, d);
  });
}
const zcStam = w => w.length >= 6 ? w.slice(0, w.length - 2) : w;
// Functiewoorden: alleen als heel woord (geen vormen, geen stam): dans/dan, Alkmaar/maar, echt/echter.
const ZC_VOEGWOORD = new Set(['dan', 'dus', 'maar', 'want', 'en', 'of', 'als', 'omdat', 'doordat', 'zodat', 'terwijl', 'toen', 'tenzij', 'hoewel', 'noch', 'echter', 'toch']);
// Vormen van een kernwoord (keuring 16, 27-12): meervoud en verkleinwoord ook bij korte woorden (bus: bussen, busje, busjes)
// en meervoud met klinkerwissel (vraag: vragen, staat: staten). Een voegwoord heeft geen vormen (dan/dans, want/wanten).
// Verkleinwoord: -tje na een klinker of na een lange klank + l/n/r (stoeltje, deurtje), -etje na een korte klank + l/m/n/r
// (balletje, pennetje), anders -je (gasje, busje). Niet "gastje".
function zcVormen(d) {
  const v = new Set([d]); if (ZC_VOEGWOORD.has(d)) return v;
  [d + 's', d + 'en', d + 'je', d + 'jes'].forEach(x => v.add(x));
  if (/[aeiouy]$|[aeiou]{2}[lnr]$|[lnr]$/.test(d) && !/^(.*[^aeiou])?[aeiou][lnr]$/.test(d)) { v.add(d + 'tje'); v.add(d + 'tjes'); }
  const kort = d.match(/^(.*[^aeiou])?([aeiou])([bdfgklmnprst])$/); if (kort) { const dd = d + kort[3]; v.add(dd + 'en'); if (/[lmnr]/.test(kort[3])) { v.add(dd + 'etje'); v.add(dd + 'etjes'); } }
  const lang = d.match(/^(.*?)([aeou])\2([^aeiou])$/); if (lang) { const z = { f: 'v', s: 'z' }[lang[3]] || lang[3]; v.add((lang[1] || '') + lang[2] + z + 'en'); v.add((lang[1] || '') + lang[2] + lang[3] + 'en'); }
  if (/[aeiou][fs]$/.test(d)) v.add(d.slice(0, -1) + (d.endsWith('f') ? 'v' : 'z') + 'en');   // brief: brieven, huis: huizen
  return v;
}
// Gescheiden werkwoord (keuring 16, 27-12): "anders gooien ze het weg" telt voor weggooien/weggegooid. Alleen bij een werkwoord
// (kernwoord op -en of een voltooid deelwoord), alleen met echte vervoegingen van de rest (gooi, gooit, gooien, gooide, gegooid)
// en het partikel staat ná die vorm, zoals in een gewone zin ("Na het eten delen ze" is geen nadelen, punt 5 r3).
// Ook als één woord met ge- binnenin: opgelost, weggegooid, opgeruimd.
const ZC_PARTIKELS = ['terug', 'samen', 'door', 'over', 'weg', 'aan', 'uit', 'mee', 'toe', 'vast', 'los', 'op', 'af', 'in', 'om', 'na'];
function zcScheidbaar(woorden, d) {
  const p = ZC_PARTIKELS.find(x => d.startsWith(x) && d.length - x.length >= 4); if (!p) return false;
  let rest = d.slice(p.length); const deelwoord = /^ge[^e]/.test(rest) && /[dt]$/.test(rest);
  if (!deelwoord && !/en$/.test(rest)) return false;   // geen werkwoord: afweer, afstand, insect, aanmelding
  if (deelwoord) rest = rest.slice(2);   // weggegooid: gegooid -> gooid
  const stam = rest.replace(/(en|d|t)$/, '').replace(/([^aeiou])\1$/, '$1'), stammen = new Set([stam]);
  const cvc = stam.match(/^(.*[^aeiou])?([aeou])([^aeiou])$/); if (cvc && /en$/.test(rest) && !/([^aeiou])\1en$/.test(rest)) stammen.add((cvc[1] || '') + cvc[2] + cvc[2] + cvc[3]);   // eten: eet
  // verleden tijd met 't kofschip: -te/-ten na t, k, f, s, ch, p, anders -de/-den (ruimde, niet ruimte)
  const vormen = new Set(), heel = new Set(); stammen.forEach(x => { const t = /(t|k|f|s|ch|p)$/.test(x) ? 't' : 'd'; ['', 't', 'en', t + 'e', t + 'en'].forEach(u => vormen.add(x + u)); vormen.add('ge' + x + t); vormen.add('ge' + x + 'en'); heel.add(p + 'ge' + x + t); heel.add(p + 'ge' + x + 'en'); });
  vormen.add(rest);
  if (woorden.some(w => heel.has(w))) return true;
  return woorden.some((w, i) => w !== p && vormen.has(w) && woorden.indexOf(p, i + 1) > i);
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

const INTRO_JONG = {
  apparaten:{1:['Een tablet en een telefoon zijn computers.','Jij doet iets. Je tikt of je typt.','Dan doet het apparaat iets terug.'],
    3:['Wat jij erin stopt, heet invoer. Je typt, tikt of praat.','Wat het apparaat teruggeeft, heet uitvoer. Dat is beeld of geluid.','Ook een magnetron en een auto hebben een kleine computer.']},
  bestanden:{1:['Je kunt je tekening bewaren op de tablet.','Dat heet opslaan.','Geef je werk een goede naam. Dan vind je het terug.'],
    3:['Een bestand bewaar je, zoals een foto of een filmpje.','Bestanden zet je bij elkaar in een map.','Kies een naam die zegt wat erin zit.']},
  netwerk:{3:['Internet verbindt computers over de hele wereld.','Met een browser bekijk je websites.','Via wifi heb je zonder draad verbinding met het kastje in huis.']},
  data:{1:['Je kunt dingen tellen en sorteren.','Zet je het in een rijtje? Dan zie je het snel.','Zo zie je wat het meeste is.'],
    3:['Gegevens zijn dingen die je weet of meet.','In een tabel staan gegevens in rijen en kolommen.','In een grafiek zie je snel wat het meeste is.']},
  ai:{3:['Sommige computers lijken slim. Dat noemen we AI.','AI leert van heel veel voorbeelden.','AI is geen mens en maakt ook fouten. Blijf dus zelf nadenken.']},
  stappen:{1:['Een robot doet precies wat jij zegt.','Zeg dus elke stap.','De volgorde is ook belangrijk.'],
    3:['Een stappenplan vertelt precies wat je na elkaar moet doen.','Een computer raadt niet wat je bedoelt.','Klopt het niet? Loop de stappen één voor één na.']},
  code:{3:['Een programma is een rij opdrachten voor de computer.','Met een herhaling hoef je niet alles steeds opnieuw te schrijven.','Met als-dan kan de computer kiezen.','Een fout in een programma heet een bug.']},
  maken:{1:['Op een computer kun je iets maken.','Zoals een tekening of een filmpje.','Bedenk eerst: voor wie maak ik het?'],
    3:['Maak eerst een plan: wat maak je en voor wie?','Laat je werk aan iemand zien en maak het daarna beter.','Gebruik je iets van een ander? Zet de naam van de maker erbij.']},
  zoeken:{1:['Wil je iets weten? Dan kun je zoeken.','Kies woorden die goed passen.','Niet alles op internet is waar.'],
    3:['Zoek met een paar precieze woorden, niet met een hele zin.','Bovenaan staan soms advertenties.','Kijk van wie de site is. Zegt een andere site hetzelfde?']},
  veilig:{1:['Je wachtwoord is geheim.','Zeg je naam en adres niet tegen vreemden.','Zie je iets engs? Vraag een volwassene.'],
    3:['Een goed wachtwoord is lang en moeilijk te raden.','Je naam, adres en school zijn persoonsgegevens. Deel ze niet zomaar.','Krijg je een raar bericht? Klik niet en vraag hulp.']},
  samen:{1:['Wees ook aardig op een scherm.','Vraag eerst of een foto mag.','Neem op tijd pauze.'],
    3:['Een grapje in een appje kan gemeen overkomen.','Vraag altijd toestemming voordat je een foto van iemand deelt.','Doet iemand online gemeen? Vertel het aan een volwassene.']},
  wereld:{3:['Techniek maakt veel dingen makkelijker.','Aan techniek zitten ook nadelen, zoals afval en afleiding.','Een gratis app verdient vaak geld met reclame.']}
};

// Gespreksvragen: [groep 3-6, vanaf groep 7]. Altijd vrijwillig; het antwoord wordt nergens bewaard.
const GESPREK = {
  apparaten:['Welke apparaten bij jullie thuis hebben een computer erin?','Welk apparaat kun jij niet missen? Wat zou je doen als het een week stuk is?'],
  bestanden:['Waar bewaren jullie thuis foto\'s? Kun je een oude foto snel vinden?','Welke bestanden zou jij heel erg missen als ze weg waren? Heb je er een kopie van?'],
  netwerk:['Wat doen jullie thuis allemaal via internet?','Wat gaat er in Nederland mis als internet een dag niet werkt?'],
  data:['Wat zou jij een week lang willen tellen of meten? Waarom?','Welke gegevens over jou verzamelen apps volgens jou? Wat vind je daarvan?'],
  ai:['Mag een robot jouw huiswerk maken? Waarom wel of niet?','Waarvoor zou jij AI wel gebruiken, en waarvoor niet?'],
  stappen:['Leg aan iemand uit hoe je een boterham smeert. Vergeet je geen stap?','Voor welke klus thuis zou jij een algoritme willen schrijven?'],
  code:['Als jij een spel mocht maken, wat gebeurt er dan als je wint?','Welk programma zou jouw school of familie echt helpen?'],
  maken:['Wat zou jij willen maken op de computer? Voor wie?','Hoe zou jij het vinden als iemand jouw werk gebruikt zonder je naam te noemen?'],
  zoeken:['Hoe zoek jij iets op? Hoe weet je of het klopt?','Wanneer geloof jij iets online meteen? Is dat slim?'],
  veilig:['Wat doe jij als je iets engs ziet op een scherm?','Welke afspraken over privacy hebben jullie thuis? Missen er nog afspraken?'],
  samen:['Wat vind jij aardig als iemand je een bericht stuurt?','Wanneer helpt je telefoon je, en wanneer zit hij je in de weg?'],
  wereld:['Welke uitvinding vind jij het handigst? Heeft die ook een nadeel?','Wie moet bepalen wat grote techbedrijven mogen: de overheid, de bedrijven of wijzelf?']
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
// precies de begrippen die de begrippenvraag van dit niveau vraagt (t.introPool, hooguit 8), anders de 4 nieuwste
function introBegrippen(t,n){
  const p=t.introPool&&t.introPool[n]; if(p&&p.length) return p.slice().sort((a,c)=>c[2]-a[2]);
  return t.begrippen.filter(x=>x[2]<=n&&!(x[3]<n)).sort((a,c)=>c[2]-a[2]).slice(0,4);
}
// een niveau met nieuwe begrippen krijgt een eigen uitleg vooraf (eerst leren, dan oefenen); verder één per band
// (alleen op het eigen niveau van het kind; een vraag van een niveau hoger of lager valt onder de uitleg van de band)
const introSleutel = (t,n) => n===(typeof S!=='undefined'&&S&&S.niv)&&t.begrippen.some(x=>x[2]===n&&!(x[3]<n))?t.id+'.n'+n:t.id+'.'+introBand(n);
// de uitleg vooraf gaat altijd over het eigen niveau van het kind (of het eerste niveau van het thema),
// ook als de eerste vraag een herhaalvraag van lager of een uitdaging van hoger is
const introNiv = it => { const t=introThema(it); return Math.max(t?t.van:1, S.niv||it.niv) };
function introThema(it){ const ld=it&&LD[it.ld]; return ld&&THEMAS[ld.tv-1] }
function introNodig(it){
  if(!it||typeof SES==='undefined'||!SES||SES.soort!=='oefen'||['herhaal','spiegel','onderhoud','succes'].includes(it.bron)) return false;
  if(SES.introGehad||SES.ctx&&(SES.ctx.opdracht||SES.ctx.les||['fouten','herhaal'].includes(SES.ctx.modus))) return false;   // bij een opdracht van de docent
  const t=introThema(it); if(!t) return false;
  return !((S.intro||{})[introSleutel(t,introNiv(it))]);
}
let INTRO_IT=null;
const _toonItemIntro=toonItem;
toonItem=function(it){
  if(introNodig(it)){ INTRO_IT=it; SES.introGehad=true; const t=introThema(it); go('intro',{th:t.nr,niv:introNiv(it)}); introVoorlezen(introNiv(it)); return }
  return _toonItemIntro(it);
};
function introVoorlezen(niv){ if(niv<=2&&typeof autoLezen==='function'&&autoLezen()) setTimeout(()=>{ try{ if(!bezigMetVoorlezen()) voorlezen() }catch(e){} },450) }
function introKlaar(){
  const p=param||{}, t=THEMAS[(+p.th||1)-1], n=+p.niv||S.niv; S.intro=S.intro||{};
  if(t){ S.intro[t.id+'.g'+n]=Date.now(); S.intro[introSleutel(t,n)]=Date.now();   // .g = de woorden van precies dit niveau zijn getoond (kiezen uit 3 bij oefenen)
    S.intro[t.id+'.'+introBand(n)]=S.intro[t.id+'.'+introBand(n)]||Date.now(); for(let m=t.van;m<n;m++){ S.intro[t.id+'.n'+m]=S.intro[t.id+'.n'+m]||Date.now(); S.intro[t.id+'.'+introBand(m)]=S.intro[t.id+'.'+introBand(m)]||Date.now() } }   // band en lagere niveaus van dit thema tellen als gezien
  bewaar(false);
  try{ stopVoorlezen() }catch(e){}
  let it=INTRO_IT; INTRO_IT=null;
  // keuring 16 (25-12, H1): een begripsvraag werd gemaakt vóór de uitleg vooraf; maak hem opnieuw, zodat de eerste vraag na de
  // uitleg ook al de situatie of 'kiezen uit 3' krijgt (dat kan pas als de uitleg getoond is)
  if(it&&/\.\d+b$/.test(it.ld)&&typeof maakItem==='function'){ try{ const nw=maakItem(it.ld,{trede:it.trede,bron:it.bron,vorm:it.vorm}); if(nw){ for(const k of ['tussen','leeropdracht','herkomst']) if(it[k]!==undefined) nw[k]=it[k];
    if(SES&&SES.tw&&SES.tw.length) SES.tw[SES.tw.length-1]=tweelingSleutels(nw);   // keuring 16 (L1-2): de nieuwe vraag in de tweelinglijst, anders komt hij meteen terug
    it=nw } }catch(e){} }
  if(it) _toonItemIntro(it); else go('thema',{th:p.th});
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
const GESPREK_SLEUTEL='don-gesprek';   // alleen welke vragen al getoond zijn (thema.band), nooit een antwoord
function gesprekGehad(){ try{ return JSON.parse(localStorage.getItem(GESPREK_SLEUTEL)||'{}')||{} }catch(e){ return {} } }
function gesprekNoteer(k){ try{ const g=gesprekGehad(); g[k]=1; localStorage.setItem(GESPREK_SLEUTEL,JSON.stringify(g)) }catch(e){} }
function gesprekVraag(t,n){ const v=GESPREK[t.id]; if(!v) return null; return n<=4?(v[0]||null):(v[1]||null) }
const _startOefenGesprek=startOefen;
startOefen=function(ctx,vormenVan){ if(ctx&&(ctx.niv>NIV_OPEN||(ctx.ld&&!LD[ctx.ld]))) return go('home');   // dicht niveau (core.js)
  const r=_startOefenGesprek(ctx,vormenVan); try{ if(SES&&SES.soort==='oefen'){ const n=(ctx&&ctx.niv)||S.niv; SES.thStart=THEMAS.map(t=>thB(t.nr,n)) } }catch(e){} return r };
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
groeiTekst=function(n,p,g){ return n>=NIVEAUS.length&&!(S.diplomas&&S.diplomas[n])&&klaarVoorToets(n)?`<b>Klaar voor de toets van ${nivTekst(n)}.</b> Dat is het hoogste niveau. Je bent er bijna!`:_groeiTekstTop(n,p,g) };

// Digitaal op Niveau © 2026 Op Niveau. Keuring 16 (23-12-2026): twee vragen over hetzelfde komen nooit samen in een ronde of toets.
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
uniekItem=function(maak,gezien){ const voor=new Set(gezien), it=_uniekItemKern(maak,gezien), dubbel=x=>sleutelsVan(x).some(k=>voor.has(k));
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

// ===== Uitlegfilmpjes (Digitaal op Niveau, overgenomen van Rekenen PR 179) =====
// De filmpjes staan op op-niveau.nl/uitleg/films (één plek voor alle vakken). films.json geeft {id,vak,groep,titel},
// koppeling.json per vak: film-id -> lijst leerdoel-id's. Lukt het laden niet (offline, nog niet live), dan is er
// gewoon geen filmknop. Wat het kind bekeken heeft, blijft alleen op dit apparaat (localStorage, nooit naar de server).
// Adaptief: na 2 fouten op hetzelfde leerdoel in één sessie een kaartje met één zin uitleg en "Bekijk de uitleg"
// (nooit verplicht, hoogstens 1x per dag per leerdoel). Na het filmpje: een makkelijkere vraag van hetzelfde leerdoel.
// testlink (raw.githack.com): films van een testtak van doorsturen-op-niveau, kies met ?filmref=<tak of commit>
const FILM_TEST=location.hostname==='raw.githack.com'?(new URLSearchParams(location.search).get('filmref')||'claude/project-thread-n6mjf8').replace(/[^\w./-]/g,''):'';
const FILM_BASIS=FILM_TEST?'https://raw.githack.com/Groefsema1984/doorsturen-op-niveau/'+FILM_TEST+'/uitleg/films/':'https://op-niveau.nl/uitleg/films/', FILM_VAK='digitaal', FILM_SLEUTEL='opn-films-'+FILM_VAK, FILM_FOUTEN=2;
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
  return `<div class="filmkaart"><span class="eyebrow">Uitlegfilmpje</span>${zin?`<p>${zin}</p>`:''}<p class="klein zacht">In het filmpje "${esc(f.titel)}" zie je hoe het werkt.</p>${filmBeeld(f,it.ld)}</div>`;
}
// knop bij de leeropdracht van een nieuw leerdoel (vraag.js leeropdrachtHtml)
function filmBijNieuw(ld){
  const f=filmVoorLd(ld); if(!f) return '';
  return `${filmBeeld(f)}`;
}
// Het filmpje staat meteen als beeld (poster) in de vraag of de feedback: één tik en het speelt af (wens Sander 25-12).
// Geen knop en geen los venster meer. Bij afspelen: voorlezen stopt, andere filmpjes pauzeren, "bekeken" lokaal.
function filmVideo(f){
  const ot=typeof filmOndertitel!=='function'||filmOndertitel();
  return `<video class="filmvideo" controls playsinline preload="none" crossorigin="anonymous" data-film="${f.id}" aria-label="Uitlegfilmpje: ${esc(f.titel)}" poster="${filmUrl(f,'-poster.jpg')}"><source src="${filmUrl(f,'.mp4')}" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="${filmUrl(f,'.vtt')}"${ot?' default':''}></video>`;
}
function filmBeeld(f,ld){
  const probeer=ld&&LD[ld]&&scherm==='quiz'&&typeof SES!=='undefined'&&SES&&SES.soort==='oefen';
  return `<div class="filmbeeld">${filmVideo(f)}${probeer?`<p class="filmna" hidden><button class="knop klein" type="button" onclick="filmProbeer('${ld}')">Probeer er nu zelf een →</button></p>`:''}</div>`;
}
document.addEventListener('play',e=>{
  const v=e.target; if(!v||!v.dataset||!v.dataset.film) return;
  try{ if(typeof stopVoorlezen==='function') stopVoorlezen() }catch(x){}
  document.querySelectorAll('video').forEach(w=>{ if(w!==v) try{ w.pause() }catch(x){} });
  const id=v.dataset.film; filmLocalZet(x=>{ x.b=Object.assign({},x.b,{[id]:1}) });
  const na=v.parentNode&&v.parentNode.querySelector('.filmna'); if(na) na.hidden=false;
},true);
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
  const tegel=f=>`<div class=\"filmtegel\">${filmVideo(f)}<span><b>${esc(f.titel)}</b>${b[f.id]?'<small>✓ bekeken</small>':''}</span></div>`;
  const groepen=[...new Set(FILMS.lijst.map(f=>f.groep))].sort((x,y)=>Math.abs(x-g)-Math.abs(y-g)||x-y);
  const naam=x=>x<=8?'groep '+x:'klas '+(x-8);
  const blok=x=>{ const l=FILMS.lijst.filter(f=>f.groep===x); return `<div class="filmrij">${l.map(tegel).join('')}</div>` };
  const eigen=groepen[0];
  return kop+`<div class="wrap smal"><div class="kaart"><h3 class="kaartkop">${eigen===g?'Bij jouw niveau':'Het dichtst bij jouw niveau'} <span class="zacht">(${naam(eigen)})</span></h3>${blok(eigen)}</div>
    ${groepen.slice(1).map(x=>`<details class="kaart"><summary class="kaartkop">${naam(x)}</summary>${blok(x)}</details>`).join('')}
    <p><button class="knop zacht" onclick="go('home')">Terug</button></p></div>${VOET()}`;
};

// ===== Haakjes in Digitaal (zonder de gedeelde motor te wijzigen) =====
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
// Digitaal op Niveau opent met een gewone voorpagina: wat is het, voor wie, hoe ziet het eruit.
// Rechtsboven staat de knop Inloggen. Die opent de inlogpagina (#inloggen) met alle manieren om in te loggen.
// Leerlingen die al ingelogd zijn gaan meteen naar hun dashboard.
const VP = {
  app: 'Digitaal op Niveau',
  basis: 'https://op-niveau.nl/',
  kop: 'Snappen hoe de digitale wereld werkt',
  intro: 'Digitaal op Niveau is een online oefenprogramma voor digitale geletterdheid, van groep 3 tot en met 8. Leerlingen leren programmeren, gegevens lezen, slim zoeken en veilig online zijn. Ze oefenen op hun eigen niveau, met uitleg bij elke fout.',
  usp: ['Op jouw niveau', 'Gebouwd op de conceptkerndoelen', 'Een kaart die volloopt'],
  domeinen: 'Digitale systemen · Data en AI · Programmeren · Ontwerpen en maken · Zoeken en informatie · Veilig en samen',
  niveaus: 'Zes niveaus: niveau 1 hoort bij groep 3 en niveau 6 bij groep 8.',
  kenmerken: [
    ['🎯', 'Op het eigen niveau', 'Een korte instaptoets bepaalt waar je begint. Gaat het goed, dan worden de vragen moeilijker. Gaat het mis, dan makkelijker.'],
    ['🤖', 'Echt denken als een programmeur', 'Stuur een robot over een rooster, loop een programma na en zoek de fout. Elke keer met een nieuwe opgave.'],
    ['💡', 'Uitleg bij elke fout', 'Bij een fout lees je waarom. De vraag komt later in een andere vorm terug, tot je het echt weet.'],
    ['🗺️', 'Alle onderdelen van de kerndoelen', 'Twaalf thema\'s in zes domeinen, gemaakt bij de conceptkerndoelen digitale geletterdheid van SLO.']
  ],
  schermen: [
    ['dashboard', 'Je eigen kaart', 'Zes domeinen met hun thema\'s, die inkleuren als je ze beheerst.'],
    ['vraag', 'Vragen één voor één', 'Een robot sturen, een tabel lezen of een nepbericht herkennen. Elke vraag kan worden voorgelezen.'],
    ['uitleg', 'Uitleg bij een fout', 'Je ziet waarom het fout was. De fout komt later terug.'],
    ['domein', 'Elk domein apart', 'Je ziet per onderdeel hoe ver je bent en wat je nog kunt oefenen.']
  ],
  scholenKop: 'Digitaal op Niveau in de klas',
  startKop: 'Al een account?',
  scholen: 'Scholen kunnen Digitaal op Niveau gebruiken naast hun eigen lessen. De kerndoelenkaart laat per niveau zien welke onderdelen van digitale geletterdheid aan bod komen. Samen bouwen en presenteren doet u in de klas.'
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
     <ul><li><b>Slimme Start bij Digitaal:</b> 15 minuten oefenen in dit vak.</li>
      <li><b>Slimme Start voor alle vakken:</b> 20 minuten. Eerst 10 minuten herhalen in het vak waar het meeste klaarstaat om te herhalen, daarna 10 minuten nieuwe stof in een ander vak.</li>
      <li><b>Niveau en voortgang:</b> op het startscherm ziet uw kind per vak het niveau, van 1 tot 9. Een percentage laat zien hoe ver het volgende niveau nog is. Per onderdeel vult zich een cirkel.</li></ul>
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
    <span class="eyebrow">${esc(VP.app)} · groep 3 tot en met 8</span>
    <h1>${esc(VP.kop)}</h1>
    <p>${esc(VP.intro)}</p>
    <div class="heldknoppen"><a class="knop groot vpactie" href="${VP.basis}account.html?aanmelden=1">Probeer 7 dagen gratis</a><button class="knop groot zacht" onclick="vpNaarInloggen()">Inloggen</button>${typeof DEMOFILM !== 'undefined' && DEMOFILM ? demoFilmKnop() : typeof demoStart === 'function' ? '<button class="knop groot filmknop" type="button" onclick="demoStart()">Probeer de demo</button>' : ''}</div>
    <ul class="usp">${VP.usp.map(u => `<li>${esc(u)}</li>`).join('')}</ul></div></div></section>
   <main class="vp">
   <section class="vpblok"><div class="vpin">
    <span class="eyebrow vpey">Wat is ${esc(VP.app)}?</span>
    <h2>Eén leerlijn zonder klasgrenzen</h2>
    <p class="vplead">Niet het niveau van de klas telt, maar dat van de leerling. Wie verder is, gaat door, tot en met het niveau van groep 8. Wie iets nog lastig vindt, krijgt extra oefening en uitleg. Het werkt in de browser op Chromebook, iPad, laptop en telefoon.</p>
    <div class="vpkenmerken">${VP.kenmerken.map(([i, t, x]) => `<div class="kaart vpkenmerk"><span class="vpicoon" aria-hidden="true">${i}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div>
    ${vpSlim()}
   </div></section>
   <section class="vpblok vpgrijs"><div class="vpin">
    <span class="eyebrow vpey">Voor wie?</span>
    <h2>Van groep 3 tot en met 8</h2>
    <p class="vplead">${esc(VP.niveaus)} Iedere leerling begint op het niveau dat bij hem of haar past. Onderdelen: ${esc(VP.domeinen)}.</p>
    <ol class="vpladder" aria-label="De zes niveaus">${ladder}</ol>
   </div></section>
   <section class="vpblok" id="zo-ziet-het-eruit"><div class="vpin">
    <span class="eyebrow vpey">Zo ziet het eruit</span>
    <h2>Een kijkje in de app</h2>
    <div class="vpschermen">${VP.schermen.map(([f, t, x]) => `<figure class="kaart"><img src="voorpagina/${f}.jpg" alt="${esc(t)}" loading="lazy" width="960" height="640"><figcaption><b>${esc(t)}</b>${esc(x)}</figcaption></figure>`).join('')}</div>
    ${typeof DEMOFILM !== 'undefined' && DEMOFILM ? `<div class="kaart vpfilm"><div><h3>Liever een filmpje?</h3><p class="zacht">${esc(VP.film||'')}</p></div><button class="knop" onclick="demoFilm()" type="button">▶ Speel het filmpje af</button></div>` : ''}
   </div></section>
   <section class="vpblok vpgrijs"><div class="vpin"><div class="vptwee">
    <div class="kaart vpdoel"><span class="eyebrow vpey">Voor ouders</span><h3>Thuis oefenen</h3>
     <p>U regelt alles op op-niveau.nl: een ouderaccount maken, Digitaal of Compleet kiezen en uw kind toevoegen. De eerste 7 dagen zijn gratis. Uw kind heeft geen e-mailadres of wachtwoord nodig: u koppelt het apparaat met een QR-code of link.</p>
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
    <div class="vpzussen">${VP_VAKKEN.filter(v => v[0] !== 'digitaal').map(([k, n, g, x, u]) => `<a class="kaart vpzuskaart" data-vak="${k}" href="${u}"><span class="eyebrow">${esc(g)}</span><h3>${esc(n)}</h3><p>${esc(x)}</p><b>Meer over ${esc(n.replace(' op Niveau', ''))} →</b></a>`).join('')}</div>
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
   ${!serverModus() ? `<div class="kaart" id="aanmelden" style="margin-top:22px"><h3 style="margin-top:0">Geen kaartje of code?</h3><p class="zacht" style="margin:0">Digitaal op Niveau oefen je thuis met een ouderaccount: je ouder of verzorger meldt je aan op <a href="${VP.basis}">de site van Op Niveau</a> en maakt daar een koppelcode. Ben je leerkracht en wil je het in de klas gebruiken? <a href="#" onclick="go('contact');return false">Neem contact op</a>.</p></div>` : `
   <div class="welkom-grid" id="aanmelden" style="margin-top:22px">
   ${serverModus() ? `<div class="kaart"><span class="eyebrow" style="color:var(--knop)">Terugkomen</span><h3 style="margin:6px 0 0">Ik heb al een account</h3>
    <p class="zacht" style="margin:6px 0 0;font-size:15px">Nieuw apparaat, of de app opnieuw geopend? Vul je leerling-ID en herstelcode in. Je voortgang komt terug.</p>
    <label class="label" for="hId">Leerling-ID</label><input type="text" id="hId" autocapitalize="characters" placeholder="bijv. K1-K7QM">
    <label class="label" for="hCode">Herstelcode (6 cijfers)</label><input type="text" id="hCode" inputmode="numeric" maxlength="6" onkeydown="if(event.key==='Enter')herstelAccount()">
    <div class="voet"><button class="knop vol" onclick="herstelAccount()">Herstel mijn voortgang</button></div></div>` :
    `<div class="kaart"><h3 style="margin-top:0">Testmodus</h3><p class="zacht" style="margin:0">Er is nog geen server ingesteld. De voortgang staat alleen op dit apparaat.</p></div>`}
   <div class="kaart"><span class="eyebrow" style="color:var(--knop)">Eerste keer</span><h3 style="margin:6px 0 0">Ik ben nieuw</h3>
    <label class="label" for="wNaam">Je bijnaam (geen echte naam)</label><input type="text" id="wNaam" autocomplete="off">
    <label class="label" for="wKlas">Je groep</label>${klasSelect('wKlas')}
    ${serverModus() ? `<label class="label" for="wCode">Inschrijfcode</label><input type="text" id="wCode" autocomplete="off" autocapitalize="characters">
    <p class="zacht" style="margin:6px 0 0;font-size:14px">Een nieuw account maken kan alleen met een inschrijfcode. Die krijg je van je leerkracht. Thuis oefenen? Dan maakt je ouder een <a href="${VP.basis}">ouderaccount</a>.</p>` : ''}
    <div class="voet"><button class="knop zacht vol" id="wMaak" onclick="nieuwAccount()">Account maken</button></div></div></div>
   <p class="mid zacht" style="margin-top:22px">Ben je leerkracht? <a href="#" onclick="go('docentLogin');return false">Log hier in als docent</a>.</p>`}
   ${installLink()}</div>${VOET()}`;
};

// ===== Op Niveau-app: dit vak op het startscherm · © 2026 Op Niveau =====
// Voortgang die mee teruggaat naar het startscherm (alleen getallen) en hoe Slimme Start begint. Zie opnapp.js.
// n = niveau (1 t/m 9), p = hoe ver op weg in dat niveau (gemiddelde van de domeinen), d = procent per domein.
// Zelfde opbouw als Engels op Niveau; Digitaal heeft zes domeinen (S, D, P, M, I, V) die op elk niveau meedoen.
const OPN_VAK = {
  id: 'digitaal', naam: 'Digitaal',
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
  // Slimme Start: de ronde is klaar, maar het blok van 10 minuten loopt nog (opnapp.js opnSlimNaRonde). Na het herhalen
  // nieuwe stof in het onderdeel dat het meest terugkwam (de motor kiest net boven wat je al kunt); daarna gewoon slim oefenen.
  verder(vorig) {
    if (!S || !S.niv) return;
    const c = vorig && vorig.ctx, tel = {};
    if (c && (c.modus === 'herhaal' || c.modus === 'fouten')) for (const k of vorig.recent || []) { const d = LD[k] && LD[k].dom; if (d) tel[d] = (tel[d] || 0) + 1; }
    // zelf een lager niveau gekozen: blijf op dat niveau (Sander 28-12). Een opdracht, een les of een onderdeel zonder nieuwe vragen begint niet opnieuw.
    if (c && c.niv && c.niv < S.niv && !['herhaal', 'fouten'].includes(c.modus))
      return startOefen(c.opdracht || c.les || vorig.alGehad ? { modus: 'slim', niv: c.niv } : c, vorig.vormen);
    const dom = Object.keys(tel).sort((a, b) => tel[b] - tel[a])[0];
    startOefen(dom && DOM[dom] ? { modus: 'domein', dom } : { modus: 'slim' }, vorig && vorig.vormen);
  },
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
