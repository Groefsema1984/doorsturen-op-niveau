/* Maakt alle figuren (pabo/fig/<id>.svg) uit de fig-beschrijvingen in de vragenbanken pabo/tt-*.js.
   Gebruik: node tools/pabo-fig/maak.js [pad naar de map data van Topo op Niveau]
   Kaarten hebben de kaartgegevens van Topo op Niveau nodig (standaard ../topoopniveau/data). */
'use strict';
const fs = require('fs'), path = require('path');
const { maakKaart } = require('./kaart.js'), G = require('./grafiek.js');
const root = path.join(__dirname, '..', '..'), uit = path.join(root, 'pabo', 'fig');
// --check: maakt de grafieken (geen kaarten, die hebben Topo-gegevens nodig) opnieuw en vergelijkt ze met pabo/fig/.
const CHECK = process.argv.includes('--check');
const data = process.argv.slice(2).find(a => !a.startsWith('--')) || path.join(root, '..', 'topoopniveau', 'data');
const anders = [];
fs.mkdirSync(uit, { recursive: true });
let n = 0; const gezien = new Set();
// Per toets: eerst de vragenbank zelf, daarna de aanvullingen (-beeld, -n3) die window.TT nodig hebben.
const alle = fs.readdirSync(path.join(root, 'pabo')).filter(f => /^tt-.*\.js$/.test(f) && !/-fu\.js$/.test(f));
const basis = alle.filter(f => !/-(beeld|n3)\.js$/.test(f));
for (const b of basis) {
  global.window = {};
  const stam = b.replace(/\.js$/, '');
  for (const f of [b, stam + '-beeld.js', stam + '-n3.js']) {
    if (!alle.includes(f)) continue;
    delete require.cache[path.join(root, 'pabo', f)];
    require(path.join(root, 'pabo', f));
  }
  if (!window.TT) continue;
  for (const q of window.TT.vragen) {
    if (!q.fig) continue;
    const { id } = q.fig; if (gezien.has(id)) continue; gezien.add(id);
    if (CHECK) {
      if (q.fig.kaart) continue;
      const bestand = path.join(uit, id + '.svg');
      const nu = fs.existsSync(bestand) ? fs.readFileSync(bestand, 'utf8') : '';
      if (nu !== G[q.fig.grafiek](q.fig)) anders.push(id);
      n++; continue;
    }
    const svg = q.fig.kaart ? maakKaart(data, q.fig) : G[q.fig.grafiek](q.fig);
    fs.writeFileSync(path.join(uit, id + '.svg'), svg); n++;
  }
}
if (CHECK) {
  if (anders.length) { console.error(`✗ ${anders.length} grafiek(en) in pabo/fig/ passen niet bij hun beschrijving: ${anders.join(', ')}. Draai node tools/pabo-fig/maak.js.`); process.exit(1); }
  console.log(`Pabo-grafieken: ${n} grafieken passen bij hun beschrijving.`);
} else console.log(`${n} figuren gemaakt in pabo/fig/`);
