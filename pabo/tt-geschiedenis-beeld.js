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
    'gs-b19': { alt: 'Foto van een lange betonnen muur vol kleurige schilderingen. Aan de andere kant ligt een kale strook grond met soldaten en een tweede muur.', bron: 'Thierry Noir, 1986. CC BY-SA 3.0' + WC }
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
    [['Om scheepsbouwers te leren hoe ze schepen moesten bouwen.', 'Het affiche was bedoeld voor het publiek, om mensen tegen de slavenhandel te krijgen.'],
     ['Om reclame te maken voor de handel in mensen.', 'De makers waren juist tegen de slavenhandel.'],
     ['Om te laten zien hoe veilig de reis voor iedereen was.', 'De tekening laat zien dat mensen als vracht werden opgestapeld.']],
    'De tekening van het slavenschip Brookes werd overal verspreid. Mensen zagen hoe de gevangenen opeengepakt lagen. Dat hielp de strijd tegen de slavenhandel.');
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
  q('B.10.2', 'b', 'gs-b19', 'De Berlijnse Muur, gezien vanuit West-Berlijn, 1986. Aan de oostkant ligt een lege, bewaakte strook.',
    'Waarom bouwde de DDR in 1961 deze muur?',
    'Om te voorkomen dat inwoners naar het Westen vluchtten',
    [['Om West-Berlijn te beschermen tegen een aanval', 'De DDR bouwde de muur. De bewaakte strook ligt aan de oostkant: de muur moest vooral de eigen inwoners tegenhouden.'],
     ['Om de grens tussen Duitsland en Polen te markeren', 'De muur liep dwars door Berlijn, tussen Oost- en West-Berlijn.'],
     ['Om de stad te beschermen tegen overstromingen van de rivier', 'De muur stond midden in de stad en was een grens tussen twee landen, geen dijk.']],
    'Na 1945 vluchtten veel Oost-Duitsers via Berlijn naar het Westen. In 1961 bouwde de DDR de muur om dat te stoppen. In 1989 ging de muur open.');

  T.vragen.push(...V);
})();
