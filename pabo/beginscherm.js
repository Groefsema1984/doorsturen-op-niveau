/* Pabo op Niveau: "Zet op je beginscherm" op Mijn dashboard.
   Vanaf het beginscherm opent de site als een eigen app. Op iPhone en iPad wist Safari de opgeslagen
   voortgang van een site na 7 dagen zonder bezoek; een app op het beginscherm heeft daar geen last van.
   - Al geopend vanaf het beginscherm: niets tonen.
   - iPhone/iPad (Safari): uitleg met het deel-icoon.
   - Chrome en Edge (Android, laptop): knop die het installatievenster opent.
   - Wie op "Niet nu" tikt, ziet het 30 dagen niet. We bewaren alleen die datum, op dit apparaat. */
(function () {
  var W = window, D = document, SLEUTEL = 'pabo-beginscherm-weg';
  var los = (W.matchMedia && W.matchMedia('(display-mode: standalone)').matches) || W.navigator.standalone === true;
  if (los) return;
  try { var weg = +W.localStorage.getItem(SLEUTEL) || 0; if (weg && Date.now() - weg < 30 * 864e5) return; } catch (e) { /* privémodus */ }
  var ua = W.navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && W.navigator.maxTouchPoints > 1);
  var iosSafari = ios && !/CriOS|FxiOS|EdgiOS/.test(ua);
  var verzoek = null;
  function kaart(inhoud) {
    var oud = D.getElementById('pBeginscherm'); if (oud) oud.remove();
    var doos = D.getElementById('app'); if (!doos || !doos.parentNode) return;
    var k = D.createElement('div');
    k.className = 'p-kaart p-beginscherm'; k.id = 'pBeginscherm';
    k.innerHTML = '<img src="../media/icoon-180.png" alt="" width="56" height="56"><div><b>Zet Pabo op Niveau op je beginscherm</b>' + inhoud + '</div>';
    doos.parentNode.insertBefore(k, doos);
    var n = k.querySelector('[data-niet-nu]');
    if (n) n.addEventListener('click', function () { try { W.localStorage.setItem(SLEUTEL, String(Date.now())); } catch (e) { /* privémodus */ } k.remove(); });
    var i = k.querySelector('[data-installeer]');
    if (i) i.addEventListener('click', function () {
      if (!verzoek) return;
      verzoek.prompt();
      verzoek.userChoice.then(function (r) { if (r && r.outcome === 'accepted') k.remove(); verzoek = null; });
    });
  }
  var nietNu = '<button type="button" class="on-knop on-knop-rand" data-niet-nu>Niet nu</button>';
  function toon() {
    if (iosSafari) kaart('<span>Dan open je de oefensite met één tik, en je voortgang blijft goed bewaard. Tik onderaan in Safari op het deel-icoon (het vierkantje met de pijl omhoog) en kies <b>Zet op beginscherm</b>.</span><div class="p-knoppen">' + nietNu + '</div>');
    else if (ios) kaart('<span>Open deze pagina in Safari. Tik daar op het deel-icoon en kies <b>Zet op beginscherm</b>. Dan blijft je voortgang goed bewaard.</span><div class="p-knoppen">' + nietNu + '</div>');
  }
  W.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); verzoek = e;
    kaart('<span>Dan open je de oefensite met één tik, als een eigen app.</span><div class="p-knoppen"><button type="button" class="on-knop on-knop-actie" data-installeer>Zet op beginscherm</button>' + nietNu + '</div>');
  });
  W.addEventListener('appinstalled', function () { var k = D.getElementById('pBeginscherm'); if (k) k.remove(); });
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', toon); else toon();
})();
