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
  var KLAAR = {};             // uitslag per deel, alleen zolang de pagina open is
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
      '<p class="ot-let">Dit is een oefentoets van Op Niveau. Hij voorspelt niet je schooladvies en is niet de echte doorstroomtoets.</p>' +
      (APP ? '<p class="knoppen"><a class="on-knop on-knop-rand" href="../app/">Terug naar alle vakken</a></p>' : '') + '</article>';
    scherm(h);
    [].forEach.call(ot.querySelectorAll('[data-deel]'), function (b) { b.onclick = function () { begin(+b.dataset.deel) } });
    var bl = $('#otBlad'); if (bl) bl.onclick = ouderblad;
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
      h += '</div>';
    } else {
      h += '<div class="ot-vraag"><div class="ot-v vraag">' + q.vraag + '</div>' + (q.fig || '');
      if (q.vorm === 'mc') h += '<div class="ot-opties">' + q.opties.map(function (o, i) { return '<button type="button" class="ot-optie" data-i="' + i + '">' + esc(o.t) + '</button>' }).join('') + '</div>';
      else h += '<form class="ot-open" id="otForm"><label class="vh" for="otIn">Je antwoord</label>' + (q.eenheid === '€' ? '<span class="ot-eenheid">€</span>' : '') + '<input id="otIn" type="text" inputmode="' + (typeof q.antw === 'number' ? 'decimal' : 'text') + '" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="30">' + (q.eenheid && q.eenheid !== '€' ? '<span class="ot-eenheid">' + esc(q.eenheid) + '</span>' : '') + '<button type="submit" class="on-knop on-knop-actie">Volgende</button></form>';
      h += '</div>';
    }
    h += '<p class="ot-terug">' + (S.i > 0 ? '<button type="button" class="k-link" id="otVorige">← Vorige vraag</button>' : '<button type="button" class="k-link" id="otStop">← Terug naar de delen</button>') + '</p>';
    scherm(h);
    var eerder = S.antw[S.i];
    [].forEach.call(ot.querySelectorAll('.ot-optie'), function (b) { if (eerder != null && String(eerder) === b.dataset.i) { b.classList.add('ot-gekozen'); b.setAttribute('aria-pressed', 'true') } });
    [].forEach.call(ot.querySelectorAll('.ot-zin'), function (b) { if (eerder && eerder[0] === +b.dataset.a && eerder[1] === +b.dataset.z) b.classList.add('ot-gekozen') });
    [].forEach.call(ot.querySelectorAll('.ot-optie'), function (b) { b.onclick = function () { var d = b.dataset.i; antwoord(/^\d+$/.test(d) ? +d : d) } });
    [].forEach.call(ot.querySelectorAll('.ot-zin'), function (b) { b.onclick = function () { antwoord([+b.dataset.a, +b.dataset.z]) } });
    var f = $('#otForm'); if (f) { var inp = $('#otIn'); if (S.antw[S.i] != null) inp.value = S.antw[S.i]; inp.focus(); f.onsubmit = function (e) { e.preventDefault(); if (!inp.value.trim()) { inp.focus(); return } antwoord(inp.value.trim()) } }
    var vg = $('#otVorige'); if (vg) vg.onclick = function () { S.i--; vraag() };
    var sp = $('#otStop'); if (sp) sp.onclick = start;
  }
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
    var L = DELEN[S.deel].lijst, per = {}, fout = [];
    L.forEach(function (x, i) {
      var r = per[x.od] = per[x.od] || { basis: [0, 0], pittig: [0, 0], pb: [], pp: [] }, ok = klopt(x, S.antw[i]);
      r[x.q.soort][1]++; if (ok) r[x.q.soort][0]++;
      else { fout.push({ x: x, a: S.antw[i], nr: i + 1 }); var p = punt(x), l = x.q.soort === 'basis' ? r.pb : r.pp; if (l.indexOf(p) < 0) l.push(p) }
    });
    // oefenpunten: eerst die van foute basisvragen, dan die van foute pittige vragen
    Object.keys(per).forEach(function (od) { var r = per[od]; r.punten = r.pb.concat(r.pp.filter(function (p) { return r.pb.indexOf(p) < 0 })); delete r.pb; delete r.pp });
    KLAAR[S.deel] = { tijd: Date.now() - S.start, per: per };
    var h = '<article class="verhaal ot-uitslag"><h2>' + DELEN[S.deel].titel + ': klaar!</h2><p>' + (APP ? 'Je was ' : 'Uw kind was ') + minuten(KLAAR[S.deel].tijd) + ' bezig.</p>';
    h += onderdelen(per);
    h += '<p class="knoppen">' + (APP ? '<button type="button" class="on-knop on-knop-actie" id="otBlad">Laat dit aan je ouder zien</button>' : '<button type="button" class="on-knop on-knop-actie" id="otBlad">Bewaar of print de uitslag</button>') +
      '<button type="button" class="on-knop on-knop-rand" id="otDelen">' + (KLAAR[S.deel === 1 ? 2 : 1] ? 'Terug naar de delen' : 'Maak nu deel ' + (S.deel === 1 ? 2 : 1)) + '</button></p>';
    if (!APP) h += '<div class="ot-verder"><h2>Verder oefenen op het eigen niveau?</h2><p>Met Op Niveau oefent uw kind elke dag kort rekenen, taal, begrijpend lezen en nog zeven andere vakken. Bij een fout krijgt uw kind uitleg. De app onthoudt wat het nog moet herhalen.</p><p class="knoppen"><a class="on-knop on-knop-actie" id="otAanmelden" href="../account.html?aanmelden=1">Start 7 dagen gratis</a></p></div>';
    if (fout.length) {
      h += '<h2>Bekijk de vragen die nog niet goed gingen</h2><ol class="ot-fouten">' + fout.map(function (f) {
        var x = f.x, q = x.q, vr, uitleg = '';
        if (x.od === 'lezen') { vr = esc(q.v); uitleg = q.uitleg }
        else { vr = esc(alleenVraag(q.vraag)); if (q.vorm === 'mc' && typeof f.a === 'number' && q.opties[f.a]) uitleg = q.opties[f.a].fb || '' }
        return '<li class="ot-uw"><p class="ot-uw-kop"><span class="ot-uw-nr">Vraag ' + f.nr + '</span> ' + NAAM[x.od] + (x.tk ? ' · ' + esc(x.tk.titel) : '') + ' · ' + (q.soort === 'basis' ? 'basisvraag' : 'pittige vraag') + '</p>' +
          '<p class="ot-uw-v">' + vr + '</p>' +
          '<div class="ot-uw-ant"><p class="ot-uw-jij"><span>Jouw antwoord</span>' + esc(jouwTekst(x, f.a)) + '</p><p class="ot-uw-goed"><span>Goed antwoord</span>' + esc(goedTekst(x)) + '</p></div>' +
          '<p class="ot-uw-uitleg">' + (uitleg ? esc(kaal(uitleg)) : '<b>Oefenpunt:</b> ' + esc(punt(x))) + '</p></li>';
      }).join('') + '</ol>';
    } else h += '<p><b>Alle vragen goed. Knap gedaan!</b></p>';
    h += '<p class="ot-let">Dit is een oefentoets van Op Niveau. Hij voorspelt niet je schooladvies en is niet de echte doorstroomtoets.</p>';
    if (APP) h += '<p class="knoppen"><a class="on-knop on-knop-rand" href="../app/">Terug naar alle vakken</a></p>';
    h += '</article>';
    S = null; scherm(h);
    $('#otBlad').onclick = ouderblad;
    $('#otDelen').onclick = function () { var ander = KLAAR[1] && !KLAAR[2] ? 2 : KLAAR[2] && !KLAAR[1] ? 1 : 0; if (ander) begin(ander); else start() };
    var am = $('#otAanmelden'); if (am) am.onclick = function () { tel('oefentoets-groep-8-aanmelden') };
  }
  function onderdelen(per) {
    return '<div class="ot-scores">' + ['rekenen', 'lezen', 'taal'].filter(function (od) { return per[od] }).map(function (od) {
      var r = per[od];
      return '<section class="ot-od"><h3>' + NAAM[od] + ': ' + oordeel(r) + '</h3>' +
        '<p>Basisvragen: ' + r.basis[0] + ' van ' + r.basis[1] + ' goed. Pittige vragen: ' + r.pittig[0] + ' van ' + r.pittig[1] + ' goed.</p>' +
        (r.punten.length ? '<p class="ot-pkop">Oefenpunten</p><ul class="ot-punten">' + r.punten.slice(0, 3).map(function (p) { return '<li>' + esc(p) + '</li>' }).join('') + '</ul>' : '<p>Alle vragen van dit onderdeel goed.</p>') + '</section>';
    }).join('') + '</div>';
  }
  // ---------- blad voor de ouder: past op één A4 ----------
  function ouderblad() {
    var per = {}, tijd = [];
    [1, 2].forEach(function (n) { if (KLAAR[n]) { Object.keys(KLAAR[n].per).forEach(function (od) { per[od] = KLAAR[n].per[od] }); tijd.push('deel ' + n + ' in ' + minuten(KLAAR[n].tijd)) } });
    var nog = [1, 2].filter(function (n) { return !KLAAR[n] });
    var vandaag = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
    var h = '<article class="verhaal ot-blad"><h2>Uitslag oefentoets groep 8</h2><p class="zacht">' + esc(vandaag) + ' · gemaakt: ' + tijd.join(' en ') + '.' + (nog.length ? ' Deel ' + nog[0] + ' is nog niet gemaakt.' : '') + '</p>' +
      onderdelen(per) +
      '<p class="ot-uitleg klein">Basisvragen gaan over wat de meeste kinderen eind groep 8 beheersen. Pittige vragen zijn moeilijker. Gaat de basis nog niet goed, oefen dan eerst die onderwerpen, kort en vaak.</p>' +
      '<p class="ot-let">Dit is een oefentoets van Op Niveau. Hij voorspelt niet je schooladvies en is niet de echte doorstroomtoets.</p>' +
      '<p class="ot-printvoet">Op Niveau · op-niveau.nl</p>' +
      '<p class="knoppen ot-geenprint"><button type="button" class="on-knop on-knop-actie" id="otPrint">Bewaar of print</button><button type="button" class="on-knop on-knop-rand" id="otTerug">Terug</button></p></article>';
    scherm(h);
    $('#otPrint').onclick = function () { window.print() };
    $('#otTerug').onclick = start;
  }
  if (APP) { start(); return }
  // Website: de toets gaat alleen open in de app. Op een groot scherm een QR-code naar deze pagina (voor de telefoon of tablet).
  try {
    if (window.matchMedia && matchMedia('(min-width: 800px) and (pointer: fine)').matches && typeof qrcode === 'function') {
      var c = qrcode(0, 'M'); c.addData('https://op-niveau.nl/oefentoets-groep-8/?van=qr'); c.make();
      $('#otQr').innerHTML = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); $('#otQrBlok').hidden = false;
    }
  } catch (e) {}
})();
