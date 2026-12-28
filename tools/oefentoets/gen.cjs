// Maakt oefentoets-groep-8/vragen.js.
// Gebruik: REKENEN=pad/naar/RekenenopNiveau TAAL=pad/naar/TaalopNiveau node tools/oefentoets/gen.cjs
// Vaste selectie uit de gekeurde banken; aangepast na keuring Onderwijskwaliteit 23-12
// (onderwijskwaliteit/keuring/oefentoets-groep8-23-12.tsv).
const fs = require('fs'), vm = require('vm'), path = require('path');
const { laad } = require('./ex.cjs');
const OUT = path.join(__dirname, '../../oefentoets-groep-8/vragen.js');
const kaal = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

// lijst: [leerdoel, vorm, optioneel: regex die de vraag moet bevatten]
function stappenUit(ctx, it) {
  if (typeof ctx.uitwerkingHtml !== 'function') return null;
  let h = ''; try { h = ctx.uitwerkingHtml(it) || '' } catch (e) { return null }
  const li = [...String(h).matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => kaal(m[1].replace(/<span class="breuk"><sup>(\d+)<\/sup><sub>(\d+)<\/sub><\/span>/g, ' $1/$2 ')).replace(/ ([.,])/g, '$1').trim()).filter(Boolean);
  return li.length ? li : null;
}
function pak(ctx, lijst, seed0) {
  const uit = []; let s = seed0;
  for (const [id, vorm, moet, vast, soort, dom, punt] of lijst) {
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
    if (!/^(basis|pittig)$/.test(soort) || !dom || !punt) throw new Error('soort, domein of oefenpunt ontbreekt: ' + id);
    uit.push({ ld: id, niv: ld.niv, soort, dom, punt, vorm, vraag: ok.vraag, fig: ok.model ? '' : (ok.fig || ''), tekst: ok.tekst || '', opties,
      antw: ok.antw == null ? null : ok.antw, eenheid: ok.eenheid || '', stappen: stappenUit(ctx, ok) });
  }
  return uit;
}

const R = laad(process.env.REKENEN || '../RekenenopNiveau');
// elke vraag met een vaste seed, zodat de selectie niet verschuift als er één vraag verandert
// Deel 1 Rekenen: 24 vragen, per domein 6 (3 basis, 3 pittig). Basis = bedoeld voor 1F, pittig = bedoeld voor 1S/2F
// (advies Onderwijskwaliteit 28-12). G getallen, V verhoudingen, M meten en meetkunde, B verbanden.
const rek = pak(R, [
  ['X5.traktatie', 'open', null, 8920, 'basis', 'G', 'Verhaalsommen met geld'],
  ['X6.kaartschaal', 'mc', null, 16839, 'pittig', 'V', 'Rekenen met de schaal van een kaart'],
  ['G1.breukvan', 'open', null, 24758, 'basis', 'G', 'Een breuk van een aantal'],
  ['X2.webshop', 'mc', null, 32677, 'pittig', 'G', 'Rekenen met prijzen uit een tabel'],
  ['B1.staaf', 'open', /tennis en zwemmen/, 104729, 'basis', 'B', 'Een staafdiagram aflezen'],
  ['X5.tegels', 'mc', null, 48515, 'basis', 'M', 'Hoeveel tegels er op een vlak passen'],
  ['X5.skeelers', 'open', null, 56434, 'basis', 'V', 'Korting uitrekenen'],
  ['G3.breukoptellen', 'mc', null, 64353, 'pittig', 'G', 'Breuken optellen'],
  ['B05.gemiddelde', 'open', null, 72272, 'pittig', 'B', 'Het gemiddelde'],
  ['X5.trein', 'mc', null, 80191, 'basis', 'M', 'Rekenen met tijd'],
  ['G05.cijferkeer', 'open', null, 88110, 'basis', 'G', 'Onder elkaar vermenigvuldigen'],
  ['M06.hoeken', 'mc', null, 103948, 'basis', 'M', 'Hoeken in graden'],
  // erbij 28-12
  ['G3.negatief', 'mc', /−11/, 9, 'pittig', 'G', 'Rekenen met negatieve getallen'],
  ['V1.vtabel', 'open', null, 1, 'basis', 'V', 'Rekenen met een verhoudingstabel'],
  ['V1.verdelen', 'mc', null, 998, 'basis', 'V', 'Eerlijk verdelen in een verhouding'],
  ['V06.procentstijging', 'mc', null, 14, 'pittig', 'V', 'Hoeveel procent iets duurder wordt'],
  ['V3.snelheid', 'open', null, 23, 'pittig', 'V', 'De gemiddelde snelheid'],
  ['M1.tijd', 'open', null, 1, 'basis', 'M', 'Rekenen met tijd'],
  ['M2.inhoud', 'mc', null, 1, 'pittig', 'M', 'De inhoud in liters'],
  ['M3.driehoek', 'open', null, 1, 'pittig', 'M', 'De oppervlakte van een driehoek'],
  ['B1.tabel', 'mc', null, 1, 'basis', 'B', 'Informatie uit een tabel halen'],
  ['B2.lijngrafiek', 'open', null, 998, 'pittig', 'B', 'Een lijngrafiek aflezen'],
  ['B2.dienstregeling', 'mc', null, 998, 'pittig', 'B', 'Een dienstregeling lezen'],
  ['B3.mediaan', 'open', null, 39, 'pittig', 'B', 'De mediaan vinden']], 1001);
