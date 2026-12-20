/* Medisch Rekenen op Niveau: oefenscherm (testversie). Bewaart alleen lokaal: gekozen route en telling van denkfouten. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var OPSLAG = 'mr-oefen';
  var staat = laad();

  function laad() { try { return JSON.parse(localStorage.getItem(OPSLAG)) || {}; } catch (e) { return {}; } }
  function bewaar() { try { localStorage.setItem(OPSLAG, JSON.stringify(staat)); } catch (e) { /* privémodus */ } }
  function el(tag, cls, tekst) { var e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; }
  function knop(tekst, cls, fn) { var b = el('button', cls, tekst); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function leeg() { app.textContent = ''; window.scrollTo(0, 0); }

  function kiesRoute() {
    leeg();
    app.appendChild(el('div', 'p-sk', 'Stap 1'));
    app.appendChild(el('h1', null, 'Welke opleiding doe je?'));
    var rij = el('div', 'm-domeinen');
    MR.ROUTES.forEach(function (r) {
      var b = knop('', 'm-domein', function () { staat.route = r.id; staat.fouten = staat.fouten || {}; bewaar(); kiesDomein(); });
      b.appendChild(el('strong', null, r.naam));
      b.appendChild(el('small', null, MR.sjablonenVoor(r.id).length + ' soorten sommen'));
      rij.appendChild(b);
    });
    app.appendChild(rij);
  }

  function kiesDomein() {
    leeg();
    var route = MR.ROUTES.filter(function (r) { return r.id === staat.route; })[0];
    app.appendChild(el('div', 'p-sk', route.naam));
    app.appendChild(el('h1', null, 'Wat wil je oefenen?'));
    var rij = el('div', 'm-domeinen');
    MR.DOMEINEN.forEach(function (d) {
      var ids = MR.sjablonenVoor(staat.route, d.id);
      if (!ids.length) return;
      var b = knop('', 'm-domein', function () { staat.domein = d.id; bewaar(); volgende(); });
      b.appendChild(el('strong', null, d.naam));
      b.appendChild(el('small', null, ids.map(function (id) { return MR.SJ[id].titel; }).join(', ')));
      rij.appendChild(b);
    });
    app.appendChild(rij);
    app.appendChild(knop('Andere opleiding', 'on-knop vp-knop-navy', kiesRoute));
  }

  /* Foutdiagnose: maak je dezelfde denkfout twee keer, dan komt eerst de basisopgave die erbij hoort. */
  function volgende() {
    var id;
    if (staat.basisNodig && MR.SJ[staat.basisNodig]) { id = staat.basisNodig; staat.basisNodig = null; bewaar(); }
    else {
      var ids = MR.sjablonenVoor(staat.route, staat.domein);
      id = ids[Math.floor(Math.random() * ids.length)];
      if (ids.length > 1 && id === staat.vorige) id = ids[(ids.indexOf(id) + 1) % ids.length];
    }
    staat.vorige = id; bewaar();
    toon(MR.maak(id, staat.route), id);
  }

  function toon(o, id) {
    leeg();
    var kaart = el('div', 'm-kaart');
    var isBasis = MR.SJ[id].domein === 'basis' && staat.domein !== 'basis';
    kaart.appendChild(el('div', 'm-meta', (isBasis ? 'Eerst de basis · ' : '') + o.titel));
    kaart.appendChild(el('p', 'm-vraag', o.tekst));
    var opties = el('div', 'm-opties');
    o.opties.forEach(function (x) {
      var b = knop(x.tekst, 'm-optie', function () { nakijken(o, x, opties, kaart); });
      x.knop = b; opties.appendChild(b);
    });
    kaart.appendChild(opties);
    app.appendChild(kaart);
    app.appendChild(knop('Ander domein', 'on-knop vp-knop-navy', kiesDomein));
  }

  function nakijken(o, gekozen, opties, kaart) {
    o.opties.forEach(function (x) { x.knop.disabled = true; if (x.goed) x.knop.classList.add('goed'); });
    var uitleg = el('div', 'm-uitleg');
    if (gekozen.goed) {
      uitleg.appendChild(el('h3', null, 'Goed!'));
    } else {
      gekozen.knop.classList.add('fout');
      var f = MR.FOUTEN[gekozen.fout];
      uitleg.appendChild(el('h3', null, 'Niet goed. Het antwoord is ' + o.opties.filter(function (x) { return x.goed; })[0].tekst + '.'));
      var d = el('div', 'm-denkfout');
      d.appendChild(el('strong', null, 'Denkfout: ' + f.naam + '. '));
      d.appendChild(document.createTextNode(f.uitleg));
      uitleg.appendChild(d);
      staat.fouten = staat.fouten || {};
      staat.fouten[gekozen.fout] = (staat.fouten[gekozen.fout] || 0) + 1;
      if (staat.fouten[gekozen.fout] >= 2 && f.basis && gekozen.fout !== 'REK') {
        staat.basisNodig = f.basis; staat.fouten[gekozen.fout] = 0;
        uitleg.appendChild(el('div', 'm-basis', 'Je maakte deze denkfout vaker. Daarom krijg je nu eerst een basisopgave: ' + MR.SJ[f.basis].titel + '.'));
      }
      bewaar();
    }
    uitleg.appendChild(el('strong', null, 'Uitwerking'));
    var ol = el('ol');
    o.stappen.forEach(function (s) { ol.appendChild(el('li', null, s)); });
    uitleg.appendChild(ol);
    kaart.appendChild(uitleg);
    var balk = el('div', 'm-balk');
    var verder = knop('Volgende som', 'on-knop on-knop-actie', volgende);
    balk.appendChild(verder);
    kaart.appendChild(balk);
    verder.focus();
  }

  var m = /route-(\d)/.exec(location.hash);
  if (m) { staat.route = +m[1]; bewaar(); kiesDomein(); }
  else if (staat.route) kiesDomein();
  else kiesRoute();
})();
