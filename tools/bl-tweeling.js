// Tweelingvragen in Begrijpend Lezen: dezelfde inhoud twee keer in één ronde (tekst, toets, instap, examen, herhalen, samenvatten)
const path = require('path');
const fs = require('fs');
const R = path.join(__dirname, '..');
const { BL_TEKSTEN, BL_MICRO, BL_EXAMEN = [], BL_BEGRIPPEN = [], BL_SAMENVAT = [], BL_EXAMEN_OPEN = {} } = require(path.join(R, 'begrijpend-lezen', 'bl-teksten.js'));
const STOP = new Set('wat welke welk hoe het een de van je jij bij voor met dit die dat zijn wordt is in op en of te er staat tekst alinea zin klik klopt deze volgens waarom wie waar niet wel ook dan als om aan uit naar door over heeft hebben was werd kan moet hier hij zij ze ze'.split(' '));
const woorden = s => String(s || '').toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w));
const zin = (t, p) => (t.al[p[0]] || [])[p[1]] || '';
// inhoud = waar de vraag over gaat: vraag + goede antwoord (bij klik de aangeklikte zin, bij wn de stelling)
function inhoud(t, q){
  let a = '';
  if (q.vorm === 'mc' || q.vorm === 'gat') a = (q.o.find(o => o.ok) || {}).t;
  else if (q.vorm === 'klik') a = q.doel === 'zin' ? (q.ok || []).map(p => zin(t, p)).join(' ') : (q.ok || []).map(p => p[2]).join(' ');
  else if (q.vorm === 'schema') a = (q.items || []).join(' ');
  else if (q.vorm === 'open') a = q.voorbeeld;
  return { v: woorden(q.v), a: woorden(a), bw: q.bw ? zin(t, q.bw) : (q.vorm === 'klik' && q.doel === 'zin' ? zin(t, q.ok[0]) : '') };
}
const overlap = (x, y) => { const A = new Set(x), B = new Set(y); if (!A.size || !B.size) return 0; let n = 0; A.forEach(w => B.has(w) && n++); return n / Math.min(A.size, B.size) };
function tweeling(t1, q1, t2, q2){
  if (q1 === q2) return null;
  const a = inhoud(t1, q1), b = inhoud(t2, q2);
  const zelfdeBewijs = a.bw && a.bw === b.bw && t1 === t2;
  const sv = overlap(a.v.concat(a.a), b.v.concat(b.a));
  const sa = overlap(a.a.length ? a.a : a.v, b.a.length ? b.a : b.v);
  if ((zelfdeBewijs && sv >= .5) || sv >= .7 || (sa >= .8 && Math.min(a.a.length, b.a.length) >= 3)) return { sv: +sv.toFixed(2), sa: +sa.toFixed(2), bewijs: !!zelfdeBewijs };
  return null;
}
const rondes = [];
for (const t of BL_TEKSTEN) rondes.push({ naam: t.id, rij: t.vragen.map(q => [t, q]) });
for (const k of [...new Set(BL_TEKSTEN.filter(t => t.toets).map(t => t.toets + '|' + (t.versie || 1)))]) rondes.push({ naam: 'toets ' + k, rij: BL_TEKSTEN.filter(t => t.toets && t.toets + '|' + (t.versie || 1) === k).flatMap(t => t.vragen.map(q => [t, q])) });
// herhalen: elke vraag een andere deelvaardigheid en een andere korte tekst; per niveau en deelvaardigheid samen getoetst
for (const ex of [...new Set(BL_EXAMEN.map(t => t.examen))]) rondes.push({ naam: 'examen ' + ex, rij: BL_EXAMEN.filter(t => t.examen === ex).flatMap(t => t.vragen.concat((BL_EXAMEN_OPEN[t.id] || []).map((o, j) => Object.assign({ vorm: 'open', nr: 'open' + j }, o))).map(q => [t, q])) });
for (const k of [...new Set(BL_MICRO.map(m => m.niv + '|' + m.vh))]) rondes.push({ naam: 'micro ' + k, rij: BL_MICRO.filter(m => m.niv + '|' + m.vh === k).map(m => [m, m.q]) });
for (const b of BL_BEGRIPPEN) if (b.oefen) rondes.push({ naam: 'begrip ' + b.id, rij: b.oefen.vragen.map(q => [b.oefen, q]) });
for (const t of BL_SAMENVAT) rondes.push({ naam: t.id, rij: t.vragen.map(q => [t, q]) });
const uit = [];
for (const r of rondes) for (let i = 0; i < r.rij.length; i++) for (let j = i + 1; j < r.rij.length; j++) {
  const [t1, q1] = r.rij[i], [t2, q2] = r.rij[j], m = tweeling(t1, q1, t2, q2);
  if (m) uit.push({ ronde: r.naam, sleutel: `${t1.id}#${q1.nr || (t1.vragen ? t1.vragen.indexOf(q1) : 'q')}~${t2.id}#${q2.nr || (t2.vragen ? t2.vragen.indexOf(q2) : 'q')}`, ...m, a: `${t1.id} ${q1.vorm}: ${q1.v}`, b: `${t2.id} ${q2.vorm}: ${q2.v}` });
}
// Nagekeken paren die geen tweeling zijn (andere vaardigheid, andere tekst of bewuste opbouwstap): tools/bl-tweeling-akkoord.json
const AK = path.join(__dirname, 'bl-tweeling-akkoord.json');
const akkoord = fs.existsSync(AK) ? JSON.parse(fs.readFileSync(AK, 'utf8')) : {};
const nieuw = uit.filter(u => !akkoord[u.sleutel]);
if (require.main === module) {
  if (process.argv.includes('--akkoord')) {
    const reden = process.argv[process.argv.indexOf('--akkoord') + 1] || 'nagekeken';
    nieuw.forEach(u => akkoord[u.sleutel] = reden + ' | ' + u.a + ' <> ' + u.b);
    fs.writeFileSync(AK, JSON.stringify(akkoord, null, 1) + '\n');
    console.log(nieuw.length + ' paren op de akkoordlijst gezet');
  } else {
    console.log(`Tweelingcheck: ${rondes.length} rondes, ${uit.length} kandidaten, ${uit.length - nieuw.length} nagekeken (geen tweeling), ${nieuw.length} nieuw`);
    nieuw.forEach(u => console.log('TWEELING? ' + JSON.stringify(u)));
    process.exit(nieuw.length ? 1 : 0);
  }
}
module.exports = { tweeling, uit, nieuw };
