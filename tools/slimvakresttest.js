// Slimme Start van één vak (Sander 27-12): stopt een kind na 10 van de 15 minuten, dan onthoudt het startscherm de rest voor
// vandaag en staat er bij dat vak "speel nog 5 minuten voor een ster". De knop geeft de rest mee (?slims=), een ster wist de rest.
// Alleen voor het vak waarvan hier vandaag een kwartier begon (slimvak), en alleen als de tijd echt voorbij is (keuring 16 V1, V2).
// Draai: node tools/slimvakresttest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8').replace('const SCHIL_STRENG = true;', 'var SCHIL_STRENG = false;');   /* gewone variant; streng: slimweektest */
const fn = (naam, code) => { const a = code.indexOf('function ' + naam + '('); if (a < 0) throw new Error('niet gevonden: ' + naam); const b = code.indexOf('\nfunction ', a + 10), c = code.indexOf('\n//', a + 10), d = code.indexOf('\nconst ', a + 10); return code.slice(a, Math.min(...[b, c, d].map(x => x < 0 ? 1e9 : x))) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const opslag = {}; let zoek = '';
const ctx = { console, JSON, Math, Object, localStorage: { getItem: k => k in opslag ? opslag[k] : null, setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } },
  location: { get search() { return zoek }, pathname: '/app/', hash: '' }, history: { replaceState: (a, b, u) => { zoek = u.replace('/app/', '') } },
  schilGroep: () => '', winkelApp: () => false, schilSleutel: () => '', schilKoppelCode: () => '', schilDemoNieuw: () => false, schilVakVan: () => '', schilMakerHash: () => '' };
