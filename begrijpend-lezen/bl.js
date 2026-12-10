// ===== Begrijpend lezen op Niveau · de leeromgeving =====
// Geen account en geen server: de voortgang staat alleen in de browser op dit apparaat (localStorage 'opn-bl').
// Didactiek (zie LEESMIJ.md):
//  - twee knoppen: leesniveau (1-6, één per groep: groep 3 = 1 ... groep 8 = 6) en deelvaardigheid (7 stuks);
//  - kennisreeksen: per thema drie teksten die op elkaar voortbouwen;
//  - leerlus: fout 1 = hint en de alinea licht op, fout 2 = uitleg in drie stappen en de bewijszin licht op,
//    daarna direct een vergelijkbare korte tekst met dezelfde deelvaardigheid;
//  - herhalen op de deelvaardigheid (nooit dezelfde tekst): 2 dagen, 1 week, 2 weken, 1 maand, 2 maanden;
//  - nooit drie keuzevragen (meerkeuze of waar/niet waar) achter elkaar.
const BL_SLEUTEL = 'opn-bl';
const BL_DAG = 864e5;
const BL_RITME = [2, 7, 14, 30, 60];          // dagen tot de volgende herhaling, per stap
const BL_VH = {
  woord:     { naam: 'Woorden begrijpen',      uitleg: 'Je leidt de betekenis van een woord af uit de zinnen eromheen.' },
  verwijzen: { naam: 'Verwijswoorden',         uitleg: 'Je ziet waar woorden als hij, die, daar en dat naar verwijzen.' },
  signaal:   { naam: 'Signaalwoorden',         uitleg: 'Je herkent verbanden: reden, gevolg, tegenstelling, opsomming.' },
  structuur: { naam: 'Hoofdzaak en opbouw',    uitleg: 'Je vindt de kern van een alinea en ziet hoe een tekst is opgebouwd.' },
  infereren: { naam: 'Tussen de regels lezen', uitleg: 'Je combineert aanwijzingen tot iets wat er niet letterlijk staat.' },
  bewaken:   { naam: 'Precies lezen',          uitleg: 'Je leest wat er echt staat, en merkt het als iets niet klopt.' },
  kritisch:  { naam: 'Feit of mening',         uitleg: 'Je onderscheidt feiten, meningen en argumenten (vanaf groep 7).' }
};
const BL_FOUT = {
  eigen: 'Dat kan best kloppen, maar staat het ook in de tekst? Zoek het bewijs.',
  deel: 'Dat staat wel in de tekst, maar het is maar een klein stukje. De vraag gaat over meer.',
  letterlijk: 'Die woorden lijken op de tekst, maar ze passen niet bij deze vraag. Lees de vraag nog eens.',
  verwijs: 'Kijk goed wie of wat er vlak daarvoor genoemd wordt.',
  signaal: 'Wat doet het signaalwoord: komt er een reden, een gevolg, een tegenstelling of iets extra’s?',
  omgekeerd: 'Je hebt het precies andersom gelezen. Lees de zin nog eens rustig.',
  structuur: 'Kijk hoe de tekst in elkaar zit: wat gebeurt er in elke alinea?',
  verkeerdeplek: 'Dat staat in een ander deel van de tekst. Kijk in de alinea waar de vraag over gaat.',
  kritisch: 'Een feit kun je controleren. Een mening is wat iemand ervan vindt.'
};
const BL_GROEPEN = [3, 4, 5, 6, 7, 8];
const BL_NIV_MAX = 6;                       // middelbare school volgt later als niveau 7-12
const groepVanNiv = n => n + 2;
const nivVanGroep = g => g - 2;
const BL_KRITISCH_VANAF = 5;              // feit en mening vanaf groep 7
const isJong = () => B.niv <= 2;          // groep 3-4: grote letter, voorlezen voorop, geen "alinea" in de uitleg

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b };
const isKeuze = v => v === 'mc' || v === 'wn' || v === 'gat';   // gatentekst: kiezen uit opties, telt mee in de afwisselregel
const nu = () => Date.now();
const blTestAan = () => typeof blTest === 'function' && blTest();   // gratis instaptoets vanaf het startscherm (bl-app.js)
const normWoord = s => String(s || '').toLowerCase().replace(/[’']/g, '’').replace(/[^a-zà-ÿ’0-9-]/g, '');

// ---------- opslag ----------
function blLeeg(){ return { v: 1, groep: 0, niv: 0, hoogst: 0, klaar: {}, vh: {}, micro: {}, dagen: [], toets: [] } }
function blLaad(){ try { const x = JSON.parse(localStorage.getItem(BL_SLEUTEL) || 'null'); if (x && x.v === 1) { const b = Object.assign(blLeeg(), x); if (!b.niv && b.band) { b.niv = b.band === 'B' ? 5 : 3; b.hoogst = b.band === 'B' ? 5 : 0 } delete b.band; return b } } catch (e) {} return blLeeg() }
let B = blLaad();
function blBewaar(){ B.upd = Date.now(); try { localStorage.setItem(BL_SLEUTEL, JSON.stringify(B)) } catch (e) {} if (typeof blGzVuil === 'function') blGzVuil() }
let SES = null;

// Een deelvaardigheid bijhouden: g/t = goed in één keer / totaal; stap = plek in het herhaalritme; due = wanneer herhalen.
function vhVan(id){ return B.vh[id] || (B.vh[id] = { g: 0, t: 0, stap: 0, due: 0 }) }
function vhPct(id){
  const x = B.vh[id]; if (!x || !x.t) return 0;
  // 60% voor goed lezen (pas vol na minstens 6 vragen), 40% voor vasthouden: hoe ver het herhaalritme is
  const acc = x.g / x.t, genoeg = Math.min(x.t, 6) / 6, hh = Math.min(x.stap, 5) / 5;
  return Math.round(100 * Math.min(1, acc * genoeg * 0.6 + hh * 0.4));
}
// Na een vraag uit een gewone tekst: fout = binnen 2 dagen herhalen.
function vhNaVraag(id, goed){
  const x = vhVan(id); x.t++; if (goed) x.g++;
  if (!goed) { x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG }
}
// Na een herhaling: goed = een stap verder in het ritme, fout = terug naar het begin.
function vhNaHerhaal(id, goed){
  const x = vhVan(id); x.t++; if (goed) x.g++;
  if (goed) { x.stap = Math.min(BL_RITME.length, x.stap + 1); x.due = x.stap >= BL_RITME.length ? 0 : nu() + BL_RITME[x.stap] * BL_DAG }
  else { x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG }
}
const vhOpen = () => Object.keys(BL_VH).filter(k => B.niv >= BL_KRITISCH_VANAF || k !== 'kritisch');
const teHerhalen = () => vhOpen().filter(k => B.vh[k] && B.vh[k].due && B.vh[k].due <= nu());

// Een korte oefentekst kiezen: zelfde niveau (anders het dichtstbijzijnde, liefst lager) en deelvaardigheid, het langst niet gezien; houdt de afwisselregel aan.
function kiesMicro(vh, vormen, nietId){
  const twee = vormen.length >= 2 && isKeuze(vormen[vormen.length - 1]) && isKeuze(vormen[vormen.length - 2]);
  const alle = BL_MICRO.filter(m => m.vh === vh && m.id !== nietId);
  const afst = m => Math.abs(m.niv - B.niv) * 2 + (m.niv > B.niv ? 1 : 0);
  const best = Math.min(...alle.map(afst));
  let kand = alle.filter(m => afst(m) === best);
  const goedeVorm = kand.filter(m => !(twee && isKeuze(m.q.vorm)));
  if (goedeVorm.length) kand = goedeVorm;
  return kand.map(m => [(B.micro[m.id] || 0) + Math.random(), m]).sort((a, b) => a[0] - b[0])[0][1];
}

// ---------- tekenen ----------
function app(html, breed){ stopVoorlezen();
  const m = document.getElementById('app');
  m.innerHTML = html;
  m.classList.toggle('breed', !!breed);
  m.dataset.niv = B.niv || '';
  m.querySelectorAll('[data-css]').forEach(el => { el.style.cssText = el.getAttribute('data-css') });
  if (typeof blAppKop === 'function') blAppKop();
  window.scrollTo(0, 0);
  m.focus({ preventScroll: true });
}
function ring(pct, maat = 46){
  const c = maat / 2, r = c - 5, om = 2 * Math.PI * r, p = Math.max(0, Math.min(100, pct));
  return `<svg viewBox="0 0 ${maat} ${maat}" width="${maat}" height="${maat}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--on-ring)" stroke-width="6"/>${p > 0 ? `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--on-vak)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(om * p / 100).toFixed(1)} ${om.toFixed(1)}" transform="rotate(-90 ${c} ${c})"/>` : ''}<text x="${c}" y="${c}" text-anchor="middle" dominant-baseline="central" class="bl-ringpct">${p}%</text></svg>`;
}
function voet(){ return typeof blGekoppeld === 'function' && blGekoppeld() ? `<p class="sterretje">* Je voortgang wordt bewaard bij het account van je ouder of verzorger, zonder je naam. Zo ga je op elk apparaat verder.</p>` : `<p class="sterretje">* Je voortgang staat alleen op dit apparaat. Er gaat niets naar ons toe.</p>` }