const T = laad(process.env.TAAL || '../TaalopNiveau');
// Deel 2 Taalverzorging: 18 vragen (9 basis, 9 pittig). W werkwoorden, S spelling, L leestekens en hoofdletters, Z zinnen.
const taal = pak(T, [
  ['S6.ww-bn', 'open', /ontdekken\) geheim/, 25759, 'pittig', 'W', 'Het voltooid deelwoord voor een zelfstandig naamwoord'],
  ['S5.leestekens', 'mc', /Welke zin is goed.*herrie/, 104949, 'basis', 'L', 'Leestekens als iemand iets zegt'],
  ['S6.ww-mix', 'open', /Vandaag ___ \(beantwoorden\) u de vraag/, 261327, 'pittig', 'W', 'Werkwoorden: d, t of dt'],
  ['S6.tussen-n', 'mc', null, 120787, 'pittig', 'S', 'Samengestelde woorden met of zonder tussen-n'],
  ['S6.getallen', 'open', null, 128706, 'pittig', 'S', 'Getallen in letters schrijven'],
  ['S6.apostrof', 'mc', null, 136625, 'basis', 'S', "Meervoud met 's"],
  ['Z6.formuleren', 'mc', /Meestal gaan we altijd/, 651360, 'pittig', 'Z', 'Zinnen die dubbelop zijn'],
  ['S7.engels', 'open', /liken/, 683036, 'pittig', 'W', 'Engelse werkwoorden in het Nederlands'],
  // erbij 28-12
  ['S5.ww-vt', 'open', /reizen/, 1, 'basis', 'W', "Verleden tijd: -te of -de ('t kofschip)"],
  ['S5.ww-vd', 'mc', /pakken/, 998, 'basis', 'W', 'Voltooid deelwoord: d of t'],
  ['S5.ww-jij', 'open', /rijden\) jij/, 1, 'pittig', 'W', 'Het werkwoord als jij achter het werkwoord staat'],
  ['S5.meervoud', 'mc', /pyjama/, 998, 'basis', 'S', "Meervoud: -s, -'s of -en"],
  ['S7.hoofdletters', 'mc', /Wereldoorlog/, 1, 'basis', 'L', 'Hoofdletters bij namen'],
  ['S7.bijvnw', 'open', /lief/, 1, 'basis', 'S', 'Bijvoeglijk naamwoord: met of zonder -e'],
  ['S7.homofonen', 'mc', /niet erg/, 1, 'basis', 'W', 'Werkwoorden die hetzelfde klinken'],
  ['Z7.hunhen', 'mc', /jassen/, 1, 'pittig', 'Z', 'Hun, hen of zij'],
  ['S6.saboteur', 'mc', /taart/, 1, 'pittig', 'W', 'Een fout vinden in een tekst'],
  ['S7.saboteur', 'mc', /leerlingenraad/, 998, 'pittig', 'W', 'Een fout vinden in een tekst']], 2002);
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
  { soort: 'pittig', vh: 'structuur', vorm: 'mc', v: V[0].v, o: zetGoed(V[0], 2), uitleg: V[0].uitleg },
  { soort: 'pittig', vh: 'signaal', vorm: 'mc', v: V[1].v, o: zetGoed(V[1], 1), uitleg: V[1].uitleg },
  { soort: 'pittig', vh: 'kritisch', vorm: 'klik', v: V[2].v, ok: V[2].ok, al: null, uitleg: V[2].uitleg },
  { soort: 'basis', vh: 'kritisch', vorm: 'mc', v: V[3].v, o: zetGoed(V[3], 3), uitleg: V[3].uitleg },
  { soort: 'basis', vh: 'bewaken', vorm: 'wn', v: V[4].v, ok: V[4].ok, uitleg: V[4].uitleg },
  { soort: 'basis', vh: 'verwijzen', vorm: 'mc', v: 'In alinea 4 staat: "Daar hebben alle soorten iets aan." Waar verwijst "Daar" naar?',
    o: [o('meer bloemen', 1), o('de bijenkasten'), o('de onderzoekers'), o('de wilde bijen')],
    uitleg: '"Daar" gaat terug naar de zin ervoor: de onderzoekers raden meer bloemen aan. Aan bloemen hebben alle bijen iets.' },
  { soort: 'basis', vh: 'bewaken', vorm: 'wn', v: V[6].v, ok: V[6].ok, uitleg: V[6].uitleg },
  { soort: 'basis', vh: 'woord', vorm: 'mc', v: 'In alinea 3 staat: "Bovendien kunnen honingbijen ziektes overdragen op wilde soorten." Wat betekent "overdragen" hier?',
    o: [o('genezen bij'), o('meenemen naar'), o('doorgeven aan', 1), o('verstoppen voor')],
    uitleg: 'Overdragen betekent hier doorgeven: een zieke honingbij kan een wilde bij besmetten.' }
];
for (const q of lees) if (q.vorm === 'mc' && q.o.filter(x => x.ok).length !== 1) throw new Error('mc zonder één goed antwoord');
// Twee teksten erbij (28-12): een verhaal en een uitleggende tekst uit Begrijpend Lezen groep 8, vragen ongewijzigd.
// Per vraag: [nummer in de bron, basis of pittig, plek van het goede antwoord]. Klikvragen op één woord laten we weg.
// spelling zoals in BL PR 279 (n6-vk-3): zin gesplitst, "onder in", "uitgaat". Werkt ook als de bron al is bijgewerkt.
const OUD_ONTBIJT = 'Bij het ontbijt twijfelde hij nog even, maar uiteindelijk stopte hij het hesje toch weer onderin zijn tas.';
const NIEUW_ONTBIJT = ['Bij het ontbijt twijfelde hij nog even.', 'Toch stopte hij het hesje weer onder in zijn tas.'];
function extraTekst(id, keus) {
  const tk = c.T.find(x => x.id === id); if (!tk) throw new Error('tekst ontbreekt: ' + id);
  const vr = keus.map(([n, soort, plk]) => {
    const q = tk.vragen[n]; if (!q) throw new Error(id + ': vraag ' + n + ' ontbreekt');
    if (!/^(mc|wn|klik)$/.test(q.vorm)) throw new Error(id + ': vorm ' + q.vorm);
    if (q.vorm === 'klik' && q.ok.some(p => p.length !== 2)) throw new Error(id + ': klik op een woord');
    const uit = { soort, vh: q.vh, vorm: q.vorm, v: q.v, uitleg: q.uitleg };
    if (q.vorm === 'mc') {
      if (q.o.filter(x => x.ok).length !== 1) throw new Error(id + ': mc zonder één goed');
      uit.o = zetGoed(q, plk == null ? q.o.findIndex(x => x.ok) : plk).map(x => x.ok ? { t: x.t, ok: 1 } : { t: x.t });
    } else { uit.ok = q.ok; if (q.vorm === 'klik') uit.al = null }
    return uit;
  });
  return { id: tk.id, titel: tk.titel, al: JSON.parse(JSON.stringify(tk.al)).map(a => a.flatMap(z => z === OUD_ONTBIJT ? NIEUW_ONTBIJT : [z.replace('de deur uit gaat', 'de deur uitgaat')])), vragen: vr };
}
// de klikvragen wijzen naar deze zinnen; breek af als de bron verandert
const vk = c.T.find(x => x.id === 'n6-vk-3'), dw = c.T.find(x => x.id === 'n6-dw-2');
if (vk.al[1][2] !== 'Dus bleef het hesje in de tas.' || vk.al[2][3] !== 'Daans achterlampje doet het niet, en hij draagt een zwarte jas.') throw new Error('n6-vk-3 veranderd');
if (!/^Warm bloed dat van het lichaam/.test(dw.al[1][2])) throw new Error('n6-dw-2 veranderd');
const tekst2 = extraTekst('n6-vk-3', [[0, 'pittig', 1], [3, 'basis'], [2, 'basis', 3], [4, 'basis'], [5, 'pittig', 2]]);
// keuring 16: ook "nog bijna donker" (alinea 1, zin 2) verklaart waarom de chauffeur Daan laat ziet
if (vk.al[0][1] !== 'Het is november en nog bijna donker.') throw new Error('n6-vk-3 veranderd');
tekst2.vragen[3].ok = [[2, 3], [0, 1]];
const tekst3 = extraTekst('n6-dw-2', [[0, 'basis', 3], [1, 'pittig'], [2, 'pittig', 0], [5, 'pittig', 1], [3, 'pittig']]);
// goede antwoorden verdeeld over A-D: vaste plek per meerkeuzevraag (keuring r2 23-12)
const plek = (q, i) => { const goed = q.opties.find(x => x.goed), rest = q.opties.filter(x => !x.goed); rest.splice(i, 0, goed); q.opties = rest };
plek(rek[5], 0); plek(rek[7], 3); plek(taal[1], 1); plek(taal[5], 0);
plek(rek[12], 2); plek(rek[14], 0); plek(rek[15], 3); plek(rek[18], 1); plek(rek[20], 2); plek(rek[22], 3);
plek(taal[9], 0); plek(taal[11], 2); plek(taal[12], 3); plek(taal[14], 1); plek(taal[15], 0);
// Eigen bewerkingen na de niveaucheck van 16 (28-12, na opmerkingen van Sander): sommige bankvragen waren alleen aflezen.
// We houden de bron (tabel of plaatje) uit de bank en stellen een vraag met een echte denkstap.
const vind = (l, id) => { const q = l.find(x => x.ld === id); if (!q) throw new Error('eigen: ' + id + ' ontbreekt'); return q };
const mcEigen = (q, vraag, opties) => { q.vorm = 'mc'; q.vraag = vraag; q.opties = opties.map(([t, goed, fb]) => ({ t, goed: !!goed, fb: fb || '' })); q.antw = null; q.eenheid = ''; if (q.opties.filter(o => o.goed).length !== 1) throw new Error('eigen mc: niet één goed') };
{ const q = vind(rek, 'X2.webshop'), bron = q.vraag.slice(0, q.vraag.lastIndexOf('</div>') + 6);
  if (!/hoodie<\/td><td>€\s45,-[\s\S]*spijkerbroek<\/td><td>€\s40,-[\s\S]*racket<\/td><td>€\s40,-[\s\S]*€\s4,95[\s\S]*€\s100,-/.test(bron)) throw new Error('webshop: andere prijzen');
  mcEigen(q, bron + 'Je bestelt een hoodie en een spijkerbroek. Neem je er een racket bij, dan betaal je geen verzendkosten. Hoeveel euro betaal je dan méér dan zonder racket?',
    [['€\u00a040,-', 0, 'Zonder racket betaal je ook verzendkosten. Die hoef je met racket niet te betalen.'], ['€\u00a044,95', 0, 'Met racket betaal je juist géén verzendkosten.'], ['€\u00a035,05', 1], ['€\u00a0125,-', 0, 'Dat is wat je in totaal betaalt, niet hoeveel meer.']]); q.punt = 'Rekenen met prijzen en verzendkosten' }
{ const q = vind(rek, 'B1.tabel'); if (!/15<\/td><td>45<\/td><td>75<\/td><td>75<\/td><td>30/.test(q.vraag)) throw new Error('spaartabel: andere bedragen');
  q.vraag = q.vraag.replace('Hoeveel euro spaarde Thijs in deze vijf maanden samen?', 'Hoeveel euro spaarde Thijs gemiddeld per maand?'); q.vorm = 'open'; q.opties = null; q.antw = 48; q.eenheid = '€'; q.punt = 'Het gemiddelde uit een tabel' }
{ const q = vind(rek, 'B2.lijngrafiek'); q.ld = 'eigen.kaars'; q.fig = ''; q.vorm = 'open'; q.antw = 10; q.eenheid = 'uur'; q.opties = null; q.punt = 'Rekenen met een vaste afname';
  q.vraag = 'Een kaars is 24 cm lang. Elk uur brandt er 1,5 cm van op. Na hoeveel uur is de kaars nog 9 cm lang?' }
{ const q = vind(rek, 'B2.dienstregeling'), bron = q.vraag.slice(0, q.vraag.indexOf('</div>') + 6);
  if (!/Rit 1<\/th><td>8:32<\/td><td>8:36<[\s\S]*Rit 2<\/th><td>8:47<\/td><td>8:51<[\s\S]*9:06<\/td><\/tr><tr><th>Rit 3<\/th><td>9:02<\/td><td>9:06<[\s\S]*9:21</.test(bron)) throw new Error('dienstregeling: andere tijden');
  mcEigen(q, bron + 'Je staat om 8:40 bij de halte Centrum. Je moet om 9:10 bij het Zwembad zijn. Welke rit neem je?',
    [['Rit 1', 0, 'Rit 1 is om 8:36 al bij Centrum vertrokken.'], ['Rit 2', 1], ['Rit 3', 0, 'Rit 3 komt pas om 9:21 bij het Zwembad. Dan ben je te laat.']]); q.punt = 'Een reis plannen met een dienstregeling' }
{ const q = vind(rek, 'G3.negatief'), o = q.opties.find(x => /^140\s°C$/.test(x.t)); if (!o || o.goed) throw new Error('G3.negatief: keuze 140 °C ontbreekt');
  o.t = '8\u00a0°C'; o.fb = 'Je trok 3 van 11 af. Van −11 naar 0 is al 11 graden.' }
{ const q = vind(taal, 'S5.ww-vt'); if (!/Ik ___ \(reizen\) door Spanje/.test(q.vraag)) throw new Error('reizen: andere zin');
  q.vraag = q.vraag.replace('Ik ___ (reizen) door Spanje.', 'Vorige zomer ___ (reizen) ik door Spanje.') }
{ const q = vind(taal, 'Z7.hunhen');
  mcEigen(q, 'Welk woord past? <i>Ik heb ___ een cadeau gegeven.</i>', [['hun', 1], ['hen', 0, 'Hier krijgen ze iets: dan is het hun. Hen gebruik je na een voorzetsel (aan hen) of als ze zelf iets ondergaan (ik zie hen).'], ['zij', 0, 'Zij doen hier niets zelf. Ze krijgen iets: dan is het hun.']]); q.antw = 'hun'; q.punt = 'Hun of hen: na een voorzetsel hen, anders hun' }
