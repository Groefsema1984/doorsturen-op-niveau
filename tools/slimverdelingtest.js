// Slimme Start: verdeling van de nieuwe stof over de vakken (Sander 28-12 "met bijsturen per kind", advies Onderwijskwaliteit).
// Speelt 28 dagen na (elke dag één Slimme Start) en telt welk vak deel 2 (nieuw) kreeg. Draai: node tools/slimverdelingtest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const OUD = Date;
function speel({ groep, open, VG = {}, dagen = 28 }) {
  const opslag = { 'opn-groep': String(groep) }; let dag = 0;
  const ls = { getItem: k => k in opslag ? opslag[k] : null, setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } };
  class D extends OUD { constructor(...a) { if (a.length) super(...a); else super(OUD.UTC(2027, 0, 4, 9) + dag * 864e5) } static now() { return OUD.UTC(2027, 0, 4, 9) + dag * 864e5 } }
  const ctx = { localStorage: ls, console, Date: D, Math }; vm.createContext(ctx);
  vm.runInContext(stuk('const SCHIL_VAKKEN', '// In de winkel-app') + stuk('function schilGroep()', '\n') + '\n' + stuk('const schilPastBijGroep', 'function schilSlimBlok') + '\n' + stuk('// ---------- Weekvinkjes', 'function schilVinkSvg') + ';this.V=SCHIL_VAKKEN;this.plan=schilSlimPlan;this.aandeel=schilSlimAandeel;this.schilDatum=schilDatum;', ctx);
  const OPEN = Object.fromEntries(open.map(id => [id, 'x'])), tel = {}, herh = {}, laatst = {}; let gat = 0;
  const V = {}; for (const id of open) V[id] = Object.assign({ n: groep - 2, p: 40, d: [], h: 2, t: 0, a: 0 }, VG[id] || {});
  for (dag = 0; dag < dagen; dag++) {
    const p = ctx.plan(OPEN, V); if (!p) return null;
    tel[p.twee.id] = (tel[p.twee.id] || 0) + 1; herh[p.een.id] = (herh[p.een.id] || 0) + 1; laatst[p.twee.id] = dag; V[p.twee.id].t = D.now(); V[p.een.id].t = D.now();
    opslag['opn-slimlaatst'] = JSON.stringify({ v: p.een.id, d: ctx.schilDatum(0) });
  }
  return { tel, herh, ctx, V };
}
const ALLE = ['rekenen', 'taal', 'topo', 'typen', 'engels', 'lezen', 'natuur', 'burgerschap', 'verkeer', 'geschiedenis'];
// 1) groep 3 met alle vakken die bij groep 3 passen
const g3 = speel({ groep: 3, open: ALLE });
const r3 = g3.tel; console.log('  groep 3, 28 dagen nieuw:', JSON.stringify(r3));
ok((r3.lezen || 0) > (r3.taal || 0) && (r3.rekenen || 0) > (r3.taal || 0), 'groep 3: Lezen en Rekenen vaker dan Taal');
ok(!r3.engels && !r3.burgerschap && !r3.verkeer, 'groep 3: geen Engels of Overig in deel 2 (gewicht 0)');
ok(!r3.typen, 'Typen telt niet mee in deel 2');
ok(Object.values(r3).every(n => n <= 14), 'groep 3: geen vak meer dan de helft');
// 2) groep 7 met twee vakken
const g7 = speel({ groep: 7, open: ['rekenen', 'geschiedenis'] }); console.log('  groep 7, twee vakken:', JSON.stringify(g7.tel));
ok(Object.keys(g7.tel).length === 2 && Object.values(g7.tel).every(n => n >= 10), 'groep 7 met 2 vakken: beide geregeld aan de beurt (plafond 50%)');
// 3) één vak
const e1 = speel({ groep: 5, open: ['engels'] }); ok(e1.tel.engels === 28 && e1.herh.engels === 28, 'één vak open: beide delen altijd in dat vak');
// 4) sterk en zwak vak (groep 6, verwacht niveau 4)
const sz = speel({ groep: 6, open: ['rekenen', 'taal', 'lezen'], VG: { rekenen: { n: 2, p: 30, a: 50 }, taal: { n: 5, p: 20, a: 60 }, lezen: { n: 4, p: 40, a: 40 } } });
console.log('  sterk/zwak groep 6:', JSON.stringify(sz.tel));
const zonder = speel({ groep: 6, open: ['rekenen', 'taal', 'lezen'] }); console.log('  zonder bijsturen:', JSON.stringify(zonder.tel));
ok((sz.tel.rekenen || 0) > (zonder.tel.rekenen || 0), 'zwak vak (Rekenen onder het eigen niveau) krijgt vaker nieuwe stof dan zonder bijsturen');
ok((sz.tel.taal || 0) < (zonder.tel.taal || 0), 'sterk vak (Taal een niveau boven groep 6) krijgt minder vaak nieuwe stof');
ok((sz.tel.taal || 0) >= 2, 'sterk vak komt nog wel aan de beurt');
const vlak = g3.ctx.aandeel(g3.ctx.V.filter(v => ['rekenen', 'taal', 'lezen'].includes(v.id)), { rekenen: { n: 4, p: 40, a: 50 }, taal: { n: 4, p: 85, a: 60 }, lezen: { n: 4, p: 40, a: 40 } }, 6);
ok(Math.abs(vlak.taal - 2 / 8) < 1e-9, 'Taal op het eigen niveau met 85% (vlak voor de niveautoets) wordt NIET verlaagd');
const weinig = speel({ groep: 6, open: ['rekenen', 'taal', 'lezen'], VG: { rekenen: { n: 2, p: 30, a: 10 }, taal: { n: 5, p: 20, a: 10 }, lezen: { n: 4, p: 40, a: 10 } } });
ok(JSON.stringify(weinig.tel) === JSON.stringify(zonder.tel), 'minder dan 20 antwoorden: geen bijsturen');
// 5) vloer: in groep 7 met alle vakken komt elk vak met gewicht minstens 1x per 14 dagen
const g7a = speel({ groep: 7, open: ALLE.filter(x => x !== 'typen') }); console.log('  groep 7 alle vakken:', JSON.stringify(g7a.tel));
ok(['rekenen', 'taal', 'lezen', 'engels', 'natuur', 'burgerschap', 'verkeer', 'geschiedenis', 'topo'].every(id => (g7a.tel[id] || 0) >= 2), 'vloer: elk open vak minstens 1x per 2 weken (28 dagen: 2x)');
// 6) aandeel: dicht vak verdeelt naar verhouding, som 1
const a = g3.ctx.aandeel(g3.ctx.V.filter(v => ['rekenen', 'taal', 'lezen'].includes(v.id)), {}, 3);
ok(Math.abs(a.lezen - 4 / 9) < 1e-9 && Math.abs(a.rekenen - 3 / 9) < 1e-9 && Math.abs(a.taal - 2 / 9) < 1e-9, 'groep 3 met Lezen, Rekenen en Taal: 4 : 3 : 2 (dichte vakken naar verhouding)');
const a2 = g3.ctx.aandeel(g3.ctx.V.filter(v => ['rekenen', 'taal'].includes(v.id)), {}, 3);
ok(Math.abs(a2.rekenen - .5) < 1e-9, 'plafond: met twee vakken nooit meer dan de helft');
ok(/opn-slimvak'\]/.test(src) && /'opn-slimvak'/.test(src), 'telling per vak alleen op dit apparaat (opn-slimvak), ook gewist bij een proefleerling');
console.log(fouten ? fouten + ' fout(en)' : 'Alles goed');
process.exit(fouten ? 1 : 0);
