// Rekenhulp op prijzen.html. © 2026 Op Niveau
// Twee keuzes: Compleet (alle vakken) of één vak. Typen los = typcursus, €39 eenmalig voor het hele gezin.
'use strict';
(function () {
  const f = document.getElementById('rekenhulp');
  if (!f) return;
  const uit = document.getElementById('uitkomst');
  const vakRij = document.getElementById('vakKeus');
  const waarde = naam => (f.querySelector('input[name=' + naam + ']:checked') || {}).value;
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
      ? 'Alle vakken: Rekenen, Taal, Topo, Engels, Begrijpend Lezen en Typen. Nieuwe vakken komen er vanzelf bij.'
      : 'Alleen ' + TARIEVEN.apps[keuze] + '. Wilt u meer dan één vak? Kies dan Compleet.';
    uit.innerHTML = '<span class="on-label">' + (keuze === 'compleet' ? 'Compleet, totaal ' : 'Totaal ') + per + '</span><span class="totaal on-cijfers">' + euro(r.totaal) + '</span>' +
      '<ul class="on-cijfers">' + regels(r) + '</ul><p class="klein zacht">' + uitleg + '</p>' +
      '<p class="klein zacht">De eerste ' + TARIEVEN.proefDagen + ' dagen zijn gratis.</p>';
  }
  f.addEventListener('change', reken);
  reken();
})();
