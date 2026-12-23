// Controleert js/reviews-data.js: alleen echte reviews met toestemming, voornaam of geen naam, niets over een kind.
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/reviews-data.js', import.meta.url), 'utf8');
const c = {}; vm.createContext(c); vm.runInContext(src + ';globalThis.R=OP_NIVEAU_REVIEWS;', c);
const fouten = [], BRONNEN = ['Google Play', 'App Store', 'e-mail'];
const VELDEN = ['tekst', 'naam', 'sterren', 'bron', 'maand', 'toestemming', 'zonderKindgegevens'];
c.R.forEach((r, i) => {
  const w = m => fouten.push(`review ${i + 1}: ${m}`);
  Object.keys(r).forEach(k => { if (!VELDEN.includes(k)) w('onbekend veld ' + k) });
  if (r.toestemming !== true) w('geen toestemming');
  if (r.zonderKindgegevens !== true) w('niet nagekeken op gegevens van een kind');
  if (typeof r.tekst !== 'string' || r.tekst.trim().length < 10 || r.tekst.length > 400) w('tekst ontbreekt of is te lang (max 400)');
  if (!BRONNEN.includes(r.bron)) w('onbekende bron ' + r.bron);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(r.maand || '')) w('maand moet jjjj-mm zijn');
  if (!(r.naam === '' || /^[A-ZÀ-Ý][a-zà-ÿ]+$/.test(r.naam || '-'))) w('naam moet één voornaam zijn of leeg');
  if (r.sterren != null && !(Number.isInteger(r.sterren) && r.sterren >= 1 && r.sterren <= 5)) w('sterren 1-5');
  if (/(@|https?:|www\.|\b\d{4}\s?[A-Z]{2}\b|\b06[\s-]?\d{8}\b)/.test(r.tekst || '')) w('tekst bevat een adres, link of nummer');
  if (/\b(groep|klas)\s+\d\b.*\b(school|basisschool)\b/i.test(r.tekst || '')) w('noemt groep en school samen: controleer of het kind herkenbaar is');
});
if (fouten.length) { console.error(fouten.join('\n')); process.exit(1) }
console.log(`reviewscheck: ${c.R.length} reviews in orde` + (c.R.length ? '' : ' (blok verborgen)'));
