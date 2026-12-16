/* Pabo op Niveau: demo van het groepsoverzicht voor opleidingen.
   ALLE GEGEVENS ZIJN VERZONNEN en worden hier in de browser gemaakt (vaste startwaarde, dus elke keer hetzelfde).
   Er wordt niets opgehaald of opgeslagen. Studenten staan er alleen als code in, nooit met naam of e-mail.
   Gebruikt PH.ring en PH.CIRKELS uit herhaal.js, zodat de cirkels gelijk zijn aan Mijn dashboard van de student. */
(function () {
  const PH = window.PH, el = document.getElementById('demo');
  if (!PH || !el) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const gem = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
  // Vaste "toevalsgenerator", zodat de demo er altijd hetzelfde uitziet.
  const rng = zaad => () => { zaad = (zaad * 1664525 + 1013904223) % 4294967296; return zaad / 4294967296; };

  const TOETSEN = [
    { id: 'rekentoets', naam: 'Rekentoets (RWT)', kort: 'RWT' },
    { id: 'aardrijkskunde', naam: 'Aardrijkskunde', kort: 'AK' },
    { id: 'geschiedenis', naam: 'Geschiedenis', kort: 'GS' },
    { id: 'natuur-en-techniek', naam: 'Natuur en techniek', kort: 'N&T' }
  ];
  // Basisniveau per cirkel (gemiddelde van de groep, in %); de demo maakt daar per student een spreiding omheen.
  const BASIS = {
    rekentoets: [72, 48, 55, 61], aardrijkskunde: [66, 58, 63, 44],
    geschiedenis: [60, 52, 41, 57], 'natuur-en-techniek': [64, 59, 38, 47]
  };
  // Onderdelen die in de demo bij "Extra aandacht" kunnen staan (naam zoals in de toetsgids).
  const AANDACHT = {
    rekentoets: [['B.4', 'Procenten berekenen en vergelijken'], ['B.8', 'Rekenen met breuken'], ['C.6', 'Omtrek, oppervlakte en inhoud'], ['B.2', 'Verhoudingstabellen gebruiken']],
    aardrijkskunde: [['B.7', 'Ontwikkelingslanden en wereldhandel'], ['B.3', 'Economische activiteiten'], ['A.2', 'Kaartvaardigheden']],
    geschiedenis: [['B.5', 'Tijd van ontdekkers en hervormers'], ['B.6', 'Tijd van regenten en vorsten'], ['A.3', 'Bronnen beoordelen']],
    'natuur-en-techniek': [['B.6', 'Stoffen en hun eigenschappen'], ['B.7', 'Energie en elektriciteit'], ['B.9', 'Krachten en bewegen']]
  };
  const GROEPEN = [
    { id: 'v1', naam: 'Voltijd jaar 1, groep A', n: 28, zaad: 11, plus: 0 },
    { id: 'v2', naam: 'Voltijd jaar 1, groep B', n: 26, zaad: 23, plus: -6 },
    { id: 'dt', naam: 'Deeltijd', n: 16, zaad: 37, plus: 5 },
    { id: 'zi', naam: 'Zij-instroom', n: 9, zaad: 53, plus: 9 }
  ];

  // Maak per student per toets vier scores (een per cirkel), plus of de instaptoets en proefexamens gedaan zijn.
  function maakGroep(g) {
    const r = rng(g.zaad), studenten = [];
    for (let i = 0; i < g.n; i++) {
      const aanleg = (r() - .5) * 44, s = { code: g.id.toUpperCase() + '-' + String(i + 1).padStart(2, '0'), toets: {}, week: r() < .68 };
      TOETSEN.forEach(t => {
        const begonnen = r() < (t.id === 'rekentoets' ? .96 : .82);
        if (!begonnen) { s.toets[t.id] = null; return; }
        const sc = BASIS[t.id].map(b => Math.round(Math.max(3, Math.min(100, b + g.plus + aanleg + (r() - .5) * 30))));
        s.toets[t.id] = { sc, proef: Math.floor(r() * (gem(sc) > 60 ? 5 : 3)) };
      });
      studenten.push(s);
    }
    return studenten;
  }

  const nivKleur = ['rood', 'oranje', 'groen'];

  function toetsKaart(t, studenten) {
    const actief = studenten.filter(s => s.toets[t.id]);
    const cirkels = PH.CIRKELS[t.id].map((c, k) => {
      const scores = actief.map(s => s.toets[t.id].sc[k]);
      const tel = [0, 0, 0]; scores.forEach(p => tel[PH.nivVanScore(p) - 1]++);
      const breed = tel.map(x => actief.length ? Math.round(100 * x / actief.length) : 0);
      return `<div class="p-ringvak">${PH.ring(gem(scores), c.naam)}<span class="p-ringnaam">${esc(c.naam)}</span>
        <span class="p-vg-balk p-od-balk" role="img" aria-label="${tel[0]} op niveau 1, ${tel[1]} op niveau 2, ${tel[2]} op niveau 3">${breed.map((b, j) => b ? `<span class="${nivKleur[j]} p-od-w${Math.round(b / 5) * 5}"></span>` : '').join('')}</span>
        <small class="p-od-tel">${tel[0]} · ${tel[1]} · ${tel[2]}</small></div>`;
    }).join('');
    const klaar = actief.filter(s => gem(s.toets[t.id].sc) >= 80).length;
    const proef = actief.reduce((x, s) => x + s.toets[t.id].proef, 0);
    return `<div class="p-kaart p-od-toets"><div class="p-vg-kop"><h3>${esc(t.naam)}</h3><small>${actief.length} van ${studenten.length} studenten begonnen</small></div>
      <div class="p-ringen">${cirkels}</div>
      <p class="p-vg-tel"><span><i class="p-stip groen"></i>Gemiddeld toetsklaar (groen): ${klaar}</span><span>Proefexamens gemaakt: ${proef}</span></p></div>`;
  }

  function aandacht(studenten) {
    const rijen = [];
    TOETSEN.forEach(t => {
      const actief = studenten.filter(s => s.toets[t.id]);
      PH.CIRKELS[t.id].forEach((c, k) => {
        const p = gem(actief.map(s => s.toets[t.id].sc[k]));
        const laag = actief.filter(s => s.toets[t.id].sc[k] < 50).length;
        rijen.push({ t, c, k, p, laag });
      });
    });
    rijen.sort((a, b) => a.p - b.p);
    return rijen.slice(0, 4).map((x, i) => {
      const ond = (AANDACHT[x.t.id] || [])[i % (AANDACHT[x.t.id] || [1]).length] || ['', ''];
      return `<li><span><b>${esc(x.t.kort)} · ${esc(x.c.naam)}</b><span class="p-od-sub">Zwakste onderdeel: ${esc(ond[0])} ${esc(ond[1])}. ${x.laag} studenten nog op niveau 1.</span></span><small>${x.p}%</small></li>`;
    }).join('');
  }

  function studentenTabel(studenten) {
    return `<div class="p-od-tabelwrap"><table class="p-od-tabel"><thead><tr><th scope="col">Code</th>${TOETSEN.map(t => `<th scope="col">${esc(t.kort)}</th>`).join('')}<th scope="col">Deze week actief</th></tr></thead><tbody>${studenten.map(s => {
      const cel = t => { const x = s.toets[t.id]; if (!x) return '<td class="p-od-leeg">nog niet</td>'; const p = gem(x.sc), n = PH.nivVanScore(p); return `<td><i class="p-stip ${nivKleur[n - 1]}"></i>${p}%</td>`; };
      const week = s.week;
      return `<tr><th scope="row">${esc(s.code)}</th>${TOETSEN.map(cel).join('')}<td>${week ? 'ja' : '<span class="p-od-leeg">nee</span>'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
  }

  function toon(gid) {
    const g = GROEPEN.find(x => x.id === gid) || GROEPEN[0], st = maakGroep(g);
    const instap = st.reduce((x, s) => x + TOETSEN.filter(t => s.toets[t.id]).length, 0);
    const rwtKlaar = st.filter(s => s.toets.rekentoets && gem(s.toets.rekentoets.sc) >= 80).length;
    const week = st.filter(s => s.week).length;
    el.innerHTML = `
      <div class="p-od-tegels">
        <div class="p-kaart"><b>${g.n}</b><span>studenten met een code</span></div>
        <div class="p-kaart"><b>${week}</b><span>deze week geoefend</span></div>
        <div class="p-kaart"><b>${instap}</b><span>instaptoetsen gemaakt</span></div>
        <div class="p-kaart"><b>${rwtKlaar}</b><span>gemiddeld groen op de RWT</span></div>
      </div>
      <h2 class="p-od-kop">Per toets</h2>
      <p class="p-od-uitleg">De cirkel is het gemiddelde van de groep, net als op Mijn dashboard van de student. Het balkje eronder telt de studenten per niveau (rood · oranje · groen).</p>
      <div class="p-vgd">${TOETSEN.map(t => toetsKaart(t, st)).join('')}</div>
      <h2 class="p-od-kop">Extra aandacht nodig</h2>
      <div class="p-kaart"><p class="p-od-uitleg">De vier onderdelen waar de groep het laagst scoort. Handig om in een werkcollege samen te bespreken.</p><ul class="p-vg-lijst">${aandacht(st)}</ul></div>
      <h2 class="p-od-kop">Studenten (alleen codes)</h2>
      <div class="p-kaart"><p class="p-od-uitleg">U ziet geen namen. Alleen de opleiding weet, op een eigen lijst, welke code bij welke student hoort.</p>${studentenTabel(st)}</div>`;
    document.querySelectorAll('[data-groep]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.groep === g.id)));
  }

  const keus = document.getElementById('demo-groepen');
  if (keus) {
    keus.innerHTML = GROEPEN.map(g => `<button type="button" class="on-knop on-knop-rand" data-groep="${g.id}" aria-pressed="false">${esc(g.naam)} (${g.n})</button>`).join('');
    keus.addEventListener('click', e => { const b = e.target.closest('[data-groep]'); if (b) toon(b.dataset.groep); });
  }
  toon('v1');
})();
