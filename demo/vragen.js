/* ===== Demovragen Op Niveau =====
   Per vak en per groep vier vragen. Op op-niveau.nl doen de eerste drie van elk vak mee (Rekenen, Taal, Topo achter elkaar),
   op een vaksite alle vier van dat vak.
   Regels (KWALITEIT.md en vraagvormen): één goed antwoord, nooit drie keer meerkeuze achter elkaar,
   afleiders zijn echte denkfouten, hint bij de eerste fout en uitleg bij de tweede.
   vorm: mc (meerkeuze, goed = index), getal, tekst (goed = lijst met goede antwoorden), kaart (doel = plek op de kaart).
   Bij Topo mag een kleine tikfout (zaakvak), bij Rekenen en Taal niet. */
const DEMO_GROEPEN = [
  { id: 1, naam: 'Groep 3 en 4' },
  { id: 2, naam: 'Groep 5 en 6' },
  { id: 3, naam: 'Groep 7 en 8' },
  { id: 4, naam: 'Middelbare school' }
];
const DEMO_VAKKEN = {
  rekenen: { naam: 'Rekenen', wm: 'woordmerk-rekenen-donker.svg' },
  taal: { naam: 'Taal', wm: 'woordmerk-taal-donker.svg' },
  topo: { naam: 'Topo', wm: 'woordmerk-topo-donker.svg' }
};
const DEMO_VRAGEN = {
  rekenen: {
    1: [
      { vorm: 'getal', vraag: '7 + 5 =', goed: 12,
        hint: 'Maak eerst 10: 7 + 3 = 10. Hoeveel moet je er dan nog bij doen?',
        uitleg: '7 + 3 = 10. Van de 5 heb je er dan nog 2 over. 10 + 2 = 12.' },
      { vorm: 'mc', vraag: 'Welk getal komt na 39?', opties: ['30', '40', '49'], goed: 1,
        hint: 'Na de 9 begint er een nieuw tiental.',
        uitleg: 'Na 39 komt 40. De 9 wordt een 0 en er komt een tiental bij: 3 tientallen worden 4 tientallen.' },
      { vorm: 'getal', vraag: '15 − 6 =', goed: 9,
        hint: 'Ga eerst terug naar 10: 15 − 5 = 10. Hoeveel moet er dan nog af?',
        uitleg: '15 − 5 = 10. Dan moet er nog 1 af: 10 − 1 = 9.' },
      { vorm: 'mc', vraag: 'Je hebt 3 zakjes met in elk zakje 4 knikkers. Hoeveel knikkers zijn dat samen?', opties: ['7', '12', '34'], goed: 1,
        hint: 'Tel de knikkers van elk zakje op: 4 + 4 + 4.',
        uitleg: '3 zakjes van 4 is 4 + 4 + 4 = 12. Bij 7 tel je 3 en 4 op, maar je hebt 3 keer 4 knikkers.' }
    ],
    2: [
      { vorm: 'getal', vraag: '6 × 8 =', goed: 48,
        hint: 'Weet je hoeveel 5 × 8 is? Doe er dan nog één keer 8 bij.',
        uitleg: '5 × 8 = 40. Nog één keer 8 erbij: 40 + 8 = 48.' },
      { vorm: 'mc', vraag: 'Welke breuk is het grootst?', opties: ['½', '⅓', '¼'], goed: 0,
        hint: 'Denk aan een pizza. Bij welke breuk verdeel je hem in de minste stukken?',
        uitleg: 'Hoe minder stukken, hoe groter elk stuk. ½ is de helft en dus het grootst. Een groter getal onder de streep maakt het stuk juist kleiner.' },
      { vorm: 'tekst', vraag: 'Een film begint om 18.45 uur en duurt 1 uur en 30 minuten. Hoe laat is de film afgelopen?', plek: 'bijvoorbeeld 17.30', goed: ['20.15', '20:15', '20.15 uur', '20:15 uur', '8.15', '8:15', '8.15 uur', 'kwart over acht', 'kwart over 8'],
        hint: 'Tel eerst 1 uur erbij. Hoe laat is het dan? Tel daarna de 30 minuten erbij.',
        uitleg: '18.45 uur + 1 uur = 19.45 uur. Dan nog 30 minuten: 15 minuten tot 20.00 uur en nog 15 minuten. De film is om 20.15 uur afgelopen.' },
      { vorm: 'mc', vraag: 'Een boek kost €12,50. Je betaalt met een briefje van €20. Hoeveel krijg je terug?', opties: ['€7,00', '€7,50', '€8,50'], goed: 1,
        hint: 'Tel op vanaf €12,50: hoeveel is het tot €13, en hoeveel dan nog tot €20?',
        uitleg: '€12,50 + €0,50 = €13. €13 + €7 = €20. Samen krijg je €0,50 + €7 = €7,50 terug.' }
    ],
    3: [
      { vorm: 'mc', vraag: 'Een fiets kost €240. Je krijgt 25% korting. Hoeveel betaal je?', opties: ['€60', '€180', '€215'], goed: 1,
        hint: '25% is een kwart. Hoeveel is een kwart van €240? Is dat wat je betaalt?',
        uitleg: '25% van €240 is €60. Dat is de korting. Je betaalt €240 − €60 = €180. €215 krijg je als je €25 aftrekt in plaats van 25%.' },
      { vorm: 'getal', vraag: '0,4 × 30 =', goed: 12,
        hint: '0,4 is 4 tienden. Hoeveel is één tiende van 30?',
        uitleg: 'Eén tiende van 30 is 3. Vier tienden is 4 × 3 = 12.' },
      { vorm: 'getal', vraag: 'Op een kaart met schaal 1 : 50.000 is een weg 4 cm lang. Hoeveel kilometer is die weg in het echt?', eenheid: 'km', goed: 2,
        hint: '1 cm op de kaart is 50.000 cm in het echt. Hoeveel meter is dat?',
        uitleg: '1 cm op de kaart is 50.000 cm = 500 m in het echt. 4 cm is dan 4 × 500 m = 2.000 m = 2 km.' },
      { vorm: 'mc', vraag: 'Welk getal is het grootst?', opties: ['0,7', '0,65', '0,069'], goed: 0,
        hint: 'Maak de getallen even lang: 0,700, 0,650 en 0,069.',
        uitleg: '0,700 is meer dan 0,650 en 0,069. Een getal met meer cijfers achter de komma is niet vanzelf groter.' }
    ],
    4: [
      { vorm: 'getal', vraag: 'Los op: 3x + 5 = 20. Wat is x?', goed: 5,
        hint: 'Haal eerst aan beide kanten 5 weg. Wat blijft er over?',
        uitleg: '3x + 5 = 20, dus 3x = 15. Deel door 3: x = 5. Controle: 3 × 5 + 5 = 20.' },
      { vorm: 'mc', vraag: 'Een prijs stijgt van €40 naar €50. Met hoeveel procent stijgt de prijs?', opties: ['10%', '20%', '25%'], goed: 2,
        hint: 'Deel de stijging door de oude prijs.',
        uitleg: 'De stijging is €10. Je deelt door de oude prijs: 10 ÷ 40 = 0,25 = 25%. Deel je door de nieuwe prijs, dan krijg je 20%. Dat is de valkuil.' },
      { vorm: 'getal', vraag: 'Een rechthoekige tuin is 12 m lang en 5 m breed. Hoe lang is de schuine lijn van de ene hoek naar de hoek er schuin tegenover?', eenheid: 'm', goed: 13,
        hint: 'Gebruik de stelling van Pythagoras: a² + b² = c².',
        uitleg: '12² + 5² = 144 + 25 = 169. De wortel van 169 is 13. De schuine lijn is 13 m.' },
      { vorm: 'mc', vraag: 'Hoeveel is 2⁵?', opties: ['10', '25', '32'], goed: 2,
        hint: '2⁵ betekent: 2 × 2 × 2 × 2 × 2.',
        uitleg: '2 × 2 = 4, × 2 = 8, × 2 = 16, × 2 = 32. 10 krijg je als je 2 × 5 doet, en 25 is 5².' }
    ]
  },
  taal: {
    1: [
      { vorm: 'mc', vraag: 'Welk woord rijmt op boom?', opties: ['droom', 'boot', 'bal'], goed: 0,
        hint: 'Zeg de woorden hardop. Welk woord eindigt net als boom op -oom?',
        uitleg: 'Boom en droom eindigen allebei op -oom. Daarom rijmen ze. Boot begint wel hetzelfde, maar eindigt anders.' },
      { vorm: 'tekst', vraag: 'Ik heb een hon… Is het hond of hont? Typ het woord.', goed: ['hond'],
        hint: 'Maak het woord langer: één hond, twee hon…en. Hoor je dan een d of een t?',
        uitleg: 'Twee honden: je hoort een d. Daarom schrijf je ook hond met een d.' },
      { vorm: 'mc', vraag: 'Eén boek, twee …', opties: ['boeks', 'boeken', 'boekken'], goed: 1,
        hint: 'Meestal zet je -en achter het woord.',
        uitleg: 'Eén boek, twee boeken. Na twee klinkers, zoals oe, schrijf je geen dubbele k.' },
      { vorm: 'tekst', vraag: 'Welk dier zegt miauw? Typ het woord.', goed: ['kat', 'poes', 'de kat', 'de poes', 'een kat', 'een poes'],
        hint: 'Het is een huisdier met snorharen dat graag muizen vangt.',
        uitleg: 'Een kat of poes zegt miauw. Een hond zegt woef.' }
    ],
    2: [
      { vorm: 'tekst', vraag: 'Vul in: Gisteren … mijn moeder de hele dag thuis. (werken)', goed: ['werkte'],
        hint: 'De stam is werk. Zit de laatste letter van de stam in ’t kofschip?',
        uitleg: 'De stam werk eindigt op een k. Die zit in ’t kofschip, dus schrijf je -te: werkte.' },
      { vorm: 'mc', vraag: 'De grote hond blaft hard. Welk woord is een bijvoeglijk naamwoord?', opties: ['grote', 'hond', 'blaft'], goed: 0,
        hint: 'Een bijvoeglijk naamwoord zegt iets over een zelfstandig naamwoord. Hoe is de hond?',
        uitleg: 'Grote zegt hoe de hond is. Dat is een bijvoeglijk naamwoord. Hond is een zelfstandig naamwoord en blaft is een werkwoord.' },
      { vorm: 'tekst', vraag: 'Vul in: Hij … het een leuk boek. (vinden)', goed: ['vindt'],
        hint: 'Zet loopt op de plek van het werkwoord: hij loopt. Hoort er een t achter?',
        uitleg: 'Bij hij schrijf je de stam + t: hij loopt, hij vindt. De stam vind eindigt al op een d, maar de t komt er toch achter.' },
      { vorm: 'mc', vraag: 'Mila pakte haar jas en haar paraplu. Buiten was de lucht donkergrijs. Wat voor weer verwacht Mila?', opties: ['Zon', 'Regen', 'Hitte'], goed: 1,
        hint: 'Waarvoor heb je een paraplu nodig?',
        uitleg: 'Een paraplu neem je mee als het gaat regenen. Een donkergrijze lucht past daar ook bij. Mila verwacht dus regen.' }
    ],
    3: [
      { vorm: 'mc', vraag: 'Welke zin is goed geschreven?', opties: ['Hij word morgen twaalf.', 'Hij wordt morgen twaalf.', 'Hij wort morgen twaalf.'], goed: 1,
        hint: 'Zet loopt op de plek van het werkwoord: hij loopt. Hoort er een t achter?',
        uitleg: 'Bij hij schrijf je de stam + t. De stam is word, dus: hij wordt.' },
      { vorm: 'tekst', vraag: 'Vul in, in de verleden tijd: Wij … de hele middag. (dansen)', goed: ['dansten'],
        hint: 'De stam is dans. Zit de s in ’t kofschip?',
        uitleg: 'De stam dans eindigt op een s. Die zit in ’t kofschip, dus -te. Meervoud: -ten. Wij dansten.' },
      { vorm: 'mc', vraag: 'Hoewel het hard regende, ging de wedstrijd gewoon door. Wat betekent hoewel hier?', opties: ['omdat', 'ondanks dat', 'zodat'], goed: 1,
        hint: 'Past de regen bij een wedstrijd die doorgaat, of is het juist een tegenstelling?',
        uitleg: 'Je zou denken dat de wedstrijd niet doorgaat bij regen. Toch gebeurt het. Hoewel geeft zo’n tegenstelling aan: ondanks dat het regende.' },
      { vorm: 'tekst', vraag: 'In de zomer zwemmen mijn neven in het meer. Wat is het onderwerp van deze zin?', goed: ['mijn neven'],
        hint: 'Zoek eerst de persoonsvorm. Vraag dan: wie of wat zwemmen?',
        uitleg: 'De persoonsvorm is zwemmen. Wie zwemmen? Mijn neven. Dat is het onderwerp.' }
    ],
    4: [
      { vorm: 'tekst', vraag: 'Vul in: Hij heeft het hek groen … (verven)', goed: ['geverfd'],
        hint: 'Kijk naar het hele werkwoord: verven. Welke letter staat er voor -en? Zit die in ’t kofschip?',
        uitleg: 'Voor -en staat een v. De v zit niet in ’t kofschip, dus schrijf je een d: geverfd. Net als leven: geleefd.' },
      { vorm: 'mc', vraag: 'Welke woorden betekenen ongeveer hetzelfde als cruciaal?', opties: ['heel belangrijk', 'niet duidelijk', 'overbodig'], goed: 0,
        hint: 'Iets wat cruciaal is, mag je niet overslaan.',
        uitleg: 'Cruciaal betekent heel belangrijk, beslissend. Overbodig betekent juist het omgekeerde.' },
      { vorm: 'tekst', vraag: 'Morgen gaan wij met de trein naar Utrecht. Wat is de persoonsvorm?', goed: ['gaan'],
        hint: 'Zet de zin in de verleden tijd. Welk woord verandert dan?',
        uitleg: 'Maak er verleden tijd van: Gisteren gingen wij met de trein naar Utrecht. Gaan verandert in gingen. Dat is de persoonsvorm.' },
      { vorm: 'mc', vraag: 'De gemeente plant extra bomen, want bomen geven in de zomer verkoeling. Wat geeft het signaalwoord want aan?', opties: ['een reden', 'een tegenstelling', 'een opsomming'], goed: 0,
        hint: 'Waarom plant de gemeente extra bomen?',
        uitleg: 'Na want volgt waarom de gemeente bomen plant: voor verkoeling. Want geeft een reden aan.' }
    ]
  },
  topo: {
    1: [
      { vorm: 'kaart', vraag: 'Nederland ligt aan zee. Tik op de Noordzee.', doel: 'nl:noordzee',
        hint: 'De Noordzee is het grote water aan de linkerkant van Nederland.',
        uitleg: 'De Noordzee ligt aan de westkant van Nederland. Het water boven de eilanden is de Waddenzee.' },
      { vorm: 'mc', vraag: 'Wat is de hoofdstad van Nederland?', opties: ['Rotterdam', 'Amsterdam', 'Den Haag'], goed: 1,
        hint: 'Het is de grootste stad van Nederland, met veel grachten.',
        uitleg: 'Amsterdam is de hoofdstad. De regering en de koning werken in Den Haag. Daarom denken veel mensen aan Den Haag.' },
      { vorm: 'kaart', vraag: 'Tik op de provincie Noord-Holland.', doel: 'prov:noord-holland',
        hint: 'Noord-Holland ligt aan zee, boven Zuid-Holland. Het lijkt op een lange arm naar boven.',
        uitleg: 'Noord-Holland is de provincie aan zee, tussen de Noordzee en het IJsselmeer.' },
      { vorm: 'mc', vraag: 'Welk Waddeneiland is het grootst?', opties: ['Ameland', 'Texel', 'Vlieland'], goed: 1,
        hint: 'Het grootste eiland ligt het dichtst bij Noord-Holland.',
        uitleg: 'Texel is het grootste Waddeneiland. Het ligt vlak boven Den Helder in Noord-Holland.' }
    ],
    2: [
      { vorm: 'kaart', vraag: 'Tik op de provincie Friesland.', doel: 'prov:friesland',
        hint: 'Friesland ligt in het noorden, links van Groningen.',
        uitleg: 'Friesland ligt in het noorden van Nederland, tussen het IJsselmeer en Groningen.' },
      { vorm: 'tekst', topo: true, vraag: 'Welke provincie ligt het verst naar het zuiden? Typ de naam.', goed: ['Limburg'],
        hint: 'Deze provincie is lang en smal en ligt tussen België en Duitsland.',
        uitleg: 'Limburg ligt het verst naar het zuiden. Maastricht is daar de hoofdstad.' },
      { vorm: 'kaart', vraag: 'Tik op de stad Utrecht.', doel: 'plaats:nl:utrecht', steden: true,
        hint: 'De stad Utrecht ligt midden in het land, in de provincie Utrecht.',
        uitleg: 'Utrecht ligt bijna precies in het midden van Nederland.' },
      { vorm: 'mc', vraag: 'Welke provincie grenst niet aan het buitenland?', opties: ['Gelderland', 'Utrecht', 'Limburg'], goed: 1,
        hint: 'Kijk welke van de drie provincies helemaal binnen Nederland ligt.',
        uitleg: 'Utrecht ligt midden in het land en heeft geen grens met België of Duitsland. Gelderland en Limburg grenzen aan Duitsland.' }
    ],
    3: [
      { vorm: 'kaart', vraag: 'Tik op Zwolle, de hoofdstad van Overijssel.', doel: 'plaats:nl:zwolle', steden: true,
        hint: 'Zwolle ligt in het noordwesten van Overijssel, niet ver van het IJsselmeer.',
        uitleg: 'Zwolle ligt aan de IJssel, in het noordwesten van Overijssel.' },
      { vorm: 'tekst', topo: true, vraag: 'Wat is de hoofdstad van Zeeland?', goed: ['Middelburg'],
        hint: 'De stad ligt op Walcheren en begint met een M.',
        uitleg: 'Middelburg is de hoofdstad van Zeeland. Vlissingen ligt er vlak bij, maar is niet de hoofdstad.' },
      { vorm: 'kaart', vraag: 'Tik op de provincie Flevoland.', doel: 'prov:flevoland',
        hint: 'Flevoland is de jongste provincie. Het land is drooggemaakt en ligt in het IJsselmeer.',
        uitleg: 'Flevoland ligt in het midden, waar vroeger water was. Het is in 1986 een provincie geworden.' },
      { vorm: 'mc', vraag: 'Wat is de hoofdstad van Noord-Brabant?', opties: ['Eindhoven', '’s-Hertogenbosch', 'Breda'], goed: 1,
        hint: 'Het is niet de grootste stad van Noord-Brabant. De stad heet ook wel Den Bosch.',
        uitleg: '’s-Hertogenbosch (Den Bosch) is de hoofdstad. Eindhoven is de grootste stad, maar niet de hoofdstad.' }
    ],
    4: [
      { vorm: 'kaart', vraag: 'Tik op Maastricht.', doel: 'plaats:nl:maastricht', steden: true,
        hint: 'Maastricht ligt in het puntje van Limburg, helemaal in het zuiden.',
        uitleg: 'Maastricht is de hoofdstad van Limburg en ligt in het zuidelijkste puntje van Nederland.' },
      { vorm: 'mc', vraag: 'Welk bewoond Waddeneiland ligt het verst naar het oosten?', opties: ['Terschelling', 'Ameland', 'Schiermonnikoog'], goed: 2,
        hint: 'Het eiland hoort bij Friesland en ligt het dichtst bij Groningen.',
        uitleg: 'Van west naar oost: Texel, Vlieland, Terschelling, Ameland, Schiermonnikoog. Schiermonnikoog ligt dus het verst naar het oosten.' },
      { vorm: 'tekst', topo: true, vraag: 'Welke provincie ligt tussen de provincie Utrecht en Duitsland?', goed: ['Gelderland'],
        hint: 'Het is de grootste provincie van Nederland. De Veluwe ligt erin.',
        uitleg: 'Gelderland ligt tussen Utrecht en Duitsland. Arnhem is de hoofdstad.' },
      { vorm: 'kaart', vraag: 'Tik op Leeuwarden, de hoofdstad van Friesland.', doel: 'plaats:nl:leeuwarden', steden: true,
        hint: 'Leeuwarden ligt in het noordelijke deel van Friesland, een stuk van de Waddenzee af.',
        uitleg: 'Leeuwarden ligt in het noordelijke deel van Friesland. Het is de grootste stad van de provincie.' }
    ]
  }
};
