// Zoekpagina's "Topografie per groep" op op-niveau.nl (thread 25 Vindbaarheid, deel 3).
// Leerstof volgt de groepsrichtlijn van Topo op Niveau (DEKKING.md, GROEP_RICHTLIJN in src/motor.js):
// Nederland in groep 4 tot en met 6, Europa in groep 7, de wereld in groep 8, verdieping in de brugklas.
// Ouders: "u". Kind (in vragen): "je". Geen prijzen. Bouwen: node tools/vindbaar/bouw.mjs

const FAQ_METHODE = { v: 'Mijn kind krijgt een topo-overhoring van school. Kan het precies die plekken oefenen?', a: 'Ja. In Topo op Niveau zet u in de Ouderhoek de plekken van de overhoring klaar. Uw kind oefent dan precies wat de school vraagt.' };

export const TOPO = [
  {
    slug: 'groep-4', groep: 'groep 4', kort: 'Groep 4',
    titel: 'Topografie groep 4: Nederland, de buren en de windrichtingen',
    omschrijving: 'Topo in groep 4: Nederland en de buurlanden, de Noordzee, noord, oost, zuid en west, en de eerste provincies. Met voorbeeldvragen en tips voor thuis.',
    intro: 'In groep 4 maakt uw kind kennis met de kaart van Nederland. Waar ligt de zee, welke landen liggen ernaast en waar is het noorden? Zo leert uw kind een kaart lezen voordat er veel namen bij komen.',
    leerstof: ['De kaart van Nederland', 'De buurlanden België en Duitsland', 'De Noordzee en de Waddeneilanden', 'Noord, oost, zuid en west', 'Amsterdam en Den Haag', 'De eerste provincies'],
    vragen: [
      { v: 'Welk land ligt ten oosten van Nederland?', a: 'Duitsland', u: 'Op de kaart is oost rechts. Rechts van Nederland ligt Duitsland.' },
      { v: 'Welk land ligt ten zuiden van Nederland?', a: 'België', u: 'Zuid is onder op de kaart. Onder Nederland ligt België.' },
      { v: 'Hoe heet de zee ten westen van Nederland?', a: 'De Noordzee', u: 'West is links op de kaart. Daar ligt de Noordzee, met het strand en de duinen.' },
      { v: 'Wat is de hoofdstad van Nederland?', a: 'Amsterdam', u: 'Amsterdam is de hoofdstad. De regering en de koning werken in Den Haag.' },
      { v: 'Hoeveel provincies heeft Nederland?', a: '12', u: 'Nederland heeft 12 provincies, van Groningen in het noorden tot Limburg in het zuiden.' },
    ],
    tips: ['Leg of plak een kaart van Nederland op een plek waar uw kind vaak langsloopt.', 'Zoek samen op de kaart waar opa en oma wonen, of waar u op vakantie gaat.', 'Vraag onderweg: rijden we nu naar het noorden of naar het zuiden?'],
    faq: [{ v: 'Wanneer krijgt mijn kind topografie op school?', a: 'Dat verschilt per school en methode. Vaak begint het met de kaart van Nederland in groep 4 of 5. Europa komt meestal in groep 7 en de wereld in groep 8.' }],
  },
  {
    slug: 'groep-5', groep: 'groep 5', kort: 'Groep 5',
    titel: 'Topografie groep 5: provincies en hoofdsteden oefenen',
    omschrijving: 'Topo in groep 5: de 12 provincies van Nederland en hun hoofdsteden. Met voorbeeldvragen, uitleg, ezelsbruggetjes en tips om thuis te oefenen.',
    intro: 'In groep 5 leert uw kind de 12 provincies en hun hoofdsteden. Dat is een flink rijtje. Het helpt om ze in delen te oefenen, bijvoorbeeld eerst de provincies in het noorden.',
    leerstof: ['De 12 provincies van Nederland', 'De hoofdstad van elke provincie', 'Waar de provincies liggen: noord, oost, zuid en west', 'De provincie waar uw kind zelf woont'],
    vragen: [
      { v: 'Wat is de hoofdstad van Gelderland?', a: 'Arnhem', u: 'Arnhem ligt in het oosten van het land, aan de Rijn.' },
      { v: 'Wat is de hoofdstad van Noord-Holland?', a: 'Haarlem', u: 'Let op: niet Amsterdam. Amsterdam is de hoofdstad van Nederland, maar Haarlem is de hoofdstad van de provincie.' },
      { v: 'Wat is de hoofdstad van Friesland?', a: 'Leeuwarden', u: 'Leeuwarden ligt in het noorden. In het Fries heet de stad Ljouwert.' },
      { v: 'Maastricht is een provinciehoofdstad. Van welke provincie?', a: 'Limburg', u: 'Limburg is de provincie in het uiterste zuiden. Maastricht ligt helemaal onderaan.' },
      { v: 'Wat is de hoofdstad van Noord-Brabant?', a: '\'s-Hertogenbosch', u: 'Veel mensen zeggen Den Bosch. In de topo-overhoring schrijf je meestal \'s-Hertogenbosch.' },
    ],
    tips: ['Oefen vier provincies tegelijk. Gaan die goed, neem dan de volgende vier.', 'Herhaal de provincies die al goed gaan na een paar dagen nog eens.', 'Laat uw kind de kaart zelf inkleuren en de namen erbij schrijven.'],
    faq: [FAQ_METHODE],
  },
  {
    slug: 'groep-6', groep: 'groep 6', kort: 'Groep 6',
    titel: 'Topografie groep 6: steden, rivieren en de Waddeneilanden',
    omschrijving: 'Topo in groep 6: grote plaatsen, rivieren en de Waddeneilanden, de werelddelen en oceanen en het Koninkrijk der Nederlanden. Met voorbeeldvragen en tips.',
    intro: 'In groep 6 komen er meer plekken in Nederland bij: grote steden, rivieren en de Waddeneilanden. Uw kind kijkt ook voor het eerst naar de hele wereld: de werelddelen en de oceanen.',
    leerstof: ['Grote plaatsen in Nederland', 'De Waddeneilanden', 'Rivieren, meren en kanalen', 'De werelddelen en de oceanen', 'Het Koninkrijk der Nederlanden: ook Aruba, Curaçao en Sint Maarten'],
    vragen: [
      { v: 'Wat is het grootste Waddeneiland?', a: 'Texel', u: 'Texel is het grootste en ligt het meest naar het westen. De volgorde van west naar oost: Texel, Vlieland, Terschelling, Ameland, Schiermonnikoog.' },
      { v: 'Welke rivier komt bij Lobith Nederland binnen?', a: 'De Rijn', u: 'De Rijn komt uit Zwitserland en stroomt via Duitsland bij Lobith ons land in.' },
      { v: 'In welk werelddeel ligt Nederland?', a: 'Europa', u: 'Nederland ligt in het westen van Europa.' },
      { v: 'Welke oceaan ligt tussen Europa en Noord-Amerika?', a: 'De Atlantische Oceaan', u: 'De Atlantische Oceaan ligt ten westen van Europa en Afrika.' },
      { v: 'Welk eiland hoort bij het Koninkrijk der Nederlanden: Aruba of Cuba?', a: 'Aruba', u: 'Aruba, Curaçao en Sint Maarten zijn landen binnen het Koninkrijk. Cuba is een eigen land.' },
    ],
    tips: ['Laat uw kind de Waddeneilanden van west naar oost opzeggen en zelf een ezelsbruggetje bedenken met de beginletters T, V, T, A en S.', 'Volg samen op de kaart een rivier van begin tot eind.', 'Draai een wereldbol en laat uw kind het werelddeel noemen waar de vinger stopt.'],
    faq: [FAQ_METHODE],
  },
  {
    slug: 'groep-7', groep: 'groep 7', kort: 'Groep 7',
    titel: 'Topografie groep 7: landen en hoofdsteden van Europa',
    omschrijving: 'Topo in groep 7: de landen van Europa en hun hoofdsteden, plus plaatsen per provincie. Met voorbeeldvragen, uitleg en tips om thuis te oefenen.',
    intro: 'In groep 7 gaat de kaart over de grens. Uw kind leert de landen van Europa en hun hoofdsteden. Vaak oefent het daarnaast plaatsen per provincie in Nederland.',
    leerstof: ['De landen van Europa, per gebied', 'De hoofdsteden van Europa', 'Plaatsen per provincie in Nederland', 'Grote steden, zeeën en rivieren in Europa'],
    vragen: [
      { v: 'Wat is de hoofdstad van Frankrijk?', a: 'Parijs', u: 'Parijs ligt in het noorden van Frankrijk, aan de rivier de Seine.' },
      { v: 'Wat is de hoofdstad van Spanje?', a: 'Madrid', u: 'Madrid ligt midden in Spanje. Barcelona is groot, maar het is niet de hoofdstad.' },
      { v: 'Rome is de hoofdstad van welk land?', a: 'Italië', u: 'Italië lijkt op de kaart op een laars. Rome ligt ongeveer in het midden.' },
      { v: 'Welk land ligt tussen Nederland en Frankrijk?', a: 'België', u: 'Ga je vanuit Nederland naar het zuiden, dan kom je eerst door België en daarna in Frankrijk.' },
      { v: 'In welke provincie ligt Zwolle?', a: 'Overijssel', u: 'Zwolle is de hoofdstad van Overijssel, in het oosten van Nederland.' },
    ],
    tips: ['Oefen Europa per gebied: eerst de buren, dan het noorden, het zuiden en het oosten.', 'Koppel een land aan iets wat uw kind kent: vakantie, voetbal of eten.', 'Herhaal landen die al goed gaan na een week nog eens, zodat uw kind ze onthoudt.'],
    faq: [FAQ_METHODE],
  },
  {
    slug: 'groep-8', groep: 'groep 8', kort: 'Groep 8',
    titel: 'Topografie groep 8: de wereld, landen, rivieren en gebergtes',
    omschrijving: 'Topo in groep 8: bekende landen en hoofdsteden van de wereld, wereldsteden, grote rivieren, gebergtes en woestijnen. Met voorbeeldvragen en uitleg.',
    intro: 'In groep 8 kijkt uw kind naar de hele wereld. Het leert bekende landen, hoofdsteden en wereldsteden, en grote rivieren, gebergtes en woestijnen.',
    leerstof: ['Bekende landen van de wereld', 'Bekende hoofdsteden en wereldsteden', 'Grote rivieren, zeeën en meren', 'Gebergtes, woestijnen en eilanden'],
    vragen: [
      { v: 'Wat is de langste rivier van Afrika?', a: 'De Nijl', u: 'De Nijl stroomt van het midden van Afrika naar het noorden en komt in Egypte in de Middellandse Zee uit.' },
      { v: 'In welk gebergte ligt de hoogste berg van de wereld?', a: 'De Himalaya', u: 'De Mount Everest ligt in de Himalaya, op de grens van Nepal en China.' },
      { v: 'Wat is de grootste woestijn van Afrika?', a: 'De Sahara', u: 'De Sahara ligt in het noorden van Afrika.' },
      { v: 'Wat is de hoofdstad van Japan?', a: 'Tokio', u: 'Tokio ligt op het grootste eiland van Japan.' },
      { v: 'In welk werelddeel ligt Brazilië?', a: 'Zuid-Amerika', u: 'Brazilië is het grootste land van Zuid-Amerika.' },
    ],
    tips: ['Zoek bij het nieuws samen op de kaart waar iets gebeurt.', 'Leer een land samen met de hoofdstad en het werelddeel, dan heeft uw kind een kapstok.', 'Oefen kort en vaak. Tien minuten per dag werkt beter dan een uur op de avond voor de toets.'],
    faq: [FAQ_METHODE],
  },
  {
    slug: 'brugklas', groep: 'de brugklas', kort: 'Brugklas',
    titel: 'Topografie in de brugklas: werelddelen en landen verdiepen',
    omschrijving: 'Topo in de brugklas: landen en hoofdsteden per werelddeel, de staten van de VS en dieper per land in Europa. Met voorbeeldvragen en tips voor de toets.',
    intro: 'In de brugklas hoort topografie bij aardrijkskunde. Uw kind leert veel landen en hoofdsteden per werelddeel en gaat dieper in op landen zoals Duitsland, België en de Verenigde Staten.',
    leerstof: ['Landen en hoofdsteden per werelddeel', 'De staten en steden van de Verenigde Staten', 'Duitsland: deelstaten en steden', 'België: provincies en steden', 'Steden in Frankrijk, Spanje, Italië en het Verenigd Koninkrijk'],
    vragen: [
      { v: 'Wat is de hoofdstad van Australië?', a: 'Canberra', u: 'Veel mensen denken Sydney. Sydney is de grootste stad, maar Canberra is de hoofdstad.' },
      { v: 'Wat is de hoofdstad van Canada?', a: 'Ottawa', u: 'Let op: niet Toronto. Toronto is groter, maar Ottawa is de hoofdstad.' },
      { v: 'Wat is de hoofdstad van Kenia?', a: 'Nairobi', u: 'Kenia ligt in het oosten van Afrika. Nairobi is ook de grootste stad.' },
      { v: 'In welke Duitse deelstaat ligt München?', a: 'Beieren', u: 'Beieren is de grootste deelstaat, in het zuidoosten van Duitsland. München is de hoofdstad.' },
      { v: 'Welke staat van de Verenigde Staten is een schiereiland in het zuidoosten?', a: 'Florida', u: 'Florida steekt als een vinger de zee in, tussen de Atlantische Oceaan en de Golf van Mexico.' },
    ],
    tips: ['Begin een week voor de toets en oefen elke dag kort, in plaats van alles op de laatste avond.', 'Let op valkuilen: de grootste stad is niet altijd de hoofdstad.', 'Laat uw kind een lege kaart invullen. Dan blijkt wat het echt weet.'],
    faq: [FAQ_METHODE],
  },
];
