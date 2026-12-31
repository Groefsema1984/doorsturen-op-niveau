/* Deelknop voor ouders op de uitlegpagina van de oefentoets (thread 27, 30-12). Alleen op de website, niet in de app.
   Er gaat geen uitslag mee en er wordt niets bewaard; ?van=delen telt in de gewone herkomstteller. */
(function () {
  'use strict';
  var b = document.getElementById('otDeel'), blok = document.getElementById('otDeelBlok'), m = document.getElementById('otDeelMelding');
  if (!b || !blok) return;
  if (document.documentElement.classList.contains('ot-app') || /OpNiveauApp/.test(navigator.userAgent) || /[?&]app=1/.test(location.search)) return;
  var URL_ = 'https://op-niveau.nl/oefentoets-groep-8/?van=delen';
  var TEKST = 'Mijn kind maakte de gratis oefentoets groep 8 in de app Op Niveau: rekenen, taal en lezen, zonder account. Misschien ook iets voor jullie?';
  blok.hidden = false;
  function zeg(t) { if (m) { m.textContent = t; m.hidden = false; } }
  b.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({ title: 'Gratis oefentoets groep 8', text: TEKST, url: URL_ }).catch(function (e) { if (!e || e.name !== 'AbortError') kopieer(); });
      return;
    }
    kopieer();
  });
  function kopieer() {
    var t = TEKST + ' ' + URL_;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { zeg('Gekopieerd. Plak het in een appje of mail.'); }, function () { zeg(t); });
    else zeg(t);
  }
})();
