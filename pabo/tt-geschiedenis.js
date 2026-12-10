/* Pabo op Niveau: vragenbank toelatingstoets geschiedenis.
   Gemaakt bij de leerdoelen uit de SLO-handreiking geschiedenis voor de pabo (domein A vaardigheden, domein B tien tijdvakken).
   mc: het eerste antwoord is het goede (de motor schudt de volgorde). vo: items in de goede volgorde. jo: stellingen met juist (true) of onjuist (false). */
(function () {
  'use strict';
  const V = [];
  const mc = (ld, niv, v, goed, fout, uitleg, extra) => V.push(Object.assign({ soort: 'mc', ld, niv, v, goed, opties: [goed, ...fout], uitleg }, extra || {}));
  const vo = (ld, v, items, uitleg) => V.push({ soort: 'volgorde', ld, niv: 't', v, items, uitleg });
  const jo = (ld, v, stellingen, uitleg) => V.push({ soort: 'jo', ld, niv: 'b', v, stellingen, uitleg });
  const JO = 'Zijn deze stellingen juist of onjuist?';

  // ===== A. Vakgebonden vaardigheden =====
  mc('A.1', 't', 'Waarom is deze bron niet geschikt om te weten te komen wie de watergeuzen echt waren?',
    'De schrijver stond aan de kant van de tegenstanders van de geuzen.',
    ['De bron is te kort om iets over de watergeuzen te zeggen.', 'De bron is geschreven in hetzelfde jaar als de inname.', 'De schrijver gebruikt woorden die we nu niet meer kennen.'],
    'Een Spaanse soldaat was een tegenstander van de geuzen. Zijn oordeel is gekleurd door zijn standpunt: we noemen dat standplaatsgebondenheid. Voor een eerlijk beeld vergelijk je meerdere bronnen.',
    { bron: 'Een Spaanse soldaat schrijft in 1572 over de inname van Den Briel: “De watergeuzen zijn niets dan rovers en ketters.”' });
  mc('A.1', 'b', 'Welke bron is een primaire bron over de Tweede Wereldoorlog, dus een bron uit die tijd zelf?',
    'Het dagboek van Anne Frank', ['Een schoolboek geschiedenis uit 2020', 'Een speelfilm uit 2010 over het verzet', 'Een website over de oorlog uit 2024'],
    'Anne Frank schreef haar dagboek tijdens de oorlog, van 1942 tot 1944. De andere bronnen zijn later gemaakt door mensen die er niet bij waren.');
  mc('A.1', 't', 'Je wilt weten hoe arbeiders rond 1885 in fabrieken werkten. Welke bron is het meest bruikbaar?',
    'Een verslag uit 1887 waarin arbeiders zelf vertellen over hun werk', ['Een schilderij uit 1650 van de werkplaats van een ambachtsman', 'Een geschiedenisboek uit 1960 over de Gouden Eeuw', 'Een krantenartikel uit 1985 over het sluiten van fabrieken'],
    'Een bruikbare bron komt uit de tijd en het onderwerp van je vraag. In 1886 en 1887 hield de Tweede Kamer een onderzoek waarin arbeiders over hun werk vertelden.');
  mc('A.1', 'b', 'Welke zin uit een bron over Napoleon is een mening en geen feit?',
    'Napoleon was de beste leider die Frankrijk ooit heeft gehad.', ['Napoleon werd in 1804 in Parijs tot keizer gekroond.', 'Napoleon verloor in 1815 de Slag bij Waterloo in België.', 'Napoleon stierf in 1821 in ballingschap op Sint-Helena.'],
    'Een feit kun je controleren. “De beste leider” is een oordeel van de schrijver en dus een mening.');
  mc('A.1', 't', 'Wie liet dit affiche in 1943 waarschijnlijk maken?',
    'De Duitse bezetter', ['Het Nederlandse verzet', 'De Nederlandse regering in Londen', 'Koningin Wilhelmina'],
    'Het affiche roept Nederlanders op om in Duitsland te gaan werken. Dat was in het belang van de bezetter. Het verzet en de regering in Londen riepen juist op om dat niet te doen.',
    { bron: 'Een affiche uit 1943: “Werken in Duitsland is werken voor je gezin. Meld je aan!”' });
  jo('A.1', JO, [['Een foto is altijd objectief, want een camera liegt niet.', false], ['Een bron die later gemaakt is, kan toch bruikbaar zijn.', true], ['Bij elke bron vraag je je af wie hem maakte en waarom.', true]],
    'Ook een foto is gekozen en ingekaderd door de maker. Een latere bron, zoals een onderzoek van een historicus, kan heel bruikbaar zijn. Vraag altijd: wie, wanneer, waarom?');

  mc('A.2', 'b', 'In welke eeuw valt het jaar 1648?', '17e eeuw', ['16e eeuw', '18e eeuw', '15e eeuw'],
    'De 17e eeuw loopt van 1601 tot en met 1700. Tel bij de eerste twee cijfers één op: 16 + 1 = 17.');
  mc('A.2', 't', 'Welke jaren horen bij de 5e eeuw voor Christus?', '500 tot en met 401 v.C.', ['400 tot en met 301 v.C.', '600 tot en met 501 v.C.', '401 tot en met 500 n.C.'],
    'Voor Christus tel je terug. De 1e eeuw v.C. is 100 tot en met 1 v.C., dus de 5e eeuw v.C. is 500 tot en met 401 v.C.');
  mc('A.2', 't', 'Keizer Augustus regeerde van 27 v.C. tot 14 n.C. Hoe lang was dat?', '40 jaar', ['41 jaar', '13 jaar', '14 jaar'],
    'Er is geen jaar 0: na 1 v.C. komt direct 1 n.C. Van 27 v.C. tot 1 n.C. is 27 jaar, en dan nog 13 jaar tot 14 n.C. Samen 40 jaar.');
  mc('A.2', 'b', 'De jaren zestig zijn een voorbeeld van een …', 'decennium', ['eeuw', 'millennium', 'tijdvak'],
    'Een decennium is een periode van tien jaar. Een eeuw is honderd jaar en een millennium duizend jaar.');
  mc('A.2', 't', 'Welke gebeurtenis vond het eerst plaats?', 'Willibrord begint de Friezen te bekeren.', ['Karel de Grote wordt tot keizer gekroond.', 'Graaf Floris V wordt vermoord.', 'De Beeldenstorm trekt door de Nederlanden.'],
    'Willibrord kwam rond 690. Karel de Grote werd keizer in 800, Floris V werd vermoord in 1296 en de Beeldenstorm was in 1566.');
  vo('A.2', 'Zet deze gebeurtenissen op de tijdbalk, van vroeg naar laat.', ['Karel de Grote wordt keizer', 'Floris V wordt vermoord', 'De Beeldenstorm', 'De Vrede van Münster'],
    'Karel de Grote werd keizer in 800, Floris V werd vermoord in 1296, de Beeldenstorm was in 1566 en de Vrede van Münster in 1648.');
  vo('A.2', 'Zet deze gebeurtenissen uit de 19e en vroege 20e eeuw in de goede volgorde.', ['De eerste spoorlijn van Nederland', 'De Grondwet van Thorbecke', 'Het Kinderwetje van Van Houten', 'Algemeen kiesrecht voor mannen'],
    'De spoorlijn Amsterdam–Haarlem kwam in 1839, de Grondwet in 1848, het Kinderwetje in 1874 en algemeen mannenkiesrecht in 1917.');

  mc('A.3', 'b', 'In welk tijdvak hoort de Beeldenstorm van 1566?', 'Tijd van ontdekkers en hervormers', ['Tijd van regenten en vorsten', 'Tijd van steden en staten', 'Tijd van pruiken en revoluties'],
    'De tijd van ontdekkers en hervormers loopt van 1500 tot 1600. De Beeldenstorm hoort bij de Reformatie en het begin van de Opstand.');
  mc('A.3', 'b', 'Welke traditionele periode loopt ongeveer van 500 tot 1500?', 'De middeleeuwen', ['De oudheid', 'De nieuwe tijd', 'De prehistorie'],
    'De middeleeuwen beginnen rond de val van het West-Romeinse Rijk (476) en eindigen rond 1500. Daarna begint de nieuwe tijd.');
  mc('A.3', 'b', 'Wanneer eindigt de prehistorie in een gebied?', 'Als mensen daar het schrift gaan gebruiken', ['Als de landbouw daar ontstaat', 'Als de eerste kerken worden gebouwd', 'Als er een koning komt'],
    'De prehistorie is de tijd vóór het schrift. Vanaf het schrift zijn er geschreven bronnen en spreken we van de geschiedenis.');
  mc('A.3', 't', 'Bij welk tijdvak hoort de industriële revolutie als kenmerkend aspect?', 'Tijd van burgers en stoommachines (1800–1900)', ['Tijd van pruiken en revoluties (1700–1800)', 'Tijd van regenten en vorsten (1600–1700)', 'Tijd van wereldoorlogen (1900–1950)'],
    'De industriële revolutie begon in Engeland al in de 18e eeuw, maar het kenmerkend aspect hoort bij de tijd van burgers en stoommachines. In Nederland kwam de industrie vooral na 1850 op gang.');
  mc('A.3', 't', 'In 1813 werd Nederland weer onafhankelijk van Frankrijk. In welk tijdvak valt dat?', 'Tijd van burgers en stoommachines', ['Tijd van pruiken en revoluties', 'Tijd van regenten en vorsten', 'Tijd van wereldoorlogen'],
    '1813 valt tussen 1800 en 1900, dus in de tijd van burgers en stoommachines.');
  jo('A.3', JO, [['De tijd van Grieken en Romeinen valt ongeveer samen met de oudheid.', true], ['De tijd van jagers en boeren valt in de prehistorie.', true], ['De nieuwe tijd begint rond 1800.', false]],
    'De oudheid loopt tot ongeveer 500 n.C., net als de tijd van Grieken en Romeinen. De tijd van jagers en boeren ligt vóór het schrift. De nieuwe tijd begint rond 1500.');

  mc('A.4', 'b', 'Welke zin beschrijft een oorzaak van de Opstand tegen Filips II?', 'Filips II liet protestanten hard vervolgen en wilde meer belasting heffen.', ['Willem van Oranje werd in 1584 in Delft vermoord.', 'Spanje erkende in 1648 de Republiek als zelfstandige staat.', 'In 1602 richtten kooplieden de Verenigde Oost-Indische Compagnie op.'],
    'Een oorzaak gaat vooraf aan de gebeurtenis. De andere drie gebeurden pas tijdens of na de Opstand.');
  mc('A.4', 't', 'In de 19e eeuw kwamen er steeds meer fabrieken met stoommachines. Wat was daarvan een gevolg?', 'Veel mensen trokken van het platteland naar de stad om in fabrieken te werken.', ['Kinderarbeid verdween meteen, want kinderen gingen naar school.', 'De steden werden kleiner, omdat fabrieken op het platteland stonden.', 'Het aantal boeren nam toe, omdat fabrieken veel voedsel nodig hadden.'],
    'Fabrieken stonden vooral in en bij steden. Daar was werk, dus de steden groeiden snel. Kinderarbeid nam eerst juist toe.');
  mc('A.4', 't', 'Wat was de directe aanleiding van de Eerste Wereldoorlog, en dus geen diepere oorzaak?', 'De moord op kroonprins Frans Ferdinand in Sarajevo', ['De wapenwedloop tussen de Europese grootmachten', 'De bondgenootschappen tussen de Europese landen', 'Het felle nationalisme in veel Europese landen'],
    'Een aanleiding is de laatste gebeurtenis die de oorlog laat uitbreken. De wapenwedloop, de bondgenootschappen en het nationalisme waren diepere oorzaken die al jaren speelden.');
  mc('A.4', 'b', 'In 1929 stortte de beurs in New York in. Wat was daarvan een gevolg in Nederland in de jaren dertig?', 'Veel mensen werden werkloos.', ['Nederland werd rijker dan ooit.', 'Nederland kreeg nieuwe koloniën.', 'De slavernij werd afgeschaft.'],
    'De beurskrach leidde tot een wereldwijde crisis. Bedrijven gingen failliet en in Nederland waren in de jaren dertig honderdduizenden mensen werkloos.');
  mc('A.4', 't', 'Rond 1450 werd in Europa de boekdrukkunst uitgevonden. Welk gevolg had dat voor de Reformatie?', 'De ideeën van Luther konden zich snel verspreiden.', ['De paus kreeg meer macht.', 'Er werden minder boeken gelezen.', 'De Bijbel mocht alleen nog in het Latijn verschijnen.'],
    'Met de drukpers konden pamfletten en bijbels snel en goedkoop gemaakt worden. Daardoor verspreidden de ideeën van Luther zich na 1517 razendsnel.');
  jo('A.4', JO, [['Een oorzaak gebeurt altijd vóór het gevolg.', true], ['Een gebeurtenis heeft altijd maar één oorzaak.', false], ['Een gevolg kan zelf weer de oorzaak van iets nieuws worden.', true]],
    'Historische gebeurtenissen hebben meestal meerdere oorzaken. Gevolgen kunnen weer nieuwe ontwikkelingen veroorzaken: zo ontstaat een keten.');

  mc('A.5', 'b', 'Welke uitspraak beschrijft een verandering tussen de 19e eeuw en nu in Nederland?', 'Kinderen moeten nu naar school in plaats van in een fabriek te werken.', ['Nederland had in de 19e eeuw en nu een koning als staatshoofd.', 'Nederland lag toen en nu aan de Noordzee en had havens.', 'De meeste mensen spraken toen en nu Nederlands thuis.'],
    'De andere drie zijn voorbeelden van continuïteit: iets wat gelijk bleef. Kinderarbeid werd vanaf 1874 beperkt en sinds 1901 is er leerplicht.');
  mc('A.5', 't', 'Welke uitspraak beschrijft continuïteit tussen de Republiek in de 17e eeuw en Nederland nu?', 'Handel over zee is voor Nederland nog steeds belangrijk.', ['Nederland is nu een koninkrijk en geen republiek.', 'Vrouwen hebben nu kiesrecht.', 'De VOC bestaat niet meer.'],
    'Continuïteit betekent dat iets hetzelfde bleef. De haven van Rotterdam laat zien dat handel over zee nog altijd belangrijk is. De andere drie zijn veranderingen.');
  mc('A.5', 'b', 'Wat is het belangrijkste verschil tussen een boerendorp rond 3000 v.C. en een kamp van jagers-verzamelaars?', 'Boeren woonden op een vaste plek.', ['Jagers gebruikten geen werktuigen.', 'Boeren aten geen vlees.', 'Jagers leefden alleen, zonder groep.'],
    'Jagers-verzamelaars trokken rond, boeren bleven bij hun akkers en vee. Ook jagers gebruikten werktuigen en leefden in groepen.');
  mc('A.5', 't', 'Een historicus zegt: “Na 1945 veranderde de positie van vrouwen in Nederland sterk.” Welk voorbeeld past daarbij?', 'In 1957 werden getrouwde vrouwen handelingsbekwaam.', ['In 1919 kregen vrouwen in Nederland actief kiesrecht.', 'In 1879 werd Aletta Jacobs de eerste vrouwelijke arts.', 'In 1917 kregen vrouwen in Nederland passief kiesrecht.'],
    'Alle vier zijn waar, maar alleen het voorbeeld over 1957 valt na 1945. De wet die getrouwde vrouwen handelingsbekwaam maakte, ging in 1957 in.');
  mc('A.5', 'b', 'Welke ontwikkeling is een voorbeeld van een snelle verandering?', 'De invoering van de euro als munt in 2002', ['De langzame groei van steden in de middeleeuwen', 'De opkomst van de landbouw in Europa', 'De verspreiding van het christendom in Europa'],
    'De euro kwam op één dag in de plaats van de gulden. De andere ontwikkelingen duurden eeuwen.');
  jo('A.5', JO, [['Continuïteit betekent dat iets in de loop van de tijd gelijk blijft.', true], ['Een verandering gaat altijd snel.', false], ['Als je het verleden met nu vergelijkt, moet je oppassen het niet met de normen van nu te beoordelen.', true]],
    'Veranderingen kunnen snel gaan, zoals bij een revolutie, maar ook heel langzaam. Mensen in het verleden leefden met andere normen; dat noemen we historisch besef.');

  // ===== B.1 Tijd van jagers en boeren (tot 3000 v.C.) =====
  mc('B.1.1', 'b', 'Waarom trokken jagers-verzamelaars steeds verder?', 'Ze volgden het wild en zochten nieuwe plekken met eetbare planten.', ['Ze werden steeds door andere groepen van hun land verdreven.', 'Ze zochten plekken om handel te drijven met boeren.', 'Hun akkers waren uitgeput en gaven geen oogst meer.'],
    'Jagers-verzamelaars leefden van wat de natuur bood. Als het voedsel op een plek op was of het wild verder trok, trokken zij mee. Ze waren nomaden.');
  mc('B.1.2', 'b', 'Wat noemen we de agrarische revolutie?', 'De overgang van jagen en verzamelen naar landbouw en veeteelt', ['De overgang van handwerk naar werken in grote fabrieken', 'De invoering van machines en kunstmest op de boerderij', 'De ontdekking van vuur om eten mee te bereiden'],
    'Agrarisch betekent: te maken met landbouw. De overgang begon ongeveer 10.000 jaar geleden in het Midden-Oosten.');
  mc('B.1.2', 'b', 'Welk gevolg had de agrarische revolutie?', 'Mensen gingen op een vaste plek wonen en er ontstonden dorpen.', ['Mensen gingen in grotere groepen op groot wild jagen.', 'Mensen trokken voortaan vaker rond, op zoek naar akkers.', 'Mensen hoefden geen werktuigen meer te gebruiken.'],
    'Boeren moesten bij hun akkers en vee blijven. Daardoor ontstonden vaste woonplaatsen en dorpen.');
  mc('B.1.2', 't', 'Waarom kon de bevolking groeien nadat de landbouw was ontstaan?', 'Boeren konden meer voedsel maken dan nodig was en een voorraad aanleggen.', ['Er kwamen geneesmiddelen, zodat er geen ziekten meer waren.', 'Mensen gingen weer jagen, zodat er meer vlees was.', 'Het klimaat werd veel warmer, zodat mensen minder ziek werden.'],
    'Door een voedseloverschot konden meer mensen leven. Ook hoefde niet iedereen meer voedsel te verbouwen, zodat er ambachten ontstonden.');
  mc('B.1.2', 'b', 'Wie bouwden de hunebedden in Drenthe?', 'De eerste boeren in dit gebied', ['Jagers-verzamelaars', 'De Romeinen', 'Ridders in de middeleeuwen'],
    'De hunebedden zijn ongeveer 5000 jaar oud. Ze zijn gebouwd door boeren van de trechterbekercultuur, als graven.');
  mc('B.1.2', 't', 'Archeologen vinden op één plek resten van huizen, potten en verkoolde graankorrels. Wat kun je daaruit afleiden?', 'Hier woonden boeren op een vaste plek.', ['Hier kwamen alleen rondtrekkende jagers langs.', 'Hier stond een Romeins legerkamp.', 'Hier lag een middeleeuwse stad.'],
    'Huizen, aardewerk en graan horen bij boeren: zij woonden vast, maakten potten voor hun voorraad en verbouwden graan.');
  jo('B.1.2', JO, [['Jagers-verzamelaars bouwden grote stenen huizen.', false], ['Met de landbouw ontstonden ambachten, zoals pottenbakken en weven.', true], ['De landbouw ontstond voor het eerst in het Midden-Oosten.', true]],
    'Jagers-verzamelaars woonden in hutten of tenten die ze konden achterlaten. De landbouw ontstond in de Vruchtbare Sikkel in het Midden-Oosten.');

  // ===== B.2 Tijd van Grieken en Romeinen (3000 v.C. – 500 n.C.) =====
  mc('B.2.1', 'b', 'Wat is een kenmerk van de Grieks-Romeinse cultuur?', 'Stenen tempels met zuilen en geschreven wetten', ['Hunebedden van grote zwerfkeien als graf', 'Kleine boerendorpen zonder schrift of steden', 'Kastelen met slotgrachten en ophaalbruggen'],
    'Grieken en Romeinen bouwden in steen, schreven veel en hadden steden, wetten en toneel. Hunebedden zijn ouder en kastelen zijn middeleeuws.');
  mc('B.2.1', 'b', 'Wat namen de Romeinen over van de Grieken?', 'Bouwkunst, toneel, filosofie en veel goden', ['Het christendom en de eerste kerken', 'Het leenstelsel en de horigheid', 'Het buskruit en het kompas'],
    'De Romeinen bewonderden de Griekse cultuur. Zeus werd bij hen bijvoorbeeld Jupiter. Het christendom ontstond later en het leenstelsel is middeleeuws.');
  mc('B.2.2', 'b', 'Wat was de limes?', 'De noordgrens van het Romeinse Rijk, langs de Rijn', ['Een Romeinse weg die van Rome naar het noorden liep', 'Een muur die de Romeinen rond de stad Rome bouwden', 'Een Germaanse burcht ten noorden van de Rijn'],
    'Langs de limes stonden forten en wachttorens. Ten zuiden van de Rijn was Romeins gebied, ten noorden woonden onder meer Friezen.');
  mc('B.2.2', 't', 'Hoe kwamen Germanen bij de limes in aanraking met de Romeinse cultuur?', 'Ze ruilden met de Romeinen en gebruikten Romeinse spullen.', ['Ze gingen in Rome wonen en werden daar senator.', 'Ze namen het Latijn over en vergaten hun eigen taal.', 'Ze werden allemaal Romeins burger en betaalden geen belasting.'],
    'Langs de grens werd veel geruild. Germanen dienden ook als soldaat in het Romeinse leger en namen zo gewoonten over.');
  mc('B.2.2', 't', 'Welk voorbeeld laat zien dat de Romeinse cultuur nu nog invloed heeft?', 'Veel Nederlandse woorden komen uit het Latijn, zoals muur (murus).', ['Wij rekenen met de jaartelling van de oude Egyptenaren.', 'Wij schrijven nog steeds met runen van de Germanen.', 'Wij gebruiken het Griekse alfabet in onze taal.'],
    'Met de Romeinen kwamen nieuwe dingen en woorden: muur, straat (strata), kelder en venster komen uit het Latijn.');
  mc('B.2.3', 'b', 'Hoe veranderde de positie van het christendom in het Romeinse Rijk tussen ongeveer 100 en 400 n.C.?', 'Van een verboden en vervolgd geloof werd het de enige toegestane godsdienst.', ['Van de enige toegestane godsdienst werd het een verboden geloof.', 'Het bleef de hele periode verboden, tot het rijk viel.', 'Het was vanaf het begin de godsdienst van de keizer.'],
    'Christenen werden lang vervolgd. In 313 kregen ze vrijheid van godsdienst onder keizer Constantijn en rond 380 werd het christendom de staatsgodsdienst.');
  mc('B.2.3', 'b', 'Welke keizer gaf christenen in 313 vrijheid om hun geloof te belijden?', 'Constantijn', ['Augustus', 'Nero', 'Caligula'],
    'Keizer Constantijn zorgde in 313 met het Edict van Milaan voor godsdienstvrijheid. Onder Nero werden christenen juist vervolgd.');
  jo('B.2.2', JO, [['Nijmegen is ontstaan uit een Romeinse nederzetting.', true], ['Ten noorden van de Rijn woonden Friezen die niet bij het Romeinse Rijk hoorden.', true], ['Athene was de hoofdstad van het Romeinse Rijk.', false]],
    'Nijmegen heette bij de Romeinen Noviomagus. De hoofdstad van het Romeinse Rijk was Rome.');

  // ===== B.3 Tijd van monniken en ridders (500–1000) =====
  mc('B.3.1', 'b', 'Wie was Willibrord?', 'Een Engelse monnik die de Friezen wilde bekeren', ['Een Frankische koning die door de paus tot keizer werd gekroond', 'Een Friese koning die lang vocht tegen de Franken', 'Een ridder die een kruistocht naar Jeruzalem leidde'],
    'Willibrord kwam rond 690 naar de Nederlanden en vestigde zich in Utrecht. Hij werkte samen met de Frankische vorsten.');
  mc('B.3.1', 't', 'Hoe verspreidde het christendom zich na 500 in Europa?', 'Monniken bekeerden vorsten, en het volk volgde vaak hun vorst.', ['De boekdrukkunst maakte de Bijbel voor iedereen beschikbaar.', 'De Romeinse keizer dwong alle volken om christen te worden.', 'Arabische handelaren brachten het geloof mee naar het noorden.'],
    'Zendelingen zoals Willibrord en Bonifatius zochten steun bij vorsten. Liet een koning zich dopen, dan volgden zijn onderdanen vaak.');
  mc('B.3.2', 'b', 'Wie wordt gezien als de stichter van de islam?', 'De profeet Mohammed', ['Keizer Constantijn', 'Karel de Grote', 'Willibrord'],
    'Mohammed leefde van ongeveer 570 tot 632 in Mekka en Medina. Volgens moslims ontving hij de openbaring van de Koran.');
  mc('B.3.2', 'b', 'Waar en wanneer ontstond de islam?', 'Op het Arabisch Schiereiland, in de 7e eeuw', ['In Rome, in de 1e eeuw na Christus', 'In Spanje, in de 10e eeuw na Christus', 'In Perzië, in de 3e eeuw voor Christus'],
    'De islam ontstond rond 610 in Mekka, op het Arabisch Schiereiland.');
  mc('B.3.3', 'b', 'Hoe verspreidde de islam zich in de eerste honderd jaar na Mohammed?', 'Door veroveringen van Arabische legers', ['Doordat Karel de Grote zich tot de islam bekeerde', 'Door kruistochten van ridders uit West-Europa', 'Door ontdekkingsreizen over de Atlantische Oceaan'],
    'Na 632 veroverden Arabische legers grote gebieden. In 711 staken ze over naar Spanje. Ook handel droeg later bij aan de verspreiding.');
  mc('B.3.4', 'b', 'Wat is het hofstelsel?', 'Landbouw op het domein van een heer, met horige boeren', ['Handel tussen steden die samenwerkten in een verbond', 'Een rechtbank aan het hof van de koning of keizer', 'Een stelsel waarin boeren belasting in geld betaalden'],
    'Op een domein werd bijna alles zelf gemaakt. Omdat er weinig handel was, werd er betaald in natura: met producten en werk.');
  mc('B.3.4', 'b', 'Wat is het leenstelsel?', 'Een koning gaf land aan edelen in ruil voor trouw en steun.', ['Boeren leenden geld van rijke kooplieden in de stad.', 'Steden leenden schepen en soldaten uit aan de koning.', 'De koning leende land van de paus en betaalde daarvoor huur.'],
    'De edelen (leenmannen) bestuurden het land namens de koning (leenheer). Ze gaven op hun beurt weer land in leen aan anderen.');
  mc('B.3.4', 'b', 'Wat betekende het dat een boer horig was?', 'Hij was gebonden aan de grond van zijn heer.', ['Hij was een slaaf die door zijn heer verkocht kon worden.', 'Hij was vrij en bezat zelf het land dat hij bewerkte.', 'Hij was soldaat en moest voor de koning gaan vechten.'],
    'Een horige was geen slaaf, maar ook niet vrij. Hij werkte voor de heer en mocht zonder toestemming niet weg of trouwen.');
  mc('B.3.4', 't', 'Waarom gebruikte Karel de Grote het leenstelsel?', 'Zijn rijk was groot en hij kon edelen alleen met land belonen.', ['Hij wilde de horige boeren vrijlaten en eigen land geven.', 'Hij wilde zo de handel met de islamitische wereld stoppen.', 'De paus verplichtte hem daartoe bij zijn kroning in 800.'],
    'Er waren weinig wegen en weinig geld. Land was het belangrijkste bezit. Door land in leen te geven, kreeg Karel bestuurders en soldaten.');
  jo('B.3.4', JO, [['Karel de Grote werd in 800 door de paus tot keizer gekroond.', true], ['In de vroege middeleeuwen was er weinig handel en weinig geld.', true], ['Een horige boer mocht zelf kiezen waar hij ging wonen.', false]],
    'Karel werd op eerste kerstdag 800 in Rome gekroond. Horige boeren waren aan de grond van hun heer gebonden.');

  // ===== B.4 Tijd van steden en staten (1000–1500) =====
  mc('B.4.1', 't', 'Waarom ontstonden er vanaf de 11e eeuw weer meer steden?', 'De landbouw leverde meer op, de bevolking groeide en de handel nam toe.', ['De Romeinen kwamen terug en bouwden de oude steden weer op.', 'Door de boekdrukkunst konden kooplieden beter rekenen.', 'De pest maakte het platteland leeg, zodat iedereen naar de stad trok.'],
    'Door betere landbouw was er een overschot dat verhandeld kon worden. Op handelsplaatsen ontstonden steden. De pest kwam pas in 1347.');
  mc('B.4.1', 'b', 'Wat was de Hanze?', 'Een verbond van handelssteden rond Noordzee en Oostzee', ['Een Duits koningshuis dat over de Oostzeelanden regeerde', 'Een kloosterorde van monniken die handel dreven', 'Een leger van ridders dat de handelsroutes bewaakte'],
    'Hanzesteden zoals Lübeck, Deventer, Kampen en Zwolle werkten samen om hun handel te beschermen.');
  mc('B.4.1', 'b', 'Welke Nederlandse stad was lid van de Hanze?', 'Deventer', ['Rotterdam', 'Den Haag', 'Eindhoven'],
    'Deventer lag aan de IJssel, een belangrijke handelsroute. Ook Kampen, Zwolle en Zutphen waren Hanzesteden.');
  mc('B.4.2', 'b', 'Wat waren stadsrechten?', 'Rechten zoals een eigen bestuur, rechtspraak en een muur', ['Rechten van boeren om hun eigen land te bezitten', 'Regels van de kerk voor het leven in de stad', 'Rechten van de koning om in de stad belasting te heffen'],
    'Met stadsrechten werd een stad zelfstandiger. De burgers mochten zelf veel regelen.');
  mc('B.4.2', 't', 'Waarom gaf een heer zoals graaf Floris V stadsrechten aan een stad?', 'In ruil kreeg hij geld en steun van de rijke burgers.', ['De paus dwong hem daartoe.', 'Hij wilde de handel juist tegengaan.', 'Het kostte hem niets en leverde ook niets op.'],
    'Graven van Holland gaven in de 13e eeuw stadsrechten aan onder meer Haarlem (1245) en Alkmaar (1254). Met de steun van de steden stond een graaf sterker tegenover de adel.');
  mc('B.4.2', 't', 'Wat bedoelde men met de middeleeuwse uitdrukking “stadslucht maakt vrij”?', 'Een horige die lang genoeg in de stad woonde, werd vrij.', ['In de stad was de lucht schoner dan op het platteland.', 'Wie in de stad woonde, hoefde nooit belasting te betalen.', 'In de stad mocht iedereen zelf zijn heer kiezen.'],
    'Wie lang genoeg in een stad woonde zonder door zijn heer te worden teruggehaald, werd een vrije burger.');
  mc('B.4.3', 'b', 'Hoe maakten de Bourgondische hertogen van hun gebieden in de Nederlanden meer één geheel?', 'Ze voerden centraal bestuur in, zoals de Staten-Generaal.', ['Ze gaven elke stad en elk gewest volledige vrijheid.', 'Ze schaften de belastingen af om de steden te winnen.', 'Ze lieten elk gewest een eigen vorst kiezen.'],
    'Filips de Goede riep in 1464 de eerste Staten-Generaal bijeen. Zo begon de staatsvorming en centralisatie in de Nederlanden.');
  mc('B.4.3', 'b', 'Wat bedoelen we met centralisatie?', 'De macht komt meer bij één centraal bestuur te liggen.', ['Steden krijgen meer zelfstandigheid.', 'De macht wordt verdeeld over veel kleine heren.', 'De kerk neemt het bestuur over.'],
    'Bij centralisatie probeert een vorst het hele gebied vanuit één plek te besturen, met dezelfde regels en belastingen.');
  jo('B.4.1', JO, [['Burgers in een middeleeuwse stad waren vaak handelaren of ambachtslieden.', true], ['Gilden waren verenigingen van ambachtslieden met hetzelfde beroep.', true], ['In de middeleeuwen woonde de meerderheid van de mensen in steden.', false]],
    'Ook in de late middeleeuwen woonde het grootste deel van de mensen op het platteland en werkte in de landbouw.');

  // ===== B.5 Tijd van ontdekkers en hervormers (1500–1600) =====
  mc('B.5.1', 'b', 'Wat was een belangrijke reden voor Portugal en Spanje om ontdekkingsreizen te maken?', 'Ze zochten een zeeroute naar Azië om specerijen te halen.', ['Ze wilden de handel van de Hanze op de Oostzee overnemen.', 'Ze vluchtten voor de oorlogen rond de Reformatie.', 'Ze zochten olie en steenkool voor hun werkplaatsen.'],
    'Specerijen waren in Europa heel duur. Wie zelf naar Azië kon varen, hoefde de tussenhandelaren niet te betalen.');
  mc('B.5.1', 't', 'Wat maakte de ontdekkingsreizen technisch mogelijk?', 'Betere schepen, het kompas en het astrolabium', ['De stoommachine, waarmee schepen sneller voeren', 'De telegraaf, waarmee schepen berichten stuurden', 'Het vliegtuig, waarmee de kust werd verkend'],
    'Met de karveel en betere instrumenten konden zeelieden verder van de kust varen en hun positie bepalen.');
  mc('B.5.2', 'b', 'Welke kritiek had Maarten Luther op de katholieke kerk?', 'Hij vond dat je vergeving van zonden niet kon kopen met aflaten.', ['Hij vond dat de paus meer macht over de vorsten moest krijgen.', 'Hij wilde dat de Bijbel alleen in het Latijn gelezen werd.', 'Hij vond dat monniken meer kloosters moesten bouwen.'],
    'In 1517 maakte Luther zijn 95 stellingen bekend. Volgens hem werd je alleen gered door geloof, en moest iedereen de Bijbel in zijn eigen taal kunnen lezen.');
  mc('B.5.2', 'b', 'Wat was een gevolg van de Reformatie?', 'De kerk splitste zich in katholieken en protestanten.', ['Iedereen in Europa werd binnen enkele jaren protestant.', 'De paus kreeg juist meer macht in Noord-Europa.', 'Het christendom werd in grote delen van Europa verboden.'],
    'Door de Reformatie ontstonden protestantse kerken, zoals de lutherse en de calvinistische. Vooral in het zuiden van Europa bleven de meeste mensen katholiek.');
  mc('B.5.2', 'b', 'Wat gebeurde er tijdens de Beeldenstorm van 1566?', 'Protestanten vernielden beelden en schilderijen in katholieke kerken.', ['Katholieken vernielden protestantse kerken en boeken.', 'Spaanse soldaten staken de stad Amsterdam in brand.', 'Kunstenaars staakten omdat ze geen beelden meer mochten maken.'],
    'Calvinisten vonden beelden van heiligen afgoderij. De Beeldenstorm begon in Vlaanderen en trok daarna naar het noorden.');
  mc('B.5.3', 'b', 'Waarom kwamen de Nederlanden in opstand tegen Filips II?', 'Om geloofsvervolging, hogere belastingen en minder eigen rechten', ['Omdat Filips de handel van de steden met Azië verbood', 'Omdat Filips zelf protestant werd en de kerk veranderde', 'Omdat Filips de slavernij in de Nederlanden afschafte'],
    'Filips II was streng katholiek en wilde zijn rijk centraal besturen vanuit Spanje. Steden en edelen vonden dat hun oude rechten werden geschonden.');
  mc('B.5.3', 'b', 'Wat was het Plakkaat van Verlatinghe uit 1581?', 'Een verklaring dat de gewesten Filips II afzetten als vorst', ['Een vredesverdrag tussen de opstandige gewesten en Spanje', 'Een wet die alle handel met Spanje en Portugal verbood', 'De oprichtingsakte van de Verenigde Oost-Indische Compagnie'],
    'Met het Plakkaat zeiden de gewesten: een vorst die zijn onderdanen onderdrukt, mogen we afzetten. Het wordt wel gezien als een vroege onafhankelijkheidsverklaring.');
  mc('B.5.3', 'b', 'In welk jaar erkende Spanje de Republiek der Zeven Verenigde Nederlanden als onafhankelijke staat?', '1648, bij de Vrede van Münster', ['1568, bij de Slag bij Heiligerlee', '1581, bij het Plakkaat van Verlatinghe', '1609, bij het begin van het Twaalfjarig Bestand'],
    'In 1568 begon de Tachtigjarige Oorlog. Pas in 1648, met de Vrede van Münster, erkende Spanje de Republiek.');
  mc('B.5.3', 'b', 'Waarom wordt Willem van Oranje de Vader des Vaderlands genoemd?', 'Hij leidde de Opstand tegen Spanje.', ['Hij was de eerste koning van Nederland.', 'Hij schreef de Grondwet.', 'Hij richtte de VOC op.'],
    'Willem van Oranje leidde de Opstand tot hij in 1584 in Delft werd vermoord. De eerste koning was Willem I, in 1815.');
  jo('B.5.3', JO, [['Karel V was heer van de Nederlanden en ook koning van Spanje.', true], ['De Unie van Utrecht (1579) was een verbond van gewesten tegen Spanje.', true], ['Columbus kwam in 1492 aan in Azië.', false]],
    'Columbus dacht dat hij in Azië was, maar kwam aan in Amerika. Karel V was de vader van Filips II.');
  vo('B.5.3', 'Zet deze gebeurtenissen uit de Opstand in de goede volgorde.', ['De Beeldenstorm', 'De Slag bij Heiligerlee', 'De inname van Den Briel', 'Het Plakkaat van Verlatinghe'],
    'De Beeldenstorm was in 1566, de Slag bij Heiligerlee in 1568, de inname van Den Briel in 1572 en het Plakkaat van Verlatinghe in 1581.');

  // ===== B.6 Tijd van regenten en vorsten (1600–1700) =====
  mc('B.6.1', 'b', 'Waarom werd in 1602 de VOC opgericht?', 'Om samen op Azië te handelen en concurrentie te voorkomen', ['Om de handel in tot slaaf gemaakte mensen te organiseren', 'Om met een eigen vloot oorlog te voeren tegen Engeland', 'Om koloniën en plantages in Noord-Amerika te stichten'],
    'Verschillende compagnieën concurreerden met elkaar, waardoor de prijzen daalden. Samen in de Verenigde Oost-Indische Compagnie konden ze meer winst maken.');
  mc('B.6.1', 'b', 'Wat is handelskapitalisme?', 'Kooplieden investeren in handel om winst te maken.', ['De staat bezit alle bedrijven en verdeelt de winst.', 'Boeren ruilen hun goederen op de markt zonder geld.', 'Arbeiders bezitten samen de fabrieken waarin ze werken.'],
    'Kapitaal is geld dat je investeert. Bij handelskapitalisme gaat het om winst uit handel, zoals bij de VOC.');
  mc('B.6.1', 't', 'Hoe kon iemand in de 17e eeuw meedelen in de winst van de VOC?', 'Door aandelen te kopen', ['Door lid te worden van de adel', 'Door in Azië te gaan wonen', 'Door voor de stadhouder te werken'],
    'De VOC was een van de eerste bedrijven met aandelen. Iedereen die een aandeel kocht, kreeg een deel van de winst: het dividend.');
  mc('B.6.2', 'b', 'Wie bestuurden de steden in de Republiek?', 'Regenten uit rijke burgerfamilies', ['Een koning uit het huis Oranje', 'Bisschoppen van de katholieke kerk', 'Door alle inwoners gekozen arbeiders'],
    'Een kleine groep rijke families verdeelde de bestuursfuncties. Arbeiders hadden geen stemrecht.');
  mc('B.6.3', 'b', 'Waarin was de Republiek in de 17e eeuw anders dan de meeste andere Europese landen?', 'Er was geen koning; regenten en gewesten hadden de macht.', ['Er was een absolute vorst die alle macht in handen had.', 'Alle volwassen inwoners hadden stemrecht.', 'De gereformeerde kerk bestuurde het land.'],
    'De meeste landen hadden een vorst. In de Republiek waren de zeven gewesten grotendeels zelfstandig en hadden regenten veel macht.');
  mc('B.6.3', 't', 'Wat was de rol van de stadhouder in de Republiek?', 'Hij leidde het leger, maar was in dienst van de Staten.', ['Hij was de koning en had de hoogste macht.', 'Hij was het hoofd van de gereformeerde kerk.', 'Hij bestuurde alle steden van zijn gewest alleen.'],
    'De stadhouders kwamen meestal uit het huis Oranje-Nassau. Ze hadden veel aanzien, maar waren geen koning.');
  mc('B.6.2', 't', 'Welk voorbeeld past bij de stedelijke cultuur van de 17e eeuw in de Republiek?', 'Rijke burgers lieten schilderijen maken van hun familie en hun stad.', ['Ridders hielden toernooien op de binnenplaats van hun kasteel.', 'Monniken schreven in kloosters alle boeken met de hand over.', 'Arbeiders werkten in grote fabrieken met stoommachines.'],
    'Schilders zoals Rembrandt en Vermeer werkten voor burgers. Zij wilden portretten, stadsgezichten en stillevens aan de muur.');
  mc('B.6.4', 'b', 'Wat is absolutisme?', 'Een vorst heeft alle macht, zonder controle.', ['Het volk kiest zelf de regering en het parlement.', 'De macht ligt bij de steden en hun burgers.', 'De paus bestuurt het land via de bisschoppen.'],
    'Een absolute vorst maakt de wetten, int de belastingen en is de hoogste rechter. Hij vindt dat hij zijn macht van God heeft gekregen.');
  mc('B.6.4', 'b', 'Welke vorst is een bekend voorbeeld van absolutisme?', 'Lodewijk XIV', ['Willem van Oranje', 'Johan de Witt', 'Michiel de Ruyter'],
    'Lodewijk XIV regeerde van 1643 tot 1715. Hij wordt de Zonnekoning genoemd.');
  mc('B.6.4', 't', 'Hoe liet Lodewijk XIV zijn macht zien?', 'Hij liet Versailles bouwen en hield de edelen dicht bij zich.', ['Hij liet het parlement elk jaar opnieuw kiezen door het volk.', 'Hij gaf de steden veel vrijheid om zichzelf te besturen.', 'Hij liet zich door de Staten-Generaal benoemen tot stadhouder.'],
    'In Versailles hielden edelen zich bezig met feesten en etiquette in plaats van met verzet tegen de koning.');
  jo('B.6.3', JO, [['Johan de Witt was raadpensionaris van Holland.', true], ['In het Rampjaar 1672 werd de Republiek aangevallen door Frankrijk, Engeland, Münster en Keulen.', true], ['De VOC handelde vooral op Zuid-Amerika.', false]],
    'De VOC handelde op Azië. Voor Amerika en West-Afrika was er de West-Indische Compagnie (WIC).');

  // ===== B.7 Tijd van pruiken en revoluties (1700–1800) =====
  mc('B.7.1', 'b', 'Wat was de driehoekshandel?', 'Goederen naar Afrika, tot slaaf gemaakte mensen naar Amerika, suiker naar Europa', ['Handel tussen Amsterdam, Rotterdam en Middelburg en de steden aan de Oostzee', 'Handel van de VOC, de WIC en de Hanze samen op Azië', 'Handel in specerijen tussen Azië, Afrika en Australië'],
    'De route had de vorm van een driehoek: Europa, Afrika, Amerika en terug. Ook Nederland deed mee aan deze handel.');
  mc('B.7.1', 'b', 'Waarom werden tot slaaf gemaakte Afrikanen naar Amerika gebracht?', 'Om te werken op plantages, bijvoorbeeld in Suriname', ['Om in fabrieken in Europa te werken', 'Om als soldaat in Europese oorlogen te vechten', 'Om in Amerika een eigen stad te stichten'],
    'Plantagehouders hadden veel goedkope arbeidskrachten nodig. Tot slaaf gemaakte mensen werden als bezit behandeld en hadden geen rechten.');
  mc('B.7.2', 'b', 'Wat is abolitionisme?', 'De beweging die de slavernij wilde afschaffen', ['De beweging voor vrouwenkiesrecht', 'Het streven naar absolute macht', 'De handel in tot slaaf gemaakte mensen'],
    'Abolitie betekent afschaffing. De beweging kwam op aan het eind van de 18e eeuw, vooral in Engeland.');
  mc('B.7.2', 't', 'Welk motief speelde mee bij de afschaffing van de slavernij?', 'Het idee dat alle mensen gelijkwaardig zijn, uit de Verlichting en het christendom', ['Op de plantages kwamen machines, dus er waren geen arbeiders meer nodig.', 'Tot slaaf gemaakte mensen kostten de plantagehouders niets.', 'De paus verbood alle handel.'],
    'Verlichte ideeën over gelijkheid en christelijke overtuigingen speelden mee. Ook verzet en opstanden van tot slaaf gemaakte mensen zetten druk.');
  mc('B.7.2', 'b', 'In welk jaar schafte Nederland de slavernij in Suriname en op de Antillen af?', '1863', ['1795', '1813', '1917'],
    'Op 1 juli 1863 werd de slavernij afgeschaft. Dat herdenken we met Keti Koti. In Suriname moesten de mensen daarna nog tien jaar onder staatstoezicht werken.');
  mc('B.7.3', 'b', 'Wat vonden denkers van de Verlichting?', 'Gebruik je verstand, verdeel de macht en iedereen heeft rechten.', ['De koning heeft zijn macht van God en mag alles beslissen.', 'Je moet in alles doen wat de kerk en de paus zeggen.', 'Alleen de adel mag nadenken en beslissen over politiek.'],
    'Verlichtingsdenkers zoals Montesquieu en Rousseau stelden de macht van koning en kerk ter discussie.');
  mc('B.7.3', 'b', 'Welke denker bedacht de scheiding der machten (trias politica)?', 'Montesquieu', ['Lodewijk XIV', 'Maarten Luther', 'Karl Marx'],
    'Montesquieu vond dat de wetgevende, uitvoerende en rechterlijke macht bij verschillende personen moeten liggen. Zo kan niemand de baas spelen over alles.');
  mc('B.7.4', 'b', 'Wat was een gevolg van de Franse Revolutie van 1789?', 'De rechten van de mens werden vastgelegd en de koning verloor macht.', ['Frankrijk kreeg een absolute koning met meer macht dan ooit.', 'De slavernij werd voorgoed in heel Europa afgeschaft.', 'Frankrijk werd een protestants land met een staatskerk.'],
    'In 1789 werd de Verklaring van de rechten van de mens en de burger aangenomen. Later werd de koning afgezet en terechtgesteld.');
  mc('B.7.4', 'b', 'Wat wilden de patriotten in de Republiek rond 1780?', 'Meer invloed voor burgers, minder macht voor de stadhouder', ['Een sterkere stadhouder met de macht van een koning', 'Weer onder Spaans bestuur, zoals vóór de Opstand', 'Het opheffen van de VOC en de WIC'],
    'De patriotten waren geïnspireerd door de Verlichting en de Amerikaanse onafhankelijkheid. De prinsgezinden steunden juist de stadhouder.');
  mc('B.7.4', 'b', 'Wat gebeurde er in 1795 in Nederland?', 'De Bataafse Republiek werd uitgeroepen en de stadhouder vluchtte.', ['Nederland werd een koninkrijk met Willem I als koning.', 'De Vrede van Münster maakte een einde aan de oorlog.', 'De slavernij werd in de koloniën afgeschaft.'],
    'Stadhouder Willem V vluchtte naar Engeland. De patriotten kwamen aan de macht in de Bataafse Republiek.');
  jo('B.7.4', JO, [['In 1796 kregen Joden in de Bataafse Republiek gelijke burgerrechten.', true], ['Napoleon maakte zijn broer Lodewijk in 1806 koning van Holland.', true], ['De Franse Revolutie begon in 1815 met de bestorming van de Bastille.', false]],
    'De Bastille werd bestormd op 14 juli 1789. In 1815 verloor Napoleon bij Waterloo.');

  // ===== B.8 Tijd van burgers en stoommachines (1800–1900) =====
  mc('B.8.1', 'b', 'Wat regelde de Grondwet van 1848?', 'De ministers werden verantwoordelijk, niet de koning.', ['Alle mannen en vrouwen kregen kiesrecht voor de Kamer.', 'De koning kreeg weer meer macht over de wetten.', 'De Eerste Kamer werd afgeschaft.'],
    'Sinds 1848 is de koning onschendbaar en zijn de ministers verantwoordelijk. De Tweede Kamer werd voortaan rechtstreeks gekozen, maar alleen door rijke mannen.');
  mc('B.8.1', 'b', 'Wie schreef de grondwetsherziening van 1848?', 'Thorbecke', ['Willem I', 'Aletta Jacobs', 'Multatuli'],
    'Johan Rudolph Thorbecke was een liberale politicus. Koning Willem II ging akkoord uit angst voor revoluties zoals elders in Europa.');
  mc('B.8.2', 'b', 'Wat is een parlementair stelsel?', 'Een stelsel waarin de regering het vertrouwen van het parlement nodig heeft', ['Een stelsel waarin de koning alleen en zonder parlement de wetten maakt', 'Een stelsel waarin het volk geen vertegenwoordigers kiest', 'Een stelsel waarin de kerk en de adel regeren'],
    'Zegt de meerderheid van het parlement het vertrouwen op, dan moet een minister of het kabinet aftreden.');
  mc('B.8.1', 't', 'Waardoor kreeg de burgerij in de 19e eeuw steeds meer politieke invloed?', 'Het kiesrecht werd uitgebreid en de koning kreeg minder macht.', ['De adel kreeg steeds meer zetels in het parlement.', 'De stadhouder kwam terug en deelde de macht.', 'Er kwamen minder verkiezingen en meer koninklijke besluiten.'],
    'Eerst mochten alleen rijke mannen stemmen (censuskiesrecht). Na uitbreidingen in 1887 en 1896 kwam in 1917 algemeen kiesrecht voor mannen.');
  mc('B.8.3', 'b', 'Welke uitvinding was het belangrijkst voor de industriële revolutie?', 'De stoommachine', ['De boekdrukkunst', 'Het kompas', 'De computer'],
    'De stoommachine verving spierkracht, wind- en waterkracht. Machines konden zo overal en de hele dag draaien.');
  mc('B.8.3', 'b', 'In welk jaar reed de eerste trein in Nederland, tussen Amsterdam en Haarlem?', '1839', ['1789', '1869', '1900'],
    'De Arend reed op 20 september 1839 van Amsterdam naar Haarlem.');
  mc('B.8.4', 'b', 'Hoe waren de leefomstandigheden van veel fabrieksarbeiders rond 1870?', 'Lange werkdagen, lage lonen en slechte woningen', ['Korte werkdagen en een vrije zaterdag', 'Ruime huizen met een tuin buiten de stad', 'Gratis zorg en een pensioen van de staat'],
    'Werkdagen van twaalf uur of langer waren gewoon. Gezinnen woonden in krotten of kelders en ziekten verspreidden zich snel.');
  mc('B.8.4', 'b', 'Wat regelde het Kinderwetje van Van Houten uit 1874?', 'Kinderen onder de 12 jaar mochten niet meer in fabrieken werken.', ['Alle kinderen moesten naar de middelbare school.', 'Kinderen kregen kiesrecht.', 'Alle kinderarbeid, ook op de boerderij, werd verboden.'],
    'Het was een eerste stap. Op het land en in de huishouding mochten kinderen nog wel werken.');
  mc('B.8.4', 't', 'Wanneer ging in Nederland de leerplicht in?', '1901', ['1848', '1874', '1945'],
    'De leerplichtwet werd in 1900 aangenomen en ging in 1901 in: kinderen van 6 tot 12 jaar moesten naar school.');
  mc('B.8.5', 'b', 'Waarvoor zette Aletta Jacobs zich in?', 'Voor de rechten van vrouwen, zoals vrouwenkiesrecht', ['Voor de afschaffing van de monarchie in Nederland', 'Voor de aanleg van spoorwegen door heel het land', 'Voor meer macht van de kerk in het onderwijs'],
    'Aletta Jacobs was de eerste vrouw die in Nederland aan een universiteit studeerde en arts werd. Ze streed voor vrouwenkiesrecht.');
  mc('B.8.5', 't', 'Wat is het verband tussen de industriële revolutie en de opkomst van het socialisme?', 'Slechte arbeidsomstandigheden leidden tot een beweging voor de rechten van arbeiders.', ['Fabriekseigenaren begonnen het socialisme om meer winst te maken.', 'Socialisten wilden alle stoommachines verbieden en weer met de hand werken.', 'Het socialisme ontstond al in de middeleeuwen bij de gilden.'],
    'Socialisten wilden betere lonen, kortere werkdagen en kiesrecht voor arbeiders. Er kwamen vakbonden en arbeiderspartijen.');
  mc('B.8.6', 'b', 'Wat is modern imperialisme?', 'Europese landen veroverden en bestuurden grote delen van Afrika en Azië.', ['Handel drijven vanuit een paar forten aan de kust, zoals de VOC deed', 'Het streven van een vorst naar absolute macht', 'De samenwerking tussen landen in Europa'],
    'Bij het moderne imperialisme ging het niet meer alleen om handelsposten. Europese landen veroverden en bestuurden hele gebieden, ook het binnenland.');
  mc('B.8.7', 't', 'Waarom waren koloniën belangrijk voor industriële landen?', 'Ze leverden grondstoffen en waren afzetmarkten voor producten.', ['Ze leverden vooral arbeiders voor de Europese fabrieken.', 'Ze leverden niets op en kostten alleen maar geld.', 'Ze waren vooral bedoeld als vakantiegebied.'],
    'Fabrieken hadden veel grondstoffen nodig. In de koloniën konden ze ook hun producten verkopen.');
  mc('B.8.6', 'b', 'Wat liet Multatuli zien in zijn boek Max Havelaar uit 1860?', 'Hoe de bevolking van Java werd uitgebuit', ['Hoe goed het leven in Indië was voor iedereen', 'Hoe de VOC in 1602 werd opgericht', 'Hoe Nederland Indië in 1949 verloor'],
    'Multatuli (Eduard Douwes Dekker) was ambtenaar op Java. Zijn boek leidde tot discussie over het koloniale beleid.');
  mc('B.8.6', 't', 'Welke rol speelde nationalisme bij het moderne imperialisme?', 'Landen wilden hun macht tonen met zoveel mogelijk koloniën.', ['Landen wilden hun koloniën zo snel mogelijk vrijlaten.', 'Nationalisme betekent dat landen nauw samenwerken.', 'Nationalisme speelde pas na 1950 een rol.'],
    'Koloniën gaven aanzien. Landen als Groot-Brittannië, Frankrijk en Duitsland wedijverden om grondgebied.');
  jo('B.8.1', JO, [['In 1917 kregen alle mannen kiesrecht en konden vrouwen gekozen worden.', true], ['In 1919 kregen vrouwen ook het recht om te stemmen.', true], ['De Grondwet van 1848 gaf vrouwen stemrecht.', false]],
    'Vrouwen kregen in 1917 passief kiesrecht (gekozen worden) en in 1919 actief kiesrecht (stemmen).');

  // ===== B.9 Tijd van wereldoorlogen (1900–1950) =====
  mc('B.9.1', 'b', 'Wat was een gevolg van de wereldcrisis in de jaren dertig?', 'Massale werkloosheid en armoede', ['Een grote economische groei', 'De afschaffing van de monarchie in Nederland', 'Meer handel tussen landen'],
    'Na de beurskrach van 1929 daalden de handel en de productie sterk. Miljoenen mensen werden werkloos.');
  mc('B.9.1', 't', 'Hoe hielp de crisis van de jaren dertig Hitler aan de macht?', 'Werkloze en ontevreden Duitsers geloofden zijn beloftes.', ['Hitler had de Eerste Wereldoorlog voor Duitsland gewonnen.', 'De geallieerden benoemden Hitler na de oorlog.', 'Hitler pleegde in 1918 een geslaagde staatsgreep.'],
    'In tijden van crisis zochten veel mensen een sterke leider. De NSDAP werd in 1932 de grootste partij en Hitler werd in januari 1933 rijkskanselier.');
  mc('B.9.2', 'b', 'Wat is een kenmerk van het nationaalsocialisme?', 'Een sterke leider, rassenleer en haat tegen Joden', ['Een democratie met vrije verkiezingen', 'Gelijke rechten voor alle mensen', 'Vrijheid van meningsuiting en pers'],
    'De nazi’s schaften de democratie af, verboden andere partijen en vervolgden Joden en andere groepen.');
  mc('B.9.2', 'b', 'In welk jaar kwam Hitler aan de macht in Duitsland?', '1933', ['1929', '1939', '1945'],
    'Hitler werd op 30 januari 1933 rijkskanselier. In 1939 begon de Tweede Wereldoorlog.');
  mc('B.9.3', 'b', 'Wat waren de Neurenberger rassenwetten van 1935?', 'Wetten die Joden hun burgerrechten afnamen', ['Wetten om de werkloosheid te bestrijden', 'Wetten om nazi’s na de oorlog te straffen', 'Wetten over de bouw van snelwegen'],
    'Met deze wetten werden Joden in Duitsland tweederangsburgers. Het was een stap in de vervolging die uitliep op de Holocaust.');
  vo('B.9.3', 'Zet deze stappen in de Jodenvervolging in Nederland in de goede volgorde.', ['Joodse ambtenaren worden ontslagen', 'De Februaristaking in Amsterdam', 'Joden moeten een gele ster dragen', 'De treinen vanuit Westerbork naar Auschwitz beginnen te rijden'],
    'Het ontslag van Joodse ambtenaren was in november 1940, de Februaristaking in 1941, de Jodenster kwam in mei 1942 en de deportaties begonnen in juli 1942.');
  mc('B.9.3', 'b', 'Wat was de Februaristaking van 1941?', 'Een protest in Amsterdam tegen de razzia’s op Joden', ['Een staking van boeren tegen hoge belastingen', 'Een protest van vrouwen voor kiesrecht', 'Een staking van arbeiders voor hogere lonen'],
    'Op 25 en 26 februari 1941 legden duizenden mensen het werk neer. Het was het eerste grote openlijke protest tegen de Jodenvervolging in bezet Europa.');
  mc('B.9.4', 'b', 'Wat is collaboratie?', 'Samenwerken met de vijand, zoals de NSB deed', ['Verzet plegen tegen de Duitse bezetter', 'Onderduikers verbergen en eten geven', 'Vluchten naar Engeland om te helpen'],
    'Collaborateurs werkten mee met de Duitse bezetter. Na de oorlog werden velen van hen berecht.');
  mc('B.9.4', 't', 'Welk voorbeeld past bij aanpassing tijdens de bezetting?', 'Gewoon doorwerken en de regels van de bezetter volgen', ['Een verzetskrant maken en in de buurt verspreiden', 'Lid worden van de NSB of de SS', 'Joodse onderduikers in huis nemen'],
    'De meeste Nederlanders pasten zich aan. Ze deden niet actief mee met de bezetter, maar boden ook geen verzet.');
  mc('B.9.4', 't', 'Welk voorbeeld past bij verzet?', 'Onderduikers aan voedselbonnen helpen', ['Lid worden van de NSB', 'Joodse buren aangeven bij de politie', 'Werken bij de Duitse politie'],
    'Onderduikers hadden geen bonnen en konden dus geen eten kopen. Verzetsmensen overvielen bijvoorbeeld distributiekantoren.');
  mc('B.9.4', 'b', 'Wanneer werd Nederland bevrijd?', 'Het zuiden in 1944, de rest in mei 1945', ['Heel Nederland tegelijk op 5 mei 1945', 'Heel Nederland in augustus 1945', 'Heel Nederland in september 1944'],
    'Na de Slag om Arnhem in september 1944 bleef het noorden en westen bezet. Op 5 mei 1945 capituleerden de Duitsers in Nederland.');
  mc('B.9.4', 'b', 'Wat was de Hongerwinter?', 'De winter van 1944–1945 met grote voedseltekorten in het westen', ['De strenge winter van 1963 met de Elfstedentocht', 'De crisisjaren na de beurskrach van 1929', 'De eerste oorlogswinter van 1940–1941 in heel Nederland'],
    'Door de spoorwegstaking, een Duitse blokkade en de strenge winter kwam er in het westen nauwelijks voedsel. Ongeveer 20.000 mensen stierven.');
  jo('B.9.4', JO, [['Duitsland viel Nederland binnen op 10 mei 1940.', true], ['Na het bombardement op Rotterdam gaf het Nederlandse leger zich over.', true], ['De Tweede Wereldoorlog begon met de aanval op Pearl Harbor.', false]],
    'De oorlog begon in Europa op 1 september 1939 met de Duitse inval in Polen. Pearl Harbor (1941) trok de Verenigde Staten de oorlog in.');

  // ===== B.10 Tijd van televisie en computer (1950–heden) =====
  mc('B.10.1', 'b', 'Wanneer erkende Nederland de onafhankelijkheid van Indonesië?', '1949', ['1945', '1962', '1975'],
    'Indonesië riep zich op 17 augustus 1945 onafhankelijk uit. Na een gewapende strijd droeg Nederland op 27 december 1949 de soevereiniteit over.');
  mc('B.10.1', 'b', 'Wie riep in 1945 de onafhankelijkheid van Indonesië uit?', 'Soekarno', ['Multatuli', 'Van Heutsz', 'Wilhelmina'],
    'Soekarno en Hatta waren leiders van de nationalistische beweging. Soekarno werd de eerste president.');
  mc('B.10.1', 't', 'Welke rol speelde de nationalistische beweging in Indonesië?', 'Ze streefde naar onafhankelijkheid en riep die in 1945 uit.', ['Ze wilde dat Indonesië altijd bij Nederland bleef.', 'Ze ontstond pas na de onafhankelijkheid in 1949.', 'Ze kreeg de onafhankelijkheid zonder enig conflict.'],
    'De beweging groeide vanaf het begin van de 20e eeuw. Na de Japanse bezetting greep zij haar kans. Nederland voerde daarna twee grote militaire acties.');
  mc('B.10.1', 'b', 'Wanneer werd Suriname onafhankelijk?', '1975', ['1863', '1949', '2010'],
    'Suriname werd op 25 november 1975 onafhankelijk. In 1863 werd de slavernij afgeschaft.');
  mc('B.10.2', 'b', 'Wat was de Koude Oorlog?', 'Spanning tussen de VS en de Sovjet-Unie, zonder directe oorlog', ['De oorlog tussen Nederland en Indonesië na 1945', 'De strijd in Noorwegen in de Tweede Wereldoorlog', 'Een oorlog tussen Frankrijk en Duitsland in de winter'],
    'De supermachten bewapenden zich met kernwapens, maar vochten niet rechtstreeks tegen elkaar. Wel waren er oorlogen elders, zoals in Korea en Vietnam.');
  mc('B.10.2', 'b', 'Waar stond de Berlijnse Muur voor?', 'De scheiding tussen het communistische Oosten en het Westen', ['De grens tussen Frankrijk en Duitsland na de Tweede Wereldoorlog', 'De bescherming van de stad tegen aanvallen', 'Het einde van de Eerste Wereldoorlog in 1918'],
    'De muur werd in 1961 gebouwd om te voorkomen dat Oost-Duitsers naar het Westen vluchtten.');
  mc('B.10.2', 'b', 'In welk jaar viel de Berlijnse Muur?', '1989', ['1961', '1945', '1991'],
    'De muur viel op 9 november 1989. In 1961 werd hij gebouwd en in 1991 viel de Sovjet-Unie uiteen.');
  mc('B.10.2', 't', 'Welke organisatie richtten de Verenigde Staten en West-Europese landen in 1949 op als bondgenootschap tegen de Sovjet-Unie?', 'De NAVO', ['Het Warschaupact', 'De Verenigde Naties', 'De Europese Unie'],
    'De NAVO is een militair bondgenootschap. Het Warschaupact (1955) was het bondgenootschap van de Sovjet-Unie en haar bondgenoten.');
  mc('B.10.3', 'b', 'Wat was de verzuiling?', 'Verdeling in groepen met eigen scholen, kranten en omroepen', ['Het bouwen van zuilen bij nieuwe kerken en paleizen', 'De verdeling van Nederland in twaalf provincies', 'Een periode met veel overstromingen langs de kust'],
    'Mensen leefden grotendeels binnen hun eigen zuil. Vanaf de jaren zestig nam de verzuiling snel af.');
  mc('B.10.3', 't', 'Wat veranderde er in Nederland vanaf de jaren zestig?', 'De verzuiling nam af en mensen kregen meer vrijheid.', ['De verzuiling werd juist sterker dan ooit.', 'Vrouwen verloren het kiesrecht dat ze hadden.', 'Kerken kregen meer invloed op de politiek.'],
    'Door welvaart, televisie en een jonge generatie die zich verzette tegen gezag, veranderden normen en waarden snel.');
  mc('B.10.3', 't', 'Waardoor werd Nederland na 1960 een meer pluriforme samenleving?', 'Door migratie, onder meer uit Turkije, Marokko en Suriname', ['Doordat iedereen hetzelfde geloof aannam', 'Doordat de grenzen voor migranten dichtgingen', 'Doordat de televisie alleen nog Nederlands uitzond'],
    'Pluriform betekent veelvormig. Door migratie kwamen er meer culturen, talen en godsdiensten in Nederland.');
  jo('B.10.3', JO, [['De welvaart in Nederland groeide sterk na de Tweede Wereldoorlog.', true], ['In 1957 kwam de AOW, een pensioen voor iedereen vanaf 65 jaar.', true], ['De Koude Oorlog eindigde met een kernoorlog.', false]],
    'De Koude Oorlog eindigde zonder kernoorlog, met de val van de Muur in 1989 en het uiteenvallen van de Sovjet-Unie in 1991.');

  window.TT = {
    vak: 'geschiedenis', vakNaam: 'geschiedenis', sleutel: 'pabo-gs-v1', groepWoord: 'vaardigheid of tijdvak',
    domeinen: { A: 'A. Historische vaardigheden', B: 'B. De tien tijdvakken' },
    groepen: [
      { id: 'A.1', dom: 'A', naam: 'Werken met bronnen' },
      { id: 'A.2', dom: 'A', naam: 'De tijdbalk gebruiken' },
      { id: 'A.3', dom: 'A', naam: 'Tijdvakken en perioden' },
      { id: 'A.4', dom: 'A', naam: 'Oorzaak en gevolg' },
      { id: 'A.5', dom: 'A', naam: 'Continuïteit en verandering' },
      { id: 'B.1', dom: 'B', naam: 'Tijd van jagers en boeren (tot 3000 v.C.)' },
      { id: 'B.2', dom: 'B', naam: 'Tijd van Grieken en Romeinen (3000 v.C.–500)' },
      { id: 'B.3', dom: 'B', naam: 'Tijd van monniken en ridders (500–1000)' },
      { id: 'B.4', dom: 'B', naam: 'Tijd van steden en staten (1000–1500)' },
      { id: 'B.5', dom: 'B', naam: 'Tijd van ontdekkers en hervormers (1500–1600)' },
      { id: 'B.6', dom: 'B', naam: 'Tijd van regenten en vorsten (1600–1700)' },
      { id: 'B.7', dom: 'B', naam: 'Tijd van pruiken en revoluties (1700–1800)' },
      { id: 'B.8', dom: 'B', naam: 'Tijd van burgers en stoommachines (1800–1900)' },
      { id: 'B.9', dom: 'B', naam: 'Tijd van wereldoorlogen (1900–1950)' },
      { id: 'B.10', dom: 'B', naam: 'Tijd van televisie en computer (1950–nu)' }
    ],
    doelen: {
      'A.1': 'Bronnen beoordelen op betrouwbaarheid en bruikbaarheid en het standpunt van de maker herkennen.',
      'A.2': 'Gebeurtenissen en personen op de tijdbalk plaatsen, met eeuw, decennium, v.C. en n.C.',
      'A.3': 'Gebeurtenissen plaatsen in de tien tijdvakken en in de traditionele perioden.',
      'A.4': 'Oorzaken en gevolgen van historische gebeurtenissen onderscheiden.',
      'A.5': 'Perioden met elkaar en met nu vergelijken: continuïteit en verandering.',
      'B.1.1': 'Uitleggen waarom jagers-verzamelaars rondtrokken.',
      'B.1.2': 'De veranderingen door de agrarische revolutie toelichten.',
      'B.2.1': 'De Grieks-Romeinse cultuur herkennen en beschrijven.',
      'B.2.2': 'De invloed van de Grieks-Romeinse cultuur op de Germanen beschrijven (de limes).',
      'B.2.3': 'De ontwikkeling van het christendom in het Romeinse Rijk beschrijven.',
      'B.3.1': 'De verspreiding van het christendom in Europa beschrijven (Willibrord).',
      'B.3.2': 'Het ontstaan van de islam beschrijven.',
      'B.3.3': 'De verspreiding van de islam beschrijven.',
      'B.3.4': 'Hofstelsel, leenstelsel en horigheid uitleggen (Karel de Grote).',
      'B.4.1': 'De opkomst van handel en steden uitleggen (Hanze).',
      'B.4.2': 'Uitleggen waarom steden zelfstandiger werden (Floris V).',
      'B.4.3': 'Het begin van staatsvorming beschrijven aan de hand van de Bourgondiërs.',
      'B.5.1': 'Redenen voor de ontdekkingsreizen uitleggen.',
      'B.5.2': 'Ideeën en gevolgen van de Reformatie beschrijven (Beeldenstorm).',
      'B.5.3': 'Uitleggen hoe de Opstand leidde tot een onafhankelijke Republiek (Willem van Oranje).',
      'B.6.1': 'Verband leggen tussen overzeese handel, handelskapitalisme en wereldeconomie (VOC).',
      'B.6.2': 'Burgerlijk bestuur en stedelijke cultuur in de Republiek beschrijven.',
      'B.6.3': 'Uitleggen waarin de staatsinrichting van de Republiek afweek van andere landen.',
      'B.6.4': 'Kenmerken van het absolutisme beschrijven.',
      'B.7.1': 'Slavenhandel en slavernij beschrijven.',
      'B.7.2': 'Motieven voor de afschaffing van slavenhandel en slavernij toelichten.',
      'B.7.3': 'Ideeën van de Verlichting beschrijven.',
      'B.7.4': 'Grondrechten en burgerinvloed in de Franse en de Bataafse Revolutie beschrijven (patriotten).',
      'B.8.1': 'Uitleggen hoe de burgerij meer politieke invloed kreeg (Grondwet 1848).',
      'B.8.2': 'Uitleggen wat een parlementair stelsel is.',
      'B.8.3': 'Kenmerken van de industriële revolutie beschrijven (eerste spoorlijn).',
      'B.8.4': 'Gevolgen voor arbeiders toelichten (kinderarbeid).',
      'B.8.5': 'Verband leggen tussen industrialisatie en emancipatiebewegingen (Aletta Jacobs).',
      'B.8.6': 'Modern imperialisme en nationalisme beschrijven (Max Havelaar).',
      'B.8.7': 'Uitleggen waarom grondstoffen en afzetmarkten belangrijk waren voor het imperialisme.',
      'B.9.1': 'Gevolgen van de crisis van de jaren dertig beschrijven.',
      'B.9.2': 'Kenmerken van het nationaalsocialisme beschrijven.',
      'B.9.3': 'De Jodenvervolging beschrijven.',
      'B.9.4': 'Nederland in de Tweede Wereldoorlog beschrijven: collaboratie, verzet en aanpassing.',
      'B.10.1': 'De rol van nationalistische bewegingen bij de dekolonisatie uitleggen.',
      'B.10.2': 'De spanningen in de Koude Oorlog beschrijven.',
      'B.10.3': 'Economische en sociaal-culturele veranderingen in Nederland vanaf de jaren zestig beschrijven.'
    },
    // Instaptoets: 20 vragen, uit elk onderdeel minstens één.
    instap: { 'A.1': 1, 'A.2': 2, 'A.3': 1, 'A.4': 1, 'A.5': 1, 'B.1': 1, 'B.2': 1, 'B.3': 1, 'B.4': 1, 'B.5': 2, 'B.6': 2, 'B.7': 2, 'B.8': 2, 'B.9': 1, 'B.10': 1 },
    // Proeftoets: 60 meerkeuzevragen. Vaardigheden 15, tijdvakken 45 naar het aantal leerdoelen per tijdvak.
    proef: { 'A.1': 3, 'A.2': 3, 'A.3': 3, 'A.4': 3, 'A.5': 3, 'B.1': 3, 'B.2': 4, 'B.3': 5, 'B.4': 4, 'B.5': 5, 'B.6': 5, 'B.7': 5, 'B.8': 7, 'B.9': 4, 'B.10': 3 },
    vragen: V
  };
})();
