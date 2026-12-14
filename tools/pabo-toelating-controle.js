#!/usr/bin/env node
// Controle van de vragenbanken voor de toelatingstoetsen van Pabo op Niveau (pabo/tt-*.js).
// Controleert per vak: elk leerdoel bestaat en heeft vragen, meerkeuzevragen hebben 4 verschillende antwoorden,
// elke vraag heeft uitleg, figuren bestaan en hebben een alt-tekst, geen dubbele vragen, en er zijn genoeg meerkeuzevragen voor de instaptoets en de proeftoets (60).
'use strict';
const path = require('path'), fs = require('fs');
let fouten = 0;
const fout = m => { console.log('FOUT: ' + m); fouten++; };
for (const vak of ['aardrijkskunde', 'geschiedenis', 'natuur-en-techniek']) {
  global.window = {};
  delete require.cache[require.resolve(path.resolve('pabo/tt-' + vak + '.js'))];
  require(path.resolve('pabo/tt-' + vak + '.js'));
  const T = window.TT, groep = ld => ld.split('.').slice(0, 2).join('.');
  const ids = new Set(T.groepen.map(g => g.id)), gezien = new Set(), tel = {};
  T.vragen.forEach((q, i) => {
    const w = `${vak} vraag ${i + 1} (${q.ld})`;
    if (!T.doelen[q.ld]) fout(`${w}: onbekend leerdoel`);
    if (!ids.has(groep(q.ld))) fout(`${w}: onbekende groep`);
    if (!q.v || !q.uitleg) fout(`${w}: vraag of uitleg ontbreekt`);
    const sleutel = JSON.stringify([q.v, q.ctx, q.bron, q.stellingen, q.items, q.fig && q.fig.id, q.tabel]);
    if (q.fig && (!q.fig.alt || !fs.existsSync(path.resolve('pabo/fig/' + q.fig.id + '.svg')))) fout(`${w}: figuur ${q.fig.id} ontbreekt of heeft geen alt-tekst (draai node tools/pabo-fig/maak.js)`);
    if (gezien.has(sleutel)) fout(`${w}: dubbele vraag`); gezien.add(sleutel);
    if (q.soort === 'mc') {
      if (![3, 4].includes(q.opties.length) || new Set(q.opties).size !== q.opties.length) fout(`${w}: meerkeuze moet 3 of 4 verschillende antwoorden hebben (drie- of vierkeuze, zoals in de toets)`);
      if (q.vast ? !q.opties.includes(q.goed) : q.opties[0] !== q.goed) fout(`${w}: ${q.vast ? 'goede antwoord staat niet bij de opties' : 'eerste antwoord moet het goede zijn'}`);
    } else if (q.soort === 'volgorde') { if (!(q.items.length >= 3)) fout(`${w}: volgorde te kort`); }
    else if (q.soort === 'jo') { if (!q.stellingen.length || q.stellingen.some(s => typeof s[1] !== 'boolean')) fout(`${w}: stellingen fout`); }
    else fout(`${w}: onbekende soort ${q.soort}`);
    const g = groep(q.ld); tel[g] = tel[g] || { mc: 0, alle: 0 }; tel[g].alle++; if (q.soort === 'mc') tel[g].mc++;
  });
  for (const d of Object.keys(T.doelen)) if (!T.vragen.some(q => q.ld === d)) fout(`${vak}: leerdoel ${d} heeft geen vragen`);
  const som = o => Object.values(o).reduce((a, b) => a + b, 0);
  if (som(T.proef) !== 60) fout(`${vak}: proeftoets heeft ${som(T.proef)} vragen in plaats van 60`);
  if (som(T.instap) !== 20) fout(`${vak}: instaptoets heeft ${som(T.instap)} vragen in plaats van 20`);
  for (const g of T.groepen) {
    const t = tel[g.id] || { mc: 0, alle: 0 };
    if (t.mc < (T.proef[g.id] || 0)) fout(`${vak} ${g.id}: ${t.mc} meerkeuzevragen, proeftoets vraagt er ${T.proef[g.id]}`);
    if (t.alle < (T.instap[g.id] || 0)) fout(`${vak} ${g.id}: te weinig vragen voor de instaptoets`);
    if (t.alle < 5) fout(`${vak} ${g.id}: minder dan 5 vragen om te oefenen`);
  }
  // Lengte-cue: het goede antwoord mag niet vaak opvallend langer zijn dan de foute (meer dan 1,25 keer de langste foute keuze).
  const mcs = T.vragen.filter(q => q.soort === 'mc' && !q.vast);
  const cue = mcs.filter(q => { const m = Math.max(...q.opties.filter(o => o !== q.goed).map(o => o.length)); return q.goed.length > 1.25 * m && q.goed.length > 15; }).length;
  if (cue / mcs.length > 0.15) fout(`${vak}: bij ${cue} van ${mcs.length} meerkeuzevragen is het goede antwoord opvallend langer (max 15%)`);
  console.log(`${vak}: ${T.vragen.length} vragen, ${T.groepen.length} onderdelen, ${Object.keys(T.doelen).length} leerdoelen`);
}
if (fouten) { console.log(`${fouten} fout(en)`); process.exit(1); }
console.log('Alle vragenbanken in orde.');
