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
// Koppelen in één keer: het startscherm geeft de apparaatsleutel mee in het #-deel (#opnk=id.sleutel). Verloopt niet.
let BL_GZ_SLEUTEL = (() => { try {
  const m = /[#&]opnk=([0-9a-fA-F-]{8,40})\.([A-Za-z0-9_-]{16,100})/.exec(decodeURIComponent(location.hash || ''));
  if (!m) return null;
  try { history.replaceState(null, '', location.pathname + location.search) } catch (e) { }
  return { i: m[1], t: m[2] };
} catch (e) { return null } })();
// ?koppelen=1 (vanuit de app: "Ik heb een koppelcode"), ?terug=https://op-niveau.nl/... (na het koppelen daarheen)
const BL_GZ_TYPEN = (() => { try { return /[?&]koppelen=1/.test(location.search) } catch (e) { return false } })();
const BL_GZ_TERUG = (() => { try {
  const t = new URLSearchParams(location.search).get('terug') || '';
  if (/^https:\/\/op-niveau\.nl\/[^\s<>"']*$/.test(t)) sessionStorage.setItem('opn-terug', t);
  return sessionStorage.getItem('opn-terug') || '';
} catch (e) { return '' } })();
// Op school (?school=KU): inloggen met het kaartje van school, dezelfde code als bij Rekenen en Taal (functie school?app=lezen).
// Dan komt Begrijpend Lezen in het leerlingdossier van de leerkracht (alleen getallen: niveau, procent, oefendagen).
const BL_SCHOOL = (() => { try { const s = new URLSearchParams(location.search).get('school') || ''; return /^[A-Za-z]{2}$/.test(s) ? s.toUpperCase() : '' } catch (e) { return '' } })();
const blGzAan = () => !!BL_GZ.url;
// Makerstoegang: op het startscherm (op-niveau.nl/app, zelfde site) 5x tikken op "Alle vakken" en de makerscode invullen.
// master.js (zelfde site) bewaart een sleutel die niet uit te lezen is; gsMaster() is dan waar. Dan is Begrijpend Lezen zonder koppeling open.
const blMaker = () => typeof gsMaster === 'function' && gsMaster();
const blGekoppeld = () => !!(B && B.gezin && B.gezin.id);
const blToegang = () => !blGekoppeld() || !B.gezin.toegang || B.gezin.toegang.ok !== false;

const BL_GZ_WACHT = 8000;
async function blGzPost(d, viaSchool){
  const functie = viaSchool || (B && B.gezin && B.gezin.via === 'school') ? 'school' : 'app';
  // Nooit eindeloos wachten (melding 28-12: leeg scherm bij Slimme Start): na BL_GZ_WACHT ms stopt de vraag aan de server.
  const ac = typeof AbortController === 'function' ? new AbortController() : null, klok = ac ? setTimeout(() => ac.abort(), BL_GZ_WACHT) : 0;
  let r;
  try { r = await fetch(BL_GZ.url.replace(/\/$/, '') + '/functions/v1/' + functie + '?app=' + BL_GZ.app, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d), signal: ac ? ac.signal : undefined }) }
  catch (e) { clearTimeout(klok); if (ac && ac.signal.aborted) { const f = new Error('Fout tijd'); f.tijd = true; throw f } throw e }
  let j = {}; try { j = await r.json() } catch (e) { }
  clearTimeout(klok);
  if (!r.ok || j.fout) { const f = new Error(j.fout || j.error || ('Fout ' + r.status)); f.status = r.status; throw f }
  return j;
}
// Voortgang van de server samenvoegen met die op dit apparaat: de nieuwste wint, gelezen teksten en vaardigheden van allebei blijven.
function blGzNeemOver(staat){
  if (!staat || typeof staat !== 'object') return;
  const gezin = B.gezin, [oud, nieuw] = (B.upd || 0) <= (staat.upd || 0) ? [B, staat] : [staat, B];
  const m = Object.assign({}, oud, nieuw);
  for (const k of ['klaar', 'vh', 'micro', 'nv']) m[k] = Object.assign({}, oud[k] || {}, nieuw[k] || {});
  m.hoogst = Math.max(oud.hoogst || 0, nieuw.hoogst || 0);
  if (oud.instapVrij || nieuw.instapVrij) { const tijd = x => +x || Date.parse(x) || 0; m.instapVrij = Math.max(tijd(oud.instapVrij), tijd(nieuw.instapVrij)) }   // ouder staat instaptoets eerder toe (server)
  m.tijd = Object.assign({}, oud.tijd || {}); for (const [d, v] of Object.entries(nieuw.tijd || {})) m.tijd[d] = Math.max(m.tijd[d] || 0, v || 0);   // oefentijd per dag
  if (Array.isArray(B.ev)) m.ev = B.ev;
  const klas = staat.klas;
  for (const k of ['id', 'naam', 'klas']) delete m[k];
  B = Object.assign(blLeeg(), m, { gezin, upd: Math.max(B.upd || 0, staat.upd || 0) });
  if (gezin && klas) blGroepVanServer(klas, gezin.via === 'school');
  try { localStorage.setItem(BL_SLEUTEL, JSON.stringify(B)) } catch (e) { }
}
// Groep van de ouder (portaal) of de school. Die geldt altijd, net als bij Rekenen: het kind kan de groep dan niet zelf wijzigen.
// Verandert de groep, dan gaat het niveau mee, maar nooit lager dan het niveau dat het kind al haalde.
function blGroepUitKlas(klas, viaSchool){
  const k = String(klas || ''), g = /(\d+)/.exec(k), vo = /klas|brug|vmbo|havo|vwo/i.test(k);
  if (!g) return 0;
  if (viaSchool) return +g[1] >= 3 && +g[1] <= 8 && !vo ? +g[1] : 0;
  const bb = +g[1] >= 4 ? (/havo/i.test(k) ? 13 + Math.min(+g[1], 5) - 4 : /vwo/i.test(k) ? 15 + Math.min(+g[1], 6) - 4 : 0) : 0;   // havo 4 = 13, vwo 4 = 15
  const gr = bb && bovenbouwOpen().includes(bb) ? bb : vo ? Math.min(+g[1] + 8, 12) : +g[1];
  return gr >= 3 && (gr <= 8 || (voKlaar() && (gr <= 12 || bovenbouwOpen().includes(gr)))) ? gr : 0;
}
function blGroepVanServer(klas, viaSchool){
  const st = /vmbo|havo|vwo/i.exec(String(klas || '')); if (st) B.st = st[0].toLowerCase();
  const gr = blGroepUitKlas(klas, viaSchool);
  if (!gr || gr === B.groep) return false;
  B.groep = gr; B.gj = blSchooljaar(); B.niv = Math.min(nivMax(), Math.max(nivVanGroep(gr), B.hoogst || 0));
  return true;
}
const blGzVerstuur = () => { const o = Object.assign({}, B); delete o.gezin; delete o.ev; return o };

// ---------- weekoverzicht voor de ouder (23-12-2026) ----------
// Per beantwoorde vraag één klein telsignaal (goed/fout, geen tekst of vraagcode) en per dag de oefentijd in B.tijd
// (seconden, alleen terwijl het kind echt bezig is). Zo ziet de ouder in het portaal ook Begrijpend Lezen terug.
// De wachtrij B.ev gaat met sync2 mee via bl-steun.js (net als de meldingen).
function blTel(goed){
  if (!blGzAan() || !blGekoppeld()) return;
  const l = Array.isArray(B.ev) ? B.ev : [];
  l.push({ t: 'oefen', goed: !!goed, eid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), tijd: Date.now() });
  B.ev = l.slice(-200);
}
const blDag = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') };
let _blActief = 0;
if (typeof document !== 'undefined') {
  ['pointerdown', 'keydown', 'scroll'].forEach(t => document.addEventListener(t, () => { _blActief = Date.now() }, { passive: true, capture: true }));
  setInterval(() => {
    if (document.visibilityState !== 'visible' || typeof SES === 'undefined' || !SES || Date.now() - _blActief > 90000) return;
    const d = blDag(); B.tijd = Object.assign({}, B.tijd); B.tijd[d] = (B.tijd[d] || 0) + 15;
    const ks = Object.keys(B.tijd).sort(); if (ks.length > 120) ks.slice(0, ks.length - 120).forEach(k => delete B.tijd[k]);
    blBewaar();
  }, 15000);
}
// kleine samenvatting voor het leerlingdossier (zelfde vorm als de andere vakken): niveau, procent, onderdelen, herhalen, oefendagen
function blDossierVak(){
  const v = typeof blVoortgang === 'function' ? blVoortgang() : null; if (!v) return null;
  return { n: v.n, p: Math.round(v.p), d: v.d.map(x => Math.max(0, Math.min(100, Math.round(x)))), h: Math.min(999, v.h), od: (B.dagen || []).length, x: { lg: Math.min(999, Object.keys(B.klaar || {}).length) } };   // x.lg = gelezen teksten (dossier, afspraak thread 8/20)
}
// ---------- foutenanalyse voor het ouderaccount (verzoek 13, voorwaarden 19, 1-1-2027) ----------
// Bij elke eerste foute poging gaat er een klein event mee: onderdeel (letter), soort vraag en denkfout uit een VASTE lijst,
// en of het kind zeker was. Nooit de vraagtekst, nooit het antwoord, nooit wat het kind koos.
// Letters in de volgorde van de ringen: W = Woorden, O = Opbouw, A = Afleiden, K = Kritisch.
const BL_FOUT_DOMEIN = { woord: 'W', verwijzen: 'W', signaal: 'O', structuur: 'O', infereren: 'A', bewaken: 'A', kritisch: 'K' };
const BL_FOUT_TYPE = { woord: 'Woordbetekenis', verwijzen: 'Verwijswoord', signaal: 'Signaalwoord', structuur: 'Hoofdzaak en opbouw', infereren: 'Tussen de regels lezen', bewaken: 'Precies lezen', kritisch: 'Feit of mening' };
const BL_FOUT_MISC = { deel: 'Lette op een detail in plaats van de hoofdzaak', omgekeerd: 'Las het precies andersom', eigen: 'Gebruikte eigen kennis in plaats van de tekst', letterlijk: 'Koos iets wat op de tekst lijkt, maar niet bij de vraag past', verwijs: 'Koppelde het verwijswoord aan het verkeerde woord', signaal: 'Begreep het verband tussen de zinnen verkeerd', structuur: 'Haalde hoofdzaak en bijzaak door elkaar', verkeerdeplek: 'Zocht in een ander deel van de tekst', kritisch: 'Haalde feit en mening door elkaar', tegen: 'Koos iets wat de tekst tegenspreekt', verteller: 'Haalde verteller en personage door elkaar', begrip: 'Haalde twee begrippen door elkaar', rijm: 'Hoorde het rijm niet', wnStaat: 'Dacht dat het er niet stond', wnErbij: 'Dacht er zelf iets bij', wnPrecies: 'Las het niet precies', klik: 'Tikte het verkeerde woord of de verkeerde zin aan', volgorde: 'Zag de volgorde niet goed' };
const BL_EV_SLEUTEL = 'opn-bl-ev', BL_EV_MAX = 60;
function blEvLees(){ try { const x = JSON.parse(localStorage.getItem(BL_EV_SLEUTEL) || '[]'); return Array.isArray(x) ? x : [] } catch (e) { return [] } }
function blEvZet(l){ try { localStorage.setItem(BL_EV_SLEUTEL, JSON.stringify(l.slice(-BL_EV_MAX))) } catch (e) { } }
function blFoutMisc(q, k){
  if ((q.vorm === 'mc' || q.vorm === 'gat') && q.o && q.o[k] && BL_FOUT_MISC[q.o[k].f]) return BL_FOUT_MISC[q.o[k].f];
  if (q.vorm === 'wn') return k === 'staat' ? BL_FOUT_MISC.wnStaat : q.ok === 'staat' ? BL_FOUT_MISC.wnErbij : BL_FOUT_MISC.wnPrecies;
  if (q.vorm === 'klik') return BL_FOUT_MISC.klik;
  if (q.vorm === 'orden' || q.vorm === 'schema') return BL_FOUT_MISC.volgorde;
  return '';
}
function blFoutEvent(q, k, vh, zeker){
  if (!blGekoppeld() || !BL_FOUT_DOMEIN[vh]) return null;
  const e = { eid: 'bl' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), t: 'fout', domein: BL_FOUT_DOMEIN[vh], type: BL_FOUT_TYPE[vh],
    niveau: Math.max(0, Math.min(12, +B.niv || 0)) };
  const m = blFoutMisc(q, k); if (m) e.misc = m;
  if (zeker === true || zeker === false) e.zeker = zeker;
  blEvZet(blEvLees().concat(e)); blGzVuil(); return e;
}
function blGzStand(t){ if (t && B.gezin) B.gezin.toegang = { ok: !!t.ok, tot: t.tot ? +new Date(t.tot) || t.tot : 0, status: t.status || '' } }

