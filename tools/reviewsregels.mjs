// Regels voor echte reviews op op-niveau.nl. Gebruikt door tools/reviewscheck.mjs (CI) en tools/reviewscheck-test.mjs.
// Uitgangspunt: we tonen nooit een naam. Elke review staat als "Een ouder". In de tekst mag "mijn kind/zoon/dochter",
// maar niets waaraan een kind, gezin of school te herkennen is.
export const BRONNEN = ['Google Play', 'App Store', 'e-mail'];
export const VELDEN = ['tekst', 'sterren', 'bron', 'maand', 'toestemming', 'nagekeken'];
// De check is een vangnet voor grove dingen (nummers, adressen, links, leeftijd, groep + school).
// Namen van kinderen, plaatsen en scholen vangt hij NIET betrouwbaar: daarvoor is het vinkje nagekeken: true
// van een mens verplicht (keuring Onderwijskwaliteit 23-12, r2).
const GETALWOORD = '(twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien)';
const KINDWOORD = '(kind|kindje|zoon|zoontje|dochter|dochtertje|meisje|jongen|broer|zus)';
const SCHOOLWOORD = /(school|\b(obs|cbs|rkbs|pcbs|ibs|kbs|sbo|juf|meester|leerkracht|docent|mentor)\b)/i;

export function maandGeldig(m, nu = new Date()) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m || '')) return false;
  const [j, mm] = m.split('-').map(Number);
  return j >= 2026 && (j * 12 + mm) <= (nu.getUTCFullYear() * 12 + nu.getUTCMonth() + 1);
}

export function controleerReview(r, nu = new Date()) {
  const f = [];
  if (!r || typeof r !== 'object') return ['geen review'];
  Object.keys(r).forEach(k => { if (!VELDEN.includes(k)) f.push('onbekend veld ' + k + (k === 'naam' ? ' (we tonen nooit een naam)' : '')) });
  if (r.toestemming !== true) f.push('geen toestemming (moet true zijn)');
  if (r.nagekeken !== true) f.push('niet met de hand nagekeken (nagekeken: true)');
  if (!BRONNEN.includes(r.bron)) f.push('onbekende bron');
  if (!maandGeldig(r.maand, nu)) f.push('maand moet jjjj-mm zijn, niet in de toekomst');
  if (r.sterren != null && !(Number.isInteger(r.sterren) && r.sterren >= 1 && r.sterren <= 5)) f.push('sterren 1 tot 5');
  const t = typeof r.tekst === 'string' ? r.tekst : '';
  if (t.trim().length < 10 || t.length > 400) f.push('tekst 10 tot 400 tekens');
  if (/[<>{}]/.test(t)) f.push('tekst bevat code');
  if (/@|https?:|www\.|\b[a-z0-9-]+\.(nl|com|be|org|net|eu|info|io|app|de)\b/i.test(t)) f.push('tekst bevat een adres of link');
  if (/\+\s?\d|\d(?:[\s().-]?\d){8,}/.test(t)) f.push('tekst bevat een (telefoon)nummer');
  if (/apenstaartje|\b(insta|instagram|tiktok|facebook|fb|snapchat)\s*[:@]/i.test(t)) f.push('tekst bevat een account of verhuld adres');
  if (/\b[1-9]\d{3}\s?[A-Z]{2}\b|\b[1-9]\d{3}[a-z]{2}\b/.test(t)) f.push('tekst bevat een postcode');
  if (/(straat|laan|plein|singel|gracht|kade|steeg|dreef)\s+\d/i.test(t)) f.push('tekst bevat een adres');
  const groep = /\b(groep|klas)\b|\b(in|zit)\s+[1-8]\s?[a-d]\b/i;
  if (/\b(in|zit)\s+[1-8]\s?[a-d]\b/i.test(t)) f.push('tekst noemt een klas (zoals 5b)');
  if (groep.test(t) && SCHOOLWOORD.test(t)) f.push('noemt groep en school: kind kan herkenbaar worden');
  if (/\b(obs|cbs|rkbs|pcbs|ibs|kbs|sbo)\b/i.test(t)) f.push('tekst noemt een school');
  if (new RegExp('\\b(\\d{1,2}|' + GETALWOORD + ')[\\s-]*(jaar|jarig|jarige)\\b', 'i').test(t) ||
      new RegExp('\\b' + KINDWOORD + '\\s+(van\\s+)?(\\(\\s*\\d{1,2}\\s*\\)|\\d{1,2}\\b|' + GETALWOORD + '\\b)', 'i').test(t)) f.push('tekst noemt een leeftijd');
  return f;
}

export function controleerLijst(lijst, nu = new Date()) {
  const fouten = [], gezien = new Set();
  lijst.forEach((r, i) => {
    controleerReview(r, nu).forEach(m => fouten.push(`review ${i + 1}: ${m}`));
    const k = (r && r.tekst || '').trim().toLowerCase();
    if (gezien.has(k)) fouten.push(`review ${i + 1}: staat er twee keer in`); gezien.add(k);
  });
  return fouten;
}
