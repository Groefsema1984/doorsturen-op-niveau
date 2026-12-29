// Begrijpend Lezen · uitlegfilmpjes (zoals Rekenen, thread 17 Uitlegfilmpjes)
// © 2026 Op Niveau. Alle rechten voorbehouden.
//
// De filmpjes staan op op-niveau.nl/uitleg/films (één plek voor alle vakken): films.json geeft {id,vak,groep,titel},
// koppeling.json per vak (BL = 'lezen'): film-id -> lijst leerdoel-id's (zelfde id's als kerndoelen/koppeling.json: niv5.signaal,
// examen.tekstdoel). Lukt het laden niet (offline, nog geen films), dan is er gewoon geen kaart en geen knop.
// - Na 2 fouten op hetzelfde leerdoel in één ronde (niet in één keer goed) komt onder de uitleg een kaartje met één zin
//   uitleg en "Bekijk de uitleg". Nooit verplicht, hoogstens 1x per dag per leerdoel. Niet in toetsen en examens.
// - Na het filmpje: "Probeer er nu zelf een" = de vergelijkbare opgave (als die er in deze ronde nog is).
// - Uitlegbibliotheek: knop op het beginscherm, filmpjes van het eigen niveau bovenaan, bekeken krijgt een ✓.
// Wat aangeboden en bekeken is, staat alleen in localStorage 'opn-films-begrijpend-lezen'. Niets gaat naar de server.
// Dit bestand wikkelt afronden() en thuis() van bl.js in; de noodrem in afronden() blijft zoals hij is.

const FILM_VAK = 'lezen', FILM_SLEUTEL = 'opn-films-begrijpend-lezen', FILM_FOUTEN = 2;   // filmbron: vak 'lezen' (map uitleg/films/lezen/)
const FILM_BASIS = 'https://media.op-niveau.nl/uitleg/films/';   // eigen media-site (sinds 29-12), zodat op-niveau.nl onder 1 GB blijft
let FILMS = null;   // null = nog niet geladen, false = niet beschikbaar, anders {lijst, perLd, perId}

function filmsLaden(klaar){
  if (FILMS !== null || filmsLaden.bezig || typeof fetch !== 'function') { if (FILMS !== null && klaar) klaar(); return }
  filmsLaden.bezig = true;
  const haal = f => fetch(FILM_BASIS + f, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(r.status));
  Promise.all([haal('films.json'), haal('koppeling.json')]).then(([lijst, kop]) => {
    const k = (kop && kop[FILM_VAK]) || {}, perLd = {}, perId = {};
    const eigen = (Array.isArray(lijst) ? lijst : []).filter(f => f && f.vak === FILM_VAK && /^[a-z0-9-]+$/.test(f.id || '') && f.titel);
    eigen.forEach(f => { perId[f.id] = f; (Array.isArray(k[f.id]) ? k[f.id] : []).forEach(ld => { if (typeof ld === 'string') (perLd[ld] = perLd[ld] || []).push(f) }) });
    FILMS = eigen.length ? { lijst: eigen, perLd, perId } : false;
  }).catch(() => { FILMS = false }).finally(() => { filmsLaden.bezig = false; filmKnopThuis(); if (klaar) klaar() });
}
const filmLocal = () => { try { return JSON.parse(localStorage.getItem(FILM_SLEUTEL)) || {} } catch (e) { return {} } };
function filmLocalZet(f){ const d = filmLocal(); f(d); try { localStorage.setItem(FILM_SLEUTEL, JSON.stringify(d)) } catch (e) {} }
const filmDag = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const filmUrl = (f, ext) => FILM_BASIS + FILM_VAK + '/' + f.id + ext;
const filmGroep = niv => (niv || 1) + 2;   // niveau 1 = groep 3, niveau 7 = klas 1
const filmGroepNaam = g => g <= 8 ? 'groep ' + g : 'klas ' + (g - 8);
// het leerdoel van de vraag die net klaar is: examenbegrip bij het oefenen van een begrip, anders niveau x deelvaardigheid
function filmLd(item, vh){
  if (SES.modus === 'begrip' && SES.begrip) return { ld: 'examen.' + SES.begrip, niv: B.niv };
  if (item && item.begrip) return { ld: 'examen.' + item.begrip, niv: B.niv };
  const niv = (item && item.tekst && item.tekst.niv) || B.niv;
  return vh ? { ld: 'niv' + niv + '.' + vh, niv } : null;
}
// bij meer films voor één leerdoel: de film waarvan de groep het dichtst bij het niveau ligt
function filmVoorLd(ld, niv){
  const l = FILMS && FILMS.perLd[ld]; if (!l || !l.length) return null; const g = filmGroep(niv);
  return l.slice().sort((a, b) => Math.abs(a.groep - g) - Math.abs(b.groep - g) || a.groep - b.groep)[0];
}
function filmZin(vh){
  const id = SES.modus === 'begrip' ? SES.begrip : SES.item && SES.item.begrip;
  if (id && typeof begripVan === 'function') { const b = begripVan(id); return b ? b.kort : '' }
  return BL_VH[vh] ? BL_VH[vh].uitleg : '';
}

