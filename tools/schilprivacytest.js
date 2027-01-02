// De privacylink in het kindvenster van de app gaat naar de kale app-pagina (geen menu, prijzen of sociale links),
// niet naar de gewone privacy.html (tweede kwaliteitscontrole, expert-apple.tsv:3). Draai: node tools/schilprivacytest.js
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../app/schil.js', 'utf8');
let fouten = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fouten++ };
ok(/href="\$\{SITE\}\/app\/privacy\.html"/.test(src), 'kindvenster linkt naar /app/privacy.html');
ok(!/href="\$\{SITE\}\/privacy\.html"/.test(src), 'geen link meer naar de gewone privacy.html');
ok(fs.existsSync(__dirname + '/../app/privacy.html'), 'app/privacy.html bestaat');
console.log(fouten ? fouten + ' fout(en)' : 'Privacylink in de app: kale pagina'); process.exit(fouten ? 1 : 0);
