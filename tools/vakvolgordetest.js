// Vaste vakvolgorde op het startscherm en in het ouderportaal (Sander 28-12). De volgorde is alleen weergave:
// de Slimme Start kiest daarna precies dezelfde vakken als voorheen. Draai: node tools/vakvolgordetest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const WIL = ['rekenen', 'taal', 'lezen', 'engels', 'natuur', 'geschiedenis', 'topo', 'burgerschap', 'verkeer', 'economie', 'digitaal', 'typen'];
const ctx = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, console }; vm.createContext(ctx);
vm.runInContext(stuk('const SCHIL_VAKKEN', 'function schilTestvakkenBij') + ';this.V=SCHIL_VAKKEN;this.T=SCHIL_TESTVAKKEN;this.orde=schilOpVolgorde;', ctx);
const alle = ctx.orde(ctx.V.concat(ctx.T)).map(v => v.id);
ok(JSON.stringify(alle) === JSON.stringify(WIL), 'startscherm: ' + alle.join(', '));
ok(ctx.orde(ctx.V).map(v => v.id).join() === WIL.filter(a => ctx.V.some(v => v.id === a)).join(), 'zonder testvakken dezelfde volgorde');
ok(/s-vakken">\$\{schilOpVolgorde\(SCHIL_VAKKEN\)\.map/.test(src), 'de tegels gebruiken de vaste volgorde');
ok(ctx.V[0].id === 'rekenen' && ctx.V[1].id === 'taal' && ctx.V[2].id === 'topo', 'SCHIL_VAKKEN zelf is niet veranderd (Slimme Start kiest bij gelijke stand hetzelfde)');
ok(!/schilOpVolgorde/.test(stuk('function schilSlimPlan', '// ---------- Verder')), 'Slimme Start gebruikt de weergavevolgorde niet');
const p = fs.readFileSync(__dirname + '/../js/portaal.js', 'utf8');
const pc = { window: {} }; vm.createContext(pc);
const a = p.indexOf('const APPNAAM_ALLE'), b = p.indexOf('\n', p.indexOf('const opSchermVolgorde'));
vm.runInContext(p.slice(a, b) + ';this.N=APPNAAM_ALLE;this.op=opSchermVolgorde;', pc);
const pk = Object.keys(pc.N);
ok(JSON.stringify(pk.filter(x => WIL.includes(x))) === JSON.stringify(WIL.filter(x => pk.includes(x))), 'ouderportaal: ' + pk.join(', '));
ok(pc.op(['typen', 'topo', 'rekenen', 'lezen']).join() === 'rekenen,lezen,topo,typen', 'ouderportaal sorteert lijsten op dezelfde volgorde');
ok(/const APP_VOLGORDE = \['rekenen', 'taal', 'woordjes', 'engels', 'geschiedenis', 'topo', 'verkeer', 'typen', 'natuur', 'burgerschap', 'lezen', 'digitaal'\]/.test(p), 'pakketvolgorde (zelfde als de server) is niet veranderd');
console.log(fouten ? fouten + ' fout(en)' : 'Alles goed');
process.exit(fouten ? 1 : 0);
