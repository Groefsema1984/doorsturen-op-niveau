/* App-stand van de oefentoets groep 8. De toets zelf gaat ALLEEN open in de app (Sander 28-12):
   de winkel-app (user-agent "OpNiveauApp"), de web-app op het beginscherm (display-mode standalone),
   of een link uit de app met ?app=1 (onthouden in deze sessie). Anders toont de pagina uitleg en de downloadknoppen.
   In de app: geen menu, geen voettekst, geen prijzen en niets over aanmelden; wel terug naar alle vakken.
   Staat in de kop, zodat het menu niet eerst even te zien is. */
(function () {
  var app = false;
  try {
    if (/[?&]app=1(&|$)/.test(location.search)) sessionStorage.setItem('opn-ot8-app', '1');
    app = /OpNiveauApp/.test(navigator.userAgent || '') || sessionStorage.getItem('opn-ot8-app') === '1' ||
      navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  } catch (e) { app = /[?&]app=1(&|$)/.test(location.search) || /OpNiveauApp/.test(navigator.userAgent || ''); }
  if (app) document.documentElement.classList.add('ot-app');
})();
