/* Pabo op Niveau: extra vragen op niveau 3 (verdieping) voor de toelatingstoets natuur en techniek.
   Adviesrapport grote ronde 22-12: per toets minstens 200 vragen die echt op niveau 3 zitten, met meer vraagvormen. Onderaan ook juist/onjuist- en volgordevragen op niveau 1 en 2, zodat er bij oefenen nooit drie meerkeuzevragen achter elkaar komen.
   Laden NA tt-natuur-en-techniek-beeld.js en VÓÓR tt-natuur-en-techniek-fu.js. De vragen komen achteraan (nummers van oude vragen blijven gelijk).
   n3: meerkeuze, het eerste antwoord is goed; bij elke foute keuze staat waarom die niet klopt (fu).
   twee: combinatievraag met twee uitspraken. jo3/vo3: juist-onjuist en volgorde op niveau 3. */
(function () {
  'use strict';
  const T = window.TT; if (!T) return;
  const V = T.vragen;
  const n3 = (ld, v, goed, fout, uitleg, extra) => V.push(Object.assign({ soort: 'mc', ld, niv: 'v', v, goed, opties: [goed, ...fout.map(f => f[0])], uitleg, fu: Object.fromEntries(fout) }, extra || {}));
  const U = ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'];
  const twee = (ld, over, u1, j1, r1, u2, j2, r2) => {
    const goed = U[j1 && j2 ? 2 : j1 ? 0 : j2 ? 1 : 3], fu = {};
    U.forEach(o => { if (o === goed) return; const z1 = o === U[0] || o === U[2], z2 = o === U[1] || o === U[2]; fu[o] = [z1 !== j1 ? 'Uitspraak 1 is ' + (j1 ? 'wel' : 'niet') + ' juist: ' + r1 : '', z2 !== j2 ? 'Uitspraak 2 is ' + (j2 ? 'wel' : 'niet') + ' juist: ' + r2 : ''].filter(Boolean).join(' '); });
    V.push({ soort: 'mc', ld, niv: 'v', v: `Over ${over} worden twee uitspraken gedaan. Uitspraak 1: ${u1} Uitspraak 2: ${u2} Welke uitspraak is juist?`, goed, opties: U.slice(), vast: true, combi: true, uitleg: 'Uitspraak 1: ' + r1 + ' Uitspraak 2: ' + r2, fu });
  };
  const JO = 'Zijn deze stellingen juist of onjuist?';
  const jo3 = (ld, stellingen, uitleg, extra) => V.push(Object.assign({ soort: 'jo', ld, niv: 'v', v: JO, stellingen, uitleg }, extra || {}));
  const vo3 = (ld, v, items, uitleg, extra) => V.push(Object.assign({ soort: 'volgorde', ld, niv: 'v', v, items, uitleg }, extra || {}));



  // ===== A.1 Onderzoeken =====
  n3('A.1.1', 'Welke onderzoeksmethode past het best bij de vraag of regenwormen liever in natte of in droge grond zitten?', 'Een experiment met een natte en een droge bak',
    [['Een enquête onder leerlingen over regenwormen', 'Wat mensen denken, zegt niets over wat wormen doen.'],
     ['Een boek lezen over de bouw van een regenworm', 'Over de bouw lees je wel iets, maar je test de vraag niet.'],
     ['Eén keer in de tuin kijken of je ergens een worm ziet liggen', 'Eén losse waarneming is geen eerlijke vergelijking.']],
    'Bij een vraag over oorzaak en gevolg past een experiment. Je verandert één ding (vocht) en houdt de rest gelijk.');
  n3('A.1.1', 'Welke onderzoeksmethode gebruikt deze leerling?', 'Een waarnemingsonderzoek: ze telt zonder in te grijpen.',
    [['Een experiment: ze verandert één factor en meet het effect.', 'Ze verandert niets aan de situatie.'],
     ['Een literatuuronderzoek: ze zoekt het op in boeken.', 'Ze kijkt zelf in de natuur.'],
     ['Een ontwerponderzoek: ze maakt een product en test het.', 'Er wordt niets gemaakt.']],
    'Bij een waarnemingsonderzoek kijk, tel of meet je wat er al is, zonder in te grijpen.',
    { bron: 'Lotte telt een maand lang elke ochtend hoeveel vogels er op het voerhuisje in de schooltuin komen.' });
  n3('A.1.1', 'In welke fase van de onderzoekscyclus zit Daan als hij zegt: “Ik denk dat de plant met meer licht harder groeit”?', 'Hij doet een voorspelling (hypothese).',
    [['Hij trekt een conclusie.', 'Een conclusie trek je pas na het meten.'],
     ['Hij verwerkt de resultaten.', 'Er zijn nog geen resultaten.'],
     ['Hij presenteert het onderzoek.', 'Presenteren komt aan het eind.']],
    'Voor je gaat meten, voorspel je wat er gebeurt. Na het meten kijk je of de voorspelling klopte.',
    { bron: 'Daan wil weten of licht invloed heeft op de groei van een plant. Hij heeft nog niets gemeten.' });
  n3('A.1.2', 'Wat is in dit onderzoek de afhankelijke variabele?', 'De lengte van de plantjes na twee weken',
    [['De hoeveelheid water die de plantjes krijgen', 'Dat is wat Mila zelf verandert: de onafhankelijke variabele.'],
     ['Het soort zaad dat in alle potjes zit', 'Dat blijft gelijk; het is een constante factor.'],
     ['De vensterbank waar alle potjes samen staan', 'Die is voor alle potjes gelijk.']],
    'De afhankelijke variabele is wat je meet. De onafhankelijke variabele is wat je zelf verandert.',
    { bron: 'Mila geeft vier potjes tuinkers elke dag 0, 5, 10 of 15 ml water. Na twee weken meet ze hoe lang de plantjes zijn.' });
  n3('A.1.2', 'Waarom is deze conclusie niet goed onderbouwd?', 'Hij heeft per soort maar één vliegtuigje getest.',
    [['Hij had de afstand in meters moeten meten.', 'De eenheid is niet het probleem.'],
     ['Papieren vliegtuigjes vliegen altijd even ver.', 'Dat klopt niet; ook dezelfde vliegtuigjes verschillen per worp.'],
     ['Hij had de proef binnen moeten doen.', 'Binnen kan beter, maar het grootste probleem is één meting.']],
    'Met één meting per soort kan toeval de uitkomst bepalen. Herhaal de proef en neem het gemiddelde.',
    { bron: 'Joep gooit één vliegtuigje met smalle vleugels en één met brede vleugels. Smal: 6 m. Breed: 5 m. Zijn conclusie: smalle vleugels vliegen altijd verder.' });
  n3('A.1.2', 'Welke conclusie past bij deze meetresultaten?', 'Warmer water laat de suiker sneller oplossen.',
    [['Suiker lost alleen op in heet water.', 'Ook bij 20 °C lost de suiker op, alleen langzamer.'],
     ['De temperatuur heeft geen invloed.', 'De tijden verschillen duidelijk.'],
     ['Bij 20 °C lost de suiker het snelst op.', 'Bij 20 °C duurt het juist het langst.']],
    'Lees de tabel van boven naar beneden: de temperatuur stijgt en de tijd daalt.',
    { tabel: { kop: ['Temperatuur water', 'Tijd tot de suiker is opgelost'], rijen: [['20 °C', '95 s'], ['40 °C', '60 s'], ['60 °C', '35 s'], ['80 °C', '20 s']] } });
  n3('A.1.2', 'Welke verbetering maakt deze proef eerlijker?', 'Alle bekers dezelfde hoeveelheid water geven',
    [['Meer verschillende soorten suiker gebruiken', 'Dan verander je nog een factor erbij.'],
     ['De proef met kleinere bekers doen', 'De grootte maakt het niet eerlijker zolang de hoeveelheid verschilt.'],
     ['De temperatuur van het water niet meer meten', 'Juist de temperatuur moet je meten.']],
    'Een eerlijke proef verandert maar één factor. Hier verschilde ook de hoeveelheid water.',
    { bron: 'Een leerling onderzoekt bij welke temperatuur suiker het snelst oplost. De hete beker heeft 100 ml water, de koude 250 ml.' });
  n3('A.1.2', 'Wat is de beste manier om deze resultaten weer te geven?', 'Een staafdiagram met de soort bodem langs de horizontale as',
    [['Een lijngrafiek met de soort bodem langs de horizontale as', 'Een lijn suggereert een verloop tussen soorten, maar die zijn los van elkaar.'],
     ['Een cirkeldiagram met de hoeveelheid water per bodem', 'De waarden vormen samen geen geheel van 100%.'],
     ['Alleen het hoogste getal in een zin noemen', 'Dan zie je de vergelijking niet meer.']],
    'Losse categorieën (zand, klei, veen) laat je zien met staven. Een lijngrafiek past bij iets dat geleidelijk verandert, zoals tijd.',
    { bron: 'Een leerling meet hoeveel water zand, klei en veen kunnen vasthouden.' });
  twee('A.1.2', 'het onderzoek', 'Als je een proef vaker herhaalt, wordt de uitkomst betrouwbaarder.', true, 'toevallige afwijkingen middelen dan uit.',
    'Ook als de uitkomst niet past bij je voorspelling, heb je iets geleerd.', true, 'een verworpen voorspelling is ook een uitkomst.');
  jo3('A.1.1', [['Bij een experiment verander je bewust één factor.', true], ['Een hypothese schrijf je pas op als het experiment klaar is.', false], ['Na de conclusie is een onderzoek altijd helemaal af.', false]],
    'Bij een experiment verander je bewust één factor. Een hypothese is een verwachting die je vooraf opschrijft. Na de conclusie ontstaat vaak een nieuwe onderzoeksvraag.');
  vo3('A.1.2', 'Zet de stappen van dit onderzoek in een logische volgorde.', ['Onderzoeksvraag: lost zout sneller op in warm water?', 'Voorspelling: in warm water gaat het sneller.', 'Proef met gelijke hoeveelheden water en zout bij verschillende temperaturen', 'Tijden noteren in een tabel', 'Conclusie trekken en vergelijken met de voorspelling'],
    'Vraag, voorspelling, proef, resultaten, conclusie: dat is de onderzoekscyclus.');
  n3('A.1.2', 'Waarom gebruikt de onderzoeker een controlegroep?', 'Om te kunnen zien of het effect echt door de mest komt',
    [['Omdat er anders te weinig planten zijn om te meten', 'Het gaat niet om het aantal, maar om de vergelijking.'],
     ['Om de planten in de controlegroep sneller te laten groeien', 'De controlegroep krijgt juist niets extra.'],
     ['Omdat mest alleen werkt als er planten zonder mest naast staan', 'Mest werkt niet anders door planten ernaast.']],
    'Zonder controlegroep weet je niet of de groei door de mest komt of door iets anders, zoals het weer.',
    { bron: 'Een tuinder geeft twintig tomatenplanten nieuwe mest. Twintig andere planten krijgen geen mest, maar verder precies dezelfde zorg.' });

  // ===== A.2 Ontwerpen =====
  n3('A.2.1', 'In welke fase van de ontwerpcyclus zit de klas?', 'Ze stellen het programma van eisen op.',
    [['Ze testen het prototype.', 'Er is nog geen prototype.'],
     ['Ze verbeteren het ontwerp na de test.', 'Er is nog niets getest.'],
     ['Ze presenteren het eindproduct.', 'Het product moet nog bedacht worden.']],
    'Voor je gaat bedenken en bouwen, leg je vast waar het ontwerp aan moet voldoen.',
    { bron: 'Groep 7 wil een vogelhuisje maken. Ze schrijven op: het moet regen tegenhouden, een kat mag er niet bij en het moet aan een boom kunnen.' });
  n3('A.2.1', 'Wat doe je in de ontwerpcyclus direct nadat het prototype getest is?', 'Je kijkt of het aan de eisen voldoet en past het zo nodig aan.',
    [['Je begint helemaal opnieuw met een nieuw probleem.', 'Eerst beoordeel je dit ontwerp.'],
     ['Je schrijft pas dan het programma van eisen op.', 'De eisen stel je aan het begin op.'],
     ['Je stopt, want na de test is het ontwerp altijd klaar.', 'Een test laat vaak verbeterpunten zien.']],
    'Na het testen evalueer je. Voldoet het niet, dan verbeter je het en test je opnieuw.',
    { bron: 'Een klas bouwt een kartonnen telefoonhouder. Bij de test valt de telefoon er steeds uit.' });
  n3('A.2.2', 'Welke eis uit dit programma van eisen is het moeilijkst te testen?', 'De lamp moet er mooi uitzien.',
    [['De lamp moet minstens 20 cm hoog zijn.', 'Die eis meet je met een liniaal.'],
     ['De lamp mag niet omvallen als je ertegen tikt.', 'Die eis test je met een tik.'],
     ['De lamp moet werken op een batterij van 4,5 V.', 'Die eis test je door hem aan te sluiten.']],
    'Een goede eis is meetbaar. "Mooi" verschilt per persoon, dus maak die eis concreter.',
    { bron: 'Programma van eisen voor een nachtlampje: minstens 20 cm hoog, valt niet om bij een tik, werkt op 4,5 V en ziet er mooi uit.' });
  n3('A.2.2', 'Welk materiaal past het best bij deze eisen?', 'Dun plexiglas',
    [['Dik karton', 'Karton laat geen licht door en wordt slap van water.'],
     ['Glas', 'Glas is doorzichtig, maar breekt als het valt.'],
     ['Hout', 'Hout laat geen licht door.']],
    'Plexiglas is doorzichtig, licht en breekt niet snel. Het kan ook tegen water.',
    { bron: 'Een kas voor de vensterbank moet licht doorlaten, tegen water kunnen en mag niet breken als hij valt.' });
  n3('A.2.2', 'Waarom kiezen ontwerpers voor een fietshelm van piepschuim met een harde buitenlaag?', 'Het piepschuim dempt de klap, de buitenlaag verdeelt de kracht.',
    [['Piepschuim is zwaar en houdt het hoofd stil op de fiets.', 'Piepschuim is juist heel licht.'],
     ['De buitenlaag maakt de helm warmer in de winter.', 'Het gaat om bescherming, niet om warmte.'],
     ['Zo kan de helm na een val zonder schade worden gebruikt.', 'Na een harde val moet je een helm juist vervangen.']],
    'Materiaalkeuze volgt de functie: zacht om energie op te vangen, hard om de kracht te spreiden.',
    { bron: 'Een fietshelm bestaat uit een dikke laag piepschuim met daaromheen een dunne, harde laag kunststof.' });
  twee('A.2.1', 'de ontwerpcyclus', 'Het programma van eisen schrijf je pas op als het product af is.', false, 'de eisen stel je juist aan het begin op.',
    'Een prototype is een eerste proefversie van een ontwerp.', true, 'je bouwt het om te testen.');
  jo3('A.2.2', [['Een eis als "minstens 1 kg kunnen dragen" is goed te testen.', true], ['De vorm van een product heeft niets met de functie te maken.', false], ['Bij de materiaalkeuze kijk je ook naar de kosten.', true]],
    'Vorm en materiaal kies je bij de functie. Ook prijs, gewicht en duurzaamheid tellen mee.');
  vo3('A.2.1', 'Zet de fasen van het ontwerpen van een pennenbak in een logische volgorde.', ['Het probleem beschrijven: pennen rollen van tafel', 'Eisen opstellen: stevig, 10 pennen, past op tafel', 'Ideeën schetsen en er één kiezen', 'Een prototype bouwen van karton', 'Testen en verbeteren'],
    'Probleem, eisen, ideeën, prototype, testen en verbeteren.');
  n3('A.2.2', 'Welk ontwerp voldoet aan alle eisen?', 'Ontwerp 2',
    [['Ontwerp 1', 'Ontwerp 1 is te zwaar: 900 g, terwijl maximaal 500 g mag.'],
     ['Ontwerp 3', 'Ontwerp 3 is niet waterdicht.'],
     ['Ontwerp 4', 'Ontwerp 4 kost meer dan € 10.']],
    'Loop elke eis langs. Alleen ontwerp 2 voldoet aan alle drie.',
    { bron: 'Eisen voor een drinkfles: hooguit 500 g, waterdicht en hooguit € 10.', tabel: { kop: ['Ontwerp', 'Gewicht', 'Waterdicht', 'Prijs'], rijen: [['1', '900 g', 'ja', '€ 8'], ['2', '350 g', 'ja', '€ 9'], ['3', '300 g', 'nee', '€ 6'], ['4', '400 g', 'ja', '€ 14']] } });
  n3('A.2.1', 'Wat is de belangrijkste les uit deze test voor het volgende ontwerp?', 'De brug moet steviger worden, bijvoorbeeld met driehoeken.',
    [['De brug moet langer worden.', 'De lengte was niet het probleem.'],
     ['De brug moet van ander papier zijn met een mooiere kleur.', 'De kleur heeft niets met de stevigheid te maken.'],
     ['De test moet met lichtere gewichten worden gedaan.', 'Dan pas je de test aan, niet het ontwerp.']],
    'Na een test kijk je wat niet aan de eisen voldeed en verbeter je precies dat.',
    { bron: 'Een papieren brug moet 500 g dragen. Bij 300 g zakt hij in het midden door.' });

  // ===== A.3 Instrumenten, gereedschap en gegevens =====
  n3('A.3.1', 'Je wilt weten of een appel na een week drogen 3 gram lichter is geworden. Welk instrument kies je?', 'Een digitale keukenweegschaal die op 1 gram nauwkeurig weegt',
    [['Een veerunster tot 10 N, waarmee je de zwaartekracht op de appel bepaalt', 'Een veerunster meet kracht en is te grof voor 3 gram verschil.'],
     ['Een maatbeker met water, waarin je kijkt hoeveel de appel verplaatst', 'Daarmee meet je volume, geen massa.'],
     ['Een personenweegschaal die per 100 gram een nieuwe waarde aangeeft', 'Die is veel te grof om 3 gram verschil te zien.']],
    'Massa meet je in gram met een weegschaal. Kies een weegschaal die bij de grootte past.');
  n3('A.3.1', 'Hoe bepaal je het volume van een steen met een vreemde vorm?', 'Je dompelt hem onder in de maatbeker en leest af hoeveel het water stijgt.',
    [['Je meet de lengte, breedte en hoogte en vermenigvuldigt ze.', 'Dat werkt alleen bij een blok.'],
     ['Je weegt hem op een weegschaal.', 'Dan weet je de massa, niet het volume.'],
     ['Je meet de omtrek met een meetlint en deelt door twee.', 'Zo krijg je geen volume.']],
    'Het water dat omhoog gaat, neemt de plaats in die de steen inneemt. Dat is het volume.',
    { bron: 'Op tafel liggen een maatbeker met 200 ml water, een liniaal, een weegschaal en een grillige steen.' });
  n3('A.3.1', 'Hoe ga je het zorgvuldigst om met de kikkervisjes uit de sloot?', 'Bekijken in een bak slootwater en daarna terugzetten',
    [['Thuis in een glas kraanwater zetten om ze te laten groeien', 'Kraanwater en een klein glas zijn slecht voor de dieren.'],
     ['Met droge handen oppakken om ze goed te kunnen bekijken', 'Kikkervisjes hebben water nodig en zijn kwetsbaar.'],
     ['In een afgesloten pot een week in de klas zetten', 'Zonder verse lucht en voedsel gaan ze dood.']],
    'Bij onderzoek met dieren zorg je dat ze zo weinig mogelijk last hebben en terug kunnen naar hun leefgebied.');
  n3('A.3.3', 'Hoeveel water verdampte er gemiddeld per dag?', '15 ml',
    [['20 ml', 'Op de eerste dag was het 20 ml, maar je zoekt het gemiddelde.'],
     ['45 ml', 'Dat is de totale afname over de hele meting.'],
     ['10 ml', 'Op de laatste dag was het 10 ml, maar je zoekt het gemiddelde.']],
    'Totaal verdampt: 200 − 155 = 45 ml in 3 dagen. Gemiddeld 45 : 3 = 15 ml per dag.',
    { tabel: { kop: ['Dag', 'Water in de schaal'], rijen: [['maandag', '200 ml'], ['dinsdag', '180 ml'], ['woensdag', '165 ml'], ['donderdag', '155 ml']] } });
  n3('A.3.3', 'Wat is de dichtheid van dit blokje? Gebruik: dichtheid = massa : volume.', '2,7 g/cm³',
    [['0,37 g/cm³', 'Je hebt volume door massa gedeeld; het moet andersom.'],
     ['270 g/cm³', 'Je hebt massa keer volume gerekend en verkeerd afgerond.'],
     ['27 g/cm³', 'Het volume is 10 cm³, niet 1 cm³.']],
    'Massa 27 g, volume 10 cm³. Dichtheid = 27 : 10 = 2,7 g/cm³. Dat past bij aluminium.',
    { bron: 'Een metalen blokje heeft een massa van 27 g en een volume van 10 cm³.' });
  n3('A.3.3', 'Hoeveel minuten duurt het om 12 km af te leggen met deze snelheid?', '48 minuten',
    [['36 minuten', 'Dan zou de snelheid 20 km/h zijn.'],
     ['60 minuten', 'In een uur leg je 15 km af, geen 12 km.'],
     ['80 minuten', 'Je hebt 12 door 15 gedeeld en dat als uren keer 100 genomen.']],
    'Tijd = afstand : snelheid = 12 : 15 = 0,8 uur. 0,8 × 60 = 48 minuten.',
    { bron: 'Een fietser rijdt met een constante snelheid van 15 km/h.' });
  n3('A.3.3', 'Wat kun je uit deze meetgegevens afleiden?', 'De plant groeide het hardst tussen week 2 en week 4.',
    [['De plant groeide elke week evenveel.', 'De groei per week verschilt duidelijk.'],
     ['De plant groeide het hardst in de laatste twee weken.', 'Toen groeide hij maar 2 cm.'],
     ['De plant werd na week 4 kleiner.', 'De lengte neemt nog steeds toe.']],
    'Bereken per periode de toename: 0-2: 3 cm, 2-4: 7 cm, 4-6: 2 cm.',
    { tabel: { kop: ['Week', 'Lengte plant'], rijen: [['0', '2 cm'], ['2', '5 cm'], ['4', '12 cm'], ['6', '14 cm']] } });
  n3('A.3.2', 'Welk gereedschap gebruik je om een gat van 6 mm in een plankje te maken?', 'Een boormachine met een houtboor van 6 mm',
    [['Een figuurzaag met een fijn zaagblad', 'Met een zaag maak je geen rond gat van 6 mm.'],
     ['Een priem en een hamer', 'Een priem maakt een klein gaatje, geen 6 mm.'],
     ['Een schroevendraaier van 6 mm breed', 'Daar draai je schroeven mee, je maakt er geen gat mee.']],
    'Voor een rond gat met een vaste maat kies je een boor van die maat.',
    { bron: 'Voor een vogelhuisje moet er een rond gat van 6 mm in een plankje voor het zitstokje.' });
  n3('A.3.2', 'Waarom maak je een prototype eerst van karton en niet meteen van hout?', 'Karton is snel en goedkoop aan te passen.',
    [['Karton is steviger dan hout en gaat langer mee.', 'Hout is juist steviger.'],
     ['Een eindproduct mag nooit van hout zijn.', 'Veel eindproducten zijn van hout.'],
     ['Met karton hoef je het ontwerp niet meer te testen.', 'Ook een kartonnen prototype test je.']],
    'Een eerste prototype is om te proberen. Dan wil je snel kunnen knippen, plakken en veranderen.');
  twee('A.3.1', 'meten', 'Temperatuur meet je in newton met een thermometer.', false, 'temperatuur meet je in graden Celsius; newton is de eenheid van kracht.',
    'Kracht meet je in kilogram met een weegschaal.', false, 'kracht meet je in newton met een krachtmeter (veerunster).');
  jo3('A.3.3', [['Bij een evenredig verband geeft een grafiek een rechte lijn door de oorsprong.', true], ['Een gemiddelde is altijd gelijk aan de grootste meetwaarde.', false], ['Snelheid = tijd : afstand.', false]],
    'Bij een evenredig verband is de grafiek een rechte lijn door de oorsprong. Een gemiddelde ligt tussen de kleinste en de grootste meetwaarde. Snelheid = afstand : tijd, bijvoorbeeld kilometer per uur.');
  vo3('A.3.1', 'Zet deze lengtes van klein naar groot.', ['0,5 m', '75 cm', '800 mm', '12 dm', '0,009 km'],
    'Reken alles om naar millimeter: 0,5 m = 500 mm, 75 cm = 750 mm, 800 mm, 12 dm = 1200 mm en 0,009 km = 9000 mm.');

  // ===== B.1 Cellen, organen, soorten en ecosystemen =====
  n3('B.1.1', 'Welk celonderdeel heeft een plantencel wel en een dierlijke cel niet?', 'Bladgroenkorrels',
    [['Een celkern', 'Beide celsoorten hebben een kern.'],
     ['Een celmembraan', 'Beide celsoorten hebben een celmembraan.'],
     ['Cytoplasma', 'Beide celsoorten hebben cytoplasma.']],
    'Plantencellen hebben ook een celwand, een grote vacuole en bladgroenkorrels. Dierlijke cellen niet.',
    { bron: 'Onder de microscoop bekijkt een leerling een cel uit een blad van waterpest en een cel van het wangslijmvlies.' });
  n3('B.1.1', 'Bij welke taak van de cel speelt de celkern de hoofdrol?', 'Bij het doorgeven van erfelijke eigenschappen',
    [['Bij het maken van suiker met zonlicht', 'Dat doen bladgroenkorrels.'],
     ['Bij het stevig maken van de plantencel', 'Dat doet de celwand.'],
     ['Bij het doorlaten van stoffen de cel in en uit', 'Dat doet het celmembraan.']],
    'In de kern liggen de chromosomen met het DNA. Die bepalen wat de cel doet.');
  n3('B.1.1', 'Waarom heeft een cel van een uienrok geen bladgroenkorrels?', 'Een ui groeit onder de grond, zonder licht.',
    [['Uien zijn geen planten.', 'Een ui is wel een plant.'],
     ['Bladgroenkorrels zitten alleen in bloemen.', 'Ze zitten vooral in bladeren.'],
     ['Uiencellen hebben ook geen celwand.', 'Uiencellen hebben wel een celwand.']],
    'Bladgroenkorrels zitten in groene delen die licht vangen. De rokken van een ui zitten in de bodem.',
    { bron: 'Bij een cel uit een rok van een ui zie je onder de microscoop een celwand, een kern en een grote vacuole. Groene korrels zie je niet.' });
  n3('B.1.2', 'Welke bouw van de dunne darm past het best bij deze functie?', 'Een lange buis met darmvlokken',
    [['Een korte buis met een dikke spierlaag die het eten fijnknijpt', 'Fijnknijpen helpt de vertering, maar voor opname is een groot oppervlak nodig: een lange buis met vlokken.'], ['Een dikke, harde wand die geen stoffen doorlaat', 'Dan kunnen voedingsstoffen het bloed juist niet in.'], ['Een holle zak die het eten lang bewaart', 'Zo werkt de maag ongeveer; de dunne darm moet stoffen opnemen.']],
    'De dunne darm neemt voedingsstoffen op. Hoe groter het oppervlak, hoe meer er tegelijk opgenomen kan worden.', { bron: 'In de dunne darm worden voedingsstoffen in het bloed opgenomen. Hoe groter het oppervlak van de darmwand, hoe meer er per minuut opgenomen kan worden.' });
  n3('B.1.2', 'Waarom heeft een blad van een waterlelie de huidmondjes aan de bovenkant?', 'De onderkant ligt op het water, dus gaswisseling kan alleen boven.',
    [['Aan de bovenkant valt meer regen.', 'Regen is niet nodig voor huidmondjes.'],
     ['Zo kan de plant water van onderen opzuigen.', 'Huidmondjes zijn voor gassen en verdamping.'],
     ['Alle bladeren hebben hun huidmondjes aan de bovenkant.', 'Bij de meeste landplanten zitten ze juist onder.']],
    'Huidmondjes laten koolstofdioxide in en zuurstof uit. Bij een drijvend blad kan dat alleen aan de luchtkant.',
    { bron: 'De bladeren van een waterlelie drijven plat op het water. De onderkant raakt het water.' });
  n3('B.1.3', 'Welke uitspraak over deze dieren klopt?', 'De walvis en de vleermuis horen bij de zoogdieren.',
    [['De walvis is een vis, omdat hij in zee leeft.', 'Een walvis ademt met longen en zoogt zijn jongen.'],
     ['De vleermuis is een vogel, omdat hij kan vliegen.', 'Een vleermuis heeft haren en zoogt.'],
     ['De pinguïn is een zoogdier, omdat hij niet vliegt.', 'Een pinguïn heeft veren en legt eieren.']],
    'Je deelt dieren in op kenmerken zoals huid, ademhaling en voortplanting, niet op waar ze leven of hoe ze bewegen.',
    { bron: 'Walvis, vleermuis, pinguïn.' });
  n3('B.1.3', 'Wanneer horen twee dieren bij dezelfde soort?', 'Als ze samen vruchtbare jongen kunnen krijgen',
    [['Als ze precies dezelfde kleur en tekening hebben', 'Dieren van één soort kunnen heel verschillend gekleurd zijn.'],
     ['Als ze in hetzelfde gebied leven', 'In één gebied leven veel soorten.'],
     ['Als ze ongeveer even groot zijn', 'Grootte zegt weinig; denk aan hondenrassen.']],
    'Een paard en een ezel krijgen een muilezel, maar die kan geen jongen krijgen. Paard en ezel zijn dus twee soorten.');
  n3('B.1.3', 'Een pissebed heeft veertien poten en leeft onder stenen. Waarom is een pissebed geen insect?', 'Een insect heeft zes poten.',
    [['Een insect heeft altijd vleugels.', 'Er zijn ook insecten zonder vleugels, zoals mieren en vlooien.'], ['Een insect leeft nooit onder stenen.', 'Waar een dier leeft, bepaalt niet of het een insect is.'], ['Een insect heeft een skelet van botten.', 'Insecten hebben een uitwendig skelet, geen botten.']],
    'Insecten hebben zes poten en een lichaam in drie delen: kop, borststuk en achterlijf. Een pissebed is een kreeftachtige.');
  n3('B.1.4', 'Welke factor in dit ecosysteem is een niet-levende (abiotische) factor?', 'De temperatuur van het water',
    [['De algen in het water', 'Algen leven: biotisch.'],
     ['De snoek die op kleine vissen jaagt', 'Een snoek leeft: biotisch.'],
     ['De bacteriën die dode planten afbreken', 'Bacteriën leven: biotisch.']],
    'Abiotisch zijn licht, temperatuur, water, bodem en lucht. Biotisch is alles wat leeft.',
    { bron: 'Een vijver met algen, waterplanten, snoeken, kleine visjes en bacteriën.' });
  n3('B.1.4', 'Welke rol hebben de regenwormen, als je afvaleters en reducenten onderscheidt?', 'Ze zijn afvaleters: ze maken dode resten klein, die bacteriën en schimmels verder afbreken.',
    [['Ze zijn reducenten: ze breken dode resten af tot mineralen.', 'Reducenten zijn bacteriën en schimmels; regenwormen zijn afvaleters die de resten eerst klein maken.'], ['Ze zijn producenten: ze maken zelf voedsel met zonlicht.', 'Dat doen alleen groene planten en algen.'], ['Ze zijn planteneters: ze eten levende groene bladeren.', 'Ze eten juist dode bladeren en resten.']],
    'Afvaleters zoals regenwormen maken dode bladeren klein. Bacteriën en schimmels (de reducenten) breken ze verder af tot mineralen. Zo sluit de kringloop.',
    { bron: 'In een bos vallen in de herfst veel bladeren. Regenwormen trekken de bladeren de grond in en eten ze.' });
  n3('B.1.4', 'In een duingebied leven gras, konijnen en vossen. Welke voedselketen kan in dit gebied voorkomen?', 'gras → konijn → vos',
    [['vos → konijn → gras', 'De pijl wijst van wat gegeten wordt naar wie eet.'],
     ['konijn → gras → vos', 'Een konijn wordt niet door gras gegeten.'],
     ['gras → vos → konijn', 'Een vos eet geen gras en een konijn eet geen vos.']],
    'Een voedselketen begint bij een producent (plant). De pijl betekent "wordt gegeten door".');
  twee('B.1.4', 'een ecosysteem', 'Zonder producenten kan een ecosysteem niet bestaan.', true, 'alle energie komt binnen via planten en algen.',
    'Roofdieren staan meestal bovenaan de voedselpiramide.', true, 'ze eten andere dieren en worden zelf weinig gegeten.');
  jo3('B.1.2', [['Het hart pompt bloed door de longen en door de rest van het lichaam.', true], ['In de longen worden voedingsstoffen in het bloed opgenomen.', false], ['De nieren halen afvalstoffen zoals ureum uit het bloed.', true]],
    'Voedingsstoffen worden in de dunne darm in het bloed opgenomen. In de longen gaat zuurstof het bloed in en koolstofdioxide eruit.');
  vo3('B.1.1', 'Zet deze bouwstenen van klein naar groot.', ['cel', 'weefsel', 'orgaan', 'orgaanstelsel', 'organisme'],
    'Cellen vormen weefsels, weefsels vormen organen, organen werken samen in een stelsel, samen het organisme.');

  // ===== B.2 Stofwisseling, voeding en het lichaam =====
  n3('B.2.1', 'Welke stoffen heeft een plant nodig voor fotosynthese?', 'Koolstofdioxide, water en licht',
    [['Zuurstof, glucose en licht', 'Zuurstof en glucose ontstaan juist bij fotosynthese.'],
     ['Koolstofdioxide, zuurstof en mest', 'Zuurstof is een product en mest is geen grondstof voor fotosynthese.'],
     ['Water, zuurstof en warmte', 'Zuurstof is een product, en licht is nodig, geen warmte.']],
    'Koolstofdioxide + water + licht → glucose + zuurstof. Dat gebeurt in de bladgroenkorrels.',
    { bron: 'Een plant staat in een afgesloten glazen bak met lucht, water en licht. In de bak meet je hoeveel gassen er veranderen.' });
  n3('B.2.1', 'Wat laat deze proef zien?', 'Planten maken in het licht zuurstof.',
    [['Planten maken in het donker zuurstof.', 'In het donker ontstonden er geen belletjes.'],
     ['Waterplanten ademen niet.', 'Ze ademen wel, maar dat zie je hier niet.'],
     ['Planten nemen in het licht zuurstof op.', 'De belletjes komen juist uit de plant.']],
    'De belletjes zijn zuurstof uit fotosynthese. Zonder licht stopt de fotosynthese.',
    { bron: 'Een takje waterpest staat in een bak water. In fel licht stijgen er veel belletjes op. In het donker stoppen de belletjes.' });
  n3('B.2.2', 'Waar in het lichaam gaat zuurstof van de lucht naar het bloed?', 'In de longblaasjes',
    [['In de luchtpijp', 'De luchtpijp voert lucht aan, daar gebeurt geen gaswisseling.'],
     ['In het hart', 'Het hart pompt bloed, maar wisselt geen gassen uit.'],
     ['In de maag', 'De maag verteert voedsel.']],
    'De longblaasjes hebben dunne wanden met haarvaten eromheen. Daar gaat zuurstof het bloed in en koolstofdioxide eruit.',
    { bron: 'Lucht gaat via neus, luchtpijp en bronchiën naar de longen. Daar raakt de lucht heel dunne wanden met bloed erachter.' });
  n3('B.2.2', 'Waarom ademt Sem na het sporten sneller en dieper?', 'Zijn spieren verbruikten meer zuurstof.',
    [['Zijn longen zijn tijdens het sporten kleiner geworden.', 'Longen worden niet kleiner door sport.'],
     ['Zijn bloed bevat na het sporten te veel zuurstof.', 'Er is juist zuurstof verbruikt.'],
     ['Zijn maag heeft extra lucht nodig om eten te verteren.', 'Vertering gebeurt niet met ingeademde lucht.']],
    'Spieren verbranden glucose met zuurstof. Bij inspanning gaat dat sneller, dus moet er meer lucht worden aangevoerd en afgevoerd.');
  n3('B.2.2', 'Welk orgaan haalt afvalstoffen zoals ureum uit het bloed?', 'De nieren',
    [['De longen', 'Die verwijderen koolstofdioxide, geen ureum.'],
     ['De maag', 'De maag verteert voedsel.'],
     ['De milt', 'De milt ruimt vooral oude bloedcellen op.']],
    'De nieren filteren het bloed. Afvalstoffen en overtollig water verlaten het lichaam als urine.',
    { bron: 'Bij de afbraak van eiwitten ontstaat ureum. Het bloed vervoert het naar een orgaan dat het eruit filtert.' });
  n3('B.2.3', 'Welke voedingsstof heeft je lichaam vooral nodig voor groei en herstel?', 'Eiwitten',
    [['Koolhydraten', 'Koolhydraten zijn vooral brandstof.'],
     ['Vezels', 'Vezels helpen de darmen, maar zijn geen bouwstof.'],
     ['Water', 'Water is nodig, maar is geen bouwstof voor spieren.']],
    'Eiwitten zijn bouwstoffen voor spieren, huid en organen. Je vindt ze in vlees, vis, peulvruchten, eieren en zuivel.',
    { bron: 'Een sporter die zijn spieren wil laten herstellen, eet na de training kwark en een gekookt ei.' });
  n3('B.2.3', 'Welke maaltijd past het best bij de Schijf van Vijf?', 'Volkorenbrood met kaas, een appel en een glas water',
    [['Bruin brood met hagelslag, een appel en een glas appelsap', 'Hagelslag en vruchtensap staan niet in de Schijf van Vijf; ze bevatten veel suiker.'], ['Witte rijst met groente en een glas karnemelk', 'Witte rijst staat niet in de Schijf van Vijf; zilvervliesrijst wel.'], ['Een croissant met roomboter en een smoothie', 'Een croissant en roomboter bevatten veel verzadigd vet, en een smoothie veel suiker.']],
    'De Schijf van Vijf raadt volkoren, zuivel, groente en fruit aan, en water in plaats van suikerrijke drankjes.');
  n3('B.2.4', 'Welk type gewricht zit in je knie?', 'Een scharniergewricht',
    [['Een kogelgewricht', 'Dat zit in je schouder en heup.'],
     ['Een draaigewricht', 'Dat zit bijvoorbeeld in je nek.'],
     ['Een vast gewricht', 'Je knie kan juist buigen en strekken.']],
    'Een scharniergewricht beweegt vooral in één richting, zoals een deur.');
  n3('B.2.5', 'Wat is het verschil tussen een vaccin en een antibioticum?', 'Een vaccin traint je afweer, een antibioticum doodt bacteriën.',
    [['Een vaccin doodt virussen, een antibioticum bacteriën.', 'Een vaccin doodt niets; het traint je afweer.'],
     ['Ze doen precies hetzelfde, alleen de naam en de prijs verschillen.', 'Ze werken op een totaal andere manier.'],
     ['Een antibioticum werkt goed tegen griepvirussen.', 'Antibiotica werken niet tegen virussen.']],
    'Een vaccin bevat onschadelijke delen van een ziekteverwekker. Je lichaam maakt dan alvast antistoffen.');
  n3('B.2.5', 'Welke afweer is de eerste barrière tegen ziekteverwekkers?', 'De huid en de slijmvliezen',
    [['De antistoffen in het bloed', 'Die komen pas als er al ziekteverwekkers binnen zijn.'],
     ['De witte bloedcellen in de botten', 'Die komen in actie als de ziekteverwekker al binnen is.'],
     ['Het hart dat sneller gaat kloppen', 'Het hart houdt geen ziekteverwekkers tegen.']],
    'De huid en de slijmvliezen houden de meeste ziekteverwekkers buiten. Pas daarna komen witte bloedcellen in actie.');
  twee('B.2.2', 'het bloed', 'Rode bloedcellen vervoeren zuurstof.', true, 'ze bevatten hemoglobine, dat zuurstof bindt.',
    'Bloedplaatjes zorgen voor de afweer tegen bacteriën.', false, 'bloedplaatjes helpen bij de bloedstolling; witte bloedcellen zorgen voor de afweer.');
  jo3('B.2.3', [['Vitamines leveren veel energie.', false], ['Vezels zijn goed voor de darmen.', true], ['Vetten zijn ook een brandstof voor het lichaam.', true]],
    'Vitamines zijn nodig voor veel processen, maar leveren geen energie. Vetten en koolhydraten wel.');
  vo3('B.2.2', 'Zet de weg van een hap brood door je lichaam in de goede volgorde.', ['mond', 'slokdarm', 'maag', 'dunne darm', 'dikke darm'],
    'In de mond begint de vertering, in de dunne darm worden de voedingsstoffen opgenomen, in de dikke darm vooral water.');

  // ===== B.3 Gedrag en aanpassing =====
  n3('B.3.1', 'Waarom trek je je hand terug van een hete pan voordat je pijn voelt?', 'Het is een reflex via het ruggenmerg.',
    [['Je hersenen beslissen heel snel om je hand weg te trekken.', 'Bij een reflex gaat het signaal niet eerst naar de hersenen.'],
     ['Hormonen in je bloed laten je spieren direct samentrekken.', 'Hormonen werken veel trager.'],
     ['Je huid trekt vanzelf samen door de hitte.', 'Je spieren trekken je hand weg, niet je huid.']],
    'Een reflex is snel en automatisch. De pijn voel je pas als het signaal ook de hersenen bereikt.');
  n3('B.3.1', 'Welk hormoon zorgt bij schrik voor een snellere hartslag?', 'Adrenaline',
    [['Insuline', 'Insuline regelt de suiker in het bloed.'],
     ['Groeihormoon', 'Dat regelt de groei.'],
     ['Melatonine', 'Dat speelt een rol bij slapen.']],
    'Adrenaline komt uit de bijnieren. Het maakt je lichaam klaar om te vechten of te vluchten.',
    { bron: 'Je schrikt van een harde knal. Je hart gaat bonzen en je ademt sneller.' });
  n3('B.3.1', 'Welk zintuig gebruikt een vleermuis vooral om in het donker te jagen?', 'Zijn gehoor: hij vangt de echo van zijn eigen geluid op.',
    [['Zijn ogen, want vleermuizen zien in het donker heel scherp.', 'Ze gebruiken vooral echo’s.'],
     ['Zijn reuk, want insecten ruiken sterk.', 'Reuk speelt een kleinere rol.'],
     ['Zijn tastzin via de vleugels.', 'Daarmee vinden ze geen insecten in de lucht.']],
    'Echolocatie: de vleermuis stoot hoge tonen uit en hoort aan de echo waar een insect zit.',
    { bron: 'Een vleermuis vliegt ’s nachts en vangt muggen. Hij maakt daarbij geluiden die mensen niet kunnen horen.' });
  n3('B.3.2', 'Wat is aangeleerd gedrag?', 'Een hond die gaat zitten als je "zit" zegt',
    [['Een spin die een web maakt', 'Een spin doet dat zonder het geleerd te hebben.'],
     ['Een baby die zuigt als je zijn mond aanraakt', 'Dat is een aangeboren reflex.'],
     ['Een vogel die in het voorjaar een nest bouwt', 'Nestbouw is vooral aangeboren.']],
    'Aangeleerd gedrag ontstaat door ervaring of training. Aangeboren gedrag kan een dier meteen.');
  n3('B.3.2', 'Welke verklaring past bij dit gedrag?', 'Midden op de dag wordt het te heet voor de hagedis.',
    [['Hagedissen zijn ’s nachts het actiefst.', 'Ze zijn juist overdag actief, maar niet op het heetst van de dag.'],
     ['De hagedis verstopt zich voor de regen die ’s middags valt.', 'In de woestijn regent het zelden.'],
     ['Onder een steen vindt hij altijd meer voedsel.', 'Het gaat om temperatuur, niet om voedsel.']],
    'Koudbloedige dieren regelen hun temperatuur met gedrag: zonnen als het koel is, schaduw zoeken als het heet is.',
    { bron: 'Een woestijnhagedis ligt ’s ochtends in de zon. Rond het middaguur kruipt hij onder een steen.' });
  n3('B.3.3', 'Welke aanpassing helpt een ijsbeer om in de kou te overleven?', 'Een dikke vetlaag onder de huid',
    [['Grote oren om warmte af te geven', 'Grote oren passen bij warme gebieden.'],
     ['Een dunne vacht zodat hij snel kan zwemmen', 'Een ijsbeer heeft juist een dikke vacht.'],
     ['Een slank lichaam met lange poten', 'Dat geeft juist meer warmteverlies.']],
    'Vet en een dikke vacht isoleren. Kleine oren en een groot, rond lichaam beperken warmteverlies.');
  n3('B.3.3', 'Welke aanpassing aan een droge omgeving heeft een cactus?', 'Een dikke stengel die water opslaat',
    [['Grote, dunne bladeren die veel licht vangen', 'Daaruit verdampt juist veel water.'],
     ['Ondiepe wortels die snel verdrogen', 'Cactussen hebben vaak juist wijd vertakte wortels.'],
     ['Bloemen die het hele jaar open blijven', 'Dat heeft niets met droogte te maken.']],
    'Een cactus slaat water op in de stengel. De stekels zijn omgevormde bladeren, zodat er weinig water verdampt.');
  n3('B.3.3', 'Welke conclusie past bij deze gegevens?', 'Hoe kouder het leefgebied, hoe kleiner de oren.',
    [['Hoe kouder het leefgebied, hoe groter de oren.', 'De tabel laat juist het omgekeerde zien.'],
     ['De grootte van de oren heeft niets met het klimaat te maken.', 'Er is een duidelijk verband.'],
     ['Alle vossen hebben even grote oren.', 'De oren verschillen sterk.']],
    'Kleine oren verliezen minder warmte. Grote oren helpen in de woestijn juist om af te koelen.',
    { tabel: { kop: ['Vos', 'Leefgebied', 'Lengte oren'], rijen: [['poolvos', 'poolgebied', 'ongeveer 4 cm'], ['rode vos', 'gematigd klimaat', 'ongeveer 9 cm'], ['woestijnvos (fennek)', 'woestijn', 'ongeveer 15 cm']] } });
  twee('B.3.2', 'gedrag', 'Trekvogels vertrekken pas als het in de herfst gaat sneeuwen.', false, 'ze vertrekken al eerder, vooral doordat de dagen korter worden.',
    'Een winterslaap houden dieren omdat ze het koud vinden.', false, 'ze besparen energie in een tijd met weinig voedsel.');
  jo3('B.3.1', [['Zenuwen werken sneller dan hormonen.', true], ['Het ruggenmerg hoort bij het zenuwstelsel.', true], ['Een reflex wordt eerst door de hersenen goedgekeurd.', false]],
    'Een reflex gaat via het ruggenmerg en is daardoor zo snel.');
  vo3('B.3.1', 'Zet de stappen van een reactie op een geluid in de goede volgorde.', ['prikkel: er klinkt een knal', 'het oor neemt het geluid waar', 'een zenuw stuurt een signaal naar de hersenen', 'de hersenen sturen een signaal naar de spieren', 'je draait je hoofd om'],
    'Prikkel, zintuig, zenuw, hersenen, spier: zo verloopt een gewone reactie.');

  // ===== B.4 Voortplanting en erfelijkheid =====
  n3('B.4.1', 'Wat is het verschil tussen bestuiving en bevruchting bij planten?', 'Bij bestuiving komt stuifmeel op de stempel, bij bevruchting versmelten de kernen.',
    [['Ze betekenen allebei dat zaden worden verspreid.', 'Zaadverspreiding is een latere stap.'],
     ['Bij bevruchting komt stuifmeel op de stempel, bij bestuiving ontstaat het zaad.', 'Het is precies andersom.'],
     ['Bestuiving gebeurt alleen bij dieren, bevruchting bij planten.', 'Bestuiving gaat juist over planten.']],
    'Eerst bestuiving (stuifmeel op de stempel), dan groeit een buis naar het vruchtbeginsel, dan bevruchting.');
  n3('B.4.1', 'Welke manier van voortplanting is ongeslachtelijk?', 'Een aardbeiplant die uitlopers vormt met nieuwe plantjes',
    [['Een appelboom die bloeit en appels met pitten krijgt', 'Daar zijn stuifmeel en een eicel bij nodig.'],
     ['Een kikker die eitjes legt die worden bevrucht', 'Bevruchting is geslachtelijk.'],
     ['Een koe die een kalf krijgt na bevruchting', 'Ook dat is geslachtelijk.']],
    'Bij ongeslachtelijke voortplanting zijn er geen geslachtscellen nodig. De nakomelingen zijn genetisch gelijk aan de ouder.');
  n3('B.4.1', 'Wat is een nadeel van ongeslachtelijke voortplanting?', 'Eén ziekte kan alle gelijke nakomelingen treffen.',
    [['Het kost meer tijd dan geslachtelijke voortplanting.', 'Het gaat juist vaak snel.'],
     ['Er zijn altijd twee ouders nodig.', 'Er is juist maar één ouder nodig.'],
     ['De nakomelingen lijken nooit op de ouder.', 'Ze zijn juist gelijk aan de ouder.']],
    'Variatie helpt een soort om met veranderingen om te gaan. Zonder variatie is een groep kwetsbaarder.');
  n3('B.4.2', 'Waarom hebben windbestoven planten zoals grassen kleine, onopvallende bloemen?', 'Ze hoeven geen insecten te lokken.',
    [['Ze bloeien alleen ’s nachts.', 'Grassen bloeien gewoon overdag.'],
     ['Grote bloemen zouden het stuifmeel tegenhouden.', 'Dat is niet de reden.'],
     ['Insecten eten liever kleine bloemen.', 'Insecten zoeken juist kleurige bloemen met nectar.']],
    'Windbestuivers maken veel licht stuifmeel en hebben vaak veerachtige stempels. Kleur en geur zijn niet nodig.',
    { bron: 'Grassen hebben kleine groene bloemetjes zonder geur. Ze maken heel veel licht stuifmeel.' });
  n3('B.4.2', 'Waarom heeft inwendige bevruchting een voordeel voor dieren op het land?', 'De zaadcellen drogen niet uit.',
    [['Er zijn dan geen zaadcellen meer nodig.', 'Zaadcellen zijn altijd nodig.'],
     ['Er ontstaan dan altijd meer jongen.', 'Vaak juist minder, maar met meer overlevingskans.'],
     ['Dan hoeft het mannetje niet mee te doen.', 'Het mannetje levert nog steeds de zaadcellen.']],
    'Zaadcellen moeten zwemmen. In water kan dat buiten het lichaam, op het land moet het binnen het lichaam.');
  n3('B.4.3', 'Hoeveel chromosomen zitten er in een gewone lichaamscel van een mens?', '46',
    [['23', 'Dat aantal zit in een geslachtscel.'],
     ['92', 'Dat is twee keer te veel.'],
     ['12', 'Dat is veel te weinig.']],
    'Een mens heeft 23 paren chromosomen, dus 46. Geslachtscellen hebben er 23.');
  n3('B.4.3', 'Wat bepaalt of een baby een jongen of een meisje wordt?', 'Of de zaadcel een X- of een Y-chromosoom heeft',
    [['Of de eicel een X- of een Y-chromosoom heeft', 'Een eicel heeft altijd een X-chromosoom.'],
     ['Hoe oud de moeder is bij de bevruchting', 'Dat bepaalt het geslacht niet.'],
     ['Hoeveel chromosomen de vader in totaal heeft', 'Iedere vader heeft er 46.']],
    'XX wordt een meisje, XY een jongen. Omdat de eicel altijd X geeft, beslist de zaadcel.',
    { bron: 'Een eicel heeft altijd een X-chromosoom. Een zaadcel heeft een X- of een Y-chromosoom.' });
  n3('B.4.3', 'Twee ouders met bruine ogen krijgen een kind met blauwe ogen. Hoe kan dat?', 'Beide ouders dragen een verborgen (recessief) gen voor blauw.',
    [['Het kind heeft de oogkleur zelf gekozen.', 'Oogkleur is erfelijk bepaald.'],
     ['Bruin is recessief en blauw dominant.', 'Het is juist andersom.'],
     ['Oogkleur verandert vaak door het eten van wortels.', 'Voeding verandert je oogkleur niet.']],
    'Elke ouder geeft één gen door. Krijgt het kind van beide ouders het gen voor blauw, dan worden de ogen blauw.');
  n3('B.4.3', 'Welke kans past bij deze kruising?', '25% kans op een kind met blauwe ogen',
    [['50% kans op een kind met blauwe ogen', 'Dat geldt als één ouder blauwe ogen heeft.'],
     ['0% kans op een kind met blauwe ogen', 'Beide ouders dragen het gen voor blauw.'],
     ['100% kans op een kind met blauwe ogen', 'Dan zouden beide ouders blauwe ogen hebben.']],
    'Bb × Bb geeft BB, Bb, Bb en bb. Alleen bb geeft blauw: 1 op 4.',
    { bron: 'B = bruin (dominant), b = blauw (recessief). Beide ouders zijn Bb.' });
  twee('B.4.1', 'voortplanting', 'Als je een stek van een plant in de grond zet, is dat ongeslachtelijke voortplanting.', true, 'er zijn geen geslachtscellen bij betrokken; de nieuwe plant is een kopie.',
    'Een zaadje ontstaat na bevruchting.', true, 'eerst komt stuifmeel op de stamper; daarna groeit het vruchtbeginsel uit tot vrucht met zaden.');
  jo3('B.4.2', [['Vissen hebben meestal inwendige bevruchting.', false], ['De meeste zoogdieren krijgen levende jongen.', true], ['Insectenbloemen hebben meestal geen kleur en geen geur.', false]],
    'Bij de meeste vissen bevrucht het mannetje de eitjes in het water: uitwendige bevruchting. De meeste zoogdieren krijgen levende jongen. Insectenbloemen lokken insecten met kleur, geur en nectar.');
  vo3('B.4.1', 'Zet de stappen van bloem tot nieuwe plant in de goede volgorde.', ['bestuiving', 'bevruchting', 'zaad en vrucht ontstaan', 'zaadverspreiding', 'kieming'],
    'Na bestuiving en bevruchting groeien zaad en vrucht. Het zaad wordt verspreid en kiemt.');

  // ===== B.5 Ontwikkeling en evolutie =====
  n3('B.5.1', 'Hoe krijgt een ongeboren baby voedingsstoffen en zuurstof?', 'Via de placenta en de navelstreng uit het bloed van de moeder',
    [['Via de longen, want hij ademt het vruchtwater in', 'Een ongeboren baby krijgt zuurstof niet via de longen.'],
     ['Via de mond, want hij drinkt het eten van de moeder', 'Het eten van de moeder komt niet zo bij de baby.'],
     ['Hij maakt alles zelf vanaf de eerste week', 'Hij is helemaal afhankelijk van de moeder.']],
    'In de placenta liggen de bloedvaten van moeder en kind dicht bij elkaar. Stoffen gaan over zonder dat het bloed zich mengt.');
  n3('B.5.1', 'Wat gebeurt er in de puberteit door hormonen?', 'Het lichaam wordt geslachtsrijp.',
    [['Het lichaam stopt meteen met groeien.', 'In de puberteit is er juist een groeispurt.'],
     ['De hersenen worden kleiner.', 'De hersenen ontwikkelen zich juist verder.'],
     ['Het lichaam maakt geen hormonen meer.', 'Juist hormonen zetten de puberteit in gang.']],
    'Geslachtshormonen zorgen voor de secundaire geslachtskenmerken, zoals beharing en een lagere stem.');
  n3('B.5.2', 'Welke stof uit het zaad gebruikt een kiemend boontje als eerste voedsel?', 'De reservestof in de zaadlobben',
    [['Suiker uit eigen fotosynthese in de bladeren', 'Er zijn nog geen groene bladeren.'],
     ['Mest uit de bodem', 'Mineralen komen later via de wortels.'],
     ['Zuurstof uit het water', 'Zuurstof is nodig, maar geen voedsel.']],
    'Een zaad heeft een voedselvoorraad. Daarop groeit de kiemplant tot hij zelf licht kan gebruiken.',
    { bron: 'Een boon wordt op nat watten gelegd in een donkere kast. Na vijf dagen heeft hij een wortel en een stengeltje, maar nog geen groene blaadjes.' });
  n3('B.5.3', 'Welk dier heeft een volledige gedaanteverwisseling?', 'Een lieveheersbeestje',
    [['Een sprinkhaan', 'Een sprinkhaan heeft geen popstadium.'],
     ['Een libel', 'Een libel heeft geen popstadium.'],
     ['Een kakkerlak', 'Een kakkerlak heeft geen popstadium.']],
    'Volledig: ei, larve, pop, volwassen dier. Onvolledig: ei, nimf, volwassen dier.',
    { bron: 'Uit het eitje van een lieveheersbeestje komt een larve. Die verpopt zich. Uit de pop komt de kever.' });
  n3('B.5.4', 'Waarom krijgen dieren die veel broedzorg geven meestal weinig jongen?', 'Verzorging kost veel energie, maar de jongen overleven vaker.',
    [['Ze kunnen biologisch geen grote nesten krijgen.', 'Het gaat om een afweging, niet om onvermogen.'],
     ['Ze hebben geen roofdieren in hun omgeving.', 'Ook zij hebben vijanden.'],
     ['Weinig jongen betekent altijd minder broedzorg.', 'Het is juist andersom.']],
    'Veel jongen zonder zorg (vissen) of weinig jongen met veel zorg (zoogdieren): beide strategieën werken.');
  n3('B.5.5', 'Wat zegt dit onderzoek over aanleg en omgeving?', 'Aanleg en omgeving bepalen samen de lengte.',
    [['Alleen de aanleg bepaalt hoe lang iemand wordt.', 'Dan zouden de tweelingen even lang blijven.'],
     ['Alleen de omgeving bepaalt de lengte.', 'Dan zouden de tweelingen niet zo veel op elkaar lijken.'],
     ['Lengte is niet erfelijk.', 'De tweelingen lijken juist sterk op elkaar.']],
    'Eeneiige tweelingen hebben dezelfde genen. Kleine verschillen komen dan door de omgeving, zoals voeding.',
    { bron: 'Eeneiige tweelingen die apart opgroeiden, zijn vaak bijna even lang. Wie als kind veel minder te eten kreeg, werd soms een paar centimeter kleiner.' });
  n3('B.5.6', 'Wat laat dit voorbeeld zien over evolutie?', 'Door selectie werd de donkere vorm vaker in een vervuilde omgeving.',
    [['De vlinders veranderden zelf van kleur om zich te verstoppen.', 'Een dier kan zijn kleur niet kiezen; selectie werkt op bestaande variatie.'],
     ['Het roet maakte de vlinders zwart.', 'De kleur is erfelijk, niet door roet.'],
     ['Vogels aten liever donkere vlinders.', 'Vogels zagen juist de lichte vlinders beter.']],
    'Er was al variatie in kleur. De vlinders die minder opvielen, overleefden vaker en kregen meer jongen.',
    { bron: 'In Engeland waren berkenspanners vroeger vooral licht. Na de komst van fabrieken werden boomstammen zwart van roet. Daarna werden donkere berkenspanners steeds vaker gevonden.' });
  n3('B.5.6', 'Welke voorwaarde is nodig voor natuurlijke selectie?', 'Er is erfelijke variatie tussen de dieren van een soort.',
    [['Alle dieren van een soort zijn precies gelijk.', 'Zonder verschillen valt er niets te selecteren.'],
     ['Dieren leren nieuwe eigenschappen en geven die door.', 'Aangeleerde eigenschappen zijn niet erfelijk.'],
     ['Er zijn geen roofdieren of ziektes.', 'Juist zulke factoren selecteren.']],
    'Variatie, overproductie van jongen en verschil in overleving samen zorgen voor natuurlijke selectie.');
  n3('B.5.6', 'Hoe kan isolatie leiden tot een nieuwe soort?', 'Gescheiden groepen veranderen tot ze niet meer samen jongen krijgen.',
    [['Eén dier verhuist naar een eiland en verandert daar direct in een andere soort.', 'Soortvorming duurt veel generaties.'],
     ['Dieren op een eiland worden altijd groter.', 'Dat is geen verklaring voor soortvorming.'],
     ['Door isolatie stoppen dieren met voortplanten.', 'Ze planten zich gewoon voort, maar apart.']],
    'Als groepen gescheiden leven, ontstaan er andere eigenschappen. Na lange tijd zijn ze twee soorten.');
  twee('B.5.6', 'evolutie', 'Een giraf kreeg een lange nek doordat hij zich steeds uitrekte.', false, 'aangeleerde of verworven eigenschappen worden niet erfelijk doorgegeven.',
    'Fossielen geven informatie over organismen die vroeger leefden.', true, 'ze laten zien hoe soorten in de loop van de tijd veranderden.');
  jo3('B.5.3', [['Een kikker begint als kikkervisje met kieuwen.', true], ['Een rups is een volwassen insect.', false], ['Een pop eet heel veel om te groeien.', false]],
    'In het popstadium eet het dier niet. Het lichaam wordt omgebouwd. Een rups is de larve van een vlinder.');
  vo3('B.5.3', 'Zet de levenscyclus van een mug in de goede volgorde.', ['ei', 'larve in het water', 'pop', 'volwassen mug'],
    'Een mug heeft een volledige gedaanteverwisseling.');

  // ===== B.6 Materialen en stoffen =====
  n3('B.6.1', 'Welke stof uit de tabel is het best geschikt voor een elektriciteitsdraad in huis?', 'Koper',
    [['IJzer', 'IJzer geleidt minder goed, roest en is minder buigzaam.'], ['Rubber', 'Rubber geleidt geen stroom; het zit wel als isolatie om de draad.'], ['Glas', 'Glas geleidt geen stroom en breekt als je het buigt.']],
    'Een draad moet stroom goed geleiden, buigzaam zijn en niet roesten. Koper voldoet aan alle drie.',
    { tabel: { kop: ['Stof', 'Geleidt stroom', 'Buigzaam', 'Roest'], rijen: [['koper', 'goed', 'ja', 'nee'], ['ijzer', 'redelijk', 'een beetje', 'ja'], ['rubber', 'nee', 'ja', 'nee'], ['glas', 'nee', 'nee', 'nee']] } });
  n3('B.6.2', 'Waarom is deze keuze voor het materiaal logisch?', 'Glas is doorzichtig en reageert niet met het eten.',
    [['Glas is lichter dan plastic en breekt daardoor minder snel.', 'Glas is juist zwaarder en breekt sneller.'],
     ['Glas geleidt warmte goed, zodat de jam snel afkoelt.', 'Glas geleidt warmte juist slecht.'],
     ['Glas kun je niet opnieuw gebruiken of recyclen.', 'Glas kun je juist goed hergebruiken.']],
    'Bij verpakkingen telt of je de inhoud kunt zien, of het veilig is voor eten en of het goed afsluit.',
    { bron: 'Jam wordt vaak verkocht in een glazen pot met een metalen deksel.' });
  n3('B.6.3', 'Welke faseovergang zie je als ijsbloemen op een koude ruit verschijnen?', 'Rijpen: waterdamp wordt direct ijs.',
    [['Smelten: ijs wordt water.', 'Er ontstaat juist ijs.'],
     ['Verdampen: water wordt waterdamp.', 'Er ontstaat juist iets vasts.'],
     ['Stollen: water wordt ijs.', 'Er was geen vloeibaar water op de ruit.']],
    'Bij rijpen gaat een gas direct over in een vaste stof. Daarbij komt warmte vrij.',
    { bron: 'Op een koude winterochtend zitten er ijsbloemen aan de binnenkant van een raam, terwijl de ruit eerst droog was.' });
  n3('B.6.3', 'Waarom koelt je huid af als zweet verdampt?', 'Verdampen kost warmte, die van je huid komt.',
    [['Zweet is altijd veel kouder dan de lucht om je heen.', 'Zweet heeft ongeveer de temperatuur van je huid.'],
     ['Bij verdampen komt er warmte vrij.', 'Bij verdampen is juist warmte nodig.'],
     ['Het zout in het zweet koelt de huid.', 'Het zout blijft juist achter.']],
    'Verdampen, smelten en sublimeren kosten energie. Condenseren, stollen en rijpen geven energie af.',
    { bron: 'Na het sporten ben je nat van het zweet. Als je in de wind gaat staan, krijg je het koud.' });
  n3('B.6.4', 'Wat verandert er aan de moleculen als water bevriest?', 'Ze bewegen minder en zitten op vaste plaatsen.',
    [['Ze worden zelf kleiner en kouder.', 'De moleculen zelf veranderen niet.'],
     ['Ze bewegen sneller en vliegen uit elkaar.', 'Dat past bij verdampen.'],
     ['Ze veranderen in andere moleculen.', 'IJs bestaat uit dezelfde watermoleculen.']],
    'Bij een faseovergang veranderen alleen de beweging en de afstand van de moleculen, niet de moleculen zelf.',
    { bron: 'Een bakje water wordt in de vriezer gezet. Na een paar uur is het water ijs geworden.' });
  n3('B.6.4', 'Waarom ruik je de parfum na een tijdje door de hele kamer?', 'De moleculen bewegen steeds en verspreiden zich door de lucht.',
    [['De parfum wordt warmer en zet de lucht uit.', 'Het gaat om beweging van moleculen.'],
     ['De lucht trekt de parfum aan als een magneet.', 'Lucht trekt niet aan.'],
     ['De parfum verandert in een andere stof met een sterkere geur.', 'Het blijft dezelfde stof.']],
    'Moleculen in gassen bewegen snel en botsen. Zo mengen ze zich vanzelf met de lucht (diffusie).',
    { bron: 'Iemand opent een flesje parfum in de hoek van de kamer. Na een paar minuten ruik je het aan de andere kant.' });
  n3('B.6.5', 'Welke scheidingsmethode gebruikt deze koffiemachine?', 'Filtreren en extraheren',
    [['Indampen en bezinken', 'Er verdampt geen water om iets achter te laten.'],
     ['Destilleren en indampen', 'Er wordt geen damp opgevangen en afgekoeld.'],
     ['Alleen bezinken', 'Er wordt een filter gebruikt.']],
    'Heet water lost smaakstoffen uit de koffie op (extraheren). Het filter houdt het koffiedik tegen (filtreren).',
    { bron: 'In een koffiezetapparaat loopt heet water door gemalen koffie in een papieren filter. Onder het filter druppelt koffie in de kan.' });
  n3('B.6.5', 'Is gewone lucht een zuivere stof of een mengsel?', 'Een mengsel, vooral van stikstof en zuurstof',
    [['Een zuivere stof, want het is één gas', 'Lucht bestaat uit meerdere gassen.'],
     ['Een zuivere stof, want je ziet er niets in', 'Doorzichtig betekent niet zuiver.'],
     ['Een mengsel van water en zuurstof in gelijke delen', 'Lucht is vooral stikstof en zuurstof; er zit maar weinig waterdamp in.']],
    'Lucht is ongeveer 78% stikstof en 21% zuurstof, plus kleine hoeveelheden andere gassen.');
  twee('B.6.3', 'faseovergangen', 'Bij stollen komt warmte vrij.', true, 'de moleculen gaan minder bewegen en geven energie af.',
    'Water kookt op een hoge berg bij een lagere temperatuur dan aan zee.', true, 'de luchtdruk is daar lager, dus water kookt eerder.');
  jo3('B.6.1', [['IJzer wordt aangetrokken door een magneet.', true], ['Ook aluminium wordt aangetrokken door een magneet.', false], ['Kunststof geleidt stroom meestal goed.', false]],
    'Een magneet trekt ijzer aan, maar geen aluminium. Kunststof is meestal een isolator; daarom zit er plastic om een snoer.');
  vo3('B.6.4', 'Zet deze stoffen in volgorde van weinig naar veel energie van de moleculen.', ['ijs van −10 °C', 'ijs van 0 °C', 'water van 0 °C', 'water van 100 °C', 'waterdamp van 100 °C'],
    'Hoe warmer, hoe meer de moleculen bewegen. Bij smelten en verdampen krijgen de moleculen energie, terwijl de temperatuur gelijk blijft. Water van 0 °C heeft dus meer energie dan ijs van 0 °C.');

  // ===== B.7 Energie en elektriciteit =====
  n3('B.7.1', 'Welke energiebron uit de tabel raakt niet op?', 'Wind',
    [['Aardgas', 'Aardgas is een fossiele brandstof en raakt op.'],
     ['Steenkool', 'Steenkool is een fossiele brandstof en raakt op.'],
     ['Aardolie', 'Aardolie is een fossiele brandstof en raakt op.']],
    'Wind, zon en waterkracht zijn duurzaam: ze raken niet op. Fossiele brandstoffen ontstonden in miljoenen jaren.',
    { tabel: { kop: ['Energiebron', 'Hoe ontstaan', 'Komt CO₂ vrij bij gebruik?'], rijen: [['aardgas', 'resten van oude organismen', 'ja'], ['wind', 'verschillen in luchtdruk', 'nee'], ['steenkool', 'resten van oude bossen', 'ja'], ['aardolie', 'resten van zeeorganismen', 'ja']] } });
  n3('B.7.2', 'Welke energieomzetting vindt plaats in een zonnepaneel?', 'Stralingsenergie wordt elektrische energie.',
    [['Elektrische energie wordt stralingsenergie.', 'Dat gebeurt in een lamp.'],
     ['Warmte wordt bewegingsenergie.', 'Een zonnepaneel beweegt niet.'],
     ['Chemische energie wordt elektrische energie.', 'Dat gebeurt in een batterij.']],
    'Een zonnepaneel zet licht direct om in elektriciteit. Een deel van de energie wordt warmte.');
  n3('B.7.2', 'Hoeveel procent van de energie wordt bij deze lamp nuttig gebruikt?', '10%',
    [['90%', 'Dat is het deel dat warmte wordt.'],
     ['100%', 'Er gaat ook energie naar warmte.'],
     ['60%', 'Kijk naar het deel dat licht wordt.']],
    'Rendement = nuttige energie : totale energie × 100%. 6 J licht van 60 J is 10%.',
    { bron: 'Een gloeilamp krijgt elke seconde 60 J elektrische energie. Daarvan wordt 6 J licht en 54 J warmte.' });
  n3('B.7.3', 'Waarom kan de warmte van de zon de aarde alleen door straling bereiken?', 'Tussen zon en aarde is geen stof, en alleen straling heeft geen stof nodig.',
    [['Geleiding gaat te langzaam over zo’n grote afstand.', 'Het gaat niet om snelheid: geleiding heeft een stof nodig, en in de ruimte is die er niet.'], ['Stroming werkt alleen in water en niet in lucht.', 'Stroming werkt ook in lucht, maar in de ruimte is er geen lucht.'], ['Straling is de enige vorm van warmte die je kunt voelen.', 'Je voelt ook warmte door geleiding, bijvoorbeeld van een hete pan.']],
    'Straling heeft geen stof nodig. Daarom bereikt de warmte van de zon ons door de lege ruimte.');
  n3('B.7.3', 'Welke manier van warmtetransport zorgt dat de hele kamer warm wordt van een radiator?', 'Stroming: warme lucht stijgt op en koude lucht zakt.',
    [['Geleiding: de muren geven de warmte direct door.', 'Lucht geleidt slecht; de muur verwarmt de kamer nauwelijks.'],
     ['Straling: alleen de lucht vlak bij de radiator wordt warm.', 'Dan zou de rest van de kamer koud blijven.'],
     ['Isolatie: de ramen houden de warmte binnen.', 'Isolatie is geen manier van transport.']],
    'De lucht bij de radiator wordt warm, stijgt op en duwt koude lucht naar beneden. Zo ontstaat een luchtstroom.');
  n3('B.7.3', 'Welk materiaal isoleert volgens deze metingen het best?', 'Wol',
    [['Aluminiumfolie', 'Bij folie daalde de temperatuur bijna net zo veel als zonder iets.'],
     ['Krantenpapier', 'Krant isoleert beter dan folie, maar minder goed dan wol.'],
     ['Ze isoleren allemaal even goed', 'De temperaturen verschillen duidelijk.']],
    'Hoe minder de temperatuur daalt, hoe beter het materiaal isoleert. Wol houdt veel lucht vast.',
    { tabel: { kop: ['Beker gewikkeld in', 'Temperatuur na 20 minuten (begin 80 °C)'], rijen: [['niets', '52 °C'], ['aluminiumfolie', '55 °C'], ['krantenpapier', '61 °C'], ['wol', '68 °C']] } });
  n3('B.7.4', 'Hoeveel kost het om deze föhn een maand lang te gebruiken?', '€ 1,80',
    [['€ 18,00', 'Je bent een komma verkeerd: 6 kWh × € 0,30 is € 1,80.'],
     ['€ 0,60', 'Dan reken je maar 2 kWh.'],
     ['€ 0,18', 'Je hebt de kWh-prijs door 10 gedeeld.']],
    '2000 W = 2 kW. 2 kW × 0,1 h = 0,2 kWh per dag. 30 dagen: 6 kWh. 6 × € 0,30 = € 1,80.',
    { bron: 'Een föhn van 2000 W staat elke dag 6 minuten aan. Een kWh kost € 0,30. Een maand telt 30 dagen.' });
  n3('B.7.4', 'Waarom springt de groep in de meterkast eruit?', 'Er gaat te veel stroom door de leiding.',
    [['De spanning van het stopcontact is te laag.', 'De spanning blijft gelijk.'],
     ['Er is te weinig stroom nodig voor de apparaten.', 'Het is juist te veel.'],
     ['De apparaten zijn niet geaard.', 'Dat is een ander gevaar; dan werkt de aardlekschakelaar.']],
    'Veel vermogen tegelijk betekent veel stroom. De zekering of installatieautomaat voorkomt dat de draden te heet worden.',
    { bron: 'In de keuken staan tegelijk een waterkoker, een magnetron en een oven aan op dezelfde groep. Dan valt de stroom uit.' });
  n3('B.7.5', 'Waarom springt er soms een vonkje over als je na het lopen over vloerbedekking een deurklink aanraakt?', 'Je lichaam is statisch geladen en ontlaadt via de klink.',
    [['De deurklink staat onder spanning van het stopcontact.', 'De klink zit niet aan het stroomnet.'],
     ['Je schoenen geven stroom af uit een batterij.', 'Er zit geen batterij in je schoenen.'],
     ['Het metaal is erg koud en dat geeft een schok.', 'Kou geeft geen vonk.']],
    'Door wrijving verplaatsen elektronen. Bij aanraking van metaal stromen ze snel weg: een vonkje.');
  n3('B.7.6', 'Hoe groot is de stroomsterkte door lampje 2?', '0,3 A',
    [['0,6 A', 'Dat is de stroom in de hoofdleiding.'],
     ['0,9 A', 'Je hebt de stromen opgeteld.'],
     ['0,2 A', 'Je hebt de stroom verkeerd gedeeld.']],
    'In een parallelschakeling verdeelt de stroom zich. 0,6 A − 0,3 A = 0,3 A.',
    { bron: 'Twee lampjes staan parallel. In de hoofdleiding meet je 0,6 A. Door lampje 1 loopt 0,3 A.' });
  n3('B.7.6', 'Hoe sluit je een spanningsmeter aan om de spanning over een lampje te meten?', 'Parallel aan het lampje',
    [['In serie met het lampje', 'Zo sluit je een stroommeter aan.'],
     ['Alleen aan de min-pool van de batterij', 'Je meet spanning tussen twee punten.'],
     ['Los van de schakeling', 'Dan meet je niets.']],
    'Een spanningsmeter meet het verschil tussen twee punten, dus over het lampje heen.');
  n3('B.7.7', 'Wat gebeurt er als je de stroom door een elektromagneet uitzet?', 'Hij is bijna niet meer magnetisch.',
    [['Hij wordt een sterkere magneet.', 'Zonder stroom verdwijnt het magneetveld.'],
     ['Hij blijft altijd even sterk magnetisch.', 'Dat geldt voor een permanente magneet.'],
     ['Hij wordt heet en smelt.', 'Zonder stroom wordt hij juist niet warm.']],
    'Een elektromagneet werkt alleen als er stroom loopt. Daarom gebruik je hem bijvoorbeeld in een sloperij om auto’s op te tillen en los te laten.');
  n3('B.7.8', 'Welk onderdeel van dit systeem is de sensor?', 'De bewegingsmelder',
    [['De lamp', 'De lamp is wat er wordt aangestuurd.'],
     ['De schakelaar in de meterkast', 'Die meet niets.'],
     ['De stroomdraad', 'De draad voert stroom, maar meet niets.']],
    'Een sensor meet iets (beweging). De regelaar beslist, de actuator voert uit (de lamp).',
    { bron: 'Een buitenlamp gaat aan als iemand voor de deur loopt. Na twee minuten zonder beweging gaat hij weer uit.' });
  twee('B.7.6', 'stroomkringen', 'In een serieschakeling blijven de andere lampjes branden als er één kapotgaat.', false, 'de kring is dan onderbroken, dus alle lampjes gaan uit.',
    'In huis staan de stopcontacten in serie geschakeld.', false, 'ze staan parallel, zodat elk apparaat los kan werken.');
  jo3('B.7.2', [['Bij een omzetting gaat altijd een deel van de energie helemaal verloren.', false], ['Een fietsdynamo zet bewegingsenergie om in elektrische energie.', true], ['Een batterij bevat bewegingsenergie.', false]],
    'Energie gaat niet verloren, maar wordt omgezet; vaak deels in warmte. Een fietsdynamo zet bewegingsenergie om in elektrische energie. Een batterij bevat chemische energie.');
  vo3('B.7.2', 'Zet de energieomzettingen in een kolencentrale in de goede volgorde.', ['chemische energie in steenkool', 'warmte bij verbranding', 'bewegingsenergie van stoom en turbine', 'elektrische energie uit de generator'],
    'De kolen verbranden, water wordt stoom, de stoom laat een turbine draaien en de generator maakt stroom.');

  // ===== B.8 Licht en geluid =====
  n3('B.8.1', 'Waarom ontstaat er een halfschaduw bij een grote lamp?', 'Een deel van de lamp wordt afgeschermd.',
    [['Licht buigt om het voorwerp heen.', 'Licht gaat rechtdoor.'],
     ['De lamp geeft maar de helft van het licht.', 'Het gaat om afscherming, niet om minder licht.'],
     ['Het voorwerp is half doorzichtig.', 'Ook een ondoorzichtig voorwerp geeft halfschaduw.']],
    'Bij een grote lichtbron is er een kern waar geen licht komt (kernschaduw) en een rand waar een deel komt (halfschaduw).');
  n3('B.8.1', 'Hoe verandert de schaduw van de paal in de loop van de ochtend?', 'Hij wordt korter, omdat de zon hoger komt.',
    [['Hij wordt langer, omdat de zon hoger komt.', 'Een hogere zon geeft een kortere schaduw.'],
     ['Hij blijft even lang, maar draait.', 'Hij draait, maar wordt ook korter.'],
     ['Hij verdwijnt helemaal om 10 uur.', 'In Nederland heeft een paal altijd een schaduw als de zon schijnt.']],
    'Hoe hoger de lichtbron, hoe korter de schaduw. Rond het middaguur is de schaduw het kortst.',
    { tabel: { kop: ['Tijd', 'Lengte schaduw van de paal'], rijen: [['8.00 uur', '4,2 m'], ['10.00 uur', '2,1 m'], ['12.00 uur', '1,4 m']] } });
  n3('B.8.2', 'Hoe lang moet een spiegel minstens zijn om jezelf helemaal te zien?', 'Half zo lang als jijzelf',
    [['Even lang als jijzelf', 'Een spiegel van halve lengte is al genoeg.'],
     ['Twee keer zo lang als jijzelf', 'Dat is veel meer dan nodig.'],
     ['Dat verschilt per afstand tot de spiegel', 'De afstand maakt hiervoor niet uit.']],
    'Door de hoek van inval en terugkaatsing heb je maar een spiegel van de helft van je lengte nodig, op de goede hoogte.');
  n3('B.8.3', 'Welke kleur heeft een wit T-shirt onder alleen blauw licht?', 'Blauw',
    [['Wit', 'Er is geen ander licht om te weerkaatsen.'],
     ['Zwart', 'Wit weerkaatst blauw licht gewoon.'],
     ['Geel', 'Geel ontstaat uit rood en groen licht.']],
    'Een wit voorwerp weerkaatst alle kleuren die erop vallen. Valt er alleen blauw op, dan zie je blauw.');
  n3('B.8.3', 'Waarom wordt een zwart autodak in de zon warmer dan een wit dak?', 'Zwart neemt het licht op, wit kaatst het terug.',
    [['Zwart kaatst meer licht terug dan wit.', 'Het is precies andersom.'],
     ['Zwarte verf is van ander metaal gemaakt.', 'De kleur maakt het verschil, niet het metaal.'],
     ['Wit laat het licht door het dak heen tot in de auto gaan.', 'Een dak laat geen licht door.']],
    'Opgenomen licht wordt warmte. Daarom draag je in de zomer liever lichte kleren.');
  n3('B.8.4', 'Welke kleur van het zonlicht wordt in een prisma het sterkst gebroken?', 'Violet',
    [['Rood', 'Rood licht wordt juist het minst gebroken.'],
     ['Geel', 'Geel zit in het midden van het spectrum.'],
     ['Alle kleuren evenveel', 'Dan zou er geen regenboog van kleuren ontstaan.']],
    'Elke kleur breekt een beetje anders. Violet breekt het sterkst en rood het minst, zo waaiert wit licht uit.',
    { bron: 'Een straal zonlicht valt op een glazen prisma. Aan de andere kant zie je een band van kleuren, van rood tot violet.' });
  n3('B.8.5', 'Wat gebeurt er met het beeld als je het voorwerp dichter bij de bolle lens zet, maar nog buiten het brandpunt?', 'Het beeld wordt groter en komt verder van de lens.',
    [['Het beeld wordt kleiner en komt dichter bij de lens.', 'Het is precies andersom.'],
     ['Het beeld verdwijnt meteen.', 'Het verdwijnt pas als het voorwerp in het brandpunt staat.'],
     ['Het beeld wordt rechtop.', 'Buiten het brandpunt blijft het beeld omgekeerd.']],
    'Hoe dichter het voorwerp bij het brandpunt, hoe groter en verder weg het omgekeerde beeld.');
  n3('B.8.6', 'Hoe ver weg sloeg de bliksem in?', 'Ongeveer 1,7 km',
    [['Ongeveer 5 km', 'Dat zou een vuistregel met 1 km per seconde zijn; geluid gaat langzamer.'],
     ['Ongeveer 340 m', 'Dat is de afstand in één seconde.'],
     ['Ongeveer 17 km', 'Je bent een factor tien verkeerd.']],
    'Geluid gaat ongeveer 340 m per seconde. 5 × 340 = 1700 m. Het licht zie je vrijwel meteen.',
    { bron: 'Je ziet een bliksemflits. Vijf seconden later hoor je de donder. Geluid gaat door lucht met ongeveer 340 m per seconde.' });
  n3('B.8.6', 'Welke uitspraak past bij deze metingen?', 'Hoe korter de snaar, hoe hoger de toon.',
    [['Hoe korter de snaar, hoe lager de toon.', 'De trillingen per seconde nemen juist toe.'],
     ['De lengte heeft geen invloed op de toon.', 'De frequentie verandert duidelijk.'],
     ['Hoe korter de snaar, hoe harder het geluid.', 'De tabel zegt iets over toonhoogte, niet over volume.']],
    'Meer trillingen per seconde (een hogere frequentie) is een hogere toon.',
    { tabel: { kop: ['Lengte snaar', 'Trillingen per seconde'], rijen: [['60 cm', '220'], ['45 cm', '293'], ['30 cm', '440']] } });
  twee('B.8.6', 'geluid', 'Geluid kan zich niet verplaatsen in een vacuüm.', true, 'er zijn geen deeltjes die de trilling doorgeven.',
    'Geluid gaat door staal sneller dan door lucht.', true, 'in een vaste stof zitten de deeltjes dicht op elkaar en geven ze de trilling snel door.');
  jo3('B.8.1', [['De maan is een lichtbron.', false], ['Licht gaat in een rechte lijn.', true], ['Een schaduw ontstaat achter een ondoorzichtig voorwerp.', true]],
    'De maan geeft zelf geen licht; hij weerkaatst het licht van de zon.');

  // ===== B.9 Krachten en constructies =====
  n3('B.9.1', 'Waarom heeft een punaise een scherpe punt en een brede kop?', 'De punt geeft veel druk op het hout, de kop weinig druk op je duim.',
    [['De brede kop maakt de punaise zwaarder.', 'Het gewicht is niet het punt.'],
     ['Een scherpe punt geeft minder druk.', 'Een klein oppervlak geeft juist veel druk.'],
     ['De kop zorgt dat de punaise niet roest.', 'Roest heeft niets met de vorm te maken.']],
    'Druk = kracht : oppervlak. Dezelfde kracht op een klein oppervlak geeft een grote druk.');
  n3('B.9.1', 'Hoe groot is de druk van de olifant op de grond?', '75 000 Pa',
    [['7 500 Pa', 'Je hebt een nul te weinig.'],
     ['300 000 Pa', 'Je rekent met het oppervlak van één poot.'],
     ['30 000 Pa', 'Je hebt de kracht door 2 gedeeld in plaats van door 0,4.']],
    'Totaal oppervlak 4 × 0,1 = 0,4 m². Druk = 30 000 : 0,4 = 75 000 Pa.',
    { bron: 'Een olifant drukt met een kracht van 30 000 N op de grond. Hij staat op vier poten van elk 0,1 m².' });
  n3('B.9.2', 'Hoe groot is de kracht van de kabel op de lift?', 'Even groot als de zwaartekracht op de lift',
    [['Groter dan de zwaartekracht, anders gaat de lift niet omhoog', 'Bij een constante snelheid is geen extra kracht nodig.'],
     ['Kleiner dan de zwaartekracht, omdat de lift al beweegt', 'Dan zou de lift afremmen.'],
     ['Nul, want de lift beweegt vanzelf door', 'Zonder kabelkracht valt de lift naar beneden.']],
    'Constante snelheid betekent evenwicht: de resulterende kracht is nul.',
    { bron: 'Een lift met mensen erin gaat met een constante snelheid van 1 m/s omhoog.' });
  n3('B.9.3', 'Waarom glijdt je fiets weg in een bocht op een ijsplek?', 'Er is te weinig wrijving om de kracht naar het midden van de bocht te leveren.',
    [['IJs trekt de banden naar buiten.', 'IJs trekt niet; er ontbreekt wrijving.'],
     ['Je fiets wordt zwaarder op ijs.', 'Het gewicht blijft gelijk.'],
     ['In een bocht is geen kracht nodig.', 'Voor een bocht is juist een kracht nodig.']],
    'Om van richting te veranderen is een kracht nodig. Bij fietsen komt die van de wrijving tussen band en weg.');
  n3('B.9.4', 'Wat gebeurt er met dit ei?', 'Het ei zinkt in kraanwater en drijft in heel zout water.',
    [['Het ei drijft in beide bekers.', 'In kraanwater is het ei zwaarder dan het water dat het verplaatst.'],
     ['Het ei zinkt in beide bekers.', 'Zout water heeft een grotere dichtheid.'],
     ['Het ei drijft in kraanwater en zinkt in zout water.', 'Het is precies andersom.']],
    'Een ei heeft een dichtheid van ongeveer 1,03 g/cm³. Kraanwater is 1,00 g/cm³, heel zout water ongeveer 1,10 g/cm³.',
    { ctx: 'Een ei gaat eerst in een beker kraanwater en daarna in een beker heel zout water.', tabel: { kop: ['Stof', 'Dichtheid'], rijen: [['ei', 'ongeveer 1,03 g/cm³'], ['kraanwater', '1,00 g/cm³'], ['heel zout water', 'ongeveer 1,10 g/cm³']] } });
  n3('B.9.5', 'Hoeveel kracht heb je nodig om de last op te tillen met deze hefboom?', '100 N',
    [['400 N', 'Dat is de last zelf; de hefboom maakt het lichter.'],
     ['200 N', 'Dan zou de krachtarm maar twee keer zo lang zijn.'],
     ['50 N', 'Dan zou de krachtarm acht keer zo lang zijn.']],
    'Kracht × arm = last × arm. Kracht × 2 m = 400 N × 0,5 m. Kracht = 200 : 2 = 100 N.',
    { bron: 'Met een koevoet til je een steen van 400 N op. De steen zit 0,5 m van het draaipunt. Jij duwt 2 m van het draaipunt.' });
  n3('B.9.5', 'Wat is het voordeel van een losse katrol bij het optillen van een emmer?', 'Je hebt maar de helft van de kracht nodig.',
    [['Je hoeft het touw minder ver te trekken.', 'Je moet het touw juist twee keer zo ver trekken.'],
     ['De emmer wordt lichter.', 'Het gewicht van de emmer verandert niet.'],
     ['Je kunt de emmer sneller optillen.', 'Het gaat juist langzamer.']],
    'Bij een losse katrol rust de last op twee touwdelen. De kracht halveert, de afstand verdubbelt.');
  n3('B.9.6', 'Waarom staat een bureaulamp met een brede, zware voet stabieler?', 'Het zwaartepunt ligt laag en boven een groot steunvlak.',
    [['Een zware voet maakt de lamp lichter bovenin.', 'Het gewicht bovenin verandert niet.'],
     ['Een brede voet trekt de lamp naar de tafel toe.', 'Een voet trekt niet; hij steunt.'],
     ['Hoe hoger het zwaartepunt, hoe stabieler het voorwerp.', 'Het is juist andersom.']],
    'Een voorwerp valt om als het zwaartepunt buiten het steunvlak komt. Laag en breed is stabiel.');
  n3('B.9.7', 'Welke verbinding past bij een tentstok die je makkelijk uit elkaar moet kunnen halen?', 'Een insteekverbinding',
    [['Een lasverbinding', 'Die kun je niet meer losmaken.'],
     ['Een lijmverbinding', 'Lijm kun je niet makkelijk losmaken.'],
     ['Een klinknagelverbinding', 'Ook die is blijvend.']],
    'Kies een losneembare verbinding als iets vaak uit elkaar moet. Lassen, lijmen en klinken zijn blijvend.');
  twee('B.9.4', 'drijven', 'Een voorwerp drijft als de opwaartse kracht kleiner is dan het gewicht.', false, 'dan zinkt het; bij drijven zijn de opwaartse kracht en het gewicht even groot.',
    'Een zwaar voorwerp zinkt altijd.', false, 'een groot, hol schip is zwaar en drijft toch.');
  jo3('B.9.2', [['Een boek dat stil op tafel ligt, heeft geen krachten op zich.', false], ['Als de krachten op een auto in evenwicht zijn, kan hij met constante snelheid rijden.', true], ['Wrijving werkt het langs elkaar glijden van twee oppervlakken tegen.', true]],
    'Op een stilliggend boek werken zwaartekracht en de kracht van de tafel. Ze heffen elkaar op. Wrijving remt het glijden van twee oppervlakken langs elkaar af.');

  // ===== B.10 Weer, aarde en heelal =====
  n3('B.10.1', 'Welke voorspelling past bij deze metingen?', 'Er komt waarschijnlijk regen of onweer.',
    [['Het blijft zonnig en droog.', 'Een snel dalende luchtdruk wijst op een lagedrukgebied.'],
     ['Het gaat vriezen.', 'De temperatuur blijft rond de 20 °C.'],
     ['Er komt dichte mist.', 'Mist hoort meer bij een windstil hogedrukgebied.']],
    'Een dalende barometer betekent meestal dat er een lagedrukgebied aankomt, met wolken en neerslag.',
    { tabel: { kop: ['Tijd', 'Luchtdruk', 'Temperatuur'], rijen: [['9.00 uur', '1018 hPa', '19 °C'], ['12.00 uur', '1010 hPa', '21 °C'], ['15.00 uur', '1002 hPa', '20 °C']] } });
  n3('B.10.1', 'Waarom zijn de dagen in juni langer dan in december?', 'De aardas staat scheef, waardoor het noordelijk halfrond in juni naar de zon gekeerd is.',
    [['In juni staat de aarde dichter bij de zon dan in december.', 'In januari staat de aarde juist het dichtst bij de zon.'],
     ['De zon schijnt in juni feller en langer door warmere lucht.', 'De lengte van de dag komt door de stand van de aardas.'],
     ['De aarde draait in juni langzamer om haar as.', 'Een dag blijft 24 uur.']],
    'Door de scheve aardas krijgt het noordelijk halfrond in de zomer meer uren zon en valt het licht steiler.');
  n3('B.10.2', 'Waarom heeft Mercurius een veel kortere omlooptijd dan de aarde?', 'Mercurius staat dichter bij de zon en heeft een kortere baan.',
    [['Mercurius is groter dan de aarde.', 'Mercurius is juist kleiner.'],
     ['Mercurius draait de andere kant op.', 'Alle planeten draaien dezelfde kant op.'],
     ['Mercurius heeft geen zwaartekracht.', 'Elke planeet heeft zwaartekracht.']],
    'Hoe dichter bij de zon, hoe korter de baan en hoe sneller de planeet gaat.',
    { tabel: { kop: ['Planeet', 'Afstand tot de zon', 'Omlooptijd'], rijen: [['Mercurius', '58 miljoen km', '88 dagen'], ['Aarde', '150 miljoen km', '365 dagen'], ['Mars', '228 miljoen km', '687 dagen']] } });
  n3('B.10.2', 'Waarom is de zon een ster en Venus niet, terwijl Venus ’s avonds heel fel aan de hemel staat?', 'De zon maakt zelf licht; Venus weerkaatst alleen zonlicht.',
    [['Venus is te klein om een ster te zijn, maar geeft wel zelf licht.', 'Venus geeft geen eigen licht; ze weerkaatst het licht van de zon.'], ['De zon staat het dichtst bij de aarde, daarom heet zij een ster.', 'Afstand bepaalt niet of iets een ster is.'], ['Venus draait om de aarde en de zon niet.', 'Venus draait om de zon, net als de aarde.']],
    'Een ster maakt zelf licht en warmte door kernfusie. Planeten zoals Venus en manen weerkaatsen alleen het licht van de zon.');
  n3('B.10.3', 'Wat veroorzaakt eb en vloed?', 'De aantrekkingskracht van de maan op het water',
    [['De draaiing van de aarde, die het water heen en weer zwiept', 'Door de draaiing van de aarde komt de vloed steeds bij een andere kust, maar de oorzaak is de maan.'], ['De wind die het water naar de kust blaast', 'Wind kan het water extra opstuwen, maar eb en vloed zijn er ook als het windstil is.'], ['De zon, die veel harder aan het water trekt dan de maan', 'De zon speelt mee (springtij), maar de maan heeft het grootste effect, omdat ze veel dichterbij staat.']],
    'De maan trekt aan het water van de aarde. Daardoor stijgt en daalt het water ongeveer twee keer per dag.');
  n3('B.10.3', 'Bij welke stand van zon, aarde en maan is er een zonsverduistering?', 'De maan staat tussen de zon en de aarde.',
    [['De aarde staat tussen de zon en de maan.', 'Dat geeft een maansverduistering.'],
     ['De zon staat tussen de aarde en de maan.', 'Dat kan niet bij een verduistering.'],
     ['Zon, aarde en maan staan in een rechte hoek.', 'Dan is er halve maan.']],
    'Bij een zonsverduistering valt de schaduw van de maan op de aarde. Dat kan alleen bij nieuwe maan.');
  twee('B.10.3', 'de maan', 'De maan draait in ongeveer een maand om de aarde.', true, 'daarom wisselen de schijngestalten in ongeveer 29,5 dagen.',
    'De maan geeft zelf licht.', false, 'de maan weerkaatst het licht van de zon.');
  jo3('B.10.1', [['Een barometer meet de luchtdruk.', true], ['Een regenmeter meet de neerslag in millimeters.', true], ['Een windvaan wijst met de punt naar de kant waar de wind naartoe waait.', false]],
    'Een windvaan wijst met de punt naar de kant waar de wind vandaan komt: bij een westenwind wijst hij naar het westen.');
  vo3('B.10.2', 'Zet deze planeten op volgorde van afstand tot de zon, dichtbij eerst.', ['Mercurius', 'Venus', 'Aarde', 'Mars', 'Jupiter'],
    'De vier binnenste planeten zijn rotsplaneten. Jupiter is de eerste gasreus.');

  // ===== Andere vraagvormen op niveau 1 en 2 (bij oefenen nooit drie meerkeuzevragen achter elkaar) =====
  const joN = (ld, niv, stellingen, uitleg, extra) => V.push(Object.assign({ soort: 'jo', ld, niv, v: JO, stellingen, uitleg }, extra || {}));
  const voN = (ld, niv, v, items, uitleg, extra) => V.push(Object.assign({ soort: 'volgorde', ld, niv, v, items, uitleg }, extra || {}));
  joN('A.1.1', 'b', [['Een experiment doe je om een oorzaak te testen.', true], ['Bij een waarnemingsonderzoek verander je zelf iets.', false], ['Een onderzoek begint met een onderzoeksvraag.', true]],
    'Bij waarnemen kijk je alleen; bij een experiment verander je iets.');
  joN('A.2.1', 'b', [['Een prototype is een eerste proefmodel.', true], ['Na het testen ben je altijd klaar.', false], ['Een ontwerp begint met een probleem of wens.', true]],
    'Na het testen verbeter je het ontwerp vaak nog.');
  joN('A.2.2', 't', [['Een kinderstoel moet stabiel zijn, dus een brede voet is handig.', true], ['Een kinderstoel met scherpe randen voldoet aan dit programma van eisen.', false], ['De eisen bepalen mee welk materiaal je kiest.', true]],
    'Een stoel met scherpe randen voldoet niet: in het programma van eisen staat geen scherpe randen. Een brede voet maakt de stoel stabiel. De eisen bepalen mee welk materiaal je kiest.',
    { bron: 'Programma van eisen voor een kinderstoel: mag niet omvallen, makkelijk schoon te maken, geen scherpe randen.' });
  joN('A.3.1', 'b', [['Een thermometer meet temperatuur.', true], ['Met een maatbeker meet je de massa.', false], ['Een liniaal meet lengte.', true]],
    'Met een maatbeker meet je het volume. Massa meet je met een weegschaal.');
  voN('A.3.1', 'b', 'Zet deze massa’s van licht naar zwaar.', ['500 mg', '5 g', '500 g', '5 kg'],
    '1 g = 1000 mg en 1 kg = 1000 g.');
  joN('A.3.3', 't', [['Op dag 3 was de plant 6 cm.', true], ['De plant groeide elke dag precies evenveel.', false], ['Tussen dag 1 en dag 5 groeide de plant 8 cm.', true]],
    'Lees de waarden af en reken het verschil uit: 10 − 2 = 8 cm.',
    { tabel: { kop: ['Dag', 'Lengte plant'], rijen: [['1', '2 cm'], ['3', '6 cm'], ['5', '10 cm'], ['7', '11 cm']] } });
  joN('A.3.2', 't', [['Met een figuurzaag kun je bochten in hout zagen.', true], ['Een schroef draai je vast met een hamer.', false], ['Voor een eerste prototype is karton vaak handig.', true]],
    'Een schroef draai je vast met een schroevendraaier.',
    { bron: 'In de techniekhoek liggen een figuurzaag, een hamer, een schroevendraaier, karton en plakband.' });
  joN('B.1.1', 'b', [['Alle levende wezens zijn opgebouwd uit cellen.', true], ['Een dierlijke cel heeft een stevige celwand.', false], ['Een cel heeft geen celmembraan als er een celwand omheen zit.', false]],
    'Alle levende wezens zijn opgebouwd uit cellen. Elke cel heeft een celmembraan. Plantencellen, schimmels en bacteriën hebben daaromheen ook een celwand; dierlijke cellen niet.');
  joN('B.1.3', 't', [['Een vleermuis is een zoogdier.', true], ['Een spin is een insect.', false], ['Een kikker is een amfibie.', true]],
    'Een spin heeft acht poten en is een spinachtige.',
    { bron: 'Kenmerken: zoogdieren hebben haren en zogen hun jongen. Insecten hebben zes poten. Amfibieën leven als larve in het water.' });
  joN('B.1.4', 't', [['In een voedselketen begint de pijl meestal bij een plant of een andere producent.', true], ['Reducenten breken dode resten af.', true], ['Een uil is een producent.', false]],
    'Producenten zijn groene planten en algen. Een uil is een consument (roofdier).');
  joN('B.2.2', 't', [['Het hart pompt het bloed rond.', true], ['In de longen gaat koolstofdioxide het bloed in.', false], ['Slagaders vervoeren het bloed van het lichaam terug naar het hart.', false]],
    'Het hart pompt het bloed rond. In de longen gaat zuurstof het bloed in en koolstofdioxide eruit. Slagaders vervoeren het bloed van het hart af; aders brengen het terug.');
  joN('B.3.1', 'b', [['Je ogen en oren zijn zintuigen.', true], ['Een reflex is een snelle reactie zonder nadenken.', true], ['Hormonen werken sneller dan zenuwen.', false]],
    'Zenuwen werken in een fractie van een seconde; hormonen werken trager.');
  joN('B.3.2', 't', [['Een egel houdt een winterslaap.', true], ['Zwaluwen trekken in de herfst naar het noorden.', false], ['Een spin moet leren een web te maken.', false]],
    'Een web maken is aangeboren gedrag. Zwaluwen trekken in de herfst naar Afrika, dus naar het zuiden.',
    { bron: 'In de herfst verdwijnen zwaluwen uit Nederland. Egels zoeken een hoop bladeren op en worden pas in het voorjaar weer actief.' });
  joN('B.3.3', 't', [['Een cactus heeft stekels om water te sparen.', true], ['Een ijsbeer heeft een dikke vetlaag tegen de kou.', true], ['Een fennek heeft kleine oren om warm te blijven.', false]],
    'Een fennek leeft in de woestijn en heeft juist grote oren om warmte af te geven.');
  joN('B.4.1', 'b', [['Een bloem heeft stuifmeel nodig om zaad te maken.', true], ['Bij mensen groeit een baby in de baarmoeder.', true], ['Alle planten maken zaden.', false]],
    'Varens en mossen planten zich voort met sporen.');
  joN('B.4.2', 't', [['Kikkers hebben uitwendige bevruchting.', true], ['Insectenbloemen hebben vaak kleurige bloembladeren.', true], ['Grassen worden vooral door bijen bestoven.', false]],
    'Grassen worden door de wind bestoven.');
  joN('B.4.3', 't', [['Een lichaamscel van een mens heeft 46 chromosomen.', true], ['Een eicel heeft 46 chromosomen.', false], ['Erfelijke eigenschappen liggen vast in het bloed.', false]],
    'Een lichaamscel heeft 46 chromosomen, een eicel of zaadcel de helft: 23. Bij de bevruchting komen ze samen. Erfelijke eigenschappen liggen vast in het DNA.',
    { bron: 'Bij de bevruchting versmelt een zaadcel met een eicel. Daaruit groeit een nieuw mens met 46 chromosomen in elke lichaamscel.' });
  joN('B.6.1', 't', [['Koper is een isolator.', false], ['Rubber is een goede geleider.', false], ['IJzer wordt aangetrokken door een magneet.', true]],
    'Rubber is een isolator. Koper geleidt juist goed; daarom zit het in snoeren.',
    { tabel: { kop: ['Materiaal', 'Geleidt stroom', 'Magnetisch'], rijen: [['koper', 'ja', 'nee'], ['rubber', 'nee', 'nee'], ['ijzer', 'ja', 'ja']] } });
  voN('B.6.5', 't', 'Zet de stappen in de goede volgorde om uit een mengsel van zand, zout en water weer droog zout te krijgen.', ['roeren tot het zout is opgelost', 'filtreren: het zand blijft in het filter, het zoute water loopt in het schaaltje', 'indampen: het water verdampt en het zout blijft over'],
    'Eerst scheid je het zand af door te filtreren. Daarna haal je het zout uit het water door in te dampen.',
    { bron: 'Op tafel staan een beker met zand, zout en water, een trechter met filtreerpapier, een schaaltje en een brander.' });
  joN('B.7.1', 't', [['Zonne-energie is een duurzame energiebron.', true], ['Aardgas raakt nooit op.', false], ['Biomassa is energie uit planten of plantenresten.', true]],
    'Aardgas is een fossiele brandstof en raakt op.');
  joN('B.7.6', 't', [['In een serieschakeling gaan alle lampjes uit als er één kapotgaat.', true], ['Een stroomkring moet gesloten zijn om te werken.', true], ['Een schakelaar die open staat, laat stroom door.', false]],
    'Een open schakelaar onderbreekt de kring.',
    { bron: 'Een leerling bouwt een kring met een batterij, een schakelaar en drie lampjes achter elkaar. Ze draait één lampje los.' });
  joN('B.8.1', 't', [['Licht gaat in een rechte lijn.', true], ['Hoe verder een voorwerp van de lamp af staat, hoe groter de schaduw.', false], ['De maan is een lichtbron.', false]],
    'Licht gaat in een rechte lijn. Hoe dichter een voorwerp bij de lamp, hoe groter de schaduw. De zon geeft zelf licht; de maan weerkaatst het licht van de zon.',
    { bron: 'Een kind houdt een pop tussen een zaklamp en de muur. Ze schuift de pop steeds dichter naar de lamp toe.' });
  joN('B.8.6', 't', [['Geluid ontstaat door trillingen.', true], ['Bij een hogere toon trilt iets sneller.', true], ['Geluid gaat sneller dan licht.', false]],
    'Licht gaat veel sneller dan geluid. Daarom zie je de bliksem eerder dan je de donder hoort.');
  voN('B.8.6', 'v', 'Zet deze stoffen in volgorde van langzaam naar snel voor geluid.', ['lucht', 'water', 'staal'],
    'Geluid gaat door gassen het langzaamst en door vaste stoffen het snelst.',
    { tabel: { kop: ['Stof', 'Snelheid van geluid'], rijen: [['staal', 'ongeveer 5900 m/s'], ['lucht', 'ongeveer 340 m/s'], ['water', 'ongeveer 1500 m/s']] } });
  joN('B.9.1', 'b', [['Kracht meet je in newton.', true], ['Zwaartekracht trekt dingen naar de aarde toe.', true], ['Wrijving helpt een voorwerp altijd sneller te gaan.', false]],
    'Wrijving remt juist het glijden van oppervlakken langs elkaar af.');
  joN('B.9.4', 't', [['Hout drijft op water.', true], ['Een ijzeren spijker drijft op water.', false], ['In zoet water drijf je makkelijker dan in zout water.', false]],
    'IJzer heeft een grotere dichtheid dan water en zinkt. Zout water heeft een grotere dichtheid dan zoet water, dus daarin drijf je makkelijker.',
    { tabel: { kop: ['Stof', 'Dichtheid'], rijen: [['hout', 'ongeveer 0,6 g/cm³'], ['water', '1,0 g/cm³'], ['ijzer', 'ongeveer 7,9 g/cm³']] } });
  joN('B.9.5', 't', [['Met een langere hefboomarm heb je minder kracht nodig.', true], ['Een flesopener werkt als een hefboom.', true], ['Een katrol maakt een emmer lichter van gewicht.', false]],
    'Een katrol verandert het gewicht niet, wel de kracht die jij moet leveren of de richting.');
  vo3('B.9.6', 'Zet de vormen van zwak naar sterk volgens de metingen in de tabel.', ['een plat vel karton', 'een vel karton gevouwen als een U', 'een opgerold vel karton (buis)'],
    'Door de vorm wordt hetzelfde materiaal veel steviger: een buis is het sterkst.',
    { bron: 'Een klas legt boeken op drie bruggetjes van hetzelfde soort karton: plat, gevouwen en opgerold. Ze tellen hoeveel boeken erop passen voordat het bruggetje inzakt.',
      tabel: { kop: ['Vorm van het karton', 'Boeken tot het inzakt'], rijen: [['opgerold (buis)', '14'], ['plat', '1'], ['gevouwen als een U', '6']] } });
  joN('B.10.1', 'b', [['Een regenmeter meet de neerslag.', true], ['Rond 21 december is in Nederland de kortste dag.', true], ['In de winter staat de zon om 12 uur hoger dan in de zomer.', false]],
    'In de zomer staat de zon hoger aan de hemel.');
  joN('B.10.2', 't', [['De aarde draait in ongeveer een jaar om de zon.', true], ['Mars is de planeet die het dichtst bij de zon staat.', false], ['De zon is een planeet.', false]],
    'De aarde draait in ongeveer een jaar om de zon. Mercurius staat het dichtst bij de zon. De zon is een ster: hij maakt zelf licht en warmte.');
  joN('B.10.3', 't', [['De maan draait in ongeveer een maand om de aarde.', true], ['Bij volle maan staat de aarde tussen de zon en de maan.', true], ['De maan maakt zelf licht.', false]],
    'De maan weerkaatst het licht van de zon.',
    { bron: 'Sem tekent elke avond de maan. Na ongeveer twee weken is het volle maan, na vier weken bijna weer nieuwe maan.' });

  // Tweelingen: deze vragen komen nooit samen in één toets. Een vraag die al een tweelingcode had, houdt die.
  const isV = (t, g) => q => q.v.startsWith(t) && (!g || q.goed === g);
  [[isV('Hoe heet dit?', 'Een reflex'), isV('Waarom trek je je hand terug van een hete pan')],
   [isV('Over faseovergangen worden twee uitspraken')],
   [isV('Over licht en geluid worden twee uitspraken'), isV('Over geluid worden twee uitspraken')],
   [isV('Bij welke stand van de maan kan er een zonsverduistering'), isV('Bij welke stand van zon, aarde en maan')],
   [isV('Welke energieomzetting vindt plaats in een')],
   // Ontwerpcyclus: na een mislukte test verbeteren en opnieuw testen (vier vragen over hetzelfde feit).
   [q => q.goed === 'Het ontwerp verbeteren en opnieuw testen', q => q.goed === 'Je past het ontwerp aan en test het opnieuw.', isV('Wat doe je in de ontwerpcyclus direct nadat')]]
    .forEach((g, k) => { const qs = V.filter(q => g.some(f => f(q))); const code = (qs.find(q => q.tw) || {}).tw || 'tw-n3-' + (k + 1); qs.forEach(q => { q.tw = code; }); });

  // Tweelingen per stelling (keuring 22-12): staat een stelling bijna gelijk in een andere vraag, dan komen die vragen nooit samen
  // in één toets. Zelfde maat als tools/pabo-toelating-controle.js (woordoverlap 0,6 of meer, minstens 3 woorden).
  (function () {
    const STOP = new Set('welke welk wat hoe heet waarom waar wanneer zijn het een de van in op met door voor naar als bij dat die dit deze is wordt worden je ze zij hij er ook niet maar wel en of om uit aan tot dan nog meer veel kan kun moet zo was waren had hadden werd werden'.split(' '));
    const woorden = t => new Set(String(t || '').toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g, ' ').split(/\s+/).filter(x => x.length >= 3 && !STOP.has(x)));
    const jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
    const delen = q => q.soort === 'jo' ? q.stellingen.map(x => x[0])
      : q.combi ? (String(q.v).match(/Uitspraak \d: [^.]*\./g) || []).map(x => x.replace(/^Uitspraak \d: /, ''))
      : q.soort === 'mc' ? [q.v + ' ' + q.opties[0]] : [];
    const D = V.map(q => delen(q).map(woorden).filter(w => w.size >= 3));
    const ouder = V.map((_, i) => i), wortel = i => { while (ouder[i] !== i) i = ouder[i] = ouder[ouder[i]]; return i; };
    const samen = (i, j) => { ouder[wortel(i)] = wortel(j); };
    const perCode = {};
    V.forEach((q, i) => { if (q.tw) { if (perCode[q.tw] !== undefined) samen(i, perCode[q.tw]); else perCode[q.tw] = i; } });
    const geraakt = new Set();
    for (let i = 0; i < V.length; i++) if (V[i].soort === 'jo') for (let j = 0; j < V.length; j++) {
      if (i === j || wortel(i) === wortel(j)) continue;
      if (D[i].some(x => D[j].some(y => jac(x, y) >= 0.6))) { samen(i, j); geraakt.add(i); geraakt.add(j); }
    }
    const code = {};
    V.forEach((q, i) => { const w = wortel(i); if (q.tw && !code[w]) code[w] = q.tw; });
    let k = 0;
    V.forEach((q, i) => { const w = wortel(i); if (!geraakt.has(i) && !q.tw) return; if (!code[w]) code[w] = 'tw-st-' + (++k); });
    V.forEach((q, i) => { const w = wortel(i); if (code[w] && (geraakt.has(i) || q.tw)) q.tw = code[w]; });
  })();
})();
