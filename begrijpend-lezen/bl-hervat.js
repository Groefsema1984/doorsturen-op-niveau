// Toets hervatten na herladen (keuze Sander 1-1-2027, afspraak Platform: gelijk in alle vakken).
// Alleen op dit toestel (localStorage, sleutel opn-toets-bl), hoogstens 24 uur, geen naam en geen getypte tekst.
// Bewaard: soort toets, starttijd, welke vragen (tekst-id + nummer), waar het kind is en wat goed of fout was.
// Bij de uitslag en bij Stoppen gaat de sleutel weg. De klok van het lange examen loopt niet door als de app dicht is.
const BL_HERVAT_SLEUTEL = 'opn-toets-bl', BL_HERVAT_MAX = 24 * 3600 * 1000;
const BL_HERVAT_NAAM = { instap: 'de instaptoets', niveau: 'de niveautoets', examen: 'het oefenexamen', lang: 'het lange oefenexamen' };
function blHervatSoort(s){ return !s || s.modus !== 'toets' ? '' : s.instap ? 'instap' : s.lang ? 'lang' : s.examen ? 'examen' : 'niveau' }
function blHervatTekst(id){ return BL_TEKSTEN.find(t => t.id === id) || (typeof BL_EXAMEN !== 'undefined' ? BL_EXAMEN.find(t => t.id === id) : null) }
const blHervatRef = (tekst, q) => tekst.id + '#' + tekst.vragen.indexOf(q);
function blHervatUitRef(r){ const [id, n] = String(r).split('#'), t = blHervatTekst(id), q = t && t.vragen[+n]; return q ? { tekst: t, q } : null }
const blHervatMis = m => ({ r: blHervatRef(m.tekst, m.q), vh: m.vh, g: m.gegeven || '' });
function blHervatMisTerug(l){ return (l || []).map(m => { const x = blHervatUitRef(m.r); return x ? { tekst: x.tekst, q: x.q, vh: m.vh, gegeven: m.g } : null }).filter(Boolean) }
function blHervatLees(){ try { return JSON.parse(localStorage.getItem(BL_HERVAT_SLEUTEL) || 'null') } catch (e) { return null } }
function blHervatWis(){ try { localStorage.removeItem(BL_HERVAT_SLEUTEL) } catch (e) { } }
function blHervatBewaar(){
  const soort = blHervatSoort(SES);
  if (!soort || SES.isExtra) return;
  const oud = blHervatLees(), start = oud && oud.soort === soort && oud.begin === blHervatRef(SES.rij[0].tekst, SES.rij[0].q) ? oud.start : Date.now();
  const x = { soort, start, g: B.groep, niv: B.niv, begin: blHervatRef(SES.rij[0].tekst, SES.rij[0].q), rij: SES.rij.map(r => blHervatRef(r.tekst, r.q)),
    i: SES.i, goed: SES.goed, res: SES.res || [], mis: (SES.mis || []).map(blHervatMis) };
  if (SES.versie) x.versie = SES.versie;
  if (SES.examen) x.examen = SES.examen;
  if (SES.lang) { x.lang = 1; x.rest = SES.klok ? Math.max(0, SES.klok - Date.now()) : 0 }
  if (SES.instap) { const s = SES.instap; x.instap = { fase: s.fase, niv: s.niv, mis: (s.mis || []).map(blHervatMis), vorige: s.vorige || 0, vorigeN: s.vorigeN || 0, gezien: s.gezien || [] }; if (B.instapWas != null) x.was = B.instapWas }
  try { localStorage.setItem(BL_HERVAT_SLEUTEL, JSON.stringify(x)) } catch (e) { }
}
// Mag deze bewaarde toets nog verder? Zelfde groep en niveau, niet ouder dan 24 uur, en alle vragen bestaan nog.
function blHervatGeldig(x){
  if (!x || !BL_HERVAT_NAAM[x.soort] || !x.start || Date.now() - x.start > BL_HERVAT_MAX || Date.now() < x.start) return false;
  if (x.g !== B.groep || (x.soort === 'niveau' && x.niv !== B.niv)) return false;
  const rij = (x.rij || []).map(blHervatUitRef);
  return rij.length > 0 && rij.every(Boolean) && x.i >= 0 && x.i < rij.length;
}
function blHervatSes(x){
  const rij = x.rij.map(blHervatUitRef);
  const s = { modus: 'toets', rij, i: x.i, goed: x.goed || 0, res: (x.res || []).slice(0, x.i), mis: blHervatMisTerug(x.mis), vormen: [], extra: null };
  if (x.versie) s.versie = x.versie;
  if (x.examen) s.examen = x.examen;
  if (x.lang) { s.lang = 1; s.klok = x.rest ? Date.now() + x.rest : 0 }
  if (x.instap) { s.instap = { fase: x.instap.fase, niv: x.instap.niv, mis: blHervatMisTerug(x.instap.mis), vorige: x.instap.vorige, vorigeN: x.instap.vorigeN, gezien: x.instap.gezien }; if (x.was != null) B.instapWas = x.was }
  return s;
}
function blHervatOpnieuw(soort){
  if (soort === 'instap') return typeof blInstapStart === 'function' ? blInstapStart() : thuis();
  if (soort === 'niveau') return startToets();
  if (soort === 'examen') return examenUitleg();
  if (soort === 'lang') return langExamenUitleg();
  thuis();
}
let blHervatGevraagd = false;
function blHervatVraag(){
  const x = blHervatLees();
  if (!blHervatGeldig(x)) { if (x) blHervatWis(); return false }
  app(`<div class="k-kaart k-midden"><span class="k-groot" aria-hidden="true">🔖</span>
    <h1>Verder met je toets?</h1>
    <p>Je was bezig met ${BL_HERVAT_NAAM[x.soort]}. Je had ${x.i} van de ${x.rij.length} vragen gemaakt. Verder gaan?</p>
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blHervatVerder">Verder</button><button class="on-knop on-knop-rand donker" id="blHervatOpnieuw">Opnieuw beginnen</button></div></div>`);
  $('#blHervatVerder').onclick = () => { SES = blHervatSes(x); if (SES.klok && typeof blKlokStart === 'function') blKlokStart(); volgende() };
  $('#blHervatOpnieuw').onclick = () => { blHervatWis(); delete B.instapWas; blHervatOpnieuw(x.soort) };
  return true;
}
(function(){
  if (typeof toonVraag !== 'function' || typeof klaar !== 'function' || typeof thuis !== 'function') return;
  if (typeof BL_DEMO !== 'undefined' && BL_DEMO) return;   // proefje zonder account: niets bewaren
  const oudToon = toonVraag, oudKlaar = klaar, oudThuis = thuis;
  toonVraag = function(item, isExtra){
    const r = oudToon.apply(this, arguments);
    if (SES && SES.modus === 'toets' && !isExtra) {
      blHervatBewaar();
      const stop = $('#blStop'); if (stop) { const o = stop.onclick; stop.onclick = function(){ blHervatWis(); return o && o.apply(this, arguments) } }
    }
    return r;
  };
  klaar = function(){ if (SES && SES.modus === 'toets') blHervatWis(); return oudKlaar.apply(this, arguments) };
  // De eerste keer dat het overzicht opent (na het laden van de app): eerst vragen of het kind verder wil met de toets.
  thuis = function(){ if (!blHervatGevraagd) { blHervatGevraagd = true; if (blHervatVraag()) return } return oudThuis.apply(this, arguments) };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = { blHervatGeldig, blHervatSoort };
