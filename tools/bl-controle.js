// Controle van de inhoud van Begrijpend lezen (begrijpend-lezen/bl-teksten.js).
// node tools/bl-controle.js   -> rood (exit 1) bij fouten, waarschuwingen alleen ter info
const path = require('path');
const { BL_THEMAS, BL_TEKSTEN, BL_MICRO } = require(path.join(__dirname, '..', 'begrijpend-lezen', 'bl-teksten.js'));
const VH = ['woord', 'verwijzen', 'signaal', 'structuur', 'infereren', 'bewaken', 'kritisch'];
const FOUT = ['eigen', 'deel', 'letterlijk', 'verwijs', 'signaal', 'omgekeerd', 'structuur', 'verkeerdeplek', 'kritisch'];
const normWoord = s => String(s || '').toLowerCase().replace(/[’']/g, '’').replace(/[^a-zà-ÿ’0-9-]/g, '');
const isKeuze = v => v === 'mc' || v === 'wn';
let fouten = 0, waarsch = 0;
const fout = m => { fouten++; console.log('FOUT  ' + m) };
const let_op = m => { waarsch++; console.log('let op ' + m) };
const ids = new Set();
function plek(t, p, wie){ if (!Array.isArray(p) || !t.al[p[0]] || t.al[p[0]][p[1]] == null) { fout(`${wie}: plek ${JSON.stringify(p)} bestaat niet`); return false } return true }
function vraag(t, q, wie, band){
  const vh = q.vh || t.vh;
  if (!VH.includes(vh)) fout(`${wie}: onbekende deelvaardigheid ${vh}`);
  if (vh === 'kritisch' && band === 'A') fout(`${wie}: feit/mening hoort niet in groep 5-6`);
  if (!q.v || !q.hint || !q.uitleg) fout(`${wie}: vraag, hint of uitleg ontbreekt`);
  if (q.vorm === 'mc') {
    if (q.o.filter(o => o.ok).length !== 1) fout(`${wie}: precies één goed antwoord nodig`);
    q.o.filter(o => !o.ok).forEach(o => { if (!FOUT.includes(o.f)) fout(`${wie}: foute optie "${o.t}" zonder denkfout`) });
    if (new Set(q.o.map(o => o.t)).size !== q.o.length) fout(`${wie}: dubbele opties`);
    if (q.bw) plek(t, q.bw, wie);
  } else if (q.vorm === 'wn') {
    if (!['waar', 'niet', 'staat'].includes(q.ok)) fout(`${wie}: wn-antwoord onbekend`);
    if (q.ok !== 'staat' && !q.bw) fout(`${wie}: bewijszin ontbreekt`);
    if (q.bw) plek(t, q.bw, wie);
  } else if (q.vorm === 'klik') {
    if (!['zin', 'woord'].includes(q.doel)) fout(`${wie}: doel moet zin of woord zijn`);
    (q.ok || []).forEach(o => {
      if (!plek(t, o, wie)) return;
      if (q.doel === 'woord') { const ws = t.al[o[0]][o[1]].split(/\s+/).map(normWoord); if (!ws.includes(normWoord(o[2]))) fout(`${wie}: woord "${o[2]}" staat niet in die zin`) }
    });
    if (q.al != null && !t.al[q.al]) fout(`${wie}: alinea ${q.al} bestaat niet`);
  } else fout(`${wie}: onbekende vorm ${q.vorm}`);
  // leesniveau van de vraag (KWALITEIT.md punt 3): zinnen in de vraag niet te lang
  const max = band === 'A' ? 12 : 15;
  String(q.v).replace(/"[^"]*"/g, 'X').split(/[.?!:]\s/).forEach(z => { const n = z.trim().split(/\s+/).filter(Boolean).length; if (n > max) let_op(`${wie}: vraagzin van ${n} woorden (richtlijn ${max}): ${z.trim()}`) });
}
for (const t of BL_TEKSTEN) {
  if (ids.has(t.id)) fout(`dubbel id ${t.id}`); ids.add(t.id);
  if (!BL_THEMAS.some(x => x.id === t.thema)) fout(`${t.id}: onbekend thema`);
  if (!['A', 'B'].includes(t.band)) fout(`${t.id}: band moet A of B zijn`);
  const w = t.al.flat().join(' ').split(/\s+/).length;
  const [min, maxw] = t.band === 'A' ? [120, 260] : [170, 420];
  if (w < min || w > maxw) let_op(`${t.id}: ${w} woorden (richtlijn ${min}-${maxw})`);
  t.vragen.forEach((q, i) => vraag(t, q, `${t.id} vraag ${i + 1}`, t.band));
  const v = t.vragen.map(q => q.vorm);
  for (let i = 2; i < v.length; i++) if (isKeuze(v[i]) && isKeuze(v[i - 1]) && isKeuze(v[i - 2])) fout(`${t.id}: drie keuzevragen achter elkaar (vraag ${i - 1}-${i + 1})`);
  if (!v.includes('klik')) fout(`${t.id}: geen klikvraag`);
}
for (const m of BL_MICRO) {
  if (ids.has(m.id)) fout(`dubbel id ${m.id}`); ids.add(m.id);
  if (m.al.length !== 1) let_op(`${m.id}: korte tekst heeft meer dan één alinea`);
  vraag(m, m.q, m.id, m.band);
}
for (const band of ['A', 'B']) for (const vh of VH) {
  if (band === 'A' && vh === 'kritisch') continue;
  const n = BL_MICRO.filter(m => m.band === band && m.vh === vh).length;
  if (n < 3) fout(`te weinig korte teksten voor ${vh} in band ${band}: ${n} (minimaal 3)`);
  const teksten = BL_TEKSTEN.filter(t => t.band === band).flatMap(t => t.vragen).filter(q => q.vh === vh).length;
  if (!teksten) let_op(`band ${band}: geen vragen voor ${vh} in de lange teksten`);
}
const nv = BL_TEKSTEN.reduce((s, t) => s + t.vragen.length, 0);
const vormen = {}; BL_TEKSTEN.flatMap(t => t.vragen).concat(BL_MICRO.map(m => m.q)).forEach(q => vormen[q.vorm] = (vormen[q.vorm] || 0) + 1);
console.log(`\n${BL_TEKSTEN.length} teksten, ${nv} vragen, ${BL_MICRO.length} korte oefenteksten. Vormen: ${JSON.stringify(vormen)}`);
console.log(`${fouten} fouten, ${waarsch} waarschuwingen`);
process.exit(fouten ? 1 : 0);
