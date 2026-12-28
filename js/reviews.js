/* Toont echte reviews uit js/reviews-data.js. Zonder (geldige) reviews blijft het blok verborgen.
   De volledige controle staat in tools/reviewsregels.mjs (CI); hier alleen de basis. */
(function () {
  'use strict';
  var blok = document.getElementById('reviews');
  if (!blok || typeof OP_NIVEAU_REVIEWS === 'undefined') return;
  var BRONNEN = ['Google Play', 'App Store', 'e-mail'];
  var MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  var geldig = OP_NIVEAU_REVIEWS.filter(function (r) {
    return r && r.toestemming === true && r.nagekeken === true && !('naam' in r) && typeof r.tekst === 'string' &&
      r.tekst.trim().length >= 10 && r.tekst.length <= 400 && BRONNEN.indexOf(r.bron) >= 0 &&
      /^\d{4}-(0[1-9]|1[0-2])$/.test(r.maand || '') && (r.sterren == null || (r.sterren >= 1 && r.sterren <= 5));
  });
  if (!geldig.length) return;
  var lijst = blok.querySelector('[data-reviews]');
  geldig.forEach(function (r) {
    var fig = document.createElement('figure'); fig.className = 'vp-review';
    if (r.sterren) { var st = document.createElement('div'); st.className = 'vp-sterren'; st.textContent = '★★★★★'.slice(0, r.sterren) + '☆☆☆☆☆'.slice(0, 5 - r.sterren); st.setAttribute('aria-label', r.sterren + ' van de 5 sterren'); fig.appendChild(st) }
    var q = document.createElement('blockquote'); q.textContent = '\u201C' + r.tekst.trim() + '\u201D'; fig.appendChild(q);
    var m = r.maand.split('-'), cap = document.createElement('figcaption');
    cap.textContent = 'Een ouder, ' + r.bron + ', ' + MAANDEN[+m[1] - 1] + ' ' + m[0];
    fig.appendChild(cap); lijst.appendChild(fig);
  });
  blok.hidden = false;
})();
