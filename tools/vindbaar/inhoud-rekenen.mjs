// Zoekpagina's "Rekenen per groep" op op-niveau.nl (thread 25 Vindbaarheid, 20-12-2026).
// Elke pagina: wat leert een kind in die groep, vijf echte voorbeeldvragen met uitleg,
// tips voor ouders en een paar vragen met antwoord. Ouders: "u". Kind (in vragen): "je".
// Geen prijzen (vaste regel). Bouwen: node tools/vindbaar/bouw.mjs

export const REKENEN = [
  {
    slug: 'groep-3', groep: 'groep 3', kort: 'Groep 3',
    titel: 'Rekenen oefenen groep 3: tellen, splitsen en sommen tot 20',
    omschrijving: 'Wat leert uw kind bij rekenen in groep 3? Tellen, splitsen en plussommen en minsommen tot 20. Met voorbeeldsommen, uitleg en tips om thuis te oefenen.',
    intro: 'In groep 3 leert uw kind tellen, getallen herkennen en de eerste plussommen en minsommen maken. Eerst tot 10, later in het jaar tot 20. Het belangrijkste is dat getallen gaan "kloppen": dat uw kind ziet dat 8 hetzelfde is als 5 en 3.',
    leerstof: ['Tellen tot 20 en verder, vooruit en achteruit', 'Getallen splitsen tot 10 (8 is 5 en 3)', 'Plussommen en minsommen tot 10, daarna tot 20', 'Dubbelen (4 + 4) en sommen die er vlak naast liggen (4 + 5)', 'Klokkijken: hele uren'],
    vragen: [
      { v: '6 + 3 = ?', a: '9', u: 'Begin bij 6 en tel 3 verder: 7, 8, 9.' },
      { v: 'Splits 8. Je hebt 5. Hoeveel is er nog meer?', a: '3', u: '5 en 3 is samen 8. Op je vingers: één hand vol en nog 3 vingers.' },
      { v: '10 − 4 = ?', a: '6', u: 'Steek 10 vingers op en doe er 4 omlaag. Er staan er nog 6.' },
      { v: 'Welk getal komt na 15?', a: '16', u: 'Tel verder: 15, 16. Het getal erna is altijd één meer.' },
      { v: 'Je hebt 7 knikkers. Je krijgt er 2 bij. Hoeveel heb je nu?', a: '9', u: 'Erbij krijgen is een plussom: 7 + 2 = 9.' },
    ],
    tips: ['Tel samen dingen in huis: traptreden, borden op tafel, auto\'s op straat.', 'Oefen splitsen met een handvol knopen of blokjes: "Ik heb er 8, hoeveel zitten er in mijn andere hand?"', 'Houd het kort: een paar minuten per keer is genoeg in groep 3.'],
    faq: [
      { v: 'Moet mijn kind in groep 3 al tot 100 kunnen rekenen?', a: 'Nee. In groep 3 ligt de nadruk op tellen en rekenen tot 20. Tellen tot 100 komt vaak al wel aan bod, rekenen tot 100 vooral in groep 4.' },
    ],
  },
  {
    slug: 'groep-4', groep: 'groep 4', kort: 'Groep 4',
    titel: 'Rekenen oefenen groep 4: sommen tot 100 en de eerste tafels',
    omschrijving: 'Rekenen in groep 4: sommen tot 100, sprongen van 10, de tafels van 1, 2, 5 en 10 en klokkijken. Met voorbeeldsommen, uitleg en tips voor thuis.',
    intro: 'In groep 4 gaat uw kind rekenen tot 100. Het leert springen met tientallen, over het tiental heen rekenen en de eerste tafels. Ook klokkijken en rekenen met geld komen terug.',
    leerstof: ['Plussommen en minsommen tot 100', 'Springen met tientallen (36 + 20)', 'Over het tiental heen (45 − 8)', 'De tafels van 1, 2, 5 en 10', 'Klokkijken: hele en halve uren', 'Rekenen met geld tot 100 euro'],
    vragen: [
      { v: '36 + 20 = ?', a: '56', u: 'Spring 2 tientallen verder: 36, 46, 56. De 6 blijft staan.' },
      { v: '45 − 8 = ?', a: '37', u: 'Haal er eerst 5 af, dan ben je bij 40. Daarna nog 3 eraf: 37.' },
      { v: '5 × 4 = ?', a: '20', u: '4 keer 5 is 5, 10, 15, 20.' },
      { v: 'De grote wijzer staat op de 6. De kleine wijzer staat tussen de 3 en de 4. Hoe laat is het?', a: 'Half 4', u: 'De grote wijzer op 6 betekent "half". De kleine wijzer gaat al naar de 4, dus het is half 4.' },
      { v: 'Een ijsje kost 2 euro. Je koopt er 3. Hoeveel betaal je?', a: '6 euro', u: '3 keer 2 euro is 2 + 2 + 2 = 6 euro.' },
    ],
    tips: ['Laat uw kind bij het boodschappen doen uitrekenen wat twee dingen samen kosten.', 'Zeg de tafel van 2, 5 en 10 samen op, ook eens achteruit.', 'Vraag bij een fout: "Hoe heb je het uitgerekend?" Dan ziet u waar het misgaat.'],
    faq: [
      { v: 'Welke tafels moet mijn kind kennen in groep 4?', a: 'Meestal de tafels van 1, 2, 5 en 10, soms ook al 3 en 4. Alle tafels tot en met 10 komen vooral in groep 5.' },
    ],
  },
  {
    slug: 'groep-5', groep: 'groep 5', kort: 'Groep 5',
    titel: 'Rekenen oefenen groep 5: tafels, delen en sommen tot 1000',
    omschrijving: 'Rekenen in groep 5: alle tafels tot en met 10, deelsommen, sommen tot 1000 en klokkijken. Met voorbeeldsommen, uitleg en tips om thuis te oefenen.',
    intro: 'Groep 5 is het jaar van de tafels. Uw kind leert alle tafels tot en met 10 en de deelsommen die erbij horen. Ook rekent het met getallen tot 1000 en leert het klokkijken tot op de minuut.',
    leerstof: ['Alle tafels tot en met 10', 'Deelsommen (56 : 7) en eerlijk verdelen', 'Plussommen en minsommen tot 1000', 'Klokkijken: kwartieren en minuten', 'Meten met meter en centimeter'],
    vragen: [
      { v: '7 × 8 = ?', a: '56', u: 'Weet je het niet meteen? Reken 5 × 8 = 40 en 2 × 8 = 16. Samen 56.' },
      { v: '56 : 7 = ?', a: '8', u: 'Delen is de tafel andersom: welk getal keer 7 is 56? 8 × 7 = 56.' },
      { v: '348 + 125 = ?', a: '473', u: 'Honderdtallen: 300 + 100 = 400. Tientallen: 40 + 20 = 60. Eenheden: 8 + 5 = 13. Samen 473.' },
      { v: 'Hoeveel minuten zitten er in een kwartier?', a: '15', u: 'Een uur heeft 60 minuten. Een kwartier is een vierde deel: 60 : 4 = 15.' },
      { v: 'Je verdeelt 24 koekjes eerlijk over 4 kinderen. Hoeveel krijgt ieder kind?', a: '6', u: 'Eerlijk verdelen is delen: 24 : 4 = 6, want 6 × 4 = 24.' },
    ],
    tips: ['Oefen elke dag een paar minuten één tafel, en herhaal na een paar dagen de tafels die al goed gaan.', 'Laat uw kind de tijd vertellen van de klok in de keuken.', 'Gebruik pizza of koekjes om eerlijk te verdelen.'],
    faq: [
      { v: 'Hoe leert mijn kind de tafels het snelst?', a: 'Kort en vaak oefenen werkt beter dan lang in één keer. En herhaal sommen die al goed gaan na een paar dagen weer, zodat uw kind ze onthoudt.' },
    ],
  },
  {
    slug: 'groep-6', groep: 'groep 6', kort: 'Groep 6',
    titel: 'Rekenen oefenen groep 6: breuken, kommagetallen en keersommen',
    omschrijving: 'Rekenen in groep 6: eerste breuken, kommagetallen en geld, grotere keersommen en meten. Met voorbeeldsommen, uitleg en tips voor thuis.',
    intro: 'In groep 6 wordt rekenen breder. Uw kind maakt kennis met breuken en kommagetallen, rekent grotere keersommen en leert maten omrekenen. Wat in groep 5 is geleerd, zoals de tafels, moet nu vlot gaan.',
    leerstof: ['Eerste breuken (de helft, een kwart)', 'Kommagetallen, vooral met geld', 'Keersommen met grotere getallen (23 × 4)', 'Maten omrekenen (meter en centimeter, kilo en gram)', 'Getallen tot 10.000 en verder'],
    vragen: [
      { v: 'Wat is de helft van 30?', a: '15', u: 'De helft is in twee gelijke delen verdelen: 30 : 2 = 15.' },
      { v: '2,50 euro + 1,75 euro = ?', a: '4,25 euro', u: 'Eerst de euro\'s: 2 + 1 = 3. Dan de centen: 50 + 75 = 125 cent, dat is 1,25 euro. Samen 4,25 euro.' },
      { v: '23 × 4 = ?', a: '92', u: 'Splits 23 in 20 en 3. 20 × 4 = 80 en 3 × 4 = 12. Samen 92.' },
      { v: 'Hoeveel centimeter is 3 meter?', a: '300', u: '1 meter is 100 centimeter. Dus 3 meter is 3 × 100 = 300 centimeter.' },
      { v: 'Welk getal is groter: 0,7 of 0,65?', a: '0,7', u: 'Maak ze even lang: 0,70 en 0,65. 70 honderdsten is meer dan 65 honderdsten.' },
    ],
    tips: ['Laat uw kind bij de kassa narekenen hoeveel wisselgeld u terugkrijgt.', 'Bak samen iets en reken met grammen en de helft van een recept.', 'Gaan de tafels nog niet vlot? Herhaal die eerst, dat maakt de rest makkelijker.'],
    faq: [
      { v: 'Mijn kind vindt kommagetallen lastig. Wat helpt?', a: 'Begin bij geld: 2,50 euro is twee euro en vijftig cent. Dat kennen kinderen al. Daarna zijn kommagetallen in meters of kilo\'s makkelijker.' },
    ],
  },
  {
    slug: 'groep-7', groep: 'groep 7', kort: 'Groep 7',
    titel: 'Rekenen oefenen groep 7: breuken, procenten en verhoudingen',
    omschrijving: 'Rekenen in groep 7: breuken, procenten, verhoudingen en oppervlakte. Met voorbeeldsommen, uitleg en tips om thuis te oefenen.',
    intro: 'In groep 7 komen breuken, procenten en verhoudingen samen. Uw kind leert dat een kwart, 0,25 en 25% hetzelfde zijn. Ook oppervlakte en grote getallen komen aan bod. Dit is een belangrijk jaar richting de doorstroomtoets in groep 8.',
    leerstof: ['Breuken optellen en een breuk van een getal', 'Procenten (25% van 80)', 'Verhoudingen en de verhoudingstabel', 'Oppervlakte en omtrek', 'Kommagetallen en grote getallen'],
    vragen: [
      { v: 'Hoeveel is 25% van 80?', a: '20', u: '25% is een kwart. Een kwart van 80 is 80 : 4 = 20.' },
      { v: 'Hoeveel is 3/4 van 20?', a: '15', u: 'Eerst 1/4 van 20: 20 : 4 = 5. Dan 3/4 is 3 × 5 = 15.' },
      { v: 'Een kamer is 6 meter lang en 4 meter breed. Hoe groot is de oppervlakte?', a: '24 m²', u: 'Oppervlakte is lengte keer breedte: 6 × 4 = 24 vierkante meter.' },
      { v: '1/2 + 1/4 = ?', a: '3/4', u: '1/2 is hetzelfde als 2/4. En 2/4 + 1/4 = 3/4.' },
      { v: '2 pakken sap kosten 3 euro. Hoeveel kosten 6 pakken?', a: '9 euro', u: '6 pakken is 3 keer zoveel als 2 pakken. Dus ook 3 keer zoveel geld: 3 × 3 euro = 9 euro.' },
    ],
    tips: ['Wijs procenten aan in de winkel: "25% korting, hoeveel is dat?"', 'Laat uw kind een recept voor 4 personen omrekenen naar 6 personen.', 'Vraag bij breuken altijd: "Is dat meer of minder dan de helft?"'],
    faq: [
      { v: 'Is groep 7 al voorbereiden op de doorstroomtoets?', a: 'Ja, in zekere zin. De doorstroomtoets in groep 8 toetst wat uw kind in de hele basisschool heeft geleerd. Wie in groep 7 breuken, procenten en verhoudingen goed snapt, staat sterk.' },
    ],
  },
  {
    slug: 'groep-8', groep: 'groep 8', kort: 'Groep 8',
    titel: 'Rekenen oefenen groep 8: oefenen voor de doorstroomtoets',
    omschrijving: 'Rekenen in groep 8: procenten, schaal, gemiddelde, inhoud en breuken als kommagetal. Met voorbeeldsommen zoals op de doorstroomtoets, uitleg en tips.',
    intro: 'In groep 8 komt alles samen. Uw kind maakt de doorstroomtoets en bereidt zich voor op de middelbare school. Procenten, schaal, het gemiddelde, inhoud en het omrekenen tussen breuken, kommagetallen en procenten moeten nu goed gaan.',
    leerstof: ['Procenten en korting', 'Schaal en kaartlezen', 'Het gemiddelde', 'Inhoud en liters', 'Breuken, kommagetallen en procenten omzetten', 'Verhaalsommen in meerdere stappen'],
    vragen: [
      { v: 'Een jas kost 60 euro. Je krijgt 20% korting. Wat betaal je?', a: '48 euro', u: '10% van 60 is 6, dus 20% is 12. Je betaalt 60 − 12 = 48 euro.' },
      { v: 'Wat is het gemiddelde van 4, 6 en 8?', a: '6', u: 'Tel alles op: 4 + 6 + 8 = 18. Deel door het aantal getallen: 18 : 3 = 6.' },
      { v: 'Op een kaart met schaal 1 : 100.000 is een weg 3 cm. Hoe lang is de weg echt?', a: '3 km', u: '1 cm is 100.000 cm in het echt, dat is 1 km. Dus 3 cm is 3 km.' },
      { v: 'Schrijf 3/5 als kommagetal.', a: '0,6', u: '3/5 is hetzelfde als 6/10. En 6 tienden schrijf je als 0,6.' },
      { v: 'Een bak is 20 cm lang, 10 cm breed en 10 cm hoog. Hoeveel liter past erin?', a: '2 liter', u: 'Inhoud is 20 × 10 × 10 = 2000 cm³. 1 liter is 1000 cm³, dus het is 2 liter.' },
    ],
    tips: ['Oefen verhaalsommen hardop: "Wat weet je al? Wat moet je uitrekenen?"', 'Laat uw kind schatten voordat het rekent. Klopt het antwoord ongeveer?', 'Herhaal wat al goed ging, zodat het op de toetsdag nog steeds lukt.'],
    faq: [
      { v: 'Hoe kan mijn kind thuis oefenen voor de doorstroomtoets rekenen?', a: 'Laat uw kind vooral oefenen met wat nog niet goed gaat, en herhaal wat al goed gaat na een paar dagen weer. De gratis instaptoets van Op Niveau laat zien op welk niveau uw kind zit en waar het nog kan groeien.' },
    ],
  },
  {
    slug: 'brugklas', groep: 'de brugklas', kort: 'Brugklas',
    titel: 'Rekenen oefenen in de brugklas: negatieve getallen, rekenvolgorde en procenten',
    omschrijving: 'Rekenen in de brugklas: negatieve getallen, de rekenvolgorde, procenten en verhoudingen. Met voorbeeldsommen, uitleg en tips om thuis te oefenen.',
    intro: 'Op de middelbare school wordt rekenen vaak minder geoefend, terwijl het bij wiskunde, economie en biologie steeds terugkomt. In de brugklas komen ook nieuwe dingen bij, zoals negatieve getallen en de rekenvolgorde.',
    leerstof: ['Negatieve getallen', 'De rekenvolgorde (eerst keer, dan plus)', 'Procenten: toename en afname', 'Verhoudingen en snelheid', 'Rekenen met tijd en eenheden'],
    vragen: [
      { v: '−3 + 7 = ?', a: '4', u: 'Begin op de getallenlijn bij −3 en ga 7 stappen naar rechts. Je komt uit op 4.' },
      { v: '2 + 3 × 4 = ?', a: '14', u: 'Eerst keer, dan plus: 3 × 4 = 12, en 2 + 12 = 14.' },
      { v: 'Een prijs gaat van 50 euro naar 60 euro. Met hoeveel procent stijgt de prijs?', a: '20%', u: 'De prijs stijgt met 10 euro. Dat is 10 van de 50, dus 10 : 50 = 0,2 = 20%.' },
      { v: '0,25 × 40 = ?', a: '10', u: '0,25 is een kwart. Een kwart van 40 is 10.' },
      { v: 'Hoeveel minuten is 1,5 uur?', a: '90', u: '1 uur is 60 minuten en een half uur is 30 minuten. Samen 90 minuten.' },
    ],
    tips: ['Vraag uw kind bij huiswerk wiskunde: "Kun je het ook zonder rekenmachine schatten?"', 'Laat uw kind rekenen met echte dingen: korting, reistijd, kosten van een abonnement.', 'Merkt u gaten van de basisschool? Laat uw kind dan eerst daar oefenen, op het eigen niveau.'],
    faq: [
      { v: 'Mijn kind zit in de brugklas, maar mist rekenstof van de basisschool. Wat nu?', a: 'Dat komt vaak voor. Laat uw kind de gratis instaptoets doen. Op Niveau begint dan op het niveau waar uw kind echt zit, ook als dat onder de brugklas ligt.' },
    ],
  },
];

// Vragen die op elke pagina terugkomen (kort en algemeen).
export const ALGEMEEN_FAQ = [
  { v: 'Hoe lang moet mijn kind per dag oefenen?', a: 'Kort en vaak werkt het best. Tien tot vijftien minuten per dag is genoeg. Op Niveau herhaalt sommen die al goed gaan na 2 dagen, 1 week, 2 weken, 1 maand en 2 maanden, zodat uw kind ze onthoudt.' },
  { v: 'Kan ik Op Niveau eerst gratis proberen?', a: 'Ja. Op de demopagina maakt uw kind meteen een paar vragen, zonder account. Daarna kunt u 7 dagen gratis proberen.' },
];
