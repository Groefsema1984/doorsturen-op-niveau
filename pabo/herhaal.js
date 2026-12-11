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
  W.PH = { STAPPEN, dag, plus, plan, teHerhalen, opNiveau };
})(typeof window !== 'undefined' ? window : globalThis);
