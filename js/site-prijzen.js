// Rekenhulp op prijzen.html. © 2026 Op Niveau
// Typen zit alleen in Compleet (alle vier, per jaar). Typen met minder apps = typcursus los, €39 eenmalig voor het hele gezin.
'use strict';
(function () {
  const f = document.getElementById('rekenhulp');
  if (!f) return;
  const uit = document.getElementById('uitkomst');
  const maand = f.querySelector('input[name=plan][value=maand]'), jaar = f.querySelector('input[name=plan][value=jaar]');
  const DRIE = Object.keys(TARIEVEN.apps);
  const vak = v => f.querySelector('input[name=app][value=' + v + ']');
  // Typen kan alleen los of in Compleet (alle vier). Zorg dat de vinkjes altijd een van die twee zijn.
  function regelTypen(e) {
    const ty = vak('typen'), d = e && e.target;
    if (!ty || !d || d.name !== 'app') return;
    const anderAan = DRIE.filter(a => vak(a).checked);
    if (d === ty && ty.checked && anderAan.length) { DRIE.forEach(a => { vak(a).checked = true; }); jaar.checked = true; }
    else if (d !== ty && ty.checked && !d.checked) ty.checked = false;   // app uit: geen Compleet meer
    else if (d !== ty && ty.checked && d.checked && anderAan.length < DRIE.length) ty.checked = false;   // Typen los + andere app: wordt gewoon een abonnement
  }
  function reken(e) {
    regelTypen(e);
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
      h += '<span class="on-label">Typcursus, eenmalig</span><span class="totaal on-cijfers">' + euro(TARIEVEN.typcursus) + '</span>' +
        '<p class="klein zacht">Eén keer betalen voor al uw kinderen, 2 jaar toegang. Geen abonnement.</p>';
      h += '<p class="klein zacht">Wilt u Rekenen, Taal en Topo erbij? Dan neemt u alle vier in Compleet, voor ' + euro(TARIEVEN.compleet.jaar) + ' per kind per jaar.</p><p><button type="button" class="on-knop" id="naarCompleet">Bereken Compleet</button></p>';
    }
    uit.innerHTML = h;
    const nc = document.getElementById('naarCompleet');
    if (nc) nc.onclick = () => { DRIE.forEach(a => { vak(a).checked = true; }); vak('typen').checked = true; jaar.checked = true; reken(); };
  }
  function regels(r) { return r.perKind.map((c, i) => '<li>' + (i + 1) + 'e kind: ' + euro(c) + (i ? ' (' + Math.round(TARIEVEN.korting[i] * 100) + '% korting)' : '') + '</li>').join(''); }
  f.addEventListener('change', reken);
  reken();
})();
