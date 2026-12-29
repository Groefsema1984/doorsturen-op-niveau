# Vaksites verhuizen naar op-niveau.nl

Plan: https://claude.ai/artifact/D9AnQrUJM4B6fwCAb1bXAg (thread 14 Website).

- `vakken.json`: welke vakken, uit welke repo en tak, naar welke map. `live: false` = kopie met noindex, er linkt nog niets naartoe.
- `sync.mjs`: kopieert de bestanden van het vak (geen tools, tests, .md), weigert botsingen met bestanden van op-niveau.nl, haalt `<meta ... data-verhuis>` weg.
- `.github/workflows/vak-sync.yml`: draait sync per vak (handmatig) of elk uur voor alle vakken.
- `verhuis.js`: gaat in de repo van het vak, synchroon bovenaan in de head. Met `data-aan` stuurt het oude domein door naar hetzelfde pad op op-niveau.nl en neemt de lokale opslag mee in het #-deel. Op het nieuwe adres leest het die in zonder iets te overschrijven (nooit gs-master en opniveau-bron; van opn-* alleen opn-apparaat).
- Lokaal getest (24-12): Burgerschap, doorsturen met pad, query en #opnk, opslag mee, niets overschreven.
