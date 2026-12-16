// Voorleestest Begrijpend Lezen (VOORLEZEN-STANDAARD, thread 16).
// Loopt alle teksten en vragen langs zoals de stem ze voorleest (voorleesTekst/voorleesVraag uit bl.js)
// en zoekt: emoji, lege kop, aan elkaar geplakte woorden, nummer vast aan woord, dubbele zin,
// kapotte tekst, uitleg of gat-woord voorgelezen, keuze die al als tekstzin is voorgelezen.
// Nagekeken meldingen die geen fout zijn staan in tools/bl-voorlees-akkoord.json.
// Nieuwe melding = controle rood. Na nakijken: node tools/bl-voorleestest.js --akkoord
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.join(__dirname, '..', 'begrijpend-lezen') + '/';
const AK = path.join(__dirname, 'bl-voorlees-akkoord.json');
const ctx = { console, module: { exports: {} } }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(R + 'bl-teksten.js', 'utf8'), ctx);
if (fs.existsSync(R + 'bl-teksten-vo.js')) vm.runInContext(fs.readFileSync(R + 'bl-teksten-vo.js', 'utf8'), ctx);
const src = fs.readFileSync(R + 'bl.js', 'utf8');
const grab = n => { const i = src.indexOf('function ' + n + '('); if (i < 0) throw new Error('niet gevonden in bl.js: ' + n);
  let d = 0; for (let k = src.indexOf('{', i); ; k++) { if (src[k] == '{') d++; if (src[k] == '}' && --d == 0) return src.slice(i, k + 1); } };
vm.runInContext(grab('voorleesTekst') + '\n' + grab('voorleesVraag') + ';this.vT=voorleesTekst;this.vV=voorleesVraag;', ctx);
vm.runInContext("this.L={T:typeof BL_TEKSTEN!='undefined'?BL_TEKSTEN:[],M:typeof BL_MICRO!='undefined'?BL_MICRO:[],E:typeof BL_EXAMEN!='undefined'?BL_EXAMEN:[],B:typeof BL_BEGRIPPEN!='undefined'?BL_BEGRIPPEN:[]}", ctx);
const pic = /\p{Extended_Pictographic}/u, m = [];
const alle = []; for (const k of ['T', 'M', 'E']) ctx.L[k].forEach(t => alle.push([k, t]));
ctx.L.B.forEach(b => { (b.oefen ? [].concat(b.oefen) : []).forEach(t => t && t.al && alle.push(['B:' + b.id, t])); });
let nT = 0, nV = 0;
const meld = (id, soort, s) => m.push(id + ' | ' + soort + ' | ' + String(s));
for (const [k, t] of alle) { if (!t.al) continue;
  const qs = (t.vragen || t.v || []); nT++;
  const check = (st, id) => { st.forEach((s, i) => { s = String(s);
    if (pic.test(s)) meld(id, 'emoji', s);
    if (/(^|, ): /.test(s)) meld(id, 'lege kop', s);
    if (/[a-zà-ÿ][A-Z]/.test(s) && !/[A-Z]{2}/.test(s)) meld(id, 'geplakt?', s);
    if (/\d[A-Za-z]{2,}/.test(s) && !/\d+(e|ste|de)\b/.test(s)) meld(id, 'nummer vast?', s);
    if (i > 0 && s.trim() === String(st[i - 1]).trim()) meld(id, 'dubbel', s);
    if (/undefined|\[object/.test(s)) meld(id, 'kapot', s); }); };
  check(ctx.vT(t, {}), t.id);
  for (const q of qs) { nV++;
    let tv; try { tv = ctx.vT(t, q, null); } catch (e) { meld(t.id, 'fout tekst', e.message); continue; }
    check(tv, t.id);
    const vv = ctx.vV(q, null); check(vv, t.id);
    const vs = vv.join(' ');
    for (const f of ['uitleg', 'u', 'fb', 'waarom']) if (q[f] && typeof q[f] == 'string' && q[f].length > 15 && vs.includes(q[f])) meld(t.id, 'uitleg voorgelezen', q[f]);
    if (q.o) q.o.filter(o => o.goed || o.g || o.ok).forEach(o => { if (o.u && vs.includes(o.u)) meld(t.id, 'uitleg keuze voorgelezen', o.u); });
    if (q.vorm === 'gat' && q.woord && tv.join(' ').includes(q.woord) && !tv.join(' ').includes('leeg vakje')) meld(t.id, 'gat-woord voorgelezen', q.woord);
    if (q.vorm !== 'wn') vv.slice(1).forEach(s => { if (tv.includes(s) && s.length > 30) meld(t.id, 'keuze = tekstzin', s); });
  } }
const uniek = [...new Set(m)].sort();
if (process.argv.includes('--akkoord')) { fs.writeFileSync(AK, JSON.stringify(uniek, null, 1) + '\n'); console.log('akkoord-lijst geschreven:', uniek.length); process.exit(0); }
const ak = new Set(fs.existsSync(AK) ? JSON.parse(fs.readFileSync(AK, 'utf8')) : []);
const nieuw = uniek.filter(x => !ak.has(x));
console.log('Voorleestest BL: teksten', nT, 'vragen', nV, 'meldingen', uniek.length, 'nagekeken', uniek.length - nieuw.length, 'nieuw', nieuw.length);
nieuw.forEach(x => console.log('NIEUW: ' + x.slice(0, 240)));
if (nieuw.length) { console.log('Herstel de tekst, of kijk na en draai: node tools/bl-voorleestest.js --akkoord'); process.exit(1); }
