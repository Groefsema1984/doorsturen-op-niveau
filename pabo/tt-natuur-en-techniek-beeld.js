/* Pabo op Niveau: natuur- en techniekvragen bij een ECHTE foto, zoals in de toelatingstoets.
   Laden NA tt-natuur-en-techniek.js en VÓÓR tt-natuur-en-techniek-fu.js. De vragen komen achteraan in de vragenbank (nummers van oude vragen blijven gelijk).
   Afbeelding: pabo/beeld/<id>.jpg. Bij elke afbeelding staan maker, jaar en licentie (bron), zichtbaar onder het beeld.
   Alleen afbeeldingen die vrij te gebruiken zijn (publiek domein, CC0, CC BY of CC BY-SA, via Wikimedia Commons).
   fu: uitleg per foute keuze. Het eerste antwoord is het goede (de motor schudt de volgorde). */
(function () {
  'use strict';
  const T = window.TT; if (!T) return;
  const WC = ', via Wikimedia Commons';
  const B = {
    'nt-b01': { alt: 'Foto van een zwarte schijf voor de zon, met een witte stralenkrans eromheen tegen een zwarte hemel.', bron: 'Luc Viatour, 11 augustus 1999. CC BY-SA 3.0' + WC },
    'nt-b02': { alt: 'Foto van een groen berglandschap met een felle regenboog en daarboven een tweede, zwakkere regenboog. Een man staat in het midden met zijn armen omhoog.', bron: 'Eric Rolph. CC BY-SA 2.5' + WC },
    'nt-b03': { alt: 'Foto van drie bliksemschichten boven de daken van een stad in de avond.', bron: 'Mircea Madau, 2005. Publiek domein' + WC },
    'nt-b04': { alt: 'Foto van een hoge windturbine met drie wieken, op een paal in zee. Verder weg staan meer turbines.', bron: 'Hans Hillewaert, 2008. CC BY-SA 4.0' + WC },
    'nt-b05': { alt: 'Foto van de hele aarde vanuit de ruimte: blauwe zee, witte wolken, bruin land van Afrika en wit ijs onderaan.', bron: 'NASA, bemanning Apollo 17, 7 december 1972. Publiek domein' + WC },
    'nt-b06': { alt: 'Foto van een lichtgele planeet met brede, platte ringen eromheen, tegen een zwarte achtergrond.', bron: 'NASA, JPL en Space Science Institute (Cassini), 2008. Publiek domein' + WC },
    'nt-b07': { alt: 'Close-up van een honingbij op een gele bloem. Aan haar achterpoot zit een oranje bolletje stuifmeel.', bron: 'Andreas Trepte, 2009. CC BY-SA 2.5' + WC },
    'nt-b08': { alt: 'Zwart-witfoto van ijzervijlsel op papier. In het midden ligt een staafmagneet. Het vijlsel vormt lijnen van het ene uiteinde naar het andere, en dicht opeen bij de uiteinden.', bron: 'Newton Henry Black, 1913. Publiek domein' + WC },
    'nt-b09': { alt: 'Foto van een dikke ijzeren ketting die bruin en ruw is van de roest.', bron: 'fujikumo, 2008. CC BY 3.0' + WC },
    'nt-b10': { alt: 'Close-up van een spinnenweb vol kleine waterdruppels in het ochtendlicht.', bron: 'Luc Viatour, 2007. CC BY-SA 3.0' + WC },
    'nt-b11': { alt: 'Foto van de bijna volle maan met lichte en donkere vlekken en kraters.', bron: 'Luc Viatour, 2006. CC BY-SA 3.0' + WC },
    'nt-b12': { alt: 'Foto van groene lichtbanen aan een nachtelijke hemel boven een besneeuwd landschap met bomen.', bron: 'Joshua Strang, Amerikaanse luchtmacht, 2005. Publiek domein' + WC },
    'nt-b13': { alt: 'Foto van witte stapelwolken met platte onderkanten tegen een blauwe lucht.', bron: 'Michael Jastremski, 2004. CC BY-SA 2.0' + WC },
    'nt-b14': { alt: 'Foto van een witte ijsbeer met een dikke vacht die over de sneeuw loopt.', bron: 'Alan Wilson, 2007. CC BY-SA 3.0' + WC },
    'nt-b15': { alt: 'Foto van hoge, zuilvormige cactussen in een droog landschap.', bron: 'Tyrv, 2007. CC BY-SA 4.0' + WC },
    'nt-b16': { alt: 'Foto van een zwaluw met een rode keel en een blauwzwarte rug, op de grond.', bron: 'Andreas Trepte, 2015. CC BY-SA 2.5' + WC },
    'nt-b17': { alt: 'Foto van een egel met stekels in het gras.', bron: 'Michael Gäbler, 2013. CC BY-SA 3.0' + WC },
    'nt-b18': { alt: 'Close-up van een oranjebruine spin met een wit kruis op zijn rug, tussen groene takjes.', bron: 'Holger Krisp, 2018. CC BY 3.0' + WC },
    'nt-b19': { alt: 'Foto door een microscoop: cellen naast elkaar, met in elke cel veel kleine groene bolletjes.', bron: 'Kristian Peters, 2006. CC BY-SA 3.0' + WC },
    'nt-b20': { alt: 'Tekening van vier vinken met snavels van verschillende vorm en grootte.', bron: 'John Gould, 19e eeuw. Publiek domein' + WC },
    'nt-b21': { alt: 'Foto van een gloeilamp die brandt, met een gloeiend draadje in het glas.', bron: 'KMJ, 2004. CC BY-SA 3.0' + WC },
    'nt-b22': { alt: 'Foto van een thermostaat aan de muur, met een schermpje met getallen.', bron: 'Flarn2006, 2008. CC BY-SA 3.0' + WC },
    'nt-b23': { alt: 'Foto van de lange schaduwen van een paar mensen op het zand.', bron: 'Purityofspirit, 2007. Publiek domein' + WC },
    'nt-b24': { alt: 'Foto van een potlood in een glas water: onder het wateroppervlak lijkt het potlood geknikt.', bron: 'ShineÆXLVII, 2021. CC BY-SA 4.0' + WC },
    'nt-b25': { alt: 'Foto van een rond vergrootglas met een zwart handvat.', bron: 'Tomomarusan, 2005. CC BY-SA 3.0' + WC },
    'nt-b26': { alt: 'Foto van een metalen stemvork met twee tanden.', bron: 'Zephyris, 2007. CC BY-SA 3.0' + WC },
    'nt-b27': { alt: 'Foto van twee sneeuwschoenen van hout en touw, tegen een houten wand.', bron: 'Onbekende fotograaf, 2015. CC BY-SA 4.0' + WC },
    'nt-b28': { alt: 'Foto van een spoorbrug over een rivier, van stalen balken die samen veel driehoeken vormen.', bron: 'Jacek Halicki, 2024. CC0' + WC },
    'nt-b29': { alt: 'Foto van een kompas met een rood-witte naald en de windrichtingen.', bron: 'Evan-Amos, 2010. Publiek domein' + WC },
    'nt-b31': { alt: 'Afbeelding van alle chromosomen van één cel, genummerd en in paren naast elkaar gelegd.', bron: 'National Human Genome Research Institute. Publiek domein' + WC },
    'nt-b32': { alt: 'Tekening van een longblaasje met een bloedvaatje vol rode bloedcellen ernaast.', bron: 'NIAID, 2024. Publiek domein' + WC },
    'nt-b33': { alt: 'Foto van kleine, zandkleurige vossen met heel grote oren, liggend op een rots.', bron: 'Anass Errihani, 2012. CC BY-SA 4.0' + WC },
    'nt-b34': { alt: 'Foto van een witte vos met een dikke vacht en kleine oren in de sneeuw.', bron: 'Jonatan Pie, 2017. CC0' + WC },
    'nt-b35': { alt: 'Foto van een meisje dat een prik in haar bovenarm krijgt.', bron: 'SELF Magazine, 2019. CC BY 2.0' + WC },
    'nt-b37': { alt: 'Foto van een oude meterkast met een rij zekeringen.', bron: 'Marsupium photography, 2014. CC BY-SA 2.0' + WC },
    'nt-b38': { alt: 'Foto van een elektrische waterkoker.', bron: 'Schekinov Alexey Victorovich, 2010. CC BY-SA 3.0' + WC },
    'nt-b39': { alt: 'Foto van twee wippen in een speeltuin.', bron: 'Onbekende fotograaf. Publiek domein' + WC },
    'nt-b40': { alt: 'Foto van een hoge hoogspanningsmast van stalen balken die veel driehoeken vormen.', bron: 'Novoklimov, 2006. CC0' + WC },
    'nt-b41': { alt: 'Foto van een metalen scharnier aan een deur.', bron: 'Nino Barbieri, 2008. CC BY-SA 2.5' + WC },
    'nt-b42': { alt: 'Drie foto’s van een parachutist onder een open parachute die steeds lager komt en landt.', bron: 'Michael Hoefner, 2005. CC BY-SA 2.5' + WC },
    'nt-b43': { alt: 'Close-up van een wit worteltje in de aarde, helemaal bedekt met heel fijne haartjes.', bron: 'Josef Schlaghecken, 2025. CC BY-SA 4.0' + WC },
    'nt-b44': { alt: 'Foto van een opgerolde metalen veer uit een wekker.', bron: 'Chetvorno, 2008. CC0' + WC },
    'nt-b45': { alt: 'Foto van twee losse metalen fietsremmen met remblokjes.', bron: 'NxNW, 2014. CC BY-SA 3.0' + WC },
    'nt-b46': { alt: 'Close-up van de snaren van een gitaar.', bron: 'Baka9k. CC BY-SA 3.0' + WC },
    'nt-b47': { alt: 'Close-up van een brug van ijzer met klinknagels en een smalle opening tussen twee delen.', bron: 'Lewis Collard, 2021. CC0' + WC },
    'nt-b48': { alt: 'Foto van een pan met een glazen deksel op een kookplaat. Onder het deksel kookt het water met veel bellen.', bron: 'Ildar Sagdejev, 2008. CC BY-SA 4.0' + WC },
    'nt-b50': { alt: 'Foto van een klomp doorzichtige eitjes met zwarte stipjes in het water.', bron: 'Naturformidleren, 2026. CC BY 4.0' + WC },
    'nt-b51': { alt: 'Onderwaterfoto van twee grote walvissen met lange vinnen.', bron: 'Louis M. Herman, NOAA. Publiek domein' + WC },
    'nt-b52': { alt: 'Foto van een kleine vis met stekels op zijn rug.', bron: 'Gilles San Martin, 2019. CC BY-SA 2.0' + WC },
    'nt-b53': { alt: 'Foto van een rode vos in de sneeuw.', bron: 'ClaudiaTen, 2022. CC BY-SA 4.0' + WC },
    'nt-b54': { alt: 'Foto van lange rijen zonnepanelen op een grasveld.', bron: 'Lars van der Heide, 2021. CC BY-SA 4.0' + WC },
    'nt-b55': { alt: 'Foto van een fietsdynamo tegen de band van een fiets, met een draadje naar de lamp.', bron: 'Santeri Viinamäki, 2016. CC BY-SA 4.0' + WC },
    'nt-b56': { alt: 'Tekening van een menselijk skelet van voren.', bron: 'DataBase Center for Life Science, 2018. CC BY 4.0' + WC },
    'nt-b57': { alt: 'Foto van een koevoet: een lange ijzeren staaf met een gebogen, platte punt.', bron: '15RCH, 2008. CC BY-SA 3.0' + WC },
    'nt-b58': { alt: 'Foto van de ketting van een fiets over een groot tandwiel voor en een klein tandwiel achter.', bron: 'Rado Rzeznicki, 2006. Publiek domein' + WC },
    'nt-b59': { alt: 'Foto van ondiepe vakken met zeewater en wit zout, met een arbeider met een lange stok.', bron: 'Dey.sandip, 2012. CC BY 3.0' + WC },
    'nt-b60': { alt: 'Oude tekening van verschillende soorten camera obscura, zoals kasten en een tentje.', bron: 'Encyclopedie, 18e eeuw. Publiek domein' + WC },
    'nt-b61': { alt: 'Samengestelde foto van de zon en de planeten van ons zonnestelsel naast elkaar.', bron: 'CactiStaccingCrane, 2022. CC BY-SA 4.0' + WC },
    'nt-b62': { alt: 'Zestien foto’s van de maan die steeds donkerder en roder wordt.', bron: 'Alpsdake, 2018. CC BY-SA 4.0' + WC },
    'nt-b63': { alt: 'Close-up van een menselijk oog met een blauwgrijze iris.', bron: 'Petr Novák, 2005. CC BY-SA 2.5' + WC },
    'nt-b64': { alt: 'Foto van een kat met witte stukjes piepschuim die aan haar vacht blijven plakken.', bron: 'Sean McGrath, 2006. CC BY 2.0' + WC },
    'nt-b65': { alt: 'Foto van een metalen koekenpan met een lange steel.', bron: 'Onbekende fotograaf. Publiek domein' + WC },
    'nt-b66': { alt: 'Foto van lange, droge pasta in verschillende vormen en diktes, met de namen erbij.', bron: 'ChiemseeMan, 2006. Publiek domein' + WC },
    'nt-b67': { alt: 'Foto van brood, noten, zaden, havermout en linzen op een tafel, met de namen in het Engels erbij.', bron: 'Formulatehealth, 2020. CC BY 2.0' + WC },
    'nt-b68': { alt: 'Foto van een kleine centrifuge op een labtafel, met plekken voor buisjes.', bron: 'Magnus Manske, 2004. CC BY-SA 3.0' + WC },
    'nt-b70': { alt: 'Foto door een microscoop van een schimmel met lange draden en kleine bolletjes, paars gekleurd.', bron: 'Onbekende fotograaf. CC BY-SA 3.0' + WC },
    'nt-b71': { alt: 'Zwart-witfoto van een oude man met een bril die tegen een spiegel staat: je ziet hem en zijn spiegelbeeld.', bron: 'Anefo, 1961. CC0' + WC },
    'nt-b72': { alt: 'Foto van een pauw bij een plas, met zijn spiegelbeeld in het water.', bron: 'Gabriel Fredrick Sindahnai, 2025. CC BY-SA 4.0' + WC },
    'nt-b74': { alt: 'Foto van de zon als felle, witte schijf tegen een zwarte achtergrond.', bron: 'Matúš Motlo, 2019. CC BY-SA 4.0' + WC },
    'nt-b75': { alt: 'Foto van een eikel op de grond, waaruit een wortel en een klein plantje groeien.', bron: 'Famartin, 2026. CC BY-SA 4.0' + WC },
    'nt-b76': { alt: 'Foto van de voorkant van een gele ambulance.', bron: 'Onbekende fotograaf, 2016. CC BY 4.0' + WC }
  };
  const V = [];
  // q(ld, niv, beeld-id, bijschrift, vraag, goed, [fout, uitleg bij die fout] x3, uitleg, extra)
  const q = (ld, niv, id, bijschrift, v, goed, fouten, uitleg, extra) => {
    const fu = {}; fouten.forEach(([f, u]) => { fu[f] = u; });
    V.push(Object.assign({ soort: 'mc', ld, niv, v, goed, opties: [goed, ...fouten.map(f => f[0])], uitleg, fu, beeld: Object.assign({ id, bijschrift }, B[id]) }, extra || {}));
  };

  // ===== Zonsverduistering =====
  q('B.10.3', 'b', 'nt-b01', 'Een totale zonsverduistering in Frankrijk, 11 augustus 1999.',
    'Wat staat er tijdens een zonsverduistering tussen de zon en de aarde?',
    'De maan',
    [['De aarde zelf', 'De aarde kan niet tussen de zon en zichzelf staan.'],
     ['Een wolk van stof', 'Een wolk kan de zon bedekken, maar dan zie je geen stralenkrans.'],
     ['De planeet Venus', 'Venus staat te ver weg en lijkt veel te klein om de zon te bedekken.']],
    'Bij een zonsverduistering schuift de maan precies voor de zon. Op een smalle strook op aarde valt dan de schaduw van de maan.');
  q('B.10.3', 't', 'nt-b01', 'Een totale zonsverduistering in Frankrijk, 11 augustus 1999.',
    'Bij welke stand van de maan kan er een zonsverduistering zijn?',
    'Bij nieuwe maan',
    [['Bij volle maan', 'Bij volle maan staat de aarde tussen zon en maan. Dan kan er juist een maansverduistering zijn.'],
     ['Bij eerste kwartier', 'Dan staat de maan haaks op de lijn van de zon naar de aarde. Hij kan de zon dan niet bedekken.'],
     ['Bij elke stand even vaak', 'Alleen als de maan tussen zon en aarde staat, kan hij de zon bedekken.']],
    'Bij nieuwe maan staat de maan tussen de zon en de aarde. Omdat de baan van de maan iets scheef ligt, is er niet elke maand een verduistering.');

  // ===== Regenboog =====
  q('B.8.4', 't', 'nt-b02', 'Een dubbele regenboog in Alaska.',
    'Hoe ontstaat een regenboog?',
    'Zonlicht breekt in druppels en splitst in kleuren.',
    [['Regendruppels hebben zelf verschillende kleuren.', 'Druppels zijn kleurloos. De kleuren zitten al in het witte zonlicht.'],
     ['De wolken weerkaatsen het licht van de lucht.', 'Een regenboog ontstaat in de druppels, niet in de wolken.'],
     ['Het zonlicht wordt door de druppels geel en blauw gekleurd.', 'Druppels kleuren het licht niet. Ze splitsen wit licht in alle kleuren.']],
    'Wit licht bestaat uit alle kleuren. In een druppel breekt elke kleur een beetje anders. Daardoor waaieren de kleuren uit.');
  q('B.8.4', 'v', 'nt-b02', 'Een dubbele regenboog in Alaska.',
    'Waar moet de zon staan als je een regenboog wilt zien?',
    'Achter je, met regen voor je',
    [['Recht voor je, achter de regen', 'Dan kijk je tegen de zon in. Het licht moet juist terugkomen uit de druppels naar jou.'],
     ['Precies boven je hoofd', 'Als de zon heel hoog staat, ligt de regenboog onder de horizon en zie je hem niet.'],
     ['Het maakt niet uit waar de zon staat', 'Het maakt wel uit: zon, jij en het midden van de boog liggen op één lijn.']],
    'Je ziet een regenboog als de zon achter je staat en het voor je regent. Daarom zie je regenbogen vaak laat in de middag.');

  // ===== Bliksem =====
  q('B.7.5', 'b', 'nt-b03', 'Bliksem boven Oradea, Roemenië, 2005.',
    'Wat is bliksem?',
    'Een grote vonk van statische elektriciteit',
    [['Brandend gas in de wolken', 'Er brandt niets in de wolken. Bliksem is een elektrische ontlading.'],
     ['Zonlicht dat door de wolken breekt', 'Bliksem is er ook ’s nachts. Het licht komt niet van de zon.'],
     ['Een stroom van regendruppels die oplichten', 'De druppels lichten niet zelf op. De lucht wordt door de stroom heel heet en gaat gloeien.']],
    'In een onweerswolk ontstaat lading door botsende ijsdeeltjes. Is het verschil groot genoeg, dan springt er een enorme vonk over.');
  q('B.8.6', 't', 'nt-b03', 'Bliksem boven Oradea, Roemenië, 2005.',
    'Je ziet de bliksem en hoort 6 seconden later de donder. Hoe ver weg was de inslag ongeveer?',
    'Ongeveer 2 kilometer',
    [['Ongeveer 6 kilometer', 'Geluid legt niet 1 kilometer per seconde af, maar ongeveer 340 meter.'],
     ['Ongeveer 200 meter', 'In 6 seconden legt geluid veel meer af dan 200 meter: ruim 2000 meter.'],
     ['Dat kun je niet uitrekenen', 'Dat kan wel, want licht is bijna meteen bij je en geluid gaat ongeveer 340 m/s.']],
    'Licht komt vrijwel meteen aan. Geluid gaat ongeveer 340 meter per seconde, dus in 6 seconden ongeveer 2 kilometer.');

  // ===== Windturbine =====
  q('B.7.2', 'b', 'nt-b04', 'Windturbines in de Noordzee, op de Thorntonbank voor de Belgische kust.',
    'Welke energieomzetting vindt plaats in een windturbine?',
    'Bewegingsenergie wordt elektrische energie.',
    [['Elektrische energie wordt bewegingsenergie.', 'Dat gebeurt in een elektromotor, zoals in een ventilator. Een turbine doet het omgekeerde.'],
     ['Warmte wordt elektrische energie.', 'Een windturbine gebruikt de beweging van de lucht, niet de warmte.'],
     ['Chemische energie wordt bewegingsenergie.', 'Dat gebeurt bij het verbranden van brandstof, bijvoorbeeld in een automotor.']],
    'De wind laat de wieken draaien. De generator zet die beweging om in elektriciteit.');
  q('B.7.1', 't', 'nt-b04', 'Windturbines in de Noordzee, op de Thorntonbank voor de Belgische kust.',
    'Waarom noemen we wind een duurzame energiebron?',
    'Wind raakt niet op en geeft bij gebruik geen CO₂.',
    [['Windturbines gaan nooit kapot en blijven eeuwig staan.', 'Een turbine gaat zo’n 25 jaar mee. Duurzaam gaat over de bron, niet over de machine.'],
     ['Windenergie is altijd beschikbaar, ook als het windstil is.', 'Bij windstilte levert een turbine niets. Daarom is opslag of een andere bron nodig.'],
     ['Wind is goedkoper dan alle andere energiebronnen.', 'De prijs bepaalt niet of een bron duurzaam is.']],
    'Een duurzame bron raakt niet op en is niet schadelijk voor het milieu. Wind, zon en water zijn duurzame bronnen.');

  // ===== Aarde =====
  q('B.10.2', 'b', 'nt-b05', 'De aarde, gefotografeerd vanuit Apollo 17 op weg naar de maan, 1972.',
    'Wat is het grootste deel van het aardoppervlak?',
    'Water',
    [['Land', 'Op de foto zie je veel meer zee dan land. Ongeveer 70% van het oppervlak is water.'],
     ['IJs', 'IJs zie je alleen aan de polen. Dat is maar een klein deel.'],
     ['Woestijn', 'Woestijnen zijn een deel van het land, en land is maar 30% van het oppervlak.']],
    'Ongeveer 70% van het aardoppervlak is bedekt met water. Daarom heet de aarde ook wel de blauwe planeet.');
  q('B.10.3', 'v', 'nt-b05', 'De aarde, gefotografeerd vanuit Apollo 17 op 7 december 1972. Onderaan zie je Antarctica, het gebied rond de zuidpool.',
    'Op de foto is Antarctica helemaal verlicht. Waarom kan dat in december?',
    'Het is er zomer: de zuidpool helt naar de zon.',
    [['Het is daar winter, en dan schijnt de zon het meest.', 'In de winter is het bij de pool juist lang of altijd donker.'],
     ['Antarctica ligt het dichtst bij de evenaar.', 'Antarctica ligt juist het verst van de evenaar, rond de zuidpool.'],
     ['Antarctica weerkaatst licht van de maan.', 'Op de foto is het dag. Het licht komt van de zon.']],
    'De aardas staat scheef. In december is het zuidelijk halfrond naar de zon gekanteld. Rond de zuidpool gaat de zon dan niet onder.');

  // ===== Saturnus =====
  q('B.10.2', 'b', 'nt-b06', 'De planeet Saturnus, gefotografeerd door de ruimtesonde Cassini, 2008.',
    'Waar bestaan de ringen van Saturnus vooral uit?',
    'Brokjes ijs en steen',
    [['Eén harde, platte schijf van metaal', 'De ringen zijn geen vaste schijf. Ze bestaan uit miljarden losse brokjes.'],
     ['Licht van de zon dat weerkaatst', 'Het licht laat de ringen zien, maar het is niet waar ze uit bestaan.'],
     ['Gas dat uit de planeet ontsnapt', 'De ringen bestaan uit vaste brokjes, vooral ijs.']],
    'De ringen bestaan uit ontelbaar veel brokjes ijs en steen. Ze draaien in een dunne, platte laag om de planeet.');

  // ===== Bij =====
  q('B.4.1', 'b', 'nt-b07', 'Een honingbij op een bloem.',
    'Wat doet de bij voor de plant als ze van bloem naar bloem vliegt?',
    'Ze brengt stuifmeel naar andere bloemen: bestuiving.',
    [['Ze eet de schadelijke insecten op de plant op.', 'Een bij eet nectar en stuifmeel, geen andere insecten.'],
     ['Ze legt eitjes in de bloem, zodat er zaden komen.', 'Zaden komen uit de bloem zelf, na bestuiving. De bij legt haar eitjes in de korf.'],
     ['Ze haalt water uit de bloem, zodat de plant niet rot.', 'Een bij haalt nectar uit de bloem. Dat helpt de plant niet tegen rotten.']],
    'Stuifmeel blijft aan de haren van de bij zitten. In de volgende bloem komt een deel op de stamper. Zo wordt de bloem bestoven en kan er zaad ontstaan.');
  q('B.2.6', 't', 'nt-b07', 'Een honingbij op een bloem.',
    'Wat is een gevolg als er in een gebied veel minder bijen komen?',
    'Veel planten geven minder vruchten en zaden.',
    [['Er komen meer bloemen, want de bijen eten ze niet meer op.', 'Bijen eten geen bloemen. Ze halen er nectar en stuifmeel uit.'],
     ['Er verandert niets, want planten bestuiven zichzelf.', 'Veel planten hebben insecten nodig voor de bestuiving.'],
     ['Er komt meer honing, want er zijn minder eters.', 'Honing wordt door bijen gemaakt. Minder bijen is minder honing.']],
    'Bijen bestuiven veel wilde planten en gewassen. Zonder bestuiving vormen die planten minder vruchten en zaden. Dat raakt ook dieren die daarvan eten.');

  // ===== Magneet =====
  q('B.7.7', 'b', 'nt-b08', 'IJzervijlsel rond een staafmagneet, uit een natuurkundeboek van 1913.',
    'Waar is de magnetische kracht van deze magneet het sterkst?',
    'Bij de twee uiteinden, de polen',
    [['Precies in het midden van de magneet', 'In het midden ligt bijna geen vijlsel. Daar is de kracht juist het zwakst.'],
     ['Overal even sterk', 'Het vijlsel ligt bij de uiteinden veel dichter op elkaar. De kracht is dus niet overal gelijk.'],
     ['Ver van de magneet, aan de rand van het papier', 'Hoe verder weg, hoe zwakker de kracht.']],
    'Een magneet heeft een noord- en een zuidpool. Daar is de kracht het sterkst. Het ijzervijlsel laat de veldlijnen zien.');
  q('B.7.7', 't', 'nt-b08', 'IJzervijlsel rond een staafmagneet, uit een natuurkundeboek van 1913.',
    'Welk voorwerp wordt NIET aangetrokken door deze magneet?',
    'Een stukje koperdraad',
    [['Een ijzeren spijker', 'IJzer is magnetisch. De spijker wordt aangetrokken, net als het vijlsel.'],
     ['Een stalen paperclip', 'Staal bestaat vooral uit ijzer. Een paperclip wordt dus aangetrokken.'],
     ['Een plaatje van nikkel', 'Nikkel is, net als ijzer en kobalt, magnetisch.']],
    'Alleen voorwerpen met ijzer, nikkel of kobalt worden door een magneet aangetrokken. Koper, aluminium en goud niet.');

  // ===== Roest =====
  q('B.6.1', 't', 'nt-b09', 'Een verroeste ijzeren ketting.',
    'Wat is er nodig om ijzer te laten roesten?',
    'Zuurstof en water',
    [['Alleen zonlicht', 'Roest ontstaat ook in het donker. Zonlicht is niet nodig.'],
     ['Alleen zand', 'Zand schuurt, maar zorgt niet voor roest.'],
     ['Alleen warmte van de zon', 'Ook bij kou roest ijzer, als er water en zuurstof zijn.']],
    'IJzer reageert met zuurstof uit de lucht als er water bij is. Er ontstaat een nieuwe stof: roest. Zout water versnelt dat, zoals aan zee.');
  q('B.6.4', 'v', 'nt-b09', 'Een verroeste ijzeren ketting.',
    'Waarom is roesten een scheikundige verandering en geen faseovergang?',
    'Er ontstaat een nieuwe stof.',
    [['Het ijzer wordt van vast vloeibaar.', 'Het ijzer smelt niet. Het blijft vast, maar wordt een andere stof.'],
     ['De ketting wordt alleen van kleur anders.', 'Niet alleen de kleur verandert. Roest is bros en niet sterk meer.'],
     ['Je kunt roest weer tot ijzer smelten.', 'Smelten maakt geen ijzer van roest. Daar is een scheikundige reactie voor nodig.']],
    'Bij een faseovergang blijft de stof dezelfde. Bij roesten ontstaat ijzeroxide: een nieuwe stof die bros is en niet meer glanst.');

  // ===== Dauw =====
  q('B.6.3', 'b', 'nt-b10', 'Dauwdruppels op een spinnenweb bij zonsopgang.',
    'Hoe zijn deze druppels ontstaan?',
    'Waterdamp is ’s nachts gecondenseerd.',
    [['Het heeft ’s nachts geregend.', 'Dauw ontstaat ook in nachten zonder regen.'],
     ['De spin heeft de druppels zelf gemaakt.', 'Een spin maakt draad, geen water.'],
     ['IJs is in de zon gesmolten.', 'Er was geen ijs. De druppels ontstonden uit waterdamp in de lucht.']],
    'Koude lucht kan minder waterdamp bevatten. ’s Nachts koelen web en gras af. De waterdamp condenseert dan tot druppels: dauw.');
  q('B.6.3', 't', 'nt-b10', 'Dauwdruppels op een spinnenweb bij zonsopgang.',
    'Later op de dag zijn de druppels verdwenen. Welke faseovergang is dat?',
    'Verdampen',
    [['Condenseren', 'Condenseren is van gas naar vloeistof. Dat gebeurde ’s nachts.'],
     ['Smelten', 'Smelten is van vast naar vloeistof. Er was geen ijs.'],
     ['Stollen', 'Stollen is van vloeistof naar vast. De druppels werden geen ijs.']],
    'Als de zon het web opwarmt, gaat het water over in waterdamp. Dat heet verdampen. Daar is warmte voor nodig.');

  // ===== Maan =====
  q('B.10.3', 'b', 'nt-b11', 'De bijna volle maan, gefotografeerd vanuit België, 2006.',
    'Waarom kunnen we de maan zien?',
    'De maan weerkaatst het licht van de zon.',
    [['De maan geeft zelf licht, net als de zon.', 'De maan is een koude bol van steen. Hij geeft zelf geen licht.'],
     ['De maan weerkaatst het licht van de aarde.', 'Er komt wel wat aardlicht op de maan, maar het meeste licht komt van de zon.'],
     ['De maan gloeit door de hitte van zijn kraters.', 'De kraters zijn gaten van inslagen. Ze gloeien niet.']],
    'De maan is geen lichtbron. We zien de helft die door de zon wordt beschenen, voor zover die naar de aarde is gekeerd.');
  q('B.10.3', 't', 'nt-b11', 'De bijna volle maan, gefotografeerd vanuit België, 2006.',
    'Hoe lang duurt het van de ene volle maan tot de volgende?',
    'Ongeveer 29,5 dag',
    [['Precies 7 dagen', 'In 7 dagen gaat de maan van nieuwe maan naar eerste kwartier.'],
     ['Ongeveer 365 dagen', 'Zoveel tijd heeft de aarde nodig voor een rondje om de zon.'],
     ['Ongeveer 1 dag', 'In 1 dag draait de aarde om haar as. De maanfasen veranderen veel langzamer.']],
    'De maan doet ongeveer 29,5 dag over alle fasen: van nieuwe maan via volle maan weer naar nieuwe maan.');

  // ===== Noorderlicht =====
  q('B.10.2', 't', 'nt-b12', 'Noorderlicht boven Alaska, januari 2005.',
    'Waarom zie je noorderlicht vooral dicht bij de noordpool?',
    'Het magneetveld van de aarde stuurt zonnedeeltjes naar de polen.',
    [['Bij de polen weerkaatst het ijs het licht van de zon tegen de lucht.', 'Noorderlicht is er ook boven land zonder ijs. Het ontstaat hoog in de lucht.'],
     ['Bij de polen staat de maan dichter bij de aarde dan elders.', 'De afstand tot de maan is overal op aarde ongeveer gelijk.'],
     ['Bij de polen is de lucht warmer, waardoor ze gaat gloeien.', 'Bij de polen is het juist koud. Het gloeien komt door botsende deeltjes.']],
    'De zon stoot geladen deeltjes uit. Het magneetveld van de aarde stuurt ze naar de polen. Daar botsen ze met de lucht, die dan oplicht.');

  // ===== Stapelwolken =====
  q('B.10.1', 'b', 'nt-b13', 'Stapelwolken (cumulus) bij mooi weer.',
    'Waaruit bestaan deze wolken?',
    'Kleine waterdruppeltjes',
    [['Waterdamp', 'Waterdamp is een gas en onzichtbaar. Een wolk zie je omdat de damp al druppeltjes is geworden.'],
     ['Rook en stof', 'Stofjes helpen druppels te vormen, maar de wolk zelf is vooral water.'],
     ['Grote, zware regendruppels', 'Grote druppels vallen naar beneden als regen. Wolkendruppels zijn piepklein.']],
    'Warme lucht stijgt op en koelt af. De waterdamp condenseert tot heel veel piepkleine druppeltjes. Die zie je als wolk.');

  // Tweelingen met een vraag zonder beeld: komen nooit samen in één toets (zie TWEELING in tt-natuur-en-techniek.js).
  const TW_BEELD = [['Wat staat er tijdens een zonsverduistering tussen de zon en de aarde?', 'Wanneer is er een zonsverduistering?']];
  TW_BEELD.forEach(([b, o], k) => {
    const oud = T.vragen.find(q => q.v === o), tw = (oud && oud.tw) || 'twb' + (k + 1);
    if (oud) oud.tw = tw;
    V.filter(q => q.v === b).forEach(q => { q.tw = tw; });
  });

  // Bestaande vragen krijgen een echte afbeelding erbij. Hun tekstbron of context blijft staan.
  // De vraag wordt gezocht op de precieze vraagtekst; staat die er niet (meer), dan meldt de controle dat (T.beeldMis).
  T.beeldMis = T.beeldMis || [];
  const bij = (v, id, bijschrift) => {
    const t = T.vragen.find(x => x.v === v && !x.beeld);
    if (!t || !B[id]) { T.beeldMis.push(v + ' (' + id + ')'); return; }
    t.beeld = Object.assign({ id, bijschrift }, B[id]);
  };
  bij('Waarom hebben bloemen die door insecten worden bestoven vaak felle kleuren en nectar?', 'nt-b07', 'Een honingbij op een bloem.');
  bij('Wat is bestuiving bij planten?', 'nt-b07', 'Een honingbij op een bloem.');
  bij('Wat is het verschil tussen een ster en een planeet?', 'nt-b06', 'De planeet Saturnus, gefotografeerd door de ruimtesonde Cassini, 2008.');
  bij('Wat zorgt ervoor dat de planeten om de zon blijven draaien?', 'nt-b06', 'De planeet Saturnus, gefotografeerd door de ruimtesonde Cassini, 2008.');
  bij('Waarom kiezen fabrikanten voor aluminium?', 'nt-b09', 'Een verroeste ijzeren ketting.');
  bij('Hoe ontstaat deze regenboog?', 'nt-b02', 'Een dubbele regenboog in Alaska.');
  bij('Wanneer is er een zonsverduistering?', 'nt-b01', 'Een totale zonsverduistering in Frankrijk, 11 augustus 1999.');
  bij('Wat gebeurt er als je stroom laat lopen door een draad die om een ijzeren spijker is gewikkeld?', 'nt-b08', 'IJzervijlsel rond een staafmagneet, uit een natuurkundeboek van 1913.');
  bij('Hoe is een ijsbeer aangepast aan de kou?', 'nt-b14', 'Een ijsbeer in Alaska.');
  bij('Waarom heeft een cactus stekels in plaats van gewone bladeren?', 'nt-b15', 'Cactussen in de woestijn van Mexico.');
  bij('Waarom trekken zwaluwen in het najaar naar Afrika?', 'nt-b16', 'Een boerenzwaluw.');
  bij('Waarom houdt een egel een winterslaap?', 'nt-b17', 'Een egel.');
  bij('Waarom is een spin geen insect?', 'nt-b18', 'Een kruisspin.');
  bij('Waar vindt de fotosynthese plaats in een plantencel?', 'nt-b19', 'Plantencellen van een mos, sterk vergroot door een microscoop.');
  bij('Hoe ontstaan nieuwe soorten volgens de evolutietheorie?', 'nt-b20', 'Vinken van de Galapagoseilanden, getekend voor Charles Darwin.');
  bij('Wat bedoelde Darwin met natuurlijke selectie?', 'nt-b20', 'Vinken van de Galapagoseilanden, getekend voor Charles Darwin.');
  bij('Wat zegt de warme gloeilamp over de energie?', 'nt-b21', 'Een brandende gloeilamp.');
  bij('Wat doet de thermostaat van een cv-ketel?', 'nt-b22', 'Een thermostaat aan de muur.');
  bij('Wat is het verschil tussen een broodrooster met een tijdknop en een cv-ketel met een thermostaat?', 'nt-b22', 'Een thermostaat aan de muur.');
  bij('Hoe ontstaat een schaduw?', 'nt-b23', 'Schaduwen van mensen op een zonnige dag.');
  bij('Waardoor komt dat?', 'nt-b24', 'Een potlood in een glas water.');
  bij('Waar moet het voorwerp staan om een vergroot beeld te zien?', 'nt-b25', 'Een loep boven een tekst.');
  bij('Wat is geluid?', 'nt-b26', 'Een stemvork.');
  bij('Waarom zakken ze minder diep weg dan met gewone schoenen?', 'nt-b27', 'Sneeuwschoenen.');
  bij('Waarom kiezen ontwerpers voor driehoeken?', 'nt-b28', 'Een stalen spoorbrug in Polen.');
  bij('Waarom zie je in kranen en bruggen veel driehoeken?', 'nt-b28', 'Een stalen spoorbrug in Polen.');
  bij('Waarom wijst een kompasnaald naar het noorden?', 'nt-b29', 'Een kompas.');
  bij('Hoeveel chromosomen zitten er in een menselijke geslachtscel?', 'nt-b31', 'Alle chromosomen uit één lichaamscel van een man, in paren gelegd.');
  bij('Waarom hebben geslachtscellen de helft van het gewone aantal chromosomen?', 'nt-b31', 'Alle chromosomen uit één lichaamscel van een man, in paren gelegd.');
  bij('Waarom hebben de longen heel veel kleine longblaasjes?', 'nt-b32', 'Tekening van longblaasjes.');
  bij('Waarom zien we vanaf de aarde altijd dezelfde kant van de maan?', 'nt-b11', 'De maan, gezien vanaf de aarde.');
  bij('Waardoor zien we de maan steeds anders (schijngestalten)?', 'nt-b11', 'De maan, gezien vanaf de aarde.');
  bij('Bij welke faseovergang komt er warmte vrij?', 'nt-b10', 'Dauwdruppels op een spinnenweb.');
  bij('Hoe ontstaan dag en nacht?', 'nt-b05', 'De aarde, gezien vanuit de ruimte.');
  bij('Hoe ontstaat regen?', 'nt-b13', 'Stapelwolken.');
  bij('Waarom is dat een aanpassing aan de kou?', 'nt-b14', 'Een ijsbeer in Alaska.');
  bij('Een zwembad lijkt minder diep dan het echt is. Wat is de oorzaak?', 'nt-b24', 'Een potlood in een glas water.');
  bij('Wat gebeurt er?', 'nt-b24', 'Een potlood in een glas water.');
  bij('Wat zie je?', 'nt-b25', 'Een loep boven een tekst.');
  bij('Wat gebeurt er met de schaduw op de muur erachter?', 'nt-b23', 'Schaduwen van mensen op een zonnige dag.');
  bij('Wanneer brandt een lampje dat op een batterij is aangesloten?', 'nt-b21', 'Een brandende gloeilamp.');
  bij('Een lamp van 10 W brandt 200 uur. Eén kWh kost €0,30. Wat kost dat?', 'nt-b21', 'Een brandende gloeilamp.');
  bij('Wat voor systeem is dit?', 'nt-b22', 'Een thermostaat aan de muur.');
  bij('Wat is voor hen het belangrijkste signaal om te vertrekken?', 'nt-b16', 'Een boerenzwaluw.');
  bij('Wat heeft een plant nodig voor fotosynthese?', 'nt-b19', 'Plantencellen van een mos, sterk vergroot door een microscoop.');
  bij('Waarom is fotosynthese onmisbaar voor bijna al het leven op aarde?', 'nt-b19', 'Plantencellen van een mos, sterk vergroot door een microscoop.');
  bij('Waarom zijn de wanden van de haarvaten (capillairen) heel dun?', 'nt-b32', 'Tekening van longblaasjes met haarvaten eromheen.');
  bij('Hoeveel chromosomen zitten er na deze celdeling in een zaadcel, en waarom?', 'nt-b31', 'Alle chromosomen uit één lichaamscel van een man, in paren gelegd.');
  bij('Waarom hebben geslachtscellen maar de helft van het aantal chromosomen?', 'nt-b31', 'Alle chromosomen uit één lichaamscel van een man, in paren gelegd.');
  bij('Hoe helpen deze oren de dieren om te overleven in hun omgeving?', 'nt-b33', 'Een woestijnvos (fennek) in Marokko.');
  bij('Welke factor is een biotische factor waaraan een dier zich moet aanpassen?', 'nt-b34', 'Een poolvos in IJsland.');
  bij('Hoe werkt een vaccinatie?', 'nt-b35', 'Een meisje krijgt een vaccinatie.');
  bij('Hoe helpt een vaccinatie je lichaam?', 'nt-b35', 'Een meisje krijgt een vaccinatie.');
  bij('Wat doen antistoffen in je lichaam?', 'nt-b35', 'Een meisje krijgt een vaccinatie.');
  bij('Wat doet een zekering in de groepenkast?', 'nt-b37', 'Een oude groepenkast met zekeringen.');
  bij('Wat gebeurt er waarschijnlijk?', 'nt-b37', 'Een oude groepenkast met zekeringen.');
  bij('Een waterkoker van 2000 W staat elke dag 15 minuten aan. Hoeveel kWh gebruikt hij per week?', 'nt-b38', 'Een elektrische waterkoker.');
  bij('Hoe ver van het draaipunt zit het kind van 40 kg aan de andere kant?', 'nt-b39', 'Wippen in een speeltuin.');
  bij('Waarom zie je in hijskranen en hoogspanningsmasten veel driehoeken?', 'nt-b40', 'Een hoogspanningsmast van stalen balken.');
  bij('Welke verbinding gebruik je bij een deur die open en dicht moet kunnen?', 'nt-b41', 'Een scharnier aan een deur.');
  bij('Wat weet je over de krachten op hem?', 'nt-b42', 'Een parachutist.');
  bij('Waarom hebben plantenwortels veel wortelharen?', 'nt-b43', 'Wortelharen aan het worteltje van een jonge pompoenplant.');
  bij('Welke energievorm zit opgeslagen in een opgewonden veer?', 'nt-b44', 'De opgerolde veer uit een oude wekker.');
  bij('Wat gebeurt er met de bewegingsenergie als een fietser remt?', 'nt-b45', 'De velgrem van een fiets.');
  bij('Wat hoor je?', 'nt-b46', 'De snaren van een gitaar.');
  bij('Waarom zet een stof meestal uit als hij warmer wordt?', 'nt-b47', 'Een smalle naad tussen twee delen van een brug in Oxford.');
  bij('Wat gebeurt er met de moleculen als water verdampt?', 'nt-b48', 'Kokend water in een pan.');
  bij('Waarom leggen kikkers zoveel eitjes?', 'nt-b50', 'Kikkerdril van de bruine kikker.');
  bij('Hoe heet dat?', 'nt-b50', 'Kikkerdril van de bruine kikker.');
  bij('Een walvis is een zoogdier en geen vis. Welk kenmerk laat dat zien?', 'nt-b51', 'Bultruggen onder water.');
  bij('Waarvoor dient dit?', 'nt-b52', 'Een driedoornige stekelbaars.');
  bij('Wat is een ecosysteem?', 'nt-b53', 'Een vos in de sneeuw.');
  bij('Welke energieomzetting vindt plaats in een zonnepaneel?', 'nt-b54', 'Een zonnepark bij Den Helder, 2021.');
  bij('Hoe komt dat?', 'nt-b55', 'Een fietsdynamo tegen de band.');
  bij('Welk gewricht is een kogelgewricht, zodat je naar alle kanten kunt bewegen?', 'nt-b56', 'Het skelet van een mens.');
  bij('Waarom?', 'nt-b57', 'Een koevoet.');
  bij('Wat is het gevolg?', 'nt-b58', 'De ketting en tandwielen van een fiets.');
  bij('Hoe haal je zout uit zeewater?', 'nt-b59', 'Zoutpannen in India.');
  bij('Hoe scheid je zand uit zout water, zodat je daarna ook het zout overhoudt?', 'nt-b59', 'Zoutpannen in India.');
  bij('Hoe is het beeld?', 'nt-b60', 'Een camera obscura op een oude tekening.');
  bij('Hoe ziet dat beeld eruit?', 'nt-b60', 'Een camera obscura op een oude tekening.');
  bij('Over het zonnestelsel worden twee uitspraken gedaan. Uitspraak 1: De maan is een planeet. Uitspraak 2: Mars staat verder van de zon dan de aarde. Welke uitspraak is juist?', 'nt-b61', 'De zon en de planeten, niet op schaal.');
  bij('Hoe lang doet de aarde over één rondje om de zon?', 'nt-b61', 'De zon en de planeten, niet op schaal.');
  bij('Waarom kan een maansverduistering alleen bij volle maan plaatsvinden?', 'nt-b62', 'Een maansverduistering op 31 januari 2018.');
  bij('Wat is de functie van een zintuig?', 'nt-b63', 'Een menselijk oog.');
  bij('Waardoor?', 'nt-b64', 'Piepschuim blijft aan de vacht van een kat plakken.');
  bij('Hoe komt dat?', 'nt-b64', 'Piepschuim blijft aan de vacht van een kat plakken.');
  bij('Waarom zijn pannen zo gemaakt?', 'nt-b65', 'Een koekenpan.');
  bij('Welke voedingsstof levert de pasta vooral?', 'nt-b66', 'Verschillende soorten pasta.');
  bij('Waarom is het belangrijk om genoeg vezels te eten?', 'nt-b67', 'Voedingsmiddelen met veel vezels.');
  bij('Op welk verschil berust deze scheidingsmethode?', 'nt-b68', 'Een centrifuge in een laboratorium.');
  bij('Hoe past dat bij evolutie?', 'nt-b70', 'De schimmel Penicillium. Uit deze schimmel werd het eerste antibioticum gemaakt.');
  bij('Waar ligt het spiegelbeeld van een voorwerp in een vlakke spiegel?', 'nt-b71', 'Een man en zijn spiegelbeeld, 1961.');
  bij('Welk lichtverschijnsel is dat?', 'nt-b72', 'Een pauw bij een plas water.');
  bij('Op welke manier verwarmt de zon de aarde?', 'nt-b74', 'De zon, gefotografeerd met een speciaal filter.');
  bij('Waarom?', 'nt-b75', 'Een kiemende eikel.');
  bij('Waarom staat op de voorkant van een ambulance het woord AMBULANCE in spiegelschrift?', 'nt-b76', 'Een ambulance in Eindhoven, 2016.');
  bij('Welke energiebron is niet duurzaam?', 'nt-b04', 'Windturbines in de Noordzee, op de Thorntonbank voor de Belgische kust.');
  bij('Over licht en geluid worden twee uitspraken gedaan. Uitspraak 1: Licht gaat veel sneller dan geluid. Uitspraak 2: Geluid kan zich ook voortplanten in een ruimte zonder lucht (vacuüm). Welke uitspraak is juist?', 'nt-b03', 'Bliksem boven Oradea, Roemenië, 2005.');
  bij('Welke stof is een mengsel?', 'nt-b59', 'Zoutpannen in India.');
  bij('Over faseovergangen worden twee uitspraken gedaan. Uitspraak 1: Bij verdampen gaat een stof van vloeibaar naar gas. Uitspraak 2: Bij smelten komt er warmte vrij. Welke uitspraak is juist?', 'nt-b48', 'Kokend water in een pan.');
  bij('Hoeveel elektrische energie gebruikt hij?', 'nt-b38', 'Een elektrische waterkoker.');
  bij('Je sluit twee dezelfde lampjes eerst in serie en daarna parallel aan op dezelfde batterij. Wanneer branden ze het felst?', 'nt-b21', 'Een brandende gloeilamp.');
  bij('Hoeveel rondjes draait het grote?', 'nt-b58', 'De ketting en tandwielen van een fiets.');
  bij('Waarom past die bouw bij hun functie?', 'nt-b32', 'Tekening van longblaasjes.');
  bij('Hoe heet dit?', 'nt-b65', 'Een koekenpan.');
  bij('Wat verstaan we in de biologie onder een soort?', 'nt-b20', 'Vinken van de Galapagoseilanden, getekend voor Charles Darwin.');
  bij('Hoe beweegt een spier een bot?', 'nt-b56', 'Het skelet van een mens.');
  bij('Waarom heeft een pan een metalen bodem en een handvat van kunststof?', 'nt-b48', 'Een pan op een kookplaat.');
  bij('Waarom is de handgreep van een steelpan vaak van kunststof en niet van metaal?', 'nt-b48', 'Een pan op een kookplaat.');
  bij('Hoe zorgen zoogdieren voor hun jongen na de geboorte?', 'nt-b51', 'Bultruggen in zee.');
  bij('Waarom groeien varens en mossen vooral op vochtige plekken?', 'nt-b19', 'Cellen van een mosblaadje onder de microscoop.');
  bij('Waar op aarde is het dan winter?', 'nt-b74', 'De zon.');
  bij('Waarom werken spieren altijd in paren, zoals de biceps en de triceps?', 'nt-b56', 'Het skelet van een mens.');
  bij('Wat doen de biceps en de triceps dan?', 'nt-b56', 'Het skelet van een mens.');
  bij('Zet de weg van zuurstof in je lichaam in de goede volgorde.', 'nt-b32', 'Een longblaasje met een bloedvaatje.');
  bij('Hoe ver is je spiegelbeeld van je af?', 'nt-b71', 'Een man voor een spiegel.');
  bij('Hoe snel wordt de afstand tussen jou en je spiegelbeeld kleiner?', 'nt-b71', 'Een man voor een spiegel.');
  bij('Welke verbinding past daar het best bij?', 'nt-b41', 'Een scharnier aan een deur.');
  bij('Welke verbinding kies je?', 'nt-b41', 'Een scharnier aan een deur.');
  // BIJ_HIER

  T.vragen.push(...V);
})();
