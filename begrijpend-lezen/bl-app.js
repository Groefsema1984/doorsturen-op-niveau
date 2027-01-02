// ===== Begrijpend Lezen op het startscherm van Op Niveau (op-niveau.nl/app en de winkel-app) · © 2026 Op Niveau =====
// Werkt zoals opnapp.js en opnvak.js in de andere vakken, maar Begrijpend Lezen staat zelf op op-niveau.nl:
// - "Alle vakken" gaat terug naar het startscherm, met de voortgang erbij (alleen getallen): ?vg=lezen~niveau~procent~d1.d2.d3.d4~herhalen
// - Slimme Start (?slim=15, of ?slim=10&deel=herhaal&volgend=Taal / &deel=nieuw): meteen beginnen, klokje linksonder, daarna terug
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
  const q = new URLSearchParams(location.search), m = /^\d+$/.exec(q.get('slim') || ''), s = (x => x && +x[0] >= 15 ? x : null)(/^[1-9]\d{1,4}$/.exec(q.get('slims') || ''));   /* slims onder 15 is ongeldig, niet ophogen (keuring 16 V2) */
  if (m || s) {   // slims: de resterende seconden van een blok dat eerder vandaag gestopt is (Sander 25-12)
    blSes('opn-slim-tot', String(Date.now() + (s ? Math.min(q.get('deel') ? 600 : 900, +s[0]) * 1000 : Math.min(30, Math.max(5, +m[0])) * 60000))); blSes('opn-slim-start', '1');
    const deel = q.get('deel'), volgend = q.get('volgend') || '';
    blSes('opn-slim-deel', deel === 'herhaal' || deel === 'nieuw' ? deel : null);
    // werd dit blok vandaag al eens afgebroken (app helemaal afgesloten)? Dan verder met de bewaarde rest (Sander 25-12)
    if (!s && (deel === 'herhaal' || deel === 'nieuw')) { const d = new Date(), vandaag = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const o = JSON.parse(localStorage.getItem('opn-slimrest-bl') || 'null');
      /* alleen via "Ga verder waar je was" (?slimverder=1); minder dan 15 s over telt als klaar (keuring 16 SR1/SR2) */
      if (q.get('slimverder') === '1' && o && o.d === vandaag && o.deel === deel) blSes('opn-slim-tot', String(Date.now() + (o.rest >= 15 ? Math.min(600, o.rest) * 1000 : 1000)));
      else localStorage.removeItem('opn-slimrest-bl'); }
    /* Slimme Start van alleen Begrijpend Lezen (15 min): app dicht? Dan verder met de rest, op weg naar de ster (Sander 27-12) */
    if (!s && !deel) { const d = new Date(), vandaag = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const o = JSON.parse(localStorage.getItem('opn-slimrest-bl') || 'null');
      if (o && o.d === vandaag && o.deel === 'vak' && o.rest >= 15) blSes('opn-slim-tot', String(Date.now() + Math.min(900, o.rest) * 1000));
      else localStorage.removeItem('opn-slimrest-bl'); }
    blSes('opn-slim-volgend', deel === 'herhaal' && /^[A-Za-z &]{2,30}$/.test(volgend) ? volgend : null);
  }
  if (/[?&]schil=0/.test(location.search)) ['opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => blSes(k, null));   // ?schil=0: gewone site, geen klokje
  if (/[?&]test=1/.test(location.search)) blSes('opn-test', '1');
  // ?koppel= blijft staan: bl-gezin.js leest die code daarna (koppelen in één keer vanaf het startscherm)
  if (/[?&](slims?|slimverder|test|schil|deel|volgend)=/.test(location.search)) { const kp = new URLSearchParams(location.search).get('koppel'); history.replaceState(null, '', location.pathname + (kp ? '?koppel=' + encodeURIComponent(kp) : '') + location.hash); }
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
  // Nog geen uitslag (instaptoets gestopt, niets gelezen, geen toets): geen voortgang naar het startscherm, dan blijft de tegel "Gratis instaptoets" (melding App Store 2-1-2027, zoals Topo en Verkeer). Het ouderdossier blijft wel tellen.
  const v = typeof B !== 'undefined' && B && (B.instap || Object.keys(B.klaar || {}).length || (B.toets || []).length) ? blVoortgang() : null;
  if (v) u += (u.indexOf('?') > -1 ? '&' : '?') + 'vg=' + ['lezen', v.n, Math.round(v.p), v.d.map(x => Math.max(0, Math.min(100, Math.round(x)))).join('.'), Math.min(999, v.h), Math.min(99999, Object.values(B.vh || {}).reduce((a, x) => a + (+(x && x.t) || 0), 0))].join('~');   /* 6e veld: aantal antwoorden, startscherm stuurt pas bij na 20 (doorsturen 281) */
  try {   // nog tijd over in een blok van de Slimme Start? Dan onthoudt het startscherm die rest voor vandaag (Sander 25-12)
    const tot = blSlimTot(), deel = blSes('opn-slim-deel') || (tot ? 'vak' : '');   /* 'vak' = Slimme Start van alleen dit vak (Sander 27-12) */
    /* slimvak: het startscherm geeft rest en ster alleen aan het vak dat ze stuurt (keuring 16 V1) */
    if (deel && tot - Date.now() >= 15000) u += (u.indexOf('?') > -1 ? '&' : '?') + 'slimrest=' + Math.round((tot - Date.now()) / 1000) + '&slimdeel=' + deel + (deel === 'vak' ? '&slimvak=lezen' : '');
    else if (deel === 'vak') u += (u.indexOf('?') > -1 ? '&' : '?') + 'slimvak=lezen';
  } catch (e) { }
  return u;
}
// De links "Alle vakken" in de kop wijzen steeds naar het startscherm met de nieuwste voortgang.
function blAppKop(){
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.app-kop a').forEach(a => { a.href = blStartUrl();
    /* wie tijdens de Slimme Start naar alle vakken gaat, stopt het blok hier (keuring 16 B3); de resterende tijd gaat mee naar het startscherm */
    a.onclick = () => { a.href = blStartUrl(); if (blSlimTot()) ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-start'].forEach(k => blSes(k, null)) } });
  blSlimBalk();
}

// ---------- Slimme Start ----------
// Een Slimme Start van gisteren (tabblad bleef 's nachts open) telt niet meer: geen klokje en geen "deel 1 klaar".
// een oude Slimme Start (tijd al meer dan een uur om, bv. tabblad 's nachts open) telt niet meer; over middernacht loopt hij door
const BL_SLIM_OUD = 3600000;
const blSlimTot = () => { const tot = +blSes('opn-slim-tot') || 0; if (tot && Date.now() - tot > BL_SLIM_OUD) { ['opn-slim-tot', 'opn-slim-start', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-dag'].forEach(k => blSes(k, null)); return 0 } return +blSes('opn-slim-tot') || 0 };
// de resterende tijd van een blok ook bewaren (Sander 25-12): app helemaal dicht midden in een blok, dan later vandaag verder met de rest
// 'nog 5 minuten', 'nog 1 minuut', onder een minuut 'nog even' (keuring 16 T1)
const blMinuten = tot => { const ms = tot - Date.now(), r = Math.ceil(ms / 60000); return ms < 60000 ? 'even' : r === 1 ? '1 minuut' : r + ' minuten' };
function blSlimBewaar(){ try {
  const tot = +blSes('opn-slim-tot') || 0, deel = blSes('opn-slim-deel') || (tot ? 'vak' : ''); if (!deel) return;
  const d = new Date(), rest = Math.round((tot - Date.now()) / 1000);
  if (tot) localStorage.setItem('opn-slimrest-bl', JSON.stringify({ d: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), deel, rest: rest >= 15 ? rest : 0 }));   /* 0 = klaar (SR2) */
  else localStorage.removeItem('opn-slimrest-bl') } catch (e) { } }
if (typeof document !== 'undefined') { const blWeerInBeeld = () => { if (document.hidden) { blSlimBewaar(); return } if (document.body && typeof blSlimBalk === 'function') blSlimBalk() };
  document.addEventListener('visibilitychange', blWeerInBeeld); window.addEventListener('pageshow', blWeerInBeeld); window.addEventListener('pagehide', blSlimBewaar) }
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
function blVolgendeTekst(vorig){
  const rij = BL_TEKSTEN.filter(t => !t.toets && !t.instap && t.niv === B.niv).sort((a, b) => ((b.begin ? 1 : 0) - (a.begin ? 1 : 0)) || a.nr - b.nr);   // eerste zinnen (begin groep 3) eerst
  const open = rij.filter(t => B.klaar[t.id] == null);
  // Onderwerp van de vorige tekst (zelf gekozen of al bezig): verder lezen blijft daarbij tot het kind zelf iets anders kiest (Sander 28-12)
  const zelf = blKeuzeThema(vorig), eigen = zelf ? open.find(t => t.thema === zelf) : null;
  const bezig = open.find(t => rij.some(x => x.thema === t.thema && B.klaar[x.id] != null));
  return eigen || bezig || open[0] || null;
}
const blKeuzeThema = vorig => vorig && vorig.modus === 'tekst' && vorig.tekst && !vorig.tekst.nieuws ? vorig.tekst.thema : null;
function blSlimBalk(){
  blSlimBewaar();   /* elke 20 seconden (en bij terugkomen) de rest bewaren */
  const tot = blSlimTot(); let b = document.getElementById('opnSlim');
  if (!tot) { if (b) b.hidden = true; return }
  const deel = blSes('opn-slim-deel'), volgend = blSes('opn-slim-volgend');
  const klaarUrl = () => { const u = blStartUrl(); return u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1') /* slimklaar: vinkje van vandaag op het startscherm */ };
  if (!b) {
    b = document.createElement('a'); b.id = 'opnSlim'; b.className = 'bl-slim'; b.setAttribute('role', 'status');
    /* strook in de pagina onder de kop: zwevend viel de klok over de naamknop (iPad) en over antwoorden (iPhone, meldingen 25-12) */
    b.onclick = e => { if (Date.now() < blSlimTot()) { e.preventDefault(); return } b.href = klaarUrl(); ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => blSes(k, null)); localStorage.removeItem('opn-slimrest-bl') };
    const kop = document.querySelector('body>header,body>.app-kop');
    if (kop && kop.parentNode === document.body) kop.after(b); else document.body.insertBefore(b, document.body.firstChild);
    setInterval(blSlimBalk, 20000);
  }
  b.hidden = false;
  const rest = Math.ceil((tot - Date.now()) / 60000);
  const wat = deel === 'herhaal' ? 'Deel 1 · herhalen' : deel === 'nieuw' ? 'Deel 2 · nieuwe stof' : 'Slimme Start';
  if (rest > 0) { b.textContent = '⏱ ' + (deel ? wat + ' · nog ' + blMinuten(tot) : 'Nog ' + blMinuten(tot) + ' voor een ster'); b.removeAttribute('href'); b.classList.remove('klaar') }
  else {
    b.textContent = volgend ? '✓ Deel 1 klaar! Door naar deel 2: ' + volgend : deel === 'nieuw' ? '✓ Klaar voor vandaag! Terug naar alle vakken' : '✓ Kwartier geoefend! Terug naar alle vakken';
    b.href = klaarUrl(); b.classList.add('klaar');
  }
}

// Slimme Start-blok van 10 minuten (Sander 25-12), zoals in de andere vakken: is een tekst of herhaling klaar en loopt de
// tijd nog, dan leest het kind in Begrijpend Lezen verder. Na herhalen komt een nieuwe tekst (liefst verder in een onderwerp
// waar het al aan begon), daarna weer wat klaarstaat om te herhalen. Zelf een tekst kiezen mag ook; naar het overzicht of
// naar een ander vak kan pas als de tijd om is (Stoppen mag altijd, dan begint de Slimme Start de volgende keer opnieuw).
// Is de tijd om, dan één knop naar deel 2 (verder=1) of terug naar het startscherm met slimklaar=1 (weekvinkje).
// vorig: de ronde die net klaar is ({ modus }).
const BL_SLIM_KORT = 3 * 60000;   /* minder dan 3 minuten over: geen nieuwe hele tekst meer (keuring 16 B2) */
function blSlimVerder(vorig){
  if (blSlimTot() - Date.now() < BL_SLIM_KORT) {
    if (!(vorig && vorig.modus === 'herhaal') && teHerhalen().length) return startHerhaal();   /* een korte herhaling past nog */
    /* anders de kortste tekst die nog open is, zodat het blok tot de 10 minuten doorloopt (keuring 16 r2) */
    const lang = t => (t.al || []).flat().join(' ').split(/\s+/).length + 15 * (t.vragen || []).length;
    const zelf = blKeuzeThema(vorig), korte = BL_TEKSTEN.filter(t => !t.toets && !t.instap && t.niv === B.niv && B.klaar[t.id] == null).sort((a, b) => lang(a) - lang(b));
    const kort = (zelf && korte.find(t => t.thema === zelf && lang(t) <= lang(korte[0]) * 1.5)) || korte[0];   /* liefst het eigen onderwerp, als die tekst ook kort is */
    if (kort) return startTekst(kort);
    blSes('opn-slim-tot', String(Date.now())); blSlimBalk();   /* niets meer open: dit deel is klaar, meteen de knop naar deel 2 of klaar */
    const k = document.getElementById('opnSlimVerder'); if (k) k.remove(); return blSlimNaRonde(vorig);
  }
  if (!(vorig && vorig.modus === 'herhaal') && teHerhalen().length) return startHerhaal();
  const t = blVolgendeTekst(vorig); if (t) return startTekst(t);
  if (teHerhalen().length) return startHerhaal();
  thuis();
}
function blSlimNaRonde(vorig){
  try {
    const tot = blSlimTot(), el = document.querySelector('.bl-klaar'); if (!tot || !el || blTest()) return false;
    const volgend = blSes('opn-slim-volgend'), rest = Math.ceil((tot - Date.now()) / 60000);
    const knop = document.createElement('div'); knop.id = 'opnSlimVerder';
    knop.style.cssText = 'margin:0 0 16px;padding:14px 16px;border-radius:14px;background:#FFF3E6;border:2px solid #F28C28;color:#0C1D48;text-align:center';
    const b = document.createElement(rest > 0 ? 'button' : 'a'); b.type = 'button';
    b.style.cssText = 'display:block;width:100%;font:700 18px/1.2 system-ui,sans-serif;min-height:52px;border-radius:12px;border:0;background:#F28C28;color:#0C1D48;cursor:pointer;text-decoration:none;padding:14px 12px;margin-top:8px';
    b.style.webkitTouchCallout = 'none'; b.setAttribute('draggable', 'false');   /* iPad: lang indrukken opent geen voorvertoning (melding Sander 25-12) */
    const p = document.createElement('p'); p.style.cssText = 'margin:0;font:600 16px/1.35 system-ui,sans-serif';
    if (rest > 0) {
      const nog = 'Nog ' + blMinuten(tot);   /* minuten voluit, onder een minuut 'Nog even' (keuring 16 T1, T3) */
      p.textContent = vorig && vorig.modus === 'herhaal' ? 'Goed herhaald! Nu lees je een nieuwe tekst. ' + nog + '.' : 'Goed bezig! ' + nog + ' lezen.';
      /* Slimme Start van alleen dit vak: de knop noemt de minuten tot de ster (Sander 27-12) */
      if (!blSes('opn-slim-deel')) { p.textContent = (vorig && vorig.modus === 'herhaal' ? 'Goed herhaald! Nu lees je een nieuwe tekst. ' : 'Goed bezig! ') + 'Nog ' + blMinuten(tot) + ' tot je ster.'; b.textContent = 'Lees nog ' + blMinuten(tot) + ' voor een ster →'; }
      else b.textContent = 'Verder lezen →';
      b.onclick = () => { if (Date.now() >= blSlimTot()) { knop.remove(); blSlimNaRonde(vorig); return } blSlimVerder(vorig) };   /* tijd intussen om: geen nieuwe tekst meer */
    } else {
      p.textContent = volgend ? 'Deel 1 is klaar!' : 'Je Slimme Start is klaar!';
      b.textContent = volgend ? 'Door naar deel 2: ' + volgend + ' →' : 'Terug naar alle vakken →';
      const u = blStartUrl(); b.href = u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1');
      b.onclick = () => { ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend'].forEach(k => blSes(k, null)); localStorage.removeItem('opn-slimrest-bl') };
      /* tijd om: vanzelf verder pas na 20 s rust (tikken, scrollen of een toets zet de teller terug; een tabblad op de
         achtergrond of een feestvenster houdt hem stil), zodat een kind de uitslag kan lezen (keuring 16 SR21) */
      const vanzelf = document.createElement('small'); vanzelf.style.cssText = 'display:block;margin-top:8px;font:500 14px/1.3 system-ui,sans-serif';
      let n = 20; const zet = () => { vanzelf.textContent = 'Over ' + n + (n === 1 ? ' seconde' : ' seconden') + ' ga je vanzelf verder.' }; zet(); setTimeout(() => knop.appendChild(vanzelf), 0);
      const rust = () => { n = 20; zet() }, ev = ['scroll', 'touchstart', 'pointerdown', 'keydown', 'wheel'];
      ev.forEach(x => addEventListener(x, rust, { passive: true }));
      const tik = setInterval(() => { if (!document.body.contains(b)) { clearInterval(tik); ev.forEach(x => removeEventListener(x, rust)); return }
        if (document.hidden || document.querySelector('.feest')) return; n--; zet();
        if (n <= 0) { clearInterval(tik); ev.forEach(x => removeEventListener(x, rust)); b.onclick(); location.href = b.href } }, 1000);
    }
    knop.appendChild(p); knop.appendChild(b);
    if (rest > 0) {
      const st = document.createElement('button'); st.type = 'button'; st.textContent = 'Stoppen';
      st.style.cssText = 'display:block;margin:10px auto 0;background:none;border:0;color:#0C1D48;font:600 15px/1.2 system-ui,sans-serif;text-decoration:underline;cursor:pointer;min-height:44px;min-width:120px;padding:8px 16px;border-radius:10px';
      st.onfocus = () => { st.style.outline = '3px solid #0C1D48'; st.style.outlineOffset = '2px' }; st.onblur = () => { st.style.outline = '' };
      st.onclick = () => { const u = blStartUrl(), bijna = blSlimTot() - Date.now() < 15000;   /* minder dan 15 s over: telt als klaar (keuring 16 SR2) */
        ['opn-slim-tot', 'opn-slim-deel', 'opn-slim-volgend', 'opn-slim-start'].forEach(k => blSes(k, null)); localStorage.removeItem('opn-slimrest-bl');
        location.href = bijna ? u + (u.indexOf('?') > -1 ? '&' : '?') + (volgend ? 'verder=1' : 'slimklaar=1') : u };
      knop.appendChild(st);
    }
    el.insertBefore(knop, el.firstChild);
    // tijdens het blok geen weg naar het overzicht of naar andere vakken; zelf een volgende tekst kiezen mag wel
    el.querySelectorAll('#blThuis, .bl-kennis').forEach(x => { x.style.display = 'none' });   /* ook na de tijd: alleen de knop, anders telt de ster niet */
    if (rest > 0) {
      /* zelf kiezen: na de tijd geen nieuwe tekst, bij minder dan 3 minuten over geen hele tekst (keuring 16 B1/B2) */
      el.querySelectorAll('[data-kies]').forEach(x => x.addEventListener('click', e => {
        const t3 = blSlimTot(); if (!t3 || Date.now() < t3 - BL_SLIM_KORT) return;
        e.preventDefault(); e.stopImmediatePropagation();
        if (Date.now() >= t3) { const k0 = document.getElementById('opnSlimVerder'); if (k0) k0.remove(); blSlimNaRonde(vorig) } else blSlimVerder(vorig);
      }, true));
      /* blijft het kind op dit scherm, dan zegt het kader niet meer 'Nog 10 min' als de tijd om is */
      const kl = setInterval(() => { if (!knop.isConnected) return clearInterval(kl);
        if (Date.now() >= blSlimTot()) { clearInterval(kl); knop.remove(); blSlimNaRonde(vorig) }
        else { const t2 = blSlimTot(), r2 = Math.ceil((t2 - Date.now()) / 60000), n2 = 'Nog ' + blMinuten(t2); p.textContent = p.textContent.replace(/Nog (even|1 minuut|\d+ minuten)/, n2); b.textContent = b.textContent.replace(/nog (even|1 minuut|\d+ minuten)/, n2.toLowerCase()) } }, 15000);
    }
    try { b.focus({ preventScroll: true }) } catch (e) { }
    return true;
  } catch (e) { return false }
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
function blTestKlaar(uit, mis, gezien){
  if (!blTest()) return false;
  const zwak = new Set(mis.map(m => m.vh)), gemaakt = new Set(gezien || mis.map(m => m.vh));
  // alleen onderdelen met minstens één gemaakte vraag krijgen een oordeel (kwaliteitscontrole 1-1-2027)
  const delen = BL_DELEN.filter(x => x.vh.some(k => k !== 'kritisch' || uit >= BL_KRITISCH_VANAF)).filter(x => x.vh.some(k => gemaakt.has(k))).map(x => [x.naam, x.vh.some(k => zwak.has(k)) ? 'nog oefenen' : 'goed']);
  try { localStorage.setItem('opn-test-lezen', JSON.stringify({ n: uit, delen, t: Date.now() })) } catch (e) { }
  blTestDicht(mis);
  return true;
}
// Regel voor ouders onder de uitslag van de gratis instaptoets (Sander 30-12, gelijk aan opnOuderRegel() in de motorvakken).
// In de app geen aanmeldlink (Apple 3.1.1(a)): alleen koppelen. In de browser t/m 31-1-2027 het kader "30 dagen gratis".
function blOuderRegel(){
  if (BL_APP) return '<p class="zacht klein">Voor ouders: heeft u al een account? Maak dan in het ouderportaal een QR-code en scan die hier met <b>Ik heb een koppelcode</b>.</p>';
  const d = new Date(), actie = d >= new Date(2026, 11, 31) && d < new Date(2027, 1, 1);
  if (!actie) return '<p class="zacht klein">Voor ouders: op <b>op-niveau.nl</b> kunt u alle vakken 7 dagen gratis proberen.</p>';
  return '<div class="bl-ouderactie"><b>Voor ouders: nu 30 dagen gratis</b><br>Maak vóór 1 februari een account en probeer alle vakken 30 dagen gratis, zonder betaalgegevens. Daarna stopt het vanzelf. Na het aanmelden koppelt u dit apparaat met een QR-code.<br><a href="../account.html?aanmelden=1&amp;van=instaptoets">Account maken →</a></div>';
}
function blTestDicht(mis){
  const u = blTestUitslag() || {};
  app(`<div class="k-kaart k-midden bl-klaar"><span class="on-label">Gratis instaptoets</span>
    <h1>${u.t && Date.now() - u.t < 6e5 ? 'Je instaptoets is klaar!' : 'Je hebt de instaptoets al gedaan'}</h1>
    ${u.n ? `<div class="bl-testniv" aria-hidden="true">${u.n}</div><p><b>Jij leest op niveau ${u.n}</b>: de teksten van ${naamNiv(u.n)}.</p>` : ''}
    ${(u.delen || []).length ? `<ul class="bl-testdelen">${u.delen.map(([d, w]) => `<li><span>${esc(d)}</span><b>${esc(w)}</b></li>`).join('')}</ul>` : ''}
    ${mis && typeof foutenHtml === 'function' ? foutenHtml(mis) : ''}
    <p>Wil je verder oefenen op jouw niveau? Vraag je ouder of verzorger om Begrijpend Lezen te koppelen.</p>
    ${blOuderRegel()}
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blHebCode">Ik heb een koppelcode</button><a class="on-knop on-knop-rand donker" id="blAlle" href="${esc(blStartUrl())}">← Alle vakken</a></div>
    <p class="zacht klein">De gratis instaptoets kun je één keer per vak doen.</p></div>${voet()}`);
  $('#blHebCode').onclick = () => { if (typeof blGzKoppelScherm === 'function') blGzKoppelScherm('') };
}
