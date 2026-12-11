/* ===== Demovragen Op Niveau =====
   Per vak en per groep vier vragen. Op op-niveau.nl doen de eerste drie van elk vak mee (Rekenen, Taal, Topo achter elkaar),
   op een vaksite alle vier van dat vak.
   Regels (KWALITEIT.md en vraagvormen): één goed antwoord, nooit drie keer meerkeuze achter elkaar,
   afleiders zijn echte denkfouten, hint bij de eerste fout en uitleg bij de tweede.
   vorm: mc (meerkeuze, goed = index), getal, tekst (goed = lijst met goede antwoorden), koppel (paren),
   volgorde (goed = items in de goede volgorde), kaart (tik op doel), kaartnaam (doel is gekleurd, typ de naam).
   Per vak hooguit één meerkeuzevraag per groep. Bij Topo telt een kleine spelfout als goed (de plek is herkend),
   maar dan typt het kind de naam nog één keer goed over. Bij een tweede fout bij intikken typt het kind het goede antwoord over. */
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
      { vorm: 'koppel', vraag: 'Koppel elke som aan het goede antwoord.', paren: [['2 + 3', '5'], ['4 + 4', '8'], ['10 − 3', '7']],
        hint: 'Reken eerst elke som uit. Tel bij een min terug.',
        uitleg: '2 + 3 = 5, 4 + 4 = 8 en 10 − 3 = 7.' },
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
      { vorm: 'volgorde', vraag: 'Zet de breuken op volgorde, van klein naar groot.', goed: ['¼', '⅓', '½'],
        hint: 'Denk aan een pizza. Hoe meer stukken, hoe kleiner elk stuk.',
        uitleg: '¼ is een pizza in 4 stukken, ⅓ in 3 stukken en ½ in 2 stukken. Een groter getal onder de streep maakt het stuk juist kleiner.' },
      { vorm: 'tekst', vraag: 'Een film begint om 18.45 uur en duurt 1 uur en 30 minuten. Hoe laat is de film afgelopen?', plek: 'bijvoorbeeld 17.30', goed: ['20.15', '20:15', '20.15 uur', '20:15 uur', '8.15', '8:15', '8.15 uur', 'kwart over acht', 'kwart over 8'],
        hint: 'Tel eerst 1 uur erbij. Hoe laat is het dan? Tel daarna de 30 minuten erbij.',
        uitleg: '18.45 uur + 1 uur = 19.45 uur. Dan nog 30 minuten: 15 minuten tot 20.00 uur en nog 15 minuten. De film is om 20.15 uur afgelopen.' },
      { vorm: 'mc', vraag: 'Een boek kost €12,50. Je betaalt met een briefje van €20. Hoeveel krijg je terug?', opties: ['€7,00', '€7,50', '€8,50'], goed: 1,
        hint: 'Tel op vanaf €12,50: hoeveel is het tot €13, en hoeveel dan nog tot €20?',
        uitleg: '€12,50 + €0,50 = €13. €13 + €7 = €20. Samen krijg je €0,50 + €7 = €7,50 terug.' }
    ],
    3: [
      { vorm: 'koppel', vraag: 'Koppel elk percentage aan de breuk die evenveel is.', paren: [['50%', '½'], ['25%', '¼'], ['10%', '1/10']],
        hint: 'Procent betekent per honderd. 50% is 50 van de 100.',
        uitleg: '50 van de 100 is de helft: ½. 25 van de 100 is een kwart: ¼. 10 van de 100 is een tiende: 1/10.' },
      { vorm: 'getal', vraag: 'Een fiets kost €240. Je krijgt 25% korting. Hoeveel euro betaal je?', eenheid: 'euro', goed: 180,
        hint: '25% is een kwart. Hoeveel is een kwart van €240? Dat is de korting, niet wat je betaalt.',
        uitleg: '25% van €240 is €60. Dat is de korting. Je betaalt €240 − €60 = €180.' },
      { vorm: 'getal', vraag: 'Op een kaart met schaal 1 : 50.000 is een weg 4 cm lang. Hoeveel kilometer is die weg in het echt?', eenheid: 'km', goed: 2,
        hint: '1 cm op de kaart is 50.000 cm in het echt. Hoeveel meter is dat?',
        uitleg: '1 cm op de kaart is 50.000 cm = 500 m in het echt. 4 cm is dan 4 × 500 m = 2.000 m = 2 km.' },
      { vorm: 'volgorde', vraag: 'Zet de getallen op volgorde, van klein naar groot.', goed: ['0,069', '0,65', '0,7'],
        hint: 'Maak de getallen even lang: 0,069, 0,650 en 0,700.',
        uitleg: '0,069 < 0,650 < 0,700. Een getal met meer cijfers achter de komma is niet vanzelf groter.' }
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
      { vorm: 'koppel', vraag: 'Koppel elke macht aan de uitkomst.', paren: [['2⁵', '32'], ['5²', '25'], ['10³', '1000']],
        hint: 'Een macht is keer zichzelf: 5² = 5 × 5.',
        uitleg: '2⁵ = 2 × 2 × 2 × 2 × 2 = 32. 5² = 5 × 5 = 25. 10³ = 10 × 10 × 10 = 1000.' }
    ]
  },
  taal: {
    1: [
      { vorm: 'koppel', vraag: 'Koppel de woorden die rijmen.', paren: [['boom', 'droom'], ['huis', 'muis'], ['kat', 'mat']],
        hint: 'Zeg de woorden hardop. Rijmwoorden eindigen op dezelfde klank.',
        uitleg: 'Boom en droom eindigen op -oom, huis en muis op -uis, kat en mat op -at.' },
      { vorm: 'tekst', vraag: 'Ik heb een hon… Is het hond of hont? Typ het woord.', goed: ['hond'],
        hint: 'Maak het woord langer: één hond, twee hon…en. Hoor je dan een d of een t?',
        uitleg: 'Twee honden: je hoort een d. Daarom schrijf je ook hond met een d.' },
      { vorm: 'tekst', vraag: 'Eén boek, twee … Typ het woord.', goed: ['boeken'],
        hint: 'Meestal zet je -en achter het woord.',
        uitleg: 'Eén boek, twee boeken. Na twee klinkers, zoals oe, schrijf je geen dubbele k.' },
      { vorm: 'mc', vraag: 'Welk woord hoort er niet bij?', opties: ['appel', 'peer', 'stoel'], goed: 2,
        hint: 'Twee woorden kun je opeten.',
        uitleg: 'Appel en peer zijn fruit. Een stoel is een meubel, die hoort er niet bij.' }
    ],
    2: [
      { vorm: 'tekst', vraag: 'Vul in: Gisteren … mijn moeder de hele dag thuis. (werken)', goed: ['werkte'],
        hint: 'De stam is werk. Zit de laatste letter van de stam in ’t kofschip?',
        uitleg: 'De stam werk eindigt op een k. Die zit in ’t kofschip, dus schrijf je -te: werkte.' },
      { vorm: 'koppel', vraag: 'De grote hond blaft. Koppel elk woord aan de woordsoort.', paren: [['grote', 'bijvoeglijk naamwoord'], ['hond', 'zelfstandig naamwoord'], ['blaft', 'werkwoord']],
        hint: 'Een werkwoord is iets wat je doet. Een bijvoeglijk naamwoord zegt hoe iets is.',
        uitleg: 'Blaft is wat de hond doet: een werkwoord. Hond is een ding of dier: een zelfstandig naamwoord. Grote zegt hoe de hond is: een bijvoeglijk naamwoord.' },
      { vorm: 'tekst', vraag: 'Vul in: Hij … het een leuk boek. (vinden)', goed: ['vindt'],
        hint: 'Zet loopt op de plek van het werkwoord: hij loopt. Hoort er een t achter?',
        uitleg: 'Bij hij schrijf je de stam + t: hij loopt, hij vindt. De stam vind eindigt al op een d, maar de t komt er toch achter.' },
      { vorm: 'mc', vraag: 'Mila pakte haar jas en haar paraplu. Buiten was de lucht donkergrijs. Wat voor weer verwacht Mila?', opties: ['Zon', 'Regen', 'Hitte'], goed: 1,
        hint: 'Waarvoor heb je een paraplu nodig?',
        uitleg: 'Een paraplu neem je mee als het gaat regenen. Een donkergrijze lucht past daar ook bij. Mila verwacht dus regen.' }
    ],
    3: [
      { vorm: 'volgorde', vraag: 'Lees: Voordat Sem aan zijn huiswerk begon, smeerde hij twee boterhammen. Het brood had hij na school bij de bakker gekocht. Wat deed Sem eerst, wat daarna en wat als laatste?', goed: ['brood kopen bij de bakker', 'boterhammen smeren', 'huiswerk maken'],
        hint: 'De zinnen staan niet in de goede volgorde. Let op de woorden voordat en had gekocht.',
        uitleg: 'Had gekocht betekent: dat was al eerder gebeurd. Eerst kocht Sem na school het brood. Daarna smeerde hij boterhammen. Voordat betekent dat het huiswerk pas daarna kwam: dat deed hij als laatste.' },
      { vorm: 'koppel', vraag: 'Koppel elk signaalwoord aan wat het aangeeft.', paren: [['hoewel', 'tegenstelling'], ['omdat', 'reden'], ['daarna', 'volgorde in tijd']],
        hint: 'Bij welk woord gebeurt er iets wat je niet verwacht?',
        uitleg: 'Hoewel het regende, ging de wedstrijd door: een tegenstelling. Omdat geeft een reden. Daarna zegt wat er later gebeurt.' },
      { vorm: 'tekst', vraag: 'Vul in, in de verleden tijd: Wij … de hele middag. (dansen)', goed: ['dansten'],
        hint: 'De stam is dans. Zit de s in ’t kofschip?',
        uitleg: 'De stam dans eindigt op een s. Die zit in ’t kofschip, dus -te. Meervoud: -ten. Wij dansten.' },
      { vorm: 'tekst', vraag: 'In de zomer zwemmen mijn neven in het meer. Wat is het onderwerp van deze zin?', goed: ['mijn neven'],
        hint: 'Zoek eerst de persoonsvorm. Vraag dan: wie of wat zwemmen?',
        uitleg: 'De persoonsvorm is zwemmen. Wie zwemmen? Mijn neven. Dat is het onderwerp.' }
    ],
    4: [
      { vorm: 'tekst', vraag: 'Vul in: Hij heeft het hek groen … (verven)', goed: ['geverfd'],
        hint: 'Kijk naar het hele werkwoord: verven. Welke letter staat er voor -en? Zit die in ’t kofschip?',
        uitleg: 'Voor -en staat een v. De v zit niet in ’t kofschip, dus schrijf je een d: geverfd. Net als leven: geleefd.' },
      { vorm: 'mc', vraag: 'Lees: Steeds meer gemeenten vervangen stoeptegels door planten. Dat staat niet alleen mooier: regenwater zakt zo beter in de grond, waardoor straten minder snel onderlopen. Wat is volgens de tekst het belangrijkste voordeel?', opties: ['Het staat mooier.', 'Straten lopen minder snel onder.', 'Planten zijn goedkoper dan tegels.'], goed: 1,
        hint: 'Let op de woorden niet alleen. Wat komt er na de dubbele punt?',
        uitleg: 'Niet alleen mooier betekent: mooier is een bijzaak, er komt nog iets belangrijkers. Na de dubbele punt staat het echte voordeel: het water zakt in de grond, dus straten lopen minder snel onder. Over de prijs zegt de tekst niets.' },
      { vorm: 'tekst', vraag: 'Morgen gaan wij met de trein naar Utrecht. Wat is de persoonsvorm?', goed: ['gaan'],
        hint: 'Zet de zin in de verleden tijd. Welk woord verandert dan?',
        uitleg: 'Maak er verleden tijd van: Gisteren gingen wij met de trein naar Utrecht. Gaan verandert in gingen. Dat is de persoonsvorm.' },
      { vorm: 'koppel', vraag: 'Koppel elk signaalwoord aan wat het aangeeft.', paren: [['want', 'reden'], ['dus', 'conclusie'], ['bijvoorbeeld', 'voorbeeld']],
        hint: 'Na want volgt waarom iets zo is.',
        uitleg: 'Want geeft een reden. Dus geeft een conclusie. Bijvoorbeeld kondigt een voorbeeld aan.' }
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
      { vorm: 'kaart', vraag: 'Tik op de Waddenzee.', doel: 'nl:waddenzee',
        hint: 'De Waddenzee ligt helemaal bovenaan, tussen het land en de eilanden.',
        uitleg: 'De Waddenzee ligt tussen de Waddeneilanden en het vasteland. Bij eb valt een groot deel droog.' }
    ],
    2: [
      { vorm: 'kaart', vraag: 'Tik op de provincie Friesland.', doel: 'prov:friesland',
        hint: 'Friesland ligt in het noorden, links van Groningen.',
        uitleg: 'Friesland ligt in het noorden van Nederland, tussen het IJsselmeer en Groningen.' },
      { vorm: 'kaartnaam', topo: true, vraag: 'Welke provincie is oranje gekleurd? Typ de naam.', doel: 'prov:limburg', goed: ['Limburg'],
        hint: 'Deze provincie is lang en smal en ligt tussen België en Duitsland.',
        uitleg: 'Dit is Limburg, de zuidelijkste provincie. Maastricht is daar de hoofdstad.' },
      { vorm: 'kaart', vraag: 'Tik op de stad Utrecht.', doel: 'plaats:nl:utrecht', steden: true,
        hint: 'De stad Utrecht ligt midden in het land, in de provincie Utrecht.',
        uitleg: 'Utrecht ligt bijna precies in het midden van Nederland.' },
      { vorm: 'koppel', vraag: 'Koppel elke provincie aan haar hoofdstad.', paren: [['Friesland', 'Leeuwarden'], ['Drenthe', 'Assen'], ['Limburg', 'Maastricht']],
        hint: 'Maastricht ligt helemaal in het zuiden. Leeuwarden ligt in het noorden, net als Friesland.',
        uitleg: 'Friesland: Leeuwarden. Drenthe: Assen. Limburg: Maastricht.' }
    ],
    3: [
      { vorm: 'kaart', vraag: 'Tik op Zwolle, de hoofdstad van Overijssel.', doel: 'plaats:nl:zwolle', steden: true,
        hint: 'Zwolle ligt in het noordwesten van Overijssel, niet ver van het IJsselmeer.',
        uitleg: 'Zwolle ligt aan de IJssel, in het noordwesten van Overijssel.' },
      { vorm: 'kaartnaam', topo: true, steden: true, vraag: 'De oranje stip is de hoofdstad van Zeeland. Hoe heet deze stad?', doel: 'plaats:nl:middelburg', goed: ['Middelburg'],
        hint: 'De stad ligt op Walcheren en begint met een M.',
        uitleg: 'Middelburg is de hoofdstad van Zeeland. Vlissingen ligt er vlak bij, maar is niet de hoofdstad.' },
      { vorm: 'kaart', vraag: 'Tik op de provincie Flevoland.', doel: 'prov:flevoland',
        hint: 'Flevoland is de jongste provincie. Het land is drooggemaakt en ligt in het IJsselmeer.',
        uitleg: 'Flevoland ligt in het midden, waar vroeger water was. Het is in 1986 een provincie geworden.' },
      { vorm: 'koppel', vraag: 'Koppel elke provincie aan haar hoofdstad.', paren: [['Noord-Brabant', '’s-Hertogenbosch'], ['Overijssel', 'Zwolle'], ['Gelderland', 'Arnhem']],
        hint: 'De hoofdstad is niet altijd de grootste stad. Eindhoven en Nijmegen zijn geen hoofdstad.',
        uitleg: 'Noord-Brabant: ’s-Hertogenbosch (Den Bosch). Overijssel: Zwolle. Gelderland: Arnhem.' }
    ],
    4: [
      { vorm: 'kaart', vraag: 'Tik op Maastricht.', doel: 'plaats:nl:maastricht', steden: true,
        hint: 'Maastricht ligt in het puntje van Limburg, helemaal in het zuiden.',
        uitleg: 'Maastricht is de hoofdstad van Limburg en ligt in het zuidelijkste puntje van Nederland.' },
      { vorm: 'volgorde', vraag: 'Zet de bewoonde Waddeneilanden op volgorde, van west naar oost.', goed: ['Texel', 'Vlieland', 'Terschelling', 'Ameland', 'Schiermonnikoog'],
        hint: 'Texel ligt het dichtst bij Noord-Holland, Schiermonnikoog het dichtst bij Groningen.',
        uitleg: 'Van west naar oost: Texel, Vlieland, Terschelling, Ameland, Schiermonnikoog. Een ezelsbruggetje: TV Tegen Alle Saaiheid.' },
      { vorm: 'kaartnaam', topo: true, vraag: 'Welke provincie is oranje gekleurd? Typ de naam.', doel: 'prov:gelderland', goed: ['Gelderland'],
        hint: 'Het is de grootste provincie van Nederland. De Veluwe ligt erin.',
        uitleg: 'Dit is Gelderland. Arnhem is de hoofdstad.' },
      { vorm: 'kaart', vraag: 'Tik op Leeuwarden, de hoofdstad van Friesland.', doel: 'plaats:nl:leeuwarden', steden: true,
        hint: 'Leeuwarden ligt in het noordelijke deel van Friesland, een stuk van de Waddenzee af.',
        uitleg: 'Leeuwarden ligt in het noordelijke deel van Friesland. Het is de grootste stad van de provincie.' }
    ]
  }
};

