/* Pabo op Niveau: demo van het groepsoverzicht voor opleidingen.
   ALLE GEGEVENS ZIJN VERZONNEN en worden hier in de browser gemaakt (vaste startwaarde, dus elke keer hetzelfde).
   Er wordt niets opgehaald of opgeslagen. De demo rekent precies zoals de server en tekent met dezelfde code als het
   echte overzicht (window.POVZ uit overzicht/overzicht.js): alleen afgeronde totalen, per toets pas vanaf 10 studenten. */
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
      const aanleg = (r() - .5) * 44, s = { toets: {}, week: r() < .68 };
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

  // Zelfde rekenregels als de server (paboOverzichtVan), zonder de ruis: afgeronde totalen, per toets pas vanaf 10
  // studenten, de verdeling over niveaus pas vanaf 20.
  const tien = x => Math.round(x / 10) * 10, twintig = x => Math.round(x / 20) * 20, T = { rekentoets: 'rwt', aardrijkskunde: 'ak', geschiedenis: 'gs', 'natuur-en-techniek': 'nt' };
  function overzicht(g, st) {
    const genoeg = n => n >= 10;
    const toetsen = TOETSEN.map(t => {
      const r = st.filter(s => s.toets[t.id]).map(s => s.toets[t.id]), n = r.length;
      if (!genoeg(n)) return { toets: T[t.id], genoeg: false };
      const cirkels = [0, 1, 2, 3].map(k => { const niv = [0, 0, 0]; r.forEach(x => niv[x.sc[k] >= 80 ? 2 : x.sc[k] >= 50 ? 1 : 0]++); const c = { gem: tien(gem(r.map(x => x.sc[k]))) }; if (n >= 20) c.pct = niv.map(x => twintig(100 * x / n)); return c; });
      return { toets: T[t.id], genoeg: true, n: Math.floor(n / 5) * 5, cirkels, groen: twintig(100 * r.filter(x => gem(x.sc) >= 80).length / n), proef: Math.round(2 * r.reduce((a, x) => a + x.proef, 0) / n) / 2 };
    });
    const recent = st.filter(s => s.week).length;
    return { opleiding: 'Pabo Voorbeeld (demo)', groep: g.naam, min: 10, studenten: genoeg(st.length) ? Math.floor(st.length / 5) * 5 : null,
      actief: !genoeg(st.length) ? null : recent < 5 ? 'minder dan 5' : Math.floor(recent / 5) * 5, toetsen };
  }

  function toon(gid) {
    const g = GROEPEN.find(x => x.id === gid) || GROEPEN[0];
    if (window.POVZ) window.POVZ.toon(overzicht(g, maakGroep(g)), el);
    document.querySelectorAll('[data-groep]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.groep === g.id)));
  }

  const keus = document.getElementById('demo-groepen');
  if (keus) {
    keus.innerHTML = GROEPEN.map(g => `<button type="button" class="on-knop on-knop-rand" data-groep="${g.id}" aria-pressed="false">${esc(g.naam)} (${g.n})</button>`).join('');
    keus.addEventListener('click', e => { const b = e.target.closest('[data-groep]'); if (b) toon(b.dataset.groep); });
  }
  toon('v1');
})();
