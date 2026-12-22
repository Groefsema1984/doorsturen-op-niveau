/* Pabo op Niveau: extra vragen op niveau 3 (verdieping) voor de toelatingstoets geschiedenis.
   Adviesrapport grote ronde 22-12: per toets minstens 200 vragen die echt op niveau 3 zitten, met meer vraagvormen.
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
    [['Hij is te oud om nog te kunnen lezen.', 'De ouderdom maakt een bron niet onbetrouwbaar; het standpunt van de maker wel.'],
     ['Hij gaat niet over de Opstand.', 'De Apologie gaat juist over Willem en de Opstand.'],
     ['Hij is in het Nederlands geschreven en Willem sprak alleen Frans.', 'Het probleem is niet de taal, maar dat Willem zichzelf verdedigt.']],
    'Wie over zichzelf schrijft om zich te verdedigen, laat vooral zijn goede kant zien. Voor een eerlijk beeld vergelijk je met andere bronnen.',
    { bron: 'In 1581 verscheen de Apologie van Willem van Oranje. Het was zijn antwoord op het bevel van Filips II, die hem vogelvrij had verklaard. Willem verdedigde daarin zijn daden.' });
  n3('A.1', 'Welke bron is het meest betrouwbaar om te weten hoeveel mensen er in 1850 in Amsterdam woonden?', 'De bevolkingsregisters van de gemeente uit 1850',
    [['Een reisverhaal uit 1850 van een Engelse bezoeker', 'Een bezoeker kan schatten, maar telt niet nauwkeurig.'],
     ['Een schilderij uit 1850 van de drukke Dam', 'Op een schilderij kun je geen inwoners tellen.'],
     ['Een roman uit 1900 die zich in 1850 in Amsterdam afspeelt', 'Een roman is verzonnen en later geschreven.']],
    'Voor aantallen is een officiële telling uit die tijd het betrouwbaarst.');
  n3('A.1', 'Waarom is een propaganda-affiche toch een bruikbare bron voor historici?', 'Het laat zien wat de maker wilde dat mensen dachten.',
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
  jo3('A.1', [['Een foto uit de Tweede Wereldoorlog is een primaire bron.', true], ['Een bron is onbruikbaar zodra de maker een mening heeft.', false], ['Je kunt een bron beter beoordelen als je weet wie hem maakte en waarom.', true]],
    'Ook een gekleurde bron kan bruikbaar zijn, bijvoorbeeld om te weten wat de maker vond.');
  vo3('A.1', 'Zet de stappen van bronnenonderzoek in een logische volgorde.', ['Een onderzoeksvraag stellen', 'Bronnen zoeken die bij die vraag passen', 'Nagaan wie de bronnen maakte en met welk doel', 'De bronnen vergelijken en een conclusie trekken'],
    'Eerst de vraag, dan bronnen zoeken, ze kritisch bekijken en pas daarna een conclusie trekken.');

  // ===== A.2 Tijdbalk en jaartallen =====
  n3('A.2', 'In welke eeuw viel de val van het West-Romeinse Rijk in 476?', 'De 5e eeuw',
    [['De 4e eeuw', 'De 4e eeuw loopt van 301 tot en met 400.'],
     ['De 6e eeuw', 'De 6e eeuw begint pas in 501.'],
     ['De 47e eeuw', 'Je telt eeuwen niet met de eerste twee cijfers; 476 ligt tussen 401 en 500.']],
    'De 5e eeuw loopt van 401 tot en met 500. 476 valt daarbinnen.');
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
  n3('A.2', 'Welke gebeurtenis was het eerst?', 'De kroning van Karel de Grote',
    [['De ontdekkingsreis van Columbus naar Amerika', 'Dat was in 1492, ruim zes eeuwen later.'],
     ['De Beeldenstorm', 'De Beeldenstorm was in 1566.'],
     ['De oprichting van de VOC', 'De VOC werd in 1602 opgericht.']],
    'Karel de Grote werd in 800 tot keizer gekroond. Columbus (1492), de Beeldenstorm (1566) en de VOC (1602) kwamen veel later.');
  n3('A.2', 'In welk decennium viel de val van de Berlijnse Muur?', 'De jaren tachtig',
    [['De jaren negentig', 'De Muur viel in 1989, nog net in de jaren tachtig.'],
     ['De jaren zeventig', 'In de jaren zeventig stond de Muur er nog.'],
     ['De jaren zestig', 'In 1961 werd de Muur juist gebouwd.']],
    'De Muur viel op 9 november 1989. Dat hoort bij het decennium 1980-1989.');
  twee('A.2', 'tijdrekening', 'Het jaar 1600 hoort bij de 16e eeuw.', true, 'de 16e eeuw loopt van 1501 tot en met 1600.',
    'Het jaar 300 v.C. ligt later dan het jaar 200 v.C.', false, 'vóór Christus tel je terug: 300 v.C. ligt juist eerder dan 200 v.C.');
  jo3('A.2', [['De 20e eeuw loopt van 1901 tot en met 2000.', true], ['Het jaar 50 v.C. ligt dichter bij nu dan het jaar 50 n.C.', false], ['Een decennium is een periode van tien jaar.', true]],
    '50 v.C. ligt juist verder weg dan 50 n.C.');
  vo3('A.2', 'Zet deze gebeurtenissen in de goede volgorde, van vroeg naar laat.', ['De Romeinen bouwen de limes langs de Rijn', 'Willibrord komt naar Utrecht', 'Floris V geeft stadsrechten aan steden in Holland', 'Willem van Oranje wordt vermoord in Delft'],
    'Limes (1e eeuw), Willibrord (rond 700), Floris V (13e eeuw), moord op Willem van Oranje (1584).');

  // ===== A.3 Tijdvakken en perioden =====
  n3('A.3', 'In welk tijdvak hoort de uitvinding van de boekdrukkunst rond 1450?', 'Tijd van steden en staten',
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
    'De industriële revolutie in Nederland hoort bij de tijd van regenten en vorsten.', false, 'die hoort bij de tijd van burgers en stoommachines (1800-1900).');
  jo3('A.3', [['De middeleeuwen lopen van ongeveer 500 tot 1500.', true], ['De tijd van jagers en boeren eindigt in 1000 n.C.', false], ['De tijd van televisie en computer begint in 1950.', true]],
    'De tijd van jagers en boeren eindigt rond 3000 v.C., als het schrift ontstaat.');
  vo3('A.3', 'Zet deze tijdvakken in de goede volgorde.', ['Tijd van monniken en ridders', 'Tijd van steden en staten', 'Tijd van ontdekkers en hervormers', 'Tijd van regenten en vorsten', 'Tijd van pruiken en revoluties'],
    'Tijdvak 3 (500-1000), 4 (1000-1500), 5 (1500-1600), 6 (1600-1700), 7 (1700-1800).');

  // ===== A.4 Oorzaak en gevolg =====
  n3('A.4', 'Welke zin noemt een aanleiding en geen diepere oorzaak van de Opstand?', 'De Beeldenstorm van 1566',
    [['De zware belastingen van Filips II', 'Dat is een oorzaak die al lang speelde.'],
     ['De vervolging van protestanten', 'Ook dit was een oorzaak die jaren speelde.'],
     ['Het verlies van macht van de edelen aan het centrale bestuur', 'Dit is een diepere oorzaak, geen losse gebeurtenis.']],
    'Een aanleiding is de directe gebeurtenis die de bal aan het rollen brengt. De Beeldenstorm leidde tot de komst van Alva en daarmee tot de oorlog.');
  n3('A.4', 'Wat was een gevolg van de Val van Antwerpen in 1585?', 'Veel kooplieden en vakmensen vertrokken naar het noorden.',
    [['Antwerpen werd de hoofdstad van de Republiek.', 'Antwerpen kwam juist weer onder Spaans gezag.'],
     ['De Opstand was meteen voorbij.', 'De oorlog ging nog tot 1648 door.'],
     ['Amsterdam werd door Spanje ingenomen.', 'Amsterdam bleef in handen van de Republiek.']],
    'Protestanten en kooplieden trokken naar Holland en Zeeland. Ze namen geld, kennis en contacten mee, wat bijdroeg aan de Gouden Eeuw.');
  n3('A.4', 'Wat was een gevolg van de uitvinding van de stoommachine?', 'Fabrieken konden overal staan, ook ver van stromend water.',
    [['Mensen gingen meer op het land werken.', 'Er gingen juist meer mensen in fabrieken werken.'],
     ['Er werden minder goederen gemaakt.', 'Er werden juist veel meer goederen gemaakt.'],
     ['Paarden werden belangrijker voor de industrie.', 'Machines namen juist werk van paarden en mensen over.']],
    'Vroeger draaiden molens en werkplaatsen op wind of water. De stoommachine maakte massaproductie in grote fabrieken mogelijk.');
  n3('A.4', 'Welke verklaring geeft de bron voor de crisis van 1929?', 'Mensen kochten aandelen met geleend geld, en toen de koersen zakten, konden ze niet terugbetalen.',
    [['De Eerste Wereldoorlog was net uitgebroken.', 'De Eerste Wereldoorlog was al in 1918 voorbij.'],
     ['Er was te weinig geld in Amerika om aandelen te kopen.', 'Er werd juist veel met geleend geld gekocht.'],
     ['De boeren in Amerika oogsten te weinig.', 'De bron noemt de beurs en leningen, niet de oogst.']],
    'Door speculatie met geleend geld stegen de koersen te hoog. Toen ze instortten, gingen banken en bedrijven failliet.',
    { bron: 'In de jaren twintig kochten veel Amerikanen aandelen met geleend geld. Ze verwachtten dat de koersen bleven stijgen. In oktober 1929 zakten de koersen ineens hard. Veel mensen konden hun leningen niet meer terugbetalen en banken gingen failliet.' });
  twee('A.4', 'oorzaak en gevolg', 'De moord op Frans Ferdinand was de aanleiding van de Eerste Wereldoorlog.', true, 'het was de directe gebeurtenis; de diepere oorzaken waren bondgenootschappen, nationalisme en wapenwedloop.',
    'De Februaristaking van 1941 was een oorzaak van de Duitse inval in Nederland.', false, 'de inval was al in mei 1940; de staking was een reactie op de Jodenvervolging.');
  jo3('A.4', [['Een gebeurtenis kan meerdere oorzaken hebben.', true], ['Een gevolg komt altijd vóór de oorzaak.', false], ['De boekdrukkunst hielp de ideeën van de Reformatie te verspreiden.', true]],
    'Een gevolg komt altijd ná de oorzaak.');
  vo3('A.4', 'Zet deze stappen in de goede volgorde: van oorzaak naar gevolg.', ['Boeren gaan betere landbouwmethoden gebruiken', 'Er is meer voedsel dan nodig', 'De bevolking groeit en er ontstaat handel', 'Steden groeien en krijgen stadsrechten'],
    'Meer voedsel maakte groei mogelijk. Overschotten werden verhandeld, en zo groeiden de steden vanaf de 11e eeuw.');

  // ===== A.5 Continuïteit en verandering =====
  n3('A.5', 'Welk voorbeeld laat continuïteit zien tussen de middeleeuwen en nu in Nederland?', 'Waterschappen zorgen nog steeds voor dijken en waterbeheer.',
    [['Er zijn nog steeds horigen op het platteland.', 'Horigheid bestaat al eeuwen niet meer.'],
     ['De graaf van Holland bestuurt nog steeds het land.', 'Er is al eeuwen geen graaf van Holland meer.'],
     ['Iedereen woont nog in een stad met een muur.', 'De meeste stadsmuren zijn afgebroken, en veel mensen wonen buiten de oude stad.']],
    'Waterschappen bestaan al sinds de middeleeuwen. Het werk is veranderd, maar de taak is gebleven: dat heet continuïteit.');
  n3('A.5', 'Wat laat de vergelijking tussen 1900 en nu het best zien?', 'Een grote verandering in de positie van vrouwen',
    [['Dat er niets veranderd is', 'Er is juist veel veranderd: kiesrecht en werk voor vrouwen.'],
     ['Continuïteit in het kiesrecht', 'Het kiesrecht is juist sterk veranderd.'],
     ['Dat vrouwen in 1900 meer rechten hadden dan nu', 'Het is andersom.']],
    'In 1900 mochten vrouwen niet stemmen en stopten ze vaak met werken als ze trouwden. Nu mogen ze stemmen, studeren en werken.',
    { tabel: { kop: ['', '1900', 'Nu'], rijen: [['Mogen vrouwen stemmen?', 'Nee', 'Ja'], ['Mag een getrouwde vrouw bij de overheid werken?', 'Vaak niet', 'Ja'], ['Vrouwen aan de universiteit', 'Heel weinig', 'Meer dan de helft van de studenten']] } });
  n3('A.5', 'Waarom is dit een anachronisme?', 'In de Romeinse tijd bestonden er nog geen horloges.',
    [['Romeinen droegen nooit sieraden.', 'Romeinen droegen wel sieraden; het gaat om het horloge.'],
     ['Romeinse soldaten droegen geen helm.', 'Ze droegen wel helmen; het probleem is het horloge.'],
     ['De film speelt zich in de verkeerde stad af.', 'De plaats is het probleem niet, maar een voorwerp uit een latere tijd.']],
    'Een anachronisme is iets dat niet in de tijd past. Het polshorloge is van na 1900.',
    { ctx: 'In een film over de Romeinen draagt een soldaat een polshorloge.' });
  twee('A.5', 'continuïteit en verandering', 'De invoering van de leerplicht in 1901 was een verandering voor veel kinderen.', true, 'kinderen moesten naar school in plaats van werken.',
    'Dat Nederland sinds de Gouden Eeuw een handelsland is, is een voorbeeld van verandering.', false, 'het is juist een voorbeeld van continuïteit: het is zo gebleven.');
  jo3('A.5', [['Continuïteit betekent dat iets lange tijd hetzelfde blijft.', true], ['Een revolutie is een voorbeeld van een langzame verandering.', false], ['Je kunt het verleden vergelijken met nu om verandering te zien.', true]],
    'Een revolutie is juist een snelle, ingrijpende verandering.');
  vo3('A.5', 'Zet deze manieren van reizen in Nederland in de volgorde waarin ze belangrijk werden.', ['De trekschuit door de vaarten', 'De trein', 'De auto', 'Het vliegtuig voor vakanties'],
    'Trekschuit (17e eeuw), trein (vanaf 1839), auto (20e eeuw), vliegvakanties (vooral na 1960).');

  // ===== B.1 Jagers en boeren =====
  n3('B.1.1', 'Waarom gebruikten jagers-verzamelaars vooral lichte werktuigen?', 'Ze moesten alles meenemen als ze verder trokken.',
    [['Ze konden nog geen steen bewerken.', 'Ze bewerkten juist vuursteen tot messen en pijlpunten.'],
     ['Zware werktuigen waren verboden door hun leiders.', 'Daar is niets over bekend; het ging om meenemen.'],
     ['Ze hadden geen dieren om op te jagen.', 'Ze jaagden juist veel, bijvoorbeeld op rendieren.']],
    'Wie steeds verder trekt, kan niet veel meenemen. Daarom waren hun spullen klein en licht.');
  n3('B.1.2', 'Wat was een nadeel van de overgang naar landbouw?', 'Bij een mislukte oogst was er honger, omdat mensen afhankelijk waren van hun akkers.',
    [['Mensen konden niet meer op één plek wonen.', 'Ze gingen juist op één plek wonen.'],
     ['Er waren minder mensen nodig om voedsel te maken.', 'Landbouw vroeg juist veel werk.'],
     ['Er kwam minder voedsel dan bij jagen.', 'Landbouw leverde per stuk grond juist meer voedsel op.']],
    'Boeren waren afhankelijk van hun oogst en vee. Een droog jaar of ziekte kon tot honger leiden. Ook verspreidden ziekten zich makkelijker in dorpen.');
  twee('B.1.2', 'de eerste boeren', 'De hunebedden in Drenthe werden gebouwd door boeren.', true, 'ze werden rond 3400-3000 v.C. gebouwd door mensen die op een vaste plek woonden.',
    'De landbouw ontstond in Nederland en verspreidde zich daarna naar het Midden-Oosten.', false, 'het is andersom: landbouw ontstond in het Midden-Oosten en kwam later naar Nederland.');
  jo3('B.1.1', [['Jagers-verzamelaars trokken met de seizoenen mee.', true], ['Jagers-verzamelaars woonden in grote steden.', false], ['Jagers-verzamelaars maakten werktuigen van vuursteen en bot.', true]],
    'Jagers-verzamelaars woonden in kleine groepen en trokken rond.');

  // ===== B.2 Grieken en Romeinen =====
  n3('B.2.1', 'Wat was het verschil tussen de Atheense democratie en onze democratie?', 'In Athene mochten alleen vrije mannen meebeslissen.',
    [['In Athene mocht iedereen stemmen, ook slaven.', 'Slaven, vrouwen en vreemdelingen mochten niet meebeslissen.'],
     ['In Athene was er een koning die alles besliste.', 'Een democratie heeft geen koning die alles beslist.'],
     ['In Athene kozen de burgers volksvertegenwoordigers voor vier jaar.', 'In Athene stemden de burgers vaak zelf over besluiten.']],
    'In Athene vergaderden de vrije mannelijke burgers zelf. Vrouwen, slaven en vreemdelingen hoorden er niet bij.');
  n3('B.2.2', 'Waarom bouwden de Romeinen langs de Rijn een rij forten?', 'Om de grens van hun rijk te bewaken.',
    [['Om de Rijn droog te leggen.', 'De forten hadden niets te maken met het droogleggen van de rivier.'],
     ['Om de Germanen te leren schrijven.', 'De forten waren voor de verdediging, niet voor onderwijs.'],
     ['Om er hun hoofdstad te bouwen.', 'De hoofdstad was Rome, ver weg in Italië.']],
    'De limes was de grens van het Romeinse Rijk. Langs de Rijn stonden castella zoals in Utrecht (Traiectum) en Valkenburg.');
  n3('B.2.3', 'Waarom kon het christendom zich in het Romeinse Rijk snel verspreiden?', 'Er waren goede wegen en één gemeenschappelijke taal.',
    [['Alle Romeinen waren al christen.', 'Eerst waren de meeste Romeinen juist geen christen.'],
     ['De keizers stimuleerden het vanaf het begin.', 'In de eerste eeuwen werden christenen soms juist vervolgd.'],
     ['Het christendom werd met legers opgelegd vanuit Germanië.', 'Het christendom kwam uit het Midden-Oosten.']],
    'Via Romeinse wegen en zeeroutes reisden mensen en ideeën snel. Met Grieks en Latijn kon je overal in het rijk terecht.');
  twee('B.2.1', 'de Grieks-Romeinse cultuur', 'De Romeinen namen veel over van de Griekse kunst en wetenschap.', true, 'ze bewonderden de Griekse cultuur en namen goden, bouwstijl en kennis over.',
    'Het Latijn verdween na de val van het Romeinse Rijk meteen uit Europa.', false, 'het Latijn bleef nog eeuwenlang de taal van de kerk en de geleerden.');
  jo3('B.2.2', [['Nijmegen ontstond uit een Romeinse legerplaats.', true], ['De Romeinen veroverden heel het huidige Nederland.', false], ['Germanen ruilden producten met de Romeinen.', true]],
    'Alleen het gebied ten zuiden van de Rijn hoorde bij het Romeinse Rijk.');

  // ===== B.2 aanvulling =====
  n3('B.2.1', 'Welk Romeins erfgoed gebruiken we nog elke dag?', 'Het Latijnse alfabet',
    [['Het hofstelsel', 'Het hofstelsel is middeleeuws en bestaat niet meer.'],
     ['De Germaanse runen', 'Runen zijn Germaans en worden niet meer gebruikt.'],
     ['Het leenstelsel van Karel de Grote', 'Het leenstelsel komt uit de middeleeuwen en bestaat niet meer.']],
    'Wij schrijven met het Latijnse alfabet. Ook veel woorden, het recht en de kalender hebben Romeinse wortels.');
  n3('B.2.2', 'Wat laat deze vondst zien over de Bataven?', 'Ze dienden als soldaat in het Romeinse leger.',
    [['Ze vochten altijd tegen de Romeinen.', 'De Bataven waren juist lange tijd bondgenoten, al kwamen ze in 69 n.C. in opstand.'],
     ['Ze woonden in Rome zelf.', 'Ze woonden in het rivierengebied, maar dienden in het leger.'],
     ['Ze bouwden de piramides.', 'De piramides staan in Egypte en zijn veel ouder.']],
    'De Bataven leverden soldaten aan Rome in plaats van belasting. Na hun diensttijd kregen ze een bronzen getuigschrift (diploma).',
    { bron: 'Bij Nijmegen zijn bronzen plaatjes gevonden die Romeinse soldaten kregen na 25 jaar dienst. Op een paar staat dat de soldaat een Bataaf was.' });

  // ===== B.3 Monniken en ridders =====
  n3('B.3.1', 'Waarom liet Willibrord zich steunen door de Frankische vorsten?', 'Zij beschermden hem tegen vijandige Friezen.',
    [['Zij betaalden hem om de Friezen te verslaan.', 'Willibrord was een missionaris, geen legeraanvoerder.'],
     ['Zij waren zelf nog niet christen.', 'De Frankische vorsten waren al christen.'],
     ['Zij spraken dezelfde taal als de Engelse monniken.', 'Taal was niet de reden; bescherming wel.']],
    'Missionarissen werkten samen met de Franken. De Franken breidden zo hun macht uit, en de missionarissen kregen bescherming en land voor kerken.');
  n3('B.3.1', 'Wat laat het verhaal over Bonifatius zien?', 'Niet iedereen wilde het nieuwe geloof aannemen.',
    [['Alle Friezen waren al christen.', 'Dan was Bonifatius niet aangevallen.'],
     ['Bonifatius was een Friese koning.', 'Bonifatius was een Engelse missionaris.'],
     ['De Friezen kwamen samen met Bonifatius uit Rome.', 'Bonifatius kwam uit Engeland; de Friezen woonden hier al.']],
    'De kerstening ging langzaam en stuitte soms op verzet. Bonifatius werd in 754 bij Dokkum gedood.',
    { bron: 'In 754 werd de missionaris Bonifatius met zijn volgelingen bij Dokkum gedood door een groep Friezen. Later werd hij als heilige vereerd.' });
  n3('B.3.2', 'Waar ontstond de islam?', 'Op het Arabisch Schiereiland, in Mekka en Medina',
    [['In Perzië, het huidige Iran', 'De islam verspreidde zich later naar Perzië, maar ontstond daar niet.'],
     ['In Spanje', 'De islam kwam pas in 711 naar Spanje.'],
     ['In Constantinopel', 'Constantinopel werd pas in 1453 veroverd door de Ottomanen.']],
    'Mohammed leefde in Mekka en Medina, op het Arabisch Schiereiland. Vandaar verspreidde de islam zich.');
  n3('B.3.2', 'Welke overeenkomst is er tussen islam, jodendom en christendom?', 'Ze geloven alle drie in één God.',
    [['Ze hebben alle drie dezelfde heilige dag in de week.', 'Vrijdag, zaterdag en zondag zijn verschillende rustdagen.'],
     ['Ze ontstonden alle drie in Europa.', 'Ze ontstonden alle drie in het Midden-Oosten.'],
     ['Ze zien alle drie Mohammed als de laatste profeet.', 'Alleen moslims zien Mohammed als laatste profeet.']],
    'Alle drie zijn monotheïstische godsdiensten. Ze noemen allemaal Abraham als stamvader.');
  n3('B.3.3', 'Wat was een gevolg van de islamitische aanwezigheid in Spanje voor de Europese wetenschap?', 'Griekse en Arabische kennis kwam via vertalingen naar Europa.',
    [['Er verdween alle kennis uit Europa.', 'Er kwam juist kennis bij, zoals in wiskunde en geneeskunde.'],
     ['Europa ging Arabisch spreken.', 'Europa bleef eigen talen en het Latijn gebruiken.'],
     ['De boekdrukkunst werd in Spanje uitgevonden.', 'De boekdrukkunst werd rond 1450 in Duitsland ontwikkeld.']],
    'In steden als Córdoba en Toledo werden Griekse en Arabische boeken vertaald. Zo kwamen onder meer Aristoteles en de Arabische cijfers in Europa.');
  n3('B.3.4', 'Wat was het verschil tussen een vrije boer en een horige?', 'Een horige mocht het domein van zijn heer niet zomaar verlaten.',
    [['Een horige was eigenaar van de grond.', 'De grond was van de heer.'],
     ['Een vrije boer moest drie dagen per week voor de heer werken.', 'Dat moesten juist horigen.'],
     ['Een horige was een ridder die voor de koning vocht.', 'Een ridder was een leenman, geen horige.']],
    'Horigen waren gebonden aan het land van hun heer. Ze moesten diensten verrichten en een deel van de oogst afstaan.');
  n3('B.3.4', 'Wat kreeg een leenman van zijn leenheer, en wat moest hij daarvoor doen?', 'Hij kreeg land en moest trouw zijn en meevechten.',
    [['Hij kreeg geld en moest belasting betalen.', 'In het leenstelsel ging het om land, niet om geld.'],
     ['Hij kreeg een stad en moest daar burgemeester worden.', 'Een leen was meestal land met boerderijen.'],
     ['Hij kreeg niets en moest alleen bidden.', 'Hij kreeg wel iets: een leen, meestal land.']],
    'Een leenheer gaf land in leen. De leenman beloofde trouw en hielp met soldaten en raad.');
  twee('B.3.4', 'het hofstelsel', 'Op een domein werd bijna alles zelf gemaakt wat de mensen nodig hadden.', true, 'er was weinig handel, dus een domein voorzag in zijn eigen behoeften.',
    'Horigen kregen een maandloon van hun heer.', false, 'horigen kregen geen loon; ze werkten in ruil voor een stuk grond en bescherming.');
  jo3('B.3.3', [['De islam verspreidde zich in de eeuw na Mohammed tot in Spanje.', true], ['Karel Martel versloeg in 732 bij Poitiers een islamitisch leger.', true], ['De islam kwam via de Friezen naar Nederland.', false]],
    'De Friezen hadden niets met de verspreiding van de islam te maken; de grote veroveringen gingen via Noord-Afrika naar Spanje.');
  vo3('B.3.1', 'Zet deze gebeurtenissen in de goede volgorde, van vroeg naar laat.', ['Keizer Constantijn bekeert zich tot het christendom', 'Willibrord sticht een kerk in Utrecht', 'Bonifatius wordt bij Dokkum gedood', 'Karel de Grote wordt tot keizer gekroond'],
    'Constantijn (4e eeuw), Willibrord (rond 700), Bonifatius (754), Karel de Grote (800).');

  // ===== B.4 Steden en staten =====
  n3('B.4.1', 'Waarom werd de Hanze opgericht?', 'Steden wilden samen hun handel beschermen.',
    [['Om de paus te steunen in zijn strijd tegen de keizer', 'De Hanze ging over handel, niet over de paus.'],
     ['Om samen een nieuwe godsdienst te stichten', 'De Hanze was een handelsverbond, geen godsdienst.'],
     ['Om de horigheid in heel Europa af te schaffen', 'Dat was niet het doel van de Hanze.']],
    'Hanzesteden sloten samen afspraken over handel en bescherming tegen rovers. Zo stonden ze sterker in Noord-Europa.');
  n3('B.4.1', 'Wat laat deze bron zien over de groei van steden in de middeleeuwen?', 'Er was een markt waar boeren hun overschot verkochten.',
    [['Steden bestonden alleen uit kerken.', 'De bron noemt juist een markt en handel.'],
     ['Boeren mochten niet in de stad komen.', 'Boeren kwamen juist naar de markt.'],
     ['Er werd in steden geen geld gebruikt.', 'Op de markt werd juist met geld betaald.']],
    'Door overschotten op het platteland kwam er handel. Markten trokken kooplieden en ambachtslieden, en zo groeiden de steden.',
    { bron: 'Een verzonnen voorbeeld (13e eeuw). “Elke donderdag mogen de boeren uit de omtrek op het plein hun graan, kaas en vee verkopen. De graaf ontvangt een deel van de opbrengst.”' });
  n3('B.4.2', 'Waarom steunde Floris V de steden in Holland?', 'Hij zocht steun tegen de machtige edelen.',
    [['Hij wilde de steden afschaffen.', 'Hij gaf juist stadsrechten.'],
     ['Hij was zelf een koopman.', 'Floris V was graaf van Holland, geen koopman.'],
     ['De paus had het hem bevolen.', 'Dat was niet de reden; het ging om macht in Holland.']],
    'Floris V gaf steden rechten en voorrechten. Daardoor kreeg hij geld en steun, maar maakte hij edelen boos. In 1296 werd hij vermoord.');
  n3('B.4.2', 'Wat mocht een stad met stadsrechten?', 'Eigen wetten maken en een eigen rechtbank hebben',
    [['Een eigen koning kiezen', 'Een stad koos geen koning.'],
     ['Oorlog verklaren aan de keizer', 'Dat mocht een stad niet.'],
     ['Belasting heffen bij de paus', 'De paus betaalde geen belasting aan een stad.']],
    'Met stadsrechten kreeg een stad bestuur, rechtspraak, markten en vaak het recht op een stadsmuur.');
  n3('B.4.3', 'Hoe kregen de Bourgondische hertogen steeds meer gewesten in de Nederlanden?', 'Door huwelijken, erfenissen, aankopen en soms oorlog',
    [['Doordat de paus hun alle gewesten schonk', 'De paus gaf geen gewesten weg; de hertogen verwierven ze zelf.'],
     ['Doordat de gewesten zelf om een hertog vroegen', 'De gewesten kozen hun heer niet zelf.'],
     ['Doordat ze de Hanze overnamen', 'De Hanze was een verbond van steden en werd niet overgenomen.']],
    'Filips de Goede en zijn voorgangers kregen gebieden door slimme huwelijken en erfenissen, maar kochten of veroverden ook gewesten, zoals Holland in 1433.',
    { bron: 'In 1433 moest gravin Jacoba van Beieren afstand doen van Holland, Zeeland en Henegouwen. Haar neef, de Bourgondische hertog Filips de Goede, had haar in een lange strijd verslagen.' });
  twee('B.4.1', 'steden in de middeleeuwen', 'Gilden regelden het werk en de prijzen van een ambacht in de stad.', true, 'een gilde bepaalde wie een vak mocht uitoefenen en hoe.',
    'Middeleeuwse steden lagen meestal ver van rivieren en wegen.', false, 'ze lagen juist vaak aan rivieren en wegen, waar handel langskwam.');
  jo3('B.4.2', [['Stadsbewoners werden ook wel burgers genoemd.', true], ['Floris V werd vermoord door edelen.', true], ['Steden kregen hun stadsrechten van de horigen.', false]],
    'Steden kregen hun rechten van een landsheer, zoals een graaf of hertog.');
  vo3('B.4.1', 'Zet deze ontwikkelingen in de goede volgorde.', ['Boeren produceren meer dan ze zelf nodig hebben', 'Er ontstaan markten en handel', 'Kooplieden en ambachtslieden gaan in steden wonen', 'Steden krijgen stadsrechten en bouwen muren'],
    'Overschotten leidden tot handel, handel tot steden, en steden vroegen om eigen rechten.');

  // ===== B.5 Ontdekkers en hervormers =====
  n3('B.5.1', 'Waarom zochten Europeanen een zeeroute naar Azië?', 'De handel over land was duur en liep via tussenhandelaren.',
    [['Ze wilden Afrika veroveren.', 'Het doel was Azië en de specerijen, niet Afrika veroveren.'],
     ['Ze dachten dat de aarde plat was en wilden het einde zien.', 'Geleerden wisten al lang dat de aarde rond is.'],
     ['Ze moesten vluchten voor de pest.', 'De pest was niet de reden voor de ontdekkingsreizen.']],
    'Specerijen en zijde waren duur door de vele tussenhandelaren. Een eigen zeeroute beloofde grote winst.');
  n3('B.5.1', 'Welk gevolg had de reis van Columbus voor de oorspronkelijke bewoners van Amerika?', 'Veel van hen stierven aan ziekten uit Europa.',
    [['Ze kregen meteen meer rechten.', 'Ze verloren juist hun land en vrijheid.'],
     ['Ze verhuisden naar Europa.', 'Het waren juist Europeanen die naar Amerika gingen.'],
     ['Er veranderde niets voor hen.', 'Er veranderde juist heel veel, met verovering en ziekte.']],
    'Europeanen brachten ziekten als pokken mee. De bewoners waren daar niet tegen bestand. Ook veroverden Spanjaarden hun rijken.');
  n3('B.5.2', 'Wat was de kritiek van Luther op de katholieke kerk?', 'De kerk verkocht aflaten voor vergeving van zonden.',
    [['De kerk gebruikte te weinig Latijn.', 'Luther wilde juist de Bijbel in de eigen taal.'],
     ['De paus was te arm.', 'Luther vond de kerk juist te rijk en machtig.'],
     ['De kerk gaf de Bijbel aan iedereen in de eigen taal.', 'Dat deed de kerk toen juist niet; Luther wilde dat wel.']],
    'Luther vond dat je alleen door geloof gered werd, niet door te betalen. In 1517 publiceerde hij zijn 95 stellingen.');
  n3('B.5.2', 'Waarom kon de Reformatie zich zo snel verspreiden?', 'Door de boekdrukkunst kwamen geschriften snel bij veel mensen.',
    [['De paus steunde Luther.', 'De paus verbande Luther juist.'],
     ['Alle vorsten in Europa werden meteen protestant.', 'Veel vorsten bleven katholiek, zoals Filips II.'],
     ['Er bestond toen al internet.', 'Internet bestaat pas sinds de 20e eeuw.']],
    'Met de drukpers konden pamfletten en Bijbels in grote aantallen worden gemaakt.');
  n3('B.5.3', 'Waarom wordt Willem van Oranje de Vader des Vaderlands genoemd?', 'Hij leidde de Opstand die tot de Republiek leidde.',
    [['Hij was de eerste koning van Nederland.', 'De eerste koning was Willem I, in 1815.'],
     ['Hij ontdekte Nederland.', 'Nederland werd niet ontdekt; er woonden al lang mensen.'],
     ['Hij schreef de eerste grondwet.', 'De eerste grondwet kwam veel later, in 1798 en 1814.']],
    'Willem van Oranje werd de leider van de Opstand tegen Filips II. Hij werd in 1584 in Delft vermoord.');
  n3('B.5.3', 'Wat bedoelden de opstandelingen met deze tekst?', 'Een vorst die zijn onderdanen onderdrukt, mag worden afgezet.',
    [['De koning moet altijd gehoorzaamd worden.', 'De tekst zegt juist dat je een slechte vorst mag afzetten.'],
     ['De koning mag nooit belasting heffen.', 'Daar gaat de tekst niet over.'],
     ['Alleen de paus mag een koning afzetten.', 'De tekst noemt de paus niet; de onderdanen nemen het besluit.']],
    'Met het Plakkaat van Verlatinghe (1581) zwoeren de opstandige gewesten Filips II af.',
    { bron: 'Vrij vertaald uit het Plakkaat van Verlatinghe (1581): Een vorst is aangesteld om zijn onderdanen te beschermen. Als hij hen onderdrukt als slaven, is hij geen vorst meer, maar een tiran.' });
  twee('B.5.2', 'de Reformatie', 'Luther wilde dat gelovigen de Bijbel in hun eigen taal konden lezen.', true, 'hij vertaalde zelf de Bijbel in het Duits.',
    'Calvijn was een paus die de Reformatie wilde tegenhouden.', false, 'Calvijn was een hervormer uit Genève; zijn ideeën werden belangrijk in de Nederlanden.');
  jo3('B.5.3', [['Den Briel werd in 1572 ingenomen door de watergeuzen.', true], ['Willem van Oranje werd vermoord in Delft.', true], ['De Opstand begon nadat Filips II de protestanten meer vrijheid gaf.', false]],
    'Filips II vervolgde de protestanten juist streng; dat was een oorzaak van de Opstand.');
  vo3('B.5.3', 'Zet deze gebeurtenissen in de goede volgorde.', ['De Beeldenstorm', 'Alva komt met een leger naar de Nederlanden', 'De watergeuzen nemen Den Briel in', 'Het Plakkaat van Verlatinghe', 'De moord op Willem van Oranje'],
    '1566, 1567, 1572, 1581, 1584.');

  // ===== B.6 Regenten en vorsten =====
  n3('B.6.1', 'Waarom was de VOC een nieuw soort bedrijf?', 'Iedereen kon met aandelen meedelen in de winst.',
    [['Het was het eerste bedrijf dat met schepen voer.', 'Er voeren al eeuwen handelsschepen.'],
     ['Het werd bestuurd door de koning.', 'De Republiek had geen koning; de VOC werd bestuurd door de Heren XVII.'],
     ['Het verdiende alleen geld in Europa.', 'De VOC haalde haar winst juist uit Azië.']],
    'De VOC verkocht aandelen aan veel mensen. Zo kon ze veel geld verzamelen voor dure en riskante reizen.');
  n3('B.6.1', 'Wat laat deze bron zien over de VOC?', 'De VOC gebruikte geweld om haar monopolie te verdedigen.',
    [['De VOC handelde altijd eerlijk met de bewoners.', 'De bron beschrijft juist geweld tegen de bewoners.'],
     ['De VOC had geen soldaten.', 'De VOC had wel soldaten en oorlogsschepen.'],
     ['De bewoners kregen meer vrijheid van de VOC.', 'Ze verloren juist hun vrijheid en vaak hun leven.']],
    'Om het alleenrecht op nootmuskaat te krijgen, veroverde de VOC in 1621 de Banda-eilanden. Een groot deel van de bevolking kwam om of werd verdreven.',
    { bron: 'In 1621 veroverde de VOC onder leiding van Jan Pieterszoon Coen de Banda-eilanden, waar nootmuskaat groeide. Veel bewoners werden gedood of als slaaf weggevoerd.' });
  n3('B.6.2', 'Wie hadden in de 17e eeuw het meeste te zeggen in Amsterdam?', 'Rijke kooplieden: de regenten',
    [['De koning', 'De Republiek had geen koning.'],
     ['De gilden van ambachtslieden', 'Gilden hadden invloed op hun vak, maar de regenten bestuurden de stad.'],
     ['De bisschop', 'De bisschop had in de protestantse Republiek geen bestuursmacht.']],
    'De regenten kwamen uit een klein aantal rijke families. Zij vormden de vroedschap en kozen de burgemeesters.');
  n3('B.6.3', 'Wat was bijzonder aan de Republiek in vergelijking met Frankrijk?', 'De gewesten bestuurden zichzelf en er was geen koning.',
    [['Er was één vorst met alle macht.', 'Dat past juist bij Frankrijk onder Lodewijk XIV.'],
     ['Alle inwoners mochten stemmen.', 'Ook in de Republiek mocht de meerderheid niet stemmen.'],
     ['Er was geen handel.', 'De Republiek was juist een groot handelsland.']],
    'De Republiek was een statenbond. De gewesten stuurden afgevaardigden naar de Staten-Generaal. Frankrijk was een absolute monarchie.');
  n3('B.6.4', 'Welk kenmerk van het absolutisme zie je in deze bron?', 'De vorst heeft alle macht en hoeft zich bij niemand te verantwoorden.',
    [['Het volk kiest de regering.', 'Bij absolutisme heeft het volk geen inspraak.'],
     ['De macht is verdeeld over drie machten.', 'Machtenscheiding is een idee uit de Verlichting, juist tegen het absolutisme.'],
     ['De steden besturen zichzelf.', 'Bij absolutisme bestuurt de vorst alles vanuit het centrum.']],
    'Een absolute vorst geloofde dat zijn macht van God kwam. Hij maakte wetten, hief belasting en sprak recht.',
    { bron: 'Vrij weergegeven naar de Franse bisschop Bossuet (rond 1700): De koning ontvangt zijn macht van God. Hij hoeft over zijn daden aan niemand op aarde verantwoording af te leggen.' });
  n3('B.6.4', 'Waarom wordt 1672 het Rampjaar genoemd?', 'De Republiek werd tegelijk door Frankrijk, Engeland en twee Duitse bisdommen aangevallen.',
    [['In dat jaar overstroomde heel Holland.', 'Er was geen grote overstroming; het ging om oorlog.'],
     ['In dat jaar werd Willem van Oranje vermoord.', 'Willem van Oranje werd al in 1584 vermoord.'],
     ['In dat jaar ging de VOC failliet.', 'De VOC bestond tot 1799.']],
    '“Het volk was redeloos, de regering radeloos en het land reddeloos.” Ook werden de gebroeders De Witt dat jaar vermoord.');
  twee('B.6.1', 'de Gouden Eeuw', 'Amsterdam was in de 17e eeuw een belangrijk handelscentrum van Europa.', true, 'graan, hout, specerijen en geld kwamen er samen.',
    'De VOC handelde vooral in suiker uit Suriname.', false, 'de VOC handelde in Azië; Suriname hoorde bij het gebied van de WIC.');
  jo3('B.6.2', [['Rembrandt woonde en werkte in Amsterdam.', true], ['In de Republiek was er meer vrijheid om boeken te drukken dan in veel andere landen.', true], ['De regenten waren arme boeren.', false]],
    'De regenten waren rijke kooplieden uit de steden.');
  vo3('B.6.1', 'Zet deze stappen in de goede volgorde.', ['Kooplieden richten de VOC op', 'Mensen kopen aandelen', 'Schepen varen naar Azië en kopen specerijen', 'De specerijen worden in Europa verkocht', 'De aandeelhouders krijgen een deel van de winst'],
    'Met geld van aandeelhouders konden schepen worden uitgerust. Na verkoop van de lading werd de winst verdeeld.');

  // Tweelingen: deze vragen komen nooit samen in één toets.
  [['Zet deze tijdvakken in de goede volgorde.']].forEach((g, k) => V.filter(q => g.includes(q.v)).forEach(q => { q.tw = 'tw-n3-' + (k + 1); }));
})();
