/* Bezoekersteller op-niveau.nl (14-12-2026). Anoniem door ontwerp: geen cookie, niets op het apparaat, geen IP-adres of
   browsergegevens op de server. We sturen alleen de pagina en waar de bezoeker vandaan kwam: een kanaal uit ?van=
   of alleen de domeinnaam van de vorige site. De server telt dat per dag op en bewaart verder niets. */
(function () {
  try {
    if (/OpNiveauApp/i.test(navigator.userAgent) || /[?&]winkel=1/.test(location.search)) return;   // niet in de app
    if (location.hostname !== 'op-niveau.nl') return;                                                   // niet bij testen
    var p = new URLSearchParams(location.search), van = (p.get('van') || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 12), bron = 'direct';
    if (van.length >= 2) bron = 'van:' + van;
    else if (document.referrer) { var h = new URL(document.referrer).hostname.toLowerCase(); if (h && h !== location.hostname) bron = 'site:' + h; }
    fetch('https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller', {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ actie: 'tel', p: location.pathname, b: bron })
    }).catch(function () {});
    // Klikken tellen (anoniem, alleen een aantal per dag): Instaptoets per vak en Koop het cadeau. Zo zie je in beheer
    // hoeveel bezoekers echt gaan oefenen of kopen. We sturen alleen een vaste naam als pagina, verder niets.
    var VAK = { 'rekenenopniveau.nl': 'rekenen', 'taal-op-niveau.nl': 'taal', 'topoopniveau.nl': 'topo', 'typenopniveau.nl': 'typen',
      'engelsopniveau.nl': 'engels', 'geschiedenisopniveau.nl': 'geschiedenis', 'natuurentechniekopniveau.nl': 'natuur',
      'verkeeropniveau.nl': 'verkeer', 'burgerschapopniveau.nl': 'burgerschap', 'op-niveau.nl': 'lezen' };
    var klik = function (naam) {
      fetch('https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller', {
        method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ actie: 'tel', p: '/klik/' + naam, b: 'direct' })
      }).catch(function () {});
    };
    document.addEventListener('click', function (e) {
      try {
        var a = e.target.closest && e.target.closest('a[href],button'); if (!a) return;
        if (a.id === 'koopKnop') return klik('cadeau-kopen');
        if (a.id === 'kBetaal') return klik('pabo-betalen');
        if (a.id === 'betaalKnop') return klik('aanmelden-ideal');
        if (!a.href) return;
        var u = new URL(a.href, location.href);
        if (u.hostname === location.hostname && /^\/pabo\/voortgang\/?$/.test(u.pathname) && !/^\/pabo\/voortgang/.test(location.pathname)) return klik('pabo-instaptoets');
        if (/(^|&)test=1(&|$)/.test(u.search.slice(1)) && VAK[u.hostname]) klik('instaptoets/' + VAK[u.hostname]);
        if (u.hostname === 'apps.apple.com') return klik('winkel-ios');
        if (u.hostname === 'play.google.com') return klik('winkel-android');
      } catch (x) { /* nooit storen */ }
    }, true);
    // Aanmelden (29-12, voor het weeklijstje): formulier geopend en de stap met de iDEAL-knop in beeld, elk één keer per
    // paginabezoek. Alleen een vaste naam; nooit een code of andere parameter uit het adres.
    if (/\/account\.html$/.test(location.pathname) && p.get('aanmelden') === '1') {
      klik('aanmelden-open');
      var bk = document.getElementById('betaalKnop');
      if (bk && 'IntersectionObserver' in window) { var io = new IntersectionObserver(function (l) { if (l.some(function (x) { return x.isIntersecting })) { io.disconnect(); klik('aanmelden-betaalstap') } }); io.observe(bk) }
    }
    // ?van= is geteld: haal het uit het adres, zodat het niet wordt doorgedeeld en niet nog eens telt bij verversen
    if (p.has('van') && history.replaceState && !/\/app\//.test(location.pathname)) { p.delete('van'); var q = p.toString(); history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); }
  } catch (e) { /* tellen mag nooit de pagina storen */ }
})();
