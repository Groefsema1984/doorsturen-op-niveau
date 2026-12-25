// Begrijpend Lezen: maakt begrijpend-lezen/kerndoelen/koppeling.json. Per leerdoel (niveau x deelvaardigheid, examenbegrip,
// samenvatten, lezen voor je plezier) de kerndoelen Nederlands (Besluit vernieuwde kerndoelen, Stb. 2026, 198) en het
// referentieniveau. Zelfde vorm als kerndoelen/koppeling.json van Taal op Niveau (codes PO-/VO- + kerndoel 1-9 met doelzin A-D).
// Niveau 1-6 = basisschool (PO-codes), 7-8 = onderbouw vo (VO-codes), 9-12 = bovenbouw: examenprogramma, geen kerndoelen.
// Gebruik: node tools/bl-kerndoelen.js        (schrijft het bestand)
//          node tools/bl-kerndoelen.js --check (faalt als het bestand niet klopt met de huidige teksten; draait in bl-controle)
const fs = require('fs'), path = require('path'), vm = require('vm');
const MAP = path.join(__dirname, '..', 'begrijpend-lezen');
const ctx = { window: {}, localStorage: { getItem: () => null, setItem: () => {} }, console, module: undefined };
vm.createContext(ctx);
for (const f of ['aoede.js', 'bl-teksten.js', 'bl-teksten-vo.js', 'bl.js']) vm.runInContext(fs.readFileSync(path.join(MAP, f), 'utf8'), ctx, { filename: f });
const D = vm.runInContext('({ vh: Object.keys(BL_VH), teksten: BL_TEKSTEN.map(t => ({ niv: t.niv, soort: t.soort, thema: t.thema, vh: t.vragen.map(q => q.vh || t.vh) })), micro: BL_MICRO.map(m => ({ niv: m.niv, vh: m.vh })), begrippen: BL_BEGRIPPEN.map(b => ({ id: b.id, naam: b.naam, vanaf: b.vanaf || 0 })), samenvat: (typeof BL_SAMENVAT !== "undefined" ? BL_SAMENVAT : []).map(t => t.niv) })', ctx);

const DOEL = { '2A': 'Begrip van zakelijke en literaire teksten', '2B': 'Evalueren van en reflecteren op zakelijke en literaire teksten',
  '2C': 'De betrouwbaarheid van verschillende bronnen verkennen', '3C': 'Schrijven om kennis op te bouwen', '6A': 'De relatie tussen vorm en betekenis van taal',
  '8A': 'Een eigen leesvoorkeur ontwikkelen', '8B': 'De waarde van literatuur verkennen', '9A': 'Inzicht in verhalende teksten' };
const DOEL_VO = { '6C': 'Zakelijke tekstgenres (aanvulling havo/vwo)', '6D': 'Overtuigingskracht van argumentatie (aanvulling havo/vwo)' };
// deelvaardigheid -> kerndoelen (doelzinnen uit het besluit)
const VH = { woord: ['2A', '6A'], verwijzen: ['2A'], signaal: ['2A'], structuur: ['2A'], infereren: ['2A', '2B'], bewaken: ['2A'], kritisch: ['2B', '2C'] };
const REF = n => n <= 4 ? 'op weg naar 1F' : n === 5 ? '1F' : n <= 9 ? '2F' : n <= 11 ? '3F' : '4F';
const code = (n, k) => n <= 6 ? 'PO-' + k : n <= 8 ? 'VO-' + k : null;
const kd = (n, ks) => [...new Set(ks.map(k => code(n, k)).filter(Boolean))];

