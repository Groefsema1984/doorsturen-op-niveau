// Regels voor echte reviews op op-niveau.nl. Gebruikt door tools/reviewscheck.mjs (CI) en tools/reviewscheck-test.mjs.
// Uitgangspunt: we tonen nooit een naam. Elke review staat als "Een ouder". In de tekst mag "mijn kind/zoon/dochter",
// maar niets waaraan een kind, gezin of school te herkennen is.
export const BRONNEN = ['Google Play', 'App Store', 'e-mail'];
export const VELDEN = ['tekst', 'sterren', 'bron', 'maand', 'toestemming', 'nagekeken'];
// Woorden met een hoofdletter midden in een zin die wel mogen (onze eigen namen en bekende apparaten/winkels).
const TOEGESTAAN = ['Op Niveau', 'Rekenen', 'Taal', 'Topo', 'Typen', 'Engels', 'Begrijpend Lezen', 'Geschiedenis',
  'Natuur', 'Techniek', 'Verkeer', 'Burgerschap', 'Compleet', 'Slimme Start', 'Instaptoets', 'Google Play', 'App Store',
  'Google', 'Apple', 'iPad', 'iPhone', 'Android', 'Chromebook', 'Nederland', 'Nederlands', 'Cito', 'Ik', 'Wij', 'We'];
const GETALWOORD = '(een|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien)';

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
  if (/\+\s?\d|\d[\d\s().-]{5,}\d/.test(t)) f.push('tekst bevat een (telefoon)nummer');
  if (/\b\d{4}\s?[a-z]{2}\b/i.test(t)) f.push('tekst bevat een postcode');
  if (/(straat|weg|laan|plein|singel|gracht|kade|dijk|hof|pad)\s+\d/i.test(t)) f.push('tekst bevat een adres');
  if (/\b(groep|klas)\b/i.test(t) && /(school|juf\b|meester\b|leerkracht|docent)/i.test(t)) f.push('noemt groep en school: kind kan herkenbaar worden');
  if (new RegExp('\\b(\\d+|' + GETALWOORD + ')[\\s-]*(jaar|jarig|jarige)\\b', 'i').test(t)) f.push('tekst noemt een leeftijd');
  if (/\b(familie|fam\.|gezin)\s+[A-Za-zÀ-ÿ]/.test(t) && /\b(familie|fam\.|gezin)\s+(van\s+)?[A-ZÀ-Ý]/.test(t)) f.push('tekst noemt een familienaam');
  // Hoofdletterwoord midden in een zin = mogelijk een naam, plaats of school.
  let rest = t; TOEGESTAAN.forEach(w => { rest = rest.split(w).join('') });
  const woorden = rest.match(/(?:^|[^.!?:\s"'“(])\s+([A-ZÀ-Ý][\wÀ-ÿ'-]*)/g) || [];
  const namen = woorden.map(w => w.trim().split(/\s+/).pop()).filter(w => /^[A-ZÀ-Ý]/.test(w));
  if (namen.length) f.push('hoofdletterwoord midden in een zin (naam, plaats of school?): ' + namen.join(', '));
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
