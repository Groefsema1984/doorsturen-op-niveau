/* Medisch Rekenen op Niveau: dashboard, instaptoets en oefenen (testversie).
 * Bewaart alleen lokaal op dit apparaat: gekozen route, laatste antwoorden per domein en telling van denkfouten. Geen naam, geen account. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var OPSLAG = 'mr-oefen-3';
  var GOED_RECENT = [];      /* vraagteksten van de laatste 20 goede antwoorden (alleen in het geheugen) */
  var VENSTER = 12;          /* score = deel goed van de laatste 12 antwoorden per domein */
  var INSTAP_PER_DOMEIN = 6;  /* volledige instaptoets: 2 sommen per trede per domein */
  var INSTAP_DOMEIN = 9;      /* instaptoets van één domein: 3 per trede */
  var MIN_KLAAR = 10;         /* toetsklaar pas na minstens 10 antwoorden in het venster ... */
  var MIN_HOOG = 4;           /* ... waarvan minstens 4 goed op de hoogste trede van het domein */
  var staat = laad();
  /* Oude of kapotte opslag (onbekende opleiding of denkfout) mag de app nooit laten vastlopen. */
  (function schoon() {
    if (staat.route && !MR.ROUTES.some(function (x) { return x.id === staat.route; })) staat.route = null;
    var rs = staat.routes || {};
    Object.keys(rs).forEach(function (k) {
      var x = rs[k] || {}; x.dom = x.dom || {}; x.fouten = x.fouten || {};
      Object.keys(x.fouten).forEach(function (l) { if (!MR.FOUTEN[l]) delete x.fouten[l]; });
      Object.keys(x.dom).forEach(function (d) { if (!Array.isArray(x.dom[d])) delete x.dom[d]; });
      rs[k] = x;
    });
  })();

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
  function rij(dom) { var a = r().dom[dom] = (r().dom[dom] || []).map(function (x) { return typeof x === 'number' ? { g: x, t: 1 } : x; }); return a; }
  function score(dom) { var a = rij(dom); if (!a.length) return null; return a.reduce(function (s, x) { return s + x.g; }, 0) / a.length; }
  function hoogsteTrede(dom) { return Math.max.apply(null, MR.sjablonenVoor(staat.route, dom).map(function (id) { return MR.SJ[id].trede; })); }
  /* Niveau: rood (<50%) = 1, oranje = 2, groen = 3. Groen alleen met genoeg bewijs: minstens MIN_KLAAR antwoorden
   * en MIN_HOOG goed op de hoogste trede. Een instaptoets alleen geeft dus nooit meteen toetsklaar. */
  function niveau(dom) {
    var s = score(dom); if (s == null || s < 0.5) return 1;
    if (s < 0.8) return 2;
    var a = rij(dom), ht = hoogsteTrede(dom);
    var hoogGoed = a.filter(function (x) { return x.g && x.t >= ht; }).length;
    return a.length >= MIN_KLAAR && hoogGoed >= MIN_HOOG ? 3 : 2;
  }
  function bijna(dom) { return score(dom) != null && score(dom) >= 0.8 && niveau(dom) === 2; }
  function kleur(s, niv) { return s == null ? '#D5DAE5' : niv === 1 ? '#C5221F' : niv === 2 ? '#E8710A' : '#1E8E3E'; }
  function telAntwoord(dom, goed, trede) { var a = rij(dom); a.push({ g: goed ? 1 : 0, t: trede || 1 }); while (a.length > VENSTER) a.shift(); plan(dom, goed); }

  /* Gespreide herhaling (grote ronde 22-12), zoals bij Pabo op Niveau en alleen op dit apparaat.
   * Fout = morgen opnieuw. Goed en de cirkel op 80% of meer = steeds later terug: na 1, 3, 7 en daarna 14 dagen.
   * Verspreid oefenen en jezelf overhoren werkt beter dan veel tegelijk (Cepeda e.a. 2006; Dunlosky e.a. 2013). */
  function vandaag(n) { return MR.dagNa(new Date(), n || 0); }
  function plan(dom, goed) {
    var h = r().herhaal = r().herhaal || {};
    h[dom] = MR.planHerhaal(h[dom] || {}, goed, (score(dom) || 0) >= 0.8 && rij(dom).length >= 5, new Date());
  }
  function teHerhalen() { var h = r().herhaal || {}, v = vandaag(); return domeinen().filter(function (d) { return h[d.id] && h[d.id].op && h[d.id].op <= v && h[d.id].dag !== v; }); }
  /* Tien minuten herhalen: de app wisselt tussen de domeinen die vandaag aan de beurt zijn. */
  function startHerhalen(lijst) { staat.sessie = { eind: Date.now() + 10 * 60000, lijst: lijst.map(function (d) { return d.id; }), i: 0 }; volgendeInSessie(); }
  function volgendeInSessie() {
    var s = staat.sessie;
    if (!s) return dashboard();
    if (Date.now() > s.eind) { staat.sessie = null; bewaar(); return sessieKlaar(); }
    var dom = s.lijst[s.i % s.lijst.length]; s.i++; bewaar(); oefen(dom);
  }
  function sessieKlaar() {
    leeg();
    var k = el('div', 'm-kaart');
    k.appendChild(el('h1', null, 'Klaar voor vandaag'));
    k.appendChild(el('p', 'p-int', 'Je hebt tien minuten herhaald. Morgen of over een paar dagen komen deze domeinen vanzelf terug. Een beetje elke dag onthoud je beter dan veel in één keer.'));
    var b = el('div', 'm-balk'); b.appendChild(knop('Naar mijn dashboard', 'on-knop on-knop-actie', dashboard)); k.appendChild(b);
    app.appendChild(k);
  }

  var SVG = 'http://www.w3.org/2000/svg';
  function ring(s, niv) {
    var svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120'); svg.setAttribute('width', '110'); svg.setAttribute('height', '110'); svg.setAttribute('aria-hidden', 'true');
    var omtrek = 2 * Math.PI * 50;
    [['#EEF0F5', 1], [kleur(s, niv), s || 0]].forEach(function (laag) {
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


  /* Ronde 3: een oefenetiket als plaatje bij de som, zodat je leert lezen wat er op een verpakking staat.
   * Verzonnen opmaak zonder merknaam; alles als SVG-attributen (de CSP staat geen inline style toe). */
  function etiket(b) {
    var svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 340 132'); svg.setAttribute('class', 'm-etiket'); svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Etiket: ' + b.naam + ', ' + b.vorm + ', ' + b.sterkte + (b.extra ? ', ' + b.extra : ''));
    function v(tag, at, tekst) { var e = document.createElementNS(SVG, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (tekst != null) e.textContent = tekst; svg.appendChild(e); return e; }
    var kl = b.let ? '#C5221F' : '#0C1D48';
    /* verpakking links */
    if (b.soort === 'fles') { v('rect', { x: 26, y: 8, width: 24, height: 14, rx: 3, fill: '#5A6478' }); v('path', { d: 'M18 28 Q18 22 26 22 L50 22 Q58 22 58 28 L58 120 Q58 126 52 126 L24 126 Q18 126 18 120 Z', fill: '#E9C99A', stroke: '#8A6D3B', 'stroke-width': 2 }); }
    else if (b.soort === 'doos') { v('rect', { x: 8, y: 30, width: 62, height: 80, rx: 4, fill: '#EEF0F5', stroke: '#5A6478', 'stroke-width': 2 }); v('rect', { x: 8, y: 30, width: 62, height: 14, fill: kl }); v('circle', { cx: 39, cy: 80, r: 14, fill: '#fff', stroke: '#5A6478', 'stroke-width': 2 }); if (b.extra) v('line', { x1: 25, y1: 80, x2: 53, y2: 80, stroke: '#5A6478', 'stroke-width': 2 }); }
    else if (b.soort === 'ampul') { v('path', { d: 'M32 10 L46 10 L46 30 Q54 36 54 46 L54 118 Q54 124 48 124 L30 124 Q24 124 24 118 L24 46 Q24 36 32 30 Z', fill: '#DDEBF7', stroke: '#5A7FA6', 'stroke-width': 2 }); v('line', { x1: 28, y1: 34, x2: 50, y2: 34, stroke: kl, 'stroke-width': 3 }); }
    else if (b.soort === 'spuit') { v('rect', { x: 34, y: 4, width: 10, height: 18, fill: '#5A6478' }); v('rect', { x: 26, y: 22, width: 26, height: 84, rx: 3, fill: '#F4F7FB', stroke: '#5A7FA6', 'stroke-width': 2 }); v('rect', { x: 28, y: 60, width: 22, height: 44, fill: '#DDEBF7' }); v('line', { x1: 39, y1: 106, x2: 39, y2: 126, stroke: '#5A6478', 'stroke-width': 2 }); }
    else { v('rect', { x: 22, y: 10, width: 34, height: 12, rx: 2, fill: kl }); v('rect', { x: 16, y: 22, width: 46, height: 102, rx: 6, fill: '#DDEBF7', stroke: '#5A7FA6', 'stroke-width': 2 }); }
    /* etiket rechts */
    v('rect', { x: 82, y: 6, width: 250, height: 120, rx: 8, fill: '#fff', stroke: kl, 'stroke-width': 2 });
    v('rect', { x: 82, y: 6, width: 250, height: 26, rx: 8, fill: kl });
    v('rect', { x: 82, y: 22, width: 250, height: 10, fill: kl });
    v('text', { x: 94, y: 25, fill: '#fff', 'font-size': 15, 'font-weight': 700 }, b.naam.toUpperCase());
    v('text', { x: 94, y: 52, fill: '#1B2433', 'font-size': 13 }, b.vorm);
    v('text', { x: 94, y: 82, fill: '#1B2433', 'font-size': 24, 'font-weight': 700 }, b.sterkte);
    if (b.extra) v('text', { x: 94, y: 104, fill: b.let ? '#C5221F' : '#1B2433', 'font-size': 13, 'font-weight': b.let ? 700 : 400 }, b.extra);
    v('text', { x: 94, y: 120, fill: '#6B7385', 'font-size': 9 }, 'Oefenetiket, geen echt product');
    return svg;
  }

  /* Rekenmachine (ronde 3): dezelfde kern als Pabo op Niveau (rekenmachine.js, OPN_RM; wijzigingen kopiëren en
   * thread 11 inlichten). Alleen de toetsen van een gewone rekenmachine, zoals bij de toets medisch rekenen. */
  var RM_TOETSEN = ['7', '8', '9', ':', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '(', '+', ')', '⌫', 'C', '='];
  function rekenmachine() {
    var vak = el('div', 'm-rmvak');
    var open = el('button', 'on-knop vp-knop-navy m-rmknop', 'Rekenmachine'); open.type = 'button'; open.setAttribute('aria-expanded', 'false');
    vak.appendChild(open);
    open.addEventListener('click', function () {
      var bestaand = vak.querySelector('.m-rm');
      if (bestaand) { bestaand.hidden = !bestaand.hidden; open.setAttribute('aria-expanded', String(!bestaand.hidden)); return; }
      if (!window.OPN_RM) return;
      var rm = window.OPN_RM.nieuw();
      var doos = el('div', 'm-rm'); doos.setAttribute('role', 'group'); doos.setAttribute('aria-label', 'Rekenmachine');
      var uit = el('output', null, '0'); uit.setAttribute('aria-live', 'polite'); doos.appendChild(uit);
      var raster = el('div');
      RM_TOETSEN.forEach(function (k) {
        var b = el('button', /[0-9,]/.test(k) ? '' : 'op', k); b.type = 'button';
        if (k === '⌫') b.setAttribute('aria-label', 'Wis het laatste teken'); if (k === 'C') b.setAttribute('aria-label', 'Wis alles');
        b.addEventListener('click', function () { uit.textContent = rm.druk(k).scherm() || '0'; uit.scrollLeft = uit.scrollWidth; });
        raster.appendChild(b);
      });
      doos.appendChild(raster); vak.appendChild(doos); open.setAttribute('aria-expanded', 'true');
    });
    return vak;
  }

  /* Uitleg bij een som: bij een fout de denkfout met uitleg, en altijd de uitwerking in stappen. */
  function uitlegBlok(o, x) {
    var blok = el('div', 'm-uitleg');
    if (!x.goed) {
      var f = MR.FOUTEN[x.fout] || MR.FOUTEN.REK;
      var d = el('div', 'm-denkfout');
      d.appendChild(el('strong', null, (x.fout === 'GEEN' ? 'Geen antwoord gegeven.' : 'Wat ging er mis? ')));
      if (x.fout !== 'GEEN') {
        d.appendChild(document.createTextNode(x.uitleg || f.uitleg));
        var tip = el('p', 'm-tip');
        tip.appendChild(el('strong', null, 'Denkfout: ' + f.naam + '. '));
        tip.appendChild(document.createTextNode(f.uitleg));
        d.appendChild(tip);
      }
      blok.appendChild(d);
    }
    blok.appendChild(el('strong', null, 'Uitwerking'));
    var ol = el('ol');
    o.stappen.forEach(function (s) { ol.appendChild(el('li', null, s)); });
    blok.appendChild(ol);
    /* Meldknop (laag 7): opent alleen een e-mail met de som zelf; de app slaat niets op en stuurt niets mee over de student. */
    var meld = el('a', 'm-meld', 'Klopt er iets niet aan deze som? Meld het');
    meld.href = 'mailto:info@op-niveau.nl?subject=' + encodeURIComponent('Melding Medisch Rekenen (' + o.id + ')') + '&body=' + encodeURIComponent('Opleiding: ' + routeNaam() + '\nSom: ' + o.tekst + '\nGoed antwoord volgens de app: ' + o.opties.filter(function (y) { return y.goed; })[0].tekst + '\n\nWat klopt er niet?\n');
    blok.appendChild(meld);
    return blok;
  }

  function regelMetUitleg(o, x) {
    var det = el('details', 'm-regel ' + (x.goed ? 'goed' : 'fout'));
    if (!x.goed) det.open = true;
    var sum = el('summary');
    sum.appendChild(el('strong', null, (x.goed ? '✓ ' : '✗ ') + domNaam(o.domein) + ': '));
    sum.appendChild(document.createTextNode(o.tekst + ' Jouw antwoord: ' + x.tekst + '.' + (x.goed ? '' : ' Goed is: ' + o.opties.filter(function (y) { return y.goed; })[0].tekst + '.')));
    det.appendChild(sum);
    det.appendChild(uitlegBlok(o, x));
    return det;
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

  /* Na de basissom terug naar het domein waar deze denkfout het vaakst voorkwam (keuring 16). */
  function domeinVanFout(k) { var fd = (r().foutDom || {})[k] || {}; var ds = Object.keys(fd).filter(function (d) { return MR.sjablonenVoor(staat.route, d).length; }).sort(function (a, b) { return fd[b] - fd[a]; }); return ds[0] || laagsteDomein(); }
  function laagsteDomein() { var g = domeinen().filter(function (d) { return score(d.id) != null; }); if (!g.length) return domeinen()[0].id; return g.sort(function (a, b) { return (score(a.id) || 0) - (score(b.id) || 0); })[0].id; }

  function dashboard() {
    leeg();
    app.appendChild(el('div', 'p-sk', routeNaam()));
    app.appendChild(el('h1', null, 'Mijn dashboard'));
    var balk = el('div', 'm-balk');
    var getoetst = domeinen().filter(function (d) { return score(d.id) != null; });
    if (!getoetst.length) {
      app.appendChild(el('p', 'p-int', 'Doe eerst de instaptoets: ' + domeinen().length * INSTAP_PER_DOMEIN + ' sommen over alle domeinen, ongeveer ' + Math.round(domeinen().length * INSTAP_PER_DOMEIN * 1.2 / 5) * 5 + ' minuten. Weinig tijd? Tik dan op één cirkel en doe alleen de instaptoets van dat domein (' + INSTAP_DOMEIN + ' sommen).'));
      balk.appendChild(knop('▶ Start de volledige instaptoets', 'on-knop on-knop-actie', function () { instap(); }));
    } else {
      var laagste = getoetst.slice().sort(function (a, b) { return (score(a.id) || 0) - (score(b.id) || 0); })[0];
      staat.sessie = null;
      app.appendChild(el('p', 'p-int', 'Tik op een cirkel om dat domein te oefenen. Een cirkel loopt vol als je oefent: rood is basis, oranje is toetsniveau, groen is toetsklaar.'));
      balk.appendChild(knop('▶ Ga verder: ' + laagste.naam, 'on-knop on-knop-actie', function () { oefen(laagste.id); }));
    }
    app.appendChild(balk);
    var ringen = el('div', 'm-ringen');
    domeinen().forEach(function (d) {
      var b = knop('', 'm-ringvak', function () { if (score(d.id) != null) oefen(d.id); else instap(d.id); });
      b.appendChild(ring(score(d.id), niveau(d.id)));
      b.appendChild(el('strong', null, d.naam));
      b.appendChild(el('small', null, score(d.id) == null ? 'Nog niet getoetst: tik voor de instaptoets van dit domein' : bijna(d.id) ? 'Niveau 2: goed bezig, oefen door op het hoogste niveau' : ['', 'Niveau 1: basis', 'Niveau 2: toetsniveau', 'Niveau 3: toetsklaar'][niveau(d.id)]));
      ringen.appendChild(b);
    });
    app.appendChild(ringen);
    var vandaagLijst = getoetst.length ? teHerhalen() : [];
    if (vandaagLijst.length) {
      var hk = el('div', 'm-kaart m-herhaal');
      hk.appendChild(el('h2', null, 'Vandaag herhalen'));
      hk.appendChild(el('p', 'm-meta', 'Aan de beurt: ' + vandaagLijst.map(function (d) { return d.naam.toLowerCase(); }).join(', ') + '. Herhalen op het juiste moment helpt je om het te onthouden tot de toets.'));
      var hb = el('div', 'm-balk'); hb.appendChild(knop('▶ 10 minuten herhalen', 'on-knop on-knop-actie', function () { startHerhalen(vandaagLijst); })); hk.appendChild(hb);
      app.insertBefore(hk, ringen);
    }
    var f = r().fouten, labels = Object.keys(f).filter(function (k) { return f[k] > 0 && k !== 'REK'; }).sort(function (a, b) { return f[b] - f[a]; });
    if (labels.length) {
      var box = el('div', 'm-kaart');
      box.appendChild(el('h2', null, 'Jouw ' + Math.min(3, labels.length) + ' meest gemaakte denkfouten'));
      box.appendChild(el('p', 'm-meta', 'Deze fouten zag de app in je antwoorden. Lees de korte uitleg en oefen dan precies die denkfout.'));
      labels.slice(0, 3).forEach(function (k) {
        var F = MR.FOUTEN[k], d = el('div', 'm-profiel');
        d.appendChild(el('h3', null, F.naam + ' (' + f[k] + '×)'));
        d.appendChild(el('p', null, F.uitleg));
        var bs = F.basis && MR.sjablonenVoor(staat.route, 'basis').indexOf(F.basis) >= 0 ? F.basis : 'B05';
        var vb = MR.maak(bs, staat.route);
        if (vb) { var les = el('p', 'm-meta'); les.textContent = 'Voorbeeld: ' + vb.tekst + ' Uitwerking: ' + vb.stappen.join(' '); d.appendChild(les); }
        var db = el('div', 'm-balk');
        db.appendChild(knop('Oefen deze denkfout', 'on-knop vp-knop-navy', function () { staat.basisNodig = bs; staat.basisVoor = k; bewaar(); oefen(domeinVanFout(k)); }));
        d.appendChild(db); box.appendChild(d);
      });
      app.appendChild(box);
    }
    var onder = el('div', 'm-balk');
    onder.appendChild(knop('Andere opleiding', 'on-knop vp-knop-navy', kiesRoute));
    if (getoetst.length) onder.appendChild(knop('Volledige instaptoets opnieuw', 'on-knop vp-knop-navy', function () { instap(); }));
    if (getoetst.length) {
      balk.appendChild(knop('Willekeurige proeftoets (40 sommen)', 'on-knop vp-knop-navy', function () { proeftoets(0); }));
      var ex = el('div', 'm-examens'); ex.appendChild(el('h2', null, 'Vaste proeftoetsen'));
      ex.appendChild(el('p', 'm-meta', 'Elke vaste proeftoets heeft altijd dezelfde 40 sommen. Zo zie je of je vooruitgaat.'));
      var rij3 = el('div', 'm-balk');
      [1, 2, 3, 4].forEach(function (n) {
        var u = (r().examens || {})[n];
        rij3.appendChild(knop('Proeftoets ' + n + (u ? ' (' + Math.round(u.goed / u.van * 100) + '%)' : ''), 'on-knop vp-knop-navy', function () { proeftoets(n); }));
      });
      ex.appendChild(rij3); app.appendChild(ex);
    }
    if (r().proef) app.insertBefore(el('p', 'm-meta', 'Laatste proeftoets: ' + r().proef.goed + ' van de ' + r().proef.van + ' goed (' + r().proef.datum.split('-').reverse().join('-') + ').'), ringen);
    app.appendChild(onder);
  }

  /* Instaptoets: volledig (2 sommen per trede per domein) of voor één domein (3 per trede). Geen uitleg tussendoor. */
  function instap(alleenDom) {
    var lijst = [];
    var doms = alleenDom ? domeinen().filter(function (d) { return d.id === alleenDom; }) : domeinen();
    var perDom = alleenDom ? INSTAP_DOMEIN : INSTAP_PER_DOMEIN;
    doms.forEach(function (d) {
      var ids = MR.sjablonenVoor(staat.route, d.id);
      var treden = [1, 2, 3].map(function (tr) { return ids.filter(function (id) { return MR.SJ[id].trede === tr; }); }).filter(function (x) { return x.length; });
      for (var i = 0; i < perDom; i++) {
        var pool = treden[Math.floor(i * treden.length / perDom)], o = null;
        for (var p2 = 0; p2 < 20; p2++) { o = MR.maak(pool[Math.floor(Math.random() * pool.length)], staat.route); if (!lijst.some(function (x) { return x.tekst === o.tekst; })) break; }
        lijst.push(o);
      }
    });
    var antwoorden = [];
    function vraag(n) {
      if (n >= lijst.length) return uitslag(lijst, antwoorden, alleenDom);
      leeg();
      var o = lijst[n];
      var kaart = el('div', 'm-kaart');
      kaart.appendChild(el('div', 'm-meta', 'Instaptoets · som ' + (n + 1) + ' van ' + lijst.length + ' · ' + domNaam(o.domein)));
      if (o.beeld) kaart.appendChild(etiket(o.beeld));
      kaart.appendChild(el('p', 'm-vraag', o.tekst));
      var opties = el('div', 'm-opties');
      var gekozen = false; /* dubbelklik telt maar één keer */
      o.opties.forEach(function (x) { opties.appendChild(knop(x.tekst, 'm-optie', function () { if (gekozen) return; gekozen = true; antwoorden.push(x); vraag(n + 1); })); });
      kaart.appendChild(opties);
      kaart.appendChild(rekenmachine());
      app.appendChild(kaart);
    }
    vraag(0);
  }

  function uitslag(lijst, antwoorden, alleenDom) {
    var rr = r();
    if (alleenDom) rr.dom[alleenDom] = []; else { rr.dom = {}; rr.fouten = {}; }
    lijst.forEach(function (o, i) {
      var x = antwoorden[i]; telAntwoord(o.domein, x.goed, o.trede);
      if (!x.goed) rr.fouten[x.fout] = (rr.fouten[x.fout] || 0) + 1;
    });
    var goed = antwoorden.filter(function (x) { return x.goed; }).length;
    if (!alleenDom) rr.instap = { datum: new Date().toISOString().slice(0, 10), goed: goed, van: lijst.length };
    bewaar();
    leeg();
    app.appendChild(el('div', 'p-sk', 'Uitslag instaptoets'));
    app.appendChild(el('h1', null, goed + ' van de ' + lijst.length + ' sommen goed' + (alleenDom ? ' (' + domNaam(alleenDom).toLowerCase() + ')' : '')));
    app.appendChild(el('p', 'p-int', 'De instaptoets bepaalt waar je begint: op niveau 1 of 2. Toetsklaar word je pas als je genoeg sommen op het hoogste niveau goed maakt tijdens het oefenen.'));
    var labels = Object.keys(rr.fouten).filter(function (k) { return k !== 'REK'; });
    app.appendChild(el('p', 'p-int', labels.length ? 'De app zag ' + (labels.length === 1 ? 'deze denkfout' : 'deze denkfouten') + ': ' + labels.map(function (k) { return MR.FOUTEN[k].naam.toLowerCase(); }).join(', ') + '. Daar begin je mee.' : 'Geen vaste denkfouten gezien. Mooi! Je oefent verder op toetsniveau.'));
    var tabel = el('div', 'm-kaart');
    lijst.forEach(function (o, i) {
      var x = antwoorden[i];
      var regel = regelMetUitleg(o, x);
      tabel.appendChild(regel);
    });
    app.appendChild(tabel);
    var balk = el('div', 'm-balk');
    balk.appendChild(knop('Naar mijn dashboard', 'on-knop on-knop-actie', dashboard));
    app.appendChild(balk);
  }

  /* Proeftoets in de vorm van de landelijke toets: 40 meerkeuzesommen verdeeld over de domeinen, klok van 120 minuten,
   * geen uitleg tussendoor. Toetsklaar bij 90% of meer (eigen norm, zoals de deeltoetsen op veel opleidingen een 9 vragen). */
  /* Vaste proeftoetsen (ronde 3): proeftoets 1 t/m 4 heeft per opleiding altijd dezelfde 40 sommen (vast zaad),
   * zodat je kunt zien of je vooruitgaat en een docent naar dezelfde toets kan verwijzen. Zonder nummer: willekeurig. */
  function zaadRng(z) { return function () { z = (z + 0x6D2B79F5) | 0; var x = Math.imul(z ^ (z >>> 15), 1 | z); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function proeftoets(nummer) {
    nummer = typeof nummer === 'number' ? nummer : 0;
    var rnd = nummer ? zaadRng(staat.route * 1000 + nummer * 37) : Math.random;
    var doms = domeinen().filter(function (d) { return d.id !== 'basis'; });
    /* Eerlijke trekking: elk domein krijgt (bijna) evenveel sommen, binnen een domein komt eerst elk
     * sjabloon aan de beurt voordat er een terugkomt (zwaardere tredes twee keer in de zak), en nooit
     * twee keer dezelfde som. */
    function schud(a) { for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)); var tmp = a[j]; a[j] = a[k]; a[k] = tmp; } return a; }
    var lijst = [], aantal = {}, volgorde = schud(doms.slice());
    doms.forEach(function (d) { aantal[d.id] = Math.floor(40 / doms.length); });
    for (var x = 0; x < 40 % doms.length; x++) aantal[volgorde[x].id]++;
    doms.forEach(function (d) {
      var ids = MR.sjablonenVoor(staat.route, d.id), zak = [];
      function vul() { ids.forEach(function (id) { zak.push(id); if (MR.SJ[id].trede > 1) zak.push(id); }); schud(zak); }
      for (var i = 0; i < aantal[d.id]; i++) {
        var o = null;
        for (var poging = 0; poging < 25; poging++) {
          if (!zak.length) vul();
          o = MR.maak(zak.pop(), staat.route, nummer ? rnd : undefined);
          if (!lijst.some(function (y) { return y.tekst === o.tekst; })) break;
        }
        lijst.push(o);
      }
    });
    for (var j = lijst.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)); var tmp = lijst[j]; lijst[j] = lijst[k]; lijst[k] = tmp; }
    var antwoorden = [], eind = Date.now() + 120 * 60000, klok = null;
    function tik() {
      var rest = Math.max(0, eind - Date.now()), m = Math.floor(rest / 60000), s = Math.floor(rest / 1000) % 60;
      var k2 = document.getElementById('m-klok'); if (k2) k2.textContent = 'Nog ' + m + ':' + (s < 10 ? '0' : '') + s;
      if (!rest) { clearInterval(klok); while (antwoorden.length < lijst.length) antwoorden.push({ goed: false, fout: 'GEEN', tekst: 'geen antwoord' }); klaar(); }
    }
    function klaar() { clearInterval(klok); proefUitslag(lijst, antwoorden, nummer); }
    function vraag(n) {
      if (n >= lijst.length) return klaar();
      leeg();
      var o = lijst[n];
      var kaart = el('div', 'm-kaart');
      var kop = el('div', 'm-meta', 'Proeftoets · som ' + (n + 1) + ' van ' + lijst.length + ' · ');
      var kl = el('span', null, ''); kl.id = 'm-klok'; kop.appendChild(kl);
      kaart.appendChild(kop);
      if (o.beeld) kaart.appendChild(etiket(o.beeld));
      kaart.appendChild(el('p', 'm-vraag', o.tekst));
      var opties = el('div', 'm-opties');
      var gekozen = false; /* dubbelklik telt maar één keer */
      o.opties.forEach(function (x) { opties.appendChild(knop(x.tekst, 'm-optie', function () { if (gekozen) return; gekozen = true; antwoorden.push(x); vraag(n + 1); })); });
      kaart.appendChild(opties);
      kaart.appendChild(rekenmachine());
      app.appendChild(kaart);
      tik();
    }
    klok = setInterval(tik, 1000);
    vraag(0);
  }

  function proefUitslag(lijst, antwoorden, nummer) {
    var goed = antwoorden.filter(function (x) { return x.goed; }).length;
    r().proef = { datum: new Date().toISOString().slice(0, 10), goed: goed, van: lijst.length };
    if (nummer) { r().examens = r().examens || {}; r().examens[nummer] = { goed: goed, van: lijst.length, datum: r().proef.datum }; }
    var tel = {};
    lijst.forEach(function (o, i) { var x = antwoorden[i]; telAntwoord(o.domein, x.goed, o.trede); if (!x.goed && x.fout !== 'REK' && x.fout !== 'GEEN') tel[x.fout] = (tel[x.fout] || 0) + 1; if (!x.goed && x.fout !== 'GEEN') r().fouten[x.fout] = (r().fouten[x.fout] || 0) + 1; });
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
      var regel = regelMetUitleg(o, x);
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
    /* Bijna toetsklaar (score >= 80%): oefen op de hoogste trede, anders is groen nooit te halen. */
    if (bijna(dom)) niv = hoogsteTrede(dom);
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
    /* Keuring 28-12: een som die je goed had, komt de eerste 20 sommen niet letterlijk terug. */
    for (var p = 0; p < 30 && GOED_RECENT.indexOf(o.tekst) >= 0; p++) o = MR.maak(basis || p < 15 ? id : kiesSjabloon(dom), staat.route);
    leeg();
    var kaart = el('div', 'm-kaart');
    kaart.appendChild(el('div', 'm-meta', (basis ? 'Eerst de basis · ' : domNaam(dom) + ' · ') + o.titel));
    if (o.beeld) kaart.appendChild(etiket(o.beeld));
    kaart.appendChild(el('p', 'm-vraag', o.tekst));
    /* Open invoer (ronde 3): vanaf trede 2 typ je de helft van de keren zelf het antwoord. Zo kun je niet
     * gokken, en de app herkent ook dan de denkfout. Op de toets is het meerkeuze, dus dat blijft ook. */
    if (!basis && o.trede >= 2 && Math.random() < 0.5) {
      var vorm = el('form', 'm-open');
      var lab = el('label', 'm-meta', 'Typ je antwoord' + (o.eenheid === 'tijd' ? ' (bijvoorbeeld 14:30)' : ''));
      var veld = el('input', 'm-invoer'); veld.type = 'text'; veld.setAttribute('inputmode', o.eenheid === 'tijd' ? 'text' : 'decimal'); veld.setAttribute('autocomplete', 'off'); veld.id = 'm-invoer';
      lab.setAttribute('for', 'm-invoer');
      var rij2 = el('div', 'm-invoerrij'); rij2.appendChild(veld);
      if (o.eenheid && o.eenheid !== 'tijd') rij2.appendChild(el('span', 'm-eenheid', o.eenheid));
      if (o.eenheid === 'tijd') rij2.appendChild(el('span', 'm-eenheid', 'uur'));
      var controleer = el('button', 'on-knop on-knop-actie', 'Controleer'); controleer.type = 'submit';
      rij2.appendChild(controleer);
      var melding = el('p', 'm-meta'); melding.setAttribute('aria-live', 'polite');
      vorm.appendChild(lab); vorm.appendChild(rij2); vorm.appendChild(melding);
      vorm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (veld.disabled) return;
        var w = MR.leesGetal(veld.value, o.eenheid);
        if (w == null) { melding.textContent = o.eenheid === 'tijd' ? 'Typ een tijd, zoals 14:30.' : 'Typ een getal, bijvoorbeeld 12,5.'; veld.focus(); return; }
        melding.textContent = ''; veld.disabled = true; controleer.disabled = true;
        nakijken(o, openAntwoord(o, w), kaart, dom, basis);
      });
      kaart.appendChild(vorm);
      app.appendChild(kaart);
      veld.focus();
    } else {
      var opties = el('div', 'm-opties');
      o.opties.forEach(function (x) { x.knop = knop(x.tekst, 'm-optie', function () { nakijken(o, x, kaart, dom, basis); }); opties.appendChild(x.knop); });
      kaart.appendChild(opties);
      app.appendChild(kaart);
    }
    kaart.appendChild(rekenmachine());
    var balk = el('div', 'm-balk');
    balk.appendChild(knop('Naar mijn dashboard', 'on-knop vp-knop-navy', dashboard));
    app.appendChild(balk);
  }

  /* Getypt antwoord nakijken: goed binnen de afronding, anders zoeken welke denkfout erbij hoort. */
  function openAntwoord(o, w) {
    var tol = function (doel) { return o.dec ? 0.5 * Math.pow(10, -o.dec) + 1e-9 : Math.max(1e-6, Math.abs(doel) * 0.002); };
    var tekst = MR.metEenheid(w, o.eenheid, o.dec);
    if (Math.abs(w - o.juist) <= tol(o.juist)) return { goed: true, w: w, tekst: tekst };
    var hit = (o.denkfouten || []).filter(function (x) { return Math.abs(w - x.w) <= tol(x.w); })[0];
    if (hit) return { goed: false, w: w, tekst: tekst, fout: hit.fout, uitleg: hit.uitleg };
    return { goed: false, w: w, tekst: tekst, fout: 'REK', uitleg: 'Je antwoord ' + tekst + ' klopt niet, en het past niet bij een bekende denkfout. Kijk stap voor stap in de uitwerking waar het misging.' };
  }

  function nakijken(o, gekozen, kaart, dom, basis) {
    o.opties.forEach(function (x) { if (!x.knop) return; x.knop.disabled = true; if (x.goed) x.knop.classList.add('goed'); });
    if (!basis) telAntwoord(dom, gekozen.goed, o.trede);
    if (gekozen.goed) { GOED_RECENT.push(o.tekst); if (GOED_RECENT.length > 20) GOED_RECENT.shift(); }
    var uitleg = el('div');
    if (!gekozen.knop && gekozen.tekst) uitleg.appendChild(el('p', 'm-meta', 'Jouw antwoord: ' + gekozen.tekst));
    if (gekozen.goed) {
      uitleg.appendChild(el('h3', 'm-goed', 'Goed!'));
      /* Basisopgave goed: de denkfout telt minder zwaar mee in "Jouw denkfouten". */
      if (basis && staat.basisVoor) { var tl = r().fouten; tl[staat.basisVoor] = Math.max(0, (tl[staat.basisVoor] || 0) - 2); if (!tl[staat.basisVoor]) delete tl[staat.basisVoor]; staat.basisVoor = null; }
    }
    else {
      if (gekozen.knop) gekozen.knop.classList.add('fout');
      var f = MR.FOUTEN[gekozen.fout];
      uitleg.appendChild(el('h3', 'm-fout', 'Niet goed. Het antwoord is ' + o.opties.filter(function (x) { return x.goed; })[0].tekst + '.'));
      var tel = r().fouten; tel[gekozen.fout] = (tel[gekozen.fout] || 0) + 1;
      if (!basis && dom !== 'basis') { var fd = r().foutDom = r().foutDom || {}; fd[gekozen.fout] = fd[gekozen.fout] || {}; fd[gekozen.fout][dom] = (fd[gekozen.fout][dom] || 0) + 1; }
      staat.reeks = staat.reeks || {}; staat.reeks[gekozen.fout] = (staat.reeks[gekozen.fout] || 0) + 1;
      if (staat.reeks[gekozen.fout] >= 2 && gekozen.fout !== 'REK' && f.basis) {
        var bs = MR.sjablonenVoor(staat.route, 'basis').indexOf(f.basis) >= 0 ? f.basis : 'B05';
        staat.basisNodig = bs; staat.basisVoor = gekozen.fout; staat.reeks[gekozen.fout] = 0;
        uitleg.appendChild(el('div', 'm-basis', 'Je maakte deze denkfout vaker. Daarom krijg je nu eerst een basisopgave: ' + MR.SJ[bs].titel + '.'));
      }
    }
    bewaar();
    uitleg.appendChild(uitlegBlok(o, gekozen));
    kaart.appendChild(uitleg);
    var balk = el('div', 'm-balk');
    var verder = knop(staat.sessie ? 'Volgende herhaalsom' : 'Volgende som', 'on-knop on-knop-actie', function () { if (staat.sessie) volgendeInSessie(); else oefen(dom); });
    balk.appendChild(verder);
    kaart.appendChild(balk);
    verder.focus();
  }

  var m = /route-(\d)/.exec(location.hash);
  if (m && MR.ROUTES.some(function (x) { return x.id === +m[1]; })) { zetRoute(+m[1]); dashboard(); }
  else if (staat.route) {
    zetRoute(staat.route);
    var d = /oefen-([a-z]+)/.exec(location.hash);
    if (d && MR.DOMEINEN.some(function (x) { return x.id === d[1]; }) && MR.sjablonenVoor(staat.route, d[1]).length) oefen(d[1]); else dashboard();
  }
  else kiesRoute();
})();
