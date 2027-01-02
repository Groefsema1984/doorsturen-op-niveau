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
  kritisch: 'Een feit kun je controleren. Een mening is wat iemand ervan vindt.',
  tegen: 'Dat klopt niet met wat er in de tekst staat. Zoek de zin erover en lees hem nog eens.',
  verteller: 'Staat er "ik", of "hij" of "zij"? En lees je de gedachten van één persoon of van meer personen?',
  begrip: 'Dat begrip betekent iets anders. Kijk nog eens goed wat er in de tekst gebeurt.',
  rijm: 'Zeg de woorden hardop. Klinkt het eind van de woorden hetzelfde?',
  vertellerJong: 'Wie zegt "ik" in het verhaal? Lees de eerste zinnen nog eens.'   // verteller-tip voor groep 3-8 (keuring 16, ronde 3)
};
// Tekststructuren met een vast plaatje (verbeterplan 10-12-2026). Elke tekst van groep 5-8 heeft er één (veld struct).
const BL_STRUCT = {
  opsomming:    { naam: 'Opsomming',             ic: '• • •',     kort: 'een paar dingen na elkaar',      uitleg: 'De tekst noemt een paar dingen, kenmerken of tips na elkaar. Signaalwoorden: ook, bovendien, ten eerste.' },
  tijd:         { naam: 'Tijdsvolgorde',         ic: '1 → 2 → 3', kort: 'eerst, daarna, tot slot',        uitleg: 'De tekst vertelt wat er na elkaar gebeurt, of welke stappen je na elkaar zet. Signaalwoorden: eerst, daarna, later, in 1953.' },
  oorzaak:      { naam: 'Oorzaak en gevolg',     ic: 'A ⇒ B',     kort: 'waardoor iets gebeurt',          uitleg: 'De tekst legt uit waardoor iets gebeurt of hoe iets werkt. Signaalwoorden: doordat, daardoor, omdat, dus.' },
  probleem:     { naam: 'Probleem en oplossing', ic: '? → !',     kort: 'wat er mis is en wat helpt',     uitleg: 'De tekst beschrijft een probleem en daarna wat je eraan kunt doen. Signaalwoorden: het probleem is, daarom, een oplossing.' },
  vergelijking: { naam: 'Vergelijking',          ic: 'A ⇄ B',     kort: 'verschillen of voor- en nadelen', uitleg: 'De tekst zet dingen naast elkaar: overeenkomsten en verschillen, of voor- en nadelen. Signaalwoorden: maar, terwijl, net als, aan de andere kant.' },
  betoog:       { naam: 'Mening met argumenten', ic: '! + 1 2 3', kort: 'de schrijver wil je overtuigen', uitleg: 'De schrijver geeft een mening en probeert je met argumenten te overtuigen. Signaalwoorden: ik vind, daarom, kortom.' }
};
// Foute keuzes per structuur: duidelijk andere opbouwen, zodat er één goed antwoord is.
const BL_STRUCT_AFL = { opsomming: ['tijd', 'betoog', 'vergelijking'], tijd: ['betoog', 'vergelijking', 'probleem'], oorzaak: ['tijd', 'betoog', 'vergelijking'], probleem: ['tijd', 'vergelijking', 'betoog'], vergelijking: ['tijd', 'oorzaak', 'probleem'], betoog: ['tijd', 'opsomming', 'oorzaak'] };
const BL_SOORT = { betoog: 'Betoog', column: 'Column', nieuws: 'Nieuwsbericht', instructie: 'Instructie', brief: 'Brief', mail: 'E-mail', gedicht: 'Gedicht', interview: 'Interview', tabel: 'Tekst met tabel', verhaal: 'Verhaal', twee: 'Twee teksten', beschouwing: 'Beschouwing' };
// Boekentips om te lenen in de bibliotheek: bekende kinderboeken, per twee groepen.
const BL_BOEKEN = {
  jong: [['Jip en Janneke', 'Annie M.G. Schmidt', 'Korte verhaaltjes om samen of zelf te lezen.'], ['Kikker', 'Max Velthuijs', 'Prentenboeken over Kikker en zijn vrienden.'], ['Dikkie Dik', 'Jet Boeke', 'Korte verhalen over een grote rode kat.'], ['Nijntje', 'Dick Bruna', 'Om voor te lezen en daarna zelf te lezen.']],
  midden: [['Dolfje Weerwolfje', 'Paul van Loon', 'Spannend en grappig over een kleine weerwolf.'], ['Pluk van de Petteflet', 'Annie M.G. Schmidt', 'Pluk woont in een torenkamer en beleeft van alles.'], ['Mees Kees', 'Mirjam Oldenhave', 'Over een meester die anders is dan anderen.'], ['De Gorgels', 'Jochem Myjer', 'Over kleine wezentjes die kinderen beschermen.']],
  oud: [['Koning van Katoren', 'Jan Terlouw', 'Stach moet zeven opdrachten volbrengen om koning te worden.'], ['Oorlogswinter', 'Jan Terlouw', 'Michiel in de laatste winter van de Tweede Wereldoorlog.'], ['Kruistocht in spijkerbroek', 'Thea Beckman', 'Dolf reist met een tijdmachine en belandt bij een kinderkruistocht.'], ['Het leven van een Loser', 'Jeff Kinney', 'Het grappige dagboek van Greg.']],
  vo: [['Oorlogsgeheimen', 'Jacques Vriens', 'Tuur ontdekt in de oorlog een geheim over zijn vriendin Maartje.'], ['Het boek van alle dingen', 'Guus Kuijer', 'Thomas ziet dingen die anderen niet zien, in een streng gelovig gezin.'], ['De jongen in de gestreepte pyjama', 'John Boyne', 'Een vriendschap aan twee kanten van een prikkeldraad.'], ['Wonder', 'R.J. Palacio', 'August gaat voor het eerst naar een gewone school.'], ['De Hongerspelen', 'Suzanne Collins', 'Katniss moet overleven in een wrede wedstrijd.'], ['Het Achterhuis', 'Anne Frank', 'Het dagboek van Anne in het Achterhuis.']]
};
const BL_GROEPEN = [3, 4, 5, 6, 7, 8];
// Middelbare school (fase 1 VO, vmbo-niveau 2F): klas 1 = 9, klas 2 = 10, klas 3 = 11, klas 4 vmbo = 12. Havo/vwo bovenbouw volgt.
const BL_KLASSEN = [9, 10, 11, 12];
// Bovenbouw havo en vwo (fase 2 en 3 VO): havo 4 = 13, havo 5 = 14, vwo 4 = 15, vwo 5 = 16, vwo 6 = 17.
// Een klas verschijnt pas in het keuzemenu als het niveau waarop die klas begint helemaal gevuld is.
const BL_BOVENBOUW = [13, 14, 15, 16, 17];
const BL_BB_NIV = { 13: 10, 14: 11, 15: 10, 16: 11, 17: 12 };
const BL_BB_NAAM = { 13: 'havo 4', 14: 'havo 5', 15: 'vwo 4', 16: 'vwo 5', 17: 'vwo 6' };
const nivKlaar = n => (n >= 7 && typeof BL_VO_KLAAR !== 'undefined' && BL_VO_KLAAR && !globalThis.BL_VO) || BL_TEKSTEN.filter(t => t.niv === n && !t.toets && !t.instap).length >= 24;   // VO nog niet geladen: bl-teksten-vo.js heeft alle niveaus
const bovenbouwOpen = () => BL_BOVENBOUW.filter(g => nivKlaar(BL_BB_NIV[g]));
const lijstNamen = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' en ' + l[l.length - 1];
// De klassen verschijnen pas in het keuzemenu als niveau 7-9 helemaal gevuld is (24 teksten per niveau).
const voKlaar = () => (typeof BL_VO_KLAAR !== 'undefined' && BL_VO_KLAAR) || [7, 8, 9].every(n => BL_TEKSTEN.filter(t => t.niv === n && !t.toets && !t.instap).length >= 24);   // VO-inhoud staat in bl-teksten-vo.js en wordt pas geladen als het nodig is
const naamGroep = g => g <= 8 ? `groep ${g}` : g === 12 ? 'klas 4 vmbo' : BL_BB_NAAM[g] || `klas ${g - 8}`;
const naamNiv = n => n <= 6 ? `groep ${n + 2}` : n === 9 ? 'klas 3 en 4 vmbo' : n === 10 ? 'havo 4 en vwo 4' : n === 11 ? 'havo 5 en vwo 5' : n === 12 ? 'vwo 6' : `klas ${n - 6}`;
const hoofd = t => t.charAt(0).toUpperCase() + t.slice(1);
const isVO = () => B.niv >= 7;
const BL_NIV_MAX = 12;                      // niveau 7-9 = vmbo (2F), 10-11 = havo (3F), 12 = vwo (4F)
const groepVanNiv = n => n + 2;
const nivVanGroep = g => BL_BB_NIV[g] || Math.min(g - 2, 9);
// Hoogste niveau per leerroute: klas 4 vmbo stopt bij 9, havo bij 11, de rest (onderbouw en vwo) bij 12.
const nivMax = () => B.groep === 12 ? 9 : B.groep === 13 || B.groep === 14 ? 11 : BL_NIV_MAX;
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
// Zwakke examenbegrippen (uit het oefenexamen) komen ook terug in het herhalen, met hetzelfde ritme. Twee keer achter
// elkaar goed in het herhalen, of het begrip zelf goed oefenen: dan is het niet meer zwak.
const BL_BG_KLAAR = 2;
const teHerhalenBegrip = () => (B.zwak || []).filter(id => typeof begripVan === 'function' && begripVan(id) && B.bg && B.bg[id] && B.bg[id].due && B.bg[id].due <= nu());
function bgZwak(id){ B.bg = Object.assign({}, B.bg); const x = B.bg[id] || { i: 0 }; B.bg[id] = { i: x.i || 0, stap: 0, due: nu() + BL_RITME[0] * BL_DAG } }
function bgNaHerhaal(id, goed){
  B.bg = Object.assign({}, B.bg); const x = B.bg[id] || { i: 0, stap: 0 }; x.i = (x.i || 0) + 1;
  if (goed) { x.stap = (x.stap || 0) + 1; x.due = x.stap >= BL_BG_KLAAR ? 0 : nu() + BL_RITME[x.stap] * BL_DAG; if (x.stap >= BL_BG_KLAAR) B.zwak = (B.zwak || []).filter(z => z !== id) }
  else { x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG }
  B.bg[id] = x;
}

// Een korte oefentekst kiezen: zelfde niveau (anders het dichtstbijzijnde, liefst lager) en deelvaardigheid, het langst niet gezien; houdt de afwisselregel aan.
// Ook de vragen die erna komen tellen mee (ronde 28-12: wn, mc, extra mc, mc gaf drie keuzevragen op rij).
const BL_MICRO_VERS = 60 * 60 * 1000;
function kiesMicro(vh, vormen, nietId, erna){
  const drie = v => { const n = vormen.slice(-2).concat([v], (erna || []).slice(0, 2)); for (let i = 2; i < n.length; i++) if (isKeuze(n[i]) && isKeuze(n[i - 1]) && isKeuze(n[i - 2])) return true; return false };
  const alle = BL_MICRO.filter(m => m.vh === vh && m.id !== nietId);
  const afst = m => Math.abs(m.niv - B.niv) * 2 + (m.niv > B.niv ? 1 : 0);
  const best = Math.min(...alle.map(afst));
  let kand = alle.filter(m => afst(m) === best);
  // Een oefentekst die het kind het afgelopen uur al deed, komt niet meteen terug (melding 28-12: dezelfde vraag twee keer).
  // Liever een andere oefentekst van dezelfde soort, eventueel een niveau ernaast; pas als er niets anders past, een herhaling.
  const vers = m => !((B.micro[m.id] || 0) > nu() - BL_MICRO_VERS);
  const dichtst = r => r.sort((x, y) => afst(x) - afst(y)).filter((m, i, rr) => afst(m) === afst(rr[0]));
  let goedeVorm = kand.filter(m => !drie(m.q.vorm) && vers(m));
  if (!goedeVorm.length) goedeVorm = dichtst(alle.filter(m => !drie(m.q.vorm) && vers(m)));
  if (!goedeVorm.length) goedeVorm = kand.filter(m => !drie(m.q.vorm));
  if (!goedeVorm.length) goedeVorm = dichtst(alle.filter(m => !drie(m.q.vorm)));
  if (goedeVorm.length) kand = goedeVorm;
  return kand.map(m => [(B.micro[m.id] || 0) + Math.random(), m]).sort((a, b) => a[0] - b[0])[0][1];
}