// ---------- voorlezen ----------
let STEM = null;
// Stem Aoede (Google Chirp 3 HD) via de server van Op Niveau, zelfde stem als in de andere vakken (aoede.js).
// Lukt dat niet (geen internet, oude browser), dan leest de Nederlandse stem van het apparaat die zin voor.
function kiesStem(){ try { const s = speechSynthesis.getVoices().filter(v => /^nl(-|_|$)/i.test(v.lang) && !/belg|vlaams|flemish|ellen|arnaud|dena\b/i.test(v.name)); STEM = s.find(v => /nl-NL/i.test(v.lang)) || s[0] || null } catch (e) {} }
if ('speechSynthesis' in window) { kiesStem(); speechSynthesis.onvoiceschanged = kiesStem }
// Opnames vooraf (tools/bl-stem): elke zin staat als stem/nl/<sleutel>.mp3, al in het goede tempo voor het niveau.
// Een zin zonder opname haalt de app bij de stemserver (aoede.js), en lukt dat ook niet, dan leest het apparaat hem voor.
const leesTempo = () => B.niv <= 2 ? 0.8 : B.niv <= 4 ? 0.88 : 0.95;
let BL_OPNAMES = null;
function laadOpnames(){ if (BL_OPNAMES || typeof fetch !== 'function') return; BL_OPNAMES = new Set();
  fetch('stem/nl/index.json').then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.k)) j.k.forEach(k => BL_OPNAMES.add(k)) }).catch(() => {}) }
// Sleutel van een zin: cyrb53 (53 bits) over de zin met enkele spaties. Zelfde functie in tools/bl-stem.
function zinSleutel(z){ z = String(z).replace(/\s+/g, ' ').trim(); let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < z.length; i++) { const c = z.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677) }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36) }
const voorleesZinnen = stukken => stukken.flatMap(t => aoedeZinnen(t)).map(z => z.replace(/\s+/g, ' ').trim()).filter(z => /[A-Za-zÀ-ÿ0-9]/.test(z));
// Wat de knop "Lees de tekst voor" voorleest: titel en alle zinnen; bij een gatentekst staat er "leeg vakje" op de plek van het woord.
function voorleesTekst(tekst, q, orden){
  if (q.vorm === 'orden') return ['De zinnen staan door elkaar.'].concat((orden || tekst.al[0].map((_, i) => i)).map(i => tekst.al[0][i]));
  const kop = tekst.titel ? (/[.!?]$/.test(tekst.titel) ? tekst.titel : tekst.titel + '.') : '';
  return [kop].concat(tekst.al.flatMap((al, a) => al.map((z, i) => q.vorm === 'gat' && q.plek[0] === a && q.plek[1] === i ? z.replace(q.woord, 'leeg vakje') : z))).filter(Boolean);
}
// Wat de knop "Lees de vraag voor" voorleest: de vraag en daarna elke keuze als eigen zin.
function voorleesVraag(q, volg){
  if (q.vorm === 'wn') return ['Klopt deze zin met de tekst?', q.v];
  const punt = t => /[.!?]$/.test(t) ? t : t + '.';
  return [q.v].concat(q.o ? (volg || q.o.map((_, i) => i)).map(i => punt(q.o[i].t)) : []);
}
async function leesVoor(stukken){
  aoedeStop(); aoedeOntgrendel(); laadOpnames(); const beurt = AOEDE.beurt; AOEDE.bezig = true;
  const t = leesTempo(), rij = voorleesZinnen(stukken), eigen = z => BL_OPNAMES && BL_OPNAMES.has(zinSleutel(z));
  rij.slice(0, 3).forEach(z => { if (!eigen(z)) aoedeUrl(z, 'nl') });
  aoedeBalkStart(rij.reduce((n, z) => n + z.length, 0));
  for (let i = 0; i < rij.length; i++) {
    if (beurt !== AOEDE.beurt) return;
    if (rij[i + 3] && !eigen(rij[i + 3])) aoedeUrl(rij[i + 3], 'nl');
    const z = rij[i];
    aoedeBalkZin(z.length, true);
    if (eigen(z) && await aoedeSpeel('stem/nl/' + zinSleutel(z) + '.mp3', 1)) { aoedeBalkZinKlaar(); continue }
    if (beurt !== AOEDE.beurt) return;
    const url = await aoedeUrl(z, 'nl');
    if (beurt !== AOEDE.beurt) return;
    if (url && await aoedeSpeel(url, Math.max(0.8, Math.min(1, t + 0.05)))) { aoedeBalkZinKlaar(); continue }
    if (beurt !== AOEDE.beurt) return;
    aoedeBalkZin(z.length, false, t);
    await aoedeApparaat(z, 'nl', t, STEM);
    aoedeBalkZinKlaar();
  }
  if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(true) }
}
function stopVoorlezen(){ try { aoedeStop() } catch (e) {} }
const kanVoorlezen = () => typeof Audio !== 'undefined' || 'speechSynthesis' in window;

