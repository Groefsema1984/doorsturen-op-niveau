// Demopagina voor scholen: uitlegfilmpjes uit dezelfde bibliotheek als de app (uitleg/films/films.json).
// Nieuwe filmpjes verschijnen zo vanzelf. Niets wordt bewaard.
(function () {
  var doos = document.getElementById('dmFilms');
  if (!doos || !window.fetch) return;
  var bron = doos.getAttribute('data-bron');
  var VAKKEN = [
    ['rekenen', 'Rekenen'], ['taal', 'Taal'], ['lezen', 'Begrijpend lezen'], ['engels', 'Engels'],
    ['topo', 'Topografie'], ['geschiedenis', 'Geschiedenis'], ['natuur', 'Natuur en techniek'],
    ['verkeer', 'Verkeer'], ['burgerschap', 'Burgerschap']
  ];
  function el(naam, attr, kind) {
    var e = document.createElement(naam);
    Object.keys(attr || {}).forEach(function (k) { e.setAttribute(k, attr[k]); });
    (kind || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function film(f) {
    var b = bron + f.vak + '/' + f.id, spoor = { kind: 'subtitles', srclang: 'nl', label: 'Nederlands', src: b + '.vtt' };
    if (f.groep >= 5) spoor['default'] = '';   // jonge kinderen lezen nog niet mee; vanaf groep 5 staan de ondertitels aan
    var v = el('video', { controls: '', playsinline: '', preload: 'none', poster: b + '-poster.jpg' },
      [el('source', { src: b + '.mp4', type: 'video/mp4' }), el('track', spoor), 'Uw browser kan dit filmpje niet afspelen.']);
    return el('figure', { 'class': 'dm-film' }, [v, el('figcaption', {}, [f.titel])]);
  }
  fetch(bron + 'films.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (lijst) {
    doos.textContent = '';
    VAKKEN.forEach(function (vk) {
      var films = lijst.filter(function (f) { return f.vak === vk[0]; });
      if (!films.length) return;
      var groepen = {};
      films.forEach(function (f) { (groepen[f.groep] = groepen[f.groep] || []).push(f); });
      var blok = el('div', { 'class': 'dm-vakfilms' }, [el('h4', {}, [vk[1] + ' · ' + films.length + ' filmpjes'])]);
      Object.keys(groepen).map(Number).sort(function (a, b) { return a - b; }).forEach(function (g) {
        var n = groepen[g].length;
        blok.appendChild(el('details', { 'class': 'dm-groep' }, [
          el('summary', {}, ['Groep ' + g + ' ', el('small', {}, [n + (n === 1 ? ' filmpje' : ' filmpjes')])]),
          el('div', { 'class': 'dm-films' }, groepen[g].map(film))
        ]));
      });
      doos.appendChild(blok);
    });
  }).catch(function () {
    doos.textContent = '';
    doos.appendChild(el('p', { 'class': 'klein' }, ['De filmpjes konden niet worden geladen. Probeer het later opnieuw.']));
  });
})();
