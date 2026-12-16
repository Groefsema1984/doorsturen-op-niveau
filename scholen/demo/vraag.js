// Kennismaken: het formulier maakt een kant-en-klare mail aan info@op-niveau.nl in het eigen mailprogramma van de bezoeker.
// Er gaat niets naar een server en deze pagina bewaart niets.
(function () {
  var f = document.getElementById('dmVraag'), uitleg = document.getElementById('dmVraagUitleg');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var wensen = [].slice.call(f.querySelectorAll('input[name=wens]:checked')).map(function (i) { return '- ' + i.value; });
    var school = f.school.value.trim(), rol = f.rol.value, bericht = f.bericht.value.trim();
    var regels = ['Beste Op Niveau,', '', wensen.length ? wensen.join('\n') : 'Ik heb een vraag over Op Niveau.'];
    if (bericht) regels.push('', bericht);
    regels.push('');
    if (school) regels.push('School: ' + school);
    if (rol) regels.push('Mijn rol: ' + rol);
    regels.push('', 'Met vriendelijke groet,', '');
    var onderwerp = 'Op Niveau voor scholen' + (school ? ': ' + school : '');
    location.href = 'mailto:info@op-niveau.nl?subject=' + encodeURIComponent(onderwerp) + '&body=' + encodeURIComponent(regels.join('\n'));
    uitleg.innerHTML = '';
    uitleg.appendChild(document.createTextNode('Uw mailprogramma opent nu. Controleer de mail en klik daar op Versturen. Opent er niets? Mail dan naar '));
    var a = document.createElement('a'); a.href = 'mailto:info@op-niveau.nl'; a.textContent = 'info@op-niveau.nl'; uitleg.appendChild(a);
    uitleg.appendChild(document.createTextNode('.'));
  });
})();