// ---------- schermen ----------
function blStart(){
  laadOpnames();
  if (typeof blGzStart === 'function' && blGzStart()) return;
  if (typeof blAppStart === 'function' && blAppStart()) return;
  if (!B.groep) return kiesGroep();
  thuis();
}
function kiesGroep(){
  app(`<section class="bl-held"><span class="on-label geel">Nieuw</span><h1>Begrijpend lezen</h1>
    <p>Lees korte, echte teksten over één onderwerp tegelijk. Bij elke vraag zoek je het bewijs in de tekst. Gaat het mis, dan krijg je eerst een hint en daarna uitleg in drie stappen.</p></section>
    <div class="k-kaart"><h2>In welke groep zit je?</h2><p class="zacht">Dan krijg je teksten op jouw niveau.</p>
    <label class="bl-kieslabel" for="blGroepKies">Groep</label>
    <select id="blGroepKies" class="bl-kies"><option value="" disabled ${B.groep ? '' : 'selected'}>Kies je groep…</option><optgroup label="Basisschool">${BL_GROEPEN.map(g => `<option value="${g}"${g === B.groep ? ' selected' : ''}>Groep ${g}</option>`).join('')}</optgroup></select>
    <p class="k-fb fout" id="blGroepFout" role="alert" hidden>Kies eerst je groep.</p>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blGroepOk">Verder</button></div>
    <p class="zacht klein">De middelbare school volgt later.</p></div>${voet()}`);
  $('#blGroepOk').onclick = () => {
    const g = +$('#blGroepKies').value; if (!g) { $('#blGroepFout').hidden = false; $('#blGroepKies').focus(); return }
    B.groep = g; B.niv = Math.max(nivVanGroep(B.groep), B.hoogst || 0); blBewaar(); (B.instap && B.instap.g === B.groep && !blTestAan()) || !instapTekst(B.niv) ? thuis() : instapKeuze() };
  $('#blGroepKies').onchange = () => { $('#blGroepFout').hidden = true };
}
// ---------- instaptoets ----------
// Eén tekst op het niveau van de groep (5 vragen, geen hints). 4 of 5 goed: nog een tekst een niveau hoger;
// 4 of 5 goed daarop: daar beginnen. 2 of minder op de eerste tekst: een niveau lager beginnen. Nooit meer dan één niveau verschil.
const instapTekst = niv => BL_TEKSTEN.find(t => t.instap && !t.begin && t.niv === niv);
// Begin groep 3: eerst een heel korte tekst (instap-0). 4 of 5 goed: door naar de gewone tekst van groep 3.
const instapBegin = () => BL_TEKSTEN.find(t => t.instap && t.begin);
const startMetBegin = () => B.niv === 1 && B.groep === 3 && !!instapBegin();
function instapKeuze(){
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🧭</span>
    <h1>Welk niveau past bij jou?</h1>
    <p>Doe eerst de instaptoets. Je leest één of twee korte teksten en beantwoordt 5 of 10 vragen, zonder hints. Aan het eind zie je wat goed ging en kun je je fouten bekijken.</p>
    <p class="zacht">Daarna weet je welke teksten het best bij je passen. Dat duurt ongeveer 5 minuten.</p>
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blInstap">Start de instaptoets</button>${blTestAan() ? '' : `<button class="on-knop on-knop-rand donker" id="blMeteen">Begin meteen bij groep ${B.groep}</button>`}</div></div>${voet()}`);
  $('#blInstap').onclick = () => startMetBegin() ? startInstap(1, 'begin', []) : startInstap(B.niv, 'a', []);
  if ($('#blMeteen')) $('#blMeteen').onclick = () => { B.instap = { d: new Date().toISOString().slice(0, 10), g: B.groep, niv: B.niv, overgeslagen: true }; blBewaar(); thuis() };
}
function startInstap(niv, fase, mis, tel){
  const tekst = fase === 'begin' ? instapBegin() : instapTekst(niv);
  SES = { modus: 'toets', instap: Object.assign({ fase, niv, mis }, tel), res: [], rij: tekst.vragen.map(q => ({ tekst, q })), i: 0, goed: 0, mis: [], vormen: [], extra: null };
  volgende();
}
function instapVerder(s){
  const { fase, niv } = s.instap, mis = s.instap.mis.concat(s.mis), start = nivVanGroep(B.groep);
  if (fase === 'begin' && s.goed >= 4) return startInstap(1, 'a', mis, { vorige: s.goed, vorigeN: s.rij.length });
  B.begin = fase === 'begin';
  if (fase === 'a' && s.goed >= 4 && instapTekst(niv + 1)) return startInstap(niv + 1, 'b', mis, { vorige: s.goed, vorigeN: s.rij.length });
  const uit = fase === 'b' ? (s.goed >= 4 ? niv : niv - 1) : s.goed <= 2 && niv > 1 ? niv - 1 : niv;
  B.niv = uit; if (uit > start) B.hoogst = Math.max(B.hoogst || 0, uit);
  B.instap = { d: new Date().toISOString().slice(0, 10), g: B.groep, niv: uit };
  mis.forEach(m => { const x = vhVan(m.vh); x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG });
  blBewaar();
  if (blTestAan() && blTestKlaar(uit, mis)) return;
  const tekst = B.begin ? 'Je begint met de eerste zinnen: korte teksten om rustig te leren lezen. Gaat dat goed, dan lees je daarna de andere teksten van groep 3.'
    : uit > start ? `Knap! Je leest al teksten van groep ${groepVanNiv(uit)}. Daar ga je mee verder.`
    : uit < start ? `Je begint met de teksten van groep ${groepVanNiv(uit)}. Zo bouw je het rustig op. Met de niveautoets ga je daarna weer een stap omhoog.`
    : `De teksten van groep ${groepVanNiv(uit)} passen precies bij jou.`;
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🧭</span>
    <h1>Instaptoets klaar</h1>
    <p>${tekst}</p>
    <p>Je had er <b>${s.goed + (s.instap.vorige || 0)} van de ${s.rij.length + (s.instap.vorigeN || 0)}</b> goed.</p>
    ${mis.length ? `<div class="k-fb fout bl-links"><b>Hier ga je mee oefenen:</b><ul>${[...new Set(mis.map(m => m.vh))].map(vh => `<li>${esc(BL_VH[vh].naam)}</li>`).join('')}</ul></div>` : ''}
    ${foutenHtml(mis)}
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blThuis">Kies een onderwerp</button></div></div>${voet()}`);
  $('#blThuis').onclick = thuis;
}
function thuis(){
  const her = teHerhalen();
  const reeks = t => BL_TEKSTEN.filter(x => !x.toets && x.thema === t.id && x.niv === B.niv).sort((a, b) => a.nr - b.nr);
  const niveau = groepVanNiv(B.niv) !== B.groep ? ` · leesniveau groep ${groepVanNiv(B.niv)}` : '';
  const themas = BL_THEMAS.filter(t => reeks(t).length);
  const volgende = t => reeks(t).find(x => B.klaar[x.id] == null) || null;
  app(`<div class="bl-kop"><div><span class="on-label">Groep ${B.groep}${niveau}</span><h1>Begrijpend lezen</h1></div>
      <button class="bl-link" id="blGroep">Andere groep</button></div>
    ${her.length ? `<button class="bl-herhaal" id="blHerhaal"><b>Herhalen · ${her.length} ${her.length === 1 ? 'vaardigheid' : 'vaardigheden'}</b><small>Korte nieuwe teksten om vast te houden wat je hebt geleerd.</small><span aria-hidden="true">→</span></button>` : ''}
    ${kanToets() ? `<button class="bl-toetskaart" id="blToets"><b>🏅 Niveautoets</b><small>Klaar voor de teksten van groep ${groepVanNiv(B.niv + 1)}? Lees nieuwe teksten, zonder hints.</small><span aria-hidden="true">→</span></button>` : ''}
    <h2 class="bl-tussen">Kies een onderwerp</h2>
    <p class="zacht klein bl-tip">Lees de teksten van een onderwerp op volgorde. Wat je in tekst 1 leert, helpt je bij tekst 2 en 3.</p>
    ${themas.length ? '' : `<div class="k-kaart"><p>De teksten voor groep ${groepVanNiv(B.niv)} zijn nog in de maak.</p></div>`}
    <div class="bl-themas">${themas.map(t => { const r = reeks(t), v = volgende(t), n = r.filter(x => B.klaar[x.id] != null).length;
      return `<div class="bl-thema"><div class="bl-themakop"><span class="bl-ic" aria-hidden="true">${t.ic}</span><div><b>${esc(t.naam)}</b><small>${esc(isJong() && t.zinJong ? t.zinJong : t.zin)}</small></div></div>
        <ol class="bl-reeks">${r.map(x => `<li><button class="bl-tekstknop${B.klaar[x.id] != null ? ' klaar' : ''}${v === x ? ' nu' : ''}" data-t="${x.id}"><span class="bl-nr">${x.nr}</span><span>${esc(x.titel)}</span>${B.klaar[x.id] != null ? `<small>${B.klaar[x.id]}/${x.vragen.length} in één keer goed</small>` : ''}</button></li>`).join('')}</ol>
        <p class="zacht klein">${n} van de ${r.length} teksten gelezen</p></div>` }).join('')}</div>
    <h2 class="bl-tussen">Jouw leesvaardigheden</h2>
    <div class="bl-vhs">${vhOpen().map(k => `<div class="bl-vh">${ring(vhPct(k))}<div><b>${BL_VH[k].naam}</b><small>${BL_VH[k].uitleg}</small></div></div>`).join('')}</div>
    ${voet()}`);
  $('#blGroep').onclick = () => { B.groep = 0; blBewaar(); kiesGroep() };
  $$('[data-t]').forEach(b => b.onclick = () => startTekst(BL_TEKSTEN.find(x => x.id === b.dataset.t)));
  if ($('#blHerhaal')) $('#blHerhaal').onclick = startHerhaal;
  if ($('#blToets')) $('#blToets').onclick = startToets;
  if (typeof blSlimBegin === 'function') blSlimBegin();
}

