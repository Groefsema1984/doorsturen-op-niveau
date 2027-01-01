/* ===== Pabo op Niveau: oefenen voor de toelatingstoetsen aardrijkskunde, geschiedenis en natuur en techniek =====
   Eén motor voor de drie vakken. De vragen staan in tt-<vak>.js (window.TT).
   Schermen (via #): #instap (gratis instaptoets, 20 vragen), #oefenen (per thema of tijdvak), #proef (proeftoets, 60 meerkeuzevragen in 120 minuten, met terugbladeren en markeren zoals de echte toets).
   Er gaat niets naar een server. Alleen de voortgang per leerdoel blijft op dit apparaat (localStorage), zonder naam. */
(function () {
  'use strict';
  const T = window.TT;
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const doos = $('#app');
  let S = null;

  const groepVan = ld => ld.split('.').slice(0, 2).join('.');
  const GROEP = Object.fromEntries(T.groepen.map(g => [g.id, g]));
  T.vragen.forEach((q, i) => { q.nr = i; q.groep = groepVan(q.ld); if (!GROEP[q.groep]) throw new Error('Onbekende groep ' + q.ld); });
  const vanGroep = id => T.vragen.filter(q => q.groep === id);
  const VAK = (location.pathname.match(/pabo\/([a-z-]+)\//) || [])[1] || T.vakNaam;

  // ---------- voortgang op dit apparaat ----------
  function lees() { try { return JSON.parse(localStorage.getItem(T.sleutel)) || { g: {} }; } catch (e) { return { g: {} }; } }
  function bewaar(d) { try { localStorage.setItem(T.sleutel, JSON.stringify(d)); } catch (e) { /* privémodus: dan zonder bewaren */ } }
  function noteer(q, goed, oefenen) {
    if (window.PTEL) PTEL.tel(T.sleutel.split('-')[1], q, goed);   // anoniem: alleen een vraagcode en goed/fout (tellen.js)
    const d = lees(), e = d.g[q.groep] || { g: 0, f: 0, laatste: [], fout: [] };
    goed ? e.g++ : e.f++; e.laatste = (e.laatste || []).concat(goed ? 1 : 0).slice(-8);
    const fout = new Set(e.fout || []); goed ? fout.delete(q.nr) : fout.add(q.nr); e.fout = [...fout].slice(-30);
    if (window.PH) PH.plan(e, goed, 5);
    const r = oefenen && window.PH ? PH.niveauStap(e, goed) : 0;
    d.g[q.groep] = e; bewaar(d); return r;
  }
  function status(id) {
    const e = lees().g[id]; if (!e || !e.laatste || !e.laatste.length) return '';
    const p = e.laatste.reduce((s, x) => s + x, 0) / e.laatste.length;
    if (e.laatste.length >= 5 && p >= .8) return 'groen';
    return p >= .5 ? 'oranje' : 'rood';
  }
  const kleur = p => p >= .8 ? 'groen' : p >= .6 ? 'oranje' : 'rood';
  const oordeel = p => p >= .8 ? 'Op niveau' : p >= .6 ? 'Bijna op niveau' : 'Hier valt winst te halen';

  // ---------- een vraag tonen ----------
  // Soorten: mc (meerkeuze, eerste optie in de data is goed), volgorde (items in de goede volgorde), jo (stellingen juist of onjuist).
  function maak(q) {
    const v = Object.assign({}, q);
    if (q.soort === 'mc') v.opties = q.vast ? q.opties.slice() : schud(q.opties);
    if (q.soort === 'volgorde') v.pool = schud(q.items.map((_, i) => i));
    // Juist/onjuist: de stellingen komen elke keer in een andere volgorde, zodat er geen vast patroon is (keuring 22-12).
    if (q.soort === 'jo') v.stellingen = schud(q.stellingen);
    return v;
  }
  function antwoordVak(q) {
    if (q.soort === 'mc') return `<div class="p-opties">${q.opties.map((o, i) => `<button type="button" class="p-optie" data-i="${i}">${q.vast && o === 'ABCD'[i] ? `<span class="p-letter">${o}</span> <span class="zacht">op de ${q.fig && q.fig.grafiek ? 'figuur' : 'kaart'}</span>` : `<span class="p-letter">${'ABCD'[i]}</span> ${esc(o)}`}</button>`).join('')}</div>`;
    if (q.soort === 'volgorde') return `<p class="zacht p-tip">Tik de blokjes aan in de goede volgorde. Tik een geplaatst blokje aan om het terug te zetten.</p><ol class="p-rij" id="pRij"></ol><div class="p-pool" id="pPool"></div>`;
    return `<div class="p-jo">${q.stellingen.map((s, i) => `<div class="p-jorij"><p>${esc(s[0])}</p><div role="group" aria-label="Stelling ${i + 1}"><button type="button" class="p-blok" data-s="${i}" data-w="1">Juist</button><button type="button" class="p-blok" data-s="${i}" data-w="0">Onjuist</button></div></div>`).join('')}</div>`;
  }
  function koppelAntwoord(q) {
    S.keus = null; S.volg = []; S.jo = q.soort === 'jo' ? q.stellingen.map(() => null) : null;
    if (q.soort === 'mc') $$('.p-optie').forEach(b => b.onclick = () => { if (S.dicht || b.disabled) return; $$('.p-optie').forEach(x => x.classList.remove('gekozen')); b.classList.add('gekozen'); S.keus = +b.dataset.i; if (!S.toets) controleer(); });
    if (q.soort === 'volgorde') {
      const teken = () => {
        $('#pRij').innerHTML = q.items.map((_, i) => S.volg[i] != null ? `<li><span>${i + 1}</span><button type="button" class="p-blok" data-terug="${i}">${esc(q.items[S.volg[i]])}</button></li>` : `<li class="leeg"><span>${i + 1}</span></li>`).join('');
        $('#pPool').innerHTML = q.pool.filter(i => !S.volg.includes(i)).map(i => `<button type="button" class="p-blok" data-i="${i}">${esc(q.items[i])}</button>`).join('');
        $$('#pPool .p-blok').forEach(b => b.onclick = () => { if (S.dicht) return; S.volg.push(+b.dataset.i); teken(); });
        $$('#pRij .p-blok').forEach(b => b.onclick = () => { if (S.dicht) return; S.volg.splice(+b.dataset.terug, 1); teken(); });
      };
      teken();
    }
    if (q.soort === 'jo') $$('.p-jo .p-blok').forEach(b => b.onclick = () => {
      if (S.dicht) return; const s = +b.dataset.s; S.jo[s] = b.dataset.w === '1';
      $$(`.p-jo .p-blok[data-s="${s}"]`).forEach(x => x.classList.toggle('gekozen', x === b));
    });
  }
  function invoer(q) {
    if (q.soort === 'mc') return S.keus;
    if (q.soort === 'volgorde') return S.volg.length === q.items.length ? S.volg.slice() : null;
    return S.jo.every(x => x !== null) ? S.jo.slice() : null;
  }
  function nakijken(q, inv) {
    if (q.soort === 'mc') return q.opties[inv] === q.goed;
    if (q.soort === 'volgorde') return inv.every((x, i) => x === i);
    return inv.every((x, i) => x === q.stellingen[i][1]);
  }
  function antwoordTekst(q) {
    if (q.soort === 'mc') return q.goed;
    if (q.soort === 'volgorde') return q.items.join(' → ');
    return q.stellingen.map((s, i) => `${i + 1} ${s[1] ? 'juist' : 'onjuist'}`).join(', ');
  }
  function invoerTekst(q, inv) {
    if (inv == null) return null;
    if (q.soort === 'mc') return q.opties[inv];
    if (q.soort === 'volgorde') return inv.map(i => q.items[i]).join(' → ');
    return inv.map((x, i) => `${i + 1} ${x ? 'juist' : 'onjuist'}`).join(', ');
  }
  // Bij een vraag kan een tekstbron, een figuur (kaart of grafiek, als SVG in pabo/fig/) en een tabel horen.
  const tabel = tb => `<div class="p-tabelwrap" tabindex="0" role="region" aria-label="${esc(tb.titel || 'Tabel')}"><table class="p-tabel">${tb.titel ? `<caption>${esc(tb.titel)}</caption>` : ''}<thead><tr>${tb.kop.map(k => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${tb.rijen.map(r => `<tr>${r.map((c, i) => i ? `<td${/^[-−+€±~]?\s?[\d.,]+(\s?\S{0,4})?$/.test(String(c).trim()) ? ' class="num"' : ''}>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${tb.bron ? `<p class="p-bijschrift">Bron: ${esc(tb.bron)}</p>` : ''}</div>`;
  // Echte afbeelding (foto, kunstwerk, affiche, kaart) met bron en licentie eronder: pabo/beeld/<id>.jpg (zie tt-<vak>-beeld.js).
  const beeld = b => `<figure class="p-fig p-beeld"><img src="../beeld/${b.id}.jpg" alt="${esc(b.alt)}" loading="lazy">${b.bijschrift ? `<figcaption class="p-bijschrift">${esc(b.bijschrift)}<small class="p-beeldbron">Bron: ${esc(b.bron)}</small></figcaption>` : `<figcaption class="p-bijschrift"><small class="p-beeldbron">Bron: ${esc(b.bron)}</small></figcaption>`}</figure>`;
  const bron = q => (q.ctx ? `<p class="p-context">${esc(q.ctx)}</p>` : '') + (q.beeld ? beeld(q.beeld) : '') + (q.fig ? `<figure class="p-fig"><img src="../fig/${q.fig.id}.svg" alt="${esc(q.fig.alt)}">${q.fig.bijschrift ? `<figcaption class="p-bijschrift">${esc(q.fig.bijschrift)}</figcaption>` : ''}</figure>` : '')
    + (q.tabel ? tabel(q.tabel) : '') + (q.bron ? `<blockquote class="p-bron">${esc(q.bron)}</blockquote>` : '');
  function vraagHtml(q, kop, knoppen) {
    return `<div class="p-kaart">
      <div class="p-kop">${kop}</div>
      ${bron(q)}
      <h2 id="pVraag" tabindex="-1" class="p-vraag">${esc(q.v)}</h2>
      <div id="pAntw">${antwoordVak(q)}</div>
      <p class="p-melding" id="pMeld" role="alert"></p>
      <div id="pFb"></div>
      <div class="p-knoppen" id="pKnop">${knoppen}</div>
    </div>`;
  }
  // Uitleg bij een foute keuze (q.fu: { 'foute optie': 'waarom die niet klopt' }).
  const foutUitleg = (q, inv) => q.soort === 'mc' && inv != null && q.fu && q.fu[q.opties[inv]] || '';
  // Leerstof per onderdeel (grote ronde 22-12): na een fout kun je de samenvatting van het onderdeel lezen op /pabo/<vak>/leerstof/.
  const lsLink = q => { const g = GROEP[q.groep]; return g ? `<p class="p-lslink"><a href="leerstof/#${g.id.replace(/\./g, '-')}" target="_blank" rel="noopener">Lees de leerstof: ${esc(g.naam)}</a></p>` : ''; };
  const uitlegHtml = (q, inv) => `<div class="p-fb uitleg">${foutUitleg(q, inv) ? `<p class="p-waarom"><b>Waarom “${esc(q.opties[inv])}” niet klopt:</b> ${esc(foutUitleg(q, inv))}</p>` : ''}<b>Het goede antwoord: ${esc(antwoordTekst(q))}</b><p>${esc(q.uitleg)}</p><p class="zacht p-klein">Leerdoel ${esc(q.ld)}: ${esc(T.doelen[q.ld] || '')}</p>${lsLink(q)}</div>`;

  // ---------- menu ----------
  function herhaalKnop(lijst) {
    const n = window.PH && PH.alles ? PH.teHerhalen(lijst).length : 0;
    return n ? `<p class="p-herhaal"><a class="on-knop on-knop-actie" href="#herhaal">Herhaal vandaag ${n} ${n === 1 ? 'onderdeel' : 'onderdelen'}</a> <span class="zacht">Kort ophalen wat je eerder oefende, zodat je het onthoudt.</span></p>` : '';
  }
  // Het overzicht van alle onderdelen staat op Mijn dashboard (../voortgang/). Zonder # ga je daarheen, naar het kader van deze toets.
  function menu() {
    S = null;
    location.replace('../voortgang/#' + VAK);
  }


  // ---------- oefenen ----------
  function oefenOverzicht() {
    S = null;
    let h = `<div class="p-kaart"><h2>Oefenen per ${esc(T.groepWoord)}</h2><p class="zacht">Kies een onderdeel. Je krijgt 10 vragen, met uitleg na elk antwoord. Elk onderdeel heeft drie niveaus: basis, toetsniveau en toetsklaar. Maak je 4 van de 5 vragen goed, dan ga je een niveau omhoog. Gaat het vaak mis, dan zakt het niveau even. Een groene stip betekent: de laatste vragen gingen bijna allemaal goed.</p><p class="p-klein"><a href="leerstof/" target="_blank" rel="noopener">Lees eerst de leerstof per onderdeel</a></p>`;
    const zwak = T.groepen.filter(g => status(g.id) === 'rood' || status(g.id) === 'oranje');
    if (zwak.length) h += `<p><button type="button" class="on-knop on-knop-actie" id="pZwak">Oefen mijn ${zwak.length} zwakke ${zwak.length === 1 ? 'onderdeel' : 'onderdelen'}</button></p>`;
    for (const [dm, naam] of Object.entries(T.domeinen)) {
      h += `<h3 class="p-domein">${esc(naam)}</h3>`;
      T.groepen.filter(g => g.dom === dm).forEach(g => {
        const e = lees().g[g.id];
        h += `<button type="button" class="p-et" data-id="${g.id}"><span><i class="p-stip ${status(g.id)}"></i>${g.id} ${esc(g.naam)}</span><small>${e && e.niv ? `niveau ${e.niv} van 3 · ` : ''}${e ? `${e.g} goed` : 'nog niet geoefend'}</small></button>`;
      });
    }
    doos.innerHTML = h + '<p class="p-voet"><a href="#">Terug naar het overzicht</a></p></div>';
    $$('.p-et').forEach(b => b.onclick = () => oefen([b.dataset.id]));
    const z = $('#pZwak'); if (z) z.onclick = () => oefen(zwak.map(g => g.id));
  }
  // Adaptief: per onderdeel drie niveaus (zie herhaal.js). Elke volgende vraag past bij het niveau van dat onderdeel.
  // Niveau 1 = basisvragen, 2 = vragen op toetsniveau, 3 = de moeilijkste vragen (vooral met een bron of figuur), één poging.
  // Vragen die eerder fout gingen komen eerst terug, en nooit meer dan twee meerkeuzevragen achter elkaar als er iets anders is.
  const niv = id => ((lees().g[id] || {}).niv) || 1;
  function opNiv(q, n) { return n === 1 ? q.niv === 'b' : n === 2 ? q.niv === 't' : (q.niv === 'v' || (q.niv === 't' && !!(q.beeld || q.fig || q.bron || q.tabel))); }
  function kiesVolgende() {
    const d = lees(), id = S.ids[S.n % S.ids.length], n = niv(id), fout = new Set((d.g[id] || {}).fout || []);
    // Een tweelingvraag (zelfde feit, andere vorm of woorden) komt nooit twee keer in één oefenronde.
    const nieuw = q => !S.gehad.has(q.nr) && !(q.tw && S.tw.has(q.tw));
    let pool = vanGroep(id).filter(nieuw);
    if (!pool.length) { S.gehad.clear(); pool = vanGroep(id).filter(q => !(q.tw && S.tw.has(q.tw))); }
    if (!pool.length) pool = vanGroep(id);
    let passend = pool.filter(q => opNiv(q, n));
    if (!passend.length) passend = pool.filter(q => opNiv(q, n === 3 ? 2 : n === 1 ? 2 : 1));
    if (!passend.length) passend = pool;
    passend = schud(passend).sort((x, y) => (fout.has(y.nr) ? 1 : 0) - (fout.has(x.nr) ? 1 : 0) || (y.beeld ? 1 : 0) - (x.beeld ? 1 : 0));
    const tweeMc = S.vorige.length >= 2 && S.vorige.slice(-2).every(x => x === 'mc');
    // Na twee meerkeuzevragen komt een andere vorm: eerst op dit niveau, anders het dichtstbijzijnde niveau in dit onderdeel.
    const afstand = x => Math.abs('btv'.indexOf(x.niv) - (n - 1));
    let q = tweeMc ? passend.find(x => x.soort !== 'mc') || pool.filter(x => x.soort !== 'mc').sort((x, y) => afstand(x) - afstand(y))[0] : null;
    q = q || passend[0];
    S.gehad.add(q.nr); if (q.tw) S.tw.add(q.tw); S.vorige.push(q.soort); S.niv = n;
    return maak(q);
  }
  // Bij "Nog 10 vragen" lopen de vragen van de vorige ronde door: die komen niet meteen terug.
  function oefen(ids, vorig) { S = { modus: 'oefen', ids, aantal: 10, n: 0, goed: 0, gehad: new Set(vorig ? vorig.gehad : []), tw: new Set(vorig ? vorig.tw : []), vorige: [] }; oefenVraag(); }
  function oefenVraag() {
    if (S.n >= S.aantal) return oefenKlaar();
    const q = kiesVolgende(); S.q = q; S.poging = 0; S.dicht = false; S.toets = false;
    doos.innerHTML = vraagHtml(q, `<span><span class="p-label">Oefenen</span> <span class="zacht">${q.groep} ${esc(GROEP[q.groep].naam)}</span> ${window.PH ? PH.niveauChip(S.niv) : ''}</span><span class="zacht">Vraag ${S.n + 1} van ${S.aantal}</span>`,
      `${q.soort === 'mc' ? '' : '<button type="button" class="on-knop on-knop-vak" id="pCheck">Controleer</button>'}<a class="on-knop on-knop-rand" href="#">Stoppen</a>`);
    koppelAntwoord(q); const c = $('#pCheck'); if (c) c.onclick = controleer; $('#pVraag').focus({ preventScroll: true });
  }
  function controleer() {
    const q = S.q, inv = invoer(q), meld = $('#pMeld');
    if (inv == null) { meld.textContent = q.soort === 'volgorde' ? 'Zet eerst alle blokjes op een plek.' : 'Kies bij elke stelling juist of onjuist.'; return; }
    meld.textContent = '';
    if (nakijken(q, inv)) { if (S.poging === 0) S.goed++; const r = noteer(q, S.poging === 0, true); sluit(`<div class="p-fb goed"><b>Goed!</b> ${esc(q.uitleg)}</div>${window.PH ? PH.niveauMelding(r) : ''}`); return; }
    S.poging++;
    if (S.poging === 1 && S.niv < 3) {
      $('#pFb').innerHTML = `<div class="p-fb hint"><b>Nog niet goed.</b> ${esc(foutUitleg(q, inv) ? foutUitleg(q, inv) + ' Kies een ander antwoord.' : q.hint || (q.soort === 'mc' ? 'Lees de vraag nog eens goed en kies een ander antwoord.' : 'Kijk nog eens goed en verander wat niet klopt.'))}</div>`;
      if (q.soort === 'mc') $$('.p-optie.gekozen').forEach(b => { b.classList.remove('gekozen'); b.classList.add('fout'); b.disabled = true; });
      return;
    }
    const r = noteer(q, false, true); sluit(uitlegHtml(q, inv) + (window.PH ? PH.niveauMelding(r) : ''));
  }
  function sluit(fb) {
    S.dicht = true; S.n++;
    $$('.p-optie,.p-blok').forEach(x => x.disabled = true);
    if (S.q.soort === 'mc') $$('.p-optie').forEach(b => { if (S.q.opties[+b.dataset.i] === S.q.goed) b.classList.add('goed'); });
    $('#pFb').innerHTML = fb;
    $('#pKnop').innerHTML = `<button type="button" class="on-knop on-knop-actie" id="pVerder">${S.n < S.aantal ? 'Volgende vraag' : 'Afronden'}</button><a class="on-knop on-knop-rand" href="#">Stoppen</a>`;
    $('#pVerder').onclick = oefenVraag; $('#pVerder').focus({ preventScroll: true });
  }
  function oefenKlaar() {
    const p = S.aantal ? S.goed / S.aantal : 0, ids = S.ids;
    doos.innerHTML = `<div class="p-kaart"><h2 tabindex="-1" id="pVraag">Klaar: ${S.goed} van ${S.aantal} in één keer goed</h2>
      <p>${p >= .8 ? 'Mooi zo. Dit onderdeel zit goed. Kies een volgend onderdeel of doe de proeftoets.' : 'Oefen dit onderdeel nog een keer. Vragen die fout gingen komen dan eerst terug.'}</p>
      <div class="p-knoppen"><button type="button" class="on-knop on-knop-actie" id="pNog">Nog 10 vragen</button><a class="on-knop on-knop-rand" href="#">Terug naar het overzicht</a></div></div>`;
    $('#pNog').onclick = () => oefen(ids, S); $('#pVraag').focus({ preventScroll: true });
  }

  // ---------- toetsen: instaptoets en proeftoets ----------
  // Vragen met een echte afbeelding gaan voor; de rest komt erachter (die blijven voor herhaling en aanvulling).
  const metBeeldEerst = l => l.filter(q => q.beeld).concat(l.filter(q => !q.beeld));
  function trek(verdeling, alleenMc) {
    // Nooit twee vragen van dezelfde tweeling in één toets.
    const uit = [], tw = new Set();
    for (const [id, n] of Object.entries(verdeling)) {
      const pool = metBeeldEerst(schud(vanGroep(id).filter(q => !alleenMc || q.soort === 'mc'))), deze = [];
      for (const q of pool) { if (deze.length >= n) break; if (q.tw && tw.has(q.tw)) continue; if (q.tw) tw.add(q.tw); deze.push(q); }
      if (deze.length < n) throw new Error(`Te weinig vragen in ${id}`);
      uit.push(...deze);
    }
    return uit;
  }
  // Vast proefexamen k (1-4): per onderdeel een vaste volgorde van de vragen, examen k neemt het k-de stuk daaruit.
  // Zo hebben de vier examens zo min mogelijk dezelfde vragen. Is een onderdeel te klein, dan begint het weer vooraan.
  function trekVast(verdeling, k) {
    const uit = [], tw = new Set();
    for (const [id, n] of Object.entries(verdeling)) {
      const pool = PH.metZaad(PH.zaadVan(VAK + ':' + id, 0), () => schud(vanGroep(id).filter(q => q.soort === 'mc'))), deze = [];
      // Eerst de vragen met een echte afbeelding (elk examen een ander stuk daarvan), daarna de rest.
      const mb = pool.filter(q => q.beeld), zb = pool.filter(q => !q.beeld), nb = Math.min(n, mb.length);
      const neem = (lijst, start, max) => { for (let i = 0; i < lijst.length && deze.length < max; i++) { const q = lijst[(start + i) % lijst.length]; if (deze.includes(q) || (q.tw && tw.has(q.tw))) continue; if (q.tw) tw.add(q.tw); deze.push(q); } };
      if (mb.length) neem(mb, (k - 1) * nb, nb);
      neem(zb.length ? zb : pool, (k - 1) * Math.max(1, n - deze.length), n);
      neem(pool, 0, n);
      if (deze.length < n) throw new Error(`Te weinig vragen in ${id}`);
      uit.push(...deze);
    }
    return PH.metZaad(PH.zaadVan(VAK, k), () => schud(uit));
  }
  // Zorg dat er genoeg andere vraagvormen in de instaptoets zitten (minstens één op elke drie vragen),
  // zodat er nooit meer dan twee meerkeuzevragen achter elkaar komen. Een meerkeuzevraag wordt dan
  // geruild voor een andere vorm uit hetzelfde onderdeel.
  function meerAfwisseling(uit) {
    const nodig = Math.floor(uit.length / 3), gekozen = new Set(uit);
    for (const q of schud(uit.filter(q => q.soort === 'mc'))) {
      if (uit.filter(x => x.soort !== 'mc').length >= nodig) break;
      const tw = new Set(uit.filter(x => x.tw && x !== q).map(x => x.tw));
      const ander = schud(vanGroep(q.groep).filter(x => x.soort !== 'mc' && !gekozen.has(x) && !(x.tw && tw.has(x.tw))))[0];
      if (ander) { uit[uit.indexOf(q)] = ander; gekozen.add(ander); }
    }
    return uit;
  }
  function startToets(soort, examen) {
    let vragen;
    if (soort === 'instap') {
      // 20 vragen, en nooit meer dan twee meerkeuzevragen achter elkaar.
      const alle = schud(meerAfwisseling(trek(T.instap, false))), mc = alle.filter(q => q.soort === 'mc'), rest = alle.filter(q => q.soort !== 'mc');
      vragen = []; while (mc.length || rest.length) { const tweeMc = vragen.length >= 2 && vragen.slice(-2).every(q => q.soort === 'mc'); vragen.push((tweeMc && rest.length) || !mc.length ? rest.pop() : mc.pop()); }
    } else vragen = examen && window.PH ? trekVast(T.proef, examen) : schud(trek(T.proef, true));
    S = { modus: soort, examen, vragen: examen && window.PH ? PH.metZaad(PH.zaadVan(VAK + ':opties', examen), () => vragen.map(maak)) : vragen.map(maak), i: 0, toets: true, antw: [], keuzes: [], markeer: [] };
    const tekst = soort === 'instap'
      ? `Twintig vragen uit alle onderdelen van de toelatingstoets ${T.vakNaam}. Je ziet de antwoorden en de uitleg aan het eind.`
      : `Zestig meerkeuzevragen in 120 minuten, verdeeld over de onderdelen zoals in de echte toets. Net als op de toetsdag kun je terugbladeren, een vraag markeren om er later naar terug te gaan en vragen overslaan. Een vraag zonder antwoord telt als fout. Als de tijd om is, wordt de toets vanzelf afgerond.`;
    doos.innerHTML = `<div class="p-kaart"><h2 tabindex="-1" id="pVraag">${soort === 'instap' ? 'Instaptoets' : examen ? 'Proefexamen ' + examen : 'Proeftoets'} ${esc(T.vakNaam)}</h2><p>${esc(tekst)}</p>
      <div class="p-knoppen"><button type="button" class="on-knop on-knop-actie" id="pGo">Start</button><a class="on-knop on-knop-rand" href="#">Terug</a></div></div>`;
    $('#pGo').onclick = () => { if (S.modus === 'proef') startKlok(); toetsVraag(); }; $('#pVraag').focus({ preventScroll: true });
  }
  // ---------- proeftoets in de vorm van de echte toets: klok, terugbladeren, markeren ----------
  const DUUR = 120 * 60 * 1000;
  let klok = null;
  function stopProefKlok() { if (klok) clearInterval(klok); klok = null; }
  function startKlok() {
    stopProefKlok(); S.eind = Date.now() + DUUR;
    klok = setInterval(() => {
      if (!S || S.modus !== 'proef' || !S.eind) return stopProefKlok();
      const rest = S.eind - Date.now();
      if (rest <= 0) { stopProefKlok(); return rondAf(true); }
      toonKlok(rest);
    }, 1000);
  }
  function toonKlok(rest) {
    const el = $('#pKlok'); if (!el) return;
    const m = Math.floor(rest / 60000), sec = Math.floor(rest / 1000) % 60;
    el.textContent = `${m}:${String(sec).padStart(2, '0')}`;
    el.classList.toggle('bijna', rest < 10 * 60 * 1000);
  }
  function raster() {
    return `<nav class="p-raster" aria-label="Alle vragen">${S.vragen.map((_, i) => {
      const st = [S.keuzes[i] != null ? 'gedaan' : '', S.markeer[i] ? 'vlag' : '', i === S.i ? 'nu' : ''].filter(Boolean).join(' ');
      const lab = `Vraag ${i + 1}${S.keuzes[i] != null ? ', beantwoord' : ', nog open'}${S.markeer[i] ? ', gemarkeerd' : ''}`;
      return `<button type="button" class="${st}" data-ga="${i}" aria-label="${lab}"${i === S.i ? ' aria-current="step"' : ''}>${i + 1}</button>`;
    }).join('')}</nav>`;
  }
  function proefVraag() {
    const q = S.vragen[S.i]; S.q = q; S.dicht = false;
    const open = S.vragen.length - S.keuzes.filter(x => x != null).length;
    doos.innerHTML = vraagHtml(q,
      `<span><span class="p-label">Proeftoets</span> <b class="p-vkop">${esc(GROEP[q.groep].naam)}</b></span><span class="zacht">Vraag ${S.i + 1} van ${S.vragen.length} · <span class="p-klok" id="pKlok" role="timer" aria-label="Tijd over"></span></span>`,
      `<button type="button" class="on-knop on-knop-rand" id="pVorig"${S.i ? '' : ' disabled'}>Vorige</button>
       <button type="button" class="on-knop on-knop-rand p-vlagknop${S.markeer[S.i] ? ' aan' : ''}" id="pVlag" aria-pressed="${S.markeer[S.i] ? 'true' : 'false'}">${S.markeer[S.i] ? 'Gemarkeerd' : 'Markeer'}</button>
       ${S.i + 1 < S.vragen.length ? '<button type="button" class="on-knop on-knop-vak" id="pVolg">Volgende</button>' : ''}
       <button type="button" class="on-knop ${S.i + 1 < S.vragen.length ? 'on-knop-rand' : 'on-knop-vak'}" id="pKlaar">Toets afronden</button>`)
      + `<div class="p-kaart p-rasterkaart"><p class="zacht p-klein">Tik op een nummer om naar die vraag te gaan. Nog ${open} ${open === 1 ? 'vraag' : 'vragen'} zonder antwoord.</p>${raster()}</div>`;
    koppelAntwoord(q);
    if (S.keuzes[S.i] != null) { S.keus = S.keuzes[S.i]; const b = $(`.p-optie[data-i="${S.keus}"]`); if (b) b.classList.add('gekozen'); }
    $$('.p-optie').forEach(b => b.addEventListener('click', () => { S.keuzes[S.i] = +b.dataset.i; const r = $(`.p-raster [data-ga="${S.i}"]`); if (r) r.classList.add('gedaan'); }));
    const ga = i => { S.i = i; S.klaarVraag = false; proefVraag(); };
    $('#pVorig').onclick = () => S.i && ga(S.i - 1);
    if ($('#pVolg')) $('#pVolg').onclick = () => ga(S.i + 1);
    $('#pVlag').onclick = () => { S.markeer[S.i] = !S.markeer[S.i]; proefVraag(); };
    $('#pKlaar').onclick = () => {
      const leeg = S.vragen.length - S.keuzes.filter(x => x != null).length, vlag = S.markeer.filter(Boolean).length;
      if ((leeg || vlag) && !S.klaarVraag) { S.klaarVraag = true; $('#pMeld').textContent = `${leeg ? `Je hebt nog ${leeg} ${leeg === 1 ? 'vraag' : 'vragen'} zonder antwoord. Die tellen als fout. ` : ''}${vlag ? `${vlag} ${vlag === 1 ? 'vraag is' : 'vragen zijn'} gemarkeerd. ` : ''}Klik nog een keer op Toets afronden om echt af te ronden.`; return; }
      rondAf(false);
    };
    // Op een telefoon staat het raster onder de vraag: na een tik scrol je terug naar de vraag.
    $$('.p-raster button').forEach(b => b.onclick = () => { ga(+b.dataset.ga); requestAnimationFrame(() => { const v = $('#pVraag'); if (v && (v.getBoundingClientRect().top < 0 || v.getBoundingClientRect().top > innerHeight / 2)) (v.closest('.p-kaart') || v).scrollIntoView({ block: 'start', behavior: 'auto' }); }); });
    toonKlok(S.eind - Date.now());
    $('#pVraag').focus({ preventScroll: true });
  }
  function rondAf(tijdOm) {
    stopProefKlok();
    S.antw = S.vragen.map((q, i) => ({ q, inv: S.keuzes[i] != null ? S.keuzes[i] : null, ok: S.keuzes[i] != null && nakijken(q, S.keuzes[i]) }));
    S.tijdOm = tijdOm; S.eind = null; uitslag();
  }
  function toetsVraag() {
    if (S.modus === 'proef') return proefVraag();
    const q = S.vragen[S.i]; S.q = q; S.dicht = false;
    doos.innerHTML = vraagHtml(q, `<span><span class="p-label">${S.modus === 'instap' ? 'Instaptoets' : S.examen ? 'Proefexamen ' + S.examen : 'Proeftoets'}</span></span><span class="zacht">Vraag ${S.i + 1} van ${S.vragen.length}</span>`,
      `<button type="button" class="on-knop on-knop-vak" id="pVolg">${S.i + 1 < S.vragen.length ? 'Volgende' : 'Afronden'}</button>`);
    koppelAntwoord(q); $('#pVolg').onclick = volgende; $('#pVraag').focus({ preventScroll: true });
  }
  // Een vraag zonder antwoord overslaan mag, maar pas na een tweede klik (geen pop-up).
  function volgende() {
    const q = S.q, inv = invoer(q);
    if (inv == null && S.leeg !== q) { S.leeg = q; $('#pMeld').textContent = 'Je hebt nog geen antwoord gekozen. Klik nog een keer om deze vraag over te slaan.'; return; }
    S.antw.push({ q, inv, ok: inv != null && nakijken(q, inv) });
    S.i++; if (S.i < S.vragen.length) toetsVraag(); else uitslag();
  }
  function uitslag() {
    const per = {}, tel = (k, ok) => { per[k] = per[k] || [0, 0]; per[k][1]++; if (ok) per[k][0]++; };
    S.antw.forEach(a => { tel(a.q.groep, a.ok); tel(GROEP[a.q.groep].dom, a.ok); noteer(a.q, a.ok); });
    const goed = S.antw.filter(a => a.ok).length, tot = S.antw.length, p = goed / tot;
    if (S.modus === 'instap') {
      const d = lees(); d.instap = { totaal: p, datum: new Date().toISOString().slice(0, 10) };
      // De instaptoets bepaalt per onderdeel (of anders per domein) op welk niveau je begint.
      if (window.PH) T.groepen.forEach(g => { const t = per[g.id] && per[g.id][1] >= 2 ? per[g.id] : per[g.dom]; if (t) { const e = d.g[g.id] || { g: 0, f: 0, laatste: [], fout: [] }; e.niv = PH.startNiveau(t[0] / t[1]); e.start = t[0] / t[1]; e.rij = []; d.g[g.id] = e; } });
      bewaar(d);
      if (window.PH) PH.instapGedaan(VAK);
    }
    if (S.modus === 'proef' && S.examen) { const d = lees(); d.examens = d.examens || {}; d.examens[S.examen] = { p, datum: new Date().toISOString().slice(0, 10) }; bewaar(d); }
    const rij = (k, naam) => per[k] ? `<div class="p-ds ${per[k][1] < 2 ? '' : kleur(per[k][0] / per[k][1])}"><div><b>${esc(naam)}</b><br><span>${per[k][1] < 2 ? 'Eén vraag: te weinig voor een oordeel' : oordeel(per[k][0] / per[k][1])}</span></div><span>${per[k][0]} van ${per[k][1]} goed</span></div>` : '';
    const zwak = T.groepen.filter(g => per[g.id] && per[g.id][0] / per[g.id][1] < .6).map(g => g.naam.toLowerCase());
    const advies = zwak.length ? `Oefen eerst: ${zwak.slice(0, 5).join(', ')}${zwak.length > 5 ? ' en meer' : ''}. Daar valt de meeste winst te halen.` : (S.modus === 'instap' ? 'Je zit overal redelijk tot goed op niveau. Doe de proeftoets van 60 vragen om het zeker te weten.' : 'Je zit op alle onderdelen op niveau. Blijf af en toe oefenen tot de toets.');
    const fouten = S.antw.filter(a => !a.ok);
    doos.innerHTML = `<div class="p-kaart">
      <h2 tabindex="-1" id="pVraag">Uitslag ${S.modus === 'instap' ? 'instaptoets' : S.examen ? 'proefexamen ' + S.examen : 'proeftoets'}: ${goed} van ${tot} goed (${Math.round(p * 100)}%)</h2>
      ${S.tijdOm ? '<p class="p-melding">De 120 minuten waren om. De toets is vanzelf afgerond.</p>' : ''}
      ${(() => { const l = S.antw.filter(a => a.inv == null).length; return l ? `<p class="p-melding">Je liet ${l} ${l === 1 ? 'vraag' : 'vragen'} leeg. Een lege vraag telt als fout, net als in de echte toets. Vul dus altijd iets in, ook als je twijfelt.</p>` : ''; })()}
      <div class="p-uitslag">${Object.entries(T.domeinen).map(([k, n]) => rij(k, n)).join('')}</div>
      <h3 class="p-domein">Per ${esc(T.groepWoord)}</h3>
      <div class="p-uitslag">${T.groepen.map(g => rij(g.id, `${g.id} ${g.naam}`)).join('')}</div>
      <p>${esc(advies)}</p>
      <p class="zacht p-klein">Dit is een indicatie op basis van onze eigen oefenvragen, geen officiële score. Groen betekent 80% of meer goed, oranje 60 tot 80%. 80% is ons oefendoel, zodat je met marge slaagt. De echte toets heeft een eigen grens, en die kunnen we nog niet omrekenen.</p>
      <div class="p-knoppen">${window.PH && PH.alles ? '<a class="on-knop on-knop-actie" href="#gaverder">Ga verder met oefenen</a>' : '<a class="on-knop on-knop-actie" href="../toegang.html">Oefen verder met volledige toegang</a>'}<a class="on-knop on-knop-rand" href="#">Terug naar het overzicht</a></div>
    </div>
    ${fouten.length ? `<div class="p-kaart p-fouten"><h2>Bekijk je fouten (${fouten.length})</h2>${fouten.map(a => `<details><summary>${a.q.groep} ${esc(GROEP[a.q.groep].naam)}</summary>${bron(a.q)}<p class="p-vraag">${esc(a.q.v)}</p><p>Jouw antwoord: ${a.inv != null ? esc(invoerTekst(a.q, a.inv)) : '<i>niets gekozen</i>'}</p>${uitlegHtml(a.q, a.inv)}</details>`).join('')}</div>` : ''}`;
    $('#pVraag').focus({ preventScroll: true });
  }

  // ---------- route ----------
  function route() {
    const h = location.hash.slice(1);
    stopProefKlok();
    const [hs, hk] = h.split('-');
    if (window.PH && !PH.alles && PH.DICHT.includes(hs)) { if (typeof stopKlok === 'function') stopKlok(); S = null; doos.innerHTML = PH.slot({ oefenen: 'Oefenen', oefen: 'Oefenen', proef: 'Een proefexamen', tempo: 'Hoofdrekenen op tempo', herhaal: 'Herhalen', gaverder: 'Verder oefenen' }[hs], '../aanvragen.html'); doos.scrollIntoView({ behavior: 'smooth', block: 'start' }); $('#pVraag').focus({ preventScroll: true }); return; }
    if (h === 'instap' && window.PH && !PH.instapMag()) { S = null; doos.innerHTML = PH.instapSlot(); $('#pVraag').focus({ preventScroll: true }); }
    else if (h === 'instap') startToets(h);
    else if (h === 'proef' && window.PH) { S = null; doos.innerHTML = PH.examenKeuze(lees().examens, 'Elk proefexamen heeft 60 meerkeuzevragen in 120 minuten, verdeeld over de onderdelen zoals in de echte toets.'); $('#pVraag').focus({ preventScroll: true }); }
    else if (hs === 'proef' && window.PH && PH.EXAMENS.includes(+hk)) startToets('proef', +hk);
    else if (h === 'proef') startToets(h);
    else if (h === 'oefenen') oefenOverzicht();
    else if (hs === 'oefen' && T.groepen.map(g => g.id).includes(h.slice(6))) { oefen([h.slice(6)]); }
    else if (h === 'herhaal' && window.PH && PH.teHerhalen(lees().g).length) oefen(PH.teHerhalen(lees().g));
    else if (h === 'gaverder' && window.PH) oefen(PH.gaVerder(T.groepen.map(g => g.id), lees().g));
    else menu();
    doos.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.addEventListener('hashchange', route);
  route();
})();
