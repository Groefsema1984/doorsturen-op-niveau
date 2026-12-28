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
      /* Laag 1 (grote ronde 22-12, herstel na keuring 16): elke sterkte in de vraag en op het etiket staat in de waardelijst. */
      if (o.domein !== 'basis') {
        if (!MR.SJ[id].algemeen) for (const x of sterkteFouten(o.tekst)) meld(id + ': ' + x);
        if (o.beeld && o.beeld.sterkte) for (const x of sterkteFouten(o.beeld.naam + ' ' + o.beeld.sterkte, true)) meld(id + ' (etiket): ' + x);
      }
      /* Keuring 16: hoogstens één kommakeuze (10 keer te groot of te klein) buiten basis, en het label F10 alleen bij een echte factor 10. */
      const tien = (w) => o.juist > 0 && w > 0 && (Math.abs(w / o.juist / 10 - 1) < 0.02 || Math.abs(o.juist / w / 10 - 1) < 0.02);
      if (o.domein !== 'basis' && o.opties.filter((x) => !x.goed && tien(x.w)).length > 1) meld(id + ': meer dan één kommakeuze');
      for (const x of o.opties) if (x.fout === 'F10' && !tien(x.w) && !/10 keer/.test(x.uitleg || '')) meld(id + ': label F10 bij ' + x.tekst + ', maar dat is geen factor 10');
      if (o.eenheid === 'bar') for (const x of o.opties) if (x.w > 300) meld(id + ': keuze ' + x.tekst + ' is meer dan 300 bar (panel 24)');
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
/* Zoek elke sterkte in een tekst en kijk die na tegen MR.MIDDELEN. Geeft een lijst met meldingen. */
function sterkteFouten(tekst, etiket) {
  const uit = [];
  const getal = (s) => parseFloat(s.replace(/\./g, '').replace(',', '.'));
  const kl = tekst.toLowerCase();
  const kandidaat = Object.values(MR.MIDDELEN).filter((m) => kl.includes(m.naam.split(' ')[0].toLowerCase()));
  const E = '(mg|IE|E|mmol|microgram)';
  let gezien = 0;
  const tab = (w, eh) => kandidaat.some((x) => x.eenheid === eh && (x.sterkte || []).includes(w));
  const perMl = (w, eh) => kandidaat.some((x) => x.eenheid === eh && [].concat(x.per_ml || []).some((c) => Math.abs(c - w) < 1e-9));
  let m;
  const reTab = /(?:tablet(?:ten)?|doosjes? met tabletten|doosje) van ([\d.,]+)(?: en van ([\d.,]+))? (mg|microgram)/g;
  while ((m = reTab.exec(tekst))) { gezien++; for (const w of [m[1], m[2]].filter(Boolean)) if (!tab(getal(w), m[3])) uit.push('sterkte "' + w + ' ' + m[3] + '" (tablet) staat niet in de waardelijst'); }
  const rePerTab = new RegExp('([\\d.,]+) ' + E + ' per tablet', 'g');
  while ((m = rePerTab.exec(tekst))) { gezien++; if (!tab(getal(m[1]), m[2])) uit.push('sterkte "' + m[0] + '" staat niet in de waardelijst'); }
  const rePerMl = new RegExp('([\\d.,]+) ?' + E + ' ?(?:/|per) ?ml', 'g');
  while ((m = rePerMl.exec(tekst))) { gezien++; if (!perMl(getal(m[1]), m[2])) uit.push('sterkte "' + m[0] + '" staat niet in de waardelijst'); }
  const reIn = new RegExp('([\\d.,]+) ' + E + ' [a-zA-Z ()]*?in (\\d+) ml', 'g');
  while ((m = reIn.exec(tekst))) { gezien++; if (!perMl(getal(m[1]) / +m[3], m[2])) uit.push('mengsel "' + m[0] + '" staat niet in de waardelijst'); }
  const reSpuit = new RegExp('spuit van (\\d+) ml zit ([\\d.,]+) ' + E, 'g');
  while ((m = reSpuit.exec(tekst))) { gezien++; if (!perMl(getal(m[2]) / +m[1], m[3])) uit.push('mengsel "' + m[0] + '" staat niet in de waardelijst'); }
  if (etiket && !gezien) uit.push('etiket zonder herkenbare sterkte: "' + tekst + '"');
  return uit;
}
/* Negatieve test: een bewust foute sterkte moet altijd een melding geven, anders kijkt laag 1 niets na. */
for (const fout of ['Paracetamoldrank 25 mg/ml.', 'Kaliumchloride 3 mmol/ml.', 'Enoxaparine 7 mg/ml.', 'Heparine 4000 IE/ml.', 'Levothyroxine: doosjes met tabletten van 25 en van 60 microgram.', 'In een spuit zit 20.000 IE heparine in 50 ml.', 'In een spuit van 50 ml zit 60 E kortwerkende insuline (1 E per ml).'])
  if (!sterkteFouten(fout).length) meld('laag 1 ziet de foute sterkte in "' + fout + '" niet');
