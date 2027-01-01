/* ===== Demo Op Niveau: een paar vragen zonder account =====
   Niets wordt bewaard en niets gaat naar een server.
   ?vak=<vak> (alle vakken in DEMO_VAKKEN, ook uit vragen-vakken.js) → alleen dat vak (4 vragen), zonder vak → Rekenen, Taal en Topo (3 per vak).
   Vormen: meerkeuze, getal, tekst, koppelen, volgorde, tikken op de kaart, naam typen bij een plek op de kaart.
   Eerste fout: hint. Tweede fout: het goede antwoord met uitleg; bij intikken typt het kind het goede antwoord daarna over.
   Topo: een kleine spelfout telt als goed (de plek is herkend), maar het kind typt de naam nog één keer goed over. */
(function () {
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b };
  const schudAnders = a => { if (a.length < 2) return a.slice(); let b; do b = schud(a); while (b.every((x, i) => x === a[i])); return b };
  const SVGNS = 'http://www.w3.org/2000/svg';
  // een plaatje als emoji (bijv. Engels groep 3-4) groter tonen
  const emo = t => /^[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/u.test(t) ? `<span class="d-emoji">${esc(t)}</span>` : esc(t);
  const KLEUREN = ['#F28C28', '#22B8A7', '#7B55D6', '#F7C948', '#2F6FB3'];

  const par = new URLSearchParams(location.search);
  // Begrijpend Lezen: dezelfde groepknoppen als de andere vakken; daarna de lees-demo met die groep (één tekst, 3 vragen)
  if (par.get('vak') === 'lezen') {
    document.body.dataset.vak = 'lezen';
    const t = document.getElementById('dTitel'), l = document.getElementById('dLead');
    if (t) t.textContent = 'Probeer Begrijpend Lezen op Niveau';
    if (l) l.textContent = 'Uw kind leest één korte tekst op het eigen niveau en beantwoordt 3 vragen. Zonder account, gratis en er wordt niets bewaard. Fout? Dan helpt een hint, daarna volgt uitleg.';
    document.title = 'Probeer Begrijpend Lezen op Niveau gratis · Op Niveau';
    const BL = { 1: 4, 2: 6, 3: 8, 4: 9 };
    const d = document.getElementById('demo');
    d.innerHTML = `<div class="d-kaart d-start">
      <h2>In welke groep zit uw kind?</h2>
      <p class="zacht">Dan krijgt uw kind een korte tekst met 3 vragen die passen bij de groep. Het duurt een paar minuten.</p>
      <div class="d-groepen">${DEMO_GROEPEN.map(g => `<a class="on-knop on-knop-rand d-groep" href="../begrijpend-lezen/?demo=1&amp;groep=${BL[g.id]}">${esc(g.naam)}</a>`).join('')}</div>
    </div>`;
    return;
  }
  const EEN = DEMO_VAKKEN[par.get('vak')] ? par.get('vak') : null;
  const WINKEL = /OpNiveauApp/.test(navigator.userAgent) || par.get('winkel') === '1';
  let VAKKEN = EEN ? [EEN] : ['rekenen', 'taal', 'topo'];
  const RONDE = !EEN && typeof DEMO_RONDE === 'object';
  const vakInfo = v => DEMO_VAKKEN[v] || DEMO_VAKKEN_EXTRA[v];
  const PER_VAK = EEN ? 4 : 3;
  const doos = $('#demo');
  let S = null;

  function zetVak(vak) { document.body.dataset.vak = vak || 'algemeen'; }

  // ---------- start ----------
  function start() {
    zetVak(EEN);
    const wat = EEN ? `${PER_VAK} vragen ${DEMO_VAKKEN[EEN].naam}` : RONDE ? '10 vragen uit verschillende vakken' : `${PER_VAK * VAKKEN.length} vragen: Rekenen, Taal en Topo`;
    // een vak dat later begint (bijvoorbeeld Geschiedenis vanaf groep 5) heeft voor de jongste groep geen vragen
    const groepen = EEN ? DEMO_GROEPEN.filter(g => DEMO_VRAGEN[EEN][g.id]) : DEMO_GROEPEN;
    const later = EEN && groepen.length < DEMO_GROEPEN.length ? `<p class="zacht d-later">${esc(DEMO_VAKKEN[EEN].naam)} begint vanaf ${esc(groepen[0].naam.toLowerCase().replace(/ en \d+$/, ''))}.</p>` : '';
    doos.innerHTML = `<div class="d-kaart d-start">
      <h2>In welke groep zit uw kind?</h2>
      <p class="zacht">Dan krijgt uw kind ${esc(wat)} die passen bij de groep. Het duurt een paar minuten.</p>
      <div class="d-groepen">${groepen.map(g => `<button type="button" class="on-knop on-knop-rand d-groep" data-g="${g.id}">${esc(g.naam)}</button>`).join('')}</div>
      ${later}
    </div>`;
    $$('.d-groep').forEach(b => b.onclick = () => begin(+b.dataset.g));
  }

  function begin(groep) {
    const lijst = [];
    if (RONDE) {
      DEMO_RONDE[groep].forEach(([vak, n]) => lijst.push({ vak, q: n === undefined ? DEMO_EXTRA[vak][groep] : DEMO_VRAGEN[vak][groep][n], film: DEMO_FILMS[`${vak}-${groep}-${n}`] }));
      VAKKEN = lijst.map(x => x.vak).filter((v, i, a) => a.indexOf(v) === i);
    } else for (const vak of VAKKEN) DEMO_VRAGEN[vak][groep].slice(0, PER_VAK).forEach(q => lijst.push({ vak, q }));
    S = { groep, lijst, i: 0, goed: 0, perVak: {}, uit: [] };
    toon();
    doos.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- vraag ----------
  const TIP = {
    koppel: 'Tik links iets aan en daarna rechts wat erbij hoort.',
    volgorde: 'Tik de blokjes aan in de goede volgorde. Tik een gekozen blokje aan om het terug te zetten.'
  };
  function toon() {
    const { vak, q } = S.lijst[S.i];
    S.poging = 0; S.klaar = false; S.fase = null; S.kaartKeus = null; S.svg = null;
    zetVak(vak);
    doos.innerHTML = `<div class="d-kaart d-vraag${q.vorm === 'kaart' ? ' d-kaartvraag' : ''}">
      <div class="d-kop">${kopVak(vak)}<span class="d-teller">${vak !== 'topo' ? `<span class="d-nivchip">Niveau ${START_NIV[S.groep]}</span>` : ''}<span class="d-demo">Demo</span><span class="zacht">Vraag ${S.i + 1} van ${S.lijst.length}</span></span></div>
      <div class="on-voortgang" aria-hidden="true"><i></i></div>
      <h2 id="dVraag" tabindex="-1">${esc(q.vraag)}</h2>
      ${TIP[q.vorm] ? `<p class="zacht d-tip">${TIP[q.vorm]}</p>` : ''}
      <div id="dAntw">${antwoordVak(q)}</div>
      <div id="dFb" aria-live="polite"></div>
      <div class="d-knoppen"><button type="button" class="on-knop on-knop-vak" id="dCheck">Controleer</button></div>
    </div>`;
    $('.on-voortgang>i').style.setProperty('--p', (100 * S.i / S.lijst.length) + '%');
    $('#dCheck').onclick = controleer;
    if (q.vorm === 'mc') $$('.on-optie').forEach(b => b.onclick = () => { if (S.klaar || b.disabled) return; $$('.on-optie').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); });
    if (q.vorm === 'koppel') koppelStart(q);
    if (q.vorm === 'volgorde') volgordeStart(q);
    if (q.vorm === 'kaart' || q.vorm === 'kaartnaam') tekenKaart(q);
    const inp = $('#dInvoer');
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); S.klaar ? verder() : controleer(); } });
    if (S.i > 0) (inp || $('#dVraag')).focus({ preventScroll: true });
  }

  function kopVak(vak) {
    const v = vakInfo(vak);
    return v.wm ? `<img class="d-wm" src="../huisstijl/logo/${v.wm}" alt="${esc(v.naam)} op Niveau" width="150" height="36">`
      : `<span class="d-vakkop"><img src="../huisstijl/logo/vak/${v.icoon}.svg" alt="" width="34" height="34"><b>${esc(v.naam)}</b></span>`;
  }
  function filmBlok(f) {
    const b = `../media/uitlegfilmpjes/${f}`;
    return `<div class="d-film"><p><b>In de app hoort hier een uitlegfilmpje bij.</b> Kort, met ondertiteling. Kijk maar:</p>
      <video controls playsinline preload="none" poster="${b}-poster.jpg"><source src="${b}.mp4" type="video/mp4"><track kind="subtitles" srclang="nl" label="Nederlands" src="${b}.vtt" default>Uw browser kan dit filmpje niet afspelen.</video></div>`;
  }
  function invoerVak(plek) { return `<label class="d-invul breed"><span class="vh">Jouw antwoord</span><input id="dInvoer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(plek || 'Typ hier je antwoord')}"></label>`; }
  function antwoordVak(q) {
    if (q.vorm === 'mc') {
      S.volg = schud(q.opties.map((_, i) => i));
      return `<div class="d-opties">${S.volg.map((i, n) => `<button type="button" class="on-optie" aria-pressed="false" data-i="${i}"><b>${'ABC'[n]}</b>${esc(q.opties[i])}</button>`).join('')}</div>`;
    }
    if (q.vorm === 'getal') return `<label class="d-invul"><span class="vh">Jouw antwoord</span><input id="dInvoer" inputmode="decimal" autocomplete="off" spellcheck="false">${q.eenheid ? `<span class="d-eenheid">${esc(q.eenheid)}</span>` : ''}</label>`;
    if (q.vorm === 'tekst') return invoerVak(q.plek);
    if (q.vorm === 'koppel') return `<div class="d-koppel"><div class="d-kol" id="dLinks"></div><div class="d-kol" id="dRechts"></div></div>`;
    if (q.vorm === 'volgorde') return `<ol class="d-rij" id="dRij"></ol><div class="d-pool" id="dPool"></div>`;
    if (q.vorm === 'kaart') return `<div class="d-kaartvak" id="dKaart" role="group" aria-label="Kaart van Nederland. Tik op de goede plek."></div><p class="zacht d-tik" id="dTik">Tik op de kaart.</p>`;
    if (q.vorm === 'kaartnaam') return `<div class="d-kaartvak klein" id="dKaart" role="img" aria-label="Kaart van Nederland met één plek in oranje"></div>${invoerVak('Typ de naam')}`;
    return '';
  }

  // ---------- koppelen ----------
  function koppelStart(q) {
    S.k = { rechts: schudAnders(q.paren.map((_, i) => i)), paar: {}, vast: {}, sel: 0 };
    koppelTeken(q);
  }
  function koppelTeken(q) {
    const K = S.k, uit = S.klaar;
    const rechtsBij = {}; for (const li in K.paar) rechtsBij[K.paar[li]] = +li;
    $('#dLinks').innerHTML = q.paren.map((p, li) => {
      const g = K.paar[li] != null;
      return `<button type="button" class="d-kop-knop${K.sel === li && !uit ? ' gekozen' : ''}${g ? ' gekoppeld' : ''}${K.vast[li] ? ' vast' : ''}" data-l="${li}"${K.vast[li] || uit ? ' disabled' : ''}><i${g ? ` data-kleur="${li}"` : ' class="leeg"'}></i>${emo(p[0])}</button>`;
    }).join('');
    $('#dRechts').innerHTML = K.rechts.map(ri => {
      const li = rechtsBij[ri], vast = li != null && K.vast[li];
      return `<button type="button" class="d-kop-knop${li != null ? ' gekoppeld' : ''}${vast ? ' vast' : ''}" data-r="${ri}"${vast || uit ? ' disabled' : ''}><i${li != null ? ` data-kleur="${li}"` : ' class="leeg"'}></i>${emo(q.paren[ri][1])}</button>`;
    }).join('');
    $$('[data-kleur]', doos).forEach(i => i.style.background = KLEUREN[+i.dataset.kleur % KLEUREN.length]);
    $$('[data-l]', doos).forEach(b => b.onclick = () => { K.sel = +b.dataset.l; koppelTeken(q); });
    $$('[data-r]', doos).forEach(b => b.onclick = () => {
      const ri = +b.dataset.r;
      if (K.sel == null) { $('#dFb').innerHTML = '<p class="d-melding">Tik eerst links iets aan.</p>'; return; }
      for (const li in K.paar) if (K.paar[li] === ri && !K.vast[li]) delete K.paar[li];
      K.paar[K.sel] = ri;
      const vrij = q.paren.map((_, i) => i).find(i => K.paar[i] == null);
      K.sel = vrij == null ? null : vrij;
      $('#dFb').innerHTML = '';
      koppelTeken(q);
    });
  }

  // ---------- volgorde ----------
  function volgordeStart(q) {
    S.v = { pool: schudAnders(q.goed.map((_, i) => i)), rij: [], vast: 0 };
    volgordeTeken(q);
  }
  function volgordeTeken(q) {
    const V = S.v, uit = S.klaar;
    $('#dRij').innerHTML = q.goed.map((_, n) => {
      const i = V.rij[n];
      if (i == null) return `<li class="leeg"><span>${n + 1}</span></li>`;
      return `<li><span>${n + 1}</span><button type="button" class="d-blok${n < V.vast ? ' vast' : ''}" data-rij="${n}"${n < V.vast || uit ? ' disabled' : ''}>${esc(q.goed[i])}</button></li>`;
    }).join('');
    $('#dPool').innerHTML = V.pool.filter(i => !V.rij.includes(i)).map(i => `<button type="button" class="d-blok" data-pool="${i}"${uit ? ' disabled' : ''}>${esc(q.goed[i])}</button>`).join('');
    $$('[data-pool]', doos).forEach(b => b.onclick = () => { V.rij.push(+b.dataset.pool); $('#dFb').innerHTML = ''; volgordeTeken(q); });
    $$('[data-rij]', doos).forEach(b => b.onclick = () => { V.rij.splice(+b.dataset.rij, 1); volgordeTeken(q); });
  }

  // ---------- kaart ----------
  function el(tag, attrs, ouder) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (ouder) ouder.appendChild(e); return e; }
  const pad = rs => rs.map(r => { let d = 'M' + r[0] + ',' + r[1]; for (let i = 2; i < r.length; i += 2) d += 'L' + r[i] + ',' + r[i + 1]; return d + 'Z'; }).join('');
  function tekenKaart(q) {
    const K = DEMO_KAART, vak = $('#dKaart'), tik = q.vorm === 'kaart';
    const svg = el('svg', { viewBox: K.vb.join(' '), preserveAspectRatio: 'xMidYMid meet', class: tik ? 'tikbaar' : '' }, vak);
    el('rect', { x: K.vb[0], y: K.vb[1], width: K.vb[2], height: K.vb[3], class: 'k-zee', 'data-id': 'zee' }, svg);
    for (const b of K.basis) if (b.k !== 'water') el('path', b.k === 'buur' ? { d: b.d, class: 'k-buur', 'data-id': 'buur' } : { d: b.d, class: 'k-' + b.k }, svg);
    for (const [id, it] of Object.entries(K.items)) if (it.v === 'poly') el('path', { d: pad(it.g), class: 'it ' + (it.c === 'zee' ? 'zee' : 'prov') + (!tik && id === q.doel ? ' doelplek' : ''), 'data-id': id }, svg);
    for (const b of K.basis) if (b.k === 'water') el('path', { d: b.d, class: 'k-water' }, svg);
    if (q.steden) for (const [id, it] of Object.entries(K.items)) if (it.v === 'punt') {
      const doel = !tik && id === q.doel;
      const g = el('g', { class: 'stad' + (doel ? ' doelplek' : ''), 'data-id': id }, svg);
      el('circle', { cx: it.p[0], cy: it.p[1], r: 22, class: 'raak' }, g);
      el('circle', { cx: it.p[0], cy: it.p[1], r: doel ? 12 : 7, class: 'stip' }, g);
    }
    S.svg = svg;
    if (!tik) return;
    svg.addEventListener('click', e => {
      if (S.klaar) return;
      const t = e.target.closest('[data-id]'); if (!t) return;
      let id = t.dataset.id;
      if (id === 'buur') { $('#dTik').textContent = 'Dat is het buitenland. Tik op een plek in Nederland.'; return; }
      if (q.steden && !id.startsWith('plaats:')) { $('#dTik').textContent = 'Tik op een van de stippen: dat zijn de hoofdsteden van de provincies.'; return; }
      if (id === 'zee') id = 'nl:noordzee';
      S.kaartKeus = id;
      $$('.gekozen', svg).forEach(x => x.classList.remove('gekozen'));
      svg.querySelectorAll(`[data-id="${CSS.escape(t.dataset.id)}"]`).forEach(x => x.classList.add('gekozen'));
      controleer();
    });
  }
  function kaartMarkeer(id, cls) { if (!S.svg) return; S.svg.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach(x => x.classList.add(cls)); if (id === 'nl:noordzee') { const z = S.svg.querySelector('[data-id="zee"]'); if (z) z.classList.add(cls); } }

  // ---------- nakijken ----------
  const schoon = s => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').replace(/[.!]+$/, '').trim();
  function afstand(a, b) { // Damerau-Levenshtein: omgedraaide letters tellen als één fout
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function getal(s) { s = String(s).trim().replace(/\s/g, '').replace(/(km|m|cm|€|euro)$/i, '').replace(/^€/, ''); if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); s = s.replace(',', '.'); return s === '' || isNaN(+s) ? null : +s; }
  // het goede woord, met de letters die anders zijn gemarkeerd
  function spellingVerschil(fout, goed) {
    const a = fout.trim().toLowerCase(), b = goed, bl = goed.toLowerCase();
    let i = 0; while (i < a.length && i < b.length && a[i] === bl[i]) i++;
    let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === bl[b.length - 1 - j]) j++;
    const mid = b.slice(i, b.length - j);
    return mid ? `${esc(b.slice(0, i))}<mark>${esc(mid)}</mark>${esc(b.slice(b.length - j))}` : esc(b);
  }

  function oordeel(q) {
    if (q.vorm === 'mc') { const b = $('.on-optie[aria-pressed="true"]'); if (!b) return { leeg: true }; return { goed: +b.dataset.i === q.goed, knop: b }; }
    if (q.vorm === 'getal') { const v = $('#dInvoer').value; if (!v.trim()) return { leeg: true }; const n = getal(v); if (n == null) return { onleesbaar: true }; return { goed: Math.abs(n - q.goed) < 1e-9 }; }
    if (q.vorm === 'tekst' || q.vorm === 'kaartnaam') {
      const ruw = $('#dInvoer').value, v = schoon(ruw); if (!v) return { leeg: true };
      const lijst = q.goed.map(schoon);
      if (lijst.includes(v)) return { goed: true };
      if (q.topo && lijst.some(g => g.length > 4 && afstand(v, g) <= (g.length > 8 ? 2 : 1))) return { goed: true, spel: q.goed[0], ruw };
      return { goed: false };
    }
    if (q.vorm === 'koppel') {
      if (Object.keys(S.k.paar).length < q.paren.length) return { leeg: true };
      const fout = q.paren.map((_, li) => li).filter(li => S.k.paar[li] !== li);
      return { goed: !fout.length, fout };
    }
    if (q.vorm === 'volgorde') {
      if (S.v.rij.length < q.goed.length) return { leeg: true };
      let vast = 0; while (vast < q.goed.length && S.v.rij[vast] === vast) vast++;
      return { goed: vast === q.goed.length, vast };
    }
    if (q.vorm === 'kaart') { if (!S.kaartKeus) return { leeg: true }; return { goed: S.kaartKeus === q.doel, id: S.kaartKeus }; }
  }

  const LEEG = { mc: 'Kies eerst een antwoord.', kaart: 'Tik eerst op de kaart.', koppel: 'Maak eerst alle paren.', volgorde: 'Zet eerst alle blokjes op een plek.' };
  // teken koppelen of volgorde als 'alles vast' (na goed of na de uitleg)
  function allesVast(q) {
    if (q.vorm === 'koppel') { S.k.paar = {}; q.paren.forEach((_, li) => { S.k.paar[li] = li; S.k.vast[li] = true }); S.k.sel = null; koppelTeken(q); }
    if (q.vorm === 'volgorde') { S.v.rij = q.goed.map((_, i) => i); S.v.vast = q.goed.length; volgordeTeken(q); }
  }

  function controleer() {
    if (S.klaar) return verder();
    if (S.fase === 'overtypen') return overtypenCheck();
    const { vak, q } = S.lijst[S.i], fb = $('#dFb');
    const r = oordeel(q);
    if (r.leeg) { fb.innerHTML = `<p class="d-melding">${LEEG[q.vorm] || 'Typ eerst je antwoord.'}</p>`; return; }
    if (r.onleesbaar) { fb.innerHTML = `<p class="d-melding">Typ alleen een getal, bijvoorbeeld 12 of 0,5.</p>`; return; }
    S.poging++;
    if (r.goed) {
      S.goed++; S.perVak[vak] = (S.perVak[vak] || 0) + 1;
      S.uit[S.i] = S.poging === 1 ? 'goed' : 'hint';
      if (r.knop) r.knop.classList.add('goed');
      if (q.vorm === 'kaart') kaartMarkeer(q.doel, 'goedplek');
      allesVast(q);
      if (r.spel) {
        // plek herkend, spelling nog niet: uitleg en één keer goed overtypen
        return overtypen(r.spel, `<div class="d-fb hint"><b>Goed, je weet de plek!</b> Let wel op de spelling. Je schreef <s>${esc(r.ruw.trim())}</s>. Het is <b class="d-woord">${spellingVerschil(r.ruw, r.spel)}</b>.</div><p class="d-melding">Typ de naam nog één keer goed. Zo onthoud je hoe je hem schrijft.</p>`);
      }
      klaar(`<div class="d-fb goed"><b>Goed zo!</b>${S.poging > 1 ? ' Na de hint lukte het.' : ''}</div>`);
      return;
    }
    if (S.poging === 1) {
      let wat = '';
      if (r.knop) { r.knop.classList.add('fout'); r.knop.disabled = true; r.knop.setAttribute('aria-pressed', 'false'); }
      if (q.vorm === 'kaart') { const it = DEMO_KAART.items[r.id]; wat = it ? `Dat is ${esc(it.n)}. ` : ''; kaartMarkeer(r.id, 'foutplek'); S.kaartKeus = null; }
      if (q.vorm === 'koppel') {
        const n = r.fout.length; wat = `${n === q.paren.length ? 'Geen enkel paar klopt' : n === 1 ? 'Eén paar klopt' : n + ' paren kloppen'}${n === q.paren.length ? '' : ' nog niet'}. ${n < q.paren.length ? 'De goede paren blijven staan. ' : ''}`;
        q.paren.forEach((_, li) => { if (!r.fout.includes(li)) S.k.vast[li] = true; else delete S.k.paar[li]; });
        S.k.sel = r.fout[0]; koppelTeken(q);
      }
      if (q.vorm === 'volgorde') {
        wat = r.vast === 0 ? 'De eerste staat nog niet goed. ' : r.vast === 1 ? 'De eerste staat goed, daarna gaat het mis. ' : `De eerste ${r.vast} staan goed, daarna gaat het mis. `;
        S.v.rij = S.v.rij.slice(0, r.vast); S.v.vast = r.vast; volgordeTeken(q);
      }
      fb.innerHTML = `<div class="d-fb hint"><b>Nog niet goed.</b> ${wat}<span class="d-hintlabel">Hint:</span> ${esc(q.hint)}</div>`;
      const inp = $('#dInvoer'); if (inp) { inp.select(); inp.focus({ preventScroll: true }); }
      return;
    }
    // tweede fout: goede antwoord + uitleg
    S.uit[S.i] = 'fout';
    let goedTekst = '';
    if (q.vorm === 'mc') { if (r.knop) r.knop.classList.add('fout'); const g = $(`.on-optie[data-i="${q.goed}"]`); if (g) g.classList.add('goed'); goedTekst = q.opties[q.goed]; }
    else if (q.vorm === 'getal') goedTekst = String(q.goed).replace('.', ',') + (q.eenheid ? ' ' + q.eenheid : '');
    else if (q.vorm === 'tekst' || q.vorm === 'kaartnaam') goedTekst = q.goed[0];
    else if (q.vorm === 'kaart') { kaartMarkeer(r.id, 'foutplek'); kaartMarkeer(q.doel, 'goedplek'); goedTekst = DEMO_KAART.items[q.doel].n + ' (groen op de kaart)'; }
    else if (q.vorm === 'koppel' || q.vorm === 'volgorde') allesVast(q);
    const kop = goedTekst ? `Het goede antwoord is: ${esc(goedTekst)}` : (q.vorm === 'koppel' ? 'Zo horen de paren bij elkaar.' : 'Zo is de goede volgorde.');
    const html = `<div class="d-fb uitleg"><b>${kop}</b><p>${esc(q.uitleg)}</p></div>`;
    if (q.vorm === 'tekst' || q.vorm === 'kaartnaam') return overtypen(q.goed[0], html + `<p class="d-melding">Typ het goede antwoord nu zelf over. Zo onthoud je het beter.</p>`);
    klaar(html);
  }

  // ---------- overtypen ----------
  function overtypen(doel, html) {
    S.fase = 'overtypen'; S.overDoel = doel; S.overHtml = html.replace(/<p class="d-melding">[\s\S]*$/, '');
    $('#dFb').innerHTML = html;
    const inp = $('#dInvoer'); inp.value = ''; inp.placeholder = 'Typ het hier over'; inp.focus({ preventScroll: true });
  }
  function overtypenCheck() {
    const inp = $('#dInvoer'), v = schoon(inp.value);
    if (!v) { inp.focus(); return; }
    if (v === schoon(S.overDoel)) { klaar(S.overHtml + `<div class="d-fb goed"><b>Goed overgetypt!</b></div>`); return; }
    let m = $('#dFb .d-melding'); if (!m) { m = document.createElement('p'); m.className = 'd-melding'; $('#dFb').appendChild(m); }
    m.innerHTML = `Kijk nog eens goed: <b class="d-woord">${spellingVerschil(inp.value, S.overDoel)}</b>. Typ het precies zo.`;
    inp.select();
  }

  function klaar(html) {
    S.klaar = true; S.fase = null;
    const f = S.lijst[S.i].film;
    $('#dFb').innerHTML = html + (f ? filmBlok(f) : '');
    const kaart = $('.d-vraag'); if (kaart) kaart.classList.add('klaar');
    $$('.on-optie, .d-kop-knop, .d-blok', doos).forEach(b => b.disabled = true);
    const inp = $('#dInvoer'); if (inp) inp.readOnly = true;
    const k = $('#dCheck'); k.textContent = S.i + 1 < S.lijst.length ? 'Volgende vraag' : 'Bekijk de uitslag'; k.focus({ preventScroll: true });
  }

  function verder() { S.i++; if (S.i < S.lijst.length) toon(); else uitslag(); }

  // ---------- uitslag ----------
  // Zo gaat de app verder. Volgt de echte motor (RekenenopNiveau src/adaptief.js en herhalen.js):
  // fout of met hint -> foutenbank: nog in dezelfde oefenronde, dan na 1 en 3 dagen; opgelost na 2 keer achter elkaar goed.
  // beheerst -> slim herhalen na 2 dagen, 1 week, 2 weken, 1 maand en 2 maanden.
  const START_NIV = { 1: 2, 2: 4, 3: 6, 4: 8 };
  const HERHAAL = ['2 dagen', '1 week', '2 weken', '1 maand', '2 maanden'];
  const kort = t => { t = String(t).replace(/^Lees: /, ''); return t.length > 60 ? t.slice(0, 57).replace(/\s+\S*$/, '') + '…' : t; };
  function niveauBlok(vak) {
    const idx = S.lijst.map((x, i) => i).filter(i => S.lijst[i].vak === vak);
    const alles = idx.every(i => S.uit[i] === 'goed');
    const naam = esc(vakInfo(vak).naam);
    if (vak === 'topo') {
      // Topo werkt met kaarten van grof naar fijn, niet met 12 niveaus
      const tekst = alles
        ? 'Alles in één keer goed. Uw kind gaat door naar fijnere topografie: meer en kleinere plekken op de kaart.'
        : 'Nog niet alles in één keer goed. Uw kind oefent deze plekken eerst verder, met de lastige vaker.';
      return `<div class="d-niv" data-vak="${vak}"><div class="d-niv-kop"><b>${naam}</b><span>${alles ? 'verder <span class="d-pijl">→</span> fijner' : 'eerst oefenen'}</span></div><p>${tekst}</p></div>`;
    }
    const n = START_NIV[S.groep];
    const blokjes = Array.from({ length: 12 }, (_, k) => `<i class="${k < n ? 'vol' : ''}${alles && k === n ? ' erbij' : ''}"></i>`).join('');
    const tekst = alles
      ? `Alles in één keer goed. De vragen worden moeilijker. Beheerst uw kind dit niveau, dan volgt de niveautoets. Gehaald? Dan gaat het naar niveau ${n + 1}.`
      : `Nog niet alles in één keer goed. Uw kind oefent eerst verder op niveau ${n}, met de lastige vragen vaker.`;
    return `<div class="d-niv" data-vak="${vak}"><div class="d-niv-kop"><b>${naam}</b><span>${alles ? `niveau ${n} <span class="d-pijl">→</span> ${n + 1}` : `niveau ${n} van 12`}</span></div>
      <div class="d-niv-balk" aria-hidden="true">${blokjes}</div><p>${tekst}</p></div>`;
  }
  function herhaalBlok() {
    const fout = S.lijst.map((x, i) => i).filter(i => S.uit[i] !== 'goed');
    const goed = S.lijst.map((x, i) => i).filter(i => S.uit[i] === 'goed');
    const tijdlijn = `<ol class="d-tijdlijn">${HERHAAL.map(h => `<li><i></i><span>${h}</span></li>`).join('')}</ol>`;
    const foutDeel = fout.length ? `<div class="d-herhaal fout"><h4>Naar de foutenbank (${fout.length})</h4>
        <ul>${fout.slice(0, 4).map(i => `<li>${esc(kort(S.lijst[i].q.vraag))}</li>`).join('')}${fout.length > 4 ? `<li class="zacht">en nog ${fout.length - 4}</li>` : ''}</ul>
        <p>Komt nog in dezelfde oefenronde terug, daarna na 1 dag en na 3 dagen. Twee keer achter elkaar goed? Dan is de fout opgelost.</p></div>` : '';
    const goedDeel = goed.length ? `<div class="d-herhaal goed"><h4>Slim herhalen (${goed.length} in één keer goed)</h4>
        <p>Wat uw kind beheerst, komt op deze momenten nog eens terug. Gaat het weer goed, dan schuift de volgende herhaling op. Zo onthoudt uw kind het blijvend.</p>${tijdlijn}</div>`
      : `<div class="d-herhaal goed"><h4>Slim herhalen</h4><p>Zodra uw kind iets beheerst, komt het terug na:</p>${tijdlijn}</div>`;
    return foutDeel + goedDeel;
  }
  // de gratis app in de App Store en Google Play (alleen als js/sociaal.js er adressen voor heeft, en niet in de app zelf)
  function winkelRij() {
    const w = !WINKEL && typeof winkelKnoppen === 'function' ? winkelKnoppen() : '';
    return w ? `<div class="winkelrij"><span>Of download de gratis app:</span>${w}</div>` : '';
  }
  function uitslag() {
    zetVak(EEN);
    const n = S.lijst.length;
    const anderen = `<p class="d-ook">Probeer ook: ${Object.keys(DEMO_VAKKEN).filter(v => v !== EEN).concat(['lezen']).map(v => `<a class="d-ook-vak" href="?vak=${v}"><img src="../huisstijl/logo/vak/${v}.svg" alt="" width="24" height="24">${esc(v === 'lezen' ? 'Begrijpend Lezen' : DEMO_VAKKEN[v].naam)}</a>`).join(' ')}${EEN ? ' · <a href="./">de rondleiding langs alle vakken</a>' : ''}</p>`;
    const knop = WINKEL ? '' : `<a class="on-knop on-knop-actie" href="../account.html?aanmelden=1">Start gratis</a>`;
    doos.innerHTML = `<div class="d-kaart d-uitslag">
      <div class="d-teller"><span class="d-demo">Demo</span><span class="on-label">Klaar!</span></div>
      <h2>Je had ${S.goed} van de ${n} vragen goed</h2>
      <p class="zacht">Dit was een demo. Zo zou de app nu verdergaan met deze antwoorden:</p>
      <h3>Het niveau, als voorbeeld</h3>
      <p class="zacht">Na een paar vragen zegt dit nog niets over het echte niveau. Dat bepaalt de instaptoets in de app.</p>
      ${VAKKEN.map(niveauBlok).join('')}
      <h3>Herhalen</h3>
      ${herhaalBlok()}
      <p class="d-slot">In de echte app begint uw kind met een korte instaptoets en oefent het daarna altijd op het eigen niveau. U ziet in uw account wat goed gaat en wat nog lastig is.</p>
      <div class="d-knoppen">${knop}<button type="button" class="on-knop on-knop-rand" id="dOpnieuw">Nog een keer, andere groep</button></div>
      ${winkelRij()}
      ${anderen}
    </div>`;
    $('#dOpnieuw').onclick = start;
    $('.d-uitslag h2').setAttribute('tabindex', '-1'); $('.d-uitslag h2').focus({ preventScroll: true });
    doos.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $$('.d-niv-balk .erbij', doos).forEach(x => x.classList.add('aan')), 600);
  }

  // kop van de pagina per vak
  if (EEN) {
    const naam = DEMO_VAKKEN[EEN].naam;
    $('#dTitel').textContent = `Probeer ${naam} op Niveau`;
    $('#dLead').textContent = `Een paar vragen over ${EEN === 'engels' ? naam : naam.toLowerCase()} op het niveau van uw kind. Zonder account, gratis en er wordt niets bewaard. Fout? Dan helpt een hint, daarna volgt uitleg.`;
    document.title = `Probeer ${naam} op Niveau gratis · Op Niveau`;
  }
  start();
})();
