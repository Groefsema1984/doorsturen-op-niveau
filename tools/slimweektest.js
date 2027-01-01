// Slimme Start op het startscherm (app/schil.js), Sander 25-12: weekbalk ma t/m zo met een groen vinkje per afgeronde dag,
// een teller die alleen optelt, "Goed gedaan" na ?slimklaar=1, een nieuwe week vanaf maandag, en niet twee dagen
// achter elkaar hetzelfde herhaalvak als er elders ook iets te herhalen is. Draai: node tools/slimweektest.js
const fs = require('fs'), vm = require('vm');
/* de gewone variant; de strenge variant (SCHIL_STRENG, kwaliteitscontrole 1-1) wordt onderaan apart getest */
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8').replace('const SCHIL_STRENG = true;', 'var SCHIL_STRENG = false;');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const opslag = {}; let zoek = '';
const ctx = { console, localStorage: { getItem: k => k in opslag ? opslag[k] : null, setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } },
  location: { get search() { return zoek }, pathname: '/app/', hash: '' }, history: { replaceState: (a, b, u) => { zoek = u.replace('/app/', '') } }, esc: x => String(x) };
vm.createContext(ctx);
const NU = Date.now;
const zetDag = d => { ctx.Date = class extends Date { constructor(...a) { if (a.length) super(...a); else super(d) } static now() { return +d } } };
zetDag(new Date(2026, 11, 23, 10));   // woensdag 23-12
vm.runInContext(stuk('const SCHIL_VAKKEN', '// In de winkel-app') + stuk('function schilGroep()', '\n') + '\n' + stuk('const schilPastBijGroep', 'function schilSlimBlok') + '\n' + stuk('// ---------- Weekvinkjes', 'function schilVinkSvg') + '\n' + stuk('function schilWeekBalk', '\n}\n') + '\n}\n' + stuk('let schilSlimVan', '\n}\n') + '\n}\n;this.plan=schilSlimPlan;this.balk=schilWeekBalk;this.klaar=schilSlimKlaar;this.week=schilSlimWeek;this.teller=schilSlimTeller;this.datum=schilDatum;this.vakSter=schilVakSter;this.vakFeest=()=>schilVakFeest;this.slimVan=()=>schilSlimVan;', ctx);
const tel = h => (h.match(/s-dag ok/g) || []).length;
ok(tel(ctx.balk()) === 0 && /s-dagbol"><b>0<\/b></.test(ctx.balk()) && (ctx.balk().match(/class="s-dag[ "]/g) || []).length === 8, 'lege week: 7 dagen zonder vinkje + teller 0 (8 rondjes)');
ok(/s-dag nu"><span class="s-dagbol"><\/span>wo/.test(ctx.balk()), 'vandaag (woensdag) is aangegeven');
opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ok(ctx.klaar() === true && zoek === '', 'terug met ?slimklaar=1: geteld en de link is weer schoon');
ok(tel(ctx.balk()) === 1 && /s-dag ok nu/.test(ctx.balk()) && ctx.teller() === 1, 'woensdag groen met vinkje, teller 1');
ok(/class="s-plus">\+1</.test(ctx.balk()), 'boven de ster: +1 (vandaag 1 keer)');
ok(ctx.klaar() === false && ctx.teller() === 1, 'zonder ?slimklaar=1 telt er niets bij (opnieuw laden)');
opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar(); ok(tel(ctx.balk()) === 1 && ctx.teller() === 2, 'twee keer op een dag: één vinkje, teller telt wel door (2)');
ok(/class="s-plus">\+2</.test(ctx.balk()) && /vandaag 2 keer\./.test(ctx.balk()), 'boven de ster: +2 (vandaag 2 keer), ook voor de schermlezer');
zetDag(new Date(2026, 11, 26, 9)); opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar();
ok(tel(ctx.balk()) === 2 && ctx.teller() === 3, 'zaterdag erbij: 2 vinkjes deze week, teller 3');
ok(/class="s-plus">\+1</.test(ctx.balk()), 'nieuwe dag: de dagtelling begint weer bij +1');
ok(/Deze week 2 van de 7 dagen afgerond\. In totaal 3 keer afgerond, vandaag 1 keer\./.test(ctx.balk()), 'schermlezer hoort week en teller');
zetDag(new Date(2026, 11, 28, 8));   // maandag: nieuwe week
ok(tel(ctx.balk()) === 0 && ctx.teller() === 3 && !/s-plus/.test(ctx.balk()), 'maandag: nieuwe week zonder vinkjes en zonder +, teller blijft 3 (telt nooit terug)');
opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar(); ok(tel(ctx.balk()) === 1 && ctx.teller() === 4, 'maandag afgerond: 1 vinkje, teller 4');
ok(ctx.week().length <= 14, 'oude dagen worden opgeruimd');
// herhaalvak wisselt
const OPEN = { rekenen: 'x', taal: 'x', topo: 'x' }, VG = { rekenen: { t: 1, h: 2 }, taal: { t: 2, h: 1 }, topo: { t: 3, h: 9 } };
delete opslag['opn-slimdag']; let p = ctx.plan(OPEN, VG); ok(p.een.id === 'topo', 'meeste te herhalen: Topo');
opslag['opn-slimlaatst'] = JSON.stringify({ v: 'topo', d: ctx.datum(-1) });
delete opslag['opn-slimdag']; p = ctx.plan(OPEN, VG); ok(p.een.id === 'rekenen', 'gisteren Topo herhaald: vandaag het volgende vak met herhaling (Rekenen)');
delete opslag['opn-slimdag']; p = ctx.plan(OPEN, { rekenen: { t: 1, h: 0 }, taal: { t: 2, h: 0 }, topo: { t: 3, h: 9 } }); ok(p.een.id === 'topo', 'alleen Topo heeft iets te herhalen: dan toch Topo');
opslag['opn-slimlaatst'] = JSON.stringify({ v: 'topo', d: ctx.datum(-2) });
delete opslag['opn-slimdag']; p = ctx.plan(OPEN, VG); ok(p.een.id === 'topo', 'eergisteren Topo: vandaag mag Topo weer');
delete opslag['opn-slimdag']; p = ctx.plan(OPEN, VG); const p2 = ctx.plan(OPEN, { rekenen: { t: 1, h: 0 }, taal: { t: 2, h: 0 }, topo: { t: 3, h: 99 } });
ok(p2.een.id === p.een.id && p2.twee.id === p.twee.id, 'de keuze staat vast voor de hele dag (opnieuw laden geeft hetzelfde herhaalvak)');
// nog een keer op dezelfde dag (Sander 25-12): andere vakken, ster telt door
zetDag(new Date(2026, 11, 30, 9)); delete opslag['opn-slimdag']; delete opslag['opn-slimlaatst'];
const OPEN5 = { rekenen: 'x', taal: 'x', topo: 'x', engels: 'x', lezen: 'x' }, VG5 = { rekenen: { t: 5, h: 3 }, taal: { t: 4, h: 2 }, topo: { t: 3, h: 9 }, engels: { t: 2, h: 0 }, lezen: { t: 1, h: 0 } };
const r1 = ctx.plan(OPEN5, VG5), tA = ctx.teller();
opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar();
const r2 = ctx.plan(OPEN5, VG5);
ok(ctx.teller() === tA + 1 && ![r1.een.id, r1.twee.id].includes(r2.een.id) && ![r1.een.id, r1.twee.id].includes(r2.twee.id) && r2.een.id !== r2.twee.id,
  'tweede Slimme Start vandaag: ander herhaalvak en ander nieuw vak (' + r1.een.id + '+' + r1.twee.id + ' -> ' + r2.een.id + '+' + r2.twee.id + '), ster telt door');
ok(ctx.plan(OPEN5, VG5).een.id === r2.een.id, 'die tweede keuze staat daarna weer vast (opnieuw laden)');
opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar();
const r3 = ctx.plan(OPEN5, VG5), alle = [r1.een.id, r1.twee.id, r2.een.id, r2.twee.id, r3.een.id, r3.twee.id];
ok(ctx.teller() === tA + 2 && alle.filter(x => x === r3.een.id).length === 1 && Object.keys(OPEN5).every(k => alle.includes(k)), 'derde keer: het laatste vak, daarna komen alle vakken weer aan de beurt');
opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar();
const r4 = ctx.plan(OPEN5, VG5); ok(!!r4.een && !!r4.twee, 'vierde keer: weer een plan (alle vakken mogen weer)');
zetDag(new Date(2026, 11, 31, 9)); ctx.plan(OPEN5, VG5);
const pDag = JSON.parse(opslag['opn-slimdag'] || '{}'); ok(!(pDag.gehad || []).length, 'een nieuwe dag begint zonder vakken die al geweest zijn');
{ /* 2 open vakken: elke keer wisselen herhalen en nieuwe stof om (keuring 16) */
  delete opslag['opn-slimdag']; delete opslag['opn-slimlaatst']; const O2 = { rekenen: 'x', taal: 'x' }, V2 = { rekenen: { t: 1, h: 2 }, taal: { t: 2, h: 1 } };
  const r = []; for (let i = 0; i < 3; i++) { const q = ctx.plan(O2, V2); r.push(q.een.id + '>' + q.twee.id); opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar(); }
  ok(r[0] !== r[1] && r[1] !== r[2] && r.every(x => x.split('>')[0] !== x.split('>')[1]), '2 vakken: herhalen en nieuwe stof wisselen elke keer om, nooit twee keer hetzelfde vak (' + r.join(', ') + ')');
}
zetDag(new Date(2026, 11, 29, 8)); const t0 = ctx.teller(); zoek = '?slimklaar=1'; delete opslag['opn-slimbezig'];
ok(ctx.klaar() === false && ctx.teller() === t0, 'alleen ?slimklaar=1 zonder echte start telt niet');
opslag['opn-slimbezig'] = String(ctx.Date.now() - 4 * 3600000); zoek = '?slimklaar=1';
ok(ctx.klaar() === false && ctx.teller() === t0, 'start van meer dan 3 uur geleden telt niet');
ok(/'opn-slimteller'/.test(stuk('function schilDemoLeeg', '\n}\n')), 'demo opnieuw: teller en vinkjes gaan mee leeg');
ok(/opn-slimlaatst/.test(stuk("const g = $('a#sSlimGroot')", "\n  $$('.s-vakknop')")), 'klik op Slimme Start onthoudt het herhaalvak van vandaag');
ok(/if \(slimKlaar\)/.test(src) && /Goed gedaan!<\/b> Je hebt de Slimme Start afgerond/.test(src), 'melding "Goed gedaan" na afronden');
// verder waar je gestopt bent (Sander 25-12): de rest van het blok blijft voor vandaag bewaard
{ vm.runInContext("var schilVakUrl=u=>'https://vak.nl/'+u+'/',schilMetParam=(u,x)=>u+'?'+x,schilVinkSvg=()=>'V',schilKlokSvg=()=>'K',schilWeekBalk=()=>'';" +
    stuk('function schilSlimBlok', '// ---------- Weekvinkjes') + ';this.blok=schilSlimBlok;', ctx);
  zetDag(new Date(2027, 0, 4, 9)); ['opn-slimdag', 'opn-slimlaatst', 'opn-slimrest'].forEach(k => delete opslag[k]);
  const O = { rekenen: 'rekenen', taal: 'taal' }, V = { rekenen: { t: 1, h: 2 }, taal: { t: 2, h: 1 } };
  let h = ctx.blok(O, V);
  ok(/href="https:\/\/vak.nl\/rekenen\/\?slim=10&amp;deel=herhaal|href="https:\/\/vak.nl\/rekenen\/\?slim=10&deel=herhaal/.test(h) && /Slimme Start · 20 minuten/.test(h), 'gewoon: 10 minuten herhalen');
  zoek = '?slimrest=240&slimdeel=herhaal'; h = ctx.blok(O, V);
  ok(zoek === '' && !opslag['opn-slimrest'] && !/Ga verder/.test(h), 'los adres met ?slimrest zonder lopende Slimme Start: geen rest (SR5)');
  opslag['opn-slimrest'] = JSON.stringify({ d: '2027-1-4', deel: 'herhaal', geschat: true }); h = ctx.blok(O, V);
  ok(/vak.nl\/rekenen\/\?slim=10&slimverder=1&deel=herhaal&volgend=/.test(h) && /Ga verder waar je was/.test(h) && /Ga verder met herhalen bij Rekenen\. Daarna nieuwe stof bij Taal\./.test(h),
    'app dicht midden in deel 1: "Ga verder waar je was", het vak weet zelf de rest (SR1)');
  zoek = '?slimrest=240&slimdeel=herhaal'; h = ctx.blok(O, V);
  ok(zoek === '' && /vak.nl\/rekenen\/\?slims=240&deel=herhaal&volgend=/.test(h) && /Ga verder waar je was/.test(h) && /Nog 4 minuten herhalen bij Rekenen\. Daarna nieuwe stof bij Taal\./.test(h),
    'gestopt na 6 minuten: verder met nog 4 minuten herhalen in hetzelfde vak, daarna deel 2 (' + (h.match(/<small>[^<]*/) || [''])[0] + ')');
  h = ctx.blok(O, V); ok(/slims=240/.test(h), 'opnieuw laden: de rest blijft staan');
  opslag['opn-slimrest'] = JSON.stringify({ d: '2027-1-4', deel: 'nieuw', geschat: true }); h = ctx.blok(O, V);
  ok(/vak.nl\/taal\/\?slim=10&slimverder=1&deel=nieuw/.test(h) && /Ga verder met nieuwe stof bij Taal\./.test(h), 'app dicht midden in deel 2: verder in het tweede vak (SR1)');
  zoek = '?slimrest=95&slimdeel=nieuw'; h = ctx.blok(O, V);
  ok(/vak.nl\/taal\/\?slims=95&deel=nieuw/.test(h) && !/volgend=/.test(h) && /Nog 2 minuten nieuwe stof bij Taal\./.test(h), 'gestopt in deel 2: verder met de rest nieuwe stof in het tweede vak');
  zoek = '?slimrest=5&slimdeel=nieuw'; h = ctx.blok(O, V); ok(/slims=95/.test(h), 'een rest van een paar seconden telt niet (de oude rest blijft)');
  opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar(); h = ctx.blok(O, V);
  ok(!opslag['opn-slimrest'] && /slim=10&deel=herhaal/.test(h), 'afgerond: de rest is weg, de volgende keer weer 20 minuten');
  opslag['opn-slimrest'] = JSON.stringify({ d: '2027-1-4', deel: 'herhaal', geschat: true }); zoek = '?slimrest=300&slimdeel=herhaal'; ctx.blok(O, V); zetDag(new Date(2027, 0, 5, 9)); delete opslag['opn-slimdag']; h = ctx.blok(O, V);
  ok(/slim=10&deel=herhaal/.test(h) && !/Ga verder/.test(h), 'de volgende dag: weer gewoon 10 + 10 minuten');
  opslag['opn-slimrest'] = JSON.stringify({ d: '2027-1-5', deel: 'herhaal', geschat: true });
  zoek = '?slimrest=99999&slimdeel=herhaal'; h = ctx.blok(O, V); ok(/slims=600&/.test(h), 'nooit meer dan 10 minuten rest');
  zoek = '?slimrest=120&slimdeel=raar'; delete opslag['opn-slimrest']; h = ctx.blok(O, V); ok(!/slims=/.test(h), 'alleen deel herhaal of nieuw');
  const klik = stuk("const g = $('a#sSlimGroot')", "\n  $$('.s-vakknop')");
  ok(/if \(!g\.dataset\.deel\) localStorage\.setItem\('opn-slimrest', JSON\.stringify\(\{ d: schilDatum\(0\), deel: 'herhaal', geschat: true \}\)\)/.test(klik) && /dataset\.deel === 'nieuw'/.test(klik)
    && /localStorage\.setItem\('opn-slimrest', JSON\.stringify\(\{ d: schilDatum\(0\), deel: 'nieuw', geschat: true \}\)\)/.test(src), 'klik: een nieuwe start of deel 2 legt vast dat er een deel loopt (SR1)');
  ok(/'opn-slimrest'/.test(stuk('function schilDemoLeeg', '\n}\n')), 'demo opnieuw: ook de rest gaat leeg');
  ok(/if \(!plan && oud\) try \{ localStorage\.setItem\('opn-slimrest', JSON\.stringify\(\{ d: schilDatum\(0\), deel: 'nieuw', geschat: true \}\)\)/.test(src), 'terugknop in deel 2: de grote knop blijft naar deel 2 wijzen (SR18)');
  ok(/\(m\[2\] === 'herhaal' \? oud\.deel === 'herhaal' : oud\.deel === 'nieuw'\)/.test(src), 'een los adres springt niet van deel 1 naar deel 2 (SR5)');
  ok(/Linksonder<\/b> zie je hoeveel minuten/.test(src) && !/Rechtsboven/.test(src), 'uitleg: het klokje staat linksonder (SR22)');
  // Begrijpend Lezen (zelfde site): geeft de rest net zo mee en begint met ?slims=
  const bl = fs.readFileSync(__dirname + '/../begrijpend-lezen/bl-app.js', 'utf8');
  ok(/q\.get\('slims'\)/.test(bl) && /'slimrest=' \+ Math\.round\(\(tot - Date\.now\(\)\) \/ 1000\) \+ '&slimdeel=' \+ deel/.test(bl)
    && /st\.onclick = \(\) => \{ const u = blStartUrl\(\), bijna = blSlimTot\(\) - Date\.now\(\) < 15000;/.test(bl) && /a\.onclick = \(\) => \{ a\.href = blStartUrl\(\);/.test(bl), 'Begrijpend Lezen: stoppen of Alle vakken geeft de rest mee, ?slims= gaat verder');
  ok(/function blSlimBewaar/.test(bl) && /blSlimBewaar\(\);   \/\* elke 20 seconden/.test(bl) && /'pagehide', blSlimBewaar/.test(bl) && /localStorage\.getItem\('opn-slimrest-bl'\)/.test(bl), 'Begrijpend Lezen: rest ook tussendoor bewaard (app afgesloten)'); }
// ster per vak (Sander 25-12): Slimme Start van één vak (15 min) afgemaakt
{ zetDag(new Date(2026, 11, 29, 10)); const t0 = ctx.teller(), w0 = ctx.week().length;
  ok(/s-vakster leeg/.test(ctx.vakSter('taal', 'Taal')) && /<b>0<\/b>/.test(ctx.vakSter('taal', 'Taal')), 'vakster: nog geen kwartier = witte ster met 0');
  opslag['opn-slimvakbezig'] = JSON.stringify({ v: 'taal', t: ctx.Date.now() - 15 * 60000 }); zoek = '?slimklaar=1&slimvak=taal';   /* een kwartier voorbij, van dit vak (keuring 16 V1, V2) */
  ok(ctx.klaar() === true && JSON.parse(opslag['opn-slimvakster']).taal === 1 && ctx.vakFeest() === 'taal' && ctx.slimVan() === '', 'kwartier Taal afgemaakt: ster bij Taal 1, geen grote feestmelding');
  ok(ctx.teller() === t0 && ctx.week().length === w0, 'kwartier van één vak telt niet bij de grote ster of de weekvinkjes');
  ok(/\+1/.test(ctx.vakSter('taal', 'Taal')) && /aria-label="1 ster: 1 keer een kwartier Taal geoefend"/.test(ctx.vakSter('taal', 'Taal')), 'vakster: +1 en schermlezertekst');
  ok(ctx.klaar() === false && JSON.parse(opslag['opn-slimvakster']).taal === 1, 'opnieuw laden telt niet nog een keer');
  opslag['opn-slimvakbezig'] = JSON.stringify({ v: 'taal', t: ctx.Date.now() - 4 * 3600000 }); zoek = '?slimklaar=1&slimvak=taal'; ctx.klaar();
  ok(JSON.parse(opslag['opn-slimvakster']).taal === 1, 'kwartier ouder dan 3 uur telt niet');
  zoek = '?slimklaar=1'; ok(ctx.klaar() === false && JSON.parse(opslag['opn-slimvakster']).taal === 1, 'losse link ?slimklaar=1 geeft geen ster');
  opslag['opn-slimbezig'] = String(ctx.Date.now() - 20 * 60000); opslag['opn-slimvakbezig'] = JSON.stringify({ v: 'rekenen', t: ctx.Date.now() - 15 * 60000 }); zoek = '?slimklaar=1&slimvak=rekenen'; ctx.klaar();
  ok(ctx.teller() === t0 && JSON.parse(opslag['opn-slimvakster']).rekenen === 1, 'half afgemaakte grote Slimme Start, daarna kwartier Rekenen: alleen ster bij Rekenen (randgeval)');
  const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
  ok(/'opn-slimvakbezig', JSON\.stringify\(\{ v, t: Date\.now\(\) \}\)\); localStorage\.removeItem\('opn-slimbezig'\)/.test(src) && /schilVakKlik\(v\) \} \}\)\);/.test(src) && /g\.onclick = \(\) => \{ try \{ schilVakBezigWeg\(\);/.test(src),
    'klik op kwartier onthoudt het vak en wist de grote start; klik op de grote start wist het kwartier');
  const css = fs.readFileSync(__dirname + '/../app/app.css', 'utf8'); ok(/\.s-vakster::after\{[^}]*var\(--vk/.test(css) && /\.s-vakster::before\{[^}]*#0C1D48/.test(css), 'vakster in de kleur van het vak'); }
{ const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
  ok(/schilMaker\(\)\) \{ let echt = \{\}; try \{ echt = JSON\.parse\(localStorage\.getItem\('opn-vakken'\)/.test(src) && /const k = open\.filter\(v => echt\[v\.id\]\); if \(k\.length\) open = k;/.test(src),
    'ontwikkelaarsstand: Slimme Start kiest alleen vakken die op dit apparaat gekoppeld zijn'); }
{ /* strenge variant: geen rondjes en geen teller, alleen 'Deze week: N dagen' (en niets bij 0) */
  ctx.SCHIL_STRENG = true;
  zetDag(new Date(2026, 11, 30, 10)); opslag['opn-slimweek'] = JSON.stringify([]);
  ok(ctx.balk() === '', 'streng: lege week toont niets');
  opslag['opn-slimbezig'] = String(ctx.Date.now()); zoek = '?slimklaar=1'; ctx.klaar();
  ok(/Deze week: 1 dag</.test(ctx.balk()) && !/s-dagbol|s-plus/.test(ctx.balk()), 'streng: "Deze week: 1 dag", zonder rondjes, teller of +1');
  ctx.SCHIL_STRENG = false; }
{ const s2 = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
  ok(/const SCHIL_STRENG = (true|false);/.test(s2) && /'Klaar voor vandaag'|<b>Klaar voor vandaag<\/b>/.test(s2) && /SCHIL_STRENG \? '' : schilVakSter\(/.test(s2), 'streng: schakelaar, "Klaar voor vandaag" en geen vakster'); }
console.log(fouten ? fouten + ' fout(en)' : 'Slimme Start: weekvinkjes, teller, wisselend herhaalvak en verder waar je gestopt bent'); process.exit(fouten ? 1 : 0);
