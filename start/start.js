/* op-niveau.nl/start: korte link voor berichten en posters (thread 30, 30-12). Stuurt door naar aanmelden en neemt ?van= mee,
   zodat de herkomstteller het kanaal ziet. Na het aanmelden toont het portaal op een telefoon of tablet per kind
   "Koppel dit apparaat" met de knop van de juiste winkel. */
(function () {
  var p = new URLSearchParams(location.search), van = (p.get('van') || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 12);
  location.replace('../account.html?aanmelden=1' + (van.length >= 2 ? '&van=' + van : ''));
})();
