// Controleert js/reviews-data.js met de regels uit tools/reviewsregels.mjs.
import fs from 'node:fs'; import vm from 'node:vm'; import { controleerLijst } from './reviewsregels.mjs';
const src = fs.readFileSync(new URL('../js/reviews-data.js', import.meta.url), 'utf8');
const c = {}; vm.createContext(c); vm.runInContext(src + ';globalThis.R=OP_NIVEAU_REVIEWS;', c);
const fouten = controleerLijst(c.R);
if (fouten.length) { console.error(fouten.join('\n')); process.exit(1) }
console.log(`reviewscheck: ${c.R.length} reviews in orde` + (c.R.length ? '' : ' (blok verborgen)'));