// ---------- een tekst lezen ----------
function startTekst(tekst){
  SES = { modus: 'tekst', tekst, rij: tekst.vragen.map(q => ({ tekst, q })), i: 0, goed: 0, vormen: [], extra: null };
  volgende();
}
function startHerhaal(){
  const her = schud(teHerhalen()).slice(0, 5), vormen = [], rij = [];
  her.forEach(vh => { const m = kiesMicro(vh, vormen); vormen.push(m.q.vorm); rij.push({ tekst: m, q: m.q, micro: true }) });
  SES = { modus: 'herhaal', rij, i: 0, goed: 0, vormen: [], extra: null };
  volgende();
}
// Niveautoets: ongeziene teksten op het volgende niveau, zonder hints. toets: n in de tekst = de toets om niveau n te verlaten.
const BL_TOETS_GRENS = 0.8;
function startToets(){
  // Twee versies per toets: wie het opnieuw probeert, krijgt de andere versie (dan kun je de antwoorden niet onthouden).
  const pogingen = (B.toets || []).filter(x => x.niv === B.niv).length, versies = [...new Set(BL_TEKSTEN.filter(t => t.toets === B.niv).map(t => t.versie || 1))].sort();
  const versie = versies[pogingen % versies.length];
  const rij = BL_TEKSTEN.filter(t => t.toets === B.niv && (t.versie || 1) === versie).flatMap(t => t.vragen.map(q => ({ tekst: t, q })));
  SES = { modus: 'toets', rij, i: 0, goed: 0, mis: [], vormen: [], extra: null, versie };
  volgende();
}
const kanToets = () => B.niv < BL_NIV_MAX && BL_TEKSTEN.some(t => t.toets === B.niv) && BL_TEKSTEN.filter(t => !t.toets && t.niv === B.niv && B.klaar[t.id] != null).length >= 3;
function volgende(){
  if (SES.extra) { const e = SES.extra; SES.extra = null; return toonVraag(e, true) }
  if (SES.i >= SES.rij.length) return klaar();
  toonVraag(SES.rij[SES.i], false);
}
// Tekst opbouwen: elke zin en (bij een woordvraag) elk woord is aan te klikken.
function tekstHtml(tekst, q){
  const woorden = q.vorm === 'klik' && q.doel === 'woord', zinnen = q.vorm === 'klik' && q.doel === 'zin';
  // Gedicht: elke regel op een eigen regel. Brief: aanhef en groet op een eigen regel.
  const laatste = tekst.al.length - 1;
  const regel = (a, i) => tekst.soort === 'gedicht' || tekst.begin || (tekst.soort === 'brief' && ((a === 0 && i === 0) || (a === laatste && i === tekst.al[laatste].length - 1)));
  const zin = (z, a, i) => {
    const kl = 'bl-z' + (regel(a, i) ? ' bl-regel' : '');
    if (q.vorm === 'gat' && q.plek[0] === a && q.plek[1] === i) return `<span class="${kl}" data-a="${a}" data-z="${i}">${gatZin(z, q.woord)}</span> `;
    const binnen = woorden ? z.split(/(\s+)/).map((w, j) => /\s/.test(w) || !w ? w : `<span class="bl-w" role="button" tabindex="0" data-a="${a}" data-z="${i}" data-w="${esc(normWoord(w))}">${esc(w)}</span>`).join('') : esc(z);
    return zinnen ? `<span class="${kl} klikbaar" role="button" tabindex="0" data-a="${a}" data-z="${i}">${binnen}</span> ` : `<span class="${kl}" data-a="${a}" data-z="${i}">${binnen}</span> `;
  };
  if (q.vorm === 'orden') return ordenTekstHtml(tekst);
  const meer = tekst.al.length > 1;
  return `${tekst.pic ? `<div class="bl-pic" aria-hidden="true">${tekst.pic}</div>` : ''}${tekst.titel ? `<h2 class="bl-titel">${esc(tekst.titel)}</h2>` : ''}${tekst.al.map((al, a) => `<p class="bl-al" data-a="${a}">${meer ? `<span class="bl-alnr" aria-label="Alinea ${a + 1}">${a + 1}</span>` : ''}${al.map((z, i) => zin(z, a, i)).join('')}</p>`).join('')}`;
}
// Gatentekst: het signaalwoord is uit de zin gehaald en wordt een leeg vakje.
function gatZin(z, woord){
  const i = z.indexOf(woord);
  return i < 0 ? esc(z) : esc(z.slice(0, i)) + `<span class="bl-gat" id="blGat" aria-label="leeg vakje">………</span>` + esc(z.slice(i + woord.length));
}
// Ordenen: de zinnen van één alinea staan door elkaar; het kind tikt ze in de goede volgorde aan.
function ordenTekstHtml(tekst){
  return `${tekst.titel ? `<h2 class="bl-titel">${esc(tekst.titel)}</h2>` : ''}<p class="zacht klein">De zinnen van deze korte tekst staan door elkaar. Zet ze in de goede volgorde.</p><ol class="bl-rij" id="blRij"></ol>`;
}
function vraagHtml(q){
  if (q.vorm === 'mc') { SES.volg = schud(q.o.map((_, i) => i)); return `<div class="k-opties" role="group" aria-labelledby="blV">${SES.volg.map(i => `<button class="k-optie" data-i="${i}">${esc(q.o[i].t)}</button>`).join('')}</div>` }
  if (q.vorm === 'wn') return `<p class="zacht klein">Klopt deze zin met de tekst?</p><div class="k-opties ${B.niv <= 1 ? 'bl-twee' : 'bl-drie'}" role="group" aria-labelledby="blV"><button class="k-optie" data-k="waar">Waar</button><button class="k-optie" data-k="niet">Niet waar</button>${B.niv <= 1 ? '' : '<button class="k-optie" data-k="staat">Staat niet in de tekst</button>'}</div>`;   // groep 3: alleen waar of niet waar
  if (q.vorm === 'gat') { SES.volg = schud(q.o.map((_, i) => i)); return `<p class="zacht klein">Welk woord hoort op de lege plek in de tekst?</p><div class="k-opties bl-gatopties" role="group" aria-labelledby="blV">${SES.volg.map(i => `<button class="k-optie" data-i="${i}">${esc(q.o[i].t)}</button>`).join('')}</div>` }
  if (q.vorm === 'schema') return `<ol class="bl-rij bl-schema" id="blRij" aria-live="polite"></ol><div class="k-opties" id="blPool">${SES.orden.map(i => `<button class="k-optie bl-zinknop" data-i="${i}">${esc(q.items[i])}</button>`).join('')}</div><button class="bl-link" id="blLeeg">Opnieuw beginnen</button><div class="k-knoppen"><button class="on-knop on-knop-vak" id="blCheck" disabled>${SES.modus === 'toets' ? 'Volgende vraag →' : 'Controleer het schema'}</button></div>`;
  if (q.vorm === 'orden') return `<div class="k-opties" id="blPool">${SES.orden.map(i => `<button class="k-optie bl-zinknop" data-i="${i}">${esc(SES.item.tekst.al[0][i])}</button>`).join('')}</div><button class="bl-link" id="blLeeg">Opnieuw beginnen</button><div class="k-knoppen"><button class="on-knop on-knop-vak" id="blCheck" disabled>${SES.modus === 'toets' ? 'Volgende vraag →' : 'Controleer de volgorde'}</button></div>`;
  return `<p class="bl-klikuitleg"><span class="bl-hand" aria-hidden="true">👆</span><span>Tik in de tekst hierboven op ${q.doel === 'woord' ? 'het goede woord' : 'de goede zin'}.</span></p>`;
}
function toonVraag(item, isExtra){
  const { tekst, q } = item;
  SES.item = item; SES.poging = 0; SES.klaar = false; SES.isExtra = isExtra; SES.keuze = null; SES.vormen.push(q.vorm); SES.res = SES.res || [];
  if (isRij(q)) { SES.orden = schud(rijItems(q, tekst).map((_, i) => i)); if (SES.orden.every((x, i) => x === i)) SES.orden.reverse(); SES.rijtje = [] }
  const totaal = SES.rij.length, nr = SES.i + 1;
  const kop = isExtra ? 'Vergelijkbare opgave' : SES.modus === 'herhaal' ? `Herhalen · ${nr} van ${totaal}` : SES.modus === 'toets' ? `${SES.instap ? 'Instaptoets' : 'Niveautoets'} · ${nr} van ${totaal}` : `Vraag ${nr} van ${totaal}`;
  const stelling = q.vorm === 'wn' ? `<p class="bl-stelling">“${esc(jongTekst(q.v))}”</p>` : `<h3 id="blV" class="bl-vraag">${esc(jongTekst(q.v))}</h3>`;
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>${kop}</span></div>
    <div class="bl-stippen" aria-hidden="true">${SES.rij.map((_, n) => `<i class="${n < SES.res.length ? (SES.res[n] ? 'g' : 'f') : n === SES.i ? 'nu' : ''}"></i>`).join('')}</div>
    <div class="bl-lees">
      <section class="bl-tekst${item.micro || isExtra ? ' micro' : ''}" aria-label="Leestekst">
        <div class="bl-tekstbalk">${kanVoorlezen() ? `<button class="bl-link" id="blVoorTekst">🔊 Lees de tekst voor</button>` : ''}<button class="bl-link bl-inklap" id="blInklap" aria-expanded="true">Tekst verbergen</button></div>
        <div id="blTekst">${tekstHtml(tekst, q)}</div>
      </section>
      <section class="bl-vraagvak k-kaart" aria-live="polite">
        <span class="k-cat">${esc(BL_VH[q.vh || tekst.vh].naam)}</span>
        ${q.vorm === 'wn' ? `<h3 id="blV" class="bl-vraag">${B.niv <= 1 ? 'Waar of niet waar?' : 'Waar, niet waar, of staat het niet in de tekst?'}</h3>` : ''}${stelling}
        ${kanVoorlezen() ? `<button class="bl-link" id="blVoorVraag">🔊 Lees de vraag voor</button>` : ''}
        <div id="blAntw">${vraagHtml(q)}</div><div id="blFb"></div><div class="k-knoppen" id="blKnoppen"></div>
      </section>
    </div>${voet()}`, true);
  $('#blStop').onclick = () => { stopVoorlezen(); SES = null; thuis() };
  $('#blInklap').onclick = () => { const t = $('#blTekst'), open = !t.hidden; t.hidden = open; $('#blInklap').textContent = open ? 'Tekst tonen' : 'Tekst verbergen'; $('#blInklap').setAttribute('aria-expanded', String(!open)) };
  if ($('#blVoorTekst')) $('#blVoorTekst').onclick = () => leesVoor(voorleesTekst(tekst, q, SES.orden));
  if ($('#blVoorVraag')) $('#blVoorVraag').onclick = () => leesVoor(voorleesVraag(q, q.o ? SES.volg : null));
  if (q.vorm === 'mc' || q.vorm === 'gat') $$('#blAntw .k-optie').forEach(b => b.onclick = () => antwoord(b, +b.dataset.i));
  if (isRij(q)) koppelOrden(tekst);
  if (q.vorm === 'wn') $$('#blAntw .k-optie').forEach(b => b.onclick = () => antwoord(b, b.dataset.k));
  if (q.vorm === 'klik') $$(q.doel === 'woord' ? '#blTekst .bl-w' : '#blTekst .bl-z.klikbaar').forEach(b => {
    b.onclick = () => antwoord(b, { a: +b.dataset.a, z: +b.dataset.z, w: b.dataset.w });
    b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click() } };
  });
}
// Ordenen en schema delen dezelfde bediening: tik de stukken in de goede volgorde aan.
// Ordenen: de zinnen van een korte tekst. Schema: korte kopjes bij de vakken van een schema (q.vakken), de tekst blijft gewoon staan.
const isRij = q => q.vorm === 'orden' || q.vorm === 'schema';
const rijItems = (q, tekst) => q.vorm === 'schema' ? q.items : tekst.al[0];
function koppelOrden(tekst){
  const q = SES.item.q, items = rijItems(q, tekst);
  const teken = () => {
    $('#blRij').innerHTML = q.vorm === 'schema'
      ? q.vakken.map((v, n) => `<li class="${SES.rijtje[n] == null ? 'open' : ''}"><b>${esc(v)}</b><span>${SES.rijtje[n] == null ? (n === SES.rijtje.length ? 'Tik hieronder het passende kopje aan.' : '…') : esc(items[SES.rijtje[n]])}</span></li>`).join('')
      : SES.rijtje.map(i => `<li>${esc(items[i])}</li>`).join('') || '<li class="leeg">Tik hieronder de zin aan die als eerste komt.</li>';
    $$('#blPool .k-optie').forEach(b => { b.disabled = SES.klaar || SES.rijtje.includes(+b.dataset.i) });
    $('#blCheck').disabled = SES.klaar || SES.rijtje.length < items.length;
    if (SES.klaar && SES.rijtje.length === items.length && SES.rijtje.every((x, i) => x === i)) $$('#blRij li').forEach(li => li.classList.add('goed'));
  };
  SES.tekenOrden = teken;
  $$('#blPool .k-optie').forEach(b => b.onclick = () => { if (SES.klaar) return; SES.rijtje.push(+b.dataset.i); teken() });
  $('#blLeeg').onclick = () => { if (SES.klaar) return; SES.rijtje = []; teken() };
  $('#blCheck').onclick = () => antwoord($('#blCheck'), SES.rijtje.slice());
  teken();
}
function isGoed(q, k){
  if (q.vorm === 'mc' || q.vorm === 'gat') return !!q.o[k].ok;
  if (isRij(q)) return k.every((x, i) => x === i);
  if (q.vorm === 'wn') return k === q.ok;
  return q.ok.some(o => o[0] === k.a && o[1] === k.z && (q.doel !== 'woord' || normWoord(o[2]) === k.w));
}
// Groep 3-4 kent het woord "alinea" nog niet: in de terugkoppeling heet het dan "stukje".
// Ook in de vraag zelf (bijvoorbeeld in de niveautoets met teksten van een groep hoger).
// Groep 3-4 leest "stukje" in plaats van "alinea". Let op het lidwoord: de alinea, maar het stukje.
function naarStukje(s){
  const H = w => w[0] === w[0].toUpperCase() ? w[0].toUpperCase() : '';
  return String(s).replace(/alinea’s|alinea's/g, 'stukjes').replace(/Alinea’s|Alinea's/g, 'Stukjes')
    .replace(/\b([Dd]e|[Dd]eze|[Dd]ie|[Ww]elke|[Ee]lke|[Ii]edere|[Ee]lke)(\s+(?:\w+e\s+)?)[Aa]linea\b/g, (m, lw, mid) => {
      const n = { de: 'het', deze: 'dit', die: 'dat', welke: 'welk', elke: 'elk', iedere: 'ieder' }[lw.toLowerCase()];
      return (H(lw) ? n[0].toUpperCase() + n.slice(1) : n) + mid.replace(/^(\s+)(\w+?)e(\s+)$/, (x, a, b, c) => b === 'ander' || b === 'zelfd' ? x : a + b + 'e' + c) + 'stukje' })
    .replace(/([Ee]en) andere stukje/g, '$1 ander stukje').replace(/stukje die\b/g, 'stukje dat').replace(/Alinea/g, 'Stukje').replace(/alinea/g, 'stukje') }
function jongTekst(s){ return isJong() ? naarStukje(s) : s }
function zetFb(html){ $('#blFb').innerHTML = isJong() ? naarStukje(html) : html }
function foutTip(q, k){
  if (q.vorm === 'mc' || q.vorm === 'gat') return BL_FOUT[q.o[k].f] || '';
  if (q.vorm === 'schema') { const n = k.findIndex((x, i) => x !== i); return n === 0 ? `Het eerste vak (${q.vakken[0]}) klopt nog niet.` : `De eerste ${n} ${n === 1 ? 'vak klopt' : 'vakken kloppen'}. Bij "${q.vakken[n]}" gaat het mis.` }
  if (q.vorm === 'orden') { const n = k.findIndex((x, i) => x !== i); return n === 0 ? 'De eerste zin klopt nog niet. Welke zin begint het verhaal?' : `De eerste ${n} ${n === 1 ? 'zin staat' : 'zinnen staan'} goed. Daarna gaat het mis.` }
  if (q.vorm === 'wn') {
    if (k === 'staat') return 'Het staat wél in de tekst. Zoek de zin erover.';
    if (q.ok === 'staat') return 'Zoek het bewijs. Staat dit echt in de tekst, of denk je het er zelf bij?';
    return 'Lees precies wat er staat. Klopt elk woord van de zin?';
  }
  const goedeAlinea = q.ok.some(o => o[0] === k.a);
  return goedeAlinea ? 'Je zit in de goede alinea. Kijk nog eens goed naar de andere zinnen en woorden.' : 'Dat is niet de goede plek. Kijk in de alinea die oplicht.';
}
// Op een telefoon staat de uitleg onder de tekst: schuif hem in beeld na een klik in de tekst.
function toonFb(){ const f = $('#blFb'); if (f && window.innerWidth < 900) setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30) }
function zetUit(e){ if (e.tagName === 'BUTTON') e.disabled = true; else { e.classList.add('uit'); e.tabIndex = -1 } }
function licht(sel, cls){ $$(sel).forEach(e => e.classList.add(cls)) }
function bewijs(q){ return q.vorm === 'klik' ? q.ok[0] : q.vorm === 'gat' ? q.plek : q.bw }
function alineaVan(q){ const b = bewijs(q); return q.al != null ? q.al : b ? b[0] : null }
function goedAntwoordTekst(q){
  if (q.vorm === 'mc' || q.vorm === 'gat') return q.o.find(o => o.ok).t;
  if (q.vorm === 'wn') return { waar: 'Waar', niet: 'Niet waar', staat: 'Staat niet in de tekst' }[q.ok];
  return '';
}
function antwoord(knop, k){
  if (SES.klaar || knop.disabled || knop.classList.contains('uit')) return;
  const { q } = SES.item, vh = q.vh || SES.item.tekst.vh;
  if (SES.modus === 'toets' && !isRij(q)) return kiesToets(knop, k);
  SES.poging++;
  const goed = isGoed(q, k);
  if (q.vorm === 'gat' && goed && $('#blGat')) { $('#blGat').textContent = q.woord; $('#blGat').classList.add('gevuld') }
  if (isRij(q)) return antwoordOrden(q, goed, k);
  if (goed) {
    knop.classList.add('goed');
    const b = bewijs(q); if (b) licht(`#blTekst .bl-z[data-a="${b[0]}"][data-z="${b[1]}"]`, 'bewijs');
    afronden(true, vh, `<div class="k-fb goed"><b>${SES.poging === 1 ? 'Goed zo!' : 'Nu goed!'}</b><p>${esc(q.uitleg)}</p></div>`);
    return;
  }
  knop.classList.add('fout'); zetUit(knop);
  toonFb();
  if (SES.poging === 1) {
    const a = alineaVan(q); if (a != null) licht(`#blTekst .bl-al[data-a="${a}"]`, 'licht');
    zetFb(`<div class="k-fb fout"><b>Nog niet goed. Probeer het nog een keer.</b><p>${esc(foutTip(q, k))}</p><p><b>Tip:</b> ${esc(q.hint)}</p></div>`);
    return;
  }
  // tweede fout: uitleg in drie stappen, bewijs oplichten, goede antwoord tonen
  const b = bewijs(q), a = alineaVan(q);
  if (b) licht(`#blTekst .bl-z[data-a="${b[0]}"][data-z="${b[1]}"]`, 'bewijs');
  if (q.vorm === 'klik') q.ok.forEach(o => licht(q.doel === 'woord' ? `#blTekst .bl-w[data-a="${o[0]}"][data-z="${o[1]}"][data-w="${normWoord(o[2])}"]` : `#blTekst .bl-z[data-a="${o[0]}"][data-z="${o[1]}"]`, 'goed'));
  if (q.vorm === 'mc' || q.vorm === 'gat') $$('#blAntw .k-optie').forEach(x => { if (q.o[+x.dataset.i].ok) x.classList.add('goed') });
  if (q.vorm === 'gat' && $('#blGat')) { $('#blGat').textContent = q.woord; $('#blGat').classList.add('gevuld') }
  if (q.vorm === 'wn') $$('#blAntw .k-optie').forEach(x => { if (x.dataset.k === q.ok) x.classList.add('goed') });
  const plek = a != null && SES.item.tekst.al.length > 1 ? `De vraag gaat over alinea ${a + 1}. Die licht op in de tekst.` : 'Lees de tekst nog eens. Het belangrijke stuk licht op.';
  const conclusie = q.vorm === 'klik' ? `Het goede antwoord is groen gemaakt in de tekst.` : `Het goede antwoord is: "${goedAntwoordTekst(q).replace(/\.$/, '')}".`;
  afronden(false, vh, `<div class="k-fb fout"><b>Zo vind je het antwoord:</b><ol class="bl-stappen"><li><b>Zoek de plek.</b> ${esc(plek)}</li><li><b>Lees het verband.</b> ${esc(q.uitleg)}</li><li><b>Conclusie.</b> ${esc(conclusie)}</li></ol></div>`);
}
function antwoordOrden(q, goed, k){
  const vh = q.vh || SES.item.tekst.vh, al = rijItems(q, SES.item.tekst);
  if (SES.modus === 'toets') return antwoordToets(q, goed, k);
  if (goed) return afronden(true, vh, `<div class="k-fb goed"><b>${SES.poging === 1 ? 'Goed zo!' : 'Nu goed!'}</b><p>${esc(q.uitleg)}</p></div>`);
  if (SES.poging === 1) {
    zetFb(`<div class="k-fb fout"><b>Nog niet goed. Probeer het nog een keer.</b><p>${esc(foutTip(q, k))}</p><p><b>Tip:</b> ${esc(q.hint)}</p></div>`);
    SES.rijtje = []; SES.tekenOrden(); toonFb(); return;
  }
  SES.rijtje = al.map((_, i) => i); SES.klaar = true; SES.tekenOrden(); $$('#blRij li').forEach(li => li.classList.add('goed'));
  if (q.vorm === 'schema') return afronden(false, vh, `<div class="k-fb fout"><b>Zo vul je het schema in:</b><ol class="bl-stappen"><li><b>Lees per stuk.</b> Lees steeds één alinea en vraag je af: waar gaat dit stuk vooral over?</li><li><b>Lees het verband.</b> ${esc(q.uitleg)}</li><li><b>Conclusie.</b> Het goede schema staat nu ingevuld.</li></ol></div>`);
  afronden(false, vh, `<div class="k-fb fout"><b>Zo vind je de volgorde:</b><ol class="bl-stappen"><li><b>Zoek het begin.</b> Welke zin kan als eerste staan, zonder dat je iets anders hoeft te weten?</li><li><b>Lees het verband.</b> ${esc(q.uitleg)}</li><li><b>Conclusie.</b> De goede volgorde staat nu bovenaan.</li></ol></div>`);
}
// Instaptoets en niveautoets werken zoals in Rekenen en Taal: geen hints, geen tweede kans en geen goed/fout
// na elke vraag. Het kind kiest een antwoord (en mag nog wisselen) en gaat dan verder. De balk bovenaan kleurt
// groen of rood. Aan het eind kun je elke foute vraag openklikken: jouw antwoord, het goede antwoord en waarom.
function kiesToets(knop, k){
  $$('#blAntw .gekozen, #blTekst .gekozen').forEach(e => e.classList.remove('gekozen'));
  knop.classList.add('gekozen');
  SES.keuze = { k, gegeven: SES.item.q.vorm === 'klik' ? knop.textContent.trim() : null };
  const laatste = SES.i + 1 >= SES.rij.length;
  if (!$('#blVerder')) {
    $('#blKnoppen').innerHTML = `<button class="on-knop on-knop-actie" id="blVerder">${laatste ? 'Klaar' : 'Volgende vraag →'}</button>`;
    $('#blVerder').onclick = () => { const { q } = SES.item; antwoordToets(q, isGoed(q, SES.keuze.k), SES.keuze.k, SES.keuze.gegeven) };
    const v = $('#blVerder'); if (window.innerWidth < 900) setTimeout(() => v.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
  }
}
function antwoordToets(q, goed, k, gegeven){
  if (SES.klaar) return;
  SES.klaar = true; SES.res.push(goed);
  const tekst = SES.item.tekst;
  if (goed) SES.goed++;
  else SES.mis.push({ tekst, q, vh: q.vh || tekst.vh, gegeven: gegeven || gegevenTekst(q, k, tekst) });
  SES.i++; volgende();
}
const WN_TEKST = { waar: 'Waar', niet: 'Niet waar', staat: 'Staat niet in de tekst' };
function gegevenTekst(q, k, tekst){
  if (q.vorm === 'mc' || q.vorm === 'gat') return q.o[k].t;
  if (q.vorm === 'wn') return WN_TEKST[k];
  if (isRij(q)) { const it = rijItems(q, tekst); return q.vorm === 'schema' ? q.vakken.map((v, n) => `${v}: ${it[k[n]]}`) : k.map(i => it[i]) }
  return '';
}
function goedTekst(q, tekst){
  if (q.vorm === 'klik') return q.doel === 'woord' ? q.ok[0][2] : tekst.al[q.ok[0][0]][q.ok[0][1]];
  if (isRij(q)) { const it = rijItems(q, tekst); return q.vorm === 'schema' ? q.vakken.map((v, n) => `${v}: ${it[n]}`) : it.slice() }
  return goedAntwoordTekst(q);
}
// De foute vragen om open te klikken, onder de uitslag van een toets.
function foutenHtml(mis){
  if (!mis || !mis.length) return '';
  const antw = a => Array.isArray(a) ? `<ol>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : `<b>${esc(String(a).replace(/\.$/, ''))}</b>`;
  return jongTekst(`<div class="bl-fouten"><h2>Leer van je fouten</h2><p class="zacht klein">Tik op een vraag. Je ziet dan het goede antwoord en waarom het zo is.</p>
    ${mis.map((m, n) => {
      const { q, tekst } = m, b = q.vorm === 'klik' || isRij(q) ? null : bewijs(q), zin = b && tekst.al[b[0]] ? tekst.al[b[0]][b[1]] : '';
      const vraag = q.vorm === 'wn' ? `Klopt dit? “${q.v}”` : q.v;
      return `<details class="bl-fout"><summary><span class="bl-foutnr">${n + 1}</span><span>${esc(vraag)}</span></summary><div class="bl-foutin">
        <p class="zacht klein">Uit de tekst: ${esc(tekst.titel || '')} · ${esc(BL_VH[m.vh].naam)}</p>
        <div class="bl-antw jij"><span>Jouw antwoord</span>${antw(m.gegeven || '–')}</div>
        <div class="bl-antw goed"><span>Goed antwoord</span>${antw(goedTekst(q, tekst))}</div>
        ${zin ? `<div class="bl-antw"><span>In de tekst staat</span><i>“${esc(zin)}”</i></div>` : ''}
        <div class="bl-antw"><span>Waarom?</span>${esc(q.uitleg)}</div></div></details>`;
    }).join('')}</div>`);
}
function afronden(goed, vh, fb){
  SES.klaar = true;
  const telt = goed && SES.poging === 1, item = SES.item;
  $$('#blAntw .k-optie').forEach(e => { e.disabled = true });
  $$('#blTekst [role="button"]').forEach(zetUit);
  if (SES.tekenOrden && isRij(SES.item.q)) SES.tekenOrden();
  zetFb(fb); toonFb();
  if (item.micro || SES.isExtra) B.micro[item.tekst.id] = nu();
  if (SES.modus === 'herhaal' && !SES.isExtra) vhNaHerhaal(vh, telt);
  else if (!SES.isExtra) vhNaVraag(vh, telt);
  if (!SES.isExtra && telt) SES.goed++;
  if (!SES.isExtra) SES.res.push(telt);
  const vandaag = new Date().toISOString().slice(0, 10); if (!B.dagen.includes(vandaag)) B.dagen = B.dagen.concat(vandaag).slice(-60);
  blBewaar();
  const knoppen = [];
  if (!telt && !SES.isExtra) knoppen.push(`<button class="on-knop on-knop-actie" id="blExtra">Probeer een vergelijkbare opgave</button>`);
  const laatste = !SES.isExtra && SES.i + 1 >= SES.rij.length;
  knoppen.push(`<button class="on-knop ${knoppen.length ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blVerder">${SES.isExtra ? 'Terug naar de tekst →' : laatste ? 'Klaar, bekijk je resultaat' : 'Volgende vraag →'}</button>`);
  $('#blKnoppen').innerHTML = knoppen.join('');
  if ($('#blExtra')) $('#blExtra').onclick = () => { const m = kiesMicro(vh, SES.vormen, item.tekst.id); SES.extra = { tekst: m, q: m.q, micro: true }; SES.i++; volgende() };
  $('#blVerder').onclick = () => { if (!SES.isExtra) SES.i++; volgende() };
  ($('#blExtra') || $('#blVerder')).focus();
}
function klaar(){
  const s = SES; SES = null;
  if (s.instap) return instapVerder(s);
  if (s.modus === 'toets') return toetsUitslag(s);
  if (s.modus === 'tekst') { B.klaar[s.tekst.id] = s.goed; blBewaar() }
  const n = s.rij.length, r = s.modus === 'tekst' ? BL_TEKSTEN.filter(x => x.thema === s.tekst.thema && x.niv === s.tekst.niv && !x.toets).sort((a, b) => a.nr - b.nr) : [];
  const verder = s.modus === 'tekst' ? r.find(x => x.nr > s.tekst.nr && B.klaar[x.id] == null) : null;
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">${s.goed === n ? '🌟' : '📖'}</span>
    <h1>${s.modus === 'herhaal' ? 'Herhaling klaar' : 'Tekst uitgelezen'}</h1>
    <p>Je had er <b>${s.goed} van de ${n}</b> in één keer goed.</p>
    <p class="zacht">${s.goed === n ? 'Knap gelezen! Je hebt overal het bewijs gevonden.' : 'Wat nog lastig was, komt later terug in een korte nieuwe tekst. Zo onthoud je het beter.'}</p>
    <div class="k-knoppen midden">${verder ? `<button class="on-knop on-knop-actie" id="blDoor">Lees tekst ${verder.nr}: ${esc(verder.titel)}</button>` : ''}<button class="on-knop ${verder ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blThuis">Naar het overzicht</button></div></div>${voet()}`);
  if (verder) $('#blDoor').onclick = () => startTekst(verder);
  $('#blThuis').onclick = thuis;
}