// Keuring 16 na vergelijking met de echte toetsen (28-12, keuring-60/RAPPORT-16.md)
{ const q = vind(taal, 'S5.ww-jij'); if (!/Soms ___ \(rijden\) jij/.test(q.vraag)) throw new Error('rijden: andere zin'); q.vraag = q.vraag.replace('Soms ___ (rijden) jij', 'Elke zaterdag ___ (rijden) jij') }
{ const q = vind(taal, 'Z6.formuleren'); if (!/Meestal gaan we altijd met de auto\./.test(q.vraag)) throw new Error('formuleren: andere zin');
  q.vraag = q.vraag.replace('Meestal gaan we altijd met de auto.', 'Mijn moeder word die dag extra vroeg wakker.'); q.punt = 'Werkwoordspelling: hij of zij wordt';
  q.opties.forEach(o => { if (!o.goed) o.fb = 'Deze zin is goed. Kijk nog eens naar zin 3: bij hij of zij komt er een t achter de stam: zij wordt.' }) }
{ const q = vind(taal, 'S7.bijvnw'); mcEigen(q, '<b class="ot-opdr">Welk woord is goed?</b><br><i>De ___ jongen helpt zijn opa. (lief)</i>',
    [['lief', 0, 'Voor een woord met de of voor meer dingen komt er een e achter: de lieve jongen.'], ['liefe', 0, 'Met een e erachter wordt de f een v: lieve.'], ['lieve', 1]]) }
{ const q = vind(taal, 'Z7.hunhen'); q.vraag = q.vraag.replace('<b class="ot-opdr">Welk woord past?</b>', '<b class="ot-opdr">Welk woord is goed in een nette zin?</b>') }
// "Zo doe je het" bij elke taalvraag (Sander 28-12: na een fout zie je wat je had moeten doen). Kort en precies voor deze zin.
const TAALUITLEG = {
  'S6.ww-bn': 'Het woord staat vóór een zelfstandig naamwoord: het ontdekte geheim. Dan neem je het voltooid deelwoord (ontdekt) en zet je er een e achter: ontdekte.',
  'S5.leestekens': 'Het uitroepteken hoort bij wat de buurman roept. Dus staat het binnen de aanhalingstekens. Daarna komt geen komma meer. Wat iemand zegt, begint met een hoofdletter.',
  'S6.ww-mix': 'Het onderwerp is u. Bij u schrijf je de stam + t: beantwoord + t = beantwoordt.',
  'S6.tussen-n': 'Slang heeft alleen het meervoud slangen. Dan schrijf je -en- in het midden: slangenbeet.',
  'S7.saboteur': 'In zin 4 is het onderwerp de leerlingenraad. Dat is één raad. Dan hoort er een enkelvoud bij: de leerlingenraad verzamelde.',
  'S6.getallen': 'Getallen tot duizend schrijf je aan elkaar. In twee-en komen twee e\'s tegen elkaar. Dan krijgt de tweede e een trema: tweeëntwintig.',
  'S6.apostrof': 'Baby eindigt op een y. Dan krijgt het meervoud een apostrof + s, zodat je de klank goed blijft lezen: baby\'s.',
  'Z6.formuleren': 'In zin 3 is het onderwerp mijn moeder (zij). Bij zij schrijf je de stam + t: word + t = wordt.',
  'S7.engels': 'Een Engels werkwoord vervoeg je als een Nederlands werkwoord. De stam is like. Je hoort aan het eind een k. De k zit in \'t kofschip, dus: ge + like + t = geliket.',
  'S5.ww-vt': 'Vorige zomer is voorbij, dus verleden tijd. De stam is reis (van reizen: je hoort een z). De z zit niet in \'t kofschip, dus stam + de: reisde.',
  'S5.ww-vd': 'De stam is pak. De k zit in \'t kofschip, dus het voltooid deelwoord eindigt op een t: ge + pak + t = gepakt.',
  'S5.meervoud': 'Pyjama eindigt op een a. Met alleen een s lees je de a kort. Daarom schrijf je apostrof + s: pyjama\'s.',
  'S5.ww-jij': 'Jij staat hier achter het werkwoord. Dan schrijf je alleen de stam, zonder t: rijd jij. (Wel: jij rijdt.)',
  'S7.hoofdletters': 'De Tweede Wereldoorlog is de naam van een gebeurtenis. Elk deel van zo\'n naam krijgt een hoofdletter.',
  'S7.homofonen': 'Het onderwerp is ik. Bij ik schrijf je alleen de stam: ik vind.',
  'S7.bijvnw': 'Jongen is een de-woord. Dan krijgt lief een e erachter. De f wordt dan een v: de lieve jongen.',
  'Z7.hunhen': 'Ze krijgen iets, en er staat geen voorzetsel voor. Dan gebruik je hun: ik heb hun een cadeau gegeven.',
  'S6.saboteur': 'In zin 3 is besteld een voltooid deelwoord (hij had ... besteld). De stam is bestel. De l zit niet in \'t kofschip, dus eindigt het op een d: besteld.'
};
for (const q of taal) { if (!TAALUITLEG[q.ld]) throw new Error('taaluitleg ontbreekt: ' + q.ld); q.stappen = [TAALUITLEG[q.ld]] }
{ const q = vind(taal, 'S7.homofonen'); if (!/^Ik ___ het niet erg\.$/.test(q.vraag)) throw new Error('homofonen: andere zin'); q.vraag = 'Welke vorm is goed?<br><i>Ik ___ het niet erg. (vinden)</i>' }
const EIGENSTAP = {
  'X2.webshop': ['Zonder racket: 45 + 40 = € 85. Dat is minder dan € 100, dus komt er € 4,95 verzendkosten bij: € 89,95.', 'Met racket: 45 + 40 + 40 = € 125. Dat is meer dan € 100, dus geen verzendkosten.', 'Het verschil: 125 − 89,95 = € 35,05.'],
  'B05.gemiddelde': ['Nodig in totaal: 5 × 8 = 40.', 'Nu heeft Finn: 9 + 8,5 + 7 + 8,5 = 33.', 'Finn moet minstens halen: 40 − 33 = 7.'],
  'B1.tabel': ['Tel alle bedragen op: 15 + 45 + 75 + 75 + 30 = 240.', 'Deel door het aantal maanden: 240 : 5 = € 48.'],
  'eigen.kaars': ['Er moet 24 − 9 = 15 cm opbranden.', 'Elk uur brandt er 1,5 cm op: 15 : 1,5 = 10 uur.'],
  'B2.dienstregeling': ['Je bent om 8:40 bij Centrum. Rit 1 is daar om 8:36 al weg.', 'Rit 2 is om 8:51 bij Centrum en om 9:06 bij het Zwembad. Dat is op tijd.', 'Rit 3 is pas om 9:21 bij het Zwembad. Dan ben je te laat.']
};
// uitleg bij foute keuzes die nog ontbrak (keuring 16)
const zetFb = (l, id, t, fb) => { const o = vind(l, id).opties.find(o => o.t === t); if (!o || o.goed) throw new Error('keuze ' + t + ' bij ' + id); o.fb = fb };
zetFb(rek, 'X5.tegels', '16 tegels', 'Je rekende de omtrek uit (5 + 3 + 5 + 3). Het hele terras moet vol.');
zetFb(rek, 'M06.hoeken', '2310 graden', 'Je schreef een 0 te veel.');
zetFb(rek, 'M06.hoeken', '241 graden', 'Reken 360 − 129 nog eens: 300 − 100 = 200 en 60 − 29 = 31.');
zetFb(taal, 'S6.apostrof', "baby'en", "-en past niet na een klinker als y. Het is baby's.");
for (const q of rek) { if (EIGENSTAP[q.ld]) q.stappen = EIGENSTAP[q.ld]; if (!q.stappen || !q.stappen.length) throw new Error('rekenstappen ontbreken: ' + q.ld) }
for (const q of rek) { if (q.vorm !== 'open' || typeof q.antw !== 'number') continue;
  const g = (q.stappen.join(' ').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/g) || []).pop(); const w = g == null ? NaN : parseFloat(g.replace(/\./g, '').replace(',', '.'));
  if (Math.abs(w - q.antw) > 1e-9) throw new Error('uitleg en antwoord verschillen bij ' + q.ld + ': ' + g + ' / ' + q.antw) }
