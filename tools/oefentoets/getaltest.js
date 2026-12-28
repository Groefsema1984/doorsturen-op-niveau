// Test voor getal() in de oefentoets groep 8: kommagetallen, eenheden, duizendtallen en breuken (2 1/2, 2½, 5/2). Keuring 16, 28-12.
const fs = require('fs'); const src = fs.readFileSync(process.argv[2] || require('path').join(__dirname, '../../oefentoets-groep-8/oefentoets.js'), 'utf8');
const f = src.slice(src.indexOf('  function getal'), src.indexOf('  function klopt'));
const getal = new Function(f + '; return getal')();
const t = [['2 1/2', 2.5], ['2½', 2.5], ['2 ½', 2.5], ['5/2', 2.5], ['2,5', 2.5], ['2.5', 2.5], ['1 1/2', 1.5], ['15 km/u', 15], ['€ 27,00', 27], ['1.449', 1449], ['−12', -12], ['16,5 m²', 16.5], ['¾', 0.75], ['12/5', 2.4], ['2 3/4', 2.75], ['abc', NaN]];
let fout = 0; for (const [i, w] of t) { const g = getal(i); const ok = Number.isNaN(w) ? Number.isNaN(g) : Math.abs(g - w) < 1e-9; if (!ok) { fout++; console.log('FOUT', i, g, w) } }
console.log(fout ? fout + ' fout' : 'getal: alle ' + t.length + ' gevallen goed'); process.exit(fout ? 1 : 0);
