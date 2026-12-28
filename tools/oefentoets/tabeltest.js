// Bewaakt dat elke tabel in de oefentoets groep 8 op een telefoon rechtop past (melding Sander 28-12).
// Regel: hoogstens 4 kolommen per tabel, en de toets heft de min-width van site.css op.
const fs = require('fs'), path = require('path');
const map = path.join(__dirname, '..', '..', 'oefentoets-groep-8');
const V = new Function(fs.readFileSync(path.join(map, 'vragen.js'), 'utf8') + ';return OT_VRAGEN')();
let fout = 0, n = 0;
const kijk = (naam, h) => { for (const t of (h || '').matchAll(/<table[\s\S]*?<\/table>/g)) { n++;
  for (const r of t[0].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) { const k = (r[1].match(/<t[hd][ >]/g) || []).length; if (k > 4) { console.log('te breed (' + k + ' kolommen): ' + naam); fout++; break } } } };
for (const q of V.rekenen) kijk(q.ld, q.vraag + (q.fig || ''));
for (const q of V.taal) kijk(q.ld, q.vraag + (q.fig || ''));
for (const t of V.lezen.teksten) kijk(t.id || t.titel, JSON.stringify(t));
const css = fs.readFileSync(path.join(map, 'oefentoets.css'), 'utf8');
if (!/\.ot table[^{]*\{min-width:0\}/.test(css)) { console.log('oefentoets.css mist ".ot table{min-width:0}"'); fout++ }
console.log(fout ? 'tabeltest: ' + fout + ' fout' : 'tabeltest: ' + n + ' tabellen passen op een telefoon'); process.exit(fout ? 1 : 0);
