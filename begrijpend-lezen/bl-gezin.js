// ===== Begrijpend Lezen: koppelen met het ouderaccount en voortgang bewaren · © 2026 Op Niveau =====
// Zelfde server als de andere vakken (Supabase-project Op Niveau, EU, functie app?app=lezen):
// - koppelen met de koppellink (…/begrijpend-lezen/?koppel=ABCD-EFGH) of een getypte koppelcode,
// - de voortgang (alleen B: niveau, gelezen teksten, vaardigheden; geen naam) gaat naar de server en terug naar andere apparaten.
// Anoniem door ontwerp: de server kent alleen het kind-id en de bijnaam die de ouder koos.
// BL_DICHT: bij de lancering op true. Dan is Begrijpend Lezen zonder koppeling dicht (de gratis instaptoets blijft kunnen).
const BL_DICHT = true;
const BL_GZ = { url: typeof window !== 'undefined' && typeof window.GEZIN_URL === 'string' ? window.GEZIN_URL : 'https://pgdnappzbdlukhtjpkhk.supabase.co', app: 'lezen' };
const blGzSchoon = c => String(c || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12);
const BL_GZ_LINK = (() => { try { return blGzSchoon(new URLSearchParams(location.search).get('koppel')) } catch (e) { return '' } })();
// ?koppelen=1 (vanuit de app: "Ik heb een koppelcode"), ?terug=https://op-niveau.nl/... (na het koppelen daarheen)
const BL_GZ_TYPEN = (() => { try { return /[?&]koppelen=1/.test(location.search) } catch (e) { return false } })();
const BL_GZ_TERUG = (() => { try {
  const t = new URLSearchParams(location.search).get('terug') || '';
  if (/^https:\/\/op-niveau\.nl\/[^\s<>"']*$/.test(t)) sessionStorage.setItem('opn-terug', t);
  return sessionStorage.getItem('opn-terug') || '';
} catch (e) { return '' } })();
const blGzAan = () => !!BL_GZ.url;
const blGekoppeld = () => !!(B && B.gezin && B.gezin.id);
const blToegang = () => !blGekoppeld() || !B.gezin.toegang || B.gezin.toegang.ok !== false;

async function blGzPost(d){
  const r = await fetch(BL_GZ.url.replace(/\/$/, '') + '/functions/v1/app?app=' + BL_GZ.app, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  let j = {}; try { j = await r.json() } catch (e) { }
  if (!r.ok || j.fout) { const f = new Error(j.fout || j.error || ('Fout ' + r.status)); f.status = r.status; throw f }
  return j;
}
// Voortgang van de server samenvoegen met die op dit apparaat: de nieuwste wint, gelezen teksten en vaardigheden van allebei blijven.
function blGzNeemOver(staat){
  if (!staat || typeof staat !== 'object') return;
  const gezin = B.gezin, [oud, nieuw] = (B.upd || 0) <= (staat.upd || 0) ? [B, staat] : [staat, B];
  const m = Object.assign({}, oud, nieuw);
  for (const k of ['klaar', 'vh', 'micro']) m[k] = Object.assign({}, oud[k] || {}, nieuw[k] || {});
  m.hoogst = Math.max(oud.hoogst || 0, nieuw.hoogst || 0);
  for (const k of ['id', 'naam', 'klas']) delete m[k];
  B = Object.assign(blLeeg(), m, { gezin, upd: Math.max(B.upd || 0, staat.upd || 0) });
  try { localStorage.setItem(BL_SLEUTEL, JSON.stringify(B)) } catch (e) { }
}
const blGzVerstuur = () => { const o = Object.assign({}, B); delete o.gezin; return o };
function blGzStand(t){ if (t && B.gezin) B.gezin.toegang = { ok: !!t.ok, tot: t.tot ? +new Date(t.tot) || t.tot : 0, status: t.status || '' } }

async function blKoppel(code){
  const j = await blGzPost({ actie: 'koppel', code });
  B.gezin = { id: j.id, code: j.code, naam: j.naam || '' };
  const g = /(\d)/.exec(String(j.klas || '')); if (!B.groep && g && +g[1] >= 3 && +g[1] <= 8) { B.groep = +g[1]; B.niv = Math.max(nivVanGroep(B.groep), B.hoogst || 0) }
  if (j.staat) blGzNeemOver(j.staat);
  blGzStand(j.toegang); B.upd = Date.now(); blBewaar();
  try { history.replaceState(null, '', location.pathname + location.hash) } catch (e) { }
  return j;
}

// ---------- bewaren op de server (na elke wijziging, gebundeld) ----------
let _blGzTimer = null, _blGzBezig = false;
function blGzVuil(){
  if (!blGzAan() || !blGekoppeld()) return;
  clearTimeout(_blGzTimer); _blGzTimer = setTimeout(blGzSync, 4000);
}
async function blGzSync(){
  if (!blGekoppeld() || _blGzBezig || (typeof navigator !== 'undefined' && navigator.onLine === false)) return;
  _blGzBezig = true;
  try {
    const j = await blGzPost({ actie: 'sync2', id: B.gezin.id, code: B.gezin.code, staat: blGzVerstuur(), events: [] });
    blGzStand(j.toegang);
    if (j.staat) blGzNeemOver(j.staat);
    try { localStorage.setItem(BL_SLEUTEL, JSON.stringify(B)) } catch (e) { }
  } catch (e) {
    if (e.status === 401 && B.gezin) { B.gezin.toegang = { ok: false, status: 'ontkoppeld' }; try { localStorage.setItem(BL_SLEUTEL, JSON.stringify(B)) } catch (x) { } }
  } finally { _blGzBezig = false }
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && _blGzTimer) { clearTimeout(_blGzTimer); _blGzTimer = null; blGzSync() } });

// ---------- schermen ----------
// true: dit scherm is overgenomen (koppelen, of dicht zonder koppeling)
function blGzStart(){
  if (!blGzAan()) return false;
  if (BL_GZ_LINK) { blGzKoppelScherm(BL_GZ_LINK); return true }
  if (BL_GZ_TYPEN && blGekoppeld() && BL_GZ_TERUG) { try { sessionStorage.removeItem('opn-terug') } catch (e) { } location.replace(BL_GZ_TERUG); return true }   // al gekoppeld: meteen terug naar de app
  if (BL_GZ_TYPEN) { blGzKoppelScherm(''); return true }
  if (blGekoppeld()) { blGzSync(); if (!blToegang()) { blGzGesloten(); return true } return false }
  if (BL_DICHT && !(typeof blTestAan === 'function' && blTestAan())) { blGzDicht(); return true }
  return false;
}
function blGzKoppelScherm(code){
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🔗</span>
    <h1>Koppel Begrijpend Lezen</h1>
    <p>Typ de koppelcode die je van je ouder of verzorger hebt gekregen.</p>
    <form id="blKoppelForm" class="bl-koppel"><label class="zacht klein" for="blCode">Koppelcode</label>
      <input id="blCode" class="k-invoer" data-code="2" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" placeholder="ABCD-EFGH" value="${esc(code)}">
      <p class="k-fb fout" id="blKoppelFout" role="alert" hidden></p>
      <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blKoppelKnop">Koppelen</button></div></form>
    <p class="zacht klein">Een koppelcode werkt 7 dagen, één keer.</p></div>${voet()}`);
  const f = $('#blKoppelForm'), fout = $('#blKoppelFout');
  f.onsubmit = async e => {
    e.preventDefault();
    const c = blGzSchoon($('#blCode').value); if (c.replace(/-/g, '').length !== 8) { fout.textContent = 'Een koppelcode heeft 8 tekens, bijvoorbeeld ABCD-EFGH.'; fout.hidden = false; return }
    $('#blKoppelKnop').disabled = true; fout.hidden = true;
    try {
      const j = await blKoppel(c);
      try { localStorage.removeItem('opn-test-lezen'); sessionStorage.removeItem('opn-test') } catch (x) { }
      if (BL_GZ_TERUG) { try { sessionStorage.removeItem('opn-terug') } catch (x) { } location.href = BL_GZ_TERUG; return }
      app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">✅</span><h1>Gekoppeld${j.naam ? ', ' + esc(j.naam) : ''}!</h1>
        <p>Je voortgang wordt nu bewaard. Op een ander apparaat ga je verder waar je was.</p>
        <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blVerder2">Begin met lezen</button></div></div>${voet()}`);
      $('#blVerder2').onclick = () => B.groep ? thuis() : kiesGroep();
    } catch (x) {
      fout.textContent = x.status === 429 ? 'Even te vaak geprobeerd. Wacht een kwartier en probeer het dan opnieuw.' : (x.message && !/^Fout \d|fetch/i.test(x.message) ? x.message : 'Koppelen lukt nu niet. Controleer de internetverbinding en probeer het opnieuw.');
      fout.hidden = false; $('#blKoppelKnop').disabled = false;
    }
  };
  if (code) setTimeout(() => f.requestSubmit ? f.requestSubmit() : f.onsubmit(new Event('submit')), 0);
}
function blGzDicht(){
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">📚</span>
    <h1>Begrijpend Lezen open je met een account</h1>
    <p>Lees korte, echte teksten op je eigen niveau. Bij elke vraag zoek je het bewijs in de tekst.</p>
    <p>Wil je verder oefenen? Vraag je ouder of verzorger om Begrijpend Lezen te koppelen.</p>
    ${BL_APP ? '' : '<p class="zacht klein">Voor ouders: op <a href="https://op-niveau.nl/">op-niveau.nl</a> kunt u alle vakken 7 dagen gratis proberen.</p>'}
    <div class="k-knoppen midden">${typeof blTestUitslag === 'function' && !blTestUitslag() ? '<a class="on-knop on-knop-actie" href="?test=1">Doe de gratis instaptoets</a>' : ''}<button class="on-knop ${typeof blTestUitslag === 'function' && !blTestUitslag() ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blHebCode">Ik heb een koppelcode</button><a class="on-knop on-knop-rand donker" href="${esc(blStartUrl())}">← Alle vakken</a></div></div>${voet()}`);
  $('#blHebCode').onclick = () => blGzKoppelScherm('');
}
function blGzGesloten(){
  const los = B.gezin && B.gezin.toegang && B.gezin.toegang.status === 'ontkoppeld';
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">⏸️</span>
    <h1>${los ? 'Dit apparaat is ontkoppeld' : 'Begrijpend Lezen staat even dicht'}</h1>
    <p>${los ? 'Je ouder of verzorger heeft dit apparaat ontkoppeld.' : 'Het abonnement voor Begrijpend Lezen loopt nu niet.'} Je voortgang is niet weg: die staat bewaard.</p>
    <p>Vraag je ouder of verzorger om een nieuwe koppelcode.</p>
    <div class="k-knoppen midden">${typeof blTestUitslag === 'function' && !blTestUitslag() ? '<a class="on-knop on-knop-actie" href="?test=1">Doe de gratis instaptoets</a>' : ''}<button class="on-knop ${typeof blTestUitslag === 'function' && !blTestUitslag() ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blHebCode">Ik heb een koppelcode</button><a class="on-knop on-knop-rand donker" href="${esc(blStartUrl())}">← Alle vakken</a></div></div>${voet()}`);
  $('#blHebCode').onclick = () => blGzKoppelScherm('');
}
