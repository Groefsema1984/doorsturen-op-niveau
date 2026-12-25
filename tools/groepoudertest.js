// Groep op het startscherm (app/schil.js), Sander 25-12:
// - het kind kiest de groep één keer (met bevestigen) en kan hem daarna niet zelf wijzigen;
// - met een ouder- of schoolaccount bepaalt de ouder of school de groep;
// - elk schooljaar (1 augustus) gaat de groep vanzelf omhoog; na groep 8 eerst vmbo, havo of vwo kiezen.
// Draai: node tools/groepoudertest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let opslag = {};
const ls = { getItem: k => (k in opslag ? opslag[k] : null), setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } };
const ctx = { localStorage: ls, console, schilDemo: () => false, Intl };
vm.createContext(ctx);
vm.runInContext(stuk('// De groep die de ouder', 'function schilGroepKlik'), ctx);
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };

// schooljaar wisselt op 1 augustus, Nederlandse tijd
ok(ctx.schilSchooljaar(new Date('2027-07-31T21:59:00Z')) === 2026 && ctx.schilSchooljaar(new Date('2027-07-31T22:01:00Z')) === 2027, 'schooljaar wisselt op 1 augustus 00:00 Nederlandse tijd');
const nu = ctx.schilSchooljaar();

// kiezen en wijzigen
opslag = {}; ok(/sGroepKies/.test(ctx.schilGroepBlok()), 'nog geen groep: het kind kiest');
opslag = { 'opn-groep': '5' };
const bl = ctx.schilGroepBlok();
ok(!/>Wijzig</.test(bl) && /Vraag je ouder/.test(bl), 'niet gekoppeld: geen knop Wijzig voor het kind, wel "Klopt dit niet? Vraag je ouder"');
ok(/Je kiest dit één keer\. Klopt het later niet\? Dan past je ouder het aan\./.test(src) && !/Elk jaar ga je vanzelf/.test(src), 'bevestigen belooft niets wat met een account niet klopt');
ok(/function schilGroepBevestig/.test(src) && /Zit je in \$\{naam\}\?/.test(src) && /schilGroepBevestig\(g\)/.test(src), 'kiezen gaat via een bevestiging ("Zit je in groep 7?")');
ok(/Voor ouders: in welke groep zit uw kind\?/.test(src), 'het aanpasvenster is voor de ouder, in de u-vorm');
ctx.schilGroepVanOuder('groep 7'); ok(opslag['opn-groep'] === '7' && +opslag['opn-groep-jaar'] === nu, 'groep van de ouder overschrijft een eerdere keuze en geldt voor dit schooljaar');
ok(opslag['opn-groep-bron'] === 'ouder', 'de groep van de ouder of school wordt als zodanig onthouden');
opslag = { 'opn-groep': '5', 'opn-groep-bron': 'ouder', 'opn-koppel-sleutels': JSON.stringify({ lezen: { i: 'x', t: 'y' } }) };
const b = ctx.schilGroepBlok();
ok(!/sGroepWijzig/.test(b) && /past je ouder of school aan/.test(b), 'gekoppeld met een code en groep van de ouder: geen knop');
opslag = { 'opn-groep': '6', 'opn-groep-bron': 'ouder', 'opn-vakken': JSON.stringify({ rekenen: 'https://rekenenopniveau.nl/' }) };
ok(!/sGroepWijzig/.test(ctx.schilGroepBlok()), 'gekoppeld via koppellink (opn-vakken), groep van de ouder: geen knop');
opslag = { 'opn-groep': '6', 'opn-vakken': JSON.stringify({ rekenen: 'https://rekenenopniveau.nl/' }) };
ok(/sGroepWijzig/.test(ctx.schilGroepBlok()), 'gekoppeld maar de groep is een eigen keuze (ouder stelde niets in): een verkeerde tik blijft te herstellen (keuring 16, S5-RAND)');
opslag = {};
ctx.schilGroepVanOuder('klas 2'); ok(opslag['opn-groep'] === '10', 'klas 2 wordt 10');
ctx.schilGroepVanOuder('klas 3 havo'); ok(opslag['opn-groep'] === '11' && opslag['opn-groep-niveau'] === 'havo', 'klas 3 havo wordt 11, met havo');
ctx.schilGroepVanOuder('onzin'); ok(opslag['opn-groep'] === '11', 'onleesbare groep verandert niets');

