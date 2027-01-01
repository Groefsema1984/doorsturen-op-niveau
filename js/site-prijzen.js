// Rekenhulp op prijzen.html. © 2026 Op Niveau
// Twee keuzes: Compleet (alle vakken) of één vak. Typen los = typcursus, €39 eenmalig voor het hele gezin.
'use strict';
(function () {
  // prijstabel: één rij 'Eén vak' met een keuzemenu; de bedragen zijn knoppen naar het aanmelden met dat vak
  const tv = document.getElementById('tabelVak');
  if (tv) {
    const rij = document.getElementById('eenVakRij'), groep = document.getElementById('tabelVakGroep');
    const zet = () => {
      const o = tv.options[tv.selectedIndex], vak = tv.value;
      rij.dataset.vak = vak; groep.textContent = o.dataset.groep || '';
      for (const plan of ['maand', 'jaar']) {
        const a = document.getElementById(plan === 'maand' ? 'tabelVakMaand' : 'tabelVakJaar');
        a.href = 'account.html?aanmelden=1&pakket=' + vak + '&plan=' + plan;
        a.textContent = euro(TARIEVEN.eenVak[plan]);
        a.setAttribute('aria-label', 'Alleen ' + o.textContent + ', ' + euro(TARIEVEN.eenVak[plan]) + ' per ' + plan + ': aanmelden');
      }
    };
    tv.addEventListener('change', zet); zet();
  }
  const f = document.getElementById('rekenhulp');
  if (!f) return;
  const uit = document.getElementById('uitkomst');
  const vakRij = document.getElementById('vakKeus');
  const waarde = naam => { const el = f.elements[naam]; return el ? el.value : undefined; };   // radio's en het keuzemenu Welk vak
  function zetAanmeldLink(keuze, plan, n) {
    const k = document.getElementById('rekenAanmelden'); if (!k) return;
    if (keuze === 'typen') { k.href = 'account.html?aanmelden=1&kopen=typen'; k.textContent = 'Typcursus kopen'; return; }
    k.href = 'account.html?aanmelden=1&pakket=' + keuze + '&plan=' + plan + '&n=' + n; k.textContent = 'Aanmelden: 7 dagen gratis';
  }
  function regels(r) { return r.perKind.map((c, i) => '<li>' + (i + 1) + 'e kind: ' + euro(c) + (i ? ' (' + Math.round(TARIEVEN.korting[i] * 100) + '% korting)' : '') + '</li>').join(''); }
  function reken() {
    const soort = waarde('soort'), plan = waarde('plan'), n = parseInt(waarde('kinderen'), 10);
    if (vakRij) vakRij.hidden = soort !== 'vak';
    for (const el of f.querySelectorAll('.alleenAbo')) el.hidden = soort === 'typen';
    const keuze = soort === 'vak' ? waarde('vak') : soort;
    zetAanmeldLink(keuze, plan, n);
    if (soort === 'typen') {
      uit.innerHTML = '<span class="on-label">Typcursus, eenmalig</span><span class="totaal on-cijfers">' + euro(TARIEVEN.typcursus) + '</span>' +
        '<p class="klein zacht">Eén keer betalen voor al uw kinderen, 2 jaar toegang. Geen abonnement. Bij Compleet zit Typen er al in.</p>';
      return;
    }
    const per = plan === 'jaar' ? 'per jaar' : 'per maand', r = gezinsprijs(keuze, plan, n);
    const uitleg = keuze === 'compleet'
      ? 'Alle vakken: Rekenen, Taal, Begrijpend Lezen, Engels, Topo, Typen, Natuur & Techniek, Geschiedenis, Verkeer en Burgerschap. Nieuwe vakken komen er vanzelf bij.'
      : (TARIEVEN.apps[keuze] ? 'Alleen ' + TARIEVEN.apps[keuze] + '. ' : '') + 'Wilt u meer dan één vak? Kies dan Compleet.';
    uit.innerHTML = '<span class="on-label">' + (keuze === 'compleet' ? 'Compleet, totaal ' : 'Totaal ') + per + '</span><span class="totaal on-cijfers">' + euro(r.totaal) + '</span>' +
      '<ul class="on-cijfers">' + regels(r) + '</ul><p class="klein zacht">' + uitleg + '</p>' +
      bespaartekst(keuze, plan, n, r) +
      '<p class="klein zacht">De eerste ' + TARIEVEN.proefDagen + ' dagen zijn gratis.</p>';
  }
  // per jaar: laat zien hoeveel goedkoper dat is dan twaalf keer per maand (zelfde kinderen, zelfde korting)
  function bespaartekst(keuze, plan, n, r) {
    const maand = gezinsprijs(keuze, 'maand', n).totaal, jaar = plan === 'jaar' ? r.totaal : gezinsprijs(keuze, 'jaar', n).totaal;
    const verschil = 12 * maand - jaar;
    if (verschil <= 0) return '';
    return plan === 'jaar'
      ? '<p class="bespaar klein">U bespaart ' + euro(verschil) + ' per jaar. Bij per maand is dat 12 × ' + euro(maand) + ' = ' + euro(12 * maand) + '.</p>'
      : '<p class="klein zacht">Tip: per jaar betaalt u ' + euro(jaar) + '. Dat is ' + euro(verschil) + ' minder dan 12 keer per maand.</p>';
  }
  f.addEventListener('change', reken);
  reken();
})();
