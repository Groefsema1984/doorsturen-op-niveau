/* Oefentoets groep 8: vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen.
   Gemaakt met tools/oefentoets/gen.cjs. Niet met de hand wijzigen. */
const OT_VRAGEN = {
 "gemaakt": "2026-12-28",
 "bron": "Rekenen op Niveau, Taal op Niveau en Begrijpend Lezen (groep 7-8), vaste selectie",
 "rekenen": [
  {
   "ld": "X5.traktatie",
   "niv": 5,
   "soort": "basis",
   "dom": "G",
   "punt": "Verhaalsommen met geld",
   "vorm": "open",
   "vraag": "Bram trakteert in de klas. Er zijn 31 kinderen en iedereen krijgt 2 mini-koekjes. In een zak zitten 20 mini-koekjes en een zak kost € 1,89. Hoeveel moet Bram minstens betalen?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 7.56,
   "eenheid": "€",
   "stappen": [
    "31 × 2 = 62 mini-koekjes",
    "62 : 20 = 3,1, dus 4 zakken",
    "4 × € 1,89 = € 7,56"
   ]
  },
  {
   "ld": "X6.kaartschaal",
   "niv": 6,
   "soort": "pittig",
   "dom": "V",
   "punt": "Rekenen met de schaal van een kaart",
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
   "eenheid": "km",
   "stappen": [
    "6,8 × 500 = 3400 meter",
    "3400 meter = 3,4 km"
   ]
  },
  {
   "ld": "G1.breukvan",
   "niv": 5,
   "soort": "basis",
   "dom": "G",
   "punt": "Een breuk van een aantal",
   "vorm": "open",
   "vraag": "Van de 24 leerlingen in de klas sport <span class=\"breuk\"><sup>3</sup><sub>8</sub></span> deel bij een club. Hoeveel leerlingen zijn dat?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 9,
   "eenheid": "",
   "stappen": [
    "24 : 8 = 3 (dat is 1 deel)",
    "3 delen: 3 × 3 = 9"
   ]
  },
  {
   "ld": "X2.webshop",
   "niv": 6,
   "soort": "pittig",
   "dom": "G",
   "punt": "Rekenen met prijzen en verzendkosten",
   "vorm": "mc",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🛒 Webshop SportZone</div><table class=\"brontab\"><thead><tr><th>Artikel</th><th>Prijs met btw</th><th>Beoordeling</th><th>Levering</th></tr></thead><tbody><tr><td>hoodie</td><td>€ 45,-</td><td>★★★★★</td><td>morgen in huis</td></tr><tr><td>spijkerbroek</td><td>€ 40,-</td><td>★★★★☆</td><td>2–3 werkdagen</td></tr><tr><td>racket</td><td>€ 40,-</td><td>★★★★☆</td><td>morgen in huis</td></tr></tbody></table><p class=\"bronvoet\">Verzendkosten € 4,95 · <b>gratis vanaf € 100,-</b></p></div>Je bestelt een hoodie en een spijkerbroek. Neem je er een racket bij, dan betaal je geen verzendkosten. Hoeveel euro betaal je dan méér dan zonder racket?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "€ 40,-",
     "goed": false,
     "fb": "Zonder racket betaal je ook verzendkosten. Die hoef je met racket niet te betalen."
    },
    {
     "t": "€ 44,95",
     "goed": false,
     "fb": "Met racket betaal je juist géén verzendkosten."
    },
    {
     "t": "€ 35,05",
     "goed": true,
     "fb": ""
    },
    {
     "t": "€ 125,-",
     "goed": false,
     "fb": "Dat is wat je in totaal betaalt, niet hoeveel meer."
    }
   ],
   "antw": null,
   "eenheid": "",
   "stappen": [
    "Zonder racket: 45 + 40 = € 85. Dat is minder dan € 100, dus komt er € 4,95 verzendkosten bij: € 89,95.",
    "Met racket: 45 + 40 + 40 = € 125. Dat is meer dan € 100, dus geen verzendkosten.",
    "Het verschil: 125 − 89,95 = € 35,05."
   ]
  },
  {
   "ld": "B1.staaf",
   "niv": 5,
   "soort": "basis",
   "dom": "B",
   "punt": "Een staafdiagram aflezen",
   "vorm": "open",
   "vraag": "In het diagram zie je welke sport de leerlingen van een school het leukst vinden. Hoeveel leerlingen is het verschil tussen tennis en zwemmen?",
   "fig": "<svg class=\"fig\" viewBox=\"0 0 560 300\" role=\"img\"  xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"56\" y1=\"254\" x2=\"544\" y2=\"254\" class=\"rast\"/><text x=\"48\" y=\"259\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">0</text><line x1=\"56\" y1=\"230.2\" x2=\"544\" y2=\"230.2\" class=\"rast\"/><text x=\"48\" y=\"235.2\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">5</text><line x1=\"56\" y1=\"206.4\" x2=\"544\" y2=\"206.4\" class=\"rast\"/><text x=\"48\" y=\"211.4\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">10</text><line x1=\"56\" y1=\"182.60000000000002\" x2=\"544\" y2=\"182.60000000000002\" class=\"rast\"/><text x=\"48\" y=\"187.60000000000002\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">15</text><line x1=\"56\" y1=\"158.8\" x2=\"544\" y2=\"158.8\" class=\"rast\"/><text x=\"48\" y=\"163.8\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">20</text><line x1=\"56\" y1=\"135\" x2=\"544\" y2=\"135\" class=\"rast\"/><text x=\"48\" y=\"140\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">25</text><line x1=\"56\" y1=\"111.20000000000002\" x2=\"544\" y2=\"111.20000000000002\" class=\"rast\"/><text x=\"48\" y=\"116.20000000000002\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">30</text><line x1=\"56\" y1=\"87.4\" x2=\"544\" y2=\"87.4\" class=\"rast\"/><text x=\"48\" y=\"92.4\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">35</text><line x1=\"56\" y1=\"63.599999999999994\" x2=\"544\" y2=\"63.599999999999994\" class=\"rast\"/><text x=\"48\" y=\"68.6\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">40</text><line x1=\"56\" y1=\"39.79999999999998\" x2=\"544\" y2=\"39.79999999999998\" class=\"rast\"/><text x=\"48\" y=\"44.79999999999998\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">45</text><line x1=\"56\" y1=\"16\" x2=\"544\" y2=\"16\" class=\"rast\"/><text x=\"48\" y=\"21\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">50</text><rect x=\"73.568\" y=\"63.599999999999994\" width=\"62.464\" height=\"190.4\" class=\"vlak a\"/><text x=\"104.8\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">tennis</text><rect x=\"171.168\" y=\"206.4\" width=\"62.464\" height=\"47.599999999999994\" class=\"vlak a\"/><text x=\"202.39999999999998\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">zwemmen</text><rect x=\"268.768\" y=\"111.20000000000002\" width=\"62.464\" height=\"142.79999999999998\" class=\"vlak a\"/><text x=\"300\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">basketbal</text><rect x=\"366.36799999999994\" y=\"135\" width=\"62.464\" height=\"119\" class=\"vlak a\"/><text x=\"397.59999999999997\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">turnen</text><rect x=\"463.96799999999996\" y=\"230.2\" width=\"62.464\" height=\"23.80000000000001\" class=\"vlak a\"/><text x=\"495.2\" y=\"274\" text-anchor=\"middle\" class=\"\" font-size=\"14\">hockey</text><line x1=\"56\" y1=\"254\" x2=\"544\" y2=\"254\" class=\"ax\"/><text x=\"14\" y=\"135\" transform=\"rotate(-90 14 135)\" text-anchor=\"middle\" font-size=\"15\">aantal leerlingen</text></svg>",
   "tekst": "",
   "opties": null,
   "antw": 30,
   "eenheid": "",
   "stappen": [
    "tennis: 40 leerlingen",
    "zwemmen: 10 leerlingen",
    "Verschil: 30"
   ]
  },
  {
   "ld": "X5.tegels",
   "niv": 5,
   "soort": "basis",
   "dom": "M",
   "punt": "Hoeveel tegels er op een vlak passen",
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
     "fb": "Je rekende de omtrek uit (5 + 3 + 5 + 3). Het hele terras moet vol."
    }
   ],
   "antw": 60,
   "eenheid": "tegels",
   "stappen": [
    "In de lengte: 5 × 2 = 10 tegels",
    "In de breedte: 3 × 2 = 6 tegels",
    "Samen: 10 × 6 = 60"
   ]
  },
  {
   "ld": "X5.skeelers",
   "niv": 5,
   "soort": "basis",
   "dom": "V",
   "punt": "Korting uitrekenen",
   "vorm": "open",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🏷️ Uitverkoop</div><p>Skeelers kosten <b>€ 60,-</b>.</p><p>Deze week krijg je <b>25% korting</b>.</p></div>Hoeveel euro betaal je nu?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 45,
   "eenheid": "€",
   "stappen": [
    "25% van € 60,- = € 15,-",
    "Je betaalt € 60,- − € 15,- = € 45,-"
   ]
  },
  {
   "ld": "G3.breukoptellen",
   "niv": 7,
   "soort": "pittig",
   "dom": "G",
   "punt": "Breuken optellen",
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
   "eenheid": "",
   "stappen": [
    "Gelijke noemer: 6",
    "1/2 = 3/6 en 1/3 = 2/6",
    "3 + 2 = 5, dus 5/6"
   ]
  },
  {
   "ld": "B05.gemiddelde",
   "niv": 5,
   "soort": "pittig",
   "dom": "B",
   "punt": "Het gemiddelde",
   "vorm": "open",
   "vraag": "Finn heeft voor vier toetsen de cijfers 9; 8,5; 7 en 8,5. Finn wil na de vijfde toets gemiddeld een 8 staan. Welk cijfer moet Finn minstens halen?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 7,
   "eenheid": "",
   "stappen": [
    "Nodig in totaal: 5 × 8 = 40.",
    "Nu heeft Finn: 9 + 8,5 + 7 + 8,5 = 33.",
    "Finn moet minstens halen: 40 − 33 = 7."
   ]
  },
  {
   "ld": "X5.trein",
   "niv": 5,
   "soort": "basis",
   "dom": "M",
   "punt": "Rekenen met tijd",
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
   "eenheid": "minuten",
   "stappen": [
    "Van 8:50 tot 9:00: 10 minuten",
    "Van 9:00 tot 10:36: 96 minuten",
    "Samen: 10 + 96 = 106"
   ]
  },
  {
   "ld": "G05.cijferkeer",
   "niv": 5,
   "soort": "basis",
   "dom": "G",
   "punt": "Onder elkaar vermenigvuldigen",
   "vorm": "open",
   "vraag": "Reken onder elkaar uit: <b>63 × 23</b>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 1449,
   "eenheid": "",
   "stappen": [
    "63 × 3 = 189",
    "63 × 20 = 1260",
    "189 + 1260 = 1449"
   ]
  },
  {
   "ld": "M06.hoeken",
   "niv": 6,
   "soort": "basis",
   "dom": "M",
   "punt": "Hoeken in graden",
   "vorm": "mc",
   "vraag": "Een wijzer draait een heel rondje. Hij heeft al 129° gedraaid. Hoeveel graden moet hij nog?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "2310 graden",
     "goed": false,
     "fb": "Je schreef een 0 te veel."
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
     "fb": "Reken 360 − 129 nog eens: 300 − 100 = 200 en 60 − 29 = 31."
    }
   ],
   "antw": 231,
   "eenheid": "graden",
   "stappen": [
    "Samen is het 360°",
    "360 − 129 = 231"
   ]
  },
  {
   "ld": "G3.negatief",
   "niv": 7,
   "soort": "pittig",
   "dom": "G",
   "punt": "Rekenen met negatieve getallen",
   "vorm": "mc",
   "vraag": "Je bent in Lapland. 's Nachts is het −11 °C en overdag 3 °C. Hoeveel graden is het verschil?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "8 °C",
     "goed": false,
     "fb": "Je trok 3 van 11 af. Van −11 naar 0 is al 11 graden."
    },
    {
     "t": "15 °C",
     "goed": false,
     "fb": "Je telde de 0 dubbel."
    },
    {
     "t": "14 °C",
     "goed": true,
     "fb": ""
    },
    {
     "t": "−8 °C",
     "goed": false,
     "fb": "Je trok de getallen zonder minteken van elkaar af. Onder nul tellen de graden óók mee."
    }
   ],
   "antw": 14,
   "eenheid": "°C",
   "stappen": [
    "Van −11 naar 0: 11 graden",
    "Van 0 naar 3: 3 graden",
    "Samen: 11 + 3 = 14"
   ]
  },
  {
   "ld": "V1.vtabel",
   "niv": 5,
   "soort": "basis",
   "dom": "V",
   "punt": "Rekenen met een verhoudingstabel",
   "vorm": "open",
   "vraag": "4 T-shirts voor het sportteam kosten samen € 12,-. Hoeveel kosten 9 T-shirts?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 27,
   "eenheid": "€",
   "stappen": [
    "4 T-shirts kosten € 12",
    "1 stuk: 12 : 4 = € 3",
    "9 stuks: 9 × 3 = € 27"
   ]
  },
  {
   "ld": "V1.verdelen",
   "niv": 5,
   "soort": "basis",
   "dom": "V",
   "punt": "Eerlijk verdelen in een verhouding",
   "vorm": "mc",
   "vraag": "Yara en Milan verdienen samen € 45,- met de flessenactie. Yara werkte 4 uur en Milan 5 uur. Ze verdelen het geld in de verhouding 4 : 5. Hoeveel krijgt Milan?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "€ 25,-",
     "goed": true,
     "fb": ""
    },
    {
     "t": "€ 20,-",
     "goed": false,
     "fb": "Dat is het deel van Yara."
    },
    {
     "t": "€ 5,-",
     "goed": false,
     "fb": "Dat is 1 deel. Milan krijgt er 5."
    },
    {
     "t": "€ 22,50",
     "goed": false,
     "fb": "Eerlijk delen betekent hier niet: allebei de helft. Wie langer werkt, krijgt meer."
    }
   ],
   "antw": 25,
   "eenheid": "€",
   "stappen": [
    "Samen 4 + 5 = 9 delen",
    "1 deel = 45 : 9 = € 5",
    "Milan: 5 × 5 = € 25"
   ]
  },
  {
   "ld": "V06.procentstijging",
   "niv": 6,
   "soort": "pittig",
   "dom": "V",
   "punt": "Hoeveel procent iets duurder wordt",
   "vorm": "mc",
   "vraag": "Een abonnement op een app kostte eerst € 12,-. Nu kost het € 15,-. Met hoeveel procent is de prijs gestegen?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "125%",
     "goed": false,
     "fb": "Dat is de nieuwe prijs in procenten van de oude. Trek er 100% vanaf."
    },
    {
     "t": "20%",
     "goed": false,
     "fb": "Je deelde door de nieuwe prijs. Een stijging vergelijk je met de oude prijs."
    },
    {
     "t": "3%",
     "goed": false,
     "fb": "Dat is hoeveel euro erbij kwam, niet hoeveel procent."
    },
    {
     "t": "25%",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": 25,
   "eenheid": "%",
   "stappen": [
    "Erbij: € 15,- − € 12,- = € 3,-",
    "3 van de 12 = 3 : 12 = 0,25",
    "0,25 = 25%"
   ]
  },
  {
   "ld": "V3.snelheid",
   "niv": 7,
   "soort": "pittig",
   "dom": "V",
   "punt": "De gemiddelde snelheid",
   "vorm": "open",
   "vraag": "Je fietst naar de sportclub: 3 km in 12 minuten. Wat is je gemiddelde snelheid in km/u?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 15,
   "eenheid": "km/u",
   "stappen": [
    "12 minuten → 3 km",
    "60 minuten is 5 keer zo lang",
    "3 × 5 = 15 km/u"
   ]
  },
  {
   "ld": "M1.tijd",
   "niv": 5,
   "soort": "basis",
   "dom": "M",
   "punt": "Rekenen met tijd",
   "vorm": "open",
   "vraag": "De wedstrijd begint om 15:15 en is afgelopen om 17:08. Hoeveel minuten duurt het?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 113,
   "eenheid": "min",
   "stappen": [
    "Van 15:15 naar 16:00: 45 minuten",
    "Van 16:00 naar 17:00: 60 minuten",
    "Van 17:00 naar 17:08: 8 minuten",
    "Samen: 45 + 60 + 8 = 113 minuten"
   ]
  },
  {
   "ld": "M2.inhoud",
   "niv": 6,
   "soort": "pittig",
   "dom": "M",
   "punt": "De inhoud in liters",
   "vorm": "mc",
   "vraag": "Een opbergbak is 80 cm lang, 20 cm breed en 40 cm hoog. Hoeveel liter past erin?",
   "fig": "<svg class=\"fig\" viewBox=\"0 0 454.75 194.75\" role=\"img\"  xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M100 44.75 h220 v110 h-220 Z\" class=\"vlak a\"/><path d=\"M100 44.75 l24.75 -24.75 h220 l-24.75 24.75 Z\" class=\"vlak b\"/><path d=\"M320 44.75 l24.75 -24.75 v110 l-24.75 24.75 Z\" class=\"vlak c\"/><text x=\"210\" y=\"180.75\" text-anchor=\"middle\" class=\"\" >80 cm</text><text x=\"344.375\" y=\"148.75\" text-anchor=\"start\" class=\"\" >20 cm</text><text x=\"90\" y=\"105.75\" text-anchor=\"end\" class=\"\" >40 cm</text></svg>",
   "tekst": "",
   "opties": [
    {
     "t": "640 liter",
     "goed": false,
     "fb": "Een liter is 1000 cm³, niet 100."
    },
    {
     "t": "64 liter",
     "goed": true,
     "fb": ""
    },
    {
     "t": "140 liter",
     "goed": false,
     "fb": "Bij inhoud vermenigvuldig je lengte, breedte en hoogte."
    },
    {
     "t": "64.000 liter",
     "goed": false,
     "fb": "Dat zijn cm³. Een liter is 1000 cm³."
    }
   ],
   "antw": 64,
   "eenheid": "liter",
   "stappen": [
    "80 × 20 × 40 = 64.000 cm³",
    "1 liter = 1000 cm³",
    "64.000 : 1000 = 64 liter"
   ]
  },
  {
   "ld": "M3.driehoek",
   "niv": 7,
   "soort": "pittig",
   "dom": "M",
   "punt": "De oppervlakte van een driehoek",
   "vorm": "open",
   "vraag": "Een stuk tuin heeft de vorm van een rechthoekige driehoek. De zijden langs de rechte hoek zijn 11 m en 3 m. Hoe groot is de oppervlakte?",
   "fig": "<svg class=\"fig\" viewBox=\"0 0 460 143.27272727272725\" role=\"img\"  xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M70 20 L70 107.27272727272727 L390 107.27272727272727 Z\" class=\"vlak a\"/><path d=\"M70 91.27272727272727 h16 v16\" class=\"lijn\"/><text x=\"230\" y=\"133.27272727272725\" text-anchor=\"middle\" class=\"\" >11 m</text><text x=\"60\" y=\"69.63636363636363\" text-anchor=\"end\" class=\"\" >3 m</text><text x=\"244\" y=\"55.63636363636363\" text-anchor=\"start\" class=\"\" ></text></svg>",
   "tekst": "",
   "opties": null,
   "antw": 16.5,
   "eenheid": "m²",
   "stappen": [
    "Rechthoek eromheen: 11 × 3 = 33 m²",
    "Driehoek is de helft: 33 : 2 = 16,5 m²"
   ]
  },
  {
   "ld": "B1.tabel",
   "niv": 5,
   "soort": "basis",
   "dom": "B",
   "punt": "Het gemiddelde uit een tabel",
   "vorm": "open",
   "vraag": "Thijs houdt bij hoeveel euro er per maand op de spaarrekening komt.<div class=\"vtabel\"><table class=\"vtab\"><tbody><tr><th>Maand</th><td>mei</td><td>juni</td><td>juli</td><td>augustus</td><td>september</td></tr><tr><th>Gespaard (€)</th><td>15</td><td>45</td><td>75</td><td>75</td><td>30</td></tr></tbody></table></div>Hoeveel euro spaarde Thijs gemiddeld per maand?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 48,
   "eenheid": "€",
   "stappen": [
    "Tel alle bedragen op: 15 + 45 + 75 + 75 + 30 = 240.",
    "Deel door het aantal maanden: 240 : 5 = € 48."
   ]
  },
  {
   "ld": "eigen.kaars",
   "niv": 6,
   "soort": "pittig",
   "dom": "B",
   "punt": "Rekenen met een vaste afname",
   "vorm": "open",
   "vraag": "Een kaars is 24 cm lang. Elk uur brandt er 1,5 cm van op. Na hoeveel uur is de kaars nog 9 cm lang?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 10,
   "eenheid": "uur",
   "stappen": [
    "Er moet 24 − 9 = 15 cm opbranden.",
    "Elk uur brandt er 1,5 cm op: 15 : 1,5 = 10 uur."
   ]
  },
  {
   "ld": "B2.dienstregeling",
   "niv": 6,
   "soort": "pittig",
   "dom": "B",
   "punt": "Een reis plannen met een dienstregeling",
   "vorm": "mc",
   "vraag": "Hier zie je de dienstregeling van een buslijn.<div class=\"vtabel\"><table class=\"vtab\"><tbody><tr><th>Halte</th><td>Station</td><td>Centrum</td><td>Sporthal</td><td>School</td><td>Zwembad</td></tr><tr><th>Rit 1</th><td>8:32</td><td>8:36</td><td>8:41</td><td>8:44</td><td>8:51</td></tr><tr><th>Rit 2</th><td>8:47</td><td>8:51</td><td>8:56</td><td>8:59</td><td>9:06</td></tr><tr><th>Rit 3</th><td>9:02</td><td>9:06</td><td>9:11</td><td>9:14</td><td>9:21</td></tr></tbody></table></div>Je staat om 8:40 bij de halte Centrum. Je moet om 9:10 bij het Zwembad zijn. Welke rit neem je?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "Rit 1",
     "goed": false,
     "fb": "Rit 1 is om 8:36 al bij Centrum vertrokken."
    },
    {
     "t": "Rit 2",
     "goed": true,
     "fb": ""
    },
    {
     "t": "Rit 3",
     "goed": false,
     "fb": "Rit 3 komt pas om 9:21 bij het Zwembad. Dan ben je te laat."
    }
   ],
   "antw": null,
   "eenheid": "",
   "stappen": [
    "Je bent om 8:40 bij Centrum. Rit 1 is daar om 8:36 al weg.",
    "Rit 2 is om 8:51 bij Centrum en om 9:06 bij het Zwembad. Dat is op tijd.",
    "Rit 3 is pas om 9:21 bij het Zwembad. Dan ben je te laat."
   ]
  },
  {
   "ld": "B3.mediaan",
   "niv": 7,
   "soort": "pittig",
   "dom": "B",
   "punt": "De mediaan vinden",
   "vorm": "open",
   "vraag": "Dit zijn de aantallen doelpunten per wedstrijd van een team: 0, 5, 4, 0, 1, 6. Wat is de mediaan?",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": 2.5,
   "eenheid": "",
   "stappen": [
    "Op volgorde: 0, 0, 1, 4, 5, 6",
    "De middelste twee: 1 en 4, gemiddeld 2,5"
   ]
  }
 ],
 "taal": [
  {
   "ld": "S6.ww-bn",
   "niv": 6,
   "soort": "pittig",
   "dom": "W",
   "punt": "Het voltooid deelwoord voor een zelfstandig naamwoord",
   "vorm": "open",
   "vraag": "<b class=\"ot-opdr\">Schrijf de goede vorm.</b><br><i>Dit is het ___ (ontdekken) geheim.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "ontdekte",
   "eenheid": "",
   "stappen": [
    "Het woord staat vóór een zelfstandig naamwoord: het ontdekte geheim. Dan neem je het voltooid deelwoord (ontdekt) en zet je er een e achter: ontdekte."
   ]
  },
  {
   "ld": "S5.leestekens",
   "niv": 5,
   "soort": "basis",
   "dom": "L",
   "punt": "Leestekens als iemand iets zegt",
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
   "eenheid": "",
   "stappen": [
    "Het uitroepteken hoort bij wat de buurman roept. Dus staat het binnen de aanhalingstekens. Daarna komt geen komma meer. Wat iemand zegt, begint met een hoofdletter."
   ]
  },
  {
   "ld": "S6.tussen-n",
   "niv": 6,
   "soort": "pittig",
   "dom": "S",
   "punt": "Samengestelde woorden met of zonder tussen-n",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Welk woord past en is goed geschreven?</b><br><i>Een <span class=\"gat\"></span> kan gevaarlijk zijn.</i>",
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
   "eenheid": "",
   "stappen": [
    "Slang heeft alleen het meervoud slangen. Dan schrijf je -en- in het midden: slangenbeet."
   ]
  },
  {
   "ld": "S6.ww-mix",
   "niv": 6,
   "soort": "pittig",
   "dom": "W",
   "punt": "Werkwoorden: d, t of dt",
   "vorm": "open",
   "vraag": "<b class=\"ot-opdr\">Schrijf de goede vorm van het werkwoord.</b><br><i>Morgen ___ (beantwoorden) u de vraag.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "beantwoordt",
   "eenheid": "",
   "stappen": [
    "Het onderwerp is u. Bij u schrijf je de stam + t: beantwoord + t = beantwoordt."
   ]
  },
  {
   "ld": "S7.saboteur",
   "niv": 7,
   "soort": "pittig",
   "dom": "W",
   "punt": "Een fout vinden in een tekst",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Lees de tekst over het schoolplein.</b><br><span class=\"zinnr\">1</span> Ons schoolplein is grijs en kaal.<br><span class=\"zinnr\">2</span> Er staat bijna geen boom.<br><span class=\"zinnr\">3</span> De school wil een groener schoolplein.<br><span class=\"zinnr\">4</span> De leerlingenraad verzamelden vorige maand ideeën.<br><span class=\"zinnr\">5</span> Er komen bomen, bankjes en een moestuin.<br><span class=\"zinnr\">6</span> De werkzaamheden beginnen in april.<br><b>In welke zin staat een fout?</b>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "Zin 1",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Het onderwerp (de leerlingenraad) is enkelvoud: verzamelde, zonder n."
    },
    {
     "t": "Zin 2",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Het onderwerp (de leerlingenraad) is enkelvoud: verzamelde, zonder n."
    },
    {
     "t": "Zin 3",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Het onderwerp (de leerlingenraad) is enkelvoud: verzamelde, zonder n."
    },
    {
     "t": "Zin 4",
     "goed": true,
     "fb": ""
    },
    {
     "t": "Zin 5",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Het onderwerp (de leerlingenraad) is enkelvoud: verzamelde, zonder n."
    },
    {
     "t": "Zin 6",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Het onderwerp (de leerlingenraad) is enkelvoud: verzamelde, zonder n."
    }
   ],
   "antw": null,
   "eenheid": "",
   "stappen": [
    "In zin 4 is het onderwerp de leerlingenraad. Dat is één raad. Dan hoort er een enkelvoud bij: de leerlingenraad verzamelde."
   ]
  },
  {
   "ld": "S6.apostrof",
   "niv": 6,
   "soort": "basis",
   "dom": "S",
   "punt": "Meervoud met 's",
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
     "fb": "-en past niet na een klinker als y. Het is baby's."
    },
    {
     "t": "babys",
     "goed": false,
     "fb": "Na een y komt 's."
    }
   ],
   "antw": "baby's",
   "eenheid": "",
   "stappen": [
    "Baby eindigt op een y. Dan krijgt het meervoud een apostrof + s, zodat je de klank goed blijft lezen: baby's."
   ]
  },
  {
   "ld": "S6.getallen",
   "niv": 6,
   "soort": "pittig",
   "dom": "S",
   "punt": "Getallen in letters schrijven",
   "vorm": "open",
   "vraag": "Schrijf in letters: 22",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "tweeëntwintig",
   "eenheid": "",
   "stappen": [
    "Getallen tot duizend schrijf je aan elkaar. In twee-en komen twee e's tegen elkaar. Dan krijgt de tweede e een trema: tweeëntwintig."
   ]
  },
  {
   "ld": "Z6.formuleren",
   "niv": 6,
   "soort": "pittig",
   "dom": "Z",
   "punt": "Werkwoordspelling: hij of zij wordt",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Lees de tekst.</b><br><span class=\"zinnr\">1</span> Ons team speelt zaterdag een toernooi.<br><span class=\"zinnr\">2</span> We moeten om acht uur verzamelen.<br><span class=\"zinnr\">3</span> Mijn moeder word die dag extra vroeg wakker.<br><span class=\"zinnr\">4</span> Na afloop eten we samen friet.<br><b>In welke zin staat een fout?</b>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "Zin 1",
     "goed": false,
     "fb": "Deze zin is goed. Kijk nog eens naar zin 3: bij hij of zij komt er een t achter de stam: zij wordt."
    },
    {
     "t": "Zin 2",
     "goed": false,
     "fb": "Deze zin is goed. Kijk nog eens naar zin 3: bij hij of zij komt er een t achter de stam: zij wordt."
    },
    {
     "t": "Zin 3",
     "goed": true,
     "fb": ""
    },
    {
     "t": "Zin 4",
     "goed": false,
     "fb": "Deze zin is goed. Kijk nog eens naar zin 3: bij hij of zij komt er een t achter de stam: zij wordt."
    }
   ],
   "antw": null,
   "eenheid": "",
   "stappen": [
    "In zin 3 is het onderwerp mijn moeder (zij). Bij zij schrijf je de stam + t: word + t = wordt."
   ]
  },
  {
   "ld": "S5.meervoud",
   "niv": 5,
   "soort": "basis",
   "dom": "S",
   "punt": "Meervoud: -s, -'s of -en",
   "vorm": "mc",
   "vraag": "Wat is het meervoud van <b>pyjama</b>?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "pyjamas",
     "goed": false,
     "fb": "Zonder apostrof lees je de a kort. Daarom pyjama's."
    },
    {
     "t": "pyjamaas",
     "goed": false,
     "fb": "Pyjamaas bestaat niet. Na een a aan het eind komt 's."
    },
    {
     "t": "pyjama's",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": "pyjama's",
   "eenheid": "",
   "stappen": [
    "Pyjama eindigt op een a. Met alleen een s lees je de a kort. Daarom schrijf je apostrof + s: pyjama's."
   ]
  },
  {
   "ld": "S7.engels",
   "niv": 7,
   "soort": "pittig",
   "dom": "W",
   "punt": "Engelse werkwoorden in het Nederlands",
   "vorm": "open",
   "vraag": "<b class=\"ot-opdr\">Schrijf de goede vorm.</b><br><i>Hij heeft de foto <span class=\"gat\"></span> (liken).</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "geliket",
   "eenheid": "",
   "stappen": [
    "Een Engels werkwoord vervoeg je als een Nederlands werkwoord. De stam is like. Je hoort aan het eind een k. De k zit in 't kofschip, dus: ge + like + t = geliket."
   ]
  },
  {
   "ld": "S5.ww-vd",
   "niv": 5,
   "soort": "basis",
   "dom": "W",
   "punt": "Voltooid deelwoord: d of t",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Kies het voltooid deelwoord.</b><br><i>De kinderen hebben de tas ___ (pakken).</i>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "gepakt",
     "goed": true,
     "fb": ""
    },
    {
     "t": "gepakd",
     "goed": false,
     "fb": "Verleng het woord: de gepakte … (je hoort een t). Of gebruik 't kofschip: k zit wél in 't kofschip."
    },
    {
     "t": "pakt",
     "goed": false,
     "fb": "Het voltooid deelwoord begint hier met ge-."
    }
   ],
   "antw": "gepakt",
   "eenheid": "",
   "stappen": [
    "De stam is pak. De k zit in 't kofschip, dus het voltooid deelwoord eindigt op een t: ge + pak + t = gepakt."
   ]
  },
  {
   "ld": "S7.hoofdletters",
   "niv": 7,
   "soort": "basis",
   "dom": "L",
   "punt": "Hoofdletters bij namen",
   "vorm": "mc",
   "vraag": "Welke zin is goed?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "In de Tweede wereldoorlog werd Rotterdam gebombardeerd.",
     "goed": false,
     "fb": "Tweede Wereldoorlog is een naam: alle woorden met een hoofdletter."
    },
    {
     "t": "In de tweede wereldoorlog werd Rotterdam gebombardeerd.",
     "goed": false,
     "fb": "Een bekende historische gebeurtenis is een naam."
    },
    {
     "t": "In de tweede Wereldoorlog werd Rotterdam gebombardeerd.",
     "goed": false,
     "fb": "Tweede Wereldoorlog is een naam: alle woorden met een hoofdletter."
    },
    {
     "t": "In de Tweede Wereldoorlog werd Rotterdam gebombardeerd.",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": "In de Tweede Wereldoorlog werd Rotterdam gebombardeerd.",
   "eenheid": "",
   "stappen": [
    "De Tweede Wereldoorlog is de naam van een gebeurtenis. Elk deel van zo'n naam krijgt een hoofdletter."
   ]
  },
  {
   "ld": "S5.ww-vt",
   "niv": 5,
   "soort": "basis",
   "dom": "W",
   "punt": "Verleden tijd: -te of -de ('t kofschip)",
   "vorm": "open",
   "vraag": "<b class=\"ot-opdr\">Schrijf de verleden tijd.</b><br><i>Vorige zomer ___ (reizen) ik door Spanje.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "reisde",
   "eenheid": "",
   "stappen": [
    "Vorige zomer is voorbij, dus verleden tijd. De stam is reis (van reizen: je hoort een z). De z zit niet in 't kofschip, dus stam + de: reisde."
   ]
  },
  {
   "ld": "S7.homofonen",
   "niv": 7,
   "soort": "basis",
   "dom": "W",
   "punt": "Werkwoorden die hetzelfde klinken",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Welke vorm is goed?</b><br><i>Ik ___ het niet erg. (vinden)</i>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "vint",
     "goed": false,
     "fb": "De stam van vinden is vind, met een d."
    },
    {
     "t": "vind",
     "goed": true,
     "fb": ""
    },
    {
     "t": "vindt",
     "goed": false,
     "fb": "Bij ik geen t."
    },
    {
     "t": "vinden",
     "goed": false,
     "fb": "Bij ik schrijf je alleen de stam: vind."
    }
   ],
   "antw": "vind",
   "eenheid": "",
   "stappen": [
    "Het onderwerp is ik. Bij ik schrijf je alleen de stam: ik vind."
   ]
  },
  {
   "ld": "S7.bijvnw",
   "niv": 7,
   "soort": "basis",
   "dom": "S",
   "punt": "Bijvoeglijk naamwoord: met of zonder -e",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Welk woord is goed?</b><br><i>De ___ jongen helpt zijn opa. (lief)</i>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "lief",
     "goed": false,
     "fb": "Voor een woord met de of voor meer dingen komt er een e achter: de lieve jongen."
    },
    {
     "t": "liefe",
     "goed": false,
     "fb": "Met een e erachter wordt de f een v: lieve."
    },
    {
     "t": "lieve",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": null,
   "eenheid": "",
   "stappen": [
    "Jongen is een de-woord. Dan krijgt lief een e erachter. De f wordt dan een v: de lieve jongen."
   ]
  },
  {
   "ld": "S5.ww-jij",
   "niv": 5,
   "soort": "pittig",
   "dom": "W",
   "punt": "Het werkwoord als jij achter het werkwoord staat",
   "vorm": "open",
   "vraag": "<b class=\"ot-opdr\">Schrijf de goede vorm van het werkwoord.</b><br><i>Elke zaterdag ___ (rijden) jij op een paard.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "rijd",
   "eenheid": "",
   "stappen": [
    "Jij staat hier achter het werkwoord. Dan schrijf je alleen de stam, zonder t: rijd jij. (Wel: jij rijdt.)"
   ]
  },
  {
   "ld": "Z7.hunhen",
   "niv": 7,
   "soort": "pittig",
   "dom": "Z",
   "punt": "Hun of hen: na een voorzetsel hen, anders hun",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Welk woord past?</b><br><i>Ik heb ___ een cadeau gegeven.</i>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "hun",
     "goed": true,
     "fb": ""
    },
    {
     "t": "hen",
     "goed": false,
     "fb": "Hier krijgen ze iets: dan is het hun. Hen gebruik je na een voorzetsel (aan hen) of als ze zelf iets ondergaan (ik zie hen)."
    },
    {
     "t": "zij",
     "goed": false,
     "fb": "Zij doen hier niets zelf. Ze krijgen iets: dan is het hun."
    }
   ],
   "antw": "hun",
   "eenheid": "",
   "stappen": [
    "Ze krijgen iets, en er staat geen voorzetsel voor. Dan gebruik je hun: ik heb hun een cadeau gegeven."
   ]
  },
  {
   "ld": "S6.saboteur",
   "niv": 6,
   "soort": "pittig",
   "dom": "W",
   "punt": "Een fout vinden in een tekst",
   "vorm": "mc",
   "vraag": "<b class=\"ot-opdr\">Lees de tekst over de verjaardag.</b><br><span class=\"zinnr\">1</span> Bij ons thuis was het feest.<br><span class=\"zinnr\">2</span> Mijn broer is gisteren twaalf geworden.<br><span class=\"zinnr\">3</span> Hij had zelf een grote taart besteldt.<br><span class=\"zinnr\">4</span> Al zijn vrienden kwamen langs.<br><span class=\"zinnr\">5</span> Het was een gezellige dag.<br><b>In welke zin staat een fout?</b>",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "Zin 1",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Voltooid deelwoord: verleng het woord, de bestelde taart. Je hoort een d. Een voltooid deelwoord eindigt nooit op dt."
    },
    {
     "t": "Zin 2",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Voltooid deelwoord: verleng het woord, de bestelde taart. Je hoort een d. Een voltooid deelwoord eindigt nooit op dt."
    },
    {
     "t": "Zin 3",
     "goed": true,
     "fb": ""
    },
    {
     "t": "Zin 4",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Voltooid deelwoord: verleng het woord, de bestelde taart. Je hoort een d. Een voltooid deelwoord eindigt nooit op dt."
    },
    {
     "t": "Zin 5",
     "goed": false,
     "fb": "Deze zin is goed. Tip voor de foute zin: Voltooid deelwoord: verleng het woord, de bestelde taart. Je hoort een d. Een voltooid deelwoord eindigt nooit op dt."
    }
   ],
   "antw": null,
   "eenheid": "",
   "stappen": [
    "In zin 3 is besteld een voltooid deelwoord (hij had ... besteld). De stam is bestel. De l zit niet in 't kofschip, dus eindigt het op een d: besteld."
   ]
  }
 ],
 "lezen": {
  "teksten": [
   {
    "id": "n6-vk-3",
    "titel": "Zichtbaar",
    "al": [
     [
      "Het is half acht als Mees de deur uitgaat.",
      "Het is november en nog bijna donker.",
      "Zijn nieuwe school ligt elf kilometer verderop, en hij fietst samen met drie klasgenoten.",
      "Sinds een week heeft hij een fluorescerend hesje in zijn tas, gekregen van zijn moeder.",
      "Hij heeft het nog geen enkele keer aangehad.",
      "Zijn moeder had hem ook gewaarschuwd voor de drukke provinciale weg.",
      "Bij het ontbijt twijfelde hij nog even.",
      "Toch stopte hij het hesje weer onder in zijn tas."
     ],
     [
      "\"Zo'n ding is echt niet cool\", had Daan gezegd toen Mees het hesje liet zien.",
      "De anderen hadden gelachen.",
      "Dus bleef het hesje in de tas.",
      "Niemand wilde de enige zijn met zo'n opvallend geel ding."
     ],
     [
      "Bij de provinciale weg moeten ze oversteken.",
      "Er komt een vrachtwagen aan.",
      "De chauffeur remt pas op het laatste moment, vlak voor Daan, die voorop fietst.",
      "Daans achterlampje doet het niet, en hij draagt een zwarte jas.",
      "Iedereen schrikt zich rot.",
      "De vrachtwagenchauffeur schudt zijn hoofd en rijdt langzaam verder.",
      "Het duurt minutenlang voordat de vrienden weer normaal durven door te fietsen."
     ],
     [
      "Die middag fietsen ze zwijgend naar huis.",
      "Bij de kruising stopt Mees.",
      "Hij pakt zijn hesje uit zijn tas en trekt het aan.",
      "Hij zegt niets, maar hij voelt de blikken van de anderen.",
      "Een paar seconden later kijkt Daan naar zijn eigen zwarte jas.",
      "\"Mijn vader heeft er ook nog een in de schuur\", mompelt hij."
     ]
    ],
    "vragen": [
     {
      "soort": "pittig",
      "vh": "infereren",
      "vorm": "mc",
      "v": "Waarom draagt Mees zijn hesje eerst niet?",
      "uitleg": "Daan vond hesjes niet cool en de anderen lachten. Mees wil niet uitgelachen worden, dus laat hij het hesje in zijn tas.",
      "o": [
       {
        "t": "Het hesje is te klein en zit niet lekker."
       },
       {
        "t": "Hij is bang dat ze hem uitlachen.",
        "ok": 1
       },
       {
        "t": "Hij is het hesje vergeten."
       },
       {
        "t": "Het is nog niet donker."
       }
      ],
      "bij": [
       1,
       3
      ]
     },
     {
      "soort": "basis",
      "vh": "bewaken",
      "vorm": "wn",
      "v": "De moeder van Mees heeft het hesje gekocht in een winkel vlak bij school.",
      "uitleg": "De tekst zegt alleen dat Mees het hesje van zijn moeder kreeg. Waar ze het kocht, staat er niet.",
      "ok": "staat"
     },
     {
      "soort": "basis",
      "vh": "woord",
      "vorm": "mc",
      "v": "Wat betekent \"mompelt\" in de laatste zin?",
      "uitleg": "Mompelen is zacht en onduidelijk praten. Daan geeft niet graag toe dat hij van gedachten is veranderd.",
      "o": [
       {
        "t": "Zegt luid en duidelijk",
        "ok": false
       },
       {
        "t": "Zegt zacht en onduidelijk",
        "ok": true
       },
       {
        "t": "Vraagt het aan zijn vader",
        "ok": false
       },
       {
        "t": "Zegt het lachend tegen de anderen",
        "ok": false
       }
      ],
      "bij": [
       3,
       5
      ]
     },
     {
      "soort": "basis",
      "vh": "infereren",
      "vorm": "klik",
      "v": "Klik op de zin die verklaart waarom de chauffeur Daan pas zo laat ziet.",
      "uitleg": "Daans achterlampje doet het niet en hij draagt een zwarte jas in het donker. Daardoor ziet de chauffeur hem pas laat.",
      "ok": [
       [
        2,
        3
       ],
       [
        0,
        1
       ]
      ],
      "al": null
     },
     {
      "soort": "pittig",
      "vh": "structuur",
      "vorm": "mc",
      "v": "Wat is de boodschap van dit verhaal?",
      "uitleg": "Eerst wilden ze geen hesje omdat het niet cool was. Na de schrik kiezen ze toch voor veiligheid.",
      "o": [
       {
        "t": "Vrachtwagenchauffeurs moeten beter opletten bij een oversteekplaats.",
        "ok": false
       },
       {
        "t": "Met vrienden fietsen is gezelliger dan alleen.",
        "ok": false
       },
       {
        "t": "Veiligheid is belangrijker dan wat anderen cool vinden.",
        "ok": true
       },
       {
        "t": "Een school die ver weg ligt, is niet handig.",
        "ok": false
       }
      ]
     }
    ]
   },
   {
    "id": "n6-dw-2",
    "titel": "Waarom eenden geen last hebben van koude voeten",
    "al": [
     [
      "Het vriest al dagen, en op de vijver in het park staan eenden gewoon op het ijs.",
      "Wie zelf op blote voeten over ijs loopt, heeft binnen een minuut pijn van de kou.",
      "Hoe kan het dat eenden daar geen last van hebben?"
     ],
     [
      "Het antwoord zit in hun bloedvaten.",
      "In de poten van een eend lopen de bloedvaten van en naar het lichaam vlak naast elkaar.",
      "Warm bloed dat van het lichaam naar de voeten stroomt, geeft onderweg zijn warmte af aan het koude bloed dat terugstroomt.",
      "Dat heet het tegenstroomprincipe."
     ],
     [
      "Daardoor komt er maar weinig warmte in de voeten zelf.",
      "Die blijven koud, net boven het vriespunt.",
      "Dat klinkt vervelend, maar het is juist slim.",
      "Koude voeten verliezen namelijk veel minder warmte aan het ijs dan warme voeten.",
      "Zo blijft de warmte in het lichaam, waar de eend die warmte het hardst nodig heeft."
     ],
     [
      "Eenden hebben nog een trucje.",
      "Soms zie je ze op één poot staan, met de andere poot weggestopt tussen hun veren.",
      "Of ze gaan liggen en dekken hun poten helemaal toe.",
      "Zo verliezen ze nog minder lichaamswarmte."
     ],
     [
      "Het tegenstroomprincipe komt niet alleen bij eenden voor.",
      "Ook pinguïns en dolfijnen gebruiken het.",
      "En ingenieurs hebben het afgekeken: in sommige ventilatiesystemen van huizen wordt koude buitenlucht op dezelfde manier verwarmd door warme lucht die naar buiten gaat.",
      "Zo helpt een slimme oplossing uit de natuur ook mensen om energie te besparen."
     ]
    ],
    "vragen": [
     {
      "soort": "basis",
      "vh": "structuur",
      "vorm": "mc",
      "v": "Welke vraag staat centraal in deze tekst?",
      "uitleg": "Alinea 1 eindigt met de vraag hoe eenden geen last hebben van de kou. De rest van de tekst geeft het antwoord.",
      "o": [
       {
        "t": "Waarom vriest een vijver dicht?"
       },
       {
        "t": "Hoe werkt de ventilatie in een huis als het buiten koud is?"
       },
       {
        "t": "Waarom staan eenden op één poot?"
       },
       {
        "t": "Hoe kan een eend op ijs staan zonder kou te lijden?",
        "ok": 1
       }
      ],
      "bij": [
       0,
       2
      ]
     },
     {
      "soort": "pittig",
      "vh": "woord",
      "vorm": "klik",
      "v": "Klik op de zin die uitlegt hoe het tegenstroomprincipe werkt.",
      "uitleg": "Warm bloed gaat naar de voeten. Het geeft zijn warmte af aan het koude bloed dat terugstroomt. Dat is het tegenstroomprincipe.",
      "ok": [
       [
        1,
        1
       ],
       [
        1,
        2
       ]
      ],
      "al": null
     },
     {
      "soort": "pittig",
      "vh": "signaal",
      "vorm": "mc",
      "v": "In alinea 3 staat: \"Dat klinkt vervelend, maar het is juist slim.\" Wat doet de zin daarna?",
      "uitleg": "\"Namelijk\" kondigt een uitleg of reden aan. De zin legt uit waarom koude voeten slim zijn: ze verliezen minder warmte.",
      "o": [
       {
        "t": "Hij legt uit waarom het slim is.",
        "ok": 1
       },
       {
        "t": "Hij geeft een voorbeeld van een ander dier."
       },
       {
        "t": "Hij zegt waarom het vervelend is."
       },
       {
        "t": "Hij vat de tekst samen."
       }
      ],
      "bij": [
       2,
       3
      ]
     },
     {
      "soort": "pittig",
      "vh": "kritisch",
      "vorm": "mc",
      "v": "Waarom noemt de schrijver aan het eind ventilatiesystemen in huizen?",
      "uitleg": "Ingenieurs hebben het principe afgekeken van de natuur. De schrijver laat zien dat de natuur ons op ideeën brengt. Hij wil niets verkopen.",
      "o": [
       {
        "t": "Om uit te leggen hoe je een ventilatiesysteem in je huis bouwt",
        "ok": false
       },
       {
        "t": "Om te laten zien dat eenden het idee van mensen hebben afgekeken",
        "ok": false
       },
       {
        "t": "Om te zeggen dat ventilatiesystemen slecht zijn voor eenden",
        "ok": false
       },
       {
        "t": "Om te laten zien dat mensen het idee uit de natuur gebruiken",
        "ok": true
       }
      ],
      "bij": [
       4,
       2
      ]
     },
     {
      "soort": "pittig",
      "vh": "infereren",
      "vorm": "wn",
      "v": "Als de voeten van een eend warm waren, zou de eend meer warmte verliezen.",
      "uitleg": "Warme voeten verliezen veel meer warmte aan het ijs. De eend zou dan meer warmte kwijtraken.",
      "ok": "waar",
      "bij": [
       2,
       3
      ]
     }
    ]
   },
   {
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
      "Alle andere soorten zijn wilde bijen, en de helft daarvan is bedreigd.",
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
      "Wie bijen echt wil helpen, kan volgens deze onderzoekers beter zorgen voor meer bloemen en nestplekken.",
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
      "soort": "pittig",
      "vh": "structuur",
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
      "uitleg": "Veel bijenkasten kunnen wilde bijen benadelen, legt de tekst uit. Hij raadt aan om voor meer bloemen te zorgen.",
      "bij": [
       3,
       0
      ]
     },
     {
      "soort": "pittig",
      "vh": "signaal",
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
      "uitleg": "\"Daarentegen\" zet twee dingen tegenover elkaar: veel wilde bijen zijn bedreigd, de honingbij niet.",
      "bij": [
       1,
       3
      ]
     },
     {
      "soort": "pittig",
      "vh": "kritisch",
      "vorm": "klik",
      "v": "Klik op een zin waarin de schrijver zelf een mening geeft. Het gaat niet om wat anderen vinden.",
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
      "soort": "basis",
      "vh": "kritisch",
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
      "uitleg": "Veel honingbijen halen een groot deel van het voedsel uit de bloemen weg. Voor wilde bijen blijft er dan minder over.",
      "bij": [
       2,
       2
      ]
     },
     {
      "soort": "basis",
      "vh": "bewaken",
      "vorm": "wn",
      "v": "Honing uit de stad is gezonder dan honing van het platteland.",
      "ok": "staat",
      "uitleg": "De tekst gaat over wat bijenkasten in de stad betekenen voor wilde bijen. Over hoe gezond de honing is, staat niets."
     },
     {
      "soort": "basis",
      "vh": "verwijzen",
      "vorm": "mc",
      "v": "In alinea 4 staat: \"Daar hebben alle soorten iets aan.\" Waar verwijst \"Daar\" naar?",
      "o": [
       {
        "t": "meer bloemen en nestplekken",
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
      "uitleg": "\"Daar\" gaat terug naar de zin ervoor: de onderzoekers raden meer bloemen en nestplekken aan. Daar hebben alle bijen iets aan.",
      "bij": [
       3,
       0
      ]
     },
     {
      "soort": "basis",
      "vh": "bewaken",
      "vorm": "wn",
      "v": "Ongeveer de helft van alle bijensoorten in Nederland is een honingbij.",
      "ok": "niet",
      "uitleg": "De honingbij is maar één soort. \"De helft\" gaat over de wilde bijen die bedreigd zijn.",
      "bij": [
       1,
       1
      ]
     },
     {
      "soort": "basis",
      "vh": "woord",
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
  ]
 }
};
