#!/usr/bin/env node
// Leesnorm per zin (register-kop, Sander 14-12): groep 3-4 (niv 1-2) max 8 woorden,
// groep 5-6 (niv 3-4) max 12, groep 7-8 (niv 5-6) max 15.
// Slot: vraag, keuze, hint en uitleg op niveau 1-6 mogen niet langer zijn.
// Leesteksten worden alleen gemeld (keuze van Sander volgt), niet geblokkeerd.
// Citaten van 12+ tekens tussen aanhalingstekens tellen niet mee.
const pad = require('path');
const X = require(pad.join(__dirname, '..', 'begrijpend-lezen', 'bl-teksten.js'));
const max = n => (n <= 2 ? 8 : n <= 4 ? 12 : 15);
const zinnen = t => String(t).replace(/\p{Extended_Pictographic}/gu, ' ')
  .split(/(?<=[.!?]["”’]?)\s+(?=["“‘']?[A-ZÀ-Ý0-9])/).map(z => z.trim()).filter(z => /[A-Za-z]/.test(z));
const woorden = z => z.replace(/["“][^"”]{12,}["”]/g, ' CITAAT ')
  .split(/\s+/).filter(x => /[A-Za-zÀ-ÿ0-9]/.test(x)).length;
const fouten = [];
let tekstTeLang = 0;
const kijk = (niv, soort, txt, id) => zinnen(txt).forEach(z => {
  const n = woorden(z);
  if (n <= max(niv)) return;
  if (soort === 'tekst') tekstTeLang++;
  else fouten.push(`${id} (niv ${niv}, ${soort}): ${n} > ${max(niv)} woorden: ${z}`);
});
const alle = X.BL_TEKSTEN.concat(
  X.BL_MICRO.map(m => Object.assign({}, m, { vragen: [m.q] })),
  X.BL_EXAMEN || [], (X.BL_BEGRIPPEN || []).map(b => b.oefen).filter(Boolean));
alle.filter(t => t.niv <= 6).forEach(t => {
  (t.al || []).flat().forEach(z => kijk(t.niv, 'tekst', z, t.id));
  (t.vragen || []).forEach(q => {
    kijk(t.niv, 'vraag', q.v, t.id);
    (q.o || []).forEach(o => kijk(t.niv, 'keuze', typeof o === 'string' ? o : o.t, t.id));
    if (q.hint) kijk(t.niv, 'hint', q.hint, t.id);
    if (q.uitleg) kijk(t.niv, 'uitleg', q.uitleg, t.id);
  });
});
fouten.forEach(f => console.log('TE LANG ' + f));
console.log(`Leesnorm niv 1-6: ${fouten.length} te lange zinnen in vraag/keuze/hint/uitleg; leesteksten ter info: ${tekstTeLang}`);
process.exit(fouten.length ? 1 : 0);
