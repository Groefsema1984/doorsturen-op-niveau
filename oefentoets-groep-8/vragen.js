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
   "eenheid": "€"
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
   "eenheid": "km"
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
   "eenheid": ""
  },
  {
   "ld": "X2.webshop",
   "niv": 6,
   "soort": "pittig",
   "dom": "G",
   "punt": "Rekenen met prijzen uit een tabel",
   "vorm": "mc",
   "vraag": "<div class=\"bron\"><div class=\"bronkop\">🛒 Webshop SportZone</div><table class=\"brontab\"><thead><tr><th>Artikel</th><th>Prijs met btw</th><th>Beoordeling</th><th>Levering</th></tr></thead><tbody><tr><td>hoodie</td><td>€ 45,-</td><td>★★★★★</td><td>morgen in huis</td></tr><tr><td>spijkerbroek</td><td>€ 40,-</td><td>★★★★☆</td><td>2–3 werkdagen</td></tr><tr><td>racket</td><td>€ 40,-</td><td>★★★★☆</td><td>morgen in huis</td></tr></tbody></table><p class=\"bronvoet\">Verzendkosten € 4,95 · <b>gratis vanaf € 100,-</b></p></div>Je bestelt één hoodie en één spijkerbroek. Wat betaal je in totaal, inclusief eventuele verzendkosten?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "€ 85,-",
     "goed": false,
     "fb": "Je vergat de verzendkosten."
    },
    {
     "t": "€ 9,-",
     "goed": false,
     "fb": ""
    },
    {
     "t": "€ 89,95",
     "goed": true,
     "fb": ""
    },
    {
     "t": "€ 125,-",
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
   "soort": "basis",
   "dom": "B",
   "punt": "Een staafdiagram aflezen",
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
     "fb": "Je telde de tegels langs de rand. Het hele terras moet vol."
    }
   ],
   "antw": 60,
   "eenheid": "tegels"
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
   "eenheid": "€"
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
   "eenheid": ""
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
   "eenheid": ""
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
   "eenheid": "minuten"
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
   "eenheid": ""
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
     "t": "140 °C",
     "goed": false,
     "fb": ""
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
   "eenheid": "°C"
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
   "eenheid": "€"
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
   "eenheid": "€"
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
   "eenheid": "%"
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
   "eenheid": "km/u"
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
   "eenheid": "min"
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
   "eenheid": "liter"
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
   "eenheid": "m²"
  },
  {
   "ld": "B1.tabel",
   "niv": 5,
   "soort": "basis",
   "dom": "B",
   "punt": "Informatie uit een tabel halen",
   "vorm": "mc",
   "vraag": "Thijs houdt bij hoeveel euro er per maand op de spaarrekening komt.<div class=\"vtabel\"><table class=\"vtab\"><tbody><tr><th>Maand</th><td>mei</td><td>juni</td><td>juli</td><td>augustus</td><td>september</td></tr><tr><th>Gespaard (€)</th><td>15</td><td>45</td><td>75</td><td>75</td><td>30</td></tr></tbody></table></div>Hoeveel euro spaarde Thijs in deze vijf maanden samen?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "€ 2.400,-",
     "goed": false,
     "fb": ""
    },
    {
     "t": "€ 250,-",
     "goed": false,
     "fb": ""
    },
    {
     "t": "€ 240,-",
     "goed": true,
     "fb": ""
    },
    {
     "t": "€ 375,-",
     "goed": false,
     "fb": "Niet elke maand is evenveel gespaard. Tel alle bedragen op."
    }
   ],
   "antw": 240,
   "eenheid": "€"
  },
  {
   "ld": "B2.lijngrafiek",
   "niv": 6,
   "soort": "pittig",
   "dom": "B",
   "punt": "Een lijngrafiek aflezen",
   "vorm": "open",
   "vraag": "De grafiek laat de temperatuur op een zomerdag zien. Hoeveel graden scheelt het tussen de hoogste en de laagste temperatuur?",
   "fig": "<svg class=\"fig\" viewBox=\"0 0 560 320\" role=\"img\"  xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60\" y1=\"270\" x2=\"540\" y2=\"270\" class=\"rast\"/><text x=\"52\" y=\"275\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">0</text><line x1=\"60\" y1=\"245\" x2=\"540\" y2=\"245\" class=\"rast\"/><text x=\"52\" y=\"250\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">2</text><line x1=\"60\" y1=\"220\" x2=\"540\" y2=\"220\" class=\"rast\"/><text x=\"52\" y=\"225\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">4</text><line x1=\"60\" y1=\"195\" x2=\"540\" y2=\"195\" class=\"rast\"/><text x=\"52\" y=\"200\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">6</text><line x1=\"60\" y1=\"170\" x2=\"540\" y2=\"170\" class=\"rast\"/><text x=\"52\" y=\"175\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">8</text><line x1=\"60\" y1=\"145\" x2=\"540\" y2=\"145\" class=\"rast\"/><text x=\"52\" y=\"150\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">10</text><line x1=\"60\" y1=\"120\" x2=\"540\" y2=\"120\" class=\"rast\"/><text x=\"52\" y=\"125\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">12</text><line x1=\"60\" y1=\"95\" x2=\"540\" y2=\"95\" class=\"rast\"/><text x=\"52\" y=\"100\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">14</text><line x1=\"60\" y1=\"70\" x2=\"540\" y2=\"70\" class=\"rast\"/><text x=\"52\" y=\"75\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">16</text><line x1=\"60\" y1=\"45\" x2=\"540\" y2=\"45\" class=\"rast\"/><text x=\"52\" y=\"50\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">18</text><line x1=\"60\" y1=\"20\" x2=\"540\" y2=\"20\" class=\"rast\"/><text x=\"52\" y=\"25\" text-anchor=\"end\" class=\"zacht\" font-size=\"14\">20</text><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"270\" class=\"rast\"/><text x=\"60\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">6:00</text><line x1=\"128.57142857142856\" y1=\"20\" x2=\"128.57142857142856\" y2=\"270\" class=\"rast\"/><text x=\"128.57142857142856\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">8:00</text><line x1=\"197.14285714285714\" y1=\"20\" x2=\"197.14285714285714\" y2=\"270\" class=\"rast\"/><text x=\"197.14285714285714\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">10:00</text><line x1=\"265.71428571428567\" y1=\"20\" x2=\"265.71428571428567\" y2=\"270\" class=\"rast\"/><text x=\"265.71428571428567\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">12:00</text><line x1=\"334.2857142857143\" y1=\"20\" x2=\"334.2857142857143\" y2=\"270\" class=\"rast\"/><text x=\"334.2857142857143\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">14:00</text><line x1=\"402.8571428571429\" y1=\"20\" x2=\"402.8571428571429\" y2=\"270\" class=\"rast\"/><text x=\"402.8571428571429\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">16:00</text><line x1=\"471.4285714285714\" y1=\"20\" x2=\"471.4285714285714\" y2=\"270\" class=\"rast\"/><text x=\"471.4285714285714\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">18:00</text><line x1=\"540\" y1=\"20\" x2=\"540\" y2=\"270\" class=\"rast\"/><text x=\"540\" y=\"290\" text-anchor=\"middle\" class=\"zacht\" font-size=\"14\">20:00</text><line x1=\"60\" y1=\"270\" x2=\"540\" y2=\"270\" class=\"ax\"/><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"270\" class=\"ax\"/><text x=\"300\" y=\"312\" text-anchor=\"middle\" class=\"\" font-size=\"15\">tijd (uur)</text><text x=\"14\" y=\"145\" transform=\"rotate(-90 14 145)\" text-anchor=\"middle\" font-size=\"15\">temperatuur (°C)</text><polyline points=\"60,95 128.57142857142856,107.5 197.14285714285714,107.5 265.71428571428567,120 334.2857142857143,95 402.8571428571429,95 471.4285714285714,82.5 540,70\" class=\"serie s0\" fill=\"none\"/><circle cx=\"60\" cy=\"95\" r=\"4\" class=\"pt s0\"/><circle cx=\"128.57142857142856\" cy=\"107.5\" r=\"4\" class=\"pt s0\"/><circle cx=\"197.14285714285714\" cy=\"107.5\" r=\"4\" class=\"pt s0\"/><circle cx=\"265.71428571428567\" cy=\"120\" r=\"4\" class=\"pt s0\"/><circle cx=\"334.2857142857143\" cy=\"95\" r=\"4\" class=\"pt s0\"/><circle cx=\"402.8571428571429\" cy=\"95\" r=\"4\" class=\"pt s0\"/><circle cx=\"471.4285714285714\" cy=\"82.5\" r=\"4\" class=\"pt s0\"/><circle cx=\"540\" cy=\"70\" r=\"4\" class=\"pt s0\"/></svg>",
   "tekst": "",
   "opties": null,
   "antw": 4,
   "eenheid": "°C"
  },
  {
   "ld": "B2.dienstregeling",
   "niv": 6,
   "soort": "pittig",
   "dom": "B",
   "punt": "Een dienstregeling lezen",
   "vorm": "mc",
   "vraag": "Hier zie je de dienstregeling van een buslijn.<div class=\"vtabel\"><table class=\"vtab\"><tbody><tr><th>Halte</th><td>Station</td><td>Centrum</td><td>Sporthal</td><td>School</td><td>Zwembad</td></tr><tr><th>Rit 1</th><td>8:32</td><td>8:36</td><td>8:41</td><td>8:44</td><td>8:51</td></tr><tr><th>Rit 2</th><td>8:47</td><td>8:51</td><td>8:56</td><td>8:59</td><td>9:06</td></tr><tr><th>Rit 3</th><td>9:02</td><td>9:06</td><td>9:11</td><td>9:14</td><td>9:21</td></tr></tbody></table></div>Je neemt rit 2 van Station naar School. Hoeveel minuten zit je in de bus?",
   "fig": "",
   "tekst": "",
   "opties": [
    {
     "t": "11 min",
     "goed": false,
     "fb": ""
    },
    {
     "t": "10 min",
     "goed": false,
     "fb": ""
    },
    {
     "t": "9 min",
     "goed": false,
     "fb": "Je stopte een halte te vroeg."
    },
    {
     "t": "12 min",
     "goed": true,
     "fb": ""
    }
   ],
   "antw": 12,
   "eenheid": "min"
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
   "eenheid": ""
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
   "eenheid": ""
  },
  {
   "ld": "S6.ww-mix",
   "niv": 6,
   "soort": "pittig",
   "dom": "W",
   "punt": "Werkwoorden: d, t of dt",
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
   "soort": "pittig",
   "dom": "S",
   "punt": "Samengestelde woorden met of zonder tussen-n",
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
   "ld": "S7.saboteur",
   "niv": 7,
   "soort": "pittig",
   "dom": "W",
   "punt": "Een fout vinden in een tekst",
   "vorm": "mc",
   "vraag": "Lees de tekst over het schoolplein.<br><span class=\"zinnr\">1</span> Ons schoolplein is grijs en kaal.<br><span class=\"zinnr\">2</span> Er staat bijna geen boom.<br><span class=\"zinnr\">3</span> De school wil een groener schoolplein.<br><span class=\"zinnr\">4</span> De leerlingenraad verzamelden vorige maand ideeën.<br><span class=\"zinnr\">5</span> Er komen bomen, bankjes en een moestuin.<br><span class=\"zinnr\">6</span> De werkzaamheden beginnen in april.<br><b>In welke zin staat een fout?</b>",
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
   "eenheid": ""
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
   "eenheid": ""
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
   "soort": "pittig",
   "dom": "Z",
   "punt": "Zinnen die dubbelop zijn",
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
   "soort": "pittig",
   "dom": "W",
   "punt": "Engelse werkwoorden in het Nederlands",
   "vorm": "open",
   "vraag": "Schrijf de goede vorm.<br><i>Hij heeft de foto <span class=\"gat\"></span> (liken).</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "geliket",
   "eenheid": ""
  },
  {
   "ld": "S5.ww-vt",
   "niv": 5,
   "soort": "basis",
   "dom": "W",
   "punt": "Verleden tijd: -te of -de ('t kofschip)",
   "vorm": "open",
   "vraag": "Schrijf de verleden tijd.<br><i>Ik ___ (reizen) door Spanje.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "reisde",
   "eenheid": ""
  },
  {
   "ld": "S5.ww-vd",
   "niv": 5,
   "soort": "basis",
   "dom": "W",
   "punt": "Voltooid deelwoord: d of t",
   "vorm": "mc",
   "vraag": "Kies het voltooid deelwoord.<br><i>De kinderen hebben de tas ___ (pakken).</i>",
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
   "eenheid": ""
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
   "eenheid": ""
  },
  {
   "ld": "S5.ww-jij",
   "niv": 5,
   "soort": "pittig",
   "dom": "W",
   "punt": "Het werkwoord als jij achter het werkwoord staat",
   "vorm": "open",
   "vraag": "Schrijf de goede vorm van het werkwoord.<br><i>Soms ___ (rijden) jij op een paard.</i>",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "rijd",
   "eenheid": ""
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
   "eenheid": ""
  },
  {
   "ld": "S7.homofonen",
   "niv": 7,
   "soort": "basis",
   "dom": "W",
   "punt": "Werkwoorden die hetzelfde klinken",
   "vorm": "mc",
   "vraag": "Ik ___ het niet erg.",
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
   "eenheid": ""
  },
  {
   "ld": "S7.bijvnw",
   "niv": 7,
   "soort": "basis",
   "dom": "S",
   "punt": "Bijvoeglijk naamwoord: met of zonder -e",
   "vorm": "open",
   "vraag": "Vul in: \"de ___ jongen\" (lief)",
   "fig": "",
   "tekst": "",
   "opties": null,
   "antw": "lieve",
   "eenheid": ""
  },
  {
   "ld": "Z7.hunhen",
   "niv": 7,
   "soort": "pittig",
   "dom": "Z",
   "punt": "Hun, hen of zij",
   "vorm": "mc",
   "vraag": "Welk woord past? <i>De kinderen pakken ___ jassen.</i>",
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
     "fb": "Bezit: hun."
    },
    {
     "t": "zij",
     "goed": false,
     "fb": "Bij van wie iets is, gebruik je hun."
    }
   ],
   "antw": "hun",
   "eenheid": ""
  },
  {
   "ld": "S6.saboteur",
   "niv": 6,
   "soort": "pittig",
   "dom": "W",
   "punt": "Een fout vinden in een tekst",
   "vorm": "mc",
   "vraag": "Lees de tekst over de verjaardag.<br><span class=\"zinnr\">1</span> Bij ons thuis was het feest.<br><span class=\"zinnr\">2</span> Mijn broer is gisteren twaalf geworden.<br><span class=\"zinnr\">3</span> Hij had zelf een grote taart besteldt.<br><span class=\"zinnr\">4</span> Al zijn vrienden kwamen langs.<br><span class=\"zinnr\">5</span> Het was een gezellige dag.<br><b>In welke zin staat een fout?</b>",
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
   "eenheid": ""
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
      "\"Zo'n ding is echt niet cool\", had Daan op de eerste dag gezegd.",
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
      "Een paar seconden later kijkt Daan naar zijn zwarte jas.",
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
      ]
     },
     {
      "soort": "basis",
      "vh": "bewaken",
      "vorm": "wn",
      "v": "Daan krijgt een boete omdat zijn achterlampje kapot is.",
      "uitleg": "Er staat dat Daans achterlampje het niet doet en dat de vrachtwagen bijna botst. Over een boete staat niets.",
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
        "t": "Roept heel hard naar zijn vrienden"
       },
       {
        "t": "Lacht"
       },
       {
        "t": "Vraagt boos"
       },
       {
        "t": "Zegt zacht en onduidelijk",
        "ok": 1
       }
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
        "t": "Je moet nooit samen met vrienden naar school fietsen."
       },
       {
        "t": "Vrachtwagens horen niet op de provinciale weg."
       },
       {
        "t": "Veiligheid is belangrijker dan wat anderen cool vinden.",
        "ok": 1
       },
       {
        "t": "Nieuwe scholen liggen altijd ver weg."
       }
      ]
     }
    ]
   },
   {
    "id": "n6-dw-2",
    "titel": "Waarom eenden geen koude voeten krijgen",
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
      "Zo blijft de warmte in het lichaam, waar de eend haar het hardst nodig heeft."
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
        "t": "Om reclame te maken voor ventilatiesystemen in huizen"
       },
       {
        "t": "Om te laten zien dat mensen het idee uit de natuur gebruiken",
        "ok": 1
       },
       {
        "t": "Om uit te leggen waarom eenden in huizen wonen"
       },
       {
        "t": "Om te zeggen dat pinguïns het beter doen"
       }
      ]
     },
     {
      "soort": "pittig",
      "vh": "infereren",
      "vorm": "wn",
      "v": "Als de voeten van een eend warm waren, zou de eend meer warmte verliezen.",
      "uitleg": "Warme voeten verliezen veel meer warmte aan het ijs. De eend zou dan meer warmte kwijtraken.",
      "ok": "waar"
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
      "uitleg": "Veel bijenkasten kunnen wilde bijen benadelen, legt de tekst uit. Hij raadt aan om voor meer bloemen te zorgen."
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
      "uitleg": "\"Daarentegen\" zet twee dingen tegenover elkaar: veel wilde bijen zijn bedreigd, de honingbij niet."
     },
     {
      "soort": "pittig",
      "vh": "kritisch",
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
      "uitleg": "Veel honingbijen halen een groot deel van het voedsel uit de bloemen weg. Voor wilde bijen blijft er dan minder over."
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
      "soort": "basis",
      "vh": "bewaken",
      "vorm": "wn",
      "v": "Ongeveer de helft van alle bijensoorten in Nederland is een honingbij.",
      "ok": "niet",
      "uitleg": "De honingbij is maar één soort. \"De helft\" gaat over de wilde bijen die bedreigd zijn."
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
