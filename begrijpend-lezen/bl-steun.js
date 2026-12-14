// Begrijpend Lezen · dyslexiemodus en "Klopt deze vraag niet?"
// © 2026 Op Niveau. Alle rechten voorbehouden.
//
// Dyslexiemodus (B.leessteun), zelfde schakelaar als in de andere vakken: de ouder zet hem aan in het portaal op
// op-niveau.nl (dan komt hij mee bij het opslaan: sync2 geeft steun.lezen terug), of het kind zet hem aan op het
// startscherm. We bewaren alleen aan of uit, geen reden. Alleen hulpmiddelen uit de landelijke richtlijnen:
// - de vraag en de keuzes worden vanzelf voorgelezen (niet bij zelf lezen in het begin van groep 3: daar is lezen de oefening);
// - meer ruimte tussen letters, woorden en regels, in een gewoon lettertype;
// - geen klok (Begrijpend Lezen heeft nergens een klok).
// "Klopt deze vraag niet?": na het antwoord, alleen als het apparaat gekoppeld is. De melding gaat als event mee met
// de gewone opslag (sync2, tabel leer_events, t:'melding'), net als in Rekenen en Taal. Geen naam, alleen de vraag.
// Dit bestand wikkelt bestaande functies van bl.js en bl-gezin.js in, zodat die zelf niet veranderen.

const blSteunAan = () => !!(typeof B !== 'undefined' && B && B.leessteun);
function blSteunToepassen(){ if (typeof document !== 'undefined' && document.body) document.body.classList.toggle('leessteun', blSteunAan()) }

// ---------- dyslexiemodus ----------
if (typeof toonVraag === 'function') {
  const toonVraagOrigineel = toonVraag;
  toonVraag = function (item, isExtra) {
    toonVraagOrigineel(item, isExtra);
    blSteunToepassen();
    if (blSteunAan() && item && item.q && !(item.tekst && item.tekst.begin) && typeof leesVoor === 'function')
      leesVoor(voorleesVraag(item.q, item.q.o ? SES.volg : null, false));
  };
}
if (typeof thuis === 'function') {
  const thuisOrigineel = thuis;
  thuis = function () {
    thuisOrigineel.apply(this, arguments);
    blSteunToepassen();
    const m = document.getElementById('app'); if (!m || m.querySelector('#blSteun')) return;
    const plek = m.querySelector('.sterretje');
    const html = `<div class="bl-steunkaart"><label class="bl-steunvink"><input type="checkbox" id="blSteun"${blSteunAan() ? ' checked' : ''}> <b>Dyslexiemodus</b></label>
      <p class="zacht klein">De vraag en de keuzes worden vanzelf voorgelezen, en er is meer ruimte tussen letters, woorden en regels. Je ouder kan dit ook aanzetten in het account.</p></div>`;
    if (plek) plek.insertAdjacentHTML('beforebegin', html); else m.insertAdjacentHTML('beforeend', html);
    const v = m.querySelector('#blSteun');
    v.onchange = () => { B.leessteun = v.checked; blBewaar(); blSteunToepassen() };
  };
}

