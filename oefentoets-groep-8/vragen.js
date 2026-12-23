/* Oefentoets groep 8: vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen.
   Gemaakt met tools/oefentoets/gen.cjs. Niet met de hand wijzigen. */
const OT_VRAGEN = {
 "gemaakt": "2026-12-23",
 "bron": "Rekenen op Niveau, Taal op Niveau en Begrijpend Lezen (groep 7-8), vaste selectie",
 "rekenen": [
  {
   "ld": "X5.traktatie",
   "niv": 5,
   "vorm": "open",
   "vraag": "Bram trakteert in de klas. Er zijn 31 kinderen en iedereen krijgt 2 mini-koekjes. In een zak zitten 20 mini-koekjes en een zak kost € 1,89. Hoeveel moet Bram minstens betalen?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 7.56,
   "eenheid": "€"
  },
  {
   "ld": "X6.kaartschaal",
   "niv": 6,
   "vorm": "mc",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🗺️ Fietskaart</div><p>Op de kaart is <b>1 cm</b> in het echt <b>500 meter</b>.</p><p>De route is op de kaart <b>6,8 cm</b> lang.</p></div>Hoeveel kilometer is de route in het echt?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "3400 km",
     "goed": false,
     "fb": "Dat is in meters. De vraag is in kilometers."
    },
    {
     "t": "7,3 km",
     "goed": false,
     "fb": "Je telde op. Doe keer."
    },
    {
     "t": "34 km",
     "goed": false,
     "fb": "1 km is 1000 meter, niet 100."
    },
    {
     "t": "3,4 km",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": 3.4,
   "eenheid": "km"
  },
  {
   "ld": "G1.breukvan",
   "niv": 5,
   "vorm": "open",
   "vraag": "Van de 24 leerlingen in de klas sport <span class=\"breuk\"><sup>3</sup><sub>8</sub></span> deel bij een club. Hoeveel leerlingen zijn dat?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 9,
   "eenheid": ""
  },
  {
   "ld": "X2.webshop",
   "niv": 6,
   "vorm": "mc",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🛒 Webshop SportZone</div><table class=\"brontab\"><thead><tr><th>Artikel</th><th>Prijs</th><th>Beoordeling</th><th>Levering</th></tr></thead><tbody><tr><td>hoodie</td><td>€ 45,-</td><td>★★★★★</td><td>morgen in huis</td></tr><tr><td>spijkerbroek</td><td>€ 40,-</td><td>★★★★☆</td><td>2–3 werkdagen</td></tr><tr><td>racket</td><td>€ 40,-</td><td>★★★★☆</td><td>morgen in huis</td></tr></tbody></table><p class=\"bronvoet\">Verzendkosten € 4,95 · <b>gratis vanaf € 100,-</b></p></div>Je bestelt één hoodie en één spijkerbroek. Wat betaal je in totaal, inclusief eventuele verzendkosten?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "€ 85,-",
     "goed": false,
     "fb": "Je vergat de verzendkosten."
    },
    {
     "t": "€ 9,-",
     "goed": false,
     "fb": ""
    },
    {
     "t": "€ 89,95",
     "goed": true,
     "fb": ""
    },
    {
     "t": "€ 125,-",
     "goed": false,
     "fb": "Je telde ook het derde artikel mee."
    }
   ],
   "antw": 89.95,
   "eenheid": "€"
  },
  {
   "ld": "B2.lijngrafiek",
   "niv": 6,
   "vorm": "open",
   "vraag": "De grafiek laat de temperatuur op een zomerdag zien. Hoeveel graden scheelt het tussen de hoogste en de laagste temperatuur?",
   "fig": "<svg class=\"fig\" viewBox=\"0 0 560 320\" role=\"img\"  xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60\" y1=\"270\" x2=\"540\" y2=\"270\" class=\"rast\"/><text x=\"52\" y=\"275\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">0</text><line x1=\"60\" y1=\"250\" x2=\"540\" y2=\"250\" class=\"rast\"/><text x=\"52\" y=\"255\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">2</text><line x1=\"60\" y1=\"230\" x2=\"540\" y2=\"230\" class=\"rast\"/><text x=\"52\" y=\"235\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">4</text><line x1=\"60\" y1=\"210\" x2=\"540\" y2=\"210\" class=\"rast\"/><text x=\"52\" y=\"215\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">6</text><line x1=\"60\" y1=\"190\" x2=\"540\" y2=\"190\" class=\"rast\"/><text x=\"52\" y=\"195\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">8</text><line x1=\"60\" y1=\"170\" x2=\"540\" y2=\"170\" class=\"rast\"/><text x=\"52\" y=\"175\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">10</text><line x1=\"60\" y1=\"150\" x2=\"540\" y2=\"150\" class=\"rast\"/><text x=\"52\" y=\"155\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">12</text><line x1=\"60\" y1=\"130\" x2=\"540\" y2=\"130\" class=\"rast\"/><text x=\"52\" y=\"135\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">14</text><line x1=\"60\" y1=\"110\" x2=\"540\" y2=\"110\" class=\"rast\"/><text x=\"52\" y=\"115\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">16</text><line x1=\"60\" y1=\"90\" x2=\"540\" y2=\"90\" class=\"rast\"/><text x=\"52\" y=\"95\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">18</text><line x1=\"60\" y1=\"70\" x2=\"540\" y2=\"70\" class=\"rast\"/><text x=\"52\" y=\"75\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">20</text><line x1=\"60\" y1=\"50\" x2=\"540\" y2=\"50\" class=\"rast\"/><text x=\"52\" y=\"55\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">22</text><line x1=\"60\" y1=\"30\" x2=\"540\" y2=\"30\" class=\"rast\"/><text x=\"52\" y=\"35\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">24</text><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"270\" class=\"rast\"/><text x=\"60\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">6:00</text><line x1=\"128.57142857142856\" y1=\"20\" x2=\"128.57142857142856\" y2=\"270\" class=\"rast\"/><text x=\"128.57142857142856\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">8:00</text><line x1=\"197.14285714285714\" y1=\"20\" x2=\"197.14285714285714\" y2=\"270\" class=\"rast\"/><text x=\"197.14285714285714\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">10:00</text><line x1=\"265.71428571428567\" y1=\"20\" x2=\"265.71428571428567\" y2=\"270\" class=\"rast\"/><text x=\"265.71428571428567\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">12:00</text><line x1=\"334.2857142857143\" y1=\"20\" x2=\"334.2857142857143\" y2=\"270\" class=\"rast\"/><text x=\"334.2857142857143\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">14:00</text><line x1=\"402.8571428571429\" y1=\"20\" x2=\"402.8571428571429\" y2=\"270\" class=\"rast\"/><text x=\"402.8571428571429\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">16:00</text><line x1=\"471.4285714285714\" y1=\"20\" x2=\"471.4285714285714\" y2=\"270\" class=\"rast\"/><text x=\"471.4285714285714\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">18:00</text><line x1=\"540\" y1=\"20\" x2=\"540\" y2=\"270\" class=\"rast\"/><text x=\"540\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">20:00</text><line x1=\"60\" y1=\"270\" x2=\"540\" y2=\"270\" class=\"ax\"/><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"270\" class=\"ax\"/><text x=\"300\" y=\"312\" text-anchor=\"middle\" class=\"\" font-size=\"15\">tijd (uur)</text><text x=\"14\" y=\"145\" transform=\"rotate(-90 14 145)\" text-anchor=\"middle\" font-size=\"15\">temperatuur (°C)</text><polyline points=\"60,220 128.57142857142856,220 197.14285714285714,220 265.71428571428567,200 334.2857142857143,170 402.8571428571429,140 471.4285714285714,120 540,80\" class=\"serie s0\" fill=\"none\"/><circle cx=\"60\" cy=\"220\" r=\"4\" class=\"pt s0\"/><circle cx=\"128.57142857142856\" cy=\"220\" r=\"4\" class=\"pt s0\"/><circle cx=\"197.14285714285714\" cy=\"220\" r=\"4\" class=\"pt s0\"/><circle cx=\"265.71428571428567\" cy=\"200\" r=\"4\" class=\"pt s0\"/><circle cx=\"334.2857142857143\" cy=\"170\" r=\"4\" class=\"pt s0\"/><circle cx=\"402.8571428571429\" cy=\"140\" r=\"4\" class=\"pt s0\"/><circle cx=\"471.4285714285714\" cy=\"120\" r=\"4\" class=\"pt s0\"/><circle cx=\"540\" cy=\"80\" r=\"4\" class=\"pt s0\"/></svg>",
   "tekst": "",
   "opties": null,
   "antw": 14,
   "eenheid": "°C"
  },
  {
   "ld": "X5.tegels",
   "niv": 5,
   "vorm": "mc",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🧱 Nieuw terras</div><p>Het terras is <b>5 meter</b> lang en <b>3 meter</b> breed.</p><p>Een tegel is <b>50 cm</b> bij <b>50 cm</b>.</p></div>Hoeveel tegels zijn er nodig?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "30 tegels",
     "goed": false,
     "fb": "Je deed alleen de lengte keer 2. De breedte ook."
    },
    {
     "t": "15 tegels",
     "goed": false,
     "fb": "Dat zijn tegels van 1 bij 1 meter. Deze tegels zijn kleiner."
    },
    {
     "t": "60 tegels",
     "goed": true,
     "fb": ""
    },
    {
     "t": "16 tegels",
     "goed": false,
     "fb": "Je telde de tegels langs de rand. Het hele terras moet vol."
    }
   ],
   "antw": 60,
   "eenheid": "tegels"
  },
  {
   "ld": "X5.skeelers",
   "niv": 5,
   "vorm": "open",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🏷️ Uitverkoop</div><p>Skeelers kosten <b>€ 60,-</b>.</p><p>Deze week krijg je <b>25% korting</b>.</p></div>Hoeveel euro betaal je nu?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 45,
   "eenheid": "€"
  },
  {
   "ld": "G3.breukoptellen",
   "niv": 7,
   "vorm": "mc",
   "vraag": "Je eet <span class=\"breuk\"><sup>1</sup><sub>2</sub></span> van een lasagne en je vriend eet <span class=\"breuk\"><sup>1</sup><sub>3</sub></span>. Welk deel hebben jullie samen gegeten? Geef je antwoord als breuk, bijvoorbeeld 5/6.",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "17/6",
     "goed": false,
     "fb": ""
    },
    {
     "t": "11/6",
     "goed": false,
     "fb": ""
    },
    {
     "t": "5/6",
     "goed": true,
     "fb": ""
    },
    {
     "t": "2/5",
     "goed": false,
     "fb": "Je telde de noemers ook op. De noemer zegt hoe groot de stukjes zijn; die verander je niet door op te tellen."
    }
   ],
   "antw": 0.833333333,
   "eenheid": ""
  },
  {
   "ld": "B05.gemiddelde",
   "niv": 5,
   "vorm": "open",
   "vraag": "Finn heeft voor vier toetsen de cijfers 9; 8,5; 7 en 8,5. Finn wil na de vijfde toets gemiddeld een 7,5 staan. Welk cijfer is daarvoor nodig?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 4.5,
   "eenheid": ""
  },
  {
   "ld": "X5.trein",
   "niv": 5,
   "vorm": "mc",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🚆 Reisplanner</div><table class=\"brontab\"><thead><tr><th></th><th>Tijd</th></tr></thead><tbody><tr><td>vertrek</td><td>8:50</td></tr><tr><td>aankomst</td><td>10:36</td></tr></tbody></table></div>Hoeveel minuten duurt de reis?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "106 minuten",
     "goed": true,
     "fb": ""
    },
    {
     "t": "186 minuten",
     "goed": false,
     "fb": "Je rekende alsof een uur 100 minuten heeft. Een uur is 60 minuten."
    },
    {
     "t": "166 minuten",
     "goed": false,
     "fb": "Je telde een uur te veel."
    },
    {
     "t": "46 minuten",
     "goed": false,
     "fb": "Tel de hele uren nog eens."
    }
   ],
   "antw": 106,
   "eenheid": "minuten"
  },
  {
   "ld": "G05.cijferkeer",
   "niv": 5,
   "vorm": "open",
   "vraag": "Reken uit onder elkaar: <b>63 × 23</b>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 1449,
   "eenheid": ""
  },
  {
   "ld": "M06.hoeken",
   "niv": 6,
   "vorm": "mc",
   "vraag": "Een wijzer draait een heel rondje. Hij heeft al 129° gedraaid. Hoeveel graden moet hij nog?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "2310 graden",
     "goed": false,
     "fb": ""
    },
    {
     "t": "231 graden",
     "goed": true,
     "fb": ""
    },
    {
     "t": "489 graden",
     "goed": false,
     "fb": "Je telde op. Je zoekt wat er nog over is."
    },
    {
     "t": "241 graden",
     "goed": false,
     "fb": ""
    }
   ],
   "antw": 231,
   "eenheid": "graden"
  }
 ],
 "taal": [
  {
   "ld": "S6.ww-bn",
   "niv": 6,
   "vorm": "open",
   "vraag": "Schrijf de goede vorm.<br><i>Dit is het ___ (ontdekken) geheim.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "ontdekte",
   "eenheid": ""
  },
  {
   "ld": "S5.leestekens",
   "niv": 5,
   "vorm": "mc",
   "vraag": "Welke zin is goed?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "\"Wat een herrie\" riep de buurman!",
     "goed": false,
     "fb": "Het uitroepteken hoort bij wat de buurman roept, dus binnen de aanhalingstekens."
    },
    {
     "t": "\"Wat een herrie!\", riep de buurman.",
     "goed": false,
     "fb": "Na een uitroepteken komt geen komma meer."
    },
    {
     "t": "\"Wat een herrie!\" riep de buurman.",
     "goed": true,
     "fb": ""
    },
    {
     "t": "\"wat een herrie!\" riep de buurman.",
     "goed": false,
     "fb": "Wat iemand zegt, begint met een hoofdletter."
    }
   ],
   "antw": "\"Wat een herrie!\" riep de buurman.",
   "eenheid": ""
  },
  {
   "ld": "S6.ww-mix",
   "niv": 6,
   "vorm": "open",
   "vraag": "Schrijf de goede vorm van het werkwoord.<br><i>Elke dag ___ (antwoorden) wij op de vraag.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "antwoorden",
   "eenheid": ""
  },
  {
   "ld": "S6.tussen-n",
   "niv": 6,
   "vorm": "mc",
   "vraag": "Welk woord past en is goed geschreven?<br><i>Een <span class=\"gat\"></span> kan gevaarlijk zijn.</i>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "slangbeet",
     "goed": false,
     "fb": "Slang → slangen: slangenbeet."
    },
    {
     "t": "slangenbeet",
     "goed": true,
     "fb": ""
    },
    {
     "t": "slangebeet",
     "goed": false,
     "fb": "Slang → slangen: slangenbeet."
    }
   ],
   "antw": "slangenbeet",
   "eenheid": ""
  },
  {
   "ld": "S6.getallen",
   "niv": 6,
   "vorm": "open",
   "vraag": "Schrijf in letters: 22",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "tweeëntwintig",
   "eenheid": ""
  },
  {
   "ld": "S6.apostrof",
   "niv": 6,
   "vorm": "mc",
   "vraag": "Wat is het meervoud van <b>baby</b>?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "babies",
     "goed": false,
     "fb": "Dat is Engels; in het Nederlands is het baby's."
    },
    {
     "t": "baby'en",
     "goed": false,
     "fb": ""
    },
    {
     "t": "baby's",
     "goed": true,
     "fb": ""
    },
    {
     "t": "babys",
     "goed": false,
     "fb": "Na een y komt 's."
    }
   ],
   "antw": "baby's",
   "eenheid": ""
  },
  {
   "ld": "Z6.formuleren",
   "niv": 6,
   "vorm": "mc",
   "vraag": "Lees de tekst.<br><span class=\"zinnr\">1</span> Ons team speelt zaterdag een toernooi.<br><span class=\"zinnr\">2</span> We moeten om acht uur verzamelen.<br><span class=\"zinnr\">3</span> Meestal gaan we altijd met de auto.<br><span class=\"zinnr\">4</span> Na afloop eten we samen friet.<br><b>In welke zin staat een fout?</b>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "Zin 1",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Meestal en altijd spreken elkaar tegen: kies er één."
    },
    {
     "t": "Zin 2",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Meestal en altijd spreken elkaar tegen: kies er één."
    },
    {
     "t": "Zin 3",
     "goed": true,
     "fb": ""
    },
    {
     "t": "Zin 4",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Meestal en altijd spreken elkaar tegen: kies er één."
    }
   ],
   "antw": null,
   "eenheid": ""
  },
  {
   "ld": "S7.engels",
   "niv": 7,
   "vorm": "open",
   "vraag": "Hij heeft de foto ___ (liken).",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "geliket",
   "eenheid": ""
  }
 ],
 "lezen": {
  "id": "n6-bij-1",
  "titel": "Meer bijenkasten, meer bijen?",
  "al": [
   [
    "Op steeds meer daken in de stad staan bijenkasten.",
    "Bedrijven, scholen en buurtverenigingen beginnen er één, omdat ze iets willen doen voor de bij.",
    "Dat klinkt sympathiek.",
    "Toch waarschuwen sommige onderzoekers dat het de verkeerde bijen helpt."
   ],
   [
    "In Nederland leven ruim driehonderdvijftig soorten bijen.",
    "De honingbij is er maar één van.",
    "Alle andere soorten zijn wilde bijen.",
    "Ongeveer de helft daarvan staat op de Rode Lijst van bedreigde soorten.",
    "De honingbij is daarentegen niet bedreigd: imkers zorgen voor haar en helpen haar de winter door.",
    "Bekende wilde bijen zijn bijvoorbeeld hommels, zandbijen en metselbijen."
   ],
   [
    "Het probleem is dat alle bijen uit dezelfde bloemen eten.",
    "Eén volk honingbijen telt in de zomer tienduizenden bijen.",
    "Staan er veel kasten bij elkaar?",
    "Dan halen die bijen veel nectar en stuifmeel weg.",
    "Voor wilde bijen blijft er dan minder over.",
    "Vooral in de stad, waar weinig bloemen zijn, kan dat een probleem worden.",
    "Bovendien kunnen honingbijen ziektes overdragen op wilde soorten."
   ],
   [
    "Wie bijen echt wil helpen, kan volgens deze onderzoekers beter zorgen voor meer bloemen.",
    "Denk aan een bloemrijke berm, een tuin zonder tegels of een bijenhotel.",
    "Daar hebben alle soorten iets aan.",
    "Ook een balkon met bloeiende planten in potten helpt al."
   ],
   [
    "Ik vind dat een goed advies.",
    "Een bijenkast op het dak lijkt een groene keuze.",
    "Maar meer bloemen helpen de natuur meer."
   ]
  ],
  "vragen": [
   {
    "vorm": "mc",
    "v": "Wat is de hoofdgedachte van deze tekst?",
    "o": [
     {
      "t": "De honingbij is in Nederland ernstig bedreigd en heeft hulp van imkers nodig.",
      "f": "omgekeerd"
     },
     {
      "t": "In Nederland leven meer dan driehonderd soorten bijen.",
      "f": "deel"
     },
     {
      "t": "Wie bijen wil helpen, zorgt beter voor bloemen dan voor kasten.",
      "ok": 1
     },
     {
      "t": "Imkers moeten stoppen met hun werk.",
      "f": "eigen"
     }
    ],
    "uitleg": "Veel bijenkasten kunnen wilde bijen benadelen, legt de tekst uit. Hij raadt aan om voor meer bloemen te zorgen."
   },
   {
    "vorm": "mc",
    "v": "In alinea 2 staat \"daarentegen\". Wat laat dat woord zien?",
    "o": [
     {
      "t": "De honingbij is net zo bedreigd als de meeste wilde bijen.",
      "f": "omgekeerd"
     },
     {
      "t": "De honingbij is, anders dan wilde bijen, niet bedreigd.",
      "ok": 1
     },
     {
      "t": "Er volgt een voorbeeld van een wilde bij.",
      "f": "signaal"
     },
     {
      "t": "Er volgt de oorzaak van het probleem.",
      "f": "signaal"
     }
    ],
    "uitleg": "\"Daarentegen\" zet twee dingen tegenover elkaar: veel wilde bijen zijn bedreigd, de honingbij niet."
   },
   {
    "vorm": "klik",
    "v": "Klik op een zin waarin de schrijver zelf een mening geeft.",
    "ok": [
     [
      0,
      2
     ],
     [
      4,
      0
     ],
     [
      4,
      1
     ],
     [
      4,
      2
     ]
    ],
    "al": null,
    "uitleg": "\"Ik vind dat een goed advies\" en \"Dat klinkt sympathiek\" zeggen wat de schrijver zelf vindt. Dat is een mening, geen feit."
   },
   {
    "vorm": "mc",
    "v": "Welk argument gebruiken de onderzoekers tegen veel bijenkasten bij elkaar?",
    "o": [
     {
      "t": "Honingbijen steken vaker dan wilde bijen.",
      "f": "eigen"
     },
     {
      "t": "Bijenkasten op daken zien er lelijk uit en geven overlast voor de buren.",
      "f": "eigen"
     },
     {
      "t": "Honing uit de stad is niet lekker.",
      "f": "eigen"
     },
     {
      "t": "Honingbijen eten nectar en stuifmeel weg voor wilde bijen.",
      "ok": 1
     }
    ],
    "uitleg": "Veel honingbijen halen een groot deel van het voedsel uit de bloemen weg. Voor wilde bijen blijft er dan minder over."
   },
   {
    "vorm": "wn",
    "v": "Honing uit de stad is gezonder dan honing van het platteland.",
    "ok": "staat",
    "uitleg": "De tekst gaat over wat bijenkasten in de stad betekenen voor wilde bijen. Over hoe gezond de honing is, staat niets."
   },
   {
    "vorm": "mc",
    "v": "In alinea 4 staat: \"Daar hebben alle soorten iets aan.\" Waar verwijst \"Daar\" naar?",
    "o": [
     {
      "t": "de berm, de tuin zonder tegels en het bijenhotel",
      "ok": 1
     },
     {
      "t": "de bijenkasten op het dak"
     },
     {
      "t": "de onderzoekers"
     },
     {
      "t": "de wilde bijen"
     }
    ],
    "uitleg": "\"Daar\" gaat terug naar de zin ervoor: een bloemrijke berm, een tuin zonder tegels of een bijenhotel."
   },
   {
    "vorm": "wn",
    "v": "Ongeveer de helft van alle bijensoorten in Nederland is een honingbij.",
    "ok": "niet",
    "uitleg": "De honingbij is maar één soort. \"De helft\" gaat over de wilde bijen die op de Rode Lijst staan."
   },
   {
    "vorm": "mc",
    "v": "In alinea 1 staat: \"Dat klinkt sympathiek.\" Wat betekent \"sympathiek\" hier?",
    "o": [
     {
      "t": "duur"
     },
     {
      "t": "moeilijk"
     },
     {
      "t": "aardig en goedbedoeld",
      "ok": 1
     },
     {
      "t": "gevaarlijk"
     }
    ],
    "uitleg": "Iets sympathieks klinkt aardig: de bedrijven en scholen willen de bij helpen."
   }
  ]
 }
};
