// Groep op het startscherm (app/schil.js): met een ouder- of schoolaccount bepaalt de ouder of school de groep (Sander 25-12).
// Gekoppeld: geen knop Wijzig, en de groep van de ouder overschrijft wat het kind eerder koos. Niet gekoppeld: kind kiest zelf.
// Draai: node tools/groepoudertest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let opslag = {};
const ls = { getItem: k => (k in opslag ? opslag[k] : null), setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } };
const ctx = { localStorage: ls, console, schilDemo: () => false };
vm.createContext(ctx);
vm.runInContext(stuk('// De groep die de ouder', 'function schilGroepKlik'), ctx);
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
opslag = { 'opn-groep': '5' };
ok(/sGroepWijzig/.test(ctx.schilGroepBlok()), 'niet gekoppeld: het kind kan zijn groep wijzigen');
ctx.schilGroepVanOuder('groep 7'); ok(opslag['opn-groep'] === '7', 'groep van de ouder overschrijft een eerdere keuze');
opslag = { 'opn-groep': '5', 'opn-koppel-sleutels': JSON.stringify({ lezen: { i: 'x', t: 'y' } }) };
const b = ctx.schilGroepBlok();
ok(!/sGroepWijzig/.test(b) && /past je ouder of school aan/.test(b), 'gekoppeld met een code: geen knop Wijzig');
opslag = { 'opn-groep': '6', 'opn-vakken': JSON.stringify({ rekenen: 'https://rekenenopniveau.nl/' }) };
ok(!/sGroepWijzig/.test(ctx.schilGroepBlok()), 'gekoppeld via koppellink (opn-vakken): geen knop Wijzig');
opslag = {}; ok(/sGroepKies/.test(ctx.schilGroepBlok()), 'nog geen groep: het kind kiest (ook als het later gekoppeld wordt, zet de ouder de groep)');
ctx.schilGroepVanOuder('klas 2'); ok(opslag['opn-groep'] === '10', 'klas 2 wordt 10');
ctx.schilGroepVanOuder('onzin'); ok(opslag['opn-groep'] === '10', 'onleesbare groep verandert niets');
console.log(fouten ? fouten + ' fout(en)' : 'Groep: met een account bepaalt de ouder of school'); process.exit(fouten ? 1 : 0);