function toetsUitslag(s){
  const n = s.rij.length, gehaald = s.goed / n >= BL_TOETS_GRENS;
  B.toets = (B.toets || []).concat({ d: new Date().toISOString().slice(0, 10), g: s.goed, n, niv: B.niv, v: s.versie }).slice(-20);
  const was = B.niv;
  if (gehaald) { B.niv = Math.min(BL_NIV_MAX, B.niv + 1); B.hoogst = Math.max(B.hoogst || 0, B.niv) }
  s.mis.forEach(m => { const x = vhVan(m.vh); x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG });   // wat misging, komt terug in het herhalen
  blBewaar();
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">${gehaald ? '🏅' : '📖'}</span>
    <h1>${gehaald ? 'Niveautoets gehaald!' : 'Nog even oefenen'}</h1>
    <p>Je had er <b>${s.goed} van de ${n}</b> goed. Nodig: ${Math.ceil(BL_TOETS_GRENS * n)}.</p>
    <p class="zacht">${gehaald ? `Vanaf nu lees je de teksten van groep ${groepVanNiv(B.niv)}.${B.niv === BL_KRITISCH_VANAF && was < BL_KRITISCH_VANAF ? ' Je oefent er ook met feit en mening.' : ''}` : 'Lees nog een paar teksten en herhaal wat lastig was. Daarna kun je de toets opnieuw doen.'}</p>
    ${foutenHtml(s.mis)}
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blThuis">Naar het overzicht</button></div></div>${voet()}`);
  $('#blThuis').onclick = thuis;
}

if (typeof document !== 'undefined' && document.getElementById('app')) blStart();
