// ===== Begrijpend Lezen op het startscherm van Op Niveau (op-niveau.nl/app en de winkel-app) · © 2026 Op Niveau =====
// Werkt zoals opnapp.js en opnvak.js in de andere vakken, maar Begrijpend Lezen staat zelf op op-niveau.nl:
// - "Alle vakken" gaat terug naar het startscherm, met de voortgang erbij (alleen getallen): ?vg=lezen~niveau~procent~d1.d2.d3.d4~herhalen
// - Slimme Start (?slim=15, of ?slim=10&deel=herhaal&volgend=Taal / &deel=nieuw): meteen beginnen, klokje rechtsboven, daarna terug
// - Gratis instaptoets (?test=1): één keer per apparaat de instaptoets, daarna dicht met "Vraag je ouder om te koppelen".
// Er gaat niets naar een server; alles staat in de browser op dit apparaat.
// Groep uit de app: op-niveau.nl/app geeft ?groep= mee, alleen een getal 3-14 (3-8 = groep 3-8, 9-14 = klas 1-6).
// Het vak kiest daarmee zelf de groep voor als die nog niet bekend is. Er wordt niets anders bewaard dan dit getal, alleen in deze sessie.
globalThis.OPN_GROEP = (() => { try {
  const q = new URLSearchParams(location.search).get('groep'), n = +(q || sessionStorage.getItem('opn-groep') || 0);
  if (n >= 3 && n <= 14) { if (q) sessionStorage.setItem('opn-groep', String(n)); return n; }
} catch (e) { } return 0; })();
const BL_APP = /OpNiveauApp/.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
const BL_DELEN = [
  { kort: 'Woorden', naam: 'Woorden en verwijswoorden', vh: ['woord', 'verwijzen'] },
  { kort: 'Opbouw', naam: 'Signaalwoorden en opbouw', vh: ['signaal', 'structuur'] },
  { kort: 'Afleiden', naam: 'Tussen de regels en precies lezen', vh: ['infereren', 'bewaken'] },
  { kort: 'Kritisch', naam: 'Feit en mening', vh: ['kritisch'] }
];
const blSes = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k) || ''; if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v) } catch (e) { return '' } };
(() => { try {
  const q = new URLSearchParams(location.search), m = /^\d+$/.exec(q.get('slim') || '');
  if (m) {
    blSes('opn-slim-tot', String(Date.now() + Math.min(30, Math.max(5, +m[0])) * 60000)); blSes('opn-slim-start', '1');
    const deel = q.get('deel'), volgend = q.get('volgend') || '';
    blSes('opn-slim-deel', deel === 'herhaal' || deel === 'nieuw' ? deel : null);
    blSes('opn-slim-volgend', deel === 'herhaal' && /^[A-Za-z &]{2,30}$/.test(volgend) ? volgend : null);
  }
  if (/[?&]schil=0/.test(location.search)) ['opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => blSes(k, null));   // ?schil=0: gewone site, geen klokje
  if (/[?&]test=1/.test(location.search)) blSes('opn-test', '1');
  // ?koppel= blijft staan: bl-gezin.js leest die code daarna (koppelen in één keer vanaf het startscherm)
  if (/[?&](slim|test|schil|deel|volgend)=/.test(location.search)) { const kp = new URLSearchParams(location.search).get('koppel'); history.replaceState(null, '', location.pathname + (kp ? '?koppel=' + encodeURIComponent(kp) : '') + location.hash); }
} catch (e) { } })();

// ---------- voortgang voor het startscherm ----------
function blVoortgang(){
  if (!B || !B.niv) return null;
  const gelezen = BL_TEKSTEN.filter(t => !t.toets && !t.instap && !t.nieuws && t.niv === B.niv && B.klaar[t.id] != null).length;
  const per = BL_TEKSTEN.filter(t => !t.toets && !t.instap && !t.nieuws && t.niv === B.niv).length || 24;
  // Feit en mening (het laatste onderdeel) pas vanaf groep 7: daarvoor gaat er geen getal mee, dan blijft die cirkel leeg.
  const d = BL_DELEN.map(x => x.vh.filter(k => k !== 'kritisch' || B.niv >= BL_KRITISCH_VANAF)).filter(v => v.length).map(v => v.reduce((a, k) => a + vhPct(k), 0) / v.length);
  return { n: B.niv, p: Math.min(100, 100 * gelezen / per), d, h: teHerhalen().length };
}
function blStartUrl(){
  let u = location.hostname === 'raw.githack.com' ? 'https://raw.githack.com/Groefsema1984/doorsturen-op-niveau/claude/project-thread-alvmdi/app/index.html' : '../app/';
  if (BL_APP && location.hostname !== 'raw.githack.com') u = '../app/?winkel=1';
  const v = blVoortgang();
  if (v) u += (u.indexOf('?') > -1 ? '&' : '?') + 'vg=' + ['lezen', v.n, Math.round(v.p), v.d.map(x => Math.max(0, Math.min(100, Math.round(x)))).join('.'), Math.min(999, v.h)].join('~');
  return u;
}
// De links "Alle vakken" in de kop wijzen steeds naar het startscherm met de nieuwste voortgang.
function blAppKop(){
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.app-kop a').forEach(a => { a.href = blStartUrl() });
  blSlimBalk();
}

// ---------- Slimme Start ----------
// Een Slimme Start van gisteren (tabblad bleef 's nachts open) telt niet meer: geen klokje en geen "deel 1 klaar".
// een oude Slimme Start (tijd al meer dan een uur om, bv. tabblad 's nachts open) telt niet meer; over middernacht loopt hij door
const BL_SLIM_OUD = 3600000;
const blSlimTot = () => { const tot = +blSes('opn-slim-tot') || 0; if (tot && Date.now() - tot > BL_SLIM_OUD) { ['opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => blSes(k, null)); return 0 } return +blSes('opn-slim-tot') || 0 };
if (typeof document !== 'undefined') { const blWeerInBeeld = () => { if (!document.hidden && document.body && typeof blSlimBalk === 'function') blSlimBalk() };
  document.addEventListener('visibilitychange', blWeerInBeeld); window.addEventListener('pageshow', blWeerInBeeld) }
// Op het overzicht: meteen beginnen. Deel 1 (herhalen): eerst wat klaarstaat om te herhalen; anders (of in deel 2) de volgende nieuwe tekst.
function blSlimBegin(){
  if (!blSes('opn-slim-start') || !B.niv || blTest()) return false;
  blSes('opn-slim-start', null);
  if (blSes('opn-slim-deel') !== 'nieuw' && teHerhalen().length) { startHerhaal(); return true }
  const t = blVolgendeTekst();
  if (t) { startTekst(t); return true }
  return false;
}
// De eerste nog niet gelezen tekst op dit niveau: liefst verder in een onderwerp waar je al aan begonnen bent.
function blVolgendeTekst(){
  const rij = BL_TEKSTEN.filter(t => !t.toets && !t.instap && t.niv === B.niv).sort((a, b) => ((b.begin ? 1 : 0) - (a.begin ? 1 : 0)) || a.nr - b.nr);   // eerste zinnen (begin groep 3) eerst
  const open = rij.filter(t => B.klaar[t.id] == null);
  const bezig = open.find(t => rij.some(x => x.thema === t.thema && B.klaar[x.id] != null));
  return bezig || open[0] || null;
}
function blSlimBalk(){
  const tot = blSlimTot(); let b = document.getElementById('opnSlim');
  if (!tot) { if (b) b.hidden = true; return }
  const deel = blSes('opn-slim-deel'), volgend = blSes('opn-slim-volgend');
  const klaarUrl = () => { const u = blStartUrl(); return u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1') /* slimklaar: vinkje van vandaag op het startscherm */ };
  if (!b) {
    b = document.createElement('a'); b.id = 'opnSlim'; b.className = 'bl-slim'; b.setAttribute('role', 'status');
    b.onclick = e => { if (Date.now() < blSlimTot()) { e.preventDefault(); return } b.href = klaarUrl(); ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => blSes(k, null)) };
    document.body.appendChild(b);
    setInterval(blSlimBalk, 20000);
  }
  b.hidden = false;
  const rest = Math.ceil((tot - Date.now()) / 60000);
  const wat = deel === 'herhaal' ? 'Deel 1 · herhalen' : deel === 'nieuw' ? 'Deel 2 · nieuwe stof' : 'Slimme Start';
  if (rest > 0) { b.textContent = '⏱ ' + wat + ' · nog ' + rest + ' min'; b.removeAttribute('href'); b.classList.remove('klaar') }
  else {
    b.textContent = volgend ? '✓ Deel 1 klaar! Door naar deel 2: ' + volgend : deel === 'nieuw' ? '✓ Klaar voor vandaag! Terug naar alle vakken' : '✓ Kwartier geoefend! Terug naar alle vakken';
    b.href = klaarUrl(); b.classList.add('klaar');
  }
}

// ---------- gratis instaptoets ----------
const blTest = () => blSes('opn-test') === '1';
function blTestUitslag(){ try { return JSON.parse(localStorage.getItem('opn-test-lezen') || 'null') } catch (e) { return null } }
// Bij het begin: is de gratis instaptoets op dit apparaat al gedaan? Dan meteen het dichte scherm.
function blAppStart(){
  if (!blTest()) return false;
  if (blTestUitslag()) blTestDicht(); else kiesGroep();
  return true;
}
// Na de instaptoets in de testmodus: uitslag bewaren (alleen getallen) en het vak dichtdoen.
function blTestKlaar(uit, mis){
  if (!blTest()) return false;
  const zwak = new Set(mis.map(m => m.vh));
  const delen = BL_DELEN.filter(x => x.vh.some(k => k !== 'kritisch' || uit >= BL_KRITISCH_VANAF)).map(x => [x.naam, x.vh.some(k => zwak.has(k)) ? 'nog oefenen' : 'goed']);
  try { localStorage.setItem('opn-test-lezen', JSON.stringify({ n: uit, delen, t: Date.now() })) } catch (e) { }
  blTestDicht(mis);
  return true;
}
function blTestDicht(mis){
  const u = blTestUitslag() || {};
  app(`<div class="k-kaart k-midden bl-klaar"><span class="on-label">Gratis instaptoets</span>
    <h1>${u.t && Date.now() - u.t < 6e5 ? 'Je instaptoets is klaar!' : 'Je hebt de instaptoets al gedaan'}</h1>
    ${u.n ? `<div class="bl-testniv" aria-hidden="true">${u.n}</div><p><b>Jij leest op niveau ${u.n}</b>: de teksten van ${naamNiv(u.n)}.</p>` : ''}
    ${(u.delen || []).length ? `<ul class="bl-testdelen">${u.delen.map(([d, w]) => `<li><span>${esc(d)}</span><b>${esc(w)}</b></li>`).join('')}</ul>` : ''}
    ${mis && typeof foutenHtml === 'function' ? foutenHtml(mis) : ''}
    <p>Wil je verder oefenen op jouw niveau? Vraag je ouder of verzorger om Begrijpend Lezen te koppelen.</p>
    ${BL_APP ? '' : '<p class="zacht klein">Voor ouders: op <b>op-niveau.nl</b> kunt u alle vakken 7 dagen gratis proberen.</p>'}
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blHebCode">Ik heb een koppelcode</button><a class="on-knop on-knop-rand donker" id="blAlle" href="${esc(blStartUrl())}">← Alle vakken</a></div>
    <p class="zacht klein">De gratis instaptoets kun je één keer per vak doen.</p></div>${voet()}`);
  $('#blHebCode').onclick = () => { if (typeof blGzKoppelScherm === 'function') blGzKoppelScherm('') };
}
