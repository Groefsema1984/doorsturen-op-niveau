// Hulpmiddel (geen CI): node tools/bl-klikscan.js toont klikvragen waar een andere zin misschien ook past. Zelf nakijken.
// Zoekt klikvragen (zin) waar een andere zin net zo goed past als de goede zin.
const m = require(require('path').join(__dirname, '..', 'begrijpend-lezen', 'bl-teksten.js'));
const stop = new Set('klik alinea alineas zin zinnen tekst staat welke die deze waar wat wie hoe waarom eerste laatste tweede derde vierde vijfde stukje op het de een van in en dat er is zijn was met voor naar ook niet wel maar dan als bij om uit aan door over nog zo je jij we hij zij ze hun haar zijn'.split(' '));
const stam = w => w.toLowerCase().replace(/[^a-zà-ÿ]/g, '').replace(/(en|e|t|s)$/, '');
const woorden = s => String(s).split(/\s+/).map(stam).filter(w => w.length >= 4 && !stop.has(w));
const items = [];
for (const t of m.BL_TEKSTEN) t.vragen.forEach((q, i) => items.push([t, q, `${t.id}|${i}`]));
for (const x of m.BL_MICRO) items.push([x, x.q, `${x.id}|q`]);
for (const [t, q, wie] of items) {
  if (!q || q.vorm !== 'klik' || q.doel !== 'zin') continue;
  const vw = new Set(woorden(q.v.replace(/^.*?:/, '')));
  const goed = q.ok.map(o => o[0] + ',' + o[1]);
  const score = z => woorden(z).filter(w => vw.has(w)).length;
  let goedMax = 0; q.ok.forEach(o => goedMax = Math.max(goedMax, score(t.al[o[0]][o[1]])));
  const rivalen = [];
  t.al.forEach((a, ai) => { if (q.al != null && ai !== q.al) return; a.forEach((z, zi) => { if (goed.includes(ai + ',' + zi)) return; const s = score(z); if (s >= Math.max(2, goedMax)) rivalen.push(`[${ai},${zi}] (${s}) ${z}`) }) });
  if (rivalen.length) { console.log(`\n${wie}: ${q.v}\n  GOED (${goedMax}): ${q.ok.map(o => t.al[o[0]][o[1]]).join(' | ')}`); rivalen.forEach(r => console.log('  ? ' + r)) }
}