// ---------- "Klopt deze vraag niet?" ----------
const BL_MELD_REDENEN = [['antwoord', 'Het goede antwoord klopt niet'], ['meer', 'Er zijn meer goede antwoorden'], ['onduidelijk', 'De vraag is onduidelijk'], ['taal', 'Er staat een taalfout in']];
// sinds 14-12 voor iedereen: zonder koppeling gaat de melding anoniem naar de server (Sander, geen tekstveld)
const blMeldKan = () => typeof SES !== 'undefined' && SES && SES.klaar && SES.item && SES.item.q && !SES.examen;
// vaste code per vraag: tekst + vraag (zelfde vorm als vraagCode in de andere vakken: vq:<base36>)
const blVraagCode = (tekst, q) => 'vq:' + zinSleutel(((tekst && tekst.id) || '') + '|' + (q.v || '') + '|' + (q.vorm || ''));
if (typeof toonFb === 'function') {
  const toonFbOrigineel = toonFb;
  toonFb = function () {
    toonFbOrigineel.apply(this, arguments);
    const fb = document.getElementById('blFb');
    if (!fb || !blMeldKan() || fb.querySelector('#blMeld')) return;
    fb.insertAdjacentHTML('beforeend', `<div id="blMeld" class="bl-meld"><button type="button" class="bl-link" id="blMeldOpen">Klopt deze vraag niet?</button></div>`);
    document.getElementById('blMeldOpen').onclick = blMeldOpen;
  };
}
// Zonder koppeling: anoniem naar de server. Alleen app, vraagcode, vaste reden en de vraag zoals de app hem toonde.
function blMeldAnoniem(m) {
  const basis = (typeof BL_GZ !== 'undefined' && BL_GZ.url) ? BL_GZ.url.replace(/\/$/, '') : 'https://pgdnappzbdlukhtjpkhk.supabase.co';
  const d = { actie: 'melding', app: 'lezen' };
  ['vc', 'sj', 'ld', 'niv', 'reden', 'vraag', 'opties'].forEach(k => { if (m[k] != null && m[k] !== '') d[k] = String(m[k]); });
  try { fetch(basis + '/functions/v1/teller', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), keepalive: true }).catch(() => {}); } catch (e) {}
}
function blMeldOpen(){
  const vak = document.getElementById('blMeld'); if (!vak) return;
  vak.innerHTML = `<div class="bl-meldkaart"><b>Wat klopt er niet?</b>${BL_MELD_REDENEN.map(([k, t], i) => `<label class="bl-meldkeus"><input type="radio" name="blMeldReden" value="${k}"${i ? '' : ' checked'}> ${t}</label>`).join('')}
    <div class="bl-meldknoppen"><button type="button" class="on-knop on-knop-actie" id="blMeldStuur">Versturen</button><button type="button" class="bl-link" id="blMeldDicht">Annuleren</button></div></div>`;
  document.getElementById('blMeldStuur').onclick = blMeldStuur;
  document.getElementById('blMeldDicht').onclick = () => { vak.innerHTML = `<button type="button" class="bl-link" id="blMeldOpen">Klopt deze vraag niet?</button>`; document.getElementById('blMeldOpen').onclick = blMeldOpen };
}
function blMeldStuur(){
  const vak = document.getElementById('blMeld'); if (!vak || !SES || !SES.item) return;
  const { tekst, q } = SES.item, r = document.querySelector('input[name="blMeldReden"]:checked');
  const kort = (s, n) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n);
  const m = { t: 'melding', vc: blVraagCode(tekst, q),
    sj: 'bl|' + (q.vh || '') + '|' + (q.vorm || ''), ld: (tekst && tekst.id) || '', vorm: q.vorm || '', niv: (tekst && tekst.niv) || B.niv, reden: r ? r.value : 'antwoord',
    vraag: kort(q.v, 400), opties: q.o ? q.o.map(o => kort(o.t, 80)).join(' | ').slice(0, 400) : '' };
  if (typeof blGekoppeld === 'function' && blGekoppeld()) { B.ev = (B.ev || []).concat(Object.assign({ eid: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) }, m)).slice(-30); blBewaar(); }
  else blMeldAnoniem(m);
  vak.innerHTML = `<p class="zacht klein">Bedankt! We kijken deze vraag na.</p>`;
}

// ---------- mee met de opslag: meldingen erheen, dyslexiemodus terug ----------
if (typeof blGzPost === 'function') {
  const blGzPostOrigineel = blGzPost;
  blGzPost = async function (d, viaSchool) {
    const mee = d && d.actie === 'sync2' && Array.isArray(d.events) && B && Array.isArray(B.ev) && B.ev.length ? B.ev.slice(0, 30) : null;
    if (mee) d = Object.assign({}, d, { events: d.events.concat(mee) });
    // meldingen gaan alleen als event mee, niet in de opgeslagen voortgang
    if (d && d.staat && d.staat.ev) { const st = Object.assign({}, d.staat); delete st.ev; d = Object.assign({}, d, { staat: st }) }
    const j = await blGzPostOrigineel(d, viaSchool);
    if (j && Array.isArray(j.verwerkt) && B && Array.isArray(B.ev)) B.ev = B.ev.filter(e => !j.verwerkt.includes(e.eid));
    // de keuze van de ouder in het portaal: alleen overnemen als die veranderd is, zodat het kind hem zelf ook kan zetten
    if (j && j.steun && typeof j.steun.lezen === 'boolean' && B) {
      if (B.steunOuder !== j.steun.lezen) { B.steunOuder = j.steun.lezen; B.leessteun = j.steun.lezen; blSteunToepassen() }
    }
    return j;
  };
}
blSteunToepassen();
