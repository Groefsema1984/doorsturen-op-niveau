// Prijzen voor op de website van Op Niveau. © 2026 Op Niveau
// LET OP: de server rekent zelf (RekenenopNiveau: platform/supabase/functions/_shared/regels.js).
// Staffel per kind (Sander 2-12): 1 programma €2,50/€20, 2 programma's €4/€35, Rekenen + Taal + Topo €5/€45.
'use strict';
const TARIEVEN = {
  proefDagen: 7,
  apps: { rekenen: 'Rekenen', taal: 'Taal', topo: 'Topo' },
  staffel: { maand: [0, 250, 400, 500], jaar: [0, 2000, 3500, 4500] },   // index = aantal programma's
  korting: [0, 0.20, 0.30, 0.40],          // 1e kind volle prijs, 2e 20%, 3e 30%, 4e 40%
  compleet: { jaar: 5000 },                // Rekenen + Taal + Topo + Typen, alleen per jaar, per kind (gezinskorting)
  typcursus: 3900,                         // Typen los: eenmalig voor het hele gezin, 2 jaar
};
const euro = c => '€' + (c / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
function prijsPerKind(apps, plan, t = TARIEVEN) {
  const n = new Set(apps.filter(a => t.apps[a])).size;
  return t.staffel[plan][Math.min(n, 3)];
}
function gezinsprijs(apps, plan, kinderen, t = TARIEVEN) {
  const compleet = plan === 'jaar' && apps.includes('typen') && Object.keys(t.apps).every(a => apps.includes(a));
  const n = Math.min(t.korting.length, Math.max(1, kinderen | 0)), basis = compleet ? t.compleet.jaar : prijsPerKind(apps, plan, t);
  const perKind = []; for (let i = 0; i < n; i++) perKind.push(Math.round(basis * (1 - t.korting[i])));
  return { perKind, totaal: perKind.reduce((a, b) => a + b, 0) };
}
if (typeof module !== 'undefined') module.exports = { TARIEVEN, prijsPerKind, gezinsprijs, euro };
