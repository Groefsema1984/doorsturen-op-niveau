// Begrijpend Lezen op Niveau © 2026 Op Niveau. Alle rechten voorbehouden.
// Laadt de inhoud voor het voortgezet onderwijs (bl-teksten-vo.js) alleen als het kind die nodig heeft.
// 1. Bij het openen (dit bestand staat vóór bl.js): is de bewaarde groep een klas (groep 9+), het niveau 7+, de groep uit de app
//    een klas, of is het de demo, dan komt bl-teksten-vo.js meteen mee, nog vóór bl.js start.
// 2. Daarna: kiest het kind een klas in de groepkeuze, of komt er via het account een VO-niveau binnen, dan laden we het
//    bestand eerst en gaan dan pas verder. Er gaat niets naar ons toe: het is alleen een extra bestand van deze site.
const BL_VO_BESTAND = 'bl-teksten-vo.js?v=24';
const blVoGeladen = () => !!globalThis.BL_VO;
// Groep 8 (niveau 6) heeft de niveautoets naar klas 1 nodig, en die staat in bl-teksten-vo.js: daarom vanaf groep 8 / niveau 6 laden (kwaliteitscontrole 1-1-2027).
const blVoVoor = b => !!b && ((+b.groep || 0) >= 8 || (+b.niv || 0) >= 6 || (+b.hoogst || 0) >= 6);
(function () {
  let nu = false;
  try { nu = blVoVoor(JSON.parse(localStorage.getItem('opn-bl') || 'null')) } catch (e) {}
  if ((+globalThis.OPN_GROEP || 0) >= 8 || /[?&]demo=1/.test(location.search)) nu = true;
  if (nu && document.readyState === 'loading') document.write('<script src="' + BL_VO_BESTAND + '"><\/script>');
})();
let blVoBezig = null;
function blLaadVo(){
  if (blVoGeladen()) return Promise.resolve();
  if (!blVoBezig) blVoBezig = new Promise((klaar, mis) => {
    const s = document.createElement('script'); s.src = BL_VO_BESTAND;
    s.onload = () => klaar(); s.onerror = () => { blVoBezig = null; mis(new Error('VO-teksten niet geladen')) };
    document.head.appendChild(s);
  });
  return blVoBezig;
}
function blVoFout(){ const m = document.getElementById('app'); if (m) m.insertAdjacentHTML('afterbegin', '<p class="k-fb fout" role="alert">De teksten konden niet worden geladen. Controleer je internet en probeer het opnieuw.</p>') }
document.addEventListener('DOMContentLoaded', () => {
  // groepkeuze: een klas gekozen terwijl de VO-teksten er nog niet zijn? Eerst laden, dan dezelfde knop nog een keer.
  document.addEventListener('click', e => {
    const k = e.target.closest && e.target.closest('#blGroepOk'), kies = document.getElementById('blGroepKies');
    if (!k || blVoGeladen() || !kies || (+kies.value || 0) < 8) return;
    e.preventDefault(); e.stopImmediatePropagation(); k.disabled = true;
    blLaadVo().then(() => { k.disabled = false; k.click() }, () => { k.disabled = false; blVoFout() });
  }, true);
  // al beginnen met laden zodra er een klas gekozen is, dan is het er meestal al als het kind op de knop tikt
  document.addEventListener('change', e => { if (e.target && e.target.id === 'blGroepKies' && (+e.target.value || 0) >= 8) blLaadVo().catch(() => {}) });
  // overzicht: VO-niveau (bijvoorbeeld net binnengekomen via het account) maar nog geen VO-teksten? Eerst laden.
  if (typeof thuis === 'function') {
    const thuisZonderVo = thuis;
    thuis = function () {
      const args = arguments, zelf = this;
      if (!blVoGeladen() && typeof B !== 'undefined' && blVoVoor(B)) return blLaadVo().then(() => thuis.apply(zelf, args), blVoFout);
      return thuisZonderVo.apply(this, arguments);
    };
  }
});
