/* Uitleg per foute keuze ("waarom dit niet klopt") bij aardrijkskunde. Sleutel: context|vraag|goed antwoord. */
(function () {
  var F = {
"|Welke vraag is voorspellend?|Hoe hoog staat de zeespiegel aan de Nederlandse kust in 2100?": {
"Hoe hoog staat de zeespiegel bij Hoek van Holland nu?": "Dit vraagt naar hoe het nu is: een beschrijvende vraag.",
"Waarom stijgt de zeespiegel langs de Nederlandse kust?": "Een waarom-vraag zoekt een oorzaak: een verklarende vraag.",
"Welke dijken langs de kust moeten worden verhoogd?": "Dit vraagt wat we eraan moeten doen: een oplossende vraag."
},
"Je onderzoekt waarom er in de Randstad zoveel mensen wonen.|Welke informatie heb je het minst nodig?|De hoogte van de hoogste berg van Europa": {
"Hoeveel werk er is in de grote steden": "Werk is juist een belangrijke reden dat mensen naar de Randstad trekken.",
"Waar havens en snelwegen liggen": "Havens en snelwegen verklaren mede waarom bedrijven en mensen daar zitten.",
"Hoe de handelssteden zijn ontstaan": "De geschiedenis van de handelssteden verklaart waarom de steden daar groot werden."
},
"In Bangladesh zijn vaak overstromingen door de moessonregens en de grote rivierdelta.|Vanuit welk perspectief verklaar je dat?|Natuurlijk perspectief": {
"Economisch perspectief": "Economisch gaat over geld, werk en handel; regen en rivieren zijn natuur.",
"Politiek perspectief": "Politiek gaat over bestuur en beslissingen; daar gaat het hier niet om.",
"Sociaal-cultureel perspectief": "Sociaal-cultureel gaat over mensen en hun gewoonten, niet over regen en rivieren."
},
"Een kledingfabrikant verplaatst zijn productie van Nederland naar Vietnam omdat de lonen daar lager zijn.|Vanuit welk perspectief verklaar je dat?|Economisch perspectief": {
"Natuurlijk perspectief": "Natuurlijk gaat over klimaat, bodem en water; lonen horen daar niet bij.",
"Politiek perspectief": "Politiek gaat over wetten en bestuur; de fabrikant kiest hier om de kosten.",
"Sociaal-cultureel perspectief": "Sociaal-cultureel gaat over taal, geloof en gewoonten, niet over lonen."
},
"Na de Brexit kwamen er weer douanecontroles tussen het Verenigd Koninkrijk en de Europese Unie.|Vanuit welk perspectief verklaar je dat?|Politiek perspectief": {
"Natuurlijk perspectief": "Douanecontroles komen niet door het landschap of het klimaat.",
"Economisch perspectief": "Ze hebben wel economische gevolgen, maar de oorzaak is een politiek besluit.",
"Sociaal-cultureel perspectief": "Het gaat niet om gewoonten of cultuur, maar om een besluit van de regering."
},
"Rotterdam heeft een van de grootste havens van de wereld.|Welke algemene regel helpt dat te verklaren?|Grote havens ontstaan waar een rivier in zee uitkomt.": {
"Grote havens liggen altijd in de hoofdstad van een land.": "Rotterdam is niet de hoofdstad, en toch heeft het de grootste haven.",
"Grote havens liggen altijd in warme landen zonder ijs.": "Rotterdam ligt niet in een warm land; ijsvrij zijn is wel handig maar niet de regel.",
"Havens ontstaan waar het weinig regent en weinig waait.": "Weer speelt nauwelijks een rol; de ligging aan rivier en zee wel."
},
"|Wat is in de afgelopen honderd jaar sterk veranderd in het Nederlandse landschap?|Er zijn veel woonwijken en snelwegen bij gekomen.": {
"Er zijn veel meer veenmoerassen en hoogvenen gekomen.": "Veen is juist verdwenen: het is afgegraven en ontgonnen.",
"Nederland ligt nu hoger boven zeeniveau dan vroeger.": "Door bodemdaling ligt veel land juist lager dan vroeger.",
"Het klimaat is van gematigd naar tropisch veranderd.": "Het klimaat is iets warmer geworden, maar nog steeds gematigd."
},
"Quito, de hoofdstad van Ecuador, ligt bijna op de evenaar, op ongeveer 2850 meter hoogte.|Hoe is het klimaat daar?|Het hele jaar mild en koel, door de hoogte": {
"Het hele jaar heel heet en vochtig": "Heet en vochtig hoort bij laagland rond de evenaar; Quito ligt hoog.",
"Lange, koude winters met veel sneeuw": "Rond de evenaar zijn er geen echte seizoenen met koude winters.",
"Heel droog, zoals in een woestijn": "Quito krijgt genoeg regen; het is geen woestijn."
},
"Op een kaart met schaal 1 : 100.000 is de afstand tussen twee dorpen 4 cm.|Hoe ver is dat in werkelijkheid?|4 km": {
"400 m": "400 m zou 4 cm bij schaal 1 : 10.000 zijn.",
"40 km": "40 km zou 4 cm bij schaal 1 : 1.000.000 zijn.",
"0,4 km": "0,4 km is 400 m: je bent een stap te klein in het omrekenen."
},
"Op een kaart (noorden boven) ligt Groningen rechtsboven Utrecht.|In welke richting ligt Groningen vanuit Utrecht?|Noordoost": {
"Zuidwest": "Zuidwest is precies de andere kant op.",
"Noordwest": "Groningen ligt rechts van Utrecht, dus naar het oosten, niet het westen.",
"Zuidoost": "Rechts is oost, maar boven is noord, niet zuid."
},
"Op een kaart van een polder zie je dat de boerderijen netjes op een rij langs rechte wegen liggen.|Welk patroon is dat?|Lijnvormig": {
"Geconcentreerd": "Geconcentreerd betekent dat alles dicht op één plek bij elkaar ligt.",
"Willekeurig": "Een willekeurig patroon heeft geen orde; hier staan ze netjes op een rij.",
"Kringvormig": "Kringvormig betekent in een cirkel; hier gaat het om rechte lijnen."
},
"Op een bevolkingskaart van Egypte wonen bijna alle mensen in een smalle strook.|Hoe verklaar je dat?|Ze wonen langs de Nijl, want daar is water voor landbouw.": {
"Langs de kust en de rivier is het koeler dan elders.": "Het is in Egypte langs de Nijl niet echt koeler; het gaat om water.",
"De regering verbiedt mensen om in de woestijn te wonen.": "Er is geen verbod; de woestijn is gewoon te droog om van te leven.",
"In de woestijn liggen grote steden met veel werk.": "De grote steden, zoals Caïro, liggen juist ook langs de Nijl."
},
"Op veel wereldkaarten lijkt Groenland ongeveer even groot als Afrika, terwijl Afrika veel groter is.|Hoe komt dat?|Bij de mercatorprojectie worden gebieden bij de polen vergroot.": {
"Groenland is in werkelijkheid ongeveer even groot als Afrika.": "Afrika is in werkelijkheid ongeveer veertien keer zo groot als Groenland.",
"De kaartenmaker heeft een fout gemaakt bij het tekenen.": "Het is geen vergissing, maar een gevolg van de gekozen projectie.",
"Groenland ligt dichter bij de evenaar dan Afrika.": "Groenland ligt juist ver van de evenaar, dicht bij de Noordpool."
},
"Op 21 juni is het in Nederland de langste dag.|Hoe is het dan in Australië?|Daar is het winter en zijn de dagen kort.": {
"Daar is het ook de langste dag van het jaar.": "Australië ligt op het zuidelijk halfrond; daar zijn de seizoenen omgekeerd.",
"Daar is het dan lente en worden de dagen langer.": "Op 21 juni begint daar juist de winter, niet de lente.",
"Daar blijft het de hele dag donker.": "Alleen rond de Zuidpool blijft het dan de hele dag donker."
},
"Warschau ligt op ongeveer dezelfde breedte als Amsterdam, maar heeft koudere winters.|Waarom?|Amsterdam ligt dicht bij zee en de wind komt vaak van zee.": {
"Amsterdam ligt een stuk dichter bij de evenaar.": "Warschau en Amsterdam liggen ongeveer even ver van de evenaar.",
"Warschau ligt veel hoger, midden in de bergen.": "Warschau ligt in een vlakte, niet in de bergen.",
"In Warschau schijnt de zon in de winter minder.": "De zon schijnt op dezelfde breedte ongeveer even lang; het verschil zit in de zee."
},
"|Waarom is het in de Sahara zo droog?|Er ligt vaak hoge luchtdruk, waarbij dalende lucht weinig wolken vormt.": {
"Er waait bijna altijd een vochtige wind vanaf de zee.": "Bij een vochtige zeewind zou het juist vaak regenen.",
"De Sahara ligt heel hoog, waardoor wolken eronder blijven.": "De Sahara ligt grotendeels laag; wolken komen er gewoon overheen.",
"De Sahara ligt precies op de evenaar, waar het nooit regent.": "Op de evenaar regent het juist veel; de Sahara ligt bij de keerkring."
},
"|Wat is een gevolg van klimaatverandering voor Nederland?|De zeespiegel stijgt en er vallen vaker heftige buien.": {
"De winters worden steeds kouder en langer.": "Door opwarming worden winters juist zachter.",
"De Noordzee wordt steeds minder zout.": "Door smeltend landijs wordt het zeewater eerder iets minder zout, maar dat is geen merkbaar gevolg voor Nederland.",
"Nederland komt door het warme weer hoger te liggen.": "Warm weer laat het land niet stijgen; de zee stijgt juist."
},
"Op de weerkaart van vanavond nadert vanaf de Atlantische Oceaan een lagedrukgebied.|Wat voor weer kun je morgen verwachten?|Wolken, wind en regen, omdat de lucht opstijgt": {
"Zonnig en windstil, omdat de lucht daalt": "Dalende lucht en zonnig weer horen bij een hogedrukgebied.",
"Altijd sneeuw, ook in de zomer": "De temperatuur bepaalt of er sneeuw ligt; in de zomer valt er geen sneeuw.",
"Mist die de hele dag blijft liggen": "Mist hoort eerder bij windstil hogedrukweer."
},
"Op een kaart van Noord-Holland zie je ten noorden van Amsterdam een gebied met kaarsrechte wegen en sloten. Het ligt een paar meter onder zeeniveau en heet de Beemster.|Waarom heeft de Beemster rechte wegen, rechte sloten en rechthoekige kavels?|Het is een drooggemalen meer dat volgens een plan is ingedeeld.": {
"De boeren hebben de sloten in de loop der eeuwen zelf gegraven.": "Sloten die boeren in de loop van de eeuwen groeven, lopen vaak krom.",
"Het is zo ontstaan door de wind die het zand verplaatste.": "Wind verplaatst zand in duinen, maar maakt geen rechte sloten.",
"Het is een oude rivierbedding die vanzelf droog is gevallen.": "Een rivierbedding is juist kronkelig."
},
"|Welk grondgebruik is typisch voor het veenweidelandschap, bijvoorbeeld rond Gouda?|Grasland voor melkkoeien": {
"Bollenteelt op zandgrond": "Bollen groeien op zandgrond, vooral achter de duinen.",
"Grote bossen met dennen": "Dennenbossen groeien op droge zandgrond, niet op natte veengrond.",
"Fruitteelt in boomgaarden": "Fruit groeit vooral op rivierklei, zoals in de Betuwe."
},
"|Waarom wonen er zoveel mensen in de Randstad?|Er is veel werk en er zijn goede verbindingen.": {
"Er is veel ruimte en weinig bebouwing.": "De Randstad is juist dichtbebouwd met weinig ruimte.",
"Het is er hoger en droger dan in de rest van het land.": "De Randstad ligt laag, deels onder zeeniveau."
},
"|Wat verklaart vooral dat er in Bangladesh zoveel mensen wonen?|Vruchtbare rivierklei en een klimaat waarin veel rijst groeit": {
"Veel olie en gas in de bodem van het land": "Olie en gas verklaren niet dat er zoveel mensen wonen.",
"Een koel klimaat met weinig ziekten": "Bangladesh heeft een warm, vochtig klimaat.",
"Veel hooggebergte met mijnen en fabrieken": "Bangladesh is vooral laag en vlak, geen hooggebergte."
},
"|Wat is een oorzaak van vergrijzing in Nederland?|Mensen leven langer en er worden minder kinderen geboren.": {
"Er komen veel jonge migranten naar Nederland.": "Jonge migranten maken de bevolking juist jonger.",
"De kindersterfte is de laatste jaren gestegen.": "De kindersterfte is in Nederland heel laag en daalt nog.",
"Mensen gaan steeds eerder met pensioen.": "Eerder met pensioen gaan verandert de leeftijdsopbouw niet."
},
"|In welke fase van de demografische transitie groeit de bevolking het snelst?|Als de sterfte al gedaald is, maar de geboorte nog hoog is": {
"Als het geboortecijfer en het sterftecijfer allebei hoog zijn": "Als beide hoog zijn, compenseren ze elkaar en groeit de bevolking langzaam.",
"Als het geboortecijfer en het sterftecijfer allebei laag zijn": "Als beide laag zijn, groeit de bevolking nauwelijks.",
"Als het geboortecijfer lager is dan het sterftecijfer": "Dan krimpt de bevolking juist."
},
"|Welke factor is een pushfactor bij migratie?|Oorlog in het land waar je woont": {
"Werk in het land waar je naartoe gaat": "Werk in het nieuwe land trekt je aan: een pullfactor.",
"Familie in het nieuwe land": "Familie in het nieuwe land trekt je aan: een pullfactor.",
"Goed onderwijs in het nieuwe land": "Goed onderwijs in het nieuwe land is een pullfactor."
},
"Tussen 1970 en 1990 groeide Zoetermeer van ongeveer 25.000 naar bijna 100.000 inwoners.|Waarom groeiden plaatsen als Almere, Purmerend en Zoetermeer in die tijd zo snel?|Gezinnen wilden ruimer wonen en de overheid wees groeikernen aan.": {
"Er werden grote fabrieken gebouwd die veel nieuw werk gaven.": "Groeikernen waren vooral woonplaatsen; veel mensen werkten in de grote stad.",
"Mensen wilden dichter bij de zee en het strand wonen.": "Almere, Purmerend en Zoetermeer liggen niet aan zee.",
"De grote steden waren leeggelopen door de oorlog.": "De grote steden waren na de oorlog vol, niet leeg."
},
"|Wat is een oorzaak van files rond de grote steden?|Veel mensen wonen buiten de stad en werken erin.": {
"Er wonen te weinig mensen in de Randstad.": "Er wonen juist heel veel mensen in de Randstad.",
"Er rijden te veel treinen tussen de steden.": "Treinen halen juist auto’s van de weg.",
"Steden hebben te veel parken en te weinig wegen.": "Het gaat om de vele auto’s van mensen die heen en weer reizen."
},
"Op een hete zomerdag is het ’s avonds in het centrum van Rotterdam een paar graden warmer dan in de weilanden buiten de stad.|Waarom is het in de stad warmer dan op het platteland?|Steen en asfalt houden warmte vast; er is weinig groen.": {
"In de stad schijnt de zon feller dan op het platteland.": "De zon schijnt op dezelfde dag in stad en land even fel.",
"In de stad waait het altijd harder door de hoge gebouwen.": "Harde wind koelt juist af.",
"In de stad ligt de grond hoger, dichter bij de zon.": "Het hoogteverschil is te klein om iets uit te maken."
},
"|Hoe zijn de banen in een rijk land als Nederland verdeeld over de sectoren?|De meeste mensen werken in de dienstverlening.": {
"De meeste mensen werken in de landbouw en visserij.": "In landbouw en visserij werkt maar een klein deel, ongeveer 2%.",
"De meeste mensen werken in fabrieken en in de bouw.": "Industrie en bouw zijn kleiner dan de dienstensector.",
"Alle sectoren zijn ongeveer even groot.": "De dienstensector is veruit het grootst."
},
"|Waarom ligt er bij Rotterdam veel (petro)chemische industrie?|Grondstoffen komen per schip binnen en worden daar meteen verwerkt.": {
"Rotterdam heeft eigen olievelden onder de stad.": "Nederland heeft geen grote olievelden onder Rotterdam; de olie komt per schip.",
"In Rotterdam zijn de lonen het laagst van heel Europa.": "De lonen in Nederland zijn juist hoog.",
"Fabrieken mogen in Nederland alleen aan de kust staan.": "Er is geen regel dat fabrieken aan de kust moeten staan."
},
"Op het label van een T-shirt uit een Nederlandse winkel staat: “Made in Bangladesh”.|Waarom worden veel kleren gemaakt in landen als Bangladesh?|De lonen zijn er laag en vervoer over de wereld is goedkoop.": {
"Daar groeit alle katoen ter wereld.": "Katoen groeit in veel landen, vooral in India, China en de VS.",
"Kleren kunnen alleen in warme landen gemaakt worden.": "Kleren kun je overal maken; de lage lonen geven de doorslag."
},
"|Wat is een gevolg van globalisering voor Nederland?|Rotterdam en Schiphol werden knooppunten in de wereldhandel.": {
"Nederland importeert bijna niets meer uit het buitenland.": "Nederland importeert juist heel veel.",
"Er wordt minder gehandeld dan vroeger met andere landen.": "Door globalisering wordt er juist meer gehandeld.",
"Bijna alle fabrieken ter wereld zijn naar Nederland verhuisd.": "De meeste fabrieken staan in Azië, niet in Nederland."
},
"|Wat is een oorzaak van armoede in veel minder ontwikkelde landen?|Ze verkopen vooral goedkope, onbewerkte grondstoffen.": {
"Ze hebben te veel fabrieken en te weinig boeren.": "Arme landen hebben juist weinig fabrieken en veel boeren.",
"Ze hebben een te koud klimaat voor landbouw.": "De meeste arme landen liggen in warme gebieden waar landbouw wel kan.",
"Ze hebben te weinig inwoners om werk te doen.": "Veel arme landen hebben juist een snel groeiende bevolking."
},
"In Niger, in de Sahel, krijgt een vrouw gemiddeld zes of meer kinderen. De meeste gezinnen leven van de landbouw.|Waarom hebben veel arme boerengezinnen op het platteland veel kinderen?|Kinderen helpen mee op het land en zorgen later voor hun ouders.": {
"Ouders krijgen een uitkering van de staat per kind.": "In arme landen is er meestal geen kinderbijslag van de staat.",
"Er is genoeg geld voor grote huizen met veel kamers.": "Arme gezinnen hebben juist kleine huizen.",
"Kinderen hoeven op het platteland niet naar school.": "Kinderen gaan er vaak wel naar school; het gaat om hun hulp op het land."
},
"|Waarom hebben veel Afrikaanse landen rechte grenzen?|Europese landen trokken ze in de koloniale tijd op de kaart.": {
"Afrika is bijna overal vlak, dus rechte grenzen zijn makkelijk.": "Afrika heeft veel bergen en rivieren; dat verklaart de rechte lijnen niet.",
"De Afrikaanse volken kozen zelf voor rechte grenzen.": "De grenzen werden over de hoofden van de volken heen getrokken.",
"De grenzen volgen de lijnen van de klimaatzones.": "Rechte grenzen volgen vaak lengte- of breedtegraden, niet de klimaatzones."
},
"In Barcelona en de rest van Catalonië spreken veel mensen Catalaans. In 2017 stemde een deel van de Catalanen in een referendum voor onafhankelijkheid.|Waarom willen veel Catalanen meer zelfbestuur of onafhankelijkheid van Spanje?|Ze hebben een eigen taal, geschiedenis en cultuur.": {
"Catalonië is het armste deel van Spanje.": "Catalonië is juist een van de rijkste delen van Spanje.",
"In Catalonië mag geen Spaans worden gesproken.": "In Catalonië spreekt bijna iedereen ook Spaans; dat is niet verboden."
},
"|Wat is een voordeel van de Schengenzone?|Geen paspoortcontrole aan de binnengrenzen": {
"Overal betalen met dezelfde munt": "Eén munt is de euro; die hoort niet bij Schengen.",
"Gratis openbaar vervoer in alle landen": "Openbaar vervoer is niet gratis door Schengen.",
"Overal zonder rijbewijs mogen rijden": "Je hebt in elk land een rijbewijs nodig."
},
"|Welke godsdienst is de grootste in Indonesië?|De islam": {
"Het hindoeïsme": "Het hindoeïsme is groot op Bali, maar niet in heel Indonesië.",
"Het christendom": "Er wonen christenen in Indonesië, maar ze zijn een minderheid.",
"Het boeddhisme": "Het boeddhisme is in Indonesië een kleine godsdienst."
},
"|Hoe zijn de Alpen ontstaan?|Door de botsing van de Afrikaanse en de Euraziatische plaat": {
"Door een enorme vulkaanuitbarsting in de ijstijd": "De Alpen zijn geen vulkanen; ze zijn opgeplooid gesteente.",
"Doordat de zee er dikke lagen zand afzette": "Afzetting van zand maakt lagen, maar geen hooggebergte.",
"Doordat landijs alle gesteenten opstuwde": "Landijs heeft de dalen uitgeslepen, maar het gebergte niet gemaakt."
},
"|Waarom zijn er in IJsland veel vulkanen?|IJsland ligt waar twee platen uit elkaar bewegen.": {
"IJsland ligt vlak bij de evenaar, waar het warm is.": "IJsland ligt juist ver van de evenaar, vlak onder de poolcirkel.",
"IJsland ligt midden op één stevige plaat.": "Midden op één plaat zijn er juist weinig vulkanen.",
"Het ijs op IJsland verwarmt de bodem eronder.": "IJs verwarmt de bodem niet; de warmte komt uit de diepte."
},
"|Hoe is een rivierdelta, zoals die van de Rijn en de Maas, ontstaan?|De rivier zette bij de monding zand en klei af.": {
"Door een aardbeving": "Een aardbeving maakt geen nieuw land met lagen zand en klei.",
"Doordat landijs het gebied uitschuurde": "Landijs schuurt juist dalen uit; een delta ontstaat door afzetting."
},
"|Welke maatregel beperkt de schade bij aardbevingen?|Gebouwen aardbevingsbestendig bouwen": {
"Meer gebouwen van baksteen zonder versteviging": "Baksteen zonder versteviging stort juist snel in.",
"Dijken verhogen": "Dijken helpen tegen water, niet tegen trillende grond."
},
"Sinds de jaren negentig zijn er in de provincie Groningen honderden aardbevingen geweest. Duizenden huizen hebben schade.|Waardoor ontstaan deze aardbevingen?|Door de winning van aardgas uit de bodem": {
"Groningen ligt op de grens van twee aardplaten.": "Nederland ligt midden op de Euraziatische plaat.",
"Er liggen oude vulkanen onder Groningen.": "Onder Groningen liggen geen vulkanen.",
"Door de sterke getijden in de Waddenzee.": "Eb en vloed laten de grond niet beven."
},
"|Wat is een nadeel van fossiele brandstoffen?|Bij verbranding komt CO₂ vrij en de voorraden raken op.": {
"Ze werken alleen als het waait of de zon schijnt.": "Dat is een nadeel van zon en wind.",
"Ze leveren geen warmte, alleen elektriciteit.": "Fossiele brandstoffen leveren juist ook veel warmte, bijvoorbeeld in cv-ketels."
},
"|Wat is het verband tussen welvaart en energieverbruik?|Rijke landen gebruiken per inwoner veel meer energie.": {
"Arme landen gebruiken per inwoner de meeste energie.": "Arme landen gebruiken per inwoner juist weinig energie.",
"Er is geen enkel verband tussen welvaart en energie.": "Er is wel een duidelijk verband: meer welvaart gaat samen met meer energie.",
"Alle landen gebruiken per inwoner evenveel energie.": "Het verschil per inwoner is tussen landen juist heel groot."
},
"|Waarom betekent meer energieverbruik niet altijd meer welzijn?|Welzijn gaat ook over gezondheid en schone lucht.": {
"Welzijn en welvaart betekenen precies hetzelfde.": "Welvaart gaat over geld en spullen; welzijn ook over gezondheid en geluk.",
"Energie heeft geen invloed op het leven van mensen.": "Energie heeft wel invloed, bijvoorbeeld via warmte, licht en vervoer."
},
"|Waarom is Nederland gestopt met gaswinning uit het Groningenveld?|De gaswinning veroorzaakte aardbevingen en schade aan huizen.": {
"Het gas in het Groningenveld was helemaal op.": "Er zit nog gas in het veld; het werd gestopt vanwege de bevingen.",
"Gas mag in Europa niet meer gebruikt worden.": "Gas wordt in Europa nog volop gebruikt.",
"Het gasveld lag onder een beschermd natuurgebied.": "De reden was de schade door aardbevingen, niet natuurbescherming."
},
"Boeren in de polders van West-Nederland merken dat hun slootwater en hun grond steeds zouter worden.|Waardoor komt dat?|Door zeespiegelstijging en bodemdaling komt zout water omhoog.": {
"Er wordt in de winter veel zout gestrooid op de wegen.": "Strooizout komt vooral langs wegen terecht, niet in hele polders.",
"Het regent steeds vaker zout water boven het land.": "Regenwater is zoet.",
"Rivieren voeren zout aan vanuit de bergen.": "Rivieren brengen zoet water aan."
},
"Elk jaar spuiten schepen langs de Nederlandse kust miljoenen kubieke meters zand op het strand en vlak voor de kust.|Waarom gebeurt dit?|Om de kustlijn op zijn plek te houden": {
"Om meer stranden voor toeristen te maken": "Mooie stranden zijn een bijeffect, maar niet het doel.",
"Om het zeewater langs de kust zouter te maken": "Het zeewater verandert er niet door.",
"Om nieuwe eilanden te maken voor woningen": "Het zand blijft langs de kust; er komen geen nieuwe eilanden."
},
"|Welke maatregel hoort bij Ruimte voor de Rivier?|Dijken landinwaarts verleggen, zodat de rivier meer ruimte heeft": {
"De rivier smaller maken met hoge betonnen muren": "Smaller maken geeft de rivier juist minder ruimte.",
"De rivier in de steden helemaal overkappen": "Overkappen maakt de rivier niet breder.",
"Meer huizen bouwen in de uiterwaarden langs de rivier": "Bouwen in de uiterwaarden neemt ruimte van de rivier af."
},
"Bij Lobith, waar de Rijn Nederland binnenkomt, staat het water in het voorjaar vaak hoog.|Waardoor komt dat?|Smeltwater uit de Alpen en veel regen komen samen.": {
"De zee duwt het water elk voorjaar de rivier op.": "De zee duwt niet tot Lobith; dat ligt ver landinwaarts.",
"Er wordt dan minder water uit de rivier gepompt.": "Er wordt niet zoveel water opgepompt dat het verschil maakt.",
"In het voorjaar verdampt er helemaal geen water.": "Er verdampt altijd water; het gaat om de grote aanvoer."
},
"|Hoe verklaar je het patroon op de kaart het best?|In het westen liggen de grote steden met veel werk, havens en voorzieningen.": {
"In het westen is de grond hoger en dus veiliger om te wonen.": "Het westen is juist laag; veel land ligt daar onder zeeniveau.",
"In het oosten is het klimaat te koud voor veel mensen.": "Het klimaat in het oosten verschilt nauwelijks van dat in het westen.",
"In het oosten mag de overheid geen nieuwe huizen bouwen.": "Ook in het oosten wordt gebouwd; er is geen verbod op nieuwe huizen."
},
"|Welke provincie zit volgens de kaart in dezelfde klasse als Noord-Brabant?|Gelderland": {
"Overijssel": "Overijssel heeft minder dan 400 inwoners per km² en valt in de laagste klasse.",
"Utrecht": "Utrecht heeft de donkerste kleur: meer dan 900 inwoners per km².",
"Zeeland": "Zeeland is dunbevolkt en valt in de laagste klasse."
},
"|Bij welk klimaat hoort deze klimaatgrafiek?|Gematigd zeeklimaat": {
"Landklimaat": "Een landklimaat heeft koude winters onder 0 °C; hier blijven de winters zacht.",
"Middellandse Zeeklimaat": "Het Middellandse Zeeklimaat heeft hete, droge zomers; hier regent het juist in de zomer.",
"Steppeklimaat": "Een steppeklimaat is droog; hier valt in elke maand ruim regen."
},
"|Bij welk klimaat hoort deze klimaatgrafiek?|Landklimaat": {
"Gematigd zeeklimaat": "Bij een zeeklimaat blijven de winters zacht; hier vriest het maandenlang.",
"Poolklimaat": "Bij een poolklimaat wordt het ook in de zomer niet warm; hier is het in juli 19 °C.",
"Woestijnklimaat": "Een woestijnklimaat is heel droog; hier valt in elke maand regen."
},
"|Hoeveel scheelt de temperatuur ongeveer tussen de warmste en de koudste maand?|Ongeveer 25 °C": {
"Ongeveer 13 °C": "13 °C is het verschil tussen juli en april, niet tussen de warmste en de koudste maand.",
"Ongeveer 19 °C": "19 °C is de temperatuur in juli; je moet het verschil met januari (−6 °C) nemen.",
"Ongeveer 6 °C": "6 °C is de koudste temperatuur zonder minteken; het verschil is 19 − (−6)."
},
"|Wat valt op aan de temperatuur in deze grafiek?|Die is het hele jaar bijna even hoog.": {
"Die is in de zomer veel hoger dan in de winter.": "De lijn is bijna vlak; er is geen duidelijke zomer of winter.",
"Die zakt in de winter onder het vriespunt.": "De laagste temperatuur is 26 °C; het vriest hier nooit.",
"Die is het hoogst in de maanden met de minste regen.": "De temperatuur is in alle maanden bijna gelijk, ook in de droogste."
},
"|Bij welk klimaat hoort deze klimaatgrafiek?|Middellandse Zeeklimaat": {
"Gematigd zeeklimaat": "Een zeeklimaat heeft een natte zomer; hier is de zomer juist droog.",
"Woestijnklimaat": "In een woestijnklimaat valt bijna nergens regen; hier valt in de winter veel.",
"Moessonklimaat": "Bij een moessonklimaat valt de meeste regen in de zomer; hier is dat andersom."
},
"|In welke periode valt er bij deze plaats de meeste neerslag, en waardoor komt dat?|Van juni tot september, door de natte zomermoesson vanaf zee": {
"Van december tot maart, door stormen vanaf de oceaan": "Van december tot maart valt hier bijna geen regen.",
"Het hele jaar evenveel, door de hoge temperatuur": "De neerslag is helemaal niet gelijk verdeeld: de zomer is heel nat.",
"Van juni tot september, door droge wind uit het binnenland": "De periode klopt, maar droge wind uit het binnenland brengt geen regen."
},
"|Ligt plaats V op het noordelijk of op het zuidelijk halfrond?|Zuidelijk halfrond, want het is in januari het warmst.": {
"Noordelijk halfrond, want het is in juli het warmst.": "Het is hier juist in juli het koudst; dan is het winter op het zuidelijk halfrond.",
"Zuidelijk halfrond, want er valt veel regen in maart.": "De plaats ligt wel op het zuidelijk halfrond, maar de regen in maart is niet het bewijs.",
"Noordelijk halfrond, want het vriest nooit.": "Dat het nooit vriest, zegt niets over het halfrond."
},
"|Welk land is waarschijnlijk een arm land met een snel groeiende bevolking?|Land P, want er zijn veel kinderen en weinig ouderen.": {
"Land Q, want er zijn veel ouderen en weinig kinderen.": "Veel ouderen en weinig kinderen past bij een rijk land met een krimpende groei.",
"Land P, want er zijn meer vrouwen dan mannen.": "Land P klopt, maar het verschil tussen mannen en vrouwen is niet de reden.",
"Land Q, want de piramide is in het midden het breedst.": "Een piramide die in het midden breed is, hoort bij weinig geboorten, niet bij snelle groei."
},
"|Wat laat de piramide van land Q zien?|Vergrijzing en ontgroening": {
"Een geboortegolf": "Bij een geboortegolf zie je een brede band bij één leeftijdsgroep jonge kinderen; hier zijn de jongste groepen smal.",
"Een hoge kindersterfte": "Hoge kindersterfte geeft een brede basis die snel smaller wordt; die zie je bij land Q niet.",
"Veel jonge migranten": "Jonge migranten maken de groepen van 20 tot 35 jaar breder; hier zijn de oudere groepen het breedst."
},
"|In welke fase van de demografische transitie zit land Q waarschijnlijk?|De laatste fase: geboorte en sterfte zijn allebei laag.": {
"De eerste fase: geboorte en sterfte zijn allebei hoog.": "In de eerste fase is de piramide onderaan heel breed; bij land Q is die juist smal.",
"De tweede fase: de sterfte daalt, de geboorte blijft hoog.": "In de tweede fase zijn er veel kinderen; land Q heeft er juist weinig.",
"De derde fase: de geboorte stijgt weer snel.": "In de derde fase daalt de geboorte; die stijgt niet weer snel."
},
"|Hoeveel keer zo groot werd de wereldbevolking ongeveer tussen 1900 en 2000?|Bijna 4 keer zo groot": {
"Ongeveer 2 keer zo groot": "Van 1,6 naar 6,1 miljard is meer dan 2 keer zo groot.",
"Ongeveer 6 keer zo groot": "6 keer zo groot zou ongeveer 9,6 miljard zijn; dat werd het niet.",
"Ongeveer 10 keer zo groot": "10 keer zo groot zou 16 miljard zijn; zo groot is de wereldbevolking nooit geweest."
},
"|Wanneer woonden er volgens de grafiek voor het eerst meer mensen in steden dan op het platteland?|Tussen 2000 en 2020": {
"Tussen 1950 en 1975": "In 1975 woonde 38% in steden; dat is nog geen helft.",
"Tussen 1975 en 2000": "In 2000 was het 47%; dat is net nog geen helft.",
"Na 2020": "In 2020 was het al 56%, dus het omslagpunt lag eerder."
},
"|In welke periode groeide de bevolking van Nederland per jaar het snelst?|1950–1975": {
"1900–1950": "Van 1900 tot 1950 groeide de bevolking 4,9 miljoen in 50 jaar: minder per jaar.",
"1975–2000": "Van 1975 tot 2000 groeide de bevolking 2,3 miljoen in 25 jaar: minder per jaar.",
"2000–2024": "Van 2000 tot 2024 groeide de bevolking 2 miljoen in 24 jaar: minder per jaar."
},
"|Wat kun je uit de tabel afleiden?|Land K is waarschijnlijk arm, want de meeste mensen werken in de landbouw.": {
"Land L is waarschijnlijk arm, want er werken weinig mensen in de industrie.": "In land L werkt bijna iedereen in de diensten; dat past bij een rijk land.",
"Land K heeft meer fabrieken dan land L.": "Land K heeft maar 10% in de industrie, land L 17%; K heeft dus niet meer fabrieken.",
"In land L is er geen landbouw.": "Ook in land L werkt 2% in de landbouw; dat is weinig, maar niet nul."
},
"|In welke sector werkt in land L het grootste deel van de mensen?|In de tertiaire en quartaire sector": {
"In de primaire sector": "In de primaire sector (landbouw en visserij) werkt in land L maar 2%.",
"In de secundaire sector": "In de secundaire sector (industrie) werkt in land L 17%.",
"In de industrie en de landbouw samen": "Industrie en landbouw samen zijn 19%; de diensten zijn met 81% veel groter."
},
"|Waarom krijgen vrouwen in land A gemiddeld veel meer kinderen dan in land C?|Kinderen helpen mee op het land en zorgen later voor hun ouders.": {
"In land A zijn de huizen groter dan in land C.": "De grootte van de huizen verklaart niet waarom gezinnen groter zijn.",
"In land A hoeven kinderen niet naar school.": "Ook in arme landen gaan veel kinderen naar school; dat is niet de verklaring.",
"De mensen in land A worden ouder.": "De mensen in land A worden juist minder oud (62 jaar)."
},
"|Met hoeveel inwoners groeide deze gemeente in één jaar?|500": {
"200": "200 is alleen geboren min overleden; je moet ook de verhuizingen meetellen.",
"1100": "1100 is 800 + 500 − 200; immigratie telt op en emigratie trekt af.",
"3500": "3500 is alles bij elkaar opgeteld; vertrek en sterfte moet je aftrekken."
},
"|Welk deel van de elektriciteit in land M komt uit duurzame (hernieuwbare) bronnen?|25%": {
"30%": "30% is aardgas; dat is een fossiele brandstof.",
"15%": "15% is alleen wind; zon telt ook mee.",
"55%": "55% is steenkool plus wind en zon; steenkool is niet duurzaam."
},
"|Aan welke kant is deze heuvel het steilst?|Aan de oostkant": {
"Aan de westkant": "Aan de westkant liggen de hoogtelijnen ver uit elkaar: daar is de helling flauw.",
"Aan de noordkant": "Aan de noordkant liggen de lijnen niet het dichtst bij elkaar.",
"Overal even steil": "De afstand tussen de lijnen verschilt; de heuvel is dus niet overal even steil."
},
"Op een kaart met schaal 1 : 250.000 meet je 6 cm tussen twee steden.|Hoe ver is dat in werkelijkheid?|15 km": {
"1,5 km": "Je bent een nul vergeten: 6 × 250.000 cm = 1.500.000 cm = 15 km.",
"150 km": "Je hebt een nul te veel; 1.500.000 cm is 15 km, niet 150 km.",
"25 km": "1 cm op de kaart is 2,5 km; 6 cm is dus 6 × 2,5 = 15 km."
},
"Twee steden liggen 30 km uit elkaar. Op de kaart is dat 6 cm.|Wat is de schaal van de kaart?|1 : 500.000": {
"1 : 50.000": "30 km = 3.000.000 cm; gedeeld door 6 is dat 500.000, niet 50.000.",
"1 : 5.000.000": "Er is een nul te veel: 3.000.000 cm gedeeld door 6 is 500.000.",
"1 : 180.000": "Je deelt de echte afstand in cm door de kaartafstand: 3.000.000 : 6 = 500.000."
},
"Sinds ongeveer 1990 groeien steden als Amsterdam en Utrecht weer, vooral door jongeren en hoogopgeleiden die er gaan wonen.|Hoe heet dit?|Re-urbanisatie": {
"Suburbanisatie": "Bij suburbanisatie trekken mensen juist de stad uit naar de randgemeenten.",
"Globalisering": "Globalisering gaat over de wereld die steeds meer verbonden raakt, niet over wonen in de stad.",
"Ontvolking": "Bij ontvolking loopt een gebied leeg; deze steden groeien juist."
},
"|Wat is een gevolg van gentrificatie in een oude stadswijk?|Huizen worden duurder, waardoor mensen met weinig geld vertrekken.": {
"Huizen worden goedkoper, waardoor er meer studenten komen.": "Bij gentrificatie worden de huizen juist duurder.",
"Het aantal winkels in de wijk wordt steeds kleiner.": "Er komen vaak juist meer winkels, cafés en restaurants bij.",
"Er komen minder mensen met een hoog inkomen wonen.": "Er komen juist meer mensen met een hoog inkomen wonen."
},
"Een gemeente wil hittestress in een stenige stadswijk verminderen.|Welke maatregel helpt het meest?|Meer bomen en groen, en minder verharde pleinen": {
"Meer parkeerplaatsen van donker asfalt aanleggen": "Donker asfalt houdt de warmte juist vast en maakt de wijk heter.",
"De straatverlichting in de nacht uitzetten": "Straatverlichting geeft bijna geen warmte; dat helpt niet tegen hitte.",
"In alle huizen een airco laten plaatsen": "Airco koelt binnen, maar blaast warmte naar buiten; de wijk wordt er niet koeler van."
},
"|Waarom waait het aan de kust vaak harder dan verder landinwaarts?|Boven zee remt niets de wind af, boven land wel.": {
"Aan de kust is de luchtdruk altijd laag.": "De luchtdruk aan de kust is niet altijd laag; die wisselt met het weer.",
"De zee maakt de lucht warmer.": "Een warmere zee verklaart niet waarom het aan de kust harder waait.",
"Landinwaarts liggen de hoogste bergen van Nederland.": "Nederland heeft landinwaarts geen bergen; bomen en gebouwen remmen de wind."
},
"|Wat verwacht het KNMI door klimaatverandering voor het weer in Nederland?|Vaker droge zomers en vaker zware regenbuien": {
"Strengere winters met meer sneeuw": "Het KNMI verwacht juist zachtere winters met minder sneeuw.",
"Een lagere zeespiegel langs de kust": "De zeespiegel stijgt juist door klimaatverandering.",
"Minder water in de rivieren in de winter": "In de winter verwacht het KNMI juist meer water in de rivieren, door meer regen."
},
"|Waarom stijgt de zeespiegel als de aarde opwarmt?|Landijs smelt en warmer zeewater zet uit.": {
"Er valt meer regen boven de oceanen.": "Meer regen boven zee laat de zeespiegel niet stijgen; dat water kwam al uit de zee.",
"Rivieren voeren meer zand naar zee.": "Zand in zee verandert de zeespiegel nauwelijks.",
"Drijvend zee-ijs smelt en neemt meer ruimte in.": "Drijvend ijs ligt al in het water; als het smelt, stijgt de zee daar bijna niet van."
},
"|Waarom vallen er bij een even sterke aardbeving in een arm land vaak meer doden dan in een rijk land?|Huizen zijn minder stevig gebouwd en er is minder hulp.": {
"De aardbevingen in arme landen duren altijd langer.": "Hoe rijk een land is, bepaalt niet hoe lang een aardbeving duurt.",
"In arme landen wonen de mensen dichter bij vulkanen.": "Een aardbeving heeft weinig met vulkanen te maken; de zwakke huizen zijn het probleem.",
"In rijke landen zijn de aardbevingen minder diep.": "De plaatgrens bepaalt hoe diep een aardbeving is, niet hoe rijk een land is."
},
"|Hoe ontstaat een delta?|Een rivier zet zand en klei af waar ze langzaam de zee in stroomt.": {
"De zee slijt een baai uit in de kust.": "Als de zee een baai uitslijt, gaat er land weg in plaats van dat er land bij komt.",
"Een gletsjer duwt zand op tot een eiland.": "Een gletsjer duwt een stuwwal op, geen delta.",
"Een rivier slijt een diep dal uit in de bergen.": "Een diep rivierdal in de bergen ontstaat bij de bovenloop, niet bij de monding."
},
"Ongeveer twee derde van het zoete water op aarde zit vast als ijs.|Waar zit het grootste deel van de rest?|In het grondwater, diep in de bodem": {
"In rivieren en zoetwatermeren": "In rivieren en meren zit maar een heel klein deel van het zoete water.",
"In de lucht, als waterdamp en wolken": "In de lucht zit maar een heel klein deel van al het water.",
"In de levende planten en dieren": "In planten en dieren zit maar een fractie van het zoete water."
},
"|Waarom is schoon drinkwater de belangrijkste maatregel tegen een ziekte als cholera?|Cholera verspreidt zich via water dat vervuild is met poep.": {
"Cholera verspreidt zich alleen via muggenbeten.": "Malaria verspreidt zich via muggen; cholera gaat via vervuild water.",
"Met schoon water hoeven mensen niet meer te eten.": "Schoon water vervangt geen eten; het voorkomt besmetting.",
"Cholera komt alleen voor in heel koude gebieden.": "Cholera komt juist vooral voor in warme gebieden zonder goede riolering."
},
"Land A en land B zijn even rijk. Toch gebruikt land A per inwoner veel minder energie.|Wat kan dat het best verklaren?|Land A heeft een mild klimaat en veel openbaar vervoer.": {
"Land A heeft meer inwoners, dus wordt de energie meer verdeeld.": "Meer inwoners maakt het gebruik per inwoner niet kleiner.",
"Rijke landen gebruiken altijd precies evenveel energie per inwoner.": "Rijke landen verschillen juist veel in hun energiegebruik per inwoner.",
"Land A haalt al zijn energie uit aardgas.": "Uit welke bron de energie komt, zegt niet hoeveel er per inwoner wordt gebruikt."
},
"In België lopen veel politieke discussies langs de taalgrens.|Welke uitspraak past daarbij?|Nederlandstaligen en Franstaligen hebben elk hun eigen gemeenschap met eigen bestuur.": {
"De taalgrens valt precies samen met de landsgrens tussen België en Frankrijk.": "De taalgrens loopt dwars door België, niet langs de grens met Frankrijk.",
"Brussel hoort officieel alleen bij Vlaanderen en is helemaal Nederlandstalig.": "Brussel is een apart gewest en officieel tweetalig.",
"In heel België is Nederlands de enige officiële taal.": "België heeft drie officiële talen: Nederlands, Frans en Duits."
},
"In veel Nederlandse veenweidegebieden daalt de bodem.|Welke algemene regel verklaart dat?|Als veen droog komt te liggen, klinkt het in en verteert het.": {
"Als de zeespiegel stijgt, zakt het land erachter mee.": "De zeespiegelstijging verklaart niet waarom de bodem zelf zakt.",
"Zandgrond zakt altijd weg als er koeien op lopen.": "In veenweidegebieden gaat het om veen, niet om zand.",
"Klei zwelt op als het regent, en krimpt in de zomer.": "Klei die zwelt en krimpt, verklaart niet de blijvende daling van veengrond."
},
"Je wilt weten hoe hoog de zeespiegel bij Zeeland in 2100 kan staan.|Welke bron gebruik je het best?|De klimaatscenario’s van het KNMI": {
"Een reisgids over de Zeeuwse stranden": "Een reisgids gaat over vakantie, niet over de zeespiegel in de toekomst.",
"Een getijdentabel van vorige week": "Een getijdentabel geeft het getij van nu, geen verwachting voor 2100.",
"Een kaart met de grenzen van de gemeenten": "Een kaart van de gemeentegrenzen zegt niets over de zeespiegel."
},
"|Wat is een belangrijk verschil tussen Nederland in 1950 en nu?|Veel minder mensen werken nu in de landbouw.": {
"Nu wonen er minder mensen in de steden.": "Nu wonen er juist meer mensen in de steden dan in 1950.",
"Nu werken er meer mensen in de landbouw.": "In de landbouw werken nu juist veel minder mensen.",
"Toen was het land dichter bevolkt dan nu.": "Nederland had in 1950 ongeveer 10 miljoen inwoners, nu bijna 18 miljoen; het is nu voller."
},
"|Welk voorbeeld laat een relatie binnen één gebied zien?|In de Peel liggen veel varkensbedrijven, en daardoor zit er veel mest en stikstof in de bodem.": {
"Veel Duitsers gaan in de zomer op vakantie aan de Zeeuwse kust.": "Hier gaan mensen van Duitsland naar Zeeland: een relatie tussen twee gebieden.",
"Rotterdam voert ruwe olie in uit landen in het Midden-Oosten.": "De olie komt uit het Midden-Oosten: een relatie tussen gebieden.",
"Forensen uit Almere reizen elke dag naar hun werk in Amsterdam.": "Forensen reizen van Almere naar Amsterdam: een relatie tussen twee gebieden."
},
"|Op welk schaalniveau speelt het probleem van de stijgende zeespiegel?|Op alle niveaus: van de wereld tot je eigen kustplaats": {
"Alleen op wereldniveau": "De zeespiegel stijgt wereldwijd, maar de gevolgen merk je ook in Nederland en in je eigen plaats.",
"Alleen in Nederland": "Ook andere landen met een kust hebben met de stijgende zeespiegel te maken.",
"Alleen in de eigen omgeving van kustbewoners": "Het probleem speelt niet alleen lokaal; de oorzaak is wereldwijd."
},
"In Nederland valt het hele jaar door regen.|Welke algemene regel verklaart dat bijzondere geval?|Gebieden in de zone met westenwinden aan een oceaan krijgen het hele jaar vochtige lucht van zee.": {
"Laaggelegen landen krijgen altijd meer regen dan landen met bergen.": "Laag land krijgt niet vanzelf meer regen; bergen zorgen juist vaak voor meer regen.",
"In landen met veel rivieren en meren regent het vanzelf vaker.": "Rivieren en meren maken niet dat het vaker regent.",
"Hoe verder een land van de evenaar ligt, hoe meer regen er valt.": "Verder van de evenaar valt niet steeds meer regen; aan de polen is het juist droog."
},
"IJsland heeft veel vulkanen en warme bronnen.|Welke algemene kennis verklaart dat?|IJsland ligt op een plaatgrens waar twee platen uit elkaar bewegen.": {
"IJsland ligt dicht bij de Noordpool, waar de aardkorst dun is.": "Bij de Noordpool is de aardkorst niet dunner; dat verklaart de vulkanen niet.",
"Op eilanden in een oceaan zijn altijd vulkanen en warme bronnen.": "Niet alle eilanden in een oceaan hebben vulkanen.",
"IJsland heeft door de Golfstroom een warm klimaat en warme grond.": "De Golfstroom maakt het klimaat milder, maar geeft geen vulkanen of warme bronnen."
},
"Op een wereldkaart van aardbevingen liggen de meeste stippen in een lange band rond de Grote Oceaan.|Hoe beschrijf je dat patroon?|Lijnvormig: de aardbevingen liggen langs smalle zones": {
"Verspreid: overal evenveel aardbevingen": "De stippen liggen niet overal; ze liggen in smalle banden.",
"Geconcentreerd in het midden van de continenten": "Midden op de continenten zijn juist weinig aardbevingen.",
"Willekeurig: er is geen patroon": "Er is wel een duidelijk patroon: de stippen volgen de plaatgrenzen."
},
"|Wat gebeurt er op een plek waar een oceanische plaat onder een continentale plaat schuift?|Er ontstaan een diepzeetrog, aardbevingen en vulkanen.": {
"De twee platen smelten samen tot één nieuwe plaat.": "Platen smelten niet samen; de oceanische plaat zakt de mantel in.",
"Er ontstaat een nieuwe oceaan tussen de platen.": "Een nieuwe oceaan ontstaat waar platen uit elkaar gaan, niet waar ze botsen.",
"Er gebeurt niets, want de bovenste plaat is te zwaar.": "Er gebeurt juist veel: de onderste plaat zakt weg en dat geeft aardbevingen en vulkanen."
},
"|Je wilt weten waarom dorp B en dorp D sneller groeien dan dorp A en dorp C. Wat voor soort vraag stel je dan?|Een verklarende vraag": {
"Een beschrijvende vraag": "Een beschrijvende vraag vraagt hoe het is, niet waarom.",
"Een voorspellende vraag": "Een voorspellende vraag gaat over wat er later gebeurt.",
"Een oplossende vraag": "Een oplossende vraag vraagt wat je eraan kunt doen."
},
"|Welke verklaring past het best bij deze tabel?|Dorpen dicht bij een treinstation groeien sneller.": {
"Grote dorpen groeien altijd sneller dan kleine dorpen.": "Dorp C is het grootste, maar groeit nauwelijks; grootte is dus niet de reden.",
"Dorpen ver van een station groeien juist sneller.": "Dorpen ver van een station (A en C) groeien juist het minst.",
"Alle dorpen groeien ongeveer even snel.": "B en D groeien met ongeveer 2000 inwoners, A en C maar met 100."
},
"|Welk land is waarschijnlijk het rijkst?|Land Q, want bijna iedereen werkt in de dienstensector.": {
"Land P, want daar werken de meeste mensen in de landbouw.": "Veel mensen in de landbouw past juist bij een arm land.",
"Land R, want daar is de industrie het grootst.": "Land R heeft de grootste industrie, maar land Q heeft de meeste diensten; dat past bij het rijkste land.",
"Dat kun je uit deze tabel niet afleiden.": "Je kunt het wel afleiden: een grote dienstensector hoort bij een rijk land."
},
"|Welk land is een arm land, en waaraan zie je dat?|Land L: lage levensverwachting, hoge kindersterfte en laag inkomen.": {
"Land K: daar leven mensen het langst, dus zijn er veel ouderen.": "Land K heeft juist de hoogste levensverwachting en het hoogste inkomen.",
"Land M: het inkomen ligt tussen de andere twee landen in.": "Land M zit in het midden; land L scoort op alle punten het laagst.",
"Land K: daar sterven de minste kinderen.": "Weinig kindersterfte past juist bij een rijk land."
},
"|Waarom zijn er in IJsland wel vulkanen en in Nederland niet?|IJsland ligt op de grens van twee platen die uit elkaar gaan; Nederland ligt midden op een plaat.": {
"IJsland ligt dichter bij de Noordpool, waar het binnenste van de aarde veel heter is.": "Het binnenste van de aarde is onder IJsland niet heter omdat het dichter bij de pool ligt.",
"In Nederland is de aardkorst te dik voor vulkanen.": "Niet de dikte van de korst, maar de ligging midden op een plaat verklaart het.",
"Nederland ligt onder zeeniveau, zodat het water vulkanen dooft.": "Water in de grond dooft geen vulkanen; er is onder Nederland geen magma."
},
"Een containerschip vaart van Shanghai naar Rotterdam, meestal door het Suezkanaal. In maart 2021 lag het kanaal zes dagen dicht, omdat het grote schip Ever Given vastliep.|Waarom is het Suezkanaal zo belangrijk voor de handel tussen Azië en Europa?|Schepen hoeven dan niet om heel Afrika heen te varen.": {
"Het kanaal is de enige plek onderweg waar schepen kunnen tanken.": "Schepen kunnen ook in andere havens onderweg tanken.",
"Door het kanaal mogen alleen Europese schepen varen.": "Het Suezkanaal is open voor schepen uit alle landen."
},
"Het Panamakanaal verbindt sinds 1914 de Atlantische Oceaan met de Grote Oceaan. Schepen gaan er met sluizen ongeveer 26 meter omhoog en aan de andere kant weer omlaag.|Welke reis over zee wordt door dit kanaal veel korter?|Van New York naar San Francisco": {
"Van Rotterdam naar Shanghai": "Van Rotterdam naar Shanghai vaar je door het Suezkanaal, niet door het Panamakanaal.",
"Van Kaapstad naar Buenos Aires": "Van Kaapstad naar Buenos Aires steek je de zuidelijke Atlantische Oceaan over; daar ligt geen kanaal tussen.",
"Van Lissabon naar Rio de Janeiro": "Van Lissabon naar Rio de Janeiro blijf je in de Atlantische Oceaan."
},
"|Welke uitspraak past bij de tabel?|Hoe hoger het inkomen, hoe meer volwassenen kunnen lezen en schrijven.": {
"In land Y gaan meer meisjes naar school dan in land Z.": "In land Y gaat slechts 25% van de meisjes naar de middelbare school, in land Z 80%.",
"In land X kan bijna niemand lezen en schrijven.": "In land X kan juist bijna iedereen lezen en schrijven (99%).",
"Inkomen en alfabetisering hebben hier geen verband.": "Er is wel een verband: het land met het hoogste inkomen heeft ook de meeste lezers."
},
"|Waarom zien ontwikkelingsorganisaties onderwijs voor meisjes als een belangrijke stap voor een land als Y?|Vrouwen die naar school zijn geweest, krijgen gemiddeld minder kinderen en verdienen meer.": {
"Meisjes kunnen daarna allemaal in het buitenland gaan werken.": "Niet alle meisjes gaan daarna in het buitenland werken; dat is niet de reden.",
"Het inkomen per inwoner stijgt dan al binnen een jaar.": "Het effect van onderwijs zie je pas na jaren, niet binnen een jaar."
},
"In Egypte ligt bijna alle landbouwgrond langs de Nijl en in de Nijldelta. Daarbuiten is het woestijn, waar minder dan 50 mm regen per jaar valt.|Hoe kunnen boeren daar toch gewassen verbouwen?|Ze leiden water uit de rivier via kanalen naar hun akkers.": {
"Ze kiezen gewassen die helemaal geen water nodig hebben.": "Bijna alle gewassen hebben water nodig.",
"Ze zaaien alleen in het korte regenseizoen in de zomer.": "In de woestijn rond de Nijl valt bijna nooit regen, ook niet in de zomer."
},
"Tussen juni en november trekken er orkanen over het Caribisch gebied, de meeste in augustus en september. Ze ontstaan boven zeewater van minstens 26 graden.|Waarom komen orkanen vooral in de late zomer en de herfst voor?|Dan is het zeewater het warmst.": {
"Dan staat de zon het hoogst boven het Caribisch gebied.": "De zon staat in juni het hoogst; de orkanen pieken later, als de zee het warmst is.",
"Dan is de passaatwind helemaal verdwenen.": "De passaatwind is er het hele jaar; die verdwijnt niet."
},
"Op Aruba werkt een groot deel van de beroepsbevolking in hotels, restaurants en andere bedrijven voor toeristen.|Bij welke sector hoort dit werk, en wat is een risico daarvan?|Tertiaire sector; het eiland is erg afhankelijk van één bron van inkomsten.": {
"Primaire sector; de grond raakt uitgeput door de vele hotels.": "Hotels en restaurants horen bij de diensten, niet bij de primaire sector.",
"Secundaire sector; fabrieken vervuilen het zeewater.": "Werk in hotels en restaurants is dienstverlening, geen industrie.",
"Tertiaire sector; er komen te weinig toeristen om van te leven.": "Tertiair klopt, maar er komen juist veel toeristen; het risico is de afhankelijkheid."
}
};
  ((window.TT && window.TT.vragen) || []).forEach(function (q) {
    var f = F[[q.ctx || '', q.v, q.goed].join('|')];
    if (f) q.fu = f;
  });
})();