// elk jaar een groep hoger (zonder account)
opslag = { 'opn-groep': '5', 'opn-groep-jaar': String(nu) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '5', 'zelfde schooljaar: niets');
opslag = { 'opn-groep': '5', 'opn-groep-jaar': String(nu - 1) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '6' && +opslag['opn-groep-jaar'] === nu, 'nieuw schooljaar: een groep hoger');
ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '6', 'twee keer openen telt niet dubbel');
opslag = { 'opn-groep': '3', 'opn-groep-jaar': String(nu - 2) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '5', 'twee jaar niet geopend: twee groepen hoger');
opslag = { 'opn-groep': '5' }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '5' && +opslag['opn-groep-jaar'] === nu, 'oude keuze zonder jaartal: telt vanaf nu');
opslag = { 'opn-groep': '7', 'opn-groep-jaar': String(nu - 2) }; ctx.schilGroepJaarwissel();
ok(opslag['opn-groep'] === '8' && ctx.schilMoetKlasKiezen(), 'groep 7, twee jaar later: groep 8 en daarna eerst vmbo, havo of vwo kiezen');
opslag = { 'opn-groep': '8', 'opn-groep-jaar': String(nu) }; ok(!ctx.schilMoetKlasKiezen(), 'groep 8 in dit schooljaar: nog niets kiezen');
ok(/id="sNogG8">Ik zit nog in groep 8</.test(src), 'de klas-1-vraag heeft een uitweg voor wie in groep 8 blijft');
opslag = { 'opn-groep': '8', 'opn-vakken': JSON.stringify({ rekenen: 'x' }), 'opn-kies-klas': '1', 'opn-klas-later': new Date().toDateString() }; ok(!ctx.schilMoetKlasKiezen(), 'met account en "nog in groep 8": vandaag niet opnieuw vragen');
ok(/if \(j\.kiesKlas && schilMoetKlasKiezen\(\)\) schilKlasKiesDlg\(\)/.test(src), 'na het synchroniseren komt de klas-1-vraag niet terug als het kind vandaag "nog in groep 8" koos');
opslag = { 'opn-groep': '12', 'opn-groep-niveau': 'vmbo', 'opn-groep-jaar': String(nu - 1) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '12', 'vmbo klas 4 blijft staan (laatste leerjaar)');
opslag = { 'opn-groep': '12', 'opn-groep-niveau': 'havo', 'opn-groep-jaar': String(nu - 1) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '13', 'havo klas 4 wordt klas 5');
opslag = { 'opn-groep': '5', 'opn-groep-bron': 'ouder', 'opn-groep-jaar': String(nu - 1), 'opn-vakken': JSON.stringify({ rekenen: 'x' }) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '5', 'met een account en een groep van de ouder doet de server het, niet het apparaat');
opslag = { 'opn-groep': '5', 'opn-groep-jaar': String(nu - 1), 'opn-vakken': JSON.stringify({ rekenen: 'x' }) }; ctx.schilGroepJaarwissel(); ok(opslag['opn-groep'] === '6', 'met een account maar een eigen keuze: het apparaat schuift door (de server kent die groep niet)');
opslag = { 'opn-groep': '8', 'opn-vakken': JSON.stringify({ rekenen: 'x' }), 'opn-kies-klas': '1' }; ok(ctx.schilMoetKlasKiezen(), 'met een account: de server zegt wanneer er gekozen moet worden');
opslag = { 'opn-groep': '10', 'opn-groep-niveau': 'vwo' }; ok(ctx.schilGroepBlok().includes('klas 2 vwo'), 'het startscherm noemt de school: klas 2 vwo');
console.log(fouten ? fouten + ' fout(en)' : 'Groep: één keer kiezen, elk jaar vanzelf hoger, daarna past de ouder hem aan'); process.exit(fouten ? 1 : 0);