// ---------- kaartje na 2 fouten ----------
if (typeof afronden === 'function') {
  const afrondenOrigineel = afronden;
  afronden = function (goed, vh, fb) {
    const item = SES.item, telt = goed && SES.poging === 1;
    afrondenOrigineel.apply(this, arguments);
    try { if (!telt) filmNaFout(item, vh) } catch (e) {}
  };
}
function filmNaFout(item, vh){
  if (!FILMS || !item || SES.modus === 'toets') return;
  const x = filmLd(item, vh); if (!x) return;
  if (SES.modus === 'herhaal') return filmHulpHerhaal(x, vh);
  SES.ldFout = SES.ldFout || {}; const n = SES.ldFout[x.ld] = (SES.ldFout[x.ld] || 0) + 1;
  if (n < FILM_FOUTEN) return;
  const f = filmVoorLd(x.ld, x.niv); if (!f) return;
  const d = filmLocal(); if (d.a && d.a[x.ld] === filmDag()) return;
  filmLocalZet(y => { y.a = Object.assign({}, y.a, { [x.ld]: filmDag() }) });
  const fb = document.getElementById('blFb'); if (!fb) return;
  const zin = filmZin(vh);
  fb.insertAdjacentHTML('beforeend', `<div class="k-fb bl-filmkaart"><span class="on-label">Uitlegfilmpje</span>${zin ? `<p>${esc(zin)}</p>` : ''}<p class="zacht klein">In het filmpje "${esc(f.titel)}" zie je hoe het werkt.</p><div class="bl-filmbeeld">${filmVideo(f)}${document.getElementById('blExtra') ? '<p class="bl-filmna" hidden><button class="on-knop on-knop-actie" type="button">Probeer er nu zelf een →</button></p>' : ''}</div></div>`);
  const na = fb.querySelector('.bl-filmkaart:last-child .bl-filmna button'); if (na) na.onclick = () => { const e = document.getElementById('blExtra'); if (e) e.click() };
}

