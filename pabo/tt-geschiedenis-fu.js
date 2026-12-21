/* Uitleg per foute keuze ("waarom dit niet klopt") bij geschiedenis. Sleutel: context|vraag|goed antwoord. */
(function () {
  var F = {
/* Tijdbalkvragen: bij welk jaar de andere letters staan (keuring 16-12). */
"|Welke letter op de tijdbalk geeft het begin van de Opstand tegen Spanje aan?|A": {"B": "B staat bij 1648; het goede jaar is 1568.", "C": "C staat bij 1795; het goede jaar is 1568.", "D": "D staat bij 1848; het goede jaar is 1568."},
"|Welke letter geeft het jaar aan waarin Thorbecke een nieuwe grondwet schreef, met ministeriële verantwoordelijkheid?|D": {"A": "A staat bij 1568; het goede jaar is 1848.", "B": "B staat bij 1648; het goede jaar is 1848.", "C": "C staat bij 1795; het goede jaar is 1848."},
"|Welke letter geeft het einde van de Republiek aan, toen de Bataafse Republiek werd uitgeroepen?|C": {"A": "A staat bij 1568; het goede jaar is 1795.", "B": "B staat bij 1648; het goede jaar is 1795.", "D": "D staat bij 1848; het goede jaar is 1795."},
"|Volgens de overlevering werd Rome gesticht in 753 v.C. Welke letter geeft dat jaar aan?|B": {"A": "A staat bij 2100 v.C.; het goede jaar is 753 v.C.", "C": "C staat bij 476 n.C.; het goede jaar is 753 v.C.", "D": "D staat bij 800 n.C.; het goede jaar is 753 v.C."},
"|Welke letter geeft de kroning van Karel de Grote tot keizer aan?|D": {"A": "A staat bij 2100 v.C.; het goede jaar is 800 n.C.", "B": "B staat bij 753 v.C.; het goede jaar is 800 n.C.", "C": "C staat bij 476 n.C.; het goede jaar is 800 n.C."},
"|Welke letter geeft het einde van het West-Romeinse Rijk aan, de traditionele overgang van oudheid naar middeleeuwen?|C": {"A": "A staat bij 2100 v.C.; het goede jaar is 476 n.C.", "B": "B staat bij 753 v.C.; het goede jaar is 476 n.C.", "D": "D staat bij 800 n.C.; het goede jaar is 476 n.C."},
"|Welke letter geeft de Duitse inval in Nederland aan?|C": {"A": "A staat bij 1914; het goede jaar is 1940.", "B": "B staat bij 1929; het goede jaar is 1940.", "D": "D staat bij 1989; het goede jaar is 1940."},
"|Welke letter geeft de beurskrach in New York aan, het begin van de economische crisis van de jaren dertig?|B": {"A": "A staat bij 1914; het goede jaar is 1929.", "C": "C staat bij 1940; het goede jaar is 1929.", "D": "D staat bij 1989; het goede jaar is 1929."},
"|Welke letter geeft de val van de Berlijnse Muur aan, het begin van het einde van de Koude Oorlog?|D": {"A": "A staat bij 1914; het goede jaar is 1989.", "B": "B staat bij 1929; het goede jaar is 1989.", "C": "C staat bij 1940; het goede jaar is 1989."},
"|Welke letter op de tijdbalk geeft de oprichting van de VOC aan?|B": {"A": "A staat bij 1517; het goede jaar is 1602.", "C": "C staat bij 1672; het goede jaar is 1602.", "D": "D staat bij 1789; het goede jaar is 1602."},
"|Welke letter staat bij het Rampjaar, toen de Republiek werd aangevallen door Frankrijk, Engeland en twee Duitse bisdommen?|C": {"A": "A staat bij 1517; het goede jaar is 1672.", "B": "B staat bij 1602; het goede jaar is 1672.", "D": "D staat bij 1789; het goede jaar is 1672."},
"|Bij welke letter begon de Reformatie, toen Maarten Luther zijn kritiek op de katholieke kerk bekendmaakte?|A": {"B": "B staat bij 1602; het goede jaar is 1517.", "C": "C staat bij 1672; het goede jaar is 1517.", "D": "D staat bij 1789; het goede jaar is 1517."},
"|Welke letter geeft het begin van de Franse Revolutie aan?|D": {"A": "A staat bij 1517; het goede jaar is 1789.", "B": "B staat bij 1602; het goede jaar is 1789.", "C": "C staat bij 1672; het goede jaar is 1789."},
"|Bij welke letter vielen Duitse troepen Nederland binnen?|B": {"A": "A staat bij 1914; het goede jaar is 1940.", "C": "C staat bij 1949; het goede jaar is 1940.", "D": "D staat bij 1989; het goede jaar is 1940."},
"|Bij welke letter droeg Nederland de soevereiniteit over aan Indonesië?|C": {"A": "A staat bij 1914; het goede jaar is 1949.", "B": "B staat bij 1940; het goede jaar is 1949.", "D": "D staat bij 1989; het goede jaar is 1949."},
"|Bij welke letter viel de Berlijnse Muur?|D": {"A": "A staat bij 1914; het goede jaar is 1989.", "B": "B staat bij 1940; het goede jaar is 1989.", "C": "C staat bij 1949; het goede jaar is 1989."},
"|Waarom is deze bron niet geschikt om te weten te komen wie de watergeuzen echt waren?|De schrijver stond aan de kant van de tegenstanders van de geuzen.": {
"De bron is veel te kort om iets over de watergeuzen te kunnen zeggen.": "Ook een korte bron kan veel zeggen; het probleem is wie hem schreef.",
"De bron is geschreven in hetzelfde jaar als de inname.": "Een bron uit dezelfde tijd is juist vaak bruikbaar; dat is hier niet het probleem.",
"De schrijver gebruikt woorden die we nu niet meer kennen.": "Oude woorden kun je opzoeken; het probleem is dat de schrijver partijdig is."
},
"Een leerling maakt een werkstuk over de Duitse bezetting van Nederland (1940-1945). Ze heeft vier bronnen gevonden.|Welke bron is een primaire bron, dus een bron uit die tijd zelf?|Het dagboek van Anne Frank": {
"Een schoolboek geschiedenis uit 2020": "Een schoolboek uit 2020 is achteraf geschreven: een secundaire bron.",
"Een speelfilm uit 2010 over het verzet": "Een film uit 2010 is later gemaakt: een secundaire bron.",
"Een website over de oorlog uit 2024": "Een website uit 2024 is later gemaakt: een secundaire bron."
},
"Je wilt weten hoe arbeiders rond 1885 in fabrieken werkten.|Welke bron is het meest bruikbaar?|Een verslag uit 1887 waarin arbeiders zelf vertellen over hun werk": {
"Een schilderij uit 1650 van de werkplaats van een ambachtsman": "Een schilderij uit 1650 laat een werkplaats zien, geen fabriek rond 1885.",
"Een geschiedenisboek uit 1960 over de Gouden Eeuw": "Een boek over de Gouden Eeuw gaat over de 17e eeuw, niet over fabrieken rond 1885.",
"Een krantenartikel uit 1985 over het sluiten van fabrieken": "Een artikel uit 1985 gaat over het sluiten van fabrieken, honderd jaar later."
},
"Een leerling verzamelt zinnen over Napoleon Bonaparte, die van 1804 tot 1814 keizer van Frankrijk was.|Welke zin is een mening en geen feit?|Napoleon was de beste leider die Frankrijk ooit heeft gehad.": {
"Napoleon werd in 1804 in Parijs tot keizer gekroond.": "Dat hij in 1804 werd gekroond, kun je controleren: een feit.",
"Napoleon verloor in 1815 de Slag bij Waterloo in België.": "De Slag bij Waterloo in 1815 is een feit.",
"Napoleon stierf in 1821 in ballingschap op Sint-Helena.": "Dat hij in 1821 op Sint-Helena stierf, is een feit."
},
"|Wie liet dit affiche in 1943 waarschijnlijk maken?|De Duitse bezetter": {
"Het Nederlandse verzet": "Het verzet riep juist op om niet voor de Duitsers te werken.",
"De Nederlandse regering in Londen": "De regering in Londen was tegen werken voor de bezetter.",
"Koningin Wilhelmina": "Wilhelmina sprak vanuit Londen juist tegen de bezetter."
},
"In 1648 sloten Spanje en de Republiek vrede in Münster.|In welke eeuw valt dat jaar?|17e eeuw": {
"16e eeuw": "De 16e eeuw loopt van 1501 tot en met 1600.",
"18e eeuw": "De 18e eeuw loopt van 1701 tot en met 1800.",
"15e eeuw": "De 15e eeuw loopt van 1401 tot en met 1500."
},
"|Welke jaren horen bij de 5e eeuw voor Christus?|500 tot en met 401 v.C.": {
"400 tot en met 301 v.C.": "400 tot en met 301 v.C. is de 4e eeuw voor Christus.",
"600 tot en met 501 v.C.": "600 tot en met 501 v.C. is de 6e eeuw voor Christus.",
"401 tot en met 500 n.C.": "Dit zijn jaren na Christus; de vraag gaat over voor Christus."
},
"Keizer Augustus regeerde over het Romeinse Rijk van 27 v.C. tot 14 n.C.|Hoe lang regeerde hij?|40 jaar": {
"41 jaar": "Er bestaat geen jaar 0: van 27 v.C. tot 1 n.C. is 27 jaar, en dan nog 13 jaar.",
"13 jaar": "13 jaar is alleen het deel na Christus; je vergeet de jaren voor Christus.",
"14 jaar": "14 is het jaartal waarin hij stierf, niet het aantal jaren dat hij regeerde."
},
"In de jaren zestig kwam er in bijna elk Nederlands huis een televisie en kregen jongeren meer vrijheid.|De periode van 1960 tot en met 1969 is een voorbeeld van een …|decennium": {
"eeuw": "Een eeuw is honderd jaar.",
"millennium": "Een millennium is duizend jaar.",
"tijdvak": "Een tijdvak is een langere periode met een eigen naam."
},
"|Welke gebeurtenis vond het eerst plaats?|Willibrord begint de Friezen te bekeren.": {
"Karel de Grote wordt tot keizer gekroond.": "Karel de Grote werd in 800 keizer; Willibrord begon rond 690.",
"Graaf Floris V wordt vermoord.": "Floris V werd in 1296 vermoord, eeuwen na Willibrord.",
"De Beeldenstorm trekt door de Nederlanden.": "De Beeldenstorm was in 1566, veel later."
},
"In augustus 1566 trokken groepen protestanten langs kerken in de Nederlanden en vernielden er beelden en schilderijen.|In welk tijdvak hoort deze gebeurtenis?|Tijd van ontdekkers en hervormers": {
"Tijd van regenten en vorsten": "Dat tijdvak is de 17e eeuw.",
"Tijd van steden en staten": "Dat tijdvak loopt van 1000 tot 1500.",
"Tijd van pruiken en revoluties": "Dat tijdvak is de 18e eeuw."
},
"Een museum heeft een zaal met ridderharnassen, handgeschreven kloosterboeken en een van de eerste gedrukte bijbels.|Bij welke traditionele periode, van ongeveer 500 tot 1500, horen deze voorwerpen?|De middeleeuwen": {
"De oudheid": "De oudheid eindigt rond 500.",
"De nieuwe tijd": "De nieuwe tijd begint rond 1500.",
"De prehistorie": "In de prehistorie waren er nog geen boeken."
},
"In Egypte schreven mensen rond 3200 v.C. al met hiërogliefen. In ons land zijn de oudste geschreven teksten pas van rond het begin van de jaartelling, uit de tijd van de Romeinen.|Wanneer eindigt de prehistorie in een gebied?|Als mensen daar het schrift gaan gebruiken": {
"Als de landbouw daar ontstaat": "De landbouw ontstond lang vóór het schrift.",
"Als daar de eerste kerken en kloosters worden gebouwd": "Kerken kwamen pas veel later.",
"Als er een koning komt": "Een koning is geen grens; het gaat om het schrift."
},
"Rond 1850 verschenen in Twente en Brabant steeds meer textielfabrieken met stoommachines. Volwassenen en kinderen werkten er lange dagen.|Bij welk tijdvak hoort deze ontwikkeling als kenmerkend aspect?|Tijd van burgers en stoommachines (1800–1900)": {
"Tijd van pruiken en revoluties (1700–1800)": "In de 18e eeuw waren er nog weinig fabrieken met stoommachines in Nederland.",
"Tijd van regenten en vorsten (1600–1700)": "De 17e eeuw is de tijd van handel en regenten, niet van stoomfabrieken.",
"Tijd van wereldoorlogen (1900–1950)": "Rond 1850 valt in de 19e eeuw, vóór 1900."
},
"In 1813 werd Nederland weer onafhankelijk van Frankrijk.|In welk tijdvak valt dat?|Tijd van burgers en stoommachines": {
"Tijd van pruiken en revoluties": "1813 valt na 1800, dus niet meer in de tijd van pruiken en revoluties.",
"Tijd van regenten en vorsten": "De tijd van regenten en vorsten is de 17e eeuw.",
"Tijd van wereldoorlogen": "De tijd van wereldoorlogen begint pas in 1900."
},
"In 1566 vroegen edelen aan landvoogdes Margaretha van Parma om de vervolging van protestanten te matigen. Twee jaar later begon de Opstand.|Welke zin beschrijft een oorzaak van de Opstand tegen Filips II?|Filips II liet protestanten hard vervolgen en wilde meer belasting heffen.": {
"Willem van Oranje werd in 1584 in Delft vermoord.": "De moord in 1584 kwam pas na het begin van de Opstand.",
"Spanje erkende in 1648 de Republiek als zelfstandige staat.": "1648 is het einde van de oorlog, geen oorzaak.",
"In 1602 richtten kooplieden de Verenigde Oost-Indische Compagnie op.": "De VOC werd pas in 1602 opgericht."
},
"In de 19e eeuw kwamen er steeds meer fabrieken met stoommachines.|Wat was daarvan een gevolg?|Veel mensen trokken van het platteland naar de stad om in fabrieken te werken.": {
"Kinderarbeid verdween meteen, want kinderen gingen naar school.": "Kinderen bleven nog lang in fabrieken werken; het kinderwetje kwam pas in 1874.",
"De steden werden kleiner, omdat fabrieken op het platteland stonden.": "De steden groeiden juist, omdat de fabrieken daar stonden.",
"Het aantal boeren nam toe, omdat fabrieken veel voedsel nodig hadden.": "Het aantal boeren nam juist af; veel plattelanders gingen naar de stad."
},
"Rond 1900 bouwden Duitsland en Groot-Brittannië om het hardst aan hun oorlogsvloot. De Europese landen sloten bondgenootschappen en hadden ruzie over grenzen en koloniën.|Wat was de directe aanleiding van de Eerste Wereldoorlog, en dus geen diepere oorzaak?|De moord op kroonprins Frans Ferdinand in Sarajevo": {
"De wapenwedloop tussen de Europese grootmachten": "De wapenwedloop is een diepere oorzaak: die speelde al jaren.",
"De bondgenootschappen tussen de Europese landen": "De bondgenootschappen zijn een diepere oorzaak: daardoor raakten veel landen betrokken.",
"Het felle nationalisme in veel Europese landen": "Nationalisme is een diepere oorzaak, geen directe aanleiding."
},
"In 1929 stortte de beurs in New York in.|Wat was daarvan een gevolg in Nederland in de jaren dertig?|Veel mensen werden werkloos.": {
"Nederland werd rijker dan ooit.": "Nederland werd juist armer.",
"Nederland kreeg nieuwe koloniën.": "Er kwamen geen nieuwe koloniën bij.",
"De slavernij werd afgeschaft.": "De slavernij was al in 1863 afgeschaft."
},
"Rond 1450 werd in Europa de boekdrukkunst uitgevonden.|Welk gevolg had dat voor de Reformatie?|De ideeën van Luther konden zich snel verspreiden.": {
"De paus kreeg meer macht.": "De paus verloor juist macht door de Reformatie.",
"Er werden minder boeken gelezen.": "Er werden juist veel meer boeken gelezen, omdat ze goedkoper werden.",
"De Bijbel mocht alleen nog in het Latijn verschijnen.": "Luther vertaalde de Bijbel juist in het Duits."
},
"Een foto uit 1870 toont kinderen van een jaar of tien aan het werk in een Nederlandse textielfabriek.|Welke uitspraak beschrijft een verandering tussen de 19e eeuw en nu in Nederland?|Kinderen moeten nu naar school in plaats van in een fabriek te werken.": {
"Nederland had in de 19e eeuw en nu een koning als staatshoofd.": "Een koning toen en nu is juist iets wat gelijk bleef.",
"Nederland lag toen en nu aan de Noordzee en had havens.": "De ligging aan zee bleef gelijk.",
"De meeste mensen spraken toen en nu Nederlands thuis.": "De taal thuis bleef gelijk."
},
"Een historicus vergelijkt de Republiek in de 17e eeuw met Nederland nu. Hij zoekt naar dingen die al die tijd hetzelfde zijn gebleven.|Welke uitspraak past bij wat hij zoekt?|Handel over zee is voor Nederland nog steeds belangrijk.": {
"Nederland is nu een koninkrijk en geen republiek.": "Dit is een verandering, geen continuïteit.",
"Vrouwen hebben nu kiesrecht.": "Kiesrecht voor vrouwen is een verandering; in de 17e eeuw hadden zij dat niet.",
"De VOC bestaat niet meer.": "Dat de VOC er niet meer is, is juist een verandering."
},
"Archeologen graven twee plekken op. Op plek 1 vinden ze paalgaten van grote huizen en verkoold graan. Op plek 2 vinden ze alleen stukjes vuursteen en de resten van een kampvuur.|Wat is het belangrijkste verschil tussen de boeren van plek 1 en de jagers-verzamelaars van plek 2?|Boeren woonden op een vaste plek.": {
"Jagers gebruikten geen werktuigen.": "Jagers gebruikten wel werktuigen van steen, bot en hout.",
"Boeren aten geen vlees.": "Boeren hielden juist vee en aten vlees."
},
"Een historicus zegt: “Na 1945 veranderde de positie van vrouwen in Nederland sterk.”|Welk voorbeeld past daarbij?|In 1957 werden getrouwde vrouwen handelingsbekwaam.": {
"In 1919 kregen vrouwen in Nederland actief kiesrecht.": "1919 ligt vóór 1945; het voorbeeld moet na 1945 zijn.",
"In 1878 werd Aletta Jacobs de eerste vrouwelijke arts.": "1878 ligt ver vóór 1945.",
"In 1917 kregen vrouwen in Nederland passief kiesrecht.": "1917 ligt ook vóór 1945."
},
"Sommige veranderingen gaan heel langzaam, zoals het verdwijnen van de meeste boerenbedrijven. Andere veranderingen gebeuren bijna van de ene op de andere dag.|Welke ontwikkeling is een voorbeeld van zo’n snelle verandering?|De invoering van de euro als munt in 2002": {
"De langzame groei van steden in de middeleeuwen": "Groei van steden in de middeleeuwen ging heel langzaam.",
"De opkomst van de landbouw in Europa": "De landbouw kwam heel langzaam op.",
"De verspreiding van het christendom in Europa": "Het christendom verspreidde zich in eeuwen."
},
"Archeologen vinden vaak kampplaatsen uit de oude steentijd met stukjes vuursteen en botten van wild, maar zonder resten van vaste huizen.|Waarom trokken de mensen van zulke kampen steeds verder?|Ze volgden het wild en zochten nieuwe plekken met eetbare planten.": {
"Ze werden steeds door andere groepen van hun land verdreven.": "Het ging om voedsel, niet om verdrijving.",
"Ze zochten plekken om handel te drijven met boeren.": "Er waren nog geen boeren om mee te handelen.",
"Hun akkers waren uitgeput en gaven geen oogst meer.": "Jagers-verzamelaars hadden geen akkers."
},
"|Wat noemen we de agrarische revolutie?|De overgang van jagen en verzamelen naar landbouw en veeteelt": {
"De overgang van handwerk naar werken in grote fabrieken": "Dat is de industriële revolutie.",
"De invoering van machines en kunstmest op de boerderij": "Dat is een veel latere modernisering van de landbouw.",
"De ontdekking van vuur om eten mee te bereiden": "Vuur kenden mensen al lang vóór de landbouw."
},
"Rond 5300 v.C. begonnen de eerste boeren in Zuid-Limburg graan te verbouwen en vee te houden.|Welk gevolg had deze overgang naar landbouw?|Mensen gingen op een vaste plek wonen en er ontstonden dorpen.": {
"Mensen gingen in grotere groepen op groot wild jagen.": "Boeren jaagden juist minder.",
"Mensen trokken voortaan vaker rond, op zoek naar akkers.": "Boeren gingen juist minder rondtrekken.",
"Mensen hoefden geen werktuigen meer te gebruiken.": "Boeren gebruikten juist nieuwe werktuigen, zoals sikkels."
},
"|Waarom kon de bevolking groeien nadat de landbouw was ontstaan?|Boeren konden een voorraad voedsel aanleggen.": {
"Er kwamen geneesmiddelen, zodat er geen ziekten meer waren.": "Echte geneesmiddelen kwamen pas duizenden jaren later.",
"Mensen gingen weer jagen, zodat er meer vlees was.": "Na het ontstaan van de landbouw gingen mensen juist minder jagen.",
"Het klimaat werd veel warmer, zodat mensen minder ziek werden.": "Het ging om meer voedsel en voorraad, niet om een warmer klimaat."
},
"|Wie bouwden de hunebedden in Drenthe?|De eerste boeren in dit gebied": {
"Jagers-verzamelaars": "Jagers-verzamelaars trokken rond en bouwden geen grote graven.",
"De Romeinen": "De Romeinen kwamen pas duizenden jaren later.",
"Ridders in de middeleeuwen": "Ridders leefden pas in de middeleeuwen."
},
"Archeologen vinden op één plek resten van huizen, potten en verkoolde graankorrels.|Wat kun je daaruit afleiden?|Hier woonden boeren op een vaste plek.": {
"Hier kwamen alleen rondtrekkende jagers langs.": "Rondtrekkende jagers bouwden geen vaste huizen en verbouwden geen graan.",
"Hier stond een Romeins legerkamp.": "Bij een legerkamp horen wapens en Romeinse spullen; dat staat hier niet.",
"Hier lag een middeleeuwse stad.": "Huizen en graan zeggen niets over een stad; het wijst op boeren."
},
"|Wat is een kenmerk van de Grieks-Romeinse cultuur?|Stenen tempels met zuilen en geschreven wetten": {
"Hunebedden van grote zwerfkeien als graf": "Hunebedden horen bij de eerste boeren.",
"Kleine boerendorpen zonder schrift of steden": "De Grieken en Romeinen hadden juist steden en schrift.",
"Kastelen met slotgrachten en ophaalbruggen": "Kastelen horen bij de middeleeuwen."
},
"|Wat namen de Romeinen over van de Grieken?|Bouwkunst, toneel, filosofie en verhalen over de goden": {
"Het christendom en de eerste christelijke kerken": "Het christendom ontstond pas later, in het Romeinse Rijk zelf.",
"Het leenstelsel en de horigheid": "Het leenstelsel hoort bij de middeleeuwen.",
"Het buskruit en het kompas": "Buskruit en kompas kwamen uit China, veel later."
},
"|Wat was de limes?|De noordgrens van het Romeinse Rijk, langs de Rijn": {
"Een Romeinse weg die van Rome naar het noorden liep": "De limes was een grens, geen weg naar Rome.",
"Een muur die de Romeinen rond de stad Rome bouwden": "De limes lag niet rond Rome, maar aan de rand van het rijk.",
"Een Germaanse burcht ten noorden van de Rijn": "De limes was Romeins, niet Germaans."
},
"Bij opgravingen van Germaanse nederzettingen ten noorden van de Rijn vinden archeologen Romeinse munten, aardewerk en sieraden.|Hoe kwamen deze Germanen in aanraking met de Romeinse cultuur?|Ze ruilden met de Romeinen en gebruikten Romeinse spullen.": {
"Ze namen het Latijn over en vergaten hun eigen taal.": "De Germanen bleven hun eigen taal spreken.",
"Ze werden allemaal Romeins burger en betaalden geen belasting.": "Germanen ten noorden van de Rijn woonden buiten het rijk en werden geen Romeins burger."
},
"|Welk voorbeeld laat zien dat de Romeinse cultuur nu nog invloed heeft?|Veel Nederlandse woorden komen uit het Latijn, zoals muur.": {
"Wij rekenen met de jaartelling van de oude Egyptenaren.": "Onze jaartelling komt van Christus’ geboorte, niet van de Egyptenaren.",
"Wij schrijven nog steeds met runen van de Germanen.": "Runen gebruiken we al eeuwen niet meer.",
"Wij gebruiken het Griekse alfabet in onze taal.": "Wij schrijven met het Latijnse alfabet, niet het Griekse."
},
"|Hoe veranderde de positie van het christendom in het Romeinse Rijk tussen ongeveer 100 en 400 n.C.?|Van een vervolgd geloof werd het de enige toegestane godsdienst.": {
"Van de enige toegestane godsdienst werd het een verboden geloof.": "Het ging juist van verboden naar toegestaan.",
"Het bleef de hele periode verboden, tot het rijk viel.": "Het bleef niet verboden; in 313 kwam vrijheid.",
"Het was vanaf het begin de godsdienst van de keizer.": "In het begin werden christenen juist vervolgd."
},
"In 313 werd in Milaan afgesproken dat christenen voortaan vrij hun geloof mochten belijden.|Welke keizer gaf de christenen deze vrijheid?|Constantijn": {
"Augustus": "Augustus leefde ruim driehonderd jaar eerder.",
"Nero": "Nero vervolgde de christenen juist.",
"Caligula": "Caligula leefde in de 1e eeuw en gaf geen vrijheid."
},
"|Wie was Willibrord?|Een Engelse monnik die de Friezen wilde bekeren": {
"Een Frankische koning die door de paus tot keizer werd gekroond": "Dat was Karel de Grote.",
"Een Friese koning die lang vocht tegen de Franken": "Willibrord was geen Fries, maar een monnik uit Engeland.",
"Een ridder die een kruistocht naar Jeruzalem leidde": "Willibrord leefde lang vóór de kruistochten."
},
"|Hoe verspreidde het christendom zich na 500 in Europa?|Geestelijken bekeerden vorsten, en het volk volgde vaak hun vorst.": {
"De boekdrukkunst maakte de Bijbel voor iedereen beschikbaar.": "De boekdrukkunst kwam pas rond 1450.",
"De Romeinse keizer dwong alle volken om christen te worden.": "Na 476 was er in het westen lang geen Romeinse keizer. Ook later dwong geen keizer álle volken; meestal lieten geestelijken eerst de vorst dopen.",
"Arabische handelaren brachten het geloof mee naar het noorden.": "Arabische handelaren brachten de islam, niet het christendom."
},
"|Wie wordt gezien als de stichter van de islam?|De profeet Mohammed": {
"Keizer Constantijn": "Constantijn was een Romeinse keizer en christen.",
"Karel de Grote": "Karel de Grote was een christelijke koning.",
"Willibrord": "Willibrord was een christelijke monnik."
},
"|Waar en wanneer ontstond de islam?|Op het Arabisch Schiereiland, in de 7e eeuw": {
"In Rome, in de 1e eeuw na Christus": "In de 1e eeuw ontstond het christendom, in Judea; de islam ontstond pas in de 7e eeuw op het Arabisch Schiereiland.",
"In Spanje, in de 10e eeuw na Christus": "De islam ontstond eerder, op het Arabisch Schiereiland; in 711 kwam hij naar Spanje.",
"In Perzië, in de 3e eeuw voor Christus": "De islam ontstond pas in de 7e eeuw na Christus."
},
"|Hoe verspreidde de islam zich in de eerste honderd jaar na Mohammed?|Door veroveringen van Arabische legers": {
"Doordat Karel de Grote zich tot de islam bekeerde": "Karel de Grote was christen.",
"Door kruistochten van ridders uit West-Europa": "Kruistochten waren christelijk en kwamen later.",
"Door ontdekkingsreizen over de Atlantische Oceaan": "Over de Atlantische Oceaan werd pas na 1492 gevaren."
},
"|Wat is het hofstelsel?|Landbouw op het domein van een heer, met horige boeren": {
"Handel tussen steden die samenwerkten in een verbond": "Een verbond van handelssteden is de Hanze.",
"Een rechtbank aan het hof van de koning of keizer": "Een rechtbank is geen landbouwstelsel.",
"Een stelsel waarin boeren hun belasting alleen in geld betaalden": "In het hofstelsel betaalden boeren vooral met werk en producten."
},
"|Wat is het leenstelsel?|Een koning gaf land aan edelen in ruil voor trouw en steun.": {
"Boeren leenden geld van rijke kooplieden in de stad.": "Geld lenen bij kooplieden is geen leenstelsel.",
"Steden leenden schepen en soldaten uit aan de koning.": "Steden leenden geen soldaten uit.",
"De koning leende land van de paus en betaalde daarvoor huur.": "De koning leende geen land van de paus."
},
"Een boer in de 9e eeuw moest elke week drie dagen op het land van zijn heer werken. Zonder toestemming mocht hij niet verhuizen of trouwen.|Wat betekende het dat zo’n boer horig was?|Hij was gebonden aan de grond van zijn heer.": {
"Hij was een slaaf die door zijn heer verkocht kon worden.": "Een horige mocht niet verkocht worden, een slaaf wel.",
"Hij was vrij en bezat zelf het land dat hij bewerkte.": "Een horige bezat het land niet.",
"Hij was soldaat en moest voor de koning gaan vechten.": "Een horige werkte op het land, niet als soldaat."
},
"Het rijk van Karel de Grote liep rond 800 van de Noordzee tot in Italië. Er was weinig geld in omloop en er waren nauwelijks goede wegen.|Waarom gebruikte Karel de Grote het leenstelsel?|Zijn rijk was groot en hij kon edelen alleen met land belonen.": {
"Hij wilde de horige boeren vrijlaten en eigen land geven.": "Horigen bleven horig; het leenstelsel gaf land aan edelen.",
"Hij wilde zo de handel met de islamitische wereld stoppen.": "Het leenstelsel had niets met handel met de islamitische wereld te maken.",
"De paus verplichtte hem daartoe bij zijn kroning in 800.": "De paus kroonde Karel, maar verplichtte hem niet tot het leenstelsel."
},
"Rond het jaar 1000 kwamen er betere ploegen en werd er meer land ontgonnen. Langs rivieren als de IJssel groeiden plaatsen als Deventer en Zutphen.|Waarom ontstonden er vanaf de 11e eeuw weer meer steden?|De landbouw leverde meer op, de bevolking groeide en de handel nam toe.": {
"De Romeinen kwamen terug en bouwden de oude steden weer op.": "De Romeinen kwamen niet terug; hun rijk was al eeuwen voorbij.",
"Door de boekdrukkunst konden kooplieden beter rekenen.": "De boekdrukkunst kwam pas rond 1450.",
"De pest maakte het platteland leeg, zodat bijna iedereen naar de stad trok.": "De grote pest was in 1347–1351, later dan de 11e eeuw."
},
"|Wat was de Hanze?|Een verbond van handelssteden rond Noordzee en Oostzee": {
"Een Duits koningshuis dat over de Oostzeelanden regeerde": "De Hanze was geen koningshuis.",
"Een kloosterorde van monniken die handel dreven": "De Hanze was geen kloosterorde.",
"Een leger van ridders dat de handelsroutes bewaakte": "De Hanze was een verbond van steden, geen leger."
},
"|Welke Nederlandse stad was lid van de Hanze?|Deventer": {
"Rotterdam": "Rotterdam was nog klein en geen lid van de Hanze.",
"Den Haag": "Den Haag had geen stadsrechten en was geen Hanzestad.",
"Eindhoven": "Eindhoven was geen Hanzestad."
},
"|Wat waren stadsrechten?|Rechten zoals een eigen bestuur, rechtspraak en een muur": {
"Rechten van boeren om hun eigen land te bezitten": "Stadsrechten gingen over de stad, niet over boeren.",
"Regels van de kerk voor het leven in de stad": "Stadsrechten waren rechten van de stad zelf, geen regels van de kerk voor het dagelijks leven.",
"Rechten van de koning om in de stad zelf belasting te heffen": "De rechten waren juist voor de stad zelf."
},
"In de 13e eeuw gaven de graven van Holland stadsrechten aan plaatsen als Alkmaar, Delft en Leiden.|Waarom gaf een heer zoals een graaf stadsrechten aan een stad?|In ruil kreeg hij geld en steun van de rijke burgers.": {
"De paus dwong hem daartoe.": "De paus had niets te maken met stadsrechten van een graaf.",
"Hij wilde de handel in zijn gebied juist zoveel mogelijk tegengaan.": "De graaf wilde de handel juist bevorderen.",
"Het kostte hem niets en leverde ook niets op.": "Het leverde de graaf geld en steun op."
},
"|Wat bedoelde men met de middeleeuwse uitdrukking “stadslucht maakt vrij”?|Een horige die lang genoeg in de stad woonde, werd vrij.": {
"In de stad was de lucht schoner dan op het platteland.": "Het gaat niet over schone lucht, maar over vrijheid van de heer.",
"Wie in de stad woonde, hoefde nooit belasting te betalen.": "Burgers betaalden wel belasting aan de stad.",
"In de stad mocht iedereen zelf zijn heer kiezen.": "Een vrije burger had geen heer meer om te kiezen."
},
"|Hoe maakten de Bourgondische hertogen van hun gebieden in de Nederlanden meer één geheel?|Ze voerden centraal bestuur in, zoals de Staten-Generaal.": {
"Ze gaven elke stad en elk gewest volledige vrijheid.": "Ze maakten juist meer centraal bestuur.",
"Ze schaften de belastingen af om de steden te winnen.": "Ze voerden juist nieuwe belastingen in.",
"Ze lieten elk gewest een eigen vorst kiezen.": "Er kwam juist één vorst voor alle gewesten."
},
"|Wat bedoelen we met centralisatie?|De macht komt meer bij één centraal bestuur te liggen.": {
"Steden krijgen meer zelfstandigheid.": "Meer zelfstandigheid voor steden is juist het tegendeel.",
"De macht wordt verdeeld over veel kleine heren en steden.": "Verdeling over kleine heren is het tegendeel.",
"De kerk neemt het bestuur over.": "Het gaat om de staat, niet om de kerk."
},
"Peper, kaneel en nootmuskaat kwamen in de 15e eeuw via Arabische en Italiaanse handelaren naar Europa. Ze waren daardoor heel duur.|Wat was daarom een belangrijke reden voor Portugal en Spanje om ontdekkingsreizen te maken?|Ze zochten een zeeroute naar Azië om specerijen te halen.": {
"Ze wilden de handel van de Hanze op de Oostzee overnemen.": "De Hanze handelde op de Oostzee; Portugal zocht een route naar Azië.",
"Ze vluchtten voor de oorlogen rond de Reformatie.": "De reizen begonnen vóór de oorlogen rond de Reformatie.",
"Ze zochten olie en steenkool voor hun werkplaatsen.": "Olie en steenkool waren toen nog niet belangrijk."
},
"|Wat maakte de ontdekkingsreizen technisch mogelijk?|Betere schepen, het kompas en het astrolabium": {
"De stoommachine, waarmee schepen sneller voeren": "De stoommachine kwam pas in de 18e eeuw.",
"De telegraaf, waarmee schepen berichten stuurden": "Telegraferen kon pas in de 19e eeuw.",
"Het vliegtuig, waarmee de kust werd verkend": "Het vliegtuig bestond nog lang niet."
},
"|Welke kritiek had Maarten Luther op de katholieke kerk?|Hij vond dat je vergeving van zonden niet kon kopen met aflaten.": {
"Hij vond dat de paus nog meer macht over alle vorsten moest krijgen.": "Luther wilde de paus juist minder macht geven.",
"Hij wilde dat de Bijbel alleen in het Latijn gelezen werd.": "Luther vertaalde de Bijbel juist in het Duits.",
"Hij vond dat monniken meer kloosters moesten bouwen.": "Luther vond kloosters juist niet nodig."
},
"|Wat was een gevolg van de Reformatie?|De kerk splitste zich in katholieken en protestanten.": {
"Iedereen in Europa werd binnen enkele jaren protestant.": "Niet iedereen werd protestant; veel landen bleven katholiek.",
"De paus kreeg juist meer macht in Noord-Europa.": "De paus verloor juist macht in Noord-Europa.",
"Het christendom werd in grote delen van Europa verboden.": "Het christendom werd niet verboden."
},
"|Wat gebeurde er tijdens de Beeldenstorm van 1566?|Protestanten vernielden beelden en schilderijen in katholieke kerken.": {
"Katholieken vernielden protestantse kerken en boeken.": "Het waren juist protestanten die katholieke kerken vernielden.",
"Spaanse soldaten staken de stad Amsterdam in brand.": "Amsterdam werd niet door Spaanse soldaten in brand gestoken.",
"Kunstenaars staakten omdat ze geen beelden meer mochten maken.": "Kunstenaars staakten niet."
},
"|Waarom kwamen de Nederlanden in opstand tegen Filips II?|Om geloofsvervolging, hogere belastingen en minder eigen rechten": {
"Omdat Filips de handel van de Hollandse steden met Azië en Afrika verbood": "In 1566 handelden Hollandse steden nog niet zelf met Azië of Afrika. Die handel begon pas rond 1595.",
"Omdat Filips zelf protestant werd en de kerk veranderde": "Filips bleef katholiek.",
"Omdat Filips de slavernij in de Nederlanden afschafte": "Er was toen geen slavernij in de Nederlanden om af te schaffen."
},
"|Wat was het Plakkaat van Verlatinghe uit 1581?|Een verklaring dat de gewesten Filips II afzetten als vorst": {
"Een vredesverdrag tussen de opstandige gewesten en Spanje": "Er kwam geen vrede; de oorlog ging door tot 1648.",
"Een wet die alle handel met Spanje en Portugal verbood": "Het was geen handelsverbod.",
"De oprichtingsakte van de Verenigde Oost-Indische Compagnie": "De VOC werd pas in 1602 opgericht."
},
"|In welk jaar erkende Spanje de Republiek der Zeven Verenigde Nederlanden als onafhankelijke staat?|1648, bij de Vrede van Münster": {
"1568, bij de Slag bij Heiligerlee": "Heiligerlee in 1568 was het begin van de oorlog.",
"1581, bij het Plakkaat van Verlatinghe": "In 1581 zwoeren de gewesten Filips af; Spanje erkende dat niet.",
"1609, bij het begin van het Twaalfjarig Bestand": "In 1609 begon een bestand, nog geen erkenning."
},
"In 1584 werd Willem van Oranje in Delft vermoord. Hij ligt begraven in de Nieuwe Kerk daar.|Waarom wordt hij de Vader des Vaderlands genoemd?|Hij leidde de Opstand tegen Spanje.": {
"Hij was de eerste koning van Nederland.": "Willem I werd in 1815 de eerste koning der Nederlanden, niet Willem van Oranje.",
"Hij schreef de Grondwet.": "De Grondwet kwam pas in 1814–1815.",
"Hij richtte de VOC op.": "De VOC werd opgericht door kooplieden, na zijn dood."
},
"Rond 1600 voeren schepen van verschillende Nederlandse compagnieën naar Azië. Ze kochten daar tegen elkaar op, waardoor de inkoop duurder werd.|Waarom werd in 1602 de VOC opgericht?|Om samen op Azië te handelen en concurrentie te voorkomen": {
"Om de handel in tot slaaf gemaakte mensen samen te organiseren": "De VOC werd opgericht voor de specerijenhandel. Ze handelde ook in tot slaaf gemaakte mensen, maar dat was niet de reden van de oprichting.",
"Om met een eigen vloot oorlog te voeren tegen Engeland": "De VOC was opgericht voor handel, niet voor oorlog met Engeland.",
"Om koloniën en plantages in Noord-Amerika te stichten": "Noord-Amerika was voor de WIC."
},
"|Wat is handelskapitalisme?|Kooplieden investeren in handel om winst te maken.": {
"De staat bezit alle bedrijven en verdeelt de winst.": "Als de staat alles bezit, is het geen kapitalisme.",
"Boeren ruilen hun goederen op de markt zonder geld.": "Ruilen zonder geld is ruilhandel.",
"Arbeiders bezitten samen de fabrieken waarin ze werken.": "Arbeiders die samen bezitten, past bij het socialisme."
},
"In 1602 kon iedereen in de Republiek geld inleggen in de nieuwe VOC, ook een dienstmeid of een schipper.|Hoe kon zo iemand meedelen in de winst van de VOC?|Door aandelen te kopen": {
"Door lid te worden van de adel": "Lid worden van de adel kon je niet zomaar; dat had niets met de VOC te maken.",
"Door in Azië te gaan wonen": "Je hoefde niet in Azië te wonen om aandelen te hebben.",
"Door voor de stadhouder te werken": "Voor de stadhouder werken leverde geen winst van de VOC op."
},
"|Wie bestuurden de steden in de Republiek?|Regenten uit rijke burgerfamilies": {
"Een koning uit het huis Oranje": "De Republiek had geen koning.",
"Bisschoppen van de katholieke kerk": "Bisschoppen hadden in de protestantse Republiek geen macht.",
"Door alle inwoners gekozen arbeiders": "Gewone mensen mochten niet kiezen."
},
"|Waarin was de Republiek in de 17e eeuw anders dan de meeste andere Europese landen?|Er was geen koning; regenten en gewesten hadden de macht.": {
"Er was een absolute vorst die zelf alle macht in handen had.": "Een absolute vorst past bij Frankrijk, niet bij de Republiek.",
"Alle volwassen inwoners hadden stemrecht.": "Gewone mensen hadden geen stemrecht.",
"De gereformeerde kerk bestuurde het land.": "De kerk bestuurde het land niet."
},
"In 1672 vielen Frankrijk, Engeland en twee Duitse bisdommen de Republiek aan. De Staten benoemden de jonge Willem III tot stadhouder.|Wat was de rol van de stadhouder in de Republiek?|Hij leidde het leger, maar was in dienst van de Staten.": {
"Hij was de koning en had de hoogste macht.": "De Republiek had geen koning; de Staten hadden de hoogste macht.",
"Hij was het hoofd van de gereformeerde kerk.": "De stadhouder was geen kerkhoofd.",
"Hij bestuurde alle steden van zijn gewest alleen.": "De steden werden bestuurd door hun eigen regenten."
},
"|Welk voorbeeld past bij de stedelijke cultuur van de 17e eeuw in de Republiek?|Rijke burgers lieten schilderijen maken van hun familie en hun stad.": {
"Ridders hielden toernooien op de binnenplaats van hun kasteel.": "Ridders en toernooien horen bij de middeleeuwen.",
"Monniken schreven in kloosters alle boeken met de hand over.": "Boeken overschrijven in kloosters hoort bij de middeleeuwen, vóór de boekdrukkunst.",
"Arbeiders werkten in grote fabrieken met stoommachines.": "Fabrieken met stoommachines horen bij de 19e eeuw."
},
"De Franse koning Lodewijk XIV (1643-1715) riep nooit een volksvertegenwoordiging bijeen en hoefde aan niemand verantwoording af te leggen.|Wat is absolutisme, de staatsvorm waar dit bij past?|Een vorst heeft alle macht, zonder controle.": {
"Het volk kiest zelf de regering en het parlement.": "Als het volk kiest, is het een democratie.",
"De macht ligt bij de steden en hun burgers.": "Macht bij de steden past bij de Republiek.",
"De paus bestuurt het land via de bisschoppen.": "Bestuur door de paus is geen absolutisme van een vorst."
},
"|Welke vorst is een bekend voorbeeld van absolutisme?|Lodewijk XIV": {
"Willem van Oranje": "Willem van Oranje leidde de Opstand en was geen absolute vorst.",
"Johan de Witt": "Johan de Witt was raadpensionaris van Holland.",
"Michiel de Ruyter": "Michiel de Ruyter was admiraal."
},
"|Hoe liet Lodewijk XIV zijn macht zien?|Hij liet Versailles bouwen en hield de edelen dicht bij zich.": {
"Hij liet het parlement elk jaar opnieuw kiezen door het volk.": "Lodewijk XIV liet zich niet kiezen; hij was absoluut vorst.",
"Hij gaf de steden veel vrijheid om zichzelf te besturen.": "Hij nam de steden juist macht af.",
"Hij liet zich door de Staten-Generaal benoemen tot stadhouder.": "De Staten-Generaal en de stadhouder horen bij de Republiek, niet bij Frankrijk."
},
"Schepen van de WIC voeren uit Vlissingen en Amsterdam met wapens, stoffen en drank naar West-Afrika.|Wat was de driehoekshandel?|Goederen naar Afrika, tot slaaf gemaakte mensen naar Amerika, suiker naar Europa": {
"Handel tussen Amsterdam, Rotterdam en Middelburg en de steden aan de Oostzee": "Handel met de Oostzee heet de moedernegotie.",
"Handel van de VOC, de WIC en de Hanze samen op Azië": "De Hanze bestond toen al bijna niet meer.",
"Handel in specerijen tussen Azië, Afrika en Australië": "De driehoek liep over de Atlantische Oceaan, niet langs Azië."
},
"|Waarom werden tot slaaf gemaakte Afrikanen naar Amerika gebracht?|Om te werken op plantages, bijvoorbeeld in Suriname": {
"Om in fabrieken in Europa te werken": "In Europese fabrieken werkten Europeanen.",
"Om als soldaat in Europese oorlogen te vechten": "Ze werden niet als soldaat naar Europa gebracht.",
"Om in Amerika een eigen stad te stichten": "Ze werden gedwongen te werken, niet om steden te stichten."
},
"|Wat is abolitionisme?|De beweging die de slavernij wilde afschaffen": {
"De beweging die kiesrecht voor vrouwen wilde invoeren": "Vrouwenkiesrecht is de vrouwenbeweging.",
"Het streven naar absolute macht": "Absolute macht is absolutisme.",
"De handel in tot slaaf gemaakte mensen": "Abolitionisme was juist tegen de slavenhandel."
},
"In 1789 verscheen in Engeland het boek van Olaudah Equiano, een man die als kind tot slaaf was gemaakt. Hij beschreef de wreedheid van de slavernij en vroeg om afschaffing.|Welk motief speelde mee bij de afschaffing van de slavernij?|Het idee dat alle mensen gelijkwaardig zijn, uit de Verlichting en het christendom": {
"Op de plantages kwamen machines, dus er waren geen arbeiders meer nodig.": "Er kwamen geen machines die de arbeid op de plantages overnamen.",
"Tot slaaf gemaakte mensen kostten de plantagehouders niets.": "Tot slaaf gemaakte mensen kostten juist veel geld."
},
"|In welk jaar schafte Nederland de slavernij in Suriname en op de Antillen af?|1863": {
"1795": "In 1795 kwam de Bataafse Republiek.",
"1813": "In 1813 werd Nederland weer onafhankelijk.",
"1917": "In 1917 kwam algemeen mannenkiesrecht."
},
"|Wat vonden denkers van de Verlichting?|Gebruik je verstand, verdeel de macht en iedereen heeft rechten.": {
"De koning heeft zijn macht van God en mag alles beslissen.": "Macht van God past bij het absolutisme.",
"Je moet in alles doen wat de kerk en de paus zeggen.": "De Verlichting wilde juist zelf nadenken, niet blind de kerk volgen.",
"Alleen de adel mag nadenken en beslissen over politiek.": "De Verlichting vond dat iedereen rechten heeft."
},
"|Welke denker bedacht de scheiding der machten (trias politica)?|Montesquieu": {
"Lodewijk XIV": "Lodewijk XIV wilde juist alle macht zelf.",
"Maarten Luther": "Luther ging over het geloof.",
"Karl Marx": "Marx leefde in de 19e eeuw en ging over arbeiders."
},
"|Wat was een gevolg van de Franse Revolutie van 1789?|De rechten van de mens werden vastgelegd en de koning verloor macht.": {
"Frankrijk kreeg een absolute koning met meer macht dan ooit.": "De koning verloor juist macht en werd later onthoofd.",
"De slavernij werd voorgoed in heel Europa afgeschaft.": "De slavernij werd niet in heel Europa afgeschaft.",
"Frankrijk werd een protestants land met een staatskerk.": "Frankrijk werd geen protestants land."
},
"Rond 1780 verschenen in de Republiek pamfletten tegen stadhouder Willem V. Burgers vormden gewapende vrijkorpsen.|Wat wilden deze patriotten?|Meer invloed voor burgers, minder macht voor de stadhouder": {
"Een sterkere stadhouder met de macht van een koning": "De patriotten wilden juist minder macht voor de stadhouder.",
"Weer onder Spaans bestuur, zoals vóór de Opstand": "Ze wilden niet terug naar Spanje.",
"Het opheffen van de VOC en de WIC": "De VOC was niet hun doel."
},
"|Wat gebeurde er in 1795 in Nederland?|De Bataafse Republiek werd uitgeroepen en de stadhouder vluchtte.": {
"Nederland werd een koninkrijk met Willem I als koning.": "Willem I werd pas in 1815 koning.",
"De Vrede van Münster maakte een einde aan de oorlog.": "De Vrede van Münster was in 1648.",
"De slavernij werd in alle Nederlandse koloniën meteen afgeschaft.": "De slavernij werd pas in 1860 (Indië) en 1863 (Suriname en de Antillen) afgeschaft."
},
"|Wat regelde de Grondwet van 1848?|De ministers werden verantwoordelijk, niet de koning.": {
"Alle mannen en vrouwen kregen kiesrecht voor de Kamer.": "Algemeen kiesrecht kwam pas in 1917 en 1919.",
"De koning kreeg weer meer macht over de wetten.": "De koning kreeg juist minder macht.",
"De Eerste Kamer werd afgeschaft.": "De Eerste Kamer bleef bestaan."
},
"|Wie schreef de grondwetsherziening van 1848?|Thorbecke": {
"Willem I": "Willem I was koning tot 1840.",
"Aletta Jacobs": "Aletta Jacobs streed later voor vrouwenrechten.",
"Multatuli": "Multatuli was schrijver."
},
"|Wat is een parlementair stelsel?|Een stelsel waarin de regering het vertrouwen van het parlement nodig heeft": {
"Een stelsel waarin de koning alleen en zonder parlement de wetten maakt": "Dat is absolutisme.",
"Een stelsel waarin het volk geen vertegenwoordigers kiest": "In een parlementair stelsel kiest het volk juist vertegenwoordigers.",
"Een stelsel waarin de kerk en de adel regeren": "Bestuur door kerk en adel is geen parlementair stelsel."
},
"|Waardoor kreeg de burgerij in de 19e eeuw steeds meer politieke invloed?|Het kiesrecht werd uitgebreid en de koning kreeg minder macht.": {
"De adel kreeg steeds meer zetels in het parlement.": "De adel verloor juist invloed.",
"De stadhouder kwam terug en deelde de macht.": "Na 1813 was er geen stadhouder meer, maar een koning.",
"Er kwamen minder verkiezingen en steeds meer koninklijke besluiten.": "Juist meer mensen mochten stemmen, en de macht van de koning werd kleiner."
},
"|Welke uitvinding was het belangrijkst voor de industriële revolutie?|De stoommachine": {
"De boekdrukkunst": "De boekdrukkunst kwam rond 1450.",
"Het kompas": "Het kompas was al lang bekend.",
"De computer": "De computer kwam pas in de 20e eeuw."
},
"|In welk jaar reed de eerste trein in Nederland, tussen Amsterdam en Haarlem?|1839": {
"1789": "In 1789 waren er nog geen treinen.",
"1869": "In 1869 reden er al dertig jaar treinen.",
"1900": "In 1900 was er al een groot spoornet."
},
"In de arbeidsenquête van 1887 vertelden arbeiders aan Kamerleden over werkdagen van twaalf uur of meer en over hun kleine, vochtige woningen.|Welke beschrijving past bij de leefomstandigheden van veel fabrieksarbeiders rond 1885?|Lange werkdagen, lage lonen en slechte woningen": {
"Korte werkdagen en een vrije zaterdag": "Werkdagen waren juist lang.",
"Gratis zorg voor iedereen en een pensioen van de staat": "Er was nog geen gratis zorg of staatspensioen."
},
"Samuel van Houten, lid van de Tweede Kamer, vond dat jonge kinderen niet in fabrieken hoorden. In 1874 werd zijn wetsvoorstel aangenomen.|Wat regelde dit Kinderwetje?|Kinderen onder de 12 jaar mochten niet meer in fabrieken werken.": {
"Alle kinderen moesten tot hun zestiende naar de middelbare school.": "Er kwam geen plicht om naar de middelbare school te gaan.",
"Kinderen kregen kiesrecht.": "Kinderen kregen geen kiesrecht.",
"Alle kinderarbeid, ook op de boerderij, werd verboden.": "Werk op de boerderij bleef toegestaan."
},
"In 1900 nam de Tweede Kamer met één stem verschil een wet aan die schoolgaan verplicht maakte voor kinderen van 6 tot 12 jaar.|Wanneer ging de leerplicht in?|1901": {
"1848": "In 1848 kwam de nieuwe grondwet van Thorbecke.",
"1874": "In 1874 kwam het kinderwetje van Van Houten.",
"1945": "In 1945 eindigde de Tweede Wereldoorlog."
},
"|Waarvoor zette Aletta Jacobs zich in?|Voor de rechten van vrouwen, zoals vrouwenkiesrecht": {
"Voor de afschaffing van de monarchie in Nederland": "Jacobs wilde de monarchie niet afschaffen.",
"Voor de aanleg van spoorwegen door heel het land": "Spoorwegen waren niet haar strijd.",
"Voor meer macht van de kerk in het onderwijs": "Ze wilde juist meer rechten voor vrouwen, niet voor de kerk."
},
"In 1894 richtten Pieter Jelles Troelstra en anderen de SDAP op, een partij voor arbeiders.|Wat is het verband tussen de industriële revolutie en de opkomst van het socialisme?|Slechte arbeidsomstandigheden leidden tot een beweging voor de rechten van arbeiders.": {
"Fabriekseigenaren begonnen het socialisme om meer winst te maken.": "De arbeiders begonnen het socialisme, niet de fabriekseigenaren.",
"Socialisten wilden alle stoommachines verbieden en weer met de hand werken.": "Socialisten wilden betere rechten, geen verbod op machines.",
"Het socialisme ontstond al in de middeleeuwen bij de gilden.": "Het socialisme ontstond in de 19e eeuw, door de industrialisatie."
},
"|Wat is modern imperialisme?|Het veroveren en besturen van grote delen van Afrika en Azië door Europese landen": {
"Handel drijven vanuit een paar forten aan de kust, zoals de VOC deed": "Handel vanuit forten aan de kust past bij de VOC, in de 17e eeuw.",
"Het streven van een vorst naar absolute macht": "Absolute macht is absolutisme.",
"De samenwerking tussen landen in Europa": "Samenwerking in Europa is geen imperialisme."
},
"|Waarom waren koloniën belangrijk voor industriële landen?|Ze leverden grondstoffen en waren afzetmarkten voor producten.": {
"Ze leverden vooral arbeiders voor de Europese fabrieken.": "De koloniën leverden vooral grondstoffen, geen arbeiders voor Europese fabrieken.",
"Ze leverden niets op en kostten alleen maar geld.": "De koloniën leverden de industriële landen juist veel op.",
"Ze waren vooral bedoeld als vakantiegebied.": "Koloniën waren geen vakantiegebied; het ging om grondstoffen en handel."
},
"|Wat liet Multatuli zien in zijn boek Max Havelaar uit 1860?|Hoe de bevolking van Java werd uitgebuit": {
"Hoe goed het leven in Indië was voor iedereen": "Het boek laat juist het lijden zien.",
"Hoe de VOC in 1602 werd opgericht": "De VOC was in 1860 al lang opgeheven.",
"Hoe Nederland Indië in 1949 verloor": "1949 is lang na het boek."
},
"In 1884 en 1885 spraken Europese landen op een conferentie in Berlijn af hoe ze Afrika onder elkaar zouden verdelen.|Welke rol speelde nationalisme bij dit moderne imperialisme?|Landen wilden hun macht tonen met zoveel mogelijk koloniën.": {
"Landen wilden hun koloniën zo snel mogelijk vrijlaten.": "Nationalistische landen wilden juist zo veel mogelijk koloniën houden.",
"Nationalisme betekent dat landen nauw samenwerken.": "Nationalisme draait om het eigen land; landen gingen juist met elkaar wedijveren."
},
"|Wat was een gevolg van de wereldcrisis in de jaren dertig?|Massale werkloosheid en armoede": {
"Een grote economische groei": "Er was juist krimp.",
"De afschaffing van de monarchie in Nederland": "De monarchie bleef bestaan.",
"Meer handel tussen landen": "Landen gingen juist minder handelen."
},
"In 1928 kreeg de partij van Hitler bij de verkiezingen 2,6% van de stemmen. In juli 1932 was dat ruim 37%.|Hoe hielp de crisis van de jaren dertig Hitler aan de macht?|Werkloze en ontevreden Duitsers geloofden zijn beloftes.": {
"Hitler had de Eerste Wereldoorlog voor Duitsland gewonnen.": "Duitsland had de Eerste Wereldoorlog juist verloren.",
"De geallieerden benoemden Hitler na de oorlog.": "De geallieerden benoemden Hitler niet; hij kwam via verkiezingen en een benoeming door Hindenburg aan de macht.",
"Hitler pleegde in 1918 een geslaagde staatsgreep.": "Hitlers poging tot een staatsgreep in 1923 mislukte."
},
"|Wat is een kenmerk van het nationaalsocialisme?|Een sterke leider, rassenleer en haat tegen Joden": {
"Een democratie met vrije verkiezingen": "Het nationaalsocialisme schafte vrije verkiezingen af.",
"Gelijke rechten voor alle mensen": "Het nationaalsocialisme was tegen gelijke rechten.",
"Vrijheid van meningsuiting, van pers en van godsdienst": "Kranten en radio werden gecontroleerd."
},
"|In welk jaar kwam Hitler aan de macht in Duitsland?|1933": {
"1929": "In 1929 begon de crisis.",
"1939": "In 1939 begon de Tweede Wereldoorlog.",
"1945": "In 1945 eindigde de oorlog."
},
"|Wat waren de Neurenberger rassenwetten van 1935?|Wetten die Joden hun burgerrechten afnamen": {
"Wetten om de werkloosheid te bestrijden": "Het waren rassenwetten, geen werkgelegenheidswetten.",
"Wetten om nazi’s na de oorlog snel te straffen": "De wetten zijn van 1935, dus van vóór de oorlog. Na de oorlog volgden de processen van Neurenberg.",
"Wetten over de bouw van snelwegen": "Snelwegen hebben er niets mee te maken."
},
"Op 25 februari 1941 legden in Amsterdam duizenden mensen het werk neer. Trams reden niet meer en fabrieken lagen stil.|Wat was deze Februaristaking?|Een protest in Amsterdam tegen de razzia’s op Joden": {
"Een staking van boeren tegen hoge belastingen": "De staking was in Amsterdam, niet van boeren.",
"Een protest van vrouwen voor kiesrecht": "Vrouwen hadden al kiesrecht.",
"Een staking van arbeiders voor hogere lonen": "Het ging om de Jodenvervolging, niet om loon."
},
"|Wat is collaboratie?|Samenwerken met de vijand, zoals de NSB deed": {
"Verzet plegen tegen de Duitse bezetter": "Verzet is juist het tegendeel.",
"Onderduikers verbergen en eten geven": "Onderduikers helpen is verzet.",
"Vluchten naar Engeland om de geallieerden te helpen": "Vluchten naar Engeland om te helpen is geen collaboratie."
},
"Tijdens de Duitse bezetting (1940-1945) moesten Nederlanders steeds kiezen hoe ze met de bezetter omgingen.|Welk voorbeeld past bij aanpassing?|Gewoon doorwerken en de regels van de bezetter volgen": {
"Een verzetskrant maken en in de buurt verspreiden": "Een verzetskrant maken is verzet, geen aanpassing.",
"Lid worden van de NSB of de SS": "Lid worden van de NSB of de SS is collaboratie.",
"Joodse onderduikers in huis nemen": "Onderduikers helpen is verzet."
},
"Tijdens de Duitse bezetting moesten vanaf 1942 veel mensen onderduiken, zoals Joden en jongemannen die in Duitsland moesten gaan werken.|Welk voorbeeld past bij verzet?|Onderduikers aan voedselbonnen helpen": {
"Lid worden van de NSB": "Lid worden van de NSB is collaboratie.",
"Joodse buren aangeven bij de Duitse politie": "Joden aangeven is collaboratie, het tegenovergestelde van verzet.",
"Werken bij de Duitse politie": "Werken bij de Duitse politie is collaboratie."
},
"|Wanneer werd Nederland bevrijd?|Het zuiden in 1944, de rest in het voorjaar van 1945": {
"Het hele land in één keer, op 5 mei 1945": "Het zuiden werd al in 1944 bevrijd; op 5 mei 1945 capituleerden de Duitsers.",
"Het zuiden in 1945, de rest in de zomer van 1945": "Het zuiden was al in 1944 vrij, en in de zomer van 1945 was de oorlog in Nederland al voorbij.",
"Het noorden in 1944, de rest in het voorjaar van 1945": "Het noorden werd pas in april 1945 bevrijd; in 1944 was dat het zuiden."
},
"|Wat was de Hongerwinter?|De winter van 1944–1945 met grote voedseltekorten in het westen": {
"De strenge winter van 1963 met de Elfstedentocht": "1963 was lang na de oorlog.",
"De crisisjaren na de beurskrach van 1929": "De crisisjaren waren in de jaren dertig.",
"De eerste oorlogswinter van 1940–1941 in heel Nederland": "De eerste oorlogswinter had nog geen grote honger."
},
"Na 1945 voerde Nederland jarenlang oorlog in Indonesië. De Verenigde Naties en de VS zetten Nederland onder druk om te stoppen.|In welk jaar droeg Nederland de soevereiniteit over aan Indonesië?|1949": {
"1945": "In 1945 riep Soekarno de onafhankelijkheid uit; de soevereiniteit droeg Nederland toen nog niet over.",
"1962": "In 1962 ging Nieuw-Guinea over.",
"1975": "In 1975 werd Suriname onafhankelijk."
},
"|Wie riep in 1945 de onafhankelijkheid van Indonesië uit?|Soekarno": {
"Multatuli": "Multatuli schreef Max Havelaar.",
"Van Heutsz": "Van Heutsz was een Nederlandse generaal.",
"Wilhelmina": "Wilhelmina was koningin van Nederland."
},
"|Welke rol speelde de nationalistische beweging in Indonesië?|Ze streefde naar onafhankelijkheid en riep die in 1945 uit.": {
"Ze wilde dat Indonesië altijd bij Nederland bleef.": "De nationalisten wilden juist los van Nederland.",
"Ze ontstond pas na de onafhankelijkheid in 1949.": "De beweging bestond al vanaf het begin van de 20e eeuw.",
"Ze kreeg de onafhankelijkheid zonder enig conflict met Nederland.": "Er volgde een gewelddadige strijd van 1945 tot 1949."
},
"|Wanneer werd Suriname onafhankelijk?|1975": {
"1863": "In 1863 werd de slavernij afgeschaft.",
"1949": "In 1949 werd Indonesië onafhankelijk.",
"2010": "In 2010 werden de Antillen anders ingedeeld."
},
"|Wat was de Koude Oorlog?|Spanning tussen de VS en de Sovjet-Unie, zonder directe oorlog": {
"De oorlog tussen Nederland en Indonesië in de jaren na 1945": "Dat was een echte oorlog met gevechten.",
"De strijd in Noorwegen in de Tweede Wereldoorlog": "Dat was een deel van de Tweede Wereldoorlog.",
"Een oorlog tussen Frankrijk en Duitsland in de winter": "De naam gaat niet over het weer."
},
"In de nacht van 13 augustus 1961 begon de DDR met een afscheiding dwars door Berlijn. Later werd dat een betonnen muur met wachttorens.|Waar stond de Berlijnse Muur voor?|De scheiding tussen het communistische Oosten en het Westen": {
"De grens tussen Frankrijk en Duitsland na de Tweede Wereldoorlog": "De muur stond in Berlijn, niet tussen Frankrijk en Duitsland.",
"De bescherming van de stad tegen aanvallen": "De muur was om mensen tegen te houden, niet om de stad te beschermen.",
"Het einde van de Eerste Wereldoorlog in 1918": "De muur kwam pas in 1961."
},
"Vanaf 1985 voerde Michail Gorbatsjov hervormingen door in de Sovjet-Unie. In Oost-Europa gingen mensen de straat op voor meer vrijheid.|In welk jaar viel de Berlijnse Muur?|1989": {
"1961": "In 1961 werd de muur gebouwd.",
"1945": "In 1945 eindigde de oorlog.",
"1991": "In 1991 viel de Sovjet-Unie uit elkaar."
},
"Na de Tweede Wereldoorlog kwam Oost-Europa onder invloed van de Sovjet-Unie. West-Europese landen waren bang voor een aanval.|Welke organisatie richtten de Verenigde Staten en West-Europese landen daarom in 1949 op als bondgenootschap?|De NAVO": {
"Het Warschaupact": "Het Warschaupact was het bondgenootschap van het Oostblok, opgericht in 1955.",
"De Verenigde Naties": "De Verenigde Naties zijn geen militair bondgenootschap en bestaan sinds 1945.",
"De Europese Unie": "De Europese Unie bestaat pas sinds 1993 en is geen militair bondgenootschap."
},
"|Wat was de verzuiling?|Verdeling in groepen met eigen scholen, kranten en omroepen": {
"Het bouwen van zuilen bij nieuwe kerken en paleizen": "Verzuiling gaat niet over bouwkunst.",
"De verdeling van Nederland in twaalf provincies met elk een bestuur": "Het gaat om groepen in de samenleving, niet om provincies.",
"Een periode met veel overstromingen langs de kust": "Het gaat niet over overstromingen."
},
"|Wat veranderde er in Nederland vanaf de jaren zestig?|De verzuiling nam af en mensen kregen meer vrijheid.": {
"De verzuiling werd juist sterker dan ooit.": "De verzuiling werd juist zwakker.",
"Vrouwen verloren het kiesrecht dat ze hadden.": "Vrouwen hielden hun kiesrecht; dat hadden ze sinds 1919.",
"Kerken kregen juist meer invloed op de politiek en de scholen.": "Kerken verloren juist invloed."
},
"|Waardoor werd Nederland na 1960 een meer pluriforme samenleving?|Door migratie, onder meer uit Turkije, Marokko en Suriname": {
"Doordat iedereen hetzelfde geloof aannam": "Het werd juist pluriformer: meer verschillende geloven.",
"Doordat de grenzen voor migranten dichtgingen": "De grenzen gingen juist open voor gastarbeiders.",
"Doordat de televisie voortaan alleen nog Nederlands uitzond": "Er kwamen juist meer zenders en meer verschillende stemmen."
},
"|Wat deden de opstandige gewesten met deze bron?|Ze zwoeren Filips II af als hun vorst.": {
"Ze erkenden Filips II opnieuw als hun koning.": "De gewesten zwoeren Filips juist af.",
"Ze sloten vrede met Spanje.": "Er kwam geen vrede; de oorlog met Spanje ging nog lang door.",
"Ze kozen Willem van Oranje tot koning.": "Willem van Oranje werd geen koning; de Republiek kreeg geen koning."
},
"|Hoe probeerden de schrijvers het afzweren van hun koning te rechtvaardigen?|Ze stelden dat de koning zelf zijn plichten had geschonden.": {
"Ze stelden dat de koning geen katholiek meer was.": "Het geloof van Filips was niet het argument; het ging om zijn plichten als vorst.",
"Ze stelden dat de paus het had bevolen.": "De paus had er niets mee te maken; hij steunde Filips juist.",
"Ze stelden dat de koning nog te jong was om zelf te regeren.": "Filips II was in 1581 een volwassen man van ruim vijftig."
},
"|Bij welke ideeën sluit deze bron aan?|De ideeën van de Verlichting": {
"De ideeën van het absolutisme": "Het absolutisme geeft alle macht aan de vorst; deze bron wil juist rechten voor iedereen.",
"De ideeën van de Reformatie": "De Reformatie ging over geloof en kerk, niet over rechten van de mens.",
"De ideeën van het nationaalsocialisme": "Het nationaalsocialisme was tegen gelijke rechten."
},
"|Tegen welke situatie in Frankrijk was deze tekst vooral gericht?|De voorrechten van adel en geestelijkheid": {
"De macht van de arbeiders in de fabrieken": "De fabrieken en arbeiders kwamen pas later, in de 19e eeuw.",
"De slavernij in de Nederlandse koloniën": "De tekst gaat over Frankrijk, niet over Nederlandse koloniën.",
"De bezetting van Frankrijk door Duitsland": "Duitsland bezette Frankrijk pas in de 19e en 20e eeuw."
},
"|Welk systeem bekritiseert Multatuli in deze bron?|Het cultuurstelsel": {
"De slavenhandel": "De slavenhandel was in 1860 al afgeschaft en speelt op Java geen rol.",
"Het leenstelsel": "Het leenstelsel hoort bij de middeleeuwen.",
"Het handelskapitalisme van de VOC": "De VOC bestond in 1860 al lang niet meer."
},
"|Multatuli was zelf ambtenaar op Java geweest. Wat zegt dat over deze bron?|Hij kende de situatie zelf, maar was boos en dus niet neutraal.": {
"Hij kende de situatie zelf, dus zijn verhaal is volledig betrouwbaar.": "Ook een ooggetuige kan een standpunt hebben; Multatuli wilde de lezer overtuigen.",
"Een roman is altijd verzonnen, dus de bron zegt niets.": "Ook een roman kan veel zeggen over de echte situatie.",
"Hij was ambtenaar, dus hij geeft vooral de mening van de regering weer.": "Multatuli was juist boos op het koloniale bestuur; hij gaf niet de mening van de regering."
},
"|Bij welke gebeurtenis hoort dit pamflet?|De Februaristaking": {
"De Hongerwinter": "De Hongerwinter was in 1944–1945.",
"De Spoorwegstaking van 1944": "De Spoorwegstaking was in 1944.",
"De april-meistakingen van 1943": "De stakingen van april en mei waren pas in 1943."
},
"|Wat laat deze bron zien over Nederland in de oorlog?|Er was ook openlijk verzet tegen de Jodenvervolging.": {
"Alle Nederlanders werkten mee met de bezetter.": "De bron laat juist zien dat veel mensen niet meewerkten.",
"De bezetter liet de Joden in Nederland met rust.": "De bezetter vervolgde de Joden juist.",
"De staking werd door de Duitsers georganiseerd.": "De staking werd door Nederlanders georganiseerd, tegen de Duitsers."
},
"|Wat bedoelde Churchill met het ijzeren gordijn?|De grens tussen communistisch Oost-Europa en democratisch West-Europa": {
"De muur die in 1946 dwars door Berlijn werd gebouwd tussen oost en west": "De Berlijnse Muur kwam pas in 1961.",
"De nieuwe grens tussen Frankrijk en Duitsland na de Tweede Wereldoorlog": "Het gaat niet om Frankrijk en Duitsland, maar om oost tegen west.",
"Het verbod van de Sovjet-Unie op handel met de Verenigde Staten": "Het gaat om een scheiding tussen twee blokken, niet om een handelsverbod."
},
"|Wat bedoelden ouderen met “van Drees trekken”?|Ze kregen een uitkering van de staat voor hun oude dag.": {
"Ze kregen een prijs van de koningin.": "Het ging om een uitkering, niet om een prijs.",
"Ze mochten gratis met de trein reizen.": "Het ging om geld voor ouderen, niet om gratis reizen.",
"Ze moesten belasting betalen aan minister Drees.": "Drees gaf juist geld; ouderen betaalden niet aan hem."
},
"|Wat drukt deze spreuk uit?|Veel Nederlanders vonden Indië nodig voor de welvaart.": {
"Nederlanders wilden Indië zo snel mogelijk onafhankelijk maken.": "De spreuk zegt juist dat Nederland Indië wilde houden.",
"Indië had Nederland vooral geld gekost.": "De spreuk zegt juist dat Indië veel opleverde.",
"De Indonesische nationalisten wilden bij Nederland blijven.": "De nationalisten wilden juist onafhankelijk worden."
},
"|Tegen welke gewoonte van de katholieke kerk was deze kritiek gericht?|Het verkopen van vergeving van zonden": {
"Het vieren van Pasen en Kerstmis": "Pasen en Kerstmis werden ook door de protestanten gevierd.",
"Het lezen van de Bijbel in het Latijn": "Het Latijn werd ook bekritiseerd, maar deze kritiek gaat over geld voor vergeving.",
"Het bouwen van kloosters op het platteland": "Het bouwen van kloosters was niet het punt van kritiek."
},
"|Waarom was deze wet maar een eerste stap?|Kinderen mochten nog wel thuis en op het land werken.": {
"De wet gold alleen voor kinderen van rijke ouders.": "De wet gold voor alle kinderen onder de 12 in fabrieken.",
"Kinderen moesten nu nog langer in de fabriek werken.": "Kinderen onder de 12 mochten juist niet meer in fabrieken werken.",
"De wet werd al na één jaar door het parlement weer afgeschaft.": "De wet bleef bestaan; later kwamen er strengere wetten bij."
},
"|Hoe reageerde Nederland eerst op deze verklaring?|Nederland stuurde soldaten om het gezag te herstellen.": {
"Nederland erkende Indonesië dezelfde dag.": "Nederland erkende Indonesië pas in 1949.",
"Nederland verkocht Indonesië aan Japan.": "Nederland verkocht Indonesië niet.",
"Nederland gaf Indonesië meteen een eigen koning.": "Nederland gaf Indonesië geen koning."
},
"|Wat laat deze bron zien over de afschaffing van de slavernij door Nederland?|Ook na 1863 waren de mensen nog niet echt vrij.": {
"De slavenhouders kregen een straf voor de slavernij.": "De slavenhouders kregen juist een vergoeding.",
"De tot slaaf gemaakten kregen een vergoeding van de staat.": "Niet de tot slaaf gemaakten, maar hun eigenaren kregen geld van de staat.",
"Nederland was het eerste land dat de slavernij afschafte.": "Nederland schafte de slavernij laat af; Groot-Brittannië deed het al in 1834."
},
"|Wat was het gevolg van deze actie van Aletta Jacobs?|De grondwet werd aangepast, zodat alleen mannen kiesrecht hadden.": {
"Vrouwen kregen in 1884 kiesrecht.": "Vrouwen kregen pas in 1919 actief kiesrecht.",
"Aletta Jacobs werd gekozen in de Tweede Kamer.": "Aletta Jacobs werd nooit Kamerlid.",
"Het kiesrecht werd voor alle mannen en vrouwen helemaal afgeschaft.": "Het kiesrecht werd niet afgeschaft; het werd voor mannen later juist uitgebreid."
},
"Jagers-verzamelaars trokken soms wel tien keer per jaar naar een nieuwe plek.|Waarom hadden zij maar weinig spullen?|Ze trokken steeds verder en moesten alles kunnen meenemen.": {
"Ze mochten van hun leider niets bezitten.": "Er was geen regel van een leider; het ging om het meenemen.",
"Er was nog geen materiaal om iets van te maken.": "Ze maakten wel spullen, van steen, bot en hout.",
"Ze ruilden al hun spullen meteen voor graan bij de eerste boeren.": "Graan kwam pas met de boeren; jagers-verzamelaars verbouwden geen graan."
},
"|Wat was een belangrijk gevolg van de landbouwrevolutie?|Er ontstonden vaste dorpen en er kwam bezit en handel.": {
"Mensen gingen weer rondtrekken.": "Mensen gingen juist op een vaste plek wonen.",
"Er waren minder mensen nodig om voedsel te maken, dus kwamen er fabrieken.": "Fabrieken kwamen pas duizenden jaren later.",
"Iedereen werd even rijk.": "Met bezit kwamen juist verschillen tussen arm en rijk."
},
"|Welk idee uit het oude Griekenland gebruiken we nog steeds?|Democratie: burgers beslissen mee over hun stad.": {
"Absolutisme: één vorst heeft alle macht.": "Absolutisme komt uit de 17e eeuw.",
"Het leenstelsel: land in ruil voor trouw.": "Het leenstelsel hoort bij de middeleeuwen.",
"Het cultuurstelsel: verplichte teelt van gewassen.": "Het cultuurstelsel was Nederlands, in de 19e eeuw."
},
"In 313 sloten keizer Constantijn en zijn medekeizer Licinius in Milaan een afspraak over godsdienst.|Wat veranderde er daardoor voor de christenen in het Romeinse Rijk?|Ze mochten hun geloof voortaan vrij uitoefenen.": {
"Ze werden harder vervolgd dan ooit.": "De vervolging stopte juist.",
"Ze moesten de Romeinse goden gaan aanbidden.": "Ze mochten juist hun eigen God aanbidden.",
"Ze moesten het rijk verlaten.": "Ze mochten in het rijk blijven en hun geloof vrij beleven."
},
"|Hoe probeerden missionarissen als Willibrord en Bonifatius de Friezen te bekeren?|Ze preekten, doopten mensen en bouwden kerken, met steun van de Frankische vorsten.": {
"Ze vertaalden de Bijbel in het Fries en lieten de Friezen die zelf lezen.": "De Friezen konden niet lezen; er was ook geen Friese bijbel.",
"Ze lieten de Friezen elk jaar opnieuw kiezen tussen hun eigen goden en God.": "Er was geen jaarlijkse keuze; men bleef christen na de doop.",
"Ze kwamen met een groot leger uit Rome en dwongen de Friezen tot het geloof.": "Rome stuurde geen leger; de Franken gaven bescherming."
},
"|In welke stad ontving Mohammed volgens de islam zijn eerste openbaringen?|Mekka": {
"Jeruzalem": "Jeruzalem is een heilige stad, maar de eerste openbaringen waren bij Mekka.",
"Bagdad": "Bagdad werd pas later gesticht.",
"Constantinopel": "Constantinopel was een christelijke stad."
},
"|Hoe kwam de islam in Spanje terecht?|Islamitische legers staken in 711 vanuit Noord-Afrika over.": {
"Kooplieden uit de Hanze brachten hem mee.": "De Hanze was een handelsverbond in het noorden, eeuwen later.",
"Karel de Grote verspreidde hem.": "Karel de Grote was christen en vocht tegen de islamitische legers.",
"Kruisvaarders namen hem na hun tochten mee terug naar Europa.": "Kruisvaarders waren christenen die naar het Midden-Oosten trokken."
},
"|Waarom was het hofstelsel nodig in de vroege middeleeuwen?|Er was weinig handel, dus moest een domein zelf alles maken wat het nodig had.": {
"De steden waren te groot en te druk, dus gingen mensen op het land wonen.": "In de vroege middeleeuwen waren de steden juist klein of verdwenen.",
"De koning wilde dat iedereen in de stad ging wonen en daar belasting betaalde.": "Er was nauwelijks een stad om in te wonen; het ging om het platteland.",
"De boeren wilden graag horig worden, omdat ze dan geen werk meer hoefden te doen.": "Horigen moesten juist veel werken voor hun heer."
},
"Op een kaart van de Nederlanden rond 1300 liggen veel steden aan een rivier, vaak op een plek waar ook een weg de rivier kruist.|Waarom ontstonden veel steden op zulke plekken?|Daar kwamen kooplieden langs om te handelen.": {
"Daar was de grond het vruchtbaarst voor graan.": "Vruchtbare grond is voor boeren, niet de reden voor een stad aan een rivier.",
"Daar woonden de meeste ridders.": "Ridders woonden in kastelen, niet vooral in steden.",
"Daar mochten volgens de kerk alleen steden staan.": "De kerk bepaalde niet waar steden mochten liggen."
},
"|Wat deden de Bourgondische hertogen om hun gebieden meer tot één staat te maken?|Ze stelden centrale instellingen in, zoals de Staten-Generaal.": {
"Ze schaften alle belastingen af.": "De hertogen voerden juist nieuwe belastingen in.",
"Ze gaven elke stad een eigen koning.": "Er kwam één vorst voor alle gewesten, geen koning per stad.",
"Ze lieten de gewesten voortaan onderling oorlog voeren om de macht.": "Ze wilden juist eenheid en vrede tussen de gewesten."
},
"In 1453 veroverden de Ottomanen Constantinopel. De handel in specerijen uit Azië liep via Arabische en Italiaanse kooplieden.|Waarom zochten de Portugezen in de 15e eeuw een zeeroute naar Azië?|Om specerijen te kopen zonder tussenhandelaren in het Midden-Oosten.": {
"Om als eersten de Noordpool te ontdekken en in kaart te brengen.": "De Noordpool werd pas eeuwen later bereikt.",
"Om tot slaaf gemaakte mensen uit Azië naar hun plantages in Amerika te brengen.": "Tot slaaf gemaakte mensen werden uit Afrika gehaald, niet uit Azië.",
"Om de rijke Hanzesteden aan de Oostzee via zee te kunnen veroveren.": "De Portugezen zochten handel met Azië, niet een oorlog met de Hanze."
},
"In Amsterdam zaten in de 17e eeuw steeds leden van dezelfde families in het stadsbestuur, zoals de families Bicker en De Graeff.|Wie hadden in de steden van de Republiek de macht?|De regenten, rijke kooplieden uit een kleine groep families": {
"De adel, die het meeste land rond de stad bezat": "De adel had in de Republiek weinig macht in de steden.",
"De stadhouder, die alle stadsbesturen in de Republiek zelf koos": "De stadhouder benoemde soms bestuurders, maar koos niet alle stadsbesturen.",
"Alle inwoners van de stad, die elk jaar stemden": "Gewone inwoners mochten niet stemmen."
},
"|Welke rol had de stadhouder in de Republiek?|Hij was legeraanvoerder en werd benoemd door de Staten van een gewest.": {
"Hij was de erfelijke koning van alle zeven gewesten samen, net als in Frankrijk.": "De Republiek had geen koning; de stadhouder werd benoemd.",
"Hij werd door alle burgers gekozen voor een periode van vier jaar.": "Er waren geen verkiezingen voor de stadhouder.",
"Hij was het hoofd van de katholieke kerk in Holland.": "De Republiek was protestants; de stadhouder was geen kerkhoofd."
},
"|Welke Nederlandse compagnie had in de zeventiende eeuw het alleenrecht op de handel op West-Afrika en Amerika, ook in tot slaaf gemaakte mensen?|De West-Indische Compagnie (WIC)": {
"De Verenigde Oost-Indische Compagnie (VOC)": "De VOC handelde op Azië, niet op Afrika en Amerika.",
"De Hanze": "De Hanze was een middeleeuws handelsverbond van steden in het noorden.",
"De Nederlandsche Handel-Maatschappij": "De Nederlandsche Handel-Maatschappij werd pas in 1824 opgericht."
},
"|Wat veranderde er door de grondwet van 1848?|Voortaan waren de ministers verantwoordelijk, en niet de koning.": {
"Alle mannen en vrouwen van 21 jaar en ouder kregen meteen kiesrecht.": "Algemeen kiesrecht kwam pas in 1917 en 1919.",
"De koning kreeg meer macht en mocht zelf de wetten maken.": "De koning kreeg juist minder macht.",
"Nederland werd een republiek zonder koning, met een president.": "Nederland bleef een koninkrijk."
},
"In februari 2010 stapte de PvdA uit het kabinet-Balkenende IV. Het kabinet had daardoor geen meerderheid meer in de Tweede Kamer en viel.|Wat betekent het dat Nederland een parlementair stelsel heeft?|Een kabinet heeft de steun van een meerderheid in het parlement nodig.": {
"Het parlement wordt benoemd door de koning.": "Het parlement wordt door het volk gekozen.",
"De minister-president wordt elke vier jaar rechtstreeks door het volk gekozen.": "De minister-president wordt niet rechtstreeks gekozen.",
"Het parlement mag geen wetten wijzigen.": "Het parlement mag juist wetten wijzigen."
},
"Vóór 1800 stonden molens en werkplaatsen vaak bij stromend water of op een winderige plek. In de 19e eeuw kwamen er fabrieken met stoommachines.|Wat maakte de stoommachine mogelijk?|Fabrieken konden overal staan en veel meer produceren.": {
"Mensen konden voor het eerst met de telefoon bellen.": "De telefoon werkt met elektriciteit, niet met stoom, en kwam pas rond 1880.",
"Schepen konden voor het eerst de oceaan oversteken.": "Zeilschepen staken al eeuwen de oceaan over.",
"Boeren hoefden geen paarden meer te houden.": "Boeren hielden nog lang paarden."
},
"Rond 1900 waren de fabrieken in Engeland, Duitsland en Frankrijk sterk gegroeid.|Waarom wilden Europese landen toen koloniën in Afrika en Azië?|Ze hadden grondstoffen nodig voor hun fabrieken en nieuwe markten om te verkopen.": {
"Ze wilden de mensen daar zo snel mogelijk kiesrecht en vrijheid geven.": "Koloniën kregen geen kiesrecht of vrijheid; ze werden juist overheerst.",
"Ze hadden te weinig inwoners in eigen land en zochten nieuwe arbeiders.": "De bevolking groeide juist; er waren genoeg arbeiders.",
"Ze wilden af van hun eigen industrie en weer gaan leven van landbouw.": "Ze wilden hun industrie juist laten groeien."
},
"|Welk kenmerk hoort bij het nationaalsocialisme?|Een leider met alle macht en het idee dat het eigen volk beter is": {
"Vrije verkiezingen waarbij meerdere partijen meedoen aan de macht": "Het nationaalsocialisme schafte vrije verkiezingen juist af.",
"Gelijke rechten voor alle mensen, welk volk of geloof ze ook hebben": "Het nationaalsocialisme was juist tegen gelijke rechten.",
"Vreedzame samenwerking met andere landen in de Volkenbond": "Hitler stapte uit de Volkenbond en zocht oorlog."
},
"In de 19e eeuw kwamen er in Nederland fabrieken met stoommachines. Veel mensen trokken van het platteland naar de stad.|Wat was daarvan een gevolg?|In de steden ontstonden arbeiderswijken met slechte woningen.": {
"Het platteland raakte overbevolkt omdat er meer kinderen kwamen.": "Het platteland liep juist leeg.",
"Fabrieken verhuisden juist naar kleine dorpen op het platteland.": "De fabrieken stonden vooral in de steden.",
"De steden werden kleiner en rustiger.": "De steden groeiden juist en werden drukker."
},
"Historici zoeken verklaringen voor de vraag waarom de Republiek rond 1600 zo snel rijk werd.|Welke uitspraak noemt een oorzaak van de Gouden Eeuw van de Republiek?|Na de Val van Antwerpen (1585) vluchtten veel kooplieden naar Amsterdam.": {
"In de Gouden Eeuw werden er in Amsterdam heel veel mooie schilderijen gemaakt.": "De schilderijen zijn een kenmerk van de rijkdom, geen oorzaak.",
"De VOC werd in 1799 opgeheven.": "1799 is ver na de Gouden Eeuw; dat is een einde, geen oorzaak.",
"Amsterdam groeide in de zeventiende eeuw sterk.": "De groei van Amsterdam is een gevolg, geen oorzaak."
},
"|Welke uitspraak beschrijft een verandering, en geen continuïteit, tussen 1900 en nu?|Vrouwen hebben nu kiesrecht, in 1900 nog niet.": {
"Nederland is een koninkrijk, toen en nu.": "Dat is gelijk gebleven: continuïteit.",
"Amsterdam is de hoofdstad, toen en nu.": "Ook dit is gelijk gebleven.",
"Gemalen houden de polders droog, toen en nu.": "Ook dit is gelijk gebleven."
},
"|Wat is een belangrijke verandering in Nederland sinds de jaren zestig?|De verzuiling nam af: mensen leefden minder in hun eigen zuil.": {
"Vrouwen kregen in de jaren zestig voor het eerst kiesrecht.": "Vrouwen kregen al in 1919 kiesrecht.",
"De koning kreeg weer meer macht.": "De koning kreeg juist geen extra macht.",
"Nederland werd weer een land van boeren.": "Er werken juist steeds minder mensen in de landbouw."
},
"Rond het jaar 50 bouwden de Romeinen een fort, Traiectum, bij een plek waar je de Rijn kon oversteken.|Welke stad ontstond bij dit fort?|Utrecht": {
"Amsterdam": "Amsterdam ontstond pas in de middeleeuwen.",
"Rotterdam": "Rotterdam ontstond pas in de middeleeuwen.",
"Groningen": "Groningen lag ver van de Romeinse grens."
},
"|Hoe beïnvloedden de Romeinen de Germanen langs de limes?|Door handel namen Germanen Romeinse producten, munten en gewoonten over.": {
"De Germanen moesten allemaal Latijn spreken.": "De Germanen bleven hun eigen taal spreken.",
"De Romeinen lieten de Germanen met rust en er was geen contact.": "Er was juist veel contact, vooral door handel.",
"De Germanen werden allemaal christen.": "Het christendom kwam pas later; de meeste Germanen langs de limes waren toen geen christen."
},
"Lodewijk XIV regeerde van 1643 tot 1715 over Frankrijk. Hij besliste over oorlog, belastingen en godsdienst zonder iemand te raadplegen.|Welke uitspraak past bij het absolutisme?|“De staat, dat ben ik.”": {
"“Alle mensen zijn gelijk voor de wet.”": "Gelijkheid voor de wet is een idee uit de Verlichting.",
"“Geen belasting zonder vertegenwoordiging.”": "Dit is een leus uit de Amerikaanse revolutie.",
"“De macht ligt bij het volk.”": "Volkssoevereiniteit is juist het tegendeel van absolutisme."
},
"Een groep jagers-verzamelaars trekt in de herfst naar een rivierdal waar veel hazelnoten groeien.|Wat zegt dit over hun manier van leven?|Ze trokken met de seizoenen mee naar plekken met voedsel.": {
"Ze hadden vaste akkers in het rivierdal waar ze noten verbouwden.": "Jagers-verzamelaars hadden geen akkers.",
"Ze ruilden hun noten op een vaste markt met boeren uit de stad.": "Er waren nog geen steden of vaste markten.",
"Ze bleven het hele jaar op één plek wonen, vlak bij het voedsel.": "Ze trokken juist steeds verder."
},
"|Waarom bouwden jagers-verzamelaars meestal geen stevige huizen?|Ze bleven maar korte tijd op dezelfde plek.": {
"Ze kenden het vuur nog niet.": "Ze kenden het vuur wel.",
"Er groeiden nog geen bomen in Europa.": "Er groeiden wel bomen.",
"Ze woonden altijd in grotten en hutten van steen.": "Ze woonden niet altijd in grotten; ze bouwden tenten en hutten."
},
"Een gebouw uit 1850 heeft een voorgevel met zuilen en een driehoekig fronton.|Van welke cultuur is deze bouwstijl afgeleid?|De Grieks-Romeinse cultuur": {
"De cultuur van de Germanen": "De Germanen bouwden met hout, niet met zuilen en frontons.",
"De cultuur van de Vikingen": "De Vikingen bouwden houten huizen en schepen, geen tempelgevels.",
"De cultuur van de jagers-verzamelaars": "Jagers-verzamelaars bouwden geen stenen gebouwen."
},
"|Wat hebben we overgenomen van de oude Grieken?|De Olympische Spelen": {
"De boekdrukkunst": "Gutenberg ontwikkelde rond 1450 in Europa de drukpers met losse letters; in China werd al eerder gedrukt.",
"De stoommachine": "De stoommachine kwam in de 18e eeuw.",
"Het buskruit": "Buskruit komt uit China."
},
"|Hoe werd het christendom de staatsgodsdienst van het Romeinse Rijk?|Keizer Theodosius maakte het rond 380 tot staatsgodsdienst.": {
"Keizer Nero bekeerde zich en verbood alle andere goden.": "Nero vervolgde de christenen juist.",
"De apostel Paulus werd tot keizer van Rome gekroond.": "Paulus was apostel, geen keizer.",
"Constantijn liet in 313 alle Romeinse tempels afbreken.": "Constantijn gaf in 313 vrijheid van geloof, maar brak de tempels niet af."
},
"|Waarom werden christenen in de eerste eeuwen soms vervolgd in het Romeinse Rijk?|Ze weigerden offers te brengen aan de Romeinse goden en de keizer.": {
"Ze weigerden belasting te betalen aan de keizer in Rome.": "Christenen betaalden gewoon belasting; dat was niet de reden.",
"Ze wilden zelf de macht overnemen en een eigen keizer kiezen.": "Ze wilden geen keizer kiezen; ze wilden hun eigen geloof.",
"Ze spraken geen Latijn en wilden geen Romeinse wetten volgen.": "Veel christenen spraken wel Latijn of Grieks."
},
"|In welke stad vestigde Willibrord rond 695 zijn bisschopszetel?|Utrecht": {
"Maastricht": "Maastricht had al eerder een bisschop.",
"Nijmegen": "Nijmegen werd geen bisschopsstad.",
"Dorestad": "Dorestad was een handelsplaats, geen bisschopszetel."
},
"|Waarom werkten missionarissen als Willibrord en Bonifatius graag samen met de Frankische vorsten?|De Frankische vorsten beschermden hen en wilden de veroverde volken bekeren.": {
"De Frankische vorsten waren nog heidens en moesten zelf eerst bekeerd worden.": "De Frankische vorsten waren al christen.",
"De paus had de Franken verboden zelf te bekeren.": "De paus steunde de bekering juist.",
"De missionarissen kregen alleen zo een eigen leger.": "De missionarissen kregen bescherming, maar geen eigen leger."
},
"|Waarom begint de islamitische jaartelling in het jaar 622?|In dat jaar trok Mohammed met zijn volgelingen van Mekka naar Medina (de hidjra).": {
"In dat jaar werd Mohammed geboren, in de handelsstad Mekka op het Arabisch schiereiland.": "Mohammed werd rond 570 geboren, niet in 622.",
"In dat jaar veroverden de eerste moslimlegers de stad Jeruzalem op de Byzantijnen.": "Jeruzalem werd pas in 637 veroverd.",
"In dat jaar werd de Koran voor het eerst gedrukt.": "De Koran werd pas eeuwen later gedrukt; drukken kon toen nog niet."
},
"|Wat was de hidjra in 622?|De tocht van Mohammed en zijn volgelingen van Mekka naar Medina": {
"De eerste bedevaart van moslims naar het heiligdom in Mekka": "De bedevaart naar Mekka heet de hadj.",
"De verovering van Jeruzalem door het leger van de kaliefen": "Jeruzalem werd pas in 637 veroverd.",
"Het opschrijven van alle verzen van de Koran in één boek": "De Koran werd pas na Mohammeds dood in één boek verzameld."
},
"|In welk jaar staken Arabische en Berberse legers over naar het Iberisch Schiereiland?|711": {
"622": "In 622 trok Mohammed naar Medina.",
"800": "In 800 werd Karel de Grote keizer.",
"1492": "In 1492 viel Granada, het einde van islamitisch Spanje."
},
"|Hoe raakte de kennis van Griekse geleerden zoals Aristoteles in de middeleeuwen weer bekend in West-Europa?|Via vertalingen uit het Arabisch, onder andere in Spanje": {
"Via de Vikingen, die Griekenland plunderden": "De Vikingen plunderden niet in Griekenland en brachten geen geleerde boeken mee.",
"Via de Germanen, die de oude boeken in hun dorpen hadden bewaard": "De Germanen hadden de Griekse boeken niet bewaard.",
"Via de jagers-verzamelaars in Scandinavië": "Jagers-verzamelaars hadden geen boeken."
},
"|Waarom trokken horigen van het platteland graag naar een stad met stadsrechten?|Wie een jaar en een dag in de stad woonde, werd vrij van zijn heer.": {
"In de stad hoefde niemand ooit belasting te betalen.": "Burgers betaalden wel belasting aan de stad.",
"Horigen kregen in de stad gratis grond om te boeren.": "In de stad werkte je als ambachtsman of koopman, niet als boer op eigen grond.",
"De graaf betaalde iedere nieuwe inwoner van de stad een flinke beloning in geld.": "De graaf betaalde nieuwe inwoners niets."
},
"|Welke Bourgondische hertog bracht in de 15e eeuw een groot deel van de Nederlanden onder één bestuur?|Filips de Goede": {
"Karel de Grote": "Karel de Grote leefde rond 800.",
"Willem van Oranje": "Willem van Oranje leidde later de Opstand.",
"Floris V": "Floris V was graaf van Holland in de 13e eeuw."
},
"In 1464 kwamen afgevaardigden van de gewesten voor het eerst samen in Brugge.|Hoe heette deze vergadering?|De Staten-Generaal": {
"De Tweede Kamer": "De Tweede Kamer bestaat pas sinds 1815.",
"De Raad van State": "De Raad van State werd pas in 1531 ingesteld en is een adviesorgaan.",
"De Hanze": "De Hanze was een handelsverbond van steden."
},
"|Waarom konden Europese schepen rond 1500 verder de oceaan op dan eerder?|Ze hadden betere schepen en hulpmiddelen zoals kompas en astrolabium.": {
"Ze voeren al met stoomschepen, die niet meer afhankelijk waren van de wind.": "Stoomschepen kwamen pas in de 19e eeuw.",
"De oceanen waren rond 1500 veel rustiger en kleiner dan in de middeleeuwen.": "De oceanen waren niet rustiger of kleiner.",
"De paus gaf hun kaarten van de hele wereld.": "De paus had geen kaart van de hele wereld; die moest nog ontdekt worden."
},
"Luther schreef zijn ideeën vanaf 1517 in korte pamfletten. Binnen een paar jaar waren er honderdduizenden exemplaren in heel Duitsland.|Welke uitvinding maakte dit mogelijk?|De boekdrukkunst": {
"De stoommachine": "De stoommachine kwam pas in de 18e eeuw.",
"Het kompas": "Met een kompas druk je geen pamfletten.",
"De telegraaf": "De elektrische telegraaf kwam pas in de 19e eeuw."
},
"Een tocht naar Azië duurde ruim een jaar. Een schip, de bemanning en de inkoop van specerijen kostten heel veel geld, en lang niet elk schip kwam terug.|Hoe kon de VOC in 1602 genoeg geld verzamelen voor zulke tochten?|Ze verkocht aandelen aan veel verschillende mensen.": {
"De koning van de Republiek betaalde alles.": "De Republiek had geen koning.",
"Ze leende het geld van de Spaanse koning.": "De Republiek was in oorlog met Spanje.",
"Elke stad moest belasting aan de VOC betalen.": "De steden betaalden geen belasting aan de VOC."
},
"|Waarom maakten schilders in de Republiek veel schilderijen van gewone burgers en het dagelijks leven?|Rijke burgers kochten kunst voor hun huis, niet alleen de kerk en de adel.": {
"De kerk verplichtte schilders om vooral gewone burgers te schilderen.": "De protestantse kerk gaf juist weinig opdrachten aan schilders.",
"Schilderijen van koningen en heiligen waren bij wet verboden.": "Schilderijen van koningen en heiligen waren niet verboden.",
"Schilders kregen een vast loon van de stadhouder.": "Schilders verkochten hun werk op de markt; ze kregen geen vast loon."
},
"|Waarom zijn er uit de Gouden Eeuw zoveel schilderijen van huiskamers, schutters en landschappen, en weinig van heiligen?|Rijke burgers kochten kunst voor thuis, en de protestantse kerk wilde geen schilderijen.": {
"De paus had schilders in de Republiek verboden om nog heiligen te schilderen.": "De paus had in de protestantse Republiek niets te zeggen.",
"Er stonden in de Republiek bijna geen kerken meer om schilderijen in te plaatsen.": "Er waren genoeg kerken, maar de protestantse kerk wilde geen schilderijen.",
"Verf om heiligen mee te schilderen was in die tijd veel te duur voor schilders.": "De prijs van verf was niet de reden."
},
"|Waarin week de Republiek in de 17e eeuw af van landen als Frankrijk?|Er was geen koning: de gewesten hadden de macht en de stadhouder diende de Staten.": {
"Alle mannen en vrouwen mochten er stemmen voor de Staten-Generaal.": "Gewone mensen mochten niet stemmen.",
"De paus in Rome bepaalde er wie er stadhouder en regent mocht worden.": "De paus had in de protestantse Republiek niets te zeggen.",
"Eén koning had er alle macht, zonder dat de gewesten iets te zeggen hadden.": "Dat past juist bij Frankrijk, niet bij de Republiek."
},
"Op plantages in Amerika en het Caribisch gebied was veel werk, maar er waren weinig arbeiders.|Hoeveel Afrikanen werden tussen 1500 en 1870 ongeveer gedwongen over de Atlantische Oceaan vervoerd?|Ruim 12 miljoen": {
"Ongeveer 100.000": "100.000 is veel te weinig; het ging om miljoenen mensen.",
"Ongeveer 1 miljoen": "1 miljoen is ook veel te weinig.",
"Meer dan 100 miljoen": "Meer dan 100 miljoen is veel te veel."
},
"In de 18e eeuw lagen langs de rivieren in Suriname honderden plantages.|Welke producten werden er vooral verbouwd?|Suiker, koffie en katoen": {
"Thee, rijst en zijde": "Thee, rijst en zijde kwamen vooral uit Azië.",
"Nootmuskaat en kruidnagel": "Nootmuskaat en kruidnagel kwamen van de Molukken in Azië.",
"Graan en aardappelen": "Graan en aardappelen verbouwden boeren in Europa."
},
"|Welke gedachte hoort bij de Verlichting?|Gebruik je eigen verstand en neem niet zomaar alles aan van kerk of koning.": {
"De koning heeft zijn macht van God gekregen, dus je moet hem altijd gehoorzamen.": "Macht van God past bij het absolutisme.",
"Alleen edelen zijn verstandig genoeg om mee te besturen in een land.": "De Verlichting vond dat ieder mens kan nadenken.",
"Wetenschap is gevaarlijk voor het geloof en moet daarom verboden worden.": "De Verlichting stond juist positief tegenover wetenschap."
},
"Montesquieu wilde de macht in een staat verdelen over drie machten.|Welke drie zijn dat?|De wetgevende, de uitvoerende en de rechterlijke macht": {
"De koning, de kerk en de adel": "Koning, geestelijkheid en adel hadden juist de macht; Montesquieu wilde die verdelen over functies.",
"De gemeentelijke, de provinciale en de landelijke macht": "Gemeente, provincie en rijk zijn bestuurslagen, geen machten.",
"Het leger, de politie en de rechters": "Leger en politie horen bij de uitvoerende macht."
},
"|Wat betekent ministeriële verantwoordelijkheid, sinds 1848 in de Grondwet?|De ministers zijn verantwoordelijk voor het beleid; de koning is onschendbaar.": {
"De koning is verantwoordelijk en de ministers zijn onschendbaar.": "Het is juist andersom: de koning is onschendbaar.",
"De ministers worden door het volk gekozen.": "Ministers worden niet door het volk gekozen.",
"De ministers mogen alleen wetten maken als de koning dat zelf eerst goedvindt.": "Ministers zijn verantwoordelijk tegenover het parlement, niet de koning."
},
"Een kabinet verliest de steun van de meerderheid in de Tweede Kamer.|Wat gebeurt er dan meestal?|Het kabinet biedt zijn ontslag aan.": {
"De koning ontbindt de Eerste Kamer.": "De Eerste Kamer heeft hier niets mee te maken.",
"De Tweede Kamer wordt opgeheven.": "De Tweede Kamer kan niet worden opgeheven.",
"Het kabinet regeert door zonder de Kamer.": "Zonder steun van de Kamer kan een kabinet niet regeren."
},
"Op 20 september 1839 reed de eerste trein in Nederland, getrokken door de locomotief De Arend.|Tussen welke steden reed deze trein?|Amsterdam en Haarlem": {
"Rotterdam en Den Haag": "De eerste lijn was Amsterdam–Haarlem.",
"Utrecht en Arnhem": "Utrecht–Arnhem kwam later.",
"Amsterdam en Utrecht": "Amsterdam–Utrecht kwam later."
},
"|Waarom kwam de industrialisatie in Nederland later op gang dan in Engeland?|Nederland had weinig steenkool en verdiende al goed aan handel.": {
"In Nederland was de stoommachine lange tijd verboden.": "De stoommachine was in Nederland niet verboden.",
"Nederland had in die tijd veel te weinig arbeiders voor nieuwe fabrieken.": "Er waren genoeg arbeiders, ook veel arme mensen.",
"Nederland had geen havens om grondstoffen in te voeren.": "Nederland had juist grote havens."
},
"Rond 1860 werkten in Nederland duizenden kinderen jonger dan twaalf jaar in fabrieken, soms twaalf uur per dag.|Waarom werkten zoveel kinderen in fabrieken?|Het loon van de ouders was te laag om het gezin te onderhouden.": {
"Kinderen kregen in de fabriek meer loon dan volwassenen.": "Kinderen verdienden veel minder dan volwassenen.",
"Een wet verplichtte kinderen vanaf acht jaar om te werken.": "Er was geen wet die kinderen verplichtte te werken.",
"Naar school gaan was toen alleen voor rijke kinderen toegestaan.": "Ook arme kinderen mochten naar school, maar dat kostte geld."
},
"|Aletta Jacobs was de eerste vrouw in Nederland die …|officieel aan een universiteit studeerde en arts werd": {
"minister werd": "De eerste vrouwelijke minister kwam pas in 1956.",
"een zetel in de Tweede Kamer kreeg na verkiezingen": "De eerste vrouw in de Tweede Kamer was Suze Groeneweg, in 1918.",
"een eigen krant oprichtte": "Aletta Jacobs richtte geen eigen krant op; zij was wel de eerste vrouwelijke student en arts."
},
"In 1917 kregen vrouwen in Nederland passief kiesrecht: ze konden gekozen worden. Aletta Jacobs had lang voor vrouwenkiesrecht gestreden.|In welk jaar kregen vrouwen ook actief kiesrecht?|1919": {
"1848": "In 1848 kwam de grondwet van Thorbecke, zonder vrouwenkiesrecht.",
"1917": "In 1917 kregen vrouwen passief kiesrecht, nog geen actief kiesrecht.",
"1945": "In 1945 hadden vrouwen al lang kiesrecht."
},
"In de 19e eeuw ontstonden nieuwe staten, zoals België (1830), Italië (1861) en Duitsland (1871).|Wat bedoelen we met nationalisme in de 19e eeuw?|Het streven naar een eigen staat voor een volk met een eigen taal": {
"Het streven om alle landen samen te voegen tot één wereldrijk": "Nationalisme gaat over een eigen staat, niet over één wereldrijk.",
"Het idee dat de koning alle macht moet hebben": "Dat is het absolutisme.",
"Het idee dat arbeiders van alle landen moeten samenwerken": "Dat is het socialisme."
},
"|Waarom bracht Nederland rond 1900 met oorlogen, zoals in Atjeh, heel Indonesië onder zijn gezag?|Om grondstoffen zoals olie, tin en rubber te winnen en andere landen voor te zijn": {
"Om de bevolking van Indonesië hetzelfde kiesrecht als Nederlanders te geven": "De Indonesische bevolking kreeg geen kiesrecht.",
"Om er op de plantages de slavernij weer in te voeren voor goedkoop werk": "De slavernij was al afgeschaft en kwam niet terug.",
"Om er graan te verbouwen voor de bakkerijen en fabrieken in Nederland": "Het ging om grondstoffen, niet om graan."
},
"|Welke grondstof uit Nederlands-Indië bedoelt de bron?|Rubber": {
"Tabak": "Tabak kwam ook uit Indië en ging naar sigarenfabrieken, maar daar maak je geen banden van.",
"Suiker": "Suiker kwam ook uit Indië, maar daar maak je geen banden van.",
"Koffie": "Koffie kwam ook uit Indië, maar daar maak je geen banden van."
},
"Eind oktober 1929 daalden op een beurs de aandelenkoersen in een paar dagen heel sterk. Veel beleggers en banken gingen failliet.|Waar begon deze economische crisis?|In de Verenigde Staten, met de beurskrach in New York": {
"In Duitsland, met de hoge herstelbetalingen na de oorlog": "Herstelbetalingen maakten Duitsland zwak, maar de crisis begon in New York.",
"In Nederland, met de val van de gulden": "De gulden viel niet in 1929.",
"In Japan, met een grote bankencrisis in Tokio": "De crisis begon niet in Japan."
},
"|Hoe probeerde de Nederlandse overheid in de jaren dertig werklozen te helpen?|Met werkverschaffing: in ruil voor steun werkten ze aan wegen en kanalen.": {
"Iedere werkloze kreeg een ruime uitkering, zonder enige voorwaarden.": "De steun was laag en er hoorden voorwaarden bij.",
"Alle fabrieken werden door de staat overgenomen en uitgebreid.": "De staat nam de fabrieken niet over.",
"Werklozen moesten verplicht naar Indië emigreren.": "Werklozen werden niet verplicht naar Indië gestuurd."
},
"In nazi-Duitsland moesten jongeren bij de Hitlerjugend, waren kranten en radio in handen van de partij en waren vakbonden verboden.|Hoe noemen we zo’n staat?|Een totalitaire staat": {
"Een parlementaire democratie": "In een democratie zijn de kranten vrij.",
"Een republiek van gewesten": "De Republiek van gewesten hoort bij de 17e eeuw.",
"Een constitutionele monarchie": "Een constitutionele monarchie heeft een grondwet die de macht beperkt."
},
"|Welke Nederlandse partij steunde in de jaren dertig het nationaalsocialisme?|De NSB": {
"De SDAP": "De SDAP was een socialistische partij en tegen de NSB.",
"De ARP": "De ARP was een protestantse partij en tegen het nationaalsocialisme.",
"De VVD": "De VVD werd pas in 1948 opgericht."
},
"|Wat is een gevolg, en geen oorzaak, van de Franse Revolutie?|Het einde van de voorrechten van de adel in Frankrijk": {
"De hoge broodprijzen in 1788": "De hoge broodprijzen waren een oorzaak, van vóór de revolutie.",
"De nieuwe ideeën van de Verlichting over vrijheid en gelijkheid": "De Verlichting was een oorzaak; die ideeën waren er al eerder.",
"De grote schulden van de Franse staat": "De schulden van de staat waren een oorzaak."
},
"|Welke van deze is een diepere oorzaak van de Tweede Wereldoorlog, en niet de aanleiding?|De harde vredesvoorwaarden van Versailles en de wraakgevoelens in Duitsland": {
"De Duitse inval in Polen op 1 september 1939, waarna Engeland de oorlog verklaarde": "De inval in Polen was de aanleiding.",
"De Japanse aanval op de Amerikaanse vloot in Pearl Harbor in december 1941": "Pearl Harbor was in 1941, toen de oorlog al bezig was.",
"De landing van de geallieerden in Normandië in juni 1944": "De landing in Normandië was in 1944, tijdens de oorlog."
},
"Door de pest van 1347-1351 stierf een groot deel van de Europese bevolking.|Wat was daarvan een gevolg?|Arbeiders werden schaars, waardoor hun lonen stegen.": {
"De bevolking van Europa verdubbelde in korte tijd.": "De bevolking werd juist veel kleiner.",
"De boekdrukkunst werd uitgevonden.": "De boekdrukkunst kwam rond 1450 en had niets met de pest te maken.",
"Er kwamen juist meer horigen op het land.": "Er kwamen juist minder horigen."
},
"|Wat is een voorbeeld van continuïteit van de middeleeuwen tot rond 1850?|Een groot deel van de mensen werkte in de landbouw.": {
"De trein werd het belangrijkste vervoermiddel.": "De trein kwam pas in de 19e eeuw; dat is een verandering.",
"Alle kinderen gingen naar school.": "Algemene leerplicht kwam pas in 1901.",
"Iedereen mocht stemmen.": "Algemeen kiesrecht kwam pas in de 20e eeuw."
},
"|Wat is een anachronisme?|Iets wat niet past in de tijd waarin het is geplaatst": {
"Een bron die uit dezelfde tijd komt als de gebeurtenis zelf": "Een bron uit dezelfde tijd is een primaire bron.",
"Een verandering in de geschiedenis die heel langzaam verloopt": "Een langzame verandering is een geleidelijke ontwikkeling.",
"Een gebeurtenis die in de geschiedenis steeds opnieuw op dezelfde manier terugkomt": "Iets wat steeds terugkomt, is een herhaling, geen anachronisme."
},
"|In welk tijdvak valt het moment bij letter A, het begin van de Eerste Wereldoorlog?|Tijd van wereldoorlogen": {
"Tijd van burgers en stoommachines": "Dat tijdvak loopt van 1800 tot 1900; A staat bij 1914.",
"Tijd van televisie en computer": "Dat tijdvak begint pas in 1950.",
"Tijd van pruiken en revoluties": "Dat tijdvak hoort bij de 18e eeuw."
},
"|Welke verandering laat de tabel zien?|Steeds meer mensen kregen stemrecht.": {
"Het stemrecht werd steeds duurder.": "Het stemrecht werd juist minder afhankelijk van belasting.",
"Na 1919 mochten alleen nog vrouwen stemmen.": "Na 1919 mochten mannen én vrouwen stemmen.",
"Vanaf 1848 mocht iedereen stemmen.": "In 1848 mochten alleen mannen die veel belasting betaalden stemmen."
},
"|Voor welke verandering uit de tabel streed Aletta Jacobs?|Kiesrecht voor vrouwen (1919)": {
"Kiesrecht voor mannen met veel bezit (1848)": "Aletta Jacobs streed voor vrouwen, niet voor rijke mannen.",
"Kiesrecht voor alle mannen vanaf 25 jaar (1917)": "In 1917 kregen alle mannen kiesrecht; Jacobs streed voor vrouwen.",
"Afschaffing van het kiesrecht voor rijke mannen": "Jacobs wilde het kiesrecht uitbreiden, niet afschaffen."
},
"|In 1917 werd algemeen mannenkiesrecht ingevoerd. Wat werd in hetzelfde jaar ook geregeld?|Openbare en bijzondere scholen kregen evenveel geld van de overheid.": {
"De koning kreeg weer de macht over de ministers.": "De koning kreeg juist geen macht over de ministers terug.",
"Nederland werd een republiek.": "Nederland bleef een koninkrijk.",
"De leerplicht voor kinderen van zes tot twaalf jaar werd weer afgeschaft.": "De leerplicht bleef bestaan."
},
"|Wat rechtvaardigden de Staten-Generaal met deze tekst?|Dat zij Filips II niet langer als hun vorst erkenden": {
"Dat zij een nieuwe koning uit Spanje wilden": "Ze wilden juist geen vorst uit Spanje meer.",
"Dat zij de katholieke kerk in hun gewesten wilden verbieden": "De tekst gaat over het afzweren van de vorst, niet over het geloof.",
"Dat zij de VOC wilden oprichten": "De VOC werd pas in 1602 opgericht."
},
"|Waarom is deze bron niet geschikt om te weten hoe Filips II zelf over zijn bestuur dacht?|De tekst komt van zijn tegenstanders, die hun opstand wilden goedpraten.": {
"De tekst is veel te kort om er iets over Filips te kunnen zeggen.": "Ook een korte tekst kan bruikbaar zijn; het gaat om wie hem schreef.",
"De tekst is pas eeuwen na de opstand geschreven door historici.": "De tekst is uit 1581, uit de tijd zelf.",
"De tekst gaat alleen over de handel en niet over het bestuur.": "De tekst gaat juist over het bestuur van Filips."
},
"|Waartegen protesteerde Multatuli met dit boek?|Tegen de uitbuiting van de bevolking op Java door het koloniale bestuur": {
"Tegen de slavernij op de plantages in Suriname en op de Antillen": "Max Havelaar gaat over Java, niet over Suriname.",
"Tegen de Franse bezetting van Nederland onder keizer Napoleon": "De Franse bezetting was al voorbij in 1813.",
"Tegen de komst van fabrieken en de kinderarbeid in Nederland": "Het boek gaat over Java, niet over fabrieken in Nederland."
},
"|Waartegen protesteerden de stakers in Amsterdam in februari 1941?|Tegen de razzia’s en de vervolging van Joodse Amsterdammers": {
"Tegen te lage lonen in de fabrieken": "Het ging om de Jodenvervolging, niet om lonen.",
"Tegen de terugkeer van koningin Wilhelmina": "Wilhelmina zat in Londen; daar ging de staking niet over.",
"Tegen het grote tekort aan voedsel en brandstof in de Hongerwinter": "De Hongerwinter was pas in 1944–1945."
},
"|Wat was een gevolg van de Februaristaking?|De bezetter sloeg de staking hard neer: er vielen doden en er werden mensen opgepakt.": {
"De Duitsers stopten na de staking met de vervolging van de Joden in Nederland.": "De vervolging ging juist door.",
"De staking zorgde ervoor dat Nederland binnen een paar maanden werd bevrijd.": "De bevrijding kwam pas in 1944–1945.",
"De stakers kregen hogere lonen en betere werktijden in de fabrieken.": "De stakers kregen geen betere lonen; ze werden gestraft."
},
"|Welke landen lagen achter het ijzeren gordijn waar Churchill over sprak?|Polen, Hongarije en Tsjecho-Slowakije": {
"Spanje, Portugal en Italië": "Spanje, Portugal en Italië lagen in het westen.",
"Noorwegen, Denemarken en het Verenigd Koninkrijk": "Noorwegen, Denemarken en het Verenigd Koninkrijk lagen in het westen.",
"Ierland, België en Nederland": "Ierland, België en Nederland lagen in het westen."
},
"|Welke afspraak hadden de Bataven volgens Tacitus met de Romeinen?|Ze betaalden geen belasting, maar leverden soldaten aan Rome.": {
"Ze betaalden extra belasting en hoefden niet te vechten.": "De bron zegt juist dat ze geen belasting betaalden.",
"Ze bewaakten de wapens van de Romeinen in hun dorpen.": "Ze leverden soldaten, geen opslag voor wapens.",
"Ze mochten niet in het Romeinse leger dienen.": "Ze waren juist bekende soldaten in het Romeinse leger."
},
"|Wat regelde deze wet uit 1874?|Kinderen onder de twaalf mochten niet in fabrieken werken.": {
"Alle kinderen moesten naar school.": "De leerplicht kwam pas in 1901.",
"Kinderen mochten voortaan maximaal acht uur per dag werken.": "De wet ging niet over het aantal uren.",
"Kinderen kregen een minimumloon.": "Er kwam geen minimumloon voor kinderen."
},
"|Waarom was deze wet maar een eerste stap tegen kinderarbeid?|Werk op het land en in de huishouding bleef toegestaan, en er was weinig controle.": {
"Er werkten in 1874 al bijna geen kinderen meer in de fabrieken van Nederland.": "Er werkten in 1874 nog veel kinderen in fabrieken.",
"De wet gold alleen voor kinderen boven de twaalf en niet voor jongere kinderen.": "De wet gold juist voor kinderen jonger dan twaalf.",
"Ouders kregen een boete als hun kind naar school ging in plaats van werken.": "Er was geen boete voor schoolgaan."
},
"|Hoeveel jaar zit er tussen 50 v.C. en 50 n.C.?|99 jaar, want er is geen jaar 0": {
"100 jaar, want 50 + 50 = 100": "Er is geen jaar 0; daardoor is het één jaar minder.",
"101 jaar, want je telt beide jaren mee": "Als je beide jaren meetelt, tel je het aantal jaartallen, niet de jaren ertussen.",
"0 jaar, want ze heffen elkaar op": "Jaren voor en na Christus heffen elkaar niet op."
},
"|In welke eeuw en in welk decennium viel de watersnoodramp van 1953?|In de 20e eeuw, in de jaren vijftig": {
"In de 19e eeuw, in de jaren vijftig": "1953 valt in de 20e eeuw (1901–2000).",
"In de 20e eeuw, in de jaren zestig": "1953 valt in de jaren vijftig.",
"In de 21e eeuw, in de jaren vijftig": "De 21e eeuw begon pas in 2001."
},
"|Waarom konden er na de overgang naar landbouw veel meer mensen op dezelfde plek leven?|Akkers en vee leverden per stuk grond meer voedsel op dan jagen en verzamelen.": {
"Boeren hoefden na het oogsten de rest van het jaar niet meer te werken.": "Boeren moesten het hele jaar werken.",
"Bij boeren kwamen helemaal geen ziektes meer voor.": "Ziektes bleven en verspreidden zich soms juist sneller.",
"Jagers-verzamelaars hadden de eerste steden al gebouwd.": "Jagers-verzamelaars bouwden geen steden."
},
"|Welke verandering in Nederland hoort bij de jaren zestig en zeventig?|De invloed van de kerken nam af en jongeren eisten meer inspraak.": {
"Vrouwen kregen voor het eerst kiesrecht voor de Tweede Kamer.": "Vrouwen kregen al in 1919 kiesrecht.",
"De eerste spoorlijn van Nederland werd aangelegd.": "De eerste spoorlijn kwam in 1839.",
"De Eerste Wereldoorlog kwam ten einde.": "De Eerste Wereldoorlog eindigde in 1918."
},
"|Waarom wordt de Koude Oorlog zo genoemd?|De VS en de Sovjet-Unie vochten nooit rechtstreeks tegen elkaar.": {
"Hij werd vooral in de winter en rond de Noordpool uitgevochten.": "De naam gaat niet over het weer.",
"Er werden alleen oude wapens uit de Tweede Wereldoorlog gebruikt.": "Er werden juist steeds nieuwe wapens gemaakt.",
"Beide landen hadden samen een vriendschapsverdrag gesloten.": "Ze waren tegenstanders."
},
"|Wat zegt deze bron over de mensen die de hunebedden bouwden?|Ze woonden op een vaste plek en konden samen grote klussen organiseren.": {
"Ze trokken als jagers rond en bleven nooit lang op dezelfde plek.": "Jagers die rondtrekken, bouwen geen zware graven.",
"Ze hadden al ijzeren werktuigen en paarden om stenen te slepen.": "IJzer en paarden kwamen pas later.",
"Ze bouwden de hunebedden als verdedigingsmuur tegen de Romeinen.": "De Romeinen kwamen pas duizenden jaren later."
},
"|Welk idee uit de Griekse oudheid herken je in deze bron?|Democratie: het bestuur is in handen van veel burgers.": {
"Monarchie: één koning bepaalt alles voor iedereen.": "Een koning alleen past niet bij bestuur door velen.",
"Oligarchie: een kleine groep rijke families regeert.": "Een oligarchie is bestuur door weinigen; Pericles zegt het tegendeel.",
"Theocratie: de priesters bepalen hoe het land wordt bestuurd.": "In de bron bestuurt het volk, geen priesters."
},
"|Waarom werden christenen volgens deze bron gestraft?|Ze weigerden te offeren aan de keizer en de Romeinse goden.": {
"Ze betaalden geen belasting aan de Romeinse staat.": "De bron noemt geen belasting.",
"Ze kwamen in opstand tegen het Romeinse leger.": "De christenen kwamen niet in opstand.",
"Ze weigerden Latijn te spreken in het openbaar.": "Het ging om het geloof, niet om de taal."
},
"|Wat laat deze bron zien over de kerstening van de Friezen?|Niet alle Friezen wilden het christendom: er was verzet.": {
"In 754 waren de meeste Friezen al vrijwillig christen geworden.": "De bron laat juist verzet zien: Bonifatius werd door Friezen gedood.",
"Bonifatius kwam naar Friesland om er handel te drijven.": "Bonifatius kwam om de Friezen te bekeren, niet voor handel.",
"De Friezen werden door Romeinse soldaten bekeerd.": "De Romeinen waren al eeuwen weg."
},
"|Bij welk stelsel past deze bron?|Het hofstelsel: een domein voorzag zo veel mogelijk in zijn eigen behoeften.": {
"Het leenstelsel: de koning gaf land in ruil voor trouw en legerdienst.": "Het leenstelsel gaat over land in ruil voor trouw; de bron gaat over zelf alles maken.",
"Het handelskapitalisme: kooplieden verkochten graan op markten ver weg.": "Handelskapitalisme past niet bij een domein dat alles zelf maakt.",
"Het gildestelsel: ambachtslieden in de stad maakten samen afspraken.": "Gilden horen bij de stad, niet bij een domein op het platteland."
},
"|Welke motieven voor de ontdekkingsreizen herken je in deze bron?|Het christendom verspreiden en nieuwe gebieden en mensen aan Spanje onderwerpen.": {
"Wetenschappelijk onderzoek doen naar de dieren en planten van verre landen.": "De bron noemt geen wetenschap.",
"Een nieuwe plek vinden voor Spanjaarden die door armoede moesten vertrekken.": "De bron gaat over geloof en verovering, niet over armoede.",
"Vrede sluiten met de volken die aan de overkant van de oceaan woonden.": "De bron gaat over onderwerping, niet over vrede."
},
"|Wat gaf deze afspraak de VOC?|Het alleenrecht op de handel met Azië voor de Republiek": {
"Het recht om in de Republiek belasting te heffen": "Belasting heffen deed de VOC niet in de Republiek.",
"De plicht om al haar winst aan de stadhouder te geven": "De VOC hield haar winst en keerde die uit aan aandeelhouders.",
"Het alleenrecht op de handel met Amerika en Afrika": "Amerika en Afrika waren voor de WIC."
},
"|Welk kenmerk van de Republiek zie je in deze bron?|De gewesten hielden veel eigen macht en werkten samen tegen de vijand.": {
"Er kwam een koning die de zeven gewesten voortaan samen ging besturen.": "De Republiek kreeg juist geen koning.",
"Iedereen in de gewesten moest voortaan katholiek worden.": "De bron zegt juist dat iedereen vrij blijft in zijn geloof.",
"De gewesten gaven al hun macht af aan de stad Amsterdam.": "De gewesten hielden hun eigen macht."
},
"|Wat beschrijft deze bron?|De omstandigheden op een slavenschip tijdens de overtocht naar Amerika": {
"Het werk van tot slaaf gemaakte mensen op een suikerplantage": "De bron gaat over de reis, niet over het werk op de plantage.",
"De gevangenneming van mensen door Europese soldaten in Afrika": "Het gaat om de overtocht, niet om het gevangennemen.",
"Het leven van matrozen op een schip van de VOC naar Azië": "Het gaat om gevangen Afrikanen, niet om matrozen van de VOC."
},
"|Wat betekent deze regel uit de grondwet van 1848?|Niet de koning, maar de ministers verantwoorden het beleid.": {
"De koning mag voortaan zelf alle wetten maken, zonder parlement.": "De koning kreeg juist minder macht.",
"De ministers worden voortaan rechtstreeks door het volk gekozen.": "Ministers worden niet gekozen door het volk.",
"De koning kan zijn ministers voortaan niet meer zelf benoemen.": "De koning benoemt de ministers nog steeds."
},
"|Welk kenmerk van het nationaalsocialisme zie je in deze bron?|Het idee dat mensen in rassen te verdelen zijn, met Joden als minderwaardig": {
"Het idee dat alle mensen gelijk zijn, welke afkomst ze ook hebben": "Het nationaalsocialisme was juist tegen gelijkheid.",
"Het idee dat de kerk het land moet besturen in plaats van de staat": "Het nationaalsocialisme wilde geen kerk aan de macht.",
"Het idee dat arbeiders de fabrieken samen moeten bezitten": "Dat is een idee uit het socialisme of communisme."
},
"|Welk doel had dit plan volgens de bron?|Een nieuwe oorlog tussen Frankrijk en Duitsland onmogelijk maken": {
"De Sovjet-Unie helpen om haar industrie op te bouwen": "De Sovjet-Unie deed niet mee.",
"Duitsland straffen voor de Tweede Wereldoorlog": "Het plan wilde samenwerken, niet straffen.",
"De Franse en Duitse kolenmijnen sluiten om het milieu in Europa te sparen": "Het ging om vrede, niet om het milieu."
},
"|Bij welke verandering in Nederland past deze bron?|De tweede feministische golf, waarin vrouwen gelijke kansen eisten": {
"De eerste feministische golf, waarin vrouwen kiesrecht eisten": "De eerste golf ging rond 1900 over kiesrecht.",
"De verzuiling, waarin elke groep een eigen wereld had": "De verzuiling past niet bij vrouwen die gelijke kansen eisen.",
"De wederopbouw, waarin iedereen hard werkte voor het land": "De wederopbouw was in de jaren vijftig."
},
"In oktober 1962 ontdekten Amerikaanse verkenningsvliegtuigen op Cuba lanceerplaatsen voor raketten uit de Sovjet-Unie. De VS legden een blokkade rond het eiland.|Waarom was deze crisis zo gevaarlijk?|De crisis kon uitlopen op een kernoorlog.": {
"Cuba dreigde de VS binnen te vallen met een groot leger.": "Cuba had geen leger om de VS binnen te vallen.",
"De Sovjet-Unie wilde het Panamakanaal veroveren.": "Het ging om kernraketten, niet om het Panamakanaal."
},
"|Bij welke ontwikkeling in de jaren zeventig past deze bron?|Mensen kregen meer aandacht voor het milieu en de grenzen van de aarde.": {
"Landen gingen juist meer steenkool gebruiken om sneller te groeien.": "Het rapport waarschuwt juist voor meer vervuiling.",
"De Koude Oorlog kwam ten einde.": "De Koude Oorlog eindigde pas rond 1990.",
"De verzuiling werd juist sterker.": "De verzuiling werd in de jaren zeventig juist zwakker."
},
"|Welke houding van Erasmus past bij deze bron?|Hij had kritiek op misstanden in de kerk, maar bleef katholiek.": {
"Hij wilde de katholieke kerk afschaffen en een nieuwe kerk stichten.": "Erasmus brak niet met de kerk; dat deed Luther.",
"Hij vond dat er in de kerk niets hoefde te veranderen.": "Erasmus spotte juist met misstanden."
},
"Bij Rijckholt in Zuid-Limburg hebben archeologen mijngangen gevonden waar mensen rond 4000 v.C. vuursteen uit de grond haalden.|Waarvoor gebruikten mensen in de prehistorie vuursteen vooral?|Om er scherpe werktuigen van te maken, zoals bijlen.": {
"Om er sieraden van te maken die ze als geld gebruikten.": "Vuursteen was geen geld.",
"Om er huizen en grafheuvels van te bouwen.": "Hunebedden zijn van zwerfkeien, niet van vuursteen."
},
"In een stad in de Republiek liet een ambtenaar verdachten oppakken en bracht hij hen voor de rechter. De schepenen deden daarna uitspraak.|Hoe heette deze functie?|Schout": {
"Burgemeester": "De burgemeester bestuurde de stad; hij bracht geen verdachten voor de rechter.",
"Stadhouder": "De stadhouder was legeraanvoerder van een gewest.",
"Raadpensionaris": "De raadpensionaris was een hoge ambtenaar van het gewest Holland."
},
"Vóór 1820 had bijna elke stad in Nederland eigen maten: een Amsterdamse el was korter dan een Brabantse el. Vanaf 1820 moest overal het metrieke stelsel gebruikt worden.|Welk gevolg had deze verandering voor de handel?|Kooplieden konden prijzen en hoeveelheden uit andere steden beter vergelijken.": {
"Kooplieden mochten geen handel meer drijven met het buitenland.": "Handel met het buitenland bleef gewoon mogelijk.",
"Alle prijzen en maten in het land werden vanaf toen door de koning zelf vastgesteld.": "De koning stelde de prijzen niet vast."
}
};
  ((window.TT && window.TT.vragen) || []).forEach(function (q) {
    var f = F[[q.ctx || '', q.v, q.goed].join('|')];
    if (f) q.fu = f;
  });
})();