async function blKoppel(code){
  const sl = !code && BL_GZ_SLEUTEL;
  let j; try { j = await blGzPost(sl ? { actie: 'koppel', id: sl.i, token: sl.t } : { actie: 'koppel', code }) } catch (e) { BL_GZ_SLEUTEL = null; throw e }
  B.gezin = { id: j.id, code: j.code, naam: j.naam || '' };
  if (j.staat) blGzNeemOver(j.staat);
  blGroepVanServer(j.klas);
  blGzStand(j.toegang); B.upd = Date.now(); blBewaar();
  try { history.replaceState(null, '', location.pathname + location.hash) } catch (e) { }
  return j;
}

async function blSchoolInloggen(code){
  const j = await blGzPost({ actie: 'activeer', code }, true);
  B.gezin = { id: j.id, code: j.code, naam: '', via: 'school', school: String(j.school || ''), nr: String(j.naam || '') };
  if (j.staat) blGzNeemOver(j.staat);
  blGroepVanServer(j.klas, true);
  B.upd = Date.now(); blBewaar();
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
    const vak = blDossierVak();
    const events = blEvLees().slice(0, 30);
    const j = await blGzPost(Object.assign({ actie: 'sync2', id: B.gezin.id, code: B.gezin.code, staat: blGzVerstuur(), events }, vak ? { vak } : {}));
    if (j && Array.isArray(j.verwerkt) && j.verwerkt.length) { const weg = new Set(j.verwerkt); blEvZet(blEvLees().filter(e => !weg.has(e.eid))) }
    blGzStand(j.toegang);
    if (j.staat) blGzNeemOver(j.staat);
    if (j.klas && blGroepVanServer(j.klas, B.gezin && B.gezin.via === 'school') && typeof thuis === 'function' && document.querySelector('.bl-balk [data-balk="home"].aan')) thuis();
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
  if (BL_SCHOOL && !(B.gezin && B.gezin.via === 'school')) { blSchoolScherm(); return true }
  if (BL_GZ_SLEUTEL && !blGekoppeld()) {   // stil koppelen met de sleutel van het startscherm; lukt dat niet, dan het gewone koppelscherm
    app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🔗</span><h1>Even geduld…</h1><p>We koppelen dit apparaat.</p></div>`);
    const sl = BL_GZ_SLEUTEL;
    blKoppel('').then(() => { B.groep ? thuis() : kiesGroep() }).catch(e => {
      if (e && e.tijd) { BL_GZ_SLEUTEL = sl; blGzKoppelScherm(BL_GZ_LINK || '', true) }   // te lang: koppelscherm met "Probeer opnieuw"
      else blGzKoppelScherm(BL_GZ_LINK || '') });
    return true;
  }
  if (BL_GZ_LINK && blGekoppeld()) { try { history.replaceState(null, '', location.pathname + location.hash) } catch (e) { } }   // al gekoppeld: code negeren
  else if (BL_GZ_LINK) { blGzKoppelScherm(BL_GZ_LINK); return true }
  if (BL_GZ_TYPEN && blGekoppeld() && BL_GZ_TERUG) { try { sessionStorage.removeItem('opn-terug') } catch (e) { } location.replace(BL_GZ_TERUG); return true }   // al gekoppeld: meteen terug naar de app
  if (BL_GZ_TYPEN) { blGzKoppelScherm(''); return true }
  if (blGekoppeld()) { blGzSync(); if (!blToegang()) { blGzGesloten(); return true } return false }
  if (blMaker()) return false;   // makerstoegang van het startscherm (zelfde site): alles open
  if (BL_DICHT && !(typeof blTestAan === 'function' && blTestAan())) { blGzDicht(); return true }
  return false;
}
function blGzKoppelScherm(code, teLang){
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🔗</span>
    <h1>Koppel Begrijpend Lezen</h1>
    <p>Typ de koppelcode die je van je ouder of verzorger hebt gekregen.</p>
    <form id="blKoppelForm" class="bl-koppel"><label class="zacht klein" for="blCode">Koppelcode</label>
      <input id="blCode" class="k-invoer" data-code="2" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" placeholder="ABCD-EFGH" value="${esc(code)}">
      <p class="k-fb fout" id="blKoppelFout" role="alert"${teLang ? '' : ' hidden'}>${teLang ? 'Het koppelen duurde te lang. Controleer de internetverbinding en probeer het opnieuw.' : ''}</p>
      <div class="k-knoppen midden">${teLang && BL_GZ_SLEUTEL ? '<button type="button" class="on-knop on-knop-actie" id="blOpnieuw">Probeer opnieuw</button>' : ''}<button class="on-knop ${teLang && BL_GZ_SLEUTEL ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blKoppelKnop">Koppelen</button></div></form>
    <p class="zacht klein">Een koppelcode werkt één keer en is 7 dagen geldig.</p></div>${voet()}`);
  const f = $('#blKoppelForm'), fout = $('#blKoppelFout');
  if ($('#blOpnieuw')) $('#blOpnieuw').onclick = () => { if (!blGzStart()) B.groep ? thuis() : kiesGroep() };   // stil koppelen nog een keer, met dezelfde sleutel
  f.onsubmit = async e => {
    e.preventDefault();
    const c = blGzSchoon($('#blCode').value); if (c.replace(/-/g, '').length !== 8) { fout.textContent = 'Een koppelcode heeft 8 tekens, bijvoorbeeld ABCD-EFGH.'; fout.hidden = false; return }
    $('#blKoppelKnop').disabled = true; fout.hidden = true;
    try {
      const j = await blKoppel(c);
      try { localStorage.removeItem('opn-test-lezen'); sessionStorage.removeItem('opn-test') } catch (x) { }
      if (BL_GZ_TERUG) { try { sessionStorage.removeItem('opn-terug') } catch (x) { } location.href = BL_GZ_TERUG; return }
      if (code && BL_GZ_LINK) { B.groep ? thuis() : kiesGroep(); return }   // stil gekoppeld vanaf het startscherm: meteen verder
      app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">✅</span><h1>Gekoppeld${j.naam ? ', ' + esc(j.naam) : ''}!</h1>
        <p>Je voortgang wordt nu bewaard. Op een ander apparaat ga je verder waar je was.</p>
        <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blVerder2">Begin met lezen</button></div></div>${voet()}`);
      $('#blVerder2').onclick = () => B.groep ? thuis() : kiesGroep();
    } catch (x) {
      fout.textContent = x.tijd ? 'Het koppelen duurde te lang. Controleer de internetverbinding en probeer het opnieuw.' : x.status === 429 ? 'Even te vaak geprobeerd. Wacht een kwartier en probeer het dan opnieuw.' : (x.message && !/^Fout \d|fetch/i.test(x.message) ? x.message : 'Koppelen lukt nu niet. Controleer de internetverbinding en probeer het opnieuw.');
      fout.hidden = false; $('#blKoppelKnop').disabled = false;
    }
  };
  if (code) setTimeout(() => f.requestSubmit ? f.requestSubmit() : f.onsubmit(new Event('submit')), 0);
}
function blSchoolScherm(){
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🏫</span>
    <h1>Inloggen met je kaartje</h1>
    <p>Typ de inlogcode van je kaartje van school. Het is dezelfde code als bij Rekenen en Taal.</p>
    <form id="blSchoolForm" class="bl-koppel"><label class="zacht klein" for="blSCode">Inlogcode</label>
      <input id="blSCode" class="k-invoer" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" placeholder="ABCDE-FGHJK" maxlength="15">
      <p class="k-fb fout" id="blSchoolFout" role="alert" hidden></p>
      <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blSchoolKnop">Inloggen</button></div></form></div>${voet()}`);
  const f = $('#blSchoolForm'), fout = $('#blSchoolFout');
  f.onsubmit = async e => {
    e.preventDefault();
    const c = String($('#blSCode').value || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (c.replace(/-/g, '').length < 10) { fout.textContent = 'Een inlogcode heeft 10 tekens, bijvoorbeeld ABCDE-FGHJK.'; fout.hidden = false; return }
    $('#blSchoolKnop').disabled = true; fout.hidden = true;
    try { await blSchoolInloggen(c); B.groep ? thuis() : kiesGroep() }
    catch (x) { fout.textContent = x.status === 429 ? 'Even te vaak geprobeerd. Wacht een kwartier en probeer het dan opnieuw.' : (x.message && !/^Fout \d|fetch/i.test(x.message) ? x.message : 'Inloggen lukt nu niet. Probeer het straks opnieuw.'); fout.hidden = false; $('#blSchoolKnop').disabled = false }
  };
}
function blGzDicht(){
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">📚</span>
    <h1>Begrijpend Lezen open je met een account</h1>
    <p>Lees teksten op je eigen niveau. Bij elke vraag zoek je het bewijs in de tekst.</p>
    <p>Wil je verder oefenen? Vraag je ouder of verzorger om Begrijpend Lezen te koppelen.</p>
    ${typeof blOuderRegel === 'function' ? blOuderRegel() : ''}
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
