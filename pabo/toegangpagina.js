/* Pabo op Niveau: de pagina 'Volledige toegang' (kopen, code tonen na betalen, code gebruiken). Zie toegang.js. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const datum = d => { try { return new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
  const status = $('#pStatus');
  let voorwaarden = null;

  function toonActief() {
    const l = PT.licentie();
    if (!l || !l.tot || l.tot < new Date().toISOString().slice(0, 10)) return false;
    status.innerHTML = `<div class="p-kaart p-actief"><span class="p-label">Actief</span><h2>Volledige toegang staat open op dit apparaat</h2>
      <p>Je code <b class="p-code">${esc(l.code)}</b> is geldig tot en met ${esc(datum(l.tot))}. Bewaar de code goed, dan kun je hem op een tweede apparaat gebruiken.</p>
      <div class="p-knoppen"><a class="on-knop on-knop-actie" href="rekentoets/#oefenen">Oefen de rekentoets</a><a class="on-knop on-knop-rand" href="./#toetsen">Kies een andere toets</a></div></div>`;
    return true;
  }
  function toonCode(code, tot) {
    status.innerHTML = `<div class="p-kaart p-actief"><span class="p-label">Betaald</span><h2 tabindex="-1" id="pKop">Gelukt! Dit is je licentiecode</h2>
      <p class="p-code-groot">${esc(code)}</p>
      <p><b>Schrijf de code op of maak een screenshot.</b> Je hebt hem nodig om op een tweede apparaat te oefenen. Op dit apparaat staat alles nu open${tot ? `, tot en met ${esc(datum(String(tot).slice(0, 10)))}` : ''}.</p>
      <div class="p-knoppen"><a class="on-knop on-knop-actie" href="rekentoets/#oefenen">Begin met oefenen</a><a class="on-knop on-knop-rand" href="./#toetsen">Kies een andere toets</a></div></div>`;
    const k = $('#pKop'); if (k) k.focus();
  }
  // Terug van Mollie: status ophalen met het geheim dat we bij het kopen bewaarden.
  async function terug(poging) {
    const geheim = PT.ls.get(PT.GEHEIM);
    if (!geheim) { status.innerHTML = '<div class="p-kaart"><h2>We vinden geen betaling op dit apparaat</h2><p>Heb je op een ander apparaat betaald? Kijk daar op deze pagina, of vul hieronder je code in.</p></div>'; return; }
    status.innerHTML = '<div class="p-kaart"><h2>Je betaling wordt gecontroleerd…</h2><p>Een ogenblik geduld.</p></div>';
    try {
      const j = await PT.server({ actie: 'pabo_ophalen', geheim });
      if (j.status === 'betaald' && j.code) {
        try { await PT.gebruik(j.code); } catch (e) { /* code tonen, activeren kan later */ }
        toonCode(j.code, j.tot); return;
      }
      if (j.status === 'open' && poging < 20) { setTimeout(() => terug(poging + 1), 3000); return; }
      if (j.status === 'open') { status.innerHTML = '<div class="p-kaart"><h2>De betaling is nog niet binnen</h2><p>Dit duurt soms even. Ververs deze pagina over een paar minuten.</p></div>'; return; }
      PT.ls.weg(PT.GEHEIM);
      status.innerHTML = `<div class="p-kaart"><h2>${j.status === 'teruggeboekt' ? 'De betaling is teruggeboekt' : 'De betaling is niet gelukt'}</h2><p>Er is niets afgeschreven. Je kunt het hieronder opnieuw proberen.</p></div>`;
    } catch (e) { status.innerHTML = `<div class="p-kaart"><h2>Even geen verbinding</h2><p>${esc(e.message)} Ververs de pagina om het opnieuw te proberen.</p></div>`; }
  }

  // Kopen
  const akk = $('#kAkkoord'), afs = $('#kAfstand'), knop = $('#kBetaal'), meld = $('#kMeld');
  const klaar = () => { knop.disabled = !(akk.checked && afs.checked); };
  akk.onchange = klaar; afs.onchange = klaar;
  knop.onclick = async () => {
    meld.textContent = ''; knop.disabled = true; knop.textContent = 'Even geduld…';
    try {
      if (!voorwaarden) voorwaarden = (await PT.server({ actie: 'pabo_info' })).voorwaarden;
      const j = await PT.server({ actie: 'pabo_kopen', akkoord: voorwaarden, afstand: true });
      PT.ls.set(PT.GEHEIM, j.geheim);
      location.href = j.betaalUrl;
    } catch (e) { meld.textContent = e.message; knop.textContent = 'Betaal €39 met iDEAL'; klaar(); }
  };
  // Code gebruiken
  const cin = $('#cIn'), cmeld = $('#cMeld');
  cin.oninput = () => { const v = PT.normaal(cin.value); if (v !== cin.value && v.length <= 9) cin.value = v; };
  $('#cGa').onclick = async () => {
    cmeld.textContent = '';
    try { await PT.gebruik(cin.value); cmeld.textContent = ''; toonActief(); status.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    catch (e) { cmeld.textContent = e.message; }
  };
  cin.onkeydown = e => { if (e.key === 'Enter') $('#cGa').click(); };

  if (/betaling=terug/.test(location.search)) terug(0);
  else if (!toonActief() && PT.ls.get(PT.GEHEIM)) {
    // Eerder betaald op dit apparaat maar geen actieve code: laat de code opnieuw zien.
    PT.server({ actie: 'pabo_ophalen', geheim: PT.ls.get(PT.GEHEIM) }).then(j => { if (j.status === 'betaald' && j.code) toonCode(j.code, j.tot); }).catch(() => {});
  }
  // Prijs en voorwaarden van de server (de prijs staat ook vast in de pagina).
  PT.server({ actie: 'pabo_info' }).then(j => { voorwaarden = j.voorwaarden; }).catch(() => {});
})();
