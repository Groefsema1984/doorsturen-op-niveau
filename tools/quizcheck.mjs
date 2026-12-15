// Controle van de specials (kerstquiz, nieuwjaarsquiz): elke vraag compleet en klopt in zichzelf.
// Draait in de automatische controle. Gebruik: node tools/quizcheck.mjs
import fs from 'fs';
const SETS = [['app/kerst-vragen.js', 'KERST_VRAGEN', 'KERST_CATS', 'BRON', 'app/kerst/'], ['app/nieuwjaar-vragen.js', 'NJ_VRAGEN', 'NJ_CATS', 'NJ_BRON', 'app/nieuwjaar/'], ['app/nieuwjaar-tieners.js', 'NJT_VRAGEN', 'NJT_CATS', 'NJT_BRON', 'app/nieuwjaar/']];
const VORMEN = ['mc', 'wn', 'invul', 'getal', 'volgorde', 'koppel', 'plaatje'];
let fouten = 0; const fout = (id, t) => { fouten++; console.log(`  ${id}: ${t}`) };
for (const [bestand, V, C, B, map] of SETS) {
  const { vragen, cats, bron } = new Function(fs.readFileSync(bestand, 'utf8') + `;return { vragen: ${V}, cats: ${C}, bron: ${B} }`)();
  console.log(`${bestand}: ${vragen.length} vragen`);
  const ids = new Set(), catIds = new Set(cats.map(c => c.id)), teksten = new Map();
  for (const q of vragen) {
    const id = q.id || '(zonder id)';
    if (ids.has(id)) fout(id, 'dubbel id'); ids.add(id);
    if (!catIds.has(q.cat)) fout(id, 'onbekend onderdeel ' + q.cat);
    if (!(q.niv >= 1 && q.niv <= 12)) fout(id, 'niveau buiten 1-12');
    if (!VORMEN.includes(q.vorm)) fout(id, 'onbekende vorm ' + q.vorm);
    for (const k of ['vraag', 'hint', 'uitleg']) if (!q[k] || !String(q[k]).trim()) fout(id, 'mist ' + k);
    if (!bron[q.bron]) fout(id, 'onbekende bron ' + q.bron);
    if (/\b(hangen|hangt|hang|blijft hangen)\b/i.test([q.vraag, q.hint, q.uitleg, (q.opties || []).join(' ')].join(' '))) fout(id, 'gebruikt "hangen" (regel: altijd "onthouden")');
    const sleutel = q.vraag.toLowerCase() + '|' + JSON.stringify(q.opties || q.items || q.paren || q.antw);
    if (teksten.has(sleutel)) fout(id, 'zelfde vraag als ' + teksten.get(sleutel)); teksten.set(sleutel, id);
    if (q.beeld && !fs.existsSync(map + q.beeld)) fout(id, 'plaatje ontbreekt: ' + q.beeld);
    if (q.beeld && !q.alt) fout(id, 'plaatje zonder alt-tekst');
    if (q.beeld && /^foto\//.test(q.beeld) && !q.foto) fout(id, 'foto zonder maker en licentie (veld foto)');
    if (q.vorm === 'mc' || q.vorm === 'plaatje') {
      if (!Array.isArray(q.opties) || q.opties.length < 2) fout(id, 'te weinig opties');
      else { if (!(Number.isInteger(q.antw) && q.antw >= 0 && q.antw < q.opties.length)) fout(id, 'antw past niet bij de opties');
        // spellingvragen (kerst) mogen alleen in hoofdletters verschillen; in de nieuwsquiz telt dat als dubbel (klinkt hetzelfde bij voorlezen)
        if (new Set(q.opties.map(o => /tieners/.test(bestand) ? o.toLowerCase() : o)).size !== q.opties.length) fout(id, 'dubbele optie');
        if (q.waarom && (q.waarom.length !== q.opties.length || q.waarom.some((w, i) => i === q.antw ? !!w : !w))) fout(id, 'waarom: één uitleg per foute keuze, leeg bij het goede antwoord'); }
      if (q.vorm === 'plaatje') { if (!Array.isArray(q.alts) || q.alts.length !== (q.opties || []).length) fout(id, 'alts ontbreken of tellen niet');
        (q.opties || []).forEach(o => { if (!fs.existsSync(map + o)) fout(id, 'plaatje ontbreekt: ' + o) }) }
    }
    if (q.vorm === 'wn' && typeof q.antw !== 'boolean') fout(id, 'waar/niet waar zonder true/false');
    if (q.vorm === 'invul' && !(Array.isArray(q.antw) && q.antw.length)) fout(id, 'invul zonder antwoordenlijst');
    if (q.vorm === 'getal' && typeof q.antw !== 'number') fout(id, 'getal zonder getal als antwoord');
    if (q.vorm === 'volgorde') { if (!Array.isArray(q.items) || q.items.length < 2) fout(id, 'volgorde zonder items'); else if (new Set(q.items).size !== q.items.length) fout(id, 'volgorde met dubbele items (tikken werkt dan niet)') }
    if (q.vorm === 'koppel' && !(Array.isArray(q.paren) && q.paren.length >= 2)) fout(id, 'koppel zonder paren');
  }
}
if (fouten) { console.log(`\n${fouten} fouten in de quizvragen.`); process.exit(1) }
console.log('Alle quizvragen in orde.');
