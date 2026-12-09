// Prijzen voor op de website van Op Niveau. © 2026 Op Niveau
// LET OP: de server rekent zelf (RekenenopNiveau: platform/supabase/functions/_shared/regels.js).
// Staffel per kind (Sander 2-12): 1 programma €3,95/€29, 2 programma's €5,95/€39, 3 €7,45/€44 (prijzen 4-12), 4 €8,95/€49 (Begrijpend Lezen erbij, Sander 8-12).
'use strict';
const TARIEVEN = {
  proefDagen: 7,
  apps: { rekenen: 'Rekenen', taal: 'Taal', topo: 'Topo', lezen: 'Begrijpend Lezen' },
  staffel: { maand: [0, 395, 595, 745, 895], jaar: [0, 2900, 3900, 4400, 4900] },   // index = aantal programma's
  korting: [0, 0.20, 0.30, 0.40],          // 1e kind volle prijs, 2e 20%, 3e 30%, 4e 40%
  compleet: { jaar: 4900 },                // Rekenen + Taal + Topo + Begrijpend Lezen + Typen, alleen per jaar, per kind (gezinskorting)
  typcursus: 3900,                         // Typen los: eenmalig voor het hele gezin, 2 jaar
};
const euro = c => '€' + (c / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
function prijsPerKind(apps, plan, t = TARIEVEN) {
  const n = new Set(apps.filter(a => t.apps[a])).size;
  return t.staffel[plan][Math.min(n, t.staffel[plan].length - 1)];
}
function gezinsprijs(apps, plan, kinderen, t = TARIEVEN) {
  const compleet = plan === 'jaar' && apps.includes('typen') && Object.keys(t.apps).every(a => apps.includes(a));
  const n = Math.min(t.korting.length, Math.max(1, kinderen | 0)), basis = compleet ? t.compleet.jaar : prijsPerKind(apps, plan, t);
  const perKind = []; for (let i = 0; i < n; i++) perKind.push(Math.round(basis * (1 - t.korting[i])));
  return { perKind, totaal: perKind.reduce((a, b) => a + b, 0) };
}
if (typeof module !== 'undefined') module.exports = { TARIEVEN, prijsPerKind, gezinsprijs, euro };
