// Medisch Rekenen · test van de gespreide herhaling per domein (grote ronde 22-12, keuring 16).
// Gebruik: node tools/medisch-herhaaltest.js
const MR = require('../medisch/mr-vragen.js');
let fouten = 0; const ok = (v, t) => { if (!v) { fouten++; console.log('✗ ' + t); } else console.log('✓ ' + t); };
const dag = (n) => new Date(2027, 0, 10 + n, 12);
const d = (n) => MR.dagNa(dag(0), n);
let e = MR.planHerhaal({}, false, false, dag(0));
ok(e.op === d(1) && e.stap === 0, 'fout: morgen opnieuw');
e = MR.planHerhaal({}, true, false, dag(0));
ok(e.op === d(1), 'goed maar nog niet op niveau: morgen opnieuw');
e = {}; MR.planHerhaal(e, true, true, dag(0));
ok(e.op === d(1) && e.stap === 1, 'goed en op niveau: stap 1, over 1 dag');
MR.planHerhaal(e, true, true, dag(0));
ok(e.op === d(1) && e.stap === 1, 'nog een keer goed op dezelfde dag: geen extra stap');
MR.planHerhaal(e, true, true, dag(1));
ok(e.op === d(4) && e.stap === 2, 'aan de beurt en goed: over 3 dagen');
MR.planHerhaal(e, true, true, dag(2));
ok(e.op === d(4) && e.stap === 2, 'elke dag oefenen vóór de beurt: de stap springt niet verder');
MR.planHerhaal(e, true, true, dag(4));
ok(e.op === d(11) && e.stap === 3, 'aan de beurt en goed: over 7 dagen');
MR.planHerhaal(e, true, true, dag(11));
ok(e.op === d(25) && e.stap === 4, 'aan de beurt en goed: over 14 dagen');
MR.planHerhaal(e, true, true, dag(25));
ok(e.op === d(39), 'daarna blijft het 14 dagen');
MR.planHerhaal(e, false, true, dag(30));
ok(e.op === d(31) && e.stap === 0, 'fout tussendoor: morgen opnieuw en terug naar het begin');
ok(JSON.stringify(MR.STAPPEN) === '[1,3,7,14]', 'stappen 1, 3, 7 en 14 dagen');
if (fouten) { console.error(fouten + ' fout(en).'); process.exit(1); }
console.log('Medisch herhalen: alles goed.');
