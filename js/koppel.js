// Koppelpagina per kind: één link van de ouder; alle gekochte vakken koppelen in één keer. De codes staan alleen in het #-deel van het adres
// (dat gaat niet naar een server). We openen alleen adressen van onze eigen apps. © 2026 Op Niveau
'use strict';
(function () {
  const NAAM = { rekenen: 'Rekenen op Niveau', taal: 'Taal op Niveau', topo: 'Topo op Niveau', typen: 'Typen op Niveau', woordjes: 'Woordjes op Niveau', engels: 'Engels op Niveau', geschiedenis: 'Geschiedenis op Niveau', verkeer: 'Verkeer op Niveau', natuur: 'Natuur & Techniek op Niveau', burgerschap: 'Burgerschap op Niveau', lezen: 'Begrijpend Lezen op Niveau' };
  const eigen = u => { try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)([a-z0-9-]*opniveau|[a-z0-9-]*-op-niveau|op-niveau)\.nl$|^groefsema1984\.github\.io$/.test(x.hostname) && /^[A-Z0-9-]{8,12}$/.test(x.searchParams.get('koppel') || ''); } catch (e) { return false; } };
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const inApp = /OpNiveauApp/.test(navigator.userAgent || '');
  // in de app komt een vak terug op koppel.html?verder=1; de codes bewaren we zolang in deze sessie (niet in het adres)
  let hTekst = location.hash.slice(1);
  // ook in de browser: koppelen gaat in één keer (vak voor vak, vanzelf terug naar deze pagina)
  const verder = /[?&]verder=1/.test(location.search);
  try { if (hTekst) sessionStorage.setItem('opn-koppel-hash', hTekst); if (!hTekst && verder) hTekst = sessionStorage.getItem('opn-koppel-hash') || ''; } catch (e) {}
  const h = new URLSearchParams(hTekst), naam = (h.get('n') || '').slice(0, 20);
  const LIVE = (window.OPNIVEAU || {}).vakken || ['rekenen', 'taal', 'topo', 'typen', 'engels', 'lezen', 'natuur', 'burgerschap'];   // nog niet gelanceerde vakken niet tonen
  const apps = Object.keys(NAAM).filter(a => LIVE.includes(a) && h.has(a) && eigen(h.get(a)));
  if (!apps.length) { document.getElementById('koppelen').classList.add('verborgen'); document.getElementById('kapot').classList.remove('verborgen'); return; }
  document.getElementById('hoi').textContent = naam ? `Hoi ${naam}!` : 'Hoi!';
  // Alles in één keer: deze pagina wisselt hier, thuis en in één keer, alle koppelcodes in voor apparaatsleutels en bewaart die op
  // dit apparaat (opn-koppel-sleutels). Opent het kind later een vak, dan geeft het startscherm de sleutel mee en haalt het vak
  // daarmee naam en voortgang op. Een sleutel verloopt niet en werkt vaker, dus onderweg (slecht bereik, later pas openen) gaat er niets mis.
  // Lukt inwisselen niet (geen internet), dan blijft de code als reserve staan (opn-koppel-links, 7 dagen).
  const SERVER = ((window.OPNIVEAU || {}).supabaseUrl || 'https://pgdnappzbdlukhtjpkhk.supabase.co').replace(/\/$/, '');
  const lees = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
  const wissel = async a => {
    const code = new URL(h.get(a)).searchParams.get('koppel');
    try {
      const r = await fetch(SERVER + '/functions/v1/app?app=' + a, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ actie: 'koppel', code }) });
      const j = await r.json();
      if (j && j.ok && j.id && j.code) return { ok: true, i: String(j.id), t: String(j.code), klas: typeof j.klas === 'string' ? j.klas : '' };
      return { ok: false, fout: (j && j.fout) || 'Koppelen lukte niet.', status: r.status };
    } catch (e) { return { ok: false, net: true, fout: 'Geen verbinding.' }; }
  };
  const klaarzetten = async () => {
    const vakken = lees('opn-vakken'), links = lees('opn-koppel-links'), sleutels = lees('opn-koppel-sleutels'), nu = Date.now();
    document.getElementById('tikUitleg').textContent = 'Even geduld, we koppelen al je vakken…';
    document.getElementById('appKnoppen').innerHTML = '';
    const uit = await Promise.all(apps.map(wissel));
    const mis = [];
    apps.forEach((a, i) => {
      const u = new URL(h.get(a)), r = uit[i];
      vakken[a] = u.origin + u.pathname;
      if (r.ok) { sleutels[a] = { i: r.i, t: r.t }; delete links[a]; }
      else {
        if (!sleutels[a]) links[a] = { c: u.searchParams.get('koppel'), t: nu };   // reserve: het vak koppelt zelf bij de eerste keer openen
        if (!sleutels[a] && !r.net) mis.push(NAAM[a] + ': ' + r.fout);
        if (r.net) mis.net = true;
      }
    });
    // de groep die de ouder koos, zodat het kind hem op het startscherm niet opnieuw hoeft te kiezen (alleen als er nog geen staat)
    const klas = (uit.find(r => r.ok && r.klas) || {}).klas, gm = /^\s*(groep|klas)\s+(\d+)/i.exec(klas || '');
    if (gm) { const gn = gm[1].toLowerCase() === 'groep' ? +gm[2] : 8 + +gm[2]; try { if (gn >= 3 && gn <= 14 && !(+localStorage.getItem('opn-groep') >= 3)) localStorage.setItem('opn-groep', String(gn)); } catch (e) {} }
    try {
      localStorage.setItem('opn-vakken', JSON.stringify(vakken));
      localStorage.setItem('opn-koppel-links', JSON.stringify(links));
      localStorage.setItem('opn-koppel-sleutels', JSON.stringify(sleutels));
      localStorage.removeItem('opn-demo');   // echt gekoppeld: geen schooldemo meer op dit apparaat
      sessionStorage.removeItem('opn-koppel-keten'); sessionStorage.removeItem('opn-koppel-hash');
    } catch (e) {}
    const naarApp = () => { try { history.replaceState(null, '', location.pathname); } catch (e) {} location.replace(inApp ? 'app/?winkel=1&gekoppeld=1' : 'app/?gekoppeld=1'); };
    if (!mis.length && !mis.net) { naarApp(); return; }
    // iets lukte niet: laten zien wat, met een knop om het nog eens te proberen of toch door te gaan
    // dezelfde fout bij elk vak (meestal een verlopen link): één zin, en geen "Probeer opnieuw" als opnieuw proberen niet helpt (keuring 31)
    const verlopen = !mis.net && mis.length > 0 && mis.every(m => /verlopen/.test(m));
    document.getElementById('tikUitleg').textContent = mis.net
      ? 'Niet alle vakken konden gekoppeld worden, omdat er even geen internet was. Probeer het nog eens als je internet hebt.'
      : verlopen ? 'Deze link is verlopen. Vraag je ouder om een nieuwe link.' : 'Niet alle vakken konden gekoppeld worden.';
    document.getElementById('appKnoppen').innerHTML = (mis.length && !verlopen ? '<ul>' + mis.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul>' : '') +
      (mis.net ? '<p><button class="knop vol" type="button" id="koppelOpnieuw">Probeer opnieuw</button></p>' : '') + '<p><button class="knop" type="button" id="koppelDoor">Naar mijn vakken</button></p>';
    const opnieuw = document.getElementById('koppelOpnieuw'); if (opnieuw) opnieuw.onclick = klaarzetten;
    document.getElementById('koppelDoor').onclick = naarApp;
  };
  document.getElementById('tikUitleg').textContent = 'Even geduld, we zetten al je vakken klaar…';
  document.getElementById('appKnoppen').innerHTML = '';
  document.getElementById('iosUitleg').textContent = '';
  // In de browser op een iPhone, iPad of Android met de Op Niveau-app in de winkel: eerst kort de keuze "Open in de app" tonen
  const uaK = navigator.userAgent || '', iosK = /iPad|iPhone|iPod/.test(uaK) || (/Macintosh/.test(uaK) && navigator.maxTouchPoints > 1);
  const W0 = typeof OP_NIVEAU_WINKELS === 'object' ? OP_NIVEAU_WINKELS : {}, winkel = iosK ? W0.ios : /Android/.test(uaK) ? W0.android : '';
  if (inApp || verder || !winkel) { klaarzetten(); return; }
  // Telefoon of tablet, en de Op Niveau-app staat in de winkel: koppelen hoort in de app. Koppelt deze browser, dan staan de vakken
  // in de browser en is de app leeg (twee apps met elk een eigen voortgang). Daarom eerst de app; de browser alleen als bewuste keuze.
  const open = 'opniveau://koppel' + esc(location.hash);
  document.getElementById('tikUitleg').textContent = 'Koppel je vakken in de Op Niveau-app. Dan staan ze daar in één keer klaar.';
  document.getElementById('appKnoppen').innerHTML =
    '<p><a class="knop vol" href="' + open + '">Open in de app</a></p>' +
    '<p class="klein m0"><b>Nog geen app?</b> Zet hem eerst op dit apparaat. Tik daarna opnieuw op de link, of scan de QR-code nog een keer.</p>' +
    '<p><a class="on-winkel" href="' + esc(winkel) + '" target="_blank" rel="noopener"><small>' + (iosK ? 'Download in de' : 'Ontdek het op') + '</small><b>' + (iosK ? 'App Store' : 'Google Play') + '</b></a></p>' +
    '<details class="klein"><summary>Liever zonder app, in deze browser?</summary>' +
    '<p class="klein">Let op: je vakken staan dan alleen in deze browser. De app op dit apparaat weet er niets van.</p>' +
    '<p><button class="knop" type="button" id="koppelAlles">Koppel in deze browser</button></p></details>';
  document.getElementById('koppelAlles').onclick = klaarzetten;
})();
