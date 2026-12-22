// Slimme Start op het startscherm (app/schil.js): kiest alleen vakken die er voor de groep van het kind zijn,
// en een plan van gisteren telt niet meer. Draai: node tools/slimgroeptest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let groep = 0; const ls = { getItem: k => k === 'opn-groep' ? String(groep) : null, setItem() {}, removeItem() {} };
const ctx = { localStorage: ls, console };
vm.createContext(ctx);
vm.runInContext(stuk('const SCHIL_VAKKEN', '// In de winkel-app') + stuk('function schilGroep()', '\n') + '\n' + stuk('const schilPastBijGroep', 'function schilSlimBlok') + '\n' + stuk('const schilVandaag', '\n') + ';this.V=SCHIL_VAKKEN;this.plan=schilSlimPlan;this.past=schilPastBijGroep;this.vandaag=schilVandaag;', ctx);
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
ok(ctx.V.every(v => v.van >= 3 && v.tot <= 14 && v.van <= v.tot), 'elk vak heeft van/tot (groep 3 t/m klas 6)');
const OPEN = Object.fromEntries(ctx.V.map(v => [v.id, 'x']));
let mis = [];
for (let g = 3; g <= 14; g++) for (let s = 0; s < 40; s++) {
  groep = g; const VG = Object.fromEntries(ctx.V.map(v => [v.id, { t: Math.floor(Math.random() * 1e6), h: Math.floor(Math.random() * 30) }]));
  const p = ctx.plan(OPEN, VG); if (!p) { mis.push(g + ': geen plan'); continue }
  for (const v of [p.een, p.twee]) if (!ctx.past(v, g)) mis.push(g + ': ' + v.id);
}
ok(!mis.length, 'Slimme Start kiest in elke groep alleen passende vakken' + (mis.length ? ': ' + [...new Set(mis)].slice(0, 8).join(', ') : ''));
groep = 4; const VG4 = { geschiedenis: { t: 0, h: 99 }, typen: { t: 0, h: 99 } };
const p4 = ctx.plan(OPEN, VG4);
ok(p4 && !['geschiedenis', 'typen'].includes(p4.een.id) && !['geschiedenis', 'typen'].includes(p4.twee.id), 'groep 4: nooit Geschiedenis of Typen, ook als die het meeste te herhalen hebben');
groep = 3; ok(ctx.plan({ geschiedenis: 'x', topo: 'x' }, {}) === null, 'groep 3 met alleen Geschiedenis en Topo open: geen Slimme Start');
groep = 0; const p0 = ctx.plan({ geschiedenis: 'x' }, {}); ok(p0 && p0.een.id === 'geschiedenis', 'groep onbekend: niets weggefilterd');
ok(/plan\.dag !== schilVandaag\(\)/.test(src) && /dag: schilVandaag\(\)/.test(src), 'deel 2 gaat alleen door met een plan van vandaag');
ok(/visibilitychange/.test(src) && /schilVandaag\(\) !== SCHIL_DAG/.test(src), 'startscherm van gisteren laadt opnieuw als het weer in beeld komt');
// Begrijpend Lezen (eigen app): een Slimme Start van gisteren telt niet meer
const bl = fs.readFileSync(__dirname + '/../begrijpend-lezen/bl-app.js', 'utf8');
const blStuk = (a, e) => { const i = bl.indexOf(a), j = bl.indexOf(e, i); if (i < 0 || j < 0) throw new Error('niet gevonden: ' + a); return bl.slice(i, j) };
const ss = {}; const sess = { getItem: k => k in ss ? ss[k] : null, setItem: (k, v) => { ss[k] = String(v) }, removeItem: k => { delete ss[k] } };
const bctx = { sessionStorage: sess }; vm.createContext(bctx);
vm.runInContext(blStuk('function blVandaag', 'const blSes') + blStuk('const blSes', '\n') + '\n' + blStuk('const blSlimTot', '\n') + ';this.tot=blSlimTot;this.vandaag=blVandaag;', bctx);
ss['opn-slim-tot'] = String(Date.now() + 600000); ss['opn-slim-dag'] = bctx.vandaag();
ok(bctx.tot() > Date.now(), 'Begrijpend Lezen: Slimme Start van vandaag loopt');
ss['opn-slim-dag'] = '2000-1-1';
ok(bctx.tot() === 0 && !('opn-slim-tot' in ss), 'Begrijpend Lezen: Slimme Start van gisteren is weg');
ok(/blSes\('opn-slim-dag', blVandaag\(\)\)/.test(bl) && /visibilitychange/.test(bl), 'Begrijpend Lezen: datum bij de start, opnieuw nakijken als het tabblad terugkomt');
console.log(fouten ? fouten + ' fout(en)' : 'Slimme Start past bij de groep'); process.exit(fouten ? 1 : 0);
