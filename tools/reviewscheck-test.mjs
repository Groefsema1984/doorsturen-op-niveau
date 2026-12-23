// Negatieve en positieve tests voor de reviewsregels (keuring Onderwijskwaliteit 23-12, reviews-pr203-23-12.tsv).
import { controleerReview, controleerLijst } from './reviewsregels.mjs';
const nu = new Date('2027-03-15T12:00:00Z');
const goed = { tekst: 'Mijn dochter oefent nu elke ochtend tien minuten en vraagt er zelf om.', sterren: 5, bron: 'Google Play', maand: '2027-01', toestemming: true, nagekeken: true };
const met = (x) => ({ ...goed, ...x });
const FOUT = [
  ['geen toestemming', met({ toestemming: false })],
  ['toestemming als tekst', met({ toestemming: 'ja' })],
  ['niet nagekeken', met({ nagekeken: undefined })],
  ['naamveld voornaam', met({ naam: 'Anne' })],
  ['naamveld achternaam', met({ naam: 'Jansen' })],
  ['naamveld plaats', met({ naam: 'Assen' })],
  ['onbekend veld foto', met({ foto: 'x.jpg' })],
  ['school bij naam en groep', met({ tekst: 'Op basisschool De Regenboog in groep 7 werkt het goed.' })],
  ['groep eerst, school daarna', met({ tekst: 'Mijn zoon zit in groep 7 en de school is blij.' })],
  ['groep als woord', met({ tekst: 'In groep acht van de school gebruiken ze het ook.' })],
  ['groep en school op twee regels', met({ tekst: 'Mijn kind zit in groep 6.\nDe juf vindt het ook goed.' })],
  ['klas en docent', met({ tekst: 'Mijn zoon zit in klas 2 en zijn docent raadde het aan.' })],
  ['zoon (8)', met({ tekst: 'Mijn zoon (8) oefent elke ochtend even.' })],
  ['kind van 8', met({ tekst: 'Ons kind van 8 vindt het heel leuk.' })],
  ['dochter van acht', met({ tekst: 'Mijn dochter van acht oefent elke dag.' })],
  ['klas 5b', met({ tekst: 'Mijn zoon zit in 5b en vindt het leuk.' })],
  ['obs', met({ tekst: 'Hij zit op obs de regenboog en oefent thuis.' })],
  ['groep en obs', met({ tekst: 'Mijn dochter zit in groep 6 van obs de wilgen.' })],
  ['juf bij naam en groep', met({ tekst: 'In groep 4 zei juf Ans dat het hielp.' })],
  ['insta-account', met({ tekst: 'Volg ons op insta: mamavanemma_oefent voor tips.' })],
  ['verhuld e-mailadres', met({ tekst: 'Mail emma punt jansen apenstaartje gmail punt com.' })],
  ['06 aan elkaar', met({ tekst: 'Bel me gerust op 0612345678 als je vragen hebt.' })],
  ['06 met spaties', met({ tekst: 'Bel me gerust op 06 12 34 56 78 als je vragen hebt.' })],
  ['06 met streepje', met({ tekst: 'Bel me gerust op 06-12345678 als je vragen hebt.' })],
  ['+31', met({ tekst: 'Bereikbaar op +31 6 12345678 voor vragen.' })],
  ['vast nummer', met({ tekst: 'Mijn nummer is 050-1234567, bel gerust.' })],
  ['postcode', met({ tekst: 'Wij wonen in 9401 AB en zijn erg tevreden.' })],
  ['postcode klein', met({ tekst: 'Wij wonen in 9401ab en zijn erg tevreden.' })],
  ['straat met nummer', met({ tekst: 'Kom maar langs op dorpsstraat 12 voor een demo.' })],
  ['e-mail', met({ tekst: 'Mail me op ouder@voorbeeld.nl voor tips.' })],
  ['https', met({ tekst: 'Zie mijn verhaal op https://voorbeeld.nl/blog hierover.' })],
  ['www', met({ tekst: 'Zie www.voorbeeld.nl voor mijn verhaal hierover.' })],
  ['domein zonder www', met({ tekst: 'Ik schreef erover op mijnblog.nl, een aanrader.' })],
  ['leeftijd in cijfers', met({ tekst: 'Mijn zoon van 8 jaar oefent elke dag.' })],
  ['leeftijd in woorden', met({ tekst: 'Mijn dochter van zeven jaar vindt het geweldig.' })],
  ['html', met({ tekst: 'Heel goed <b>echt</b> een aanrader voor iedereen.' })],
  ['te kort', met({ tekst: 'Top!' })],
  ['maand 13', met({ maand: '2027-13' })],
  ['maand in de toekomst', met({ maand: '2099-01' })],
  ['maand verkeerde vorm', met({ maand: 'januari 2027' })],
  ['0 sterren', met({ sterren: 0 })],
  ['6 sterren', met({ sterren: 6 })],
  ['onbekende bron', met({ bron: 'Facebook' })],
];
// Namen van kinderen, plaatsen en scholen vangt de check niet betrouwbaar: die controleert een mens (nagekeken: true).
// Ter documentatie, niet getest:
const MENS = [
  ['kindnaam in tekst', met({ tekst: 'Onze dochter Emma oefent elke dag met plezier.' })],
  ['familienaam', met({ tekst: 'Wij als familie Jansen zijn erg tevreden over de app.' })],
  ['plaats in tekst', met({ tekst: 'Hier in Assen gebruiken veel ouders het al.' })],
  ['school bij naam', met({ tekst: 'Onze zoon zit op De Regenboog en vindt het leuk.' })],
];
const GOED = [
  ['voorbeeld', goed],
  ['eigen namen mogen', met({ tekst: 'Rekenen en Taal op de iPad, en Slimme Start werkt echt. Ik raad Op Niveau aan.', sterren: 4, bron: 'App Store' })],
  ['een jaar', met({ tekst: 'We gebruiken het nu een jaar en mijn zoon rekent veel beter.' })],
  ['jaartal', met({ tekst: 'Sinds 2026 is oefenen thuis veel leuker geworden.' })],
  ['onderweg 10', met({ tekst: 'Mijn kind oefent onderweg 10 minuten in de auto.' })],
  ['Sinterklaas', met({ tekst: 'Rond Sinterklaas was het even druk, maar daarna weer elke dag.' })],
  ['Samsung', met({ tekst: 'Werkt ook goed op onze Samsung tablet.' })],
  ['emoji mag', met({ tekst: 'Superleuk 😍👍 mijn dochter wil elke dag.' })],
  ['minder positief mag', met({ tekst: 'Goede vragen, maar het koppelen van de tablet duurde even.', sterren: 3, bron: 'e-mail' })],
];
let mis = 0;
FOUT.forEach(([n, r]) => { if (!controleerReview(r, nu).length) { mis++; console.error('NIET GEWEIGERD: ' + n) } });
GOED.forEach(([n, r]) => { const f = controleerReview(r, nu); if (f.length) { mis++; console.error('TEN ONRECHTE GEWEIGERD: ' + n + ' -> ' + f.join('; ')) } });
if (!controleerLijst([goed, { ...goed }], nu).some(f => /twee keer/.test(f))) { mis++; console.error('NIET GEWEIGERD: dubbele review') }
if (mis) process.exit(1);
console.log(`reviewscheck-test: ${FOUT.length + 1} foute reviews geweigerd, ${GOED.length} goede doorgelaten`);
