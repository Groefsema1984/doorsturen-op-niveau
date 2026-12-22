#!/usr/bin/env node
/* Medisch Rekenen op Niveau: automatische controle (lagen 2 tot 5, zie medisch/KWALITEIT-MEDISCH in project-files).
 * Maakt per sjabloon en route 2000 opgaven en faalt bij:
 *  - drie rekenroutes die niet hetzelfde antwoord geven (laag 3);
 *  - een opgave die niet te maken is binnen de grenzen (laag 2);
 *  - geen precies één goed antwoord, dubbele opties, of een fout antwoord zonder denkfout-label (laag 4);
 *  - een middel dat niet in de waardelijst staat, of een sterkte die niet klopt (laag 1);
 *  - afspraken die ontbreken in de vraag (druppelfactor, afronden, restdruk) (laag 5);
 *  - het woord "hangen" in een tekst. */
'use strict';
const fs = require('fs');
const MR = require('../medisch/mr-vragen.js');
let fouten = 0; const meld = (m) => { fouten++; if (fouten < 40 || process.env.ALLES) console.error('FOUT ' + m); };
function zaad(s) { return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
const telling = {}, vul = {};
for (const id of Object.keys(MR.SJ)) {
  const sj = MR.SJ[id];
  for (const route of sj.routes) {
    const r = zaad(id.length * 977 + route * 31 + 7);
    for (let i = 0; i < 2000; i++) {
      const o = MR.maak(id, route, r);
      if (!o) { meld(id + ' route ' + route + ': geen opgave binnen de grenzen'); break; }
      const [a, b, c] = o.routes;
      if (!MR.gelijk(a, b) || !MR.gelijk(a, c)) meld(id + ': routes verschillen (' + o.routes.join(' / ') + ') in "' + o.tekst + '"');
      const goed = o.opties.filter((x) => x.goed);
      if (goed.length !== 1) meld(id + ': niet precies één goed antwoord');
      if (o.opties.length !== 4) meld(id + ': geen vier opties');
      const teksten = new Set(o.opties.map((x) => x.tekst));
      if (teksten.size !== o.opties.length) meld(id + ': dubbele opties ' + [...teksten].join(' | ') + ' in "' + o.tekst + '"');
      for (const x of o.opties) {
        if (!x.goed && !MR.FOUTEN[x.fout]) meld(id + ': fout antwoord zonder denkfout-label');
        if (!x.goed && !(x.uitleg && x.uitleg.length > 20)) meld(id + ': fout antwoord zonder eigen uitleg');
        if (!x.goed && MR.gelijk(x.w, o.juist)) meld(id + ': afleider gelijk aan het antwoord');
        if (!x.goed && x.w <= 0 && o.domein !== 'vocht' && !/balans/.test(o.tekst)) meld(id + ': afleider nul of negatief in "' + o.tekst + '"');
      }
      /* Kindcasussen (checkronde 16, 21-12): alleen hbo-v, gewicht 10 tot 40 kg, hele druppels. */
      if (/\bkind\b/i.test(o.tekst) && route !== 3) meld(id + ': kindcasus buiten route hbo-v');
      const kg = /kind van (\d+) kg/i.exec(o.tekst); if (kg && (+kg[1] < 10 || +kg[1] > 40)) meld(id + ': kind van ' + kg[1] + ' kg buiten 10 tot 40 kg');
      if (/\bkind\b/i.test(o.tekst) && /mg|ml/.test(o.eenheid) && !/kind van \d+ kg/i.test(o.tekst) && !/per kg/.test(o.tekst)) meld(id + ': kindcasus zonder gewicht');
      if (/druppel/.test(o.eenheid)) for (const x of o.opties) if (Math.abs(x.w - Math.round(x.w)) > 1e-9) meld(id + ': deeldruppels in keuze ' + x.tekst);
      if (/druppel/.test(o.eenheid) && !/1 ml = (18|20) druppels/.test(o.tekst)) meld(id + ': druppelfactor staat niet in de vraag');
      if (/Rond|afgerond/.test(o.stappen.join(' ')) || ['TR01', 'IN01', 'GA03', 'IN08'].includes(id)) { if (!/Rond .*af/.test(o.tekst)) meld(id + ': afronding staat niet in de vraag'); }
      if (o.domein === 'gassen' && !/restdruk/.test(o.tekst)) meld(id + ': restdruk staat niet in de vraag');
      const allesTekst = o.tekst + ' ' + o.stappen.join(' ') + ' ' + o.opties.map((x) => x.tekst).join(' ');
      if (/\d\.\d{1,2}(?!\d)|\d\.\d{4,}/.test(allesTekst)) meld(id + ': decimale punt in plaats van komma in "' + allesTekst.slice(0, 120) + '"');
      if (/hang/i.test(o.tekst + o.stappen.join(' ') + o.opties.map((x) => x.uitleg || '').join(' '))) meld(id + ': verboden woord');
      if (o.middel && !Object.values(MR.MIDDELEN).some((m) => m.naam === o.middel)) meld(id + ': middel ' + o.middel + ' staat niet in de waardelijst');
      /* Laag 1, grote ronde 22-12: elke sterkte in de vraag moet in de waardelijst staan (tablet, per ml, mengsel in een spuit). */
      if (o.domein !== 'basis') {
        const getal = (s) => parseFloat(s.replace(/\./g, '').replace(',', '.'));
        const kl = o.tekst.toLowerCase();
        const kandidaat = Object.values(MR.MIDDELEN).filter((m) => kl.includes(m.naam.split(' ')[0].toLowerCase()));
        const re = /tablet(?:ten)? van ([\d.,]+) (mg|microgram)|([\d.,]+) (mg|IE|E|mmol|microgram) (?:per|\/) ?ml|([\d.,]+) (mg|IE|E) [a-z ()]*?in (\d+) ml/g;
        let m;
        while ((m = re.exec(o.tekst))) {
          let ok;
          if (m[1]) ok = kandidaat.some((x) => x.eenheid === m[2] && (x.sterkte || []).includes(getal(m[1])));
          else if (m[3]) ok = kandidaat.some((x) => x.eenheid === m[4] && [].concat(x.per_ml || []).includes(getal(m[3])));
          else ok = kandidaat.some((x) => x.eenheid === m[6] && [].concat(x.per_ml || []).some((c) => Math.abs(c - getal(m[5]) / +m[7]) < 1e-9));
          if (!ok) meld(id + ': sterkte "' + m[0] + '" staat niet in de waardelijst');
        }
      }
      if (o.eenheid === 'tabletten' && (o.juist < 0.5 || o.juist > (id === 'VM02' ? 8 : 3) || o.juist * 2 !== Math.round(o.juist * 2))) meld(id + ': aantal tabletten ' + o.juist);
      if (o.eenheid === 'tabletten' && o.juist % 1 && !/mag je deze tablet halveren/.test(o.tekst)) meld(id + ': halve tablet zonder dat de vraag zegt dat halveren mag');
      telling[id + '/' + route] = (telling[id + '/' + route] || 0) + 1;
      if (o.opties.some((x) => x.vul)) vul[id + '/' + route] = (vul[id + '/' + route] || 0) + 1;
    }
  }
}
for (const k of Object.keys(vul)) if (vul[k] > 0.02 * telling[k]) meld(k + ': ' + vul[k] + ' van ' + telling[k] + ' opgaven hebben een opvul-afleider zonder echte denkfout (max 2%)');
/* Geen absurde afleiders en geen vaste plek van het goede antwoord. */
for (const id of Object.keys(MR.SJ)) for (const route of MR.SJ[id].routes) for (let k = 0; k < 300; k++) {
  const o = MR.maak(id, route); if (MR.SJ[id].domein === 'basis') continue;
  const j = o.opties.find((x) => x.goed).w;
  for (const x of o.opties) if (!x.goed && j > 0 && x.w > 0 && Math.max(x.w / j, j / x.w) > 60) { meld(id + '/' + route + ': afleider ' + x.tekst + ' ligt meer dan 60 keer van het antwoord'); break; }
  if (/^tabletten( per dag)?$/.test(o.eenheid) && o.opties.some((x) => x.w * 2 !== Math.round(x.w * 2))) meld(id + '/' + route + ': afleider met een deel van een tablet dat niet kan');
}
const plek = [0, 0, 0, 0]; let nPlek = 0;
for (const id of Object.keys(MR.SJ)) for (const route of MR.SJ[id].routes) for (let k = 0; k < 100; k++) {
  const o = MR.maak(id, route); if (o.eenheid === 'tijd') continue;
  const s = o.opties.map((x) => x.w).sort((a, b) => a - b); plek[s.indexOf(o.juist)]++; nPlek++;
}
if (Math.max(...plek) / nPlek > 0.45) meld('het goede antwoord staat te vaak op dezelfde plek in grootte (' + plek.map((x) => Math.round(x / nPlek * 100) + '%').join(' ') + ')');
for (const f of fs.readdirSync('medisch', { recursive: true })) if (/\.(html|js)$/.test(f) && /\bhang/i.test(fs.readFileSync('medisch/' + f, 'utf8'))) meld('medisch/' + f + ': verboden woord');
for (const route of MR.ROUTES) {
  const ids = MR.sjablonenVoor(route.id);
  const dom = new Set(ids.map((id) => MR.SJ[id].domein));
  console.log('Route ' + route.naam + ': ' + ids.length + ' sjablonen, ' + dom.size + ' domeinen');
}
if (fouten) { console.error(fouten + ' fout(en) gevonden.'); process.exit(1); }
console.log('Medisch rekenen: alle controles groen (' + Object.keys(telling).length + ' sjabloon-routes × 2000 opgaven).');
