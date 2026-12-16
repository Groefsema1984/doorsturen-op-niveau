// Demopagina voor scholen. De democode zet op dit apparaat het startscherm van de leerling klaar (op-niveau.nl/app), met alle
// vakken open. Elk vak koppelt zich bij de eerste keer openen met de democode aan een eigen proefleerling. Er staat niets
// persoonlijks in: alleen de code en welke vakken open zijn, in de opslag van deze browser (localStorage).
(function () {
  var veld = document.getElementById('dmCode'), uitleg = document.getElementById('dmUitleg'), start = document.getElementById('dmStart');
  var vakken = [].slice.call(document.querySelectorAll('.dm-vak'));
  var ID = { 'rekenenopniveau.nl': 'rekenen', 'taal-op-niveau.nl': 'taal', 'engelsopniveau.nl': 'engels', 'topoopniveau.nl': 'topo', 'typenopniveau.nl': 'typen',
    'geschiedenisopniveau.nl': 'geschiedenis', 'natuurentechniekopniveau.nl': 'natuur', 'verkeeropniveau.nl': 'verkeer', 'burgerschapopniveau.nl': 'burgerschap' };
  function idVan(u) { var x = new URL(u); return x.pathname.indexOf('/begrijpend-lezen/') === 0 ? 'lezen' : ID[x.hostname]; }
  function schoon(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function code() { var c = schoon(veld.value); return c.length === 8 ? c.slice(0, 4) + '-' + c.slice(4) : ''; }
  // Startscherm klaarzetten: alle vakken open, per vak de democode als koppelcode (schil.js geeft hem mee bij de eerste keer openen)
  function klaarzetten(c) {
    var open = {}, links = {}, nu = Date.now();
    vakken.forEach(function (a) { var u = a.getAttribute('data-vak'), id = idVan(u); if (id) { open[id] = u; links[id] = { c: c, t: nu }; } });
    try {
      var oud = JSON.parse(localStorage.getItem('opn-demo') || 'null');
      localStorage.setItem('opn-vakken', JSON.stringify(open));
      localStorage.setItem('opn-koppel-links', JSON.stringify(links));
      // andere democode dan de vorige keer: dan ook de vakken met een nieuwe proefleerling laten beginnen
      localStorage.setItem('opn-demo', JSON.stringify({ c: c, t: nu, nieuw: oud && oud.c !== c ? Object.keys(open) : (oud && oud.nieuw) || [] }));
      return true;
    } catch (e) { return false; }
  }
  function nietGelukt() { uitleg.textContent = 'Dit lukt niet in deze browser. Staat privé surfen aan? Probeer het dan in een gewoon venster.'; }
  function bij() {
    var c = code();
    vakken.forEach(function (a) { a.classList.toggle('dicht', !c); });
    start.classList.toggle('dicht', !c);
    uitleg.textContent = c ? 'Klik op de knop. U ziet dan het startscherm van een leerling, met alle vakken open.' : 'Typ de code uit onze mail (8 tekens).';
  }
  // Werkt de code nog? Even nakijken bij de server (niets koppelen). Geen antwoord: gewoon doorgaan.
  function nakijken(c, verder) {
    uitleg.textContent = 'Even nakijken…';
    var klaar = false, door = function () { if (!klaar) { klaar = true; verder(); } };
    setTimeout(door, 4000);
    fetch('https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/app?app=rekenen', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ actie: 'democheck', code: c }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (klaar) return;
        if (j && j.ok && j.geldig === false) { klaar = true; uitleg.textContent = 'Deze democode is onbekend of verlopen. Een democode werkt 30 dagen. Vraag via Kennismaken onderaan een nieuwe aan.'; veld.focus(); return; }
        door();
      })
      .catch(door);
  }
  function openen(naar) {
    var c = code(); if (!c) { veld.focus(); uitleg.textContent = 'Typ eerst de democode uit onze mail (8 tekens).'; return; }
    nakijken(c, function () { if (klaarzetten(c)) location.href = naar; else nietGelukt(); });
  }
  start.addEventListener('click', function () { openen('../../app/'); });
  // Stap 2: dezelfde democode opent het dashboard van de leerkracht met de proefleerlingen van deze code (Demoklas, zonder namen).
  var klas = document.getElementById('dmKlas');
  if (klas) klas.addEventListener('click', function () {
    var c = code();
    if (!c) { document.getElementById('code').scrollIntoView(); veld.focus(); uitleg.textContent = 'Typ eerst de democode uit onze mail (8 tekens).'; return; }
    nakijken(c, function () { location.href = 'https://rekenenopniveau.nl/?demoklas=' + encodeURIComponent(c); });
  });
  // Een vaktegel opent dat vak meteen, als leerling (?schil=1): met de knop ← Alle vakken komt u op het startscherm.
  vakken.forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openen('../../app/?open=' + idVan(a.getAttribute('data-vak'))); });
  });
  try { var d = JSON.parse(localStorage.getItem('opn-demo') || 'null'); if (d && d.c && !veld.value) veld.value = d.c; } catch (e) {}
  veld.addEventListener('input', bij); bij();
})();
