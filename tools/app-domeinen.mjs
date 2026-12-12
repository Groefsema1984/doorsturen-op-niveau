// Controle: elk vak op het startscherm (app/schil.js, SCHIL_VAKKEN) moet in de Op Niveau-app openen.
// De app (repo OpNiveau, winkel-app/capacitor.config.json) opent alleen domeinen uit server.allowNavigation;
// een ander domein opent buiten de app, zonder koppeling. Dit gebeurde op 11-12 met Engels en Burgerschap.
// Gebruik: node tools/app-domeinen.mjs [pad-naar-capacitor.config.json]
import fs from 'node:fs';

const BRON = 'https://raw.githubusercontent.com/Groefsema1984/OpNiveau/claude/project-thread-jfgxyj/winkel-app/capacitor.config.json';
const schil = fs.readFileSync(new URL('../app/schil.js', import.meta.url), 'utf8');
const urls = [...schil.matchAll(/url:\s*'(https:\/\/[^']+)'/g)].map(m => new URL(m[1]).hostname);
if (!urls.length) { console.error('✗ geen vak-adressen gevonden in app/schil.js'); process.exit(1); }

let cfg;
if (process.argv[2]) cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
else {
  const r = await fetch(BRON);
  if (!r.ok) { console.error('✗ kan app-instellingen niet ophalen: ' + r.status); process.exit(1); }
  cfg = await r.json();
}
const mag = new Set(cfg.server?.allowNavigation || []);
const mist = [...new Set(urls)].filter(h => !mag.has(h));
if (mist.length) {
  console.error('✗ deze vakken openen buiten de app: ' + mist.join(', '));
  console.error('  Zet ze in winkel-app/capacitor.config.json (allowNavigation) in OpNiveau en breng een nieuwe app-versie uit.');
  process.exit(1);
}
console.log(`✓ alle ${new Set(urls).size} vak-domeinen van het startscherm openen in de app`);
