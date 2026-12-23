// Maakt oefentoets-groep-8/vragen.js.
// Gebruik: REKENEN=pad/naar/RekenenopNiveau TAAL=pad/naar/TaalopNiveau node tools/oefentoets/gen.cjs
// Vaste selectie uit de gekeurde banken; aangepast na keuring Onderwijskwaliteit 23-12
// (onderwijskwaliteit/keuring/oefentoets-groep8-23-12.tsv).
const fs = require('fs'), vm = require('vm'), path = require('path');
const { laad } = require('./ex.cjs');
const OUT = path.join(__dirname, '../../oefentoets-groep-8/vragen.js');
const kaal = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

// lijst: [leerdoel, vorm, optioneel: regex die de vraag moet bevatten]
function pak(ctx, lijst, seed0) {
  const uit = []; let s = seed0;
  for (const [id, vorm, moet, vast] of lijst) {
    let ok = null;
    for (let t = 0; t < (vast ? 1 : 300) && !ok; t++) {
      let it; try { it = ctx.maakItem(id, { seed: vast || (s += 7919), trede: 3, vorm }) } catch (e) { continue }
      if (it.vorm !== vorm) continue;
      const all = String(it.vraag || '') + String(it.fig || '') + String(it.tekst || '');
      if (/style=|<script|on\w+=/i.test(all) || it.rm) continue;
      if (moet && !moet.test(kaal(it.vraag) + ' ' + (it.opties || []).map(o => o.t).join(' / '))) continue;
      if (vorm === 'open' && (it.antw == null || String(it.antw).length > 30)) continue;
      if (vorm === 'mc' && !(it.opties && it.opties.filter(o => o.goed).length === 1)) continue;
      ok = it;
    }
    if (!ok) throw new Error('geen item voor ' + id);
    const ld = ctx.LDS.find(l => l.id === id);
    let opties = ok.opties ? ok.opties.map(o => ({ t: o.t, goed: !!o.goed, fb: o.fb || '' })) : null;
    // "Zin 1" t/m "Zin 4" in de gewone volgorde
    if (opties && opties.every(o => /^Zin \d$/.test(o.t))) opties.sort((a, b) => a.t.localeCompare(b.t));
    uit.push({ ld: id, niv: ld.niv, vorm, vraag: ok.vraag, fig: ok.model ? '' : (ok.fig || ''), tekst: ok.tekst || '', opties,
      antw: ok.antw == null ? null : ok.antw, eenheid: ok.eenheid || '' });
  }
  return uit;
}

const R = laad(process.env.REKENEN || '../RekenenopNiveau');
// elke vraag met een vaste seed, zodat de selectie niet verschuift als er één vraag verandert
const rek = pak(R, [['X5.traktatie', 'open', null, 8920], ['X6.kaartschaal', 'mc', null, 16839], ['G1.breukvan', 'open', null, 24758],
  ['X2.webshop', 'mc', null, 32677], ['B1.staaf', 'open', /tennis en zwemmen/, 104729], ['X5.tegels', 'mc', null, 48515],
  ['X5.skeelers', 'open', null, 56434], ['G3.breukoptellen', 'mc', null, 64353], ['B05.gemiddelde', 'open', null, 72272],
  ['X5.trein', 'mc', null, 80191], ['G05.cijferkeer', 'open', null, 88110], ['M06.hoeken', 'mc', null, 103948]], 1001);
const T = laad(process.env.TAAL || '../TaalopNiveau');
const taal = pak(T, [['S6.ww-bn', 'open', /ontdekken\) geheim/, 25759], ['S5.leestekens', 'mc', /Welke zin is goed.*herrie/, 104949],
  ['S6.ww-mix', 'open', /Vandaag ___ \(beantwoorden\) u de vraag/, 261327], ['S6.tussen-n', 'mc', null, 120787], ['S6.getallen', 'open', null, 128706],
  ['S6.apostrof', 'mc', null, 136625], ['Z6.formuleren', 'mc', /Meestal gaan we altijd/, 651360], ['S7.engels', 'open', /liken/, 683036]], 2002);
