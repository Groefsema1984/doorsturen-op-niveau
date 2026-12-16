// Begrijpend Lezen · demo zonder account (?demo=1)
// © 2026 Op Niveau. Alle rechten voorbehouden.
//
// Voor "Probeer" op op-niveau.nl: groep of klas kiezen, één korte tekst op dat niveau met 3 vragen, zonder account.
// Er wordt niets bewaard: de voortgang staat alleen in het geheugen van deze pagina (geen localStorage, geen server).
// Aan het eind de knop "Start 7 dagen gratis". Dit bestand wikkelt kiesGroep, thuis en klaar van bl.js in.

const BL_DEMO = typeof location !== 'undefined' && /[?&]demo=1(&|$)/.test(location.search);

// Een tekst voor de demo: geen toets, instap of begin-groep-3-tekst, en zo kort mogelijk, met minstens een klikvraag en een keuzevraag.
function blDemoTekst(niv){
  const woorden = t => t.al.flat().join(' ').split(/\s+/).length;
  const kan = t => t.niv === niv && !t.toets && !t.instap && !t.begin && !t.delen && t.vragen.length >= 3
    && t.vragen.some(q => q.vorm === 'klik') && t.vragen.some(q => q.vorm === 'mc' || q.vorm === 'wn');
  return BL_TEKSTEN.filter(kan).sort((a, b) => woorden(a) - woorden(b))[0] || null;
}
// Drie vragen: een keuzevraag, een klikvraag (bewijs in de tekst) en nog een keuzevraag van een andere vorm. Nooit drie keuzevragen achter elkaar.
function blDemoRij(rij){
  const pak = f => { const i = rij.findIndex(f); return i < 0 ? null : rij.splice(i, 1)[0] };
  const a = pak(x => x.q.vorm === 'mc') || pak(x => x.q.vorm === 'wn'), b = pak(x => x.q.vorm === 'klik'), c = pak(x => x.q.vorm === 'wn') || pak(x => x.q.vorm !== 'klik') || pak(() => true);
  return [a, b, c].filter(Boolean);
}
function blDemoStart(){
  const t = blDemoTekst(B.niv);
  if (!t) return kiesGroep();
  SES = { modus: 'tekst', tekst: t, rij: blDemoRij(t.vragen.map(q => ({ tekst: t, q }))), i: 0, goed: 0, vormen: [], extra: null, kalI: -1, demo: true };
  volgende();
}
function blDemoEinde(s){
  const goed = s.goed || 0, n = s.rij.length;
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">${goed === n ? '🌟' : '📖'}</span>
    <h1>${goed === n ? 'Knap gedaan!' : 'Goed geoefend!'}</h1>
    <p>Je had ${goed} van de ${n} vragen in één keer goed.</p>
    <p class="zacht">In de app lees je teksten over veel onderwerpen, op jouw niveau. Bij elke vraag zoek je het bewijs in de tekst, en wat lastig was, komt later terug om te herhalen.</p>
    <div class="k-knoppen midden"><a class="on-knop on-knop-actie" href="../account.html?aanmelden=1">Start 7 dagen gratis</a><button type="button" class="on-knop on-knop-rand" id="blDemoNog">Probeer een andere groep</button></div>
    <p class="sterretje">* Dit was een proefje. Er is niets bewaard.</p></div>`);
  document.getElementById('blDemoNog').onclick = () => { B = blLeeg(); kiesGroep() };
}

if (BL_DEMO) {
  // niets bewaren: alleen in het geheugen van deze pagina
  B = blLeeg();
  blBewaar = function () { B.upd = Date.now() };
  if (typeof blGzVuil === 'function') blGzVuil = function () {};
  const kiesGroepOrigineel = kiesGroep;
  kiesGroep = function () {
    kiesGroepOrigineel.apply(this, arguments);
    const held = document.querySelector('.bl-held');
    if (held) held.innerHTML = `<span class="on-label geel">Proberen</span><h1>Probeer Begrijpend Lezen</h1>
      <p>Kies je groep of klas. Je leest één korte tekst en beantwoordt 3 vragen. Gaat het mis, dan krijg je eerst een hint en daarna uitleg. Er wordt niets bewaard.</p>`;
    document.querySelectorAll('#app .zacht.klein').forEach(e => { if (!e.closest('.bl-held')) e.remove() });
    document.querySelectorAll('#app .sterretje').forEach(e => { e.textContent = '* Dit is een proefje zonder account. Er wordt niets bewaard.' });
    const ok = document.getElementById('blGroepOk');
    if (ok) ok.onclick = () => {
      const g = +document.getElementById('blGroepKies').value;
      if (!g) { document.getElementById('blGroepFout').hidden = false; return }
      B.groep = g; B.niv = nivVanGroep(g); blDemoStart();
    };
  };
  // stoppen of "naar het begin": terug naar de groepkeuze
  thuis = function () { kiesGroep() };
  const klaarOrigineel = klaar;
  klaar = function () {
    if (SES && SES.demo) { const s = SES; SES = null; return blDemoEinde(s) }
    return klaarOrigineel.apply(this, arguments);
  };
  // ?groep=<n>: de groep is al gekozen op op-niveau.nl/demo/?vak=lezen (zelfde knoppen als de andere vakken), dan meteen de tekst
  const voorGroep = +(new URLSearchParams(location.search).get('groep') || 0);
  if (document.getElementById('app')) {
    if (voorGroep >= 3 && voorGroep <= 18) {
      B.groep = voorGroep; B.niv = nivVanGroep(voorGroep);
      const laad = voorGroep >= 9 && typeof blLaadVo === 'function' ? blLaadVo() : Promise.resolve();
      laad.then(() => { B.niv = nivVanGroep(voorGroep); blDemoStart() }).catch(() => kiesGroep());
    } else kiesGroep();
  }
}
