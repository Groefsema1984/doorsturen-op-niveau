// Zet de demovragen die de vakken aanleveren (/mnt/project-files/website/demo-vragen/<vak>.js)
// om naar demo/vragen-vakken.js, en controleert ze.
// Gebruik: node tools/demo-vakken.mjs [map]      (zonder map: alleen controleren van demo/vragen-vakken.js)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DOEL = path.join(R, 'demo/vragen-vakken.js');
const VAKKEN = {
  engels: { naam: 'Engels', wm: 'woordmerk-engels-donker.svg' },
  natuur: { naam: 'Natuur & Techniek', icoon: 'natuur' },
  verkeer: { naam: 'Verkeer', icoon: 'verkeer' },
  geschiedenis: { naam: 'Geschiedenis', icoon: 'geschiedenis' },
  burgerschap: { naam: 'Burgerschap', icoon: 'burgerschap' }
};
const map = process.argv[2];
if (map) {
  let uit = '/* Demovragen van de vakken zelf (aangeleverd door de vakthreads, omgezet met tools/demo-vakken.mjs).\n   Zelfde vorm en regels als demo/vragen.js. */\n';
  for (const [vak, info] of Object.entries(VAKKEN)) {
    const f = path.join(map, vak + '.js');
    if (!fs.existsSync(f)) continue;
    const bron = fs.readFileSync(f, 'utf8').trim().replace(/;\s*$/, '');
    uit += `DEMO_VAKKEN.${vak} = ${JSON.stringify(info)};\nDEMO_VRAGEN.${vak} = ${bron};\n`;
  }
  fs.writeFileSync(DOEL, uit);
}
// controle
const ctx = { DEMO_VAKKEN: {}, DEMO_VRAGEN: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(R, 'demo/vragen.js'), 'utf8').replace(/^const (\w+)/gm, 'var $1'), ctx);
vm.runInContext(fs.readFileSync(DOEL, 'utf8'), ctx);
const fouten = [];
const VORMEN = ['mc', 'getal', 'tekst', 'koppel', 'volgorde', 'kaart', 'kaartnaam'];
for (const [vak, groepen] of Object.entries(ctx.DEMO_VRAGEN)) {
  if (!ctx.DEMO_VAKKEN[vak]) fouten.push(`${vak}: geen naam in DEMO_VAKKEN`);
  for (const [g, lijst] of Object.entries(groepen)) {
    const w = `${vak} groep ${g}`;
    if (!Array.isArray(lijst) || lijst.length !== 4) { fouten.push(`${w}: ${lijst && lijst.length} vragen, verwacht 4`); continue; }
    if (lijst.filter(q => q.vorm === 'mc').length > 1) fouten.push(`${w}: meer dan één meerkeuzevraag`);
    lijst.forEach((q, i) => {
      const v = `${w} vraag ${i + 1}`;
      if (!VORMEN.includes(q.vorm)) fouten.push(`${v}: onbekende vorm ${q.vorm}`);
      if (!q.vraag || !q.hint || !q.uitleg) fouten.push(`${v}: vraag, hint of uitleg ontbreekt`);
      if (i && lijst[i - 1].vorm === q.vorm && q.vorm === 'mc') fouten.push(`${v}: twee keer meerkeuze achter elkaar`);
      if (q.vorm === 'mc' && !(Array.isArray(q.opties) && q.opties[q.goed] !== undefined && new Set(q.opties).size === q.opties.length)) fouten.push(`${v}: opties of goed klopt niet`);
      if (q.vorm === 'getal' && typeof q.goed !== 'number') fouten.push(`${v}: goed is geen getal`);
      if (q.vorm === 'tekst' && !(Array.isArray(q.goed) && q.goed.length)) fouten.push(`${v}: goed moet een lijst zijn`);
      if (q.vorm === 'koppel' && !(Array.isArray(q.paren) && q.paren.length >= 3 && new Set(q.paren.map(p => p[0])).size === q.paren.length && new Set(q.paren.map(p => p[1])).size === q.paren.length)) fouten.push(`${v}: paren niet uniek of te weinig`);
      if (q.vorm === 'volgorde' && !(Array.isArray(q.goed) && q.goed.length >= 3)) fouten.push(`${v}: volgorde te kort`);
      if (/hang/i.test(q.vraag + q.hint + q.uitleg)) fouten.push(`${v}: "hangen" (gebruik onthouden)`);
      if (/€\s?\d/.test(q.vraag + q.hint + q.uitleg + JSON.stringify(q.opties || '')) && vak !== 'rekenen') fouten.push(`${v}: bedrag`);
    });
  }
}
if (fouten.length) { console.log(fouten.join('\n')); process.exit(1); }
console.log('demovragen in orde: ' + Object.entries(ctx.DEMO_VRAGEN).map(([v, g]) => `${v} ${Object.keys(g).length}×4`).join(', '));
