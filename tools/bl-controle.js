// Controle van de inhoud van Begrijpend lezen (begrijpend-lezen/bl-teksten.js).
// node tools/bl-controle.js   -> rood (exit 1) bij fouten, waarschuwingen alleen ter info
const path = require('path');
const { BL_THEMAS, BL_TEKSTEN, BL_MICRO, BL_VOORKENNIS = {}, BL_VOORDOEN = [], BL_BEGRIPPEN = [], BL_EXAMEN = [], BL_SAMENVAT = [], BL_EXAMEN_OPEN = {} } = require(path.join(__dirname, '..', 'begrijpend-lezen', 'bl-teksten.js'));
const { NORM, maat } = require(path.join(__dirname, 'bl-leesbaar.js'));
const LANCERING = process.argv.includes('--lancering');   // strengere eisen: alles wat nodig is om live te gaan
const KRITISCH_VANAF = 5, PER_NIVEAU = 24, TOETS_MIN = 15;
const VH = ['woord', 'verwijzen', 'signaal', 'structuur', 'infereren', 'bewaken', 'kritisch'];
const FOUT = ['eigen', 'deel', 'letterlijk', 'verwijs', 'signaal', 'omgekeerd', 'structuur', 'verkeerdeplek', 'kritisch', 'tegen', 'verteller', 'begrip', 'rijm'];   // tegen/verteller/begrip: literaire reeks (keuring 16, 22-12)
const normWoord = s => String(s || '').toLowerCase().replace(/[’']/g, '’').replace(/[^a-zà-ÿ’0-9-]/g, '');
const isKeuze = v => v === 'mc' || v === 'wn' || v === 'gat';
let fouten = 0, waarsch = 0;
const fout = m => { fouten++; console.log('FOUT  ' + m) };
const let_op = m => { waarsch++; console.log('let op ' + m) };
const ids = new Set();
function plek(t, p, wie){ if (!Array.isArray(p) || !t.al[p[0]] || t.al[p[0]][p[1]] == null) { fout(`${wie}: plek ${JSON.stringify(p)} bestaat niet`); return false } return true }
// Een hint die naar "de eerste/laatste/... zin van alinea N" wijst, moet naar een sleutel- of bewijszin wijzen
// (checkronde 17-12: hints wezen naar "de laatste zin" terwijl er een zin achter was gezet).
const RANG = ['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde', 'zevende', 'achtste', 'negende', 'tiende'];
function hintPlek(t, q, wie){
  const r = `(?:${RANG.join('|')}|laatste)`, m = new RegExp(`de (${r}(?: en (?:de )?${r})?) zin(?:nen)? van alinea (\\d+)`).exec(q.hint || '');
  if (!m) return;
  const a = Number(m[2]) - 1, al = t.al[a];
  if (!al) { fout(`${wie}: hint noemt alinea ${a + 1}, die bestaat niet`); return }
  const zinnen = m[1].split(/ en (?:de )?/).map(w => w === 'laatste' ? al.length - 1 : RANG.indexOf(w));
  if (zinnen.some(z => z < 0 || z >= al.length)) { fout(`${wie}: hint noemt een zin die niet bestaat in alinea ${a + 1}`); return }
  const doel = [];
  if (Array.isArray(q.bw)) doel.push(q.bw);
  if (Array.isArray(q.ok)) q.ok.forEach(o => Array.isArray(o) && doel.push(o));
  if (Array.isArray(q.plek)) doel.push(q.plek);
  const hier = doel.filter(d => d[0] === a).map(d => d[1]);
  if (hier.length && !zinnen.some(z => hier.includes(z))) fout(`${wie}: hint wijst naar zin ${zinnen.map(z => z + 1).join(' en ')} van alinea ${a + 1}, maar het antwoord staat in zin ${hier.map(z => z + 1).join(' of ')}`);
}
function vraag(t, q, wie, niv, toets){
  const vh = q.vh || t.vh;
  if (!VH.includes(vh)) fout(`${wie}: onbekende deelvaardigheid ${vh}`);
  if (vh === 'kritisch' && niv < KRITISCH_VANAF && !(t.thema === 'bronnen' && niv >= 3)) fout(`${wie}: feit/mening hoort pas vanaf groep 7`);
  if (!q.v || (!toets && !q.hint) || !q.uitleg) fout(`${wie}: vraag, hint of uitleg ontbreekt`);
  if (q.vorm === 'gat') {
    if (plek(t, q.plek, wie)) { const z = t.al[q.plek[0]][q.plek[1]]; if (!q.woord || z.indexOf(q.woord) < 0) fout(`${wie}: gat-woord "${q.woord}" staat niet in die zin`); else if (z.indexOf(q.woord) !== z.lastIndexOf(q.woord)) fout(`${wie}: gat-woord "${q.woord}" staat meer dan eens in die zin`) }
    const goed = (q.o || []).filter(o => o.ok);
    if (goed.length !== 1 || goed[0].t !== q.woord) fout(`${wie}: precies één goed antwoord nodig, gelijk aan het gat-woord`);
    (q.o || []).filter(o => !o.ok).forEach(o => { if (!FOUT.includes(o.f)) fout(`${wie}: foute optie "${o.t}" zonder denkfout`) });
  } else if (q.vorm === 'schema') {
    if (!Array.isArray(q.vakken) || !Array.isArray(q.items) || q.vakken.length !== q.items.length) fout(`${wie}: schema heeft evenveel vakken als kopjes nodig`);
    else if (q.items.length < 3 || q.items.length > 5) fout(`${wie}: schema met 3 tot 5 vakken`);
    if (new Set(q.items || []).size !== (q.items || []).length) fout(`${wie}: dubbele kopjes in het schema`);
    if (t.al.length < 2 && /alinea/i.test((q.vakken || []).join(' '))) fout(`${wie}: schema per alinea bij een tekst van één alinea`);
  } else if (q.vorm === 'orden') {
    if (t.al.length !== 1) fout(`${wie}: ordenen kan alleen met een tekst van één alinea`);
    else if (t.al[0].length < 3 || t.al[0].length > 6) fout(`${wie}: ordenen met 3 tot 6 zinnen`);
  } else if (q.vorm === 'mc') {
    if (niv <= 2 && q.o.length > 3) let_op(`${wie}: groep 3-4 liever 3 opties`);
    if (q.o.filter(o => o.ok).length !== 1) fout(`${wie}: precies één goed antwoord nodig`);
    q.o.filter(o => !o.ok).forEach(o => { if (!FOUT.includes(o.f)) fout(`${wie}: foute optie "${o.t}" zonder denkfout`) });
    if (new Set(q.o.map(o => o.t)).size !== q.o.length) fout(`${wie}: dubbele opties`);
    if (q.bw) plek(t, q.bw, wie);
  } else if (q.vorm === 'wn') {
    if (!['waar', 'niet', 'staat'].includes(q.ok)) fout(`${wie}: wn-antwoord onbekend`);
    if (q.ok !== 'staat' && !q.bw) fout(`${wie}: bewijszin ontbreekt`);
    if (q.ok === 'staat' && niv <= 1) fout(`${wie}: groep 3 krijgt alleen waar of niet waar`);
    if (q.bw) plek(t, q.bw, wie);
  } else if (q.vorm === 'klik') {
    if (!['zin', 'woord'].includes(q.doel)) fout(`${wie}: doel moet zin of woord zijn`);
    (q.ok || []).forEach(o => {
      if (!plek(t, o, wie)) return;
      if (q.doel === 'woord') { const ws = t.al[o[0]][o[1]].split(/\s+/).map(normWoord); if (!ws.includes(normWoord(o[2]))) fout(`${wie}: woord "${o[2]}" staat niet in die zin`) }
    });
    if (q.al != null && !t.al[q.al]) fout(`${wie}: alinea ${q.al} bestaat niet`);
  } else fout(`${wie}: onbekende vorm ${q.vorm}`);
  hintPlek(t, q, wie);
  // leesniveau van de vraag (KWALITEIT.md punt 3): zinnen in de vraag niet te lang
  const max = (NORM[niv] || NORM[6]).vraagzin;
  String(q.v).replace(/"[^"]*"/g, 'X').split(/[.?!:]\s/).forEach(z => { const n = z.trim().split(/\s+/).filter(Boolean).length; if (n > max) let_op(`${wie}: vraagzin van ${n} woorden (richtlijn ${max}): ${z.trim()}`) });
}
// elke titel maar één keer (ronde 5): anders denkt een kind dat het een tekst al gelezen heeft
{ const gezien = {}; for (const t of BL_TEKSTEN) if (t.titel) { if (gezien[t.titel]) fout(`${t.id}: titel "${t.titel}" bestaat al bij ${gezien[t.titel]}`); else gezien[t.titel] = t.id } }
// Houdbaarheid (norm A2): nieuws heeft een einddatum (tot) en een leesband; regels die kunnen veranderen een nakijkdatum.
{ const vandaag = new Date().toISOString().slice(0, 10), datum = d => /^\d{4}-\d{2}-\d{2}$/.test(d || '');
  for (const t of BL_TEKSTEN.concat(BL_EXAMEN)) {
    if (t.nieuws && !datum(t.tot)) fout(`${t.id}: nieuwstekst zonder houdbaarheidsdatum (tot: 'JJJJ-MM-DD')`);
    if (t.nieuws && !(Array.isArray(t.band) && t.band.includes(t.niv))) fout(`${t.id}: nieuwstekst zonder leesband (band: [niveaus], met het eigen niveau erin)`);
    if (t.tot && !datum(t.tot)) fout(`${t.id}: tot moet JJJJ-MM-DD zijn`);
    if (t.tot && t.tot < vandaag) let_op(`${t.id}: houdbaarheidsdatum ${t.tot} is verstreken; de tekst staat niet meer in de app, vervang hem`);
    if (t.nakijken && !datum(t.nakijken)) fout(`${t.id}: nakijken moet JJJJ-MM-DD zijn`);
    if (t.nakijken && t.nakijken <= vandaag) let_op(`${t.id}: nakijkdatum ${t.nakijken}: kloppen de regels en jaartallen nog?`);
  }
  for (const b of [[3, 4], [5, 6]]) if (!BL_TEKSTEN.some(t => t.nieuws && t.tot >= vandaag && t.band.some(n => b.includes(n)))) let_op(`nieuws van de maand: geen geldige tekst voor niveau ${b.join('-')}`);
}
for (const t of BL_TEKSTEN) {
  if (ids.has(t.id)) fout(`dubbel id ${t.id}`); ids.add(t.id);
  if (!BL_THEMAS.some(x => x.id === t.thema) && !(t.toets && t.thema === 'toets') && !(t.instap && t.thema === 'instap')) fout(`${t.id}: onbekend thema`);
  if (!NORM[t.niv]) fout(`${t.id}: niv moet 1 tot en met ${Math.max(...Object.keys(NORM).map(Number))} zijn`);
  const SOORTEN = ['betoog', 'column', 'nieuws', 'instructie', 'brief', 'mail', 'gedicht', 'interview', 'tabel', 'verhaal', 'twee', 'beschouwing'];   // zelfde als BL_SOORT in bl.js
  if (t.soort && !SOORTEN.includes(t.soort)) fout(`${t.id}: onbekende soort ${t.soort} (${SOORTEN.join(', ')})`);
  const STRUCT = ['opsomming', 'tijd', 'oorzaak', 'probleem', 'vergelijking', 'betoog'];   // zelfde als BL_STRUCT in bl.js
  if (t.niv >= 3 && !t.toets && !t.instap && !t.begin) {
    if (!STRUCT.includes(t.struct)) fout(`${t.id}: struct ontbreekt of onbekend (${STRUCT.join(', ')})`);
    if (!t.sam) fout(`${t.id}: sam (voorbeeldsamenvatting in één zin) ontbreekt`);
    else { const n = t.sam.split(/\s+/).length; if (n > 32) let_op(`${t.id}: voorbeeldsamenvatting van ${n} woorden (richtlijn max 32)`); if ((t.sam.match(/[.?!](\s|$)/g) || []).length > 1) fout(`${t.id}: voorbeeldsamenvatting is meer dan één zin`) }
  }
  if (t.lang && t.niv < 5) fout(`${t.id}: lange teksten (lang: true) alleen op niveau 5 en 6`);
  if (t.delen) {
    if (!t.delen.length || t.delen[0].van !== 0) fout(`${t.id}: delen moet beginnen bij alinea 0`);
    t.delen.forEach((d, i) => { if (!d.naam || !d.titel) fout(`${t.id}: deel ${i + 1} mist naam of titel`); if (d.van >= t.al.length || (i && d.van <= t.delen[i - 1].van)) fout(`${t.id}: deel ${i + 1} begint op een verkeerde alinea`) });
  }
  if (t.tabel) { const tb = t.tabel; if (!tb.kop || !tb.rijen || tb.rijen.some(r => r.length !== tb.kop.length)) fout(`${t.id}: tabel heeft rijen die niet passen bij de kop`) }
  if (t.toets && t.niv !== t.toets + 1) fout(`${t.id}: een toets om niveau ${t.toets} te verlaten, hoort op niveau ${t.toets + 1} geschreven te zijn`);
  if (NORM[t.niv]) {
    // Gedicht (keuring 16, ronde 3): maat() telt echte zinnen. Een gedichtzin mag 1,5x zo lang zijn als de norm (zie bl-leesnorm), dus ook de
    // gemiddelde zinslengte en de LIX-bovengrens schuiven mee. Geen LIX-ondergrens, en een gedicht mag korter zijn (60% van de woordnorm).
    // Verhalen in de literaire reeks (thema verhalen/literatuur): dialoog, korte zinnen en gewone woorden horen bij het genre; de moeilijkheid zit
    // in het interpreteren. Daarom is de LIX-ondergrens 75% van de gewone, en moet zo'n tekst vanaf niveau 3 minstens 2 interpretatievragen hebben.
    const lit = (t.thema === 'verhalen' || t.thema === 'literatuur') && t.soort === 'verhaal' && NORM[t.niv] ? Object.assign({}, NORM[t.niv], { lix: [Math.round(NORM[t.niv].lix[0] * 0.75), NORM[t.niv].lix[1]] }) : null;
    const gd = t.soort === 'gedicht' ? Object.assign({}, NORM[t.niv], { w: [Math.round(NORM[t.niv].w[0] * 0.6), NORM[t.niv].w[1]], zl: NORM[t.niv].zl * 1.5, lix: [0, Math.round(NORM[t.niv].lix[1] + NORM[t.niv].zl * 0.5)] }) : null;
    if ((t.thema === 'verhalen' || t.thema === 'literatuur') && t.niv >= 3 && t.vragen.filter(q => q.vh === 'infereren' || q.vh === 'structuur').length < 2) fout(`${t.id}: minstens 2 interpretatievragen (infereren of structuur) in de literaire reeks`);
    const m = maat(t), N = t.begin ? { w: [10, 40], zl: 6, lix: [0, 15], vraagzin: 8 } : t.lang ? Object.assign({}, NORM[t.niv], { w: [330, 520] }) : gd || lit || NORM[t.niv], wie = `${t.id} (niveau ${t.niv})`;
    const ernstig = m.zl > N.zl * 1.15 || m.lix > N.lix[1] * 1.15 || m.n < N.w[0] * 0.75 || m.n > N.w[1] * 1.25;
    const meld = ernstig ? fout : let_op;
    if (m.n < N.w[0] || m.n > N.w[1]) meld(`${wie}: ${m.n} woorden (richtlijn ${N.w[0]}-${N.w[1]})`);
    if (m.zl > N.zl) meld(`${wie}: gemiddelde zinslengte ${m.zl} (max ${N.zl})`);
    if (m.lix > N.lix[1]) meld(`${wie}: LIX ${m.lix} te moeilijk (max ${N.lix[1]})`);
    if (m.lix < N.lix[0]) let_op(`${wie}: LIX ${m.lix} aan de makkelijke kant (min ${N.lix[0]})`);
  }
  t.vragen.forEach((q, i) => vraag(t, q, `${t.id} vraag ${i + 1}`, t.niv, t.toets || t.instap));
  const v = t.vragen.map(q => q.vorm);
  for (let i = 2; i < v.length; i++) if (isKeuze(v[i]) && isKeuze(v[i - 1]) && isKeuze(v[i - 2])) fout(`${t.id}: drie keuzevragen achter elkaar (vraag ${i - 1}-${i + 1})`);
  if (!v.includes('klik')) fout(`${t.id}: geen klikvraag`);
}
// Een niveautoets is één rij vragen over meerdere teksten: ook over de tekstgrens heen nooit drie keuzevragen achter elkaar.
for (const [n, ver] of [...new Set(BL_TEKSTEN.filter(t => t.toets).map(t => t.toets + '|' + (t.versie || 1)))].map(x => x.split('|').map(Number))) {
  const v = BL_TEKSTEN.filter(t => t.toets === n && (t.versie || 1) === ver).flatMap(t => t.vragen.map(q => q.vorm));
  for (let i = 2; i < v.length; i++) if (isKeuze(v[i]) && isKeuze(v[i - 1]) && isKeuze(v[i - 2])) fout(`toets niveau ${n} versie ${ver}: drie keuzevragen achter elkaar over de tekstgrens (vraag ${i - 1}-${i + 1})`);
}
for (const m of BL_MICRO) {
  if (ids.has(m.id)) fout(`dubbel id ${m.id}`); ids.add(m.id);
  if (m.al.length !== 1) let_op(`${m.id}: korte tekst heeft meer dan één alinea`);
  if (!NORM[m.niv]) fout(`${m.id}: niv moet 1 tot en met ${Math.max(...Object.keys(NORM).map(Number))} zijn`);
  vraag(m, m.q, m.id, m.niv);
}
// Per niveau met teksten: genoeg korte oefenteksten (zelfde niveau of één ernaast) voor elke deelvaardigheid.
const niveaus = [...new Set(BL_TEKSTEN.filter(t => !t.toets && !t.instap).map(t => t.niv))].sort();
for (const niv of niveaus) for (const vh of VH) {
  if (vh === 'kritisch' && niv < KRITISCH_VANAF) continue;
  const n = BL_MICRO.filter(m => m.vh === vh && Math.abs(m.niv - niv) <= 1).length;
  if (n < 3) fout(`te weinig korte teksten voor ${vh} rond niveau ${niv}: ${n} (minimaal 3)`);
  const teksten = BL_TEKSTEN.filter(t => t.niv === niv && !t.toets && !t.instap).flatMap(t => t.vragen).filter(q => q.vh === vh).length;
  if (!teksten) let_op(`niveau ${niv}: geen vragen voor ${vh} in de lange teksten`);
}
for (const th of BL_THEMAS.filter(t => t.id !== 'nieuws')) for (const niv of niveaus) { const n = BL_TEKSTEN.filter(t => t.thema === th.id && t.niv === niv).length; if (n && n !== 3 && n < 6) let_op(`thema ${th.id} niveau ${niv}: ${n} teksten (verwacht 3, of een leesreeks van 6 of meer)`) }
// Lanceerklaar? Elk niveau 1-6 genoeg teksten, elke overgang een toets van minstens 15 vragen.
const klaar = [];
// Raadbaarheid (verbeterplan 10-12-2026): het goede antwoord mag niet vaak het langste zijn,
// en bij waar / niet waar / staat niet in de tekst moet elk antwoord geregeld voorkomen.
for (const niv of niveaus) {
  const mc = [...BL_TEKSTEN.filter(t => t.niv === niv).flatMap(t => t.vragen), ...BL_MICRO.filter(m => m.niv === niv).map(m => m.q)].filter(q => q && q.vorm === 'mc');
  const langste = mc.filter(q => { const l = q.o.map(o => o.t.length), g = q.o.findIndex(o => o.ok), mx = Math.max(...l); return l[g] === mx && l.filter(x => x === mx).length === 1 }).length;
  if (mc.length && langste / mc.length > 0.35) fout(`niveau ${niv}: bij ${Math.round(100 * langste / mc.length)}% van de meerkeuzevragen is het goede antwoord het langste (max 35%)`);
  const wn = [...BL_TEKSTEN.filter(t => t.niv === niv).flatMap(t => t.vragen), ...BL_MICRO.filter(m => m.niv === niv).map(m => m.q)].filter(q => q && q.vorm === 'wn');
  const tel = k => wn.filter(q => q.ok === k).length;
  if (wn.length >= 10) {
    if (tel('waar') / wn.length < 0.25 || tel('niet') / wn.length < 0.25) fout(`niveau ${niv}: waar ${tel('waar')} en niet waar ${tel('niet')} uit balans (elk minstens 25%)`);
    if (niv >= 3 && tel('staat') / wn.length < 0.2) fout(`niveau ${niv}: "staat niet in de tekst" maar ${tel('staat')} keer (minstens 20%)`);
  }
}

// Voorkennis per thema (wat weet je al? + themawoorden) en uitgewerkte voorbeelden (voordoen, samen, zelf)
for (const th of new Set(BL_TEKSTEN.filter(t => !t.toets && !t.instap && !t.begin && !t.nieuws).map(t => t.thema))) {
  const vk = BL_VOORKENNIS[th];
  if (!vk) { fout(`thema ${th}: geen voorkennis (BL_VOORKENNIS)`); continue }
  if (!vk.v || vk.v.length < 2) fout(`thema ${th}: minstens 2 voorkennisvragen`);
  if (!vk.w || vk.w.length < 2) fout(`thema ${th}: minstens 2 themawoorden`);
  (vk.w || []).forEach(([w]) => { const n = BL_TEKSTEN.filter(t => t.thema === th && JSON.stringify(t.al).toLowerCase().includes(w.replace(/^(de|het) /, '').toLowerCase().slice(0, 5))).length; if (!n) let_op(`thema ${th}: themawoord "${w}" komt in geen enkele tekst voor`) });
}
BL_VOORDOEN.forEach((v, i) => { if (!v.vh || !v.v || !v.antwoord || !v.al || !v.stappen || v.stappen.length < 3) fout(`voordoen ${i + 1} (${v.vh}): onvolledig`) });
const NIV_LAATST = Math.max(6, ...BL_TEKSTEN.filter(t => !t.toets && !t.instap).map(t => t.niv));   // VO telt mee zodra er teksten zijn
for (let niv = 1; niv <= NIV_LAATST; niv++) {
  const n = BL_TEKSTEN.filter(t => t.niv === niv && !t.toets && !t.instap).length;
  const ni = BL_TEKSTEN.filter(t => t.niv === niv && t.instap).reduce((a, t) => a + t.vragen.length, 0);
  klaar.push([`instaptoets niveau ${niv}: ${ni} van 5 vragen`, ni >= 5]);
  klaar.push([`niveau ${niv} (${niv <= 6 ? 'groep ' + (niv + 2) : niv <= 9 ? 'klas ' + (niv - 6) : ['havo 4 en vwo 4', 'havo 5 en vwo 5', 'vwo 6'][niv - 10]}): ${n} van ${PER_NIVEAU} teksten`, n >= PER_NIVEAU]);
  if (niv < NIV_LAATST) for (const ver of [1, 2]) { const q = BL_TEKSTEN.filter(t => t.toets === niv && (t.versie || 1) === ver).reduce((a, t) => a + t.vragen.length, 0); klaar.push([`toets niveau ${niv} -> ${niv + 1}, versie ${ver}: ${q} van ${TOETS_MIN} vragen`, q >= TOETS_MIN]) }
}
console.log('\nLanceerklaar:'); klaar.forEach(([r, ok]) => console.log(`  ${ok ? 'ok    ' : 'nog niet'} ${r}`));
if (LANCERING) klaar.filter(k => !k[1]).forEach(k => fout(`lancering: ${k[0]}`));
// afspraak alle vakken: nooit drie keuzevragen (meerkeuze, waar/niet waar, gat) achter elkaar, ook niet over teksten van één toets heen
{ const keuze = v => ['mc', 'wn', 'gat'].includes(v);
  const rijen = BL_TEKSTEN.map(t => [t.id, t.vragen.map(q => q.vorm)]);
  const toetsen = {}; BL_TEKSTEN.filter(t => t.toets).forEach(t => { const k = t.toets + '/' + (t.versie || 1); (toetsen[k] = toetsen[k] || []).push(...t.vragen.map(q => q.vorm)) });
  rijen.concat(Object.entries(toetsen).map(([k, v]) => ['toets ' + k, v])).forEach(([wie, v]) => { for (let i = 2; i < v.length; i++) if (keuze(v[i]) && keuze(v[i - 1]) && keuze(v[i - 2])) { fout(`${wie}: drie keuzevragen achter elkaar (${v.join(',')})`); break } }) }
// Examenbegrippen (VO): uitleg, lijst, voorbeeld met denkstappen en een korte oefentekst met hints.
for (const b of BL_BEGRIPPEN) {
  const wie = `begrip ${b.id}`;
  if (!b.naam || !b.ic || !b.kort || !(b.uitleg || []).length || !(b.lijst || []).length) fout(`${wie}: naam, icoon, korte zin, uitleg of lijst ontbreekt`);
  const vd = b.voorbeeld || {};
  if (!vd.v || !vd.antwoord || !(vd.al || []).length || !(vd.stappen || []).length) fout(`${wie}: voorbeeld mist tekst, vraag, antwoord of denkstappen`);
  const t = b.oefen;
  if (!t || !t.id || !t.titel || !t.al || !t.vragen) { fout(`${wie}: oefentekst ontbreekt`); continue }
  if (ids.has(t.id)) fout(`dubbel id ${t.id}`); ids.add(t.id);
  t.vragen.forEach((q, i) => vraag(t, q, `${t.id} vraag ${i + 1}`, t.niv));
  const v = t.vragen.map(q => q.vorm);
  for (let i = 2; i < v.length; i++) if (isKeuze(v[i]) && isKeuze(v[i - 1]) && isKeuze(v[i - 2])) fout(`${t.id}: drie keuzevragen achter elkaar`);
  if (!v.includes('klik')) fout(`${t.id}: geen klikvraag`);
}
// Leer samenvatten: vaste stappen (kern per alinea, bijzaak weglaten, beste samenvatting, wat hoort erin), vanaf groep 7.
for (const t of BL_SAMENVAT) {
  const wie = `samenvatten ${t.id}`;
  if (!t.id || !t.titel || !t.al || !t.vragen || !t.niv) { fout(`${wie}: id, titel, niveau, tekst of vragen ontbreekt`); continue }
  if (t.niv < 5) fout(`${wie}: samenvatten hoort pas vanaf groep 7 (niveau 5)`);
  if (ids.has(t.id)) fout(`dubbel id ${t.id}`); ids.add(t.id);
  t.vragen.forEach((q, i) => vraag(t, q, `${t.id} vraag ${i + 1}`, t.niv));
  const v = t.vragen.map(q => q.vorm);
  if (v.join() !== 'schema,klik,mc,wn') fout(`${wie}: stappen moeten schema, klik, mc, wn zijn (is ${v.join()})`);
  const sch = t.vragen[0];
  if (sch.vakken && sch.vakken.length !== t.al.length) fout(`${wie}: schema heeft ${sch.vakken.length} vakken maar de tekst ${t.al.length} alinea's`);
  if (!Array.isArray(t.kern) || t.kern.length !== t.al.length) fout(`${wie}: kern moet per alinea een kernwoord hebben`);
}
// Oefenexamens: teksten op examenniveau (norm van niveau 9), elke vraag bij een bestaand examenbegrip, één rij per examen.
const BEGRIP_IDS = BL_BEGRIPPEN.map(b => b.id);
for (const t of BL_EXAMEN) {
  if (ids.has(t.id)) fout(`dubbel id ${t.id}`); ids.add(t.id);
  if (!t.examen || !t.nr || !t.titel || !t.label) fout(`${t.id}: examen, nr, titel of label ontbreekt`);
  const N0 = NORM[t.niv], m = maat(t), wie = `${t.id} (examen, niveau ${t.niv})`;
  if (!N0) { fout(`${wie}: onbekend niveau`); continue }
  // Volledig oefenexamen (lang: 1): teksten op examenlengte, 700-1.200 woorden; verder dezelfde norm als het niveau.
  const N = t.lang ? Object.assign({}, N0, { w: [700, 1200] }) : N0;
  const ernstig = m.zl > N.zl * 1.15 || m.lix > N.lix[1] * 1.15 || m.n < N.w[0] * 0.75 || m.n > N.w[1] * 1.25, meld = ernstig ? fout : let_op;
  if (m.n < N.w[0] || m.n > N.w[1]) meld(`${wie}: ${m.n} woorden (richtlijn ${N.w[0]}-${N.w[1]})`);
  if (m.zl > N.zl) meld(`${wie}: gemiddelde zinslengte ${m.zl} (max ${N.zl})`);
  if (m.lix > N.lix[1]) meld(`${wie}: LIX ${m.lix} te moeilijk (max ${N.lix[1]})`);
  if (m.lix < N.lix[0]) let_op(`${wie}: LIX ${m.lix} aan de makkelijke kant (min ${N.lix[0]})`);
  t.vragen.forEach((q, i) => { vraag(t, q, `${t.id} vraag ${i + 1}`, t.niv, true); if (!BEGRIP_IDS.includes(q.begrip)) fout(`${t.id} vraag ${i + 1}: onbekend examenbegrip ${q.begrip}`) });
  if (!t.vragen.some(q => q.vorm === 'klik')) fout(`${t.id}: geen klikvraag`);
}
for (const nr of [...new Set(BL_EXAMEN.map(t => t.examen))]) {
  const qs = BL_EXAMEN.filter(t => t.examen === nr).sort((a, b) => a.nr - b.nr).flatMap(t => t.vragen), v = qs.map(q => q.vorm);
  for (let i = 2; i < v.length; i++) if (isKeuze(v[i]) && isKeuze(v[i - 1]) && isKeuze(v[i - 2])) fout(`oefenexamen ${nr}: drie keuzevragen achter elkaar (vraag ${i - 1}-${i + 1})`);
  const mc = qs.filter(q => q.vorm === 'mc'), lang = mc.filter(q => { const ok = q.o.find(o => o.ok); return ok && q.o.every(o => o.ok || o.t.length < ok.t.length) }).length;
  if (mc.length && lang / mc.length > 0.35) fout(`oefenexamen ${nr}: goede antwoord is te vaak het langste (${lang} van ${mc.length})`);
  const wn = qs.filter(q => q.vorm === 'wn').map(q => q.ok);
  if (wn.length >= 3 && ['waar', 'niet', 'staat'].some(k => !wn.includes(k))) let_op(`oefenexamen ${nr}: gebruik waar, niet waar en staat er niet allemaal`);
  if (qs.length < 15) fout(`oefenexamen ${nr}: ${qs.length} vragen (minstens 15)`);
  const lt = BL_EXAMEN.filter(t => t.examen === nr && t.lang);
  if (lt.length) {
    if (lt.length !== BL_EXAMEN.filter(t => t.examen === nr).length) fout(`oefenexamen ${nr}: lange en korte teksten door elkaar`);
    const cit = qs.filter(q => q.vorm === 'klik' && /^Citeer /.test(q.v)).length;
    if (cit < 3) fout(`volledig oefenexamen ${nr}: ${cit} citeervragen (minstens 3, vraag begint met "Citeer")`);
    if (qs.length < 24) fout(`volledig oefenexamen ${nr}: ${qs.length} vragen (minstens 24)`);
  }
}
// Vaste regel Op Niveau (thread 16, 11-12): bij meerkeuze is het goede antwoord niet vaker opvallend het langst dan 40% per niveau en deelvaardigheid.
// Maat: alleen vragen waarvan alle opties minstens 12 tekens hebben; "opvallend" = als enige het langst en minstens 25% langer dan de rest.
{ const per = {};
  const bron = BL_TEKSTEN.map(t => [t, t.vragen]).concat(BL_MICRO.map(m => [m, [m.q]]), BL_EXAMEN.map(t => [t, t.vragen]), BL_BEGRIPPEN.filter(b => b.oefen).map(b => [b.oefen, b.oefen.vragen]));
  for (const [t, qs] of bron) for (const q of qs) {
    if (!['mc', 'gat'].includes(q.vorm) || !q.o.every(o => o.t.length >= 12)) continue;
    const ok = q.o.find(o => o.ok); if (!ok) continue;
    const max = Math.max(...q.o.filter(o => !o.ok).map(o => o.t.length)), k = `niveau ${t.niv} ${q.vh || t.vh}`;
    per[k] = per[k] || [0, 0]; per[k][0]++; if (ok.t.length > max && ok.t.length >= 1.25 * max) per[k][1]++;
  }
  for (const [k, [n, l]] of Object.entries(per)) if (n >= 5 && l / n > 0.4) fout(`${k}: goede antwoord ${l} van ${n} keer opvallend het langst (max 40%)`);
}
// Open examenvragen (oefenen na de uitslag, telt nooit mee): bij een bestaande examentekst, kernwoorden, lengte, checklist,
// en het voorbeeldantwoord moet zelf door de app-check komen (alle kernwoorden, binnen de lengte).
{ const zc = require(path.join(__dirname, '..', 'begrijpend-lezen', 'zelfcheck.js'));
  for (const [id, lijst] of Object.entries(BL_EXAMEN_OPEN)) {
    if (!BL_EXAMEN.some(t => t.id === id)) fout(`open vraag bij onbekende examentekst ${id}`);
    for (const o of lijst) {
      if (!o.v || !BL_BEGRIPPEN.some(b => b.id === o.begrip)) fout(`${id} open vraag: vraag of examenbegrip ontbreekt`);
      if (!(o.kern || []).length || !(o.min < o.max) || (o.checklist || []).length < 2 || !o.voorbeeld) fout(`${id} open vraag: kern, lengte, checklist of voorbeeld ontbreekt`);
      else { const r = zc.zcBeoordeel(o.voorbeeld, o); if (r.mist.length || r.teKort || r.teLang) fout(`${id} open vraag: voorbeeldantwoord haalt de app-check niet (${r.mist.join(', ')} ${r.woorden} woorden)`) }
    }
  }
}
// Open vraag na elke VO-tekst (kwaliteitsronde 28-12): elke gewone tekst vanaf niveau 7 heeft kernwoorden (samKern) en een
// voorbeeld (sam) dat zelf door de app-check komt, binnen 10-45 woorden.
{ const zc = require(path.join(__dirname, '..', 'begrijpend-lezen', 'zelfcheck.js'));
  for (const t of BL_TEKSTEN.filter(x => x.niv >= 7 && !x.toets && !x.examen && !x.nieuws && !/^instap/.test(x.id))) {
    if (!t.sam || !Array.isArray(t.samKern) || t.samKern.length < 2) { fout(`${t.id}: open vraag VO mist sam of kernwoorden (samKern)`); continue }
    const r = zc.zcBeoordeel(t.sam, { kern: t.samKern, min: 10, max: 45 });
    if (r.mist.length || r.teKort || r.teLang) fout(`${t.id}: voorbeeld (sam) haalt de app-check van de open vraag niet (${r.mist.join(', ')} ${r.woorden} woorden)`);
  }
}
// Vaste regel Op Niveau (Sander 12-12): dezelfde vraag hooguit één keer per oefenronde, toets, instaptoets of oefenexamen,
// ook niet in een andere vorm of met andere keuzes. Nagekeken paren die geen tweeling zijn staan in tools/bl-tweeling-akkoord.json.
{ const { nieuw } = require(path.join(__dirname, 'bl-tweeling.js'));
  for (const u of nieuw) fout(`tweelingvraag in ${u.ronde}: "${u.a}" en "${u.b}" (herstel, of na nakijken: node tools/bl-tweeling.js --akkoord "reden")`);
}
const nv = BL_TEKSTEN.reduce((s, t) => s + t.vragen.length, 0);
const vormen = {}; BL_TEKSTEN.flatMap(t => t.vragen).concat(BL_MICRO.map(m => m.q)).forEach(q => vormen[q.vorm] = (vormen[q.vorm] || 0) + 1);
console.log(`\n${BL_TEKSTEN.length} teksten, ${nv} vragen, ${BL_MICRO.length} korte oefenteksten. Vormen: ${JSON.stringify(vormen)}`);
console.log(`${BL_BEGRIPPEN.length} examenbegrippen, ${new Set(BL_EXAMEN.map(t => t.examen)).size} oefenexamens (${BL_EXAMEN.reduce((s, t) => s + t.vragen.length, 0)} vragen)`);
console.log(`${fouten} fouten, ${waarsch} waarschuwingen`);
process.exit(fouten ? 1 : 0);
