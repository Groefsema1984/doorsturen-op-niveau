/* Pabo op Niveau: extra vragen op niveau 3 (verdieping) voor de toelatingstoets geschiedenis.
   Adviesrapport grote ronde 22-12: per toets minstens 200 vragen die echt op niveau 3 zitten, met meer vraagvormen. Onderaan ook juist/onjuist- en volgordevragen op niveau 1 en 2, zodat er bij oefenen nooit drie meerkeuzevragen achter elkaar komen.
   Laden NA tt-geschiedenis-beeld.js en VÓÓR tt-geschiedenis-fu.js. De vragen komen achteraan (nummers van oude vragen blijven gelijk).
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


  // ===== A.1 Bronnen =====
  n3('A.1', 'Wat is het grootste probleem als je deze bron gebruikt om te weten hoe Willem van Oranje echt was?', 'Hij is geschreven door Willem zelf, om zich te verdedigen.',
    [['Hij is meer dan vierhonderd jaar oud.', 'Een oude bron kan heel bruikbaar zijn; de leeftijd is niet het probleem.'], ['Hij is gedrukt en niet met de hand geschreven.', 'Of een bron gedrukt is, zegt niets over hoe eerlijk hij is.'], ['Hij is geschreven na de dood van Willem van Oranje.', 'De Apologie verscheen in 1581, toen Willem nog leefde; hij stierf in 1584.']],
    'Wie over zichzelf schrijft om zich te verdedigen, laat vooral zijn goede kant zien. Voor een eerlijk beeld vergelijk je met andere bronnen.',
    { bron: 'In 1581 verscheen de Apologie van Willem van Oranje. Het was zijn antwoord op het bevel van Filips II, die hem vogelvrij had verklaard. Willem verdedigde daarin zijn daden.' });
  n3('A.1', 'Welke bron is het meest betrouwbaar om te weten hoeveel mensen er in 1850 in Amsterdam woonden?', 'De bevolkingsregisters van de gemeente uit 1850',
    [['Een reisverhaal uit 1850 van een Engelse bezoeker', 'Een bezoeker kan schatten, maar telt niet nauwkeurig.'],
     ['Een schilderij uit 1850 van de drukke Dam', 'Op een schilderij kun je geen inwoners tellen.'],
     ['Een roman uit 1900 die zich in 1850 in Amsterdam afspeelt', 'Een roman is verzonnen en later geschreven.']],
    'Voor aantallen is een officiële telling uit die tijd het betrouwbaarst.');
  n3('A.1', 'Waarom is een propaganda-affiche toch een bruikbare bron voor historici?', 'Het toont wat de maker wilde dat je dacht.',
    [['Het geeft altijd de waarheid over die tijd weer.', 'Propaganda kleurt de werkelijkheid juist.'],
     ['Het is altijd gemaakt door neutrale onderzoekers.', 'Propaganda wordt gemaakt door een partij met een duidelijk doel.'],
     ['Het is nooit gekleurd, omdat het een afbeelding is.', 'Ook een afbeelding kan sterk gekleurd zijn.']],
    'Een gekleurde bron is onbruikbaar voor de feiten, maar wel bruikbaar om de bedoelingen en het standpunt van de maker te onderzoeken.');
  n3('A.1', 'Wat is het verschil tussen een primaire en een secundaire bron?', 'Een primaire bron komt uit de tijd zelf, een secundaire is later gemaakt.',
    [['Een primaire bron is altijd betrouwbaar, een secundaire nooit.', 'Ook primaire bronnen kunnen gekleurd zijn.'],
     ['Een primaire bron is een tekst, een secundaire een plaatje.', 'Beide kunnen tekst of beeld zijn.'],
     ['Een primaire bron is belangrijker en wordt daarom vaker in schoolboeken gebruikt.', 'Het verschil gaat over wanneer de bron is gemaakt.']],
    'Primair: uit de tijd zelf (een brief, een foto, een wet). Secundair: achteraf gemaakt (een schoolboek, een documentaire).');
  n3('A.1', 'Welke vraag stel je eerst om de betrouwbaarheid van deze bron te beoordelen?', 'Wie heeft de brief geschreven en waarom?',
    [['Hoe lang is de brief?', 'De lengte zegt weinig over de betrouwbaarheid.'],
     ['Welke kleur papier is gebruikt?', 'De kleur van het papier zegt niets over de inhoud.'],
     ['Hoeveel mensen hebben de brief later gelezen in een museum?', 'Het aantal lezers maakt een bron niet betrouwbaarder.']],
    'Bij betrouwbaarheid kijk je naar de maker, zijn doel, en of hij erbij was.',
    { ctx: 'Je vindt een brief uit 1672 over de moord op de gebroeders De Witt.' });
  twee('A.1', 'bronnen', 'Twee bronnen die elkaar tegenspreken, kunnen allebei bruikbaar zijn.', true, 'ze laten verschillende standpunten zien, en dat is juist interessant.',
    'Een bron uit de tijd zelf is altijd betrouwbaarder dan een later geschiedenisboek.', false, 'een bron uit de tijd kan gekleurd zijn; een historicus heeft vaak meer bronnen vergeleken.');
  jo3('A.1', [['Een foto uit de Tweede Wereldoorlog is een primaire bron.', true], ['Een bron is onbruikbaar zodra de maker een mening heeft.', false], ['Wie een bron maakte, maakt voor het beoordelen niet uit.', false]],
    'Een foto uit de oorlog komt uit de tijd zelf: een primaire bron. Ook een gekleurde bron is bruikbaar, bijvoorbeeld om te zien wat de maker vond. Daarom is het juist belangrijk wie de bron maakte en waarom.');
  vo3('A.1', 'Zet de stappen van bronnenonderzoek in een logische volgorde.', ['Een onderzoeksvraag stellen', 'Bronnen zoeken die bij die vraag passen', 'Nagaan wie de bronnen maakte en met welk doel', 'De bronnen vergelijken en een conclusie trekken'],
    'Eerst de vraag, dan bronnen zoeken, ze kritisch bekijken en pas daarna een conclusie trekken.');

  // ===== A.2 Tijdbalk en jaartallen =====
  n3('A.2', 'In welke eeuw en in welk tijdvak viel de val van het West-Romeinse Rijk in 476?', 'De 5e eeuw, aan het eind van de tijd van Grieken en Romeinen',
    [['De 4e eeuw, aan het eind van de tijd van Grieken en Romeinen', 'De 4e eeuw loopt van 301 tot en met 400; 476 hoort bij de 5e eeuw.'], ['De 5e eeuw, aan het begin van de tijd van monniken en ridders', 'Dat tijdvak begint pas in 500; 476 valt nog in de tijd van Grieken en Romeinen.'], ['De 6e eeuw, aan het begin van de tijd van monniken en ridders', 'De 6e eeuw loopt van 501 tot en met 600.']],
    'De 5e eeuw loopt van 401 tot en met 500. De tijd van Grieken en Romeinen loopt tot 500, dus 476 valt aan het eind daarvan.');
  n3('A.2', 'Hoeveel jaar zit er tussen het begin van de Opstand (1568) en de Vrede van Münster (1648)?', '80 jaar',
    [['70 jaar', 'Je hebt tien jaar te weinig gerekend: 1648 − 1568 = 80.'],
     ['90 jaar', 'Je hebt tien jaar te veel gerekend.'],
     ['100 jaar', 'Een eeuw is te lang; reken 1648 − 1568.']],
    '1648 − 1568 = 80. Daarom heet de Opstand ook de Tachtigjarige Oorlog.');
  n3('A.2', 'Hoeveel jaar zit er tussen 30 v.C. en 70 n.C.?', '99 jaar',
    [['100 jaar', 'Er is geen jaar 0. Van 30 v.C. tot 1 n.C. zijn 30 jaar, daarna nog 69.'],
     ['40 jaar', 'Je hebt 30 van 70 afgetrokken, maar de jaren liggen aan weerszijden van het begin van de jaartelling.'],
     ['101 jaar', 'Je hebt er twee jaar te veel bij geteld.']],
    'Er is geen jaar 0. Van 30 v.C. tot 1 n.C. zijn 30 jaar; van 1 n.C. tot 70 n.C. nog 69. Samen 99 jaar.');
  n3('A.2', 'Welke gebeurtenis was het eerst?', 'De kroning van Karel de Grote tot keizer',
    [['De eerste aanval van de Vikingen op Dorestad', 'De Vikingen vielen Dorestad vanaf 834 aan, na de kroning van Karel in 800.'], ['Het Verdrag van Verdun', 'Bij het Verdrag van Verdun (843) werd het rijk van Karel de Grote verdeeld onder zijn kleinzonen.'], ['De eerste kruistocht', 'De eerste kruistocht begon in 1096, bijna driehonderd jaar later.']],
    'Karel de Grote werd in 800 tot keizer gekroond. Daarna volgden de Vikingaanvallen op Dorestad (vanaf 834), het Verdrag van Verdun (843) en de eerste kruistocht (1096).');
  n3('A.2', 'De Berlijnse Muur werd gebouwd in 1961 en viel in 1989. In welke decennia stond de Muur er?', 'In de jaren zestig, zeventig en tachtig',
    [['In de jaren zestig en zeventig', 'De Muur viel pas in 1989, dus ook in de jaren tachtig stond hij er nog.'], ['In de jaren zestig, zeventig, tachtig en negentig', '1989 hoort nog bij de jaren tachtig; de jaren negentig beginnen pas in 1990.'], ['In de jaren vijftig, zestig en zeventig', 'De Muur werd in 1961 gebouwd, dus de jaren vijftig tellen niet mee.']],
    'De Muur stond er van 1961 tot 1989. Een decennium loopt van een jaar op 0 tot een jaar op 9, dus het gaat om de jaren zestig, zeventig en tachtig.');
  twee('A.2', 'tijdrekening', 'Het jaar 300 v.C. ligt later dan het jaar 200 v.C.', false, 'vóór Christus tel je terug: 300 v.C. ligt juist eerder dan 200 v.C.',
    'Het jaar 1550 hoort bij de 16e eeuw.', true, 'de 16e eeuw loopt van 1501 tot en met 1600.');
  jo3('A.2', [['De 20e eeuw loopt van 1901 tot en met 2000.', true], ['Het jaar 50 v.C. ligt dichter bij nu dan het jaar 50 n.C.', false], ['Een decennium is een periode van honderd jaar.', false]],
    'De 20e eeuw loopt van 1901 tot en met 2000. Het jaar 50 v.C. ligt 99 jaar vóór 50 n.C. (er is geen jaar 0), dus verder van nu af. Een decennium is tien jaar; honderd jaar is een eeuw.');
  vo3('A.2', 'Zet deze gebeurtenissen in de goede volgorde, van vroeg naar laat.', ['De Romeinen bouwen de limes langs de Rijn', 'Willibrord komt naar Utrecht', 'Floris V geeft stadsrechten aan steden in Holland', 'Willem van Oranje wordt vermoord in Delft'],
    'Limes (1e eeuw), Willibrord (rond 700), Floris V (13e eeuw), moord op Willem van Oranje (1584).');

  // ===== A.3 Tijdvakken en perioden =====
  n3('A.3', 'In welk tijdvak hoort de uitvinding van de boekdrukkunst rond 1450, dus vóór 1500?', 'Tijd van steden en staten',
    [['Tijd van ontdekkers en hervormers', 'Dat tijdvak begint pas in 1500.'],
     ['Tijd van monniken en ridders', 'Dat tijdvak eindigt in 1000.'],
     ['Tijd van regenten en vorsten', 'Dat tijdvak loopt van 1600 tot 1700.']],
    'De tijd van steden en staten loopt van 1000 tot 1500. De boekdrukkunst (rond 1450) maakte daarna de Reformatie mogelijk.');
  n3('A.3', 'Welke traditionele periode hoort bij de tijd van ontdekkers en hervormers?', 'De vroegmoderne tijd',
    [['De middeleeuwen', 'De middeleeuwen eindigen rond 1500, als dit tijdvak begint.'],
     ['De oudheid', 'De oudheid eindigt rond 500.'],
     ['De moderne tijd', 'De moderne tijd begint rond 1800.']],
    'De vroegmoderne tijd loopt van ongeveer 1500 tot 1800. Daarin vallen de tijdvakken 5, 6 en 7.');
  n3('A.3', 'Bij welk tijdvak hoort deze bron?', 'Tijd van pruiken en revoluties',
    [['Tijd van regenten en vorsten', 'Dat tijdvak eindigt in 1700; de Verlichting en de Franse Revolutie komen daarna.'],
     ['Tijd van burgers en stoommachines', 'Dat tijdvak begint pas in 1800.'],
     ['Tijd van steden en staten', 'Dat tijdvak eindigt al in 1500.']],
    'De Franse Revolutie (1789) en de Verlichting horen bij de tijd van pruiken en revoluties (1700-1800).',
    { bron: 'In 1789 namen inwoners van Parijs de Bastille in, een gevangenis die voor hen de macht van de koning liet zien. Kort daarna schreef de Nationale Vergadering de Verklaring van de Rechten van de Mens en de Burger.' });
  n3('A.3', 'Welk kenmerk hoort bij de tijd van Grieken en Romeinen?', 'De klassieke vormentaal in kunst en bouw',
    [['Het ontstaan van de eerste landbouwsamenleving', 'Dat hoort bij de tijd van jagers en boeren.'],
     ['Het hofstelsel en de horigheid', 'Dat hoort bij de tijd van monniken en ridders.'],
     ['De opkomst van de Hanze', 'Dat hoort bij de tijd van steden en staten.']],
    'Grieken en Romeinen ontwikkelden een vormentaal met zuilen, frontons en verhoudingen die later steeds terugkwam.');
  twee('A.3', 'tijdvakken', 'De Tachtigjarige Oorlog valt in de tijd van ontdekkers en hervormers en in de tijd van regenten en vorsten.', true, 'de oorlog liep van 1568 tot 1648, over de grens van 1600 heen.',
    'De industriële revolutie in Nederland hoort bij de tijd van burgers en stoommachines.', true, 'die kwam in Nederland vooral na 1850 op gang, in het tijdvak 1800-1900.');
  jo3('A.3', [['De middeleeuwen lopen van ongeveer 500 tot 1500.', true], ['De tijd van jagers en boeren eindigt rond 500 n.C.', false], ['De tijd van televisie en computer begint in 1900.', false]],
    'De middeleeuwen lopen van ongeveer 500 tot 1500. De tijd van jagers en boeren eindigt rond 3000 v.C. De tijd van televisie en computer begint in 1950.');
  vo3('A.3', 'Zet deze tijdvakken in de goede volgorde.', ['Tijd van monniken en ridders', 'Tijd van steden en staten', 'Tijd van ontdekkers en hervormers', 'Tijd van regenten en vorsten', 'Tijd van pruiken en revoluties'],
    'Tijdvak 3 (500-1000), 4 (1000-1500), 5 (1500-1600), 6 (1600-1700), 7 (1700-1800).');

  // ===== A.4 Oorzaak en gevolg =====
  n3('A.4', 'Welke zin noemt een aanleiding en geen diepere oorzaak van de Opstand?', 'De Beeldenstorm van 1566',
    [['De zware belastingen van Filips II', 'Dat is een oorzaak die al lang speelde.'],
     ['De vervolging van protestanten', 'Ook dit was een oorzaak die jaren speelde.'],
     ['Het verlies van macht van de edelen aan het centrale bestuur', 'Dit is een diepere oorzaak, geen losse gebeurtenis.']],
    'Een aanleiding is de directe gebeurtenis die de bal aan het rollen brengt. De Beeldenstorm leidde tot de komst van Alva en daarmee tot de oorlog.');
  n3('A.4', 'Wat was een gevolg van de Val van Antwerpen in 1585?', 'Veel kooplieden trokken naar het noorden.',
    [['Antwerpen werd de hoofdstad van de Republiek.', 'Antwerpen kwam juist weer onder Spaans gezag.'],
     ['De Opstand was meteen voorbij.', 'De oorlog ging nog tot 1648 door.'],
     ['Amsterdam werd door Spanje ingenomen.', 'Amsterdam bleef in handen van de Republiek.']],
    'Protestanten en kooplieden trokken naar Holland en Zeeland. Ze namen geld, kennis en contacten mee, wat bijdroeg aan de Gouden Eeuw.');
  n3('A.4', 'Wat was een gevolg van de uitvinding van de stoommachine?', 'Fabrieken waren niet meer gebonden aan water of wind.',
    [['Mensen gingen meer op het land werken.', 'Er gingen juist meer mensen in fabrieken werken.'],
     ['Er werden minder goederen gemaakt.', 'Er werden juist veel meer goederen gemaakt.'],
     ['Paarden werden belangrijker voor de industrie.', 'Machines namen juist werk van paarden en mensen over.']],
    'Vroeger draaiden molens en werkplaatsen op wind of water. De stoommachine maakte massaproductie in grote fabrieken mogelijk.');
  n3('A.4', 'Welke verklaring geeft de bron voor de crisis van 1929?', 'Aandelen waren met geleend geld gekocht.',
    [['De Eerste Wereldoorlog was net uitgebroken.', 'De Eerste Wereldoorlog was al in 1918 voorbij.'],
     ['Er was te weinig geld in Amerika om aandelen te kopen.', 'Er werd juist veel met geleend geld gekocht.'],
     ['De boeren in Amerika oogsten te weinig.', 'De bron noemt de beurs en leningen, niet de oogst.']],
    'Door speculatie met geleend geld stegen de koersen te hoog. Toen ze instortten, gingen banken en bedrijven failliet.',
    { bron: 'In de jaren twintig kochten veel Amerikanen aandelen met geleend geld. Ze verwachtten dat de koersen bleven stijgen. In oktober 1929 zakten de koersen ineens hard. Veel mensen konden hun leningen niet meer terugbetalen en banken gingen failliet.' });
  twee('A.4', 'oorzaak en gevolg', 'De moord op Frans Ferdinand was de diepere oorzaak van de Eerste Wereldoorlog.', false, 'de moord was de aanleiding; de diepere oorzaken waren bondgenootschappen, nationalisme en de wapenwedloop.',
    'De Februaristaking van 1941 was een oorzaak van de Duitse inval in Nederland.', false, 'de inval was al in mei 1940; de staking was een reactie op de Jodenvervolging.');
  jo3('A.4', [['Een aanleiding is iets anders dan een oorzaak.', true], ['De moord in Sarajevo was de belangrijkste oorzaak van de Eerste Wereldoorlog.', false], ['Een oorzaak op lange termijn is meestal één losse gebeurtenis op één dag.', false]],
    'Een aanleiding is de directe gebeurtenis die de bal aan het rollen brengt. Een oorzaak zit dieper, zoals een wapenwedloop of bondgenootschappen. De moord in Sarajevo (1914) was de aanleiding van de Eerste Wereldoorlog, niet de belangrijkste oorzaak. Een oorzaak op lange termijn is een ontwikkeling over jaren.');
  vo3('A.4', 'Zet deze stappen in de goede volgorde: van oorzaak naar gevolg.', ['Boeren gaan betere landbouwmethoden gebruiken', 'Er is meer voedsel dan nodig', 'De bevolking groeit en er ontstaat handel', 'Steden groeien en krijgen stadsrechten'],
    'Meer voedsel maakte groei mogelijk. Overschotten werden verhandeld, en zo groeiden de steden vanaf de 11e eeuw.');

  // ===== A.5 Continuïteit en verandering =====
  n3('A.5', 'Welk voorbeeld laat continuïteit zien tussen de middeleeuwen en nu in Nederland?', 'Waterschappen zorgen nog steeds voor de dijken.',
    [['Er zijn nog steeds horigen op het platteland.', 'Horigheid bestaat al eeuwen niet meer.'],
     ['De graaf van Holland bestuurt nog steeds het land.', 'Er is al eeuwen geen graaf van Holland meer.'],
     ['Iedereen woont nog in een stad met een muur.', 'De meeste stadsmuren zijn afgebroken, en veel mensen wonen buiten de oude stad.']],
    'Waterschappen bestaan al sinds de middeleeuwen. Het werk is veranderd, maar de taak is gebleven: dat heet continuïteit.');
  n3('A.5', 'Wat laat de vergelijking tussen 1900 en nu het best zien?', 'Verandering voor vrouwen',
    [['Dat er niets veranderd is', 'Er is juist veel veranderd: kiesrecht en werk voor vrouwen.'],
     ['Continuïteit in het kiesrecht', 'Het kiesrecht is juist sterk veranderd.'],
     ['Dat vrouwen in 1900 meer rechten hadden dan nu', 'Het is andersom.']],
    'In 1900 mochten vrouwen niet stemmen en stopten ze vaak met werken als ze trouwden. Nu mogen ze stemmen, studeren en werken.',
    { tabel: { kop: ['', '1900', 'Nu'], rijen: [['Mogen vrouwen stemmen?', 'Nee', 'Ja'], ['Mag een getrouwde vrouw bij de overheid werken?', 'Vaak niet', 'Ja'], ['Vrouwen aan de universiteit', 'Heel weinig', 'Meer dan de helft van de studenten']] } });
  n3('A.5', 'Waarom is dit een anachronisme?', 'Horloges bestonden toen nog niet.',
    [['De Romeinen konden de tijd nog niet meten.', 'De Romeinen gebruikten wel zonnewijzers en waterklokken; alleen het polshorloge past niet.'], ['Een horloge hoort bij de middeleeuwen, niet bij de Romeinen.', 'Ook in de middeleeuwen waren er geen polshorloges; die kwamen pas na 1900.'], ['Romeinen telden de uren anders dan wij.', 'Dat klopt deels, maar het anachronisme is het voorwerp zelf.']],
    'Een anachronisme is iets dat niet in de tijd past. Het polshorloge is van na 1900.',
    { ctx: 'In een film over de Romeinen draagt een soldaat een polshorloge.' });
  twee('A.5', 'continuïteit en verandering', 'Dat Nederland sinds de Gouden Eeuw een handelsland is, is een voorbeeld van verandering.', false, 'het is juist een voorbeeld van continuïteit: het is zo gebleven.',
    'De invoering van de leerplicht in 1901 was een verandering voor veel kinderen.', true, 'kinderen moesten naar school in plaats van werken.');
  jo3('A.5', [['Continuïteit betekent dat iets snel en ingrijpend verandert.', false], ['Een revolutie is een voorbeeld van een snelle, ingrijpende verandering.', true], ['Dat mensen al eeuwen brood eten, is een voorbeeld van een revolutie.', false]],
    'Continuïteit betekent dat iets lange tijd hetzelfde blijft, zoals brood eten. Een revolutie is juist een snelle, ingrijpende verandering.');
  vo3('A.5', 'Zet deze manieren van reizen in Nederland in de volgorde waarin ze belangrijk werden.', ['De trekschuit door de vaarten', 'De trein', 'De auto', 'Het vliegtuig voor vakanties'],
    'Trekschuit (17e eeuw), trein (vanaf 1839), auto (20e eeuw), vliegvakanties (vooral na 1960).');

  // ===== B.1 Jagers en boeren =====
  n3('B.1.1', 'Waarom gebruikten jagers-verzamelaars vooral lichte werktuigen?', 'Ze moesten alles meenemen als ze verder trokken.',
    [['Ze konden nog geen steen bewerken.', 'Ze bewerkten juist vuursteen tot messen en pijlpunten.'],
     ['Zware werktuigen waren verboden door hun leiders.', 'Daar is niets over bekend; het ging om meenemen.'],
     ['Ze hadden geen dieren om op te jagen.', 'Ze jaagden juist veel, bijvoorbeeld op rendieren.']],
    'Wie steeds verder trekt, kan niet veel meenemen. Daarom waren hun spullen klein en licht.');
  n3('B.1.2', 'Wat was een nadeel van de overgang naar landbouw?', 'Een mislukte oogst betekende honger.',
    [['Mensen konden niet meer op één plek wonen.', 'Ze gingen juist op één plek wonen.'],
     ['Er waren minder mensen nodig om voedsel te maken.', 'Landbouw vroeg juist veel werk.'],
     ['Er kwam minder voedsel dan bij jagen.', 'Landbouw leverde per stuk grond juist meer voedsel op.']],
    'Boeren waren afhankelijk van hun oogst en vee. Een droog jaar of ziekte kon tot honger leiden. Ook verspreidden ziekten zich makkelijker in dorpen.');
  twee('B.1.2', 'de eerste boeren', 'De hunebedden in Drenthe werden gebouwd door boeren.', true, 'ze werden rond 3400-3000 v.C. gebouwd door mensen die op een vaste plek woonden.',
    'Met de landbouw konden mensen voedsel opslaan en ontstond er meer bezit.', true, 'boeren hadden soms een overschot, en daardoor werden sommige mensen rijker dan anderen.');
  jo3('B.1.1', [['Jagers-verzamelaars trokken met de seizoenen mee.', true], ['Jagers-verzamelaars woonden in grote steden.', false], ['Jagers-verzamelaars maakten werktuigen van vuursteen en bot.', true]],
    'Jagers-verzamelaars woonden in kleine groepen en trokken rond.');

  // ===== B.2 Grieken en Romeinen =====
  n3('B.2.1', 'Wat was het verschil tussen de Atheense democratie en onze democratie?', 'In Athene mochten alleen vrije mannen meebeslissen.',
    [['In Athene mocht iedereen stemmen, ook slaven.', 'Slaven, vrouwen en vreemdelingen mochten niet meebeslissen.'],
     ['In Athene was er een koning die alles besliste.', 'Een democratie heeft geen koning die alles beslist.'],
     ['In Athene kozen de burgers volksvertegenwoordigers voor vier jaar.', 'In Athene stemden de burgers vaak zelf over besluiten.']],
    'In Athene vergaderden de vrije mannelijke burgers zelf. Vrouwen, slaven en vreemdelingen hoorden er niet bij.');
  n3('B.2.2', 'Waarom bouwden de Romeinen langs de Rijn een rij forten?', 'Om de grens te bewaken.',
    [['Om alle handel met de Germanen te verbieden.', 'Er werd juist veel gehandeld met de Germanen over de grens.'], ['Om vanaf daar het hele gebied ten noorden van de Rijn te besturen.', 'De Romeinen stopten juist bij de Rijn; die werd de grens.'], ['Om de Rijn te gebruiken als belangrijkste route naar Rome.', 'De Rijn stroomt naar de Noordzee, niet naar Rome.']],
    'De limes was de grens van het Romeinse Rijk. Langs de Rijn stonden castella zoals in Utrecht (Traiectum) en Valkenburg.');
  n3('B.2.3', 'Waarom kon het christendom zich in het Romeinse Rijk snel verspreiden?', 'Er waren goede wegen en één gemeenschappelijke taal.',
    [['Alle Romeinen waren al christen.', 'Eerst waren de meeste Romeinen juist geen christen.'],
     ['De keizers stimuleerden het vanaf het begin.', 'In de eerste eeuwen werden christenen soms juist vervolgd.'],
     ['Het christendom werd met legers opgelegd vanuit Germanië.', 'Het christendom kwam uit het Midden-Oosten.']],
    'Via Romeinse wegen en zeeroutes reisden mensen en ideeën snel. Met Grieks en Latijn kon je overal in het rijk terecht.');
  twee('B.2.1', 'de Grieks-Romeinse cultuur', 'De Romeinen namen niets over van de Grieken en bedachten hun cultuur helemaal zelf.', false, 'de Romeinen bewonderden de Grieken en namen goden, bouwstijl en kennis van hen over.',
    'Het Latijn verdween na de val van het Romeinse Rijk meteen uit Europa.', false, 'het Latijn bleef nog eeuwenlang de taal van de kerk en de geleerden.');
  jo3('B.2.2', [['Nijmegen ontstond uit een Romeinse legerplaats.', true], ['Ook het gebied ten noorden van de Rijn hoorde bij het Romeinse Rijk.', false], ['Germanen en Romeinen hadden nooit contact met elkaar.', false]],
    'Nijmegen ontstond uit een Romeinse legerplaats. De Rijn was de grens (limes): alleen het gebied ten zuiden ervan hoorde bij het Romeinse Rijk. Germanen ruilden wel producten met de Romeinen.');

  // ===== B.2 aanvulling =====
  n3('B.2.1', 'Welk Romeins erfgoed gebruiken we nog elke dag?', 'Het Latijnse alfabet',
    [['De cijfers waarmee we rekenen (1, 2, 3)', 'Die cijfers komen via de Arabieren uit India; de Romeinen schreven I, V en X.'], ['De democratie', 'De democratie komt van de Grieken in Athene, niet van de Romeinen.'], ['Het hofstelsel', 'Het hofstelsel hoort bij de middeleeuwen, na de Romeinen.']],
    'Wij schrijven met het Latijnse alfabet. Ook veel woorden, het recht en de kalender hebben Romeinse wortels.');
  n3('B.2.2', 'Wat laat deze vondst zien over de Bataven?', 'Ze dienden in het Romeinse leger.',
    [['Ze vochten altijd tegen de Romeinen.', 'De Bataven waren juist lange tijd bondgenoten, al kwamen ze in 69 n.C. in opstand.'],
     ['Ze woonden in Rome zelf.', 'Ze woonden in het rivierengebied, maar dienden in het leger.'],
     ['Ze bouwden de piramides.', 'De piramides staan in Egypte en zijn veel ouder.']],
    'De Bataven leverden soldaten aan Rome in plaats van belasting. Bataafse eenheden dienden tot ver buiten hun eigen gebied, zoals in Brittannië.',
    { bron: 'In Vindolanda, een Romeins fort in Noord-Engeland, zijn houten schrijfplankjes gevonden. Ze laten zien dat daar rond 100 n.C. een eenheid Bataafse soldaten lag.' });

  // ===== B.3 Monniken en ridders =====
  n3('B.3.1', 'Waarom liet Willibrord zich steunen door de Frankische vorsten?', 'Zij beschermden hem tegen vijandige Friezen.',
    [['Zij betaalden hem om de Friezen te verslaan.', 'Willibrord was een missionaris, geen legeraanvoerder.'],
     ['Zij waren zelf nog niet christen.', 'De Frankische vorsten waren al christen.'],
     ['Zij spraken dezelfde taal als de Engelse monniken.', 'Taal was niet de reden; bescherming wel.']],
    'Missionarissen werkten samen met de Franken. De Franken breidden zo hun macht uit, en de missionarissen kregen bescherming en land voor kerken.',
    { bron: 'Willibrord kwam in 690 met elf metgezellen uit Engeland naar het Frankische rijk. De Frankische hofmeier Pepijn steunde hem.' });
  n3('B.3.1', 'Wat laat het verhaal over Bonifatius zien?', 'Niet iedereen wilde het nieuwe geloof aannemen.',
    [['Alle Friezen waren al christen.', 'Dan was Bonifatius niet aangevallen.'],
     ['Bonifatius was een Friese koning.', 'Bonifatius was een Engelse missionaris.'],
     ['De Friezen kwamen samen met Bonifatius uit Rome.', 'Bonifatius kwam uit Engeland; de Friezen woonden hier al.']],
    'De kerstening ging langzaam en stuitte soms op verzet. Bonifatius werd in 754 bij Dokkum gedood.',
    { bron: 'In 754 werd de missionaris Bonifatius met zijn volgelingen bij Dokkum gedood door een groep Friezen. Later werd hij als heilige vereerd.' });
  n3('B.3.2', 'Waar en in welke eeuw ontstond de islam?', 'Op het Arabisch Schiereiland, in de 7e eeuw',
    [['Op het Arabisch Schiereiland, in de 9e eeuw', 'Mohammed leefde van ongeveer 570 tot 632; de islam ontstond dus in de 7e eeuw.'], ['In Perzië, in de 7e eeuw', 'Perzië werd pas later door islamitische legers veroverd.'], ['In Spanje, in de 8e eeuw', 'Islamitische legers kwamen pas in 711 naar Spanje; de islam ontstond in Arabië.']],
    'Mohammed leefde in Mekka en Medina, op het Arabisch Schiereiland. Hij stierf in 632; daarna verspreidde de islam zich snel.');
  n3('B.3.2', 'Welke overeenkomst is er tussen islam, jodendom en christendom?', 'Ze geloven alle drie in één God.',
    [['Ze hebben alle drie dezelfde heilige dag in de week.', 'Vrijdag, zaterdag en zondag zijn verschillende rustdagen.'],
     ['Ze ontstonden alle drie in Europa.', 'Ze ontstonden alle drie in het Midden-Oosten.'],
     ['Ze zien alle drie Mohammed als de laatste profeet.', 'Alleen moslims zien Mohammed als laatste profeet.']],
    'Alle drie zijn monotheïstische godsdiensten. Ze noemen allemaal Abraham als stamvader.');
  n3('B.3.3', 'Wat was een gevolg van de islamitische aanwezigheid in Spanje voor de Europese wetenschap?', 'Oude kennis kwam via vertalingen naar Europa.',
    [['Er verdween alle kennis uit Europa.', 'Er kwam juist kennis bij, zoals in wiskunde en geneeskunde.'],
     ['Europa ging Arabisch spreken.', 'Europa bleef eigen talen en het Latijn gebruiken.'],
     ['De boekdrukkunst werd in Spanje uitgevonden.', 'De boekdrukkunst werd rond 1450 in Duitsland ontwikkeld.']],
    'In steden als Córdoba en Toledo werden Griekse en Arabische boeken vertaald. Zo kwamen onder meer Aristoteles en de Arabische cijfers in Europa.');
  n3('B.3.4', 'Wat was het verschil tussen een vrije boer en een horige?', 'Een horige mocht niet zomaar weggaan.',
    [['Een horige was eigenaar van de grond.', 'De grond was van de heer.'],
     ['Een vrije boer moest drie dagen per week voor de heer werken.', 'Dat moesten juist horigen.'],
     ['Een horige was een ridder die voor de koning vocht.', 'Een ridder was een leenman, geen horige.']],
    'Horigen waren gebonden aan het land van hun heer. Ze moesten diensten verrichten en een deel van de oogst afstaan.');
  n3('B.3.4', 'Bij welk stelsel hoort deze afspraak, en waarom was het nodig?', 'Het leenstelsel: er was weinig geld om soldaten en bestuurders te betalen.',
    [['Het hofstelsel: een domein moest zelf zijn voedsel verbouwen.', 'Het hofstelsel gaat over de boerderij van een heer met horigen; hier gaat het om trouw en strijd.'], ['Het leenstelsel: de koning wilde de macht van de edelen kleiner maken.', 'Door land uit te geven kregen edelen juist meer macht.'], ['Het gildestelsel: steden wilden hun ambachten beschermen.', 'Gilden waren verenigingen van ambachtslieden in steden, niet van heren en leenmannen.']],
    'Een koning gaf land in leen aan edelen. Die beloofden trouw en hulp in de strijd. Zo kon een vorst zonder veel geld toch een groot rijk besturen en verdedigen.',
    { bron: 'Een verzonnen voorbeeld (rond 900). “Ik zweer trouw aan mijn heer en trek met hem ten strijde. Hij geeft mij het land bij de rivier in leen.”' });
  twee('B.3.4', 'het hofstelsel', 'Horigen kregen een maandloon van hun heer.', false, 'horigen kregen geen loon; ze werkten in ruil voor een stuk grond en bescherming.',
    'Op een domein werd bijna alles zelf gemaakt wat de mensen nodig hadden.', true, 'er was weinig handel, dus een domein voorzag in zijn eigen behoeften.');
  jo3('B.3.3', [['De islam verspreidde zich in de eeuw na Mohammed tot in Spanje.', true], ['Karel Martel versloeg in 732 bij Poitiers een islamitisch leger.', true], ['De islam kwam via de Friezen naar Nederland.', false]],
    'De Friezen hadden niets met de verspreiding van de islam te maken; de grote veroveringen gingen via Noord-Afrika naar Spanje.');
  vo3('B.3.1', 'Zet deze gebeurtenissen in de goede volgorde, van vroeg naar laat.', ['Keizer Constantijn bekeert zich tot het christendom', 'Willibrord sticht een kerk in Utrecht', 'Bonifatius wordt bij Dokkum gedood', 'Karel de Grote wordt tot keizer gekroond'],
    'Constantijn (4e eeuw), Willibrord (rond 700), Bonifatius (754), Karel de Grote (800).');

  // ===== B.4 Steden en staten =====
  n3('B.4.1', 'Waarom werd de Hanze opgericht?', 'Steden wilden samen hun handel beschermen.',
    [['Steden wilden samen een eigen leger tegen de keizer vormen.', 'De Hanze was geen leger tegen een vorst; het ging om handel.'], ['Kooplieden wilden samen de handel met Azië beheersen.', 'De Hanze handelde rond de Noordzee en de Oostzee, niet met Azië.'], ['Graven wilden meer belasting van de steden innen.', 'De Hanze was een samenwerking van kooplieden en steden zelf, niet van graven.']],
    'Hanzesteden sloten samen afspraken over handel en bescherming tegen rovers. Zo stonden ze sterker in Noord-Europa.',
    { bron: 'Kooplieden uit steden als Lübeck, Hamburg, Deventer en Kampen werkten samen. Zo kregen ze handelsvoorrechten in onder meer Londen, Brugge en Bergen.' });
  n3('B.4.1', 'Wat laat deze bron zien over de groei van steden in de middeleeuwen?', 'Boeren verkochten hun overschot op de markt.',
    [['Steden bestonden alleen uit kerken.', 'De bron noemt juist een markt en handel.'],
     ['Boeren mochten niet in de stad komen.', 'Boeren kwamen juist naar de markt.'],
     ['Er werd in steden geen geld gebruikt.', 'Op de markt werd juist met geld betaald.']],
    'Door overschotten op het platteland kwam er handel. Markten trokken kooplieden en ambachtslieden, en zo groeiden de steden.',
    { bron: 'Een verzonnen voorbeeld (13e eeuw). “Elke donderdag mogen de boeren uit de omtrek op het plein hun graan, kaas en vee verkopen. De graaf ontvangt een deel van de opbrengst.”' });
  n3('B.4.2', 'Waarom steunde Floris V de steden in Holland?', 'Hij zocht steun tegen de edelen.',
    [['Hij wilde de steden afschaffen.', 'Hij gaf juist stadsrechten.'],
     ['Hij was zelf een koopman.', 'Floris V was graaf van Holland, geen koopman.'],
     ['De paus had het hem bevolen.', 'Dat was niet de reden; het ging om macht in Holland.']],
    'Floris V gaf steden rechten en voorrechten. Daardoor kreeg hij geld en steun, maar maakte hij edelen boos. In 1296 werd hij vermoord.',
    { bron: 'In 1296 werd graaf Floris V van Holland bij Muiden vermoord door een groep edelen, onder wie Gerard van Velsen.' });
  n3('B.4.2', 'Wat mocht een stad met stadsrechten?', 'Eigen wetten en rechtspraak',
    [['Een eigen koning kiezen', 'Een stad koos geen koning.'],
     ['Oorlog verklaren aan de keizer', 'Dat mocht een stad niet.'],
     ['Belasting heffen bij de paus', 'De paus betaalde geen belasting aan een stad.']],
    'Met stadsrechten kreeg een stad bestuur, rechtspraak, markten en vaak het recht op een stadsmuur.',
    { bron: 'In 1245 kreeg Haarlem stadsrechten van graaf Willem II van Holland.' });
  n3('B.4.3', 'Hoe kregen de Bourgondische hertogen steeds meer gewesten in de Nederlanden?', 'Door huwelijk, erfenis, koop en oorlog',
    [['Doordat de paus hun alle gewesten schonk', 'De paus gaf geen gewesten weg; de hertogen verwierven ze zelf.'],
     ['Doordat de gewesten zelf om een hertog vroegen', 'De gewesten kozen hun heer niet zelf.'],
     ['Doordat ze de Hanze overnamen', 'De Hanze was een verbond van steden en werd niet overgenomen.']],
    'Filips de Goede en zijn voorgangers kregen gebieden door slimme huwelijken en erfenissen, maar kochten of veroverden ook gewesten, zoals Holland in 1433.',
    { bron: 'In 1433 moest gravin Jacoba van Beieren afstand doen van Holland, Zeeland en Henegouwen. Haar neef, de Bourgondische hertog Filips de Goede, had haar in een lange strijd verslagen.' });
  twee('B.4.1', 'steden in de middeleeuwen', 'Gilden regelden het werk en de prijzen van een ambacht in de stad.', true, 'een gilde bepaalde wie een vak mocht uitoefenen en hoe.',
    'Middeleeuwse steden lagen meestal ver van rivieren en wegen.', false, 'ze lagen juist vaak aan rivieren en wegen, waar handel langskwam.');
  jo3('B.4.2', [['Stadsbewoners werden ook wel burgers genoemd.', true], ['Burgers van een stad waren meestal horigen van een heer.', false], ['Met stadsrechten werd een stad helemaal onafhankelijk van de graaf.', false]],
    'Steden kregen hun rechten van een landsheer, zoals een graaf of hertog. De stad bleef onder die heer vallen, maar mocht zelf meer regelen. Stadslucht maakt vrij: burgers waren juist geen horigen.');
  vo3('B.4.1', 'Zet deze ontwikkelingen in de goede volgorde.', ['Boeren produceren meer dan ze zelf nodig hebben', 'Er ontstaan markten en handel', 'Kooplieden en ambachtslieden gaan in steden wonen', 'Steden krijgen stadsrechten en bouwen muren'],
    'Overschotten leidden tot handel, handel tot steden, en steden vroegen om eigen rechten.');

  // ===== B.5 Ontdekkers en hervormers =====
  n3('B.5.1', 'Waarom zochten Europeanen een zeeroute naar Azië?', 'Handel over land liep via dure tussenhandel.',
    [['Ze wilden Afrika veroveren.', 'Het doel was Azië en de specerijen, niet Afrika veroveren.'],
     ['Ze dachten dat de aarde plat was en wilden het einde zien.', 'Geleerden wisten al lang dat de aarde rond is.'],
     ['Ze moesten vluchten voor de pest.', 'De pest was niet de reden voor de ontdekkingsreizen.']],
    'Specerijen en zijde waren duur door de vele tussenhandelaren. Een eigen zeeroute beloofde grote winst.');
  n3('B.5.1', 'Wat is de beste verklaring voor deze daling?', 'Ziekten uit Europa, zoals pokken, waartegen ze geen weerstand hadden',
    [['Vooral de oorlogen tegen de Spanjaarden', 'Er waren gevechten, maar ook waar geen Spanjaard kwam stierven mensen: dat wijst op ziekten.'], ['Hongersnood door een plotselinge klimaatverandering', 'De bron noemt geen klimaatverandering; de daling begon na de komst van de Europeanen.'], ['Een grote verhuizing van de bewoners naar Europa', 'Er verhuisden geen grote groepen naar Europa.']],
    'Europeanen brachten ziekten als pokken en mazelen mee. Daar hadden de bewoners geen weerstand tegen. Ziekten verspreidden zich sneller dan de Spanjaarden zelf.', { bron: 'In de eeuw na de komst van de Spanjaarden daalde de oorspronkelijke bevolking van Midden-Amerika met misschien wel 90 procent. Ook in gebieden waar nog geen Spanjaard was geweest, stierven veel mensen.' });
  n3('B.5.2', 'Waartegen richtte Luther zich met deze stelling?', 'De verkoop van aflaten voor de vergeving van zonden',
    [['De macht van de keizer over de kerk', 'Luther kreeg juist steun van Duitse vorsten; het ging hem om geld voor vergeving.'], ['Het gebruik van het Latijn in de mis', 'Luther vertaalde wel de Bijbel, maar deze stelling gaat over geld en vergeving.'], ['De rijkdom van de kloosters', 'Het gaat hier om betalen voor vergeving van zonden, niet om kloosters.']],
    'Luther vond dat je alleen door geloof gered werd, niet door te betalen. Daarom keerde hij zich tegen de handel in aflaten.', { bron: 'In 1517 schreef Maarten Luther 95 stellingen. In een ervan staat (vrij vertaald): “Mensenwerk preken zij die zeggen dat de ziel uit het vagevuur vliegt, zodra het geld in de kist klinkt.”' });
  n3('B.5.2', 'Waarom kon de Reformatie zich zo snel verspreiden?', 'Doordat de boekdrukkunst zijn geschriften snel en goedkoop verspreidde.',
    [['Doordat de paus de ideeën van Luther steunde.', 'De paus was juist tegen Luther en zette hem uit de kerk.'], ['Doordat Luther in het Latijn schreef, de taal van alle geleerden.', 'Luther schreef juist veel in het Duits, zodat gewone mensen hem konden lezen.'], ['Doordat alle vorsten in Europa meteen protestant werden.', 'Veel vorsten bleven katholiek; in Duitsland koos elke vorst zelf.']],
    'Met de drukpers konden pamfletten en Bijbels in grote aantallen worden gemaakt.',
    { bron: 'Luthers geschriften werden in korte tijd in heel Duitsland gelezen.' });
  n3('B.5.3', 'Waarom wordt Willem van Oranje de Vader des Vaderlands genoemd?', 'Hij leidde de Opstand.',
    [['Hij was de eerste koning van Nederland.', 'De eerste koning was Willem I, in 1815.'],
     ['Hij ontdekte Nederland.', 'Nederland werd niet ontdekt; er woonden al lang mensen.'],
     ['Hij schreef de eerste grondwet.', 'De eerste grondwet kwam veel later, in 1798 en 1814.']],
    'Willem van Oranje werd de leider van de Opstand tegen Filips II. Hij werd in 1584 in Delft vermoord.');
  n3('B.5.3', 'Wat bedoelden de opstandelingen met deze tekst?', 'Een vorst die onderdrukt, mag je afzetten.',
    [['De koning moet altijd gehoorzaamd worden.', 'De tekst zegt juist dat je een slechte vorst mag afzetten.'],
     ['De koning mag nooit belasting heffen.', 'Daar gaat de tekst niet over.'],
     ['Alleen de paus mag een koning afzetten.', 'De tekst noemt de paus niet; de onderdanen nemen het besluit.']],
    'Met het Plakkaat van Verlatinghe (1581) zwoeren de opstandige gewesten Filips II af.',
    { bron: 'Vrij vertaald uit het Plakkaat van Verlatinghe (1581): Een vorst is aangesteld om zijn onderdanen te beschermen. Als hij hen onderdrukt als slaven, is hij geen vorst meer, maar een tiran.' });
  twee('B.5.2', 'de Reformatie', 'Luther wilde dat gelovigen de Bijbel in hun eigen taal konden lezen.', true, 'hij vertaalde zelf de Bijbel in het Duits.',
    'Calvijn was een hervormer uit Genève, wiens ideeën belangrijk werden in de Nederlanden.', true, 'zijn volgelingen, de calvinisten, speelden een grote rol in de Opstand.');
  jo3('B.5.3', [['Den Briel werd in 1572 ingenomen door de watergeuzen.', true], ['Het Plakkaat van Verlatinghe werd in 1648 getekend.', false], ['De Opstand begon nadat Filips II de protestanten meer vrijheid gaf.', false]],
    'Filips II vervolgde de protestanten juist streng; dat was een oorzaak van de Opstand. Het Plakkaat van Verlatinghe was in 1581; in 1648 kwam de Vrede van Münster.');
  vo3('B.5.3', 'Zet deze gebeurtenissen in de goede volgorde.', ['De Beeldenstorm', 'Alva komt met een leger naar de Nederlanden', 'De watergeuzen nemen Den Briel in', 'Het Plakkaat van Verlatinghe', 'De moord op Willem van Oranje'],
    '1566, 1567, 1572, 1581, 1584.');

  // ===== B.6 Regenten en vorsten =====
  n3('B.6.1', 'Waarom was de VOC een nieuw soort bedrijf?', 'Iedereen kon met aandelen meedelen in de winst.',
    [['Het was het eerste bedrijf dat met schepen voer.', 'Er voeren al eeuwen handelsschepen.'],
     ['Het werd bestuurd door de koning.', 'De Republiek had geen koning; de VOC werd bestuurd door de Heren XVII.'],
     ['Het verdiende alleen geld in Europa.', 'De VOC haalde haar winst juist uit Azië.']],
    'De VOC verkocht aandelen aan veel mensen. Zo kon ze veel geld verzamelen voor dure en riskante reizen.',
    { bron: 'In 1602 kon iedereen aandelen kopen in de VOC. In Amsterdam schreven meer dan duizend mensen in, van rijke kooplieden tot een dienstmeid.' });
  n3('B.6.1', 'Wat laat deze bron zien over de VOC?', 'De VOC gebruikte geweld voor haar monopolie.',
    [['De VOC handelde altijd eerlijk met de bewoners.', 'De bron beschrijft juist geweld tegen de bewoners.'],
     ['De VOC had geen soldaten.', 'De VOC had wel soldaten en oorlogsschepen.'],
     ['De bewoners kregen meer vrijheid van de VOC.', 'Ze verloren juist hun vrijheid en vaak hun leven.']],
    'Om het alleenrecht op nootmuskaat te krijgen, veroverde de VOC in 1621 de Banda-eilanden. Een groot deel van de bevolking kwam om of werd verdreven.',
    { bron: 'In 1621 veroverde de VOC onder leiding van Jan Pieterszoon Coen de Banda-eilanden, waar nootmuskaat groeide. Veel bewoners werden gedood of als slaaf weggevoerd.' });
  n3('B.6.2', 'Wie hadden in de 17e eeuw het meeste te zeggen in Amsterdam?', 'De regenten',
    [['De koning', 'De Republiek had geen koning.'],
     ['De gilden van ambachtslieden', 'Gilden hadden invloed op hun vak, maar de regenten bestuurden de stad.'],
     ['De bisschop', 'De bisschop had in de protestantse Republiek geen bestuursmacht.']],
    'De regenten kwamen uit een klein aantal rijke families. Zij vormden de vroedschap en kozen de burgemeesters.');
  n3('B.6.3', 'Wat was bijzonder aan de Republiek in vergelijking met Frankrijk?', 'Er was geen koning.',
    [['Alle volwassen inwoners mochten stemmen.', 'Alleen een kleine groep rijke regenten had invloed; er was geen algemeen kiesrecht.'], ['Er was minder ruimte voor andere geloven dan in Frankrijk.', 'In de Republiek was er juist meer ruimte voor andere geloven.'], ['De stadhouder had net zoveel macht als de Franse koning.', 'De stadhouder had veel minder macht; de gewesten en regenten bestuurden.']],
    'De Republiek was een statenbond. De gewesten stuurden afgevaardigden naar de Staten-Generaal. Frankrijk was een absolute monarchie.');
  n3('B.6.4', 'Welk kenmerk van het absolutisme zie je in deze bron?', 'De vorst hoeft zich bij niemand te verantwoorden.',
    [['Het volk kiest de regering.', 'Bij absolutisme heeft het volk geen inspraak.'],
     ['De macht is verdeeld over drie machten.', 'Machtenscheiding is een idee uit de Verlichting, juist tegen het absolutisme.'],
     ['De steden besturen zichzelf.', 'Bij absolutisme bestuurt de vorst alles vanuit het centrum.']],
    'Een absolute vorst geloofde dat zijn macht van God kwam. Hij maakte wetten, hief belasting en sprak recht.',
    { bron: 'Vrij weergegeven naar de Franse bisschop Bossuet (rond 1700): De koning ontvangt zijn macht van God. Hij hoeft over zijn daden aan niemand op aarde verantwoording af te leggen.' });
  n3('B.6.4', 'Waarom wordt 1672 het Rampjaar genoemd?', 'De Republiek werd van alle kanten aangevallen.',
    [['In dat jaar overstroomde heel Holland.', 'Er was geen grote overstroming; het ging om oorlog.'],
     ['In dat jaar werd Willem van Oranje vermoord.', 'Willem van Oranje werd al in 1584 vermoord.'],
     ['In dat jaar ging de VOC failliet.', 'De VOC bestond tot 1799.']],
    '“Het volk was redeloos, de regering radeloos en het land reddeloos.” Ook werden de gebroeders De Witt dat jaar vermoord.');
  twee('B.6.1', 'de Gouden Eeuw', 'Antwerpen bleef de hele 17e eeuw het belangrijkste handelscentrum van de Nederlanden.', false, 'nadat de Spanjaarden Antwerpen in 1585 innamen, nam Amsterdam die rol over.',
    'De VOC handelde vooral in suiker uit Suriname.', false, 'de VOC handelde in Azië; Suriname hoorde bij het gebied van de WIC.');
  jo3('B.6.2', [['Rembrandt woonde en werkte in Amsterdam.', true], ['In de Republiek was er meer vrijheid om boeken te drukken dan in veel andere landen.', true], ['De regenten waren arme boeren.', false]],
    'De regenten waren rijke kooplieden uit de steden.');
  vo3('B.6.1', 'Zet deze stappen in de goede volgorde.', ['Kooplieden richten de VOC op', 'Mensen kopen aandelen', 'Schepen varen naar Azië en kopen specerijen', 'De specerijen worden in Europa verkocht', 'De aandeelhouders krijgen een deel van de winst'],
    'Met geld van aandeelhouders konden schepen worden uitgerust. Na verkoop van de lading werd de winst verdeeld.');

  // ===== B.7 Pruiken en revoluties =====
  n3('B.7.1', 'Wat was de driehoekshandel?', 'Handel tussen drie werelddelen, met mensen',
    [['Handel tussen drie Nederlandse steden', 'De driehoekshandel ging over drie werelddelen.'],
     ['Handel in specerijen tussen Azië, Afrika en Europa', 'Specerijenhandel was de VOC in Azië; de driehoekshandel ging over de Atlantische Oceaan.'],
     ['Handel tussen drie Europese koningen', 'Het ging om een handelsroute, niet om koningen.']],
    'Schepen brachten goederen naar West-Afrika, vervoerden daar gekochte mensen naar Amerika en brachten suiker, koffie en katoen terug naar Europa.',
    { bron: 'Schepen vertrokken uit Vlissingen of Amsterdam met textiel, wapens en alcohol naar West-Afrika. Daar werden mensen gekocht en naar Suriname en Curaçao gebracht. Met suiker en koffie voeren de schepen terug.' });
  n3('B.7.1', 'Waarom werden er tot slaaf gemaakte Afrikanen naar Suriname gebracht?', 'Om op de plantages te werken',
    [['Om in Nederlandse fabrieken te werken', 'Ze werden naar Amerika gebracht, niet naar Nederland.'],
     ['Om er nieuwe steden te besturen', 'Ze hadden geen enkele macht; ze werden als bezit behandeld.'],
     ['Om er als soldaten tegen Spanje te vechten', 'Ze moesten werken op plantages met suiker en koffie.']],
    'Plantages met suiker, koffie en katoen vroegen veel zwaar werk. Plantage-eigenaren lieten dat doen door mensen die tot slaaf waren gemaakt.',
    { bron: 'Rond 1770 lagen er in Suriname honderden plantages langs de rivieren. Op een gemiddelde suikerplantage werkten meer dan honderd tot slaaf gemaakte mensen.' });
  n3('B.7.2', 'Welk motief voor de afschaffing van de slavernij zie je in deze bron?', 'Een godsdienstig en moreel motief',
    [['Een economisch motief: slavernij was te duur', 'De bron spreekt over God en gelijkheid, niet over geld.'],
     ['Een militair motief: er waren soldaten nodig', 'De bron gaat niet over oorlog.'],
     ['Een wetenschappelijk motief: nieuwe uitvindingen', 'De bron noemt geen uitvindingen.']],
    'Christelijke bewegingen vonden slavernij in strijd met het geloof dat alle mensen door God geschapen zijn.',
    { bron: 'Een verzonnen voorbeeld (rond 1840). Een dominee schrijft: “Alle mensen zijn door God geschapen. Wie een ander mens als koopwaar behandelt, gaat tegen Gods wil in.”' });
  n3('B.7.2', 'Wat gebeurde er in 1863 met de slavernij in Suriname?', 'Die werd afgeschaft, met nog tien jaar dwang.',
    [['Die werd ingevoerd.', 'Slavernij bestond al sinds de 17e eeuw.'],
     ['Er veranderde niets.', 'In 1863 werd de slavernij wel officieel afgeschaft.'],
     ['Alle tot slaaf gemaakte mensen kregen een schadevergoeding.', 'Niet zij, maar de eigenaren kregen een vergoeding.']],
    'Na 1 juli 1863 volgde nog tien jaar staatstoezicht met verplichte arbeid. Pas in 1873 waren de mensen echt vrij.');
  n3('B.7.3', 'Welk idee van de Verlichting zie je in deze bron?', 'Mensen moeten zelf nadenken.',
    [['De koning heeft zijn macht van God gekregen.', 'Dat is een idee van het absolutisme.'],
     ['De kerk weet altijd wat waar is.', 'Verlichtingsdenkers wilden juist dat je zelf nadacht.'],
     ['Alleen edelen kunnen goed nadenken.', 'Verlichtingsdenkers vonden dat iedereen zijn verstand kon gebruiken.']],
    'Kant noemde de Verlichting de uitgang van de mens uit zijn onmondigheid: heb de moed je eigen verstand te gebruiken.',
    { bron: 'Vrij vertaald naar Immanuel Kant (1784): Verlichting betekent dat de mens volwassen wordt. Heb de moed om je eigen verstand te gebruiken.' });
  n3('B.7.3', 'Wat bedoelde Montesquieu met de scheiding der machten?', 'De macht moet over drie organen verdeeld zijn.',
    [['De koning moet alle macht houden.', 'Montesquieu wilde juist dat niemand alle macht had.'],
     ['Kerk en staat moeten samen regeren.', 'Daar ging zijn idee niet over.'],
     ['Iedereen moet zijn eigen wetten maken.', 'Het ging om het verdelen van de macht van de staat.']],
    'Als één persoon of groep alle macht heeft, kan die worden misbruikt. Montesquieu verdeelde de macht in wetgevend, uitvoerend en rechtsprekend.',
    { bron: 'In 1748 verscheen Over de geest van de wetten van Montesquieu. Hij schreef dat er geen vrijheid is als één persoon de wetten maakt én uitvoert.' });
  n3('B.7.4', 'Wat wilden de patriotten in de Republiek rond 1780?', 'Meer invloed voor burgers',
    [['Een absolute koning', 'De patriotten waren juist tegen te veel macht bij één persoon.'],
     ['Terug naar de Spaanse koning', 'Dat speelde rond 1780 niet meer.'],
     ['Meer macht voor de prins van Oranje', 'De patriotten waren juist tegen de stadhouder.']],
    'De patriotten waren geïnspireerd door de Verlichting en de Amerikaanse Revolutie. De orangisten steunden juist de stadhouder.',
    { bron: 'In 1781 verscheen het pamflet Aan het Volk van Nederland. De schrijver riep burgers op zich te bewapenen en zelf invloed te eisen op het bestuur.' });
  n3('B.7.4', 'Wat veranderde er in de jaren na de Bataafse Revolutie van 1795?', 'Er kwam één eenheidsstaat.',
    [['De Republiek bleef een statenbond van zeven gewesten.', 'Die statenbond werd juist vervangen door één eenheidsstaat.'], ['De stadhouder kreeg meer macht.', 'De stadhouder vluchtte juist naar Engeland.'], ['De gewesten werden helemaal zelfstandige landen.', 'De gewesten verloren juist hun zelfstandigheid.']],
    'Met Franse steun namen de patriotten de macht over. In 1798 kwam er een grondwet, met gelijke rechten voor alle burgers en scheiding van kerk en staat.');
  twee('B.7.1', 'de slavernij', 'De slavernij werd in Suriname al in de 17e eeuw afgeschaft.', false, 'de afschaffing was pas in 1863, met nog tien jaar verplicht werk.',
    'Ook Nederlanders verdienden geld aan de slavenhandel.', true, 'de WIC en particuliere handelaren vervoerden honderdduizenden Afrikanen.');
  jo3('B.7.3', [['De Verlichting vond dat de rede belangrijk was.', true], ['Montesquieu wilde alle macht bij de koning leggen.', false], ['Verlichtingsdenkers vonden dat alle mensen gelijke rechten hebben.', true]],
    'Montesquieu wilde de macht juist verdelen.');
  vo3('B.7.4', 'Zet deze gebeurtenissen in de goede volgorde.', ['De Amerikaanse onafhankelijkheidsverklaring', 'De bestorming van de Bastille', 'De Bataafse Revolutie', 'Napoleon wordt keizer van Frankrijk'],
    '1776, 1789, 1795, 1804.');

  // ===== B.8 Burgers en stoommachines =====
  n3('B.8.1', 'Wie kreeg door dit artikel uiteindelijk de meeste politieke macht?', 'Het parlement, dat de ministers kon controleren',
    [['De koning, omdat hij onschendbaar werd', 'Onschendbaar betekent dat de koning zich niet hoeft te verantwoorden; de macht ging naar ministers en parlement.'], ['De rechters, die voortaan de ministers kozen', 'Rechters kiezen geen ministers.'], ['De kerk, die weer invloed kreeg op de regering', 'De grondwet van 1848 ging over koning, ministers en parlement, niet over de kerk.']],
    'Omdat ministers verantwoordelijk werden, moesten zij zich verantwoorden tegenover het parlement. Zo kreeg het parlement de meeste macht; de koning bleef onschendbaar.',
    { bron: 'Artikel uit de grondwet van 1848: “De Koning is onschendbaar; de Ministers zijn verantwoordelijk.”' });
  n3('B.8.1', 'Wie mocht er na 1848 stemmen voor de Tweede Kamer?', 'Alleen mannen die genoeg belasting betaalden',
    [['Alle mannen en vrouwen vanaf 21 jaar', 'Algemeen kiesrecht kwam pas in 1917 voor mannen en 1919 voor vrouwen.'],
     ['Alleen de koning en de ministers', 'Er waren wel kiezers, maar weinig.'],
     ['Alle mannen, ook als ze geen belasting betaalden', 'Arme mannen mochten nog niet stemmen.']],
    'Na 1848 gold het censuskiesrecht: alleen mannen die een bepaald bedrag aan belasting betaalden, mochten stemmen. Dat was ongeveer een op de tien mannen.',
    { bron: 'In 1850 mochten ongeveer 80.000 mannen stemmen. Nederland had toen ruim drie miljoen inwoners.' });
  n3('B.8.2', 'Wat moet een kabinet doen als het geen meerderheid meer heeft in de Tweede Kamer?', 'Opstappen of nieuwe verkiezingen houden',
    [['De Tweede Kamer naar huis sturen zonder verkiezingen', 'Zonder verkiezingen kan dat niet.'],
     ['De koning om meer macht vragen', 'De koning heeft geen politieke macht.'],
     ['Gewoon doorgaan, want het kabinet heeft de macht', 'In een parlementair stelsel heeft een kabinet het vertrouwen van de Kamer nodig.']],
    'In een parlementair stelsel kan de Tweede Kamer een kabinet wegsturen. Dit groeide na de grondwet van 1848, rond 1868 werd het de regel.',
    { bron: 'In 1866 en 1868 botsten de regering en de Tweede Kamer. Daarna werd het de regel dat een kabinet het vertrouwen van de Kamer nodig heeft.' });
  n3('B.8.3', 'Waarom was de spoorlijn Amsterdam-Haarlem van 1839 belangrijk?', 'Het was de eerste spoorlijn van Nederland.',
    [['Het was de eerste spoorlijn ter wereld.', 'De eerste spoorlijnen lagen in Engeland.'],
     ['Het was de langste spoorlijn van Europa.', 'Hij was maar zo’n 17 kilometer lang.'],
     ['Er reden alleen goederentreinen.', 'Er reden juist vooral reizigers.']],
    'Met de spoorlijn begon in Nederland de tijd van de trein. Het vervoer werd sneller en goedkoper.',
    { bron: 'Op 20 september 1839 reed de stoomlocomotief De Arend van Amsterdam naar Haarlem. De rit duurde ongeveer een half uur.' });
  n3('B.8.4', 'Waarom wilden fabrikanten kinderen laten werken?', 'Kinderen waren goedkoop.',
    [['Kinderen waren sterker dan volwassenen.', 'Volwassenen waren sterker; kinderen waren goedkoper.'],
     ['De wet verplichtte fabrikanten om kinderen aan te nemen.', 'Er was geen wet die dat verplichtte.'],
     ['Kinderen hadden meer opleiding dan hun ouders.', 'Veel werkende kinderen gingen juist niet naar school.']],
    'Kinderen verdienden veel minder dan volwassenen. Gezinnen hadden hun loon nodig. Pas na het Kinderwetje van Van Houten (1874) kwam er een grens.');
  n3('B.8.4', 'Wat regelde het Kinderwetje van Van Houten in 1874?', 'Geen fabriekswerk voor kinderen onder de twaalf.',
    [['Alle kinderarbeid werd verboden.', 'Werk op het land en thuis bleef toegestaan.'],
     ['Kinderen moesten naar school tot hun zestiende.', 'De leerplicht kwam pas in 1901, tot twaalf jaar.'],
     ['Kinderen kregen een minimumloon.', 'Daar ging de wet niet over.']],
    'Het Kinderwetje gold alleen voor fabrieken en werkplaatsen. Op boerderijen en thuis werkten kinderen gewoon door.',
    { bron: 'In 1874 nam het parlement het wetsvoorstel aan van het liberale Kamerlid Samuel van Houten.' });
  n3('B.8.4', 'Waarom stopten veel arbeiders rond 1900 met werken bij een staking?', 'Om samen betere lonen en werktijden af te dwingen',
    [['Omdat de fabrieken dicht moesten van de overheid', 'Een staking is een keuze van de werknemers zelf.'],
     ['Omdat ze genoeg geld hadden verdiend', 'Ze verdienden juist te weinig.'],
     ['Omdat het verboden was om te werken op zaterdag', 'Dat was niet de reden voor stakingen.']],
    'Arbeiders verenigden zich in vakbonden. Met stakingen probeerden ze hun omstandigheden te verbeteren.',
    { bron: 'In 1903 legden spoorwegarbeiders in Nederland het werk neer. Ze wilden meer loon en erkenning van hun vakbond. De regering nam daarna wetten aan die stakingen bij het spoor verboden.' });
  n3('B.8.6', 'Wat wilde Multatuli bereiken met de Max Havelaar?', 'Aandacht voor de uitbuiting op Java',
    [['Meer koloniën voor Nederland', 'Hij was juist kritisch op hoe de kolonie werd bestuurd.'],
     ['De afschaffing van de Nederlandse monarchie', 'Daar ging zijn boek niet over.'],
     ['Meer koffie voor de Nederlandse markt', 'Hij schreef juist tegen het systeem dat koffie opleverde.']],
    'In de Max Havelaar (1860) beschreef Multatuli hoe Javaanse boeren werden uitgebuit onder het cultuurstelsel.',
    { bron: 'In 1860 verscheen de roman Max Havelaar. De schrijver was Eduard Douwes Dekker, onder de schuilnaam Multatuli.' });
  n3('B.8.7', 'Wat was het cultuurstelsel?', 'Javaanse boeren moesten gewassen voor de export telen voor de Nederlandse staat.',
    [['Nederlandse kunstenaars moesten op Java schilderijen maken voor musea.', 'Het cultuurstelsel ging over landbouw, niet over kunst.'], ['Javaanse kinderen moesten naar Nederlandse scholen.', 'Het ging om gedwongen teelt van exportgewassen, niet om onderwijs.'], ['Javaanse boeren mochten zelf kiezen wat ze verbouwden en verkochten.', 'Ze moesten juist verplicht exportgewassen telen voor de staat.']],
    'Vanaf 1830 moesten Javaanse boeren een deel van hun grond gebruiken voor koffie, suiker of indigo. De winst ging naar Nederland.',
    { bron: 'Gouverneur-generaal Johannes van den Bosch voerde in 1830 het cultuurstelsel in op Java.' });
  twee('B.8.3', 'de industriële revolutie', 'De industriële revolutie begon in Frankrijk.', false, 'ze begon in Engeland, waar steenkool, ijzer en kapitaal waren en de stoommachine werd verbeterd.',
    'In Nederland begon de industrialisatie eerder dan in Engeland.', false, 'Nederland was later, vooral na 1850-1870.');
  jo3('B.8.2', [['In een parlementair stelsel kan de Tweede Kamer een minister wegsturen.', true], ['In 1848 kregen alle Nederlandse mannen kiesrecht.', false], ['Thorbecke was de koning die de grondwet van 1848 schreef.', false]],
    'In een parlementair stelsel kan de Tweede Kamer een minister wegsturen. Na 1848 mochten alleen mannen stemmen die genoeg belasting betaalden; algemeen kiesrecht voor mannen kwam pas in 1917. Thorbecke was een liberale politicus, geen koning; hij schreef een groot deel van de grondwet van 1848.');
  vo3('B.8.5', 'Zet deze stappen naar algemeen kiesrecht in de goede volgorde.', ['Alleen rijke mannen mogen stemmen (1848)', 'Meer mannen krijgen kiesrecht door lagere eisen', 'Alle mannen krijgen kiesrecht (1917)', 'Ook vrouwen krijgen kiesrecht (1919)'],
    'Het kiesrecht werd steeds verder uitgebreid, tot iedereen vanaf 1919 mocht stemmen.');

  // ===== B.9 Wereldoorlogen =====
  n3('B.9.1', 'Welke maatregel nam de Nederlandse overheid in de jaren dertig om werklozen aan het werk te houden?', 'Ze liet werklozen graven en dijken aanleggen in ruil voor steun.',
    [['Ze verhoogde de lonen, zodat mensen meer gingen kopen.', 'De overheid bezuinigde juist; lonen gingen in de crisis omlaag.'], ['Ze schafte de steun af, zodat werklozen zelf werk zochten.', 'Werklozen kregen wel steun, maar moesten daarvoor stempelen en soms werken.'], ['Ze stuurde alle werklozen naar fabrieken in Duitsland.', 'Dat gebeurde pas in de oorlog, onder de Duitse bezetter (de Arbeitseinsatz).']],
    'Bij werkverschaffing deden werklozen zwaar werk, zoals het graven van kanalen en het aanleggen van het Amsterdamse Bos. Zo bleven ze bezig en kregen ze steun.',
    { bron: 'Werklozen moesten in de jaren dertig elke dag stempelen. Zo controleerde de overheid dat ze geen werk hadden.' });
  n3('B.9.2', 'Welk kenmerk van het nationaalsocialisme blijkt uit deze bron?', 'De leider heeft alle macht en iedereen moet hem gehoorzamen.',
    [['De macht ligt bij het volk via vrije verkiezingen.', 'Het nationaalsocialisme schafte vrije verkiezingen juist af.'],
     ['Alle partijen werken samen in een regering.', 'Andere partijen werden juist verboden.'],
     ['De pers mag de regering vrij bekritiseren.', 'De pers werd juist gecontroleerd.']],
    'Het nationaalsocialisme werkte met het leidersbeginsel: één leider, één partij, geen oppositie.',
    { bron: 'Een leus in nazi-Duitsland luidde: “Ein Volk, ein Reich, ein Führer.” Dat betekent: één volk, één rijk, één leider.' });
  n3('B.9.2', 'Waarom kregen fascistische partijen in de jaren dertig steun?', 'Mensen waren boos over de crisis en zochten een sterke leider.',
    [['Ze beloofden meer democratie.', 'Ze wilden juist de democratie afschaffen.'],
     ['De mensen waren tevreden over de regering.', 'Juist ontevredenheid gaf hen steun.'],
     ['Ze werden gesteund door alle andere partijen.', 'Andere partijen waren meestal tegen hen.']],
    'Werkloosheid, armoede en angst voor het communisme maakten mensen gevoelig voor de belofte van orde en een sterke leider.',
    { bron: 'Bij de verkiezingen van juli 1932 werd de partij van Hitler de grootste van Duitsland, met ruim 37 procent van de stemmen.' });
  n3('B.9.3', 'Wat was het doel van de Jodenster die Joden vanaf 1942 moesten dragen?', 'Joden herkenbaar maken en uitsluiten',
    [['Joden beschermen tegen aanvallen', 'De ster maakte hen juist kwetsbaar.'],
     ['Joden een eervol teken geven', 'Het was een teken van vernedering en uitsluiting.'],
     ['Joden laten zien dat ze konden reizen', 'Joden werden juist beperkt in hun reizen.']],
    'De ster was een stap in de vervolging: eerst registratie, dan uitsluiting, dan deportatie naar kampen.',
    { bron: 'Vanaf mei 1942 moesten Joden in Nederland een gele ster met het woord “Jood” op hun kleding dragen. Ze mochten niet meer in parken, zwembaden of op de markt komen.' });
  n3('B.9.3', 'Waarom kwamen in Nederland verhoudingsgewijs zoveel Joden om?', 'De bevolkingsadministratie was goed en het land was vlak en dichtbevolkt.',
    [['Er waren in Nederland geen verzetsmensen.', 'Er was wel verzet, maar het kon niet de meeste Joden redden.'],
     ['Joden konden makkelijk naar Engeland vliegen.', 'Vluchten was juist bijna onmogelijk.'],
     ['De bezetter deed in Nederland niets tegen Joden.', 'De vervolging was in Nederland juist zeer grondig.']],
    'Door de nauwkeurige registratie wist de bezetter wie Joods was. Onderduiken was moeilijk in een vlak, dichtbevolkt land. Ongeveer 102.000 Nederlandse Joden werden vermoord.');
  n3('B.9.4', 'Welk voorbeeld past bij collaboratie?', 'Lid worden van de NSB en Joden aangeven',
    [['Onderduikers verstoppen', 'Dat is verzet.'],
     ['Een illegale krant verspreiden', 'Dat is verzet.'],
     ['Gewoon blijven werken zonder iets te doen', 'Dat noemen we aanpassing.']],
    'Collaboratie is actief samenwerken met de bezetter. Aanpassing is gewoon doorleven. Verzet is je actief verzetten.',
    { bron: 'Tijdens de bezetting had de NSB op haar hoogtepunt ongeveer 100.000 leden.' });
  n3('B.9.4', 'Waarom hadden mensen in het westen van Nederland in de winter van 1944-1945 zo’n honger?', 'De bezetter liet geen voedsel meer toe naar het westen en het was een strenge winter.',
    [['De boeren in het westen weigerden voedsel te verkopen.', 'Het probleem was de Duitse blokkade en de kou.'],
     ['Het zuiden was nog bezet en stuurde geen voedsel.', 'Het zuiden was toen al bevrijd.'],
     ['Er waren in die tijd geen treinen in Nederland.', 'Er waren wel treinen, maar het spoor lag stil door een staking.']],
    'Na de spoorwegstaking van september 1944 blokkeerde de bezetter de voedselaanvoer. Samen met de kou leidde dat tot de Hongerwinter, met ongeveer 20.000 doden.',
    { bron: 'In september 1944 legden de spoorwegarbeiders op verzoek van de regering in Londen het werk neer. De bezetter stopte daarna het vervoer van voedsel naar het westen.' });
  twee('B.9.4', 'de bezetting', 'Na mei 1940 werd Nederland bestuurd door een Duitse rijkscommissaris.', true, 'Arthur Seyss-Inquart werd rijkscommissaris.',
    'Koningin Wilhelmina vluchtte in mei 1940 naar Londen.', true, 'van daaruit sprak ze het volk toe via Radio Oranje.');
  jo3('B.9.1', [['De crisis begon met de beurskrach in Amsterdam in 1929.', false], ['In de jaren dertig daalde de werkloosheid in Nederland sterk.', false], ['Werkverschaffing betekende werken in ruil voor een uitkering.', true]],
    'De crisis begon met de beurskrach in New York in 1929. In de jaren dertig steeg de werkloosheid in Nederland juist sterk. Bij werkverschaffing werkten werklozen in ruil voor een uitkering.');
  vo3('B.9.2', 'Zet deze gebeurtenissen in de goede volgorde.', ['Mussolini komt aan de macht in Italië', 'Hitler wordt rijkskanselier', 'Duitsland valt Polen binnen', 'Duitsland valt Nederland binnen'],
    '1922, 1933, september 1939, mei 1940.');

  // ===== B.10 Televisie en computer =====
  n3('B.10.1', 'Waarom erkende Nederland pas in 1949 de onafhankelijkheid van Indonesië?', 'Nederland probeerde eerst met militaire acties het gezag te herstellen.',
    [['Indonesië wilde zelf nog niet onafhankelijk zijn.', 'De nationalisten riepen al in 1945 de onafhankelijkheid uit.'],
     ['Japan hield Indonesië tot 1949 bezet.', 'Japan capituleerde al in augustus 1945.'],
     ['De Verenigde Naties waren tegen onafhankelijkheid.', 'De VS en de VN zetten Nederland juist onder druk.']],
    'Sukarno riep op 17 augustus 1945 de onafhankelijkheid uit. Nederland voerde twee grote militaire acties. Onder internationale druk volgde de overdracht in december 1949.',
    { bron: 'Op 17 augustus 1945 las Sukarno in Jakarta de onafhankelijkheidsverklaring van Indonesië voor. Twee dagen eerder had Japan zich overgegeven.' });
  n3('B.10.1', 'Waarom verhuisden rond 1975 veel Surinamers naar Nederland?', 'Ze twijfelden aan de toekomst en wilden de Nederlandse nationaliteit houden.',
    [['De Nederlandse regering verplichtte hen om te verhuizen.', 'Niemand werd verplicht; mensen kozen zelf.'], ['In Suriname was in 1975 een oorlog met Nederland uitgebroken.', 'Er was geen oorlog; de onafhankelijkheid ging in overleg.'], ['Suriname was rijker geworden en had te weinig werk voor iedereen.', 'Mensen vertrokken juist uit onzekerheid over werk en toekomst.']],
    'Voor de onafhankelijkheid hadden Surinamers de Nederlandse nationaliteit. Veel mensen twijfelden aan de toekomst van het nieuwe land en kozen voor Nederland. Rond 1975 kwamen er tienduizenden.',
    { bron: 'Op 25 november 1975 werd in Paramaribo de Surinaamse vlag gehesen. Johan Ferrier werd de eerste president.' });
  n3('B.10.2', 'Wat laat de bouw van de Berlijnse Muur in 1961 zien over de Koude Oorlog?', 'De tegenstelling tussen Oost en West werd letterlijk zichtbaar.',
    [['Oost en West werkten steeds beter samen.', 'De Muur scheidde juist Oost en West.'],
     ['Oost-Duitsland wilde West-Berlijners beschermen.', 'De Muur moest vooral Oost-Duitsers tegenhouden.'],
     ['De Koude Oorlog was in 1961 voorbij.', 'Die liep door tot ongeveer 1989-1991.']],
    'Veel Oost-Duitsers vluchtten via Berlijn naar het westen. De DDR bouwde de Muur om dat te stoppen. Hij werd het symbool van de Koude Oorlog.',
    { bron: 'Tussen 1949 en 1961 vluchtten ongeveer 2,7 miljoen mensen uit Oost-Duitsland naar het westen. In de nacht van 13 augustus 1961 werd de grens in Berlijn met prikkeldraad afgesloten.' });
  n3('B.10.2', 'Waarom wordt de Koude Oorlog “koud” genoemd?', 'De VS en de Sovjet-Unie vochten niet rechtstreeks met elkaar.',
    [['De oorlog speelde zich vooral in de winter af.', 'Koud verwijst niet naar het weer.'],
     ['Er werden alleen wapens gebruikt in Siberië.', 'Er vielen geen gevechten tussen de grootmachten zelf.'],
     ['Er waren nergens oorlogen in die tijd.', 'Er waren wel oorlogen, zoals in Korea en Vietnam, maar niet rechtstreeks tussen de twee.']],
    'De grootmachten dreigden met kernwapens en streden via wapenwedloop, propaganda en oorlogen in andere landen.');
  n3('B.10.3', 'Wat bedoelen we met de verzuiling?', 'De samenleving was verdeeld in groepen met eigen scholen, kranten en partijen.',
    [['Er werden veel nieuwe kerken met zuilen gebouwd.', 'De naam is beeldspraak: elke groep vormde een zuil van de samenleving.'], ['Na 1960 werd godsdienst in Nederland verboden.', 'Godsdienst werd nooit verboden; de zuilen werden wel minder belangrijk.'], ['Alle partijen werkten samen in één grote partij.', 'Elke zuil had juist een eigen partij.']],
    'Katholieken, protestanten, socialisten en liberalen hadden elk hun eigen zuil: van school tot omroep en voetbalclub. Na 1960 nam dat af: ontzuiling.',
    { bron: 'Een katholiek gezin in 1955 las De Volkskrant, luisterde naar de KRO, stemde op de KVP en stuurde de kinderen naar een katholieke school.' });
  n3('B.10.3', 'Wat was een gevolg van de komst van gastarbeiders in de jaren zestig en zeventig?', 'Nederland werd een samenleving met meer culturen.',
    [['Er kwam minder werk in fabrieken.', 'Gastarbeiders kwamen juist omdat er veel werk was.'],
     ['Alle gastarbeiders gingen meteen terug.', 'Veel gastarbeiders bleven en lieten hun gezin overkomen.'],
     ['Nederland werd een land waar maar één godsdienst was.', 'Er kwamen juist meer godsdiensten bij, zoals de islam.']],
    'Arbeiders uit onder andere Italië, Spanje, Turkije en Marokko kwamen werken in de industrie. Velen bleven, en hun families kwamen later ook.',
    { bron: 'In 1964 sloot Nederland een afspraak met Turkije over het werven van arbeiders, en in 1969 met Marokko.' });
  n3('B.10.3', 'Welk doel had de Europese Economische Gemeenschap (EEG) van 1957?', 'Vrije handel tussen de lidstaten',
    [['Eén Europees leger', 'Een gezamenlijk leger was niet het doel.'],
     ['Eén Europese koning', 'Daar was nooit sprake van.'],
     ['Samen de Koude Oorlog winnen met wapens', 'Het ging om economische samenwerking.']],
    'De EEG wilde een gemeenschappelijke markt zonder invoerrechten tussen de zes lidstaten, onder wie Nederland.',
    { bron: 'In 1957 tekenden Nederland, België, Luxemburg, Frankrijk, West-Duitsland en Italië het Verdrag van Rome.' });
  twee('B.10.2', 'de Koude Oorlog', 'Het Warschaupact was een bondgenootschap van West-Europese landen.', false, 'het Warschaupact was het bondgenootschap van de Sovjet-Unie en Oost-Europese landen.',
    'De NAVO werd in 1949 opgericht door de VS en West-Europese landen.', true, 'Nederland was een van de oprichters.');
  jo3('B.10.3', [['In de jaren zestig protesteerden in Nederland veel jongeren tegen oude gewoonten.', true], ['In de jaren zestig kwamen er in Nederland minder televisies.', false], ['De pil gaf vrouwen meer zeggenschap over het krijgen van kinderen.', true]],
    'In de jaren zestig kwam er juist in bijna elk huis een televisie.');
  vo3('B.10.2', 'Zet deze gebeurtenissen uit de Koude Oorlog in de goede volgorde.', ['De oprichting van de NAVO', 'De bouw van de Berlijnse Muur', 'De Cubacrisis', 'De val van de Berlijnse Muur'],
    '1949, 1961, 1962, 1989.');

  // ===== Aanvulling tijdvak 1, 2, 4, 6 en vaardigheden =====
  n3('B.1.2', 'Wat kun je uit deze vondst afleiden?', 'De mensen hielden vee en woonden op een vaste plek.',
    [['De mensen trokken elke week verder.', 'Een vaste stal en potten om voorraad te bewaren passen bij een vaste woonplaats.'],
     ['De mensen leefden alleen van de jacht.', 'Er zijn juist resten van vee en graan gevonden.'],
     ['De mensen woonden in een stad met stenen huizen.', 'Het gaat om een boerderij, geen stad.']],
    'Een huis met een stal voor vee laat zien dat de mensen boer waren en op een vaste plek woonden.',
    { bron: 'Archeologen vonden bij Elp in Drenthe resten van lange boerderijen uit de bronstijd. In een deel woonden de mensen, in het andere deel stond het vee.' });
  n3('B.1.2', 'Waarom werden er in de tijd van de eerste boeren meer potten gemaakt?', 'Om voedsel zoals graan te bewaren',
    [['Om er water mee te halen voor de jacht', 'Jagers trokken rond en namen weinig mee.'],
     ['Om er geld in te sparen', 'Er was toen nog geen geld.'],
     ['Om ze te verkopen aan de Romeinen', 'De Romeinen kwamen pas duizenden jaren later.']],
    'Boeren hadden voorraden die ze moesten bewaren. Aardewerk was daar handig voor, maar te zwaar en breekbaar om steeds mee te nemen.');
  jo3('B.1.2', [['Boeren konden een voorraad voedsel aanleggen.', true], ['De eerste boeren in Nederland woonden in steden.', false], ['Door de landbouw kon de bevolking groeien.', true]],
    'De eerste boeren woonden in kleine dorpjes met boerderijen, steden kwamen veel later. Met landbouw kon je een voorraad aanleggen, en daardoor kon de bevolking groeien.');
  twee('B.1.1', 'jagers-verzamelaars', 'Jagers-verzamelaars woonden in grote, stenen huizen op een vaste plek.', false, 'ze trokken rond achter het wild en de seizoenen aan en woonden in hutten of tenten.',
    'Jagers-verzamelaars kenden al het schrift.', false, 'het schrift ontstond pas veel later, rond 3000 v.C. in Mesopotamië.');
  n3('B.2.3', 'Wat was een gevolg van deze afspraak op langere termijn?', 'Het christendom groeide en werd rond 380 de staatsgodsdienst.',
    [['De christenen werden daarna harder vervolgd.', 'De vervolgingen hielden juist op.'], ['Alle andere godsdiensten werden meteen verboden.', 'In 313 mocht juist iedereen zijn eigen godsdienst volgen.'], ['Constantijn maakte Milaan de nieuwe hoofdstad.', 'Constantijn stichtte later Constantinopel als nieuwe hoofdstad, niet Milaan.']],
    'Na 313 hoefden christenen zich niet meer te verbergen. Het christendom groeide snel en werd rond 380 de staatsgodsdienst van het Romeinse Rijk.',
    { bron: 'In 313 maakten de keizers Constantijn en Licinius in Milaan een afspraak. Iedereen in het rijk mocht vrij zijn eigen godsdienst volgen, ook de christenen.' });
  n3('B.4.1', 'Welke stad was een Hanzestad?', 'Zutphen',
    [['Amsterdam', 'Amsterdam was een grote handelsstad, maar geen lid van de Hanze; het werd juist een concurrent.'], ['Leiden', 'Leiden was een lakenstad in Holland, geen Hanzestad.'], ['Middelburg', 'Middelburg was een Zeeuwse handelsstad, maar geen lid van de Hanze.']],
    'Hanzesteden in Nederland lagen vooral aan de IJssel en de Zuiderzee, zoals Deventer, Zutphen, Kampen en Zwolle.');
  n3('B.6.2', 'Wat laat het onderwerp van dit schilderij zien over de Republiek?', 'Rijke burgers lieten zich vastleggen als belangrijke mensen.',
    [['Alleen koningen lieten zich schilderen.', 'In de Republiek lieten juist burgers zich schilderen.'],
     ['Schilders mochten alleen kerken schilderen.', 'Na de Reformatie maakten schilders juist veel ander werk.'],
     ['Iedereen in de Republiek was rijk.', 'Er was ook veel armoede; rijke burgers kochten de kunst.']],
    'In de Republiek waren burgers de opdrachtgevers. Ze lieten groepsportretten, portretten en hun huizen schilderen.',
    { bron: 'Rembrandt schilderde in 1642 De Nachtwacht. Het is een groepsportret van een schutterij: gewapende burgers uit Amsterdam die het schilderij samen betaalden.' });
  n3('A.5', 'Welke uitspraak beschrijft continuïteit in de Nederlandse geschiedenis?', 'Handel en scheepvaart zijn al eeuwen belangrijk voor Nederland.',
    [['In 1940 werd Nederland bezet.', 'Dat is een gebeurtenis, geen continuïteit.'],
     ['Sinds 1919 mogen vrouwen stemmen.', 'Dat is een verandering.'],
     ['In 1848 kwam er een nieuwe grondwet.', 'Dat is een verandering.']],
    'Continuïteit gaat over wat hetzelfde blijft. Van de Hanze en de VOC tot de haven van Rotterdam: handel bleef belangrijk.');
  n3('A.3', 'Welke bron past bij de tijd van televisie en computer?', 'Een foto van de eerste mens op de maan',
    [['Een kaart van de VOC-reis naar Batavia', 'Dat hoort bij de tijd van regenten en vorsten.'],
     ['Een affiche over de mobilisatie van 1939', 'Dat hoort bij de tijd van wereldoorlogen.'],
     ['Een prent van de eerste trein uit 1839', 'Dat hoort bij de tijd van burgers en stoommachines.']],
    'De maanlanding was in 1969. De tijd van televisie en computer begint in 1950.');
  n3('A.2', 'Hoeveel eeuwen zitten er tussen de kroning van Karel de Grote (800) en de Bataafse Revolutie (1795)?', 'Ongeveer tien eeuwen',
    [['Ongeveer acht eeuwen', 'Dat is te weinig: 1795 − 800 is bijna 1000 jaar.'],
     ['Ongeveer twaalf eeuwen', 'Dat is te veel.'],
     ['Ongeveer vijf eeuwen', 'Dat is maar de helft.']],
    '1795 − 800 = 995 jaar, dus ongeveer tien eeuwen.');
  n3('A.1', 'Waarvoor is deze bron het meest bruikbaar?', 'Om te weten hoe de schrijver over de koningin dacht',
    [['Om te weten wat de koningin zelf vond', 'De bron is van een bewonderaar, niet van de koningin.'],
     ['Om precies te weten hoeveel mensen er die dag waren', 'Een lofzang geeft geen nauwkeurige getallen.'],
     ['Om te weten hoe het weer was in 1898', 'Daar gaat de bron niet over.']],
    'Een lofzang is gekleurd. Hij is vooral bruikbaar om de gevoelens van de maker te leren kennen.',
    { bron: 'Een verzonnen voorbeeld (1898). Een gedicht bij de inhuldiging van koningin Wilhelmina: “Ons aller hart klopt voor U, Koningin. Nooit was een vorstin zo geliefd.”' });

  // ===== Aanvulling met bronnen (deel 4) =====
  n3('B.7.4', 'Welk idee uit de Franse Revolutie zie je in deze bron?', 'Gelijke rechten voor alle burgers',
    [['De koning krijgt zijn macht van God', 'Dat is een idee van het absolutisme, waar de revolutie tegen was.'],
     ['Alleen de adel mag stemmen', 'De revolutie keerde zich juist tegen de voorrechten van de adel.'],
     ['De kerk bepaalt de wetten van het land', 'De revolutie wilde de macht van de kerk juist beperken.']],
    'De revolutionairen wilden een einde aan de voorrechten van adel en geestelijkheid. Iedereen moest voor de wet gelijk zijn.',
    { bron: 'Vrij vertaald uit de Verklaring van de Rechten van de Mens en de Burger (1789). Artikel 1: “De mensen worden vrij en gelijk in rechten geboren en blijven dat.”' });
  n3('B.7.1', 'Waarom was het eiland Curaçao belangrijk voor de WIC?', 'Het was een doorvoerhaven in de slavenhandel.',
    [['Er groeiden de meeste specerijen.', 'Specerijen kwamen uit Azië, het gebied van de VOC.'],
     ['Er woonde de stadhouder.', 'De stadhouder woonde in de Republiek.'],
     ['Er werd het meeste goud gevonden.', 'Curaçao was niet bekend om goud.']],
    'Vanaf Curaçao verkocht de WIC tot slaaf gemaakte Afrikanen door aan Spaanse koloniën in Amerika.',
    { bron: 'In de 17e eeuw kwamen veel slavenschepen van de WIC eerst naar Curaçao. Van daaruit werden de mensen verkocht aan plantages in Spaans-Amerika.' });
  n3('B.8.3', 'Wat laat deze bron zien over de gevolgen van de industrialisatie?', 'Arbeiders woonden in slechte, volle woningen.',
    [['Arbeiders woonden ruim en gezond.', 'De bron beschrijft juist kleine, vochtige woningen.'],
     ['De steden werden kleiner.', 'Steden groeiden juist snel door de trek naar de fabrieken.'],
     ['Alle arbeiders kregen een tuin.', 'De bron noemt kelders en kleine kamers, geen tuinen.']],
    'In de groeiende steden werden snel goedkope woningen gebouwd. Pas met de Woningwet van 1901 kwamen er regels voor gezonde huizen.',
    { bron: 'Een verzonnen voorbeeld, naar verslagen van artsen rond 1870: “In één vochtige kelderwoning van een paar meter breed woont een gezin van acht personen. Er is geen wc en geen schoon water.”' });
  n3('B.8.4', 'Waarom werd in 1901 de Woningwet ingevoerd?', 'Veel arbeiders woonden in ongezonde huizen.',
    [['Er waren te veel lege huizen.', 'Er was juist een groot tekort aan goede woningen.'],
     ['De koning wilde een nieuw paleis.', 'De wet ging over woningen voor gewone mensen.'],
     ['Huizen moesten duurder worden.', 'Het doel was betere, betaalbare huizen.']],
    'Door de Woningwet mochten gemeenten slechte woningen afkeuren en konden woningcorporaties goedkope, gezonde huizen bouwen.',
    { bron: 'In 1901 nam het parlement de Woningwet aan. Gemeenten kregen het recht om onbewoonbare woningen af te keuren en regels te stellen voor nieuwe huizen.' });
  n3('B.9.4', 'Wat laat deze bron zien over de houding van veel Nederlanders in 1940?', 'Veel mensen pasten zich in het begin aan.',
    [['Iedereen ging meteen in het verzet.', 'Het verzet was in het begin klein.'],
     ['Iedereen werd lid van de NSB.', 'De NSB had maar een klein deel van de bevolking als lid.'],
     ['Nederlanders vluchtten massaal naar Engeland.', 'Maar weinig mensen konden of wilden vluchten.']],
    'De meeste mensen probeerden gewoon door te leven. Verzet en collaboratie waren in het begin kleine groepen.',
    { bron: 'In oktober 1940 moesten ambtenaren een verklaring tekenen dat ze geen Jood waren. Bijna alle ambtenaren tekenden.' });
  n3('B.9.4', 'Waarom is de Februaristaking van 1941 bijzonder?', 'Het was een openlijk protest tegen de Jodenvervolging.',
    [['Het was een staking voor hogere lonen.', 'Het ging niet om loon, maar om de razzia’s op Joden.'],
     ['Het was het begin van de Tweede Wereldoorlog.', 'De oorlog was al in 1939 begonnen.'],
     ['De bezetter steunde de staking.', 'De bezetter sloeg de staking hard neer.']],
    'Na razzia’s in Amsterdam legden duizenden mensen het werk neer. Het was een van de weinige massale protesten tegen de Jodenvervolging in bezet Europa.',
    { bron: 'Op 25 en 26 februari 1941 legden tienduizenden mensen in en rond Amsterdam het werk neer. Kort daarvoor waren honderden Joodse mannen opgepakt en weggevoerd.' });
  n3('B.10.2', 'Waarom was de Cubacrisis van 1962 zo gevaarlijk?', 'De VS en de Sovjet-Unie stonden op het randje van een kernoorlog.',
    [['Cuba wilde de VS binnenvallen.', 'Het ging om raketten van de Sovjet-Unie op Cuba, niet om een Cubaanse inval.'],
     ['Er dreigde een burgeroorlog in Europa.', 'De crisis speelde zich af rond Cuba.'],
     ['De VN wilden Cuba opheffen.', 'Dat speelde niet.']],
    'De Sovjet-Unie plaatste kernraketten op Cuba, vlak bij de VS. Na dertien spannende dagen werden ze weggehaald.',
    { bron: 'In oktober 1962 ontdekten Amerikaanse spionagevliegtuigen lanceerplaatsen voor raketten van de Sovjet-Unie op Cuba. President Kennedy liet de zee rond Cuba blokkeren.' });
  n3('B.10.3', 'Welke ontwikkeling hielp mee aan de verandering in deze bron, al staat die er niet in?', 'De pil en meer onderwijs voor meisjes.',
    [['Mannen gingen minder werken, zodat er banen vrijkwamen.', 'Mannen bleven werken; er kwamen vooral banen bij in de dienstensector.'], ['Vrouwen kregen in deze tijd voor het eerst kiesrecht.', 'Vrouwen hadden al sinds 1919 kiesrecht.'], ['Getrouwde vrouwen moesten volgens de wet gaan werken.', 'Er kwam geen werkplicht; de wet die vrouwen ontsloeg bij hun huwelijk verdween juist (1957).']],
    'Met de pil konden vrouwen zelf bepalen wanneer ze kinderen kregen. Meisjes gingen langer naar school. In 1957 verdween het ontslag van ambtenaressen bij hun huwelijk. Zo gingen meer vrouwen buitenshuis werken.',
    { bron: 'In 1960 had maar een klein deel van de getrouwde vrouwen in Nederland betaald werk. Rond 2000 werkte het grootste deel van de vrouwen buitenshuis.' });
  n3('A.4', 'Welke oorzaak van de Franse Revolutie past het best bij deze bron?', 'De lasten en rechten waren ongelijk verdeeld over de standen.',
    [['De koning wilde de voorrechten van de adel afschaffen.', 'De bron gaat over de ongelijke verdeling. De koning probeerde de adel wel belasting te laten betalen, maar de adel hield dat tegen.'], ['Frankrijk had een volle schatkist en lage belastingen.', 'De schatkist was juist leeg, en daarom wilde de koning meer belasting.'], ['De adel betaalde de meeste belasting.', 'De adel betaalde juist bijna geen belasting; de derde stand droeg de lasten.']],
    'De derde stand was veruit de grootste groep, maar adel en geestelijkheid hadden voorrechten en betaalden weinig belasting. Die ongelijkheid, een lege schatkist en duur brood zorgden voor woede.', { bron: 'Rond 1789 hoorde ongeveer 98 procent van de Fransen bij de derde stand. De adel en de geestelijkheid hadden veel voorrechten.' });
  n3('A.1', 'Waarom moet je voorzichtig zijn met deze bron?', 'De maker had er belang bij de VOC gunstig af te schilderen.',
    [['De bron is van na de tijd van de VOC.', 'De bron komt juist uit de tijd zelf.'],
     ['De bron is te kort.', 'De lengte is het probleem niet; het standpunt van de maker wel.'],
     ['De bron is in het Latijn geschreven.', 'Daar gaat het hier niet om.']],
    'Een verslag aan de eigen bazen is vaak gekleurd. De schrijver wil laten zien dat hij goed werk doet.',
    { bron: 'Een verzonnen voorbeeld (1625). Een VOC-gouverneur schrijft aan de Heren XVII: “Alles gaat hier uitstekend. De bewoners zijn tevreden en de handel loopt beter dan ooit.”' });
  n3('A.5', 'Wat is de beste verklaring voor de verandering in deze tabel?', 'Door machines en kunstmest waren er minder boeren nodig.',
    [['Er was steeds minder voedsel nodig in Nederland.', 'De bevolking groeide juist, dus er was meer voedsel nodig.'], ['De meeste boeren gingen in de visserij werken.', 'Ze gingen vooral in fabrieken en diensten werken.'], ['Bijna alle landbouwgrond werd na 1950 bebouwd.', 'Er is nog steeds veel landbouwgrond; er zijn alleen minder boeren nodig.']],
    'Door machines, kunstmest en schaalvergroting zijn er steeds minder boeren nodig. De meeste mensen werken nu in diensten.',
    { tabel: { kop: ['Jaar', 'Deel van de werkenden in de landbouw'], rijen: [['1850', 'ongeveer 45%'], ['1900', 'ongeveer 30%'], ['1950', 'ongeveer 20%'], ['2000', 'ongeveer 3%']] } });
  n3('B.2.1', 'Welk Grieks idee zie je in deze bron?', 'Het bestuur hoort in handen van veel burgers te liggen.',
    [['Eén koning moet alles beslissen.', 'De bron zegt juist dat velen besturen.'],
     ['Alleen priesters mogen besturen.', 'Daar zegt de bron niets over.'],
     ['De Romeinse keizer moet het laatste woord hebben.', 'De bron gaat over Athene, niet over Rome.']],
    'Dit is het idee van democratie. In Athene vergaderden de burgers zelf in de volksvergadering.',
    { bron: 'Vrij weergegeven naar een toespraak van Pericles (431 v.C.), zoals Thucydides die opschreef: Ons bestuur ligt in handen van de velen, niet van enkelen. Daarom heet het een democratie.' });

  // ===== Andere vraagvormen op niveau 1 en 2 (bij oefenen nooit drie meerkeuzevragen achter elkaar) =====
  const joN = (ld, niv, stellingen, uitleg, extra) => V.push(Object.assign({ soort: 'jo', ld, niv, v: JO, stellingen, uitleg }, extra || {}));
  const voN = (ld, niv, v, items, uitleg, extra) => V.push(Object.assign({ soort: 'volgorde', ld, niv, v, items, uitleg }, extra || {}));
  joN('A.1', 'b', [['Een dagboek uit de oorlog is een bron uit de tijd zelf.', true], ['Een film uit 2020 over de oorlog is een primaire bron over 1943.', false], ['Een foto kan ook een historische bron zijn.', true]],
    'Een primaire bron komt uit de tijd waar het over gaat. Een film van nu is een secundaire bron.',
    { bron: 'Een leerling verzamelt materiaal over Amsterdam in 1943: het dagboek van een onderduiker, een speelfilm uit 2020 en een foto van een razzia.' });
  joN('A.1', 't', [['Deze bron laat zien wat de schrijver vond.', true], ['Deze bron is volledig betrouwbaar, want hij komt uit de tijd zelf.', false], ['Een bron van de andere partij kan helpen om dit te vergelijken.', true]],
    'Een bron uit de tijd zelf kan gekleurd zijn. Vergelijk met bronnen van andere partijen.',
    { bron: 'Een verzonnen voorbeeld (1568). Een Spaanse ambtenaar schrijft: “De opstandelingen zijn rovers die alleen maar uit zijn op buit.”' });
  joN('A.1', 't', [['Een propagandaposter is bruikbaar om te onderzoeken wat een regering wilde dat mensen dachten.', true], ['Een bron is onbruikbaar als hij gekleurd is.', false], ['Een dagboek laat vooral de kijk van één persoon zien.', true]],
    'Ook een gekleurde bron is bruikbaar, als je weet wat je ermee wilt onderzoeken.');
  voN('A.2', 'b', 'Zet deze jaartallen in de goede volgorde, van vroeg naar laat.', ['500 v.C.', '50 v.C.', '50 n.C.', '500 n.C.'],
    'Vóór Christus tel je terug: 500 v.C. is eerder dan 50 v.C.',
    { bron: 'Op een tijdbalk staat het jaar 0 in het midden. Links staan de jaren vóór Christus, rechts de jaren na Christus.' });
  joN('A.2', 'b', [['De Vrede van Münster (1648) werd in de zeventiende eeuw gesloten.', true], ['Wie in 1799 leefde, leefde in de negentiende eeuw.', false], ['De jaren zestig van de 20e eeuw zijn de jaren 1860-1869.', false]],
    '1648 valt in de 17e eeuw (1601 tot en met 1700). 1799 valt nog in de 18e eeuw. De jaren zestig van de 20e eeuw zijn 1960-1969.');
  joN('A.3', 'b', [['De Gouden Eeuw valt in de tijd van regenten en vorsten.', true], ['De Tweede Wereldoorlog valt in de tijd van burgers en stoommachines.', false], ['Karel de Grote leefde in de tijd van monniken en ridders.', true]],
    'De Tweede Wereldoorlog valt in de tijd van wereldoorlogen (1900-1950).',
    { bron: 'Tijdvakken: 7 Regenten en vorsten (1600-1700), 8 Pruiken en revoluties (1700-1800), 9 Burgers en stoommachines (1800-1900), 10 Wereldoorlogen (1900-1950).' });
  voN('A.3', 't', 'Zet deze traditionele perioden in de goede volgorde.', ['prehistorie', 'oudheid', 'middeleeuwen', 'nieuwe tijd', 'nieuwste tijd'],
    'De prehistorie loopt tot ongeveer 3000 v.C., de oudheid tot 500 en de middeleeuwen tot 1500. Dan volgen de nieuwe tijd tot 1800 en de nieuwste tijd.');
  joN('A.4', 't', [['De industriële revolutie begon pas na de Tweede Wereldoorlog.', false], ['Kinderarbeid in fabrieken was een gevolg van de industrialisatie.', true], ['Een aanleiding is altijd de belangrijkste oorzaak van een gebeurtenis.', false]],
    'De industriële revolutie begon in de 18e eeuw in Engeland, met onder meer de stoommachine. Kinderarbeid in fabrieken was een gevolg ervan. Een aanleiding is vaak een klein voorval; de belangrijkste oorzaken liggen dieper.');
  voN('A.4', 't', 'Zet deze gebeurtenissen in een logische keten van oorzaak naar gevolg.', ['De beurs in New York stort in (1929).', 'Beleggers en banken verliezen veel geld.', 'Bedrijven krijgen geen krediet meer en ontslaan mensen.', 'Er ontstaat armoede en onvrede.'],
    'Door de beurskrach verloren beleggers en banken hun geld. Banken leenden daarna nauwelijks nog aan bedrijven, die mensen ontsloegen. Zo ontstonden armoede en onvrede: de crisis van de jaren dertig.',
    { bron: 'In oktober 1929 daalden de koersen op de beurs van New York heel snel. Daarna volgde een crisis die jarenlang duurde.' });
  joN('A.5', 't', [['Dat mensen in de middeleeuwen en nu brood eten, is een voorbeeld van continuïteit.', true], ['De komst van de auto is een voorbeeld van continuïteit.', false], ['Vergelijken met nu helpt om verandering te zien.', true]],
    'Continuïteit: iets blijft hetzelfde. De auto veranderde het vervoer: dat is verandering.');
  joN('A.5', 't', [['Het algemeen kiesrecht is sinds 1919 een blijvende verandering.', true], ['In 1850 mochten alle volwassenen in Nederland stemmen.', false], ['Sommige dingen veranderen snel, andere heel langzaam.', true]],
    'In 1850 mochten alleen rijke mannen stemmen (censuskiesrecht).',
    { tabel: { kop: ['Jaar', 'Wie mocht stemmen?'], rijen: [['1850', 'alleen mannen die genoeg belasting betaalden'], ['1917', 'alle mannen'], ['1919', 'alle mannen en vrouwen']] } });
  joN('B.1.1', 't', [['Jagers-verzamelaars trokken rond omdat ze voedsel volgden.', true], ['Jagers-verzamelaars woonden in steden met stenen huizen.', false], ['Ze gebruikten werktuigen van steen, bot en hout.', true]],
    'Jagers-verzamelaars woonden in tijdelijke kampen. Steden ontstonden pas na de landbouw.');
  joN('B.1.2', 't', [['Door de landbouw gingen mensen op één plek wonen.', true], ['De eerste boeren hielden ook vee, zoals koeien en schapen.', true], ['Door de landbouw trokken mensen juist vaker rond.', false]],
    'Wie akkers heeft, moet in de buurt blijven. Zo ontstonden vaste woonplaatsen.',
    { bron: 'In Drenthe liggen ruim vijftig hunebedden. Ze zijn ongeveer 5000 jaar oud. Er zijn potten, bijlen en botten in gevonden.' });
  joN('B.2.1', 'b', [['De Romeinen bedachten de Olympische Spelen.', false], ['De Romeinen bouwden wegen en aquaducten.', true], ['De Grieken bouwden de limes langs de Rijn.', false]],
    'De limes was de grens van het Romeinse Rijk. De Olympische Spelen komen van de Grieken.');
  joN('B.2.2', 't', [['Langs de limes stonden Romeinse forten.', true], ['De Germanen ten noorden van de Rijn namen soms Romeinse spullen over.', true], ['De limes liep door Friesland.', false]],
    'De limes liep in Nederland langs de Rijn. Friesland lag erbuiten.',
    { bron: 'Bij opgravingen bij Romeinse forten langs de Rijn zijn munten, aardewerk en sieraden gevonden. Ook in Germaanse dorpen in het noorden vond men Romeinse munten.' });
  joN('B.2.3', 't', [['Christenen werden in het Romeinse Rijk nooit vervolgd.', false], ['Keizer Constantijn stond het christendom toe.', true], ['Het christendom ontstond in Rome.', false]],
    'In het begin werden christenen soms vervolgd. Keizer Constantijn stond het christendom toe. Het christendom ontstond in Palestina; later werd Rome een belangrijk centrum.');
  voN('B.2.3', 'v', 'Zet deze gebeurtenissen over het christendom in de goede volgorde.', ['Jezus wordt geboren in Palestina.', 'Christenen worden vervolgd door Romeinse keizers.', 'Constantijn staat het christendom toe (313).', 'Het christendom wordt de staatsgodsdienst van het Romeinse Rijk.'],
    'Van vervolgde groep naar toegestaan geloof (313) en daarna de enige officiële godsdienst.');
  joN('B.3.4', 't', [['In het hofstelsel was een domein bijna helemaal zelfvoorzienend.', true], ['Een horige mocht zonder toestemming van de heer verhuizen.', false], ['In het leenstelsel kreeg een vazal land in ruil voor trouw.', true]],
    'Horigen waren aan het land van de heer gebonden.');
  joN('B.3.1', 't', [['Willibrord was een missionaris die het christendom bracht in de Nederlanden.', true], ['Willibrord werd bisschop van Utrecht.', true], ['Willibrord kwam uit Rome naar de Nederlanden om de islam te verspreiden.', false]],
    'Willibrord kwam uit Engeland (Northumbrië) en bracht het christendom.');
  joN('B.4.1', 't', [['De Hanze was een samenwerking van handelssteden.', true], ['Door handel groeiden steden in de late middeleeuwen.', true], ['De Hanze was een leger van ridders.', false]],
    'Hanzesteden zoals Deventer en Kampen werkten samen om veilig te kunnen handelen.');
  joN('B.4.2', 't', [['Steden kregen stadsrechten van een vorst of heer.', true], ['Met stadsrechten mocht een stad bijvoorbeeld markt houden en muren bouwen.', true], ['Floris V gaf geen enkele stad stadsrechten.', false]],
    'Graaf Floris V gaf stadsrechten aan verschillende steden in Holland, zoals Medemblik (1289).');
  joN('B.5.1', 't', [['Europeanen zochten een zeeroute naar Azië voor specerijen.', true], ['Vasco da Gama vond een zeeroute om Afrika heen naar India.', true], ['De ontdekkingsreizen begonnen omdat er in Europa geen schepen waren.', false]],
    'Betere schepen en kompassen maakten de reizen juist mogelijk.');
  joN('B.6.1', 't', [['De VOC had haar belangrijkste handelspost in Brazilië.', false], ['Iedere Nederlandse koopman mocht vrij handelen met Azië.', false], ['De VOC was een Nederlandse handelscompagnie, opgericht in 1602.', true]],
    'De VOC (1602) had haar hoofdpost in Batavia, haalde vooral specerijen uit Azië en had het alleenrecht op die handel voor de Republiek. Handel met Amerika en West-Afrika was voor de WIC.',
    { bron: 'In 1602 kreeg de VOC van de Staten-Generaal het octrooi: alleen de VOC mocht vanuit de Republiek handelen ten oosten van Kaap de Goede Hoop.' });
  joN('B.6.3', 't', [['In de Republiek had de stadhouder net zoveel macht als een koning.', false], ['De Staten-Generaal bestond uit afgevaardigden van de gewesten.', true], ['Frankrijk werd in de 17e eeuw net zo bestuurd als de Republiek.', false]],
    'Frankrijk had een absolute koning. De Republiek werd bestuurd door regenten en de gewesten; de stadhouder had minder macht dan een koning.');
  joN('B.7.1', 't', [['Nederlanders deden mee aan de trans-Atlantische slavenhandel.', true], ['Tot slaaf gemaakte mensen werkten in Suriname vooral in fabrieken in de stad.', false], ['Na de afschaffing in 1863 waren alle tot slaaf gemaakte mensen in Suriname meteen helemaal vrij.', false]],
    'Nederlanders deden mee aan de trans-Atlantische slavenhandel. Tot slaaf gemaakte mensen werkten vooral op plantages. De slavernij werd in 1863 afgeschaft; daarna moesten veel mensen nog tien jaar onder staatstoezicht werken.');
  joN('B.7.3', 't', [['Verlichtingsdenkers vonden dat je moest nadenken met je verstand.', true], ['Montesquieu wilde de macht verdelen over drie machten.', true], ['De Verlichting vond dat de kerk altijd gelijk had.', false]],
    'De Verlichting stelde de rede centraal, ook als die tegen de kerk inging.');
  joN('B.8.3', 't', [['Door de stoommachine hoefde een fabriek niet meer bij stromend water te staan.', true], ['Fabrieksarbeiders maakten in de negentiende eeuw vaak dagen van twaalf uur of langer.', true], ['Nederland was het eerste land met veel fabrieken op stoomkracht.', false]],
    'De industriële revolutie begon in Engeland. Nederland volgde later.',
    { bron: 'In 1839 reed de eerste trein van Nederland, De Arend, van Amsterdam naar Haarlem.' });
  joN('B.8.4', 't', [['In de 19e eeuw werkten veel kinderen in fabrieken.', true], ['Het Kinderwetje van Van Houten verbood fabriekswerk voor kinderen onder de 12.', true], ['Arbeiders hadden in 1850 een werkweek van 20 uur.', false]],
    'Arbeiders werkten vaak meer dan 12 uur per dag, zes dagen per week.');
  joN('B.9.4', 't', [['Geen enkele Nederlander werkte samen met de Duitse bezetter.', false], ['Het verzet hielp onderduikers met voedsel en papieren.', true], ['Nederland was van mei 1940 tot mei 1942 bezet.', false]],
    'Sommige Nederlanders werkten samen met de bezetter (collaboratie). Het verzet hielp onderduikers. Nederland was bezet van mei 1940 tot mei 1945.');
  joN('B.10.2', 't', [['In de Koude Oorlog stonden de VS en de Sovjet-Unie tegenover elkaar.', true], ['De Berlijnse Muur werd gebouwd door de Verenigde Staten.', false], ['De NAVO werd opgericht door de Sovjet-Unie en haar bondgenoten.', false]],
    'De Oost-Duitse regering bouwde de Berlijnse Muur in 1961. De NAVO werd in 1949 opgericht door de VS en West-Europese landen; de Sovjet-Unie leidde het Warschaupact.');
  joN('B.10.3', 't', [['Vanaf de jaren zestig werden de zuilen minder belangrijk.', true], ['In de jaren zestig kwamen er veel meer televisies in huis.', true], ['In de jaren zestig mochten vrouwen voor het eerst stemmen.', false]],
    'Vrouwen hebben sinds 1919 kiesrecht. In de jaren zestig veranderden vooral de gewoonten en de rol van de kerk.');

  // Tweelingen: deze vragen komen nooit samen in één toets. Een vraag die al een tweelingcode had, houdt die; de nieuwe vraag krijgt dezelfde.
  [['Zet deze tijdvakken in de goede volgorde.'], ['Wat regelde de Grondwet van 1848?', 'Wie kreeg door dit artikel uiteindelijk de meeste politieke macht?'], ['Wat was de verzuiling?', 'Wat bedoelen we met de verzuiling?'],
   ['Welk gevolg had dit verdrag voor Nederland?', 'Welk doel had de Europese Economische Gemeenschap (EEG) van 1957?'],
   ['Over tijdvakken worden twee uitspraken', 'Over de industriële revolutie worden twee uitspraken'], ['Over de Gouden Eeuw worden twee uitspraken', 'Over de slavernij worden twee uitspraken'],
   ['Bij welke ideeën sluit deze bron aan?', 'Welk idee uit de Franse Revolutie zie je in deze bron?']]
    .forEach((g, k) => { const qs = V.filter(q => g.some(t => q.v.startsWith(t))); const code = (qs.find(q => q.tw) || {}).tw || 'tw-n3-' + (k + 1); qs.forEach(q => { q.tw = code; }); });

  const PAREN = [["tw-st-1", "Een gevolg kan zelf weer de oorzaak van iets nieuws zijn.", "Een gevolg kan zelf weer de oorzaak van iets nieuws worden."], ["tw-st-2", "De moord op Frans Ferdinand was de diepere oorzaak", "De moord in Sarajevo was de belangrijkste oorzaak", "Wat was de directe aanleiding van de Eerste Wereldoorlog, en dus geen diepere oorzaak?"], ["tw-st-10", "Boeren konden een voorraad voedsel aanleggen.", "Waarom kon de bevolking groeien nadat de landbouw was ontstaan?"], ["tw-st-11", "Duitsland viel Nederland binnen op 10 mei 1940.", "Over Nederland in de Tweede Wereldoorlog worden twee uitspraken gedaan. Uitspraak 1: Nederland werd in mei 1940 binnengevallen door Duitsland. Uitspraak 2: Het zuiden van Nederland werd in mei 1945 als laatste bevrijd. Welke uitspraak is juist?"], ["tw-st-12", "In de 19e eeuw werkten veel kinderen in fabrieken.", "Wat regelde het Kinderwetje van Van Houten in 1874?"], ["tw-st-13", "Nederland schafte de slavernij in 1863 af.", "In welk jaar schafte Nederland de slavernij in Suriname en op de Antillen af?"], ["tw-st-14", "Jagers-verzamelaars trokken rond omdat ze voedsel volgden.", "Over jagers-verzamelaars worden twee uitspraken gedaan. Uitspraak 1: Jagers-verzamelaars woonden in grote, stenen huizen op een vaste plek. Uitspraak 2: Jagers-verzamelaars kenden al het schrift. Welke uitspraak is juist?"], ["tw-st-15", "Wat was deze Februaristaking?", "Waarom is de Februaristaking van 1941 bijzonder?"]];
  // Tweelingen met een stelling (keuring 22-12): vast per paar, geen keten. Elk stukje tekst moet precies één vraag vinden.
  const heleTekst = q => [q.v, q.ctx, ...(q.stellingen || []).map(s => s[0])].join(' ');
  PAREN.forEach(([code, ...stukken]) => {
    const qs = stukken.map(st => V.filter(q => heleTekst(q).includes(st)));
    if (qs.some(x => x.length !== 1)) { (window.TT_TWFOUT = window.TT_TWFOUT || []).push(code + ': ' + stukken.filter((st, i) => qs[i].length !== 1).join(' | ')); return; }
    const tw = (qs.find(x => x[0].tw) || [{}])[0].tw || code;
    qs.forEach(x => { x[0].tw = tw; });
  });

})();
