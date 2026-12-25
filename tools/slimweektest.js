// Slimme Start op het startscherm (app/schil.js), Sander 25-12: weekbalk ma t/m zo met een groen vinkje per afgeronde dag,
// een teller die alleen optelt, "Goed gedaan" na ?slimklaar=1, een nieuwe week vanaf maandag, en niet twee dagen
// achter elkaar hetzelfde herhaalvak als er elders ook iets te herhalen is. Draai: node tools/slimweektest.js
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const stuk = (start, eind) => { const a = src.indexOf(start), b = src.indexOf(eind, a); if (a < 0 || b < 0) throw new Error('niet gevonden: ' + start); return src.slice(a, b) };
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
const opslag = {}; let zoek = '';
const ctx = { console, localStorage: { getItem: k => k in opslag ? opslag[k] : null, setItem: (k, v) => { opslag[k] = String(v) }, removeItem: k => { delete opslag[k] } },
  location: { get search() { return zoek }, pathname: '/app/' }, history: { replaceState: (a, b, u) => { zoek = u.replace('/app/', '') } }, esc: x => String(x) };
vm.createContext(ctx);
const NU = Date.now;
const zetDag = d => { ctx.Date = class extends Date { constructor(...a) { if (a.length) super(...a); else super(d) } static now() { return +d } } };
zetDag(new Date(2026, 11, 23, 10));   // woensdag 23-12
vm.runInContext(stuk('const SCHIL_VAKKEN', '// In de winkel-app') + stuk('function schilGroep()', '\n') + '\n' + stuk('const schilPastBijGroep', 'function schilSlimBlok') + '\n' + stuk('// ---------- Weekvinkjes', 'function schilVinkSvg') + '\n' + stuk('function schilWeekBalk', '\n}\n') + '\n}\n' + stuk('let schilSlimVan', '\n}\n') + '\n}\n;this.plan=schilSlimPlan;this.balk=schilWeekBalk;this.klaar=schilSlimKlaar;this.week=schilSlimWeek;this.teller=schilSlimTeller;this.datum=schilDatum;', ctx);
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
ok(/opn-slimlaatst/.test(stuk("const g = $('#sSlimGroot')", '\n')), 'klik op Slimme Start onthoudt het herhaalvak van vandaag');
ok(/if \(slimKlaar\)/.test(src) && /Goed gedaan!<\/b> Je hebt de Slimme Start afgerond/.test(src), 'melding "Goed gedaan" na afronden');
console.log(fouten ? fouten + ' fout(en)' : 'Slimme Start: weekvinkjes, teller en wisselend herhaalvak'); process.exit(fouten ? 1 : 0);
