/* Pabo op Niveau: herhaalmomenten per onderdeel, alleen op dit apparaat.
   Fout = morgen opnieuw. Goed en op niveau = steeds later terug: na 1, 3, 7 en daarna 14 dagen.
   Oefenen verspreid over dagen en jezelf overhoren werkt beter dan veel tegelijk (Cepeda e.a. 2006, Dunlosky e.a. 2013). */
(function (W) {
  'use strict';
  const STAPPEN = [1, 3, 7, 14];
  const dag = d => { const x = new Date(d || Date.now()); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const plus = (v, n) => { const [j, m, d] = v.split('-').map(Number); return dag(new Date(j, m - 1, d + n)); };
  const opNiveau = (e, min) => !!(e.laatste && e.laatste.length >= min && e.laatste.reduce((s, x) => s + x, 0) / e.laatste.length >= .8);
  // Na elk antwoord: e is het voortgangsobject van één onderdeel, min het aantal antwoorden voor 'op niveau'.
  function plan(e, goed, min, nu) {
    const v = dag(nu);
    if (!goed) { e.stap = 0; e.herhaal = plus(v, 1); }
    else if (opNiveau(e, min)) {
      if (e.dag !== v || !e.herhaal || e.herhaal <= v) { const s = e.stap || 0; e.herhaal = plus(v, STAPPEN[Math.min(s, STAPPEN.length - 1)]); e.stap = s + 1; }
    } else if (!e.herhaal || e.herhaal <= v) e.herhaal = plus(v, 1);
    e.dag = v;
    return e;
  }
  // Onderdelen die vandaag (of eerder) aan de beurt zijn.
  const teHerhalen = (lijst, nu) => { const v = dag(nu); return Object.keys(lijst || {}).filter(id => lijst[id].herhaal && lijst[id].herhaal <= v); };
  // Toegang: alleen de instaptoetsen zijn open. Volledige toegang (oefenen, proeftoets, tempo, herhalen) komt met de licentie.
  // Testen: ?alles=1 zet alles open op dit apparaat, ?alles=0 zet het weer dicht.
  let alles = false;
  try {
    const q = new URLSearchParams(W.location ? W.location.search : '').get('alles');
    if (q === '1') W.localStorage.setItem('pabo-alles', '1'); else if (q === '0') W.localStorage.removeItem('pabo-alles');
    alles = W.localStorage.getItem('pabo-alles') === '1';
  } catch (e) { /* geen opslag: dicht */ }
  const DICHT = ['oefenen', 'proef', 'tempo', 'herhaal'];
  const slot = (wat, aanvragen) => `<div class="p-kaart p-slot"><span class="p-label">Binnenkort</span><h2 tabindex="-1" id="pVraag">${wat} is nog niet open</h2>
    <p>Op dit moment is alleen de gratis instaptoets open. Oefenen met uitleg, herhalen en de proeftoets komen binnenkort beschikbaar met volledige toegang.</p>
    <div class="p-knoppen"><a class="on-knop on-knop-actie" href="#instap">Doe de gratis instaptoets</a><a class="on-knop on-knop-rand" href="${aanvragen}">Zo krijg je volledige toegang</a></div></div>`;
  W.PH = { STAPPEN, dag, plus, plan, teHerhalen, opNiveau, alles, DICHT, slot };
})(typeof window !== 'undefined' ? window : globalThis);
