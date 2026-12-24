/* Pabo op Niveau in de app uit de App Store en Google Play (user-agent "PaboOpNiveauApp", of ?winkel=1 in deze sessie).
   De winkels staan geen prijzen, kooplinks of links naar buiten toe. Daarom in de app:
   - de voorpagina, de aanvraagpagina en de opleidingenpagina's gaan naar het dashboard;
   - op de toegangspagina blijft alleen "Heb je al een code?" over;
   - prijzen, kooplinks, sociale media en links buiten op-niveau.nl/pabo verdwijnen.
   In een gewone browser verandert er niets. herhaal.js leest PABO_WINKEL voor de teksten op de slotkaders. */
(function () {
  var winkel = false;
  try {
    if (/[?&]winkel=1/.test(location.search)) sessionStorage.setItem('pabo-winkel', '1');
    winkel = /PaboOpNiveauApp/.test(navigator.userAgent || '') || sessionStorage.getItem('pabo-winkel') === '1';
  } catch (e) { winkel = /PaboOpNiveauApp/.test(navigator.userAgent || ''); }
  window.PABO_WINKEL = winkel;
  if (!winkel) return;
  var start = '/pabo/voortgang/';
  var pad = location.pathname;
  if (/\/pabo\/(index\.html)?$/.test(pad) || /\/pabo\/aanvragen\.html$/.test(pad) || /\/pabo\/opleidingen\//.test(pad)) { location.replace(start); return; }
  document.documentElement.classList.add('winkel');
  var WEG = /aanvragen\.html|opleidingen|voorwaarden\.html#pabo|kopen|#prijs/;
  function bijwerken(wortel) {
    var links = (wortel || document).querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], h = a.getAttribute('href') || '';
      if (a.dataset.winkel) continue;
      a.dataset.winkel = '1';
      var abs;
      try { abs = new URL(h, location.href); } catch (e) { continue; }
      var buiten = abs.origin !== location.origin || !/^\/(pabo\/|privacy\.html|voorwaarden\.html|huisstijl\/)/.test(abs.pathname);
      if (buiten || WEG.test(h)) { a.hidden = true; a.setAttribute('aria-hidden', 'true'); continue; }
      if (/\/pabo\/(index\.html)?$/.test(abs.pathname)) { a.setAttribute('href', start); continue; }
      if (/\/pabo\/toegang\.html$/.test(abs.pathname)) {
        a.setAttribute('href', abs.pathname + '#code');
        if (a.classList.contains('on-tab')) { a.hidden = true; continue; }
        var t = a.textContent.trim();
        if (/^(Prijs|Volledige toegang|Prijzen)$/.test(t)) a.textContent = 'Licentiecode';
        else if (/[Kk]oop|[Bb]ekijk volledige toegang|[Oo]efen verder|met volledige toegang/.test(t)) a.textContent = 'Vul je licentiecode in';
      }
    }
    var weg = (wortel || document).querySelectorAll('.p-bedrag, .vp-prijsregel, [data-sociaal-kop], .on-sociaal, #kopen, .vp-a .vp-knoppen');
    for (var j = 0; j < weg.length; j++) weg[j].hidden = true;
  }
  function klaar() {
    bijwerken(document);
    if (/\/pabo\/toegang\.html$/.test(pad)) {
      var h1 = document.querySelector('.vp-a h1');
      if (h1) h1.textContent = 'Vul je licentiecode in';
      var lead = document.querySelector('.vp-a .lead');
      if (lead) lead.textContent = 'Heb je een licentiecode? Vul hem hieronder in. Dan gaan alle toetsen open op dit apparaat.';
    }
    var voet = document.querySelectorAll('.on-onder span');
    for (var v = 0; v < voet.length; v++) if (/onderdeel van/.test(voet[v].textContent)) voet[v].textContent = 'Pabo op Niveau · © 2026';
    if (window.MutationObserver) new MutationObserver(function (m) { for (var i = 0; i < m.length; i++) for (var k = 0; k < m[i].addedNodes.length; k++) { var n = m[i].addedNodes[k]; if (n.nodeType === 1) bijwerken(n.parentNode || n); } }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', klaar); else klaar();
})();