// De opdracht staat los en vet boven de zin (Sander 28-12: de opdracht moet je niet kunnen missen).
for (const q of taal) { q.vraag = q.vraag.replace(/^([^<]+?[.?:])\s*(<br>|<i>)/, (m, o, na) => '<b class="ot-opdr">' + o.trim() + '</b>' + (na === '<i>' ? '<br><i>' : '<br>')) }
const lezen = { teksten: [tekst2, tekst3, { id: t.id, titel: t.titel, al, vragen: lees }] };
{ // keuring 16 (28-12): teksten kloppen met zichzelf, foute keuzes lijken op de tekst, één goed antwoord
  const tk = id => { const x = lezen.teksten.find(t => t.id === id); if (!x) throw new Error('tekst ' + id + ' ontbreekt'); return x };
  const vr = (t, re) => { const q = t.vragen.find(q => re.test(q.v)); if (!q) throw new Error('leesvraag ' + re + ' ontbreekt'); return q };
  const zet = (t, a, z, oud, nieuw) => { if (t.al[a][z].indexOf(oud) < 0) throw new Error('zin ' + t.id + ' ' + a + '.' + z + ' anders'); t.al[a][z] = t.al[a][z].replace(oud, nieuw) };
  const mcL = (q, opties) => { q.o = opties.map(([t, ok]) => ({ t, ok: !!ok })); if (q.o.filter(o => o.ok).length !== 1) throw new Error('leesvraag niet één goed') };
  const z = tk('n6-vk-3');
  zet(z, 1, 0, 'had Daan op de eerste dag gezegd', 'had Daan gezegd toen Mees het hesje liet zien'); zet(z, 3, 4, 'kijkt Daan naar zijn zwarte jas', 'kijkt Daan naar zijn eigen zwarte jas');
  { const q = vr(z, /boete/); q.v = 'De moeder van Mees heeft het hesje gekocht in een winkel vlak bij school.'; q.ok = 'staat'; q.uitleg = 'De tekst zegt alleen dat Mees het hesje van zijn moeder kreeg. Waar ze het kocht, staat er niet.' }
  mcL(vr(z, /mompelt/), [['Zegt luid en duidelijk'], ['Zegt zacht en onduidelijk', 1], ['Vraagt het aan zijn vader'], ['Zegt het lachend tegen de anderen']]);
  mcL(vr(z, /boodschap/), [['Vrachtwagenchauffeurs moeten beter opletten bij een oversteekplaats.'], ['Met vrienden fietsen is gezelliger dan alleen.'], ['Veiligheid is belangrijker dan wat anderen cool vinden.', 1], ['Een school die ver weg ligt, is niet handig.']]);
  const e = tk('n6-dw-2'); e.titel = 'Waarom eenden geen last hebben van koude voeten'; zet(e, 2, 4, 'waar de eend haar het hardst nodig heeft', 'waar de eend die warmte het hardst nodig heeft');
  { const q = vr(e, /tegenstroomprincipe werkt/); q.ok = [[1, 1], [1, 2]] }
  mcL(vr(e, /ventilatiesystemen in huizen/), [['Om uit te leggen hoe je een ventilatiesysteem in je huis bouwt'], ['Om te laten zien dat eenden het idee van mensen hebben afgekeken'], ['Om te zeggen dat ventilatiesystemen slecht zijn voor eenden'], ['Om te laten zien dat mensen het idee uit de natuur gebruiken', 1]]);
  const b = tk('n6-bij-1');
  zet(b, 3, 0, 'beter zorgen voor meer bloemen', 'beter zorgen voor meer bloemen en nestplekken');
  { const q = vr(b, /Waar verwijst "Daar"/); q.o.forEach(o => { if (o.ok) o.t = 'meer bloemen en nestplekken' }); q.uitleg = '"Daar" gaat terug naar de zin ervoor: de onderzoekers raden meer bloemen en nestplekken aan. Daar hebben alle bijen iets aan.' }
  const bij = (t, re, a, zz) => { const q = vr(t, re); if (!t.al[a] || !t.al[a][zz]) throw new Error('bewijszin ontbreekt'); q.bij = [a, zz] };
  bij(z, /hesje eerst niet/, 1, 3); bij(z, /mompelt/, 3, 5); bij(e, /centraal/, 0, 2); bij(e, /zin daarna/, 2, 3); bij(e, /ventilatiesystemen in huizen/, 4, 2); bij(e, /voeten van een eend warm/, 2, 3);
  bij(b, /hoofdgedachte/, 3, 0); bij(b, /daarentegen/, 1, 3); bij(b, /argument/, 2, 2); bij(b, /Waar verwijst "Daar"/, 3, 0); bij(b, /helft van alle bijensoorten/, 1, 1);
  { const q = vr(b, /zelf een mening/); q.v = 'Klik op een zin waarin de schrijver zelf een mening geeft. Het gaat niet om wat anderen vinden.' }
}
// volgorde taalverzorging: nooit meer dan twee meerkeuzevragen achter elkaar (vaste regel)
const TAALVOLG = ['S6.ww-bn', 'S5.leestekens', 'S6.tussen-n', 'S6.ww-mix', 'S7.saboteur', 'S6.apostrof', 'S6.getallen', 'Z6.formuleren', 'S5.meervoud',
  'S7.engels', 'S5.ww-vd', 'S7.hoofdletters', 'S5.ww-vt', 'S7.homofonen', 'S7.bijvnw', 'S5.ww-jij', 'Z7.hunhen', 'S6.saboteur'];
