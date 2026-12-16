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
    ['De bron is veel te kort om iets over de watergeuzen te kunnen zeggen.', 'De bron is geschreven in hetzelfde jaar als de inname.', 'De schrijver gebruikt woorden die we nu niet meer kennen.'],
    'Een Spaanse soldaat was een tegenstander van de geuzen. Zijn oordeel is gekleurd door zijn standpunt: we noemen dat standplaatsgebondenheid. Voor een eerlijk beeld vergelijk je meerdere bronnen.',
    { bron: 'Een verzonnen voorbeeld: een Spaanse soldaat schrijft in 1572 over de inname van Den Briel: “De watergeuzen zijn niets dan rovers en ketters.”' });
  mc('A.1', 'b', 'Welke bron is een primaire bron, dus een bron uit die tijd zelf?',
    'Het dagboek van Anne Frank', ['Een schoolboek geschiedenis uit 2020', 'Een speelfilm uit 2010 over het verzet', 'Een website over de oorlog uit 2024'],
    'Anne Frank schreef haar dagboek tijdens de oorlog, van 1942 tot 1944. De andere bronnen zijn later gemaakt door mensen die er niet bij waren.', { ctx: 'Een leerling maakt een werkstuk over de Duitse bezetting van Nederland (1940-1945). Ze heeft vier bronnen gevonden.' });
  mc('A.1', 't', 'Welke bron is het meest bruikbaar?',
    'Een verslag uit 1887 waarin arbeiders zelf vertellen over hun werk', ['Een schilderij uit 1650 van de werkplaats van een ambachtsman', 'Een geschiedenisboek uit 1960 over de Gouden Eeuw', 'Een krantenartikel uit 1985 over het sluiten van fabrieken'],
    'Een bruikbare bron komt uit de tijd en het onderwerp van je vraag. In 1886 en 1887 hield de Tweede Kamer een onderzoek waarin arbeiders over hun werk vertelden.', { ctx: 'Je wilt weten hoe arbeiders rond 1885 in fabrieken werkten.' });
  mc('A.1', 'b', 'Welke zin is een mening en geen feit?',
    'Napoleon was de beste leider die Frankrijk ooit heeft gehad.', ['Napoleon werd in 1804 in Parijs tot keizer gekroond.', 'Napoleon verloor in 1815 de Slag bij Waterloo in België.', 'Napoleon stierf in 1821 in ballingschap op Sint-Helena.'],
    'Een feit kun je controleren. “De beste leider” is een oordeel van de schrijver en dus een mening.', { ctx: 'Een leerling verzamelt zinnen over Napoleon Bonaparte, die van 1804 tot 1814 keizer van Frankrijk was.' });
  mc('A.1', 't', 'Wie liet dit affiche in 1943 waarschijnlijk maken?',
    'De Duitse bezetter', ['Het Nederlandse verzet', 'De Nederlandse regering in Londen', 'Koningin Wilhelmina'],
    'Het affiche roept Nederlanders op om in Duitsland te gaan werken. Dat was in het belang van de bezetter. Het verzet en de regering in Londen riepen juist op om dat niet te doen.',
    { bron: 'Een verzonnen voorbeeld van een affiche uit 1943: “Werken in Duitsland is werken voor je gezin. Meld je aan!”' });
  jo('A.1', JO, [['Een foto is altijd objectief, want een camera liegt niet.', false], ['Een bron die later gemaakt is, kan toch bruikbaar zijn.', true], ['Bij elke bron vraag je je af wie hem maakte en waarom.', true]],
    'Ook een foto is gekozen en ingekaderd door de maker. Een latere bron, zoals een onderzoek van een historicus, kan heel bruikbaar zijn. Vraag altijd: wie, wanneer, waarom?');

  mc('A.2', 'b', 'In welke eeuw valt dat jaar?', '17e eeuw', ['16e eeuw', '18e eeuw', '15e eeuw'],
    'De 17e eeuw loopt van 1601 tot en met 1700. Tel bij de eerste twee cijfers één op: 16 + 1 = 17.', { ctx: 'In 1648 sloten Spanje en de Republiek vrede in Münster.' });
  mc('A.2', 't', 'Welke jaren horen bij de 5e eeuw voor Christus?', '500 tot en met 401 v.C.', ['400 tot en met 301 v.C.', '600 tot en met 501 v.C.', '401 tot en met 500 n.C.'],
    'Voor Christus tel je terug. De 1e eeuw v.C. is 100 tot en met 1 v.C., dus de 5e eeuw v.C. is 500 tot en met 401 v.C.');
  mc('A.2', 't', 'Hoe lang regeerde hij?', '40 jaar', ['41 jaar', '13 jaar', '14 jaar'],
    'Er is geen jaar 0: na 1 v.C. komt direct 1 n.C. Van 27 v.C. tot 1 n.C. is 27 jaar, en dan nog 13 jaar tot 14 n.C. Samen 40 jaar.', { ctx: 'Keizer Augustus regeerde over het Romeinse Rijk van 27 v.C. tot 14 n.C.' });
  mc('A.2', 'b', 'De periode van 1960 tot en met 1969 is een voorbeeld van een …', 'decennium', ['eeuw', 'millennium', 'tijdvak'],
    'Een decennium is een periode van tien jaar. Een eeuw is honderd jaar en een millennium duizend jaar.', { ctx: 'In de jaren zestig kwam er in bijna elk Nederlands huis een televisie en kregen jongeren meer vrijheid.' });
  mc('A.2', 't', 'Welke gebeurtenis vond het eerst plaats?', 'Willibrord begint de Friezen te bekeren.', ['Karel de Grote wordt tot keizer gekroond.', 'Graaf Floris V wordt vermoord.', 'De Beeldenstorm trekt door de Nederlanden.'],
    'Willibrord kwam rond 690. Karel de Grote werd keizer in 800, Floris V werd vermoord in 1296 en de Beeldenstorm was in 1566.');
  vo('A.2', 'Zet deze gebeurtenissen op de tijdbalk, van vroeg naar laat.', ['Karel de Grote wordt keizer', 'Floris V wordt vermoord', 'De Beeldenstorm', 'De Vrede van Münster'],
    'Karel de Grote werd keizer in 800, Floris V werd vermoord in 1296, de Beeldenstorm was in 1566 en de Vrede van Münster in 1648.');
  vo('A.2', 'Zet deze gebeurtenissen uit de 19e en vroege 20e eeuw in de goede volgorde.', ['De eerste spoorlijn van Nederland', 'De Grondwet van Thorbecke', 'Het Kinderwetje van Van Houten', 'Algemeen kiesrecht voor mannen'],
    'De spoorlijn Amsterdam–Haarlem kwam in 1839, de Grondwet in 1848, het Kinderwetje in 1874 en algemeen mannenkiesrecht in 1917.');

  mc('A.3', 'b', 'In welk tijdvak hoort deze gebeurtenis?', 'Tijd van ontdekkers en hervormers', ['Tijd van regenten en vorsten', 'Tijd van steden en staten', 'Tijd van pruiken en revoluties'],
    'De tijd van ontdekkers en hervormers loopt van 1500 tot 1600. De Beeldenstorm hoort bij de Reformatie en het begin van de Opstand.', { ctx: 'In augustus 1566 trokken groepen protestanten langs kerken in de Nederlanden en vernielden er beelden en schilderijen.' });
  mc('A.3', 'b', 'Bij welke traditionele periode, van ongeveer 500 tot 1500, horen deze voorwerpen?', 'De middeleeuwen', ['De oudheid', 'De nieuwe tijd', 'De prehistorie'],
    'De middeleeuwen beginnen rond de val van het West-Romeinse Rijk (476) en eindigen rond 1500. Daarna begint de nieuwe tijd.', { ctx: 'Een museum heeft een zaal met ridderharnassen, handgeschreven kloosterboeken en een van de eerste gedrukte bijbels.' });
  mc('A.3', 'b', 'Wanneer eindigt de prehistorie in een gebied?', 'Als mensen daar het schrift gaan gebruiken', ['Als de landbouw daar ontstaat', 'Als daar de eerste kerken en kloosters worden gebouwd', 'Als er een koning komt'],
    'De prehistorie is de tijd vóór het schrift. Vanaf het schrift zijn er geschreven bronnen en spreken we van de geschiedenis.', { ctx: 'In Egypte schreven mensen rond 3200 v.C. al met hiërogliefen. In ons land zijn de oudste geschreven teksten pas van rond het begin van de jaartelling, uit de tijd van de Romeinen.' });
  mc('A.3', 't', 'Bij welk tijdvak hoort deze ontwikkeling als kenmerkend aspect?', 'Tijd van burgers en stoommachines (1800–1900)', ['Tijd van pruiken en revoluties (1700–1800)', 'Tijd van regenten en vorsten (1600–1700)', 'Tijd van wereldoorlogen (1900–1950)'],
    'De industriële revolutie begon in Engeland al in de 18e eeuw, maar het kenmerkend aspect hoort bij de tijd van burgers en stoommachines. In Nederland kwam de industrie vooral na 1850 op gang.', { ctx: 'Rond 1850 verschenen in Twente en Brabant steeds meer textielfabrieken met stoommachines. Volwassenen en kinderen werkten er lange dagen.' });
  mc('A.3', 't', 'In welk tijdvak valt dat?', 'Tijd van burgers en stoommachines', ['Tijd van pruiken en revoluties', 'Tijd van regenten en vorsten', 'Tijd van wereldoorlogen'],
    '1813 valt tussen 1800 en 1900, dus in de tijd van burgers en stoommachines.', { ctx: 'In 1813 werd Nederland weer onafhankelijk van Frankrijk.' });
  jo('A.3', JO, [['De tijd van Grieken en Romeinen valt ongeveer samen met de oudheid.', true], ['De tijd van jagers en boeren valt in de prehistorie.', true], ['De nieuwe tijd begint rond 1800.', false]],
    'De oudheid loopt tot ongeveer 500 n.C., net als de tijd van Grieken en Romeinen. De tijd van jagers en boeren ligt vóór het schrift. De nieuwe tijd begint rond 1500.');

  mc('A.4', 'b', 'Welke zin beschrijft een oorzaak van de Opstand tegen Filips II?', 'Filips II liet protestanten hard vervolgen en wilde meer belasting heffen.', ['Willem van Oranje werd in 1584 in Delft vermoord.', 'Spanje erkende in 1648 de Republiek als zelfstandige staat.', 'In 1602 richtten kooplieden de Verenigde Oost-Indische Compagnie op.'],
    'Een oorzaak gaat vooraf aan de gebeurtenis. De andere drie gebeurden pas tijdens of na de Opstand.', { ctx: 'In 1566 vroegen edelen aan landvoogdes Margaretha van Parma om de vervolging van protestanten te matigen. Twee jaar later begon de Opstand.' });
  mc('A.4', 't', 'Wat was daarvan een gevolg?', 'Veel mensen trokken van het platteland naar de stad om in fabrieken te werken.', ['Kinderarbeid verdween meteen, want kinderen gingen naar school.', 'De steden werden kleiner, omdat fabrieken op het platteland stonden.', 'Het aantal boeren nam toe, omdat fabrieken veel voedsel nodig hadden.'],
    'Fabrieken stonden vooral in en bij steden. Daar was werk, dus de steden groeiden snel. Kinderarbeid nam eerst juist toe.', { ctx: 'In de 19e eeuw kwamen er steeds meer fabrieken met stoommachines.' });
  mc('A.4', 't', 'Wat was de directe aanleiding van de Eerste Wereldoorlog, en dus geen diepere oorzaak?', 'De moord op kroonprins Frans Ferdinand in Sarajevo', ['De wapenwedloop tussen de Europese grootmachten', 'De bondgenootschappen tussen de Europese landen', 'Het felle nationalisme in veel Europese landen'],
    'Een aanleiding is de laatste gebeurtenis die de oorlog laat uitbreken. De wapenwedloop, de bondgenootschappen en het nationalisme waren diepere oorzaken die al jaren speelden.', { ctx: 'Rond 1900 bouwden Duitsland en Groot-Brittannië om het hardst aan hun oorlogsvloot. De Europese landen sloten bondgenootschappen en hadden ruzie over grenzen en koloniën.' });
  mc('A.4', 'b', 'Wat was daarvan een gevolg in Nederland in de jaren dertig?', 'Veel mensen werden werkloos.', ['Nederland werd rijker dan ooit.', 'Nederland kreeg nieuwe koloniën.', 'De slavernij werd afgeschaft.'],
    'De beurskrach leidde tot een wereldwijde crisis. Bedrijven gingen failliet en in Nederland waren in de jaren dertig honderdduizenden mensen werkloos.', { ctx: 'In 1929 stortte de beurs in New York in.' });
  mc('A.4', 't', 'Welk gevolg had dat voor de Reformatie?', 'De ideeën van Luther konden zich snel verspreiden.', ['De paus kreeg meer macht.', 'Er werden minder boeken gelezen.', 'De Bijbel mocht alleen nog in het Latijn verschijnen.'],
    'Met de drukpers konden pamfletten en bijbels snel en goedkoop gemaakt worden. Daardoor verspreidden de ideeën van Luther zich na 1517 razendsnel.', { ctx: 'Rond 1450 werd in Europa de boekdrukkunst uitgevonden.' });
  jo('A.4', JO, [['Een oorzaak gebeurt altijd vóór het gevolg.', true], ['Een gebeurtenis heeft altijd maar één oorzaak.', false], ['Een gevolg kan zelf weer de oorzaak van iets nieuws worden.', true]],
    'Historische gebeurtenissen hebben meestal meerdere oorzaken. Gevolgen kunnen weer nieuwe ontwikkelingen veroorzaken: zo ontstaat een keten.');

  mc('A.5', 'b', 'Welke uitspraak beschrijft een verandering tussen de 19e eeuw en nu in Nederland?', 'Kinderen moeten nu naar school in plaats van in een fabriek te werken.', ['Nederland had in de 19e eeuw en nu een koning als staatshoofd.', 'Nederland lag toen en nu aan de Noordzee en had havens.', 'De meeste mensen spraken toen en nu Nederlands thuis.'],
    'De andere drie zijn voorbeelden van continuïteit: iets wat gelijk bleef. Kinderarbeid werd vanaf 1874 beperkt en sinds 1901 is er leerplicht.', { ctx: 'Een foto uit 1870 toont kinderen van een jaar of tien aan het werk in een Nederlandse textielfabriek.' });
  mc('A.5', 't', 'Welke uitspraak past bij wat hij zoekt?', 'Handel over zee is voor Nederland nog steeds belangrijk.', ['Nederland is nu een koninkrijk en geen republiek.', 'Vrouwen hebben nu kiesrecht.', 'De VOC bestaat niet meer.'],
    'Continuïteit betekent dat iets hetzelfde bleef. De haven van Rotterdam laat zien dat handel over zee nog altijd belangrijk is. De andere drie zijn veranderingen.', { ctx: 'Een historicus vergelijkt de Republiek in de 17e eeuw met Nederland nu. Hij zoekt naar dingen die al die tijd hetzelfde zijn gebleven.' });
  mc('A.5', 'b', 'Wat is het belangrijkste verschil tussen de boeren van plek 1 en de jagers-verzamelaars van plek 2?', 'Boeren woonden op een vaste plek.', ['Jagers gebruikten geen werktuigen.', 'Boeren aten geen vlees.'],
    'Jagers-verzamelaars trokken rond, boeren bleven bij hun akkers en vee. Ook jagers gebruikten werktuigen en leefden in groepen.', { ctx: 'Archeologen graven twee plekken op. Op plek 1 vinden ze paalgaten van grote huizen en verkoold graan. Op plek 2 vinden ze alleen stukjes vuursteen en de resten van een kampvuur.' });
  mc('A.5', 't', 'Welk voorbeeld past daarbij?', 'In 1957 werden getrouwde vrouwen handelingsbekwaam.', ['In 1919 kregen vrouwen in Nederland actief kiesrecht.', 'In 1878 werd Aletta Jacobs de eerste vrouwelijke arts.', 'In 1917 kregen vrouwen in Nederland passief kiesrecht.'],
    'Alle vier zijn waar, maar alleen het voorbeeld over 1957 valt na 1945. De wet die getrouwde vrouwen handelingsbekwaam maakte, ging in 1957 in.', { ctx: 'Een historicus zegt: “Na 1945 veranderde de positie van vrouwen in Nederland sterk.”' });
  mc('A.5', 'b', 'Welke ontwikkeling is een voorbeeld van zo’n snelle verandering?', 'De invoering van de euro als munt in 2002', ['De langzame groei van steden in de middeleeuwen', 'De opkomst van de landbouw in Europa', 'De verspreiding van het christendom in Europa'],
    'De euro kwam op één dag in de plaats van de gulden. De andere ontwikkelingen duurden eeuwen.', { ctx: 'Sommige veranderingen gaan heel langzaam, zoals het verdwijnen van de meeste boerenbedrijven. Andere veranderingen gebeuren bijna van de ene op de andere dag.' });
  jo('A.5', JO, [['Continuïteit betekent dat iets in de loop van de tijd gelijk blijft.', true], ['Een verandering gaat altijd snel.', false], ['Als je het verleden met nu vergelijkt, moet je oppassen het niet met de normen van nu te beoordelen.', true]],
    'Veranderingen kunnen snel gaan, zoals bij een revolutie, maar ook heel langzaam. Mensen in het verleden leefden met andere normen. Daar rekening mee houden is een deel van historisch besef.');

  // ===== B.1 Tijd van jagers en boeren (tot 3000 v.C.) =====
  mc('B.1.1', 'b', 'Waarom trokken de mensen van zulke kampen steeds verder?', 'Ze volgden het wild en zochten nieuwe plekken met eetbare planten.', ['Ze werden steeds door andere groepen van hun land verdreven.', 'Ze zochten plekken om handel te drijven met boeren.', 'Hun akkers waren uitgeput en gaven geen oogst meer.'],
    'Jagers-verzamelaars leefden van wat de natuur bood. Als het voedsel op een plek op was of het wild verder trok, trokken zij mee. Ze waren nomaden.', { ctx: 'Archeologen vinden vaak kampplaatsen uit de oude steentijd met stukjes vuursteen en botten van wild, maar zonder resten van vaste huizen.' });
  mc('B.1.2', 'b', 'Wat noemen we de agrarische revolutie?', 'De overgang van jagen en verzamelen naar landbouw en veeteelt', ['De overgang van handwerk naar werken in grote fabrieken', 'De invoering van machines en kunstmest op de boerderij', 'De ontdekking van vuur om eten mee te bereiden'],
    'Agrarisch betekent: te maken met landbouw. De overgang begon ongeveer 10.000 jaar geleden in het Midden-Oosten.');
  mc('B.1.2', 'b', 'Welk gevolg had deze overgang naar landbouw?', 'Mensen gingen op een vaste plek wonen en er ontstonden dorpen.', ['Mensen gingen in grotere groepen op groot wild jagen.', 'Mensen trokken voortaan vaker rond, op zoek naar akkers.', 'Mensen hoefden geen werktuigen meer te gebruiken.'],
    'Boeren moesten bij hun akkers en vee blijven. Daardoor ontstonden vaste woonplaatsen en dorpen.', { ctx: 'Rond 5300 v.C. begonnen de eerste boeren in Zuid-Limburg graan te verbouwen en vee te houden.' });
  mc('B.1.2', 't', 'Waarom kon de bevolking groeien nadat de landbouw was ontstaan?', 'Boeren konden een voorraad voedsel aanleggen.', ['Er kwamen geneesmiddelen, zodat er geen ziekten meer waren.', 'Mensen gingen weer jagen, zodat er meer vlees was.', 'Het klimaat werd veel warmer, zodat mensen minder ziek werden.'],
    'Door een voedseloverschot konden meer mensen leven. Ook hoefde niet iedereen meer voedsel te verbouwen, zodat er ambachten ontstonden.');
  mc('B.1.2', 'b', 'Wie bouwden de hunebedden in Drenthe?', 'De eerste boeren in dit gebied', ['Jagers-verzamelaars', 'De Romeinen', 'Ridders in de middeleeuwen'],
    'De hunebedden zijn ongeveer 5000 jaar oud. Ze zijn gebouwd door boeren van de trechterbekercultuur, als graven.');
  mc('B.1.2', 't', 'Wat kun je daaruit afleiden?', 'Hier woonden boeren op een vaste plek.', ['Hier kwamen alleen rondtrekkende jagers langs.', 'Hier stond een Romeins legerkamp.', 'Hier lag een middeleeuwse stad.'],
    'Huizen, aardewerk en graan horen bij boeren: zij woonden vast, maakten potten voor hun voorraad en verbouwden graan.', { ctx: 'Archeologen vinden op één plek resten van huizen, potten en verkoolde graankorrels.' });
  jo('B.1.2', JO, [['Jagers-verzamelaars bouwden grote stenen huizen.', false], ['Met de landbouw gingen mensen in vaste nederzettingen wonen.', true], ['De landbouw ontstond voor het eerst in het Midden-Oosten.', true]],
    'Jagers-verzamelaars woonden in hutten of tenten die ze konden achterlaten. Boeren bleven bij hun akkers en gingen op een vaste plek wonen. De landbouw ontstond in de Vruchtbare Sikkel in het Midden-Oosten.');

  // ===== B.2 Tijd van Grieken en Romeinen (3000 v.C. – 500 n.C.) =====
  mc('B.2.1', 'b', 'Wat is een kenmerk van de Grieks-Romeinse cultuur?', 'Stenen tempels met zuilen en geschreven wetten', ['Hunebedden van grote zwerfkeien als graf', 'Kleine boerendorpen zonder schrift of steden', 'Kastelen met slotgrachten en ophaalbruggen'],
    'Grieken en Romeinen bouwden in steen, schreven veel en hadden steden, wetten en toneel. Hunebedden zijn ouder en kastelen zijn middeleeuws.');
  mc('B.2.1', 'b', 'Wat namen de Romeinen over van de Grieken?', 'Bouwkunst, toneel, filosofie en verhalen over de goden', ['Het christendom en de eerste christelijke kerken', 'Het leenstelsel en de horigheid', 'Het buskruit en het kompas'],
    'De Romeinen bewonderden de Griekse cultuur. Zeus werd bij hen bijvoorbeeld Jupiter. Het christendom ontstond later en het leenstelsel is middeleeuws.');
  mc('B.2.2', 'b', 'Wat was de limes?', 'De noordgrens van het Romeinse Rijk, langs de Rijn', ['Een Romeinse weg die van Rome naar het noorden liep', 'Een muur die de Romeinen rond de stad Rome bouwden', 'Een Germaanse burcht ten noorden van de Rijn'],
    'Langs de limes stonden forten en wachttorens. Ten zuiden van de Rijn was Romeins gebied, ten noorden woonden onder meer Friezen.');
  mc('B.2.2', 't', 'Hoe kwamen deze Germanen in aanraking met de Romeinse cultuur?', 'Ze ruilden met de Romeinen en gebruikten Romeinse spullen.', ['Ze namen het Latijn over en vergaten hun eigen taal.', 'Ze werden allemaal Romeins burger en betaalden geen belasting.'],
    'Langs de grens werd veel geruild. Germanen dienden ook als soldaat in het Romeinse leger en namen zo gewoonten over.', { ctx: 'Bij opgravingen van Germaanse nederzettingen ten noorden van de Rijn vinden archeologen Romeinse munten, aardewerk en sieraden.' });
  mc('B.2.2', 't', 'Welk voorbeeld laat zien dat de Romeinse cultuur nu nog invloed heeft?', 'Veel Nederlandse woorden komen uit het Latijn, zoals muur.', ['Wij rekenen met de jaartelling van de oude Egyptenaren.', 'Wij schrijven nog steeds met runen van de Germanen.', 'Wij gebruiken het Griekse alfabet in onze taal.'],
    'Met de Romeinen kwamen nieuwe dingen en woorden: muur, straat (strata), kelder en venster komen uit het Latijn.');
  mc('B.2.3', 'b', 'Hoe veranderde de positie van het christendom in het Romeinse Rijk tussen ongeveer 100 en 400 n.C.?', 'Van een vervolgd geloof werd het de enige toegestane godsdienst.', ['Van de enige toegestane godsdienst werd het een verboden geloof.', 'Het bleef de hele periode verboden, tot het rijk viel.', 'Het was vanaf het begin de godsdienst van de keizer.'],
    'Christenen werden lang vervolgd. In 313 kregen ze vrijheid van godsdienst onder keizer Constantijn en rond 380 werd het christendom de staatsgodsdienst.');
  mc('B.2.3', 'b', 'Welke keizer gaf de christenen deze vrijheid?', 'Constantijn', ['Augustus', 'Nero', 'Caligula'],
    'Keizer Constantijn zorgde in 313 met het Edict van Milaan voor godsdienstvrijheid. Onder Nero werden christenen juist vervolgd.', { ctx: 'In 313 werd in Milaan afgesproken dat christenen voortaan vrij hun geloof mochten belijden.' });
  jo('B.2.2', JO, [['Nijmegen is ontstaan uit een Romeinse nederzetting.', true], ['Ten noorden van de Rijn woonden Friezen die niet bij het Romeinse Rijk hoorden.', true], ['Athene was de hoofdstad van het Romeinse Rijk.', false]],
    'Nijmegen heette bij de Romeinen Noviomagus. De hoofdstad van het Romeinse Rijk was Rome.');

  // ===== B.3 Tijd van monniken en ridders (500–1000) =====
  mc('B.3.1', 'b', 'Wie was Willibrord?', 'Een Engelse monnik die de Friezen wilde bekeren', ['Een Frankische koning die door de paus tot keizer werd gekroond', 'Een Friese koning die lang vocht tegen de Franken', 'Een ridder die een kruistocht naar Jeruzalem leidde'],
    'Willibrord kwam rond 690 naar de Nederlanden en vestigde zich in Utrecht. Hij werkte samen met de Frankische vorsten.');
  mc('B.3.1', 't', 'Hoe verspreidde het christendom zich na 500 in Europa?', 'Geestelijken bekeerden vorsten, en het volk volgde vaak hun vorst.', ['De boekdrukkunst maakte de Bijbel voor iedereen beschikbaar.', 'De Romeinse keizer dwong alle volken om christen te worden.', 'Arabische handelaren brachten het geloof mee naar het noorden.'],
    'Zendelingen zoals Willibrord en Bonifatius zochten steun bij vorsten. Liet een koning zich dopen, dan volgden zijn onderdanen vaak.');
  mc('B.3.2', 'b', 'Wie wordt gezien als de stichter van de islam?', 'De profeet Mohammed', ['Keizer Constantijn', 'Karel de Grote', 'Willibrord'],
    'Mohammed leefde van ongeveer 570 tot 632 in Mekka en Medina. Volgens moslims ontving hij de openbaring van de Koran.');
  mc('B.3.2', 'b', 'Waar en wanneer ontstond de islam?', 'Op het Arabisch Schiereiland, in de 7e eeuw', ['In Rome, in de 1e eeuw na Christus', 'In Spanje, in de 10e eeuw na Christus', 'In Perzië, in de 3e eeuw voor Christus'],
    'De islam ontstond rond 610 in Mekka, op het Arabisch Schiereiland.');
  mc('B.3.3', 'b', 'Hoe verspreidde de islam zich in de eerste honderd jaar na Mohammed?', 'Door veroveringen van Arabische legers', ['Doordat Karel de Grote zich tot de islam bekeerde', 'Door kruistochten van ridders uit West-Europa', 'Door ontdekkingsreizen over de Atlantische Oceaan'],
    'Na 632 veroverden Arabische legers grote gebieden. In 711 staken ze over naar Spanje. Ook handel droeg later bij aan de verspreiding.');
  mc('B.3.4', 'b', 'Wat is het hofstelsel?', 'Landbouw op het domein van een heer, met horige boeren', ['Handel tussen steden die samenwerkten in een verbond', 'Een rechtbank aan het hof van de koning of keizer', 'Een stelsel waarin boeren hun belasting alleen in geld betaalden'],
    'Op een domein werd bijna alles zelf gemaakt. Omdat er weinig handel was, werd er betaald in natura: met producten en werk.');
  mc('B.3.4', 'b', 'Wat is het leenstelsel?', 'Een koning gaf land aan edelen in ruil voor trouw en steun.', ['Boeren leenden geld van rijke kooplieden in de stad.', 'Steden leenden schepen en soldaten uit aan de koning.', 'De koning leende land van de paus en betaalde daarvoor huur.'],
    'De edelen (leenmannen) bestuurden het land namens de koning (leenheer). Ze gaven op hun beurt weer land in leen aan anderen.');
  mc('B.3.4', 'b', 'Wat betekende het dat zo’n boer horig was?', 'Hij was gebonden aan de grond van zijn heer.', ['Hij was een slaaf die door zijn heer verkocht kon worden.', 'Hij was vrij en bezat zelf het land dat hij bewerkte.', 'Hij was soldaat en moest voor de koning gaan vechten.'],
    'Een horige was geen slaaf, maar ook niet vrij. Hij werkte voor de heer en mocht zonder toestemming niet weg of trouwen.', { ctx: 'Een boer in de 9e eeuw moest elke week drie dagen op het land van zijn heer werken. Zonder toestemming mocht hij niet verhuizen of trouwen.' });
  mc('B.3.4', 't', 'Waarom gebruikte Karel de Grote het leenstelsel?', 'Zijn rijk was groot en hij kon edelen alleen met land belonen.', ['Hij wilde de horige boeren vrijlaten en eigen land geven.', 'Hij wilde zo de handel met de islamitische wereld stoppen.', 'De paus verplichtte hem daartoe bij zijn kroning in 800.'],
    'Er waren weinig wegen en weinig geld. Land was het belangrijkste bezit. Door land in leen te geven, kreeg Karel bestuurders en soldaten.', { ctx: 'Het rijk van Karel de Grote liep rond 800 van de Noordzee tot in Italië. Er was weinig geld in omloop en er waren nauwelijks goede wegen.' });
  jo('B.3.4', JO, [['Karel de Grote werd in 800 door de paus tot keizer gekroond.', true], ['In de vroege middeleeuwen was er weinig handel en weinig geld.', true], ['Een horige boer mocht zelf kiezen waar hij ging wonen.', false]],
    'Karel werd op eerste kerstdag 800 in Rome gekroond. Horige boeren waren aan de grond van hun heer gebonden.');

  // ===== B.4 Tijd van steden en staten (1000–1500) =====
  mc('B.4.1', 't', 'Waarom ontstonden er vanaf de 11e eeuw weer meer steden?', 'De landbouw leverde meer op, de bevolking groeide en de handel nam toe.', ['De Romeinen kwamen terug en bouwden de oude steden weer op.', 'Door de boekdrukkunst konden kooplieden beter rekenen.', 'De pest maakte het platteland leeg, zodat bijna iedereen naar de stad trok.'],
    'Door betere landbouw was er een overschot dat verhandeld kon worden. Op handelsplaatsen ontstonden steden. De pest kwam pas in 1347.', { ctx: 'Rond het jaar 1000 kwamen er betere ploegen en werd er meer land ontgonnen. Langs rivieren als de IJssel groeiden plaatsen als Deventer en Zutphen.' });
  mc('B.4.1', 'b', 'Wat was de Hanze?', 'Een verbond van handelssteden rond Noordzee en Oostzee', ['Een Duits koningshuis dat over de Oostzeelanden regeerde', 'Een kloosterorde van monniken die handel dreven', 'Een leger van ridders dat de handelsroutes bewaakte'],
    'Hanzesteden zoals Lübeck, Deventer, Kampen en Zwolle werkten samen om hun handel te beschermen.');
  mc('B.4.1', 'b', 'Welke Nederlandse stad was lid van de Hanze?', 'Deventer', ['Rotterdam', 'Den Haag', 'Eindhoven'],
    'Deventer lag aan de IJssel, een belangrijke handelsroute. Ook Kampen, Zwolle en Zutphen waren Hanzesteden.');
  mc('B.4.2', 'b', 'Wat waren stadsrechten?', 'Rechten zoals een eigen bestuur, rechtspraak en een muur', ['Rechten van boeren om hun eigen land te bezitten', 'Regels van de kerk voor het leven in de stad', 'Rechten van de koning om in de stad zelf belasting te heffen'],
    'Met stadsrechten werd een stad zelfstandiger. De burgers mochten zelf veel regelen.');
  mc('B.4.2', 't', 'Waarom gaf een heer zoals een graaf stadsrechten aan een stad?', 'In ruil kreeg hij geld en steun van de rijke burgers.', ['De paus dwong hem daartoe.', 'Hij wilde de handel in zijn gebied juist zoveel mogelijk tegengaan.', 'Het kostte hem niets en leverde ook niets op.'],
    'Graven van Holland gaven in de 13e eeuw stadsrechten aan onder meer Haarlem (1245) en Alkmaar (1254). Met de steun van de steden stond een graaf sterker tegenover de adel.', { ctx: 'In de 13e eeuw gaven de graven van Holland stadsrechten aan plaatsen als Alkmaar, Delft en Leiden.' });
  mc('B.4.2', 't', 'Wat bedoelde men met de middeleeuwse uitdrukking “stadslucht maakt vrij”?', 'Een horige die lang genoeg in de stad woonde, werd vrij.', ['In de stad was de lucht schoner dan op het platteland.', 'Wie in de stad woonde, hoefde nooit belasting te betalen.', 'In de stad mocht iedereen zelf zijn heer kiezen.'],
    'Wie lang genoeg in een stad woonde zonder door zijn heer te worden teruggehaald, werd een vrije burger.');
  mc('B.4.3', 'b', 'Hoe maakten de Bourgondische hertogen van hun gebieden in de Nederlanden meer één geheel?', 'Ze voerden centraal bestuur in, zoals de Staten-Generaal.', ['Ze gaven elke stad en elk gewest volledige vrijheid.', 'Ze schaften de belastingen af om de steden te winnen.', 'Ze lieten elk gewest een eigen vorst kiezen.'],
    'Filips de Goede riep in 1464 de eerste Staten-Generaal bijeen. Zo begon de staatsvorming en centralisatie in de Nederlanden.');
  mc('B.4.3', 'b', 'Wat bedoelen we met centralisatie?', 'De macht komt meer bij één centraal bestuur te liggen.', ['Steden krijgen meer zelfstandigheid.', 'De macht wordt verdeeld over veel kleine heren en steden.', 'De kerk neemt het bestuur over.'],
    'Bij centralisatie probeert een vorst het hele gebied vanuit één plek te besturen, met dezelfde regels en belastingen.');
  jo('B.4.1', JO, [['Burgers in een middeleeuwse stad waren vaak handelaren of ambachtslieden.', true], ['Gilden waren verenigingen van ambachtslieden met hetzelfde beroep.', true], ['In de middeleeuwen woonde de meerderheid van de mensen in steden.', false]],
    'Ook in de late middeleeuwen woonde het grootste deel van de mensen op het platteland en werkte in de landbouw.');

  // ===== B.5 Tijd van ontdekkers en hervormers (1500–1600) =====
  mc('B.5.1', 'b', 'Wat was daarom een belangrijke reden voor Portugal en Spanje om ontdekkingsreizen te maken?', 'Ze zochten een zeeroute naar Azië om specerijen te halen.', ['Ze wilden de handel van de Hanze op de Oostzee overnemen.', 'Ze vluchtten voor de oorlogen rond de Reformatie.', 'Ze zochten olie en steenkool voor hun werkplaatsen.'],
    'Specerijen waren in Europa heel duur. Wie zelf naar Azië kon varen, hoefde de tussenhandelaren niet te betalen.', { ctx: 'Peper, kaneel en nootmuskaat kwamen in de 15e eeuw via Arabische en Italiaanse handelaren naar Europa. Ze waren daardoor heel duur.' });
  mc('B.5.1', 't', 'Wat maakte de ontdekkingsreizen technisch mogelijk?', 'Betere schepen, het kompas en het astrolabium', ['De stoommachine, waarmee schepen sneller voeren', 'De telegraaf, waarmee schepen berichten stuurden', 'Het vliegtuig, waarmee de kust werd verkend'],
    'Met de karveel en betere instrumenten konden zeelieden verder van de kust varen en hun positie bepalen.');
  mc('B.5.2', 'b', 'Welke kritiek had Maarten Luther op de katholieke kerk?', 'Hij vond dat je vergeving van zonden niet kon kopen met aflaten.', ['Hij vond dat de paus nog meer macht over alle vorsten moest krijgen.', 'Hij wilde dat de Bijbel alleen in het Latijn gelezen werd.', 'Hij vond dat monniken meer kloosters moesten bouwen.'],
    'In 1517 maakte Luther zijn 95 stellingen bekend. Volgens hem werd je alleen gered door geloof, en moest iedereen de Bijbel in zijn eigen taal kunnen lezen.');
  mc('B.5.2', 'b', 'Wat was een gevolg van de Reformatie?', 'De kerk splitste zich in katholieken en protestanten.', ['Iedereen in Europa werd binnen enkele jaren protestant.', 'De paus kreeg juist meer macht in Noord-Europa.', 'Het christendom werd in grote delen van Europa verboden.'],
    'Door de Reformatie ontstonden protestantse kerken, zoals de lutherse en de calvinistische. Vooral in het zuiden van Europa bleven de meeste mensen katholiek.');
  mc('B.5.2', 'b', 'Wat gebeurde er tijdens de Beeldenstorm van 1566?', 'Protestanten vernielden beelden en schilderijen in katholieke kerken.', ['Katholieken vernielden protestantse kerken en boeken.', 'Spaanse soldaten staken de stad Amsterdam in brand.', 'Kunstenaars staakten omdat ze geen beelden meer mochten maken.'],
    'Calvinisten vonden beelden van heiligen afgoderij. De Beeldenstorm begon in Vlaanderen en trok daarna naar het noorden.');
  mc('B.5.3', 'b', 'Waarom kwamen de Nederlanden in opstand tegen Filips II?', 'Om geloofsvervolging, hogere belastingen en minder eigen rechten', ['Omdat Filips de handel van de Hollandse steden met Azië en Afrika verbood', 'Omdat Filips zelf protestant werd en de kerk veranderde', 'Omdat Filips de slavernij in de Nederlanden afschafte'],
    'Filips II was streng katholiek en wilde zijn rijk centraal besturen vanuit Spanje. Steden en edelen vonden dat hun oude rechten werden geschonden.');
  mc('B.5.3', 'b', 'Wat was het Plakkaat van Verlatinghe uit 1581?', 'Een verklaring dat de gewesten Filips II afzetten als vorst', ['Een vredesverdrag tussen de opstandige gewesten en Spanje', 'Een wet die alle handel met Spanje en Portugal verbood', 'De oprichtingsakte van de Verenigde Oost-Indische Compagnie'],
    'Met het Plakkaat zeiden de gewesten: een vorst die zijn onderdanen onderdrukt, mogen we afzetten. Het wordt wel gezien als een vroege onafhankelijkheidsverklaring.');
  mc('B.5.3', 'b', 'In welk jaar erkende Spanje de Republiek der Zeven Verenigde Nederlanden als onafhankelijke staat?', '1648, bij de Vrede van Münster', ['1568, bij de Slag bij Heiligerlee', '1581, bij het Plakkaat van Verlatinghe', '1609, bij het begin van het Twaalfjarig Bestand'],
    'In 1568 begon de Tachtigjarige Oorlog. Pas in 1648, met de Vrede van Münster, erkende Spanje de Republiek.');
  mc('B.5.3', 'b', 'Waarom wordt hij de Vader des Vaderlands genoemd?', 'Hij leidde de Opstand tegen Spanje.', ['Hij was de eerste koning van Nederland.', 'Hij schreef de Grondwet.', 'Hij richtte de VOC op.'],
    'Willem van Oranje leidde de Opstand tot hij in 1584 in Delft werd vermoord. De eerste koning van het Koninkrijk der Nederlanden was Willem I, in 1815.', { ctx: 'In 1584 werd Willem van Oranje in Delft vermoord. Hij ligt begraven in de Nieuwe Kerk daar.' });
  jo('B.5.3', JO, [['Karel V was heer van de Nederlanden en ook koning van Spanje.', true], ['De Unie van Utrecht (1579) was een verbond van gewesten tegen Spanje.', true], ['Columbus kwam in 1492 aan in Azië.', false]],
    'Columbus dacht dat hij in Azië was, maar kwam aan in Amerika. Karel V was de vader van Filips II.');
  vo('B.5.3', 'Zet deze gebeurtenissen uit de Opstand in de goede volgorde.', ['De Beeldenstorm', 'De Slag bij Heiligerlee', 'De inname van Den Briel', 'Het Plakkaat van Verlatinghe'],
    'De Beeldenstorm was in 1566, de Slag bij Heiligerlee in 1568, de inname van Den Briel in 1572 en het Plakkaat van Verlatinghe in 1581.');

  // ===== B.6 Tijd van regenten en vorsten (1600–1700) =====
  mc('B.6.1', 'b', 'Waarom werd in 1602 de VOC opgericht?', 'Om samen op Azië te handelen en concurrentie te voorkomen', ['Om de handel in tot slaaf gemaakte mensen samen te organiseren', 'Om met een eigen vloot oorlog te voeren tegen Engeland', 'Om koloniën en plantages in Noord-Amerika te stichten'],
    'Door de concurrentie stegen de inkoopprijzen in Azië en daalden de verkoopprijzen in Europa. Samen in de Verenigde Oost-Indische Compagnie konden ze meer winst maken.', { ctx: 'Rond 1600 voeren schepen van verschillende Nederlandse compagnieën naar Azië. Ze kochten daar tegen elkaar op, waardoor de inkoop duurder werd.' });
  mc('B.6.1', 'b', 'Wat is handelskapitalisme?', 'Kooplieden investeren in handel om winst te maken.', ['De staat bezit alle bedrijven en verdeelt de winst.', 'Boeren ruilen hun goederen op de markt zonder geld.', 'Arbeiders bezitten samen de fabrieken waarin ze werken.'],
    'Kapitaal is geld dat je investeert. Bij handelskapitalisme gaat het om winst uit handel, zoals bij de VOC.');
  mc('B.6.1', 't', 'Hoe kon zo iemand meedelen in de winst van de VOC?', 'Door aandelen te kopen', ['Door lid te worden van de adel', 'Door in Azië te gaan wonen', 'Door voor de stadhouder te werken'],
    'De VOC was een van de eerste bedrijven met aandelen. Iedereen die een aandeel kocht, kreeg een deel van de winst: het dividend.', { ctx: 'In 1602 kon iedereen in de Republiek geld inleggen in de nieuwe VOC, ook een dienstmeid of een schipper.' });
  mc('B.6.2', 'b', 'Wie bestuurden de steden in de Republiek?', 'Regenten uit rijke burgerfamilies', ['Een koning uit het huis Oranje', 'Bisschoppen van de katholieke kerk', 'Door alle inwoners gekozen arbeiders'],
    'Een kleine groep rijke families verdeelde de bestuursfuncties. Arbeiders hadden geen stemrecht.');
  mc('B.6.3', 'b', 'Waarin was de Republiek in de 17e eeuw anders dan de meeste andere Europese landen?', 'Er was geen koning; regenten en gewesten hadden de macht.', ['Er was een absolute vorst die zelf alle macht in handen had.', 'Alle volwassen inwoners hadden stemrecht.', 'De gereformeerde kerk bestuurde het land.'],
    'De meeste landen hadden een vorst. In de Republiek waren de zeven gewesten grotendeels zelfstandig en hadden regenten veel macht.');
  mc('B.6.3', 't', 'Wat was de rol van de stadhouder in de Republiek?', 'Hij leidde het leger, maar was in dienst van de Staten.', ['Hij was de koning en had de hoogste macht.', 'Hij was het hoofd van de gereformeerde kerk.', 'Hij bestuurde alle steden van zijn gewest alleen.'],
    'De stadhouders kwamen meestal uit het huis Oranje-Nassau. Ze hadden veel aanzien, maar waren geen koning.', { ctx: 'In 1672 vielen Frankrijk, Engeland en twee Duitse bisdommen de Republiek aan. De Staten benoemden de jonge Willem III tot stadhouder.' });
  mc('B.6.2', 't', 'Welk voorbeeld past bij de stedelijke cultuur van de 17e eeuw in de Republiek?', 'Rijke burgers lieten schilderijen maken van hun familie en hun stad.', ['Ridders hielden toernooien op de binnenplaats van hun kasteel.', 'Monniken schreven in kloosters alle boeken met de hand over.', 'Arbeiders werkten in grote fabrieken met stoommachines.'],
    'Schilders zoals Rembrandt en Vermeer werkten voor burgers. Zij wilden portretten, stadsgezichten en stillevens aan de muur.');
  mc('B.6.4', 'b', 'Wat is absolutisme, de staatsvorm waar dit bij past?', 'Een vorst heeft alle macht, zonder controle.', ['Het volk kiest zelf de regering en het parlement.', 'De macht ligt bij de steden en hun burgers.', 'De paus bestuurt het land via de bisschoppen.'],
    'Een absolute vorst maakt de wetten, int de belastingen en is de hoogste rechter. Hij vindt dat hij zijn macht van God heeft gekregen.', { ctx: 'De Franse koning Lodewijk XIV (1643-1715) riep nooit een volksvertegenwoordiging bijeen en hoefde aan niemand verantwoording af te leggen.' });
  mc('B.6.4', 'b', 'Welke vorst is een bekend voorbeeld van absolutisme?', 'Lodewijk XIV', ['Willem van Oranje', 'Johan de Witt', 'Michiel de Ruyter'],
    'Lodewijk XIV regeerde van 1643 tot 1715. Hij wordt de Zonnekoning genoemd.');
  mc('B.6.4', 't', 'Hoe liet Lodewijk XIV zijn macht zien?', 'Hij liet Versailles bouwen en hield de edelen dicht bij zich.', ['Hij liet het parlement elk jaar opnieuw kiezen door het volk.', 'Hij gaf de steden veel vrijheid om zichzelf te besturen.', 'Hij liet zich door de Staten-Generaal benoemen tot stadhouder.'],
    'In Versailles hielden edelen zich bezig met feesten en etiquette in plaats van met verzet tegen de koning.');
  jo('B.6.3', JO, [['Johan de Witt was raadpensionaris van Holland.', true], ['In het Rampjaar 1672 werd de Republiek aangevallen door Frankrijk, Engeland, Münster en Keulen.', true], ['De VOC handelde vooral op Zuid-Amerika.', false]],
    'De VOC handelde op Azië. Voor Amerika en West-Afrika was er de West-Indische Compagnie (WIC).');

  // ===== B.7 Tijd van pruiken en revoluties (1700–1800) =====
  mc('B.7.1', 'b', 'Wat was de driehoekshandel?', 'Goederen naar Afrika, tot slaaf gemaakte mensen naar Amerika, suiker naar Europa', ['Handel tussen Amsterdam, Rotterdam en Middelburg en de steden aan de Oostzee', 'Handel van de VOC, de WIC en de Hanze samen op Azië', 'Handel in specerijen tussen Azië, Afrika en Australië'],
    'De route had de vorm van een driehoek: Europa, Afrika, Amerika en terug. Ook Nederland deed mee aan deze handel.', { ctx: 'Schepen van de WIC voeren uit Vlissingen en Amsterdam met wapens, stoffen en drank naar West-Afrika.' });
  mc('B.7.1', 'b', 'Waarom werden tot slaaf gemaakte Afrikanen naar Amerika gebracht?', 'Om te werken op plantages, bijvoorbeeld in Suriname', ['Om in fabrieken in Europa te werken', 'Om als soldaat in Europese oorlogen te vechten', 'Om in Amerika een eigen stad te stichten'],
    'Plantagehouders hadden veel goedkope arbeidskrachten nodig. Tot slaaf gemaakte mensen werden als bezit behandeld en hadden geen rechten.');
  mc('B.7.2', 'b', 'Wat is abolitionisme?', 'De beweging die de slavernij wilde afschaffen', ['De beweging die kiesrecht voor vrouwen wilde invoeren', 'Het streven naar absolute macht', 'De handel in tot slaaf gemaakte mensen'],
    'Abolitie betekent afschaffing. De beweging kwam op aan het eind van de 18e eeuw, vooral in Engeland.');
  mc('B.7.2', 't', 'Welk motief speelde mee bij de afschaffing van de slavernij?', 'Het idee dat alle mensen gelijkwaardig zijn, uit de Verlichting en het christendom', ['Op de plantages kwamen machines, dus er waren geen arbeiders meer nodig.', 'Tot slaaf gemaakte mensen kostten de plantagehouders niets.'],
    'Verlichte ideeën over gelijkheid en christelijke overtuigingen speelden mee. Ook verzet en opstanden van tot slaaf gemaakte mensen zetten druk.', { ctx: 'In 1789 verscheen in Engeland het boek van Olaudah Equiano, een man die als kind tot slaaf was gemaakt. Hij beschreef de wreedheid van de slavernij en vroeg om afschaffing.' });
  mc('B.7.2', 'b', 'In welk jaar schafte Nederland de slavernij in Suriname en op de Antillen af?', '1863', ['1795', '1813', '1917'],
    'Op 1 juli 1863 werd de slavernij afgeschaft. Dat herdenken we met Keti Koti. In Suriname moesten de mensen daarna nog tien jaar onder staatstoezicht werken.');
  mc('B.7.3', 'b', 'Wat vonden denkers van de Verlichting?', 'Gebruik je verstand, verdeel de macht en iedereen heeft rechten.', ['De koning heeft zijn macht van God en mag alles beslissen.', 'Je moet in alles doen wat de kerk en de paus zeggen.', 'Alleen de adel mag nadenken en beslissen over politiek.'],
    'Verlichtingsdenkers zoals Montesquieu en Rousseau stelden de macht van koning en kerk ter discussie.');
  mc('B.7.3', 'b', 'Welke denker bedacht de scheiding der machten (trias politica)?', 'Montesquieu', ['Lodewijk XIV', 'Maarten Luther', 'Karl Marx'],
    'Montesquieu vond dat de wetgevende, uitvoerende en rechterlijke macht bij verschillende personen moeten liggen. Zo kan niemand de baas spelen over alles.');
  mc('B.7.4', 'b', 'Wat was een gevolg van de Franse Revolutie van 1789?', 'De rechten van de mens werden vastgelegd en de koning verloor macht.', ['Frankrijk kreeg een absolute koning met meer macht dan ooit.', 'De slavernij werd voorgoed in heel Europa afgeschaft.', 'Frankrijk werd een protestants land met een staatskerk.'],
    'In 1789 werd de Verklaring van de rechten van de mens en de burger aangenomen. Later werd de koning afgezet en terechtgesteld.');
  mc('B.7.4', 'b', 'Wat wilden deze patriotten?', 'Meer invloed voor burgers, minder macht voor de stadhouder', ['Een sterkere stadhouder met de macht van een koning', 'Weer onder Spaans bestuur, zoals vóór de Opstand', 'Het opheffen van de VOC en de WIC'],
    'De patriotten waren geïnspireerd door de Verlichting en de Amerikaanse onafhankelijkheid. De prinsgezinden steunden juist de stadhouder.', { ctx: 'Rond 1780 verschenen in de Republiek pamfletten tegen stadhouder Willem V. Burgers vormden gewapende vrijkorpsen.' });
  mc('B.7.4', 'b', 'Wat gebeurde er in 1795 in Nederland?', 'De Bataafse Republiek werd uitgeroepen en de stadhouder vluchtte.', ['Nederland werd een koninkrijk met Willem I als koning.', 'De Vrede van Münster maakte een einde aan de oorlog.', 'De slavernij werd in alle Nederlandse koloniën meteen afgeschaft.'],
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
  mc('B.8.1', 't', 'Waardoor kreeg de burgerij in de 19e eeuw steeds meer politieke invloed?', 'Het kiesrecht werd uitgebreid en de koning kreeg minder macht.', ['De adel kreeg steeds meer zetels in het parlement.', 'De stadhouder kwam terug en deelde de macht.', 'Er kwamen minder verkiezingen en steeds meer koninklijke besluiten.'],
    'Eerst mochten alleen rijke mannen stemmen (censuskiesrecht). Na uitbreidingen in 1887 en 1896 kwam in 1917 algemeen kiesrecht voor mannen.');
  mc('B.8.3', 'b', 'Welke uitvinding was het belangrijkst voor de industriële revolutie?', 'De stoommachine', ['De boekdrukkunst', 'Het kompas', 'De computer'],
    'De stoommachine verving spierkracht, wind- en waterkracht. Machines konden zo overal en de hele dag draaien.');
  mc('B.8.3', 'b', 'In welk jaar reed de eerste trein in Nederland, tussen Amsterdam en Haarlem?', '1839', ['1789', '1869', '1900'],
    'De Arend reed op 20 september 1839 van Amsterdam naar Haarlem.');
  mc('B.8.4', 'b', 'Welke beschrijving past bij de leefomstandigheden van veel fabrieksarbeiders rond 1885?', 'Lange werkdagen, lage lonen en slechte woningen', ['Korte werkdagen en een vrije zaterdag', 'Gratis zorg voor iedereen en een pensioen van de staat'],
    'Werkdagen van twaalf uur of langer waren gewoon. Gezinnen woonden in krotten of kelders en ziekten verspreidden zich snel.', { ctx: 'In de arbeidsenquête van 1887 vertelden arbeiders aan Kamerleden over werkdagen van twaalf uur of meer en over hun kleine, vochtige woningen.' });
  mc('B.8.4', 'b', 'Wat regelde dit Kinderwetje?', 'Kinderen onder de 12 jaar mochten niet meer in fabrieken werken.', ['Alle kinderen moesten tot hun zestiende naar de middelbare school.', 'Kinderen kregen kiesrecht.', 'Alle kinderarbeid, ook op de boerderij, werd verboden.'],
    'Het was een eerste stap. Op het land en in de huishouding mochten kinderen nog wel werken.', { ctx: 'Samuel van Houten, lid van de Tweede Kamer, vond dat jonge kinderen niet in fabrieken hoorden. In 1874 werd zijn wetsvoorstel aangenomen.' });
  mc('B.8.4', 't', 'Wanneer ging de leerplicht in?', '1901', ['1848', '1874', '1945'],
    'De leerplichtwet werd in 1900 aangenomen en ging in 1901 in: kinderen van 6 tot 12 jaar moesten naar school.', { ctx: 'In 1900 nam de Tweede Kamer met één stem verschil een wet aan die schoolgaan verplicht maakte voor kinderen van 6 tot 12 jaar.' });
  mc('B.8.5', 'b', 'Waarvoor zette Aletta Jacobs zich in?', 'Voor de rechten van vrouwen, zoals vrouwenkiesrecht', ['Voor de afschaffing van de monarchie in Nederland', 'Voor de aanleg van spoorwegen door heel het land', 'Voor meer macht van de kerk in het onderwijs'],
    'Aletta Jacobs was de eerste vrouw die in Nederland aan een universiteit studeerde en arts werd. Ze streed voor vrouwenkiesrecht.');
  mc('B.8.5', 't', 'Wat is het verband tussen de industriële revolutie en de opkomst van het socialisme?', 'Slechte arbeidsomstandigheden leidden tot een beweging voor de rechten van arbeiders.', ['Fabriekseigenaren begonnen het socialisme om meer winst te maken.', 'Socialisten wilden alle stoommachines verbieden en weer met de hand werken.', 'Het socialisme ontstond al in de middeleeuwen bij de gilden.'],
    'Socialisten wilden betere lonen, kortere werkdagen en kiesrecht voor arbeiders. Er kwamen vakbonden en arbeiderspartijen.', { ctx: 'In 1894 richtten Pieter Jelles Troelstra en anderen de SDAP op, een partij voor arbeiders.' });
  mc('B.8.6', 'b', 'Wat is modern imperialisme?', 'Het veroveren en besturen van grote delen van Afrika en Azië door Europese landen', ['Handel drijven vanuit een paar forten aan de kust, zoals de VOC deed', 'Het streven van een vorst naar absolute macht', 'De samenwerking tussen landen in Europa'],
    'Bij het moderne imperialisme ging het niet meer alleen om handelsposten. Europese landen veroverden en bestuurden hele gebieden, ook het binnenland.');
  mc('B.8.7', 't', 'Waarom waren koloniën belangrijk voor industriële landen?', 'Ze leverden grondstoffen en waren afzetmarkten voor producten.', ['Ze leverden vooral arbeiders voor de Europese fabrieken.', 'Ze leverden niets op en kostten alleen maar geld.', 'Ze waren vooral bedoeld als vakantiegebied.'],
    'Fabrieken hadden veel grondstoffen nodig. In de koloniën konden ze ook hun producten verkopen.');
  mc('B.8.6', 'b', 'Wat liet Multatuli zien in zijn boek Max Havelaar uit 1860?', 'Hoe de bevolking van Java werd uitgebuit', ['Hoe goed het leven in Indië was voor iedereen', 'Hoe de VOC in 1602 werd opgericht', 'Hoe Nederland Indië in 1949 verloor'],
    'Multatuli (Eduard Douwes Dekker) was ambtenaar op Java. Zijn boek leidde tot discussie over het koloniale beleid.');
  mc('B.8.6', 't', 'Welke rol speelde nationalisme bij dit moderne imperialisme?', 'Landen wilden hun macht tonen met zoveel mogelijk koloniën.', ['Landen wilden hun koloniën zo snel mogelijk vrijlaten.', 'Nationalisme betekent dat landen nauw samenwerken.'],
    'Koloniën gaven aanzien. Landen als Groot-Brittannië, Frankrijk en Duitsland wedijverden om grondgebied.', { ctx: 'In 1884 en 1885 spraken Europese landen op een conferentie in Berlijn af hoe ze Afrika onder elkaar zouden verdelen.' });
  jo('B.8.1', JO, [['In 1917 kregen alle mannen kiesrecht en konden vrouwen gekozen worden.', true], ['In 1919 kregen vrouwen ook het recht om te stemmen.', true], ['De Grondwet van 1848 gaf vrouwen stemrecht.', false]],
    'Vrouwen kregen in 1917 passief kiesrecht (gekozen worden) en in 1919 actief kiesrecht (stemmen).');

  // ===== B.9 Tijd van wereldoorlogen (1900–1950) =====
  mc('B.9.1', 'b', 'Wat was een gevolg van de wereldcrisis in de jaren dertig?', 'Massale werkloosheid en armoede', ['Een grote economische groei', 'De afschaffing van de monarchie in Nederland', 'Meer handel tussen landen'],
    'Na de beurskrach van 1929 daalden de handel en de productie sterk. Miljoenen mensen werden werkloos.');
  mc('B.9.1', 't', 'Hoe hielp de crisis van de jaren dertig Hitler aan de macht?', 'Werkloze en ontevreden Duitsers geloofden zijn beloftes.', ['Hitler had de Eerste Wereldoorlog voor Duitsland gewonnen.', 'De geallieerden benoemden Hitler na de oorlog.', 'Hitler pleegde in 1918 een geslaagde staatsgreep.'],
    'In tijden van crisis zochten veel mensen een sterke leider. De NSDAP werd in 1932 de grootste partij en Hitler werd in januari 1933 rijkskanselier.', { ctx: 'In 1928 kreeg de partij van Hitler bij de verkiezingen 2,6% van de stemmen. In juli 1932 was dat ruim 37%.' });
  mc('B.9.2', 'b', 'Wat is een kenmerk van het nationaalsocialisme?', 'Een sterke leider, rassenleer en haat tegen Joden', ['Een democratie met vrije verkiezingen', 'Gelijke rechten voor alle mensen', 'Vrijheid van meningsuiting, van pers en van godsdienst'],
    'De nazi’s schaften de democratie af, verboden andere partijen en vervolgden Joden en andere groepen.');
  mc('B.9.2', 'b', 'In welk jaar kwam Hitler aan de macht in Duitsland?', '1933', ['1929', '1939', '1945'],
    'Hitler werd op 30 januari 1933 rijkskanselier. In 1939 begon de Tweede Wereldoorlog.');
  mc('B.9.3', 'b', 'Wat waren de Neurenberger rassenwetten van 1935?', 'Wetten die Joden hun burgerrechten afnamen', ['Wetten om de werkloosheid te bestrijden', 'Wetten om nazi’s na de oorlog snel te straffen', 'Wetten over de bouw van snelwegen'],
    'Met deze wetten werden Joden in Duitsland tweederangsburgers. Het was een stap in de vervolging die uitliep op de Holocaust.');
  vo('B.9.3', 'Zet deze stappen in de Jodenvervolging in Nederland in de goede volgorde.', ['Joodse ambtenaren worden ontslagen', 'De Februaristaking in Amsterdam', 'Joden moeten een gele ster dragen', 'De treinen vanuit Westerbork naar Auschwitz beginnen te rijden'],
    'Het ontslag van Joodse ambtenaren was in november 1940 en de Februaristaking in 1941. De Jodenster kwam in mei 1942 en de deportaties begonnen in juli 1942.');
  mc('B.9.3', 'b', 'Wat was deze Februaristaking?', 'Een protest in Amsterdam tegen de razzia’s op Joden', ['Een staking van boeren tegen hoge belastingen', 'Een protest van vrouwen voor kiesrecht', 'Een staking van arbeiders voor hogere lonen'],
    'Op 25 en 26 februari 1941 legden duizenden mensen het werk neer. Het was het eerste grote openlijke protest tegen de Jodenvervolging in bezet Europa.', { ctx: 'Op 25 februari 1941 legden in Amsterdam duizenden mensen het werk neer. Trams reden niet meer en fabrieken lagen stil.' });
  mc('B.9.4', 'b', 'Wat is collaboratie?', 'Samenwerken met de vijand, zoals de NSB deed', ['Verzet plegen tegen de Duitse bezetter', 'Onderduikers verbergen en eten geven', 'Vluchten naar Engeland om de geallieerden te helpen'],
    'Collaborateurs werkten mee met de Duitse bezetter. Na de oorlog werden velen van hen berecht.');
  mc('B.9.4', 't', 'Welk voorbeeld past bij aanpassing?', 'Gewoon doorwerken en de regels van de bezetter volgen', ['Een verzetskrant maken en in de buurt verspreiden', 'Lid worden van de NSB of de SS', 'Joodse onderduikers in huis nemen'],
    'De meeste Nederlanders pasten zich aan. Ze deden niet actief mee met de bezetter, maar boden ook geen verzet.', { ctx: 'Tijdens de Duitse bezetting (1940-1945) moesten Nederlanders steeds kiezen hoe ze met de bezetter omgingen.' });
  mc('B.9.4', 't', 'Welk voorbeeld past bij verzet?', 'Onderduikers aan voedselbonnen helpen', ['Lid worden van de NSB', 'Joodse buren aangeven bij de Duitse politie', 'Werken bij de Duitse politie'],
    'Onderduikers hadden geen bonnen en konden dus geen eten kopen. Verzetsmensen overvielen bijvoorbeeld distributiekantoren.', { ctx: 'Tijdens de Duitse bezetting moesten vanaf 1942 veel mensen onderduiken, zoals Joden en jongemannen die in Duitsland moesten gaan werken.' });
  mc('B.9.4', 'b', 'Wanneer werd Nederland bevrijd?', 'Het zuiden in 1944, de rest in het voorjaar van 1945', ['Het hele land in één keer, op 5 mei 1945', 'Het zuiden in 1945, de rest in de zomer van 1945', 'Het noorden in 1944, de rest in het voorjaar van 1945'],
    'Na de Slag om Arnhem in september 1944 bleven het noorden en het westen bezet. Het westen werd pas in mei bevrijd. Op 5 mei 1945 capituleerden de Duitsers in Nederland.');
  mc('B.9.4', 'b', 'Wat was de Hongerwinter?', 'De winter van 1944–1945 met grote voedseltekorten in het westen', ['De strenge winter van 1963 met de Elfstedentocht', 'De crisisjaren na de beurskrach van 1929', 'De eerste oorlogswinter van 1940–1941 in heel Nederland'],
    'Door de spoorwegstaking, een Duitse blokkade en de strenge winter kwam er in het westen nauwelijks voedsel. Ruim 20.000 mensen stierven.');
  jo('B.9.4', JO, [['Duitsland viel Nederland binnen op 10 mei 1940.', true], ['Na het bombardement op Rotterdam gaf het Nederlandse leger zich over.', true], ['De Tweede Wereldoorlog begon met de aanval op Pearl Harbor.', false]],
    'De oorlog begon in Europa op 1 september 1939 met de Duitse inval in Polen. Pearl Harbor (1941) trok de Verenigde Staten de oorlog in.');

  // ===== B.10 Tijd van televisie en computer (1950–heden) =====
  mc('B.10.1', 'b', 'In welk jaar droeg Nederland de soevereiniteit over aan Indonesië?', '1949', ['1945', '1962', '1975'],
    'Indonesië riep zich op 17 augustus 1945 onafhankelijk uit. Na een gewapende strijd droeg Nederland op 27 december 1949 de soevereiniteit over.', { ctx: 'Na 1945 voerde Nederland jarenlang oorlog in Indonesië. De Verenigde Naties en de VS zetten Nederland onder druk om te stoppen.' });
  mc('B.10.1', 'b', 'Wie riep in 1945 de onafhankelijkheid van Indonesië uit?', 'Soekarno', ['Multatuli', 'Van Heutsz', 'Wilhelmina'],
    'Soekarno en Hatta waren leiders van de nationalistische beweging. Soekarno werd de eerste president.');
  mc('B.10.1', 't', 'Welke rol speelde de nationalistische beweging in Indonesië?', 'Ze streefde naar onafhankelijkheid en riep die in 1945 uit.', ['Ze wilde dat Indonesië altijd bij Nederland bleef.', 'Ze ontstond pas na de onafhankelijkheid in 1949.', 'Ze kreeg de onafhankelijkheid zonder enig conflict met Nederland.'],
    'De beweging groeide vanaf het begin van de 20e eeuw. Na de Japanse bezetting greep zij haar kans. Nederland voerde daarna twee grote militaire acties.');
  mc('B.10.1', 'b', 'Wanneer werd Suriname onafhankelijk?', '1975', ['1863', '1949', '2010'],
    'Suriname werd op 25 november 1975 onafhankelijk. In 1863 werd de slavernij afgeschaft.');
  mc('B.10.2', 'b', 'Wat was de Koude Oorlog?', 'Spanning tussen de VS en de Sovjet-Unie, zonder directe oorlog', ['De oorlog tussen Nederland en Indonesië in de jaren na 1945', 'De strijd in Noorwegen in de Tweede Wereldoorlog', 'Een oorlog tussen Frankrijk en Duitsland in de winter'],
    'De supermachten bewapenden zich met kernwapens, maar vochten niet rechtstreeks tegen elkaar. Wel waren er oorlogen elders, zoals in Korea en Vietnam.');
  mc('B.10.2', 'b', 'Waar stond de Berlijnse Muur voor?', 'De scheiding tussen het communistische Oosten en het Westen', ['De grens tussen Frankrijk en Duitsland na de Tweede Wereldoorlog', 'De bescherming van de stad tegen aanvallen', 'Het einde van de Eerste Wereldoorlog in 1918'],
    'De muur werd in 1961 gebouwd om te voorkomen dat Oost-Duitsers naar het Westen vluchtten.', { ctx: 'In de nacht van 13 augustus 1961 begon de DDR met een afscheiding dwars door Berlijn. Later werd dat een betonnen muur met wachttorens.' });
  mc('B.10.2', 'b', 'In welk jaar viel de Berlijnse Muur?', '1989', ['1961', '1945', '1991'],
    'De muur viel op 9 november 1989. In 1961 werd hij gebouwd en in 1991 viel de Sovjet-Unie uiteen.', { ctx: 'Vanaf 1985 voerde Michail Gorbatsjov hervormingen door in de Sovjet-Unie. In Oost-Europa gingen mensen de straat op voor meer vrijheid.' });
  mc('B.10.2', 't', 'Welke organisatie richtten de Verenigde Staten en West-Europese landen daarom in 1949 op als bondgenootschap?', 'De NAVO', ['Het Warschaupact', 'De Verenigde Naties', 'De Europese Unie'],
    'De NAVO is een militair bondgenootschap. Het Warschaupact (1955) was het bondgenootschap van de Sovjet-Unie en haar bondgenoten.', { ctx: 'Na de Tweede Wereldoorlog kwam Oost-Europa onder invloed van de Sovjet-Unie. West-Europese landen waren bang voor een aanval.' });
  mc('B.10.3', 'b', 'Wat was de verzuiling?', 'Verdeling in groepen met eigen scholen, kranten en omroepen', ['Het bouwen van zuilen bij nieuwe kerken en paleizen', 'De verdeling van Nederland in twaalf provincies met elk een bestuur', 'Een periode met veel overstromingen langs de kust'],
    'Mensen leefden grotendeels binnen hun eigen zuil. Vanaf de jaren zestig nam de verzuiling snel af.');
  mc('B.10.3', 't', 'Wat veranderde er in Nederland vanaf de jaren zestig?', 'De verzuiling nam af en mensen kregen meer vrijheid.', ['De verzuiling werd juist sterker dan ooit.', 'Vrouwen verloren het kiesrecht dat ze hadden.', 'Kerken kregen juist meer invloed op de politiek en de scholen.'],
    'Door welvaart, televisie en een jonge generatie die zich verzette tegen gezag, veranderden normen en waarden snel.');
  mc('B.10.3', 't', 'Waardoor werd Nederland na 1960 een meer pluriforme samenleving?', 'Door migratie, onder meer uit Turkije, Marokko en Suriname', ['Doordat iedereen hetzelfde geloof aannam', 'Doordat de grenzen voor migranten dichtgingen', 'Doordat de televisie voortaan alleen nog Nederlands uitzond'],
    'Pluriform betekent veelvormig. Door migratie kwamen er meer culturen, talen en godsdiensten in Nederland.');
  jo('B.10.3', JO, [['De welvaart in Nederland groeide sterk na de Tweede Wereldoorlog.', true], ['In 1957 kwam de AOW, een pensioen voor iedereen vanaf 65 jaar.', true], ['De Koude Oorlog eindigde met een kernoorlog.', false]],
    'De Koude Oorlog eindigde zonder kernoorlog, met de val van de Muur in 1989 en het uiteenvallen van de Sovjet-Unie in 1991.');


  // ===== Bronnen, tijdbalken en redeneervragen op toetsniveau =====
  // Tekstbronnen zijn echte historische teksten, vrij vertaald of in eigen woorden samengevat.
  let nr = 0;
  const ABCD = ['A', 'B', 'C', 'D'];
  const fig = (spec, alt) => Object.assign({ id: 'gs-' + String(++nr).padStart(3, '0'), alt }, spec);
  const lt = (ld, niv, v, goed, f, uitleg) => V.push({ soort: 'mc', ld, niv, v, goed, opties: ABCD.slice(), vast: true, fig: f, uitleg });
  const bmc = (ld, niv, bron, v, goed, fout, uitleg) => mc(ld, niv, v, goed, fout, uitleg, { bron });

  // Tijdbalken
  const TV = [{ van: 1500, tot: 1600, naam: 'ontdekkers' }, { van: 1600, tot: 1700, naam: 'regenten' }, { van: 1700, tot: 1800, naam: 'pruiken' }, { van: 1800, tot: 1900, naam: 'burgers' }, { van: 1900, tot: 1950, naam: 'oorlogen' }, { van: 1950, tot: 2000, naam: 'tv' }];
  let tb = fig({ grafiek: 'tijdbalk', van: 1500, tot: 2000, stap: 100, vakken: TV, merk: [{ jaar: 1568, l: 'A' }, { jaar: 1648, l: 'B' }, { jaar: 1795, l: 'C' }, { jaar: 1848, l: 'D' }] },
    'Tijdbalk van 1500 tot 2000 met de tijdvakken en vier momenten, aangegeven met de letters A tot en met D.');
  lt('A.2', 'b', 'Welke letter op de tijdbalk geeft het begin van de Opstand tegen Spanje aan?', 'A', tb,
    'De Opstand begon in 1568 (A) met de Slag bij Heiligerlee. In 1648 (B) erkende Spanje de Republiek bij de Vrede van Münster.');
  lt('A.2', 't', 'Welke letter geeft het jaar aan waarin Thorbecke een nieuwe grondwet schreef, met ministeriële verantwoordelijkheid?', 'D', tb,
    'De grondwet van 1848 (D) maakte de ministers verantwoordelijk tegenover het parlement in plaats van de koning.');
  lt('A.3', 't', 'Welke letter geeft het einde van de Republiek aan, toen de Bataafse Republiek werd uitgeroepen?', 'C', tb,
    'In 1795 (C) vluchtte stadhouder Willem V naar Engeland en riepen de patriotten met Franse hulp de Bataafse Republiek uit.');
  tb = fig({ grafiek: 'tijdbalk', van: -3000, tot: 1000, stap: 500, merk: [{ jaar: -2100, l: 'A' }, { jaar: -753, l: 'B' }, { jaar: 476, l: 'C' }, { jaar: 800, l: 'D' }] },
    'Tijdbalk van 3000 voor Christus tot 1000 na Christus met vier momenten, aangegeven met de letters A tot en met D.');
  lt('A.2', 't', 'Volgens de overlevering werd Rome gesticht in 753 v.C. Welke letter geeft dat jaar aan?', 'B', tb,
    'Voor Christus tel je terug: hoe hoger het getal, hoe verder in het verleden. 753 v.C. ligt dus tussen 1000 v.C. en 500 v.C. (B).');
  lt('A.3', 't', 'Welke letter geeft de kroning van Karel de Grote tot keizer aan?', 'D', tb,
    'Karel de Grote werd in 800 (D) in Rome door de paus tot keizer gekroond, in de tijd van monniken en ridders.');
  lt('A.3', 'v', 'Welke letter geeft het einde van het West-Romeinse Rijk aan, de traditionele overgang van oudheid naar middeleeuwen?', 'C', tb,
    'In 476 (C) werd de laatste West-Romeinse keizer afgezet. Dat jaar geldt traditioneel als het begin van de middeleeuwen.');
  tb = fig({ grafiek: 'tijdbalk', van: 1900, tot: 2000, stap: 10, merk: [{ jaar: 1914, l: 'A' }, { jaar: 1929, l: 'B' }, { jaar: 1940, l: 'C' }, { jaar: 1989, l: 'D' }] },
    'Tijdbalk van 1900 tot 2000 met vier momenten, aangegeven met de letters A tot en met D.');
  lt('A.2', 'b', 'Welke letter geeft de Duitse inval in Nederland aan?', 'C', tb,
    'Op 10 mei 1940 (C) viel Duitsland Nederland binnen. Na vijf dagen capituleerde het Nederlandse leger.');
  lt('B.9.1', 't', 'Welke letter geeft de beurskrach in New York aan, het begin van de economische crisis van de jaren dertig?', 'B', tb,
    'In oktober 1929 (B) stortten de aandelenkoersen in New York in. De crisis verspreidde zich over de hele wereld.');
  lt('B.10.2', 't', 'Welke letter geeft de val van de Berlijnse Muur aan, het begin van het einde van de Koude Oorlog?', 'D', tb,
    'In november 1989 (D) ging de Berlijnse Muur open. Twee jaar later viel de Sovjet-Unie uit elkaar.');

  // Bronvragen (echte bronnen, vrij vertaald of in eigen woorden)
  const plakkaat = 'Uit het Plakkaat van Verlatinghe (1581), in eigen woorden: een vorst is er voor zijn onderdanen. Als hij hen als slaven behandelt en hun vrijheden afneemt, mogen zij hem afzweren en een andere vorst kiezen.';
  bmc('B.5.3', 't', plakkaat, 'Wat deden de opstandige gewesten met deze bron?', 'Ze zwoeren Filips II af als hun vorst.', ['Ze erkenden Filips II opnieuw als hun koning.', 'Ze sloten vrede met Spanje.', 'Ze kozen Willem van Oranje tot koning.'],
    'Met het Plakkaat van Verlatinghe zwoeren de Staten-Generaal in 1581 koning Filips II af. Ze zochten eerst een nieuwe vorst, maar werden uiteindelijk een republiek.');
  bmc('A.1', 'v', plakkaat, 'Hoe probeerden de schrijvers het afzweren van hun koning te rechtvaardigen?', 'Ze stelden dat de koning zelf zijn plichten had geschonden.', ['Ze stelden dat de koning geen katholiek meer was.', 'Ze stelden dat de paus het had bevolen.', 'Ze stelden dat de koning nog te jong was om zelf te regeren.'],
    'De schrijvers draaiden het om: niet zij waren ongehoorzaam, maar de koning had als tiran zijn plicht verzaakt.');
  const rechten = 'Uit de Verklaring van de rechten van de mens en de burger (Frankrijk, 1789). Vrij vertaald: “De mensen worden vrij en gelijk in rechten geboren en blijven dat.”';
  bmc('B.7.3', 't', rechten, 'Bij welke ideeën sluit deze bron aan?', 'De ideeën van de Verlichting', ['De ideeën van het absolutisme', 'De ideeën van de Reformatie', 'De ideeën van het nationaalsocialisme'],
    'Verlichtingsdenkers zoals Rousseau en Montesquieu vonden dat iedereen gelijke rechten heeft. Het absolutisme ging juist uit van de onbeperkte macht van de vorst.');
  bmc('B.7.4', 't', rechten, 'Tegen welke situatie in Frankrijk was deze tekst vooral gericht?', 'De voorrechten van adel en geestelijkheid', ['De macht van de arbeiders in de fabrieken', 'De slavernij in de Nederlandse koloniën', 'De bezetting van Frankrijk door Duitsland'],
    'Vóór 1789 betaalden adel en geestelijkheid bijna geen belasting en hadden ze veel voorrechten. De derde stand eiste gelijkheid.');
  const havelaar = 'Uit Max Havelaar (Multatuli, 1860), in eigen woorden: de Javaanse boeren moeten op bevel van hun hoofden suiker en koffie verbouwen voor de Nederlanders. Zelf lijden ze honger.';
  bmc('B.8.6', 't', havelaar, 'Welk systeem bekritiseert Multatuli in deze bron?', 'Het cultuurstelsel', ['De slavenhandel', 'Het leenstelsel', 'Het handelskapitalisme van de VOC'],
    'Onder het cultuurstelsel (vanaf 1830) moesten Javaanse boeren een deel van hun grond gebruiken voor producten voor de Europese markt. Nederland verdiende er veel aan.');
  bmc('A.1', 't', havelaar, 'Multatuli was zelf ambtenaar op Java geweest. Wat zegt dat over deze bron?', 'Hij kende de situatie zelf, maar was boos en dus niet neutraal.', ['Hij kende de situatie zelf, dus zijn verhaal is volledig betrouwbaar.', 'Een roman is altijd verzonnen, dus de bron zegt niets.', 'Hij was ambtenaar, dus hij geeft vooral de mening van de regering weer.'],
    'Een ooggetuige is waardevol, maar ook iemand met een standpunt. Multatuli wilde de lezer overtuigen, dus vergelijk je zijn verhaal met andere bronnen.');
  const staking = 'Uit een pamflet dat op 25 februari 1941 in Amsterdam werd verspreid: “Staakt! Staakt! Staakt! … Protesteert tegen de afschuwelijke Jodenvervolging!”';
  bmc('B.9.4', 'b', staking, 'Bij welke gebeurtenis hoort dit pamflet?', 'De Februaristaking', ['De Hongerwinter', 'De Spoorwegstaking van 1944', 'De april-meistakingen van 1943'],
    'Na de eerste razzia’s op Joodse mannen in Amsterdam legden tienduizenden mensen op 25 en 26 februari 1941 het werk neer.');
  bmc('B.9.3', 't', staking, 'Wat laat deze bron zien over Nederland in de oorlog?', 'Er was ook openlijk verzet tegen de Jodenvervolging.', ['Alle Nederlanders werkten mee met de bezetter.', 'De bezetter liet de Joden in Nederland met rust.', 'De staking werd door de Duitsers georganiseerd.'],
    'De Februaristaking was het enige grote openlijke protest in bezet Europa tegen de Jodenvervolging. De Duitsers sloegen de staking hard neer.');
  const ijzer = 'Winston Churchill in een toespraak in 1946. Vrij vertaald: “Van Stettin aan de Oostzee tot Triëst aan de Adriatische Zee is een ijzeren gordijn neergedaald over het continent.”';
  bmc('B.10.2', 't', ijzer, 'Wat bedoelde Churchill met het ijzeren gordijn?', 'De grens tussen communistisch Oost-Europa en democratisch West-Europa', ['De muur die in 1946 dwars door Berlijn werd gebouwd tussen oost en west', 'De nieuwe grens tussen Frankrijk en Duitsland na de Tweede Wereldoorlog', 'Het verbod van de Sovjet-Unie op handel met de Verenigde Staten'],
    'Churchill bedoelde de grens tussen het gebied van de Sovjet-Unie en het Westen. De Berlijnse Muur werd pas in 1961 gebouwd.');
  const drees = 'Een bekende uitdrukking uit de jaren vijftig: oudere mensen zeggen dat ze “van Drees trekken”.';
  bmc('B.10.3', 'b', drees, 'Wat bedoelden ouderen met “van Drees trekken”?', 'Ze kregen een uitkering van de staat voor hun oude dag.', ['Ze kregen een prijs van de koningin.', 'Ze mochten gratis met de trein reizen.', 'Ze moesten belasting betalen aan minister Drees.'],
    'In 1947 kwam er op initiatief van minister Drees een noodwet voor ouderen. In 1957, toen Drees minister-president was, kwam de AOW. Iedereen vanaf 65 kreeg een uitkering.');
  const indie = 'Een spreuk die vanaf 1914 in Nederland bekend werd: “Indië verloren, rampspoed geboren.”';
  bmc('B.10.1', 't', indie, 'Wat drukt deze spreuk uit?', 'Veel Nederlanders vonden Indië nodig voor de welvaart.', ['Nederlanders wilden Indië zo snel mogelijk onafhankelijk maken.', 'Indië had Nederland vooral geld gekost.', 'De Indonesische nationalisten wilden bij Nederland blijven.'],
    'De kolonie leverde veel op. Daarom vreesden veel Nederlanders voor de economie toen Indonesië onafhankelijk wilde worden.');
  const luther = 'Maarten Luther, 1517, in eigen woorden: niet de aflaat, maar alleen het geloof en Gods genade redden de mens. Een aflaat kopen heeft geen zin.';
  bmc('B.5.2', 't', luther, 'Tegen welke gewoonte van de katholieke kerk was deze kritiek gericht?', 'Het verkopen van vergeving van zonden', ['Het vieren van Pasen en Kerstmis', 'Het lezen van de Bijbel in het Latijn', 'Het bouwen van kloosters op het platteland'],
    'Met een aflaat kon je je straf voor zonden verminderen. De kerk verkocht ze om geld op te halen, onder andere voor de Sint-Pieter in Rome.');
  const kinderwet = 'Uit het Kinderwetje van Van Houten (1874), in eigen woorden: kinderen onder de twaalf jaar mogen niet meer in fabrieken werken.';
  bmc('B.8.4', 't', kinderwet, 'Waarom was deze wet maar een eerste stap?', 'Kinderen mochten nog wel thuis en op het land werken.', ['De wet gold alleen voor kinderen van rijke ouders.', 'Kinderen moesten nu nog langer in de fabriek werken.', 'De wet werd al na één jaar door het parlement weer afgeschaft.'],
    'De wet verbood alleen fabrieksarbeid. Werk in de landbouw en thuis bleef toegestaan. Pas met de leerplichtwet van 1900 moesten kinderen naar school.');
  const proclamatie = 'Uit de proclamatie van 17 augustus 1945, vrij vertaald: “Wij, het volk van Indonesië, verklaren hierbij de onafhankelijkheid van Indonesië.” Ondertekend door Soekarno en Hatta.';
  bmc('B.10.1', 'b', proclamatie, 'Hoe reageerde Nederland eerst op deze verklaring?', 'Nederland stuurde soldaten om het gezag te herstellen.', ['Nederland erkende Indonesië dezelfde dag.', 'Nederland verkocht Indonesië aan Japan.', 'Nederland gaf Indonesië meteen een eigen koning.'],
    'Nederland zette troepen in, de zogenoemde politionele acties. Pas in december 1949 droeg Nederland de soevereiniteit over.');
  const handvest = 'Uit de emancipatiewet van 1862, in eigen woorden: de slavernij in Suriname en op de Antillen eindigt op 1 juli 1863. In Suriname moeten de vrijgemaakte mensen nog tien jaar onder staatstoezicht werken.';
  bmc('B.7.2', 'v', handvest, 'Wat laat deze bron zien over de afschaffing van de slavernij door Nederland?', 'Ook na 1863 waren de mensen nog niet echt vrij.', ['De slavenhouders kregen een straf voor de slavernij.', 'De tot slaaf gemaakten kregen een vergoeding van de staat.', 'Nederland was het eerste land dat de slavernij afschafte.'],
    'Slavenhouders kregen een vergoeding, de tot slaaf gemaakten niet. Door het staatstoezicht moesten de meesten nog tot 1873 op de plantages werken.');
  const aletta = 'Aletta Jacobs vroeg in 1883 aan het gemeentebestuur van Amsterdam om op de lijst van kiezers te komen. Ze voerde aan dat de wet alleen “ingezetenen” met genoeg inkomen noemde, en niet zei dat het om mannen moest gaan.';
  bmc('B.8.5', 't', aletta, 'Wat was het gevolg van deze actie van Aletta Jacobs?', 'De grondwet werd aangepast, zodat alleen mannen kiesrecht hadden.', ['Vrouwen kregen in 1884 kiesrecht.', 'Aletta Jacobs werd gekozen in de Tweede Kamer.', 'Het kiesrecht werd voor alle mannen en vrouwen helemaal afgeschaft.'],
    'Haar verzoek werd afgewezen en in 1887 schreef de grondwet expliciet voor dat alleen mannen mochten stemmen. Vrouwen kregen passief kiesrecht in 1917 en actief kiesrecht in 1919.');

  // Oorzaak en gevolg, continuïteit en verandering, redeneren
  mc('B.1.1', 't', 'Waarom hadden zij maar weinig spullen?', 'Ze trokken steeds verder en moesten alles kunnen meenemen.', ['Ze mochten van hun leider niets bezitten.', 'Er was nog geen materiaal om iets van te maken.', 'Ze ruilden al hun spullen meteen voor graan bij de eerste boeren.'],
    'Wie steeds verhuist, kan alleen meenemen wat hij kan dragen. Pas boeren in vaste dorpen gingen bezit verzamelen, zoals huizen, vee en voorraden.', { ctx: 'Jagers-verzamelaars trokken soms wel tien keer per jaar naar een nieuwe plek.' });
  mc('B.1.2', 't', 'Wat was een belangrijk gevolg van de landbouwrevolutie?', 'Er ontstonden vaste dorpen en er kwam bezit en handel.', ['Mensen gingen weer rondtrekken.', 'Er waren minder mensen nodig om voedsel te maken, dus kwamen er fabrieken.', 'Iedereen werd even rijk.'],
    'Boeren bleven bij hun akkers wonen. Er kwamen voedseloverschotten, bezit, ruilhandel en verschil tussen rijk en arm.');
  mc('B.2.1', 'b', 'Welk idee uit het oude Griekenland gebruiken we nog steeds?', 'Democratie: burgers beslissen mee over hun stad.', ['Absolutisme: één vorst heeft alle macht.', 'Het leenstelsel: land in ruil voor trouw.', 'Het cultuurstelsel: verplichte teelt van gewassen.'],
    'In Athene mochten vrije mannen meebeslissen in de volksvergadering. Vrouwen, slaven en buitenlanders mochten dat niet.');
  mc('B.2.3', 't', 'Wat veranderde er daardoor voor de christenen in het Romeinse Rijk?', 'Ze mochten hun geloof voortaan vrij uitoefenen.', ['Ze werden harder vervolgd dan ooit.', 'Ze moesten de Romeinse goden gaan aanbidden.', 'Ze moesten het rijk verlaten.'],
    'In 313 gaf Constantijn de christenen vrijheid van godsdienst. Aan het eind van de vierde eeuw werd het christendom de staatsgodsdienst.', { ctx: 'In 313 sloten keizer Constantijn en zijn medekeizer Licinius in Milaan een afspraak over godsdienst.' });
  mc('B.3.1', 't', 'Hoe probeerden missionarissen als Willibrord en Bonifatius de Friezen te bekeren?', 'Ze preekten, doopten mensen en bouwden kerken, met steun van de Frankische vorsten.', ['Ze vertaalden de Bijbel in het Fries en lieten de Friezen die zelf lezen.', 'Ze lieten de Friezen elk jaar opnieuw kiezen tussen hun eigen goden en God.', 'Ze kwamen met een groot leger uit Rome en dwongen de Friezen tot het geloof.'],
    'Willibrord werd bisschop van Utrecht. Bonifatius werd in 754 bij Dokkum vermoord. De bekering ging vaak samen met de uitbreiding van het Frankische rijk.');
  mc('B.3.2', 'b', 'In welke stad ontving Mohammed volgens de islam zijn eerste openbaringen?', 'Mekka', ['Jeruzalem', 'Bagdad', 'Constantinopel'],
    'Rond 610 kreeg Mohammed in een grot bij Mekka zijn eerste openbaringen. In 622 trok hij naar Medina: het begin van de islamitische jaartelling.');
  mc('B.3.3', 't', 'Hoe kwam de islam in Spanje terecht?', 'Islamitische legers staken in 711 vanuit Noord-Afrika over.', ['Kooplieden uit de Hanze brachten hem mee.', 'Karel de Grote verspreidde hem.', 'Kruisvaarders namen hem na hun tochten mee terug naar Europa.'],
    'Binnen honderd jaar na Mohammed verspreidde de islam zich van Arabië tot Spanje. In Al-Andalus bloeiden wetenschap en cultuur.');
  mc('B.3.4', 't', 'Waarom was het hofstelsel nodig in de vroege middeleeuwen?', 'Er was weinig handel, dus moest een domein zelf alles maken wat het nodig had.', ['De steden waren te groot en te druk, dus gingen mensen op het land wonen.', 'De koning wilde dat iedereen in de stad ging wonen en daar belasting betaalde.', 'De boeren wilden graag horig worden, omdat ze dan geen werk meer hoefden te doen.'],
    'Na de val van het Romeinse Rijk was er weinig handel en geld. Een hof moest dus zelfvoorzienend zijn: een autarkische economie.');
  mc('B.4.1', 't', 'Waarom ontstonden veel steden op zulke plekken?', 'Daar kwamen kooplieden langs om te handelen.', ['Daar was de grond het vruchtbaarst voor graan.', 'Daar woonden de meeste ridders.', 'Daar mochten volgens de kerk alleen steden staan.'],
    'Vanaf ongeveer 1000 groeide de handel. Op plekken waar kooplieden samenkwamen, zoals bij een brug of haven, ontstonden markten en steden.', { ctx: 'Op een kaart van de Nederlanden rond 1300 liggen veel steden aan een rivier, vaak op een plek waar ook een weg de rivier kruist.' });
  mc('B.4.3', 't', 'Wat deden de Bourgondische hertogen om hun gebieden meer tot één staat te maken?', 'Ze stelden centrale instellingen in, zoals de Staten-Generaal.', ['Ze schaften alle belastingen af.', 'Ze gaven elke stad een eigen koning.', 'Ze lieten de gewesten voortaan onderling oorlog voeren om de macht.'],
    'Filips de Goede riep in 1464 de eerste Staten-Generaal bijeen. Met één bestuur, belasting en rechtspraak groeiden de gewesten naar elkaar toe.');
  mc('B.5.1', 't', 'Waarom zochten de Portugezen in de 15e eeuw een zeeroute naar Azië?', 'Om specerijen te kopen zonder tussenhandelaren in het Midden-Oosten.', ['Om als eersten de Noordpool te ontdekken en in kaart te brengen.', 'Om tot slaaf gemaakte mensen uit Azië naar hun plantages in Amerika te brengen.', 'Om de rijke Hanzesteden aan de Oostzee via zee te kunnen veroveren.'],
    'Specerijen kwamen via Arabische en Venetiaanse handelaren naar Europa en waren duur. Rechtstreeks handelen leverde veel meer op.', { ctx: 'In 1453 veroverden de Ottomanen Constantinopel. De handel in specerijen uit Azië liep via Arabische en Italiaanse kooplieden.' });
  mc('B.6.2', 't', 'Wie hadden in de steden van de Republiek de macht?', 'De regenten, rijke kooplieden uit een kleine groep families', ['De adel, die het meeste land rond de stad bezat', 'De stadhouder, die alle stadsbesturen in de Republiek zelf koos', 'Alle inwoners van de stad, die elk jaar stemden'],
    'Regenten zaten in de vroedschap en kozen elkaar. Zo bleef de macht in handen van een kleine groep rijke families.', { ctx: 'In Amsterdam zaten in de 17e eeuw steeds leden van dezelfde families in het stadsbestuur, zoals de families Bicker en De Graeff.' });
  mc('B.6.3', 't', 'Welke rol had de stadhouder in de Republiek?', 'Hij was legeraanvoerder en werd benoemd door de Staten van een gewest.', ['Hij was de erfelijke koning van alle zeven gewesten samen, net als in Frankrijk.', 'Hij werd door alle burgers gekozen voor een periode van vier jaar.', 'Hij was het hoofd van de katholieke kerk in Holland.'],
    'De Republiek had geen koning. De stadhouder, meestal een prins van Oranje, voerde het leger aan en werd door de Staten van een gewest benoemd. De regenten hadden veel macht.');
  mc('B.7.1', 't', 'Welke Nederlandse compagnie had in de zeventiende eeuw het alleenrecht op de handel op West-Afrika en Amerika, ook in tot slaaf gemaakte mensen?', 'De West-Indische Compagnie (WIC)', ['De Verenigde Oost-Indische Compagnie (VOC)', 'De Hanze', 'De Nederlandsche Handel-Maatschappij'],
    'De WIC (1621) handelde op het Atlantische gebied. Nederland vervoerde honderdduizenden tot slaaf gemaakte Afrikanen naar Amerika.');
  mc('B.8.1', 't', 'Wat veranderde er door de grondwet van 1848?', 'Voortaan waren de ministers verantwoordelijk, en niet de koning.', ['Alle mannen en vrouwen van 21 jaar en ouder kregen meteen kiesrecht.', 'De koning kreeg meer macht en mocht zelf de wetten maken.', 'Nederland werd een republiek zonder koning, met een president.'],
    'Door de ministeriële verantwoordelijkheid ligt de politieke macht bij de ministers en het parlement. De koning is onschendbaar.');
  mc('B.8.2', 't', 'Wat betekent het dat Nederland een parlementair stelsel heeft?', 'Een kabinet heeft de steun van een meerderheid in het parlement nodig.', ['Het parlement wordt benoemd door de koning.', 'De minister-president wordt elke vier jaar rechtstreeks door het volk gekozen.', 'Het parlement mag geen wetten wijzigen.'],
    'Sinds 1868 geldt de vertrouwensregel: als de Tweede Kamer het vertrouwen in een minister opzegt, moet die aftreden.', { ctx: 'In februari 2010 stapte de PvdA uit het kabinet-Balkenende IV. Het kabinet had daardoor geen meerderheid meer in de Tweede Kamer en viel.' });
  mc('B.8.3', 'b', 'Wat maakte de stoommachine mogelijk?', 'Fabrieken konden overal staan en veel meer produceren.', ['Mensen konden voor het eerst met de telefoon bellen.', 'Schepen konden voor het eerst de oceaan oversteken.', 'Boeren hoefden geen paarden meer te houden.'],
    'Fabrieken waren niet langer afhankelijk van wind of stromend water. Ook treinen en stoomschepen maakten vervoer sneller en goedkoper.', { ctx: 'Vóór 1800 stonden molens en werkplaatsen vaak bij stromend water of op een winderige plek. In de 19e eeuw kwamen er fabrieken met stoommachines.' });
  mc('B.8.7', 't', 'Waarom wilden Europese landen toen koloniën in Afrika en Azië?', 'Ze hadden grondstoffen nodig voor hun fabrieken en nieuwe markten om te verkopen.', ['Ze wilden de mensen daar zo snel mogelijk kiesrecht en vrijheid geven.', 'Ze hadden te weinig inwoners in eigen land en zochten nieuwe arbeiders.', 'Ze wilden af van hun eigen industrie en weer gaan leven van landbouw.'],
    'De industrie had rubber, katoen, olie en metalen nodig. Koloniën leverden grondstoffen en waren tegelijk een markt voor Europese producten.', { ctx: 'Rond 1900 waren de fabrieken in Engeland, Duitsland en Frankrijk sterk gegroeid.' });
  mc('B.9.2', 't', 'Welk kenmerk hoort bij het nationaalsocialisme?', 'Een leider met alle macht en het idee dat het eigen volk beter is', ['Vrije verkiezingen waarbij meerdere partijen meedoen aan de macht', 'Gelijke rechten voor alle mensen, welk volk of geloof ze ook hebben', 'Vreedzame samenwerking met andere landen in de Volkenbond'],
    'Hitler had als Führer alle macht. Andere partijen werden verboden en Joden en andere groepen werden vervolgd.');
  mc('A.4', 'v', 'Wat was daarvan een gevolg?', 'In de steden ontstonden arbeiderswijken met slechte woningen.', ['Het platteland raakte overbevolkt omdat er meer kinderen kwamen.', 'Fabrieken verhuisden juist naar kleine dorpen op het platteland.', 'De steden werden kleiner en rustiger.'],
    'Door de trek naar de stad groeiden de steden snel. Er werden goedkope, slechte arbeiderswoningen gebouwd, vaak klein, vochtig en zonder riolering.', { ctx: 'In de 19e eeuw kwamen er in Nederland fabrieken met stoommachines. Veel mensen trokken van het platteland naar de stad.' });
  mc('A.4', 'v', 'Welke uitspraak noemt een oorzaak van de Gouden Eeuw van de Republiek?', 'Na de Val van Antwerpen (1585) vluchtten veel kooplieden naar Amsterdam.', ['In de Gouden Eeuw werden er in Amsterdam heel veel mooie schilderijen gemaakt.', 'De VOC werd in 1799 opgeheven.', 'Amsterdam groeide in de zeventiende eeuw sterk.'],
    'Kooplieden en vakmensen uit de Zuidelijke Nederlanden brachten geld, kennis en handelscontacten mee. De andere zinnen beschrijven de Gouden Eeuw of iets wat later gebeurde.', { ctx: 'Historici zoeken verklaringen voor de vraag waarom de Republiek rond 1600 zo snel rijk werd.' });
  mc('A.5', 't', 'Welke uitspraak beschrijft een verandering, en geen continuïteit, tussen 1900 en nu?', 'Vrouwen hebben nu kiesrecht, in 1900 nog niet.', ['Nederland is een koninkrijk, toen en nu.', 'Amsterdam is de hoofdstad, toen en nu.', 'Gemalen houden de polders droog, toen en nu.'],
    'Continuïteit betekent dat iets hetzelfde bleef. Vrouwen kregen in 1919 kiesrecht; dat is dus een verandering. De andere drie zijn in 1900 en nu hetzelfde.');
  mc('A.5', 't', 'Wat is een belangrijke verandering in Nederland sinds de jaren zestig?', 'De verzuiling nam af: mensen leefden minder in hun eigen zuil.', ['Vrouwen kregen in de jaren zestig voor het eerst kiesrecht.', 'De koning kreeg weer meer macht.', 'Nederland werd weer een land van boeren.'],
    'Kerken liepen leeg, de televisie bracht nieuwe ideeën en jongeren gingen hun eigen weg. Vrouwen hadden al sinds 1919 kiesrecht.');
  vo('A.2', 'Zet deze gebeurtenissen in de goede volgorde, van vroeg naar laat.', ['Karel de Grote wordt keizer', 'De Beeldenstorm', 'De Vrede van Münster', 'De Franse Revolutie'],
    '800, 1566, 1648 en 1789.');
  vo('A.3', 'Zet deze tijdvakken in de goede volgorde.', ['Tijd van monniken en ridders', 'Tijd van steden en staten', 'Tijd van ontdekkers en hervormers', 'Tijd van regenten en vorsten'],
    'Monniken en ridders (500–1000), steden en staten (1000–1500), ontdekkers en hervormers (1500–1600), regenten en vorsten (1600–1700).');
  vo('B.9.4', 'Zet deze gebeurtenissen uit de Tweede Wereldoorlog in Nederland in de goede volgorde.', ['Bombardement op Rotterdam', 'Februaristaking', 'Hongerwinter', 'Bevrijding'],
    'Mei 1940, februari 1941, winter 1944–1945 en mei 1945.');
  jo('B.9.3', JO, [['Joden moesten vanaf 1942 in Nederland een gele ster dragen.', true], ['Via Westerbork werden Joden naar vernietigingskampen in Polen gebracht.', true], ['Van de Joden in Nederland overleefde de meerderheid de oorlog.', false]],
    'Van de ongeveer 140.000 Joden in Nederland werden er ruim 100.000 vermoord. Dat is een groter deel dan in veel andere West-Europese landen.');
  jo('B.6.1', JO, [['De VOC kreeg van de Staten-Generaal het alleenrecht op de handel in Azië.', true], ['Ook gewone burgers konden aandelen in de VOC kopen.', true], ['De VOC handelde vooral in graan uit de Oostzee.', false]],
    'De VOC (1602) handelde in specerijen, textiel en thee uit Azië. De graanhandel met de Oostzee heette de moedernegotie.');
  jo('B.4.2', JO, [['Floris V gaf steden stadsrechten, zodat ze hem steunden tegen de adel.', true], ['Een stad met stadsrechten mocht vaak een eigen markt houden en eigen belasting heffen.', true], ['Floris V was koning van de Nederlanden.', false]],
    'Floris V was graaf van Holland. Steden kregen rechten in ruil voor geld en steun, en werden zo zelfstandiger.');
  jo('B.10.3', JO, [['In de jaren zestig kwamen er gastarbeiders uit onder andere Turkije en Marokko naar Nederland.', true], ['De pil maakte het voor vrouwen makkelijker om zelf te bepalen wanneer ze kinderen kregen.', true], ['In de jaren zestig nam het aantal kerkgangers sterk toe.', false]],
    'De jaren zestig waren een tijd van ontzuiling, welvaart en emancipatie. Het aantal kerkgangers daalde juist.');
  mc('B.2.2', 'b', 'Welke stad ontstond bij dit fort?', 'Utrecht', ['Amsterdam', 'Rotterdam', 'Groningen'],
    'Utrecht begon rond het jaar 50 als het Romeinse fort Traiectum, bij een oversteekplaats over de Rijn.', { ctx: 'Rond het jaar 50 bouwden de Romeinen een fort, Traiectum, bij een plek waar je de Rijn kon oversteken.' });
  mc('B.2.2', 't', 'Hoe beïnvloedden de Romeinen de Germanen langs de limes?', 'Door handel namen Germanen Romeinse producten, munten en gewoonten over.', ['De Germanen moesten allemaal Latijn spreken.', 'De Romeinen lieten de Germanen met rust en er was geen contact.', 'De Germanen werden allemaal christen.'],
    'Over de grens heen werd gehandeld. Germanen dienden ook in het Romeinse leger. Zo kwamen bijvoorbeeld Latijnse woorden als muur (murus) in onze taal.');
  mc('B.6.4', 't', 'Welke uitspraak past bij het absolutisme?', '“De staat, dat ben ik.”', ['“Alle mensen zijn gelijk voor de wet.”', '“Geen belasting zonder vertegenwoordiging.”', '“De macht ligt bij het volk.”'],
    'Deze uitspraak wordt toegeschreven aan Lodewijk XIV van Frankrijk. Een absolute vorst had alle macht en hoefde aan niemand verantwoording af te leggen.', { ctx: 'Lodewijk XIV regeerde van 1643 tot 1715 over Frankrijk. Hij besliste over oorlog, belastingen en godsdienst zonder iemand te raadplegen.' });

  // ===== Uitbreiding 11-12: elk doel minstens 5 vragen, meer redeneervragen =====
  mc('B.1.1', 't', 'Wat zegt dit over hun manier van leven?',
    'Ze trokken met de seizoenen mee naar plekken met voedsel.', ['Ze hadden vaste akkers in het rivierdal waar ze noten verbouwden.', 'Ze ruilden hun noten op een vaste markt met boeren uit de stad.', 'Ze bleven het hele jaar op één plek wonen, vlak bij het voedsel.'],
    'Jagers-verzamelaars verbouwden niets. Ze trokken mee met het wild en gingen naar plekken waar vruchten, noten of vis waren.', { ctx: 'Een groep jagers-verzamelaars trekt in de herfst naar een rivierdal waar veel hazelnoten groeien.' });
  jo('B.1.1', JO, [['Jagers-verzamelaars hadden weinig bezit, omdat ze alles moesten meedragen.', true], ['Jagers-verzamelaars trokken rond omdat hun koeien en schapen steeds nieuw gras nodig hadden.', false], ['Als het wild wegtrok, trokken de jagers mee.', true]],
    'Wie rondtrekt, neemt weinig mee. Vee houden hoort bij boeren en herders, niet bij jagers-verzamelaars.');
  mc('B.1.1', 'b', 'Waarom bouwden jagers-verzamelaars meestal geen stevige huizen?',
    'Ze bleven maar korte tijd op dezelfde plek.', ['Ze kenden het vuur nog niet.', 'Er groeiden nog geen bomen in Europa.', 'Ze woonden altijd in grotten en hutten van steen.'],
    'Een kamp van takken en dierenhuiden was snel gebouwd en snel weer afgebroken. Pas boeren, die op één plek bleven, bouwden stevige huizen.');
  mc('B.2.1', 't', 'Van welke cultuur is deze bouwstijl afgeleid?',
    'De Grieks-Romeinse cultuur', ['De cultuur van de Germanen', 'De cultuur van de Vikingen', 'De cultuur van de jagers-verzamelaars'],
    'Zuilen en een fronton komen van Griekse tempels zoals het Parthenon. In de 18e en 19e eeuw werd die stijl veel nagebootst: het classicisme.', { ctx: 'Een gebouw uit 1850 heeft een voorgevel met zuilen en een driehoekig fronton.' });
  mc('B.2.1', 'b', 'Wat hebben we overgenomen van de oude Grieken?',
    'De Olympische Spelen', ['De boekdrukkunst', 'De stoommachine', 'Het buskruit'],
    'De Olympische Spelen werden in het oude Griekenland gehouden ter ere van Zeus. In 1896 werden ze opnieuw ingevoerd.');
  mc('B.2.3', 't', 'Hoe werd het christendom de staatsgodsdienst van het Romeinse Rijk?', 'Keizer Theodosius maakte het rond 380 tot staatsgodsdienst.', ['Keizer Nero bekeerde zich en verbood alle andere goden.', 'De apostel Paulus werd tot keizer van Rome gekroond.', 'Constantijn liet in 313 alle Romeinse tempels afbreken.'],
    'In 313 kregen christenen onder Constantijn vrijheid van godsdienst. Rond 380 maakte keizer Theodosius het christendom tot staatsgodsdienst. Nero vervolgde juist christenen.');
  mc('B.2.3', 't', 'Waarom werden christenen in de eerste eeuwen soms vervolgd in het Romeinse Rijk?',
    'Ze weigerden offers te brengen aan de Romeinse goden en de keizer.', ['Ze weigerden belasting te betalen aan de keizer in Rome.', 'Ze wilden zelf de macht overnemen en een eigen keizer kiezen.', 'Ze spraken geen Latijn en wilden geen Romeinse wetten volgen.'],
    'De Romeinen lieten veel godsdiensten toe, maar verwachtten wel offers aan de keizer. Christenen geloofden in één God en weigerden dat.');
  mc('B.3.1', 'b', 'In welke stad vestigde Willibrord rond 695 zijn bisschopszetel?',
    'Utrecht', ['Maastricht', 'Nijmegen', 'Dorestad'],
    'Willibrord kwam uit Engeland om de Friezen te bekeren. Utrecht werd het centrum van de kerk in de Noordelijke Nederlanden.');
  mc('B.3.1', 't', 'Waarom werkten missionarissen als Willibrord en Bonifatius graag samen met de Frankische vorsten?',
    'De Frankische vorsten beschermden hen en wilden de veroverde volken bekeren.', ['De Frankische vorsten waren nog heidens en moesten zelf eerst bekeerd worden.', 'De paus had de Franken verboden zelf te bekeren.', 'De missionarissen kregen alleen zo een eigen leger.'],
    'De Franken waren al christen. Een bekeerd volk was voor de vorst ook makkelijker te besturen. Zonder bescherming liepen missionarissen gevaar: Bonifatius werd in 754 bij Dokkum gedood.');
  mc('B.3.2', 't', 'Waarom begint de islamitische jaartelling in het jaar 622?', 'In dat jaar trok Mohammed met zijn volgelingen van Mekka naar Medina (de hidjra).', ['In dat jaar werd Mohammed geboren, in de handelsstad Mekka op het Arabisch schiereiland.', 'In dat jaar veroverden de eerste moslimlegers de stad Jeruzalem op de Byzantijnen.', 'In dat jaar werd de Koran voor het eerst gedrukt.'],
    'In 622 verhuisde Mohammed met zijn volgelingen naar Medina. Daar groeide de eerste moslimgemeenschap. Deze tocht, de hidjra, is het begin van de islamitische jaartelling.');
  mc('B.3.2', 't', 'Wat was de hidjra in 622?',
    'De tocht van Mohammed en zijn volgelingen van Mekka naar Medina', ['De eerste bedevaart van moslims naar het heiligdom in Mekka', 'De verovering van Jeruzalem door het leger van de kaliefen', 'Het opschrijven van alle verzen van de Koran in één boek'],
    'In Mekka werden Mohammed en zijn volgelingen bedreigd. Ze trokken naar Medina. Met dit jaar begint de islamitische jaartelling.');
  mc('B.3.3', 'b', 'In welk jaar staken Arabische en Berberse legers over naar het Iberisch Schiereiland?',
    '711', ['622', '800', '1492'],
    'In 711 begon de verovering van het grootste deel van Spanje en Portugal. In 1492 viel Granada, het laatste islamitische rijk daar.');
  jo('B.3.3', JO, [['Ongeveer honderd jaar na de dood van Mohammed liep het islamitische rijk van Spanje tot aan de Indus.', true], ['In de Slag bij Poitiers (732) stopte Karel Martel de opmars van een Arabisch leger in Frankrijk.', true], ['De islam verspreidde zich in de 7e eeuw vooral over Noord-Europa.', false]],
    'De islam verspreidde zich snel over het Midden-Oosten, Noord-Afrika en Spanje. Noord-Europa werd in die tijd juist christelijk.');
  mc('B.3.3', 't', 'Hoe raakte de kennis van Griekse geleerden zoals Aristoteles in de middeleeuwen weer bekend in West-Europa?',
    'Via vertalingen uit het Arabisch, onder andere in Spanje', ['Via de Vikingen, die Griekenland plunderden', 'Via de Germanen, die de oude boeken in hun dorpen hadden bewaard', 'Via de jagers-verzamelaars in Scandinavië'],
    'Geleerden in de islamitische wereld vertaalden en bestudeerden Griekse teksten. In steden als Toledo werden die weer in het Latijn vertaald.');
  mc('B.4.2', 'v', 'Waarom trokken horigen van het platteland graag naar een stad met stadsrechten?', 'Wie een jaar en een dag in de stad woonde, werd vrij van zijn heer.', ['In de stad hoefde niemand ooit belasting te betalen.', 'Horigen kregen in de stad gratis grond om te boeren.', 'De graaf betaalde iedere nieuwe inwoner van de stad een flinke beloning in geld.'],
    'Veel steden hadden de regel dat een horige na een jaar en een dag vrij was. Steden hadden eigen rechten en bestuur, zodat de heer van het platteland er geen macht meer had.');
  mc('B.4.3', 'b', 'Welke Bourgondische hertog bracht in de 15e eeuw een groot deel van de Nederlanden onder één bestuur?',
    'Filips de Goede', ['Karel de Grote', 'Willem van Oranje', 'Floris V'],
    'Filips de Goede verwierf door erfenis, koop en oorlog gewesten als Holland, Zeeland, Brabant en Vlaanderen.');
  mc('B.4.3', 't', 'Hoe heette deze vergadering?',
    'De Staten-Generaal', ['De Tweede Kamer', 'De Raad van State', 'De Hanze'],
    'De hertog riep de Staten-Generaal bijeen om over belastingen te praten. Zo groeiden de gewesten naar één bestuur: het begin van staatsvorming.', { ctx: 'In 1464 kwamen afgevaardigden van de gewesten voor het eerst samen in Brugge.' });
  mc('B.5.1', 'v', 'Waarom konden Europese schepen rond 1500 verder de oceaan op dan eerder?', 'Ze hadden betere schepen en hulpmiddelen zoals kompas en astrolabium.', ['Ze voeren al met stoomschepen, die niet meer afhankelijk waren van de wind.', 'De oceanen waren rond 1500 veel rustiger en kleiner dan in de middeleeuwen.', 'De paus gaf hun kaarten van de hele wereld.'],
    'Nieuwe scheepstypen konden ook tegen de wind in kruisen. Met kompas en astrolabium konden zeelieden hun richting en positie beter bepalen. Stoomschepen kwamen pas in de 19e eeuw.');
  jo('B.5.1', JO, [['Betere schepen en hulpmiddelen zoals het kompas maakten lange zeereizen mogelijk.', true], ['Columbus wist in 1492 dat hij in een voor Europeanen onbekend werelddeel aankwam.', false], ['Ook het verspreiden van het christendom was een reden voor ontdekkingsreizen.', true]],
    'Columbus dacht dat hij in Azië (Indië) was aangekomen. Daarom noemde hij de bewoners “Indianen”.');
  mc('B.5.2', 'b', 'Welke uitvinding maakte dit mogelijk?',
    'De boekdrukkunst', ['De stoommachine', 'Het kompas', 'De telegraaf'],
    'Met de drukpers van Gutenberg (rond 1450) konden pamfletten en bijbels snel en goedkoop in grote aantallen worden gemaakt.', { ctx: 'Luther schreef zijn ideeën vanaf 1517 in korte pamfletten. Binnen een paar jaar waren er honderdduizenden exemplaren in heel Duitsland.' });
  mc('B.6.1', 't', 'Hoe kon de VOC in 1602 genoeg geld verzamelen voor zulke tochten?',
    'Ze verkocht aandelen aan veel verschillende mensen.', ['De koning van de Republiek betaalde alles.', 'Ze leende het geld van de Spaanse koning.', 'Elke stad moest belasting aan de VOC betalen.'],
    'Door aandelen te verkopen werd het risico over veel mensen verdeeld. De Republiek had geen koning.', { ctx: 'Een tocht naar Azië duurde ruim een jaar. Een schip, de bemanning en de inkoop van specerijen kostten heel veel geld, en lang niet elk schip kwam terug.' });
  mc('B.6.2', 't', 'Waarom maakten schilders in de Republiek veel schilderijen van gewone burgers en het dagelijks leven?', 'Rijke burgers kochten kunst voor hun huis, niet alleen de kerk en de adel.', ['De kerk verplichtte schilders om vooral gewone burgers te schilderen.', 'Schilderijen van koningen en heiligen waren bij wet verboden.', 'Schilders kregen een vast loon van de stadhouder.'],
    'In de Republiek waren rijke kooplieden en regenten de belangrijkste kopers van kunst. Zij wilden portretten, landschappen en taferelen uit het dagelijks leven aan de muur.');
  mc('B.6.2', 't', 'Waarom zijn er uit de Gouden Eeuw zoveel schilderijen van huiskamers, schutters en landschappen, en weinig van heiligen?',
    'Rijke burgers kochten kunst voor thuis, en de protestantse kerk wilde geen schilderijen.', ['De paus had schilders in de Republiek verboden om nog heiligen te schilderen.', 'Er stonden in de Republiek bijna geen kerken meer om schilderijen in te plaatsen.', 'Verf om heiligen mee te schilderen was in die tijd veel te duur voor schilders.'],
    'In de Republiek waren burgers de kopers van kunst, niet de kerk of een hof. Zij wilden schilderijen die bij hun eigen leven pasten.');
  mc('B.6.3', 't', 'Waarin week de Republiek in de 17e eeuw af van landen als Frankrijk?',
    'Er was geen koning: de gewesten hadden de macht en de stadhouder diende de Staten.', ['Alle mannen en vrouwen mochten er stemmen voor de Staten-Generaal.', 'De paus in Rome bepaalde er wie er stadhouder en regent mocht worden.', 'Eén koning had er alle macht, zonder dat de gewesten iets te zeggen hadden.'],
    'De Republiek was een bond van zeven gewesten. In Frankrijk regeerde een absolute vorst.');
  jo('B.6.4', JO, [['Een absolute vorst moest voor nieuwe belastingen toestemming vragen aan een gekozen parlement.', false], ['Tijdens de regering van Lodewijk XIV kwamen de Franse Staten-Generaal niet bijeen.', true], ['Een absolute vorst had een groot leger en veel ambtenaren in dienst.', true]],
    'Een absolute vorst besliste zelf over belastingen. De Franse Staten-Generaal kwamen tussen 1614 en 1789 niet bijeen.');
  mc('B.7.1', 't', 'Hoeveel Afrikanen werden tussen 1500 en 1870 ongeveer gedwongen over de Atlantische Oceaan vervoerd?',
    'Ruim 12 miljoen', ['Ongeveer 100.000', 'Ongeveer 1 miljoen', 'Meer dan 100 miljoen'],
    'Historici schatten dat ruim 12 miljoen mensen op schepen werden gezet; velen overleefden de reis niet. Nederlandse schepen vervoerden er ruim 550.000.', { ctx: 'Op plantages in Amerika en het Caribisch gebied was veel werk, maar er waren weinig arbeiders.' });
  mc('B.7.1', 't', 'Welke producten werden er vooral verbouwd?',
    'Suiker, koffie en katoen', ['Thee, rijst en zijde', 'Nootmuskaat en kruidnagel', 'Graan en aardappelen'],
    'Tot slaaf gemaakte mensen moesten op de plantages zwaar werk doen voor producten die in Europa veel opbrachten.', { ctx: 'In de 18e eeuw lagen langs de rivieren in Suriname honderden plantages.' });
  jo('B.7.2', JO, [['Nederland schafte de slavernij in 1863 af.', true], ['Na 1863 moesten veel mensen in Suriname nog tien jaar verplicht op de plantages werken.', true], ['De plantage-eigenaren kregen bij de afschaffing geen geld.', false]],
    'De eigenaren kregen een vergoeding per persoon, de tot slaaf gemaakten zelf niet. Tot 1873 gold het staatstoezicht. Op 1 juli wordt Keti Koti gevierd.');
  mc('B.7.3', 'b', 'Welke gedachte hoort bij de Verlichting?',
    'Gebruik je eigen verstand en neem niet zomaar alles aan van kerk of koning.', ['De koning heeft zijn macht van God gekregen, dus je moet hem altijd gehoorzamen.', 'Alleen edelen zijn verstandig genoeg om mee te besturen in een land.', 'Wetenschap is gevaarlijk voor het geloof en moet daarom verboden worden.'],
    'Verlichtingsdenkers zoals Montesquieu en Rousseau vertrouwden op de rede. Hun ideeën werkten door in revoluties en grondwetten.');
  mc('B.7.3', 't', 'Welke drie zijn dat?',
    'De wetgevende, de uitvoerende en de rechterlijke macht', ['De koning, de kerk en de adel', 'De gemeentelijke, de provinciale en de landelijke macht', 'Het leger, de politie en de rechters'],
    'Dit heet de scheiding der machten (trias politica). Zo kan niemand alle macht krijgen.', { ctx: 'Montesquieu wilde de macht in een staat verdelen over drie machten.' });
  mc('B.8.2', 'b', 'Wat betekent ministeriële verantwoordelijkheid, sinds 1848 in de Grondwet?',
    'De ministers zijn verantwoordelijk voor het beleid; de koning is onschendbaar.', ['De koning is verantwoordelijk en de ministers zijn onschendbaar.', 'De ministers worden door het volk gekozen.', 'De ministers mogen alleen wetten maken als de koning dat zelf eerst goedvindt.'],
    'Sinds 1848 moeten ministers zich verantwoorden tegenover het parlement. Dat is de kern van het parlementaire stelsel.');
  mc('B.8.2', 't', 'Wat gebeurt er dan meestal?',
    'Het kabinet biedt zijn ontslag aan.', ['De koning ontbindt de Eerste Kamer.', 'De Tweede Kamer wordt opgeheven.', 'Het kabinet regeert door zonder de Kamer.'],
    'In een parlementair stelsel heeft de regering het vertrouwen van het parlement nodig. Zonder die steun kan een kabinet niet verder.', { ctx: 'Een kabinet verliest de steun van de meerderheid in de Tweede Kamer.' });
  jo('B.8.2', JO, [['In een parlementair stelsel kan het parlement een minister of kabinet naar huis sturen.', true], ['Sinds 1848 mochten alle volwassen mannen en vrouwen stemmen.', false], ['Sinds 1848 wordt de Tweede Kamer rechtstreeks gekozen.', true]],
    'Na 1848 mochten alleen mannen stemmen die genoeg belasting betaalden (censuskiesrecht). Algemeen kiesrecht kwam pas in 1917 en 1919.');
  mc('B.8.3', 'b', 'Tussen welke steden reed deze trein?',
    'Amsterdam en Haarlem', ['Rotterdam en Den Haag', 'Utrecht en Arnhem', 'Amsterdam en Utrecht'],
    'De trein De Arend reed in 1839 tussen Amsterdam en Haarlem.', { ctx: 'Op 20 september 1839 reed de eerste trein in Nederland, getrokken door de locomotief De Arend.' });
  mc('B.8.3', 't', 'Waarom kwam de industrialisatie in Nederland later op gang dan in Engeland?',
    'Nederland had weinig steenkool en verdiende al goed aan handel.', ['In Nederland was de stoommachine lange tijd verboden.', 'Nederland had in die tijd veel te weinig arbeiders voor nieuwe fabrieken.', 'Nederland had geen havens om grondstoffen in te voeren.'],
    'Steenkool was nodig voor stoommachines. Rijke Nederlanders stopten hun geld liever in handel dan in fabrieken. Pas na 1870 ging het sneller.');
  mc('B.8.4', 't', 'Waarom werkten zoveel kinderen in fabrieken?',
    'Het loon van de ouders was te laag om het gezin te onderhouden.', ['Kinderen kregen in de fabriek meer loon dan volwassenen.', 'Een wet verplichtte kinderen vanaf acht jaar om te werken.', 'Naar school gaan was toen alleen voor rijke kinderen toegestaan.'],
    'Kinderen verdienden juist weinig, maar het gezin had elk loon nodig. Het Kinderwetje van Van Houten (1874) was een eerste stap tegen kinderarbeid.', { ctx: 'Rond 1860 werkten in Nederland duizenden kinderen jonger dan twaalf jaar in fabrieken, soms twaalf uur per dag.' });
  mc('B.8.5', 'b', 'Aletta Jacobs was de eerste vrouw in Nederland die …',
    'aan een universiteit studeerde en arts werd', ['minister werd', 'een zetel in de Tweede Kamer kreeg na verkiezingen', 'een eigen krant oprichtte'],
    'Aletta Jacobs kreeg in 1871 toestemming om te studeren. Later zette ze zich in voor vrouwenkiesrecht.');
  mc('B.8.5', 't', 'In welk jaar kregen vrouwen ook actief kiesrecht?',
    '1919', ['1848', '1917', '1945'],
    'In 1917 kregen vrouwen passief kiesrecht: ze konden gekozen worden. In 1919 mochten ze ook zelf stemmen.', { ctx: 'In 1917 kregen vrouwen in Nederland passief kiesrecht: ze konden gekozen worden. Aletta Jacobs had lang voor vrouwenkiesrecht gestreden.' });
  mc('B.8.6', 't', 'Wat bedoelen we met nationalisme in de 19e eeuw?',
    'Het streven naar een eigen staat voor een volk met een eigen taal', ['Het streven om alle landen samen te voegen tot één wereldrijk', 'Het idee dat de koning alle macht moet hebben', 'Het idee dat arbeiders van alle landen moeten samenwerken'],
    'Door nationalisme ontstonden in de 19e eeuw nieuwe staten zoals Duitsland en Italië.', { ctx: 'In de 19e eeuw ontstonden nieuwe staten, zoals België (1830), Italië (1861) en Duitsland (1871).' });
  mc('B.8.7', 't', 'Waarom bracht Nederland rond 1900 met oorlogen, zoals in Atjeh, heel Indonesië onder zijn gezag?',
    'Om grondstoffen zoals olie, tin en rubber te winnen en andere landen voor te zijn', ['Om de bevolking van Indonesië hetzelfde kiesrecht als Nederlanders te geven', 'Om er op de plantages de slavernij weer in te voeren voor goedkoop werk', 'Om er graan te verbouwen voor de bakkerijen en fabrieken in Nederland'],
    'Rond 1900 groeide de vraag naar grondstoffen. Ook wilde Nederland voorkomen dat andere Europese landen delen van de archipel innamen.');
  mc('B.8.7', 't', 'Welke grondstof uit Nederlands-Indië bedoelt de bron?',
    'Rubber', ['Tabak', 'Suiker', 'Koffie'],
    'Rubber van plantages op Sumatra was nodig voor banden van fietsen en auto’s. Ook tin en olie kwamen uit Indië.');
  jo('B.8.7', JO, [['Op de Conferentie van Berlijn (1884-1885) maakten Europese landen afspraken over de verdeling van Afrika.', true], ['Afrikanen mochten bij die afspraken meebeslissen.', false], ['Een afzetmarkt is een gebied waar je je producten kunt verkopen.', true]],
    'Afrikaanse volken werden niet gevraagd. De grenzen die Europeanen trokken, zie je nog op de kaart van Afrika.');
  mc('B.9.1', 'b', 'Waar begon deze economische crisis?',
    'In de Verenigde Staten, met de beurskrach in New York', ['In Duitsland, met de hoge herstelbetalingen na de oorlog', 'In Nederland, met de val van de gulden', 'In Japan, met een grote bankencrisis in Tokio'],
    'Na de beurskrach van oktober 1929 verspreidde de crisis zich over de wereld.', { ctx: 'Eind oktober 1929 daalden op een beurs de aandelenkoersen in een paar dagen heel sterk. Veel beleggers en banken gingen failliet.' });
  mc('B.9.1', 't', 'Hoe probeerde de Nederlandse overheid in de jaren dertig werklozen te helpen?', 'Met werkverschaffing: in ruil voor steun werkten ze aan wegen en kanalen.', ['Iedere werkloze kreeg een ruime uitkering, zonder enige voorwaarden.', 'Alle fabrieken werden door de staat overgenomen en uitgebreid.', 'Werklozen moesten verplicht naar Indië emigreren.'],
    'Werklozen kregen alleen steun als ze meewerkten aan werkverschaffing, bijvoorbeeld het graven van kanalen of de aanleg van het Amsterdamse Bos. Het werk was zwaar en slecht betaald.');
  mc('B.9.2', 't', 'Hoe noemen we zo’n staat?',
    'Een totalitaire staat', ['Een parlementaire democratie', 'Een republiek van gewesten', 'Een constitutionele monarchie'],
    'In een totalitaire staat bepaalt één partij ook wat er op school, in de krant en in verenigingen gebeurt.', { ctx: 'In nazi-Duitsland moesten jongeren bij de Hitlerjugend, waren kranten en radio in handen van de partij en waren vakbonden verboden.' });
  mc('B.9.2', 't', 'Welke Nederlandse partij steunde in de jaren dertig het nationaalsocialisme?',
    'De NSB', ['De SDAP', 'De ARP', 'De VVD'],
    'De Nationaal-Socialistische Beweging van Anton Mussert werd in 1931 opgericht. In de oorlog werkte ze samen met de Duitse bezetter.');
  mc('A.4', 't', 'Wat is een gevolg, en geen oorzaak, van de Franse Revolutie?',
    'Het einde van de voorrechten van de adel in Frankrijk', ['De hoge broodprijzen in 1788', 'De nieuwe ideeën van de Verlichting over vrijheid en gelijkheid', 'De grote schulden van de Franse staat'],
    'Hoge broodprijzen, ideeën van de Verlichting en de staatsschuld gingen vooraf aan de revolutie. Het afschaffen van de adellijke voorrechten kwam erna.');
  mc('A.4', 'v', 'Welke van deze is een diepere oorzaak van de Tweede Wereldoorlog, en niet de aanleiding?', 'De harde vredesvoorwaarden van Versailles en de wraakgevoelens in Duitsland', ['De Duitse inval in Polen op 1 september 1939, waarna Engeland de oorlog verklaarde', 'De Japanse aanval op de Amerikaanse vloot in Pearl Harbor in december 1941', 'De landing van de geallieerden in Normandië in juni 1944'],
    'Een diepere oorzaak speelt al langer. De aanleiding is de gebeurtenis die de oorlog laat beginnen: de inval in Polen. Pearl Harbor en Normandië gebeurden pas tijdens de oorlog.');
  mc('A.4', 't', 'Wat was daarvan een gevolg?',
    'Arbeiders werden schaars, waardoor hun lonen stegen.', ['De bevolking van Europa verdubbelde.', 'De boekdrukkunst werd uitgevonden.', 'Er kwamen meer horigen.'],
    'Er waren minder mensen om het land te bewerken. Wie overbleef, kon meer loon vragen. De boekdrukkunst kwam pas rond 1450 en had een andere oorzaak.', { ctx: 'Door de pest van 1347-1351 stierf een groot deel van de Europese bevolking.' });
  jo('A.4', JO, [['Een aanleiding is hetzelfde als een oorzaak op lange termijn.', false], ['Een gebeurtenis heeft vaak meerdere oorzaken.', true], ['Een gevolg kan zelf weer de oorzaak van iets nieuws zijn.', true]],
    'De aanleiding is de directe oorzaak, de druppel die de emmer doet overlopen. Oorzaken op lange termijn bouwen zich langzaam op.');
  mc('A.5', 't', 'Wat is een voorbeeld van continuïteit van de middeleeuwen tot rond 1850?',
    'Een groot deel van de mensen werkte in de landbouw.', ['De trein werd het belangrijkste vervoermiddel.', 'Alle kinderen gingen naar school.', 'Iedereen mocht stemmen.'],
    'Continuïteit betekent: iets blijft lange tijd hetzelfde. Tot ver in de 19e eeuw werkte een groot deel van de bevolking op het land; in 1850 nog bijna de helft.');
  mc('A.5', 'b', 'Wat is een anachronisme?',
    'Iets wat niet past in de tijd waarin het is geplaatst', ['Een bron die uit dezelfde tijd komt als de gebeurtenis zelf', 'Een verandering in de geschiedenis die heel langzaam verloopt', 'Een gebeurtenis die in de geschiedenis steeds opnieuw op dezelfde manier terugkomt'],
    'Een anachronisme plaatst iets in de verkeerde tijd. Je ziet het vaak in films en strips.');
  jo('A.5', JO, [['Veranderingen in de geschiedenis gaan altijd snel en plotseling.', false], ['Ook in een tijd van grote veranderingen blijven sommige dingen hetzelfde.', true], ['Je begrijpt een periode beter als je haar vergelijkt met een andere periode.', true]],
    'Sommige veranderingen gaan snel, zoals een revolutie, andere heel langzaam. Naast verandering is er altijd ook continuïteit.');

  // ===== Extra bronvragen (11-12): tijdbalken, een tabel en bronnen uit de tijd zelf, zoals in de toets =====
  // Tekstbronnen zijn echte teksten, vrij vertaald of in eigen woorden samengevat.
  let tb2 = fig({ grafiek: 'tijdbalk', van: 1500, tot: 1800, stap: 50, merk: [{ jaar: 1517, l: 'A' }, { jaar: 1602, l: 'B' }, { jaar: 1672, l: 'C' }, { jaar: 1789, l: 'D' }] },
    'Tijdbalk van 1500 tot 1800 met vier momenten, aangegeven met de letters A tot en met D.');
  lt('A.2', 'b', 'Welke letter op de tijdbalk geeft de oprichting van de VOC aan?', 'B', tb2,
    'De VOC werd in 1602 opgericht (B). A is 1517, C is 1672 en D is 1789.');
  lt('B.6.4', 't', 'Welke letter staat bij het Rampjaar, toen de Republiek werd aangevallen door Frankrijk, Engeland en twee Duitse bisdommen?', 'C', tb2,
    'Het Rampjaar was 1672 (C). Lodewijk XIV van Frankrijk viel de Republiek binnen, samen met Engeland en de bisdommen Münster en Keulen.');
  lt('B.5.2', 't', 'Bij welke letter begon de Reformatie, toen Maarten Luther zijn kritiek op de katholieke kerk bekendmaakte?', 'A', tb2,
    'In 1517 (A) maakte Luther zijn 95 stellingen bekend, onder meer tegen de handel in aflaten.');
  lt('B.7.4', 't', 'Welke letter geeft het begin van de Franse Revolutie aan?', 'D', tb2,
    'De Franse Revolutie begon in 1789 (D) met onder meer de bestorming van de Bastille.');

  tb2 = fig({ grafiek: 'tijdbalk', van: 1900, tot: 2000, stap: 10, merk: [{ jaar: 1914, l: 'A' }, { jaar: 1940, l: 'B' }, { jaar: 1949, l: 'C' }, { jaar: 1989, l: 'D' }] },
    'Tijdbalk van 1900 tot 2000 met vier momenten, aangegeven met de letters A tot en met D.');
  lt('B.9.4', 'b', 'Bij welke letter vielen Duitse troepen Nederland binnen?', 'B', tb2,
    'Op 10 mei 1940 (B) viel Duitsland Nederland binnen. Na vijf dagen capituleerde het Nederlandse leger.');
  lt('B.10.1', 't', 'Bij welke letter droeg Nederland de soevereiniteit over aan Indonesië?', 'C', tb2,
    'Op 27 december 1949 (C) droeg Nederland de soevereiniteit over aan Indonesië. Indonesië had zich in 1945 al onafhankelijk verklaard.');
  lt('B.10.2', 't', 'Bij welke letter viel de Berlijnse Muur?', 'D', tb2,
    'De Berlijnse Muur viel in november 1989 (D). Kort daarna kwam er een einde aan de Koude Oorlog.');
  mc('A.3', 't', 'In welk tijdvak valt het moment bij letter A, het begin van de Eerste Wereldoorlog?', 'Tijd van wereldoorlogen', ['Tijd van burgers en stoommachines', 'Tijd van televisie en computer', 'Tijd van pruiken en revoluties'],
    'De Eerste Wereldoorlog begon in 1914. Het tijdvak van wereldoorlogen loopt van 1900 tot 1950.', { fig: tb2 });

  const kies = { tabel: { titel: 'Wie mocht stemmen voor de Tweede Kamer?', kop: ['Vanaf', 'Kiesrecht voor'], rijen: [['1848', 'mannen die veel belasting betaalden'], ['1887 en 1896', 'meer mannen, met een bepaald inkomen of bezit'], ['1917', 'alle mannen vanaf 25 jaar'], ['1919', 'ook alle vrouwen vanaf 25 jaar']] } };
  mc('A.5', 't', 'Welke verandering laat de tabel zien?', 'Steeds meer mensen kregen stemrecht.', ['Het stemrecht werd steeds duurder.', 'Na 1919 mochten alleen nog vrouwen stemmen.', 'Vanaf 1848 mocht iedereen stemmen.'],
    'In 1848 mocht maar een klein deel van de mannen stemmen. Stap voor stap kwamen er kiezers bij, tot in 1919 ook alle vrouwen mochten stemmen.', kies);
  mc('B.8.5', 't', 'Voor welke verandering uit de tabel streed Aletta Jacobs?', 'Kiesrecht voor vrouwen (1919)', ['Kiesrecht voor mannen met veel bezit (1848)', 'Kiesrecht voor alle mannen vanaf 25 jaar (1917)', 'Afschaffing van het kiesrecht voor rijke mannen'],
    'Aletta Jacobs, de eerste vrouwelijke arts van Nederland, streed voor vrouwenkiesrecht. Dat kwam er in 1919.', kies);
  mc('B.8.2', 'v', 'In 1917 werd algemeen mannenkiesrecht ingevoerd. Wat werd in hetzelfde jaar ook geregeld?', 'Openbare en bijzondere scholen kregen evenveel geld van de overheid.', ['De koning kreeg weer de macht over de ministers.', 'Nederland werd een republiek.', 'De leerplicht voor kinderen van zes tot twaalf jaar werd weer afgeschaft.'],
    'Dit heet de Pacificatie van 1917: de schoolstrijd werd afgesloten met gelijke financiering, in ruil voor algemeen mannenkiesrecht.', kies);

  bmc('B.5.3', 't', 'Uit een verklaring van de Staten-Generaal, 1581 (vrij vertaald): “Een vorst is door God aangesteld om zijn onderdanen te beschermen, zoals een herder zijn schapen. Behandelt hij hen als slaven, dan is hij geen vorst meer, maar een tiran. Dan mogen de onderdanen hem afzetten.”',
    'Wat rechtvaardigden de Staten-Generaal met deze tekst?', 'Dat zij Filips II niet langer als hun vorst erkenden', ['Dat zij een nieuwe koning uit Spanje wilden', 'Dat zij de katholieke kerk in hun gewesten wilden verbieden', 'Dat zij de VOC wilden oprichten'],
    'Dit is het Plakkaat van Verlatinghe (1581). De Staten-Generaal zwoeren Filips II af, omdat hij volgens hen als een tiran regeerde.');
  bmc('A.1', 'v', 'Uit een verklaring van de Staten-Generaal, 1581 (vrij vertaald): “Een vorst is door God aangesteld om zijn onderdanen te beschermen, zoals een herder zijn schapen. Behandelt hij hen als slaven, dan is hij geen vorst meer, maar een tiran. Dan mogen de onderdanen hem afzetten.”',
    'Waarom is deze bron niet geschikt om te weten hoe Filips II zelf over zijn bestuur dacht?', 'De tekst komt van zijn tegenstanders, die hun opstand wilden goedpraten.', ['De tekst is veel te kort om er iets over Filips te kunnen zeggen.', 'De tekst is pas eeuwen na de opstand geschreven door historici.', 'De tekst gaat alleen over de handel en niet over het bestuur.'],
    'Een bron laat het standpunt van de maker zien. De Staten-Generaal wilden hun afzwering rechtvaardigen. De mening van Filips II moet je in andere bronnen zoeken.');
  bmc('B.8.7', 't', 'Uit Max Havelaar (1860) van Multatuli, in eigen woorden: koning Willem III en heel Nederland moeten weten dat de Javanen worden mishandeld en uitgebuit. Nederland wordt intussen rijk aan hun werk.',
    'Waartegen protesteerde Multatuli met dit boek?', 'Tegen de uitbuiting van de bevolking op Java door het koloniale bestuur', ['Tegen de slavernij op de plantages in Suriname en op de Antillen', 'Tegen de Franse bezetting van Nederland onder keizer Napoleon', 'Tegen de komst van fabrieken en de kinderarbeid in Nederland'],
    'Onder het cultuurstelsel moesten Javaanse boeren gewassen voor de Nederlandse regering verbouwen. Multatuli maakte de misstanden daarvan bekend.');
  bmc('B.9.4', 't', 'Uit een pamflet van februari 1941: “Staakt! Staakt! Staakt! Protesteert tegen de afschuwelijke Jodenvervolging!”',
    'Waartegen protesteerden de stakers in Amsterdam in februari 1941?', 'Tegen de razzia’s en de vervolging van Joodse Amsterdammers', ['Tegen te lage lonen in de fabrieken', 'Tegen de terugkeer van koningin Wilhelmina', 'Tegen het grote tekort aan voedsel en brandstof in de Hongerwinter'],
    'Na razzia’s waarbij honderden Joodse mannen werden opgepakt, legden tienduizenden mensen het werk neer. Dit was de Februaristaking, een van de grootste protesten tegen de bezetter.');
  bmc('A.4', 'v', 'Uit een pamflet van februari 1941: “Staakt! Staakt! Staakt! Protesteert tegen de afschuwelijke Jodenvervolging!”',
    'Wat was een gevolg van de Februaristaking?', 'De bezetter sloeg de staking hard neer: er vielen doden en er werden mensen opgepakt.', ['De Duitsers stopten na de staking met de vervolging van de Joden in Nederland.', 'De staking zorgde ervoor dat Nederland binnen een paar maanden werd bevrijd.', 'De stakers kregen hogere lonen en betere werktijden in de fabrieken.'],
    'De Duitsers grepen hard in. De vervolging van de Joden ging daarna gewoon door.');
  bmc('B.10.2', 't', 'Winston Churchill in een toespraak in 1946. Vrij vertaald: “Van Stettin aan de Oostzee tot Triëst aan de Adriatische Zee is een ijzeren gordijn over Europa neergedaald.”',
    'Welke landen lagen achter het ijzeren gordijn waar Churchill over sprak?', 'Polen, Hongarije en Tsjecho-Slowakije', ['Spanje, Portugal en Italië', 'Noorwegen, Denemarken en het Verenigd Koninkrijk', 'Ierland, België en Nederland'],
    'Achter het ijzeren gordijn lagen de landen in Oost-Europa die na 1945 onder invloed van de Sovjet-Unie kwamen. Ze kregen een communistische regering, zoals Polen, Hongarije en Tsjecho-Slowakije.');
  bmc('B.2.2', 't', 'De Romeinse schrijver Tacitus over de Bataven, rond het jaar 100 (vrij vertaald): “Ze hoeven geen belasting te betalen. Ze worden bewaard voor de oorlog, zoals wapens.”',
    'Welke afspraak hadden de Bataven volgens Tacitus met de Romeinen?', 'Ze betaalden geen belasting, maar leverden soldaten aan Rome.', ['Ze betaalden extra belasting en hoefden niet te vechten.', 'Ze bewaakten de wapens van de Romeinen in hun dorpen.', 'Ze mochten niet in het Romeinse leger dienen.'],
    'De Bataven woonden in het rivierengebied, bij de limes. In plaats van belasting leverden zij soldaten, vooral ruiters.');
  bmc('B.8.4', 'b', 'Uit de wet van Van Houten van 1874, in eigen woorden: kinderen jonger dan twaalf jaar mogen niet werken in een fabriek of werkplaats.',
    'Wat regelde deze wet uit 1874?', 'Kinderen onder de twaalf mochten niet in fabrieken werken.', ['Alle kinderen moesten naar school.', 'Kinderen mochten voortaan maximaal acht uur per dag werken.', 'Kinderen kregen een minimumloon.'],
    'Het Kinderwetje van Van Houten was de eerste wet tegen kinderarbeid in Nederland. De leerplicht kwam pas in 1901.');
  bmc('A.4', 't', 'Uit de wet van Van Houten van 1874, in eigen woorden: kinderen jonger dan twaalf jaar mogen niet werken in een fabriek of werkplaats.',
    'Waarom was deze wet maar een eerste stap tegen kinderarbeid?', 'Werk op het land en in de huishouding bleef toegestaan, en er was weinig controle.', ['Er werkten in 1874 al bijna geen kinderen meer in de fabrieken van Nederland.', 'De wet gold alleen voor kinderen boven de twaalf en niet voor jongere kinderen.', 'Ouders kregen een boete als hun kind naar school ging in plaats van werken.'],
    'De wet gold alleen voor fabrieken en werkplaatsen. Veel kinderen werkten op het land of thuis, en controle was er nauwelijks.');

  // ===== Toetsklaar-vragen (12-12): extra moeilijke vragen, vaak met een tabel =====
  mc('A.2', 'v', 'Hoeveel jaar zit er tussen 50 v.C. en 50 n.C.?', '99 jaar, want er is geen jaar 0', ['100 jaar, want 50 + 50 = 100', '101 jaar, want je telt beide jaren mee', '0 jaar, want ze heffen elkaar op'],
    'Na 1 v.C. komt meteen 1 n.C. Er is geen jaar 0. Van 50 v.C. tot 1 n.C. is 50 jaar, en van 1 n.C. tot 50 n.C. is 49 jaar. Samen 99 jaar.');
  mc('A.2', 'b', 'In welke eeuw en in welk decennium viel de watersnoodramp van 1953?', 'In de 20e eeuw, in de jaren vijftig', ['In de 19e eeuw, in de jaren vijftig', 'In de 20e eeuw, in de jaren zestig', 'In de 21e eeuw, in de jaren vijftig'],
    'De jaren 1901 tot en met 2000 vormen de 20e eeuw. 1953 valt in het decennium 1950-1959: de jaren vijftig.');
  mc('B.1.2', 'v', 'Waarom konden er na de overgang naar landbouw veel meer mensen op dezelfde plek leven?', 'Akkers en vee leverden per stuk grond meer voedsel op dan jagen en verzamelen.', ['Boeren hoefden na het oogsten de rest van het jaar niet meer te werken.', 'Bij boeren kwamen helemaal geen ziektes meer voor.', 'Jagers-verzamelaars hadden de eerste steden al gebouwd.'],
    'Met landbouw en veeteelt haalden mensen veel meer voedsel van een klein stuk grond. Zo konden ze op één plek blijven wonen en groeide de bevolking.');
  mc('B.10.3', 't', 'Welke verandering in Nederland hoort bij de jaren zestig en zeventig?', 'De invloed van de kerken nam af en jongeren eisten meer inspraak.', ['Vrouwen kregen voor het eerst kiesrecht voor de Tweede Kamer.', 'De eerste spoorlijn van Nederland werd aangelegd.', 'De Eerste Wereldoorlog kwam ten einde.'],
    'In de jaren zestig en zeventig brokkelde de verzuiling af. Jongeren, studenten en vrouwen eisten meer vrijheid en inspraak. Vrouwenkiesrecht kwam in 1919, de eerste spoorlijn in 1839.');
  mc('B.10.2', 'v', 'Waarom wordt de Koude Oorlog zo genoemd?', 'De VS en de Sovjet-Unie vochten nooit rechtstreeks tegen elkaar.', ['Hij werd vooral in de winter en rond de Noordpool uitgevochten.', 'Er werden alleen oude wapens uit de Tweede Wereldoorlog gebruikt.', 'Beide landen hadden samen een vriendschapsverdrag gesloten.'],
    'Een warme oorlog is een oorlog met echte gevechten. Tussen de VS en de Sovjet-Unie bleef het bij dreiging, wapenwedloop en oorlogen in andere landen, zoals Korea en Vietnam.');

  // ===== Vragen met echte bronnen (12-12), vrij vertaald of in eigen woorden =====
  mc('B.1.2', 't', 'Wat zegt deze bron over de mensen die de hunebedden bouwden?', 'Ze woonden op een vaste plek en konden samen grote klussen organiseren.', ['Ze trokken als jagers rond en bleven nooit lang op dezelfde plek.', 'Ze hadden al ijzeren werktuigen en paarden om stenen te slepen.', 'Ze bouwden de hunebedden als verdedigingsmuur tegen de Romeinen.'],
    'Een groot graf van zware stenen bouw je niet als je steeds verder trekt. De bouwers waren de eerste boeren, die op een vaste plek woonden en met veel mensen samenwerkten.', { bron: 'In Drenthe staan ruim vijftig hunebedden: grafmonumenten van zware zwerfkeien. Archeologen schatten dat ze tussen ongeveer 3400 en 3000 v.C. zijn gebouwd door de eerste boeren in dit gebied.' });
  mc('B.2.1', 't', 'Welk idee uit de Griekse oudheid herken je in deze bron?', 'Democratie: het bestuur is in handen van veel burgers.', ['Monarchie: één koning bepaalt alles voor iedereen.', 'Oligarchie: een kleine groep rijke families regeert.', 'Theocratie: de priesters bepalen hoe het land wordt bestuurd.'],
    'Pericles noemt het bestuur van Athene een democratie: niet een paar mensen, maar veel burgers beslissen mee. Let op: in Athene telden vrouwen, slaven en vreemdelingen niet mee als burger.', { bron: 'De Atheense leider Pericles hield in 431 v.C. een toespraak. De geschiedschrijver Thucydides schreef op (vrij vertaald): “Onze staatsvorm heet democratie, omdat het bestuur in handen is van velen, niet van weinigen.”' });
  mc('B.2.3', 't', 'Waarom werden christenen volgens deze bron gestraft?', 'Ze weigerden te offeren aan de keizer en de Romeinse goden.', ['Ze betaalden geen belasting aan de Romeinse staat.', 'Ze kwamen in opstand tegen het Romeinse leger.', 'Ze weigerden Latijn te spreken in het openbaar.'],
    'De Romeinen lieten veel godsdiensten toe, maar verwachtten wel dat iedereen de keizer en de staatsgoden eerde. Christenen weigerden dat, en dat zagen de Romeinen als ongehoorzaamheid.', { bron: 'De Romeinse bestuurder Plinius schreef rond 112 aan keizer Trajanus. In eigen woorden: wie beschuldigd wordt christen te zijn, vraag ik of hij offert aan uw beeld en de goden. Wie blijft weigeren, laat ik straffen.' });
  mc('B.3.1', 't', 'Wat laat deze bron zien over de kerstening van de Friezen?', 'Niet alle Friezen wilden het christendom: er was verzet.', ['In 754 waren de meeste Friezen al vrijwillig christen geworden.', 'Bonifatius kwam naar Friesland om er handel te drijven.', 'De Friezen werden door Romeinse soldaten bekeerd.'],
    'Missionarissen als Willibrord en Bonifatius verspreidden het christendom in de Lage Landen. In het noorden was er lang verzet, zoals de moord bij Dokkum laat zien.', { bron: 'Uit een levensbeschrijving van Bonifatius, kort na zijn dood geschreven (in eigen woorden): in 754 werd bisschop Bonifatius met zijn gezellen bij Dokkum gedood. Een groep gewapende Friezen overviel hen terwijl hij mensen wilde dopen.' });
  mc('B.3.4', 'v', 'Bij welk stelsel past deze bron?', 'Het hofstelsel: een domein voorzag zo veel mogelijk in zijn eigen behoeften.', ['Het leenstelsel: de koning gaf land in ruil voor trouw en legerdienst.', 'Het handelskapitalisme: kooplieden verkochten graan op markten ver weg.', 'Het gildestelsel: ambachtslieden in de stad maakten samen afspraken.'],
    'Karel de Grote wilde weten wat zijn domeinen opbrachten. Op zo’n domein (hofstelsel) werkten horigen, en het maakte zelf zijn voedsel en spullen. Er werd weinig gehandeld.', { bron: 'Uit een voorschrift van Karel de Grote voor de beheerders van zijn landgoederen, rond 800 (in eigen woorden). Schrijf elk jaar op hoeveel graan, wijn, honing, boter en vee het landgoed opbracht, en welke werktuigen er zijn.' });
  mc('B.5.1', 'v', 'Welke motieven voor de ontdekkingsreizen herken je in deze bron?', 'Het christendom verspreiden en nieuwe gebieden en mensen aan Spanje onderwerpen.', ['Wetenschappelijk onderzoek doen naar de dieren en planten van verre landen.', 'Een nieuwe plek vinden voor Spanjaarden die door armoede moesten vertrekken.', 'Vrede sluiten met de volken die aan de overkant van de oceaan woonden.'],
    'Columbus noemt het bekeren van de inwoners en hen als dienaren gebruiken. Geloof, macht en rijkdom waren belangrijke redenen voor de reizen.', { bron: 'Christoffel Columbus schreef op 12 oktober 1492 in zijn logboek over de inwoners van een Caribisch eiland. Vrij vertaald: “Ze zouden goede dienaren zijn. Ik denk dat ze gemakkelijk christen zullen worden, want ze lijken geen godsdienst te hebben.”' });
  mc('B.6.1', 't', 'Wat gaf deze afspraak de VOC?', 'Het alleenrecht op de handel met Azië voor de Republiek', ['Het recht om in de Republiek belasting te heffen', 'De plicht om al haar winst aan de stadhouder te geven', 'Het alleenrecht op de handel met Amerika en Afrika'],
    'Met het octrooi kreeg de VOC een monopolie: alleen zij mocht vanuit de Republiek handelen ten oosten van Kaap de Goede Hoop. Zo hoefden Nederlandse kooplieden niet meer met elkaar te concurreren.', { bron: 'Uit het octrooi van de Staten-Generaal voor de VOC, 1602 (in eigen woorden). De komende 21 jaar mag alleen de VOC uit de Verenigde Nederlanden varen en handelen ten oosten van Kaap de Goede Hoop.' });
  mc('B.6.3', 't', 'Welk kenmerk van de Republiek zie je in deze bron?', 'De gewesten hielden veel eigen macht en werkten samen tegen de vijand.', ['Er kwam een koning die de zeven gewesten voortaan samen ging besturen.', 'Iedereen in de gewesten moest voortaan katholiek worden.', 'De gewesten gaven al hun macht af aan de stad Amsterdam.'],
    'In de Unie van Utrecht spraken de gewesten af samen te vechten, maar ze bleven zelf veel regelen. Zo ontstond een Republiek zonder koning, met sterke gewesten. Ook vrijheid van geweten werd afgesproken.', { bron: 'Uit de Unie van Utrecht, 1579 (in eigen woorden): de gewesten blijven samen, alsof ze één gewest zijn, om zich te verdedigen tegen vijanden. Toch houdt elk gewest zijn eigen rechten en gewoonten. Iedereen blijft vrij in zijn geloof, en niemand mag daarvoor worden vervolgd.' });
  mc('B.7.1', 't', 'Wat beschrijft deze bron?', 'De omstandigheden op een slavenschip tijdens de overtocht naar Amerika', ['Het werk van tot slaaf gemaakte mensen op een suikerplantage', 'De gevangenneming van mensen door Europese soldaten in Afrika', 'Het leven van matrozen op een schip van de VOC naar Azië'],
    'Equiano beschrijft de tocht over de Atlantische Oceaan: honderden mensen dicht op elkaar, in hitte en stank. Veel mensen overleefden deze overtocht niet.', { bron: 'Olaudah Equiano werd als kind in Afrika gevangen en verkocht. In zijn boek uit 1789 schrijft hij over de reis. In eigen woorden: we lagen zo dicht op elkaar dat we ons bijna niet konden omdraaien. De hitte en de stank waren ondraaglijk, en veel mensen werden ziek en stierven.' });
  mc('B.8.1', 't', 'Wat betekent deze regel uit de grondwet van 1848?', 'Niet de koning, maar de ministers verantwoorden het beleid.', ['De koning mag voortaan zelf alle wetten maken, zonder parlement.', 'De ministers worden voortaan rechtstreeks door het volk gekozen.', 'De koning kan zijn ministers voortaan niet meer zelf benoemen.'],
    'Door de ministeriële verantwoordelijkheid moeten ministers zich verantwoorden tegenover de Tweede Kamer. De koning kreeg daardoor veel minder politieke macht. Thorbecke schreef deze grondwet.', { bron: 'Uit de grondwet van 1848, opgesteld onder leiding van Thorbecke: “De Koning is onschendbaar; de Ministers zijn verantwoordelijk.”' });
  mc('B.9.2', 'v', 'Welk kenmerk van het nationaalsocialisme zie je in deze bron?', 'Het idee dat mensen in rassen te verdelen zijn, met Joden als minderwaardig', ['Het idee dat alle mensen gelijk zijn, welke afkomst ze ook hebben', 'Het idee dat de kerk het land moet besturen in plaats van de staat', 'Het idee dat arbeiders de fabrieken samen moeten bezitten'],
    'De nazi’s geloofden in een rassenleer. Joden zagen ze als een ras dat het Duitse volk zou bedreigen. De Neurenberger wetten waren een belangrijke stap in de vervolging.', { bron: 'Uit de Neurenberger wetten van 1935 (in eigen woorden): Joden zijn geen Duitse staatsburgers meer en hebben geen stemrecht. Een huwelijk tussen een Jood en iemand “van Duits bloed” is verboden.' });
  mc('A.4', 't', 'Welk doel had dit plan volgens de bron?', 'Een nieuwe oorlog tussen Frankrijk en Duitsland onmogelijk maken', ['De Sovjet-Unie helpen om haar industrie op te bouwen', 'Duitsland straffen voor de Tweede Wereldoorlog', 'De Franse en Duitse kolenmijnen sluiten om het milieu in Europa te sparen'],
    'Kolen en staal waren nodig voor wapens. Door die productie samen te beheren, konden Frankrijk en Duitsland zich niet meer in het geheim bewapenen voor een oorlog. Hieruit groeide later de Europese Unie.', { bron: 'De Franse minister Robert Schuman deed op 9 mei 1950 een voorstel. Vrij vertaald: de hele kolen- en staalproductie van Frankrijk en Duitsland komt onder één gezamenlijk gezag. Zo wordt een oorlog tussen beide landen niet alleen ondenkbaar, maar ook onmogelijk.' });
  mc('B.10.3', 'v', 'Bij welke verandering in Nederland past deze bron?', 'De tweede feministische golf, waarin vrouwen gelijke kansen eisten', ['De eerste feministische golf, waarin vrouwen kiesrecht eisten', 'De verzuiling, waarin elke groep een eigen wereld had', 'De wederopbouw, waarin iedereen hard werkte voor het land'],
    'Joke Smit schreef dit in 1967. Het stuk gaf een duw aan de tweede feministische golf: vrouwen wilden studeren, werken en dezelfde kansen als mannen. Kiesrecht hadden vrouwen al sinds 1919.', { bron: 'Joke Smit schreef in 1967 het artikel “Het onbehagen bij de vrouw”. In eigen woorden: veel getrouwde vrouwen zijn ongelukkig, omdat ze alleen huisvrouw en moeder mogen zijn. Ze willen ook betaald werk en een eigen leven.' });

  // ===== Combinatievragen zoals in de toets van Cito (12-12): twee uitspraken, vaste volgorde van de antwoorden =====
  V.push({ soort: 'mc', ld: 'B.5.3', niv: 'v', v: 'Over de Opstand worden twee uitspraken gedaan. Uitspraak 1: Willem van Oranje werd in 1584 in Delft vermoord. Uitspraak 2: Het Plakkaat van Verlatinghe werd in 1581 afgekondigd. Welke uitspraak is juist?', goed: 'Beide uitspraken zijn juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true,
    uitleg: 'Beide kloppen. In 1581 zwoeren de opstandige gewesten Filips II af met het Plakkaat van Verlatinghe. In 1584 werd Willem van Oranje in Delft doodgeschoten.' });
  V.push({ soort: 'mc', ld: 'B.8.5', niv: 'v', v: 'Over de emancipatie van vrouwen worden twee uitspraken gedaan. Uitspraak 1: Aletta Jacobs was de eerste vrouw die officieel als student aan een Nederlandse universiteit werd toegelaten. Uitspraak 2: Vrouwen kregen in Nederland in 1848 kiesrecht. Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true,
    uitleg: 'Aletta Jacobs werd in 1871 in Groningen als eerste vrouw officieel als student toegelaten. Anna Maria van Schurman volgde in 1636 al colleges in Utrecht, maar niet als ingeschreven student. Kiesrecht voor vrouwen kwam pas in 1919. In 1848 kwam de nieuwe grondwet van Thorbecke.' });
  V.push({ soort: 'mc', ld: 'B.9.4', niv: 'v', v: 'Over Nederland in de Tweede Wereldoorlog worden twee uitspraken gedaan. Uitspraak 1: Nederland werd in mei 1940 binnengevallen door Duitsland. Uitspraak 2: Het zuiden van Nederland werd in mei 1945 als laatste bevrijd. Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true,
    uitleg: 'De Duitse inval begon op 10 mei 1940. Het zuiden werd grotendeels al in het najaar van 1944 bevrijd. Het westen kwam pas in mei 1945 vrij, na de Hongerwinter.' });
  V.push({ soort: 'mc', ld: 'B.10.1', niv: 'v', v: 'Over de dekolonisatie van Indonesië worden twee uitspraken gedaan. Uitspraak 1: Indonesië riep in 1945 de onafhankelijkheid uit. Uitspraak 2: Nederland erkende die onafhankelijkheid nog in hetzelfde jaar. Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true,
    uitleg: 'Soekarno en Hatta riepen op 17 augustus 1945 de onafhankelijkheid uit. Nederland voerde daarna nog jaren oorlog en droeg pas in december 1949 de soevereiniteit over.' });

  // ===== Ronde A (14-12): onderwerpen uit Cito versie 2 =====
  mc('B.10.2', 't', 'Waarom was deze crisis zo gevaarlijk?', 'De crisis kon uitlopen op een kernoorlog.', ['Cuba dreigde de VS binnen te vallen met een groot leger.', 'De Sovjet-Unie wilde het Panamakanaal veroveren.'],
    'Beide landen hadden kernwapens. Na dertien spannende dagen haalde de Sovjet-Unie de raketten weg en beloofden de VS Cuba niet aan te vallen.', { ctx: 'In oktober 1962 ontdekten Amerikaanse verkenningsvliegtuigen op Cuba lanceerplaatsen voor raketten uit de Sovjet-Unie. De VS legden een blokkade rond het eiland.' });
  mc('B.10.3', 't', 'Bij welke ontwikkeling in de jaren zeventig past deze bron?', 'Mensen kregen meer aandacht voor het milieu en de grenzen van de aarde.', ['Landen gingen juist meer steenkool gebruiken om sneller te groeien.', 'De Koude Oorlog kwam ten einde.', 'De verzuiling werd juist sterker.'],
    'Het rapport van de Club van Rome werd veel gelezen en droeg bij aan de opkomst van de milieubeweging. De Koude Oorlog eindigde pas rond 1990.', { bron: 'Uit het rapport “Grenzen aan de groei” van de Club van Rome, 1972 (in eigen woorden). Als de wereldbevolking, de industrie en de vervuiling zo blijven groeien, zijn binnen honderd jaar de grenzen van de groei bereikt.' });
  mc('B.5.2', 'v', 'Welke houding van Erasmus past bij deze bron?', 'Hij had kritiek op misstanden in de kerk, maar bleef katholiek.', ['Hij wilde de katholieke kerk afschaffen en een nieuwe kerk stichten.', 'Hij vond dat er in de kerk niets hoefde te veranderen.'],
    'Erasmus was een humanist. Hij wilde de kerk van binnenuit verbeteren en koos, anders dan Luther, niet voor een breuk met Rome.', { bron: 'Erasmus van Rotterdam schreef rond 1509 het boek “Lof der Zotheid”. Daarin spotte hij met monniken en geestelijken die volgens hem meer om geld en macht gaven dan om het geloof.' });
  mc('B.1.2', 't', 'Waarvoor gebruikten mensen in de prehistorie vuursteen vooral?', 'Om er scherpe werktuigen van te maken, zoals bijlen.', ['Om er sieraden van te maken die ze als geld gebruikten.', 'Om er huizen en grafheuvels van te bouwen.'],
    'Vuursteen splijt in scherpe stukken. Daarom was het in de steentijd de belangrijkste grondstof voor gereedschap. Bijlen van vuursteen werden ver verhandeld.', { ctx: 'Bij Rijckholt in Zuid-Limburg hebben archeologen mijngangen gevonden waar mensen rond 4000 v.C. vuursteen uit de grond haalden.' });
  mc('B.6.2', 't', 'Hoe heette deze functie?', 'Schout', ['Burgemeester', 'Stadhouder', 'Raadpensionaris'],
    'De schout spoorde misdaden op en trad op als aanklager. De schepenen waren de rechters. Burgemeesters bestuurden de stad, de stadhouder en de raadpensionaris werkten voor een heel gewest.', { ctx: 'In een stad in de Republiek liet een ambtenaar verdachten oppakken en bracht hij hen voor de rechter. De schepenen deden daarna uitspraak.' });
  mc('A.4', 'v', 'Welk gevolg had deze verandering voor de handel?', 'Kooplieden konden prijzen en hoeveelheden uit andere steden beter vergelijken.', ['Kooplieden mochten geen handel meer drijven met het buitenland.', 'Alle prijzen en maten in het land werden vanaf toen door de koning zelf vastgesteld.'],
    'Met één stelsel van meter, liter en kilogram betekende een maat overal hetzelfde. Dat maakte handel binnen het land eenvoudiger en eerlijker.', { ctx: 'Vóór 1820 had bijna elke stad in Nederland eigen maten: een Amsterdamse el was korter dan een Brabantse el. Vanaf 1820 moest overal het metrieke stelsel gebruikt worden.' });

  // Tweelingvragen: vragen naar hetzelfde feit. Ze komen nooit samen in één oefenronde of toets.
  // Bronnen bij bestaande vragen (kwaliteitsronde 16-12): minstens de helft van de vragen heeft een bron, net als in de echte toets.
  // Een bron in eigen woorden of vrij vertaald staat er zo bij. Elke rij: vraag, goed antwoord, bron.
  // ===== Niveau-ronde 16-12: ontbrekende onderwerpen uit de Cito-voorbeeldtoetsen =====
  mc('B.1.2', 't', 'Wat kun je uit deze vondsten afleiden over de mensen die hier woonden?', 'Ze woonden op een vaste plek en leefden van landbouw en veeteelt.', ['Ze woonden een paar weken per jaar op deze plek en trokken daarna verder.', 'Ze leefden vooral van de handel in vuursteen met verre volken.', 'Ze woonden in steden die beschermd werden door stenen muren.'],
    'Lange huizen, tarwe en maalstenen laten zien dat deze mensen boeren waren die op een vaste plek woonden. Archeologen noemen hen Bandkeramiekers, naar de versiering op hun potten. Zij waren de eerste boeren in Nederland.',
    { bron: 'Bij Geleen en Elsloo in Zuid-Limburg vonden archeologen de sporen van huizen van hout en leem van wel 30 meter lang, uit ongeveer 5300 v.C. Erbij lagen scherven van potten met ingekraste lijnen, verkoolde tarwekorrels en stenen om graan te malen.',
      fu: { 'Ze woonden een paar weken per jaar op deze plek en trokken daarna verder.': 'Voor een paar weken bouw je geen huizen van 30 meter lang. Akkers met tarwe vragen een vaste woonplek.', 'Ze leefden vooral van de handel in vuursteen met verre volken.': 'Over handel zeggen deze vondsten niets. Tarwe en maalstenen wijzen op boeren.', 'Ze woonden in steden die beschermd werden door stenen muren.': 'Er zijn geen stenen muren gevonden. De huizen waren van hout en leem, en steden bestonden nog niet.' } });
  mc('B.1.1', 't', 'Waarom trokken de jagers in deze tijd steeds verder?', 'Ze volgden de kuddes rendieren waarop ze jaagden.', ['Hun akkers waren na een paar jaar uitgeput.', 'Ze zochten nieuwe markten voor hun vuurstenen pijlpunten.', 'Het water overstroomde elk voorjaar hun vaste dorpen.'],
    'Rendieren trokken met de seizoenen mee naar nieuwe weidegronden. De jagers volgden hen. Daarom woonden ze in tenten en eenvoudige kampjes.',
    { ctx: 'Aan het einde van de laatste ijstijd was Nederland een koude, kale toendra. Archeologen vonden in Drenthe kampjes met vuurstenen pijlpunten, maar geen resten van huizen.',
      fu: { 'Hun akkers waren na een paar jaar uitgeput.': 'In deze tijd was er nog geen landbouw. Akkers kwamen pas met de eerste boeren.', 'Ze zochten nieuwe markten voor hun vuurstenen pijlpunten.': 'Markten bestonden nog niet. Ze maakten pijlpunten voor hun eigen jacht.', 'Het water overstroomde elk voorjaar hun vaste dorpen.': 'Ze hadden geen vaste dorpen. Er zijn ook geen resten van huizen gevonden.' } });
  mc('A.4', 't', 'Waarom bouwden deze mensen hun huizen op zulke heuvels?', 'Zo bleven ze droog als de zee het land overstroomde.', ['Zo konden ze de Romeinse legers van ver zien aankomen.', 'Zo stonden hun tempels dichter bij de goden in de hemel.', 'Zo stonden hun huizen dichter bij de zon en was het warmer.'],
    'Zulke woonheuvels heten terpen (in Groningen wierden). Ook in Friesland en Groningen woonden mensen zo. Ze woonden ten noorden van de limes, buiten het Romeinse Rijk. Toen er later dijken kwamen, waren terpen niet meer nodig.',
    { bron: 'De Romeinse schrijver Plinius bezocht rond 47 n.C. de kust van de Chauken, net ten oosten van het huidige Groningen. Vrij vertaald: twee keer per dag stroomt de zee over het land. De mensen wonen op hoge heuvels die ze met hun eigen handen hebben opgeworpen.',
      fu: { 'Zo konden ze de Romeinse legers van ver zien aankomen.': 'De heuvels werden opgeworpen tegen het zeewater, niet tegen vijanden.', 'Zo stonden hun tempels dichter bij de goden in de hemel.': 'Op de heuvels woonden mensen met hun vee. Het waren geen tempels.', 'Zo stonden hun huizen dichter bij de zon en was het warmer.': 'Een paar meter hoger is het niet warmer. Het ging om het water.' } });
  mc('B.2.1', 'v', 'Welke houding van Caesar tegenover de volken buiten het rijk blijkt uit deze bron?', 'Hij vond de Romeinse leefwijze beter dan die van de volken ver weg.', ['Hij vond dat de Romeinen veel konden leren van de Belgen.', 'Hij wilde de Belgen juist met rust laten omdat ze zo dapper waren.', 'Hij vond dat handelaars de Gallische volken sterker maakten.'],
    'Caesar zag de Romeinse leefwijze als beschaving en volken die ver weg woonden als ruw. Tussen 58 en 50 v.C. veroverde hij heel Gallië, tot aan de Rijn. Zo kwam ook het zuiden van ons land onder Romeins bestuur.',
    { bron: 'Julius Caesar schreef rond 50 v.C. over zijn oorlogen in Gallië. Vrij vertaald: van alle volken in Gallië zijn de Belgen het dapperst. Ze wonen het verst weg van de beschaving van onze provincie, en handelaars komen er maar zelden.',
      fu: { 'Hij vond dat de Romeinen veel konden leren van de Belgen.': 'Caesar noemt de Romeinse provincie de beschaving. Hij keek op de Belgen neer, niet naar hen op.', 'Hij wilde de Belgen juist met rust laten omdat ze zo dapper waren.': 'Caesar veroverde Gallië juist, ook het gebied van de Belgen.', 'Hij vond dat handelaars de Gallische volken sterker maakten.': 'Hij bedoelt het omgekeerde: wie weinig handelaars zag, bleef dapper en ruw.' } });
  mc('B.5.1', 't', 'Waarom zochten kooplieden uit Holland zo’n noordelijke route?', 'Ze hoopten zo sneller bij de specerijen in Azië te komen.', ['Ze wilden in het noorden nieuwe kolonies stichten voor boeren.', 'Ze zochten in het poolgebied naar goud en zilver voor de munt.', 'Ze wilden walvissen vangen voor traan om lampen te laten branden.'],
    'De route om Afrika heen was lang en werd beheerst door de Portugezen. Een doorvaart langs het noorden zou korter zijn. Barentsz vond die niet en stierf in 1597 op de terugweg.',
    { ctx: 'In 1596 zocht Willem Barentsz met twee schepen een route naar Azië langs het noorden van Rusland. Zijn schip kwam vast te zitten in het ijs bij Nova Zembla en de bemanning moest daar overwinteren.',
      fu: { 'Ze wilden in het noorden nieuwe kolonies stichten voor boeren.': 'In het ijzige noorden kun je geen landbouw bedrijven. Het doel was Azië.', 'Ze zochten in het poolgebied naar goud en zilver voor de munt.': 'Het ging om handel met Azië, niet om goud uit het poolgebied.', 'Ze wilden walvissen vangen voor traan om lampen te laten branden.': 'De walvisvangst bij Spitsbergen begon pas later. Barentsz zocht een weg naar Azië.' } });
  mc('B.6.1', 'v', 'Wiens belangen dienden de ideeën uit deze bron het meest?', 'Die van de kooplieden uit Holland die in Azië wilden handelen', ['Die van de Portugezen die de zeeroute naar Azië beheersten', 'Die van de Spaanse koning die de Republiek wilde terugwinnen', 'Die van de boeren die hun graan alleen in eigen land verkochten'],
    'De VOC had in 1603 een Portugees schip gekaapt. Hugo de Groot verdedigde de handel van de Republiek met het idee van de vrije zee. Hij geldt als een grondlegger van het internationaal recht. In 1621 ontsnapte hij in een boekenkist uit slot Loevestein.',
    { bron: 'Hugo de Groot schreef in 1609 het boek “De vrije zee”. In eigen woorden: de zee is van niemand. Elk volk mag over zee varen en handel drijven met andere volken.',
      fu: { 'Die van de Portugezen die de zeeroute naar Azië beheersten': 'De Portugezen wilden die zee juist voor zichzelf houden. Het boek ging tegen hen in.', 'Die van de Spaanse koning die de Republiek wilde terugwinnen': 'De Spaanse koning was toen ook koning van Portugal. Het boek ging juist tegen zijn claim op de handel met Azië in.', 'Die van de boeren die hun graan alleen in eigen land verkochten': 'Het ging om handel over zee, niet om graan binnen het land.' } });
  mc('B.7.3', 't', 'Bij welke stroming past wat Eisinga deed?', 'De Verlichting', ['De renaissance', 'De Reformatie', 'Het humanisme'],
    'Verlichte denkers wilden bijgeloof bestrijden met verstand en wetenschap. Eisinga liet met zijn planetarium zien hoe de planeten echt bewegen. Het is het oudste nog werkende planetarium ter wereld.',
    { bron: 'Eise Eisinga, een wolfabrikant uit Franeker, bouwde tussen 1774 en 1781 in zijn huiskamer een bewegend model van het zonnestelsel. Hij wilde mensen laten zien dat een bijzondere stand van de planeten geen ramp voorspelt.',
      fu: { 'De renaissance': 'De renaissance was in de 15e en 16e eeuw. Eisinga leefde in de 18e eeuw.', 'De Reformatie': 'De Reformatie ging over geloof en kerk in de 16e eeuw, niet over wetenschap.', 'Het humanisme': 'Het humanisme hoort bij de 15e en 16e eeuw. Eisinga leefde in de tijd van de Verlichting.' } });
  mc('B.9.1', 'v', 'Welk gevolg had dit beleid voor Nederland in de crisis?', 'Nederlandse producten bleven duur in het buitenland en de crisis duurde lang.', ['De werkloosheid verdween snel door grote nieuwe bouwprojecten van de staat zelf.', 'Nederland kwam daardoor als eerste land van Europa weer uit de crisis.', 'De gulden werd minder waard, waardoor de export snel groeide.'],
    'Een gulden die veel waard is, maakt Nederlandse producten duur voor kopers in het buitenland. De export bleef laag en de werkloosheid hoog. Pas in 1936 liet Nederland de koppeling aan het goud los.',
    { bron: 'Samenvatting van het beleid van minister-president Colijn in de jaren 1933-1936: de regering moet zuinig zijn en geeft niet meer uit dan er binnenkomt. De gulden blijft gekoppeld aan het goud, zodat hij veel waard blijft.',
      fu: { 'De werkloosheid verdween snel door grote nieuwe bouwprojecten van de staat zelf.': 'Door zuinig te zijn deed de staat juist weinig. De werkloosheid bleef hoog.', 'Nederland kwam daardoor als eerste land van Europa weer uit de crisis.': 'Nederland kwam juist laat uit de crisis. Pas in 1936 liet het de koppeling aan het goud los.', 'De gulden werd minder waard, waardoor de export snel groeide.': 'De gulden bleef juist veel waard door de koppeling aan het goud. Pas na 1936 werd hij minder waard.' } });
  mc('B.9.2', 't', 'Hoe noemen we de beweging van Mussolini?', 'Het fascisme', ['Het communisme', 'Het liberalisme', 'Het socialisme'],
    'Mussolini richtte in 1919 de fascistische beweging op. Na de Mars op Rome in 1922 kreeg hij de macht. Italië werd een dictatuur met één partij.',
    { ctx: 'In 1922 trokken duizenden aanhangers van Benito Mussolini naar Rome. De koning benoemde Mussolini daarna tot minister-president. Binnen een paar jaar verbood hij alle andere partijen.',
      fu: { 'Het communisme': 'Mussolini was juist fel tegen het communisme.', 'Het liberalisme': 'Liberalen wilden vrijheid en meerdere partijen. Mussolini verbood die.', 'Het socialisme': 'Mussolini was eerst socialist, maar richtte later de fascistische beweging op.' } });
  mc('B.9.2', 'v', 'Welk kenmerk hadden deze twee regimes gemeen?', 'Eén sterke leider en één partij, zonder vrije verkiezingen', ['Een vrije pers die openlijk kritiek mocht hebben op de regering', 'Gelijke rechten voor alle volken en geloven binnen het eigen land', 'Een rassenleer met de Joden als belangrijkste vijand'],
    'Het fascisme en het nationaalsocialisme hadden veel gemeen: een leider met alle macht, één partij, geen vrije pers en het eigen volk boven alles. Het nationaalsocialisme had daarnaast een rassenleer met haat tegen Joden als kern.',
    { ctx: 'Een student vergelijkt Italië onder Mussolini (vanaf 1922) met Duitsland onder Hitler (vanaf 1933).',
      fu: { 'Een vrije pers die openlijk kritiek mocht hebben op de regering': 'Beide regimes legden de pers aan banden. Kritiek was verboden.', 'Gelijke rechten voor alle volken en geloven binnen het eigen land': 'Beide vonden het eigen volk beter dan andere. In Duitsland werden Joden vervolgd.', 'Een rassenleer met de Joden als belangrijkste vijand': 'Dat gold vooral voor nazi-Duitsland. Het fascisme in Italië had die rassenleer eerst niet als kern.' } });
  mc('B.10.3', 'b', 'Wat was het doel van de Deltawerken die daarna gebouwd werden?', 'De kust in het zuidwesten veiliger maken tegen de zee.', ['Nieuw land winnen voor boeren door zeearmen droog te malen.', 'Een nieuwe vaarweg aanleggen tussen Rotterdam en Antwerpen.', 'Meer zoet water uit de Maas naar Duitsland laten stromen.'],
    'Met de Deltawerken werden zeearmen afgesloten en dijken verhoogd. De Oosterscheldekering (1986) kan bij storm dicht, zodat getij en natuur blijven. De Maeslantkering bij Rotterdam was in 1997 klaar.',
    { bron: 'Bij de watersnood van 1 februari 1953 kwamen in Zeeland, Zuid-Holland en West-Brabant 1836 mensen om. De regering stelde een Deltacommissie in. In 1958 kwam de Deltawet.',
      fu: { 'Nieuw land winnen voor boeren door zeearmen droog te malen.': 'Inpolderen was niet het doel. De zeearmen bleven water.', 'Een nieuwe vaarweg aanleggen tussen Rotterdam en Antwerpen.': 'De Westerschelde naar Antwerpen bleef juist open. Het ging om veiligheid.', 'Meer zoet water uit de Maas naar Duitsland laten stromen.': 'De Maas stroomt niet naar Duitsland. De werken moesten de zee tegenhouden.' } });
  mc('B.10.3', 't', 'Welk gevolg had dit verdrag voor Nederland?', 'Nederlandse bedrijven konden makkelijker verkopen aan de andere vijf landen.', ['Nederland moest de gulden meteen inruilen voor een Europese munt.', 'Nederland mocht geen handel meer drijven met landen buiten de EEG.', 'Nederland werd lid van de NAVO om zich te verdedigen tegen de Sovjet-Unie.'],
    'Zonder invoerrechten werden producten uit andere EEG-landen goedkoper, en andersom. Voor een exportland als Nederland was dat gunstig. Uit de EEG groeide later de Europese Unie.',
    { bron: 'In 1957 tekenden Frankrijk, West-Duitsland, Italië, België, Nederland en Luxemburg het Verdrag van Rome. Zo ontstond de Europese Economische Gemeenschap (EEG). Tussen deze landen zouden de invoerrechten stap voor stap verdwijnen.',
      fu: { 'Nederland moest de gulden meteen inruilen voor een Europese munt.': 'Munten en biljetten in euro kwamen pas in 2002. In 1957 bleef de gulden.', 'Nederland mocht geen handel meer drijven met landen buiten de EEG.': 'Handel met andere landen bleef gewoon mogelijk.', 'Nederland werd lid van de NAVO om zich te verdedigen tegen de Sovjet-Unie.': 'Nederland was al in 1949 lid van de NAVO. Dat is een militair bondgenootschap, geen handelsverdrag.' } });
  vo('A.2', 'Zet deze bewoners van ons land in de goede volgorde, van vroeg naar laat.', ['Rendierjagers aan het einde van de ijstijd', 'Bandkeramiekers, de eerste boeren in Limburg', 'Het Trechterbekervolk, dat hunebedden bouwde', 'Romeinse soldaten langs de limes'],
    'Rendierjagers leefden hier ruim 12.000 jaar geleden. De Bandkeramiekers kwamen rond 5300 v.C. Het Trechterbekervolk bouwde de hunebedden rond 3400-3000 v.C. De Romeinen bewaakten de limes vanaf ongeveer 50 n.C.');

  const BRONNEN = [
    ['Welke jaren horen bij de 5e eeuw voor Christus?', '500 tot en met 401 v.C.', { bron: 'Een tijdbalk rond het begin van de jaartelling telt de jaren vóór Christus terug: 500 v.C. ligt verder in het verleden dan 401 v.C.' }],
    ['Welke gebeurtenis vond het eerst plaats?', 'Willibrord begint de Friezen te bekeren.', { bron: 'Uit een levensbeschrijving van Willibrord (in eigen woorden): rond 690 kwam de monnik met elf gezellen uit Engeland naar de Friezen. Hij wilde er het christendom brengen.' }],
    ['Wat noemen we de agrarische revolutie?', 'De overgang van jagen en verzamelen naar landbouw en veeteelt', { bron: 'Archeologen vinden in Zuid-Limburg uit de tijd rond 5300 v.C. de resten van lange houten boerderijen, potscherven en sikkels van vuursteen. Uit de tijd daarvóór vinden ze alleen kampplaatsen.' }],
    ['Waarom kon de bevolking groeien nadat de landbouw was ontstaan?', 'Boeren konden een voorraad voedsel aanleggen.', { bron: 'Archeologen vinden bij de eerste boerendorpen grote kuilen en potten waarin graan werd bewaard voor de winter.' }],
    ['Wie bouwden de hunebedden in Drenthe?', 'De eerste boeren in dit gebied', { bron: 'In Drenthe staan grafmonumenten van zware zwerfkeien. Archeologen vonden erbij potten met een typische versiering en bijlen van vuursteen.' }],
    ['Wat is een kenmerk van de Grieks-Romeinse cultuur?', 'Stenen tempels met zuilen en geschreven wetten', { bron: 'Een beschrijving van het Forum in Rome: tempels van steen met rijen zuilen, een plek voor rechtspraak en stenen platen waarop de wetten stonden.' }],
    ['Wat namen de Romeinen over van de Grieken?', 'Bouwkunst, toneel, filosofie en verhalen over de goden', { bron: 'De Romeinse dichter Horatius schreef (vrij vertaald): “Het veroverde Griekenland veroverde zijn ruwe overwinnaar en bracht de kunsten naar het boerse Latium.”' }],
    ['Wat was de limes?', 'De noordgrens van het Romeinse Rijk, langs de Rijn', { bron: 'Langs de Rijn vinden archeologen de resten van Romeinse forten en wachttorens, bijvoorbeeld in Valkenburg (Zuid-Holland), Utrecht en Nijmegen.' }],
    ['Welk voorbeeld laat zien dat de Romeinse cultuur nu nog invloed heeft?', 'Veel Nederlandse woorden komen uit het Latijn, zoals muur.', { bron: 'Een paar Latijnse woorden met hun betekenis: murus (muur), fenestra (venster), tegula (tegel), vinum (wijn).' }],
    ['Hoe veranderde de positie van het christendom in het Romeinse Rijk tussen ongeveer 100 en 400 n.C.?', 'Van een vervolgd geloof werd het de enige toegestane godsdienst.', { bron: 'Twee gebeurtenissen: rond 112 liet de bestuurder Plinius christenen straffen die weigerden te offeren. In 380 bepaalde keizer Theodosius welk geloof alle onderdanen voortaan moesten hebben.' }],
    ['Wie was Willibrord?', 'Een Engelse monnik die de Friezen wilde bekeren', { bron: 'Uit een levensbeschrijving (in eigen woorden): de monnik kwam uit het klooster van Ripon in Northumbrië en reisde rond 690 over zee naar Friesland.' }],
    ['Hoe verspreidde het christendom zich na 500 in Europa?', 'Geestelijken bekeerden vorsten, en het volk volgde vaak hun vorst.', { bron: 'De Frankische koning Clovis liet zich rond 500 dopen. Volgens de geschiedschrijver Gregorius van Tours lieten duizenden van zijn soldaten zich daarna ook dopen.' }],
    ['Wie wordt gezien als de stichter van de islam?', 'De profeet Mohammed', { bron: 'Volgens de islamitische traditie kreeg een koopman uit Mekka rond 610 zijn eerste openbaring van de engel Djibriel (Gabriël).' }],
    ['Waar en wanneer ontstond de islam?', 'Op het Arabisch Schiereiland, in de 7e eeuw', { bron: 'Volgens de islamitische traditie ontving de profeet zijn eerste openbaringen rond 610 in een grot bij Mekka.' }],
    ['Hoe verspreidde de islam zich in de eerste honderd jaar na Mohammed?', 'Door veroveringen van Arabische legers', { bron: 'Kort na 632 trokken Arabische legers naar Syrië, Egypte en Perzië. In 711 staken ze over naar Spanje.' }],
    ['Wat is het hofstelsel?', 'Landbouw op het domein van een heer, met horige boeren', { bron: 'Uit een voorschrift van Karel de Grote voor zijn landgoederen (in eigen woorden): op elk landgoed moeten smeden, schoenmakers, timmerlieden en bakkers zijn. Zo kan het alles zelf maken.' }],
    ['Wat is het leenstelsel?', 'Een koning gaf land aan edelen in ruil voor trouw en steun.', { bron: 'Een beschrijving van een plechtigheid uit de 9e eeuw: de edelman knielt, legt zijn handen in die van de koning en zweert hem trouw. Daarna krijgt hij een stuk land in bruikleen.' }],
    ['Wat was de Hanze?', 'Een verbond van handelssteden rond Noordzee en Oostzee', { bron: 'Kooplieden uit Lübeck, Hamburg, Bergen en Brugge spraken samen af hoe ze handel dreven en elkaar beschermden. Ook steden aan de IJssel deden mee.' }],
    ['Welke Nederlandse stad was lid van de Hanze?', 'Deventer', { bron: 'Een kaart van de Hanzesteden rond 1400 toont ook steden langs de IJssel, zoals Kampen, Zwolle en Zutphen.' }],
    ['Wat waren stadsrechten?', 'Rechten zoals een eigen bestuur, rechtspraak en een muur', { bron: 'In de 13e eeuw kregen Haarlem (1245), Delft (1246) en Alkmaar (1254) van de graaf van Holland een oorkonde met stadsrechten.' }],
    ['Wat bedoelde men met de middeleeuwse uitdrukking “stadslucht maakt vrij”?', 'Een horige die lang genoeg in de stad woonde, werd vrij.', { bron: 'Een horige boer moest werken voor zijn heer en mocht niet zonder toestemming verhuizen. In steden met stadsrechten golden andere regels.' }],
    ['Hoe maakten de Bourgondische hertogen van hun gebieden in de Nederlanden meer één geheel?', 'Ze voerden centraal bestuur in, zoals de Staten-Generaal.', { bron: 'In 1464 riep hertog Filips de Goede voor het eerst afgevaardigden uit de verschillende gewesten samen in Brugge.' }],
    ['Wat bedoelen we met centralisatie?', 'De macht komt meer bij één centraal bestuur te liggen.', { bron: 'Vóór 1400 had elk gewest in de Nederlanden een eigen heer. Rond 1470 was er één hertog met één hoogste rechtbank in Mechelen en één vergadering voor alle gewesten.' }],
    ['Wat maakte de ontdekkingsreizen technisch mogelijk?', 'Betere schepen, het kompas en het astrolabium', { bron: 'Een karveel was een licht schip met driehoekige zeilen, dat ook tegen de wind in kon varen. Met een astrolabium kon een stuurman de stand van de zon of de Poolster meten.' }],
    ['Welke kritiek had Maarten Luther op de katholieke kerk?', 'Hij vond dat je vergeving van zonden niet kon kopen met aflaten.', { bron: 'In 1517 verkocht de monnik Johann Tetzel aflaatbrieven in Duitsland. Volgens de overlevering riep hij: “Zodra het geld in de kist klinkt, springt de ziel uit het vagevuur.”' }],
    ['Wat was een gevolg van de Reformatie?', 'De kerk splitste zich in katholieken en protestanten.', { bron: 'Na 1530 waren er in Europa landen waar de vorst katholiek bleef en landen waar de vorst de leer van Luther of Calvijn koos.' }],
    ['Wat gebeurde er tijdens de Beeldenstorm van 1566?', 'Protestanten vernielden beelden en schilderijen in katholieke kerken.', { bron: 'Uit een kroniek van augustus 1566 (in eigen woorden): in Steenvoorde, Antwerpen en daarna in veel andere steden trokken groepen de kerken in. Ze sloegen er de beelden kapot.' }],
    ['Waarom kwamen de Nederlanden in opstand tegen Filips II?', 'Om geloofsvervolging, hogere belastingen en minder eigen rechten', { bron: 'Uit een verzoekschrift van edelen aan de landvoogdes in 1566 (in eigen woorden): stop de strenge vervolging van protestanten. Die brengt het land in opstand.' }],
    ['Wat was het Plakkaat van Verlatinghe uit 1581?', 'Een verklaring dat de gewesten Filips II afzetten als vorst', { bron: 'Uit een verklaring van de Staten-Generaal, 1581 (in eigen woorden): een vorst die zijn onderdanen als slaven behandelt, is geen vorst meer, maar een tiran.' }],
    ['In welk jaar erkende Spanje de Republiek der Zeven Verenigde Nederlanden als onafhankelijke staat?', '1648, bij de Vrede van Münster', { bron: 'Na de Tachtigjarige Oorlog tekenden gezanten van Spanje en de Republiek in 1648 een verdrag in de stad Münster.' }],
    ['Wat is handelskapitalisme?', 'Kooplieden investeren in handel om winst te maken.', { bron: 'Uit een akte van de VOC uit 1602 (in eigen woorden): iedere inwoner van de Verenigde Nederlanden mag geld inleggen in de compagnie. Hij deelt naar verhouding in de winst.' }],
    ['Wie bestuurden de steden in de Republiek?', 'Regenten uit rijke burgerfamilies', { bron: 'Op een lijst van burgemeesters van Amsterdam in de 17e eeuw komen steeds dezelfde familienamen terug, zoals Bicker, De Graeff en Witsen.' }],
    ['Waarin was de Republiek in de 17e eeuw anders dan de meeste andere Europese landen?', 'Er was geen koning; regenten en gewesten hadden de macht.', { bron: 'In Frankrijk regeerde koning Lodewijk XIV. In de Republiek vergaderden afgevaardigden van de gewesten in Den Haag in de Staten-Generaal.' }],
    ['Welk voorbeeld past bij de stedelijke cultuur van de 17e eeuw in de Republiek?', 'Rijke burgers lieten schilderijen maken van hun familie en hun stad.', { bron: 'Op het schilderij De Nachtwacht (1642) van Rembrandt staat een groep Amsterdamse schutters. Ze betaalden de schilder samen.' }],
    ['Welke vorst is een bekend voorbeeld van absolutisme?', 'Lodewijk XIV', { bron: 'Uit een beschrijving van het hof rond 1680: de koning bepaalt alles zelf, roept nooit een volksvertegenwoordiging bijeen en laat zich de Zonnekoning noemen.' }],
    ['Hoe liet Lodewijk XIV zijn macht zien?', 'Hij liet Versailles bouwen en hield de edelen dicht bij zich.', { bron: 'Een beschrijving van een paleis bij Parijs uit de tijd rond 1700: honderden kamers, een spiegelzaal en tuinen met fonteinen. Duizenden edelen woonden er bij de koning.' }],
    ['Waarom werden tot slaaf gemaakte Afrikanen naar Amerika gebracht?', 'Om te werken op plantages, bijvoorbeeld in Suriname', { bron: 'In Suriname lagen rond 1750 honderden plantages met suiker, koffie en katoen. Op een grote plantage werkten soms meer dan honderd mensen in slavernij.' }],
    ['Wat is abolitionisme?', 'De beweging die de slavernij wilde afschaffen', { bron: 'In 1787 richtten Thomas Clarkson en anderen in Londen een vereniging op. Ze verzamelden handtekeningen en verspreidden afbeeldingen van een slavenschip.' }],
    ['In welk jaar schafte Nederland de slavernij in Suriname en op de Antillen af?', '1863', { bron: 'Op 1 juli wordt in Suriname elk jaar Keti Koti gevierd: “de ketenen zijn verbroken”.' }],
    ['Wat vonden denkers van de Verlichting?', 'Gebruik je verstand, verdeel de macht en iedereen heeft rechten.', { bron: 'De filosoof Immanuel Kant schreef in 1784 (vrij vertaald): “Durf te denken! Heb de moed je eigen verstand te gebruiken.”' }],
    ['Welke denker bedacht de scheiding der machten (trias politica)?', 'Montesquieu', { bron: 'Uit een boek uit 1748 (vrij vertaald): “Er is geen vrijheid als de rechtsprekende macht niet gescheiden is van de wetgevende en de uitvoerende macht.”' }],
    ['Wat was een gevolg van de Franse Revolutie van 1789?', 'De rechten van de mens werden vastgelegd en de koning verloor macht.', { bron: 'In augustus 1789 stemde de Nationale Vergadering in Parijs voor een verklaring. Daarin staat (vrij vertaald): “De mensen worden vrij en gelijk in rechten geboren.”' }],
    ['Wat gebeurde er in 1795 in Nederland?', 'De Bataafse Republiek werd uitgeroepen en de stadhouder vluchtte.', { bron: 'In januari 1795 trokken Franse troepen over de bevroren rivieren de Republiek binnen. Stadhouder Willem V vertrok met een vissersboot uit Scheveningen naar Engeland.' }],
    ['Wat regelde de Grondwet van 1848?', 'De ministers werden verantwoordelijk, niet de koning.', { bron: 'Uit de grondwet van 1848: “De Koning is onschendbaar; de Ministers zijn verantwoordelijk.”' }],
    ['Wie schreef de grondwetsherziening van 1848?', 'Thorbecke', { bron: 'In 1848 vroeg koning Willem II een commissie om een nieuwe grondwet te schrijven. De voorzitter was een liberale hoogleraar uit Leiden.' }],
    ['Wat is een parlementair stelsel?', 'Een stelsel waarin de regering het vertrouwen van het parlement nodig heeft', { bron: 'In 1868 verwierp de Tweede Kamer de begroting van een minister. Het kabinet moest daarna aftreden, ook al wilde koning Willem III het houden.' }],
    ['Waardoor kreeg de burgerij in de 19e eeuw steeds meer politieke invloed?', 'Het kiesrecht werd uitgebreid en de koning kreeg minder macht.', { bron: 'Na een grondwetswijziging in 1887 en een nieuwe kieswet in 1896 mochten steeds meer mannen stemmen. In 1848 was dat nog maar een kleine groep met veel geld.' }],
    ['Welke uitvinding was het belangrijkst voor de industriële revolutie?', 'De stoommachine', { bron: 'Rond 1785 bouwde James Watt een verbeterde machine die met kolen water verhitte. Fabrieken hoefden daardoor niet meer bij een rivier of molen te staan.' }],
    ['In welk jaar reed de eerste trein in Nederland, tussen Amsterdam en Haarlem?', '1839', { bron: 'Op een prent van de eerste Nederlandse treinrit zie je de locomotief De Arend met open wagons vol reizigers.' }],
    ['Waarvoor zette Aletta Jacobs zich in?', 'Voor de rechten van vrouwen, zoals vrouwenkiesrecht', { bron: 'In 1883 vroeg een arts uit Amsterdam om op de lijst van kiezers te komen. Vanaf 1903 was ze voorzitter van de Vereniging voor Vrouwenkiesrecht.' }],
    ['Wat is modern imperialisme?', 'Het veroveren en besturen van grote delen van Afrika en Azië door Europese landen', { bron: 'Op de Conferentie van Berlijn (1884-1885) maakten Europese landen afspraken over de verdeling van Afrika. Rond 1914 waren alleen Ethiopië en Liberia nog zelfstandig.' }],
    ['Waarom waren koloniën belangrijk voor industriële landen?', 'Ze leverden grondstoffen en waren afzetmarkten voor producten.', { bron: 'Rond 1900 voeren schepen met rubber, tin, koffie en suiker uit Nederlands-Indië naar Rotterdam en Amsterdam. Terug gingen er textiel en machines mee.' }],
    ['Wat liet Multatuli zien in zijn boek Max Havelaar uit 1860?', 'Hoe de bevolking van Java werd uitgebuit', { bron: 'Uit het boek (in eigen woorden): de Javaanse boer moet op bevel van zijn hoofden koffie verbouwen voor de Nederlanders. Zijn eigen rijstveld ligt intussen braak.' }],
    ['Wat was een gevolg van de wereldcrisis in de jaren dertig?', 'Massale werkloosheid en armoede', { bron: 'In de jaren dertig waren er in Nederland honderdduizenden mensen zonder werk. Veel gezinnen leefden van de steun en moesten zuinig zijn op eten en kolen.' }],
    ['Wat is een kenmerk van het nationaalsocialisme?', 'Een sterke leider, rassenleer en haat tegen Joden', { bron: 'Uit het partijprogramma van de NSDAP uit 1920 (in eigen woorden): alleen wie van Duits bloed is, kan burger zijn. Een Jood kan geen burger zijn.' }],
    ['In welk jaar kwam Hitler aan de macht in Duitsland?', '1933', { bron: 'Op 30 januari 1933 benoemde rijkspresident Hindenburg de leider van de NSDAP tot rijkskanselier.' }],
    ['Wat waren de Neurenberger rassenwetten van 1935?', 'Wetten die Joden hun burgerrechten afnamen', { bron: 'Uit de wetten van september 1935 (in eigen woorden): Joden zijn geen rijksburgers meer en hebben geen stemrecht.' }],
    ['Wat is collaboratie?', 'Samenwerken met de vijand, zoals de NSB deed', { bron: 'Leden van de NSB dienden in de oorlog bij de Duitse politie of bij de Landwacht en verraadden soms onderduikers.' }],
    ['Wanneer werd Nederland bevrijd?', 'Het zuiden in 1944, de rest in het voorjaar van 1945', { bron: 'Een foto uit september 1944 toont bevrijders in de straten van Eindhoven. Een foto uit mei 1945 toont feestende mensen in Amsterdam.' }],
    ['Wat was de Hongerwinter?', 'De winter van 1944–1945 met grote voedseltekorten in het westen', { bron: 'In januari 1945 aten veel mensen in Amsterdam tulpenbollen en suikerbieten. Ze liepen met karren naar boeren op het platteland om eten te halen.' }],
    ['Wie riep in 1945 de onafhankelijkheid van Indonesië uit?', 'Soekarno', { bron: 'Uit de proclamatie van 17 augustus 1945, vrij vertaald: “Wij, het volk van Indonesië, verklaren hierbij de onafhankelijkheid van Indonesië.”' }],
    ['Welke rol speelde de nationalistische beweging in Indonesië?', 'Ze streefde naar onafhankelijkheid en riep die in 1945 uit.', { bron: 'In 1927 richtte Soekarno in Bandung een partij op die streed voor een vrij Indonesië. Het Nederlandse bestuur zette hem en andere leiders gevangen.' }],
    ['Wanneer werd Suriname onafhankelijk?', '1975', { bron: 'Op 25 november 1975 werd in Paramaribo de Nederlandse vlag gestreken en de nieuwe vlag van de republiek gehesen.' }],
    ['Wat was de Koude Oorlog?', 'Spanning tussen de VS en de Sovjet-Unie, zonder directe oorlog', { bron: 'Na 1949 bouwden de VS en de Sovjet-Unie duizenden kernwapens. Ze vochten wel aan verschillende kanten in oorlogen in andere landen, zoals Korea en Vietnam.' }],
    ['Wat was de verzuiling?', 'Verdeling in groepen met eigen scholen, kranten en omroepen', { bron: 'Een katholiek gezin in 1950 las de Volkskrant, luisterde naar de KRO, stuurde de kinderen naar een katholieke school en stemde KVP.' }],
    ['Wat veranderde er in Nederland vanaf de jaren zestig?', 'De verzuiling nam af en mensen kregen meer vrijheid.', { bron: 'In 1966 en 1967 hielden jongeren in Amsterdam ludieke acties tegen het gezag. Kerken liepen leeg en veel mensen gingen stemmen op een partij buiten hun eigen zuil.' }],
    ['Waardoor werd Nederland na 1960 een meer pluriforme samenleving?', 'Door migratie, onder meer uit Turkije, Marokko en Suriname', { bron: 'In de jaren zestig kwamen er gastarbeiders uit Italië, Spanje, Turkije en Marokko. Rond 1975 kwamen er veel Surinamers naar Nederland.' }],
    ['Wat was een belangrijk gevolg van de landbouwrevolutie?', 'Er ontstonden vaste dorpen en er kwam bezit en handel.', { bron: 'Bij opgravingen uit de tijd van de eerste boeren vinden archeologen huizen, voorraadpotten en botten van koeien en schapen.' }],
    ['Welk idee uit het oude Griekenland gebruiken we nog steeds?', 'Democratie: burgers beslissen mee over hun stad.', { bron: 'De Atheense leider Pericles zei in 431 v.C. volgens Thucydides (vrij vertaald): “Onze staatsvorm heet democratie, omdat het bestuur in handen is van velen.”' }],
    ['Hoe probeerden missionarissen als Willibrord en Bonifatius de Friezen te bekeren?', 'Ze preekten, doopten mensen en bouwden kerken, met steun van de Frankische vorsten.', { bron: 'Uit een levensbeschrijving van Bonifatius (in eigen woorden): hij velde een heilige eik van de heidenen en bouwde van het hout een kerk.' }],
    ['In welke stad ontving Mohammed volgens de islam zijn eerste openbaringen?', 'Mekka', { bron: 'Volgens de islamitische traditie kwam de eerste openbaring in de grot Hira, op een berg bij de stad waar de Kaäba staat.' }],
    ['Hoe kwam de islam in Spanje terecht?', 'Islamitische legers staken in 711 vanuit Noord-Afrika over.', { bron: 'Op een kaart van rond 740 is bijna heel het Iberisch Schiereiland in handen van een islamitisch rijk dat ook Noord-Afrika omvat.' }],
    ['Waarom was het hofstelsel nodig in de vroege middeleeuwen?', 'Er was weinig handel, dus moest een domein zelf alles maken wat het nodig had.', { bron: 'In de vroege middeleeuwen waren er weinig munten in omloop en waren de Romeinse wegen vervallen. Kooplieden reisden nog maar zelden.' }],
    ['Wat deden de Bourgondische hertogen om hun gebieden meer tot één staat te maken?', 'Ze stelden centrale instellingen in, zoals de Staten-Generaal.', { bron: 'In 1473 richtte hertog Karel de Stoute in Mechelen een hoogste rechtbank op voor al zijn gewesten in de Nederlanden.' }],
    ['Welke rol had de stadhouder in de Republiek?', 'Hij was legeraanvoerder en werd benoemd door de Staten van een gewest.', { bron: 'In februari 1672 maakten de Staten-Generaal Willem III kapitein-generaal van het leger. In juli benoemden de Staten van Holland en Zeeland hem tot stadhouder.' }],
    ['Welke Nederlandse compagnie had in de zeventiende eeuw het alleenrecht op de handel op West-Afrika en Amerika, ook in tot slaaf gemaakte mensen?', 'De West-Indische Compagnie (WIC)', { bron: 'Uit het octrooi van 1621 (in eigen woorden): alleen deze compagnie mag uit de Republiek varen naar Amerika. Hetzelfde geldt voor de kust van Afrika tussen de Kreeftskeerkring en Kaap de Goede Hoop.' }],
    ['Wat veranderde er door de grondwet van 1848?', 'Voortaan waren de ministers verantwoordelijk, en niet de koning.', { bron: 'Koning Willem II zei in 1848 dat hij “in vierentwintig uur van zeer conservatief zeer liberaal” was geworden. In dat jaar waren er in veel Europese landen revoluties.' }],
    ['Welk kenmerk hoort bij het nationaalsocialisme?', 'Een leider met alle macht en het idee dat het eigen volk beter is', { bron: 'Uit het partijprogramma van de NSDAP uit 1920 (in eigen woorden): alleen wie van Duits bloed is, kan volksgenoot zijn. Het rijk moet een sterke centrale macht krijgen.' }],
    ['Welke uitspraak beschrijft een verandering, en geen continuïteit, tussen 1900 en nu?', 'Vrouwen hebben nu kiesrecht, in 1900 nog niet.', { bron: 'In 1900 mochten in Nederland alleen mannen met genoeg inkomen of bezit stemmen. In 1919 kregen ook vrouwen algemeen kiesrecht.' }],
    ['Wat is een belangrijke verandering in Nederland sinds de jaren zestig?', 'De verzuiling nam af: mensen leefden minder in hun eigen zuil.', { bron: 'In 1950 hadden katholieken, protestanten en socialisten elk hun eigen omroep, krant en vakbond. In 1980 kozen veel mensen hun krant en partij niet meer naar hun geloof.' }],
    ['Hoe beïnvloedden de Romeinen de Germanen langs de limes?', 'Door handel namen Germanen Romeinse producten, munten en gewoonten over.', { bron: 'Archeologen vinden bij Germaanse boerderijen ten noorden van de Rijn Romeinse munten, aardewerk en bronzen sieraden.' }],
    ['Waarom bouwden jagers-verzamelaars meestal geen stevige huizen?', 'Ze bleven maar korte tijd op dezelfde plek.', { bron: 'Archeologen vinden bij kampplaatsen uit de oude steentijd vaak alleen paalgaten van lichte hutten, haardplaatsen en botten van wild.' }],
    ['Wat hebben we overgenomen van de oude Grieken?', 'De Olympische Spelen', { bron: 'In het oude Griekenland werd elke vier jaar in Olympia een groot sportfeest gehouden ter ere van de god Zeus.' }],
    ['Hoe werd het christendom de staatsgodsdienst van het Romeinse Rijk?', 'Keizer Theodosius maakte het rond 380 tot staatsgodsdienst.', { bron: 'In 313 kregen christenen in het Romeinse Rijk de vrijheid om hun geloof te belijden. Rond 380 ging een keizer nog verder.' }],
    ['Waarom werden christenen in de eerste eeuwen soms vervolgd in het Romeinse Rijk?', 'Ze weigerden offers te brengen aan de Romeinse goden en de keizer.', { bron: 'De Romeinse bestuurder Plinius schreef rond 112 aan keizer Trajanus. In eigen woorden: wie christen is en mijn bevel blijft weigeren, laat ik straffen.' }],
    ['In welke stad vestigde Willibrord rond 695 zijn bisschopszetel?', 'Utrecht', { bron: 'Rond 695 wijdde de paus in Rome Willibrord tot aartsbisschop van de Friezen. Hij bouwde een kerk binnen de muren van een oud Romeins fort aan de Rijn.' }],
    ['Waarom werkten missionarissen als Willibrord en Bonifatius graag samen met de Frankische vorsten?', 'De Frankische vorsten beschermden hen en wilden de veroverde volken bekeren.', { bron: 'Uit een brief van Bonifatius (in eigen woorden): zonder de bescherming van de Frankische vorst kan ik de kerk niet besturen. Ook kan ik de heidenen dan niet tegenhouden.' }],
    ['Waarom begint de islamitische jaartelling in het jaar 622?', 'In dat jaar trok Mohammed met zijn volgelingen van Mekka naar Medina (de hidjra).', { bron: 'De islamitische jaartelling begint met de reis van Mohammed en zijn volgelingen van Mekka naar Medina.' }],
    ['Wat was de hidjra in 622?', 'De tocht van Mohammed en zijn volgelingen van Mekka naar Medina', { bron: 'In Mekka werden Mohammed en zijn volgelingen bedreigd. De inwoners van Jathrib, een stad verder naar het noorden, nodigden hen uit.' }],
    ['In welk jaar staken Arabische en Berberse legers over naar het Iberisch Schiereiland?', '711', { bron: 'De rots Gibraltar heet in het Arabisch Djabal Tariq, “berg van Tariq”, naar de legeraanvoerder die er aan land ging.' }],
    ['Hoe raakte de kennis van Griekse geleerden zoals Aristoteles in de middeleeuwen weer bekend in West-Europa?', 'Via vertalingen uit het Arabisch, onder andere in Spanje', { bron: 'In Toledo werkten in de 12e eeuw christelijke, joodse en islamitische geleerden samen. Ze vertaalden Arabische boeken in het Latijn.' }],
    ['Waarom trokken horigen van het platteland graag naar een stad met stadsrechten?', 'Wie een jaar en een dag in de stad woonde, werd vrij van zijn heer.', { bron: 'Een middeleeuws spreekwoord luidt: “Stadslucht maakt vrij.”' }],
    ['Welke Bourgondische hertog bracht in de 15e eeuw een groot deel van de Nederlanden onder één bestuur?', 'Filips de Goede', { bron: 'Een kaart van rond 1460 toont de gebieden van één hertog: Vlaanderen, Brabant, Holland, Zeeland, Henegouwen en Luxemburg.' }],
    ['Waarom konden Europese schepen rond 1500 verder de oceaan op dan eerder?', 'Ze hadden betere schepen en hulpmiddelen zoals kompas en astrolabium.', { bron: 'In 1488 zeilde Bartolomeu Dias om Kaap de Goede Hoop. In 1498 bereikte Vasco da Gama India over zee.' }],
    ['Waarom maakten schilders in de Republiek veel schilderijen van gewone burgers en het dagelijks leven?', 'Rijke burgers kochten kunst voor hun huis, niet alleen de kerk en de adel.', { bron: 'Een Engelse reiziger schreef in 1640 over Amsterdam dat zelfs smeden en schoenlappers een schilderij in hun werkplaats hadden.' }],
    ['Waarom zijn er uit de Gouden Eeuw zoveel schilderijen van huiskamers, schutters en landschappen, en weinig van heiligen?', 'Rijke burgers kochten kunst voor thuis, en de protestantse kerk wilde geen schilderijen.', { bron: 'Na de Beeldenstorm en de Reformatie waren de kerken in de Republiek wit en kaal. Op de markt in Delft en Haarlem werden schilderijen verkocht.' }],
    ['Waarin week de Republiek in de 17e eeuw af van landen als Frankrijk?', 'Er was geen koning: de gewesten hadden de macht en de stadhouder diende de Staten.', { bron: 'In 1650 overleed stadhouder Willem II. Daarna regeerden de meeste gewesten ruim twintig jaar zonder stadhouder.' }],
    ['Welke gedachte hoort bij de Verlichting?', 'Gebruik je eigen verstand en neem niet zomaar alles aan van kerk of koning.', { bron: 'De Franse schrijver Voltaire schreef boeken waarin hij de spot dreef met bijgeloof, met de macht van de kerk en met de willekeur van koningen.' }],
    ['Wat betekent ministeriële verantwoordelijkheid, sinds 1848 in de Grondwet?', 'De ministers zijn verantwoordelijk voor het beleid; de koning is onschendbaar.', { bron: 'Uit de grondwet van 1848: “De Koning is onschendbaar; de Ministers zijn verantwoordelijk.”' }],
    ['Waarom kwam de industrialisatie in Nederland later op gang dan in Engeland?', 'Nederland had weinig steenkool en verdiende al goed aan handel.', { bron: 'Rond 1850 waren in Engeland al honderden fabrieken met stoommachines. In Nederland werd nog veel geld verdiend met de handel en de koloniën.' }],
    ['Aletta Jacobs was de eerste vrouw in Nederland die …', 'aan een universiteit studeerde en arts werd', { bron: 'In 1871 kreeg een meisje uit Sappemeer van minister Thorbecke toestemming om in Groningen colleges te volgen. In 1879 promoveerde ze.' }],
    ['Waarom bracht Nederland rond 1900 met oorlogen, zoals in Atjeh, heel Indonesië onder zijn gezag?', 'Om grondstoffen zoals olie, tin en rubber te winnen en andere landen voor te zijn', { bron: 'In 1873 begon het Nederlandse leger een oorlog in Atjeh, in het noorden van Sumatra. In dat deel van Sumatra werd later ook olie gewonnen.' }],
    ['Welke grondstof uit Nederlands-Indië bedoelt de bron?', 'Rubber', { bron: 'Rond 1910 groeide de vraag naar banden voor fietsen en auto’s. Op Sumatra en Java werden grote plantages aangelegd met bomen waaruit een melkachtig sap komt.' }],
    ['Hoe probeerde de Nederlandse overheid in de jaren dertig werklozen te helpen?', 'Met werkverschaffing: in ruil voor steun werkten ze aan wegen en kanalen.', { bron: 'In de jaren dertig werkten duizenden werklozen aan het graven van kanalen en het aanleggen van wegen en parken, zoals het Amsterdamse Bos.' }],
    ['Welke Nederlandse partij steunde in de jaren dertig het nationaalsocialisme?', 'De NSB', { bron: 'In 1935 kreeg de partij van Anton Mussert bij de Provinciale Statenverkiezingen bijna 8 procent van de stemmen.' }],
    ['Wat is een gevolg, en geen oorzaak, van de Franse Revolutie?', 'Het einde van de voorrechten van de adel in Frankrijk', { bron: 'Op 4 augustus 1789 besloot de Nationale Vergadering in Parijs dat de adel geen eigen belastingvrijdom en heerlijke rechten meer had.' }],
    ['Welke van deze is een diepere oorzaak van de Tweede Wereldoorlog, en niet de aanleiding?', 'De harde vredesvoorwaarden van Versailles en de wraakgevoelens in Duitsland', { bron: 'Uit het Verdrag van Versailles (1919), in eigen woorden: Duitsland is schuldig aan de oorlog, moet grote bedragen betalen en verliest gebied.' }],
    ['Wat is een voorbeeld van continuïteit van de middeleeuwen tot rond 1850?', 'Een groot deel van de mensen werkte in de landbouw.', { bron: 'In 1850 werkte in Nederland nog bijna de helft van alle mensen in de landbouw.' }],
    ['Wat is een anachronisme?', 'Iets wat niet past in de tijd waarin het is geplaatst', { bron: 'Een leerling tekent een ridder uit de 12e eeuw die op zijn pols kijkt hoe laat het is.' }],
    ['Hoeveel jaar zit er tussen 50 v.C. en 50 n.C.?', '99 jaar, want er is geen jaar 0', { bron: 'Een tijdbalk: … 2 v.C. – 1 v.C. – 1 n.C. – 2 n.C. … Er staat geen jaar 0 op.' }],
    ['In welke eeuw en in welk decennium viel de watersnoodramp van 1953?', 'In de 20e eeuw, in de jaren vijftig', { bron: 'In de nacht van 31 januari op 1 februari 1953 brak in Zeeland en Zuid-Holland op veel plaatsen de dijk door.' }],
    ['Waarom konden er na de overgang naar landbouw veel meer mensen op dezelfde plek leven?', 'Akkers en vee leverden per stuk grond meer voedsel op dan jagen en verzamelen.', { bron: 'Archeologen schatten dat een groep jagers-verzamelaars een groot gebied nodig had om te leven. Een boerendorp kon van een veel kleiner stuk land eten.' }],
    ['Welke verandering in Nederland hoort bij de jaren zestig en zeventig?', 'De invloed van de kerken nam af en jongeren eisten meer inspraak.', { bron: 'In 1966 en 1967 hielden jongeren in Amsterdam ludieke acties tegen het gezag. Studenten bezetten in 1969 het Maagdenhuis en eisten inspraak.' }],
    ['Waarom wordt de Koude Oorlog zo genoemd?', 'De VS en de Sovjet-Unie vochten nooit rechtstreeks tegen elkaar.', { bron: 'Na 1949 hadden zowel de VS als de Sovjet-Unie kernwapens. In 1962 stonden ze tijdens de Cubacrisis tegenover elkaar.' }],
  ];
  BRONNEN.forEach(([v, g, b]) => { const q = V.find(x => x.v === v && String(x.goed) === g); if (q) Object.assign(q, b); else (window.TT_BRONFOUT = window.TT_BRONFOUT || []).push(v); });
  // Feiten die kunnen verouderen (kwaliteitsnorm A2): bron, datum van controle en tot wanneer het feit zeker klopt.
  // Na de datum 'tot' faalt de controle, zodat het feit opnieuw wordt nagekeken.
  const FEITEN = [
    ["Hoeveel Afrikanen werden tussen 1500 en 1870 ongeveer gedwongen over de Atlantische Oceaan vervoerd?", "Ruim 12 miljoen", {"feit": {"bron": "Slave Voyages database (Trans-Atlantic Slave Trade Database): ongeveer 12,5 miljoen ingescheept, Nederlandse schepen ruim 550.000", "gecheckt": "2026-12", "tot": "2031-12"}}],
  ];
  FEITEN.forEach(([v, g, b]) => { const q = V.find(x => x.v === v && String(x.goed) === g); if (q) Object.assign(q, b); else (window.TT_BRONFOUT = window.TT_BRONFOUT || []).push(v); });
  const TWEELING = [["Wat bedoelde Churchill met het ijzeren gordijn?","Welke landen lagen achter het ijzeren gordijn waar Churchill over sprak?"],
    ["Zet deze gebeurtenissen op de tijdbalk, van vroeg naar laat.","Zet deze gebeurtenissen in de goede volgorde, van vroeg naar laat."],
    ["Wat was de Koude Oorlog?","Waarom wordt de Koude Oorlog zo genoemd?"],
    ["Wat is een kenmerk van het nationaalsocialisme?","Welk kenmerk hoort bij het nationaalsocialisme?"],
    ["Bij welke gebeurtenis hoort dit pamflet?","Waartegen protesteerden de stakers in Amsterdam in februari 1941?"],
    ["Waarom was deze wet maar een eerste stap?","Waarom was deze wet maar een eerste stap tegen kinderarbeid?"]];
  TWEELING.forEach((g, k) => V.filter(q => g.includes(q.v)).forEach(q => { q.tw = 'tw' + (k + 1); }));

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
      'B.9.2': 'Kenmerken van het fascisme en het nationaalsocialisme beschrijven.',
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
