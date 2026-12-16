/* Kennismaking voor scholen (15-12-2026): "Plan een kennismaking" opent een formulier. De aanvraag gaat via onze server
   alleen als mail naar info@op-niveau.nl; er wordt niets van bewaard. Zonder JavaScript blijft de link naar contact.html. */
(function () {
  var dlg = document.getElementById('kennisDialoog'); if (!dlg || typeof dlg.showModal !== 'function') return;
  var form = document.getElementById('kennisForm'), klaar = document.getElementById('kennisKlaar'), melding = document.getElementById('kennisMelding');
  var URL_ = 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/ouder';
  function open(e) {
    if (e) e.preventDefault();
    form.hidden = false; klaar.hidden = true; melding.textContent = ''; melding.className = 'kennis-melding';
    dlg.showModal(); var eerste = form.querySelector('input[name="school"]'); if (eerste) eerste.focus();
  }
  function dicht() { dlg.close(); }
  document.querySelectorAll('[data-kennis]').forEach(function (a) { a.addEventListener('click', open); });
  dlg.querySelectorAll('[data-kennis-sluit]').forEach(function (b) { b.addEventListener('click', dicht); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dicht(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { actie: 'kennismaking' }; new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    // Pabo op Niveau gebruikt hetzelfde formulier: het onderwerp en het aantal eerstejaars gaan mee in het bericht.
    if (d.aantal) { d.bericht = 'Ongeveer aantal eerstejaars: ' + d.aantal + (d.bericht ? '\n\n' + d.bericht : ''); delete d.aantal; }
    if (form.dataset.onderwerp) d.bericht = form.dataset.onderwerp + (d.bericht ? '\n\n' + d.bericht : '');
    if (!d.school || !d.naam || !d.email) { melding.textContent = form.dataset.onderwerp ? 'Vul de naam van de opleiding, uw naam en uw e-mailadres in.' : 'Vul de naam van de school, uw naam en uw e-mailadres in.'; melding.className = 'kennis-melding fout'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.email)) { melding.textContent = 'Vul een geldig e-mailadres in.'; melding.className = 'kennis-melding fout'; return; }
    var knop = form.querySelector('button[type="submit"]'); knop.disabled = true; melding.className = 'kennis-melding'; melding.textContent = 'Bezig met versturen…';
    fetch(URL_, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) {
        knop.disabled = false;
        if (j && j.ok) { form.reset(); form.hidden = true; klaar.hidden = false; return; }
        melding.className = 'kennis-melding fout';
        melding.textContent = (j && j.fout) ? j.fout : 'Versturen lukte niet. Mail ons gerust op info@op-niveau.nl.';
      })
      .catch(function () { knop.disabled = false; melding.className = 'kennis-melding fout'; melding.textContent = 'Versturen lukte niet. Mail ons gerust op info@op-niveau.nl.'; });
  });
  if (location.hash === '#kennismaking') open();
})();
