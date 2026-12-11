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
  // Adaptief oefenen: elk onderdeel heeft drie niveaus.
  // 1 Basis: eenvoudiger vragen, bij rekenen met een tip vooraf. 2 Toetsniveau: vragen zoals in de toets, met een hint bij een fout.
  // 3 Toetsklaar: de moeilijkste vragen, één poging, zonder hint, zoals in de echte toets.
  // Omhoog na 4 goed van de laatste 5 (of 4 van 4). Omlaag na 3 fout van de laatste 5. De instaptoets bepaalt waar je begint.
  const NIVEAUS = ['Basis', 'Toetsniveau', 'Toetsklaar'];
  function niveauStap(e, goed) {
    e.niv = e.niv || 1; e.rij = (e.rij || []).concat(goed ? 1 : 0).slice(-5);
    const g = e.rij.reduce((s, x) => s + x, 0), f = e.rij.length - g;
    if (e.niv < 3 && e.rij.length >= 4 && f <= 1 && g >= 4) { e.niv++; e.rij = []; return 1; }
    if (e.niv > 1 && f >= 3) { e.niv--; e.rij = []; return -1; }
    return 0;
  }
  const startNiveau = p => p >= .8 ? 3 : p >= .5 ? 2 : 1;
  const niveauChip = n => `<span class="p-niv n${n || 1}" title="Niveau ${n || 1} van 3">Niveau ${n || 1} · ${NIVEAUS[(n || 1) - 1]}</span>`;
  const niveauMelding = r => r > 0 ? '<div class="p-fb goed p-nivmeld"><b>Niveau omhoog!</b> Je maakt dit onderdeel goed. De volgende vragen worden moeilijker.</div>' : r < 0 ? '<div class="p-fb hint p-nivmeld"><b>Even een stapje terug.</b> We oefenen dit onderdeel eerst op een lager niveau, daarna ga je weer omhoog.</div>' : '';
  // Toegang: alleen de instaptoetsen zijn open. Volledige toegang (oefenen, proeftoets, tempo, herhalen) komt met de licentie.
  // Testen: ?alles=1 zet alles open op dit apparaat, ?alles=0 zet het weer dicht.
  // Volledige toegang = een geldige licentiecode op dit apparaat (zie toegang.js; de server controleert de code en het aantal apparaten).
  // Alleen op test-adressen (niet op op-niveau.nl) kan ?alles=1 alles openzetten, om te bekijken. ?alles=0 zet het weer dicht.
  let alles = false;
  try {
    const host = W.location ? W.location.hostname : '';
    const test = !/(^|\.)op-niveau\.nl$/.test(host);
    const q = new URLSearchParams(W.location ? W.location.search : '').get('alles');
    if (test && q === '1') W.localStorage.setItem('pabo-alles', '1'); else if (q === '0') W.localStorage.removeItem('pabo-alles');
    const lic = JSON.parse(W.localStorage.getItem('pabo-licentie') || 'null');
    alles = !!(lic && lic.code && lic.tot && lic.tot >= dag()) || (test && W.localStorage.getItem('pabo-alles') === '1');
  } catch (e) { /* geen opslag: dicht */ }
  const DICHT = ['oefenen', 'proef', 'tempo', 'herhaal'];
  const slot = (wat, aanvragen) => `<div class="p-kaart p-slot"><span class="p-label">Volledige toegang</span><h2 tabindex="-1" id="pVraag">${wat} hoort bij volledige toegang</h2>
    <p>De instaptoets is gratis. Met volledige toegang oefen je adaptief op drie niveaus per onderdeel, met uitleg bij elke fout, herhaalmomenten en proeftoetsen zoals de echte. Voor alle vier de toetsen, een jaar lang, voor €39.</p>
    <div class="p-knoppen"><a class="on-knop on-knop-actie" href="${aanvragen.replace('aanvragen.html', 'toegang.html')}">Bekijk volledige toegang</a><a class="on-knop on-knop-rand" href="#instap">Doe eerst de gratis instaptoets</a></div></div>`;
  W.PH = { STAPPEN, dag, plus, plan, teHerhalen, opNiveau, alles, DICHT, slot, NIVEAUS, niveauStap, startNiveau, niveauChip, niveauMelding };
})(typeof window !== 'undefined' ? window : globalThis);
