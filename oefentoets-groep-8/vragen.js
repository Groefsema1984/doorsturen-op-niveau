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
   "ld": "B1.staaf",
   "niv": 5,
   "vorm": "open",
   "vraag": "In het diagram zie je welke sport de leerlingen van een school het leukst vinden. Hoeveel leerlingen is het verschil tussen tennis en zwemmen?",
   "fig": "<svg class=\"fig\" viewBox=\"0 0 560 300\" role=\"img\"  xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"56\" y1=\"254\" x2=\"544\" y2=\"254\" class=\"rast\"/><text x=\"48\" y=\"259\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">0</text><line x1=\"56\" y1=\"230.2\" x2=\"544\" y2=\"230.2\" class=\"rast\"/><text x=\"48\" y=\"235.2\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">5</text><line x1=\"56\" y1=\"206.4\" x2=\"544\" y2=\"206.4\" class=\"rast\"/><text x=\"48\" y=\"211.4\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">10</text><line x1=\"56\" y1=\"182.60000000000002\" x2=\"544\" y2=\"182.60000000000002\" class=\"rast\"/><text x=\"48\" y=\"187.60000000000002\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">15</text><line x1=\"56\" y1=\"158.8\" x2=\"544\" y2=\"158.8\" class=\"rast\"/><text x=\"48\" y=\"163.8\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">20</text><line x1=\"56\" y1=\"135\" x2=\"544\" y2=\"135\" class=\"rast\"/><text x=\"48\" y=\"140\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">25</text><line x1=\"56\" y1=\"111.20000000000002\" x2=\"544\" y2=\"111.20000000000002\" class=\"rast\"/><text x=\"48\" y=\"116.20000000000002\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">30</text><line x1=\"56\" y1=\"87.4\" x2=\"544\" y2=\"87.4\" class=\"rast\"/><text x=\"48\" y=\"92.4\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">35</text><line x1=\"56\" y1=\"63.599999999999994\" x2=\"544\" y2=\"63.599999999999994\" class=\"rast\"/><text x=\"48\" y=\"68.6\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">40</text><line x1=\"56\" y1=\"39.79999999999998\" x2=\"544\" y2=\"39.79999999999998\" class=\"rast\"/><text x=\"48\" y=\"44.79999999999998\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">45</text><line x1=\"56\" y1=\"16\" x2=\"544\" y2=\"16\" class=\"rast\"/><text x=\"48\" y=\"21\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">50</text><rect x=\"73.568\" y=\"63.599999999999994\" width=\"62.464\" height=\"190.4\" class=\"vlak a\"/><text x=\"104.8\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">tennis</text><rect x=\"171.168\" y=\"206.4\" width=\"62.464\" height=\"47.599999999999994\" class=\"vlak a\"/><text x=\"202.39999999999998\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">zwemmen</text><rect x=\"268.768\" y=\"111.20000000000002\" width=\"62.464\" height=\"142.79999999999998\" class=\"vlak a\"/><text x=\"300\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">basketbal</text><rect x=\"366.36799999999994\" y=\"135\" width=\"62.464\" height=\"119\" class=\"vlak a\"/><text x=\"397.59999999999997\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">turnen</text><rect x=\"463.96799999999996\" y=\"230.2\" width=\"62.464\" height=\"23.80000000000001\" class=\"vlak a\"/><text x=\"495.2\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">hockey</text><line x1=\"56\" y1=\"254\" x2=\"544\" y2=\"254\" class=\"ax\"/><text x=\"14\" y=\"135\" transform=\"rotate(-90 14 135)\" text-anchor=\"middle\" font-size=\"15\">aantal leerlingen</text></svg>",
   "tekst": "",
   "opties": null,
   "antw": 30,
   "eenheid": ""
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
     "t": "60 tegels",
     "goed": true,
     "fb": ""
    },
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
   "vraag": "Je eet <span class=\"breuk\"><sup>1</sup><sub>2</sub></span> van een lasagne en je vriend eet <span class=\"breuk\"><sup>1</sup><sub>3</sub></span>. Welk deel hebben jullie samen gegeten?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "2/5",
     "goed": false,
     "fb": "Je telde de tellers en de noemers bij elkaar op. Maak eerst de noemers gelijk: 3/6 + 2/6."
    },
    {
     "t": "1/6",
     "goed": false,
     "fb": "Je deed keer in plaats van plus. Maak eerst de noemers gelijk: 3/6 + 2/6."
    },
    {
     "t": "2/6",
     "goed": false,
     "fb": "Je telde alleen de tellers op. Maak eerst de noemers gelijk: 3/6 + 2/6."
    },
    {
     "t": "5/6",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": 0.833333333,
   "eenheid": ""
  },
  {
   "ld": "B05.gemiddelde",
   "niv": 5,
   "vorm": "open",
   "vraag": "Finn heeft voor vier toetsen de cijfers 9; 8,5; 7 en 8,5. Finn wil na de vijfde toets gemiddeld een 8 staan. Welk cijfer moet Finn minstens halen?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 7,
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
   "vraag": "Reken onder elkaar uit: <b>63 × 23</b>",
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
     "t": "\"Wat een herrie!\" riep de buurman.",
     "goed": true,
     "fb": ""
    },
    {
     "t": "\"Wat een herrie!\", riep de buurman.",
     "goed": false,
     "fb": "Na een uitroepteken komt geen komma meer."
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
   "vraag": "Schrijf de goede vorm van het werkwoord.<br><i>Morgen ___ (beantwoorden) u de vraag.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "beantwoordt",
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
     "t": "baby's",
     "goed": true,
     "fb": ""
    },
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
   "vraag": "Schrijf de goede vorm.<br><i>Hij heeft de foto <span class=\"gat\"></span> (liken).</i>",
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
    "Bedrijven, scholen en buurtverenigingen beginnen er een, omdat ze iets willen doen voor de bij.",
    "Veel mensen vinden dat een mooi plan.",
    "Toch waarschuwen sommige onderzoekers dat het de verkeerde bijen helpt."
   ],
   [
    "In Nederland leven ruim driehonderdvijftig soorten bijen.",
    "De honingbij is er maar één van.",
    "Bijna alle andere soorten zijn wilde bijen, en de helft daarvan is bedreigd.",
    "De honingbij is daarentegen niet bedreigd, want imkers zorgen goed voor haar.",
    "Bekende wilde bijen zijn bijvoorbeeld hommels, zandbijen en metselbijen.",
    "De meeste wilde bijen leven niet in een volk, maar alleen."
   ],
   [
    "Het probleem is dat alle bijen uit dezelfde bloemen eten.",
    "Eén volk honingbijen telt in de zomer tienduizenden bijen.",
    "Bij veel kasten samen halen die bijen veel nectar en stuifmeel weg.",
    "Voor wilde bijen blijft er dan minder over.",
    "Vooral in de stad, waar weinig bloemen zijn, kan dat een probleem worden.",
    "Bovendien kunnen honingbijen ziektes overdragen op wilde soorten."
   ],
   [
    "Wie bijen echt wil helpen, kan volgens deze onderzoekers beter zorgen voor meer bloemen.",
    "Daar hebben alle soorten iets aan.",
    "Denk aan een bloemrijke berm, een tuin zonder tegels of een bijenhotel.",
    "Ook een balkon met bloeiende planten in potten helpt al."
   ],
   [
    "Ik vind dat een goed advies.",
    "Een bijenkast op het dak lijkt groen, maar bloemen helpen de natuur meer."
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
    "v": "Klik op een zin waarin de schrijver zelf een mening geeft. Niet wat anderen vinden.",
    "ok": [
     [
      4,
      0
     ],
     [
      4,
      1
     ]
    ],
    "al": null,
    "uitleg": "\"Ik vind dat een goed advies\" is wat de schrijver zelf vindt. Dat is een mening, geen feit."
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
      "t": "meer bloemen",
      "ok": 1
     },
     {
      "t": "de bijenkasten"
     },
     {
      "t": "de onderzoekers"
     },
     {
      "t": "de wilde bijen"
     }
    ],
    "uitleg": "\"Daar\" gaat terug naar de zin ervoor: de onderzoekers raden meer bloemen aan. Aan bloemen hebben alle bijen iets."
   },
   {
    "vorm": "wn",
    "v": "Ongeveer de helft van alle bijensoorten in Nederland is een honingbij.",
    "ok": "niet",
    "uitleg": "De honingbij is maar één soort. \"De helft\" gaat over de wilde bijen die bedreigd zijn."
   },
   {
    "vorm": "mc",
    "v": "In alinea 3 staat: \"Bovendien kunnen honingbijen ziektes overdragen op wilde soorten.\" Wat betekent \"overdragen\" hier?",
    "o": [
     {
      "t": "genezen bij"
     },
     {
      "t": "meenemen naar"
     },
     {
      "t": "doorgeven aan",
      "ok": 1
     },
     {
      "t": "verstoppen voor"
     }
    ],
    "uitleg": "Overdragen betekent hier doorgeven: een zieke honingbij kan een wilde bij besmetten."
   }
  ]
 }
};
