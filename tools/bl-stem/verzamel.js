// Begrijpend lezen op Niveau © 2026 Op Niveau. Verzamelt elke zin die de app kan voorlezen (teksten, toetsen, instaptoets,
// korte oefenteksten en vragen), precies zoals de app ze opknipt: voorleesTekst, voorleesVraag, voorleesZinnen en zinSleutel uit bl.js.
// Uitvoer: tools/bl-stem/zinnen.json  [{k: sleutel, t: zin, niv: laagste niveau waarop de zin voorkomt}]
// Gebruik: node tools/bl-stem/verzamel.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const MAP = path.join(__dirname, '..', '..', 'begrijpend-lezen');
const ctx = { window: {}, localStorage: { getItem: () => null, setItem: () => {} }, console, module: undefined };
vm.createContext(ctx);
for (const f of ['aoede.js', 'bl-teksten.js', 'bl-teksten-vo.js', 'bl.js']) vm.runInContext(fs.readFileSync(path.join(MAP, f), 'utf8'), ctx, { filename: f });
const uit = vm.runInContext(`(() => {
  const m = new Map();
  const voeg = (stukken, niv) => voorleesZinnen(stukken).forEach(z => { const k = zinSleutel(z), o = m.get(k); if (!o) m.set(k, { k, t: z, niv }); else if (niv < o.niv) o.niv = niv; });
  const bronnen = BL_TEKSTEN.map(t => ({ t, rij: t.vragen })).concat(BL_MICRO.map(t => ({ t, rij: [t.q] })))
    .concat(BL_EXAMEN.map(t => ({ t, rij: t.vragen })), BL_BEGRIPPEN.map(b => ({ t: b.oefen, rij: b.oefen.vragen })), (typeof BL_SAMENVAT !== 'undefined' ? BL_SAMENVAT : []).map(t => ({ t, rij: t.vragen })));   // oefenexamens, oefenteksten bij de examenbegrippen en Leer samenvatten
  for (const { t, rij } of bronnen) for (const q of rij) { voeg(voorleesTekst(t, q), t.niv); voeg(voorleesVraag(q), t.niv); }
  voeg(BL_ZEKER_VOORLEES, 1);   // Zeker of Twijfel
  if (typeof BL_EXAMEN_OPEN !== 'undefined') for (const t of BL_EXAMEN) for (const o of BL_EXAMEN_OPEN[t.id] || []) voeg([o.v], t.niv);   // open examenvragen
  return [...m.values()].sort((a, b) => a.niv - b.niv || a.t.localeCompare(b.t));
})()`, ctx);
const dubbel = new Map(); uit.forEach(z => { if (dubbel.has(z.k) && dubbel.get(z.k) !== z.t) throw new Error('Twee zinnen met dezelfde sleutel: ' + z.t); dubbel.set(z.k, z.t); });
fs.writeFileSync(path.join(__dirname, 'zinnen.json'), JSON.stringify(uit).replace(/\},\{/g, '},\n{') + '\n');
console.log(`${uit.length} zinnen, ${uit.reduce((a, z) => a + z.t.length, 0)} tekens`);