/* Herkeuring 16 (22-12): ook in alle teksten, ondertitels en filmteksten geen "in één keer" over de toets zonder "als je goed oefent". */
/* Herkeuring 16 r3: hoofdletters, HTML-entities en zinnen over een regeleinde tellen ook mee. */
function beloften(ruw) {
  const ent = { eacute: 'é', Eacute: 'É', euml: 'ë', nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };
  const tekst = ruw.replace(/^\d{2}:\d{2}[\d:.]* --> .*$/gm, ' ').replace(/^WEBVTT.*$/m, ' ').replace(/^\d+\s*$/gm, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&([a-z]+);/gi, (m, n) => ent[n] || m).replace(/\\u00e9/gi, 'é').replace(/\s+/g, ' ');
  return tekst.split(/(?<=[.!?])\s+/).filter((zin) => /in (één|een|1) ?(keer|x)\b/i.test(zin) && /toets|haal|halen|slaag|slagen|geslaagd/i.test(zin) && !/als je goed oefent/i.test(zin));
}
for (const fout of ['<h1>In &eacute;&eacute;n keer je toets halen.</h1>', 'Haal je toets\nmedisch rekenen in één keer.', 'Haal je toets in &#233;&#233;n keer!', 'Haal je toets in 1x.', 'Zo ga je in één keer slagen.', 'WEBVTT\n\n1\n00:00:01.000 --> 00:00:03.000\nHaal je toets\n\n2\n00:00:03.000 --> 00:00:05.000\nin één keer.'])
  if (!beloften(fout).length) meld('belofte-controle ziet "' + fout + '" niet');
if (beloften('Haal je toets in één keer, als je goed oefent.').length) meld('belofte-controle keurt een goede zin af');
for (const f of fs.readdirSync('medisch', { recursive: true }).filter((x) => /\.(html|js|vtt)$/.test(x))) {
  for (const zin of beloften(fs.readFileSync('medisch/' + f, 'utf8'))) meld('medisch/' + f + ': belofte "in één keer" zonder "als je goed oefent": ' + zin.trim().slice(0, 100));
}
/* Keuring 16 (22-12): geen belofte zonder voorwaarde, en elk filmpje heeft ondertiteling (WCAG 1.2.2). */
for (const f of ['medisch/index.html', 'medisch/uitleg/index.html', 'medisch/oefenen/index.html']) {
  const h = fs.readFileSync(f, 'utf8');
  for (const kop of h.match(/<h1[^>]*>[\s\S]*?<\/h1>/g) || []) if (/in één keer/.test(kop) && !/als je goed oefent/.test(kop)) meld(f + ': kop belooft "in één keer" zonder "als je goed oefent"');
  for (const v of h.match(/<video[\s\S]*?<\/video>/g) || []) {
    const tr = /<track kind="captions"[^>]*src="([^"]+)"/.exec(v);
    if (!tr) { meld(f + ': filmpje zonder ondertitelspoor'); continue; }
    const pad = require('path').join(require('path').dirname(f), tr[1]);
    if (!fs.existsSync(pad) || !/^WEBVTT/.test(fs.readFileSync(pad, 'utf8'))) meld(f + ': ondertitelbestand ' + tr[1] + ' ontbreekt of is geen WebVTT');
  }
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
/* Keuring 28-12: getypte breuken. */
for (const [in_, uit] of [['1/2', 0.5], ['½', 0.5], ['1 1/2', 1.5], ['2 1/2 tablet', 2.5], ['anderhalve tablet', 1.5], ['anderhalf', 1.5], ['een halve', 0.5], ['12,5 ml', 12.5], ['5 mg/ml', 5], ['1.000', 1000], ['1/0', null]])
  if (MR.leesGetal(in_, 'ml') !== uit) meld('leesGetal("' + in_ + '") geeft ' + MR.leesGetal(in_, 'ml') + ' in plaats van ' + uit);
if (fouten) { console.error(fouten + ' fout(en) gevonden.'); process.exit(1); }
console.log('Medisch rekenen: alle controles groen (' + Object.keys(telling).length + ' sjabloon-routes × 2000 opgaven).');
