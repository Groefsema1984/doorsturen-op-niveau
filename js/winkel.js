/* Op Niveau-app uit de App Store en Google Play (user-agent "OpNiveauApp", of ?winkel=1 in deze sessie).
   De winkels staan geen prijzen, kooplinks of aanmelden buiten de winkel om toe. Daarom in de app:
   - de voorpagina, prijzen en het ouderportaal gaan terug naar het startscherm van de app;
   - op de andere pagina's (privacy, voorwaarden, contact, over) verdwijnen de links naar prijzen, inloggen en aanmelden.
   In een gewone browser verandert er niets. Zelfde regel als winkelApp() in app/schil.js. */
(function () {
  var winkel = false;
  try {
    if (/[?&]winkel=1/.test(location.search)) sessionStorage.setItem('opn-winkel', '1');
    winkel = /OpNiveauApp/.test(navigator.userAgent || '') || sessionStorage.getItem('opn-winkel') === '1';
  } catch (e) { winkel = /OpNiveauApp/.test(navigator.userAgent || ''); }
  if (!winkel) return;
  var pad = location.pathname.replace(/\/+$/, '/');
  var start = '/app/?winkel=1';
  // de oefentoets groep 8 gaat juist alleen open in de app, dus die pagina niet terugsturen
  if (/\/(index\.html)?$/.test(pad) && !/\/(app|oefentoets-groep-8)\/$/.test(pad) || /\/(prijzen|account)\.html$/.test(pad) || /\/pabo\/toegang\.html$/.test(pad)) { location.replace(start); return; }   /* pabo/toegang: kopen met iDEAL mag niet in de app (tweede controle 2-1, expert-apple 3) */
  document.documentElement.classList.add('winkel');
  function verberg() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute('href') || '';
      if (/prijzen|account\.html|aanmelden|kopen/.test(h)) links[i].style.display = 'none';
      else if (h === './' || h === '/' || h === 'index.html' || /^\.\/#/.test(h) || /^#?(apps|hoe|scholen)$/.test(h)) links[i].setAttribute('href', start);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', verberg); else verberg();
})();

/* Nieuwjaarsactie (Sander 30-12): t/m 31 januari 2027 "30 dagen gratis" in plaats van "7 dagen gratis".
   Na 1 februari 2027 00:00 (NL) doet dit vanzelf niets meer. Alleen tekst in de pagina; de aanmelding zelf regelt de server. */
(function () {
  var TOT = Date.UTC(2027, 0, 31, 23, 0, 0); // 1 februari 00:00 NL
  /* Na de actie (1 februari t/m 2 maart 2027): één vaste regel voor gezinnen die in januari begonnen (kwaliteitscontrole 2-1, expert-website 4) */
  var NA = Date.UTC(2027, 2, 2, 23, 0, 0); // 3 maart 00:00 NL
  if (Date.now() >= TOT) {
    if (Date.now() < NA) {
      var naZet = function () { var l = document.querySelectorAll('[data-na-actie]'); for (var i = 0; i < l.length; i++) l[i].textContent = l[i].getAttribute('data-na-actie'); };
      if (document.body) naZet(); else document.addEventListener('DOMContentLoaded', naZet);
    }
    return;
  }
  var REGELS = [
    [/\b7 dagen gratis\b/g, '30 dagen gratis'],
    [/\bDe eerste 7 dagen zijn gratis\b/g, 'De eerste 30 dagen zijn gratis'],
    [/\bEerste 7 dagen\b/g, 'Eerste 30 dagen'],
    [/\bbinnen die 7 dagen\b/g, 'binnen die 30 dagen']
  ];
  function pas(t) { for (var i = 0; i < REGELS.length; i++) t = t.replace(REGELS[i][0], REGELS[i][1]); return t; }
  function loop(n) {
    if (n.nodeType === 3) { if (/7 dagen/.test(n.nodeValue)) { var w = pas(n.nodeValue); if (w !== n.nodeValue) n.nodeValue = w; } return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.nodeName)) return;
    for (var c = n.firstChild; c; c = c.nextSibling) loop(c);
  }
  function zinnen() { /* hele zinnen die tijdens de actie anders zijn (data-actie) */
    var l = document.querySelectorAll('[data-actie]');
    for (var i = 0; i < l.length; i++) l[i].textContent = l[i].getAttribute('data-actie');
  }
  function start() {
    zinnen();
    loop(document.body);
    if (window.MutationObserver) new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') loop(m.target); else for (var j = 0; j < m.addedNodes.length; j++) loop(m.addedNodes[j]); }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