const taalUit = TAALVOLG.map(id => taal.find(q => q.ld === id)); if (taalUit.some(q => !q) || taalUit.length !== taal.length) throw new Error('TAALVOLG klopt niet');
const mcRij = l => { let n = 0, m = 0; for (const q of l) { n = q.vorm === 'mc' ? n + 1 : 0; m = Math.max(m, n) } return m };
for (const [naam, l] of [['rekenen', rek], ['taal', taalUit], ['lezen', lezen.teksten.flatMap(tk => tk.vragen)]]) if (mcRij(l) > 2) throw new Error(naam + ': meer dan twee meerkeuzevragen achter elkaar');
const letters = {}; const telPlek = (i, n) => { const k = 'ABCDE'[i]; letters[k] = (letters[k] || 0) + 1 };
[...rek, ...taal].filter(q => q.opties && !q.opties.every(o => /^Zin \d$/.test(o.t))).forEach(q => telPlek(q.opties.findIndex(x => x.goed)));
lezen.teksten.forEach(tk => tk.vragen.filter(q => q.vorm === 'mc').forEach(q => telPlek(q.o.findIndex(x => x.ok))));
console.log('goed op A-D:', JSON.stringify(letters)); if (Object.values(letters).some(n => n > 9)) throw new Error('goede antwoorden te vaak op dezelfde plek');
// aantallen per deel en soort (advies 16: rekenen 24, lezen 18, taalverzorging 18, steeds half basis, half pittig)
const soorten = l => l.reduce((m, q) => (m[q.soort] = (m[q.soort] || 0) + 1, m), {});
const lv = lezen.teksten.flatMap(tk => tk.vragen);
console.log('rekenen', JSON.stringify(soorten(rek)), 'taal', JSON.stringify(soorten(taal)), 'lezen', JSON.stringify(soorten(lv)));
if (rek.length !== 24 || taal.length !== 18 || lv.length !== 18) throw new Error('aantallen kloppen niet');
// ongeveer de helft basis (keuring 16 28-12 verschoof een paar labels in taal)
for (const l of [rek, taal, lv]) { const n = soorten(l); if (Math.abs(n.basis - n.pittig) > 2) throw new Error('basis en pittig te ongelijk') }
const data = { gemaakt: '2026-12-28', bron: 'Rekenen op Niveau, Taal op Niveau en Begrijpend Lezen (groep 7-8), vaste selectie', rekenen: rek, taal: taalUit, lezen };
// Webshop: alleen de kolommen die je nodig hebt (artikel, prijs), anders past de tabel niet op een telefoon.
{ const q = vind(rek, 'X2.webshop'); q.vraag = q.vraag.replace(/<table class="brontab">[\s\S]*?<\/table>/, t => t.replace(/<tr>((?:<t[hd]>[\s\S]*?<\/t[hd]>){2})(?:<t[hd]>[\s\S]*?<\/t[hd]>)*<\/tr>/g, '<tr>$1</tr>').replace('Prijs met btw', 'Prijs')); if (/Levering|★/.test(q.vraag)) throw new Error('webshop-tabel niet ingekort') }
// Woordenlijst: minikoekjes (keuring 16, 28-12)
{ const i = rek.findIndex(q => q.ld === 'X5.traktatie'); if (i >= 0) rek[i] = JSON.parse(JSON.stringify(rek[i]).replace(/mini-koekjes/g, 'minikoekjes')) }
// Brede tabellen (meer dan 4 kolommen) draaien we een kwart slag: op een telefoon rechtop past dan alles (melding Sander 28-12).
const draai = h => h.replace(/<table class="vtab"><tbody>([\s\S]*?)<\/tbody><\/table>/g, (m, body) => {
  const rijen = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<(th|td)>([\s\S]*?)<\/\1>/g)].map(c => c[2]));
  if (!rijen.length || rijen[0].length <= 4 || rijen.some(r => r.length !== rijen[0].length)) return m;
  const uit = rijen[0].map((_, k) => '<tr>' + rijen.map((r, i) => k === 0 ? '<th>' + r[k] + '</th>' : (i === 0 ? '<th>' + r[k] + '</th>' : '<td>' + r[k] + '</td>')).join('') + '</tr>');
  return '<table class="vtab"><tbody>' + uit.join('') + '</tbody></table>' });
