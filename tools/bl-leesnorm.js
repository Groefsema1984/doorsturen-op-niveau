#!/usr/bin/env node
// Leesnorm per zin (register-kop, Sander 14-12): groep 3-4 (niv 1-2) max 8 woorden,
// groep 5-6 (niv 3-4) max 12, groep 7-8 (niv 5-6) max 15.
// Slot: vraag, keuze, hint en uitleg op niveau 1-6 mogen niet langer zijn.
// Leesteksten: de bestaande te lange zinnen staan in bl-leesnorm-tekst-bekend.json (keuze van Sander volgt).
// Een NIEUWE of gewijzigde te lange tekstzin blokkeert wel (herkeuring 16, 17-12).
// Bijwerken na nakijken: node tools/bl-leesnorm.js --bekend
// Citaten van 12+ tekens tussen aanhalingstekens tellen niet mee.
const pad = require('path');
const X = require(pad.join(__dirname, '..', 'begrijpend-lezen', 'bl-teksten.js'));
const max = n => (n <= 2 ? 8 : n <= 4 ? 12 : n <= 6 ? 15 : 20);   // VO: hooguit 20 woorden per zin (KWALITEIT.md)
const zinnen = t => String(t).replace(/\p{Extended_Pictographic}/gu, ' ')
  .split(/(?<=[.!?]["”’]?)\s+(?=["“‘']?[A-ZÀ-Ý0-9])/).map(z => z.trim()).filter(z => /[A-Za-z]/.test(z));
const woorden = z => z.replace(/["“][^"”]{12,}["”]/g, ' CITAAT ')
  .split(/\s+/).filter(x => /[A-Za-zÀ-ÿ0-9]/.test(x)).length;
const fs = require('fs');
const BEKEND_PAD = pad.join(__dirname, 'bl-leesnorm-tekst-bekend.json');
const bekend = new Set(fs.existsSync(BEKEND_PAD) ? JSON.parse(fs.readFileSync(BEKEND_PAD, 'utf8')) : []);
const tekstLang = [];
const fouten = [];
let tekstTeLang = 0;
const kijk = (niv, soort, txt, id) => zinnen(txt).forEach(z => {
  const n = woorden(z);
  if (n <= max(niv)) return;
  if (soort === 'tekst') { tekstTeLang++; tekstLang.push(`${id}|${z}`); if (!bekend.has(`${id}|${z}`)) fouten.push(`${id} (niv ${niv}, nieuwe tekstzin): ${n} > ${max(niv)} woorden: ${z}`) }
  else fouten.push(`${id} (niv ${niv}, ${soort}): ${n} > ${max(niv)} woorden: ${z}`);
});
const alle = X.BL_TEKSTEN.concat(
  X.BL_MICRO.map(m => Object.assign({}, m, { vragen: [m.q] })),
  X.BL_EXAMEN || [], (X.BL_BEGRIPPEN || []).map(b => b.oefen).filter(Boolean));
// VO-literatuur (keuring 16, ronde 3): gedichtzinnen max 1,5x 20 woorden, vragen, keuzes, hints en uitleg max 20 woorden per zin.
alle.filter(t => t.niv > 6 && t.thema === 'literatuur').forEach(t => {
  if (t.soort === 'gedicht') (t.al || []).forEach(c => zinnen(c.join(' ')).forEach(z => { const n = woorden(z); if (n > Math.floor(max(t.niv) * 1.5)) fouten.push(`${t.id} (niv ${t.niv}, gedichtzin): ${n} > ${Math.floor(max(t.niv) * 1.5)} woorden: ${z}`) }));
  (t.vragen || []).forEach(q => { kijk(t.niv, 'vraag', q.v, t.id); (q.o || []).forEach(o => kijk(t.niv, 'keuze', o.t, t.id)); if (q.hint) kijk(t.niv, 'hint', q.hint, t.id); if (q.uitleg) kijk(t.niv, 'uitleg', q.uitleg, t.id) });
});
// Oefenexamens (keuring 16 r5): vragen, keuzes en uitleg max 20 woorden per zin. Examenteksten zelf volgen de NORM van bl-leesbaar.
alle.filter(t => t.examen).forEach(t => {
  (t.vragen || []).forEach(q => { kijk(t.niv, 'vraag', q.v, t.id); (q.o || []).forEach(o => kijk(t.niv, 'keuze', o.t, t.id)); if (q.uitleg) kijk(t.niv, 'uitleg', q.uitleg, t.id) });
});
alle.filter(t => t.niv <= 6).forEach(t => {
  // Gedicht: een dichtregel is geen zin. Meet op echte zinnen (per couplet tot de punt), met maximaal 1,5x de norm (keuring 16, 22-12).
  if (t.soort === 'gedicht') (t.al || []).forEach(c => zinnen(c.join(' ')).forEach(z => { const n = woorden(z); if (n > Math.floor(max(t.niv) * 1.5)) fouten.push(`${t.id} (niv ${t.niv}, gedichtzin): ${n} > ${Math.floor(max(t.niv) * 1.5)} woorden: ${z}`) }));
  else (t.al || []).flat().forEach(z => kijk(t.niv, 'tekst', z, t.id));
  if (t.praat) kijk(t.niv, 'gespreksvraag', t.praat, t.id);   // gesprekskaartje thuis (Verhalen en gedichten)
  (t.vragen || []).forEach(q => {
    kijk(t.niv, 'vraag', q.v, t.id);
    (q.o || []).forEach(o => kijk(t.niv, 'keuze', typeof o === 'string' ? o : o.t, t.id));
    if (q.hint) kijk(t.niv, 'hint', q.hint, t.id);
    if (q.uitleg) kijk(t.niv, 'uitleg', q.uitleg, t.id);
  });
});
if (process.argv.includes('--bekend')) {
  fs.writeFileSync(BEKEND_PAD, JSON.stringify([...new Set(tekstLang)].sort(), null, 1) + '\n');
  console.log(`${tekstLang.length} bekende te lange tekstzinnen vastgelegd`);
  process.exit(0);
}
fouten.forEach(f => console.log('TE LANG ' + f));
console.log(`Leesnorm niv 1-6: ${fouten.length} te lange zinnen in vraag/keuze/hint/uitleg; leesteksten (bekend, wacht op keuze Sander): ${tekstTeLang}`);
process.exit(fouten.length ? 1 : 0);