/* ===== Rondleiding van 10 vragen (op-niveau.nl/demo/ zonder ?vak=) =====
   Laat de werking van Op Niveau zien: vragen uit verschillende vakken, met verschillende vraagvormen,
   op het niveau van de gekozen groep, en bij een paar vragen het uitlegfilmpje dat in de app bij dat onderwerp hoort.
   Extra vakken hebben hier één vraag per groep. Zelfde regels als hierboven. */
const DEMO_VAKKEN_EXTRA = {
  engels: { naam: 'Engels', wm: 'woordmerk-engels-donker.svg' },
  natuur: { naam: 'Natuur & Techniek', icoon: 'natuur' },
  verkeer: { naam: 'Verkeer', icoon: 'verkeer' },
  geschiedenis: { naam: 'Geschiedenis', icoon: 'geschiedenis' },
  burgerschap: { naam: 'Burgerschap', icoon: 'burgerschap' }
};
const DEMO_EXTRA = {
  engels: {
    1: { vorm: 'koppel', vraag: 'Koppel het Engelse woord aan het Nederlandse woord.', paren: [['dog', 'hond'], ['cat', 'kat'], ['red', 'rood']],
      hint: 'Zeg de Engelse woorden hardop. Welke lijken op een Nederlands woord?',
      uitleg: 'Dog is hond, cat is kat en red is rood.' },
    2: { vorm: 'mc', vraag: 'Hoe zeg je in het Engels: Ik heb een broer?', opties: ['I am a brother.', 'I have a brother.', 'I has a brother.'], goed: 1,
      hint: 'Hebben is in het Engels have. Bij I hoort have.',
      uitleg: 'I have a brother. I am betekent ik ben. Has gebruik je bij he, she en it.' },
    3: { vorm: 'tekst', vraag: 'Vul in: She … to school every day. (walk)', goed: ['walks'],
      hint: 'Bij he, she en it komt er in de tegenwoordige tijd iets achter het werkwoord.',
      uitleg: 'Bij he, she en it zet je een -s achter het werkwoord: she walks.' },
    4: { vorm: 'mc', vraag: 'Welke zin is goed?', opties: ['He don’t like football.', 'He doesn’t like football.', 'He not likes football.'], goed: 1,
      hint: 'Bij he, she en it gebruik je in een ontkenning does, niet do.',
      uitleg: 'He doesn’t like football. Bij he, she en it is het does not, kort doesn’t. Het werkwoord like krijgt dan geen -s.' }
  },
  verkeer: {
    1: { vorm: 'mc', vraag: 'Je wilt bij een zebrapad oversteken. Wat doe je eerst?', opties: ['Meteen oversteken, auto’s moeten toch stoppen', 'Stilstaan en kijken: links, rechts en nog een keer links', 'Snel naar de overkant rennen'], goed: 1,
      hint: 'Ook bij een zebrapad stopt niet elke auto. Wat moet je weten voordat je gaat?',
      uitleg: 'Je blijft eerst staan en kijkt links, rechts en nog een keer links. Is het veilig, dan steek je rustig over.' },
    2: { vorm: 'mc', vraag: 'Een rond bord met een rode rand en een witte binnenkant. Wat betekent dat?', opties: ['Eenrichtingsverkeer', 'Gesloten voor alle voertuigen', 'Hier mag je parkeren'], goed: 1,
      hint: 'Een rond bord met een rode rand is een verbod.',
      uitleg: 'Een rond wit bord met een rode rand betekent: gesloten voor alle voertuigen, in beide richtingen. Je mag er dus ook niet fietsen.' }
  },
  natuur: {
    1: { vorm: 'volgorde', vraag: 'Zo groeit een kikker. Zet het op volgorde.', goed: ['kikkerdril', 'kikkervisje', 'kikkervisje met pootjes', 'kikker'],
      hint: 'Een kikker begint als een eitje in het water.',
      uitleg: 'Eerst zijn er eitjes: kikkerdril. Daaruit komen kikkervisjes. Die krijgen pootjes en worden een kikker.' },
    2: { vorm: 'koppel', vraag: 'Koppel elk dier aan wat het eet.', paren: [['koe', 'planteneter'], ['wolf', 'vleeseter'], ['varken', 'alleseter']],
      hint: 'Een alleseter eet zowel planten als vlees.',
      uitleg: 'Een koe eet gras: een planteneter. Een wolf jaagt op andere dieren: een vleeseter. Een varken eet planten én vlees: een alleseter.' },
    4: { vorm: 'mc', vraag: 'Een plant maakt bij fotosynthese zuurstof. Wat maakt de plant nog meer?', opties: ['Glucose (suiker)', 'Koolstofdioxide', 'Stikstof'], goed: 0,
      hint: 'De plant gebruikt koolstofdioxide en water. Wat heeft de plant zelf nodig als voedsel?',
      uitleg: 'Met licht maakt de plant van koolstofdioxide en water glucose en zuurstof. Koolstofdioxide neemt de plant op, die maakt hij niet.' }
  },
  geschiedenis: {
    3: { vorm: 'volgorde', vraag: 'Zet op volgorde, van vroeg naar laat.', goed: ['De Romeinen in Nederland', 'Karel de Grote', 'De Gouden Eeuw', 'De Tweede Wereldoorlog'],
      hint: 'De Gouden Eeuw is de 17e eeuw. Karel de Grote leefde rond het jaar 800.',
      uitleg: 'De Romeinen waren hier rond het begin van de jaartelling. Karel de Grote leefde rond 800. De Gouden Eeuw is de 17e eeuw. De Tweede Wereldoorlog was van 1939 tot 1945.' },
    4: { vorm: 'koppel', vraag: 'Koppel elk jaartal aan de gebeurtenis.', paren: [['1568', 'begin van de Tachtigjarige Oorlog'], ['1945', 'einde van de Tweede Wereldoorlog'], ['1989', 'val van de Berlijnse Muur']],
      hint: 'De Tachtigjarige Oorlog eindigde in 1648. Tel terug.',
      uitleg: '1648 − 80 = 1568: het begin van de Tachtigjarige Oorlog. In 1945 eindigde de Tweede Wereldoorlog. In 1989 viel de Berlijnse Muur.' }
  },
  burgerschap: {
    3: { vorm: 'mc', vraag: 'Wie kiezen de leden van de Tweede Kamer?', opties: ['De koning', 'Nederlanders van 18 jaar en ouder', 'De minister-president'], goed: 1,
      hint: 'In Nederland is er bij verkiezingen een stemhokje. Wie mogen daar stemmen?',
      uitleg: 'Bij de verkiezingen kiezen Nederlanders van 18 jaar en ouder de 150 leden van de Tweede Kamer. De koning en de minister-president kiezen ze niet.' }
  }
};
// [vak, nummer in DEMO_VRAGEN] of [vak] voor een vraag uit DEMO_EXTRA
const DEMO_RONDE = {
  1: [['rekenen', 0], ['taal', 0], ['topo', 0], ['engels'], ['rekenen', 1], ['verkeer'], ['taal', 1], ['topo', 2], ['natuur'], ['rekenen', 2]],
  2: [['rekenen', 0], ['taal', 0], ['topo', 0], ['engels'], ['rekenen', 1], ['verkeer'], ['taal', 1], ['topo', 1], ['natuur'], ['rekenen', 2]],
  3: [['rekenen', 0], ['taal', 0], ['topo', 0], ['engels'], ['rekenen', 1], ['geschiedenis'], ['taal', 2], ['topo', 1], ['burgerschap'], ['rekenen', 2]],
  4: [['rekenen', 0], ['taal', 0], ['topo', 0], ['engels'], ['rekenen', 2], ['geschiedenis'], ['taal', 2], ['topo', 1], ['natuur'], ['rekenen', 3]]
};
// uitlegfilmpjes uit de app (media/uitlegfilmpjes/), per vak-groep-nummer
const DEMO_FILMS = {
  'rekenen-1-0': 'rekenen/g3-over-tien', 'taal-1-1': 'taal/t4-d-of-t',
  'rekenen-2-1': 'rekenen/g6-breuken', 'taal-2-0': 'taal/t7-kofschip',
  'taal-3-2': 'taal/t7-kofschip', 'rekenen-3-1': 'rekenen/g7-procenten',
  'taal-4-2': 'taal/t6-persoonsvorm'
};
