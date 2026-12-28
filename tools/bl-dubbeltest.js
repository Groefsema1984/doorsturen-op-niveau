// Begrijpend Lezen · geen dubbele vragen (melding Sander 28-12: in een instaptoets drie keer dezelfde vraag).
// 1) Elke toets die een kind kan krijgen (instaptoets per route, niveautoets per versie, oefenexamen, lang oefenexamen)
//    bevat geen vraag twee keer. Deze toetsen zijn vaste rijen, dus alle routes nalopen = alle keren spelen.
// 2) Vergelijkbare opgaven en herhalen: 300 keer per niveau en vraagsoort drie oefenteksten achter elkaar kiezen,
//    met wisselende vraagvormen ervoor en erna. Geen oefentekst mag binnen die drie keer terugkomen.
// Gebruik: node tools/bl-dubbeltest.js
const fs = require('fs'), path = require('path'), map = path.join(__dirname, '..', 'begrijpend-lezen');
const X = require(path.join(map, 'bl-teksten.js')), V = require(path.join(map, 'bl-teksten-vo.js'));
V(X.BL_THEMAS, X.BL_TEKSTEN, X.BL_MICRO, X.BL_VOORKENNIS, X.BL_BEGRIPPEN, X.BL_EXAMEN, X.BL_EXAMEN_OPEN);
let fouten = 0; const ok = (v, t) => { if (!v) { fouten++; console.log('✗ ' + t) } else console.log('✓ ' + t) };
const uniek = new Map(); X.BL_TEKSTEN.concat(X.BL_EXAMEN || []).forEach(t => uniek.set(t.id, t)); const T = [...uniek.values()];
const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9à-ü ]/g, '').replace(/\s+/g, ' ').trim();
const sleutel = q => norm(q.v) + '|' + norm(JSON.stringify(q.o || q.ok || q.g || ''));
const sets = [], add = (naam, teksten) => sets.push([naam, teksten.flatMap(t => t.vragen.map(q => ({ t, q })))]);
const inst = n => T.find(t => t.instap && !t.begin && t.niv === n), beg = T.find(t => t.instap && t.begin);
for (let n = 1; n <= 12; n++) if (inst(n)) add('instaptoets ' + n + (inst(n + 1) ? ' en ' + (n + 1) : ''), [inst(n), inst(n + 1)].filter(Boolean));
if (beg) add('instaptoets begin en 1', [beg, inst(1)].filter(Boolean));
[...new Set(T.filter(t => t.toets).map(t => t.toets + '|' + (t.versie || 1)))].forEach(k => { const [n, v] = k.split('|');
  add('niveautoets ' + n + ' versie ' + v, T.filter(t => String(t.toets) === n && String(t.versie || 1) === v)) });
[...new Set(T.filter(t => t.examen).map(t => t.examen))].forEach(e => add('oefenexamen ' + e, T.filter(t => t.examen === e)));
[...new Set(T.filter(t => t.lang).map(t => t.niv))].forEach(n => add('lang oefenexamen niveau ' + n, T.filter(t => t.lang && t.niv === n)));
let dubbel = []; for (const [naam, rij] of sets) { const zien = new Map();
  for (const { t, q } of rij) { const k = sleutel(q); if (zien.has(k)) dubbel.push(naam + ': ' + t.id + ' "' + q.v + '"'); zien.set(k, t.id) } }
ok(sets.length >= 30 && !dubbel.length, sets.length + ' toetsen, ' + sets.reduce((a, s) => a + s[1].length, 0) + ' vragen: geen vraag twee keer in één toets' + (dubbel.length ? ': ' + dubbel.slice(0, 3).join(' | ') : ''));
// kiesMicro uit bl.js, met dezelfde regels
const src = fs.readFileSync(path.join(map, 'bl.js'), 'utf8'), a0 = src.indexOf('function kiesMicro('), slot = src.indexOf('return kand.map', a0);
const fn = src.slice(a0, slot) + src.slice(slot).split('\n')[0] + '\n}';
const isKeuze = eval(src.match(/const isKeuze = ([^\n]*)/)[1].split('//')[0]);
const BL_MICRO = X.BL_MICRO, BL_MICRO_VERS = eval(src.match(/const BL_MICRO_VERS = ([^;]*);/)[1]), nu = () => Date.now(); let B;
const kiesMicro = eval('(' + fn.replace('function kiesMicro', 'function') + ')');
const vormen = ['mc', 'wn', 'klik', 'gat', 'orden', 'schema', 'citeer'], keys = [...new Set(BL_MICRO.map(m => m.niv + '|' + m.vh))];
let keer = 0, terug = [];
for (let r = 0; r < 300; r++) for (const k of keys) { const [niv, vh] = k.split('|'); B = { niv: +niv, micro: {} }; const gezien = new Set();
  const ctx = Array.from({ length: 4 }, () => vormen[Math.floor(Math.random() * vormen.length)]);
  for (let i = 0; i < 3; i++) { const m = kiesMicro(vh, ctx.slice(0, 2), null, ctx.slice(2)); keer++; if (gezien.has(m.id) && terug.length < 3) terug.push(k + ' ' + m.id); gezien.add(m.id); B.micro[m.id] = nu() } }
ok(!terug.length, keer + ' keer een oefentekst gekozen (300 x ' + keys.length + ' niveau/soort): geen oefentekst twee keer binnen drie keer' + (terug.length ? ': ' + terug.join(' | ') : ''));
if (fouten) { console.log(fouten + ' fout(en)'); process.exit(1) }
console.log('Begrijpend Lezen: geen dubbele vragen');
