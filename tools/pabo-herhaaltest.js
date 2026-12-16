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
// 7. Adaptief: drie niveaus per onderdeel.
const n = {};
is(PH.niveauStap(n, true), 0, '1 goed: nog geen stap'); PH.niveauStap(n, true); PH.niveauStap(n, true);
is(PH.niveauStap(n, true), 1, '4 van 4 goed: omhoog'); is(n.niv, 2, 'nu niveau 2');
[1, 0, 1, 1].forEach(x => PH.niveauStap(n, !!x)); is(PH.niveauStap(n, true), 1, '4 van 5 goed: omhoog'); is(n.niv, 3, 'nu niveau 3');
[1, 1, 1, 1].forEach(x => PH.niveauStap(n, !!x)); is(n.niv, 3, 'niet hoger dan 3');
[0, 0].forEach(x => PH.niveauStap(n, !!x)); is(PH.niveauStap(n, false), -1, '3 fout van de laatste 5: omlaag'); is(n.niv, 2, 'terug naar 2');
const m = {}; [0, 0, 0, 0].forEach(x => PH.niveauStap(m, !!x)); is(m.niv, 1, 'niet lager dan 1');
is(PH.startNiveau(.9), 3, 'instap 90% -> 3'); is(PH.startNiveau(.6), 2, 'instap 60% -> 2'); is(PH.startNiveau(.3), 1, 'instap 30% -> 1');
// Cirkels: 0-50 niveau 1, 50-80 niveau 2, 80-100 niveau 3; elk onderdeel van elke toets zit in precies één van de vier cirkels.
is(PH.score(null), 0, 'niets geoefend -> 0%'); is(PH.score({ niv: 2, rij: [] }), 50, 'net op niveau 2 -> 50%'); is(PH.score({ niv: 3, laatste: [1, 1, 1, 1, 1] }), 100, 'niveau 3 en 5 goed -> 100%');
is(PH.score({ niv: 1, rij: [1, 1, 1, 1] }) < 50, true, 'niveau 1 blijft onder 50%'); is(PH.score({ niv: 2, rij: [1, 1, 1, 1] }) < 80, true, 'niveau 2 blijft onder 80%');
is(PH.score({ niv: 2, start: .65, rij: [] }), 65, 'instap 65% -> 65%');
{
  const fs = require('fs'), path = require('path');
  const sets = { rekentoets: (() => { require('../pabo/rwt-vragen.js'); return globalThis.RWT.lijst().map(g => g.id); })() };
  for (const v of ['aardrijkskunde', 'geschiedenis', 'natuur-en-techniek']) { const w = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../pabo/tt-' + v + '.js'), 'utf8'))(w); sets[v] = w.TT.groepen.map(g => g.id); }
  for (const [v, ids] of Object.entries(sets)) {
    const c = (PH.CIRKELS[v] || []).flatMap(x => x.ids);
    is(PH.CIRKELS[v] && PH.CIRKELS[v].length, 4, v + ': vier cirkels');
    is(c.slice().sort().join(), ids.slice().sort().join(), v + ': elk onderdeel in precies één cirkel');
  }
}
if (fouten) { console.log(`${fouten} fout(en)`); process.exit(1); }
console.log('Herhaalmomenten in orde.');