// ---------- tekenen ----------
let BL_VRIJ_TEKST = null;   // de tekst bij een scherm met een tekstvak (schrijf, schrijfOpen)
// Korte melding onderin (zelfde stijl als kerst.js, klasse k-melding uit app.css), bijvoorbeeld als voorlezen even niet lukt (keuring 16, 1-1-2027)
function melding(t, ms){ try { document.querySelectorAll('.k-melding').forEach(x => x.remove()); const m = document.createElement('div'); m.className = 'k-melding'; m.setAttribute('role', 'status'); m.textContent = t; document.body.appendChild(m); setTimeout(() => m.remove(), ms || 4000) } catch (e) { } }
function app(html, breed){ stopVoorlezen(); BL_VRIJ_TEKST = null;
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
const voorleesZinnen = stukken => stukken.map(t => String(t).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ')).flatMap(t => aoedeZinnen(t)).map(z => z.replace(/\s+/g, ' ').trim()).filter(z => /[A-Za-zÀ-ÿ0-9]/.test(z));
// Plaatjes (emoji) worden nooit voorgelezen; een tabelrij zonder kop leest alleen de waarden.
// Wat de knop "Lees de tekst voor" voorleest: titel en alle zinnen; bij een gatentekst staat er "leeg vakje" op de plek van het woord.
function voorleesTekst(tekst, q, orden){
  if (q.vorm === 'orden') return ['De zinnen staan door elkaar.'].concat((orden || tekst.al[0].map((_, i) => i)).map(i => tekst.al[0][i]));
  const kop = tekst.titel ? (/[.!?]$/.test(tekst.titel) ? tekst.titel : tekst.titel + '.') : '';
  const deel = a => { const d = (tekst.delen || []).find(x => x.van === a); return d ? [`${d.naam}: ${d.titel}.`] : [] };
  const tabel = tekst.tabel ? [tekst.tabel.titel ? tekst.tabel.titel + '.' : 'Tabel.'].concat(tekst.tabel.rijen.map(r => r.map((c, i) => tekst.tabel.kop[i] ? `${tekst.tabel.kop[i]}: ${c}` : c).join(', ') + '.')) : [];
  return [kop].concat(tekst.al.flatMap((al, a) => deel(a).concat(al.map((z, i) => q.vorm === 'gat' && q.plek[0] === a && q.plek[1] === i ? z.replace(q.woord, 'leeg vakje') : z))), tabel).filter(Boolean);
}
// Wat de knop "Lees de vraag voor" voorleest: de vraag en daarna elke keuze als eigen zin.
function voorleesVraag(q, volg, zelf){
  // Zelf lezen (begin groep 3, tekst.begin): lezen is dan de oefening, dus alleen de vraag, geen keuzes.
  if (zelf) return [q.vorm === 'wn' ? 'Klopt deze zin met de tekst?' : q.v];
  if (q.vorm === 'wn') return ['Klopt deze zin met de tekst?', q.v];
  const punt = t => /[.!?]$/.test(t) ? t : t + '.';
  return [q.v].concat(q.o ? (volg || q.o.map((_, i) => i)).map(i => punt(q.o[i].t)) : []);
}
// Wat het kind zelf typt (eigen vraag, zin of examenantwoord) gaat nooit naar de voorleesstem: de opnames zijn openbaar
// (thread 19, 1-1-2027). Het voorlezen leest alleen vaste teksten; deze rem haalt voor de zekerheid elke zin weg waarin
// iets staat wat in een tekstvak op het scherm is getypt (class="vrij"), tenzij het een vaste opname van onze eigen tekst is.
function blZonderVrij(rij, eigen){
  const vrij = [...document.querySelectorAll('textarea, input.vrij, .vrij')].map(e => String(('value' in e ? e.value : e.textContent) || '').replace(/\s+/g, ' ').trim().toLowerCase().replace(/^[\s"“'.,;:!?]+|[\s"”'.,;:!?]+$/g, '')).filter(v => v.length >= 3);
  if (!vrij.length) return rij;
  let bekend = '';   // de vaste tekst en vragen van de huidige tekst: een overgetypte zin daaruit verraadt niets van het kind (keuring 16)
  try { const t = BL_VRIJ_TEKST || (typeof SES !== 'undefined' && SES && (SES.tekst || (SES.item && SES.item.tekst))); if (t) bekend = JSON.stringify(t).replace(/\\"/g, '"').toLowerCase().replace(/\s+/g, ' ') } catch (e) { }
  return rij.filter(z => { if (eigen && eigen(z)) return true;   // vaste opname van onze eigen tekst: gaat niet naar de server
    const l = z.toLowerCase(), kaal = l.replace(/^[\s"“'.,;:!?]+|[\s"”'.,;:!?]+$/g, '');
    if (kaal.length >= 12 && bekend.includes(kaal)) return true;
    return !vrij.some(v => l.includes(v) || (v.length >= 12 && v.includes(l) && l.length >= 12)) });
}
async function leesVoor(stukken){
  aoedeStop(); aoedeOntgrendel(); laadOpnames(); const beurt = AOEDE.beurt; AOEDE.bezig = true;
  const t = leesTempo(), eigen = z => BL_OPNAMES && BL_OPNAMES.has(zinSleutel(z)), rij = blZonderVrij(voorleesZinnen(stukken), eigen);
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
    // laadt stem.op-niveau.nl of stem2.op-niveau.nl niet? Dan dezelfde opname van Supabase (veld reserve, thread 20, 1-1-2027)
    const res = url && AOEDE.reserve && AOEDE.reserve.get(url);
    if (res && await aoedeSpeel(res, Math.max(0.8, Math.min(1, t + 0.05)))) { aoedeBalkZinKlaar(); continue }
    if (beurt !== AOEDE.beurt) return;
    if (!url && !AOEDE.vol) { await new Promise(r => setTimeout(r, 1500)); if (beurt !== AOEDE.beurt) return; const u2 = await aoedeUrl(z, 'nl');
      if (u2 && await aoedeSpeel(u2, Math.max(0.8, Math.min(1, t + 0.05)))) { aoedeBalkZinKlaar(); continue } }
    if (beurt !== AOEDE.beurt) return;
    // nooit de computerstem (vaste regel Sander 12-12): stoppen met een korte melding
    AOEDE.bezig = false; aoedeBalkStop(false);
    try { if (typeof melding === 'function') melding('Voorlezen lukt nu even niet. Probeer het zo nog eens.', 4000); } catch (e) { }
    return;
  }
  if (beurt === AOEDE.beurt) { AOEDE.bezig = false; aoedeBalkStop(true) }
}
function stopVoorlezen(){ try { aoedeStop() } catch (e) {} }
const kanVoorlezen = () => typeof Audio !== 'undefined' || 'speechSynthesis' in window;

// ---------- schermen ----------
// Groep één keer kiezen; elk nieuw schooljaar (vanaf 1 augustus) gaat die vanzelf een groep hoger (Sander 25-12).
// Bij een ouder- of schoolaccount bepaalt de server de groep (die schuift daar zelf door); dan schuift BL niet zelf.
// Na groep 8 komt klas 1, dan klas 2 en 3. Het schooltype (vmbo, havo of vwo) vraagt de app één keer bij de stap naar klas 1
// (B.st, of 'opn-groep-niveau' van het startscherm). Daarmee gaat klas 3 vanzelf naar vmbo 4, havo 4 of vwo 4, en havo en vwo door tot het examenjaar.
// Zonder schooltype blijft groep 8 staan tot die keuze er is (zelfde regel als het startscherm, thread 20).
const blSchooljaar = (d = new Date()) => d.getFullYear() - (d.getMonth() < 7 ? 1 : 0);
const BL_VOLGENDE_GROEP = { 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 13: 14, 15: 16, 16: 17 };
const BL_NA_KLAS3 = { vmbo: 12, havo: 13, vwo: 15 };
function blSchooltype(){
  if (B.st && BL_NA_KLAS3[B.st]) return B.st;
  try { const t = String(localStorage.getItem('opn-groep-niveau') || '').toLowerCase(); if (BL_NA_KLAS3[t]) return t } catch (e) {}
  return '';
}
const blVolgendeGroep = g => g === 11 ? BL_NA_KLAS3[blSchooltype()] || 0 : g === 8 && !blSchooltype() ? 0 : BL_VOLGENDE_GROEP[g] || 0;
function blNieuwSchooljaar(nu = new Date()){
  const jaar = blSchooljaar(nu);
  if (!B.groep) return false;
  if (!B.gj || (typeof blGekoppeld === 'function' && blGekoppeld())) { if (B.gj !== jaar) { B.gj = jaar; blBewaar() } return false }
  let g = B.groep, stap = 0;
  while (B.gj + stap < jaar && blVolgendeGroep(g) && (blVolgendeGroep(g) <= 8 || voKlaar()) && (blVolgendeGroep(g) <= 12 || bovenbouwOpen().includes(blVolgendeGroep(g)))) { g = blVolgendeGroep(g); stap++ }
  // wacht op de keuze vmbo, havo of vwo (groep 8 of klas 3): dat schooljaar telt dan nog niet, zodat de stap volgt zodra de keuze er is
  const wacht = B.gj + stap < jaar && (g === 8 || g === 11) && !blSchooltype();
  B.gj = wacht ? B.gj + stap : jaar;
  if (g === B.groep) { blBewaar(); return false }
  B.groep = g; B.niv = Math.min(nivMax(), Math.max(B.niv || 0, nivVanGroep(g)));
  blBewaar(); return true;
}
function blStart(){
  laadOpnames();
  blNieuwSchooljaar();
  if (typeof blGzStart === 'function' && blGzStart()) return;
  if (typeof blAppStart === 'function' && blAppStart()) return;
  if (!B.groep) return kiesGroep();
  thuis();
}
function kiesGroep(){
  // Groep al gekozen in de app (OPN_GROEP, zie bl-app.js): die staat dan klaar. Een eigen keuze gaat voor.
  const voor = B.groep || (BL_GROEPEN.includes(globalThis.OPN_GROEP) ? OPN_GROEP : 0);
  app(`<section class="bl-held"><span class="on-label geel">Nieuw</span><h1>Begrijpend lezen</h1>
    <p>Lees korte en lange teksten over één onderwerp tegelijk. Bij elke vraag zoek je het bewijs in de tekst. Gaat het mis, dan krijg je eerst een hint en daarna uitleg in drie stappen.</p></section>
    <div class="k-kaart"><h2>${voKlaar() ? 'In welke groep of klas zit je?' : 'In welke groep zit je?'}</h2><p class="zacht">Dan krijg je teksten op jouw niveau.</p>
    <select id="blGroepKies" class="bl-kies" aria-label="${voKlaar() ? 'Groep of klas' : 'Groep'}"><option value="" disabled ${voor ? '' : 'selected'}>Kies…</option><optgroup label="Basisschool">${BL_GROEPEN.map(g => `<option value="${g}"${g === voor ? ' selected' : ''}>Groep ${g}</option>`).join('')}</optgroup>${voKlaar() ? `<optgroup label="Middelbare school">${BL_KLASSEN.map(g => `<option value="${g}"${g === voor ? ' selected' : ''}>${hoofd(naamGroep(g))}</option>`).join('')}</optgroup>` : ''}${voKlaar() && bovenbouwOpen().length ? `<optgroup label="Havo en vwo, bovenbouw">${bovenbouwOpen().map(g => `<option value="${g}"${g === voor ? ' selected' : ''}>${hoofd(naamGroep(g))}</option>`).join('')}</optgroup>` : ''}</select>
    <p class="k-fb fout" id="blGroepFout" role="alert" hidden>Kies eerst je groep.</p>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blGroepOk">Verder</button></div>
    ${!voKlaar() ? '<p class="zacht klein">De middelbare school volgt later.</p>' : bovenbouwOpen().length < BL_BOVENBOUW.length ? `<p class="zacht klein">${bovenbouwOpen().length ? (l => hoofd(lijstNamen(l.map(naamGroep))) + (l.length > 1 ? ' volgen' : ' volgt') + ' later.')(BL_BOVENBOUW.filter(g => !bovenbouwOpen().includes(g))) : 'Havo en vwo vanaf klas 4 volgen later.'}</p>` : ''}</div>${voet()}`);
  $('#blGroepOk').onclick = () => {
    const g = +$('#blGroepKies').value; if (!g) { $('#blGroepFout').hidden = false; $('#blGroepKies').focus(); return }
    B.groep = g; B.gj = blSchooljaar(); B.niv = Math.max(nivVanGroep(B.groep), B.hoogst || 0); blBewaar(); (B.instap && B.instap.g === B.groep && !blTestAan()) || !instapTekst(B.niv) ? thuis() : instapKeuze() };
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
  const gezien = (s.instap.gezien || []).concat(s.rij.map(r => r.q.vh));   // welke soorten vragen echt gemaakt zijn (uitslag: alleen getoetste onderdelen)
  if (fase === 'begin' && s.goed >= 4) return startInstap(1, 'a', mis, { vorige: s.goed, vorigeN: s.rij.length, gezien });
  B.begin = fase === 'begin';
  if (fase === 'a' && s.goed >= 4 && instapTekst(niv + 1)) return startInstap(niv + 1, 'b', mis, { vorige: s.goed + (s.instap.vorige || 0), vorigeN: s.rij.length + (s.instap.vorigeN || 0), gezien });
  const gemeten = fase === 'b' ? (s.goed >= 4 ? niv : niv - 1) : s.goed <= 2 && niv > 1 ? niv - 1 : niv;
  // instaptoets opnieuw (onder Niveaus): alleen omhoog, nooit onder het niveau dat het kind al had (keuring 16, balk-groep)
  const uit = B.instapWas ? Math.max(gemeten, B.instapWas) : gemeten; delete B.instapWas;
  // omhoog: dit was een herhaalde instaptoets en het niveau ging omhoog; dan mag hij meteen weer (Sander 28-12)
  const voor = B.niv, eerder = !!(B.instap && !B.instap.overgeslagen && B.instap.g === B.groep);
  B.niv = uit; if (uit > start) B.hoogst = Math.max(B.hoogst || 0, uit);
  B.instap = { d: new Date().toISOString().slice(0, 10), t: nu(), g: B.groep, niv: uit, omhoog: eerder && uit > voor };
  mis.forEach(m => { const x = vhVan(m.vh); x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG });
  blBewaar();
  if (blTestAan() && blTestKlaar(uit, mis, gezien)) return;
  const tekst = gemeten < uit && uit > voor ? `Deze teksten waren nog best lastig. Toch lees je verder met de teksten van ${naamNiv(uit)}, want dat niveau had je al gehaald. Oefen rustig verder, dan gaat het steeds beter.`
    : gemeten < uit ? `Deze teksten waren nog best lastig. Je blijft bij de teksten van ${naamNiv(uit)}. Oefen rustig verder, dan gaat het steeds beter.`
    : B.begin ? 'Je begint met korte teksten. Gaat dat goed? Dan krijg je langere teksten.'
    : uit > start ? `Knap! Je leest al teksten van ${naamNiv(uit)}. Daar ga je mee verder.`
    : uit < start ? `Je begint met de teksten van ${naamNiv(uit)}. Zo bouw je het rustig op. Met de niveautoets ga je daarna weer een stap omhoog.`
    : `De teksten van ${naamNiv(uit)} passen precies bij jou.`;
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
  blHoudbaar();
  const her = teHerhalen().concat(teHerhalenBegrip());
  const reeks = t => BL_TEKSTEN.filter(x => !x.toets && x.thema === t.id && x.niv === B.niv).sort((a, b) => a.nr - b.nr);
  const niveau = B.niv !== nivVanGroep(B.groep) ? ` · leesniveau ${naamNiv(B.niv)}` : '';
  const themas = BL_THEMAS.filter(t => t.id !== 'nieuws' && reeks(t).length), nws = nieuwsTekst();
  const volgende = t => reeks(t).find(x => B.klaar[x.id] == null) || null;
  app(`<div class="bl-kop"><div><span class="on-label">${hoofd(naamGroep(B.groep))}${niveau}</span><h1>Begrijpend lezen</h1></div>
      </div>
    ${her.length ? `<button class="bl-herhaal" id="blHerhaal"><b>Herhalen · ${her.length} ${teHerhalenBegrip().length ? (her.length === 1 ? 'onderdeel' : 'onderdelen') : her.length === 1 ? 'vaardigheid' : 'vaardigheden'}</b><small>Korte nieuwe teksten om vast te houden wat je hebt geleerd.</small><span aria-hidden="true">→</span></button>` : ''}
    ${kanToets() ? `<button class="bl-toetskaart" id="blToets"><b>🏅 Niveautoets</b><small>Klaar voor de teksten van ${naamNiv(B.niv + 1)}? Lees nieuwe teksten, zonder hints.</small><span aria-hidden="true">→</span></button>` : ''}
    ${examenOpen() ? `<button class="bl-toetskaart" id="blExamen"><b>📝 Oefenexamen lezen ${examenNaam()}</b><small>Drie teksten en 18 vragen, zoals op het centraal examen. Daarna zie je per examenbegrip hoe het ging.</small><span aria-hidden="true">→</span></button>` : ''}
    ${langOpen() ? `<button class="bl-toetskaart" id="blLangExamen"><b>📚 Lang oefenexamen ${langNaam()}</b><small>${langTeksten().length} lange teksten en ${langTeksten().reduce((a, t) => a + t.vragen.length, 0)} vragen. De teksten zijn zo lang als op het echte examen. Een klok kan aan, als je wilt.</small><span aria-hidden="true">→</span></button>` : ''}
    ${nws ? `<button class="bl-toetskaart bl-nieuws" id="blNieuws"><b>📰 Nieuws van de maand</b><small>${esc(nws.titel)}${B.klaar[nws.id] != null ? ' · gelezen' : ''}</small><span aria-hidden="true">→</span></button>` : ''}
    <h2 class="bl-tussen">Kies een onderwerp</h2>
    <p class="zacht klein bl-tip">Lees de teksten van een onderwerp op volgorde. Wat je in tekst 1 leert, helpt je bij tekst 2 en 3.</p>
    ${themas.length ? '' : `<div class="k-kaart"><p>De teksten voor ${naamNiv(B.niv)} zijn nog in de maak.</p></div>`}
    <div class="bl-themas">${themas.map(t => { const r = reeks(t), v = volgende(t), n = r.filter(x => B.klaar[x.id] != null).length;
      return `<div class="bl-thema"><div class="bl-themakop"><span class="bl-ic" aria-hidden="true">${t.ic}</span><div><b>${esc(t.naam)}</b><small>${esc(isJong() && t.zinJong ? t.zinJong : t.zin)}</small></div></div>
        <ol class="bl-reeks">${r.map(x => `<li><button class="bl-tekstknop${B.klaar[x.id] != null ? ' klaar' : ''}${v === x ? ' nu' : ''}" data-t="${x.id}"><span class="bl-nr">${x.nr}</span><span>${esc(x.titel)}</span>${B.klaar[x.id] != null ? `<small>${B.klaar[x.id]}/${x.vragen.length} in één keer goed</small>` : ''}</button></li>`).join('')}</ol>
        <p class="zacht klein">${n} van de ${r.length} teksten gelezen</p></div>` }).join('')}</div>
    <h2 class="bl-tussen">Zo doe je dat</h2>
    <p class="zacht klein bl-tip">Kijk hoe een goede lezer het aanpakt. Daarna oefen je samen, en dan zelf.</p>
    <div class="bl-strats">${vhOpen().filter(k => BL_VOORDOEN.some(x => x.vh === k)).map(k => `<button class="bl-strat" data-s="${k}"><b>${BL_VH[k].naam}</b><small>Voordoen, samen, zelf</small></button>`).join('')}</div>
    ${begrippenOpen() ? `<h2 class="bl-tussen">Examenbegrippen</h2>
    <p class="zacht klein bl-tip">Deze woorden kom je tegen in toetsen en op het examen. Lees de uitleg, kijk naar het voorbeeld en oefen met een korte tekst.</p>
    <div class="bl-strats">${begrippenZicht().sort((a, b) => zwakBegrip(b.id) - zwakBegrip(a.id)).map(b => `<button class="bl-strat${zwakBegrip(b.id) ? ' zwak' : ''}" data-b="${b.id}"><b>${b.ic} ${esc(b.naam)}</b><small>${zwakBegrip(b.id) ? 'Oefen dit begrip: dit ging nog niet goed in je oefenexamen' : (B.begrip || {})[b.id] != null ? `Geoefend: ${B.begrip[b.id]} van ${b.oefen.vragen.length} in één keer goed` : esc(b.kort)}</small></button>`).join('')}</div>` : ''}
    <h2 class="bl-tussen">Lezen voor je plezier</h2>
    <div class="bl-plezier"><button class="bl-pleziertje" id="blVrij"><b>📚 Vrije leestekst</b><small>Een tekst zonder vragen. Gewoon lekker lezen.</small></button><button class="bl-pleziertje" id="blBoeken"><b>💡 Boekentips</b><small>Leuke boeken om te lenen in de bibliotheek.</small></button></div>
    <p class="zacht klein bl-tip bl-clib">Voor ouders: de teksten van ${naamNiv(B.niv)} passen ongeveer bij ${clibNiveau(B.niv)}. Dat kunt u gebruiken bij het kiezen van een boek. Dit is een indicatie, geen officiële CLIB-meting.</p>
    ${inschatHtml()}
    <h2 class="bl-tussen">Jouw leesvaardigheden</h2>
    <div class="bl-vhs">${vhOpen().map(k => `<div class="bl-vh">${ring(vhPct(k))}<div><b>${BL_VH[k].naam}</b><small>${BL_VH[k].uitleg}</small></div></div>`).join('')}</div>
    ${voet()}`);
  $$('[data-t]').forEach(b => b.onclick = () => startTekst(BL_TEKSTEN.find(x => x.id === b.dataset.t)));
  if ($('#blHerhaal')) $('#blHerhaal').onclick = startHerhaal;
  if ($('#blNieuws')) $('#blNieuws').onclick = () => startTekst(nws);
  if ($('#blToets')) $('#blToets').onclick = startToets;
  $$('[data-s]').forEach(b => b.onclick = () => startVoordoen(b.dataset.s));
  $$('[data-b]').forEach(b => b.onclick = () => startBegrip(b.dataset.b));
  if ($('#blExamen')) $('#blExamen').onclick = examenUitleg;
  if ($('#blLangExamen')) $('#blLangExamen').onclick = langExamenUitleg;
  $('#blVrij').onclick = vrijeTekst;
  $('#blBoeken').onclick = boekentips;
  if (typeof blSlimBegin === 'function') blSlimBegin();
}

// ---------- een tekst lezen ----------
// Eerst (bij de eerste tekst van een onderwerp) even nadenken over wat je al weet, dan de hele tekst rustig lezen,
// en pas dan de vragen. Lezen op een scherm gaat beter zonder haast en als je de tekst eerst helemaal leest.
function startTekst(tekst, direct){
  if (!direct && tekst.nr === 1 && BL_VOORKENNIS[tekst.thema] && !(B.vk || {})[tekst.thema + tekst.niv]) return voorkennis(tekst);
  if (!direct) return leesEerst(tekst);
  const rij = tekst.vragen.map(q => ({ tekst, q }));
  const heeftOpbouw = tekst.vragen.some(q => q.vorm === 'mc' && q.vh === 'structuur' && /structuur|opbouw|opgebouwd/i.test(q.v));   // dan is de schemavraag dubbel
  if (tekst.struct && tekst.niv >= 3 && !heeftOpbouw && tekst.soort !== 'twee') { const sq = structVraag(tekst), p = sq ? plekVoorKeuze(rij.map(x => x.q.vorm)) : -1; if (p >= 0) rij.splice(p, 0, { tekst, q: sq }) }
  // Bij één keuzevraag per tekst (vanaf groep 4) vraagt de app: hoe zeker ben je? Zo leer je je eigen begrip bewaken.
  const keuzes = rij.map((x, i) => isKeuze(x.q.vorm) ? i : -1).filter(i => i >= 0);
  SES = { modus: 'tekst', tekst, rij, i: 0, goed: 0, vormen: [], extra: null, kalI: B.niv >= 2 && keuzes.length >= 2 ? keuzes[1] : -1 };
  volgende();
}
function plekVoorKeuze(vormen){
  for (let p = vormen.length; p >= 1; p--) { const n = vormen.slice(); n.splice(p, 0, 'mc'); let ok = true; for (let i = 2; i < n.length; i++) if (isKeuze(n[i]) && isKeuze(n[i - 1]) && isKeuze(n[i - 2])) ok = false; if (ok) return p }
  return -1;
}
function structVraag(t){
  const s = BL_STRUCT[t.struct]; if (!s) return null;
  const o = [t.struct].concat(BL_STRUCT_AFL[t.struct]).map(k => Object.assign({ t: `${BL_STRUCT[k].ic}   ${BL_STRUCT[k].naam}: ${BL_STRUCT[k].kort}` }, k === t.struct ? { ok: 1 } : { f: 'structuur' }));
  return { vh: 'structuur', vorm: 'mc', struct: true, v: 'Welk schema past het best bij de opbouw van de hele tekst?', o,
    hint: 'Lees de eerste zin van elke alinea. Hoe horen de stukken bij elkaar?', uitleg: s.uitleg };
}
function voorkennis(tekst){
  const th = BL_THEMAS.find(t => t.id === tekst.thema) || {}, vk = BL_VOORKENNIS[tekst.thema];
  app(`<div class="k-kaart bl-vk"><span class="k-groot" aria-hidden="true">${th.ic || '💭'}</span>
    <span class="on-label">${esc(th.naam || '')}</span>
    <h1>Wat weet je al?</h1>
    <p>${isJong() ? 'Denk even na voordat je gaat lezen. Wat je al weet, helpt je om het stukje te snappen.' : 'Denk eerst na over wat je al weet over dit onderwerp. Dan begrijp je de tekst beter. Je hoeft niets op te schrijven.'}</p>
    <ul class="bl-vkvragen">${vk.v.map(v => `<li>${esc(v)}</li>`).join('')}</ul>
    <h2 class="bl-tussen">Woorden die je gaat tegenkomen</h2>
    <dl class="bl-woorden">${vk.w.map(([w, u]) => `<div><dt>${esc(w)}</dt><dd>${esc(u)}</dd></div>`).join('')}</dl>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blVkVerder">Ga lezen →</button></div></div>${voet()}`);
  $('#blVkVerder').onclick = () => { B.vk = Object.assign({}, B.vk, { [tekst.thema + tekst.niv]: 1 }); blBewaar(); leesEerst(tekst) };
}
function leesEerst(tekst){
  const eerste = B.klaar[tekst.id] == null;
  const tip = isJong() ? 'Lees het stukje rustig. Daarna komen de vragen. Je mag dan altijd terugkijken.'
    : `${eerste ? 'Kijk eerst naar de titel: waar denk je dat de tekst over gaat? Lees dan of je gelijk had. ' : ''}Lees de hele tekst rustig, er is geen haast. Bij de vragen mag je altijd terugkijken.`;
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>Eerst lezen</span></div>
    <div class="bl-leesvak"><p class="bl-leestip"><span aria-hidden="true">📖</span> ${esc(tip)}</p>
      <section class="bl-tekst" aria-label="Leestekst">
        <div class="bl-tekstbalk">${kanVoorlezen() && !tekst.begin ? `<button class="bl-link" id="blVoorTekst">🔊 Lees de tekst voor</button>` : ''}</div>
        <div id="blTekst">${tekstHtml(tekst, {})}</div>
      </section>
      <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blNaarVragen">Ik heb de tekst gelezen →</button></div></div>${voet()}`, true);
  $('#blStop').onclick = () => { stopVoorlezen(); thuis() };
  if ($('#blVoorTekst')) $('#blVoorTekst').onclick = () => leesVoor(voorleesTekst(tekst, {}));
  $('#blNaarVragen').onclick = () => startTekst(tekst, true);
}
// Referentiesets (Sander 1-1, advies 16 punt 4): in een lopende Slimme Start in groep 7-8 komt hoofdzaak en opbouw
// (hoofdgedachte, samenvatten) in elke herhaalronde terug, zolang het kind die nog niet beheerst (onder 80%).
// Die extra vraag telt als gewone vraag en verschuift het herhaalritme niet.
const BL_HOOFD_GRENS = 80;
function blExtraHoofd(){
  const slim = typeof blSlimTot === 'function' && Date.now() < blSlimTot();
  return !!slim && (B.groep === 7 || B.groep === 8) && vhOpen().includes('structuur') && vhPct('structuur') < BL_HOOFD_GRENS;
}
function startHerhaal(){
  const bg = schud(teHerhalenBegrip()).slice(0, 2), vormen = [], rij = [];
  let her = schud(teHerhalen()).slice(0, 5 - bg.length);
  const extra = blExtraHoofd() && !her.includes('structuur');
  if (extra) her = her.slice(0, Math.max(0, 4 - bg.length)).concat('structuur');
  her.forEach(vh => { const m = kiesMicro(vh, vormen); vormen.push(m.q.vorm); rij.push({ tekst: m, q: m.q, micro: true, extraHoofd: extra && vh === 'structuur' }) });
  bg.forEach(id => { const b = begripVan(id), l = b.oefen.vragen, x = (B.bg || {})[id] || {};
    let i = (x.i || 0) % l.length; const drie = vormen.length >= 2 && isKeuze(vormen[vormen.length - 1]) && isKeuze(vormen[vormen.length - 2]);
    if (drie) { const j = l.findIndex((q, k) => !isKeuze(q.vorm) && k >= i); if (j >= 0) i = j }
    vormen.push(l[i].vorm); rij.push({ tekst: b.oefen, q: l[i], begrip: id }) });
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
// Leerroute (Sander 28-12, gelijk in alle vakken): de niveautoets gaat open als het kind elke vraagsoort van zijn niveau
// voor 80% in één keer goed heeft (over de laatste 10 antwoorden per soort, met een minimum per soort) en minstens 3 teksten
// van dat niveau heeft gelezen. Gaat het over 3 teksten op rij onder de 50%, dan zakt het niveau één stap. Een gehaalde
// niveautoets (B.toets, B.hoogst) blijft altijd staan.
const BL_ROUTE = { grens: 0.8, venster: 10, min: 6, teksten: 3, zak: 0.5, zakTeksten: 3 };
const blRouteSoortCache = {};
function routeSoorten(niv){
  if (!blRouteSoortCache[niv]) { const c = {};
    BL_TEKSTEN.filter(t => t.niv === niv && !t.toets && !t.examen && !t.nieuws && !t.instap).forEach(t => t.vragen.forEach(q => { const k = q.vh || t.vh; if (BL_VH[k]) c[k] = (c[k] || 0) + 1 }));
    blRouteSoortCache[niv] = c }
  return Object.entries(blRouteSoortCache[niv]).filter(([k]) => niv >= BL_KRITISCH_VANAF || k !== 'kritisch')
    .map(([vh, n]) => ({ vh, min: Math.min(BL_ROUTE.min, Math.max(2, Math.floor(n / 2))) }));
}
function routeNa(niv, vh, telt){
  B.nv = Object.assign({}, B.nv); const n = Object.assign({}, B.nv[niv]); n[vh] = ((n[vh] || '') + (telt ? '1' : '0')).slice(-BL_ROUTE.venster); B.nv[niv] = n;
}
function routeStand(niv = B.niv){
  return routeSoorten(niv).map(({ vh, min }) => { const r = (B.nv && B.nv[niv] && B.nv[niv][vh]) || '', g = r.split('').filter(x => x === '1').length;
    return { vh, min, g, t: r.length, klaar: r.length >= min && g / r.length >= BL_ROUTE.grens } });
}
const gelezenOpNiv = () => BL_TEKSTEN.filter(t => !t.toets && t.niv === B.niv && B.klaar[t.id] != null).length;
const kanToets = () => B.niv < nivMax() && BL_TEKSTEN.some(t => t.toets === B.niv) && gelezenOpNiv() >= BL_ROUTE.teksten && routeStand().every(x => x.klaar);
// Wat nog nodig is voor de niveautoets, in kindertaal.
function routeNogHtml(){
  const nog = routeStand().filter(x => !x.klaar), gel = gelezenOpNiv();
  const regels = [];
  if (gel < BL_ROUTE.teksten) regels.push(`Lees nog ${BL_ROUTE.teksten - gel} ${BL_ROUTE.teksten - gel === 1 ? 'tekst' : 'teksten'} van ${naamNiv(B.niv)}.`);
  if (nog.length) regels.push(`Haal bij elke soort vraag 8 van de 10 goed. Dit lukt nog niet: ${nog.map(x => BL_VH[x.vh].naam.toLowerCase()).join(', ')}.`);
  return regels.map(r => `<p class="zacht">${esc(r)}</p>`).join('');
}
// Na een uitgelezen tekst: drie keer op rij onder de 50% = een niveau terug. Geeft de zin voor het kind terug, of ''.
function routeNaTekst(niv, goed, n){
  if (!n || niv !== B.niv) return '';
  const rt = B.rt && B.rt.niv === niv ? B.rt.r : [];
  const r = rt.concat(goed / n < BL_ROUTE.zak ? 0 : 1).slice(-BL_ROUTE.zakTeksten);
  B.rt = { niv, r };
  if (B.niv <= 1 || r.length < BL_ROUTE.zakTeksten || r.some(Boolean)) return '';
  B.niv--; B.rt = { niv: B.niv, r: [] };
  return `Deze teksten waren nog best lastig. Je leest nu even de teksten van ${naamNiv(B.niv)}. Zo kun je weer groeien.`;
}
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
  // Brief en e-mail: aanhef en groet op een eigen regel. Bij twee mails (delen) geldt dat per mail.
  const begint = (tekst.delen || [{ van: 0 }]).map(d => d.van), post = tekst.soort === 'brief' || tekst.soort === 'mail';
  const deelVan = a => (tekst.delen || []).filter(d => d.van <= a).pop() || {};   // een gedicht als een van twee teksten
  const regel = (a, i) => tekst.soort === 'gedicht' || deelVan(a).soort === 'gedicht' || tekst.begin || (post && ((i === 0 && begint.includes(a)) || (i === tekst.al[a].length - 1 && (a === laatste || begint.includes(a + 1)))));
  const zin = (z, a, i) => {
    const kl = 'bl-z' + (regel(a, i) ? ' bl-regel' : '');
    if (q.vorm === 'gat' && q.plek[0] === a && q.plek[1] === i) return `<span class="${kl}" data-a="${a}" data-z="${i}">${gatZin(z, q.woord)}</span> `;
    const binnen = woorden ? z.split(/(\s+)/).map((w, j) => /\s/.test(w) || !w ? w : `<span class="bl-w" role="button" tabindex="0" data-a="${a}" data-z="${i}" data-w="${esc(normWoord(w))}">${esc(w)}</span>`).join('') : esc(z);
    return zinnen ? `<span class="${kl} klikbaar" role="button" tabindex="0" data-a="${a}" data-z="${i}">${binnen}</span> ` : `<span class="${kl}" data-a="${a}" data-z="${i}">${binnen}</span> `;
  };
  if (q.vorm === 'orden') return ordenTekstHtml(tekst);
  const meer = tekst.al.length > 1;
  // Twee teksten over hetzelfde onderwerp (veld delen): een kop met titel en bron boven elk deel.
  const deel = a => { const d = (tekst.delen || []).find(x => x.van === a); return d ? `<h3 class="bl-deel"><span>${esc(d.naam)}</span> ${esc(d.titel)}${d.bron ? `<small>${esc(d.bron)}</small>` : ''}</h3>` : '' };
  const soortNaam = tekst.label || (!tekst.begin && BL_SOORT[tekst.soort]), soort = soortNaam ? `<span class="bl-soort">${esc(soortNaam)}</span>` : '';
  return `${tekst.pic ? `<div class="bl-pic" aria-hidden="true">${tekst.pic}</div>` : ''}${soort}${tekst.titel ? `<h2 class="bl-titel">${esc(tekst.titel)}</h2>` : ''}${tekst.al.map((al, a) => `${deel(a)}<p class="bl-al" data-a="${a}">${meer ? `<span class="bl-alnr" aria-label="Alinea ${a + 1}">${a + 1}</span>` : ''}${al.map((z, i) => zin(z, a, i)).join('')}</p>`).join('')}${tabelHtml(tekst.tabel)}`;
}
// Een tabel bij de tekst (veld tabel: { titel, kop: [...], rijen: [[...], ...] }).
function tabelHtml(tb){
  if (!tb) return '';
  if (tb.grafiek === 'staaf') return staafHtml(tb);
  return `<div class="bl-tabelvak"><table class="bl-tabel">${tb.titel ? `<caption>${esc(tb.titel)}</caption>` : ''}<thead><tr>${tb.kop.map(k => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${tb.rijen.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${tb.bron ? `<p class="zacht klein">${esc(tb.bron)}</p>` : ''}</div>`;
}
// Staafdiagram (tabel met grafiek: 'staaf'). De lengte gaat via klassen b1-b50 (stappen van 2%), want de CSP staat geen inline style toe. De eerste kolom is de naam, de tweede het getal (Nederlandse notatie, zoals 17.200 of 2,7).
const getalNl = c => parseFloat(String(c).replace(/\./g, '').replace(',', '.')) || 0;
function staafHtml(tb){
  const max = Math.max(...tb.rijen.map(r => getalNl(r[1])));
  return `<figure class="bl-tabelvak bl-staaf">${tb.titel ? `<figcaption>${esc(tb.titel)}</figcaption>` : ''}<p class="zacht klein">${esc(tb.kop[1])}</p><ul>${tb.rijen.map(r => `<li><span class="bl-staafnaam">${esc(r[0])}</span><span class="bl-staafbalk"><i class="b${Math.max(1, Math.round(getalNl(r[1]) / max * 50))}"></i></span><b>${esc(r[1])}</b></li>`).join('')}</ul>${tb.bron ? `<p class="zacht klein">${esc(tb.bron)}</p>` : ''}</figure>`;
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
  if (q.vorm === 'wn') return `<p class="zacht klein">Klopt deze zin met de tekst?</p><div class="k-opties ${(B.niv <= 1 || q.twee) ? 'bl-twee' : 'bl-drie'}" role="group" aria-labelledby="blV"><button class="k-optie" data-k="waar">Waar</button><button class="k-optie" data-k="niet">Niet waar</button>${(B.niv <= 1 || q.twee) ? '' : '<button class="k-optie" data-k="staat">Staat niet in de tekst</button>'}</div>`;   // groep 3 (en vragen met twee: 1, zoals 'hoort dit in een samenvatting'): alleen waar of niet waar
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
  const kop = isExtra ? 'Vergelijkbare opgave' : SES.modus === 'strategie' ? (item.samen ? 'Stap 2 · Samen' : 'Stap 3 · Zelf') : SES.modus === 'herhaal' ? `Herhalen · ${nr} van ${totaal}` : SES.modus === 'toets' ? `${SES.lang ? 'Lang oefenexamen' : SES.examen ? 'Oefenexamen' : SES.instap ? 'Instaptoets' : 'Niveautoets'} · ${nr} van ${totaal}` : SES.modus === 'begrip' ? `Examenbegrip · ${nr} van ${totaal}` : `Vraag ${nr} van ${totaal}`;
  const stelling = q.vorm === 'wn' ? `<p class="bl-stelling">“${esc(jongTekst(q.v))}”</p>` : `<h3 id="blV" class="bl-vraag">${esc(jongTekst(q.v))}</h3>`;
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>${kop}</span>${SES.klok ? '<span class="bl-klok" id="blKlok"></span>' : ''}</div>
    <div class="bl-stippen" aria-hidden="true">${SES.rij.map((_, n) => n < SES.res.length && SES.modus === 'toets' ? '<i class="m" title="gemaakt"></i>'   // toets: alleen gemaakt, goed/fout pas bij de uitslag (Sander 28-12)
      : `<i class="${n < SES.res.length ? (SES.res[n] ? 'g' : 'f') : n === SES.i ? 'nu' : ''}"></i>`).join('')}</div>
    <div class="bl-lees">
      <section class="bl-tekst${item.micro || isExtra ? ' micro' : ''}" aria-label="Leestekst">
        <div class="bl-tekstbalk">${kanVoorlezen() && !tekst.begin ? `<button class="bl-link" id="blVoorTekst">🔊 Lees de tekst voor</button>` : ''}<button class="bl-link bl-inklap" id="blInklap" aria-expanded="true">Tekst verbergen</button></div>
        <div id="blTekst">${tekstHtml(tekst, q)}</div>
      </section>
      <section class="bl-vraagvak k-kaart" aria-live="polite">
        <span class="k-cat">${item.begrip && begripVan(item.begrip) ? `Examenbegrip · ${esc(begripVan(item.begrip).naam)}` : esc(BL_VH[q.vh || tekst.vh].naam)}</span>
        ${q.vorm === 'wn' ? `<h3 id="blV" class="bl-vraag">${(B.niv <= 1 || q.twee) ? 'Waar of niet waar?' : 'Waar, niet waar, of staat het niet in de tekst?'}</h3>` : ''}${stelling}
        ${kanVoorlezen() ? `<button class="bl-link" id="blVoorVraag">🔊 Lees de vraag voor</button>` : ''}
        <div id="blAntw">${vraagHtml(q)}</div><div id="blFb"></div><div class="k-knoppen" id="blKnoppen"></div>
      </section>
    </div>${voet()}`, true);
  $('#blStop').onclick = () => { stopVoorlezen(); SES = null; thuis() };
  if (item.samen) $('#blFb').innerHTML = `<div class="k-fb bl-samen"><b>Samen:</b> ${esc(jongTekst(q.hint))}</div>`;
  $('#blInklap').onclick = () => { const t = $('#blTekst'), open = !t.hidden; t.hidden = open; $('#blInklap').textContent = open ? 'Tekst tonen' : 'Tekst verbergen'; $('#blInklap').setAttribute('aria-expanded', String(!open)) };
  if ($('#blVoorTekst')) $('#blVoorTekst').onclick = () => leesVoor(voorleesTekst(tekst, q, SES.orden));
  if ($('#blVoorVraag')) $('#blVoorVraag').onclick = () => leesVoor(voorleesVraag(q, q.o ? SES.volg : null, tekst.begin));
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
// wissel: [2, 3] (één groep) of [[0, 1], [2, 3]] (meer groepen). Binnen een groep telt elke volgorde.
function wisselGroep(q, i){
  const gr = Array.isArray(q.wissel[0]) ? q.wissel : [q.wissel];
  return gr.find(g => g.includes(i)) || [];
}
function isGoed(q, k){
  if (q.vorm === 'mc' || q.vorm === 'gat') return !!q.o[k].ok;
  if (isRij(q)) return k.every((x, i) => x === i) || (!!q.wissel && k.every((x, i) => x === i || wisselGroep(q, i).includes(x)));   // wissel: vakken uit één groep mogen om (bv. twee argumenten)
  if (q.vorm === 'wn') return k === q.ok;
  return q.ok.some(o => o[0] === k.a && o[1] === k.z && (q.doel !== 'woord' || normWoord(o[2]) === k.w)) || woordElders(q, k);
}
// Woordvraag: hetzelfde goede woord op een andere plek telt ook als goed. Zegt de vraag waar je moet klikken
// ("Klik in alinea 3", "Klik in de laatste zin"), dan alleen binnen die alinea of die zin.
function woordElders(q, k){
  if (q.vorm !== 'klik' || q.doel !== 'woord' || q.vh === 'signaal' || q.streng || !k || !k.w) return false;   // signaalwoord: alleen de bedoelde plek ("maar" is niet altijd een tegenstelling)
  const v = q.v || '', plek = /Klik in |Klik [^.?!]* in (alinea|tekst|recensie|de [a-z]+ zin)\b/.test(v), zin = /Klik [^.?!]*\bzin\b/.test(v);
  return q.ok.some(o => normWoord(o[2]) === k.w && (!plek || (o[0] === k.a && (!zin || o[1] === k.z))));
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
  if (q.vorm === 'mc' || q.vorm === 'gat') { const f = q.o[k].f; return (f === 'verteller' && SES.item && SES.item.tekst && SES.item.tekst.niv <= 6 ? BL_FOUT.vertellerJong : BL_FOUT[f]) || '' }
  if (q.vorm === 'schema') { const n = k.findIndex((x, i) => x !== i); return n === 0 ? `Het eerste vak (${q.vakken[0]}) klopt nog niet.` : `${n === 1 ? 'Het eerste vak klopt' : `De eerste ${n} vakken kloppen`}. Bij "${q.vakken[n]}" gaat het mis.` }
  if (q.vorm === 'orden') { const n = k.findIndex((x, i) => x !== i); return n === 0 ? 'De eerste zin klopt nog niet. Welke zin begint het verhaal?' : `${n === 1 ? 'De eerste zin staat' : `De eerste ${n} zinnen staan`} goed. Daarna gaat het mis.` }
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
  if (SES.modus === 'tekst' && !SES.isExtra && SES.i === SES.kalI && SES.poging === 0 && !SES.kal && isKeuze(q.vorm)) return vraagZeker(knop, k);
  SES.poging++;
  const goed = isGoed(q, k);
  if (SES.kal && !SES.kalKlaar) { SES.kalKlaar = true; const sl = (SES.kal === 'zeker' ? 'z' : 'g') + (goed ? 'g' : 'f'); B.kal = Object.assign({}, B.kal); B.kal[sl] = (B.kal[sl] || 0) + 1; SES.kalFb = BL_KAL[sl] }
  if (q.vorm === 'gat' && goed && $('#blGat')) { $('#blGat').textContent = q.woord; $('#blGat').classList.add('gevuld') }
  if (isRij(q)) return antwoordOrden(q, goed, k);
  if (goed) {
    knop.classList.add('goed');
    const b = bewijs(q); if (b) licht(`#blTekst .bl-z[data-a="${b[0]}"][data-z="${b[1]}"]`, 'bewijs');
    afronden(true, vh, `${kalFb()}<div class="k-fb goed"><b>${SES.poging === 1 ? 'Goed zo!' : 'Nu goed!'}</b><p>${esc(q.uitleg)}</p></div>`);
    return;
  }
  knop.classList.add('fout'); zetUit(knop);
  toonFb();
  if (SES.poging === 1 && !SES.isExtra) if (typeof blFoutEvent === 'function') blFoutEvent(q, k, vh, SES.kal && SES.i === SES.kalI ? SES.kal === 'zeker' : null);
  if (SES.poging === 1) {
    const a = alineaVan(q); if (a != null) licht(`#blTekst .bl-al[data-a="${a}"]`, 'licht');
    zetFb(`${kalFb()}<div class="k-fb fout"><b>Nog niet goed. Probeer het nog een keer.</b><p>${esc(foutTip(q, k))}</p><p><b>Tip:</b> ${esc(q.hint)}</p></div>`);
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
// Zeker of Twijfel? Eén keer per tekst schat het kind in hoe zeker het is, voordat het hoort of het goed is (Sander 28-12: overal Twijfel).
const BL_KAL = {
  zg: 'Je was zeker, en het klopte. Goed ingeschat!',
  zf: 'Je was zeker, maar het klopte niet. Kijk bij zo’n vraag nog één keer naar het bewijs voordat je kiest.',
  gg: 'Je twijfelde, maar het was goed. Als je het bewijs in de tekst vindt, mag je op jezelf vertrouwen.',
  gf: 'Je twijfelde, en dat klopte. Goed dat je het merkte! Zoek bij twijfel de zin in de tekst die het bewijst.'
};
const BL_ZEKER_VOORLEES = ['Hoe zeker ben je van je antwoord?', 'Weet je het zeker? Kies dan Zeker.', 'Weet je het niet zeker? Kies dan Twijfel.'];
function vraagZeker(knop, k){
  $$('#blAntw .gekozen').forEach(e => e.classList.remove('gekozen')); knop.classList.add('gekozen');
  zetFb(`<div class="k-fb bl-zeker"><b>Hoe zeker ben je van je antwoord?</b><p class="zacht klein">Weet je het niet zeker? Kies dan <b>? Twijfel</b>.${B.niv > 2 ? ' Goede lezers merken zelf of ze het bewijs in de tekst hebben gevonden.' : ''}</p><div class="k-knoppen"><button class="on-knop on-knop-rand donker" id="blZeker" title="Ik weet het zeker"><b>!</b> Zeker</button><button class="on-knop on-knop-rand donker" id="blTwijfel" title="Ik twijfel"><b>?</b> Twijfel</button><button class="bl-link" id="blZekerVoor" type="button">🔊 Lees voor</button></div></div>`);
  const kies = z => { aoedeStop(); SES.kal = z; knop.classList.remove('gekozen'); antwoord(knop, k) };
  $('#blZeker').onclick = () => kies('zeker'); $('#blTwijfel').onclick = () => kies('twijfel');
  $('#blZekerVoor').onclick = () => leesVoor(BL_ZEKER_VOORLEES);
  toonFb();
  if (B.niv <= 2) leesVoor(BL_ZEKER_VOORLEES);   // groep 3-4: de uitleg klinkt vanzelf
}
function kalFb(){ const t = SES.kalFb; SES.kalFb = null; return t ? `<p class="bl-kal">${esc(t)}</p>` : '' }
function inschatHtml(){
  const k = B.kal || {}, g = (k.zg || 0) + (k.gf || 0), n = g + (k.zf || 0) + (k.gg || 0);
  return n >= 3 ? `<p class="bl-kalthuis"><b>Zelf inschatten:</b> je schatte jezelf ${g} van de ${n} keer goed in.${k.zf > g / 2 ? ' Tip: ben je zeker, kijk dan nog één keer naar het bewijs.' : ''}</p>` : '';
}
function antwoordOrden(q, goed, k){
  const vh = q.vh || SES.item.tekst.vh, al = rijItems(q, SES.item.tekst);
  if (SES.modus === 'toets') return antwoordToets(q, goed, k);
  if (goed) return afronden(true, vh, `<div class="k-fb goed"><b>${SES.poging === 1 ? 'Goed zo!' : 'Nu goed!'}</b><p>${esc(q.uitleg)}</p></div>`);
  if (SES.poging === 1 && !SES.isExtra && typeof blFoutEvent === 'function') blFoutEvent(q, k, vh, null);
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
  if (typeof blTel === 'function') blTel(goed);   // weekoverzicht ouder
  const tekst = SES.item.tekst;
  if (goed) SES.goed++;
  else SES.mis.push({ tekst, q, vh: q.vh || tekst.vh, gegeven: gegeven || gegevenTekst(q, k, tekst) });
  if (!goed && typeof blFoutEvent === 'function') blFoutEvent(q, k, q.vh || tekst.vh, null);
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
  if (SES.modus === 'herhaal' && !SES.isExtra && item.begrip) bgNaHerhaal(item.begrip, telt);
  else if (SES.modus === 'herhaal' && !SES.isExtra && item.extraHoofd) vhNaVraag(vh, telt);
  else if (SES.modus === 'herhaal' && !SES.isExtra) vhNaHerhaal(vh, telt);
  else if (!SES.isExtra) { vhNaVraag(vh, telt); if (SES.modus === 'tekst' && item.tekst && BL_VH[vh]) routeNa(item.tekst.niv, vh, telt) }
  if (!SES.isExtra && telt) SES.goed++;
  if (!SES.isExtra) SES.res.push(telt);
  if (typeof blTel === 'function') blTel(telt);   // weekoverzicht ouder
  const vandaag = new Date().toISOString().slice(0, 10); if (!B.dagen.includes(vandaag)) B.dagen = B.dagen.concat(vandaag).slice(-60);
  blBewaar();
  const knoppen = [];
  // Frustratie-noodrem (platformadvies 12-12, V5; zoals de leermotor van de andere vakken): is ook de vergelijkbare opgave
  // niet in één keer goed, dan deze deelvaardigheid niet nog eens in deze ronde. Hij komt over 2 dagen terug (herhaalritme)
  // en het kind kan eerst een korte tekst doen met een deelvaardigheid die het al goed kan.
  const rem = SES.isExtra && !telt && !item.succes;
  if (rem) { SES.rem = Object.assign({}, SES.rem, { [vh]: 1 }); const x = vhVan(vh); x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG; blBewaar() }
  const sterk = rem ? vhOpen().filter(k => k !== vh && vhPct(k) >= 50).sort((a, b) => vhPct(b) - vhPct(a))[0] : null;
  if (rem) $('#blFb').insertAdjacentHTML('beforeend', `<div class="k-fb bl-noodrem"><p><b>Even iets anders.</b> ${esc(BL_VH[vh].naam)} is nu nog lastig. Dat hoort bij leren. Over twee dagen oefen je het weer${sterk ? ', eerst doe je iets wat je al goed kunt' : ''}.</p></div>`);
  if (sterk) knoppen.push(`<button class="on-knop on-knop-actie" id="blSucces">Een korte tekst die je al kunt</button>`);
  if (!telt && !SES.isExtra && !(SES.rem && SES.rem[vh])) knoppen.push(`<button class="on-knop on-knop-actie" id="blExtra">Probeer een vergelijkbare opgave</button>`);
  const laatste = !SES.isExtra && SES.i + 1 >= SES.rij.length;
  knoppen.push(`<button class="on-knop ${knoppen.length ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blVerder">${SES.isExtra ? 'Terug naar de tekst →' : laatste ? 'Klaar, bekijk je resultaat' : 'Volgende vraag →'}</button>`);
  $('#blKnoppen').innerHTML = knoppen.join('');
  if ($('#blSucces')) $('#blSucces').onclick = () => { const m = kiesMicro(sterk, SES.vormen, item.tekst.id, SES.rij.slice(SES.isExtra ? SES.i : SES.i + 1).map(x => x.q.vorm)); SES.extra = { tekst: m, q: m.q, micro: true, succes: true }; volgende() };
  if ($('#blExtra')) $('#blExtra').onclick = () => { const m = kiesMicro(vh, SES.vormen, item.tekst.id, SES.rij.slice(SES.i + 1).map(x => x.q.vorm)); SES.extra = { tekst: m, q: m.q, micro: true }; SES.i++; volgende() };
  $('#blVerder').onclick = () => { if (!SES.isExtra) SES.i++; volgende() };
  ($('#blExtra') || $('#blVerder')).focus();
}
// Na de tekst: schrijven over wat je las. Om en om de tekst samenvatten in één zin en zelf een vraag bedenken.
// Groep 3-4 vertelt het na. Wat het kind schrijft, wordt niet bewaard of verstuurd.
function schrijf(){
  const vrijT = SES.tekst; setTimeout(() => { BL_VRIJ_TEKST = vrijT }, 0);
  const t = SES.tekst, n = B.schrijf || 0, verder = tel => { SES.geschreven = true; if (tel) { B.schrijf = n + 1; blBewaar() } klaar() };
  if (isJong()) {
    app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">🗣️</span><h1>Vertel het na</h1>
      <p>Vertel aan iemand thuis of in de klas waar het stukje over ging. Twee of drie zinnen is genoeg.</p>
      <p class="zacht">Begin zo: “Het ging over …”</p>
      <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blVerteld">Ik heb het verteld</button><button class="on-knop on-knop-rand donker" id="blSlaOver">Sla over</button></div></div>${voet()}`);
    $('#blVerteld').onclick = () => verder(true); $('#blSlaOver').onclick = () => verder(false); return;
  }
  if (t.samKern && t.sam && typeof zcHtml === 'function') return schrijfOpen(t, verder);
  const sam = !!t.sam && n % 2 === 0;
  const voorbeelden = t.vragen.filter(q => q.vorm === 'mc' && (q.vh === 'infereren' || q.vh === 'structuur')).slice(0, 2);
  app(`<div class="k-vraagkop"><button class="k-stop" id="blSlaOver">Sla over</button><span>${sam ? 'Samenvatten' : 'Zelf een vraag bedenken'}</span></div>
    <div class="bl-lees">
      <section class="bl-tekst" aria-label="Leestekst"><div class="bl-tekstbalk"><button class="bl-link bl-inklap" id="blInklap" aria-expanded="true">Tekst verbergen</button></div><div id="blTekst">${tekstHtml(t, {})}</div></section>
      <section class="bl-vraagvak k-kaart"><span class="k-cat">${sam ? 'Samenvatten' : 'Vragen stellen'}</span>
        <h3 class="bl-vraag" id="blV">${sam ? 'Vat de hele tekst samen in één zin.' : 'Bedenk zelf een goede vraag over de tekst.'}</h3>
        <p class="zacht klein">${sam ? 'Schrijf op waar de tekst vooral over gaat. Laat details weg.' : 'Het antwoord moet in de tekst staan, of je moet het kunnen afleiden. Een vraag met Waarom of Hoe is vaak het sterkst.'}</p>
        <label class="bl-kieslabel" for="blSchrijf">Jouw ${sam ? 'zin' : 'vraag'}</label>
        <textarea id="blSchrijf" class="bl-schrijf vrij" rows="3" maxlength="300" autocomplete="off"></textarea>
        <p class="sterretje">* Wat je schrijft, blijft alleen op dit scherm. Het wordt niet bewaard of verstuurd.</p>
        <div id="blFb"></div><div class="k-knoppen" id="blKnoppen"><button class="on-knop on-knop-actie" id="blVergelijk">Vergelijk</button></div>
      </section></div>${voet()}`, true);
  $('#blSlaOver').onclick = () => verder(false);
  $('#blInklap').onclick = () => { const x = $('#blTekst'), open = !x.hidden; x.hidden = open; $('#blInklap').textContent = open ? 'Tekst tonen' : 'Tekst verbergen' };
  $('#blVergelijk').onclick = () => {
    const w = $('#blSchrijf').value.trim().split(/\s+/).filter(Boolean).length;
    if (w < 4) { $('#blFb').innerHTML = `<div class="k-fb fout"><p>Schrijf eerst een hele ${sam ? 'zin' : 'vraag'} van minstens vier woorden.</p></div>`; $('#blSchrijf').focus(); return }
    $('#blSchrijf').readOnly = true;
    const lijst = (sam ? ['Mijn zin noemt het onderwerp van de hele tekst.', 'Mijn zin noemt het belangrijkste, niet een detail.', 'Het is één korte zin.'] : ['Het antwoord staat in de tekst, of je kunt het afleiden.', 'De vraag gaat over iets belangrijks uit de tekst.', 'Iemand anders kan de vraag beantwoorden zonder te raden.'])
      .map((x, i) => `<label class="bl-check"><input type="checkbox" id="blC${i}"> ${esc(x)}</label>`).join('');
    $('#blFb').innerHTML = sam
      ? `<div class="k-fb goed"><b>Vergelijk met ons voorbeeld:</b><p>“${esc(t.sam)}”</p></div><div class="bl-checks"><p><b>Kijk zelf naar jouw zin:</b></p>${lijst}</div>`
      : `<div class="k-fb goed"><b>Kijk zelf naar jouw vraag:</b></div><div class="bl-checks">${lijst}</div>${voorbeelden.length ? `<div class="bl-checks"><p><b>Zo stelden wij vragen bij deze tekst:</b></p><ul>${voorbeelden.map(q => `<li>${esc(q.v)}</li>`).join('')}</ul></div>` : ''}`;
    $('#blKnoppen').innerHTML = `<button class="on-knop on-knop-actie" id="blSchrijfKlaar">Klaar, bekijk je resultaat</button>`;
    $('#blSchrijfKlaar').onclick = () => verder(true); toonFb();
  };
}
// Open vraag na een VO-tekst (kwaliteitsronde 28-12): de kern in eigen woorden, zoals op het examen. De gratis app-check kijkt na
// op kernwoorden, lengte en een checklist. Telt niet mee; wat de leerling schrijft, wordt niet bewaard of verstuurd.
function openVraagVan(t){
  if (t.soort === 'twee') return ['Wat zeggen de twee teksten? Schrijf in één of twee zinnen waar ze over gaan en waarin ze verschillen.', ['Ik noem waar beide teksten over gaan.', 'Ik noem het verschil tussen de teksten.', 'Ik schrijf in mijn eigen woorden.']];
  if (/^(verhaal|gedicht)$/.test(t.soort) || t.thema === 'literatuur') return [`Waar gaat het ${t.soort === 'gedicht' ? 'gedicht' : 'verhaal'} over? Schrijf het in één of twee zinnen.`, ['Ik noem wie of wat centraal staat.', 'Ik noem wat er gebeurt of verandert.', 'Ik schrijf in mijn eigen woorden.']];
  if (/^(betoog|column)$/.test(t.soort)) return ['Wat vindt de schrijver, en waarom? Schrijf het in één of twee zinnen.', ['Ik noem het standpunt van de schrijver.', 'Ik noem het belangrijkste argument.', 'Ik schrijf in mijn eigen woorden.']];
  return ['Wat is de hoofdgedachte van de tekst? Schrijf het in één of twee zinnen.', ['Ik noem het onderwerp van de hele tekst.', 'Ik noem het belangrijkste, geen detail.', 'Ik schrijf in mijn eigen woorden.']];
}
function schrijfOpen(t, verder){
  setTimeout(() => { BL_VRIJ_TEKST = t }, 0);
  const [v, checklist] = openVraagVan(t);
  app(`<div class="k-vraagkop"><button class="k-stop" id="blSlaOver">Sla over</button><span>Open vraag</span></div>
    <div class="bl-lees">
      <section class="bl-tekst" aria-label="Leestekst"><div class="bl-tekstbalk"><button class="bl-link bl-inklap" id="blInklap" aria-expanded="true">Tekst verbergen</button></div><div id="blTekst">${tekstHtml(t, {})}</div></section>
      <section class="bl-vraagvak k-kaart"><span class="k-cat">Open vraag · telt niet mee</span>
        <h3 class="bl-vraag" id="blV">${esc(v)}</h3>
        <p class="zacht klein">Zo krijg je op het examen ook open vragen. Schrijf eerst, kijk daarna pas naar het voorbeeld.</p>
        ${zcHtml('sam-' + t.id, { kern: t.samKern, min: 10, max: 45, checklist, voorbeeld: t.sam })}
        <p class="klein zacht" id="blEigen" hidden>De app zoekt alleen naar een paar kernwoorden. Zeg je hetzelfde in eigen woorden? Dan is dat ook goed.</p>
        <div class="k-knoppen" id="blKnoppen"><button class="on-knop on-knop-actie" id="blSchrijfKlaar">Klaar, bekijk je resultaat</button></div>
      </section></div>${voet()}`, true);
  $('#blSlaOver').onclick = () => verder(false);
  $('#blInklap').onclick = () => { const x = $('#blTekst'), open = !x.hidden; x.hidden = open; $('#blInklap').textContent = open ? 'Tekst tonen' : 'Tekst verbergen' };
  $('#blSchrijfKlaar').onclick = () => verder(true);
  const na = document.querySelector('[data-zc-na]'); if (na) na.addEventListener('click', () => { $('#blEigen').hidden = false });
}
function klaar(){
  if (SES.modus === 'tekst' && !SES.geschreven) return schrijf();
  const s = SES; SES = null;
  if (s.instap) return instapVerder(s);
  if (s.examen) return examenUitslag(s);
  if (s.modus === 'toets') return toetsUitslag(s);
  if (s.modus === 'begrip') {   // driekwart of meer in één keer goed: het begrip is niet meer zwak
    B.begrip = Object.assign({}, B.begrip, { [s.begrip]: s.goed });
    if (s.goed / s.rij.length >= 0.75) { B.zwak = (B.zwak || []).filter(id => id !== s.begrip); if (B.bg && B.bg[s.begrip]) { B.bg = Object.assign({}, B.bg); B.bg[s.begrip].due = 0 } }
    blBewaar() }
  const zak = s.modus === 'tekst' && !s.tekst.nieuws ? routeNaTekst(s.tekst.niv, s.goed, s.rij.length) : '';
  if (s.modus === 'tekst') { B.klaar[s.tekst.id] = s.goed; blBewaar() }
  // Net een niveau gezakt (kwaliteitscontrole 1-1-2027): de keuzes hierna komen van het nieuwe niveau, niet van de tekst die te lastig was.
  const nivNu = zak ? B.niv : s.modus === 'tekst' ? s.tekst.niv : 0;
  const n = s.rij.length, r = s.modus === 'tekst' ? BL_TEKSTEN.filter(x => x.thema === s.tekst.thema && x.niv === nivNu && !x.toets && !x.instap).sort((a, b) => a.nr - b.nr) : [];
  const verder = s.modus === 'tekst' ? r.find(x => (zak || x.nr > s.tekst.nr) && B.klaar[x.id] == null) : null;
  const keuze = s.modus === 'tekst' ? themaKeuze(s.tekst, verder, nivNu) : [];
  const kennis = s.modus === 'tekst' ? kennisVakken(s.tekst) : [];
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">${s.goed === n ? '🌟' : '📖'}</span>
    <h1>${s.modus === 'herhaal' ? 'Herhaling klaar' : s.modus === 'strategie' || s.modus === 'begrip' ? 'Goed geoefend!' : 'Tekst uitgelezen'}</h1>
    <p>Je had er <b>${s.goed} van de ${n}</b> in één keer goed.</p>
    <p class="zacht">${s.goed === n ? 'Knap gelezen! Je hebt overal het bewijs gevonden.' : 'Wat nog lastig was, komt later terug in een korte tekst. Zo onthoud je het beter.'}</p>
    ${zak ? `<p class="bl-route-zak">${esc(zak)}</p>` : ''}
    ${s.modus === 'tekst' && s.tekst.praat ? `<div class="bl-praat"><b>💬 Praat erover met iemand thuis</b><p>${esc(s.tekst.praat)}</p><p class="zacht klein">Je hoeft hier niets in te vullen. Er wordt niets bewaard.</p></div>` : ''}
    ${keuze.length ? `<div class="bl-hierna"><b>Wat lees je hierna? Kies zelf.</b><div class="bl-kieslijst">${keuze.map((x, i) => { const th = BL_THEMAS.find(t => t.id === x.thema) || {};
      return `<button class="bl-pleziertje bl-kiesknop${i === 0 && x === verder ? ' nu' : ''}" data-kies="${x.id}"><b>${th.ic || '📖'} ${x === verder ? 'Verder: ' : ''}${esc(th.naam || '')}</b><small>Tekst ${x.nr}: ${esc(x.titel)}</small></button>` }).join('')}</div></div>` : ''}
    ${kennis.length ? `<div class="bl-kennis"><b>Meer weten?</b>${kennis.map(k => `<a class="bl-kennislink" href="${esc(k.url)}"><span aria-hidden="true">${k.ic}</span> <b>${esc(k.naam)}</b> <small>${esc(k.zin)}</small></a>`).join('')}</div>` : ''}
    <div class="k-knoppen midden"><button class="on-knop ${keuze.length ? 'on-knop-rand donker' : 'on-knop-actie'}" id="blThuis">Naar het overzicht</button></div></div>${voet()}`);
  $$('[data-kies]').forEach(k => k.onclick = () => startTekst(BL_TEKSTEN.find(x => x.id === k.dataset.kies)));
  $('#blThuis').onclick = thuis;
  if (typeof blSlimNaRonde === 'function') blSlimNaRonde(s);   // Slimme Start: tijd over, dan verder lezen (bl-app.js)
}
// Leesmotivatie met keuze (adviesrapport 22-12, De Naeghel e.a. 2012): na een tekst kiest het kind zelf wat het hierna leest,
// uit hooguit drie onderwerpen. Is het onderwerp nog niet af, dan is de volgende tekst daarvan de eerste keuze.
// De keuze zelf wordt niet bewaard; alleen de uitslag van de gelezen tekst (B.klaar), zoals altijd.
function themaKeuze(tekst, verder, niv = tekst.niv){
  const eerste = th => BL_TEKSTEN.filter(x => !x.toets && !x.instap && x.thema === th.id && x.niv === niv).sort((a, b) => a.nr - b.nr).find(x => B.klaar[x.id] == null);
  const anders = schud(BL_THEMAS.filter(th => th.id !== tekst.thema && th.id !== 'nieuws')).map(eerste).filter(Boolean);
  return (verder ? [verder] : []).concat(anders).slice(0, 3);
}

// CLIB (Cito LeesIndex Basisonderwijs) staat op kinderboeken: Start, 3 t/m 8 en Plus; het getal is de groep waarin een kind
// dat begripsniveau meestal haalt. Indicatie (geen officiële meting): niveau n = groep n+2 = CLIB n+2, groep 3 = Start en 3,
// middelbare school = Plus. AVI (technisch lezen, hardop) meten we niet.
const clibNiveau = niv => niv <= 1 ? 'CLIB Start en 3' : niv >= 7 ? 'CLIB Plus' : 'CLIB ' + (niv + 2);

// Houdbaarheidsdatum (norm A2): een tekst met tot: 'JJJJ-MM-DD' verdwijnt na die dag vanzelf uit de app.
// Zo staat er nooit oud nieuws in. bl-controle meldt verlopen teksten, zodat ze vervangen worden.
function blVandaag(){ const d = new Date(), p = n => (n < 10 ? '0' : '') + n; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) }
function blHoudbaar(){ const v = blVandaag(); for (let i = BL_TEKSTEN.length - 1; i >= 0; i--) if (BL_TEKSTEN[i].tot && BL_TEKSTEN[i].tot < v) BL_TEKSTEN.splice(i, 1) }
// Nieuws van de maand: één tekst per leesband (band = de niveaus die hem krijgen), bovenaan het overzicht.
function nieuwsTekst(){ return BL_TEKSTEN.find(t => t.nieuws && (t.band || [t.niv]).includes(B.niv)) || null }

// Kennisreeksen (adviesrapport 22-12, punt 5): kennis van de wereld helpt begrijpen. Na een tekst over een onderwerp
// dat ook in een ander vak zit, wijst een link naar dat vak. Alleen vakken die er zijn voor de groep van het kind.
// Er wordt niets bewaard en er gaat niets mee, alleen de groep (een getal) zodat het vak op de goede plek begint.
const BL_VAK = {
  natuur: { naam: 'Natuur & Techniek', ic: '🌱', url: 'https://op-niveau.nl/natuur-en-techniek/', van: 3, tot: 11 },
  topo: { naam: 'Topo', ic: '🗺️', url: 'https://topoopniveau.nl/', van: 4, tot: 9 },
  geschiedenis: { naam: 'Geschiedenis', ic: '📜', url: 'https://geschiedenisopniveau.nl/', van: 5, tot: 11 },
  verkeer: { naam: 'Verkeer', ic: '🚦', url: 'https://op-niveau.nl/verkeer/', van: 3, tot: 12 },
  burgerschap: { naam: 'Burgerschap', ic: '🗳️', url: 'https://op-niveau.nl/burgerschap/', van: 3, tot: 14 }
};
const BL_KENNIS = {
  bijen: [['natuur', 'Meer over insecten en bloemen.']],
  water: [['topo', 'Zoek de rivieren en de zee op de kaart.'], ['geschiedenis', 'Lees hoe Nederland tegen het water vocht.']],
  verkeer: [['verkeer', 'Oefen de regels zelf.']],
  ruimte: [['natuur', 'Meer over de aarde, de zon en de maan.']],
  winter: [['natuur', 'Meer over dieren en de seizoenen.']],
  zee: [['natuur', 'Meer over dieren en waar ze wonen.']],
  bos: [['natuur', 'Meer over dieren en waar ze wonen.']],
  dierentuin: [['natuur', 'Meer over dieren en waar ze wonen.']],
  boerderij: [['natuur', 'Meer over dieren en planten.']],
  lichaam: [['natuur', 'Meer over je lichaam.']],
  uitvinding: [['natuur', 'Meer over techniek en hoe dingen werken.']],
  media: [['burgerschap', 'Oefen met nieuws, reclame en nep.']],
  online: [['burgerschap', 'Oefen met media en nieuws.']],
  mediawijs: [['burgerschap', 'Oefen met media en nieuws.']],
  natuur: [['natuur', 'Meer over planten, dieren en natuur.']],
  klimaat: [['natuur', 'Meer over energie en het klimaat.']],
  wetenschap: [['natuur', 'Meer over techniek en onderzoek.']],
  gezond: [['natuur', 'Meer over je lichaam en gezondheid.']],
  brein: [['natuur', 'Meer over je lichaam en gezondheid.']],
  verleden: [['geschiedenis', 'Meer over vroeger en de tijdvakken.']],
  recht: [['burgerschap', 'Meer over regels, rechten en de rechtsstaat.']],
  rechtsstaat: [['burgerschap', 'Meer over regels, rechten en de rechtsstaat.']],
  samen: [['burgerschap', 'Meer over samenleven.']],
  geld: [['burgerschap', 'Meer over geld en werk.']],
  consument: [['burgerschap', 'Meer over geld en werk.']],
  economie: [['burgerschap', 'Meer over geld en werk.']]
};
function kennisVakken(tekst){
  // De vakken tellen 3-8 = groep 3-8 en 9-14 = klas 1-6. Begrijpend Lezen telt de bovenbouw apart: havo 4 = 13, havo 5 = 14,
  // vwo 4 = 15, vwo 5 = 16, vwo 6 = 17. Omrekenen naar het leerjaar: havo 4 en vwo 4 = klas 4 (12), enzovoort.
  const g = ({ 13: 12, 14: 13, 15: 12, 16: 13, 17: 14 })[B.groep] || B.groep || tekst.niv + 2;
  return (BL_KENNIS[tekst.thema] || []).map(([id, zin]) => Object.assign({ id, zin }, BL_VAK[id])).filter(v => v.naam && g >= v.van && g <= v.tot)
    .map(v => Object.assign(v, { url: v.url + '?groep=' + g }));
}

// Zo doe je dat: eerst voordoen (een goede lezer denkt hardop, stap voor stap), dan samen (een korte tekst met de tip
// er al bij), dan zelf (een korte tekst zonder tip).
function startVoordoen(vh){
  const vd = BL_VOORDOEN.find(x => x.vh === vh && !!x.jong === isJong()) || BL_VOORDOEN.find(x => x.vh === vh);
  const tekst = { titel: '', al: vd.al }; let stap = 0;
  const teken = () => {
    const laatste = stap >= vd.stappen.length - 1;
    app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>Zo doe je dat · ${esc(BL_VH[vh].naam)}</span></div>
      <div class="bl-lees">
        <section class="bl-tekst micro" aria-label="Leestekst"><div class="bl-tekstbalk">${kanVoorlezen() && !tekst.begin ? `<button class="bl-link" id="blVoorTekst">🔊 Lees de tekst voor</button>` : ''}</div><div id="blTekst">${tekstHtml(tekst, {})}</div></section>
        <section class="bl-vraagvak k-kaart" aria-live="polite"><span class="k-cat">Stap 1 van 3 · Kijk hoe een goede lezer het doet</span>
          <h3 class="bl-vraag" id="blV">${esc(jongTekst(vd.v))}</h3>
          <ol class="bl-denk">${vd.stappen.slice(0, stap + 1).map(x => `<li>${esc(jongTekst(x))}</li>`).join('')}</ol>
          ${laatste ? `<div class="k-fb goed"><b>Antwoord: ${esc(vd.antwoord)}</b></div>` : ''}
          <div class="k-knoppen">${laatste ? `<button class="on-knop on-knop-actie" id="blSamen">Stap 2: samen oefenen →</button>` : `<button class="on-knop on-knop-actie" id="blStap">Volgende denkstap →</button>`}</div>
        </section></div>${voet()}`, true);
    $('#blStop').onclick = () => { stopVoorlezen(); thuis() };
    if ($('#blVoorTekst')) $('#blVoorTekst').onclick = () => leesVoor(voorleesTekst(tekst, {}));
    if ($('#blStap')) $('#blStap').onclick = () => { stap++; teken(); $('#blStap, #blSamen').focus() };
    if ($('#blSamen')) $('#blSamen').onclick = () => startSamen(vh);
  };
  teken();
}
function startSamen(vh){
  const m1 = kiesMicro(vh, []), m2 = kiesMicro(vh, [m1.q.vorm], m1.id);
  SES = { modus: 'strategie', vh, rij: [{ tekst: m1, q: m1.q, micro: true, samen: true }, { tekst: m2, q: m2.q, micro: true }], i: 0, goed: 0, vormen: [], extra: null };
  volgende();
}
// Lezen voor je plezier: een tekst zonder vragen, iets onder het eigen niveau (lekker vlot lezen), en boekentips.
function vrijeTekst(){
  const bij = n => BL_TEKSTEN.filter(t => !t.toets && !t.instap && !t.begin && t.niv === n);
  const gelezen = B.vrij || [], kand = bij(Math.max(1, B.niv - 1)).concat(B.niv > 1 ? [] : bij(1));
  const t = schud(kand.filter(x => !gelezen.includes(x.id))).concat(schud(kand))[0];
  B.vrij = gelezen.filter(x => x !== t.id).concat(t.id).slice(-60); blBewaar();
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>Lezen voor je plezier</span></div>
    <div class="bl-leesvak"><p class="bl-leestip"><span aria-hidden="true">📚</span> Geen vragen dit keer. Lees rustig, en kijk of je de tekst leuk vindt.</p>
      <section class="bl-tekst" aria-label="Leestekst"><div class="bl-tekstbalk">${kanVoorlezen() && !t.begin ? `<button class="bl-link" id="blVoorTekst">🔊 Lees de tekst voor</button>` : ''}</div><div id="blTekst">${tekstHtml(t, {})}</div></section>
      <div class="k-kaart k-midden"><p><b>Vond je dit een leuke tekst?</b></p><div class="k-knoppen midden"><button class="on-knop on-knop-rand donker" data-leuk="1">👍 Leuk</button><button class="on-knop on-knop-rand donker" data-leuk="-1">👎 Niet zo</button></div>
      <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blNogEen">Nog een tekst</button><button class="on-knop on-knop-rand donker" id="blThuis">Naar het overzicht</button></div></div>
      ${boekTip()}</div>${voet()}`, true);
  $('#blStop').onclick = () => { stopVoorlezen(); thuis() };
  if ($('#blVoorTekst')) $('#blVoorTekst').onclick = () => leesVoor(voorleesTekst(t, {}));
  $$('[data-leuk]').forEach(b => b.onclick = () => { B.leuk = Object.assign({}, B.leuk, { [t.id]: +b.dataset.leuk }); blBewaar(); $$('[data-leuk]').forEach(x => { x.disabled = true; x.classList.toggle('gekozen', x === b) }) });
  $('#blNogEen').onclick = vrijeTekst; $('#blThuis').onclick = thuis;
  $('#blMeerBoeken').onclick = boekentips;
}
// Boekentip op niveau bij de vrije leestekst: één boek uit de lijst van de eigen groep, steeds een ander. Er wordt niets bewaard.
const boekBand = () => B.groep <= 4 ? 'jong' : B.groep <= 6 ? 'midden' : B.groep <= 8 ? 'oud' : 'vo';
function boekTip(){
  const [t, a, z] = schud(BL_BOEKEN[boekBand()])[0];
  return `<div class="k-kaart bl-boektip"><span class="on-label">💡 Boekentip voor jou</span><p><b>${esc(t)}</b> <span class="zacht">van ${esc(a)}</span></p><p class="zacht">${esc(z)}</p><p class="zacht klein">Je kunt dit boek lenen in de bibliotheek. <button class="bl-link" id="blMeerBoeken">Meer boekentips</button></p></div>`;
}
function boekentips(){
  const band = boekBand();
  app(`<div class="k-kaart"><span class="on-label">${hoofd(naamGroep(B.groep))}</span><h1>Boekentips</h1>
    <p>Lezen wordt makkelijker en leuker als je veel leest. Deze boeken kun je lenen in de bibliotheek.</p>
    <ul class="bl-boeken">${BL_BOEKEN[band].map(([t, a, z]) => `<li><b>${esc(t)}</b> <span class="zacht">van ${esc(a)}</span><small>${esc(z)}</small></li>`).join('')}</ul>
    <p class="zacht klein">Tip: kies een boek dat je zelf leuk lijkt. Vind je het na een paar bladzijden saai? Dan mag je een ander kiezen. Vraag in de bibliotheek ook naar boeken over je favoriete onderwerp.</p>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blThuis">Naar het overzicht</button></div></div>${voet()}`);
  $('#blThuis').onclick = thuis;
}
// ---------- examenbegrippen en oefenexamen (voortgezet onderwijs) ----------
// Examenbegrippen vanaf klas 1. Het oefenexamen vanaf klas 3 vmbo (of leesniveau 9): de teksten zijn op het niveau van het centraal examen.
const heeftBegrippen = () => typeof BL_BEGRIPPEN !== 'undefined' && BL_BEGRIPPEN.length > 0;
const begrippenOpen = () => heeftBegrippen() && (B.groep >= 9 || B.niv >= 7);
// Havo en vwo (groep 13-17) krijgen hun eigen oefenexamens (teksten op niveau 10-12), vmbo de examens op niveau 9.
const isHavoVwo = () => B.groep >= 13;
const examenTeksten = () => typeof BL_EXAMEN === 'undefined' ? [] : BL_EXAMEN.filter(t => !t.lang && (t.niv >= 10) === isHavoVwo());
// Volledig oefenexamen op examenlengte (Sander 22-12): per schooltype één examen met lange teksten (700-1.200 woorden).
// De klok is een keuze: standaard uit, en altijd uit in de dyslexiemodus. Bewaard wordt alleen de uitslag, net als bij de andere oefenexamens.
const BL_LANG_KLOK = { 9: 60, 11: 75, 12: 90 };   // minuten
const langNiv = () => !isHavoVwo() ? 9 : B.groep <= 14 ? 11 : 12;
const langNaam = () => ({ 9: 'vmbo', 11: 'havo', 12: 'vwo' })[langNiv()];
const langTeksten = () => typeof BL_EXAMEN === 'undefined' ? [] : BL_EXAMEN.filter(t => t.lang && t.niv === langNiv()).sort((a, b) => a.nr - b.nr);
const langOpen = () => examenOpen() && langTeksten().length > 0;
const examenNaam = () => isHavoVwo() ? 'havo/vwo' : 'vmbo';
const examenOpen = () => heeftBegrippen() && examenTeksten().length > 0 && (isHavoVwo() || B.groep >= 11 || B.niv >= 9);
// Sommige begrippen (drogredenen) horen pas bij havo/vwo: veld vanaf = leesniveau.
const begrippenZicht = () => BL_BEGRIPPEN.filter(b => !b.vanaf || B.niv >= b.vanaf || isHavoVwo());
const begripVan = id => BL_BEGRIPPEN.find(b => b.id === id);
const zwakBegrip = id => (B.zwak || []).includes(id);
// Uitleg, een lijstje met de vaktermen en een voorbeeld waarin een goede lezer hardop denkt. Daarna zelf oefenen met hints.
function startBegrip(id){
  const b = begripVan(id), vd = b.voorbeeld, tekst = { titel: '', al: vd.al }; let stap = -1;
  const teken = () => {
    const laatste = stap >= vd.stappen.length - 1;
    app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">✕ Stoppen</button><span>Examenbegrip · ${esc(b.naam)}</span></div>
      <div class="k-kaart bl-begrip"><span class="on-label">${b.ic} Examenbegrip</span><h1>${esc(b.naam)}</h1>
        ${b.uitleg.map(x => `<p>${esc(x)}</p>`).join('')}
        <dl class="bl-begriplijst">${b.lijst.map(([t, u]) => `<div><dt>${esc(t)}</dt><dd>${esc(u)}</dd></div>`).join('')}</dl></div>
      <h2 class="bl-tussen">Zo doe je dat</h2>
      <div class="bl-lees">
        <section class="bl-tekst micro" aria-label="Voorbeeldtekst"><div id="blTekst">${tekstHtml(tekst, {})}</div></section>
        <section class="bl-vraagvak k-kaart" aria-live="polite"><span class="k-cat">Kijk hoe een goede lezer het doet</span>
          <h3 class="bl-vraag" id="blV">${esc(vd.v)}</h3>
          <ol class="bl-denk">${vd.stappen.slice(0, stap + 1).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
          ${laatste ? `<div class="k-fb goed"><b>Antwoord: ${esc(vd.antwoord)}</b></div>` : ''}
          <div class="k-knoppen">${laatste ? `<button class="on-knop on-knop-actie" id="blOefen">Oefen zelf: ${esc(b.oefen.titel)} →</button>` : `<button class="on-knop on-knop-actie" id="blStap">${stap < 0 ? 'Laat zien hoe je het aanpakt →' : 'Volgende denkstap →'}</button>`}</div>
        </section></div>${voet()}`, true);
    $('#blStop').onclick = thuis;
    if ($('#blStap')) $('#blStap').onclick = () => { stap++; teken(); ($('#blStap') || $('#blOefen')).focus() };
    if ($('#blOefen')) $('#blOefen').onclick = () => { SES = { modus: 'begrip', begrip: b.id, tekst: b.oefen, rij: b.oefen.vragen.map(q => ({ tekst: b.oefen, q })), i: 0, goed: 0, vormen: [], extra: null }; volgende() };
  };
  teken();
}
const BL_EXAMEN_STAPPEN = `<ol class="bl-stappen"><li><b>Oriënteer je.</b> Lees de titel, de soort tekst en de eerste en laatste alinea. Waar gaat het over, en wat wil de schrijver?</li>
      <li><b>Lees de vraag eerst.</b> Staat er een alinea in de vraag? Lees die alinea dan nog een keer precies.</li>
      <li><b>Zoek het bewijs.</b> Kies pas een antwoord als je de zin in de tekst hebt gevonden die het bewijst.</li>
      <li><b>Let op signaalwoorden.</b> Woorden als daarom, maar, bovendien en dus laten zien hoe zinnen en alinea's met elkaar te maken hebben.</li></ol>`;
// Oefenexamen: eerst een korte uitleg over de aanpak, dan drie teksten zonder hints. Wie het opnieuw doet, krijgt het andere examen.
function examenUitleg(){
  const alle = examenTeksten(), nrs = [...new Set(alle.map(t => t.examen))].sort((a, b) => a - b);
  const nr = nrs[(B.examen || []).filter(e => nrs.includes(e.nr)).length % nrs.length];
  const teksten = alle.filter(t => t.examen === nr).sort((a, b) => a.nr - b.nr), n = teksten.reduce((a, t) => a + t.vragen.length, 0);
  app(`<div class="k-kaart"><span class="on-label">Oefenexamen ${nrs.indexOf(nr) + 1} · lezen ${examenNaam()}</span><h1>Zo pak je een examentekst aan</h1>
    <p>Je leest ${teksten.length} teksten en beantwoordt ${n} vragen, zonder hints. Je kunt nog wisselen van antwoord tot je op Volgende tikt.</p>
    ${BL_EXAMEN_STAPPEN}
    <ul class="bl-boeken">${teksten.map(t => `<li><b>${esc(t.titel)}</b><small>${esc(t.label)} · ${t.vragen.length} vragen</small></li>`).join('')}</ul>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blStart">Start het oefenexamen</button><button class="on-knop on-knop-rand donker" id="blThuis">Terug</button></div></div>${voet()}`);
  $('#blStart').onclick = () => { SES = { modus: 'toets', examen: nr, rij: teksten.flatMap(t => t.vragen.map(q => ({ tekst: t, q }))), i: 0, goed: 0, mis: [], vormen: [], extra: null, res: [] }; volgende() };
  $('#blThuis').onclick = thuis;
}
// Uitslag per examenbegrip, met een knop naar de uitleg van elk begrip. Het niveau verandert niet: dit is oefenen voor het examen.
// Volledig oefenexamen: zelfde aanpak, lange teksten, en een klok als je die zelf aanzet. Met de dyslexiemodus staat hij uit.
function langExamenUitleg(){
  const teksten = langTeksten(), n = teksten.reduce((a, t) => a + t.vragen.length, 0), min = BL_LANG_KLOK[langNiv()];
  const dys = typeof blSteunAan === 'function' && blSteunAan();
  const woorden = t => t.al.flat().join(' ').split(/\s+/).length;
  app(`<div class="k-kaart"><span class="on-label">Lang oefenexamen · lezen ${langNaam()}</span><h1>Teksten op examenlengte</h1>
    <p>Je leest ${teksten.length} lange teksten en beantwoordt ${n} vragen, zonder hints. De teksten zijn zo lang als op het echte examen. Het echte examen heeft wel meer teksten en vragen. Zo oefen je ook je leesconditie. Het examen wordt niet tussendoor bewaard, dus begin als je ongeveer ${min} minuten hebt.</p>
    ${BL_EXAMEN_STAPPEN}
    <ul class="bl-boeken">${teksten.map(t => `<li><b>${esc(t.titel)}</b><small>${esc(t.label)} · ongeveer ${Math.round(woorden(t) / 50) * 50} woorden · ${t.vragen.length} vragen</small></li>`).join('')}</ul>
    <label class="bl-steunvink"><input type="checkbox" id="blKlokAan"${dys ? ' disabled' : ''}> <b>Met klok</b> (${min} minuten)</label>
    <p class="zacht klein">${dys ? 'In de dyslexiemodus staat de klok altijd uit. Neem de tijd die je nodig hebt.' : 'De klok staat standaard uit. Is de tijd om, dan mag je het examen gewoon afmaken.'}</p>
    <div class="k-knoppen"><button class="on-knop on-knop-actie" id="blStart">Start het examen</button><button class="on-knop on-knop-rand donker" id="blThuis">Terug</button></div></div>${voet()}`);
  $('#blStart').onclick = () => {
    const klok = !dys && $('#blKlokAan').checked ? Date.now() + min * 60000 : 0;
    SES = { modus: 'toets', examen: teksten[0].examen, lang: 1, klok, rij: teksten.flatMap(t => t.vragen.map(q => ({ tekst: t, q }))), i: 0, goed: 0, mis: [], vormen: [], extra: null, res: [] };
    blKlokStart(); volgende();
  };
  $('#blThuis').onclick = thuis;
}
let blKlokTik = null;
function blKlokZet(){
  const el = typeof document !== 'undefined' && document.getElementById('blKlok');
  if (!el || !SES || !SES.klok) return;
  const r = Math.max(0, Math.round((SES.klok - Date.now()) / 1000));
  el.textContent = r ? `Nog ${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}` : 'De tijd is om. Maak het examen rustig af.';
}
function blKlokStart(){
  clearInterval(blKlokTik);
  if (!SES || !SES.klok) return;
  blKlokTik = setInterval(() => { if (!SES || !SES.klok || SES.modus !== 'toets') return clearInterval(blKlokTik); blKlokZet() }, 1000);
}
function examenUitslag(s){
  clearInterval(blKlokTik);
  const n = s.rij.length, per = {};
  s.rij.forEach((r, i) => { const k = r.q.begrip; per[k] = per[k] || { g: 0, n: 0 }; per[k].n++; if (s.res[i]) per[k].g++ });
  B.examen = (B.examen || []).concat({ d: new Date().toISOString().slice(0, 10), nr: s.examen, g: s.goed, n }).slice(-20);
  s.mis.forEach(m => { const x = vhVan(m.vh); x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG });   // wat misging, komt terug in het herhalen
  blBewaar();
  const rijen = BL_BEGRIPPEN.filter(b => per[b.id]).map(b => { const p = per[b.id]; return { b, p, zwak: p.g / p.n < 0.75 } });
  const zwak = rijen.filter(r => r.zwak);
  B.zwak = zwak.map(r => r.b.id); B.zwak.forEach(bgZwak); blBewaar();   // zwakke begrippen staan daarna bovenaan en oranje in het overzicht
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">📝</span>
    <h1>${s.lang ? 'Lang oefenexamen' : `Oefenexamen ${[...new Set(examenTeksten().map(t => t.examen))].sort((a, b) => a - b).indexOf(s.examen) + 1}`} klaar</h1>
    <p>Je had er <b>${s.goed} van de ${n}</b> goed.</p>
    <p class="zacht">${zwak.length ? 'Hieronder zie je per examenbegrip hoe het ging. Oefen eerst de begrippen met een oranje rand.' : 'Bij elk examenbegrip had je drie kwart of meer goed. Knap gelezen!'}</p>
    <div class="bl-strats bl-examenbegrippen">${rijen.map(({ b, p, zwak }) => `<button class="bl-strat${zwak ? ' zwak' : ''}" data-b="${b.id}"><b>${b.ic} ${esc(b.naam)}</b><small>${p.g} van de ${p.n} goed${zwak ? ' · oefen dit begrip' : ''}</small></button>`).join('')}</div>
    ${foutenHtml(s.mis)}
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blThuis">Naar het overzicht</button></div></div>${voet()}`);
  $$('[data-b]').forEach(x => x.onclick = () => startBegrip(x.dataset.b));
  $('#blThuis').onclick = thuis;
}
function toetsUitslag(s){
  const n = s.rij.length, gehaald = s.goed / n >= BL_TOETS_GRENS;
  B.toets = (B.toets || []).concat({ d: new Date().toISOString().slice(0, 10), g: s.goed, n, niv: B.niv, v: s.versie }).slice(-20);
  const was = B.niv;
  if (gehaald) { B.niv = Math.min(nivMax(), B.niv + 1); B.hoogst = Math.max(B.hoogst || 0, B.niv) }
  s.mis.forEach(m => { const x = vhVan(m.vh); x.stap = 0; x.due = nu() + BL_RITME[0] * BL_DAG });   // wat misging, komt terug in het herhalen
  blBewaar();
  app(`<div class="k-kaart k-midden bl-klaar"><span class="k-groot" aria-hidden="true">${gehaald ? '🏅' : '📖'}</span>
    <h1>${gehaald ? 'Niveautoets gehaald!' : 'Nog even oefenen'}</h1>
    <p>Je had er <b>${s.goed} van de ${n}</b> goed. Nodig: ${Math.ceil(BL_TOETS_GRENS * n)}.</p>
    <p class="zacht">${gehaald ? `Vanaf nu lees je de teksten van ${naamNiv(B.niv)}.${B.niv === BL_KRITISCH_VANAF && was < BL_KRITISCH_VANAF ? ' Je oefent er ook met feit en mening.' : ''}` : 'Lees nog een paar teksten en herhaal wat lastig was. Daarna kun je de toets opnieuw doen.'}</p>
    ${foutenHtml(s.mis)}
    <div class="k-knoppen midden"><button class="on-knop on-knop-actie" id="blThuis">Naar het overzicht</button></div></div>${voet()}`);
  $('#blThuis').onclick = thuis;
}

// De klok (alleen bij het volledige oefenexamen, als het kind hem zelf aanzet) staat meteen goed bij elke nieuwe vraag.
{ const toonVraagZonderKlok = toonVraag; toonVraag = function (item, isExtra) { toonVraagZonderKlok(item, isExtra); blKlokZet() } }
// Pas starten als alle scripts geladen zijn: dan doen de aanvullingen (bl-steun, bl-samenvat, bl-open, bl-vo) ook mee op het
// eerste scherm. De demo (bl-demo.js) tekent zelf zijn eerste scherm.
function blStartNaLaden(){ if (typeof BL_DEMO !== 'undefined' && BL_DEMO) return; blStart() }
if (typeof document !== 'undefined' && document.getElementById('app')) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', blStartNaLaden); else blStartNaLaden() }
