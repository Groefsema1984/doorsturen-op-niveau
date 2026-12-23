/* Oefentoets groep 8 op op-niveau.nl (23-12-2026).
   Vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen (vragen.js).
   Anoniem door ontwerp: geen account, niets op het apparaat bewaard, niets over het kind naar een server.
   Alleen aan het eind één anonieme tel "oefentoets afgemaakt" (een aantal per dag, zoals de bezoekersteller). */
(function () {
  'use strict';
  var V = OT_VRAGEN, $ = function (s) { return document.querySelector(s) }, ot = $('#ot');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };
  var kaal = function (s) { return String(s || '').replace(/<span class="gat"><\/span>/g, '___').replace(/<br\s*\/?>|<\/(p|div|li|tr|td|th)>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim() };
  var DEEL = { lezen: 'Lezen', taal: 'Taalverzorging', rekenen: 'Rekenen' };
  // volgorde: lezen, taalverzorging, rekenen
  var LIJST = [];
  V.lezen.vragen.forEach(function (q, i) { LIJST.push({ deel: 'lezen', q: q, nr: i }) });
  V.taal.forEach(function (q) { LIJST.push({ deel: 'taal', q: q }) });
  V.rekenen.forEach(function (q) { LIJST.push({ deel: 'rekenen', q: q }) });
  var S = { i: 0, antw: [] };

  function tel(naam) {
    try {
      if (location.hostname !== 'op-niveau.nl') return;
      fetch('https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller', { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ actie: 'tel', p: '/klik/' + naam, b: 'direct' }) }).catch(function () {});
    } catch (e) {}
  }
  function getal(s) {
    var t = String(s).replace(/€|euro/gi, '').replace(/\s+/g, '').replace(/[a-zA-Z°]+$/, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');   // 1.500 of 1.500,5
    t = t.replace(',', '.').replace(/[.,]-$/, '');
    return /^-?\d+(\.\d+)?$/.test(t) ? parseFloat(t) : NaN;
  }
  function klopt(x, a) {
    var q = x.q;
    if (x.deel === 'lezen') {
      if (q.vorm === 'mc') return a === q.o.findIndex(function (o) { return o.ok });
      if (q.vorm === 'wn') return a === q.ok;
      if (q.vorm === 'klik') return q.ok.some(function (p) { return a && p[0] === a[0] && p[1] === a[1] });
    }
    if (q.vorm === 'mc') return a === q.opties.findIndex(function (o) { return o.goed });
    if (typeof q.antw === 'number') { var g = getal(a); return !isNaN(g) && Math.abs(g - q.antw) < 1e-9 }
    return String(a || '').trim().replace(/\s+/g, ' ').toLowerCase() === String(q.antw).trim().toLowerCase();
  }
  function tekstHtml(klik, alleenAl) {
    return '<div class="ot-tekst' + (klik ? ' ot-tekst-vol' : '') + '"><h2>' + esc(V.lezen.titel) + '</h2>' + V.lezen.al.map(function (al, ai) {
      return '<p><span class="ot-alnr">' + (ai + 1) + '</span>' + al.map(function (z, zi) {
        var mag = klik && (alleenAl == null || alleenAl === ai);
        return mag ? '<button type="button" class="ot-zin" data-a="' + ai + '" data-z="' + zi + '">' + esc(z) + '</button> ' : esc(z) + ' ';
      }).join('') + '</p>';
    }).join('') + '</div>';
  }
  function alleenVraag(html) {
    var d = document.createElement('div'); d.innerHTML = String(html || '').replace(/<span class="gat"><\/span>/g, '___').replace(/<br\s*\/?>/g, ' ');
    [].forEach.call(d.querySelectorAll('.bron,.fig,svg'), function (e) { e.remove() });
    [].forEach.call(d.querySelectorAll('.breuk'), function (e) { var t = e.querySelector('sup'), n = e.querySelector('sub'); if (t && n) e.textContent = ' ' + t.textContent + '/' + n.textContent + ' ' });
    return d.textContent.replace(/\s+/g, ' ').replace(/\s([.,?!])/g, '$1').trim();
  }
  function scherm(html) { ot.innerHTML = html; window.scrollTo(0, Math.max(0, ot.getBoundingClientRect().top + window.scrollY - 90)); }
  function vraag() {
    var x = LIJST[S.i], q = x.q, n = LIJST.length, h = '';
    h += '<div class="ot-voortgang"><span>' + DEEL[x.deel] + '</span><span>Vraag ' + (S.i + 1) + ' van ' + n + '</span></div><div class="ot-balk"><span class="ot-b' + Math.round(S.i / n * 20) + '"></span></div>';
    if (x.deel === 'lezen') {
      h += tekstHtml(q.vorm === 'klik', q.al);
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
    h += '<p class="ot-terug">' + (S.i > 0 ? '<button type="button" class="k-link" id="otVorige">← Vorige vraag</button>' : '') + '</p>';
    scherm(h);
    var eerder = S.antw[S.i];
    [].forEach.call(ot.querySelectorAll('.ot-optie'), function (b) { if (eerder != null && String(eerder) === b.dataset.i) { b.classList.add('ot-gekozen'); b.setAttribute('aria-pressed', 'true') } });
    [].forEach.call(ot.querySelectorAll('.ot-zin'), function (b) { if (eerder && eerder[0] === +b.dataset.a && eerder[1] === +b.dataset.z) b.classList.add('ot-gekozen') });
    [].forEach.call(ot.querySelectorAll('.ot-optie'), function (b) { b.onclick = function () { var d = b.dataset.i; antwoord(/^\d+$/.test(d) ? +d : d) } });
    [].forEach.call(ot.querySelectorAll('.ot-zin'), function (b) { b.onclick = function () { antwoord([+b.dataset.a, +b.dataset.z]) } });
    var f = $('#otForm'); if (f) { var inp = $('#otIn'); if (S.antw[S.i] != null) inp.value = S.antw[S.i]; inp.focus(); f.onsubmit = function (e) { e.preventDefault(); if (!inp.value.trim()) { inp.focus(); return } antwoord(inp.value.trim()) } }
    var vg = $('#otVorige'); if (vg) vg.onclick = function () { S.i--; vraag() };
  }
  function antwoord(a) { S.antw[S.i] = a; S.i++; if (S.i < LIJST.length) vraag(); else uitslag() }
  var TIPS = {
    rekenen: ['Laat uw kind bij een verhaalsom eerst in eigen woorden zeggen wat er gevraagd wordt.', 'Reken samen met echte dingen: korting in de winkel, een treinreis, een recept voor meer personen.', 'Oefen vaak en kort, bijvoorbeeld tien minuten per dag, en laat uw kind een fout opnieuw proberen.'],
    taal: ['Laat uw kind bij een werkwoord eerst kijken: is het de persoonsvorm, of een voltooid deelwoord? Kies dan de regel.', 'Lees een eigen tekst samen hardop terug; zo vallen fouten sneller op.', 'Oefen elke keer een paar lastige woorden en herhaal ze een paar dagen later.'],
    lezen: ['Lees samen een nieuwsbericht voor kinderen en vraag: wat is het belangrijkste dat de schrijver wil zeggen?', 'Laat uw kind bij een vraag het stukje in de tekst aanwijzen waar het antwoord staat.', 'Lees elke dag een kwartier iets wat uw kind leuk vindt. Dat helpt meer dan één lange oefensessie.']
  };
  function goedTekst(x) {
    var q = x.q;
    if (x.deel === 'lezen') {
      if (q.vorm === 'mc') return q.o.find(function (o) { return o.ok }).t;
      if (q.vorm === 'wn') return { waar: 'Waar', niet: 'Niet waar', staat: 'Staat niet in de tekst' }[q.ok];
      var p = q.ok[0]; return (q.ok.length > 1 ? 'bijvoorbeeld ' : '') + '"' + V.lezen.al[p[0]][p[1]] + '"';
    }
    if (q.vorm === 'mc') return q.opties.find(function (o) { return o.goed }).t;
    var w = typeof q.antw === 'number' ? (q.eenheid === '€' ? q.antw.toFixed(2) : String(q.antw)).replace('.', ',') : String(q.antw);
    return q.eenheid === '€' ? '€ ' + w : w + (q.eenheid ? ' ' + q.eenheid : '');
  }
  function uitslag() {
    tel('oefentoets-groep-8-af');
    var per = { lezen: [0, 0], taal: [0, 0], rekenen: [0, 0] }, fout = [];
    LIJST.forEach(function (x, i) { var ok = klopt(x, S.antw[i]); per[x.deel][1]++; if (ok) per[x.deel][0]++; else fout.push({ x: x, a: S.antw[i] }) });
    // tips voor het onderdeel met de laagste score in procenten; bij gelijke score de meeste fouten
    var mis = function (d) { return per[d][1] - per[d][0] }, pct = function (d) { return per[d][0] / per[d][1] };
    var zwak = Object.keys(per).sort(function (a, b) { return pct(a) - pct(b) || mis(b) - mis(a) })[0];
    var h = '<article class="verhaal ot-uitslag"><h2>De uitslag</h2><div class="ot-scores">' + Object.keys(per).map(function (d) {
      var p = per[d], pct = Math.round(p[0] / p[1] * 100);
      return '<div class="ot-score"><b>' + DEEL[d] + '</b><span class="ot-getal">' + p[0] + ' van de ' + p[1] + ' (' + pct + '%)</span><span class="ot-balk"><span class="ot-b' + Math.round(pct / 5) + '"></span></span></div>';
    }).join('') + '</div>';
    h += '<p class="ot-let">Dit is een oefentoets, geen officiële toets. De uitslag zegt iets over deze ' + LIJST.length + ' vragen. Hij voorspelt geen schooladvies.</p>';
    if (fout.length) h += '<h2>Drie tips voor thuis: ' + DEEL[zwak].toLowerCase() + '</h2><ol>' + TIPS[zwak].map(function (t) { return '<li>' + esc(t) + '</li>' }).join('') + '</ol>';
    else h += '<p><b>Alle vragen goed. Knap gedaan!</b> Blijf kort en vaak oefenen, dan blijft het ook goed gaan.</p>';
    h += '<div class="ot-verder"><h2>Verder oefenen op het eigen niveau?</h2><p>Met Op Niveau oefent uw kind elke dag kort rekenen, taal, begrijpend lezen en nog zeven andere vakken. Bij een fout krijgt uw kind uitleg. De app onthoudt wat het nog moet herhalen.</p><p class="knoppen"><a class="on-knop on-knop-actie" id="otAanmelden" href="../account.html?aanmelden=1">Start 7 dagen gratis</a></p></div>';
    if (fout.length) {
      h += '<h2>Bekijk de vragen die nog niet goed gingen</h2><ol class="ot-fouten">' + fout.map(function (f) {
        var x = f.x, q = x.q, vr, uitleg = '';
        if (x.deel === 'lezen') { vr = esc(q.v); uitleg = q.uitleg }
        else {
          vr = esc(alleenVraag(q.vraag));
          if (q.vorm === 'mc' && typeof f.a === 'number' && q.opties[f.a]) uitleg = q.opties[f.a].fb || '';
        }
        return '<li><span class="zacht klein">' + DEEL[x.deel] + '</span><br>' + vr + '<br><b>Goed antwoord:</b> ' + esc(goedTekst(x)) + (uitleg ? '<br><span class="zacht">' + esc(kaal(uitleg)) + '</span>' : '') + '</li>';
      }).join('') + '</ol>';
    }
    h += '<p class="knoppen"><button type="button" class="on-knop on-knop-rand" id="otOpnieuw">Doe de oefentoets opnieuw</button></p></article>';
    scherm(h);
    $('#otAanmelden').onclick = function () { tel('oefentoets-groep-8-aanmelden') };
    $('#otOpnieuw').onclick = function () { S = { i: 0, antw: [] }; vraag() };
  }
  var st = $('#otStart'); if (st) st.onclick = function () { tel('oefentoets-groep-8-start'); vraag() };
})();
