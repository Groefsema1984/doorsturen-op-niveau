/* App-stand van de oefentoets groep 8: ?app=1 of de Op Niveau-app uit de winkel (user-agent "OpNiveauApp").
   Dan geen menu, geen voettekst, geen prijzen en niets over aanmelden; wel terug naar alle vakken.
   Staat in de kop, zodat het menu niet eerst even te zien is. */
(function () {
  var app = false;
  try {
    if (/[?&]app=1(&|$)/.test(location.search)) sessionStorage.setItem('opn-ot8-app', '1');
    app = /OpNiveauApp/.test(navigator.userAgent || '') || sessionStorage.getItem('opn-ot8-app') === '1';
  } catch (e) { app = /[?&]app=1(&|$)/.test(location.search) || /OpNiveauApp/.test(navigator.userAgent || ''); }
  if (app) document.documentElement.classList.add('ot-app');
})();
