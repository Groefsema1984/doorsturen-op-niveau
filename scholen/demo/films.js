// Demopagina voor scholen: per vak één voorbeeldfilmpje uit dezelfde bibliotheek als de app (uitleg/films/films.json).
// De volledige reeks staat alleen in de app. Komt er een nieuw vak met filmpjes bij, dan verschijnt hier vanzelf het eerste
// filmpje van dat vak. Niets wordt bewaard.
(function () {
  var doos = document.getElementById('dmFilms');
  if (!doos || !window.fetch) return;
  var bron = doos.getAttribute('data-bron');
  // [vak-id, naam, voorkeursfilm (dezelfde als op YouTube waar die er is), korte uitleg]
  var VAKKEN = [
    ['rekenen', 'Rekenen', 'g6-breuken', 'Elk filmpje legt één onderwerp uit met een voorbeeld, en sluit af met een vraag voor het kind zelf.'],
    ['taal', 'Taal', 't4-d-of-t', 'Spelling en grammatica in kleine stappen: eerst de regel, dan een voorbeeld.'],
    ['lezen', 'Begrijpend lezen', 'b4-wie-wat-waar', 'Leesstrategieën die een kind bij elke tekst kan gebruiken.'],
    ['engels', 'Engels', '', 'Woorden en zinnen, met de juiste uitspraak.'],
    ['topo', 'Topografie', '', 'Kaartlezen en de plekken die je moet kennen.'],
    ['geschiedenis', 'Geschiedenis', 'gs5-romeinen', 'De tien tijdvakken en de canon, kort en beeldend verteld.'],
    ['natuur', 'Natuur en techniek', '', 'Proefjes en verschijnselen uit de natuur en de techniek.'],
    ['verkeer', 'Verkeer', '', 'Borden, voorrang en veilig fietsen.'],
    ['burgerschap', 'Burgerschap', '', 'Samenleven, democratie en meedoen.']
  ];
  function el(naam, attr, kind) {
    var e = document.createElement(naam);
    Object.keys(attr || {}).forEach(function (k) { e.setAttribute(k, attr[k]); });
    (kind || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function video(f) {
    var b = bron + f.vak + '/' + f.id, spoor = { kind: 'subtitles', srclang: 'nl', label: 'Nederlands', src: b + '.vtt' };
    if (f.groep >= 5) spoor['default'] = '';   // jonge kinderen lezen nog niet mee; vanaf groep 5 staan de ondertitels aan
    return el('figure', { 'class': 'dm-film' }, [el('video', { crossorigin: 'anonymous', controls: '', playsinline: '', preload: 'none', poster: b + '-poster.jpg' },
      [el('source', { src: b + '.mp4', type: 'video/mp4' }), el('track', spoor), 'Uw browser kan dit filmpje niet afspelen.'])]);
  }
  fetch(bron + 'films.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (lijst) {
    doos.textContent = '';
    VAKKEN.forEach(function (vk) {
      var films = lijst.filter(function (f) { return f.vak === vk[0]; });
      if (!films.length) return;
      var f = films.filter(function (x) { return x.id === vk[2]; })[0] || films[0];
      var groepen = films.map(function (x) { return x.groep; }), laag = Math.min.apply(null, groepen), hoog = Math.max.apply(null, groepen);
      var bereik = laag === hoog ? 'groep ' + laag : 'groep ' + laag + ' tot en met ' + hoog;
      doos.appendChild(el('div', { 'class': 'dm-vakfilm' }, [
        video(f),
        el('div', {}, [
          el('h4', {}, [vk[1]]),
          el('p', {}, [el('b', {}, [f.titel]), ' · voorbeeld uit groep ' + f.groep]),
          el('p', {}, [vk[3]]),
          el('p', { 'class': 'klein' }, ['In de app: ' + films.length + (films.length === 1 ? ' filmpje' : ' filmpjes') + ' voor ' + bereik + '.'])
        ])
      ]));
    });
  }).catch(function () {
    doos.textContent = '';
    doos.appendChild(el('p', { 'class': 'klein' }, ['De filmpjes konden niet worden geladen. Probeer het later opnieuw.']));
  });
})();
