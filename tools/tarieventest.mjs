// Elk vak in de keuzelijsten van prijzen.html moet een naam hebben in TARIEVEN.apps (anders toont de rekenhulp "Alleen undefined").
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { TARIEVEN } = require('../js/site-tarieven.js');
const html = readFileSync(new URL('../prijzen.html', import.meta.url), 'utf8');
let fout = 0;
for (const id of ['rekenVak', 'tabelVak']) {
  const m = html.match(new RegExp('<select id="' + id + '"[^>]*>([\\s\\S]*?)</select>'));
  if (!m) { console.log('✗ keuzelijst ' + id + ' niet gevonden'); fout++; continue; }
  for (const [, v] of m[1].matchAll(/<option value="([a-z]+)"/g)) if (!TARIEVEN.apps[v]) { console.log('✗ ' + id + ': geen naam voor ' + v + ' in TARIEVEN.apps'); fout++; }
}
console.log(fout ? '✗ tarieventest: ' + fout + ' fout(en)' : '✓ tarieventest: alle vakken hebben een naam');
process.exit(fout ? 1 : 0);
