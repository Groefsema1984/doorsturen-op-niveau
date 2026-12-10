// ===== Begrijpend lezen op Niveau · teksten en vragen =====
// Eigen teksten (geen examen- of methodeteksten). Elke tekst bestaat uit alinea's, elke alinea uit zinnen.
// Plaatsen tellen vanaf 0: [alinea, zin]. Bij een klikvraag op een woord: [alinea, zin, 'woord'].
//
// niv = leesniveau 1-6: groep 3 = 1, groep 4 = 2, ... groep 8 = 6 (middelbare school later 7-12). Doel eind groep 8: 1F, streven 2F.
// Deelvaardigheden (vh): woord, verwijzen, signaal, structuur, infereren, bewaken, kritisch (vanaf niveau 5).
// Vraagvormen: mc (meerkeuze, elke foute optie heeft een denkfout f), klik (klik op een zin of woord),
//              wn (waar / niet waar / staat niet in de tekst).
// Per vraag: hint (denkrichting, geen antwoord), uitleg (stap 2 van de uitleg: het verband), bw (bewijszin).
// Feiten nagekeken op 7-12-2026: Rijkswaterstaat (watersnood 1953), NOS (360 soorten wilde bijen),
// Vroege Vogels (honingbij), Canon van Nederland.

const BL_THEMAS = [
  { id: 'bijen', naam: 'Bijen', ic: '🐝', zin: 'Hoe leeft een bijenvolk, en waarom hebben wilde bijen hulp nodig?' },
  { id: 'water', naam: 'Nederland en het water', ic: '🌊', zin: 'Hoe houdt een laag land zijn voeten droog?' }
];

const BL_TEKSTEN = [
  // ===================== BIJEN · niveau 3 (groep 5) =====================
  { id: 'bij-a1', thema: 'bijen', niv: 3, nr: 1, titel: 'Een volk vol werkers',
    al: [
      ['Een honingbij woont niet alleen.', 'Ze leeft samen met heel veel andere bijen in een bijenkast of in een holle boom.', 'Zo’n groep bijen heet een volk.', 'In de zomer kan een volk wel tienduizenden bijen hebben.'],
      ['In elk volk is er één koningin.', 'Zij is groter dan de andere bijen.', 'De koningin legt de hele dag eitjes.', 'Op één dag kunnen dat er meer dan duizend zijn.'],
      ['De meeste bijen in het volk zijn werksters.', 'Zij doen bijna al het werk.', 'Ze maken de kast schoon, ze zorgen voor de larven en ze halen eten uit de bloemen.', 'Daarom zie je in de tuin vooral werksters.'],
      ['Er zijn ook een paar honderd mannetjes.', 'Die heten darren.', 'Darren hebben geen angel en ze halen geen eten.', 'Aan het eind van de zomer zetten de werksters hen buiten de kast.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat de hele tekst vooral over?',
        o: [{ t: 'Hoe een bijenvolk is opgebouwd', ok: 1 }, { t: 'Hoe bijen honing maken', f: 'eigen' }, { t: 'Waarom darren geen angel hebben', f: 'deel' }, { t: 'Hoeveel eitjes een koningin legt', f: 'deel' }],
        hint: 'Lees de eerste zin van elke alinea. Over wie gaat elke alinea?',
        uitleg: 'Alinea 1 gaat over het volk, alinea 2 over de koningin, alinea 3 over de werksters en alinea 4 over de darren. Samen vertellen ze hoe een volk in elkaar zit.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Die heten darren." Klik op het woord waar "Die" naar verwijst.',
        ok: [[3, 0, 'mannetjes']], al: 3,
        hint: 'Lees de zin vóór "Die heten darren." Over wie gaat die zin?',
        uitleg: 'De zin ervoor gaat over een paar honderd mannetjes. "Die" wijst terug naar die mannetjes.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De koningin is kleiner dan de andere bijen.', ok: 'niet', bw: [1, 1],
        hint: 'Zoek in alinea 2 wat er over de koningin staat.',
        uitleg: 'In alinea 2 staat: "Zij is groter dan de andere bijen." De stelling zegt het omgekeerde.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom zie je in de tuin vooral werksters?',
        o: [{ t: 'Omdat werksters eten uit de bloemen halen', ok: 1 }, { t: 'Omdat de koningin de hele dag eitjes legt', f: 'verkeerdeplek' }, { t: 'Omdat darren geen angel hebben', f: 'letterlijk' }, { t: 'Omdat werksters groter zijn dan darren', f: 'eigen' }],
        bw: [2, 2], hint: 'In alinea 3 staat het woord "Daarom". Dat wijst terug naar een reden in de zin ervoor.',
        uitleg: '"Daarom" geeft een gevolg. De reden staat in de zin ervoor: werksters halen eten uit de bloemen. Bloemen staan in de tuin.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt dat darren geen eten halen.',
        ok: [[3, 2]], al: 3,
        hint: 'Het gaat over darren. Zoek de alinea over darren.',
        uitleg: 'In alinea 4 staat: "Darren hebben geen angel en ze halen geen eten."' }
    ] },

  { id: 'bij-a2', thema: 'bijen', niv: 3, nr: 2, titel: 'De dans van de bij',
    al: [
      ['Een werkster vliegt op zoek naar bloemen met veel nectar.', 'Nectar is een zoet sap in de bloem.', 'Bijen maken er honing van.'],
      ['Heeft de werkster een goede plek gevonden, dan vliegt ze terug naar de kast.', 'Daar gaat ze dansen.', 'Met die dans vertelt ze de andere bijen waar het eten is.'],
      ['Is het eten dichtbij, dan danst ze in een rondje.', 'Is het eten ver weg, dan maakt ze een soort acht.', 'Halverwege de acht loopt ze een stukje rechtdoor en schudt ze met haar achterlijf.', 'Dat heet de kwispeldans.'],
      ['De andere bijen voelen en ruiken aan de danseres.', 'Zo ruiken ze ook bij welke bloemen ze is geweest.', 'Daarna vliegen ze zelf naar die plek.', 'Zo vindt het hele volk snel nieuw voedsel.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat nectar is.',
        ok: [[0, 1]], al: 0,
        hint: 'Het woord nectar staat in alinea 1. Welke zin zegt wat het is?',
        uitleg: 'De zin "Nectar is een zoet sap in de bloem." legt het woord uit.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 2 staat: "Daar gaat ze dansen." Waar is "Daar"?',
        o: [{ t: 'In de bijenkast', ok: 1 }, { t: 'Bij de bloemen', f: 'verwijs' }, { t: 'Ver weg', f: 'verwijs' }, { t: 'In een rondje', f: 'letterlijk' }],
        bw: [1, 0], hint: 'Kijk naar de zin vóór "Daar gaat ze dansen." Waar vliegt de werkster naartoe?',
        uitleg: 'De zin ervoor zegt dat de werkster terugvliegt naar de kast. "Daar" wijst naar die kast.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een bij danst in een rondje als het eten ver weg is.', ok: 'niet', bw: [2, 0],
        hint: 'Lees alinea 3 precies. Wanneer danst de bij in een rondje?',
        uitleg: 'In alinea 3 staat dat de bij in een rondje danst als het eten dichtbij is. Bij eten ver weg maakt ze een acht.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waarom de bij danst.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 wat de bij met haar dans wil doen.',
        uitleg: 'In alinea 2 staat: "Met die dans vertelt ze de andere bijen waar het eten is." Dat is het doel van de dans.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom ruiken de andere bijen aan de danseres?',
        o: [{ t: 'Zo weten ze naar welke bloemen ze moeten zoeken', ok: 1 }, { t: 'Omdat de danseres lekker zoet ruikt', f: 'eigen' }, { t: 'Om te weten of ze een rondje danst', f: 'deel' }, { t: 'Omdat ze de koningin zoeken', f: 'eigen' }],
        bw: [3, 1], hint: 'Lees alinea 4. Wat ruiken de bijen precies?',
        uitleg: 'Ze ruiken bij welke bloemen de danseres is geweest. Dan weten ze welke bloemen ze moeten zoeken.' }
    ] },

  { id: 'bij-a3', thema: 'bijen', niv: 3, nr: 3, titel: 'Wilde bijen hebben hulp nodig',
    al: [
      ['Bij het woord bij denk je meestal aan de honingbij.', 'Maar in Nederland leven ook heel veel wilde bijen.', 'Er zijn ongeveer 360 soorten.', 'De meeste wilde bijen wonen niet in een volk, maar alleen.'],
      ['Met veel wilde bijen gaat het niet goed.', 'Meer dan de helft van de soorten is in gevaar.', 'Ze vinden te weinig bloemen om van te eten.', 'Ook hebben ze te weinig plekken om een nest te maken.'],
      ['Gelukkig kun je wilde bijen helpen.', 'Zaai bijvoorbeeld bloemen in je tuin of op je balkon.', 'Je kunt ook een bijenhotel maken.', 'Dat is een blok hout met gaatjes, of een bosje holle stengels.', 'In die gaatjes leggen bijen hun eitjes.'],
      ['Een tuin vol tegels is voor een bij een woestijn.', 'Haal je een paar tegels weg, dan geef je de bijen weer een kans.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat wil de schrijver vooral met deze tekst?',
        o: [{ t: 'Uitleggen dat wilde bijen hulp nodig hebben, en hoe je kunt helpen', ok: 1 }, { t: 'Vertellen hoe de honingbij honing maakt', f: 'eigen' }, { t: 'Laten zien hoe je een bijenhotel maakt', f: 'deel' }, { t: 'Uitleggen waarom bijen steken', f: 'eigen' }],
        hint: 'Kijk naar alle alinea’s samen: eerst een probleem, dan …?',
        uitleg: 'Alinea 2 noemt het probleem: het gaat niet goed met wilde bijen. Alinea 3 en 4 vertellen hoe je kunt helpen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Dat is een blok hout met gaatjes." Klik op het woord waar "Dat" naar verwijst.',
        ok: [[2, 2, 'bijenhotel']], al: 2,
        hint: 'Lees de zin vlak vóór "Dat is een blok hout". Welk ding wordt daar genoemd?',
        uitleg: 'De zin ervoor noemt een bijenhotel. Daarna wordt uitgelegd wat dat is: een blok hout met gaatjes.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In Nederland leven ongeveer 360 soorten wilde bijen.', ok: 'waar', bw: [0, 2],
        hint: 'Zoek het getal in alinea 1.',
        uitleg: 'In alinea 1 staat: "Er zijn ongeveer 360 soorten." Dat gaat over de wilde bijen uit de zin ervoor.' },
      { vh: 'woord', vorm: 'mc', v: '"Een tuin vol tegels is voor een bij een woestijn." Wat bedoelt de schrijver?',
        o: [{ t: 'In zo’n tuin vindt een bij geen bloemen en geen plek voor een nest', ok: 1 }, { t: 'In zo’n tuin is het heel warm en droog', f: 'letterlijk' }, { t: 'Bijen wonen graag in de woestijn', f: 'letterlijk' }, { t: 'Tegels zijn goed voor bijen', f: 'omgekeerd' }],
        bw: [3, 0], hint: 'De schrijver bedoelt het niet echt als woestijn. Wat is er in een woestijn bijna niet?',
        uitleg: 'In een woestijn groeit bijna niets. Een tegeltuin is voor een bij net zo leeg: geen bloemen en geen grond voor een nest.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die een tweede probleem van wilde bijen noemt.',
        ok: [[1, 3]], al: 1,
        hint: 'Zoek in alinea 2 een woord dat zegt dat er nog iets bij komt.',
        uitleg: 'Het eerste probleem is te weinig bloemen. Het woord "Ook" laat zien dat er een tweede probleem bij komt: te weinig plekken voor een nest.' }
    ] },

  // ===================== BIJEN · niveau 5 (groep 7) =====================
  { id: 'bij-b1', thema: 'bijen', niv: 5, nr: 1, titel: 'Een carrière in de bijenkast',
    al: [
      ['Een werkster van de honingbij leeft in de zomer maar een paar weken.', 'Toch heeft ze in die korte tijd een hele carrière.', 'Ze krijgt namelijk steeds een andere taak, afhankelijk van haar leeftijd.'],
      ['In de eerste dagen na haar geboorte blijft de jonge werkster binnen.', 'Ze poetst lege cellen, zodat de koningin er nieuwe eitjes in kan leggen.', 'Daarna wordt ze voedster: ze voert de larven met een voedzaam sap dat ze zelf aanmaakt.'],
      ['Na ongeveer twaalf dagen kan ze was maken.', 'Met die bijenwas bouwt ze nieuwe raten, de zeshoekige cellen waarin honing wordt bewaard en larven opgroeien.', 'Bovendien helpt ze binnen met het opslaan van de nectar die andere bijen binnenbrengen.'],
      ['Pas als ze een paar weken oud is, wordt ze wachter of verzamelaar.', 'Een wachter staat bij de ingang van de kast en houdt vreemde insecten tegen.', 'Een verzamelaar vliegt naar buiten om nectar, stuifmeel en water te verzamelen.', 'Dat buitenwerk is gevaarlijk, want vogels, regen en kou kunnen haar fataal worden.'],
      ['Deze taakverdeling werkt niet als een strak rooster.', 'Als er te weinig verzamelaars zijn, gaan jongere bijen eerder naar buiten.', 'Een bijenvolk past zich dus aan wat het op dat moment nodig heeft.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke zin geeft de hoofdgedachte van de tekst het best weer?',
        o: [{ t: 'Een werkster doet steeds ander werk, afhankelijk van haar leeftijd en van wat het volk nodig heeft.', ok: 1 }, { t: 'Een werkster leeft in de zomer maar een paar weken.', f: 'deel' }, { t: 'Buitenwerk is gevaarlijk voor een bij.', f: 'deel' }, { t: 'Wachters houden vreemde insecten tegen.', f: 'deel' }],
        hint: 'Een hoofdgedachte past bij álle alinea’s, niet bij één alinea.',
        uitleg: 'Alinea 1 kondigt het aan: steeds een andere taak. Alinea 2 tot en met 4 noemen die taken op volgorde. Alinea 5 zegt dat het volk zich aanpast.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'zin', v: 'In alinea 4 staat "Dat buitenwerk". Klik op de zin die zegt wat dat buitenwerk is.',
        ok: [[3, 2]], al: 3,
        hint: '"Dat buitenwerk" wijst terug. Welke taak in alinea 4 gebeurt buiten de kast?',
        uitleg: 'Een wachter blijft bij de ingang. Een verzamelaar vliegt naar buiten om nectar, stuifmeel en water te verzamelen. Dat is het buitenwerk.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een jonge werkster gaat meteen na haar geboorte naar buiten om nectar te halen.', ok: 'niet', bw: [1, 0],
        hint: 'Wat doet een werkster in haar eerste dagen? Kijk in alinea 2.',
        uitleg: 'In alinea 2 staat dat de jonge werkster in de eerste dagen binnen blijft. Pas na een paar weken gaat ze naar buiten.' },
      { vh: 'signaal', vorm: 'mc', v: 'Welk verband geeft "Bovendien" in alinea 3 aan?',
        o: [{ t: 'Er komt nog iets bij: een extra taak.', ok: 1 }, { t: 'Er komt een tegenstelling.', f: 'signaal' }, { t: 'Er komt een oorzaak.', f: 'signaal' }, { t: 'Er komt een conclusie.', f: 'signaal' }],
        bw: [2, 2], hint: 'Vervang "Bovendien" eens door "ook nog". Past dat?',
        uitleg: '"Bovendien" betekent "ook nog". Naast het bouwen van raten krijgt de bij er een taak bij: nectar opslaan.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met een voorbeeld: de taken zijn geen strak rooster.',
        ok: [[4, 1]], al: 4,
        hint: 'Alinea 5 begint met een bewering. Welke zin daarna geeft een voorbeeld?',
        uitleg: 'De bewering is dat de taakverdeling geen strak rooster is. Het voorbeeld: als er te weinig verzamelaars zijn, gaan jongere bijen eerder naar buiten.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat gebeurt er waarschijnlijk als veel verzamelaars door een regenbui doodgaan?',
        o: [{ t: 'Jongere werksters gaan eerder naar buiten om eten te halen.', ok: 1 }, { t: 'De koningin gaat zelf nectar halen.', f: 'eigen' }, { t: 'Het volk stopt met eten halen tot de zomer voorbij is.', f: 'eigen' }, { t: 'De wachters bouwen meer raten.', f: 'eigen' }],
        bw: [4, 1], hint: 'Combineer alinea 4 en 5: wie is er dan te weinig, en wat doet het volk dan?',
        uitleg: 'Als verzamelaars doodgaan, zijn er te weinig verzamelaars. Alinea 5 zegt wat er dan gebeurt: jongere bijen gaan eerder naar buiten.' }
    ] },

  { id: 'bij-b2', thema: 'bijen', niv: 5, nr: 2, titel: 'Zonder bestuivers minder appels',
    al: [
      ['Bijen zijn niet alleen belangrijk voor honing.', 'Ze zorgen er ook voor dat veel planten vruchten en zaden krijgen.', 'Dat heet bestuiving.'],
      ['Bestuiving werkt zo.', 'Veel bloemen hebben stuifmeel nodig van een andere bloem van dezelfde soort.', 'Als een bij nectar drinkt, blijft er stuifmeel aan haar harige lijf plakken.', 'Vliegt ze daarna naar de volgende bloem, dan laat ze daar een deel van dat stuifmeel achter.', 'Hierdoor kan die bloem uitgroeien tot een vrucht, zoals een appel of een peer.'],
      ['Ook andere insecten bestuiven bloemen, zoals zweefvliegen, vlinders en kevers.', 'Toch zijn bijen de belangrijkste bestuivers.', 'Ze bezoeken op één dag honderden bloemen en blijven tijdens een tocht vaak bij één soort bloem.'],
      ['Fruittelers weten hoe belangrijk dat is.', 'In het voorjaar zetten veel telers bijenkasten tussen hun appel- en perenbomen.', 'Zonder bestuivers zouden ze veel minder fruit oogsten.', 'Ook voor groenten zoals courgettes en pompoenen zijn bestuivers onmisbaar.'],
      ['Niet al ons eten is afhankelijk van bijen.', 'Granen zoals tarwe en mais hebben geen bijen nodig.', 'Maar zonder bijen zou ons bord een stuk saaier en minder gezond zijn.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "bestuiving" in deze tekst?',
        o: [{ t: 'Stuifmeel van de ene bloem naar de andere brengen, zodat er een vrucht kan groeien', ok: 1 }, { t: 'Nectar uit een bloem drinken', f: 'deel' }, { t: 'Honing maken van nectar', f: 'eigen' }, { t: 'Bloemen zaaien in de tuin', f: 'eigen' }],
        bw: [1, 3], hint: 'Alinea 2 begint met "Bestuiving werkt zo." Lees wat er daarna gebeurt.',
        uitleg: 'Alinea 2 legt het stap voor stap uit: stuifmeel blijft aan de bij plakken, gaat mee naar de volgende bloem en daardoor kan een vrucht groeien.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik in alinea 2 op de zin met een gevolg.',
        ok: [[1, 4]], al: 1,
        hint: 'Zoek een signaalwoord dat een gevolg aankondigt, zoals "daardoor" of "hierdoor".',
        uitleg: '"Hierdoor" kondigt een gevolg aan: doordat de bij stuifmeel achterlaat, kan de bloem uitgroeien tot een vrucht.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Volgens de tekst bestuiven zweefvliegen meer bloemen dan bijen.', ok: 'niet', bw: [2, 1],
        hint: 'Zoek in alinea 3 wie de belangrijkste bestuivers zijn.',
        uitleg: 'In alinea 3 staat wel dat zweefvliegen ook bestuiven. Maar daarna staat: "Toch zijn bijen de belangrijkste bestuivers."' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de functie van alinea 5?',
        o: [{ t: 'Een beperking: niet al ons eten is afhankelijk van bijen.', ok: 1 }, { t: 'Een voorbeeld van hoe bestuiving werkt.', f: 'structuur' }, { t: 'Een oorzaak van het verdwijnen van bijen.', f: 'eigen' }, { t: 'Een oproep om bijen te helpen.', f: 'eigen' }],
        bw: [4, 0], hint: 'Lees de eerste zin van alinea 5. Maakt die het verhaal groter of juist kleiner?',
        uitleg: 'Alinea 5 begint met "Niet al ons eten is afhankelijk van bijen." De schrijver nuanceert dus: hij geeft een beperking.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Vliegt ze daarna naar de volgende bloem". Klik op het woord waar "ze" naar verwijst.',
        ok: [[1, 2, 'bij']], al: 1,
        hint: 'Kijk in de zin vlak daarvoor. Wie drinkt daar nectar?',
        uitleg: 'In de zin ervoor staat: "Als een bij nectar drinkt". Met "ze" bedoelt de schrijver die bij.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zetten fruittelers juist in het voorjaar bijenkasten tussen hun bomen?',
        o: [{ t: 'Dan bloeien de bomen, en de bloesem moet bestoven worden.', ok: 1 }, { t: 'Dan moeten de bijen honing maken voor de teler.', f: 'eigen' }, { t: 'Dan zijn de appels al rijp.', f: 'omgekeerd' }, { t: 'Dan bestuift de wind de bomen niet.', f: 'eigen' }],
        bw: [3, 1], hint: 'Uit welk deel van de boom groeit volgens alinea 2 een appel?',
        uitleg: 'Alinea 2 zegt dat een vrucht uit een bestoven bloem groeit. Appelbomen bloeien in het voorjaar, dus dan zijn de bijen nodig.' }
    ] },

  { id: 'bij-b3', thema: 'bijen', niv: 5, nr: 3, titel: 'Waarom wilde bijen het moeilijk hebben',
    al: [
      ['In Nederland leven ongeveer 360 soorten wilde bijen.', 'Meer dan de helft daarvan staat op de Rode Lijst.', 'Dat is een lijst van planten en dieren die in gevaar zijn.'],
      ['De belangrijkste oorzaak is een tekort aan voedsel.', 'Veel wilde bijen eten alleen van een paar soorten bloemen.', 'In weilanden met alleen gras en in tuinen vol tegels groeien die bloemen nauwelijks.', 'Daardoor vinden de bijen te weinig nectar en stuifmeel.'],
      ['Daarnaast missen wilde bijen geschikte plekken voor een nest.', 'De meeste soorten graven een gangetje in kale grond of zoeken een holle stengel.', 'In een keurig aangeharkte omgeving is daar weinig ruimte voor.'],
      ['Ook bestrijdingsmiddelen spelen een rol.', 'Sommige van die middelen zijn bedoeld tegen schadelijke insecten, maar ze kunnen bijen ook verzwakken.', 'Toch zeggen veel boeren dat ze niet zonder kunnen, omdat plagen anders hun oogst vernielen.'],
      ['Ik vind dat iedereen moet helpen.', 'Gemeenten kunnen bermen minder vaak maaien, zodat er meer bloemen bloeien.', 'En wie een tuin heeft, kan een paar tegels vervangen door bloeiende planten.', 'Zulke kleine stappen maken samen een groot verschil.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke opbouw heeft deze tekst?',
        o: [{ t: 'Probleem, oorzaken en oplossingen', ok: 1 }, { t: 'Een verhaal in de volgorde van de tijd', f: 'structuur' }, { t: 'Twee dingen die met elkaar worden vergeleken', f: 'structuur' }, { t: 'Een verschijnsel en hoe het werkt', f: 'structuur' }],
        hint: 'Bedenk per alinea in één woord waar hij over gaat.',
        uitleg: 'Alinea 1 noemt het probleem. Alinea 2, 3 en 4 geven drie oorzaken. Alinea 5 geeft oplossingen.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin waarin de schrijver een mening geeft.',
        ok: [[4, 0], [4, 3]], al: 4,
        hint: 'Een mening kun je niet controleren. Let op woorden als "ik vind".',
        uitleg: '"Ik vind dat iedereen moet helpen." is een mening: het is wat de schrijver vindt. Ook "Zulke kleine stappen maken samen een groot verschil." is een mening.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Bestrijdingsmiddelen zijn volgens de tekst de belangrijkste oorzaak dat het slecht gaat met wilde bijen.', ok: 'niet', bw: [1, 0],
        hint: 'Zoek het woord "belangrijkste" in de tekst. Waar staat het bij?',
        uitleg: 'In alinea 2 staat: "De belangrijkste oorzaak is een tekort aan voedsel." Bestrijdingsmiddelen worden later genoemd, met "Ook".' },
      { vh: 'signaal', vorm: 'mc', v: '"Toch zeggen veel boeren dat ze niet zonder kunnen." Wat geeft "Toch" hier aan?',
        o: [{ t: 'Een tegenstelling met de zin ervoor', ok: 1 }, { t: 'Een reden voor de zin ervoor', f: 'signaal' }, { t: 'Een voorbeeld bij de zin ervoor', f: 'signaal' }, { t: 'Een volgorde in de tijd', f: 'signaal' }],
        bw: [3, 2], hint: 'De zin ervoor zegt iets slechts over de middelen. Wat zeggen de boeren?',
        uitleg: 'Eerst staat dat de middelen bijen verzwakken. Daarna zeggen boeren dat ze ze toch nodig hebben. Dat is een tegenstelling.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat "van die middelen". Klik op het woord waar "die middelen" naar verwijst.',
        ok: [[3, 0, 'bestrijdingsmiddelen']], al: 3,
        hint: 'Welke middelen worden in de eerste zin van alinea 4 genoemd?',
        uitleg: 'De eerste zin noemt bestrijdingsmiddelen. "Die middelen" verwijst daarnaar terug.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom helpt het de wilde bijen als bermen minder vaak worden gemaaid?',
        o: [{ t: 'Dan bloeien er meer bloemen, dus vinden bijen meer voedsel.', ok: 1 }, { t: 'Dan hebben bijen meer gras om te eten.', f: 'eigen' }, { t: 'Dan worden er minder bestrijdingsmiddelen gespoten.', f: 'eigen' }, { t: 'Dan komen er minder honingbijen.', f: 'eigen' }],
        bw: [4, 1], hint: 'Combineer alinea 2 (de oorzaak) met alinea 5 (de oplossing).',
        uitleg: 'Alinea 2 zegt dat bijen te weinig bloemen vinden. Minder maaien zorgt voor meer bloemen. Zo pakt de oplossing de belangrijkste oorzaak aan.' }
    ] },

  // ===================== WATER · niveau 3 (groep 5) =====================
  { id: 'wat-a1', thema: 'water', niv: 3, nr: 1, titel: 'Een land met natte voeten',
    al: [
      ['Nederland is een laag land.', 'Ongeveer een kwart van ons land ligt zelfs onder de zeespiegel.', 'Zonder dijken en duinen zou een groot deel van Nederland vaak onder water staan.'],
      ['Een dijk is een lange, hoge wal van zand en klei.', 'Hij houdt het water van de zee of van een rivier tegen.', 'Achter de dijk kunnen mensen wonen, werken en spelen.'],
      ['Toch blijft het water een gevaar.', 'Bij een zware storm kan de zee hoog opkomen.', 'Daarom controleren mensen de dijken steeds.', 'Zien ze een zwakke plek, dan maken ze die meteen sterker.'],
      ['Ook het regenwater moet weg.', 'Vroeger pompten windmolens het water uit de lage stukken land.', 'Nu doen grote pompen dat.', 'Zo’n gebouw met pompen heet een gemaal.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een dijk is.',
        ok: [[1, 0]], al: 1,
        hint: 'Zoek een zin die begint met "Een dijk is …".',
        uitleg: 'De zin "Een dijk is een lange, hoge wal van zand en klei." legt het woord uit.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 2 staat: "Hij houdt het water tegen." Wie of wat is "Hij"?',
        o: [{ t: 'De dijk', ok: 1 }, { t: 'De zee', f: 'verwijs' }, { t: 'De rivier', f: 'verwijs' }, { t: 'Nederland', f: 'verwijs' }],
        bw: [1, 0], hint: 'Kijk naar de zin ervoor. Waar gaat die zin over?',
        uitleg: 'De zin ervoor gaat over een dijk. Een dijk houdt het water tegen, dus "Hij" is de dijk.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Ongeveer de helft van Nederland ligt onder de zeespiegel.', ok: 'niet', bw: [0, 1],
        hint: 'Zoek in alinea 1 hoeveel van Nederland onder de zeespiegel ligt.',
        uitleg: 'In de tekst staat "ongeveer een kwart". Een kwart is minder dan de helft.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'De zee kan bij storm hoog opkomen. Klik op de zin die zegt wat mensen daarom doen.',
        ok: [[2, 2]], al: 2,
        hint: 'Zoek in alinea 3 het woord "Daarom".',
        uitleg: '"Daarom" geeft een gevolg: omdat de zee hoog kan komen, controleren mensen de dijken steeds.' },
      { vh: 'infereren', vorm: 'mc', v: 'De gemalen werken een week niet en het regent veel. Wat gebeurt er?',
        o: [{ t: 'De lage stukken land komen onder water te staan.', ok: 1 }, { t: 'De zee komt over de dijk.', f: 'eigen' }, { t: 'De windmolens gaan vanzelf weer draaien.', f: 'eigen' }, { t: 'Er valt minder regen.', f: 'eigen' }],
        bw: [3, 1], hint: 'Wat doen gemalen volgens alinea 4? Wat gebeurt er als dat stopt?',
        uitleg: 'Gemalen pompen het regenwater uit de lage stukken land. Als ze niet werken, blijft het water daar staan.' }
    ] },

  { id: 'wat-a2', thema: 'water', niv: 3, nr: 2, titel: 'De nacht van de storm',
    al: [
      ['In de nacht van 31 januari op 1 februari 1953 stormde het heel hard.', 'De wind blies het zeewater hoog op tegen de kust van Zeeland, Zuid-Holland en Noord-Brabant.', 'Veel mensen lagen te slapen.'],
      ['Op meer dan honderdvijftig plekken braken de dijken door.', 'Het water stroomde de dorpen in.', 'Mensen klommen op zolders en daken om zich te redden.', 'Sommigen moesten daar dagen wachten op hulp.'],
      ['Bij deze watersnoodramp kwamen 1836 mensen om het leven.', 'Ook verdronken er heel veel koeien, paarden en andere dieren.', 'Tienduizenden huizen raakten beschadigd.'],
      ['Na de ramp wilde Nederland zoiets nooit meer meemaken.', 'Daarom werden de Deltawerken gebouwd.', 'Dat zijn grote dammen en stormvloedkeringen.', 'Een stormvloedkering is een soort enorme deur in het water.', 'Bij zware storm gaat die deur dicht.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat alinea 4 over?',
        o: [{ t: 'Wat Nederland na de ramp deed', ok: 1 }, { t: 'Hoe de storm begon', f: 'verkeerdeplek' }, { t: 'Hoeveel mensen omkwamen', f: 'verkeerdeplek' }, { t: 'Hoe mensen zich redden', f: 'verkeerdeplek' }],
        bw: [3, 0], hint: 'Lees de eerste zin van alinea 4.',
        uitleg: 'Alinea 4 begint met "Na de ramp". Daarna gaat het over de Deltawerken: wat Nederland deed om een nieuwe ramp te voorkomen.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe mensen zich redden.',
        ok: [[1, 2]], al: 1,
        hint: 'Het water stroomde de dorpen in. Waar gingen de mensen naartoe?',
        uitleg: 'In alinea 2 staat: "Mensen klommen op zolders en daken om zich te redden."' },
      { vh: 'infereren', vorm: 'wn', v: 'Toen de storm begon, was iedereen nog wakker.', ok: 'niet', bw: [0, 2],
        hint: 'Wanneer was de storm? En wat deden veel mensen toen?',
        uitleg: 'De storm was in de nacht en er staat: "Veel mensen lagen te slapen." Dus niet iedereen was wakker.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een stormvloedkering?',
        o: [{ t: 'Een soort grote deur in het water die dichtgaat bij storm', ok: 1 }, { t: 'Een dijk van zand en klei', f: 'eigen' }, { t: 'Een boot die mensen redt', f: 'eigen' }, { t: 'Een storm met heel veel water', f: 'letterlijk' }],
        bw: [3, 3], hint: 'Het woord wordt in alinea 4 uitgelegd. Zoek de zin met "is een soort".',
        uitleg: 'In alinea 4 staat: "Een stormvloedkering is een soort enorme deur in het water." Bij storm gaat die deur dicht.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Sommigen moesten daar dagen wachten." Klik op het woord waar "Sommigen" naar verwijst.',
        ok: [[1, 2, 'Mensen']], al: 1,
        hint: 'Wie zaten er op de zolders en daken?',
        uitleg: '"Sommigen" betekent: een deel van de mensen. Het gaat over de mensen die op zolders en daken klommen.' }
    ] },

  { id: 'wat-a3', thema: 'water', niv: 3, nr: 3, titel: 'Molens die water malen',
    al: [
      ['Bij Kinderdijk, in Zuid-Holland, staan negentien oude windmolens bij elkaar.', 'Ze zijn bijna driehonderd jaar oud.', 'Toeristen uit de hele wereld komen ernaar kijken.'],
      ['Vroeger hadden die molens een belangrijke taak.', 'Ze pompten water uit de lage polders omhoog, naar de rivier.', 'Zo bleef het land droog genoeg om op te wonen en om koeien te laten grazen.'],
      ['Een molen werkt alleen als het waait.', 'Als het windstil was, kon de molenaar niets doen.', 'Daarom bouwden mensen later gemalen met een stoommachine.', 'Die konden altijd pompen, ook zonder wind.'],
      ['Tegenwoordig pompen elektrische gemalen het water weg.', 'Toch staan de molens van Kinderdijk er nog.', 'Er wonen molenaars in en ze draaien regelmatig.', 'Sinds 1997 staan ze op de Werelderfgoedlijst van UNESCO.']
    ],
    vragen: [
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 3 staat: "Die konden altijd pompen." Wat bedoelt de schrijver met "Die"?',
        o: [{ t: 'De gemalen met een stoommachine', ok: 1 }, { t: 'De windmolens', f: 'verwijs' }, { t: 'De molenaars', f: 'verwijs' }, { t: 'De toeristen', f: 'verwijs' }],
        bw: [2, 2], hint: 'Kijk naar de zin vlak ervoor. Wat bouwden mensen later?',
        uitleg: 'De zin ervoor gaat over gemalen met een stoommachine. Die hadden geen wind nodig, dus "Die" zijn de gemalen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Een molen werkt niet zonder wind. Klik op de zin die zegt wat mensen daarom deden.',
        ok: [[2, 2]], al: 2,
        hint: 'Zoek in alinea 3 een woord dat een gevolg aankondigt.',
        uitleg: '"Daarom" kondigt het gevolg aan: mensen bouwden gemalen met een stoommachine.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Bij Kinderdijk staan negentien windmolens.', ok: 'waar', bw: [0, 0],
        hint: 'Zoek het getal in alinea 1.',
        uitleg: 'In de eerste zin staat: "Bij Kinderdijk staan negentien oude windmolens bij elkaar."' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom konden er zonder molens geen koeien grazen in de polder?',
        o: [{ t: 'Het land zou te nat worden of onder water staan.', ok: 1 }, { t: 'Er zou te weinig wind zijn.', f: 'eigen' }, { t: 'Het gras zou te droog worden.', f: 'omgekeerd' }, { t: 'De toeristen zouden de koeien storen.', f: 'eigen' }],
        bw: [1, 2], hint: 'Wat deden de molens volgens alinea 2? En wat zou er gebeuren als ze dat niet deden?',
        uitleg: 'De molens hielden het land droog genoeg om koeien te laten grazen. Zonder molens zou het land te nat zijn.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'De tekst vertelt hoe het droog houden van het land veranderde. Klik op de zin over hoe het nu gaat.',
        ok: [[3, 0]], al: 3,
        hint: 'Zoek een woord dat over nu gaat, zoals "tegenwoordig".',
        uitleg: 'De volgorde is: eerst molens, daarna stoomgemalen, nu elektrische gemalen. "Tegenwoordig" laat zien dat het over nu gaat.' }
    ] },

  // ===================== WATER · niveau 5 (groep 7) =====================
  { id: 'wat-b1', thema: 'water', niv: 5, nr: 1, titel: 'Samen tegen het water',
    al: [
      ['Nederland ligt in een delta: het gebied waar grote rivieren als de Rijn, de Maas en de Schelde in zee uitmonden.', 'Dat heeft voordelen, want de grond is vruchtbaar en de rivieren zijn handige handelsroutes.', 'Tegelijkertijd brengt die ligging een groot risico mee: het water kan van twee kanten komen, uit de zee en uit de rivieren.'],
      ['Al in de middeleeuwen bouwden boeren dijken om hun land te beschermen.', 'Een dijk helpt alleen als hij nergens zwak is.', 'Eén boer die zijn stukje dijk verwaarloosde, bracht dus het hele dorp in gevaar.', 'Daarom gingen mensen samenwerken in waterschappen.'],
      ['Een waterschap zorgt voor sterke dijken, schoon water en een goed waterpeil.', 'De oudste waterschappen ontstonden al in de dertiende eeuw.', 'Ze behoren daarmee tot de oudste bestuursvormen van Nederland.', 'Nog steeds kiezen Nederlanders om de vier jaar wie er in het bestuur van hun waterschap komt.'],
      ['Het water buiten houden was niet het enige doel.', 'Mensen maakten ook nieuw land door een meer droog te malen.', 'Zo’n stuk drooggemaakt land heet een polder.', 'De Beemster, ten noorden van Amsterdam, werd al in 1612 drooggemaakt.'],
      ['De strijd tegen het water is nooit klaar.', 'Door klimaatverandering stijgt de zeespiegel, en rivieren moeten soms meer regenwater afvoeren dan vroeger.', 'Waterschappen en Rijkswaterstaat blijven de dijken daarom versterken.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een delta volgens alinea 1?',
        o: [{ t: 'Het gebied waar grote rivieren in zee uitmonden', ok: 1 }, { t: 'Een stuk drooggemaakt land', f: 'verkeerdeplek' }, { t: 'Een gebied met vruchtbare grond', f: 'deel' }, { t: 'Een handelsroute over het water', f: 'deel' }],
        bw: [0, 0], hint: 'Na de dubbele punt in de eerste zin volgt een uitleg.',
        uitleg: 'Na "delta:" staat de uitleg: het gebied waar grote rivieren in zee uitmonden. Vruchtbare grond is een voordeel van een delta, geen uitleg van het woord.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'zin', v: 'In alinea 1 staat "die ligging". Klik op de zin die zegt welke ligging bedoeld wordt.',
        ok: [[0, 0]], al: 0,
        hint: '"Die ligging" wijst terug. Waar ligt Nederland volgens de tekst?',
        uitleg: 'De eerste zin zegt dat Nederland in een delta ligt. "Die ligging" verwijst daarnaar.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De Beemster is de grootste polder van Nederland.', ok: 'staat', bw: [3, 3],
        hint: 'Wat staat er precies over de Beemster? Staat er iets over de grootte?',
        uitleg: 'De tekst zegt alleen dat de Beemster in 1612 werd drooggemaakt. Over de grootte staat niets. Dat moet je er niet zelf bij bedenken.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom gingen mensen samenwerken in waterschappen?',
        o: [{ t: 'Eén zwakke plek in de dijk bracht het hele dorp in gevaar.', ok: 1 }, { t: 'De grond in een delta is vruchtbaar.', f: 'verkeerdeplek' }, { t: 'Ze wilden nieuw land maken.', f: 'deel' }, { t: 'De zeespiegel steeg.', f: 'verkeerdeplek' }],
        bw: [1, 2], hint: 'Zoek in alinea 2 het woord "Daarom". De reden staat ervoor.',
        uitleg: '"Daarom gingen mensen samenwerken" is het gevolg. De reden staat ervoor: één verwaarloosd stukje dijk bracht het hele dorp in gevaar.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die de hoofdgedachte van alinea 5 geeft.',
        ok: [[4, 0]], al: 4,
        hint: 'De hoofdgedachte is de zin die de rest van de alinea samenvat.',
        uitleg: '"De strijd tegen het water is nooit klaar." De andere zinnen leggen uit waarom en wat er daarom gebeurt.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat kun je afleiden als je alinea 1 en alinea 5 samen leest?',
        o: [{ t: 'Het risico van water uit zee én uit de rivieren wordt groter.', ok: 1 }, { t: 'Rivieren zijn geen handelsroutes meer.', f: 'eigen' }, { t: 'Dijken zijn niet meer nodig.', f: 'omgekeerd' }, { t: 'Nederland ligt niet meer in een delta.', f: 'eigen' }],
        bw: [4, 1], hint: 'Alinea 1 noemt twee kanten waar water vandaan komt. Wat zegt alinea 5 over die twee kanten?',
        uitleg: 'Alinea 1: water komt uit zee en uit de rivieren. Alinea 5: de zeespiegel stijgt en rivieren moeten meer water afvoeren. Het risico groeit dus van twee kanten.' }
    ] },

  { id: 'wat-b2', thema: 'water', niv: 5, nr: 2, titel: 'Van ramp naar Deltawerken',
    al: [
      ['Op zaterdagavond 31 januari 1953 trok een zware noordwesterstorm over de Noordzee.', 'Tegelijkertijd was het springtij, zodat het water al hoger stond dan normaal.', 'Storm en springtij samen duwden het zeewater met enorme kracht tegen de dijken van Zeeland, Zuid-Holland en Noord-Brabant.'],
      ['In de nacht en de volgende dag bezweken de dijken op meer dan honderdvijftig plaatsen.', 'Omdat veel mensen geen telefoon hadden en de radio ’s nachts niet uitzond, werden velen in hun slaap verrast.', 'Er kwamen 1836 mensen om, en ongeveer 72.000 mensen moesten hun huis verlaten.'],
      ['Na de ramp stelde de regering de Deltacommissie in.', 'Die kwam met een plan om de zeearmen in het zuidwesten af te sluiten.', 'Zo werd de kustlijn honderden kilometers korter, waardoor er veel minder dijk te verdedigen viel.'],
      ['Het plan veranderde onderweg.', 'Vissers en natuurbeschermers wilden de Oosterschelde niet helemaal afsluiten, omdat het zoute getijdenwater dan zou verdwijnen.', 'Daarom kwam er een stormvloedkering met beweegbare schuiven.', 'Normaal staan die open, maar bij zware storm gaan ze dicht.'],
      ['In 1997 werd het laatste grote werk geopend: de Maeslantkering bij Hoek van Holland.', 'Die beschermt Rotterdam en omgeving.', 'Toch zijn de Deltawerken geen eindpunt, want de zeespiegel blijft stijgen.']
    ],
    vragen: [
      { vh: 'signaal', vorm: 'mc', v: 'Wat geeft "Tegelijkertijd" in alinea 1 aan?',
        o: [{ t: 'Dat twee dingen op hetzelfde moment gebeurden', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een gevolg', f: 'signaal' }, { t: 'Een voorbeeld', f: 'signaal' }],
        bw: [0, 1], hint: 'Kijk naar het woord zelf: tegelijk + tijd.',
        uitleg: 'De storm en het springtij kwamen op hetzelfde moment. Juist die combinatie maakte het zo gevaarlijk.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Die kwam met een plan." Klik op het woord waar "Die" naar verwijst.',
        ok: [[2, 0, 'Deltacommissie']], al: 2,
        hint: 'Wie werd er in de zin daarvoor ingesteld?',
        uitleg: 'De regering stelde de Deltacommissie in. Die commissie kwam met het plan.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De Oosterschelde werd helemaal afgesloten met een dichte dam.', ok: 'niet', bw: [3, 2],
        hint: 'Lees alinea 4 precies. Wat kwam er in de Oosterschelde?',
        uitleg: 'Er kwam geen dichte dam, maar een stormvloedkering met schuiven die normaal openstaan.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom maakte het afsluiten van de zeearmen Nederland veiliger?',
        o: [{ t: 'Er bleef veel minder dijk over om te verdedigen.', ok: 1 }, { t: 'Er kwam meer zout water in de zeearmen.', f: 'omgekeerd' }, { t: 'Vissers konden beter vissen.', f: 'eigen' }, { t: 'De stormen werden minder zwaar.', f: 'eigen' }],
        bw: [2, 2], hint: 'Zoek in alinea 3 het woord "waardoor".',
        uitleg: 'Door het afsluiten werd de kustlijn korter. "Waardoor" geeft het gevolg: veel minder dijk om te verdedigen. Minder dijk betekent minder zwakke plekken.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien dat niet iedereen het plan goed vond.',
        ok: [[3, 1]], al: 3,
        hint: 'Welke groepen wilden iets anders dan de Deltacommissie?',
        uitleg: 'Vissers en natuurbeschermers wilden de Oosterschelde niet helemaal afsluiten. Zij hadden een ander standpunt, met een argument: het zoute getijdenwater zou verdwijnen.' },
      { vh: 'structuur', vorm: 'mc', v: 'Welke titel past het best bij alinea 4?',
        o: [{ t: 'Een kering die open kan', ok: 1 }, { t: 'Storm en springtij', f: 'verkeerdeplek' }, { t: 'De ramp van 1953', f: 'verkeerdeplek' }, { t: 'Rotterdam beschermd', f: 'verkeerdeplek' }],
        bw: [3, 2], hint: 'Een goede titel past bij de hele alinea, niet bij een andere alinea.',
        uitleg: 'Alinea 4 vertelt dat het plan veranderde en dat er een kering kwam met schuiven die open en dicht kunnen.' }
    ] },

  { id: 'wat-b3', thema: 'water', niv: 5, nr: 3, titel: 'Ruimte voor de rivier',
    al: [
      ['Lange tijd was het antwoord op hoog water steeds hetzelfde: de dijken nog hoger en sterker maken.', 'In 1993 en 1995 stonden de grote rivieren echter zo hoog dat de dijken het bijna niet meer hielden.', 'In 1995 moesten zelfs ruim 200.000 mensen tijdelijk hun huis uit.'],
      ['Daarna koos Nederland voor een andere aanpak.', 'In plaats van het water alleen tegen te houden, kreeg de rivier op sommige plekken juist meer ruimte.', 'Het programma heette daarom Ruimte voor de Rivier.'],
      ['Op ruim dertig plaatsen werd gegraven en verlegd.', 'Uiterwaarden werden dieper gemaakt, dijken werden landinwaarts verplaatst en er kwamen nevengeulen: extra rivierarmen die bij hoog water meer water kunnen afvoeren.', 'Bij Nijmegen werd zo’n nevengeul gegraven naast de Waal.', 'Daardoor ontstond er een eiland in de stad.'],
      ['Niet iedereen was blij met de plannen.', 'Sommige bewoners moesten verhuizen, omdat hun huis of boerderij op de plek van een nieuwe geul stond.', 'Zij vonden dat hun belang niet zwaar genoeg woog.', 'Voorstanders wezen erop dat de maatregelen een veel grotere groep mensen beschermen.'],
      ['Het programma werd rond 2019 afgerond.', 'Bij hoog water staat het water op veel plekken nu lager dan zonder de maatregelen.', 'Volgens mij laat dit zien dat meebewegen met de natuur soms slimmer is dan ertegen vechten.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke tekststructuur past het best bij deze tekst?',
        o: [{ t: 'Probleem, oplossing en reacties daarop', ok: 1 }, { t: 'Een verschijnsel en de verklaring ervan', f: 'structuur' }, { t: 'Een vergelijking tussen twee landen', f: 'structuur' }, { t: 'Een opsomming zonder probleem', f: 'structuur' }],
        hint: 'Bedenk per alinea: is dit een probleem, een oplossing of een reactie?',
        uitleg: 'Alinea 1 is het probleem (hoog water). Alinea 2 en 3 zijn de oplossing. Alinea 4 en 5 geven reacties: van bewoners, voorstanders en de schrijver.' },
      { vh: 'woord', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 3 op het woord dat wordt uitgelegd als "extra rivierarmen".',
        ok: [[2, 1, 'nevengeulen']], al: 2,
        hint: 'Na een dubbele punt volgt vaak een uitleg. Welk woord staat vlak voor die dubbele punt?',
        uitleg: 'Er staat: "nevengeulen: extra rivierarmen die bij hoog water meer water kunnen afvoeren." Het woord vóór de dubbele punt wordt uitgelegd.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Voor de nevengeul bij Nijmegen moesten ruim 200.000 mensen verhuizen.', ok: 'niet', bw: [0, 2],
        hint: 'Het getal 200.000 staat in de tekst. Waar gaat die zin over?',
        uitleg: 'Het getal staat in alinea 1 en gaat over het hoge water van 1995. Toen moesten mensen tijdelijk hun huis uit. Het gaat niet over Nijmegen.' },
      { vh: 'signaal', vorm: 'mc', v: 'Welk woord in alinea 1 laat een tegenstelling zien met de eerste zin?',
        o: [{ t: 'echter', ok: 1 }, { t: 'zelfs', f: 'signaal' }, { t: 'steeds', f: 'signaal' }, { t: 'tijdelijk', f: 'signaal' }],
        bw: [0, 1], hint: 'De eerste zin zegt: dijken hoger maken was steeds het antwoord. Welk woord laat zien dat dat niet genoeg was?',
        uitleg: 'Het woord "echter" betekent hier "maar". Eerst: dijken hoger maken was het antwoord. Maar in 1993 en 1995 hielden de dijken het bijna niet meer.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin waarin de schrijver een eigen mening geeft.',
        ok: [[4, 2]], al: 4,
        hint: 'Zoek woorden als "ik vind" of "volgens mij".',
        uitleg: '"Volgens mij" laat zien dat de schrijver zijn eigen mening geeft. De andere zinnen in alinea 5 zijn feiten.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welk argument gebruiken de voorstanders van de plannen?',
        o: [{ t: 'De maatregelen beschermen een veel grotere groep mensen.', ok: 1 }, { t: 'Sommige bewoners moesten verhuizen.', f: 'omgekeerd' }, { t: 'In 1995 stonden de rivieren erg hoog.', f: 'deel' }, { t: 'Bij Nijmegen ontstond een eiland.', f: 'deel' }],
        bw: [3, 3], hint: 'Zoek in alinea 4 het woord "Voorstanders".',
        uitleg: 'Voorstanders wezen erop dat veel meer mensen beschermd worden. Dat bewoners moesten verhuizen, is juist een argument van de tegenstanders.' }
    ] }
];

// ===================== Korte oefenteksten =====================
// Voor de vergelijkbare opgave na een fout en voor het herhalen. Eén alinea, één vraag, één deelvaardigheid.
const BL_MICRO = [
  // ---------- niveau 3 (groep 5) ----------
  { id: 'ma-verw-1', niv: 3, vh: 'verwijzen', al: [['Lotte heeft een nieuwe hamster.', 'Hij heet Pluis.', 'Elke avond rent hij in zijn rad.', 'Lotte hoort het geratel tot laat in de avond.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "Hij" in zin 2 naar verwijst.', ok: [[0, 0, 'hamster']],
      hint: 'Lees de eerste zin. Wie heeft een naam nodig?', uitleg: 'Lotte heeft een hamster. Die hamster heet Pluis, dus "Hij" is de hamster.' } },
  { id: 'ma-verw-2', niv: 3, vh: 'verwijzen', al: [['In de bibliotheek is een leeshoek met grote kussens.', 'Daar zitten kinderen na school vaak te lezen.', 'Ze mogen er ook spelletjes doen.']],
    q: { vorm: 'mc', v: 'Waar zitten de kinderen te lezen?', o: [{ t: 'In de leeshoek', ok: 1 }, { t: 'Op school', f: 'verwijs' }, { t: 'Thuis', f: 'eigen' }, { t: 'Op de kussens buiten', f: 'eigen' }], bw: [0, 0],
      hint: '"Daar" wijst naar een plek in de zin ervoor.', uitleg: 'De zin ervoor noemt de leeshoek. "Daar" wijst naar die leeshoek.' } },
  { id: 'ma-verw-3', niv: 3, vh: 'verwijzen', al: [['Opa en Jesse gingen vissen bij de vijver.', 'Na een uur trok er iets aan de lijn.', 'Het was een grote karper.', 'Jesse maakte er snel een foto van.', 'Daarna zette opa hem voorzichtig terug in het water.']],
    q: { vorm: 'klik', doel: 'woord', v: 'In de laatste zin staat "hem". Klik op het woord waar "hem" naar verwijst.', ok: [[0, 2, 'karper']],
      hint: 'Wat zette opa terug in het water?', uitleg: 'Opa zette de vis terug. Die vis was een karper, dus "hem" is de karper.' } },
  { id: 'ma-sign-1', niv: 3, vh: 'signaal', al: [['Sem wilde buiten voetballen.', 'Maar het regende heel hard.', 'Daarom bleef hij binnen en bouwde hij een hut van dekens.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wat Sem deed omdat het regende.', ok: [[0, 2]],
      hint: 'Zoek een woord dat een gevolg aankondigt.', uitleg: '"Daarom" geeft het gevolg van de regen: Sem bleef binnen.' } },
  { id: 'ma-sign-2', niv: 3, vh: 'signaal', al: [['Een egel slaapt de hele winter.', 'In de herfst eet hij daarom extra veel slakken en kevers.', 'Zo bouwt hij een laagje vet op.']],
    q: { vorm: 'mc', v: 'Waarom eet een egel in de herfst extra veel?', o: [{ t: 'Omdat hij de hele winter slaapt', ok: 1 }, { t: 'Omdat er dan veel slakken zijn', f: 'eigen' }, { t: 'Omdat hij het koud heeft', f: 'eigen' }, { t: 'Omdat hij in de herfst wakker wordt', f: 'omgekeerd' }], bw: [0, 1],
      hint: 'In zin 2 staat "daarom". Lees de zin ervoor.', uitleg: '"Daarom" wijst naar de reden in de zin ervoor: de egel slaapt de hele winter. Dan kan hij niet eten.' } },
  { id: 'ma-sign-3', niv: 3, vh: 'signaal', al: [['Eerst giet je melk in een pan.', 'Daarna verwarm je de melk op een laag vuur.', 'Ten slotte roer je er twee blokjes chocola door.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wat je als laatste doet.', ok: [[0, 2]],
      hint: 'Zoek een woord dat het einde aankondigt.', uitleg: '"Ten slotte" betekent: als laatste.' } },
  { id: 'ma-woord-1', niv: 3, vh: 'woord', al: [['Op de boerderij staat een grote silo.', 'Een silo is een hoge, ronde toren waarin de boer voer voor zijn koeien bewaart.', 'Zo blijft het voer de hele winter droog.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een silo is.', ok: [[0, 1]],
      hint: 'Zoek een zin die begint met "Een silo is".', uitleg: 'De zin "Een silo is een hoge, ronde toren …" legt het woord uit.' } },
  { id: 'ma-woord-2', niv: 3, vh: 'woord', al: [['Mila was zenuwachtig voor haar spreekbeurt.', 'Haar handen trilden en haar buik voelde raar.', 'Toen ze klaar was, kreeg ze een groot applaus en was ze opgelucht.']],
    q: { vorm: 'mc', v: 'Wat betekent "zenuwachtig"?', o: [{ t: 'Een beetje bang en gespannen', ok: 1 }, { t: 'Heel blij', f: 'eigen' }, { t: 'Moe en slaperig', f: 'eigen' }, { t: 'Ziek', f: 'letterlijk' }], bw: [0, 1],
      hint: 'Lees zin 2. Hoe voelde Mila zich in haar lijf?', uitleg: 'Trillende handen en een raar gevoel in je buik horen bij spanning. Mila was dus gespannen, niet ziek.' } },
  { id: 'ma-woord-3', niv: 3, vh: 'woord', al: [['De klas ging op excursie naar een kaasboerderij.', 'Op zo’n uitstapje leer je dingen buiten de school.', 'De kinderen zagen hoe de boer kaas maakte.']],
    q: { vorm: 'mc', v: 'Wat is een excursie?', o: [{ t: 'Een uitstapje om iets te leren', ok: 1 }, { t: 'Een soort kaas', f: 'letterlijk' }, { t: 'Een les in de klas', f: 'omgekeerd' }, { t: 'Een boerderij', f: 'letterlijk' }], bw: [0, 1],
      hint: 'In zin 2 wordt een ander woord voor excursie gebruikt.', uitleg: '"Zo’n uitstapje" in zin 2 wijst terug naar de excursie. Een excursie is dus een uitstapje om iets te leren.' } },
  { id: 'ma-stru-1', niv: 3, vh: 'structuur', al: [['Een poes kun je op veel manieren blij maken.', 'Ze speelt graag met een balletje of een touwtje.', 'Ze ligt graag op een warme plek in de zon.', 'En ze vindt het fijn als je haar rustig aait.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waar de hele alinea over gaat.', ok: [[0, 0]],
      hint: 'Welke zin vat de andere zinnen samen?', uitleg: 'De eerste zin zegt het: je kunt een poes op veel manieren blij maken. De andere zinnen noemen die manieren.' } },
  { id: 'ma-stru-2', niv: 3, vh: 'structuur', al: [['Een vlinder begint als een klein eitje.', 'Uit het eitje komt een rups, die heel veel blaadjes eet.', 'Daarna maakt de rups een pop.', 'In die pop verandert hij langzaam.', 'Ten slotte kruipt er een vlinder uit.']],
    q: { vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?', o: [{ t: 'In de volgorde waarin het gebeurt', ok: 1 }, { t: 'Een probleem met een oplossing', f: 'structuur' }, { t: 'Twee dingen die vergeleken worden', f: 'structuur' }, { t: 'Een mening met redenen', f: 'structuur' }],
      hint: 'Let op woorden als "daarna" en "ten slotte".', uitleg: 'Eitje, rups, pop, vlinder: de tekst vertelt het in de volgorde van de tijd. "Daarna" en "ten slotte" laten dat zien.' } },
  { id: 'ma-stru-3', niv: 3, vh: 'structuur', al: [['Fietsen is goed voor je.', 'Je lijf wordt er sterk van.', 'Je komt buiten in de frisse lucht.', 'En je kunt zelf naar je vrienden toe.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de kernzin: de zin die zegt waar het om gaat.', ok: [[0, 0]],
      hint: 'De andere zinnen geven redenen. Waarvoor?', uitleg: 'De kernzin is "Fietsen is goed voor je." De andere zinnen zeggen waarom.' } },
  { id: 'ma-inf-1', niv: 3, vh: 'infereren', al: [['Daan kwam binnen met een rode neus en natte schoenen.', 'Hij trok zijn wanten uit en wreef in zijn handen.', '"Mag ik warme chocolademelk?" vroeg hij.']],
    q: { vorm: 'mc', v: 'Wat voor weer was het buiten waarschijnlijk?', o: [{ t: 'Koud en nat', ok: 1 }, { t: 'Warm en zonnig', f: 'omgekeerd' }, { t: 'Droog en warm', f: 'eigen' }, { t: 'Dat kun je niet weten', f: 'letterlijk' }], bw: [0, 0],
      hint: 'Het weer staat er niet letterlijk. Welke aanwijzingen zie je?', uitleg: 'Een rode neus, wanten en warme chocolademelk wijzen op kou. Natte schoenen wijzen op regen of sneeuw.' } },
  { id: 'ma-inf-2', niv: 3, vh: 'infereren', al: [['Oma zette de taart op tafel.', 'Er stonden negen kaarsjes op.', 'Iedereen begon te zingen voor Noor.']],
    q: { vorm: 'mc', v: 'Wat vierde Noor waarschijnlijk?', o: [{ t: 'Haar negende verjaardag', ok: 1 }, { t: 'Kerst', f: 'eigen' }, { t: 'Dat oma jarig was', f: 'verwijs' }, { t: 'Haar eerste schooldag', f: 'eigen' }], bw: [0, 1],
      hint: 'Combineer de kaarsjes met wie er toegezongen wordt.', uitleg: 'Negen kaarsjes en iedereen zingt voor Noor. Noor werd dus waarschijnlijk negen jaar.' } },
  { id: 'ma-inf-3', niv: 3, vh: 'infereren', al: [['Ilias deed de deur van de koelkast open.', 'Hij zuchtte en deed de deur weer dicht.', 'Toen pakte hij zijn jas en een boodschappentas.']],
    q: { vorm: 'mc', v: 'Wat is er waarschijnlijk aan de hand?', o: [{ t: 'De koelkast was bijna leeg.', ok: 1 }, { t: 'De koelkast was kapot.', f: 'eigen' }, { t: 'Ilias had het koud.', f: 'eigen' }, { t: 'Ilias ging naar school.', f: 'eigen' }], bw: [0, 2],
      hint: 'Wat neemt Ilias mee? Waar ga je daarmee naartoe?', uitleg: 'Hij zucht bij de koelkast en pakt een boodschappentas. Hij gaat dus boodschappen doen: er was te weinig eten.' } },
  { id: 'ma-bew-1', niv: 3, vh: 'bewaken', al: [['Een giraf is het hoogste dier op aarde.', 'Met zijn lange nek kan hij bij de bladeren hoog in de bomen.', 'Een giraf woont in de zee en zwemt de hele dag.', 'Hij eet vooral blaadjes van de acacia.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Eén zin past niet bij de rest. Klik op die zin.', ok: [[0, 2]],
      hint: 'Lees elke zin en vraag je af: past dit bij een dier dat blaadjes uit bomen eet?', uitleg: 'Een giraf eet blaadjes hoog in de bomen. Dan kan hij niet de hele dag in de zee zwemmen. Die zin past niet.' } },
  { id: 'ma-bew-2', niv: 3, vh: 'bewaken', al: [['In de klas van meester Ruben staan vijf tafelgroepjes.', 'Bij elk groepje staat een plant.', 'Op vrijdag geven de kinderen alle planten water.']],
    q: { vorm: 'wn', v: 'De kinderen geven de planten elke dag water.', ok: 'niet', bw: [0, 2],
      hint: 'Lees de laatste zin precies. Op welke dag?', uitleg: 'Er staat "Op vrijdag". Dat is één dag per week, niet elke dag.' } },
  { id: 'ma-bew-3', niv: 3, vh: 'bewaken', al: [['Fenna gaat in de zomer met haar vader kamperen.', 'Ze nemen een tent, slaapzakken en een kookstel mee.', 'Fenna neemt ook haar knuffel mee.']],
    q: { vorm: 'wn', v: 'Fenna en haar vader gaan naar Frankrijk.', ok: 'staat', bw: null,
      hint: 'Zoek in de tekst waar ze naartoe gaan. Staat het erin?', uitleg: 'De tekst zegt niet waar ze gaan kamperen. Frankrijk kan, maar het staat er niet.' } },

  // ---------- niveau 5 (groep 7) ----------
  { id: 'mb-verw-1', niv: 5, vh: 'verwijzen', al: [['De gemeente wil een nieuw fietspad aanleggen langs de rivier.', 'Omwonenden zijn daar niet allemaal blij mee.', 'Zij vrezen dat het er drukker wordt.', 'De wethouder belooft dat het pad pas komt als er een goed plan voor parkeren ligt.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "Zij" in zin 3 naar verwijst.', ok: [[0, 1, 'Omwonenden']],
      hint: 'Wie zijn er in de zin ervoor niet blij?', uitleg: '"Zij" wijst terug naar de omwonenden: de mensen die bij de rivier wonen.' } },
  { id: 'mb-verw-2', niv: 5, vh: 'verwijzen', al: [['In de winter van 1944 op 1945 was er in het westen van Nederland bijna geen eten.', 'Deze periode staat bekend als de Hongerwinter.', 'Mensen aten zelfs bloembollen om te overleven.']],
    q: { vorm: 'mc', v: 'Waar verwijst "Deze periode" naar?', o: [{ t: 'De winter van 1944 op 1945', ok: 1 }, { t: 'De hele Tweede Wereldoorlog', f: 'eigen' }, { t: 'De tijd dat mensen bloembollen kweekten', f: 'eigen' }, { t: 'Het westen van Nederland', f: 'verwijs' }], bw: [0, 0],
      hint: 'Een periode is een stuk tijd. Welk stuk tijd wordt in zin 1 genoemd?', uitleg: 'Zin 1 noemt de winter van 1944 op 1945. "Deze periode" verwijst naar die winter. Het westen is een plek, geen periode.' } },
  { id: 'mb-verw-3', niv: 5, vh: 'verwijzen', al: [['Koala’s eten bijna alleen bladeren van de eucalyptus.', 'Die bladeren bevatten weinig voedingsstoffen.', 'Daarom slapen deze dieren tot wel achttien uur per dag.', 'Zo sparen ze energie.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "deze dieren" naar verwijst.', ok: [[0, 0, 'Koala’s']],
      hint: 'Over welk dier gaat de tekst?', uitleg: 'De tekst gaat over koala’s. "Deze dieren" is een ander woord voor koala’s.' } },
  { id: 'mb-sign-1', niv: 5, vh: 'signaal', al: [['Elektrische auto’s stoten tijdens het rijden geen uitlaatgassen uit.', 'Toch zijn ze niet helemaal schoon.', 'Voor de batterij zijn namelijk metalen nodig die in mijnen worden gewonnen.', 'Bovendien komt de stroom niet altijd uit zon of wind.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het signaalwoord dat een tegenstelling aangeeft.', ok: [[0, 1, 'Toch']],
      hint: 'Zin 1 zegt iets goeds. Welk woord draait dat om?', uitleg: '"Toch" geeft een tegenstelling: ze stoten geen uitlaatgassen uit, maar zijn toch niet helemaal schoon.' } },
  { id: 'mb-sign-2', niv: 5, vh: 'signaal', al: [['Sinds de school een moestuin heeft, eten veel leerlingen meer groente.', 'Ze hebben de groente namelijk zelf gezaaid en verzorgd.', 'Kinderen proeven eerder iets wat ze zelf hebben gekweekt.']],
    q: { vorm: 'mc', v: 'Welk verband geeft "namelijk" in zin 2 aan?', o: [{ t: 'Een reden of uitleg', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een voorwaarde', f: 'signaal' }, { t: 'Een volgorde in de tijd', f: 'signaal' }], bw: [0, 1],
      hint: 'Zin 2 zegt waarom iets uit zin 1 gebeurt.', uitleg: '"Namelijk" kondigt een reden aan: leerlingen eten meer groente, want ze hebben die zelf gekweekt.' } },
  { id: 'mb-sign-3', niv: 5, vh: 'signaal', al: [['Je mag de schoolbibliotheek gebruiken, mits je de boeken op tijd terugbrengt.', 'Wie te laat is, mag een week lang niets lenen.', 'Ben je een boek kwijt, dan meld je dat bij de mediathecaris.']],
    q: { vorm: 'mc', v: 'Wat betekent "mits" in zin 1?', o: [{ t: 'Op voorwaarde dat', ok: 1 }, { t: 'Omdat', f: 'signaal' }, { t: 'Hoewel', f: 'signaal' }, { t: 'Daarna', f: 'signaal' }], bw: [0, 0],
      hint: 'Mag je de bibliotheek altijd gebruiken, of alleen als je iets doet?', uitleg: '"Mits" geeft een voorwaarde: je mag de bibliotheek gebruiken als je de boeken op tijd terugbrengt.' } },
  { id: 'mb-woord-1', niv: 5, vh: 'woord', al: [['De bouw van de brug liep vertraging op.', 'Door de strenge vorst kon het beton niet goed uitharden.', 'De aannemer verwacht dat de brug drie weken later opengaat dan gepland.']],
    q: { vorm: 'mc', v: 'Wat betekent "vertraging oplopen" hier?', o: [{ t: 'Later klaar zijn dan gepland', ok: 1 }, { t: 'Sneller klaar zijn dan gepland', f: 'omgekeerd' }, { t: 'Helemaal stoppen met bouwen', f: 'eigen' }, { t: 'Kapotgaan door de vorst', f: 'deel' }], bw: [0, 2],
      hint: 'De laatste zin zegt wanneer de brug opengaat.', uitleg: 'De brug gaat drie weken later open dan gepland. Vertraging oplopen betekent dus: later klaar zijn.' } },
  { id: 'mb-woord-2', niv: 5, vh: 'woord', al: [['Steeds meer bedrijven laten hun spullen per schip vervoeren in plaats van per vrachtwagen.', 'Een schip kan in één keer een enorme lading meenemen.', 'Dat is goedkoper en vaak ook beter voor het milieu.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord dat betekent: alle spullen die in één keer worden vervoerd.', ok: [[0, 1, 'lading']],
      hint: 'Zoek in zin 2 wat een schip meeneemt.', uitleg: 'Een lading is alles wat een schip of vrachtwagen in één keer vervoert.' } },
  { id: 'mb-woord-3', niv: 5, vh: 'woord', al: [['De burgemeester was sceptisch over het plan voor een skatebaan.', 'Hij betwijfelde of er genoeg jongeren gebruik van zouden maken.', 'Pas toen tweehonderd jongeren een petitie tekenden, veranderde hij van mening.']],
    q: { vorm: 'mc', v: 'Wat betekent "sceptisch" in zin 1?', o: [{ t: 'Twijfelend, niet overtuigd', ok: 1 }, { t: 'Enthousiast', f: 'omgekeerd' }, { t: 'Boos', f: 'eigen' }, { t: 'Onverschillig, het maakte hem niet uit', f: 'eigen' }], bw: [0, 1],
      hint: 'Zin 2 legt uit wat de burgemeester dacht.', uitleg: 'Zin 2 zegt dat hij twijfelde. Wie sceptisch is, twijfelt of iets wel goed is.' } },
  { id: 'mb-stru-1', niv: 5, vh: 'structuur', al: [['Een goede nachtrust is belangrijk voor je schoolprestaties.', 'Tijdens je slaap slaan je hersenen op wat je overdag hebt geleerd.', 'Wie te weinig slaapt, kan zich de volgende dag slechter concentreren.', 'Ook je humeur wordt er vaak slechter van.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de kernzin van deze alinea.', ok: [[0, 0]],
      hint: 'Welke zin zegt het belangrijkste? De andere zinnen onderbouwen die.', uitleg: 'De kernzin is de eerste zin. De andere zinnen leggen uit waarom slaap belangrijk is voor school.' } },
  { id: 'mb-stru-2', niv: 5, vh: 'structuur', al: [['Aan het begin van de twintigste eeuw was de Zuiderzee nog een open binnenzee.', 'Bij stormen liepen de dorpen langs de kust vaak onder water.', 'Daarom werd de Afsluitdijk aangelegd, die in 1932 werd gesloten.', 'Sindsdien heet het water achter de dijk het IJsselmeer.']],
    q: { vorm: 'mc', v: 'Welke tekststructuur heeft deze alinea?', o: [{ t: 'Probleem en oplossing', ok: 1 }, { t: 'Een vergelijking', f: 'structuur' }, { t: 'Een mening met argumenten', f: 'structuur' }, { t: 'Een opsomming van voorbeelden', f: 'structuur' }], bw: [0, 2],
      hint: 'Wat ging er mis, en wat deden mensen daaraan?', uitleg: 'Het probleem: dorpen liepen onder water. De oplossing: de Afsluitdijk. "Daarom" verbindt die twee.' } },
  { id: 'mb-stru-3', niv: 5, vh: 'structuur', al: [['Een kraai en een raaf lijken op elkaar, maar er zijn duidelijke verschillen.', 'Een raaf is veel groter dan een kraai.', 'Daarnaast heeft een raaf een zwaardere snavel.', 'Ook de roep verschilt: een kraai krast, een raaf maakt een diep, rollend geluid.']],
    q: { vorm: 'mc', v: 'Welke tekststructuur heeft deze alinea?', o: [{ t: 'Een vergelijking', ok: 1 }, { t: 'Probleem en oplossing', f: 'structuur' }, { t: 'Oorzaak en gevolg', f: 'structuur' }, { t: 'Een volgorde in de tijd', f: 'structuur' }], bw: [0, 0],
      hint: 'Hoeveel dingen worden er besproken? Wat doet de tekst ermee?', uitleg: 'De tekst bespreekt twee vogels en noemt verschillen. Dat is een vergelijking.' } },
  { id: 'mb-inf-1', niv: 5, vh: 'infereren', al: [['Toen de bel ging, pakte Yara snel haar tas.', 'Ze keek nog één keer naar het rapport in haar hand en glimlachte.', 'Thuis rende ze meteen naar de keuken om het aan haar vader te laten zien.']],
    q: { vorm: 'mc', v: 'Wat kun je afleiden over het rapport van Yara?', o: [{ t: 'Yara was blij met haar rapport.', ok: 1 }, { t: 'Yara had een slecht rapport.', f: 'omgekeerd' }, { t: 'Het rapport was van haar vader.', f: 'verwijs' }, { t: 'Yara moest het rapport inleveren.', f: 'eigen' }], bw: [0, 1],
      hint: 'Wat doet Yara als ze naar het rapport kijkt? En thuis?', uitleg: 'Ze glimlacht en rent naar huis om het te laten zien. Dat doe je als je blij bent met je rapport.' } },
  { id: 'mb-inf-2', niv: 5, vh: 'infereren', al: [['De bakker zette om vijf uur ’s ochtends de ovens aan.', 'Om zeven uur stonden de eerste klanten al voor de deur.', 'Om negen uur waren alle croissants op.']],
    q: { vorm: 'mc', v: 'Wat kun je hieruit afleiden?', o: [{ t: 'De croissants waren populair bij de klanten.', ok: 1 }, { t: 'De bakker had te veel croissants gebakken.', f: 'omgekeerd' }, { t: 'De winkel ging om negen uur dicht.', f: 'eigen' }, { t: 'De ovens waren kapot.', f: 'eigen' }], bw: [0, 2],
      hint: 'Wat betekent het als iets al na twee uur op is?', uitleg: 'Al om negen uur was alles verkocht. Veel klanten wilden dus croissants: ze waren populair.' } },
  { id: 'mb-inf-3', niv: 5, vh: 'infereren', al: [['Bij de ingang van het park staat een bord: honden aan de lijn.', 'Toch rent er een hond los over het gras.', 'Een parkwachter loopt met een boekje in zijn hand naar de eigenaar toe.']],
    q: { vorm: 'mc', v: 'Wat gaat de parkwachter waarschijnlijk doen?', o: [{ t: 'De eigenaar aanspreken op de regel, of een boete geven', ok: 1 }, { t: 'Met de hond spelen', f: 'eigen' }, { t: 'Het bord weghalen', f: 'eigen' }, { t: 'Vragen hoe laat het is', f: 'eigen' }], bw: [0, 2],
      hint: 'Combineer het bord met wat de hond doet.', uitleg: 'Op het bord staat een regel en de hond houdt zich er niet aan. Een parkwachter met een boekje gaat daar waarschijnlijk iets van zeggen.' } },
  { id: 'mb-bew-1', niv: 5, vh: 'bewaken', al: [['Een walvis is geen vis, maar een zoogdier.', 'Hij ademt met longen en moet daarom regelmatig naar boven om lucht te halen.', 'Een jonge walvis drinkt melk bij zijn moeder.', 'Een walvis haalt adem met kieuwen, net als een vis.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Eén zin spreekt de rest van de tekst tegen. Klik op die zin.', ok: [[0, 3]],
      hint: 'Waarmee ademt een walvis volgens zin 2?', uitleg: 'Zin 2 zegt dat een walvis met longen ademt. De laatste zin zegt kieuwen. Die zinnen spreken elkaar tegen.' } },
  { id: 'mb-bew-2', niv: 5, vh: 'bewaken', al: [['In een klas van 28 leerlingen vroeg juf Esra wie er in de vakantie een boek had gelezen.', 'Twintig leerlingen staken hun vinger op.', 'De anderen vertelden dat ze vooral buiten hadden gespeeld.']],
    q: { vorm: 'wn', v: 'Iedereen in de klas had in de vakantie een boek gelezen.', ok: 'niet', bw: [0, 1],
      hint: 'Hoeveel leerlingen zijn er, en hoeveel staken hun vinger op?', uitleg: 'Er zijn 28 leerlingen en twintig staken hun vinger op. Acht leerlingen lazen dus geen boek.' } },
  { id: 'mb-bew-3', niv: 5, vh: 'bewaken', al: [['Het museum is open van dinsdag tot en met zondag.', 'Kinderen tot twaalf jaar mogen gratis naar binnen.', 'In de zomervakantie is er elke middag een speurtocht.']],
    q: { vorm: 'wn', v: 'Het museum heeft een café met een terras.', ok: 'staat', bw: null,
      hint: 'Zoek in de tekst iets over een café.', uitleg: 'Er staat niets over een café in de tekst. Misschien is het er wel, maar dat kun je uit deze tekst niet weten.' } },
  { id: 'mb-krit-1', niv: 5, vh: 'kritisch', al: [['Het schoolplein krijgt in de zomervakantie meer groen.', 'Er komen bomen, een moestuin en een waterpomp.', 'Volgens mij wordt het daardoor het mooiste schoolplein van de stad.', 'De werkzaamheden duren zes weken.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin met een mening.', ok: [[0, 2]],
      hint: 'Een mening kun je niet controleren. Welke zin is wat iemand vindt?', uitleg: '"Volgens mij" laat zien dat het een mening is. Of iets het mooiste is, kun je niet meten.' } },
  { id: 'mb-krit-2', niv: 5, vh: 'kritisch', al: [['Rond 21 juni is de dag in Nederland het langst van het jaar.', 'De zon komt dan al voor zes uur ’s ochtends op.', 'Iedereen zou die dag vrij moeten krijgen.']],
    q: { vorm: 'mc', v: 'Welke zin is een mening?', o: [{ t: 'Iedereen zou die dag vrij moeten krijgen.', ok: 1 }, { t: 'Rond 21 juni is de dag het langst van het jaar.', f: 'kritisch' }, { t: 'De zon komt dan al voor zes uur op.', f: 'kritisch' }, { t: 'Geen enkele zin; het zijn allemaal feiten.', f: 'kritisch' }], bw: [0, 2],
      hint: 'Welke zin kun je niet nakijken in een boek of op een kalender?', uitleg: 'De lengte van de dag en de tijd van zonsopkomst kun je controleren. Dat iedereen vrij zou moeten krijgen, is wat iemand vindt.' } },
  { id: 'mb-krit-3', niv: 5, vh: 'kritisch', al: [['De gemeente wil op zaterdag de winkelstraat autovrij maken.', 'Winkeliers zijn bang dat er dan minder klanten komen.', 'Fietsers en wandelaars zijn juist blij, omdat het veiliger wordt.']],
    q: { vorm: 'mc', v: 'Welk argument geven de winkeliers?', o: [{ t: 'Er komen dan misschien minder klanten.', ok: 1 }, { t: 'Het wordt veiliger in de straat.', f: 'omgekeerd' }, { t: 'De straat wordt op zaterdag autovrij.', f: 'deel' }, { t: 'Fietsers en wandelaars zijn blij.', f: 'omgekeerd' }], bw: [0, 1],
      hint: 'Zoek de zin die over winkeliers gaat.', uitleg: 'De winkeliers zijn bang voor minder klanten. Dat het veiliger wordt, is het argument van fietsers en wandelaars.' } }
];

// ===================== Fase 2 (7-12-2026): thema Verkeer, niveautoets, gatentekst en ordenen =====================
// Gatentekst (gat): het woord q.woord is uit zin q.plek gehaald; het kind kiest het goede woord.
// Ordenen (orden): alleen bij korte teksten; de zinnen van de enige alinea staan door elkaar.
// Verkeersregels nagekeken op 7-12-2026 (RVV 1990, Rijksoverheid, VVN): fietsverlichting, gelijkwaardig kruispunt,
// haaientanden, dode hoek, verbod op mobiel vasthouden op de fiets sinds 1 juli 2019.
BL_THEMAS.push({ id: 'verkeer', naam: 'Veilig in het verkeer', ic: '🚲', zin: 'Wat moet je weten om veilig te fietsen?' });

BL_TEKSTEN.push(
  // ===================== VERKEER · niveau 3 (groep 5) =====================
  { id: 'vk-a1', thema: 'verkeer', niv: 3, nr: 1, titel: 'Zien en gezien worden',
    al: [
      ['In de winter is het vaak al donker als je uit school fietst.', 'Dan moet je je fietslicht aanzetten.', 'Voor op je fiets zit een wit of geel lampje.', 'Achter zit een rood lampje.'],
      ['Licht helpt jou om de weg te zien.', 'Maar het belangrijkste is dat anderen jóú zien.', 'Een automobilist ziet een fietser zonder licht vaak pas als het te laat is.', 'Zet je licht dus ook aan als het schemert of mist.'],
      ['Ook reflectoren zijn belangrijk.', 'Dat zijn plaatjes die licht terugkaatsen.', 'Je hebt een rode reflector achter, gele reflectoren op je trappers en reflectie op je wielen.', 'Schijnt een koplamp op je fiets, dan lichten ze fel op.'],
      ['Controleer daarom elke week even of je lampjes het nog doen.', 'Zo kom je veilig thuis.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat reflectoren zijn.',
        ok: [[2, 1]], al: 2,
        hint: 'Het woord staat in alinea 3. Welke zin legt het uit?',
        uitleg: 'Na "Ook reflectoren zijn belangrijk." volgt de uitleg: "Dat zijn plaatjes die licht terugkaatsen."' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat is volgens alinea 2 het belangrijkste van fietslicht?',
        o: [{ t: 'Dat anderen jou zien', ok: 1 }, { t: 'Dat jij de weg ziet', f: 'deel' }, { t: 'Dat je fiets mooi oplicht', f: 'eigen' }, { t: 'Dat het in de winter donker is', f: 'verkeerdeplek' }],
        bw: [1, 1], hint: 'Zoek in alinea 2 het woord "belangrijkste".',
        uitleg: 'Licht helpt jou ook om de weg te zien. Maar de schrijver zegt: "het belangrijkste is dat anderen jóú zien."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "dan lichten ze fel op". Klik op het woord waar "ze" naar verwijst.',
        ok: [[2, 0, 'reflectoren']], al: 2,
        hint: 'Waar gaat alinea 3 over? Wat licht er op als er een koplamp op schijnt?',
        uitleg: 'Alinea 3 gaat over reflectoren. Die kaatsen licht terug, dus "ze" zijn de reflectoren.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 4?', plek: [3, 0], woord: 'daarom',
        o: [{ t: 'daarom', ok: 1 }, { t: 'echter', f: 'signaal' }, { t: 'toen', f: 'signaal' }, { t: 'want', f: 'signaal' }],
        hint: 'De zinnen ervoor zeggen waarom licht zo belangrijk is. Wat volgt daaruit?',
        uitleg: 'Licht en reflectoren zijn belangrijk. Het gevolg is dat je ze elke week controleert. Voor een gevolg past "daarom".' },
      { vh: 'bewaken', vorm: 'wn', v: 'Achter op je fiets moet een wit lampje zitten.', ok: 'niet', bw: [0, 3],
        hint: 'Lees alinea 1 precies. Welke kleur zit voor, en welke achter?',
        uitleg: 'Wit of geel zit voor. Achter zit een rood lampje.' }
    ] },

  { id: 'vk-a2', thema: 'verkeer', niv: 3, nr: 2, titel: 'Wie mag eerst?',
    al: [
      ['Op een kruispunt komen wegen bij elkaar.', 'Soms rijden er van twee kanten tegelijk mensen naartoe.', 'Wie mag er dan als eerste door?', 'Dat staat in de verkeersregels, zodat niemand hoeft te raden.'],
      ['Staan er geen borden en geen strepen op de weg, dan is het een gelijkwaardig kruispunt.', 'Daar geldt een simpele regel: verkeer van rechts gaat voor.', 'Komt er iemand van rechts, dan wacht jij dus.'],
      ['Vaak staan er wel witte driehoekjes op de weg.', 'Die heten haaientanden.', 'Wijzen de punten naar jou toe, dan moet jij iedereen voor laten gaan.', 'Het maakt dan niet uit van welke kant de ander komt.'],
      ['Kijk op een kruispunt altijd links, rechts en nog een keer links.', 'Doe dat ook als je voorrang hebt, want niet iedereen let goed op.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat zijn haaientanden?',
        o: [{ t: 'Witte driehoekjes op de weg', ok: 1 }, { t: 'Borden bij een kruispunt', f: 'eigen' }, { t: 'Scherpe stenen langs de weg', f: 'letterlijk' }, { t: 'Strepen voor een zebrapad', f: 'eigen' }],
        bw: [2, 1], hint: 'Kijk in alinea 3. Welk woord staat er vlak voor "Die heten haaientanden"?',
        uitleg: '"Die heten haaientanden" wijst terug naar de witte driehoekjes in de zin ervoor.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met de regel voor een gelijkwaardig kruispunt.',
        ok: [[1, 1]], al: 1,
        hint: 'Zoek in alinea 2 het woord "regel".',
        uitleg: 'Op een gelijkwaardig kruispunt geldt: verkeer van rechts gaat voor.' },
      { vh: 'infereren', vorm: 'wn', v: 'De haaientanden wijzen naar jou. Een auto komt van links. Jij mag eerst.', ok: 'niet', bw: [2, 3],
        hint: 'Lees de laatste zin van alinea 3.',
        uitleg: 'Bij haaientanden laat jij iedereen voorgaan, van welke kant de ander ook komt. Dus ook als hij van links komt.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 4?', plek: [3, 1], woord: 'want',
        o: [{ t: 'want', ok: 1 }, { t: 'maar', f: 'signaal' }, { t: 'daarna', f: 'signaal' }, { t: 'dus', f: 'signaal' }],
        hint: 'Het tweede deel van de zin geeft een reden. Welk woord hoort bij een reden?',
        uitleg: 'Je moet ook kijken als je voorrang hebt. De reden: niet iedereen let goed op. Een reden begin je met "want".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Daar geldt een simpele regel". Klik op het woord waar "Daar" naar verwijst.',
        ok: [[1, 0, 'kruispunt']], al: 1,
        hint: 'Over welke plek gaat de zin ervoor?',
        uitleg: 'De zin ervoor gaat over een gelijkwaardig kruispunt. Op die plek geldt de regel.' }
    ] },

  { id: 'vk-a3', thema: 'verkeer', niv: 3, nr: 3, titel: 'Pas op voor de dode hoek',
    al: [
      ['Een vrachtwagenchauffeur zit hoog in zijn cabine.', 'Hij heeft veel spiegels, maar toch kan hij niet alles zien.', 'Vlak naast en vlak voor de vrachtwagen zijn plekken die hij niet ziet.', 'Zo’n plek heet een dode hoek.'],
      ['Vooral rechts naast de vrachtwagen is het gevaarlijk.', 'Slaat de vrachtwagen rechtsaf, dan kan hij een fietser raken die daar staat.', 'De chauffeur heeft die fietser dan niet gezien.', 'Zulke ongelukken gebeuren helaas nog elk jaar.'],
      ['Wacht je bij een kruispunt naast een vrachtwagen?', 'Blijf dan een eindje achter de vrachtwagen staan.', 'Of zorg dat je ver genoeg ervoor staat, zodat de chauffeur je goed ziet.', 'Kun jij de chauffeur in zijn spiegel zien, dan ziet hij jou meestal ook.', 'Wacht dus nooit vlak rechts naast een vrachtwagen.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een dode hoek is.',
        ok: [[0, 2], [0, 3]], al: 0,
        hint: 'Zoek in alinea 1 de plekken die de chauffeur niet kan zien.',
        uitleg: 'Een dode hoek is een plek naast of voor de vrachtwagen die de chauffeur niet kan zien.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat alinea 3 over?',
        o: [{ t: 'Wat jij kunt doen om veilig te blijven', ok: 1 }, { t: 'Waarom de chauffeur hoog zit', f: 'verkeerdeplek' }, { t: 'Hoeveel spiegels een vrachtwagen heeft', f: 'eigen' }, { t: 'Wat er gebeurt als een vrachtwagen rechtsaf slaat', f: 'verkeerdeplek' }],
        hint: 'Alinea 3 geeft tips. Voor wie zijn die tips?',
        uitleg: 'Alinea 3 zegt wat jij als fietser kunt doen: achter de vrachtwagen blijven of ver genoeg ervoor staan.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Zo’n plek heet een dode hoek." Klik in alinea 1 op het woord waar "Zo’n plek" naar verwijst.',
        ok: [[0, 2, 'plekken']], al: 0,
        hint: 'Kijk in de zin vlak ervoor. Over welke plekken gaat die zin?',
        uitleg: '"Zo’n plek" verwijst naar de plekken naast en voor de vrachtwagen die de chauffeur niet ziet.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom is het gevaarlijk om rechts naast een vrachtwagen te wachten?',
        o: [{ t: 'De chauffeur kan je niet zien en je raken als hij rechtsaf slaat.', ok: 1 }, { t: 'De vrachtwagen rijdt heel hard weg.', f: 'eigen' }, { t: 'Je kunt het stoplicht dan niet zien.', f: 'eigen' }, { t: 'Vrachtwagens slaan nooit rechtsaf.', f: 'omgekeerd' }],
        bw: [1, 1], hint: 'Combineer alinea 1 (wat de chauffeur niet ziet) met alinea 2 (wat de vrachtwagen doet).',
        uitleg: 'Rechts naast de vrachtwagen ligt een dode hoek. Slaat hij rechtsaf, dan raakt hij misschien een fietser die hij niet heeft gezien.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een vrachtwagenchauffeur heeft maar één spiegel.', ok: 'niet', bw: [0, 1],
        hint: 'Wat staat er in alinea 1 over de spiegels?',
        uitleg: 'In alinea 1 staat: "Hij heeft veel spiegels". Dus niet maar één.' }
    ] },

  // ===================== VERKEER · niveau 5 (groep 7) =====================
  { id: 'vk-b1', thema: 'verkeer', niv: 5, nr: 1, titel: 'Waarom een rotonde veiliger is',
    al: [
      ['Vroeger had bijna elk dorp een gewoon kruispunt in het midden.', 'Tegenwoordig zie je op veel van die plekken een rotonde.', 'Daar is een goede reden voor: op een rotonde gebeuren minder ernstige ongelukken.'],
      ['Dat komt in de eerste plaats door de snelheid.', 'Omdat je om het middeneiland heen moet sturen, moet je afremmen.', 'Bij een lage snelheid is een botsing veel minder zwaar.', 'Ook fietsers en voetgangers hebben daar voordeel van.'],
      ['Bovendien rijdt iedereen op een rotonde dezelfde kant op.', 'Op een kruispunt kunnen auto’s elkaar van voren of van opzij raken.', 'Op een rotonde kan dat nauwelijks, waardoor er minder gevaarlijke punten zijn.'],
      ['Let wel op: op de meeste rotondes heeft het verkeer óp de rotonde voorrang.', 'Dat zie je aan de haaientanden bij de ingang.', 'Toch is dat niet overal zo, dus kijk altijd goed naar de borden en de strepen.'],
      ['Verkeerskundigen zien de rotonde als een van de veiligste oplossingen voor een kruising.', 'Daarom liggen er in Nederland inmiddels duizenden.', 'Een nadeel is wel dat een rotonde veel meer ruimte nodig heeft dan een gewoon kruispunt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke vraag beantwoordt deze tekst vooral?',
        o: [{ t: 'Waarom is een rotonde veiliger dan een kruispunt?', ok: 1 }, { t: 'Hoe bouw je een rotonde?', f: 'eigen' }, { t: 'Wie heeft voorrang op een kruispunt?', f: 'deel' }, { t: 'Hoeveel rotondes zijn er in Nederland?', f: 'eigen' }],
        hint: 'Kijk naar de titel en naar de laatste zin van alinea 1.',
        uitleg: 'De titel en alinea 1 stellen de vraag. Alinea 2 en 3 geven twee redenen. Alinea 4 geeft een waarschuwing en alinea 5 een nadeel.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'zin', v: 'Alinea 2 begint met "Dat komt". Klik op de zin waar "Dat" naar verwijst.',
        ok: [[0, 2]], al: 0,
        hint: '"Dat" wijst terug naar het einde van alinea 1.',
        uitleg: '"Dat" verwijst naar het feit dat er op een rotonde minder ernstige ongelukken gebeuren.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 0], woord: 'Bovendien',
        o: [{ t: 'Bovendien', ok: 1 }, { t: 'Daarentegen', f: 'signaal' }, { t: 'Kortom', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }],
        hint: 'Alinea 2 gaf een eerste reden. Wat doet alinea 3?',
        uitleg: 'Alinea 3 geeft een tweede reden. Voor iets wat erbij komt, past "Bovendien".' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die een gevolg geeft van het afremmen.',
        ok: [[1, 2]], al: 1,
        hint: 'Je remt af. Wat gebeurt er dan bij een botsing?',
        uitleg: 'Door het afremmen rijd je langzamer, en bij een lage snelheid is een botsing minder zwaar.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Op elke rotonde in Nederland heeft het verkeer op de rotonde voorrang.', ok: 'niet', bw: [3, 2],
        hint: 'Lees alinea 4 helemaal, ook de laatste zin.',
        uitleg: 'Er staat "op de meeste rotondes", en daarna: "Toch is dat niet overal zo." Dus niet op elke rotonde.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zijn er op een rotonde minder botsingen van voren?',
        o: [{ t: 'Iedereen rijdt dezelfde kant op.', ok: 1 }, { t: 'Er staan meer borden.', f: 'eigen' }, { t: 'Er rijden minder auto’s.', f: 'eigen' }, { t: 'Het verkeer op de rotonde heeft voorrang.', f: 'verkeerdeplek' }],
        bw: [2, 0], hint: 'Kijk in alinea 3. Wat is er anders dan op een kruispunt?',
        uitleg: 'Als iedereen dezelfde kant op rijdt, kom je elkaar niet van voren tegen. Daardoor zijn er minder gevaarlijke punten.' }
    ] },

  { id: 'vk-b2', thema: 'verkeer', niv: 5, nr: 2, titel: 'Handen aan het stuur',
    al: [
      ['Sinds 1 juli 2019 mag je op de fiets je telefoon niet meer vasthouden.', 'Dat geldt ook als je stilstaat voor een stoplicht.', 'Word je betrapt, dan krijg je een boete.', 'Voor automobilisten gold zo’n verbod al sinds 2002.'],
      ['De regel kwam er omdat veel fietsers op hun scherm keken in plaats van op de weg.', 'Wie een bericht typt, kijkt al snel een paar seconden niet voor zich uit.', 'In die tijd fiets je al snel tien tot twintig meter zonder iets te zien.', 'Volgens onderzoekers reageren fietsers die met hun telefoon bezig zijn duidelijk later op gevaar.'],
      ['Niet iedereen was meteen enthousiast.', 'Sommige mensen vonden dat de overheid zich te veel bemoeide met wat fietsers doen.', 'Anderen wezen erop dat je met muziek via oordopjes ook minder goed oplet.'],
      ['Een telefoon in een houder op je stuur mag wel.', 'Kijk er dan alleen kort naar, bijvoorbeeld voor de route.', 'Ik vind dat een verstandige oplossing: zo blijven je handen aan het stuur en je ogen op de weg.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Wanneer mag je volgens de tekst je telefoon op de fiets niet vasthouden?',
        o: [{ t: 'Altijd, ook als je stilstaat voor een stoplicht', ok: 1 }, { t: 'Alleen als je hard fietst', f: 'eigen' }, { t: 'Alleen als je een bericht typt', f: 'deel' }, { t: 'Alleen in het donker', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees alinea 1 helemaal, ook de tweede zin.',
        uitleg: 'Je mag je telefoon niet vasthouden. "Dat geldt ook als je stilstaat voor een stoplicht."' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin waarin de schrijver een eigen mening geeft.',
        ok: [[3, 2]], al: 3,
        hint: 'Zoek woorden als "ik vind".',
        uitleg: '"Ik vind dat een verstandige oplossing" is wat de schrijver vindt. Dat is een mening.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 0], woord: 'omdat',
        o: [{ t: 'omdat', ok: 1 }, { t: 'hoewel', f: 'signaal' }, { t: 'zodat', f: 'signaal' }, { t: 'tenzij', f: 'signaal' }],
        hint: 'Het tweede deel van de zin zegt waarom de regel er kwam.',
        uitleg: 'Het tweede deel geeft de reden voor de regel. Een reden leid je in met "omdat".' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met een argument van mensen die tegen de regel waren.',
        ok: [[2, 1]], al: 2,
        hint: 'Alinea 3 gaat over mensen die niet enthousiast waren. Wat vonden zij?',
        uitleg: 'Sommige mensen vonden dat de overheid zich te veel bemoeide met fietsers. Dat is een argument tegen de regel.' },
      { vh: 'infereren', vorm: 'wn', v: 'Wie op de fiets een bericht typt, ziet een stuk van de weg niet.', ok: 'waar', bw: [1, 2],
        hint: 'Combineer de twee laatste zinnen van alinea 2.',
        uitleg: 'Wie typt, kijkt een paar seconden niet voor zich uit. In die tijd fiets je al snel tien tot twintig meter zonder iets te zien.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "betrapt worden" in alinea 1?',
        o: [{ t: 'Gezien worden terwijl je iets doet wat niet mag', ok: 1 }, { t: 'Van je fiets vallen', f: 'eigen' }, { t: 'Een bericht krijgen', f: 'eigen' }, { t: 'Op de trappers gaan staan', f: 'letterlijk' }],
        bw: [0, 2], hint: 'Wat volgt er als je betrapt wordt?',
        uitleg: 'Na het betrappen volgt een boete. Je bent dus gezien terwijl je iets deed wat niet mag.' }
    ] },

  { id: 'vk-b3', thema: 'verkeer', niv: 5, nr: 3, titel: 'Een straat zonder auto’s',
    al: [
      ['Bij veel basisscholen is het ’s ochtends een drukte van belang.', 'Ouders zetten hun kinderen met de auto vlak voor de deur af.', 'Daardoor wordt het voor kinderen die lopen of fietsen juist gevaarlijker.'],
      ['Sommige gemeenten proberen daarom een schoolstraat uit.', 'Bij een schoolstraat mogen er rond het begin en het einde van de schooldag geen auto’s in de straat rijden.', 'Een hek of een paar vrijwilligers houden de straat dan vrij.'],
      ['Voorstanders zeggen dat kinderen zo veiliger en zelfstandiger naar school gaan.', 'Ook is de lucht bij de school schoner als er minder auto’s stationair draaien.'],
      ['Er is ook kritiek.', 'Bewoners van de straat kunnen hun eigen huis op die momenten niet met de auto bereiken.', 'En ouders die verder weg wonen, vrezen dat ze hun kind nu een eind verderop moeten afzetten, waar het ook druk wordt.'],
      ['Of een schoolstraat werkt, verschilt dus per plek.', 'Daarom kiezen gemeenten er vaak voor om het eerst een paar weken te proberen.', 'Pas daarna besluiten ze of de schoolstraat mag blijven.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een schoolstraat is.',
        ok: [[1, 1]], al: 1,
        hint: 'Zoek een zin die begint met "Bij een schoolstraat".',
        uitleg: 'Bij een schoolstraat mogen er rond het begin en het einde van de schooldag geen auto’s in de straat rijden.' },
      { vh: 'structuur', vorm: 'mc', v: 'Welke opbouw heeft deze tekst?',
        o: [{ t: 'Probleem, oplossing, voor- en tegenargumenten, conclusie', ok: 1 }, { t: 'Een verhaal in de volgorde van de tijd', f: 'structuur' }, { t: 'Een vergelijking tussen twee scholen', f: 'structuur' }, { t: 'Alleen argumenten voor een schoolstraat', f: 'deel' }],
        hint: 'Bedenk per alinea in een paar woorden waar hij over gaat.',
        uitleg: 'Alinea 1 is het probleem, alinea 2 de oplossing, alinea 3 de voorstanders, alinea 4 de kritiek en alinea 5 de conclusie.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 5?', plek: [4, 0], woord: 'dus',
        o: [{ t: 'dus', ok: 1 }, { t: 'nooit', f: 'signaal' }, { t: 'daarna', f: 'signaal' }, { t: 'vroeger', f: 'signaal' }],
        hint: 'Alinea 5 trekt een conclusie uit wat ervoor staat.',
        uitleg: 'Er zijn voor- en tegenargumenten. De conclusie is dat het per plek verschilt. Bij een conclusie past "dus".' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een argument van de voorstanders.',
        ok: [[2, 0], [2, 1]], al: 2,
        hint: 'Zoek de alinea die met "Voorstanders" begint.',
        uitleg: 'Voorstanders noemen twee argumenten: kinderen gaan veiliger en zelfstandiger naar school, en de lucht is schoner.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een schoolstraat kan het op een andere plek in de wijk drukker maken.', ok: 'waar', bw: [3, 2],
        hint: 'Lees de laatste zin van alinea 4.',
        uitleg: 'Ouders vrezen dat ze hun kind verderop moeten afzetten, "waar het ook druk wordt". De drukte kan dus verschuiven.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 5 staat: "om het eerst een paar weken te proberen". Wat is "het"?',
        o: [{ t: 'Een schoolstraat', ok: 1 }, { t: 'Met de auto naar school gaan', f: 'verwijs' }, { t: 'Kritiek geven', f: 'verwijs' }, { t: 'De plek', f: 'verwijs' }],
        bw: [4, 0], hint: 'Wat proberen gemeenten volgens alinea 2 uit?',
        uitleg: 'De hele tekst gaat over de schoolstraat. Gemeenten proberen eerst een paar weken een schoolstraat uit.' }
    ] },

  // ===================== NIVEAUTOETS niveau 3 -> 4 =====================
  // Teksten op niveau 4 (groep 6), nergens anders gebruikt. toets: n = de toets om niveau n te verlaten. Geen hints; 80% goed = gehaald.
  { id: 'toets-a1', thema: 'toets', niv: 4, toets: 3, nr: 1, titel: 'Van loopmachine tot fiets',
    al: [
      ['De eerste fiets had geen trappers.', 'In 1817 bedacht de Duitser Karl Drais een houten loopmachine.', 'Je zat erop en zette je af met je voeten, zoals op een loopfietsje.', 'Mensen noemden hem ook wel een draisine.'],
      ['Ongeveer vijftig jaar later kwamen er fietsen met trappers aan het voorwiel.', 'Om sneller te gaan, maakten de bouwers dat voorwiel steeds groter.', 'Zo ontstond de hoge bi, met een enorm voorwiel en een klein achterwiel.', 'Hard rijden kon wel, maar wie viel, viel van grote hoogte.'],
      ['Rond 1885 kwam er een veiliger fiets: twee even grote wielen en een ketting naar het achterwiel.', 'Die fiets was veilig en lijkt al sterk op de fiets van nu.', 'Daardoor werd fietsen iets voor iedereen.', 'Een paar jaar later kwamen er ook banden met lucht erin.'],
      ['Tegenwoordig zijn er in Nederland meer fietsen dan inwoners.', 'Veel kinderen fietsen elke dag naar school.', 'Nederland is echt een fietsland.']
    ],
    vragen: [
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 2], woord: 'Daardoor',
        o: [{ t: 'Daardoor', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }, { t: 'Eerst', f: 'signaal' }],
        hint: '', uitleg: 'Omdat de fiets veiliger werd, ging iedereen fietsen. Dat is een gevolg, dus "Daardoor".' },
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?',
        o: [{ t: 'In de volgorde van de tijd', ok: 1 }, { t: 'Probleem en oplossing', f: 'structuur' }, { t: 'Mening en argumenten', f: 'structuur' }, { t: 'Een vergelijking van twee landen', f: 'structuur' }],
        hint: '', uitleg: 'De tekst begint in 1817, gaat via de hoge bi naar 1885 en eindigt bij nu.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat "Die fiets was veilig". Klik op het woord waar "Die fiets" naar verwijst.',
        ok: [[2, 0, 'fiets']], al: 2, hint: '',
        uitleg: '"Die fiets" verwijst naar de veiligere fiets uit de zin ervoor, met twee even grote wielen.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom was de hoge bi gevaarlijk?',
        o: [{ t: 'Je zat hoog, dus een val was zwaar.', ok: 1 }, { t: 'Hij had geen trappers.', f: 'verkeerdeplek' }, { t: 'Hij was van hout.', f: 'verkeerdeplek' }, { t: 'Hij had een ketting.', f: 'verkeerdeplek' }],
        bw: [1, 3], hint: '', uitleg: 'Door het enorme voorwiel zat je hoog. "Wie viel, viel van grote hoogte."' },
      { vh: 'bewaken', vorm: 'wn', v: 'De loopmachine van Karl Drais had al een ketting.', ok: 'niet', bw: [0, 0],
        hint: '', uitleg: 'De eerste fiets had geen trappers. De ketting kwam pas rond 1885.' }
    ] },

  { id: 'toets-a2', thema: 'toets', niv: 4, toets: 3, nr: 2, titel: 'Waar komt regen vandaan?',
    al: [
      ['Water verdwijnt nooit echt.', 'Als de zon op de zee, een meer of een plas schijnt, verdampt er water.', 'Het wordt dan waterdamp: een gas dat je niet kunt zien.', 'Hoe warmer het is, hoe sneller dat gaat.', 'Ook uit natte was aan de lijn verdampt water.'],
      ['Warme lucht met waterdamp stijgt op.', 'Hoog in de lucht is het kouder.', 'Daar verandert de waterdamp weer in piepkleine druppeltjes.', 'Heel veel van die druppeltjes samen vormen een wolk.', 'Een wolk is dus eigenlijk gewoon water.'],
      ['In een wolk botsen de druppeltjes tegen elkaar en worden ze groter.', 'Als ze te zwaar worden, kan de lucht ze niet meer dragen.', 'Dan vallen ze naar beneden: het regent.', 'Is het heel koud, dan valt er sneeuw of hagel.'],
      ['Het regenwater stroomt via beken en rivieren weer naar zee.', 'Daar begint alles opnieuw.', 'Dat rondje heet de kringloop van het water.', 'Het water dat jij vandaag drinkt, was dus misschien ooit regen in een ander land.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat waterdamp is.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'Na de dubbele punt staat de uitleg: een gas dat je niet kunt zien.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom vallen de druppels volgens alinea 3 naar beneden?',
        o: [{ t: 'Ze worden te zwaar voor de lucht.', ok: 1 }, { t: 'Het wordt warmer in de wolk.', f: 'eigen' }, { t: 'De zon schijnt op de wolk.', f: 'verkeerdeplek' }, { t: 'De wolk stijgt op.', f: 'omgekeerd' }],
        bw: [2, 1], hint: '', uitleg: 'Als de druppels te zwaar worden, kan de lucht ze niet meer dragen. Dan vallen ze.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Daar begint alles opnieuw." Klik op het woord waar "Daar" naar verwijst.',
        ok: [[3, 0, 'zee']], al: 3, hint: '', uitleg: 'Het water stroomt naar zee. Daar, in de zee, verdampt het weer.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Hoog in de lucht is het warmer dan bij de grond.', ok: 'niet', bw: [1, 1],
        hint: '', uitleg: 'In alinea 2 staat: "Hoog in de lucht is het kouder."' },
      { vh: 'structuur', vorm: 'mc', v: 'Welke volgorde beschrijft de tekst?',
        o: [{ t: 'verdampen, wolk, regen, naar zee', ok: 1 }, { t: 'wolk, verdampen, naar zee, regen', f: 'structuur' }, { t: 'regen, verdampen, naar zee, wolk', f: 'structuur' }, { t: 'naar zee, regen, wolk, verdampen', f: 'structuur' }],
        hint: '', uitleg: 'Eerst verdampt het water, dan vormt het een wolk, dan valt het als regen en dan stroomt het naar zee.' }
    ] }
);

// Micro-teksten met de nieuwe vraagvormen: gatentekst (signaalwoorden) en ordenen (structuur).
BL_MICRO.push(
  // ---------- niveau 3 (groep 5) ----------
  { id: 'ma-gat-1', niv: 3, vh: 'signaal', al: [['Het was heel koud buiten.', 'Daarom trok Fleur haar dikke jas aan.', 'Ze deed ook een muts op.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'Daarom',
      o: [{ t: 'Daarom', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Maar', f: 'signaal' }],
      hint: 'Fleur trekt een dikke jas aan. Komt dat door de kou, of gebeurt het ondanks de kou?', uitleg: 'Het was koud. Het gevolg: Fleur trok haar dikke jas aan. Bij een gevolg past "Daarom".' } },
  { id: 'ma-gat-2', niv: 3, vh: 'signaal', al: [['Lars gaat vandaag vroeg naar bed, want morgen moet hij al om zes uur op.', 'Dan gaat hij met de klas op schoolreis.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 0], woord: 'want',
      o: [{ t: 'want', ok: 1 }, { t: 'maar', f: 'signaal' }, { t: 'toen', f: 'signaal' }, { t: 'of', f: 'signaal' }],
      hint: 'Na de lege plek staat waarom Lars vroeg naar bed gaat. Welk woord geeft een reden?', uitleg: 'Lars gaat vroeg naar bed omdat hij morgen vroeg op moet. Dat is een reden, en bij een reden past "want".' } },
  { id: 'ma-gat-3', niv: 3, vh: 'signaal', al: [['Pinguïns zijn vogels.', 'Toch kunnen ze niet vliegen.', 'Ze zijn wel heel goede zwemmers.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'Toch',
      o: [{ t: 'Toch', ok: 1 }, { t: 'Daarom', f: 'signaal' }, { t: 'Daarna', f: 'signaal' }, { t: 'Ook', f: 'signaal' }],
      hint: 'De meeste vogels kunnen vliegen. Is het bij pinguïns hetzelfde of juist anders?', uitleg: 'Je verwacht dat vogels vliegen, maar pinguïns doen dat niet. Bij zo’n tegenstelling past "Toch".' } },
  { id: 'ma-ord-1', niv: 3, vh: 'structuur', al: [['Tim pakt een boterham uit de zak.', 'Hij smeert er boter op.', 'Daarna legt hij er een plak kaas op.', 'Tot slot eet hij de boterham lekker op.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.',
      hint: 'Welke zin noemt Tim bij naam? Let daarna op woorden als "Daarna" en "Tot slot".', uitleg: 'Eerst pakt Tim de boterham, dan smeert hij boter, daarna komt de kaas en tot slot eet hij hem op.' } },
  { id: 'ma-ord-2', niv: 3, vh: 'structuur', al: [['Noor vond een klein katje in het park.', 'Het katje miauwde zielig en had honger.', 'Daarom nam Noor het mee naar huis.', 'Daar kreeg het een bakje kattenvoer.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.',
      hint: 'In welke zin wordt het katje voor het eerst genoemd? Let daarna op "Daarom" en "Daar".', uitleg: 'Eerst vindt Noor het katje, dan zie je dat het honger heeft, daarom neemt ze het mee en thuis krijgt het eten.' } },
  // ---------- niveau 5 (groep 7) ----------
  { id: 'mb-gat-1', niv: 5, vh: 'signaal', al: [['Veel mensen denken dat een tomaat een groente is.', 'Biologen noemen een tomaat echter een vrucht, omdat er zaadjes in zitten.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'echter',
      o: [{ t: 'echter', ok: 1 }, { t: 'bovendien', f: 'signaal' }, { t: 'dus', f: 'signaal' }, { t: 'vervolgens', f: 'signaal' }],
      hint: 'Zeggen de twee zinnen hetzelfde, of spreken ze elkaar tegen?', uitleg: 'Veel mensen zeggen groente, biologen zeggen vrucht. Dat is een tegenstelling, dus past "echter".' } },
  { id: 'mb-gat-2', niv: 5, vh: 'signaal', al: [['In de bult van een kameel zit geen water, maar vet.', 'Dat vet kan zijn lichaam omzetten in energie.', 'Een kameel kan dus lang zonder eten in de woestijn.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 2], woord: 'dus',
      o: [{ t: 'dus', ok: 1 }, { t: 'daarentegen', f: 'signaal' }, { t: 'echter', f: 'signaal' }, { t: 'eerst', f: 'signaal' }],
      hint: 'De laatste zin is een conclusie uit de zinnen ervoor. Welk woord past bij een conclusie?', uitleg: 'Omdat het vet energie geeft, kan de kameel lang zonder eten. Dat is een conclusie, dus past "dus".' } },
  { id: 'mb-gat-3', niv: 5, vh: 'signaal', al: [['Uilen jagen vooral in het donker.', 'Ze kunnen namelijk heel goed horen.', 'Zo vinden ze een muis, ook als ze die niet zien.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'namelijk',
      o: [{ t: 'namelijk', ok: 1 }, { t: 'daarentegen', f: 'signaal' }, { t: 'vervolgens', f: 'signaal' }, { t: 'kortom', f: 'signaal' }],
      hint: 'Zin 2 legt uit waarom uilen in het donker kunnen jagen. Welk woord kondigt een uitleg of reden aan?', uitleg: 'Zin 2 geeft de reden dat uilen in het donker kunnen jagen. Daar past "namelijk" bij.' } },
  { id: 'mb-ord-1', niv: 5, vh: 'structuur', al: [['In 1953 brak tijdens een zware storm op veel plaatsen de dijk door.', 'Grote delen van Zeeland liepen onder water.', 'Na die ramp besloot de regering de kust beter te beschermen.', 'Zo ontstonden de Deltawerken.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.',
      hint: 'Zoek eerst de oorzaak. Woorden als "Na die ramp" en "Zo" verwijzen terug naar iets wat al genoemd is.', uitleg: 'Eerst de storm, dan het gevolg (water in Zeeland), daarna het besluit en tot slot de Deltawerken.' } },
  { id: 'mb-ord-2', niv: 5, vh: 'structuur', al: [['Door de warmte smelt het ijs rond de Noordpool steeds verder.', 'Daardoor kunnen ijsberen minder goed jagen, want ze jagen vanaf het ijs op zeehonden.', 'Het gevolg is dat veel ijsberen te weinig eten vinden.', 'In sommige gebieden wordt hun aantal dan ook kleiner.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.',
      hint: 'Dit is een rij van oorzaak en gevolg. Welke zin is de eerste oorzaak?', uitleg: 'Het ijs smelt, daardoor jagen ijsberen slechter, het gevolg is te weinig eten en dan wordt hun aantal kleiner.' } }
);

// ===================== Fase 3 (8-12-2026): thema De ruimte, vraagvorm schema =====================
BL_THEMAS.push({ id: 'ruimte', naam: 'De ruimte', ic: '🚀', zin: 'Wat is er te ontdekken boven onze hoofden?' });

BL_TEKSTEN.push(
  // ---------- niveau 3 (groep 5) ----------
  { id: 'ru-a1', thema: 'ruimte', niv: 3, nr: 1, titel: 'Onze buurman de maan',
    al: [
      ['De maan is het hemellichaam dat het dichtst bij de aarde staat.', 'Toch is hij gemiddeld ongeveer 384.000 kilometer van ons vandaan.', 'Hij draait in ongeveer een maand één keer om de aarde heen.'],
      ['De maan geeft zelf geen licht.', 'Hij lijkt te stralen, maar dat komt door de zon.', 'Het zonlicht valt op de maan en kaatst terug naar ons.', 'Zo werkt de maan een beetje als een spiegel.'],
      ['Soms zie je een ronde maan, soms maar een smal randje.', 'Dat komt doordat de maan om de aarde draait.', 'Wij zien daardoor steeds een ander stuk van de verlichte kant.', 'Die verschillende vormen heten schijngestalten.'],
      ['Op de maan is geen lucht en dus ook geen wind of regen.', 'In 1969 liep Neil Armstrong als eerste mens op de maan.', 'De voetafdrukken van de astronauten staan er waarschijnlijk nog steeds.', 'Er is niets wat ze wegblaast.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat zijn schijngestalten?',
        o: [{ t: 'De verschillende vormen waarin je de maan ziet', ok: 1 }, { t: 'De voetafdrukken op de maan', f: 'verkeerdeplek' }, { t: 'Het licht van de zon', f: 'deel' }, { t: 'De sterren rond de maan', f: 'eigen' }],
        bw: [2, 3], hint: 'Lees alinea 3. Het woord staat in de laatste zin. Wat staat er vlak ervoor?',
        uitleg: '"Die verschillende vormen heten schijngestalten." De vormen zijn de ronde maan, het smalle randje en alles daartussen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 1?', plek: [0, 1], woord: 'Toch',
        o: [{ t: 'Toch', ok: 1 }, { t: 'Daarom', f: 'signaal' }, { t: 'Daarna', f: 'signaal' }, { t: 'Want', f: 'signaal' }],
        hint: 'De maan staat het dichtst bij. Is 384.000 kilometer dan wat je verwacht, of juist niet?',
        uitleg: 'Je verwacht dat iets wat dichtbij staat, niet zo ver weg is. Dat is een tegenstelling, dus past "Toch".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Er is niets wat ze wegblaast." Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 2, 'voetafdrukken']], al: 3,
        hint: 'Wat zou de wind kunnen wegblazen? Kijk in de zin vlak ervoor.',
        uitleg: '"ze" verwijst naar de voetafdrukken. Die blijven liggen, want er is geen wind.' },
      { vh: 'infereren', vorm: 'mc', v: 'Een astronaut zet een vlag op de maan. Waarom wappert die niet?',
        o: [{ t: 'Er is geen wind op de maan.', ok: 1 }, { t: 'De vlag is te zwaar.', f: 'eigen' }, { t: 'Het is er te donker.', f: 'eigen' }, { t: 'De maan geeft zelf geen licht.', f: 'verkeerdeplek' }],
        bw: [3, 0], hint: 'Wat laat een vlag op aarde wapperen? Zoek in alinea 4 of dat op de maan ook is.',
        uitleg: 'Een vlag wappert door de wind. Op de maan is geen lucht, dus ook geen wind.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De maan maakt zelf licht, net als de zon.', ok: 'niet', bw: [1, 0],
        hint: 'Lees de eerste zin van alinea 2.',
        uitleg: 'In alinea 2 staat: "De maan geeft zelf geen licht." Het licht komt van de zon.' }
    ] },

  { id: 'ru-a2', thema: 'ruimte', niv: 3, nr: 2, titel: 'De zon is een ster',
    al: [
      ['Overdag zie je aan de hemel één grote, felle lamp: de zon.', 'Maar wist je dat de zon een ster is?', 'Hij is hetzelfde soort hemellichaam als de sterren die je ’s nachts ziet.'],
      ['Waarom lijkt de zon dan zoveel groter en feller?', 'Dat komt doordat hij veel dichter bij ons staat dan de andere sterren.', 'Het licht van de zon doet er ruim acht minuten over om bij de aarde te komen.', 'Van de dichtstbijzijnde andere ster doet het licht er ruim vier jaar over.'],
      ['De zon is enorm.', 'Er passen meer dan een miljoen aardes in.', 'Hij bestaat uit heet gas.', 'Aan de buitenkant is hij ongeveer 5500 graden.'],
      ['Zonder de zon zou er geen leven op aarde zijn.', 'Planten hebben zonlicht nodig om te groeien, en mensen en dieren eten planten.', 'Kijk nooit recht in de zon, want dat is slecht voor je ogen.', 'Ook niet met een zonnebril op.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 1', 'Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['De zon is een ster', 'Waarom de zon groter lijkt dan andere sterren', 'Hoe groot en heet de zon is', 'Waarom de zon belangrijk is'],
        hint: 'Lees steeds één alinea. Welk kopje past bij wat daar vooral staat?',
        uitleg: 'Alinea 1 vertelt dat de zon een ster is, alinea 2 waarom hij groter lijkt, alinea 3 hoe groot en heet hij is en alinea 4 waarom we hem nodig hebben.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "doordat hij veel dichter bij ons staat". Klik op het woord waar "hij" naar verwijst.',
        ok: [[1, 0, 'zon']], al: 1,
        hint: 'Over welk hemellichaam gaat de vraag in de eerste zin van alinea 2?',
        uitleg: '"hij" verwijst naar de zon. De zon staat veel dichter bij ons dan andere sterren.' },
      { vh: 'infereren', vorm: 'wn', v: 'Het licht van een ster aan de nachthemel is al jaren onderweg.', ok: 'waar', bw: [1, 3],
        hint: 'Hoe lang doet het licht van de dichtstbijzijnde andere ster erover? En de rest staat nog verder weg.',
        uitleg: 'Zelfs van de dichtstbijzijnde ster doet het licht er ruim vier jaar over. Andere sterren staan nog verder weg.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom mag je niet in de zon kijken? Klik op die zin.',
        ok: [[3, 2]], al: 3,
        hint: 'Zoek een zin met het woord "want".',
        uitleg: '"want dat is slecht voor je ogen" is de reden. Het woord "want" kondigt een reden aan.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "enorm" in alinea 3?',
        o: [{ t: 'heel erg groot', ok: 1 }, { t: 'heel erg heet', f: 'verkeerdeplek' }, { t: 'heel ver weg', f: 'eigen' }, { t: 'heel fel', f: 'eigen' }],
        bw: [2, 1], hint: 'Lees de zin na "De zon is enorm." Wat past er in de zon?',
        uitleg: 'Er passen meer dan een miljoen aardes in de zon. Enorm betekent dus heel erg groot.' }
    ] },

  { id: 'ru-a3', thema: 'ruimte', niv: 3, nr: 3, titel: 'Wonen in de ruimte',
    al: [
      ['Op ongeveer 400 kilometer boven de aarde vliegt een groot ruimtestation.', 'Het heet het ISS.', 'Er wonen en werken steeds een paar astronauten, vaak een half jaar lang.'],
      ['Het ISS gaat razendsnel.', 'In ongeveer anderhalf uur vliegt het één keer om de hele aarde.', 'Daardoor zien de astronauten elke dag zo’n zestien keer de zon opkomen.'],
      ['In het ruimtestation lijkt alles gewichtloos.', 'Astronauten zweven door de gangen, en een pen die je loslaat, zweeft gewoon voor je neus.', 'Slapen doen ze in een slaapzak die aan de wand vastzit.', 'Anders drijven ze in hun slaap door het station.'],
      ['Ook een Nederlander was er: André Kuipers.', 'Hij ging twee keer naar het ISS, in 2004 en in 2011.', 'Tijdens zijn tweede reis bleef hij ruim een half jaar.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien wat gewichtloos betekent.',
        ok: [[2, 1]], al: 2,
        hint: 'Zoek in alinea 3 wat er met de astronauten en de pen gebeurt.',
        uitleg: 'Gewichtloos betekent dat dingen niet vallen maar zweven, zoals de astronauten en de pen.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zit de slaapzak vast aan de wand?',
        o: [{ t: 'Anders zweeft de astronaut weg tijdens het slapen.', ok: 1 }, { t: 'Zo is het warmer.', f: 'eigen' }, { t: 'Zo ziet de astronaut de zon opkomen.', f: 'verkeerdeplek' }, { t: 'De wand is zacht.', f: 'eigen' }],
        bw: [2, 3], hint: 'Lees de laatste zin van alinea 3. Wat gebeurt er als de slaapzak los zit?',
        uitleg: 'Omdat alles zweeft, zou een astronaut in zijn slaap door het station drijven. Daarom zit de slaapzak vast.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 2], woord: 'Daardoor',
        o: [{ t: 'Daardoor', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }, { t: 'Maar', f: 'signaal' }],
        hint: 'Komen de zestien zonsopkomsten door de snelheid, of gebeuren ze ondanks de snelheid?',
        uitleg: 'Omdat het ISS zo snel om de aarde gaat, zien de astronauten vaak de zon opkomen. Dat is een gevolg, dus "Daardoor".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Hij ging twee keer naar het ISS". Klik op het woord waar "Hij" naar verwijst.',
        ok: [[3, 0, 'kuipers'], [3, 0, 'andré']], al: 3,
        hint: 'Welke persoon wordt in de zin ervoor genoemd?',
        uitleg: '"Hij" verwijst naar André Kuipers, de Nederlander uit de eerste zin van alinea 4.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Het ISS vliegt elke dag één keer om de aarde.', ok: 'niet', bw: [1, 1],
        hint: 'Hoe lang doet het ISS over één rondje om de aarde?',
        uitleg: 'Het ISS doet ongeveer anderhalf uur over één rondje. Op één dag gaat het dus vaak om de aarde.' }
    ] },

  // ---------- niveau 5 (groep 7) ----------
  { id: 'ru-b1', thema: 'ruimte', niv: 5, nr: 1, titel: 'Waarom Pluto geen planeet meer is',
    al: [
      ['Wie vroeger op school de planeten leerde, telde er negen.', 'De kleinste en verste was Pluto, ontdekt in 1930.', 'Tegenwoordig leer je maar acht planeten.', 'Wat is er met Pluto gebeurd?'],
      ['In de jaren na 2000 vonden sterrenkundigen steeds meer hemellichamen die op Pluto leken.', 'Eén ervan, Eris, leek zelfs groter dan Pluto.', 'Moest Eris dan de tiende planeet worden?', 'En wat als er nog tientallen zouden volgen?'],
      ['In 2006 legde de Internationale Astronomische Unie daarom vast wat een planeet precies is.', 'Een planeet draait om de zon, is zo zwaar dat hij rond is geworden, en heeft zijn baan schoongeveegd.', 'Dat laatste betekent dat hij met zijn zwaartekracht de meeste brokken rond zijn baan heeft opgeruimd.'],
      ['Pluto draait om de zon en is rond.', 'Maar hij deelt zijn baan met heel veel andere ijsbrokken.', 'Daarom heet Pluto sinds 2006 een dwergplaneet.'],
      ['Niet iedereen is het met die keuze eens.', 'Sommige sterrenkundigen vinden de regel over de baan te vaag.', 'Volgens hen is Pluto gewoon een planeet.', 'Voorlopig blijft het bij acht planeten.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elk deel van de tekst over?',
        vakken: ['Alinea 1', 'Alinea 2', 'Alinea 3 en 4', 'Alinea 5'],
        items: ['De vraag wat er met Pluto is gebeurd', 'Er worden steeds meer hemellichamen zoals Pluto gevonden', 'De nieuwe regel en waarom Pluto niet voldoet', 'Niet iedereen is het met de keuze eens'],
        hint: 'Lees per deel de eerste zin. Die vertelt vaak waar het stuk over gaat.',
        uitleg: 'De tekst begint met een vraag, vertelt dan wat er ontdekt werd, legt de nieuwe regel uit en eindigt met de kritiek.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Eén ervan, Eris". Klik op het woord waar "ervan" naar verwijst.',
        ok: [[1, 0, 'hemellichamen']], al: 1,
        hint: 'Eris is één van … wat? Kijk in de zin ervoor.',
        uitleg: 'Eris is één van de hemellichamen die op Pluto leken. "ervan" verwijst naar die hemellichamen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 4?', plek: [3, 2], woord: 'Daarom',
        o: [{ t: 'Daarom', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Bovendien', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }],
        hint: 'Pluto deelt zijn baan. Is "dwergplaneet" daar een gevolg van of juist een tegenstelling?',
        uitleg: 'Omdat Pluto zijn baan niet heeft schoongeveegd, is hij geen planeet. Dat is een gevolg, dus "Daarom".' },
      { vh: 'infereren', vorm: 'wn', v: 'Als Pluto zijn baan wel had schoongeveegd, was hij een planeet gebleven.', ok: 'waar', bw: [3, 1],
        hint: 'Aan welke van de drie regels voldoet Pluto wel, en aan welke niet?',
        uitleg: 'Pluto draait om de zon en is rond. Alleen de regel over de baan klopt niet. Zonder dat probleem was hij een planeet gebleven.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin met de mening van de sterrenkundigen die het oneens zijn.',
        ok: [[4, 1], [4, 2]], al: 4,
        hint: 'Zoek in alinea 5 wat "sommige sterrenkundigen" vinden.',
        uitleg: 'Zij vinden de regel te vaag en zien Pluto gewoon als planeet. Dat is een mening, geen feit.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een dwergplaneet volgens de tekst?',
        o: [{ t: 'Een rond hemellichaam rond de zon dat zijn baan niet heeft schoongeveegd', ok: 1 }, { t: 'Een planeet die heel ver weg staat', f: 'eigen' }, { t: 'Een kleine ster', f: 'eigen' }, { t: 'Elk hemellichaam dat kleiner is dan de aarde', f: 'eigen' }],
        bw: [3, 2], hint: 'Pluto is een dwergplaneet. Wat weet je uit alinea 4 over Pluto?',
        uitleg: 'Pluto is rond en draait om de zon, maar deelt zijn baan met andere brokken. Zo’n hemellichaam heet een dwergplaneet.' }
    ] },

  { id: 'ru-b2', thema: 'ruimte', niv: 5, nr: 2, titel: 'Op reis naar Mars?',
    al: [
      ['Ruimtevaartorganisaties willen over een paar tientallen jaren mensen naar Mars sturen.', 'Dat klinkt spannend, maar zo’n reis is veel moeilijker dan een reis naar de maan.'],
      ['Mars staat veel verder weg.', 'Naar de maan vlieg je in ongeveer drie dagen.', 'Een reis naar Mars duurt met de raketten van nu ongeveer zeven maanden, en terug net zo lang.', 'Onderweg moeten de astronauten alles bij zich hebben: eten, water en lucht.'],
      ['Ook op Mars zelf is het zwaar leven.', 'Het is er gemiddeld ongeveer zestig graden onder nul.', 'De lucht is heel dun en bestaat vooral uit koolstofdioxide, dus je kunt er niet ademen.', 'Bovendien komt er veel straling op de grond, omdat Mars geen beschermend magnetisch veld heeft.'],
      ['Voorstanders zeggen dat we veel kunnen leren van zo’n reis.', 'Misschien vinden we sporen van leven van lang geleden.', 'Tegenstanders vinden het te duur en te gevaarlijk.', 'Zij zeggen dat we dat geld beter op aarde kunnen gebruiken.'],
      ['Ik vind dat we eerst robots moeten blijven sturen.', 'Die leren ons al veel, en niemand loopt gevaar.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?',
        o: [{ t: 'Eerst de moeilijkheden, dan voor- en tegenstanders, dan een mening', ok: 1 }, { t: 'Eerst een mening, daarna alleen feiten', f: 'structuur' }, { t: 'In de volgorde van de tijd, van vroeger naar nu', f: 'structuur' }, { t: 'Een probleem met één oplossing', f: 'structuur' }],
        hint: 'Kijk per alinea: feiten, argumenten of een mening?',
        uitleg: 'Alinea 2 en 3 noemen de moeilijkheden, alinea 4 de voor- en tegenstanders, en alinea 5 de mening van de schrijver.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe lang de reis naar Mars duurt.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 een zin met een aantal maanden.',
        uitleg: 'Een reis naar Mars duurt ongeveer zeven maanden, en terug net zo lang.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 2], woord: 'dus',
        o: [{ t: 'dus', ok: 1 }, { t: 'maar', f: 'signaal' }, { t: 'want', f: 'signaal' }, { t: 'toen', f: 'signaal' }],
        hint: 'Kun je niet ademen door de dunne lucht, of is het andersom?',
        uitleg: 'Omdat de lucht dun is en vooral uit koolstofdioxide bestaat, kun je er niet ademen. Dat is een gevolg, dus "dus".' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin waarin de schrijver een eigen mening geeft.',
        ok: [[4, 0]], al: 4,
        hint: 'Zoek een zin met "ik vind".',
        uitleg: '"Ik vind dat we eerst robots moeten blijven sturen" is de mening van de schrijver.' },
      { vh: 'infereren', vorm: 'wn', v: 'Voor een reis naar Mars en terug ben je ruim een jaar weg.', ok: 'waar', bw: [1, 2],
        hint: 'Tel de heenreis en de terugreis bij elkaar op.',
        uitleg: 'Zeven maanden heen en zeven maanden terug is samen veertien maanden. Dat is meer dan een jaar.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "voorstanders" in alinea 4?',
        o: [{ t: 'Mensen die vóór het plan zijn', ok: 1 }, { t: 'Mensen die vooraan staan', f: 'letterlijk' }, { t: 'Mensen die het plan te duur vinden', f: 'omgekeerd' }, { t: 'Astronauten die als eerste gaan', f: 'eigen' }],
        bw: [3, 0], hint: 'Lees wat de voorstanders zeggen, en vergelijk dat met de tegenstanders.',
        uitleg: 'Voorstanders zijn vóór de reis: zij noemen wat we ervan kunnen leren. Tegenstanders zijn ertegen.' }
    ] },

  { id: 'ru-b3', thema: 'ruimte', niv: 5, nr: 3, titel: 'Afval in de ruimte',
    al: [
      ['Sinds 1957 zijn er duizenden satellieten de ruimte in gestuurd.', 'Ze helpen ons bij het weerbericht, bij navigatie en bij tv en internet.', 'Maar veel satellieten die kapot of oud zijn, draaien nog steeds rond de aarde.'],
      ['Samen met losse raketonderdelen en brokstukken vormen ze ruimteafval.', 'Volgens de Europese ruimtevaartorganisatie ESA cirkelen er tienduizenden stukken van meer dan tien centimeter om de aarde.', 'Van de stukjes tussen één en tien centimeter zijn er zelfs meer dan een miljoen.'],
      ['Ruimteafval is gevaarlijk, omdat het heel snel gaat: soms wel 28.000 kilometer per uur.', 'Bij die snelheid kan zelfs een klein schroefje een satelliet kapotmaken.', 'Het ISS moet daarom af en toe uitwijken voor een rondvliegend brokstuk.'],
      ['Het grootste gevaar is een kettingreactie.', 'Als twee stukken botsen, ontstaan er honderden nieuwe brokstukken.', 'Die kunnen weer andere satellieten raken.', 'Zo kan de ruimte rond de aarde zo vol raken dat er geen satellieten meer veilig kunnen vliegen.'],
      ['Daarom bedenken ingenieurs oplossingen.', 'Nieuwe satellieten moeten aan het eind van hun werk naar beneden zakken en in de dampkring verbranden.', 'Ook wordt er gewerkt aan ruimteschepen die oud afval kunnen opruimen.']
    ],
    vragen: [
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "vormen ze ruimteafval". Klik in alinea 1 op het woord waar "ze" naar verwijst.',
        ok: [[0, 2, 'satellieten']], al: 0,
        hint: 'Wat draait er nog steeds rond de aarde terwijl het kapot of oud is?',
        uitleg: '"ze" verwijst naar de kapotte en oude satellieten uit de laatste zin van alinea 1.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat bedoelt de schrijver met een kettingreactie?',
        o: [{ t: 'Eén botsing zorgt voor steeds meer nieuwe botsingen.', ok: 1 }, { t: 'Satellieten die aan elkaar vastzitten.', f: 'letterlijk' }, { t: 'Een satelliet die in de dampkring verbrandt.', f: 'verkeerdeplek' }, { t: 'Een ruimteschip dat afval opruimt.', f: 'verkeerdeplek' }],
        bw: [3, 1], hint: 'Lees alinea 4 helemaal. Wat gebeurt er na de eerste botsing?',
        uitleg: 'Na een botsing ontstaan nieuwe brokstukken, die weer andere satellieten raken. Zo gaat het steeds verder, als schakels van een ketting.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 2], woord: 'daarom',
        o: [{ t: 'daarom', ok: 1 }, { t: 'echter', f: 'signaal' }, { t: 'eerst', f: 'signaal' }, { t: 'vroeger', f: 'signaal' }],
        hint: 'Het ISS wijkt uit. Is dat een gevolg van het gevaar, of juist een tegenstelling?',
        uitleg: 'Omdat zelfs een klein stukje schade kan doen, wijkt het ISS uit. Dat is een gevolg, dus "daarom".' },
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema van de kettingreactie in alinea 4 in.',
        vakken: ['Oorzaak', 'Gevolg 1', 'Gevolg 2', 'Gevolg 3'],
        items: ['Twee stukken afval botsen', 'Er ontstaan honderden nieuwe brokstukken', 'Die raken weer andere satellieten', 'Er kunnen geen satellieten meer veilig vliegen'],
        hint: 'Het begint met één gebeurtenis. Wat is daarvan het gevolg, en wat gebeurt er dan weer?',
        uitleg: 'Een botsing geeft nieuwe brokstukken, die raken andere satellieten, en zo raakt de ruimte te vol om veilig te vliegen.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een satelliet die na zijn werk in de dampkring verbrandt, wordt geen ruimteafval.', ok: 'waar', bw: [4, 1],
        hint: 'Waarom moeten nieuwe satellieten volgens alinea 5 naar beneden zakken?',
        uitleg: 'Wat verbrandt, blijft niet rond de aarde draaien. Daarom is dit een oplossing voor ruimteafval.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoeveel kleine stukjes ruimteafval er zijn.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 naar stukjes van één tot tien centimeter.',
        uitleg: 'Van de stukjes tussen één en tien centimeter zijn er meer dan een miljoen.' }
    ] }
);

// ===================== Fase 4 (8-12-2026): thema Dieren in de winter =====================
BL_THEMAS.push({ id: 'winter', naam: 'Dieren in de winter', ic: '🦔', zin: 'Hoe komen dieren de koude tijd door?' });

BL_TEKSTEN.push(
  // ---------- niveau 3 (groep 5) ----------
  { id: 'dw-a1', thema: 'winter', niv: 3, nr: 1, titel: 'Drie manieren om de winter door te komen',
    al: [
      ['In de winter is het koud en is er weinig eten te vinden.', 'Dieren hebben daar verschillende oplossingen voor.', 'Je kunt ze in drie groepen verdelen.'],
      ['Sommige dieren gaan slapen.', 'Een egel en een vleermuis houden een winterslaap.', 'Ze zoeken een beschut plekje en slapen dan maandenlang.', 'Zo hebben ze bijna geen eten nodig.'],
      ['Andere dieren vertrekken.', 'De boerenzwaluw vliegt in de herfst helemaal naar Afrika.', 'Daar is het warm en zijn er genoeg insecten.', 'In het voorjaar komt hij weer terug.'],
      ['De derde groep blijft gewoon wakker.', 'Een eekhoorn verstopt in de herfst noten in de grond.', 'In de winter graaft hij ze weer op.', 'Veel dieren krijgen ook een dikkere vacht, zodat ze het minder koud hebben.', 'Zo komen ze de koude maanden door.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: welke oplossing hoort bij welke alinea?',
        vakken: ['Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Slapen', 'Wegtrekken', 'Wakker blijven'],
        hint: 'Lees de eerste zin van alinea 2, 3 en 4. Die zegt wat de dieren doen.',
        uitleg: 'Alinea 2 gaat over dieren die slapen, alinea 3 over dieren die vertrekken en alinea 4 over dieren die wakker blijven.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "In de winter graaft hij ze weer op." Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 1, 'noten']], al: 3,
        hint: 'Wat heeft de eekhoorn in de herfst in de grond verstopt?',
        uitleg: 'De eekhoorn verstopt noten. In de winter graaft hij die noten weer op. "ze" zijn dus de noten.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "beschut" in alinea 2?',
        o: [{ t: 'Uit de wind en de kou', ok: 1 }, { t: 'Heel donker', f: 'eigen' }, { t: 'Vol met eten', f: 'eigen' }, { t: 'Ver weg in Afrika', f: 'verkeerdeplek' }],
        bw: [1, 2], hint: 'Een dier dat maanden slaapt, wil het niet koud krijgen. Wat voor plekje zoekt het?',
        uitleg: 'Een beschut plekje is een plek waar de wind en de kou niet goed bij kunnen. Daar slaapt een dier veilig.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waarom de zwaluw naar Afrika vliegt.',
        ok: [[2, 2]], al: 2,
        hint: 'Wat is er in Afrika wat er in de winter hier niet is?',
        uitleg: 'In Afrika is het warm en zijn er genoeg insecten. Dat is de reden dat de zwaluw daarheen vliegt.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een eekhoorn houdt een winterslaap.', ok: 'niet', bw: [3, 0],
        hint: 'In welke groep staat de eekhoorn?',
        uitleg: 'De eekhoorn staat in de groep die wakker blijft. Hij graaft in de winter zijn noten op.' }
    ] },

  { id: 'dw-a2', thema: 'winter', niv: 3, nr: 2, titel: 'Een egel in diepe slaap',
    al: [
      ['In de herfst eet een egel zoveel als hij kan.', 'Hij zoekt slakken, regenwormen en kevers.', 'Zo legt hij een dikke laag vet aan.', 'Dat vet heeft hij nodig, want in de winter eet hij niets.'],
      ['Als het kouder wordt, maakt de egel een nest van bladeren.', 'Vaak ligt dat onder een struik of in een hoop takken.', 'Daar rolt hij zich op en valt hij in een diepe slaap.'],
      ['Tijdens zijn winterslaap is de egel heel koud.', 'Zijn hart klopt heel langzaam en hij ademt maar af en toe.', 'Zo gebruikt hij weinig energie en doet hij lang met zijn vet.'],
      ['Vind je in de winter een egel in je tuin?', 'Laat hem dan met rust.', 'Als je hem wakker maakt, gebruikt hij veel energie.', 'Dan heeft hij misschien niet genoeg vet meer om de winter door te komen.']
    ],
    vragen: [
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 1?', plek: [0, 3], woord: 'want',
        o: [{ t: 'want', ok: 1 }, { t: 'maar', f: 'signaal' }, { t: 'dus', f: 'signaal' }, { t: 'toen', f: 'signaal' }],
        hint: 'Na de lege plek staat waarom de egel vet nodig heeft. Welk woord geeft een reden?',
        uitleg: 'De egel heeft vet nodig, omdat hij in de winter niets eet. Dat is een reden, dus past "want".' },
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien wat een winterslaap is.',
        ok: [[2, 1]], al: 2,
        hint: 'Zoek in alinea 3 wat er met het lichaam van de egel gebeurt.',
        uitleg: 'Bij een winterslaap klopt het hart heel langzaam en ademt het dier maar af en toe. Zo spaart het energie.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom eet een egel in de herfst zoveel?',
        o: [{ t: 'Hij leeft in de winter van zijn vet.', ok: 1 }, { t: 'In de herfst zijn er geen slakken.', f: 'omgekeerd' }, { t: 'Hij wil groter worden dan andere egels.', f: 'eigen' }, { t: 'Hij heeft het koud.', f: 'eigen' }],
        bw: [0, 3], hint: 'Wat eet de egel in de winter? Waar haalt hij dan zijn energie vandaan?',
        uitleg: 'In de winter eet de egel niets. Hij leeft dan van het vet dat hij in de herfst heeft aangelegd.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Daar rolt hij zich op". Klik op het woord waar "Daar" naar verwijst.',
        ok: [[1, 0, 'nest']], al: 1,
        hint: 'Wat maakt de egel als het kouder wordt?',
        uitleg: 'De egel maakt een nest van bladeren. In dat nest rolt hij zich op. "Daar" is dus het nest.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een egel maakt zijn nest van gras en veren.', ok: 'niet', bw: [1, 0],
        hint: 'Lees de eerste zin van alinea 2. Waarvan is het nest gemaakt?',
        uitleg: 'In alinea 2 staat dat de egel een nest van bladeren maakt. Gras en veren worden niet genoemd.' }
    ] },

  { id: 'dw-a3', thema: 'winter', niv: 3, nr: 3, titel: 'Help de vogels in de winter',
    al: [
      ['Bij vorst en sneeuw is het voor vogels lastig om eten te vinden.', 'Insecten zitten verstopt en de grond is hard.', 'Met een beetje hulp komen ze de winter beter door.'],
      ['Je kunt vogels zaadjes, pinda’s of een vetbol geven.', 'Haal wel eerst het plastic netje van de vetbol af.', 'Vogels kunnen met hun pootjes in dat netje vast komen te zitten.', 'Brood is geen goed voer, want er zit weinig in wat vogels nodig hebben.'],
      ['Ook water is belangrijk.', 'Als alles bevroren is, kunnen vogels nergens drinken.', 'Zet daarom een bakje water neer en ververs het elke dag.'],
      ['Houd de voederplek schoon.', 'Vogels kunnen elkaar via vies voer ziek maken.', 'Maak het voederhuisje dus vaak schoon en gooi oud voer weg.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een voederplek?',
        o: [{ t: 'Een plek waar je vogels eten geeft', ok: 1 }, { t: 'Een nest van een vogel', f: 'eigen' }, { t: 'Een bakje water', f: 'deel' }, { t: 'Een winkel met vogelvoer', f: 'eigen' }],
        bw: [3, 2], hint: 'In het woord zit "voeder". Dat lijkt op "voer". Lees alinea 4.',
        uitleg: 'Voederen betekent eten geven. Een voederplek is de plek waar vogels het voer vinden, zoals een voederhuisje.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom moet je het netje van een vetbol halen? Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Kijk in alinea 2 naar de zin na het netje. Wat kan er met de pootjes gebeuren?',
        uitleg: 'Vogels kunnen met hun pootjes in het netje vast komen te zitten. Daarom haal je het eraf.' },
      { vh: 'infereren', vorm: 'wn', v: 'In een strenge winter is een bakje water extra belangrijk.', ok: 'waar', bw: [2, 1],
        hint: 'Wat gebeurt er met plassen en sloten als het hard vriest?',
        uitleg: 'Als alles bevroren is, kunnen vogels nergens drinken. Dan helpt een bakje water heel goed.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "want er zit weinig in". Klik op het woord waar "er" naar verwijst.',
        ok: [[1, 3, 'brood']], al: 1,
        hint: 'Over welk voer gaat de laatste zin van alinea 2?',
        uitleg: '"er" verwijst naar brood. In brood zit weinig wat vogels nodig hebben.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Hoe vaak moet je het water verversen?',
        o: [{ t: 'Elke dag', ok: 1 }, { t: 'Elke week', f: 'eigen' }, { t: 'Alleen als het vriest', f: 'deel' }, { t: 'Nooit', f: 'omgekeerd' }],
        bw: [2, 2], hint: 'Zoek het woord "ververs" in alinea 3.',
        uitleg: 'In alinea 3 staat: "Zet daarom een bakje water neer en ververs het elke dag."' }
    ] },

  // ---------- niveau 5 (groep 7) ----------
  { id: 'dw-b1', thema: 'winter', niv: 5, nr: 1, titel: 'Duizenden kilometers naar het zuiden',
    al: [
      ['Elk najaar verlaten miljoenen vogels Nederland.', 'Ze vliegen naar het zuiden, waar het warmer is en meer voedsel te vinden is.', 'Deze reis heet de vogeltrek.'],
      ['Sommige vogels reizen opvallend ver.', 'Een boerenzwaluw vliegt van Nederland naar het zuiden van Afrika, een afstand van ongeveer tienduizend kilometer.', 'Onderweg vangt hij insecten in de lucht, zodat hij tijdens het vliegen kan eten.'],
      ['Hoe vinden vogels de weg?', 'Wetenschappers denken dat ze verschillende hulpmiddelen combineren.', 'Overdag letten ze op de stand van de zon, en ’s nachts gebruiken sommige soorten de sterren.', 'Daarnaast kunnen veel vogels het magnetische veld van de aarde waarnemen, een soort ingebouwd kompas.'],
      ['Het meest verbazingwekkend is de koekoek.', 'Jonge koekoeken worden opgevoed door andere vogels en hebben hun ouders nooit gezien.', 'Toch vinden ze in hun eerste najaar helemaal alleen de weg naar Afrika.', 'De route zit dus waarschijnlijk in hun aanleg.'],
      ['De trek is wel gevaarlijk.', 'Vogels moeten over zeeën en woestijnen, en veel jonge vogels halen het eind niet.', 'Wie het wel haalt, komt in het voorjaar terug om te broeden.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat de vogeltrek is.',
        ok: [[0, 1], [0, 2]], al: 0,
        hint: 'Het woord "vogeltrek" staat in alinea 1. Welke reis wordt ermee bedoeld?',
        uitleg: 'De vogeltrek is de reis van vogels naar het zuiden, waar het warmer is en meer voedsel is.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 3], woord: 'Daarnaast',
        o: [{ t: 'Daarnaast', ok: 1 }, { t: 'Daardoor', f: 'signaal' }, { t: 'Kortom', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }],
        hint: 'Na zon en sterren volgt nog een hulpmiddel. Welk woord kondigt iets extra’s aan?',
        uitleg: 'Het magnetische veld is een extra hulpmiddel naast zon en sterren. Voor een opsomming past "Daarnaast".' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat bedoelt de schrijver met "De route zit in hun aanleg"?',
        o: [{ t: 'Ze weten de weg al vanaf hun geboorte, zonder dat iemand het ze leert.', ok: 1 }, { t: 'Ze hebben de route van hun ouders geleerd.', f: 'omgekeerd' }, { t: 'Ze volgen andere vogels naar Afrika.', f: 'eigen' }, { t: 'Ze hebben een kaart in hun nest.', f: 'letterlijk' }],
        bw: [3, 2], hint: 'Hebben jonge koekoeken iemand die hun de weg wijst?',
        uitleg: 'Jonge koekoeken hebben hun ouders nooit gezien en reizen alleen. Toch vinden ze de weg. Dat kennen ze dus van nature.' },
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elk deel van de tekst over?',
        vakken: ['Alinea 1 en 2', 'Alinea 3', 'Alinea 4', 'Alinea 5'],
        items: ['Wat de vogeltrek is en hoe ver vogels reizen', 'Hoe vogels de weg vinden', 'Een vogel die zonder ouders de weg vindt', 'De gevaren van de reis'],
        hint: 'Lees per deel de eerste zin. Die zegt vaak waar het stuk over gaat.',
        uitleg: 'Eerst wordt de vogeltrek uitgelegd, dan hoe vogels de weg vinden, dan het voorbeeld van de koekoek en tot slot de gevaren.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 4 staat: "Toch vinden ze de weg". Wie zijn "ze"?',
        o: [{ t: 'De jonge koekoeken', ok: 1 }, { t: 'De ouders van de koekoeken', f: 'verwijs' }, { t: 'De andere vogels die ze opvoeden', f: 'verwijs' }, { t: 'De wetenschappers', f: 'verwijs' }],
        bw: [3, 1], hint: 'Over wie gaat de zin vlak ervoor?',
        uitleg: 'De zin ervoor gaat over jonge koekoeken. Zij vinden helemaal alleen de weg naar Afrika.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Alle vogels die vertrekken, komen in het voorjaar terug.', ok: 'niet', bw: [4, 1],
        hint: 'Lees alinea 5. Halen alle vogels het eind?',
        uitleg: 'In alinea 5 staat dat veel jonge vogels het eind niet halen. Dus niet alle vogels komen terug.' }
    ] },

  { id: 'dw-b2', thema: 'winter', niv: 5, nr: 2, titel: 'Winterslaap of winterrust?',
    al: [
      ['Veel mensen denken dat alle dieren die je in de winter niet ziet, een winterslaap houden.', 'Biologen maken echter onderscheid tussen een winterslaap en een winterrust.', 'Het verschil zit vooral in de lichaamstemperatuur.'],
      ['Bij een echte winterslaap zakt de lichaamstemperatuur heel ver.', 'Een egel kan afkoelen tot een paar graden boven nul.', 'Zijn hart klopt dan heel langzaam en hij ademt maar af en toe.', 'Ook vleermuizen en hazelmuizen houden een winterslaap.'],
      ['Bij een winterrust daalt de lichaamstemperatuur maar een paar graden.', 'Dieren in winterrust slapen veel, maar ze worden regelmatig wakker om te eten.', 'De das is daar een voorbeeld van.', 'Ook een bruine beer houdt een winterrust in zijn hol.'],
      ['De eekhoorn houdt geen winterslaap en geen echte winterrust.', 'Bij guur weer blijft hij lang in zijn nest, maar op zachte dagen zoekt hij de voorraad op die hij in de herfst heeft verstopt.'],
      ['Al deze manieren hebben hetzelfde doel: energie sparen in een tijd met weinig voedsel.', 'Hoe verder de temperatuur zakt, hoe minder energie een dier verbruikt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke tekststructuur heeft deze tekst?',
        o: [{ t: 'Een vergelijking tussen manieren van overwinteren', ok: 1 }, { t: 'Een verhaal in de volgorde van de tijd', f: 'structuur' }, { t: 'Een mening met argumenten', f: 'structuur' }, { t: 'Een probleem met één oplossing', f: 'structuur' }],
        hint: 'Waar gaat alinea 2 over, en waar alinea 3? Wat doet de schrijver met die twee?',
        uitleg: 'De schrijver zet winterslaap en winterrust naast elkaar en noemt het verschil. Dat is een vergelijking.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met een idee dat volgens de tekst niet klopt.',
        ok: [[0, 0]], al: 0,
        hint: 'Wat denken "veel mensen" volgens alinea 1?',
        uitleg: 'Veel mensen denken dat alle dieren die je niet ziet een winterslaap houden. De tekst laat zien dat dat niet klopt.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 1?', plek: [0, 1], woord: 'echter',
        o: [{ t: 'echter', ok: 1 }, { t: 'bovendien', f: 'signaal' }, { t: 'daardoor', f: 'signaal' }, { t: 'vervolgens', f: 'signaal' }],
        hint: 'Denken de biologen hetzelfde als veel mensen, of iets anders?',
        uitleg: 'Veel mensen denken het één, biologen zien een verschil. Dat is een tegenstelling, dus past "echter".' },
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: hoe overwintert elk dier?',
        vakken: ['Egel', 'Das', 'Eekhoorn'],
        items: ['Echte winterslaap', 'Winterrust', 'Geen winterslaap en geen echte winterrust'],
        hint: 'Zoek elk dier op in de tekst. In welke alinea staat het?',
        uitleg: 'De egel staat bij de echte winterslaap, de das bij de winterrust en de eekhoorn doet geen van beide.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een egel verbruikt in de winter minder energie dan een das.', ok: 'waar', bw: [4, 1],
        hint: 'Bij wie zakt de temperatuur het verst? Combineer dat met de laatste zin.',
        uitleg: 'Bij de egel zakt de temperatuur veel verder dan bij de das. Hoe verder de temperatuur zakt, hoe minder energie een dier verbruikt.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "guur weer" in alinea 4?',
        o: [{ t: 'Koud, nat en winderig weer', ok: 1 }, { t: 'Zonnig en zacht weer', f: 'omgekeerd' }, { t: 'Weer met mist', f: 'eigen' }, { t: 'Weer in de herfst', f: 'eigen' }],
        bw: [3, 1], hint: 'De eekhoorn blijft dan in zijn nest. Op "zachte dagen" gaat hij wel naar buiten. Wat is het tegenovergestelde?',
        uitleg: 'Guur weer is het tegenovergestelde van een zachte dag: koud, nat en winderig. Dan blijft de eekhoorn liever binnen.' }
    ] },

  { id: 'dw-b3', thema: 'winter', niv: 5, nr: 3, titel: 'Moeten we vogels voeren?',
    al: [
      ['In veel tuinen staat in de winter een voederhuisje.', 'Veel mensen vinden het leuk om te zien welke vogels erop afkomen.', 'Maar is dat eigenlijk wel goed voor de vogels?'],
      ['Voorstanders vinden van wel.', 'Vooral bij strenge vorst en sneeuw vinden vogels weinig eten, en dan kan wat extra voer hun leven redden.', 'Bovendien leren kinderen en volwassenen zo de vogels in hun tuin kennen.'],
      ['Er zijn ook nadelen.', 'Op een voederplek komen veel vogels dicht bij elkaar.', 'Daardoor kunnen ziektes zich snel verspreiden.', 'Een bekend voorbeeld is het Geel, een besmettelijke ziekte die vooral groenlingen treft.', 'Ook trekt een voederplek soms katten aan.', 'Die liggen er dan op de loer.'],
      ['Deskundigen geven daarom een paar tips.', 'Maak de voederplek vaak schoon en zet hem af en toe op een andere plek.', 'Kies een plek waar katten niet makkelijk bij kunnen.', 'Geef ook geen brood, want daar zit weinig in wat vogels nodig hebben.'],
      ['Ik vind dat je vogels gerust mag voeren, zolang je het goed doet.', 'Een schone voederplek doet meer goed dan kwaad.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met de vraag waar de hele tekst over gaat.',
        ok: [[0, 2]], al: 0,
        hint: 'Zoek in alinea 1 een vraagzin.',
        uitleg: 'De tekst gaat over de vraag: "Is dat eigenlijk wel goed voor de vogels?" Daarna volgen voor- en nadelen.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welk argument geven de voorstanders?',
        o: [{ t: 'Bij strenge vorst kan extra voer het leven van vogels redden.', ok: 1 }, { t: 'Ziektes kunnen zich snel verspreiden.', f: 'omgekeerd' }, { t: 'Een voederplek trekt katten aan.', f: 'omgekeerd' }, { t: 'In veel tuinen staat een voederhuisje.', f: 'deel' }],
        bw: [1, 1], hint: 'Lees alinea 2. Waarom vinden de voorstanders voeren goed?',
        uitleg: 'Voorstanders zeggen dat extra voer bij strenge vorst het leven van vogels kan redden. Ziektes en katten zijn nadelen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 2], woord: 'Daardoor',
        o: [{ t: 'Daardoor', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Bijvoorbeeld', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }],
        hint: 'Komen ziektes doordat vogels dicht bij elkaar zitten, of ondanks dat?',
        uitleg: 'Omdat veel vogels dicht bij elkaar komen, verspreiden ziektes zich snel. Dat is een gevolg, dus "Daardoor".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "een besmettelijke ziekte die vooral groenlingen treft". Klik op het woord waar "die" naar verwijst.',
        ok: [[2, 3, 'ziekte']], al: 2,
        hint: 'Wat treft vooral groenlingen?',
        uitleg: '"die" verwijst naar de ziekte: het Geel is een ziekte die vooral groenlingen treft.' },
      { vh: 'infereren', vorm: 'wn', v: 'Wie de voederplek vaak verplaatst, verkleint de kans dat vogels ziek worden.', ok: 'waar', bw: [3, 1],
        hint: 'Waarom geven deskundigen tips? Lees alinea 3 en 4 samen.',
        uitleg: 'Ziektes verspreiden zich via de voederplek. Schoonmaken en verplaatsen zijn tips om dat tegen te gaan.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin waarin de schrijver een mening geeft.',
        ok: [[4, 0], [4, 1]], al: 4,
        hint: 'Zoek woorden als "ik vind".',
        uitleg: '"Ik vind dat je vogels gerust mag voeren" is een mening. Ook "doet meer goed dan kwaad" is wat de schrijver vindt.' }
    ] }
);

// ===================== Niveau 1 (groep 3), deel 1 =====================
// Korte zinnen, korte woorden, 3 of 4 vragen per tekst, meerkeuze met 3 opties, waar/niet waar zonder "staat er niet".
BL_THEMAS.push(
  { id: 'bram', naam: 'Bram de hond', ic: '🐶', zin: 'Wat doet Bram nu weer?' },
  { id: 'school', naam: 'Naar school', ic: '🏫', zin: 'Wat gebeurt er in de klas?' },
  { id: 'weer', naam: 'Het weer', ic: '⛅', zin: 'Regen, sneeuw of zon?' },
  { id: 'boerderij', naam: 'Op de boerderij', ic: '🐄', zin: 'Wat doet de boer de hele dag?' }
);

BL_TEKSTEN.push(
  // ---------- Bram de hond ----------
  { id: 'n1-bram-1', thema: 'bram', niv: 1, nr: 1, titel: 'Bram is weg', pic: '🐶',
    al: [
      ['Bram is een hond.', 'Hij is klein en bruin.', 'Bram woont bij Sam.'],
      ['Op een dag is Bram weg.', 'Sam zoekt in de tuin.', 'Sam zoekt in het huis.', 'Waar is Bram?'],
      ['Dan hoort Sam iets.', 'Waf! Waf!', 'Bram zit in de kast.', 'Wat een gekke hond!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Bram is groot en zwart.', ok: 'niet', bw: [0, 1],
        hint: 'Kijk in het eerste stukje. Hoe ziet Bram eruit?',
        uitleg: 'Er staat: "Hij is klein en bruin." Bram is dus niet groot en zwart.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie is "hij"? Klik op dat woord.',
        ok: [[0, 0, 'bram'], [0, 0, 'hond']], al: 0,
        hint: 'Lees de zin voor "Hij is klein en bruin."',
        uitleg: '"Hij" is Bram, de hond. Over hem gaat de zin ervoor.' },
      { vh: 'infereren', vorm: 'mc', v: 'Hoe vindt Sam Bram?',
        o: [{ t: 'Sam hoort Bram blaffen.', ok: 1 }, { t: 'Sam ziet Bram in de tuin.', f: 'verkeerdeplek' }, { t: 'Bram komt zelf naar Sam.', f: 'eigen' }],
        bw: [2, 1], hint: 'Wat hoort Sam in het laatste stukje?',
        uitleg: 'Sam hoort "Waf! Waf!". Dat is Bram die blaft. Zo vindt Sam hem in de kast.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat gebeurt er eerst?',
        o: [{ t: 'Sam zoekt in de tuin.', ok: 1 }, { t: 'Sam hoort iets.', f: 'structuur' }, { t: 'Bram blaft.', f: 'structuur' }],
        hint: 'Lees het verhaal van boven naar beneden. Wat komt het eerst?',
        uitleg: 'Eerst zoekt Sam in de tuin en in het huis. Daarna hoort hij Bram blaffen.' }
    ] },

  { id: 'n1-bram-2', thema: 'bram', niv: 1, nr: 2, titel: 'Bram wil een bot', pic: '🦴',
    al: [
      ['Bram heeft honger.', 'Hij wil een bot.', 'Maar het bot ligt hoog op de kast.'],
      ['Bram springt.', 'Hij kan er niet bij.', 'Hij springt nog een keer.', 'Het lukt niet.'],
      ['Dan komt Sam.', 'Sam pakt het bot.', 'Hier, Bram!', 'Bram kwispelt met zijn staart.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Het bot ligt op de grond.', ok: 'niet', bw: [0, 2],
        hint: 'Waar ligt het bot?',
        uitleg: 'Er staat: "het bot ligt hoog op de kast." Niet op de grond.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Wat is het probleem? Klik op die zin.',
        ok: [[0, 2]], al: 0,
        hint: 'Zoek de zin met het woord "maar".',
        uitleg: 'Bram wil het bot, maar het ligt hoog op de kast. Het woord "maar" laat het probleem zien.' },
      { vh: 'infereren', vorm: 'mc', v: 'Hoe voelt Bram zich aan het eind?',
        o: [{ t: 'Blij', ok: 1 }, { t: 'Boos', f: 'eigen' }, { t: 'Moe', f: 'eigen' }],
        bw: [2, 3], hint: 'Wat doet Bram met zijn staart? Wanneer doet een hond dat?',
        uitleg: 'Bram kwispelt met zijn staart. Dat doet een hond als hij blij is.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is kwispelen?',
        o: [{ t: 'Snel heen en weer bewegen met je staart', ok: 1 }, { t: 'Hard blaffen', f: 'eigen' }, { t: 'Hoog springen', f: 'verkeerdeplek' }],
        bw: [2, 3], hint: 'Bram doet het met zijn staart.',
        uitleg: 'Kwispelen doet een hond met zijn staart: snel heen en weer.' }
    ] },

  { id: 'n1-bram-3', thema: 'bram', niv: 1, nr: 3, titel: 'Bram in de sloot', pic: '💦',
    al: [
      ['Sam en Bram gaan naar het park.', 'Bram rent hard weg.', 'Plons!', 'Hij ligt in de sloot.'],
      ['Bram is nat en vies.', 'Hij schudt zich uit.', 'Nu is Sam ook nat!'],
      ['Thuis moet Bram in bad.', 'Dat vindt hij niet fijn.', 'Maar daarna is hij weer schoon.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat dit verhaal over?',
        o: [{ t: 'Bram valt in de sloot.', ok: 1 }, { t: 'Bram zoekt een bot.', f: 'eigen' }, { t: 'Sam gaat zwemmen.', f: 'eigen' }],
        hint: 'Wat gebeurt er met Bram in het park?',
        uitleg: 'Bram rent weg en valt in de sloot. Daarna is hij nat en moet hij in bad.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom is Sam nat? Klik op die zin.',
        ok: [[1, 1]], al: 1,
        hint: 'Wat doet Bram als hij nat is?',
        uitleg: 'Bram schudt zich uit. Het water spat op Sam. Daarom is Sam ook nat.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie vindt het bad niet fijn? Klik op het woord.',
        ok: [[2, 0, 'bram']], al: 2,
        hint: 'Lees de zin voor "Dat vindt hij niet fijn."',
        uitleg: '"Hij" is Bram. Bram moet in bad en dat vindt hij niet fijn.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Na het bad is Bram schoon.', ok: 'waar', bw: [2, 2],
        hint: 'Lees de laatste zin.',
        uitleg: 'Er staat: "daarna is hij weer schoon."' }
    ] },

  // ---------- Naar school ----------
  { id: 'n1-school-1', thema: 'school', niv: 1, nr: 1, titel: 'Noor gaat naar groep 3', pic: '🎒',
    al: [
      ['Noor zit in groep 3.', 'Het is haar eerste dag.', 'Ze heeft een nieuwe tas.', 'De tas is rood.'],
      ['In de klas staat juf Mia.', 'Juf Mia lacht.', 'Noor mag naast Ali zitten.'],
      ['Ali heeft ook een rode tas.', 'Noor vindt dat leuk.', 'Nu heeft ze al een vriend.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Welke kleur heeft de tas van Noor?',
        o: [{ t: 'Rood', ok: 1 }, { t: 'Blauw', f: 'eigen' }, { t: 'Geel', f: 'eigen' }],
        bw: [0, 3], hint: 'Zoek de zin over de tas.',
        uitleg: 'Er staat: "De tas is rood."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie heeft een nieuwe tas? Klik op de naam.',
        ok: [[0, 0, 'noor']], al: 0,
        hint: '"Ze heeft een nieuwe tas." Over wie gaat dat?',
        uitleg: '"Ze" is Noor. Noor heeft een nieuwe tas.' },
      { vh: 'infereren', vorm: 'wn', v: 'Noor en Ali worden vrienden.', ok: 'waar', bw: [2, 2],
        hint: 'Lees de laatste zin.',
        uitleg: 'Er staat: "Nu heeft ze al een vriend." Die vriend is Ali.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "naast" Ali zitten?',
        o: [{ t: 'Vlak bij Ali, aan de zijkant', ok: 1 }, { t: 'Achter Ali', f: 'eigen' }, { t: 'Ver weg van Ali', f: 'omgekeerd' }],
        bw: [1, 2], hint: 'Waar zit je als je naast iemand zit?',
        uitleg: 'Naast iemand zitten betekent: vlak bij iemand, aan de zijkant.' }
    ] },

  { id: 'n1-school-2', thema: 'school', niv: 1, nr: 2, titel: 'De juf leest voor', pic: '📖',
    al: [
      ['Het is tijd voor een boek.', 'De kinderen zitten in de kring.', 'Juf Mia pakt een groot boek.'],
      ['Het boek gaat over een beer.', 'De beer is op zoek naar honing.', 'Hij klimt in een boom.', 'Maar daar zitten bijen!'],
      ['De kinderen lachen.', 'Ali roept: "Pas op, beer!"', 'Noor wil het boek zelf ook lezen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat het boek van de juf over?',
        o: [{ t: 'Een beer die honing zoekt', ok: 1 }, { t: 'Een juf in de klas', f: 'verkeerdeplek' }, { t: 'Een bij die een boom zoekt', f: 'eigen' }],
        bw: [1, 0], hint: 'Zoek de zin "Het boek gaat over ..."',
        uitleg: 'Er staat: "Het boek gaat over een beer." De beer zoekt honing.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Wat gaat er mis voor de beer? Klik op die zin.',
        ok: [[1, 3]], al: 1,
        hint: 'Zoek een zin met het woord "maar".',
        uitleg: '"Maar daar zitten bijen!" Het woord "maar" laat zien dat er iets misgaat voor de beer.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'Wat betekent "daar" in "Maar daar zitten bijen"?',
        o: [{ t: 'In de boom', ok: 1 }, { t: 'In de kring', f: 'verwijs' }, { t: 'In het boek', f: 'verwijs' }],
        bw: [1, 2], hint: 'Kijk naar de zin ervoor. Waar klimt de beer in?',
        uitleg: 'De beer klimt in een boom. Daar, in die boom, zitten bijen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Ali roept naar de beer.', ok: 'waar', bw: [2, 1],
        hint: 'Wat roept Ali?',
        uitleg: 'Ali roept: "Pas op, beer!"' }
    ] },

  { id: 'n1-school-3', thema: 'school', niv: 1, nr: 3, titel: 'Een briefje mee', pic: '✉️',
    al: [
      ['Beste papa en mama,'],
      ['Op vrijdag is er een feest in de klas.', 'Het feest is om tien uur.', 'Wilt u komen kijken?'],
      ['Geef uw kind een beker mee.', 'Er is limonade.'],
      ['Groetjes van juf Mia']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Voor wie is dit briefje?',
        o: [{ t: 'Voor papa en mama', ok: 1 }, { t: 'Voor juf Mia', f: 'omgekeerd' }, { t: 'Voor de kinderen', f: 'eigen' }],
        bw: [0, 0], hint: 'Kijk naar het begin van het briefje.',
        uitleg: 'Het briefje begint met "Beste papa en mama". Het is dus voor hen.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'woord', v: 'Hoe laat is het feest? Klik op het woord.',
        ok: [[1, 1, 'tien']], al: 1,
        hint: 'Zoek een getal in het briefje.',
        uitleg: 'Het feest is om tien uur.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom moet je een beker meenemen?',
        o: [{ t: 'Om limonade te drinken', ok: 1 }, { t: 'Om te tekenen', f: 'eigen' }, { t: 'Voor de juf', f: 'eigen' }],
        bw: [2, 1], hint: 'Lees de zin na de beker.',
        uitleg: 'Er is limonade op het feest. In de beker kan je limonade drinken.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Het feest is op maandag.', ok: 'niet', bw: [1, 0],
        hint: 'Op welke dag is het feest?',
        uitleg: 'Er staat: "Op vrijdag is er een feest in de klas."' }
    ] },

  // ---------- Het weer ----------
  { id: 'n1-weer-1', thema: 'weer', niv: 1, nr: 1, titel: 'Regen', pic: '🌧️',
    al: [
      ['Het regent hard.', 'Tim kijkt uit het raam.', 'Hij wil naar buiten.'],
      ['Mama zegt: "Doe je jas aan."', 'Tim pakt ook zijn laarzen.', 'Nu kan hij in de plassen stampen.'],
      ['Het water spat hoog op.', 'Tim lacht.', 'Hij vindt regen leuk!']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat zijn laarzen?',
        o: [{ t: 'Hoge schoenen voor als het nat is', ok: 1 }, { t: 'Een jas voor de regen', f: 'eigen' }, { t: 'Grote plassen water', f: 'verkeerdeplek' }],
        bw: [1, 2], hint: 'Met laarzen kan Tim in de plassen stampen. Wat draag je dan aan je voeten?',
        uitleg: 'Laarzen zijn hoge schoenen. Je voeten blijven er droog in als je door plassen loopt.' },
      { vh: 'infereren', vorm: 'wn', v: 'Tim vindt het niet leuk als het regent.', ok: 'niet', bw: [2, 2],
        hint: 'Lees de laatste zin.',
        uitleg: 'Er staat: "Hij vindt regen leuk!"' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie wil naar buiten? Klik op de naam.',
        ok: [[0, 1, 'tim']], al: 0,
        hint: '"Hij wil naar buiten." Over wie gaat de zin ervoor?',
        uitleg: '"Hij" is Tim. Tim kijkt uit het raam en wil naar buiten.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat doet Tim eerst?',
        o: [{ t: 'Hij doet zijn jas aan.', ok: 1 }, { t: 'Hij stampt in de plassen.', f: 'structuur' }, { t: 'Hij lacht.', f: 'structuur' }],
        hint: 'Je kunt pas naar buiten als je klaar bent.',
        uitleg: 'Eerst doet Tim zijn jas en laarzen aan. Daarna stampt hij in de plassen.' }
    ] },

  { id: 'n1-weer-2', thema: 'weer', niv: 1, nr: 2, titel: 'Sneeuw', pic: '❄️',
    al: [
      ['Kijk eens!', 'Alles is wit.', 'Er ligt sneeuw.'],
      ['Tim en Lies maken een sneeuwpop.', 'Eerst rollen ze een grote bal.', 'Dan rollen ze een kleine bal.', 'De kleine bal is het hoofd.'],
      ['Lies doet er een wortel op.', 'Dat is de neus.', 'Wat een mooie sneeuwpop!']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat maken ze eerst?',
        o: [{ t: 'Een grote bal', ok: 1 }, { t: 'Een kleine bal', f: 'structuur' }, { t: 'De neus', f: 'structuur' }],
        bw: [1, 1], hint: 'Zoek het woord "eerst".',
        uitleg: 'Er staat: "Eerst rollen ze een grote bal." Daarna komt de kleine bal.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wat is de neus? Klik op het woord.',
        ok: [[2, 0, 'wortel']], al: 2,
        hint: '"Dat is de neus." Wat doet Lies op de sneeuwpop?',
        uitleg: 'Lies doet een wortel op de sneeuwpop. Die wortel is de neus.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Het hoofd is de grote bal.', ok: 'niet', bw: [1, 3],
        hint: 'Welke bal is het hoofd?',
        uitleg: 'Er staat: "De kleine bal is het hoofd."' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom is alles wit?',
        o: [{ t: 'Er ligt sneeuw.', ok: 1 }, { t: 'Er schijnt zon.', f: 'eigen' }, { t: 'Het regent.', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees het eerste stukje.',
        uitleg: 'Er ligt sneeuw. Sneeuw is wit, dus alles is wit.' }
    ] },

  { id: 'n1-weer-3', thema: 'weer', niv: 1, nr: 3, titel: 'De zon', pic: '☀️',
    al: [
      ['De zon is heel heet.', 'De zon geeft ons licht.', 'En de zon maakt het warm.'],
      ['In de zomer schijnt de zon lang.', 'Dan kun je lang buiten spelen.'],
      ['Maar pas op!', 'De zon kan je huid laten branden.', 'Smeer je dus goed in.', 'En kijk nooit recht in de zon.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'klik', doel: 'woord', v: 'Waar mag je nooit naar kijken? Klik op het woord.',
        ok: [[2, 3, 'zon']], al: 2,
        hint: 'Lees de laatste zin.',
        uitleg: 'Er staat: "kijk nooit recht in de zon." Dat is slecht voor je ogen.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'Wanneer kun je lang buiten spelen?',
        o: [{ t: 'In de zomer', ok: 1 }, { t: 'In de winter', f: 'omgekeerd' }, { t: 'Als het regent', f: 'eigen' }],
        bw: [1, 0], hint: '"Dan kun je lang buiten spelen." Kijk naar de zin ervoor.',
        uitleg: '"Dan" wijst naar de zin ervoor: in de zomer. Dan schijnt de zon lang.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom smeer je je in? Klik op die zin.',
        ok: [[2, 1]], al: 2,
        hint: 'Kijk naar de zin vóór "Smeer je dus goed in."',
        uitleg: 'De zon kan je huid laten branden. Daarom smeer je je in. Het woord "dus" laat dat zien.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In de zomer schijnt de zon kort.', ok: 'niet', bw: [1, 0],
        hint: 'Lees het tweede stukje.',
        uitleg: 'Er staat: "In de zomer schijnt de zon lang."' }
    ] },

  // ---------- Op de boerderij ----------
  { id: 'n1-boer-1', thema: 'boerderij', niv: 1, nr: 1, titel: 'Boer Jan', pic: '👨‍🌾',
    al: [
      ['Boer Jan staat vroeg op.', 'Het is nog donker.', 'Hij gaat naar de stal.'],
      ['In de stal staan de koeien.', 'Ze hebben honger.', 'Jan geeft ze hooi.'],
      ['Dan melkt Jan de koeien.', 'Dat doet hij met een machine.', 'Zo krijgen wij melk.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een stal?',
        o: [{ t: 'Een huis voor dieren', ok: 1 }, { t: 'Een soort eten', f: 'eigen' }, { t: 'Een machine', f: 'verkeerdeplek' }],
        bw: [1, 0], hint: 'Wie staan er in de stal?',
        uitleg: 'In de stal staan de koeien. Een stal is een huis voor dieren.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie hebben honger? Klik op het woord.',
        ok: [[1, 0, 'koeien']], al: 1,
        hint: '"Ze hebben honger." Wie staan er in de zin ervoor?',
        uitleg: '"Ze" zijn de koeien. De koeien hebben honger.' },
      { vh: 'infereren', vorm: 'wn', v: 'Boer Jan begint al voor het licht is.', ok: 'waar', bw: [0, 1],
        hint: 'Hoe is het buiten als Jan opstaat?',
        uitleg: 'Er staat: "Het is nog donker." Jan begint dus al voor het licht is.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat doet Jan het laatst?',
        o: [{ t: 'Hij melkt de koeien.', ok: 1 }, { t: 'Hij geeft ze hooi.', f: 'structuur' }, { t: 'Hij staat op.', f: 'structuur' }],
        hint: 'Zoek het woord "dan" in het laatste stukje.',
        uitleg: 'Eerst staat Jan op, dan geeft hij hooi en dan melkt hij de koeien.' }
    ] },

  { id: 'n1-boer-2', thema: 'boerderij', niv: 1, nr: 2, titel: 'Kip Kakel', pic: '🐔',
    al: [
      ['Op de boerderij woont kip Kakel.', 'Kakel legt elke dag een ei.'],
      ['Vandaag is er geen ei.', 'Boer Jan zoekt overal.', 'Hij kijkt in het hok.', 'Hij kijkt in het hooi.'],
      ['Daar zit Kakel!', 'Onder haar liggen wel vijf eieren.', 'Kakel heeft een eigen nest gemaakt.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Hoeveel eieren liggen er onder Kakel?',
        o: [{ t: 'Vijf', ok: 1 }, { t: 'Eén', f: 'verkeerdeplek' }, { t: 'Geen', f: 'verkeerdeplek' }],
        bw: [2, 1], hint: 'Zoek een getal in het laatste stukje.',
        uitleg: 'Er staat: "Onder haar liggen wel vijf eieren."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Waar zit Kakel? Klik op het woord.',
        ok: [[1, 3, 'hooi']], al: 1,
        hint: '"Daar zit Kakel!" Waar kijkt Jan net?',
        uitleg: 'Jan kijkt in het hooi. Daar, in het hooi, zit Kakel.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom vindt Jan eerst geen ei?',
        o: [{ t: 'Kakel legt haar eieren op een andere plek.', ok: 1 }, { t: 'Kakel is weggelopen.', f: 'eigen' }, { t: 'Jan kijkt niet goed in het hok.', f: 'eigen' }],
        bw: [2, 2], hint: 'Wat heeft Kakel gemaakt?',
        uitleg: 'Kakel heeft een eigen nest gemaakt in het hooi. Daar legt ze haar eieren, niet in het hok.' },
      { vh: 'woord', vorm: 'wn', v: 'In een nest liggen eieren.', ok: 'waar', bw: [2, 2],
        hint: 'Wat ligt er in het nest van Kakel?',
        uitleg: 'In het nest van Kakel liggen eieren. Een nest is de plek voor de eieren.' }
    ] },

  { id: 'n1-boer-3', thema: 'boerderij', niv: 1, nr: 3, titel: 'Pannenkoeken bakken', pic: '🥞',
    al: [
      ['Je hebt nodig: melk, meel en een ei.'],
      ['Doe eerst het meel in een kom.', 'Doe er dan het ei bij.', 'Giet er een beetje melk bij.', 'Roer goed!'],
      ['Vraag een grote mens om te bakken.', 'De pan is heel heet.', 'Smakelijk eten!']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een recept: zo maak je iets', ok: 1 }, { t: 'Een verhaal over een boer', f: 'structuur' }, { t: 'Een briefje voor de juf', f: 'structuur' }],
        hint: 'Wat leer je van deze tekst?',
        uitleg: 'De tekst zegt wat je nodig hebt en wat je moet doen. Zo leer je pannenkoeken maken. Zo’n tekst heet een recept.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Wat doe je eerst in de kom? Klik op het woord.',
        ok: [[1, 0, 'meel']], al: 1,
        hint: 'Zoek het woord "eerst".',
        uitleg: 'Er staat: "Doe eerst het meel in een kom."' },
      { vh: 'infereren', vorm: 'wn', v: 'Een kind mag de pannenkoeken alleen bakken.', ok: 'niet', bw: [2, 0],
        hint: 'Wie moet er bakken?',
        uitleg: 'De pan is heel heet. Daarom vraag je een grote mens om te bakken.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Wat heb je níét nodig?',
        o: [{ t: 'Suiker', ok: 1 }, { t: 'Melk', f: 'verkeerdeplek' }, { t: 'Een ei', f: 'verkeerdeplek' }],
        bw: [0, 0], hint: 'Lees de eerste zin. Wat heb je nodig?',
        uitleg: 'Je hebt melk, meel en een ei nodig. Suiker staat er niet bij.' }
    ] }
);

// Korte oefenteksten niveau 1 (groep 3)
BL_MICRO.push(
  { id: 'm1-woord-1', niv: 1, vh: 'woord', al: [['Lisa heeft een kuiken.', 'Het is een kleine, gele kip.', 'Het kuiken piept.']],
    q: { vorm: 'mc', v: 'Wat is een kuiken?', o: [{ t: 'Een kleine kip', ok: 1 }, { t: 'Een geel ei', f: 'eigen' }, { t: 'Een grote hond', f: 'eigen' }], bw: [0, 1],
      hint: 'Lees de zin na "kuiken".', uitleg: 'Er staat: "Het is een kleine, gele kip." Een kuiken is een kleine kip.' } },
  { id: 'm1-woord-2', niv: 1, vh: 'woord', al: [['Opa heeft een boot.', 'Aan de boot zit een roer.', 'Met het roer stuurt opa de boot.']],
    q: { vorm: 'mc', v: 'Wat doe je met een roer?', o: [{ t: 'Sturen', ok: 1 }, { t: 'Zwemmen', f: 'eigen' }, { t: 'Vissen', f: 'eigen' }], bw: [0, 2],
      hint: 'Lees de laatste zin.', uitleg: 'Met het roer stuurt opa de boot. Een roer is om te sturen.' } },
  { id: 'm1-woord-3', niv: 1, vh: 'woord', al: [['Mo is moe.', 'Hij gaapt.', 'Zijn mond gaat wijd open.']],
    q: { vorm: 'mc', v: 'Wat doe je als je gaapt?', o: [{ t: 'Je doet je mond wijd open.', ok: 1 }, { t: 'Je lacht hard.', f: 'eigen' }, { t: 'Je doet je ogen dicht.', f: 'eigen' }], bw: [0, 2],
      hint: 'Lees de zin na "Hij gaapt."', uitleg: 'Als je gaapt, gaat je mond wijd open. Dat doe je vaak als je moe bent.' } },
  { id: 'm1-verw-1', niv: 1, vh: 'verwijzen', al: [['Ik heb een vis.', 'Hij is oranje.', 'Hij zwemt rond in een kom.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Wie is "hij"? Klik op het woord.', ok: [[0, 0, 'vis']],
      hint: 'Kijk naar de eerste zin.', uitleg: '"Hij" is de vis. De vis is oranje.' } },
  { id: 'm1-verw-2', niv: 1, vh: 'verwijzen', al: [['Pim en Lot gaan naar het bos.', 'Daar zien ze een uil.', 'De uil zit in een boom.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Waar is "daar"? Klik op het woord.', ok: [[0, 0, 'bos']],
      hint: 'Waar gaan Pim en Lot naartoe?', uitleg: 'Pim en Lot gaan naar het bos. "Daar" is in het bos.' } },
  { id: 'm1-verw-3', niv: 1, vh: 'verwijzen', al: [['Mama koopt een taart.', 'Ze zet hem op tafel.', 'Iedereen krijgt een stuk.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Wat is "hem"? Klik op het woord.', ok: [[0, 0, 'taart']],
      hint: 'Wat koopt mama?', uitleg: 'Mama koopt een taart. Ze zet de taart op tafel. "Hem" is de taart.' } },
  { id: 'm1-sign-1', niv: 1, vh: 'signaal', al: [['Ik wil naar buiten.', 'Maar het regent.', 'Ik blijf dus binnen.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'Maar',
      o: [{ t: 'Maar', ok: 1 }, { t: 'En', f: 'signaal' }, { t: 'Dan', f: 'signaal' }],
      hint: 'Ik wil naar buiten. Kan dat ook?', uitleg: 'Ik wil naar buiten, maar het regent. "Maar" laat zien dat het niet gaat zoals ik wil.' } },
  { id: 'm1-sign-2', niv: 1, vh: 'signaal', al: [['Sara eet een appel.', 'Ze heeft honger.', 'Want ze heeft niet ontbeten.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Waarom heeft Sara honger? Klik op die zin.', ok: [[0, 2]],
      hint: 'Zoek het woord "want".', uitleg: '"Want ze heeft niet ontbeten." Het woord "want" geeft de reden.' } },
  { id: 'm1-sign-3', niv: 1, vh: 'signaal', al: [['Eerst poets ik mijn tanden.', 'Dan ga ik naar bed.', 'Papa leest nog een boek voor.']],
    q: { vorm: 'mc', v: 'Wat doe ik eerst?', o: [{ t: 'Tanden poetsen', ok: 1 }, { t: 'Naar bed gaan', f: 'signaal' }, { t: 'Een boek lezen', f: 'signaal' }], bw: [0, 0],
      hint: 'Zoek het woord "eerst".', uitleg: 'Er staat: "Eerst poets ik mijn tanden." Daarna ga ik naar bed.' } },
  { id: 'm1-stru-1', niv: 1, vh: 'structuur', al: [['Ik pak een bord.', 'Ik doe er een boterham op.', 'Dan eet ik hem op.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.',
      hint: 'Wat heb je eerst nodig voor je kunt eten?', uitleg: 'Eerst pak je een bord, dan doe je er een boterham op en dan eet je hem op.' } },
  { id: 'm1-stru-2', niv: 1, vh: 'structuur', al: [['Een zaadje gaat in de grond.', 'Er komt een klein plantje uit.', 'Dan groeit er een bloem.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.',
      hint: 'Waar begint een bloem mee?', uitleg: 'Eerst gaat het zaadje in de grond, dan komt er een plantje en dan groeit er een bloem.' } },
  { id: 'm1-stru-3', niv: 1, vh: 'structuur', al: [['Een poes kan goed klimmen.', 'Ze kan hoog springen.', 'En ze ziet goed in het donker.']],
    q: { vorm: 'mc', v: 'Waar gaat dit stukje over?', o: [{ t: 'Wat een poes goed kan', ok: 1 }, { t: 'Hoe een poes eet', f: 'eigen' }, { t: 'Waar een poes slaapt', f: 'eigen' }],
      hint: 'Wat staat er in alle drie de zinnen?', uitleg: 'Elke zin noemt iets wat een poes goed kan: klimmen, springen en zien in het donker.' } },
  { id: 'm1-inf-1', niv: 1, vh: 'infereren', al: [['Daan heeft een muts op.', 'Hij heeft ook wanten aan.', 'Zijn adem is wit.']],
    q: { vorm: 'mc', v: 'Hoe is het weer?', o: [{ t: 'Koud', ok: 1 }, { t: 'Warm', f: 'omgekeerd' }, { t: 'Nat', f: 'eigen' }], bw: [0, 2],
      hint: 'Wanneer doe je een muts en wanten aan?', uitleg: 'Met een muts, wanten en witte adem is het buiten koud.' } },
  { id: 'm1-inf-2', niv: 1, vh: 'infereren', al: [['Er staan kaarsjes op de taart.', 'Iedereen zingt voor Mila.', 'Ze krijgt een cadeau.']],
    q: { vorm: 'mc', v: 'Wat viert Mila?', o: [{ t: 'Haar verjaardag', ok: 1 }, { t: 'Kerst', f: 'eigen' }, { t: 'Haar eerste schooldag', f: 'eigen' }], bw: [0, 1],
      hint: 'Kaarsjes, zingen en een cadeau. Wanneer krijg je dat?', uitleg: 'Op je verjaardag staan er kaarsjes op de taart en zingt iedereen voor je.' } },
  { id: 'm1-inf-3', niv: 1, vh: 'infereren', al: [['Bas laat zijn ijsje vallen.', 'Het ligt op de grond.', 'Bas huilt.']],
    q: { vorm: 'wn', v: 'Bas is verdrietig.', ok: 'waar', bw: [0, 2],
      hint: 'Wat doet Bas?', uitleg: 'Bas huilt omdat zijn ijsje op de grond ligt. Hij is verdrietig.' } },
  { id: 'm1-bew-1', niv: 1, vh: 'bewaken', al: [['Mijn fiets is blauw.', 'Hij heeft een bel.', 'De bel is rood.']],
    q: { vorm: 'wn', v: 'De fiets is rood.', ok: 'niet', bw: [0, 0],
      hint: 'Welke kleur heeft de fiets? En welke kleur heeft de bel?', uitleg: 'De fiets is blauw. Alleen de bel is rood.' } },
  { id: 'm1-bew-2', niv: 1, vh: 'bewaken', al: [['In de klas zijn twee vissen.', 'Ze heten Bob en Bep.', 'Op maandag geeft Ruben ze eten.']],
    q: { vorm: 'wn', v: 'Ruben geeft de vissen op vrijdag eten.', ok: 'niet', bw: [0, 2],
      hint: 'Op welke dag geeft Ruben eten?', uitleg: 'Er staat: "Op maandag geeft Ruben ze eten."' } },
  { id: 'm1-bew-3', niv: 1, vh: 'bewaken', al: [['Fien heeft drie konijnen.', 'Eén konijn is zwart.', 'De andere twee zijn wit.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Hoeveel konijnen zijn wit? Klik op het woord.', ok: [[0, 2, 'twee']],
      hint: 'Lees de laatste zin.', uitleg: 'Er staat: "De andere twee zijn wit."' } }
);

// ===================== Niveau 1 (groep 3), deel 2 =====================
// Tekstsoorten: uitnodiging, instructie (spel, recept), gedicht, nieuwsbericht, informatief, verhalend.
BL_THEMAS.push(
  { id: 'feest', naam: 'Feest!', ic: '🎉', zin: 'Wie is er jarig?' },
  { id: 'bos', naam: 'Dieren in het bos', ic: '🌳', zin: 'Wie woont er tussen de bomen?' },
  { id: 'spelen', naam: 'Buiten spelen', ic: '⚽', zin: 'Wat gaan we vandaag doen?' },
  { id: 'eten', naam: 'Eten en drinken', ic: '🍎', zin: 'Wat eten we vandaag?' }
);

BL_TEKSTEN.push(
  // ---------- Feest! ----------
  { id: 'n1-feest-1', thema: 'feest', niv: 1, nr: 1, titel: 'Een uitnodiging', pic: '💌', soort: 'brief',
    al: [
      ['Hoi Mila!', 'Ik word zes jaar.', 'Kom je op mijn feest?'],
      ['Het feest is op zaterdag.', 'Je mag om twee uur komen.', 'Om vijf uur ga je weer naar huis.'],
      ['We gaan taart eten.', 'En we doen spelletjes in de tuin.', 'Groetjes van Tim']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Het feest is op zondag.', ok: 'niet', bw: [1, 0],
        hint: 'Kijk in het tweede stukje. Welke dag is het feest?',
        uitleg: 'Er staat: "Het feest is op zaterdag." Dus niet op zondag.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een uitnodiging voor een feest', ok: 1 }, { t: 'Een verhaal over een hond', f: 'eigen' }, { t: 'Een lijstje voor de winkel', f: 'eigen' }],
        hint: 'Tim vraagt iets aan Mila. Wat vraagt hij?',
        uitleg: 'Tim vraagt: "Kom je op mijn feest?" Hij nodigt Mila uit. Het is een uitnodiging.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie schreef dit briefje? Klik op de naam.',
        ok: [[2, 2, 'tim']], al: 2,
        hint: 'Kijk helemaal onderaan. Daar staat de naam van wie het schreef.',
        uitleg: 'Onderaan staat "Groetjes van Tim". Tim schreef het briefje aan Mila.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom geeft Tim een feest?',
        o: [{ t: 'Tim is jarig.', ok: 1 }, { t: 'Mila is jarig.', f: 'verwijs' }, { t: 'Het is kerst.', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees de tweede zin. Wat gebeurt er met Tim?',
        uitleg: 'Tim schrijft: "Ik word zes jaar." Hij is dus jarig. Daarom geeft hij een feest.' }
    ] },

  { id: 'n1-feest-2', thema: 'feest', niv: 1, nr: 2, titel: 'Taart voor oma', pic: '🎂',
    al: [
      ['Oma is jarig.', 'Lies bakt een taart voor haar.', 'Papa helpt een beetje.'],
      ['Ze doen meel en eieren in een kom.', 'Lies roert heel hard.', 'Oeps, er valt meel op de vloer!'],
      ['De taart gaat in de oven.', 'Het hele huis ruikt lekker.', 'Dan komt oma binnen.', '"Mmm, wat ruik ik?"']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Lies roert. Wat doet ze?',
        o: [{ t: 'Ze draait met een lepel door de kom.', ok: 1 }, { t: 'Ze zet de kom in de oven.', f: 'verkeerdeplek' }, { t: 'Ze proeft van de taart.', f: 'eigen' }],
        bw: [1, 1], hint: 'Lies roert in de kom. Wat doe je dan met een lepel?',
        uitleg: 'Roeren is met een lepel rondjes draaien door de kom. Zo komt alles goed door elkaar.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Lies bakt een taart "voor haar". Wie is "haar"? Klik op dat woord.',
        ok: [[0, 0, 'oma']], al: 0,
        hint: 'Lees de zin ervoor. Over wie gaat die?',
        uitleg: 'De zin ervoor is "Oma is jarig." De taart is dus voor oma.' },
      { vh: 'infereren', vorm: 'wn', v: 'Oma ruikt de taart.', ok: 'waar', bw: [2, 3],
        hint: 'Wat zegt oma als ze binnenkomt?',
        uitleg: 'Oma zegt: "Mmm, wat ruik ik?" Ze ruikt de taart in de oven.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat gebeurt er eerst?',
        o: [{ t: 'Ze doen meel en eieren in een kom.', ok: 1 }, { t: 'De taart gaat in de oven.', f: 'structuur' }, { t: 'Oma komt binnen.', f: 'structuur' }],
        hint: 'Lees het verhaal van boven naar beneden. Wat komt het eerst?',
        uitleg: 'Eerst doen ze meel en eieren in de kom. Daarna gaat de taart in de oven. Pas dan komt oma.' }
    ] },

  { id: 'n1-feest-3', thema: 'feest', niv: 1, nr: 3, titel: 'Stoelendans', pic: '🪑',
    al: [
      ['Op een feest kun je stoelendans doen.', 'Zo doe je dat.'],
      ['Zet de stoelen in een rij.', 'Er is één stoel minder dan kinderen.', 'Zet muziek aan.', 'Loop om de stoelen heen.'],
      ['Stopt de muziek?', 'Ga dan snel zitten.', 'Heb je geen stoel?', 'Dan ben je af.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een tekst die zegt hoe je iets doet', ok: 1 }, { t: 'Een verhaal over een feest', f: 'eigen' }, { t: 'Een brief aan een vriend', f: 'eigen' }],
        hint: 'Lees de tweede zin: "Zo doe je dat." Wat leer je van deze tekst?',
        uitleg: 'De tekst zegt stap voor stap wat je moet doen. Zo leer je stoelendans spelen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Er zijn net zo veel stoelen als kinderen.', ok: 'niet', bw: [1, 1],
        hint: 'Lees de tweede zin van het tweede stukje.',
        uitleg: 'Er staat: "Er is één stoel minder dan kinderen." Er zijn dus minder stoelen.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'woord', v: 'Wat zet je aan? Klik op dat woord.',
        ok: [[1, 2, 'muziek']], al: 1,
        hint: 'Zoek in het tweede stukje de zin met "aan".',
        uitleg: 'Er staat: "Zet muziek aan." Je loopt rond zolang de muziek speelt.' },
      { vh: 'infereren', vorm: 'mc', v: 'De muziek stopt. Hoeveel kinderen zijn er dan af?',
        o: [{ t: 'Eén kind', ok: 1 }, { t: 'Geen enkel kind', f: 'eigen' }, { t: 'Alle kinderen', f: 'eigen' }],
        bw: [1, 1], hint: 'Er is één stoel te weinig. Hoeveel kinderen hebben dan geen stoel?',
        uitleg: 'Er is één stoel minder dan kinderen. Dus één kind heeft geen stoel. Dat kind is af.' }
    ] },

  // ---------- Dieren in het bos ----------
  { id: 'n1-bos-1', thema: 'bos', niv: 1, nr: 1, titel: 'De eekhoorn', pic: '🐿️',
    al: [
      ['Een eekhoorn woont in een boom.', 'Hij is rood of bruin.', 'Hij heeft een dikke staart.'],
      ['In de herfst zoekt hij nootjes.', 'Hij stopt ze in de grond.', 'Zo heeft hij eten in de winter.'],
      ['Soms weet hij niet meer waar ze zijn.', 'Dan groeit er een nieuwe boom!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Wat stopt de eekhoorn in de grond?',
        o: [{ t: 'Nootjes', ok: 1 }, { t: 'Blaadjes', f: 'eigen' }, { t: 'Takjes', f: 'eigen' }],
        bw: [1, 0], hint: 'Kijk in het tweede stukje. Wat zoekt hij in de herfst?',
        uitleg: 'In de herfst zoekt de eekhoorn nootjes. Die stopt hij in de grond.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Hij is rood of bruin." Wie is "hij"? Klik op dat woord.',
        ok: [[0, 0, 'eekhoorn']], al: 0,
        hint: 'Lees de zin ervoor. Over welk dier gaat die?',
        uitleg: 'De zin ervoor gaat over de eekhoorn. "Hij" is dus de eekhoorn.' },
      { vh: 'infereren', vorm: 'wn', v: 'De eekhoorn vindt al zijn nootjes terug.', ok: 'niet', bw: [2, 0],
        hint: 'Lees het laatste stukje. Weet hij altijd waar ze zijn?',
        uitleg: 'Er staat: "Soms weet hij niet meer waar ze zijn." Hij vindt ze dus niet allemaal terug.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom stopt de eekhoorn nootjes in de grond? Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek de zin die begint met "Zo".',
        uitleg: '"Zo heeft hij eten in de winter." Daarom bewaart hij de nootjes in de grond.' }
    ] },

  { id: 'n1-bos-2', thema: 'bos', niv: 1, nr: 2, titel: 'De egel', pic: '🦔',
    al: [
      ['Een egel loopt door het bos.', 'Hij heeft heel veel stekels.', 'Het is koud.'],
      ['De egel maakt een nest van blaadjes.', 'Daar kruipt hij in.', 'Hij gaat lang slapen.'],
      ['Pas in de lente wordt hij wakker.', 'Dan heeft hij veel honger.', 'Hij eet wormen en kevers.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat zijn stekels?',
        o: [{ t: 'Scherpe punten op zijn rug', ok: 1 }, { t: 'Kleine pootjes', f: 'eigen' }, { t: 'Lange haren op zijn kop', f: 'eigen' }],
        bw: [0, 1], hint: 'Denk aan een egel. Wat prikt er als je hem aanraakt?',
        uitleg: 'Stekels zijn scherpe punten. Een egel heeft er heel veel op zijn rug.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Daar kruipt hij in." Waar is "daar"? Klik op dat woord.',
        ok: [[1, 0, 'nest']], al: 1,
        hint: 'Lees de zin ervoor. Wat maakt de egel?',
        uitleg: 'De egel maakt een nest van blaadjes. Daar kruipt hij in: in het nest.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom maakt de egel een nest?',
        o: [{ t: 'Hij gaat de hele winter slapen.', ok: 1 }, { t: 'Hij gaat eieren leggen.', f: 'eigen' }, { t: 'Hij wil wormen vangen.', f: 'verkeerdeplek' }],
        bw: [1, 2], hint: 'Het is koud. Wat gaat de egel in het nest doen?',
        uitleg: 'Het is koud en de egel gaat lang slapen, tot de lente. Daarvoor maakt hij een warm nest.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In de lente eet de egel blaadjes.', ok: 'niet', bw: [2, 2],
        hint: 'Lees het laatste stukje. Wat eet de egel?',
        uitleg: 'Er staat: "Hij eet wormen en kevers." De blaadjes zijn voor zijn nest.' }
    ] },

  { id: 'n1-bos-3', thema: 'bos', niv: 1, nr: 3, titel: 'Tik, tik, tik', pic: '🌲', soort: 'gedicht',
    al: [
      ['Tik, tik, tik, wat hoor ik daar?', 'Wie tikt er op de boom?', 'Is het een kabouter?', 'Of is het maar een droom?'],
      ['Ik kijk omhoog, heel stil.', 'Daar zit een specht, zwart, wit en rood.', 'Hij tikt een gat met zijn snavel.', 'Daar maakt hij zijn nest, warm en groot.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een gedicht', ok: 1 }, { t: 'Een brief', f: 'eigen' }, { t: 'Een tekst die zegt hoe je iets doet', f: 'eigen' }],
        hint: 'Zeg de laatste woorden hardop: boom, droom. Rood, groot. Wat hoor je?',
        uitleg: 'Boom en droom rijmen. Rood en groot ook. Een tekst met rijm en korte regels is een gedicht.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De specht tikt met zijn poot.', ok: 'niet', bw: [1, 2],
        hint: 'Lees de derde regel van het tweede stukje. Waarmee tikt hij?',
        uitleg: 'Er staat: "Hij tikt een gat met zijn snavel." Niet met zijn poot.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom tikt de specht een gat? Klik op die zin.',
        ok: [[1, 3]], al: 1,
        hint: 'Wat doet de specht met het gat?',
        uitleg: 'In het gat maakt de specht zijn nest. Daarom tikt hij een gat in de boom.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een snavel?',
        o: [{ t: 'De mond van een vogel', ok: 1 }, { t: 'De staart van een vogel', f: 'eigen' }, { t: 'Een soort boom', f: 'eigen' }],
        bw: [1, 2], hint: 'Een vogel heeft geen lippen. Waarmee eet hij?',
        uitleg: 'Een snavel is de harde mond van een vogel. Een specht tikt er ook mee.' }
    ] },

  // ---------- Buiten spelen ----------
  { id: 'n1-spel-1', thema: 'spelen', niv: 1, nr: 1, titel: 'Tikkertje', pic: '🏃',
    al: [
      ['Tikkertje speel je met veel kinderen.', 'Eén kind is de tikker.'],
      ['De tikker telt tot tien.', 'De andere kinderen rennen weg.', 'Dan rent de tikker achter ze aan.'],
      ['Tikt de tikker jou?', 'Dan ben jij de tikker.', 'Nu moet jij gaan tikken!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'De tikker telt tot twintig.', ok: 'niet', bw: [1, 0],
        hint: 'Lees de eerste zin van het tweede stukje.',
        uitleg: 'Er staat: "De tikker telt tot tien." Niet tot twintig.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waarom lees je deze tekst?',
        o: [{ t: 'Om te leren hoe je tikkertje speelt', ok: 1 }, { t: 'Om te lachen om een grap', f: 'eigen' }, { t: 'Om te weten hoe laat het is', f: 'eigen' }],
        hint: 'Waar gaat elke zin over? Over een spel of over een grap?',
        uitleg: 'De tekst legt stap voor stap uit hoe tikkertje gaat. Je leert er het spel van.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'De tikker rent "achter ze aan". Wie zijn "ze"? Klik op dat woord.',
        ok: [[1, 1, 'kinderen']], al: 1,
        hint: 'Lees de zin ervoor. Wie rennen er weg?',
        uitleg: 'De andere kinderen rennen weg. De tikker rent achter die kinderen aan.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wie wordt de nieuwe tikker?',
        o: [{ t: 'Het kind dat getikt is', ok: 1 }, { t: 'Het kind dat het hardst rent', f: 'eigen' }, { t: 'Het kind dat tot tien telt', f: 'verwijs' }],
        bw: [2, 1], hint: 'Lees het laatste stukje. Wat gebeurt er als jij getikt bent?',
        uitleg: 'Tikt de tikker jou? Dan ben jij de tikker. Het kind dat getikt is, wordt de nieuwe tikker.' }
    ] },

  { id: 'n1-spel-2', thema: 'spelen', niv: 1, nr: 2, titel: 'De hut', pic: '⛺',
    al: [
      ['Mo en Fien bouwen een hut.', 'Ze pakken takken en een oud laken.', 'De hut wordt mooi.'],
      ['Dan begint het te regenen.', 'Mo en Fien kruipen in de hut.', 'Drup, drup, drup.', 'Het laken wordt nat.'],
      ['Mama roept: "Kom maar binnen!"', 'Er is warme chocomelk.', 'Morgen bouwen ze verder.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een laken?',
        o: [{ t: 'Een groot doek voor op je bed', ok: 1 }, { t: 'Een dikke tak', f: 'verkeerdeplek' }, { t: 'Een soort jas', f: 'eigen' }],
        bw: [0, 1], hint: 'Je slaapt eronder of erop. Het is van stof.',
        uitleg: 'Een laken is een groot doek. Het ligt op je bed. Mo en Fien maken er een dak van.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom kruipen Mo en Fien in de hut? Klik op die zin.',
        ok: [[1, 0]], al: 1,
        hint: 'Wat gebeurt er net voordat ze in de hut kruipen?',
        uitleg: 'Het begint te regenen. Daarom kruipen Mo en Fien in de hut.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Mo en Fien krijgen warme chocomelk.', ok: 'waar', bw: [2, 1],
        hint: 'Lees het laatste stukje.',
        uitleg: 'Er staat: "Er is warme chocomelk." Mama roept ze binnen en ze krijgen chocomelk.' },
      { vh: 'infereren', vorm: 'mc', v: 'Blijven Mo en Fien droog in de hut?',
        o: [{ t: 'Nee, want het laken wordt nat.', ok: 1 }, { t: 'Ja, de hut is helemaal droog.', f: 'eigen' }, { t: 'Ja, want het is een oud laken.', f: 'signaal' }],
        bw: [1, 3], hint: 'Drup, drup, drup. Wat gebeurt er met het laken?',
        uitleg: 'Het laken wordt nat en het druppelt. De hut houdt de regen dus niet goed tegen.' }
    ] },

  { id: 'n1-spel-3', thema: 'spelen', niv: 1, nr: 3, titel: 'Nieuw: een speeltuin!', pic: '🛝',
    al: [
      ['In de straat van Sara is een nieuwe speeltuin.', 'Er is een glijbaan en een schommel.', 'Er is ook een rek om op te klimmen.'],
      ['Zaterdag gaat hij open.', 'De burgemeester komt ook.', 'Zij knipt een lint door.'],
      ['Daarna mogen alle kinderen spelen.', 'Sara gaat als eerste naar de glijbaan!', 'Wat gaat dat snel!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Wat is er in de nieuwe speeltuin?',
        o: [{ t: 'Een glijbaan', ok: 1 }, { t: 'Een zwembad', f: 'eigen' }, { t: 'Een zandbak', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees het eerste stukje. Wat staat er in de speeltuin?',
        uitleg: 'Er is een glijbaan, een schommel en een rek om op te klimmen. Een zwembad of zandbak staat er niet bij.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Zij knipt een lint door." Wie is "zij"? Klik op dat woord.',
        ok: [[1, 1, 'burgemeester']], al: 1,
        hint: 'Lees de zin ervoor. Wie komt er ook?',
        uitleg: 'De burgemeester komt ook. Zij knipt het lint door.' },
      { vh: 'infereren', vorm: 'wn', v: 'Sara wil graag in de speeltuin spelen.', ok: 'waar', bw: [2, 1],
        hint: 'Wat doet Sara als de speeltuin open is?',
        uitleg: 'Sara gaat als eerste naar de glijbaan. Ze wil dus graag spelen.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat deze tekst over?',
        o: [{ t: 'Er gaat een nieuwe speeltuin open.', ok: 1 }, { t: 'Sara is jarig.', f: 'eigen' }, { t: 'De burgemeester gaat verhuizen.', f: 'deel' }],
        hint: 'Waar gaan alle stukjes over?',
        uitleg: 'Alle stukjes gaan over de nieuwe speeltuin: wat erin staat en dat hij opengaat.' }
    ] },

  // ---------- Eten en drinken ----------
  { id: 'n1-eten-1', thema: 'eten', niv: 1, nr: 1, titel: 'Een smoothie maken', pic: '🍓',
    al: [
      ['Wil je een smoothie maken?', 'Je hebt een banaan nodig.', 'Je hebt ook aardbeien en melk nodig.'],
      ['Pel de banaan.', 'Breek hem in stukjes.', 'Doe de stukjes in de blender.'],
      ['Doe de aardbeien en de melk erbij.', 'Vraag een grote mens om de blender aan te zetten.', 'Klaar! Drink het meteen op.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat doe je eerst?',
        o: [{ t: 'De banaan pellen', ok: 1 }, { t: 'De blender aanzetten', f: 'structuur' }, { t: 'De melk erbij doen', f: 'structuur' }],
        hint: 'Kijk in het tweede stukje. Wat staat er bovenaan?',
        uitleg: 'Eerst pel je de banaan. Daarna doe je de rest erbij en pas dan gaat de blender aan.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Je hebt een sinaasappel nodig.', ok: 'niet', bw: [0, 2],
        hint: 'Lees het eerste stukje. Wat heb je nodig?',
        uitleg: 'Je hebt een banaan, aardbeien en melk nodig. Een sinaasappel staat er niet bij.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Breek hem in stukjes." Wat is "hem"? Klik op dat woord.',
        ok: [[1, 0, 'banaan']], al: 1,
        hint: 'Lees de zin ervoor. Wat pel je?',
        uitleg: 'Je pelt de banaan. Daarna breek je de banaan in stukjes.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is pellen?',
        o: [{ t: 'De schil eraf halen', ok: 1 }, { t: 'In stukjes breken', f: 'verkeerdeplek' }, { t: 'Heel hard roeren', f: 'eigen' }],
        bw: [1, 0], hint: 'Een banaan heeft een gele schil. Wat doe je daar eerst mee?',
        uitleg: 'Pellen is de schil eraf halen. Daarna kun je de banaan in stukjes breken.' }
    ] },

  { id: 'n1-eten-2', thema: 'eten', niv: 1, nr: 2, titel: 'Mag ik een snoepje?', pic: '🍬',
    al: [
      ['Jip staat bij de kast.', 'Daar ligt een zak snoep.', '"Mag ik een snoepje, mam?"'],
      ['"Nee", zegt mama.', '"We gaan zo eten."', 'Jip is een beetje boos.'],
      ['Na het eten krijgt Jip een appel.', 'Hij is rood en zoet.', '"Die is ook lekker!" zegt Jip.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom mag Jip geen snoepje?',
        o: [{ t: 'Ze gaan zo eten.', ok: 1 }, { t: 'Het snoep is op.', f: 'eigen' }, { t: 'Jip is boos.', f: 'omgekeerd' }],
        bw: [1, 1], hint: 'Wat zegt mama na "Nee"?',
        uitleg: 'Mama zegt: "We gaan zo eten." Daarom mag Jip nu geen snoepje. Jip is boos omdat hij er geen krijgt.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Hij is rood en zoet." Wat is "hij"? Klik op dat woord.',
        ok: [[2, 0, 'appel']], al: 2,
        hint: 'Wat is rood en zoet? Lees de zin ervoor.',
        uitleg: 'Jip krijgt een appel. De appel is rood en zoet.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Jip vindt de appel lekker.', ok: 'waar', bw: [2, 2],
        hint: 'Wat zegt Jip aan het eind?',
        uitleg: 'Jip zegt: "Die is ook lekker!" Hij vindt de appel dus lekker.' },
      { vh: 'woord', vorm: 'mc', v: 'Jip is "een beetje boos". Wat betekent dat?',
        o: [{ t: 'Hij is niet heel erg boos.', ok: 1 }, { t: 'Hij is heel erg boos.', f: 'omgekeerd' }, { t: 'Hij is blij.', f: 'eigen' }],
        bw: [1, 2], hint: 'Een beetje is niet veel.',
        uitleg: 'Een beetje boos is een klein beetje boos, niet heel erg.' }
    ] },

  { id: 'n1-eten-3', thema: 'eten', niv: 1, nr: 3, titel: 'Fruit', pic: '🍌',
    al: [
      ['Fruit is gezond.', 'Er zitten veel vitamines in.', 'Die heeft je lijf nodig.'],
      ['Een appel groeit aan een boom.', 'Een aardbei groeit laag bij de grond.', 'Een banaan komt uit een warm land.'],
      ['Eet dus elke dag fruit.', 'Dan blijf je fit!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Waar groeit een aardbei?',
        o: [{ t: 'Laag bij de grond', ok: 1 }, { t: 'Aan een hoge boom', f: 'verkeerdeplek' }, { t: 'Alleen in een warm land', f: 'verkeerdeplek' }],
        bw: [1, 1], hint: 'Lees het tweede stukje. Zoek het woord "aardbei".',
        uitleg: 'Er staat: "Een aardbei groeit laag bij de grond." Een appel groeit aan een boom.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Die heeft je lijf nodig." Wat is "die"? Klik op dat woord.',
        ok: [[0, 1, 'vitamines']], al: 0,
        hint: 'Lees de zin ervoor. Wat zit er in fruit?',
        uitleg: 'In fruit zitten vitamines. Die vitamines heeft je lijf nodig.' },
      { vh: 'infereren', vorm: 'wn', v: 'Bananen groeien in een koud land.', ok: 'niet', bw: [1, 2],
        hint: 'Waar komt een banaan vandaan?',
        uitleg: 'Er staat: "Een banaan komt uit een warm land." Niet uit een koud land.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat wil de schrijver zeggen?',
        o: [{ t: 'Eet elke dag fruit, want dat is gezond.', ok: 1 }, { t: 'Snoep is lekker.', f: 'eigen' }, { t: 'Een appel groeit aan een boom.', f: 'deel' }],
        hint: 'Lees het laatste stukje. Wat moet je doen?',
        uitleg: 'De schrijver vertelt dat fruit gezond is. Daarom zegt hij: eet elke dag fruit.' }
    ] }
);

// ===================== Niveau 2 (groep 4), deel 1 =====================
// Iets langere zinnen en teksten, 4 vragen per tekst, meerkeuze met 3 opties, gatentekst met makkelijke signaalwoorden.
BL_THEMAS.push(
  { id: 'zee', naam: 'Aan zee', ic: '🌊', zin: 'Wat vind je op het strand?' },
  { id: 'dierentuin', naam: 'Naar de dierentuin', ic: '🦒', zin: 'Welke dieren ga jij bekijken?' },
  { id: 'lichaam', naam: 'Je lijf', ic: '💪', zin: 'Hoe zorg je goed voor jezelf?' },
  { id: 'bieb', naam: 'In de bibliotheek', ic: '📚', zin: 'Welk boek ga jij lenen?' }
);

BL_TEKSTEN.push(
  // ---------- Aan zee ----------
  { id: 'n2-zee-1', thema: 'zee', niv: 2, nr: 1, titel: 'Een dag naar het strand', pic: '🏖️',
    al: [
      ['Het is warm, dus Lotte gaat met papa naar het strand.', 'Ze neemt een emmer en een schep mee.', 'Papa neemt de koelbox mee.'],
      ['Lotte bouwt een groot zandkasteel.', 'Ze maakt er een gracht omheen.', 'Ook zoekt ze mooie schelpen voor op de torens.'],
      ['Dan komt de zee steeds dichterbij.', 'Een golf loopt in de gracht.', 'Nog een golf, en nog een.', 'Het kasteel zakt langzaam in elkaar.'],
      ['Lotte vindt het niet erg.', '"Morgen bouw ik een nieuwe", zegt ze.']
    ],
    vragen: [
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 0], woord: 'dus',
        o: [{ t: 'dus', ok: 1 }, { t: 'maar', f: 'signaal' }, { t: 'of', f: 'signaal' }],
        hint: 'Het is warm. Wat is daarvan het gevolg?',
        uitleg: 'Omdat het warm is, gaat Lotte naar het strand. Voor een gevolg past "dus".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Ze maakt er een gracht omheen." Waar maakt Lotte een gracht omheen? Klik op dat woord.',
        ok: [[1, 0, 'zandkasteel']], al: 1,
        hint: 'Lees de zin ervoor. Wat bouwt Lotte?',
        uitleg: 'Lotte bouwt een zandkasteel. Om dat kasteel maakt ze een gracht.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zakt het kasteel in elkaar?',
        o: [{ t: 'De zee komt steeds dichterbij.', ok: 1 }, { t: 'Lotte stapt erop.', f: 'eigen' }, { t: 'Er liggen te veel schelpen op.', f: 'verkeerdeplek' }],
        bw: [2, 0], hint: 'Wat loopt er in de gracht?',
        uitleg: 'De zee komt steeds dichterbij. De golven lopen in de gracht. Daardoor zakt het kasteel in elkaar.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Lotte is verdrietig om haar kasteel.', ok: 'niet', bw: [3, 0],
        hint: 'Lees het laatste stukje. Wat vindt Lotte ervan?',
        uitleg: 'Er staat: "Lotte vindt het niet erg." Ze wil morgen een nieuwe bouwen.' }
    ] },

  { id: 'n2-zee-2', thema: 'zee', niv: 2, nr: 2, titel: 'De zeehond', pic: '🦭',
    al: [
      ['In de Waddenzee wonen veel zeehonden.', 'Ze zwemmen heel goed.', 'Onder water vangen ze vis.'],
      ['Als het eb is, komt er zand boven het water.', 'Daar gaan de zeehonden graag liggen.', 'Ze rusten uit in de zon.'],
      ['Een jonge zeehond heet een pup.', 'Soms ligt er een pup alleen op het strand.', 'Ga dan niet naar hem toe en raak hem niet aan.', 'Bel het zeehondencentrum.', 'Daar weten ze wat de pup nodig heeft.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een pup?',
        o: [{ t: 'Een jonge zeehond', ok: 1 }, { t: 'Een soort vis', f: 'eigen' }, { t: 'Een stuk zand in de zee', f: 'verkeerdeplek' }],
        bw: [2, 0], hint: 'Lees de eerste zin van het laatste stukje.',
        uitleg: 'Er staat: "Een jonge zeehond heet een pup."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Daar gaan de zeehonden graag liggen." Waar is "daar"? Klik op dat woord.',
        ok: [[1, 0, 'zand']], al: 1,
        hint: 'Lees de zin ervoor. Wat komt er boven het water?',
        uitleg: 'Bij eb komt er zand boven het water. Op dat zand gaan de zeehonden liggen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Zie je een pup alleen? Dan moet je hem aaien.', ok: 'niet', bw: [2, 2],
        hint: 'Wat moet je doen als je een pup alleen ziet?',
        uitleg: 'Er staat: "Ga dan niet naar hem toe en raak hem niet aan." Je belt het zeehondencentrum.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat het laatste stukje over?',
        o: [{ t: 'Wat je doet als je een pup alleen ziet', ok: 1 }, { t: 'Hoe zeehonden vis vangen', f: 'verkeerdeplek' }, { t: 'Wanneer het eb is', f: 'verkeerdeplek' }],
        hint: 'Lees het laatste stukje nog een keer. Over wie gaat het?',
        uitleg: 'Het laatste stukje gaat over een pup die alleen ligt, en wat jij dan moet doen.' }
    ] },

  { id: 'n2-zee-3', thema: 'zee', niv: 2, nr: 3, titel: 'Een kaart uit Zeeland', pic: '📮', soort: 'brief',
    al: [
      ['Lieve oma,'],
      ['We zijn op vakantie in Zeeland.', 'Ons huisje staat vlak bij de duinen.', 'Elke dag gaan we naar het strand.'],
      ['Gisteren heb ik een krab gevangen.', 'Hij kneep in mijn vinger!', 'Toen heb ik hem snel teruggezet in het water.'],
      ['Zaterdag komen we weer naar huis.', 'Ik neem een mooie schelp voor u mee.', 'Veel liefs van Daan']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een kaart aan oma', ok: 1 }, { t: 'Een tekst over krabben', f: 'deel' }, { t: 'Een uitnodiging voor een feest', f: 'eigen' }],
        hint: 'Kijk naar het begin en het eind. Aan wie schrijft Daan?',
        uitleg: 'Het begint met "Lieve oma" en eindigt met "Veel liefs van Daan". Daan stuurt oma een kaart.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom zet Daan de krab snel terug? Klik op die zin.',
        ok: [[2, 1]], al: 2,
        hint: 'Wat doet de krab met Daan?',
        uitleg: 'De krab kneep in zijn vinger. Dat deed pijn, dus zette Daan hem snel terug.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Daan krijgt een schelp van oma.', ok: 'niet', bw: [3, 1],
        hint: 'Wie neemt de schelp mee voor wie?',
        uitleg: 'Daan schrijft: "Ik neem een mooie schelp voor u mee." Oma krijgt de schelp van Daan.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Hij kneep in mijn vinger!" Wie is "hij"? Klik op dat woord.',
        ok: [[2, 0, 'krab']], al: 2,
        hint: 'Lees de zin ervoor. Wat heeft Daan gevangen?',
        uitleg: 'Daan heeft een krab gevangen. Die krab kneep in zijn vinger.' }
    ] },

  // ---------- Naar de dierentuin ----------
  { id: 'n2-dier-1', thema: 'dierentuin', niv: 2, nr: 1, titel: 'De giraf', pic: '🦒',
    al: [
      ['De giraf is het langste dier ter wereld.', 'Hij heeft lange poten en een heel lange nek.', 'Toch zitten er maar zeven botjes in zijn nek.', 'Dat zijn er net zo veel als in jouw nek!'],
      ['Een giraf eet blaadjes van hoge bomen.', 'Andere dieren kunnen daar niet bij.', 'Zo heeft de giraf altijd genoeg eten.'],
      ['Zijn tong is bijna een halve meter lang.', 'Daarmee trekt hij de blaadjes van de takken.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Een giraf heeft meer botjes in zijn nek dan jij.', ok: 'niet', bw: [0, 3],
        hint: 'Lees de laatste zin van het eerste stukje.',
        uitleg: 'Er staat dat het er net zo veel zijn als in jouw nek: zeven.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom heeft de giraf altijd genoeg eten?',
        o: [{ t: 'Hij kan bij blaadjes waar andere dieren niet bij kunnen.', ok: 1 }, { t: 'Hij eet heel weinig.', f: 'eigen' }, { t: 'De verzorger geeft hem extra eten.', f: 'eigen' }],
        bw: [1, 1], hint: 'Lees het tweede stukje. Wie kan er nog meer bij die hoge blaadjes?',
        uitleg: 'Andere dieren kunnen niet bij de hoge blaadjes. Die blijven dus over voor de giraf.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Daarmee trekt hij de blaadjes van de takken." Waarmee? Klik op dat woord.',
        ok: [[2, 0, 'tong']], al: 2,
        hint: 'Lees de zin ervoor. Wat is bijna een halve meter lang?',
        uitleg: 'Met zijn lange tong trekt de giraf de blaadjes van de takken.' },
      { vh: 'signaal', vorm: 'mc', v: 'Er staat: "Toch zitten er maar zeven botjes in zijn nek." Waarom staat er "toch"?',
        o: [{ t: 'Je zou verwachten dat er meer botjes in zo\'n lange nek zitten.', ok: 1 }, { t: 'Er zitten heel veel botjes in.', f: 'omgekeerd' }, { t: 'De nek van een giraf is kort.', f: 'eigen' }],
        bw: [0, 2], hint: 'Zijn nek is heel lang. Hoeveel botjes zou je dan denken?',
        uitleg: 'Bij zo\'n lange nek denk je aan veel botjes. Het zijn er toch maar zeven. "Toch" laat zien dat het anders is dan je denkt.' }
    ] },

  { id: 'n2-dier-2', thema: 'dierentuin', niv: 2, nr: 2, titel: 'Waar is de pet van Joep?', pic: '🐒',
    al: [
      ['Joep en zijn zus Isa staan bij de apen.', 'Joep leunt over het hek.', 'Oei, zijn pet valt naar beneden!'],
      ['Een kleine aap pakt de pet.', 'Hij zet hem op zijn eigen hoofd.', 'Alle mensen moeten lachen.'],
      ['Joep vindt het niet grappig.', 'Isa gaat snel een verzorger halen.', 'De verzorger gaat het hok in met een banaan.', 'De aap laat de pet vallen en pakt de banaan.'],
      ['Joep krijgt zijn pet terug.', 'Vanaf nu leunt hij niet meer over het hek.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom neemt de verzorger een banaan mee?',
        o: [{ t: 'Dan laat de aap de pet los.', ok: 1 }, { t: 'De verzorger heeft zelf honger.', f: 'eigen' }, { t: 'Joep wil een banaan.', f: 'verwijs' }],
        bw: [2, 3], hint: 'Wat doet de aap als hij de banaan ziet?',
        uitleg: 'De aap wil de banaan liever dan de pet. Hij laat de pet vallen en pakt de banaan.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Hij zet hem op zijn eigen hoofd." Wat is "hem"? Klik op dat woord.',
        ok: [[1, 0, 'pet']], al: 1,
        hint: 'Lees de zin ervoor. Wat pakt de aap?',
        uitleg: 'De aap pakt de pet. Die pet zet hij op zijn eigen hoofd.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Joep lacht om de aap met zijn pet.', ok: 'niet', bw: [2, 0],
        hint: 'Lees het derde stukje. Wat vindt Joep ervan?',
        uitleg: 'De andere mensen lachen. Maar er staat: "Joep vindt het niet grappig."' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Wat leert Joep ervan? Klik op die zin.',
        ok: [[3, 1]], al: 3,
        hint: 'Kijk in het laatste stukje. Wat doet Joep vanaf nu anders?',
        uitleg: 'Joep leunt vanaf nu niet meer over het hek. Dat heeft hij geleerd.' }
    ] },

  { id: 'n2-dier-3', thema: 'dierentuin', niv: 2, nr: 3, titel: 'Regels in de dierentuin', pic: '📋',
    al: [
      ['In de dierentuin gelden een paar regels.', 'Zo blijven de mensen en de dieren veilig.'],
      ['Geef de dieren geen eten.', 'Ze kunnen ziek worden van ons eten.', 'De verzorgers weten wat goed voor ze is.'],
      ['Tik niet op het glas.', 'Daar schrikken de dieren van.'],
      ['Blijf altijd achter het hek.', 'Gooi je afval in de afvalbak.', 'Dan heb je een fijne dag!']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waarom is deze tekst geschreven?',
        o: [{ t: 'Om te vertellen wat je wel en niet mag doen', ok: 1 }, { t: 'Om een grappig verhaal te vertellen', f: 'eigen' }, { t: 'Om te vertellen wat een aap eet', f: 'eigen' }],
        hint: 'Lees de eerste zin. Wat staat er in deze tekst?',
        uitleg: 'De tekst geeft regels voor de dierentuin. Hij vertelt wat je wel en niet mag doen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom mag je de dieren geen eten geven? Klik op die zin.',
        ok: [[1, 1]], al: 1,
        hint: 'Lees de zin na "Geef de dieren geen eten."',
        uitleg: 'Ze kunnen ziek worden van ons eten. Daarom mag je ze niets geven.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Daar schrikken de dieren van." Waarvan? Klik op dat woord.',
        ok: [[2, 0, 'tik']], al: 2,
        hint: 'Lees de zin ervoor. Wat mag je niet doen?',
        uitleg: 'Je mag niet op het glas tikken. Van dat tikken schrikken de dieren.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Je mag over het hek klimmen.', ok: 'niet', bw: [3, 0],
        hint: 'Lees het laatste stukje. Wat staat er over het hek?',
        uitleg: 'Er staat: "Blijf altijd achter het hek." Ook niet als je een dier beter wilt zien.' }
    ] },

  // ---------- Je lijf ----------
  { id: 'n2-lijf-1', thema: 'lichaam', niv: 2, nr: 1, titel: 'Je tanden', pic: '🦷',
    al: [
      ['Een klein kind heeft twintig tanden.', 'Dat zijn melktanden.'],
      ['Als je ongeveer zes jaar bent, gaat er een tand wiebelen.', 'Na een tijdje valt hij eruit.', 'Op die plek komt een nieuwe tand.', 'Die nieuwe tand blijft je hele leven.'],
      ['Daarom is het slim om goed te poetsen.', 'Poets twee keer per dag, elke keer twee minuten.', 'Dan blijven je tanden sterk en gezond.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Hoeveel melktanden heeft een klein kind?',
        o: [{ t: 'Twintig', ok: 1 }, { t: 'Twee', f: 'verkeerdeplek' }, { t: 'Zes', f: 'verkeerdeplek' }],
        bw: [0, 0], hint: 'Lees de eerste zin.',
        uitleg: 'Er staat: "Een klein kind heeft twintig tanden." Twee en zes gaan over iets anders.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Na een tijdje valt hij eruit." Wat is "hij"? Klik op dat woord.',
        ok: [[1, 0, 'tand']], al: 1,
        hint: 'Lees de zin ervoor. Wat gaat er wiebelen?',
        uitleg: 'Er gaat een tand wiebelen. Die tand valt er na een tijdje uit.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [2, 0], woord: 'Daarom',
        o: [{ t: 'Daarom', ok: 1 }, { t: 'Maar', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Een nieuwe tand blijft je hele leven. Wat volgt daaruit?',
        uitleg: 'Omdat je nieuwe tanden je hele leven blijven, moet je goed poetsen. Voor zo\'n reden past "Daarom".' },
      { vh: 'infereren', vorm: 'wn', v: 'Een kind van drie heeft nog melktanden.', ok: 'waar', bw: [1, 0],
        hint: 'Wanneer gaat de eerste tand wiebelen?',
        uitleg: 'De eerste tand gaat wiebelen als je ongeveer zes bent. Een kind van drie heeft dus alleen nog melktanden.' }
    ] },

  { id: 'n2-lijf-2', thema: 'lichaam', niv: 2, nr: 2, titel: 'Een gat in mijn knie', pic: '🩹',
    al: [
      ['Mees fietst heel hard over de stoep.', 'Dan ziet hij een steen te laat.', 'Hij valt met zijn fiets op de grond.'],
      ['Er zit een gat in zijn knie.', 'Er komt een beetje bloed uit.', 'Mees huilt.'],
      ['Mama spoelt de knie schoon met water.', 'Daarna plakt ze er een pleister op.', 'Na een paar dagen zit er een korstje op.'],
      ['"Niet aan pulken", zegt mama.', '"Onder het korstje maakt je lijf nieuwe huid."']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom valt Mees?',
        o: [{ t: 'Hij fietst hard en ziet de steen te laat.', ok: 1 }, { t: 'Zijn fiets is kapot.', f: 'eigen' }, { t: 'Hij heeft een gat in zijn knie.', f: 'omgekeerd' }],
        bw: [0, 1], hint: 'Lees het eerste stukje. Wat ziet Mees te laat?',
        uitleg: 'Mees fietst hard en ziet de steen te laat. Daardoor valt hij. Het gat in zijn knie komt door de val.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Wat doet mama eerst? Klik op die zin.',
        ok: [[2, 0]], al: 2,
        hint: 'Kijk in het derde stukje. Zoek het woord "Daarna". Wat gebeurt daarvoor?',
        uitleg: 'Eerst spoelt mama de knie schoon. Daarna plakt ze er een pleister op.' },
      { vh: 'woord', vorm: 'mc', v: 'Mama zegt: "Niet aan pulken." Wat bedoelt ze?',
        o: [{ t: 'Niet met je vingers aan het korstje peuteren', ok: 1 }, { t: 'Niet meer fietsen', f: 'eigen' }, { t: 'Niet huilen', f: 'eigen' }],
        bw: [3, 0], hint: 'Waar gaat het over? Over het korstje.',
        uitleg: 'Pulken is met je vingers ergens aan peuteren. Mees moet het korstje laten zitten.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Onder het korstje groeit nieuwe huid.', ok: 'waar', bw: [3, 1],
        hint: 'Lees wat mama als laatste zegt.',
        uitleg: 'Mama zegt: "Onder het korstje maakt je lijf nieuwe huid."' }
    ] },

  { id: 'n2-lijf-3', thema: 'lichaam', niv: 2, nr: 3, titel: 'Zo was je je handen', pic: '🧼',
    al: [
      ['Op je handen zitten veel kleine beestjes.', 'Je ziet ze niet, maar ze kunnen je wel ziek maken.', 'Was daarom je handen na de wc en voor het eten.'],
      ['Maak je handen nat.', 'Doe er zeep op.', 'Wrijf je handen goed over elkaar.', 'Vergeet je duimen niet!'],
      ['Tel langzaam tot twintig.', 'Spoel dan de zeep eraf.', 'Droog je handen af met een schone handdoek.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat doe je eerst?',
        o: [{ t: 'Je handen nat maken', ok: 1 }, { t: 'Tot twintig tellen', f: 'structuur' }, { t: 'Je handen afdrogen', f: 'structuur' }],
        hint: 'Kijk naar het begin van het tweede stukje.',
        uitleg: 'Eerst maak je je handen nat. Dan zeep, wrijven, tellen, afspoelen en afdrogen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'maar',
        o: [{ t: 'maar', ok: 1 }, { t: 'dus', f: 'signaal' }, { t: 'want', f: 'signaal' }],
        hint: 'Je ziet ze niet. Toch kunnen ze je ziek maken. Wat voor woord past bij zo\'n tegenstelling?',
        uitleg: 'Je ziet de beestjes niet, maar ze kunnen je wel ziek maken. Bij zo\'n tegenstelling past "maar".' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Wanneer moet je je handen wassen? Klik op die zin.',
        ok: [[0, 2]], al: 0,
        hint: 'Kijk in het eerste stukje. Zoek de woorden "na" en "voor".',
        uitleg: 'Er staat: "Was daarom je handen na de wc en voor het eten."' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom tel je tot twintig?',
        o: [{ t: 'Zo was je lang genoeg.', ok: 1 }, { t: 'Zo leer je tellen.', f: 'eigen' }, { t: 'Dan droogt de zeep.', f: 'eigen' }],
        bw: [2, 0], hint: 'Wat doe je terwijl je telt? Wat gebeurt er dan met de beestjes?',
        uitleg: 'Terwijl je telt, wrijf je je handen. Zo was je lang genoeg om de beestjes weg te krijgen.' }
    ] },

  // ---------- In de bibliotheek ----------
  { id: 'n2-bieb-1', thema: 'bieb', niv: 2, nr: 1, titel: 'Een boek lenen', pic: '📖',
    al: [
      ['In de bibliotheek staan heel veel boeken.', 'Je mag ze lenen.', 'Voor kinderen is dat gratis.'],
      ['Kies een boek uit de kast.', 'Neem het mee naar de scanner.', 'Scan eerst je pasje en dan het boek.', 'Nu mag je het boek mee naar huis nemen.'],
      ['Thuis kun je het lekker lezen.', 'Na een paar weken breng je het boek terug.', 'Dan kun je meteen een nieuw boek kiezen!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Wat kost lenen voor een kind?',
        o: [{ t: 'Niets, het is gratis.', ok: 1 }, { t: 'Een euro per boek.', f: 'eigen' }, { t: 'Dat staat er niet.', f: 'letterlijk' }],
        bw: [0, 2], hint: 'Lees de laatste zin van het eerste stukje.',
        uitleg: 'Er staat: "Voor kinderen is dat gratis." Gratis betekent dat het niets kost.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Wat scan je eerst? Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in het tweede stukje de zin met "eerst".',
        uitleg: 'Er staat: "Scan eerst je pasje en dan het boek." Eerst het pasje dus.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent lenen?',
        o: [{ t: 'Iets een tijdje mogen hebben en dan terugbrengen', ok: 1 }, { t: 'Iets kopen in een winkel', f: 'eigen' }, { t: 'Iets aan een ander geven', f: 'omgekeerd' }],
        bw: [2, 1], hint: 'Wat doe je na een paar weken met het boek?',
        uitleg: 'Je neemt het boek mee en brengt het na een paar weken terug. Dat is lenen.' },
      { vh: 'infereren', vorm: 'wn', v: 'Zonder pasje kun je geen boek lenen.', ok: 'waar', bw: [1, 2],
        hint: 'Wat scan je bij de scanner?',
        uitleg: 'Bij de scanner scan je eerst je pasje. Je hebt het pasje dus nodig om te lenen.' }
    ] },

  { id: 'n2-bieb-2', thema: 'bieb', niv: 2, nr: 2, titel: 'Ravi zoekt een boek', pic: '🔍',
    al: [
      ['Ravi wil een boek over dino\'s.', 'Hij loopt langs alle kasten, maar hij ziet het niet.', 'Er zijn zo veel boeken!'],
      ['Dan vraagt hij het aan de mevrouw van de bibliotheek.', 'Zij wijst naar een kast met een bordje.', 'Op het bordje staat een dino.', 'Daar staan alle boeken over dieren van vroeger.'],
      ['Ravi kiest een dik boek met grote plaatjes.', 'Thuis leest hij het in één keer uit.', 'Morgen gaat hij een tweede boek halen.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Hoe vindt Ravi het boek?',
        o: [{ t: 'Heel leuk', ok: 1 }, { t: 'Saai', f: 'omgekeerd' }, { t: 'Te moeilijk', f: 'eigen' }],
        bw: [2, 1], hint: 'Hij leest het in één keer uit. En wat wil hij morgen?',
        uitleg: 'Ravi leest het boek in één keer uit en wil morgen nog een boek. Hij vindt het dus heel leuk.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Zij wijst naar een kast met een bordje." Wie is "zij"? Klik op dat woord.',
        ok: [[1, 0, 'mevrouw']], al: 1,
        hint: 'Lees de zin ervoor. Aan wie vraagt Ravi het?',
        uitleg: 'Ravi vraagt het aan de mevrouw van de bibliotheek. Zij wijst naar de kast.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Ravi vindt het boek meteen zelf.', ok: 'niet', bw: [0, 1],
        hint: 'Lees het eerste en tweede stukje. Wie helpt Ravi?',
        uitleg: 'Ravi ziet het boek eerst niet. De mevrouw van de bibliotheek helpt hem.' },
      { vh: 'signaal', vorm: 'mc', v: 'Er staat: "Hij loopt langs alle kasten, maar hij ziet het niet." Wat laat "maar" zien?',
        o: [{ t: 'Het gaat anders dan Ravi wil.', ok: 1 }, { t: 'Er komt nog iets bij.', f: 'signaal' }, { t: 'Het gebeurt daarna.', f: 'signaal' }],
        bw: [0, 1], hint: 'Ravi zoekt. Vindt hij het boek?',
        uitleg: 'Ravi zoekt het boek, maar hij vindt het niet. "Maar" laat zien dat het anders gaat dan hij wil.' }
    ] },

  { id: 'n2-bieb-3', thema: 'bieb', niv: 2, nr: 3, titel: 'Nieuws: een leesclub', pic: '📰',
    al: [
      ['De bibliotheek in Bergen start een leesclub voor kinderen.', 'De club is voor kinderen van zes tot negen jaar.'],
      ['Elke woensdagmiddag komen de kinderen bij elkaar.', 'Ze lezen samen een boek.', 'Daarna praten ze erover.', 'Wat vond je spannend?', 'Wat vond je grappig?'],
      ['Meedoen is gratis.', 'Je moet je wel eerst aanmelden bij de balie.', 'Er kunnen maar tien kinderen meedoen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat dit bericht over?',
        o: [{ t: 'Een nieuwe leesclub voor kinderen', ok: 1 }, { t: 'Een boek over Bergen', f: 'eigen' }, { t: 'Hoe je een boek leent', f: 'eigen' }],
        hint: 'Lees de eerste zin. Wat start de bibliotheek?',
        uitleg: 'De bibliotheek start een leesclub voor kinderen. Daar gaat het hele bericht over.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een kind van acht mag meedoen.', ok: 'waar', bw: [0, 1],
        hint: 'Voor welke kinderen is de club?',
        uitleg: 'De club is voor kinderen van zes tot negen jaar. Acht zit daartussen.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom moet je je snel aanmelden? Klik op die zin.',
        ok: [[2, 2]], al: 2,
        hint: 'Hoeveel kinderen kunnen er meedoen?',
        uitleg: 'Er kunnen maar tien kinderen meedoen. Ben je te laat, dan is de club vol.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een balie?',
        o: [{ t: 'Een soort tafel waar iemand je helpt', ok: 1 }, { t: 'Een kast vol boeken', f: 'eigen' }, { t: 'Een boek over een club', f: 'eigen' }],
        bw: [2, 1], hint: 'Daar meld je je aan. Wie zit daar?',
        uitleg: 'Een balie is een soort hoge tafel. Daar zit iemand die je helpt, bijvoorbeeld met aanmelden.' }
    ] }
);

// ===================== Niveau 2 (groep 4), deel 2 =====================
// Dezelfde thema's als in groep 5 en 7, maar op groep 4-niveau. zinJong = ondertitel voor groep 3 en 4.
for (const [id, z] of [['verkeer', 'Hoe kom je veilig op school?'], ['ruimte', 'Wat zie je in de lucht?'], ['winter', 'Wat doen dieren als het koud is?'], ['bijen', 'Wat doet een bij de hele dag?']]) {
  const t = BL_THEMAS.find(x => x.id === id); if (t) t.zinJong = z;
}

BL_TEKSTEN.push(
  // ---------- Veilig in het verkeer ----------
  { id: 'n2-vk-1', thema: 'verkeer', niv: 2, nr: 1, titel: 'Oversteken', pic: '🚸',
    al: [
      ['Wil je oversteken?', 'Zoek dan een veilige plek.', 'Een zebrapad is het best.'],
      ['Blijf eerst op de stoep staan.', 'Kijk naar links, dan naar rechts en dan weer naar links.', 'Luister ook goed.', 'Hoor je een auto aankomen?', 'Wacht dan even.'],
      ['Is de weg vrij?', 'Steek dan recht over.', 'Kijk onderweg ook nog even opzij.', 'Loop rustig door en ren niet.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat doe je eerst?',
        o: [{ t: 'Op de stoep blijven staan', ok: 1 }, { t: 'Recht oversteken', f: 'structuur' }, { t: 'Rustig doorlopen', f: 'structuur' }],
        hint: 'Kijk in het tweede stukje. Zoek het woord "eerst".',
        uitleg: 'Eerst blijf je op de stoep staan. Daarna kijk en luister je. Pas als de weg vrij is, steek je over.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Welke kant op kijk je? Klik op die zin.',
        ok: [[1, 1]], al: 1,
        hint: 'Zoek de zin met links en rechts.',
        uitleg: 'Je kijkt naar links, dan naar rechts en dan weer naar links.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een zebrapad?',
        o: [{ t: 'Witte strepen op de weg waar je mag oversteken', ok: 1 }, { t: 'Een pad in de dierentuin', f: 'eigen' }, { t: 'Een fietspad naast de weg', f: 'eigen' }],
        bw: [0, 2], hint: 'Een zebra heeft strepen. Waar zie je die strepen op straat?',
        uitleg: 'Een zebrapad heeft witte strepen, net als een zebra. Daar steek je veilig over.' },
      { vh: 'infereren', vorm: 'wn', v: 'Je mag oversteken als je een auto hoort aankomen.', ok: 'niet', bw: [1, 4],
        hint: 'Wat moet je doen als je een auto hoort?',
        uitleg: 'Hoor je een auto? Dan wacht je even. Je steekt pas over als de weg vrij is.' }
    ] },

  { id: 'n2-vk-2', thema: 'verkeer', niv: 2, nr: 2, titel: 'Fien fietst naar school', pic: '🚲',
    al: [
      ['Fien is zeven jaar.', 'Vandaag fietst ze voor het eerst naar school.', 'Papa fietst achter haar.'],
      ['Bij de hoek steekt Fien haar arm uit.', 'Zo weten de anderen dat ze afslaat.', 'Bij het stoplicht is het rood.', 'Fien stopt netjes.'],
      ['Dan springt het licht op groen.', 'Fien fietst verder.', 'Bij school zet ze haar fiets in het rek.', '"Goed gedaan!" zegt papa.', 'Fien is trots.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom fietst papa mee?',
        o: [{ t: 'Fien fietst voor het eerst naar school.', ok: 1 }, { t: 'Papa moet ook naar school.', f: 'eigen' }, { t: 'De fiets van Fien is kapot.', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees het eerste stukje. Wat doet Fien vandaag voor het eerst?',
        uitleg: 'Fien fietst voor het eerst naar school. Papa fietst mee om te kijken of het goed gaat.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom steekt Fien haar arm uit? Klik op die zin.',
        ok: [[1, 1]], al: 1,
        hint: 'Zoek de zin die begint met "Zo".',
        uitleg: 'Zo weten de anderen dat ze afslaat. Daarom steekt ze haar arm uit.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Fien fietst door het rode licht.', ok: 'niet', bw: [1, 3],
        hint: 'Wat doet Fien bij het rode licht?',
        uitleg: 'Er staat: "Fien stopt netjes." Ze fietst pas verder als het licht groen is.' },
      { vh: 'woord', vorm: 'mc', v: 'Fien is "trots". Hoe voelt ze zich?',
        o: [{ t: 'Blij omdat ze iets goed heeft gedaan', ok: 1 }, { t: 'Bang voor de auto\'s', f: 'eigen' }, { t: 'Boos op papa', f: 'eigen' }],
        bw: [2, 4], hint: 'Wat zegt papa net daarvoor?',
        uitleg: 'Papa zegt: "Goed gedaan!" Fien is blij dat het gelukt is. Dat is trots.' }
    ] },

  { id: 'n2-vk-3', thema: 'verkeer', niv: 2, nr: 3, titel: 'Het stoplicht', pic: '🚦',
    al: [
      ['Een stoplicht heeft drie kleuren: rood, oranje en groen.', 'Bij rood moet je stoppen.', 'Bij groen mag je rijden.', 'Bij oranje stop je als dat nog kan.'],
      ['Voor mensen die lopen, is er een eigen stoplicht.', 'Daarop staat een poppetje.', 'Een rood poppetje staat stil.', 'Een groen poppetje loopt.'],
      ['Soms zit er een knop bij het stoplicht.', 'Druk erop en wacht even.', 'Dan weet het stoplicht dat jij wilt oversteken.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Wat doe je bij een rood poppetje?',
        o: [{ t: 'Stil blijven staan', ok: 1 }, { t: 'Snel oversteken', f: 'omgekeerd' }, { t: 'Op de knop springen', f: 'eigen' }],
        bw: [1, 2], hint: 'Lees het tweede stukje. Wat doet het rode poppetje?',
        uitleg: 'Een rood poppetje staat stil. Dan moet jij ook stil blijven staan.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Druk erop en wacht even." Waarop druk je? Klik op dat woord.',
        ok: [[2, 0, 'knop']], al: 2,
        hint: 'Lees de zin ervoor. Wat zit er soms bij het stoplicht?',
        uitleg: 'Bij het stoplicht zit soms een knop. Op die knop druk je.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat het tweede stukje over?',
        o: [{ t: 'Het stoplicht voor mensen die lopen', ok: 1 }, { t: 'De kleuren voor auto\'s', f: 'verkeerdeplek' }, { t: 'De knop bij het stoplicht', f: 'verkeerdeplek' }],
        hint: 'Lees de eerste zin van het tweede stukje.',
        uitleg: 'Het tweede stukje gaat over het stoplicht met een poppetje. Dat is voor mensen die lopen.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom druk je op de knop? Klik op die zin.',
        ok: [[2, 2]], al: 2,
        hint: 'Wat weet het stoplicht als jij op de knop drukt?',
        uitleg: 'Als je drukt, weet het stoplicht dat jij wilt oversteken. Dan springt het poppetje op groen.' }
    ] },

  // ---------- De ruimte ----------
  { id: 'n2-ru-1', thema: 'ruimte', niv: 2, nr: 1, titel: 'De maan', pic: '🌙',
    al: [
      ['\'s Nachts zie je vaak de maan.', 'Hij lijkt te schijnen, net als een lamp.', 'Toch geeft de maan zelf geen licht.'],
      ['De zon schijnt op de maan.', 'De maan kaatst dat licht terug.', 'Daarom kunnen wij hem zien.'],
      ['De maan draait rondjes om de aarde.', 'Eén rondje duurt bijna een maand.', 'Lang geleden zijn er mensen op de maan geweest.', 'Ze kwamen er met een raket.']
    ],
    vragen: [
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 2], woord: 'Toch',
        o: [{ t: 'Toch', ok: 1 }, { t: 'Want', f: 'signaal' }, { t: 'Dus', f: 'signaal' }],
        hint: 'De maan lijkt te schijnen. Maar geeft hij zelf licht?',
        uitleg: 'De maan lijkt een lamp, maar hij geeft zelf geen licht. Dat is anders dan je denkt. Daar past "Toch".' },
      { vh: 'infereren', vorm: 'mc', v: 'Waar komt het licht van de maan vandaan?',
        o: [{ t: 'Van de zon', ok: 1 }, { t: 'Van de maan zelf', f: 'omgekeerd' }, { t: 'Van de sterren', f: 'eigen' }],
        bw: [1, 0], hint: 'Lees het tweede stukje. Wat schijnt er op de maan?',
        uitleg: 'De zon schijnt op de maan, en de maan kaatst dat licht terug.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Ze kwamen er met een raket." Wie zijn "ze"? Klik op dat woord.',
        ok: [[2, 2, 'mensen']], al: 2,
        hint: 'Lees de zin ervoor. Wie zijn er op de maan geweest?',
        uitleg: 'Er zijn mensen op de maan geweest. Die mensen kwamen er met een raket.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De maan draait in één week om de aarde.', ok: 'niet', bw: [2, 1],
        hint: 'Hoe lang duurt één rondje?',
        uitleg: 'Er staat: "Eén rondje duurt bijna een maand." Niet een week.' }
    ] },

  { id: 'n2-ru-2', thema: 'ruimte', niv: 2, nr: 2, titel: 'Sterren tellen', pic: '✨', soort: 'gedicht',
    al: [
      ['Ik lig in bed en kijk naar buiten.', 'De lucht is donker, zwart als inkt.', 'Daar zie ik één ster, en daar nog één.', 'Wat is het mooi hoe alles blinkt.'],
      ['Ik tel tot tien, ik tel tot twintig.', 'Ik tel tot honderd, zo veel licht!', 'Maar dan word ik heel erg moe.', 'Mijn ogen gaan vanzelf dicht.'],
      ['In mijn droom vlieg ik omhoog.', 'Ik pak een ster, zo klein en fijn.', 'Ik stop hem in mijn zak.', 'Wat zal het morgen gezellig zijn!']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waarom is dit een gedicht?',
        o: [{ t: 'Het heeft korte regels die rijmen.', ok: 1 }, { t: 'Het vertelt hoe je sterren telt.', f: 'eigen' }, { t: 'Het begint met "Lieve".', f: 'eigen' }],
        hint: 'Zeg de laatste woorden hardop: inkt, blinkt. Licht, dicht.',
        uitleg: 'Inkt en blinkt rijmen, licht en dicht ook. Korte regels die rijmen: dat is een gedicht.' },
      { vh: 'woord', vorm: 'klik', doel: 'woord', v: 'Hoe zwart is de lucht? Klik op dat woord.',
        ok: [[0, 1, 'inkt']], al: 0,
        hint: 'Lees de tweede regel. "Zwart als ..."',
        uitleg: 'De lucht is "zwart als inkt". Inkt is heel donker. Zo donker is de lucht.' },
      { vh: 'infereren', vorm: 'mc', v: 'Pakt het kind echt een ster?',
        o: [{ t: 'Nee, dat droomt het.', ok: 1 }, { t: 'Ja, door het raam.', f: 'eigen' }, { t: 'Ja, met een raket.', f: 'eigen' }],
        bw: [2, 0], hint: 'De ogen van het kind gaan dicht. Wat gebeurt er dan?',
        uitleg: 'Het kind valt in slaap. Er staat: "In mijn droom vlieg ik omhoog." Het pakt de ster dus in een droom.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Het kind telt tot duizend.', ok: 'niet', bw: [1, 1],
        hint: 'Tot hoeveel telt het kind?',
        uitleg: 'Het kind telt tot tien, twintig en honderd. Dan wordt het moe.' }
    ] },

  { id: 'n2-ru-3', thema: 'ruimte', niv: 2, nr: 3, titel: 'Sam wil astronaut worden', pic: '👩‍🚀',
    al: [
      ['Sam wil later astronaut worden.', 'Een astronaut reist met een raket de ruimte in.'],
      ['In de ruimte zweef je.', 'Je kunt niet gewoon lopen.', 'Daarom slapen astronauten in een slaapzak aan de muur.', 'Anders zweven ze weg!'],
      ['Je moet ook heel lang oefenen.', 'Je leert alles over de raket.', 'Je moet sterk en gezond zijn.'],
      ['Sam oefent nu al.', 'Ze zweeft door de kamer met haar armen wijd.', 'Haar broertje kijkt en lacht.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een astronaut?',
        o: [{ t: 'Iemand die de ruimte in reist', ok: 1 }, { t: 'Iemand die raketten verkoopt', f: 'eigen' }, { t: 'Een soort ster', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees de tweede zin.',
        uitleg: 'Een astronaut reist met een raket de ruimte in.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom slapen astronauten aan de muur? Klik op die zin.',
        ok: [[1, 3]], al: 1,
        hint: 'Zoek de zin die begint met "Anders".',
        uitleg: 'Anders zweven ze weg! Daarom zit de slaapzak vast aan de muur.' },
      { vh: 'infereren', vorm: 'wn', v: 'Sam zweeft echt door de kamer.', ok: 'niet', bw: [3, 1],
        hint: 'Kan je in je eigen kamer echt zweven? Wat doet Sam?',
        uitleg: 'Sam doet alsof. Ze oefent met haar armen wijd. Echt zweven kan alleen in de ruimte.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Ze zweeft door de kamer." Wie is "ze"? Klik op dat woord.',
        ok: [[3, 0, 'sam']], al: 3,
        hint: 'Lees de zin ervoor. Wie oefent er nu al?',
        uitleg: 'Sam oefent nu al. Zij zweeft door de kamer.' }
    ] },

  // ---------- Dieren in de winter ----------
  { id: 'n2-dw-1', thema: 'winter', niv: 2, nr: 1, titel: 'Vogels helpen in de winter', pic: '🐦',
    al: [
      ['In de winter is het koud.', 'Vogels vinden dan weinig eten.', 'Jij kunt ze helpen.'],
      ['Leg een vetbol in een voerbakje.', 'Zit de bol in een netje?', 'Haal het netje er dan eerst af.', 'Vogels kunnen met hun pootjes in het netje vast komen te zitten.'],
      ['Zet ook een bakje water neer.', 'Als het vriest, kunnen vogels moeilijk drinken.', 'Ververs het water elke dag.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom hebben vogels in de winter hulp nodig?',
        o: [{ t: 'Ze vinden weinig eten.', ok: 1 }, { t: 'Ze kunnen niet meer vliegen.', f: 'eigen' }, { t: 'Ze hebben het te warm.', f: 'omgekeerd' }],
        bw: [0, 1], hint: 'Lees het eerste stukje.',
        uitleg: 'In de winter vinden vogels weinig eten. Daarom kun je ze helpen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom haal je het netje van de vetbol? Klik op die zin.',
        ok: [[1, 3]], al: 1,
        hint: 'Wat kan er met de pootjes van een vogel gebeuren?',
        uitleg: 'Vogels kunnen met hun pootjes vast komen te zitten in het netje. Daarom haal je het eraf.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Je ververst het water één keer per week.', ok: 'niet', bw: [2, 2],
        hint: 'Lees de laatste zin.',
        uitleg: 'Er staat: "Ververs het water elke dag."' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent verversen?',
        o: [{ t: 'Oud water weggooien en nieuw water erin doen', ok: 1 }, { t: 'Het water opdrinken', f: 'eigen' }, { t: 'Het water laten bevriezen', f: 'eigen' }],
        bw: [2, 2], hint: 'In het woord zit "vers". Vers is nieuw.',
        uitleg: 'Verversen is iets nieuws, vers, neerzetten. Je gooit het oude water weg en doet er schoon water in.' }
    ] },

  { id: 'n2-dw-2', thema: 'winter', niv: 2, nr: 2, titel: 'De ijsbeer', pic: '🐻‍❄️',
    al: [
      ['De ijsbeer woont waar het heel koud is.', 'Overal ligt ijs en sneeuw.', 'Toch heeft hij het niet koud.'],
      ['Hij heeft een dikke vacht.', 'Onder zijn vacht zit een dikke laag vet.', 'Die houdt hem warm, net als een jas.'],
      ['Zijn vacht ziet er wit uit.', 'Zo valt hij niet op in de sneeuw.', 'Hij kan dan dicht bij een zeehond komen.', 'Dat is zijn eten.']
    ],
    vragen: [
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Die houdt hem warm." Wat is "die"? Klik op dat woord.',
        ok: [[1, 1, 'vet']], al: 1,
        hint: 'Lees de zin ervoor. Wat zit er onder zijn vacht?',
        uitleg: 'Onder zijn vacht zit een dikke laag vet. Dat vet houdt hem warm.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom is een witte vacht handig? Klik op die zin.',
        ok: [[2, 1]], al: 2, hint: 'Lees het laatste stukje. Wat gebeurt er in de witte sneeuw?',
        uitleg: 'In de witte sneeuw valt een witte ijsbeer niet op. Zo kan hij dicht bij een zeehond komen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een ijsbeer eet zeehonden.', ok: 'waar', bw: [2, 3],
        hint: 'Lees de laatste twee zinnen.',
        uitleg: 'Hij komt dicht bij een zeehond. "Dat is zijn eten." De ijsbeer eet dus zeehonden.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat het tweede stukje over?',
        o: [{ t: 'Hoe de ijsbeer warm blijft', ok: 1 }, { t: 'Wat de ijsbeer eet', f: 'verkeerdeplek' }, { t: 'Waar de ijsbeer woont', f: 'verkeerdeplek' }],
        hint: 'Lees het tweede stukje nog een keer. Wat is het laatste woord?',
        uitleg: 'Het tweede stukje gaat over de vacht en het vet. Die houden de ijsbeer warm.' }
    ] },

  { id: 'n2-dw-3', thema: 'winter', niv: 2, nr: 3, titel: 'Waar is de kikker?', pic: '🐸',
    al: [
      ['In de zomer zag Noah elke dag een kikker bij de sloot.', 'Nu is het winter.', 'Noah zoekt en zoekt, maar hij ziet hem niet.'],
      ['"Waar is de kikker gebleven?" vraagt hij aan opa.', 'Opa legt het uit.', '"Een kikker houdt winterrust.', 'Hij kruipt in de modder op de bodem van de sloot.', 'Daar blijft hij stil liggen tot het warmer wordt."'],
      ['"Komt hij dan terug?" vraagt Noah.', '"Ja", zegt opa.', '"In de lente hoor je hem weer kwaken."']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom ziet Noah de kikker niet?',
        o: [{ t: 'De kikker ligt in de modder.', ok: 1 }, { t: 'De kikker is verhuisd.', f: 'eigen' }, { t: 'Noah zoekt bij de verkeerde sloot.', f: 'eigen' }],
        bw: [1, 3], hint: 'Wat vertelt opa?',
        uitleg: 'De kikker houdt winterrust in de modder op de bodem. Daar kan Noah hem niet zien.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Opa zegt: "Daar blijft hij stil liggen." Waar is "daar"? Klik op dat woord.',
        ok: [[1, 3, 'modder']], al: 1,
        hint: 'Lees de zin ervoor. Waar kruipt de kikker in?',
        uitleg: 'De kikker kruipt in de modder. Daar, in de modder, blijft hij stil liggen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In de lente komt de kikker weer terug.', ok: 'waar', bw: [2, 2],
        hint: 'Wat zegt opa aan het eind?',
        uitleg: 'Opa zegt: "In de lente hoor je hem weer kwaken."' },
      { vh: 'signaal', vorm: 'mc', v: 'Er staat: "Noah zoekt en zoekt, maar hij ziet hem niet." Wat laat "maar" zien?',
        o: [{ t: 'Het zoeken lukt niet.', ok: 1 }, { t: 'Noah vindt de kikker.', f: 'omgekeerd' }, { t: 'Noah gaat naar huis.', f: 'eigen' }],
        bw: [0, 2], hint: 'Noah zoekt heel goed. Wat gebeurt er dan toch?',
        uitleg: 'Noah zoekt goed, maar hij vindt de kikker niet. "Maar" laat zien dat het anders gaat dan hij wil.' }
    ] },

  // ---------- Bijen ----------
  { id: 'n2-bij-1', thema: 'bijen', niv: 2, nr: 1, titel: 'Wat doet een bij?', pic: '🐝',
    al: [
      ['Een bij vliegt van bloem naar bloem.', 'In elke bloem zit zoet sap.', 'Dat sap heet nectar.'],
      ['De bij zuigt de nectar op.', 'Ze vliegt ermee naar huis.', 'Van de nectar maken de bijen honing.'],
      ['Op de bloem blijft ook geel poeder aan de bij zitten.', 'Dat heet stuifmeel.', 'De bij neemt het mee naar de volgende bloem.', 'Zo helpt ze de bloemen om zaadjes te maken.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is nectar?',
        o: [{ t: 'Zoet sap in een bloem', ok: 1 }, { t: 'Geel poeder', f: 'verkeerdeplek' }, { t: 'Een soort bij', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees het eerste stukje.',
        uitleg: 'In elke bloem zit zoet sap. Dat sap heet nectar. Het gele poeder is stuifmeel.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Er staat: "Ze vliegt ermee naar huis." Wie is "ze"? Klik op dat woord.',
        ok: [[1, 0, 'bij']], al: 1,
        hint: 'Lees de zin ervoor. Wie zuigt de nectar op?',
        uitleg: 'De bij zuigt de nectar op. Daarna vliegt de bij ermee naar huis.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Bijen maken honing van stuifmeel.', ok: 'niet', bw: [1, 2],
        hint: 'Waarvan maken de bijen honing?',
        uitleg: 'Er staat: "Van de nectar maken de bijen honing." Niet van stuifmeel.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat zou er gebeuren als er geen bijen meer waren?',
        o: [{ t: 'Veel bloemen maken dan minder zaadjes.', ok: 1 }, { t: 'Er komen meer bloemen.', f: 'omgekeerd' }, { t: 'De bloemen worden geel.', f: 'eigen' }],
        bw: [2, 3], hint: 'Lees de laatste zin. Waarmee helpt de bij de bloemen?',
        uitleg: 'De bij helpt bloemen om zaadjes te maken. Zonder bijen gaat dat minder goed.' }
    ] },

  { id: 'n2-bij-2', thema: 'bijen', niv: 2, nr: 2, titel: 'Au, een bij!', pic: '😣',
    al: [
      ['Yara loopt op blote voeten door het gras.', 'Opeens voelt ze een prik in haar voet.', '"Au!" roept ze.', 'Ze is op een bij gaan staan.'],
      ['Mama haalt de angel er voorzichtig uit.', 'Daarna doet ze een koud washandje op de voet.', 'Zo wordt de bult minder dik.'],
      ['"Arme bij", zegt mama.', '"Een honingbij gaat dood als ze iemand steekt.', 'Ze deed het alleen omdat ze bang was."', 'Yara draagt voortaan slippers in het gras.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom stak de bij Yara?',
        o: [{ t: 'De bij was bang.', ok: 1 }, { t: 'De bij wilde Yara pesten.', f: 'eigen' }, { t: 'De bij had honger.', f: 'eigen' }],
        bw: [2, 2], hint: 'Wat zegt mama aan het eind over de bij?',
        uitleg: 'Mama zegt: "Ze deed het alleen omdat ze bang was." Yara stond op de bij.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom doet mama een koud washandje op de voet? Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek de zin die begint met "Zo".',
        uitleg: 'Zo wordt de bult minder dik. Daarom doet mama er iets kouds op.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een honingbij leeft verder als ze iemand steekt.', ok: 'niet', bw: [2, 1],
        hint: 'Wat zegt mama over de honingbij?',
        uitleg: 'Mama zegt: "Een honingbij gaat dood als ze iemand steekt."' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Wat doet Yara anders na deze dag? Klik op die zin.',
        ok: [[2, 3]], al: 2,
        hint: 'Kijk naar de laatste zin.',
        uitleg: 'Yara draagt voortaan slippers in het gras. Zo stapt ze niet meer op een bij.' }
    ] },

  { id: 'n2-bij-3', thema: 'bijen', niv: 2, nr: 3, titel: 'Maak een bijenhotel', pic: '🏡',
    al: [
      ['Veel wilde bijen wonen niet in een kast.', 'Ze zoeken een gaatje om hun eitjes in te leggen.', 'Met een bijenhotel help je ze.'],
      ['Pak een leeg blik.', 'Vraag een grote mens om de randen glad te maken.', 'Vul het blik met holle stengels of stukjes bamboe.', 'Duw ze er stevig in.'],
      ['Zet je hotel op een zonnige plek.', 'Leg het een beetje schuin, zodat er geen regen in komt.', 'Kijk in de lente en de zomer of er gaatjes dicht zijn.', 'Dan woont er een bij!']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een tekst die zegt hoe je iets maakt', ok: 1 }, { t: 'Een verhaal over een bij', f: 'eigen' }, { t: 'Een gedicht', f: 'eigen' }],
        hint: 'Kijk naar het begin van de zinnen in het tweede stukje: pak, vraag, vul, duw.',
        uitleg: 'De tekst zegt stap voor stap wat je moet doen. Zo maak je een bijenhotel.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Waar zet je het bijenhotel neer? Klik op die zin.',
        ok: [[2, 0]], al: 2,
        hint: 'Zoek in het laatste stukje een zin met "plek".',
        uitleg: 'Er staat: "Zet je hotel op een zonnige plek."' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom leg je het blik een beetje schuin?',
        o: [{ t: 'Zodat er geen regen in komt', ok: 1 }, { t: 'Zodat de bijen het beter zien', f: 'eigen' }, { t: 'Zodat het in de zon staat', f: 'verkeerdeplek' }],
        bw: [2, 1], hint: 'Zoek in die zin het woord "zodat".',
        uitleg: 'Er staat: "zodat er geen regen in komt". Na "zodat" komt het doel.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een dicht gaatje laat zien dat er een bij woont.', ok: 'waar', bw: [2, 3],
        hint: 'Lees de laatste twee zinnen.',
        uitleg: 'Zijn er gaatjes dicht? Dan woont er een bij. Ze heeft haar eitjes erin gelegd en het gaatje dichtgemaakt.' }
    ] }
);

// ===================== Niveau 4 (groep 6), deel 1 =====================
// Teksten van 150-280 woorden, 5 vragen, meerkeuze met 3 of 4 opties. Geen feit/mening (dat komt vanaf groep 7).
BL_TEKSTEN.push(
  // ---------- Bijen ----------
  { id: 'n4-bij-1', thema: 'bijen', niv: 4, nr: 1, titel: 'De hommel: een bij in een bontjas',
    al: [
      ['Een hommel is ook een bij.', 'Hij is dikker dan een honingbij en heeft een harige vacht.', 'Die vacht is vaak zwart, geel en wit, of bruin.'],
      ['Hommels kunnen beter tegen de kou dan veel andere insecten.', 'Dat komt doordat ze zichzelf kunnen opwarmen.', 'Ze laten de spieren in hun borststuk snel trillen, zonder dat hun vleugels bewegen.', 'Zo worden ze warm genoeg om te vliegen.', 'Daarom zie je hommels in het voorjaar al vroeg en op koude, natte dagen.'],
      ['Een hommelvolk is veel kleiner dan een volk honingbijen.', 'Er wonen meestal maar een paar honderd hommels in één nest.', 'Zo\'n nest zit vaak onder de grond, bijvoorbeeld in een oud muizenhol.'],
      ['Aan het eind van de zomer gaat bijna het hele volk dood.', 'Alleen de jonge koninginnen blijven over.', 'Zij kruipen in de grond en houden een winterslaap.', 'In het voorjaar begint elke koningin helemaal alleen een nieuw volk.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 1', 'Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Hoe een hommel eruitziet', 'Hoe een hommel warm wordt', 'Hoe groot een hommelvolk is en waar het woont', 'Wat er in de winter met het volk gebeurt'],
        hint: 'Lees per alinea de eerste zin. Die zegt vaak waar de alinea over gaat.',
        uitleg: 'Alinea 1 beschrijft de hommel, alinea 2 legt het opwarmen uit, alinea 3 gaat over het nest en alinea 4 over de winter.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom zie je hommels al op koude dagen? Klik op de zin met de oorzaak.',
        ok: [[1, 2]], al: 1,
        hint: 'In alinea 2 staat "Dat komt doordat". Wat doen hommels om warm te worden?',
        uitleg: 'Hommels laten de spieren in hun borststuk trillen. Zo warmen ze zichzelf op en kunnen ze ook bij kou vliegen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In een hommelnest wonen tienduizenden hommels.', ok: 'niet', bw: [2, 1],
        hint: 'Zoek in alinea 3 hoeveel hommels er in een nest wonen.',
        uitleg: 'Er staat: "meestal maar een paar honderd hommels in één nest." Tienduizenden is veel te veel.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Zij kruipen in de grond." Klik op het woord waar "Zij" naar verwijst.',
        ok: [[3, 1, 'koninginnen']], al: 3,
        hint: 'Lees de zin ervoor. Wie blijven er over?',
        uitleg: 'Alleen de jonge koninginnen blijven over. Zij kruipen in de grond voor hun winterslaap.' },
      { vh: 'infereren', vorm: 'mc', v: 'Je ziet in maart een grote hommel. Wat is het waarschijnlijk?',
        o: [{ t: 'Een koningin die een nieuw volk gaat beginnen', ok: 1 }, { t: 'Een werkster van een groot volk', f: 'eigen' }, { t: 'Een honingbij met een dikke vacht', f: 'eigen' }, { t: 'Een hommel die net uit een muizenhol komt om te sterven', f: 'eigen' }],
        bw: [3, 3], hint: 'Wie overleeft de winter? En wat doet die in het voorjaar?',
        uitleg: 'In de winter blijven alleen jonge koninginnen over. In het voorjaar begint elke koningin een nieuw volk. Een hommel in maart is dus meestal een koningin.' }
    ] },

  { id: 'n4-bij-2', thema: 'bijen', niv: 4, nr: 2, titel: 'Een middag bij de imker',
    al: [
      ['Lina mag met buurman Kees mee naar zijn bijenkasten.', 'Kees is imker.', 'Hij houdt bijen voor de honing.', 'Voor ze gaan, krijgt Lina een kap met een fijn gaas voor haar gezicht.', 'Ook trekt ze beschermende handschoenen aan.'],
      ['Bij de kast pakt Kees een blikje waar rook uit komt.', 'Hij blaast een beetje rook bij de opening.', '"Daar worden ze rustig van", legt hij uit.', '"Dan kan ik veilig in de kast kijken."'],
      ['Voorzichtig tilt Kees een houten raam uit de kast.', 'Honderden bijen kruipen eroverheen.', 'Het zit vol zeshoekige hokjes van was.', 'Sommige hokjes zijn afgesloten met een dun laagje was.', '"Daar zit de honing in", zegt Kees.', '"Die is klaar."'],
      ['Lina ziet ook hokjes met kleine witte wormpjes.', '"Zijn dat ziektes?" vraagt ze geschrokken.', 'Kees lacht.', '"Nee, dat zijn larven. Daar groeien nieuwe bijen uit."'],
      ['Op de terugweg zoemt er een bij om Lina heen.', 'Ze schrikt niet meer.', 'Ze blijft gewoon rustig doorlopen.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is een imker?',
        o: [{ t: 'Iemand die bijen houdt', ok: 1 }, { t: 'Een kap met gaas', f: 'verkeerdeplek' }, { t: 'Een houten raam in de kast', f: 'verkeerdeplek' }, { t: 'Een soort bij', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees alinea 1. Welke zin staat er na "Kees is imker"?',
        uitleg: 'Er staat: "Hij houdt bijen voor de honing." Een imker is iemand die bijen houdt.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom blaast Kees rook bij de kast? Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Kees legt het zelf uit. Wat zegt hij?',
        uitleg: 'Kees zegt: "Daar worden ze rustig van." Rustige bijen steken minder, dus kan hij veilig kijken.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 zegt Kees: "Daar worden ze rustig van." Klik op het woord waar "Daar" naar verwijst.',
        ok: [[1, 1, 'rook']], al: 1,
        hint: 'Wat blaast Kees bij de opening?',
        uitleg: 'Kees blaast rook bij de kast. Van die rook worden de bijen rustig.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De witte wormpjes zijn een ziekte in de kast.', ok: 'niet', bw: [3, 3],
        hint: 'Wat antwoordt Kees op de vraag van Lina?',
        uitleg: 'Kees zegt: "Nee, dat zijn larven. Daar groeien nieuwe bijen uit."' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat heeft Lina deze middag geleerd?',
        o: [{ t: 'Dat je niet bang hoeft te zijn als je rustig blijft', ok: 1 }, { t: 'Dat je altijd rook nodig hebt als er een bij in de buurt is', f: 'eigen' }, { t: 'Dat larven gevaarlijk zijn', f: 'omgekeerd' }, { t: 'Dat ze zelf imker wil worden', f: 'eigen' }],
        bw: [4, 2], hint: 'Vergelijk het begin met het eind. Wat doet Lina nu anders als er een bij komt?',
        uitleg: 'Eerst schrikt Lina nog. Aan het eind schrikt ze niet meer en loopt ze rustig door. Ze weet nu dat rustig blijven het beste is.' }
    ] },

  { id: 'n4-bij-3', thema: 'bijen', niv: 4, nr: 3, titel: 'Van bloem tot pot',
    al: [
      ['Honing begint in een bloem.', 'Een werkster zuigt nectar op met haar tong.', 'Ze bewaart de nectar in een soort tweede maag: de honingmaag.', 'Als die vol is, vliegt ze terug naar de kast.'],
      ['In de kast geeft ze de nectar door aan andere bijen.', 'Die doen hem in de hokjes van de raat.', 'Nectar is nog heel waterig.', 'Daarom wapperen de bijen met hun vleugels boven de hokjes.', 'Zo verdampt er water en wordt de nectar dikker.'],
      ['Is de honing dik genoeg, dan sluiten de bijen het hokje af met een dekseltje van was.', 'Nu kan de honing lang goed blijven.', 'Het is de wintervoorraad van het volk.'],
      ['De imker haalt de ramen met afgesloten hokjes uit de kast.', 'Hij snijdt de dekseltjes eraf.', 'Dan zet hij de ramen in een slinger.', 'Die draait heel snel rond, waardoor de honing eruit vliegt.', 'Daarna kan de honing in potten.', 'De imker laat altijd genoeg honing of suikerwater achter, zodat de bijen de winter doorkomen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?',
        o: [{ t: 'In de volgorde waarin honing gemaakt wordt', ok: 1 }, { t: 'Eerst het probleem, dan de oplossing', f: 'structuur' }, { t: 'Als een verhaal over één bij met een naam', f: 'eigen' }, { t: 'Als een lijstje voordelen en nadelen', f: 'structuur' }],
        hint: 'Kijk naar het begin van elke alinea: bloem, kast, hokje, imker.',
        uitleg: 'De tekst volgt de stappen: van de bloem, naar de kast, naar het afgesloten hokje en naar de pot. Dat is een volgorde in de tijd.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 3], woord: 'Daarom',
        o: [{ t: 'Daarom', ok: 1 }, { t: 'Maar', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Nectar is nog waterig. Wat doen de bijen als gevolg daarvan?',
        uitleg: 'Omdat nectar waterig is, wapperen de bijen met hun vleugels. Bij een gevolg past "Daarom".' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Hoe haalt de imker de honing uit de ramen? Klik op die zin.',
        ok: [[3, 3]], al: 3,
        hint: 'Zoek in alinea 4 wat de slinger doet.',
        uitleg: 'De slinger draait heel snel rond, waardoor de honing eruit vliegt.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "verdampt" in alinea 2?',
        o: [{ t: 'Het water verdwijnt als damp in de lucht.', ok: 1 }, { t: 'Het water bevriest.', f: 'eigen' }, { t: 'Het water wordt zoeter.', f: 'eigen' }, { t: 'Het water lekt uit de kast.', f: 'eigen' }],
        bw: [1, 4], hint: 'De bijen wapperen erboven en de nectar wordt dikker. Waar gaat het water heen?',
        uitleg: 'Bij verdampen gaat water de lucht in als damp. Daardoor blijft er minder water over en wordt de nectar dikker.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom laat de imker honing of suikerwater achter?',
        o: [{ t: 'Anders hebben de bijen in de winter te weinig eten.', ok: 1 }, { t: 'Hij kan niet alle honing verkopen.', f: 'eigen' }, { t: 'Suikerwater maakt de honing lekkerder.', f: 'eigen' }, { t: 'De dekseltjes zijn nog niet open.', f: 'verkeerdeplek' }],
        bw: [3, 5], hint: 'In alinea 3 staat waarvoor de bijen de honing bewaren.',
        uitleg: 'Honing is de wintervoorraad van het volk. Haalt de imker alles weg, dan hebben de bijen in de winter niets te eten.' }
    ] },

  // ---------- Nederland en het water ----------
  { id: 'n4-wat-1', thema: 'water', niv: 4, nr: 1, titel: 'Waar komt je kraanwater vandaan?',
    al: [
      ['Je draait de kraan open en er komt schoon water uit.', 'Dat lijkt heel gewoon.', 'Toch is er veel werk voor nodig.'],
      ['Een groot deel van ons kraanwater komt uit de grond.', 'Regenwater zakt langzaam weg in de bodem.', 'Onderweg wordt het al een beetje schoner, doordat zand en klei vuil tegenhouden.', 'Dit grondwater pompen waterbedrijven diep uit de grond omhoog.'],
      ['Een ander deel komt uit rivieren, zoals de Rijn en de Maas.', 'Dat water is minder schoon.', 'Daarom moet het eerst goed gezuiverd worden.', 'Op sommige plekken laten waterbedrijven het eerst door de duinen stromen.', 'Het zand van de duinen werkt dan als een groot filter.'],
      ['In het waterbedrijf wordt het water verder schoongemaakt.', 'Het wordt ook steeds gecontroleerd.', 'Pas als het helemaal goed is, gaat het door buizen naar je huis.'],
      ['Een Nederlander gebruikt bijna 130 liter water per dag.', 'Het meeste gaat naar douchen en de wc.', 'Maar een klein deel drink je op.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de hoofdgedachte van de tekst?',
        o: [{ t: 'Er is veel werk nodig om schoon kraanwater te maken.', ok: 1 }, { t: 'De Rijn en de Maas zijn vieze rivieren.', f: 'deel' }, { t: 'Je moet minder lang douchen.', f: 'eigen' }, { t: 'Duinen beschermen ons tegen de zee.', f: 'eigen' }],
        hint: 'Lees alinea 1 nog eens. Wat zegt de laatste zin?',
        uitleg: 'De tekst begint met: "Toch is er veel werk voor nodig." Daarna wordt uitgelegd welk werk dat is.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom wordt regenwater in de bodem al een beetje schoner? Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 het woord "doordat".',
        uitleg: 'Het water wordt schoner doordat zand en klei vuil tegenhouden.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Dat water is minder schoon." Klik op het woord waar "Dat water" naar verwijst.',
        ok: [[2, 0, 'rivieren']], al: 2,
        hint: 'Lees de zin ervoor. Waar komt een ander deel van het water vandaan?',
        uitleg: 'Een ander deel komt uit rivieren. Dat rivierwater is minder schoon.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat doet een filter?',
        o: [{ t: 'Het houdt vuil tegen en laat water door.', ok: 1 }, { t: 'Het pompt water omhoog.', f: 'verkeerdeplek' }, { t: 'Het maakt water warm.', f: 'eigen' }, { t: 'Het brengt water naar je huis.', f: 'verkeerdeplek' }],
        bw: [2, 4], hint: 'Het zand werkt als een filter. Wat doen zand en klei in alinea 2?',
        uitleg: 'Een filter houdt vuil tegen en laat het water erdoor. Zo werkt het zand van de duinen ook.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Het meeste kraanwater drinken we op.', ok: 'niet', bw: [4, 1],
        hint: 'Lees de laatste alinea.',
        uitleg: 'Het meeste gaat naar douchen en de wc. Maar een klein deel drink je op.' }
    ] },

  { id: 'n4-wat-2', thema: 'water', niv: 4, nr: 2, titel: 'Veilig zwemmen in open water',
    al: [
      ['Op een warme dag is zwemmen in een meer of in zee heerlijk.', 'Maar buiten zwemmen is anders dan zwemmen in het zwembad.', 'Het water is kouder, je ziet de bodem niet en er is soms stroming.', 'Met deze tips blijf je veilig.'],
      ['Ga nooit alleen zwemmen, ook niet als je goed kunt zwemmen.', 'Spreek af dat er altijd een volwassene op de kant meekijkt.', 'Zwem het liefst op een plek waar een badmeester of strandwacht is.'],
      ['Let op de vlaggen op het strand.', 'Een rode vlag betekent dat zwemmen verboden is.', 'Bij een gele vlag is zwemmen gevaarlijk, dus dan blijf je dicht bij de kant.'],
      ['Zwem nooit in de buurt van sluizen, bruggen of schepen.', 'Een schip zuigt water aan en kan je meetrekken.', 'Bovendien kan de schipper je niet zien.'],
      ['Raak je toch in de problemen?', 'Blijf dan rustig en ga op je rug drijven.', 'Steek je arm op en roep om hulp.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit vooral?',
        o: [{ t: 'Een tekst met tips en regels', ok: 1 }, { t: 'Een spannend verhaal', f: 'eigen' }, { t: 'Een nieuwsbericht over een ongeluk', f: 'eigen' }, { t: 'Een gedicht over de zomer', f: 'eigen' }],
        hint: 'Lees de laatste zin van alinea 1.',
        uitleg: 'Alinea 1 zegt: "Met deze tips blijf je veilig." Daarna volgen tips en regels.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 4 staat "Bovendien". Wat laat dat woord zien?',
        o: [{ t: 'Er komt nog een reden bij.', ok: 1 }, { t: 'Er komt een tegenstelling.', f: 'signaal' }, { t: 'Er komt een voorbeeld.', f: 'signaal' }, { t: 'Er komt een samenvatting.', f: 'signaal' }],
        bw: [3, 2], hint: 'De zin ervoor geeft al een reden om niet bij schepen te zwemmen. En dan?',
        uitleg: 'Eerst staat dat een schip je kan meetrekken. "Bovendien" voegt een tweede reden toe: de schipper ziet je niet.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Wat betekent een rode vlag? Klik op die zin.',
        ok: [[2, 1]], al: 2,
        hint: 'Zoek in alinea 3 het woord "rode".',
        uitleg: 'Een rode vlag betekent dat zwemmen verboden is.' },
      { vh: 'infereren', vorm: 'wn', v: 'Bij een gele vlag mag je ver de zee in zwemmen.', ok: 'niet', bw: [2, 2],
        hint: 'Wat doe je bij een gele vlag?',
        uitleg: 'Bij een gele vlag is zwemmen gevaarlijk. Je blijft dan dicht bij de kant, dus niet ver de zee in.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom is het slim om op je rug te gaan drijven?',
        o: [{ t: 'Dan kost het weinig kracht en kun je ademen.', ok: 1 }, { t: 'Dan zwem je sneller naar de kant.', f: 'eigen' }, { t: 'Dan kun je de bodem zien.', f: 'eigen' }, { t: 'Dan zie je de vlaggen beter.', f: 'eigen' }],
        bw: [4, 1], hint: 'Wat gebeurt er als je in paniek heel hard gaat spartelen?',
        uitleg: 'Op je rug drijven kost weinig kracht en je gezicht blijft boven water. Zo kun je rustig ademen tot er hulp komt.' }
    ] },

  { id: 'n4-wat-3', thema: 'water', niv: 4, nr: 3, titel: 'De jongen met zijn vinger in de dijk',
    al: [
      ['Veel mensen in het buitenland kennen het verhaal van Hansje Brinker.', 'Hansje loopt op een avond langs een dijk.', 'Opeens ziet hij een klein gat waar water door sijpelt.', 'Hij weet: als niemand iets doet, wordt het gat groter en breekt de dijk door.'],
      ['Hansje stopt zijn vinger in het gat.', 'Zo blijft hij de hele koude nacht zitten.', 'De volgende ochtend vinden de mensen uit het dorp hem.', 'Ze maken de dijk weer dicht.', 'Hansje heeft het dorp gered.'],
      ['Toch is het verhaal niet echt gebeurd.', 'Het staat in een boek van de Amerikaanse schrijfster Mary Mapes Dodge uit 1865.', 'Toen ze het schreef, was ze zelf nog nooit in Nederland geweest.', 'In het boek heeft de jongen bij de dijk niet eens een naam.', 'Later zijn mensen hem Hansje Brinker gaan noemen, naar de hoofdpersoon van het boek.', 'In Nederland kenden lange tijd maar weinig mensen het verhaal.'],
      ['Toen er steeds meer toeristen naar Hansje vroegen, kwam er toch een beeld van hem.', 'Dat staat in Spaarndam, bij Haarlem.', 'Het verhaal laat goed zien hoe belangrijk dijken voor Nederland zijn.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Het verhaal van Hansje Brinker is echt gebeurd.', ok: 'niet', bw: [2, 0],
        hint: 'Lees de eerste zin van alinea 3.',
        uitleg: 'Er staat: "Toch is het verhaal niet echt gebeurd." Het komt uit een boek.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 3 begint met "Toch". Wat laat dat zien?',
        o: [{ t: 'Nu komt er iets wat je na alinea 2 niet verwacht.', ok: 1 }, { t: 'Het verhaal gaat gewoon verder.', f: 'signaal' }, { t: 'Er komt een reden waarom Hansje het dorp redde.', f: 'signaal' }, { t: 'Er komt een voorbeeld van een dijk.', f: 'signaal' }],
        bw: [2, 0], hint: 'Alinea 2 eindigt met "Hansje heeft het dorp gered." Wat komt er daarna?',
        uitleg: 'Na het mooie verhaal verwacht je dat het echt gebeurd is. "Toch" laat zien dat het anders is: het is verzonnen.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom stopt Hansje zijn vinger in het gat? Klik op de zin die dat uitlegt.',
        ok: [[0, 3]], al: 0,
        hint: 'Wat weet Hansje over een klein gat in een dijk?',
        uitleg: 'Hansje weet dat het gat groter wordt en de dijk doorbreekt als niemand iets doet. Daarom houdt hij het water tegen.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "sijpelt" in alinea 1?',
        o: [{ t: 'Langzaam in kleine beetjes doorstromen', ok: 1 }, { t: 'Met veel geweld naar binnen stromen', f: 'omgekeerd' }, { t: 'Bevriezen', f: 'eigen' }, { t: 'Opdrogen in de zon', f: 'eigen' }],
        bw: [0, 2], hint: 'Het is nog maar een klein gat. Hoeveel water komt er dan door?',
        uitleg: 'Door een klein gat komt een beetje water, langzaam. Dat is sijpelen.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat alinea 4 over?',
        o: [{ t: 'Hoe er toch een beeld van Hansje kwam', ok: 1 }, { t: 'Wie het boek heeft geschreven', f: 'verkeerdeplek' }, { t: 'Hoe Hansje het dorp redde', f: 'verkeerdeplek' }, { t: 'Hoe je een dijk repareert', f: 'eigen' }],
        hint: 'Lees de eerste twee zinnen van alinea 4.',
        uitleg: 'Alinea 4 vertelt dat er door de vragen van toeristen een beeld kwam, in Spaarndam.' }
    ] },

  // ---------- Veilig in het verkeer ----------
  { id: 'n4-vk-1', thema: 'verkeer', niv: 4, nr: 1, titel: 'Verkeersborden lezen',
    al: [
      ['Langs de weg staan veel verkeersborden.', 'Je hoeft ze niet allemaal uit je hoofd te kennen.', 'Als je let op de vorm en de kleur, weet je vaak al wat een bord betekent.'],
      ['Een rond bord met een rode rand is een verbod.', 'Het vertelt wat je níét mag.', 'Staat er een fiets op, dan mag je daar niet fietsen.'],
      ['Een rond blauw bord is een gebod.', 'Het vertelt wat je wél moet doen.', 'Een blauw bord met een witte fiets betekent bijvoorbeeld: hier is een fietspad en daar moet je fietsen.'],
      ['Een driehoek met een rode rand en de punt naar boven is een waarschuwing.', 'Er komt iets aan waar je extra op moet letten.', 'Dat kan een school zijn, een scherpe bocht of overstekende koeien.'],
      ['Staat de driehoek op zijn kop?', 'Dan moet je voorrang geven.', 'Je laat het verkeer op de andere weg eerst gaan.', 'Dat bord zie je heel vaak, bijvoorbeeld vlak voor een rotonde.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: wat betekent elk soort bord?',
        vakken: ['Rond met rode rand', 'Rond en blauw', 'Driehoek, punt omhoog', 'Driehoek op zijn kop'],
        items: ['Iets mag niet', 'Iets moet', 'Let op, er komt iets aan', 'Voorrang geven'],
        hint: 'Elke alinea vanaf alinea 2 gaat over één soort bord.',
        uitleg: 'Rood rond is een verbod, blauw rond een gebod, een driehoek een waarschuwing en een driehoek op zijn kop betekent voorrang geven.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een gebod?',
        o: [{ t: 'Iets wat je moet doen', ok: 1 }, { t: 'Iets wat je niet mag doen', f: 'omgekeerd' }, { t: 'Een gevaarlijke plek', f: 'verkeerdeplek' }, { t: 'Een bord met een fiets', f: 'eigen' }],
        bw: [2, 1], hint: 'Lees de tweede zin van alinea 3.',
        uitleg: 'Een gebod vertelt wat je wél moet doen. Een verbod vertelt wat je niet mag.' },
      { vh: 'infereren', vorm: 'wn', v: 'Bij een driehoek met een school erop moet je extra opletten.', ok: 'waar', bw: [3, 1],
        hint: 'Wat betekent een driehoek met de punt naar boven?',
        uitleg: 'Een driehoek is een waarschuwing. Er komt iets aan, zoals een school, waar je extra op moet letten.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "daar moet je fietsen". Klik op het woord waar "daar" naar verwijst.',
        ok: [[2, 2, 'fietspad']], al: 2,
        hint: 'Waar moet je fietsen als je dit bord ziet?',
        uitleg: 'Het bord zegt: hier is een fietspad. Op dat fietspad moet je fietsen.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Volgens de tekst: waarom hoef je niet alle borden uit je hoofd te kennen?',
        o: [{ t: 'Vorm en kleur vertellen vaak al wat een bord betekent.', ok: 1 }, { t: 'Er staan maar weinig borden langs de weg.', f: 'eigen' }, { t: 'Kinderen hoeven niet op borden te letten.', f: 'eigen' }, { t: 'Alle borden zijn blauw.', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees alinea 1.',
        uitleg: 'In alinea 1 staat: als je let op de vorm en de kleur, weet je vaak al wat een bord betekent.' }
    ] },

  { id: 'n4-vk-2', thema: 'verkeer', niv: 4, nr: 2, titel: 'Bijna',
    al: [
      ['Tobias fietst naar de sportclub.', 'Hij heeft zijn oortjes in en luistert naar zijn favoriete liedje.', 'Hij zingt zachtjes mee.', 'Hij is een beetje laat, dus hij fietst snel.'],
      ['Bij de kruising wil hij linksaf.', 'Hij kijkt even snel achterom, maar hij steekt zijn arm niet uit.', 'Op dat moment komt er een scooter aan.', 'Tobias hoort hem niet.'],
      ['De scooter remt hard en toetert.', 'Tobias schrikt zo erg dat hij bijna valt.', 'Op een haar na raakt de scooter zijn achterwiel.', 'De bestuurder roept iets, maar Tobias verstaat het niet.', 'Daarna rijdt de scooter boos verder.'],
      ['Met trillende benen fietst hij verder.', 'Bij de sportclub vertelt hij het aan zijn trainer.', '"Je had geluk", zegt ze.', '"Met muziek op hoor je het verkeer niet goed.', 'En als je je arm uitsteekt, weten anderen wat je gaat doen."'],
      ['Op de terugweg zitten de oortjes in zijn jaszak.', 'En bij elke bocht steekt Tobias netjes zijn arm uit.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Welke twee dingen gaan er mis bij de kruising?',
        o: [{ t: 'Tobias hoort de scooter niet en steekt zijn arm niet uit.', ok: 1 }, { t: 'Tobias fietst door rood en heeft geen licht.', f: 'eigen' }, { t: 'De scooter rijdt te hard en heeft geen toeter.', f: 'eigen' }, { t: 'Tobias kijkt niet achterom en zingt te hard.', f: 'letterlijk' }],
        bw: [1, 1], hint: 'Lees alinea 2 en wat de trainer zegt in alinea 4.',
        uitleg: 'Tobias steekt zijn arm niet uit, en door zijn muziek hoort hij de scooter niet. Dat zegt de trainer ook.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Tobias hoort hem niet." Klik op het woord waar "hem" naar verwijst.',
        ok: [[1, 2, 'scooter']], al: 1,
        hint: 'Lees de zin ervoor. Wat komt er aan?',
        uitleg: 'Er komt een scooter aan. Die scooter hoort Tobias niet.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "Op een haar na raakt de scooter zijn achterwiel"?',
        o: [{ t: 'De scooter raakt het wiel bijna, maar net niet.', ok: 1 }, { t: 'De scooter raakt het wiel hard.', f: 'omgekeerd' }, { t: 'De scooter blijft ver weg.', f: 'eigen' }, { t: 'Er komt een haar in het wiel.', f: 'letterlijk' }],
        bw: [2, 2], hint: 'Een haar is heel dun. Hoe ver was de scooter van het wiel?',
        uitleg: '"Op een haar na" betekent: het scheelde heel weinig. De scooter raakte het wiel bijna, maar net niet.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De trainer vindt dat Tobias geluk had.', ok: 'waar', bw: [3, 2],
        hint: 'Wat zegt de trainer als eerste?',
        uitleg: 'De trainer zegt: "Je had geluk."' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Aan welke zin zie je dat Tobias iets geleerd heeft? Klik op die zin.',
        ok: [[4, 0], [4, 1]], al: 4,
        hint: 'Wat doet Tobias op de terugweg anders?',
        uitleg: 'Op de terugweg doet hij zijn oortjes weg en steekt hij zijn arm uit. Hij heeft van de schrik geleerd.' }
    ] },

  { id: 'n4-vk-3', thema: 'verkeer', niv: 4, nr: 3, titel: 'Klaar voor het verkeersexamen',
    al: [
      ['In groep 7 doen de meeste kinderen in Nederland verkeersexamen.', 'Het examen bestaat vaak uit twee delen: een theorie-examen en een praktijkexamen.'],
      ['Bij het theorie-examen beantwoord je vragen over verkeerssituaties.', 'Je ziet bijvoorbeeld een plaatje van een kruising.', 'Dan moet je zeggen wie er voorrang heeft.', 'Ook vragen over borden komen vaak voor.'],
      ['Bij het praktijkexamen fiets je een route door je eigen dorp of stad.', 'Langs de route staan mensen die op je letten.', 'Kijk je goed om je heen?', 'Steek je op tijd je arm uit?', 'Geef je voorrang op de goede plekken?'],
      ['Voor het praktijkexamen wordt ook je fiets gecontroleerd.', 'Werken de remmen en de bel?', 'Zitten de lampjes en de reflectoren er goed op?', 'Een fiets die niet in orde is, mag niet mee.'],
      ['Wie slaagt, krijgt een diploma.', 'Maar het belangrijkste is dat je daarna veilig zelf de weg op kunt, bijvoorbeeld naar de middelbare school.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Over welke twee delen van het examen vertelt de tekst?',
        o: [{ t: 'Theorie en praktijk', ok: 1 }, { t: 'Borden en voorrang', f: 'deel' }, { t: 'Remmen en bel', f: 'deel' }, { t: 'Dorp en stad', f: 'eigen' }],
        hint: 'Lees de tweede zin van alinea 1.',
        uitleg: 'Het examen bestaat uit een theorie-examen en een praktijkexamen. Daarover gaan de alinea\'s 2 en 3.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Bij het theorie-examen fiets je door je dorp.', ok: 'niet', bw: [2, 0],
        hint: 'Bij welk deel fiets je een route?',
        uitleg: 'Bij het praktijkexamen fiets je een route. Bij het theorie-examen beantwoord je vragen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "die op je letten". Klik op het woord waar "die" naar verwijst.',
        ok: [[2, 1, 'mensen']], al: 2,
        hint: 'Wie staan er langs de route?',
        uitleg: 'Langs de route staan mensen. Die mensen letten op je.' },
      { vh: 'infereren', vorm: 'mc', v: 'De rem van Femke werkt niet goed. Wat gebeurt er?',
        o: [{ t: 'Ze mag zo niet meedoen aan het praktijkexamen.', ok: 1 }, { t: 'Ze krijgt meteen een diploma.', f: 'eigen' }, { t: 'Ze hoeft alleen het theorie-examen te doen.', f: 'eigen' }, { t: 'Er gebeurt niets, de fiets wordt niet gecontroleerd.', f: 'omgekeerd' }],
        bw: [3, 3], hint: 'Lees de laatste zin van alinea 4.',
        uitleg: 'Een fiets die niet in orde is, mag niet mee. Femke moet eerst haar rem laten maken.' },
      { vh: 'signaal', vorm: 'mc', v: 'De laatste alinea begint de tweede zin met "Maar". Wat zegt de schrijver daarmee?',
        o: [{ t: 'Veilig fietsen is nog belangrijker dan het diploma.', ok: 1 }, { t: 'Het diploma is het allerbelangrijkst.', f: 'omgekeerd' }, { t: 'Je krijgt het diploma pas op de middelbare school.', f: 'eigen' }, { t: 'Niemand slaagt voor het examen.', f: 'eigen' }],
        bw: [4, 1], hint: 'Wat komt er na "Maar het belangrijkste is"?',
        uitleg: 'Je krijgt een diploma, maar het belangrijkste is dat je veilig de weg op kunt. "Maar" zet het diploma tegenover iets wat nog belangrijker is.' }
    ] }
);

// ===================== Niveau 4 (groep 6), deel 2 =====================
BL_TEKSTEN.push(
  // ---------- De ruimte ----------
  { id: 'n4-ru-1', thema: 'ruimte', niv: 4, nr: 1, titel: 'Acht planeten rond de zon',
    al: [
      ['Onze aarde is een planeet.', 'Een planeet is een grote bol die rondjes draait om een ster.', 'Rond onze ster, de zon, draaien acht planeten.', 'Samen met de zon vormen ze ons zonnestelsel.'],
      ['De vier planeten die het dichtst bij de zon staan, zijn Mercurius, Venus, de aarde en Mars.', 'Ze zijn van steen en vrij klein.', 'Mercurius staat het dichtst bij de zon.', 'Overdag is het daar gloeiend heet.'],
      ['Verder weg staan Jupiter, Saturnus, Uranus en Neptunus.', 'Die zijn veel groter en bestaan vooral uit gas.', 'Op die planeten kun je dus nergens staan.', 'Jupiter is de grootste planeet.', 'Saturnus is bekend om zijn mooie ringen van ijs en steen.'],
      ['De aarde is de enige planeet waarvan we weten dat er leven is.', 'Ze staat precies op een goede afstand van de zon.', 'Het is er niet te heet en niet te koud.', 'Daardoor is er vloeibaar water, en dat hebben planten, dieren en mensen nodig.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een planeet is.',
        ok: [[0, 1]], al: 0,
        hint: 'Het woord staat in alinea 1. Welke zin begint met "Een planeet is"?',
        uitleg: 'Een planeet is een grote bol die rondjes draait om een ster.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Welke planeet is de grootste?',
        o: [{ t: 'Jupiter', ok: 1 }, { t: 'Saturnus', f: 'verkeerdeplek' }, { t: 'De aarde', f: 'eigen' }, { t: 'Mercurius', f: 'verkeerdeplek' }],
        bw: [2, 3], hint: 'Zoek in alinea 3 het woord "grootste".',
        uitleg: 'Er staat: "Jupiter is de grootste planeet."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Op die planeten kun je dus nergens staan." Waarom niet? Klik op het woord dat het zegt.',
        ok: [[2, 1, 'gas']], al: 2,
        hint: 'Waaruit bestaan de planeten die verder weg staan?',
        uitleg: 'Die planeten bestaan vooral uit gas. Op gas kun je niet staan.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 4 staat "Daardoor". Wat is de oorzaak?',
        o: [{ t: 'De aarde staat op een goede afstand van de zon.', ok: 1 }, { t: 'Er wonen planten en dieren.', f: 'omgekeerd' }, { t: 'De aarde is van steen.', f: 'eigen' }, { t: 'Er draaien acht planeten om de zon.', f: 'eigen' }],
        bw: [3, 1], hint: 'Kijk naar de zinnen vóór "Daardoor".',
        uitleg: 'Omdat de aarde op een goede afstand staat, is het er niet te heet en niet te koud. Daardoor is er vloeibaar water.' },
      { vh: 'infereren', vorm: 'wn', v: 'Op Mercurius kan vloeibaar water blijven liggen.', ok: 'niet', bw: [1, 3],
        hint: 'Hoe heet is het op Mercurius? Wat gebeurt er dan met water?',
        uitleg: 'Overdag is het op Mercurius gloeiend heet. Water blijft daar niet liggen. Het is er veel te heet.' }
    ] },

  { id: 'n4-ru-2', thema: 'ruimte', niv: 4, nr: 2, titel: 'André Kuipers, astronaut uit Nederland',
    al: [
      ['Als jongen las André Kuipers al graag boeken over de ruimte.', 'Hij droomde ervan om zelf ooit naar boven te gaan.', 'Eerst werd hij arts.', 'Daarna deed hij onderzoek naar wat de ruimte met het menselijk lichaam doet.'],
      ['In 2004 ging zijn droom in vervulling.', 'Met een Russische raket vloog hij naar het internationale ruimtestation ISS.', 'Daar bleef hij ongeveer elf dagen.'],
      ['In december 2011 ging hij opnieuw.', 'Deze keer bleef hij ruim een half jaar in het ruimtestation.', 'Hij deed proeven, maakte foto\'s van de aarde en praatte via een verbinding met schoolkinderen.', 'In het ruimtestation werkte hij samen met astronauten uit andere landen.'],
      ['Vanuit de ruimte zag André hoe dun de laag lucht om de aarde is.', 'Hij zag ook hoe groot de steden zijn en hoe snel bossen verdwijnen.', 'Sindsdien vertelt hij overal dat we zuinig moeten zijn op onze planeet.', 'Een andere planeet om op te wonen hebben we namelijk niet.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is deze tekst vooral opgebouwd?',
        o: [{ t: 'Als een levensverhaal, in de volgorde van de tijd', ok: 1 }, { t: 'Als een lijst met tips', f: 'structuur' }, { t: 'Als een probleem met een oplossing', f: 'structuur' }, { t: 'Als een vergelijking tussen twee astronauten', f: 'eigen' }],
        hint: 'Kijk naar de jaartallen en woorden als "Eerst" en "Daarna".',
        uitleg: 'De tekst begint bij André als jongen en volgt zijn leven: arts, 2004, 2011 en daarna. Dat is een volgorde in de tijd.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "zijn droom ging in vervulling"?',
        o: [{ t: 'Wat hij heel graag wilde, gebeurde echt.', ok: 1 }, { t: 'Hij had een nare droom.', f: 'letterlijk' }, { t: 'Hij viel in slaap in de raket.', f: 'eigen' }, { t: 'Hij gaf zijn droom op.', f: 'omgekeerd' }],
        bw: [1, 0], hint: 'Waar droomde André als jongen van? En wat gebeurde er in 2004?',
        uitleg: 'André droomde ervan om naar de ruimte te gaan. In 2004 gebeurde dat echt. Dan zeg je: zijn droom ging in vervulling.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Hoe lang bleef André bij zijn tweede reis in de ruimte? Klik op die zin.',
        ok: [[2, 1]], al: 2,
        hint: 'Zoek de alinea over 2011.',
        uitleg: 'Er staat: "Deze keer bleef hij ruim een half jaar in het ruimtestation."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Daar bleef hij ongeveer elf dagen." Klik op het woord waar "Daar" naar verwijst.',
        ok: [[1, 1, 'ruimtestation'], [1, 1, 'iss']], al: 1,
        hint: 'Waar vloog hij met de raket naartoe?',
        uitleg: 'Hij vloog naar het ruimtestation ISS. Daar bleef hij elf dagen.' },
      { vh: 'infereren', vorm: 'wn', v: 'De reizen hebben André anders naar de aarde laten kijken.', ok: 'waar', bw: [3, 2],
        hint: 'Lees de laatste alinea. Wat doet hij sindsdien?',
        uitleg: 'André zag vanuit de ruimte hoe kwetsbaar de aarde is. Sindsdien vertelt hij dat we er zuinig op moeten zijn.' }
    ] },

  { id: 'n4-ru-3', thema: 'ruimte', niv: 4, nr: 3, titel: 'Een nacht vol vallende sterren',
    al: [
      ['Het is half augustus.', 'Mila en haar vader liggen op een kleed in het gras.', 'Ze hebben een deken en warme thee meegenomen.', 'Het is bijna middernacht en de lucht is helder.', 'In de verre omtrek brandt geen enkele lamp.'],
      ['"Kijk!" roept Mila opeens.', 'Een fel lichtstreepje schiet langs de hemel en is meteen weer weg.', '"Een vallende ster!"', 'Papa glimlacht.', '"Het lijkt een ster, maar het is eigenlijk een klein steentje uit de ruimte.', 'Het komt met een enorme snelheid in onze lucht en verbrandt dan.', 'Dat zien wij als een streepje licht."'],
      ['"Waarom zien we er vannacht zo veel?" vraagt Mila.', '"Elk jaar in augustus draait de aarde door een wolk van stof en steentjes", zegt papa.', '"Daarom zie je er nu soms wel tientallen in een uur."'],
      ['Mila telt er die nacht zeventien.', 'Bij elke vallende ster doet ze een wens.', 'Welke wensen dat zijn, vertelt ze aan niemand.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Een vallende ster is een echte ster die naar beneden valt.', ok: 'niet', bw: [1, 4],
        hint: 'Wat legt papa uit in alinea 2?',
        uitleg: 'Papa zegt dat het eigenlijk een klein steentje uit de ruimte is dat verbrandt.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom zie je in augustus veel vallende sterren? Klik op de zin met de reden.',
        ok: [[2, 1]], al: 2,
        hint: 'De zin met "Daarom" geeft het gevolg. Waar staat de reden?',
        uitleg: 'In augustus draait de aarde door een wolk van stof en steentjes. Daarom zie je er dan veel.' },
      { vh: 'woord', vorm: 'mc', v: 'De lucht is "helder". Wat betekent dat hier?',
        o: [{ t: 'Er zijn geen wolken.', ok: 1 }, { t: 'Het is erg licht buiten.', f: 'eigen' }, { t: 'Het waait hard.', f: 'eigen' }, { t: 'Het is warm.', f: 'eigen' }],
        bw: [0, 3], hint: 'Het is bijna middernacht. Wat heb je nodig om sterren te kunnen zien?',
        uitleg: 'Een heldere lucht is een lucht zonder wolken. Dan kun je de sterren goed zien.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Papa zegt: "Het komt met een enorme snelheid in onze lucht." Klik op het woord waar "Het" naar verwijst.',
        ok: [[1, 4, 'steentje']], al: 1,
        hint: 'Lees de zin ervoor. Wat is een vallende ster eigenlijk?',
        uitleg: 'Een vallende ster is eigenlijk een klein steentje. Dat steentje komt met grote snelheid in onze lucht.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom hebben Mila en papa een deken en thee meegenomen?',
        o: [{ t: 'Het wordt \'s nachts koud als je lang buiten ligt.', ok: 1 }, { t: 'Ze willen buiten slapen.', f: 'eigen' }, { t: 'Vallende sterren zie je alleen met thee.', f: 'eigen' }, { t: 'Het is half augustus en dus heel warm.', f: 'omgekeerd' }],
        bw: [0, 2], hint: 'Ze liggen rond middernacht lang stil in het gras. Hoe voelt dat?',
        uitleg: 'Ook in de zomer is het \'s nachts koel. Als je lang stil buiten ligt, krijg je het koud. Daarom de deken en de warme thee.' }
    ] },

  // ---------- Dieren in de winter ----------
  { id: 'n4-dw-1', thema: 'winter', niv: 4, nr: 1, titel: 'Wit worden in de winter',
    al: [
      ['Sommige dieren krijgen in de winter een andere kleur.', 'Een goed voorbeeld is de sneeuwhaas.', 'Hij leeft hoog in de bergen en in het koude noorden van Europa.'],
      ['In de zomer is zijn vacht grijsbruin.', 'Zo valt hij niet op tussen de stenen en de planten.', 'In de herfst verliest hij die vacht langzaam.', 'Er groeit een dikke witte vacht voor in de plaats.', 'Alleen de puntjes van zijn oren blijven zwart.'],
      ['Die witte vacht helpt hem op twee manieren.', 'Ten eerste is hij lastig te zien in de sneeuw.', 'Een vos of een arend vindt hem dan minder snel.', 'Ten tweede is de wintervacht extra dik, zodat hij warm blijft.', 'Zo is de sneeuwhaas dus op twee manieren goed voorbereid op de winter.'],
      ['In Nederland heeft de hermelijn soms ook een witte wintervacht.', 'Maar omdat hier vaak geen sneeuw ligt, valt hij dan juist extra op.', 'Een vos of een roofvogel ziet hem dan sneller.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 1', 'Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Waar de sneeuwhaas leeft', 'Hoe zijn vacht verandert', 'Waarom een witte vacht handig is', 'Een dier in Nederland dat ook wit wordt'],
        hint: 'Lees steeds de eerste zin van de alinea.',
        uitleg: 'Alinea 1 stelt de sneeuwhaas voor, alinea 2 beschrijft hoe de vacht verandert, alinea 3 geeft de voordelen en alinea 4 gaat over de hermelijn.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 3 staat "Ten eerste" en "Ten tweede". Wat laten die woorden zien?',
        o: [{ t: 'Er volgen twee voordelen na elkaar.', ok: 1 }, { t: 'Er volgt een tegenstelling.', f: 'signaal' }, { t: 'Er volgt een voorbeeld.', f: 'signaal' }, { t: 'De haas wordt twee keer wit.', f: 'letterlijk' }],
        bw: [2, 0], hint: 'Lees de eerste zin van alinea 3: "op twee manieren".',
        uitleg: 'De vacht helpt op twee manieren. "Ten eerste" en "Ten tweede" zetten die twee manieren op een rij.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "In de herfst verliest hij die vacht langzaam." Over welke vacht gaat het? Klik op de kleur.',
        ok: [[1, 0, 'grijsbruin']], al: 1,
        hint: 'Welke vacht had hij in de zomer?',
        uitleg: 'In de zomer is zijn vacht grijsbruin. Die vacht verliest hij in de herfst.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In de winter is de sneeuwhaas helemaal wit.', ok: 'niet', bw: [1, 4],
        hint: 'Lees de laatste zin van alinea 2.',
        uitleg: 'Bijna helemaal: de puntjes van zijn oren blijven zwart.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom is een witte hermelijn in Nederland eigenlijk niet zo handig?',
        o: [{ t: 'Zonder sneeuw valt een wit dier juist op.', ok: 1 }, { t: 'Witte haren zijn minder warm.', f: 'eigen' }, { t: 'Een hermelijn kan niet tegen kou.', f: 'eigen' }, { t: 'In Nederland zijn geen vossen.', f: 'eigen' }],
        bw: [3, 1], hint: 'Wit helpt in de sneeuw. Maar ligt er in Nederland vaak sneeuw?',
        uitleg: 'Een witte vacht helpt alleen als er sneeuw ligt. In Nederland is dat vaak niet zo. Dan zie je een wit dier op een groen of bruin veld juist goed.' }
    ] },

  { id: 'n4-dw-2', thema: 'winter', niv: 4, nr: 2, titel: 'Een egel op klaarlichte dag',
    al: [
      ['Het is een koude middag in december.', 'Daan ziet iets bewegen onder de heg.', 'Het is een egel!', 'Hij loopt een beetje wiebelig over het gras.'],
      ['Daan wil hem gaan aaien, maar zijn moeder houdt hem tegen.', '"Wacht even", zegt ze.', '"Een egel hoort nu in winterslaap te zijn.', 'Als hij overdag rondloopt, is er waarschijnlijk iets mis."'],
      ['Ze zoeken op internet en bellen de egelopvang.', 'Een vrijwilliger vertelt wat ze moeten doen.', 'Ze zetten de egel voorzichtig in een doos met een oude handdoek.', 'Daan doet handschoenen aan, want egels hebben scherpe stekels.', 'Melk mag de egel niet hebben, daar wordt hij ziek van.'],
      ['Bij de opvang wegen ze de egel.', 'Hij is veel te licht.', 'Met zo weinig vet kan hij de winter niet doorkomen.', 'De egel mag blijven tot hij sterk genoeg is.', 'In het voorjaar mag Daan hem samen met de vrijwilliger weer loslaten in de tuin.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom denkt moeder dat er iets mis is met de egel?',
        o: [{ t: 'Hij loopt overdag rond terwijl hij nu hoort te slapen.', ok: 1 }, { t: 'Hij zit onder de heg.', f: 'eigen' }, { t: 'Hij heeft scherpe stekels.', f: 'verkeerdeplek' }, { t: 'Daan wil hem aaien.', f: 'eigen' }],
        bw: [1, 2], hint: 'Wat zegt moeder over winterslaap?',
        uitleg: 'Een egel hoort in december in winterslaap te zijn. Loopt hij overdag rond, dan is er waarschijnlijk iets mis.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 3], woord: 'want',
        o: [{ t: 'want', ok: 1 }, { t: 'maar', f: 'signaal' }, { t: 'dus', f: 'signaal' }, { t: 'toen', f: 'signaal' }],
        hint: 'Na de lege plek staat waarom Daan handschoenen aandoet.',
        uitleg: 'Egels hebben scherpe stekels. Dat is de reden voor de handschoenen. Voor een reden past "want".' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Wat mag de egel niet hebben? Klik op die zin.',
        ok: [[2, 4]], al: 2,
        hint: 'Zoek in alinea 3 het woord "niet".',
        uitleg: 'Melk mag de egel niet hebben, daar wordt hij ziek van.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een vrijwilliger?',
        o: [{ t: 'Iemand die helpt zonder er geld voor te krijgen', ok: 1 }, { t: 'Een dokter voor mensen', f: 'eigen' }, { t: 'Iemand die egels verkoopt', f: 'eigen' }, { t: 'Een soort doos voor dieren', f: 'eigen' }],
        bw: [2, 1], hint: 'Bij een opvang werken vaak mensen die het uit zichzelf doen, omdat ze dieren willen helpen.',
        uitleg: 'Een vrijwilliger doet werk omdat hij of zij wil helpen, zonder er geld voor te krijgen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Hij is veel te licht." Klik op het woord waar "Hij" naar verwijst.',
        ok: [[3, 0, 'egel']], al: 3,
        hint: 'Wat wegen ze bij de opvang?',
        uitleg: 'Bij de opvang wegen ze de egel. De egel is veel te licht.' }
    ] },

  { id: 'n4-dw-3', thema: 'winter', niv: 4, nr: 3, titel: 'Wintergasten uit het noorden',
    al: [
      ['Veel vogels trekken in de herfst naar het zuiden, waar het warmer is.', 'Maar er zijn ook vogels die juist naar Nederland komen.', 'Voor hen is ons land een warm winteradres.'],
      ['Een bekend voorbeeld zijn ganzen.', 'In de zomer broeden veel ganzen ver in het noorden, bijvoorbeeld in Siberië.', 'Daar is het in de winter ijskoud en ligt er overal sneeuw.', 'Ze kunnen er dan geen eten vinden.'],
      ['Daarom vliegen ze in de herfst duizenden kilometers naar het zuidwesten.', 'In Nederland vriest het minder vaak en lang.', 'Op de weilanden vinden ze gras en op de akkers resten van de oogst.'],
      ['In de winter zie je soms grote groepen ganzen in de wei.', 'Ze vliegen vaak in een V-vorm.', 'Dat kost minder kracht, omdat de vogels achter elkaar meeliften op de luchtstroom van de vogel voor hen.', 'In het voorjaar vliegen ze weer terug naar het noorden om te broeden.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke zin vat de tekst het best samen?',
        o: [{ t: 'Sommige vogels, zoals ganzen, komen juist naar Nederland om te overwinteren.', ok: 1 }, { t: 'Alle vogels trekken in de herfst naar het zuiden.', f: 'omgekeerd' }, { t: 'Ganzen vliegen in een V-vorm.', f: 'deel' }, { t: 'In Siberië ligt in de winter sneeuw.', f: 'deel' }],
        hint: 'Lees alinea 1. Wat is het bijzondere van deze vogels?',
        uitleg: 'De tekst gaat over vogels die juist naar Nederland komen. Ganzen zijn het voorbeeld. De V-vorm en Siberië zijn details.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Alinea 3 begint met "Daarom". Klik op de zin waar de reden staat.',
        ok: [[1, 3]], al: 1,
        hint: 'Waarom vertrekken de ganzen uit het noorden? Kijk aan het eind van alinea 2.',
        uitleg: 'Ze kunnen er in de winter geen eten vinden. Daarom vliegen ze naar Nederland.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent broeden?',
        o: [{ t: 'Op eieren zitten tot de jongen uitkomen', ok: 1 }, { t: 'Heel ver weg vliegen', f: 'verkeerdeplek' }, { t: 'Gras eten in de wei', f: 'verkeerdeplek' }, { t: 'In een V-vorm vliegen', f: 'verkeerdeplek' }],
        bw: [1, 1], hint: 'In de zomer, in het noorden. Wat doen vogels in de zomer met hun eieren?',
        uitleg: 'Broeden is op de eieren zitten om ze warm te houden, tot de jonge vogels eruit komen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Voor hen is ons land een warm winteradres." Klik op het woord waar "hen" naar verwijst.',
        ok: [[0, 1, 'vogels']], al: 0,
        hint: 'Lees de zin ervoor. Welke dieren komen juist naar Nederland?',
        uitleg: 'Er zijn ook vogels die naar Nederland komen. Voor die vogels is ons land een warm winteradres.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een gans die vooraan in de V vliegt, moet het hardst werken.', ok: 'waar', bw: [3, 2],
        hint: 'De vogels achter elkaar liften mee. Kan de voorste vogel ook meeliften?',
        uitleg: 'De vogels achteraan liften mee op de luchtstroom van de vogel voor hen. De voorste heeft niemand voor zich, dus die moet het hardst werken.' }
    ] },

  // ---------- Je lijf ----------
  { id: 'n4-lijf-1', thema: 'lichaam', niv: 4, nr: 1, titel: 'Je hart: een pomp die nooit stopt',
    al: [
      ['Je hart is ongeveer zo groot als je vuist.', 'Het is een spier die de hele dag en nacht werkt.', 'Bij elke slag pompt het bloed door je lichaam.', 'Het stopt nooit, ook niet als je slaapt.'],
      ['Het bloed vervoert zuurstof en voedingsstoffen.', 'Die hebben al je spieren en organen nodig.', 'Via de bloedvaten gaat het bloed naar je tenen, je hersenen en weer terug.'],
      ['Als je stilzit, klopt het hart van een kind ongeveer tachtig tot honderd keer per minuut.', 'Ga je rennen, dan hebben je spieren meer zuurstof nodig.', 'Je hart gaat dan sneller kloppen.', 'Na het rennen wordt je hartslag langzaam weer rustiger.'],
      ['Je kunt je hartslag zelf voelen.', 'Leg twee vingers aan de zijkant van je hals, net onder je kaak.', 'Tel hoe vaak je een klopje voelt in vijftien seconden.', 'Doe dat getal keer vier.', 'Dan weet je hoe vaak je hart in een minuut klopt.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "vervoert" in alinea 2?',
        o: [{ t: 'Brengt van de ene plek naar de andere', ok: 1 }, { t: 'Maakt schoon', f: 'eigen' }, { t: 'Houdt tegen', f: 'omgekeerd' }, { t: 'Maakt warm', f: 'eigen' }],
        bw: [1, 0], hint: 'Het bloed gaat naar je tenen en hersenen. Wat neemt het mee?',
        uitleg: 'Vervoeren is iets van de ene plek naar de andere brengen. Het bloed brengt zuurstof en voedingsstoffen naar je lichaam.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die hebben al je spieren en organen nodig." Klik op het eerste woord waar "Die" naar verwijst.',
        ok: [[1, 0, 'zuurstof']], al: 1,
        hint: 'Lees de zin ervoor. Wat vervoert het bloed?',
        uitleg: 'Het bloed vervoert zuurstof en voedingsstoffen. Die hebben je spieren en organen nodig.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom gaat je hart sneller kloppen als je rent?',
        o: [{ t: 'Je spieren hebben dan meer zuurstof nodig.', ok: 1 }, { t: 'Je hart wordt dan groter.', f: 'eigen' }, { t: 'Je zit dan stil.', f: 'omgekeerd' }, { t: 'Je bloed wordt dan kouder.', f: 'eigen' }],
        bw: [2, 1], hint: 'Lees alinea 3. Wat hebben je spieren nodig als je rent?',
        uitleg: 'Bij rennen hebben je spieren meer zuurstof nodig. Het hart pompt dan sneller om die zuurstof te brengen.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Alinea 4 legt stap voor stap uit hoe je je hartslag meet. Klik op de eerste stap.',
        ok: [[3, 1]], al: 3,
        hint: 'De eerste zin zegt alleen dat het kan. Welke zin zegt wat je als eerste moet doen?',
        uitleg: 'De eerste stap is: "Leg twee vingers aan de zijkant van je hals." Daarna tel je en reken je.' },
      { vh: 'infereren', vorm: 'wn', v: 'Je telt 25 klopjes in vijftien seconden. Dan klopt je hart 100 keer per minuut.', ok: 'waar', bw: [3, 3],
        hint: 'Wat moet je met het getal doen?',
        uitleg: 'Je doet het getal keer vier. 25 keer 4 is 100. Dat is 100 keer per minuut.' }
    ] },

  { id: 'n4-lijf-2', thema: 'lichaam', niv: 4, nr: 2, titel: 'Waarom je slaap zo belangrijk is',
    al: [
      ['Een kind van jouw leeftijd heeft elke nacht ongeveer negen tot twaalf uur slaap nodig.', 'Dat lijkt veel.', 'Toch gebeurt er tijdens het slapen heel veel in je lichaam.', 'Een volwassene heeft trouwens minder slaap nodig dan jij.'],
      ['Terwijl jij slaapt, ruimen je hersenen op.', 'Ze bewaren wat je die dag hebt geleerd.', 'Daardoor onthoud je dingen beter als je goed geslapen hebt.', 'Ook groeit je lichaam vooral \'s nachts.'],
      ['Wie te weinig slaapt, merkt dat de volgende dag.', 'Je bent sneller moe en chagrijnig.', 'Je kunt je slechter concentreren in de klas.', 'Ook leer je dan minder makkelijk nieuwe dingen.'],
      ['Met deze tips slaap je beter.', 'Ga elke avond ongeveer op dezelfde tijd naar bed.', 'Leg je telefoon of tablet een uur voor het slapen weg.', 'Het licht van een scherm houdt je namelijk wakker.', 'Lees liever nog een boek.', 'En zorg dat je slaapkamer donker, stil en niet te warm is.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Hoeveel slaap heeft een kind van jouw leeftijd nodig?',
        o: [{ t: 'Ongeveer negen tot twaalf uur', ok: 1 }, { t: 'Ongeveer zes uur', f: 'eigen' }, { t: 'Precies acht uur', f: 'eigen' }, { t: 'Een uur', f: 'verkeerdeplek' }],
        bw: [0, 0], hint: 'Lees de eerste zin.',
        uitleg: 'Er staat: "ongeveer negen tot twaalf uur slaap". Het "uur" uit alinea 4 gaat over je scherm.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom onthoud je dingen beter na een goede nacht? Klik op de zin met de reden.',
        ok: [[1, 1]], al: 1,
        hint: 'In alinea 2 staat "Daardoor". De reden staat in de zin ervoor.',
        uitleg: 'Je hersenen bewaren tijdens het slapen wat je hebt geleerd. Daardoor onthoud je het beter.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "je concentreren"?',
        o: [{ t: 'Met je aandacht goed bij één ding blijven', ok: 1 }, { t: 'Heel snel in slaap vallen', f: 'eigen' }, { t: 'Boos worden op een ander', f: 'verkeerdeplek' }, { t: 'Veel opruimen', f: 'eigen' }],
        bw: [2, 2], hint: 'Het gaat over de klas. Wat lukt slechter als je moe bent?',
        uitleg: 'Je concentreren is je aandacht goed bij je werk houden. Als je moe bent, dwalen je gedachten sneller af.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Ze bewaren wat je die dag hebt geleerd." Klik op het woord waar "Ze" naar verwijst.',
        ok: [[1, 0, 'hersenen']], al: 1,
        hint: 'Lees de zin ervoor. Wat ruimt er op als je slaapt?',
        uitleg: 'Je hersenen ruimen op. Je hersenen bewaren wat je hebt geleerd.' },
      { vh: 'infereren', vorm: 'wn', v: 'Volgens de tekst is een boek lezen voor het slapen beter dan gamen.', ok: 'waar', bw: [3, 3],
        hint: 'Wat zegt de tekst over het licht van een scherm? En wat moet je liever doen?',
        uitleg: 'Het licht van een scherm houdt je wakker, staat er. Daarom raadt de tekst aan om liever een boek te lezen. Gamen doe je op een scherm.' }
    ] },

  { id: 'n4-lijf-3', thema: 'lichaam', niv: 4, nr: 3, titel: 'Zes weken in het gips',
    al: [
      ['Op het schoolplein valt Sem van het klimrek.', 'Hij komt op zijn arm terecht.', 'Het doet zo\'n pijn dat hij niet kan stoppen met huilen.', 'De juf belt zijn vader, en die neemt hem mee naar het ziekenhuis.'],
      ['Daar maken ze een röntgenfoto.', 'Op die foto kun je dwars door de huid heen de botten zien.', 'De dokter wijst een dun lijntje aan.', '"Kijk, hier is je bot gebroken", zegt ze.'],
      ['Sem krijgt gips om zijn arm.', 'Dat is eerst nat en zacht, maar het wordt snel hard.', 'Zo blijft de arm stil liggen.', 'Alleen dan kan het bot goed aan elkaar groeien.'],
      ['De eerste dagen vindt Sem het gips vervelend.', 'Hij kan niet voetballen en douchen is lastig.', 'Maar dan schrijven al zijn klasgenoten iets op het gips.', 'Het wordt een kleurrijk kunstwerk.'],
      ['Na zes weken wordt het gips eraf gezaagd.', 'Zijn arm ziet er wit en dun uit.', 'Maar het bot is weer heel.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat dit verhaal vooral over?',
        o: [{ t: 'Hoe Sem zijn arm breekt en weer beter wordt', ok: 1 }, { t: 'Hoe je een röntgenfoto maakt', f: 'deel' }, { t: 'Waarom klimrekken gevaarlijk zijn', f: 'eigen' }, { t: 'Wat de klasgenoten op het gips schrijven', f: 'deel' }],
        hint: 'Kijk naar het begin en het eind van het verhaal.',
        uitleg: 'Het verhaal begint met de val en eindigt als het bot weer heel is. Het gaat over het breken en beter worden.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom moet de arm stil liggen? Klik op de zin die dat uitlegt.',
        ok: [[2, 3]], al: 2,
        hint: 'Zoek in alinea 3 de zin met "Alleen dan".',
        uitleg: 'Alleen als de arm stil ligt, kan het bot goed aan elkaar groeien.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat kun je zien op een röntgenfoto?',
        o: [{ t: 'De botten in je lichaam', ok: 1 }, { t: 'Je huid van heel dichtbij', f: 'letterlijk' }, { t: 'Hoe je gevallen bent', f: 'eigen' }, { t: 'Het gips om je arm', f: 'eigen' }],
        bw: [1, 1], hint: 'Lees de tweede zin van alinea 2.',
        uitleg: 'Op een röntgenfoto kun je dwars door de huid heen de botten zien.' },
      { vh: 'infereren', vorm: 'wn', v: 'Na de tekeningen van zijn klasgenoten vindt Sem het gips minder vervelend.', ok: 'waar', bw: [3, 3],
        hint: 'Alinea 4 begint met "vervelend". Wat verandert er na "Maar"?',
        uitleg: 'Eerst vindt Sem het gips vervelend. Daarna maken zijn klasgenoten er een kleurrijk kunstwerk van. Dat maakt het leuker.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "en die neemt hem mee". Klik op het woord waar "die" naar verwijst.',
        ok: [[0, 3, 'vader']], al: 0,
        hint: 'Wie belt de juf?',
        uitleg: 'De juf belt de vader van Sem. Die vader neemt hem mee naar het ziekenhuis.' }
    ] }
);

// ===================== Niveau 4 (groep 6), deel 3 =====================
BL_THEMAS.push(
  { id: 'uitvinding', naam: 'Slimme uitvindingen', ic: '💡', zin: 'Wie bedacht dat eigenlijk?' },
  { id: 'sport', naam: 'Sport en bewegen', ic: '🏅', zin: 'Waarom is bewegen zo goed voor je?' }
);

BL_TEKSTEN.push(
  // ---------- Slimme uitvindingen ----------
  { id: 'n4-uit-1', thema: 'uitvinding', niv: 4, nr: 1, titel: 'Een wandeling met de hond',
    al: [
      ['In 1941 maakte de Zwitserse ingenieur George de Mestral een wandeling met zijn hond.', 'Toen ze thuiskwamen, zaten zijn broek en de vacht van de hond vol met klitten.', 'Klitten zijn de zaadbollen van een plant die aan alles blijven plakken.'],
      ['De meeste mensen zouden de klitten boos weggooien.', 'Maar George was nieuwsgierig.', 'Hij bekeek een klit onder een vergrootglas.', 'Hij zag dat er honderden piepkleine haakjes op zaten.', 'Die haakjes bleven vastzitten in de lusjes van stof en haar.'],
      ['Toen kreeg hij een idee.', 'Kon hij zelf een sluiting maken met haakjes aan de ene kant en lusjes aan de andere kant?', 'Dat bleek moeilijker dan gedacht.', 'Hij werkte er jarenlang aan.', 'Pas in 1955 kreeg hij een patent op zijn uitvinding: het klittenband.'],
      ['Tegenwoordig zit klittenband op schoenen, jassen en tassen.', 'Zelfs astronauten gebruiken het om spullen vast te zetten, zodat die niet wegzweven.', 'Een klein idee uit de natuur werd zo een uitvinding die over de hele wereld wordt gebruikt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de belangrijkste boodschap van de tekst?',
        o: [{ t: 'Een slimme uitvinding begon met goed kijken naar de natuur.', ok: 1 }, { t: 'Klitten zijn lastig voor honden.', f: 'deel' }, { t: 'Astronauten gebruiken klittenband.', f: 'deel' }, { t: 'Je moet je hond niet in het bos uitlaten.', f: 'eigen' }],
        hint: 'Waarom staat het verhaal over de wandeling en het vergrootglas in de tekst?',
        uitleg: 'George keek goed naar een klit en ontdekte hoe die werkt. Zo kwam hij op het idee voor klittenband.' },
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat klitten zijn.',
        ok: [[0, 2]], al: 0,
        hint: 'Zoek in alinea 1 de zin die begint met "Klitten zijn".',
        uitleg: 'Klitten zijn de zaadbollen van een plant die aan alles blijven plakken.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 2 heeft de zin "Maar George was nieuwsgierig." Wat laat "Maar" zien?',
        o: [{ t: 'George deed iets anders dan de meeste mensen.', ok: 1 }, { t: 'George gooide de klitten ook weg.', f: 'omgekeerd' }, { t: 'George was boos op zijn hond.', f: 'eigen' }, { t: 'Er komt een voorbeeld.', f: 'signaal' }],
        bw: [1, 1], hint: 'Wat zouden de meeste mensen doen? Wat deed George?',
        uitleg: 'De meeste mensen zouden de klitten weggooien. George juist niet: hij wilde weten hoe ze werkten. "Maar" zet die twee tegenover elkaar.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die haakjes bleven vastzitten." Klik op het woord waar "Die haakjes" op slaat.',
        ok: [[1, 3, 'haakjes']], al: 1,
        hint: 'Lees de zin ervoor. Wat zag George onder het vergrootglas?',
        uitleg: 'George zag honderden piepkleine haakjes. Die haakjes bleven vastzitten in de lusjes.' },
      { vh: 'infereren', vorm: 'wn', v: 'George maakte klittenband in een paar dagen.', ok: 'niet', bw: [2, 3],
        hint: 'Kijk naar de jaartallen 1941 en 1955.',
        uitleg: 'Hij werkte er jarenlang aan. Van 1941 tot 1955 is veertien jaar.' }
    ] },

  { id: 'n4-uit-2', thema: 'uitvinding', niv: 4, nr: 2, titel: 'De lijm die niet goed plakte',
    al: [
      ['In 1968 probeerde de Amerikaanse scheikundige Spencer Silver een heel sterke lijm te maken.', 'Dat lukte niet.', 'Zijn nieuwe lijm plakte maar een beetje.', 'Je kon een papiertje er makkelijk weer vanaf trekken, en dan bleef er niets achter.'],
      ['Spencer vond zijn lijm toch bijzonder.', 'Jarenlang vertelde hij er aan collega\'s over.', 'Alleen wist niemand wat je ermee kon doen.', 'Sommigen vonden het gewoon een mislukte lijm.'],
      ['Een van die collega\'s was Art Fry.', 'Hij zong op zondag in een koor.', 'In zijn liedboek gebruikte hij papiertjes als bladwijzer, maar die vielen er steeds uit.', 'In 1974 bedacht hij iets.', 'Wat als er een beetje van die zwakke lijm op de papiertjes zat?', 'Dan bleven ze zitten, en kon je ze later weer weghalen zonder het boek te beschadigen.'],
      ['Zo ontstonden de gele plakbriefjes.', 'Vanaf 1980 kon je ze in de winkel kopen.', 'Een mislukte lijm werd zo een groot succes.', 'Nu zie je ze op bijna elk kantoor en in elke klas.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke titel past ook goed bij deze tekst?',
        o: [{ t: 'Van mislukking naar succes', ok: 1 }, { t: 'Zingen in een koor', f: 'deel' }, { t: 'Hoe maak je sterke lijm?', f: 'omgekeerd' }, { t: 'Het leven van Spencer Silver', f: 'eigen' }],
        hint: 'Lees de laatste zin van de tekst.',
        uitleg: 'Een lijm die mislukt leek, werd later een groot succes. Daar gaat de hele tekst over.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Spencer Silver wilde een lijm maken die maar een beetje plakt.', ok: 'niet', bw: [0, 0],
        hint: 'Wat probeerde Spencer eigenlijk te maken?',
        uitleg: 'Hij probeerde juist een heel sterke lijm te maken. Dat lukte niet.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Welk probleem had Art Fry? Klik op die zin.',
        ok: [[2, 2]], al: 2,
        hint: 'Wat ging er mis met zijn bladwijzers?',
        uitleg: 'De papiertjes die hij als bladwijzer gebruikte, vielen steeds uit zijn liedboek.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 0], woord: 'toch',
        o: [{ t: 'toch', ok: 1 }, { t: 'dus', f: 'signaal' }, { t: 'daarom', f: 'signaal' }, { t: 'eerst', f: 'signaal' }],
        hint: 'De lijm was mislukt. Vond Spencer hem dan waardeloos?',
        uitleg: 'De lijm was mislukt, maar Spencer vond hem wel bijzonder. Bij zo\'n tegenstelling past "toch".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Dan bleven ze zitten." Klik op het woord waar "ze" naar verwijst.',
        ok: [[2, 4, 'papiertjes']], al: 2,
        hint: 'Lees de zin ervoor. Waar moest de lijm op?',
        uitleg: 'Er moest lijm op de papiertjes. Die papiertjes bleven dan zitten.' }
    ] },

  { id: 'n4-uit-3', thema: 'uitvinding', niv: 4, nr: 3, titel: 'Licht met één druk op de knop',
    al: [
      ['Vroeger, toen er nog geen elektrisch licht was, gebruikten mensen kaarsen en olielampen.', 'Die gaven weinig licht.', 'Ze roken vies en konden brand veroorzaken.', 'Na zonsondergang konden mensen daardoor maar weinig doen.', 'Veel mensen gingen daarom vroeg naar bed.'],
      ['In de negentiende eeuw probeerden veel uitvinders een lamp te maken die werkt op stroom.', 'Het idee was een dun draadje dat gaat gloeien als er stroom door loopt.', 'Het probleem was dat zo\'n draadje al snel doorbrandde.', 'Zo\'n lamp had je dus niet lang.'],
      ['De Amerikaan Thomas Edison en zijn team testten duizenden materialen.', 'In 1879 maakten ze een gloeilamp die veel langer bleef branden.', 'Edison zorgde er ook voor dat er stroomkabels naar de huizen kwamen.', 'Daardoor kregen steeds meer mensen elektrisch licht.', 'Zo veranderde het leven van veel mensen.'],
      ['Tegenwoordig gebruiken we vooral ledlampen.', 'Die geven net zoveel licht, maar gebruiken veel minder stroom.', 'Bovendien gaan ze veel langer mee.', 'Zo besparen we energie en geld.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Zet in het schema: waar gaat elke alinea over?',
        vakken: ['Alinea 1', 'Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Licht vóór de gloeilamp', 'Het probleem van de uitvinders', 'De oplossing van Edison', 'Lampen van nu'],
        hint: 'De tekst volgt de tijd: vroeger, de uitvinding, nu.',
        uitleg: 'Alinea 1 gaat over kaarsen en olielampen, alinea 2 over het probleem, alinea 3 over Edison en alinea 4 over ledlampen.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Wat was het probleem met de eerste gloeidraadjes?',
        o: [{ t: 'Ze brandden snel door.', ok: 1 }, { t: 'Ze roken vies.', f: 'verkeerdeplek' }, { t: 'Ze gaven te veel licht.', f: 'eigen' }, { t: 'Ze waren te duur.', f: 'eigen' }],
        bw: [1, 2], hint: 'Lees de laatste zin van alinea 2.',
        uitleg: 'Er staat: "zo\'n draadje al snel doorbrandde". Vies roken deden de kaarsen en olielampen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Die gaven weinig licht." Klik op het eerste woord waar "Die" naar verwijst.',
        ok: [[0, 0, 'kaarsen']], al: 0,
        hint: 'Lees de zin ervoor. Wat gebruikten mensen vroeger?',
        uitleg: 'Mensen gebruikten kaarsen en olielampen. Die gaven weinig licht.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 4 staat "Bovendien". Wat laat dat zien?',
        o: [{ t: 'Er komt nog een voordeel bij.', ok: 1 }, { t: 'Er komt een nadeel.', f: 'signaal' }, { t: 'Er komt een tegenstelling.', f: 'signaal' }, { t: 'Er komt een oorzaak.', f: 'signaal' }],
        bw: [3, 2], hint: 'De zin ervoor noemt al een voordeel van ledlampen.',
        uitleg: 'Ledlampen gebruiken minder stroom. "Bovendien" voegt een tweede voordeel toe: ze gaan langer mee.' },
      { vh: 'infereren', vorm: 'wn', v: 'Zonder stroomkabels had Edisons lamp weinig mensen geholpen.', ok: 'waar', bw: [2, 3],
        hint: 'Wat heeft een elektrische lamp nodig om te branden? En wat zorgde Edison ook voor?',
        uitleg: 'Een gloeilamp werkt op stroom. Pas door de kabels naar de huizen kregen veel mensen elektrisch licht.' }
    ] },

  // ---------- Sport en bewegen ----------
  { id: 'n4-sport-1', thema: 'sport', niv: 4, nr: 1, titel: 'Elke dag een uur bewegen',
    al: [
      ['Deskundigen in Nederland raden kinderen aan om elke dag minstens een uur te bewegen.', 'Daarmee bedoelen ze niet alleen sport.', 'Fietsen naar school, buiten spelen en traplopen tellen ook mee.'],
      ['Bewegen is goed voor je lichaam.', 'Je spieren en botten worden er sterker van.', 'Je hart en longen raken getraind.', 'Ook slaap je \'s nachts vaak beter als je overdag veel hebt bewogen.', 'Zo blijf je fit en gezond.'],
      ['Maar bewegen is ook goed voor je hoofd.', 'Na een potje voetbal of een rondje rennen voelen veel mensen zich vrolijker.', 'Je kunt je daarna vaak ook beter concentreren.', 'Bewegen helpt je zelfs om spanning kwijt te raken.'],
      ['Toch zitten veel kinderen een groot deel van de dag stil.', 'Ze zitten in de klas, in de auto en achter een scherm.', 'Daarom is het slim om af en toe op te staan.', 'Loop even een rondje, of doe tien sprongen naast je bureau.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat wil de schrijver vooral duidelijk maken?',
        o: [{ t: 'Elke dag bewegen is goed voor je lichaam en je hoofd.', ok: 1 }, { t: 'Voetbal is de beste sport.', f: 'eigen' }, { t: 'Je mag nooit achter een scherm zitten.', f: 'eigen' }, { t: 'Fietsen naar school telt mee als bewegen.', f: 'deel' }],
        hint: 'Waar gaan alinea 2 en 3 samen over?',
        uitleg: 'Alinea 2 noemt wat bewegen doet voor je lichaam, alinea 3 wat het doet voor je hoofd. Dat is de kern.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Alleen sport telt mee voor het uur bewegen.', ok: 'niet', bw: [0, 1],
        hint: 'Lees alinea 1. Wat telt er ook mee?',
        uitleg: 'Er staat dat ze niet alleen sport bedoelen. Fietsen, buiten spelen en traplopen tellen ook mee.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Welk woord laat zien dat alinea 3 een nieuw punt geeft? Klik erop.',
        ok: [[2, 0, 'maar']], al: 2,
        hint: 'Kijk naar het eerste woord van alinea 3.',
        uitleg: '"Maar" laat zien: na het lichaam komt nu iets anders, namelijk je hoofd. Het tweede woord "ook" helpt daarbij.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat raadt de schrijver aan als je lang moet stilzitten?',
        o: [{ t: 'Sta af en toe op en beweeg even.', ok: 1 }, { t: 'Ga meteen naar huis.', f: 'eigen' }, { t: 'Doe een uur lang sprongen.', f: 'letterlijk' }, { t: 'Zet je scherm harder.', f: 'eigen' }],
        bw: [3, 2], hint: 'Lees de laatste twee zinnen.',
        uitleg: 'De schrijver zegt dat het slim is om af en toe op te staan, bijvoorbeeld voor een rondje of tien sprongen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Daarmee bedoelen ze niet alleen sport." Klik op het woord waar "ze" naar verwijst.',
        ok: [[0, 0, 'deskundigen']], al: 0,
        hint: 'Wie raden kinderen iets aan?',
        uitleg: 'De deskundigen raden aan om te bewegen. Met "ze" worden die deskundigen bedoeld.' }
    ] },

  { id: 'n4-sport-2', thema: 'sport', niv: 4, nr: 2, titel: 'De keeper',
    al: [
      ['Het is de laatste wedstrijd van het seizoen.', 'Als het team van Noor wint, worden ze kampioen.', 'Noor staat op doel.', 'Haar handen zijn klam en haar buik voelt raar.'],
      ['De eerste helft gaat goed.', 'Noor houdt twee harde schoten tegen.', 'Haar team scoort één keer.', 'Het publiek langs de lijn klapt hard.'],
      ['Dan, vlak voor het eindsignaal, krijgt de tegenpartij een strafschop.', 'Noor duikt naar links.', 'De bal gaat rechts het doel in.', 'Eén-één.', 'Kort daarna fluit de scheidsrechter af.', 'Geen kampioenschap.'],
      ['Noor loopt met haar hoofd naar beneden naar de kant.', 'Ze is ervan overtuigd dat het haar schuld is.', 'Maar dan komt haar teamgenoot Jada naar haar toe.', '"Zonder jouw reddingen had de tegenpartij veel vaker gescoord", zegt ze.', 'De rest van het team knikt.', 'De trainer geeft Noor een high five.'],
      ['Thuis kijkt Noor naar haar keepershandschoenen.', 'Volgend seizoen wil ze weer op doel staan.', 'Want een goede keeper geeft niet op.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Hoe voelt Noor zich aan het begin van de wedstrijd?',
        o: [{ t: 'Zenuwachtig', ok: 1 }, { t: 'Verveeld', f: 'eigen' }, { t: 'Boos', f: 'eigen' }, { t: 'Moe', f: 'eigen' }],
        bw: [0, 3], hint: 'Kijk naar haar handen en haar buik.',
        uitleg: 'Klamme handen en een raar gevoel in je buik krijg je als je zenuwachtig bent. Er staat veel op het spel.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien hoe het met de strafschop afloopt.',
        ok: [[2, 2]], al: 2,
        hint: 'Noor duikt naar links. Waar gaat de bal heen?',
        uitleg: 'De bal gaat rechts het doel in. Noor dook de verkeerde kant op.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "ervan overtuigd"?',
        o: [{ t: 'Er heel zeker van', ok: 1 }, { t: 'Er blij mee', f: 'eigen' }, { t: 'Er niets van weten', f: 'omgekeerd' }, { t: 'Er bang voor', f: 'eigen' }],
        bw: [3, 1], hint: 'Noor denkt dat het haar schuld is. Twijfelt ze daaraan?',
        uitleg: 'Als je ergens van overtuigd bent, weet je het heel zeker. Noor denkt zeker te weten dat het haar schuld is.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "zegt ze". Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 2, 'jada']], al: 3,
        hint: 'Wie komt er naar Noor toe?',
        uitleg: 'Jada komt naar Noor toe. Jada zegt dat Noor veel goede reddingen had.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat verandert er in het verhaal?',
        o: [{ t: 'Noor denkt eerst dat het haar schuld is, maar haar team steunt haar.', ok: 1 }, { t: 'Noor wil eerst keeper worden, maar wil het later niet meer.', f: 'omgekeerd' }, { t: 'Het team verliest eerst, maar wint toch het kampioenschap.', f: 'eigen' }, { t: 'Jada is eerst boos op Noor.', f: 'eigen' }],
        hint: 'Vergelijk hoe Noor zich voelt aan het begin van alinea 4 en aan het eind van het verhaal.',
        uitleg: 'Noor denkt eerst dat zij de schuld is. Haar team laat zien dat ze goed gekeept heeft. Daardoor wil ze volgend jaar weer op doel staan.' }
    ] },

  { id: 'n4-sport-3', thema: 'sport', niv: 4, nr: 3, titel: 'Leer jongleren met twee ballen',
    al: [
      ['Jongleren lijkt moeilijk, maar met wat oefenen kan bijna iedereen het leren.', 'Je hebt alleen twee zachte balletjes nodig, bijvoorbeeld rolletjes sokken.', 'Begin altijd met één bal en bouw het rustig op.'],
      ['Stap 1: Gooi één bal van je rechterhand naar je linkerhand.', 'De bal moet een boogje maken tot ongeveer de hoogte van je ogen.', 'Gooi hem daarna terug.', 'Doe dit tot het zonder nadenken lukt.'],
      ['Stap 2: Neem in elke hand een bal.', 'Gooi de bal uit je rechterhand omhoog.', 'Zodra die bal op zijn hoogste punt is, gooi je de andere bal.', 'Vang daarna de eerste bal met je linkerhand en de tweede met je rechterhand.', 'Herhaal dit tot het tien keer achter elkaar lukt.'],
      ['Valt er een bal?', 'Geen probleem, dat hoort erbij.', 'Ga in het begin voor een bed of een bank staan.', 'Dan hoef je minder ver te bukken.', 'Lukt het met twee ballen, dan kun je later een derde bal proberen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een stappenplan', ok: 1 }, { t: 'Een verhaal over een circus', f: 'eigen' }, { t: 'Een nieuwsbericht', f: 'eigen' }, { t: 'Een gedicht', f: 'eigen' }],
        hint: 'Kijk naar het begin van alinea 2 en 3.',
        uitleg: 'De tekst heeft genummerde stappen en zegt wat je moet doen. Dat is een stappenplan.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Je begint meteen met twee ballen.', ok: 'niet', bw: [0, 2],
        hint: 'Lees de laatste zin van alinea 1.',
        uitleg: 'Er staat: "Begin altijd met één bal en bouw het rustig op."' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Wanneer gooi je de tweede bal? Klik op die zin.',
        ok: [[2, 2]], al: 2,
        hint: 'Zoek in stap 2 het woord "Zodra".',
        uitleg: 'Zodra de eerste bal op zijn hoogste punt is, gooi je de andere bal.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom kun je beter voor een bed of een bank staan?',
        o: [{ t: 'Een bal die valt, komt dan niet op de grond.', ok: 1 }, { t: 'Dan kun je tussendoor uitrusten.', f: 'eigen' }, { t: 'Dan gooi je hoger.', f: 'eigen' }, { t: 'Dan heb je geen sokken nodig.', f: 'eigen' }],
        bw: [3, 3], hint: 'Lees de zin na die over het bed.',
        uitleg: 'Een bal die je mist, valt op het bed of de bank. Dan hoef je minder ver te bukken.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In stap 2 staat "die bal". Uit welke hand komt die bal? Klik op dat woord.',
        ok: [[2, 1, 'rechterhand']], al: 2,
        hint: 'Welke bal gooi je als eerste omhoog?',
        uitleg: 'Je gooit eerst de bal uit je rechterhand omhoog. Als die bal bovenaan is, gooi je de andere.' }
    ] }
);

// ===================== Niveau 6 (groep 8), deel 1 =====================
// Teksten van 220-420 woorden, 6 vragen, ook kritisch lezen (feit/mening, argumenten, bedoeling van de schrijver).
BL_TEKSTEN.push(
  // ---------- Bijen ----------
  { id: 'n6-bij-1', thema: 'bijen', niv: 6, nr: 1, titel: 'Meer bijenkasten, meer bijen?',
    al: [
      ['Op steeds meer daken in de stad staan bijenkasten.', 'Bedrijven, scholen en buurtverenigingen beginnen er een, omdat ze iets willen doen voor de bij.', 'Dat klinkt sympathiek.', 'Toch waarschuwen sommige onderzoekers dat het de verkeerde bijen helpt.'],
      ['In Nederland leven ruim driehonderdvijftig soorten bijen.', 'De honingbij is er maar één van.', 'Bijna alle andere soorten zijn wilde bijen, en de helft daarvan staat op de Rode Lijst van bedreigde soorten.', 'De honingbij is daarentegen niet bedreigd: imkers zorgen voor haar en helpen haar de winter door.', 'Bekende wilde bijen zijn bijvoorbeeld hommels, zandbijen en metselbijen.'],
      ['Het probleem is dat alle bijen uit dezelfde bloemen eten.', 'Eén volk honingbijen telt in de zomer tienduizenden bijen.', 'Staan er veel kasten bij elkaar, dan halen die bijen een groot deel van de nectar en het stuifmeel weg.', 'Voor wilde bijen blijft er dan minder over.', 'Vooral in de stad, waar weinig bloemen zijn, kan dat een probleem worden.', 'Bovendien kunnen honingbijen ziektes overdragen op wilde soorten.'],
      ['Wie bijen echt wil helpen, kan volgens deze onderzoekers beter zorgen voor meer bloemen.', 'Denk aan een bloemrijke berm, een tuin zonder tegels of een bijenhotel.', 'Daar hebben alle soorten iets aan.', 'Ook een balkon met bloeiende planten in potten helpt al.'],
      ['Ik vind dat een goed advies.', 'Een bijenkast op het dak lijkt een groene keuze, maar meer bloemen helpen de natuur meer.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de hoofdgedachte van deze tekst?',
        o: [{ t: 'Wie bijen wil helpen, kan beter voor meer bloemen zorgen dan voor meer bijenkasten.', ok: 1 }, { t: 'De honingbij is in Nederland ernstig bedreigd.', f: 'omgekeerd' }, { t: 'In Nederland leven meer dan driehonderd soorten bijen.', f: 'deel' }, { t: 'Imkers moeten stoppen met hun werk.', f: 'eigen' }],
        hint: 'Kijk vooral naar de laatste twee alinea\'s. Wat raadt de tekst aan?',
        uitleg: 'De tekst legt uit dat veel bijenkasten wilde bijen kunnen benadelen, en raadt aan om voor meer bloemen te zorgen.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 2 staat "daarentegen". Wat laat dat woord zien?',
        o: [{ t: 'De honingbij is anders dan veel wilde bijen: zij is niet bedreigd.', ok: 1 }, { t: 'De honingbij is ook bedreigd.', f: 'omgekeerd' }, { t: 'Er volgt een voorbeeld van een wilde bij.', f: 'signaal' }, { t: 'Er volgt de oorzaak van het probleem.', f: 'signaal' }],
        bw: [1, 3], hint: 'Vergelijk de zin vóór en de zin met "daarentegen".',
        uitleg: '"Daarentegen" zet twee dingen tegenover elkaar: veel wilde bijen zijn bedreigd, de honingbij niet.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin waarin de schrijver zelf een mening geeft.',
        ok: [[4, 0]], al: 4,
        hint: 'Zoek woorden als "ik vind".',
        uitleg: '"Ik vind dat een goed advies" is wat de schrijver zelf vindt. Dat is een mening, geen feit.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welk argument gebruiken de onderzoekers tegen veel bijenkasten bij elkaar?',
        o: [{ t: 'Honingbijen eten veel nectar en stuifmeel weg, zodat er voor wilde bijen minder overblijft.', ok: 1 }, { t: 'Honingbijen steken vaker dan wilde bijen.', f: 'eigen' }, { t: 'Bijenkasten op daken zien er lelijk uit.', f: 'eigen' }, { t: 'Honing uit de stad is niet lekker.', f: 'eigen' }],
        bw: [2, 2], hint: 'Lees alinea 3. Wat gebeurt er met de bloemen als er veel kasten staan?',
        uitleg: 'Veel honingbijen halen een groot deel van het voedsel uit de bloemen weg. Voor wilde bijen blijft er dan minder over.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Daar hebben alle soorten iets aan." Klik op het woord waar "Daar" vooral naar verwijst.',
        ok: [[3, 0, 'bloemen']], al: 3,
        hint: 'Wat moet je volgens de onderzoekers vooral doen?',
        uitleg: 'Volgens de onderzoekers moet je zorgen voor meer bloemen. Aan die bloemen hebben alle bijen iets.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Ongeveer de helft van alle bijensoorten in Nederland is een honingbij.', ok: 'niet', bw: [1, 2],
        hint: 'Hoeveel soorten honingbijen zijn er? En waar gaat "de helft" over?',
        uitleg: 'De honingbij is maar één soort. "De helft" gaat over de wilde bijen die op de Rode Lijst staan.' }
    ] },

  { id: 'n6-bij-2', thema: 'bijen', niv: 6, nr: 2, titel: 'Een nieuwe vijand: de Aziatische hoornaar',
    al: [
      ['Een paar jaar geleden zagen imkers in het zuiden van Nederland een wesp die ze niet kenden.', 'Hij was groter dan een gewone wesp, had een donker lijf met één oranje band en gele pootjes.', 'Het bleek de Aziatische hoornaar te zijn.', 'Sinds 2017 wordt hij in ons land gezien, en sindsdien breidt hij zich snel uit.'],
      ['De Aziatische hoornaar komt oorspronkelijk uit Azië.', 'Waarschijnlijk is hij per ongeluk met een vrachtschip naar Europa gekomen, verstopt tussen aardewerk.', 'Hier heeft hij weinig natuurlijke vijanden.', 'Daardoor kan hij zich makkelijk vermeerderen.', 'In Frankrijk werd hij in 2004 voor het eerst gezien.'],
      ['Voor imkers is hij een groot probleem, want hij jaagt op honingbijen.', 'Hij zweeft voor de ingang van een bijenkast en grijpt de bijen die naar binnen willen.', 'Een volk dat zo belaagd wordt, durft nauwelijks nog uit te vliegen.', 'Het verzamelt dan te weinig voedsel voor de winter.', 'De gevangen bijen neemt de hoornaar mee naar zijn nest, als voedsel voor zijn larven.'],
      ['Wie een Aziatische hoornaar of een nest ziet, kan dat het beste melden via een website voor natuurwaarnemingen.', 'Probeer een nest nooit zelf weg te halen.', 'Een hoornaar kan venijnig steken als hij zijn nest verdedigt.', 'Speciale bestrijders weten hoe ze het veilig moeten doen.', 'Zo help je mee om de hoornaar in de gaten te houden.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Hoe herken je een Aziatische hoornaar volgens de tekst?',
        o: [{ t: 'Donker lijf met één oranje band en gele pootjes', ok: 1 }, { t: 'Geel met zwarte strepen, net als een gewone wesp', f: 'eigen' }, { t: 'Heel klein en helemaal zwart', f: 'omgekeerd' }, { t: 'Oranje met gele vleugels', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees de tweede zin van alinea 1.',
        uitleg: 'Er staat: een donker lijf met één oranje band en gele pootjes. Hij is ook groter dan een gewone wesp.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'In alinea 2 staat "Daardoor". Klik op de zin met de oorzaak.',
        ok: [[1, 2]], al: 1,
        hint: 'De oorzaak staat vlak vóór de zin met "Daardoor".',
        uitleg: 'Hier heeft de hoornaar weinig natuurlijke vijanden. Daardoor kan hij zich makkelijk vermeerderen.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "belaagd" in alinea 3?',
        o: [{ t: 'Steeds aangevallen', ok: 1 }, { t: 'Goed beschermd', f: 'omgekeerd' }, { t: 'Gevoerd door de imker', f: 'eigen' }, { t: 'Naar een andere plek verhuisd', f: 'eigen' }],
        bw: [2, 2], hint: 'Wat doet de hoornaar steeds bij de ingang van de kast?',
        uitleg: 'De hoornaar grijpt steeds bijen bij de ingang. Het volk wordt dus steeds aangevallen: belaagd.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "hoe ze het veilig moeten doen". Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 3, 'bestrijders']], al: 3,
        hint: 'Wie weten hoe het moet?',
        uitleg: 'Speciale bestrijders weten hoe ze een nest veilig weghalen.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom overleeft een volk de winter vaak niet, ook als er maar weinig bijen gevangen worden?',
        o: [{ t: 'De bijen durven niet meer uit te vliegen en verzamelen te weinig voedsel.', ok: 1 }, { t: 'De hoornaar eet alle honing op.', f: 'eigen' }, { t: 'De hoornaar maakt de kast kapot.', f: 'eigen' }, { t: 'De imker haalt de kast weg.', f: 'eigen' }],
        bw: [2, 3], hint: 'Lees de laatste twee zinnen van alinea 3.',
        uitleg: 'Het gevaar zit niet alleen in de bijen die gevangen worden. Het volk durft niet meer uit te vliegen en heeft dan te weinig voedsel voor de winter.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Wat is vooral de bedoeling van alinea 4?',
        o: [{ t: 'De lezer vertellen wat hij moet doen als hij een hoornaar ziet', ok: 1 }, { t: 'De lezer bang maken voor alle wespen', f: 'eigen' }, { t: 'Uitleggen hoe de hoornaar naar Europa kwam', f: 'verkeerdeplek' }, { t: 'De lezer overhalen om imker te worden', f: 'eigen' }],
        hint: 'Kijk naar de werkwoorden in alinea 4: melden, probeer niet.',
        uitleg: 'Alinea 4 geeft advies: meld het, en haal een nest niet zelf weg. De schrijver wil de lezer laten weten wat hij moet doen.' }
    ] },

  { id: 'n6-bij-3', thema: 'bijen', niv: 6, nr: 3, titel: 'Het bijenproject van groep 8',
    al: [
      ['Toen meester Ruben in september vroeg wat groep 8 als afscheidscadeau voor de school wilde achterlaten, riep Isa meteen: "Iets voor de bijen!"', 'Niet iedereen was enthousiast.', 'Thijs vond bijen eng, en Fatima wilde liever een nieuwe voetbalgoal.', 'Na een stemming won het bijenplan met nipt verschil.'],
      ['De klas ging eerst op onderzoek uit.', 'Ze ontdekten dat wilde bijen vooral last hebben van een gebrek aan bloemen en nestplekken.', 'Op het schoolplein lagen alleen tegels.', 'Er was dus werk aan de winkel.', 'Ook mailden ze een bijenkenner van de natuurvereniging om advies.'],
      ['In oktober haalden ze samen met een paar ouders twintig tegels weg.', 'In de vrijgekomen grond zaaiden ze een mengsel van inheemse bloemen.', 'Thijs bouwde met zijn opa een groot bijenhotel van oud hout en bamboe.', '"Wilde bijen steken bijna nooit", had hij inmiddels geleerd.', 'Langzaam veranderde zijn angst in nieuwsgierigheid.', 'Het was zwaar werk, maar uiteindelijk deed iedereen mee.'],
      ['In mei, vlak voor de eindmusical, kwamen de eerste bijen.', 'De klas telde in één week acht verschillende soorten.', 'Zelfs Fatima moest toegeven dat het een succes was.', 'Toch hoopte ze stiekem dat de volgende groep 8 voor een voetbalgoal zou kiezen.'],
      ['Meester Ruben zette een bordje bij de bloemen: "Hier wonen wilde bijen. Een cadeau van groep 8."', 'Volgend jaar komt de klas terug om te tellen hoeveel soorten er dan zijn.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Zet de gebeurtenissen in het schema.',
        vakken: ['September', 'Daarna', 'Oktober', 'Mei'],
        items: ['De klas stemt over het cadeau', 'De klas onderzoekt wat wilde bijen nodig hebben', 'Tegels eruit, bloemen erin', 'De eerste bijen komen'],
        hint: 'Volg de maanden in de tekst.',
        uitleg: 'In september wordt gestemd, daarna onderzoekt de klas het probleem, in oktober gaan de tegels eruit en in mei komen de bijen.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "met nipt verschil"?',
        o: [{ t: 'Met maar een heel klein verschil in stemmen', ok: 1 }, { t: 'Met heel veel meer stemmen', f: 'omgekeerd' }, { t: 'Zonder te stemmen', f: 'eigen' }, { t: 'Na een ruzie', f: 'eigen' }],
        bw: [0, 3], hint: 'Niet iedereen was enthousiast. Hoe groot zal het verschil dan zijn?',
        uitleg: 'Nipt betekent: maar net. Het bijenplan won met een heel klein verschil.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 3], woord: 'dus',
        o: [{ t: 'dus', ok: 1 }, { t: 'toch', f: 'signaal' }, { t: 'namelijk', f: 'signaal' }, { t: 'echter', f: 'signaal' }],
        hint: 'Op het plein lagen alleen tegels. Wat volgt daaruit?',
        uitleg: 'Bijen hebben bloemen nodig en er lagen alleen tegels. Daaruit volgt dat er werk aan de winkel was. Voor zo\'n conclusie past "dus".' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien dat Thijs anders over bijen is gaan denken.',
        ok: [[2, 4]], al: 2,
        hint: 'Aan het begin vond Thijs bijen eng. Zoek in alinea 3 hoe dat veranderde.',
        uitleg: 'Zijn angst veranderde langzaam in nieuwsgierigheid. Hij is er dus anders over gaan denken.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welke uitspraak is een mening en geen feit?',
        o: [{ t: 'Het was een succes.', ok: 1 }, { t: 'De klas haalde twintig tegels weg.', f: 'kritisch' }, { t: 'De klas telde acht soorten bijen.', f: 'kritisch' }, { t: 'Thijs bouwde een bijenhotel.', f: 'kritisch' }],
        hint: 'Een feit kun je controleren door te tellen of te kijken. Een mening is wat iemand ervan vindt.',
        uitleg: 'Tegels tellen en bijen tellen kun je controleren. Of iets een succes is, is wat iemand ervan vindt.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Fatima wil nu ook geen voetbalgoal meer.', ok: 'niet', bw: [3, 3],
        hint: 'Lees de laatste zin van alinea 4.',
        uitleg: 'Fatima geeft toe dat het een succes is, maar ze hoopt stiekem dat de volgende groep 8 een voetbalgoal kiest.' }
    ] },

  // ---------- Nederland en het water ----------
  { id: 'n6-wat-1', thema: 'water', niv: 6, nr: 1, titel: 'Zout in de polder',
    al: [
      ['Een groot deel van Nederland ligt onder de zeespiegel.', 'Dijken en duinen houden het zeewater tegen.', 'Maar onder de grond is de zee al lang niet meer zo goed tegen te houden.', 'Het zoute water sluipt er langzaam onderdoor.'],
      ['Doordat de polders lager liggen dan de zee, drukt het zoute zeewater onder de dijken door naar binnen.', 'In sommige polders komt dat zoute grondwater als kwel omhoog in de sloten.', 'Dit heet verzilting.'],
      ['In droge zomers wordt het probleem groter.', 'Er valt dan weinig regen, en rivieren voeren minder zoet water aan.', 'Het zoete water dat normaal het zoute water tegenhoudt, wordt minder.', 'Daardoor kan zout water verder het land in dringen, ook via de rivieren vanuit zee.', 'In de droge zomers van 2018 en 2022 was dat goed te merken.'],
      ['Voor boeren is dat een groot probleem.', 'De meeste gewassen, zoals aardappelen en sla, groeien slecht in zoute grond.', 'Een boer kan zijn land dan soms niet meer goed gebruiken.', 'Ook drinkwaterbedrijven maken zich zorgen, omdat ze zoet water nodig hebben om drinkwater te maken.', 'Bovendien kunnen veel planten en dieren in sloten en meren slecht tegen zout.'],
      ['Er wordt gezocht naar oplossingen.', 'Zo proberen onderzoekers gewassen te vinden die beter tegen zout kunnen.', 'Op andere plekken wordt regenwater in de winter opgeslagen in de bodem, zodat het in de zomer gebruikt kan worden.', 'Een makkelijke oplossing is er niet.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat verzilting is.',
        ok: [[1, 0], [1, 1]], al: 1,
        hint: 'Het woord "verzilting" staat aan het eind van alinea 2. De uitleg staat ervoor.',
        uitleg: 'Zout zeewater drukt onder de dijken door en komt in de polders omhoog. Dat heet verzilting.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 1 eindigt met een zin die begint met "Maar". Wat doet die zin?',
        o: [{ t: 'Hij laat zien dat er toch een probleem is, ondanks dijken en duinen.', ok: 1 }, { t: 'Hij geeft een voorbeeld van een dijk.', f: 'signaal' }, { t: 'Hij vat de hele tekst samen.', f: 'structuur' }, { t: 'Hij geeft de oplossing voor verzilting.', f: 'eigen' }],
        bw: [0, 2], hint: 'Eerst staat dat dijken het water tegenhouden. Wat zegt de zin met "Maar"?',
        uitleg: 'Dijken houden het water boven de grond tegen. "Maar" kondigt aan dat er onder de grond een probleem is. Zo begint het onderwerp van de tekst.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom wordt verzilting groter in een droge zomer?',
        o: [{ t: 'Er is minder zoet water om het zoute water tegen te houden.', ok: 1 }, { t: 'De zee wordt in de zomer zouter.', f: 'eigen' }, { t: 'Boeren gebruiken in de zomer meer zout.', f: 'eigen' }, { t: 'De dijken worden in de zomer lager.', f: 'eigen' }],
        bw: [2, 2], hint: 'Lees alinea 3. Wat houdt het zoute water normaal tegen?',
        uitleg: 'Normaal houdt zoet water uit regen en rivieren het zoute water tegen. In een droge zomer is er minder zoet water, dus komt het zout verder.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "omdat ze zoet water nodig hebben". Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 3, 'drinkwaterbedrijven']], al: 3,
        hint: 'Wie maken drinkwater?',
        uitleg: 'De drinkwaterbedrijven hebben zoet water nodig om drinkwater te maken.' },
      { vh: 'kritisch', vorm: 'wn', v: 'Volgens de schrijver is verzilting snel en makkelijk op te lossen.', ok: 'niet', bw: [4, 3],
        hint: 'Lees de laatste zin van de tekst.',
        uitleg: 'De schrijver eindigt met: "Een makkelijke oplossing is er niet." Er wordt nog gezocht.' },
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is de tekst opgebouwd?',
        o: [{ t: 'Probleem, oorzaken, gevolgen en mogelijke oplossingen', ok: 1 }, { t: 'Een verhaal in de volgorde van de tijd', f: 'structuur' }, { t: 'Een vergelijking tussen twee landen', f: 'eigen' }, { t: 'Een lijst met tips voor boeren', f: 'eigen' }],
        hint: 'Kijk per alinea: wat is het probleem, waardoor komt het, wat zijn de gevolgen, wat doen we eraan?',
        uitleg: 'De tekst noemt het probleem, legt de oorzaken uit, beschrijft de gevolgen voor boeren en drinkwater en eindigt met oplossingen.' }
    ] },

  { id: 'n6-wat-2', thema: 'water', niv: 6, nr: 2, titel: 'Wonen op het water',
    al: [
      ['Nederland is een vol land, en een groot deel ervan ligt laag.', 'Als het klimaat verandert, kan het vaker hard regenen en stijgt de zeespiegel.', 'Architecten bedenken daarom nieuwe manieren van wonen.', 'Een van die ideeën: huizen die gewoon op het water drijven.', 'Dat klinkt als een sprookje, maar het bestaat al.'],
      ['In Amsterdam, op IJburg, staat al een hele wijk met drijvende woningen.', 'De huizen rusten op een betonnen bak die werkt als een boot.', 'Ze zitten vast aan palen, maar kunnen langs die palen op en neer bewegen.', 'Stijgt het water, dan gaat het huis gewoon mee omhoog.'],
      ['Ook in Rotterdam drijven gebouwen, zoals een kantoor in de haven.', 'Het is gemaakt van hout en heeft zonnepanelen op het dak.', 'De stad wil laten zien dat je in de toekomst slim met water kunt leven, in plaats van er alleen tegen te vechten.'],
      ['Toch heeft wonen op het water ook nadelen.', 'Een drijvend huis is vaak duurder om te bouwen.', 'Er moeten leidingen komen voor water, stroom en riool die mee kunnen bewegen.', 'En wie last heeft van zeeziekte, moet er misschien even aan wennen als het hard waait.'],
      ['Toch denken veel deskundigen dat we in de toekomst vaker op het water gaan wonen.', 'Het is niet de oplossing voor alles, maar het kan wel helpen in een land met zo veel water en zo weinig ruimte.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat er gebeurt als het water stijgt.',
        ok: [[1, 3]], al: 1,
        hint: 'Zoek in alinea 2 het woord "Stijgt".',
        uitleg: 'Stijgt het water, dan gaat het huis gewoon mee omhoog. Het beweegt langs de palen.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welk argument tegen wonen op het water noemt de tekst?',
        o: [{ t: 'Drijvende huizen zijn vaak duurder om te bouwen.', ok: 1 }, { t: 'Drijvende huizen zinken snel.', f: 'eigen' }, { t: 'Je mag er geen huisdieren houden.', f: 'eigen' }, { t: 'Er is in Nederland te weinig water.', f: 'omgekeerd' }],
        bw: [3, 1], hint: 'Lees alinea 4, die over de nadelen gaat.',
        uitleg: 'Alinea 4 noemt nadelen: duurder bouwen, leidingen die mee moeten bewegen en zeeziekte bij harde wind.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 4 en 5 beginnen allebei met "Toch". Wat laat "Toch" in alinea 5 zien?',
        o: [{ t: 'Ondanks de nadelen denken deskundigen dat het vaker gaat gebeuren.', ok: 1 }, { t: 'Er komen nog meer nadelen.', f: 'signaal' }, { t: 'De deskundigen zijn het eens met de nadelen en stoppen ermee.', f: 'omgekeerd' }, { t: 'Er volgt een voorbeeld uit Rotterdam.', f: 'verkeerdeplek' }],
        bw: [4, 0], hint: 'Waar ging alinea 4 over? En wat zegt alinea 5 daartegenover?',
        uitleg: 'Alinea 4 noemt nadelen. "Toch" in alinea 5 laat zien dat deskundigen ondanks die nadelen denken dat we vaker op het water gaan wonen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Ze zitten vast aan palen". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[1, 1, 'huizen']], al: 1,
        hint: 'Wat rust op een betonnen bak?',
        uitleg: 'De huizen rusten op een betonnen bak. Die huizen zitten vast aan palen.' },
      { vh: 'infereren', vorm: 'wn', v: 'Rotterdam wil het water niet alleen buiten houden, maar er ook mee leren leven.', ok: 'waar', bw: [2, 1],
        hint: 'Lees de tweede zin van alinea 3.',
        uitleg: 'Rotterdam wil laten zien dat je slim met water kunt leven, "in plaats van er alleen tegen te vechten".' },
      { vh: 'structuur', vorm: 'mc', v: 'Welke zin vat de tekst het best samen?',
        o: [{ t: 'Drijvende huizen hebben voor- en nadelen, maar kunnen helpen in een nat en vol land.', ok: 1 }, { t: 'In Amsterdam staat een wijk met drijvende huizen.', f: 'deel' }, { t: 'Drijvende huizen zijn de oplossing voor alle problemen.', f: 'omgekeerd' }, { t: 'Wonen op het water geeft zeeziekte.', f: 'deel' }],
        hint: 'Lees de laatste zin van de tekst nog eens.',
        uitleg: 'De tekst noemt voorbeelden, voordelen en nadelen. De conclusie: het is niet de oplossing voor alles, maar het kan wel helpen.' }
    ] },

  { id: 'n6-wat-3', thema: 'water', niv: 6, nr: 3, titel: 'Tegels eruit, groen erin!',
    al: [
      ['Vorige zomer stond onze straat na een flinke hoosbui binnen een kwartier blank.', 'Putten liepen over en het water stroomde de kelder van de buren in.', 'Dat verbaasde me niets.', 'Bijna alle tuinen in onze straat zijn namelijk helemaal betegeld.'],
      ['Regenwater kan niet door tegels heen de grond in zakken.', 'Alles stroomt naar het riool.', 'Het water blijft dan op straat staan.', 'Bij een gewone regenbui is dat geen probleem, maar bij een hoosbui kan het riool al dat water niet aan.', 'Volgens het KNMI komen zulke zware buien door de klimaatverandering steeds vaker voor.'],
      ['Ik vind dat iedereen met een tuin minstens een deel van de tegels moet weghalen.', 'In grond met planten zakt het water veel sneller weg.', 'Bovendien geven planten verkoeling op hete dagen, en bloemen trekken bijen en vlinders aan.', 'Sommige gemeenten geven zelfs een beloning voor elke tegel die eruit gaat.', 'En een groene tuin is gewoon veel mooier om naar te kijken.'],
      ['Natuurlijk hoor ik ook tegenargumenten.', 'Mijn buurman zegt dat hij geen tijd heeft om een tuin bij te houden.', 'Dat begrijp ik, maar er zijn genoeg planten die bijna geen onderhoud nodig hebben.', 'Bovendien kun je best een deel van de tegels laten liggen, bijvoorbeeld voor een terras.'],
      ['Kortom: een groene tuin is mooier, beter voor de natuur en beschermt tegen wateroverlast.', 'Wip die tegels eruit!']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een betoog: de schrijver wil de lezer overtuigen', ok: 1 }, { t: 'Een nieuwsbericht dat alleen feiten geeft', f: 'kritisch' }, { t: 'Een handleiding voor het aanleggen van een tuin', f: 'eigen' }, { t: 'Een verhaal over de buurman', f: 'deel' }],
        hint: 'Kijk naar zinnen als "Ik vind dat" en "Wip die tegels eruit!"',
        uitleg: 'De schrijver geeft een mening, argumenten en roept de lezer op om iets te doen. Dat is een betoog.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met het standpunt van de schrijver.',
        ok: [[2, 0]], al: 2,
        hint: 'Het standpunt is wat de schrijver vindt dat er moet gebeuren.',
        uitleg: 'Het standpunt is: iedereen met een tuin moet minstens een deel van de tegels weghalen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 5?', plek: [4, 0], woord: 'Kortom',
        o: [{ t: 'Kortom', ok: 1 }, { t: 'Bijvoorbeeld', f: 'signaal' }, { t: 'Daarentegen', f: 'signaal' }, { t: 'Vroeger', f: 'signaal' }],
        hint: 'De laatste alinea zet alle argumenten nog eens op een rij.',
        uitleg: 'De zin vat de argumenten samen. Een samenvatting begin je met "Kortom".' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die volgens de schrijver de oorzaak van de wateroverlast laat zien.',
        ok: [[0, 3]], al: 0,
        hint: 'Waarom verbaasde de wateroverlast de schrijver niet?',
        uitleg: 'Het verbaasde de schrijver niet, "namelijk" omdat bijna alle tuinen betegeld zijn. Hij ziet de tegels als oorzaak.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Hoe reageert de schrijver op het tegenargument van de buurman?',
        o: [{ t: 'Hij zegt dat er planten zijn die bijna geen onderhoud nodig hebben.', ok: 1 }, { t: 'Hij geeft de buurman gelijk en verandert van mening.', f: 'omgekeerd' }, { t: 'Hij zegt dat de buurman moet verhuizen.', f: 'eigen' }, { t: 'Hij negeert het tegenargument.', f: 'eigen' }],
        bw: [3, 2], hint: 'Lees de laatste zin van alinea 4.',
        uitleg: 'De schrijver begrijpt de buurman, maar weerlegt het argument: er zijn planten die bijna geen onderhoud nodig hebben.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "stond blank" in alinea 1?',
        o: [{ t: 'Stond onder water', ok: 1 }, { t: 'Was helemaal wit', f: 'letterlijk' }, { t: 'Was leeg en stil', f: 'eigen' }, { t: 'Was net schoongemaakt', f: 'eigen' }],
        bw: [0, 0], hint: 'Lees de zin erna. Wat gebeurde er met de putten?',
        uitleg: 'Als een straat blank staat, staat hij onder water. Dat past bij de overlopende putten.' }
    ] },

  // ---------- Veilig in het verkeer ----------
  { id: 'n6-vk-1', thema: 'verkeer', niv: 6, nr: 1, titel: 'Steeds sneller op de fiets',
    al: [
      ['Twintig jaar geleden zag je ze nog nauwelijks, maar nu zijn ze overal: elektrische fietsen.', 'Ouderen gebruiken ze om langer te kunnen blijven fietsen, en steeds meer jongeren rijden ermee naar school.', 'In sommige jaren werden er in Nederland zelfs meer elektrische fietsen verkocht dan gewone.'],
      ['Een gewone elektrische fiets helpt je bij het trappen tot ongeveer 25 kilometer per uur.', 'Daarboven stopt de motor met helpen.', 'Er bestaan ook snelle e-bikes, speedpedelecs, die tot 45 kilometer per uur kunnen.', 'Daarvoor gelden strengere regels: je hebt een kenteken en een helm nodig en je moet minstens zestien zijn.'],
      ['De elektrische fiets heeft grote voordelen.', 'Mensen kunnen verder fietsen en laten vaker de auto staan.', 'Ook mensen die minder fit zijn, kunnen zo blijven bewegen.', 'Dat is goed voor het milieu en voor hun gezondheid.'],
      ['Toch zijn er ook zorgen.', 'Op het fietspad rijden fietsers met heel verschillende snelheden door elkaar.', 'Sommige jongeren voeren hun fiets op, zodat de motor ook boven de 25 kilometer per uur blijft helpen.', 'Dat is verboden en gevaarlijk, omdat anderen niet verwachten dat je zo hard gaat.', 'Bovendien zijn de remmen daar vaak niet op gemaakt.'],
      ['De overheid denkt na over nieuwe regels.', 'Sommige mensen willen een helmplicht voor alle elektrische fietsen, anderen vinden dat overdreven.', 'Over één ding is iedereen het wel eens: wie sneller gaat, moet extra goed opletten.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Wat geldt volgens de tekst voor een speedpedelec?',
        o: [{ t: 'Je hebt een kenteken en een helm nodig en je moet minstens zestien zijn.', ok: 1 }, { t: 'De motor helpt tot 25 kilometer per uur.', f: 'verkeerdeplek' }, { t: 'Iedereen mag erop rijden zonder regels.', f: 'omgekeerd' }, { t: 'Je mag er alleen mee naar school.', f: 'eigen' }],
        bw: [1, 3], hint: 'Zoek in alinea 2 het woord "speedpedelecs" en lees verder.',
        uitleg: 'Voor speedpedelecs gelden strengere regels: kenteken, helm en minimaal zestien jaar. De 25 kilometer per uur hoort bij een gewone e-bike.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Waarom is een opgevoerde fiets gevaarlijk? Klik op de zin met de reden.',
        ok: [[3, 3]], al: 3,
        hint: 'Zoek de zin met "omdat".',
        uitleg: 'Het is gevaarlijk, omdat anderen niet verwachten dat je zo hard gaat. Ook de remmen zijn er vaak niet op gemaakt.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "voeren hun fiets op"?',
        o: [{ t: 'Ze veranderen de fiets zodat hij sneller gaat dan mag.', ok: 1 }, { t: 'Ze geven de fiets een beurt.', f: 'eigen' }, { t: 'Ze zetten de fiets in de stalling.', f: 'eigen' }, { t: 'Ze laden de accu op.', f: 'eigen' }],
        bw: [3, 2], hint: 'Lees de rest van de zin: wat doet de motor daarna?',
        uitleg: 'Na het opvoeren helpt de motor ook boven de 25 kilometer per uur. De fiets gaat dus sneller dan mag.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "nu zijn ze overal". Klik op de woorden waar "ze" naar verwijst.',
        ok: [[0, 0, 'fietsen'], [0, 0, 'elektrische']], al: 0,
        hint: 'Lees de hele eerste zin, tot het eind.',
        uitleg: '"Ze" verwijst hier vooruit, naar de elektrische fietsen aan het eind van de zin.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Hoe schrijft de schrijver over de discussie over een helmplicht?',
        o: [{ t: 'Hij noemt beide meningen en kiest zelf geen kant.', ok: 1 }, { t: 'Hij is duidelijk vóór een helmplicht.', f: 'kritisch' }, { t: 'Hij is duidelijk tegen een helmplicht.', f: 'kritisch' }, { t: 'Hij zegt dat de helmplicht al bestaat voor alle fietsen.', f: 'eigen' }],
        bw: [4, 1], hint: 'Lees alinea 5. Staat er "ik vind"?',
        uitleg: 'De schrijver noemt wat sommige mensen willen en wat anderen vinden, maar geeft geen eigen mening. Hij blijft neutraal.' },
      { vh: 'infereren', vorm: 'wn', v: 'Bij 30 kilometer per uur helpt de motor van een gewone e-bike niet meer.', ok: 'waar', bw: [1, 1],
        hint: 'Tot welke snelheid helpt een gewone e-bike?',
        uitleg: 'Een gewone e-bike helpt tot ongeveer 25 kilometer per uur. Daarboven stopt de motor met helpen, dus ook bij 30.' }
    ] },

  { id: 'n6-vk-2', thema: 'verkeer', niv: 6, nr: 2, titel: 'De grootste fietsenstalling ter wereld',
    al: [
      ['Wie in Utrecht met de trein aankomt, loopt misschien zonder het te weten over de grootste fietsenstalling ter wereld.', 'Onder het Stationsplein is plek voor ongeveer 12.500 fietsen.', 'De stalling werd in 2019 geopend.', 'Hij heeft drie verdiepingen, maar als je over het plein loopt, zie je er bijna niets van.'],
      ['De stalling is slim ontworpen.', 'Je fietst via een brede helling naar binnen en kunt zelfs binnen nog een stuk doorfietsen.', 'Borden met lampjes laten zien in welke rij nog plekken vrij zijn.', 'Zo hoef je niet eindeloos te zoeken.', 'De eerste 24 uur is stallen gratis.', 'Daarna betaal je een klein bedrag per dag.'],
      ['Waarom heeft één station zo veel fietsenplekken nodig?', 'In Nederland reizen veel mensen met de fiets naar het station en pakken daar de trein.', 'Vroeger stonden de fietsen overal op straat.', 'Ze blokkeerden stoepen en fietspaden, en mensen raakten hun fiets kwijt in de chaos.', 'De gemeente moest steeds fout gestalde fietsen weghalen.'],
      ['Buitenlandse bezoekers komen speciaal naar de stalling kijken.', 'In veel landen is het nog ongewoon om zo veel te fietsen.', 'Steden van over de hele wereld willen leren hoe Nederland het doet.', 'Zo is een fietsenstalling een toeristische attractie geworden.'],
      ['Toch is ook deze enorme stalling op drukke dagen bijna vol.', 'Dat laat zien hoe populair de combinatie van fiets en trein is.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'In de stalling is plek voor ongeveer 1.250 fietsen.', ok: 'niet', bw: [0, 1],
        hint: 'Lees het getal in alinea 1 goed.',
        uitleg: 'Er staat 12.500: twaalfduizend vijfhonderd. Dat is tien keer zo veel.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat alinea 3 vooral over?',
        o: [{ t: 'Waarom zo\'n grote stalling nodig is', ok: 1 }, { t: 'Hoe je de stalling in fietst', f: 'verkeerdeplek' }, { t: 'Wie er op bezoek komt', f: 'verkeerdeplek' }, { t: 'Hoeveel stallen kost', f: 'verkeerdeplek' }],
        hint: 'Alinea 3 begint met een vraag. Waarop geeft de alinea antwoord?',
        uitleg: 'Alinea 3 begint met de vraag waarom één station zo veel plekken nodig heeft, en geeft daar het antwoord op.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien welk probleem de stalling oplost.',
        ok: [[2, 3]], al: 2,
        hint: 'Hoe ging het vroeger met de fietsen rond het station?',
        uitleg: 'Vroeger blokkeerden de fietsen stoepen en fietspaden, en raakten mensen hun fiets kwijt. Dat lost de stalling op.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze blokkeerden stoepen en fietspaden." Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 2, 'fietsen']], al: 2,
        hint: 'Wat stond er vroeger overal op straat?',
        uitleg: 'Vroeger stonden de fietsen overal op straat. Die fietsen blokkeerden stoepen en fietspaden.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Wat wil de schrijver met de laatste alinea duidelijk maken?',
        o: [{ t: 'Fietsen en trein samen is erg populair.', ok: 1 }, { t: 'De stalling is mislukt omdat hij te klein is.', f: 'kritisch' }, { t: 'Je moet niet op drukke dagen met de trein.', f: 'eigen' }, { t: 'Er komen te veel buitenlandse bezoekers.', f: 'eigen' }],
        bw: [4, 1], hint: 'Lees de laatste zin. Wat "laat het zien"?',
        uitleg: 'De schrijver zegt niet dat de stalling mislukt is. Een volle stalling laat zien hoe populair fiets en trein samen zijn.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 2 staat: "Zo hoef je niet eindeloos te zoeken." Waarnaar verwijst "Zo"?',
        o: [{ t: 'Naar de borden met lampjes die vrije plekken laten zien', ok: 1 }, { t: 'Naar de brede helling', f: 'verwijs' }, { t: 'Naar het gratis stallen', f: 'verwijs' }, { t: 'Naar het Stationsplein', f: 'verwijs' }],
        bw: [1, 2], hint: 'Lees de zin vóór "Zo hoef je niet eindeloos te zoeken".',
        uitleg: 'De borden met lampjes laten zien waar nog plek is. Daardoor hoef je niet lang te zoeken.' }
    ] },

  { id: 'n6-vk-3', thema: 'verkeer', niv: 6, nr: 3, titel: 'Zichtbaar',
    al: [
      ['Het is half acht als Mees de deur uit gaat.', 'Het is november en nog bijna donker.', 'Zijn nieuwe school ligt elf kilometer verderop, en hij fietst samen met drie klasgenoten.', 'Sinds een week heeft hij een fluorescerend hesje in zijn tas, gekregen van zijn moeder.', 'Hij heeft het nog geen enkele keer aangehad.', 'Zijn moeder had hem ook gewaarschuwd voor de drukke provinciale weg.', 'Bij het ontbijt twijfelde hij nog even, maar uiteindelijk stopte hij het hesje toch weer onderin zijn tas.'],
      ['"Zo\'n ding is echt niet cool", had Daan op de eerste dag gezegd.', 'De anderen hadden gelachen.', 'Dus bleef het hesje in de tas.', 'Niemand wilde de enige zijn met zo\'n opvallend geel ding.'],
      ['Bij de provinciale weg moeten ze oversteken.', 'Er komt een vrachtwagen aan.', 'De chauffeur remt pas op het laatste moment, vlak voor Daan, die voorop fietst.', 'Daans achterlampje doet het niet, en hij draagt een zwarte jas.', 'Iedereen schrikt zich rot.', 'De vrachtwagenchauffeur schudt zijn hoofd en rijdt langzaam verder.', 'Het duurt minutenlang voordat de vrienden weer normaal durven door te fietsen.'],
      ['Die middag fietsen ze zwijgend naar huis.', 'Bij de kruising stopt Mees.', 'Hij pakt zijn hesje uit zijn tas en trekt het aan.', 'Hij zegt niets, maar hij voelt de blikken van de anderen.', 'Een paar seconden later ritst Daan zijn tas open.', '"Mijn vader heeft er ook nog een in de schuur", mompelt hij.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom draagt Mees zijn hesje eerst niet?',
        o: [{ t: 'Hij is bang dat de anderen hem uitlachen.', ok: 1 }, { t: 'Het hesje is te klein.', f: 'eigen' }, { t: 'Hij is het hesje vergeten.', f: 'omgekeerd' }, { t: 'Het is nog niet donker.', f: 'omgekeerd' }],
        bw: [1, 0], hint: 'Wat zei Daan op de eerste dag, en wat deden de anderen?',
        uitleg: 'Daan vond hesjes niet cool en de anderen lachten. Mees wil niet uitgelachen worden, dus laat hij het hesje in zijn tas.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die het gevolg is van wat er in alinea 2 gebeurde.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 het woord "Dus".',
        uitleg: 'Daan vond het niet cool en de anderen lachten. Het gevolg: het hesje bleef in de tas.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "mompelt" in de laatste zin?',
        o: [{ t: 'Zegt zachtjes en een beetje onduidelijk', ok: 1 }, { t: 'Roept heel hard', f: 'omgekeerd' }, { t: 'Lacht', f: 'eigen' }, { t: 'Vraagt boos', f: 'eigen' }],
        bw: [3, 5], hint: 'Daan voelt zich een beetje ongemakkelijk. Hoe zeg je dan iets?',
        uitleg: 'Mompelen is zacht en onduidelijk praten. Daan vindt het een beetje lastig om toe te geven dat hij van gedachten is veranderd.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die verklaart waarom de chauffeur Daan pas zo laat ziet.',
        ok: [[2, 3]], al: 2,
        hint: 'Wat vertelt de tekst over het lampje en de jas van Daan?',
        uitleg: 'Daans achterlampje doet het niet en hij draagt een zwarte jas in het donker. Daardoor ziet de chauffeur hem pas laat.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de boodschap van dit verhaal?',
        o: [{ t: 'Veiligheid is belangrijker dan wat anderen cool vinden.', ok: 1 }, { t: 'Je moet nooit met vrienden naar school fietsen.', f: 'eigen' }, { t: 'Vrachtwagens horen niet op de provinciale weg.', f: 'eigen' }, { t: 'Nieuwe scholen liggen altijd ver weg.', f: 'eigen' }],
        hint: 'Wat doen Mees en Daan aan het eind anders dan aan het begin?',
        uitleg: 'Eerst wilden ze geen hesje omdat het niet cool was. Na de schrik kiezen ze toch voor veiligheid.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Daan heeft zelf ook een hesje in zijn tas.', ok: 'staat', bw: [3, 5],
        hint: 'Lees wat Daan zegt. Waar ligt het hesje dat hij noemt?',
        uitleg: 'Daan ritst zijn tas open, maar er staat niet wat erin zit. Hij zegt alleen dat zijn vader er een in de schuur heeft. Dat het in zijn tas zit, staat er dus niet.' }
    ] }
);

// ===================== Niveau 6 (groep 8), deel 2 =====================
BL_TEKSTEN.push(
  // ---------- De ruimte ----------
  { id: 'n6-ru-1', thema: 'ruimte', niv: 6, nr: 1, titel: 'Een foto van iets onzichtbaars',
    al: [
      ['Een zwart gat is een plek in de ruimte waar de zwaartekracht zo sterk is dat niets kan ontsnappen.', 'Zelfs licht niet.', 'Daarom kun je een zwart gat niet zien.', 'Lange tijd dachten wetenschappers dan ook dat het onmogelijk was om er ooit een foto van te maken.', 'Alles wat te dichtbij komt, wordt erin getrokken en komt er nooit meer uit.'],
      ['Toch lukte het in 2019.', 'Dat kwam door een slim idee: als je het zwarte gat zelf niet kunt zien, kun je misschien wel de gloeiende gassen eromheen zien.', 'Die draaien met enorme snelheid rond het gat en worden daarbij heel heet.'],
      ['Eén telescoop was daarvoor niet genoeg.', 'Het zwarte gat dat ze wilden fotograferen, staat in een sterrenstelsel op ongeveer 55 miljoen lichtjaar van de aarde.', 'Daarom lieten onderzoekers acht telescopen op verschillende plekken op aarde tegelijk naar hetzelfde punt kijken.', 'Samen werkten ze als één reusachtige telescoop, zo groot als de hele aarde.', 'De Nederlandse sterrenkundige Heino Falcke had dit idee al jaren eerder bedacht.', 'Zo konden ze veel kleinere details zien dan ooit tevoren.'],
      ['De foto laat een oranje ring zien met in het midden een donkere vlek: de schaduw van het zwarte gat.', 'In 2022 volgde een foto van het zwarte gat in het midden van ons eigen sterrenstelsel, de Melkweg.', 'Volgens veel wetenschappers is dit een van de belangrijkste ontdekkingen van deze eeuw.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke vraag beantwoordt deze tekst vooral?',
        o: [{ t: 'Hoe kun je een foto maken van iets wat je niet kunt zien?', ok: 1 }, { t: 'Hoe ontstaat een zwart gat?', f: 'eigen' }, { t: 'Wie was Heino Falcke?', f: 'deel' }, { t: 'Hoe ver weg is de Melkweg?', f: 'eigen' }],
        hint: 'Kijk naar de titel en naar het probleem in alinea 1.',
        uitleg: 'Alinea 1 legt uit waarom je een zwart gat niet kunt zien. De rest van de tekst vertelt hoe het toch lukte om er een foto van te maken.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Alinea 2 begint met "Toch". Klik op de zin in alinea 1 waar dat "Toch" tegenover staat.',
        ok: [[0, 3]], al: 0,
        hint: 'Wat dachten wetenschappers lange tijd?',
        uitleg: 'Wetenschappers dachten dat een foto onmogelijk was. "Toch" laat zien dat het in 2019 wel lukte.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat is er eigenlijk te zien op de foto?',
        o: [{ t: 'Gloeiend gas rond het zwarte gat, met in het midden de schaduw van het gat', ok: 1 }, { t: 'Het zwarte gat zelf, dat licht geeft', f: 'omgekeerd' }, { t: 'Acht telescopen op aarde', f: 'eigen' }, { t: 'De hele Melkweg', f: 'verkeerdeplek' }],
        bw: [3, 0], hint: 'Combineer alinea 2 en de eerste zin van alinea 4.',
        uitleg: 'Het gat zelf is niet te zien. De oranje ring is het gloeiende gas eromheen, en de donkere vlek is de schaduw van het gat.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Samen werkten ze als één reusachtige telescoop". Klik op het woord waar "ze" naar verwijst.',
        ok: [[2, 2, 'telescopen']], al: 2,
        hint: 'Wat lieten de onderzoekers tegelijk naar hetzelfde punt kijken?',
        uitleg: 'De acht telescopen keken tegelijk. Samen werkten die telescopen als één grote telescoop.' },
      { vh: 'kritisch', vorm: 'mc', v: 'De laatste zin zegt dat de foto een van de belangrijkste ontdekkingen is. Wat voor uitspraak is dat?',
        o: [{ t: 'Een mening van wetenschappers', ok: 1 }, { t: 'Een feit dat je kunt meten', f: 'kritisch' }, { t: 'De mening van Heino Falcke alleen', f: 'eigen' }, { t: 'Een voorbeeld', f: 'signaal' }],
        bw: [3, 2], hint: 'Let op de woorden "Volgens veel wetenschappers". Kun je "belangrijk" meten?',
        uitleg: 'Of iets een van de belangrijkste ontdekkingen is, kun je niet meten. Het is een oordeel, een mening, ook al delen veel wetenschappers die.' },
      { vh: 'woord', vorm: 'wn', v: 'Een lichtjaar is in deze tekst een afstand, geen tijd.', ok: 'waar', bw: [2, 1],
        hint: 'Waar staat "lichtjaar"? Gaat het daar over hoe lang iets duurt, of hoe ver iets weg is?',
        uitleg: 'Het sterrenstelsel staat "op ongeveer 55 miljoen lichtjaar van de aarde". Het gaat over hoe ver weg het is. Een lichtjaar is de afstand die licht in een jaar aflegt.' }
    ] },

  { id: 'n6-ru-2', thema: 'ruimte', niv: 6, nr: 2, titel: 'Roze en groen boven de polder',
    al: [
      ['In de nacht van 10 op 11 mei 2024 stonden in heel Nederland mensen met hun telefoon omhoog in hun tuin.', 'De lucht kleurde roze, paars en groen.', 'Het was noorderlicht, en het was zo sterk dat je het zelfs boven de grote steden kon zien.', 'Normaal moet je daarvoor naar het hoge noorden reizen, bijvoorbeeld naar Noorwegen of IJsland.'],
      ['Noorderlicht begint bij de zon.', 'De zon stoot voortdurend kleine deeltjes uit, die met grote snelheid door de ruimte vliegen.', 'Dat noemen we de zonnewind.', 'Bij een grote uitbarsting op de zon is die wind extra krachtig.', "Zo\'n uitbarsting noemen we een zonnestorm."],
      ['Gelukkig worden we beschermd door het magnetisch veld van de aarde.', 'Dat buigt de meeste deeltjes om.', 'Bij de noord- en zuidpool kunnen ze toch de dampkring in komen.', 'Daar botsen ze met de lucht, die dan gaat oplichten.', 'Zuurstof geeft groen en rood licht, stikstof zorgt voor blauw en paars.'],
      ['Waarom zag je het noorderlicht in 2024 zo vaak, ook in Nederland?', 'De zon is ongeveer elke elf jaar extra onrustig.', 'In 2024 en 2025 was ze op het drukste punt van zo\'n periode.'],
      ['Wil je het zelf eens zien?', 'Zoek een donkere plek zonder lantaarnpalen en kijk naar het noorden.', 'Een tip: de camera van je telefoon ziet vaak meer kleur dan je eigen ogen.', 'En wees geduldig, want het noorderlicht komt en gaat.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Zet de stappen in de goede volgorde: hoe ontstaat noorderlicht?',
        vakken: ['Stap 1', 'Stap 2', 'Stap 3', 'Stap 4'],
        items: ['De zon stoot deeltjes uit', 'De deeltjes vliegen door de ruimte naar de aarde', 'Bij de polen komen ze de dampkring in', 'Ze botsen met de lucht, die gaat oplichten'],
        hint: 'Volg alinea 2 en 3: van de zon naar de lucht boven de polen.',
        uitleg: 'De zon stoot deeltjes uit, die vliegen als zonnewind door de ruimte, komen bij de polen de dampkring in en laten de lucht oplichten.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 3 begint met "Gelukkig". Wat zegt de schrijver daarmee?',
        o: [{ t: 'Het is goed voor ons dat het magnetisch veld de meeste deeltjes tegenhoudt.', ok: 1 }, { t: 'Noorderlicht is een gelukkig toeval.', f: 'eigen' }, { t: 'De zonnewind is ongevaarlijk.', f: 'omgekeerd' }, { t: 'Er volgt een tegenstelling met alinea 2.', f: 'signaal' }],
        bw: [2, 0], hint: 'Waartegen worden we beschermd?',
        uitleg: 'Met "Gelukkig" laat de schrijver zien dat het fijn is dat het magnetisch veld ons beschermt tegen de deeltjes van de zon.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt waar de kleuren van het noorderlicht vandaan komen.',
        ok: [[2, 4]], al: 2,
        hint: 'Zoek de zin met groen, rood, blauw en paars.',
        uitleg: 'Zuurstof geeft groen en rood licht, stikstof zorgt voor blauw en paars.' },
      { vh: 'infereren', vorm: 'wn', v: 'Rond 2035 is de kans groot dat de zon weer extra onrustig is.', ok: 'waar', bw: [3, 1],
        hint: 'Hoe vaak is de zon extra onrustig? Tel vanaf 2024.',
        uitleg: 'De zon is ongeveer elke elf jaar extra onrustig. 2024 plus elf is 2035. Dan is de kans op noorderlicht weer groter.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Dat buigt de meeste deeltjes om." Klik op het woord waar "Dat" naar verwijst.',
        ok: [[2, 0, 'veld']], al: 2,
        hint: 'Wat beschermt ons volgens de zin ervoor?',
        uitleg: 'Het magnetisch veld van de aarde beschermt ons. Dat veld buigt de deeltjes om.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Waarom begint de schrijver de tekst met de nacht van 10 op 11 mei 2024?',
        o: [{ t: 'Om de lezer meteen nieuwsgierig te maken met iets wat veel mensen zelf zagen', ok: 1 }, { t: 'Omdat noorderlicht alleen in mei voorkomt', f: 'eigen' }, { t: 'Om uit te leggen hoe zonnewind ontstaat', f: 'verkeerdeplek' }, { t: 'Omdat de schrijver toen jarig was', f: 'eigen' }],
        hint: 'Wat is het effect van een herkenbare gebeurtenis aan het begin van een tekst?',
        uitleg: 'Veel lezers herinneren zich die nacht. Door daarmee te beginnen, maakt de schrijver de lezer nieuwsgierig naar de uitleg.' }
    ] },

  { id: 'n6-ru-3', thema: 'ruimte', niv: 6, nr: 3, titel: 'Waarom we terug moeten naar de maan',
    al: [
      ['Tussen 1969 en 1972 liepen twaalf mensen op de maan.', 'Daarna is er nooit meer iemand geweest.', 'Nu willen de Verenigde Staten met het Artemis-programma weer astronauten naar de maan sturen, en ook China heeft plannen.', 'Sommige mensen vinden dat geldverspilling.', 'Ik denk dat het juist een heel goed plan is.'],
      ['Ten eerste kunnen we op de maan veel leren.', 'Bij de zuidpool van de maan zit waarschijnlijk bevroren water in diepe kraters.', 'Van dat water kun je drinkwater maken, maar ook zuurstof en brandstof voor raketten.', 'Daardoor wordt de maan een soort tankstation in de ruimte.', 'Er wordt zelfs gedacht aan een vaste basis waar astronauten langere tijd kunnen wonen.'],
      ['Ten tweede is de maan een goede oefenplek voor een reis naar Mars.', 'Een reis naar Mars duurt maanden, terwijl je in een paar dagen bij de maan bent.', 'Gaat er iets mis, dan ben je vanaf de maan veel sneller terug op aarde.', 'Op de maan kun je bovendien nieuwe technieken testen, zoals robots en ruimtepakken.'],
      ['Natuurlijk kost zo\'n missie miljarden.', 'Tegenstanders zeggen dat we dat geld beter kunnen gebruiken voor problemen op aarde, zoals armoede en klimaatverandering.', 'Dat is een begrijpelijk argument.', 'Maar ruimteonderzoek heeft ons ook veel opgeleverd: denk aan weersatellieten, gps en betere zonnepanelen.'],
      ['Daarom vind ik dat we moeten blijven ontdekken.', 'Wie weet welke uitvindingen een nieuwe reis naar de maan ons zal brengen.']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin in alinea 1 waarin de schrijver zijn standpunt geeft.',
        ok: [[0, 4]], al: 0,
        hint: 'Zoek in alinea 1 de zin met "Ik denk".',
        uitleg: '"Ik denk dat het juist een heel goed plan is." Dat is het standpunt van de schrijver.' },
      { vh: 'structuur', vorm: 'mc', v: 'Hoe heet zo\'n tekst, waarin iemand met argumenten probeert de lezer te overtuigen?',
        o: [{ t: 'Een betoog', ok: 1 }, { t: 'Een verhaal', f: 'eigen' }, { t: 'Een instructie', f: 'eigen' }, { t: 'Een nieuwsbericht', f: 'kritisch' }],
        hint: 'De schrijver geeft een standpunt en argumenten.',
        uitleg: 'Een tekst met een standpunt en argumenten om de lezer te overtuigen, is een betoog.' },
      { vh: 'kritisch', vorm: 'schema', v: 'Zet de onderdelen van het betoog in het schema.',
        vakken: ['Standpunt', 'Argument 1', 'Argument 2', 'Tegenargument'],
        items: ['We moeten terug naar de maan', 'Op de maan zit water voor drinkwater en brandstof', 'De maan is een goede oefenplek voor Mars', 'Het geld kan beter naar problemen op aarde'],
        hint: 'Gebruik "Ten eerste", "Ten tweede" en "Tegenstanders zeggen".',
        uitleg: 'Het standpunt staat in alinea 1, de argumenten na "Ten eerste" en "Ten tweede", en het tegenargument in alinea 4.' },
      { vh: 'signaal', vorm: 'mc', v: 'Hoe reageert de schrijver in alinea 4 op het tegenargument?',
        o: [{ t: 'Hij noemt het begrijpelijk, maar zegt dat ruimteonderzoek ook veel heeft opgeleverd.', ok: 1 }, { t: 'Hij geeft de tegenstanders helemaal gelijk.', f: 'omgekeerd' }, { t: 'Hij noemt het tegenargument dom.', f: 'eigen' }, { t: 'Hij gaat er niet op in.', f: 'eigen' }],
        bw: [3, 3], hint: 'Let op het woord "Maar" in alinea 4.',
        uitleg: 'De schrijver vindt het argument begrijpelijk. Met "Maar" zet hij er iets tegenover: ruimteonderzoek gaf ons weersatellieten, gps en betere zonnepanelen.' },
      { vh: 'woord', vorm: 'klik', doel: 'woord', v: 'In alinea 2 wordt de maan vergeleken met een plek op aarde. Klik op dat woord.',
        ok: [[1, 3, 'tankstation']], al: 1,
        hint: 'Waar haal je op aarde brandstof?',
        uitleg: 'De maan wordt een "tankstation in de ruimte", omdat raketten er brandstof zouden kunnen halen.' },
      { vh: 'infereren', vorm: 'wn', v: 'De schrijver weet zeker dat er water op de maan is.', ok: 'niet', bw: [1, 1],
        hint: 'Let op het woord "waarschijnlijk" in alinea 2.',
        uitleg: 'Er staat "waarschijnlijk bevroren water". De schrijver weet het dus niet zeker.' }
    ] },

  // ---------- Dieren in de winter ----------
  { id: 'n6-dw-1', thema: 'winter', niv: 6, nr: 1, titel: 'Bevroren, en toch levend',
    al: [
      ['In de bossen van Canada en het noorden van de Verenigde Staten leeft een bijzonder kikkertje: de boskikker.', 'Hij is ongeveer zo groot als een duim en heeft een bruine kleur met een donker masker rond zijn ogen.', 'Maar zijn bijzonderste eigenschap zie je pas in de winter.', 'Hij leeft op de bosbodem en eet insecten en spinnen.'],
      ['Als het gaat vriezen, kruipt de boskikker onder een laag dode bladeren.', 'Daar bevriest hij langzaam.', 'Tot ongeveer twee derde van het water in zijn lichaam verandert in ijs.', 'Zijn hart stopt met kloppen en hij ademt niet meer.', 'Als je hem zou vinden, zou je denken dat hij dood is.'],
      ['Toch overleeft hij.', 'Het geheim zit in suiker.', 'Zodra de kikker voelt dat er ijs op zijn huid komt, maakt zijn lever grote hoeveelheden suiker aan.', 'Die suiker gaat naar de cellen van zijn lichaam en werkt als een soort antivries.', 'Daardoor vormt het ijs zich vooral buiten de cellen, zodat die niet kapot gaan.'],
      ['In het voorjaar, als het warmer wordt, ontdooit de boskikker van binnen naar buiten.', 'Binnen een paar uur klopt zijn hart weer.', 'Na een dag hupt hij alweer rond om een partner te zoeken.', 'Het lijkt bijna een wonder.'],
      ['Wetenschappers bestuderen de boskikker om te leren hoe je organen langer goed kunt bewaren.', 'Misschien helpt dit kikkertje ooit bij het redden van mensenlevens.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "antivries" in alinea 3?',
        o: [{ t: 'Een stof die ervoor zorgt dat iets niet of minder snel bevriest', ok: 1 }, { t: 'Een medicijn tegen verkoudheid', f: 'eigen' }, { t: 'Een soort suiker in snoep', f: 'letterlijk' }, { t: 'Een warme laag bladeren', f: 'verkeerdeplek' }],
        bw: [2, 3], hint: 'Het woorddeel anti- betekent "tegen". Waartegen werkt de suiker?',
        uitleg: 'Antivries is een stof tegen bevriezen. De suiker zorgt ervoor dat de cellen niet bevriezen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wat het gevolg is van de suiker in de cellen.',
        ok: [[2, 4]], al: 2,
        hint: 'Zoek in alinea 3 het woord "Daardoor".',
        uitleg: 'Daardoor vormt het ijs zich vooral buiten de cellen, zodat die niet kapot gaan.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een bevroren boskikker ademt nog heel langzaam.', ok: 'niet', bw: [1, 3],
        hint: 'Lees alinea 2 goed. Wat gebeurt er met zijn hart en zijn adem?',
        uitleg: 'Er staat: "Zijn hart stopt met kloppen en hij ademt niet meer."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "zodat die niet kapot gaan". Klik op het woord waar "die" naar verwijst.',
        ok: [[2, 4, 'cellen']], al: 2,
        hint: 'Wat moet heel blijven? Kijk in dezelfde zin.',
        uitleg: 'Het ijs vormt zich buiten de cellen, zodat die cellen niet kapot gaan.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom willen wetenschappers weten hoe de boskikker dit doet?',
        o: [{ t: 'Zo leren ze misschien hoe je organen voor een transplantatie langer kunt bewaren.', ok: 1 }, { t: 'Ze willen kikkers in de vriezer bewaren.', f: 'letterlijk' }, { t: 'Ze willen zorgen dat kikkers geen winterslaap meer houden.', f: 'eigen' }, { t: 'Ze willen nieuwe snoepjes maken.', f: 'eigen' }],
        bw: [4, 0], hint: 'Lees de laatste alinea. Wat zou je met organen willen?',
        uitleg: 'Als organen langer goed blijven, kunnen ze vaker gebruikt worden om zieke mensen te helpen. Dat is waarom wetenschappers de boskikker bestuderen.' },
      { vh: 'structuur', vorm: 'mc', v: 'Welke titel past het best bij alinea 3?',
        o: [{ t: 'Het geheim van de suiker', ok: 1 }, { t: 'Een kikker met een masker', f: 'verkeerdeplek' }, { t: 'Wakker worden in het voorjaar', f: 'verkeerdeplek' }, { t: 'Onderzoek naar organen', f: 'verkeerdeplek' }],
        hint: 'Lees de tweede zin van alinea 3.',
        uitleg: 'Alinea 3 legt uit hoe suiker de kikker helpt te overleven: "Het geheim zit in suiker."' }
    ] },

  { id: 'n6-dw-2', thema: 'winter', niv: 6, nr: 2, titel: 'Waarom eenden geen koude voeten krijgen',
    al: [
      ['Het vriest al dagen, en op de vijver in het park staan eenden gewoon op het ijs.', 'Wie zelf op blote voeten over ijs loopt, heeft binnen een minuut pijn van de kou.', 'Hoe kan het dat eenden daar geen last van hebben?'],
      ['Het antwoord zit in hun bloedvaten.', 'In de poten van een eend lopen de bloedvaten van en naar het lichaam vlak naast elkaar.', 'Warm bloed dat van het lichaam naar de voeten stroomt, geeft onderweg zijn warmte af aan het koude bloed dat terugstroomt.', 'Dat heet het tegenstroomprincipe.', "Biologen hebben dit uitgebreid onderzocht met speciale warmtecamera\'s."],
      ['Daardoor komt er maar weinig warmte in de voeten zelf.', 'Die blijven koud, net boven het vriespunt.', 'Dat klinkt vervelend, maar het is juist slim.', 'Koude voeten verliezen namelijk veel minder warmte aan het ijs dan warme voeten.', 'Zo blijft de warmte in het lichaam, waar de eend haar het hardst nodig heeft.'],
      ['Eenden hebben nog een trucje.', 'Soms zie je ze op één poot staan, met de andere poot weggestopt tussen hun veren.', 'Of ze gaan liggen en dekken hun poten helemaal toe.', 'Zo verliezen ze nog minder lichaamswarmte.'],
      ['Het tegenstroomprincipe komt niet alleen bij eenden voor.', 'Ook pinguïns en dolfijnen gebruiken het.', 'En ingenieurs hebben het afgekeken: in sommige ventilatiesystemen van huizen wordt koude buitenlucht op dezelfde manier verwarmd door warme lucht die naar buiten gaat.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke vraag staat centraal in deze tekst?',
        o: [{ t: 'Hoe kan een eend op ijs staan zonder last te hebben van de kou?', ok: 1 }, { t: 'Waarom vriest een vijver dicht?', f: 'eigen' }, { t: 'Hoe werkt de ventilatie in een huis?', f: 'deel' }, { t: 'Waarom staan eenden op één poot?', f: 'deel' }],
        hint: 'Lees de laatste zin van alinea 1.',
        uitleg: 'Alinea 1 eindigt met de vraag hoe eenden geen last hebben van de kou. De rest van de tekst geeft het antwoord.' },
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt hoe het tegenstroomprincipe werkt.',
        ok: [[1, 2]], al: 1,
        hint: 'De naam staat in de laatste zin van alinea 2. De uitleg staat ervoor.',
        uitleg: 'Warm bloed op weg naar de voeten geeft zijn warmte af aan het koude bloed dat terugstroomt. Dat is het tegenstroomprincipe.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 3 staat: "Dat klinkt vervelend, maar het is juist slim." Wat doet de zin daarna?',
        o: [{ t: 'Hij legt uit waarom het slim is.', ok: 1 }, { t: 'Hij geeft een voorbeeld van een ander dier.', f: 'verkeerdeplek' }, { t: 'Hij zegt waarom het vervelend is.', f: 'omgekeerd' }, { t: 'Hij vat de tekst samen.', f: 'structuur' }],
        bw: [2, 3], hint: 'In die zin staat het woord "namelijk". Wat volgt er na "namelijk"?',
        uitleg: '"Namelijk" kondigt een uitleg of reden aan. De zin legt uit waarom koude voeten slim zijn: ze verliezen minder warmte.' },
      { vh: 'infereren', vorm: 'wn', v: 'Als de voeten van een eend warm waren, zou de eend meer warmte verliezen.', ok: 'waar', bw: [2, 3],
        hint: 'Wat verliest meer warmte aan het ijs: warme of koude voeten?',
        uitleg: 'Warme voeten verliezen veel meer warmte aan het ijs. De eend zou dan meer warmte kwijtraken.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "waar de eend haar het hardst nodig heeft". Klik op het woord waar "haar" naar verwijst.',
        ok: [[2, 4, 'warmte']], al: 2,
        hint: 'Wat blijft er in het lichaam?',
        uitleg: 'De warmte blijft in het lichaam. Die warmte heeft de eend daar het hardst nodig.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Waarom noemt de schrijver aan het eind ventilatiesystemen in huizen?',
        o: [{ t: 'Om te laten zien dat mensen het idee uit de natuur gebruiken', ok: 1 }, { t: 'Om reclame te maken voor ventilatiesystemen', f: 'kritisch' }, { t: 'Om uit te leggen waarom eenden in huizen wonen', f: 'eigen' }, { t: 'Om te zeggen dat pinguïns het beter doen', f: 'eigen' }],
        bw: [4, 2], hint: 'Let op "hebben het afgekeken". Van wie?',
        uitleg: 'Ingenieurs hebben het principe afgekeken van de natuur. De schrijver laat zien dat de natuur ons op ideeën brengt, niet om iets te verkopen.' }
    ] },

  { id: 'n6-dw-3', thema: 'winter', niv: 6, nr: 3, titel: 'Waar blijven de insecten in de winter?',
    al: [
      ['In de zomer zoemt en kriebelt het overal, maar in de winter lijken insecten verdwenen.', 'Waar zijn ze gebleven?', 'Wij stelden de vragen die je misschien zelf ook hebt.', 'Want verdwenen zijn ze niet: ze zitten alleen goed verstopt.'],
      ['Gaan alle insecten in de winter dood?', 'Nee, maar veel volwassen insecten wel.', 'Ze hebben dan al eitjes gelegd, of hun jongen zitten als larve of pop verstopt in de grond, in hout of in plantenstengels.', 'In het voorjaar komt daar een nieuwe generatie uit.', 'Veel vlinders brengen bijvoorbeeld de hele winter door als pop.'],
      ['Overwinteren er ook volwassen insecten?', 'Jazeker.', 'Lieveheersbeestjes zoeken in de herfst samen een beschutte plek, bijvoorbeeld in een kier van een kozijn of onder schors.', 'Soms zitten er tientallen dicht op elkaar.', 'De citroenvlinder overwintert zelfs gewoon tussen de bladeren van een struik.', 'Zijn lichaam maakt stoffen aan die voorkomen dat hij bevriest.'],
      ['Waarom zie je soms in de winter een mug in huis?', 'Sommige muggen, vooral vrouwtjes, overwinteren in kelders, schuren en zolders.', 'Als het in huis warm is, worden ze soms te vroeg wakker.', 'Ze vliegen dan rond, op zoek naar een warm plekje of naar bloed.'],
      ['Wat kun jij doen?', 'Ruim in de herfst niet alle bladeren en dode stengels op.', 'Juist daar zitten veel insecten verstopt.', 'Een rommelig hoekje in de tuin is in de winter een waar insectenhotel.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?',
        o: [{ t: 'Als vragen met antwoorden', ok: 1 }, { t: 'Als een verhaal met een hoofdpersoon', f: 'eigen' }, { t: 'Als een betoog met argumenten', f: 'kritisch' }, { t: 'Als een stappenplan', f: 'eigen' }],
        hint: 'Kijk naar de eerste zin van alinea 2, 3, 4 en 5.',
        uitleg: 'Elke alinea begint met een vraag, en daarna volgt het antwoord. Het is een tekst met vragen en antwoorden.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Alle insecten gaan in de winter dood.', ok: 'niet', bw: [1, 1],
        hint: 'Lees het antwoord op de eerste vraag.',
        uitleg: 'Er staat: "Nee, maar veel volwassen insecten wel." Lang niet alle insecten gaan dood, en er zijn soorten die als volwassen dier overwinteren.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "In het voorjaar komt daar een nieuwe generatie uit." Klik op het woord dat zegt waaruit die generatie vooral komt.',
        ok: [[1, 2, 'eitjes'], [1, 2, 'larve'], [1, 2, 'pop']], al: 1,
        hint: 'Wat hebben de volwassen insecten achtergelaten?',
        uitleg: '"Daar" slaat op de eitjes, larven en poppen. Daaruit komen in het voorjaar nieuwe insecten.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zie je in de winter soms een mug in huis?',
        o: [{ t: 'Door de warmte in huis wordt hij te vroeg wakker.', ok: 1 }, { t: 'Muggen houden van kou.', f: 'omgekeerd' }, { t: 'Muggen leggen in de winter eitjes in huis.', f: 'eigen' }, { t: 'De mug is uit de struik gevlogen.', f: 'verkeerdeplek' }],
        bw: [3, 2], hint: 'Lees het antwoord in alinea 4.',
        uitleg: 'Muggen overwinteren in schuren en kelders. In een warm huis worden ze soms te vroeg wakker.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin waarin de schrijver de lezer een advies geeft.',
        ok: [[4, 1]], al: 4,
        hint: 'Zoek in de laatste alinea een zin die zegt wat jij moet doen.',
        uitleg: '"Ruim in de herfst niet alle bladeren en dode stengels op." Dat is een advies aan de lezer.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "beschutte plek" in alinea 3?',
        o: [{ t: 'Een plek waar je beschermd bent tegen wind en kou', ok: 1 }, { t: 'Een plek in de volle zon', f: 'eigen' }, { t: 'Een plek waar veel insecten eten vinden', f: 'eigen' }, { t: 'Een plek in het water', f: 'eigen' }],
        bw: [2, 2], hint: 'Denk aan een kier in een kozijn of onder schors. Waarom kiezen ze zo\'n plek?',
        uitleg: 'Een beschutte plek beschermt je tegen wind, regen en kou. Zo\'n plek zoeken lieveheersbeestjes om de winter door te komen.' }
    ] },

  // ---------- Slimme uitvindingen ----------
  { id: 'n6-uit-1', thema: 'uitvinding', niv: 6, nr: 1, titel: 'Het eerste bericht: "LO"',
    al: [
      ['Op 29 oktober 1969 probeerde een student aan een universiteit in Los Angeles een bericht te sturen naar een computer honderden kilometers verderop.', 'Hij wilde het woord "LOGIN" typen.', 'Na de letters L en O liep de computer aan de andere kant vast.', 'Zo werd "LO" het allereerste bericht dat via het netwerk ging dat later zou uitgroeien tot het internet.'],
      ['Dat netwerk heette ARPANET.', 'Het verbond in het begin maar vier computers in de Verenigde Staten.', 'Het slimme idee was dat berichten in kleine stukjes werden verstuurd, die elk hun eigen weg konden zoeken.', 'Als één verbinding kapotging, vonden de stukjes gewoon een andere route.'],
      ['Steeds meer netwerken werden aan elkaar gekoppeld.', 'In 1988 kreeg Amsterdam als een van de eerste plekken in Europa een verbinding met het Amerikaanse netwerk.', 'Toch gebruikten toen vooral wetenschappers het internet.', 'Voor gewone mensen was het nog veel te ingewikkeld.', 'Je had er veel speciale kennis voor nodig.'],
      ['Dat veranderde door de Britse onderzoeker Tim Berners-Lee.', 'Hij werkte in Zwitserland en bedacht in 1989 het world wide web: pagina\'s met links waarop je kunt klikken om naar een andere pagina te gaan.', 'In 1991 ging de eerste website online.', 'Berners-Lee besloot zijn uitvinding gratis weg te geven, zodat iedereen ermee kon werken.'],
      ['Tegenwoordig gebruiken miljarden mensen het internet elke dag.', 'En dat allemaal begonnen met twee letters.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Zet de gebeurtenissen in de goede volgorde.',
        vakken: ['1969', '1988', '1989', '1991'],
        items: ['Het eerste bericht via ARPANET', 'Amsterdam krijgt verbinding', 'Het idee voor het world wide web', 'De eerste website gaat online'],
        hint: 'Zoek de jaartallen in de tekst.',
        uitleg: 'In 1969 ging het eerste bericht, in 1988 kreeg Amsterdam verbinding, in 1989 bedacht Berners-Lee het web en in 1991 kwam de eerste website.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom was het eerste bericht "LO" en niet "LOGIN"?',
        o: [{ t: 'De computer aan de andere kant liep vast na twee letters.', ok: 1 }, { t: 'De student kon niet goed typen.', f: 'eigen' }, { t: 'LO was een geheime code.', f: 'eigen' }, { t: 'Er pasten maar twee letters in een bericht.', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees de derde zin van alinea 1.',
        uitleg: 'Na de L en de O liep de computer vast. Daardoor kwamen alleen die twee letters aan.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wat er gebeurde als één verbinding kapotging.',
        ok: [[1, 3]], al: 1,
        hint: 'Zoek in alinea 2 de zin die begint met "Als".',
        uitleg: 'Als één verbinding kapotging, vonden de stukjes een andere route. Daardoor bleef het netwerk werken.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "uitgroeien tot" in alinea 1?',
        o: [{ t: 'Langzaam veranderen in iets groters', ok: 1 }, { t: 'Kapotgaan', f: 'eigen' }, { t: 'Kleiner worden', f: 'omgekeerd' }, { t: 'Uitgevonden worden', f: 'eigen' }],
        bw: [0, 3], hint: 'Het netwerk begon met vier computers. Wat werd het later?',
        uitleg: 'Het kleine netwerk werd langzaam steeds groter, tot het internet. Dat is uitgroeien tot iets.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Alinea 4 begint met "Dat veranderde". Wat veranderde er? Klik op het woord in alinea 3 dat het zegt.',
        ok: [[2, 3, 'ingewikkeld']], al: 2,
        hint: 'Wat was het probleem voor gewone mensen?',
        uitleg: 'Het internet was voor gewone mensen te ingewikkeld. Dat veranderde door het world wide web.' },
      { vh: 'kritisch', vorm: 'wn', v: 'De schrijver vindt het belangrijk dat Berners-Lee zijn uitvinding gratis weggaf.', ok: 'staat', bw: [3, 3],
        hint: 'Staat er wat de schrijver ervan vindt, of alleen wat Berners-Lee deed?',
        uitleg: 'De tekst vertelt alleen dat Berners-Lee het gratis weggaf en waarom. Wat de schrijver daarvan vindt, staat er niet.' }
    ] },

  { id: 'n6-uit-2', thema: 'uitvinding', niv: 6, nr: 2, titel: 'Vijf keer sterker dan staal',
    al: [
      ['In 1965 werkte de Amerikaanse scheikundige Stephanie Kwolek al bijna twintig jaar als onderzoeker bij een groot chemiebedrijf.', 'Ze zocht naar een nieuwe, lichte vezel om autobanden sterker te maken.', 'Op een dag maakte ze een vloeistof die er heel anders uitzag dan normaal: troebel en dun, in plaats van helder en stroperig.'],
      ['De meeste onderzoekers zouden zo\'n mislukt mengsel weggooien.', 'Ook de collega die de vloeistof tot draden moest spinnen, wilde eerst niet.', 'Hij was bang dat zijn machine verstopt zou raken.', 'Maar Kwolek bleef aandringen, en uiteindelijk gaf hij toe.', 'Dat bleek een gouden beslissing.'],
      ['Het resultaat verraste iedereen.', 'De nieuwe vezel was bij hetzelfde gewicht ongeveer vijf keer zo sterk als staal.', 'Bovendien was hij licht, buigzaam en kon hij tegen hitte.', 'De vezel kreeg de naam kevlar.', 'Vanaf het begin van de jaren zeventig werd hij op grote schaal gemaakt.'],
      ['Tegenwoordig zit kevlar in kogelwerende vesten van de politie, in helmen, in brandweerkleding en in handschoenen waarmee je niet in je vingers kunt snijden.', 'Ook in kano\'s, tennisrackets en kabels onder de zee wordt het gebruikt.', 'Een vest van kevlar is bovendien zo licht dat je het onder je kleren kunt dragen.'],
      ['Kwolek zei later dat ze bijna niet had doorgezet.', 'Volgens haar is nieuwsgierigheid het belangrijkste wat een onderzoeker nodig heeft.', 'Dankzij haar doorzettingsvermogen zijn er duizenden mensenlevens gered.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'mc', v: 'Waarvoor zocht Kwolek eigenlijk een nieuwe vezel?',
        o: [{ t: 'Om autobanden sterker te maken', ok: 1 }, { t: 'Om kogelwerende vesten te maken', f: 'verkeerdeplek' }, { t: 'Om tennisrackets lichter te maken', f: 'verkeerdeplek' }, { t: 'Om kabels onder de zee te leggen', f: 'verkeerdeplek' }],
        bw: [0, 1], hint: 'Lees de tweede zin van alinea 1.',
        uitleg: 'Ze zocht een lichte vezel voor sterkere autobanden. De vesten en rackets kwamen pas later.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 3], woord: 'Maar',
        o: [{ t: 'Maar', ok: 1 }, { t: 'Dus', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Daarom', f: 'signaal' }],
        hint: 'De collega wilde niet. Wat deed Kwolek daartegenover?',
        uitleg: 'De collega wilde eerst niet, maar Kwolek bleef aandringen. Bij zo\'n tegenstelling past "Maar".' },
      { vh: 'woord', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 1 op het woord dat zegt hoe de vloeistof er normaal uitziet: dik en traag stromend.',
        ok: [[0, 2, 'stroperig']], al: 0,
        hint: 'Denk aan siroop. Welk woord lijkt daarop?',
        uitleg: 'Stroperig betekent dik en traag stromend, zoals stroop. Zo zag de vloeistof er normaal uit.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat had er kunnen gebeuren als Kwolek níét had aangedrongen?',
        o: [{ t: 'Dan was kevlar misschien nooit uitgevonden.', ok: 1 }, { t: 'Dan was de machine kapotgegaan.', f: 'eigen' }, { t: 'Dan waren autobanden zwakker geworden.', f: 'eigen' }, { t: 'Dan had haar collega het zelf uitgevonden.', f: 'eigen' }],
        bw: [4, 0], hint: 'Wat zou er met het "mislukte" mengsel zijn gebeurd?',
        uitleg: 'Zonder haar aandringen was het mengsel waarschijnlijk weggegooid. Dan was kevlar misschien nooit ontdekt.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Welke zin in de laatste alinea is een oordeel van de schrijver zelf?',
        ok: [[4, 2]], al: 4,
        hint: 'Twee zinnen zeggen wat Kwolek vond. Welke zin niet?',
        uitleg: 'De eerste twee zinnen vertellen wat Kwolek zei en vond. "Dankzij haar doorzettingsvermogen..." is wat de schrijver zelf concludeert.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "uiteindelijk gaf hij toe". Klik op het woord waar "hij" naar verwijst.',
        ok: [[1, 1, 'collega']], al: 1,
        hint: 'Wie wilde de vloeistof eerst niet spinnen?',
        uitleg: 'De collega wilde eerst niet. Uiteindelijk gaf die collega toe.' }
    ] },

  { id: 'n6-uit-3', thema: 'uitvinding', niv: 6, nr: 3, titel: 'Plastic: te handig om weg te gooien',
    al: [
      ['In 1907 vond de Belgisch-Amerikaanse scheikundige Leo Baekeland bakeliet uit, een van de eerste kunststoffen.', 'Het werd gebruikt voor telefoons, radio\'s en lichtschakelaars.', 'Daarna volgden steeds meer soorten plastic.', 'Vandaag kun je je bijna geen dag voorstellen zonder.'],
      ['Plastic is ook echt een geweldige uitvinding.', 'Het is licht, sterk, goedkoop en waterdicht.', 'In ziekenhuizen zorgen plastic spuiten en slangetjes ervoor dat alles schoon en veilig blijft.', 'En omdat plastic verpakkingen zo licht zijn, kost het vervoer minder brandstof.', 'Ook veel speelgoed is van plastic gemaakt.'],
      ['Toch vind ik dat we veel te makkelijk met plastic omgaan.', 'Veel plastic gebruiken we maar een paar minuten, zoals een rietje of een zakje.', 'Daarna belandt het bij het afval, of erger: in de natuur.', 'Plastic vergaat niet, maar valt in steeds kleinere stukjes uiteen.', 'Het kan honderden jaren duren voordat het helemaal verdwenen is.', 'Vogels en vissen zien de stukjes aan voor voedsel.'],
      ['Er gebeurt gelukkig al iets.', 'Sinds 2021 zit er in Nederland ook statiegeld op kleine flesjes, en sinds eind 2022 op blikjes.', 'Daardoor slingeren er minder flesjes en blikjes langs de weg.', 'Een leeg flesje is dan ineens iets waard.'],
      ['Maar het kan nog beter.', 'Neem je eigen drinkfles en boodschappentas mee en kies vaker voor dingen zonder verpakking.', 'Plastic is te handig om af te schaffen, maar ook te waardevol om na één keer weg te gooien.']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'mc', v: 'Wat is het standpunt van de schrijver?',
        o: [{ t: 'We moeten zuiniger omgaan met plastic en het niet na één keer weggooien.', ok: 1 }, { t: 'Plastic moet helemaal verboden worden.', f: 'kritisch' }, { t: 'Plastic is alleen maar slecht.', f: 'kritisch' }, { t: 'Statiegeld is niet nodig.', f: 'omgekeerd' }],
        hint: 'Lees de eerste zin van alinea 3 en de laatste zin van de tekst.',
        uitleg: 'De schrijver vindt plastic handig, maar vindt dat we er te makkelijk mee omgaan. Hij wil geen verbod, maar zuiniger gebruik.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waarom begint alinea 2 met de voordelen van plastic, terwijl de schrijver kritisch is?',
        o: [{ t: 'Zo laat hij zien dat hij eerlijk naar beide kanten kijkt.', ok: 1 }, { t: 'Omdat hij eigenlijk vóór meer plastic is.', f: 'omgekeerd' }, { t: 'Omdat de tekst een reclame is.', f: 'kritisch' }, { t: 'Omdat de voordelen niet belangrijk zijn.', f: 'eigen' }],
        hint: 'Wat maakt een betoog geloofwaardiger: alleen nadelen noemen, of ook de voordelen?',
        uitleg: 'Door ook de voordelen te noemen, laat de schrijver zien dat hij niet eenzijdig is. Daardoor wordt zijn betoog sterker.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Met welk woord gaat de schrijver in alinea 3 over naar zijn kritiek? Klik erop.',
        ok: [[2, 0, 'toch']], al: 2,
        hint: 'Kijk naar het eerste woord van alinea 3.',
        uitleg: '"Toch" laat zien dat er nu iets tegenover de voordelen komt: de kritiek van de schrijver.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Plastic verdwijnt na een paar jaar vanzelf uit de natuur.', ok: 'niet', bw: [2, 4],
        hint: 'Hoe lang duurt het volgens alinea 3?',
        uitleg: 'Er staat dat het honderden jaren kan duren. Plastic vergaat niet, maar valt in steeds kleinere stukjes uiteen.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin in alinea 4 die een gevolg van het statiegeld noemt.',
        ok: [[3, 2]], al: 3,
        hint: 'Zoek in alinea 4 het woord "Daardoor".',
        uitleg: 'Daardoor slingeren er minder flesjes en blikjes langs de weg. Dat is het gevolg van statiegeld.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "slingeren" in alinea 4?',
        o: [{ t: 'Rommelig ergens liggen', ok: 1 }, { t: 'Heen en weer zwaaien', f: 'letterlijk' }, { t: 'Gerecycled worden', f: 'eigen' }, { t: 'Verkocht worden', f: 'eigen' }],
        bw: [3, 2], hint: 'Het gaat over flesjes en blikjes langs de weg.',
        uitleg: 'Als iets ergens slingert, ligt het er rommelig en hoort het er niet. Zo liggen flesjes en blikjes soms langs de weg.' }
    ] }
);

// ===================== Niveau 6 (groep 8), deel 3 =====================
BL_THEMAS.push({ id: 'media', naam: 'Kritisch kijken', ic: '📱', zin: 'Is het echt waar, of is het reclame?' });

BL_TEKSTEN.push(
  // ---------- Sport en bewegen ----------
  { id: 'n6-sport-1', thema: 'sport', niv: 6, nr: 1, titel: 'Twee uur gym is niet genoeg',
    al: [
      ['Sinds augustus 2023 is het in Nederland wettelijk geregeld: basisscholen moeten de groepen 3 tot en met 8 minstens twee lesuren bewegingsonderwijs per week geven.', 'Daarvoor was dat niet verplicht, en kregen sommige kinderen maar één uur gym per week.', 'Dat is dus een flinke verbetering.', 'Toch vind ik dat het nog steeds te weinig is.'],
      ['Mijn eerste argument is dat veel kinderen buiten school te weinig bewegen.', 'Ze worden met de auto naar school gebracht en zitten daarna lang achter een scherm.', 'Deskundigen adviseren elke dag minstens een uur te bewegen.', 'Twee uur gym per week is daarvan maar een klein deel.'],
      ['Mijn tweede argument is dat bewegen ook goed is voor het leren.', 'Na de gymles kunnen veel kinderen zich beter concentreren.', 'Bewegen is dus geen verloren tijd, maar helpt juist bij rekenen en lezen.', 'Ook voelen kinderen zich vaak vrolijker als ze genoeg bewegen.'],
      ['Tegenstanders zeggen dat er al zo veel in het lesrooster moet, en dat er geen ruimte is voor nog een uur gym.', 'Dat begrijp ik.', 'Maar bewegen hoeft niet altijd in de gymzaal.', 'Een korte beweegpauze in de klas, of een les buiten op het schoolplein, kost bijna geen extra tijd.'],
      ['Ik pleit daarom voor drie uur bewegen per week, waarvan minstens één uur buiten.', 'Kinderen die fit zijn, leren beter en voelen zich prettiger.', 'Daar heeft iedereen voordeel van.']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin in alinea 1 waarin het standpunt van de schrijver staat.',
        ok: [[0, 3]], al: 0,
        hint: 'Zoek in alinea 1 de zin met "ik vind".',
        uitleg: '"Toch vind ik dat het nog steeds te weinig is." Dat is het standpunt: twee uur gym is te weinig.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 1 eindigt met een zin die begint met "Toch". Wat laat dat zien?',
        o: [{ t: 'Ondanks de verbetering vindt de schrijver het nog te weinig.', ok: 1 }, { t: 'De schrijver is blij met de nieuwe wet.', f: 'omgekeerd' }, { t: 'Er komt een voorbeeld van een gymles.', f: 'signaal' }, { t: 'De schrijver vat de tekst samen.', f: 'structuur' }],
        bw: [0, 2], hint: 'De zin ervoor noemt het een flinke verbetering. Wat zegt de schrijver daarna?',
        uitleg: 'Eerst noemt de schrijver de wet een verbetering. "Toch" laat zien dat hij het ondanks die verbetering te weinig vindt.' },
      { vh: 'infereren', vorm: 'wn', v: 'Vóór augustus 2023 kreeg niet elk kind twee uur gym per week.', ok: 'waar', bw: [0, 1],
        hint: 'Lees de tweede zin van alinea 1.',
        uitleg: 'Daarvoor was het niet verplicht, en sommige kinderen kregen maar één uur gym per week.' },
      { vh: 'kritisch', vorm: 'schema', v: 'Zet de onderdelen van het betoog in het schema.',
        vakken: ['Feit', 'Argument 1', 'Argument 2', 'Tegenargument'],
        items: ['Scholen moeten minstens twee lesuren gym geven', 'Veel kinderen bewegen buiten school te weinig', 'Bewegen helpt bij het leren', 'Er is in het rooster geen ruimte voor meer gym'],
        hint: 'Het feit staat in de eerste zin. De argumenten beginnen met "Mijn eerste argument" en "Mijn tweede argument".',
        uitleg: 'De wet is een feit. Daarna volgen twee argumenten van de schrijver, en in alinea 4 het tegenargument van tegenstanders.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Hoe reageert de schrijver op het tegenargument?',
        o: [{ t: 'Hij zegt dat bewegen ook in de klas of op het plein kan, zonder veel extra tijd.', ok: 1 }, { t: 'Hij zegt dat de tegenstanders gelijk hebben.', f: 'omgekeerd' }, { t: 'Hij zegt dat rekenen en lezen minder belangrijk zijn.', f: 'eigen' }, { t: 'Hij zegt dat er een nieuwe gymzaal moet komen.', f: 'eigen' }],
        bw: [3, 3], hint: 'Lees wat er na "Maar" staat in alinea 4.',
        uitleg: 'De schrijver begrijpt het tegenargument, maar zegt dat bewegen niet altijd in de gymzaal hoeft. Een beweegpauze kost bijna geen tijd.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "Ik pleit voor" in alinea 5?',
        o: [{ t: 'Ik zeg dat ik vind dat iets moet gebeuren.', ok: 1 }, { t: 'Ik ben ergens tegen.', f: 'omgekeerd' }, { t: 'Ik vraag om hulp.', f: 'eigen' }, { t: 'Ik maak een grapje.', f: 'eigen' }],
        bw: [4, 0], hint: 'Wat wil de schrijver dat er gaat gebeuren?',
        uitleg: 'Als je ergens voor pleit, zeg je dat je vindt dat het moet gebeuren. De schrijver wil drie uur bewegen per week.' }
    ] },

  { id: 'n6-sport-2', thema: 'sport', niv: 6, nr: 2, titel: 'Winnen tegen elke prijs?',
    al: [
      ['Topsporters trainen jarenlang om de beste te worden.', 'Soms gaat het verschil tussen goud en zilver om een honderdste van een seconde.', 'Die druk is zo groot dat sommige sporters de regels overtreden.', 'Ze gebruiken doping.'],
      ['Doping zijn verboden middelen of methodes die je sterker of sneller maken, of waardoor je iets langer volhoudt.', 'Denk aan pillen of injecties die je spieren laten groeien, of middelen waardoor je bloed meer zuurstof kan vervoeren.', 'Sinds 1999 is er een wereldwijde organisatie die bepaalt welke middelen verboden zijn en die sporters controleert.', 'In Nederland doet de Dopingautoriteit dat werk.', 'Daarvoor moeten topsporters regelmatig urine of bloed afstaan voor een test.'],
      ['Waarom is doping verboden?', 'Ten eerste is het oneerlijk.', 'Wie doping gebruikt, wint niet door talent en training, maar door een middel dat anderen niet mogen gebruiken.', 'Ten tweede is het gevaarlijk.', 'Sommige middelen kunnen je hart of lever ernstig beschadigen.', 'Er zijn zelfs sporters aan overleden.'],
      ['Bekend is het verhaal van de Amerikaanse wielrenner Lance Armstrong.', 'Hij won zeven keer de Tour de France.', 'Later bleek dat hij doping had gebruikt.', 'In 2012 werden al zijn Tourzeges hem afgenomen.', 'Hij mag zich nooit meer winnaar van die Tours noemen.'],
      ['Controleurs kunnen sporters op elk moment testen, ook thuis.', 'Daarvoor moeten topsporters steeds doorgeven waar ze zijn.', 'Volgens sommige sporters is dat een grote inbreuk op hun privacy.', 'Anderen vinden het een kleine prijs voor eerlijke sport.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat doping is.',
        ok: [[1, 0]], al: 1,
        hint: 'Zoek de zin die begint met "Doping zijn".',
        uitleg: 'Doping zijn verboden middelen of methodes die je sterker of sneller maken, of waardoor je iets langer volhoudt.' },
      { vh: 'structuur', vorm: 'mc', v: 'Welke vraag beantwoordt alinea 3?',
        o: [{ t: 'Waarom is doping verboden?', ok: 1 }, { t: 'Wie controleert sporters?', f: 'verkeerdeplek' }, { t: 'Wat is doping?', f: 'verkeerdeplek' }, { t: 'Wie was Lance Armstrong?', f: 'verkeerdeplek' }],
        hint: 'Alinea 3 begint met een vraag.',
        uitleg: 'Alinea 3 begint met "Waarom is doping verboden?" en geeft daarna twee redenen.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 3 staat: "niet door talent en training, maar door een middel". Wat doet "niet ..., maar"?',
        o: [{ t: 'Het zet twee manieren van winnen tegenover elkaar.', ok: 1 }, { t: 'Het geeft een opsomming van middelen.', f: 'signaal' }, { t: 'Het geeft een tijdsvolgorde aan.', f: 'signaal' }, { t: 'Het geeft een voorbeeld van training.', f: 'signaal' }],
        bw: [2, 2], hint: 'Hoe hoor je te winnen, en hoe wint iemand met doping?',
        uitleg: 'Eerlijk winnen doe je door talent en training. Met doping win je door een middel. "Niet ..., maar" zet die twee tegenover elkaar.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "werden al zijn Tourzeges hem afgenomen". Klik op het woord waar "hem" naar verwijst.',
        ok: [[3, 0, 'armstrong'], [3, 0, 'lance']], al: 3,
        hint: 'Over welke wielrenner gaat alinea 4?',
        uitleg: '"Hem" is Lance Armstrong, de wielrenner over wie alinea 4 gaat.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Hoe beschrijft de schrijver de discussie over controles in alinea 5?',
        o: [{ t: 'Hij noemt beide kanten zonder zelf te kiezen.', ok: 1 }, { t: 'Hij vindt dat controles moeten stoppen.', f: 'kritisch' }, { t: 'Hij vindt dat sporters nog vaker gecontroleerd moeten worden.', f: 'kritisch' }, { t: 'Hij zegt dat alle sporters doping gebruiken.', f: 'eigen' }],
        bw: [4, 2], hint: 'Staat er in alinea 5 "ik vind"? Wat zeggen "sommige sporters" en "anderen"?',
        uitleg: 'De schrijver vertelt wat sommige sporters vinden en wat anderen vinden, maar geeft geen eigen mening.' },
      { vh: 'infereren', vorm: 'wn', v: 'Armstrong had zijn Tourzeges al verloren voordat hij stopte met wielrennen.', ok: 'staat', bw: [3, 3],
        hint: 'Staat er in de tekst wanneer Armstrong stopte met wielrennen?',
        uitleg: 'De tekst zegt alleen dat zijn zeges in 2012 werden afgenomen. Wanneer hij stopte, staat er niet. Je kunt dit dus niet uit de tekst halen.' }
    ] },

  { id: 'n6-sport-3', thema: 'sport', niv: 6, nr: 3, titel: 'Hoe de Paralympische Spelen begonnen',
    al: [
      ['Na de Tweede Wereldoorlog lagen in Engelse ziekenhuizen veel soldaten met een dwarslaesie.', 'Hun ruggenmerg was beschadigd, waardoor ze hun benen niet meer konden bewegen.', 'In die tijd dachten veel artsen dat deze mannen weinig toekomst meer hadden.'],
      ['De Duits-Britse arts Ludwig Guttmann dacht daar anders over.', 'In het ziekenhuis van Stoke Mandeville liet hij zijn patiënten sporten: boogschieten, basketbal in een rolstoel en tafeltennis.', 'Volgens Guttmann gaf sport hun niet alleen sterkere armen, maar ook weer zelfvertrouwen en plezier.', 'Hij vond dat iedereen recht had op een actief leven.'],
      ['Op 29 juli 1948, dezelfde dag waarop in Londen de Olympische Spelen begonnen, organiseerde hij een boogschietwedstrijd voor zestien patiënten in een rolstoel.', 'Dat was het begin van iets groots.', 'Elk jaar deden er meer sporters mee, ook uit andere landen.'],
      ['In 1960 werden in Rome de eerste Paralympische Spelen gehouden.', 'Er deden ongeveer vierhonderd sporters uit drieëntwintig landen mee.', 'Tegenwoordig vinden de Spelen plaats in dezelfde stad als de Olympische Spelen, kort daarna.', 'Duizenden sporters doen mee: blinde zwemmers, atleten met een prothese en rolstoeltennissers.', 'Er zijn wedstrijden in meer dan twintig sporten.'],
      ['Nederland wint op de Paralympische Spelen vaak veel medailles, bijvoorbeeld in het wielrennen, het zwemmen en het rolstoeltennis.', 'Voor veel jonge sporters met een beperking zijn deze kampioenen een groot voorbeeld.', 'Zij laten zien wat er allemaal mogelijk is.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Zet de gebeurtenissen in de goede volgorde.',
        vakken: ['Na de oorlog', '1948', '1960', 'Nu'],
        items: ['Guttmann laat patiënten sporten', 'Een boogschietwedstrijd voor zestien patiënten', 'De eerste Paralympische Spelen in Rome', 'Duizenden sporters, kort na de Olympische Spelen'],
        hint: 'Volg de jaartallen en de woorden "Tegenwoordig" en "Na de Tweede Wereldoorlog".',
        uitleg: 'Eerst liet Guttmann zijn patiënten sporten, in 1948 kwam de eerste wedstrijd, in 1960 de eerste Paralympische Spelen, en nu doen er duizenden sporters mee.' },
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een dwarslaesie is.',
        ok: [[0, 1]], al: 0,
        hint: 'Het woord staat in de eerste zin. De uitleg volgt direct daarna.',
        uitleg: 'Bij een dwarslaesie is het ruggenmerg beschadigd, waardoor iemand bijvoorbeeld zijn benen niet meer kan bewegen.' },
      { vh: 'signaal', vorm: 'mc', v: 'Alinea 2 begint met: "dacht daar anders over". Waar dacht Guttmann anders over?',
        o: [{ t: 'Over het idee dat de patiënten weinig toekomst hadden', ok: 1 }, { t: 'Over de Olympische Spelen', f: 'verkeerdeplek' }, { t: 'Over boogschieten', f: 'verkeerdeplek' }, { t: 'Over de Tweede Wereldoorlog', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees de laatste zin van alinea 1.',
        uitleg: 'Veel artsen dachten dat de mannen weinig toekomst hadden. Guttmann dacht daar anders over.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom koos Guttmann waarschijnlijk dezelfde dag als de opening van de Olympische Spelen?',
        o: [{ t: 'Om te laten zien dat sporters in een rolstoel ook echte sporters zijn', ok: 1 }, { t: 'Omdat er die dag geen andere sport was', f: 'eigen' }, { t: 'Omdat zijn patiënten naar de Olympische Spelen wilden', f: 'eigen' }, { t: 'Omdat het toevallig zo uitkwam', f: 'eigen' }],
        bw: [2, 0], hint: 'Wat vond Guttmann van sport voor zijn patiënten? Wat zegt het als je op dezelfde dag een wedstrijd houdt?',
        uitleg: 'Guttmann geloofde in zijn patiënten. Door dezelfde dag te kiezen, liet hij zien dat hun sport net zo goed telt. De tekst zegt dit niet letterlijk; je leidt het af.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'In alinea 2 staat wat Guttmann vond. Klik op die zin.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek de zin die begint met "Volgens Guttmann".',
        uitleg: '"Volgens Guttmann gaf sport hun niet alleen sterkere armen, maar ook weer zelfvertrouwen en plezier." Dat is wat Guttmann vond.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Aan de eerste Paralympische Spelen in Rome deden duizenden sporters mee.', ok: 'niet', bw: [3, 1],
        hint: 'Hoeveel sporters deden er in 1960 mee? Waar gaat "duizenden" over?',
        uitleg: 'In 1960 waren het ongeveer vierhonderd sporters. "Duizenden" gaat over de Spelen van tegenwoordig.' }
    ] },

  // ---------- Kritisch kijken ----------
  { id: 'n6-med-1', thema: 'media', niv: 6, nr: 1, titel: 'Is dit nieuws echt?',
    al: [
      ['"Scholen gaan volgend jaar twee maanden dicht vanwege de hitte!"', 'Stel dat je zo\'n bericht ziet in een groepsapp.', 'Je schrikt, of je wordt juist blij.', 'Misschien stuur je het meteen door naar je vrienden.', 'Maar is het eigenlijk wel waar?'],
      ['Op internet en in apps gaan veel berichten rond die niet kloppen.', 'Soms is dat een vergissing, maar soms maakt iemand expres een nepbericht.', 'Dat kan zijn om mensen bang te maken, om ze boos te maken of om geld te verdienen met veel klikken.', 'Sommige nepberichten lijken precies op echt nieuws, met een logo en een foto.'],
      ['Met een paar vragen kun je zelf controleren of een bericht te vertrouwen is.', 'Ten eerste: wie heeft het geschreven?', 'Een bekende nieuwsorganisatie controleert haar berichten meestal voordat ze iets publiceert.', 'Een onbekende website of een account zonder naam doet dat vaak niet.', 'Ten tweede: staat het nieuws ook op andere betrouwbare plekken?', 'Als zoiets groots echt waar is, berichten veel nieuwsmedia erover.', 'Ten derde: hoe oud is het bericht?', 'Soms wordt een oud bericht opnieuw gedeeld alsof het vandaag gebeurd is.', 'Op een betrouwbare website staat daarom meestal een datum bij het bericht.'],
      ['Let ook op je eigen gevoel.', 'Nepberichten zijn vaak zo geschreven dat je meteen schrikt, boos wordt of heel enthousiast bent.', 'Juist dan is het slim om even te wachten voordat je iets doorstuurt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waarom begint de tekst met een bericht over scholen die dichtgaan?',
        o: [{ t: 'Als voorbeeld van een bericht dat misschien niet klopt', ok: 1 }, { t: 'Omdat scholen echt dichtgaan door de hitte', f: 'letterlijk' }, { t: 'Om reclame te maken voor een app', f: 'eigen' }, { t: 'Omdat het over het klimaat gaat', f: 'eigen' }],
        hint: 'Lees de laatste zin van alinea 1.',
        uitleg: 'Het bericht is een voorbeeld. De tekst vraagt meteen: "Maar is het eigenlijk wel waar?" Zo begint het onderwerp: nepnieuws herkennen.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die drie redenen noemt waarom iemand een nepbericht maakt.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 de zin met "bang", "boos" en "geld".',
        uitleg: 'Iemand maakt een nepbericht om mensen bang of boos te maken, of om geld te verdienen met veel klikken.' },
      { vh: 'kritisch', vorm: 'schema', v: 'Zet de drie controlevragen uit de tekst in het schema.',
        vakken: ['Vraag 1', 'Vraag 2', 'Vraag 3'],
        items: ['Wie heeft het geschreven?', 'Staat het ook op andere betrouwbare plekken?', 'Hoe oud is het bericht?'],
        hint: 'Zoek "Ten eerste", "Ten tweede" en "Ten derde" in alinea 3.',
        uitleg: 'De drie vragen gaan over de schrijver, andere bronnen en de datum van het bericht.' },
      { vh: 'infereren', vorm: 'mc', v: 'Je ziet het bericht over de scholen alleen op één onbekende website. Wat is het verstandigst?',
        o: [{ t: 'Het niet doorsturen, want het staat nergens anders.', ok: 1 }, { t: 'Het meteen doorsturen naar al je vrienden.', f: 'omgekeerd' }, { t: 'Het geloven, want het staat op internet.', f: 'eigen' }, { t: 'Je school bellen om te vragen of je vrij bent.', f: 'eigen' }],
        bw: [2, 5], hint: 'Wat zegt de tweede controlevraag over groot nieuws?',
        uitleg: 'Als zoiets groots echt waar was, zouden veel nieuwsmedia erover berichten. Staat het alleen op één onbekende site, dan is het waarschijnlijk niet waar.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik in de laatste zin op het woord dat aangeeft dat wachten vooral dan belangrijk is.',
        ok: [[3, 2, 'juist']], al: 3,
        hint: 'Kijk naar het eerste woord van de laatste zin.',
        uitleg: '"Juist" benadrukt: op het moment dat je schrikt of boos wordt, is wachten extra belangrijk.' },
      { vh: 'verwijzen', vorm: 'wn', v: 'In alinea 3 slaat "dat" in "doet dat vaak niet" op het controleren van berichten.', ok: 'waar', bw: [2, 3],
        hint: 'Lees de zin ervoor. Wat doet een bekende nieuwsorganisatie meestal?',
        uitleg: 'Een bekende nieuwsorganisatie controleert berichten. Een onbekende website doet dat, controleren, vaak niet.' }
    ] },

  { id: 'n6-med-2', thema: 'media', niv: 6, nr: 2, titel: 'Is dit een tip of reclame?',
    al: [
      ['Lisa is twaalf en volgt een populaire influencer.', 'In een filmpje laat die enthousiast een nieuwe sportschoen zien.', '"Ik draag ze elke dag, ze zijn echt geweldig!", zegt ze.', 'Lisa wil ze meteen ook hebben.', 'Ze heeft er haar zakgeld al bijna voor bij elkaar gespaard.'],
      ['Wat Lisa niet meteen ziet: de influencer heeft de schoenen gratis gekregen van het merk, en is ook nog betaald om het filmpje te maken.', 'Het is dus geen eerlijke tip van een vriendin, maar reclame.', 'Het merk hoopt zo dat kinderen zoals Lisa de schoenen gaan kopen.'],
      ['In Nederland zijn daar afspraken over.', 'Een influencer die betaald wordt of iets gratis krijgt, moet dat duidelijk laten zien.', 'Dat kan bijvoorbeeld met #reclame of #adv in beeld of in de tekst.', 'Zo weet de kijker dat er geld of een cadeau achter zit.'],
      ['Toch gaat het vaak mis.', 'De melding staat soms heel klein onderaan, tussen tientallen andere hashtags.', 'En wie snel door filmpjes scrolt, ziet hem gemakkelijk over het hoofd.', 'Bij korte filmpjes staat de melding soms maar een paar seconden in beeld.'],
      ['Daarom is het slim om jezelf steeds dezelfde vraag te stellen: verdient iemand hier iets aan?', 'Kijk of je #reclame, #adv of "in samenwerking met" ziet.', 'Een product dat iemand aanprijst, kan best goed zijn.', 'Maar het is goed om te weten dat de mening misschien niet helemaal vrij is.']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'mc', v: 'Waarom is het filmpje volgens de tekst reclame en geen gewone tip?',
        o: [{ t: 'De influencer kreeg de schoenen gratis en werd betaald.', ok: 1 }, { t: 'De schoenen zijn niet goed.', f: 'eigen' }, { t: 'Lisa wil de schoenen hebben.', f: 'verkeerdeplek' }, { t: 'De influencer draagt ze elke dag.', f: 'letterlijk' }],
        bw: [1, 0], hint: 'Lees alinea 2.',
        uitleg: 'De influencer kreeg de schoenen gratis en werd betaald voor het filmpje. Daarom is het reclame.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "laat die enthousiast een nieuwe sportschoen zien". Klik op het woord waar "die" naar verwijst.',
        ok: [[0, 0, 'influencer']], al: 0,
        hint: 'Wie volgt Lisa?',
        uitleg: 'Lisa volgt een influencer. Die influencer laat de schoen zien.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In Nederland mag een influencer verzwijgen dat hij betaald is.', ok: 'niet', bw: [2, 1],
        hint: 'Lees de tweede zin van alinea 3.',
        uitleg: 'Een influencer die betaald wordt of iets gratis krijgt, moet dat duidelijk laten zien.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Alinea 5 begint met "Daarom". Klik op de zin in alinea 4 die de reden geeft.',
        ok: [[3, 1], [3, 2]], al: 3,
        hint: 'Waarom zie je de melding vaak niet?',
        uitleg: 'De melding staat soms heel klein, en wie snel scrolt, ziet hem over het hoofd. Daarom moet je zelf goed opletten.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "aanprijst" in alinea 5?',
        o: [{ t: 'Heel positief over iets vertelt, zodat anderen het willen', ok: 1 }, { t: 'Een prijs op iets plakt', f: 'letterlijk' }, { t: 'Iets goedkoper maakt', f: 'eigen' }, { t: 'Iets afkraakt', f: 'omgekeerd' }],
        bw: [4, 2], hint: 'Wat deed de influencer met de schoenen in het filmpje?',
        uitleg: 'Aanprijzen is heel positief over iets vertellen, zodat anderen het ook willen hebben.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Wat wil de schrijver vooral bereiken bij de lezer?',
        o: [{ t: 'Dat de lezer kritisch kijkt of iemand geld verdient aan een tip', ok: 1 }, { t: 'Dat de lezer nooit meer filmpjes kijkt', f: 'eigen' }, { t: 'Dat de lezer de sportschoen koopt', f: 'omgekeerd' }, { t: 'Dat de lezer zelf influencer wordt', f: 'eigen' }],
        hint: 'Lees alinea 5. Wat moet je jezelf afvragen?',
        uitleg: 'De schrijver wil dat je jezelf afvraagt of iemand ergens iets aan verdient. Hij zegt niet dat je moet stoppen met kijken.' }
    ] },

  { id: 'n6-med-3', thema: 'media', niv: 6, nr: 3, titel: 'Column: mijn telefoon in het kluisje',
    al: [
      ['Toen onze juf in september vertelde dat telefoons voortaan de hele dag in een kluisje moesten, was de klas te klein.', 'Iedereen protesteerde.', 'Wat als je ouders je willen bellen?', 'Hoe weet je dan wat er in de groepsapp gebeurt?', 'Ik vond het eerlijk gezegd ook een belachelijk plan.'],
      ['De eerste week was vreemd.', 'In de pauze stonden we een beetje onwennig op het plein.', 'Niemand keek naar een scherm, dus moesten we wel met elkaar praten.', 'Na een paar dagen begon iemand een potje voetbal, en op donderdag deed de halve klas mee aan tikkertje.', 'Tikkertje, in groep 8!', 'Zelfs de juf deed een keer mee.', 'Het leek wel alsof we weer in groep 5 zaten.'],
      ['Nu, drie maanden later, moet ik toegeven dat ik er anders over denk.', 'In de klas ben ik minder afgeleid, omdat mijn telefoon niet steeds trilt.', 'En in de pauze heb ik meer gelachen dan in het hele vorige jaar.', 'Het is eigenlijk heerlijk rustig, zo\'n dag zonder meldingen.', 'Natuurlijk zijn er nog steeds momenten waarop ik hem mis, bijvoorbeeld als ik na school snel iets wil opzoeken.', 'Mijn cijfers voor rekenen zijn trouwens ook iets omhooggegaan.'],
      ['Mijn conclusie?', 'Een telefoon is handig, maar hij hoeft niet de hele dag in je hand.', 'Ik denk dat veel volwassenen hun telefoon ook best wat vaker in een kluisje mogen leggen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat verandert er in deze column?',
        o: [{ t: 'De schrijver vond het plan eerst belachelijk, maar denkt er nu positief over.', ok: 1 }, { t: 'De schrijver was eerst blij, maar nu niet meer.', f: 'omgekeerd' }, { t: 'De juf verandert het plan.', f: 'eigen' }, { t: 'De klas krijgt de telefoons terug.', f: 'eigen' }],
        hint: 'Vergelijk de laatste zin van alinea 1 met de eerste zin van alinea 3.',
        uitleg: 'In alinea 1 noemt de schrijver het plan belachelijk. In alinea 3 geeft hij toe dat hij er nu anders over denkt.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "de klas was te klein"?',
        o: [{ t: 'Er was veel ophef en iedereen reageerde fel.', ok: 1 }, { t: 'Het lokaal was te klein voor alle kinderen.', f: 'letterlijk' }, { t: 'Er waren te weinig kluisjes.', f: 'eigen' }, { t: 'Er zaten weinig kinderen in de klas.', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees de zin erna. Wat deed iedereen?',
        uitleg: '"De klas was te klein" is een uitdrukking. Het betekent dat er veel ophef was. Iedereen protesteerde.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin in alinea 3 waarin de schrijver een nadeel van het plan noemt.',
        ok: [[2, 4]], al: 2,
        hint: 'Zoek een zin waarin de schrijver de telefoon toch mist.',
        uitleg: 'De schrijver mist zijn telefoon soms, bijvoorbeeld als hij na school iets wil opzoeken. Dat is een nadeel.' },
      { vh: 'signaal', vorm: 'mc', v: 'In alinea 2 staat: "Niemand keek naar een scherm, dus moesten we wel met elkaar praten." Wat geeft "dus" aan?',
        o: [{ t: 'Een gevolg', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een voorbeeld', f: 'signaal' }, { t: 'Een vergelijking', f: 'signaal' }],
        bw: [1, 2], hint: 'Waardoor gingen ze met elkaar praten?',
        uitleg: 'Omdat niemand naar een scherm keek, gingen ze praten. "Dus" geeft het gevolg aan.' },
      { vh: 'infereren', vorm: 'wn', v: 'De schrijver vindt het grappig dat groep 8 tikkertje speelt.', ok: 'waar', bw: [1, 4],
        hint: 'Kijk naar de korte zin met het uitroepteken.',
        uitleg: '"Tikkertje, in groep 8!" Met dat uitroepteken laat de schrijver zien dat hij het verrassend en een beetje grappig vindt, omdat het een spel voor jongere kinderen lijkt.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Een column eindigt vaak met een knipoog. Klik op de zin in de laatste alinea die een knipoog naar volwassenen is.',
        ok: [[3, 2]], al: 3,
        hint: 'Over wie gaat de laatste zin?',
        uitleg: 'De schrijver zegt met een knipoog dat ook volwassenen hun telefoon wel wat vaker mogen wegleggen.' }
    ] }
);

// ===================== Niveau 3 (groep 5), aanvulling =====================
BL_TEKSTEN.push(
  // ---------- Naar de dierentuin ----------
  { id: 'n3-dier-1', thema: 'dierentuin', niv: 3, nr: 1, titel: 'Waarom heeft een zebra strepen?',
    al: [
      ['Een zebra is zwart met witte strepen, of wit met zwarte strepen.', 'Daar zijn de geleerden het nog steeds niet over eens.', 'Wel weten ze dat geen twee zebra\'s precies dezelfde strepen hebben.', 'Het patroon is net zo uniek als jouw vingerafdruk.', 'Kijk maar eens goed.'],
      ['Maar waarom heeft een zebra eigenlijk strepen?', 'Lange tijd dachten mensen dat de strepen leeuwen in de war brachten.', 'Als een groep zebra\'s wegrent, zie je een warboel van strepen.', 'Dan is het moeilijk om één zebra te kiezen.', 'Een leeuw weet niet waar hij moet kijken.'],
      ['Nu denken ze dat er nog een andere reden is.', 'In Afrika leven veel bijtende vliegen.', 'Uit proeven blijkt dat die vliegen minder vaak landen op iets met strepen.', 'Ze deden paarden zelfs een jasje met strepen aan.', 'Op die paarden landden veel minder vliegen!'],
      ['Misschien helpen de strepen dus op meer manieren tegelijk.', 'Het onderzoek gaat nog steeds door.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke vraag probeert de tekst te beantwoorden?',
        o: [{ t: 'Waarom heeft een zebra strepen?', ok: 1 }, { t: 'Hoe snel kan een zebra rennen?', f: 'eigen' }, { t: 'Wat eet een zebra?', f: 'eigen' }, { t: 'Waar wonen leeuwen?', f: 'eigen' }],
        hint: 'Kijk naar de titel en de eerste zin van alinea 2.',
        uitleg: 'De titel en alinea 2 stellen de vraag: waarom heeft een zebra strepen? De tekst geeft daar twee mogelijke antwoorden op.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Alle zebra\'s hebben precies dezelfde strepen.', ok: 'niet', bw: [0, 2],
        hint: 'Lees de derde zin van alinea 1.',
        uitleg: 'Er staat dat geen twee zebra\'s precies dezelfde strepen hebben.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met de uitkomst van de proef.',
        ok: [[2, 4]], al: 2,
        hint: 'Wat gebeurde er met de paarden in het jasje?',
        uitleg: 'Op de paarden met een gestreept jasje landden veel minder vliegen. Dat laat zien dat strepen tegen vliegen helpen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "dat die vliegen minder vaak landen". Klik op het woord dat zegt welke vliegen.',
        ok: [[2, 1, 'bijtende']], al: 2,
        hint: 'Lees de zin ervoor. Wat voor vliegen leven er in Afrika?',
        uitleg: 'Het gaat om de bijtende vliegen uit de zin ervoor.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom staat er "Misschien" in alinea 4?',
        o: [{ t: 'Onderzoekers weten het nog niet zeker.', ok: 1 }, { t: 'Zebra\'s hebben misschien geen strepen.', f: 'eigen' }, { t: 'De proef met de paarden is mislukt.', f: 'omgekeerd' }, { t: 'Leeuwen zijn bang voor strepen.', f: 'eigen' }],
        bw: [3, 1], hint: 'Lees de laatste zin van de tekst.',
        uitleg: 'Het onderzoek gaat nog door. De onderzoekers weten het dus nog niet zeker. Daarom staat er "Misschien".' }
    ] },

  { id: 'n3-dier-2', thema: 'dierentuin', niv: 3, nr: 2, titel: 'Een olifantje is geboren!',
    al: [
      ['In Dierenpark Zonnedal is vorige week een olifantje geboren.', 'Het is een meisje en ze weegt ongeveer honderd kilo.', 'Dat is net zo zwaar als een grote man.'],
      ['Haar moeder Saba was bijna twee jaar zwanger.', 'Zo lang duurt het bij olifanten voordat een jong geboren wordt.', 'Al die tijd hielden de verzorgers haar goed in de gaten.'],
      ['Het olifantje stond binnen een uur al op haar wankele pootjes.', 'Daarna zocht ze meteen de melk van haar moeder.', 'De andere olifanten uit de groep kwamen er nieuwsgierig omheen staan.', 'Ze aaiden het kleintje met hun slurf.'],
      ['Het olifantje heeft nog geen naam.', 'Kinderen mogen tot het eind van de maand een naam bedenken.', 'De verzorgers kiezen daarna de mooiste uit.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor tekst is dit?',
        o: [{ t: 'Een nieuwsbericht', ok: 1 }, { t: 'Een gedicht', f: 'eigen' }, { t: 'Een stappenplan', f: 'eigen' }, { t: 'Een brief', f: 'eigen' }],
        hint: 'De tekst vertelt iets wat net gebeurd is. Hoe heet zo\'n tekst?',
        uitleg: 'De tekst vertelt over iets wat vorige week gebeurde: een olifantje is geboren. Dat is een nieuwsbericht.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "wankele pootjes"?',
        o: [{ t: 'Pootjes die nog niet stevig staan', ok: 1 }, { t: 'Hele dikke pootjes', f: 'eigen' }, { t: 'Pootjes met wonden', f: 'eigen' }, { t: 'Pootjes die heel snel rennen', f: 'omgekeerd' }],
        bw: [2, 0], hint: 'Het olifantje staat net voor het eerst. Hoe gaat dat bij een baby?',
        uitleg: 'Wankel betekent: niet stevig, een beetje heen en weer. Het olifantje moet nog leren staan.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze aaiden het kleintje". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 2, 'olifanten']], al: 2,
        hint: 'Lees de zin ervoor. Wie kwamen er omheen staan?',
        uitleg: 'De andere olifanten kwamen om het kleintje heen staan. Die olifanten aaiden het met hun slurf.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe lang een olifant zwanger is.',
        ok: [[1, 0]], al: 1,
        hint: 'Zoek in alinea 2 het woord "zwanger".',
        uitleg: 'Haar moeder Saba was bijna twee jaar zwanger.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een kind kan helpen om het olifantje een naam te geven.', ok: 'waar', bw: [3, 1],
        hint: 'Lees de laatste alinea.',
        uitleg: 'Kinderen mogen een naam bedenken. De verzorgers kiezen de mooiste. Zo kan een kind helpen.' }
    ] },

  { id: 'n3-dier-3', thema: 'dierentuin', niv: 3, nr: 3, titel: 'Een dag als dierverzorger',
    al: [
      ['Om zeven uur \'s ochtends is het nog stil in de dierentuin.', 'Toch is Mo al aan het werk.', 'Hij is dierverzorger bij de apen.', 'Als eerste telt hij of alle apen er zijn en of ze gezond lijken.'],
      ['Daarna maakt hij het verblijf schoon.', 'Dat is zwaar werk, want apen maken er een flinke rommel van.', 'Vervolgens maakt hij het eten klaar: fruit, groente, bladeren en speciale korrels.'],
      ['Mo verstopt het eten op verschillende plekken.', 'Sommige stukjes fruit stopt hij in een doos met gaatjes.', 'Zo moeten de apen zoeken en puzzelen, net als in het wild.', 'Daardoor vervelen ze zich minder.'],
      ['\'s Middags geeft Mo uitleg aan bezoekers.', 'Hij vertelt dat apen heel slim zijn en dat ze elkaar vlooien om vriendjes te blijven.', 'Het mooiste van zijn werk vindt hij dat geen dag hetzelfde is.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Zet in het schema wat Mo doet.',
        vakken: ['Eerst', 'Daarna', 'Vervolgens', '\'s Middags'],
        items: ['Hij telt de apen', 'Hij maakt het verblijf schoon', 'Hij maakt het eten klaar', 'Hij geeft uitleg aan bezoekers'],
        hint: 'Zoek de woorden "Als eerste", "Daarna", "Vervolgens" en "\'s Middags".',
        uitleg: 'Mo telt eerst de apen, maakt daarna het verblijf schoon, maakt vervolgens het eten klaar en geeft \'s middags uitleg.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom verstopt Mo het eten?',
        o: [{ t: 'Zodat de apen moeten zoeken en zich minder vervelen', ok: 1 }, { t: 'Zodat de bezoekers het eten niet zien', f: 'eigen' }, { t: 'Omdat de apen te veel eten', f: 'eigen' }, { t: 'Omdat het verblijf vies is', f: 'verkeerdeplek' }],
        bw: [2, 2], hint: 'Lees alinea 3. Zoek de woorden "Zo" en "Daardoor".',
        uitleg: 'Zo moeten de apen zoeken en puzzelen. Daardoor vervelen ze zich minder.' },
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt waarom apen elkaar vlooien.',
        ok: [[3, 1]], al: 3,
        hint: 'Zoek het woord "vlooien".',
        uitleg: 'Apen vlooien elkaar om vriendjes te blijven.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Mo vindt het het leukst dat elke dag hetzelfde gaat.', ok: 'niet', bw: [3, 2],
        hint: 'Lees de laatste zin.',
        uitleg: 'Het mooiste vindt hij juist dat geen dag hetzelfde is.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "want apen maken er een flinke rommel van". Klik op het woord waar "er" naar verwijst.',
        ok: [[1, 0, 'verblijf']], al: 1,
        hint: 'Wat maakt Mo schoon?',
        uitleg: 'Mo maakt het verblijf schoon. Van dat verblijf maken de apen een rommel.' }
    ] },

  // ---------- Je lijf ----------
  { id: 'n3-lijf-1', thema: 'lichaam', niv: 3, nr: 1, titel: 'Meer dan tweehonderd botten',
    al: [
      ['Zonder botten zou je in elkaar zakken als een zak pudding.', 'Alle botten samen heten je skelet.', 'Je skelet geeft je lichaam stevigheid en beschermt wat erbinnen zit.', 'Je schedel beschermt bijvoorbeeld je hersenen, en je ribben beschermen je hart en je longen.'],
      ['Een grote mens heeft ongeveer tweehonderd botten.', 'Een baby heeft er meer.', 'Dat komt doordat sommige botten bij een baby nog uit losse stukjes bestaan.', 'Als je groeit, groeien die stukjes aan elkaar vast.'],
      ['Het grootste bot is je dijbeen, in je bovenbeen.', 'Het kleinste bot zit in je oor.', 'Het heet de stijgbeugel en is kleiner dan een rijstkorrel.', 'Het helpt je om te horen.'],
      ['Botten zijn levend.', 'Ze worden sterker als je beweegt, springt en rent.', 'Ook melk en kaas zijn goed voor je botten.', 'Dus ga lekker buiten spelen!']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat een skelet is.',
        ok: [[0, 1]], al: 0,
        hint: 'Zoek het woord "skelet" in alinea 1.',
        uitleg: 'Alle botten samen heten je skelet.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom heeft een baby meer botten dan een volwassene?',
        o: [{ t: 'Sommige botten bestaan nog uit losse stukjes.', ok: 1 }, { t: 'Een baby is groter.', f: 'omgekeerd' }, { t: 'Een baby drinkt veel melk.', f: 'verkeerdeplek' }, { t: 'Een baby beweegt veel.', f: 'eigen' }],
        bw: [1, 2], hint: 'Zoek in alinea 2 de woorden "Dat komt doordat".',
        uitleg: 'Bij een baby bestaan sommige botten nog uit losse stukjes. Later groeien die aan elkaar vast.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Het kleinste bot van je lichaam zit in je teen.', ok: 'niet', bw: [2, 1],
        hint: 'Lees alinea 3. Waar zit het kleinste bot?',
        uitleg: 'Het kleinste bot zit in je oor: de stijgbeugel.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Het helpt je om te horen." Klik op het woord waar "Het" naar verwijst.',
        ok: [[2, 2, 'stijgbeugel']], al: 2,
        hint: 'Welk bot zit in je oor?',
        uitleg: 'De stijgbeugel zit in je oor. Dat botje helpt je om te horen.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat kun jij doen voor sterke botten, volgens de tekst?',
        o: [{ t: 'Veel bewegen en springen', ok: 1 }, { t: 'Veel stilzitten', f: 'omgekeerd' }, { t: 'Je schedel beschermen', f: 'verkeerdeplek' }, { t: 'Rijst eten', f: 'letterlijk' }],
        bw: [3, 1], hint: 'Lees de laatste alinea.',
        uitleg: 'Botten worden sterker als je beweegt, springt en rent. Ook melk en kaas helpen.' }
    ] },

  { id: 'n3-lijf-2', thema: 'lichaam', niv: 3, nr: 2, titel: 'Hatsjoe!',
    al: [
      ['Het kriebelt in je neus, je ogen knijpen dicht en dan... hatsjie!', 'Iedereen moet weleens niezen.', 'Maar waarom eigenlijk?'],
      ['Je neus is een soort poortwachter.', 'Komt er stof, peper of een virusje in je neus, dan wil je lichaam dat er zo snel mogelijk uit hebben.', 'Daarom blaas je met een harde stoot lucht alles naar buiten.', 'Dat is niezen.'],
      ['Bij een nies vliegen duizenden piepkleine druppeltjes door de lucht.', 'Als je verkouden bent, zitten daar virussen in.', 'Zo kun je anderen besmetten.'],
      ['Daarom is het belangrijk om goed te niezen.', 'Nies niet in je hand, want daarmee pak je daarna van alles vast.', 'Nies in de binnenkant van je elleboog.', 'Of gebruik een papieren zakdoekje en gooi dat daarna weg.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Je neus is "een soort poortwachter". Wat bedoelt de schrijver?',
        o: [{ t: 'Je neus houdt vieze dingen tegen.', ok: 1 }, { t: 'Je neus heeft een deur.', f: 'letterlijk' }, { t: 'Je neus is heel groot.', f: 'eigen' }, { t: 'Je neus ruikt lekker eten.', f: 'eigen' }],
        bw: [1, 0], hint: 'Een poortwachter let op wie er binnenkomt. Wat doet je neus met stof?',
        uitleg: 'Een poortwachter houdt ongewenste bezoekers tegen. Je neus probeert stof en virussen buiten te houden.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'In alinea 2 staat "Daarom". Klik op de zin met de reden.',
        ok: [[1, 1]], al: 1,
        hint: 'De reden staat in de zin vóór "Daarom".',
        uitleg: 'Je lichaam wil stof of een virusje er zo snel mogelijk uit hebben. Daarom nies je.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom kun je beter niet in je hand niezen?',
        o: [{ t: 'Dan komen de virussen op alles wat je aanraakt.', ok: 1 }, { t: 'Dan doet je hand pijn.', f: 'eigen' }, { t: 'Dan moet je nog een keer niezen.', f: 'eigen' }, { t: 'Dan vliegen de druppeltjes verder.', f: 'omgekeerd' }],
        bw: [3, 1], hint: 'Wat doe je daarna met je hand?',
        uitleg: 'Met je hand pak je daarna van alles vast. Zo komen de virussen op deurklinken en speelgoed, en kunnen anderen ziek worden.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe je het beste kunt niezen.',
        ok: [[3, 2], [3, 3]], al: 3,
        hint: 'Zoek in alinea 4 een goede plek om in te niezen.',
        uitleg: 'Je kunt het beste in de binnenkant van je elleboog niezen, of in een papieren zakdoekje.' },
      { vh: 'verwijzen', vorm: 'wn', v: 'In alinea 3 slaat "daar" in "zitten daar virussen in" op de druppeltjes.', ok: 'waar', bw: [2, 1],
        hint: 'Lees de zin ervoor. Wat vliegt er door de lucht?',
        uitleg: 'Bij een nies vliegen druppeltjes door de lucht. In die druppeltjes zitten virussen als je verkouden bent.' }
    ] },

  { id: 'n3-lijf-3', thema: 'lichaam', niv: 3, nr: 3, titel: 'Waarom heb je twee ogen?',
    al: [
      ['Je hebt twee ogen, een paar centimeter uit elkaar.', 'Elk oog ziet de wereld een heel klein beetje anders.', 'Je hersenen maken van die twee beelden één plaatje.', 'Daardoor kun je diepte zien: je ziet hoe ver iets weg is.'],
      ['Je kunt dat zelf uitproberen.', 'Pak twee pennen met een dop.', 'Houd in elke hand een pen, met je armen half gestrekt.', 'Probeer nu de dop op de andere pen te zetten.', 'Lukt dat?'],
      ['Doe nu één oog dicht en probeer het opnieuw.', 'Dat is een stuk lastiger!', 'Met één oog kun je minder goed zien hoe ver de pennen van elkaar zijn.', 'Je mist dan vaak net.'],
      ['Ook bij sport heb je diepte zien nodig.', 'Bijvoorbeeld als je een bal wilt vangen.', 'Je ogen en hersenen werken dan razendsnel samen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat doen alinea 2 en 3 samen?',
        o: [{ t: 'Ze laten je een proefje doen.', ok: 1 }, { t: 'Ze vertellen een verhaal over een kind.', f: 'eigen' }, { t: 'Ze leggen uit hoe je een pen maakt.', f: 'eigen' }, { t: 'Ze geven de mening van de schrijver.', f: 'eigen' }],
        hint: 'Kijk naar de werkwoorden: pak, houd, probeer, doe.',
        uitleg: 'Alinea 2 en 3 zeggen stap voor stap wat je moet doen. Zo test je zelf hoe diepte zien werkt.' },
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat "diepte zien" betekent.',
        ok: [[0, 3]], al: 0,
        hint: 'Zoek in alinea 1 de woorden "diepte zien".',
        uitleg: 'Diepte zien is zien hoe ver iets weg is.' },
      { vh: 'infereren', vorm: 'wn', v: 'Met twee ogen open lukt het proefje meestal beter.', ok: 'waar', bw: [2, 1],
        hint: 'Wat staat er als je één oog dichtdoet?',
        uitleg: 'Met één oog dicht is het "een stuk lastiger". Met twee ogen lukt het dus meestal beter.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Je hersenen maken van die twee beelden één plaatje." Waar komen die twee beelden vandaan? Klik op het woord.',
        ok: [[0, 1, 'oog']], al: 0,
        hint: 'Lees de zin ervoor. Wat ziet de wereld een beetje anders?',
        uitleg: 'Elk oog ziet een eigen beeld. Van die twee beelden maken je hersenen één plaatje.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Bij welke sport heb je volgens de tekst diepte zien nodig?',
        o: [{ t: 'Als je een bal wilt vangen', ok: 1 }, { t: 'Als je gaat zwemmen', f: 'eigen' }, { t: 'Als je hardloopt', f: 'eigen' }, { t: 'De tekst noemt geen voorbeeld.', f: 'letterlijk' }],
        bw: [3, 1], hint: 'Lees de laatste alinea.',
        uitleg: 'Er staat: "Bijvoorbeeld als je een bal wilt vangen."' }
    ] },

  // ---------- Slimme uitvindingen ----------
  { id: 'n3-uit-1', thema: 'uitvinding', niv: 3, nr: 1, titel: 'Lezen met je vingers',
    al: [
      ['Louis Braille werd in 1809 geboren in een dorpje in Frankrijk.', 'Toen hij drie jaar was, speelde hij in de werkplaats van zijn vader.', 'Hij raakte gewond aan zijn oog.', 'Later raakte ook zijn andere oog ontstoken, en zo werd hij helemaal blind.'],
      ['Louis wilde graag lezen, maar dat was voor blinde kinderen erg moeilijk.', 'Op zijn school waren boeken met grote letters die uit het papier omhoog staken.', 'Die waren zwaar en het voelen van al die letters ging heel langzaam.', 'Louis vond het saai.'],
      ['Toen Louis vijftien was, bedacht hij iets slims.', 'Hij maakte een schrift met kleine bolletjes die je kunt voelen.', 'Elke letter bestaat uit een paar puntjes in een vakje van zes.', 'Met je vingertoppen kun je de puntjes snel voelen.', 'Het werkte heel goed.'],
      ['Tegenwoordig lezen blinde mensen over de hele wereld braille.', 'Je ziet het ook op doosjes met medicijnen en op knoppen in de lift.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waarom vertelt alinea 1 over het ongeluk van Louis?',
        o: [{ t: 'Om uit te leggen hoe Louis blind werd', ok: 1 }, { t: 'Om te laten zien dat werkplaatsen gevaarlijk zijn', f: 'eigen' }, { t: 'Om te vertellen waar braille te koop is', f: 'eigen' }, { t: 'Om te zeggen dat zijn vader slim was', f: 'eigen' }],
        hint: 'Waarom was het voor Louis belangrijk om een nieuw schrift te bedenken?',
        uitleg: 'Alinea 1 legt uit hoe Louis blind werd. Daardoor snap je waarom hij een schrift voor blinde mensen bedacht.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin over het probleem met de oude boeken.',
        ok: [[1, 2]], al: 1,
        hint: 'Zoek in alinea 2 de zin over zware boeken.',
        uitleg: 'De oude boeken waren zwaar en het voelen van de letters ging heel langzaam.' },
      { vh: 'infereren', vorm: 'wn', v: 'Louis was nog een tiener toen hij braille bedacht.', ok: 'waar', bw: [2, 0],
        hint: 'Hoe oud was Louis toen hij het bedacht?',
        uitleg: 'Louis was vijftien. Dat is een tiener.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die waren zwaar". Klik op het woord waar "Die" naar verwijst.',
        ok: [[1, 1, 'boeken']], al: 1,
        hint: 'Wat was er op zijn school?',
        uitleg: 'Op zijn school waren boeken met grote letters. Die boeken waren zwaar.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is braille?',
        o: [{ t: 'Een schrift met puntjes die je kunt voelen', ok: 1 }, { t: 'Een boek met grote letters', f: 'verkeerdeplek' }, { t: 'Een dorpje in Frankrijk', f: 'eigen' }, { t: 'Een soort lift', f: 'eigen' }],
        bw: [2, 1], hint: 'Lees alinea 3. Wat bedacht Louis?',
        uitleg: 'Braille is het schrift met kleine bolletjes dat Louis bedacht. Het is naar hem genoemd.' }
    ] },

  { id: 'n3-uit-2', thema: 'uitvinding', niv: 3, nr: 2, titel: 'Een ijsje per ongeluk',
    al: [
      ['Er gaat een verhaal rond over een Amerikaanse jongen, Frank Epperson.', 'In 1905 was hij elf jaar.', 'Op een avond maakte hij buiten limonade van poeder en water.', 'Hij roerde met een houten stokje.', 'Toen vergat hij het bekertje en liet het de hele nacht buiten staan.'],
      ['Die nacht vroor het hard.', 'De volgende ochtend zat de limonade als een blok ijs in het bekertje, met het stokje er nog in.', 'Frank trok het ijs eruit aan het stokje en likte eraan.', 'Het was lekker!'],
      ['Jaren later, toen Frank volwassen was, begon hij ijslolly\'s te verkopen.', 'Ze werden een groot succes.', 'Zijn eigen kinderen noemden ze "pop\'s sicle": de ijsjes van papa.', 'Daarom heet een ijslolly in Amerika nog steeds een popsicle.']
    ],
    vragen: [
      { vh: 'infereren', vorm: 'mc', v: 'Waarom bevroor de limonade?',
        o: [{ t: 'Het bekertje stond de hele nacht buiten en het vroor.', ok: 1 }, { t: 'Frank zette het in de vriezer.', f: 'eigen' }, { t: 'Hij roerde met een houten stokje.', f: 'verkeerdeplek' }, { t: 'Er zat poeder in.', f: 'verkeerdeplek' }],
        bw: [1, 0], hint: 'Waar stond het bekertje? En wat gebeurde er die nacht?',
        uitleg: 'Frank vergat het bekertje buiten, en die nacht vroor het hard. Daardoor werd de limonade ijs.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 1?', plek: [0, 4], woord: 'Toen',
        o: [{ t: 'Toen', ok: 1 }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }, { t: 'Maar', f: 'signaal' }],
        hint: 'Eerst roerde hij. Wat gebeurde er daarna?',
        uitleg: 'Na het roeren vergat hij het bekertje. "Toen" laat zien wat er daarna gebeurde.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze werden een groot succes." Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 0, 'ijslolly\'s']], al: 2,
        hint: 'Wat begon Frank te verkopen?',
        uitleg: 'Frank verkocht ijslolly\'s. Die ijslolly\'s werden een groot succes.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt waar de naam popsicle vandaan komt.',
        ok: [[2, 2]], al: 2,
        hint: 'Hoe noemden de kinderen van Frank de ijsjes?',
        uitleg: 'Zijn kinderen noemden de ijsjes "pop\'s sicle": de ijsjes van papa. Zo ontstond de naam popsicle.' },
      { vh: 'structuur', vorm: 'wn', v: 'Het verhaal staat in de volgorde waarin het gebeurde.', ok: 'waar', bw: [2, 0],
        hint: 'Kijk naar het begin van elke alinea: 1905, die nacht, jaren later.',
        uitleg: 'Eerst maakt Frank limonade, dan bevriest die en jaren later verkoopt hij ijslolly\'s. Het verhaal volgt de tijd.' }
    ] },

  { id: 'n3-uit-3', thema: 'uitvinding', niv: 3, nr: 3, titel: 'Een pleister voor Josephine',
    al: [
      ['Rond 1920 woonde in Amerika een man die Earle Dickson heette.', 'Zijn vrouw Josephine sneed zich vaak in haar vingers als ze aan het koken was.', 'Elke keer moest Earle een stukje verband knippen en er plakband omheen wikkelen.', 'Dat was veel werk, en het verband viel er vaak ook nog af.'],
      ['Toen kreeg Earle een idee.', 'Hij legde een lange strook plakband neer, met de plakkant naar boven.', 'In het midden legde hij kleine stukjes verband.', 'Daaroverheen legde hij een laagje stof, zodat de strook niet ging vastplakken.', 'Zo was de eerste pleister klaar.'],
      ['Nu kon Josephine zelf een stukje afknippen als ze zich sneed.', 'Ze hoefde niet meer op Earle te wachten.', 'Earle werkte bij een bedrijf dat verband maakte.', 'Toen zijn baas het idee zag, ging het bedrijf de pleisters maken en verkopen.', 'Ze werden een groot succes.'],
      ['Tegenwoordig zijn er pleisters in alle soorten en maten, met plaatjes en zonder.', 'En het begon allemaal met een vrouw die zich vaak sneed.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welk probleem wilde Earle oplossen?',
        o: [{ t: 'Verband voor kleine wondjes was veel werk en viel vaak af.', ok: 1 }, { t: 'Josephine kon niet koken.', f: 'eigen' }, { t: 'Er was te weinig plakband.', f: 'eigen' }, { t: 'Zijn baas wilde een nieuw product.', f: 'verkeerdeplek' }],
        hint: 'Lees de laatste zin van alinea 1.',
        uitleg: 'Elke keer verband knippen en plakband omwikkelen was veel werk, en het viel vaak af. Dat wilde Earle oplossen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waarom Earle er stof over legde.',
        ok: [[1, 3]], al: 1,
        hint: 'Zoek het woord "zodat" in alinea 2.',
        uitleg: 'Hij legde er stof overheen, zodat de strook niet ging vastplakken.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wat was het grootste voordeel voor Josephine?',
        o: [{ t: 'Ze kon zelf snel een pleister pakken.', ok: 1 }, { t: 'Ze sneed zich niet meer.', f: 'eigen' }, { t: 'Ze hoefde niet meer te koken.', f: 'eigen' }, { t: 'Ze kreeg geld van het bedrijf.', f: 'eigen' }],
        bw: [2, 1], hint: 'Lees de eerste twee zinnen van alinea 3.',
        uitleg: 'Josephine kon zelf een stukje afknippen en hoefde niet meer op Earle te wachten.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Toen zijn baas het idee zag". Klik op het woord waar "zijn" naar verwijst.',
        ok: [[2, 2, 'earle']], al: 2,
        hint: 'Wie werkte bij het bedrijf?',
        uitleg: 'Earle werkte bij een bedrijf dat verband maakte. Het gaat om de baas van Earle.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Earle bedacht de pleister voor zichzelf.', ok: 'niet', bw: [0, 1],
        hint: 'Voor wie maakte Earle de pleister?',
        uitleg: 'Hij bedacht de pleister voor zijn vrouw Josephine, die zich vaak sneed.' }
    ] }
);

// ===================== Niveau 5 (groep 7), aanvulling =====================
BL_TEKSTEN.push(
  // ---------- Kritisch kijken ----------
  { id: 'n5-med-1', thema: 'media', niv: 5, nr: 1, titel: 'Is die foto echt?',
    al: [
      ['Op internet zie je een foto van een haai die door een ondergelopen straat zwemt.', 'Duizenden mensen delen hem.', 'Toch klopt er niets van: iemand heeft de haai in de foto geplakt.', 'Zulke nepfoto\'s zie je steeds vaker.'],
      ['Vroeger was het lastig om een foto te veranderen.', 'Je had er dure computerprogramma\'s en veel ervaring voor nodig.', 'Nu kan het met een app op je telefoon.', 'Er bestaan zelfs programma\'s met kunstmatige intelligentie, of AI.', 'Je typt wat je wilt zien, en zo\'n programma maakt in een paar seconden een plaatje dat op een echte foto lijkt.'],
      ['Hoe zie je of een foto nep is?', 'Kijk eerst goed naar de details.', 'AI maakt soms handen met zes vingers, of letters die nergens op slaan.', 'Let ook op schaduwen en licht die niet kloppen.', 'Toch worden de programma\'s steeds beter, dus aan het plaatje alleen kun je het niet altijd zien.'],
      ['Daarom is het slim om ook te kijken wie de foto heeft geplaatst.', 'Staat hij op de site van een bekende nieuwsorganisatie?', 'Of komt hij van een onbekend account?', 'Je kunt ook zoeken of de foto al eerder ergens is verschenen.', 'Twijfel je?', 'Deel de foto dan liever niet.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag waar alinea 3 een antwoord op geeft.',
        ok: [[2, 0]], al: 2,
        hint: 'Zoek in alinea 3 een zin met een vraagteken.',
        uitleg: 'Alinea 3 begint met de vraag: "Hoe zie je of een foto nep is?" Daarna volgen tips.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is "kunstmatige intelligentie" in deze tekst?',
        o: [{ t: 'Computerprogramma\'s die zelf plaatjes kunnen maken', ok: 1 }, { t: 'Mensen die heel slim zijn', f: 'eigen' }, { t: 'Een dure camera', f: 'eigen' }, { t: 'Een app om foto\'s te delen', f: 'verkeerdeplek' }],
        bw: [1, 4], hint: 'Lees de zin na "kunstmatige intelligentie". Wat doet zo\'n programma?',
        uitleg: 'Kunstmatige intelligentie, of AI, zijn programma\'s die zelf een plaatje maken als je typt wat je wilt zien.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 4], woord: 'Toch',
        o: [{ t: 'Toch', ok: 1 }, { t: 'Daarom', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Je kunt naar fouten zoeken. Werkt dat altijd, of juist niet?',
        uitleg: 'Je kunt op fouten letten, maar de programma\'s worden beter. Dat is een tegenstelling, dus "Toch".' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Duizenden mensen delen hem." Klik op het woord waar "hem" naar verwijst.',
        ok: [[0, 0, 'foto']], al: 0,
        hint: 'Wat delen al die mensen?',
        uitleg: '"hem" verwijst naar de foto van de haai.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een foto die heel vaak gedeeld wordt, is dus echt.', ok: 'niet', bw: [0, 2],
        hint: 'Denk aan de foto van de haai. Hoe vaak werd die gedeeld, en was hij echt?',
        uitleg: 'De haaienfoto werd door duizenden mensen gedeeld, maar hij was nep. Vaak gedeeld zegt dus niets over echt.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welke bron kun je volgens de tekst het best vertrouwen?',
        o: [{ t: 'De site van een bekende nieuwsorganisatie', ok: 1 }, { t: 'Een onbekend account met veel volgers', f: 'kritisch' }, { t: 'Een foto die veel mensen delen', f: 'kritisch' }, { t: 'Een appje van een klasgenoot', f: 'kritisch' }],
        bw: [3, 1], hint: 'Lees alinea 4. Waar moet je op letten?',
        uitleg: 'Een bekende nieuwsorganisatie controleert foto\'s voordat ze die plaatst. Bij een onbekend account weet je niet wie erachter zit.' }
    ] },

  { id: 'n5-med-2', thema: 'media', niv: 5, nr: 2, titel: 'Waarom je blijft scrollen',
    al: [
      ['Je pakt je telefoon om even één filmpje te kijken.', 'Een half uur later zit je nog steeds te scrollen.', 'Herken je dat?', 'Dat is geen toeval.', 'Veel apps zijn zo gemaakt dat je er zo lang mogelijk in blijft.'],
      ['Een eerste truc is de eindeloze lijst.', 'Er komt nooit een einde aan de filmpjes, dus er is ook geen vanzelfsprekend moment om te stoppen.', 'Bij een boek weet je wanneer een hoofdstuk uit is.', 'In zo\'n app niet.'],
      ['Een tweede truc zijn meldingen.', 'Een geluidje of een rood bolletje laat weten dat er iets nieuws is.', 'Je wordt nieuwsgierig en opent de app weer.', 'Ook likes werken zo.', 'Elke like voelt als een kleine beloning, en daardoor wil je steeds kijken of er nieuwe bij zijn gekomen.'],
      ['Waarom doen de makers dat?', 'Hoe langer je kijkt, hoe meer reclame ze je kunnen laten zien.', 'En met reclame verdienen ze geld.'],
      ['Gelukkig kun je zelf ook iets doen.', 'Zet meldingen uit die je niet nodig hebt.', 'Spreek met jezelf af hoe lang je kijkt, en zet een wekker.', 'Zo bepaal jij wanneer je stopt, en niet de app.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 2', 'Alinea 3', 'Alinea 4', 'Alinea 5'],
        items: ['De eindeloze lijst', 'Meldingen en likes', 'Waarom makers dit doen', 'Wat je zelf kunt doen'],
        hint: 'Lees steeds de eerste zin van de alinea. Die zegt waar de alinea over gaat.',
        uitleg: 'Alinea 2 gaat over de eindeloze lijst, alinea 3 over meldingen en likes, alinea 4 over het geld van de makers en alinea 5 over wat jij kunt doen.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat het woord "dus" in alinea 2 zien?',
        o: [{ t: 'Een gevolg', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een voorbeeld', f: 'signaal' }, { t: 'Een tijd', f: 'signaal' }],
        bw: [1, 1], hint: 'Omdat er geen einde komt, gebeurt er iets. Wat is dat?',
        uitleg: 'Omdat de filmpjes nooit ophouden, is er geen moment om te stoppen. Dat is een gevolg.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "hoe meer reclame ze je kunnen laten zien". Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 0, 'makers']], al: 3,
        hint: 'Wie laten je reclame zien? Lees de zin ervoor.',
        uitleg: '"ze" verwijst naar de makers van de apps.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom vertelt de schrijver in alinea 2 iets over een boek?',
        o: [{ t: 'Om te laten zien dat een boek wel een moment heeft om te stoppen', ok: 1 }, { t: 'Om je aan te raden meer te lezen', f: 'eigen' }, { t: 'Omdat boeken ook meldingen hebben', f: 'eigen' }, { t: 'Omdat er in boeken reclame staat', f: 'eigen' }],
        bw: [1, 2], hint: 'Vergelijk het boek met de app. Wat heeft een boek wel?',
        uitleg: 'Een boek heeft hoofdstukken, dus je weet wanneer je kunt stoppen. Zo zie je beter wat er in de app ontbreekt.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin waarin de schrijver je een advies geeft.',
        ok: [[4, 1], [4, 2]], al: 4,
        hint: 'Een advies zegt wat je kunt doen. Kijk in de laatste alinea.',
        uitleg: '"Zet meldingen uit" en "Spreek met jezelf af hoe lang je kijkt" zijn adviezen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Volgens de tekst moet je alle meldingen uitzetten.', ok: 'niet', bw: [4, 1],
        hint: 'Lees het advies over meldingen precies. Welke meldingen?',
        uitleg: 'Er staat dat je de meldingen uitzet die je niet nodig hebt. Niet alle meldingen dus.' }
    ] },

  { id: 'n5-med-3', thema: 'media', niv: 5, nr: 3, titel: 'Een goede bron voor je spreekbeurt',
    al: [
      ['Je houdt binnenkort een spreekbeurt over haaien.', 'Op internet vind je duizenden pagina\'s.', 'Maar welke informatie kun je vertrouwen?', 'Met deze vijf stappen kom je een heel eind.'],
      ['Stap 1: kijk wie de tekst heeft geschreven.', 'Is het een museum, een dierentuin of een bekende krant?', 'Dan weten de schrijvers meestal waar ze het over hebben.', 'Kun je niet vinden wie de schrijver is, wees dan voorzichtig.', 'Dan weet je niet of de informatie klopt.'],
      ['Stap 2: kijk waarom de tekst is geschreven.', 'Wil de site je iets uitleggen, of wil hij je iets verkopen?', 'Een winkel in duikspullen vertelt misschien vooral wat goed is voor de verkoop.', 'Een duikschool wil vooral dat je bij hen komt duiken.'],
      ['Stap 3: kijk hoe oud de informatie is.', 'Over dieren ontdekken onderzoekers steeds nieuwe dingen.', 'Een tekst van twintig jaar geleden kan dus achterhaald zijn.'],
      ['Stap 4: vergelijk.', 'Zoek hetzelfde feit op minstens twee andere goede sites.', 'Staat het overal hetzelfde, dan klopt het waarschijnlijk.'],
      ['Stap 5: schrijf op waar je je informatie vandaan hebt.', 'Dan kan je juf of meester het ook nakijken.', 'Zo werken echte onderzoekers ook.', 'Noteer de naam van de site en de datum waarop je hem bekeek.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Wat voor soort tekst is dit?',
        o: [{ t: 'Een tekst die uitlegt hoe je iets doet', ok: 1 }, { t: 'Een verhaal over haaien', f: 'structuur' }, { t: 'Een reclame voor een duikwinkel', f: 'verkeerdeplek' }, { t: 'Een nieuwsbericht', f: 'structuur' }],
        hint: 'Kijk naar het begin van alinea 2 tot en met 6.',
        uitleg: 'De tekst geeft stappen: stap 1 tot en met stap 5. Het is een tekst die uitlegt hoe je een goede bron vindt.' },
      { vh: 'woord', vorm: 'klik', doel: 'woord', v: 'Welk woord in alinea 4 betekent "niet meer waar"? Klik erop.',
        ok: [[3, 2, 'achterhaald']], al: 3,
        hint: 'Een oude tekst kan niet meer kloppen. Welk woord zegt dat?',
        uitleg: '"Achterhaald" betekent dat iets niet meer klopt, omdat er nieuwe dingen bekend zijn.' },
      { vh: 'kritisch', vorm: 'wn', v: 'Op de site van een duikwinkel staat altijd foute informatie.', ok: 'niet', bw: [2, 2],
        hint: 'Lees de zin over de duikwinkel. Staat er "altijd fout"?',
        uitleg: 'Er staat dat de winkel "misschien vooral" vertelt wat goed is voor de verkoop. Dat is iets anders dan altijd fout.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "waar ze het over hebben". Klik op het woord waar "ze" naar verwijst.',
        ok: [[1, 2, 'schrijvers']], al: 1,
        hint: 'Wie weten waar ze het over hebben?',
        uitleg: '"ze" verwijst naar de schrijvers van het museum, de dierentuin of de krant.' },
      { vh: 'infereren', vorm: 'mc', v: 'Je vindt een feit over haaien op maar één site. Wat doe je?',
        o: [{ t: 'Je zoekt het feit op andere goede sites op.', ok: 1 }, { t: 'Je gebruikt het meteen.', f: 'omgekeerd' }, { t: 'Je vraagt het aan een duikwinkel.', f: 'verkeerdeplek' }, { t: 'Je kijkt of er plaatjes bij staan.', f: 'eigen' }],
        bw: [4, 1], hint: 'Welke stap gaat over vergelijken?',
        uitleg: 'Stap 4 zegt: zoek hetzelfde feit op minstens twee andere goede sites. Pas dan weet je dat het waarschijnlijk klopt.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de stap die je helpt om reclame te herkennen.',
        ok: [[2, 0], [2, 1]], al: 2,
        hint: 'Bij welke stap gaat het om verkopen?',
        uitleg: 'Bij stap 2 kijk je waarom de tekst is geschreven: om iets uit te leggen of om iets te verkopen.' }
    ] },

  // ---------- Sport en bewegen ----------
  { id: 'n5-sport-1', thema: 'sport', niv: 5, nr: 1, titel: 'Waarom een marathon 42,195 kilometer is',
    al: [
      ['Een marathon is een hardloopwedstrijd van 42,195 kilometer.', 'Dat is een vreemd getal.', 'Waarom niet gewoon 40 of 42 kilometer?', 'Om dat te begrijpen, moeten we ver terug in de tijd.'],
      ['Ruim 2500 jaar geleden vochten de Grieken bij het plaatsje Marathon tegen de Perzen.', 'De Grieken wonnen.', 'Volgens een oude legende rende een boodschapper daarna helemaal naar de stad Athene om het goede nieuws te brengen.', 'Toen hij er was, riep hij dat ze gewonnen hadden.', 'Daarna viel hij dood neer.', 'Of het echt zo is gegaan, weet niemand.'],
      ['Bij de eerste moderne Olympische Spelen, in 1896 in Athene, kwam er een hardloopwedstrijd ter ere van die legende.', 'De afstand was toen ongeveer 40 kilometer.', 'Bij latere Spelen was de afstand steeds een beetje anders.', 'Soms was het iets meer dan 40 kilometer, soms iets minder.'],
      ['In 1908 waren de Olympische Spelen in Londen.', 'De start lag bij het kasteel Windsor en de finish voor de plek in het stadion waar de koninklijke familie zat.', 'Zo werd de afstand precies 42,195 kilometer.', 'In 1921 werd die afstand de vaste lengte van elke marathon.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst wil beantwoorden.',
        ok: [[0, 2]], al: 0,
        hint: 'Zoek in alinea 1 een zin met een vraagteken.',
        uitleg: 'De tekst wil uitleggen waarom een marathon niet gewoon 40 of 42 kilometer is.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een "boodschapper"?',
        o: [{ t: 'Iemand die een bericht overbrengt', ok: 1 }, { t: 'Iemand die boodschappen doet', f: 'letterlijk' }, { t: 'Een soldaat die vecht', f: 'verkeerdeplek' }, { t: 'Een loper bij de Olympische Spelen', f: 'verkeerdeplek' }],
        bw: [1, 2], hint: 'Waarom rende hij naar Athene?',
        uitleg: 'De boodschapper rende naar Athene om het nieuws te brengen. Een boodschapper brengt dus een bericht over.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien dat het verhaal misschien niet waar is.',
        ok: [[1, 5]], al: 1,
        hint: 'Zoek in alinea 2 een zin die twijfel laat zien.',
        uitleg: 'Er staat: "Of het echt zo is gegaan, weet niemand." Het is een legende, geen bewezen feit.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 4?', plek: [3, 2], woord: 'Zo',
        o: [{ t: 'Zo', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Door de start en finish werd de afstand 42,195 kilometer. Welk woord laat dat gevolg zien?',
        uitleg: 'Door de plek van de start en de finish kwam de afstand uit op 42,195 kilometer. "Zo" laat dat gevolg zien.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Toen hij er was". Klik op het woord waar "er" naar verwijst.',
        ok: [[1, 2, 'athene']], al: 1,
        hint: 'Waar rende de boodschapper naartoe?',
        uitleg: '"er" verwijst naar Athene, de stad waar de boodschapper naartoe rende.' },
      { vh: 'infereren', vorm: 'wn', v: 'In 1896 liepen de lopers een kortere afstand dan bij een marathon nu.', ok: 'waar', bw: [2, 1],
        hint: 'Hoe lang was de afstand in 1896? En hoe lang is een marathon nu?',
        uitleg: 'In 1896 was het ongeveer 40 kilometer. Nu is het 42,195 kilometer. Dat is langer.' }
    ] },

  { id: 'n5-sport-2', thema: 'sport', niv: 5, nr: 2, titel: 'Spierpijn: hoe zit het echt?',
    al: [
      ['Na je eerste training op de hockeyclub kun je de volgende ochtend bijna niet de trap af.', 'Je benen doen pijn bij elke stap.', 'Je hebt spierpijn.', 'Hoe komt dat eigenlijk?'],
      ['Lange tijd dachten mensen dat spierpijn kwam door melkzuur.', 'Dat is een stof die je spieren maken als ze heel hard werken.', 'Maar dat idee klopt niet.', 'Het melkzuur is binnen een uur of twee na het sporten alweer uit je spieren verdwenen.', 'De pijn komt pas veel later.'],
      ['Onderzoekers denken nu dat spierpijn komt door heel kleine beschadigingen in je spieren.', 'Die ontstaan vooral als je een beweging doet die je spieren niet gewend zijn.', 'Je lichaam gaat de beschadigingen daarna herstellen.', 'Dat herstel doet pijn, meestal één tot twee dagen na het sporten.'],
      ['Is spierpijn erg?', 'Meestal niet: na een paar dagen gaat het vanzelf over.', 'Rustig bewegen, zoals fietsen of wandelen, helpt vaak beter dan stilzitten.', 'En als je vaker traint, krijg je minder snel spierpijn, omdat je spieren aan de beweging wennen.', 'Heb je ergens een scherpe pijn die niet overgaat, vertel het dan aan een volwassene.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welk idee wil de schrijver vooral rechtzetten?',
        o: [{ t: 'Dat spierpijn door melkzuur komt', ok: 1 }, { t: 'Dat hockey gevaarlijk is', f: 'eigen' }, { t: 'Dat je bij spierpijn moet stilzitten', f: 'deel' }, { t: 'Dat spieren kunnen wennen', f: 'omgekeerd' }],
        bw: [1, 2], hint: 'Welk idee "klopt niet" volgens de schrijver?',
        uitleg: 'De schrijver legt uit dat het idee over melkzuur niet klopt, en wat de echte oorzaak is.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 2], woord: 'Maar',
        o: [{ t: 'Maar', ok: 1 }, { t: 'Want', f: 'signaal' }, { t: 'Daarom', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Eerst staat wat mensen dachten. Daarna dat het niet klopt. Welk woord past bij die tegenstelling?',
        uitleg: 'Mensen dachten iets, maar het klopt niet. Dat is een tegenstelling, dus "Maar".' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die bewijst dat melkzuur niet de oorzaak is.',
        ok: [[1, 3]], al: 1,
        hint: 'Wanneer is het melkzuur weg? En wanneer komt de pijn?',
        uitleg: 'Het melkzuur is na een uur of twee al weg, maar de pijn komt pas een dag later. Dan kan melkzuur de oorzaak niet zijn.' },
      { vh: 'infereren', vorm: 'mc', v: 'Lisa traint al een jaar elke week. Wat verwacht je na haar training?',
        o: [{ t: 'Ze krijgt minder snel spierpijn.', ok: 1 }, { t: 'Ze heeft elke dag spierpijn.', f: 'omgekeerd' }, { t: 'Ze heeft veel melkzuur in haar spieren.', f: 'verkeerdeplek' }, { t: 'Ze moet stoppen met sporten.', f: 'eigen' }],
        bw: [3, 3], hint: 'Wat gebeurt er met je spieren als je vaker traint?',
        uitleg: 'Als je vaker traint, wennen je spieren aan de beweging. Lisa krijgt dus minder snel spierpijn.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Die ontstaan vooral als". Klik op het woord waar "Die" naar verwijst.',
        ok: [[2, 0, 'beschadigingen']], al: 2,
        hint: 'Wat ontstaat er in je spieren? Lees de zin ervoor.',
        uitleg: '"Die" verwijst naar de kleine beschadigingen in je spieren.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Bij spierpijn kun je het best de hele dag op de bank liggen.', ok: 'niet', bw: [3, 2],
        hint: 'Lees alinea 4. Wat helpt vaak beter?',
        uitleg: 'Rustig bewegen helpt vaak beter dan stilzitten. De hele dag op de bank liggen is dus niet het beste.' }
    ] },

  { id: 'n5-sport-3', thema: 'sport', niv: 5, nr: 3, titel: 'Komt er ooit nog een Elfstedentocht?',
    al: [
      ['De Elfstedentocht is een schaatstocht van bijna 200 kilometer langs elf Friese steden.', 'Duizenden schaatsers rijden mee, en heel Nederland kijkt.', 'De laatste tocht was op 4 januari 1997.', 'Sindsdien is het er nooit meer van gekomen.', 'De winnaar was Henk Angenent.'],
      ['Om de tocht te kunnen houden, moet het ijs overal op de route minstens 15 centimeter dik zijn.', 'Anders is het te gevaarlijk voor al die schaatsers.', 'Daarvoor moet het een flink aantal dagen achter elkaar hard vriezen.', 'Op plekken waar het water stroomt, wordt het ijs minder snel dik.', 'Daar moet het ijs dus extra goed worden gecontroleerd.'],
      ['Door de klimaatverandering zijn de winters in Nederland gemiddeld zachter geworden.', 'Lange periodes met strenge vorst komen minder vaak voor.', 'Weerkundigen verwachten daarom dat de kans op een Elfstedentocht steeds kleiner wordt.', 'Helemaal onmogelijk is het niet: ook nu kan er nog een strenge winter komen.'],
      ['Toch is de vereniging die de tocht organiseert er elke winter klaar voor.', 'Er liggen draaiboeken klaar, en duizenden vrijwilligers staan paraat.', 'Want als het toch een keer lang en hard gaat vriezen, moet alles binnen een paar dagen geregeld zijn.', 'Iedere schaatser hoopt dat het ooit weer zover is.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 1', 'Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Wat de Elfstedentocht is', 'Hoe dik het ijs moet zijn', 'Waarom de kans kleiner wordt', 'Hoe de vereniging zich voorbereidt'],
        hint: 'Lees steeds één alinea. Welk kopje past bij wat daar vooral staat?',
        uitleg: 'Alinea 1 vertelt wat de tocht is, alinea 2 hoe dik het ijs moet zijn, alinea 3 waarom de kans kleiner wordt en alinea 4 hoe de vereniging klaarstaat.' },
      { vh: 'infereren', vorm: 'wn', v: 'De laatste Elfstedentocht was in de vorige eeuw.', ok: 'waar', bw: [0, 2],
        hint: 'In welk jaar was de laatste tocht? Hoort dat jaar bij deze eeuw?',
        uitleg: 'De laatste tocht was in 1997. Dat is in de twintigste eeuw, de vorige eeuw dus.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 3 op het woord dat een gevolg aangeeft.',
        ok: [[2, 2, 'daarom']], al: 2,
        hint: 'Zoek een woord als "dus" of "daarom".',
        uitleg: 'Omdat strenge vorst minder vaak voorkomt, verwachten weerkundigen een kleinere kans. "daarom" laat dat gevolg zien.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 2 staat: "Anders is het te gevaarlijk." Wat bedoelt de schrijver met "Anders"?',
        o: [{ t: 'Als het ijs niet overal 15 centimeter dik is', ok: 1 }, { t: 'Als er te veel schaatsers zijn', f: 'eigen' }, { t: 'Als het te hard vriest', f: 'omgekeerd' }, { t: 'Als de tocht niet in Friesland is', f: 'eigen' }],
        bw: [1, 0], hint: 'Lees de zin ervoor. Wat moet er zijn?',
        uitleg: '"Anders" betekent: als het ijs niet overal minstens 15 centimeter dik is.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "staan paraat" in alinea 4?',
        o: [{ t: 'Zijn klaar om meteen te helpen', ok: 1 }, { t: 'Staan in een lange rij', f: 'letterlijk' }, { t: 'Hebben die dag vrij', f: 'omgekeerd' }, { t: 'Schaatsen zelf mee', f: 'eigen' }],
        bw: [3, 1], hint: 'Als het gaat vriezen, moet alles snel gaan. Wat moeten de vrijwilligers dan zijn?',
        uitleg: 'Paraat staan betekent klaar zijn om meteen in actie te komen.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met een verwachting in plaats van een feit.',
        ok: [[2, 2]], al: 2,
        hint: 'Een verwachting gaat over later. Zoek het woord "verwachten".',
        uitleg: 'Dat de kans steeds kleiner wordt, is een verwachting van weerkundigen. Het gaat over de toekomst, dus het is nog geen feit.' }
    ] },

  // ---------- Je lijf ----------
  { id: 'n5-lijf-1', thema: 'lichaam', niv: 5, nr: 1, titel: 'Zo onthoud je het beter',
    al: [
      ['Je leert op maandag tien woordjes Engels voor een toets.', 'Op vrijdag weet je er nog maar drie.', 'Dat is jammer, want je had er best hard voor gewerkt.', 'Hoe kan dat?'],
      ['Ongeveer 140 jaar geleden zocht de Duitse onderzoeker Hermann Ebbinghaus dat uit.', 'Hij leerde zichzelf lijsten met verzonnen woorden en testte hoeveel hij er na een tijdje nog wist.', 'Het bleek dat hij het meeste al binnen een dag vergat.', 'Daarna ging het vergeten langzamer.', 'Dat noemen we de vergeetcurve.'],
      ['Ebbinghaus ontdekte ook hoe je het vergeten tegengaat: door te herhalen.', 'Elke keer dat je iets herhaalt, onthoud je het langer.', 'Het werkt het best als je de tijd tussen het herhalen steeds groter maakt.', 'Herhaal bijvoorbeeld na een dag, dan na een week en daarna na een maand.'],
      ['Nog een tip: overhoor jezelf.', 'Alleen een tekst teruglezen werkt minder goed dan jezelf vragen stellen.', 'Probeer het antwoord eerst zelf te bedenken, voordat je kijkt.', 'Dat kost meer moeite, maar juist daardoor onthoud je het beter.'],
      ['En vergeet niet te slapen.', 'Tijdens je slaap slaan je hersenen op wat je overdag hebt geleerd.', 'Leren voor het slapengaan en de volgende ochtend even herhalen, is dus een slim plan.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst wil beantwoorden.',
        ok: [[0, 2]], al: 0,
        hint: 'Zoek in alinea 1 een zin met een vraagteken.',
        uitleg: 'De tekst begint met de vraag "Hoe kan dat?": waarom vergeet je zo veel? Daarna volgen uitleg en tips.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Hij leerde zichzelf lijsten". Klik op het woord waar "Hij" naar verwijst.',
        ok: [[1, 0, 'ebbinghaus'], [1, 0, 'onderzoeker']], al: 1,
        hint: 'Over wie gaat de zin ervoor?',
        uitleg: '"Hij" verwijst naar de onderzoeker Hermann Ebbinghaus.' },
      { vh: 'infereren', vorm: 'wn', v: 'Tom leest zijn woordjes vijf keer achter elkaar terug. Volgens de tekst is dat de beste manier.', ok: 'niet', bw: [3, 1],
        hint: 'Wat werkt beter dan teruglezen? En wanneer kun je het best herhalen?',
        uitleg: 'Teruglezen werkt minder goed dan jezelf overhoren. En het is beter om te herhalen met steeds meer tijd ertussen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 4 op het woord dat een tegenstelling aangeeft.',
        ok: [[3, 3, 'maar']], al: 3,
        hint: 'Het kost moeite, en toch werkt het juist beter. Welk woord zet die twee tegenover elkaar?',
        uitleg: '"maar" zet twee dingen tegenover elkaar: het kost meer moeite, maar je onthoudt het beter.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "jezelf overhoren"?',
        o: [{ t: 'Jezelf vragen stellen over wat je hebt geleerd', ok: 1 }, { t: 'Goed naar jezelf luisteren', f: 'letterlijk' }, { t: 'De tekst nog een keer lezen', f: 'omgekeerd' }, { t: 'Heel lang achter elkaar leren', f: 'eigen' }],
        bw: [3, 1], hint: 'Lees de zin na "overhoor jezelf".',
        uitleg: 'Jezelf overhoren is jezelf vragen stellen en eerst zelf het antwoord bedenken.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Waarom noemt de schrijver het onderzoek van Ebbinghaus?',
        o: [{ t: 'Om te laten zien dat de tips op onderzoek berusten', ok: 1 }, { t: 'Omdat Ebbinghaus ook Engels leerde', f: 'eigen' }, { t: 'Om te laten zien dat onderzoekers veel vergeten', f: 'deel' }, { t: 'Omdat Ebbinghaus de toets maakte', f: 'eigen' }],
        bw: [2, 0], hint: 'Waarom geloof je een tip sneller als er onderzoek achter zit?',
        uitleg: 'Door het onderzoek te noemen, laat de schrijver zien dat de tips niet zomaar verzonnen zijn. Ze berusten op onderzoek.' }
    ] },

  { id: 'n5-lijf-2', thema: 'lichaam', niv: 5, nr: 2, titel: 'Een prik tegen ziektes',
    al: [
      ['Als baby heb je al een paar prikken gehad.', 'Die prikken beschermen je tegen gevaarlijke ziektes, zoals mazelen.', 'Maar hoe werkt zo\'n prik eigenlijk?', 'En wie heeft hem bedacht?'],
      ['Lang geleden was pokken een van de gevaarlijkste ziektes.', 'Veel mensen stierven eraan.', 'De Engelse arts Edward Jenner merkte iets op.', 'Melkmeisjes die koepokken hadden gehad, een milde ziekte van koeien, kregen bijna nooit pokken.', 'In 1796 deed Jenner een proef.', 'Hij bracht wat vocht uit een blaar van een melkmeisje met koepokken in bij een jongen.', 'Daarna kon de jongen geen pokken meer krijgen.', 'Zo\'n proef op een kind zou nu niet meer mogen.'],
      ['Een vaccin werkt als een oefening voor je lichaam.', 'Er zit een verzwakte of dode ziekteverwekker in, of alleen een stukje ervan.', 'Je afweer leert die herkennen en maakt er stoffen tegen.', 'Komt de echte ziekte later, dan ruimt je afweer hem snel op.'],
      ['In Nederland krijgen kinderen sinds 1957 gratis prikken via het Rijksvaccinatieprogramma.', 'Daardoor komen veel ziektes hier bijna niet meer voor.', 'Pokken is zelfs over de hele wereld verdwenen.', 'Dat is een van de grootste successen uit de geschiedenis van de geneeskunde.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke twee vragen beantwoordt de tekst?',
        o: [{ t: 'Hoe werkt een prik en wie heeft hem bedacht?', ok: 1 }, { t: 'Waarom doet een prik pijn en hoe lang duurt het?', f: 'eigen' }, { t: 'Hoe ontstaat mazelen en wat eet een koe?', f: 'eigen' }, { t: 'Waar woonde Jenner en wanneer stierf hij?', f: 'deel' }],
        bw: [0, 2], hint: 'Lees het einde van alinea 1.',
        uitleg: 'Alinea 1 eindigt met twee vragen: hoe werkt zo\'n prik, en wie heeft hem bedacht?' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die Jenner op het idee bracht.',
        ok: [[1, 3]], al: 1,
        hint: 'Wat merkte Jenner op bij de melkmeisjes?',
        uitleg: 'Jenner zag dat melkmeisjes met koepokken bijna nooit pokken kregen. Daardoor kwam hij op het idee voor zijn proef.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat bedoelt de schrijver met "je afweer"?',
        o: [{ t: 'Het deel van je lichaam dat ziektes bestrijdt', ok: 1 }, { t: 'Een prik van de dokter', f: 'verkeerdeplek' }, { t: 'De verdediging bij een sport', f: 'letterlijk' }, { t: 'Een ziekte van koeien', f: 'verkeerdeplek' }],
        bw: [2, 2], hint: 'Wat doet je afweer als de echte ziekte komt?',
        uitleg: 'Je afweer leert ziekteverwekkers herkennen en ruimt ze op. Het is het deel van je lichaam dat ziektes bestrijdt.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "dan ruimt je afweer hem snel op". Klik op het woord waar "hem" naar verwijst.',
        ok: [[2, 3, 'ziekte']], al: 2,
        hint: 'Wat komt er later, en wat ruimt je afweer op?',
        uitleg: '"hem" verwijst naar de echte ziekte.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Jenner deed zijn proef op een manier die nu nog steeds zou mogen.', ok: 'niet', bw: [1, 7],
        hint: 'Lees de laatste zin van alinea 2.',
        uitleg: 'Er staat dat zo\'n proef op een kind nu niet meer zou mogen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 4?', plek: [3, 1], woord: 'Daardoor',
        o: [{ t: 'Daardoor', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Komen de ziektes niet meer voor dankzij de prikken, of ondanks de prikken?',
        uitleg: 'Omdat kinderen gratis prikken krijgen, komen veel ziektes bijna niet meer voor. Dat is een gevolg, dus "Daardoor".' }
    ] },

  { id: 'n5-lijf-3', thema: 'lichaam', niv: 5, nr: 3, titel: 'Hoeveel suiker drink jij?',
    al: [
      ['Op een warme dag drink je makkelijk een blikje cola of een pakje appelsap.', 'Lekker en verfrissend.', 'Maar weet je hoeveel suiker daarin zit?', 'Het antwoord valt vaak tegen.'],
      ['In een blikje gewone cola van 33 centiliter zit ongeveer 35 gram suiker.', 'Dat is bijna negen suikerklontjes.', 'Ook in een glas appelsap zit veel suiker, ook al staat er op het pak "zonder toegevoegde suikers".', 'Die suiker zit van nature in de appels, maar voor je tanden maakt dat niet uit.'],
      ['Te veel suiker is niet goed voor je.', 'Bacteriën in je mond maken van suiker zuur, en dat zuur tast je tanden aan.', 'Bovendien krijg je met zoet drinken veel energie binnen, zonder dat je er een vol gevoel van krijgt.', 'Daardoor kom je makkelijk aan.', 'Ook dat is een reden om er zuinig mee te zijn.'],
      ['Het Voedingscentrum raadt daarom aan om vooral water, thee zonder suiker of melk te drinken.', 'Frisdrank en sap kun je beter bewaren voor een feestje.', 'Je dorst les je met water net zo goed.'],
      ['Ik vind dat sportclubs in hun kantine geen frisdrank meer zouden moeten verkopen.', 'Een kraan met lekker koud water is veel beter.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag waar de tekst over gaat.',
        ok: [[0, 2]], al: 0,
        hint: 'Zoek in alinea 1 een zin met een vraagteken.',
        uitleg: 'De tekst gaat over de vraag hoeveel suiker er in je drinken zit, en wat dat met je doet.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In appelsap "zonder toegevoegde suikers" zit geen suiker.', ok: 'niet', bw: [1, 2],
        hint: 'Lees alinea 2. Waar komt de suiker in appelsap vandaan?',
        uitleg: 'Er wordt geen suiker toegevoegd, maar er zit wel suiker in: die zit van nature in de appels.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die suiker zit van nature in de appels". Klik op het woord waar het om gaat.',
        ok: [[1, 2, 'appelsap']], al: 1,
        hint: 'In welk drankje zit die suiker? Lees de zin ervoor.',
        uitleg: '"Die suiker" is de suiker in het appelsap.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 3?', plek: [2, 3], woord: 'Daardoor',
        o: [{ t: 'Daardoor', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: 'Je krijgt veel energie binnen zonder vol gevoel. Wat is daar het gevolg van?',
        uitleg: 'Omdat je veel energie binnenkrijgt zonder dat je vol zit, kom je makkelijk aan. Dat is een gevolg, dus "Daardoor".' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom staat er dat het "voor je tanden niet uitmaakt"?',
        o: [{ t: 'Ook suiker uit fruit kan je tanden aantasten.', ok: 1 }, { t: 'Appels zijn slecht voor je tanden.', f: 'eigen' }, { t: 'Appelsap bevat geen suiker.', f: 'omgekeerd' }, { t: 'Op het pak staat iets wat niet klopt.', f: 'kritisch' }],
        bw: [2, 1], hint: 'Lees alinea 3. Wat doen bacteriën met suiker?',
        uitleg: 'Bacteriën maken zuur van alle suiker, ook van suiker uit appels. Dat zuur tast je tanden aan.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin waarin de schrijver een mening geeft.',
        ok: [[4, 0], [4, 1]], al: 4,
        hint: 'Zoek woorden als "ik vind" of "beter".',
        uitleg: '"Ik vind dat sportclubs geen frisdrank meer zouden moeten verkopen" is een mening. Ook "veel beter" is wat de schrijver vindt.' }
    ] }
);

// ===================== Niveautoetsen: 1 -> 2, 2 -> 3 en derde tekst 3 -> 4 =====================
BL_TEKSTEN.push(
  { id: 'toets-a3', thema: 'toets', niv: 4, toets: 3, nr: 3, titel: 'Een kameel in de woestijn',
    al: [
      ['In de woestijn is het overdag bloedheet en \'s nachts soms ijskoud.', 'Er is bijna geen water en weinig eten.', 'Toch kan een kameel daar goed leven.', 'Hoe doet hij dat?'],
      ['Veel mensen denken dat een kameel water bewaart in zijn bult.', 'Dat klopt niet.', 'In de bult zit vet.', 'Als er weinig eten is, haalt de kameel daar energie uit.', 'Na een lange tocht wordt de bult daardoor kleiner en slapper.'],
      ['Een kameel kan wel heel lang zonder drinken, soms meer dan een week.', 'Vindt hij eindelijk water, dan drinkt hij in korte tijd wel honderd liter.', 'Bovendien plast hij weinig en zweet hij pas als hij erg warm is.'],
      ['Ook zijn lijf is gemaakt voor de woestijn.', 'Lange wimpers houden het zand uit zijn ogen.', 'Zijn neusgaten kan hij dichtknijpen als het stormt.', 'En met zijn brede voeten zakt hij niet weg in het mulle zand.', 'Geen wonder dat mensen hem het schip van de woestijn noemen.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst beantwoordt.',
        ok: [[0, 3]], al: 0, hint: '', uitleg: 'De tekst beantwoordt de vraag "Hoe doet hij dat?": hoe kan een kameel in de woestijn leven?' },
      { vh: 'bewaken', vorm: 'wn', v: 'In de bult van een kameel zit water.', ok: 'niet', bw: [1, 1],
        hint: '', uitleg: 'Veel mensen denken dat, maar het klopt niet. In de bult zit vet.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "haalt de kameel daar energie uit". Klik op het woord waar "daar" naar verwijst.',
        ok: [[1, 2, 'vet'], [1, 0, 'bult']], al: 1, hint: '', uitleg: '"daar" verwijst naar het vet in de bult.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is "mul" zand?',
        o: [{ t: 'Los, zacht zand', ok: 1 }, { t: 'Nat zand', f: 'eigen' }, { t: 'Heet zand', f: 'eigen' }, { t: 'Hard zand', f: 'omgekeerd' }],
        bw: [3, 3], hint: '', uitleg: 'In mul zand zak je weg. Het is los en zacht. Met brede voeten zakt de kameel er niet in weg.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat het woord "Bovendien" in alinea 3 zien?',
        o: [{ t: 'Er komt nog iets bij.', ok: 1 }, { t: 'Er komt een tegenstelling.', f: 'signaal' }, { t: 'Er komt een oorzaak.', f: 'signaal' }, { t: 'Er komt een tijd.', f: 'signaal' }],
        bw: [2, 2], hint: '', uitleg: '"Bovendien" betekent: en er is nog iets. Naast lang zonder drinken kunnen, plast hij ook weinig.' }
    ] },

  // ---------- Toets groep 3 -> 4 (teksten op niveau 2) ----------
  { id: 'toets-12-1', thema: 'toets', niv: 2, toets: 1, nr: 1, titel: 'De egel', pic: '🦔',
    al: [
      ['Een egel is een klein dier met stekels.', 'Hij heeft wel vijfduizend stekels op zijn rug.', 'Is hij bang, dan rolt hij zich op tot een bal.'],
      ['Overdag slaapt de egel.', 'Pas als het donker is, gaat hij op pad.', 'Hij zoekt dan naar eten.', 'Hij eet graag kevers, wormen en slakken.'],
      ['In de winter is er weinig eten.', 'Daarom houdt de egel een winterslaap.', 'Hij slaapt dan in een hoop bladeren.', 'In de lente wordt hij weer wakker.']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Een egel slaapt in de nacht.', ok: 'niet', bw: [1, 0],
        hint: '', uitleg: 'De egel slaapt overdag. In het donker gaat hij op pad.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie is "hij" in het tweede stukje? Klik erop.',
        ok: [[1, 0, 'egel']], al: 1, hint: '', uitleg: '"hij" is de egel.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom houdt de egel een winterslaap?',
        o: [{ t: 'Er is weinig eten.', ok: 1 }, { t: 'Hij is bang.', f: 'verkeerdeplek' }, { t: 'Het is lente.', f: 'omgekeerd' }],
        bw: [2, 0], hint: '', uitleg: 'In de winter is er weinig eten. Daarom slaapt de egel.' },
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat het laatste stukje over?',
        o: [{ t: 'De egel in de winter', ok: 1 }, { t: 'Wat de egel eet', f: 'structuur' }, { t: 'De stekels van de egel', f: 'structuur' }],
        hint: '', uitleg: 'Het laatste stukje gaat over de winter: de egel houdt dan een winterslaap.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Hoe beschermt een egel zich? Klik op de zin.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'Als de egel bang is, rolt hij zich op. Dan zie je alleen nog stekels.' }
    ] },

  { id: 'toets-12-2', thema: 'toets', niv: 2, toets: 1, nr: 2, titel: 'Een hut in het bos', pic: '🌲',
    al: [
      ['Noor en Daan gaan naar het bos.', 'Ze willen een hut bouwen.', 'Daan sleept een lange tak mee.', 'Noor zoekt kleine takken.'],
      ['Ze zetten de takken schuin tegen een boom.', 'Maar dan waait alles om.', 'Daan zucht.', '"Zo lukt het nooit", zegt hij.'],
      ['Noor heeft een idee.', 'Ze bindt de takken vast met een touw.', 'Nu blijft de hut staan.', 'Ze kruipen er samen in.', '"Onze eigen hut!" roept Daan blij.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wat er misgaat.',
        ok: [[1, 1]], al: 1, hint: '', uitleg: 'De takken waaien om. Dat gaat mis.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'Wie zegt: "Zo lukt het nooit"?',
        o: [{ t: 'Daan', ok: 1 }, { t: 'Noor', f: 'verwijs' }, { t: 'Mama', f: 'eigen' }],
        bw: [1, 3], hint: '', uitleg: 'Er staat: "zegt hij". Hij is Daan. Daan zuchtte net.' },
      { vh: 'infereren', vorm: 'wn', v: 'Daan is blij als de takken omvallen.', ok: 'niet', bw: [1, 2],
        hint: '', uitleg: 'Daan zucht. Hij is dus niet blij.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik op het woord dat zegt: het gaat anders.',
        ok: [[1, 1, 'maar']], al: 1, hint: '', uitleg: '"Maar" laat zien dat het anders gaat dan Noor en Daan willen.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Hoe blijft de hut staan?',
        o: [{ t: 'Noor bindt de takken vast.', ok: 1 }, { t: 'Ze zetten de takken schuin.', f: 'deel' }, { t: 'Daan haalt een lange tak.', f: 'verkeerdeplek' }],
        bw: [2, 1], hint: '', uitleg: 'Noor bindt de takken vast met een touw. Nu blijft de hut staan.' }
    ] },

  { id: 'toets-12-3', thema: 'toets', niv: 2, toets: 1, nr: 3, titel: 'De moestuin van opa', pic: '🥕',
    al: [
      ['Mijn opa heeft een moestuin.', 'In de lente zaait hij worteltjes en sla.', 'Ik help hem vaak.', 'Ik mag water geven met de gieter.'],
      ['Na een paar weken komen er kleine plantjes op.', 'Opa haalt het onkruid weg.', '"Dat pikt het water van mijn plantjes", zegt hij.'],
      ['In de zomer is alles groot.', 'Ik trek een wortel uit de grond.', 'Hij is oranje en zit vol aarde.', 'Thuis wassen we hem, en dan eet ik hem op.', 'Hij is zoet en lekker knapperig.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wat is onkruid?',
        o: [{ t: 'Plantjes die je niet wilt in je tuin', ok: 1 }, { t: 'Een soort wortel', f: 'verkeerdeplek' }, { t: 'Water voor de plantjes', f: 'eigen' }],
        bw: [1, 2], hint: '', uitleg: 'Onkruid pikt het water van de plantjes. Opa wil het niet in zijn tuin.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Opa zegt: "Dat pikt het water." Klik op wat "Dat" is.',
        ok: [[1, 1, 'onkruid']], al: 1, hint: '', uitleg: '"Dat" is het onkruid.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Opa zaait in de winter.', ok: 'niet', bw: [0, 1],
        hint: '', uitleg: 'Opa zaait in de lente.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat gebeurt er als laatste?',
        o: [{ t: 'Ik eet een wortel op.', ok: 1 }, { t: 'Opa zaait.', f: 'structuur' }, { t: 'Opa haalt onkruid weg.', f: 'structuur' }],
        bw: [2, 3], hint: '', uitleg: 'Eerst zaait opa, dan haalt hij onkruid weg en in de zomer eet ik een wortel op.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom wassen we de wortel? Klik op de zin.',
        ok: [[2, 2]], al: 2, hint: '', uitleg: 'De wortel zit vol aarde. Daarom wassen we hem eerst.' }
    ] },

  // ---------- Toets groep 4 -> 5 (teksten op niveau 3) ----------
  { id: 'toets-23-1', thema: 'toets', niv: 3, toets: 2, nr: 1, titel: 'Licht langs de kust',
    al: [
      ['Langs de kust van Nederland staan vuurtorens.', 'Het zijn hoge torens met een sterke lamp bovenin.', 'Vroeger waren ze heel belangrijk voor schepen.'],
      ['In het donker kan een kapitein de kust niet goed zien.', 'Er liggen ook gevaarlijke zandbanken in zee.', 'Het licht van de vuurtoren waarschuwt hem: hier is land, pas op!'],
      ['Elke vuurtoren heeft een eigen ritme van flitsen.', 'De ene flitst snel, de andere langzaam.', 'Zo weet de kapitein welke vuurtoren hij ziet.', 'Dan weet hij ook waar zijn schip is.'],
      ['Nu hebben schepen een computer die precies weet waar ze varen.', 'Toch branden veel vuurtorens nog steeds.', 'Als de computer kapotgaat, is het licht een goede hulp.', 'Op Terschelling staat de Brandaris, een van de oudste vuurtorens van Nederland.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat alinea 3 vooral over?',
        o: [{ t: 'Hoe je vuurtorens uit elkaar houdt', ok: 1 }, { t: 'Waarom schepen een computer hebben', f: 'verkeerdeplek' }, { t: 'Hoe hoog een vuurtoren is', f: 'eigen' }, { t: 'Waar de Brandaris staat', f: 'verkeerdeplek' }],
        hint: '', uitleg: 'Alinea 3 vertelt dat elke vuurtoren een eigen ritme heeft. Zo weet de kapitein welke vuurtoren hij ziet.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "waarschuwt hem". Klik op het woord waar "hem" naar verwijst.',
        ok: [[1, 0, 'kapitein']], al: 1, hint: '', uitleg: '"hem" is de kapitein van het schip.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 4?', plek: [3, 1], woord: 'Toch',
        o: [{ t: 'Toch', ok: 1 }, { t: 'Daarom', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: '', uitleg: 'Schepen hebben een computer, maar de vuurtorens branden nog. Dat is een tegenstelling, dus "Toch".' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waarom vuurtorens nog nodig zijn.',
        ok: [[3, 2]], al: 3, hint: '', uitleg: 'Als de computer kapotgaat, kan de kapitein het licht nog gebruiken.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Alle vuurtorens flitsen op dezelfde manier.', ok: 'niet', bw: [2, 0],
        hint: '', uitleg: 'Elke vuurtoren heeft een eigen ritme van flitsen.' }
    ] },

  { id: 'toets-23-2', thema: 'toets', niv: 3, toets: 2, nr: 2, titel: 'Waar is Pluis?',
    al: [
      ['Sem heeft een knuffelkonijn dat Pluis heet.', 'Zonder Pluis kan hij niet slapen.', 'Op een avond ligt Sem in bed, maar Pluis is er niet.', 'Sem zoekt onder zijn kussen en onder het bed.', 'Niets.', 'Sem wordt verdrietig.'],
      ['Mama helpt mee zoeken.', 'Ze kijken in de badkamer en in de woonkamer.', '"Waar was je vanmiddag?" vraagt mama.', '"Bij Lotte", zegt Sem.', '"We speelden in de tuin."', '"Daar had ik hem voor het laatst."'],
      ['Mama belt de moeder van Lotte.', 'Even later komt Lotte met haar vader aanlopen.', 'Ze houdt een vies, nat konijn vast.', '"Hij lag in de zandbak", zegt ze.', 'Sem lacht.', 'Morgen gaat Pluis in de wasmachine, maar vannacht slaapt hij gewoon bij Sem.', 'Welterusten, Pluis!']
    ],
    vragen: [
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze houdt een vies, nat konijn vast." Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 1, 'lotte']], al: 2, hint: '', uitleg: '"Ze" is Lotte. Zij komt met haar vader aanlopen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Sem kan ook goed slapen zonder Pluis.', ok: 'niet', bw: [0, 1],
        hint: '', uitleg: 'Er staat: "Zonder Pluis kan hij niet slapen."' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom vraagt mama waar Sem vanmiddag was?',
        o: [{ t: 'Daar kan Pluis gebleven zijn.', ok: 1 }, { t: 'Ze wil weten of hij huiswerk had.', f: 'eigen' }, { t: 'Sem moet nog naar Lotte.', f: 'eigen' }, { t: 'Mama is boos op Sem.', f: 'eigen' }],
        bw: [1, 2], hint: '', uitleg: 'Mama denkt na: waar was Pluis voor het laatst? Misschien ligt hij nog bij Lotte.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op een zin waarin het probleem wordt opgelost.',
        ok: [[2, 2], [2, 3]], al: 2, hint: '', uitleg: 'Lotte brengt Pluis terug: hij lag in de zandbak. Zo is het probleem opgelost.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "aanlopen" in alinea 3?',
        o: [{ t: 'Lopend aankomen', ok: 1 }, { t: 'Tegen iets aan botsen', f: 'letterlijk' }, { t: 'Hard wegrennen', f: 'omgekeerd' }, { t: 'Een rondje lopen', f: 'eigen' }],
        bw: [2, 1], hint: '', uitleg: 'Lotte en haar vader komen lopend naar het huis van Sem.' }
    ] },

  { id: 'toets-23-3', thema: 'toets', niv: 3, toets: 2, nr: 3, titel: 'Waarom heeft een kat snorharen?',
    al: [
      ['Een kat heeft lange, stevige haren naast zijn neus.', 'Dat zijn zijn snorharen.', 'Ze zijn niet alleen mooi, maar ook heel handig.'],
      ['Met zijn snorharen voelt een kat de kleinste trillingen in de lucht.', 'Zo merkt hij in het donker of er iets in de buurt is.', 'Ook kan hij voelen of hij door een opening past.', 'Raken zijn snorharen de kanten, dan weet hij dat het krap wordt.'],
      ['Je mag de snorharen van een kat nooit knippen.', 'Zonder snorharen raakt een kat in de war.', 'Hij kan dan minder goed voelen waar hij loopt.'],
      ['Ook honden, muizen en zeehonden hebben snorharen.', 'Een zeehond voelt er zelfs vissen mee in donker water.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wat snorharen zijn.',
        ok: [[0, 0], [0, 1]], al: 0, hint: '', uitleg: 'Snorharen zijn de lange, stevige haren naast de neus van een kat.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 2?', plek: [1, 1], woord: 'Zo',
        o: [{ t: 'Zo', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: '', uitleg: 'Door de trillingen te voelen, merkt de kat wat er is. "Zo" laat zien hoe dat gaat.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Ze zijn niet alleen mooi". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[0, 1, 'snorharen'], [0, 0, 'haren']], al: 0, hint: '', uitleg: '"Ze" verwijst naar de snorharen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Je kunt de snorharen van een kat het best kort knippen.', ok: 'niet', bw: [2, 0],
        hint: '', uitleg: 'Er staat dat je de snorharen nooit mag knippen.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zijn snorharen handig voor een zeehond?',
        o: [{ t: 'Hij vindt er vissen mee in donker water.', ok: 1 }, { t: 'Hij kan er beter mee zwemmen.', f: 'eigen' }, { t: 'Ze houden hem warm.', f: 'eigen' }, { t: 'Hij past er beter mee door een opening.', f: 'verkeerdeplek' }],
        bw: [3, 1], hint: '', uitleg: 'Een zeehond voelt met zijn snorharen vissen, ook als het water donker is.' }
    ] }
);

// ===================== Niveautoetsen: 4 -> 5 en 5 -> 6 =====================
BL_TEKSTEN.push(
  // ---------- Toets groep 6 -> 7 (teksten op niveau 5) ----------
  { id: 'toets-45-1', thema: 'toets', niv: 5, toets: 4, nr: 1, titel: 'Hoe de tulp naar Nederland kwam',
    al: [
      ['De tulp is misschien wel de bekendste bloem van Nederland.', 'Toch komt hij hier oorspronkelijk niet vandaan.', 'Wilde tulpen groeien in de bergen van Centraal-Azië.', 'In het Ottomaanse Rijk, waar nu Turkije ligt, werden ze al eeuwenlang gekweekt.', 'Het woord tulp komt waarschijnlijk van een Turks woord voor tulband.'],
      ['In de zestiende eeuw kwamen de eerste tulpenbollen naar West-Europa.', 'De plantkundige Carolus Clusius plantte in 1593 tulpen in de hortus van Leiden.', 'Al snel wilden rijke mensen ook zo\'n bijzondere bloem in hun tuin.'],
      ['Rond 1636 werden sommige tulpenbollen onvoorstelbaar duur.', 'Mensen kochten bollen niet meer om ze te planten, maar om ze later duurder door te verkopen.', 'Voor één bol van een zeldzame soort werd soms meer betaald dan voor een huis.', 'In februari 1637 stortte die handel plotseling in.', 'Veel kopers bleven achter met bollen die bijna niets meer waard waren.', 'Hoe groot de schade echt was, daarover zijn historici het niet eens.'],
      ['Nu is Nederland de grootste tulpenkweker ter wereld.', 'Elk voorjaar komen er toeristen uit alle landen om de bloeiende bollenvelden te zien.', 'Er bloeien dan miljoenen tulpen in alle kleuren.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?',
        o: [{ t: 'In de volgorde van de tijd', ok: 1 }, { t: 'Als probleem en oplossing', f: 'structuur' }, { t: 'Als mening met argumenten', f: 'structuur' }, { t: 'Als vergelijking van twee bloemen', f: 'structuur' }],
        hint: '', uitleg: 'De tekst volgt de tijd: eerst de wilde tulp, dan 1593, dan 1636 en 1637 en ten slotte nu.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Toch komt hij hier oorspronkelijk niet vandaan." Klik op het woord waar "hij" naar verwijst.',
        ok: [[0, 0, 'tulp']], al: 0, hint: '', uitleg: '"hij" verwijst naar de tulp.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "stortte die handel plotseling in"?',
        o: [{ t: 'De handel hield ineens op en de prijzen zakten.', ok: 1 }, { t: 'Er werden ineens heel veel bollen geplant.', f: 'eigen' }, { t: 'De bollen vielen op de grond.', f: 'letterlijk' }, { t: 'De prijzen gingen nog verder omhoog.', f: 'omgekeerd' }],
        bw: [2, 3], hint: '', uitleg: 'Na het instorten waren de bollen bijna niets meer waard. De handel hield dus ineens op.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien dat niet alles over deze geschiedenis zeker is.',
        ok: [[2, 5]], al: 2, hint: '', uitleg: 'Historici zijn het niet eens over hoe groot de schade was. Dat deel is dus niet zeker.' },
      { vh: 'infereren', vorm: 'wn', v: 'Wie een bol kocht om hem door te verkopen, wilde er vooral geld mee verdienen.', ok: 'waar', bw: [2, 1],
        hint: '', uitleg: 'Ze kochten de bollen om ze later duurder te verkopen. Ze wilden er dus geld aan verdienen.' }
    ] },

  { id: 'toets-45-2', thema: 'toets', niv: 5, toets: 4, nr: 2, titel: 'Huiswerk in groep 7? Graag!',
    al: [
      ['Op mijn school krijgen we in groep 7 bijna geen huiswerk.', 'Veel kinderen vinden dat heerlijk.', 'Ik niet.', 'Ik vind dat je op de basisschool best wat huiswerk mag krijgen.', 'Daar heb ik twee goede redenen voor.'],
      ['Mijn eerste argument: volgend jaar ga ik naar de middelbare school.', 'Daar krijg je bijna elke dag huiswerk.', 'Als je dat nooit hebt geoefend, is dat een grote stap.', 'Mijn neef zat in de brugklas de eerste weken elke avond te huilen boven zijn agenda.', 'Dat wil ik zelf graag voorkomen.'],
      ['Mijn tweede argument: thuis oefenen helpt om dingen beter te onthouden.', 'Woordjes of tafels herhaal je makkelijk even aan de keukentafel.', 'Hoe vaker je iets herhaalt, hoe beter je het onthoudt.'],
      ['Natuurlijk zijn er ook nadelen.', 'Sommige kinderen hebben thuis geen rustige plek of niemand die kan helpen.', 'Dat is oneerlijk.', 'Daarom moet het huiswerk kort zijn, en moet je het ook op school kunnen maken.', 'Dan kan iedereen meedoen.'],
      ['Een klein beetje huiswerk per week: wat mij betreft beginnen we morgen!', 'Wie doet er mee?']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met het standpunt van de schrijver.',
        ok: [[0, 3]], al: 0, hint: '', uitleg: 'Het standpunt is: "Ik vind dat je op de basisschool best wat huiswerk mag krijgen."' },
      { vh: 'kritisch', vorm: 'mc', v: 'Met welk voorbeeld maakt de schrijver het eerste argument sterker?',
        o: [{ t: 'Het verhaal over de neef in de brugklas', ok: 1 }, { t: 'Woordjes herhalen aan de keukentafel', f: 'verkeerdeplek' }, { t: 'Kinderen zonder rustige plek', f: 'verkeerdeplek' }, { t: 'Kinderen die weinig huiswerk heerlijk vinden', f: 'deel' }],
        bw: [1, 3], hint: '', uitleg: 'Het eerste argument gaat over de stap naar de middelbare school. Het voorbeeld van de neef laat zien hoe groot die stap kan zijn.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 4 op het woord dat een gevolg aangeeft.',
        ok: [[3, 3, 'daarom']], al: 3, hint: '', uitleg: 'Omdat het oneerlijk is, moet het huiswerk kort zijn. "Daarom" laat dat gevolg zien.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 4 staat: "Dat is oneerlijk." Wat is oneerlijk?',
        o: [{ t: 'Niet alle kinderen hebben thuis een rustige plek of hulp.', ok: 1 }, { t: 'Kinderen krijgen te veel huiswerk.', f: 'eigen' }, { t: 'De neef moest huilen.', f: 'verkeerdeplek' }, { t: 'Kinderen in groep 7 krijgen bijna geen huiswerk.', f: 'verkeerdeplek' }],
        bw: [3, 1], hint: '', uitleg: '"Dat" verwijst naar de zin ervoor: sommige kinderen hebben thuis geen rustige plek of hulp.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De schrijver vindt dat kinderen elke avond lang huiswerk moeten maken.', ok: 'niet', bw: [3, 3],
        hint: '', uitleg: 'De schrijver wil een klein beetje huiswerk, en dat moet kort zijn.' }
    ] },

  { id: 'toets-45-3', thema: 'toets', niv: 5, toets: 4, nr: 3, titel: 'Een schimmel die levens redde',
    al: [
      ['In 1928 ging de Schotse onderzoeker Alexander Fleming op vakantie.', 'In zijn lab liet hij schaaltjes staan waarin hij bacteriën kweekte.', 'Hij was niet de netste onderzoeker.', 'Er stond van alles door elkaar op zijn werktafel.'],
      ['Toen hij terugkwam, zag hij iets vreemds.', 'Op een van de schaaltjes groeide een schimmel.', 'Rond die schimmel waren de bacteriën verdwenen.', 'Fleming begreep dat de schimmel een stof maakte die bacteriën doodt.', 'Hij noemde die stof penicilline.', 'Die naam komt van de naam van de schimmel: Penicillium.'],
      ['Toch duurde het nog meer dan tien jaar voordat er een medicijn van werd gemaakt.', 'Andere onderzoekers, zoals Howard Florey en Ernst Chain, ontdekten hoe je genoeg penicilline kon maken.', 'Tijdens de Tweede Wereldoorlog redde het medicijn het leven van veel gewonde soldaten.', 'In 1945 kregen Fleming, Florey en Chain samen de Nobelprijs.', 'Penicilline wordt vaak een van de belangrijkste ontdekkingen van de twintigste eeuw genoemd.'],
      ['Penicilline was het eerste antibioticum.', 'Maar artsen schrijven antibiotica niet zomaar voor.', 'Als ze te vaak worden gebruikt, raken bacteriën eraan gewend en werken ze niet meer.', 'Gebruik ze daarom alleen als de dokter het zegt.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat penicilline doet.',
        ok: [[1, 3]], al: 1, hint: '', uitleg: 'Penicilline is een stof uit een schimmel die bacteriën doodt.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom vertelt de schrijver dat Fleming "niet de netste onderzoeker" was?',
        o: [{ t: 'Daardoor bleven de schaaltjes staan en kon er schimmel op groeien.', ok: 1 }, { t: 'De schrijver wil Fleming belachelijk maken.', f: 'kritisch' }, { t: 'Daardoor kreeg Fleming geen Nobelprijs.', f: 'omgekeerd' }, { t: 'Onderzoekers moeten altijd slordig zijn.', f: 'eigen' }],
        bw: [0, 1], hint: '', uitleg: 'Omdat Fleming de schaaltjes liet staan, kon er een schimmel op groeien. Zo deed hij zijn ontdekking.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "werken ze niet meer". Klik op het woord waar "ze" naar verwijst.',
        ok: [[3, 1, 'antibiotica']], al: 3, hint: '', uitleg: '"ze" verwijst naar de antibiotica: die werken niet meer als bacteriën eraan gewend raken.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Fleming maakte het medicijn penicilline helemaal alleen.', ok: 'niet', bw: [2, 1],
        hint: '', uitleg: 'Florey en Chain ontdekten hoe je genoeg penicilline kon maken. Fleming deed het dus niet alleen.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat het woord "Toch" aan het begin van alinea 3 zien?',
        o: [{ t: 'Je verwacht dat het snel ging, maar het duurde lang.', ok: 1 }, { t: 'Het medicijn kwam er meteen.', f: 'omgekeerd' }, { t: 'Er volgt een voorbeeld.', f: 'signaal' }, { t: 'Er volgt een oorzaak.', f: 'signaal' }],
        bw: [2, 0], hint: '', uitleg: 'Na de ontdekking verwacht je snel een medicijn. "Toch" laat zien dat het anders ging: het duurde meer dan tien jaar.' }
    ] },

  // ---------- Toets groep 7 -> 8 (teksten op niveau 6) ----------
  { id: 'toets-56-1', thema: 'toets', niv: 6, toets: 5, nr: 1, titel: 'Een dijk dwars door de zee',
    al: [
      ['Wie over de Afsluitdijk rijdt, ziet aan de ene kant de Waddenzee en aan de andere kant het IJsselmeer.', 'Maar ongeveer honderd jaar geleden was daar nog geen dijk.', 'Het water heette toen de Zuiderzee, en die stond in open verbinding met de Noordzee.', 'Hoe is die dijk daar gekomen?'],
      ['De Zuiderzee was gevaarlijk.', 'Bij zware stormen overstroomden steeds weer dorpen en steden langs de kust.', 'Na een grote overstroming in 1916 besloot de regering dat er iets moest gebeuren.', 'Het plan kwam van de ingenieur Cornelis Lely, die al jaren eerder had uitgerekend hoe je de Zuiderzee kon afsluiten.', 'Lely was toen minister.'],
      ['In 1927 begon de bouw.', 'Duizenden arbeiders werkten met keileem, zand en basalt.', 'Op 28 mei 1932 werd het laatste gat gedicht.', 'De dijk is ongeveer 32 kilometer lang.', 'Achter de dijk veranderde de zoute Zuiderzee langzaam in het zoete IJsselmeer.', 'Zo kreeg Nederland er een groot zoetwatermeer bij.'],
      ['Niet iedereen was blij.', 'Vissers in plaatsen als Volendam en Urk vingen veel minder vis, omdat zeevissen zoals haring uit het zoete water verdwenen.', 'Voor hen betekende de dijk het einde van een oude manier van leven.'],
      ['Inmiddels is de dijk flink versterkt, omdat de zeespiegel stijgt.', 'Ook zijn er speciale doorgangen gemaakt, zodat vissen weer van zout naar zoet water kunnen zwemmen.', 'Zo blijft de dijk ook in de toekomst een belangrijke bescherming tegen de zee.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke alinea vertelt waarom de dijk werd gebouwd?',
        o: [{ t: 'Alinea 2', ok: 1 }, { t: 'Alinea 3', f: 'structuur' }, { t: 'Alinea 4', f: 'structuur' }, { t: 'Alinea 5', f: 'structuur' }],
        hint: '', uitleg: 'Alinea 2 vertelt over de overstromingen en het besluit van de regering. Dat is de reden voor de dijk.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin die laat zien dat de dijk ook een nadeel had.',
        ok: [[3, 1], [3, 2]], al: 3, hint: '', uitleg: 'Voor de vissers was de dijk slecht nieuws: zij vingen veel minder vis.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Voor hen betekende de dijk het einde". Klik op het woord waar "hen" naar verwijst.',
        ok: [[3, 1, 'vissers']], al: 3, hint: '', uitleg: '"hen" verwijst naar de vissers uit plaatsen als Volendam en Urk.' },
      { vh: 'infereren', vorm: 'wn', v: 'Haring kan niet goed in zoet water leven.', ok: 'waar', bw: [3, 1],
        hint: '', uitleg: 'Toen het water zoet werd, verdwenen zeevissen zoals haring. Haring heeft dus zout water nodig.' },
      { vh: 'signaal', vorm: 'mc', v: 'Welk verband geeft het woord "omdat" in alinea 5 aan?',
        o: [{ t: 'Een reden', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een tijd', f: 'signaal' }, { t: 'Een voorwaarde', f: 'signaal' }],
        bw: [4, 0], hint: '', uitleg: 'De dijk is versterkt, omdat de zeespiegel stijgt. Na "omdat" volgt de reden.' }
    ] },

  { id: 'toets-56-2', thema: 'toets', niv: 6, toets: 5, nr: 2, titel: 'Een schooluniform: goed idee?',
    al: [
      ['In Engeland dragen bijna alle leerlingen een schooluniform.', 'In Nederland is dat heel zeldzaam.', 'Toch duikt de discussie hier af en toe op: zou een uniform ook voor Nederlandse scholen een goed idee zijn?', 'Hieronder zetten we de argumenten op een rij.'],
      ['Voorstanders zeggen dat een uniform pesten tegengaat.', 'Niemand kan dan nog worden uitgelachen om kleding die niet van een duur merk is.', 'Ook zou je je meer onderdeel van de school voelen.', 'Ouders hoeven bovendien niet elke ochtend met hun kinderen te discussiëren over wat ze aantrekken.', 'Iedereen ziet er dan hetzelfde uit, of je ouders nu veel of weinig geld hebben.'],
      ['Tegenstanders vinden dat kinderen zich met hun kleding juist mogen uiten.', 'Wat je draagt, laat zien wie je bent.', 'Ze wijzen er ook op dat er genoeg andere dingen overblijven om te pesten, zoals schoenen, tassen of telefoons.', 'Bovendien kost een uniform geld, en dat moeten ouders betalen.', 'Sommige tegenstanders vinden een uniform ook gewoon ouderwets.'],
      ['Onderzoek geeft geen duidelijk antwoord.', 'Sommige onderzoeken vinden een klein positief effect op de sfeer in de klas, andere vinden helemaal geen verschil.', 'Wat het beste werkt, verschilt waarschijnlijk per school.'],
      ['Wat vind jij?', 'Misschien is er een middenweg, zoals een schoolshirt dat je alleen bij uitstapjes draagt.', 'Dan voel je je een team, maar kies je de rest van de week zelf je kleren.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Argumenten voor', 'Argumenten tegen', 'Wat onderzoek zegt'],
        hint: '', uitleg: 'Alinea 2 geeft de argumenten van voorstanders, alinea 3 die van tegenstanders en alinea 4 vertelt wat onderzoek zegt.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Kiest de schrijver een kant?',
        o: [{ t: 'Nee, de schrijver geeft voor- en nadelen.', ok: 1 }, { t: 'Ja, de schrijver is voor een uniform.', f: 'kritisch' }, { t: 'Ja, de schrijver is tegen een uniform.', f: 'kritisch' }, { t: 'De schrijver vertelt alleen over Engeland.', f: 'deel' }],
        hint: '', uitleg: 'De schrijver laat voorstanders en tegenstanders aan het woord en kiest niet voor of tegen. Aan het eind vraagt de schrijver wat jij vindt en noemt een mogelijke middenweg.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze wijzen er ook op". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 0, 'tegenstanders']], al: 2, hint: '', uitleg: '"Ze" verwijst naar de tegenstanders.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op het argument van tegenstanders dat ingaat tegen een argument van voorstanders.',
        ok: [[2, 2]], al: 2, hint: '', uitleg: 'Voorstanders zeggen dat een uniform pesten tegengaat. Tegenstanders zeggen dat er genoeg andere dingen overblijven om te pesten.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Volgens onderzoek zorgt een uniform altijd voor minder pesten.', ok: 'niet', bw: [3, 1],
        hint: '', uitleg: 'Onderzoek geeft geen duidelijk antwoord: soms een klein effect, soms helemaal geen verschil.' }
    ] },

  { id: 'toets-56-3', thema: 'toets', niv: 6, toets: 5, nr: 3, titel: 'Zien met je oren',
    al: [
      ['Op een zomeravond schieten er soms kleine schaduwen langs de lantaarnpaal.', 'Dat zijn vleermuizen op jacht.', 'In het donker vangen ze honderden muggen en motten per nacht.', 'Maar hoe vinden ze hun prooi als er bijna geen licht is?', 'Toch vliegen ze bijna nooit ergens tegenaan.'],
      ['Het antwoord is echolocatie.', 'Een vleermuis stoot heel hoge geluiden uit, zo hoog dat mensen ze niet kunnen horen.', 'Die geluiden kaatsen terug als ze iets raken, bijvoorbeeld een mug of een boom.', 'Aan de echo hoort de vleermuis hoe ver weg iets is, hoe groot het is en zelfs welke kant het op beweegt.'],
      ['Vlak voordat een vleermuis een insect grijpt, roept hij heel snel achter elkaar.', 'Zo weet hij op het laatste moment precies waar zijn prooi is.', 'Sommige motten hebben daar weer iets op gevonden: ze horen de vleermuis aankomen en laten zich op tijd vallen.', 'Zo gaat de strijd tussen jager en prooi steeds verder.'],
      ['Mensen hebben het idee van echolocatie nagedaan.', 'Schepen gebruiken sonar om de diepte van het water te meten, en sommige auto\'s piepen als je achteruit te dicht bij een muur komt.', 'Er zijn zelfs blinde mensen die leren klikken met hun tong, zodat ze aan de echo horen waar dingen staan.'],
      ['In Nederland leven ongeveer twintig soorten vleermuizen.', 'Ze zijn allemaal beschermd.', 'Je mag ze dus niet storen en hun verblijfplaatsen niet weghalen.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op een zin die uitlegt hoe echolocatie werkt.',
        ok: [[1, 1], [1, 2], [1, 3]], al: 1, hint: '', uitleg: 'De vleermuis maakt hoge geluiden, die terugkaatsen. Aan de echo hoort hij waar iets is.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 3 staat: "Sommige motten hebben daar weer iets op gevonden." Waarop?',
        o: [{ t: 'Op de snelle roep van de vleermuis vlak voor het grijpen', ok: 1 }, { t: 'Op het licht van de lantaarnpaal', f: 'verkeerdeplek' }, { t: 'Op de sonar van schepen', f: 'verkeerdeplek' }, { t: 'Op blinde mensen die klikken', f: 'verkeerdeplek' }],
        bw: [2, 0], hint: '', uitleg: '"daar" verwijst naar het snelle roepen van de vleermuis vlak voor hij een insect grijpt.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een mot die zich laat vallen, heeft meer kans om niet opgegeten te worden.', ok: 'waar', bw: [2, 2],
        hint: '', uitleg: 'De mot laat zich op tijd vallen. Zo ontsnapt hij aan de vleermuis.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 2 op het woord dat een voorbeeld aankondigt.',
        ok: [[1, 2, 'bijvoorbeeld']], al: 1, hint: '', uitleg: 'Na "bijvoorbeeld" volgen voorbeelden: een mug of een boom.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de belangrijkste gedachte van de tekst?',
        o: [{ t: 'Vleermuizen vinden hun prooi in het donker met behulp van geluid.', ok: 1 }, { t: 'Vleermuizen zijn beschermd in Nederland.', f: 'deel' }, { t: 'Schepen gebruiken sonar.', f: 'deel' }, { t: 'Motten zijn slimmer dan vleermuizen.', f: 'eigen' }],
        hint: '', uitleg: 'De hele tekst gaat over echolocatie: hoe vleermuizen met geluid hun prooi vinden. De rest zijn details.' }
    ] }
);

// ===================== Instaptoets: één tekst per niveau, 5 vragen, geen hints =====================
// Start op het niveau van de groep. 4 of 5 goed: nog een tekst een niveau hoger. 2 of minder: een niveau lager beginnen.
BL_TEKSTEN.push(
  { id: 'instap-1', thema: 'instap', niv: 1, instap: true, nr: 1, titel: 'De poes van Fien', pic: '🐱',
    al: [
      ['Fien heeft een poes.', 'De poes heet Mies.', 'Mies is wit met zwart.'],
      ['Mies slaapt graag.', 'Ze ligt dan op het bed van Fien.', 'Maar als Fien met een bal speelt, is Mies snel wakker.'],
      ['Mies rent naar de bal.', 'Ze tikt hem weg met haar poot.', 'Fien lacht.', 'Wat een gekke poes!']
    ],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Mies is helemaal wit.', ok: 'niet', bw: [0, 2],
        hint: '', uitleg: 'Er staat: "Mies is wit met zwart."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie is "Ze"? Klik op dat woord.',
        ok: [[1, 0, 'mies']], al: 1, hint: '', uitleg: '"Ze" is Mies, de poes.' },
      { vh: 'woord', vorm: 'mc', v: 'Waar slaapt Mies graag?',
        o: [{ t: 'Op het bed van Fien', ok: 1 }, { t: 'In de tuin', f: 'eigen' }, { t: 'Op de bal', f: 'verkeerdeplek' }],
        bw: [1, 1], hint: '', uitleg: 'Mies ligt graag op het bed van Fien.' },
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Wanneer is Mies snel wakker? Klik op de zin.',
        ok: [[1, 2]], al: 1, hint: '', uitleg: 'Als Fien met een bal speelt, is Mies snel wakker.' },
      { vh: 'infereren', vorm: 'mc', v: 'Hoe vindt Fien het spel?',
        o: [{ t: 'Leuk', ok: 1 }, { t: 'Eng', f: 'eigen' }, { t: 'Saai', f: 'omgekeerd' }],
        bw: [2, 2], hint: '', uitleg: 'Fien lacht. Ze vindt het dus leuk.' }
    ] },

  { id: 'instap-2', thema: 'instap', niv: 2, instap: true, nr: 1, titel: 'Vroeg op bij de bakker', pic: '🥖',
    al: [
      ['Bakker Ahmed staat elke dag om vier uur op.', 'Dan is het nog donker buiten.', 'Iedereen slaapt nog, maar Ahmed gaat aan het werk.'],
      ['Eerst maakt hij het deeg.', 'Hij doet meel, water, zout en gist in een grote bak.', 'De machine kneedt alles door elkaar.', 'Daarna moet het deeg rusten.', 'Het wordt dan groter.'],
      ['Om zes uur gaan de broden de oven in.', 'De hele winkel ruikt lekker.', 'Om zeven uur komen de eerste klanten.', 'Zij willen vers brood voor bij het ontbijt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Wat doet Ahmed als eerste? Klik op de zin.',
        ok: [[1, 0]], al: 1, hint: '', uitleg: 'Er staat: "Eerst maakt hij het deeg."' },
      { vh: 'bewaken', vorm: 'wn', v: 'Ahmed staat op als het al licht is.', ok: 'niet', bw: [0, 1],
        hint: '', uitleg: 'Om vier uur is het nog donker buiten.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie zijn "Zij" in het laatste stukje? Klik erop.',
        ok: [[2, 2, 'klanten']], al: 2, hint: '', uitleg: '"Zij" zijn de klanten. Zij willen vers brood.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom staat Ahmed zo vroeg op?',
        o: [{ t: 'Het brood moet klaar zijn als de klanten komen.', ok: 1 }, { t: 'Hij kan niet slapen.', f: 'eigen' }, { t: 'De oven is dan warm.', f: 'eigen' }],
        bw: [2, 3], hint: '', uitleg: 'Het deeg moet rusten en bakken. Om zeven uur willen de klanten al vers brood.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat doet een machine die "kneedt"?',
        o: [{ t: 'Hij mengt en drukt het deeg.', ok: 1 }, { t: 'Hij bakt het brood.', f: 'verkeerdeplek' }, { t: 'Hij snijdt het brood.', f: 'eigen' }],
        bw: [1, 2], hint: '', uitleg: 'Kneden is het deeg goed door elkaar mengen en drukken.' }
    ] },

  { id: 'instap-3', thema: 'instap', niv: 3, instap: true, nr: 1, titel: 'Waarom vallen bladeren in de herfst?',
    al: [
      ['In de herfst worden veel bladeren geel, oranje of rood.', 'Daarna vallen ze van de bomen.', 'Maar waarom gebeurt dat eigenlijk?'],
      ['In de zomer maakt een boom met zijn bladeren voedsel.', 'Daar heeft hij zonlicht en water voor nodig.', 'De groene kleur komt van een stof in het blad.', 'Die stof heet bladgroen.'],
      ['In de winter is er weinig licht en is het koud.', 'Dan kan de boom geen voedsel meer maken.', 'Bovendien verliest hij via zijn bladeren veel water.', 'Daarom laat hij ze los.', 'Eerst haalt de boom nog nuttige stoffen uit het blad terug.', 'Zo verdwijnt het bladgroen, en zie je andere kleuren.'],
      ['In de lente krijgt de boom nieuwe bladeren.', 'Dan begint alles opnieuw.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst beantwoordt.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'De tekst legt uit waarom bladeren in de herfst vallen.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is bladgroen?',
        o: [{ t: 'Een stof die het blad groen maakt', ok: 1 }, { t: 'Een soort boom', f: 'eigen' }, { t: 'Voedsel voor de boom', f: 'verkeerdeplek' }, { t: 'Een blad in de herfst', f: 'eigen' }],
        bw: [1, 3], hint: '', uitleg: 'De groene kleur komt van een stof in het blad. Die stof heet bladgroen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Daarom laat hij ze los." Klik op het woord waar "ze" naar verwijst.',
        ok: [[2, 2, 'bladeren']], al: 2, hint: '', uitleg: '"ze" verwijst naar de bladeren.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat het woord "Bovendien" in alinea 3 zien?',
        o: [{ t: 'Er komt nog een reden bij.', ok: 1 }, { t: 'Er komt een tegenstelling.', f: 'signaal' }, { t: 'Er komt een voorbeeld.', f: 'signaal' }, { t: 'Er komt een tijd.', f: 'signaal' }],
        bw: [2, 2], hint: '', uitleg: 'Er is al een reden: de boom kan geen voedsel maken. "Bovendien" voegt een tweede reden toe.' },
      { vh: 'infereren', vorm: 'wn', v: 'Zonder bladgroen kun je de andere kleuren in het blad zien.', ok: 'waar', bw: [2, 5],
        hint: '', uitleg: 'Het bladgroen verdwijnt, en dan zie je andere kleuren, zoals geel en oranje.' }
    ] },

  { id: 'instap-4', thema: 'instap', niv: 4, instap: true, nr: 1, titel: 'Twaalf seconden in de lucht',
    al: [
      ['Al eeuwenlang droomden mensen ervan om te vliegen zoals vogels.', 'Sommigen bouwden vleugels van veren en sprongen ermee van een toren.', 'Dat liep meestal slecht af.'],
      ['De Amerikaanse broers Wilbur en Orville Wright pakten het anders aan.', 'Ze hadden een fietsenwinkel en waren handig met techniek.', 'Eerst deden ze jarenlang proeven met vliegers en zweefvliegtuigen.', 'Zo leerden ze hoe je een vliegtuig in balans houdt en bestuurt.'],
      ['Op 17 december 1903 was het zover.', 'Orville lag op de onderste vleugel van hun vliegtuig, de Flyer.', 'Een kleine motor draaide de propellers rond.', 'Het toestel kwam los van de grond en vloog twaalf seconden lang.', 'Het legde ongeveer 37 meter af.', 'Dat lijkt weinig, maar het was de eerste keer dat een vliegtuig met een motor bestuurbaar door de lucht vloog.'],
      ['Nu vliegen er elke dag duizenden vliegtuigen over de hele wereld.', 'Een vliegtuig is soms al langer dan die eerste vlucht.']
    ],
    vragen: [
      { vh: 'signaal', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe de broers zich voorbereidden.',
        ok: [[1, 2]], al: 1, hint: '', uitleg: 'Eerst deden ze jarenlang proeven met vliegers en zweefvliegtuigen.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom vertelt de schrijver over mensen met vleugels van veren?',
        o: [{ t: 'Om te laten zien dat vliegen niet makkelijk was', ok: 1 }, { t: 'Om uit te leggen hoe vogels vliegen', f: 'eigen' }, { t: 'Omdat de broers Wright dat ook deden', f: 'omgekeerd' }, { t: 'Omdat veren licht zijn', f: 'letterlijk' }],
        bw: [0, 2], hint: '', uitleg: 'Die pogingen liepen slecht af. Zo zie je dat vliegen heel moeilijk was, en dat de broers het slimmer aanpakten.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Ze hadden een fietsenwinkel". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[1, 0, 'broers']], al: 1, hint: '', uitleg: '"Ze" verwijst naar de broers Wilbur en Orville Wright.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De eerste vlucht van de Flyer duurde ruim een minuut.', ok: 'niet', bw: [2, 3],
        hint: '', uitleg: 'Het toestel vloog twaalf seconden lang.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "bestuurbaar" in alinea 3?',
        o: [{ t: 'Je kunt kiezen welke kant het op gaat', ok: 1 }, { t: 'Heel snel', f: 'eigen' }, { t: 'Zonder motor', f: 'omgekeerd' }, { t: 'Met twee mensen erin', f: 'eigen' }],
        bw: [2, 5], hint: '', uitleg: 'Iets is bestuurbaar als je het kunt besturen: jij bepaalt waar het heen gaat.' }
    ] },

  { id: 'instap-5', thema: 'instap', niv: 5, instap: true, nr: 1, titel: 'Zout op de weg',
    al: [
      ['Als het gaat vriezen, rijden er \'s avonds gele wagens over de wegen.', 'Ze strooien zout.', 'Daardoor kunnen we de volgende ochtend veilig naar school en naar ons werk.', 'Maar hoe werkt dat eigenlijk?'],
      ['Gewoon water bevriest bij nul graden.', 'Zout water bevriest pas bij een lagere temperatuur.', 'Strooi je zout op een natte weg, dan lost het zout op in het water.', 'Zo ontstaat er zout water, dat niet zo snel bevriest.', 'Daarom wordt het minder glad.', 'Bij heel strenge vorst werkt zout wel minder goed.'],
      ['Wegbeheerders strooien vaak al vóórdat het gaat vriezen.', 'Soms gebruiken ze pekel: water waarin al zout is opgelost.', 'Pekel blijft beter liggen dan droog zout, dat door auto\'s van de weg kan worden geblazen.', 'Je ziet pekel soms als natte strepen op de weg liggen.'],
      ['Toch heeft strooien ook nadelen.', 'Zout kan bomen en planten langs de weg beschadigen.', 'Ook gaan auto\'s en bruggen sneller roesten.', 'Daarom proberen wegbeheerders niet meer te strooien dan nodig is.'],
      ['Ik vind strooien toch een goed idee.', 'Een paar roestplekken zijn minder erg dan ongelukken op een gladde weg.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst wil beantwoorden.',
        ok: [[0, 3]], al: 0, hint: '', uitleg: 'De tekst legt uit hoe strooien werkt: "Maar hoe werkt dat eigenlijk?"' },
      { vh: 'infereren', vorm: 'wn', v: 'Bij min twee graden kan zout water nog vloeibaar zijn.', ok: 'waar', bw: [1, 1],
        hint: '', uitleg: 'Zout water bevriest pas bij een lagere temperatuur dan nul graden. Bij min twee kan het dus nog vloeibaar zijn.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is pekel?',
        o: [{ t: 'Water waarin zout is opgelost', ok: 1 }, { t: 'Droog zout', f: 'omgekeerd' }, { t: 'Een gele strooiwagen', f: 'verkeerdeplek' }, { t: 'IJs op de weg', f: 'eigen' }],
        bw: [2, 1], hint: '', uitleg: 'Na de dubbele punt staat de uitleg: pekel is water waarin al zout is opgelost.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Ze strooien zout." Klik op het woord waar "Ze" naar verwijst.',
        ok: [[0, 0, 'wagens']], al: 0, hint: '', uitleg: '"Ze" verwijst naar de gele wagens.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welke zin is een mening en geen feit?',
        o: [{ t: 'Een paar roestplekken zijn minder erg dan ongelukken op een gladde weg.', ok: 1 }, { t: 'Gewoon water bevriest bij nul graden.', f: 'kritisch' }, { t: 'Zout kan bomen en planten beschadigen.', f: 'kritisch' }, { t: 'Pekel blijft beter liggen dan droog zout.', f: 'kritisch' }],
        bw: [4, 1], hint: '', uitleg: 'Of iets "minder erg" is, vindt de schrijver. Dat is een mening. De andere zinnen kun je controleren.' }
    ] },

  { id: 'instap-6', thema: 'instap', niv: 6, instap: true, nr: 1, titel: 'De Romeinen aan de Rijn',
    al: [
      ['Bijna tweeduizend jaar geleden liep er dwars door Nederland een grens.', 'Ten zuiden van de Rijn lag het enorme Romeinse Rijk.', 'Ten noorden ervan woonden volken die niet door de Romeinen werden bestuurd, zoals de Friezen.', 'De rivier vormde een natuurlijke grens.'],
      ['Om die grens te bewaken, bouwden de Romeinen langs de rivier een lange rij forten en wachttorens.', 'Die verdedigingslinie noemen we de limes.', 'In de forten woonden soldaten, die met schepen over de Rijn patrouilleerden.', 'Rond de forten ontstonden dorpjes waar handelaren en ambachtslieden woonden.', 'Sommige van die plaatsen groeiden uit tot steden, zoals Utrecht en Nijmegen.', 'Veel soldaten kwamen trouwens niet uit Italië, maar uit andere delen van het rijk.'],
      ['Hoe weten we dit allemaal?', 'Archeologen hebben op veel plekken resten gevonden, zoals funderingen van forten, munten, schoenen en zelfs complete schepen.', 'Daarnaast schreven Romeinse schrijvers over deze streek.', 'Die teksten moet je wel met enige voorzichtigheid lezen.', 'De Romeinen schreven vanuit hun eigen kant, en noemden de volken aan de overkant vaak wild of onbeschaafd.', 'Wat die volken zelf vonden, weten we niet, want zij lieten geen boeken na.'],
      ['Sinds 2021 staat de limes in Nederland en Duitsland op de Werelderfgoedlijst van UNESCO.', 'Op sommige plekken kun je nog zien waar een fort stond, bijvoorbeeld door palen of lage muurtjes in het gras.', 'In Utrecht kun je bijvoorbeeld onder het Domplein resten van een Romeins fort bekijken.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat de limes was.',
        ok: [[1, 0], [1, 1]], al: 1, hint: '', uitleg: 'De limes was de rij forten en wachttorens langs de Rijn: een verdedigingslinie.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Waarom moet je Romeinse teksten over de Friezen voorzichtig lezen?',
        o: [{ t: 'De Romeinen schreven vanuit hun eigen kant.', ok: 1 }, { t: 'De teksten zijn heel oud en dus altijd fout.', f: 'kritisch' }, { t: 'De Friezen schreven betere boeken.', f: 'omgekeerd' }, { t: 'Archeologen hebben de teksten gevonden.', f: 'verkeerdeplek' }],
        bw: [2, 4], hint: '', uitleg: 'De Romeinen keken door hun eigen bril en noemden de andere volken vaak wild. Hun teksten zijn dus niet neutraal.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "die met schepen over de Rijn patrouilleerden". Klik op het woord waar "die" naar verwijst.',
        ok: [[1, 2, 'soldaten']], al: 1, hint: '', uitleg: '"die" verwijst naar de soldaten in de forten.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat is de functie van alinea 3?',
        o: [{ t: 'Uitleggen hoe we iets over de limes weten', ok: 1 }, { t: 'Vertellen wat de limes was', f: 'structuur' }, { t: 'Vertellen hoe je de limes nu kunt bezoeken', f: 'structuur' }, { t: 'Uitleggen waarom de Romeinen vertrokken', f: 'eigen' }],
        hint: '', uitleg: 'Alinea 3 begint met de vraag "Hoe weten we dit allemaal?" en noemt dan de vondsten en de teksten.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die laat zien dat de forten ook goed waren voor de handel.',
        ok: [[1, 3]], al: 1, hint: '', uitleg: 'Rond de forten ontstonden dorpjes met handelaren en ambachtslieden. De soldaten waren hun klanten.' }
    ] }
);

// ===================== Niveautoetsen, versie 2 (bij een nieuwe poging): 1 -> 2, 2 -> 3, 3 -> 4 =====================
BL_TEKSTEN.push(
  // ---------- groep 3 -> 4, versie 2 (niveau 2) ----------
  { id: 'toets2-12-1', thema: 'toets', niv: 2, toets: 1, versie: 2, nr: 1, titel: 'De slak', pic: '🐌',
    al: [
      ['Een slak is een klein dier.', 'Op zijn rug draagt hij een huisje.', 'Is hij bang, dan kruipt hij erin.'],
      ['Een slak heeft geen poten.', 'Hij glijdt over de grond op één grote voet.', 'Onder die voet maakt hij slijm.', 'Daardoor gaat het glijden makkelijker.'],
      ['Slakken houden van nat weer.', 'Na een regenbui zie je er heel veel.', 'Als het droog is, blijven ze in hun huisje.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Wat doet een bange slak? Klik op de zin.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'Is hij bang, dan kruipt hij in zijn huisje.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een slak heeft vier poten.', ok: 'niet', bw: [1, 0],
        hint: '', uitleg: 'Er staat: "Een slak heeft geen poten."' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom maakt de slak slijm?',
        o: [{ t: 'Dan glijdt hij makkelijker.', ok: 1 }, { t: 'Dan is hij niet bang.', f: 'verkeerdeplek' }, { t: 'Dan wordt het nat weer.', f: 'eigen' }],
        bw: [1, 3], hint: '', uitleg: 'Door het slijm gaat het glijden makkelijker.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Klik op het woord: waar kruipt de slak in?',
        ok: [[0, 1, 'huisje']], al: 0, hint: '', uitleg: '"erin" betekent: in het huisje.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wanneer zie je veel slakken?',
        o: [{ t: 'Na een regenbui', ok: 1 }, { t: 'Als het heel droog is', f: 'omgekeerd' }, { t: 'Als ze bang zijn', f: 'verkeerdeplek' }],
        bw: [2, 1], hint: '', uitleg: 'Slakken houden van nat weer. Na een regenbui zie je er veel.' }
    ] },

  { id: 'toets2-12-2', thema: 'toets', niv: 2, toets: 1, versie: 2, nr: 2, titel: 'Op het ijs', pic: '⛸️',
    al: [
      ['Het vriest al een week.', 'Op de sloot ligt dik ijs.', 'Mila mag met papa gaan schaatsen.'],
      ['Mila valt steeds om.', 'Haar knie doet pijn.', '"Ik kan het niet", zegt ze.', 'Papa pakt een stoel.', '"Duw deze maar voor je uit", zegt hij.'],
      ['Mila duwt de stoel over het ijs.', 'Nu valt ze niet meer.', 'Na een uur laat ze de stoel los.', 'Ze schaatst helemaal zelf!']
    ],
    vragen: [
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie is "hij" in het tweede stukje? Klik erop.',
        ok: [[1, 3, 'papa']], al: 1, hint: '', uitleg: '"hij" is papa. Hij geeft Mila een stoel.' },
      { vh: 'infereren', vorm: 'wn', v: 'Mila is blij als ze steeds valt.', ok: 'niet', bw: [1, 2],
        hint: '', uitleg: 'Mila zegt: "Ik kan het niet." Ze is dus niet blij.' },
      { vh: 'bewaken', vorm: 'mc', v: 'Waarmee helpt papa Mila?',
        o: [{ t: 'Met een stoel', ok: 1 }, { t: 'Met een slee', f: 'eigen' }, { t: 'Met zijn hand', f: 'eigen' }],
        bw: [1, 3], hint: '', uitleg: 'Papa pakt een stoel. Die duwt Mila voor zich uit.' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe het afloopt.',
        ok: [[2, 3]], al: 2, hint: '', uitleg: 'Aan het eind schaatst Mila helemaal zelf.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een sloot?',
        o: [{ t: 'Smal water in een weiland', ok: 1 }, { t: 'Een soort schaats', f: 'eigen' }, { t: 'Een grote zee', f: 'eigen' }],
        bw: [0, 1], hint: '', uitleg: 'Een sloot is smal water, vaak langs een weiland. Als het vriest, kan er ijs op liggen.' }
    ] },

  { id: 'toets2-12-3', thema: 'toets', niv: 2, toets: 1, versie: 2, nr: 3, titel: 'Een taart voor papa', pic: '🎂',
    al: [
      ['Papa is morgen jarig.', 'Sara en mama bakken een taart.', 'Papa mag het niet weten.'],
      ['Eerst doet Sara boter en suiker in een kom.', 'Dan klopt ze er eieren door.', 'Daarna doet mama er meel bij.', 'Het beslag gaat in de oven.'],
      ['Na een uur is de taart klaar.', 'Sara legt er aardbeien op.', 'Dan gaat de bel.', 'Het is papa!', 'Snel zet mama de taart in de kast.']
    ],
    vragen: [
      { vh: 'woord', vorm: 'klik', doel: 'zin', v: 'Waarom bakken Sara en mama een taart? Klik op de zin.',
        ok: [[0, 0]], al: 0, hint: '', uitleg: 'Papa is morgen jarig. Daarom bakken ze een taart.' },
      { vh: 'structuur', vorm: 'mc', v: 'Wat doet Sara als eerste?',
        o: [{ t: 'Boter en suiker in een kom doen', ok: 1 }, { t: 'Eieren erdoor kloppen', f: 'structuur' }, { t: 'Aardbeien op de taart leggen', f: 'structuur' }],
        bw: [1, 0], hint: '', uitleg: 'Er staat: "Eerst doet Sara boter en suiker in een kom."' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Welk woord zegt wat er na de eieren komt? Klik erop.',
        ok: [[1, 2, 'daarna']], al: 1, hint: '', uitleg: '"Daarna" zegt wat er volgt: mama doet er meel bij.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Papa mag weten van de taart.', ok: 'niet', bw: [0, 2],
        hint: '', uitleg: 'Er staat: "Papa mag het niet weten."' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom zet mama de taart snel in de kast?',
        o: [{ t: 'Papa mag hem nog niet zien.', ok: 1 }, { t: 'De taart is te warm.', f: 'eigen' }, { t: 'Sara wil hem opeten.', f: 'eigen' }],
        bw: [2, 4], hint: '', uitleg: 'Papa komt thuis, en de taart is een verrassing. Hij mag hem nog niet zien.' }
    ] },

  // ---------- groep 4 -> 5, versie 2 (niveau 3) ----------
  { id: 'toets2-23-1', thema: 'toets', niv: 3, toets: 2, versie: 2, nr: 1, titel: 'De mol onder je voeten',
    al: [
      ['Soms zie je in een weiland allemaal bergjes aarde.', 'Dat zijn molshopen.', 'Ze zijn gemaakt door een mol.', 'Soms staan er wel twintig in één wei.'],
      ['Een mol woont onder de grond.', 'Met zijn grote voorpoten graaft hij lange gangen.', 'De aarde die hij weggraaft, duwt hij naar boven.', 'Zo ontstaat een molshoop.'],
      ['Een mol ziet bijna niets.', 'Dat is onder de grond ook niet nodig, want daar is het donker.', 'Hij ruikt en voelt juist heel goed.', 'Zo vindt hij wormen, zijn lievelingseten.'],
      ['Boeren zijn niet altijd blij met een mol.', 'De molshopen maken het maaien van het gras lastig.', 'Toch is een mol ook nuttig: door zijn gangen komt er lucht in de grond.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe een molshoop ontstaat.',
        ok: [[1, 2], [1, 3]], al: 1, hint: '', uitleg: 'De mol duwt de aarde die hij weggraaft naar boven. Zo ontstaat een molshoop.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom hoeft een mol niet goed te zien?',
        o: [{ t: 'Onder de grond is het donker.', ok: 1 }, { t: 'Hij heeft grote voorpoten.', f: 'verkeerdeplek' }, { t: 'Hij eet alleen wormen.', f: 'deel' }, { t: 'Boeren zijn niet blij met hem.', f: 'verkeerdeplek' }],
        bw: [2, 1], hint: '', uitleg: 'Na "want" staat de reden: onder de grond is het donker.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 1 staat: "Ze zijn gemaakt door een mol." Klik op het woord waar "Ze" naar verwijst.',
        ok: [[0, 1, 'molshopen'], [0, 0, 'bergjes']], al: 0, hint: '', uitleg: '"Ze" verwijst naar de molshopen, de bergjes aarde.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Een mol is alleen maar lastig en nooit nuttig.', ok: 'niet', bw: [3, 2],
        hint: '', uitleg: 'Een mol is ook nuttig: door zijn gangen komt er lucht in de grond.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een "lievelingseten"?',
        o: [{ t: 'Wat je het liefst eet', ok: 1 }, { t: 'Eten voor je vrienden', f: 'letterlijk' }, { t: 'Eten dat je niet lust', f: 'omgekeerd' }, { t: 'Eten onder de grond', f: 'eigen' }],
        bw: [2, 3], hint: '', uitleg: 'Je lievelingseten is wat je het allerliefst eet. Voor een mol zijn dat wormen.' }
    ] },

  { id: 'toets2-23-2', thema: 'toets', niv: 3, toets: 2, versie: 2, nr: 2, titel: 'Het geheime briefje',
    al: [
      ['In de pauze vindt Jesse een briefje in zijn la.', 'Er staat maar één zin op: "Kijk onder de glijbaan."', 'Er staat geen naam onder.', 'Wie heeft dat erin gelegd?', 'Jesse kijkt om zich heen, maar niemand let op hem.'],
      ['Jesse rent naar buiten.', 'Onder de glijbaan ligt een tweede briefje.', '"Zoek bij de grootste boom", staat erop.', 'Jesse begint te lachen.', 'Wat is dit voor spel?', 'Hij holt naar de grootste boom op het plein.'],
      ['Bij de grote boom staat zijn vriendin Noa.', 'Ze heeft een cadeautje in haar handen.', '"Gefeliciteerd!" roept ze.', 'Jesse was het zelf bijna vergeten: hij is vandaag negen geworden.', 'Wat een leuke verrassing!', 'Samen lopen ze terug naar de klas.']
    ],
    vragen: [
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze heeft een cadeautje". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 0, 'noa']], al: 2, hint: '', uitleg: '"Ze" is Noa, de vriendin van Jesse.' },
      { vh: 'infereren', vorm: 'mc', v: 'Wie heeft de briefjes waarschijnlijk geschreven?',
        o: [{ t: 'Noa', ok: 1 }, { t: 'De juf', f: 'eigen' }, { t: 'Jesse zelf', f: 'eigen' }, { t: 'Niemand', f: 'eigen' }],
        bw: [2, 0], hint: '', uitleg: 'De briefjes leiden naar de boom, en daar staat Noa met een cadeautje. Zij heeft ze dus waarschijnlijk geschreven.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Op het eerste briefje stond de naam van de schrijver.', ok: 'niet', bw: [0, 2],
        hint: '', uitleg: 'Er staat: "Er staat geen naam onder."' },
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt waarom Noa hem feliciteert.',
        ok: [[2, 3]], al: 2, hint: '', uitleg: 'Jesse is vandaag negen geworden. Hij is jarig.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "geheim" in de titel?',
        o: [{ t: 'Je weet niet van wie het is.', ok: 1 }, { t: 'Het is heel groot.', f: 'eigen' }, { t: 'Het is van de juf.', f: 'eigen' }, { t: 'Het is kapot.', f: 'eigen' }],
        hint: '', uitleg: 'Er staat geen naam onder het briefje. Jesse weet niet wie het schreef: het is geheim.' }
    ] },

  { id: 'toets2-23-3', thema: 'toets', niv: 3, toets: 2, versie: 2, nr: 3, titel: 'Waarom heb je wenkbrauwen?',
    al: [
      ['Boven je ogen zitten twee boogjes met haar: je wenkbrauwen.', 'Misschien denk je dat ze er alleen maar zitten om mooi te zijn.', 'Maar ze zijn ook nuttig.'],
      ['Als je hard rent of sport, ga je zweten.', 'Het zweet loopt dan van je voorhoofd naar beneden.', 'Je wenkbrauwen leiden het zweet opzij, langs je ogen.', 'Zo krijg je geen zout zweet in je ogen.', 'Bij regen werkt het net zo.', 'Handig, want dan kun je gewoon blijven kijken.'],
      ['Je wenkbrauwen helpen ook bij praten zonder woorden.', 'Trek ze maar eens omhoog.', 'Dan zie je er verbaasd uit.', 'Trek je ze naar elkaar toe, dan kijk je boos.', 'Zo laten je wenkbrauwen zien hoe je je voelt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Waar gaat alinea 2 vooral over?',
        o: [{ t: 'Hoe wenkbrauwen zweet uit je ogen houden', ok: 1 }, { t: 'Hoe je kunt kijken zonder woorden', f: 'verkeerdeplek' }, { t: 'Waarom sporten gezond is', f: 'eigen' }, { t: 'Waarom wenkbrauwen mooi zijn', f: 'verkeerdeplek' }],
        hint: '', uitleg: 'Alinea 2 vertelt hoe je wenkbrauwen zweet en regen langs je ogen leiden.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Trek ze maar eens omhoog." Klik op het woord waar "ze" naar verwijst.',
        ok: [[2, 0, 'wenkbrauwen']], al: 2, hint: '', uitleg: '"ze" verwijst naar je wenkbrauwen.' },
      { vh: 'signaal', vorm: 'gat', v: 'Welk woord past op de lege plek in alinea 1?', plek: [0, 2], woord: 'Maar',
        o: [{ t: 'Maar', ok: 1 }, { t: 'Want', f: 'signaal' }, { t: 'Daarom', f: 'signaal' }, { t: 'Of', f: 'signaal' }],
        hint: '', uitleg: 'Je denkt misschien dat ze alleen mooi zijn, maar ze zijn ook nuttig. Dat is een tegenstelling.' },
      { vh: 'infereren', vorm: 'klik', doel: 'zin', v: 'Waarom is zweet in je ogen vervelend? Klik op de zin.',
        ok: [[1, 3]], al: 1, hint: '', uitleg: 'Zweet is zout. Zout in je ogen prikt.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Als je je wenkbrauwen omhoog trekt, kijk je boos.', ok: 'niet', bw: [2, 2],
        hint: '', uitleg: 'Omhoog trekken laat je verbaasd kijken. Boos kijk je als je ze naar elkaar toe trekt.' }
    ] },

  // ---------- groep 5 -> 6, versie 2 (niveau 4) ----------
  { id: 'toets2-34-1', thema: 'toets', niv: 4, toets: 3, versie: 2, nr: 1, titel: 'De eerste trein van Nederland',
    al: [
      ['Vroeger reisde je in Nederland met paard en wagen of met een boot.', 'Een reis van Amsterdam naar Haarlem duurde dan een paar uur.', 'Dat veranderde in 1839.', 'Auto\'s bestonden toen nog niet.'],
      ['Op 20 september van dat jaar reed de eerste trein van Nederland.', 'De locomotief heette De Arend.', 'Hij reed op stoom: in een ketel werd water verwarmd met een vuur van kolen.', 'De stoom duwde de wielen rond.', 'Achter de locomotief reden een paar wagons met reizigers.'],
      ['De trein deed er ongeveer een halfuur over.', 'Veel mensen kwamen kijken en vonden het prachtig.', 'Anderen waren bang.', 'Ze dachten dat je ziek werd van zo\'n hoge snelheid.', 'Dat bleek gelukkig niet waar te zijn.'],
      ['Al snel kwamen er meer spoorlijnen bij.', 'Nu rijden er elke dag duizenden treinen door het land.', 'Een kopie van De Arend kun je bekijken in het Spoorwegmuseum in Utrecht.', 'Daar zie je ook hoe het reizen in de loop van de tijd is veranderd.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt wanneer de eerste trein reed.',
        ok: [[1, 0]], al: 1, hint: '', uitleg: 'De eerste trein reed op 20 september 1839.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat is een locomotief?',
        o: [{ t: 'Het deel van de trein dat de wagons trekt', ok: 1 }, { t: 'Een station', f: 'eigen' }, { t: 'Een soort kolen', f: 'verkeerdeplek' }, { t: 'Een spoorlijn', f: 'eigen' }],
        bw: [1, 2], hint: '', uitleg: 'De locomotief heeft de stoommachine en trekt de trein. De Arend was de locomotief.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Ze dachten dat je ziek werd". Klik op het woord waar "Ze" naar verwijst.',
        ok: [[2, 2, 'anderen']], al: 2, hint: '', uitleg: '"Ze" verwijst naar de anderen: de mensen die bang waren.' },
      { vh: 'infereren', vorm: 'wn', v: 'De trein was veel sneller dan paard en wagen.', ok: 'waar', bw: [2, 0],
        hint: '', uitleg: 'Met paard en wagen duurde het een paar uur, met de trein ongeveer een halfuur.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat de dubbele punt in alinea 2 zien?',
        o: [{ t: 'Er volgt uitleg over hoe hij op stoom reed.', ok: 1 }, { t: 'Er volgt een tegenstelling.', f: 'signaal' }, { t: 'Er volgt wat iemand zegt.', f: 'signaal' }, { t: 'De zin is afgelopen.', f: 'signaal' }],
        bw: [1, 2], hint: '', uitleg: 'Na de dubbele punt wordt uitgelegd hoe het rijden op stoom werkte.' }
    ] },

  { id: 'toets2-34-2', thema: 'toets', niv: 4, toets: 3, versie: 2, nr: 2, titel: 'Hoe een ijsbeer warm blijft',
    al: [
      ['Op de Noordpool kan het in de winter wel veertig graden vriezen.', 'Toch heeft een ijsbeer het daar niet koud.', 'Hoe kan dat?'],
      ['Onder zijn vacht zit een dikke laag vet, soms wel tien centimeter.', 'Die laag werkt als een warme deken.', 'Bovendien is de huid van een ijsbeer zwart.', 'Een zwarte huid neemt de warmte van de zon goed op.', 'Zo houdt hij de warmte vast.'],
      ['Zijn vacht ziet er wit uit, maar de haren zijn eigenlijk doorzichtig.', 'Ze kaatsen het licht terug, en daardoor lijkt de vacht wit.', 'Zo valt de ijsbeer in de sneeuw nauwelijks op als hij op jacht is.', 'Hij sluipt dan heel stil naar een zeehond.'],
      ['Een ijsbeer heeft het eerder te warm dan te koud.', 'Na een flinke sprint moet hij vaak even afkoelen in de sneeuw.', 'Hij zwemt ook vaak lange stukken door ijskoud water.', 'Dat laat zien hoe goed zijn lijf de warmte vasthoudt.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst beantwoordt.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'De tekst legt uit hoe het kan dat een ijsbeer het niet koud heeft.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De huid van een ijsbeer is wit.', ok: 'niet', bw: [1, 2],
        hint: '', uitleg: 'De huid is zwart. Alleen de vacht lijkt wit.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die laag werkt als een warme deken." Over welke laag gaat het? Klik op het woord.',
        ok: [[1, 0, 'vet']], al: 1, hint: '', uitleg: '"Die laag" is de dikke laag vet onder de vacht.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom is het handig dat de vacht wit lijkt?',
        o: [{ t: 'Zijn prooi ziet hem in de sneeuw minder snel.', ok: 1 }, { t: 'Wit houdt hem warmer.', f: 'eigen' }, { t: 'Zo koelt hij sneller af.', f: 'verkeerdeplek' }, { t: 'Witte haren zijn sterker.', f: 'eigen' }],
        bw: [2, 2], hint: '', uitleg: 'Een witte ijsbeer valt in de sneeuw nauwelijks op. Zo kan hij beter jagen.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "doorzichtig"?',
        o: [{ t: 'Je kunt erdoorheen kijken.', ok: 1 }, { t: 'Het is heel dik.', f: 'eigen' }, { t: 'Het is helemaal zwart.', f: 'verkeerdeplek' }, { t: 'Het is heel zacht.', f: 'eigen' }],
        bw: [2, 0], hint: '', uitleg: 'Iets is doorzichtig als je erdoorheen kunt kijken, zoals glas.' }
    ] },

  { id: 'toets2-34-3', thema: 'toets', niv: 4, toets: 3, versie: 2, nr: 3, titel: 'Eerst de flits, dan de knal',
    al: [
      ['Bij onweer zie je eerst de bliksem en hoor je pas daarna de donder.', 'Toch ontstaan ze op precies hetzelfde moment.', 'Hoe zit dat?', 'Het heeft te maken met de snelheid van licht en geluid.'],
      ['Bliksem is een enorme vonk van elektriciteit.', 'Die maakt de lucht in een flits ontzettend heet.', 'De lucht zet daardoor plotseling uit, en dat geeft een harde knal: de donder.', 'Een bliksemflits is zelfs heter dan de buitenkant van de zon.'],
      ['Licht is supersnel.', 'De flits zie je bijna meteen, ook als het onweer ver weg is.', 'Geluid is veel langzamer.', 'Het legt ongeveer één kilometer af in drie seconden.', 'Daarom hoor je de knal pas later.'],
      ['Zo kun je uitrekenen hoe ver weg het onweer is.', 'Tel de seconden tussen de flits en de knal, en deel door drie.', 'Tel je zes seconden, dan is het onweer ongeveer twee kilometer van je af.', 'Wordt de tijd steeds korter, dan komt het onweer dichterbij.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe de donder ontstaat.',
        ok: [[1, 2]], al: 1, hint: '', uitleg: 'De hete lucht zet plotseling uit. Dat geeft de knal: de donder.' },
      { vh: 'signaal', vorm: 'mc', v: 'Waarom hoor je de donder later dan je de bliksem ziet?',
        o: [{ t: 'Geluid is veel langzamer dan licht.', ok: 1 }, { t: 'De donder ontstaat later.', f: 'omgekeerd' }, { t: 'Bliksem is heel heet.', f: 'verkeerdeplek' }, { t: 'Je ogen zijn beter dan je oren.', f: 'eigen' }],
        bw: [2, 2], hint: '', uitleg: 'Ze ontstaan tegelijk, maar het geluid doet er langer over om bij je te komen.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die maakt de lucht ontzettend heet." Klik op het woord waar "Die" naar verwijst.',
        ok: [[1, 0, 'vonk'], [1, 0, 'bliksem']], al: 1, hint: '', uitleg: '"Die" verwijst naar de vonk: de bliksem.' },
      { vh: 'infereren', vorm: 'wn', v: 'Tel je negen seconden, dan is het onweer ongeveer drie kilometer ver.', ok: 'waar', bw: [3, 1],
        hint: '', uitleg: 'Negen seconden gedeeld door drie is drie. Het onweer is dus ongeveer drie kilometer ver.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "zet uit" in alinea 2?',
        o: [{ t: 'Wordt groter', ok: 1 }, { t: 'Wordt uitgezet, zoals een lamp', f: 'letterlijk' }, { t: 'Wordt kouder', f: 'omgekeerd' }, { t: 'Verdwijnt', f: 'eigen' }],
        bw: [1, 2], hint: '', uitleg: 'Als lucht uitzet, wordt die groter. Dat gaat zo snel dat je een knal hoort.' }
    ] }
);

// ===================== Niveautoetsen, versie 2: 4 -> 5 en 5 -> 6 =====================
BL_TEKSTEN.push(
  // ---------- groep 6 -> 7, versie 2 (niveau 5) ----------
  { id: 'toets2-45-1', thema: 'toets', niv: 5, toets: 4, versie: 2, nr: 1, titel: 'Wie bedacht de boekdrukkunst?',
    al: [
      ['Vroeger werd elk boek met de hand overgeschreven.', 'Een monnik deed soms een jaar over één bijbel.', 'Boeken waren daardoor zeldzaam en heel duur.', 'Alleen rijke mensen en kloosters hadden er een paar.', 'Soms sloop er een fout in de tekst, omdat de schrijver moe was.'],
      ['Rond 1450 bedacht de Duitser Johannes Gutenberg in de stad Mainz een slimme manier om boeken te drukken.', 'Hij goot losse letters van metaal.', 'Die zette hij naast elkaar tot woorden en zinnen.', 'Daarna smeerde hij er inkt op en drukte hij er papier tegenaan.', 'Na het drukken kon hij de letters opnieuw gebruiken voor een andere bladzijde.'],
      ['Daardoor werden boeken veel goedkoper.', 'Steeds meer mensen leerden lezen.', 'Nieuwe ideeën konden zich snel over Europa verspreiden.', 'Rond het jaar 1500 waren er in Europa al miljoenen boeken gedrukt.'],
      ['Maar was Gutenberg echt de eerste?', 'In Haarlem gaat een verhaal rond dat Laurens Janszoon Coster het al eerder deed.', 'Daar is alleen geen bewijs voor.', 'Wel is zeker dat in China en Korea al eeuwen eerder met losse letters werd gedrukt.', 'Gutenberg was dus vooral de eerste in Europa.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt welk probleem er vóór Gutenberg was.',
        ok: [[0, 2], [0, 0]], al: 0, hint: '', uitleg: 'Boeken werden met de hand overgeschreven. Daardoor waren ze zeldzaam en heel duur.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat "Daardoor" aan het begin van alinea 3 zien?',
        o: [{ t: 'Een gevolg', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een voorbeeld', f: 'signaal' }, { t: 'Een tijd', f: 'signaal' }],
        bw: [2, 0], hint: '', uitleg: 'Omdat Gutenberg letters opnieuw kon gebruiken, werden boeken goedkoper. Dat is een gevolg.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt dat het verhaal over Coster niet bewezen is.',
        ok: [[3, 2]], al: 3, hint: '', uitleg: 'Er staat: "Daar is alleen geen bewijs voor." Het verhaal over Coster is dus niet bewezen.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Gutenberg moest voor elke bladzijde nieuwe letters gieten.', ok: 'niet', bw: [1, 4],
        hint: '', uitleg: 'Na het drukken kon hij de letters opnieuw gebruiken.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die zette hij naast elkaar". Klik op het woord waar "Die" naar verwijst.',
        ok: [[1, 1, 'letters']], al: 1, hint: '', uitleg: '"Die" verwijst naar de losse letters van metaal.' }
    ] },

  { id: 'toets2-45-2', thema: 'toets', niv: 5, toets: 4, versie: 2, nr: 2, titel: 'Een hond in de klas',
    al: [
      ['Op sommige scholen loopt er een schoolhond rond.', 'Zo\'n hond komt een of twee dagen per week mee met de juf of meester.', 'Ik vind dat elke basisschool een schoolhond zou moeten hebben.'],
      ['Mijn belangrijkste argument is dat een hond rust geeft.', 'Als er een hond in de klas ligt, praten kinderen vanzelf zachter.', 'Ook kinderen die het moeilijk hebben, worden vaak rustig als ze een hond kunnen aaien.', 'En een hond lacht je nooit uit als je een fout maakt bij het voorlezen.'],
      ['Daarnaast leer je van een hond om zorgzaam te zijn.', 'Je zorgt om de beurt voor vers water, en je leert dat een dier ook rust nodig heeft.', 'Zo leer je rekening te houden met een ander.'],
      ['Natuurlijk zijn er kinderen die allergisch zijn voor honden of er bang voor zijn.', 'Voor hen moet de school een goede oplossing bedenken, bijvoorbeeld een hond die weinig haren verliest of een plek in de school waar de hond nooit komt.', 'Een goede schoolhond is bovendien rustig en goed getraind.'],
      ['Een schoolhond maakt de klas gezelliger en rustiger.', 'Daarom zeg ik: elke school een hond!']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op de zin met het standpunt van de schrijver.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'Het standpunt is: "Ik vind dat elke basisschool een schoolhond zou moeten hebben."' },
      { vh: 'kritisch', vorm: 'mc', v: 'Welk tegenargument noemt de schrijver?',
        o: [{ t: 'Sommige kinderen zijn allergisch of bang.', ok: 1 }, { t: 'Een hond geeft rust.', f: 'kritisch' }, { t: 'Je leert zorgzaam te zijn.', f: 'kritisch' }, { t: 'Een hond is duur.', f: 'eigen' }],
        bw: [3, 0], hint: '', uitleg: 'Een tegenargument pleit tegen het standpunt. Allergie en angst zijn redenen om geen hond in de klas te willen.' },
      { vh: 'signaal', vorm: 'klik', doel: 'woord', v: 'Klik in alinea 3 op het woord dat zegt dat er nog een argument komt.',
        ok: [[2, 0, 'daarnaast']], al: 2, hint: '', uitleg: '"Daarnaast" betekent: er komt nog iets bij. Hier is dat het tweede argument.' },
      { vh: 'verwijzen', vorm: 'mc', v: 'In alinea 4 staat: "Voor hen moet de school een oplossing bedenken." Wie zijn "hen"?',
        o: [{ t: 'Kinderen die allergisch of bang zijn', ok: 1 }, { t: 'De juffen en meesters', f: 'eigen' }, { t: 'De honden', f: 'verwijs' }, { t: 'Alle kinderen', f: 'deel' }],
        bw: [3, 1], hint: '', uitleg: '"hen" verwijst naar de kinderen uit de zin ervoor: die allergisch zijn of bang.' },
      { vh: 'infereren', vorm: 'wn', v: 'De schrijver denkt dat er voor allergische kinderen een oplossing te vinden is.', ok: 'waar', bw: [3, 1],
        hint: '', uitleg: 'De schrijver noemt zelf oplossingen: een hond die weinig haren verliest, of een plek waar de hond nooit komt.' }
    ] },

  { id: 'toets2-45-3', thema: 'toets', niv: 5, toets: 4, versie: 2, nr: 3, titel: 'Mieren werken samen',
    al: [
      ['Een mier is maar een paar millimeter groot.', 'Toch kunnen mieren samen grote dingen doen.', 'In één mierennest leven soms wel duizenden mieren.', 'Elke mier heeft daar een eigen taak.', 'Samen vormen ze een soort grote familie.'],
      ['De koningin legt eieren, soms jarenlang.', 'Werksters zorgen voor de larven, maken het nest schoon of gaan op zoek naar eten.', 'Bij sommige soorten zijn er ook soldaten die het nest verdedigen.', 'Een werkster leeft vaak maar een paar maanden, maar een koningin kan soms meer dan tien jaar oud worden.'],
      ['Hoe weten mieren de weg naar het eten?', 'Een mier die eten vindt, laat op de terugweg een geurspoor achter.', 'Andere mieren ruiken dat spoor en volgen het.', 'Hoe meer mieren het pad nemen, hoe sterker de geur wordt.', 'Zo ontstaat er een echte mierenweg.', 'Is het eten op, dan wordt de geur langzaam zwakker.'],
      ['Mieren zijn ook heel sterk.', 'Een mier kan dingen dragen die vele keren zwaarder zijn dan zijzelf.', 'Lukt het een mier niet alleen, dan helpen andere mieren mee.', 'Samen slepen ze zelfs een dood insect mee dat veel groter is dan zij.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag waar alinea 3 een antwoord op geeft.',
        ok: [[2, 0]], al: 2, hint: '', uitleg: 'Alinea 3 legt uit hoe mieren de weg naar het eten weten.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat zijn "werksters" in deze tekst?',
        o: [{ t: 'Mieren die het werk in en om het nest doen', ok: 1 }, { t: 'Mieren die eieren leggen', f: 'verkeerdeplek' }, { t: 'Mieren die het nest verdedigen', f: 'verkeerdeplek' }, { t: 'Mensen die met mieren werken', f: 'letterlijk' }],
        bw: [1, 1], hint: '', uitleg: 'Werksters zorgen voor de larven, maken het nest schoon en zoeken eten.' },
      { vh: 'infereren', vorm: 'wn', v: 'Een pad met veel mieren ruikt sterker dan een pad met weinig mieren.', ok: 'waar', bw: [2, 3],
        hint: '', uitleg: 'Hoe meer mieren het pad nemen, hoe sterker de geur wordt.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Andere mieren ruiken dat spoor". Klik op het woord dat zegt wat voor spoor het is.',
        ok: [[2, 1, 'geurspoor']], al: 2, hint: '', uitleg: '"dat spoor" is het geurspoor dat de eerste mier achterlaat.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat "Toch" in alinea 1 zien?',
        o: [{ t: 'Iets wat je niet verwacht, want mieren zijn klein', ok: 1 }, { t: 'Er volgt een reden.', f: 'signaal' }, { t: 'Er volgt een voorbeeld.', f: 'signaal' }, { t: 'Er volgt een tijd.', f: 'signaal' }],
        bw: [0, 1], hint: '', uitleg: 'Een mier is heel klein. Je verwacht niet dat mieren grote dingen kunnen doen. "Toch" laat die tegenstelling zien.' }
    ] },

  // ---------- groep 7 -> 8, versie 2 (niveau 6) ----------
  { id: 'toets2-56-1', thema: 'toets', niv: 6, toets: 5, versie: 2, nr: 1, titel: 'Het verdwijnen van de dodo',
    al: [
      ['Op het eiland Mauritius, in de Indische Oceaan, leefde vroeger een vreemde vogel: de dodo.', 'Hij was groter dan een kalkoen en kon niet vliegen.', 'Dat was ook niet nodig, want op het eiland leefden geen roofdieren die hem bedreigden.', 'Hij at vooral vruchten die van de bomen vielen.'],
      ['In 1598 kwamen Nederlandse zeelieden op Mauritius aan.', 'Ze zagen de dodo als makkelijk eten, omdat de vogel niet bang was en niet wegvloog.', 'Toch was dat waarschijnlijk niet de belangrijkste reden dat de dodo verdween.', 'De zeelieden namen ook ratten, varkens en apen mee.', 'Die dieren aten de eieren van de dodo, die gewoon op de grond lagen.', 'Rond 1662 werd er voor het laatst een dodo gezien.'],
      ['Hoe de dodo er precies uitzag, weten we niet zeker.', 'Op veel oude schilderijen is hij dik en log.', 'Maar sommige schilders hadden nooit een levende dodo gezien en tekenden na wat anderen beschreven.', 'Andere tekeningen zijn gemaakt van dodo\'s die in gevangenschap veel te veel te eten kregen.', 'Onderzoekers die botten hebben bestudeerd, denken dat de dodo in het wild slanker en sneller was.'],
      ['De dodo is een bekend voorbeeld van een dier dat door mensen is uitgestorven.', 'In het Engels zeggen ze zelfs "as dead as a dodo": zo dood als een dodo.', 'Het verhaal is een waarschuwing om zuinig te zijn op dieren die nu nog leven.', 'Op Mauritius worden andere zeldzame vogels daarom tegenwoordig juist beschermd.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'mc', v: 'Welke alinea vertelt waarom de dodo verdween?',
        o: [{ t: 'Alinea 2', ok: 1 }, { t: 'Alinea 1', f: 'structuur' }, { t: 'Alinea 3', f: 'structuur' }, { t: 'Alinea 4', f: 'structuur' }],
        hint: '', uitleg: 'Alinea 2 vertelt over de zeelieden en de dieren die ze meenamen. Daardoor verdween de dodo.' },
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin die laat zien waarom oude schilderijen van de dodo niet betrouwbaar zijn.',
        ok: [[2, 2], [2, 3]], al: 2, hint: '', uitleg: 'Sommige schilders hadden nooit een levende dodo gezien, en andere tekenden dodo\'s die te dik waren geworden.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 2 staat: "Die dieren aten de eieren". Klik op een van de dieren waar het om gaat.',
        ok: [[1, 3, 'ratten'], [1, 3, 'varkens'], [1, 3, 'apen']], al: 1, hint: '', uitleg: '"Die dieren" zijn de ratten, varkens en apen van de zeelieden.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Volgens de tekst was jagen door zeelieden niet de enige oorzaak dat de dodo verdween.', ok: 'waar', bw: [1, 2],
        hint: '', uitleg: 'Er staat dat jagen waarschijnlijk niet de belangrijkste reden was. De meegebrachte dieren aten de eieren.' },
      { vh: 'signaal', vorm: 'mc', v: 'Wat laat "Toch" in de derde zin van alinea 2 zien?',
        o: [{ t: 'Er komt iets wat je niet zou verwachten.', ok: 1 }, { t: 'Er volgt een gevolg.', f: 'signaal' }, { t: 'Er volgt een voorbeeld.', f: 'signaal' }, { t: 'Er volgt een tijd.', f: 'signaal' }],
        bw: [1, 2], hint: '', uitleg: 'Je zou denken dat het jagen de oorzaak was. "Toch" laat zien dat het anders zit.' }
    ] },

  { id: 'toets2-56-2', thema: 'toets', niv: 6, toets: 5, versie: 2, nr: 2, titel: 'Vier dagen school? Liever niet',
    al: [
      ['Stel je voor: elke week een lang weekend van drie dagen.', 'Op sommige scholen in Nederland is dat al echt.', 'Omdat er te weinig leraren zijn, gaan de kinderen daar maar vier dagen per week naar school.', 'Klinkt als een droom, toch?', 'Ik vind van niet.'],
      ['Ten eerste moet de lesstof wel af.', 'Kinderen op een basisschool moeten in acht jaar een vast aantal uren naar school.', 'Met één dag minder per week worden de andere dagen dus langer, en aan het eind van de middag let bijna niemand nog goed op.', 'Zulke vermoeiende dagen zijn vooral zwaar voor de jongste leerlingen.'],
      ['Ten tweede is het lastig voor ouders.', 'Wie werkt, moet op die vrije dag oppas regelen.', 'Niet iedereen heeft een opa of oma in de buurt, en opvang kost geld.', 'Voor gezinnen met weinig geld betekent dat een extra probleem.'],
      ['Voorstanders zeggen dat leraren met een vrije dag minder gestrest zijn en dat kinderen meer tijd hebben voor sport of muziek.', 'Dat begrijp ik wel.', 'Maar het echte probleem is het tekort aan leraren, en dat los je niet op door de kinderen thuis te laten.', 'Gemeenten en schoolbesturen moeten daarom zorgen dat het beroep van leraar aantrekkelijker wordt, bijvoorbeeld met een hoger salaris en kleinere klassen.'],
      ['Mijn conclusie: liever vijf normale dagen dan vier hele lange.', 'Een lang weekend is leuk, maar een goede opleiding is belangrijker.']
    ],
    vragen: [
      { vh: 'kritisch', vorm: 'klik', doel: 'zin', v: 'Klik op een zin waarin de schrijver het standpunt geeft.',
        ok: [[0, 4], [4, 0]], al: 0, hint: '', uitleg: '"Ik vind van niet" en de conclusie aan het eind geven het standpunt: liever geen vierdaagse schoolweek.' },
      { vh: 'structuur', vorm: 'schema', v: 'Vul het schema in: waar gaat elke alinea over?',
        vakken: ['Alinea 2', 'Alinea 3', 'Alinea 4'],
        items: ['Eerste argument', 'Tweede argument', 'Wat voorstanders zeggen'],
        hint: '', uitleg: 'Alinea 2 begint met "Ten eerste", alinea 3 met "Ten tweede", en alinea 4 geeft de mening van de voorstanders.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 4 staat: "Dat begrijp ik wel." Wiens mening begrijpt de schrijver? Klik op het woord.',
        ok: [[3, 0, 'voorstanders']], al: 3, hint: '', uitleg: '"Dat" is wat de voorstanders zeggen. De schrijver begrijpt hun mening.' },
      { vh: 'kritisch', vorm: 'mc', v: 'Hoe reageert de schrijver op de voorstanders?',
        o: [{ t: 'De schrijver begrijpt ze, maar vindt dat het tekort anders opgelost moet worden.', ok: 1 }, { t: 'De schrijver is het helemaal met ze eens.', f: 'kritisch' }, { t: 'De schrijver noemt ze niet.', f: 'deel' }, { t: 'De schrijver vindt sport en muziek onzin.', f: 'eigen' }],
        bw: [3, 2], hint: '', uitleg: 'De schrijver zegt "Dat begrijp ik wel", maar weerlegt het daarna: het echte probleem is het lerarentekort.' },
      { vh: 'bewaken', vorm: 'wn', v: 'Volgens de schrijver hebben alle scholen in Nederland een vierdaagse schoolweek.', ok: 'niet', bw: [0, 1],
        hint: '', uitleg: 'Er staat "op sommige scholen", niet op alle.' }
    ] },

  { id: 'toets2-56-3', thema: 'toets', niv: 6, toets: 5, versie: 2, nr: 3, titel: 'Waarom is de zee zout?',
    al: [
      ['Wie in zee zwemt en een slok water binnenkrijgt, proeft het meteen: zeewater is zout.', 'Maar het water in rivieren en meren is zoet.', 'Hoe kan dat, als rivieren hun water juist naar zee brengen?'],
      ['Het antwoord begint bij de regen.', 'Regenwater is een heel klein beetje zuur.', 'Als het regent, lost het langzaam stoffen op uit rotsen en stenen, ook zouten.', 'Beken en rivieren voeren die zouten mee naar zee.', 'In rivierwater zit zo weinig zout dat je het niet proeft.', 'Al dat zout verdwijnt niet, maar komt uiteindelijk in zee terecht.', 'Daar wordt het door stromingen en golven steeds verder door elkaar gemengd.'],
      ['In zee gebeurt iets bijzonders.', 'De zon laat het zeewater verdampen, maar het zout verdampt niet mee.', 'Het blijft achter in de zee.', 'Dit gaat al miljoenen jaren zo door.', 'Daardoor is er in de loop van de tijd heel veel zout in de zee terechtgekomen.'],
      ['Ook onder water komt er zout bij: uit scheuren in de zeebodem stroomt heet water met opgeloste stoffen.', 'Gemiddeld zit er in een liter zeewater ongeveer 35 gram zout.', 'In de Dode Zee is dat bijna tien keer zoveel, en daar blijf je vanzelf drijven.', 'Er kunnen bijna geen vissen of planten leven, daarom heet dat meer de Dode Zee.', 'Gewoon zeewater kun je trouwens ook niet drinken: je lichaam heeft juist extra water nodig om al dat zout kwijt te raken.']
    ],
    vragen: [
      { vh: 'structuur', vorm: 'klik', doel: 'zin', v: 'Klik op de vraag die de tekst beantwoordt.',
        ok: [[0, 2]], al: 0, hint: '', uitleg: 'De tekst legt uit waarom de zee zout is, terwijl rivieren zoet water naar zee brengen.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat betekent "voeren mee" in alinea 2?',
        o: [{ t: 'Nemen mee', ok: 1 }, { t: 'Geven eten', f: 'letterlijk' }, { t: 'Laten liggen', f: 'omgekeerd' }, { t: 'Lossen op', f: 'verkeerdeplek' }],
        bw: [1, 3], hint: '', uitleg: 'Beken en rivieren nemen de zouten mee naar zee.' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'In alinea 3 staat: "Het blijft achter in de zee." Klik op het woord waar "Het" naar verwijst.',
        ok: [[2, 1, 'zout']], al: 2, hint: '', uitleg: '"Het" verwijst naar het zout, dat niet mee verdampt.' },
      { vh: 'bewaken', vorm: 'wn', v: 'In rivierwater zit helemaal geen zout.', ok: 'niet', bw: [1, 4],
        hint: '', uitleg: 'Er zit wel zout in, maar zo weinig dat je het niet proeft.' },
      { vh: 'signaal', vorm: 'mc', v: 'Welk verband geeft "Daardoor" aan het eind van alinea 3 aan?',
        o: [{ t: 'Een gevolg', ok: 1 }, { t: 'Een tegenstelling', f: 'signaal' }, { t: 'Een voorbeeld', f: 'signaal' }, { t: 'Een voorwaarde', f: 'signaal' }],
        bw: [2, 4], hint: '', uitleg: 'Omdat het zout achterblijft en dit al miljoenen jaren gebeurt, is er veel zout in zee. Dat is een gevolg.' }
    ] }
);

// ===================== Korte oefenteksten groep 4 (niveau 2) =====================
BL_MICRO.push(
  // woord
  { id: 'm2-woord-1', niv: 2, vh: 'woord', al: [['Opa heeft een schuur in de tuin.', 'Daar staan zijn fiets en zijn gereedschap.', 'Een schuur is een klein huisje voor spullen.']],
    q: { vorm: 'mc', v: 'Wat is een schuur?', o: [{ t: 'Een klein huisje voor spullen', ok: 1 }, { t: 'Een grote fiets', f: 'eigen' }, { t: 'Een stuk gereedschap', f: 'deel' }],
      bw: [0, 2], hint: 'Lees de laatste zin.', uitleg: 'Er staat: "Een schuur is een klein huisje voor spullen."' } },
  { id: 'm2-woord-2', niv: 2, vh: 'woord', al: [['Na het voetballen is Daan uitgeput.', 'Hij ploft op de bank.', 'Hij kan echt niet meer.', 'Zijn benen zijn zo moe.']],
    q: { vorm: 'mc', v: 'Wat betekent "uitgeput"?', o: [{ t: 'Heel erg moe', ok: 1 }, { t: 'Heel erg blij', f: 'eigen' }, { t: 'Heel erg boos', f: 'eigen' }],
      bw: [0, 3], hint: 'Kijk hoe Daan zich voelt na het voetballen.', uitleg: 'Daan kan niet meer en zijn benen zijn moe. Uitgeput betekent heel erg moe.' } },
  { id: 'm2-woord-3', niv: 2, vh: 'woord', al: [['Mila vindt een slak in het gras.', 'De slak draagt een huisje op zijn rug.', 'Als Mila hem aanraakt, kruipt hij snel in zijn huisje.', 'Dat is zijn schelp.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord dat ook "huisje" betekent.', ok: [[0, 3, 'schelp']], al: 0,
      hint: 'Lees de laatste zin.', uitleg: 'Het huisje van een slak heet een schelp.' } },
  // verwijzen
  { id: 'm2-verw-1', niv: 2, vh: 'verwijzen', al: [['Sem en Noor spelen buiten.', 'Ze bouwen een hut van takken.', 'Dan begint het te regenen.', 'Ze kruipen snel in de hut.']],
    q: { vorm: 'mc', v: 'Wie zijn "ze"?', o: [{ t: 'Sem en Noor', ok: 1 }, { t: 'De takken', f: 'verwijs' }, { t: 'Alleen Noor', f: 'deel' }],
      bw: [0, 0], hint: 'Kijk in de eerste zin wie er buiten spelen.', uitleg: '"Ze" zijn Sem en Noor. Zij spelen buiten.' } },
  { id: 'm2-verw-2', niv: 2, vh: 'verwijzen', al: [['Juf Anna heeft een nieuwe tas.', 'Hij is rood met witte stippen.', 'De kinderen vinden hem heel mooi.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "hij" over gaat.', ok: [[0, 0, 'tas']], al: 0,
      hint: 'Wat is rood met witte stippen?', uitleg: '"Hij" is de nieuwe tas van juf Anna.' } },
  { id: 'm2-verw-3', niv: 2, vh: 'verwijzen', al: [['Mees heeft een konijn.', 'Elke ochtend geeft hij het konijn een wortel.', 'Het dier eet hem in één keer op.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Wie is "het dier"? Klik op het woord.', ok: [[0, 0, 'konijn'], [0, 1, 'konijn']], al: 0,
      hint: 'Welk dier krijgt een wortel?', uitleg: '"Het dier" is het konijn van Mees.' } },
  // signaal
  { id: 'm2-sign-1', niv: 2, vh: 'signaal', al: [['Lotte wil naar buiten.', 'Maar het regent heel hard.', 'Ze blijft binnen en leest een boek.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'Maar', o: [{ t: 'Maar', ok: 1 }, { t: 'Want', f: 'signaal' }, { t: 'Dus', f: 'signaal' }],
      hint: 'Lotte wil naar buiten. Gaat dat ook?', uitleg: 'Lotte wil naar buiten, maar het regent. Het gaat anders dan ze wil. Dan past "Maar".' } },
  { id: 'm2-sign-2', niv: 2, vh: 'signaal', al: [['Ruben neemt een paraplu mee.', 'Hij doet dat omdat het buiten regent.', 'Zo blijft hij droog.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Welk woord vertelt waarom? Klik erop.', ok: [[0, 1, 'omdat']], al: 0,
      hint: 'Zoek in zin 2 het woord voor de reden.', uitleg: '"Omdat" vertelt de reden: het regent.' } },
  { id: 'm2-sign-3', niv: 2, vh: 'signaal', al: [['Eerst poetst Jip zijn tanden.', 'Daarna trekt hij zijn pyjama aan.', 'Tot slot leest papa een verhaal voor.']],
    q: { vorm: 'mc', v: 'Wat doet Jip na het tandenpoetsen?', o: [{ t: 'Zijn pyjama aantrekken', ok: 1 }, { t: 'Een verhaal lezen', f: 'structuur' }, { t: 'Naar school gaan', f: 'eigen' }],
      bw: [0, 1], hint: 'Kijk naar het woord "Daarna".', uitleg: '"Daarna" zegt wat er na het poetsen komt: de pyjama aantrekken.' } },
  // structuur
  { id: 'm2-stru-1', niv: 2, vh: 'structuur', al: [['Eerst doe je water in de gieter.', 'Dan loop je naar de plant.', 'Je giet een beetje water op de aarde.', 'Klaar, de plant heeft weer te drinken!']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.', hint: 'Wat doe je als eerste? Begin bij "Eerst".', uitleg: 'Eerst water in de gieter, dan naar de plant, dan water geven. Daarna ben je klaar.' } },
  { id: 'm2-stru-2', niv: 2, vh: 'structuur', al: [['Een egel heeft heel veel stekels.', 'Hij heeft er wel zesduizend.', 'Als hij bang is, rolt hij zich op tot een bal.', 'Dan prikken de stekels naar buiten.']],
    q: { vorm: 'mc', v: 'Waar gaat dit stukje over?', o: [{ t: 'Over de stekels van een egel', ok: 1 }, { t: 'Over een bal', f: 'letterlijk' }, { t: 'Over dieren die bang zijn', f: 'eigen' }],
      hint: 'Welk woord komt steeds terug?', uitleg: 'Het stukje vertelt steeds over de stekels van de egel.' } },
  { id: 'm2-stru-3', niv: 2, vh: 'structuur', al: [['Kim gaat naar de dierentuin.', 'Eerst ziet ze de apen.', 'Daarna kijkt ze naar de leeuwen.', 'Als laatste gaat ze naar de pinguïns.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Waar gaat Kim als laatste heen? Klik op de zin.', ok: [[0, 3]], al: 0,
      hint: 'Zoek de woorden "als laatste".', uitleg: 'Als laatste gaat Kim naar de pinguïns.' } },
  // infereren
  { id: 'm2-inf-1', niv: 2, vh: 'infereren', al: [['Bas komt binnen.', 'Zijn jas is nat en zijn haren druipen.', 'Hij zet zijn paraplu in de hoek.']],
    q: { vorm: 'mc', v: 'Wat voor weer is het buiten?', o: [{ t: 'Het regent.', ok: 1 }, { t: 'De zon schijnt.', f: 'omgekeerd' }, { t: 'Het sneeuwt.', f: 'eigen' }],
      bw: [0, 1], hint: 'Kijk naar de jas en de paraplu van Bas.', uitleg: 'Er staat niet dat het regent. Maar de jas is nat en Bas heeft een paraplu. Dus het regent.' } },
  { id: 'm2-inf-2', niv: 2, vh: 'infereren', al: [['Fenna pakt haar zwemspullen.', 'Ze doet haar badpak en een handdoek in haar tas.', 'Mama brengt haar met de auto weg.']],
    q: { vorm: 'wn', v: 'Fenna gaat zwemmen.', ok: 'waar', bw: [0, 1], hint: 'Wat stopt Fenna in haar tas?', uitleg: 'Met een badpak en een handdoek ga je zwemmen. Dat staat er niet, maar je kunt het bedenken.' } },
  { id: 'm2-inf-3', niv: 2, vh: 'infereren', al: [['Het is avond.', 'Thomas gaapt en wrijft in zijn ogen.', 'Zijn boek valt uit zijn handen.']],
    q: { vorm: 'mc', v: 'Hoe voelt Thomas zich?', o: [{ t: 'Moe', ok: 1 }, { t: 'Boos', f: 'eigen' }, { t: 'Hongerig', f: 'eigen' }],
      bw: [0, 1], hint: 'Wanneer gaap je?', uitleg: 'Thomas gaapt en wrijft in zijn ogen. Dat doe je als je moe bent.' } },
  // bewaken
  { id: 'm2-bew-1', niv: 2, vh: 'bewaken', al: [['Isa heeft twee katten.', 'De ene kat is zwart.', 'De andere kat is wit met grijze vlekken.']],
    q: { vorm: 'wn', v: 'Isa heeft drie katten.', ok: 'niet', bw: [0, 0], hint: 'Lees de eerste zin nog eens.', uitleg: 'Er staat dat Isa twee katten heeft, niet drie.' } },
  { id: 'm2-bew-2', niv: 2, vh: 'bewaken', al: [['De klas gaat naar het bos.', 'Ze zoeken eikels en kastanjes.', 'Juf neemt alles mee naar school.']],
    q: { vorm: 'wn', v: 'De klas vindt ook een egel.', ok: 'staat', hint: 'Lees goed: staat er iets over een egel?', uitleg: 'Over een egel staat niets in het stukje. Je weet het dus niet.' } },
  { id: 'm2-bew-3', niv: 2, vh: 'bewaken', al: [['Vandaag is Yara jarig.', 'Ze wordt acht jaar.', 'Ze trakteert op fruit.', 'Iedereen zingt voor haar.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Hoe oud wordt Yara? Klik op de zin.', ok: [[0, 1]], al: 0,
      hint: 'Zoek een getal.', uitleg: 'Er staat: "Ze wordt acht jaar."' } }
);

// ===================== Korte oefenteksten groep 6 (niveau 4) =====================
BL_MICRO.push(
  // woord
  { id: 'm4-woord-1', niv: 4, vh: 'woord', al: [['De burgemeester opent de nieuwe brug met een feestelijke ceremonie.', 'Er speelt een fanfare en er wordt een lint doorgeknipt.', 'Daarna mogen de eerste fietsers erover.']],
    q: { vorm: 'mc', v: 'Wat is een "ceremonie"?', o: [{ t: 'Een plechtig moment met vaste onderdelen', ok: 1 }, { t: 'Een soort brug', f: 'verkeerdeplek' }, { t: 'Een muziekband', f: 'deel' }, { t: 'Een schaar om een lint door te knippen', f: 'deel' }],
      bw: [0, 1], hint: 'Kijk wat er allemaal gebeurt bij de opening.', uitleg: 'Bij de opening speelt muziek en wordt een lint doorgeknipt. Zo\'n plechtig moment heet een ceremonie.' } },
  { id: 'm4-woord-2', niv: 4, vh: 'woord', al: [['Na de storm lag het strand vol met afval.', 'Er lagen flessen, touwen en stukken plastic.', 'Twintig vrijwilligers kwamen helpen opruimen.', 'Ze kregen er geen geld voor.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat "vrijwilligers" zijn.', ok: [[0, 3]], al: 0,
      hint: 'Een vrijwilliger helpt mee. Wat krijgt hij er niet voor?', uitleg: 'Vrijwilligers helpen zonder dat ze geld krijgen. Dat staat in de laatste zin.' } },
  { id: 'm4-woord-3', niv: 4, vh: 'woord', al: [['Een kameleon kan van kleur veranderen.', 'Zit hij op een groen blad, dan wordt hij groen.', 'Zo valt hij bijna niet op.', 'Dat heet camouflage.']],
    q: { vorm: 'mc', v: 'Wat betekent "camouflage"?', o: [{ t: 'Je zo kleuren dat je niet opvalt', ok: 1 }, { t: 'Heel snel weglopen', f: 'eigen' }, { t: 'Op een groen blad zitten', f: 'deel' }, { t: 'Een soort hagedis', f: 'verkeerdeplek' }],
      bw: [0, 2], hint: 'Lees de zin vóór "Dat heet camouflage".', uitleg: 'De kameleon krijgt de kleur van zijn plek, zodat hij niet opvalt. Dat is camouflage.' } },
  // verwijzen
  { id: 'm4-verw-1', niv: 4, vh: 'verwijzen', al: [['Lieke en haar broer Joris gingen naar de bibliotheek.', 'Zij zocht een boek over paarden.', 'Hij wilde liever een strip.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "Zij" naar verwijst.', ok: [[0, 0, 'Lieke']], al: 0,
      hint: 'Zij is een meisje. Wie is dat in de eerste zin?', uitleg: '"Zij" is Lieke. "Hij" is haar broer Joris.' } },
  { id: 'm4-verw-2', niv: 4, vh: 'verwijzen', al: [['In de herfst verzamelen eekhoorns noten.', 'Ze begraven die op veel plekken in de grond.', 'In de winter graven ze ze weer op.', 'Niet alle noten worden teruggevonden.', 'Daaruit groeien soms nieuwe bomen.']],
    q: { vorm: 'mc', v: 'Waar verwijst "Daaruit" in de laatste zin naar?', o: [{ t: 'De noten die niet worden teruggevonden', ok: 1 }, { t: 'De eekhoorns', f: 'verwijs' }, { t: 'De grond in de winter', f: 'deel' }, { t: 'Alle bomen in het bos', f: 'eigen' }],
      bw: [0, 3], hint: 'Kijk naar de zin vlak ervoor.', uitleg: 'Uit de noten die de eekhoorn vergeet, groeien soms nieuwe bomen.' } },
  { id: 'm4-verw-3', niv: 4, vh: 'verwijzen', al: [['Op de markt kocht oma appels, peren en een grote meloen.', 'Die laatste was zo zwaar dat ik hem moest dragen.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "Die laatste" naar verwijst.', ok: [[0, 0, 'meloen']], al: 0,
      hint: 'Wat noemt oma als laatste in de eerste zin?', uitleg: '"Die laatste" is het laatste wat genoemd wordt: de meloen.' } },
  // signaal
  { id: 'm4-sign-1', niv: 4, vh: 'signaal', al: [['Pinguïns zijn vogels.', 'Toch kunnen ze niet vliegen.', 'Ze zijn wel heel goede zwemmers.']],
    q: { vorm: 'mc', v: 'Wat laat "Toch" in zin 2 zien?', o: [{ t: 'Iets wat je niet verwacht', ok: 1 }, { t: 'Een reden', f: 'signaal' }, { t: 'Een volgorde', f: 'signaal' }, { t: 'Een voorbeeld', f: 'signaal' }],
      bw: [0, 1], hint: 'Wat verwacht je meestal van een vogel?', uitleg: 'Vogels kunnen meestal vliegen. Pinguïns niet. "Toch" laat zien dat het anders is dan je verwacht.' } },
  { id: 'm4-sign-2', niv: 4, vh: 'signaal', al: [['Sommige dieren houden een winterslaap.', 'Een egel slaapt bijvoorbeeld van november tot maart.', 'Ook vleermuizen slapen de hele winter.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord dat zegt dat er een voorbeeld komt.', ok: [[0, 1, 'bijvoorbeeld']], al: 0,
      hint: 'Zoek in zin 2.', uitleg: '"Bijvoorbeeld" laat zien dat de egel een voorbeeld is van een dier met een winterslaap.' } },
  { id: 'm4-sign-3', niv: 4, vh: 'signaal', al: [['Het meer was bevroren.', 'Toch mochten de kinderen er niet op schaatsen.', 'Het ijs was nog te dun.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'Toch', o: [{ t: 'Toch', ok: 1 }, { t: 'Daarom', f: 'signaal' }, { t: 'Want', f: 'signaal' }, { t: 'Dus', f: 'signaal' }],
      hint: 'Bij bevroren water verwacht je dat je mag schaatsen. Gebeurt dat?', uitleg: 'Het meer was bevroren, maar de kinderen mochten er niet op. Dat is onverwacht, dus past "Toch".' } },
  { id: 'm4-sign-4', niv: 4, vh: 'signaal', al: [['Mohammed had zijn wekker niet gezet.', 'Daardoor kwam hij te laat op school.', 'De juf was niet blij.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'Daardoor', o: [{ t: 'Daardoor', ok: 1 }, { t: 'Toch', f: 'signaal' }, { t: 'Bijvoorbeeld', f: 'signaal' }, { t: 'Eerst', f: 'signaal' }],
      hint: 'Te laat komen: is dat een gevolg van de wekker?', uitleg: 'Omdat de wekker niet was gezet, kwam Mohammed te laat. Bij een gevolg past "Daardoor".' } },
  { id: 'm4-sign-5', niv: 4, vh: 'signaal', al: [['Tijn wilde een hond.', 'Zijn ouders vonden dat geen goed idee, want ze werkten allebei de hele dag.', 'Ze kochten daarom een kat.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord dat een reden aankondigt.', ok: [[0, 1, 'want']], al: 0,
      hint: 'Waarom vonden de ouders een hond geen goed idee?', uitleg: 'Na "want" komt de reden: de ouders werkten allebei de hele dag.' } },
  // structuur
  { id: 'm4-stru-1', niv: 4, vh: 'structuur', al: [['Een vlinder begint zijn leven als een eitje.', 'Uit het eitje komt een rups.', 'De rups eet heel veel en groeit snel.', 'Daarna maakt hij een cocon om zich heen.', 'Na een paar weken kruipt er een vlinder uit.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.', hint: 'Het leven van een vlinder begint met een eitje.', uitleg: 'Eitje, rups, veel eten, cocon, vlinder. Dat is de volgorde.' } },
  { id: 'm4-stru-2', niv: 4, vh: 'structuur', al: [['Fietsen is goed voor je.', 'Je beweegt, zodat je lichaam sterker wordt.', 'Je hebt geen benzine nodig, dus het is goed voor het milieu.', 'En je bent vaak sneller dan met de auto in de stad.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waar de hele tekst over gaat.', ok: [[0, 0]], al: 0,
      hint: 'De andere zinnen geven redenen. Voor welke zin?', uitleg: '"Fietsen is goed voor je" is de hoofdzin. De andere zinnen leggen uit waarom.' } },
  { id: 'm4-stru-3', niv: 4, vh: 'structuur', al: [['Hoe maak je een papieren vliegtuig?', 'Je vouwt een vel papier in de lengte dubbel.', 'Dan vouw je de bovenhoeken naar het midden.', 'Daarna vouw je de vleugels naar beneden.', 'Nu kun je hem laten vliegen.']],
    q: { vorm: 'mc', v: 'Wat voor tekst is dit?', o: [{ t: 'Een tekst die uitlegt hoe je iets maakt', ok: 1 }, { t: 'Een verhaal over een vliegtuig', f: 'structuur' }, { t: 'Een nieuwsbericht', f: 'structuur' }, { t: 'Een gedicht', f: 'structuur' }],
      hint: 'Kijk naar de eerste zin en de woorden "Dan" en "Daarna".', uitleg: 'De tekst geeft stappen om iets te maken. Zo\'n tekst heet een instructie.' } },
  // infereren
  { id: 'm4-inf-1', niv: 4, vh: 'infereren', al: [['Sanne staat bij de bushalte en kijkt steeds op haar horloge.', 'Ze tikt met haar voet op de grond.', 'De bus had er tien minuten geleden al moeten zijn.']],
    q: { vorm: 'mc', v: 'Hoe voelt Sanne zich?', o: [{ t: 'Ongeduldig', ok: 1 }, { t: 'Vrolijk', f: 'eigen' }, { t: 'Bang', f: 'eigen' }, { t: 'Moe', f: 'eigen' }],
      bw: [0, 1], hint: 'Wat doe je als je lang moet wachten?', uitleg: 'Sanne kijkt steeds op haar horloge en tikt met haar voet. De bus is te laat. Ze is ongeduldig.' } },
  { id: 'm4-inf-2', niv: 4, vh: 'infereren', al: [['Toen Ilse thuiskwam, lag de vuilniszak open op de keukenvloer.', 'Overal lagen stukjes papier.', 'Hun hond Bo lag in zijn mand en keek haar niet aan.']],
    q: { vorm: 'wn', v: 'Bo heeft waarschijnlijk de vuilniszak opengemaakt.', ok: 'waar', bw: [0, 2],
      hint: 'Wie was er thuis? En waarom kijkt Bo weg?', uitleg: 'Dat staat er niet, maar Bo was thuis en durft Ilse niet aan te kijken. Dan heeft hij het waarschijnlijk gedaan.' } },
  { id: 'm4-inf-3', niv: 4, vh: 'infereren', al: [['Opa zet zijn bril op, pakt de krant en gaat in zijn stoel bij het raam zitten.', 'Na vijf minuten hoor je een zacht gesnurk.']],
    q: { vorm: 'mc', v: 'Wat is er met opa gebeurd?', o: [{ t: 'Hij is in slaap gevallen.', ok: 1 }, { t: 'Hij leest de krant voor.', f: 'eigen' }, { t: 'Hij is naar buiten gegaan.', f: 'eigen' }, { t: 'Hij is zijn bril kwijt.', f: 'eigen' }],
      bw: [0, 1], hint: 'Wanneer snurk je?', uitleg: 'Gesnurk hoor je als iemand slaapt. Opa is dus in slaap gevallen.' } },
  // bewaken
  { id: 'm4-bew-1', niv: 4, vh: 'bewaken', al: [['De Afsluitdijk ligt tussen Noord-Holland en Friesland.', 'Hij is ongeveer dertig kilometer lang.', 'Er loopt een snelweg overheen.']],
    q: { vorm: 'wn', v: 'De Afsluitdijk ligt tussen Noord-Holland en Groningen.', ok: 'niet', bw: [0, 0],
      hint: 'Lees de eerste zin precies.', uitleg: 'De dijk ligt tussen Noord-Holland en Friesland, niet Groningen.' } },
  { id: 'm4-bew-2', niv: 4, vh: 'bewaken', al: [['Op woensdag gaat groep 6 naar het museum.', 'Ze vertrekken om negen uur met de bus.', 'Neem een lunchpakket en iets te drinken mee.']],
    q: { vorm: 'wn', v: 'In het museum mogen de kinderen foto\'s maken.', ok: 'staat',
      hint: 'Staat er iets over foto\'s?', uitleg: 'Over foto\'s staat niets in de tekst. Je weet het dus niet.' } },
  { id: 'm4-bew-3', niv: 4, vh: 'bewaken', al: [['Een olifant drinkt per dag wel honderd liter water.', 'Hij zuigt het water op met zijn slurf.', 'Daarna spuit hij het in zijn mond.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt hoe een olifant drinkt.', ok: [[0, 1], [0, 2]], al: 0,
      hint: 'Wat doet de olifant met zijn slurf?', uitleg: 'Hij zuigt water op met zijn slurf en spuit het daarna in zijn mond.' } }
);

// ===================== Korte oefenteksten groep 8 (niveau 6) =====================
BL_MICRO.push(
  // woord
  { id: 'm6-woord-1', niv: 6, vh: 'woord', al: [['De oude fabriek stond al jaren leeg en raakte steeds meer in verval.', 'Ramen waren kapot, het dak lekte en overal groeide onkruid.', 'De gemeente wil het gebouw nu opknappen en er woningen van maken.']],
    q: { vorm: 'mc', v: 'Wat betekent "in verval raken"?', o: [{ t: 'Steeds verder kapotgaan', ok: 1 }, { t: 'Opgeknapt worden', f: 'omgekeerd' }, { t: 'Leeg komen te staan', f: 'deel' }, { t: 'Omvallen tijdens een storm', f: 'letterlijk' }],
      bw: [0, 1], hint: 'Lees in zin 2 hoe de fabriek eruitziet.', uitleg: 'Kapotte ramen, een lekkend dak en onkruid: de fabriek ging steeds verder kapot. Dat is in verval raken.' } },
  { id: 'm6-woord-2', niv: 6, vh: 'woord', al: [['Veel wetenschappers zijn sceptisch over het nieuwe medicijn.', 'Ze willen eerst meer onderzoek zien voordat ze geloven dat het echt werkt.', 'De fabrikant zegt juist dat het een doorbraak is.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die uitlegt wat "sceptisch" betekent.', ok: [[0, 1]], al: 0,
      hint: 'Wat willen de wetenschappers eerst zien?', uitleg: 'Wie sceptisch is, twijfelt en wil eerst bewijs zien. Dat staat in zin 2.' } },
  { id: 'm6-woord-3', niv: 6, vh: 'woord', al: [['Na de overstroming kwam er hulp uit het hele land.', 'Mensen gaven dekens, kleren en eten.', 'Die solidariteit maakte grote indruk op de bewoners.']],
    q: { vorm: 'mc', v: 'Wat betekent "solidariteit" hier?', o: [{ t: 'Elkaar helpen als het nodig is', ok: 1 }, { t: 'Een grote overstroming', f: 'verkeerdeplek' }, { t: 'Dekens en kleren', f: 'deel' }, { t: 'Indruk maken op iemand', f: 'letterlijk' }],
      bw: [0, 1], hint: 'Wat deden mensen uit het hele land?', uitleg: 'Mensen hielpen de getroffen bewoners. Die steun aan elkaar heet solidariteit.' } },
  // verwijzen
  { id: 'm6-verw-1', niv: 6, vh: 'verwijzen', al: [['Tussen 1940 en 1945 was Nederland bezet door Duitsland.', 'In die jaren moest Anne Frank met haar familie onderduiken in een achterhuis in Amsterdam.', 'Daar schreef ze haar beroemde dagboek.']],
    q: { vorm: 'mc', v: 'Waar verwijst "Daar" in de laatste zin naar?', o: [{ t: 'Het achterhuis in Amsterdam', ok: 1 }, { t: 'Duitsland', f: 'verwijs' }, { t: 'Heel Nederland', f: 'eigen' }, { t: 'De jaren 1940 tot 1945', f: 'verwijs' }],
      bw: [0, 1], hint: '"Daar" is een plek. Welke plek wordt vlak ervoor genoemd?', uitleg: '"Daar" verwijst naar het achterhuis, waar Anne Frank ondergedoken zat.' } },
  { id: 'm6-verw-2', niv: 6, vh: 'verwijzen', al: [['De school wilde een moestuin aanleggen, maar de ouderraad had twijfels.', 'Wie zou er in de zomervakantie voor zorgen?', 'Dat probleem werd opgelost door buurtbewoners, die beloofden om de beurt water te geven.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt welk probleem "Dat probleem" is.', ok: [[0, 1]], al: 0,
      hint: 'Waar twijfelde de ouderraad over?', uitleg: '"Dat probleem" is de vraag wie in de zomervakantie voor de moestuin zou zorgen.' } },
  { id: 'm6-verw-3', niv: 6, vh: 'verwijzen', al: [['Bijen en wespen lijken op elkaar, maar er zijn duidelijke verschillen.', 'De eerste zijn behaard en maken honing.', 'De laatste zijn glad en hebben een smalle taille.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord waar "De laatste" naar verwijst.', ok: [[0, 0, 'wespen']], al: 0,
      hint: 'Welk dier wordt in zin 1 als laatste genoemd?', uitleg: '"De eerste" zijn de bijen, "de laatste" zijn de wespen.' } },
  // signaal
  { id: 'm6-sign-1', niv: 6, vh: 'signaal', al: [['Zonnepanelen leveren groene stroom.', 'Bovendien worden ze steeds goedkoper.', 'Een nadeel is wel dat ze \'s nachts niets opleveren.']],
    q: { vorm: 'mc', v: 'Wat laat "Bovendien" in zin 2 zien?', o: [{ t: 'Er komt nog een voordeel bij.', ok: 1 }, { t: 'Er komt een nadeel.', f: 'signaal' }, { t: 'Er komt een gevolg.', f: 'signaal' }, { t: 'Er komt een voorbeeld.', f: 'signaal' }],
      bw: [0, 1], hint: 'Zin 1 noemt een voordeel. Wat doet zin 2?', uitleg: '"Bovendien" betekent: daar komt nog iets bij. Zin 2 noemt een tweede voordeel.' } },
  { id: 'm6-sign-2', niv: 6, vh: 'signaal', al: [['Hoewel het die dag flink regende, ging de wandeltocht gewoon door.', 'Bijna alle deelnemers kwamen opdagen.']],
    q: { vorm: 'klik', doel: 'woord', v: 'Klik op het woord dat een tegenstelling aankondigt.', ok: [[0, 0, 'hoewel']], al: 0,
      hint: 'Regen en toch wandelen: welk woord laat dat zien?', uitleg: '"Hoewel" laat zien dat iets doorgaat terwijl je het anders zou verwachten.' } },
  { id: 'm6-sign-3', niv: 6, vh: 'signaal', al: [['Je kunt het beste een fietshelm dragen.', 'Mocht je toch vallen, dan beschermt hij je hoofd.', 'Ook in het donker is een helm met reflectie handig.']],
    q: { vorm: 'mc', v: 'Wat betekent "Mocht je toch vallen" in zin 2?', o: [{ t: 'Als je onverhoopt valt', ok: 1 }, { t: 'Je mag vallen', f: 'letterlijk' }, { t: 'Omdat je gevallen bent', f: 'signaal' }, { t: 'Je valt zeker', f: 'omgekeerd' }],
      bw: [0, 1], hint: '"Mocht" betekent hier niet "mag". Het gaat over iets wat kan gebeuren.', uitleg: '"Mocht je vallen" is een voorwaarde: als het gebeurt dat je valt.' } },
  { id: 'm6-sign-4', niv: 6, vh: 'signaal', al: [['De wolf was lang verdwenen uit Nederland.', 'Sinds 2015 komen er echter weer wolven voor.', 'Niet iedereen is daar blij mee.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 1], woord: 'echter', o: [{ t: 'echter', ok: 1 }, { t: 'daarom', f: 'signaal' }, { t: 'want', f: 'signaal' }, { t: 'eerst', f: 'signaal' }],
      hint: 'De wolf was verdwenen. Wat gebeurt er nu?', uitleg: 'Eerst was de wolf weg, nu is hij terug. Dat is een tegenstelling, dus past "echter".' } },
  { id: 'm6-sign-5', niv: 6, vh: 'signaal', al: [['In de middeleeuwen waren straten vaak smerig.', 'Mensen gooiden hun afval gewoon naar buiten.', 'Ziektes konden zich daardoor makkelijk verspreiden.']],
    q: { vorm: 'gat', v: 'Welk woord past op de lege plek?', plek: [0, 2], woord: 'daardoor', o: [{ t: 'daardoor', ok: 1 }, { t: 'want', f: 'signaal' }, { t: 'maar', f: 'signaal' }, { t: 'omdat', f: 'signaal' }],
      hint: 'Is het verspreiden van ziektes een gevolg van het afval?', uitleg: 'Door het afval op straat verspreidden ziektes zich. Bij een gevolg past "daardoor".' } },
  // structuur
  { id: 'm6-stru-1', niv: 6, vh: 'structuur', al: [['Hoe ontstaat een regenboog?', 'Zonlicht lijkt wit, maar bestaat uit alle kleuren.', 'Als het licht door regendruppels gaat, wordt het gebroken.', 'Daardoor gaan de kleuren uit elkaar.', 'Zo zie je een boog van rood tot paars.']],
    q: { vorm: 'orden', v: 'Zet de zinnen in de goede volgorde.', hint: 'Begin met de vraag. Volg daarna wat er met het licht gebeurt.', uitleg: 'Eerst de vraag, dan: licht bestaat uit kleuren, het licht wordt gebroken, de kleuren gaan uit elkaar, je ziet een boog.' } },
  { id: 'm6-stru-2', niv: 6, vh: 'structuur', al: [['Er zijn drie redenen om minder vlees te eten.', 'Ten eerste is het beter voor het klimaat.', 'Ten tweede is het vaak gezonder.', 'Ten derde hebben er dan minder dieren een slecht leven.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die aankondigt hoe de tekst is opgebouwd.', ok: [[0, 0]], al: 0,
      hint: 'Welke zin vertelt hoeveel redenen er komen?', uitleg: 'Zin 1 kondigt drie redenen aan. Daarna komen ze één voor één.' } },
  { id: 'm6-stru-3', niv: 6, vh: 'structuur', al: [['Vroeger waren telefoons groot en zwaar, en je kon er alleen mee bellen.', 'Tegenwoordig past een telefoon in je broekzak.', 'Je maakt er foto\'s mee, je speelt spelletjes en je zoekt alles op.']],
    q: { vorm: 'mc', v: 'Hoe is deze tekst opgebouwd?', o: [{ t: 'Als een vergelijking tussen vroeger en nu', ok: 1 }, { t: 'Als stappen die je moet volgen', f: 'structuur' }, { t: 'Als een probleem met een oplossing', f: 'structuur' }, { t: 'Als een verhaal met een spannend einde', f: 'structuur' }],
      hint: 'Let op de woorden "Vroeger" en "Tegenwoordig".', uitleg: 'De tekst zet vroeger en nu naast elkaar. Dat is een vergelijking.' } },
  // infereren
  { id: 'm6-inf-1', niv: 6, vh: 'infereren', al: [['Toen meester Ruud de klas binnenkwam, werd het meteen stil.', 'Zonder iets te zeggen legde hij een voetbal en een scherf glas op zijn bureau.', 'Niemand durfde hem aan te kijken.']],
    q: { vorm: 'mc', v: 'Waarom durft niemand de meester aan te kijken?', o: [{ t: 'Ze weten dat iemand van de klas de ruit heeft gebroken.', ok: 1 }, { t: 'De meester is ziek.', f: 'eigen' }, { t: 'Ze zijn blij dat de meester er is.', f: 'omgekeerd' }, { t: 'De meester heeft de ruit zelf gebroken.', f: 'eigen' }],
      bw: [0, 1], hint: 'Wat legt de meester neer? En hoe reageert de klas?', uitleg: 'Het staat er niet, maar de klas wordt stil en kijkt weg als ze de bal en het glas zien. Ze voelen zich schuldig.' } },
  { id: 'm6-inf-2', niv: 6, vh: 'infereren', al: [['Het was drie uur \'s nachts.', 'In de verte klonk een brandweersirene, die steeds harder werd.', 'Toen zag Eva door haar raam blauwe lichten in haar eigen straat.']],
    q: { vorm: 'wn', v: 'De brandweer moest naar Eva\'s straat.', ok: 'waar', bw: [0, 2],
      hint: 'Waar ziet Eva de blauwe lichten?', uitleg: 'De sirene komt dichterbij en de lichten zijn in haar straat. Je kunt concluderen dat de brandweer daar moest zijn.' } },
  { id: 'm6-inf-3', niv: 6, vh: 'infereren', al: [['Ondanks de waarschuwingen ging de man met zijn boot de zee op.', 'Een paar uur later moest de reddingsbrigade uitrukken.']],
    q: { vorm: 'mc', v: 'Wat gebeurde er waarschijnlijk?', o: [{ t: 'De man kwam op zee in de problemen.', ok: 1 }, { t: 'De man ving veel vis.', f: 'eigen' }, { t: 'De reddingsbrigade ging oefenen.', f: 'eigen' }, { t: 'Er was geen gevaar.', f: 'omgekeerd' }],
      bw: [0, 1], hint: 'Wanneer rukt een reddingsbrigade uit?', uitleg: 'De man negeerde de waarschuwingen en daarna moest de reddingsbrigade komen. Hij kwam dus in de problemen.' } },
  // bewaken
  { id: 'm6-bew-1', niv: 6, vh: 'bewaken', al: [['De Nederlandse schilder Vincent van Gogh leefde van 1853 tot 1890.', 'Tijdens zijn leven verkocht hij maar heel weinig schilderijen.', 'Nu zijn ze miljoenen waard.']],
    q: { vorm: 'wn', v: 'Van Gogh werd rijk van zijn schilderijen.', ok: 'niet', bw: [0, 1],
      hint: 'Verkocht hij veel toen hij leefde?', uitleg: 'Hij verkocht tijdens zijn leven maar heel weinig. Pas later werden zijn schilderijen veel waard.' } },
  { id: 'm6-bew-2', niv: 6, vh: 'bewaken', al: [['Het Rijksmuseum in Amsterdam is een van de bekendste musea van Nederland.', 'Je kunt er onder andere De Nachtwacht van Rembrandt zien.', 'Elk jaar komen er meer dan twee miljoen bezoekers.']],
    q: { vorm: 'wn', v: 'In het Rijksmuseum zijn ook schilderijen van Van Gogh te zien.', ok: 'staat',
      hint: 'Wordt Van Gogh in de tekst genoemd?', uitleg: 'Van Gogh wordt niet genoemd. Met deze tekst weet je het dus niet.' } },
  { id: 'm6-bew-3', niv: 6, vh: 'bewaken', al: [['De meeste vogels in Nederland bouwen een nest in een boom of struik.', 'De oeverzwaluw doet het anders.', 'Hij graaft een gang in een steile zandwand langs het water.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin die zegt waar de oeverzwaluw zijn nest maakt.', ok: [[0, 2]], al: 0,
      hint: 'Lees na "De oeverzwaluw doet het anders".', uitleg: 'De oeverzwaluw graaft een gang in een zandwand langs het water.' } },
  // kritisch
  { id: 'm6-krit-1', niv: 6, vh: 'kritisch', al: [['De nieuwe skatebaan is op 1 juni geopend.', 'Hij ligt naast de sporthal.', 'Volgens mij is het de mooiste skatebaan van het land.']],
    q: { vorm: 'klik', doel: 'zin', v: 'Klik op de zin met een mening.', ok: [[0, 2]], al: 0,
      hint: 'Welke zin kun je niet controleren?', uitleg: '"De mooiste skatebaan" is een mening. Dat de baan op 1 juni openging, is een feit dat je kunt nagaan.' } },
  { id: 'm6-krit-2', niv: 6, vh: 'kritisch', al: [['"Gamen is slecht voor kinderen", zegt de schrijver van een blog.', 'Hij geeft geen bronnen of onderzoek.', 'Hij vertelt alleen dat zijn neefje na het gamen chagrijnig was.']],
    q: { vorm: 'mc', v: 'Waarom is dit bewijs zwak?', o: [{ t: 'Het gaat maar over één kind.', ok: 1 }, { t: 'Gamen is altijd goed.', f: 'eigen' }, { t: 'De schrijver heeft geen neefje.', f: 'omgekeerd' }, { t: 'Het blog is te kort.', f: 'eigen' }],
      bw: [0, 2], hint: 'Over hoeveel kinderen gaat het voorbeeld?', uitleg: 'Eén neefje zegt niets over alle kinderen. Daarvoor heb je onderzoek met veel kinderen nodig.' } },
  { id: 'm6-krit-3', niv: 6, vh: 'kritisch', al: [['Een reclame zegt: "Met SuperSap ben je de hele dag fit!"', 'Op het pak staat in kleine letters dat er veel suiker in zit.', 'De maker van het sap verdient geld als jij het koopt.']],
    q: { vorm: 'mc', v: 'Waarom moet je kritisch zijn op deze reclame?', o: [{ t: 'De maker wil dat je het sap koopt.', ok: 1 }, { t: 'Sap is altijd ongezond.', f: 'eigen' }, { t: 'De letters op het pak zijn klein.', f: 'deel' }, { t: 'Fit zijn is niet belangrijk.', f: 'eigen' }],
      bw: [0, 2], hint: 'Wie heeft de reclame gemaakt, en wat wil die?', uitleg: 'De maker verdient aan het sap. Daarom vertelt de reclame alleen de goede kant.' } }
);

// ---------- Begin groep 3: eerste zinnen ----------
// Voor kinderen die net leren lezen: één of twee stukjes met heel korte zinnen en klankzuivere woorden.
// De instaptoets van groep 3 begint met instap-0; wie daar 4 of 5 goed heeft, gaat door naar instap-1.
BL_THEMAS.unshift({ id: 'eerste', naam: 'Eerste zinnen', ic: '🔤', zin: 'Korte zinnen lezen en snappen wat er staat.', zinJong: 'Lees een paar korte zinnen.' });
BL_TEKSTEN.push(
  { id: 'n1-eerste-1', thema: 'eerste', niv: 1, nr: 1, begin: true, titel: 'De vis', pic: '🐟',
    al: [['Ik zie een vis.', 'De vis is rood.', 'De vis zit in de kom.']],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Welke kleur heeft de vis?',
        o: [{ t: 'Rood', ok: 1 }, { t: 'Blauw', f: 'eigen' }, { t: 'Geel', f: 'eigen' }],
        bw: [0, 1], hint: 'Lees de tweede zin.', uitleg: 'Er staat: "De vis is rood."' },
      { vh: 'bewaken', vorm: 'klik', doel: 'woord', v: 'Waar zit de vis? Klik op dat woord.',
        ok: [[0, 2, 'kom']], al: 0, hint: 'Lees de laatste zin.', uitleg: 'De vis zit in de kom.' },
      { vh: 'bewaken', vorm: 'wn', v: 'De vis is blauw.', ok: 'niet', bw: [0, 1],
        hint: 'Welke kleur staat er in de tekst?', uitleg: 'Er staat: "De vis is rood." De vis is dus niet blauw.' }
    ] },
  { id: 'n1-eerste-2', thema: 'eerste', niv: 1, nr: 2, begin: true, titel: 'Sam en de bal', pic: '⚽',
    al: [['Sam heeft een bal.', 'Hij gooit de bal hoog.', 'De bal valt in de boom.']],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'Sam heeft een bal.', ok: 'waar', bw: [0, 0],
        hint: 'Lees de eerste zin.', uitleg: 'Er staat: "Sam heeft een bal."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie is "Hij"? Klik op dat woord.',
        ok: [[0, 0, 'sam']], al: 0, hint: 'Wie staat er in de zin ervoor?', uitleg: '"Hij" is Sam. Over hem gaat de zin ervoor.' },
      { vh: 'woord', vorm: 'mc', v: 'Waar valt de bal?',
        o: [{ t: 'In de boom', ok: 1 }, { t: 'In het water', f: 'eigen' }, { t: 'Op het dak', f: 'eigen' }],
        bw: [0, 2], hint: 'Lees de laatste zin.', uitleg: 'De bal valt in de boom.' },
      { vh: 'bewaken', vorm: 'klik', doel: 'zin', v: 'Wat doet Sam met de bal? Klik op de zin.',
        ok: [[0, 1]], al: 0, hint: 'Zoek de zin met "gooit".', uitleg: 'Sam gooit de bal hoog.' }
    ] },
  { id: 'n1-eerste-3', thema: 'eerste', niv: 1, nr: 3, begin: true, titel: 'De maan', pic: '🌙',
    al: [['Het is nacht.', 'Mama en ik kijken naar de maan.', 'De maan is rond en wit.'], ['Ik ben moe.', 'Ik ga naar bed.']],
    vragen: [
      { vh: 'woord', vorm: 'mc', v: 'Wanneer kijken ze naar de maan?',
        o: [{ t: 'In de nacht', ok: 1 }, { t: 'In de ochtend', f: 'omgekeerd' }, { t: 'Op school', f: 'eigen' }],
        bw: [0, 0], hint: 'Lees de eerste zin.', uitleg: 'Er staat: "Het is nacht."' },
      { vh: 'bewaken', vorm: 'wn', v: 'De maan is rond.', ok: 'waar', bw: [0, 2],
        hint: 'Hoe ziet de maan eruit?', uitleg: 'Er staat: "De maan is rond en wit."' },
      { vh: 'bewaken', vorm: 'klik', doel: 'woord', v: 'Waar gaat het kind naartoe? Klik op dat woord.',
        ok: [[1, 1, 'bed']], al: 1, hint: 'Lees het laatste stukje.', uitleg: 'Het kind gaat naar bed.' },
      { vh: 'infereren', vorm: 'mc', v: 'Waarom gaat het kind naar bed?',
        o: [{ t: 'Het kind is moe.', ok: 1 }, { t: 'Het is ochtend.', f: 'omgekeerd' }, { t: 'Mama is boos.', f: 'eigen' }],
        bw: [1, 0], hint: 'Lees de zin vóór "Ik ga naar bed."', uitleg: 'Het kind zegt: "Ik ben moe." Daarom gaat het naar bed.' }
    ] },
  { id: 'instap-0', thema: 'instap', niv: 1, instap: true, begin: true, nr: 1, titel: 'De kip', pic: '🐔',
    al: [['Dit is een kip.', 'De kip is bruin.', 'Ze legt een ei.'], ['Het ei is wit.', 'Tim pakt het ei.']],
    vragen: [
      { vh: 'bewaken', vorm: 'wn', v: 'De kip is wit.', ok: 'niet', bw: [0, 1], hint: '', uitleg: 'Er staat: "De kip is bruin."' },
      { vh: 'verwijzen', vorm: 'klik', doel: 'woord', v: 'Wie is "Ze"? Klik op dat woord.', ok: [[0, 0, 'kip']], al: 0, hint: '', uitleg: '"Ze" is de kip.' },
      { vh: 'woord', vorm: 'mc', v: 'Wat legt de kip?',
        o: [{ t: 'Een ei', ok: 1 }, { t: 'Een bal', f: 'eigen' }, { t: 'Een veer', f: 'eigen' }], bw: [0, 2], hint: '', uitleg: 'Er staat: "Ze legt een ei."' },
      { vh: 'bewaken', vorm: 'klik', doel: 'woord', v: 'Wie pakt het ei? Klik op dat woord.', ok: [[1, 1, 'tim']], al: 1, hint: '', uitleg: 'Tim pakt het ei.' },
      { vh: 'woord', vorm: 'mc', v: 'Welke kleur heeft het ei?',
        o: [{ t: 'Wit', ok: 1 }, { t: 'Bruin', f: 'verkeerdeplek' }, { t: 'Geel', f: 'eigen' }], bw: [1, 0], hint: '', uitleg: 'Er staat: "Het ei is wit." Bruin is de kip.' }
    ] }
);

if (typeof module !== 'undefined') module.exports = { BL_THEMAS, BL_TEKSTEN, BL_MICRO };
