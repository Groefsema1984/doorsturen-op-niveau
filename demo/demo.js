/* ===== Demo Op Niveau: een paar vragen zonder account =====
   Niets wordt bewaard en niets gaat naar een server.
   ?vak=rekenen|taal|topo  → alleen dat vak (4 vragen), zonder vak → Rekenen, Taal en Topo (3 per vak). */
(function () {
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b };
  const SVGNS = 'http://www.w3.org/2000/svg';

  const par = new URLSearchParams(location.search);
  const EEN = DEMO_VAKKEN[par.get('vak')] ? par.get('vak') : null;
  const WINKEL = /OpNiveauApp/.test(navigator.userAgent) || par.get('winkel') === '1';
  const VAKKEN = EEN ? [EEN] : ['rekenen', 'taal', 'topo'];
  const PER_VAK = EEN ? 4 : 3;
  const doos = $('#demo');
  let S = null;

  function zetVak(vak) { document.body.dataset.vak = vak || 'algemeen'; }

  // ---------- start ----------
  function start() {
    zetVak(EEN);
    const wat = EEN ? `${PER_VAK} vragen ${DEMO_VAKKEN[EEN].naam}` : `${PER_VAK * VAKKEN.length} vragen: Rekenen, Taal en Topo`;
    doos.innerHTML = `<div class="d-kaart d-start">
      <h2>In welke groep zit uw kind?</h2>
      <p class="zacht">Dan krijgt uw kind ${esc(wat)} die passen bij de groep. Het duurt een paar minuten.</p>
      <div class="d-groepen">${DEMO_GROEPEN.map(g => `<button type="button" class="on-knop on-knop-rand d-groep" data-g="${g.id}">${esc(g.naam)}</button>`).join('')}</div>
    </div>`;
    $$('.d-groep').forEach(b => b.onclick = () => begin(+b.dataset.g));
  }

  function begin(groep) {
    const lijst = [];
    for (const vak of VAKKEN) DEMO_VRAGEN[vak][groep].slice(0, PER_VAK).forEach(q => lijst.push({ vak, q }));
    S = { groep, lijst, i: 0, goed: 0, perVak: {} };
    toon();
    doos.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- vraag ----------
  function toon() {
    const { vak, q } = S.lijst[S.i];
    S.poging = 0; S.klaar = false;
    zetVak(vak);
    doos.innerHTML = `<div class="d-kaart d-vraag${q.vorm === 'kaart' ? ' d-kaartvraag' : ''}">
      <div class="d-kop"><img class="d-wm" src="../huisstijl/logo/${DEMO_VAKKEN[vak].wm}" alt="${esc(DEMO_VAKKEN[vak].naam)} op Niveau" width="150" height="36"><span class="zacht">Vraag ${S.i + 1} van ${S.lijst.length}</span></div>
      <div class="on-voortgang" aria-hidden="true"><i></i></div>
      <h2 id="dVraag" tabindex="-1">${esc(q.vraag)}</h2>
      <div id="dAntw">${antwoordVak(q)}</div>
      <div id="dFb" aria-live="polite"></div>
      <div class="d-knoppen"><button type="button" class="on-knop on-knop-vak" id="dCheck">Controleer</button></div>
    </div>`;
    $('.on-voortgang>i').style.setProperty('--p', (100 * S.i / S.lijst.length) + '%');
    $('#dCheck').onclick = controleer;
    if (q.vorm === 'mc') $$('.on-optie').forEach(b => b.onclick = () => { if (S.klaar || b.disabled) return; $$('.on-optie').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); });
    const inp = $('#dInvoer');
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); S.klaar ? verder() : controleer(); } });
    if (q.vorm === 'kaart') tekenKaart(q);
    if (S.i > 0) (inp || $('#dVraag')).focus({ preventScroll: true });
  }

  function antwoordVak(q) {
    if (q.vorm === 'mc') {
      S.volg = schud(q.opties.map((_, i) => i));
      return `<div class="d-opties">${S.volg.map((i, n) => `<button type="button" class="on-optie" aria-pressed="false" data-i="${i}"><b>${'ABC'[n]}</b>${esc(q.opties[i])}</button>`).join('')}</div>`;
    }
    if (q.vorm === 'getal') return `<label class="d-invul"><span class="vh">Jouw antwoord</span><input id="dInvoer" inputmode="decimal" autocomplete="off" spellcheck="false">${q.eenheid ? `<span class="d-eenheid">${esc(q.eenheid)}</span>` : ''}</label>`;
    if (q.vorm === 'tekst') return `<label class="d-invul breed"><span class="vh">Jouw antwoord</span><input id="dInvoer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.plek || 'Typ hier je antwoord')}"></label>`;
    if (q.vorm === 'kaart') return `<div class="d-kaartvak" id="dKaart" role="group" aria-label="Kaart van Nederland. Tik op de goede plek."></div><p class="zacht d-tik" id="dTik">Tik op de kaart.</p>`;
    return '';
  }

  // ---------- kaart ----------
  function el(tag, attrs, ouder) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (ouder) ouder.appendChild(e); return e; }
  const pad = rs => rs.map(r => { let d = 'M' + r[0] + ',' + r[1]; for (let i = 2; i < r.length; i += 2) d += 'L' + r[i] + ',' + r[i + 1]; return d + 'Z'; }).join('');
  function tekenKaart(q) {
    const K = DEMO_KAART, vak = $('#dKaart');
    const svg = el('svg', { viewBox: K.vb.join(' '), preserveAspectRatio: 'xMidYMid meet' }, vak);
    el('rect', { x: K.vb[0], y: K.vb[1], width: K.vb[2], height: K.vb[3], class: 'k-zee', 'data-id': 'zee' }, svg);
    for (const b of K.basis) if (b.k !== 'water') el('path', b.k === 'buur' ? { d: b.d, class: 'k-buur', 'data-id': 'buur' } : { d: b.d, class: 'k-' + b.k }, svg);
    for (const [id, it] of Object.entries(K.items)) if (it.v === 'poly') el('path', { d: pad(it.g), class: 'it ' + (it.c === 'zee' ? 'zee' : 'prov'), 'data-id': id }, svg);
    for (const b of K.basis) if (b.k === 'water') el('path', { d: b.d, class: 'k-water' }, svg);
    if (q.steden) for (const [id, it] of Object.entries(K.items)) if (it.v === 'punt') {
      const g = el('g', { class: 'stad', 'data-id': id }, svg);
      el('circle', { cx: it.p[0], cy: it.p[1], r: 22, class: 'raak' }, g);
      el('circle', { cx: it.p[0], cy: it.p[1], r: 7, class: 'stip' }, g);
    }
    S.svg = svg;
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
  function getal(s) { s = String(s).trim().replace(/\s/g, '').replace(/(km|m|cm|€)$/i, ''); if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); s = s.replace(',', '.'); return s === '' || isNaN(+s) ? null : +s; }

  function oordeel(q) {
    if (q.vorm === 'mc') { const b = $('.on-optie[aria-pressed="true"]'); if (!b) return { leeg: true }; return { goed: +b.dataset.i === q.goed, knop: b }; }
    if (q.vorm === 'getal') { const v = $('#dInvoer').value; if (!v.trim()) return { leeg: true }; const n = getal(v); if (n == null) return { onleesbaar: true }; return { goed: Math.abs(n - q.goed) < 1e-9 }; }
    if (q.vorm === 'tekst') {
      const v = schoon($('#dInvoer').value); if (!v) return { leeg: true };
      const lijst = q.goed.map(schoon);
      if (lijst.includes(v)) return { goed: true };
      if (q.topo && lijst.some(g => g.length > 5 && afstand(v, g) <= 1)) return { goed: true, spel: q.goed[0] };
      return { goed: false };
    }
    if (q.vorm === 'kaart') { if (!S.kaartKeus) return { leeg: true }; return { goed: S.kaartKeus === q.doel, id: S.kaartKeus }; }
  }

  function controleer() {
    if (S.klaar) return verder();
    const { vak, q } = S.lijst[S.i];
    const r = oordeel(q), fb = $('#dFb');
    if (r.leeg) { fb.innerHTML = `<p class="d-melding">${q.vorm === 'mc' ? 'Kies eerst een antwoord.' : q.vorm === 'kaart' ? 'Tik eerst op de kaart.' : 'Typ eerst je antwoord.'}</p>`; return; }
    if (r.onleesbaar) { fb.innerHTML = `<p class="d-melding">Typ alleen een getal, bijvoorbeeld 12 of 0,5.</p>`; return; }
    S.poging++;
    if (r.goed) {
      S.goed++; S.perVak[vak] = (S.perVak[vak] || 0) + 1;
      if (r.knop) r.knop.classList.add('goed');
      if (q.vorm === 'kaart') kaartMarkeer(q.doel, 'goedplek');
      klaar(`<div class="d-fb goed"><b>Goed zo!</b>${r.spel ? ` Let op de spelling: ${esc(r.spel)}.` : ''}${S.poging > 1 ? ' Na de hint lukte het.' : ''}</div>`);
      return;
    }
    if (S.poging === 1) {
      let wat = '';
      if (r.knop) { r.knop.classList.add('fout'); r.knop.disabled = true; r.knop.setAttribute('aria-pressed', 'false'); }
      if (q.vorm === 'kaart') { const it = DEMO_KAART.items[r.id]; wat = it ? `Dat is ${esc(it.n)}. ` : ''; kaartMarkeer(r.id, 'foutplek'); S.kaartKeus = null; }
      fb.innerHTML = `<div class="d-fb hint"><b>Nog niet goed.</b> ${wat}<span class="d-hintlabel">Hint:</span> ${esc(q.hint)}</div>`;
      const inp = $('#dInvoer'); if (inp) { inp.select(); inp.focus({ preventScroll: true }); }
      return;
    }
    // tweede fout: goede antwoord + uitleg
    let goedTekst = '';
    if (q.vorm === 'mc') { if (r.knop) r.knop.classList.add('fout'); const g = $(`.on-optie[data-i="${q.goed}"]`); if (g) g.classList.add('goed'); goedTekst = q.opties[q.goed]; }
    else if (q.vorm === 'getal') goedTekst = String(q.goed).replace('.', ',') + (q.eenheid ? ' ' + q.eenheid : '');
    else if (q.vorm === 'tekst') goedTekst = q.goed[0];
    else if (q.vorm === 'kaart') { kaartMarkeer(r.id, 'foutplek'); kaartMarkeer(q.doel, 'goedplek'); goedTekst = DEMO_KAART.items[q.doel].n + ' (groen op de kaart)'; }
    klaar(`<div class="d-fb uitleg"><b>Het goede antwoord is: ${esc(goedTekst)}</b><p>${esc(q.uitleg)}</p></div>`);
  }

  function klaar(html) {
    S.klaar = true;
    const kaart = $('.d-vraag'); if (kaart) kaart.classList.add('klaar');
    $('#dFb').innerHTML = html;
    $$('.on-optie').forEach(b => b.disabled = true);
    const inp = $('#dInvoer'); if (inp) inp.readOnly = true;
    const k = $('#dCheck'); k.textContent = S.i + 1 < S.lijst.length ? 'Volgende vraag' : 'Bekijk de uitslag'; k.focus({ preventScroll: true });
  }

  function verder() { S.i++; S.kaartKeus = null; S.svg = null; if (S.i < S.lijst.length) toon(); else uitslag(); }

  // ---------- uitslag ----------
  function uitslag() {
    zetVak(EEN);
    const n = S.lijst.length;
    const perVak = EEN ? '' : `<ul class="d-pervak">${VAKKEN.map(v => `<li data-vak="${v}"><b>${esc(DEMO_VAKKEN[v].naam)}</b> ${S.perVak[v] || 0} van ${PER_VAK} goed</li>`).join('')}</ul>`;
    const anderen = EEN ? `<p class="d-ook">Probeer ook: ${Object.keys(DEMO_VAKKEN).filter(v => v !== EEN).map(v => `<a href="?vak=${v}">${esc(DEMO_VAKKEN[v].naam)}</a>`).join(' · ')} · <a href="./">alle drie</a></p>` : '';
    const knop = WINKEL ? '' : `<a class="on-knop on-knop-actie" href="../account.html?aanmelden=1">Start 7 dagen gratis</a>`;
    doos.innerHTML = `<div class="d-kaart d-uitslag">
      <div class="on-label">Klaar!</div>
      <h2>Je had ${S.goed} van de ${n} vragen goed</h2>
      ${perVak}
      <p>Dit was een proefje. In de echte app begint uw kind met een korte instaptoets. Daarna oefent het altijd op het eigen niveau: gaat het goed, dan worden de vragen moeilijker. Bij een fout komt er eerst een hint en dan uitleg, net als hier. En door slim herhalen onthoudt uw kind blijvend wat het leert.</p>
      <div class="d-knoppen">${knop}<button type="button" class="on-knop on-knop-rand" id="dOpnieuw">Nog een keer, andere groep</button></div>
      ${anderen}
    </div>`;
    $('#dOpnieuw').onclick = start;
    $('.d-uitslag h2').setAttribute('tabindex', '-1'); $('.d-uitslag h2').focus({ preventScroll: true });
    doos.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // kop van de pagina per vak
  if (EEN) {
    const naam = DEMO_VAKKEN[EEN].naam;
    $('#dTitel').textContent = `Probeer ${naam} op Niveau`;
    $('#dLead').textContent = `Een paar vragen over ${naam.toLowerCase()} op het niveau van uw kind. Zonder account, gratis en er wordt niets bewaard. Fout? Dan helpt een hint, daarna volgt uitleg.`;
    document.title = `Probeer ${naam} op Niveau gratis · Op Niveau`;
  }
  start();
})();
