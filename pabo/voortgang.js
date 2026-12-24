/* Pabo op Niveau: Mijn dashboard. Vier kaders, één per onderdeel (rekentoets en de drie toelatingstoetsen), met vier cirkels die vollopen van rood (niveau 1)
   via oranje (niveau 2) naar groen (niveau 3, toetsklaar). Zie herhaal.js voor de berekening.
   Leest alleen wat op dit apparaat staat (localStorage). Alleen als de student zelf zijn echte uitslag deelt, gaat die
   anoniem naar de server (tellen.js). Doet de student mee met het groepsoverzicht van zijn opleiding (groep.js), dan
   stuurt groep.js per toets alleen een kleur (rood, oranje of groen), zonder naam en zonder scores. */
(function () {
  'use strict';
  const doos = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const lees = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const laad = src => new Promise((ok, nee) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = nee; document.body.appendChild(s); });
  const TOETSEN = [
    { id: 'rekentoets', naam: 'Rekentoets (RWT)', icoon: 'rekenen', tempo: true, n: 'Alle 37 eindtermen', proef: '55 opgaven in 2 uur', sleutel: 'pabo-rwt-v1', veld: 'et', data: '../rwt-vragen.js?v=12' },
    { id: 'aardrijkskunde', proef: '60 vragen in 120 minuten', naam: 'Aardrijkskunde', icoon: 'aardrijkskunde', sleutel: 'pabo-ak-v1', veld: 'g', data: '../tt-aardrijkskunde.js?v=14' },
    { id: 'geschiedenis', proef: '60 vragen in 120 minuten', naam: 'Geschiedenis', icoon: 'geschiedenis', sleutel: 'pabo-gs-v1', veld: 'g', data: '../tt-geschiedenis.js?v=14' },
    { id: 'natuur-en-techniek', proef: '60 vragen in 120 minuten', naam: 'Natuur en techniek', icoon: 'natuur', sleutel: 'pabo-nt-v1', veld: 'g', data: '../tt-natuur-en-techniek.js?v=12' }
  ];
  const datum = v => { if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return ''; const [j, m, d] = v.split('-').map(Number); return new Date(j, m - 1, d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }); };
  async function namen(t) {
    try {
      await laad(t.data);
      if (t.id === 'rekentoets') return Object.fromEntries(window.RWT.lijst().map(g => [g.id, g.naam]));
      return Object.fromEntries(window.TT.groepen.map(g => [g.id, g.naam]));
    } catch (e) { return {}; }
  }
  const GEG = {};
  const STAND = {};
  function kaart(t, nm) {
    const d = lees(t.sleutel) || {}, per = d[t.veld] || {}, open = PH.alles;
    const doms = PH.cirkels(t.id, nm), alle = doms.flatMap(x => x.ids.map(i => i.id));
    const tot = PH.gemiddeld(alle, per), nu = PH.teHerhalen(per).length;
    // voor het groepsoverzicht van de opleiding: groep.js maakt hier per toets alleen een kleur van (geen scores)
    STAND[t.id] = { cirkels: doms.map(x => PH.gemiddeld(x.ids.map(i => i.id), per)), instap: !!d.instap, proef: d.examens ? PH.EXAMENS.filter(k => d.examens[k]).length : 0 };
    // Studieplanner: de drie zwakste onderdelen (nog niet groen) staan in het plan.
    const zwak = d.instap ? doms.flatMap(x => x.ids).filter(i => PH.score(per[i.id]) < 80).sort((a, b) => PH.score(per[a.id]) - PH.score(per[b.id])).slice(0, 3).map(i => i.naam).filter(Boolean) : [];
    GEG[t.id] = { t, d, zwak };
    const ex = d.examens ? PH.EXAMENS.filter(k => d.examens[k]).map(k => `examen ${k}: ${Math.round(d.examens[k].p * 100)}%`) : [];
    let knop;
    if (!d.instap) knop = PH.instapMag() ? `<a class="on-knop on-knop-actie" href="../${t.id}/#instap">Start de instaptoets</a>` : `<a class="on-knop on-knop-rand" href="../toegang.html">Instaptoets met volledige toegang</a>`;
    else knop = open ? `<a class="on-knop on-knop-actie" href="../${t.id}/#${nu ? 'herhaal' : 'gaverder'}">${nu ? `Herhaal vandaag (${nu})` : 'Ga verder'}</a>` : '<a class="on-knop on-knop-actie" href="../toegang.html">Oefen verder</a>';
    const dicht = open ? '' : ' dicht', tegels = `<div class="p-tegels">
        <a class="p-tegel${dicht}" href="../${t.id}/#oefenen"><b>Kies zelf een onderwerp</b><span>${t.n || 'Alle onderdelen'}, op drie niveaus</span></a>
        ${t.tempo ? `<a class="p-tegel${dicht}" href="../${t.id}/#tempo"><b>Hoofdrekenen op tempo</b><span>10 sommen, 1 minuut per som</span></a>` : ''}
        <a class="p-tegel${dicht}" href="../${t.id}/#proef"><b>Vier proefexamens</b><span>${t.proef}, zoals de echte</span></a>
        ${open && d.instap ? `<a class="p-tegel" href="../${t.id}/#instap"><b>Instaptoets opnieuw</b><span>Zet je startniveau opnieuw</span></a>` : ''}
      </div>`;
    return `<div class="p-kaart" id="${t.id}" tabindex="-1">
      <div class="p-vgd-kop"><img src="../../huisstijl/logo/vak/${t.icoon}.svg" alt="" width="44" height="44"><h2>${esc(t.naam)}</h2><a href="../${t.id}/uitleg/">Hoe werkt het?</a></div>
      ${d.instap ? `<div class="p-vgd-tot">${PH.ring(tot, t.naam + ' totaal', true)}<div><b>Instaptoets: ${Math.round(d.instap.totaal * 100)}% goed</b><br><span class="zacht">${datum(d.instap.datum)}${ex.length ? ' · Proef' + ex.join(', ') : ''}</span><div class="p-knoppen">${knop}</div></div></div>` : '<div class="p-vgd-tot leeg"></div>'}
      ${PH.ringenOfSlot(doms, per, esc, !!d.instap, `../${t.id}/#instap`, '../toegang.html', `../${t.id}/`).replace(/<p class="p-ringuitleg">[\s\S]*?<\/p>/, '')}
      ${window.PL ? PL.html(t, d, zwak, esc) : ''}
      ${window.PTEL ? PTEL.html(t.id, d, esc) : ''}
      ${tegels}
    </div>`;
  }
  async function toon() {
    const nm = [];
    for (const t of TOETSEN) nm.push(await namen(t));
    const totaalNu = PH.alles ? TOETSEN.reduce((n, t) => { const d = lees(t.sleutel); return n + (d ? PH.teHerhalen(d[t.veld]).length : 0); }, 0) : 0;
    const iets = TOETSEN.some(t => lees(t.sleutel));
    doos.innerHTML = `<div class="p-kaart p-vg-top">
        <h2>${totaalNu ? `Vandaag ${totaalNu} ${totaalNu === 1 ? 'onderwerp' : 'onderwerpen'} herhalen` : 'Je voortgang per toets'}</h2>
        <p>${iets ? 'Elke cirkel loopt vol als je oefent. Tik op een cirkel om de onderwerpen te zien, en tik op een onderwerp om het meteen te oefenen.' : 'Doe eerst een instaptoets. Kies hieronder de rekentoets (RWT), aardrijkskunde, geschiedenis of natuur en techniek. Daarna zie je per onderdeel wat je niveau is.'}</p>
        <p class="p-ringuitleg"><span><i class="p-stip rood"></i>0 tot 50% beheersing: niveau 1, basis</span><span><i class="p-stip oranje"></i>50 tot 80% beheersing: niveau 2, toetsniveau</span><span><i class="p-stip groen"></i>80 tot 100% beheersing: niveau 3, toetsklaar</span></p>
      </div>
      <div class="p-vgd">${TOETSEN.map((t, i) => kaart(t, nm[i])).join('')}</div>
      ${window.PM ? PM.KAART : ''}
      ${window.PGROEP ? PGROEP.html(esc) : ''}
      <p class="p-voet">Dit zijn oefenscores op basis van eigen opgaven van Op Niveau. Ze voorspellen je uitslag op de echte toets niet. Je voortgang en je toetsdatum staan op dit apparaat; we vragen geen naam en geen e-mailadres.</p>`;
  }
  const naKaart = id => { const el = document.getElementById(id); if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } };
  const metPlanner = () => {
    if (window.PL) PL.koppel(doos, id => GEG[id], id => toon().then(metPlanner).then(() => naKaart(id)));
    if (window.PTEL) PTEL.koppel(doos);
    if (window.PGROEP) { PGROEP.koppel(doos, () => STAND, () => toon().then(metPlanner).then(() => naKaart('groep'))); PGROEP.stuur(STAND); }
    if (window.PM) {
      PM.koppel(doos);
      // Eén keer vragen om blijvende opslag, zodra er voortgang is (Firefox toont daarbij een vraag).
      try { if (iets() && !localStorage.getItem('pabo-persist')) { localStorage.setItem('pabo-persist', '1'); PM.bewaarVeilig(); } } catch (e) { /* privémodus */ }
    }
  };
  const iets = () => TOETSEN.some(t => lees(t.sleutel));
  // Binnengekomen met een meeneemlink (#mee=...)? Eerst vragen of de voortgang over mag.
  const ontvangen = () => window.PM ? PM.ontvang(doos, melding => toon().then(metPlanner).then(() => doos.insertAdjacentHTML('afterbegin', `<div class="p-kaart p-mee" role="status"><p><b>${esc(melding)}</b></p></div>`))) : Promise.resolve(false);
  window.addEventListener('hashchange', () => { if (/^#mee=/.test(location.hash)) ontvangen(); });
  toon().then(metPlanner).then(ontvangen).then(() => { const h = location.hash.slice(1), el = h && document.getElementById(h); if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } });
})();