// G3.breukoptellen: geen voorbeeld in de vraag, afleiders met een echte denkfout (keuring r2)
{ const q = rek[7]; if (!/<sup>1<\/sup><sub>2<\/sub>.*<sup>1<\/sup><sub>3<\/sub>/.test(q.vraag)) throw new Error('G3: andere breuken');
  q.vraag = q.vraag.replace(/ ?Geef je antwoord als breuk, bijvoorbeeld 5\/6\./, '');
  q.opties = [{ t: '2/5', goed: false, fb: 'Je telde de tellers en de noemers bij elkaar op. Maak eerst de noemers gelijk: 3/6 + 2/6.' },
    { t: '1/6', goed: false, fb: 'Je deed keer in plaats van plus. Maak eerst de noemers gelijk: 3/6 + 2/6.' },
    { t: '2/6', goed: false, fb: 'Je telde alleen de tellers op. Maak eerst de noemers gelijk: 3/6 + 2/6.' },
    { t: '5/6', goed: true, fb: '' }]; }
// B05.gemiddelde: vraag naar het minimum, Finn staat al hoger dan 7,5 (keuring r2)
{ const q = rek[8]; if (!/9; 8,5; 7 en 8,5/.test(kaal(q.vraag)) || q.antw !== 4.5) throw new Error('B05: andere cijfers');
  q.vraag = q.vraag.replace('gemiddeld een 7,5 staan', 'gemiddeld een 8 staan').replace('Welk cijfer is daarvoor nodig?', 'Welk cijfer moet Finn minstens halen?');
  if (!/een 8 staan.*minstens halen/.test(kaal(q.vraag))) throw new Error('B05: tekst niet aangepast'); q.antw = 7; }
// G05.cijferkeer: woordvolgorde
rek[10].vraag = rek[10].vraag.replace('Reken uit onder elkaar:', 'Reken onder elkaar uit:');
// S6.ww-mix: "Morgen" in plaats van "Vandaag", zodat de verleden tijd niet kan (keuring r3)
{ const q = taal[2]; if (!/Vandaag ___ \(beantwoorden\) u de vraag/.test(kaal(q.vraag)) || q.antw !== 'beantwoordt') throw new Error('S6.ww-mix: andere vraag');
  q.vraag = q.vraag.replace('Vandaag', 'Morgen'); }
// S7.engels: zelfde opdracht en gat als de andere werkwoordvragen
{ const q = taal[7]; if (!/^Hij heeft de foto ___ \(liken\)\.$/.test(kaal(q.vraag))) throw new Error('S7: andere vraag');
  q.vraag = 'Schrijf de goede vorm.<br><i>Hij heeft de foto <span class="gat"></span> (liken).</i>'; }
// leestekens: alleen de zin met directe rede (komma en aanhalingstekens)
if (!/herrie/.test(kaal(taal[1].opties.map(o => o.t).join(' ')))) throw new Error('S5.leestekens: verkeerde vraag');