// Herhaling (Sander 29-12, "Ja, alle drie", zoals in de andere vakken): het leerdoel komt eerst terug zonder filmpje, want zelf
// ophalen werkt beter dan opnieuw kijken (Roediger en Karpicke 2006). Gaat de herhaalvraag fout, dan staat het filmpje er als
// hulp bij, achter een knop. Hoogstens 1x per dag per leerdoel.
function filmHulpHerhaal(x, vh){
  const f = filmVoorLd(x.ld, x.niv); if (!f) return;
  const d = filmLocal(); if (d.h && d.h[x.ld] === filmDag()) return;
  const fb = document.getElementById('blFb'); if (!fb) return;
  filmLocalZet(y => { y.h = Object.assign({}, y.h, { [x.ld]: filmDag() }) });
  fb.insertAdjacentHTML('beforeend', `<div class="k-fb bl-filmkaart bl-filmhulp"><span class="on-label">Hulp</span><p class="zacht klein">Wil je het nog eens zien? In het filmpje "${esc(f.titel)}" zie je hoe het werkt.</p><p><button class="on-knop on-knop-rand donker" type="button" id="blFilmHulp">▶ Bekijk het filmpje</button></p><div class="bl-filmbeeld" hidden>${filmVideo(f)}</div></div>`);
  const k = document.getElementById('blFilmHulp');
  if (k) k.onclick = () => { const beeld = k.closest('.bl-filmhulp').querySelector('.bl-filmbeeld'); beeld.hidden = false; k.parentNode.remove(); try { beeld.querySelector('video').play() } catch (e) {} };
}

// ---------- kijkvraag na het filmpje ----------
// Is een filmpje uitgekeken, dan volgt één vraag over wat er te zien was (films.json, veld vragen:
// 'vraag|goed|fout[|fout[|fout]]|seconde|uitleg'). Bij een fout: "Kijk terug vanaf m:ss". Vragen vlak na een filmpje helpen
// beter onthouden (Szpunar, Khan en Schacter 2013). Het antwoord blijft op dit apparaat; er gaat niets naar de server.
function kvLees(s){
  const p = String(s == null ? '' : s).split('|').map(x => x.trim()), n = p.length;
  if (n < 5 || n > 7 || !p[0] || !p[1]) return null;
  const sec = Number(p[n - 2]), fout = p.slice(2, n - 2).filter(Boolean);
  if (!fout.length || fout.length !== n - 4 || !(sec >= 0) || fout.includes(p[1])) return null;
  return { vraag: p[0], goed: p[1], fout, sec: Math.floor(sec), uitleg: p[n - 1] };
}
const kvVragen = f => (f && Array.isArray(f.vragen) ? f.vragen : []).map(kvLees).filter(Boolean);
const kvTijd = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function kvKies(f){   // om de beurt, zodat wie opnieuw kijkt een andere vraag krijgt
  const l = kvVragen(f); if (!l.length) return null;
  const d = filmLocal(), k = (d.k && d.k[f.id]) || 0; filmLocalZet(x => { x.k = Object.assign({}, x.k, { [f.id]: k + 1 }) });
  return l[k % l.length];
}
if (typeof document !== 'undefined') document.addEventListener('ended', e => {
  const v = e.target; if (!v || !v.dataset || !v.dataset.uitleg || !v.parentNode) return;
  const f = FILMS && FILMS.perId[v.dataset.uitleg]; if (!f || v.parentNode.querySelector('.bl-kijkvraag')) return;
  const q = kvKies(f); if (!q) return kvProbeerTonen(v);
  const mix = [q.goed, ...q.fout].map((t, i) => ({ t, goed: i === 0 })).map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const blok = document.createElement('div'); blok.className = 'bl-kijkvraag'; blok.setAttribute('role', 'group'); blok.setAttribute('aria-label', 'Kijkvraag');
  blok.innerHTML = `<span class="on-label">Kijkvraag</span><p class="bl-kvvraag">${esc(q.vraag)}</p><div class="k-opties">${mix.map((o, i) => `<button class="k-optie bl-kvoptie" type="button" data-kv="${i}"><b>${'ABCD'[i]}</b> ${esc(o.t)}</button>`).join('')}</div><div class="bl-kvfb" aria-live="polite"></div>`;
  const na = v.parentNode.querySelector('.bl-filmna'); if (na) v.parentNode.insertBefore(blok, na); else v.parentNode.appendChild(blok);
  try { if (SES && Array.isArray(SES.vormen) && SES.modus !== 'toets') SES.vormen.push('mc') } catch (x) {}   // telt als keuzevraag: nooit 3 op rij
  blok.querySelectorAll('.bl-kvoptie').forEach(b => b.onclick = () => {
    if (blok.dataset.klaar) return; blok.dataset.klaar = '1';
    const o = mix[+b.dataset.kv];
    blok.querySelectorAll('.bl-kvoptie').forEach((k, i) => { k.disabled = true; if (mix[i].goed) k.classList.add('goed'); else if (k === b) k.classList.add('fout') });
    const fb = blok.querySelector('.bl-kvfb');
    fb.innerHTML = o.goed ? `<div class="k-fb goed"><p><b>Goed gezien!</b> ${esc(q.uitleg)}</p></div>`
      : `<div class="k-fb fout"><p><b>Het goede antwoord is: ${esc(q.goed)}.</b> ${esc(q.uitleg)}</p><p><button class="on-knop on-knop-rand donker" type="button" id="blKvTerug">Kijk terug vanaf ${kvTijd(q.sec)}</button></p></div>`;
    kvProbeerTonen(v);
    const t = fb.querySelector('#blKvTerug'); if (t) t.onclick = () => { try { v.currentTime = q.sec; v.play() } catch (y) {} };
  });
  try { blok.querySelector('.bl-kvoptie').focus({ preventScroll: true }) } catch (x) {}
}, true);

