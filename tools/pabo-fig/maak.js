/* Maakt alle figuren (pabo/fig/<id>.svg) uit de fig-beschrijvingen in de vragenbanken pabo/tt-*.js.
   Gebruik: node tools/pabo-fig/maak.js [pad naar de map data van Topo op Niveau]
   Kaarten hebben de kaartgegevens van Topo op Niveau nodig (standaard ../topoopniveau/data). */
'use strict';
const fs = require('fs'), path = require('path');
const { maakKaart } = require('./kaart.js'), G = require('./grafiek.js');
const root = path.join(__dirname, '..', '..'), uit = path.join(root, 'pabo', 'fig');
const data = process.argv[2] || path.join(root, '..', 'topoopniveau', 'data');
fs.mkdirSync(uit, { recursive: true });
let n = 0; const gezien = new Set();
for (const f of fs.readdirSync(path.join(root, 'pabo')).filter(f => /^tt-.*\.js$/.test(f) && !/-fu\.js$/.test(f))) {
  global.window = {}; delete require.cache[path.join(root, 'pabo', f)];
  require(path.join(root, 'pabo', f));
  for (const q of window.TT.vragen) {
    if (!q.fig) continue;
    const { id } = q.fig; if (gezien.has(id)) continue; gezien.add(id);
    const svg = q.fig.kaart ? maakKaart(data, q.fig) : G[q.fig.grafiek](q.fig);
    fs.writeFileSync(path.join(uit, id + '.svg'), svg); n++;
  }
}
console.log(`${n} figuren gemaakt in pabo/fig/`);
