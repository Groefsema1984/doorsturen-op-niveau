/* Pabo op Niveau: vragenbank toelatingstoets aardrijkskunde.
   Gemaakt bij de leerdoelen uit de SLO-handreiking aardrijkskunde voor de pabo:
   A vaardigheden (geografische vragen, werkwijzen, kaarten), B acht kernthema's. Topografie zit in de vragen verwerkt, net als in de toets.
   mc: het eerste antwoord is het goede (de motor schudt de volgorde). vo: items in de goede volgorde. jo: stellingen juist (true) of onjuist (false). */
(function () {
  'use strict';
  const V = [];
  const mc = (ld, niv, v, goed, fout, uitleg, extra) => V.push(Object.assign({ soort: 'mc', ld, niv, v, goed, opties: [goed, ...fout], uitleg }, extra || {}));
  const vo = (ld, v, items, uitleg) => V.push({ soort: 'volgorde', ld, niv: 't', v, items, uitleg });
  const jo = (ld, v, stellingen, uitleg) => V.push({ soort: 'jo', ld, niv: 'b', v, stellingen, uitleg });
  const JO = 'Zijn deze stellingen juist of onjuist?';

  // ===== A. Vakgebonden vaardigheden =====
  mc('A.1.1', 'b', 'Welke vraag is een verklarende vraag?', 'Waarom liggen veel grote steden aan een rivier of aan zee?', ['Waar ligt de haven van Rotterdam precies?', 'Hoe kunnen we overstromingen in steden voorkomen?', 'Hoeveel inwoners heeft Amsterdam in het jaar 2050?'],
    'Een verklarende vraag begint vaak met waarom. “Waar ligt” is beschrijvend, “hoe kunnen we” is oplossend en een vraag over de toekomst is voorspellend.');
  mc('A.1.1', 'b', 'Welke vraag is een oplossende vraag?', 'Hoe kan een stad zich het best beschermen tegen hitte?', ['Waar ligt de Randstad?', 'Waarom is het in de stad warmer dan op het platteland?', 'Hoeveel mensen wonen er in Utrecht?'],
    'Een oplossende vraag zoekt een maatregel of een aanpak voor een probleem.');
  mc('A.1.1', 'b', 'Welke vraag is beschrijvend?', 'Waar in Nederland staan de meeste kassen?', ['Waarom staan er veel kassen in het Westland?', 'Hoe kunnen kassen minder energie gebruiken?', 'Hoeveel kassen zijn er in 2040?'],
    'Een beschrijvende vraag gaat over wat er is en waar het is. Het antwoord is hier: in het Westland, in Zuid-Holland.');
  mc('A.1.1', 't', 'Welke vraag is voorspellend?', 'Hoe hoog staat de zeespiegel aan de Nederlandse kust in 2100?', ['Hoe hoog staat de zeespiegel bij Hoek van Holland nu?', 'Waarom stijgt de zeespiegel langs de Nederlandse kust?', 'Welke dijken langs de kust moeten worden verhoogd?'],
    'Een voorspellende vraag gaat over hoe een situatie zich in de toekomst ontwikkelt.');
  mc('A.1.1', 't', 'Welke informatie heb je het minst nodig?', 'De hoogte van de hoogste berg van Europa', ['Hoeveel werk er is in de grote steden', 'Waar havens en snelwegen liggen', 'Hoe de handelssteden zijn ontstaan'],
    'Bij een geografische vraag kies je informatie die iets zegt over het gebied en de oorzaken. De hoogste berg van Europa zegt niets over de Randstad.', { ctx: 'Je onderzoekt waarom er in de Randstad zoveel mensen wonen.' });

  mc('A.2.3', 't', 'Vanuit welk perspectief verklaar je dat?', 'Natuurlijk perspectief', ['Economisch perspectief', 'Politiek perspectief', 'Sociaal-cultureel perspectief'],
    'Klimaat, rivieren en reliëf horen bij het natuurlijke perspectief. Bij economisch gaat het om geld en werk, bij politiek om bestuur en macht.', { ctx: 'In Bangladesh zijn vaak overstromingen door de moessonregens en de grote rivierdelta.' });
  mc('A.2.3', 't', 'Vanuit welk perspectief verklaar je dat?', 'Economisch perspectief', ['Natuurlijk perspectief', 'Politiek perspectief', 'Sociaal-cultureel perspectief'],
    'Lonen, kosten en winst horen bij het economische perspectief.', { ctx: 'Een kledingfabrikant verplaatst zijn productie van Nederland naar Vietnam omdat de lonen daar lager zijn.' });
  mc('A.2.3', 't', 'Vanuit welk perspectief verklaar je dat?', 'Politiek perspectief', ['Natuurlijk perspectief', 'Economisch perspectief', 'Sociaal-cultureel perspectief'],
    'Het VK besloot de EU te verlaten. Dat is een politieke keuze over bestuur en grenzen, ook al heeft het economische gevolgen.', { ctx: 'Na de Brexit kwamen er weer douanecontroles tussen het Verenigd Koninkrijk en de Europese Unie.' });
  vo('A.2.4', 'Zet deze schaalniveaus in volgorde, van klein naar groot.', ['Je eigen woonplaats', 'Nederland', 'Europa', 'De wereld'],
    'Aardrijkskunde kijkt op verschillende schaalniveaus: lokaal, nationaal, Europees en mondiaal.');
  mc('A.2.5', 't', 'Welke algemene regel helpt dat te verklaren?', 'Grote havens ontstaan waar een rivier in zee uitkomt.', ['Grote havens liggen altijd in de hoofdstad van een land.', 'Grote havens liggen altijd in warme landen zonder ijs.', 'Havens ontstaan waar het weinig regent en weinig waait.'],
    'Rotterdam ligt aan de monding van Rijn en Maas. Via die rivieren is het Ruhrgebied en de rest van Europa bereikbaar.', { ctx: 'Rotterdam heeft een van de grootste havens van de wereld.' });
  mc('A.2.1', 't', 'Wat is in de afgelopen honderd jaar sterk veranderd in het Nederlandse landschap?', 'Er zijn veel woonwijken en snelwegen bij gekomen.', ['Er zijn veel meer veenmoerassen en hoogvenen gekomen.', 'Nederland ligt nu hoger boven zeeniveau dan vroeger.', 'Het klimaat is van gematigd naar tropisch veranderd.'],
    'Door bevolkingsgroei en welvaart is er veel gebouwd. De bodem in West-Nederland daalt juist, en het klimaat is nog steeds gematigd.');
  mc('A.2.2', 'b', 'Welk voorbeeld laat een relatie tussen twee gebieden zien?', 'Groente uit het Westland wordt verkocht in Duitsland.', ['In het Westland staan heel veel kassen bij elkaar.', 'Duitsland is veel groter dan Nederland.', 'In Nederland regent het in alle seizoenen.'],
    'Bij een relatie tussen gebieden gaat het om stromen: goederen, mensen, geld of informatie die van het ene gebied naar het andere gaan.');
  mc('A.2.6', 't', 'Hoe is het klimaat daar?', 'Het hele jaar mild en koel, door de hoogte', ['Het hele jaar heel heet en vochtig', 'Lange, koude winters met veel sneeuw', 'Heel droog, zoals in een woestijn'],
    'Bij de evenaar is het warm, maar de temperatuur daalt ongeveer 0,6 °C per 100 meter. Op 2850 meter is het daardoor het hele jaar mild.', { ctx: 'Quito, de hoofdstad van Ecuador, ligt bijna op de evenaar, op ongeveer 2850 meter hoogte.' });
  jo('A.2.4', JO, [['Klimaatverandering is een onderwerp dat speelt op alle schaalniveaus.', true], ['Een verschijnsel op wereldschaal heeft nooit gevolgen voor je eigen woonplaats.', false], ['Op een kaart van Europa zie je minder details dan op een kaart van je eigen gemeente.', true]],
    'Wereldwijde ontwikkelingen, zoals zeespiegelstijging en globalisering, hebben vaak direct gevolgen voor je eigen omgeving.');

  mc('A.3.1', 't', 'Hoe ver is dat in werkelijkheid?', '4 km', ['400 m', '40 km', '0,4 km'],
    '1 cm op de kaart is 100.000 cm = 1 km in werkelijkheid. 4 cm is dus 4 km.', { ctx: 'Op een kaart met schaal 1 : 100.000 is de afstand tussen twee dorpen 4 cm.' });
  mc('A.3.1', 'b', 'Welke kaart kies je?', 'Een kaart met de bevolkingsdichtheid per provincie', ['Een hoogtekaart met de hoogte boven zeeniveau', 'Een wegenkaart met alle snelwegen en steden', 'Een kaart met alleen de provinciegrenzen'],
    'Kies de kaart die past bij je vraag. Een thematische kaart met kleurvlakken laat verschillen tussen gebieden goed zien.', { ctx: 'Je wilt zien in welke provincies de meeste mensen per km² wonen.' });
  mc('A.3.1', 'b', 'Waar lees je op een kaart wat de kleuren en tekens betekenen?', 'In de legenda', ['In de schaalstok', 'In het register', 'Bij de noordpijl'],
    'De legenda verklaart de kleuren en symbolen. Met de schaalstok bereken je afstanden.');
  mc('A.3.1', 't', 'In welke richting ligt Groningen vanuit Utrecht?', 'Noordoost', ['Zuidwest', 'Noordwest', 'Zuidoost'],
    'Boven is noord en rechts is oost. Rechtsboven is dus noordoost.', { ctx: 'Op een kaart (noorden boven) ligt Groningen rechtsboven Utrecht.' });
  mc('A.3.2', 'b', 'Hoe noem je dat spreidingspatroon?', 'Geconcentreerd', ['Verspreid', 'Lijnvormig', 'Gelijkmatig'],
    'Als verschijnselen dicht bij elkaar op één plek liggen, is het patroon geconcentreerd (geclusterd).', { ctx: 'Op een kaart zie je dat bijna alle kassen dicht bij elkaar in het Westland liggen.' });
  mc('A.3.2', 't', 'Welk patroon is dat?', 'Lijnvormig', ['Geconcentreerd', 'Willekeurig', 'Kringvormig'],
    'Boerderijen langs een weg, een dijk of een rivier vormen een lijnvormig patroon.', { ctx: 'Op een kaart van een polder zie je dat de boerderijen netjes op een rij langs rechte wegen liggen.' });
  mc('A.3.3', 't', 'Hoe verklaar je dat?', 'Ze wonen langs de Nijl, want daar is water voor landbouw.', ['Langs de kust en de rivier is het koeler dan elders.', 'De regering verbiedt mensen om in de woestijn te wonen.', 'In de woestijn liggen grote steden met veel werk.'],
    'De Nijl en de Nijldelta zijn de enige plekken met genoeg water voor landbouw. Daar wonen dus de meeste mensen.', { ctx: 'Op een bevolkingskaart van Egypte wonen bijna alle mensen in een smalle strook.' });
  mc('A.3.3', 't', 'Hoe komt dat?', 'Bij de mercatorprojectie worden gebieden bij de polen vergroot.', ['Groenland is in werkelijkheid ongeveer even groot als Afrika.', 'De kaartenmaker heeft een fout gemaakt bij het tekenen.', 'Groenland ligt dichter bij de evenaar dan Afrika.'],
    'Een bol kun je niet plat maken zonder vervorming. Afrika is in werkelijkheid ongeveer veertien keer zo groot als Groenland.', { ctx: 'Op veel wereldkaarten lijkt Groenland ongeveer even groot als Afrika, terwijl Afrika veel groter is.' });
  mc('A.3.1', 'b', 'Wat lees je af in een klimaatgrafiek?', 'De gemiddelde temperatuur en neerslag per maand', ['Het weer van vandaag en morgen op een plaats', 'De hoogte van de bergen in een land', 'Het aantal toeristen per maand in een gebied'],
    'Een klimaatgrafiek toont gemiddelden over vele jaren: een lijn voor de temperatuur en staven voor de neerslag.');
  jo('A.3.1', JO, [['Op een kaart met schaal 1 : 25.000 zie je meer details dan op een kaart met schaal 1 : 1.000.000.', true], ['Bij schaal 1 : 50.000 is 1 cm op de kaart 50 km in het echt.', false], ['Een atlas heeft een register om plaatsen op te zoeken.', true]],
    'Bij 1 : 50.000 is 1 cm in werkelijkheid 50.000 cm = 500 m. Hoe kleiner het getal achter de dubbele punt, hoe meer details.');

  // ===== B.1 Aarde, klimaat en landschappen =====
  mc('B.1.1', 'b', 'Hoe ontstaan de seizoenen?', 'Doordat de aardas scheef staat terwijl de aarde om de zon draait', ['Doordat de afstand tussen de aarde en de zon in de loop van het jaar verandert', 'Doordat de aarde om haar as draait', 'Doordat de zon soms feller schijnt'],
    'Door de scheve aardas krijgt het noordelijk halfrond in juni de zon steiler en langer, en in december juist schuiner en korter.');
  mc('B.1.1', 't', 'Hoe is het dan in Australië?', 'Daar is het winter en zijn de dagen kort.', ['Daar is het ook de langste dag van het jaar.', 'Daar is het dan lente en worden de dagen langer.', 'Daar blijft het de hele dag donker.'],
    'Op het zuidelijk halfrond zijn de seizoenen omgekeerd. Als bij ons de zomer begint, begint daar de winter.', { ctx: 'Op 21 juni is het in Nederland de langste dag.' });
  mc('B.1.1', 'b', 'Waarom is het rond de evenaar het hele jaar warm?', 'De zon staat er het hele jaar hoog aan de hemel.', ['Daar is de aarde het dichtst bij de zon.', 'Daar draait de aarde het langzaamst.', 'Daar zijn de dagen veel langer dan de nachten.'],
    'Hoe hoger de zon staat, hoe meer energie per vierkante meter. Bij de evenaar zijn dag en nacht het hele jaar ongeveer even lang.');
  mc('B.1.2', 'b', 'Welk klimaat hoort bij het tropisch regenwoud?', 'Het hele jaar warm en veel regen', ['Hete zomers, koude winters en weinig regen', 'Het hele jaar koud', 'Warme, droge zomers en zachte, natte winters'],
    'Het tropisch regenwoud ligt rond de evenaar, bijvoorbeeld in het Amazonegebied, het Kongogebied en Indonesië.');
  mc('B.1.2', 'b', 'Welk klimaat heeft Nederland?', 'Een gematigd zeeklimaat met zachte winters en koele zomers', ['Een landklimaat met strenge winters en hete zomers', 'Een Middellandse Zeeklimaat met droge zomers', 'Een steppeklimaat met weinig neerslag'],
    'De zee en de westenwind zorgen voor milde temperaturen en regen in alle seizoenen.');
  mc('B.1.3', 't', 'Waarom?', 'Amsterdam ligt dicht bij zee en de wind komt vaak van zee.', ['Amsterdam ligt een stuk dichter bij de evenaar.', 'Warschau ligt veel hoger, midden in de bergen.', 'In Warschau schijnt de zon in de winter minder uren per dag dan in Amsterdam.'],
    'Hoe verder van zee, hoe groter het verschil tussen zomer en winter: een landklimaat.', { ctx: 'Warschau ligt op ongeveer dezelfde breedte als Amsterdam, maar heeft koudere winters.' });
  mc('B.1.3', 't', 'Waarom is het in de Sahara zo droog?', 'Er ligt vaak hoge luchtdruk, waarbij dalende lucht weinig wolken vormt.', ['Er waait bijna altijd een vochtige wind vanaf de zee.', 'De Sahara ligt heel hoog, waardoor wolken eronder blijven.', 'De Sahara ligt precies op de evenaar, waar het door de hitte bijna nooit regent.'],
    'Rond de keerkringen dalen luchtstromen. Dalende lucht warmt op en wordt daardoor relatief droger. Er vormen zich weinig wolken, dus er valt weinig regen.');
  mc('B.1.3', 'b', 'Wat gebeurt er met de temperatuur als je een berg op gaat?', 'Die daalt, gemiddeld ongeveer 0,6 °C per 100 meter.', ['Die stijgt, want je komt dichter bij de zon.', 'Die blijft gelijk.', 'Die daalt ongeveer 6 °C per 100 meter.'],
    'De lucht wordt vooral van onderaf door het aardoppervlak verwarmd. Stijgende lucht zet uit en koelt af. Daarom liggen er op hoge bergen sneeuw en gletsjers, ook vlak bij de evenaar.');
  mc('B.1.4', 'b', 'Waar komt het Middellandse Zeeklimaat onder meer voor?', 'In Zuid-Spanje, Italië en Griekenland', ['In Noorwegen, Zweden en Finland', 'In het Amazonegebied in Brazilië', 'In Siberië en het noorden van Canada'],
    'Kenmerkend zijn hete, droge zomers en zachte, natte winters. Je vindt dit klimaat ook in Californië en rond Kaapstad.');
  mc('B.1.4', 'b', 'Waar ligt de toendra?', 'In het noorden van Canada en Rusland', ['In Centraal-Afrika rond de evenaar', 'In Zuid-Europa langs de kust', 'In Indonesië en Maleisië'],
    'De toendra ligt rond de poolcirkel. De bodem is een groot deel van het jaar bevroren en er groeien geen bomen.');
  mc('B.1.5', 'b', 'Wat is de belangrijkste oorzaak van de huidige klimaatverandering?', 'De uitstoot van broeikasgassen zoals CO₂ door de mens', ['Het gat in de ozonlaag boven de Zuidpool', 'Grote vulkaanuitbarstingen in de laatste honderd jaar', 'De aarde komt steeds dichter bij de zon'],
    'Broeikasgassen houden warmte vast in de atmosfeer. Door de mens is de hoeveelheid CO₂ sinds 1850 sterk gestegen.');
  mc('B.1.5', 't', 'Wat is een gevolg van klimaatverandering voor Nederland?', 'De zeespiegel stijgt en er vallen vaker heftige buien.', ['De winters worden steeds kouder en langer.', 'Er valt in Nederland steeds minder regen.', 'Nederland komt door het warme weer hoger te liggen.'],
    'Een warmere atmosfeer kan meer water bevatten, waardoor buien heftiger worden. Smeltend landijs en uitzettend zeewater laten de zeespiegel stijgen.');
  mc('B.1.6', 'b', 'Welke rij bestaat uit weerelementen?', 'Temperatuur, neerslag, wind, luchtdruk en bewolking', ['Bergen, rivieren, meren, zeeën en bossen', 'Klimaatzones, vegetatiezones, seizoenen en getijden', 'Breedtegraden, lengtegraden en tijdzones'],
    'Het weer beschrijf je met weerelementen. Het klimaat is het gemiddelde weer over minstens dertig jaar.');
  mc('B.1.6', 't', 'Wat voor weer kun je morgen verwachten?', 'Wolken, wind en regen, omdat de lucht opstijgt', ['Zonnig en windstil, omdat de lucht daalt', 'Altijd sneeuw, ook in de zomer', 'Mist die de hele dag blijft liggen'],
    'Bij lage druk stijgt lucht op. Die koelt af, de waterdamp condenseert en er vormen zich wolken en neerslag.', { ctx: 'Op de weerkaart van vanavond nadert vanaf de Atlantische Oceaan een lagedrukgebied.' });
  mc('B.1.7', 'b', 'Welk landschap vind je vooral in Drenthe, Overijssel, Gelderland en Noord-Brabant?', 'Zandlandschap', ['Veenlandschap', 'Zeekleilandschap', 'Heuvellandschap'],
    'Oost- en Zuid-Nederland liggen hoger en bestaan grotendeels uit zand dat in de ijstijden is afgezet.');
  mc('B.1.7', 'b', 'Waar ligt het heuvellandschap van Nederland, met de Vaalserberg?', 'In Zuid-Limburg', ['Op de Veluwe', 'In Drenthe', 'Op Texel'],
    'De Vaalserberg is met ongeveer 322 meter het hoogste punt van Europees Nederland. Zuid-Limburg is het enige echte heuvellandschap.');
  mc('B.1.8', 'b', 'Hoe zijn de heuvels van de Veluwe ontstaan?', 'Landijs duwde in een ijstijd zand en grind op tot stuwwallen.', ['Vulkanen bouwden er heuvels op van as en lava.', 'De zee zette er zand af toen het land onder water lag.', 'Mensen groeven er veen af en lieten zandheuvels achter.'],
    'In de voorlaatste ijstijd (het Saalien) reikte het landijs tot ongeveer Nijmegen. Het ijs schoof de bodem voor zich uit en vormde zo stuwwallen.');
  mc('B.1.8', 'b', 'Hoe zijn de duinen langs de Nederlandse kust ontstaan?', 'De wind blies zand van het strand landinwaarts.', ['Landijs schoof het zand op.', 'Rivieren zetten het zand af.', 'Door aardbevingen kwam de grond langs de kust omhoog.'],
    'De zee brengt zand naar het strand. Als het zand droog is, blaast de westenwind het landinwaarts, waar het blijft liggen achter helmgras.');
  mc('B.1.9', 't', 'Waarom heeft de Beemster rechte wegen, rechte sloten en rechthoekige kavels?', 'Het is een drooggemalen meer dat volgens een plan is ingedeeld.', ['De boeren hebben de sloten in de loop der eeuwen zelf gegraven.', 'Het is zo ontstaan door de wind die het zand verplaatste.', 'Het is een oude rivierbedding die vanzelf droog is gevallen.'],
    'De Beemster werd in 1612 drooggelegd. Zo’n droogmakerij werd ontworpen op de tekentafel. De Beemster staat op de Werelderfgoedlijst.', { ctx: 'Op een kaart van Noord-Holland zie je ten noorden van Amsterdam een gebied met kaarsrechte wegen en sloten. Het ligt een paar meter onder zeeniveau en heet de Beemster.' });
  mc('B.1.9', 't', 'Welk grondgebruik is typisch voor het veenweidelandschap, bijvoorbeeld rond Gouda?', 'Grasland voor melkkoeien', ['Bollenteelt op zandgrond', 'Grote bossen met dennen', 'Fruitteelt in boomgaarden'],
    'Natte veengrond is te slap voor akkerbouw, maar geschikt voor gras. Bollen groeien op zand achter de duinen, fruit vooral op rivierklei in de Betuwe.');
  jo('B.1.7', JO, [['Een groot deel van West-Nederland ligt onder zeeniveau.', true], ['Zeeklei vind je vooral in Zeeland, Flevoland en langs de Waddenkust.', true], ['De Waddeneilanden zijn ontstaan door vulkanen.', false]],
    'Een groot deel van West-Nederland ligt onder zeeniveau, en zeeklei ligt vooral in Zeeland, Flevoland en langs de Waddenkust. De Waddeneilanden zijn niet door vulkanen ontstaan, maar opgebouwd uit zand van zee en wind.');

  // ===== B.2 Bevolking en ruimte =====
  mc('B.2.1', 't', 'Waarom wonen er zoveel mensen in de Randstad?', 'Er is veel werk en er zijn goede verbindingen.', ['Er is veel ruimte en weinig bebouwing.', 'Het is er hoger en droger dan in de rest van het land.'],
    'De Randstad met Amsterdam, Rotterdam, Den Haag en Utrecht is het economische hart van Nederland. Werk trekt mensen aan.');
  mc('B.2.1', 'b', 'Welk gebied is heel dun bevolkt?', 'De Sahara', ['Java', 'Bangladesh', 'Noordwest-Europa'],
    'In woestijnen is te weinig water voor landbouw. Java en Bangladesh behoren juist tot de dichtstbevolkte gebieden ter wereld.');
  mc('B.2.1', 't', 'Wat verklaart vooral dat er in Bangladesh zoveel mensen wonen?', 'Vruchtbare rivierklei en een klimaat waarin veel rijst groeit', ['Veel olie en gas in de bodem, waardoor er in het land veel banen in de industrie zijn', 'Een koel klimaat met weinig ziekten', 'Veel hooggebergte met mijnen en fabrieken'],
    'Bangladesh ligt in de delta van de Ganges en de Brahmaputra. De rivieren brengen vruchtbare klei en water mee.');
  mc('B.2.2', 'b', 'Wat is vergrijzing?', 'Het aandeel ouderen in de bevolking neemt toe.', ['Het aantal geboortes neemt toe.', 'Mensen verhuizen naar de stad.', 'De bevolking krimpt doordat mensen vertrekken.'],
    'Bij vergrijzing wordt de groep ouderen naar verhouding groter. In Nederland komt dat door de babyboomers, de hoge levensverwachting en minder geboortes.');
  mc('B.2.2', 't', 'Wat is een oorzaak van vergrijzing in Nederland?', 'Mensen leven langer en er worden minder kinderen geboren.', ['Er komen veel jonge migranten naar Nederland.', 'De kindersterfte is de laatste jaren gestegen.', 'Mensen gaan steeds eerder met pensioen en stoppen dus jonger met werken.'],
    'Door betere zorg leven mensen langer. Tegelijk krijgen gezinnen minder kinderen dan vroeger.');
  mc('B.2.2', 'b', 'Wat beschrijft het model van de demografische transitie?', 'De overgang van hoge naar lage geboorte- en sterftecijfers', ['De verhuizing van mensen van het platteland naar de stad', 'De verdeling van de bevolking over leeftijdsgroepen', 'Het aantal mensen dat per jaar het land in en uit gaat'],
    'Eerst daalt de sterfte (door betere hygiëne en zorg), later pas de geboorte. In die tussenperiode groeit de bevolking snel.');
  mc('B.2.2', 't', 'In welke fase van de demografische transitie groeit de bevolking het snelst?', 'Als de sterfte al gedaald is, maar de geboorte nog hoog is', ['Als het geboortecijfer en het sterftecijfer allebei hoog zijn', 'Als het geboortecijfer en het sterftecijfer allebei laag zijn', 'Als het geboortecijfer lager is dan het sterftecijfer'],
    'Er worden nog veel kinderen geboren, maar er sterven veel minder mensen. Het verschil is de natuurlijke groei.');
  mc('B.2.2', 't', 'Welke factor is een pushfactor bij migratie?', 'Oorlog in het land waar je woont', ['Werk in het land waar je naartoe gaat', 'Familie in het nieuwe land', 'Goed onderwijs in het nieuwe land'],
    'Een pushfactor duwt je weg uit je eigen land. Een pullfactor trekt je naar een nieuw land.');
  mc('B.2.3', 'b', 'Wat is suburbanisatie?', 'Mensen verhuizen van de stad naar plaatsen rond de stad.', ['Mensen trekken van het platteland naar de grote stad.', 'Mensen trekken terug naar de oude binnenstad.', 'Oude stadswijken worden afgebroken en niet herbouwd.'],
    'Urbanisatie is de trek naar de stad, suburbanisatie de trek naar de randen en omliggende plaatsen, en re-urbanisatie de trek terug naar de stad.');
  mc('B.2.3', 't', 'Waarom groeiden plaatsen als Almere, Purmerend en Zoetermeer in die tijd zo snel?', 'Gezinnen wilden ruimer wonen en de overheid wees groeikernen aan.', ['Er werden grote fabrieken gebouwd die veel nieuw werk gaven.', 'Mensen wilden dichter bij de zee en het strand wonen.', 'De grote steden waren leeggelopen door de oorlog.'],
    'De overheid wilde suburbanisatie in goede banen leiden. Daarom kwamen er groeikernen, zodat het platteland niet overal volgebouwd werd.', { ctx: 'Tussen 1965 en 1992 groeide Zoetermeer van een dorp met ruim 10.000 inwoners tot een stad met meer dan 100.000.' });
  mc('B.2.3', 'b', 'Wat is re-urbanisatie?', 'Mensen gaan weer in de stad wonen.', ['Mensen trekken van de stad naar het platteland.', 'Een dorp groeit uit tot een stad.', 'Oude wijken worden gesloopt en niet herbouwd.'],
    'Vanaf ongeveer 1990 groeiden de grote steden weer, onder meer door studenten, jonge werkenden en migranten.');
  mc('B.2.4', 't', 'Wat is een oorzaak van files rond de grote steden?', 'Veel mensen wonen buiten de stad en werken erin.', ['Er wonen te weinig mensen in de Randstad.', 'Er rijden te veel treinen tussen de steden.', 'Steden hebben te veel parken en te weinig wegen.'],
    'Forensen rijden ’s ochtends allemaal tegelijk naar de stad en ’s middags terug. Suburbanisatie heeft dat versterkt.');
  mc('B.2.4', 't', 'Waarom is het in de stad warmer dan op het platteland?', 'Steen en asfalt houden warmte vast; er is weinig groen.', ['In de stad schijnt de zon feller dan op het platteland.', 'In de stad waait het altijd harder door de hoge gebouwen.', 'In de stad ligt de grond hoger, dichter bij de zon.'],
    'Dat heet het hitte-eilandeffect. Meer bomen, groene daken en water helpen tegen hittestress.', { ctx: 'Op een hete zomerdag is het ’s avonds in het centrum van Rotterdam een paar graden warmer dan in de weilanden buiten de stad.' });
  jo('B.2.1', JO, [['Meer dan de helft van de wereldbevolking woont in steden.', true], ['Nederland is een van de dichtstbevolkte landen van Europa.', true], ['De meeste mensen in de wereld wonen in Afrika.', false]],
    'De meeste mensen wonen in Azië, vooral in China en India. Sinds ongeveer 2007 woont meer dan de helft van de wereldbevolking in steden.');

  // ===== B.3 Bestaansmiddelen =====
  mc('B.3.1', 'b', 'Bij welke economische sector hoort een kapper?', 'De tertiaire sector (commerciële diensten)', ['De primaire sector (landbouw en visserij)', 'De secundaire sector (industrie)', 'Bij geen enkele sector'],
    'Een kapper verkoopt een dienst en maakt geen product. Diensten horen bij de tertiaire of de quartaire sector.');
  mc('B.3.1', 'b', 'Bij welke sector hoort een melkveehouder?', 'De primaire sector', ['De secundaire sector', 'De tertiaire sector', 'De quartaire sector'],
    'De primaire sector haalt producten direct uit de natuur: landbouw, veeteelt, visserij en mijnbouw.');
  mc('B.3.1', 'b', 'Bij welke sector hoort een staalfabriek, zoals die in IJmuiden?', 'De secundaire sector', ['De primaire sector', 'De tertiaire sector', 'De quartaire sector'],
    'De secundaire sector verwerkt grondstoffen tot producten. Dat is de industrie.');
  mc('B.3.1', 't', 'Hoe zijn de banen in een rijk land als Nederland verdeeld over de sectoren?', 'De meeste mensen werken in de dienstverlening.', ['De meeste mensen werken in de landbouw en visserij.', 'De meeste mensen werken in fabrieken en in de bouw.', 'Alle sectoren zijn ongeveer even groot.'],
    'In Nederland werkt ruim 80 procent in de dienstverlening en maar een paar procent in de landbouw. In arme landen werkt juist een groot deel in de landbouw.');
  mc('B.3.2', 't', 'Waarom ligt er bij Rotterdam veel (petro)chemische industrie?', 'Grondstoffen komen per schip binnen en worden daar meteen verwerkt.', ['Rotterdam heeft eigen olievelden onder de stad.', 'In Rotterdam zijn de lonen het laagst van heel Europa.', 'Fabrieken mogen in Nederland volgens de wet alleen aan de kust gebouwd worden.'],
    'Een haven is een gunstige vestigingsplaats: je spaart vervoerskosten als je de grondstoffen direct naast de kade verwerkt.');
  mc('B.3.2', 'b', 'Welk gebied is een centrum van de hightechindustrie in Nederland?', 'De regio rond Eindhoven', ['De Waddeneilanden', 'De Veluwe', 'Zeeuws-Vlaanderen bij Terneuzen'],
    'Rond Eindhoven, ook Brainport genoemd, zitten veel technische bedrijven en kennisinstellingen.');
  mc('B.3.2', 'b', 'Welk gebied staat wereldwijd bekend om bedrijven in computers en internet?', 'Silicon Valley', ['Het Ruhrgebied', 'Siberië', 'Patagonië'],
    'In Silicon Valley, rond San Francisco, zitten veel grote techbedrijven. Het Ruhrgebied is bekend van steenkool en staal.');
  mc('B.3.2', 'b', 'Waardoor werd het Ruhrgebied in Duitsland vroeger een groot industriegebied?', 'Steenkool en staal', ['Toerisme in de bergen', 'Bloemenkwekerijen', 'Olie uit de Noordzee'],
    'Steenkool in de bodem leverde energie voor de staalfabrieken. Via de Rijn kon alles naar Rotterdam worden vervoerd.');
  mc('B.3.3', 'b', 'Wat is globalisering?', 'Gebieden raken wereldwijd steeds meer met elkaar verbonden.', ['Landen sluiten hun grenzen steeds vaker voor handel.', 'Alle landen krijgen langzaam dezelfde regering.', 'De aarde wordt door de mens steeds warmer.'],
    'Door containerschepen, vliegtuigen en internet kunnen producten, geld en informatie snel de wereld over.');
  mc('B.3.3', 't', 'Waarom worden veel kleren gemaakt in landen als Bangladesh?', 'De lonen zijn er laag en vervoer over de wereld is goedkoop.', ['Daar groeit alle katoen ter wereld.', 'Kleren kunnen alleen in warme landen gemaakt worden.'],
    'Bedrijven zoeken plaatsen waar ze goedkoop kunnen produceren. Een gevolg zijn vaak slechte arbeidsomstandigheden.', { ctx: 'Op het label van een T-shirt uit een Nederlandse winkel staat: “Made in Bangladesh”.' });
  mc('B.3.3', 't', 'Wat is een gevolg van globalisering voor Nederland?', 'Rotterdam en Schiphol werden knooppunten in de wereldhandel.', ['Nederland importeert bijna niets meer uit het buitenland.', 'Er wordt minder gehandeld dan vroeger met andere landen.', 'Bijna alle fabrieken ter wereld zijn naar Nederland verhuisd.'],
    'Veel goederen voor Europa komen binnen via Rotterdam en Schiphol. Daardoor zijn er veel banen in transport en logistiek.');
  mc('B.3.3', 'b', 'Wat is een multinational?', 'Een bedrijf met vestigingen in veel landen', ['Een bedrijf dat alleen in eigen land werkt', 'Een samenwerking tussen regeringen', 'Een winkelketen met één winkel'],
    'Multinationals verdelen hun productie, onderzoek en verkoop over landen waar dat het voordeligst is.');
  jo('B.3.1', JO, [['Een leraar werkt in de quartaire sector (niet-commerciële diensten).', true], ['Een mijnwerker werkt in de tertiaire sector.', false], ['In Nederland werkt maar een klein deel van de mensen in de landbouw.', true]],
    'Mijnbouw hoort bij de primaire sector, net als landbouw en visserij. Onderwijs, zorg en overheid zonder winstoogmerk horen bij de quartaire sector.');

  // ===== B.4 Arm en rijk =====
  mc('B.4.1', 'b', 'Welk kenmerk past bij een minder ontwikkeld land?', 'Een groot deel van de bevolking werkt in de landbouw.', ['De meeste mensen werken in de dienstverlening.', 'De levensverwachting is erg hoog.', 'Bijna alle kinderen gaan naar de universiteit.'],
    'In minder ontwikkelde landen werken veel mensen als kleine boer. Ook zijn de kindersterfte en het aantal kinderen per vrouw vaak hoger.');
  mc('B.4.1', 'b', 'Wat meet de Human Development Index (HDI)?', 'Levensverwachting, onderwijs en inkomen samen', ['Alleen het inkomen per inwoner van een land', 'Het aantal inwoners per vierkante kilometer', 'De hoeveelheid grondstoffen in de bodem'],
    'De HDI kijkt breder dan geld alleen. Noorwegen en Zwitserland scoren hoog, landen als Niger en Tsjaad laag.');
  mc('B.4.1', 't', 'Wat is een oorzaak van armoede in veel minder ontwikkelde landen?', 'Ze verkopen vooral goedkope, onbewerkte grondstoffen.', ['Ze hebben te veel fabrieken en te weinig boeren.', 'Ze hebben een te koud klimaat voor landbouw.', 'Ze hebben te weinig inwoners om werk te doen.'],
    'Wie grondstoffen verkoopt, verdient weinig. Het bewerken tot producten levert meer op. Ook conflicten en slecht bestuur spelen mee.');
  mc('B.4.1', 't', 'Waarom hebben veel arme boerengezinnen op het platteland veel kinderen?', 'Kinderen helpen mee op het land en zorgen later voor hun ouders.', ['Ouders krijgen van de staat voor elk kind een uitkering, dus meer kinderen geeft meer geld.', 'Er is genoeg geld voor grote huizen met veel kamers.', 'Kinderen hoeven op het platteland niet naar school.'],
    'Zonder pensioen zijn kinderen de oudedagsvoorziening. Ook overlijden er meer kinderen jong, dus krijgen gezinnen er meer.', { ctx: 'In Niger, in de Sahel, krijgt een vrouw gemiddeld zes of meer kinderen. De meeste gezinnen leven van de landbouw.' });
  mc('B.4.1', 'b', 'Wat is een sloppenwijk?', 'Een wijk met zelfgebouwde, slechte woningen', ['Een nieuwe villawijk aan de rand van de stad', 'Een oud historisch centrum met grachten', 'Een industriegebied met fabrieken en loodsen'],
    'Sloppenwijken ontstaan als er meer mensen naar de stad trekken dan er woningen en werk zijn.');
  mc('B.4.1', 'b', 'Welk land heeft van deze vier het hoogste inkomen per inwoner?', 'Noorwegen', ['Mali', 'Bangladesh', 'Haïti'],
    'Noorwegen is rijk door olie en gas uit de Noordzee en heeft een goed georganiseerde samenleving.');
  jo('B.4.1', JO, [['Binnen een rijk land kunnen ook arme gebieden liggen.', true], ['Alle landen in Afrika zijn even arm.', false], ['De levensverwachting is in rijke landen gemiddeld hoger dan in arme landen.', true]],
    'Er zijn grote verschillen tussen Afrikaanse landen. Ook binnen landen verschilt de welvaart, bijvoorbeeld tussen stad en platteland.');

  // ===== B.5 Grenzen en identiteit =====
  mc('B.5.1', 'b', 'Welke grens is een natuurlijke grens?', 'De Pyreneeën tussen Frankrijk en Spanje', ['De rechte grens tussen de Verenigde Staten en Canada in het westen', 'De grens tussen Nederland en België in Baarle-Nassau', 'De grens tussen Noord- en Zuid-Korea'],
    'Een natuurlijke grens volgt een natuurlijk element, zoals een gebergte, rivier of zee. De andere grenzen zijn door mensen getrokken.');
  mc('B.5.1', 't', 'Waarom hebben veel Afrikaanse landen rechte grenzen?', 'Europese landen trokken ze in de koloniale tijd op de kaart.', ['Afrika is bijna overal vlak, dus rechte grenzen zijn makkelijk.', 'De Afrikaanse volken kozen zelf voor rechte grenzen.', 'De grenzen volgen de lijnen van de klimaatzones.'],
    'Op de Conferentie van Berlijn (1884–1885) maakten Europese landen afspraken over het verdelen van Afrika. Daardoor werden volken gesplitst of juist samengevoegd.');
  mc('B.5.2', 't', 'Waarom willen veel Catalanen meer zelfbestuur of onafhankelijkheid van Spanje?', 'Ze hebben een eigen taal, geschiedenis en cultuur.', ['Catalonië is het armste deel van Spanje.', 'In Catalonië mag geen Spaans worden gesproken.'],
    'Identiteit, zoals taal en geschiedenis, kan een reden zijn om eigen grenzen te willen. Hetzelfde speelt bijvoorbeeld bij Schotland.', { ctx: 'In Barcelona en de rest van Catalonië spreken veel mensen Catalaans. In 2017 stemde een deel van de Catalanen in een referendum voor onafhankelijkheid.' });
  mc('B.5.2', 'b', 'Welke taal spreken de meeste mensen in Wallonië, in België?', 'Frans', ['Nederlands', 'Duits', 'Luxemburgs'],
    'België heeft drie officiële talen: Nederlands in Vlaanderen, Frans in Wallonië en Duits in een klein gebied in het oosten. Brussel is tweetalig.');
  mc('B.5.3', 'b', 'Waarom begonnen Europese landen na de Tweede Wereldoorlog samen te werken?', 'Om oorlog te voorkomen en samen de economie op te bouwen', ['Om samen nieuwe koloniën in Afrika te veroveren', 'Om één gezamenlijke koning voor Europa te kiezen', 'Om de Verenigde Staten economisch te bestrijden'],
    'Het begon in 1951 met de Europese Gemeenschap voor Kolen en Staal. Wie samen de kolen en het staal beheert, kan moeilijk tegen elkaar oorlog voeren.');
  mc('B.5.3', 'b', 'Welke zes landen begonnen in de jaren vijftig met de Europese samenwerking?', 'Nederland, België, Luxemburg, Frankrijk, West-Duitsland en Italië', ['Nederland, België, Luxemburg, Frankrijk, het Verenigd Koninkrijk en Spanje', 'Nederland, Duitsland, Denemarken, Zweden, Noorwegen en Finland', 'Frankrijk, Spanje, Portugal, Italië, Griekenland en Malta'],
    'Deze zes richtten in 1957 met het Verdrag van Rome de Europese Economische Gemeenschap op. Later kwamen er veel landen bij.');
  mc('B.5.3', 'b', 'Welk land is geen lid van de Europese Unie?', 'Noorwegen', ['Polen', 'Ierland', 'Portugal'],
    'Noorwegen stemde twee keer tegen lidmaatschap. Ook Zwitserland en, sinds 2020, het Verenigd Koninkrijk zijn geen lid.');
  mc('B.5.3', 't', 'Wat is een voordeel van de Schengenzone?', 'Geen paspoortcontrole aan de binnengrenzen', ['Overal betalen met dezelfde munt', 'Gratis openbaar vervoer in alle landen', 'Overal zonder rijbewijs mogen rijden'],
    'Schengen gaat over het afschaffen van grenscontroles. De euro is iets anders: niet alle Schengenlanden hebben de euro.');
  mc('B.5.3', 'b', 'Wat houdt de interne markt van de EU in?', 'Vrij verkeer van goederen, diensten, personen en kapitaal', ['Alle landen moeten dezelfde belastingen heffen.', 'Elk land mag alleen eigen producten verkopen.', 'Er komt één Europees leger voor alle landen samen.'],
    'Door de interne markt kunnen bedrijven zonder invoerrechten in andere EU-landen verkopen en mogen inwoners in elk EU-land werken.');
  mc('B.5.4', 'b', 'Welke godsdienst heeft de meeste aanhangers in India?', 'Het hindoeïsme', ['De islam', 'Het christendom', 'Het boeddhisme'],
    'Ongeveer acht op de tien Indiërs zijn hindoe. Wel wonen er ook heel veel moslims.');
  mc('B.5.4', 'b', 'In welk gebied is de islam de grootste godsdienst?', 'Noord-Afrika en het Midden-Oosten', ['Zuid-Amerika en Midden-Amerika', 'Scandinavië en de Baltische staten', 'Oost-Azië, zoals China en Japan'],
    'De islam is ook de grootste godsdienst in onder meer Indonesië, Pakistan en Bangladesh.');
  mc('B.5.4', 'b', 'Welke taal wordt in de meeste landen van Zuid-Amerika gesproken?', 'Spaans', ['Portugees', 'Engels', 'Frans'],
    'Door de Spaanse kolonisatie wordt in de meeste landen Spaans gesproken. In Brazilië, het grootste land, spreekt men Portugees. In Suriname is Nederlands de officiële taal.');
  mc('B.5.4', 't', 'Welke godsdienst is de grootste in Indonesië?', 'De islam', ['Het hindoeïsme', 'Het christendom', 'Het boeddhisme'],
    'Indonesië is het land met de meeste moslims ter wereld. Op Bali is het hindoeïsme de grootste godsdienst.');
  jo('B.5.3', JO, [['Nederland was een van de oprichters van de Europese samenwerking.', true], ['Alle landen van de Europese Unie betalen met de euro.', false], ['Het Verenigd Koninkrijk verliet de Europese Unie in 2020.', true]],
    'Niet alle EU-landen hebben de euro, bijvoorbeeld Zweden, Denemarken en Polen niet.');

  // ===== B.6 Krachten der aarde =====
  mc('B.6.1', 'b', 'Wat zijn endogene krachten?', 'Krachten uit het binnenste van de aarde, zoals vulkanisme', ['Krachten van water, wind en ijs aan het aardoppervlak', 'De aantrekkingskracht van de maan op de zee', 'De krachten van mensen die het landschap veranderen'],
    'Endogeen betekent: van binnenuit. Endogene krachten bouwen vooral reliëf op, zoals gebergten.');
  mc('B.6.2', 'b', 'Wat zijn exogene krachten?', 'Krachten van buitenaf, zoals water, wind en ijs', ['Krachten uit de aardkern die platen bewegen', 'Aardbevingen en vulkaanuitbarstingen', 'De draaiing van de aarde om haar as'],
    'Exogeen betekent: van buitenaf. Water slijt dalen uit, wind vormt duinen en gletsjers schuren rotsen af.');
  mc('B.6.1', 't', 'Hoe zijn de Alpen ontstaan?', 'Door de botsing van de Afrikaanse en de Euraziatische plaat', ['Door een enorme vulkaanuitbarsting in de ijstijd', 'Doordat de zee er dikke lagen zand afzette', 'Doordat landijs in de ijstijd alle gesteenten tot hoge bergen opstuwde'],
    'Waar platen naar elkaar toe bewegen, worden aardlagen geplooid en omhooggeduwd. Zo ontstaan plooiingsgebergten.');
  mc('B.6.4', 'b', 'Waar ontstaan de meeste vulkanen en aardbevingen?', 'Langs de randen van de aardplaten', ['Midden op de grote aardplaten', 'Vooral rond de evenaar', 'Vooral in koude gebieden'],
    'De rand rond de Grote Oceaan heet ook wel de Ring van Vuur. Daar liggen onder meer Japan, Indonesië en Chili.');
  mc('B.6.4', 't', 'Waarom zijn er in IJsland veel vulkanen?', 'IJsland ligt waar twee platen uit elkaar bewegen.', ['IJsland ligt vlak bij de evenaar, waar het warm is.', 'IJsland ligt midden op één stevige plaat.', 'Het ijs op IJsland verwarmt de bodem eronder.'],
    'Waar platen uit elkaar gaan, stroomt magma omhoog. Daardoor is er veel vulkanisme en zijn er warmwaterbronnen.');
  mc('B.6.2', 'b', 'Wat is erosie?', 'Het wegvoeren van materiaal door water, wind of ijs', ['Het uiteenvallen van gesteente op dezelfde plek', 'Het ontstaan van een vulkaan op de zeebodem', 'Het omhoogkomen van de bodem door plaatbewegingen'],
    'Bij verwering valt gesteente uit elkaar op zijn plek. Bij erosie wordt het materiaal meegenomen. Waar het weer neerkomt, heet het sedimentatie.');
  mc('B.6.2', 't', 'Hoe is een rivierdelta, zoals die van de Rijn en de Maas, ontstaan?', 'Doordat de rivier bij de monding zand en klei afzette', ['Door een aardbeving', 'Doordat landijs in de ijstijd het hele gebied uitschuurde tot een laagte'],
    'Bij de monding stroomt de rivier langzamer en laat ze het meegevoerde materiaal vallen. Een groot deel van Nederland is zo ontstaan.');
  mc('B.6.3', 'b', 'Wat is een tsunami?', 'Een vloedgolf door een beving onder de zeebodem', ['Een hevige storm met veel regen en wind', 'Een overstroming van een rivier na veel regen', 'Een hoge golf door eb en vloed bij volle maan'],
    'De zeebodem verschuift plotseling en zet een golf in gang die zich over de hele oceaan kan verplaatsen, zoals in 2004 in de Indische Oceaan.');
  mc('B.6.3', 't', 'Welke maatregel beperkt de schade bij aardbevingen?', 'Gebouwen aardbevingsbestendig bouwen', ['Meer gebouwen van baksteen zonder versteviging', 'Dijken verhogen'],
    'In Japan buigen gebouwen mee door flexibele constructies. Ook oefeningen en waarschuwingssystemen beperken slachtoffers.');
  mc('B.6.3', 't', 'Waardoor ontstaan deze aardbevingen?', 'Door de winning van aardgas uit de bodem', ['Groningen ligt op de grens van twee aardplaten.', 'Er liggen oude vulkanen onder Groningen.', 'Door de sterke getijden in de Waddenzee.'],
    'Dit zijn geïnduceerde aardbevingen: door de mens veroorzaakt. Daarom is de gaswinning uit het Groningenveld gestopt.', { ctx: 'Sinds de jaren negentig zijn er in de provincie Groningen honderden aardbevingen geweest. Duizenden huizen hebben schade.' });
  mc('B.6.4', 'b', 'Welk hooggebergte ligt langs de westkust van Zuid-Amerika, waar een oceanische plaat onder het continent schuift?', 'De Andes', ['De Himalaya', 'De Alpen', 'De Pyreneeën'],
    'Waar een zware oceanische plaat onder een continentale plaat schuift, ontstaan een hooggebergte, vulkanen en aardbevingen.');
  mc('B.6.4', 'b', 'Hoe is de Himalaya ontstaan?', 'Door de botsing van de Indische en de Euraziatische plaat', ['Door vulkanen op de Midden-Atlantische Rug', 'Doordat de Ganges in miljoenen jaren dikke lagen zand en klei afzette', 'Door een grote meteorietinslag in Azië'],
    'De Indische plaat beweegt nog steeds naar het noorden. Daardoor wordt de Himalaya, met de Mount Everest, nog altijd een beetje hoger.');
  jo('B.6.1', JO, [['De aardkorst bestaat uit platen die langzaam bewegen.', true], ['Europees Nederland ligt midden op een aardplaat, ver van de plaatgrenzen.', true], ['Een gebergte ontstaat in een paar jaar tijd.', false]],
    'Plaatbewegingen gaan een paar centimeter per jaar. Een gebergte ontstaat in miljoenen jaren.');

  // ===== B.7 Bronnen van energie =====
  mc('B.7.1', 'b', 'Welke energiebron is fossiel?', 'Aardgas', ['Wind', 'Zonne-energie', 'Waterkracht'],
    'Fossiele brandstoffen, zoals aardgas, aardolie en steenkool, zijn miljoenen jaren geleden ontstaan uit resten van planten en dieren. Ze raken op.');
  mc('B.7.1', 'b', 'Welke duurzame energiebron wordt in Nederland op zee steeds meer gebruikt?', 'Windenergie', ['Aardolie', 'Steenkool', 'Kernenergie'],
    'In de Noordzee staan steeds meer windparken. Op zee waait het harder en vaker dan op land.');
  mc('B.7.1', 'b', 'Waar staat de kerncentrale die in Nederland stroom levert?', 'In Borssele', ['In Groningen', 'In Rotterdam', 'In Dodewaard'],
    'Borssele is de enige kerncentrale in Nederland die elektriciteit levert. Er zijn plannen voor nieuwe kerncentrales.');
  mc('B.7.1', 't', 'Wat is een nadeel van fossiele brandstoffen?', 'Bij verbranding komt CO₂ vrij en de voorraden raken op.', ['Ze werken alleen als het waait of de zon schijnt.', 'Ze leveren geen warmte, alleen elektriciteit.'],
    'De CO₂ draagt bij aan klimaatverandering. Duurzame bronnen raken niet op, maar zijn afhankelijk van weer en seizoen.');
  mc('B.7.2', 't', 'Wat is het verband tussen welvaart en energieverbruik?', 'Rijke landen gebruiken per inwoner veel meer energie.', ['Arme landen gebruiken per inwoner de meeste energie.', 'Er is geen enkel verband tussen welvaart en energie.', 'Alle landen gebruiken per inwoner evenveel energie.'],
    'Meer welvaart betekent meer auto’s, apparaten, verwarming en industrie. Een inwoner van de VS gebruikt vele malen meer energie dan iemand in Niger.');
  mc('B.7.2', 't', 'Waarom betekent meer energieverbruik niet altijd meer welzijn?', 'Welzijn gaat ook over gezondheid en schone lucht.', ['Welzijn en welvaart betekenen precies hetzelfde.', 'Energie heeft geen invloed op het leven van mensen.'],
    'Welvaart gaat over geld en spullen, welzijn over hoe goed je je voelt en hoe gezond je leeft.');
  mc('B.7.1', 't', 'Waarom is Nederland gestopt met gaswinning uit het Groningenveld?', 'De gaswinning veroorzaakte aardbevingen en schade aan huizen.', ['Het gas in het Groningenveld was helemaal op.', 'Gas mag in Europa niet meer gebruikt worden.', 'Het gasveld lag onder een beschermd natuurgebied, de Waddenzee, waar boren verboden is.'],
    'Er zat nog gas in de bodem, maar de schade en onveiligheid voor bewoners werden te groot.');
  jo('B.7.1', JO, [['Zonne- en windenergie zijn afhankelijk van het weer.', true], ['Biomassa, zoals hout, is een vorm van fossiele brandstof.', false], ['Een groot deel van de Nederlandse energie komt nog uit fossiele brandstoffen.', true]],
    'Biomassa groeit opnieuw aan en geldt daarom als hernieuwbaar, al is het niet zonder nadelen.');

  // ===== B.8 Water =====
  vo('B.8.1', 'Zet de stappen van de waterkringloop in de goede volgorde, te beginnen bij de zee.', ['Water verdampt uit de zee', 'Waterdamp koelt af en vormt wolken', 'Neerslag valt op het land', 'Water stroomt via rivieren terug naar zee'],
    'Verdamping, condensatie, neerslag en afvoer vormen samen de waterkringloop. Een deel zakt ook in de bodem als grondwater.');
  mc('B.8.2', 'b', 'Welk deel van al het water op aarde is zoet?', 'Ongeveer 3 procent', ['Ongeveer 30 procent', 'Ongeveer 50 procent', 'Ongeveer 97 procent'],
    'Ongeveer 97 procent is zout zeewater. Van het zoete water zit het meeste vast in ijs.');
  mc('B.8.2', 'b', 'Waar zit het meeste zoete water op aarde?', 'In ijskappen en gletsjers', ['In rivieren en beken', 'In grote meren', 'In wolken en waterdamp in de lucht'],
    'Ongeveer twee derde van het zoete water is ijs, vooral op Antarctica en Groenland. Daarna komt het grondwater.');
  mc('B.8.2', 't', 'Waardoor komt dat?', 'Door zeespiegelstijging en bodemdaling komt zout water omhoog.', ['Er wordt in de winter veel zout gestrooid op de wegen.', 'Het regent steeds vaker zout water boven het land.', 'Rivieren voeren zout aan vanuit de bergen.'],
    'Dat heet verzilting. Het is een probleem voor de landbouw, omdat de meeste gewassen slecht tegen zout kunnen.', { ctx: 'Boeren in de polders van West-Nederland merken dat hun slootwater en hun grond steeds zouter worden.' });
  mc('B.8.3', 'b', 'Wat waren de Deltawerken?', 'Dammen en keringen in Zeeland en Zuid-Holland na 1953', ['Dijken langs de Maas in Limburg na de overstromingen', 'Kanalen rond Amsterdam voor de scheepvaart', 'Gemalen in de Beemster om het land droog te houden'],
    'Bij de watersnoodramp van 1953 kwamen 1836 mensen om. Met de Deltawerken werd de kust veel korter en veiliger.');
  mc('B.8.3', 't', 'Waarom gebeurt dit?', 'Om de kustlijn op zijn plek te houden', ['Om meer stranden voor toeristen te maken', 'Om het zeewater langs de kust zouter te maken', 'Om nieuwe eilanden te maken voor woningen'],
    'Golven en stroming slaan elk jaar zand weg. Met zandsuppletie blijft de kustlijn op zijn plek en groeien strand en duinen mee met de zeespiegel.', { ctx: 'Elk jaar spuiten schepen langs de Nederlandse kust miljoenen kubieke meters zand op het strand en vlak voor de kust.' });
  mc('B.8.3', 'b', 'Wat is de Afsluitdijk?', 'Een dijk uit 1932 die de Zuiderzee afsloot', ['Een dijk rond het eiland Texel tegen stormen', 'Een dam in de Westerschelde bij Vlissingen', 'Een dijk langs de Rijn bij Arnhem'],
    'Door de Afsluitdijk werd de kust veel korter. Daarna konden polders als de Noordoostpolder en Flevoland worden drooggelegd.');
  mc('B.8.4', 't', 'Welke maatregel hoort bij Ruimte voor de Rivier?', 'Dijken landinwaarts verleggen, zodat de rivier meer ruimte heeft', ['De rivier smaller maken met hoge betonnen muren', 'De rivier in de steden helemaal overkappen', 'Meer huizen bouwen in de uiterwaarden, zodat de dijken beter worden onderhouden'],
    'Bij Nijmegen is een dijk verlegd en een nevengeul gegraven. Zo kan bij hoogwater meer water afstromen en daalt de waterstand.');
  mc('B.8.4', 't', 'Waardoor komt dat?', 'Er valt lang veel regen in het stroomgebied van de Rijn.', ['De zee duwt het water elke winter de rivier op.', 'Er wordt dan minder water uit de rivier gepompt.', 'In de winter verdampt er helemaal geen water.'],
    'Hoogwater bij Lobith komt vooral door langdurige regen in de winter, soms samen met smeltende sneeuw in de Duitse middelgebergten. Smeltwater uit de Alpen geeft de Rijn vooral in de zomer water.', { ctx: 'Bij Lobith, waar de Rijn Nederland binnenkomt, staat het water in de winter en het vroege voorjaar vaak hoog.' });
  mc('B.8.5', 'b', 'Wat is een gevolg van een gebrek aan schoon drinkwater?', 'Ziekten zoals diarree en cholera verspreiden zich snel.', ['Mensen worden juist langer en sterker.', 'Er groeien juist meer gewassen, omdat boeren het vuile water op het land gebruiken.'],
    'Schoon drinkwater en riolering zijn de belangrijkste stappen voor een betere gezondheid, vooral voor jonge kinderen.');
  jo('B.8.3', JO, [['Zonder dijken en duinen zou ongeveer 60 procent van Nederland regelmatig kunnen overstromen.', true], ['De Oosterscheldekering staat altijd dicht.', false], ['De Maeslantkering beschermt Rotterdam tegen hoogwater vanuit zee.', true]],
    'De Oosterscheldekering gaat alleen dicht bij storm. Zo blijft het getij in de Oosterschelde bestaan voor natuur en visserij.');


  // ===== Vragen met kaarten, grafieken en tabellen (topografie in context) =====
  // Bij een kaartvraag met letters blijft de volgorde A, B, C, D vast staan (vast: true).
  let nr = 0;
  const fig = (spec, alt, bijschrift) => Object.assign({ id: 'ak-' + String(++nr).padStart(3, '0'), alt }, bijschrift ? { bijschrift } : {}, spec);
  const ABCD = ['A', 'B', 'C', 'D'];
  const lt = (ld, niv, v, goed, f, uitleg) => V.push({ soort: 'mc', ld, niv, v, goed, opties: ABCD.slice(), vast: true, fig: f, uitleg });
  const kaart = (k, merk, alt, extra) => fig(Object.assign({ kaart: k, merk: merk.map((id, i) => (typeof id === 'string' ? { id, l: ABCD[i] } : Object.assign({ l: ABCD[i] }, id))) }, extra || {}), alt);
  const NL4 = 'Kaart van Nederland met vier plekken, aangegeven met de letters A tot en met D.';
  const EU4 = 'Kaart van Europa met vier plekken, aangegeven met de letters A tot en met D.';
  const W4 = 'Wereldkaart met vier plekken, aangegeven met de letters A tot en met D.';

  // Nederland
  let k = kaart('nl', ['plaats:Rotterdam', 'plaats:Amsterdam', 'plaats:Eindhoven', 'plaats:Groningen'], NL4);
  lt('B.3.2', 'b', 'Op de kaart zijn vier steden aangegeven. Welke letter geeft de stad met de grootste zeehaven van Europa aan?', 'A', k,
    'Rotterdam (A) ligt aan de monding van Rijn en Maas. De grootste schepen varen vanaf zee direct de Maasvlakte op.');
  lt('B.3.2', 't', 'Welke letter geeft de stad aan die het centrum is van de hightechindustrie in Nederland (Brainport)?', 'C', k,
    'Rond Eindhoven (C) zitten veel technologiebedrijven, zoals ASML en Philips, en de Technische Universiteit.');
  k = kaart('nl', ['prov:Flevoland', 'prov:Drenthe', 'prov:Zeeland', 'prov:Limburg'], 'Kaart van Nederland met vier provincies gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.1.8', 'b', 'Welke provincie bestaat bijna helemaal uit land dat in de twintigste eeuw is drooggelegd?', 'A', k,
    'Flevoland (A) bestaat uit polders in het IJsselmeer, drooggelegd tussen 1942 en 1968. Het is de jongste provincie.');
  lt('B.1.7', 't', 'In welke provincie vind je heuvels van kalksteen, het hoogste deel van Europees Nederland?', 'D', k,
    'In Zuid-Limburg (D) ligt het heuvelland, met de Vaalserberg van 322 meter.');
  lt('B.1.7', 't', 'In welke provincie liggen veel hunebedden op de zandgronden?', 'B', k,
    'De hunebedden liggen vooral op de Hondsrug in Drenthe (B). Ze zijn gebouwd van zwerfstenen die in de ijstijd zijn meegevoerd.');
  k = kaart('nl', ['nl:Veluwe', 'nl:Noordoostpolder', 'nl:Biesbosch', 'nl:Zeeuws-Vlaanderen'], NL4);
  lt('B.1.8', 't', 'In welk gebied liggen stuwwallen uit de ijstijd, nu met bossen en heide?', 'A', k,
    'Het landijs duwde in de voorlaatste ijstijd zand en grind omhoog tot stuwwallen. De Veluwe (A) is daar het grootste voorbeeld van.');
  lt('B.1.8', 't', 'Welk gebied is een zoetwatergetijdengebied met kreken en wilgenbossen, ontstaan na een stormvloed in 1421?', 'C', k,
    'Door de Sint-Elisabethsvloed van 1421 overstroomde een groot gebied. Zo ontstond de Biesbosch (C).');
  k = kaart('nl', [{ id: 'nl:Westerschelde', dx: -10, dy: 55 }, { id: 'nl:Oosterschelde', dx: -15, dy: -50 }, 'nl:IJsselmeer', 'nl:Waddenzee'], 'Kaart van Nederland met vier wateren gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.8.3', 't', 'In welk water staat een stormvloedkering die meestal openstaat, zodat eb en vloed blijven bestaan?', 'B', k,
    'De Oosterscheldekering (B) gaat alleen dicht bij storm. Zo bleef het zoute getijdengebied met zijn natuur en visserij bestaan.');
  lt('B.8.2', 't', 'Welk water is een groot zoetwatermeer, dat ontstond toen de Afsluitdijk werd aangelegd?', 'C', k,
    'Na de Afsluitdijk (1932) werd de Zuiderzee het IJsselmeer (C). Het is nu een grote voorraad zoet water.');
  lt('B.1.7', 't', 'Welk water is een getijdengebied dat bij eb voor een deel droogvalt en op de Werelderfgoedlijst staat?', 'D', k,
    'De Waddenzee (D) ligt tussen de Waddeneilanden en de vaste wal. Bij eb vallen de wadplaten droog.');
  k = kaart('nl', [{ id: 'nl:Waal', at: 0.4, dx: -10, dy: -60 }, 'nl:IJssel', 'nl:Maas', 'nl:Noordzeekanaal'], 'Kaart van Nederland met vier wateren in het rood, aangegeven met de letters A tot en met D.');
  lt('B.8.4', 'v', 'Door welke rivier stroomt het meeste Rijnwater naar zee?', 'A', k,
    'Bij Pannerden splitst de Rijn. Ongeveer twee derde van het water gaat via de Waal (A) naar zee.');
  lt('A.2.2', 't', 'Welke verbinding gaf de haven van Amsterdam een directe vaarweg naar de Noordzee?', 'D', k,
    'Het Noordzeekanaal (D), geopend in 1876, loopt van Amsterdam naar IJmuiden.');
  lt('B.8.4', 't', 'Welke rivier komt uit Frankrijk en wordt vooral door regenwater gevoed, waardoor de waterstand sterk kan wisselen?', 'C', k,
    'De Maas (C) ontspringt in Frankrijk. Omdat ze bijna alleen regenwater krijgt, is ze na veel regen hoog en in droge zomers laag.');
  k = kaart('nl', ['plaats:Vaals', 'plaats:Lobith', 'plaats:Ter Apel', 'plaats:Sluis'], NL4);
  lt('B.8.4', 't', 'Bij welke plaats stroomt de Rijn Nederland binnen?', 'B', k,
    'Bij Lobith (B) komt de Rijn Nederland binnen. Daar wordt ook de hoeveelheid Rijnwater gemeten.');
  lt('B.5.1', 't', 'Bij welke plaats komen de grenzen van Nederland, België en Duitsland samen?', 'A', k,
    'Het Drielandenpunt ligt op de Vaalserberg bij Vaals (A), in het uiterste zuidoosten van Nederland.');
  k = kaart('nl', ['plaats:Urk', 'plaats:Lelystad', 'plaats:Almere', 'plaats:Emmeloord'], NL4, { zoom: 0.35 });
  lt('B.1.8', 't', 'Welke plaats was vroeger een eiland in de Zuiderzee?', 'A', k,
    'Urk (A) lag als eiland in de Zuiderzee. Door de aanleg van de Noordoostpolder is het met het vasteland verbonden.');
  k = kaart('nl', ['plaats:Lisse', 'plaats:Gouda', 'plaats:Kinderdijk', 'plaats:Naaldwijk'], NL4, { zoom: 0.35 });
  lt('B.1.9', 't', 'Rond welke plaats liggen bollenvelden op de zandgrond achter de duinen?', 'A', k,
    'De bollenstreek rond Lisse (A) ligt op oude strandwallen. Die kalkrijke zandgrond is goed voor bloembollen.');
  lt('B.1.9', 't', 'Rond welke plaats staan heel veel kassen voor groente en bloemen?', 'D', k,
    'Naaldwijk (D) ligt in het Westland, het grootste kassengebied van Nederland, dicht bij de haven van Rotterdam.');
  lt('B.8.3', 't', 'Bij welke plaats staan negentien molens die vroeger een polder droog hielden en op de Werelderfgoedlijst staan?', 'C', k,
    'De molens van Kinderdijk (C) pompten water uit de lage polders naar de rivier.');
  k = kaart('nl', ['plaats:Enschede', 'plaats:Nijmegen', 'plaats:Deventer', 'plaats:Zwolle'], NL4, { zoom: 0.3 });
  lt('B.3.1', 't', 'Welke stad ligt in Twente en was lange tijd een centrum van de textielindustrie?', 'A', k,
    'Enschede (A) en andere Twentse steden hadden veel textielfabrieken. In de jaren zestig en zeventig sloten de meeste, omdat produceren in lagelonenlanden goedkoper was.');
  lt('A.2.6', 't', 'Welke stad ligt aan de Waal en geldt als de oudste stad van Nederland?', 'B', k,
    'Nijmegen (B) ontstond bij een Romeinse legerplaats aan de Waal.');
  k = kaart('nl', ['nl:Texel', 'nl:Vlieland', 'nl:Terschelling', 'nl:Ameland'], 'Kaart van Noord-Nederland met vier Waddeneilanden gekleurd en aangegeven met de letters A tot en met D.', { zoom: 0.15, ook: ['plaats:Den Helder'] });
  lt('A.2.6', 'b', 'Welk Waddeneiland is het grootste en ligt vlak bij Den Helder?', 'A', k,
    'Texel (A) is het grootste Waddeneiland. De veerboot vaart vanuit Den Helder.');
  k = kaart('nl', ['prov:Groningen', 'prov:Friesland', 'prov:Overijssel', 'prov:Noord-Brabant'], 'Kaart van Nederland met vier provincies gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.7.1', 'b', 'In welke provincie ligt het grote aardgasveld waar door de gaswinning aardbevingen ontstonden?', 'A', k,
    'Het Groningenveld (A) was het grootste gasveld van Europa. Door de bodemdaling en aardbevingen is de winning in 2024 definitief gestopt.');
  lt('B.5.4', 't', 'In welke provincie is naast het Nederlands nog een officiële taal erkend?', 'B', k,
    'In Friesland (B) is het Fries een officiële taal. Op school en in de gemeente mag je Fries gebruiken.');

  // Bevolkingsdichtheid per provincie (gekleurde kaart met legenda)
  const DICHT = { hoog: '#b5452b', mid: '#e8956b', laag: '#f7dcc6' };
  const dicht = fig({ kaart: 'nl', vlakken: [
    ...['Zuid-Holland', 'Noord-Holland', 'Utrecht'].map(n => ({ id: 'prov:' + n, kleur: DICHT.hoog })),
    ...['Noord-Brabant', 'Limburg', 'Gelderland'].map(n => ({ id: 'prov:' + n, kleur: DICHT.mid })),
    ...['Overijssel', 'Flevoland', 'Groningen', 'Friesland', 'Drenthe', 'Zeeland'].map(n => ({ id: 'prov:' + n, kleur: DICHT.laag }))],
    legendaTitel: 'Inwoners per km²', legenda: [[DICHT.hoog, 'meer dan 900'], [DICHT.mid, '400 tot 900'], [DICHT.laag, 'minder dan 400']] },
    'Kaart van Nederland met de bevolkingsdichtheid per provincie in drie klassen.', 'Bevolkingsdichtheid per provincie (afgerond, 2023)');
  V.push({ soort: 'mc', ld: 'A.3.2', niv: 'b', v: 'Welke uitspraak beschrijft het patroon op de kaart het best?', goed: 'De dichtstbevolkte provincies liggen in het westen.', opties: ['De dichtstbevolkte provincies liggen in het westen.', 'De dichtstbevolkte provincies liggen aan de grens.', 'Het noorden is dichter bevolkt dan het zuiden.', 'Alle provincies aan zee zijn dun bevolkt.'], fig: dicht,
    uitleg: 'Zuid-Holland, Noord-Holland en Utrecht vormen samen grotendeels de Randstad. Zeeland ligt ook aan zee, maar is dun bevolkt.' });
  V.push({ soort: 'mc', ld: 'A.3.3', niv: 't', v: 'Hoe verklaar je het patroon op de kaart het best?', goed: 'In het westen liggen de grote steden met veel werk, havens en voorzieningen.', opties: ['In het westen liggen de grote steden met veel werk, havens en voorzieningen.', 'In het westen ligt de grond hoger dan in het oosten en is het dus veiliger om te wonen.', 'In het oosten is het klimaat te koud voor veel mensen.', 'In het oosten mag de overheid geen nieuwe huizen bouwen.'], fig: dicht,
    uitleg: 'Mensen wonen waar werk is. Door de handel en de havens groeiden de steden in het westen al vanaf de Gouden Eeuw.' });
  V.push({ soort: 'mc', ld: 'A.3.1', niv: 't', v: 'Welke provincie zit volgens de kaart in dezelfde klasse als Noord-Brabant?', goed: 'Gelderland', opties: ['Gelderland', 'Overijssel', 'Utrecht', 'Zeeland'], fig: dicht,
    uitleg: 'Noord-Brabant, Limburg en Gelderland hebben de middelste kleur: 400 tot 900 inwoners per km².' });

  // Europa
  k = kaart('eu', ['rivier:Rijn', 'rivier:Donau', 'rivier:Rhône', 'rivier:Elbe'], 'Kaart van Europa met vier rivieren in het rood, aangegeven met de letters A tot en met D.', { zoom: 0.15 });
  lt('B.3.2', 't', 'Welke rivier stroomt van de Alpen naar de Noordzee en is de drukste binnenvaartroute van Europa?', 'A', k,
    'De Rijn (A) verbindt Zwitserland, Duitsland en Nederland met de Noordzee. Veel goederen gaan per binnenvaartschip van Rotterdam naar het Ruhrgebied.');
  lt('A.2.6', 't', 'Welke rivier stroomt door tien landen en mondt uit in de Zwarte Zee?', 'B', k,
    'De Donau (B) ontspringt in Duitsland en stroomt onder andere langs Wenen, Bratislava, Boedapest en Belgrado.');
  lt('A.2.6', 'v', 'Welke rivier stroomt via Lyon naar de Middellandse Zee?', 'C', k,
    'De Rhône (C) komt uit de Zwitserse Alpen, stroomt door het Meer van Genève en via Lyon naar de Middellandse Zee.');
  k = kaart('eu', ['berg:Alpen', 'berg:Pyreneeën', 'berg:Karpaten', 'berg:Scandinavisch Hoogland'], 'Kaart van Europa met vier gebergten gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.5.1', 'b', 'Welk gebergte vormt een natuurlijke grens tussen Frankrijk en Spanje?', 'B', k,
    'De Pyreneeën (B) liggen tussen Frankrijk en Spanje. Een gebergte, rivier of zee als grens heet een natuurlijke grens.');
  lt('B.6.4', 't', 'Welk gebergte is het hoogste van West-Europa en ontstond doordat de Afrikaanse plaat tegen de Euraziatische plaat drukt?', 'A', k,
    'De Alpen (A) zijn een jong plooiingsgebergte. De Mont Blanc is met ruim 4800 meter de hoogste top.');
  lt('B.6.2', 't', 'In welk gebergte vind je aan de kust veel fjorden, uitgeschuurd door gletsjers in de ijstijd?', 'D', k,
    'Gletsjers schuurden in de ijstijd diepe dalen uit in het Scandinavisch Hoogland (D). Later liep de zee erin: de fjorden van Noorwegen.');
  k = kaart('eu', ['plaats:Frankfurt', 'plaats:Brussel', 'plaats:Straatsburg', 'plaats:Genève'], EU4, { zoom: 0.4 });
  lt('B.5.3', 't', 'In welke stad heeft het Europees Parlement zijn officiële zetel?', 'C', k,
    'De officiële zetel van het Europees Parlement is Straatsburg (C). Veel vergaderingen en het werk van de commissies zijn in Brussel.');
  lt('B.5.3', 'b', 'In welke stad heeft de Europese Commissie haar hoofdkantoor?', 'B', k,
    'Brussel (B) wordt vaak de hoofdstad van Europa genoemd. Daar zitten de Europese Commissie en de Raad van de EU.');
  k = kaart('eu', ['land:Noorwegen', 'land:Zwitserland', 'land:Verenigd Koninkrijk', 'land:Polen'], 'Kaart van Europa met vier landen gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.5.3', 't', 'Welk van deze vier landen is lid van de Europese Unie?', 'D', k,
    'Polen (D) is sinds 2004 lid. Noorwegen en Zwitserland zijn nooit lid geworden, en het Verenigd Koninkrijk verliet de EU in 2020.');
  k = kaart('eu', ['land:België', 'land:Zwitserland', 'land:Portugal', 'land:Oostenrijk'], 'Kaart van Europa met vier landen gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.5.4', 'b', 'In welk land is Nederlands een van de officiële talen?', 'A', k,
    'In België (A) zijn Nederlands, Frans en Duits officiële talen. In Vlaanderen spreken de mensen Nederlands.');
  lt('B.5.4', 't', 'In welk land zijn er vier officiële talen: Duits, Frans, Italiaans en Reto-Romaans?', 'B', k,
    'Zwitserland (B) heeft vier landstalen. Welke taal je spreekt, verschilt per deel van het land waar je woont.');
  k = kaart('eu', ['plaats:Essen', 'plaats:München', 'plaats:Hamburg', 'plaats:Berlijn'], EU4, { zoom: 0.3 });
  lt('B.3.2', 't', 'Welke stad ligt in het Ruhrgebied, vroeger het grootste steenkool- en staalgebied van Europa?', 'A', k,
    'Essen (A) ligt in het Ruhrgebied. Door de steenkool ontstonden daar in de negentiende eeuw veel mijnen en staalfabrieken.');
  lt('B.3.2', 't', 'Welke stad heeft de grootste zeehaven van Duitsland, aan de Elbe?', 'C', k,
    'Hamburg (C) ligt ongeveer honderd kilometer landinwaarts aan de Elbe, maar zeeschepen kunnen de stad bereiken.');
  k = kaart('eu', ['plaats:Athene', 'plaats:Oslo', 'plaats:Warschau', 'plaats:Dublin'], EU4);
  lt('B.1.4', 't', 'Welke stad heeft een Middellandse Zeeklimaat?', 'A', k,
    'Athene (A) heeft hete, droge zomers en zachte, natte winters: een Middellandse Zeeklimaat.');
  lt('B.1.3', 'v', 'Welke stad heeft het grootste verschil in temperatuur tussen zomer en winter, omdat ze het verst van de oceaan ligt?', 'C', k,
    'Warschau (C) ligt midden op het vasteland. Daar is het klimaat meer een landklimaat, met koude winters en warme zomers.');
  k = kaart('eu', ['plaats:Napels', { id: 'plaats:Wenen', dx: -38, dy: 18 }, 'plaats:Lyon', { id: 'plaats:Krakau', dx: 30, dy: -30 }], EU4);
  lt('B.6.3', 't', 'Bij welke stad ligt een actieve vulkaan?', 'A', k,
    'Bij Napels (A) ligt de Vesuvius. In het jaar 79 begroef een uitbarsting de Romeinse stad Pompeii.');

  // Wereld
  k = kaart('wereld', ['gebied:Sahara', 'gebied:Amazonegebied', { id: 'berg:Himalaya', dx: -35, dy: 30 }, { id: 'gebied:Siberië', dx: 0, dy: 2 }], 'Wereldkaart met vier gebieden gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.1.4', 'b', 'Welk gebied heeft een tropisch regenwoudklimaat?', 'B', k,
    'Het Amazonegebied (B) ligt rond de evenaar. Het is er het hele jaar warm en het regent veel.');
  lt('B.6.4', 't', 'Welk gebergte ontstond doordat de Indische plaat tegen de Euraziatische plaat botst?', 'C', k,
    'De Himalaya (C) wordt nog steeds iets hoger, omdat India naar het noorden blijft schuiven.');
  lt('B.1.3', 't', 'In welk gebied is het droog doordat er rond de keerkring vaak hoge luchtdruk ligt?', 'A', k,
    'Bij de Sahara (A) daalt lucht. Dalende lucht warmt op en vormt geen wolken, dus valt er bijna geen regen.');
  lt('B.1.4', 't', 'Welk gebied heeft vooral naaldbos (taiga) en strenge winters?', 'D', k,
    'Siberië (D) ligt ver van zee en ver naar het noorden. Daar groeit vooral naaldbos en de winters zijn erg koud.');
  k = kaart('wereld', ['rivier:Nijl', 'rivier:Amazone', 'rivier:Mississippi', 'rivier:Ganges'], 'Wereldkaart met vier rivieren in het rood, aangegeven met de letters A tot en met D.');
  lt('A.3.3', 't', 'Langs welke rivier wonen bijna alle mensen van een woestijnland, omdat er verder geen water is?', 'A', k,
    'In Egypte wonen bijna alle mensen langs de Nijl (A) en in de Nijldelta. Daar is water voor de landbouw.');
  lt('B.8.1', 't', 'Welke rivier voert verreweg het meeste water naar zee?', 'B', k,
    'De Amazone (B) stroomt door het regenwoud, waar het veel regent. Geen andere rivier voert ook maar half zoveel water af.');
  lt('B.5.4', 't', 'Langs welke rivier liggen plaatsen die heilig zijn voor hindoes?', 'D', k,
    'De Ganges (D) in India is voor hindoes een heilige rivier. In Varanasi baden pelgrims in het water.');
  k = kaart('wereld', ['land:India', 'land:China', 'land:Nigeria', 'land:Brazilië'], 'Wereldkaart met vier landen gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.2.1', 't', 'Welk land heeft sinds 2023 de meeste inwoners van de wereld?', 'A', k,
    'India (A) heeft China in 2023 ingehaald. Beide landen hebben ongeveer 1,4 miljard inwoners.');
  lt('B.2.2', 'v', 'Welk land heeft de snelste procentuele bevolkingsgroei, omdat er veel kinderen per vrouw worden geboren?', 'C', k,
    'In Nigeria (C) krijgen vrouwen gemiddeld meer dan vier kinderen. China en Brazilië zitten al in de laatste fase van de demografische transitie.');
  lt('B.5.4', 'b', 'In welk land is Portugees de officiële taal?', 'D', k,
    'Brazilië (D) was een kolonie van Portugal. In de rest van Zuid-Amerika wordt vooral Spaans gesproken.');
  k = kaart('wereld', ['land:Indonesië', 'land:Thailand', 'land:Italië', 'land:Suriname'], 'Wereldkaart met vier landen gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.5.4', 't', 'In welk land wonen de meeste moslims van de wereld?', 'A', k,
    'Indonesië (A) had in 2025 ruim 280 miljoen inwoners, van wie de grote meerderheid moslim is.');
  lt('B.5.4', 't', 'In welk land is het boeddhisme de grootste godsdienst?', 'B', k,
    'In Thailand (B) is ruim negen op de tien inwoners boeddhist. Je ziet er overal tempels en monniken.');
  lt('B.5.2', 'b', 'In welk land is Nederlands de officiële taal, door de koloniale geschiedenis?', 'D', k,
    'Suriname (D) was tot 1975 een Nederlandse kolonie. Nederlands is er nog steeds de officiële taal.');
  k = kaart('wereld', ['land:Japan', 'land:Australië', 'land:Egypte', 'land:Brazilië'], 'Wereldkaart met vier landen gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.6.4', 'b', 'Welk land ligt op de grens van platen en heeft daardoor veel aardbevingen en vulkanen?', 'A', k,
    'Japan (A) ligt aan de Ring van Vuur rond de Grote Oceaan. Daar schuiven platen onder elkaar.');
  k = kaart('wereld', ['land:Mali', 'land:Zuid-Afrika', 'land:KEN', 'land:Egypte'], 'Wereldkaart met vier landen gekleurd en aangegeven met de letters A tot en met D.');
  lt('B.4.1', 't', 'Welk land ligt in de Sahel, waar droogte en woestijnvorming grote problemen zijn?', 'A', k,
    'De Sahel is de droge strook ten zuiden van de Sahara. Mali (A) ligt er voor een groot deel in.');
  k = kaart('wereld', ['plaats:Sjanghai', 'plaats:Dubai', 'plaats:Lagos', 'plaats:Mumbai'], W4);
  lt('B.3.3', 't', 'Welke stad heeft de grootste containerhaven van de wereld?', 'A', k,
    'Sjanghai (A) ligt aan de monding van de Jangtsekiang. Veel producten uit Chinese fabrieken gaan daar de wereld over.');

  // Klimaatgrafieken (gemiddelden per maand, afgerond)
  const KG = 'Klimaatgrafiek met de gemiddelde temperatuur per maand als lijn en de neerslag per maand als staven.';
  const kg = (titel, temp, neerslag) => fig({ grafiek: 'klimaat', titel, temp, neerslag }, KG);
  const kP = kg('Plaats P', [3, 4, 7, 10, 13, 16, 18, 18, 15, 11, 7, 4], [70, 58, 57, 41, 57, 65, 78, 82, 77, 80, 79, 80]);
  const kQ = kg('Plaats Q', [-6, -6, -1, 7, 13, 17, 19, 17, 11, 5, -1, -5], [53, 44, 39, 37, 61, 77, 84, 82, 68, 71, 55, 52]);
  const kR = kg('Plaats R', [14, 15, 18, 21, 25, 28, 29, 29, 27, 24, 19, 16], [5, 4, 4, 1, 0, 0, 0, 0, 0, 1, 3, 6]);
  const kS = kg('Plaats S', [26, 27, 28, 28, 28, 28, 28, 28, 28, 28, 27, 26], [240, 160, 180, 170, 170, 160, 160, 170, 160, 190, 260, 300]);
  const kT = kg('Plaats T', [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 13, 9], [70, 70, 60, 70, 50, 35, 20, 30, 75, 100, 110, 85]);
  const kU = kg('Plaats U', [24, 25, 27, 29, 30, 29, 28, 28, 28, 29, 28, 26], [1, 0, 0, 1, 15, 520, 840, 580, 350, 90, 15, 5]);
  const kV = kg('Plaats V', [23, 23, 22, 19, 16, 14, 13, 14, 16, 18, 20, 22], [100, 120, 130, 125, 120, 130, 100, 80, 70, 75, 85, 75]);
  const kmc = (ld, niv, v, goed, fout, f, uitleg) => mc(ld, niv, v, goed, fout, uitleg, { fig: f });
  kmc('B.1.2', 't', 'Bij welk klimaat hoort deze klimaatgrafiek?', 'Gematigd zeeklimaat', ['Landklimaat', 'Middellandse Zeeklimaat', 'Steppeklimaat'], kP,
    'Zachte winters (boven 0 °C), koele zomers en neerslag in alle maanden: een gematigd zeeklimaat, zoals in Nederland.');
  kmc('B.1.2', 't', 'Bij welk klimaat hoort deze klimaatgrafiek?', 'Landklimaat', ['Gematigd zeeklimaat', 'Poolklimaat', 'Woestijnklimaat'], kQ,
    'De winters zijn ver onder 0 °C en de zomers warm. Dat grote verschil past bij een landklimaat, ver van zee.');
  kmc('A.3.1', 't', 'Hoeveel scheelt de temperatuur ongeveer tussen de warmste en de koudste maand?', 'Ongeveer 25 °C', ['Ongeveer 13 °C', 'Ongeveer 19 °C', 'Ongeveer 6 °C'], kQ,
    'De warmste maand is juli met ongeveer 19 °C, de koudste januari met ongeveer −6 °C. Het verschil is dus ongeveer 25 °C.');
  kmc('B.1.2', 'b', 'Bij welk klimaat hoort deze klimaatgrafiek?', 'Woestijnklimaat', ['Savanneklimaat', 'Middellandse Zeeklimaat', 'Tropisch regenwoudklimaat'], kR,
    'Er valt bijna geen neerslag en het is warm: een woestijnklimaat, zoals in Egypte.');
  kmc('B.1.2', 'b', 'Bij welk klimaat hoort deze klimaatgrafiek?', 'Tropisch regenwoudklimaat', ['Moessonklimaat', 'Savanneklimaat', 'Gematigd zeeklimaat'], kS,
    'Elke maand ongeveer 27 °C en in elke maand veel regen: een tropisch regenwoudklimaat, dicht bij de evenaar.');
  kmc('A.3.1', 't', 'Wat valt op aan de temperatuur in deze grafiek?', 'Die is het hele jaar bijna even hoog.', ['Die is in de zomer veel hoger dan in de winter.', 'Die zakt in de winter onder het vriespunt.', 'Die is het hoogst in december en januari.'], kS,
    'De lijn is bijna vlak: het verschil tussen de warmste en de koudste maand is maar ongeveer 2 °C. Dat past bij een plaats bij de evenaar.');
  kmc('B.1.2', 't', 'Bij welk klimaat hoort deze klimaatgrafiek?', 'Middellandse Zeeklimaat', ['Gematigd zeeklimaat', 'Woestijnklimaat', 'Moessonklimaat'], kT,
    'Warme, droge zomers en zachte winters met de meeste regen in de herfst en winter: een Middellandse Zeeklimaat.');
  kmc('B.1.6', 't', 'In welke periode valt er bij deze plaats de meeste neerslag, en waardoor komt dat?', 'Van juni tot september, door de natte zomermoesson vanaf zee', ['Van december tot maart, door stormen vanaf de oceaan', 'Het hele jaar evenveel, door de hoge temperatuur', 'Van juni tot september, door droge wind uit het binnenland'], kU,
    'In de zomer waait vochtige lucht vanaf de Indische Oceaan landinwaarts: de moesson. In de winter waait de wind van het land af en is het droog.');
  kmc('B.1.1', 'v', 'Ligt plaats V op het noordelijk of op het zuidelijk halfrond?', 'Zuidelijk halfrond, want het is in januari het warmst.', ['Noordelijk halfrond, want het is in juli het warmst.', 'Zuidelijk halfrond, want er valt veel regen in maart.', 'Noordelijk halfrond, want het vriest nooit.'], kV,
    'Op het zuidelijk halfrond zijn de seizoenen omgekeerd: daar is het zomer in december, januari en februari.');

  // Bevolkingspiramides
  const pir = fig({ grafiek: 'piramide', titels: ['Land P', 'Land Q'], reeksen: [
    { man: [8, 7.5, 7, 6.5, 5.5, 4.5, 3.8, 3.2, 2.6, 2.1, 1.7, 1.3, 1, 0.7, 0.5, 0.3, 0.2], vrouw: [7.8, 7.3, 6.9, 6.4, 5.5, 4.6, 3.9, 3.3, 2.7, 2.2, 1.8, 1.4, 1.1, 0.8, 0.6, 0.4, 0.3] },
    { man: [2.3, 2.5, 2.7, 2.9, 3.1, 3, 3, 3.1, 3.2, 3.4, 3.7, 3.8, 3.6, 3.3, 2.9, 2.2, 2], vrouw: [2.2, 2.4, 2.6, 2.8, 3, 3, 3, 3.1, 3.2, 3.4, 3.7, 3.8, 3.7, 3.5, 3.2, 2.6, 3] }] },
    'Twee bevolkingspiramides. Land P heeft een brede basis en een smalle top. Land Q is onder smal en in het midden en boven breed.', 'Opbouw van de bevolking naar leeftijd (groepen van 5 jaar)');
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 't', v: 'Welk land is waarschijnlijk een arm land met een snel groeiende bevolking?', goed: 'Land P, want er zijn veel kinderen en weinig ouderen.', opties: ['Land P, want er zijn veel kinderen en weinig ouderen.', 'Land Q, want er zijn veel ouderen en weinig kinderen.', 'Land P, want er zijn meer vrouwen dan mannen.', 'Land Q, want de piramide is in het midden het breedst.'], fig: pir,
    uitleg: 'Een brede basis betekent veel geboorten. Een smalle top betekent dat weinig mensen oud worden. Dat past bij een arm land.' });
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 't', v: 'Wat laat de piramide van land Q zien?', goed: 'Vergrijzing en ontgroening', opties: ['Vergrijzing en ontgroening', 'Een geboortegolf', 'Een hoge kindersterfte', 'Veel jonge migranten die gezinnen stichten'], fig: pir,
    uitleg: 'Er worden weinig kinderen geboren (ontgroening) en er zijn veel ouderen (vergrijzing), zoals in Nederland en Japan.' });
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 'v', v: 'In welke fase van de demografische transitie zit land Q waarschijnlijk?', goed: 'De laatste fase: geboorte en sterfte zijn allebei laag.', opties: ['De laatste fase: geboorte en sterfte zijn allebei laag.', 'De eerste fase: geboorte en sterfte zijn allebei hoog.', 'De tweede fase: de sterfte daalt, de geboorte blijft hoog.', 'De derde fase: de geboorte stijgt weer snel.'], fig: pir,
    uitleg: 'Weinig kinderen en veel ouderen: de geboorte is laag en mensen worden oud, dus ook de sterfte is laag.' });

  // Lijngrafieken
  const wb = fig({ grafiek: 'lijn', titel: 'Wereldbevolking', x: [1800, 1850, 1900, 1950, 2000, 2020], reeksen: [{ naam: 'wereld', y: [1, 1.2, 1.6, 2.5, 6.1, 7.8] }], yMax: 8, yStap: 1, eenheid: 'miljard' },
    'Lijngrafiek van de wereldbevolking van 1800 tot 2020, van 1 miljard naar bijna 8 miljard.', 'Afgeronde schattingen van de Verenigde Naties');
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 'b', v: 'In welke periode groeide de wereldbevolking het snelst?', goed: '1950–2000', opties: ['1950–2000', '1800–1850', '1850–1900', '1900–1950'], fig: wb,
    uitleg: 'Tussen 1950 en 2000 kwamen er ongeveer 3,6 miljard mensen bij. Door betere voeding, medicijnen en schoon water daalde de sterfte, terwijl er nog veel kinderen werden geboren.' });
  V.push({ soort: 'mc', ld: 'A.3.1', niv: 't', v: 'Hoeveel keer zo groot werd de wereldbevolking ongeveer tussen 1900 en 2000?', goed: 'Bijna 4 keer zo groot', opties: ['Bijna 4 keer zo groot', 'Ongeveer 2 keer zo groot', 'Ongeveer 6 keer zo groot', 'Ongeveer 10 keer zo groot'], fig: wb,
    uitleg: 'In 1900 ongeveer 1,6 miljard en in 2000 ongeveer 6,1 miljard. 6,1 : 1,6 is ongeveer 3,8.' });
  const st = fig({ grafiek: 'lijn', titel: 'Deel van de wereldbevolking dat in steden woont', x: [1950, 1975, 2000, 2020], reeksen: [{ naam: 'stad', y: [30, 38, 47, 56] }], yMax: 70, yStap: 10, eenheid: '%' },
    'Lijngrafiek: het deel van de wereldbevolking in steden stijgt van 30 procent in 1950 naar 56 procent in 2020.', 'Afgeronde cijfers van de Verenigde Naties');
  V.push({ soort: 'mc', ld: 'B.2.3', niv: 't', v: 'Wanneer woonden er volgens de grafiek voor het eerst meer mensen in steden dan op het platteland?', goed: 'Tussen 2000 en 2020', opties: ['Tussen 2000 en 2020', 'Tussen 1950 en 1975', 'Tussen 1975 en 2000', 'Na 2020'], fig: st,
    uitleg: 'Meer dan de helft is boven 50%. In 2000 was het 47% en in 2020 56%, dus het omslagpunt ligt daartussen (rond 2007).' });
  V.push({ soort: 'mc', ld: 'B.2.3', niv: 'b', v: 'Hoe heet het proces dat de grafiek laat zien?', goed: 'Urbanisatie', opties: ['Urbanisatie', 'Suburbanisatie', 'Vergrijzing', 'Emigratie'], fig: st,
    uitleg: 'Urbanisatie betekent dat een steeds groter deel van de bevolking in steden woont.' });
  const nlb = fig({ grafiek: 'lijn', titel: 'Inwoners van Nederland', x: [1900, 1950, 1975, 2000, 2024], reeksen: [{ naam: 'Nederland', y: [5.1, 10, 13.6, 15.9, 17.9] }], yMax: 20, yStap: 5, eenheid: 'miljoen' },
    'Lijngrafiek: Nederland groeit van 5,1 miljoen inwoners in 1900 naar 17,9 miljoen in 2024.', 'Afgeronde cijfers van het CBS');
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 'v', v: 'In welke periode groeide de bevolking van Nederland per jaar het snelst?', goed: '1950–1975', opties: ['1950–1975', '1900–1950', '1975–2000', '2000–2024'], fig: nlb,
    uitleg: 'Van 1950 tot 1975 kwamen er 3,6 miljoen mensen bij in 25 jaar, ongeveer 144.000 per jaar. Dat kwam door de geboortegolf na de Tweede Wereldoorlog.' });

  // Tabellen
  const sect = { titel: 'Werkende bevolking per sector (in procenten)', kop: ['Land', 'Landbouw en visserij', 'Industrie', 'Diensten'], rijen: [['Land K', '65', '10', '25'], ['Land L', '2', '17', '81']] };
  V.push({ soort: 'mc', ld: 'B.4.1', niv: 't', v: 'Wat kun je uit de tabel afleiden?', goed: 'Land K is waarschijnlijk arm, want de meeste mensen werken in de landbouw.', opties: ['Land K is waarschijnlijk arm, want de meeste mensen werken in de landbouw.', 'Land L is waarschijnlijk arm, want er werken weinig mensen in de industrie.', 'Land K heeft meer fabrieken dan land L.', 'In land L is er geen landbouw.'], tabel: sect,
    uitleg: 'In arme landen werken de meeste mensen in de landbouw. In rijke landen werkt het grootste deel in de dienstverlening, zoals in Nederland.' });
  V.push({ soort: 'mc', ld: 'B.3.1', niv: 't', v: 'In welke sector werkt in land L het grootste deel van de mensen?', goed: 'In de tertiaire en quartaire sector', opties: ['In de tertiaire en quartaire sector', 'In de primaire sector', 'In de secundaire sector', 'In de industrie en de landbouw samen'], tabel: sect,
    uitleg: '81% werkt in de diensten. Commerciële diensten zijn de tertiaire sector, niet-commerciële diensten de quartaire sector.' });
  const ontw = { titel: 'Drie landen vergeleken', kop: ['Land', 'Inkomen per inwoner per jaar', 'Levensverwachting', 'Kinderen per vrouw'], rijen: [['Land A', '€ 900', '62 jaar', '4,8'], ['Land B', '€ 11.000', '75 jaar', '2,0'], ['Land C', '€ 52.000', '82 jaar', '1,5']] };
  V.push({ soort: 'mc', ld: 'B.4.1', niv: 'b', v: 'Welk land heeft volgens de tabel de hoogste ontwikkeling?', goed: 'Land C', opties: ['Land C', 'Land A', 'Land B', 'Dat kun je niet zeggen'], tabel: ontw,
    uitleg: 'Land C heeft het hoogste inkomen en de hoogste levensverwachting. Een hoge ontwikkeling gaat meestal samen met weinig kinderen per vrouw.' });
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 't', v: 'Waarom krijgen vrouwen in land A gemiddeld veel meer kinderen dan in land C?', goed: 'Kinderen helpen mee op het land en zorgen later voor hun ouders.', opties: ['Kinderen helpen mee op het land en zorgen later voor hun ouders.', 'In land A zijn de huizen groter dan in land C.', 'In land A hoeven kinderen niet naar school, dus hebben ouders meer tijd.', 'De mensen in land A worden ouder.'], tabel: ontw,
    uitleg: 'In arme landen zijn kinderen nodig als arbeidskracht en als oudedagsvoorziening. Ook sterven er meer jonge kinderen, en is er minder anticonceptie.' });
  V.push({ soort: 'mc', ld: 'B.2.2', niv: 't', v: 'Met hoeveel inwoners groeide deze gemeente in één jaar?', goed: '500', opties: ['500', '200', '1100', '3500'],
    tabel: { titel: 'Een gemeente in één jaar', kop: ['', 'Aantal'], rijen: [['Geboren', '1200'], ['Overleden', '1000'], ['Komen wonen (immigratie)', '800'], ['Gaan weg (emigratie)', '500']] },
    uitleg: 'Natuurlijke groei: 1200 − 1000 = 200. Migratiesaldo: 800 − 500 = 300. Samen groeit de gemeente met 500 inwoners.' });
  V.push({ soort: 'mc', ld: 'B.7.1', niv: 't', v: 'Welk deel van de elektriciteit in land M komt uit duurzame (hernieuwbare) bronnen?', goed: '25%', opties: ['25%', '30%', '15%', '55%'],
    tabel: { titel: 'Elektriciteit in land M (in procenten)', kop: ['Bron', 'Deel'], rijen: [['Steenkool', '40'], ['Aardgas', '30'], ['Wind', '15'], ['Zon', '10'], ['Kernenergie', '5']] },
    uitleg: 'Wind en zon zijn hernieuwbaar: 15 + 10 = 25%. Kernenergie stoot geen CO₂ uit, maar uranium raakt op. Het is dus geen hernieuwbare bron.' });

  // Hoogtelijnen en schaal
  const hl = fig({ grafiek: 'hoogte', titel: 'Kaart met hoogtelijnen', steil: 'oost', punten: [{ x: 196, y: 175, l: 'P' }, { x: 380, y: 292, l: 'Q' }] },
    'Kaart met hoogtelijnen van 10 tot 50 meter rond een heuvel. Aan de westkant liggen de hoogtelijnen ongeveer drie keer zo ver uit elkaar als aan de oostkant. Punt P ligt binnen de lijn van 50 meter, punt Q buiten alle lijnen.');
  V.push({ soort: 'mc', ld: 'A.3.1', niv: 't', v: 'Aan welke kant is deze heuvel het steilst?', goed: 'Aan de oostkant', opties: ['Aan de oostkant', 'Aan de westkant', 'Aan de noordkant', 'Overal even steil'], fig: hl,
    uitleg: 'Waar hoogtelijnen dicht bij elkaar liggen, stijgt het land over een korte afstand veel: daar is de helling steil.' });
  V.push({ soort: 'mc', ld: 'A.3.1', niv: 'b', v: 'Hoe hoog ligt punt P?', goed: 'Hoger dan 50 meter', opties: ['Hoger dan 50 meter', 'Tussen 40 en 50 meter', 'Lager dan 10 meter', 'Precies 30 meter'], fig: hl,
    uitleg: 'Punt P ligt binnen de hoogtelijn van 50 meter, op de top van de heuvel. Het ligt dus hoger dan 50 meter.' });
  mc('A.3.1', 't', 'Hoe ver is dat in werkelijkheid?', '15 km', ['1,5 km', '150 km', '25 km'],
    '1 cm is 250.000 cm = 2,5 km. 6 × 2,5 km = 15 km.', { ctx: 'Op een kaart met schaal 1 : 250.000 meet je 6 cm tussen twee steden.' });
  mc('A.3.1', 'v', 'Wat is de schaal van de kaart?', '1 : 500.000', ['1 : 50.000', '1 : 5.000.000', '1 : 180.000'],
    '30 km = 3.000.000 cm. 3.000.000 : 6 = 500.000. Dus 1 cm op de kaart is 500.000 cm in het echt.', { ctx: 'Twee steden liggen 30 km uit elkaar. Op de kaart is dat 6 cm.' });

  // Redeneren en toepassen
  mc('B.2.3', 'v', 'Hoe heet dit?', 'Re-urbanisatie', ['Suburbanisatie', 'Globalisering', 'Ontvolking'],
    'Eerst trokken veel gezinnen de stad uit naar groeikernen (suburbanisatie). Later werd wonen in de stad weer aantrekkelijk door werk, studie en voorzieningen: re-urbanisatie.', { ctx: 'Sinds ongeveer 1990 groeien steden als Amsterdam en Utrecht weer, vooral door jongeren en hoogopgeleiden die er gaan wonen.' });
  mc('B.2.4', 't', 'Wat is een gevolg van gentrificatie in een oude stadswijk?', 'Huizen worden duurder, waardoor mensen met weinig geld vertrekken.', ['Huizen worden goedkoper, waardoor er meer studenten komen.', 'Het aantal winkels in de wijk wordt steeds kleiner.', 'Er komen minder mensen met een hoog inkomen wonen.'],
    'Bij gentrificatie trekken mensen met een hoger inkomen naar een oude wijk. De wijk wordt opgeknapt, maar de huren en prijzen stijgen.');
  mc('B.2.4', 'v', 'Welke maatregel helpt het meest?', 'Meer bomen en groen, en minder verharde pleinen', ['Meer parkeerplaatsen van donker asfalt aanleggen', 'De straatverlichting in de nacht uitzetten', 'In alle huizen een airco laten plaatsen'],
    'Steen en asfalt houden warmte vast. Bomen geven schaduw en verdampen water, waardoor het koeler wordt. Een airco blaast de warmte juist naar buiten.', { ctx: 'Een gemeente wil hittestress in een stenige stadswijk verminderen.' });
  mc('B.3.3', 'b', 'Waarom waren containers zo belangrijk voor de globalisering?', 'Ze maakten vervoer over lange afstanden goedkoop en snel.', ['Ze zorgden ervoor dat schepen minder vaak hoefden te varen.', 'Ze zorgden ervoor dat producten in eigen land werden gemaakt.', 'Ze maakten het vervoer per vliegtuig overbodig.'],
    'Een container past op een schip, trein en vrachtwagen zonder overladen van losse spullen. Daardoor werd het goedkoop om producten aan de andere kant van de wereld te maken.');
  mc('B.3.1', 'b', 'In welke sector werkt deze fabriek?', 'De secundaire sector', ['De primaire sector', 'De tertiaire sector', 'De quartaire sector'],
    'De boer die de aardappelen teelt, werkt in de primaire sector. De fabriek die ze verwerkt tot een product hoort bij de secundaire sector.', { ctx: 'Een fabriek maakt chips van aardappelen.' });
  mc('B.1.6', 'b', 'Welk weer hoort meestal bij een hogedrukgebied in de zomer?', 'Droog, zonnig en warm weer', ['Veel wolken en regen', 'Harde wind en onweer', 'Mist en motregen de hele dag'],
    'Bij hoge luchtdruk daalt de lucht. Daardoor ontstaan weinig wolken. In de zomer betekent dat zon en warmte, in de winter vaak vorst.');
  mc('B.1.6', 't', 'Waarom waait het aan de kust vaak harder dan verder landinwaarts?', 'Boven zee remt niets de wind af, boven land wel.', ['Aan de kust is de luchtdruk altijd laag.', 'De zee maakt de lucht warmer.', 'Landinwaarts liggen de hoogste bergen van Nederland.'],
    'Gebouwen, bomen en heuvels zorgen voor wrijving en remmen de wind af. Boven het vlakke water gebeurt dat bijna niet.');
  mc('B.1.5', 't', 'Wat verwacht het KNMI door klimaatverandering voor het weer in Nederland?', 'Vaker droge zomers en vaker zware regenbuien', ['Strengere winters met meer sneeuw', 'Een lagere zeespiegel langs de kust', 'Minder water in de rivieren in de winter'],
    'Het KNMI verwacht warmere en drogere zomers, hevigere buien en een stijgende zeespiegel.');
  mc('B.1.5', 't', 'Waarom stijgt de zeespiegel als de aarde opwarmt?', 'Landijs smelt en warmer zeewater zet uit.', ['Er valt meer regen boven de oceanen.', 'Rivieren voeren meer zand naar zee.', 'Drijvend zee-ijs smelt en neemt meer ruimte in.'],
    'Smeltende gletsjers en ijskappen op land brengen extra water in zee, en warm water neemt meer ruimte in. Smeltend drijvend zee-ijs verhoogt de zeespiegel bijna niet.');
  mc('B.6.3', 't', 'Waarom vallen er bij een even sterke aardbeving in een arm land vaak meer doden dan in een rijk land?', 'Huizen zijn minder stevig gebouwd en er is minder hulp.', ['De aardbevingen in arme landen duren altijd langer.', 'In arme landen wonen de mensen dichter bij vulkanen.', 'In rijke landen zijn de aardbevingen minder diep.'],
    'Rijke landen bouwen aardbevingsbestendig en hebben goede hulpdiensten. Daardoor zijn de gevolgen van dezelfde beving veel kleiner.');
  mc('B.6.2', 't', 'Hoe ontstaat een delta?', 'Een rivier zet zand en klei af waar ze langzaam de zee in stroomt.', ['De zee slijt een baai uit in de kust.', 'Een gletsjer duwt zand op tot een eiland.', 'Een rivier slijt in de bergen een diep dal uit en voert het puin mee.'],
    'Bij de monding gaat het water langzamer stromen. Dan zakt het meegevoerde zand en slib naar de bodem en groeit er nieuw land aan.');
  vo('B.8.1', 'Zet de stappen van de waterkringloop in de goede volgorde, te beginnen bij de zee.', ['Water verdampt uit de zee.', 'Waterdamp koelt af en condenseert tot wolken.', 'Het water valt als regen of sneeuw.', 'Het water stroomt via rivieren terug naar zee.'],
    'Door de zon verdampt water. Hoger in de lucht koelt het af tot wolken, die neerslag geven. Via de grond en rivieren gaat het water terug naar zee.');
  mc('B.8.2', 'v', 'Waar zit het grootste deel van de rest?', 'In het grondwater, diep in de bodem', ['In rivieren en zoetwatermeren', 'In de lucht, als waterdamp en wolken', 'In de levende planten en dieren'],
    'Na het ijs zit het meeste zoete water in de bodem als grondwater (bijna een derde). Rivieren, meren en de lucht samen bevatten nog geen half procent.', { ctx: 'Ongeveer twee derde van het zoete water op aarde zit vast als ijs.' });
  mc('B.8.5', 't', 'Waarom is schoon drinkwater de belangrijkste maatregel tegen een ziekte als cholera?', 'Cholera verspreidt zich via water dat vervuild is met ontlasting.', ['Cholera verspreidt zich alleen via muggenbeten.', 'Met schoon water hoeven mensen niet meer te eten.', 'Cholera komt alleen voor in heel koude gebieden, waar het water bevriest.'],
    'Waar riolering en waterzuivering ontbreken, komen ziekteverwekkers in het drinkwater. Schoon water en riolering voorkomen dat.');
  mc('B.7.2', 'v', 'Wat kan dat het best verklaren?', 'Land A heeft een mild klimaat en veel openbaar vervoer.', ['Land A heeft meer inwoners, dus wordt de energie meer verdeeld.', 'Land A heeft veel industrie die veel energie gebruikt, zoals staal en kunstmest.', 'Land A haalt al zijn energie uit aardgas.'],
    'Meer welvaart betekent meestal meer energiegebruik, maar ook klimaat (verwarming, koeling), afstanden en vervoer spelen mee. Het aantal inwoners telt niet, want het gaat om het gebruik per inwoner.', { ctx: 'Land A en land B zijn even rijk. Toch gebruikt land A per inwoner veel minder energie.' });
  jo('B.5.1', JO, [['De rechte grenzen in Afrika zijn vaak getrokken door Europese koloniale machten.', true], ['Een rivier kan een natuurlijke grens zijn.', true], ['Binnen de Schengenzone zijn er bij elke grens vaste paspoortcontroles.', false]],
    'In Afrika verdeelden Europese landen rond 1885 het continent, vaak met rechte lijnen. Binnen de Schengenzone kun je meestal zonder controle de grens over.');
  mc('B.5.2', 'v', 'Welke uitspraak past daarbij?', 'Nederlandstaligen en Franstaligen hebben elk hun eigen gemeenschap met eigen bestuur.', ['De taalgrens valt precies samen met de landsgrens tussen België en Frankrijk.', 'Brussel hoort officieel alleen bij Vlaanderen en is helemaal Nederlandstalig.', 'In heel België is Nederlands de enige officiële taal.'],
    'Taal is in België een belangrijk deel van de identiteit. Daarom heeft het land een Vlaamse, een Franse en een Duitstalige gemeenschap met eigen bestuur. Brussel is officieel tweetalig.', { ctx: 'In België lopen veel politieke discussies langs de taalgrens.' });
  mc('A.2.5', 'v', 'Welke algemene regel verklaart dat?', 'Als veen droog komt te liggen, klinkt het in en verteert het.', ['Als de zeespiegel stijgt, zakt het land erachter mee.', 'Zandgrond zakt altijd weg als er koeien op lopen.', 'Klei zwelt op als het regent, en krimpt in de zomer.'],
    'Om er landbouw te kunnen doen, wordt het grondwater laag gehouden. Het veen droogt uit, klinkt in en verteert. Zo daalt de bodem langzaam.', { ctx: 'In veel Nederlandse veenweidegebieden daalt de bodem.' });
  vo('B.2.3', 'Zet deze ontwikkelingen in Nederlandse steden in de volgorde waarin ze vooral plaatsvonden.', ['Urbanisatie: mensen trekken van het platteland naar de stad.', 'Suburbanisatie: gezinnen verhuizen naar groene wijken buiten de stad.', 'Re-urbanisatie: mensen kiezen weer voor wonen in de stad.'],
    'Rond 1900 groeiden de steden door de industrie. Na 1960 trokken veel gezinnen naar de randen. Sinds de jaren negentig wordt de stad weer populair.');
  vo('B.2.2', 'Zet de fasen van de demografische transitie in de goede volgorde.', ['Geboorte en sterfte zijn allebei hoog.', 'De sterfte daalt, de geboorte blijft hoog.', 'Ook de geboorte daalt.', 'Geboorte en sterfte zijn allebei laag.'],
    'Eerst daalt de sterfte door betere voeding en zorg. Pas later krijgen gezinnen minder kinderen. In fase 2 en 3 groeit de bevolking het snelst.');
  mc('A.1.1', 't', 'Welke bron gebruik je het best?', 'De klimaatscenario’s van het KNMI', ['Een reisgids over de Zeeuwse stranden', 'Een getijdentabel van vorige week', 'Een kaart met de grenzen van de gemeenten'],
    'Bij een voorspellende vraag heb je een betrouwbare bron nodig die naar de toekomst kijkt. Het KNMI maakt scenario’s voor het klimaat in Nederland.', { ctx: 'Je wilt weten hoe hoog de zeespiegel bij Zeeland in 2100 kan staan.' });
  mc('A.2.1', 't', 'Wat is een belangrijk verschil tussen Nederland in 1947 en nu?', 'Veel minder mensen werken nu in de landbouw.', ['Nu wonen er minder mensen in de steden.', 'Nu werken er meer mensen in de landbouw.', 'Toen was het land dichter bevolkt dan nu.'],
    'Rond 1947 werkte nog een flink deel van de mensen in de landbouw, nu ongeveer twee procent. Door machines kan een boer veel meer land bewerken.');
  jo('B.1.7', JO, [['Het zeekleilandschap ligt vooral in het noorden en het zuidwesten van Nederland.', true], ['Het rivierenland bestaat uit oeverwallen met zand en komgronden met klei.', true], ['Het veenweidelandschap ligt vooral op de hoge zandgronden in het oosten.', false]],
    'Veenweidegebieden liggen vooral in het westen en noorden, bijvoorbeeld in het Groene Hart. De zandgronden liggen in het oosten en zuiden.');
  jo('B.3.3', JO, [['Door globalisering worden veel producten in verschillende landen gemaakt.', true], ['Een multinational heeft vestigingen in meerdere landen.', true], ['Globalisering zorgt ervoor dat alle landen even rijk worden.', false]],
    'Een telefoon wordt bijvoorbeeld in de Verenigde Staten ontworpen en in China in elkaar gezet, met onderdelen uit veel landen. Niet iedereen profiteert evenveel.');
  jo('B.4.1', JO, [['In arme landen werkt vaak een groot deel van de bevolking in de landbouw.', true], ['De levensverwachting is in rijke landen meestal hoger dan in arme landen.', true], ['In arme landen is het aantal kinderen per vrouw meestal lager dan in rijke landen.', false]],
    'In arme landen worden juist meer kinderen per vrouw geboren. Kinderen helpen mee en zorgen later voor hun ouders.');

  // ===== Uitbreiding 11-12: elk doel minstens 4 vragen =====
  mc('A.2.1', 'b', 'Welke vergelijking gaat over ruimte en niet over tijd?', 'Zuid-Limburg is heuvelachtig, de Randstad is vlak.', ['De Randstad groeide na 1950 sterk.', 'In Zuid-Limburg sloten in de jaren zestig en zeventig de kolenmijnen.', 'Vroeger woonden er minder mensen in de Randstad.'],
    'Vergelijken in de ruimte doe je tussen gebieden op hetzelfde moment. De andere drie antwoorden vergelijken een gebied met zichzelf in een andere tijd.', { ctx: 'Je vergelijkt de Randstad met Zuid-Limburg.' });
  jo('A.2.1', JO, [['De Zuiderzee is door de Afsluitdijk (1932) een zoet meer geworden: het IJsselmeer.', true], ['Flevoland bestond in 1900 al als provincie.', false], ['Een oude en een nieuwe topografische kaart naast elkaar leggen is vergelijken in de tijd.', true], ['Gebieden vergelijken kan alleen als ze in hetzelfde land liggen.', false]],
    'Flevoland is ingepolderd in de twintigste eeuw en werd in 1986 de twaalfde provincie. Je kunt elk gebied met elk ander gebied vergelijken, ook over de grens.');
  mc('A.2.2', 't', 'Welk voorbeeld laat een relatie binnen één gebied zien?', 'In de Peel liggen veel varkensbedrijven, en daardoor zit er veel mest en stikstof in de bodem.', ['Veel Duitsers gaan in de zomer op vakantie aan de Zeeuwse kust en brengen daar geld uit hun eigen land mee.', 'Rotterdam voert ruwe olie in uit landen in het Midden-Oosten.', 'Forensen uit Almere reizen elke dag naar hun werk in Amsterdam.'],
    'Een relatie binnen een gebied verbindt twee verschijnselen in hetzelfde gebied (veeteelt en bodem in de Peel). De andere drie zijn stromen tussen gebieden.');
  mc('A.2.2', 'b', 'Welke relatie tussen gebieden laat dat zien?', 'Vervuiling uit Duitsland kan in Nederland terechtkomen.', ['Het weer in Duitsland is altijd hetzelfde als in Nederland.', 'Nederland bepaalt hoeveel regen er in Zwitserland valt.', 'Er is geen enkele relatie: rivieren stoppen bij de grens.'],
    'De Rijn ontspringt in Zwitserland en stroomt door Duitsland naar Nederland. Wat bovenstrooms gebeurt (lozen, hoog water) merk je benedenstrooms.', { ctx: 'In de Rijndelta stroomt het rivierwater uiteindelijk naar de Noordzee.' });
  mc('A.2.3', 'b', 'Vanuit welk perspectief verklaar je dat?', 'Sociaal-cultureel perspectief', ['Natuurlijk perspectief', 'Politiek perspectief', 'Klimatologisch perspectief'],
    'Het sociaal-culturele perspectief kijkt naar mensen, hun herkomst, cultuur en gewoonten. Arbeidsmigranten en hun families brachten eigen producten en winkels mee.', { ctx: 'In de Amsterdamse wijk de Pijp zijn veel winkels met producten uit Turkije en Marokko.' });
  mc('A.2.4', 't', 'Op welk schaalniveau speelt het probleem van de stijgende zeespiegel?', 'Op alle niveaus: van de wereld tot je eigen kustplaats', ['Alleen op wereldniveau', 'Alleen in Nederland', 'Alleen in de eigen omgeving van mensen die aan de kust wonen'],
    'De oorzaak, de opwarming van de aarde, speelt wereldwijd. De gevolgen en maatregelen zie je in Nederland en in je eigen omgeving, bijvoorbeeld als een dijk wordt versterkt.');
  mc('A.2.4', 'b', 'Welk verschijnsel hoort het best bij het schaalniveau Europa?', 'Vrij reizen zonder grenscontroles tussen de Schengenlanden', ['De drukte van auto’s en fietsers bij jouw school', 'De ligging van de Veluwe midden in Nederland', 'De opwarming van de hele aarde door broeikasgassen'],
    'Schengen is een afspraak tussen Europese landen. Verkeer bij school is eigen omgeving, de Veluwe is Nederland en opwarming is wereldniveau.');
  mc('A.2.5', 't', 'Welke algemene regel verklaart dat bijzondere geval?', 'Westenwinden brengen het hele jaar vochtige lucht van de oceaan.', ['Laaggelegen landen krijgen altijd meer regen dan landen met bergen.', 'In landen met veel rivieren en meren regent het vanzelf vaker.', 'Hoe verder een land van de evenaar ligt, hoe meer regen er het hele jaar door valt op het land.'],
    'Het bijzondere (Nederland) verklaar je met het algemene: in een gematigd zeeklimaat brengt de overheersende westenwind het hele jaar vochtige oceaanlucht. Bergen krijgen juist vaak meer regen.', { ctx: 'In Nederland valt het hele jaar door regen.' });
  mc('A.2.5', 'v', 'Welke algemene kennis verklaart dat?', 'IJsland ligt op een plaatgrens waar twee platen uit elkaar bewegen.', ['IJsland ligt dicht bij de Noordpool, waar de aardkorst dun is.', 'Op eilanden in een oceaan zijn altijd vulkanen en warme bronnen.', 'IJsland heeft door de Golfstroom een warm klimaat en warme grond.'],
    'IJsland ligt op de Midden-Atlantische Rug, waar de Noord-Amerikaanse en de Euraziatische plaat uit elkaar gaan. Daar komt magma omhoog. Niet elk eiland is vulkanisch.', { ctx: 'IJsland heeft veel vulkanen en warme bronnen.' });
  mc('A.3.2', 't', 'Hoe beschrijf je dat patroon?', 'Lijnvormig: de aardbevingen liggen langs smalle zones', ['Verspreid: overal evenveel aardbevingen', 'Geconcentreerd in het midden van de continenten', 'Willekeurig: er is geen patroon'],
    'De aardbevingen liggen in smalle banden langs de plaatgrenzen. Rond de Grote Oceaan heet dat de Ring van Vuur.', { ctx: 'Op een wereldkaart van aardbevingen liggen de meeste stippen in een lange band rond de Grote Oceaan.' });
  mc('B.6.1', 't', 'Wat gebeurt er op een plek waar een oceanische plaat onder een continentale plaat schuift?', 'Er ontstaan een diepzeetrog, aardbevingen en vulkanen.', ['De twee platen smelten samen tot één nieuwe plaat.', 'Er ontstaat een nieuwe oceaan tussen de platen.', 'Er gebeurt niets, want de bovenste plaat is te zwaar.'],
    'Bij subductie duikt de zwaardere oceanische plaat omlaag. Langs de rand van Zuid-Amerika zie je daardoor de Andes met vulkanen en zware aardbevingen.');
  jo('B.7.2', JO, [['Welvaart gaat over geld en spullen, welzijn over hoe goed mensen zich voelen.', true], ['Meer energieverbruik leidt altijd tot meer welzijn.', false], ['Zuinige apparaten en isolatie kunnen het energieverbruik verlagen zonder dat de welvaart daalt.', true], ['Een gemiddelde Nederlander gebruikt per jaar minder energie dan een gemiddelde inwoner van Tsjaad.', false]],
    'Rijke landen gebruiken per inwoner veel meer energie dan arme landen. Na een bepaald niveau voegt extra energie weinig welzijn toe en geeft het juist meer vervuiling.');
  mc('B.8.1', 'b', 'Waar komt de energie vandaan die de waterkringloop laat draaien?', 'Van de zon, die water laat verdampen', ['Van de maan, door eb en vloed', 'Van de wind, die de wolken maakt', 'Van de warmte uit de aardkern'],
    'De zon verwarmt het water zodat het verdampt. De zwaartekracht laat de neerslag weer vallen en het water naar zee stromen.');
  mc('B.8.5', 'b', 'Welk doel van de Verenigde Naties gaat over schoon water voor iedereen?', 'Doel 6: schoon water en sanitair', ['Doel 1: geen armoede', 'Doel 7: betaalbare en duurzame energie', 'Doel 14: leven in het water'],
    'SDG 6 gaat over schoon drinkwater en goede toiletten en riolering voor iedereen. Schoon water heeft een verband met gezondheid, onderwijs (meisjes hoeven geen water te halen) en werk.');
  jo('B.8.5', JO, [['In veel arme gebieden lopen vooral vrouwen en meisjes elke dag ver om water te halen.', true], ['Schoon water heeft geen invloed op hoeveel kinderen naar school gaan.', false], ['Riolering en toiletten zijn net zo belangrijk voor gezondheid als schoon drinkwater.', true], ['In Nederland komt het meeste drinkwater rechtstreeks uit zee.', false]],
    'Water halen kost tijd die niet naar school of werk gaat. In Nederland maken drinkwaterbedrijven drinkwater van grondwater en zoet oppervlaktewater, niet van zeewater.');
  // ===== Toetsklaar-vragen (12-12): extra moeilijke vragen, vaak met een tabel =====
  mc('A.1.1', 'v', 'Je wilt weten waarom dorp B en dorp D sneller groeien dan dorp A en dorp C. Wat voor soort vraag stel je dan?', 'Een verklarende vraag', ['Een beschrijvende vraag', 'Een voorspellende vraag', 'Een oplossende vraag'],
    'Een waarom-vraag zoekt een oorzaak: dat is een verklarende vraag. Een beschrijvende vraag vraagt wat of waar, een voorspellende vraag wat er gaat gebeuren en een oplossende vraag wat je eraan kunt doen.', { tabel: { titel: 'Vier dorpen in dezelfde provincie (verzonnen voorbeeld)', kop: ['Dorp', 'Inwoners 2000', 'Inwoners 2020', 'Afstand tot treinstation'], rijen: [['A', '4.000', '4.100', '25 km'], ['B', '3.800', '6.200', '2 km'], ['C', '5.000', '5.100', '30 km'], ['D', '4.200', '6.000', '3 km']] } });
  mc('A.1.1', 'v', 'Welke verklaring past het best bij deze tabel?', 'Dorpen dicht bij een treinstation groeien sneller.', ['Grote dorpen groeien altijd sneller dan kleine dorpen.', 'Dorpen ver van een station groeien juist sneller.', 'Alle dorpen groeien ongeveer even snel.'],
    'B en D liggen op 2 en 3 km van een station en groeien sterk. A en C liggen ver weg en groeien nauwelijks. C is het grootste dorp, maar groeit weinig.', { tabel: { titel: 'Vier dorpen in dezelfde provincie (verzonnen voorbeeld)', kop: ['Dorp', 'Inwoners 2000', 'Inwoners 2020', 'Afstand tot treinstation'], rijen: [['A', '4.000', '4.100', '25 km'], ['B', '3.800', '6.200', '2 km'], ['C', '5.000', '5.100', '30 km'], ['D', '4.200', '6.000', '3 km']] } });
  mc('B.3.1', 't', 'Welk land is waarschijnlijk het rijkst?', 'Land Q, want de meeste mensen werken in de dienstensector.', ['Land P, want daar werken de meeste mensen in de landbouw.', 'Land R, want daar is de industrie het grootst.', 'Dat kun je uit deze tabel niet afleiden.'],
    'Hoe rijker een land, hoe minder mensen in de landbouw werken en hoe groter de dienstensector (tertiair). Land P lijkt op een arm landbouwland.', { tabel: { titel: 'Beroepsbevolking per sector (verzonnen landen)', kop: ['Land', 'Primair', 'Secundair', 'Tertiair'], rijen: [['P', '60%', '15%', '25%'], ['Q', '3%', '18%', '79%'], ['R', '20%', '35%', '45%']] } });
  mc('B.4.1', 't', 'Welk land is een arm land, en waaraan zie je dat?', 'Land L: lage levensverwachting, hoge kindersterfte en laag inkomen.', ['Land K: daar leven mensen het langst, dus zijn er veel ouderen.', 'Land M: het inkomen ligt tussen de andere twee landen in.', 'Land K: daar sterven de minste kinderen.'],
    'Arme landen herken je aan meerdere kenmerken tegelijk: een laag inkomen per inwoner, een hoge kindersterfte en een lage levensverwachting. Dat past bij land L.', { tabel: { titel: 'Drie landen vergeleken (verzonnen landen)', kop: ['Land', 'Levensverwachting', 'Kindersterfte per 1000 geboren', 'Inkomen per inwoner'], rijen: [['K', '82 jaar', '3', '$ 55.000'], ['L', '64 jaar', '48', '$ 1.800'], ['M', '74 jaar', '12', '$ 11.000']] } });
  mc('B.6.4', 'v', 'Waarom zijn er in IJsland wel vulkanen en in Europees Nederland niet?', 'IJsland ligt op de grens van twee platen die uit elkaar gaan; Nederland ligt midden op een plaat.', ['IJsland ligt dichter bij de Noordpool, waar het binnenste van de aarde veel heter is.', 'In Nederland is de aardkorst te dik voor vulkanen.', 'Nederland ligt onder zeeniveau, zodat het water vulkanen dooft.'],
    'Vulkanen ontstaan vooral op plaatgrenzen. IJsland ligt op de Midden-Atlantische Rug, waar de Noord-Amerikaanse en de Euraziatische plaat uit elkaar bewegen en magma omhoogkomt.');

  // ===== Combinatievragen zoals in de toets van Cito (12-12): twee uitspraken, vaste volgorde van de antwoorden =====
  V.push({ soort: 'mc', ld: 'B.1.3', niv: 'v', v: 'Over klimaten worden twee uitspraken gedaan. Uitspraak 1: Het zeeklimaat heeft zachte winters en koele zomers. Uitspraak 2: Het landklimaat heeft een kleiner temperatuurverschil tussen zomer en winter dan het zeeklimaat. Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 2 is juist.": "Uitspraak 1 is wel juist: de zee houdt de temperatuur gelijkmatig, dus de winters zijn zacht en de zomers koel. Uitspraak 2 is niet juist: ver van zee zijn de zomers warmer en de winters kouder, dus het verschil is juist groter.", "Beide uitspraken zijn juist.": "Uitspraak 2 is niet juist: ver van zee zijn de zomers warmer en de winters kouder, dus het verschil is juist groter.", "Geen van beide uitspraken is juist.": "Uitspraak 1 is wel juist: de zee houdt de temperatuur gelijkmatig, dus de winters zijn zacht en de zomers koel."},
    uitleg: 'Uitspraak 1 klopt: de zee houdt de temperatuur gelijkmatig. Uitspraak 2 klopt niet: ver van zee zijn de zomers warmer en de winters kouder, dus het verschil is juist groter.' });
  V.push({ soort: 'mc', ld: 'B.6.2', niv: 'v', v: 'Over krachten die het aardoppervlak veranderen worden twee uitspraken gedaan. Uitspraak 1: Erosie is het afbreken en weghalen van gesteente door water, wind of ijs. Uitspraak 2: Een vulkaanuitbarsting is een voorbeeld van een exogene kracht. Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 2 is juist.": "Uitspraak 1 is wel juist: erosie is het afbreken en weghalen van gesteente door water, wind of ijs. Uitspraak 2 is niet juist: een vulkaan krijgt zijn kracht uit het binnenste van de aarde, dus het is een endogene kracht.", "Beide uitspraken zijn juist.": "Uitspraak 2 is niet juist: een vulkaan krijgt zijn kracht uit het binnenste van de aarde, dus het is een endogene kracht.", "Geen van beide uitspraken is juist.": "Uitspraak 1 is wel juist: erosie is het afbreken en weghalen van gesteente door water, wind of ijs."},
    uitleg: 'Uitspraak 1 is juist: zo werkt erosie, een exogene kracht van buitenaf. Uitspraak 2 is onjuist: een vulkaanuitbarsting komt uit het binnenste van de aarde en is dus een endogene kracht.' });
  V.push({ soort: 'mc', ld: 'B.2.1', niv: 'v', v: 'Over de bevolking van Nederland worden twee uitspraken gedaan. Uitspraak 1: In Nederland wonen per vierkante kilometer meer mensen dan in België. Uitspraak 2: De Randstad is het dichtstbevolkte deel van Nederland. Welke uitspraak is juist?', goed: 'Beide uitspraken zijn juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 1 is juist.": "Uitspraak 2 is wel juist: in de Randstad liggen de vier grote steden dicht bij elkaar.", "Alleen uitspraak 2 is juist.": "Uitspraak 1 is wel juist: Nederland heeft ruim 500 inwoners per km², België minder dan 400.", "Geen van beide uitspraken is juist.": "Uitspraak 1 is wel juist: Nederland heeft ruim 500 inwoners per km², België minder dan 400. Uitspraak 2 is wel juist: in de Randstad liggen de vier grote steden dicht bij elkaar."},
    uitleg: 'Nederland heeft ruim 500 inwoners per km², België minder dan 400. De Randstad, met de vier grote steden, is het dichtstbevolkte deel van het land.' });
  V.push({ soort: 'mc', ld: 'B.5.3', niv: 'v', v: 'Over de Europese Unie worden twee uitspraken gedaan. Uitspraak 1: Noorwegen is lid van de Europese Unie. Uitspraak 2: Zwitserland is lid van de Europese Unie. Welke uitspraak is juist?', goed: 'Geen van beide uitspraken is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 1 is juist.": "Uitspraak 1 is niet juist: Noorwegen stemde twee keer tegen lidmaatschap en werkt alleen samen met de EU.", "Alleen uitspraak 2 is juist.": "Uitspraak 2 is niet juist: Zwitserland is geen lid, maar heeft verdragen met de EU.", "Beide uitspraken zijn juist.": "Uitspraak 1 is niet juist: Noorwegen stemde twee keer tegen lidmaatschap en werkt alleen samen met de EU. Uitspraak 2 is niet juist: Zwitserland is geen lid, maar heeft verdragen met de EU."},
    uitleg: 'Noorwegen en Zwitserland zijn allebei geen lid van de EU. Ze werken wel nauw met de EU samen, bijvoorbeeld in het Schengengebied.' });

  // ===== Ronde A (14-12): onderwerpen uit Cito versie 2 =====
  mc('B.3.3', 't', 'Waarom is het Suezkanaal zo belangrijk voor de handel tussen Azië en Europa?', 'Schepen hoeven dan niet om heel Afrika heen te varen.', ['Het kanaal is de enige plek onderweg waar schepen kunnen tanken.', 'Door het kanaal mogen alleen Europese schepen varen.'],
    'Zonder het kanaal varen schepen om Kaap de Goede Hoop. Dat is duizenden kilometers en ruim een week extra. Daarom gaf de blokkade in 2021 wereldwijd vertraging.', { ctx: 'Een containerschip vaart van Sjanghai naar Rotterdam, meestal door het Suezkanaal. In maart 2021 lag het kanaal zes dagen dicht, omdat het grote schip Ever Given vastliep.' });
  mc('B.3.3', 't', 'Welke reis over zee wordt door dit kanaal veel korter?', 'Van New York naar San Francisco', ['Van Rotterdam naar Sjanghai', 'Van Kaapstad naar Buenos Aires', 'Van Lissabon naar Rio de Janeiro'],
    'Het Panamakanaal verbindt de oostkust en de westkust van Amerika. Zonder kanaal moet een schip om de zuidpunt van Zuid-Amerika heen. Rotterdam-Sjanghai gaat via het Suezkanaal.', { ctx: 'Het Panamakanaal verbindt sinds 1914 de Atlantische Oceaan met de Grote Oceaan. Schepen gaan er met sluizen ongeveer 26 meter omhoog en aan de andere kant weer omlaag.' });
  mc('B.4.1', 't', 'Welke uitspraak past bij de tabel?', 'Hoe hoger het inkomen, hoe meer volwassenen kunnen lezen en schrijven.', ['In land Y gaan meer meisjes naar school dan in land Z.', 'In land X kan bijna niemand lezen en schrijven.', 'Inkomen en alfabetisering hebben in deze tabel helemaal geen verband met elkaar.'],
    'Land X heeft het hoogste inkomen en de hoogste alfabetisering, land Y van allebei het laagste. Alfabetisering (het deel van de volwassenen dat kan lezen en schrijven) is een kenmerk van ontwikkeling.', { tabel: { titel: 'Drie landen vergeleken (verzonnen landen)', kop: ['Land', 'Volwassenen die kunnen lezen en schrijven', 'Meisjes op de middelbare school', 'Inkomen per inwoner'], rijen: [['X', '99%', '98%', '$ 48.000'], ['Y', '45%', '25%', '$ 900'], ['Z', '90%', '80%', '$ 9.000']] } });
  mc('B.4.1', 'v', 'Waarom zien ontwikkelingsorganisaties onderwijs voor meisjes als een belangrijke stap voor een land als Y?', 'Vrouwen met een opleiding krijgen minder kinderen en verdienen meer.', ['Meisjes kunnen daarna allemaal in het buitenland gaan werken.', 'Het inkomen per inwoner stijgt dan al binnen een jaar, omdat meisjes meteen gaan werken.'],
    'Onderwijs voor meisjes werkt op lange termijn: ze trouwen later, krijgen minder en gezondere kinderen en kunnen meer verdienen. Dat helpt het hele land, maar niet binnen een jaar.', { tabel: { titel: 'Drie landen vergeleken (verzonnen landen)', kop: ['Land', 'Volwassenen die kunnen lezen en schrijven', 'Meisjes op de middelbare school', 'Inkomen per inwoner'], rijen: [['X', '99%', '98%', '$ 48.000'], ['Y', '45%', '25%', '$ 900'], ['Z', '90%', '80%', '$ 9.000']] } });
  mc('B.8.5', 't', 'Hoe kunnen boeren daar toch gewassen verbouwen?', 'Ze leiden water uit de rivier via kanalen naar hun akkers.', ['Ze kiezen gewassen die helemaal geen water nodig hebben.', 'Ze zaaien alleen in het korte regenseizoen in de zomer.'],
    'Dit heet irrigatie: kunstmatig water geven. Zonder het water van de Nijl zou in Egypte bijna geen landbouw mogelijk zijn.', { ctx: 'In Egypte ligt bijna alle landbouwgrond langs de Nijl en in de Nijldelta. Daarbuiten is het woestijn, waar minder dan 50 mm regen per jaar valt.' });
  mc('B.1.6', 'v', 'Waarom komen orkanen vooral in de late zomer en de herfst voor?', 'Dan is het zeewater het warmst.', ['Dan staat de zon het hoogst boven het Caribisch gebied.', 'Dan is de passaatwind helemaal verdwenen.'],
    'Een orkaan haalt zijn energie uit warm, verdampend zeewater. De zee warmt langzaam op. Daarom is het water pas eind zomer en in de herfst het warmst, ook al staat de zon dan niet meer het hoogst.', { ctx: 'Tussen juni en november trekken er orkanen over het Caribisch gebied, de meeste in augustus en september. Ze ontstaan boven zeewater van minstens 26 graden.' });
  mc('B.3.1', 't', 'Bij welke sector hoort dit werk, en wat is een risico daarvan?', 'Tertiaire sector; het eiland is erg afhankelijk van één bron van inkomsten.', ['Primaire sector; de grond raakt uitgeput door de vele hotels.', 'Secundaire sector; de fabrieken van het eiland vervuilen het zeewater rondom.', 'Tertiaire sector; toerisme levert het eiland geen banen op.'],
    'Toerisme hoort bij de dienstensector (tertiair). Als er minder toeristen komen, bijvoorbeeld door een crisis of een orkaan, verliezen veel mensen tegelijk hun werk.', { ctx: 'Op Aruba werkt een groot deel van de beroepsbevolking in hotels, restaurants en andere bedrijven voor toeristen.' });

  // Tweelingvragen: vragen naar hetzelfde feit. Ze komen nooit samen in één oefenronde of toets.
  // Bronnen bij bestaande vragen (kwaliteitsronde 16-12): minstens de helft van de vragen heeft een bron, net als in de echte toets.
  // Een bron in eigen woorden of vrij vertaald staat er zo bij. Elke rij: vraag, goed antwoord, bron.
  // ===== Niveau-ronde 16-12: gradennet, ruilvoet, segregatie en fronten (Cito- en SLO-voorbeeldtoetsen) =====
  mc('A.3.1', 'v', 'Een stad ligt op ongeveer 41° NB en 2° OL. Welke stad is dat?', 'Barcelona', ['Lissabon', 'Rome', 'Marseille'],
    'NB is noorderbreedte (ten noorden van de evenaar), OL is oosterlengte (ten oosten van de nulmeridiaan door Greenwich). Barcelona ligt op ongeveer 41° NB en 2° OL.',
    { ctx: 'Je zoekt in de atlas een stad in Zuid-Europa met behulp van het gradennet.',
      fu: { 'Lissabon': 'Lissabon ligt op ongeveer 39° NB en 9° WL: ten westen van de nulmeridiaan, aan de Atlantische Oceaan.', 'Rome': 'De breedte klopt bijna, maar Rome ligt op ongeveer 12° OL, veel verder naar het oosten.', 'Marseille': 'Marseille ligt op ongeveer 43° NB en 5° OL: iets noordelijker en oostelijker.' } });
  mc('A.3.1', 'v', 'Welke stad ligt op het zuidelijk halfrond én ten westen van de nulmeridiaan?', 'Rio de Janeiro', ['Kaapstad', 'New York', 'Mumbai'],
    'Rio de Janeiro ligt op ongeveer 23° ZB en 43° WL. Kaapstad ligt ook ten zuiden van de evenaar, maar ten oosten van de nulmeridiaan.',
    { ctx: 'De evenaar verdeelt de aarde in een noordelijk en een zuidelijk halfrond. De nulmeridiaan door Greenwich scheidt oosterlengte en westerlengte.',
      fu: { 'Kaapstad': 'Kaapstad ligt wel op het zuidelijk halfrond, maar op ongeveer 18° OL, dus ten oosten van de nulmeridiaan.', 'New York': 'New York ligt wel op westerlengte, maar op ongeveer 41° NB, dus op het noordelijk halfrond.', 'Mumbai': 'Mumbai ligt op ongeveer 19° NB en 73° OL: noordelijk en oostelijk.' } });
  mc('B.4.1', 'v', 'Wat is er met de ruilvoet van dit land gebeurd?', 'Die is verslechterd: het land krijgt minder voor zijn export.', ['Die is verbeterd: het land verkoopt nu meer koffie.', 'Die is gelijk gebleven, want het land koopt nog steeds tractoren.', 'Die is verbeterd, want de oogst van koffie is gegroeid.'],
    'De ruilvoet is de verhouding tussen de prijzen van wat een land uitvoert en wat het invoert. Als je meer koffie moet verkopen voor dezelfde tractor, is de ruilvoet slechter geworden. Veel arme landen die grondstoffen uitvoeren, hebben hier last van.',
    { bron: 'Een verzonnen voorbeeld. Een land voert vooral koffie uit en voert vooral machines in. In 2000 kon het met de opbrengst van 10 ton koffie één tractor kopen. In 2020 was daar 15 ton koffie voor nodig.',
      fu: { 'Die is verbeterd: het land verkoopt nu meer koffie.': 'Meer verkopen is geen betere ruilvoet. Het land moet juist meer koffie geven voor één tractor.', 'Die is gelijk gebleven, want het land koopt nog steeds tractoren.': 'Het gaat om de verhouding: voor dezelfde tractor is nu meer koffie nodig.', 'Die is verbeterd, want de oogst van koffie is gegroeid.': 'De ruilvoet gaat over prijzen, niet over de grootte van de oogst.' } });
  mc('B.4.1', 't', 'Welk land heeft waarschijnlijk vaker last van een slechte ruilvoet, en waarom?', 'Land X, want grondstoffen stijgen op lange termijn minder in prijs dan industrieproducten.', ['Land Y, want de prijzen van auto’s en medicijnen dalen in de hele wereld steeds verder.', 'Land X, want het voert veel minder producten in dan land Y.', 'Land Y, want het heeft zelf te weinig grondstoffen voor zijn fabrieken.'],
    'De prijzen van grondstoffen schommelen sterk en stijgen op lange termijn vaak minder hard dan de prijzen van industrieproducten. Een land als X moet dan steeds meer cacao en koper verkopen voor dezelfde invoer.',
    { bron: 'Een verzonnen voorbeeld: land X voert vooral cacao en koper uit. Land Y voert vooral auto’s en medicijnen uit. Allebei voeren ze veel producten in uit andere landen.',
      fu: { 'Land Y, want de prijzen van auto’s en medicijnen dalen in de hele wereld steeds verder.': 'De prijzen van industrieproducten stijgen meestal juist sneller dan die van grondstoffen.', 'Land X, want het voert veel minder producten in dan land Y.': 'Volgens de bron voeren beide landen veel in. Het gaat om de prijs van wat X uitvoert.', 'Land Y, want het heeft zelf te weinig grondstoffen voor zijn fabrieken.': 'Grondstoffen kun je invoeren. De ruilvoet gaat over de prijzen van invoer en uitvoer.' } });
  mc('B.2.4', 't', 'Hoe heet dit verschijnsel?', 'Segregatie', ['Suburbanisatie', 'Gentrificatie', 'Vergrijzing'],
    'Bij segregatie wonen groepen mensen gescheiden van elkaar, bijvoorbeeld naar inkomen of afkomst. Dat zie je vaak ook terug op scholen in die wijken.',
    { bron: 'Uit een verzonnen krantenbericht. In onze stad wonen mensen met een laag inkomen vooral in de wijken in het oosten. Mensen met een hoog inkomen wonen vooral in het westen. Op de basisscholen zitten bijna alleen kinderen uit de eigen wijk.',
      fu: { 'Suburbanisatie': 'Bij suburbanisatie verhuizen mensen van de stad naar dorpen en groeikernen eromheen.', 'Gentrificatie': 'Bij gentrificatie knapt een arme wijk op en komen er rijkere bewoners. Hier zijn de wijken juist gescheiden.', 'Vergrijzing': 'Vergrijzing betekent dat het aandeel ouderen groeit. Het bericht gaat over inkomen per wijk.' } });
  mc('B.2.4', 'v', 'Welke maatregel helpt het best om arme en rijke inwoners meer door elkaar te laten wonen?', 'In elke wijk een mix bouwen van goedkope en dure woningen', ['Alle nieuwe sociale huurwoningen samen in één wijk bouwen', 'In de rijke wijken alleen nog dure koopwoningen toestaan', 'Meer parkeerplaatsen aanleggen in het centrum van de stad'],
    'Als goedkope en dure woningen door elkaar staan, wonen mensen met verschillende inkomens in dezelfde wijk. Daarom bouwen veel gemeenten gemengde wijken.',
    { bron: 'Uit een verzonnen krantenbericht. In onze stad wonen mensen met een laag inkomen vooral in de wijken in het oosten. Mensen met een hoog inkomen wonen vooral in het westen. Op de basisscholen zitten bijna alleen kinderen uit de eigen wijk.',
      fu: { 'Alle nieuwe sociale huurwoningen samen in één wijk bouwen': 'Dan wonen mensen met een laag inkomen nog meer bij elkaar. Arm en rijk wonen dan nog meer gescheiden.', 'In de rijke wijken alleen nog dure koopwoningen toestaan': 'Dan blijven de rijke wijken alleen voor hoge inkomens. Dat versterkt de scheiding.', 'Meer parkeerplaatsen aanleggen in het centrum van de stad': 'Parkeerplaatsen veranderen niets aan wie waar woont.' } });
  mc('B.1.6', 'v', 'Welk weer kun je verwachten nadat het koufront over Nederland is getrokken?', 'Koelere lucht met opklaringen en af en toe een flinke bui', ['Warmere en vochtigere lucht met urenlange motregen uit het zuidwesten', 'Windstil en mistig weer dat dagenlang zo blijft', 'Een hittegolf met een strakblauwe lucht en geen wind'],
    'Achter een koufront stroomt koelere lucht binnen. Die lucht is onstabiel: er ontstaan stapelwolken met buien en daartussen zon. Warme, vochtige lucht met motregen hoort juist vóór een koufront, in de warme sector.',
    { bron: 'Verzonnen weerbericht: vannacht trekt een koufront van west naar oost over het land. Vooraf valt er in de vochtige, zachte lucht nog wat regen. De wind draait daarna van zuidwest naar noordwest.',
      fu: { 'Warmere en vochtigere lucht met urenlange motregen uit het zuidwesten': 'Dat weer hoort vóór het koufront, in de warme lucht. Daarna komt juist koelere lucht.', 'Windstil en mistig weer dat dagenlang zo blijft': 'Mist en windstilte horen bij een hogedrukgebied, niet bij een front dat net voorbij is.', 'Een hittegolf met een strakblauwe lucht en geen wind': 'Achter een koufront wordt het juist koeler, en de wind uit het noordwesten is fris.' } });
  mc('B.1.6', 't', 'Waarom valt er bij een warmtefront vaak langdurige regen?', 'Warme lucht schuift langzaam over koude lucht omhoog en koelt daarbij af.', ['Koude lucht stijgt snel op en warmt daarbij op, zodat er hoge wolken ontstaan.', 'Warme lucht daalt naar de grond en neemt daar waterdamp op uit zee.', 'De wind valt helemaal weg, zodat de wolken niet verder kunnen.'],
    'Bij een warmtefront glijdt warme lucht geleidelijk over de koudere lucht omhoog. Stijgende lucht koelt af, de waterdamp condenseert en er ontstaat een breed wolkendek met langdurige regen.',
    { ctx: 'Op een weerkaart nadert een warmtefront Nederland vanuit het westen.',
      fu: { 'Koude lucht stijgt snel op en warmt daarbij op, zodat er hoge wolken ontstaan.': 'Stijgende lucht koelt af, ze warmt niet op. En bij een warmtefront stijgt juist de warme lucht.', 'Warme lucht daalt naar de grond en neemt daar waterdamp op uit zee.': 'Dalende lucht geeft juist weinig wolken. Bij een front stijgt lucht op.', 'De wind valt helemaal weg, zodat de wolken niet verder kunnen.': 'Een front beweegt door met de wind. De regen komt door opstijgende warme lucht.' } });

  const BRONNEN = [
    // Bronnen bij toetsklaar-vragen (keuring 16-12)
    ["Hoe heet dit?", "Re-urbanisatie", {"bron": "Uit een krant (2019): “Jonge mensen trekken voor studie en werk naar de grote steden. In Amsterdam en Utrecht wonen nu veel meer twintigers dan dertig jaar geleden.”"}],
    ["Welke maatregel helpt het meest?", "Meer bomen en groen, en minder verharde pleinen", {"bron": "Uit een meting van een gemeente: op een warme zomerdag was het op een stenen plein 6 °C warmer. Dat was vergeleken met een park met bomen, een paar honderd meter verderop."}],
    ["Waar zit het grootste deel van de rest?", "In het grondwater, diep in de bodem", {"tabel": {"titel": "Zoet water op aarde, in duizenden km³ (USGS, afgerond)", "kop": ["Waar", "Hoeveelheid"], "rijen": [["IJs en sneeuw", "24.064"], ["Grondwater", "10.530"], ["Zoetwatermeren", "91"], ["Water in de bodem", "17"], ["Lucht", "13"], ["Moerassen", "12"], ["Rivieren", "2"], ["Planten en dieren", "1"]]}}],
    ["Wat kan dat het best verklaren?", "Land A heeft een mild klimaat en veel openbaar vervoer.", {"tabel": {"titel": "Land A en land B (voorbeeldgegevens)", "kop": ["", "Land A", "Land B"], "rijen": [["Inwoners", "8 miljoen", "30 miljoen"], ["Temperatuur januari", "6 °C", "−8 °C"], ["Temperatuur juli", "19 °C", "29 °C"], ["Reizen met trein, tram of bus", "35%", "5%"]]}}],
    ["Welke algemene regel verklaart dat?", "Als veen droog komt te liggen, klinkt het in en verteert het.", {"bron": "Uit een krant: “In het Groene Hart zakt de bodem op veel plekken ongeveer een centimeter per jaar. Boeren houden het grondwater laag, zodat koeien en trekkers niet wegzakken in het weiland.”"}],
    ["Welke algemene kennis verklaart dat?", "IJsland ligt op een plaatgrens waar twee platen uit elkaar bewegen.", {"bron": "Uit een reisgids: “Bij Þingvellir loop je door een kloof tussen twee aardplaten. Elk jaar wordt de kloof ongeveer twee centimeter breder.”"}],
    ["Over de bevolking van Nederland worden twee uitspraken gedaan. Uitspraak 1: In Nederland wonen per vierkante kilometer meer mensen dan in België. Uitspraak 2: De Randstad is het dichtstbevolkte deel van Nederland. Welke uitspraak is juist?", "Beide uitspraken zijn juist.", {"bron": "Uit cijfers van het CBS en Statbel (2024): Nederland heeft ongeveer 530 inwoners per km² land, België ongeveer 380."}],
    ["Waarom komen orkanen vooral in de late zomer en de herfst voor?", "Dan is het zeewater het warmst.", {"bron": "Uit een overzicht van het Amerikaanse orkaancentrum NOAA: in juni en juli zijn er weinig orkanen. In augustus zijn het er veel, in september de meeste en daarna weer minder."}],
    ['Welke vraag is een verklarende vraag?', 'Waarom liggen veel grote steden aan een rivier of aan zee?', { bron: 'Een groep 8 maakt een werkstuk over steden. Op een kaart van Europa zien ze dat Londen, Parijs, Keulen en Boedapest allemaal aan een rivier liggen.' }],
    ['Welke vraag is een oplossende vraag?', 'Hoe kan een stad zich het best beschermen tegen hitte?', { bron: 'Uit een krant: “In de zomer kan het in het centrum van een grote stad een paar graden warmer worden dan op het platteland eromheen.”' }],
    ['Welke vraag is beschrijvend?', 'Waar in Nederland staan de meeste kassen?', { bron: 'Een leerling bekijkt een luchtfoto van het Westland en een van de omgeving van Venlo. Op allebei zie je grote glazen daken.' }],
    ['Welke vraag is voorspellend?', 'Hoe hoog staat de zeespiegel aan de Nederlandse kust in 2100?', { bron: 'Uit een rapport van het KNMI: de zeespiegel aan de Nederlandse kust stijgt nu een paar millimeter per jaar. Dat gaat sneller als de aarde verder opwarmt.' }],
    ['Wat is in de afgelopen honderd jaar sterk veranderd in het Nederlandse landschap?', 'Er zijn veel woonwijken en snelwegen bij gekomen.', { bron: 'Twee kaarten van de omgeving van Utrecht. Op de kaart van 1925 zie je vooral weilanden en kleine dorpen, op de kaart van nu grote woonwijken en brede wegen.' }],
    ['Welk voorbeeld laat een relatie tussen twee gebieden zien?', 'Groente uit het Westland wordt verkocht in Duitsland.', { bron: 'Elke nacht rijden vrachtwagens met tomaten en paprika’s van de veilingen in het Westland naar supermarkten in Keulen en München.' }],
    ['Waar lees je op een kaart wat de kleuren en tekens betekenen?', 'In de legenda', { bron: 'Op een wandelkaart staat in een hoek een vakje met uitleg. Een groen vlak is bos, een blauwe lijn is een beek en een zwart kruisje is een kerk.' }],
    ['Wat lees je af in een klimaatgrafiek?', 'De gemiddelde temperatuur en neerslag per maand', { bron: 'Onder een grafiek van Rome staan twaalf letters voor de maanden. Er staan staven en een lijn in, met aan de linkerkant millimeters en aan de rechterkant graden.' }],
    ['Hoe ontstaan de seizoenen?', 'Doordat de aardas scheef staat terwijl de aarde om de zon draait', { bron: 'Op 21 juni staat de zon in Nederland ’s middags veel hoger aan de hemel dan op 21 december. In Australië is het op 21 juni juist winter.' }],
    ['Waarom is het rond de evenaar het hele jaar warm?', 'De zon staat er het hele jaar hoog aan de hemel.', { bron: 'In Singapore, vlak bij de evenaar, staat de zon het hele jaar ’s middags bijna recht boven je. De temperatuur is er elke maand ongeveer 27 °C.' }],
    ['Welk klimaat hoort bij het tropisch regenwoud?', 'Het hele jaar warm en veel regen', {"tabel": {"titel": "Klimaatgegevens van Manaus, Brazilië (afgerond; bron: INMET, gemiddelden 1991-2020)", "kop": ["", "Januari", "April", "Juli", "Oktober"], "rijen": [["Temperatuur", "26 °C", "26 °C", "27 °C", "28 °C"], ["Neerslag", "260 mm", "330 mm", "90 mm", "110 mm"]]}}],
    ['Welk klimaat heeft Nederland?', 'Een gematigd zeeklimaat met zachte winters en koele zomers', {"tabel": {"titel": "Klimaatgegevens van De Bilt (gemiddeld 1991-2020, afgerond)", "kop": ["", "Januari", "April", "Juli", "Oktober"], "rijen": [["Temperatuur", "4 °C", "10 °C", "18 °C", "11 °C"], ["Neerslag", "70 mm", "40 mm", "80 mm", "80 mm"]]}}],
    ['Waarom is het in de Sahara zo droog?', 'Er ligt vaak hoge luchtdruk, waarbij dalende lucht weinig wolken vormt.', { bron: 'Boven de Sahara zakt lucht die eerder bij de evenaar is opgestegen weer naar beneden. Er valt in grote delen minder dan 100 millimeter regen per jaar.' }],
    ['Wat gebeurt er met de temperatuur als je een berg op gaat?', 'Die daalt, gemiddeld ongeveer 0,6 °C per 100 meter.', { bron: 'Onderaan een berg in Zwitserland, op 500 meter hoogte, is het 20 °C. Bergbeklimmers nemen toch een dikke jas mee naar de top op 3000 meter.' }],
    ['Waar komt het Middellandse Zeeklimaat onder meer voor?', 'In Zuid-Spanje, Italië en Griekenland', { bron: 'Uit een reisgids: “Hier zijn de zomers heet en droog, en de winters zacht en nat. Op de heuvels groeien olijfbomen en druiven.”' }],
    ['Waar ligt de toendra?', 'In het noorden van Canada en Rusland', { bron: 'Uit een tekst over een koud gebied: “De ondergrond is het hele jaar bevroren. In de korte zomer groeien er alleen mossen, korstmossen en lage struikjes.”' }],
    ['Wat is de belangrijkste oorzaak van de huidige klimaatverandering?', 'De uitstoot van broeikasgassen zoals CO₂ door de mens', { bron: 'Sinds 1850 is de hoeveelheid CO₂ in de lucht met ongeveer de helft toegenomen. In dezelfde tijd ging de mens steeds meer steenkool, olie en gas verbranden.' }],
    ['Wat is een gevolg van klimaatverandering voor Nederland?', 'De zeespiegel stijgt en er vallen vaker heftige buien.', { bron: 'Uit een rapport van het KNMI: Nederland is sinds 1900 ruim 2 graden warmer geworden. Zware regenbuien in de zomer komen vaker voor.' }],
    ['Welke rij bestaat uit weerelementen?', 'Temperatuur, neerslag, wind, luchtdruk en bewolking', { bron: 'Een weerbericht: “Morgen 18 graden, af en toe een bui, een matige westenwind en veel wolken. De luchtdruk daalt.”' }],
    ['Welk landschap vind je vooral in Drenthe, Overijssel, Gelderland en Noord-Brabant?', 'Zandlandschap', { bron: 'Een beschrijving van een landschap: hoge en droge grond, heide, dennenbossen en oude dorpen met een brink. De bodem bestaat uit zand dat in de ijstijden is afgezet.' }],
    ['Waar ligt het heuvellandschap van Nederland, met de Vaalserberg?', 'In Zuid-Limburg', { bron: 'Een beschrijving van een landschap: glooiende akkers, holle wegen, vakwerkhuizen en de hoogste plek van Europees Nederland, ruim 320 meter boven NAP.' }],
    ['Hoe zijn de heuvels van de Veluwe ontstaan?', 'Landijs duwde in een ijstijd zand en grind op tot stuwwallen.', { bron: 'Op de Veluwe vinden geologen in het zand grote stenen uit Scandinavië. Die konden alleen met het ijs zo ver naar het zuiden komen.' }],
    ['Hoe zijn de duinen langs de Nederlandse kust ontstaan?', 'De wind blies zand van het strand landinwaarts.', { bron: 'Op een winderige dag zie je op het strand zand over de grond stuiven, van de zee af. Achter de eerste duinenrij is het zand bedekt met helmgras.' }],
    ['Welk grondgebruik is typisch voor het veenweidelandschap, bijvoorbeeld rond Gouda?', 'Grasland voor melkkoeien', { bron: 'Een beschrijving van een landschap rond Gouda: lange smalle percelen met sloten ertussen, een natte bodem en lage boerderijen.' }],
    ['Waarom wonen er zoveel mensen in de Randstad?', 'Er is veel werk en er zijn goede verbindingen.', { bron: 'Bijna de helft van alle Nederlanders woont in een ring van steden in het westen. Daar liggen ook Schiphol, de haven van Rotterdam en veel kantoren.' }],
    ['Welk gebied is heel dun bevolkt?', 'De Sahara', { bron: 'In grote delen van dit gebied valt minder dan 100 millimeter regen per jaar en kun je zonder bron of rivier geen landbouw bedrijven.' }],
    ['Wat verklaart vooral dat er in Bangladesh zoveel mensen wonen?', 'Vruchtbare rivierklei en een klimaat waarin veel rijst groeit', { bron: 'Bangladesh ligt in de delta van de Ganges en de Brahmaputra. In de natte moesson zetten de rivieren elk jaar nieuw slib af op de akkers.' }],
    ['Wat is vergrijzing?', 'Het aandeel ouderen in de bevolking neemt toe.', { bron: 'In 1950 was in Nederland ongeveer 8 procent van de mensen 65 jaar of ouder. In 2024 was dat ongeveer 20 procent (CBS).' }],
    ['Wat is een oorzaak van vergrijzing in Nederland?', 'Mensen leven langer en er worden minder kinderen geboren.', { bron: 'In 1950 kreeg een vrouw in Nederland gemiddeld ruim 3 kinderen, in 2024 ongeveer 1,4 (CBS). De levensverwachting steeg in die tijd met meer dan tien jaar.' }],
    ['Wat beschrijft het model van de demografische transitie?', 'De overgang van hoge naar lage geboorte- en sterftecijfers', { bron: 'Een grafiek met twee lijnen: het geboortecijfer en het sterftecijfer van een land tussen 1800 en 2000. Eerst zijn beide hoog, aan het eind beide laag.' }],
    ['In welke fase van de demografische transitie groeit de bevolking het snelst?', 'Als de sterfte al gedaald is, maar de geboorte nog hoog is', { bron: 'In Niger worden per 1000 inwoners per jaar veel meer kinderen geboren dan er mensen sterven. In Japan sterven er al meer mensen dan er worden geboren.' }],
    ['Welke factor is een pushfactor bij migratie?', 'Oorlog in het land waar je woont', { bron: 'Een vluchteling vertelt: “In mijn stad werd gevochten en onze school werd gebombardeerd. We zijn met het hele gezin vertrokken.”' }],
    ['Wat is suburbanisatie?', 'Mensen verhuizen van de stad naar plaatsen rond de stad.', { bron: 'Na 1960 verhuisden veel gezinnen uit Amsterdam naar nieuwe wijken in Purmerend, Almere en Hoorn. Ze bleven vaak in Amsterdam werken.' }],
    ['Wat is re-urbanisatie?', 'Mensen gaan weer in de stad wonen.', { bron: 'Na 1990 kwamen er in Amsterdam en Rotterdam weer meer inwoners bij. Oude havengebieden werden woonwijken voor jonge stellen en studenten.' }],
    ['Wat is een oorzaak van files rond de grote steden?', 'Veel mensen wonen buiten de stad en werken erin.', { bron: 'Elke werkdag rijden ’s ochtends tienduizenden auto’s vanuit Almere, Purmerend en Zaanstad naar Amsterdam, en ’s avonds weer terug.' }],
    ['Bij welke economische sector hoort een kapper?', 'De tertiaire sector (commerciële diensten)', { bron: 'Een kapper knipt haar en verdient geld met zijn diensten. Hij maakt zelf geen product en haalt niets uit de natuur.' }],
    ['Bij welke sector hoort een melkveehouder?', 'De primaire sector', { bron: 'Een boer in Friesland houdt 120 koeien. De melk gaat elke dag met een tankwagen naar de fabriek.' }],
    ['Bij welke sector hoort een staalfabriek, zoals die in IJmuiden?', 'De secundaire sector', { bron: 'In IJmuiden worden ijzererts en steenkool per schip aangevoerd. In de fabriek wordt daar staal van gemaakt.' }],
    ['Hoe zijn de banen in een rijk land als Nederland verdeeld over de sectoren?', 'De meeste mensen werken in de dienstverlening.', {"tabel": {"titel": "Werkenden in Nederland per sector (afgerond; bron: CBS, 2023)", "kop": ["Sector", "Aandeel werkenden"], "rijen": [["primair (landbouw, visserij)", "2%"], ["secundair (industrie, bouw)", "15%"], ["tertiair en quartair (diensten)", "83%"]]}}],
    ['Waarom ligt er bij Rotterdam veel (petro)chemische industrie?', 'Grondstoffen komen per schip binnen en worden daar meteen verwerkt.', { bron: 'Elke dag komen er in de haven van Rotterdam tankers met ruwe olie aan. Direct langs de kade staan raffinaderijen en chemische fabrieken.' }],
    ['Welk gebied is een centrum van de hightechindustrie in Nederland?', 'De regio rond Eindhoven', { bron: 'In deze regio zitten een bedrijf dat machines maakt om computerchips te maken, een technische universiteit en veel kleine technologiebedrijven.' }],
    ['Welk gebied staat wereldwijd bekend om bedrijven in computers en internet?', 'Silicon Valley', { bron: 'In een dal ten zuiden van San Francisco zitten de hoofdkantoren van Apple, Google en veel andere bedrijven in computers en internet.' }],
    ['Waardoor werd het Ruhrgebied in Duitsland vroeger een groot industriegebied?', 'Steenkool en staal', { bron: 'Rond 1900 groeiden de steden in het Ruhrgebied heel snel. Er kwamen grote fabrieken en honderdduizenden mensen vonden er werk.' }],
    ['Wat is globalisering?', 'Gebieden raken wereldwijd steeds meer met elkaar verbonden.', { bron: 'Een spijkerbroek wordt ontworpen in de VS, gemaakt in Bangladesh van katoen uit India, en verkocht in een winkel in Amsterdam.' }],
    ['Wat is een gevolg van globalisering voor Nederland?', 'Rotterdam en Schiphol werden knooppunten in de wereldhandel.', { bron: 'Elke dag komen er in Rotterdam containerschepen uit China aan en landen op Schiphol vrachtvliegtuigen uit de hele wereld. Van daaruit gaan de goederen verder door Europa.' }],
    ['Wat is een multinational?', 'Een bedrijf met vestigingen in veel landen', { bron: 'Unilever heeft fabrieken en kantoren in meer dan honderd landen. Het hoofdkantoor staat in Londen.' }],
    ['Welk kenmerk past bij een minder ontwikkeld land?', 'Een groot deel van de bevolking werkt in de landbouw.', {"tabel": {"titel": "Werkenden in de landbouw (afgerond; bron: Wereldbank en ILO, 2022)", "kop": ["Land", "Aandeel werkenden in de landbouw"], "rijen": [["Nederland", "2%"], ["Ethiopië", "60%"]]}}],
    ['Wat meet de Human Development Index (HDI)?', 'Levensverwachting, onderwijs en inkomen samen', { bron: 'Een land krijgt een hoge score als de mensen er lang leven, lang naar school gaan en een goed inkomen hebben.' }],
    ['Wat is een oorzaak van armoede in veel minder ontwikkelde landen?', 'Ze verkopen vooral goedkope, onbewerkte grondstoffen.', { bron: 'Een land in Afrika verkoopt ruwe cacaobonen voor weinig geld aan Europa. In Europa wordt er chocolade van gemaakt die veel meer opbrengt.' }],
    ['Wat is een sloppenwijk?', 'Een wijk met zelfgebouwde, slechte woningen', { bron: 'Aan de rand van Nairobi wonen honderdduizenden mensen in huisjes van golfplaat en hout, zonder riolering en vaak zonder stromend water.' }],
    ['Welk land heeft van deze vier het hoogste inkomen per inwoner?', 'Noorwegen', { bron: 'Noorwegen haalt sinds 1970 veel olie en gas uit de Noordzee. Het land heeft ook een grote spaarpot voor later.' }],
    ['Welke grens is een natuurlijke grens?', 'De Pyreneeën tussen Frankrijk en Spanje', { bron: 'Tussen Frankrijk en Spanje ligt een hooggebergte met toppen van meer dan 3000 meter.' }],
    ['Waarom hebben veel Afrikaanse landen rechte grenzen?', 'Europese landen trokken ze in de koloniale tijd op de kaart.', { bron: 'Op de Conferentie van Berlijn (1884-1885) maakten Europese landen afspraken over Afrika. Grenzen werden vaak met een liniaal op de kaart getrokken, langs lengte- en breedtegraden.' }],
    ['Welke taal spreken de meeste mensen in Wallonië, in België?', 'Frans', { bron: 'In het zuiden van België liggen steden als Luik, Charleroi en Namen. Daar heet een kerk “église” en een station “gare”.' }],
    ['Waarom begonnen Europese landen na de Tweede Wereldoorlog samen te werken?', 'Om oorlog te voorkomen en samen de economie op te bouwen', { bron: 'De Franse minister Schuman stelde in 1950 voor de kolen- en staalproductie van Frankrijk en Duitsland onder één gezag te brengen. Zo zou een nieuwe oorlog onmogelijk worden.' }],
    ['Welke zes landen begonnen in de jaren vijftig met de Europese samenwerking?', 'Nederland, België, Luxemburg, Frankrijk, West-Duitsland en Italië', { bron: 'In 1951 tekenden zes landen in Parijs het verdrag voor de Europese Gemeenschap voor Kolen en Staal. In 1957 volgden de Verdragen van Rome.' }],
    ['Welk land is geen lid van de Europese Unie?', 'Noorwegen', { bron: 'De inwoners van dit land stemden in een referendum tegen lidmaatschap: in 1972 van de EG en in 1994 van de Europese Unie.' }],
    ['Wat is een voordeel van de Schengenzone?', 'Geen paspoortcontrole aan de binnengrenzen', { bron: 'Een vrachtwagen rijdt van Rotterdam naar Milaan. Bij de grenzen met België, Frankrijk en Italië hoeft hij niet te stoppen.' }],
    ['Wat houdt de interne markt van de EU in?', 'Vrij verkeer van goederen, diensten, personen en kapitaal', { bron: 'Een Nederlandse kaasmaker verkoopt kaas in Spanje zonder invoerheffing. Een Poolse bouwvakker mag zonder vergunning in Nederland werken.' }],
    ['Welke godsdienst heeft de meeste aanhangers in India?', 'Het hindoeïsme', { bron: 'In de stad Varanasi aan de Ganges baden elke dag duizenden gelovigen in de heilige rivier.' }],
    ['In welk gebied is de islam de grootste godsdienst?', 'Noord-Afrika en het Midden-Oosten', { bron: 'In Caïro, Riyad en Casablanca hoor je vijf keer per dag de oproep tot het gebed vanaf de minaretten.' }],
    ['Welke taal wordt in de meeste landen van Zuid-Amerika gesproken?', 'Spaans', { bron: 'Rond 1500 verdeelden Spanje en Portugal in het Verdrag van Tordesillas de nieuw ontdekte gebieden. Brazilië viel aan de kant van Portugal.' }],
    ['Welke godsdienst is de grootste in Indonesië?', 'De islam', { bron: 'Vanaf de 13e eeuw kwamen kooplieden uit Arabië en India naar de havens van Sumatra en Java. Met de handel kwam ook hun geloof mee.' }],
    ['Wat zijn endogene krachten?', 'Krachten uit het binnenste van de aarde, zoals vulkanisme', { bron: 'Bij de uitbarsting van de Etna op Sicilië stroomt gloeiend gesteente uit het binnenste van de aarde naar buiten.' }],
    ['Wat zijn exogene krachten?', 'Krachten van buitenaf, zoals water, wind en ijs', { bron: 'In de Alpen schuurt een gletsjer langzaam een dal uit. Langs de kust van Zeeland slaan golven zand weg van het strand.' }],
    ['Hoe zijn de Alpen ontstaan?', 'Door de botsing van de Afrikaanse en de Euraziatische plaat', { bron: 'Hoog in de Alpen vinden geologen gesteente met fossielen van zeedieren. Ten zuiden van de Alpen ligt de Afrikaanse plaat, die naar het noorden beweegt.' }],
    ['Waar ontstaan de meeste vulkanen en aardbevingen?', 'Langs de randen van de aardplaten', { bron: 'Op een kaart met alle aardbevingen van de afgelopen tien jaar vormen de stippen lange lijnen, bijvoorbeeld rond de Grote Oceaan.' }],
    ['Waarom zijn er in IJsland veel vulkanen?', 'IJsland ligt waar twee platen uit elkaar bewegen.', { bron: 'In IJsland kun je in het nationaal park Þingvellir door een kloof lopen die elk jaar ongeveer 2 centimeter breder wordt.' }],
    ['Wat is erosie?', 'Het wegvoeren van materiaal door water, wind of ijs', { bron: 'Na een zware regenbui is het water van een rivier in de bergen bruin van de modder. Aan de oever is een stuk grond weggespoeld.' }],
    ['Hoe is een rivierdelta, zoals die van de Rijn en de Maas, ontstaan?', 'Doordat de rivier bij de monding zand en klei afzette', { bron: 'Bij de monding van de Rijn en de Maas stroomt het water langzaam. Daar vinden geologen dikke lagen zand en klei die de rivieren hebben meegebracht.' }],
    ['Wat is een tsunami?', 'Een vloedgolf door een beving onder de zeebodem', { bron: 'Op 26 december 2004 bewoog de zeebodem bij Sumatra. Een paar uur later sloegen enorme golven op de kusten van Thailand en Sri Lanka.' }],
    ['Welke maatregel beperkt de schade bij aardbevingen?', 'Gebouwen aardbevingsbestendig bouwen', { bron: 'Bij de zware aardbeving in Japan in 2011 bleven de meeste hoge gebouwen in Tokio overeind. Ze hebben flexibele funderingen en stalen frames.' }],
    ['Welk hooggebergte ligt langs de westkust van Zuid-Amerika, waar een oceanische plaat onder het continent schuift?', 'De Andes', { bron: 'Langs de westkust van Zuid-Amerika schuift de Nazcaplaat onder de Zuid-Amerikaanse plaat. Daar liggen de hoogste toppen van het continent.' }],
    ['Hoe is de Himalaya ontstaan?', 'Door de botsing van de Indische en de Euraziatische plaat', { bron: 'De Indische plaat schuift elk jaar een paar centimeter naar het noorden. Op de top van de Mount Everest vinden geologen kalksteen met fossielen van zeedieren.' }],
    ['Welke energiebron is fossiel?', 'Aardgas', { bron: 'Aardgas is in miljoenen jaren ontstaan uit resten van planten en kleine zeediertjes die onder de grond zijn samengeperst.' }],
    ['Welke duurzame energiebron wordt in Nederland op zee steeds meer gebruikt?', 'Windenergie', { bron: 'Voor de kust van Noord-Holland en Zeeland zijn de afgelopen jaren grote parken met honderden windmolens gebouwd.' }],
    ['Waar staat de kerncentrale die in Nederland stroom levert?', 'In Borssele', { bron: 'In Zeeland, aan de Westerschelde, staat sinds 1973 een centrale die stroom maakt met uranium.' }],
    ['Wat is een nadeel van fossiele brandstoffen?', 'Bij verbranding komt CO₂ vrij en de voorraden raken op.', { bron: 'Nederland haalt nog steeds veel energie uit steenkool, aardolie en aardgas. Deze brandstoffen zijn in de bodem ontstaan uit resten van planten en dieren.' }],
    ['Wat is het verband tussen welvaart en energieverbruik?', 'Rijke landen gebruiken per inwoner veel meer energie.', {"tabel": {"titel": "Energieverbruik per inwoner per jaar (afgerond; bron: Our World in Data, 2023)", "kop": ["Land", "Verbruik (gigajoule)"], "rijen": [["Verenigde Staten", "ongeveer 280"], ["Nederland", "ongeveer 165"], ["India", "ongeveer 25"]]}}],
    ['Waarom betekent meer energieverbruik niet altijd meer welzijn?', 'Welzijn gaat ook over gezondheid en schone lucht.', { bron: 'Na 1990 steeg in sommige snelgroeiende steden het energieverbruik sterk. Tegelijk was de lucht er zo vies dat mensen vaak met een mondkapje buiten liepen.' }],
    ['Waarom is Nederland gestopt met gaswinning uit het Groningenveld?', 'De gaswinning veroorzaakte aardbevingen en schade aan huizen.', { bron: 'In 2012 was er een aardbeving bij Huizinge van 3,6 op de schaal van Richter. In het gebied hebben tienduizenden huizen schade.' }],
    ['Welk deel van al het water op aarde is zoet?', 'Ongeveer 3 procent', { bron: 'Van al het water op aarde zit ongeveer 97 procent in de zeeën en oceanen.' }],
    ['Waar zit het meeste zoete water op aarde?', 'In ijskappen en gletsjers', { bron: 'Van al het zoete water op aarde zit ongeveer twee derde vast als ijs, vooral op Antarctica en Groenland.' }],
    ['Wat waren de Deltawerken?', 'Dammen en keringen in Zeeland en Zuid-Holland na 1953', { bron: 'In de nacht van 31 januari op 1 februari 1953 brak in Zeeland en Zuid-Holland op veel plekken de dijk door. Daarna stelde de regering een commissie in.' }],
    ['Wat is de Afsluitdijk?', 'Een dijk uit 1932 die de Zuiderzee afsloot', { bron: 'Ingenieur Cornelis Lely bedacht het plan om een binnenzee af te sluiten. Daarna werd een groot deel ervan het IJsselmeer.' }],
    ['Welke maatregel hoort bij Ruimte voor de Rivier?', 'Dijken landinwaarts verleggen, zodat de rivier meer ruimte heeft', { bron: 'Bij Nijmegen is een dijk 350 meter landinwaarts verlegd. Er is een nevengeul gegraven, zodat de Waal bij hoogwater meer ruimte heeft.' }],
    ['Wat is een gevolg van een gebrek aan schoon drinkwater?', 'Ziekten zoals diarree en cholera verspreiden zich snel.', { bron: 'In 2010 brak er na een aardbeving in Haïti een ziekte uit die zich via vervuild water verspreidde. Duizenden mensen stierven eraan.' }],
    ['Wat is een gevolg van gentrificatie in een oude stadswijk?', 'Huizen worden duurder, waardoor mensen met weinig geld vertrekken.', { bron: 'In een oude arbeiderswijk in Amsterdam zijn de huizen opgeknapt. Er kwamen koffiebars en dure winkels, en de huren en huizenprijzen stegen sterk.' }],
    ['Waarom waren containers zo belangrijk voor de globalisering?', 'Ze maakten vervoer over lange afstanden goedkoop en snel.', { bron: 'Een container is overal op de wereld even groot. Hij past op een schip, een trein en een vrachtwagen, zonder dat de lading eruit hoeft.' }],
    ['Welk weer hoort meestal bij een hogedrukgebied in de zomer?', 'Droog, zonnig en warm weer', { bron: 'Een weerkaart in juli: boven de Noordzee ligt een gebied met een luchtdruk van 1030 hectopascal. Er staan bijna geen fronten op de kaart.' }],
    ['Waarom waait het aan de kust vaak harder dan verder landinwaarts?', 'Boven zee remt niets de wind af, boven land wel.', { bron: 'Op een stormachtige dag waait het in Den Helder windkracht 8. In Utrecht is het op hetzelfde moment windkracht 5.' }],
    ['Wat verwacht het KNMI door klimaatverandering voor het weer in Nederland?', 'Vaker droge zomers en vaker zware regenbuien', { bron: 'Uit de klimaatscenario’s van het KNMI (2023): de zomers worden waarschijnlijk droger, maar de zwaarste buien worden heftiger.' }],
    ['Waarom stijgt de zeespiegel als de aarde opwarmt?', 'Landijs smelt en warmer zeewater zet uit.', { bron: 'De ijskap op Groenland verliest elk jaar honderden miljarden tonnen ijs. Water zet ook een klein beetje uit als het warmer wordt.' }],
    ['Waarom vallen er bij een even sterke aardbeving in een arm land vaak meer doden dan in een rijk land?', 'Huizen zijn minder stevig gebouwd en er is minder hulp.', { bron: 'In 2010 waren er twee zware aardbevingen: in Haïti en in Chili. De beving in Chili was sterker, maar in Haïti vielen veel meer doden.' }],
    ['Hoe ontstaat een delta?', 'Een rivier zet zand en klei af waar ze langzaam de zee in stroomt.', { bron: 'Waar een rivier de zee bereikt, stroomt het water veel langzamer. Op luchtfoto’s zie je daar een waaier van zandbanken en geulen.' }],
    ['Waarom is schoon drinkwater de belangrijkste maatregel tegen een ziekte als cholera?', 'Cholera verspreidt zich via water dat vervuild is met ontlasting.', { bron: 'In 1854 ontdekte de Londense arts John Snow dat veel cholerapatiënten water haalden uit één en dezelfde waterpomp.' }],
    ['Wat is een belangrijk verschil tussen Nederland in 1947 en nu?', 'Veel minder mensen werken nu in de landbouw.', {"tabel": {"titel": "Werkenden in de landbouw in Nederland (afgerond; bron: CBS)", "kop": ["Jaar", "Aandeel werkenden"], "rijen": [["1947", "ongeveer 20%"], ["nu", "ongeveer 2%"]]}}],
    ['Welk voorbeeld laat een relatie binnen één gebied zien?', 'In de Peel liggen veel varkensbedrijven, en daardoor zit er veel mest en stikstof in de bodem.', { bron: 'In de Peel liggen veel grote varkensbedrijven. Het grondwater in die streek bevat vaak veel nitraat.' }],
    ['Op welk schaalniveau speelt het probleem van de stijgende zeespiegel?', 'Op alle niveaus: van de wereld tot je eigen kustplaats', { bron: 'De zeespiegel stijgt wereldwijd. Ook het Nederlandse Deltaprogramma en de gemeente Vlissingen maken er plannen voor.' }],
    ['Welk verschijnsel hoort het best bij het schaalniveau Europa?', 'Vrij reizen zonder grenscontroles tussen de Schengenlanden', { bron: 'Sinds 1995 is er in het Schengengebied meestal geen paspoortcontrole aan de grens.' }],
    ['Wat gebeurt er op een plek waar een oceanische plaat onder een continentale plaat schuift?', 'Er ontstaan een diepzeetrog, aardbevingen en vulkanen.', { bron: 'Langs de westkust van Zuid-Amerika ligt in de oceaan een trog van meer dan 8 kilometer diep. Op het land erachter liggen veel vulkanen.' }],
    ['Waar komt de energie vandaan die de waterkringloop laat draaien?', 'Van de zon, die water laat verdampen', { bron: 'Op een warme, zonnige dag verdampt er veel meer water uit een meer dan op een koude, bewolkte dag.' }],
    ['Welk doel van de Verenigde Naties gaat over schoon water voor iedereen?', 'Doel 6: schoon water en sanitair', { bron: 'De Verenigde Naties hebben in 2015 zeventien doelen afgesproken voor 2030, zoals geen armoede, goed onderwijs en klimaatactie.' }],
    ['Waarom zijn er in IJsland wel vulkanen en in Europees Nederland niet?', 'IJsland ligt op de grens van twee platen die uit elkaar gaan; Nederland ligt midden op een plaat.', {"tabel": {"titel": "IJsland en Nederland", "kop": ["", "IJsland", "Europees Nederland"], "rijen": [["Actieve vulkaansystemen", "ongeveer 30", "0"], ["Afstand tot de dichtstbijzijnde plaatgrens", "0 km", "ruim 1500 km"]]}}],
  ];
  BRONNEN.forEach(([v, g, b]) => { const q = V.find(x => x.v === v && String(x.goed) === g); if (q) Object.assign(q, b); else (window.TT_BRONFOUT = window.TT_BRONFOUT || []).push(v); });
  // Feiten die kunnen verouderen (kwaliteitsnorm A2): bron, datum van controle en tot wanneer het feit zeker klopt.
  // Na de datum 'tot' faalt de controle, zodat het feit opnieuw wordt nagekeken.
  const FEITEN = [
    ["Welk land heeft van deze vier het hoogste inkomen per inwoner?", "Noorwegen", {"feit": {"bron": "Wereldbank, BNI per inwoner 2024 (Atlas-methode): Noorwegen hoog inkomen; Mali, Bangladesh en Haïti laag of lager-midden", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Welke godsdienst is de grootste in Indonesië?", "De islam", {"feit": {"bron": "Pew Research Center, Muslim population change 2010-2020 (juni 2025): Indonesië land met de meeste moslims", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Welke rivier stroomt van de Alpen naar de Noordzee en is de drukste binnenvaartroute van Europa?", "A", {"feit": {"bron": "Centrale Commissie voor de Rijnvaart, marktobservatie 2025: Rijn drukste binnenvaartroute van Europa", "gecheckt": "2026-12", "tot": "2028-12"}}],
    ["Welk van deze vier landen is lid van de Europese Unie?", "D", {"feit": {"bron": "Europese Unie, lijst van lidstaten (european-union.europa.eu)", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Welke stad ligt in het Ruhrgebied, vroeger het grootste steenkool- en staalgebied van Europa?", "A", {"feit": {"bron": "Historisch feit: Ruhrgebied, steenkool en staal in de 19e en 20e eeuw (Regionalverband Ruhr)", "gecheckt": "2026-12", "tot": "2036-12"}}],
    ["Over de Europese Unie worden twee uitspraken gedaan. Uitspraak 1: Noorwegen is lid van de Europese Unie. Uitspraak 2: Zwitserland is lid van de Europese Unie. Welke uitspraak is juist?", "Geen van beide uitspraken is juist.", {"feit": {"bron": "Europese Unie, lijst van lidstaten (european-union.europa.eu): Noorwegen en Zwitserland geen lid", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Wat gebeurt er met de temperatuur als je een berg op gaat?", "Die daalt, gemiddeld ongeveer 0,6 °C per 100 meter.", {"feit": {"bron": "KNMI, standaardatmosfeer: temperatuur daalt gemiddeld 0,65 °C per 100 m", "gecheckt": "2026-12", "tot": "2031-12"}}],
    ["Welk land is geen lid van de Europese Unie?", "Noorwegen", {"feit": {"bron": "Europese Unie, lijst van lidstaten (european-union.europa.eu); VK uit de EU sinds 31-1-2020", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Welke godsdienst heeft de meeste aanhangers in India?", "Het hindoeïsme", {"feit": {"bron": "Census of India 2011: 79,8% hindoe", "gecheckt": "2026-12", "tot": "2028-12"}}],
    ["Welk deel van al het water op aarde is zoet?", "Ongeveer 3 procent", {"feit": {"bron": "USGS Water Science School, verdeling van water op aarde (2,5-3% zoet)", "gecheckt": "2026-12", "tot": "2031-12"}}],
    ["Op de kaart zijn vier steden aangegeven. Welke letter geeft de stad met de grootste zeehaven van Europa aan?", "A", {"feit": {"bron": "Port of Rotterdam, overslagcijfers 2025: grootste zeehaven van Europa", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Welk Waddeneiland is het grootste en ligt vlak bij Den Helder?", "A", {"feit": {"bron": "CBS, oppervlakte gemeenten 2025: Texel grootste Waddeneiland", "gecheckt": "2026-12", "tot": "2031-12"}}],
    ["In welke provincie ligt het grote aardgasveld waar door de gaswinning aardbevingen ontstonden?", "A", {"feit": {"bron": "Rijksoverheid, Wet beëindiging gaswinning Groningenveld (2024)", "gecheckt": "2026-12", "tot": "2031-12"}}],
    ["Welke stad heeft de grootste zeehaven van Duitsland, aan de Elbe?", "C", {"feit": {"bron": "Hafen Hamburg Marketing, overslag 2025: grootste haven van Duitsland", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["Welk land heeft sinds 2023 de meeste inwoners van de wereld?", "A", {"feit": {"bron": "VN, World Population Prospects 2024: India sinds april 2023 meer inwoners dan China", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["In welk land wonen de meeste moslims van de wereld?", "A", {"feit": {"bron": "Pew Research Center, Muslim population change 2010-2020 (juni 2025); BPS Indonesië 2025: ruim 280 miljoen inwoners", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["In welk land is het boeddhisme de grootste godsdienst?", "B", {"feit": {"bron": "Pew Research Center, Global Religious Landscape 2020 (2025): Thailand ruim 90% boeddhist", "gecheckt": "2026-12", "tot": "2028-12"}}],
    ["Welke stad heeft de grootste containerhaven van de wereld?", "A", {"feit": {"bron": "Lloyd’s List One Hundred Container Ports 2026 en Shanghai International Port: Shanghai sinds 2010 de grootste", "gecheckt": "2026-12", "tot": "2027-12"}}],
    ["In welke periode groeide de wereldbevolking het snelst?", "1950–2000", {"feit": {"bron": "VN, World Population Prospects 2024 (historische reeks)", "gecheckt": "2026-12", "tot": "2031-12"}}],
    ["Hoeveel keer zo groot werd de wereldbevolking ongeveer tussen 1900 en 2000?", "Bijna 4 keer zo groot", {"feit": {"bron": "VN, World Population Prospects 2024: 1,6 miljard (1900) en 6,1 miljard (2000)", "gecheckt": "2026-12", "tot": "2031-12"}}],
    ["Wanneer woonden er volgens de grafiek voor het eerst meer mensen in steden dan op het platteland?", "Tussen 2000 en 2020", {"feit": {"bron": "VN, World Urbanization Prospects 2018: 47% (2000) en 56% (2020) in steden", "gecheckt": "2026-12", "tot": "2028-12"}}],
    ["In welke periode groeide de bevolking van Nederland per jaar het snelst?", "1950–1975", {"feit": {"bron": "CBS StatLine, bevolking op 1 januari 1900-2024", "gecheckt": "2026-12", "tot": "2027-12"}}],
  ];
  FEITEN.forEach(([v, g, b]) => { const q = V.find(x => x.v === v && String(x.goed) === g); if (q) Object.assign(q, b); else (window.TT_BRONFOUT = window.TT_BRONFOUT || []).push(v); });
  const TWEELING = [["Waarom zijn er in IJsland veel vulkanen?","Waarom zijn er in IJsland wel vulkanen en in Europees Nederland niet?"],
    ["Zet de stappen van de waterkringloop in de goede volgorde, te beginnen bij de zee.","Zet de stappen van de waterkringloop in de goede volgorde, te beginnen bij de zee."],
    ["Welke grens is een natuurlijke grens?","Welk gebergte vormt een natuurlijke grens tussen Frankrijk en Spanje?"],
    ["Welk gebergte is het hoogste van West-Europa en ontstond doordat de Afrikaanse plaat tegen de Euraziatische plaat drukt?","Welk gebergte ontstond doordat de Indische plaat tegen de Euraziatische plaat botst?"]];
  TWEELING.forEach((g, k) => V.filter(q => g.includes(q.v)).forEach(q => { q.tw = 'tw' + (k + 1); }));

  window.TT = {
    vak: 'aardrijkskunde', vakNaam: 'aardrijkskunde', sleutel: 'pabo-ak-v1', groepWoord: 'onderdeel',
    domeinen: { A: 'A. Geografische vaardigheden', B: 'B. De acht kernthema’s' },
    groepen: [
      { id: 'A.1', dom: 'A', naam: 'Geografische vragen' },
      { id: 'A.2', dom: 'A', naam: 'Geografische werkwijzen' },
      { id: 'A.3', dom: 'A', naam: 'Kaarten en andere hulpmiddelen' },
      { id: 'B.1', dom: 'B', naam: 'Aarde, klimaat en landschappen' },
      { id: 'B.2', dom: 'B', naam: 'Bevolking en ruimte' },
      { id: 'B.3', dom: 'B', naam: 'Bestaansmiddelen' },
      { id: 'B.4', dom: 'B', naam: 'Arm en rijk' },
      { id: 'B.5', dom: 'B', naam: 'Grenzen en identiteit' },
      { id: 'B.6', dom: 'B', naam: 'Krachten der aarde' },
      { id: 'B.7', dom: 'B', naam: 'Bronnen van energie' },
      { id: 'B.8', dom: 'B', naam: 'Water' }
    ],
    doelen: {
      'A.1.1': 'Beschrijvende, verklarende, oplossende en voorspellende vragen herkennen en beantwoorden.',
      'A.2.1': 'Gebieden en verschijnselen vergelijken in ruimte en tijd.',
      'A.2.2': 'Relaties leggen binnen en tussen gebieden.',
      'A.2.3': 'Verklaren vanuit natuurlijk, economisch, sociaal-cultureel en politiek perspectief.',
      'A.2.4': 'Verschijnselen beschrijven op de schaalniveaus eigen omgeving, Nederland, Europa en wereld.',
      'A.2.5': 'Het bijzondere verklaren vanuit het algemene.',
      'A.2.6': 'Verschijnselen en gebieden in hun geografische context plaatsen.',
      'A.3.1': 'Een (digitale) kaart kiezen en lezen.',
      'A.3.2': 'Patronen op een kaart beschrijven.',
      'A.3.3': 'Patronen op een kaart verklaren.',
      'B.1.1': 'Uitleggen hoe de stand van de aarde tot de zon seizoenen en dag en nacht veroorzaakt.',
      'B.1.2': 'De hoofdklimaten en hun vegetatie beschrijven.',
      'B.1.3': 'De ligging van klimaten verklaren: breedte, zee, hoogte, reliëf en wind.',
      'B.1.4': 'De hoofdklimaten aanwijzen op de wereldkaart.',
      'B.1.5': 'Klimaatverandering en de gevolgen beschrijven.',
      'B.1.6': 'Weerelementen beschrijven en weersveranderingen verklaren.',
      'B.1.7': 'Ligging en kenmerken van de Nederlandse landschappen beschrijven.',
      'B.1.8': 'Het ontstaan van de Nederlandse landschappen verklaren.',
      'B.1.9': 'Grondgebruik in Nederlandse cultuurlandschappen toelichten.',
      'B.2.1': 'De spreiding van de bevolking beschrijven en verklaren.',
      'B.2.2': 'Bevolkingsontwikkelingen verklaren: groei, migratie, vergrijzing, demografische transitie.',
      'B.2.3': 'Urbanisatie, suburbanisatie en re-urbanisatie beschrijven en verklaren.',
      'B.2.4': 'Oorzaken en gevolgen van stedelijke problemen onderscheiden.',
      'B.3.1': 'Economische sectoren en hun spreiding beschrijven.',
      'B.3.2': 'Belangrijke economische gebieden in Nederland en de wereld aanwijzen.',
      'B.3.3': 'Globalisering en de gevolgen toelichten.',
      'B.4.1': 'Kenmerken van arme en rijke gebieden beschrijven en verklaren.',
      'B.5.1': 'Soorten grenzen beschrijven.',
      'B.5.2': 'Het verband tussen grenzen en identiteit verklaren.',
      'B.5.3': 'Ontstaan, doelen, landen en ligging van de Europese Unie beschrijven.',
      'B.5.4': 'De spreiding van wereldgodsdiensten en grote taalgebieden beschrijven.',
      'B.6.1': 'De werking van endogene krachten beschrijven en verklaren.',
      'B.6.2': 'De werking van exogene krachten beschrijven en verklaren.',
      'B.6.3': 'Natuurrampen beschrijven, verklaren en maatregelen noemen.',
      'B.6.4': 'Plaattektoniek, hooggebergten en vulkanisme op de wereldkaart verbinden.',
      'B.7.1': 'Soorten energiebronnen beschrijven.',
      'B.7.2': 'Het verband tussen welvaart, welzijn en energieverbruik aangeven.',
      'B.8.1': 'De waterkringloop beschrijven en verklaren.',
      'B.8.2': 'De verdeling van zoet en zout water beschrijven.',
      'B.8.3': 'Maatregelen tegen overstromingen vanuit zee beschrijven en verklaren.',
      'B.8.4': 'Maatregelen tegen overstromingen door rivieren beschrijven en verklaren.',
      'B.8.5': 'Aangeven wat schoon water betekent voor de kwaliteit van leven.'
    },
    // Instaptoets: 20 vragen, uit elk onderdeel minstens één.
    instap: { 'A.1': 1, 'A.2': 2, 'A.3': 2, 'B.1': 3, 'B.2': 2, 'B.3': 2, 'B.4': 1, 'B.5': 2, 'B.6': 2, 'B.7': 1, 'B.8': 2 },
    // Proeftoets: 60 meerkeuzevragen, 10 vaardigheden en 50 over de kernthema's in de verhouding van de toetsmatrijs.
    proef: { 'A.1': 2, 'A.2': 4, 'A.3': 4, 'B.1': 10, 'B.2': 8, 'B.3': 8, 'B.4': 3, 'B.5': 7, 'B.6': 7, 'B.7': 3, 'B.8': 4 },
    vragen: V
  };
})();