vm.createContext(ctx);
let nu = new Date(2026, 11, 27, 10);
ctx.Date = class extends Date { constructor(...a) { if (a.length) super(...a); else super(nu) } static now() { return +nu } };
const datum = src.match(/(?:const schilDatum = [^\n]+|function schilDatum\([^\n]+)/);
vm.runInContext('var schilSlimVan = "", schilVakFeest = "";\n' + (datum ? datum[0] : '') + '\n' + ['schilMinuten', 'schilVakKlik', 'schilVakResten', 'schilVakRest', 'schilVakGeschat', 'schilVakTijd', 'schilVakZet', 'schilVakBezigWeg', 'schilVakSterren', 'schilSlimRestLees', 'schilSlimKlaar', 'schilVakUrl'].map(n => fn(n, src)).join('\n')
  + '\nthis.lees=schilSlimRestLees; this.rest=schilVakRest; this.url=schilVakUrl; this.klik=schilVakKlik; this.klaar=schilSlimKlaar; this.geschat=schilVakGeschat; this.min=schilMinuten; this.sterren=schilVakSterren; this.weg=schilVakBezigWeg;', ctx);
const verder = min => { nu = new Date(+nu + min * 60000) };
const terug = q => { zoek = q; ctx.lees() };

// gewoon: kwartier Rekenen, stoppen na 10 minuten, later de laatste 5
ctx.klik('rekenen'); ok(ctx.geschat('rekenen') && ctx.rest('rekenen') === 0, 'klik op het kwartier: rest nog onbekend (geschat)');
verder(10); terug('?vg=x&slimrest=300&slimdeel=vak&slimvak=rekenen');
ok(ctx.rest('rekenen') === 300 && zoek === '?vg=x', 'Rekenen gestopt na 10 minuten: nog 5 minuten bewaard, adres weer schoon (' + zoek + ')');
ok(ctx.rest('taal') === 0, 'andere vakken houden hun 15 minuten');
const u = ctx.url('https://rekenenopniveau.nl/', ctx.rest('rekenen'));
ok(/[?&]slim=15&slims=300/.test(u), 'de knop geeft de 5 minuten mee: ' + u);
ok(/[?&]slim=15(&|$)/.test(ctx.url('https://taal-op-niveau.nl/', ctx.rest('taal') || true)) && !/slims/.test(ctx.url('https://taal-op-niveau.nl/', ctx.rest('taal') || true)), 'zonder rest: gewoon 15 minuten');
ok(ctx.min(300) === '5 minuten' && ctx.min(310) === '6 minuten' && ctx.min(60) === '1 minuut' && ctx.min(45) === 'even', 'minuten voluit, naar boven afgerond, onder een minuut "even" (T1, T2)');
ok(/speel nog \$\{schilMinuten\(schilVakRest\(v\.id\)\)\} <span class="s-nw">voor een ster<\/span>/.test(src), 'op de knop: "Rekenen: speel nog 5 minuten voor een ster"');
ctx.klik('rekenen'); verder(5); zoek = '?vg=x&slimklaar=1&slimvak=rekenen';
ok(ctx.klaar() === true && ctx.sterren().rekenen === 1, 'na de laatste 5 minuten: ster bij Rekenen');
ok(ctx.rest('rekenen') === 0 && !ctx.geschat('rekenen') && zoek === '?vg=x', 'ster gehaald: rest weg, adres schoon (' + zoek + ')');

// V1: de rest of de ster van een ander vak (sessie die na een terugstap bleef staan) komt niet bij het verkeerde vak
nu = new Date(2026, 11, 27, 12); ctx.klik('rekenen'); verder(2); terug('?slimrest=777&slimdeel=vak&slimvak=lezen');
ok(ctx.rest('rekenen') === 0 && ctx.rest('lezen') === 0, 'rest van Begrijpend Lezen terwijl Rekenen begon: telt nergens (V1)');
terug('?slimrest=777&slimdeel=vak'); ok(ctx.rest('rekenen') === 0, 'rest zonder slimvak telt niet');
zoek = '?slimklaar=1&slimvak=lezen'; verder(20); ok(ctx.klaar() === false && !ctx.sterren().lezen && ctx.sterren().rekenen === 1, 'ster van een ander vak: geen ster (V1)');

// V2: een vervalst adres geeft geen ster en geen kleine rest
nu = new Date(2026, 11, 27, 14); ctx.klik('taal'); verder(0.3); terug('?slimrest=15&slimdeel=vak&slimvak=taal');
ok(ctx.rest('taal') >= 800, 'vervalst ?slimrest=15 na 16 s: de rest blijft bijna een kwartier (' + ctx.rest('taal') + ') (V2)');
ctx.klik('taal'); verder(1); zoek = '?slimklaar=1&slimvak=taal'; ok(ctx.klaar() === false && !ctx.sterren().taal, 'vervalst ?slimklaar=1 na een minuut: geen ster (V2)');
ok(ctx.rest('taal') >= 700, 'en de rest blijft staan (' + ctx.rest('taal') + ')');
ctx.klik('taal'); verder(13); zoek = '?slimklaar=1&slimvak=taal'; ok(ctx.klaar() === true && ctx.sterren().taal === 1, 'echt een kwartier geoefend (over drie keer): wel een ster');

// V3: app dicht in het vak: de knop zegt "ga verder", niet "15 min"; die tijd telt mee
nu = new Date(2026, 11, 27, 16); ctx.klik('engels'); verder(10);
ok(ctx.geschat('engels') && ctx.rest('engels') === 0, 'app dicht na 10 minuten: rest onbekend, de knop zegt "ga verder" (V3)');
ok(/schilVakGeschat\(v\.id\) \? \(SCHIL_STRENG \? `\$\{esc\(v\.naam\)\}: ga verder` : `\$\{esc\(v\.naam\)\}: ga verder <span class="s-nw">voor je ster<\/span>`\)/.test(src), 'op de knop: "Engels: ga verder voor je ster"');
ok(/slim=15(&|$)/.test(ctx.url('https://engelsopniveau.nl/', ctx.rest('engels') || true)), 'ga verder: zonder slims, het vak neemt zijn eigen rest');
ctx.klik('engels'); verder(5); zoek = '?slimklaar=1&slimvak=engels'; ok(ctx.klaar() === true && ctx.sterren().engels === 1, 'daarna de laatste 5 minuten: ster (de tijd van de eerste beurt telt mee)');

// V2b: de grote Slimme Start tussendoor wist het kwartier, maar de tijd blijft bewaard: daarna toch een ster
nu = new Date(2026, 11, 27, 17); ctx.klik('burgerschap'); verder(10); ctx.weg();
ok(ctx.geschat('burgerschap') && Math.round(JSON.parse(opslag['opn-slimvakrest']).burgerschap.c) === 600, 'grote start tussendoor: 10 minuten bewaard, knop "ga verder" (V2b)');
ctx.klik('burgerschap'); verder(5); zoek = '?slimklaar=1&slimvak=burgerschap'; ok(ctx.klaar() === true && ctx.sterren().burgerschap === 1, 'daarna de laatste 5 minuten: toch een ster (V2b)');
ctx.klik('geschiedenis'); verder(10); zoek = '?slimklaar=1&slimvak=lezen'; ctx.klaar();
ok(ctx.geschat('geschiedenis') && Math.round(JSON.parse(opslag['opn-slimvakrest']).geschiedenis.c) === 600, 'ster-adres van een ander vak: de tijd van het lopende kwartier blijft bewaard (V2b)');
// geen dubbele telling: na een terugkomst telt wachten op het startscherm niet mee
ctx.klik('verkeer'); verder(1); terug('?slimrest=840&slimdeel=vak&slimvak=verkeer'); verder(2); terug('?slimrest=15&slimdeel=vak&slimvak=verkeer');
ok(Math.round(JSON.parse(opslag['opn-slimvakrest']).verkeer.c) === 60 && ctx.rest('verkeer') === 840, 'tweede terugkomst zonder klik telt niet: c blijft 60 s (geen dubbele telling)');
ctx.klik('verkeer'); verder(1); ok(Math.round(JSON.parse(opslag['opn-slimvakrest']).verkeer.c) === 60, 'wachten op het startscherm telt niet bij de volgende klik');
// kommagetallen: de rest blijft een heel getal (V2c)
ctx.klik('typen'); verder(1.025); terug('?slimrest=15&slimdeel=vak&slimvak=typen'); const rt = JSON.parse(opslag['opn-slimvakrest']).typen.rest;
ok(Number.isInteger(rt) && /slims=\d+(&|$)/.test(ctx.url('https://typenopniveau.nl/', ctx.rest('typen'))), 'rest een heel getal (' + rt + '), ook in het adres (V2c)');
ctx.klik('typen'); verder(0.5); zoek = '?slimklaar=1&slimvak=typen'; ctx.klaar(); ok(Number.isInteger(JSON.parse(opslag['opn-slimvakrest']).typen.rest), 'ook zonder ster een heel getal');
// c: alleen van vandaag, per beurt hooguit een kwartier, samen hooguit een uur
opslag['opn-slimvakrest'] = JSON.stringify({ topo: { d: '2026-12-26', geschat: true, c: 880 } }); ctx.klik('topo'); verder(1); zoek = '?slimklaar=1&slimvak=topo';
ok(ctx.klaar() === false && !ctx.sterren().topo, 'tijd van gisteren telt niet mee');
ctx.klik('natuur'); verder(30); terug('?slimrest=15&slimdeel=vak&slimvak=natuur'); ok(Math.round(JSON.parse(opslag['opn-slimvakrest']).natuur.c) === 900, 'per beurt hooguit een kwartier (30 min open telt als 15)');
for (let i = 0; i < 5; i++) { ctx.klik('natuur'); verder(15); terug('?slimrest=15&slimdeel=vak&slimvak=natuur') }
ok(JSON.parse(opslag['opn-slimvakrest']).natuur.c <= 3600, 'samen hooguit een uur');
// na een ster begint een nieuw kwartier bij nul; een klaar-adres zonder slimvak (grote start) bewaart de tijd ook
nu = new Date(2026, 11, 27, 20); ctx.klik('engels'); verder(15); zoek = '?slimklaar=1&slimvak=engels'; ctx.klaar(); const se = ctx.sterren().engels;
ctx.klik('engels'); verder(1); terug('?slimrest=840&slimdeel=vak&slimvak=engels'); ok(se === 2 && Math.round(JSON.parse(opslag['opn-slimvakrest']).engels.c) === 60, 'na een ster: het nieuwe kwartier telt vanaf nul (geen dubbele telling)');
ctx.klik('taal'); verder(10); zoek = '?slimklaar=1'; ctx.klaar(); ok(Math.round(JSON.parse(opslag['opn-slimvakrest']).taal.c) === 600 && !opslag['opn-slimvakbezig'], 'klaar-adres zonder slimvak: de tijd van het kwartier blijft bewaard');
opslag['opn-slimvakrest'] = JSON.stringify({ topo: { d: '2026-12-26', geschat: true, c: 880 } }); opslag['opn-slimvakbezig'] = JSON.stringify({ v: 'topo', t: +nu - 60000 }); zoek = '?slimklaar=1&slimvak=topo';
ok(ctx.klaar() === false && Math.round(JSON.parse(opslag['opn-slimvakrest']).topo.c) === 60, 'tijd van gisteren telt niet mee, ook niet via een lopend kwartier');
// caps en randgevallen
nu = new Date(2026, 11, 27, 18); ctx.klik('topo'); verder(1); terug('?slimrest=1200&slimdeel=vak&slimvak=topo'); ok(ctx.rest('topo') === 900 && JSON.parse(opslag['opn-slimvakrest']).topo.rest === 900, 'rest hooguit een kwartier, ook in de opslag');
opslag['opn-slimvakrest'] = JSON.stringify({ topo: { d: '2026-12-27', rest: 99999 } }); ok(ctx.rest('topo') === 900, 'vervalste opslag rest 99999: hooguit een kwartier (M1)');
ctx.klik('natuur'); verder(1); terug('?slimrest=10&slimdeel=vak&slimvak=natuur'); ok(ctx.rest('natuur') === 0, 'minder dan 15 s over: telt niet als rest');
terug('?slimrest=abc&slimdeel=vak&slimvak=natuur'); ok(zoek === '', 'een ongeldige rest gaat ook uit het adres (N2)');
delete opslag['opn-slimvakbezig']; terug('?slimrest=300&slimdeel=vak&slimvak=natuur'); ok(ctx.rest('natuur') === 0 && zoek === '', 'een los adres zonder gestart kwartier geeft niets');
opslag['opn-slimvakbezig'] = JSON.stringify({ v: 'natuur', t: +nu - 4 * 3600000 }); terug('?slimrest=300&slimdeel=vak&slimvak=natuur'); ok(ctx.rest('natuur') === 0, 'een kwartier van meer dan 3 uur geleden telt niet');
ctx.klik('rekenen'); verder(10); terug('?slimrest=300&slimdeel=vak&slimvak=rekenen');
nu = new Date(2026, 11, 28, 9); ok(ctx.rest('rekenen') === 0 && !ctx.geschat('rekenen'), 'de volgende dag weer de volle 15 minuten');
ok(/'opn-slimvakster', 'opn-slimvakrest'[,\]]/.test(src), 'demo opnieuw: ook de rest weg');
nu = new Date(2026, 11, 28, 11); delete opslag['opn-slimvakrest']; ctx.klik('rekenen'); verder(5); terug('?slimrest=240&slimdeel=herhaal'); ok(ctx.rest('rekenen') === 0, 'rest van de grote Slimme Start komt niet bij het vak');
ok(/if \(OPEN\[v\]\) a\.href = schilVakUrl\(OPEN\[v\], rest \|\| true\);/.test(src), 'klik: het adres opnieuw berekend (scherm over middernacht open, N1)');