// ---------- het filmpje ----------
// Het filmpje staat meteen als beeld (poster): één tik en het speelt af (wens Sander 25-12). Geen knop of venster meer.
function filmVideo(f){
  return `<video class="bl-filmvideo" crossorigin="anonymous" controls playsinline preload="none" data-uitleg="${f.id}" aria-label="Uitlegfilmpje: ${esc(f.titel)}" poster="${filmUrl(f, '-poster.jpg')}"><source src="${filmUrl(f, '.mp4')}" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="${filmUrl(f, '.vtt')}" default></video>`;
}
if (typeof document !== 'undefined') document.addEventListener('play', e => {
  const v = e.target; if (!v || !v.dataset || !v.dataset.uitleg) return;
  try { stopVoorlezen() } catch (x) {}
  document.querySelectorAll('video').forEach(w => { if (w !== v) try { w.pause() } catch (x) {} });
  const id = v.dataset.uitleg; filmLocalZet(x => { x.b = Object.assign({}, x.b, { [id]: 1 }) });
  const na = v.parentNode && v.parentNode.querySelector('.bl-filmna'); if (na && !kvVragen(FILMS && FILMS.perId[id]).length) na.hidden = false;
}, true);
// "Probeer er nu zelf een" komt pas na het antwoord op de kijkvraag (zoals in de motorvakken), zodat niemand de vraag overslaat
function kvProbeerTonen(v){
  const na = v.parentNode && v.parentNode.querySelector('.bl-filmna'); if (na) na.hidden = false;
  const l = v.closest && v.closest('#blFilmLaag'), k = l && l.querySelector('#blFilmProbeer'); if (k) k.hidden = false;
}
function filmOpen(id, vanVraag){
  const f = FILMS && FILMS.perId[id]; if (!f) return;
  try { stopVoorlezen() } catch (e) {}
  filmSluit(); const terug = document.activeElement;
  const probeer = vanVraag && !!document.getElementById('blExtra');
  const laag = document.createElement('div'); laag.className = 'bl-filmlaag'; laag.id = 'blFilmLaag';
  laag.setAttribute('role', 'dialog'); laag.setAttribute('aria-modal', 'true'); laag.setAttribute('aria-label', f.titel);
  laag.innerHTML = `<div class="bl-filmvak"><h2>${esc(f.titel)}</h2>
    <video crossorigin="anonymous" controls playsinline preload="metadata" data-uitleg="${f.id}" poster="${filmUrl(f, '-poster.jpg')}"><source src="${filmUrl(f, '.mp4')}" type="video/mp4"><track kind="captions" srclang="nl" label="Nederlands" src="${filmUrl(f, '.vtt')}" default></video>
    <div class="k-knoppen">${probeer ? `<button class="on-knop on-knop-actie" type="button" id="blFilmProbeer"${kvVragen(f).length ? ' hidden' : ''}>Probeer er nu zelf een →</button>` : ''}<button class="on-knop on-knop-rand donker" type="button" id="blFilmSluit">Sluiten</button></div></div>`;
  laag.addEventListener('click', e => { if (e.target === laag) filmSluit() });
  laag._terug = terug; document.body.appendChild(laag); document.body.classList.add('bl-filmopen');
  laag.querySelector('#blFilmSluit').onclick = filmSluit;
  if (probeer) laag.querySelector('#blFilmProbeer').onclick = () => { filmSluit(); const e = document.getElementById('blExtra'); if (e) e.click() };
  const v = laag.querySelector('video');
  v.addEventListener('play', () => filmLocalZet(x => { x.b = Object.assign({}, x.b, { [id]: 1 }) }), { once: true });
  try { v.focus() } catch (e) {}
}
function filmSluit(){
  const l = document.getElementById('blFilmLaag'); if (!l) return;
  try { l.querySelector('video').pause() } catch (e) {}
  l.remove(); document.body.classList.remove('bl-filmopen'); try { l._terug && l._terug.focus() } catch (e) {}
}
if (typeof document !== 'undefined') document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('blFilmLaag')) filmSluit() });

