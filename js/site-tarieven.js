// Prijzen voor op de website van Op Niveau. © 2026 Op Niveau
// LET OP: de server rekent zelf (RekenenopNiveau: platform/supabase/functions/_shared/regels.js).
// Compleet of één vak (Sander 9-12): Compleet €7,95/mnd of €49/jr (alle vakken, ook Typen en nieuwe vakken), één vak €3,95/€29. Typen los €39.
'use strict';
const TARIEVEN = {
  proefDagen: 7,
  apps: { rekenen: 'Rekenen', taal: 'Taal', topo: 'Topo', engels: 'Engels', lezen: 'Begrijpend Lezen', natuur: 'Natuur & Techniek', burgerschap: 'Burgerschap', geschiedenis: 'Geschiedenis', verkeer: 'Verkeer' },
  eenVak: { maand: 395, jaar: 2900 },      // één vak, per kind
  compleet: { maand: 795, jaar: 4900 },    // alle vakken, per kind
  korting: [0, 0.20, 0.30, 0.40],          // 1e kind volle prijs, 2e 20%, 3e 30%, 4e 40%
  typcursus: 3900,                         // Typen los: eenmalig voor het hele gezin, 2 jaar
};
const euro = c => '€' + (c / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
// keuze: 'compleet' of een vak (rekenen, taal, topo, engels, lezen)
function gezinsprijs(keuze, plan, kinderen, t = TARIEVEN) {
  const n = Math.min(t.korting.length, Math.max(1, kinderen | 0));
  const basis = keuze === 'compleet' ? t.compleet[plan] : t.eenVak[plan];
  const perKind = []; for (let i = 0; i < n; i++) perKind.push(Math.round(basis * (1 - t.korting[i])));
  return { perKind, totaal: perKind.reduce((a, b) => a + b, 0) };
}
if (typeof module !== 'undefined') module.exports = { TARIEVEN, gezinsprijs, euro };
