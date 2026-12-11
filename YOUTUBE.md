# YouTube-knop aanzetten

De knop naar het kanaal Op Niveau (@opniveau) staat klaar in de rij met socialmediaknoppen, maar is uit
zolang het adres leeg is. Zet hem pas aan als het kanaal openbare filmpjes heeft en Sander akkoord gaf
(thread 22 YouTube meldt dat).

1. Vul in `js/sociaal.js` bij `OP_NIVEAU_SOCIAAL` het adres van YouTube in: `https://www.youtube.com/@opniveau`.
2. Kopieer dat bestand precies zo naar `src/sociaal.js` in Rekenen, Taal, Topo, Typen en Engels, en naar
   `platform/site/js/sociaal.js` (en `start/sociaal.js`) in Rekenen. Bouw daar opnieuw met `python3 src/build.py`.
   Heeft een repo nog geen YouTube-regel, neem dan het hele bestand over.
3. Zet in `index.html` (Google-gegevens, `Organization` → `sameAs`) het kanaal erbij.

Regels: alleen een gewone link (opent in een nieuw tabblad), nooit een ingebed YouTube-filmpje (cookies,
anoniem door ontwerp). In de schoolomgeving staan geen socialmediaknoppen, dus ook deze niet.
