/* Echte reviews van ouders voor op-niveau.nl (blok "Wat ouders zeggen" op de voorpagina).
   Regels (Sander 22/23-12, keuring Onderwijskwaliteit):
   - Alleen echte reviews, letterlijk overgenomen (inkorten mag met "…", niets herschrijven of verzinnen).
   - Alleen met toestemming van de ouder, of een openbare review in Google Play of de App Store.
   - Alleen een voornaam van de ouder, of geen naam ("Een ouder").
   - Nooit iets van of over een kind dat het herkenbaar maakt: geen naam, school, woonplaats of foto.
   - Leeg = het blok blijft verborgen. tools/reviewscheck.mjs controleert dit in de CI.
   Vorm per review:
   { tekst: '…', naam: 'Anne' of '', sterren: 1-5, bron: 'Google Play' | 'App Store' | 'e-mail',
     maand: '2027-01', toestemming: true, zonderKindgegevens: true } */
const OP_NIVEAU_REVIEWS = [
];
