/* Pabo op Niveau: extra vragen op niveau 3 (verdieping) voor de toelatingstoets aardrijkskunde.
   Adviesrapport grote ronde 22-12: per toets minstens 200 vragen die echt op niveau 3 zitten, met meer vraagvormen.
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
  n3('A.1.1', 'Welke stap hoort als eerste in dit onderzoek?', 'Een onderzoeksvraag opstellen over het verband tussen groen en temperatuur',
    [['Een conclusie schrijven over de warmste wijk', 'Een conclusie komt pas aan het eind, na het verzamelen en ordenen van gegevens.'],
     ['De gemeten temperaturen in een grafiek zetten', 'Gegevens ordenen kan pas als je ze hebt verzameld.'],
     ['De resultaten presenteren aan de gemeenteraad', 'Presenteren is de laatste stap van een onderzoek.']],
    'Een geografisch onderzoek begint met een vraag. Daarna verzamel je gegevens, orden je ze, trek je een conclusie en presenteer je de uitkomst.',
    { ctx: 'Een klas wil onderzoeken waarom het in sommige wijken van hun stad op hete dagen warmer is dan in andere.' });
  n3('A.1.1', 'Welke bron is het meest betrouwbaar voor deze vraag?', 'Metingen van het KNMI over meerdere jaren',
    [['Een filmpje van een influencer over een hete dag', 'Eén filmpje geeft een indruk, geen betrouwbare metingen.'],
     ['Een krantenkop over de warmste dag van één jaar', 'Eén dag zegt weinig over een trend over vele jaren.'],
     ['Een gesprek met een buurman die al lang in de stad woont', 'Herinneringen van één persoon zijn geen metingen.']],
    'Voor een trend heb je metingen over vele jaren nodig, van een organisatie die zorgvuldig meet.',
    { ctx: 'Je wilt weten of het aantal tropische dagen (30 °C of meer) in De Bilt de laatste vijftig jaar is toegenomen.' });
  n3('A.1.1', 'Welke conclusie mag je trekken uit deze gegevens?', 'In deze straat is het op die dag warmer op plekken met weinig groen.',
    [['In alle steden van Nederland is het op hete dagen warmer zonder groen.', 'Eén meetdag in één straat is te weinig om iets over alle steden te zeggen.'],
     ['Bomen zorgen ervoor dat het nooit warmer wordt dan 30 °C.', 'Ook onder de bomen was het nog 31 °C, dus dat klopt niet.'],
     ['Het verschil komt door de wind en niet door het groen.', 'Over wind zijn geen gegevens gemeten, dus dat kun je niet concluderen.']],
    'Een conclusie mag niet verder gaan dan je gegevens. Je hebt één straat op één dag gemeten.',
    { ctx: 'Leerlingen meten op een hete middag de temperatuur in één straat. Op het stenen plein is het 36 °C, op de stoep 34 °C en onder de bomen 31 °C.' });
  twee('A.1.1', 'geografisch onderzoek', 'Bij een enquête onder twintig klasgenoten kun je de uitkomst niet zomaar voor heel Nederland laten gelden.', true, 'twintig klasgenoten zijn geen goede steekproef voor het hele land.',
    'Een kaart van honderd jaar geleden is altijd onbruikbaar voor onderzoek.', false, 'een oude kaart is juist handig om veranderingen in het landschap te laten zien.');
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
  n3('A.3.1', 'In welke richting ligt Maastricht vanuit Groningen?', 'Zuid',
    [['Noord', 'Groningen ligt in het noorden van Nederland, Maastricht in het uiterste zuiden.'],
     ['Oost', 'Beide steden liggen in het oosten van het land; het grote verschil is noord-zuid.'],
     ['West', 'Maastricht ligt niet westelijk van Groningen, maar bijna recht naar het zuiden.']],
    'Groningen ligt helemaal in het noorden en Maastricht helemaal in het zuiden, op ongeveer dezelfde lengte (rond 6° OL).');
  n3('A.3.1', 'Welke plaats ligt op ongeveer 52° NB en 5° OL?', 'Utrecht',
    [['Kaapstad', 'Kaapstad ligt op het zuidelijk halfrond, rond 34° ZB.'],
     ['New York', 'New York ligt op ongeveer 41° NB en ten westen van de nulmeridiaan (74° WL).'],
     ['Moskou', 'Moskou ligt op ongeveer 56° NB en 38° OL, veel oostelijker.']],
    'Nederland ligt tussen ongeveer 51° en 53° NB en tussen 3° en 7° OL. Utrecht ligt in het midden van het land.');
  n3('A.3.2', 'Hoe heet dit spreidingspatroon?', 'Verspreid',
    [['Geconcentreerd', 'Bij geconcentreerd liggen de dingen dicht bij elkaar op één plek.'],
     ['Lijnvormig', 'Bij lijnvormig liggen de dingen langs een lijn, zoals een weg of rivier.'],
     ['Geclusterd langs de kust', 'De boerderijen liggen niet bij elkaar aan de kust, maar los over het hele gebied.']],
    'Verspreid betekent dat de dingen los van elkaar over een gebied liggen, zoals boerderijen op het platteland met elk een eigen stuk land.',
    { ctx: 'Op een kaart van de Achterhoek zie je losse boerderijen. Ze liggen elk midden tussen hun eigen weilanden en akkers, ver van elkaar.' });
  n3('A.3.3', 'Wat is de beste verklaring voor dit patroon?', 'Dichtbij de kust zijn havens, handel en werk.',
    [['In het binnenland is het altijd te koud om te wonen.', 'Het binnenland van Australië is juist heet en droog, niet koud.'],
     ['De overheid verbiedt wonen in het binnenland.', 'Er is geen verbod; mensen kiezen zelf waar werk en water is.'],
     ['Langs de kust is de grond het vruchtbaarst van de wereld.', 'Dat verklaart het patroon niet; het gaat om klimaat, water en werk.']],
    'Het binnenland van Australië is woestijn: weinig water en weinig werk. Aan de kust zijn het klimaat milder, de havens dichtbij en de banen in de steden.',
    { ctx: 'Op een bevolkingskaart van Australië wonen bijna alle mensen in een smalle strook langs de kust, vooral in het zuidoosten.' });
  n3('A.3.3', 'Wat zie je op deze kaart van de nacht het minst goed?', 'Hoeveel mensen er in een land wonen',
    [['Waar grote steden liggen', 'Grote steden geven juist veel licht en zijn goed te zien.'],
     ['Welke gebieden veel elektriciteit gebruiken', 'Licht in de nacht laat zien waar veel stroom gebruikt wordt.'],
     ['Waar de grote snelwegen lopen', 'Verlichte wegen tussen steden zijn op zo’n kaart vaak als lijnen te zien.']],
    'Licht laat welvaart en stroomgebruik zien. Een dichtbevolkt maar arm gebied geeft weinig licht. Het aantal inwoners lees je er dus niet goed uit af.');
  jo3('A.3.1', [['Op een kaart met schaal 1 : 50.000 is 2 cm in het echt 1 km.', true], ['Lijnen die punten van gelijke hoogte verbinden heten hoogtelijnen.', true], ['Hoe dichter hoogtelijnen bij elkaar liggen, hoe vlakker het land is.', false]],
    '2 × 50.000 = 100.000 cm = 1 km. Hoogtelijnen dicht bij elkaar betekenen juist een steile helling.');

  // ===== B.3 Economie en globalisering =====
  n3('B.3.1', 'Welke verandering past bij de ontwikkeling van Nederland sinds 1900?', 'Minder banen in de landbouw en de industrie, meer in de dienstverlening',
    [['Meer banen in de landbouw, omdat er meer mensen te eten moeten hebben', 'Door machines zijn er juist veel minder boeren nodig.'],
     ['Meer banen in de industrie dan in de dienstverlening', 'Nu werkt verreweg het grootste deel van de mensen in de dienstverlening.'],
     ['Gelijk gebleven, want de economie verandert langzaam', 'De verdeling over de sectoren is in een eeuw sterk veranderd.']],
    'Als een land rijker wordt, verschuift het werk van de primaire en secundaire sector naar de tertiaire en quartaire sector.');
  n3('B.3.1', 'In welke sector werkt een leerkracht op een openbare basisschool?', 'De quartaire sector (niet-commerciële diensten)',
    [['De tertiaire sector (commerciële diensten)', 'Een openbare school maakt geen winst en wordt door de overheid betaald, dus dat is quartair.'],
     ['De secundaire sector', 'In de secundaire sector maak je producten, zoals in een fabriek.'],
     ['De primaire sector', 'In de primaire sector win je grondstoffen of voedsel, zoals een boer of visser.']],
    'Diensten die door de overheid worden betaald en geen winst maken (onderwijs, zorg, politie) horen bij de quartaire sector.');
  n3('B.3.1', 'Welke rij laat de keten van grondstof tot klant goed zien?', 'Cacaoboer → chocoladefabriek → supermarkt',
    [['Supermarkt → cacaoboer → chocoladefabriek', 'De supermarkt verkoopt het eindproduct, die komt dus als laatste.'],
     ['Chocoladefabriek → cacaoboer → supermarkt', 'De fabriek heeft eerst cacao van de boer nodig.'],
     ['Cacaoboer → supermarkt → chocoladefabriek', 'De supermarkt verkoopt geen ruwe cacaobonen aan de fabriek.']],
    'Primair (de boer teelt cacao), secundair (de fabriek maakt chocola), tertiair (de winkel verkoopt die).');
  n3('B.3.2', 'Waarom ligt de grote chemische industrie van Nederland vooral in het Rotterdamse havengebied?', 'Olie komt daar per schip aan en producten kunnen zo verder over water.',
    [['Er wonen daar weinig mensen die last hebben van de fabrieken.', 'Rond Rotterdam wonen juist veel mensen.'],
     ['De grond is daar zo vruchtbaar dat er veel grondstoffen groeien.', 'Chemische industrie gebruikt vooral aardolie, geen landbouwgewassen.'],
     ['Er geldt daar geen milieuwet voor fabrieken.', 'Ook in Rotterdam gelden milieuregels.']],
    'Industrie die zware grondstoffen gebruikt, vestigt zich graag aan diep water. Aanvoer en afvoer per schip zijn goedkoop.');
  n3('B.3.2', 'Waarom werd het Ruhrgebied minder belangrijk als industriegebied?', 'Steenkool uit het buitenland werd goedkoper en de mijnen sloten.',
    [['De Rijn werd te ondiep voor schepen.', 'De Rijn is nog steeds een drukke vaarroute.'],
     ['De bewoners wilden niet meer in fabrieken werken.', 'Er gingen juist veel banen verloren; mensen werden ontslagen.'],
     ['Duitsland verbood het gebruik van staal.', 'Er is geen verbod op staal; de vraag ging naar goedkopere landen.']],
    'Steenkool en staal konden elders goedkoper worden gemaakt. Mijnen en fabrieken sloten, en het gebied ging over op diensten en nieuwe industrie.');
  n3('B.3.2', 'Welke vestigingsfactor is voor deze bedrijven het belangrijkst?', 'Hoogopgeleide mensen en kennis van universiteiten in de buurt',
    [['Goedkope arbeid', 'Chips ontwerpen vraagt dure specialisten, geen goedkope arbeid.'],
     ['Een grote zeehaven', 'Kleine, dure chipmachines gaan vaak per vliegtuig of vrachtwagen; een haven is minder belangrijk.'],
     ['Veel landbouwgrond', 'Hightechbedrijven hebben geen landbouwgrond nodig.']],
    'Hightechbedrijven zoeken kenniswerkers en samenwerking met universiteiten. Dat is in de regio Eindhoven sterk aanwezig.',
    { ctx: 'Rond Eindhoven zitten veel bedrijven die chipmachines en medische apparaten ontwerpen.' });
  n3('B.3.3', 'Wat is een nadeel van globalisering voor de mensen in deze landen?', 'Het werk is vaak zwaar en de lonen zijn laag.',
    [['Er komt helemaal geen werk bij.', 'Er komen juist veel banen bij in de fabrieken.'],
     ['Ze kunnen hun producten niet meer exporteren.', 'Ze exporteren juist veel, vooral naar rijke landen.'],
     ['Het land wordt afhankelijk van eigen grondstoffen.', 'Het land wordt vooral afhankelijk van buitenlandse kopers.']],
    'Fabrieken komen naar landen met lage lonen. Dat geeft werk, maar vaak in slechte omstandigheden.',
    { ctx: 'Veel kledingmerken laten hun kleding maken in landen als Bangladesh en Cambodja.' });
  n3('B.3.3', 'Waardoor kon de wereldhandel na 1960 zo sterk groeien?', 'Vervoer werd veel goedkoper door containers en grote schepen.',
    [['Alle landen gebruiken sinds 1960 dezelfde munt.', 'Er is geen wereldmunt; de euro geldt alleen in een deel van Europa.'],
     ['De afstanden tussen de continenten werden kleiner.', 'De afstanden zijn gelijk gebleven; het vervoer werd sneller en goedkoper.'],
     ['Er kwamen overal minder grenzen tussen landen.', 'Het aantal landen is juist toegenomen; het ging vooral om goedkoper vervoer.']],
    'Containers konden snel worden overgeladen van schip op trein en vrachtwagen. Samen met internet en telefonie werd handel over lange afstand goedkoop.');
  n3('B.3.3', 'Wat laat dit voorbeeld vooral zien?', 'Productieketens lopen over de hele wereld.',
    [['Nederland maakt alles zelf.', 'De onderdelen komen juist uit verschillende landen.'],
     ['Telefoons worden alleen in Azië verkocht.', 'Ze worden overal ter wereld verkocht, ook in Nederland.'],
     ['Grondstoffen zijn in elk land even goed te krijgen.', 'Grondstoffen komen juist uit een paar landen waar ze in de bodem zitten.']],
    'Bij globalisering wordt elk stap gedaan waar dat het goedkoopst of het best kan. Zo ontstaat een keten over vele landen.',
    { ctx: 'Een smartphone wordt in de Verenigde Staten ontworpen. Metalen komen uit Afrika en Zuid-Amerika, chips uit Taiwan en Zuid-Korea, en de telefoon wordt in China in elkaar gezet.' });
  twee('B.3.1', 'economische sectoren', 'Een bank en een supermarkt horen allebei bij de tertiaire sector.', true, 'het zijn commerciële diensten die winst willen maken.',
    'Een visser op de Noordzee hoort bij de secundaire sector.', false, 'een visser haalt voedsel uit de natuur en hoort bij de primaire sector.');
  twee('B.3.2', 'de haven van Rotterdam', 'De haven is belangrijk voor de doorvoer van goederen naar Duitsland.', true, 'veel goederen gaan via de Rijn en per trein door naar het Duitse achterland.',
    'De haven is ontstaan omdat Rotterdam hoog boven zeeniveau ligt.', false, 'de haven ligt laag, bij de monding van Rijn en Maas; de ligging aan zee en rivier is de reden.');
  jo3('B.3.1', [['In arme landen werkt vaak een groot deel van de mensen in de landbouw.', true], ['Een fabriek die fietsen maakt hoort bij de tertiaire sector.', false], ['Een ziekenhuis dat door de overheid wordt betaald hoort bij de quartaire sector.', true]],
    'Een fietsfabriek maakt producten en hoort dus bij de secundaire sector.');
  vo3('B.3.3', 'Zet deze stappen in de reis van een spijkerbroek in de goede volgorde.', ['Katoen wordt geteeld in India', 'De stof wordt geweven en geverfd in een fabriek', 'De broek wordt genaaid in Bangladesh', 'Een containerschip brengt de broek naar Rotterdam', 'De broek ligt in een winkel in Utrecht'],
    'Eerst de grondstof, dan de verwerking, dan het vervoer en als laatste de verkoop.');
  n3('B.3.2', 'Waarom staan veel distributiecentra in Brabant en Limburg, tussen de havens en het Ruhrgebied?', 'Vandaar zijn veel klanten in Nederland, België en Duitsland snel te bereiken.',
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
  n3('B.4.1', 'Wat is een gevolg van de koloniale tijd voor veel landen in Afrika?', 'Hun economie is nog vaak gericht op de export van grondstoffen.',
    [['Ze hebben allemaal dezelfde taal gekregen.', 'Er worden in Afrika nog honderden talen gesproken.'],
     ['Ze hebben geen eigen grenzen meer.', 'Ze hebben wel grenzen, maar vaak getrokken door Europeanen.'],
     ['Ze zijn allemaal rijker geworden dan hun vroegere kolonisator.', 'De meeste zijn armer gebleven dan de Europese landen.']],
    'Koloniale machten haalden grondstoffen weg en bouwden weinig industrie. Veel landen verkopen nog steeds vooral onbewerkte producten.');
  n3('B.4.1', 'Waarom helpt het als zo’n land de koffie zelf brandt en verpakt?', 'Dan blijft er meer verdiend geld in het land zelf.',
    [['Dan wordt de koffie vanzelf duurder op de wereldmarkt.', 'De wereldmarktprijs wordt niet door één land bepaald.'],
     ['Dan hoeft het land geen koffie meer te exporteren.', 'Het land blijft koffie exporteren, maar dan als duurder eindproduct.'],
     ['Dan groeit de koffie sneller.', 'Branden en verpakken heeft geen invloed op hoe de plant groeit.']],
    'Aan bewerkte producten wordt meer verdiend dan aan grondstoffen. Die extra waarde blijft dan in het land, met extra banen.',
    { ctx: 'Ethiopië verkoopt veel ongebrande koffiebonen. In rijke landen worden ze gebrand, verpakt en duur verkocht.' });
  n3('B.4.1', 'Wat is een voorbeeld van een pullfactor voor verhuizen van het platteland naar de stad?', 'Kans op werk en betere scholen in de stad',
    [['Droogte die de oogst laat mislukken', 'Droogte is een reden om weg te gaan: een pushfactor.'],
     ['Geweld in het eigen dorp', 'Geweld duwt mensen weg en is ook een pushfactor.'],
     ['Te weinig land voor alle kinderen van een boer', 'Te weinig land is een reden om te vertrekken, dus een pushfactor.']],
    'Een pullfactor trekt mensen naar een nieuwe plek. Een pushfactor duwt ze weg van de oude plek.');
  n3('B.4.1', 'Welke uitspraak over de HDI klopt?', 'Twee landen met hetzelfde inkomen kunnen een verschillende HDI hebben.',
    [['De HDI kijkt alleen naar het inkomen per inwoner.', 'De HDI kijkt ook naar levensverwachting en onderwijs.'],
     ['Hoe hoger de HDI, hoe armer het land.', 'Een hoge HDI betekent juist een hoge ontwikkeling.'],
     ['De HDI is in elk land van de wereld gelijk.', 'De HDI verschilt sterk tussen landen.']],
    'De HDI combineert inkomen, levensverwachting en onderwijs. Een land met goede zorg en scholen kan hoger scoren dan een even rijk land zonder.');
  twee('B.4.1', 'ontwikkelingslanden', 'Microkrediet is een kleine lening waarmee iemand een eigen bedrijfje kan beginnen.', true, 'zo kan bijvoorbeeld een naaister een naaimachine kopen.',
    'Als een land meer grondstoffen exporteert, wordt het altijd rijk.', false, 'grondstofprijzen schommelen; landen die alleen grondstoffen verkopen blijven vaak kwetsbaar.');
  twee('B.4.1', 'welvaart en welzijn', 'Welvaart gaat over geld en spullen, welzijn ook over gezondheid, veiligheid en vrijheid.', true, 'welzijn is breder dan welvaart.',
    'Een land met veel welvaart heeft altijd ook het meeste welzijn.', false, 'ook in rijke landen kunnen mensen eenzaam of ongezond zijn; welvaart en welzijn vallen niet altijd samen.');
  jo3('B.4.1', [['In de meeste minder ontwikkelde landen is de bevolking jong.', true], ['Een hoge kindersterfte past bij een hoge HDI.', false], ['Eerlijke handel (fairtrade) wil boeren een betere prijs geven.', true]],
    'Een hoge kindersterfte past juist bij een lage ontwikkeling en dus een lage HDI.');
  n3('B.4.1', 'Wat is de beste verklaring voor het verschil in levensverwachting tussen deze twee landen?', 'In land A is er schoon drinkwater en een goede gezondheidszorg.',
    [['In land B wonen meer mensen in steden.', 'In steden is de zorg vaak juist beter; dat verklaart het niet.'],
     ['Land B ligt dichter bij de evenaar en is daarom warmer.', 'Warmte alleen verklaart geen verschil van twintig jaar.'],
     ['In land A krijgen vrouwen meer kinderen.', 'Meer kinderen per vrouw past juist bij een lagere ontwikkeling.']],
    'Schoon water, voeding, vaccinaties en artsen zijn de belangrijkste oorzaken van een lange levensverwachting.',
    { tabel: { kop: ['', 'Land A', 'Land B'], rijen: [['Levensverwachting', '81 jaar', '61 jaar'], ['Toegang tot schoon drinkwater', '100%', '55%'], ['Artsen per 10.000 inwoners', '38', '1']] } });
  n3('B.4.1', 'Waarom zijn veel landen in de Sahel kwetsbaar voor hongersnood?', 'De meeste mensen leven van landbouw die afhankelijk is van onzekere regen.',
    [['Er wonen daar bijna geen mensen.', 'In de Sahel wonen tientallen miljoenen mensen, en de bevolking groeit snel.'],
     ['Het regent er het hele jaar heel veel.', 'Het regent er juist weinig en onregelmatig.'],
     ['Er is daar geen enkele vorm van landbouw.', 'Er is wel landbouw en veeteelt, maar die is erg afhankelijk van de regen.']],
    'In de Sahel valt de regen in een kort regenseizoen. Blijft die weg, dan mislukt de oogst en is er weinig om op terug te vallen.');

  // ===== B.7 Energie =====
  n3('B.7.1', 'Waarom is het lastig om een land alleen op zon en wind te laten draaien?', 'Zon en wind leveren niet altijd stroom als die nodig is.',
    [['Zonnepanelen werken niet in Nederland.', 'Ze werken wel in Nederland, alleen minder in de winter en ’s nachts helemaal niet.'],
     ['Windmolens maken meer CO₂ dan een kolencentrale.', 'Windmolens stoten bij het opwekken geen CO₂ uit.'],
     ['Er is in Nederland geen plek voor windmolens.', 'Er staan al veel windmolens, op land en op zee.']],
    'Bij weinig wind en geen zon is er weinig stroom. Daarom zijn opslag, een slim net en reservecentrales nodig.');
  n3('B.7.1', 'Welke energiebron is hernieuwbaar en levert ook stroom als het donker is en niet waait?', 'Waterkracht uit een stuwmeer',
    [['Zonne-energie', 'Zonnepanelen leveren in het donker geen stroom.'],
     ['Aardgas', 'Aardgas is een fossiele brandstof en raakt op.'],
     ['Steenkool', 'Steenkool is fossiel en niet hernieuwbaar.']],
    'Water in een stuwmeer kun je laten stromen wanneer er stroom nodig is. Daarom is waterkracht een goede aanvulling op zon en wind.');
  n3('B.7.1', 'Waarom is een land als Noorwegen geschikt voor waterkracht en Nederland veel minder?', 'Noorwegen heeft bergen met veel neerslag en grote hoogteverschillen.',
    [['In Nederland regent het nooit.', 'Het regent in Nederland het hele jaar, maar het land is vlak.'],
     ['Nederland heeft geen rivieren.', 'Nederland heeft grote rivieren, maar ze stromen langzaam door het vlakke land.'],
     ['Noorwegen ligt dichter bij de evenaar.', 'Noorwegen ligt juist verder van de evenaar dan Nederland.']],
    'Voor waterkracht heb je water nodig dat van hoog naar laag stroomt. In een vlak land is dat hoogteverschil er nauwelijks.');
  n3('B.7.1', 'Wat is een belangrijk nadeel van kernenergie?', 'Het radioactieve afval blijft heel lang gevaarlijk.',
    [['Er komt bij het opwekken veel CO₂ vrij.', 'Een kerncentrale stoot bij het opwekken bijna geen CO₂ uit.'],
     ['Het levert alleen stroom als de zon schijnt.', 'Een kerncentrale draait dag en nacht.'],
     ['Het werkt alleen in landen met bergen.', 'Een kerncentrale kan ook in een vlak land staan, zoals in Borssele.']],
    'Kernenergie is CO₂-arm en betrouwbaar, maar het afval moet duizenden jaren veilig worden opgeslagen en een ongeluk kan grote gevolgen hebben.');
  n3('B.7.2', 'Wat is de beste verklaring voor het verschil?', 'In land P is er meer industrie, verwarming en verkeer per inwoner.',
    [['In land Q wonen meer mensen.', 'Het gaat om het verbruik per inwoner, niet om het aantal inwoners.'],
     ['Land Q gebruikt alleen zonne-energie.', 'Dat staat niet in de gegevens en verklaart het lage verbruik niet.'],
     ['In land P is het altijd warm.', 'Een warm klimaat verklaart geen hoog energieverbruik voor verwarming.']],
    'Rijke landen gebruiken per inwoner veel energie voor fabrieken, huizen, auto’s en apparaten.',
    { ctx: 'Land P is een rijk industrieland. Land Q is een arm landbouwland. In land P gebruikt een inwoner gemiddeld twintig keer zoveel energie als in land Q.' });
  n3('B.7.2', 'Wat laat het verschil tussen Nederland en Costa Rica vooral zien?', 'Een land kan goed scoren op welzijn met veel minder energie per persoon.',
    [['Costa Rica is rijker dan Nederland.', 'Costa Rica heeft een lager gemiddeld inkomen dan Nederland.'],
     ['Meer energie geeft altijd een langer leven.', 'Costa Rica gebruikt veel minder energie, maar de levensverwachting is bijna even hoog.'],
     ['In Costa Rica gebruikt niemand elektriciteit.', 'Bijna iedereen in Costa Rica heeft elektriciteit.']],
    'Boven een bepaald niveau voegt extra energieverbruik weinig toe aan gezondheid of geluk.',
    { ctx: 'Costa Rica gebruikt per inwoner maar een klein deel van de energie die een Nederlander gebruikt. Toch is de levensverwachting er bijna even hoog.' });
  twee('B.7.1', 'energiebronnen', 'Biomassa is een hernieuwbare energiebron als er net zoveel bijgroeit als er wordt verbrand.', true, 'de planten nemen bij het groeien weer CO₂ op.',
    'Aardgas is een duurzame energiebron, omdat het schoner verbrandt dan steenkool.', false, 'aardgas is minder vervuilend dan kolen, maar blijft een fossiele brandstof die opraakt.');
  twee('B.7.1', 'energie in Nederland', 'Op de Noordzee worden grote windparken gebouwd, omdat het daar harder en vaker waait.', true, 'boven zee remt niets de wind af.',
    'Nederland haalt nog steeds het meeste aardgas uit het Groningenveld.', false, 'de gaswinning in Groningen is gestopt vanwege de aardbevingen.');
  jo3('B.7.1', [['Steenkool, aardolie en aardgas zijn fossiele brandstoffen.', true], ['Windenergie stoot bij het opwekken veel CO₂ uit.', false], ['Een warmtepomp gebruikt stroom om warmte uit de lucht of de bodem te halen.', true]],
    'Een windmolen stoot bij het opwekken geen CO₂ uit; alleen bij het bouwen komt er wat vrij.');
  n3('B.7.1', 'Welk energieprobleem wil Nederland met een groot net van windparken op zee oplossen?', 'Minder afhankelijk worden van fossiele brandstoffen',
    [['Meer aardbevingen in Groningen voorkomen door meer gas te winnen', 'Meer gaswinning geeft juist meer kans op bevingen.'],
     ['De zeespiegel laten dalen', 'Windmolens hebben geen invloed op de hoogte van de zee.'],
     ['Ervoor zorgen dat het minder waait aan de kust', 'Windparken veranderen het weer aan de kust niet merkbaar.']],
    'Stroom uit wind vervangt stroom uit gas en kolen. Zo daalt de uitstoot van CO₂ en wordt het land minder afhankelijk van import.');
  n3('B.7.2', 'Wat is volgens deze gegevens het verband?', 'Hoe meer welvaart, hoe hoger het energieverbruik per persoon',
    [['Hoe meer welvaart, hoe lager het energieverbruik', 'De cijfers laten juist het omgekeerde zien.'],
     ['Er is helemaal geen verband', 'De landen met de meeste welvaart gebruiken duidelijk de meeste energie.'],
     ['Alleen landen in Afrika gebruiken veel energie', 'Het land met het laagste verbruik ligt in Afrika.']],
    'Rijke landen hebben meer fabrieken, auto’s, verwarming en apparaten. Daarom gebruiken ze per inwoner meer energie.',
    { tabel: { kop: ['Land', 'Welvaart', 'Energieverbruik per persoon'], rijen: [['Ethiopië', 'laag', 'heel laag'], ['India', 'middel-laag', 'laag'], ['Brazilië', 'middel', 'middel'], ['Nederland', 'hoog', 'hoog']] } });

  // ===== B.1 Klimaat en landschap =====
  n3('B.1.1', 'Waarom is het op 21 december in Kaapstad zomer?', 'Het zuidelijk halfrond is dan naar de zon toe gekanteld.',
    [['Kaapstad staat dan het dichtst bij de zon.', 'De afstand tot de zon verklaart de seizoenen niet; de schuine stand van de aardas wel.'],
     ['Op 21 december staat de zon boven de evenaar.', 'Op 21 december staat de zon loodrecht boven de Steenbokskeerkring, ten zuiden van de evenaar.'],
     ['In Kaapstad is het altijd zomer.', 'Kaapstad heeft wel seizoenen, met koelere, natte winters.']],
    'De aardas staat scheef. In december is het zuidelijk halfrond naar de zon gekanteld: de zon staat er hoger en de dagen zijn lang.');
  n3('B.1.1', 'Waar staat de zon op 21 juni om 12 uur loodrecht boven?', 'Boven de Kreeftskeerkring',
    [['Boven de evenaar', 'Boven de evenaar staat de zon loodrecht rond 21 maart en 23 september.'],
     ['Boven de Steenbokskeerkring', 'Daar staat de zon loodrecht rond 21 december.'],
     ['Boven de noordpool', 'De zon staat nooit loodrecht boven de pool; daar staat ze altijd laag.']],
    'Op 21 juni is het noordelijk halfrond het meest naar de zon gekanteld. De zon staat dan loodrecht boven de Kreeftskeerkring (ongeveer 23,5° NB).');
  n3('B.1.1', 'Waarom gaat de zon in Noord-Noorwegen in juni niet onder?', 'Het noordpoolgebied blijft dan de hele dag naar de zon gekanteld.',
    [['Noorwegen ligt dicht bij de evenaar.', 'Noorwegen ligt juist ver van de evenaar.'],
     ['De aarde draait in juni langzamer.', 'De aarde draait altijd even snel om haar as.'],
     ['De zon staat in juni dichter bij Noorwegen.', 'De afstand tot de zon is niet de oorzaak; het gaat om de stand van de aardas.']],
    'Boven de poolcirkel draait het gebied in de zomer de hele dag in het zonlicht mee. Dat heet de middernachtzon.');
  n3('B.1.2', 'Bij welk klimaat passen deze gegevens?', 'Middellandse Zeeklimaat',
    [['Tropisch regenwoudklimaat', 'Daar valt het hele jaar veel regen en is het steeds warm, ook in de winter.'],
     ['Gematigd zeeklimaat', 'Daar zijn de zomers koel en valt het hele jaar regen.'],
     ['Woestijnklimaat', 'In een woestijn valt in geen enkel seizoen veel regen.']],
    'Hete, droge zomers en zachte, natte winters zijn kenmerkend voor het Middellandse Zeeklimaat.',
    { ctx: 'Een plaats heeft in juli gemiddeld 26 °C en bijna geen regen. In januari is het 11 °C en valt er de meeste regen.' });
  n3('B.1.3', 'Waarom is het aan de westkust van Noorwegen in de winter veel zachter dan in Oost-Canada op dezelfde breedte?', 'Warm zeewater uit de Golfstroom en westenwinden verwarmen Noorwegen.',
    [['Noorwegen ligt hoger boven zeeniveau.', 'Hoger liggen maakt het juist kouder.'],
     ['In Noorwegen schijnt de zon in de winter langer.', 'Op dezelfde breedte zijn de dagen even lang.'],
     ['Oost-Canada ligt dichter bij de evenaar.', 'De plaatsen liggen op dezelfde breedte.']],
    'De Golfstroom en de Noord-Atlantische Stroom voeren warm water naar het noorden. De westenwind brengt die warmte naar de kust van Noorwegen.');
  n3('B.1.3', 'Waarom valt er aan de loefzijde van een gebergte meer regen dan aan de lijzijde?', 'Lucht stijgt aan de loefzijde, koelt af en verliest zijn vocht.',
    [['Aan de lijzijde waait de wind harder.', 'Het gaat niet om de windkracht, maar om stijgende en dalende lucht.'],
     ['Aan de loefzijde is het warmer, dus verdampt er meer.', 'Opstijgende lucht koelt juist af; dat geeft wolken en regen.'],
     ['De bergtoppen houden de regenwolken vast.', 'Bergen houden geen wolken vast; de lucht verliest zijn vocht door afkoeling.']],
    'Stijgende lucht koelt af en vocht condenseert tot wolken en regen. Aan de andere kant daalt de lucht, warmt op en is droog: een regenschaduw.');
  n3('B.1.3', 'Welke factor verklaart het verschil in klimaat tussen Quito en Manaus het best?', 'De hoogte boven zeeniveau',
    [['De afstand tot de evenaar', 'Beide steden liggen vlak bij de evenaar.'],
     ['De afstand tot de zee', 'Beide liggen ver van de zee; dat verklaart het verschil niet.'],
     ['De zeestromen langs de kust', 'Beide steden liggen in het binnenland, ver van zeestromen.']],
    'De temperatuur daalt ongeveer 0,6 °C per 100 meter. Quito ligt op bijna 3000 meter en is daarom veel koeler dan Manaus in het laagland.',
    { ctx: 'Quito (Ecuador) ligt op 2850 meter hoogte en is het hele jaar ongeveer 14 °C. Manaus (Brazilië) ligt laag in het Amazonegebied en is het hele jaar ongeveer 27 °C. Beide liggen vlak bij de evenaar.' });
  n3('B.1.4', 'Welke vegetatie past bij een klimaat met lange, strenge winters en korte, koele zomers?', 'Naaldbos (taiga)',
    [['Tropisch regenwoud', 'Regenwoud hoort bij een klimaat dat het hele jaar warm en nat is.'],
     ['Savanne', 'Savanne hoort bij een warm klimaat met een natte en een droge tijd.'],
     ['Maquis met olijfbomen', 'Dat hoort bij het Middellandse Zeeklimaat met hete, droge zomers.']],
    'Naaldbomen kunnen strenge kou en een kort groeiseizoen aan. Daarom ligt de taiga in Canada, Scandinavië en Rusland.');
  n3('B.1.4', 'Waarom liggen de grote woestijnen vaak rond de keerkringen?', 'Daar daalt lucht, waardoor er hoge druk is en bijna geen wolken ontstaan.',
    [['Daar staat de zon het verst weg.', 'Rond de keerkringen staat de zon juist hoog.'],
     ['Daar waait het nooit.', 'Er waaien wel winden, zoals de passaat.'],
     ['Daar ligt het land altijd hoog.', 'Woestijnen liggen op allerlei hoogtes; de luchtdruk is de oorzaak.']],
    'Rond de evenaar stijgt warme lucht op. Die lucht daalt rond de keerkringen weer en warmt op. Dalende, droge lucht geeft weinig regen.');
  n3('B.1.5', 'Wat is het verschil tussen weer en klimaat?', 'Weer gaat over een korte periode, klimaat over het gemiddelde van minstens dertig jaar.',
    [['Weer gaat over temperatuur, klimaat over neerslag.', 'Allebei gaan ze over temperatuur, neerslag, wind en meer.'],
     ['Weer is in Nederland en klimaat is in andere landen.', 'Overal op aarde is er weer en klimaat.'],
     ['Klimaat verandert elke dag, weer verandert niet.', 'Het is andersom: het weer verandert snel, het klimaat langzaam.']],
    'Het KNMI rekent met gemiddelden over dertig jaar. Eén koude winter zegt dus niets over het klimaat.');
  n3('B.1.5', 'Welke redenering over klimaatverandering klopt?', 'Eén koude winter bewijst niet dat de aarde niet opwarmt.',
    [['Als het één zomer koel is, is de opwarming voorbij.', 'Eén seizoen is weer; klimaat gaat over lange gemiddelden.'],
     ['Klimaatverandering betekent dat het elke dag warmer is dan vroeger.', 'Ook bij opwarming zijn er nog koude dagen; het gemiddelde stijgt.'],
     ['Klimaatverandering merk je alleen in de tropen.', 'De gevolgen zijn overal, ook in Nederland.']],
    'Klimaat is het gemiddelde weer over minstens dertig jaar. De trend telt, niet één dag of seizoen.');
  n3('B.1.5', 'Waarom warmt het noordpoolgebied sneller op dan de rest van de aarde?', 'Als het witte ijs smelt, neemt het donkere zeewater meer zonnewarmte op.',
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
    { ctx: 'Een dorp ligt op een iets hogere strook zand en klei vlak achter een dijk. Aan de andere kant van de dijk liggen weilanden die bij hoog water onderlopen.' });
  n3('B.1.8', 'Waarom ligt een groot deel van West-Nederland onder zeeniveau?', 'Het veen is ingeklonken en weggegraven, en er zijn meren drooggemalen.',
    [['Het land is door aardbevingen gezakt.', 'Aardbevingen zijn niet de oorzaak van het lage land in het westen.'],
     ['De zee heeft het land omhoog geduwd.', 'De zee heeft het land juist bedreigd; het land is gezakt.'],
     ['Het land is in de ijstijd door ijs omlaag gedrukt.', 'Het landijs kwam in de voorlaatste ijstijd tot halverwege Nederland en duwde vooral stuwwallen op; het lage westen komt door veen.']],
    'Door ontwatering klinkt veen in en oxideert het. Ook werd er veen afgegraven voor turf. Zo daalde het land, en meren werden drooggemalen tot polders.');
  n3('B.1.8', 'Waarom is de bodem van de Flevopolders vruchtbaarder dan die van de Veluwe?', 'De polders bestaan uit zeeklei, de Veluwe uit zand.',
    [['De Veluwe ligt lager dan de polders.', 'De Veluwe ligt juist hoger; het verschil zit in de grondsoort.'],
     ['Op de Veluwe regent het minder.', 'Het regent er ongeveer even veel; zand houdt water en voedsel slecht vast.'],
     ['In de polders schijnt de zon vaker.', 'De zon verklaart het verschil in vruchtbaarheid niet.']],
    'Klei houdt water en voedingsstoffen goed vast. Zand laat water snel wegzakken en is arm. Daarom is de Veluwe vooral bos en heide.');
  twee('B.1.7', 'Nederlandse landschappen', 'De Waddeneilanden hebben aan de Noordzeekant duinen en aan de Waddenzeekant kwelders.', true, 'de duinen liggen aan de zeekant, de kwelders aan de beschutte wadkant.',
    'Het zandlandschap van Drenthe is ontstaan door afzetting van rivierklei.', false, 'het Drentse zand is in de ijstijden afgezet door ijs en wind, niet door rivieren.');
  twee('B.1.1', 'de seizoenen', 'Als het in Nederland winter is, is het in Australië zomer.', true, 'dan is het zuidelijk halfrond naar de zon gekanteld.',
    'Op de evenaar zijn de dagen in juni veel langer dan in december.', false, 'op de evenaar zijn dag en nacht het hele jaar ongeveer twaalf uur.');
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
    { ctx: 'In een gemeente werden in een jaar 500 kinderen geboren en stierven 300 mensen. Er kwamen 400 mensen wonen en er vertrokken 500.' });
  n3('B.2.2', 'Hoeveel groeide de bevolking van die gemeente in totaal?', '100',
    [['200', 'Dat is alleen de natuurlijke groei; het vertrekoverschot van 100 moet er nog vanaf.'],
     ['300', 'Je hebt het vertrek bij de groei opgeteld in plaats van afgetrokken.'],
     ['-100', 'Dat is alleen het migratiesaldo; de natuurlijke groei van 200 komt er nog bij.']],
    'Totale groei = natuurlijke groei + migratiesaldo = (500 − 300) + (400 − 500) = 200 − 100 = 100.',
    { ctx: 'In een gemeente werden in een jaar 500 kinderen geboren en stierven 300 mensen. Er kwamen 400 mensen wonen en er vertrokken 500.' });
  n3('B.2.2', 'Welk gevolg van vergrijzing is het meest waarschijnlijk?', 'Er zijn meer mensen nodig in de zorg, terwijl de beroepsbevolking krimpt.',
    [['Er zijn meer basisscholen nodig.', 'Bij vergrijzing en ontgroening zijn er juist minder kinderen.'],
     ['De bevolking groeit sneller.', 'Bij vergrijzing groeit de bevolking langzamer of krimpt zelfs.'],
     ['De pensioenen worden goedkoper.', 'Meer ouderen betekent juist meer kosten voor pensioenen.']],
    'Meer ouderen vragen meer zorg en pensioen. Tegelijk zijn er minder jongeren die werken en belasting betalen.');
  n3('B.2.2', 'Waarom daalt het aantal kinderen per vrouw als een land rijker wordt?', 'Kinderen sterven minder jong, meisjes gaan langer naar school en kinderen kosten meer.',
    [['De overheid verbiedt grote gezinnen.', 'In de meeste landen is er geen verbod; het gaat om veranderende omstandigheden.'],
     ['Mensen worden minder oud.', 'In rijkere landen worden mensen juist ouder.'],
     ['Er is minder voedsel in rijke landen.', 'Er is in rijke landen juist meer voedsel.']],
    'Als kinderen niet meer meehelpen op het land, en ouders weten dat ze blijven leven, kiezen gezinnen voor minder kinderen.');
  n3('B.2.2', 'Welk soort migratie is dit?', 'Arbeidsmigratie',
    [['Gezinshereniging', 'Bij gezinshereniging komt iemand naar een familielid toe; hier gaat het om werk.'],
     ['Vluchtelingenmigratie', 'Vluchtelingen vluchten voor oorlog of vervolging, niet voor een baan.'],
     ['Binnenlandse migratie', 'Ze verhuizen van Polen naar Nederland, dus over de grens.']],
    'Mensen die verhuizen om werk te vinden zijn arbeidsmigranten.',
    { ctx: 'Duizenden Polen werken in Nederlandse kassen, distributiecentra en vleesfabrieken.' });
  n3('B.2.3', 'Hoe heet het proces waardoor rond Amsterdam plaatsen als Purmerend en Almere snel groeiden?', 'Suburbanisatie',
    [['Urbanisatie', 'Urbanisatie is het trekken van het platteland naar de stad zelf.'],
     ['Re-urbanisatie', 'Bij re-urbanisatie gaan mensen juist weer in de oude stad wonen.'],
     ['Gentrificatie', 'Gentrificatie is het opknappen en duurder worden van een oude stadswijk.']],
    'Bij suburbanisatie verhuizen mensen uit de stad naar plaatsen eromheen, maar ze blijven vaak in de stad werken.');
  n3('B.2.3', 'Waarom gaan veel jongeren na 1990 juist weer in de grote stad wonen?', 'Er zijn veel opleidingen, banen en voorzieningen dichtbij.',
    [['Huizen in de stad zijn goedkoper dan in een dorp.', 'Huizen in de grote stad zijn meestal juist duurder.'],
     ['In de stad zijn meer grote tuinen.', 'In de stad zijn tuinen juist kleiner.'],
     ['De overheid verbiedt wonen op het platteland.', 'Er is geen verbod; jongeren kiezen zelf voor de stad.']],
    'Steden bieden hogescholen, universiteiten, werk in diensten en veel cultuur. Dat trekt vooral jonge, alleenstaande mensen.');
  n3('B.2.3', 'Wat is een megastad?', 'Een stedelijk gebied waar meer dan tien miljoen mensen wonen',
    [['Een stad met een grote haven', 'Een haven maakt een stad nog geen megastad.'],
     ['De hoofdstad van een land', 'Veel hoofdsteden zijn kleiner, en veel megasteden zijn geen hoofdstad.'],
     ['Een stad met veel hoge gebouwen', 'Hoge gebouwen zeggen niets over het aantal inwoners.']],
    'In een megastad wonen meer dan tien miljoen mensen, zoals Tokio, Delhi, Lagos of São Paulo.');
  n3('B.2.4', 'Welke oplossing past het best bij het probleem van de files op de A2 tussen Utrecht en Amsterdam?', 'Beter openbaar vervoer en thuiswerken, zodat minder mensen in de spits rijden',
    [['De weg breder maken voor alleen vrachtwagens', 'Het probleem zijn vooral forenzen in de spits, niet alleen vrachtwagens.'],
     ['Meer woningen bouwen ver van de steden', 'Dan moeten mensen juist verder rijden naar hun werk.'],
     ['De snelweg ’s nachts sluiten', 'Files zijn er in de spits, niet ’s nachts.']],
    'Files ontstaan doordat veel forenzen tegelijk rijden. Minder ritten in de spits helpt meer dan alleen extra asfalt.');
  n3('B.2.4', 'Wat is een nadeel van suburbanisatie voor de oude stad?', 'Rijkere gezinnen vertrekken, waardoor de stad minder belasting binnenkrijgt.',
    [['De oude stad wordt te druk.', 'Bij suburbanisatie vertrekken juist mensen uit de stad.'],
     ['De oude stad krijgt te veel nieuwe woonwijken.', 'De nieuwe wijken komen juist buiten de stad.'],
     ['De oude stad krijgt minder files.', 'Forenzen rijden juist elke dag naar de stad, dus er komen meer files.']],
    'Als gezinnen met een goed inkomen wegtrekken, blijven vaker arme mensen achter. De stad heeft minder geld, terwijl er meer verkeer naar de stad gaat.');
  twee('B.2.2', 'migratie', 'Oorlog en vervolging zijn voorbeelden van pushfactoren.', true, 'ze duwen mensen weg uit hun land.',
    'Een migratiesaldo van −2000 betekent dat er 2000 meer mensen kwamen dan vertrokken.', false, 'een negatief saldo betekent dat er meer mensen vertrokken dan kwamen.');
  twee('B.2.3', 'verstedelijking', 'Meer dan de helft van de wereldbevolking woont nu in steden.', true, 'sinds ongeveer 2007 woont wereldwijd meer dan de helft in stedelijk gebied.',
    'In arme landen groeien de steden langzamer dan in rijke landen.', false, 'de snelste stadsgroei is er juist in arme landen in Afrika en Azië.');
  jo3('B.2.2', [['Een bevolkingspiramide met een brede basis past bij een land met veel kinderen.', true], ['Ontgroening betekent dat het aandeel jongeren in de bevolking groeit.', false], ['In Nederland is de levensverwachting de laatste honderd jaar sterk gestegen.', true]],
    'Ontgroening betekent dat het aandeel jongeren juist kleiner wordt.');
  vo3('B.2.2', 'Zet de fasen van een land in de demografische transitie in volgorde, van eerste naar laatste fase.', ['Hoge geboorte, hoge sterfte, de bevolking groeit nauwelijks', 'De sterfte daalt, de geboorte blijft hoog, de bevolking groeit snel', 'Ook de geboorte daalt, de groei neemt af', 'Lage geboorte, lage sterfte, de bevolking groeit nauwelijks'],
    'Eerst daalt de sterfte door betere zorg en voeding, later ook de geboorte. In de tussentijd groeit de bevolking snel.');

  // Tweelingen: deze vragen komen nooit samen in één toets.
  [['Wat is de natuurlijke groei van deze gemeente in dat jaar?', 'Hoeveel groeide de bevolking van die gemeente in totaal?']]
    .forEach((g, k) => V.filter(q => g.includes(q.v)).forEach(q => { q.tw = 'tw-n3-' + (k + 1); }));
})();
