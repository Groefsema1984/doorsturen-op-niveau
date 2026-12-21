/* Pabo op Niveau: geschiedenisvragen bij een ECHTE afbeelding (kunstwerk, foto, prent, affiche), zoals in de toelatingstoets.
   Laden NA tt-geschiedenis.js en VÓÓR tt-geschiedenis-fu.js. De vragen komen achteraan in de vragenbank (nummers van oude vragen blijven gelijk).
   Afbeelding: pabo/beeld/<id>.jpg. Bij elke afbeelding staan maker, jaar en licentie (bron), zichtbaar onder het beeld.
   Alleen afbeeldingen die vrij te gebruiken zijn (publiek domein, CC0, CC BY of CC BY-SA, via Wikimedia Commons). Geen AI-beelden bij geschiedenis.
   fu: uitleg per foute keuze. Het eerste antwoord is het goede (de motor schudt de volgorde). */
(function () {
  'use strict';
  const T = window.TT; if (!T) return;
  const WC = ', via Wikimedia Commons';
  const B = {
    'gs-b01': { alt: 'Schilderij van een keizer met kroon, zwaard en rijksappel, in een goudkleurig gewaad.', bron: 'Albrecht Dürer, Keizer Karel de Grote, 1511-1513. Publiek domein' + WC },
    'gs-b02': { alt: 'Foto van een voetafdruk in grijs stof op de maan.', bron: 'NASA, Buzz Aldrin, 21 juli 1969. Publiek domein' + WC },
    'gs-b03': { alt: 'Deel van een geborduurd wandkleed: mannen wijzen naar een ster met een staart aan de hemel.', bron: 'Tapijt van Bayeux, rond 1070, foto Myrabella. Publiek domein' + WC },
    'gs-b04': { alt: 'Zwart-witte prent: een man op een ladder slaat met een hamer een heiligenbeeld in een kerk kapot, onder hem een menigte.', bron: 'Prent uit 1882, maker onbekend. Publiek domein' + WC },
    'gs-b05': { alt: 'Middeleeuwse tekening: mensen dragen veel doodskisten en begraven ze.', bron: 'Kroniek van Gilles Li Muisis, Doornik, rond 1350. Publiek domein' + WC },
    'gs-b06': { alt: 'Schilderij: een vrouw met een rood-wit-blauwe vlag leidt gewapende burgers over een barricade met gesneuvelden.', bron: 'Eugène Delacroix, De vrijheid leidt het volk, 1830. Publiek domein' + WC },
    'gs-b07': { alt: 'Foto van een groot oud boek dat openligt in een vitrine, met twee kolommen gedrukte tekst.', bron: 'Gutenbergbijbel, New York Public Library, foto Kevin Eng, 2009. CC BY-SA 2.0' + WC },
    'gs-b08': { alt: 'Foto van een lange rij grote zwerfkeien in een bos: een hunebed.', bron: 'Hunebed D27 in Borger, foto Minko Soomers, 2021. CC0' + WC },
    'gs-b09': { alt: 'Groot schilderij van een groep gewapende mannen met speren, musketten en een vaandel, in donker en licht.', bron: 'Rembrandt van Rijn, 1642, Rijksmuseum Amsterdam. Publiek domein' + WC },
    'gs-b10': { alt: 'Rotstekening van stieren en paarden op de wand van een grot.', bron: 'Grot van Lascaux, Frankrijk, foto 2006. Publiek domein' + WC },
    'gs-b11': { alt: 'Portret van een koning in een lange mantel met hermelijn en lelies, met een scepter, kroon en troon.', bron: 'Hyacinthe Rigaud, Lodewijk XIV, 1701. Publiek domein' + WC },
    'gs-b12': { alt: 'Portret van een man met een zwarte baret en een zwart gewaad.', bron: 'Lucas Cranach de Oude, 1529. Publiek domein' + WC },
    'gs-b13': { alt: 'Foto van een stenen brug met drie rijen bogen boven een rivier.', bron: 'Pont du Gard, Frankrijk, foto Benh Lieu Song, 2014. CC BY-SA 3.0' + WC },
    'gs-b14': { alt: 'Tekening van een grote burcht met torens, rook en een menigte met geweren en kanonnen ervoor.', bron: 'Jean-Pierre Houël, 1789. Publiek domein' + WC },
    'gs-b15': { alt: 'Bouwtekening van een schip van boven en van opzij, vol liggende mensen die dicht naast elkaar zijn getekend.', bron: 'Prent van tegenstanders van de slavenhandel, Londen, rond 1789. Publiek domein' + WC },
    'gs-b16': { alt: 'Marmeren beeld van een man in een harnas die zijn arm opheft.', bron: 'Augustus van Prima Porta, Vaticaanse Musea, foto Till Niermann. Publiek domein' + WC },
    'gs-b17': { alt: 'Foto van een grote tempel met zuilen op een rotsachtige heuvel.', bron: 'Foto Steve Swayne, 1978. CC BY 2.0' + WC },
    'gs-b18': { alt: 'Schilderij van een stad aan het water, met kerktorens, poorten en grote wolken.', bron: 'Johannes Vermeer, 1660-1661, Mauritshuis Den Haag. Publiek domein' + WC },
    'gs-b19': { alt: 'Foto van een lange betonnen muur vol kleurige schilderingen. Aan de andere kant ligt een kale strook grond met soldaten en een tweede muur.', bron: 'Thierry Noir, 1986. CC BY-SA 3.0' + WC },
    'gs-b20': { alt: 'Geschilderd portret van een man met baard, een zwarte muts en een brede witte plooikraag.', bron: 'Adriaen Thomasz. Key, rond 1579, Rijksmuseum Amsterdam. Publiek domein' + WC },
    'gs-b21': { alt: 'Bruine foto in een rond kader van een vrouw met krullend haar in een donkere jurk met een hoge kraag.', bron: 'Max Büttinghausen, tussen 1895 en 1905. Publiek domein' + WC },
    'gs-b22': { alt: 'Technische tekening van een grote machine met een ketel, een zuiger, stangen en een zwaar vliegwiel.', bron: 'John Robison, naar James Watt, 1822. Publiek domein' + WC },
    'gs-b23': { alt: 'Zwart-witfoto: een man in een wit pak en met een zwarte muts leest voor van een papier. Om hem heen staan veel mensen.', bron: 'Frans Mendur, 17 augustus 1945. Publiek domein' + WC },
    'gs-b24': { alt: 'Zwart-witte luchtfoto van een overstroomd gebied: huizen en boerderijen staan tot aan het dak in het water.', bron: 'Foto Agency for International Development, 1953. Publiek domein' + WC },
    'gs-b25': { alt: 'Geschilderd portret van een man in een zwart pak, zittend in een rode stoel.', bron: 'Johan Heinrich Neuman, 19e eeuw. Publiek domein' + WC },
    'gs-b26': { alt: 'Deel van een oude, lange kaart met wegen als rode lijnen, rivieren, plaatsnamen in het Latijn en kleine gebouwtjes.', bron: 'Tabula Peutingeriana, kopie uit de middeleeuwen van een Romeinse wegenkaart, uitgave Konrad Miller 1887. Publiek domein' + WC },
    'gs-b27': { alt: 'Geschilderd portret van een man met een grote zwarte hoed en een gouden ketting.', bron: 'Naar Rogier van der Weyden, rond 1450. Publiek domein' + WC },
    'gs-b28': { alt: 'Ovale penning: een geknielde zwarte man in ketenen heft zijn handen op. Eromheen staat een tekst in het Engels.', bron: 'Josiah Wedgwood, rond 1786, Museum of Fine Arts Boston. CC0' + WC },
    'gs-b29': { alt: 'Gravure van een man, van opzij gezien, in een mantel.', bron: 'Onbekende maker, 18e eeuw. Publiek domein' + WC },
    'gs-b30': { alt: 'Bruine foto van een man met een snor en golvend haar, in een jas met een strik.', bron: 'Onbekende fotograaf, 1864. Publiek domein' + WC },
    'gs-b31': { alt: 'Zwart-witfoto van een straat vol mensen tussen hoge gebouwen.', bron: 'Amerikaanse overheid, 29 oktober 1929. Publiek domein' + WC },
    'gs-b32': { alt: 'Oude foto: een plein met kale bomen en in de verte een grote groep mensen. Eronder staat met de hand: Raamplein Amsterdam 25 Februari 1941.', bron: 'Keimpe Sikkema, 25 februari 1941. Publiek domein' + WC },
    'gs-b33': { alt: 'Zwart-witfoto van een juichende menigte rond een soldaat.', bron: 'Alexander Mackenzie Stirton, Canadees ministerie van Defensie, 1945. Publiek domein' + WC },
    'gs-b34': { alt: 'Groot marmeren hoofd en andere stukken van een reuzenbeeld, op de binnenplaats van een museum.', bron: 'Yair Haklai, 2009, Musei Capitolini Rome. CC BY-SA 4.0' + WC },
    'gs-b35': { alt: 'Foto van een open plek met resten van stenen muren tussen bomen.', bron: 'George E. Koronaios, 2020. CC0' + WC },
    'gs-b36': { alt: 'Foto van een klein houten zeilschip met driehoekige zeilen met een rood kruis.', bron: 'Lopo Pizarro, 2006. CC BY-SA 3.0' + WC },
    'gs-b37': { alt: 'Gekleurde prent: in een kerk zet een paus een kroon op het hoofd van een geknielde man in een rode mantel.', bron: 'Charles Rochussen, schoolplaat uit 1878-1880, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b38': { alt: 'Tekening: een man in een net pak, met om hem heen blije kinderen en een vrouw.', bron: 'Prent uit 1874, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b39': { alt: 'Bruine foto van een groep soldaten met geweren en kanonnen, op een open plek bij een bos.', bron: 'Onbekende fotograaf, rond 1880. Publiek domein' + WC },
    'gs-b40': { alt: 'Foto van de weg over een lange stormvloedkering in zee, met lantaarns en windmolens.', bron: 'W. Bulach, 2017. CC BY-SA 4.0' + WC },
    'gs-b41': { alt: 'Kaart van Noord-Europa met steden als stippen en handelsroutes als lijnen over de Noordzee en de Oostzee.', bron: 'Doc Brown, 2008. CC BY-SA 3.0' + WC },
    'gs-b42': { alt: 'Zwart-witfoto van een man in uniform, met een zwarte muts met een adelaar erop.', bron: 'Onbekende fotograaf, tussen 1937 en 1940. Publiek domein' + WC },
    'gs-b43': { alt: 'Zwart-witfoto van een vergadering: een man wijst op grote luchtfoto’s op een standaard.', bron: 'Amerikaanse overheid, 25 oktober 1962. Publiek domein' + WC },
    'gs-b44': { alt: 'Prent: in een grote kerk slaan en trekken mannen beelden en altaren kapot, op de grond liggen brokstukken.', bron: 'Frans Hogenberg, 1566. Publiek domein' + WC },
    'gs-b45': { alt: 'Foto van een oud handgeschreven document in sierlijk schrift.', bron: 'Nationaal Archief, Den Haag, 1648. Publiek domein' + WC },
    'gs-b46': { alt: 'Schilderij van een groot zeilschip met drie masten en een vlag, met op de achtergrond een stad aan het water.', bron: 'Lorenzo a Castro, vóór 1686. Publiek domein' + WC },
    'gs-b47': { alt: 'Foto van een oud handgeschreven document in sierlijk schrift, met handtekeningen onderaan.', bron: 'VOC, 1606. Publiek domein' + WC },
    'gs-b48': { alt: 'Geschilderd portret van een man in een harnas, staand naast een tafel met een helm.', bron: 'Onbekende maker, rond 1613-1620, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b49': { alt: 'Kaart van de Atlantische Oceaan met pijlen tussen Europa, Afrika en Amerika.', bron: 'Khobbyyyy, 2025. CC0' + WC },
    'gs-b50': { alt: 'Zwart-witfoto van een man met een lange baard.', bron: 'Onbekende fotograaf, rond 1875. Publiek domein' + WC },
    'gs-b51': { alt: 'Zwart-witfoto van een lange tafel met mannen in pakken die papieren tekenen, met veel mensen eromheen.', bron: 'Bundesarchiv, 25 maart 1957. CC BY-SA 3.0 de' + WC },
    'gs-b52': { alt: 'Schilderij van twee mannen in een kamer met een globe en een kaart op tafel.', bron: 'Christoffel Bisschop, 1863. Publiek domein' + WC },
    'gs-b53': { alt: 'Foto van de voorkant van een gedrukt document in het Engels.', bron: 'Verdrag van Versailles, Engelse tekst, 1919. Publiek domein' + WC },
    'gs-b54': { alt: 'Luchtfoto van de resten van een oude stad met rechte straten, met een grote berg op de achtergrond.', bron: 'Carsten Steger. CC BY-SA 4.0' + WC },
    'gs-b55': { alt: 'Foto van een oudere man met een bril, zittend aan een bureau.', bron: 'Europese Commissie, 1958. CC BY 4.0' + WC },
    'gs-b56': { alt: 'Foto van een rij gladde, spitse stenen werktuigen in een museumvitrine.', bron: 'Silar, 2019. CC BY-SA 4.0' + WC },
    'gs-b57': { alt: 'Gravure van een geestelijke met een mijter en een staf, die een kerkgebouw in zijn hand houdt.', bron: 'Prent uit 1630-1677, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b58': { alt: 'Prent van bezoekers aan het hof van een vorst, met veel mensen om hen heen.', bron: 'Prent uit een reisverhaal, Leipzig, 1748. Publiek domein' + WC },
    'gs-b59': { alt: 'Zwart-witfoto van twee mannen in pak die samen een grote vlag met een ster vasthouden.', bron: 'Bert Verhoeff, Anefo, 24 november 1975. CC BY-SA 4.0' + WC },
    'gs-b60': { alt: 'Foto van een arbeider die een schuine snee maakt in de bast van een boom, waaruit wit sap loopt.', bron: 'Tropenmuseum. CC BY-SA 3.0' + WC },
    'gs-b61': { alt: 'Schilderij van vijf mannen in zwarte kleding met witte kragen rond een tafel, en een knecht.', bron: 'Frans Hals, 1664. Publiek domein' + WC },
    'gs-b62': { alt: 'Gekleurde prent van een grote zaal vol mannen in zwarte kleding en hoeden, met vaandels aan het plafond.', bron: 'Schoolplaat uit 1878-1880, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b63': { alt: 'Gekleurde prent: een groep edelen in een paleiszaal biedt een vrouw op een troon een document aan.', bron: 'Schoolplaat uit 1878-1880, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b64': { alt: 'Gekleurde prent van een graaf met edelen en burgers buiten onder bomen.', bron: 'Schoolplaat uit 1878-1880, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b65': { alt: 'Gedenkplaat met vlaggen en de woorden Vryheid, Gelykheid en Broederschap.', bron: 'Prent uit 1795, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b66': { alt: 'Zwart-witfoto van een groep vrouwen met hoeden op een stoep, met borden in hun handen.', bron: 'Onbekende fotograaf, februari 1914. Publiek domein' + WC },
    'gs-b67': { alt: 'Bronzen plaquette met het hoofd van een oudere man met een bril en de tekst: Vader der Ouden van Dagen.', bron: 'Plaquette, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b68': { alt: 'Middeleeuwse miniatuur: boeren ploegen en snoeien op akkers voor een groot kasteel.', bron: 'Gebroeders Van Limburg, Très Riches Heures, 1412-1416. Publiek domein' + WC },
    'gs-b69': { alt: 'Middeleeuwse miniatuur: een boer zaait en een ander eggt een akker, met een kasteel aan de overkant van een rivier.', bron: 'Gebroeders Van Limburg, Très Riches Heures, 1412-1416. Publiek domein' + WC },
    'gs-b70': { alt: 'Zwart-witfoto van een grote menigte ’s avonds voor een gebouw met verlichte ramen.', bron: 'Bundesarchiv, Berlijn, januari 1933. CC BY-SA 3.0 de' + WC },
    'gs-b71': { alt: 'Geschilderd portret van een man met lang donker haar en een witte bef, in zwarte kleding.', bron: 'Naar Jan de Baen, 17e eeuw, Rijksmuseum Amsterdam. Publiek domein' + WC },
    'gs-b72': { alt: 'Prent van een man in pak die kinderen in werkkleding de hand geeft, met een vrouw ernaast.', bron: 'Prent uit 1874, Rijksmuseum Amsterdam. CC0' + WC },
    'gs-b73': { alt: 'Oude foto van een werkplaats vol weefgetouwen, met een arbeider aan het werk.', bron: 'Onbekende fotograaf, rond 1900. Publiek domein' + WC },
    'gs-b75': { alt: 'Zwart-witfoto van een groep mensen rond een vlaggenmast waaraan een vlag wordt gehesen.', bron: 'Frans Mendur, 17 augustus 1945. Publiek domein' + WC },
    'gs-b76': { alt: 'Foto van een houten zeilschip met één mast en een groot, gestreept vierkant zeil.', bron: 'VollwertBIT, 2007. CC BY-SA 2.5' + WC },
    'gs-b77': { alt: 'Geschilderd portret van een man van opzij, met een gele doek over zijn schouder, in een ronde lijst.', bron: 'Onbekende maker, tweede helft 18e eeuw. Publiek domein' + WC }
  };
  const V = [];
  // q(ld, niv, beeld-id, bijschrift, vraag, goed, [fout, uitleg bij die fout] x3, uitleg, extra)
  const q = (ld, niv, id, bijschrift, v, goed, fouten, uitleg, extra) => {
    const fu = {}; fouten.forEach(([f, u]) => { fu[f] = u; });
    V.push(Object.assign({ soort: 'mc', ld, niv, v, goed, opties: [goed, ...fouten.map(f => f[0])], uitleg, fu, beeld: Object.assign({ id, bijschrift }, B[id]) }, extra || {}));
  };

  // ===== A. Vaardigheden =====
  q('A.1', 't', 'gs-b01', 'Albrecht Dürer schilderde dit portret van Karel de Grote rond 1512.',
    'Is dit schilderij een betrouwbare bron om te weten hoe Karel de Grote eruitzag?',
    'Nee, want Dürer leefde 700 jaar na Karel.',
    [['Ja, want Dürer was een bekende en goede schilder.', 'Ook een goede schilder kan niet weten hoe iemand eruitzag die 700 jaar eerder leefde.'],
     ['Ja, want een schilderij laat altijd precies zien wat er was.', 'Een schilder kiest zelf wat hij laat zien. Dürer had Karel nooit gezien.'],
     ['Nee, want schilderijen zijn nooit bruikbaar als bron.', 'Schilderijen kunnen wel bruikbaar zijn, bijvoorbeeld voor wat mensen in de tijd van de maker dachten.']],
    'Karel de Grote stierf in 814. Dürer had hem dus nooit gezien. Het schilderij laat vooral zien hoe men rond 1500 over Karel dacht.');
  q('A.1', 't', 'gs-b04', 'Een prent over de Beeldenstorm van 1566. De prent werd gemaakt in 1882.',
    'Wat voor bron is deze prent voor de Beeldenstorm?',
    'Een secundaire bron, want hij is veel later gemaakt.',
    [['Een primaire bron, want hij laat de Beeldenstorm zelf zien.', 'Een bron is primair als hij uit de tijd zelf komt. Deze prent is ruim 300 jaar later gemaakt.'],
     ['Een primaire bron, want het is een afbeelding en geen tekst.', 'Of een bron primair is, bepaal je niet met tekst of beeld, maar met wanneer hij gemaakt is.'],
     ['Een secundaire bron, want er staan geen jaartallen op.', 'Het gaat om wanneer de prent gemaakt is, niet om jaartallen op de prent.']],
    'De Beeldenstorm was in 1566. Deze prent is van 1882. Hij is dus gemaakt door iemand die er niet bij was: een secundaire bron.');
  q('A.3', 't', 'gs-b03', 'Een stuk van het Tapijt van Bayeux. Het tapijt laat de verovering van Engeland door Willem de Veroveraar in 1066 zien.',
    'In welk tijdvak valt de verovering van Engeland in 1066?',
    'Tijd van steden en staten',
    [['Tijd van monniken en ridders', 'Die tijd loopt van 500 tot 1000. Het jaar 1066 valt erna.'],
     ['Tijd van ontdekkers en hervormers', 'Die tijd begint pas in 1500.'],
     ['Tijd van Grieken en Romeinen', 'Die tijd eindigt rond het jaar 500.']],
    'De tijd van steden en staten loopt van 1000 tot 1500. Het jaar 1066 valt daarin.');
  q('A.4', 'v', 'gs-b07', 'Een van de eerste boeken die met losse letters is gedrukt, rond 1455.',
    'Wat was een gevolg van deze uitvinding voor de Reformatie in de 16e eeuw?',
    'De ideeën van Luther werden snel en goedkoop verspreid.',
    [['Monniken gingen meer boeken met de hand overschrijven.', 'Door het drukken hoefden boeken juist minder met de hand te worden overgeschreven.'],
     ['De paus kon alle boeken in Europa laten verbieden.', 'De paus probeerde dat wel, maar gedrukte teksten waren niet meer tegen te houden.'],
     ['Alleen rijke edelen konden nog boeken kopen.', 'Gedrukte boeken en pamfletten werden juist goedkoper en voor meer mensen te koop.']],
    'Met de boekdrukkunst kon je snel veel kopieën maken. Luthers geschriften en pamfletten gingen zo in korte tijd door heel Europa.');

  // ===== B.1 Jagers en boeren =====
  q('B.1.1', 'b', 'gs-b10', 'Rotstekeningen in een grot in Frankrijk, ongeveer 17.000 jaar oud.',
    'Wie maakten deze rotstekeningen?',
    'Jagers-verzamelaars',
    [['De eerste boeren', 'De eerste boeren kwamen pas veel later, rond 5000 v.C. in onze streken.'],
     ['Romeinse soldaten', 'De Romeinen leefden pas zo’n 2000 jaar geleden.'],
     ['Monniken in een klooster', 'Kloosters zijn er pas sinds het christendom, veel later.']],
    'Zo’n 17.000 jaar geleden leefden mensen nog van jagen en verzamelen. Ze tekenden de dieren waar ze op jaagden.');
  q('B.1.2', 't', 'gs-b08', 'Een hunebed in Borger (Drenthe), gebouwd met grote zwerfkeien.',
    'Wie bouwden de hunebedden in Drenthe?',
    'De eerste boeren, die op een vaste plek woonden',
    [['Jagers-verzamelaars, die steeds verder trokken', 'Wie steeds verder trekt, bouwt geen grote graven van zware stenen.'],
     ['De Romeinen, als grens van hun rijk', 'De hunebedden zijn ongeveer 3000 jaar ouder dan de Romeinen in ons land.'],
     ['Ridders, als verdediging van hun burcht', 'Hunebedden zijn graven, en ze zijn duizenden jaren ouder dan burchten.']],
    'Hunebedden zijn grafkamers van de eerste boeren, rond 3400 tot 3000 v.C. Boeren woonden op een vaste plek en konden zulke grote graven bouwen.');

  // ===== B.2 Grieken en Romeinen =====
  q('B.2.1', 'b', 'gs-b17', 'Een tempel uit de 5e eeuw voor Christus.',
    'In welke stad staat deze tempel, het Parthenon?',
    'Athene',
    [['Rome', 'In Rome staan Romeinse tempels. Het Parthenon is Grieks.'],
     ['Alexandrië', 'Alexandrië ligt in Egypte. Het Parthenon staat in Griekenland.'],
     ['Constantinopel', 'Constantinopel, nu Istanbul, werd pas veel later een grote stad.']],
    'Het Parthenon staat op de Akropolis in Athene. De Grieken bouwden het voor de godin Athena.');
  q('B.2.1', 't', 'gs-b13', 'Een Romeins bouwwerk in het zuiden van Frankrijk, uit de 1e eeuw na Christus.',
    'Waarvoor diende dit Romeinse bouwwerk, een aquaduct?',
    'Om water naar een stad te brengen',
    [['Om de grens van het rijk te bewaken', 'Daarvoor hadden de Romeinen de limes met forten en wachttorens.'],
     ['Om schepen te laten aanmeren', 'Een aquaduct is een waterleiding, geen haven.'],
     ['Om de goden te eren', 'Daarvoor bouwden de Romeinen tempels.']],
    'Bovenop de bogen liep een goot. Daardoor stroomde water over vele kilometers naar de stad Nîmes.');
  q('B.2.1', 't', 'gs-b16', 'Een beeld van keizer Augustus, die regeerde van 27 v.C. tot 14 n.C.',
    'Welk kenmerk van de Grieks-Romeinse kunst zie je aan dit beeld?',
    'Het menselijk lichaam is levensecht uitgebeeld.',
    [['Het beeld is plat en heeft geen diepte.', 'Het is juist een beeld van alle kanten, met diepte.'],
     ['Het beeld laat een heilige uit de Bijbel zien.', 'Het is een Romeinse keizer, geen heilige.'],
     ['Het beeld is gemaakt van brons dat is beschilderd met goud.', 'Het beeld is van marmer.']],
    'Grieken en Romeinen maakten beelden die op echte mensen leken. Dat idee kwam later terug in de renaissance.');

  // ===== B.3 Monniken en ridders =====
  q('B.3.4', 't', 'gs-b01', 'Karel de Grote, geschilderd door Albrecht Dürer rond 1512.',
    'Hoe bestuurde Karel de Grote zijn grote rijk?',
    'Hij gaf edelen land in leen; zij bestuurden voor hem.',
    [['Hij liet het volk elk jaar een parlement kiezen.', 'Verkiezingen voor een parlement bestonden toen nog niet.'],
     ['Hij liet zijn hele rijk door de paus in Rome besturen.', 'De paus kroonde Karel wel, maar Karel bestuurde zelf, met zijn edelen.'],
     ['Hij betaalde ambtenaren met geld uit belastingen.', 'Er was te weinig geld in omloop. Daarom betaalde hij met land.']],
    'Dat heet het leenstelsel. Een leenman kreeg land en beloofde trouw en hulp in oorlog.');

  // ===== B.4 Steden en staten =====
  q('B.4.1', 't', 'gs-b05', 'Inwoners van Doornik begraven hun doden. Tekening uit een kroniek van rond 1350.',
    'Welke ramp is hier te zien, en hoe verspreidde die zich zo snel?',
    'De pest, die zich via handelsroutes verspreidde',
    [['De Sint-Elisabethsvloed, die vanaf de Noordzee kwam', 'Die overstroming was in 1421, en zij trof vooral Holland en Zeeland.'],
     ['De Spaanse griep, die soldaten meenamen uit de oorlog', 'De Spaanse griep was in 1918, na de Eerste Wereldoorlog.'],
     ['De Beeldenstorm, die van stad naar stad trok', 'De Beeldenstorm was in 1566, en daarbij vielen geen duizenden doden.']],
    'De Zwarte Dood (1347-1351) doodde ongeveer een derde van de Europeanen. Ratten en vlooien reisden mee met handelsschepen en karavanen.');

  // ===== B.5 Ontdekkers en hervormers =====
  q('B.5.2', 'b', 'gs-b12', 'Portret uit 1529, geschilderd door Lucas Cranach.',
    'Deze man protesteerde in 1517 tegen de katholieke kerk. Waartegen vooral?',
    'Tegen de verkoop van aflaten',
    [['Tegen de macht van de Spaanse koning', 'Dat deed Willem van Oranje, later in de 16e eeuw. Dit is Maarten Luther.'],
     ['Tegen de slavenhandel', 'Het verzet tegen de slavenhandel kwam pas in de 18e eeuw op gang.'],
     ['Tegen de boekdrukkunst', 'Luther gebruikte de boekdrukkunst juist om zijn ideeën te verspreiden.']],
    'Dit is Maarten Luther. Hij vond dat je vergeving van zonden niet kon kopen met een aflaat. Daarmee begon de Reformatie.');
  q('B.5.2', 't', 'gs-b04', 'Prent uit 1882 over de Beeldenstorm van 1566.',
    'Waarom vernielden protestanten in 1566 beelden in kerken?',
    'Zij vonden dat heiligenbeelden afleidden van God.',
    [['Zij wilden de beelden verkopen om een oorlog te betalen.', 'Het ging om geloof: de beelden werden kapotgeslagen, niet verkocht.'],
     ['De Spaanse koning had opdracht gegeven tot het vernielen.', 'Filips II was katholiek en strafte de beeldenstormers juist streng.'],
     ['De beelden waren te oud en moesten worden vervangen.', 'De protestanten wilden helemaal geen beelden meer in de kerk.']],
    'Calvinisten vonden het vereren van heiligenbeelden afgoderij. In 1566 sloegen zij in veel kerken de beelden kapot.');

  // ===== B.6 Regenten en vorsten =====
  q('B.6.2', 't', 'gs-b09', 'Een groot groepsportret uit 1642 van Rembrandt, nu bekend als De Nachtwacht.',
    'Wie gaven in de Republiek opdracht voor dit soort grote groepsportretten?',
    'Rijke burgers, zoals schutters',
    [['De koning van de Republiek', 'De Republiek had geen koning. Burgers en regenten hadden de macht.'],
     ['De katholieke kerk, voor in de kerk', 'Na de Reformatie kwamen er in de Republiek bijna geen schilderijen meer in de kerken.'],
     ['De VOC, voor in haar kantoren en schepen', 'Zo’n groot schilderij was bedoeld voor het gebouw van de schutters, niet voor een schip.']],
    'In de Republiek waren rijke burgers de belangrijkste kopers van kunst. Schutters lieten zich samen schilderen voor hun eigen gebouw, de doelen.');
  q('B.6.2', 't', 'gs-b18', 'Een schilderij van Johannes Vermeer, rond 1660.',
    'Wat laat dit schilderij zien over de kunst in de Republiek?',
    'Schilders maakten gewone onderwerpen, zoals een stad, voor burgers.',
    [['Schilders mochten alleen onderwerpen uit de Bijbel schilderen.', 'In de Republiek schilderden kunstenaars juist veel landschappen, steden en het dagelijks leven.'],
     ['Alleen de stadhouder mocht schilderijen kopen.', 'Ook gewone burgers kochten schilderijen. Er waren er miljoenen.'],
     ['Schilderijen waren vooral bedoeld voor kerken en kloosters.', 'Na de Reformatie waren er bijna geen schilderijen meer in de kerken.']],
    'Dit is Gezicht op Delft. Rijke burgers in de Republiek kochten veel schilderijen van hun eigen stad, het landschap en het dagelijks leven.');
  q('B.6.4', 't', 'gs-b11', 'Portret van de Franse koning Lodewijk XIV, geschilderd in 1701.',
    'Welk kenmerk van het absolutisme laat dit portret zien?',
    'De koning laat zien dat alle macht bij hem ligt.',
    [['De koning deelt zijn macht met een gekozen parlement.', 'Lodewijk XIV regeerde juist zonder parlement.'],
     ['De koning laat zien dat hij gehoorzaamt aan de paus.', 'Een absolute vorst stond boven alles en gehoorzaamde niemand op aarde.'],
     ['De koning laat zien dat hij een gewone burger is.', 'Met zijn mantel, kroon en scepter laat hij juist zien dat hij boven iedereen staat.']],
    'Een absolute vorst had alle macht. De dure mantel, de kroon en de scepter moesten dat aan iedereen laten zien.');

  // ===== B.7 Pruiken en revoluties =====
  q('B.7.2', 't', 'gs-b15', 'Een prent van rond 1789 van tegenstanders van de slavenhandel.',
    'Waarom lieten tegenstanders van de slavenhandel deze prent maken?',
    'Om te laten zien hoe wreed de mensen werden vervoerd.',
    [['Om scheepsbouwers te leren hoe ze schepen moesten bouwen.', 'De prent was bedoeld voor het publiek, om mensen tegen de slavenhandel te krijgen.'],
     ['Om reclame te maken voor de handel in mensen.', 'De makers waren juist tegen de slavenhandel.'],
     ['Om te laten zien hoe veilig de reis voor iedereen was.', 'De tekening laat zien dat mensen als vracht werden opgestapeld.']],
    'De prent van het slavenschip Brookes werd overal verspreid. Mensen zagen hoe de gevangenen opeengepakt lagen. Dat hielp de strijd tegen de slavenhandel.');
  q('B.7.4', 'b', 'gs-b14', 'Een aquarel uit 1789 over 14 juli 1789 in Parijs.',
    'Waarom is 14 juli in Frankrijk nog elk jaar een feestdag?',
    'Die dag bestormde het volk de Bastille.',
    [['Die dag werd Napoleon keizer.', 'Napoleon werd pas in 1804 keizer.'],
     ['Die dag won Frankrijk een oorlog van Engeland.', 'Er was die dag geen overwinning op Engeland. Het ging om een opstand in Parijs.'],
     ['Die dag gaf de koning het volk kiesrecht.', 'De koning gaf niets vrijwillig. Het volk kwam in opstand.']],
    'Op 14 juli 1789 bestormden inwoners van Parijs de Bastille. Dat werd het symbool van het begin van de Franse Revolutie.');

  // ===== B.8 Burgers en stoommachines =====
  q('B.8.1', 'v', 'gs-b06', 'Eugène Delacroix schilderde dit in 1830, toen burgers in Parijs in opstand kwamen tegen de koning.',
    'Waarvoor staat de vrouw met de vlag op dit schilderij?',
    'Voor de vrijheid van de burgers',
    [['Voor de koningin van Frankrijk', 'De burgers vochten juist tegen de koning. De vrouw is geen echte persoon.'],
     ['Voor de katholieke kerk', 'Op het schilderij is niets van de kerk te zien. Het gaat om een politieke opstand.'],
     ['Voor de adel, die de opstand leidde', 'Op het schilderij vechten vooral burgers en arbeiders, geen edelen.']],
    'De vrouw is een symbool: de Vrijheid. Ze leidt het volk, met de driekleur van de revolutie van 1789.');

  // ===== B.10 Televisie en computer =====
  q('B.10.2', 't', 'gs-b02', 'Een voetafdruk op de maan, 21 juli 1969.',
    'De maanlanding was ook een overwinning in een wedstrijd. Welke wedstrijd?',
    'De ruimtewedloop tussen de VS en de Sovjet-Unie',
    [['De wapenwedloop tussen Duitsland en Engeland', 'Die wedloop was er vóór de Eerste Wereldoorlog, met oorlogsschepen.'],
     ['De wedloop tussen Europa en China om de eerste raket', 'In de jaren zestig ging de strijd tussen de VS en de Sovjet-Unie.'],
     ['De wedloop tussen Nederland en België om nieuwe techniek', 'Nederland en België speelden geen rol in de ruimtevaart van toen.']],
    'Tijdens de Koude Oorlog wilden de VS en de Sovjet-Unie laten zien wie het sterkst was. De Sovjet-Unie had de eerste satelliet, de VS waren als eerste op de maan.');
  q('B.10.2', 'b', 'gs-b19', 'De Berlijnse Muur, gezien vanuit West-Berlijn, 1986. Aan de oostkant ligt een kale, bewaakte strook.',
    'Waarom bouwde de DDR in 1961 deze muur?',
    'Om te voorkomen dat inwoners naar het Westen vluchtten',
    [['Om West-Berlijn te beschermen tegen een aanval', 'De DDR bouwde de muur. De bewaakte strook ligt aan de oostkant: de muur moest vooral de eigen inwoners tegenhouden.'],
     ['Om de grens tussen Duitsland en Polen te markeren', 'De muur liep dwars door Berlijn, tussen Oost- en West-Berlijn.'],
     ['Om de stad te beschermen tegen overstromingen van de rivier', 'De muur stond midden in de stad en was een grens tussen twee landen, geen dijk.']],
    'Na 1945 vluchtten veel Oost-Duitsers via Berlijn naar het Westen. In 1961 bouwde de DDR de muur om dat te stoppen. In 1989 ging de muur open.');

  // Bestaande vragen krijgen een echte afbeelding erbij. Hun tekstbron of context blijft staan.
  // De vraag wordt gezocht op de precieze vraagtekst; staat die er niet (meer), dan meldt de controle dat (T.beeldMis).
  T.beeldMis = T.beeldMis || [];
  const bij = (v, id, bijschrift) => {
    const t = T.vragen.find(x => x.v === v && !x.beeld);
    if (!t || !B[id]) { T.beeldMis.push(v + ' (' + id + ')'); return; }
    t.beeld = Object.assign({ id, bijschrift }, B[id]);
  };
  bij('Waarom wordt hij de Vader des Vaderlands genoemd?', 'gs-b20', 'Willem van Oranje, geschilderd rond 1579.');
  bij('Over de Opstand worden twee uitspraken gedaan. Uitspraak 1: Willem van Oranje werd in 1584 in Delft vermoord. Uitspraak 2: Het Plakkaat van Verlatinghe werd in 1581 afgekondigd. Welke uitspraak is juist?', 'gs-b20', 'Willem van Oranje, geschilderd rond 1579.');
  bij('Waarvoor zette Aletta Jacobs zich in?', 'gs-b21', 'Aletta Jacobs, gefotografeerd rond 1900.');
  bij('Aletta Jacobs was de eerste vrouw in Nederland die …', 'gs-b21', 'Aletta Jacobs, gefotografeerd rond 1900.');
  bij('Wat was het gevolg van deze actie van Aletta Jacobs?', 'gs-b21', 'Aletta Jacobs, gefotografeerd rond 1900.');
  bij('Wat maakte de stoommachine mogelijk?', 'gs-b22', 'Tekening van een stoommachine van James Watt uit 1782.');
  bij('Wie riep in 1945 de onafhankelijkheid van Indonesië uit?', 'gs-b23', 'Jakarta, 17 augustus 1945: de proclamatie wordt voorgelezen.');
  bij('Hoe reageerde Nederland eerst op deze verklaring?', 'gs-b23', 'Jakarta, 17 augustus 1945: de proclamatie wordt voorgelezen.');
  bij('Over de dekolonisatie van Indonesië worden twee uitspraken gedaan. Uitspraak 1: Indonesië riep in 1945 de onafhankelijkheid uit. Uitspraak 2: Nederland erkende die onafhankelijkheid nog in hetzelfde jaar. Welke uitspraak is juist?', 'gs-b23', 'Jakarta, 17 augustus 1945: de proclamatie wordt voorgelezen.');
  bij('In welke eeuw en in welk decennium viel de watersnoodramp van 1953?', 'gs-b24', 'Een overstroomd dorp in Zeeland, februari 1953.');
  bij('Wat regelde de Grondwet van 1848?', 'gs-b25', 'Thorbecke, die de nieuwe grondwet van 1848 opstelde.');
  bij('Wat veranderde er door de grondwet van 1848?', 'gs-b25', 'Thorbecke, die de nieuwe grondwet van 1848 opstelde.');
  bij('Wat betekent deze regel uit de grondwet van 1848?', 'gs-b25', 'Thorbecke, de staatsman die de grondwet van 1848 opstelde.');
  bij('Wat was de limes?', 'gs-b26', 'Een Romeinse wegenkaart. Op deze uitsnede staat Noviomagi: Nijmegen aan de Rijn.');
  bij('Hoe beïnvloedden de Romeinen de Germanen langs de limes?', 'gs-b26', 'Een Romeinse wegenkaart met Noviomagi (Nijmegen) aan de Rijn.');
  bij('Hoe maakten de Bourgondische hertogen van hun gebieden in de Nederlanden meer één geheel?', 'gs-b27', 'Hertog Filips de Goede van Bourgondië, rond 1450.');
  bij('Wat deden de Bourgondische hertogen om hun gebieden meer tot één staat te maken?', 'gs-b27', 'Hertog Filips de Goede, de vader van Karel de Stoute, rond 1450.');
  bij('Wat is abolitionisme?', 'gs-b28', 'Een penning uit Engeland, rond 1786. De tekst betekent: “Ben ik geen mens en een broeder?”');
  bij('Welk motief speelde mee bij de afschaffing van de slavernij?', 'gs-b28', 'Een penning uit Engeland, rond 1786. De tekst betekent: “Ben ik geen mens en een broeder?”');
  bij('Welke drie zijn dat?', 'gs-b29', 'De Franse schrijver Montesquieu (1689-1755).');
  bij('Welk gevaar ziet de schrijver?', 'gs-b29', 'De Franse schrijver Montesquieu (1689-1755).');
  bij('Wat liet Multatuli zien in zijn boek Max Havelaar uit 1860?', 'gs-b30', 'Eduard Douwes Dekker, die schreef onder de naam Multatuli, in 1864.');
  bij('Waartegen protesteerde Multatuli met dit boek?', 'gs-b30', 'Eduard Douwes Dekker (Multatuli) in 1864.');
  bij('Wat was een gevolg van de wereldcrisis in de jaren dertig?', 'gs-b31', 'Een menigte voor de beurs in New York, oktober 1929.');
  bij('Hoe hielp de crisis van de jaren dertig Hitler aan de macht?', 'gs-b31', 'Een menigte voor de beurs in New York, oktober 1929.');
  bij('Waartegen protesteerden de stakers in Amsterdam in februari 1941?', 'gs-b32', 'Het Raamplein in Amsterdam op 25 februari 1941.');
  bij('Wat was een gevolg van de Februaristaking?', 'gs-b32', 'Het Raamplein in Amsterdam op 25 februari 1941.');
  bij('Wanneer werd Nederland bevrijd?', 'gs-b33', 'Inwoners van Utrecht vieren de komst van Canadese soldaten.');
  bij('Welke keizer gaf de christenen deze vrijheid?', 'gs-b34', 'Hoofd van een reuzenbeeld van een Romeinse keizer, gemaakt in het begin van de 4e eeuw.');
  bij('Wat veranderde er daardoor voor de christenen in het Romeinse Rijk?', 'gs-b34', 'Hoofd van een reuzenbeeld van keizer Constantijn, begin 4e eeuw.');
  bij('Welk idee uit het oude Griekenland gebruiken we nog steeds?', 'gs-b35', 'De Pnyx, een heuvel in Athene. In de 5e eeuw v.C. kwamen hier duizenden burgers bijeen.');
  bij('Welk idee uit de Griekse oudheid herken je in deze bron?', 'gs-b35', 'De Pnyx in Athene, waar de burgers bijeenkwamen om te besluiten.');
  bij('Wat maakte de ontdekkingsreizen technisch mogelijk?', 'gs-b36', 'Een nagebouwde karveel op de Taag bij Lissabon.');
  bij('Waarom konden Europese schepen rond 1500 verder de oceaan op dan eerder?', 'gs-b36', 'Een nagebouwde karveel op de Taag bij Lissabon.');
  bij('Karel de Grote werd in 800 tot keizer gekroond. Bij welk tijdvak en welke periode hoort dat?', 'gs-b37', 'Een schoolplaat uit de 19e eeuw over de kroning van Karel de Grote.');
  bij('Wat regelde dit Kinderwetje?', 'gs-b38', 'Een prent uit 1874 met de tekst “Leve mijnheer Van Houten”.');
  bij('Wat was een gevolg van de grens die deze wet trok?', 'gs-b38', 'Een prent uit 1874 met de tekst “Leve mijnheer Van Houten”.');
  bij('Waarom bracht Nederland rond 1900 met oorlogen, zoals in Atjeh, heel Indonesië onder zijn gezag?', 'gs-b39', 'Soldaten van het Nederlandse leger in Atjeh, rond 1880.');
  bij('Wat was het doel van de Deltawerken die daarna gebouwd werden?', 'gs-b40', 'De Oosterscheldekering, onderdeel van de Deltawerken, klaar in 1986.');
  bij('Wat was de Hanze?', 'gs-b41', 'Kaart van de belangrijkste Hanzesteden en hun handelsroutes.');
  bij('Waarom sloten steden als Kampen, Deventer en Zwolle zich aan bij de Hanze?', 'gs-b41', 'Kaart van de belangrijkste Hanzesteden en hun handelsroutes.');
  bij('Hoe noemen we de beweging van Mussolini?', 'gs-b42', 'Benito Mussolini, rond 1938.');
  bij('Welk kenmerk hadden deze twee regimes gemeen?', 'gs-b42', 'Benito Mussolini, de leider van Italië, rond 1938.');
  bij('Waarom was deze crisis zo gevaarlijk?', 'gs-b43', 'De VS laten in de Verenigde Naties luchtfoto’s van raketbases op Cuba zien, oktober 1962.');
  bij('Welk gevolg van de landbouwrevolutie zie je terug in de hunebedden?', 'gs-b08', 'Een hunebed bij Borger in Drenthe.');
  bij('Wat is een kenmerk van de Grieks-Romeinse cultuur?', 'gs-b17', 'Het Parthenon in Athene, gebouwd in de 5e eeuw v.C.');
  bij('Welke uitspraak past bij het absolutisme?', 'gs-b11', 'Lodewijk XIV, geschilderd in 1701.');
  bij('Wat beschrijft deze bron?', 'gs-b15', 'Een tekening van tegenstanders van de slavenhandel, rond 1789: zo werden mensen in een schip gelegd.');
  bij('Wat is een gevolg, en geen oorzaak, van de Franse Revolutie?', 'gs-b14', 'De bestorming van de Bastille in Parijs, 14 juli 1789.');
  bij('Waar stond de Berlijnse Muur voor?', 'gs-b19', 'De Berlijnse Muur, gezien vanuit West-Berlijn, 1986.');
  bij('In welk jaar viel de Berlijnse Muur?', 'gs-b19', 'De Berlijnse Muur, gezien vanuit West-Berlijn, 1986.');
  bij('Wat gebeurde er tijdens de Beeldenstorm van 1566?', 'gs-b44', 'Prent van Frans Hogenberg uit 1566 over de kerk van Antwerpen.');
  bij('In welk jaar erkende Spanje de Republiek der Zeven Verenigde Nederlanden als onafhankelijke staat?', 'gs-b45', 'Een bladzijde van het verdrag van Münster uit het Nationaal Archief.');
  bij('Waarom werd in 1602 de VOC opgericht?', 'gs-b46', 'Een Oost-Indiëvaarder voor de kust bij Hoorn, 17e eeuw.');
  bij('Hoe kon zo iemand meedelen in de winst van de VOC?', 'gs-b47', 'Een bewijs van inleg in de VOC uit 1606.');
  bij('Hoe kon de VOC in 1602 genoeg geld verzamelen voor zulke tochten?', 'gs-b47', 'Een bewijs van inleg in de VOC uit 1606.');
  bij('Wat was de rol van de stadhouder in de Republiek?', 'gs-b48', 'Maurits van Oranje, stadhouder van 1585 tot 1625.');
  bij('Welke rol had de stadhouder in de Republiek?', 'gs-b48', 'Maurits van Oranje, stadhouder van 1585 tot 1625.');
  bij('Wat was de driehoekshandel?', 'gs-b49', 'Kaart met handelsroutes over de Atlantische Oceaan.');
  bij('Waarom werden tot slaaf gemaakte Afrikanen naar Amerika gebracht?', 'gs-b49', 'Kaart met handelsroutes over de Atlantische Oceaan.');
  bij('Wat is het verband tussen de industriële revolutie en de opkomst van het socialisme?', 'gs-b50', 'Ferdinand Domela Nieuwenhuis, een van de eerste socialisten in Nederland.');
  bij('Waarom streden socialisten en de vrouwenbeweging rond 1900 allebei voor algemeen kiesrecht?', 'gs-b50', 'Ferdinand Domela Nieuwenhuis, socialist, rond 1875.');
  bij('Welk gevolg had dit verdrag voor Nederland?', 'gs-b51', 'In Rome worden de verdragen getekend, 25 maart 1957.');
  bij('Waarom zochten kooplieden uit Holland zo’n noordelijke route?', 'gs-b52', 'Een schilderij uit 1863 van Willem Barentsz en Jacob van Heemskerck die hun reis voorbereiden.');
  bij('Welke van deze is een diepere oorzaak van de Tweede Wereldoorlog, en niet de aanleiding?', 'gs-b53', 'De voorkant van het Verdrag van Versailles uit 1919.');
  bij('Uit welk tijdvak kan deze stad het best komen?', 'gs-b54', 'De resten van Pompeji, een stad die in het jaar 79 onder de as van de Vesuvius verdween.');
  bij('Welk doel had dit plan volgens de bron?', 'gs-b55', 'Robert Schuman, Frans minister van Buitenlandse Zaken.');
  bij('Waarvoor gebruikten mensen in de prehistorie vuursteen vooral?', 'gs-b56', 'Bijlen van vuursteen uit de nieuwe steentijd, rond 3000 v.C.');
  bij('Wat kun je uit deze vondsten afleiden over de mensen die hier woonden?', 'gs-b56', 'Bijlen van vuursteen van de eerste boeren, rond 3000 v.C.');
  bij('Wie was Willibrord?', 'gs-b57', 'Willibrord op een prent uit de 17e eeuw.');
  bij('In welke stad vestigde Willibrord rond 695 zijn bisschopszetel?', 'gs-b57', 'Willibrord op een prent uit de 17e eeuw.');
  bij('Hoe probeerden missionarissen als Willibrord en Bonifatius de Friezen te bekeren?', 'gs-b57', 'Willibrord op een prent uit de 17e eeuw.');
  bij('Wat was daarom een belangrijke reden voor Portugal en Spanje om ontdekkingsreizen te maken?', 'gs-b58', 'Een prent uit 1748: Vasco da Gama bij de vorst van Calicut in India, in 1498.');
  bij('Waarom zochten de Portugezen in de 15e eeuw een zeeroute naar Azië?', 'gs-b58', 'Een prent uit 1748: Vasco da Gama bij de vorst van Calicut in India, in 1498.');
  bij('Wanneer werd Suriname onafhankelijk?', 'gs-b59', 'Surinaamse politici met de nieuwe vlag van hun land.');
  bij('Waarom waren koloniën belangrijk voor industriële landen?', 'gs-b60', 'Een rubberboom wordt afgetapt op een plantage in Indonesië.');
  bij('Wie bestuurden de steden in de Republiek?', 'gs-b61', 'Frans Hals schilderde deze bestuurders van een armenhuis in Haarlem in 1664.');
  bij('Wie hadden in de steden van de Republiek de macht?', 'gs-b61', 'Frans Hals schilderde deze bestuurders van een armenhuis in Haarlem in 1664.');
  bij('Waarin was de Republiek in de 17e eeuw anders dan de meeste andere Europese landen?', 'gs-b62', 'De Grote Zaal op het Binnenhof in Den Haag tijdens de grote vergadering van 1651.');
  bij('Welk kenmerk van de Republiek zie je in deze bron?', 'gs-b62', 'Een vergadering van afgevaardigden van de gewesten in Den Haag, 1651.');
  bij('Waarom kwamen de Nederlanden in opstand tegen Filips II?', 'gs-b63', 'Edelen bieden in 1566 een smeekschrift aan landvoogdes Margaretha van Parma aan.');
  bij('Welke zin beschrijft een oorzaak van de Opstand tegen Filips II?', 'gs-b63', 'Edelen bieden in 1566 een smeekschrift aan landvoogdes Margaretha van Parma aan.');
  bij('Waarom gaf een heer zoals een graaf stadsrechten aan een stad?', 'gs-b64', 'Graaf Floris V van Holland met zijn gevolg, op een schoolplaat uit de 19e eeuw.');
  bij('Wat gebeurde er in 1795 in Nederland?', 'gs-b65', 'Een gedenkplaat uit januari 1795.');
  bij('Wat wilden deze patriotten?', 'gs-b65', 'Een gedenkplaat uit januari 1795.');
  bij('Wat wilden de patriotten volgens deze bron?', 'gs-b65', 'Een gedenkplaat uit januari 1795.');
  bij('In welk jaar kregen vrouwen ook actief kiesrecht?', 'gs-b66', 'Een actie voor vrouwenkiesrecht in februari 1914.');
  bij('Wat bedoelden ouderen met “van Drees trekken”?', 'gs-b67', 'Een plaquette van Willem Drees, minister-president van 1948 tot 1958.');
  bij('Wat is een voorbeeld van continuïteit van de middeleeuwen tot rond 1850?', 'gs-b68', 'Boeren aan het werk bij een kasteel, uit een getijdenboek van rond 1415.');
  bij('Wat betekende het dat zo’n boer horig was?', 'gs-b69', 'Boeren aan het werk op het land van een heer, uit een getijdenboek van rond 1415.');
  bij('Wat is een kenmerk van het nationaalsocialisme?', 'gs-b70', 'Aanhangers van Hitler in Berlijn op 30 januari 1933, de dag dat hij rijkskanselier werd.');
  bij('Welk kenmerk hoort bij het nationaalsocialisme?', 'gs-b70', 'Aanhangers van Hitler in Berlijn op 30 januari 1933, de dag dat hij rijkskanselier werd.');
  bij('Welke gebeurtenis hoort bij de tijd van regenten en vorsten (1600-1700)?', 'gs-b71', 'Johan de Witt (1625-1672), raadpensionaris van Holland.');
  bij('Waarin week de Republiek in de 17e eeuw af van landen als Frankrijk?', 'gs-b71', 'Johan de Witt, raadpensionaris van Holland van 1653 tot 1672.');
  bij('Over de emancipatie van vrouwen worden twee uitspraken gedaan. Uitspraak 1: Aletta Jacobs was de eerste vrouw die officieel als student aan een Nederlandse universiteit werd toegelaten. Uitspraak 2: Vrouwen kregen in Nederland in 1848 kiesrecht. Welke uitspraak is juist?', 'gs-b21', 'Aletta Jacobs, gefotografeerd rond 1900.');
  bij('Welke rol speelde de nationalistische beweging in Indonesië?', 'gs-b23', 'Jakarta, 17 augustus 1945: de proclamatie wordt voorgelezen.');
  bij('Wat betekent ministeriële verantwoordelijkheid, sinds 1848 in de Grondwet?', 'gs-b25', 'Thorbecke, de staatsman die de grondwet van 1848 opstelde.');
  bij('Wat was deze Februaristaking?', 'gs-b32', 'Het Raamplein in Amsterdam op 25 februari 1941.');
  bij('Over Nederland in de Tweede Wereldoorlog worden twee uitspraken gedaan. Uitspraak 1: Nederland werd in mei 1940 binnengevallen door Duitsland. Uitspraak 2: Het zuiden van Nederland werd in mei 1945 als laatste bevrijd. Welke uitspraak is juist?', 'gs-b33', 'Inwoners van Utrecht vieren de komst van Canadese soldaten.');
  bij('Waarom wordt de Koude Oorlog zo genoemd?', 'gs-b43', 'De VS laten in de Verenigde Naties luchtfoto’s van raketbases op Cuba zien, oktober 1962.');
  bij('Wat was de Koude Oorlog?', 'gs-b19', 'De Berlijnse Muur, gezien vanuit West-Berlijn, 1986.');
  bij('Hoe noemen we zo’n staat?', 'gs-b42', 'Benito Mussolini, leider van het fascistische Italië, rond 1938.');
  bij('Welke Nederlandse compagnie had in de zeventiende eeuw het alleenrecht op de handel op West-Afrika en Amerika, ook in tot slaaf gemaakte mensen?', 'gs-b49', 'Kaart met handelsroutes over de Atlantische Oceaan.');
  bij('Wat laat deze bron zien over hoe men toen naar tot slaaf gemaakte mensen keek?', 'gs-b49', 'Kaart met handelsroutes over de Atlantische Oceaan.');
  bij('Wat laat deze bron zien over de afschaffing van de slavernij door Nederland?', 'gs-b28', 'Een penning uit Engeland, rond 1786. De tekst betekent: “Ben ik geen mens en een broeder?”');
  bij('Wat gaf deze afspraak de VOC?', 'gs-b46', 'Een Oost-Indiëvaarder voor de kust bij Hoorn, 17e eeuw.');
  bij('Wat was een gevolg van de VOC-handel voor de bewoners van de Molukken?', 'gs-b46', 'Een schip van de VOC voor de kust bij Hoorn, 17e eeuw.');
  bij('Hoe heette deze vergadering?', 'gs-b27', 'Hertog Filips de Goede van Bourgondië, rond 1450.');
  bij('Wat laat deze bron zien over de kerstening van de Friezen?', 'gs-b57', 'Willibrord op een prent uit de 17e eeuw. Bonifatius zette zijn werk bij de Friezen voort.');
  bij('Welke motieven voor de ontdekkingsreizen herken je in deze bron?', 'gs-b58', 'Een prent uit 1748: Europese ontdekkingsreizigers bij een vorst in India.');
  bij('Waarom ontstonden veel middeleeuwse handelssteden langs rivieren?', 'gs-b41', 'Kaart van de belangrijkste Hanzesteden en hun handelsroutes.');
  bij('Welk systeem bekritiseert Multatuli in deze bron?', 'gs-b30', 'Eduard Douwes Dekker (Multatuli) in 1864.');
  bij('Multatuli was zelf ambtenaar op Java geweest. Wat zegt dat over deze bron?', 'gs-b30', 'Eduard Douwes Dekker (Multatuli) in 1864.');
  bij('Wat vonden denkers van de Verlichting?', 'gs-b29', 'Montesquieu (1689-1755), een van de denkers van de Verlichting.');
  bij('Waarom werkten zoveel kinderen in fabrieken?', 'gs-b38', 'Een prent uit 1874 over fabriekskinderen.');
  bij('Waarom was deze wet maar een eerste stap tegen kinderarbeid?', 'gs-b38', 'Een prent uit 1874 met de tekst “Leve mijnheer Van Houten”.');
  bij('Waarom wilden Europese landen toen koloniën in Afrika en Azië?', 'gs-b60', 'Een rubberboom wordt afgetapt op een plantage in Indonesië.');
  bij('Welke vorst is een bekend voorbeeld van absolutisme?', 'gs-b11', 'Een Franse koning, geschilderd in 1701.');
  bij('Hoe liet Lodewijk XIV zijn macht zien?', 'gs-b11', 'Lodewijk XIV, geschilderd in 1701.');
  bij('Welke kritiek had Maarten Luther op de katholieke kerk?', 'gs-b12', 'Maarten Luther, geschilderd door Lucas Cranach in 1529.');
  bij('Tegen welke gewoonte van de katholieke kerk was deze kritiek gericht?', 'gs-b12', 'Maarten Luther, geschilderd door Lucas Cranach in 1529.');
  bij('Welk gevolg had dat voor de Reformatie?', 'gs-b07', 'Een van de eerste boeken die met losse letters is gedrukt, rond 1455.');
  bij('Wie bouwden de hunebedden in Drenthe?', 'gs-b08', 'Een hunebed bij Borger in Drenthe.');
  bij('Wat was een gevolg van de Franse Revolutie van 1789?', 'gs-b14', 'De bestorming van de Bastille in Parijs, 14 juli 1789.');
  bij('Wat is het hofstelsel?', 'gs-b69', 'Boeren aan het werk op het land van een heer, uit een getijdenboek van rond 1415.');
  bij('Waarom was het hofstelsel nodig in de vroege middeleeuwen?', 'gs-b69', 'Boeren aan het werk op het land van een heer, uit een getijdenboek van rond 1415.');
  bij('Wat is modern imperialisme?', 'gs-b39', 'Soldaten van het Nederlandse leger in Atjeh, rond 1880.');
  bij('Welke rol speelde nationalisme bij dit moderne imperialisme?', 'gs-b39', 'Soldaten van het Nederlandse leger in Atjeh, rond 1880.');
  bij('Waarom gebruikte Karel de Grote het leenstelsel?', 'gs-b37', 'Een schoolplaat uit de 19e eeuw over de kroning van Karel de Grote.');
  bij('Wat waren stadsrechten?', 'gs-b64', 'Graaf Floris V van Holland met zijn gevolg, op een schoolplaat uit de 19e eeuw.');
  bij('Welk voorbeeld past bij de stedelijke cultuur van de 17e eeuw in de Republiek?', 'gs-b09', 'Een groot groepsportret uit 1642 van Rembrandt, nu bekend als De Nachtwacht.');
  bij('Waarom maakten schilders in de Republiek veel schilderijen van gewone burgers en het dagelijks leven?', 'gs-b09', 'Een groot groepsportret uit 1642 van Rembrandt, nu bekend als De Nachtwacht.');
  bij('Waarom zijn er uit de Gouden Eeuw zoveel schilderijen van huiskamers, schutters en landschappen, en weinig van heiligen?', 'gs-b18', 'Een schilderij van Johannes Vermeer, rond 1660.');
  bij('Waarom was deze wet maar een eerste stap?', 'gs-b72', 'Een prent uit 1874 over het Kinderwetje van Van Houten.');
  bij('Welke beschrijving past bij de leefomstandigheden van veel fabrieksarbeiders rond 1885?', 'gs-b73', 'Arbeiders in een weverij, rond 1900.');
  bij('Wat drukt deze spreuk uit?', 'gs-b75', 'De rood-witte vlag van Indonesië wordt gehesen in Jakarta, 17 augustus 1945.');
  bij('Welke Nederlandse stad was lid van de Hanze?', 'gs-b76', 'Een nagebouwde kogge, het soort schip waarmee kooplieden van de Hanze voeren.');
  bij('Welke gedachte hoort bij de Verlichting?', 'gs-b77', 'De Franse denker Montesquieu (1689-1755).');
  bij('Wat was een belangrijk gevolg van de landbouwrevolutie?', 'gs-b56', 'Bijlen van vuursteen van de eerste boeren, rond 3000 v.C.');
  bij('In welk tijdvak hoort deze gebeurtenis?', 'gs-b44', 'Prent van Frans Hogenberg over gebeurtenissen in augustus 1566.');
  bij('Wat was daarvan een gevolg?', 'gs-b05', 'Een begrafenis in Doornik, uit een kroniek van rond 1350.');
  bij('Waarom hadden zij maar weinig spullen?', 'gs-b10', 'Rotstekening in de grot van Lascaux in Frankrijk.');
  bij('Waarom woonden jagers-verzamelaars meestal in kleine groepen?', 'gs-b10', 'Rotstekening in de grot van Lascaux in Frankrijk.');
  bij('Wat hebben we overgenomen van de oude Grieken?', 'gs-b17', 'Het Parthenon in Athene, een tempel uit de 5e eeuw v.C.');
  bij('Wat namen de Romeinen over van de Grieken?', 'gs-b17', 'Het Parthenon in Athene, een tempel uit de 5e eeuw v.C.');
  bij('Welk gevolg had deze overgang naar landbouw?', 'gs-b56', 'Werktuigen van steen uit de tijd van de eerste boeren.');
  // BIJ_HIER

  T.vragen.push(...V);
})();
