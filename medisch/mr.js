/* Medisch Rekenen op Niveau: dashboard, instaptoets en oefenen (testversie).
 * Bewaart alleen lokaal op dit apparaat: gekozen route, laatste antwoorden per domein en telling van denkfouten. Geen naam, geen account. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var OPSLAG = 'mr-oefen-2';
  var VENSTER = 10;          /* score = deel goed van de laatste 10 antwoorden per domein */
  var INSTAP_PER_DOMEIN = 2;
  var staat = laad();

  function laad() { try { return JSON.parse(localStorage.getItem(OPSLAG)) || {}; } catch (e) { return {}; } }
  function bewaar() { try { localStorage.setItem(OPSLAG, JSON.stringify(staat)); } catch (e) { /* privémodus */ } }
  function el(tag, cls, tekst) { var e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; }
  function knop(tekst, cls, fn) { var b = el('button', cls, tekst); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function leeg() { app.textContent = ''; window.scrollTo(0, 0); }
  function r() { return staat.routes[staat.route]; }
  function routeNaam() { return MR.ROUTES.filter(function (x) { return x.id === staat.route; })[0].naam; }
  function domeinen() { return MR.DOMEINEN.filter(function (d) { return MR.sjablonenVoor(staat.route, d.id).length; }); }
  function domNaam(id) { return MR.DOMEINEN.filter(function (d) { return d.id === id; })[0].naam; }

  function zetRoute(id) {
    staat.route = id; staat.routes = staat.routes || {};
    staat.routes[id] = staat.routes[id] || { dom: {}, fouten: {}, instap: null };
    bewaar();
  }

  /* Score en niveau per domein: rood 0-50% = basis, oranje 50-80% = toetsniveau, groen 80-100% = toetsklaar. */
  function score(dom) { var a = r().dom[dom] || []; if (!a.length) return null; return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
  function niveau(dom) { var s = score(dom); return s == null || s < 0.5 ? 1 : s < 0.8 ? 2 : 3; }
  function kleur(s) { return s == null ? '#D5DAE5' : s < 0.5 ? '#C5221F' : s < 0.8 ? '#E8710A' : '#1E8E3E'; }
  function telAntwoord(dom, goed) { var a = r().dom[dom] = r().dom[dom] || []; a.push(goed ? 1 : 0); while (a.length > VENSTER) a.shift(); }

  var SVG = 'http://www.w3.org/2000/svg';
  function ring(s) {
    var svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120'); svg.setAttribute('width', '110'); svg.setAttribute('height', '110'); svg.setAttribute('aria-hidden', 'true');
    var omtrek = 2 * Math.PI * 50;
    [['#EEF0F5', 1], [kleur(s), s || 0]].forEach(function (laag) {
      if (laag[1] <= 0) return;
      var c = document.createElementNS(SVG, 'circle');
      c.setAttribute('cx', '60'); c.setAttribute('cy', '60'); c.setAttribute('r', '50'); c.setAttribute('fill', 'none');
      c.setAttribute('stroke', laag[0]); c.setAttribute('stroke-width', '12'); c.setAttribute('stroke-linecap', 'round');
      c.setAttribute('stroke-dasharray', (omtrek * laag[1]).toFixed(1) + ' ' + omtrek.toFixed(1));
      c.setAttribute('transform', 'rotate(-90 60 60)');
      svg.appendChild(c);
    });
    var t = document.createElementNS(SVG, 'text');
    t.setAttribute('x', '60'); t.setAttribute('y', '67'); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '22'); t.setAttribute('font-weight', '700'); t.setAttribute('fill', '#1B2433');
    t.textContent = s == null ? '–' : Math.round(s * 100) + '%';
    svg.appendChild(t);
    return svg;
  }

  /* Schermen */
  function kiesRoute() {
    leeg();
    app.appendChild(el('div', 'p-sk', 'Welkom'));
    app.appendChild(el('h1', null, 'Welke opleiding doe je?'));
    app.appendChild(el('p', 'p-int', 'Je krijgt de sommen die bij jouw opleiding passen. Je kunt later altijd wisselen.'));
    var rij = el('div', 'm-domeinen');
    MR.ROUTES.forEach(function (x) {
      var b = knop('', 'm-domein', function () { zetRoute(x.id); dashboard(); });
      b.appendChild(el('strong', null, x.naam));
      b.appendChild(el('small', null, MR.sjablonenVoor(x.id).length + ' soorten sommen'));
      rij.appendChild(b);
    });
    app.appendChild(rij);
  }

  function dashboard() {
    leeg();
    app.appendChild(el('div', 'p-sk', routeNaam()));
    app.appendChild(el('h1', null, 'Mijn dashboard'));
    var balk = el('div', 'm-balk');
    if (!r().instap) {
      app.appendChild(el('p', 'p-int', 'Doe eerst de instaptoets: ' + domeinen().length * INSTAP_PER_DOMEIN + ' sommen, ongeveer 15 minuten. Daarna zie je per domein waar je staat en welke denkfouten je maakt.'));
      balk.appendChild(knop('▶ Start de instaptoets', 'on-knop on-knop-actie', instap));
    } else {
      var laagste = domeinen().slice().sort(function (a, b) { return (score(a.id) || 0) - (score(b.id) || 0); })[0];
      app.appendChild(el('p', 'p-int', 'Tik op een cirkel om dat domein te oefenen. Een cirkel loopt vol als je oefent: rood is basis, oranje is toetsniveau, groen is toetsklaar.'));
      balk.appendChild(knop('▶ Ga verder: ' + laagste.naam, 'on-knop on-knop-actie', function () { oefen(laagste.id); }));
    }
    app.appendChild(balk);
    var ringen = el('div', 'm-ringen');
    domeinen().forEach(function (d) {
      var b = knop('', 'm-ringvak', function () { if (r().instap) oefen(d.id); else instap(); });
      b.appendChild(ring(score(d.id)));
      b.appendChild(el('strong', null, d.naam));
      b.appendChild(el('small', null, score(d.id) == null ? 'Nog niet geoefend' : ['', 'Niveau 1: basis', 'Niveau 2: toetsniveau', 'Niveau 3: toetsklaar'][niveau(d.id)]));
      ringen.appendChild(b);
    });
    app.appendChild(ringen);
    var f = r().fouten, labels = Object.keys(f).filter(function (k) { return f[k] > 0 && k !== 'REK'; }).sort(function (a, b) { return f[b] - f[a]; });
    if (labels.length) {
      var box = el('div', 'm-kaart');
      box.appendChild(el('h2', null, 'Jouw denkfouten'));
      box.appendChild(el('p', 'm-meta', 'Deze fouten zag de app in je antwoorden. Bij elke fout oefen je vanzelf eerst de basis.'));
      var ul = el('ul', 'p-lijst');
      labels.slice(0, 4).forEach(function (k) { var li = el('li'); li.appendChild(el('strong', null, MR.FOUTEN[k].naam + ' (' + f[k] + '×). ')); li.appendChild(document.createTextNode(MR.FOUTEN[k].uitleg)); ul.appendChild(li); });
      box.appendChild(ul);
      app.appendChild(box);
    }
    var onder = el('div', 'm-balk');
    onder.appendChild(knop('Andere opleiding', 'on-knop vp-knop-navy', kiesRoute));
    if (r().instap) onder.appendChild(knop('Instaptoets opnieuw', 'on-knop vp-knop-navy', instap));
    if (r().instap) balk.appendChild(knop('Proeftoets (40 sommen)', 'on-knop vp-knop-navy', proeftoets));
    if (r().proef) app.insertBefore(el('p', 'm-meta', 'Laatste proeftoets: ' + r().proef.goed + ' van de ' + r().proef.van + ' goed (' + r().proef.datum.split('-').reverse().join('-') + ').'), ringen);
    app.appendChild(onder);
  }

  /* Instaptoets: per domein twee sommen (één basis, één hoger), zonder tussentijdse uitleg. */
  function instap() {
    var lijst = [];
    domeinen().forEach(function (d) {
      var ids = MR.sjablonenVoor(staat.route, d.id);
      var laag = ids.filter(function (id) { return MR.SJ[id].trede === 1; }), hoog = ids.filter(function (id) { return MR.SJ[id].trede > 1; });
      var keuze = [laag.length ? laag : ids, hoog.length ? hoog : ids];
      for (var i = 0; i < INSTAP_PER_DOMEIN; i++) { var pool = keuze[i % 2]; lijst.push(MR.maak(pool[Math.floor(Math.random() * pool.length)], staat.route)); }
    });
    var antwoorden = [];
    function vraag(n) {
      if (n >= lijst.length) return uitslag(lijst, antwoorden);
      leeg();
      var o = lijst[n];
      var kaart = el('div', 'm-kaart');
      kaart.appendChild(el('div', 'm-meta', 'Instaptoets · som ' + (n + 1) + ' van ' + lijst.length + ' · ' + domNaam(o.domein)));
      kaart.appendChild(el('p', 'm-vraag', o.tekst));
      var opties = el('div', 'm-opties');
      o.opties.forEach(function (x) { opties.appendChild(knop(x.tekst, 'm-optie', function () { antwoorden.push(x); vraag(n + 1); })); });
      kaart.appendChild(opties);
      app.appendChild(kaart);
    }
    vraag(0);
  }

  function uitslag(lijst, antwoorden) {
    var rr = r(); rr.dom = {}; rr.fouten = {};
    lijst.forEach(function (o, i) {
      var x = antwoorden[i]; telAntwoord(o.domein, x.goed);
      if (!x.goed) rr.fouten[x.fout] = (rr.fouten[x.fout] || 0) + 1;
    });
    var goed = antwoorden.filter(function (x) { return x.goed; }).length;
    rr.instap = { datum: new Date().toISOString().slice(0, 10), goed: goed, van: lijst.length };
    bewaar();
    leeg();
    app.appendChild(el('div', 'p-sk', 'Uitslag instaptoets'));
    app.appendChild(el('h1', null, goed + ' van de ' + lijst.length + ' sommen goed'));
    var labels = Object.keys(rr.fouten).filter(function (k) { return k !== 'REK'; });
    app.appendChild(el('p', 'p-int', labels.length ? 'De app zag ' + (labels.length === 1 ? 'deze denkfout' : 'deze denkfouten') + ': ' + labels.map(function (k) { return MR.FOUTEN[k].naam.toLowerCase(); }).join(', ') + '. Daar begin je mee.' : 'Geen vaste denkfouten gezien. Mooi! Je oefent verder op toetsniveau.'));
    var tabel = el('div', 'm-kaart');
    lijst.forEach(function (o, i) {
      var x = antwoorden[i];
      var regel = el('p', 'm-regel ' + (x.goed ? 'goed' : 'fout'));
      regel.appendChild(el('strong', null, (x.goed ? '✓ ' : '✗ ') + domNaam(o.domein) + ': '));
      regel.appendChild(document.createTextNode(o.tekst + ' Jouw antwoord: ' + x.tekst + '.' + (x.goed ? '' : ' Goed is: ' + o.opties.filter(function (y) { return y.goed; })[0].tekst + '. ' + MR.FOUTEN[x.fout].naam + '.')));
      tabel.appendChild(regel);
    });
    app.appendChild(tabel);
    var balk = el('div', 'm-balk');
    balk.appendChild(knop('Naar mijn dashboard', 'on-knop on-knop-actie', dashboard));
    app.appendChild(balk);
  }

  /* Proeftoets in de vorm van de landelijke toets: 40 meerkeuzesommen verdeeld over de domeinen, klok van 120 minuten,
   * geen uitleg tussendoor. Toetsklaar bij 90% of meer (eigen norm, zoals de deeltoetsen op veel opleidingen een 9 vragen). */
  function proeftoets() {
    var doms = domeinen().filter(function (d) { return d.id !== 'basis'; });
    var lijst = [];
    for (var i = 0; i < 40; i++) {
      var d = doms[i % doms.length];
      var ids = MR.sjablonenVoor(staat.route, d.id);
      var hoog = ids.filter(function (id) { return MR.SJ[id].trede > 1; });
      var pool = hoog.length && i % 3 ? hoog : ids, o = null;
      /* Nooit twee keer dezelfde som en hoogstens drie keer hetzelfde sjabloon in één proeftoets. */
      for (var poging = 0; poging < 25; poging++) {
        var kandidaat = MR.maak(pool[Math.floor(Math.random() * pool.length)], staat.route);
        var zelfde = lijst.filter(function (x) { return x.id === kandidaat.id; }).length;
        o = kandidaat;
        if (zelfde < 3 && !lijst.some(function (x) { return x.tekst === kandidaat.tekst; })) break;
      }
      lijst.push(o);
    }
    for (var j = lijst.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var tmp = lijst[j]; lijst[j] = lijst[k]; lijst[k] = tmp; }
    var antwoorden = [], eind = Date.now() + 120 * 60000, klok = null;
    function tik() {
      var rest = Math.max(0, eind - Date.now()), m = Math.floor(rest / 60000), s = Math.floor(rest / 1000) % 60;
      var k2 = document.getElementById('m-klok'); if (k2) k2.textContent = 'Nog ' + m + ':' + (s < 10 ? '0' : '') + s;
      if (!rest) { clearInterval(klok); while (antwoorden.length < lijst.length) antwoorden.push({ goed: false, fout: 'REK', tekst: 'geen antwoord' }); klaar(); }
    }
    function klaar() { clearInterval(klok); proefUitslag(lijst, antwoorden); }
    function vraag(n) {
      if (n >= lijst.length) return klaar();
      leeg();
      var o = lijst[n];
      var kaart = el('div', 'm-kaart');
      var kop = el('div', 'm-meta', 'Proeftoets · som ' + (n + 1) + ' van ' + lijst.length + ' · ');
      var kl = el('span', null, ''); kl.id = 'm-klok'; kop.appendChild(kl);
      kaart.appendChild(kop);
      kaart.appendChild(el('p', 'm-vraag', o.tekst));
      var opties = el('div', 'm-opties');
      o.opties.forEach(function (x) { opties.appendChild(knop(x.tekst, 'm-optie', function () { antwoorden.push(x); vraag(n + 1); })); });
      kaart.appendChild(opties);
      app.appendChild(kaart);
      tik();
    }
    klok = setInterval(tik, 1000);
    vraag(0);
  }

  function proefUitslag(lijst, antwoorden) {
    var goed = antwoorden.filter(function (x) { return x.goed; }).length;
    r().proef = { datum: new Date().toISOString().slice(0, 10), goed: goed, van: lijst.length };
    var tel = {};
    lijst.forEach(function (o, i) { var x = antwoorden[i]; telAntwoord(o.domein, x.goed); if (!x.goed && x.fout !== 'REK') tel[x.fout] = (tel[x.fout] || 0) + 1; r().fouten[x.fout] = (r().fouten[x.fout] || 0) + (x.goed ? 0 : 1); });
    bewaar();
    leeg();
    var pct = Math.round(goed / lijst.length * 100);
    app.appendChild(el('div', 'p-sk', 'Uitslag proeftoets'));
    app.appendChild(el('h1', null, goed + ' van de ' + lijst.length + ' goed (' + pct + '%)'));
    app.appendChild(el('p', 'p-int', pct >= 90 ? 'Toetsklaar: je haalt 90% of meer. Houd het bij met af en toe een proeftoets.' : 'Nog niet toetsklaar: daarvoor heb je 90% of meer nodig. Oefen eerst de domeinen met de laagste cirkel.'));
    var labels = Object.keys(tel).sort(function (a, b) { return tel[b] - tel[a]; });
    if (labels.length) app.appendChild(el('p', 'p-int', 'Meest gemaakte denkfouten: ' + labels.slice(0, 3).map(function (k) { return MR.FOUTEN[k].naam.toLowerCase() + ' (' + tel[k] + '×)'; }).join(', ') + '.'));
    var tabel = el('div', 'm-kaart');
    lijst.forEach(function (o, i) {
      var x = antwoorden[i];
      if (x.goed) return;
      var regel = el('p', 'm-regel fout');
      regel.appendChild(el('strong', null, '✗ ' + domNaam(o.domein) + ': '));
      regel.appendChild(document.createTextNode(o.tekst + ' Jouw antwoord: ' + x.tekst + '. Goed is: ' + o.opties.filter(function (y) { return y.goed; })[0].tekst + '.'));
      tabel.appendChild(regel);
    });
    if (tabel.childNodes.length) app.appendChild(tabel);
    var balk = el('div', 'm-balk');
    balk.appendChild(knop('Naar mijn dashboard', 'on-knop on-knop-actie', dashboard));
    app.appendChild(balk);
  }

  /* Oefenen: adaptief per domein. Sjablonen tot en met het eigen niveau, liefst op het niveau zelf.
   * Twee keer dezelfde denkfout? Dan eerst de basisopgave die erbij hoort. */
  function kiesSjabloon(dom) {
    var ids = MR.sjablonenVoor(staat.route, dom), niv = niveau(dom);
    var op = ids.filter(function (id) { return MR.SJ[id].trede === niv; });
    var tot = ids.filter(function (id) { return MR.SJ[id].trede <= niv; });
    var pool = op.length && Math.random() < 0.7 ? op : tot.length ? tot : ids;
    var id = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && id === staat.vorige) id = pool[(pool.indexOf(id) + 1) % pool.length];
    return id;
  }

  function oefen(dom) {
    var id, basis = false;
    if (staat.basisNodig && MR.SJ[staat.basisNodig]) { id = staat.basisNodig; staat.basisNodig = null; basis = true; }
    else id = kiesSjabloon(dom);
    staat.vorige = id; bewaar();
    var o = MR.maak(id, staat.route);
    leeg();
    var kaart = el('div', 'm-kaart');
    kaart.appendChild(el('div', 'm-meta', (basis ? 'Eerst de basis · ' : domNaam(dom) + ' · ') + o.titel));
    kaart.appendChild(el('p', 'm-vraag', o.tekst));
    var opties = el('div', 'm-opties');
    o.opties.forEach(function (x) { x.knop = knop(x.tekst, 'm-optie', function () { nakijken(o, x, kaart, dom, basis); }); opties.appendChild(x.knop); });
    kaart.appendChild(opties);
    app.appendChild(kaart);
    var balk = el('div', 'm-balk');
    balk.appendChild(knop('Naar mijn dashboard', 'on-knop vp-knop-navy', dashboard));
    app.appendChild(balk);
  }

  function nakijken(o, gekozen, kaart, dom, basis) {
    o.opties.forEach(function (x) { x.knop.disabled = true; if (x.goed) x.knop.classList.add('goed'); });
    if (!basis) telAntwoord(dom, gekozen.goed);
    var uitleg = el('div', 'm-uitleg');
    if (gekozen.goed) uitleg.appendChild(el('h3', null, 'Goed!'));
    else {
      gekozen.knop.classList.add('fout');
      var f = MR.FOUTEN[gekozen.fout];
      uitleg.appendChild(el('h3', null, 'Niet goed. Het antwoord is ' + o.opties.filter(function (x) { return x.goed; })[0].tekst + '.'));
      var d = el('div', 'm-denkfout');
      d.appendChild(el('strong', null, 'Denkfout: ' + f.naam + '. '));
      d.appendChild(document.createTextNode(f.uitleg));
      uitleg.appendChild(d);
      var tel = r().fouten; tel[gekozen.fout] = (tel[gekozen.fout] || 0) + 1;
      staat.reeks = staat.reeks || {}; staat.reeks[gekozen.fout] = (staat.reeks[gekozen.fout] || 0) + 1;
      if (staat.reeks[gekozen.fout] >= 2 && gekozen.fout !== 'REK' && f.basis) {
        staat.basisNodig = f.basis; staat.reeks[gekozen.fout] = 0;
        uitleg.appendChild(el('div', 'm-basis', 'Je maakte deze denkfout vaker. Daarom krijg je nu eerst een basisopgave: ' + MR.SJ[f.basis].titel + '.'));
      }
    }
    bewaar();
    uitleg.appendChild(el('strong', null, 'Uitwerking'));
    var ol = el('ol');
    o.stappen.forEach(function (s) { ol.appendChild(el('li', null, s)); });
    uitleg.appendChild(ol);
    kaart.appendChild(uitleg);
    var balk = el('div', 'm-balk');
    var verder = knop('Volgende som', 'on-knop on-knop-actie', function () { oefen(dom); });
    balk.appendChild(verder);
    kaart.appendChild(balk);
    verder.focus();
  }

  var m = /route-(\d)/.exec(location.hash);
  if (m && MR.ROUTES.some(function (x) { return x.id === +m[1]; })) { zetRoute(+m[1]); dashboard(); }
  else if (staat.route) { zetRoute(staat.route); dashboard(); }
  else kiesRoute();
})();
