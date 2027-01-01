#!/usr/bin/env node
// Woordoverlap: een niveautoets, instaptoets of oefenexamen hoort een nieuwe tekst te zijn.
// Kwaliteitscontrole 1-1-2027: drie toetsteksten leken bijna woord voor woord op een lestekst.
// Maat (zoals in de controle): gedeelde woorden van 6 letters of meer / die woorden van de kortste tekst. Grens 0,5.
// Heel korte teksten (minder dan 20 zulke woorden, groep 3-4) tellen niet mee: daar zegt de maat niets.
// Gebruik: node tools/bl-overlap.js [--map <map met bl-teksten.js>] [--akkoord "reden"] [--lijst]
const fs = require('fs'), path = require('path');
const arg = process.argv.slice(2);
const mapI = arg.indexOf('--map');
const map = mapI >= 0 ? path.resolve(arg[mapI + 1]) : path.join(__dirname, '..', 'begrijpend-lezen');
const AKK = path.join(__dirname, 'bl-overlap-akkoord.json');
const GRENS = 0.5;
const X = require(path.join(map, 'bl-teksten.js'));
const MIN_WOORDEN = 20;
function woorden(t){ const s = new Set(); (t.al || []).flat().join(' ').toLowerCase().replace(/[^a-zà-ÿ\s-]/g, ' ').split(/\s+/).forEach(w => { if (w.length >= 6) s.add(w) }); return s }
function overlap(a, b){ let g = 0; for (const w of a) if (b.has(w)) g++; return g / Math.min(a.size, b.size) }
const isToets = t => !!(t.toets || t.instap || t.examen || t.lang || /^(toets|instap|ex\d)/.test(t.id));
const alle = X.BL_TEKSTEN.concat(X.BL_EXAMEN || []);
const toetsen = alle.filter(isToets), lessen = alle.filter(t => !isToets(t));
const W = new Map(alle.map(t => [t.id, woorden(t)]));
const akk = fs.existsSync(AKK) ? JSON.parse(fs.readFileSync(AKK, 'utf8')) : {};
const vond = [];
for (let i = 0; i < toetsen.length; i++) {
  const a = toetsen[i];
  for (const b of lessen.concat(toetsen.slice(i + 1))) {
    if (Math.abs((a.niv || 0) - (b.niv || 0)) > 3) continue;
    if (Math.min(W.get(a.id).size, W.get(b.id).size) < MIN_WOORDEN) continue;
    const o = overlap(W.get(a.id), W.get(b.id));
    if (o >= GRENS) vond.push({ sleutel: [a.id, b.id].sort().join('~'), o: Math.round(o * 100) / 100, a: a.id + ' ' + a.titel, b: b.id + ' ' + b.titel });
  }
}
if (arg.includes('--lijst')) {
  const top = [];
  for (const a of toetsen) for (const b of alle) if (a !== b && Math.abs((a.niv || 0) - (b.niv || 0)) <= 3 && Math.min(W.get(a.id).size, W.get(b.id).size) >= MIN_WOORDEN) top.push([overlap(W.get(a.id), W.get(b.id)), a.id, b.id]);
  top.sort((x, y) => y[0] - x[0]).slice(0, 15).forEach(r => console.log(r[0].toFixed(2), r[1], r[2]));
}
const nieuw = vond.filter(v => !akk[v.sleutel]);
if (arg.includes('--akkoord')) {
  const reden = arg[arg.indexOf('--akkoord') + 1] || 'nagekeken';
  nieuw.forEach(v => { akk[v.sleutel] = { o: v.o, reden } });
  fs.writeFileSync(AKK, JSON.stringify(akk, null, 1) + '\n');
  console.log(nieuw.length + ' paren op de akkoordlijst gezet');
  process.exit(0);
}
nieuw.forEach(v => console.log('OVERLAP ' + v.o.toFixed(2) + ': ' + v.a + '  <->  ' + v.b));
console.log('Woordoverlap toetsen en examens: ' + toetsen.length + ' toetsteksten, ' + vond.length + ' paren boven ' + GRENS + ', ' + (vond.length - nieuw.length) + ' nagekeken, ' + nieuw.length + ' nieuw');
process.exit(nieuw.length ? 1 : 0);
