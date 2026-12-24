/* Echte reviews van ouders voor op-niveau.nl (blok "Wat ouders zeggen" op de voorpagina).
   Regels (Sander 22/23-12, keuring Onderwijskwaliteit 23-12):
   - Alleen echte reviews, letterlijk overgenomen (inkorten mag met "…", niets herschrijven of verzinnen).
   - Alleen met toestemming van de ouder. Ook bij een review uit Google Play of de App Store eerst toestemming vragen.
   - Emoji mogen blijven staan (letterlijk overnemen).
   - Neem ALLE reviews over die je mag gebruiken, ook de minder positieve; niet alleen de beste kiezen.
   - We tonen nooit een naam: elke review staat er als "Een ouder".
   - "Mijn kind/zoon/dochter" mag, maar geen naam, leeftijd, plaats, school of groep+school.
   - nagekeken: true zet je pas als je de tekst zelf op deze regels hebt gelezen. De automatische check is maar
     een vangnet: namen van kinderen, plaatsen en scholen moet jij eruit halen.
   - Leeg = het blok blijft verborgen. tools/reviewscheck.mjs controleert dit in de CI.
   Vorm per review:
   { tekst: '…', sterren: 1-5, bron: 'Google Play' | 'App Store' | 'e-mail', maand: '2027-01',
     toestemming: true, nagekeken: true } */
const OP_NIVEAU_REVIEWS = [
];
