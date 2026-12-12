/* Demovragen van de vakken zelf (aangeleverd door de vakthreads, omgezet met tools/demo-vakken.mjs).
   Zelfde vorm en regels als demo/vragen.js. */
DEMO_VAKKEN.engels = {"naam":"Engels","wm":"woordmerk-engels-donker.svg"};
DEMO_VRAGEN.engels = // engels: 4 groepen × 4 vragen (thread 5 Engels, 12-12-2026). Groep 3-4 leest nog niet: daar plaatjes en hardop zeggen.
{
  1: [
    { vorm: 'koppel', vraag: 'Koppel het Engelse woord aan het plaatje.', paren: [['dog', '🐶'], ['cat', '🐱'], ['fish', '🐟']],
      hint: 'Zeg de Engelse woorden hardop. Welke lijken op een Nederlands woord?',
      uitleg: 'Dog is hond, cat is kat en fish is vis.' },
    { vorm: 'mc', vraag: 'Welke kleur is red?', opties: ['rood', 'geel', 'blauw'], goed: 0,
      hint: 'Red lijkt een beetje op een Nederlands woord.',
      uitleg: 'Red is rood. Geel is yellow en blauw is blue.' },
    { vorm: 'volgorde', vraag: 'Zet de getallen in de goede volgorde, van klein naar groot.', goed: ['one', 'two', 'three', 'four'],
      hint: 'One is één.',
      uitleg: 'One, two, three, four: één, twee, drie, vier.' },
    { vorm: 'koppel', vraag: 'Koppel het Engelse woord aan het plaatje.', paren: [['apple', '🍎'], ['banana', '🍌'], ['milk', '🥛']],
      hint: 'Apple lijkt op appel. En milk?',
      uitleg: 'Apple is appel, banana is banaan en milk is melk.' }
  ],
  2: [
    { vorm: 'tekst', vraag: 'Vul in: I … ten years old.', goed: ['am'],
      hint: 'Bij I hoort een vorm van to be (zijn).',
      uitleg: 'I am ten years old. Bij I hoort am, bij you hoort are en bij he en she hoort is.' },
    { vorm: 'koppel', vraag: 'Deze Engelse woorden lijken op Nederlandse woorden. Koppel ze.', paren: [['house', 'huis'], ['book', 'boek'], ['summer', 'zomer']],
      hint: 'Zeg het Engelse woord hardop. Welk Nederlands woord klinkt bijna hetzelfde?',
      uitleg: 'House is huis, book is boek en summer is zomer. Engels en Nederlands zijn familie, daarom lijken veel woorden op elkaar.' },
    { vorm: 'mc', vraag: 'Hoe zeg je in het Engels: Ik heb een broer?', opties: ['I am a brother.', 'I have a brother.', 'I has a brother.'], goed: 1,
      hint: 'Hebben is in het Engels have. Bij I hoort have.',
      uitleg: 'I have a brother. I am betekent ik ben. Has gebruik je bij he, she en it.' },
    { vorm: 'volgorde', vraag: 'Zet de woorden in de goede volgorde. Dan maak je een vraag.', goed: ['Do', 'you', 'like', 'pizza?'],
      hint: 'Een Engelse vraag begint vaak met Do.',
      uitleg: 'Do you like pizza? In het Nederlands zeg je "Vind jij…", maar in het Engels begin je de vraag met Do.' }
  ],
  3: [
    { vorm: 'tekst', vraag: 'Vul in: She … to school every day. (walk)', goed: ['walks'],
      hint: 'Bij he, she en it komt er in de tegenwoordige tijd iets achter het werkwoord.',
      uitleg: 'Bij he, she en it zet je een -s achter het werkwoord: she walks.' },
    { vorm: 'koppel', vraag: 'Pas op, valse vrienden! Koppel het Engelse woord aan wat het echt betekent.', paren: [['gift', 'cadeau'], ['room', 'kamer'], ['boot', 'laars']],
      hint: 'Deze woorden lijken op Nederlandse woorden, maar betekenen iets anders.',
      uitleg: 'Gift is een cadeau (geen gif), room is een kamer en boot is een laars (een boot is a boat).' },
    { vorm: 'volgorde', vraag: 'Je vraagt de weg. Zet de stukjes in de goede volgorde.', goed: ['Excuse me,', 'where is', 'the station?'],
      hint: 'Begin beleefd.',
      uitleg: 'Excuse me, where is the station? Met excuse me vraag je beleefd om aandacht.' },
    { vorm: 'mc', vraag: 'Op het station hoor je: "The train leaves at half past three." Hoe laat vertrekt de trein?', opties: ['half drie', 'half vier', 'kwart over drie'], goed: 1,
      hint: 'Half past three betekent: een half uur ná drie uur.',
      uitleg: 'Half past three is half vier. Let op: in het Nederlands tel je naar het volgende hele uur, in het Engels vanaf het vorige.' }
  ],
  4: [
    { vorm: 'mc', vraag: 'Welke zin is goed?', opties: ['He don’t like football.', 'He doesn’t like football.', 'He not likes football.'], goed: 1,
      hint: 'Bij he, she en it gebruik je in een ontkenning does, niet do.',
      uitleg: 'He doesn’t like football. Bij he, she en it is het does not, kort doesn’t. Het werkwoord like krijgt dan geen -s.' },
    { vorm: 'tekst', vraag: 'Vul de goede vorm in: I … here since 2020. (live)', goed: ['have lived', "'ve lived", '’ve lived'],
      hint: 'Het begon in het verleden en het is nog steeds zo.',
      uitleg: 'Met since en iets dat nog doorloopt gebruik je de present perfect: I have lived here since 2020. In het Nederlands zeg je "ik woon", maar I live here since 2020 is fout.' },
    { vorm: 'koppel', vraag: 'Koppel het signaalwoord aan de betekenis.', paren: [['however', 'maar, echter'], ['therefore', 'daarom'], ['although', 'hoewel']],
      hint: 'Welk woord geeft een tegenstelling, welk een gevolg, en welk een toegeving?',
      uitleg: 'However is echter (tegenstelling), therefore is daarom (gevolg) en although is hoewel (toegeving). Signaalwoorden helpen je bij het lezen van examenteksten.' },
    { vorm: 'volgorde', vraag: 'Zet de stukjes in de goede volgorde.', goed: ['I have', 'never been', 'to', 'Scotland.'],
      hint: 'Never staat tussen have en been.',
      uitleg: 'I have never been to Scotland. Woordjes als never en always staan tussen have en het voltooid deelwoord.' }
  ]
};
DEMO_VAKKEN.natuur = {"naam":"Natuur & Techniek","icoon":"natuur"};
DEMO_VRAGEN.natuur = // natuur: 4 groepen × 4 vragen (thread 8 Natuur en Techniek, 12-12). Feiten nagekeken, taalcheck gedraaid.
// Per groep hooguit één mc, nooit twee keer dezelfde vorm na elkaar. Vragen 1.1, 2.1 en 4.1 komen uit DEMO_EXTRA.natuur.
{
  1: [
    { vorm: 'volgorde', vraag: 'Zo groeit een kikker. Zet het op volgorde.', goed: ['kikkerdril', 'kikkervisje', 'kikkervisje met pootjes', 'kikker'],
      hint: 'Een kikker begint als een eitje in het water.',
      uitleg: 'Eerst zijn er eitjes: kikkerdril. Daaruit komen kikkervisjes. Die krijgen pootjes en worden een kikker.' },
    { vorm: 'tekst', vraag: 'Welk seizoen komt na de winter?', goed: ['lente', 'de lente', 'voorjaar', 'het voorjaar'],
      hint: 'Na de koude tijd worden de dagen langer en komen de eerste bloemen.',
      uitleg: 'Na de winter komt de lente. Dan worden de dagen langer en gaan bloemen en bomen weer groeien.' },
    { vorm: 'koppel', vraag: 'Koppel elk dier aan zijn jong.', paren: [['schaap', 'lam'], ['koe', 'kalf'], ['paard', 'veulen']],
      hint: 'Een jong dier heeft vaak een eigen naam. Denk aan de kinderboerderij.',
      uitleg: 'Het jong van een schaap is een lam, van een koe een kalf en van een paard een veulen.' },
    { vorm: 'mc', vraag: 'Wat blijft op het water drijven?', opties: ['Een kurk', 'Een sleutel', 'Een knikker'], goed: 0,
      hint: 'Iets wat licht is voor zijn grootte, zakt niet weg.',
      uitleg: 'Een kurk is heel licht voor zijn grootte. Daarom drijft hij. Een sleutel en een knikker zijn zwaar voor hun grootte en zinken.' }
  ],
  2: [
    { vorm: 'koppel', vraag: 'Koppel elk dier aan wat het eet.', paren: [['koe', 'planteneter'], ['wolf', 'vleeseter'], ['varken', 'alleseter']],
      hint: 'Een alleseter eet zowel planten als vlees.',
      uitleg: 'Een koe eet gras: een planteneter. Een wolf jaagt op andere dieren: een vleeseter. Een varken eet planten én vlees: een alleseter.' },
    { vorm: 'getal', vraag: 'Bij hoeveel graden Celsius bevriest water?', eenheid: '°C', goed: 0,
      hint: 'Zoek op de thermometer de plek waar plus en min elkaar raken.',
      uitleg: 'Water bevriest bij 0 °C. Is het kouder, dan wordt water ijs. Is het warmer, dan smelt het ijs weer.' },
    { vorm: 'mc', vraag: 'Wat heb je nodig om een lampje te laten branden met een batterij?', opties: ['Een gesloten stroomkring', 'Eén draad naar de batterij', 'Een lampje zonder draden'], goed: 0,
      hint: 'De stroom moet van de batterij door het lampje en weer terug kunnen.',
      uitleg: 'Stroom loopt alleen door een gesloten kring: van de batterij, door het lampje en weer terug naar de batterij. Met één draad is de kring open.' },
    { vorm: 'volgorde', vraag: 'Zo wordt een vlinder geboren. Zet het op volgorde.', goed: ['eitje', 'rups', 'pop', 'vlinder'],
      hint: 'Een vlinder begint niet als vlinder, maar als een heel klein eitje op een blad.',
      uitleg: 'Uit het eitje komt een rups. De rups eet veel en maakt een pop. In de pop verandert hij in een vlinder.' }
  ],
  3: [
    { vorm: 'tekst', vraag: 'Water verdampt, vormt wolken en valt als regen terug. Hoe heet deze kringloop?', goed: ['waterkringloop', 'de waterkringloop', 'kringloop van water', 'de kringloop van water'],
      hint: 'Het water gaat steeds rond, van de zee naar de lucht en terug.',
      uitleg: 'Dit heet de waterkringloop. De zon laat water verdampen, de waterdamp koelt af tot wolken en de regen stroomt via rivieren terug naar zee.' },
    { vorm: 'koppel', vraag: 'Koppel elk orgaan aan zijn taak.', paren: [['hart', 'pompt het bloed rond'], ['longen', 'nemen zuurstof op'], ['nieren', 'maken het bloed schoon']],
      hint: 'Denk aan wat er in je lijf gebeurt als je hard rent: je ademt sneller en je voelt je hart kloppen.',
      uitleg: 'Het hart pompt het bloed door je lichaam. In de longen komt zuurstof in je bloed. De nieren halen afvalstoffen uit het bloed en maken er urine van.' },
    { vorm: 'mc', vraag: 'Waardoor hebben we op aarde dag en nacht?', opties: ['De aarde draait om haar as', 'De zon draait om de aarde', 'De maan schuift voor de zon'], goed: 0,
      hint: 'Eén keer in de 24 uur draait er iets helemaal rond.',
      uitleg: 'De aarde draait in 24 uur één keer om haar as. De kant die naar de zon gekeerd is, heeft dag. De andere kant heeft nacht.' },
    { vorm: 'volgorde', vraag: 'Zet deze voedselketen op volgorde. Begin bij de plant.', goed: ['gras', 'sprinkhaan', 'kikker', 'reiger'],
      hint: 'Een voedselketen begint altijd bij een plant. Wie eet die plant op?',
      uitleg: 'De sprinkhaan eet gras, de kikker eet de sprinkhaan en de reiger eet de kikker. Elke pijl betekent: wordt gegeten door.' }
  ],
  4: [
    { vorm: 'mc', vraag: 'Een plant maakt bij fotosynthese zuurstof. Wat maakt de plant nog meer?', opties: ['Glucose (suiker)', 'Koolstofdioxide', 'Stikstof'], goed: 0,
      hint: 'De plant gebruikt koolstofdioxide en water. Wat heeft de plant zelf nodig als voedsel?',
      uitleg: 'Met licht maakt de plant van koolstofdioxide en water glucose en zuurstof. Koolstofdioxide neemt de plant op, die maakt hij niet.' },
    { vorm: 'getal', vraag: 'Een blokje heeft een massa van 54 g en een volume van 20 cm³. Wat is de dichtheid?', eenheid: 'g/cm³', goed: 2.7,
      hint: 'Dichtheid is de massa per cm³. Deel de massa door het volume.',
      uitleg: 'Dichtheid = massa : volume = 54 : 20 = 2,7 g/cm³. Dat is de dichtheid van aluminium.' },
    { vorm: 'koppel', vraag: 'Koppel elke grootheid aan zijn eenheid.', paren: [['kracht', 'newton'], ['energie', 'joule'], ['vermogen', 'watt']],
      hint: 'Kijk eens naar de stekker of het etiket van een apparaat: daar staat het vermogen op.',
      uitleg: 'Kracht meet je in newton (N), energie in joule (J) en vermogen in watt (W). Vermogen is hoeveel energie per seconde.' },
    { vorm: 'tekst', vraag: 'In welk deel van een cel liggen de chromosomen?', goed: ['celkern', 'de celkern', 'kern', 'de kern'],
      hint: 'Het is het deel dat de cel aanstuurt, vaak een rond bolletje in het midden.',
      uitleg: 'De chromosomen liggen in de celkern. Daarin zit het DNA met de erfelijke informatie.' }
  ]
};
DEMO_VAKKEN.verkeer = {"naam":"Verkeer","icoon":"verkeer"};
DEMO_VRAGEN.verkeer = // verkeer: 4 groepen × 4 vragen (thread 9 Verkeer, 12-12). Feiten volgens RVV 1990, VVN en CBR; vragen komen uit of passen bij de app.
{
  1: [ /* Groep 3 en 4 */
    { vorm: 'volgorde', vraag: 'Je wilt oversteken. Zet de stappen op volgorde.', goed: ['Zoek een plek waar je goed kunt kijken', 'Stop bij de stoeprand', 'Kijk links, rechts en weer links', 'Steek recht over'],
      hint: 'Wat doe je voordat je gaat kijken?',
      uitleg: 'Eerst zoek je een veilige plek. Dan stop je bij de stoeprand en kijk je links, rechts en weer links. Is het veilig? Dan steek je recht over.' },
    { vorm: 'tekst', vraag: 'Welke kleur heeft het voetgangerslicht als je mag oversteken?', goed: ['groen'],
      hint: 'Bij rood moet je wachten.',
      uitleg: 'Bij groen mag je oversteken. Kijk dan toch eerst of auto\'s die afslaan jou laten gaan.' },
    { vorm: 'mc', vraag: 'Je wilt bij een zebrapad oversteken. Wat doe je eerst?', opties: ['Meteen oversteken, auto\'s stoppen toch', 'Stilstaan en kijken: links, rechts en weer links', 'Snel naar de overkant rennen'], goed: 1,
      hint: 'Ook bij een zebrapad stopt niet elke auto. Wat moet je weten voordat je gaat?',
      uitleg: 'Je blijft eerst staan en kijkt links, rechts en weer links. Is het veilig, dan steek je rustig over.' },
    { vorm: 'koppel', vraag: 'Waar hoort iedereen? Koppel ze.', paren: [['voetganger', 'de stoep'], ['fietser', 'het fietspad'], ['auto', 'de weg']],
      hint: 'Een fietser heeft vaak een eigen pad.',
      uitleg: 'Lopen doe je op de stoep. Fietsen doe je op het fietspad als dat er is. Auto\'s rijden op de weg.' }
  ],
  2: [ /* Groep 5 en 6 */
    { vorm: 'koppel', vraag: 'Koppel de vorm van het bord aan wat het betekent.', paren: [['driehoek met rode rand', 'let op, gevaar'], ['rond met rode rand', 'iets mag niet'], ['rond en blauw', 'iets moet']],
      hint: 'Een rode rand betekent: pas op of verboden.',
      uitleg: 'Een driehoek met een rode rand waarschuwt. Een rond bord met een rode rand is een verbod. Een rond blauw bord is een gebod: dat moet je doen.' },
    { vorm: 'tekst', vraag: 'Welke kleur heeft de lamp achter op je fiets?', goed: ['rood', 'rode'],
      hint: 'Denk aan de achterlichten van een auto.',
      uitleg: 'Achter zit een rode lamp. Voor zit een witte of gele lamp.' },
    { vorm: 'mc', vraag: 'Een rond bord met een rode rand en een witte binnenkant. Wat betekent dat?', opties: ['Eenrichtingsverkeer', 'Gesloten voor alle voertuigen', 'Hier mag je parkeren'], goed: 1,
      hint: 'Een rond bord met een rode rand is een verbod.',
      uitleg: 'Een rond wit bord met een rode rand betekent: gesloten voor alle voertuigen, in beide richtingen. Je mag er dus ook niet fietsen.' },
    { vorm: 'volgorde', vraag: 'Je fietst en wilt linksaf. Zet op volgorde.', goed: ['Kijk achterom', 'Steek je linkerhand uit', 'Sla af als het veilig is'],
      hint: 'Je moet eerst weten of er iemand achter je fietst.',
      uitleg: 'Eerst kijk je achterom. Dan steek je je linkerhand uit, zodat iedereen weet wat je gaat doen. Pas als het veilig is, sla je af.' }
  ],
  3: [ /* Groep 7 en 8 */
    { vorm: 'koppel', vraag: 'Koppel wat je ziet aan de regel.', paren: [['haaientanden', 'voorrang verlenen'], ['zebrapad', 'voetgangers gaan voor'], ['kruispunt zonder borden', 'rechts gaat voor']],
      hint: 'Haaientanden wijzen naar jou.',
      uitleg: 'Bij haaientanden verleen je voorrang aan het verkeer op de andere weg. Bij een zebrapad laat je voetgangers voorgaan. Op een kruispunt zonder borden of strepen gaat verkeer van rechts voor.' },
    { vorm: 'mc', vraag: 'Je staat bij een rood licht. Een vrachtwagen naast je wil rechtsaf. Waar ga je staan?', opties: ['Rechts naast de cabine', 'Achter de vrachtwagen', 'Vlak voor de vrachtwagen'], goed: 1,
      hint: 'Een chauffeur kan niet overal om zich heen kijken.',
      uitleg: 'Achter de vrachtwagen ben je uit de dode hoek. Wacht tot hij de bocht heeft genomen.' },
    { vorm: 'tekst', vraag: 'Bij haaientanden op de weg moet je ... verlenen.', goed: ['voorrang'], plek: 'Typ één woord',
      hint: 'Het is iets wat je aan de ander geeft.',
      uitleg: 'Haaientanden betekenen: voorrang verlenen. Het verkeer op de andere weg gaat voor.' },
    { vorm: 'getal', vraag: 'Tot welke lengte zit je in de auto op een kinderzitje of zitverhoger?', goed: 135, eenheid: 'cm',
      hint: 'Het is iets meer dan een meter.',
      uitleg: 'Ben je kleiner dan 135 cm (1,35 meter)? Dan zit je op een kinderzitje of zitverhoger. Dan zit de gordel goed.' }
  ],
  4: [ /* Middelbare school */
    { vorm: 'getal', vraag: 'Hoe oud moet je zijn om op een speedpedelec te rijden?', goed: 16, eenheid: 'jaar',
      hint: 'Een speedpedelec gaat tot 45 km per uur, net als een bromfiets.',
      uitleg: 'Een speedpedelec telt als bromfiets. Je moet 16 jaar zijn en een rijbewijs AM hebben.' },
    { vorm: 'mc', vraag: 'Je rijdt op een snorfiets met een blauw kenteken. Moet je een helm op?', opties: ['Ja, dat moet sinds 2023', 'Nee, alleen op een bromfiets', 'Alleen buiten de bebouwde kom'], goed: 0,
      hint: 'De regel voor snorfietsen is een paar jaar geleden veranderd.',
      uitleg: 'Sinds 1 januari 2023 geldt een helmplicht voor de snorfiets. Een bromfiets had die al.' },
    { vorm: 'tekst', vraag: 'Welk rijbewijs heb je nodig voor een bromfiets?', goed: ['AM', 'am', 'rijbewijs AM', 'rijbewijs am'], plek: 'Rijbewijs …',
      hint: 'Het zijn twee letters.',
      uitleg: 'Voor een bromfiets en een snorfiets heb je rijbewijs AM nodig. Je doet eerst het theorie-examen bij het CBR.' },
    { vorm: 'koppel', vraag: 'Koppel het kenteken aan het voertuig.', paren: [['blauw kenteken', 'snorfiets'], ['geel kenteken', 'bromfiets'], ['geen kenteken', 'gewone e-bike']],
      hint: 'De snelste van de drie heeft een geel kenteken.',
      uitleg: 'Een snorfiets (tot 25 km per uur) heeft een blauw kenteken. Een bromfiets (tot 45 km per uur) heeft een geel kenteken. Een gewone e-bike helpt tot 25 km per uur en heeft geen kenteken.' }
  ]
};
DEMO_VAKKEN.geschiedenis = {"naam":"Geschiedenis","icoon":"geschiedenis"};
DEMO_VRAGEN.geschiedenis = // geschiedenis: groep 5 en 6, groep 7 en 8, middelbare school (Geschiedenis begint in groep 5, daarom geen groep 3 en 4)
// Geleverd door thread 7 Geschiedenis, 12-12. Feiten nagekeken; per groep één meerkeuzevraag.
{
  2: [
    { vorm:'volgorde', vraag:'Zet op de tijdlijn: wat het langst geleden is eerst.', goed:['De hunebedden worden gebouwd','De Romeinen wonen langs de Rijn','Karel de Grote wordt keizer','Ridders gaan op kruistocht'],
      hint:'Denk aan de tijdvakken: eerst jagers en boeren, dan Grieken en Romeinen, dan monniken en ridders.',
      uitleg:'Hunebedden: ruim 5000 jaar geleden. Romeinen: rond het begin van onze jaartelling. Karel de Grote: keizer in 800. Kruistochten: vanaf 1096.' },
    { vorm:'koppel', vraag:'Koppel elk ding aan het tijdvak waar het bij hoort.', paren:[['Hunebed','Jagers en boeren'],['Limes langs de Rijn','Grieken en Romeinen'],['Klooster met monniken','Monniken en ridders']],
      hint:'Wie bouwde dit: de eerste boeren, de Romeinen of de monniken?',
      uitleg:'De eerste boeren bouwden hunebedden, de Romeinen de limes en in de tijd van monniken en ridders kwamen er kloosters.' },
    { vorm:'getal', vraag:'In welke eeuw ligt het jaar 1450? Typ alleen het getal.', goed:15,
      hint:'Kijk naar de honderdtallen en tel er één bij op.',
      uitleg:'1450 begint met 14. Tel er één bij op: 14 + 1 = 15. Het jaar 1450 ligt in de 15e eeuw.' },
    { vorm:'mc', vraag:'Wie bouwden de hunebedden?', opties:['De eerste boeren','De Romeinen','Jagers en verzamelaars'], goed:0,
      hint:'Wie gingen als eersten op één vaste plek wonen?',
      uitleg:'Jagers en verzamelaars trokken rond. De eerste boeren woonden op één plek en bouwden hunebedden als graf. De Romeinen kwamen pas duizenden jaren later.' }
  ],
  3: [
    { vorm:'tekst', vraag:'Hoe heet het handelsbedrijf dat in 1602 werd opgericht en in Azië handelde? Typ de afkorting.', goed:['VOC','de VOC','V.O.C.'],
      hint:'Drie letters: Verenigde Oost-Indische Compagnie.',
      uitleg:'De VOC, de Verenigde Oost-Indische Compagnie, handelde vanaf 1602 in Azië, vooral in specerijen.' },
    { vorm:'volgorde', vraag:'Zet op de tijdlijn: wat het langst geleden is eerst.', goed:['Willem van Oranje leidt de Opstand','De VOC wordt opgericht','De eerste trein rijdt in Nederland','Duitsland bezet Nederland'],
      hint:'Denk aan de eeuwen: de Opstand begon in de 16e eeuw, de trein kwam in de 19e eeuw.',
      uitleg:'De Opstand begon in 1568, de VOC in 1602, de eerste trein reed in 1839 en Duitsland bezette Nederland van 1940 tot 1945.' },
    { vorm:'koppel', vraag:'Koppel elke datum aan wat we dan herdenken of vieren.', paren:[['4 mei','Dodenherdenking'],['5 mei','Bevrijdingsdag'],['1 juli','Keti Koti']],
      hint:'Eerst herdenken we de doden, de dag erna vieren we de vrijheid.',
      uitleg:'Op 4 mei herdenken we de doden, op 5 mei vieren we de bevrijding van 1945 en op 1 juli het einde van de slavernij in 1863 (Keti Koti).' },
    { vorm:'mc', vraag:'In welk tijdvak valt het jaar 1648?', opties:['Regenten en vorsten','Ontdekkers en hervormers','Pruiken en revoluties'], goed:0,
      hint:'Na 1500 duurt elk tijdvak precies één eeuw. In welke eeuw ligt 1648?',
      uitleg:'1648 ligt tussen 1600 en 1700. Dat is tijdvak 6, de tijd van regenten en vorsten. Ontdekkers en hervormers is 1500 tot 1600, pruiken en revoluties 1700 tot 1800.' }
  ],
  4: [
    { vorm:'koppel', vraag:'Koppel elk begrip aan de goede betekenis.', paren:[['Absolutisme','Eén vorst heeft alle macht'],['Grondwet','De belangrijkste wet van een land'],['Propaganda','Eenzijdige informatie om mensen te beïnvloeden']],
      hint:'Absoluut betekent: helemaal, zonder grenzen.',
      uitleg:'Bij absolutisme heeft één vorst alle macht. De grondwet is de belangrijkste wet. Propaganda is eenzijdige informatie die mensen moet beïnvloeden.' },
    { vorm:'mc', vraag:'Een Duitse krant in bezet Nederland schrijft in 1942: "De Duitse troepen beschermen Nederland tegen de vijand." Waarom is deze bron eenzijdig?', opties:['De bezetter bepaalde wat erin stond','De journalist was er zelf niet bij','Een oude krant klopt nooit meer'], goed:0,
      hint:'Wie had in 1942 de macht over de kranten in Nederland?',
      uitleg:'In bezet Nederland bepaalde de Duitse bezetter wat kranten mochten schrijven. Daarom laat deze krant maar één kant zien. Een oude krant kan best kloppen: het gaat om wie de bron maakte en waarom.' },
    { vorm:'getal', vraag:'De Opstand tegen Spanje duurde van 1568 tot 1648. Hoeveel jaar is dat?', goed:80, eenheid:'jaar',
      hint:'Trek het kleinste jaartal af van het grootste.',
      uitleg:'1648 − 1568 = 80. Daarom heet de Opstand ook de Tachtigjarige Oorlog.' },
    { vorm:'volgorde', vraag:'Zet op de tijdlijn: wat het langst geleden is eerst.', goed:['Thorbecke schrijft de nieuwe grondwet','De Eerste Wereldoorlog begint','De watersnood treft Zeeland','Nederland gaat betalen met de euro'],
      hint:'Eén van deze gebeurtenissen was nog in de 19e eeuw, één al in de 21e eeuw.',
      uitleg:'De grondwet van Thorbecke is van 1848, de Eerste Wereldoorlog begon in 1914, de watersnood was in 1953 en de euro kwam in 2002.' }
  ]
};
DEMO_VAKKEN.burgerschap = {"naam":"Burgerschap","icoon":"burgerschap"};
DEMO_VRAGEN.burgerschap = // burgerschap: 4 groepen × 4 vragen (thread 10 Burgerschap, 12-12). Feiten gecontroleerd tegen de app en de Grondwet.
{
  1: [ // Groep 3 en 4
    { vorm: 'koppel', vraag: 'Koppel het woord aan wat het betekent.', paren: [['om de beurt', 'eerst jij, dan ik'], ['eerlijk delen', 'iedereen krijgt evenveel'], ['stemmen', 'samen kiezen wat je doet']],
      hint: 'Denk aan de klas. Wat gebeurt er bij elk woord?',
      uitleg: 'Om de beurt is eerst jij en dan ik. Eerlijk delen is dat iedereen evenveel krijgt. Bij stemmen kies je samen wat je doet.' },
    { vorm: 'mc', vraag: 'Twee kinderen willen allebei op de schommel. Wat is eerlijk?', opties: ['Wie het hardst roept, mag eerst', 'Ze schommelen om de beurt', 'De grootste mag altijd eerst'], goed: 1,
      hint: 'Bij eerlijk krijgt iedereen een kans.',
      uitleg: 'Om de beurt is eerlijk: dan mogen ze allebei. Wie hard roept of groot is, krijgt geen voorrang.' },
    { vorm: 'volgorde', vraag: 'Je hebt ruzie. Zet de stappen in een goede volgorde.', goed: ['Eerst even rustig worden', 'Vertellen wat er gebeurde', 'Samen een oplossing bedenken'],
      hint: 'Als je boos bent, is praten moeilijk. Wat doe je dus eerst?',
      uitleg: 'Eerst word je rustig. Dan vertel je wat er gebeurde. Daarna bedenk je samen een oplossing.' },
    { vorm: 'tekst', vraag: 'Vul in: Elk kind heeft het recht om naar … te gaan.', goed: ['school', 'de school'],
      hint: 'Daar leer je lezen, schrijven en rekenen.',
      uitleg: 'Elk kind heeft recht op onderwijs. Dat staat in het Kinderrechtenverdrag. Daarom mag ieder kind naar school.' }
  ],
  2: [ // Groep 5 en 6
    { vorm: 'koppel', vraag: 'Koppel elk woord aan de goede uitleg.', paren: [['wet', 'regel voor iedereen in het land'], ['politie', 'let op of mensen zich aan de wet houden'], ['rechter', 'beslist of iemand de wet heeft overtreden']],
      hint: 'Wie maakt de regel niet, maar let erop? En wie beslist er?',
      uitleg: 'Een wet is een regel voor iedereen. De politie let erop dat mensen zich eraan houden. De rechter beslist of iemand de wet heeft overtreden.' },
    { vorm: 'tekst', vraag: 'Een oplossing waarbij iedereen een beetje toegeeft, heet een …', goed: ['compromis'],
      hint: 'Het woord begint met een c.',
      uitleg: 'Bij een compromis geeft iedereen een beetje toe. Zo krijgt iedereen een deel van wat hij of zij wilde.' },
    { vorm: 'getal', vraag: 'Vanaf welke leeftijd mag je stemmen voor de Tweede Kamer?', goed: 18, eenheid: 'jaar',
      hint: 'Op die leeftijd ben je volwassen.',
      uitleg: 'Je mag stemmen vanaf 18 jaar, als je de Nederlandse nationaliteit hebt.' },
    { vorm: 'mc', vraag: 'Waar gaat artikel 1 van de Grondwet over?', opties: ['Iedereen moet stemmen bij verkiezingen', 'Iedereen moet naar school gaan', 'Iedereen wordt gelijk behandeld'], goed: 2,
      hint: 'Dit artikel staat vooraan, omdat het voor iedereen in Nederland geldt.',
      uitleg: 'Artikel 1 zegt dat iedereen in gelijke gevallen gelijk behandeld wordt. Discriminatie is verboden.' }
  ],
  3: [ // Groep 7 en 8
    { vorm: 'getal', vraag: 'Hoeveel leden heeft de Tweede Kamer?', goed: 150, eenheid: 'leden',
      hint: 'Het is meer dan honderd.',
      uitleg: 'De Tweede Kamer heeft 150 leden. Om een meerderheid te hebben, heb je dus minstens 76 zetels nodig.' },
    { vorm: 'koppel', vraag: 'Koppel het begrip aan de betekenis.', paren: [['coalitie', 'partijen die samen regeren'], ['oppositie', 'partijen die niet meeregeren'], ['minister-president', 'leider van de regering']],
      hint: 'Welke partijen zitten in de regering, en welke niet?',
      uitleg: 'De coalitie zijn de partijen die samen regeren. De oppositie regeert niet mee. De minister-president leidt de regering.' },
    { vorm: 'volgorde', vraag: 'Hoe komt er een nieuwe regering? Zet in de goede volgorde.', goed: ['Verkiezingen voor de Tweede Kamer', 'Partijen maken samen een regeerakkoord', 'De koning beëdigt de ministers'],
      hint: 'Eerst moet duidelijk zijn hoeveel zetels elke partij heeft.',
      uitleg: 'Eerst zijn er verkiezingen. Dan maken partijen samen een regeerakkoord. Daarna beëdigt de koning de nieuwe ministers.' },
    { vorm: 'mc', vraag: 'Je ziet online: "Morgen is er geen school!" Wat doe je eerst?', opties: ['Ik kijk of de school het zelf ook zegt', 'Ik stuur het meteen door aan vrienden', 'Ik geloof het, want veel mensen delen het'], goed: 0,
      hint: 'Een bericht is niet waar omdat veel mensen het delen.',
      uitleg: 'Controleer eerst de bron. De school weet of er les is. Veel keer gedeeld betekent niet dat het klopt.' }
  ],
  4: [ // Middelbare school
    { vorm: 'koppel', vraag: 'Koppel aan de juiste taak.', paren: [['Tweede Kamer', 'kan een wetsvoorstel nog veranderen'], ['Eerste Kamer', 'kan een wetsvoorstel alleen aannemen of verwerpen'], ['Raad van State', 'geeft advies over een wetsvoorstel']],
      hint: 'Eén van de Kamers mag niets meer aan het voorstel veranderen.',
      uitleg: 'De Tweede Kamer kan een wetsvoorstel veranderen met een amendement. De Eerste Kamer stemt alleen voor of tegen. De Raad van State geeft advies.' },
    { vorm: 'getal', vraag: 'Hoeveel leden heeft de Eerste Kamer?', goed: 75, eenheid: 'leden',
      hint: 'Het is de helft van het aantal leden van de Tweede Kamer.',
      uitleg: 'De Eerste Kamer heeft 75 leden. Zij worden niet door de kiezers zelf gekozen, maar via de Provinciale Staten.' },
    { vorm: 'tekst', vraag: 'Een land dat zorgt voor mensen die ziek, oud of werkloos zijn, heet een …', goed: ['verzorgingsstaat'],
      hint: 'Het woord bestaat uit zorgen en staat.',
      uitleg: 'In een verzorgingsstaat zorgt de overheid voor een uitkering of zorg als je ziek, oud of werkloos bent. Dat betalen we samen met belasting.' },
    { vorm: 'mc', vraag: 'Welke uitspraak is een mening?', opties: ['Nederland heeft twaalf provincies', 'Er moeten meer fietspaden komen', 'De Tweede Kamer heeft 150 leden'], goed: 1,
      hint: 'Een feit kun je controleren. Een mening is wat iemand vindt.',
      uitleg: 'Er moeten meer fietspaden komen is een mening: daar kun je het mee oneens zijn. De andere twee zijn feiten die je kunt controleren.' }
  ]
};