const lds = {};
const nivs = [...new Set(D.teksten.map(t => t.niv))].sort((a, b) => a - b);
for (const n of nivs) {
  const gebruikt = new Set(D.teksten.filter(t => t.niv === n).flatMap(t => t.vh).concat(D.micro.filter(m => m.niv === n).map(m => m.vh)));
  for (const vh of D.vh) if (gebruikt.has(vh)) {
    const fictie = D.teksten.some(t => t.niv === n && ['verhaal', 'gedicht'].includes(t.soort));
    const ks = VH[vh].concat(fictie && ['structuur', 'infereren'].includes(vh) ? ['9A'] : []);   // verhalen en gedichten: inzicht in verhalende teksten
    lds[`niv${n}.${vh}`] = n <= 8 ? { kd: kd(n, ks), ref: REF(n) } : { kd: [], ref: REF(n), ex: 'examenprogramma Nederlands, domein leesvaardigheid' };
  }
  // Twee bronnen vergelijken (kerndoelenadvies 24-12, punt 3): maker, doel, datum, feit en mening, perspectief, betrouwbaarheid
  if (D.teksten.some(t => t.niv === n && t.thema === 'bronnen')) lds[`niv${n}.bronnen`] = n <= 8 ? { kd: kd(n, ['2A', '2B', '2C']), ref: REF(n) } : { kd: [], ref: REF(n), ex: 'examenprogramma Nederlands, domein leesvaardigheid' };
  lds[`niv${n}.plezier`] = n <= 8 ? { kd: kd(n, ['8A', '8B']), ref: REF(n) } : { kd: [], ref: REF(n), ex: 'examenprogramma Nederlands, domein literatuur (leesplezier)' };
}
for (const n of [...new Set(D.samenvat)].sort((a, b) => a - b)) lds[`niv${n}.samenvatten`] = n <= 8 ? { kd: kd(n, ['2A', '3C']), ref: REF(n) } : { kd: [], ref: REF(n), ex: 'examenprogramma Nederlands, domein leesvaardigheid' };
// examenbegrippen: vanaf klas 1 al te oefenen (onderbouw = VO-kerndoelen), op het examen = examenprogramma
const BEGRIP = { tekstdoel: ['2A', '6C'], hoofdgedachte: ['2A'], opbouw: ['2A', '6C'], tekstverband: ['2A'], argumentatie: ['2A', '2B', '6D'],
  bron: ['2B', '2C'], informatie: ['2A', '6A'], drogreden: ['2B', '6D'], schema: ['2B', '6D'], samenvatten: ['2A', '3C'] };
for (const b of D.begrippen) lds[`examen.${b.id}`] = { kd: kd(7, BEGRIP[b.id] || []), ref: '2F-4F', ex: 'examenprogramma Nederlands, domein leesvaardigheid' };

const KD = {}; for (const [k, v] of Object.entries(DOEL)) { KD['PO-' + k] = v; KD['VO-' + k] = v } for (const [k, v] of Object.entries(DOEL_VO)) KD['VO-' + k] = v;
const out = { versie: '2026', vak: 'begrijpend-lezen', bron: 'Besluit vernieuwde kerndoelen Nederlands en rekenen-wiskunde, Stb. 2026, 198 (https://zoek.officielebekendmakingen.nl/stb-2026-198.html)',
  toelichting: 'Leerdoel = niveau x deelvaardigheid (niv5.signaal), examenbegrip (examen.tekstdoel), samenvatten, twee bronnen vergelijken (niv5.bronnen) of lezen voor je plezier. Niveau 1-6 basisschool (PO-codes), 7-8 onderbouw vo (VO-codes), 9-12 bovenbouw: examenprogramma, geen kerndoelen. Codes zoals bij Taal op Niveau.',
  leerdoelen: lds, kerndoelen: KD };
const doel = path.join(MAP, 'kerndoelen', 'koppeling.json'), tekst = JSON.stringify(out, null, 1) + '\n';
const fouten = Object.entries(lds).filter(([id, l]) => /^niv[1-8]\./.test(id) && !l.kd.length).map(([id]) => id)
  .concat(Object.values(lds).flatMap(l => l.kd).filter(c => !KD[c]).map(c => 'onbekende code ' + c));
if (fouten.length) { console.log('Kerndoelen: zonder koppeling of onbekend: ' + fouten.join(', ')); process.exit(1) }
if (process.argv.includes('--check')) {
  const nu = fs.existsSync(doel) ? fs.readFileSync(doel, 'utf8') : '';
  if (nu !== tekst) { console.log('begrijpend-lezen/kerndoelen/koppeling.json is niet bijgewerkt: draai node tools/bl-kerndoelen.js'); process.exit(1) }
  console.log(`Kerndoelen: ${Object.keys(lds).length} leerdoelen gekoppeld`);
} else { fs.mkdirSync(path.dirname(doel), { recursive: true }); fs.writeFileSync(doel, tekst); console.log(`${Object.keys(lds).length} leerdoelen -> ${path.relative(process.cwd(), doel)}`) }
