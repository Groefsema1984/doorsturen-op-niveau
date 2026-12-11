# Winkelknoppen voor de app Op Niveau aanzetten

De knoppen naar de App Store en Google Play staan klaar op op-niveau.nl en de vaksites, maar zijn uit
zolang de adressen leeg zijn. Zet een adres pas als de app in Nederland echt te downloaden is.

1. Vul in `js/sociaal.js` bij `OP_NIVEAU_WINKELS` het adres in (`ios` en/of `android`). Het adres staat als opmerking ernaast.
2. Kopieer dat bestand precies zo naar `src/sociaal.js` in Rekenen, Taal, Topo en Typen, en naar
   `platform/site/js/sociaal.js` in Rekenen. Bouw daar opnieuw met `python3 src/build.py`.
3. Kerstquiz: vul `KERST_WINKEL` in `app/kerst.js` in (Android-adres).
4. Vragen op de voorpagina: pas in `index.html` ook het antwoord in de Google-gegevens (`FAQPage`, "Werkt het op de iPad en Chromebook?") aan.

Wat er dan verschijnt: knoppen bovenaan de voorpagina, bij "Zo begint u", in de vragen, in de voettekst van
alle pagina's, aan het eind van de demo, in de scholen-vragen, in het portaal (koppelstappen: eerst de app) en
op de koppelpagina (grote knop "Open in de app"). Op de vaksites: installeerscherm, "Aan de slag" en voettekst.
In de app zelf (user-agent OpNiveauApp) verschijnt nooit een winkelknop.

## Stand 11-12-2026: Google Play aan, App Store nog niet

- `OP_NIVEAU_WINKELS.android` en `KERST_WINKEL.android` zijn gevuld. Zolang `ios` leeg is, toont `winkelKnoppen()` een
  gestreepte plek "Binnenkort in de App Store" (geen link). Die verdwijnt vanzelf zodra `ios` gevuld is.
- Op de App Store-dag:
  1. `ios` invullen in `js/sociaal.js` (en de kopieën op de vaksites, zie stap 2 hierboven) en `KERST_WINKEL.ios` in `app/kerst.js`.
  2. In `index.html` (zichtbaar én in de JSON-LD) de zin "Op Android kan het ook met de gratis app Op Niveau uit Google Play.
     De app voor iPhone en iPad komt binnenkort in de App Store." vervangen door
     "Op iPhone, iPad en Android kan het ook met de gratis app Op Niveau uit de App Store of Google Play."
  3. Eventueel `<meta name="apple-itunes-app" content="app-id=6844096679">` in de kop van index.html.
