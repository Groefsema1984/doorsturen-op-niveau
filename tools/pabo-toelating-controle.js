#!/usr/bin/env node
// Controle van de vragenbanken voor de toelatingstoetsen van Pabo op Niveau (pabo/tt-*.js).
// Controleert per vak: elk leerdoel bestaat en heeft vragen, meerkeuzevragen hebben 4 verschillende antwoorden,
// elke vraag heeft uitleg, figuren bestaan en hebben een alt-tekst, geen dubbele vragen, en er zijn genoeg meerkeuzevragen voor de instaptoets en de proeftoets (60).
'use strict';
const path = require('path'), fs = require('fs');
let fouten = 0;
const fout = m => { console.log('FOUT: ' + m); fouten++; };
for (const vak of ['aardrijkskunde', 'geschiedenis', 'natuur-en-techniek']) {
  global.window = {};
  delete require.cache[require.resolve(path.resolve('pabo/tt-' + vak + '.js'))];
  require(path.resolve('pabo/tt-' + vak + '.js'));
  // Vragen bij een echte afbeelding (pabo/tt-<vak>-beeld.js) komen achteraan in de vragenbank.
  const beeldBestand = path.resolve('pabo/tt-' + vak + '-beeld.js');
  if (fs.existsSync(beeldBestand)) { delete require.cache[require.resolve(beeldBestand)]; require(beeldBestand); }
  // Extra vragen op niveau 3 (pabo/tt-<vak>-n3.js), na de beeldvragen.
  const n3Bestand = path.resolve('pabo/tt-' + vak + '-n3.js');
  if (fs.existsSync(n3Bestand)) { delete require.cache[require.resolve(n3Bestand)]; require(n3Bestand); }
  const fuBestand = path.resolve('pabo/tt-' + vak + '-fu.js');
  if (!fs.existsSync(fuBestand)) fout(`${vak}: pabo/tt-${vak}-fu.js (uitleg per foute keuze) ontbreekt`);
  else { delete require.cache[require.resolve(fuBestand)]; require(fuBestand); }
  const T = window.TT, groep = ld => ld.split('.').slice(0, 2).join('.');
  (T.beeldMis || []).forEach(m => fout(`${vak}: afbeelding bij een vraag die niet (meer) bestaat: ${m}`));
  const ids = new Set(T.groepen.map(g => g.id)), gezien = new Set(), tel = {};
  T.vragen.forEach((q, i) => {
    const w = `${vak} vraag ${i + 1} (${q.ld})`;
    if (!T.doelen[q.ld]) fout(`${w}: onbekend leerdoel`);
    if (!ids.has(groep(q.ld))) fout(`${w}: onbekende groep`);
    if (!q.v || !q.uitleg) fout(`${w}: vraag of uitleg ontbreekt`);
    const sleutel = JSON.stringify([q.v, q.ctx, q.bron, q.stellingen, q.items, q.fig && q.fig.id, q.tabel, q.beeld && q.beeld.id]);
    if (q.fig && (!q.fig.alt || !fs.existsSync(path.resolve('pabo/fig/' + q.fig.id + '.svg')))) fout(`${w}: figuur ${q.fig.id} ontbreekt of heeft geen alt-tekst (draai node tools/pabo-fig/maak.js)`);
    if (q.beeld && (!q.beeld.alt || !q.beeld.bron || !/(Publiek domein|CC0|CC BY)/.test(q.beeld.bron) || !fs.existsSync(path.resolve('pabo/beeld/' + q.beeld.id + '.jpg')))) fout(`${w}: afbeelding ${q.beeld.id} ontbreekt, of mist alt-tekst of bron met licentie`);
    if (gezien.has(sleutel)) fout(`${w}: dubbele vraag`); gezien.add(sleutel);
    if (q.soort === 'mc') {
      if (![3, 4].includes(q.opties.length) || new Set(q.opties).size !== q.opties.length) fout(`${w}: meerkeuze moet 3 of 4 verschillende antwoorden hebben (drie- of vierkeuze, zoals in de toets)`);
      if (q.vast ? !q.opties.includes(q.goed) : q.opties[0] !== q.goed) fout(`${w}: ${q.vast ? 'goede antwoord staat niet bij de opties' : 'eerste antwoord moet het goede zijn'}`);
    } else if (q.soort === 'volgorde') { if (!(q.items.length >= 3)) fout(`${w}: volgorde te kort`); }
    else if (q.soort === 'jo') { if (!q.stellingen.length || q.stellingen.some(s => typeof s[1] !== 'boolean')) fout(`${w}: stellingen fout`); }
    else fout(`${w}: onbekende soort ${q.soort}`);
    const g = groep(q.ld); tel[g] = tel[g] || { mc: 0, alle: 0 }; tel[g].alle++; if (q.soort === 'mc') tel[g].mc++;
  });
  for (const d of Object.keys(T.doelen)) if (!T.vragen.some(q => q.ld === d)) fout(`${vak}: leerdoel ${d} heeft geen vragen`);
  const som = o => Object.values(o).reduce((a, b) => a + b, 0);
  if (som(T.proef) !== 60) fout(`${vak}: proeftoets heeft ${som(T.proef)} vragen in plaats van 60`);
  if (som(T.instap) !== 20) fout(`${vak}: instaptoets heeft ${som(T.instap)} vragen in plaats van 20`);
  for (const g of T.groepen) {
    const t = tel[g.id] || { mc: 0, alle: 0 };
    if (t.mc < (T.proef[g.id] || 0)) fout(`${vak} ${g.id}: ${t.mc} meerkeuzevragen, proeftoets vraagt er ${T.proef[g.id]}`);
    if (t.alle < (T.instap[g.id] || 0)) fout(`${vak} ${g.id}: te weinig vragen voor de instaptoets`);
    if (t.alle < 5) fout(`${vak} ${g.id}: minder dan 5 vragen om te oefenen`);
  }
  // Uitleg per foute keuze: elke sleutel moet een echte foute keuze zijn, en alle niveau 2- en 3-vragen hebben er een.
  // Net als in de echte toets heeft minstens de helft van de vragen een bron (tekst, kaart, grafiek of tabel).
  if (window.TT_TWFOUT) fout(`${vak}: tweelingpaar vindt niet precies één vraag per stukje tekst: ${window.TT_TWFOUT.join(' || ')}`);
  if (window.TT_BRONFOUT) fout(`${vak}: bron hoort bij een vraag die niet (meer) bestaat: ${window.TT_BRONFOUT.join(' | ')}`);
  const metBron = T.vragen.filter(q => q.bron || q.fig || q.tabel).length;
  if (metBron * 2 < T.vragen.length) fout(`${vak}: maar ${metBron} van ${T.vragen.length} vragen hebben een bron; dat moet minstens de helft zijn`);
  // Feiten die kunnen verouderen (kwaliteitsnorm A2): zulke vragen hebben een bron met controledatum, en die datum is niet verlopen.
  // Verzonnen landen in een tabel (goed antwoord begint met "Land K") zijn geen echt feit.
  const VEROUDERT = /sinds 20\d\d|(grootste|drukste)[^.]{0,40}(van de wereld|van Europa|van Duitsland)|meeste (inwoners|moslims)|miljoen inwoners|miljard|lid van de Europese Unie|inkomen per inwoner/i;
  const nu = new Date().toISOString().slice(0, 7);
  T.vragen.forEach(q => {
    const tekst = [q.v, q.goed, q.uitleg].join(' ');
    if (q.feit) { if (!q.feit.bron || !/^\d{4}-\d{2}$/.test(q.feit.gecheckt) || !/^\d{4}-\d{2}$/.test(q.feit.tot)) fout(`${vak}: feit zonder bron of datum: ${q.v}`); else if (q.feit.tot < nu) fout(`${vak}: feit verlopen (${q.feit.tot}), opnieuw nakijken: ${q.v}`); }
    else if (VEROUDERT.test(tekst) && !/^Land [A-Z]\b/.test(q.goed)) fout(`${vak}: feit kan verouderen, zet bron en datum in FEITEN: ${q.v}`);
  });
  // Leesnorm voor volwassenen (kwaliteitsnorm A4): hooguit 25 woorden per zin in vraag, keuzes, bron, situatie en uitleg.
  const zinnen = t => String(t).replace(/(\d)\.(\d)/g, '$1$2').split(/(?<=[.!?])\s+(?=[A-Z“"‘'(0-9])/);
  const zinWoorden = z => z.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length;
  T.vragen.forEach(q => [q.v, q.uitleg, q.bron, q.ctx, q.hint, ...(q.opties || []), ...Object.values(q.fu || {})].filter(Boolean).forEach(t => zinnen(t).forEach(z => {
    if (zinWoorden(z) > 25) fout(`${vak}: zin van ${zinWoorden(z)} woorden (hooguit 25): ${z.slice(0, 80)}`);
  })));
  // Bij elk beeld staat de bron en de licentie (kwaliteitsnorm A9), als <desc> in de SVG.
  for (const id of new Set(T.vragen.filter(q => q.fig).map(q => q.fig.id))) {
    const f = path.resolve('pabo/fig/' + id + '.svg');
    if (!fs.existsSync(f)) fout(`${vak}: figuur ${id}.svg ontbreekt`);
    else if (!/<desc>[^<]*rechten voorbehouden[^<]*<\/desc>/.test(fs.readFileSync(f, 'utf8'))) fout(`${vak}: figuur ${id}.svg heeft geen regel met bron en licentie (<desc>)`);
  }
  const fuNodig = T.vragen.filter(q => q.soort === 'mc' && (!q.vast || q.combi));
  T.vragen.forEach((q, i) => { if (q.fu) for (const k of Object.keys(q.fu)) if (k === q.goed || !q.opties.includes(k) || !q.fu[k]) fout(`${vak} vraag ${i + 1}: uitleg bij foute keuze "${k}" hoort niet bij een foute keuze`); });
  const fuKlaar = fuNodig.filter(q => q.fu && q.opties.every(o => o === q.goed || q.fu[o])).length;
  if (fuKlaar < fuNodig.length) fout(`${vak}: ${fuNodig.length - fuKlaar} meerkeuzevragen missen uitleg bij een foute keuze`);
  const alleMc = T.vragen.filter(q => q.soort === 'mc' && !q.vast), fuAlle = alleMc.filter(q => q.fu).length;
  // Verboden woord (vaste regel): nergens "hangen", ook niet als deel van een woord.
  const tekst = fs.readFileSync(path.resolve('pabo/tt-' + vak + '.js'), 'utf8') + (fs.existsSync(fuBestand) ? fs.readFileSync(fuBestand, 'utf8') : '') + (fs.existsSync(beeldBestand) ? fs.readFileSync(beeldBestand, 'utf8') : '');
  if (/hang(en|t|end)\b|hing|gehangen|ophang/i.test(tekst)) fout(`${vak}: het woord "hangen" (of een vorm ervan) komt voor; gebruik een ander woord`);
  // Tweelingen: vragen die bijna hetzelfde vragen (veel dezelfde woorden, of hetzelfde antwoord met veel overlap) moeten
  // dezelfde tweelingcode (q.tw) hebben, zodat ze nooit samen in één oefenronde of toets komen. Vragen bij dezelfde bron
  // of bij verschillende figuren tellen niet mee.
  const STOP = new Set('welke welk wat hoe heet waarom waar wanneer zijn het een de van in op met door voor naar als bij dat die dit deze is wordt worden je ze zij hij er ook niet maar wel en of om uit aan tot dan nog meer veel kan kun moet zo was waren had hadden werd werden twee uitspraak uitspraken gedaan juist onjuist stellingen deze'.split(' '));
  // alleen echte woorden: geen getallen (000, 1900) en geen stopwoorden, anders lijken losse stellingen op elkaar
  const woorden = t => new Set(String(t || '').toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g, ' ').split(/\s+/).filter(x => x.length >= 3 && !/\d/.test(x) && !STOP.has(x)));
  const jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
  const tekstVan = q => q.soort === 'mc' ? [q.ctx, q.v, typeof q.bron === 'string' ? q.bron : ''].join(' ') : (q.stellingen || []).map(x => x[0]).concat(q.items || []).join(' ');
  const W = T.vragen.map(q => woorden(tekstVan(q)));
  // Losse stellingen (keuring 22-12): een stelling uit een juist/onjuist-vraag mag niet bijna gelijk zijn aan een stelling,
  // een uitspraak of een vraag met antwoord van een andere vraag. Anders verklapt de ene vraag de andere.
  const delen = q => q.soort === 'jo' ? q.stellingen.map(x => x[0])
    : q.combi ? (String(q.v).match(/Uitspraak \d: [^.]*\./g) || []).map(x => x.replace(/^Uitspraak \d: /, ''))
    : q.soort === 'mc' ? [q.v + ' ' + q.opties[0]] : [];
  const stellingTweelingen = vragen => {
    const D = vragen.map(q => delen(q).map(woorden).filter(w => w.size >= 3)), uit = [];
    for (let i = 0; i < vragen.length; i++) if (vragen[i].soort === 'jo') for (let j = 0; j < vragen.length; j++) {
      const a = vragen[i], b = vragen[j];
      if (i === j || (a.tw && a.tw === b.tw)) continue;
      for (const x of D[i]) for (const y of D[j]) if (jac(x, y) >= 0.6) uit.push([i, j, [...x].join(' ')]);
    }
    return uit;
  };
  // zelftest: een bewust gemaakte tweeling moet gevonden worden, anders kan deze controle niets melden
  const proef = [{ soort: 'jo', stellingen: [['De Rijn stroomt via Duitsland Nederland binnen bij Lobith.', true]] },
    { soort: 'mc', v: 'Waar stroomt de Rijn Nederland binnen vanuit Duitsland?', opties: ['Bij Lobith'] }];
  if (!stellingTweelingen(proef).length) fout(`${vak}: de controle op losse stellingen vindt een bewust gemaakte tweeling niet`);
  for (const [i, j, w] of stellingTweelingen(T.vragen)) fout(`${vak}: een stelling van vraag ${i + 1} is bijna gelijk aan vraag ${j + 1} (${w}); vervang de stelling of geef ze dezelfde tweelingcode`);
  // tweelinggroepen klein houden: een grote groep haalt in een onderdeel te veel vragen tegelijk weg
  const grootte = {}; T.vragen.forEach(q => { if (q.tw) grootte[q.tw] = (grootte[q.tw] || 0) + 1; });
  for (const [c, n] of Object.entries(grootte)) if (n > 4) fout(`${vak}: tweelingcode ${c} heeft ${n} vragen (hooguit 4)`);
  for (const q of T.vragen) if (q.tw && T.vragen.filter(x => x.tw === q.tw).length < 2) fout(`${vak}: tweelingcode ${q.tw} hoort bij maar één vraag`);
  for (let i = 0; i < T.vragen.length; i++) for (let j = i + 1; j < T.vragen.length; j++) {
    const a = T.vragen[i], b = T.vragen[j];
    if (a.tw && a.tw === b.tw) continue;
    if (a.bron && a.bron === b.bron) continue;
    if (a.fig && b.fig && a.fig.id !== b.fig.id) continue;
    if (a.tabel && b.tabel && JSON.stringify(a.tabel) === JSON.stringify(b.tabel) && a.v !== b.v) continue;
    const s = jac(W[i], W[j]), zelfde = a.soort === 'mc' && b.soort === 'mc' && String(a.goed).toLowerCase() === String(b.goed).toLowerCase();
    if (s >= 0.6 || (zelfde && s >= 0.35)) fout(`${vak}: vraag ${i + 1} en ${j + 1} lijken een tweeling (${a.v} | ${b.v}); geef ze dezelfde tweelingcode in TWEELING of maak ze echt anders`);
  }
  // Antwoordpatronen (keuring 22-12): bij combinatievragen mag geen enkele uitkomst ("Alleen uitspraak 1", "Beide" ...) meer dan 40%
  // van de keren goed zijn. Bij juist/onjuist mag niet meer dan 75% van de vragen hetzelfde aantal juiste stellingen hebben.
  // (De volgorde van de stellingen schudt de app zelf.)
  const combi = T.vragen.filter(q => q.combi), perUitkomst = {};
  combi.forEach(q => { perUitkomst[q.goed] = (perUitkomst[q.goed] || 0) + 1; });
  for (const [u, n] of Object.entries(perUitkomst)) if (combi.length >= 8 && n > 0.4 * combi.length) fout(`${vak}: bij ${n} van de ${combi.length} combinatievragen is "${u}" goed; verdeel de uitkomsten beter (max. 40%)`);
  const jo = T.vragen.filter(q => q.soort === 'jo'), perAantal = {};
  jo.forEach(q => { const k = q.stellingen.filter(x => x[1]).length + '/' + q.stellingen.length; perAantal[k] = (perAantal[k] || 0) + 1; });
  for (const [k, n] of Object.entries(perAantal)) if (jo.length >= 8 && n > 0.75 * jo.length) fout(`${vak}: ${n} van de ${jo.length} juist/onjuist-vragen hebben ${k} juiste stellingen; wissel dat meer af (max. 75%)`);
  // Balans juist/onjuist (herkeuring 22-12): niet meer dan 60% van alle stellingen juist, en minstens 10% van de vragen met 0 of 1 juist.
  const stel = jo.flatMap(q => q.stellingen), juistSt = stel.filter(x => x[1]).length, weinig = jo.filter(q => q.stellingen.filter(x => x[1]).length <= 1).length;
  if (jo.length >= 8 && juistSt > 0.6 * stel.length) fout(`${vak}: ${Math.round(100 * juistSt / stel.length)}% van de stellingen is juist; maak meer stellingen onjuist (max. 60%)`);
  if (jo.length >= 8 && weinig < 0.1 * jo.length) fout(`${vak}: maar ${weinig} van de ${jo.length} juist/onjuist-vragen hebben 0 of 1 juiste stelling (min. 10%)`);
  for (const q of jo) if (/\b[Ss]telling(en)? \d/.test(q.uitleg)) fout(`${vak}: de uitleg bij "${q.stellingen[0][0]}" noemt een stellingnummer, maar de app schudt de stellingen`);
  // Lengte-cue: het goede antwoord mag niet vaak opvallend langer zijn dan de foute (meer dan 1,25 keer de langste foute keuze).
  const mcs = T.vragen.filter(q => q.soort === 'mc' && !q.vast);
  const cue = mcs.filter(q => { const m = Math.max(...q.opties.filter(o => o !== q.goed).map(o => o.length)); return q.goed.length > 1.25 * m && q.goed.length > 15; }).length;
  if (cue / mcs.length > 0.15) fout(`${vak}: bij ${cue} van ${mcs.length} meerkeuzevragen is het goede antwoord opvallend langer (max 15%)`);
  // Norm kwaliteitsstandaard: het goede antwoord is bij hooguit 40% van de tekstvragen het langste (geen letters A-D, geen korte namen, geen combinatievragen).
  const tekstMc = T.vragen.filter(q => q.soort === 'mc' && !q.combi && !q.opties.every(o => /^[A-D]$/.test(o)) && !q.opties.every(o => o.length <= 12));
  const langst = tekstMc.filter(q => q.opties.every(o => o === q.goed || o.length < q.goed.length)).length;
  if (tekstMc.length && langst / tekstMc.length > 0.40) fout(`${vak}: bij ${langst} van ${tekstMc.length} tekstvragen is het goede antwoord het langste (max 40%)`);
  console.log(`${vak}: ${T.vragen.length} vragen (${Math.round(100 * metBron / T.vragen.length)}% met bron), ${T.groepen.length} onderdelen, ${Object.keys(T.doelen).length} leerdoelen, uitleg per foute keuze bij ${fuKlaar} van ${fuNodig.length} vragen (${Math.round(100 * fuAlle / alleMc.length)}% van alle meerkeuze)`);
}
// Verboden woord ook op alle pabopagina's en in alle pabo-scripts.
const alle = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'media' || e.name === 'fig' ? [] : alle(path.join(d, e.name))) : [path.join(d, e.name)]);
for (const f of alle(path.resolve('pabo')).filter(f => /\.(html|js)$/.test(f))) if (/hang(en|t|end)\b|hing\b|gehangen|ophang/i.test(fs.readFileSync(f, 'utf8'))) fout(`${path.relative('.', f)}: het woord "hangen" (of een vorm ervan) komt voor`);
if (fouten) { console.log(`${fouten} fout(en)`); process.exit(1); }
console.log('Alle vragenbanken in orde.');
