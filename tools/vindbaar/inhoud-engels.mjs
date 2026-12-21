// Zoekpagina's "Engels per groep" op op-niveau.nl (thread 25 Vindbaarheid, deel 3).
// Leerstof volgt de app Engels op Niveau: niveau 3 = groep 5, 4 = groep 6, 5 = groep 7, 6 = groep 8, 7 = brugklas (DEKKING.md).
// Niveau eind groep 8: Peil.Engels 2018 (Inspectie van het Onderwijs): lezen en luisteren vaak A2, spreken en schrijven lager.
// Ouders: "u". Kind (in vragen): "je". Geen prijzen. Bouwen: node tools/vindbaar/bouw.mjs

const FAQ_START = { v: 'Vanaf welke groep krijgt mijn kind Engels?', a: 'Engels is op de basisschool een verplicht vak. De wet zegt niet in welke groep. Bijna alle scholen geven het in ieder geval in groep 7 en 8, en veel scholen beginnen eerder, soms al in groep 1. Vraag de school vanaf welke groep uw kind Engels krijgt.' };

export const ENGELS = [
  {
    slug: 'groep-5', groep: 'groep 5', kort: 'Groep 5',
    titel: 'Engels oefenen groep 5: eerste woorden, am, is en are',
    omschrijving: 'Engels in groep 5: woorden over weer, dagen en sport, am, is en are, a of an en het meervoud. Met voorbeeldvragen, uitleg en tips om thuis te oefenen.',
    intro: 'In groep 5 leert uw kind de eerste Engelse woorden lezen en schrijven. Het gaat om woorden uit het dagelijks leven, zoals het weer, de dagen en sport. Ook de eerste regels komen aan bod, zoals am, is en are.',
    leerstof: ['Woorden over het weer, de dagen, de maanden, sport en spel', 'Am, is en are (to be)', 'A of an', 'Het meervoud: -s, -es en uitzonderingen', 'Engelse klanken: th, w en r', 'Korte gesprekjes en een vraag stellen in de klas'],
    vragen: [
      { v: 'Wat betekent "Monday"?', a: 'Maandag', u: 'De dagen van de week schrijf je in het Engels met een hoofdletter: Monday, Tuesday, Wednesday.' },
      { v: 'Kies het goede woord: I ... ten years old. (am / is / are)', a: 'am', u: 'Bij I hoort am. Bij he, she en it hoort is. Bij you, we en they hoort are.' },
      { v: 'A of an? ... apple', a: 'an apple', u: 'Begint het woord met een klinkerklank, zoals de a van apple? Dan schrijf je an.' },
      { v: 'Wat is het meervoud van box?', a: 'boxes', u: 'Na een x, s, sh of ch komt er -es achter: box, boxes.' },
      { v: 'Wat betekent "It is raining"?', a: 'Het regent', u: 'Rain is regen. It is raining betekent dat het nu regent.' },
    ],
    tips: ['Kijk samen een kort Engels filmpje met Engelse ondertiteling en zoek bekende woorden.', 'Benoem dingen in huis in het Engels: table, chair, window.', 'Laat uw kind de dagen van de week in het Engels opzeggen bij het ontbijt.'],
    faq: [FAQ_START],
  },
  {
    slug: 'groep-6', groep: 'groep 6', kort: 'Groep 6',
    titel: 'Engels oefenen groep 6: can, have got en de weg vragen',
    omschrijving: 'Engels in groep 6: can en can\'t, have got en has got, my, your, his en her, getallen tot 100 en de weg vragen. Met voorbeeldvragen en uitleg.',
    intro: 'In groep 6 kan uw kind al korte Engelse teksten lezen. Het leert zeggen wat iemand heeft en kan, en vragen stellen. De woorden gaan over de stad, beroepen, vervoer en vrije tijd.',
    leerstof: ['Have got en has got', 'Can en can\'t', 'My, your, his, her, our en their', 'Vragen met is, are, can en do', 'Getallen tot honderd', 'De weg vragen en boodschappen doen'],
    vragen: [
      { v: 'Kies het goede woord: She ... got a dog. (have / has)', a: 'has', u: 'Bij he, she en it hoort has got. Bij I, you, we en they hoort have got.' },
      { v: 'Hoe zeg je in het Engels: Hij kan zwemmen?', a: 'He can swim.', u: 'Na can komt het werkwoord zonder -s: he can swim, niet he can swims.' },
      { v: 'Welk getal is forty-five?', a: '45', u: 'Forty is 40 en five is 5. Samen is dat 45.' },
      { v: 'Kies het goede woord: Tom is a boy. ... bike is red. (His / Her)', a: 'His', u: 'His hoort bij een jongen of man. Her hoort bij een meisje of vrouw.' },
      { v: 'Wat betekent "Turn left"?', a: 'Ga linksaf', u: 'Turn is draaien of afslaan. Left is links. Right is rechts.' },
    ],
    tips: ['Speel samen "Ik zie, ik zie wat jij niet ziet" in het Engels: I spy with my little eye.', 'Laat uw kind de weg uitleggen in het Engels als u samen loopt: turn left, go straight on.', 'Tel samen in het Engels tot 100, in sprongen van 10.'],
    faq: [FAQ_START],
  },
  {
    slug: 'groep-7', groep: 'groep 7', kort: 'Groep 7',
    titel: 'Engels oefenen groep 7: present simple, there is en there are',
    omschrijving: 'Engels in groep 7: de present simple (he plays), don\'t en doesn\'t, wat gebeurt er nu, there is en there are. Met voorbeeldvragen, uitleg en tips.',
    intro: 'In groep 7 krijgen bijna alle kinderen Engels op school. Uw kind leert de eerste werkwoordstijden en gebruikt Engels in alledaagse situaties: op school, in de winkel en als je vertelt hoe je je voelt.',
    leerstof: ['De present simple: he plays, she watches', 'Don\'t en doesn\'t', 'De present continuous: wat gebeurt er nu?', 'There is, there are, some en any', 'Woorden over school, gevoelens, gezondheid en winkelen', 'Een kort berichtje schrijven'],
    vragen: [
      { v: 'Kies het goede woord: My brother ... football every Saturday. (play / plays)', a: 'plays', u: 'Bij he, she en it komt er in de present simple een -s achter het werkwoord: he plays.' },
      { v: 'Kies het goede woord: She ... like fish. (don\'t / doesn\'t)', a: 'doesn\'t', u: 'Bij he, she en it gebruik je doesn\'t. Bij I, you, we en they gebruik je don\'t.' },
      { v: 'Kies het goede antwoord: Look! The children ... in the garden. (play / are playing)', a: 'are playing', u: 'Look! betekent dat het nu gebeurt. Dan gebruik je am, is of are met -ing.' },
      { v: 'Kies het goede woord: There ... two cats on the sofa. (is / are)', a: 'are', u: 'Two cats is meer dan één. Dan gebruik je there are.' },
      { v: 'Wat betekent "I am tired"?', a: 'Ik ben moe', u: 'Tired betekent moe. Hungry is hongerig en happy is blij.' },
    ],
    tips: ['Laat uw kind een kort Engels berichtje schrijven aan opa, oma of een vriend.', 'Vraag aan tafel in het Engels: What did you do at school? Een kort antwoord is al goed.', 'Zoek samen Engelse woorden op verpakkingen en in liedjes.'],
    faq: [{ v: 'Moet mijn kind in groep 7 al Engelse grammatica leren?', a: 'Een beetje. De nadruk ligt op woorden, luisteren en spreken. Regels zoals de -s bij he en she komen aan bod, maar vooral door ze vaak te gebruiken.' }],
  },
  {
    slug: 'groep-8', groep: 'groep 8', kort: 'Groep 8',
    titel: 'Engels oefenen groep 8: verleden tijd en vergelijken',
    omschrijving: 'Engels in groep 8: de past simple (went, was, were), vergelijken (bigger, the biggest) en me, him en her. Klaar voor de brugklas, met voorbeeldvragen en uitleg.',
    intro: 'In groep 8 bereidt uw kind zich voor op Engels in de brugklas. Het leert vertellen wat er gebeurd is, dingen vergelijken en een korte e-mail schrijven. Bij lezen en luisteren halen veel kinderen aan het eind van de basisschool al niveau A2. Bij spreken en schrijven is het niveau vaak lager.',
    leerstof: ['De past simple: regelmatig (played) en onregelmatig (went)', 'Was en were, did en didn\'t', 'Vergelijken: bigger, the biggest, more beautiful', 'Always, often en never: waar in de zin?', 'Me, him, her, us en them', 'Een e-mail of kort verslag schrijven'],
    vragen: [
      { v: 'Kies het goede woord: Yesterday I ... to school by bike. (go / went)', a: 'went', u: 'Yesterday betekent gisteren. Dan gebruik je de verleden tijd. Go is onregelmatig: go wordt went.' },
      { v: 'Kies het goede woord: They ... at home last night. (was / were)', a: 'were', u: 'Bij you, we en they hoort were. Bij I, he, she en it hoort was.' },
      { v: 'Kies het goede woord: An elephant is ... than a dog. (bigger / more big)', a: 'bigger', u: 'Bij een kort woord zoals big komt -er achter het woord. De g wordt dubbel: bigger.' },
      { v: 'Welke zin is goed? A: She always is late. B: She is always late.', a: 'B: She is always late.', u: 'Always staat na is, am en are. Bij andere werkwoorden staat het ervoor: she always walks.' },
      { v: 'Kies het goede woord: Can you help ...? (I / me)', a: 'me', u: 'Na een werkwoord zoals help gebruik je me, him, her, us of them.' },
    ],
    tips: ['Laat uw kind na het weekend in het Engels vertellen wat het gedaan heeft: I went to ...', 'Kijk samen een serie of film in het Engels, eerst met Nederlandse en later met Engelse ondertiteling.', 'Vergelijk dingen in het Engels: Which is bigger, a cat or a mouse?'],
    faq: [{ v: 'Welk niveau Engels heeft mijn kind aan het eind van groep 8?', a: 'Volgens een peiling van de Inspectie van het Onderwijs halen veel kinderen bij lezen en luisteren al niveau A2 van het Europees Referentiekader (ERK). Bij spreken en schrijven is het niveau vaak lager. Hoeveel Engels uw kind thuis hoort en ziet, speelt ook mee.' }],
  },
  {
    slug: 'brugklas', groep: 'de brugklas', kort: 'Brugklas',
    titel: 'Engels oefenen in de brugklas: tijden, going to en valse vrienden',
    omschrijving: 'Engels in de brugklas: present simple of present continuous, going to, vraagwoorden, valse vrienden en een informele e-mail. Met voorbeeldvragen en uitleg.',
    intro: 'In de brugklas gaat Engels sneller. Uw kind leert de tijden goed uit elkaar te houden, praat over de toekomst en schrijft een informele e-mail. Ook valse vrienden komen aan bod: woorden die op Nederlands lijken, maar iets anders betekenen.',
    leerstof: ['Present simple of present continuous?', 'De toekomst met going to', 'Vraagwoorden: who, what, where, when, why en how', 'Valse vrienden', 'Woorden over de middelbare school, eten, sport en kleding', 'Een informele e-mail schrijven'],
    vragen: [
      { v: 'Kies het goede antwoord: Every day she takes the bus, but today she ... . (walks / is walking)', a: 'is walking', u: 'Today gaat over nu, niet over elke dag. Dan gebruik je de present continuous: is walking.' },
      { v: 'Kies het goede antwoord: Next week we ... a new bike. (are going to buy / bought)', a: 'are going to buy', u: 'Next week is in de toekomst. Met going to zeg je wat je van plan bent.' },
      { v: 'Welk vraagwoord past? ... do you live? In Leeds.', a: 'Where', u: 'Het antwoord is een plaats. Dan vraag je met where.' },
      { v: 'Wat betekent "actually"?', a: 'Eigenlijk of echt', u: 'Actually lijkt op actueel, maar betekent eigenlijk of echt. Zo\'n woord heet een valse vriend.' },
      { v: 'Hoe begin je een informele e-mail aan een vriend? A: Dear Sir or Madam, B: Hi Sam,', a: 'B: Hi Sam,', u: 'Dear Sir or Madam gebruik je in een formele brief aan iemand die je niet kent.' },
    ],
    tips: ['Laat uw kind de Engelse woordjes voor een toets een paar dagen vooraf oefenen, en daarna nog eens.', 'Vraag uw kind een woord in een zin te gebruiken. Dan blijkt of het de betekenis echt kent.', 'Engelse games, series en muziek helpen. Vraag af en toe wat een woord betekent.'],
    faq: [{ v: 'Hoe leert mijn kind Engelse woordjes het best?', a: 'Kort en vaak. Oefen elke dag een paar minuten en herhaal na een paar dagen. Laat uw kind het woord zelf ophalen, zonder te spieken. Dat werkt beter dan alleen een lijst lezen.' }],
  },
];
