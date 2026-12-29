/* Oefentoets groep 8 op op-niveau.nl (23-12-2026, twee delen sinds 28-12-2026).
   Deel 1 Rekenen (24 vragen), deel 2 Taal: lezen (18 vragen bij 3 teksten) en taalverzorging (18 vragen).
   Vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen (vragen.js), per vraag basis of pittig.
   Uitslag per onderdeel in één van drie zinnen (advies Onderwijskwaliteit 28-12), met tellingen en oefenpunten.
   Anoniem door ontwerp: geen account, niets op het apparaat bewaard, niets over het kind naar een server.
   Alleen anonieme tellingen "gestart", "afgemaakt" en "aanmelden" (een aantal per dag, zoals de bezoekersteller).
   De toets zelf gaat alleen open in de app (html.ot-app, zie stand.js): daar geen prijzen, geen aanmelden, geen links naar buiten.
   Op de website toont de pagina uitleg met de downloadknoppen. */
(function () {
  'use strict';
  var V = OT_VRAGEN, $ = function (s) { return document.querySelector(s) }, ot = $('#ot');
  var APP = document.documentElement.classList.contains('ot-app');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };
  var kaal = function (s) { return String(s || '').replace(/<span class="gat"><\/span>/g, '___').replace(/<br\s*\/?>|<\/(p|div|li|tr|td|th)>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim() };
  var NAAM = { rekenen: 'Rekenen', lezen: 'Lezen', taal: 'Taalverzorging' };
  var LEESPUNT = { structuur: 'De hoofdgedachte of boodschap van een tekst vinden', signaal: 'Signaalwoorden zoals "daarentegen" en "maar"', kritisch: 'Mening, feit en argument uit elkaar houden',
    bewaken: 'Kijken wat wel en niet in de tekst staat', verwijzen: 'Verwijswoorden zoals "daar" en "dat"', woord: 'De betekenis van een woord uit de tekst halen', infereren: 'Iets afleiden wat niet letterlijk in de tekst staat' };
  var DELEN = {
    1: { titel: 'Deel 1: Rekenen', lijst: V.rekenen.map(function (q) { return { od: 'rekenen', q: q } }) },
    2: { titel: 'Deel 2: Taal', lijst: [] }
  };
  V.lezen.teksten.forEach(function (tk) { tk.vragen.forEach(function (q) { DELEN[2].lijst.push({ od: 'lezen', q: q, tk: tk }) }) });
  V.taal.forEach(function (q) { DELEN[2].lijst.push({ od: 'taal', q: q }) });
  // Uitslag per deel. Hij blijft 60 dagen op dit apparaat (localStorage), zodat je hem terugvindt na een instaptoets
  // of via de kaart op het startscherm (Sander 28-12). Alleen de antwoorden, geen naam; er gaat niets naar een server.
  var BEWAAR = 'opn-ot8-uitslag', BEWAARDAGEN = 60;
  var KLAAR = laadUitslag();
  function laadUitslag() {
    var k = {};
    try {
      var b = JSON.parse(localStorage.getItem(BEWAAR) || 'null');
      if (!b || !b.d || Date.now() - (b.t || 0) > BEWAARDAGEN * 864e5) return k;
      [1, 2].forEach(function (n) {
        var x = b.d[n], L = DELEN[n].lijst;
        if (!x || !x.a || x.a.length !== L.length) return;   // andere vragenset: oude uitslag niet tonen
        k[n] = { tijd: x.tijd, per: x.per, alle: L.map(function (q, i) { return { x: q, a: x.a[i], nr: i + 1, ok: klopt(q, x.a[i]) } }) };
      });
    } catch (e) {}
    return k;
  }
  function bewaarUitslag() {
    try {
      var d = {}; [1, 2].forEach(function (n) { if (KLAAR[n]) d[n] = { tijd: KLAAR[n].tijd, per: KLAAR[n].per, a: KLAAR[n].alle.map(function (f) { return f.a === undefined ? null : f.a }) } });
      localStorage.setItem(BEWAAR, JSON.stringify({ t: Date.now(), d: d }));
    } catch (e) {}
  }
  function wisUitslag() { KLAAR = {}; try { localStorage.removeItem(BEWAAR) } catch (e) {} }
  var S = null, klok = null;

  function tel(naam) {
    try {
      if (location.hostname !== 'op-niveau.nl') return;
      fetch('https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller', { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ actie: 'tel', p: '/klik/' + naam, b: APP ? 'van:app' : 'direct' }) }).catch(function () {});
    } catch (e) {}
  }
  function getal(s) {
    // breuken: ½ ¼ ¾, een gemengd getal (2 1/2, 2½) en een gewone breuk (5/2) tellen als getal (keuring 16 28-12)
    var u = String(s).replace(/€|euro/gi, '').replace(/[a-zA-Z°²]+(\/[a-zA-Z]+)?\s*$/, '').trim()
      .replace(/\s*½/, ' 1/2').replace(/\s*¼/, ' 1/4').replace(/\s*¾/, ' 3/4').trim();
    var m = u.match(/^(?:(-?\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
    if (m && +m[3] > 0) { var hel = m[1] ? +m[1] : 0, br = +m[2] / +m[3]; return hel < 0 ? hel - br : hel + br }
    var t = u.replace(/\s+/g, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');   // 1.500 of 1.500,5
    t = t.replace(/^[−–]/, '-').replace(',', '.').replace(/[.,]-$/, '');
    return /^-?\d+(\.\d+)?$/.test(t) ? parseFloat(t) : NaN;
  }
  function klopt(x, a) {
    var q = x.q;
    if (x.od === 'lezen') {
      if (q.vorm === 'mc') return a === q.o.findIndex(function (o) { return o.ok });
      if (q.vorm === 'wn') return a === q.ok;
      if (q.vorm === 'klik') return q.ok.some(function (p) { return a && p[0] === a[0] && p[1] === a[1] });
    }
    if (q.vorm === 'mc') return a === q.opties.findIndex(function (o) { return o.goed });
    if (typeof q.antw === 'number') { var g = getal(a); return !isNaN(g) && Math.abs(g - q.antw) < 1e-9 }
    return String(a || '').trim().replace(/\s+/g, ' ').toLowerCase() === String(q.antw).trim().toLowerCase();
  }
  function tekstHtml(tk, klik, alleenAl) {
    return '<div class="ot-tekst' + (klik ? ' ot-tekst-vol' : '') + '"><h2>' + esc(tk.titel) + '</h2>' + tk.al.map(function (al, ai) {
      return '<p><span class="ot-alnr">' + (ai + 1) + '</span>' + al.map(function (z, zi) {
        var mag = klik && (alleenAl == null || alleenAl === ai);
        return mag ? '<button type="button" class="ot-zin" data-a="' + ai + '" data-z="' + zi + '">' + esc(z) + '</button> ' : esc(z) + ' ';
      }).join('') + '</p>';
    }).join('') + '</div>';
  }
  // de figuur (kaart, tabel, grafiek) van een vraag, voor het rapport en de print (keuring 16, 28-12)
  function figuur(q) {
    var d = document.createElement('div'), uit = ''; d.innerHTML = String(q.vraag || '');
    [].forEach.call(d.querySelectorAll('.bron,.fig,svg,.vtabel'), function (e) { if (!e.parentElement || !e.parentElement.closest('.bron,.fig,.vtabel')) uit += e.outerHTML });
    return uit + (q.fig || '');
  }
  function alleenVraag(html) {
    var d = document.createElement('div'); d.innerHTML = String(html || '').replace(/<span class="gat"><\/span>/g, '___').replace(/<br\s*\/?>|<div/g, function (m) { return m === '<div' ? ' <div' : ' ' });
    [].forEach.call(d.querySelectorAll('.bron,.fig,svg,.vtabel,table'), function (e) { e.remove() });
    [].forEach.call(d.querySelectorAll('.breuk'), function (e) { var t = e.querySelector('sup'), n = e.querySelector('sub'); if (t && n) e.textContent = ' ' + t.textContent + '/' + n.textContent + ' ' });
    return d.textContent.replace(/\s+/g, ' ').replace(/\s([.,?!])/g, '$1').trim();
  }
  function scherm(html) { ot.innerHTML = html; window.scrollTo(0, Math.max(0, ot.getBoundingClientRect().top + window.scrollY - 90)); }
  var minuten = function (ms) { var m = Math.max(1, Math.round(ms / 60000)); return m + (m === 1 ? ' minuut' : ' minuten') };
  function tikKlok() { var k = $('#otKlok'); if (k && S) k.textContent = minuten(Date.now() - S.start) }

  // ---------- startscherm: kies een deel ----------
  function start() {
    clearInterval(klok); S = null;
    var kaart = function (n, wat, duur) {
      var k = KLAAR[n];
      return '<div class="ot-deel"><h2>' + DELEN[n].titel + '</h2><p>' + wat + '</p><p class="zacht klein">' + DELEN[n].lijst.length + ' vragen · ongeveer ' + duur + '</p>' +
        (k ? '<p class="ot-gedaan">Gemaakt in ' + minuten(k.tijd) + '.</p>' : '') +
        '<p class="knoppen"><button type="button" class="on-knop ' + (k ? 'on-knop-rand' : 'on-knop-actie') + '" data-deel="' + n + '">' + (k ? 'Maak deel ' + n + ' opnieuw' : 'Start deel ' + n) + '</button></p></div>';
    };
    var h = '<article class="verhaal"><p class="intro">' + (APP ? 'Kies een deel. Je kunt de delen los van elkaar maken, ook op een andere dag.' : 'Kies een deel. Uw kind kan de delen los van elkaar maken, ook op verschillende dagen.') + '</p>' +
      '<div class="ot-delen">' + kaart(1, 'Getallen, verhoudingen, meten en meetkunde, tabellen en grafieken. Zonder rekenmachine; kladpapier en een potlood mogen wel.', '35 minuten') + kaart(2, 'Drie teksten met vragen, en vragen over spelling, werkwoorden en zinnen.', '45 minuten') + '</div>' +
      '<p class="zacht klein">Er is geen tijdslimiet. ' + (APP ? 'Je ziet wel hoe lang je al bezig bent.' : 'Uw kind ziet wel hoe lang het al bezig is.') + ' De helft van de vragen is basis, de andere helft is pittiger.</p>' +
      (KLAAR[1] || KLAAR[2] ? '<p class="knoppen"><button type="button" class="on-knop on-knop-actie" id="otBlad">' + (APP ? 'Laat dit aan je ouder zien' : 'Bekijk de uitslag') + '</button></p>' : '') +
      (KLAAR[1] || KLAAR[2] ? '<p class="zacht klein">Je uitslag blijft ' + BEWAARDAGEN + ' dagen op dit apparaat bewaard. <button type="button" class="ot-linkknop" id="otWis">Wis de uitslag en begin opnieuw</button></p>' : '') +
      '<p class="ot-let">Dit is een oefentoets van Op Niveau. Hij voorspelt niet je schooladvies en is niet de echte doorstroomtoets.</p>' +
      (APP ? '<p class="knoppen"><a class="on-knop on-knop-rand" href="../app/">Terug naar alle vakken</a></p>' : '') + '</article>';
    scherm(h);
    [].forEach.call(ot.querySelectorAll('[data-deel]'), function (b) { b.onclick = function () { begin(+b.dataset.deel) } });
    var bl = $('#otBlad'); if (bl) bl.onclick = ouderblad;
    var ws = $('#otWis'); if (ws) ws.onclick = function () { wisUitslag(); start() };
  }
  function begin(n) {
    tel('oefentoets-groep-8-start');
    S = { deel: n, i: 0, antw: [], start: Date.now() };
    clearInterval(klok); klok = setInterval(tikKlok, 20000);
    vraag();
  }

  // ---------- een vraag ----------
  function vraag() {
    var L = DELEN[S.deel].lijst, x = L[S.i], q = x.q, n = L.length, h = '';
    h += '<div class="ot-voortgang"><span>' + NAAM[x.od] + '</span><span>Vraag ' + (S.i + 1) + ' van ' + n + ' · <span id="otKlok">' + minuten(Date.now() - S.start) + '</span></span></div><div class="ot-balk"><span class="ot-b' + Math.round(S.i / n * 20) + '"></span></div>';
    if (x.od === 'rekenen') h += '<p class="ot-hulp">Zonder rekenmachine. Kladpapier en een potlood mogen wel.</p>';
    if (x.od === 'lezen') {
      h += tekstHtml(x.tk, q.vorm === 'klik', q.al);
      h += '<div class="ot-vraag"><p class="ot-v">' + esc(q.v) + '</p>';
      if (q.vorm === 'mc') h += '<div class="ot-opties">' + q.o.map(function (o, i) { return '<button type="button" class="ot-optie" data-i="' + i + '">' + esc(o.t) + '</button>' }).join('') + '</div>';
      else if (q.vorm === 'wn') h += '<p class="zacht klein">Klopt deze zin volgens de tekst?</p><div class="ot-opties">' + [['waar', 'Waar'], ['niet', 'Niet waar'], ['staat', 'Staat niet in de tekst']].map(function (o) { return '<button type="button" class="ot-optie" data-i="' + o[0] + '">' + o[1] + '</button>' }).join('') + '</div>';
      else h += '<p class="zacht klein">Klik in de tekst hierboven op de zin.' + (q.al != null ? ' Je kunt alleen in alinea ' + (q.al + 1) + ' klikken.' : '') + '</p>';
      h += verderKnop() + '</div>';
    } else {
      h += '<div class="ot-vraag"><div class="ot-v vraag">' + q.vraag + '</div>' + (q.fig || '');
      if (q.vorm === 'mc') h += '<div class="ot-opties">' + q.opties.map(function (o, i) { return '<button type="button" class="ot-optie" data-i="' + i + '">' + esc(o.t) + '</button>' }).join('') + '</div>';
      if (q.vorm === 'mc') h += verderKnop();
      else h += '<form class="ot-open" id="otForm"><label class="vh" for="otIn">Je antwoord</label>' + (q.eenheid === '€' ? '<span class="ot-eenheid">€</span>' : '') + '<input id="otIn" type="text" inputmode="' + (typeof q.antw === 'number' ? 'decimal' : 'text') + '" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="30">' + (q.eenheid && q.eenheid !== '€' ? '<span class="ot-eenheid">' + esc(q.eenheid) + '</span>' : '') + '<button type="submit" class="on-knop on-knop-actie">Volgende</button></form>';
      h += '</div>';
    }
    h += '<p class="ot-terug">' + (S.i > 0 ? '<button type="button" class="k-link" id="otVorige">← Vorige vraag</button>' : '<button type="button" class="k-link" id="otStop">← Terug naar de delen</button>') + '</p>';
    scherm(h);
    var eerder = S.antw[S.i];
    [].forEach.call(ot.querySelectorAll('.ot-optie'), function (b) { if (eerder != null && String(eerder) === b.dataset.i) { b.classList.add('ot-gekozen'); b.setAttribute('aria-pressed', 'true') } });
    [].forEach.call(ot.querySelectorAll('.ot-zin'), function (b) { if (eerder && eerder[0] === +b.dataset.a && eerder[1] === +b.dataset.z) b.classList.add('ot-gekozen') });
    // Een tik kiest alleen het antwoord; pas met "Volgende" ga je door (Sander 28-12: anders klik je er zo doorheen).
    var nu = Date.now(), keuze = eerder, vk = $('#otVerder');
    var markeer = function (sel, is) { [].forEach.call(ot.querySelectorAll(sel), function (b) { var ja = is(b); b.classList.toggle('ot-gekozen', ja); if (b.classList.contains('ot-optie')) b.setAttribute('aria-pressed', ja ? 'true' : 'false') }) };
    var kies = function (a) {
      if (Date.now() - nu < 350) return; // een snelle dubbele tik van de vorige vraag telt niet
      keuze = a; markeer('.ot-optie', function (b) { return String(a) === b.dataset.i }); markeer('.ot-zin', function (b) { return a && a[0] === +b.dataset.a && a[1] === +b.dataset.z });
      if (vk) { vk.disabled = false; zichtbaar(vk) }
    };
    [].forEach.call(ot.querySelectorAll('.ot-optie'), function (b) { b.onclick = function () { var d = b.dataset.i; kies(/^\d+$/.test(d) ? +d : d) } });
    [].forEach.call(ot.querySelectorAll('.ot-zin'), function (b) { b.onclick = function () { kies([+b.dataset.a, +b.dataset.z]) } });
    if (vk) { vk.disabled = keuze == null; vk.onclick = function () { if (Date.now() - nu < 450 || keuze == null) return; antwoord(keuze) } }
    var f = $('#otForm'); if (f) { var inp = $('#otIn'); if (S.antw[S.i] != null) inp.value = S.antw[S.i]; inp.focus(); f.onsubmit = function (e) { e.preventDefault(); if (!inp.value.trim()) { inp.focus(); return } antwoord(inp.value.trim()) } }
    var vg = $('#otVorige'); if (vg) vg.onclick = function () { S.i--; vraag() };
    var sp = $('#otStop'); if (sp) sp.onclick = start;
  }
  function verderKnop() { var laatst = S.i === DELEN[S.deel].lijst.length - 1; return '<p class="knoppen ot-volgende"><button type="button" class="on-knop on-knop-actie" id="otVerder" disabled>' + (laatst ? 'Klaar, naar de uitslag' : 'Volgende') + '</button></p>' }
  // Staat de knop onder de rand van het scherm, schuif dan net genoeg om hem te zien.
  function zichtbaar(el) { try { var r = el.getBoundingClientRect(); if (r.bottom > (window.innerHeight || 0) - 8 || r.top < 0) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) } catch (e) {} }
  function antwoord(a) { S.antw[S.i] = a; S.i++; if (S.i < DELEN[S.deel].lijst.length) vraag(); else klaar() }

  // ---------- uitslag ----------
  function goedTekst(x) {
    var q = x.q;
    if (x.od === 'lezen') {
      if (q.vorm === 'mc') return q.o.find(function (o) { return o.ok }).t;
      if (q.vorm === 'wn') return { waar: 'Waar', niet: 'Niet waar', staat: 'Staat niet in de tekst' }[q.ok];
      var p = q.ok[0]; return (q.ok.length > 1 ? 'bijvoorbeeld ' : '') + '"' + x.tk.al[p[0]][p[1]] + '"';
    }
    if (q.vorm === 'mc') return q.opties.find(function (o) { return o.goed }).t;
    var w = typeof q.antw === 'number' ? (q.eenheid === '€' ? q.antw.toFixed(2) : String(q.antw)).replace('.', ',') : String(q.antw);
    return q.eenheid === '€' ? '€ ' + w : w + (q.eenheid ? ' ' + q.eenheid : '');
  }
  function jouwTekst(x, a) {
    var q = x.q, leeg = '(niets ingevuld)';
    if (a === undefined || a === null || a === '') return leeg;
    if (x.od === 'lezen') {
      if (q.vorm === 'mc') return q.o[a] ? q.o[a].t : leeg;
      if (q.vorm === 'wn') return { waar: 'Waar', niet: 'Niet waar', staat: 'Staat niet in de tekst' }[a] || leeg;
      return a && x.tk.al[a[0]] ? '"' + x.tk.al[a[0]][a[1]] + '"' : leeg;
    }
    if (q.vorm === 'mc') return q.opties[a] ? q.opties[a].t : leeg;
    var w = String(a).trim(); return q.eenheid === '€' ? '€ ' + w : w + (q.eenheid ? ' ' + q.eenheid : '');
  }
  var punt = function (x) { return x.od === 'lezen' ? LEESPUNT[x.q.vh] || 'Goed lezen wat er gevraagd wordt' : x.q.punt };
  // De vaste regel: minder dan 2/3 van de basisvragen goed: eerst de basis. Anders meer dan de helft van de pittige goed: gaat al goed.
  function oordeel(r) {
    if (r.basis[0] * 3 < r.basis[1] * 2) return 'Oefen eerst de basis';
    if (r.pittig[0] * 2 > r.pittig[1]) return 'Gaat al goed';
    return 'Basis zit erin, oefen de pittige vragen';
  }
  function klaar() {
    clearInterval(klok);
    tel('oefentoets-groep-8-af');
    var L = DELEN[S.deel].lijst, per = {}, fout = [], alle = [];
    L.forEach(function (x, i) {
      var r = per[x.od] = per[x.od] || { basis: [0, 0], pittig: [0, 0], pb: [], pp: [] }, ok = klopt(x, S.antw[i]);
      alle.push({ x: x, a: S.antw[i], nr: i + 1, ok: ok });
      r[x.q.soort][1]++; if (ok) r[x.q.soort][0]++;
      else { fout.push({ x: x, a: S.antw[i], nr: i + 1 }); var p = punt(x), l = x.q.soort === 'basis' ? r.pb : r.pp; if (l.indexOf(p) < 0) l.push(p) }
    });
    // oefenpunten: eerst die van foute basisvragen, dan die van foute pittige vragen
    Object.keys(per).forEach(function (od) { var r = per[od]; r.punten = r.pb.concat(r.pp.filter(function (p) { return r.pb.indexOf(p) < 0 })); delete r.pb; delete r.pp });
    KLAAR[S.deel] = { tijd: Date.now() - S.start, per: per, alle: alle };
    bewaarUitslag();
    // Na elk deel dezelfde uitslagpagina; het oefenplan komt pas als beide delen klaar zijn (Sander 28-12)
    S = null; return ouderblad();
    var h = '<article class="verhaal ot-uitslag"><h2>' + DELEN[S.deel].titel + ': klaar!</h2><p>' + (APP ? 'Je was ' : 'Uw kind was ') + minuten(KLAAR[S.deel].tijd) + ' bezig.</p>';
    h += onderdelen(per);
    h += '<section class="ot-rapport"><h2>' + (fout.length ? 'Bekijk wat nog niet goed ging' : 'Alle vragen goed. Knap gedaan!') + '</h2>' +
      '<p class="zacht klein">Tik op een onderdeel om de uitwerkingen te zien.</p><div id="otLijst">' + groepen(per, fout, fout, false) + '</div>' +
      '<p class="knoppen"><button type="button" class="on-knop on-knop-rand" id="otAlles">Bekijk alle ' + alle.length + ' vragen</button></p></section>';
    h += planHtml(per);
    h += '<p class="knoppen">' + (APP ? '<button type="button" class="on-knop on-knop-actie" id="otBlad">Bekijk en bewaar het rapport</button>' : '<button type="button" class="on-knop on-knop-actie" id="otBlad">Bewaar of print het rapport</button>') +
      '<button type="button" class="on-knop on-knop-rand" id="otDelen">' + (KLAAR[S.deel === 1 ? 2 : 1] ? 'Terug naar de delen' : 'Maak nu deel ' + (S.deel === 1 ? 2 : 1)) + '</button></p>';
    if (!APP) h += '<div class="ot-verder"><h2>Verder oefenen op het eigen niveau?</h2><p>Met Op Niveau oefent uw kind elke dag kort rekenen, taal, begrijpend lezen en nog zeven andere vakken. Bij een fout krijgt uw kind uitleg. De app onthoudt wat het nog moet herhalen.</p><p class="knoppen"><a class="on-knop on-knop-actie" id="otAanmelden" href="../account.html?aanmelden=1">Start 7 dagen gratis</a></p></div>';
    h += '<p class="ot-let">Dit is een oefentoets van Op Niveau. Hij voorspelt niet je schooladvies en is niet de echte doorstroomtoets.</p>';
    if (APP) h += '<p class="knoppen"><a class="on-knop on-knop-rand" href="../app/">Terug naar alle vakken</a></p>';
    h += '</article>';
    S = null; scherm(h);
    $('#otBlad').onclick = ouderblad;
    wisselAlles($('#otAlles'), per, alle, fout);
    $('#otDelen').onclick = function () { var ander = KLAAR[1] && !KLAAR[2] ? 2 : KLAAR[2] && !KLAAR[1] ? 1 : 0; if (ander) begin(ander); else start() };
    var am = $('#otAanmelden'); if (am) am.onclick = function () { tel('oefentoets-groep-8-aanmelden') };
  }
  // Uitwerkingen per onderdeel om uit te klappen (Sander 28-12), zodat uitslag en oefenplan overzichtelijk blijven.
  function groepen(per, lijst, fout, allesZien) {
    return ['rekenen', 'lezen', 'taal'].filter(function (od) { return per[od] }).map(function (od) {
      var l = lijst.filter(function (f) { return f.x.od === od }), nf = fout.filter(function (f) { return f.x.od === od }).length;
      var kop = NAAM[od] + ': ' + (allesZien ? l.length + ' vragen' : nf ? nf + (nf === 1 ? ' vraag' : ' vragen') + ' nog niet goed' : 'alles goed');
      return '<details class="ot-uwgroep" data-od="' + od + '"' + (l.length ? '' : ' data-leeg="1"') + '><summary><span>' + esc(kop) + '</span><span class="ot-uwopen">' + (l.length ? 'Bekijk de uitwerkingen' : '') + '</span></summary>' +
        (l.length ? '<ol class="ot-fouten">' + l.map(kaart).join('') + '</ol>' : '') + '</details>';
    }).join('');
  }
  function wisselAlles(knop, per, alle, fout) {
    var aan = false;
    knop.onclick = function () {
      aan = !aan; var l = $('#otLijst'), open = [].map.call(l.querySelectorAll('details[open]'), function (d) { return d.dataset.od });
      l.innerHTML = groepen(per, aan ? alle : fout, fout, aan);
      [].forEach.call(l.querySelectorAll('details'), function (d) { if (aan || open.indexOf(d.dataset.od) >= 0) d.open = true });
      knop.textContent = aan ? 'Toon alleen wat nog niet goed ging' : 'Bekijk alle ' + alle.length + ' vragen';
    };
  }
  window.onbeforeprint = function () { [].forEach.call(document.querySelectorAll('details.ot-uwgroep'), function (d) { d.open = true }) };
  // ---------- één vraag in het rapport: jouw antwoord, het goede antwoord, waarom niet en hoe het wel moet ----------
  function uitwerking(f) {
    var x = f.x, q = x.q, u = { fig: x.od === 'lezen' ? '' : figuur(q), vraag: x.od === 'lezen' ? q.v : alleenVraag(q.vraag), jouw: jouwTekst(x, f.a), goed: goedTekst(x), waarom: '', bij: '', kop: '', stappen: [] };
    if (!f.ok && x.od !== 'lezen' && q.vorm === 'mc' && typeof f.a === 'number' && q.opties[f.a]) u.waarom = kaal(q.opties[f.a].fb || '');
    if (x.od === 'lezen') { u.kop = 'Uitleg'; u.stappen = [kaal(q.uitleg)]; if (q.bij && x.tk.al[q.bij[0]]) u.bij = x.tk.al[q.bij[0]][q.bij[1]] }
    else { u.kop = x.od === 'rekenen' ? 'Zo reken je het uit' : 'Zo doe je het'; u.stappen = (q.stappen || []).map(kaal) }
    if (u.waarom && u.stappen.length === 1 && u.waarom === u.stappen[0]) u.waarom = '';
    return u;
  }
  var citaat = function (z) { return /^["“„]/.test(z) ? z : '"' + z + '"' };
  function kaart(f) {
    var x = f.x, q = x.q, u = uitwerking(f);
    return '<li class="ot-uw' + (f.ok ? ' ot-uw-ok' : '') + '"><p class="ot-uw-kop"><span class="ot-uw-nr">Vraag ' + f.nr + '</span> ' + NAAM[x.od] + (x.tk ? ' · ' + esc(x.tk.titel) : '') + ' · ' + (q.soort === 'basis' ? 'basisvraag' : 'pittige vraag') + '</p>' +
      '<p class="ot-uw-v">' + esc(u.vraag) + '</p>' + (u.fig ? '<div class="ot-uw-fig">' + u.fig + '</div>' : '') +
      (f.ok ? '<div class="ot-uw-ant ot-uw-een"><p class="ot-uw-goed"><span>✓ Jouw antwoord is goed</span>' + esc(u.jouw) + '</p></div>'
        : '<div class="ot-uw-ant"><p class="ot-uw-jij"><span>✗ Jouw antwoord</span>' + esc(u.jouw) + '</p><p class="ot-uw-goed"><span>✓ Goed antwoord</span>' + esc(u.goed) + '</p></div>') +
      (u.waarom ? '<p class="ot-uw-waarom"><b>Waarom niet?</b> ' + esc(u.waarom) + '</p>' : '') +
      (u.bij ? '<p class="ot-uw-bij"><b>In de tekst staat:</b> ' + esc(citaat(u.bij)) + '</p>' : '') +
      (u.stappen.length ? '<div class="ot-uw-uitleg"><p class="ot-uw-hoe">' + u.kop + '</p>' + (u.stappen.length > 1 ? '<ol>' + u.stappen.map(function (t) { return '<li>' + esc(t) + '</li>' }).join('') + '</ol>' : '<p>' + esc(u.stappen[0]) + '</p>') + '</div>' : '') + '</li>';
  }
  // ---------- uitslag per onderdeel, oefenplan en uitleg (zelfde inhoud op scherm, print en plaatje) ----------
  var VAK = { rekenen: 'Rekenen', lezen: 'Begrijpend Lezen', taal: 'Taal' };
  var KLEUR = { basis: '#F08A09', pittig: '#1b8fb0', goed: '#3f8f3a' };
  function stand(r) { var o = oordeel(r); return o === 'Gaat al goed' ? 'goed' : o === 'Oefen eerst de basis' ? 'basis' : 'pittig' }
  function model(per) {
    var ods = ['rekenen', 'lezen', 'taal'].filter(function (od) { return per[od] }).map(function (od) {
      var r = per[od]; return { od: od, naam: NAAM[od], oordeel: oordeel(r), st: stand(r), basis: r.basis, pittig: r.pittig, punten: r.punten.slice(0, 3) };
    });
    var volg = { basis: 0, pittig: 1, goed: 2 };
    var plan = ods.slice().sort(function (a, b) { return volg[a.st] - volg[b.st] }).map(function (o) {
      var p = o.punten.map(function (x) { return x.charAt(0).toLowerCase() + x.slice(1) });
      if (o.st === 'basis') return o.naam + ': oefen eerst de basis. Begin met ' + p.slice(0, 2).join(' en ') + '. In Op Niveau doe je dat bij ' + VAK[o.od] + '.';
      if (o.st === 'pittig') return o.naam + ': de basis zit erin. Oefen nu de moeilijkere onderwerpen' + (p.length ? ', zoals ' + p[0] : '') + '. In Op Niveau doe je dat bij ' + VAK[o.od] + '.';
      return o.naam + ' gaat al goed. Oefen af en toe, dan blijf je het kunnen.';
    });
    plan.push('Oefen elke dag kort, bijvoorbeeld 10 minuten. Dat werkt beter dan één keer lang.');
    return { ods: ods, plan: plan };
  }
  var STAPPEN = [['Doe de instaptoets', 'Gratis en zonder account, één keer per vak. Je ziet op welk niveau je zit.'],
    ['Oefen op jouw niveau', 'Elke dag kort. Bij een fout krijg je uitleg. Gaat het goed, dan worden de vragen moeilijker.'],
    ['Herhaal op tijd', 'De app onthoudt wat je nog moet herhalen, zodat je het niet vergeet.']];
  function onderdelen(per, nogDeel) {
    var nog = nogDeel ? '<section class="ot-od ot-od-nog"><p class="ot-od-kop"><span class="ot-od-naam">' + (nogDeel === 2 ? 'Lezen en Taalverzorging' : 'Rekenen') + '</span></p><p>Dit deel heb je nog niet gemaakt. Daarna krijg je jouw oefenplan.</p>' +
      '<p class="knoppen"><button type="button" class="on-knop on-knop-actie" data-deel="' + nogDeel + '">Doe de oefentoets ' + (nogDeel === 2 ? 'Lezen en Taalverzorging' : 'Rekenen') + '</button></p></section>' : '';
    return '<div class="ot-scores">' + model(per).ods.map(function (o) {
      return '<section class="ot-od ot-st-' + o.st + '"><p class="ot-od-kop"><span class="ot-od-naam">' + o.naam + '</span><span class="ot-badge">' + o.oordeel + '</span></p>' +
        '<div class="ot-tel"><p><b>' + o.basis[0] + '</b> van ' + o.basis[1] + ' <span>basisvragen goed</span></p><p><b>' + o.pittig[0] + '</b> van ' + o.pittig[1] + ' <span>pittige vragen goed</span></p></div>' +
        (o.punten.length ? '<p class="ot-pkop">Oefenpunten</p><ul class="ot-punten">' + o.punten.map(function (p) { return '<li>' + esc(p) + '</li>' }).join('') + '</ul>' : '<p>Alle vragen van dit onderdeel goed.</p>') + '</section>';
    }).join('') + nog + '</div>';
  }
  // ---------- weekplan: wanneer en hoeveel (Sander 28-12) ----------
  // Het kind of de ouder kiest het aantal oefendagen per week en de week van de toets. Elke oefendag is één onderwerp van
  // ongeveer 10 minuten: eerst de onderwerpen waar het fout ging, daarna komt elk onderwerp nog eens terug (herhalen met
  // tussenpozen). Keuzes en vinkjes blijven alleen op dit apparaat (opn-ot8-plan); er gaat niets naar ons.
  var PLANSL = 'opn-ot8-plan', MAXDAGEN = 24;
  var TOETSWEKEN = [['2027-01-25', 'week van 25 januari'], ['2027-02-01', 'week van 1 februari'], ['2027-02-08', 'week van 8 februari'], ['', 'weet ik nog niet']];
  function planKeuze() {
    var k = { dagen: 4, week: '', af: [] };
    try { var b = JSON.parse(localStorage.getItem(PLANSL) || 'null'); if (b) { if ([3, 4, 5].indexOf(b.dagen) >= 0) k.dagen = b.dagen; if (TOETSWEKEN.some(function (w) { return w[0] === b.week })) k.week = b.week; if (Array.isArray(b.af)) k.af = b.af.filter(function (x) { return typeof x === 'number' }) } } catch (e) {}
    return k;
  }
  function planBewaar(k) { try { localStorage.setItem(PLANSL, JSON.stringify(k)) } catch (e) {} }
  function weekplan(per, k) {
    var m = model(per), volg = { basis: 0, pittig: 1, goed: 2 }, ond = [];
    // vakken om en om (interleaving, keuring 16): het zwakste onderdeel eerst, dan steeds het volgende onderdeel
    var rijen = m.ods.slice().sort(function (a, b) { return volg[a.st] - volg[b.st] }).map(function (o) {
      return o.punten.length ? o.punten.map(function (p) { return { od: o.od, t: p } }) : [{ od: o.od, t: 'Een mix van alles, zodat je het blijft kunnen', mix: true }];
    });
    for (var r = 0; rijen.some(function (x) { return x.length > r }); r++) rijen.forEach(function (x) { if (x[r]) ond.push(x[r]) });
    var weken = 4;
    if (k.week) { var d = (new Date(k.week + 'T00:00:00') - new Date()) / 864e5; weken = Math.max(1, Math.min(6, Math.floor(d / 7))) }
    var n = Math.min(MAXDAGEN, weken * k.dagen), dagen = [];
    // eerst elk onderwerp één keer, daarna weer van voren af aan als herhaling
    for (var i = 0; i < n; i++) dagen.push({ nr: i + 1, od: ond[i % ond.length].od, t: ond[i % ond.length].t, herh: i >= ond.length && !ond[i % ond.length].mix, mix: ond[i % ond.length].mix });
    return { weken: Math.ceil(n / k.dagen), dagen: dagen, per: k.dagen };
  }
  function weekplanHtml(per) {
    var k = planKeuze(), w = weekplan(per, k), h = '';
    for (var wk = 0; wk < w.weken; wk++) {
      h += '<div class="ot-week"><p class="ot-weekkop">Week ' + (wk + 1) + '</p><ul>' + w.dagen.slice(wk * w.per, (wk + 1) * w.per).map(function (d) {
        var af = k.af.indexOf(d.nr) >= 0;
        return '<li class="ot-dag' + (af ? ' af' : '') + '"><label><input type="checkbox" data-dag="' + d.nr + '"' + (af ? ' checked' : '') + '><span><b>Oefendag ' + d.nr + '</b> · ' + NAAM[d.od] + (d.herh ? ' · herhalen' : '') + '<br>' + esc(d.t) + '</span></label></li>';
      }).join('') + '</ul></div>';
    }
    var kies = function (naam, opties, nu) { return '<select id="' + naam + '">' + opties.map(function (o) { return '<option value="' + esc(String(o[0])) + '"' + (String(o[0]) === String(nu) ? ' selected' : '') + '>' + esc(o[1]) + '</option>' }).join('') + '</select>' };
    var klaar = k.af.filter(function (x) { return x <= w.dagen.length }).length;
    return '<section class="ot-weekplan" id="otWeekplan"><h3>Jouw weekplan</h3>' +
      '<p class="ot-weekkies ot-geenprint"><label>Ik oefen ' + kies('otDagen', [[3, '3 dagen'], [4, '4 dagen'], [5, '5 dagen']], k.dagen) + ' per week</label> <label>De toets op school is in de ' + kies('otWeek', TOETSWEKEN, k.week) + '</label></p>' +
      '<p class="ot-weekuitleg">Elke oefendag is ongeveer 10 minuten, met één onderwerp. Je begint met wat nog niet goed ging. Daarna komt elk onderwerp nog een keer terug, zodat je het onthoudt.' + (k.week ? '' : ' Weet je de week van de toets nog niet? Dan is het plan 4 weken.') + '</p>' +
      '<p class="ot-weekstand ot-geenprint" aria-live="polite">' + klaar + ' van de ' + w.dagen.length + ' oefendagen gedaan.</p>' +
      '<div class="ot-weken">' + h + '</div>' +
      '<p class="ot-weekhoe"><b>Zo oefen je:</b> met een account open je in de app het vak (' + VAK.rekenen + ', ' + VAK.taal + ' of ' + VAK.lezen + '). De app kiest de vragen op jouw niveau. Zonder account maak je de vragen van dit onderwerp onderaan deze pagina nog eens zelf, zonder te kijken. Ging een vraag fout, lees dan eerst de uitleg.</p>' +
      '<p class="ot-weekhoe">Een dag gemist? Geen probleem. Ga gewoon verder met de volgende oefendag.</p></section>';
  }
  function weekplanKoppel(per) {
    var sec = $('#otWeekplan'); if (!sec) return;
    var opnieuw = function () { var k = planKeuze(); k.dagen = +$('#otDagen').value; k.week = $('#otWeek').value; planBewaar(k); sec.outerHTML = weekplanHtml(per); weekplanKoppel(per) };
    $('#otDagen').onchange = opnieuw; $('#otWeek').onchange = opnieuw;
    [].forEach.call(sec.querySelectorAll('input[data-dag]'), function (c) {
      c.onchange = function () { var k = planKeuze(), nr = +c.dataset.dag; k.af = k.af.filter(function (x) { return x !== nr }); if (c.checked) k.af.push(nr); planBewaar(k);
        c.closest('.ot-dag').classList.toggle('af', c.checked); var st = sec.querySelector('.ot-weekstand'); if (st) st.textContent = sec.querySelectorAll('input[data-dag]:checked').length + ' van de ' + sec.querySelectorAll('input[data-dag]').length + ' oefendagen gedaan.' };
    });
  }
  function planHtml(per, onder) {
    var m = model(per);
    return '<section class="ot-plan"><h3>Jouw oefenplan</h3><ol>' + m.plan.map(function (t) { return '<li>' + esc(t) + '</li>' }).join('') + '</ol>' +
      (onder ? '<p class="ot-plan-onder">Onderaan deze pagina staan je uitwerkingen. Per vraag zie je wat je goed en fout deed, met uitleg hoe het moet.</p>' : '') +
      (APP ? '<p class="ot-plan-knop">' + m.ods.map(function (o) { return '<a class="on-knop on-knop-rand" href="../app/?vak=' + o.od + '">Instaptoets ' + VAK[o.od] + '</a>' }).join('') + '</p>' : '') + '</section>' + weekplanHtml(per) + hoeHtml();
  }
  function hoeHtml() {
    return '<section class="ot-hoe"><h3>Zo werkt Op Niveau</h3><ol class="ot-stap3">' + STAPPEN.map(function (s) { return '<li><b>' + s[0] + '</b>' + s[1] + '</li>' }).join('') + '</ol></section>';
  }
  var OUDER = 'Voor de ouder: wilt u dat uw kind verder oefent met dit weekplan? Op op-niveau.nl/groep8 leest u hoe. De eerste 7 dagen zijn gratis.';
  var OUDER_QR = 'Scan de code met de camera van uw telefoon, of typ het adres in op uw telefoon of computer.';
  var LET = 'Dit is een oefentoets van Op Niveau. Hij voorspelt niet je schooladvies en is niet de echte doorstroomtoets.';
  var QR_URL = 'https://op-niveau.nl/groep8/?van=uitslag';
  function qrSvg() { try { var c = qrcode(0, 'M'); c.addData(QR_URL); c.make(); return c.createSvgTag({ cellSize: 3, margin: 4, scalable: true }) } catch (e) { return '' } }
  // ---------- blad voor de ouder: past op één A4 ----------
  var BLAD = null;
  function ouderblad() {
    var per = {}, tijd = [];
    [1, 2].forEach(function (n) { if (KLAAR[n]) { Object.keys(KLAAR[n].per).forEach(function (od) { per[od] = KLAAR[n].per[od] }); tijd.push((n === 1 ? 'Rekenen' : 'Lezen en Taalverzorging') + ' in ' + minuten(KLAAR[n].tijd)) } });
    var nog = [1, 2].filter(function (n) { return !KLAAR[n] });
    var vandaag = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
    var sub = vandaag + ' · gemaakt: ' + tijd.join(' en ') + '.' + (nog.length ? ' ' + (nog[0] === 1 ? 'Rekenen' : 'Lezen en Taalverzorging') + ' is nog niet gemaakt.' : '');
    var fouten = []; [1, 2].forEach(function (n) { if (KLAAR[n]) KLAAR[n].alle.forEach(function (f) { if (!f.ok) fouten.push(f) }) });
    BLAD = { per: per, sub: sub, fouten: fouten };
    var alle = []; [1, 2].forEach(function (n) { if (KLAAR[n]) KLAAR[n].alle.forEach(function (f) { alle.push(f) }) });
    var h = '<article class="verhaal ot-blad"><div id="otBewaar" class="ot-geenprint"></div><div class="ot-bladkop"><div class="ot-bladtop"><img class="ot-bladlogo" src="../huisstijl/logo/woordmerk-algemeen-licht.svg" alt="Op Niveau" width="174" height="43"><span class="ot-bladsite">op-niveau.nl</span></div><h2>' + (nog.length ? (nog[0] === 2 ? 'Uitslag Rekenen' : 'Uitslag Lezen en Taalverzorging') : 'Uitslag oefentoets groep 8') + '</h2><p class="ot-bladsub">Oefentoets voor de doorstroomtoets</p><p>' + esc(sub) + '</p><div class="ot-regenboog"></div></div>' +
      onderdelen(per, nog[0]) + (nog.length ? hoeHtml() : planHtml(per, true)) +
      '<div class="ot-ouder"><div class="ot-ouderqr">' + qrSvg() + '</div><p>' + esc(OUDER) + ' ' + esc(OUDER_QR) + '</p></div>' +
      '<section class="ot-rapport ot-geenprint"><h2>' + (fouten.length ? 'Jouw uitwerkingen' : 'Alle vragen goed. Knap gedaan!') + '</h2><p class="zacht klein">Tik op een onderdeel om de uitwerkingen te zien.</p><div id="otLijst">' + groepen(per, fouten, fouten, false) + '</div>' +
      '<p class="knoppen"><button type="button" class="on-knop on-knop-rand" id="otAlles">Bekijk alle ' + alle.length + ' vragen</button></p></section>' +
      (fouten.length ? '<section class="ot-bladfouten ot-alleenprint"><h2>Uitwerkingen: wat nog niet goed ging</h2><ol class="ot-fouten">' + fouten.map(kaart).join('') + '</ol></section>' : '') +
      '<p class="ot-let">' + LET + '</p>' +
      '<div class="ot-bewaarkeuze ot-geenprint"><h3>Bewaar of print</h3><p class="knoppen"><button type="button" class="on-knop on-knop-actie" id="otPrint">Alleen de uitslag en het oefenplan</button>' + (fouten.length ? '<button type="button" class="on-knop on-knop-rand" id="otPrintAlles">Alles, met de uitwerkingen</button>' : '') + '</p></div>' +
      '<p class="knoppen ot-geenprint"><button type="button" class="on-knop on-knop-rand" id="otTerug">Terug naar de delen</button></p></article>';
    scherm(h); window.scrollTo(0, 0);
    $('#otPrint').onclick = function () { bewaar(false) }; var pa = $('#otPrintAlles'); if (pa) pa.onclick = function () { bewaar(true) };
    [].forEach.call(ot.querySelectorAll('.ot-od-nog [data-deel]'), function (b) { b.onclick = function () { begin(+b.dataset.deel) } });
    wisselAlles($('#otAlles'), per, alle, fouten);
    weekplanKoppel(per);
    $('#otTerug').onclick = start;
  }
  // ---------- bewaren: printen in de browser; in de winkel-app een plaatje (window.print werkt daar niet) ----------
  var WINKEL = /OpNiveauApp/.test(navigator.userAgent || '');
  // alles: true = uitslag, oefenplan en alle uitwerkingen; false = alleen uitslag en oefenplan op één blad (keuze Sander 28-12)
  function bewaar(alles) {
    BLAD.alles = !!alles;
    if (!WINKEL && typeof window.print === 'function') { try { document.documentElement.classList.toggle('ot-print-kort', !alles); window.print(); return } catch (e) {} }
    var knop = $(alles ? '#otPrintAlles' : '#otPrint'), tekst = knop ? knop.textContent : '';
    if (knop) { knop.disabled = true; knop.textContent = 'Even geduld…' }
    var klaarKnop = function () { if (knop) { knop.disabled = false; knop.textContent = tekst } };
    var bladen;
    try { bladen = tekenBladen() } catch (e) { klaarKnop(); return toonHulp([]) }
    var urls = bladen.map(function (cv) { return cv.toDataURL('image/png') });
    var files = [], wacht = bladen.length;
    bladen.forEach(function (cv, i) {
      cv.toBlob(function (blob) {
        try { if (blob) files[i] = new File([blob], 'uitslag-oefentoets-groep-8-' + (i + 1) + '.png', { type: 'image/png' }) } catch (e) {}
        if (--wacht) return;
        klaarKnop();
        files = files.filter(Boolean);
        if (files.length === bladen.length && navigator.canShare && navigator.share && navigator.canShare({ files: files })) {
          navigator.share({ files: files, title: 'Uitslag oefentoets groep 8' }).catch(function (e) { if (!e || e.name !== 'AbortError') toonHulp(urls) });
        } else toonHulp(urls);
      }, 'image/png');
    });
  }
  function tekstVersie() {
    var m = model(BLAD.per), t = ['Uitslag oefentoets groep 8 (Op Niveau)', BLAD.sub, ''];
    m.ods.forEach(function (o) { t.push(o.naam + ': ' + o.oordeel + ' (basis ' + o.basis[0] + ' van ' + o.basis[1] + ', pittig ' + o.pittig[0] + ' van ' + o.pittig[1] + ')'); o.punten.forEach(function (p) { t.push('- ' + p) }) });
    t.push('', 'Oefenplan:'); m.plan.forEach(function (p, i) { t.push((i + 1) + '. ' + p) });
    if (m.ods.length === 3) { var wp = weekplan(BLAD.per, planKeuze()); t.push('', 'Weekplan (' + wp.per + ' oefendagen per week, elke dag ongeveer 10 minuten):'); wp.dagen.forEach(function (d) { t.push('[ ] Oefendag ' + d.nr + ' (week ' + Math.ceil(d.nr / wp.per) + '): ' + NAAM[d.od] + (d.herh ? ', herhalen' : '') + ': ' + d.t) }) }
    if (BLAD.alles && BLAD.fouten.length) { t.push('', 'Uitwerkingen:'); BLAD.fouten.forEach(function (f) { var u = uitwerking(f); t.push('', 'Vraag ' + f.nr + ' (' + NAAM[f.x.od] + '): ' + u.vraag, 'Jouw antwoord: ' + u.jouw, 'Goed antwoord: ' + u.goed); if (u.waarom) t.push('Waarom niet? ' + u.waarom); if (u.bij) t.push('In de tekst staat: ' + citaat(u.bij)); u.stappen.forEach(function (x) { t.push('- ' + x) }) }) }
    t.push('', OUDER, LET); return t.join('\n');
  }
  function toonHulp(urls) {
    var d = $('#otBewaar'); if (!d) return; var url = urls && urls.length;
    d.innerHTML = '<div class="ot-hulp-blok" role="status"><p><b>' + (url ? 'Hier is het rapport als plaatje' + (urls.length > 1 ? ' (' + urls.length + ' bladzijden)' : '') + '.' : 'Bewaren lukt hier niet als plaatje.') + '</b> ' +
      (url ? 'Houd je vinger op een plaatje om het te bewaren, of maak een schermafbeelding.' : 'Maak een schermafbeelding van deze pagina.') + '</p>' +
      (url ? urls.map(function (u, i) { return '<img class="ot-plaatje" alt="Rapport oefentoets groep 8, bladzijde ' + (i + 1) + '" src="' + u + '">' }).join('') : '') +
      '<p class="knoppen"><button type="button" class="on-knop on-knop-rand" id="otKopie">Kopieer het rapport als tekst</button></p><p class="zacht" id="otKopieMelding" aria-live="polite"></p></div>';
    $('#otKopie').onclick = function () {
      var m = $('#otKopieMelding');
      try { navigator.clipboard.writeText(tekstVersie()).then(function () { m.textContent = 'Gekopieerd. Plak het in een bericht of notitie.' }, function () { m.textContent = 'Kopiëren lukt hier niet. Maak een schermafbeelding.' }) }
      catch (e) { m.textContent = 'Kopiëren lukt hier niet. Maak een schermafbeelding.' }
    };
    d.scrollIntoView({ block: 'start' });
  }
  // uitwerkingen op extra A4-bladen
  function tekenFouten() {
    var W = 1240, H = 1754, M = 80, uit = []; if (!BLAD.fouten.length) return uit;
    var font = (getComputedStyle(document.body).fontFamily || 'sans-serif'), c, y, cv;
    var F = function (w, px) { c.font = w + ' ' + px + 'px ' + font };
    var regels = function (t, maxW) { var w = String(t).split(' '), r = [], l = ''; w.forEach(function (x) { var p = l ? l + ' ' + x : x; if (c.measureText(p).width > maxW && l) { r.push(l); l = x } else l = p }); if (l) r.push(l); return r };
    var nieuw = function () { cv = document.createElement('canvas'); cv.width = W; cv.height = H; c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.textBaseline = 'top';
      c.fillStyle = '#0C1D48'; c.fillRect(0, 0, W, 110); c.fillStyle = '#fff'; F('800', 36); c.fillText('Uitwerkingen: wat nog niet goed ging', M, 36); y = 150; uit.push(cv) };
    // eerst de regels van één vraag opmeten, zodat een vraag niet over twee bladen valt
    var blokken = BLAD.fouten.map(function (f) {
      var u = uitwerking(f), r = [];
      r.push(['700', 19, '#33405F', 'Vraag ' + f.nr + ' · ' + NAAM[f.x.od] + ' · ' + (f.x.q.soort === 'basis' ? 'basisvraag' : 'pittige vraag')]);
      r.push(['700', 22, '#0C1D48', u.vraag]);
      if (u.fig) { var fd = document.createElement('div'); fd.innerHTML = u.fig; var rijen = fd.querySelectorAll('tr');
        if (rijen.length && !fd.querySelector('svg')) [].forEach.call(rijen, function (tr) { r.push(['400', 19, '#33405F', [].map.call(tr.children, function (c) { return c.textContent.trim() }).filter(Boolean).join('  |  ')]) });
        else r.push(['400', 19, '#33405F', '(Bij deze vraag hoort een plaatje. Je ziet het in het rapport op het scherm.)']) }
      r.push(['700', 21, '#8E2A1F', '✗ Jouw antwoord: ' + u.jouw]);
      r.push(['700', 21, '#235A1F', '✓ Goed antwoord: ' + u.goed]);
      if (u.waarom) r.push(['400', 20, '#0C1D48', 'Waarom niet? ' + u.waarom]);
      if (u.bij) r.push(['400', 20, '#0C1D48', 'In de tekst staat: ' + citaat(u.bij)]);
      if (u.stappen.length) { r.push(['700', 20, '#B35F00', u.kop]); u.stappen.forEach(function (t, i) { r.push(['400', 20, '#0C1D48', (u.stappen.length > 1 ? (i + 1) + '. ' : '') + t]) }) }
      return r;
    });
    nieuw();
    blokken.forEach(function (r) {
      var hoog = 30; r.forEach(function (x) { F(x[0], x[1]); hoog += regels(x[3], W - 2 * M - 40).length * (x[1] + 8) + 2 });
      if (y + hoog > H - 90) nieuw();
      c.strokeStyle = '#E3E1DC'; c.lineWidth = 2; c.strokeRect(M, y, W - 2 * M, hoog - 10); c.fillStyle = '#F08A09'; c.fillRect(M, y, 6, hoog - 10);
      var yy = y + 14; r.forEach(function (x) { F(x[0], x[1]); c.fillStyle = x[2]; regels(x[3], W - 2 * M - 40).forEach(function (l) { c.fillText(l, M + 24, yy); yy += x[1] + 8 }); yy += 2 });
      y += hoog + 10;
    });
    uit.forEach(function (b, i) { var cc = b.getContext('2d'); cc.fillStyle = '#5A6480'; cc.font = '400 20px ' + font; cc.fillText('Op Niveau · op-niveau.nl · bladzijde ' + (i + 2), M, H - 60) });
    return uit;
  }
  // A4 staand op 150 dpi, met de hand getekend (geen html2canvas)
  var LOGO = new Image(); LOGO.src = '../huisstijl/logo/woordmerk-algemeen-licht.svg';
  function tekenWeekplan() {
    if (model(BLAD.per).ods.length < 3) return [];
    var W = 1240, H = 1754, M = 80, cv = document.createElement('canvas'), c = cv.getContext('2d'), y;
    var font = (getComputedStyle(document.body).fontFamily || 'sans-serif'), F = function (w, px) { c.font = w + ' ' + px + 'px ' + font };
    var schrijf = function (t, x, maxW, lh) { var w = String(t).split(' '), l = ''; w.forEach(function (z) { var p = l ? l + ' ' + z : z; if (c.measureText(p).width > maxW && l) { c.fillText(l, x, y); y += lh; l = z } else l = p }); if (l) { c.fillText(l, x, y); y += lh } };
    cv.width = W; cv.height = H; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.textBaseline = 'top';
    c.fillStyle = '#0C1D48'; c.fillRect(0, 0, W, 110); c.fillStyle = '#fff'; F('800', 36); c.fillText('Jouw weekplan', M, 36);
    var k = planKeuze(), wp = weekplan(BLAD.per, k); y = 140;
    c.fillStyle = '#0C1D48'; F('400', 22); schrijf(wp.per + ' oefendagen per week, elke dag ongeveer 10 minuten met één onderwerp. Eerst wat nog niet goed ging, daarna komt elk onderwerp nog een keer terug.', M, W - 2 * M, 30);
    y += 10; var kol = 2, kb = (W - 2 * M - 30) / kol, y0 = y, rij = 0;
    for (var wk = 0; wk < wp.weken; wk++) {
      var x = M + (wk % kol) * (kb + 30); if (wk % kol === 0 && wk) { y0 = rij; } y = y0;
      F('800', 24); c.fillStyle = '#18337F'; c.fillText('Week ' + (wk + 1), x, y); y += 36;
      wp.dagen.slice(wk * wp.per, (wk + 1) * wp.per).forEach(function (d) {
        var af = k.af.indexOf(d.nr) >= 0; c.strokeStyle = '#0C1D48'; c.lineWidth = 2; c.strokeRect(x, y + 2, 22, 22); if (af) { F('800', 22); c.fillStyle = '#235A1F'; c.fillText('✓', x + 3, y) }
        c.fillStyle = '#0C1D48'; F('700', 20); c.fillText('Oefendag ' + d.nr + ' · ' + NAAM[d.od] + (d.herh ? ' · herhalen' : ''), x + 34, y + 2); y += 28;
        F('400', 19); c.fillStyle = '#33405F'; var x0 = x + 34; schrijf(d.t, x0, kb - 40, 25); y += 10;
      });
      rij = Math.max(rij, y + 14);
    }
    y = Math.max(y, rij) + 10; c.fillStyle = '#0C1D48'; F('400', 20);
    schrijf('Zo oefen je: met een account open je in de app het vak. De app kiest de vragen op jouw niveau. Zonder account maak je de vragen van dit onderwerp nog eens zelf, zonder te kijken. Ging een vraag fout, lees dan eerst de uitleg.', M, W - 2 * M, 28);
    y += 6; schrijf('Een dag gemist? Geen probleem. Ga gewoon verder met de volgende oefendag.', M, W - 2 * M, 28);
    return [cv];
  }
  function tekenBladen() { var b = [tekenBlad()].concat(tekenWeekplan()); return BLAD.alles ? b.concat(tekenFouten()) : b }
  function tekenBlad() {
    var W = 1240, H = 1754, M = 80, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), font = (getComputedStyle(document.body).fontFamily || 'sans-serif'), y = 0, m = model(BLAD.per);
    var F = function (w, px) { c.font = w + ' ' + px + 'px ' + font };
    var regels = function (t, maxW) { var w = String(t).split(' '), r = [], l = ''; w.forEach(function (x) { var p = l ? l + ' ' + x : x; if (c.measureText(p).width > maxW && l) { r.push(l); l = x } else l = p }); if (l) r.push(l); return r };
    var schrijf = function (t, x, maxW, lh) { regels(t, maxW).forEach(function (r) { c.fillText(r, x, y); y += lh }) };
    var rond = function (x, yy, w, h, r) { c.beginPath(); c.moveTo(x + r, yy); c.arcTo(x + w, yy, x + w, yy + h, r); c.arcTo(x + w, yy + h, x, yy + h, r); c.arcTo(x, yy + h, x, yy, r); c.arcTo(x, yy, x + w, yy, r); c.closePath() };
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.textBaseline = 'top';
    c.fillStyle = '#0C1D48'; c.fillRect(0, 0, W, 250);
    var gr = c.createLinearGradient(0, 0, W, 0); ['#F26B1D', '#F7C948', '#22B8A7', '#7B55D6'].forEach(function (k, i) { gr.addColorStop(i / 3, k) }); c.fillStyle = gr; c.fillRect(0, 250, W, 12);
    if (LOGO.complete && LOGO.naturalWidth) c.drawImage(LOGO, M, 34, 216, 53); else { c.fillStyle = '#F08A09'; F('800', 34); c.fillText('Op Niveau', M, 44) }
    c.fillStyle = '#DCE1EC'; F('600', 26); var st = 'op-niveau.nl'; c.fillText(st, W - M - c.measureText(st).width, 50);
    c.fillStyle = '#fff'; F('800', 56); c.fillText('Uitslag oefentoets groep 8', M, 112); c.fillStyle = '#F7C948'; F('700', 28); c.fillText('Oefentoets voor de doorstroomtoets', M, 178); c.fillStyle = '#DCE1EC'; F('400', 24); c.fillText(BLAD.sub, M, 214);
    y = 312;
    var kw = (W - 2 * M - 2 * 24) / 3;
    m.ods.forEach(function (o, i) {
      var x = M + i * (kw + 24), y0 = 252; c.strokeStyle = '#E3E1DC'; c.lineWidth = 2; rond(x, y0, kw, 470, 18); c.stroke();
      c.fillStyle = KLEUR[o.st]; c.fillRect(x, y0 + 18, 8, 434);
      y = y0 + 22; c.fillStyle = '#0C1D48'; F('800', 34); c.fillText(o.naam, x + 28, y); y += 52;
      c.fillStyle = KLEUR[o.st]; F('800', 25); schrijf(o.oordeel, x + 28, kw - 48, 32); y += 10;
      c.fillStyle = '#0C1D48'; F('400', 24); c.fillText('Basis: ' + o.basis[0] + ' van ' + o.basis[1] + ' goed', x + 28, y); y += 34; c.fillText('Pittig: ' + o.pittig[0] + ' van ' + o.pittig[1] + ' goed', x + 28, y); y += 46;
      F('700', 24); c.fillText(o.punten.length ? 'Oefenpunten' : 'Alles goed!', x + 28, y); y += 34; F('400', 22);
      o.punten.forEach(function (p) { var r = regels(p, kw - 76); r.forEach(function (l, j) { if (j === 0) { c.fillStyle = KLEUR[o.st]; c.fillText('•', x + 28, y) } c.fillStyle = '#0C1D48'; c.fillText(l, x + 50, y); y += 28 }); y += 6 });
    });
    y = 760; c.fillStyle = '#0C1D48'; F('800', 34); c.fillText('Jouw oefenplan', M, y); y += 52; F('400', 25);
    m.plan.forEach(function (p, i) { c.fillStyle = '#F08A09'; F('800', 25); c.fillText((i + 1) + '.', M, y); c.fillStyle = '#0C1D48'; F('400', 25); schrijf(p, M + 40, W - 2 * M - 40, 34); y += 10 });
    y += 14; c.fillStyle = '#0C1D48'; F('800', 34); c.fillText('Zo werkt Op Niveau', M, y); y += 52;
    var sw = (W - 2 * M - 2 * 24) / 3, sy = y;
    STAPPEN.forEach(function (s, i) {
      var x = M + i * (sw + 24); c.fillStyle = '#F5F6F9'; rond(x, sy, sw, 210, 16); c.fill();
      c.fillStyle = '#F08A09'; c.beginPath(); c.arc(x + 40, sy + 42, 22, 0, 7); c.fill(); c.fillStyle = '#fff'; F('800', 26); c.textAlign = 'center'; c.fillText(String(i + 1), x + 40, sy + 29); c.textAlign = 'left';
      c.fillStyle = '#0C1D48'; F('800', 25); for (var fs = 25; fs > 16 && c.measureText(s[0]).width > sw - 90; fs--) F('800', fs - 1); c.fillText(s[0], x + 74, sy + 30); y = sy + 82; F('400', 22); schrijf(s[1], x + 24, sw - 48, 29);
    });
    y = sy + 240;
    var qy = y; c.fillStyle = '#FFF6E5'; rond(M, qy, W - 2 * M, 272, 16); c.fill();
    // QR: zwart op wit, met een witte rand van 4 vakjes (anders leest een camera hem slecht)
    try { var q = qrcode(0, 'M'); q.addData(QR_URL); q.make(); var n = q.getModuleCount(), cs = Math.floor(240 / (n + 8)), qx = M + 16, qy2 = qy + 16; c.fillStyle = '#fff'; c.fillRect(qx, qy2, (n + 8) * cs, (n + 8) * cs); c.fillStyle = '#000';
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(qx + (k + 4) * cs, qy2 + (r + 4) * cs, cs, cs) } catch (e) {}
    y = qy + 70; c.fillStyle = '#0C1D48'; F('400', 25); schrijf(OUDER + ' ' + OUDER_QR, M + 300, W - 2 * M - 330, 34);
    y = qy + 292; c.fillStyle = '#5A6480'; F('400', 21); schrijf(LET, M, W - 2 * M, 28); y += 4; c.fillText('op-niveau.nl', M, y);
    return cv;
  }
  if (APP) { if (/[?&]uitslag=1\b/.test(location.search) && (KLAAR[1] || KLAAR[2])) ouderblad(); else start(); return }
  // Website op een telefoon of tablet: grote downloadknop bovenaan voor de eigen winkel.
  // Komt de bezoeker via een link met ?van= (Facebook, mail), dan gaan we één keer per sessie vanzelf naar de winkel.
  // Wie via Google komt (zonder ?van=), ziet gewoon de uitleg. De bezoekersteller (teller.js) telt ?van= eerst.
  var ua = navigator.userAgent || '', WK = typeof OP_NIVEAU_WINKELS === 'object' ? OP_NIVEAU_WINKELS : {};
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  var winkel = ios ? WK.ios : android ? WK.android : '';
  if (winkel) {
    var art = ot.querySelector('article'), k = document.createElement('p');
    k.className = 'knoppen ot-groot';
    k.innerHTML = '<a class="on-knop on-knop-actie" id="otWinkel" href="' + esc(winkel) + '">Download de gratis app in ' + (ios ? 'de App Store' : 'Google Play') + '</a>';
    art.insertBefore(k, art.firstChild);
    $('#otWinkel').onclick = function () { tel('oefentoets-groep-8-winkel') };
    var door = false; try { door = /[?&]van=[a-z0-9-]{2,}/i.test(location.search) && sessionStorage.getItem('opn-ot8-door') !== '1'; if (door) sessionStorage.setItem('opn-ot8-door', '1') } catch (e) { door = false }
    if (door) setTimeout(function () { tel('oefentoets-groep-8-winkel'); location.href = winkel }, 900);
  }
  // Website: de toets gaat alleen open in de app. Op een groot scherm een QR-code naar deze pagina (voor de telefoon of tablet).
  try {
    if (window.matchMedia && matchMedia('(min-width: 800px) and (pointer: fine)').matches && typeof qrcode === 'function') {
      var c = qrcode(0, 'M'); c.addData('https://op-niveau.nl/oefentoets-groep-8/?van=qr'); c.make();
      $('#otQr').innerHTML = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); $('#otQrBlok').hidden = false;
    }
  } catch (e) {}
})();
