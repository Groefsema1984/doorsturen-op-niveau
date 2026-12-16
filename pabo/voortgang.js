/* Pabo op Niveau: Mijn voortgang. Eén overzicht over de rekentoets en de drie toelatingstoetsen.
   Leest alleen wat op dit apparaat staat (localStorage). Er gaat niets naar een server. */
(function () {
  'use strict';
  const doos = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const lees = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const laad = src => new Promise((ok, nee) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = nee; document.body.appendChild(s); });
  const TOETSEN = [
    { id: 'rekentoets', naam: 'Reken- en wiskundetoets', sleutel: 'pabo-rwt-v1', veld: 'et', min: 4, data: '../rwt-vragen.js?v=6' },
    { id: 'aardrijkskunde', naam: 'Toelatingstoets aardrijkskunde', sleutel: 'pabo-ak-v1', veld: 'g', min: 5, data: '../tt-aardrijkskunde.js?v=11' },
    { id: 'geschiedenis', naam: 'Toelatingstoets geschiedenis', sleutel: 'pabo-gs-v1', veld: 'g', min: 5, data: '../tt-geschiedenis.js?v=11' },
    { id: 'natuur-en-techniek', naam: 'Toelatingstoets natuur en techniek', sleutel: 'pabo-nt-v1', veld: 'g', min: 5, data: '../tt-natuur-en-techniek.js?v=11' }
  ];
  const datum = v => { const [j, m, d] = v.split('-').map(Number); return new Date(j, m - 1, d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }); };
  function status(e, min) {
    if (!e || !e.laatste || !e.laatste.length) return '';
    const p = e.laatste.reduce((s, x) => s + x, 0) / e.laatste.length;
    if (e.laatste.length >= min && p >= .8) return 'groen';
    return p >= .5 ? 'oranje' : 'rood';
  }
  async function namen(t) {
    try {
      await laad(t.data);
      if (t.id === 'rekentoets') return window.RWT.lijst().map(g => ({ id: g.id, naam: g.naam }));
      const T = window.TT; return T.groepen.map(g => ({ id: g.id, naam: g.naam }));
    } catch (e) { return null; }
  }
  function kaart(t, lijst) {
    const d = lees(t.sleutel), per = (d && d[t.veld]) || {};
    const onderdelen = lijst || Object.keys(per).map(id => ({ id, naam: '' }));
    const tel = { groen: 0, oranje: 0, rood: 0, '': 0 };
    onderdelen.forEach(o => tel[status(per[o.id], t.min)]++);
    const geoefend = onderdelen.length - tel[''];
    const nu = window.PH ? PH.teHerhalen(per) : [];
    const rij = o => {
      const e = per[o.id], s = status(e, t.min);
      const wanneer = e && e.herhaal && PH.alles ? (nu.includes(o.id) ? '<b>vandaag herhalen</b>' : 'herhalen op ' + datum(e.herhaal)) : (e ? '' : 'nog niet geoefend');
      return `<li><span><i class="p-stip ${s}"></i>${esc(o.id)} ${esc(o.naam)}</span><small>${wanneer}</small></li>`;
    };
    return `<div class="p-kaart p-vg">
      <div class="p-vg-kop"><h2>${esc(t.naam)}</h2><a href="../${t.id}/">Naar de toets</a></div>
      ${d && d.instap ? `<p>Instaptoets: <b>${Math.round(d.instap.totaal * 100)}% goed</b> (${datum(d.instap.datum)}).</p>` : `<p class="zacht">Nog geen instaptoets gedaan. <a href="../${t.id}/#instap">Begin met de instaptoets</a>.</p>`}
      <div class="p-vg-balk" role="img" aria-label="${tel.groen} op niveau, ${tel.oranje} bijna, ${tel.rood} nog oefenen, ${tel['']} nog niet geoefend, van ${onderdelen.length} onderdelen">
        ${['groen', 'oranje', 'rood', ''].map(k => tel[k] ? `<span class="${k || 'leeg'}" data-n="${tel[k]}"></span>` : '').join('')}
      </div>
      <p class="p-vg-tel"><span><i class="p-stip groen"></i>${tel.groen} op niveau</span><span><i class="p-stip oranje"></i>${tel.oranje} bijna</span><span><i class="p-stip rood"></i>${tel.rood} nog oefenen</span><span><i class="p-stip"></i>${tel['']} nog niet geoefend</span></p>
      ${nu.length && PH.alles ? `<p><a class="on-knop on-knop-actie" href="../${t.id}/#herhaal">Herhaal vandaag ${nu.length} ${nu.length === 1 ? 'onderdeel' : 'onderdelen'}</a></p>` : geoefend ? '<p class="zacht">Vandaag niets te herhalen.</p>' : ''}
      ${geoefend ? `<details><summary>Alle onderdelen (${geoefend} van ${onderdelen.length} geoefend)</summary><ul class="p-vg-lijst">${onderdelen.map(rij).join('')}</ul></details>` : ''}
    </div>`;
  }
  async function toon() {
    const lijsten = [];
    for (const t of TOETSEN) lijsten.push(await namen(t));
    const totaalNu = !(window.PH && PH.alles) ? 0 : TOETSEN.reduce((n, t) => { const d = lees(t.sleutel); return n + (window.PH && d ? PH.teHerhalen(d[t.veld]).length : 0); }, 0);
    const iets = TOETSEN.some(t => lees(t.sleutel));
    doos.innerHTML = `<div class="p-kaart p-vg-top">
        <h2>${totaalNu ? `Vandaag ${totaalNu} ${totaalNu === 1 ? 'onderdeel' : 'onderdelen'} herhalen` : iets ? (PH.alles ? 'Je bent bij met herhalen' : 'Je uitslagen op een rij') : 'Nog niets gedaan op dit apparaat'}</h2>
        <p>${iets && !PH.alles ? 'Hier zie je per toets je uitslag van de instaptoets. Oefenen met herhalen komt binnenkort beschikbaar met volledige toegang.' : iets ? 'Wat fout ging, komt morgen terug. Wat goed gaat, komt steeds later terug: na 1, 3, 7 en 14 dagen. Zo onthoud je het tot de toets.' : 'Begin met een gratis instaptoets. Daarna zie je hier per toets waar je staat en wat je vandaag kunt herhalen.'}</p>
      </div>
      ${TOETSEN.map((t, i) => kaart(t, lijsten[i])).join('')}
      <p class="p-voet">Dit zijn oefenscores op basis van eigen opgaven van Op Niveau. Ze voorspellen je uitslag op de echte toets niet. Je voortgang staat alleen op dit apparaat; we vragen geen naam en geen e-mailadres.</p>`;
  }
  toon().then(() => document.querySelectorAll('.p-vg-balk span').forEach(b => { b.style.flex = b.dataset.n; }));
})();