for (const q of rek) { q.vraag = draai(q.vraag); if (q.fig) q.fig = draai(q.fig) }
for (const q of rek) for (const m of (q.vraag + (q.fig || '')).matchAll(/<table[^>]*>[\s\S]*?<tr>([\s\S]*?)<\/tr>/g)) if ((m[1].match(/<t[hd]>/g) || []).length > 4) throw new Error('tabel te breed voor een telefoon: ' + q.ld)
fs.writeFileSync(OUT, '/* Oefentoets groep 8: vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen.\n   Gemaakt met tools/oefentoets/gen.cjs. Niet met de hand wijzigen. */\nconst OT_VRAGEN = ' + JSON.stringify(data, null, 1) + ';\n');
for (const x of [...rek, ...taalUit]) console.log(x.ld, x.soort, x.vorm, '|', kaal(x.vraag).slice(-110), '|', x.opties ? x.opties.map(o => (o.goed ? '*' : '') + o.t).join(' / ') : x.antw + ' ' + x.eenheid);
for (const tk of lezen.teksten) for (const q of tk.vragen) console.log(tk.id, q.soort, q.vorm, '|', q.v, '|', q.o ? q.o.map(o => (o.ok ? '*' : '') + o.t).join(' / ') : JSON.stringify(q.ok));
