// Test: bij oefenen komen er nooit drie meerkeuzevragen achter elkaar (vaste regel), op elk niveau en in elk onderdeel.
// Draait de echte kiesVolgende() uit pabo/toelating.js met dezelfde vragenbestanden als de pagina.
const fs = require('fs'); const src = fs.readFileSync('pabo/toelating.js', 'utf8');
const opNiv = src.match(/function opNiv\(q, n\) \{[^\n]*\}/)[0];
const kies = src.match(/function kiesVolgende\(\) \{[\s\S]*?\n  \}/)[0];
let fout = 0;
for (const vak of ['aardrijkskunde', 'geschiedenis', 'natuur-en-techniek']) {
  global.window = {}; for (const f of ['', '-beeld', '-n3']) if (fs.existsSync(`pabo/tt-${vak}${f}.js`)) new Function('window', fs.readFileSync(`pabo/tt-${vak}${f}.js`, 'utf8'))(global.window);
  const T = window.TT; const groepVan = ld => ld.split('.').slice(0, 2).join('.'); T.vragen.forEach((q, i) => { q.nr = i; q.groep = groepVan(q.ld); });
  const vanGroep = id => T.vragen.filter(q => q.groep === id); const schud = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let rondes = 0, slecht = 0; const waar = new Set();
  for (const g of T.groepen) for (const n of [1, 2, 3]) for (let r = 0; r < 200; r++) {
    const ctx = { S: { ids: [g.id], n: 0, gehad: new Set(), tw: new Set(), vorige: [] } };
    const run = new Function('ctx', 'vanGroep', 'schud', 'n0', `let S = ctx.S; const lees = () => ({ g: { ['${g.id}']: { niv: n0, fout: [] } } }); const niv = () => n0; const maak = q => q; ${opNiv} ${kies} return kiesVolgende;`)(ctx, vanGroep, schud, n);
    const soorten = []; for (let k = 0; k < 10; k++) { soorten.push(run().soort); ctx.S.n++; }
    rondes++; if (soorten.join(',').replace(/mc,mc,mc/, 'X').includes('X')) { slecht++; waar.add(`${g.id} niveau ${n}`); }
  }
  if (slecht) { fout++; console.log(`FOUT: ${vak}: ${slecht} van ${rondes} oefenrondes hebben drie meerkeuzevragen achter elkaar (${[...waar].join(', ')})`); }
  else console.log(`${vak}: ${rondes} oefenrondes, nooit drie meerkeuzevragen achter elkaar`);
}
if (fout) process.exitCode = 1;
