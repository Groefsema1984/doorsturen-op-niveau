// Rekenhulp op prijzen.html. © 2026 Op Niveau
// Typen zit alleen in Compleet (alle apps, per jaar). Typen met minder apps = typcursus los, €39 eenmalig voor het hele gezin.
'use strict';
(function () {
  const f = document.getElementById('rekenhulp');
  if (!f) return;
  const uit = document.getElementById('uitkomst');
  const maand = f.querySelector('input[name=plan][value=maand]'), jaar = f.querySelector('input[name=plan][value=jaar]');
  const DRIE = Object.keys(TARIEVEN.apps);
  const vak = v => f.querySelector('input[name=app][value=' + v + ']');
  // Typen kan alleen los of in Compleet (alle apps). Zorg dat de vinkjes altijd een van die twee zijn.
  function regelTypen(e) {
    const ty = vak('typen'), d = e && e.target;
    if (!ty || !d || d.name !== 'app') return;
    const anderAan = DRIE.filter(a => vak(a).checked);
    if (d === ty && ty.checked && anderAan.length) { DRIE.forEach(a => { vak(a).checked = true; }); jaar.checked = true; }
    else if (d !== ty && ty.checked && !d.checked) ty.checked = false;   // app uit: geen Compleet meer
    else if (d !== ty && ty.checked && d.checked && anderAan.length < DRIE.length) ty.checked = false;   // Typen los + andere app: wordt gewoon een abonnement
  }
  // de knop Aanmelden geeft de keuze uit de rekenhulp mee (zelfde pakketten als het portaal)
  function zetAanmeldLink(apps, plan, n) {
    const k = document.getElementById('rekenAanmelden'); if (!k) return;
    const abo = apps.filter(a => TARIEVEN.apps[a]);
    let url = 'account.html?aanmelden=1', tekst = 'Aanmelden: 7 dagen gratis';
    if (apps.includes('typen') && abo.length === DRIE.length) url += '&pakket=compleet&plan=jaar&n=' + n;
    else if (apps.includes('typen')) { url = 'account.html?aanmelden=1&kopen=typen'; tekst = 'Typcursus kopen'; }
    else if (abo.length) {
      const r = abo.includes('rekenen'), t = abo.includes('taal');
      const pakket = r && t ? 'combi' : r ? 'rekenen' : t ? 'taal' : abo[0];
      const extra = abo.filter(a => a !== pakket && !(pakket === 'combi' && (a === 'rekenen' || a === 'taal')));
      url += '&pakket=' + pakket + '&plan=' + plan + '&n=' + n + (extra.length ? '&extra=' + extra.join(',') : '');
    }
    k.href = url; k.textContent = tekst;
  }
  function reken(e) {
    regelTypen(e);
    { const a0 = [...f.querySelectorAll('input[name=app]:checked')].map(i => i.value);
      const pl = f.querySelector('input[name=plan]:checked').value, n0 = parseInt(f.querySelector('input[name=kinderen]:checked').value, 10);
      zetAanmeldLink(a0, a0.includes('typen') && DRIE.every(a => a0.includes(a)) ? 'jaar' : pl, n0); }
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
        '<p class="klein zacht">Rekenen, Taal, Topo, Engels, Begrijpend Lezen en Typen. Compleet kan alleen per jaar. Alle zes de apps, ook Typen, kunt u meteen gebruiken.</p>' +
        '<p class="klein zacht">De eerste ' + TARIEVEN.proefDagen + ' dagen zijn gratis.</p>';
      return;
    }
    let h = '';
    if (abo.length) {
      const r = gezinsprijs(abo, plan, n);
      const combi = abo.length > 1 ? '<p class="klein zacht">' + (['', '', 'Twee apps', 'Drie apps', 'Vier apps', 'Alle vijf'][abo.length] || abo.length + ' apps') + ': staffelkorting verwerkt.</p>' : '';
      h += '<span class="on-label">Totaal ' + per + '</span><span class="totaal on-cijfers">' + euro(r.totaal) + '</span>' +
        '<ul class="on-cijfers">' + regels(r) + '</ul>' + combi + '<p class="klein zacht">De eerste ' + TARIEVEN.proefDagen + ' dagen zijn gratis.</p>';
    }
    if (typen) {
      h += '<span class="on-label">Typcursus, eenmalig</span><span class="totaal on-cijfers">' + euro(TARIEVEN.typcursus) + '</span>' +
        '<p class="klein zacht">Eén keer betalen voor al uw kinderen, 2 jaar toegang. Geen abonnement.</p>';
      h += '<p class="klein zacht">Wilt u de andere apps erbij? Dan neemt u alles in Compleet, voor ' + euro(TARIEVEN.compleet.jaar) + ' per kind per jaar.</p><p><button type="button" class="on-knop" id="naarCompleet">Bereken Compleet</button></p>';
    }
    uit.innerHTML = h;
    const nc = document.getElementById('naarCompleet');
    if (nc) nc.onclick = () => { DRIE.forEach(a => { vak(a).checked = true; }); vak('typen').checked = true; jaar.checked = true; reken(); };
  }
  function regels(r) { return r.perKind.map((c, i) => '<li>' + (i + 1) + 'e kind: ' + euro(c) + (i ? ' (' + Math.round(TARIEVEN.korting[i] * 100) + '% korting)' : '') + '</li>').join(''); }
  f.addEventListener('change', reken);
  reken();
})();
