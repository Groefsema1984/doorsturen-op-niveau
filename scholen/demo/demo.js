// Demopagina voor scholen: de democode gaat mee in de link naar het vak (?koppel=...). Niets wordt bewaard.
(function () {
  var veld = document.getElementById('dmCode'), uitleg = document.getElementById('dmUitleg');
  var vakken = [].slice.call(document.querySelectorAll('.dm-vak'));
  function schoon(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function bij() {
    var c = schoon(veld.value), goed = c.length === 8, mooi = goed ? c.slice(0, 4) + '-' + c.slice(4) : '';
    vakken.forEach(function (a) {
      a.href = goed ? a.getAttribute('data-vak') + '?koppel=' + mooi : a.getAttribute('data-vak');
      a.classList.toggle('dicht', !goed);
    });
    uitleg.textContent = goed ? 'Kies een vak. Het opent in een nieuw tabblad met uw democode.' : 'Typ de code en kies hieronder een vak.';
  }
  vakken.forEach(function (a) {
    a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function (e) { if (schoon(veld.value).length !== 8) { e.preventDefault(); veld.focus(); uitleg.textContent = 'Typ eerst de democode uit onze mail (8 tekens).'; } });
  });
  veld.addEventListener('input', bij); bij();
})();
