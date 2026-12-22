/* Pabo op Niveau: extra vragen op niveau 3 (verdieping) voor de toelatingstoets aardrijkskunde.
   Adviesrapport grote ronde 22-12: per toets minstens 200 vragen die echt op niveau 3 zitten, met meer vraagvormen. Onderaan ook juist/onjuist- en volgordevragen op niveau 1 en 2, zodat er bij oefenen nooit drie meerkeuzevragen achter elkaar komen.
   Laden NA tt-aardrijkskunde-beeld.js en VÓÓR tt-aardrijkskunde-fu.js. De vragen komen achteraan (nummers van oude vragen blijven gelijk).
   n3: meerkeuze, het eerste antwoord is goed; bij elke foute keuze staat waarom die niet klopt (fu).
   twee: combinatievraag met twee uitspraken. jo3/vo3: juist-onjuist en volgorde op niveau 3. */
(function () {
  'use strict';
  const T = window.TT; if (!T) return;
  const V = T.vragen;
  const n3 = (ld, v, goed, fout, uitleg, extra) => V.push(Object.assign({ soort: 'mc', ld, niv: 'v', v, goed, opties: [goed, ...fout.map(f => f[0])], uitleg, fu: Object.fromEntries(fout) }, extra || {}));
  const U = ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'];
  const twee = (ld, over, u1, j1, r1, u2, j2, r2) => {
    const goed = U[j1 && j2 ? 2 : j1 ? 0 : j2 ? 1 : 3], fu = {};
    U.forEach(o => { if (o === goed) return; const z1 = o === U[0] || o === U[2], z2 = o === U[1] || o === U[2]; fu[o] = [z1 !== j1 ? 'Uitspraak 1 is ' + (j1 ? 'wel' : 'niet') + ' juist: ' + r1 : '', z2 !== j2 ? 'Uitspraak 2 is ' + (j2 ? 'wel' : 'niet') + ' juist: ' + r2 : ''].filter(Boolean).join(' '); });
    V.push({ soort: 'mc', ld, niv: 'v', v: `Over ${over} worden twee uitspraken gedaan. Uitspraak 1: ${u1} Uitspraak 2: ${u2} Welke uitspraak is juist?`, goed, opties: U.slice(), vast: true, combi: true, uitleg: 'Uitspraak 1: ' + r1 + ' Uitspraak 2: ' + r2, fu });
  };
  const JO = 'Zijn deze stellingen juist of onjuist?';
  const jo3 = (ld, stellingen, uitleg, extra) => V.push(Object.assign({ soort: 'jo', ld, niv: 'v', v: JO, stellingen, uitleg }, extra || {}));
  const vo3 = (ld, v, items, uitleg, extra) => V.push(Object.assign({ soort: 'volgorde', ld, niv: 'v', v, items, uitleg }, extra || {}));

  // ===== A.1 Geografische vragen en onderzoek =====
  n3('A.1.1', 'Welke onderzoeksvraag is verklarend en ook goed te onderzoeken met cijfers van het CBS?', 'Waarom groeit het aantal inwoners van Almere sneller dan dat van Lelystad?',
    [['Hoeveel inwoners heeft Almere nu?', 'Dat is een beschrijvende vraag: je vraagt naar een feit, niet naar een oorzaak.'],
     ['Hoe kan Almere de groei van het verkeer het best opvangen?', 'Dat is een oplossende vraag: je zoekt een maatregel.'],
     ['Hoeveel inwoners zal Almere hebben over vijftig jaar?', 'Dat is een voorspellende vraag over de toekomst.']],
    'Een verklarende vraag zoekt een oorzaak (waarom). Met cijfers over verhuizingen en woningbouw kun je die vraag onderzoeken.');
  n3('A.1.1', 'Welke stap hoort als eerste in dit onderzoek?', 'Een onderzoeksvraag opstellen',
    [['Meteen de temperatuur meten in alle wijken', 'Meten doe je pas als je weet wat je precies wilt weten; eerst komt de onderzoeksvraag.'], ['Een verwachting opschrijven over de warmste wijk', 'Een verwachting (hypothese) hoort bij een vraag; die vraag moet er dus eerst zijn.'], ['Een kaart maken met de temperatuur per wijk', 'Een kaart maak je pas als je gegevens hebt verzameld.']],
    'Een geografisch onderzoek begint met een vraag. Daarna verzamel je gegevens, orden je ze, trek je een conclusie en presenteer je de uitkomst.',
    { ctx: 'Een klas wil onderzoeken waarom het in sommige wijken van hun stad op hete dagen warmer is dan in andere.' });
  n3('A.1.1', 'Welke bron is het meest betrouwbaar voor deze vraag?', 'Metingen van het KNMI in De Bilt over vijftig jaar',
    [['Een kaart van het KNMI met de temperatuur op één hete dag', 'Eén dag laat geen trend over vijftig jaar zien.'], ['Een artikel van een klimaatwetenschapper over hitte in Europa', 'Een artikel over Europa zegt niet precies wat er in De Bilt is gemeten.'], ['Metingen van een weerstation in je eigen tuin van het afgelopen jaar', 'Eén jaar en een eigen station zijn te weinig voor een trend over vijftig jaar.']],
    'Voor een trend heb je metingen over vele jaren nodig, van een organisatie die zorgvuldig meet.',
    { ctx: 'Je wilt weten of het aantal tropische dagen (30 °C of meer) in De Bilt de laatste vijftig jaar is toegenomen.' });
  n3('A.1.1', 'Welke conclusie mag je trekken uit deze gegevens?', 'In deze straat is het op die dag warmer op plekken met weinig groen.',
    [['In alle steden van Nederland is het op hete dagen warmer zonder groen.', 'Eén meetdag in één straat is te weinig om iets over alle steden te zeggen.'],
     ['Bomen zorgen ervoor dat het nooit warmer wordt dan 30 °C.', 'Ook onder de bomen was het nog 31 °C, dus dat klopt niet.'],
     ['Het verschil komt door de wind en niet door het groen.', 'Over wind zijn geen gegevens gemeten, dus dat kun je niet concluderen.']],
    'Een conclusie mag niet verder gaan dan je gegevens. Je hebt één straat op één dag gemeten.',
    { bron: 'Leerlingen meten op een hete middag de temperatuur in één straat. Op het stenen plein is het 36 °C, op de stoep 34 °C en onder de bomen 31 °C.' });
  twee('A.1.1', 'geografisch onderzoek', 'Bij een enquête onder twintig klasgenoten kun je de uitkomst niet zomaar voor heel Nederland laten gelden.', true, 'twintig klasgenoten zijn geen goede steekproef voor het hele land.',
    'Een kaart van honderd jaar geleden kan helpen om veranderingen in een gebied te laten zien.', true, 'als je hem naast een kaart van nu legt, zie je wat er veranderd is.');
  vo3('A.1.1', 'Zet de stappen van een geografisch onderzoek in de goede volgorde.', ['Een onderzoeksvraag stellen', 'Gegevens verzamelen, bijvoorbeeld met metingen of kaarten', 'De gegevens ordenen in een tabel of grafiek', 'Een conclusie trekken en de vraag beantwoorden'],
    'Je begint met een vraag. Dan verzamel en orden je gegevens. Pas daarna kun je een conclusie trekken.');
  n3('A.1.1', 'Welk kaarttype past het best bij deze vraag?', 'Een kaart met de bodemhoogte van Nederland',
    [['Een kaart met de provinciegrenzen', 'Grenzen zeggen niets over hoe hoog of laag het land ligt.'],
     ['Een kaart met de spoorlijnen', 'Spoorlijnen zeggen niets over het risico op overstromingen.'],
     ['Een kaart met de grootste steden', 'Waar steden liggen zegt niet hoe laag het land is.']],
    'Bij een vraag over overstromingen kijk je naar de hoogte van het land: laaggelegen gebieden lopen meer risico.',
    { ctx: 'Je onderzoekt welke delen van Nederland het meeste risico lopen bij een dijkdoorbraak.' });

  // ===== A.3 Kaarten en atlas =====
  n3('A.3.1', 'Hoeveel kilometer lopen de wandelaars?', '7,5 km',
    [['75 km', 'Dat is tien keer te veel: 3 cm keer 250.000 is 750.000 cm, en dat is 7,5 km.'],
     ['750 m', 'Dat is tien keer te weinig: 750.000 cm is 7.500 m.'],
     ['0,75 km', 'Dat is 750 m, tien keer te weinig.']],
    '3 × 250.000 = 750.000 cm. Dat is 7.500 m, dus 7,5 km.',
    { ctx: 'Een wandelroute is op een kaart met schaal 1 : 250.000 precies 3 cm lang.' });
  n3('A.3.1', 'Welke schaal heeft deze kaart?', '1 : 200.000',
    [['1 : 20.000', 'Dan zou 4 cm maar 800 m zijn, en geen 8 km.'],
     ['1 : 2.000.000', 'Dan zou 4 cm al 80 km zijn.'],
     ['1 : 50.000', 'Dan zou 4 cm 2 km zijn.']],
    '8 km = 800.000 cm. 800.000 : 4 = 200.000, dus 1 cm op de kaart is 200.000 cm (2 km) in het echt.',
    { ctx: 'Twee dorpen liggen 8 km uit elkaar. Op de kaart is de afstand 4 cm.' });
  n3('A.3.1', 'Welke kaart heeft de meeste details?', 'Een kaart met schaal 1 : 10.000',
    [['Een kaart met schaal 1 : 100.000', 'Hoe groter het getal achter de dubbele punt, hoe minder details. 100.000 is groter dan 10.000.'],
     ['Een kaart met schaal 1 : 1.000.000', 'Die kaart toont een groot gebied met weinig details.'],
     ['Een kaart met schaal 1 : 25.000.000', 'Dit is een wereldkaart in een atlas, met heel weinig details.']],
    'Een kleine schaalwaarde (zoals 1 : 10.000) betekent dat de kaart ingezoomd is: je ziet een klein gebied met veel details.');
  n3('A.3.1', 'In welke richting ligt Vlissingen vanuit Groningen?', 'Zuidwest',
    [['Zuidoost', 'Vlissingen ligt in Zeeland, in het uiterste westen; oost klopt dus niet.'], ['Noordwest', 'Groningen ligt helemaal in het noorden; Vlissingen ligt zuidelijker.'], ['West', 'Vlissingen ligt ook flink zuidelijker dan Groningen, dus niet recht west.']],
    'Vlissingen ligt bijna 2° zuidelijker en 3° westelijker dan Groningen. Dat is ongeveer even ver naar het zuiden als naar het westen: zuidwest.');
  n3('A.3.1', 'Welke plaats ligt op ongeveer 52° NB en 5° OL?', 'Utrecht',
    [['Groningen', 'Groningen ligt op ongeveer 53° NB en 6,5° OL, verder naar het noordoosten.'], ['Maastricht', 'Maastricht ligt op ongeveer 51° NB, zuidelijker dan 52°.'], ['Vlissingen', 'Vlissingen ligt op ongeveer 51,5° NB en 3,5° OL, verder naar het zuidwesten.']],
    'Nederland ligt tussen ongeveer 51° en 53° NB en tussen 3° en 7° OL. Utrecht ligt in het midden van het land.');
  n3('A.3.2', 'Hoe heet dit spreidingspatroon?', 'Verspreid',
    [['Lijnvormig', 'Lijnvormig is het als boerderijen op een rij langs één weg of dijk liggen. Hier ligt elke boerderij midden in haar eigen land.'], ['Geconcentreerd', 'Geconcentreerd betekent dicht bij elkaar op één plek, zoals in een dorp.'], ['Geclusterd rond een kerk', 'Dan zouden de huizen samen rond een kern liggen, zoals in een esdorp.']],
    'Verspreid betekent dat de dingen los van elkaar over een gebied liggen, zoals boerderijen op het platteland met elk een eigen stuk land.', { bron: 'Op een kaart van de Achterhoek zie je boerderijen. Elke boerderij ligt midden tussen haar eigen weilanden en akkers. Wegen lopen kriskras tussen de boerderijen door.' });
  n3('A.3.3', 'Wat is de beste verklaring voor dit patroon?', 'Het binnenland is grotendeels droog; langs de kust valt genoeg regen.',
    [['In het binnenland liggen geen bodemschatten.', 'Er liggen juist veel bodemschatten in het binnenland, maar er wonen weinig mensen.'], ['Het binnenland is bergachtig en daardoor moeilijk bereikbaar.', 'Het binnenland van Australië is vooral vlak; het is droog, niet bergachtig.'], ['De meeste Australiërs werken in de visserij.', 'Maar een klein deel werkt in de visserij; de meeste mensen werken in de steden.']],
    'Het binnenland van Australië is woestijn en steppe: weinig regen, dus weinig landbouw en werk. Aan de kust valt meer regen en liggen de havens en steden.',
    { bron: 'Op een bevolkingskaart van Australië wonen bijna alle mensen in een smalle strook langs de kust, vooral in het zuidoosten.' });
  n3('A.3.3', 'Op een satellietbeeld van de aarde bij nacht zie je overal lichtjes. Wat kun je uit zo’n beeld het minst goed afleiden?', 'Hoeveel mensen er in een land wonen',
    [['Waar grote steden liggen', 'Grote steden geven juist veel licht en zijn goed te zien.'],
     ['Welke gebieden veel elektriciteit gebruiken', 'Licht in de nacht laat zien waar veel stroom gebruikt wordt.'],
     ['Waar de grote snelwegen lopen', 'Verlichte wegen tussen steden zijn op zo’n kaart vaak als lijnen te zien.']],
    'Licht laat welvaart en stroomgebruik zien. Een dichtbevolkt maar arm gebied geeft weinig licht. Het aantal inwoners lees je er dus niet goed uit af.');
  jo3('A.3.1', [['Bij schaal 1 : 200.000 is 3 cm in werkelijkheid 600 m.', false], ['Lijnen die punten van gelijke hoogte verbinden heten hoogtelijnen.', true], ['Hoe dichter hoogtelijnen bij elkaar liggen, hoe steiler de helling is.', true]],
    '3 × 200.000 = 600.000 cm = 6 km, geen 600 m. Hoogtelijnen dicht bij elkaar betekenen een steile helling.');

  // ===== B.3 Economie en globalisering =====
  n3('B.3.1', 'Welke verandering past bij de ontwikkeling van Nederland sinds 1900?', 'Minder banen in landbouw en industrie, meer in diensten',
    [['Meer banen in de landbouw, omdat er meer mensen te eten moeten hebben', 'Door machines zijn er juist veel minder boeren nodig.'],
     ['Meer banen in de industrie dan in de dienstverlening', 'Nu werkt verreweg het grootste deel van de mensen in de dienstverlening.'],
     ['De verdeling is gelijk gebleven, want de economie verandert maar langzaam', 'De verdeling over de sectoren is in een eeuw sterk veranderd.']],
    'Als een land rijker wordt, verschuift het werk van de primaire en secundaire sector naar de tertiaire en quartaire sector.');
  n3('B.3.1', 'In welke sector werkt een leerkracht op een openbare basisschool?', 'De quartaire sector (niet-commerciële diensten)',
    [['De tertiaire sector (commerciële diensten)', 'Een openbare school maakt geen winst en wordt door de overheid betaald, dus dat is quartair.'],
     ['De secundaire sector', 'In de secundaire sector maak je producten, zoals in een fabriek.'],
     ['De primaire sector', 'In de primaire sector win je grondstoffen of voedsel, zoals een boer of visser.']],
    'Diensten die door de overheid worden betaald en geen winst maken (onderwijs, zorg, politie) horen bij de quartaire sector.');
  n3('B.3.1', 'Een Nederlandse chocolademaker koopt cacao van boeren in Ivoorkust, maakt er in Zaandam chocola van en verkoopt die via een webwinkel. Welke rij sectoren hoort bij deze keten?', 'Primair → secundair → tertiair',
    [['Secundair → primair → tertiair', 'De boer die cacao teelt hoort bij de primaire sector, en die komt eerst.'], ['Primair → tertiair → secundair', 'De fabriek (secundair) maakt de chocola voordat de webwinkel (tertiair) hem verkoopt.'], ['Primair → secundair → quartair', 'Een webwinkel wil winst maken: dat is commerciële dienstverlening, de tertiaire sector.']],
    'Primair (de boer teelt cacao), secundair (de fabriek maakt chocola), tertiair (de winkel verkoopt die).');
  n3('B.3.2', 'Waarom ligt de grote chemische industrie van Nederland vooral in het Rotterdamse havengebied?', 'Olie komt er per schip binnen, en producten gaan zo verder.',
    [['Er wonen daar weinig mensen die last hebben van de fabrieken.', 'Rond Rotterdam wonen juist veel mensen.'],
     ['De grond is daar zo vruchtbaar dat er veel grondstoffen voor de fabrieken groeien.', 'Chemische industrie gebruikt vooral aardolie, geen landbouwgewassen.'],
     ['Er geldt daar geen milieuwet voor fabrieken.', 'Ook in Rotterdam gelden milieuregels.']],
    'Industrie die zware grondstoffen gebruikt, vestigt zich graag aan diep water. Aanvoer en afvoer per schip zijn goedkoop.');
  n3('B.3.2', 'Waarom werd het Ruhrgebied minder belangrijk als industriegebied?', 'Steenkool uit het buitenland werd goedkoper.',
    [['De Rijn werd te ondiep voor schepen.', 'De Rijn is nog steeds een drukke vaarroute.'],
     ['De bewoners wilden niet meer in fabrieken werken.', 'Er gingen juist veel banen verloren; mensen werden ontslagen.'],
     ['Duitsland verbood het gebruik van staal.', 'Er is geen verbod op staal; de vraag ging naar goedkopere landen.']],
    'Steenkool en staal konden elders goedkoper worden gemaakt. Mijnen en fabrieken sloten, en het gebied ging over op diensten en nieuwe industrie.');
  n3('B.3.2', 'Welke vestigingsfactor is voor deze bedrijven het belangrijkst?', 'Kenniswerkers en universiteiten in de buurt',
    [['Goedkope arbeid', 'Chips ontwerpen vraagt dure specialisten, geen goedkope arbeid.'],
     ['Een grote zeehaven voor de aanvoer van onderdelen', 'Kleine, dure chipmachines gaan vaak per vliegtuig of vrachtwagen; een haven is minder belangrijk.'],
     ['Veel landbouwgrond', 'Hightechbedrijven hebben geen landbouwgrond nodig.']],
    'Hightechbedrijven zoeken kenniswerkers en samenwerking met universiteiten. Dat is in de regio Eindhoven sterk aanwezig.',
    { bron: 'Rond Eindhoven zitten veel bedrijven die chipmachines en medische apparaten ontwerpen.' });
  n3('B.3.3', 'Wat is een nadeel van globalisering voor de mensen in deze landen?', 'Het werk is vaak zwaar en de lonen zijn laag.',
    [['Er verdwijnt werk in de landbouw, dus er komen per saldo minder banen.', 'Per saldo komen er juist banen bij: de fabrieken trekken veel arbeiders aan.'], ['De kleding wordt duurder voor de mensen in Europa.', 'Kleding uit deze landen is juist goedkoop, en dat is geen nadeel voor de mensen daar.'], ['Er komen vooral banen voor hoogopgeleiden bij.', 'Het gaat vooral om eenvoudig fabriekswerk voor veel mensen.']],
    'Fabrieken komen naar landen met lage lonen. Dat geeft werk, maar vaak in slechte omstandigheden.',
    { bron: 'Veel kledingmerken laten hun kleding maken in landen als Bangladesh en Cambodja.' });
  n3('B.3.3', 'Waardoor kon de wereldhandel na 1960 zo sterk groeien?', 'Containers maakten vervoer veel goedkoper.',
    [['Alle landen schaften hun invoerheffingen af.', 'Veel heffingen werden lager, maar zeker niet alle landen schaften ze af.'], ['Vliegtuigen namen het meeste vrachtvervoer over.', 'Het meeste vrachtvervoer over lange afstand gaat nog steeds per schip.'], ['De olieprijs daalde na 1960 elk jaar.', 'De olieprijs schommelde sterk en steeg in de jaren zeventig juist hard.']],
    'Containers konden snel worden overgeladen van schip op trein en vrachtwagen. Samen met internet en telefonie werd handel over lange afstand goedkoop.');
  n3('B.3.3', 'Door een tyfoon liggen de chipfabrieken in Taiwan een week stil. Wat is het meest waarschijnlijke gevolg voor deze keten?', 'In China komen chips te laat binnen, dus er worden tijdelijk minder telefoons gemaakt.',
    [['De telefoons worden die week in de Verenigde Staten in elkaar gezet.', 'Verplaatsen van een fabriek kost maanden; de keten is niet zo snel om te bouwen.'], ['De metalen uit Afrika worden door de storm duurder.', 'De tyfoon is in Taiwan; de mijnen in Afrika merken er niets van.'], ['Er is geen gevolg, want de chips komen ook uit Zuid-Korea.', 'Zuid-Korea kan niet ineens de hele productie van Taiwan overnemen; er komen te weinig chips.']],
    'Elke stap is afhankelijk van de stap ervoor. Valt één schakel weg, dan staat de rest van de keten te wachten. Dat is het nadeel van een wereldwijde productieketen.',
    { bron: 'Een smartphone wordt in de Verenigde Staten ontworpen. Metalen komen uit Afrika en Zuid-Amerika, chips uit Taiwan en Zuid-Korea, en de telefoon wordt in China in elkaar gezet.' });
  twee('B.3.1', 'economische sectoren', 'Een visser op de Noordzee hoort bij de secundaire sector.', false, 'een visser haalt voedsel uit de natuur en hoort bij de primaire sector.',
    'Een bank en een supermarkt horen allebei bij de tertiaire sector.', true, 'het zijn commerciële diensten die winst willen maken.');
  twee('B.3.2', 'de haven van Rotterdam', 'De haven van Rotterdam is vooral belangrijk voor goederen die in Nederland zelf blijven.', false, 'een groot deel van de goederen gaat via de Rijn en per trein door naar Duitsland en verder.',
    'De haven is ontstaan omdat Rotterdam hoog boven zeeniveau ligt.', false, 'de haven ligt laag, bij de monding van Rijn en Maas; de ligging aan zee en rivier is de reden.');
  jo3('B.3.1', [['In rijke landen werkt het grootste deel van de mensen in de landbouw.', false], ['Een fabriek die fietsen maakt hoort bij de secundaire sector.', true], ['Een ziekenhuis dat door de overheid wordt betaald hoort bij de quartaire sector.', true]],
    'In rijke landen werken de meeste mensen in de dienstensector. Een fietsfabriek maakt producten en hoort dus bij de secundaire sector. Een ziekenhuis van de overheid heeft geen winstdoel: quartair.');
  vo3('B.3.3', 'Zet deze stappen in de reis van een spijkerbroek in de goede volgorde.', ['Katoen wordt geteeld in India', 'De stof wordt geweven en geverfd in een fabriek', 'De broek wordt genaaid in Bangladesh', 'Een containerschip brengt de broek naar Rotterdam', 'De broek ligt in een winkel in Utrecht'],
    'Eerst de grondstof, dan de verwerking, dan het vervoer en als laatste de verkoop.');
  n3('B.3.2', 'Waarom staan veel distributiecentra in Brabant en Limburg, tussen de havens en het Ruhrgebied?', 'Vandaar zijn klanten in drie landen snel te bereiken.',
    [['De grond is daar veel duurder dan in de Randstad.', 'De grond is daar juist goedkoper; dat is een reden om er te bouwen.'],
     ['Er liggen daar geen snelwegen, dus is het er rustig.', 'Er liggen juist veel snelwegen en spoorlijnen.'],
     ['Er wonen daar de meeste mensen van Europa.', 'Het gaat om de goede bereikbaarheid, niet om de bevolking van die gebieden zelf.']],
    'Een distributiecentrum zoekt een plek met goede wegen en spoor, ruimte en klanten binnen een dag rijden.');

  // ===== B.4 Ontwikkeling =====
  n3('B.4.1', 'Welk land is waarschijnlijk het minst ontwikkeld?', 'Land R: levensverwachting 55 jaar, 6 kinderen per vrouw',
    [['Land P: levensverwachting 82 jaar, 1,6 kinderen per vrouw', 'Een hoge levensverwachting en weinig kinderen passen bij een rijk land.'],
     ['Land Q: levensverwachting 76 jaar, 2,1 kinderen per vrouw', 'Dit land zit al ver in de ontwikkeling.'],
     ['Land S: levensverwachting 70 jaar, 2,8 kinderen per vrouw', 'Dit land scoort op beide punten beter dan land R.']],
    'Een lage levensverwachting en veel kinderen per vrouw horen bij een minder ontwikkeld land, met weinig zorg en weinig onderwijs.');
  n3('B.4.1', 'Wat is een gevolg van de koloniale tijd voor veel landen in Afrika?', 'Ze exporteren nog vaak vooral grondstoffen.',
    [['Ze hebben allemaal dezelfde taal gekregen.', 'Er worden in Afrika nog honderden talen gesproken.'],
     ['Ze hebben geen eigen grenzen meer.', 'Ze hebben wel grenzen, maar vaak getrokken door Europeanen.'],
     ['Ze zijn allemaal rijker geworden dan hun vroegere kolonisator.', 'De meeste zijn armer gebleven dan de Europese landen.']],
    'Koloniale machten haalden grondstoffen weg en bouwden weinig industrie. Veel landen verkopen nog steeds vooral onbewerkte producten.');
  n3('B.4.1', 'Waarom helpt het als zo’n land de koffie zelf brandt en verpakt?', 'Dan blijft er meer verdiend geld in het land zelf.',
    [['Dan wordt de koffie vanzelf duurder op de wereldmarkt.', 'De wereldmarktprijs wordt niet door één land bepaald.'],
     ['Dan hoeft het land geen koffie meer te exporteren.', 'Het land blijft koffie exporteren, maar dan als duurder eindproduct.'],
     ['Dan groeit de koffie sneller.', 'Branden en verpakken heeft geen invloed op hoe de plant groeit.']],
    'Aan bewerkte producten wordt meer verdiend dan aan grondstoffen. Die extra waarde blijft dan in het land, met extra banen.',
    { bron: 'Ethiopië verkoopt veel ongebrande koffiebonen. In rijke landen worden ze gebrand, verpakt en duur verkocht.' });
  n3('B.4.1', 'Wat is een voorbeeld van een pullfactor voor verhuizen van het platteland naar de stad?', 'Kans op werk en betere scholen in de stad',
    [['Droogte die de oogst laat mislukken', 'Droogte is een reden om weg te gaan: een pushfactor.'],
     ['Geweld in het eigen dorp', 'Geweld duwt mensen weg en is ook een pushfactor.'],
     ['Te weinig land voor alle kinderen van een boer', 'Te weinig land is een reden om te vertrekken, dus een pushfactor.']],
    'Een pullfactor trekt mensen naar een nieuwe plek. Een pushfactor duwt ze weg van de oude plek.');
  n3('B.4.1', 'Welke uitspraak over de HDI klopt?', 'Even rijke landen kunnen een andere HDI hebben.',
    [['De HDI kijkt alleen naar het inkomen per inwoner.', 'De HDI kijkt ook naar levensverwachting en onderwijs.'],
     ['Hoe hoger de HDI, hoe armer het land.', 'Een hoge HDI betekent juist een hoge ontwikkeling.'],
     ['De HDI is in elk land van de wereld gelijk.', 'De HDI verschilt sterk tussen landen.']],
    'De HDI combineert inkomen, levensverwachting en onderwijs. Een land met goede zorg en scholen kan hoger scoren dan een even rijk land zonder.');
  twee('B.4.1', 'ontwikkelingslanden', 'Microkrediet is een kleine lening waarmee iemand een eigen bedrijfje kan beginnen.', true, 'zo kan bijvoorbeeld een naaister een naaimachine kopen.',
    'Als een land meer grondstoffen exporteert, wordt het altijd rijk.', false, 'grondstofprijzen schommelen; landen die alleen grondstoffen verkopen blijven vaak kwetsbaar.');
  twee('B.4.1', 'welvaart en welzijn', 'Een land met veel welvaart heeft altijd ook het meeste welzijn.', false, 'ook in rijke landen kunnen mensen eenzaam of ongezond zijn; welvaart en welzijn vallen niet altijd samen.',
    'Welvaart gaat over geld en spullen, welzijn ook over gezondheid, veiligheid en vrijheid.', true, 'welzijn is breder dan welvaart.');
  jo3('B.4.1', [['In de meeste minder ontwikkelde landen is de bevolking gemiddeld oud.', false], ['Een hoge kindersterfte past bij een hoge HDI.', false], ['Eerlijke handel (fairtrade) wil boeren een betere prijs geven.', true]],
    'De bevolking in minder ontwikkelde landen is juist jong: er worden veel kinderen geboren. Een hoge kindersterfte past bij een lage HDI.');
  n3('B.4.1', 'Wat is de beste verklaring voor het verschil in levensverwachting tussen deze twee landen?', 'Land A heeft schoon water en goede zorg.',
    [['In land B wonen meer mensen in steden.', 'In steden is de zorg vaak juist beter; dat verklaart het niet.'],
     ['Land B ligt dichter bij de evenaar en is daarom warmer.', 'Warmte alleen verklaart geen verschil van twintig jaar.'],
     ['In land A krijgen vrouwen meer kinderen.', 'Meer kinderen per vrouw past juist bij een lagere ontwikkeling.']],
    'Schoon water, voeding, vaccinaties en artsen zijn de belangrijkste oorzaken van een lange levensverwachting.',
    { tabel: { kop: ['', 'Land A', 'Land B'], rijen: [['Levensverwachting', '81 jaar', '61 jaar'], ['Toegang tot schoon drinkwater', '100%', '55%'], ['Artsen per 10.000 inwoners', '38', '1']] } });
  n3('B.4.1', 'Waarom zijn veel landen in de Sahel kwetsbaar voor hongersnood?', 'De meeste mensen leven van landbouw op onzekere regen.',
    [['Er wonen daar bijna geen mensen.', 'In de Sahel wonen tientallen miljoenen mensen, en de bevolking groeit snel.'],
     ['Het regent er het hele jaar zoveel dat de oogst wegspoelt.', 'Het regent er juist weinig en onregelmatig.'],
     ['Er is daar geen enkele vorm van landbouw.', 'Er is wel landbouw en veeteelt, maar die is erg afhankelijk van de regen.']],
    'In de Sahel valt de regen in een kort regenseizoen. Blijft die weg, dan mislukt de oogst en is er weinig om op terug te vallen.');

  // ===== B.7 Energie =====
  n3('B.7.1', 'Waarom is het lastig om een land alleen op zon en wind te laten draaien?', 'Ze leveren niet altijd stroom als die nodig is.',
    [['Zonnepanelen werken niet in Nederland.', 'Ze werken wel in Nederland, alleen minder in de winter en ’s nachts helemaal niet.'],
     ['Windmolens maken meer CO₂ dan een kolencentrale.', 'Windmolens stoten bij het opwekken geen CO₂ uit.'],
     ['Er is in Nederland geen plek voor windmolens.', 'Er staan al veel windmolens, op land en op zee.']],
    'Bij weinig wind en geen zon is er weinig stroom. Daarom zijn opslag, een slim net en reservecentrales nodig.');
  n3('B.7.1', 'Welke energiebron is hernieuwbaar en levert ook stroom als het donker is en niet waait?', 'Waterkracht',
    [['Zonne-energie', 'Zonnepanelen leveren in het donker geen stroom.'], ['Windenergie op zee', 'Ook op zee leveren windmolens niets als het niet waait.'], ['Kernenergie', 'Een kerncentrale levert altijd stroom, maar uranium is niet hernieuwbaar.']],
    'Water in een stuwmeer kun je laten stromen wanneer er stroom nodig is. Daarom is waterkracht een goede aanvulling op zon en wind.');
  n3('B.7.1', 'Waarom is een land als Noorwegen geschikt voor waterkracht en Nederland veel minder?', 'Noorwegen heeft bergen en veel neerslag.',
    [['In Nederland regent het nooit.', 'Het regent in Nederland het hele jaar, maar het land is vlak.'],
     ['Nederland heeft geen rivieren.', 'Nederland heeft grote rivieren, maar ze stromen langzaam door het vlakke land.'],
     ['Noorwegen ligt dichter bij de evenaar en heeft daardoor meer zon.', 'Noorwegen ligt juist verder van de evenaar dan Nederland.']],
    'Voor waterkracht heb je water nodig dat van hoog naar laag stroomt. In een vlak land is dat hoogteverschil er nauwelijks.');
  n3('B.7.1', 'Wat is een belangrijk nadeel van kernenergie?', 'Het afval blijft heel lang gevaarlijk.',
    [['Er komt bij het opwekken veel CO₂ vrij.', 'Een kerncentrale stoot bij het opwekken bijna geen CO₂ uit.'],
     ['Het levert alleen stroom als de zon schijnt.', 'Een kerncentrale draait dag en nacht.'],
     ['Het werkt alleen in landen met bergen.', 'Een kerncentrale kan ook in een vlak land staan, zoals in Borssele.']],
    'Kernenergie is CO₂-arm en betrouwbaar, maar het afval moet duizenden jaren veilig worden opgeslagen en een ongeluk kan grote gevolgen hebben.');
  n3('B.7.2', 'Wat is de beste verklaring voor het verschil?', 'Land P heeft meer industrie, verwarming en verkeer.',
    [['In land Q wonen meer mensen.', 'Het gaat om het verbruik per inwoner, niet om het aantal inwoners.'],
     ['Land Q gebruikt alleen zonne-energie.', 'Dat staat niet in de gegevens en verklaart het lage verbruik niet.'],
     ['In land P is het altijd warm.', 'Een warm klimaat verklaart geen hoog energieverbruik voor verwarming.']],
    'Rijke landen gebruiken per inwoner veel energie voor fabrieken, huizen, auto’s en apparaten.',
    { bron: 'Land P is een rijk industrieland. Land Q is een arm landbouwland. In land P gebruikt een inwoner gemiddeld twintig keer zoveel energie als in land Q.' });
  n3('B.7.2', 'Wat laat het verschil tussen Nederland en Costa Rica vooral zien?', 'Goed welzijn kan ook met veel minder energie.',
    [['Costa Rica is rijker dan Nederland.', 'Costa Rica heeft een lager gemiddeld inkomen dan Nederland.'],
     ['Meer energie geeft altijd een langer leven.', 'Costa Rica gebruikt veel minder energie, maar de levensverwachting is bijna even hoog.'],
     ['In Costa Rica gebruikt niemand elektriciteit.', 'Bijna iedereen in Costa Rica heeft elektriciteit.']],
    'Boven een bepaald niveau voegt extra energieverbruik weinig toe aan gezondheid of geluk.',
    { bron: 'Costa Rica gebruikt per inwoner maar een klein deel van de energie die een Nederlander gebruikt. Toch is de levensverwachting er bijna even hoog.' });
  twee('B.7.1', 'energiebronnen', 'Biomassa is een hernieuwbare energiebron als er net zoveel bijgroeit als er wordt verbrand.', true, 'de planten nemen bij het groeien weer CO₂ op.',
    'Aardgas is een fossiele brandstof, ook al verbrandt het schoner dan steenkool.', true, 'aardgas is in miljoenen jaren ontstaan en raakt op, net als steenkool en aardolie.');
  twee('B.7.1', 'energie in Nederland', 'Windparken worden vooral op de Noordzee gebouwd, omdat het daar minder hard waait dan op land.', false, 'het is andersom: boven zee waait het harder en vaker, omdat niets de wind afremt.',
    'Nederland haalt nog steeds het meeste aardgas uit het Groningenveld.', false, 'de gaswinning in Groningen is gestopt vanwege de aardbevingen.');
  jo3('B.7.1', [['Uranium is een fossiele brandstof.', false], ['Windenergie stoot bij het opwekken geen CO₂ uit.', true], ['Een warmtepomp gebruikt stroom om warmte uit de lucht of de bodem te halen.', true]],
    'Uranium is een splijtstof voor kernenergie, geen fossiele brandstof. Een windmolen stoot bij het opwekken geen CO₂ uit; alleen bij het bouwen komt er wat vrij.');
  n3('B.7.1', 'Welk energieprobleem wil Nederland met een groot net van windparken op zee oplossen?', 'Minder afhankelijk worden van fossiele brandstoffen',
    [['Meer aardbevingen in Groningen voorkomen door meer gas te winnen', 'Meer gaswinning geeft juist meer kans op bevingen.'],
     ['De zeespiegel laten dalen', 'Windmolens hebben geen invloed op de hoogte van de zee.'],
     ['Ervoor zorgen dat het minder waait aan de kust', 'Windparken veranderen het weer aan de kust niet merkbaar.']],
    'Stroom uit wind vervangt stroom uit gas en kolen. Zo daalt de uitstoot van CO₂ en wordt het land minder afhankelijk van import.');
  n3('B.7.2', 'Wat is volgens deze gegevens het verband?', 'Meer welvaart gaat samen met meer energieverbruik',
    [['Hoe meer welvaart, hoe lager het energieverbruik', 'De cijfers laten juist het omgekeerde zien.'],
     ['Er is helemaal geen verband', 'De landen met de meeste welvaart gebruiken duidelijk de meeste energie.'],
     ['Alleen landen in Afrika gebruiken veel energie', 'Het land met het laagste verbruik ligt in Afrika.']],
    'Rijke landen hebben meer fabrieken, auto’s, verwarming en apparaten. Daarom gebruiken ze per inwoner meer energie.',
    { tabel: { kop: ['Land', 'Welvaart', 'Energieverbruik per persoon'], rijen: [['Ethiopië', 'laag', 'heel laag'], ['India', 'middel-laag', 'laag'], ['Brazilië', 'middel', 'middel'], ['Nederland', 'hoog', 'hoog']] } });

  // ===== B.1 Klimaat en landschap =====
  n3('B.1.1', 'Waarom is het op 21 december in Kaapstad zomer?', 'Het zuidelijk halfrond is naar de zon gekanteld.',
    [['De aarde staat in die tijd het dichtst bij de zon.', 'Dat klopt ongeveer (begin januari), maar het verschil is klein; dan zou het ook in Nederland zomer zijn.'], ['Op 21 december staat de zon loodrecht boven de Kreeftskeerkring.', 'Op 21 december staat de zon boven de Steenbokskeerkring, op het zuidelijk halfrond.'], ['Kaapstad ligt dichter bij de evenaar dan Nederland.', 'Dat klopt, maar het verklaart niet waarom het daar juist in december zomer is.']],
    'De aardas staat scheef. In december is het zuidelijk halfrond naar de zon gekanteld: de zon staat er hoger en de dagen zijn lang.');
  n3('B.1.1', 'Waar staat de zon op 21 juni om 12 uur loodrecht boven?', 'Boven de Kreeftskeerkring',
    [['Boven de evenaar', 'Boven de evenaar staat de zon loodrecht rond 21 maart en 23 september.'],
     ['Boven de Steenbokskeerkring', 'Daar staat de zon loodrecht rond 21 december.'],
     ['Boven de noordpool', 'De zon staat nooit loodrecht boven de pool; daar staat ze altijd laag.']],
    'Op 21 juni is het noordelijk halfrond het meest naar de zon gekanteld. De zon staat dan loodrecht boven de Kreeftskeerkring (ongeveer 23,5° NB).');
  n3('B.1.1', 'Waarom gaat de zon in Noord-Noorwegen in juni niet onder?', 'Het poolgebied blijft de hele dag in het zonlicht.',
    [['Noorwegen ligt dicht bij de evenaar.', 'Noorwegen ligt juist ver van de evenaar.'],
     ['De aarde draait in juni langzamer.', 'De aarde draait altijd even snel om haar as.'],
     ['De zon staat in juni dichter bij Noorwegen.', 'De afstand tot de zon is niet de oorzaak; het gaat om de stand van de aardas.']],
    'Boven de poolcirkel draait het gebied in de zomer de hele dag in het zonlicht mee. Dat heet de middernachtzon.');
  n3('B.1.2', 'Bij welk klimaat passen deze gegevens?', 'Middellandse Zeeklimaat',
    [['Tropisch regenwoudklimaat', 'Daar valt het hele jaar veel regen en is het steeds warm, ook in de winter.'],
     ['Gematigd zeeklimaat', 'Daar zijn de zomers koel en valt het hele jaar regen.'],
     ['Woestijnklimaat', 'In een woestijn valt in geen enkel seizoen veel regen.']],
    'Hete, droge zomers en zachte, natte winters zijn kenmerkend voor het Middellandse Zeeklimaat.',
    { bron: 'Een plaats heeft in juli gemiddeld 26 °C en bijna geen regen. In januari is het 11 °C en valt er de meeste regen.' });
  n3('B.1.3', 'Waarom is het aan de westkust van Noorwegen in de winter veel zachter dan in Oost-Canada op dezelfde breedte?', 'Warm zeewater en de westenwind verwarmen Noorwegen.',
    [['Noorwegen ligt hoger boven zeeniveau.', 'Hoger liggen maakt het juist kouder.'],
     ['In Noorwegen schijnt de zon in de winter langer.', 'Op dezelfde breedte zijn de dagen even lang.'],
     ['Oost-Canada ligt dichter bij de evenaar.', 'De plaatsen liggen op dezelfde breedte.']],
    'De Golfstroom en de Noord-Atlantische Stroom voeren warm water naar het noorden. De westenwind brengt die warmte naar de kust van Noorwegen.');
  n3('B.1.3', 'Waarom valt er aan de loefzijde van een gebergte meer regen dan aan de lijzijde?', 'Lucht stijgt daar op, koelt af en verliest vocht.',
    [['Aan de lijzijde waait de wind harder.', 'Het gaat niet om de windkracht, maar om stijgende en dalende lucht.'],
     ['Aan de loefzijde is het warmer, dus verdampt er meer.', 'Opstijgende lucht koelt juist af; dat geeft wolken en regen.'],
     ['De bergtoppen houden de regenwolken vast.', 'Bergen houden geen wolken vast; de lucht verliest zijn vocht door afkoeling.']],
    'Stijgende lucht koelt af en vocht condenseert tot wolken en regen. Aan de andere kant daalt de lucht, warmt op en is droog: een regenschaduw.');
  n3('B.1.3', 'Welke factor verklaart het verschil in klimaat tussen Quito en Manaus het best?', 'De hoogte boven zeeniveau',
    [['De afstand tot de evenaar', 'Beide steden liggen vlak bij de evenaar.'],
     ['De afstand tot de zee', 'Beide liggen ver van de zee; dat verklaart het verschil niet.'],
     ['De zeestromen langs de kust', 'Beide steden liggen in het binnenland, ver van zeestromen.']],
    'De temperatuur daalt ongeveer 0,6 °C per 100 meter. Quito ligt op bijna 3000 meter en is daarom veel koeler dan Manaus in het laagland.',
    { bron: 'Quito (Ecuador) ligt op 2850 meter hoogte en is het hele jaar ongeveer 14 °C. Manaus (Brazilië) ligt laag in het Amazonegebied en is het hele jaar ongeveer 27 °C. Beide liggen vlak bij de evenaar.' });
  n3('B.1.4', 'Welke vegetatie past bij een klimaat met lange, strenge winters en korte, koele zomers?', 'Naaldbos (taiga)',
    [['Tropisch regenwoud', 'Regenwoud hoort bij een klimaat dat het hele jaar warm en nat is.'],
     ['Savanne', 'Savanne hoort bij een warm klimaat met een natte en een droge tijd.'],
     ['Maquis met olijfbomen', 'Dat hoort bij het Middellandse Zeeklimaat met hete, droge zomers.']],
    'Naaldbomen kunnen strenge kou en een kort groeiseizoen aan. Daarom ligt de taiga in Canada, Scandinavië en Rusland.');
  n3('B.1.4', 'Waarom liggen de grote woestijnen vaak rond de keerkringen?', 'Daar daalt droge lucht, dus er ontstaan weinig wolken.',
    [['Daar staat de zon het verst weg.', 'Rond de keerkringen staat de zon juist hoog.'],
     ['Daar waait het nooit.', 'Er waaien wel winden, zoals de passaat.'],
     ['Daar ligt het land altijd hoog.', 'Woestijnen liggen op allerlei hoogtes; de luchtdruk is de oorzaak.']],
    'Rond de evenaar stijgt warme lucht op. Die lucht daalt rond de keerkringen weer en warmt op. Dalende, droge lucht geeft weinig regen.');
  n3('B.1.5', 'Wat is het verschil tussen weer en klimaat?', 'Weer is kort, klimaat is het gemiddelde over dertig jaar.',
    [['Weer gaat over temperatuur, klimaat over neerslag.', 'Allebei gaan ze over temperatuur, neerslag, wind en meer.'],
     ['Weer is in Nederland en klimaat is in andere landen.', 'Overal op aarde is er weer en klimaat.'],
     ['Klimaat verandert elke dag, weer verandert niet.', 'Het is andersom: het weer verandert snel, het klimaat langzaam.']],
    'Het KNMI rekent met gemiddelden over dertig jaar. Eén koude winter zegt dus niets over het klimaat.');
  n3('B.1.5', 'Welke redenering over klimaatverandering klopt?', 'Eén koude winter bewijst niet dat de aarde niet opwarmt.',
    [['Als het één zomer koel is, is de opwarming voorbij.', 'Eén seizoen is weer; klimaat gaat over lange gemiddelden.'],
     ['Klimaatverandering betekent dat het elke dag warmer is dan vroeger.', 'Ook bij opwarming zijn er nog koude dagen; het gemiddelde stijgt.'],
     ['Klimaatverandering merk je alleen in de tropen.', 'De gevolgen zijn overal, ook in Nederland.']],
    'Klimaat is het gemiddelde weer over minstens dertig jaar. De trend telt, niet één dag of seizoen.');
  n3('B.1.5', 'Waarom warmt het noordpoolgebied sneller op dan de rest van de aarde?', 'Smeltend ijs maakt plaats voor donker, warmer water.',
    [['Het noordpoolgebied ligt het dichtst bij de zon.', 'De afstand tot de zon is bijna gelijk; het gaat om het smeltende ijs.'],
     ['Er wonen veel mensen die veel CO₂ uitstoten.', 'Er wonen juist weinig mensen.'],
     ['Er zijn daar veel vulkanen.', 'Het noordpoolgebied heeft weinig vulkanen; dat is niet de oorzaak.']],
    'Wit ijs kaatst zonlicht terug. Donker water neemt warmte op, waardoor nog meer ijs smelt. Zo versterkt de opwarming zichzelf.');
  n3('B.1.6', 'Welk weer hoort meestal bij een lagedrukgebied boven de Noordzee?', 'Bewolking, wind en regen',
    [['Strakblauwe lucht en windstil', 'Dat hoort bij een hogedrukgebied.'],
     ['Droge, koude lucht met vorst', 'Dat past bij een hogedrukgebied in de winter.'],
     ['Mist die de hele dag blijft liggen', 'Mist ontstaat vaak bij hoge druk en weinig wind.']],
    'Bij lage druk stijgt lucht op. Die koelt af, er ontstaan wolken, en het gaat waaien en regenen.');
  n3('B.1.7', 'In welk landschap ligt dit dorp waarschijnlijk?', 'Rivierenlandschap',
    [['Duinlandschap', 'Duinen liggen langs de kust, niet langs een rivier met uiterwaarden.'],
     ['Heuvellandschap', 'Heuvels van kalksteen vind je in Zuid-Limburg, niet langs dijken en uiterwaarden.'],
     ['Veenweidelandschap', 'Veen is natte, zachte grond met smalle sloten; geen oeverwallen en uiterwaarden.']],
    'Langs de grote rivieren liggen dorpen op hogere oeverwallen. Tussen dijk en rivier liggen uiterwaarden, en verder van de rivier zware klei in de komgronden.',
    { bron: 'Een dorp ligt op een iets hogere strook zand en klei vlak achter een dijk. Aan de andere kant van de dijk liggen weilanden die bij hoog water onderlopen.' });
  n3('B.1.8', 'Waarom ligt een groot deel van West-Nederland onder zeeniveau?', 'Veen is ingeklonken en weggegraven.',
    [['Het land is door aardbevingen gezakt.', 'Aardbevingen zijn niet de oorzaak van het lage land in het westen.'],
     ['De zee heeft het land omhoog geduwd.', 'De zee heeft het land juist bedreigd; het land is gezakt.'],
     ['Het land is in de ijstijd door ijs omlaag gedrukt.', 'Het landijs kwam in de voorlaatste ijstijd tot halverwege Nederland en duwde vooral stuwwallen op; het lage westen komt door veen.']],
    'Door ontwatering klinkt veen in en oxideert het. Ook werd er veen afgegraven voor turf. Zo daalde het land, en meren werden drooggemalen tot polders.');
  n3('B.1.8', 'Waarom is de bodem van de Flevopolders vruchtbaarder dan die van de Veluwe?', 'De polders hebben klei, de Veluwe zand.',
    [['De Veluwe ligt lager dan de polders.', 'De Veluwe ligt juist hoger; het verschil zit in de grondsoort.'],
     ['Op de Veluwe regent het minder.', 'Het regent er ongeveer even veel; zand houdt water en voedsel slecht vast.'],
     ['In de polders schijnt de zon vaker.', 'De zon verklaart het verschil in vruchtbaarheid niet.']],
    'Klei houdt water en voedingsstoffen goed vast. Zand laat water snel wegzakken en is arm. Daarom is de Veluwe vooral bos en heide.');
  twee('B.1.7', 'Nederlandse landschappen', 'Het zandlandschap van Drenthe is ontstaan door afzetting van rivierklei.', false, 'het Drentse zand is in de ijstijden afgezet door ijs en wind, niet door rivieren.',
    'De Waddeneilanden hebben aan de Noordzeekant duinen en aan de Waddenzeekant kwelders.', true, 'de duinen liggen aan de zeekant, de kwelders aan de beschutte wadkant.');
  twee('B.1.1', 'de seizoenen', 'Als het in Nederland winter is, is het in Australië zomer.', true, 'dan is het zuidelijk halfrond naar de zon gekanteld.',
    'Op de evenaar zijn dag en nacht het hele jaar ongeveer even lang.', true, 'daar duren dag en nacht het hele jaar steeds ongeveer twaalf uur.');
  jo3('B.1.3', [['Hoe verder van zee, hoe groter het verschil tussen zomer en winter.', true], ['In de bergen is het meestal warmer dan in het dal eronder.', false], ['Een koude zeestroom langs de kust maakt het klimaat droger.', true]],
    'Hoger in de bergen is het juist kouder. Een koude zeestroom koelt de lucht af, zodat er weinig regenwolken ontstaan.');
  vo3('B.1.8', 'Zet de ontwikkeling van het landschap in West-Nederland in de goede volgorde.', ['Na de laatste ijstijd ontstaan strandwallen en duinen langs de kust', 'Achter de duinen groeit in natte moerassen een dikke laag veen', 'Mensen graven sloten om het veen te ontwateren voor landbouw', 'Het veen klinkt in, het land daalt en er komen dijken en molens'],
    'Eerst sloot de kust zich met duinen. Daarachter vormde zich veen. Door ontwatering daalde dat veen, zodat dijken en bemaling nodig werden.');

  // ===== B.2 Bevolking en verstedelijking =====
  n3('B.2.1', 'Wat kun je uit deze tabel afleiden over hoe dicht de landen bevolkt zijn?', 'Land A heeft de hoogste bevolkingsdichtheid.',
    [['Land B heeft de hoogste bevolkingsdichtheid, want er wonen de meeste mensen.', 'Land B heeft wel de meeste inwoners, maar ook veel meer ruimte: 50 per km².'],
     ['Land C heeft de hoogste bevolkingsdichtheid.', 'Land C heeft 10 inwoners per km², de laagste.'],
     ['De drie landen zijn even dichtbevolkt.', 'De dichtheden zijn 500, 50 en 10 per km², dus sterk verschillend.']],
    'Dichtheid = inwoners gedeeld door oppervlakte. A: 20 miljoen : 40.000 = 500. B: 100 miljoen : 2 miljoen = 50. C: 5 miljoen : 500.000 = 10.',
    { tabel: { kop: ['Land', 'Inwoners', 'Oppervlakte (km²)'], rijen: [['A', '20 miljoen', '40.000'], ['B', '100 miljoen', '2.000.000'], ['C', '5 miljoen', '500.000']] } });
  n3('B.2.2', 'Wat is de natuurlijke groei van deze gemeente in dat jaar?', '200',
    [['500', 'Dat is het aantal geboorten; je moet de sterfte er nog vanaf halen.'],
     ['600', 'Dan heb je ook de vestiging meegeteld; natuurlijke groei is alleen geboorte min sterfte.'],
     ['-100', 'Dan heb je vestiging en vertrek gebruikt in plaats van geboorte en sterfte.']],
    'Natuurlijke groei = geboorten min sterfte: 500 − 300 = 200. Migratie telt bij de natuurlijke groei niet mee.',
    { bron: 'In een gemeente werden in een jaar 500 kinderen geboren en stierven 300 mensen. Er kwamen 400 mensen wonen en er vertrokken 500.' });
  n3('B.2.2', 'Hoeveel groeide de bevolking van deze gemeente in totaal?', '400',
    [['-100', 'Dat is alleen de natuurlijke groei; het vestigingsoverschot van 500 komt er nog bij.'], ['500', 'Dat is alleen het migratiesaldo; de natuurlijke groei van −100 moet je meetellen.'], ['-600', 'Je hebt het migratiesaldo afgetrokken in plaats van opgeteld.']],
    'Totale groei = natuurlijke groei + migratiesaldo = (800 − 900) + (1200 − 700) = −100 + 500 = 400. De bevolking groeit dus, ook al sterven er meer mensen dan er geboren worden.', { bron: 'In een andere gemeente werden in een jaar 800 kinderen geboren en stierven 900 mensen. Er kwamen 1200 mensen wonen en er vertrokken 700.' });
  n3('B.2.2', 'Welk gevolg van vergrijzing is het meest waarschijnlijk?', 'Meer vraag naar zorg, minder mensen die werken.',
    [['Er zijn meer basisscholen nodig.', 'Bij vergrijzing en ontgroening zijn er juist minder kinderen.'],
     ['De bevolking groeit sneller.', 'Bij vergrijzing groeit de bevolking langzamer of krimpt zelfs.'],
     ['De pensioenen worden goedkoper.', 'Meer ouderen betekent juist meer kosten voor pensioenen.']],
    'Meer ouderen vragen meer zorg en pensioen. Tegelijk zijn er minder jongeren die werken en belasting betalen.');
  n3('B.2.2', 'Waarom daalt het aantal kinderen per vrouw als een land rijker wordt?', 'Minder kindersterfte en meisjes gaan langer naar school.',
    [['De overheid verbiedt grote gezinnen.', 'In de meeste landen is er geen verbod; het gaat om veranderende omstandigheden.'],
     ['Mensen worden minder oud.', 'In rijkere landen worden mensen juist ouder.'],
     ['Er is minder voedsel in rijke landen.', 'Er is in rijke landen juist meer voedsel.']],
    'Als kinderen niet meer meehelpen op het land, en ouders weten dat ze blijven leven, kiezen gezinnen voor minder kinderen.');
  n3('B.2.2', 'Welk soort migratie is dit?', 'Arbeidsmigratie',
    [['Gezinshereniging', 'Bij gezinshereniging komt iemand naar een familielid toe; hier gaat het om werk.'],
     ['Vluchtelingenmigratie', 'Vluchtelingen vluchten voor oorlog of vervolging, niet voor een baan.'],
     ['Binnenlandse migratie', 'Ze verhuizen van Polen naar Nederland, dus over de grens.']],
    'Mensen die verhuizen om werk te vinden zijn arbeidsmigranten.',
    { bron: 'Duizenden Polen werken in Nederlandse kassen, distributiecentra en vleesfabrieken.' });
  n3('B.2.3', 'Hoe heet het proces waardoor rond Amsterdam plaatsen als Purmerend en Almere snel groeiden?', 'Suburbanisatie',
    [['Urbanisatie', 'Urbanisatie is het trekken van het platteland naar de stad zelf.'],
     ['Re-urbanisatie', 'Bij re-urbanisatie gaan mensen juist weer in de oude stad wonen.'],
     ['Gentrificatie', 'Gentrificatie is het opknappen en duurder worden van een oude stadswijk.']],
    'Bij suburbanisatie verhuizen mensen uit de stad naar plaatsen eromheen, maar ze blijven vaak in de stad werken.');
  n3('B.2.3', 'Waarom gaan veel jongeren na 1990 juist weer in de grote stad wonen?', 'Er zijn veel opleidingen, banen en uitgaan.',
    [['Huizen in de stad zijn goedkoper dan in een dorp.', 'Huizen in de grote stad zijn meestal juist duurder.'],
     ['In de stad zijn meer grote tuinen.', 'In de stad zijn tuinen juist kleiner.'],
     ['De overheid verbiedt wonen op het platteland.', 'Er is geen verbod; jongeren kiezen zelf voor de stad.']],
    'Steden bieden hogescholen, universiteiten, werk in diensten en veel cultuur. Dat trekt vooral jonge, alleenstaande mensen.');
  n3('B.2.3', 'Wat is een megastad?', 'Een stad met meer dan tien miljoen mensen',
    [['Een stad met een grote haven', 'Een haven maakt een stad nog geen megastad.'],
     ['De hoofdstad van een land, waar de regering zit', 'Veel hoofdsteden zijn kleiner, en veel megasteden zijn geen hoofdstad.'],
     ['Een stad met veel hoge gebouwen', 'Hoge gebouwen zeggen niets over het aantal inwoners.']],
    'In een megastad wonen meer dan tien miljoen mensen, zoals Tokio, Delhi, Lagos of São Paulo.');
  n3('B.2.4', 'Welke oplossing past het best bij het probleem van de files op de A2 tussen Utrecht en Amsterdam?', 'Minder ritten in de spits, door ov en thuiswerken',
    [['De weg breder maken voor alleen vrachtwagens', 'Het probleem zijn vooral forenzen in de spits, niet alleen vrachtwagens.'],
     ['Meer woningen bouwen ver van de steden', 'Dan moeten mensen juist verder rijden naar hun werk.'],
     ['De snelweg ’s nachts sluiten', 'Files zijn er in de spits, niet ’s nachts.']],
    'Files ontstaan doordat veel forenzen tegelijk rijden. Minder ritten in de spits helpt meer dan alleen extra asfalt.');
  n3('B.2.4', 'Wat is een nadeel van suburbanisatie voor de oude stad?', 'Rijkere gezinnen vertrekken naar de randgemeenten.',
    [['De oude stad wordt te druk.', 'Bij suburbanisatie vertrekken juist mensen uit de stad.'],
     ['De oude stad krijgt te veel nieuwe woonwijken.', 'De nieuwe wijken komen juist buiten de stad.'],
     ['De oude stad krijgt minder files.', 'Forenzen rijden juist elke dag naar de stad, dus er komen meer files.']],
    'Als gezinnen met een goed inkomen wegtrekken, blijven vaker arme mensen achter. De stad heeft minder geld, terwijl er meer verkeer naar de stad gaat.');
  twee('B.2.2', 'migratie', 'Oorlog en vervolging zijn voorbeelden van pushfactoren.', true, 'ze duwen mensen weg uit hun land.',
    'Een migratiesaldo van −2000 betekent dat er 2000 meer mensen kwamen dan vertrokken.', false, 'een negatief saldo betekent dat er meer mensen vertrokken dan kwamen.');
  twee('B.2.3', 'verstedelijking', 'Minder dan een kwart van de wereldbevolking woont in steden.', false, 'sinds ongeveer 2007 woont wereldwijd juist meer dan de helft in stedelijk gebied.',
    'In arme landen groeien de steden langzamer dan in rijke landen.', false, 'de snelste stadsgroei is er juist in arme landen in Afrika en Azië.');
  jo3('B.2.2', [['Een bevolkingspiramide met een brede basis past bij een land met veel kinderen.', true], ['Ontgroening betekent dat er minder parken en bomen in een stad komen.', false], ['In Nederland is de levensverwachting de laatste honderd jaar sterk gestegen.', true]],
    'Ontgroening gaat over de bevolking: het aandeel jongeren wordt kleiner. Een brede basis van de piramide betekent veel kinderen.');
  vo3('B.2.2', 'Zet de fasen van een land in de demografische transitie in volgorde, van eerste naar laatste fase.', ['Hoge geboorte, hoge sterfte, de bevolking groeit nauwelijks', 'De sterfte daalt, de geboorte blijft hoog, de bevolking groeit snel', 'Ook de geboorte daalt, de groei neemt af', 'Lage geboorte, lage sterfte, de bevolking groeit nauwelijks'],
    'Eerst daalt de sterfte door betere zorg en voeding, later ook de geboorte. In de tussentijd groeit de bevolking snel.');

  // ===== A.2 Denkwijzen: tijd, ruimte, perspectief, schaal =====
  n3('A.2.1', 'Welke verandering zie je als je een kaart van de Haarlemmermeer uit 1840 vergelijkt met een kaart van nu?', 'Het meer is nu land met akkers en Schiphol.',
    [['Waar nu een meer is, lag in 1840 land.', 'Het is andersom: het meer werd rond 1850 drooggemalen.'],
     ['Er is in die tijd niets veranderd.', 'Het hele meer is verdwenen; dat is een grote verandering.'],
     ['Het meer is in die tijd groter geworden door zeespiegelstijging.', 'Het meer is juist helemaal drooggemalen.']],
    'De Haarlemmermeer werd tussen 1849 en 1852 drooggemalen met stoomgemalen. Nu liggen er polders, dorpen en de luchthaven Schiphol.',
    { bron: 'In 1836 joegen stormen het water van het Haarlemmermeer tot aan Amsterdam en Leiden. Daarna besloot het Rijk het meer droog te malen.' });
  n3('A.2.2', 'Welke relatie tussen gebieden laat dit voorbeeld zien?', 'Wat bovenstrooms gebeurt, merk je benedenstrooms.',
    [['Twee gebieden hebben niets met elkaar te maken.', 'De regen in Duitsland zorgt juist voor hoog water in Nederland.'],
     ['Alleen het weer in Nederland bepaalt de waterstand.', 'De Rijn voert water aan uit Zwitserland en Duitsland.'],
     ['Gebieden stroomafwaarts veroorzaken problemen stroomopwaarts.', 'Het water stroomt van Duitsland naar Nederland, niet andersom.']],
    'Een rivier verbindt gebieden. Veel regen of smeltwater bovenstrooms komt een paar dagen later in Nederland aan.',
    { bron: 'Na dagen zware regen in Duitsland stijgt de Rijn bij Lobith, terwijl het in Nederland droog is.' });
  n3('A.2.3', 'Welk perspectief gebruik je als je kijkt naar de ruzie tussen landen over het water van de Nijl?', 'Politiek perspectief',
    [['Natuurlijk perspectief', 'Het gaat hier niet om hoe de rivier stroomt, maar om afspraken en macht tussen landen.'],
     ['Sociaal-cultureel perspectief', 'Het gaat niet om leefwijze of godsdienst, maar om bestuur tussen landen.'],
     ['Economisch perspectief alleen', 'Geld speelt mee, maar de ruzie gaat vooral over wie zeggenschap heeft.']],
    'Als landen onderhandelen of ruziën over grenzen, water of afspraken, kijk je vanuit het politieke perspectief.',
    { bron: 'Ethiopië bouwde een grote stuwdam in de Blauwe Nijl. Egypte is bang dat er daardoor minder water naar Egypte stroomt.' });
  n3('A.2.3', 'Welk perspectief past bij deze verklaring?', 'Sociaal-cultureel perspectief',
    [['Natuurlijk perspectief', 'Klimaat of bodem spelen in deze verklaring geen rol.'],
     ['Economisch perspectief', 'Het gaat niet om geld of werk, maar om taal en familie.'],
     ['Politiek perspectief', 'Er is geen besluit van een overheid in deze verklaring.']],
    'Taal, familie, godsdienst en gewoonten horen bij het sociaal-culturele perspectief.',
    { bron: 'Veel Turkse Nederlanders gaan in de zomer naar Turkije, omdat ze daar familie hebben en de taal spreken.' });
  n3('A.2.4', 'Op welk schaalniveau neem je deze beslissing?', 'Regionaal of nationaal',
    [['Mondiaal: de Verenigde Naties', 'De VN beslissen niet over een Nederlandse dijk.'],
     ['Lokaal: één gezin', 'Een gezin kan geen dijk laten versterken.'],
     ['Europees: de Europese Unie', 'De EU geeft regels, maar beslist niet over één dijk in Gelderland.']],
    'Dijken langs de grote rivieren worden beheerd door het waterschap en Rijkswaterstaat, op regionaal en nationaal niveau.',
    { ctx: 'Er moet worden besloten of een rivierdijk in Gelderland hoger wordt gemaakt.' });
  n3('A.2.5', 'Welke algemene regel verklaart dit bijzondere geval?', 'Een stad groeit waar verkeerswegen samenkomen.',
    [['Een stad groeit altijd op de hoogste plek van een land.', 'Utrecht ligt niet bijzonder hoog; de ligging aan wegen telt.'],
     ['Steden ontstaan alleen aan de kust.', 'Utrecht ligt niet aan de kust.'],
     ['Steden groeien waar het klimaat het warmst is.', 'Het klimaat verschilt binnen Nederland weinig.']],
    'Steden op knooppunten van wegen, rivieren en spoor zijn goed bereikbaar. Daar komen handel en bedrijven samen.',
    { bron: 'Utrecht ligt in het midden van het land. Er komen snelwegen en spoorlijnen uit alle richtingen samen.' });
  n3('A.2.6', 'Waarom daalt de afvoer van de Maas in een droge zomer veel sterker dan die van de Rijn?', 'De Maas is een regenrivier; de Rijn krijgt in de zomer ook smeltwater uit de Alpen.',
    [['De Maas is veel korter dan de Rijn, en korte rivieren drogen altijd uit.', 'De lengte bepaalt het niet: het gaat om waar het water vandaan komt.'], ['In de zomer wordt er meer water uit de Maas gehaald voor de scheepvaart.', 'Kanalen en sluizen gebruiken wel wat Maaswater, maar dat verklaart het grote verschil met de Rijn niet. Dat komt door waar het water vandaan komt.'], ['De Rijn wordt in de zomer bijgevuld met water uit de Noordzee.', 'Zeewater is zout en stroomt niet de rivier in om die aan te vullen.']],
    'De Maas krijgt bijna alleen regenwater. Valt er weinig regen, dan zakt de afvoer snel. De Rijn is een gemengde rivier: in de zomer smelten sneeuw en gletsjers in de Alpen.');
  twee('A.2.3', 'perspectieven', 'Dat landen samen een handelsverdrag sluiten, verklaar je vooral vanuit het sociaal-culturele perspectief.', false, 'een verdrag tussen landen past bij het politieke perspectief, en handel ook bij het economische.',
    'Dat er in Nederland veel tulpen worden gekweekt, kun je verklaren met de zandgrond achter de duinen. Dat is het natuurlijke perspectief.', true, 'bodem en klimaat horen bij het natuurlijke perspectief.');
  jo3('A.2.4', [['Je eigen buurt is een voorbeeld van het lokale schaalniveau.', true], ['Klimaatverandering speelt alleen op het mondiale schaalniveau.', false], ['Een probleem op het ene schaalniveau kan gevolgen hebben op een ander schaalniveau.', true]],
    'Klimaatverandering is mondiaal, maar de gevolgen zie je ook lokaal, bijvoorbeeld als je straat overstroomt bij een zware bui.');
  vo3('A.2.4', 'Zet deze schaalniveaus in volgorde, van groot naar klein.', ['Mondiaal (de wereld)', 'Continentaal (Europa)', 'Nationaal (Nederland)', 'Regionaal (de provincie Utrecht)', 'Lokaal (je eigen wijk)'],
    'Het grootste niveau is de wereld, het kleinste je eigen omgeving.');

  // ===== B.5 Grenzen, talen, godsdiensten en Europa =====
  n3('B.5.1', 'Welke grens is een culturele grens?', 'De taalgrens tussen Vlaanderen en Wallonië',
    [['De grens tussen Frankrijk en Spanje in de Pyreneeën', 'Dat is een natuurlijke grens: een gebergte.'],
     ['De Rijn tussen Duitsland en Frankrijk bij Straatsburg', 'Een rivier als grens is een natuurlijke grens.'],
     ['De rechte grens tussen Egypte en Libië', 'Dat is een kunstmatige grens, met een liniaal getrokken.']],
    'Een culturele grens loopt tussen gebieden met een andere taal of godsdienst. In België scheidt de taalgrens Nederlandstalig Vlaanderen van Franstalig Wallonië.');
  n3('B.5.1', 'Waarom leidden de rechte grenzen in Afrika vaak tot problemen?', 'Volken werden gesplitst of samengevoegd.',
    [['Rechte grenzen zijn moeilijk te tekenen op een kaart.', 'Het probleem is niet het tekenen, maar wie aan welke kant woont.'],
     ['Door rechte grenzen werden de landen te klein.', 'Veel Afrikaanse landen zijn juist groot.'],
     ['Rechte grenzen volgen altijd een rivier.', 'Rechte grenzen volgen juist geen rivier of gebergte.']],
    'Europese machten trokken grenzen zonder te letten op de volken die er woonden. Dat gaf later spanningen en conflicten.');
  n3('B.5.2', 'Waarom is België een federaal land met een eigen bestuur voor Vlaanderen en Wallonië?', 'Zodat de taalgroepen meer zelf beslissen',
    [['Omdat België vroeger bij Frankrijk hoorde', 'Dat is niet de reden voor de federale opbouw.'],
     ['Omdat Vlaanderen en Wallonië verschillende munten gebruiken', 'Beide gebruiken de euro.'],
     ['Omdat Brussel geen hoofdstad mag zijn', 'Brussel is gewoon de hoofdstad van België.']],
    'De taalgroepen hadden lang ruzie over macht en geld. Door taken te verdelen kreeg elke gemeenschap meer eigen zeggenschap.');
  n3('B.5.3', 'Wat is een gevolg van de interne markt van de EU voor een Nederlandse tomatenkweker?', 'Hij verkoopt zonder heffingen in Duitsland.',
    [['Hij mag alleen nog in Nederland verkopen.', 'De interne markt maakt verkopen in andere EU-landen juist makkelijker.'],
     ['Hij moet aan elke grens douanepapieren invullen.', 'Binnen de EU zijn de douanecontroles op goederen afgeschaft.'],
     ['Hij moet zijn tomaten in euro’s en in marken verkopen.', 'Duitsland gebruikt de euro; de mark bestaat niet meer.']],
    'Binnen de interne markt kunnen goederen, diensten, geld en personen vrij over de grenzen.');
  n3('B.5.3', 'Wat is een nadeel van de euro voor een land in economische problemen?', 'Het kan de munt niet zelf goedkoper maken.',
    [['Het moet bij elke grens geld wisselen.', 'Met de euro hoeft dat juist niet meer.'],
     ['Het mag geen handel meer drijven met andere landen.', 'Handel blijft gewoon mogelijk.'],
     ['De prijzen staan in twee munten.', 'Er is maar één munt; dat is juist het idee van de euro.']],
    'Een land met een eigen munt kan die laten zakken, zodat producten goedkoper worden voor het buitenland. Met de euro beslist de Europese Centrale Bank.');
  n3('B.5.3', 'Welk land gebruikt de euro, maar is geen lid van de EU?', 'Montenegro',
    [['Zweden', 'Zweden is lid van de EU, maar gebruikt de euro niet.'],
     ['Zwitserland', 'Zwitserland is geen lid en gebruikt de Zwitserse frank.'],
     ['Polen', 'Polen is lid van de EU en gebruikt de zloty.']],
    'Montenegro gebruikt de euro zonder lid te zijn van de EU of de eurozone. Zweden en Polen zijn wel EU-lid, maar hebben hun eigen munt.',
    { feit: { bron: 'Europese Commissie, landen die de euro gebruiken', gecheckt: '2026-12', tot: '2027-12' } });
  n3('B.5.4', 'Waarom wordt in Brazilië Portugees gesproken en in de rest van Zuid-Amerika vooral Spaans?', 'Brazilië was een Portugese kolonie.',
    [['Brazilië ligt dichter bij Portugal.', 'De afstand tot Europa is niet de reden; het gaat om wie het gebied veroverde.'],
     ['De oorspronkelijke bewoners van Brazilië spraken al Portugees.', 'Ze spraken eigen talen; het Portugees kwam met de kolonisten.'],
     ['Spanje en Portugal hebben dezelfde taal.', 'Spaans en Portugees zijn twee verschillende talen.']],
    'De taal van een land komt vaak van de vroegere kolonisator. Portugal koloniseerde Brazilië, Spanje de meeste andere gebieden.');
  n3('B.5.4', 'Hoe komt het dat er in Suriname veel hindoes wonen?', 'Nederland haalde contractarbeiders uit India.',
    [['Suriname was een kolonie van India.', 'Suriname was een Nederlandse kolonie, geen Indiase.'],
     ['Het hindoeïsme is in Zuid-Amerika ontstaan en van daaruit naar India gegaan.', 'Het hindoeïsme is in India ontstaan.'],
     ['Hindoes vluchtten na 1945 massaal uit Europa naar Suriname.', 'Er woonden in Europa toen weinig hindoes; het ging om arbeiders uit India.']],
    'Na de afschaffing van de slavernij (1863) werkten er te weinig mensen op de plantages. Vanaf 1873 kwamen contractarbeiders uit Brits-Indië, van wie velen hindoe waren.');
  twee('B.5.3', 'de Schengenzone', 'Binnen de Schengenzone zijn er normaal geen paspoortcontroles aan de binnengrenzen.', true, 'dat is precies wat Schengen regelt.',
    'Zwitserland hoort bij de Schengenzone, maar gebruikt geen euro.', true, 'Schengen en de euro zijn aparte afspraken.');
  twee('B.5.2', 'taal en identiteit', 'In Zwitserland spreekt iedereen dezelfde taal.', false, 'in Zwitserland zijn er vier landstalen: Duits, Frans, Italiaans en Reto-Romaans.',
    'Het Fries is in Nederland een officieel erkende taal.', true, 'in Fryslân is het Fries naast het Nederlands erkend.');
  jo3('B.5.1', [['Een natuurlijke grens is meestal een rechte lijn op de kaart.', false], ['Grenzen tussen landen kunnen veranderen, bijvoorbeeld na een oorlog.', true], ['Veel grenzen in Afrika zijn getrokken door Europese landen.', true]],
    'Een natuurlijke grens volgt een rivier of gebergte en is dus zelden recht. Rechte grenzen zijn vaak op de kaart getrokken, zoals in Afrika door Europese landen. Grenzen veranderen ook, bijvoorbeeld na een oorlog.');
  vo3('B.5.3', 'Zet deze stappen in de Europese samenwerking in de goede volgorde.', ['Zes landen gaan samenwerken bij kolen en staal', 'De Europese Economische Gemeenschap ontstaat', 'Het Verdrag van Maastricht maakt er de Europese Unie van', 'Twaalf landen gaan met euromunten en -biljetten betalen'],
    'Kolen en staal (1951), EEG (1957), Maastricht (1992), euromunten en -biljetten (2002).');

  // ===== B.6 Endogene en exogene krachten =====
  n3('B.6.1', 'Wat gebeurt er waar twee oceanische platen uit elkaar bewegen?', 'Magma stolt tot nieuwe oceaanbodem.',
    [['Er ontstaat een hoog gebergte zoals de Himalaya.', 'Een hooggebergte ontstaat waar platen botsen, niet waar ze uit elkaar gaan.'], ['Er ontstaat een diepzeetrog.', 'Een trog ontstaat waar een plaat onder een andere duikt.'], ['Er ontstaan zware aardbevingen doordat de platen botsen.', 'Bij uit elkaar bewegen botsen de platen niet.']],
    'Bij een spreidingsrug, zoals midden in de Atlantische Oceaan, stroomt magma omhoog. Dat stolt tot nieuwe aardkorst.');
  n3('B.6.1', 'Waarom liggen er langs de westkust van Zuid-Amerika vulkanen?', 'Een oceaanplaat duikt daar onder het continent.',
    [['Twee platen schuiven daar langs elkaar heen.', 'Bij langs elkaar schuiven ontstaan vooral aardbevingen en weinig vulkanen.'],
     ['Het is daar het warmst van de wereld.', 'De temperatuur aan het oppervlak veroorzaakt geen vulkanen.'],
     ['De kust ligt daar ver van een plaatgrens.', 'De kust ligt juist precies bij een plaatgrens.']],
    'Bij subductie duikt een zware oceaanplaat de mantel in. Het gesteente smelt deels en magma stijgt op in de Andes.');
  n3('B.6.2', 'Hoe is een V-vormig dal in de bergen ontstaan?', 'Een snelle rivier heeft het uitgeschuurd.',
    [['Een gletsjer heeft het dal uitgeslepen.', 'Een gletsjer maakt juist een breed U-vormig dal.'],
     ['Twee platen zijn uit elkaar gegaan.', 'Dat geeft een slenk, een breed en vlak dal tussen breuken.'],
     ['De wind heeft het zand weggeblazen.', 'Wind slijpt geen diepe dalen uit in hard gesteente.']],
    'Een rivier snijdt zich diep in, terwijl de hellingen naar beneden afschuiven. Zo ontstaat een V-vorm.');
  n3('B.6.2', 'Welke kracht werkt het sterkst in een hete woestijn met grote temperatuurverschillen tussen dag en nacht?', 'Verwering door hitte en kou',
    [['Erosie door gletsjers', 'In een hete woestijn zijn geen gletsjers.'],
     ['Afzetting door grote rivieren', 'In een woestijn stromen weinig rivieren.'],
     ['Vorming van veen', 'Veen ontstaat in natte gebieden, niet in een woestijn.']],
    'Overdag zet de rots uit, ’s nachts krimpt hij. Daardoor scheurt het gesteente en valt het uiteen.');
  n3('B.6.2', 'Waar zet een rivier vooral materiaal af?', 'Waar de stroming afneemt, zoals bij de monding',
    [['Waar het water het snelst stroomt, in de bergen', 'Daar neemt de rivier juist materiaal mee.'],
     ['Alleen bij de bron', 'Bij de bron is er nog weinig materiaal en stroomt het water snel.'],
     ['Nergens, de rivier neemt alles mee naar zee', 'Rivieren zetten wel af, bijvoorbeeld in de uiterwaarden en de delta.']],
    'Snel water kan veel meenemen. Als het water trager stroomt, zakken zand en klei naar de bodem. Zo ontstaan delta’s en oeverwallen.');
  n3('B.6.3', 'Waarom is een tsunami aan de kust zo gevaarlijk, terwijl schepen op open zee hem nauwelijks merken?', 'In ondiep water remt de golf af en groeit.',
    [['Op open zee is de golf veel hoger.', 'Op open zee is de golf juist laag en heel breed.'],
     ['Tsunami’s ontstaan alleen vlak bij de kust.', 'Ze ontstaan vaak ver weg bij een zeebeving en reizen over de oceaan.'],
     ['Schepen op zee varen sneller dan de golf.', 'Een tsunami gaat op open zee zo snel als een vliegtuig.']],
    'Op open zee is een tsunami laag maar snel. Bij de kust remt de golf af en stapelt het water zich op tot een muur van water.');
  n3('B.6.3', 'Wat is de beste manier om in een land met veel aardbevingen slachtoffers te beperken?', 'Stevig bouwen en vaak oefenen',
    [['Aardbevingen voorspellen tot op de minuut', 'Dat kan niet; wel kun je je goed voorbereiden.'],
     ['Alle mensen laten verhuizen naar een ander land', 'Dat is niet haalbaar voor miljoenen mensen.'],
     ['Alleen houten huizen bouwen zonder fundering', 'Zonder goede fundering is een huis juist zwakker.']],
    'Een aardbeving kun je niet tegenhouden of precies voorspellen. Goede bouwregels, oefeningen en snelle hulp redden wel levens.');
  n3('B.6.4', 'Waarom zijn er in Japan zoveel aardbevingen?', 'Japan ligt waar meerdere platen samenkomen.',
    [['Japan ligt midden op één grote plaat.', 'Midden op een plaat zijn juist weinig bevingen.'],
     ['Japan is een eiland, en eilanden hebben altijd bevingen.', 'Veel eilanden hebben geen bevingen; het gaat om de plaatgrens.'],
     ['Er wordt in Japan veel aardgas gewonnen.', 'De bevingen in Japan komen door de plaatbewegingen, niet door gaswinning.']],
    'Japan ligt op de Ring van Vuur rond de Grote Oceaan. Daar komen vier platen samen.');
  twee('B.6.4', 'plaatgrenzen', 'De Himalaya groeit nog steeds, omdat de Indische plaat tegen de Euraziatische plaat duwt.', true, 'de platen botsen nog steeds, een paar centimeter per jaar.',
    'Bij IJsland bewegen twee platen uit elkaar.', true, 'daar ligt de Midden-Atlantische Rug, waar nieuwe aardkorst ontstaat.');
  twee('B.6.2', 'het ontstaan van landschappen', 'Duinen aan de kust worden gevormd door de wind.', true, 'de wind blaast het zand van het strand landinwaarts.',
    'Een breed U-vormig dal in de Alpen is uitgesleten door een rivier.', false, 'een U-dal is uitgeschuurd door een gletsjer; een rivier maakt een V-dal.');
  jo3('B.6.1', [['De platen van de aardkorst schuiven ongeveer een meter per jaar op.', false], ['Endogene krachten komen van buitenaf, zoals wind en water.', false], ['Vulkanen kunnen ook midden op een plaat liggen, zoals op Hawaï.', true]],
    'Platen bewegen maar een paar centimeter per jaar. Endogene krachten komen van binnen uit de aarde; wind en water zijn exogene krachten. Hawaï ligt boven een hete plek (hotspot) midden op een plaat.');
  vo3('B.6.2', 'Zet de stappen van het landschap aan een rivier in volgorde, van de bron naar de monding.', ['De rivier stroomt snel door een smal V-dal in de bergen', 'De rivier stroomt rustiger door een breder dal', 'De rivier meandert door een vlakte en zet zand af', 'De rivier splitst zich in een delta bij de zee'],
    'Hoe lager de rivier komt, hoe trager het water stroomt en hoe meer er wordt afgezet.');

  // ===== B.8 Water =====
  n3('B.8.1', 'Waarom is het grondwater in de duinen zoet, terwijl de zee vlakbij zout is?', 'Regenwater drijft als zoete bel op het zoute water.',
    [['De zee is bij de duinen zoet.', 'De Noordzee is zout, ook vlak bij de kust.'],
     ['Het zout wordt door het zand gefilterd.', 'Zand haalt het zout niet uit het water; het regenwater was al zoet.'],
     ['Het water komt uit de rivieren.', 'Het duinwater komt van regen die in het zand zakt.']],
    'Zoet water is lichter dan zout water. Daardoor ligt er onder de duinen een zoetwaterbel, die waterbedrijven gebruiken voor drinkwater.');
  n3('B.8.2', 'Waarom is verzilting een probleem voor boeren in Zeeland?', 'Zout in de bodem schaadt de meeste gewassen.',
    [['Zout water maakt de grond vruchtbaarder.', 'Voor de meeste gewassen is zout juist schadelijk.'],
     ['Door verzilting regent het minder.', 'Verzilting heeft geen invloed op de hoeveelheid regen.'],
     ['Verzilting maakt het land hoger.', 'Verzilting verandert niets aan de hoogte van het land.']],
    'Bij droogte en lage rivierafvoer dringt zeewater verder het land in. Planten kunnen dan minder water opnemen en groeien slecht.');
  n3('B.8.3', 'Waarom werden na de Watersnoodramp van 1953 vooral in Zeeland en Zuid-Holland de Deltawerken aangelegd?', 'Daar waren de dijken doorgebroken.',
    [['Daar waren de rivieren buiten hun oevers getreden.', 'In 1953 kwam het water uit zee, bij een zware storm en springtij.'], ['Daar woonden de meeste mensen van Nederland.', 'Zuid-Holland is dichtbevolkt, maar Zeeland niet. Het ging om de plekken waar de zee via de zeearmen binnenkwam.'], ['De Afsluitdijk beschermde dat gebied nog niet.', 'De Afsluitdijk ligt in het noorden en beschermt het IJsselmeergebied, niet Zeeland.']],
    'In 1953 overstroomden grote delen van Zeeland en Zuid-Holland. Met de Deltawerken werden de zeearmen afgesloten of beveiligd en de kust ingekort.');
  n3('B.8.3', 'Waarom koos men bij de Oosterschelde voor een kering die meestal openstaat?', 'Zo blijven eb, vloed en de natuur bestaan.',
    [['Een dichte dam was te duur om te bouwen.', 'De open kering was juist duurder; het ging om natuur en visserij.'],
     ['Er komt bij de Oosterschelde nooit een storm.', 'Bij storm gaat de kering juist dicht.'],
     ['Schepen moeten altijd door de kering kunnen varen.', 'Scheepvaart is niet de hoofdreden; het getij is dat wel.']],
    'Een dichte dam zou van de Oosterschelde een stilstaand meer maken. Met beweegbare schuiven bleef het getij, met mosselen, oesters en vogels.');
  n3('B.8.4', 'Wat is het doel van Ruimte voor de Rivier?', 'Hoog water lager houden met meer ruimte',
    [['Rivieren smaller maken voor de scheepvaart', 'Het doel is juist om de rivieren breder te maken bij hoog water.'],
     ['Alle rivieren afsluiten met dammen', 'Rivierwater moet juist naar zee kunnen stromen.'],
     ['Meer huizen bouwen in de uiterwaarden', 'Huizen in de uiterwaarden geven de rivier juist minder ruimte.']],
    'Met nevengeulen, lagere uiterwaarden en dijkverlegging kan de rivier meer water afvoeren. Dan hoeven de dijken niet steeds hoger.');
  n3('B.8.4', 'Waarom komt hoog water in de Rijn vooral in de winter en het voorjaar voor?', 'Dan valt veel regen en smelt sneeuw.',
    [['Dan stroomt de zee de rivier in.', 'Het hoge water komt van bovenstrooms, niet van de zee.'],
     ['Dan verdampt er meer water.', 'In de winter verdampt er juist minder.'],
     ['Dan zijn de dijken lager.', 'Dijken zijn het hele jaar even hoog.']],
    'In de winter verdampt weinig en valt veel regen. In het voorjaar komt daar smeltwater bij. Daarom is de afvoer dan het grootst.');
  n3('B.8.5', 'Waarom sterven er in arme landen meer kinderen aan diarree dan in Nederland?', 'Veel mensen hebben geen schoon drinkwater en geen goed riool.',
    [['In arme landen drinken kinderen minder water.', 'Het probleem is niet de hoeveelheid, maar de kwaliteit van het water.'],
     ['Diarree komt alleen voor in warme landen.', 'Diarree komt overal voor; in Nederland is er schoon water en zorg.'],
     ['Kinderen in Nederland worden ingeënt tegen alle vormen van diarree.', 'Er is geen prik tegen alle vormen; schoon water is de belangrijkste oorzaak.']],
    'Vervuild water verspreidt ziekten. Schoon drinkwater, toiletten en hygiëne redden veel levens.');
  n3('B.8.1', 'Wat gebeurt er met regenwater dat op een betonnen plein valt in plaats van op een grasveld?', 'Het stroomt snel af naar het riool in plaats van in de bodem te zakken.',
    [['Het zakt sneller in de bodem dan bij gras.', 'Beton laat bijna geen water door.'],
     ['Het verdampt meteen allemaal.', 'Een deel verdampt, maar het meeste stroomt snel af.'],
     ['Het wordt vanzelf drinkwater.', 'Regenwater van een plein moet eerst gezuiverd worden.']],
    'Verharde grond laat water niet door. Bij zware buien raakt het riool dan snel vol. Daarom wil men meer groen in steden.');
  twee('B.8.2', 'zoet en zout water', 'Ongeveer de helft van al het water op aarde is zoet.', false, 'slechts ongeveer 3% is zoet; ongeveer 97% zit in de zeeën en oceanen.',
    'Het meeste zoete water is vloeibaar en zit in rivieren en meren.', false, 'het meeste zoete water zit vast in ijs en gletsjers; daarna in het grondwater.');
  twee('B.8.3', 'waterveiligheid', 'Zandsuppletie betekent dat er dijken van zand in rivieren worden gebouwd.', false, 'bij zandsuppletie wordt zand op het strand of voor de kust gespoten om de kust op zijn plek te houden.',
    'De Maeslantkering bij Rotterdam sluit bij een zware storm de Nieuwe Waterweg af.', true, 'zo blijft het hoge zeewater buiten de haven en de stad.');
  jo3('B.8.4', [['Een uiterwaard ligt binnendijks, in de polder waar mensen wonen.', false], ['Een uiterwaard is bedoeld om bij hoog water onder te lopen.', true], ['Een nevengeul helpt om bij hoog water meer water af te voeren.', true]],
    'Een uiterwaard ligt buitendijks, tussen de rivier en de dijk. Hij is bedoeld om bij hoog water onder te lopen.');
  vo3('B.8.1', 'Zet de stappen van de waterkringloop in de goede volgorde, te beginnen bij een regenbui boven land.', ['Regen valt op het land', 'Het water stroomt via beken en rivieren naar zee', 'De zon laat zeewater verdampen', 'Waterdamp koelt af en vormt wolken'],
    'Na de regen stroomt het water naar zee. Daar verdampt het, en de waterdamp vormt nieuwe wolken.');

  // ===== Aanvulling (deel 4) =====
  n3('A.1.1', 'Wat voor vraag is: “Hoe kan de gemeente ervoor zorgen dat er minder wateroverlast is bij zware buien?”', 'Een oplossende vraag',
    [['Een beschrijvende vraag', 'Een beschrijvende vraag vraagt wat er is of waar het is, niet hoe je een probleem oplost.'],
     ['Een verklarende vraag', 'Een verklarende vraag zoekt een oorzaak, meestal met waarom.'],
     ['Een voorspellende vraag over hoe vaak het in de toekomst gaat regenen', 'De vraag gaat niet over de toekomst, maar over een maatregel.']],
    'Een oplossende vraag zoekt een aanpak of maatregel voor een probleem.');
  n3('A.1.1', 'Welke deelvraag helpt het best bij de hoofdvraag “Waarom wonen er zoveel mensen in de Randstad?”', 'Waar in Nederland is het meeste werk?',
    [['Hoe ziet de Randstad eruit in 2050?', 'Dat is een voorspellende vraag; die verklaart niet waarom er nu veel mensen wonen.'], ['Hoe kan de overheid de drukte in de Randstad verminderen?', 'Dat is een oplossende vraag; die zoekt een maatregel, geen verklaring.'], ['Welke provincie heeft de minste inwoners?', 'Dat gaat over een ander gebied en helpt niet bij de Randstad.']],
    'Een goede deelvraag levert informatie op die nodig is om de hoofdvraag te beantwoorden. Werk is een belangrijke reden om ergens te wonen.');
  n3('A.1.1', 'Welke vraag is geen geografische vraag?', 'Hoe werkt een windturbine van binnen?',
    [['Waarom liggen er veel kassen in het Westland?', 'Dit gaat over een verschijnsel op een plek en de reden daarvoor.'],
     ['Hoe komt het dat het in de stad warmer is dan erbuiten?', 'Dit gaat over een verschil tussen gebieden.'],
     ['Welke gebieden lopen het meeste risico als de zeespiegel stijgt?', 'Dit gaat over gebieden en hun kwetsbaarheid.']],
    'Een geografische vraag gaat over een verschijnsel op een plek: waar, waarom daar, welke gevolgen. Hoe een windturbine van binnen werkt, is een technische vraag zonder ruimtelijk element.');
  jo3('A.1.1', [['Een geografische vraag gaat over een verschijnsel op een bepaalde plek.', true], ['“Waar ligt de Biesbosch?” is een verklarende vraag.', false], ['“Hoe ziet Nederland eruit als de zeespiegel een meter stijgt?” is een voorspellende vraag.', true]],
    '“Waar ligt” vraagt naar een plek: dat is een beschrijvende vraag.');
  twee('A.1.1', 'bronnen bij onderzoek', 'Cijfers van het CBS zijn bruikbaar voor onderzoek naar de bevolking van gemeenten.', true, 'het CBS verzamelt officiële cijfers over bevolking en werk.',
    'Een foto laat zien hoe een gebied er op één moment uitzag.', true, 'in een ander seizoen kan het er heel anders uitzien, dus gebruik meer bronnen.');
  vo3('A.1.1', 'Zet deze geografische vragen in volgorde: eerst beschrijven, dan verklaren, dan voorspellen, dan oplossen.', ['Waar in Nederland zakt de bodem het snelst?', 'Waarom zakt de bodem daar zo snel?', 'Hoeveel zakt de bodem daar nog tot 2100?', 'Hoe kunnen we het zakken van de bodem afremmen?'],
    'Waar (beschrijven), waarom (verklaren), hoe verder (voorspellen) en wat doen we eraan (oplossen).');
  n3('A.3.1', 'Hoe groot is het hoogteverschil tussen de top en de voet van de heuvel?', '40 meter',
    [['8 meter', 'Dat is het aantal lijnen min één, maar elke stap is 5 meter.'],
     ['45 meter', 'Dan heb je één lijn te veel geteld: tussen 9 lijnen zitten 8 stappen.'],
     ['50 meter', 'Dan reken je met 10 lijnen, maar het zijn er 9.']],
    'Tussen 9 hoogtelijnen zitten 8 stappen. 8 × 5 meter = 40 meter.',
    { bron: 'Tussen de voet en de top van een heuvel liggen 9 hoogtelijnen. De onderste ligt aan de voet, de bovenste op de top. Tussen twee lijnen zit steeds 5 meter.' });
  n3('A.3.1', 'Hoeveel cm is die afstand op een kaart met schaal 1 : 500.000?', '6 cm',
    [['60 cm', 'Dat is tien keer te veel: 30 km is 3.000.000 cm, en dat gedeeld door 500.000 is 6.'],
     ['0,6 cm', 'Dat is tien keer te weinig.'],
     ['15 cm', 'Dan heb je met de verkeerde schaal gerekend.']],
    '30 km = 3.000.000 cm. 3.000.000 : 500.000 = 6 cm.',
    { ctx: 'Twee steden liggen in werkelijkheid 30 km van elkaar.' });
  n3('A.3.2', 'Welk patroon zie je op een kaart van de grote steden langs de Rijn in Duitsland?', 'Lijnvormig: langs de rivier',
    [['Verspreid: willekeurig over het land', 'De steden liggen juist allemaal langs de rivier.'],
     ['Geconcentreerd: op één plek bij elkaar', 'Ze liggen niet op één plek, maar achter elkaar langs een lijn.'],
     ['Cirkelvormig rond een meer', 'Er is geen meer in het midden; de rivier vormt het patroon.']],
    'Steden langs een rivier vormen een lijnvormig patroon. De rivier was vroeger de belangrijkste handelsweg.');
  n3('A.3.3', 'Wat is het nadeel van de mercatorkaart?', 'Gebieden ver van de evenaar lijken veel te groot.',
    [['De evenaar staat er niet op.', 'De evenaar staat er gewoon op.'],
     ['Je kunt er geen windrichtingen op aflezen.', 'Op een mercatorkaart is noord gewoon boven; richtingen kloppen juist goed.'],
     ['Afrika lijkt groter dan het in werkelijkheid is.', 'Afrika ligt rond de evenaar en lijkt juist kleiner dan landen ver naar het noorden.']],
    'Bij de mercatorprojectie worden gebieden naar de polen toe uitgerekt. Groenland lijkt even groot als Afrika, maar Afrika is ongeveer veertien keer zo groot.');
  jo3('A.3.3', [['Elke platte kaart van de aarde vervormt iets.', true], ['Op een wereldbol zijn de verhoudingen tussen landen correct.', true], ['Groenland is in werkelijkheid groter dan Afrika.', false]],
    'Een bol kun je niet plat maken zonder te vervormen. Afrika is ongeveer veertien keer zo groot als Groenland.');
  n3('B.7.1', 'Waarom zijn er zoveel zonnepanelen in Spanje?', 'Er schijnt daar veel vaker en feller zon dan in Noord-Europa.',
    [['In Spanje is stroom gratis.', 'Ook in Spanje betaal je voor stroom.'],
     ['Spanje heeft geen andere energiebronnen.', 'Spanje heeft ook wind, gas en kernenergie.'],
     ['Zonnepanelen werken alleen bij temperaturen boven de 25 graden.', 'Zonnepanelen werken op licht, ook als het koud is.']],
    'Hoe meer zonuren en hoe hoger de zon staat, hoe meer stroom een paneel levert.',
    { bron: 'Madrid heeft per jaar ongeveer 2800 zonuren. Amsterdam heeft er ongeveer 1700.' });
  n3('B.7.1', 'Wat is het verschil tussen een fossiele en een hernieuwbare energiebron?', 'Een fossiele bron raakt op, een hernieuwbare vult zich weer aan.',
    [['Een fossiele bron komt uit de zon, een hernieuwbare uit de bodem.', 'Fossiele brandstoffen komen juist uit de bodem.'],
     ['Hernieuwbare bronnen stoten meer CO₂ uit.', 'Ze stoten bij het opwekken juist weinig of geen CO₂ uit.'],
     ['Fossiele bronnen zijn altijd goedkoper.', 'Dat is geen definitie, en het klopt ook niet altijd.']],
    'Kolen, olie en gas zijn in miljoenen jaren ontstaan en raken op. Zon, wind en water komen steeds terug.');
  twee('B.7.1', 'energiebronnen in huis', 'Zonnepanelen leveren in Nederland in de winter net zoveel stroom als in de zomer.', false, 'in de winter schijnt de zon korter en lager, dus de panelen leveren veel minder.',
    'Kernenergie is een fossiele energiebron, net als aardgas.', false, 'uranium is geen fossiele brandstof; een kerncentrale verbrandt niets.');
  jo3('B.7.2', [['Energiebesparing helpt om de uitstoot van CO₂ te verlagen.', true], ['Arme landen gebruiken per inwoner meer energie dan rijke landen.', false], ['Elektrische auto’s zijn pas echt schoon als de stroom duurzaam is opgewekt.', true]],
    'Rijke landen gebruiken per inwoner juist het meeste energie.');
  n3('B.4.1', 'Waarom kan een slechte oogst in een arm land tot honger leiden en in Nederland niet?', 'Nederland kan voedsel kopen op de wereldmarkt.',
    [['In Nederland mislukt de oogst nooit.', 'Ook in Nederland kan een oogst mislukken, bijvoorbeeld door droogte.'],
     ['Nederlanders eten geen gewassen.', 'Nederlanders eten wel gewassen, zoals aardappelen en graan.'],
     ['In arme landen groeit niets.', 'Er groeit wel iets, maar de mensen zijn sterk afhankelijk van de eigen oogst.']],
    'Een rijk land heeft geld om voedsel te importeren. Arme boerengezinnen leven van hun eigen oogst en hebben weinig reserves.');
  twee('B.4.1', 'ontwikkeling', 'De kindersterfte is een goede maat voor de gezondheidszorg in een land.', true, 'waar veel jonge kinderen sterven, is er weinig zorg, schoon water en voeding.',
    'Alle landen in Azië zijn arm.', false, 'in Azië liggen ook rijke landen, zoals Japan, Zuid-Korea en Singapore.');
  jo3('B.4.1', [['Ontwikkelingshulp kan bestaan uit geld, kennis of noodhulp.', true], ['Een land met een lage HDI heeft meestal een hoge levensverwachting.', false], ['Corruptie kan de ontwikkeling van een land remmen.', true]],
    'Een lage HDI gaat samen met een lage levensverwachting.');
  n3('B.3.3', 'Wat is een voorbeeld van een multinational?', 'Een bedrijf met fabrieken en winkels in tientallen landen',
    [['Een Nederlands bedrijf dat zijn producten naar veel landen exporteert', 'Alleen exporteren is niet genoeg; een multinational heeft vestigingen in meerdere landen.'], ['Een samenwerking van landen, zoals de Europese Unie', 'De EU is een samenwerking van landen, geen bedrijf.'], ['Een groot bedrijf met veel vestigingen in heel Nederland', 'Een multinational heeft vestigingen in meerdere landen, niet in één land.']],
    'Een multinational heeft vestigingen in veel landen en verplaatst productie naar waar het goedkoopst of het best is.');
  twee('B.3.3', 'globalisering', 'Door internet kunnen bedrijven werk laten doen in landen ver weg.', true, 'denk aan klantenservice of programmeerwerk in India.',
    'Globalisering kan voor arme landen ook nadelen hebben, zoals slechte werkomstandigheden.', true, 'bedrijven zoeken soms de goedkoopste plek, ook als arbeiders daar weinig rechten hebben.');
  jo3('B.3.2', [['Industrie die zware grondstoffen gebruikt, vestigt zich graag aan diep water.', true], ['Hightechbedrijven zoeken vooral goedkope, ongeschoolde arbeiders.', false], ['Voor de vestiging van een bedrijf maken verbindingen over weg, water en spoor niet uit.', false]],
    'Hightechbedrijven zoeken juist hoogopgeleide mensen. Goede verbindingen zijn wel een belangrijke vestigingsfactor.');
  n3('B.5.2', 'Waarom wil een deel van de Schotten onafhankelijk worden van het Verenigd Koninkrijk?', 'Ze voelen zich een eigen volk met een eigen geschiedenis.',
    [['Schotland heeft geen eigen geschiedenis.', 'Schotland heeft juist een lange eigen geschiedenis.'],
     ['Schotland ligt op een ander continent.', 'Schotland ligt gewoon in Europa, op hetzelfde eiland als Engeland.'],
     ['De Schotten spreken geen Engels en kunnen het Britse bestuur daarom niet volgen.', 'De meeste Schotten spreken gewoon Engels.']],
    'Een eigen identiteit, geschiedenis en soms andere politieke wensen kunnen leiden tot een wens naar meer zelfbestuur.',
    { bron: 'In 2014 hielden de Schotten een referendum over onafhankelijkheid. Ongeveer 55 procent stemde tegen en 45 procent voor.' });
  jo3('B.5.4', [['In Suriname is Nederlands de officiële taal.', true], ['In Zuid-Amerika wordt vooral Frans gesproken.', false], ['Op Bonaire spreken veel mensen Papiaments.', true]],
    'In Zuid-Amerika worden vooral Spaans en Portugees gesproken.');
  jo3('B.5.1', [['Een staatsgrens kan dwars door een gebied lopen waar aan beide kanten dezelfde taal wordt gesproken.', true], ['Bij Baarle lopen de grenzen tussen Nederland en België kriskras door het dorp.', true], ['Een natuurlijke grens wordt altijd met een hek of muur aangegeven.', false]],
    'Een natuurlijke grens volgt een rivier, gebergte of kust; daar is geen hek voor nodig. In Baarle-Nassau en Baarle-Hertog liggen Belgische en Nederlandse stukjes door elkaar.');
  n3('A.2.5', 'Welke algemene regel verklaart dat het in Nederland in de winter vaak zacht en nat is?', 'De westenwind brengt lucht van de relatief warme zee.',
    [['De zon staat in de winter in Nederland hoog.', 'In de winter staat de zon juist laag.'],
     ['Nederland ligt dicht bij de evenaar.', 'Nederland ligt ver van de evenaar, rond 52° NB.'],
     ['In de winter waait het in Nederland meestal uit het oosten.', 'Meestal waait het uit het westen; oostenwind brengt juist kou.']],
    'Zeewater koelt langzaam af. In de winter is de zee warmer dan het land. De westenwind brengt die zachte, vochtige lucht naar Nederland.');
  jo3('A.2.2', [['Rivieren verbinden gebieden in verschillende landen met elkaar.', true], ['Wat er in een ander land gebeurt, heeft nooit gevolgen voor Nederland.', false], ['Handel tussen landen is een voorbeeld van een relatie tussen gebieden.', true]],
    'Wat elders gebeurt, kan Nederland wel raken, zoals hoog water in de Rijn of een storing in de wereldhandel.');
  n3('A.2.1', 'Wat laat een vergelijking van luchtfoto’s van Almere uit 1975 en nu het best zien?', 'Verandering in de tijd',
    [['Een verschil in ruimte tussen twee gebieden', 'Het is hetzelfde gebied op twee momenten.'],
     ['Een relatie tussen twee landen', 'Het gaat maar over één plaats.'],
     ['Een algemene regel over alle steden', 'Twee foto’s van één stad laten geen algemene regel zien.']],
    'Door hetzelfde gebied op verschillende momenten te bekijken, zie je verandering in de tijd. Almere groeide van bouwterrein tot grote stad.');
  n3('B.6.3', 'Waardoor wordt een vulkaanuitbarsting op IJsland soms een probleem voor vliegtuigen boven Europa?', 'De aswolk kan door de wind ver worden meegevoerd.',
    [['De lava stroomt tot in Europa.', 'Lava stroomt maar een paar kilometer, niet over de zee.'],
     ['IJsland ligt midden in Europa.', 'IJsland ligt in de Atlantische Oceaan, ten noordwesten van Europa.'],
     ['Vulkanen veroorzaken altijd onweer boven heel Europa.', 'Het probleem is de as, die motoren van vliegtuigen kan beschadigen.']],
    'Fijne as kan straalmotoren beschadigen. In 2010 lag het vliegverkeer boven Europa dagenlang stil door een uitbarsting op IJsland.');
  jo3('B.6.4', [['De meeste aardbevingen ontstaan langs plaatgrenzen.', true], ['Nederland ligt midden op een plaatgrens.', false], ['De Ring van Vuur ligt rond de Atlantische Oceaan.', false]],
    'Nederland ligt niet op een plaatgrens. De lichte bevingen in Groningen komen door gaswinning. De Ring van Vuur ligt rond de Grote Oceaan.');
  n3('B.8.5', 'Waarom wordt rivierwater gezuiverd voordat het drinkwater wordt?', 'Het kan bacteriën, mest en stoffen uit fabrieken bevatten.',
    [['Rivierwater is altijd zout.', 'Rivierwater is zoet; het probleem is vervuiling.'],
     ['Rivierwater is te warm om te drinken.', 'De temperatuur is niet het probleem.'],
     ['Zonder zuivering zou het water te snel verdampen in de leidingen.', 'Water verdampt niet in een gesloten waterleiding.']],
    'Rivieren nemen onderweg vuil mee van steden, landbouw en industrie. Waterbedrijven zuiveren het water voordat het uit de kraan komt.');
  twee('B.8.4', 'hoog water', 'Een dijkverhoging geeft de rivier meer ruimte.', false, 'een hogere dijk houdt het water tegen, maar geeft de rivier niet meer ruimte.',
    'Een retentiegebied wordt bij hoog water bewust onder water gezet.', true, 'zo krijgt de rivier meer ruimte en blijven steden verderop droog.');
  jo3('B.8.2', [['Grondwater is een belangrijke bron van drinkwater in Nederland.', true], ['Het IJsselmeer is een zoutwatermeer, net als de Waddenzee.', false], ['Door zeespiegelstijging kan zout water verder het land in dringen.', true]],
    'Het IJsselmeer is na de Afsluitdijk een zoetwatermeer geworden; de Waddenzee is zout.');
  n3('B.2.4', 'Wat is een voordeel van hoogbouw in een drukke stad?', 'Meer mensen kunnen wonen op weinig grond.',
    [['Hoogbouw zorgt ervoor dat er geen auto’s meer in de wijk nodig zijn.', 'Ook bewoners van hoogbouw hebben auto’s; meer mensen op één plek geeft juist vaak meer drukte op de wegen.'], ['Hoog bouwen is per woning goedkoper dan rijtjeshuizen bouwen.', 'Hoogbouw is per woning vaak juist duurder, door liften en een zware fundering.'], ['Er hoeven minder scholen en winkels in de wijk te komen.', 'Meer bewoners op één plek vragen juist om meer voorzieningen.']],
    'Grond in een stad is schaars en duur. Door de hoogte in te gaan, past er meer op dezelfde oppervlakte.');
  jo3('B.2.3', [['Bij urbanisatie trekken mensen van het platteland naar de stad.', true], ['Suburbanisatie betekent dat mensen naar het centrum van de stad verhuizen.', false], ['Forensen wonen en werken in dezelfde wijk.', false]],
    'Bij suburbanisatie verhuizen mensen juist van de stad naar plaatsen eromheen. Forensen reizen elke dag van hun woonplaats naar hun werk elders.');
  n3('B.1.6', 'Wat is de beste verklaring voor de mist op een windstille herfstochtend?', 'De grond koelde ’s nachts af, waardoor vocht in de lucht condenseerde.',
    [['Er was een harde westenwind met veel regen.', 'Bij harde wind ontstaat juist weinig mist.'],
     ['De zon verwarmde de grond ’s nachts sterk.', '’s Nachts schijnt de zon niet.'],
     ['Er kwam rook van fabrieken in de buurt, waardoor het overal grijs zag.', 'Mist is waterdamp die condenseert, geen rook.']],
    'Bij heldere, windstille nachten koelt de grond sterk af. De lucht erboven koelt mee en het vocht vormt kleine druppels: mist.');
  jo3('B.1.2', [['Het tropisch regenwoudklimaat is het hele jaar warm en nat.', true], ['In het woestijnklimaat valt meer dan 1000 mm regen per jaar.', false], ['Het landklimaat heeft koude winters en warme zomers.', true]],
    'In een woestijn valt juist heel weinig regen, minder dan 250 mm per jaar.');

  // ===== Andere vraagvormen op niveau 1 en 2 (bij oefenen nooit drie meerkeuzevragen achter elkaar) =====
  const joN = (ld, niv, stellingen, uitleg, extra) => V.push(Object.assign({ soort: 'jo', ld, niv, v: JO, stellingen, uitleg }, extra || {}));
  const voN = (ld, niv, v, items, uitleg, extra) => V.push(Object.assign({ soort: 'volgorde', ld, niv, v, items, uitleg }, extra || {}));
  joN('A.1.1', 'b', [['"Waar ligt Rotterdam?" is een beschrijvende vraag.', true], ['"Waarom ligt Rotterdam aan zee?" is een beschrijvende vraag.', false], ['"Hoe groot wordt Rotterdam in 2050?" is een voorspellende vraag.', true]],
    'Beschrijvend: wat en waar. Verklarend: waarom. Voorspellend: hoe wordt het later. Oplossend: wat kun je eraan doen.',
    { bron: 'Een leerling schrijft drie onderzoeksvragen op voor een werkstuk over de haven van Rotterdam.' });
  joN('A.1.1', 'b', [['Een oplossende vraag gaat over wat je aan een probleem kunt doen.', true], ['"Hoe kun je wateroverlast in de stad verminderen?" is een verklarende vraag.', false], ['"Waarom regent het in Nederland vaak?" is een verklarende vraag.', true]],
    'Een vraag naar maatregelen is oplossend. Een waarom-vraag is verklarend.');
  joN('A.1.1', 't', [['"Waarom trekken jongeren uit dorpen naar de stad?" is een verklarende vraag.', true], ['"Wat moet een dorp doen om jongeren te houden?" is een voorspellende vraag.', false], ['"Hoeveel inwoners heeft het dorp?" is een beschrijvende vraag.', true]],
    'Wat een dorp moet doen, is een oplossende vraag: het gaat om een maatregel.',
    { bron: 'In veel dorpen in Oost-Groningen en Zeeuws-Vlaanderen wonen steeds minder jongeren. De gemeente laat onderzoek doen.' });
  voN('A.1.1', 't', 'Zet deze vragen over de Waddenzee in de volgorde beschrijvend, verklarend, voorspellend, oplossend.', ['Waar ligt de Waddenzee?', 'Waarom valt de Waddenzee twee keer per dag droog?', 'Hoe ziet de Waddenzee eruit als de zeespiegel verder stijgt?', 'Wat kunnen we doen om de Waddenzee te beschermen?'],
    'Waar = beschrijvend, waarom = verklarend, hoe later = voorspellend, wat doen = oplossend.');
  joN('A.2.1', 't', [['Volgens de bron is de Haarlemmermeer altijd land geweest.', false], ['Vergelijken in de tijd betekent: twee plekken naast elkaar zetten.', false], ['De kaart uit 1840 naast die van nu laat verandering in de tijd zien.', true]],
    'Op de kaart van 1840 is het gebied nog een meer, nu is het een polder. Vergelijken in de tijd: één plek op twee momenten. Vergelijken in de ruimte: twee plekken.',
    { bron: 'Een docent legt een kaart van de Haarlemmermeer uit 1840 naast een kaart van nu. Op de oude kaart is het gebied een groot meer.' });
  joN('A.3.1', 'b', [['Op een kaart met schaal 1 : 1.000.000 past een groter gebied dan op een kaart met schaal 1 : 50.000.', true], ['Een windroos op een kaart laat zien waar het noorden is.', true], ['Het noorden staat op een kaart altijd onderaan.', false]],
    'Meestal staat het noorden bovenaan. Op een kaart geeft een windroos of pijl het noorden aan.',
    { bron: 'Op een wandelkaart staat linksonder: schaal 1 : 100.000. Rechtsboven staat een pijl met de letter N.' });
  joN('A.3.1', 't', [['Een kaart met schaal 1 : 25.000 laat meer details zien dan een kaart met schaal 1 : 1.000.000.', true], ['Een thematische kaart laat vooral één onderwerp zien, zoals bevolkingsdichtheid.', true], ['Op een kaart met een kleine schaal zie je een klein gebied heel gedetailleerd.', false]],
    'Een kleine schaal (bijvoorbeeld 1 : 1.000.000) toont een groot gebied met weinig details.',
    { bron: 'In een atlas staan een stadsplattegrond (1 : 25.000) en een kaart van Europa (1 : 1.000.000). Er is ook een kaart met de bevolkingsdichtheid per provincie.' });
  voN('A.3.1', 't', 'Zet deze kaarten van groot naar klein gebied dat je ziet.', ['Wereldkaart, schaal 1 : 100.000.000', 'Kaart van Europa, schaal 1 : 20.000.000', 'Kaart van Nederland, schaal 1 : 2.000.000', 'Plattegrond van Utrecht, schaal 1 : 20.000'],
    'Hoe groter het getal achter de dubbele punt, hoe groter het gebied op de kaart.');
  joN('B.1.1', 't', [['Rond 21 juni is in Nederland de langste dag.', true], ['Het is zomer als de aarde het dichtst bij de zon staat.', false], ['Dag en nacht ontstaan doordat de aarde in een jaar om de zon draait.', false]],
    'De seizoenen komen door de scheve aardas, niet door de afstand tot de zon. Dag en nacht komen door de draaiing van de aarde om haar as, in 24 uur.');
  joN('B.1.3', 't', [['Hoe hoger je in de bergen komt, hoe kouder het meestal wordt.', true], ['Gebieden dicht bij zee hebben vaak zachtere winters.', true], ['Hoe verder van de evenaar, hoe warmer het gemiddeld is.', false]],
    'Bij de evenaar valt het zonlicht het steilst. Daar is het gemiddeld het warmst.');
  joN('B.2.2', 'b', [['Volgens de tabel is het aandeel 65-plussers tussen 1950 en 2020 meer dan verdubbeld.', true], ['Natuurlijke groei is het verschil tussen geboorte en sterfte.', true], ['Vergrijzing betekent dat er in een land minder mensen wonen.', false]],
    'Volgens de tabel ging het aandeel 65-plussers van ongeveer 8% naar 20%: meer dan het dubbele. Vergrijzing gaat over het aandeel ouderen, niet over het aantal inwoners. Natuurlijke groei is geboorte min sterfte.',
    { tabel: { kop: ['Jaar', 'Deel van de bevolking van 65 jaar of ouder'], rijen: [['1950', 'ongeveer 8%'], ['2000', 'ongeveer 14%'], ['2020', 'ongeveer 20%']] } });
  joN('B.3.1', 't', [['Een bakkerij die brood maakt voor winkels, hoort bij de secundaire sector.', true], ['Een bank hoort bij de quartaire sector.', false], ['Een kapsalon hoort bij de secundaire sector.', false]],
    'Een bakkerij maakt een product: secundair. Een bank en een kapsalon leveren commerciële diensten: tertiair.',
    { bron: 'In een dorp werken een melkveehouder, een monteur in een autofabriek en een kapper.' });
  voN('B.3.1', 't', 'Zet de weg van melk in de volgorde primaire, secundaire en tertiaire sector.', ['Een boer melkt de koeien.', 'Een fabriek maakt er kaas van.', 'Een supermarkt verkoopt de kaas.'],
    'Grondstof winnen, verwerken, verkopen of een dienst leveren.');
  joN('B.4.1', 't', [['In land A werkt een groter deel van de mensen in de landbouw dan in land B.', true], ['Een hoge levensverwachting is een kenmerk van een arm gebied.', false], ['Volgens de tabel gaan in land A meer kinderen naar de middelbare school dan in land B.', false]],
    'In land A werkt 60% in de landbouw, in land B 2%. In land B gaan juist meer kinderen naar de middelbare school (98% tegen 35%). Rijke gebieden hebben meestal een hoge levensverwachting door goede zorg en voeding.',
    { tabel: { kop: ['Kenmerk', 'Land A', 'Land B'], rijen: [['Werkenden in de landbouw', '60%', '2%'], ['Levensverwachting', '62 jaar', '82 jaar'], ['Kinderen die naar de middelbare school gaan', '35%', '98%']] } });
  joN('B.4.1', 't', [['Schoon drinkwater en sanitair zijn in rijke landen voor bijna iedereen beschikbaar.', true], ['In arme landen krijgen vrouwen gemiddeld weinig kinderen.', false], ['Een land kan rijk zijn aan grondstoffen en toch arm blijven.', true]],
    'In arme landen krijgen vrouwen gemiddeld juist meer kinderen. Rijkdom aan grondstoffen zegt niet alles: ook bestuur en handel tellen mee.');
  joN('B.5.3', 't', [['Nederland werd pas in de jaren zeventig lid van de Europese samenwerking.', false], ['Alle landen van Europa zijn lid van de Europese Unie.', false], ['Zweden en Denemarken betalen met de euro.', false]],
    'Nederland was in de jaren vijftig een van de zes landen die begonnen. Landen als Noorwegen en Zwitserland horen bij Europa, maar niet bij de Europese Unie. Niet alle EU-landen hebben de euro: Zweden en Denemarken betalen met een eigen kroon.',
    { bron: 'In 1957 tekenden België, Duitsland, Frankrijk, Italië, Luxemburg en Nederland het Verdrag van Rome. Later kwamen er veel landen bij.' });
  joN('B.5.1', 't', [['Volgens de bron vormt de Maas een natuurlijke grens.', true], ['Een taalgrens valt altijd samen met een landsgrens.', false], ['Een natuurlijke grens wordt op de kaart getrokken, los van het landschap.', false]],
    'Een natuurlijke grens volgt het landschap, zoals een rivier; hij is niet los daarvan getrokken. In België loopt een taalgrens dwars door het land, niet langs de staatsgrens.',
    { bron: 'Tussen Limburg en België vormt de Maas op een groot stuk de grens. In België woont in het noorden een Nederlandstalige en in het zuiden een Franstalige meerderheid.' });
  joN('B.6.2', 'b', [['Een rivier die een dal uitslijt, is een voorbeeld van een exogene kracht.', true], ['Een aardbeving ontstaat door wind en regen.', false], ['Zandduinen ontstaan doordat platen tegen elkaar botsen.', false]],
    'Water, wind en ijs zijn exogene krachten: ze slijten dalen uit en blazen duinen op. Aardbevingen, vulkanen en gebergten komen door endogene krachten.');
  joN('B.6.1', 't', [['Aardbevingen komen vaak voor waar aardplaten langs elkaar schuiven.', true], ['Gebergten kunnen ontstaan als twee platen tegen elkaar botsen.', true], ['Endogene krachten komen van de wind en de regen.', false]],
    'Endogene krachten komen uit het binnenste van de aarde.');
  voN('B.6.4', 't', 'Zet de lagen van de aarde in de goede volgorde, van buiten naar binnen.', ['aardkorst', 'mantel', 'buitenkern', 'binnenkern'],
    'De korst is dun en vast, de mantel is heet en traag stromend, de kern bestaat vooral uit ijzer en nikkel.');
  joN('B.7.1', 't', [['Aardgas raakt nooit op, net als wind.', false], ['Windenergie raakt niet op, hoeveel we er ook van gebruiken.', true], ['Bij het verbranden van steenkool komt CO₂ vrij.', true]],
    'Aardgas is fossiel en raakt op. Wind, zon en water raken niet op: dat zijn duurzame bronnen. Bij het verbranden van steenkool komt CO₂ vrij.');
  joN('B.7.2', 't', [['Welvaart en welzijn betekenen precies hetzelfde.', false], ['Meer energie gebruiken betekent altijd dat mensen gelukkiger zijn.', false], ['In de tabel gaat een hoog energieverbruik samen met een hoog inkomen.', true]],
    'Welvaart gaat over geld en spullen. Welzijn is breder: ook gezondheid, veiligheid en hoe mensen zich voelen. In de tabel hoort bij hoog energieverbruik ook een hoog inkomen (land P), maar dat zegt niets over hoe gelukkig mensen zijn.',
    { tabel: { kop: ['Land', 'Energieverbruik per inwoner', 'Inkomen'], rijen: [['Land P', 'hoog', 'hoog'], ['Land Q', 'laag', 'laag'], ['Land R', 'gemiddeld', 'gemiddeld']] } });

  // Tweelingen: deze vragen komen nooit samen in één toets.
  []
    .forEach((g, k) => V.filter(q => g.includes(q.v)).forEach(q => { q.tw = 'tw-n3-' + (k + 1); }));

  const PAREN = [["tw-st-1", "Een groot deel van West-Nederland ligt onder zeeniveau.", "Waarom ligt een groot deel van West-Nederland onder zeeniveau?"], ["tw-st-2", "De levensverwachting is in rijke landen meestal hoger", "De levensverwachting is in rijke landen gemiddeld hoger"], ["tw-st-3", "Welke uitspraak beschrijft het patroon op de kaart het best?", "Hoe verklaar je het patroon op de kaart het best?"], ["tw-st-4", "Wat is de schaal van de kaart?", "Hoeveel cm is die afstand op een kaart met schaal 1 : 500.000?"], ["tw-st-5", "Een natuurlijke grens wordt op de kaart getrokken, los van het landschap.", "Een natuurlijke grens is meestal een rechte lijn", "Een natuurlijke grens wordt altijd met een hek of muur aangegeven."], ["tw-st-10", "Op een kaart met schaal 1 : 25.000 zie je meer details dan op een kaart met schaal 1 : 1.000.000.", "Een kaart met schaal 1 : 25.000 laat meer details zien dan een kaart met schaal 1 : 1.000.000."], ["tw-st-11", "Een leraar werkt in de quartaire sector (niet-commerciële diensten).", "In welke sector werkt een leerkracht op een openbare basisschool?"], ["tw-st-12", "Energiebesparing helpt om de uitstoot van CO₂ te verlagen.", "Wat is het verband tussen welvaart en energieverbruik?"], ["tw-st-13", "Bij urbanisatie trekken mensen van het platteland naar de stad.", "Wat is suburbanisatie?"]];
  // Tweelingen met een stelling (keuring 22-12): vast per paar, geen keten. Elk stukje tekst moet precies één vraag vinden.
  const heleTekst = q => [q.v, q.ctx, ...(q.stellingen || []).map(s => s[0])].join(' ');
  PAREN.forEach(([code, ...stukken]) => {
    const qs = stukken.map(st => V.filter(q => heleTekst(q).includes(st)));
    if (qs.some(x => x.length !== 1)) { (window.TT_TWFOUT = window.TT_TWFOUT || []).push(code + ': ' + stukken.filter((st, i) => qs[i].length !== 1).join(' | ')); return; }
    const tw = (qs.find(x => x[0].tw) || [{}])[0].tw || code;
    qs.forEach(x => { x[0].tw = tw; });
  });

})();