// Begrijpend Lezen (eigen motor): het adres terug naar het startscherm, nagespeeld
const bl = fs.readFileSync(__dirname + '/../begrijpend-lezen/bl-app.js', 'utf8'), ses = {};
const bctx = { JSON, Math, Date, BL_APP: false, BL_SLIM_OUD: 3600000, location: { hostname: 'op-niveau.nl' }, blVoortgang: () => null,
  blSes: (k, v) => { if (v === undefined) return k in ses ? ses[k] : null; if (v === null) delete ses[k]; else ses[k] = String(v) } };
vm.createContext(bctx);
vm.runInContext(fn('blStartUrl', bl) + '\n' + (bl.match(/const blSlimTot = [^\n]+/) || [''])[0] + '\nthis.u=blStartUrl;', bctx);
ses['opn-slim-tot'] = String(Date.now() + 300000); ses['opn-slim-deel'] = 'herhaal';
ok(/[?&]slimrest=(299|300)&slimdeel=herhaal$/.test(bctx.u()), 'Begrijpend Lezen deel 1: slimdeel=herhaal, geen slimvak (' + bctx.u() + ')');
delete ses['opn-slim-deel'];
ok(/[?&]slimrest=(299|300)&slimdeel=vak&slimvak=lezen$/.test(bctx.u()), 'Begrijpend Lezen kwartier: slimdeel=vak&slimvak=lezen (M1)');
ses['opn-slim-tot'] = String(Date.now() - 1000); ok(/[?&]slimvak=lezen$/.test(bctx.u()) && !/slimrest/.test(bctx.u()), 'Begrijpend Lezen tijd om: slimvak mee voor de ster');
ok(/o\.deel === 'vak' && o\.rest >= 15\) blSes\('opn-slim-tot', String\(Date\.now\(\) \+ Math\.min\(900, o\.rest\) \* 1000\)\)/.test(bl), 'Begrijpend Lezen: verder na app dicht, hooguit een kwartier');
ok(/b\.textContent = 'Lees nog ' \+ blMinuten\(tot\) \+ ' voor een ster →'/.test(bl) && /'Nog ' \+ blMinuten\(tot\) \+ ' voor een ster'\)/.test(bl) && /\^\[1-9\]\\d\{1,4\}\$/.test(bl) && /\+x\[0\] >= 15/.test(bl), 'Begrijpend Lezen: knop en klokje in minuten; ?slims onder 15 of met voorloopnul ongeldig');
const bm = vm.runInNewContext((bl.match(/const blMinuten = [^\n]+/) || [''])[0].replace('const blMinuten =', '') , { Date: { now: () => 1e12 }, Math }), t0 = 1e12;   /* vaste tijd: geen grensgeval door een milliseconde */
ok(bm(t0 + 59000) === 'even' && bm(t0 + 60000) === '1 minuut' && bm(t0 + 70000) === '2 minuten' && bm(t0 + 300000) === '5 minuten', 'Begrijpend Lezen: blMinuten geeft even, 1 minuut, 2 minuten (naar boven afgerond)');
ok(/\(deel \? wat \+ ' · nog ' \+ blMinuten\(tot\) :/.test(bl) && /p\.textContent\.replace\(\/Nog \(even\|1 minuut\|\\d\+ minuten\)\/, n2\)/.test(bl), 'Begrijpend Lezen: ook de grote Slimme Start in minuten, en het kader telt goed af (T3)');
console.log(fouten ? fouten + ' fout(en)' : 'Slimme Start per vak: rest en ster alleen bij het eigen vak, knop met minuten tot de ster'); process.exit(fouten ? 1 : 0);
