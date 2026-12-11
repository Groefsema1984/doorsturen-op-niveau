// Test van de herhaalmomenten van Pabo op Niveau (pabo/herhaal.js): fout = morgen, op niveau = 1, 3, 7, 14 dagen.
'use strict';
require('../pabo/herhaal.js');
const PH = globalThis.PH;
let fouten = 0;
const is = (a, b, m) => { if (a !== b) { console.log(`FOUT: ${m}: ${a} in plaats van ${b}`); fouten++; } };
const op = (j, m, d) => new Date(j, m - 1, d, 12);
// 1. Fout antwoord: morgen herhalen.
let e = { laatste: [0] }; PH.plan(e, false, 5, op(2026, 12, 11));
is(e.herhaal, '2026-12-12', 'fout -> morgen');
// 2. Goed maar nog niet op niveau: morgen.
e = { laatste: [1, 1] }; PH.plan(e, true, 5, op(2026, 12, 11));
is(e.herhaal, '2026-12-12', 'goed, nog niet op niveau -> morgen');
// 3. Op niveau: steeds later terug, één stap per dag.
e = { laatste: [1, 1, 1, 1, 1] };
PH.plan(e, true, 5, op(2026, 12, 11)); is(e.herhaal, '2026-12-12', 'eerste keer op niveau -> 1 dag');
PH.plan(e, true, 5, op(2026, 12, 11)); is(e.herhaal, '2026-12-12', 'zelfde dag nog eens goed -> geen extra stap');
PH.plan(e, true, 5, op(2026, 12, 12)); is(e.herhaal, '2026-12-15', 'tweede dag -> 3 dagen');
PH.plan(e, true, 5, op(2026, 12, 15)); is(e.herhaal, '2026-12-22', 'derde keer -> 7 dagen');
PH.plan(e, true, 5, op(2026, 12, 22)); is(e.herhaal, '2027-01-05', 'vierde keer -> 14 dagen (over de jaargrens)');
PH.plan(e, true, 5, op(2027, 1, 5)); is(e.herhaal, '2027-01-19', 'daarna blijft het 14 dagen');
// 4. Een fout zet de reeks terug.
e.laatste.push(0); PH.plan(e, false, 5, op(2027, 1, 19)); is(e.herhaal, '2027-01-20', 'fout na reeks -> morgen'); is(e.stap, 0, 'stap terug naar 0');
// 5. Wat is vandaag aan de beurt.
const lijst = { a: { herhaal: '2026-12-10' }, b: { herhaal: '2026-12-11' }, c: { herhaal: '2026-12-12' }, d: {} };
is(PH.teHerhalen(lijst, op(2026, 12, 11)).join(','), 'a,b', 'te herhalen vandaag');
// 6. Overgang naar zomertijd geeft geen dag verschil.
is(PH.plus('2027-03-27', 1), '2027-03-28', 'zomertijd');
if (fouten) { console.log(`${fouten} fout(en)`); process.exit(1); }
console.log('Herhaalmomenten in orde.');
