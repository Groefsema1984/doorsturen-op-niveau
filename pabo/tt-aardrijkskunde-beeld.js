/* Pabo op Niveau: aardrijkskundevragen bij een ECHTE foto of satellietbeeld, zoals in de toelatingstoets.
   Laden NA tt-aardrijkskunde.js en VÓÓR tt-aardrijkskunde-fu.js. De vragen komen achteraan in de vragenbank (nummers van oude vragen blijven gelijk).
   Afbeelding: pabo/beeld/<id>.jpg. Bij elke afbeelding staan maker, jaar en licentie (bron), zichtbaar onder het beeld.
   Alleen afbeeldingen die vrij te gebruiken zijn (publiek domein, CC0, CC BY of CC BY-SA, via Wikimedia Commons).
   fu: uitleg per foute keuze. Het eerste antwoord is het goede (de motor schudt de volgorde). */
(function () {
  'use strict';
  const T = window.TT; if (!T) return;
  const WC = ', via Wikimedia Commons';
  const B = {
    'ak-b01': { alt: 'Satellietfoto van Noordoost-Afrika: een groot geel-bruin woestijngebied met een smalle groene strook langs een rivier, die bij de zee uitwaaiert in een groene driehoek.', bron: 'NASA, Jacques Descloitres (MODIS), 2003. Publiek domein' + WC },
    'ak-b02': { alt: 'Kaart van de aarde bij nacht. Lichtpunten van steden zijn vooral te zien in Europa, het oosten van de Verenigde Staten, Japan en India. Grote delen van Afrika, Zuid-Amerika en Australië zijn donker.', bron: 'NASA en NOAA, Craig Mayhew en Robert Simmon, 1994-1995. Publiek domein' + WC },
    'ak-b03': { alt: 'Satellietfoto van een enorme ronde wolkenmassa met een duidelijk oog in het midden, boven een zee bij de kust.', bron: 'NASA, Jeff Schmaltz (MODIS), 28 augustus 2005. Publiek domein' + WC },
    'ak-b04': { alt: 'Foto van boven op een dicht, groen bos met hoge bomen zo ver als je kunt kijken.', bron: 'Phil P Harris, 2001. CC BY-SA 2.5' + WC },
    'ak-b05': { alt: 'Foto van een lange, steile rotswand van donker gesteente, met een vlag erboven en grasland ervoor.', bron: 'Andreas Tille, 1998. CC BY-SA 4.0' + WC },
    'ak-b06': { alt: 'Foto van een steile berghelling die is omgebouwd tot vele smalle, vlakke trappen met groene akkers.', bron: 'Bangaliboy, 2005. Publiek domein' + WC },
    'ak-b07': { alt: 'Foto van een groot kruispunt in een stad, vol overstekende mensen, met hoge gebouwen vol reclameborden.', bron: 'Hide1228, 2016. CC BY-SA 4.0' + WC },
    'ak-b08': { alt: 'Foto van een lange ijsrivier met donkere strepen in een dal tussen hoge bergen.', bron: 'Jo in Riederalp, 2008. Publiek domein' + WC },
    'ak-b09': { alt: 'Satellietfoto van een kustgebied: veel rivieren en kreken splitsen zich in een groot, plat gebied en monden uit in zee.', bron: 'NASA, 1994. Publiek domein' + WC },
    'ak-b10': { alt: 'Luchtfoto van een brede waterweg met aan beide kanten een enorme witte, gebogen deur in een droog dok. Een schip vaart ertussendoor.', bron: 'Eszter Simonfi, DeltaWorks Online. CC BY-SA 3.0' + WC },
    'ak-b11': { alt: 'Foto vanuit de ruimte van een zeer hoge wolk met een plat, breed uitlopende top, boven een laag van kleinere wolken.', bron: 'NASA, 2008. Publiek domein' + WC },
    'ak-b12': { alt: 'Foto van een akker op een helling met een diepe, modderige geul die door stromend water is uitgeslepen. Een man staat ernaast.', bron: 'USDA NRCS. Publiek domein' + WC },
    'ak-b13': { alt: 'Zwart-witfoto van een heuvel met los zand en kleine dennen.', bron: 'Nationaal Archief. CC0' + WC },
    'ak-b14': { alt: 'Foto vanuit een vliegtuig: onder de vleugel liggen groene en gele weilanden met lange, smalle kavels.', bron: 'WindwalkerNld, 2014. CC BY-SA 3.0' + WC },
    'ak-b15': { alt: 'Foto van mensen tussen palmbomen die weglopen van een grote, opspattende golf.', bron: 'David Rydevik, 26 december 2004. Publiek domein' + WC },
    'ak-b16': { alt: 'Foto van een ingestort huis met een dak van golfplaat boven op een auto.', bron: 'Jeremy Lock, Amerikaanse luchtmacht, januari 2010. Publiek domein' + WC },
    'ak-b17': { alt: 'Satellietfoto van een lang havengebied met veel bekkens aan een brede rivier die uitkomt in zee.', bron: 'NASA Earth Observatory, 8 mei 2016. Publiek domein' + WC },
    'ak-b18': { alt: 'Foto van een brede geul met water naast een dijk met gras, met een brug in de verte.', bron: 'JakobHosp, 2024. CC BY 4.0' + WC },
    'ak-b19': { alt: 'Foto van een stad met nieuwe, hoge gebouwen aan het water.', bron: 'Bart Winkelhuijzen, 2007. CC BY-SA 3.0' + WC },
    'ak-b20': { alt: 'Foto van een brede snelweg met lange rijen auto’s die stilstaan.', bron: 'Kliek, 2008. CC BY-SA 4.0' + WC },
    'ak-b21': { alt: 'Luchtfoto van een groot fabrieksterrein met rokende schoorstenen, aan het water.', bron: 'Debot, 2005. CC BY-SA 3.0' + WC },
    'ak-b22': { alt: 'Zwart-witfoto van grote kranen en een containerwagen bij rijen containers in een haven.', bron: 'Rob Bogaerts, Anefo, 1985. CC0' + WC },
    'ak-b23': { alt: 'Foto van een vlak, kaal landschap met laag gras, mos en plassen, zonder bomen, met bergen in de verte.', bron: 'U.S. Fish and Wildlife Service. Publiek domein' + WC },
    'ak-b24': { alt: 'Foto van boven op een heuvelachtig gebied vol bossen, met een weg erdoorheen.', bron: 'Ziko van Dijk, 2017. CC BY-SA 4.0' + WC },
    'ak-b25': { alt: 'Foto vanuit de ruimte van de aarde: een groot geel-bruin gebied in Noord-Afrika, met wolken en zee.', bron: 'NASA, Apollo 17, 1972. Publiek domein' + WC },
    'ak-b26': { alt: 'Foto van een spitse berg met sneeuw en steile rotswanden.', bron: 'Chil, 2011. CC BY-SA 3.0' + WC },
    'ak-b27': { alt: 'Foto vanuit een vliegtuig van een rij hoge, besneeuwde bergtoppen boven de wolken.', bron: 'Shrimpo1967, 2012. CC BY-SA 2.0' + WC },
    'ak-b28': { alt: 'Luchtfoto van hoge, besneeuwde bergtoppen.', bron: 'Bjørn Christian Tørrissen, 2016. CC BY-SA 4.0' + WC },
    'ak-b29': { alt: 'Luchtfoto van een eiland dat bestaat uit één kegelvormige berg in zee, met huizen aan de kust.', bron: 'Carsten Steger, 2022. CC BY-SA 4.0' + WC },
    'ak-b30': { alt: 'Foto van een lange, rechte dijk met een snelweg, met aan beide kanten water.', bron: 'C messier, 2016. CC BY-SA 4.0' + WC },
    'ak-b31': { alt: 'Foto van een sluis met hoge betonnen muren, waarin een schip vaart.', bron: 'Stan Shebs, 2000. CC BY-SA 3.0' + WC },
    'ak-b32': { alt: 'Luchtfoto van een groot gebied vol glazen kassen aan de kust.', bron: 'Paul Arps, 2018. CC BY 2.0' + WC },
    'ak-b33': { alt: 'Foto vanuit de ruimte van een groot wit ijsgebied aan de rand van de zee.', bron: 'U.S. Geological Survey. Publiek domein' + WC },
    'ak-b34': { alt: 'Foto van twee grote containerschepen vol gekleurde containers op het water.', bron: 'NOAA. Publiek domein' + WC },
    'ak-b35': { alt: 'Foto van een helling vol dicht op elkaar gebouwde huisjes van baksteen en beton.', bron: 'Chensiyuan. CC BY-SA 4.0' + WC },
    'ak-b36': { alt: 'Foto van een stad aan een brede rivier, met gebouwen dicht aan de oever.', bron: 'Vyacheslav Argenberg, 2007. CC BY 4.0' + WC },
    'ak-b37': { alt: 'Foto van een grote stad in een dal, met bergen erachter.', bron: 'Agencia de Noticias Andes, 2017. CC BY-SA 2.0' + WC }
  };
  const V = [];
  // q(ld, niv, beeld-id, bijschrift, vraag, goed, [fout, uitleg bij die fout] x3, uitleg, extra)
  const q = (ld, niv, id, bijschrift, v, goed, fouten, uitleg, extra) => {
    const fu = {}; fouten.forEach(([f, u]) => { fu[f] = u; });
    V.push(Object.assign({ soort: 'mc', ld, niv, v, goed, opties: [goed, ...fouten.map(f => f[0])], uitleg, fu, beeld: Object.assign({ id, bijschrift }, B[id]) }, extra || {}));
  };

  // ===== Nijl =====
  q('B.2.1', 'b', 'ak-b01', 'Satellietfoto van Egypte en de rivier de Nijl.',
    'Waar wonen de meeste mensen in dit gebied?',
    'In de groene strook langs de rivier',
    [['Verspreid over de hele woestijn', 'In de woestijn is bijna geen water. Daar kun je niet goed boeren of wonen.'],
     ['Vooral in de bergen in het oosten', 'In de bergen is het droog en steil. Er wonen daar weinig mensen.'],
     ['Vooral langs de kust van de Rode Zee', 'Daar is wel water, maar zout water. Je kunt er geen akkers mee bevloeien.']],
    'Langs de Nijl is zoet water en vruchtbare grond. Bijna alle Egyptenaren wonen in die smalle groene strook en in de delta.');
  q('A.2.2', 't', 'ak-b01', 'Satellietfoto van Egypte en de rivier de Nijl.',
    'Waarom is de strook langs de Nijl groen, terwijl het land eromheen woestijn is?',
    'Boeren leiden rivierwater naar hun akkers.',
    [['Langs de rivier valt veel meer regen dan in de woestijn.', 'In heel Egypte valt bijna geen regen. Het water komt van ver weg, uit de bergen in Oost-Afrika.'],
     ['De rivier zorgt voor een koeler klimaat met veel bossen.', 'Op de foto zie je geen bossen, maar akkers. Het klimaat is overal heet en droog.'],
     ['In de strook ligt de grond hoger, dus is het daar vochtiger.', 'Het rivierdal ligt juist lager dan de woestijn eromheen.']],
    'De Nijl voert water aan uit gebieden waar het wel veel regent. Boeren leiden dat water naar hun akkers: irrigatie.');

  // ===== Lichten bij nacht =====
  q('A.3.2', 'b', 'ak-b02', 'De aarde bij nacht, samengesteld uit satellietbeelden.',
    'Welk patroon zie je op dit beeld?',
    'Rijke, drukke gebieden geven veel licht.',
    [['Er is overal evenveel licht op de wereld.', 'Grote delen van Afrika, Siberië en Australië zijn juist donker.'],
     ['Er is vooral licht rond de evenaar.', 'Rond de evenaar is het op dit beeld juist vaak donker, bijvoorbeeld in het Amazonegebied.'],
     ['Er is vooral licht in woestijnen en in de bergen.', 'In woestijnen en bergen wonen weinig mensen. Die gebieden zijn donker.']],
    'Licht laat zien waar veel mensen wonen én waar genoeg geld is voor elektriciteit. Daarom zijn Europa, de VS en Japan zo fel.');
  q('B.4.1', 'v', 'ak-b02', 'De aarde bij nacht, samengesteld uit satellietbeelden.',
    'India is erg dichtbevolkt, maar minder fel dan West-Europa. Wat is daarvoor de beste verklaring?',
    'Mensen gebruiken er per persoon minder stroom.',
    [['In India wonen minder mensen dan in West-Europa.', 'In India wonen veel meer mensen dan in West-Europa.'],
     ['In India is het ’s nachts minder lang donker.', 'Het beeld is ’s nachts gemaakt. Dan is het ook in India donker.'],
     ['India ligt verder van de evenaar dan West-Europa.', 'India ligt juist dichter bij de evenaar dan West-Europa.']],
    'Hoeveel licht je ziet, komt niet alleen door het aantal mensen. Het gaat ook om welvaart: rijke landen gebruiken per persoon veel meer stroom.');

  // ===== Orkaan =====
  q('B.6.3', 'b', 'ak-b03', 'Satellietfoto van orkaan Katrina boven de Golf van Mexico, 28 augustus 2005.',
    'Waar ontstaat een orkaan zoals deze?',
    'Boven warm zeewater in de tropen',
    [['Boven koud zeewater dicht bij de polen', 'Boven koud water is te weinig warmte en waterdamp voor een orkaan.'],
     ['Boven een grote woestijn', 'Een orkaan heeft heel veel waterdamp nodig. Die is er boven een woestijn niet.'],
     ['Boven hoge bergen', 'Boven land en bergen wordt een orkaan juist zwakker.']],
    'Een orkaan haalt zijn kracht uit warm zeewater van minstens 26 °C. Daarom ontstaan orkanen in de zomer en herfst in de tropen.');
  q('B.6.3', 't', 'ak-b03', 'Satellietfoto van orkaan Katrina, een dag voordat hij bij New Orleans aan land kwam.',
    'Wat gebeurt er meestal met een orkaan als hij boven land komt?',
    'Hij wordt zwakker, want hij mist warm zeewater.',
    [['Hij wordt sterker, omdat land sneller opwarmt dan zee.', 'Boven land mist de orkaan de waterdamp uit de zee. Hij verliest dus kracht.'],
     ['Hij blijft even sterk, omdat de ondergrond geen rol speelt.', 'De ondergrond doet er wel toe: warm zeewater is de motor van een orkaan.'],
     ['Hij verandert in een tornado van dezelfde grootte.', 'Een tornado is veel kleiner en ontstaat op een andere manier.']],
    'Boven land is er geen warm zeewater meer en is er meer wrijving. De orkaan wordt zwakker, maar kan nog veel regen en schade geven.');

  // ===== Tropisch regenwoud =====
  q('B.1.2', 'b', 'ak-b04', 'Bos in het Amazonegebied ten noorden van Manaus, Brazilië.',
    'Wat zegt deze begroeiing over het weer in dit gebied?',
    'Het is er het hele jaar warm en nat.',
    [['Het is er het hele jaar heet en erg droog.', 'In een droog gebied groeit zo’n dicht bos niet. Daar zie je woestijn of steppe.'],
     ['Er zijn koude winters met veel sneeuw.', 'Bij koude winters horen naaldbossen. Dit is een altijd groen loofbos.'],
     ['De zomers zijn droog en de winters nat.', 'Dat is een mediterraan klimaat. Daar groeien vooral lage struiken en olijfbomen.']],
    'Het hele jaar warm en elke maand veel regen: daardoor groeit hier een dicht, altijd groen bos. Dat is het tropisch regenwoudklimaat.');
  q('B.1.5', 't', 'ak-b04', 'Bos in het Amazonegebied ten noorden van Manaus, Brazilië.',
    'Waarom is het kappen van dit bos een probleem voor het klimaat op de hele aarde?',
    'De bomen nemen CO₂ op. Bij kappen en branden komt CO₂ vrij.',
    [['De bomen maken de aarde warmer door hun donkere kleur.', 'De bomen zelf maken de aarde niet warmer. Ze halen juist CO₂ uit de lucht.'],
     ['Zonder bomen regent het meer, waardoor de zeespiegel stijgt.', 'Zonder bos verdampt er juist minder water en regent het in het gebied vaak minder.'],
     ['Zonder bomen wordt de ozonlaag dunner.', 'Het gat in de ozonlaag komt door andere stoffen, niet door het kappen van bossen.']],
    'Bomen slaan koolstof op. Als het bos verdwijnt, komt er meer CO₂ in de lucht. Dat versterkt het broeikaseffect.');

  // ===== Breuk in IJsland =====
  q('B.6.1', 't', 'ak-b05', 'Een lange rotswand bij Þingvellir in IJsland. IJsland ligt op de grens van de Noord-Amerikaanse en de Euraziatische plaat.',
    'Hoe is deze lange rotswand ontstaan?',
    'Twee platen gaan uit elkaar en de grond scheurt.',
    [['Twee platen botsen hier op elkaar, waardoor gebergte ontstaat.', 'Bij botsende platen ontstaan hoge bergen zoals de Alpen. In IJsland gaan de platen uit elkaar.'],
     ['Een gletsjer heeft hier een dal uitgeslepen.', 'Een gletsjer maakt een breed U-dal. Deze rechte wand is een breuk in de aardkorst.'],
     ['De zee heeft de rots hier weggeslagen.', 'Deze wand ligt in het binnenland, ver van de zee.']],
    'Bij Þingvellir schuiven twee platen elk jaar een paar centimeter uit elkaar. Daardoor ontstaan breuken, scheuren en vulkanen.');
  q('B.6.4', 'v', 'ak-b05', 'Een lange rotswand bij Þingvellir in IJsland, op de grens van twee aardplaten.',
    'Op welke plek op aarde vind je dezelfde soort plaatgrens als in IJsland?',
    'Midden in de Atlantische Oceaan',
    [['In de Himalaya', 'Daar botsen India en Azië op elkaar. Dat is een andere soort plaatgrens.'],
     ['Langs de westkust van Zuid-Amerika', 'Daar duikt een oceaanplaat onder het continent. Ook dat is botsen, geen uit elkaar gaan.'],
     ['In Nederland', 'Nederland ligt niet op een plaatgrens, maar midden op de Euraziatische plaat.']],
    'IJsland ligt op de Midden-Atlantische Rug. Daar bewegen de platen uit elkaar en komt nieuw gesteente omhoog.');

  // ===== Rijstterrassen =====
  q('B.3.1', 'b', 'ak-b06', 'Rijstterrassen bij Banaue, op de Filipijnen.',
    'Waarom hebben boeren deze trappen op de helling gemaakt?',
    'Zo krijgen ze vlakke akkers die water vasthouden.',
    [['Zo kunnen ze makkelijker met grote machines werken.', 'De terrassen zijn smal en steil. Grote machines kunnen hier juist moeilijk komen.'],
     ['Zo kunnen ze het regenwater zo snel mogelijk afvoeren.', 'Rijst groeit in water. De boeren willen het water juist vasthouden.'],
     ['Zo is de grond beter beschermd tegen vorst.', 'Op de Filipijnen is het warm. Vorst is hier geen probleem.']],
    'Rijst groeit in natte velden. Op een steile helling kan dat alleen met vlakke terrassen met kleine dijkjes eromheen.');
  q('B.6.2', 't', 'ak-b06', 'Rijstterrassen bij Banaue, op de Filipijnen.',
    'Welk probleem voorkomen de terrassen ook nog?',
    'Bodemerosie: regenwater spoelt de grond niet van de helling.',
    [['Aardbevingen: de trappen houden de grond stevig op zijn plaats.', 'Terrassen kunnen aardbevingen niet tegenhouden. Die ontstaan diep in de aardkorst.'],
     ['Verdroging: de trappen zorgen dat het meer gaat regenen.', 'Terrassen houden water vast, maar ze maken niet dat het meer gaat regenen.'],
     ['Verzilting: de trappen houden het zeewater tegen.', 'Deze terrassen liggen hoog in de bergen, ver van de zee.']],
    'Op een kale helling stroomt regenwater snel naar beneden en neemt de vruchtbare grond mee. Terrassen remmen het water af.');

  // ===== Shibuya =====
  q('B.2.3', 'b', 'ak-b07', 'Het Shibuya-kruispunt in Tokio, Japan.',
    'Wat laat deze foto vooral zien?',
    'Een stad met veel mensen op weinig ruimte',
    [['Een dorp op het platteland', 'Je ziet hoge gebouwen en grote drukte. Dat past niet bij een dorp.'],
     ['Een stad die snel leegloopt', 'Je ziet juist heel veel mensen. Er is niets dat op leegloop wijst.'],
     ['Een gebied dat vooral van de landbouw leeft', 'Je ziet winkels, reclame en kantoren. Dat hoort bij diensten, niet bij landbouw.']],
    'Tokio is een van de grootste steden ter wereld. Veel mensen wonen en werken er dicht op elkaar: een hoge bevolkingsdichtheid.');
  q('B.3.1', 't', 'ak-b07', 'Het Shibuya-kruispunt in Tokio, Japan.',
    'In welke sector werken de meeste mensen in een wijk als deze?',
    'In de tertiaire sector, winkels en kantoren',
    [['In de primaire sector, de landbouw en visserij', 'In het centrum van een wereldstad is geen ruimte voor akkers of vissersboten.'],
     ['In de secundaire sector, de industrie', 'Fabrieken liggen meestal buiten het centrum, waar de grond goedkoper is.'],
     ['In de quartaire sector, alleen de overheid', 'Je ziet vooral winkels, reclame en bedrijven. Dat zijn commerciële diensten.']],
    'In het centrum van grote steden zitten winkels, banken, horeca en kantoren. Dat is de tertiaire sector.');

  // ===== Gletsjer =====
  q('B.6.2', 'b', 'ak-b08', 'De Grote Aletschgletsjer in Zwitserland, 2008.',
    'Welke vorm krijgt een dal waar zo’n gletsjer doorheen schuift?',
    'Een breed U-vormig dal',
    [['Een smal en diep V-vormig dal', 'Een V-dal wordt uitgeslepen door een rivier, niet door ijs.'],
     ['Een ronde krater', 'Een krater ontstaat door een vulkaan of een inslag.'],
     ['Een vlakke delta', 'Een delta ontstaat waar een rivier in zee uitmondt.']],
    'Een gletsjer is een dikke laag ijs die heel langzaam naar beneden schuift. Het ijs schuurt het dal breed uit tot een U-vorm.');
  q('B.1.5', 't', 'ak-b08', 'De Grote Aletschgletsjer in Zwitserland, 2008.',
    'Deze gletsjer is sinds 1870 ruim drie kilometer korter geworden. Wat is daarvan een gevolg voor rivieren als de Rhône?',
    'Er komt minder smeltwater in droge zomers.',
    [['De rivier krijgt het hele jaar door meer water.', 'Eerst is er even meer smeltwater, maar als het ijs op is, is de voorraad weg.'],
     ['De rivier wordt zouter.', 'Smeltwater van een gletsjer is zoet water.'],
     ['De rivier gaat de andere kant op stromen.', 'Water stroomt altijd van hoog naar laag. Dat verandert niet.']],
    'Gletsjers zijn een voorraad water. In de zomer leveren ze smeltwater aan rivieren. Smelten ze weg, dan staan rivieren in droge zomers lager.');

  // ===== Gangesdelta =====
  q('B.8.3', 't', 'ak-b09', 'Satellietfoto van de delta van de Ganges en de Brahmaputra in Bangladesh en India, 1994.',
    'Waarom loopt dit gebied veel kans op overstromingen?',
    'Het is laag en vlak, met water van rivier en zee.',
    [['Het ligt hoog in de bergen, waar veel sneeuw smelt.', 'Een delta ligt juist laag, bij de zee.'],
     ['Het ligt midden in een woestijn met plotselinge buien.', 'Op de foto zie je veel water en groen. Het is geen woestijn.'],
     ['Er zijn hier veel vulkanen die meren laten overlopen.', 'Overstromingen in een delta komen door rivierwater, regen en stormen, niet door vulkanen.']],
    'Een delta is laag en plat. In de moessontijd voeren de rivieren veel water aan, en cyclonen kunnen zeewater het land op duwen.');

  // ===== Maeslantkering =====
  q('B.8.3', 'b', 'ak-b10', 'De Maeslantkering in de Nieuwe Waterweg bij Hoek van Holland.',
    'Wanneer gaan de deuren van deze kering dicht?',
    'Bij een storm waarbij het zeewater erg hoog komt',
    [['Elke nacht, als er geen schepen varen', 'De kering moet open blijven voor schepen. Hij gaat alleen dicht als het nodig is.'],
     ['Bij lang droog weer, om zoet water vast te houden', 'De kering is gebouwd tegen hoog water uit zee, niet tegen droogte.'],
     ['Als de rivier te veel water heeft', 'Bij veel rivierwater moet het water juist weg naar zee kunnen.']],
    'De Maeslantkering is onderdeel van de Deltawerken. Bij een zware storm sluiten de deuren de Nieuwe Waterweg af, zodat de zee Rotterdam niet overstroomt.');
  q('B.8.3', 'v', 'ak-b10', 'De Maeslantkering in de Nieuwe Waterweg bij Hoek van Holland.',
    'Waarom is hier een beweegbare kering gebouwd en geen vaste dam?',
    'Grote schepen moeten naar de haven kunnen varen.',
    [['Een dam was te duur om te bouwen in zout water.', 'Geld speelde mee, maar de echte reden is de scheepvaart naar Rotterdam.'],
     ['Een vaste dam zou het zeewater juist hoger maken.', 'Een dam houdt het zeewater tegen. Het probleem is dat er dan geen schip meer door kan.'],
     ['Een dam mag volgens de wet alleen in Zeeland.', 'Zo’n regel bestaat niet. Er liggen ook dammen in andere provincies.']],
    'De Nieuwe Waterweg is de toegang tot de haven van Rotterdam. Een vaste dam zou de haven afsluiten. Daarom kozen ze voor een kering die alleen bij storm dichtgaat.');

  // ===== Onweerswolk tropen =====
  q('B.1.6', 't', 'ak-b11', 'Een cumulonimbus (onweerswolk) boven Afrika, gezien vanuit het ruimtestation, 2008.',
    'Waarom ontstaan zulke hoge buienwolken vaak rond de evenaar?',
    'De zon verwarmt de grond, en warme vochtige lucht stijgt op.',
    [['Rond de evenaar daalt koude lucht uit de ruimte naar beneden.', 'Bij de evenaar stijgt lucht juist op. Dalende lucht geeft droog weer.'],
     ['Rond de evenaar is de lucht heel droog, waardoor wolken groeien.', 'Wolken hebben juist veel waterdamp nodig.'],
     ['Rond de evenaar staat de zon laag, waardoor het kouder wordt.', 'Rond de evenaar staat de zon juist hoog aan de hemel.']],
    'Warme lucht stijgt op en koelt af. De waterdamp condenseert tot wolken. Zo ontstaan rond de evenaar bijna elke middag stortbuien.');

  // ===== Erosie =====
  q('B.6.2', 'b', 'ak-b12', 'Een geul in een akker na een zware regenbui.',
    'Welke exogene kracht zie je op deze foto aan het werk?',
    'Erosie door stromend water',
    [['Een aardbeving in de diepe ondergrond', 'Een aardbeving is een endogene kracht uit de aarde zelf, en maakt geen kronkelende geul.'],
     ['Erosie door bewegend ijs', 'IJs speelt hier geen rol. Het is een akker met modder na regen.'],
     ['Vulkanisme onder de akker', 'Vulkanisme is een endogene kracht. Je ziet hier geen lava of as.']],
    'Regenwater dat over kale grond stroomt, neemt grond mee. Zo ontstaan geulen. Dat heet erosie.');
  q('B.6.2', 't', 'ak-b12', 'Een geul in een akker na een zware regenbui.',
    'Welke maatregel helpt het best om deze erosie te voorkomen?',
    'Planten laten groeien, zodat wortels de grond vasthouden',
    [['De akker vaker ploegen, zodat de grond losser wordt', 'Losse grond spoelt juist makkelijker weg.'],
     ['Alle bomen rond de akker kappen, zodat er meer zon komt', 'Bomen en struiken houden juist water en grond vast.'],
     ['De akker zo steil mogelijk maken, zodat het water snel weg is', 'Snel stromend water neemt juist meer grond mee.']],
    'Planten breken de val van de regen en hun wortels houden de grond bij elkaar. Ook terrassen of akkers dwars op de helling helpen.');

  // Bestaande vragen krijgen een echte afbeelding erbij. Hun tekstbron of context blijft staan.
  // De vraag wordt gezocht op de precieze vraagtekst; staat die er niet (meer), dan meldt de controle dat (T.beeldMis).
  T.beeldMis = T.beeldMis || [];
  // bij(vraag, beeld, bijschrift, ctx): ctx = begin van de context, nodig als de vraagtekst vaker voorkomt.
  const bij = (v, id, bijschrift, ctx) => {
    const zelfde = T.vragen.filter(x => x.v === v && (!ctx || (x.ctx || '').startsWith(ctx)));
    if (zelfde.length > 1) { T.beeldMis.push(v + ' (' + id + ', vraagtekst komt vaker voor: geef ctx mee)'); return; }
    const t = zelfde.find(x => !x.beeld);
    if (!t || !B[id]) { T.beeldMis.push(v + ' (' + id + ')'); return; }
    t.beeld = Object.assign({ id, bijschrift }, B[id]);
  };
  bij('Hoe verklaar je dat?', 'ak-b01', 'Satellietfoto van Egypte en de rivier de Nijl.');
  bij('Hoe kunnen boeren daar toch gewassen verbouwen?', 'ak-b01', 'Satellietfoto van Egypte en de rivier de Nijl.');
  bij('Waarom komen orkanen vooral in de late zomer en de herfst voor?', 'ak-b03', 'Satellietfoto van orkaan Katrina boven de Golf van Mexico, augustus 2005.');
  bij('Waarom is het rond de evenaar het hele jaar warm?', 'ak-b04', 'Bos in het Amazonegebied ten noorden van Manaus, Brazilië.');
  bij('Waarom zijn er in IJsland veel vulkanen?', 'ak-b05', 'Een lange rotswand bij Þingvellir in IJsland.');
  bij('Welke algemene kennis verklaart dat?', 'ak-b05', 'Een lange rotswand bij Þingvellir in IJsland.');
  bij('Wat zijn exogene krachten?', 'ak-b08', 'De Grote Aletschgletsjer in Zwitserland, 2008.');
  bij('Wat is erosie?', 'ak-b12', 'Een geul in een akker na een zware regenbui.');
  bij('Hoe is een rivierdelta, zoals die van de Rijn en de Maas, ontstaan?', 'ak-b09', 'Satellietfoto van de delta van de Ganges en de Brahmaputra.');
  bij('Hoe ontstaat een delta?', 'ak-b09', 'Satellietfoto van de delta van de Ganges en de Brahmaputra.');
  bij('Wat verklaart vooral dat er in Bangladesh zoveel mensen wonen?', 'ak-b09', 'Satellietfoto van de delta van de Ganges en de Brahmaputra in Bangladesh.');
  bij('Wat waren de Deltawerken?', 'ak-b10', 'De Maeslantkering in de Nieuwe Waterweg bij Hoek van Holland.');
  bij('Hoe zijn de heuvels van de Veluwe ontstaan?', 'ak-b13', 'Stuifzand op de stuwwal van de Veluwe.');
  bij('Welk grondgebruik is typisch voor het veenweidelandschap, bijvoorbeeld rond Gouda?', 'ak-b14', 'De Krimpenerwaard, ten zuiden van Gouda, vanuit een vliegtuig.');
  bij('Wat is een tsunami?', 'ak-b15', 'De tsunami van 26 december 2004 aan de kust van Thailand.');
  bij('Waarom vallen er bij een even sterke aardbeving in een arm land vaak meer doden dan in een rijk land?', 'ak-b16', 'Port-au-Prince in Haïti, vijf dagen na de aardbeving van januari 2010.');
  bij('Welke maatregel beperkt de schade bij aardbevingen?', 'ak-b16', 'Port-au-Prince in Haïti, vijf dagen na de aardbeving van januari 2010.');
  bij('Welke algemene regel helpt dat te verklaren?', 'ak-b17', 'De haven van Rotterdam van boven, 2016.');
  bij('Waarom ligt er bij Rotterdam veel (petro)chemische industrie?', 'ak-b17', 'De haven van Rotterdam van boven, 2016.');
  bij('Wat is een gevolg van globalisering voor Nederland?', 'ak-b17', 'De haven van Rotterdam van boven, 2016.');
  bij('Welke maatregel hoort bij Ruimte voor de Rivier?', 'ak-b18', 'De nevengeul van de Waal bij Nijmegen, aangelegd voor Ruimte voor de Rivier.');
  bij('Wat is suburbanisatie?', 'ak-b19', 'Almere in Flevoland, een stad die vanaf 1976 werd gebouwd.');
  bij('Waarom groeiden plaatsen als Almere, Purmerend en Zoetermeer in die tijd zo snel?', 'ak-b19', 'Almere in Flevoland, een stad die vanaf 1976 werd gebouwd.');
  bij('Wat is een oorzaak van files rond de grote steden?', 'ak-b20', 'De snelweg A12 bij Gouda.');
  bij('Bij welke sector hoort een staalfabriek, zoals die in IJmuiden?', 'ak-b21', 'De hoogovens in IJmuiden, 2005.');
  bij('Waarom waren containers zo belangrijk voor de globalisering?', 'ak-b22', 'Containers bij de Europe Container Terminal in Rotterdam, 1985.');
  bij('Wat is globalisering?', 'ak-b22', 'Containers bij de Europe Container Terminal in Rotterdam, 1985.');
  bij('Waar ligt de toendra?', 'ak-b23', 'Toendra in het noorden van Alaska.');
  bij('Waar ligt het heuvellandschap van Nederland, met de Vaalserberg?', 'ak-b24', 'Uitzicht vanaf de uitkijktoren op de Vaalserberg, 2017.');
  bij('Waarom is het in de Sahara zo droog?', 'ak-b25', 'Noord-Afrika en de Sahara, gezien vanuit de ruimte in 1972.');
  bij('Hoe zijn de Alpen ontstaan?', 'ak-b26', 'De Matterhorn in de Alpen, op de grens van Zwitserland en Italië.');
  bij('Wat gebeurt er met de temperatuur als je een berg op gaat?', 'ak-b26', 'De Matterhorn in de Alpen, 4478 meter hoog.');
  bij('Hoe is de Himalaya ontstaan?', 'ak-b27', 'De Mount Everest in de Himalaya, gezien vanuit een vliegtuig.');
  bij('Wat gebeurt er op een plek waar een oceanische plaat onder een continentale plaat schuift?', 'ak-b28', 'De Aconcagua in de Andes, de hoogste berg van Zuid-Amerika.');
  bij('Wat zijn endogene krachten?', 'ak-b29', 'Het vulkaaneiland Stromboli in Italië.');
  bij('Waar ontstaan de meeste vulkanen en aardbevingen?', 'ak-b29', 'Het vulkaaneiland Stromboli in Italië.');
  bij('Wat is de Afsluitdijk?', 'ak-b30', 'De Afsluitdijk, 2016.');
  bij('Welke reis over zee wordt door dit kanaal veel korter?', 'ak-b31', 'Een schip in de Gatunsluizen van het Panamakanaal.');
  bij('Welke vraag is beschrijvend?', 'ak-b32', 'Kassen in het Westland, 2018.');
  bij('Welk voorbeeld laat een relatie tussen twee gebieden zien?', 'ak-b32', 'Kassen in het Westland, 2018.');
  bij('Waarom stijgt de zeespiegel als de aarde opwarmt?', 'ak-b33', 'De rand van de ijskap van Groenland.');
  bij('Waarom is het Suezkanaal zo belangrijk voor de handel tussen Azië en Europa?', 'ak-b34', 'Twee containerschepen.');
  bij('Welke vergelijking gaat over ruimte en niet over tijd?', 'ak-b24', 'Uitzicht vanaf de uitkijktoren op de Vaalserberg in Zuid-Limburg, 2017.');
  bij('Welke algemene regel verklaart dat?', 'ak-b14', 'De Krimpenerwaard, een veenweidegebied ten zuiden van Gouda.');
  bij('Wat is een sloppenwijk?', 'ak-b35', 'De favela Rocinha in Rio de Janeiro, Brazilië.');
  bij('Welke godsdienst heeft de meeste aanhangers in India?', 'ak-b36', 'Varanasi aan de rivier de Ganges, India.');
  bij('Hoe is het klimaat daar?', 'ak-b37', 'Quito, de hoofdstad van Ecuador, tussen de bergen.');
  bij('Welk hooggebergte ligt langs de westkust van Zuid-Amerika, waar een oceanische plaat onder het continent schuift?', 'ak-b37', 'Een stad in Zuid-Amerika, tussen hoge bergen.');
  bij('Welke maatregel helpt het meest?', 'ak-b07', 'Een druk kruispunt in een grote stad.');
  bij('Waarom is het in de stad warmer dan op het platteland?', 'ak-b07', 'Een druk kruispunt in een grote stad.');
  // BIJ_HIER

  T.vragen.push(...V);
})();
