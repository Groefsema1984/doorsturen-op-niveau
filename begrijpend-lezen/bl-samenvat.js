// Begrijpend Lezen · Leer samenvatten
// © 2026 Op Niveau. Alle rechten voorbehouden.
//
// Vanaf groep 7 (niveau 5): werkteksten waarmee je samenvatten leert in vaste stappen, naar de macroregels
// (weglaten, samennemen, de kern in eigen woorden; Brown & Day 1983, Kintsch & Van Dijk 1978):
//   1. bij elke alinea de kern kiezen, 2. een bijzaak aanklikken die weg mag,
//   3. de beste samenvatting kiezen, 4. beslissen wat wel of niet in de samenvatting hoort.
// Alles kijkt de app zelf na. Bewaard wordt alleen welke werkteksten af zijn (B.sv), zoals bij de andere teksten.
// Dit bestand wikkelt thuis en klaar van bl.js in, zodat bl.js zelf niet verandert.

const BL_SV_VANAF = 5;
const BL_SV_STAPPEN = [
  ['1', 'Kern per alinea', 'Lees elke alinea en kies de zin die zegt waar dat stuk over gaat.'],
  ['2', 'Bijzaak weglaten', 'Voorbeelden, details en verhaaltjes over één persoon laat je weg.'],
  ['3', 'De beste samenvatting', 'Een goede samenvatting noemt de kern van álle alinea\'s en voegt niets toe.'],
  ['4', 'Wat hoort erin?', 'Een conclusie of voorwaarde hoort erin, een voorbeeld niet.']
];
// werkteksten bij dit niveau: eerst die op het eigen niveau, daarna lager; hoger niet
const blSvTeksten = () => typeof BL_SAMENVAT === 'undefined' ? [] : BL_SAMENVAT.filter(t => t.niv <= B.niv).sort((a, b) => b.niv - a.niv);
const blSvOpen = () => B.niv >= BL_SV_VANAF && blSvTeksten().length > 0;

function blSvKaart(){
  const lijst = blSvTeksten().slice(0, 4), af = B.sv || {};
  return `<h2 class="bl-tussen">Leer samenvatten</h2>
    <p class="zacht klein bl-tip">In vier vaste stappen leer je de kern van een tekst te vinden en de rest weg te laten.</p>
    <div class="bl-strats">${lijst.map(t => `<button class="bl-strat" data-sv="${t.id}"><b>✍️ ${esc(t.titel)}</b><small>${af[t.id] ? 'Gedaan. Nog een keer?' : '4 stappen'}</small></button>`).join('')}</div>`;
}
function blSvUitleg(t){
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Terug</button><span>Leer samenvatten</span></div>
    <div class="k-kaart"><h1>${esc(t.titel)}</h1>
    <p>Een samenvatting geeft kort de belangrijkste informatie uit een tekst. Zo pak je het aan:</p>
    <ol class="bl-svstappen">${BL_SV_STAPPEN.map(([n, k, u]) => `<li><b>${k}</b><span>${u}</span></li>`).join('')}</ol>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blSvStart">Begin met stap 1</button></div></div>`);
  $('#blStop').onclick = thuis;
  $('#blSvStart').onclick = () => {
    SES = { modus: 'samenvat', tekst: t, rij: t.vragen.map(q => ({ tekst: t, q })), i: 0, goed: 0, vormen: [], extra: null, kalI: -1, sv: true };
    volgende();
  };
}
// Stap 5 (mag, telt niet mee): zelf een samenvatting schrijven. De gedeelde zelfcheck kijkt gratis na op de kernwoorden per alinea,
// de lengte en een checklist. De tekst van het kind blijft op het scherm: niet bewaard, niet verstuurd.
function blSvZelf(t){
  if (typeof zcHtml !== 'function' || !t.kern) return '';
  const [min, max] = t.niv <= 6 ? [15, 50] : t.niv <= 9 ? [25, 70] : [35, 90];
  const mc = t.vragen.find(q => q.vorm === 'mc'), voorbeeld = mc && (mc.o.find(o => o.ok) || {}).t;
  return `<h2 class="bl-tussen">Stap 5 · Schrijf het zelf</h2>
    <p class="zacht klein">Wil je oefenen? Schrijf de samenvatting in je eigen woorden. De app geeft je tips. Dit telt niet mee.</p>
    ${zcHtml('sv-' + t.id, { kern: t.kern, min, max, voorbeeld,
      checklist: ['Ik noem de kern van elke alinea.', 'Ik heb voorbeelden en details weggelaten.', 'Ik schrijf in mijn eigen woorden.'] })}`;
}
function blSvKlaar(s){
  B.sv = Object.assign({}, B.sv, { [s.tekst.id]: nu() }); blBewaar();
  const n = s.rij.length, g = s.goed || 0;
  const volgende = blSvTeksten().find(t => !(B.sv || {})[t.id] && t.id !== s.tekst.id);
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">✍️</span>
    <h1>${g === n ? 'Knap samengevat!' : 'Goed geoefend!'}</h1>
    <p>Je had ${g} van de ${n} stappen in één keer goed.</p>
    <p class="zacht">Onthoud: kies per alinea de kern, laat voorbeelden en details weg, en houd de conclusie erin.</p>
    ${blSvZelf(s.tekst)}
    <div class="k-knoppen midden">${volgende ? `<button class="on-knop on-knop-actie" id="blSvNog">Nog een tekst: ${esc(volgende.titel)}</button>` : ''}<button class="on-knop on-knop-rand" id="blSvThuis">Terug naar het begin</button></div></div>`);
  if (volgende) $('#blSvNog').onclick = () => blSvUitleg(volgende);
  $('#blSvThuis').onclick = thuis;
}

if (typeof thuis === 'function') {
  const thuisOrigineelSv = thuis;
  thuis = function () {
    thuisOrigineelSv.apply(this, arguments);
    const m = document.getElementById('app');
    if (!m || !blSvOpen() || m.querySelector('[data-sv]')) return;
    const plek = [...m.querySelectorAll('h2.bl-tussen')].find(h => /plezier/.test(h.textContent));
    if (plek) plek.insertAdjacentHTML('beforebegin', blSvKaart()); else return;
    m.querySelectorAll('[data-sv]').forEach(b => b.onclick = () => blSvUitleg(BL_SAMENVAT.find(t => t.id === b.dataset.sv)));
  };
}
if (typeof klaar === 'function') {
  const klaarOrigineelSv = klaar;
  klaar = function () {
    if (SES && SES.sv) { const s = SES; SES = null; return blSvKlaar(s) }
    return klaarOrigineelSv.apply(this, arguments);
  };
}
