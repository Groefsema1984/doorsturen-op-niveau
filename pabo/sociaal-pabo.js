/* Pabo op Niveau: de socialknoppen (van js/sociaal.js) wijzen hier naar de eigen pabokanalen.
   Laden NA js/sociaal.js. Een kanaal zonder adres (leeg) krijgt geen knop.
   - Facebook: pagina "Pabo op Niveau" (de @-naam volgt nog).
   - TikTok: account bestaat nog niet. */
(function () {
  if (typeof document === 'undefined') return;
  var PABO = {
    Instagram: 'https://www.instagram.com/paboopniveau/',
    Facebook: 'https://www.facebook.com/profile.php?id=61597294417914',
    TikTok: '',
    LinkedIn: 'https://www.linkedin.com/showcase/paboopniveau/',
    YouTube: 'https://www.youtube.com/@paboopniveau'
  };
  function zet() {
    var a = document.querySelectorAll('.on-sociaal a[title]'), i, n, url;
    for (i = 0; i < a.length; i++) {
      n = a[i].getAttribute('title');
      if (!(n in PABO)) continue;
      url = PABO[n];
      if (!url) { a[i].parentNode.removeChild(a[i]); continue; }
      a[i].href = url;
      a[i].setAttribute('aria-label', 'Pabo op Niveau op ' + n + ' (opent in een nieuw tabblad)');
    }
    var nav = document.querySelectorAll('.on-sociaal[aria-label]');
    for (i = 0; i < nav.length; i++) nav[i].setAttribute('aria-label', 'Pabo op Niveau op sociale media');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', zet); else zet();
})();