// ---------- uitlegbibliotheek ----------
function filmKnopThuis(){
  const m = typeof document !== 'undefined' && document.getElementById('app');
  if (!m || !FILMS || m.querySelector('#blFilms') || !m.querySelector('.bl-strats')) return;
  const n = FILMS.lijst.filter(f => f.groep === filmGroep(B.niv)).length;
  m.querySelector('.bl-strats').insertAdjacentHTML('afterend', `<button class="bl-pleziertje bl-filmsknop" id="blFilms"><b>▶ Uitlegfilmpjes</b><small>${n ? `${n} ${n === 1 ? 'filmpje' : 'filmpjes'} bij jouw niveau.` : 'Korte filmpjes die laten zien hoe een goede lezer het aanpakt.'}</small></button>`);
  m.querySelector('#blFilms').onclick = filmBibliotheek;
}
if (typeof thuis === 'function') {
  const thuisOrigineel = thuis;
  thuis = function () { thuisOrigineel.apply(this, arguments); if (FILMS === null) filmsLaden(); else filmKnopThuis() };
}
function filmBibliotheek(){
  if (!FILMS) return;
  const b = filmLocal().b || {}, g = filmGroep(B.niv);
  const tegel = f => `<div class="bl-filmtegel">${filmVideo(f)}<span><b>${esc(f.titel)}</b>${b[f.id] ? '<small>✓ bekeken</small>' : ''}</span></div>`;
  const groepen = [...new Set(FILMS.lijst.map(f => f.groep))].sort((x, y) => Math.abs(x - g) - Math.abs(y - g) || x - y);
  const blok = x => `<div class="bl-filmrij">${FILMS.lijst.filter(f => f.groep === x).map(tegel).join('')}</div>`;
  const eigen = groepen[0];
  app(`<div class="k-vraagkop"><button class="k-stop" id="blStop">← Terug</button><span>Uitlegfilmpjes</span></div>
    <div class="k-kaart"><h1>Kijk hoe het werkt</h1><h2 class="bl-tussen">${eigen === g ? 'Bij jouw niveau' : 'Het dichtst bij jouw niveau'} <span class="zacht">(${filmGroepNaam(eigen)})</span></h2>${blok(eigen)}</div>
    ${groepen.slice(1).map(x => `<details class="k-kaart bl-filmgroep"><summary>${filmGroepNaam(x)}</summary>${blok(x)}</details>`).join('')}
    ${voet()}`);
  $('#blStop').onclick = thuis;
}
// films vast laden, zodat het kaartje er na 2 fouten meteen is
if (typeof document !== 'undefined' && document.getElementById && typeof window !== 'undefined') filmsLaden();
