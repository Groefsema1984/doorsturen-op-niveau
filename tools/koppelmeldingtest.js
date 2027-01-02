// Koppelen met een koppelcode zonder internet: het kind ziet een Nederlandse melding, geen "Failed to fetch" of "Load failed"
// van de browser (tweede kwaliteitscontrole, expert-apple/expert-google). Een melding van onze eigen server blijft staan.
// Draai: node tools/koppelmeldingtest.js
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
const m = /\} catch \(e\) \{ fout\((.+?)\);/.exec(src.slice(src.indexOf('function schilKoppelLink')));
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
ok(!!m, 'foutafhandeling van schilKoppelLink gevonden');
const melding = m ? new Function('e', 'return ' + m[1]) : () => '';
const NL = 'Koppelen lukte niet. Controleer je internet en probeer het opnieuw.';
ok(melding(new TypeError('Failed to fetch')) === NL, 'Chrome/Android "Failed to fetch" wordt Nederlands');
ok(melding(new TypeError('Load failed')) === NL, 'Safari/iPhone "Load failed" wordt Nederlands');
ok(melding(new TypeError('NetworkError when attempting to fetch resource.')) === NL, 'Firefox "NetworkError" wordt Nederlands');
ok(melding(new Error('Deze koppelcode is verlopen.')) === 'Deze koppelcode is verlopen.', 'melding van de server blijft staan');
console.log(fouten ? fouten + ' fout(en)' : 'Koppelmelding: altijd Nederlands'); process.exit(fouten ? 1 : 0);
