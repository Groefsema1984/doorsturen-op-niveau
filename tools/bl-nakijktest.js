#!/usr/bin/env node
// Nakijken: hetzelfde goede woord op een andere plek telt ook (woordklik), binnen de alinea of zin die de vraag noemt;
// schema met wissel: twee vakken mogen om. Draait zonder browser.
const fs = require('fs'), path = require('path'), vm = require('vm');
const bron = fs.readFileSync(path.join(__dirname, '..', 'begrijpend-lezen', 'bl.js'), 'utf8');
const pak = naam => { const i = bron.indexOf('function ' + naam + '('); let d = 0, j = bron.indexOf('{', i);
  for (; j < bron.length; j++) { if (bron[j] === '{') d++; else if (bron[j] === '}' && --d === 0) break } return bron.slice(i, j + 1) };
const regel = naam => bron.split('\n').find(r => r.startsWith('const ' + naam + ' ='));
const ctx = {}; vm.createContext(ctx);
vm.runInContext([regel('normWoord'), regel('isRij'), pak('isGoed'), pak('woordElders'), 'this.normWoord = normWoord; this.isGoed = isGoed;'].join('\n'), ctx);
let fout = 0; const ok = (b, t) => { console.log((b ? 'ok   ' : 'FOUT ') + t); if (!b) fout++ };
const w = (v, okk) => ({ vorm: 'klik', doel: 'woord', v, ok: okk });
const k = (a, z, woord) => ({ a, z, w: ctx.normWoord(woord) });
const q1 = w('Wie heeft een nieuwe tas? Klik op de naam.', [[0, 0, 'Noor']]);
ok(ctx.isGoed(q1, k(0, 0, 'Noor')), 'zelfde plek goed');
ok(ctx.isGoed(q1, k(2, 1, 'Noor')), 'zelfde woord elders goed');
ok(!ctx.isGoed(q1, k(0, 0, 'tas')), 'ander woord fout');
const q2 = w('Klik in alinea 2 op het woord dat een tegenstelling aangeeft.', [[1, 3, 'maar']]);
ok(ctx.isGoed(q2, k(1, 0, 'maar')), 'genoemde alinea, andere zin goed');
ok(!ctx.isGoed(q2, k(3, 0, 'maar')), 'andere alinea fout');
const q3 = w('Klik in de laatste zin op het woord dat zegt: vooral dan.', [[2, 4, 'vooral']]);
ok(!ctx.isGoed(q3, k(2, 1, 'vooral')), 'genoemde zin: andere zin fout');
ok(ctx.isGoed(q3, k(2, 4, 'Vooral')), 'genoemde zin: zelfde zin goed');
const s = { vorm: 'schema', vakken: ['P', 'O', 'O1', 'O2'], wissel: [2, 3] };
ok(ctx.isGoed(s, [0, 1, 2, 3]) && ctx.isGoed(s, [0, 1, 3, 2]), 'schema met wissel: beide volgordes goed');
ok(!ctx.isGoed(s, [1, 0, 2, 3]), 'schema met wissel: rest blijft streng');
ok(!ctx.isGoed({ vorm: 'schema', vakken: s.vakken }, [0, 1, 3, 2]), 'schema zonder wissel: volgorde telt');
if (fout) process.exit(1); console.log('Nakijken klopt');
