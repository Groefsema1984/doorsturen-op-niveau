// Slimme Start van één vak (Sander 27-12): stopt een kind na 10 van de 15 minuten, dan onthoudt het startscherm de rest voor
// vandaag en staat er bij dat vak "speel nog 5 min voor een ster". De knop geeft de rest mee (?slims=), een ster wist de rest.
// Alleen voor het vak waarvan hier vandaag een kwartier begon. Draai: node tools/slimvakresttest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const fn = naam => { const a = src.indexOf('function ' + naam + '('); if (a < 0) throw new Error('niet gevonden: ' + naam); const b = src.indexOf('\nfunction ', a + 10), c = src.indexOf('\n//', a + 10); return src.slice(a, Math.min(b < 0 ? 1e9 : b, c < 0 ? 1e9 : c)) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const opslag = {}; let zoek = '';
const ctx = { console, JSON, Math, localStorage: { getItem: k => k in opslag ? opslag[k] : null, setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } },
  location: { get search() { return zoek }, pathname: '/app/', hash: '' }, history: { replaceState: (a, b, u) => { zoek = u.replace('/app/', '') } },
  schilGroep: () => '', winkelApp: () => false, schilSleutel: () => '', schilKoppelCode: () => '', schilDemoNieuw: () => false, schilVakVan: () => '', schilMakerHash: () => '' };
vm.createContext(ctx);
let nu = new Date(2026, 11, 27, 10);
ctx.Date = class extends Date { constructor(...a) { if (a.length) super(...a); else super(nu) } static now() { return +nu } };
const datum = src.match(/(?:const schilDatum = [^\n]+|function schilDatum\([^\n]+)/);
vm.runInContext((datum ? datum[0] : '') + '\n' + ['schilVakResten', 'schilVakRest', 'schilSlimRestLees', 'schilVakUrl'].map(fn).join('\n') + '\nthis.lees=schilSlimRestLees; this.rest=schilVakRest; this.url=schilVakUrl;', ctx);
const begin = v => { opslag['opn-slimvakbezig'] = JSON.stringify({ v, t: +nu - 10 * 60000 }) };
begin('rekenen'); zoek = '?slimrest=300&slimdeel=vak'; ctx.lees();
ok(ctx.rest('rekenen') === 300 && zoek === '', 'Rekenen gestopt na 10 minuten: nog 5 minuten bewaard, adres weer schoon');
ok(ctx.rest('taal') === 0, 'andere vakken houden hun 15 minuten');
const u = ctx.url('https://rekenenopniveau.nl/', ctx.rest('rekenen'));
ok(/[?&]slim=15&slims=300/.test(u), 'de knop geeft de 5 minuten mee: ' + u);
ok(/[?&]slim=15(&|$)/.test(ctx.url('https://taal-op-niveau.nl/', ctx.rest('taal') || true)) && !/slims/.test(ctx.url('https://taal-op-niveau.nl/', ctx.rest('taal') || true)), 'zonder rest: gewoon 15 minuten');
const knop = src.match(/speel nog \$\{Math\.max\(1, Math\.round\(schilVakRest\(v\.id\) \/ 60\)\)\} min <span class="s-nw">voor een ster<\/span>/);
ok(!!knop, 'op de knop: "Rekenen: speel nog 5 min voor een ster"');
zoek = '?slimrest=1200&slimdeel=vak'; ctx.lees(); ok(ctx.rest('rekenen') === 900, 'hooguit een kwartier');
zoek = '?slimrest=10&slimdeel=vak'; begin('taal'); ctx.lees(); ok(ctx.rest('taal') === 0, 'minder dan 15 s over: telt niet als rest');
delete opslag['opn-slimvakbezig']; zoek = '?slimrest=300&slimdeel=vak'; ctx.lees(); ok(ctx.rest('taal') === 0 && zoek === '', 'een los adres zonder gestart kwartier geeft niets');
opslag['opn-slimvakbezig'] = JSON.stringify({ v: 'taal', t: +nu - 4 * 3600000 }); zoek = '?slimrest=300&slimdeel=vak'; ctx.lees(); ok(ctx.rest('taal') === 0, 'een kwartier van meer dan 3 uur geleden telt niet');
nu = new Date(2026, 11, 28, 9); ok(ctx.rest('rekenen') === 0, 'de volgende dag weer de volle 15 minuten');
ok(/const r = schilVakResten\(\); delete r\[vak\.v\]; localStorage\.setItem\('opn-slimvakrest'/.test(src), 'ster gehaald: de rest van dat vak is weg');
ok(/'opn-slimvakster', 'opn-slimvakrest'\]/.test(src), 'demo opnieuw: ook de rest weg');
nu = new Date(2026, 11, 27, 11); delete opslag['opn-slimvakrest']; begin('rekenen'); zoek = '?slimrest=240&slimdeel=herhaal'; ctx.lees(); ok(ctx.rest('rekenen') === 0, 'rest van de grote Slimme Start komt niet bij het vak');
// Begrijpend Lezen (eigen motor): zelfde afspraken in bl-app.js
const bl = fs.readFileSync(__dirname + '/../begrijpend-lezen/bl-app.js', 'utf8');
ok(/deel = blSes\('opn-slim-deel'\) \|\| \(tot \? 'vak' : ''\);/.test(bl) && /o\.deel === 'vak' && o\.rest >= 15\) blSes\('opn-slim-tot', String\(Date\.now\(\) \+ Math\.min\(900, o\.rest\) \* 1000\)\)/.test(bl), 'Begrijpend Lezen: rest mee naar het startscherm en verder na app dicht');
ok(/b\.textContent = 'Lees ' \+ nog\.toLowerCase\(\) \+ ' voor een ster →'/.test(bl) && /' voor een ster'\);/.test(bl) && /Math\.min\(q\.get\('deel'\) \? 600 : 900/.test(bl), 'Begrijpend Lezen: knop en klokje noemen de minuten tot de ster; ?slims tot een kwartier');
console.log(fouten ? fouten + ' fout(en)' : 'Slimme Start per vak: rest bewaard, knop met minuten tot de ster'); process.exit(fouten ? 1 : 0);
