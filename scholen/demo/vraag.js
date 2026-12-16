// Kennismaken: het formulier maakt een kant-en-klare mail aan info@op-niveau.nl in het eigen mailprogramma van de bezoeker.
// Geen mailprogramma (Chromebook, webmail)? Dan kopieert "Kopieer de tekst" dezelfde mail naar het klembord.
// Er gaat niets naar een server en deze pagina bewaart niets.
(function () {
  var f = document.getElementById('dmVraag'), uitleg = document.getElementById('dmVraagUitleg'), kopie = document.getElementById('dmVraagKopie');
  if (!f) return;
  var ADRES = 'info@op-niveau.nl';
  function mail() {
    var wensen = [].slice.call(f.querySelectorAll('input[name=wens]:checked')).map(function (i) { return '- ' + i.value; });
    var school = f.school.value.trim(), rol = f.rol.value, bericht = f.bericht.value.trim();
    var regels = ['Beste Op Niveau,', '', wensen.length ? wensen.join('\n') : 'Ik heb een vraag over Op Niveau.'];
    if (bericht) regels.push('', bericht);
    regels.push('');
    if (school) regels.push('School: ' + school);
    if (rol) regels.push('Mijn rol: ' + rol);
    regels.push('', 'Met vriendelijke groet,', '');
    return { onderwerp: 'Op Niveau voor scholen' + (school ? ': ' + school : ''), tekst: regels.join('\n') };
  }
  function zeg(voor, na) {
    uitleg.textContent = voor;
    var a = document.createElement('a'); a.href = 'mailto:' + ADRES; a.textContent = ADRES; uitleg.appendChild(a);
    uitleg.appendChild(document.createTextNode(na));
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = mail();
    location.href = 'mailto:' + ADRES + '?subject=' + encodeURIComponent(m.onderwerp) + '&body=' + encodeURIComponent(m.tekst);
    zeg('Uw mailprogramma opent nu. Controleer de mail en klik daar op Versturen. Opent er niets? Klik dan op Kopieer de tekst en plak hem in een mail aan ', '.');
  });
  if (kopie) kopie.addEventListener('click', function () {
    var m = mail(), tekst = 'Onderwerp: ' + m.onderwerp + '\n\n' + m.tekst;
    var gelukt = function () { zeg('De tekst staat klaar om te plakken. Maak een nieuwe mail aan ', ', plak de tekst en klik op Versturen.'); };
    var anders = function () {   // oudere browsers: via een onzichtbaar tekstvak kopiëren
      var t = document.createElement('textarea'); t.value = tekst; t.setAttribute('readonly', ''); t.className = 'dm-verborgen';
      document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(t);
      if (ok) gelukt(); else zeg('Kopiëren lukt niet in deze browser. Mail ons gerust zelf: ', '.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tekst).then(gelukt, anders); else anders();
  });
})();
