#!/usr/bin/env node
// Nieuws van de maand: is er voor elke leesband een geldige nieuwstekst, ook over een week nog?
// Draait elke maandag via .github/workflows/bl-nieuws.yml en faalt dan, zodat een verlopen of bijna verlopen
// nieuwstekst niet ongemerkt blijft (in de app verdwijnt hij na de houdbaarheidsdatum vanzelf).
// Gebruik: node tools/bl-nieuwscheck.js [--datum JJJJ-MM-DD] [--marge dagen]
const path = require('path');
const { BL_TEKSTEN } = require(path.join(__dirname, '..', 'begrijpend-lezen', 'bl-teksten.js'));
const arg = k => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null };
const vandaag = arg('--datum') || new Date().toISOString().slice(0, 10), marge = +(arg('--marge') || 7);
const over = new Date(Date.parse(vandaag + 'T00:00:00Z') + marge * 864e5).toISOString().slice(0, 10);
const BANDEN = [[3, 4], [5, 6]];
let fout = 0;
for (const b of BANDEN) {
  const nu = BL_TEKSTEN.filter(t => t.nieuws && t.band.some(n => b.includes(n)) && t.tot >= vandaag);
  const straks = nu.filter(t => t.tot >= over);
  if (!nu.length) { fout++; console.log(`✗ niveau ${b.join('-')}: geen geldige nieuwstekst op ${vandaag}. Maak de nieuwe tekst van deze maand.`) }
  else if (!straks.length) { fout++; console.log(`✗ niveau ${b.join('-')}: ${nu.map(t => t.id + ' (tot ' + t.tot + ')').join(', ')} verloopt binnen ${marge} dagen. Maak de tekst voor volgende maand.`) }
  else console.log(`✓ niveau ${b.join('-')}: ${straks.map(t => t.id + ' (tot ' + t.tot + ')').join(', ')}`);
}
process.exit(fout ? 1 : 0);
