// Rekenhulp op prijzen.html. © 2026 Op Niveau
// Typen zit alleen in Compleet (alle vier, per jaar). Typen met minder apps = typcursus los, €39 eenmalig voor het hele gezin.
'use strict';
(function () {
  const f = document.getElementById('rekenhulp');
  if (!f) return;
  const uit = document.getElementById('uitkomst');
  const maand = f.querySelector('input[name=plan][value=maand]'), jaar = f.querySelector('input[name=plan][value=jaar]');
  const DRIE = Object.keys(TARIEVEN.apps);
  function reken(e) {
    let apps = [...f.querySelectorAll('input[name=app]:checked')].map(i => i.value);
    const alleVier = apps.includes('typen') && DRIE.every(a => apps.includes(a));
    // Compleet kan alleen per jaar
    if (maand) { maand.disabled = alleVier; maand.parentNode.classList.toggle('uit', alleVier); }
    if (alleVier && maand && maand.checked) jaar.checked = true;
    const plan = f.querySelector('input[name=plan]:checked').value;
    const n = parseInt(f.querySelector('input[name=kinderen]:checked').value, 10);
    const per = plan === 'jaar' ? 'per jaar' : 'per maand';
    if (!apps.length) { uit.innerHTML = '<p class="zacht">Kies een of meer apps.</p>'; return; }
    const typen = apps.includes('typen'), abo = apps.filter(a => TARIEVEN.apps[a]);
    if (alleVier) {
      const r = gezinsprijs(apps, 'jaar', n);
      uit.innerHTML = '<span class="on-label">Compleet, totaal per jaar</span><span class="totaal on-cijfers">' + euro(r.totaal) + '</span>' +
        '<ul class="on-cijfers">' + regels(r) + '</ul>' +
        '<p class="klein zacht">Rekenen, Taal, Topo en Typen. Compleet kan alleen per jaar. Typen gaat open na de bedenktijd van 14 dagen; de andere apps kunt u meteen gebruiken.</p>' +
        '<p class="klein zacht">De eerste ' + TARIEVEN.proefDagen + ' dagen zijn gratis.</p>';
      return;
    }
    let h = '';
    if (abo.length) {
      const r = gezinsprijs(abo, plan, n);
      const combi = abo.length > 1 ? '<p class="klein zacht">' + (abo.length === 3 ? 'Alle drie' : 'Twee apps') + ': staffelkorting verwerkt.</p>' : '';
      h += '<span class="on-label">Totaal ' + per + '</span><span class="totaal on-cijfers">' + euro(r.totaal) + '</span>' +
        '<ul class="on-cijfers">' + regels(r) + '</ul>' + combi + '<p class="klein zacht">De eerste ' + TARIEVEN.proefDagen + ' dagen zijn gratis.</p>';
    }
    if (typen) {
      h += (abo.length ? '<hr>' : '') + '<span class="on-label">Typcursus, eenmalig</span><span class="totaal on-cijfers">' + euro(TARIEVEN.typcursus) + '</span>' +
        '<p class="klein zacht">Eén keer betalen voor al uw kinderen, 2 jaar toegang. Geen abonnement.</p>';
      if (abo.length < 3) h += '<p class="klein zacht">Tip: neem alle vier per jaar. Dan heeft u Compleet voor ' + euro(TARIEVEN.compleet.jaar) + ' per kind per jaar.</p>';
      else h += '<p class="klein zacht">Tip: kies "Per jaar". Dan heeft u Compleet voor ' + euro(TARIEVEN.compleet.jaar) + ' per kind per jaar, met Typen erbij.</p>';
    }
    uit.innerHTML = h;
  }
  function regels(r) { return r.perKind.map((c, i) => '<li>' + (i + 1) + 'e kind: ' + euro(c) + (i ? ' (' + Math.round(TARIEVEN.korting[i] * 100) + '% korting)' : '') + '</li>').join(''); }
  f.addEventListener('change', reken);
  reken();
})();