// Leestekst: Begrijpend Lezen n6-bij-1, ongewijzigd uit de bron (BL=pad naar een andere bl-teksten.js mag)
const c = { console, window: {}, document: {} }; vm.createContext(c);
vm.runInContext(fs.readFileSync(process.env.BL || path.join(__dirname, '../../begrijpend-lezen/bl-teksten.js'), 'utf8') + ';globalThis.T=BL_TEKSTEN;', c);
const t = c.T.find(x => x.id === 'n6-bij-1');
const al = JSON.parse(JSON.stringify(t.al));
// de vragen hieronder gaan uit van deze zinnen; breek af als de bron verandert
const moetZin = (a, z, tekst) => { if (al[a][z] !== tekst) throw new Error('leestekst veranderd: ' + a + '.' + z + ' ' + al[a][z]) };
moetZin(0, 2, 'Veel mensen vinden dat een mooi plan.'); moetZin(4, 0, 'Ik vind dat een goed advies.');
moetZin(3, 0, 'Wie bijen echt wil helpen, kan volgens deze onderzoekers beter zorgen voor meer bloemen.'); moetZin(3, 1, 'Daar hebben alle soorten iets aan.');
moetZin(2, 5, 'Bovendien kunnen honingbijen ziektes overdragen op wilde soorten.');
const V = t.vragen, o = (txt, ok) => ok ? { t: txt, ok: 1 } : { t: txt };
const zetGoed = (q, plek) => { const goed = q.o.find(x => x.ok), rest = q.o.filter(x => !x.ok); rest.splice(plek, 0, goed); return rest };
if (V[2].vorm !== 'klik' || JSON.stringify(V[2].ok) !== '[[4,0],[4,1]]') throw new Error('BL-vraag 3 veranderd');
const lees = [
  { vorm: 'mc', v: V[0].v, o: zetGoed(V[0], 2), uitleg: V[0].uitleg },
  { vorm: 'mc', v: V[1].v, o: zetGoed(V[1], 1), uitleg: V[1].uitleg },
  { vorm: 'klik', v: V[2].v, ok: V[2].ok, al: null, uitleg: V[2].uitleg },
  { vorm: 'mc', v: V[3].v, o: zetGoed(V[3], 3), uitleg: V[3].uitleg },
  { vorm: 'wn', v: V[4].v, ok: V[4].ok, uitleg: V[4].uitleg },
  { vorm: 'mc', v: 'In alinea 4 staat: "Daar hebben alle soorten iets aan." Waar verwijst "Daar" naar?',
    o: [o('meer bloemen', 1), o('de bijenkasten'), o('de onderzoekers'), o('de wilde bijen')],
    uitleg: '"Daar" gaat terug naar de zin ervoor: de onderzoekers raden meer bloemen aan. Aan bloemen hebben alle bijen iets.' },
  { vorm: 'wn', v: V[6].v, ok: V[6].ok, uitleg: V[6].uitleg },
  { vorm: 'mc', v: 'In alinea 3 staat: "Bovendien kunnen honingbijen ziektes overdragen op wilde soorten." Wat betekent "overdragen" hier?',
    o: [o('genezen bij'), o('meenemen naar'), o('doorgeven aan', 1), o('verstoppen voor')],
    uitleg: 'Overdragen betekent hier doorgeven: een zieke honingbij kan een wilde bij besmetten.' }
];
for (const q of lees) if (q.vorm === 'mc' && q.o.filter(x => x.ok).length !== 1) throw new Error('mc zonder één goed antwoord');
// goede antwoorden gelijk verdeeld over A-D (keuring r2): plek per meerkeuzevraag
const plek = (q, i) => { const goed = q.opties.find(x => x.goed), rest = q.opties.filter(x => !x.goed); rest.splice(i, 0, goed); q.opties = rest };
plek(rek[5], 0); plek(rek[7], 3); plek(taal[1], 1); plek(taal[5], 0);
const letters = {}; [...rek, ...taal].filter(q => q.opties).forEach(q => { const i = q.opties.findIndex(x => x.goed); letters[i] = (letters[i] || 0) + 1 });
lees.filter(q => q.vorm === 'mc').forEach(q => { const i = q.o.findIndex(x => x.ok); letters[i] = (letters[i] || 0) + 1 });
console.log('goed op A-D:', JSON.stringify(letters)); if (Object.values(letters).some(n => n > 5)) throw new Error('goede antwoorden te vaak op dezelfde plek');
const lezen = { id: t.id, titel: t.titel, al, vragen: lees };
const data = { gemaakt: '2026-12-23', bron: 'Rekenen op Niveau, Taal op Niveau en Begrijpend Lezen (groep 7-8), vaste selectie', rekenen: rek, taal, lezen };
fs.writeFileSync(OUT, '/* Oefentoets groep 8: vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen.\n   Gemaakt met tools/oefentoets/gen.cjs. Niet met de hand wijzigen. */\nconst OT_VRAGEN = ' + JSON.stringify(data, null, 1) + ';\n');
console.log(rek.length, taal.length, lezen.vragen.length);
for (const x of [...rek, ...taal]) console.log(x.ld, x.vorm, '|', kaal(x.vraag).slice(-110), '|', x.opties ? x.opties.map(o => (o.goed ? '*' : '') + o.t).join(' / ') : x.antw + ' ' + x.eenheid);
