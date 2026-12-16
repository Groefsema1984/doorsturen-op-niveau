/* ===== Pabo op Niveau: oefenen voor de reken- en wiskundetoets (RWT) =====
   Schermen (via #): #instap (gratis instaptoets, 20 opgaven), #oefenen (per eindterm), #tempo (hoofdrekenen op tijd),
   #proef (proeftoets: deel 1 hoofdrekenen 17 opgaven in 17 minuten, deel 2 38 opgaven in 103 minuten).
   Er gaat niets naar een server. Alleen de voortgang per eindterm blijft op dit apparaat (localStorage), zonder naam. */
(function () {
  'use strict';
  const R = window.RWT;
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const doos = $('#app');
  const SLEUTEL = 'pabo-rwt-v1';
  let S = null, klokId = null;

  // ---------- voortgang op dit apparaat ----------
  function lees() { try { return JSON.parse(localStorage.getItem(SLEUTEL)) || { et: {} }; } catch (e) { return { et: {} }; } }
  function bewaar(d) { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch (e) { /* privémodus: dan zonder bewaren */ } }
  function noteer(id, goed, oefenen) {
    const d = lees(), e = d.et[id] || { g: 0, f: 0, reeks: 0, laatste: [] };
    goed ? e.g++ : e.f++; e.reeks = goed ? e.reeks + 1 : 0; e.laatste = (e.laatste || []).concat(goed ? 1 : 0).slice(-6);
    if (window.PH) PH.plan(e, goed, 4);
    const r = oefenen && window.PH ? PH.niveauStap(e, goed) : 0;
    d.et[id] = e; bewaar(d); return r;
  }
  const niv = id => ((lees().et[id] || {}).niv) || 1;
  function status(id) {
    const e = lees().et[id]; if (!e || !e.laatste || !e.laatste.length) return '';
    const p = e.laatste.reduce((s, x) => s + x, 0) / e.laatste.length;
    if (e.laatste.length >= 4 && p >= .8) return 'groen';
    return p >= .5 ? 'oranje' : 'rood';
  }
  const kleur = p => p >= .8 ? 'groen' : p >= .6 ? 'oranje' : 'rood';
  const oordeel = p => p >= .8 ? 'Op niveau' : p >= .6 ? 'Bijna op niveau' : 'Hier valt winst te halen';

  // ---------- rekenmachine (alleen bij opgaven waar die in de echte toets ook is) ----------
  function berekenen(t) {
    const s = t.replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/,/g, '.');
    let i = 0;
    const kijk = () => s[i], neem = () => s[i++];
    function getal() { let b = i; while (/[0-9.]/.test(s[i] || '')) i++; if (b === i) throw 0; return parseFloat(s.slice(b, i)); }
    function factor() { if (kijk() === '-') { neem(); return -factor(); } if (kijk() === '(') { neem(); const v = som(); if (neem() !== ')') throw 0; return v; } return getal(); }
    function term() { let v = factor(); while (kijk() === '*' || kijk() === '/') { const o = neem(), w = factor(); v = o === '*' ? v * w : v / w; } return v; }
    function som() { let v = term(); while (kijk() === '+' || kijk() === '-') { const o = neem(), w = term(); v = o === '+' ? v + w : v - w; } return v; }
    const v = som(); if (i !== s.length || !isFinite(v)) throw 0; return v;
  }
  function rekenmachine() {
    const kn = ['7', '8', '9', ':', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '(', '+', ')', 'π', 'C', '='];
    return `<div class="p-rm" role="group" aria-label="Rekenmachine"><output id="rmUit" aria-live="polite"></output><div>${kn.map(k => `<button type="button" data-k="${k}" class="${/[0-9,]/.test(k) ? '' : 'op'}">${k}</button>`).join('')}</div></div>`;
  }
  function koppelRekenmachine() {
    const uit = $('#rmUit'); if (!uit) return; let t = '';
    $$('.p-rm button').forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (k === 'C') t = ''; else if (k === '=') { try { t = R.nl(Math.round(berekenen(t) * 1e8) / 1e8); } catch (e) { t = 'Fout'; } }
      else { if (t === 'Fout') t = ''; t += k === 'π' ? '3,14159265' : k; }
      uit.textContent = t;
    });
  }

  // ---------- een opgave tonen ----------
  const SOORT_TIP = { tijd: 'Schrijf de tijd met een dubbele punt, bijvoorbeeld 14:05.', punt: 'Schrijf als (x, y), bijvoorbeeld (3, −2).', breuk: 'Schrijf als breuk, bijvoorbeeld 3/8.' };
  function antwoordVak(q) {
    if (q.soort === 'mc') return `<div class="p-opties">${q.opties.map((o, i) => `<button type="button" class="p-optie" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    if (q.soort === 'volgorde') return `<ol class="p-rij" id="pRij">${q.a.map((_, i) => `<li class="leeg"><span>${i + 1}</span></li>`).join('')}</ol><div class="p-pool" id="pPool">${q.items.map((o, i) => `<button type="button" class="p-blok" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    const breed = q.soort !== 'getal' || q.a < 0;
    return `<div class="p-invul"><input id="pIn" type="text" autocomplete="off" spellcheck="false" ${breed ? '' : 'inputmode="decimal"'} aria-label="Je antwoord">${q.eenheid ? `<span class="p-eenheid">${esc(q.eenheid)}</span>` : ''}</div>${SOORT_TIP[q.soort] ? `<p class="zacht p-tip">${SOORT_TIP[q.soort]}</p>` : ''}`;
  }
  function koppelAntwoord(q) {
    S.keus = null; S.volg = [];
    if (q.soort === 'mc') $$('.p-optie').forEach(b => b.onclick = () => { if (S.dicht) return; $$('.p-optie').forEach(x => x.classList.remove('gekozen')); b.classList.add('gekozen'); S.keus = q.opties[+b.dataset.i]; if (!S.toets) controleer(); });
    if (q.soort === 'volgorde') {
      const teken = () => {
        $('#pRij').innerHTML = q.a.map((_, i) => S.volg[i] != null ? `<li><span>${i + 1}</span><button type="button" class="p-blok" data-terug="${i}">${esc(q.items[S.volg[i]])}</button></li>` : `<li class="leeg"><span>${i + 1}</span></li>`).join('');
        $('#pPool').innerHTML = q.items.map((o, i) => S.volg.includes(i) ? '' : `<button type="button" class="p-blok" data-i="${i}">${esc(o)}</button>`).join('');
        $$('#pPool .p-blok').forEach(b => b.onclick = () => { if (S.dicht) return; S.volg.push(+b.dataset.i); teken(); });
        $$('#pRij .p-blok').forEach(b => b.onclick = () => { if (S.dicht) return; S.volg.splice(+b.dataset.terug, 1); teken(); });
      };
      teken();
    }
    const inp = $('#pIn'); if (inp) { inp.focus({ preventScroll: true }); inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); S.toets ? volgende() : controleer(); } }; }
  }
  function invoer(q) {
    if (q.soort === 'mc') return S.keus;
    if (q.soort === 'volgorde') return S.volg.length === q.a.length ? S.volg.map(i => q.items[i]) : null;
    return ($('#pIn') || {}).value || '';
  }
  function vraagHtml(q, kop, knoppen) {
    return `<div class="p-kaart">
      <div class="p-kop">${kop}</div>
      <h2 id="pVraag" tabindex="-1" class="p-vraag">${q.v}</h2>
      <div id="pAntw">${antwoordVak(q)}</div>
      <p class="p-melding" id="pMeld" role="alert"></p>
      <div id="pFb"></div>
      <div class="p-knoppen" id="pKnop">${knoppen}</div>
      ${q.rm ? `<button type="button" class="on-knop on-knop-rand p-rmknop" id="pRmKnop">Rekenmachine</button><div id="pRm" hidden>${rekenmachine()}</div>` : ''}
    </div>`;
  }
  function naToon(q) {
    koppelAntwoord(q);
    const rk = $('#pRmKnop'); if (rk) rk.onclick = () => { const p = $('#pRm'); p.hidden = !p.hidden; rk.textContent = p.hidden ? 'Rekenmachine' : 'Rekenmachine verbergen'; };
    koppelRekenmachine();
  }
  const uitlegHtml = q => { const g = R.G[q.id], st = q.aanpak || (R.STRATEGIE && R.STRATEGIE[q.id]);
    return `<div class="p-fb uitleg"><b>Het goede antwoord is ${esc(R.antwoordTekst(q))}.</b><p class="p-stapkop">Uitwerking in stappen</p><ol>${q.uitleg.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${st ? `<p><b>Aanpak:</b> ${esc(st)}</p>` : ''}${g ? `<p class="zacht p-klein">Eindterm ${esc(g.id)}: ${esc(g.naam)} (domein ${esc(g.domein)}, ${g.hr && g.rm ? 'uit het hoofd en met rekenmachine' : g.hr ? 'uit het hoofd' : 'rekenmachine toegestaan'})</p>` : ''}</div>`; };

  // ---------- klok ----------
  function klok(sec, opTijd, el = '#pKlok') {
    stopKlok(); const eind = Date.now() + sec * 1000;
    const tik = () => {
      const over = Math.max(0, Math.round((eind - Date.now()) / 1000)), k = $(el);
      if (k) { k.textContent = `${Math.floor(over / 60)}:${String(over % 60).padStart(2, '0')}`; k.classList.toggle('krap', over <= Math.min(60, sec / 5)); }
      if (over <= 0) { stopKlok(); opTijd(); }
    };
    tik(); klokId = setInterval(tik, 500); return eind;
  }
  function stopKlok() { if (klokId) clearInterval(klokId); klokId = null; }

  // ---------- menu ----------
  function herhaalKnop(lijst) {
    const n = window.PH && PH.alles ? PH.teHerhalen(lijst).length : 0;
    return n ? `<p class="p-herhaal"><a class="on-knop on-knop-actie" href="#herhaal">Herhaal vandaag ${n} ${n === 1 ? 'onderdeel' : 'onderdelen'}</a> <span class="zacht">Kort ophalen wat je eerder oefende, zodat je het onthoudt.</span></p>` : '';
  }
  // Het overzicht van de rekentoets, net als het dashboard in de vakken van Op Niveau: één knop "Ga verder" en een cirkel per domein.
  function menu() {
    stopKlok(); S = null;
    const d = lees(), open = window.PH && PH.alles, mag = !window.PH || PH.instapMag();
    const doms = window.PH ? PH.cirkels('rekentoets', Object.fromEntries(R.lijst().map(g => [g.id, g.naam]))) : [];
    const nu = window.PH ? PH.teHerhalen(d.et).length : 0;
    let hoofd;
    if (!d.instap) hoofd = '';
    else if (open) hoofd = `<a class="on-knop on-knop-actie p-gaverder" href="#gaverder">Ga verder</a><p>${nu ? `Eerst herhaal je wat vandaag terugkomt (${nu} ${nu === 1 ? 'onderwerp' : 'onderwerpen'}). ` : ''}We kiezen zelf de onderwerpen waar je nu de meeste winst haalt, op jouw niveau. 10 opgaven.</p>`;
    else hoofd = `<a class="on-knop on-knop-actie p-gaverder" href="../toegang.html">Oefen verder met volledige toegang</a><p>Met volledige toegang lopen je cirkels verder vol: adaptief oefenen, hoofdrekenen op tempo, herhalen en vier proefexamens.</p>`;
    doos.innerHTML = `<div class="p-kaart p-dash">
      <div class="p-dash-kop"><img src="../../huisstijl/logo/vak/rekenen.svg" alt="" width="56" height="56"><div><h2 tabindex="-1" id="pVraag">Jouw overzicht</h2><p class="zacht">${d.instap ? `Instaptoets: ${Math.round(d.instap.totaal * 100)}% goed` : 'Nog geen instaptoets gedaan'}</p></div></div>
      ${hoofd ? `<div class="p-dash-hoofd">${hoofd}</div>` : ''}
      ${window.PH ? PH.ringenOfSlot(doms, d.et, esc, !!d.instap, '#instap', '../toegang.html') : ''}
      <div class="p-tegels">
        <a class="p-tegel${open ? '' : ' dicht'}" href="#oefenen"><b>Kies zelf een onderwerp</b><span>Alle 37 eindtermen, op drie niveaus</span></a>
        <a class="p-tegel${open ? '' : ' dicht'}" href="#tempo"><b>Hoofdrekenen op tempo</b><span>10 sommen, 1 minuut per som</span></a>
        <a class="p-tegel${open ? '' : ' dicht'}" href="#proef"><b>Vier proefexamens</b><span>55 opgaven in 2 uur, zoals de echte</span></a>
        ${d.instap && open ? '<a class="p-tegel" href="#instap"><b>Instaptoets opnieuw</b><span>20 opgaven, zet je startniveau opnieuw</span></a>' : ''}
      </div>
      <p class="p-voet"><a href="uitleg/">Hoe werkt de rekentoets?</a> · <a href="../voortgang/">Mijn voortgang over alle toetsen</a> · Je voortgang blijft op dit apparaat, zonder naam of e-mailadres.</p>
    </div>`;
  }

  // ---------- oefenen per eindterm ----------
  function oefenOverzicht() {
    stopKlok(); S = null;
    let h = '<div class="p-kaart"><h2>Oefenen per onderdeel</h2><p class="zacht">Kies een eindterm. Elk onderdeel heeft drie niveaus: basis, toetsniveau en toetsklaar. Maak je 4 van de 5 opgaven goed, dan ga je een niveau omhoog. Gaat het vaak mis, dan zakt het niveau even. Een groene stip betekent: de laatste opgaven gingen bijna allemaal goed.</p>';
    const zwak = R.lijst().filter(g => status(g.id) === 'rood' || status(g.id) === 'oranje');
    if (zwak.length) h += `<p><button type="button" class="on-knop on-knop-actie" id="pZwak">Oefen mijn ${zwak.length} zwakke ${zwak.length === 1 ? 'onderdeel' : 'onderdelen'}</button></p>`;
    for (const [dm, naam] of Object.entries(R.DOMEINEN)) {
      h += `<h3 class="p-domein">${dm}. ${esc(naam)}</h3>`;
      R.lijst().filter(g => g.domein === dm || (dm === 'A' && g.id.startsWith('0'))).forEach(g => {
        const e = lees().et[g.id];
        h += `<button type="button" class="p-et" data-id="${g.id}"><span><i class="p-stip ${status(g.id)}"></i>${g.id} ${esc(g.naam)}</span><small>${e && e.niv ? `niveau ${e.niv} van 3 · ` : ''}${e ? `${e.g} goed` : 'nog niet geoefend'}</small></button>`;
      });
    }
    doos.innerHTML = h + '<p class="p-voet"><a href="#">Terug naar het overzicht</a></p></div>';
    $$('.p-et').forEach(b => b.onclick = () => oefen([b.dataset.id]));
    const z = $('#pZwak'); if (z) z.onclick = () => oefen(zwak.map(g => g.id));
  }
  function oefen(ids) { S = { modus: 'oefen', ids, n: 0, goed: 0 }; oefenVraag(); }
  function oefenVraag() {
    const id = S.ids[S.n % S.ids.length], n = niv(id); const q = R.maak(id, n === 1 && R.G[id].hr, n);
    S.q = q; S.niv = n; S.poging = 0; S.dicht = false; S.toets = false;
    doos.innerHTML = vraagHtml(q, `<span><span class="p-label">Oefenen</span> <span class="zacht">${q.id} ${esc(R.G[q.id].naam)}</span> ${window.PH ? PH.niveauChip(n) : ''}</span><span class="zacht">${S.goed} van ${S.n} goed</span>`,
      `<button type="button" class="on-knop on-knop-vak" id="pCheck">Controleer</button><a class="on-knop on-knop-rand" href="#">Stoppen</a>`);
    naToon(q);
    if (n === 1 && q.hint) $('#pFb').innerHTML = `<div class="p-fb tip"><b>Tip vooraf.</b> ${esc(q.hint)}</div>`;
    if (n === 3) $('#pFb').innerHTML = '<p class="zacht p-klein">Toetsklaar: één poging en geen hint, net als in de echte toets.</p>'; $('#pCheck').onclick = controleer; $('#pVraag').focus({ preventScroll: true });
  }
  function controleer() {
    const q = S.q, inv = invoer(q), meld = $('#pMeld');
    if (inv == null || inv === '') { meld.textContent = q.soort === 'volgorde' ? 'Zet eerst alle blokjes op een plek.' : 'Vul eerst een antwoord in.'; return; }
    const ok = R.nakijken(q, inv);
    if (ok === null) { meld.textContent = SOORT_TIP[q.soort] || 'Schrijf je antwoord als getal, bijvoorbeeld 12,5.'; return; }
    meld.textContent = '';
    if (ok) { if (S.poging === 0) S.goed++; const r = noteer(q.id, S.poging === 0, true); sluit(`<div class="p-fb goed"><b>Goed!</b></div>${S.poging ? '' : `<details class="p-mt"><summary class="zacht">Bekijk de uitleg</summary>${uitlegHtml(q)}</details>`}${window.PH ? PH.niveauMelding(r) : ''}`); return; }
    S.poging++;
    if (S.poging === 1 && S.niv < 3) {
      $('#pFb').innerHTML = `<div class="p-fb hint"><span class="d-hintlabel"><b>Hint.</b></span> ${esc(q.hint)}</div>`;
      if (q.soort === 'mc') $$('.p-optie.gekozen').forEach(b => { b.classList.remove('gekozen'); b.classList.add('fout'); b.disabled = true; });
      return;
    }
    const r = noteer(q.id, false, true); sluit(uitlegHtml(q) + (window.PH ? PH.niveauMelding(r) : ''));
  }
  function sluit(fb) {
    S.dicht = true; S.n++;
    $$('.p-optie,.p-blok,#pIn').forEach(x => x.disabled = true);
    if (S.q.soort === 'mc') $$('.p-optie').forEach(b => { if (S.q.opties[+b.dataset.i] === S.q.a) b.classList.add('goed'); });
    $('#pFb').innerHTML = fb;
    $('#pKnop').innerHTML = `<button type="button" class="on-knop on-knop-actie" id="pVerder">Volgende opgave</button><a class="on-knop on-knop-rand" href="#">Stoppen</a>`;
    $('#pVerder').onclick = oefenVraag; $('#pVerder').focus({ preventScroll: true });
  }

  // ---------- toetsen: instaptoets, tempo, proeftoets ----------
  const VERDELING = {
    instapHR: ['A.4', 'A.2', 'B.7', 'B.3', 'C.2'],
    instap: ['A.1', 'A.3', 'A.5', 'B.5', 'B.6', 'B.7', 'B.11', 'C.3', 'C.4', 'C.10', 'C.12', 'D.2', 'D.3', 'D.4', 'D.5'],
    proefHR: { A: 9, B: 6, C: 2 },
    proef: { A: 8, B: 10, C: 11, D: 9 }
  };
  // De proeftoets is net als de echte toets op 3F-niveau: bij niet-hoofdrekenen meestal opgaven in meer stappen.
  function trek(domein, n, hr, vast) {
    const pool = (hr ? R.hrLijst() : R.lijst()).filter(g => (g.id.startsWith('0') ? 'A' : g.domein) === domein);
    const uit = []; let rest = schud(pool);
    while (uit.length < n) { if (!rest.length) rest = schud(pool); uit.push(R.maak(rest.pop().id, hr, hr ? 1 : 3, vast)); }
    return uit;
  }
  function startToets(soort, examen) {
    let delen;
    if (soort === 'instap') delen = [{ naam: 'Deel 1: hoofdrekenen', hr: true, perVraag: 60, vragen: VERDELING.instapHR.map(id => R.maak(id, true)) }, { naam: 'Deel 2: rekenen met hulpmiddelen', hr: false, vragen: schud(VERDELING.instap).map(id => R.maak(id, false, 2)) }];
    if (soort === 'tempo') delen = [{ naam: 'Hoofdrekenen op tempo', hr: true, perVraag: 60, vragen: schud(R.hrLijst()).slice(0, 10).map(g => R.maak(g.id, true)) }];
    // Vast proefexamen 1-4: met een vast zaadje krijgt iedereen bij hetzelfde examen dezelfde opgaven.
    const proefDelen = vast => [
      { naam: 'Deel 1: hoofdrekenen', hr: true, sec: 17 * 60, vragen: schud(Object.entries(VERDELING.proefHR).flatMap(([d, n]) => trek(d, n, true, vast))) },
      { naam: 'Deel 2: niet-hoofdrekenen', hr: false, sec: 103 * 60, vragen: schud(Object.entries(VERDELING.proef).flatMap(([d, n]) => trek(d, n, false, vast))) }];
    if (soort === 'proef') delen = examen && window.PH ? PH.metZaad(PH.zaadVan('rekentoets', examen), () => proefDelen(true)) : proefDelen(false);
    S = { modus: soort, examen, delen, d: 0, i: 0, toets: true, antw: [] };
    intro();
  }
  function intro() {
    stopKlok();
    const deel = S.delen[S.d], n = deel.vragen.length, kop = S.examen ? `Proefexamen ${S.examen} · ${deel.naam}` : deel.naam;
    const tijd = deel.sec ? `${deel.sec / 60} minuten voor het hele deel` : deel.perVraag ? `1 minuut per opgave` : 'geen tijdslimiet';
    const tekst = {
      instap: S.d === 0 ? 'De instaptoets begint met 5 opgaven hoofdrekenen. Je mag kladpapier gebruiken, maar geen rekenmachine. Daarna volgen 15 opgaven uit alle vier de domeinen.' : 'Nu volgen 15 opgaven uit alle vier de domeinen. Bij sommige opgaven mag je de rekenmachine gebruiken.',
      tempo: 'Tien sommen uit je hoofd. Je hebt per som 1 minuut, net als in deel 1 van de echte toets. Gebruik handige strategieën: splitsen, compenseren of eerst afronden.',
      proef: S.d === 0 ? 'Deel 1 is hoofdrekenen: 17 opgaven in 17 minuten, zonder rekenmachine. Je kunt niet terug naar een eerdere opgave.' : 'Deel 2: 38 opgaven in 103 minuten. Bij sommige opgaven staat een rekenmachine klaar. Je kunt niet terug naar een eerdere opgave.'
    }[S.modus];
    doos.innerHTML = `<div class="p-kaart"><h2 tabindex="-1" id="pVraag">${esc(kop)}</h2><p>${esc(tekst)}</p><p class="zacht">${n} opgaven · ${tijd}. Je ziet de antwoorden en de uitleg aan het eind.</p>
      <div class="p-knoppen"><button type="button" class="on-knop on-knop-actie" id="pGo">Start</button><a class="on-knop on-knop-rand" href="#">Terug</a></div></div>`;
    $('#pGo').onclick = () => { if (deel.sec) S.eind = klok(deel.sec, () => { while (S.i < deel.vragen.length) { S.antw.push({ q: deel.vragen[S.i], inv: null, ok: false, deel: S.d }); S.i++; } volgendDeel(); }, '#pKlokDeel'); toetsVraag(); };
    $('#pVraag').focus({ preventScroll: true });
  }
  function toetsVraag() {
    const deel = S.delen[S.d], q = deel.vragen[S.i]; S.q = q; S.dicht = false;
    doos.innerHTML = vraagHtml(q, `<span><span class="p-label">${esc(deel.naam)}</span></span><span class="zacht">Opgave ${S.i + 1} van ${deel.vragen.length}${deel.sec || deel.perVraag ? ` · <span class="p-klok" id="${deel.sec ? 'pKlokDeel' : 'pKlok'}"></span>` : ''}</span>`,
      `<button type="button" class="on-knop on-knop-vak" id="pVolg">${S.i + 1 < deel.vragen.length ? 'Volgende' : 'Afronden'}</button>`);
    naToon(q); $('#pVolg').onclick = () => volgende(false); $('#pVraag').focus({ preventScroll: true });
    if (deel.perVraag) klok(deel.perVraag, () => volgende(true));
    else if (deel.sec) { const k = $('#pKlokDeel'); if (k) { const over = Math.max(0, Math.round((S.eind - Date.now()) / 1000)); k.textContent = `${Math.floor(over / 60)}:${String(over % 60).padStart(2, '0')}`; } }
  }
  function volgende(tijdOm) {
    const q = S.q, inv = invoer(q);
    if (!tijdOm && (inv == null || inv === '')) { if (!confirmLeeg()) return; }
    let ok = inv == null || inv === '' ? false : R.nakijken(q, inv);
    if (ok === null && !tijdOm) { $('#pMeld').textContent = SOORT_TIP[q.soort] || 'Schrijf je antwoord als getal, bijvoorbeeld 12,5.'; return; }
    S.antw.push({ q, inv: Array.isArray(inv) ? inv.join(', ') : inv, ok: !!ok, deel: S.d, tijdOm: !!tijdOm });
    const deel = S.delen[S.d]; S.i++;
    if (deel.perVraag) stopKlok();
    if (S.i < deel.vragen.length) toetsVraag(); else volgendDeel();
  }
  // Een lege opgave overslaan mag, maar pas na een tweede klik (geen pop-up).
  function confirmLeeg() {
    const m = $('#pMeld');
    if (S.leegGewaarschuwd === S.q) { S.leegGewaarschuwd = null; return true; }
    S.leegGewaarschuwd = S.q; m.textContent = 'Je hebt nog niets ingevuld. Klik nog een keer om deze opgave over te slaan.'; return false;
  }
  function volgendDeel() { stopKlok(); S.d++; S.i = 0; if (S.d < S.delen.length) intro(); else uitslag(); }

  function uitslag() {
    stopKlok();
    const per = {}, tel = (k, ok) => { per[k] = per[k] || [0, 0]; per[k][1]++; if (ok) per[k][0]++; };
    S.antw.forEach(a => { tel(a.q.id.startsWith('0') ? 'A' : a.q.domein, a.ok); if (S.delen[a.deel].hr) tel('HR', a.ok); noteer(a.q.id, a.ok); });
    const goed = S.antw.filter(a => a.ok).length, tot = S.antw.length, p = goed / tot;
    const rij = (k, naam) => per[k] ? `<div class="p-ds ${kleur(per[k][0] / per[k][1])}"><div><b>${esc(naam)}</b><br><span>${oordeel(per[k][0] / per[k][1])}</span></div><span>${per[k][0]} van ${per[k][1]} goed</span></div>` : '';
    if (S.modus === 'instap') {
      const d = lees(); d.instap = { totaal: p, per, datum: new Date().toISOString().slice(0, 10) };
      // De instaptoets bepaalt per domein op welk niveau je begint met oefenen.
      if (window.PH) R.lijst().forEach(g => { const dm = g.id.startsWith('0') ? 'A' : g.domein; if (per[dm]) { const e = d.et[g.id] || { g: 0, f: 0, reeks: 0, laatste: [] }; e.niv = PH.startNiveau(per[dm][0] / per[dm][1]); e.start = per[dm][0] / per[dm][1]; e.rij = []; d.et[g.id] = e; } });
      bewaar(d);
      if (window.PH) PH.instapGedaan('rekentoets');
    }
    if (S.modus === 'proef' && S.examen) { const d = lees(); d.examens = d.examens || {}; d.examens[S.examen] = { p, datum: new Date().toISOString().slice(0, 10) }; bewaar(d); }
    const zwak = Object.entries(R.DOMEINEN).filter(([k]) => per[k] && per[k][0] / per[k][1] < .8).map(([, n]) => n.toLowerCase());
    const advies = S.modus === 'tempo'
      ? (p >= .8 ? 'Je hoofdrekenen gaat goed en snel genoeg. Houd het bij met af en toe een tempotraining.' : 'Hoofdrekenen kost je nog te veel tijd of gaat te vaak mis. Oefen de kwadraten, rekenen met kommagetallen en procenten uit het hoofd.')
      : (zwak.length ? `Oefen eerst: ${zwak.join(', ')}. Daar valt de meeste winst te halen.` : 'Je zit in alle domeinen op niveau. Doe de volledige proeftoets om te zien of je het ook twee uur volhoudt.');
    const fouten = S.antw.filter(a => !a.ok);
    doos.innerHTML = `<div class="p-kaart">
      <h2 tabindex="-1" id="pVraag">${S.modus === 'instap' ? 'Uitslag instaptoets' : S.modus === 'tempo' ? 'Uitslag hoofdrekenen op tempo' : S.examen ? 'Uitslag proefexamen ' + S.examen : 'Uitslag proeftoets'}: ${goed} van ${tot} goed (${Math.round(p * 100)}%)</h2>
      <div class="p-uitslag">${rij('HR', 'Hoofdrekenen')}${Object.entries(R.DOMEINEN).map(([k, n]) => rij(k, `${k}. ${n}`)).join('')}</div>
      <p>${esc(advies)}</p>
      <p class="zacht p-klein">Dit is een indicatie op basis van onze eigen oefenopgaven, geen officiële score. Groen betekent 80% of meer goed, oranje 60 tot 80%.</p>
      <div class="p-knoppen">${window.PH && PH.alles ? '<a class="on-knop on-knop-actie" href="#gaverder">Ga verder met oefenen</a>' : '<a class="on-knop on-knop-actie" href="../toegang.html">Oefen verder met volledige toegang</a>'}<a class="on-knop on-knop-rand" href="#">Terug naar het overzicht</a></div>
    </div>
    ${fouten.length ? `<div class="p-kaart p-fouten"><h2>Bekijk je fouten (${fouten.length})</h2>${fouten.map(a => `<details><summary>${a.q.id} ${esc(R.G[a.q.id].naam)}${a.tijdOm ? ' · tijd om' : ''}</summary><p class="p-vraag">${a.q.v}</p><p>Jouw antwoord: ${a.inv ? esc(a.inv) : '<i>niets ingevuld</i>'}</p>${uitlegHtml(a.q)}</details>`).join('')}</div>` : ''}`;
    $('#pVraag').focus({ preventScroll: true });
  }

  // ---------- route ----------
  function route() {
    const h = location.hash.slice(1), [hs, hk] = h.split('-');
    if (window.PH && !PH.alles && PH.DICHT.includes(hs)) { if (typeof stopKlok === 'function') stopKlok(); S = null; doos.innerHTML = PH.slot({ oefenen: 'Oefenen', proef: 'De proefexamens', tempo: 'Hoofdrekenen op tempo', herhaal: 'Herhalen', gaverder: 'Verder oefenen' }[hs], '../aanvragen.html'); doos.scrollIntoView({ behavior: 'smooth', block: 'start' }); $('#pVraag').focus({ preventScroll: true }); return; }
    if (S && S.toets && S.modus && hs !== S.modus) stopKlok();
    if (h === 'instap' && window.PH && !PH.instapMag()) { stopKlok(); S = null; doos.innerHTML = PH.instapSlot(); $('#pVraag').focus({ preventScroll: true }); }
    else if (h === 'proef' && window.PH) { stopKlok(); S = null; doos.innerHTML = PH.examenKeuze(lees().examens, 'Elk proefexamen heeft 55 opgaven in 2 uur: eerst 17 opgaven hoofdrekenen, daarna 38 opgaven met hulpmiddelen.'); $('#pVraag').focus({ preventScroll: true }); }
    else if (hs === 'proef' && window.PH && PH.EXAMENS.includes(+hk)) startToets('proef', +hk);
    else if (h === 'instap' || h === 'tempo' || h === 'proef') startToets(h);
    else if (h === 'oefenen') oefenOverzicht();
    else if (h === 'herhaal' && window.PH && PH.teHerhalen(lees().et).length) oefen(PH.teHerhalen(lees().et));
    else if (h === 'gaverder' && window.PH) { stopKlok(); oefen(PH.gaVerder(R.lijst().map(g => g.id), lees().et)); }
    else menu();
    doos.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.addEventListener('hashchange', route);
  route();
})();
