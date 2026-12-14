// Begrijpend Lezen · Open examenvragen oefenen
// © 2026 Op Niveau. Alle rechten voorbehouden.
//
// Op het echte examen staan ook open vragen. Na de uitslag van een oefenexamen kan de leerling bij elke examentekst één open
// vraag oefenen. De gedeelde zelfcheck (zelfcheck.js) kijkt gratis na op kernwoorden, lengte en een checklist en geeft een kort advies.
// Telt NOOIT mee: er gaat geen score naar B en de tekst van de leerling wordt niet bewaard en niet verstuurd (geen AI, geen server).
// Dit bestand wikkelt examenUitslag van bl.js in, zodat bl.js zelf niet verandert.

const blOpenRij = nr => (typeof BL_EXAMEN_OPEN === 'undefined' || typeof BL_EXAMEN === 'undefined') ? []
  : BL_EXAMEN.filter(t => t.examen === nr && BL_EXAMEN_OPEN[t.id]).sort((a, b) => a.nr - b.nr)
    .flatMap(t => BL_EXAMEN_OPEN[t.id].map((o, j) => ({ tekst: t, o, id: 'open-' + t.id + '-' + j })));

function blOpenToon(rij, i){
  const { tekst, o, id } = rij[i], laatste = i >= rij.length - 1, b = typeof begripVan === 'function' && begripVan(o.begrip);
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>Open vraag · ${i + 1} van ${rij.length}</span></div>
    <div class="bl-lees">
      <section class="bl-tekst" aria-label="Leestekst">
        <div class="bl-tekstbalk">${kanVoorlezen() ? `<button class="bl-link" id="blVoorTekst">🔊 Lees de tekst voor</button>` : ''}<button class="bl-link bl-inklap" id="blInklap" aria-expanded="true">Tekst verbergen</button></div>
        <div id="blTekst">${tekstHtml(tekst, {})}</div>
      </section>
      <section class="bl-vraagvak k-kaart" aria-live="polite">
        <span class="k-cat">${b ? esc(b.ic + ' ' + b.naam) : 'Open vraag'} · telt niet mee</span>
        <h3 id="blV" class="bl-vraag">${esc(o.v)}</h3>
        ${kanVoorlezen() ? `<button class="bl-link" id="blVoorVraag">🔊 Lees de vraag voor</button>` : ''}
        ${zcHtml(id, { kern: o.kern, min: o.min, max: o.max, checklist: o.checklist, voorbeeld: o.voorbeeld })}
        <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blOpenVerder">${laatste ? 'Klaar · naar het overzicht' : 'Volgende open vraag →'}</button></div>
      </section>
    </div>${voet()}`, true);
  $('#blStop').onclick = () => { stopVoorlezen(); thuis() };
  if ($('#blVoorTekst')) $('#blVoorTekst').onclick = () => leesVoor(voorleesTekst(tekst, {}));
  if ($('#blVoorVraag')) $('#blVoorVraag').onclick = () => leesVoor([o.v]);
  const ink = $('#blInklap');
  if (ink) ink.onclick = () => { const t = $('#blTekst'), dicht = !t.hidden; t.hidden = dicht; ink.setAttribute('aria-expanded', String(!dicht)); ink.textContent = dicht ? 'Tekst tonen' : 'Tekst verbergen' };
  $('#blOpenVerder').onclick = () => { stopVoorlezen(); laatste ? thuis() : blOpenToon(rij, i + 1) };
}

if (typeof examenUitslag === 'function') {
  const examenUitslagOrigineel = examenUitslag;
  examenUitslag = function (s) {
    examenUitslagOrigineel.apply(this, arguments);
    const rij = blOpenRij(s && s.examen), k = document.querySelector('.bl-klaar .k-knoppen');
    if (!rij.length || !k || typeof zcHtml !== 'function') return;
    k.insertAdjacentHTML('beforebegin', `<h2 class="bl-tussen">Oefen ook de open vragen</h2>
      <p class="zacht klein">Op het echte examen krijg je ook open vragen. Hier schrijf je zelf je antwoord en geeft de app tips. Dit telt niet mee en je antwoord wordt niet bewaard.</p>`);
    k.insertAdjacentHTML('afterbegin', `<button class="on-knop on-knop-vak" id="blOpen">Oefen ${rij.length} open vragen</button>`);
    $('#blOpen').onclick = () => blOpenToon(rij, 0);
  };
}
