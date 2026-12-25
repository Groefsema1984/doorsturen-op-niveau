/* Pabo op Niveau: vragenbank toelatingstoets natuur en techniek.
   Gemaakt bij de leerdoelen uit de SLO-handreiking natuur en techniek voor de pabo:
   A vaardigheden (onderzoeken, ontwerpen, instrumenten en gegevens), B.1–B.5 biologie, B.6–B.10 natuurkunde en techniek.
   mc: het eerste antwoord is het goede (de motor schudt de volgorde). vo: items in de goede volgorde. jo: stellingen juist (true) of onjuist (false). */
(function () {
  'use strict';
  const V = [];
  const mc = (ld, niv, v, goed, fout, uitleg, extra) => V.push(Object.assign({ soort: 'mc', ld, niv, v, goed, opties: [goed, ...fout], uitleg }, extra || {}));
  const vo = (ld, v, items, uitleg) => V.push({ soort: 'volgorde', ld, niv: 't', v, items, uitleg });
  const jo = (ld, v, stellingen, uitleg) => V.push({ soort: 'jo', ld, niv: 'b', v, stellingen, uitleg });
  const JO = 'Zijn deze stellingen juist of onjuist?';

  // ===== A. Vakgebonden vaardigheden =====
  vo('A.1.1', 'Zet de stappen van de onderzoekscyclus in de goede volgorde.', ['Onderzoeksvraag opstellen', 'Voorspelling doen', 'Onderzoek opzetten en uitvoeren', 'Resultaten verwerken', 'Conclusie trekken'],
    'Je begint met een vraag en een voorspelling. Daarna voer je het onderzoek uit, zet je de resultaten op een rij en vergelijk je ze met je voorspelling.');
  mc('A.1.2', 't', 'Wat moet ze bij beide bakjes gelijk houden?', 'Het water, de temperatuur en de soort zaadjes', ['Alleen de hoeveelheid licht die ze krijgen', 'Niets, want alles mag verschillen', 'Alleen de kleur en de vorm van het bakje'],
    'Je verandert maar één ding: het licht. Al het andere houd je gelijk. Anders weet je niet waardoor een verschil komt.', { ctx: 'Sanne onderzoekt of tuinkers sneller groeit in het licht dan in het donker.' });
  mc('A.1.2', 'b', 'Welke vraag is een goede onderzoeksvraag?', 'Lost suiker sneller op in warm water dan in koud water?', ['Vinden kinderen suiker in thee lekker?', 'Wat vind jij van suiker in je eten?', 'Waarom bestaat er eigenlijk suiker en waar komt het vandaan?'],
    'Een goede onderzoeksvraag kun je beantwoorden door te meten of waar te nemen. Smaak en mening kun je niet objectief onderzoeken.', { ctx: 'Een leerling wil een onderzoek doen over suiker. Hij schrijft vier vragen op.' });
  mc('A.1.1', 't', 'Bij welke vraag past het best een waarnemingsonderzoek in plaats van een experiment?', 'Welke vogels komen in de winter in onze schooltuin?', ['Smelt ijs sneller als je er zout op strooit?', 'Rolt een knikker verder als je hem van een steilere helling laat rollen?', 'Groeit een plant beter met meststof?'],
    'Bij de vogelvraag verander je zelf niets: je kijkt en telt. Bij de andere vragen verander je één factor en meet je het effect, dat is een experiment.', { ctx: 'Groep 6 wil onderzoek doen in en rond de school. De kinderen bedenken vier onderzoeksvragen.' });
  mc('A.1.2', 't', 'Tom voorspelt: “Hoe hoger de helling, hoe verder het autootje rijdt.” Welke conclusie past bij zijn metingen?', 'De voorspelling klopt: hoe hoger de helling, hoe verder het autootje rijdt.', ['De voorspelling klopt niet.', 'De afstand is bij elke hoogte ongeveer gelijk.', 'Bij 30 cm rijdt het autootje precies twee keer zo ver als bij 10 cm.'],
    'De afstand neemt toe met de hoogte, dus de voorspelling klopt. 210 cm is ruim 2,5 keer zoveel als 80 cm, dus niet precies twee keer.',
    { bron: 'Hoogte van de helling 10 cm: 80 cm ver. Hoogte 20 cm: 150 cm ver. Hoogte 30 cm: 210 cm ver.' });
  mc('A.1.2', 'b', 'Waarom herhaal je een meting in een onderzoek een paar keer?', 'Zo wordt de invloed van toevallige meetfouten kleiner.', ['Dan duurt het onderzoek lang genoeg.', 'Zo krijg je altijd precies hetzelfde getal.', 'Dan hoef je geen voorspelling te doen.'],
    'Metingen wijken altijd een beetje af. Door te herhalen en het gemiddelde te nemen, wordt het resultaat betrouwbaarder.', { ctx: 'Daan meet drie keer hoe lang een knikker over dezelfde helling rolt: 2,1 s, 2,4 s en 2,2 s.' });
  mc('A.1.2', 'b', 'Wat is een voorspelling (hypothese) in een onderzoek?', 'Wat je verwacht dat de uitkomst zal zijn, met een reden', ['De conclusie die je na afloop trekt', 'De lijst met materialen die je nodig hebt', 'De meetresultaten die je tijdens de proef netjes in een tabel zet'],
    'Je doet de voorspelling vóór het onderzoek. Na afloop vergelijk je de resultaten met je voorspelling.');
  mc('A.1.2', 't', 'Hoe laat je de resultaten het best zien?', 'In een lijngrafiek met de tijd op de horizontale as', ['In een cirkeldiagram met één stuk per dag', 'Alleen met de eindlengte na drie weken', 'In een tekening van de plant zonder getallen'],
    'Een lijngrafiek laat zien hoe iets verandert in de tijd. Een cirkeldiagram gebruik je voor delen van een geheel.', { ctx: 'Een leerling meet drie weken lang elke dag de lengte van een plant.' });
  jo('A.1.2', JO, [['Een voorspelling die niet uitkomt, betekent dat het onderzoek mislukt is.', false], ['In een eerlijk experiment verander je maar één factor tegelijk.', true], ['Een conclusie geeft antwoord op de onderzoeksvraag.', true]],
    'Ook een voorspelling die niet uitkomt, levert kennis op. Het onderzoek is dan juist geslaagd als je eerlijk hebt gemeten.');

  vo('A.2.1', 'Zet de stappen van de ontwerpcyclus in de goede volgorde.', ['Probleem verkennen', 'Programma van eisen opstellen', 'Ideeën bedenken en kiezen', 'Prototype maken', 'Testen en verbeteren'],
    'Eerst begrijp je het probleem en bepaal je waaraan de oplossing moet voldoen. Daarna bedenk je oplossingen, maak je een prototype en test en verbeter je het.');
  mc('A.2.2', 'b', 'Wat staat er in een programma van eisen?', 'Waaraan het ontwerp moet voldoen', ['Hoe het ontwerp er precies uitziet als het klaar is', 'Welke leerling in de klas het beste ontwerp heeft gemaakt', 'Een lijst met al het gereedschap en materiaal dat je op school kunt gebruiken'],
    'Het programma van eisen beschrijft wat het ontwerp moet kunnen. Aan de hand daarvan kies je vorm en materiaal en test je het prototype.');
  mc('A.2.2', 't', 'Welk materiaal past het best?', 'Hout dat behandeld is tegen rot', ['Stevig karton met plakband', 'Papier-maché met verf', 'Ongebakken klei uit de tuin'],
    'Buiten krijgt het huisje regen en zon. Karton, papier-maché en ongebakken klei worden zacht of vallen uit elkaar als ze nat worden.', { ctx: 'Een eis voor een vogelhuisje is: “Het moet jarenlang buiten tegen weer en wind kunnen.”' });
  mc('A.2.1', 'b', 'Wat is een prototype?', 'Een eerste werkend model om mee te testen', ['De definitieve versie die in de winkel ligt', 'Een tekening van het probleem dat je oplost', 'Een lijst met de eisen voor het ontwerp'],
    'Met een prototype kun je uitproberen of het ontwerp aan de eisen voldoet, voordat je het definitief maakt.');
  mc('A.2.1', 't', 'Wat is de volgende stap in de ontwerpcyclus?', 'Het ontwerp verbeteren en opnieuw testen', ['Stoppen, want het ontwerp is mislukt', 'Een nieuw probleem zoeken', 'Het programma van eisen weggooien'],
    'Testen en verbeteren hoort bij de cyclus. Misschien helpt een vouwprofiel of een boog om de brug steviger te maken.', { ctx: 'Een brug van papier zakt in het midden door als er gewicht op komt.' });
  mc('A.2.2', 't', 'Welke keuze past bij de eis dat hij niet makkelijk mag omvallen?', 'Een brede, lage voet', ['Een hoge, smalle vorm', 'Een beker van dun glas', 'Een ronde bodem'],
    'Hoe breder en lager de voet, hoe lager het zwaartepunt en hoe stabieler de beker staat.', { ctx: 'Je ontwerpt een beker voor een kleuter.' });
  jo('A.2.1', JO, [['Een ontwerp is pas klaar als het aan het programma van eisen voldoet.', true], ['In de ontwerpcyclus kun je teruggaan naar een eerdere stap.', true], ['Testen hoort niet bij ontwerpen, alleen bij onderzoeken.', false]],
    'Ontwerpen is een cyclus: na het testen verbeter je het prototype en test je opnieuw, tot het aan de eisen voldoet.');

  mc('A.3.1', 'b', 'Met welk instrument meet je de massa van een appel?', 'Een weegschaal', ['Een maatbeker', 'Een thermometer', 'Een liniaal'],
    'Massa meet je met een weegschaal, in gram of kilogram. Met een maatbeker meet je een volume.');
  mc('A.3.1', 'b', 'In welke eenheid geef je de temperatuur van water meestal aan?', 'graden Celsius (°C)', ['newton (N)', 'kilogram (kg)', 'liter (L)'],
    'Newton is de eenheid van kracht, kilogram van massa en liter van volume.');
  mc('A.3.3', 't', 'Je verwarmt water en meet de temperatuur. Hoeveel stijgt de temperatuur per minuut?', '7,5 °C', ['15 °C', '3,75 °C', '60 °C'],
    'Elke 2 minuten stijgt de temperatuur 15 °C. Per minuut is dat 15 : 2 = 7,5 °C.',
    { bron: 'Tijd 0 min: 20 °C. Na 2 min: 35 °C. Na 4 min: 50 °C. Na 6 min: 65 °C. Na 8 min: 80 °C.' });
  mc('A.3.3', 't', 'Wat is de gemiddelde snelheid? Gebruik: snelheid = afstand : tijd.', '24 km/h', ['6 km/h', '12,5 km/h', '60 km/h'],
    '12 km : 0,5 h = 24 km/h. In een heel uur zou de fietser twee keer zo ver komen.', { ctx: 'Een fietser legt 12 km af in een half uur.' });
  mc('A.3.1', 't', 'Wat is een goede manier?', 'Kort bekijken in een bak slootwater en daarna terugzetten waar je hem vond', ['Mee naar school nemen in een droge, afgesloten pot', 'In je hand houden tot hij helemaal stil blijft zitten', 'In een bak met kraanwater een paar dagen in de klas laten staan om te bekijken'],
    'Ga zorgvuldig om met dieren: kort bekijken, in hun eigen water en daarna terug naar dezelfde plek.', { ctx: 'Je wilt met de klas een kikker uit de sloot bekijken.' });
  mc('A.3.2', 'b', 'Met welk gereedschap maak je een rond gat in een plankje?', 'Een boor', ['Een tang', 'Een schroevendraaier', 'Een hamer'],
    'Met een boor maak je ronde gaten, bijvoorbeeld voor een schroef of een as.');
  mc('A.3.1', 't', 'Hoeveel water zit erin?', 'ongeveer 155 ml', ['ongeveer 15,5 ml', 'ongeveer 1,55 liter', 'ongeveer 150 liter'],
    'Halverwege 150 en 160 ml is 155 ml. Lees af op ooghoogte, onderaan de bolling van het water.', { ctx: 'Een maatbeker heeft streepjes per 10 ml. Het water staat precies tussen de 150 en de 160.' });

  // ===== B.1 Eenheid en verscheidenheid =====
  mc('B.1.1', 'b', 'Welk onderdeel hebben plantencellen wel en dierlijke cellen niet?', 'Een celwand', ['Een celkern', 'Een celmembraan', 'Cytoplasma'],
    'Plantencellen hebben een stevige celwand, bladgroenkorrels en vaak een grote vacuole. Celkern, celmembraan en cytoplasma hebben beide soorten cellen.');
  mc('B.1.1', 'b', 'Wat is de functie van de celkern?', 'Hij bevat het erfelijk materiaal en stuurt de cel aan.', ['Hij maakt de cel stevig en geeft hem vorm.', 'Hij vangt zonlicht op voor de fotosynthese.', 'Hij bepaalt welke stoffen de cel in en uit mogen gaan.'],
    'In de kern zitten de chromosomen met het DNA. De celwand geeft stevigheid en het celmembraan regelt wat de cel in en uit gaat.');
  mc('B.1.2', 't', 'Waarom past die bouw bij hun functie?', 'Samen hebben ze een heel groot oppervlak voor de opname van zuurstof.', ['Zo hebben ze samen een dikke, stevige wand en gaan ze bij het ademen niet kapot.', 'Zo stroomt er weinig bloed langs en koelt het niet af.', 'Zo past er zo weinig mogelijk lucht in de longen.'],
    'Vorm en functie horen bij elkaar. Een groot oppervlak met een dunne wand en veel haarvaten zorgt voor een snelle gaswisseling.', { ctx: 'Longblaasjes zijn heel klein, maar er zijn er honderden miljoenen.' });
  mc('B.1.3', 'b', 'Welk dier is een zoogdier?', 'Een walvis', ['Een haai', 'Een pinguïn', 'Een krokodil'],
    'Een walvis ademt met longen, is warmbloedig en zoogt zijn jong. Een haai is een vis, een pinguïn een vogel en een krokodil een reptiel.');
  mc('B.1.3', 'b', 'Wat verstaan we in de biologie onder een soort?', 'Organismen die samen vruchtbare nakomelingen kunnen krijgen', ['Alle dieren met dezelfde kleur en dezelfde vorm', 'Alle organismen die samen in hetzelfde gebied of leefgebied leven', 'Alle dieren met hetzelfde aantal poten'],
    'Een paard en een ezel kunnen samen een muildier krijgen, maar dat is onvruchtbaar. Daarom zijn paard en ezel twee soorten.');
  mc('B.1.3', 't', 'Waarom is een spin geen insect?', 'Een spin heeft acht poten, een insect heeft er zes.', ['Een spin kan niet vliegen en een insect wel.', 'Een spin heeft een skelet van bot.', 'Een spin legt geen eieren, maar krijgt jongen.'],
    'Spinnen en insecten zijn allebei geleedpotigen, maar je herkent ze aan het aantal poten en lichaamsdelen. Ook veel insecten kunnen niet vliegen.');
  mc('B.1.4', 'b', 'Welke factor in dit ecosysteem is abiotisch (niet-levend)?', 'De temperatuur', ['De vossen', 'Het gras', 'De bacteriën in de bodem'],
    'Abiotische factoren zijn bijvoorbeeld temperatuur, licht, water en de bodemsoort. Vossen, gras en bacteriën zijn levend: biotisch.', { ctx: 'In een duingebied leven konijnen en vossen. Er groeit gras en in de bodem leven bacteriën. In de zomer wordt het zand overdag heel warm.' });
  mc('B.1.4', 'b', 'Wat is een ecosysteem?', 'Organismen in een gebied samen met hun levenloze omgeving', ['Alleen de dieren die in een gebied leven', 'Een groep dieren van één soort in een gebied', 'De bodem, het water en het klimaat van een gebied'],
    'Een sloot, een bos of een duin kan een ecosysteem zijn. Het gaat om de samenhang tussen het levende en het niet-levende.');
  jo('B.1.1', JO, [['Alle organismen zijn opgebouwd uit cellen.', true], ['Bladgroenkorrels komen ook voor in menselijke cellen.', false], ['Een orgaan bestaat uit verschillende weefsels.', true]],
    'Bladgroenkorrels vind je alleen in de groene delen van planten (en sommige eencelligen). Cellen vormen weefsels, en weefsels samen vormen organen.');

  // ===== B.2 Stofwisseling, voeding en het lichaam =====
  mc('B.2.1', 'b', 'Waar vindt de fotosynthese plaats in een plantencel?', 'In de bladgroenkorrels', ['In de celkern', 'In de celwand', 'In de vacuole'],
    'Bladgroenkorrels bevatten bladgroen (chlorofyl). Dat vangt het licht op dat nodig is voor de fotosynthese.');
  mc('B.2.1', 'b', 'Wat heeft een plant nodig voor fotosynthese?', 'Koolstofdioxide, water en licht', ['Zuurstof, glucose en licht', 'Stikstof, zuurstof en warmte', 'Alleen water en mest'],
    'Met de energie van licht maakt de plant van koolstofdioxide en water glucose. Daarbij komt zuurstof vrij.');
  mc('B.2.1', 't', 'Waarom is fotosynthese onmisbaar voor bijna al het leven op aarde?', 'Er ontstaan glucose en zuurstof, die bijna al het leven nodig heeft.', ['Er ontstaat koolstofdioxide, dat mensen en dieren inademen.', 'Planten maken er water mee dat andere organismen drinken.', 'Het zorgt voor wolken en regen boven de bossen.'],
    'Planten staan aan het begin van bijna elke voedselketen. De zuurstof die ze maken, ademen mensen en dieren in.');
  mc('B.2.2', 'b', 'Wat gebeurt er bij de verbranding (dissimilatie) in je cellen?', 'Glucose en zuurstof worden CO₂ en water, en er komt energie vrij.', ['Van koolstofdioxide en water worden zuurstof en glucose gemaakt.', 'Eiwitten worden omgezet in vet voor de voorraad.', 'Van voedingsstoffen wordt nieuw bloed gemaakt.'],
    'Dit is ongeveer het omgekeerde van fotosynthese. Daarom adem je zuurstof in en koolstofdioxide uit.');
  mc('B.2.2', 'b', 'Welk orgaan haalt afvalstoffen uit het bloed en maakt urine?', 'De nieren', ['De longen', 'De maag', 'Het hart'],
    'De nieren filteren het bloed. De longen voeren koolstofdioxide af, maar maken geen urine.');
  mc('B.2.3', 'b', 'Wat is de belangrijkste functie van koolhydraten in je voeding?', 'Ze leveren energie.', ['Ze zijn bouwstof voor spieren.', 'Ze beschermen tegen infecties.', 'Ze vervoeren zuurstof.'],
    'Koolhydraten, zoals zetmeel en suikers, zijn brandstof. Eiwitten zijn vooral bouwstof.');
  mc('B.2.3', 'b', 'Welke voedingsstof is vooral bouwstof, bijvoorbeeld voor spieren?', 'Eiwitten', ['Koolhydraten', 'Water', 'Vitamine C'],
    'Eiwitten zitten onder meer in vlees, vis, eieren, peulvruchten en zuivel. Je lichaam bouwt er spieren en andere weefsels mee.');
  mc('B.2.4', 't', 'Hoe beweegt een spier een bot?', 'De spier trekt samen en trekt via een pees aan het bot.', ['De spier duwt tegen het bot door langer te worden.', 'De spier zit vast aan de huid en trekt die mee.', 'Het bot beweegt vanzelf en de spier volgt het.'],
    'Spieren kunnen alleen trekken, niet duwen. Daarom werken ze in paren, zoals de biceps en de triceps in je bovenarm.');
  mc('B.2.5', 'b', 'Wat doen antistoffen in je lichaam?', 'Ze maken ziekteverwekkers onschadelijk.', ['Ze vervoeren zuurstof door het lichaam.', 'Ze helpen bij het verteren van voedsel.', 'Ze laten het bloed stollen bij een wond.'],
    'Witte bloedcellen maken antistoffen die passen bij een bepaalde ziekteverwekker. Rode bloedcellen vervoeren zuurstof en bloedplaatjes zorgen voor stolling.');
  mc('B.2.5', 't', 'Hoe werkt een vaccinatie?', 'Je lichaam leert antistoffen maken tegen een onschadelijke vorm van de ziekteverwekker.', ['Je krijgt een medicijn dat de rest van je leven in je bloed blijft werken.', 'Het doodt alle bacteriën in je lichaam, ook de nuttige.', 'Het maakt je bloed dikker, zodat ziekteverwekkers er niet in kunnen.'],
    'Na een vaccinatie onthoudt je afweersysteem de ziekteverwekker. Bij een echte besmetting maak je dan snel genoeg antistoffen.');
  mc('B.2.6', 't', 'Wat gebeurt er daarna waarschijnlijk?', 'Er is te weinig voedsel voor alle vissen, dus hun aantal daalt weer.', ['Het aantal vissen blijft altijd toenemen, zolang er water is.', 'De reigers die vissen eten, nemen in aantal af.', 'Het voedsel voor de vissen neemt even snel toe.'],
    'In een ecosysteem in evenwicht schommelen de aantallen. Meer vissen betekent minder voedsel en meer reigers, waardoor het aantal vissen weer daalt.', { ctx: 'In een vijver nemen de vissen sterk in aantal toe.' });
  jo('B.2.2', JO, [['Het hart pompt bloed door het lichaam.', true], ['In de longen komt zuurstof in het bloed.', true], ['De dunne darm zorgt vooral voor de afvoer van urine.', false]],
    'In de dunne darm worden voedingsstoffen opgenomen in het bloed. Urine wordt gemaakt in de nieren en opgeslagen in de blaas.');

  // ===== B.3 Gedrag en aanpassing =====
  mc('B.3.1', 'b', 'Welk hormoon zorgt bij schrik voor een snellere hartslag?', 'Adrenaline', ['Insuline', 'Groeihormoon', 'Melatonine'],
    'Adrenaline maakt je lichaam klaar om te vechten of te vluchten. Insuline regelt de hoeveelheid suiker in je bloed.');
  mc('B.3.1', 'b', 'Wat is de functie van een zintuig?', 'Prikkels uit de omgeving opvangen', ['Spieren laten samentrekken', 'Voedsel in de darmen verteren', 'Hormonen in het bloed afbreken'],
    'Zintuigen vangen prikkels op, zoals licht, geluid of warmte. Via zenuwen gaat de informatie naar de hersenen of het ruggenmerg.');
  mc('B.3.1', 't', 'Hoe heet dit?', 'Een reflex', ['Een aangeleerde gewoonte', 'Een hormoonreactie', 'Een bewuste keuze'],
    'Bij een reflex gaat het signaal via het ruggenmerg direct naar de spier, zonder eerst langs de hersenen. Daardoor is de reactie heel snel.', { ctx: 'Je trekt je hand al terug van een hete pan voordat je de pijn voelt.' });
  mc('B.3.2', 't', 'Waarom trekken zwaluwen in het najaar naar Afrika?', 'In de winter zijn hier te weinig vliegende insecten.', ['In de herfst kunnen ze hier geen goed nest meer bouwen.', 'Ze worden in de herfst verjaagd door ooievaars.'],
    'Gedrag past bij de omgeving: zwaluwen vangen insecten in de lucht. In de winter zijn die er hier nauwelijks.', { ctx: 'In april komen de boerenzwaluwen terug in Nederland. Ze vangen hun voedsel in de vlucht. In september vertrekken ze weer naar Afrika.' });
  mc('B.3.3', 't', 'Waarom heeft een cactus stekels in plaats van gewone bladeren?', 'Zo verdampt er minder water.', ['Zo kan hij beter fotosynthese doen.', 'Zo groeit hij sneller.', 'Zo lokt hij insecten.'],
    'In de woestijn is water schaars. Stekels hebben een klein oppervlak, zodat er weinig water verdampt. Ook beschermen ze tegen vraat.', { ctx: 'Een cactus groeit in de woestijn, waar het soms maanden niet regent.' });
  mc('B.3.3', 'b', 'Hoe is een ijsbeer aangepast aan de kou?', 'Met een dikke vetlaag en een dichte vacht', ['Met grote oren om warmte af te geven', 'Met een dunne huid en weinig haar', 'Met kale poten en een korte staart'],
    'Vet en een dichte vacht isoleren goed. Dieren in warme gebieden hebben juist vaak grote oren om warmte kwijt te raken.');
  mc('B.3.2', 't', 'Waarom houdt een egel een winterslaap?', 'In de winter is er weinig voedsel; zo verbruikt hij weinig energie.', ['Hij is in de winter ziek en moet herstellen.', 'Hij beschermt zo zijn jongen, die in de winter geboren worden, tegen de kou.', 'Het is in de winter te licht om wakker te blijven.'],
    'Tijdens de winterslaap dalen de lichaamstemperatuur en de hartslag sterk. Zo komt de egel de winter door op zijn vetvoorraad.', { ctx: 'Een egel eet vooral kevers, wormen en rupsen. Van november tot maart zie je hem bijna nooit.' });
  mc('B.3.3', 'b', 'Welke factor is een biotische factor waaraan een dier zich moet aanpassen?', 'De aanwezigheid van roofdieren', ['De temperatuur in de winter', 'De hoeveelheid regen die er per jaar valt', 'De zuurgraad van de bodem'],
    'Biotische factoren zijn levende factoren, zoals roofdieren, prooien en concurrenten. De andere drie zijn abiotisch.');
  mc('B.3.2', 'b', 'Waarvoor dient dit?', 'Om vrouwtjes te lokken en andere mannetjes af te schrikken', ['Om zich tussen de waterplanten te verstoppen voor vijanden', 'Om in de paartijd extra warmte van de zon op te vangen', 'Om in troebel water makkelijker voedsel te kunnen vinden'],
    'Dit is gedrag dat bij de voortplanting hoort. De rode kleur is een signaal voor soortgenoten.', { ctx: 'Het mannetje van de driedoornige stekelbaars krijgt in de paartijd een rode buik.' });
  jo('B.3.1', JO, [['Hormonen worden via het bloed door het lichaam vervoerd.', true], ['Zenuwen geven signalen sneller door dan hormonen.', true], ['Een reflex moet je eerst lang oefenen.', false]],
    'De meeste reflexen zijn aangeboren en gaan vanzelf. Zenuwsignalen zijn binnen een fractie van een seconde op hun plek, hormonen werken trager maar langer.');

  // ===== B.4 Voortplanting en erfelijkheid =====
  mc('B.4.1', 'b', 'Hoe noemen we het samensmelten van een eicel en een zaadcel?', 'Bevruchting', ['Bestuiving', 'Celdeling', 'Ontkieming'],
    'Bij bevruchting versmelten de kernen van eicel en zaadcel. Bestuiving is het overbrengen van stuifmeel bij planten.');
  mc('B.4.1', 'b', 'Wat is bestuiving bij een bloem?', 'Stuifmeel komt op de stamper terecht.', ['Het zaad valt uit de vrucht op de grond.', 'De bloem gaat open in het zonlicht.', 'De vrucht wordt rijp en verandert van kleur.'],
    'Na de bestuiving groeit er een buisje van de stuifmeelkorrel naar de zaadbeginsels. Daarna volgt de bevruchting.');
  mc('B.4.2', 't', 'Waarom hebben bloemen die door insecten worden bestoven vaak felle kleuren en nectar?', 'Om insecten te lokken die stuifmeel overbrengen', ['Om water vast te houden in droge periodes', 'Om te voorkomen dat dieren ze opeten', 'Om meer zonlicht op te vangen voor de groei'],
    'Windbloeiers, zoals grassen, hebben juist onopvallende bloemen en heel veel licht stuifmeel.');
  mc('B.4.2', 'b', 'Bij welk dier vindt de bevruchting in het lichaam plaats?', 'Een kip', ['Een kikker', 'Een karper', 'Een stekelbaars'],
    'Vogels, reptielen en zoogdieren hebben inwendige bevruchting. Bij kikkers en de meeste vissen gebeurt de bevruchting in het water.');
  mc('B.4.2', 't', 'Waarom leggen kikkers zoveel eitjes?', 'Veel eitjes en kikkervisjes worden opgegeten.', ['Ze verzorgen al hun jongen heel lang en goed.', 'Ze planten zich maar één keer in hun leven voort.', 'Kikkereitjes hebben een harde schaal tegen vijanden.'],
    'Veel eitjes en kikkervisjes worden opgegeten door vissen en vogels. Door er veel te leggen, overleven er toch genoeg.', { ctx: 'Een kikker legt in het voorjaar een grote klomp kikkerdril in een sloot. Na een paar maanden zijn er maar een paar kleine kikkertjes over.' });
  mc('B.4.3', 'b', 'Hoeveel chromosomen zitten er in een menselijke geslachtscel?', '23', ['46', '92', '12'],
    'Een gewone lichaamscel heeft 46 chromosomen (23 paren). Een eicel en een zaadcel hebben er de helft: 23.');
  mc('B.4.3', 't', 'Waarom hebben geslachtscellen de helft van het gewone aantal chromosomen?', 'Zo heeft de bevruchte eicel weer het normale aantal.', ['Zo kunnen de zaadcellen sneller zwemmen.', 'Omdat de andere helft in de baarmoeder blijft.', 'Zo wordt het kind een precieze kopie van de eigen moeder.'],
    '23 van de moeder plus 23 van de vader is 46. Zo krijgt het kind van elke ouder de helft van zijn chromosomen.');
  mc('B.4.3', 'b', 'Welke geslachtschromosomen heeft een man meestal?', 'XY', ['XX', 'YY', 'Alleen X'],
    'Vrouwen hebben meestal XX, mannen XY. De zaadcel bepaalt dus of het een jongen of een meisje wordt.');
  jo('B.4.1', JO, [['Bij stekken zijn de nakomelingen erfelijk gelijk aan de ouderplant.', true], ['Elke zaadcel van een man bevat een X-chromosoom.', false], ['Bij een hond vindt de bevruchting plaats in het lichaam van het vrouwtje.', true]],
    'Stekken is ongeslachtelijke voortplanting: er komt geen tweede ouder bij. Zaadcellen hebben óf een X- óf een Y-chromosoom.');

  // ===== B.5 Ontwikkeling en evolutie =====
  mc('B.5.1', 'b', 'Hoe lang duurt een zwangerschap bij de mens ongeveer?', '40 weken', ['20 weken', '30 weken', '52 weken'],
    'Een zwangerschap duurt ongeveer 40 weken, gerekend vanaf de eerste dag van de laatste menstruatie. Dat is ruim 9 maanden.');
  mc('B.5.1', 'b', 'Wat is de functie van de placenta?', 'Uitwisselen van stoffen tussen het bloed van moeder en kind', ['Het kind beschermen tegen stoten van buitenaf', 'Het kind al in de baarmoeder met de longen laten ademen', 'Melk maken voor het kind na de geboorte'],
    'Via de navelstreng en de placenta krijgt het kind voedsel en zuurstof. Het vruchtwater beschermt het kind tegen stoten.');
  mc('B.5.2', 'b', 'Wat heeft een zaadje nodig om te ontkiemen?', 'Water, zuurstof en een geschikte temperatuur', ['Licht, mest en voedingsstoffen uit de grond eromheen', 'Licht, water en een warme, droge plek', 'Koolstofdioxide, zonlicht en zand'],
    'De meeste zaden ontkiemen ook in het donker: ze teren eerst op hun eigen reservevoedsel. Licht hebben ze pas nodig als er blaadjes zijn.');
  vo('B.5.3', 'Zet de levenscyclus van een vlinder in de goede volgorde. Begin bij het eitje.', ['Eitje', 'Rups', 'Pop', 'Vlinder'],
    'Een vlinder heeft een volledige gedaanteverwisseling: ei, larve (rups), pop en volwassen dier.');
  mc('B.5.3', 't', 'Welk insect heeft een onvolledige gedaanteverwisseling, dus zonder popstadium?', 'Een sprinkhaan', ['Een vlinder', 'Een lieveheersbeestje', 'Een mug'],
    'Een jonge sprinkhaan (nimf) lijkt al op de volwassen sprinkhaan en vervelt een paar keer. Vlinders, kevers en muggen hebben een popstadium.');
  mc('B.5.4', 'b', 'Hoe zorgen zoogdieren voor hun jongen na de geboorte?', 'De moeder zoogt de jongen met melk.', ['De jongen zorgen meteen voor zichzelf.', 'De ouders broeden de jongen uit.'],
    'Zogen is een kenmerk van alle zoogdieren. Broeden doen vogels.');
  mc('B.5.5', 't', 'Welk voorbeeld laat zien dat zowel aanleg als omgeving de lengte van een mens bepalen?', 'Kinderen van lange ouders worden vaak lang, tenzij ze slecht gevoed worden.', ['Iedereen wordt ongeveer even lang, wat er ook gebeurt.', 'Alleen hoeveel je sport als kind bepaalt je lengte.', 'Alleen de lengte van je ouders telt, voeding doet er niet toe.'],
    'Erfelijke aanleg geeft de mogelijkheden aan. De omgeving, zoals voeding en gezondheid, bepaalt mee hoeveel daarvan uitkomt.');
  mc('B.5.6', 'b', 'Hoe ontstaan nieuwe soorten volgens de evolutietheorie?', 'Door variatie, natuurlijke selectie en isolatie', ['Doordat dieren tijdens hun leven veranderen en dat doorgeven', 'Door één grote verandering in één generatie', 'Doordat dieren zelf kiezen hoe ze eruit willen zien'],
    'Eigenschappen die een dier tijdens zijn leven krijgt, zoals sterke spieren door training, geef je niet door. Alleen erfelijke verschillen tellen.');
  mc('B.5.6', 't', 'Wat bedoelde Darwin met natuurlijke selectie?', 'Organismen die beter bij hun omgeving passen, krijgen meer nakomelingen.', ['De sterkste dieren doden alle zwakkere dieren van hun soort.', 'Dieren kiezen zelf welke eigenschappen ze aan hun jongen geven.', 'De mens kiest welke dieren mogen blijven leven.'],
    'Zo worden gunstige erfelijke eigenschappen in de loop van generaties steeds vaker. Als de mens kiest, heet het kunstmatige selectie of fokken.');
  jo('B.5.6', JO, [['Binnen een soort verschillen individuen erfelijk van elkaar.', true], ['Een giraf kreeg een lange nek doordat zijn ouders hun nek steeds uitrekten.', false], ['Als groepen van een soort lang gescheiden leven, kunnen er twee soorten ontstaan.', true]],
    'Uitrekken tijdens het leven wordt niet erfelijk doorgegeven. Giraffen met een iets langere nek kregen meer nakomelingen: dat is natuurlijke selectie.');

  // ===== B.6 Materialen en stoffen =====
  mc('B.6.1', 'b', 'Welk materiaal geleidt elektriciteit goed?', 'Koper', ['Hout', 'Plastic', 'Glas'],
    'Metalen geleiden elektriciteit goed. Daarom zijn draden van koper, met een plastic laagje eromheen als isolatie.');
  mc('B.6.2', 't', 'Waarom zijn pannen zo gemaakt?', 'Metaal geleidt warmte goed; kunststof geleidt slecht.', ['Kunststof is zwaarder en dus steviger dan metaal.', 'Metaal is goedkoper dan kunststof om te maken.', 'Kunststof kan nooit smelten, ook niet in de oven.'],
    'De materiaalkeuze past bij de functie: geleiden waar dat nodig is en isoleren waar je de pan vastpakt.', { ctx: 'In een keukenwinkel zijn bijna alle pannen van metaal, met een handvat van kunststof.' });
  mc('B.6.3', 'b', 'Hoe heet de overgang van vast naar vloeibaar?', 'Smelten', ['Stollen', 'Condenseren', 'Verdampen'],
    'Stollen is van vloeibaar naar vast, verdampen van vloeibaar naar gas en condenseren van gas naar vloeibaar.');
  mc('B.6.3', 't', 'Bij welke faseovergang komt er warmte vrij?', 'Condenseren: waterdamp wordt water', ['Smelten: ijs wordt water', 'Verdampen: water wordt waterdamp', 'Sublimeren: vaste stof wordt direct gas'],
    'Voor smelten, verdampen en sublimeren is energie nodig. Bij condenseren en stollen komt die energie weer vrij.');
  mc('B.6.4', 't', 'Wat gebeurt er met de moleculen als water verdampt?', 'Ze bewegen sneller en komen ver uit elkaar.', ['Ze worden zelf groter.', 'Ze bewegen langzamer en komen dichter bij elkaar.'],
    'Door de toegevoerde warmte bewegen de moleculen sneller. In een gas zijn ze ver van elkaar en bewegen ze vrij.');
  mc('B.6.4', 'b', 'Waarom heeft een gas geen vaste vorm en geen vast volume?', 'De moleculen bewegen vrij en zitten ver uit elkaar.', ['De moleculen zitten vast op hun plek en trillen.', 'Een gas bestaat niet uit moleculen, maar uit lucht.', 'De moleculen zijn heel zwaar en zakken naar beneden.'],
    'In een vaste stof trillen de moleculen op hun plek. In een vloeistof schuiven ze langs elkaar. In een gas vliegen ze vrij rond.');
  mc('B.6.5', 'b', 'Welke stof is een mengsel?', 'Zeewater', ['Gedestilleerd water', 'Zuurstof', 'Goud'],
    'Zeewater bevat water, zouten en andere stoffen. Gedestilleerd water, zuurstof en goud zijn zuivere stoffen.');
  mc('B.6.5', 'b', 'Hoe scheid je zand uit water?', 'Filtreren', ['Oplossen', 'Smelten', 'Verbranden'],
    'Zand lost niet op en blijft in het filter achter. Het water loopt erdoor.');
  mc('B.6.5', 't', 'Hoe haal je zout uit zeewater?', 'Indampen', ['Filtreren door een koffiefilter', 'Met een sterke magneet', 'Zeven met een fijne zeef'],
    'Zout is opgelost en gaat dus door een filter heen. Als het water verdampt, blijft het zout achter.');
  jo('B.6.1', JO, [['IJzer wordt aangetrokken door een magneet.', true], ['Aluminium wordt aangetrokken door een magneet.', false], ['Glas is een goede isolator voor elektriciteit.', true]],
    'Alleen sommige metalen zijn magnetisch, zoals ijzer, nikkel en kobalt. Aluminium en koper niet.');

  // ===== B.7 Energie en elektriciteit =====
  mc('B.7.1', 'b', 'Welke energiebron is duurzaam?', 'Wind', ['Aardgas', 'Steenkool', 'Aardolie'],
    'Wind, zon en water raken niet op. Aardgas, steenkool en aardolie zijn fossiele brandstoffen die opraken en CO₂ uitstoten.');
  mc('B.7.2', 'b', 'Welke energieomzetting vindt plaats in een zonnepaneel?', 'Licht wordt elektrische energie.', ['Elektrische energie wordt licht.', 'Chemische energie wordt warmte.', 'Bewegingsenergie wordt elektrische energie.'],
    'Een zonnepaneel vangt licht op en levert elektrische energie. Een lamp doet het omgekeerde.');
  mc('B.7.2', 't', 'Wat zegt de warme gloeilamp over de energie?', 'Een deel wordt warmte in plaats van licht; er gaat niets verloren.', ['Er verdwijnt energie, want een lamp is nooit helemaal zuinig.', 'Er ontstaat extra energie uit de warme draad.', 'Warmte is geen vorm van energie, dus het telt niet mee.'],
    'Energie gaat nooit verloren en ontstaat niet uit het niets. Wel wordt een deel omgezet in een vorm die we niet willen, zoals warmte.', { ctx: 'Een gloeilamp van 60 W geeft licht, maar wordt ook heel heet. Een ledlamp geeft evenveel licht met maar 8 W.' });
  mc('B.7.3', 'b', 'Op welke manier verwarmt de zon de aarde?', 'Door straling', ['Door geleiding', 'Door stroming', 'Door verdamping'],
    'Tussen de zon en de aarde is luchtledige ruimte. Daar kan warmte alleen door straling doorheen.');
  mc('B.7.3', 't', 'Hoe beperkt dubbel glas het warmteverlies van een huis?', 'De laag lucht of gas tussen de ruiten geleidt warmte slecht.', ['Het glas kaatst alle warmte terug naar de zon.', 'Dubbel glas laat veel minder licht en dus ook minder warmte door.', 'Het glas maakt zelf warmte als de zon schijnt.'],
    'Stilstaande lucht of gas is een slechte warmtegeleider. Daarom isoleren ook spouwmuren en wollen truien zo goed.', { ctx: 'Een gezin vervangt de oude ramen met enkel glas door dubbel glas. Hun gasrekening daalt.' });
  mc('B.7.4', 't', 'Hoeveel elektrische energie gebruikt hij?', '0,1 kWh', ['6 kWh', '0,6 kWh', '6000 kWh'],
    '2000 W = 2 kW en 3 minuten = 0,05 uur. Energie = vermogen × tijd = 2 × 0,05 = 0,1 kWh.', { ctx: 'Een waterkoker van 2000 W staat 3 minuten aan.' });
  mc('B.7.4', 't', 'Wat kost dat per dag?', '€0,15', ['€1,50', '€0,50', '€15,00'],
    '100 W = 0,1 kW. Per dag: 0,1 × 5 = 0,5 kWh. Kosten: 0,5 × €0,30 = €0,15.', { ctx: 'Een televisie van 100 W staat 5 uur per dag aan. Een kWh kost €0,30.' });
  mc('B.7.5', 't', 'Waardoor?', 'Ballon en haar zijn tegengesteld geladen.', ['De ballon is door het wrijven magnetisch geworden.', 'Je haar is door het wrijven nat geworden.', 'De ballon is door het wrijven warm geworden.'],
    'Door wrijven gaan er elektronen van je haar naar de ballon. De ballon wordt negatief en je haar positief geladen: statische elektriciteit.', { ctx: 'Je wrijft een ballon over je haar. Daarna trekt de ballon je haren aan.' });
  mc('B.7.6', 'b', 'Wanneer brandt een lampje dat op een batterij is aangesloten?', 'Als de stroomkring gesloten is, zodat er stroom door het lampje kan lopen', ['Als de kring ergens open is', 'Als je een draad van de minpool direct naar de pluspool legt', 'Als er alleen een schakelaar is, zonder batterij'],
    'Stroom loopt alleen in een gesloten kring met een spanningsbron. Een draad langs het lampje veroorzaakt kortsluiting: dan gaat de stroom niet door het lampje.');
  mc('B.7.6', 't', 'Met welk instrument meet hij dat, en hoe sluit hij het aan?', 'Een ampèremeter, in serie in de stroomkring', ['Een voltmeter, in serie geschakeld in de stroomkring', 'Een ampèremeter, parallel over het lampje', 'Een thermometer, naast de draad'],
    'Een ampèremeter zet je in de kring, zodat alle stroom erdoorheen gaat. Een voltmeter zet je parallel over een onderdeel.', { ctx: 'Een leerling wil weten hoeveel stroom er door een lampje in een stroomkring loopt.' });
  mc('B.7.6', 'b', 'Wat is de eenheid van elektrische spanning?', 'volt (V)', ['ampère (A)', 'watt (W)', 'joule (J)'],
    'Spanning meet je in volt, stroomsterkte in ampère, vermogen in watt en energie in joule.');
  mc('B.7.7', 'b', 'Wat gebeurt er als je stroom laat lopen door een draad die om een ijzeren spijker is gewikkeld?', 'De spijker wordt een elektromagneet.', ['De spijker smelt door de warmte.', 'De spijker wordt zelf een kleine batterij.'],
    'Een stroom wekt een magnetisch veld op. Met een ijzeren kern wordt dat veld sterker. Zet je de stroom uit, dan is het magnetisme weg.');
  mc('B.7.8', 't', 'Wat doet de thermostaat van een cv-ketel?', 'Hij meet de temperatuur en zet de verwarming aan of uit.', ['Hij maakt warm water met behulp van zonlicht.', 'Hij meet het gasverbruik voor de energierekening.', 'Hij pompt water rond zonder iets te meten.'],
    'Dit is een regelsysteem: meten, vergelijken met de gewenste waarde en bijsturen. Zo blijft de temperatuur ongeveer gelijk.', { ctx: 'De thermostaat in de woonkamer staat op 20 graden. Het is buiten koud en binnen nu 18 graden.' });
  jo('B.7.5', JO, [['Tegengestelde ladingen trekken elkaar aan.', true], ['De noordpool van een magneet trekt de noordpool van een andere magneet aan.', false], ['Een fietsdynamo zet bewegingsenergie om in elektrische energie.', true]],
    'Gelijke polen stoten elkaar af, ongelijke polen trekken elkaar aan. Een dynamo werkt met een draaiende magneet bij een spoel.');

  // ===== B.8 Licht en geluid =====
  mc('B.8.1', 'b', 'Welke van deze is een lichtbron?', 'Een kaarsvlam', ['De maan', 'Een spiegel', 'Een fietsreflector'],
    'Een lichtbron geeft zelf licht. De maan, een spiegel en een reflector weerkaatsen alleen licht.');
  mc('B.8.1', 'b', 'Hoe ontstaat een schaduw?', 'Licht gaat rechtdoor en een voorwerp houdt het tegen.', ['Het voorwerp geeft zelf een soort donker licht af.', 'Licht buigt om het voorwerp heen naar achteren.', 'De lamp wordt zwakker achter het voorwerp.'],
    'Achter het voorwerp komt geen licht, omdat licht rechtdoor gaat. Dat donkere gebied is de schaduw.', { ctx: 'Op een zonnige middag zie je de schaduw van een lantaarnpaal scherp op de stoep.' });
  mc('B.8.1', 't', 'Wat gebeurt er met de schaduw op de muur erachter?', 'De schaduw wordt groter.', ['De schaduw wordt kleiner.', 'De schaduw verdwijnt.', 'De schaduw blijft even groot.'],
    'Teken de lichtstralen langs de randen van het voorwerp. Hoe dichter de lamp, hoe meer die stralen uit elkaar lopen en hoe groter de schaduw.', { ctx: 'Je zet een lamp dichter bij een voorwerp.' });
  mc('B.8.2', 't', 'Waar ligt het spiegelbeeld van een voorwerp in een vlakke spiegel?', 'Even ver achter de spiegel als het voorwerp ervoor staat', ['Precies op het oppervlak van de spiegel, waar het licht terugkaatst', 'Twee keer zo ver achter de spiegel', 'Tussen jou en de spiegel in'],
    'Het spiegelbeeld ligt symmetrisch: even ver achter de spiegel, op dezelfde loodlijn als het voorwerp.');
  mc('B.8.3', 't', 'Waarom ziet het shirt er rood uit?', 'Het shirt weerkaatst rood licht en absorbeert de rest.', ['Het shirt absorbeert juist het rode licht.', 'Het shirt geeft zelf een beetje rood licht.', 'Het shirt weerkaatst alle kleuren even goed.'],
    'Wit licht bevat alle kleuren. Je ziet de kleur die het voorwerp weerkaatst. Een wit voorwerp weerkaatst alles, een zwart voorwerp bijna niets.', { ctx: 'In een winkel met witte lampen ziet een T-shirt er rood uit.' });
  mc('B.8.3', 't', 'Welke kleur zie je als rood en groen licht samen op een wit scherm vallen?', 'Geel', ['Bruin', 'Wit', 'Paars'],
    'Bij het mengen van licht zijn rood, groen en blauw de primaire kleuren. Rood plus groen geeft geel, alle drie samen geven wit.');
  mc('B.8.4', 'b', 'Waardoor komt dat?', 'Licht breekt als het van water naar lucht gaat.', ['Het rietje buigt een beetje door het water.', 'Water weerkaatst al het licht terug.'],
    'Als licht van de ene stof naar de andere gaat, verandert het van richting. Daardoor zie je het deel onder water op een andere plek.', { ctx: 'Je zet een recht rietje schuin in een glas water. Van opzij lijkt het rietje bij het wateroppervlak geknikt.' });
  mc('B.8.5', 't', 'Hoe is het beeld?', 'Kleiner dan het voorwerp en omgekeerd', ['Groter dan het voorwerp en rechtop', 'Even groot als het voorwerp en rechtop', 'Groter dan het voorwerp en omgekeerd'],
    'Zo werkt een fototoestel en ook je oog: een groot voorwerp ver weg geeft een klein, omgekeerd beeld.', { ctx: 'Een voorwerp staat verder dan twee keer de brandpuntsafstand voor een bolle lens.' });
  mc('B.8.5', 't', 'Waar moet het voorwerp staan om een vergroot beeld te zien?', 'Binnen de brandpuntsafstand van de lens', ['Precies in het brandpunt van de lens', 'Op twee keer de brandpuntsafstand', 'Heel ver weg van de lens'],
    'Staat het voorwerp dichter bij de lens dan het brandpunt, dan zie je door de lens een vergroot, rechtopstaand beeld.', { ctx: 'Een loep is een bolle lens.' });
  mc('B.8.6', 'b', 'Wat is geluid?', 'Een trilling die zich via een stof, zoals lucht, voortplant', ['Een soort licht', 'Een stroom deeltjes die van de bron naar je oor vliegt', 'Een elektrisch signaal in de lucht'],
    'De bron trilt en geeft de trilling door aan de luchtdeeltjes. Die geven het door tot aan je trommelvlies.');
  mc('B.8.6', 't', 'Wat hoor je?', 'Een hogere toon', ['Een hardere toon', 'Een lagere toon', 'Een zachtere toon'],
    'Hoe meer trillingen per seconde (hoe hoger de frequentie), hoe hoger de toon. Hoe ver de snaar uitslaat, bepaalt hoe hard het geluid is.', { ctx: 'Een gitarist draait aan een stemknop, zodat de snaar strakker komt te staan. De snaar gaat daardoor sneller trillen.' });
  mc('B.8.6', 't', 'Wat verandert er?', 'Het geluid wordt harder.', ['De toon wordt hoger.', 'De toon wordt lager.', 'Het geluid gaat sneller.'],
    'De hoogte van de golf (de amplitude) bepaalt de geluidssterkte. Het aantal golven per seconde bepaalt de toonhoogte.', { ctx: 'In een grafiek van een geluid worden de golven hoger, maar ze staan niet dichter op elkaar.' });
  jo('B.8.6', JO, [['Geluid kan zich niet voortplanten in het luchtledige.', true], ['Licht gaat sneller dan geluid.', true], ['Een hoge toon heeft minder trillingen per seconde dan een lage toon.', false]],
    'Geluid heeft deeltjes nodig, dus het gaat niet door het luchtledige. Licht gaat veel sneller dan geluid: daarom zie je eerst de bliksem. Een hoge toon heeft juist méér trillingen per seconde.');

  // ===== B.9 Krachten en constructies =====
  mc('B.9.1', 'b', 'In welke eenheid meet je een kracht?', 'newton (N)', ['kilogram (kg)', 'joule (J)', 'pascal (Pa)'],
    'Kracht meet je in newton, met een krachtmeter. Kilogram is de eenheid van massa, pascal van druk.');
  mc('B.9.1', 't', 'Wat gebeurt er met de druk op de grond?', 'De druk wordt twee keer zo groot.', ['De druk wordt half zo groot.', 'De druk blijft gelijk.', 'De druk wordt vier keer zo groot.'],
    'Druk = kracht : oppervlakte. Je gewicht blijft gelijk, maar het oppervlak wordt half zo groot. Dan wordt de druk twee keer zo groot.', { ctx: 'Je gaat van twee voeten op één voet staan.' });
  mc('B.9.1', 't', 'Hoe groot is de druk op de vloer?', '300 N/m²', ['1200 N/m²', '602 N/m²', '3 N/m²'],
    'Druk = kracht : oppervlakte = 600 N : 2 m² = 300 N/m². Dat is 300 pascal.', { ctx: 'Een kist met een gewicht van 600 N staat op een oppervlak van 2 m².' });
  mc('B.9.1', 't', 'Waarom zakken ze minder diep weg dan met gewone schoenen?', 'Hun gewicht is verdeeld over een groter oppervlak.', ['Met sneeuwschoenen ben je een stuk lichter.', 'Sneeuwschoenen maken de sneeuw eronder harder.', 'De zwaartekracht is dan kleiner op de sneeuw.'],
    'De kracht blijft gelijk, het oppervlak wordt groter. Daardoor wordt de druk op de sneeuw kleiner.', { ctx: 'In Canada lopen mensen in de winter met brede sneeuwschoenen over een dikke laag verse sneeuw.' });
  mc('B.9.2', 't', 'Wat weet je over de krachten?', 'De motorkracht is even groot als de wrijving.', ['De motorkracht is groter dan de wrijving.', 'Er werken helemaal geen krachten op de auto.', 'De wrijving is veel groter dan de motorkracht.'],
    'Bij een constante snelheid in een rechte lijn heffen de krachten elkaar op. Is de motorkracht groter, dan versnelt de auto.', { ctx: 'Een auto rijdt met constante snelheid over een rechte weg.' });
  mc('B.9.3', 't', 'Waardoor?', 'Door wrijving werkt er een kracht tegen de beweging in.', ['Er werkt helemaal geen kracht meer op de fiets.', 'De zwaartekracht op de fiets neemt toe.', 'De fiets heeft geen energie meer om te rollen.'],
    'Luchtweerstand en rolweerstand werken tegen de beweging in. Als er geen trapkracht tegenover staat, remt de fiets af.', { ctx: 'Een fietser stopt met trappen op een vlakke weg en gaat langzamer.' });
  mc('B.9.4', 't', 'Waarom drijft het blok?', 'De opwaartse kracht is even groot als de zwaartekracht.', ['Op hout werkt bijna geen zwaartekracht.', 'Water trekt hout omhoog door magnetisme.', 'De opwaartse kracht is kleiner dan de zwaartekracht.'],
    'Hout heeft een kleinere dichtheid dan water. Het zakt maar een stukje in, tot de opwaartse kracht gelijk is aan de zwaartekracht.', { ctx: 'Een houten blok ligt stil op het water van een vijver. Een deel van het blok zit onder water.' });
  mc('B.9.4', 't', 'Waarom?', 'Zout water heeft een grotere dichtheid.', ['Zout maakt het ei aan de binnenkant lichter.', 'Zout water is warmer dan kraanwater.', 'Het ei neemt zout op en wordt van binnen hol.'],
    'De opwaartse kracht is gelijk aan het gewicht van het verplaatste water. Zout water is zwaarder per liter, dus de opwaartse kracht is groter.', { ctx: 'Een ei zinkt in kraanwater, maar blijft drijven in heel zout water.' });
  mc('B.9.5', 't', 'Waarom?', 'Hoe langer de arm, hoe kleiner de kracht die nodig is.', ['Een lange koevoet is zwaarder en duwt dus harder.', 'De steen wordt lichter als je hem optilt.', 'Een lange koevoet buigt minder door dan een korte.'],
    'Dit is de hefboomwet: kracht × arm aan de ene kant = kracht × arm aan de andere kant. Een langere arm betekent een kleinere kracht.', { ctx: 'Met een lange koevoet krijg je een zware steen makkelijker omhoog.' });
  mc('B.9.5', 't', 'Hoe ver van het draaipunt zit het kind van 40 kg aan de andere kant?', '1,5 m', ['2,7 m', '1 m', '2 m'],
    'Hefboomwet: 30 × 2 = 60. Dus 40 × afstand = 60, en de afstand is 60 : 40 = 1,5 m. Het zwaardere kind zit dichter bij het draaipunt.', { ctx: 'Een wip is in evenwicht. Een kind van 30 kg zit 2 m van het draaipunt.' });
  mc('B.9.5', 't', 'Wat is het gevolg?', 'Het achterwiel draait vaker rond dan de trappers.', ['Het achterwiel draait langzamer rond dan de trappers.', 'Trappen kost minder kracht dan met twee even grote tandwielen.', 'Het maakt niets uit.'],
    'Heeft het voortandwiel bijvoorbeeld 40 tanden en het achtertandwiel 20, dan draait het achterwiel twee keer rond per trap. Je gaat harder, maar het kost meer kracht.', { ctx: 'Een fiets heeft voor een groot tandwiel en achter een klein tandwiel.' });
  mc('B.9.6', 'b', 'Waarom kiezen ontwerpers voor driehoeken?', 'Een driehoek kan niet scheef geduwd worden.', ['Een vierkant is altijd steviger dan een driehoek.', 'Driehoeken kun je makkelijk inklappen.'],
    'Een vierkant van latjes kun je scheef duwen tot een ruit. Een driehoek niet. Daarom is een driehoek een stabiele vorm.', { ctx: 'Bij hijskranen en spoorbruggen zie je vaak een vakwerk van stalen balken in de vorm van driehoeken.' });
  mc('B.9.6', 't', 'Waarom is een buis steviger dan een plat stuk metaal met evenveel materiaal?', 'Door de vorm buigt de buis veel minder door.', ['De buis is zwaarder dan de plaat.', 'Er zit lucht in de buis die steun geeft.', 'De buis is altijd dikker dan de plaat.'],
    'Het profiel bepaalt de stevigheid. Daarom zijn fietsframes van buizen gemaakt en hebben stalen balken vaak een I-profiel of een U-profiel.');
  mc('B.9.7', 't', 'Welke verbinding kies je?', 'Schroeven', ['Lijmen', 'Lassen', 'Spijkeren en lijmen'],
    'Een schroefverbinding is losneembaar. Lijmen, lassen en spijkeren zijn vaste verbindingen.', { ctx: 'Je maakt een kast die je later weer uit elkaar wilt kunnen halen.' });
  jo('B.9.2', JO, [['Een boek dat stil op tafel ligt, heeft geen krachten op zich.', false], ['Op een boek dat stil op tafel ligt, is de resulterende kracht nul.', true], ['Een bocht maken kan alleen als er een kracht opzij werkt.', true]],
    'Op het boek werken de zwaartekracht en de kracht van de tafel. Die zijn even groot en tegengesteld, dus de resulterende kracht is nul.');

  // ===== B.10 Aarde, weer en heelal =====
  mc('B.10.1', 'b', 'Met welk instrument meet je de luchtdruk?', 'Een barometer', ['Een thermometer', 'Een regenmeter', 'Een windvaan'],
    'Een barometer meet de luchtdruk. Dalende luchtdruk betekent vaak dat er slecht weer aankomt.');
  mc('B.10.1', 'b', 'Hoe ontstaat regen?', 'Waterdamp koelt af en condenseert tot druppels in de wolken.', ['Wolken worden door de wind uit elkaar geblazen en lopen leeg.', 'De zon trekt water uit de zee en laat het direct vallen.', 'Water verdampt uit de wolken naar beneden.'],
    'Warme, vochtige lucht stijgt op en koelt af. De waterdamp condenseert en de druppeltjes groeien tot ze naar beneden vallen.');
  mc('B.10.1', 't', 'Waarom is het in Nederland in de zomer warmer dan in de winter?', 'De aardas staat scheef, waardoor de zon in de zomer hoger staat.', ['In de zomer staat de aarde veel dichter bij de zon dan in de winter.', 'De zon geeft in de zomer zelf meer licht en warmte.', 'In de zomer draait de aarde sneller om haar as.'],
    'De aarde staat begin januari zelfs het dichtst bij de zon. Het verschil komt door de scheve aardas: de hoek van de zonnestralen en de daglengte.');
  mc('B.10.1', 'b', 'Wind waait van …', 'een gebied met hoge luchtdruk naar een gebied met lage luchtdruk', ['een gebied met lage luchtdruk naar een gebied met hoge luchtdruk', 'de zee naar het land, altijd', 'het noorden naar het zuiden, altijd'],
    'Lucht stroomt van hoge naar lage druk. Hoe groter het drukverschil, hoe harder het waait.', { ctx: 'Op een weerkaart ligt boven Scandinavië een hogedrukgebied en boven Engeland een lagedrukgebied.' });
  mc('B.10.2', 'b', 'Wat is het verschil tussen een ster en een planeet?', 'Een ster geeft zelf licht, een planeet weerkaatst licht van een ster.', ['Een planeet geeft zelf licht, een ster niet.', 'Een ster draait om een planeet heen.', 'Sterren staan altijd dichter bij de aarde dan de planeten in ons zonnestelsel.'],
    'De zon is een ster. Planeten zoals Venus en Mars zie je omdat ze zonlicht weerkaatsen.');
  mc('B.10.2', 't', 'Wat zorgt ervoor dat de planeten om de zon blijven draaien?', 'De zwaartekracht van de zon', ['Het magnetisme van de aarde', 'De zonnewind', 'Het licht van de zon'],
    'De zon trekt de planeten aan. Omdat de planeten ook snel bewegen, vallen ze niet in de zon, maar draaien ze eromheen.');
  mc('B.10.3', 'b', 'Hoe ontstaan dag en nacht?', 'De aarde draait in ongeveer 24 uur om haar eigen as.', ['De aarde draait in ongeveer 24 uur om de zon.', 'De zon draait in ongeveer 24 uur om de aarde.'],
    'De kant van de aarde die naar de zon gekeerd is, heeft dag. Door de draaiing om de as wisselen dag en nacht elkaar af.');
  mc('B.10.3', 't', 'Waardoor zien we de maan steeds anders (schijngestalten)?', 'We zien steeds een ander deel van de verlichte helft van de maan.', ['De schaduw van de aarde valt steeds op een ander deel van de maan.', 'De maan geeft zelf steeds meer of minder licht.', 'Wolken in de ruimte bedekken steeds een deel van de maan.'],
    'De zon verlicht altijd de helft van de maan. Terwijl de maan om de aarde draait, zien wij meer of minder van die verlichte helft. De schaduw van de aarde zie je alleen bij een maansverduistering.');
  mc('B.10.3', 'b', 'Wanneer is er een zonsverduistering?', 'Als de maan precies tussen de zon en de aarde staat', ['Als de aarde tussen de zon en de maan staat', 'Als de zon achter de aarde staat', 'Bij elke volle maan, één keer per maand'],
    'Bij een zonsverduistering valt de schaduw van de maan op de aarde. Staat de aarde tussen zon en maan, dan is het een maansverduistering.');
  mc('B.10.3', 'b', 'Wat veroorzaakt vooral eb en vloed?', 'De aantrekkingskracht van de maan', ['De wind op zee', 'De beweging van de aarde om de zon'],
    'De maan trekt aan het water van de oceanen. Ook de zon speelt mee: bij volle en nieuwe maan is het springtij.', { ctx: 'In Den Helder is het ongeveer twee keer per dag hoogwater en twee keer per dag laagwater.' });
  mc('B.10.3', 'b', 'Hoe lang doet de aarde over één rondje om de zon?', 'Ongeveer 365 dagen', ['24 uur', 'Ongeveer 29,5 dagen', 'Ongeveer 7 dagen'],
    'Een rondje om de zon is een jaar. In 24 uur draait de aarde om haar as en in ongeveer 29,5 dagen doorloopt de maan al haar schijngestalten.');
  jo('B.10.2', JO, [['De maan is een planeet.', false], ['De zon is een ster.', true], ['Jupiter is de grootste planeet van ons zonnestelsel.', true]],
    'De maan is een natuurlijke satelliet van de aarde. De zon is een ster: hij geeft zelf licht.');


  // ===== Schema's, grafieken, proeven en toepassingsvragen op toetsniveau =====
  let nr = 0;
  const fig = (spec, alt, bijschrift) => Object.assign({ id: 'nt-' + String(++nr).padStart(3, '0'), alt }, bijschrift ? { bijschrift } : {}, spec);
  const fmc = (ld, niv, v, goed, fout, extra, uitleg) => mc(ld, niv, v, goed, fout, uitleg, extra);

  // Stroomkringen
  const serie = { fig: fig({ grafiek: 'kring', soort: 'serie' }, 'Schakeling met een batterij, een gesloten schakelaar S1 en twee lampjes L1 en L2 achter elkaar in één kring.') };
  const par3 = { fig: fig({ grafiek: 'kring', soort: 'parallel', lampen: 3, open: ['S2'] }, 'Schakeling met een batterij, een gesloten schakelaar S1 in de hoofdleiding en drie lampjes L1, L2 en L3 naast elkaar. Schakelaar S2 bij lampje L2 staat open.') };
  const par2 = { fig: fig({ grafiek: 'kring', soort: 'parallel', lampen: 2 }, 'Schakeling met een batterij, een gesloten schakelaar S1 en twee lampjes L1 en L2 naast elkaar. Schakelaar S2 bij L2 is gesloten.') };
  fmc('B.7.6', 'b', 'In deze schakeling draai je lampje L1 los. Wat gebeurt er met L2?', 'L2 gaat ook uit.', ['L2 gaat feller branden.', 'L2 blijft even fel branden.', 'L2 gaat zwakker branden.'], serie,
    'In een serieschakeling is er maar één weg voor de stroom. Als L1 eruit is, is de kring onderbroken en brandt geen enkel lampje.');
  fmc('B.7.6', 't', 'Welke lampjes branden in deze schakeling?', 'L1 en L3', ['Alleen L2', 'L1, L2 en L3', 'Geen enkel lampje'], par3,
    'S1 is dicht, dus er loopt stroom. Elk lampje heeft een eigen tak. In de tak van L2 staat S2 open, dus alleen L1 en L3 branden.');
  fmc('B.7.6', 't', 'In deze schakeling gaat lampje L1 kapot. Wat gebeurt er met L3?', 'L3 blijft branden.', ['L3 gaat ook uit.', 'L3 gaat knipperen.', 'L3 gaat uit en L2 gaat aan.'], par3,
    'Bij een parallelschakeling heeft elk lampje een eigen stroomkring. Zo werken de lampen in een huis ook: gaat er één kapot, dan branden de andere gewoon.');
  fmc('B.7.6', 'v', 'Je sluit twee dezelfde lampjes eerst in serie en daarna parallel aan op dezelfde batterij. Wanneer branden ze het felst?', 'Parallel, want dan staat elk lampje op de volle spanning van de batterij.', ['In serie, want dan gaat de stroom door beide lampjes.', 'Even fel, want het is dezelfde batterij en die geeft steeds dezelfde spanning.', 'In serie, want dan is de batterij minder snel leeg.'], {},
    'In serie verdelen de lampjes de spanning: elk krijgt de helft. Parallel krijgt elk lampje de volle spanning en brandt het feller. De batterij is dan wel sneller leeg.');
  fmc('B.7.6', 'b', 'Welke schakelaar moet je openzetten om beide lampjes tegelijk uit te doen?', 'S1', ['S2', 'S1 en S2 allebei', 'Dat kan niet met één schakelaar'], par2,
    'S1 zit in de hoofdleiding, waar alle stroom doorheen gaat. S2 schakelt alleen L2.');

  // Hefbomen
  const hb1 = { fig: fig({ grafiek: 'hefboom', gewichten: [{ pos: -4, kg: 3 }, { pos: 3, kg: 2 }] }, 'Een wip met het draaipunt in het midden. Links zit 3 kg aan gaatje 4, rechts zit 2 kg aan gaatje 3.') };
  const hb2 = { fig: fig({ grafiek: 'hefboom', gewichten: [{ pos: -3, kg: 2 }] }, 'Een wip met het draaipunt in het midden. Links zit 2 kg aan gaatje 3. Rechts zit nog niets.') };
  fmc('B.9.5', 't', 'Welke kant van de wip gaat omlaag?', 'De linkerkant', ['De rechterkant', 'Geen van beide: de wip is in evenwicht', 'Dat ligt aan de lengte van de plank'], hb1,
    'Reken gewicht × afstand. Links: 3 × 4 = 12. Rechts: 2 × 3 = 6. Links is groter, dus die kant zakt.');
  fmc('B.9.5', 't', 'Aan welk gaatje aan de rechterkant moet je 3 kg vastmaken om de wip in evenwicht te krijgen?', 'Gaatje 2', ['Gaatje 3', 'Gaatje 4', 'Gaatje 1'], hb2,
    'Links: 2 × 3 = 6. Rechts moet dat ook 6 zijn: 3 kg × 2 = 6. Dus gaatje 2.');
  mc('B.9.5', 'v', 'Hoeveel rondjes draait het grote?', '1 rondje', ['3 rondjes', '9 rondjes', '30 rondjes'],
    'Bij 3 rondjes van het kleine wiel schuiven er 3 × 10 = 30 tanden langs. Het grote wiel heeft 30 tanden, dus dat draait precies 1 rondje. Het grote wiel draait langzamer, maar met meer kracht.', { ctx: 'Een klein tandwiel met 10 tanden drijft een groot tandwiel met 30 tanden aan. Het kleine tandwiel draait 3 rondjes.' });

  // Voedselweb
  const web = { fig: fig({ grafiek: 'web', knopen: [{ n: 'gras', x: 120, y: 280 }, { n: 'konijn', x: 120, y: 165 }, { n: 'vos', x: 240, y: 50 }, { n: 'muis', x: 360, y: 165 }, { n: 'uil', x: 360, y: 50 }, { n: 'graan', x: 360, y: 280 }], pijlen: [['gras', 'konijn'], ['graan', 'muis'], ['gras', 'muis'], ['konijn', 'vos'], ['muis', 'vos'], ['muis', 'uil']] },
    'Voedselweb met gras, graan, konijn, muis, vos en uil. Pijlen van gras naar konijn en muis, van graan naar muis, van konijn naar vos en van muis naar vos en uil.', 'Een pijl wijst naar het dier dat eet.') };
  fmc('B.1.4', 'b', 'Welke organismen in dit voedselweb zijn producenten?', 'Gras en graan', ['Konijn en muis', 'Vos en uil', 'Alleen het gras'], web,
    'Producenten maken zelf hun voedsel met fotosynthese. Dat zijn de planten. Dieren zijn consumenten.');
  fmc('B.2.6', 't', 'Alle uilen verdwijnen uit dit gebied. Wat gebeurt er waarschijnlijk eerst?', 'Het aantal muizen stijgt.', ['Het aantal muizen daalt.', 'Het aantal konijnen daalt.', 'Er groeit meer graan.'], web,
    'De uil eet muizen. Zonder uilen worden er minder muizen opgegeten. Daarna eten de muizen meer graan en gras, en kan de vos meer muizen eten.');
  fmc('B.1.4', 't', 'Welke voedselketen staat in dit voedselweb?', 'graan → muis → uil', ['gras → vos → konijn', 'muis → graan → uil', 'konijn → muis → vos'], web,
    'Een voedselketen begint bij een producent. De pijl wijst steeds naar het dier dat eet.');

  // Grafiek: ijs verwarmen
  const smelt = { fig: fig({ grafiek: 'lijn', titel: 'Temperatuur bij het verwarmen van ijs', x: [0, 1, 5, 13, 17], reeksen: [{ naam: 'temperatuur', y: [-20, 0, 0, 100, 100] }], yMin: -20, yMax: 120, yStap: 20, eenheid: '°C', xLabel: 'tijd in minuten' },
    'Grafiek: de temperatuur stijgt van −20 °C naar 0 °C, blijft van minuut 2 tot 6 op 0 °C, stijgt dan naar 100 °C en blijft daarna op 100 °C.') };
  fmc('B.6.3', 't', 'Wat gebeurt er tussen minuut 2 en minuut 6?', 'Het ijs smelt; de temperatuur blijft 0 °C.', ['Het water kookt; de temperatuur blijft gelijk.', 'Er wordt geen warmte meer toegevoegd.', 'Het ijs wordt kouder.'], smelt,
    'Tijdens het smelten gaat alle warmte naar het losmaken van de moleculen uit hun vaste plek in het ijs. Daarom blijft de temperatuur gelijk tot al het ijs gesmolten is.');
  fmc('B.6.4', 'v', 'Na minuut 13 blijft de temperatuur 100 °C, terwijl er nog steeds wordt verwarmd. Hoe verklaar je dat met het molecuulmodel?', 'De energie wordt gebruikt om moleculen los van elkaar te maken: het water verdampt.', ['De moleculen bewegen steeds langzamer, dus de temperatuur stijgt niet.', 'De moleculen worden zelf groter en nemen zo de warmte op.', 'Er komen nieuwe moleculen uit de lucht bij die de warmte opnemen.'], smelt,
    'Bij het koken krijgen moleculen genoeg energie om uit de vloeistof te ontsnappen. De temperatuur stijgt pas weer als al het water verdampt is.');

  // Proeven en tabellen
  const licht = { tabel: { titel: 'Proef met drie dezelfde plantjes (na drie weken)', kop: ['Plant', 'Uren licht per dag', 'Water per dag', 'Groei'], rijen: [['A', '0', '50 ml', '2 cm'], ['B', '6', '50 ml', '8 cm'], ['C', '12', '50 ml', '15 cm']] } };
  fmc('A.1.2', 't', 'Wat werd in deze proef onderzocht?', 'Of de hoeveelheid licht invloed heeft op de groei', ['Of de hoeveelheid water invloed heeft op de groei', 'Welke plantensoort het snelst groeit', 'Of planten zonder aarde kunnen groeien'], licht,
    'Alleen het aantal uren licht verschilt. Dat is de variabele die je verandert. Water en plantensoort zijn gelijk gehouden.');
  fmc('A.1.2', 'v', 'Welke conclusie mag je trekken uit deze proef?', 'Bij deze plantjes geldt: meer licht, meer groei.', ['Alle planten groeien twee keer zo hard bij twee keer zoveel licht.', 'Planten hebben geen water nodig.', 'Bij 24 uur licht groeit een plant 30 cm.'], licht,
    'Je mag alleen concluderen wat je gemeten hebt. Of het voor alle planten geldt, of hoe het bij 24 uur licht gaat, heb je niet onderzocht.');
  fmc('A.1.2', 't', 'Hoe kun je deze proef betrouwbaarder maken?', 'Per hoeveelheid licht meerdere plantjes gebruiken', ['De plantjes elke dag een andere hoeveelheid water geven', 'Alleen plant C meten', 'Eén plantje voor alle drie de proeven gebruiken'], licht,
    'Eén plantje kan toevallig ziek of sterk zijn. Met meer plantjes per groep wordt de uitkomst betrouwbaarder.');
  const slinger = { tabel: { titel: 'Proef met een slinger', kop: ['Lengte van het touw', 'Tijd voor één keer heen en terug'], rijen: [['25 cm', '1,0 s'], ['50 cm', '1,4 s'], ['100 cm', '2,0 s']] } };
  fmc('A.3.3', 'v', 'Wat gebeurt er met de slingertijd als het touw vier keer zo lang wordt?', 'De tijd wordt twee keer zo lang.', ['De tijd wordt vier keer zo lang.', 'De tijd blijft gelijk.', 'De tijd wordt de helft.'], slinger,
    'Van 25 cm naar 100 cm is vier keer zo lang. De tijd gaat van 1,0 s naar 2,0 s: twee keer zo lang.');
  fmc('A.1.2', 't', 'Welke onderzoeksvraag hoort bij deze proef?', 'Verandert de slingertijd door de lengte van het touw?', ['Verandert de slingertijd door het gewicht aan het touw?', 'Hoe zwaar moet een slinger zijn?', 'Hoe snel valt een steen naar beneden?'], slinger,
    'In de tabel verandert alleen de lengte. De onderzoeksvraag gaat dus over de lengte.');
  const dicht = { tabel: { titel: 'Dichtheid van stoffen', kop: ['Stof', 'Dichtheid (g/cm³)'], rijen: [['kurk', '0,24'], ['hout (vuren)', '0,5'], ['ijs', '0,92'], ['water', '1,00'], ['glas', '2,5'], ['ijzer', '7,9']] } };
  fmc('B.9.4', 't', 'Welke stoffen uit de tabel drijven op water?', 'Kurk, hout en ijs', ['Alleen kurk', 'Glas en ijzer', 'Hout, ijs en glas'], dicht,
    'Een voorwerp drijft als de dichtheid kleiner is dan die van water (1,00 g/cm³).');
  fmc('B.9.4', 'v', 'Een schip is van ijzer gemaakt. Waarom drijft het toch?', 'Het schip is hol: samen met de lucht erin is de gemiddelde dichtheid kleiner dan die van water.', ['IJzer wordt lichter in zout water.', 'Het water duwt alleen tegen schepen van ijzer omhoog.', 'Schepen worden van een speciaal soort ijzer gemaakt dat van zichzelf lichter is dan water.'], dicht,
    'Een massief blok ijzer zinkt. Een holle romp verplaatst veel water. De opwaartse kracht van dat water houdt het schip omhoog.');
  fmc('B.7.4', 't', 'Een waterkoker van 2000 W staat elke dag 15 minuten aan. Hoeveel kWh gebruikt hij per week?', '3,5 kWh', ['0,5 kWh', '30 kWh', '210 kWh'], {},
    '2000 W = 2 kW. 15 minuten = 0,25 uur. Per dag: 2 × 0,25 = 0,5 kWh. Per week: 7 × 0,5 = 3,5 kWh.');
  fmc('B.7.4', 't', 'Een lamp van 10 W brandt 200 uur. Eén kWh kost €0,30. Wat kost dat?', '€0,60', ['€6,00', '€0,06', '€60,00'], {},
    '10 W × 200 uur = 2000 Wh = 2 kWh. Dat kost 2 × €0,30 = €0,60.');
  fmc('B.9.1', 't', 'Een kist met een gewicht van 600 N staat op een vlak van 0,2 m². Hoe groot is de druk op de grond?', '3000 Pa', ['120 Pa', '600 Pa', '30.000 Pa'], {},
    'Druk = kracht : oppervlakte = 600 : 0,2 = 3000 N/m² = 3000 Pa.');
  fmc('A.3.3', 't', 'Een fietser rijdt 15 km in 45 minuten. Hoe hard rijdt hij gemiddeld?', '20 km/h', ['15 km/h', '33 km/h', '45 km/h'], {},
    '45 minuten is 0,75 uur. Snelheid = afstand : tijd = 15 : 0,75 = 20 km/h.');
  const ruis = { fig: fig({ grafiek: 'staaf', titel: 'Geluidsniveau in de klas', labels: ['stil|werken', 'in tweetallen|werken', 'groeps-|werk', 'pauze|op het plein'], waarden: [40, 55, 68, 80], yMax: 100, yStap: 20, eenheid: 'dB' },
    'Staafgrafiek van het geluidsniveau: stil werken 40 dB, in tweetallen werken 55 dB, groepswerk 68 dB, pauze op het plein 80 dB.', 'Voorbeeldgegevens') };
  fmc('B.8.6', 't', 'Welke uitspraak past bij de grafiek?', 'Bij groepswerk is het geluid ruim 25 dB harder dan bij stil werken.', ['Bij groepswerk is het twee keer zo stil als in de pauze.', 'Het geluidsniveau is overal ongeveer gelijk.', 'Bij stil werken is het geluid het hardst.'], ruis,
    '68 − 40 = 28 dB. Let op: elke 10 dB erbij voelt ongeveer twee keer zo hard.');
  fmc('A.3.1', 'b', 'Met welk meetinstrument heb je deze metingen gedaan, en in welke eenheid?', 'Een decibelmeter, in decibel', ['Een thermometer, in graden Celsius', 'Een krachtmeter, in newton', 'Een stopwatch, in seconden'], ruis,
    'Geluidsniveau meet je met een decibelmeter. Een thermometer meet temperatuur, een krachtmeter kracht.');

  // Biologie: vorm en functie, systemen, ontwikkeling
  mc('B.1.2', 't', 'Waarom hebben de longen heel veel kleine longblaasjes?', 'Zo is het oppervlak groot en kan er veel zuurstof in het bloed komen.', ['Zo kunnen de longen veel lucht lang vasthouden voor later.', 'Zo wordt de ingeademde lucht snel warm en vochtig gemaakt.', 'Zo kan er via de longen ook veel voedsel in het bloed komen.'],
    'Alle longblaasjes samen hebben een oppervlak van tientallen vierkante meters. Daardoor kan de gaswisseling snel gaan.');
  mc('B.1.2', 't', 'Waarom hebben plantenwortels veel wortelharen?', 'Ze vergroten het oppervlak, zodat de plant meer water kan opnemen.', ['Ze beschermen de wortel tegen insecten en schimmels in de grond.', 'Ze maken onder de grond suiker met behulp van een klein beetje licht.', 'Ze houden de wortel in de winter warm, zodat hij niet bevriest.'],
    'Ook hier past de vorm bij de functie: hoe groter het oppervlak, hoe meer water en mineralen de plant kan opnemen.');
  mc('B.2.4', 'b', 'Waarom werken spieren altijd in paren, zoals de biceps en de triceps?', 'Een spier kan alleen trekken, niet duwen.', ['Eén spier is te zwak voor een arm.', 'De ene spier rust altijd terwijl de andere werkt.', 'Zo kunnen de botten niet breken.'],
    'De biceps trekt je onderarm omhoog. Om hem weer te strekken, moet de triceps aan de andere kant trekken.');
  mc('B.2.4', 't', 'Welk gewricht is een kogelgewricht, zodat je naar alle kanten kunt bewegen?', 'Het schoudergewricht', ['Het kniegewricht', 'Het ellebooggewricht', 'Het gewricht tussen de vingerkootjes'],
    'Een kogelgewricht kan alle kanten op, zoals de schouder en de heup. Knie, elleboog en vingers zijn scharniergewrichten.');
  mc('B.2.6', 't', 'Wat gebeurt er daarna vaak in de sloot?', 'Algen groeien hard, het zuurstofgehalte daalt en vissen gaan dood.', ['Er komen meer vissen, want door de mest is er meer voedsel in de sloot.', 'Het water wordt helderder door de mest.', 'Er verandert niets, want mest is natuurlijk.'],
    'Mest bevat veel voedingsstoffen. Algen groeien explosief en sterven af. Bij het afbreken daarvan gebruiken bacteriën veel zuurstof, zodat vissen stikken.', { ctx: 'Een boer bemest zijn weiland vlak voor een flinke regenbui. Veel mest spoelt de sloot in.' });
  mc('B.2.6', 'v', 'Waarom is een ecosysteem met veel verschillende soorten meestal stabieler?', 'Als één soort verdwijnt, zijn er andere soorten die de rol kunnen overnemen.', ['Met veel soorten eten de dieren elkaar sneller op, dus blijft het klein.', 'Bij veel soorten is er minder voedsel, dus groeien er minder dieren.', 'Veel soorten planten zorgen samen voor meer regen in het gebied.'],
    'In een voedselweb met veel verbindingen kan een rover ander voedsel zoeken als één prooisoort wegvalt.');
  mc('B.5.2', 'v', 'Wat laat deze proef zien?', 'Zaadjes hebben een geschikte temperatuur nodig om te kiemen.', ['Zaadjes hebben licht nodig om te kiemen.', 'Zaadjes hebben geen water nodig om te kiemen.', 'In de koelkast is te weinig zuurstof om te kiemen.'],
    'Beide plekken zijn donker en de zaadjes hebben allebei water. Alleen de temperatuur verschilt. Dus de temperatuur maakt het verschil.', { ctx: 'Sanne legt tuinkerszaadjes op nat watten in een donkere doos in de klas en in de koelkast. Alleen de zaadjes in de klas kiemen.' });
  vo('B.5.3', 'Zet de levenscyclus van de kikker in de goede volgorde. Begin bij de eitjes.', ['Eitjes (kikkerdril)', 'Kikkervisje met kieuwen', 'Kikkervisje met poten', 'Jonge kikker'],
    'Een kikker heeft een gedaanteverwisseling. Het kikkervisje leeft in het water en ademt met kieuwen. De kikker ademt met longen en door zijn huid.');
  mc('B.5.4', 't', 'Waarom leggen vissen zoals de haring duizenden eitjes?', 'Ze zorgen niet voor de eitjes, en de meeste worden opgegeten.', ['De eitjes zijn zo klein dat er heel veel nodig zijn voor één vis.', 'Het mannetje eet de helft van de eitjes op.', 'Uit één eitje komen nooit vissen.'],
    'Dieren die weinig broedzorg geven, krijgen veel nakomelingen. Dieren die goed voor hun jongen zorgen, zoals zoogdieren, krijgen er weinig.');
  mc('B.5.4', 'b', 'Wat is bijzonder aan de broedzorg van de koekoek?', 'Hij legt zijn eieren in het nest van andere vogels.', ['Het mannetje broedt de eieren zelf uit in zijn buidel.', 'De jongen leven meteen zelfstandig in het water.', 'Hij bouwt elk jaar drie nesten.'],
    'De andere vogels broeden het koekoeksei uit en voeren het jong, ook als het veel groter wordt dan zijzelf.');
  mc('B.5.5', 't', 'Hoe komt dat?', 'Ook de omgeving, zoals voeding, bepaalt hoe je je ontwikkelt.', ['Eeneiige tweelingen hebben verschillende genen.', 'De lengte en het uiterlijk worden alleen door de omgeving bepaald.', 'Een van beiden heeft een chromosoom minder.'],
    'Eeneiige tweelingen hebben dezelfde genen (aanleg). Verschillen ontstaan door de omgeving, zoals voeding, ziekte en beweging.', { ctx: 'Een eeneiige tweeling groeit apart op. Als volwassenen zijn ze niet precies even lang.' });
  mc('B.5.6', 'v', 'Hoe past dat bij evolutie?', 'De paar bacteriën die toevallig ongevoelig zijn, overleven en vermenigvuldigen zich.', ['De bacteriën leren het antibioticum te verdragen en geven dat aan hun nakomelingen door.', 'Het antibioticum verandert in het lichaam vanzelf in een vitamine.', 'De bacteriën worden door het antibioticum groter en sterker.'],
    'Dit is natuurlijke selectie: door variatie zijn sommige bacteriën toevallig resistent. Die blijven over en geven die eigenschap door.', { ctx: 'Bacteriën worden ongevoelig voor een antibioticum als mensen het te vaak gebruiken.' });

  // Materialen, energie, elektriciteit, licht, krachten
  mc('B.6.2', 'b', 'Waarom heeft een pan een metalen bodem en een handvat van kunststof?', 'Metaal geleidt warmte goed, kunststof slecht.', ['Metaal is lichter dan kunststof.', 'Kunststof is sterker dan metaal.', 'Metaal smelt niet en kunststof wel, dus het handvat koelt de pan af.'],
    'De bodem moet de warmte doorgeven aan het eten. Het handvat moet koel blijven, zodat je je niet brandt.');
  mc('B.6.2', 't', 'Waarom kiezen fabrikanten voor aluminium?', 'Aluminium is licht, sterk en roest niet.', ['Aluminium is het goedkoopste metaal.', 'Aluminium buigt makkelijk, dus het frame veert mee.'],
    'Bij een fiets telt het gewicht. Aluminium heeft een lage dichtheid en is toch stevig.', { ctx: 'Een fietsenmaker vertelt dat de meeste nieuwe fietsframes van aluminium zijn, en niet meer van staal.' });
  mc('B.6.5', 't', 'Hoe scheid je zand uit zout water, zodat je daarna ook het zout overhoudt?', 'Eerst filtreren, daarna het water laten verdampen', ['Eerst indampen, daarna het zand laten bezinken', 'Alleen filtreren, dan blijft het zout op het filter', 'Een magneet gebruiken en daarna het water koken'],
    'Zand blijft in het filter achter. Het zout is opgelost en gaat door het filter. Als het water verdampt, blijft het zout over.');
  mc('B.7.1', 'b', 'Welke energiebron is niet duurzaam?', 'Aardgas', ['Zonne-energie', 'Windenergie', 'Waterkracht'],
    'Aardgas is een fossiele brandstof: de voorraad raakt op en bij verbranden komt CO₂ vrij.');
  mc('B.7.2', 't', 'Hoe komt dat?', 'Een deel van zijn bewegingsenergie wordt omgezet in elektrische energie voor de lamp.', ['De lamp haalt zijn energie uit de lucht om de fiets heen.', 'De dynamo maakt nieuwe energie uit het niets, zodat de lamp vanzelf blijft branden.', 'De lamp maakt de lucht warmer, waardoor er meer wind is.'],
    'Energie gaat niet verloren en ontstaat ook niet uit het niets. De energie voor de lamp komt uit de beweging, dus uit de spieren van de fietser.', { ctx: 'Een fietser zet zijn dynamo aan en moet daardoor iets harder trappen.' });
  mc('B.7.3', 'v', 'Waarom voelt de klink toch kouder aan?', 'Metaal geleidt de warmte van je hand sneller weg dan hout.', ['Metaal is altijd kouder dan hout in dezelfde ruimte.', 'Hout maakt zelf een beetje warmte.', 'Metaal trekt de kou uit de lucht aan.'],
    'Je voelt niet de temperatuur zelf, maar hoe snel je hand warmte verliest. Metaal is een goede warmtegeleider en voert de warmte snel af, hout is een isolator.', { ctx: 'Een metalen deurklink en een houten deur zijn even warm.' });
  mc('B.7.7', 'b', 'Hoe maak je een elektromagneet sterker?', 'Door meer windingen te maken of de stroom groter te maken', ['Door de draad korter te maken en minder windingen te gebruiken', 'Door een houten kern te gebruiken'],
    'Meer windingen en een grotere stroom geven een sterker magnetisch veld. Een ijzeren kern maakt het veld nog sterker.');
  mc('B.7.7', 'b', 'Waarom wijst een kompasnaald naar het noorden?', 'De aarde gedraagt zich als een grote magneet.', ['De naald wordt door de zon aangetrokken.', 'Aan de Noordpool staat een grote ijzeren paal.', 'De wind draait de naald altijd naar het noorden.'],
    'De kompasnaald is een klein magneetje dat zich richt naar het magnetisch veld van de aarde.');
  mc('B.7.8', 't', 'Wat is het verschil tussen een broodrooster met een tijdknop en een cv-ketel met een thermostaat?', 'De thermostaat meet de temperatuur en past de verwarming aan; de broodrooster doet dat niet.', ['De broodrooster meet hoe bruin het brood is en stopt dan vanzelf.', 'De thermostaat werkt alleen met een vaste tijd, net als de tijdknop van de broodrooster in de keuken.', 'Er is geen verschil: allebei meten ze iets en sturen ze zichzelf bij.'],
    'Bij sturen gaat een apparaat aan en uit zonder te meten (broodrooster met tijd). Bij regelen meet een sensor en wordt er bijgestuurd: terugkoppeling.');
  mc('B.7.8', 'b', 'Welk onderdeel van een regelsysteem is de sensor bij een automatische deur?', 'De bewegingsmelder', ['De motor die de deur opent', 'De deur zelf', 'De stroomkabel'],
    'Een regelsysteem heeft een sensor (meet), een verwerker (beslist) en een actuator (doet iets, zoals de motor).');
  mc('B.8.2', 'b', 'Hoe ver is je spiegelbeeld van je af?', '4 meter', ['2 meter', '1 meter', '8 meter'],
    'Het spiegelbeeld staat even ver achter de spiegel als jij ervoor staat: 2 + 2 = 4 meter.', { ctx: 'Je staat 2 meter voor een spiegel.' });
  mc('B.8.2', 't', 'Waarom staat op de voorkant van een ambulance het woord AMBULANCE in spiegelschrift?', 'Zo kun je het in een spiegel gewoon lezen.', ['Zo is het in het donker en bij regen veel beter te lezen.', 'Zo weet je dat de ambulance achteruitrijdt.', 'Zo is het woord korter.'],
    'Een spiegel keert links en rechts om. Spiegelschrift in een spiegel wordt weer gewoon schrift.');
  mc('B.8.4', 'v', 'Wat gebeurt er?', 'Hij mist, want door breking zit de vis dieper dan hij lijkt.', ['Hij raakt de vis, want licht gaat altijd rechtdoor.', 'Hij mist, want de vis lijkt dieper dan hij echt zit.', 'Hij raakt de vis, want water vergroot alles.'],
    'Licht breekt bij het wateroppervlak. Daardoor lijkt de vis hoger te zitten dan in werkelijkheid. De visser moet dus lager mikken.', { ctx: 'Een visser ziet een vis schuin voor zich in het water en mikt met een speer precies op de plek waar hij de vis ziet.' });
  mc('B.8.5', 't', 'Hoe ziet dat beeld eruit?', 'Kleiner en op zijn kop', ['Groter en rechtop', 'Even groot en rechtop', 'Groter en gespiegeld, maar rechtop'],
    'Een bolle lens maakt van een voorwerp dat ver weg is een klein, omgekeerd beeld vlak achter de lens.', { ctx: 'Met een vergrootglas maak je op een vel papier een scherp beeld van het raam.' });
  mc('B.9.3', 'b', 'Waarom schiet je naar voren als een bus hard remt?', 'Je lichaam wil met dezelfde snelheid doorgaan.', ['De bus duwt je naar voren.', 'De lucht in de bus duwt je naar voren.', 'Je wordt zwaarder als de bus remt.'],
    'Dit heet traagheid. Zonder kracht verandert je snelheid niet. Een gordel levert de kracht die jou afremt.');
  mc('B.9.3', 't', 'Wat is nodig om met de fiets een bocht te maken?', 'Een kracht naar het midden van de bocht, geleverd door de wrijving van de banden', ['Een kracht naar de buitenkant van de bocht, die je naar buiten duwt', 'Helemaal geen kracht, zolang je even hard blijft doorfietsen', 'Een kracht naar achteren, die je krijgt door in de bocht te remmen'],
    'Van richting veranderen vraagt om een resulterende kracht. Op een glad wegdek is er te weinig wrijving en glijd je rechtdoor.');
  mc('B.9.2', 'v', 'Wat weet je over de krachten op hem?', 'De luchtweerstand is even groot als de zwaartekracht.', ['De zwaartekracht is groter dan de luchtweerstand.', 'Er werkt geen zwaartekracht meer op hem.', 'De luchtweerstand is groter dan de zwaartekracht.'],
    'Bij een constante snelheid is de resulterende kracht nul. De luchtweerstand omhoog is dan even groot als de zwaartekracht omlaag.', { ctx: 'Een parachutist valt met een constante snelheid naar beneden.' });
  mc('B.9.6', 't', 'Waarom zie je in kranen en bruggen veel driehoeken?', 'Een driehoek verandert niet van vorm als je erop duwt.', ['Driehoeken gebruiken het meeste materiaal.', 'Driehoeken zijn mooier om te zien.', 'In een driehoek kan de wind beter doorwaaien.'],
    'Een vierkant van staven kan scheef worden geduwd. Een driehoek is een stabiele vorm. Daarom maak je constructies stevig met schoren.');
  mc('B.9.7', 'b', 'Welke verbinding kun je niet meer losmaken zonder iets kapot te maken?', 'Lassen', ['Schroeven', 'Een bout en moer', 'Een klemverbinding'],
    'Lassen, solderen, lijmen en klinken zijn vaste verbindingen. Schroeven en bouten zijn losneembaar.');
  mc('B.9.7', 't', 'Welke verbinding gebruik je bij een deur die open en dicht moet kunnen?', 'Een scharnier', ['Een lijmverbinding', 'Een lasverbinding', 'Een spijker'],
    'Een scharnier is een beweegbare verbinding. Het houdt de deur vast, maar laat hem draaien.');
  mc('A.3.2', 't', 'Wat gebruik je het best voor een eerste prototype?', 'Karton, papier en plakband', ['Staal en lasapparatuur', 'Beton en een bekisting', 'Massief eikenhout en een zaagmachine'],
    'Een eerste prototype moet snel en goedkoop te maken zijn, zodat je het makkelijk kunt aanpassen.', { ctx: 'Je wilt snel testen of je ontwerp voor een brug van papier werkt.' });
  mc('A.2.1', 't', 'Wat is de volgende stap in de ontwerpcyclus?', 'Het ontwerp verbeteren en opnieuw testen', ['Het product meteen in de winkel verkopen', 'Stoppen, want het ontwerp is mislukt', 'Een nieuw programma van eisen bedenken voor een ander product'],
    'De ontwerpcyclus is een kringloop: na het testen evalueer je en verbeter je het ontwerp, tot het aan de eisen voldoet.', { ctx: 'Je bouwt een prototype en test het. Het werkt niet goed.' });
  mc('B.10.3', 't', 'Waarom zien we vanaf de aarde altijd dezelfde kant van de maan?', 'De maan draait in dezelfde tijd om haar as als om de aarde.', ['De maan draait helemaal niet om haar as.', 'De andere kant van de maan wordt nooit door de zon verlicht.', 'De aarde staat altijd tussen de zon en de maan.'],
    'De maan doet ongeveer 27 dagen over één rondje om de aarde en ook over één draai om haar as. Daardoor blijft dezelfde kant naar ons toe gekeerd.');
  mc('B.10.2', 'b', 'Welke planeet staat het dichtst bij de zon?', 'Mercurius', ['Venus', 'Mars', 'Jupiter'],
    'De volgorde vanaf de zon is: Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus.');
  jo('B.7.5', JO, [['Als je een ballon over je haar wrijft, kan de ballon daarna papiersnippers aantrekken.', true], ['Twee voorwerpen met dezelfde lading trekken elkaar aan.', false], ['Een vonk bij het aanraken van een deurklink komt door statische elektriciteit.', true]],
    'Door wrijven gaan elektronen van het ene voorwerp naar het andere. Gelijke ladingen stoten elkaar af, tegengestelde ladingen trekken elkaar aan.');
  jo('B.8.1', JO, [['Licht beweegt in rechte lijnen.', true], ['De maan is een lichtbron.', false], ['Een schaduw ontstaat achter een voorwerp dat het licht tegenhoudt.', true]],
    'De maan geeft zelf geen licht; ze weerkaatst zonlicht. Omdat licht rechtdoor gaat, ontstaat er achter een voorwerp een schaduw.');
  jo('B.2.5', JO, [['Witte bloedcellen ruimen ziekteverwekkers op.', true], ['Een vaccin bevat een verzwakte of dode ziekteverwekker, of een deel ervan.', true], ['Antibiotica helpen goed tegen griep, want dat is een virus.', false]],
    'Antibiotica werken alleen tegen bacteriën, niet tegen virussen zoals griep. Een vaccin leert je afweer de ziekteverwekker herkennen.');
  vo('B.2.2', 'Zet de weg van zuurstof in je lichaam in de goede volgorde.', ['Neus of mond', 'Luchtpijp', 'Longblaasjes', 'Bloed', 'Spieren en organen'],
    'Via de luchtwegen komt zuurstof in de longblaasjes. Daar gaat het in het bloed, dat het naar alle cellen brengt.');

  // ===== Uitbreiding 11-12: elk doel minstens 4 vragen =====
  vo('A.1.1', 'Zet de fasen van de onderzoekscyclus in de goede volgorde.', ['Een vraag bedenken over iets wat je opvalt', 'Een verwachting (hypothese) opschrijven', 'Het experiment opzetten en uitvoeren', 'De resultaten verwerken en een conclusie trekken', 'Presenteren en terugkijken'],
    'Eerst verwonder je je en stel je een vraag. Dan voorspel je, test je eerlijk, trek je een conclusie en laat je zien wat je hebt ontdekt.');
  mc('A.1.1', 't', 'Welke onderzoeksmethode past het best?',
    'Een experiment met planten die alleen verschillen in de hoeveelheid licht', ['Een enquête onder tuinders over hoe hun planten groeien', 'In een boek opzoeken hoe hoog deze plant meestal wordt', 'Eén plant een week lang in het licht zetten en elke dag bekijken en meten'],
    'Bij een eerlijk experiment verander je maar één ding (de hoeveelheid licht) en houd je de rest gelijk: zelfde soort, water, potgrond en temperatuur.', { ctx: 'Je wilt weten of een plant sneller groeit bij meer licht.' });
  mc('A.2.2', 't', 'Welke eis gaat over de vorm, en niet over het materiaal?',
    'De beker mag niet omvallen als hij op tafel staat.', ['De beker mag niet breken als hij valt.', 'De beker moet in de vaatwasser kunnen.', 'De beker mag geen schadelijke stoffen afgeven.'],
    'Niet omvallen los je op met de vorm: een brede, zware onderkant. Breken, vaatwasser en schadelijke stoffen gaan over de keuze van het materiaal.', { ctx: 'Je ontwerpt een drinkbeker voor peuters.' });
  mc('A.3.2', 'b', 'Welk materiaal is het meest geschikt?',
    'Karton en plakband', ['Staal en bouten', 'Beton en ijzer', 'Glas en lijm'],
    'Een eerste prototype moet snel te maken en makkelijk aan te passen zijn. Karton is daar ideaal voor.', { ctx: 'Je maakt een eerste prototype van een brug om je idee te testen.' });
  mc('A.3.2', 'v', 'Welk materiaal past het best?', 'Kurk of piepschuim', ['Bakstenen', 'IJzeren platen', 'Natte klei'],
    'Kurk en piepschuim zijn licht en hebben een kleine dichtheid, zodat ze drijven. Ze zijn ook makkelijk te snijden, handig voor een prototype.', { ctx: 'Je bouwt een klein prototype van een vlot dat moet blijven drijven.' });
  mc('B.1.1', 'v', 'Wat kan deze cel daardoor niet?', 'Zich delen', ['Zuurstof vervoeren', 'Door de bloedvaten stromen', 'Energie gebruiken'],
    'De celkern bevat het erfelijk materiaal dat nodig is voor celdeling. Rode bloedcellen kunnen zich dus niet delen; ze worden steeds opnieuw gemaakt in het beenmerg.', { ctx: 'Een rode bloedcel van de mens heeft geen celkern.' });
  mc('B.1.2', 't', 'Waarom zijn de wanden van de haarvaten (capillairen) heel dun?',
    'Zo kunnen stoffen makkelijk tussen het bloed en de cellen worden uitgewisseld.', ['Zo kan het bloed er met hoge druk en grote snelheid doorheen stromen.', 'Zo kunnen de haarvaten makkelijk uitrekken bij sporten.', 'Zo blijft het bloed in de haarvaten warm.'],
    'Vorm past bij functie: door een wand van één cellaag dik gaan zuurstof, voedingsstoffen en afvalstoffen snel naar en uit de cellen. Hoge druk zit juist in de slagaders, die dikke, stevige wanden hebben.');
  mc('B.1.3', 'b', 'Een walvis is een zoogdier en geen vis. Welk kenmerk laat dat zien?',
    'Hij ademt met longen en zoogt zijn jongen.', ['Hij leeft in zee en zwemt met zijn staart.', 'Hij heeft vinnen en een gladde huid.', 'Hij eet plankton of kleine visjes.'],
    'Bij het indelen kijk je naar kenmerken als ademhaling en voortplanting, niet naar waar een dier leeft.');
  mc('B.2.1', 'v', 'Waarom houdt de muis het in de eerste pot langer vol?', 'De plant maakt in het licht zuurstof, die de muis gebruikt.', ['De plant neemt de warmte van de muis op.', 'De muis eet de bladeren van de plant op en krijgt zo zuurstof binnen.', 'De plant haalt zuurstof uit de glazen wand.'],
    'Bij fotosynthese maakt de plant met licht, water en koolstofdioxide glucose en zuurstof. De muis ademt die zuurstof in en ademt koolstofdioxide uit, die de plant weer gebruikt.', { ctx: 'In een afgesloten glazen pot staan een plantje en een muis, in het licht. In een tweede pot zit alleen een muis.' });
  mc('B.2.3', 'v', 'Welke voedingsstof levert de pasta vooral?', 'Koolhydraten, als brandstof', ['Eiwitten, als bouwstof', 'Vitamines, als beschermende stof', 'Mineralen, als bouwstof voor botten'],
    'Pasta bestaat vooral uit zetmeel, een koolhydraat. Koolhydraten zijn brandstof en leveren energie voor het sporten.', { ctx: 'Een sporter eet de avond voor een lange wedstrijd veel pasta.' });
  mc('B.2.3', 't', 'Waarom is het belangrijk om genoeg vezels te eten?',
    'Vezels zorgen voor een goede darmwerking.', ['Vezels leveren de meeste energie.', 'Vezels maken je botten sterk.', 'Vezels vervoeren zuurstof in het bloed naar je spieren.'],
    'Vezels uit volkorenproducten, groente en fruit worden niet verteerd, maar houden de darmen goed werkend.');
  mc('B.2.4', 'v', 'Wat doen de biceps en de triceps dan?', 'De biceps trekt samen, de triceps ontspant.', ['De triceps trekt samen, de biceps ontspant.', 'Beide spieren trekken tegelijk samen.', 'De biceps duwt de onderarm omhoog.'],
    'Een spier kan alleen trekken. Bij buigen trekt de biceps samen en wordt de triceps uitgerekt. Bij strekken is het andersom.', { ctx: 'Je buigt je arm bij de elleboog.' });
  mc('B.2.5', 'b', 'Hoe helpt een vaccinatie je lichaam?',
    'Je afweersysteem maakt alvast antistoffen, zodat het de ziekteverwekker later snel herkent.', ['Het vaccin doodt meteen alle bacteriën en virussen in je lichaam.', 'Het vaccin werkt als een antibioticum dat alle virussen in je bloed meteen doodt.', 'Je kunt daarna nooit meer ziek worden, ook niet van andere ziektes.'],
    'Een vaccin bevat een onschadelijke vorm of een stukje van de ziekteverwekker. Je lichaam leert die herkennen.');
  mc('B.3.2', 'v', 'Wat is voor hen het belangrijkste signaal om te vertrekken?', 'De dagen worden korter.', ['De eerste sneeuw valt.', 'De bladeren vallen van de bomen.', 'Het gaat harder waaien.'],
    'Vogels reageren vooral op de daglengte. Zo vertrekken ze op tijd, nog voordat het voedsel echt schaars wordt of het gaat sneeuwen.', { ctx: 'Veel trekvogels vertrekken in de herfst naar het zuiden.' });
  mc('B.3.3', 'v', 'Waarom is dat een aanpassing aan de kou?', 'Via kleine oren verliest hij minder warmte.', ['Met kleine oren hoort hij beter onder het ijs.', 'Kleine oren kunnen nooit bevriezen.', 'Kleine oren maken hem sneller in het water.'],
    'Hoe kleiner het oppervlak van uitstekende lichaamsdelen, hoe minder warmte een dier verliest. Dieren in warme gebieden, zoals de woestijnvos, hebben juist grote oren.', { ctx: 'Een ijsbeer heeft kleine oren.' });
  mc('B.4.1', 'b', 'Wat is bestuiving bij planten?',
    'Stuifmeel komt op de stamper van een bloem terecht.', ['Een zaadje valt uit de vrucht op de grond.', 'De plant krijgt via de bladeren water van de regen.', 'De bloem gaat in de ochtend open in de zon.'],
    'Insecten of de wind brengen stuifmeel naar de stamper. Daarna kan de bevruchting plaatsvinden.');
  mc('B.4.2', 't', 'Hoe heet dat?',
    'Uitwendige bevruchting', ['Inwendige bevruchting', 'Ongeslachtelijke voortplanting', 'Bestuiving'],
    'Uitwendige bevruchting gebeurt vooral in het water. Daarom leggen deze dieren veel eitjes: de kans dat één eitje uitgroeit tot een volwassen kikker, is klein.', { ctx: 'Kikkers leggen hun eitjes in het water, waar ze buiten het lichaam worden bevrucht.' });
  mc('B.4.3', 'v', 'Waarom hebben geslachtscellen maar de helft van het aantal chromosomen?', 'Bij de bevruchting ontstaat dan weer een cel met het volledige aantal (46).', ['Zo blijven geslachtscellen klein genoeg om te kunnen zwemmen.', 'Zo erft een kind alleen de eigenschappen van de moeder.', 'Zo kan een eicel zich zonder bevruchting delen.'],
    'Een eicel (23) en een zaadcel (23) versmelten bij de bevruchting. Zo heeft de bevruchte eicel weer 46 chromosomen: de helft van de moeder, de helft van de vader.');
  mc('B.5.1', 'b', 'Hoe krijgt een ongeboren baby voedsel en zuurstof?',
    'Via de placenta en de navelstreng, uit het bloed van de moeder', ['Via de eigen longen, die al in de buik ademen', 'Door vruchtwater te drinken en te verteren', 'Via een buisje dat rechtstreeks vanuit de maag van de moeder komt'],
    'In de placenta gaan voedingsstoffen en zuurstof van het bloed van de moeder naar het bloed van de baby. De longen werken pas na de geboorte.');
  mc('B.5.1', 'b', 'Waar nestelt een bevruchte eicel zich bij de mens?',
    'In het baarmoederslijmvlies', ['In de wand van de eierstok', 'In de eileider', 'In de vagina'],
    'De bevruchting gebeurt meestal in de eileider. Daarna reist het embryo naar de baarmoeder en nestelt zich in het slijmvlies. Daar groeit later ook de placenta.');
  vo('B.5.2', 'Zet de ontwikkeling van een boon in de goede volgorde.', ['Het zaad neemt water op en zwelt', 'Het worteltje komt naar buiten', 'Het stengeltje met de eerste blaadjes groeit omhoog', 'De plant krijgt bloemen', 'Er groeien peulen met nieuwe zaden'],
    'Eerst kiemt het zaad: het zwelt en maakt een wortel. Daarna groeit de plant, bloeit hij en vormt hij nieuwe zaden.');
  mc('B.5.2', 't', 'Waarom?',
    'Het kiemen gaat op de eigen voedselvoorraad; daarna is licht nodig voor fotosynthese.', ['Zaden hebben licht nodig om water uit de grond op te nemen.', 'In het donker is het te koud, waardoor de plant langzaam groeit.', 'In het donker is er geen zuurstof in de grond, dus kan de plant niet goed ademen.'],
    'Het zaad bevat reservevoedsel. Als dat op is, moet de plant zelf voedsel maken, en daarvoor is licht nodig.', { ctx: 'Een boon kiemt ook in het donker, maar het kiemplantje groeit daarna slecht.' });
  vo('B.5.3', 'Zet de ontwikkeling van een kikker in de goede volgorde.', ['Eitjes (kikkerdril)', 'Kikkervisje met kieuwen', 'Kikkervisje met pootjes', 'Jonge kikker met een staartje', 'Volwassen kikker'],
    'Een kikker maakt een gedaanteverwisseling door: van waterdier met kieuwen naar landdier met longen.');
  mc('B.5.4', 'b', 'Welk dier zorgt niet voor zijn eieren of jongen?',
    'De bruine kikker', ['De koolmees', 'De kat', 'De pinguïn'],
    'De bruine kikker legt veel eitjes en laat ze achter. Vogels en zoogdieren zorgen voor hun jongen en krijgen er minder.');
  mc('B.5.5', 't', 'Wat is de beste verklaring?',
    'Ook omgevingsfactoren, zoals voeding en ziekte, bepalen hoe lang je wordt.', ['Eeneiige tweelingen hebben toch een beetje verschillende genen.', 'Lengte is helemaal niet erfelijk, dus het is puur toeval.', 'De langste van de twee heeft meer chromosomen gekregen.'],
    'Aanleg en omgeving werken samen. De aanleg geeft de mogelijkheden, de omgeving bepaalt mee wat ervan terechtkomt.', { ctx: 'Een eeneiige tweeling heeft dezelfde erfelijke aanleg. Toch is de een als volwassene 4 cm langer.' });
  jo('B.5.5', JO, [['Je oogkleur is vooral erfelijk bepaald.', true], ['Een spier die je traint, wordt sterker: dat is een invloed van de omgeving.', true], ['Wat je in je leven leert, geef je via je genen door aan je kinderen.', false]],
    'Aangeleerde eigenschappen worden niet erfelijk doorgegeven. Een getrainde spier of een geleerde taal zit niet in je geslachtscellen.');
  mc('B.6.1', 'b', 'Welk materiaal geleidt warmte het best?',
    'Koper', ['Hout', 'Piepschuim', 'Wol'],
    'Metalen zoals koper geleiden warmte goed. Hout, piepschuim en wol zijn isolatoren.');
  jo('B.6.1', JO, [['Glas is doorzichtig en breekbaar.', true], ['Alle metalen worden aangetrokken door een magneet.', false], ['Rubber geleidt geen elektrische stroom.', true]],
    'Alleen ijzer, nikkel en kobalt (en staal) worden door een magneet aangetrokken. Koper en aluminium niet.');
  mc('B.6.2', 't', 'Waarom is de handgreep van een steelpan vaak van kunststof en niet van metaal?',
    'Kunststof geleidt warmte slecht, dus de handgreep wordt niet heet.', ['Kunststof is sterker dan metaal.', 'Kunststof kan niet smelten.', 'Kunststof is zwaarder dan metaal, zodat de pan stevig op het fornuis staat.'],
    'De pan zelf is van metaal, omdat die de warmte goed moet doorgeven. De handgreep moet juist koel blijven.');
  mc('B.6.3', 't', 'Een beslagen spiegel na het douchen: welke faseovergang zie je?',
    'Condenseren: waterdamp wordt water', ['Verdampen: water wordt waterdamp', 'Stollen: water wordt ijs', 'Smelten: ijs wordt water'],
    'Warme waterdamp raakt de koude spiegel, koelt af en wordt weer vloeibaar water: kleine druppeltjes. Waterdamp zelf is onzichtbaar.');
  mc('B.6.4', 't', 'Waarom zet een stof meestal uit als hij warmer wordt?',
    'De moleculen bewegen sneller en komen gemiddeld verder van elkaar.', ['De moleculen worden zelf groter als ze warm worden.', 'Er komen bij verwarmen extra moleculen bij in de stof.', 'De moleculen worden lichter en stijgen daardoor op.'],
    'De moleculen zelf veranderen niet. Ze bewegen alleen heftiger en hebben daardoor meer ruimte nodig.');
  jo('B.7.1', 'Duurzame en fossiele energie. Klopt het?', [
    ['Zonne-energie raakt op menselijke tijdschaal niet op.', true],
    ['Aardgas is ontstaan uit resten van planten en dieren van miljoenen jaren geleden.', true],
    ['Kernenergie is een fossiele brandstof.', false],
    ['Bij het verbranden van biomassa komt geen koolstofdioxide vrij.', false]],
    'Kernenergie komt uit uranium, niet uit fossiele resten. Biomassa geeft bij verbranding wel koolstofdioxide; de planten namen die wel eerst op tijdens hun groei.');
  mc('B.7.1', 't', 'Welke energievorm zit opgeslagen in een opgewonden veer?',
    'Veerenergie (elastische energie)', ['Chemische energie (in stoffen)', 'Kernenergie', 'Stralingsenergie (licht)'],
    'Als de veer terugspringt, wordt de veerenergie omgezet in bewegingsenergie, bijvoorbeeld in een opwindautootje.');
  mc('B.7.2', 't', 'Wat gebeurt er met de bewegingsenergie als een fietser remt?',
    'Die wordt in de remmen omgezet in warmte.', ['Die verdwijnt.', 'Die wordt omgezet in elektrische energie.', 'Die wordt opgeslagen in de banden.'],
    'Energie gaat nooit verloren, maar wordt omgezet. Voel maar aan een velg na een lange afdaling: die is warm.');
  mc('B.7.3', 't', 'Waarom voelt een metalen leuning in de winter kouder aan dan een houten leuning, terwijl ze even koud zijn?',
    'Metaal geleidt warmte goed en voert de warmte van je hand snel af.', ['Metaal is altijd kouder dan hout, ook als ze dezelfde temperatuur hebben.', 'Hout maakt zelf een beetje warmte, metaal doet dat niet.', 'Metaal trekt de kou aan en geeft die door aan je hand.'],
    'Beide hebben dezelfde temperatuur. Je voelt hoe snel warmte uit je hand wegstroomt, en dat gaat bij een goede geleider zoals metaal veel sneller. Kou is geen stof die je aantrekt.');
  mc('B.7.5', 'b', 'Hoe komt dat?',
    'De ballon is elektrisch geladen door het wrijven.', ['De ballon is door het wrijven magnetisch geworden.', 'Er is door het wrijven een kleverig laagje op de ballon gekomen.', 'De ballon is door het wrijven warm geworden.'],
    'Bij wrijven gaan er elektronen van je haar naar de ballon. Dat heet statische elektriciteit.', { ctx: 'Je wrijft een ballon over je haar. Daarna blijft de ballon tegen de muur plakken.' });
  mc('B.7.7', 't', 'Hoe kun je een elektromagneet sterker maken?',
    'Meer windingen om de kern of een grotere stroom', ['Een kern van plastic in plaats van ijzer gebruiken', 'Minder windingen om de kern en een dunnere draad', 'De stroom kleiner maken en de kern weghalen'],
    'Hoe meer windingen en hoe groter de stroom, hoe sterker het magnetisch veld. Een kern van ijzer versterkt het nog meer.');
  mc('B.7.8', 't', 'Wat voor systeem is dit?',
    'Een regelsysteem met terugkoppeling', ['Een stuursysteem zonder sensor', 'Een energiebron', 'Een parallelschakeling'],
    'De thermostaat meet de temperatuur (sensor) en past de verwarming daarop aan. Die terugkoppeling maakt het een regelsysteem.', { ctx: 'Een thermostaat zet de verwarming aan als het te koud is en uit als het warm genoeg is.' });
  mc('B.8.2', 'v', 'Hoe snel wordt de afstand tussen jou en je spiegelbeeld kleiner?', '2 meter per seconde', ['1 meter per seconde', '0,5 meter per seconde', 'De afstand blijft gelijk'],
    'Je spiegelbeeld staat steeds even ver achter de spiegel als jij ervoor. Loop jij 1 meter naar de spiegel toe, dan schuift je spiegelbeeld ook 1 meter naar de spiegel toe. De afstand tussen jullie wordt dus elke seconde 2 meter kleiner.', { ctx: 'Je loopt met 1 meter per seconde recht op een spiegel af.' });
  mc('B.8.3', 't', 'Waarom zie je een tomaat als rood?',
    'De tomaat weerkaatst rood licht en neemt de andere kleuren op.', ['De tomaat maakt zelf rood licht, net als een lamp.', 'De tomaat neemt rood licht op en weerkaatst de rest.', 'De tomaat weerkaatst alle kleuren licht evenveel.'],
    'Wit licht bestaat uit alle kleuren. Een voorwerp heeft de kleur van het licht dat het weerkaatst.');
  mc('B.8.3', 'b', 'Welke drie kleuren licht zijn de primaire kleuren?',
    'Rood, groen en blauw', ['Rood, geel en blauw', 'Geel, cyaan en magenta', 'Wit, zwart en grijs'],
    'Met rood, groen en blauw licht maak je alle kleuren, zoals op een beeldscherm. Rood, geel en blauw zijn de grondkleuren bij verf.');
  mc('B.8.2', 'b', 'Welk lichtverschijnsel is dat?',
    'Terugkaatsing (spiegeling)', ['Breking van het licht', 'Schaduw', 'Verstrooiing'],
    'Het wateroppervlak werkt als een vlakke spiegel: het licht kaatst terug. Bij breking gaat het licht het water in en verandert van richting.', { ctx: 'Je ziet een boom op zijn kop in een stille vijver.' });
  mc('B.8.4', 't', 'Een zwembad lijkt minder diep dan het echt is. Wat is de oorzaak?',
    'Breking van licht bij het wateroppervlak', ['Weerkaatsing op de bodem', 'De blauwe kleur van het water', 'Schaduwen op de bodem'],
    'Het licht van de bodem breekt bij het wateroppervlak. Je ogen volgen de lichtstraal recht terug, waardoor de bodem hoger lijkt.');
  mc('B.8.5', 't', 'Wat zie je?',
    'Een vergroot, rechtopstaand beeld', ['Een verkleind, omgekeerd beeld', 'Een vergroot, omgekeerd beeld', 'Helemaal geen beeld'],
    'Binnen het brandpunt geeft een bolle lens een vergroot, rechtopstaand beeld. Verder weg wordt het beeld omgekeerd.', { ctx: 'Je houdt een vergrootglas (bolle lens) dicht boven een tekst, binnen het brandpunt.' });
  mc('B.9.2', 'v', 'Een boek ligt stil op tafel. Welke uitspraak klopt?', 'De tafel duwt even hard omhoog als de zwaartekracht omlaag trekt.', ['Er werken helemaal geen krachten op het boek.', 'Alleen de zwaartekracht werkt op het boek.', 'De zwaartekracht is groter, maar de tafel is te stevig.'],
    'Een voorwerp in rust heeft een resulterende kracht van nul. De zwaartekracht trekt het boek omlaag en de tafel duwt met een even grote kracht omhoog.');
  mc('B.9.3', 'b', 'Is er dan een resulterende kracht?',
    'Ja, want de richting van de beweging verandert.', ['Nee, want de snelheid blijft gelijk.', 'Nee, want de fietser trapt niet harder.', 'Ja, maar alleen als hij remt.'],
    'Voor een verandering van richting is ook een kracht nodig. In een bocht levert de wrijving van de banden met de weg die kracht.', { ctx: 'Een fietser rijdt met gelijke snelheid door een bocht.' });
  mc('B.9.6', 't', 'Waarom zie je in hijskranen en hoogspanningsmasten veel driehoeken?',
    'Een driehoek is een stevige vorm die niet scheef kan worden getrokken.', ['Driehoeken zijn lichter dan rechthoeken van hetzelfde staal.', 'Driehoeken hebben geen bouten of lassen nodig om vast te zitten.', 'Driehoeken vangen minder wind, zodat de mast niet omwaait.'],
    'Een rechthoek kan scheef worden gedrukt tot een parallellogram. Een driehoek houdt zijn vorm.');
  mc('B.9.7', 'v', 'Welke verbinding past daar het best bij?', 'Een schroefverbinding', ['Een lijmverbinding', 'Een spijkerverbinding', 'Een lasverbinding'],
    'Een schroef kun je losdraaien zonder dat iets kapotgaat. Lijm, spijkers en lassen zijn (bijna) vaste verbindingen.', { ctx: 'Een kast uit een bouwpakket moet je bij een verhuizing weer uit elkaar kunnen halen.' });

  // ===== Extra bronvragen (11-12): grafieken, tabellen en schakelingen, zoals in de toets =====
  const thee = { fig: fig({ grafiek: 'lijn', titel: 'Afkoelen van een kop thee', x: [0, 5, 10, 15, 20, 25, 30], reeksen: [{ naam: 'temperatuur', y: [80, 62, 50, 42, 36, 32, 29] }], yMin: 0, yMax: 100, yStap: 20, eenheid: '°C', xLabel: 'tijd in minuten' },
    'Lijngrafiek: een kop thee koelt af van 80 °C bij 0 minuten naar 62 °C na 5, 50 °C na 10, 42 °C na 15, 36 °C na 20, 32 °C na 25 en 29 °C na 30 minuten.', 'Metingen in een kamer van 20 °C (voorbeeldgegevens)') };
  fmc('A.3.3', 'b', 'Hoeveel graden is de thee afgekoeld in de eerste 10 minuten?', '30 °C', ['50 °C', '20 °C', '10 °C'], thee,
    'Bij 0 minuten is de thee 80 °C, na 10 minuten 50 °C. 80 − 50 = 30 °C.');
  fmc('A.3.3', 't', 'In welke periode koelt de thee het snelst af?', 'In de eerste 5 minuten', ['Tussen 10 en 15 minuten', 'Tussen 25 en 30 minuten', 'Overal even snel'], thee,
    'In de eerste 5 minuten daalt de temperatuur 18 °C, later steeds minder. Hoe groter het verschil met de kamer, hoe sneller het afkoelen gaat.');
  fmc('B.7.3', 't', 'Welke temperatuur krijgt de thee als je heel lang wacht?', 'Ongeveer de temperatuur van de kamer, 20 °C', ['0 °C, het vriespunt van water', 'Hij blijft rond 29 °C, want de kop houdt de warmte vast', 'Een temperatuur onder die van de kamer'], thee,
    'De thee geeft warmte af aan de omgeving tot het verschil weg is. Dan heeft de thee dezelfde temperatuur als de kamer.');

  const app = { fig: fig({ grafiek: 'staaf', titel: 'Stroomverbruik per jaar', labels: ['koelkast', 'wasmachine', 'televisie', 'laptop'], waarden: [200, 150, 100, 30], yMax: 250, yStap: 50, eenheid: 'kWh' },
    'Staafgrafiek van het stroomverbruik per jaar: koelkast 200 kWh, wasmachine 150 kWh, televisie 100 kWh, laptop 30 kWh.', 'Voorbeeldgegevens van één huishouden') };
  fmc('B.7.4', 't', 'Een kWh kost €0,30. Wat kost de stroom voor de koelkast per jaar?', '€60', ['€6', '€600', '€20'], app,
    '200 kWh × €0,30 = €60.');
  fmc('B.7.4', 'v', 'Hoeveel procent van het verbruik van deze vier apparaten komt voor rekening van de koelkast?', 'Ongeveer 42%', ['Ongeveer 25%', 'Ongeveer 50%', 'Ongeveer 20%'], app,
    'Samen is het 200 + 150 + 100 + 30 = 480 kWh. 200 : 480 is ongeveer 0,42, dus ongeveer 42%.');

  const kS = { fig: fig({ grafiek: 'kring', soort: 'serie', open: ['S1'] }, 'Schakeling met een batterij, een open schakelaar S1 en twee lampjes L1 en L2 achter elkaar in één kring.') };
  fmc('B.7.6', 'b', 'Schakelaar S1 staat open. Welke lampjes branden?', 'Geen van beide lampjes', ['Alleen lampje L1', 'Alleen lampje L2', 'Allebei de lampjes'], kS,
    'In een serieschakeling is er maar één weg voor de stroom. Is die ergens onderbroken, dan branden alle lampjes niet.');
  const kP = { fig: fig({ grafiek: 'kring', soort: 'parallel', lampen: 2, open: ['S2'] }, 'Schakeling met een batterij, een gesloten schakelaar S1 en twee lampjes L1 en L2 naast elkaar. Schakelaar S2 bij lampje L2 staat open.') };
  fmc('B.7.6', 't', 'Welke lampjes branden in deze schakeling?', 'Alleen L1', ['Alleen L2', 'Geen van beide lampjes', 'Allebei'], kP,
    'L1 en L2 staan parallel: elk lampje heeft een eigen weg. S2 onderbreekt alleen de weg door L2. S1 is dicht, dus L1 brandt.');
  const kH = { fig: fig({ grafiek: 'kring', soort: 'parallel', lampen: 3, open: ['S1'] }, 'Schakeling met een batterij, een open schakelaar S1 in de hoofdleiding en drie lampjes L1, L2 en L3 naast elkaar. Schakelaar S2 bij lampje L2 is gesloten.') };
  fmc('B.7.6', 't', 'Schakelaar S1 in de hoofdleiding staat open. Welke lampjes branden?', 'Geen enkel lampje', ['Alleen L2', 'L1 en L3', 'Alle drie'], kH,
    'Alle stroom moet door de hoofdleiding. Staat S1 open, dan kan er nergens stroom lopen.');

  const hb3 = { fig: fig({ grafiek: 'hefboom', gewichten: [{ pos: -2, kg: 6 }, { pos: 4, kg: 3 }] }, 'Een wip met het draaipunt in het midden. Links zit 6 kg aan gaatje 2, rechts zit 3 kg aan gaatje 4.') };
  fmc('B.9.5', 't', 'Wat doet deze wip?', 'Hij blijft in evenwicht.', ['De linkerkant gaat omlaag.', 'De rechterkant gaat omlaag.', 'Dat kun je niet weten zonder de lengte van de plank.'], hb3,
    'Links: 6 × 2 = 12. Rechts: 3 × 4 = 12. Beide kanten draaien even hard, dus de wip is in evenwicht.');
  const hb4 = { fig: fig({ grafiek: 'hefboom', gewichten: [{ pos: -3, kg: 4 }] }, 'Een wip met het draaipunt in het midden. Links zit 4 kg aan gaatje 3. Rechts zit nog niets.') };
  fmc('B.9.5', 'v', 'Je zet rechts een gewicht van 6 kg vast. Aan welk gaatje maak je het vast voor evenwicht?', 'Gaatje 2', ['Gaatje 3', 'Gaatje 4', 'Gaatje 1'], hb4,
    'Links: 4 × 3 = 12. Rechts moet ook 12 zijn: 6 × 2 = 12. Dus gaatje 2.');

  const sloot = { fig: fig({ grafiek: 'web', knopen: [{ n: 'algen', x: 110, y: 280 }, { n: 'waterplanten', x: 330, y: 280 }, { n: 'watervlo', x: 110, y: 165 }, { n: 'slak', x: 330, y: 165 }, { n: 'stekelbaars', x: 220, y: 90 }, { n: 'reiger', x: 220, y: 30 }], pijlen: [['algen', 'watervlo'], ['waterplanten', 'slak'], ['watervlo', 'stekelbaars'], ['slak', 'stekelbaars'], ['stekelbaars', 'reiger']] },
    'Voedselweb in een sloot: algen worden gegeten door watervlooien, waterplanten door slakken, watervlooien en slakken door de stekelbaars, en de stekelbaars door de reiger.') };
  fmc('B.1.4', 'b', 'Welke organismen in dit voedselweb zijn producenten?', 'Algen en waterplanten', ['Watervlooien en slakken', 'Alleen de reiger', 'De stekelbaars en de reiger'], sloot,
    'Producenten maken zelf voedsel met zonlicht (fotosynthese). Dat zijn hier de algen en de waterplanten.');
  fmc('B.2.6', 't', 'Alle stekelbaarzen verdwijnen uit de sloot. Wat gebeurt er dan eerst met de watervlooien?', 'Ze nemen in aantal toe.', ['Ze nemen in aantal af.', 'Er verandert niets.', 'Ze gaan waterplanten eten.'], sloot,
    'De stekelbaars eet watervlooien. Zonder stekelbaars worden er minder watervlooien opgegeten, dus komen er eerst meer.');
  fmc('B.2.6', 'v', 'Alle stekelbaarzen verdwijnen. Wat gebeurt er waarschijnlijk met de reigers in deze sloot?', 'Ze vinden minder voedsel en gaan elders zoeken of nemen af.', ['Ze nemen toe, omdat er dan meer watervlooien in de sloot zijn.', 'Er verandert niets, want reigers eten algen.', 'Ze gaan slakken eten in plaats van vis.'], sloot,
    'In dit voedselweb eet de reiger alleen de stekelbaars. Valt die weg, dan heeft de reiger hier geen voedsel meer.');

  const hart = { fig: fig({ grafiek: 'lijn', titel: 'Hartslag van Noor', x: [0, 2, 4, 6, 8, 10, 12], reeksen: [{ naam: 'hartslag', y: [70, 72, 135, 148, 150, 105, 80] }], yMin: 40, yMax: 180, yStap: 20, eenheid: 'slagen per min.', xLabel: 'tijd in minuten (rennen van 2 tot 8 minuten)' },
    'Lijngrafiek van de hartslag: in rust 70 slagen per minuut, tijdens het rennen stijgend tot 150, na het rennen dalend tot 80 slagen per minuut.', 'Voorbeeldgegevens') };
  fmc('B.2.2', 't', 'Waarom stijgt de hartslag van Noor tijdens het rennen?', 'Haar spieren hebben meer zuurstof en glucose nodig.', ['Haar longen worden kleiner door de inspanning.', 'Haar bloed wordt dikker en stroomt langzamer.', 'Haar spieren maken zelf zuurstof aan.'], hart,
    'Bij inspanning verbranden de spiercellen meer glucose. Daarvoor is zuurstof nodig. Het hart pompt sneller om die aan te voeren.');
  fmc('A.3.3', 'b', 'Hoeveel slagen per minuut ging de hartslag omhoog, van rust tot het hoogste punt?', '80', ['150', '70', '45'], hart,
    'In rust is de hartslag 70, het hoogste punt is 150. 150 − 70 = 80 slagen per minuut.');

  const suiker = { tabel: { titel: 'Hoeveel suiker lost op in 100 g water?', kop: ['Temperatuur van het water', 'Suiker die oplost'], rijen: [['20 °C', '204 g'], ['40 °C', '238 g'], ['60 °C', '287 g'], ['80 °C', '362 g']] } };
  fmc('B.6.5', 't', 'Welke conclusie past bij de tabel?', 'Hoe warmer het water, hoe meer suiker erin oplost.', ['Suiker lost alleen op in warm water.', 'Bij 80 °C lost er twee keer zoveel suiker op als bij 20 °C.', 'De temperatuur heeft geen invloed.'], suiker,
    'De hoeveelheid stijgt van 204 g naar 362 g. Dat is meer, maar geen twee keer zoveel (dat zou 408 g zijn).');
  fmc('B.6.5', 'v', 'In 100 g water van 60 °C is 287 g suiker opgelost. Het water koelt af tot 20 °C. Wat gebeurt er?', 'Er komt 83 g suiker als kristallen uit de oplossing.', ['Alle 287 g suiker blijft gewoon opgelost in het afgekoelde water.', 'Alle suiker komt als kristallen terug op de bodem.', 'Het water verdampt tot er nog 204 g oplossing over is.'], suiker,
    'Bij 20 °C kan er maar 204 g opgelost blijven. 287 − 204 = 83 g kristalliseert uit.');

  const smelt2 = { tabel: { titel: 'Smeltpunt en kookpunt', kop: ['Stof', 'Smeltpunt', 'Kookpunt'], rijen: [['water', '0 °C', '100 °C'], ['alcohol', '−114 °C', '78 °C'], ['kwik', '−39 °C', '357 °C'], ['ijzer', '1538 °C', '2862 °C']] } };
  fmc('B.6.3', 't', 'Welke stof uit de tabel is bij −50 °C nog vloeibaar?', 'Alcohol', ['Water', 'Kwik', 'IJzer'], smelt2,
    'Een stof is vloeibaar tussen smeltpunt en kookpunt. Alleen alcohol smelt onder −50 °C (bij −114 °C). Kwik is bij −50 °C al vast.');
  fmc('B.6.3', 'v', 'Bij welke temperatuur is alcohol een gas, terwijl water nog vloeibaar is?', '90 °C', ['50 °C', '110 °C', '−10 °C'], smelt2,
    'Alcohol kookt bij 78 °C, water bij 100 °C. Tussen die twee temperaturen is alcohol een gas en water nog vloeibaar.');

  const fiets = { fig: fig({ grafiek: 'lijn', titel: 'Fietstocht van Sara', x: [0, 10, 20, 30, 40], reeksen: [{ naam: 'afstand', y: [0, 3, 6, 6, 10] }], yMin: 0, yMax: 12, yStap: 2, eenheid: 'km', xLabel: 'tijd in minuten' },
    'Afstand-tijdgrafiek: na 10 minuten 3 km, na 20 minuten 6 km, na 30 minuten nog steeds 6 km, na 40 minuten 10 km.') };
  fmc('A.3.3', 'b', 'Wat deed Sara tussen 20 en 30 minuten?', 'Ze stond stil.', ['Ze fietste het hardst.', 'Ze fietste terug naar huis.', 'Ze fietste heel langzaam bergop.'], fiets,
    'De afstand blijft 6 km. Er komt geen afstand bij, dus Sara stond stil.');
  fmc('B.9.3', 't', 'In welke periode fietste Sara het snelst?', 'Tussen 30 en 40 minuten', ['Tussen 0 en 10 minuten', 'Tussen 10 en 20 minuten', 'Tussen 20 en 30 minuten'], fiets,
    'Tussen 30 en 40 minuten legt ze 4 km af in 10 minuten. In de eerste twee periodes is dat 3 km. Hoe steiler de lijn, hoe hoger de snelheid.');

  const kiem = { fig: fig({ grafiek: 'staaf', titel: 'Gekiemde tuinkerszaadjes na 3 dagen', labels: ['5 °C', '15 °C', '25 °C', '35 °C'], waarden: [10, 70, 96, 40], yMax: 100, yStap: 20, eenheid: '%' },
    'Staafgrafiek: bij 5 °C is 10% van de zaadjes gekiemd, bij 15 °C 70%, bij 25 °C 96% en bij 35 °C 40%.', 'Proef met steeds 50 zaadjes op nat watten (voorbeeldgegevens)') };
  fmc('B.5.2', 't', 'Welke conclusie past bij deze proef?', 'Tuinkers kiemt het best rond 25 °C.', ['Hoe warmer, hoe beter tuinkers kiemt.', 'Tuinkers kiemt niet bij 5 °C.', 'De temperatuur maakt voor het kiemen niet uit.'], kiem,
    'Bij 25 °C kiemt het meeste. Bij 35 °C gaat het weer slechter, dus het is niet zo dat warmer altijd beter is. Bij 5 °C kiemt wel een klein deel.');
  fmc('A.1.2', 't', 'Wat moet bij alle bakjes in deze proef gelijk blijven?', 'Het soort zaad, de hoeveelheid water en het aantal zaadjes', ['De temperatuur', 'Alleen het aantal dagen', 'Niets, als je maar genoeg zaadjes in elk bakje gebruikt'], kiem,
    'Je verandert alleen de temperatuur. Al het andere houd je gelijk, anders weet je niet waardoor het verschil komt.');

  const veer = { tabel: { titel: 'Proef met een veer', kop: ['Massa aan de veer', 'Lengte van de veer'], rijen: [['0 g', '10 cm'], ['100 g', '12 cm'], ['200 g', '14 cm'], ['300 g', '16 cm']] } };
  fmc('B.9.1', 't', 'Hoe lang is de veer met 250 g eraan?', '15 cm', ['14 cm', '16 cm', '25 cm'], veer,
    'Per 100 g wordt de veer 2 cm langer, dus per 50 g 1 cm. Bij 250 g: 10 + 5 = 15 cm.');
  fmc('A.3.3', 'v', 'Hoe lang wordt de veer bij 500 g, als hij zich net zo blijft gedragen?', '20 cm', ['18 cm', '25 cm', '50 cm'], veer,
    'Per 100 g komt er 2 cm bij. 500 g geeft 10 cm erbij: 10 + 10 = 20 cm.');

  // ===== Toetsklaar-vragen (12-12): extra moeilijke vragen, vaak met een tabel =====
  mc('A.2.2', 'v', 'Welk ontwerp voldoet aan alle eisen?', 'Ontwerp Q', ['Ontwerp P', 'Ontwerp R', 'Ontwerp S'],
    'Ontwerp P is te zwaar, ontwerp R draagt te weinig en ontwerp S overspant de 40 cm niet. Alleen Q haalt alle drie de eisen.', { tabel: { titel: 'Testresultaten van vier bruggen. Eisen: minstens 2 kg dragen, hooguit 200 gram wegen, 40 cm overspannen.', kop: ['Ontwerp', 'Draagt', 'Weegt', 'Overspant'], rijen: [['P', '3 kg', '250 g', '40 cm'], ['Q', '2,5 kg', '180 g', '40 cm'], ['R', '1,5 kg', '120 g', '45 cm'], ['S', '4 kg', '190 g', '35 cm']] } });
  mc('A.2.1', 'v', 'Wat doe je volgens de ontwerpcyclus?', 'Je past het ontwerp aan en test het opnieuw.', ['Je past het programma van eisen aan, zodat het klopt.', 'Je presenteert het ontwerp toch als eindproduct.', 'Je begint met een heel nieuw probleem.'],
    'De ontwerpcyclus is een kringloop: na het testen verbeter je het ontwerp en test je opnieuw, tot het aan de eisen voldoet. De eisen zelf pas je niet zomaar aan.', { ctx: 'Je prototype haalt bij het testen één eis niet.' });
  mc('B.10.1', 'v', 'Waar op aarde is het dan winter?', 'Op het zuidelijk halfrond, bijvoorbeeld in Australië', ['Op het noordelijk halfrond, bijvoorbeeld in Canada en Rusland', 'Rond de evenaar, bijvoorbeeld in Singapore', 'Nergens, want rond 21 juni is het overal zomer'],
    'Door de schuine aardas is het noordelijk halfrond in juni naar de zon toe gekanteld en het zuidelijk halfrond ervan af. Als het bij ons zomer is, is het in Australië winter. Rond de evenaar zijn er nauwelijks seizoenen in temperatuur.', { ctx: 'Rond 21 juni staat de zon in Nederland het hoogst van het hele jaar.' });
  mc('B.10.3', 'v', 'Waarom kan een maansverduistering alleen bij volle maan plaatsvinden?', 'Alleen dan staat de aarde tussen de zon en de maan.', ['Alleen dan staat de maan tussen de zon en de aarde.', 'Alleen bij volle maan is de maan dicht genoeg bij de aarde.', 'Bij volle maan draait de maan het snelst om de aarde.'],
    'Bij een maansverduistering valt de schaduw van de aarde op de maan. Dat kan alleen als de aarde tussen zon en maan staat, en dat is bij volle maan. Staat de maan tussen zon en aarde, dan is het een zonsverduistering.');

  // ===== Vragen met meettabellen (12-12): lezen, rekenen en concluderen =====
  mc('B.7.3', 't', 'Wat kun je uit deze metingen concluderen?', 'Met een deksel koelt het water langzamer af.', ['Met een deksel koelt het water sneller af.', 'Beide bekers koelen even snel af.', 'Het water koelt elke 10 minuten evenveel af.'],
    'Na 30 minuten is het water met deksel 22 °C gezakt, zonder deksel 38 °C. Het deksel beperkt verdamping en stroming van warme lucht, dus het water houdt zijn warmte langer vast.', { tabel: { titel: 'Afkoelen van heet water in twee bekers (meetresultaten van een klas)', kop: ['Tijd', 'Beker met deksel', 'Beker zonder deksel'], rijen: [['0 min', '80 °C', '80 °C'], ['10 min', '71 °C', '62 °C'], ['20 min', '64 °C', '50 °C'], ['30 min', '58 °C', '42 °C']] } });
  mc('B.7.3', 'v', 'Waarom gaat het afkoelen in beide bekers steeds langzamer?', 'Hoe kleiner het verschil met de kamertemperatuur, hoe minder warmte er wegstroomt.', ['Het water raakt op, dus er is steeds minder water om af te koelen.', 'De thermometer wordt na een tijdje minder nauwkeurig.', 'De bekers worden zelf steeds warmer door het water.'],
    'Warmte stroomt van warm naar koud. Hoe groter het temperatuurverschil, hoe sneller dat gaat. Als het water bijna op kamertemperatuur is, gaat het afkoelen dus heel langzaam.', { tabel: { titel: 'Afkoelen van heet water in twee bekers (meetresultaten van een klas)', kop: ['Tijd', 'Beker met deksel', 'Beker zonder deksel'], rijen: [['0 min', '80 °C', '80 °C'], ['10 min', '71 °C', '62 °C'], ['20 min', '64 °C', '50 °C'], ['30 min', '58 °C', '42 °C']] } });
  mc('B.9.1', 'v', 'Hoe lang wordt de veer waarschijnlijk met 250 g eraan?', '15 cm', ['13 cm', '14 cm', '25 cm'],
    'Elke 100 g maakt de veer 2 cm langer. 250 g is 2,5 keer 100 g, dus 5 cm langer dan 10 cm: 15 cm. Het ligt precies tussen 14 cm (200 g) en 16 cm (300 g).', { tabel: { titel: 'Proef met een veer', kop: ['Massa aan de veer', 'Lengte van de veer'], rijen: [['0 g', '10 cm'], ['100 g', '12 cm'], ['200 g', '14 cm'], ['300 g', '16 cm']] } });
  mc('B.6.5', 'v', 'Je lost bij 80 °C zoveel suiker op als kan. Wat gebeurt er als de oplossing afkoelt tot 20 °C?', 'Er komt suiker uit de oplossing: er ontstaan kristallen.', ['Er kan juist meer suiker oplossen.', 'De suiker verdampt samen met het water.', 'Er gebeurt niets, opgeloste suiker blijft altijd opgelost.'],
    'Bij 20 °C lost er maar 204 g op in plaats van 362 g. De suiker die te veel is, komt weer vrij als vaste stof. Zo maak je bijvoorbeeld kandijsuiker.', { tabel: { titel: 'Hoeveel suiker lost op in 100 g water?', kop: ['Temperatuur van het water', 'Opgeloste suiker'], rijen: [['20 °C', '204 g'], ['40 °C', '238 g'], ['60 °C', '287 g'], ['80 °C', '362 g']] } });
  mc('B.1.2', 't', 'Waarom gaat de hartslag van Noor omhoog als ze rent?', 'Haar spieren hebben meer zuurstof en voedingsstoffen nodig.', ['Haar hart wordt groter als ze rent.', 'Door het rennen komt er minder bloed in haar lichaam.', 'Haar longen nemen minder zuurstof op als ze rent.'],
    'Werkende spieren verbruiken meer energie. Daarvoor is extra zuurstof en glucose nodig. Het hart pompt dan sneller, zodat het bloed die stoffen sneller aanvoert.', { tabel: { titel: 'Hartslag van Noor (slagen per minuut)', kop: ['Moment', 'Hartslag'], rijen: [['In rust', '70'], ['Direct na 5 minuten rennen', '150'], ['2 minuten na het rennen', '110'], ['5 minuten na het rennen', '80']] } });
  mc('B.1.2', 'v', 'Wat laat de tabel zien over het herstel na het rennen?', 'De hartslag zakt eerst snel en daarna langzamer terug naar rust.', ['De hartslag blijft na het rennen nog lang op 150 staan.', 'De hartslag zakt meteen terug naar 70.', 'De hartslag zakt elke minuut met precies 10 slagen.'],
    'In de eerste 2 minuten zakt de hartslag 40 slagen (150 naar 110), in de 3 minuten daarna nog 30 (110 naar 80). Het herstel gaat dus eerst snel en dan langzamer.', { tabel: { titel: 'Hartslag van Noor (slagen per minuut)', kop: ['Moment', 'Hartslag'], rijen: [['In rust', '70'], ['Direct na 5 minuten rennen', '150'], ['2 minuten na het rennen', '110'], ['5 minuten na het rennen', '80']] } });
  mc('B.5.2', 'v', 'Welke conclusie kun je trekken uit de bakjes 1, 2 en 4?', 'Bonen hebben water nodig om te kiemen, maar geen licht.', ['Bonen hebben licht en water nodig om te kiemen.', 'Bonen hebben licht nodig, maar geen water.', 'Bonen kiemen alleen bij een lage temperatuur.'],
    'Bakje 2 (geen water) kiemt niet, dus water is nodig. Bakje 4 (geen licht) kiemt net zo goed als bakje 1, dus licht is niet nodig. Bakje 3 laat zien dat het ook warm genoeg moet zijn.', { tabel: { titel: 'Kiemproef met 20 bonen per bakje (na 7 dagen)', kop: ['Bakje', 'Water', 'Temperatuur', 'Licht', 'Gekiemd'], rijen: [['1', 'ja', '20 °C', 'ja', '18'], ['2', 'nee', '20 °C', 'ja', '0'], ['3', 'ja', '4 °C', 'nee', '1'], ['4', 'ja', '20 °C', 'nee', '19']] } });
  mc('A.1.2', 'v', 'Iemand vergelijkt bakje 3 met bakje 1 om te zien of de temperatuur invloed heeft. Waarom is dat geen eerlijke vergelijking?', 'Bakje 3 is kouder én donkerder dan bakje 1.', ['Bij bakje 3 zijn te weinig bonen gebruikt.', 'In bakje 3 kreeg de boon geen water.', 'De proef heeft maar 7 dagen geduurd.'],
    'Bij een eerlijke proef verander je maar één ding tegelijk. Bakje 3 is kouder én donker, dus je weet niet wat het verschil maakt. Vergelijk bakje 3 met bakje 4: die verschillen alleen in temperatuur.', { tabel: { titel: 'Kiemproef met 20 bonen per bakje (na 7 dagen)', kop: ['Bakje', 'Water', 'Temperatuur', 'Licht', 'Gekiemd'], rijen: [['1', 'ja', '20 °C', 'ja', '18'], ['2', 'nee', '20 °C', 'ja', '0'], ['3', 'ja', '4 °C', 'nee', '1'], ['4', 'ja', '20 °C', 'nee', '19']] } });
  mc('B.7.4', 'v', 'Hoeveel minder elektrische energie gebruikt de ledlamp per jaar dan de gloeilamp?', '52 kWh', ['8 kWh', '60 kWh', '520 kWh'],
    'Gloeilamp: 60 W × 1000 uur = 60.000 Wh = 60 kWh. Ledlamp: 8 W × 1000 uur = 8 kWh. Het verschil is 60 − 8 = 52 kWh.', { tabel: { titel: 'Twee lampen met dezelfde lichtopbrengst', kop: ['Lamp', 'Vermogen', 'Branduren per jaar', 'Levensduur'], rijen: [['Gloeilamp', '60 W', '1000 uur', '1000 uur'], ['Ledlamp', '8 W', '1000 uur', '25.000 uur']] } });
  mc('B.8.6', 'v', 'Wat zie je in de tabel steeds gebeuren als de afstand twee keer zo groot wordt?', 'Het geluidsniveau zakt telkens 6 dB.', ['Het geluidsniveau wordt telkens de helft.', 'Het geluidsniveau zakt telkens 12 dB.', 'Het geluidsniveau blijft gelijk.'],
    'Van 1 naar 2 m, van 2 naar 4 m en van 4 naar 8 m zakt het geluid steeds 6 dB. Decibel is geen gewone schaal: de helft van 80 dB is niet 40 dB.', { tabel: { titel: 'Geluidsniveau gemeten op verschillende afstanden van een boxje', kop: ['Afstand', 'Geluidsniveau'], rijen: [['1 m', '80 dB'], ['2 m', '74 dB'], ['4 m', '68 dB'], ['8 m', '62 dB']] } });
  mc('B.10.1', 'v', 'Wat voorspel je met deze metingen voor de avond?', 'Kans op regen, want de luchtdruk daalt snel en het wordt bewolkt.', ['Zonnig en warm weer, want de temperatuur was overdag hoog.', 'Vorst, want de luchtdruk is hoog.', 'Er is niets te voorspellen zonder een windmeter en regenmeter.'],
    'Een snel dalende luchtdruk wijst meestal op een lagedrukgebied dat nadert. Dat brengt bewolking, wind en vaak regen. Hoge en stijgende luchtdruk past juist bij droog weer.', { tabel: { titel: 'Weermetingen op één dag in De Bilt (verzonnen voorbeeld)', kop: ['Tijd', 'Luchtdruk', 'Temperatuur', 'Bewolking'], rijen: [['8 uur', '1025 hPa', '12 °C', 'onbewolkt'], ['12 uur', '1018 hPa', '15 °C', 'half bewolkt'], ['16 uur', '1009 hPa', '14 °C', 'zwaar bewolkt']] } });
  mc('B.10.3', 'v', 'Welke maanfase zag Sem op 15 maart?', 'Volle maan', ['Nieuwe maan', 'Eerste kwartier', 'Laatste kwartier'],
    'Op 15 maart is de hele maan verlicht: volle maan. Op 1 maart was het ongeveer nieuwe maan, op 8 maart eerste kwartier (rechts verlicht) en op 22 maart laatste kwartier (links verlicht). Een cyclus duurt ongeveer 29,5 dagen.', { tabel: { titel: 'Wat Sem op vier dagen aan de maan zag', kop: ['Datum', 'Verlicht deel van de maan'], rijen: [['1 maart', 'bijna niets'], ['8 maart', 'rechterhelft'], ['15 maart', 'helemaal'], ['22 maart', 'linkerhelft']] } });

  // ===== Combinatievragen zoals in de toets van Cito (12-12): twee uitspraken, vaste volgorde van de antwoorden =====
  V.push({ soort: 'mc', ld: 'B.6.3', niv: 'v', v: 'Over faseovergangen worden twee uitspraken gedaan. Uitspraak 1: Bij verdampen gaat een stof van vloeibaar naar gas. Uitspraak 2: Bij smelten komt er warmte vrij. Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 2 is juist.": "Uitspraak 1 is wel juist: bij verdampen gaat een stof van vloeibaar naar gas. Uitspraak 2 is niet juist: om te smelten moet je juist warmte toevoegen; warmte komt vrij bij stollen en condenseren.", "Beide uitspraken zijn juist.": "Uitspraak 2 is niet juist: om te smelten moet je juist warmte toevoegen; warmte komt vrij bij stollen en condenseren.", "Geen van beide uitspraken is juist.": "Uitspraak 1 is wel juist: bij verdampen gaat een stof van vloeibaar naar gas."},
    uitleg: 'Verdampen is van vloeibaar naar gas. Om te smelten moet je juist warmte toevoegen. Warmte komt vrij bij condenseren en stollen.' });
  V.push({ soort: 'mc', ld: 'B.8.6', niv: 'v', v: 'Over licht en geluid worden twee uitspraken gedaan. Uitspraak 1: Licht gaat veel sneller dan geluid. Uitspraak 2: Geluid kan zich ook voortplanten in een ruimte zonder lucht (vacuüm). Welke uitspraak is juist?', goed: 'Alleen uitspraak 1 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 2 is juist.": "Uitspraak 1 is wel juist: daarom zie je de bliksem eerder dan je de donder hoort. Uitspraak 2 is niet juist: geluid heeft een stof nodig, zoals lucht of water; in een vacuüm hoor je niets.", "Beide uitspraken zijn juist.": "Uitspraak 2 is niet juist: geluid heeft een stof nodig, zoals lucht of water; in een vacuüm hoor je niets.", "Geen van beide uitspraken is juist.": "Uitspraak 1 is wel juist: daarom zie je de bliksem eerder dan je de donder hoort."},
    uitleg: 'Licht gaat veel sneller dan geluid. Daarom zie je de bliksem eerder dan je de donder hoort. Geluid heeft een stof nodig, zoals lucht of water. In een vacuüm hoor je dus niets.' });
  V.push({ soort: 'mc', ld: 'B.10.2', niv: 'v', v: 'Over het zonnestelsel worden twee uitspraken gedaan. Uitspraak 1: De maan is een planeet. Uitspraak 2: Mars staat verder van de zon dan de aarde. Welke uitspraak is juist?', goed: 'Alleen uitspraak 2 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 1 is juist.": "Uitspraak 1 is niet juist: de maan is een natuurlijke satelliet die om de aarde draait. Uitspraak 2 is wel juist: Mars is de vierde planeet vanaf de zon, de aarde de derde.", "Beide uitspraken zijn juist.": "Uitspraak 1 is niet juist: de maan is een natuurlijke satelliet die om de aarde draait.", "Geen van beide uitspraken is juist.": "Uitspraak 2 is wel juist: Mars is de vierde planeet vanaf de zon, de aarde de derde."},
    uitleg: 'De maan is geen planeet, maar een natuurlijke satelliet die om de aarde draait. Mars is de vierde planeet vanaf de zon, de aarde de derde.' });
  V.push({ soort: 'mc', ld: 'B.2.3', niv: 'v', v: 'Over voedingsstoffen worden twee uitspraken gedaan. Uitspraak 1: Vitamines leveren veel energie. Uitspraak 2: Vezels helpen bij een goede spijsvertering. Welke uitspraak is juist?', goed: 'Alleen uitspraak 2 is juist.', opties: ['Alleen uitspraak 1 is juist.', 'Alleen uitspraak 2 is juist.', 'Beide uitspraken zijn juist.', 'Geen van beide uitspraken is juist.'], vast: true, combi: true, fu: {"Alleen uitspraak 1 is juist.": "Uitspraak 1 is niet juist: vitamines leveren geen energie; energie komt vooral uit koolhydraten en vetten. Uitspraak 2 is wel juist: vezels zorgen voor een goede stoelgang.", "Beide uitspraken zijn juist.": "Uitspraak 1 is niet juist: vitamines leveren geen energie; energie komt vooral uit koolhydraten en vetten.", "Geen van beide uitspraken is juist.": "Uitspraak 2 is wel juist: vezels zorgen voor een goede stoelgang."},
    uitleg: 'Vitamines zijn beschermende stoffen; ze leveren geen energie. Energie komt vooral uit koolhydraten en vetten. Vezels zorgen voor een goede stoelgang.' });

  // ===== Ronde A (14-12): onderwerpen uit Cito versie 2 =====
  mc('B.8.6', 't', 'Na hoeveel tijd hoor je de echo?', 'Na 1 seconde', ['Na een halve seconde', 'Na 2 seconden', 'Meteen, zonder vertraging'],
    'Het geluid gaat heen en terug: 2 × 170 = 340 meter. Bij 340 meter per seconde duurt dat precies 1 seconde.', { ctx: 'Je staat 170 meter van een hoge rotswand en klapt één keer hard in je handen. Geluid gaat met ongeveer 340 meter per seconde door de lucht.' });
  mc('B.8.6', 'v', 'Een leerling luistert elke dag twee uur muziek via een koptelefoon op hoog volume. Wat is daarvan het gevolg op den duur?', 'Kans op blijvende gehoorschade, want twee uur is langer dan veilig.', ['Geen enkel gevolg, want 94 dB is minder hard dan een popconcert.', 'Hooguit hoofdpijn, want het gehoor herstelt altijd weer.'],
    'Bij 94 dB is één uur per dag de grens. Elke 3 dB meer halveert de veilige tijd. Te lang te hard geluid beschadigt de haarcellen in het slakkenhuis, en die groeien niet terug.', { tabel: { titel: 'Geluidsniveau en veilige luistertijd per dag (afgerond)', kop: ['Geluid', 'Niveau', 'Veilig per dag'], rijen: [['Gewoon gesprek', '60 dB', 'onbeperkt'], ['Druk verkeer', '85 dB', '8 uur'], ['Koptelefoon, hoog volume', '94 dB', '1 uur'], ['Popconcert', '100 dB', '15 minuten']] } });
  mc('B.8.4', 't', 'Hoe ontstaat deze regenboog?', 'Zonlicht wordt in regendruppels gebroken en in kleuren gesplitst.', ['De regendruppels geven zelf licht af in verschillende kleuren.', 'Stof in de wolken kleurt het zonlicht.', 'Het zonlicht weerkaatst op het natte wegdek.'],
    'Wit zonlicht bestaat uit alle kleuren. In elke druppel breekt het licht, weerkaatst het en breekt het weer. Elke kleur breekt net iets anders, zodat de kleuren uit elkaar gaan.', { ctx: 'Na een regenbui staat de zon laag achter je. Voor je zie je een regenboog in de lucht.' });
  mc('B.10.1', 'v', 'Welke verklaring geven wetenschappers voor deze samenhang?', 'Meer CO₂ houdt meer warmte vast in de dampkring, zodat het warmer wordt.', ['Door de extra CO₂ bereikt meer zonlicht de aarde.', 'CO₂ breekt de ozonlaag af, zodat het warmer wordt.', 'De samenhang is toeval, want CO₂ houdt geen warmte vast.'],
    'CO₂ is een broeikasgas: het laat zonlicht door, maar houdt een deel van de warmte die de aarde uitstraalt vast. Hoe meer CO₂, hoe sterker dit versterkte broeikaseffect. De ozonlaag is een ander probleem.', { tabel: { titel: 'CO₂ in de lucht en gemiddelde temperatuur op aarde', kop: ['Jaar', 'CO₂ (deeltjes per miljoen)', 'Temperatuur t.o.v. 1951-1980'], rijen: [['1960', '317', '0,0 °C'], ['1990', '354', '+0,4 °C'], ['2020', '414', '+1,0 °C']] } });
  mc('B.6.5', 'v', 'Op welk verschil berust deze scheidingsmethode?', 'Een verschil in dichtheid: het zwaardere deel zakt naar de bodem.', ['Een verschil in kookpunt: het ene deel verdampt eerder.', 'Een verschil in deeltjesgrootte, zoals bij een filter.'],
    'Bij centrifugeren draai je een mengsel heel snel rond. Deeltjes met een grotere dichtheid gaan naar de bodem van het buisje. Het werkt als bezinken, maar veel sneller.', { ctx: 'In een laboratorium draait een centrifuge buisjes met bloed heel snel rond. Daarna liggen de rode bloedcellen onderin en het lichtgele bloedplasma bovenin.' });
  mc('B.7.6', 'v', 'Waarom is die aarding nodig?', 'Een lekstroom loopt via de aarddraad weg en de aardlekschakelaar slaat af.', ['Zo gebruikt de wasmachine minder stroom.', 'Zonder aarde kan de stroom niet rondlopen en werkt de machine niet.'],
    'Raakt een kapotte draad de metalen behuizing, dan loopt de stroom via de aarddraad weg in plaats van door jou. De aardlekschakelaar merkt dat lek op en schakelt binnen een fractie van een seconde uit.', { ctx: 'Een wasmachine heeft een metalen behuizing en een stekker met randaarde.' });

  // Tweelingvragen: vragen naar hetzelfde feit. Ze komen nooit samen in één oefenronde of toets.
  // Bronnen bij bestaande vragen (kwaliteitsronde 16-12): minstens de helft van de vragen heeft een bron, net als in de echte toets.
  // Een bron in eigen woorden of vrij vertaald staat er zo bij. Elke rij: vraag, goed antwoord, bron.
  // ===== Niveau-ronde 16-12: biologische kennis uit de Cito-voorbeeldtoetsen en de huisinstallatie =====
  mc('B.3.1', 'v', 'Welk deel van de hersenen is bij hem waarschijnlijk beschadigd?', 'De kleine hersenen', ['De grote hersenen', 'De hersenstam', 'Het ruggenmerg'],
    'De kleine hersenen zorgen voor de coördinatie: ze laten bewegingen soepel en precies verlopen en helpen het evenwicht te bewaren. Denken en praten gebeurt in de grote hersenen.',
    { bron: 'Een verzonnen voorbeeld: na een val van zijn fiets kan een man nog goed denken en praten. Wel loopt hij wankel, en als hij een kopje wil pakken, grijpt hij vaak mis.',
      fu: { 'De grote hersenen': 'In de grote hersenen denk en praat je. Dat gaat bij hem nog goed.', 'De hersenstam': 'De hersenstam regelt ademhaling en hartslag. Daar zegt de bron niets over.', 'Het ruggenmerg': 'Bij schade aan het ruggenmerg kun je delen van je lichaam niet meer bewegen of voelen. Hij beweegt wel, alleen niet precies.' } });
  mc('B.3.1', 't', 'Welk deel van het zenuwstelsel regelt de ademhaling en de hartslag, zonder dat je erover nadenkt?', 'De hersenstam', ['De kleine hersenen', 'De grote hersenen', 'Het ruggenmerg'],
    'De hersenstam verbindt de hersenen met het ruggenmerg en regelt levensbelangrijke dingen als ademhaling, hartslag en slikken.',
    { fu: { 'De kleine hersenen': 'De kleine hersenen zorgen voor soepele bewegingen en evenwicht.', 'De grote hersenen': 'Met de grote hersenen denk je bewust na. Ademhaling gaat vanzelf.', 'Het ruggenmerg': 'Het ruggenmerg geeft signalen door tussen hersenen en lichaam en regelt reflexen.' } });
  mc('B.3.1', 'v', 'Welke klier werkt bij haar waarschijnlijk te traag?', 'De schildklier', ['De alvleesklier', 'De bijnieren', 'De speekselklieren'],
    'De schildklier in je hals maakt hormonen die de stofwisseling regelen. Werkt hij te traag, dan word je moe, heb je het snel koud en kom je aan.',
    { bron: 'Een verzonnen voorbeeld: een vrouw is steeds moe, heeft het snel koud en komt aan, terwijl ze niet meer eet dan eerst. Haar bloed bevat te weinig van een hormoon dat de stofwisseling regelt.',
      fu: { 'De alvleesklier': 'De alvleesklier maakt insuline, die de hoeveelheid suiker in het bloed regelt.', 'De bijnieren': 'De bijnieren maken onder meer adrenaline, bij schrik en spanning.', 'De speekselklieren': 'Speekselklieren maken speeksel voor de vertering, geen hormonen.' } });
  mc('B.3.1', 't', 'Wat is het verschil tussen het zenuwstelsel en het hormoonstelsel?', 'Zenuwen werken snel en kort, hormonen trager en langer via het bloed.', ['Hormonen werken sneller dan zenuwen, omdat ze door het bloed stromen.', 'Zenuwen werken alleen in de hersenen, hormonen alleen in de spieren.', 'Hormonen worden in de zenuwen gemaakt en daarna door de longen verspreid.'],
    'Een zenuwsignaal is binnen een fractie van een seconde op zijn plek. Hormonen worden door klieren in het bloed gebracht en werken langzamer, maar vaak langer.',
    { fu: { 'Hormonen werken sneller dan zenuwen, omdat ze door het bloed stromen.': 'Het bloed brengt hormonen juist langzamer dan een zenuw een signaal doorgeeft.', 'Zenuwen werken alleen in de hersenen, hormonen alleen in de spieren.': 'Zenuwen lopen door het hele lichaam, en hormonen werken op veel organen.', 'Hormonen worden in de zenuwen gemaakt en daarna door de longen verspreid.': 'Hormonen worden in klieren gemaakt en via het bloed verspreid.' } });
  mc('B.3.2', 't', 'Hoe heet dit gedrag?', 'Inprenting', ['Conditionering', 'Imitatie', 'Een reflex'],
    'Bij inprenting leert een jong dier in een korte periode na de geboorte wie zijn ouder is. Meestal is dat de moeder, maar het kan ook een mens of een voorwerp zijn.',
    { ctx: 'Een kuikentje volgt na het uitkomen het eerste grote bewegende wezen dat het ziet. Als dat een mens is, loopt het kuiken die mens daarna overal achterna.',
      fu: { 'Conditionering': 'Bij conditionering leert een dier een verband door beloning of straf, door veel herhalen.', 'Imitatie': 'Bij imitatie doet een dier gedrag na. Het kuiken volgt, maar doet niets na.', 'Een reflex': 'Een reflex is een snelle, vaste reactie op een prikkel, zoals knipperen. Dit gedrag ontstaat in een korte leerperiode.' } });
  mc('B.3.3', 'v', 'Hoe helpen deze oren de dieren om te overleven in hun omgeving?', 'Grote oren geven warmte af, kleine oren houden warmte vast.', ['Met grote oren hoort de fennek de poolvos al van ver aankomen.', 'De poolvos heeft kleine oren, omdat er in de kou weinig geluid is.', 'Grote oren beschermen de fennek tegen zand dat in zijn ogen waait.'],
    'In de oren lopen veel bloedvaten. Grote oren geven veel warmte af, wat handig is in de woestijn. Kleine oren houden de warmte vast in de kou.',
    { bron: 'De poolvos leeft in het noordpoolgebied en heeft kleine, ronde oren. De fennek, een vos uit de Sahara, heeft heel grote oren.',
      fu: { 'Met grote oren hoort de fennek de poolvos al van ver aankomen.': 'De twee vossen leven ver uit elkaar en komen elkaar niet tegen.', 'De poolvos heeft kleine oren, omdat er in de kou weinig geluid is.': 'In de kou is er niet minder geluid. Kleine oren verliezen minder warmte.', 'Grote oren beschermen de fennek tegen zand dat in zijn ogen waait.': 'Oren beschermen de ogen niet. Ze helpen de fennek warmte kwijt te raken.' } });
  mc('B.4.3', 'v', 'Hoeveel chromosomen zitten er na deze celdeling in een zaadcel, en waarom?', '23, zodat de bevruchte eicel weer 46 chromosomen heeft', ['46, omdat elke cel van het lichaam evenveel chromosomen heeft', '92, omdat de zaadcel de chromosomen van beide ouders bevat', '23, omdat mannen de helft van de chromosomen van vrouwen hebben'],
    'Bij de meiose (reductiedeling) halveert het aantal chromosomen. Een zaadcel en een eicel hebben er elk 23. Bij de bevruchting komen ze samen tot 46.',
    { bron: 'In een lichaamscel van een mens zitten 46 chromosomen. Bij de vorming van zaadcellen en eicellen vindt een speciale celdeling plaats: de meiose.',
      fu: { '46, omdat elke cel van het lichaam evenveel chromosomen heeft': 'Lichaamscellen hebben er 46, maar geslachtscellen maar de helft. Anders zou het aantal elke generatie verdubbelen.', '92, omdat de zaadcel de chromosomen van beide ouders bevat': 'Een zaadcel komt van één ouder. Pas na de bevruchting zitten de chromosomen van beide ouders bij elkaar.', '23, omdat mannen de helft van de chromosomen van vrouwen hebben': 'Mannen en vrouwen hebben allebei 46 chromosomen in hun lichaamscellen.' } });
  mc('B.4.3', 't', 'Hoe heet de celdeling waarbij geslachtscellen ontstaan met de helft van het aantal chromosomen?', 'Meiose', ['Mitose', 'Bevruchting', 'Mutatie'],
    'Bij de meiose ontstaan uit één cel vier geslachtscellen met elk de helft van het aantal chromosomen. Bij de mitose ontstaan twee gelijke cellen met hetzelfde aantal.',
    { fu: { 'Mitose': 'Bij de mitose blijft het aantal chromosomen gelijk. Zo groeit je lichaam.', 'Bevruchting': 'Bij de bevruchting komen twee geslachtscellen samen. Dat is geen celdeling.', 'Mutatie': 'Een mutatie is een verandering in het erfelijk materiaal, geen celdeling.' } });
  mc('B.4.1', 't', 'Welke plant vormt geen zaden, maar plant zich voort met sporen?', 'De varen', ['De den', 'De zonnebloem', 'Het gras'],
    'Varens en mossen zijn sporenplanten. Aan de onderkant van varenbladeren zie je bruine bolletjes vol sporen. De den, de zonnebloem en het gras zijn zaadplanten.',
    { fu: { 'De den': 'De den is een zaadplant: de zaden liggen op de schubben van de kegel.', 'De zonnebloem': 'De zonnebloem maakt zaden in haar bloemhoofd. Je kunt ze zelfs eten.', 'Het gras': 'Gras bloeit en maakt zaden, al zie je de bloempjes nauwelijks.' } });
  mc('B.4.2', 't', 'Hoe noemen we planten zoals de appelboom?', 'Bedektzadigen', ['Naaktzadigen', 'Sporenplanten', 'Mossen'],
    'Bij bedektzadigen groeit de vrucht uit het vruchtbeginsel van de bloem, en de zaden zitten daarin verstopt. Bij naaktzadigen, zoals de den, liggen de zaden open.',
    { bron: 'Bij een den liggen de zaden open op de schubben van een kegel. Bij een appelboom zitten de zaden in een vrucht die uit het vruchtbeginsel van de bloem groeit.',
      fu: { 'Naaktzadigen': 'Bij naaktzadigen liggen de zaden open, zoals bij de den. Bij de appel zitten ze in een vrucht.', 'Sporenplanten': 'Sporenplanten, zoals varens, maken geen zaden. De appelboom wel.', 'Mossen': 'Mossen zijn sporenplanten zonder bloemen. De appelboom bloeit en maakt zaden.' } });
  mc('B.4.2', 't', 'Waarom groeien varens en mossen vooral op vochtige plekken?', 'Voor de bevruchting moeten hun zaadcellen door een laagje water zwemmen.', ['Ze maken geen bladgroen en hebben daarom veel water nodig voor hun voedsel.', 'Hun sporen kunnen alleen in de volle zon ontkiemen, en daar is het vochtig.', 'Ze bloeien alleen als het regent, zodat insecten hun stuifmeel kunnen vinden.'],
    'Bij varens en mossen zwemmen de zaadcellen door water naar de eicel. Zonder een vochtige omgeving lukt de bevruchting niet. Zaadplanten hebben daarvoor stuifmeel.',
    { fu: { 'Ze maken geen bladgroen en hebben daarom veel water nodig voor hun voedsel.': 'Varens en mossen zijn groen en maken wel bladgroen.', 'Hun sporen kunnen alleen in de volle zon ontkiemen, en daar is het vochtig.': 'In de volle zon is het juist droog. Varens groeien vaak in de schaduw.', 'Ze bloeien alleen als het regent, zodat insecten hun stuifmeel kunnen vinden.': 'Varens en mossen bloeien niet en hebben geen stuifmeel.' } });
  mc('B.7.4', 't', 'Wat doet een zekering in de groepenkast?', 'Hij onderbreekt de stroom als er te veel stroom door een groep loopt.', ['Hij zorgt dat de spanning in huis steeds 230 volt blijft.', 'Hij slaat stroom op voor als er een stroomstoring is.', 'Hij meet hoeveel energie het huis per maand gebruikt.'],
    'Loopt er te veel stroom door een groep, dan worden de draden heet en kan er brand ontstaan. De zekering schakelt de groep dan uit. Een aardlekschakelaar schakelt uit als er stroom weglekt, bijvoorbeeld door iemand heen.',
    { ctx: 'In een huis zijn de stopcontacten en lampen verdeeld over groepen. Elke groep heeft in de meterkast een eigen zekering.',
      fu: { 'Hij zorgt dat de spanning in huis steeds 230 volt blijft.': 'De spanning komt van het net. Een zekering regelt die niet.', 'Hij slaat stroom op voor als er een stroomstoring is.': 'Stroom opslaan doet een accu of batterij, geen zekering.', 'Hij meet hoeveel energie het huis per maand gebruikt.': 'Dat doet de energiemeter, niet de zekering.' } });
  mc('B.7.4', 'v', 'Wat gebeurt er waarschijnlijk?', 'Na een tijdje schakelt de zekering de groep uit.', ['Niets, want 16 A is meer dan elk apparaat apart vraagt.', 'De apparaten werken op halve kracht tot er een wordt uitgezet.', 'De aardlekschakelaar laat de stroom dan juist harder lopen.'],
    'Samen gebruiken de apparaten 3000 + 1500 + 1200 = 5700 W. De groep kan ongeveer 16 × 230 = 3680 W aan. Bij 230 V is 5700 W bijna 25 A, ruim boven 16 A. Na een tijdje schakelt de zekering de groep daarom uit. Verdeel zware apparaten over verschillende groepen.',
    { bron: 'Op één groep in de keuken staan drie apparaten lang tegelijk aan: een oven (3000 W), een airfryer (1500 W) en een magnetron (1200 W). De zekering van die groep is 16 A. De spanning is 230 V.',
      fu: { 'Niets, want 16 A is meer dan elk apparaat apart vraagt.': 'Het gaat om alle apparaten samen op één groep: 5700 W, dat is bijna 25 A.', 'De apparaten werken op halve kracht tot er een wordt uitgezet.': 'Apparaten gaan niet vanzelf op halve kracht. De zekering schakelt de hele groep uit.', 'De aardlekschakelaar laat de stroom dan juist harder lopen.': 'Een aardlekschakelaar schakelt uit bij lekstroom. Hij laat nooit meer stroom lopen.' } });

  const BRONNEN = [
    ['Wat is een voorspelling (hypothese) in een onderzoek?', 'Wat je verwacht dat de uitkomst zal zijn, met een reden', { bron: 'Uit het onderzoeksverslag van Sem: “Ik denk dat de plant in het licht sneller groeit dan de plant in het donker. Planten hebben namelijk licht nodig om voedsel te maken.”' }],
    ['Wat staat er in een programma van eisen?', 'Waaraan het ontwerp moet voldoen', { bron: 'Uit een ontwerpopdracht voor groep 7: “Ontwerp een vogelhuisje. Het moet regen tegenhouden, mag hoogstens 30 cm hoog zijn en moet aan een boomstam kunnen.”' }],
    ['Wat is een prototype?', 'Een eerste werkend model om mee te testen', { bron: 'Uit een verslag van een ontwerpgroep: “We maakten eerst een brug van karton en plakband. Daarmee testten we hoeveel gewicht hij kon dragen. Daarna pasten we ons ontwerp aan.”' }],
    ['Met welk instrument meet je de massa van een appel?', 'Een weegschaal', {"tabel": {"titel": "Metingen aan een appel", "kop": ["Wat je meet", "Uitkomst"], "rijen": [["massa", "180 g"], ["breedte", "8 cm"], ["temperatuur", "12 °C"]]}}],
    ['Met welk gereedschap maak je een rond gat in een plankje?', 'Een boor', { bron: 'Uit een werkbeschrijving: “Teken met potlood een kruisje op de plek van het gat. Zet de plank vast met een lijmklem, zodat hij niet kan draaien.”' }],
    ['Welk onderdeel hebben plantencellen wel en dierlijke cellen niet?', 'Een celwand', {"tabel": {"titel": "Wat een leerling onder de microscoop zag", "kop": ["Onderdeel", "Cel uit een blad", "Cel uit het wangslijmvlies"], "rijen": [["celkern", "ja", "ja"], ["celmembraan", "ja", "ja"], ["bladgroenkorrels", "ja", "nee"], ["stevige laag om het membraan", "ja", "nee"]]}}],
    ['Wat is de functie van de celkern?', 'Hij bevat het erfelijk materiaal en stuurt de cel aan.', { bron: 'Bij een proef haalt een onderzoeker de kern uit een eencellige alg. De cel leeft nog een tijdje, maar kan zich niet meer delen en niet meer herstellen.' }],
    ['Welk dier is een zoogdier?', 'Een walvis', {"tabel": {"titel": "Kenmerken van vier dieren", "kop": ["Dier", "Ademt met", "Jongen drinken melk"], "rijen": [["walvis", "longen", "ja"], ["haai", "kieuwen", "nee"], ["pinguïn", "longen", "nee"], ["krokodil", "longen", "nee"]]}}],
    ['Wat verstaan we in de biologie onder een soort?', 'Organismen die samen vruchtbare nakomelingen kunnen krijgen', { bron: 'Een paard en een ezel kunnen samen een muildier krijgen. Een muildier kan zelf bijna nooit jongen krijgen.' }],
    ['Waarom is een spin geen insect?', 'Een spin heeft acht poten, een insect heeft er zes.', { bron: 'Een leerling telt bij een kruisspin acht poten en twee lichaamsdelen. Bij een mier telt ze zes poten en drie lichaamsdelen.' }],
    ['Wat is een ecosysteem?', 'Organismen in een gebied samen met hun levenloze omgeving', { bron: 'In een sloot leven kikkers, waterplanten, watervlooien en bacteriën. Ook het water, de modder op de bodem en de temperatuur horen bij de sloot.' }],
    ['Waar vindt de fotosynthese plaats in een plantencel?', 'In de bladgroenkorrels', { bron: 'Onder de microscoop zie je in de cellen van een blad kleine groene korreltjes. In de cellen uit de wortel van dezelfde plant zie je ze niet.' }],
    ['Wat heeft een plant nodig voor fotosynthese?', 'Koolstofdioxide, water en licht', { bron: 'Een plant in het donker maakt geen zetmeel. Een plant in het licht maakt wel zetmeel, maar niet als je alle koolstofdioxide uit de lucht om de plant weghaalt.' }],
    ['Waarom is fotosynthese onmisbaar voor bijna al het leven op aarde?', 'Er ontstaan glucose en zuurstof, die bijna al het leven nodig heeft.', { bron: 'Bijna alle zuurstof in de lucht is gemaakt door planten, algen en blauwwieren. Dieren eten planten, of dieren die planten eten.' }],
    ['Wat gebeurt er bij de verbranding (dissimilatie) in je cellen?', 'Glucose en zuurstof worden CO₂ en water, en er komt energie vrij.', { bron: 'Een leerling blaast door een rietje in kalkwater. Het kalkwater wordt troebel. Dat laat zien dat uitgeademde lucht veel koolstofdioxide bevat.' }],
    ['Welk orgaan haalt afvalstoffen uit het bloed en maakt urine?', 'De nieren', { bron: 'Sommige mensen gaan een paar keer per week naar het ziekenhuis voor dialyse. Een machine maakt dan hun bloed schoon, omdat hun eigen organen dat niet meer kunnen.' }],
    ['Wat is de belangrijkste functie van koolhydraten in je voeding?', 'Ze leveren energie.', {"tabel": {"titel": "Voedingswaarde per 100 gram (afgerond)", "kop": ["Product", "Koolhydraten", "Eiwit", "Vet"], "rijen": [["volkorenbrood", "41 g", "10 g", "3 g"], ["pasta (droog)", "72 g", "12 g", "2 g"], ["rijst (droog)", "78 g", "7 g", "1 g"]]}}],
    ['Welke voedingsstof is vooral bouwstof, bijvoorbeeld voor spieren?', 'Eiwitten', {"tabel": {"titel": "Voedingswaarde per 100 gram (afgerond)", "kop": ["Product", "Koolhydraten", "Eiwit", "Vet"], "rijen": [["kipfilet", "0 g", "23 g", "2 g"], ["kwark (mager)", "4 g", "9 g", "0 g"], ["appel", "12 g", "0 g", "0 g"]]}}],
    ['Hoe beweegt een spier een bot?', 'De spier trekt samen en trekt via een pees aan het bot.', { bron: 'Als je je arm buigt, voel je de spier aan de voorkant van je bovenarm dik en hard worden. Bij je elleboog voel je een stevige streng naar je onderarm lopen.' }],
    ['Wat doen antistoffen in je lichaam?', 'Ze maken ziekteverwekkers onschadelijk.', { bron: 'In het bloed van iemand die de mazelen heeft gehad, zitten eiwitten die het mazelenvirus herkennen en eraan vastplakken.' }],
    ['Hoe werkt een vaccinatie?', 'Je lichaam leert antistoffen maken tegen een onschadelijke vorm van de ziekteverwekker.', { bron: 'In 1796 bracht de Engelse arts Edward Jenner wat vocht van koepokken in de arm van een jongen. Later werd de jongen niet ziek van de veel gevaarlijkere pokken.' }],
    ['Welk hormoon zorgt bij schrik voor een snellere hartslag?', 'Adrenaline', { bron: 'Een fietser schrikt als er een auto vlak voor hem langs rijdt. Binnen een paar seconden bonst zijn hart en ademt hij sneller. Dat komt door een stof uit de bijnieren.' }],
    ['Wat is de functie van een zintuig?', 'Prikkels uit de omgeving opvangen', { bron: 'Bij een proef met een blinddoek proeft een leerling suikerwater, zout water, citroensap en koude koffie. Ze moet zeggen wat ze proeft.' }],
    ['Hoe is een ijsbeer aangepast aan de kou?', 'Met een dikke vetlaag en een dichte vacht', { bron: 'Onder de vacht van een ijsbeer zit een laag vet van soms wel tien centimeter dik. Zijn dichte haren houden een laagje lucht vast.' }],
    ['Welke factor is een biotische factor waaraan een dier zich moet aanpassen?', 'De aanwezigheid van roofdieren', { bron: 'In de duinen leven konijnen. Ze hebben last van vossen, van strenge winters, van droogte en van een zure bodem waarop weinig gras groeit.' }],
    ['Hoe noemen we het samensmelten van een eicel en een zaadcel?', 'Bevruchting', { bron: 'Bij een bloem komt stuifmeel op de stamper. Daarna groeit er een buisje naar het vruchtbeginsel, waar een zaadcel en een eicel samenkomen.' }],
    ['Wat is bestuiving bij een bloem?', 'Stuifmeel komt op de stamper terecht.', { bron: 'Een bij vliegt van bloem naar bloem en drinkt nectar. Aan haar harige lijf kleven gele korreltjes uit de bloemen.' }],
    ['Waarom hebben bloemen die door insecten worden bestoven vaak felle kleuren en nectar?', 'Om insecten te lokken die stuifmeel overbrengen', { bron: 'Bloemen van gras en hazelaar zijn klein, groen en ruiken nauwelijks. Bloemen van appelbomen en klaprozen zijn groot en fel van kleur.' }],
    ['Bij welk dier vindt de bevruchting in het lichaam plaats?', 'Een kip', { bron: 'Een kip legt een ei met een harde schaal, waar al een kuiken in kan groeien. Een kikker legt eitjes zonder schaal in het water.' }],
    ['Hoeveel chromosomen zitten er in een menselijke geslachtscel?', '23', { bron: 'Een gewone menselijke lichaamscel heeft 46 chromosomen, in 23 paren.' }],
    ['Waarom hebben geslachtscellen de helft van het gewone aantal chromosomen?', 'Zo heeft de bevruchte eicel weer het normale aantal.', { bron: 'Bij de bevruchting smelten één eicel en één zaadcel samen tot één cel. Daaruit groeit een nieuw mens.' }],
    ['Welke geslachtschromosomen heeft een man meestal?', 'XY', { bron: 'Een vrouw heeft twee X-chromosomen. Elke eicel krijgt er één. Een zaadcel krijgt een X- of een Y-chromosoom.' }],
    ['Hoe lang duurt een zwangerschap bij de mens ongeveer?', '40 weken', { bron: 'Een verloskundige rekent de uitgerekende datum vanaf de eerste dag van de laatste menstruatie: 280 dagen later.' }],
    ['Wat is de functie van de placenta?', 'Uitwisselen van stoffen tussen het bloed van moeder en kind', { bron: 'Na de geboorte komt ook de nageboorte naar buiten: een schijf vol bloedvaten, die via de navelstreng met het kind verbonden was.' }],
    ['Wat heeft een zaadje nodig om te ontkiemen?', 'Water, zuurstof en een geschikte temperatuur', {"tabel": {"titel": "Kiemproef met tuinkers, na 5 dagen (voorbeeldgegevens)", "kop": ["Bakje", "Omstandigheden", "Gekiemd?"], "rijen": [["1", "nat, kamertemperatuur, licht", "ja"], ["2", "nat, kamertemperatuur, donker", "ja"], ["3", "droog, kamertemperatuur, licht", "nee"], ["4", "nat, in de koelkast, donker", "nee"]]}}],
    ['Welk insect heeft een onvolledige gedaanteverwisseling, dus zonder popstadium?', 'Een sprinkhaan', { bron: 'Een jonge sprinkhaan lijkt al op een volwassen sprinkhaan, alleen heeft hij nog geen vleugels. Een rups lijkt helemaal niet op een vlinder.' }],
    ['Hoe zorgen zoogdieren voor hun jongen na de geboorte?', 'De moeder zoogt de jongen met melk.', { bron: 'Een veulen staat al een uur na de geboorte op en zoekt de uier van de merrie.' }],
    ['Welk voorbeeld laat zien dat zowel aanleg als omgeving de lengte van een mens bepalen?', 'Kinderen van lange ouders worden vaak lang, tenzij ze slecht gevoed worden.', { bron: 'Nederlanders zijn sinds 1860 gemiddeld bijna 20 centimeter langer geworden. In die tijd werden de voeding en de zorg veel beter.' }],
    ['Hoe ontstaan nieuwe soorten volgens de evolutietheorie?', 'Door variatie, natuurlijke selectie en isolatie', { bron: 'Op de Galapagoseilanden leven verschillende soorten vinken met verschillende snavels. Ze stammen waarschijnlijk af van één soort die lang geleden van het vasteland kwam.' }],
    ['Wat bedoelde Darwin met natuurlijke selectie?', 'Organismen die beter bij hun omgeving passen, krijgen meer nakomelingen.', { bron: 'Darwin schreef in 1859 (in eigen woorden): er worden meer jongen geboren dan er kunnen overleven. Jongen met een kleine nuttige eigenschap overleven vaker.' }],
    ['Welk materiaal geleidt elektriciteit goed?', 'Koper', {"tabel": {"titel": "Proef: brandt het lampje als je het voorwerp in de kring zet?", "kop": ["Voorwerp", "Lampje"], "rijen": [["koperdraad", "brandt"], ["houten stokje", "brandt niet"], ["plastic lepel", "brandt niet"], ["glazen staafje", "brandt niet"]]}}],
    ['Hoe heet de overgang van vast naar vloeibaar?', 'Smelten', { bron: 'Een ijsblokje ligt op een warm bord. Na een paar minuten ligt er een plasje water.' }],
    ['Bij welke faseovergang komt er warmte vrij?', 'Condenseren: waterdamp wordt water', { bron: 'Als je je hand boven een pan kokend water houdt, wordt de damp op je huid weer water. Dat voelt extra heet aan.' }],
    ['Wat gebeurt er met de moleculen als water verdampt?', 'Ze bewegen sneller en komen ver uit elkaar.', { bron: 'In een open pan verdwijnt kokend water langzaam. De temperatuur van het water blijft bij het koken 100 °C.' }],
    ['Waarom heeft een gas geen vaste vorm en geen vast volume?', 'De moleculen bewegen vrij en zitten ver uit elkaar.', { bron: 'Als je in een hoek van de kamer een fles parfum opent, ruik je het na een tijdje ook in de andere hoek.' }],
    ['Welke stof is een mengsel?', 'Zeewater', { bron: 'In een liter zeewater zit ongeveer 30 tot 35 gram opgelost zout, en daarnaast kleine hoeveelheden andere stoffen.' }],
    ['Hoe scheid je zand uit water?', 'Filtreren', { bron: 'Na een regenbui staat er een plas troebel water met zand op het schoolplein.' }],
    ['Hoe haal je zout uit zeewater?', 'Indampen', { bron: 'In zoutpannen aan de Franse kust laat men zeewater in ondiepe bakken stromen. Na een paar warme weken blijft er een witte laag over.' }],
    ['Welke energiebron is duurzaam?', 'Wind', { bron: 'Een windmolen in de Noordzee kan twintig jaar draaien op de wind die er steeds weer waait. Aardgas, steenkool en aardolie raken ooit op.' }],
    ['Welke energieomzetting vindt plaats in een zonnepaneel?', 'Licht wordt elektrische energie.', { bron: 'Op sommige rekenmachines zit een donker strookje. In het licht werkt de rekenmachine zonder batterij.' }],
    ['Op welke manier verwarmt de zon de aarde?', 'Door straling', { bron: 'Tussen de zon en de aarde ligt bijna 150 miljoen kilometer vrijwel lege ruimte. Toch voel je de warmte van de zon op je gezicht.' }],
    ['Wanneer brandt een lampje dat op een batterij is aangesloten?', 'Als de stroomkring gesloten is, zodat er stroom door het lampje kan lopen', { bron: 'Lisa maakt een kring met een batterij, twee draden en een lampje. Het lampje brandt pas als ze ook de tweede draad aan de batterij vastmaakt.' }],
    ['Wat is de eenheid van elektrische spanning?', 'volt (V)', { bron: 'Op een gewone AA-batterij staat 1,5 V. Op een batterij voor een rookmelder staat 9 V.' }],
    ['Wat gebeurt er als je stroom laat lopen door een draad die om een ijzeren spijker is gewikkeld?', 'De spijker wordt een elektromagneet.', { bron: 'Op een schroothoop tilt een kraan met een grote schijf oude auto’s op. Als de kraanmachinist de stroom uitzet, vallen de auto’s los.' }],
    ['Welke van deze is een lichtbron?', 'Een kaarsvlam', { bron: 'Op een donkere avond zie je de vlam van een kaars en de maan. Ook zie je je eigen spiegelbeeld in het raam en de reflector van een fiets die langsrijdt.' }],
    ['Waar ligt het spiegelbeeld van een voorwerp in een vlakke spiegel?', 'Even ver achter de spiegel als het voorwerp ervoor staat', { bron: 'Mila staat 1 meter voor een grote spiegel. Ze doet een stap van een halve meter naar achteren en kijkt hoe ver haar spiegelbeeld nu lijkt te staan.' }],
    ['Welke kleur zie je als rood en groen licht samen op een wit scherm vallen?', 'Geel', { bron: 'Een leerling richt een rode en een groene lamp op hetzelfde witte vel. Waar de lichtvlekken over elkaar vallen, ontstaat een nieuwe kleur.' }],
    ['Wat is geluid?', 'Een trilling die zich via een stof, zoals lucht, voortplant', { bron: 'Twee astronauten staan op de maan vlak naast elkaar. Zonder radio kunnen ze elkaar niet horen, ook niet als ze roepen.' }],
    ['Waarom is een buis steviger dan een plat stuk metaal met evenveel materiaal?', 'Door de vorm buigt de buis veel minder door.', { bron: 'Het frame van een fiets is gemaakt van holle buizen, niet van platte strippen metaal.' }],
    ['Met welk instrument meet je de luchtdruk?', 'Een barometer', { bron: 'Op een weerstation staat een kastje dat elk uur de temperatuur, de neerslag, de windrichting en de luchtdruk meet.' }],
    ['Hoe ontstaat regen?', 'Waterdamp koelt af en condenseert tot druppels in de wolken.', { bron: 'Op een koude ochtend zie je je adem als een wolkje. Een glas met ijswater wordt aan de buitenkant nat.' }],
    ['Waarom is het in Nederland in de zomer warmer dan in de winter?', 'De aardas staat scheef, waardoor de zon in de zomer hoger staat.', {"tabel": {"titel": "Hoogste stand van de zon in De Bilt (afgerond)", "kop": ["Datum", "Hoogte boven de horizon"], "rijen": [["21 juni", "61°"], ["21 december", "14°"]]}}],
    ['Wat is het verschil tussen een ster en een planeet?', 'Een ster geeft zelf licht, een planeet weerkaatst licht van een ster.', { bron: 'De zon is een ster. Venus is ’s avonds vaak het helderste lichtpuntje aan de hemel, maar geeft zelf geen licht.' }],
    ['Wat zorgt ervoor dat de planeten om de zon blijven draaien?', 'De zwaartekracht van de zon', { bron: 'Als je een bal aan een touw rondzwaait en het touw knapt, vliegt de bal rechtdoor weg.' }],
    ['Hoe ontstaan dag en nacht?', 'De aarde draait in ongeveer 24 uur om haar eigen as.', { bron: 'Als het in Nederland 12 uur ’s middags is, is het in Nieuw-Zeeland rond middernacht.' }],
    ['Waardoor zien we de maan steeds anders (schijngestalten)?', 'We zien steeds een ander deel van de verlichte helft van de maan.', { bron: 'Op 1 maart is het nieuwe maan. Rond 8 maart zie je ’s avonds een halve maan, rond 15 maart een volle maan.' }],
    ['Wanneer is er een zonsverduistering?', 'Als de maan precies tussen de zon en de aarde staat', { bron: 'Op 12 augustus 2026 was in het noorden van Spanje een totale zonsverduistering te zien. Vlak voor zonsondergang werd het ruim een minuut donker.' }],
    ['Hoe lang doet de aarde over één rondje om de zon?', 'Ongeveer 365 dagen', { bron: 'Een schrikkeljaar heeft één dag extra: 29 februari. Dat is nodig omdat een rondje van de aarde om de zon net iets langer duurt dan een gewoon jaar.' }],
    ['Waarom hebben de longen heel veel kleine longblaasjes?', 'Zo is het oppervlak groot en kan er veel zuurstof in het bloed komen.', { bron: 'Alle longblaasjes van een volwassene samen hebben een oppervlak van ongeveer 70 vierkante meter, ongeveer zo groot als een klaslokaal.' }],
    ['Waarom hebben plantenwortels veel wortelharen?', 'Ze vergroten het oppervlak, zodat de plant meer water kan opnemen.', { bron: 'Een leerling bekijkt een pas ontkiemd radijszaadje met een vergrootglas. Vlak achter de punt van het worteltje zit een wit pluis van heel dunne haartjes.' }],
    ['Waarom werken spieren altijd in paren, zoals de biceps en de triceps?', 'Een spier kan alleen trekken, niet duwen.', { bron: 'De biceps zit aan de voorkant van je bovenarm, de triceps aan de achterkant. Als de biceps korter wordt, buigt je arm.' }],
    ['Welk gewricht is een kogelgewricht, zodat je naar alle kanten kunt bewegen?', 'Het schoudergewricht', { bron: 'Je kunt je arm in een grote cirkel ronddraaien, maar je onderarm bij de elleboog alleen buigen en strekken.' }],
    ['Waarom is een ecosysteem met veel verschillende soorten meestal stabieler?', 'Als één soort verdwijnt, zijn er andere soorten die de rol kunnen overnemen.', { bron: 'In een gemengd bos stierven door een ziekte bijna alle iepen, en het bos bleef bestaan. In een productiebos met alleen sparren ging na een droge zomer bijna alles dood door een kever.' }],
    ['Waarom leggen vissen zoals de haring duizenden eitjes?', 'Ze zorgen niet voor de eitjes, en de meeste worden opgegeten.', {"tabel": {"titel": "Aantal eitjes per keer (ongeveer)", "kop": ["Dier", "Eitjes", "Zorg voor de eitjes"], "rijen": [["haring", "20.000 tot 40.000", "geen"], ["koolmees", "8 tot 12", "broedt en voert de jongen"]]}}],
    ['Wat is bijzonder aan de broedzorg van de koekoek?', 'Hij legt zijn eieren in het nest van andere vogels.', { bron: 'Een kleine karekiet voert in haar nest een jong dat veel groter is dan zijzelf.' }],
    ['Waarom heeft een pan een metalen bodem en een handvat van kunststof?', 'Metaal geleidt warmte goed, kunststof slecht.', { bron: 'Je zet een metalen en een houten lepel tegelijk in een kop hete thee. Na een minuut is het uiteinde van de metalen lepel heet, dat van de houten niet.' }],
    ['Hoe scheid je zand uit zout water, zodat je daarna ook het zout overhoudt?', 'Eerst filtreren, daarna het water laten verdampen', { bron: 'Na een dag aan zee heb je een emmer met zeewater en zand.' }],
    ['Welke energiebron is niet duurzaam?', 'Aardgas', { bron: 'Aardgas, steenkool en aardolie zijn in miljoenen jaren ontstaan uit resten van planten en dieren.' }],
    ['Hoe maak je een elektromagneet sterker?', 'Door meer windingen te maken of de stroom groter te maken', {"tabel": {"titel": "Proef met een spijker als elektromagneet (voorbeeldgegevens)", "kop": ["Windingen", "Batterijen", "Opgetilde paperclips"], "rijen": [["10", "1", "2"], ["20", "1", "5"], ["20", "2", "9"]]}}],
    ['Waarom wijst een kompasnaald naar het noorden?', 'De aarde gedraagt zich als een grote magneet.', { bron: 'Een kompas werkt overal op aarde, ook ver van huizen en metalen voorwerpen. Vlak bij een magneet wijst de naald een andere kant op.' }],
    ['Wat is het verschil tussen een broodrooster met een tijdknop en een cv-ketel met een thermostaat?', 'De thermostaat meet de temperatuur en past de verwarming aan; de broodrooster doet dat niet.', { bron: 'Een broodrooster stopt na drie minuten, ook als het brood nog niet bruin is. De verwarming in de woonkamer slaat af als het 20 °C is.' }],
    ['Welk onderdeel van een regelsysteem is de sensor bij een automatische deur?', 'De bewegingsmelder', { bron: 'Een automatische schuifdeur gaat open als iemand vlak voor de deur loopt, en sluit een paar seconden nadat er niemand meer is.' }],
    ['Waarom staat op de voorkant van een ambulance het woord AMBULANCE in spiegelschrift?', 'Zo kun je het in een spiegel gewoon lezen.', { bron: 'In de achteruitkijkspiegel ziet een automobilist alles links en rechts omgedraaid.' }],
    ['Waarom schiet je naar voren als een bus hard remt?', 'Je lichaam wil met dezelfde snelheid doorgaan.', { bron: 'In een bus die hard remt, rollen ook flesjes en tassen naar voren over de vloer.' }],
    ['Wat is nodig om met de fiets een bocht te maken?', 'Een kracht naar het midden van de bocht, geleverd door de wrijving van de banden', { bron: 'Op een ijsbaan of op natte bladeren glijdt een fietser in de bocht makkelijk weg.' }],
    ['Waarom zie je in kranen en bruggen veel driehoeken?', 'Een driehoek verandert niet van vorm als je erop duwt.', { bron: 'Een leerling maakt een vierkant van vier latjes en een driehoek van drie latjes, met één spijker in elke hoek. Het vierkant kan ze scheef duwen, de driehoek niet.' }],
    ['Welke verbinding kun je niet meer losmaken zonder iets kapot te maken?', 'Lassen', { bron: 'Bij het bouwen van een stalen brug worden sommige delen met bouten vastgezet en andere delen met grote hitte aan elkaar gesmolten.' }],
    ['Welke verbinding gebruik je bij een deur die open en dicht moet kunnen?', 'Een scharnier', { bron: 'Een kastdeur draait aan één kant open en dicht. Aan die kant zitten twee metalen onderdelen in het hout geschroefd.' }],
    ['Waarom zien we vanaf de aarde altijd dezelfde kant van de maan?', 'De maan draait in dezelfde tijd om haar as als om de aarde.', { bron: 'Ruimtesondes hebben de achterkant van de maan gefotografeerd. Vanaf de aarde heeft niemand die ooit gezien.' }],
    ['Welke planeet staat het dichtst bij de zon?', 'Mercurius', {"tabel": {"titel": "Omlooptijd om de zon", "kop": ["Planeet", "Omlooptijd"], "rijen": [["Mercurius", "88 dagen"], ["Venus", "225 dagen"], ["Mars", "687 dagen"], ["Jupiter", "bijna 12 jaar"]]}}],
    ['Waarom zijn de wanden van de haarvaten (capillairen) heel dun?', 'Zo kunnen stoffen makkelijk tussen het bloed en de cellen worden uitgewisseld.', { bron: 'Een rode bloedcel past maar net door een haarvat. De wand van een haarvat is maar één cel dik.' }],
    ['Een walvis is een zoogdier en geen vis. Welk kenmerk laat dat zien?', 'Hij ademt met longen en zoogt zijn jongen.', { bron: 'Een walvis komt regelmatig boven water om uit te blazen. Een kalf blijft het eerste jaar dicht bij zijn moeder.' }],
    ['Waarom is het belangrijk om genoeg vezels te eten?', 'Vezels zorgen voor een goede darmwerking.', { bron: 'Volkorenbrood, groente en peulvruchten bevatten veel vezels. Wie weinig vezels eet, heeft vaker last van verstopping.' }],
    ['Hoe helpt een vaccinatie je lichaam?', 'Je afweersysteem maakt alvast antistoffen, zodat het de ziekteverwekker later snel herkent.', { bron: 'Kinderen in Nederland krijgen via het Rijksvaccinatieprogramma onder meer een prik tegen mazelen. Sinds die prik komen de mazelen veel minder voor.' }],
    ['Wat is bestuiving bij planten?', 'Stuifmeel komt op de stamper van een bloem terecht.', { bron: 'Een fruitteler zet in het voorjaar bijenkasten in zijn appelboomgaard.' }],
    ['Hoe krijgt een ongeboren baby voedsel en zuurstof?', 'Via de placenta en de navelstreng, uit het bloed van de moeder', { bron: 'Op een echo zie je een navelstreng die loopt van de buik van de baby naar een schijf aan de wand van de baarmoeder.' }],
    ['Waar nestelt een bevruchte eicel zich bij de mens?', 'In het baarmoederslijmvlies', { bron: 'Na de bevruchting in de eileider reist het klompje cellen nog een paar dagen verder en deelt zich steeds.' }],
    ['Welk dier zorgt niet voor zijn eieren of jongen?', 'De bruine kikker', { bron: 'In het voorjaar zie je in sloten grote klonten kikkerdril. De ouders zijn dan alweer vertrokken.' }],
    ['Welk materiaal geleidt warmte het best?', 'Koper', {"tabel": {"titel": "Proef: staafjes met een klodder boter aan het eind, het andere eind in heet water (voorbeeldgegevens)", "kop": ["Staafje", "Boter gesmolten na"], "rijen": [["koper", "1 minuut"], ["ijzer", "4 minuten"], ["glas", "meer dan 10 minuten"], ["hout", "niet gesmolten"]]}}],
    ['Waarom is de handgreep van een steelpan vaak van kunststof en niet van metaal?', 'Kunststof geleidt warmte slecht, dus de handgreep wordt niet heet.', { bron: 'Een kok pakt een pan van het vuur. Het handvat is lauw, maar de bodem van de pan is heel heet.' }],
    ['Een beslagen spiegel na het douchen: welke faseovergang zie je?', 'Condenseren: waterdamp wordt water', { bron: 'Na het douchen is de lucht in de badkamer warm en vochtig. De spiegel is koud.' }],
    ['Waarom zet een stof meestal uit als hij warmer wordt?', 'De moleculen bewegen sneller en komen gemiddeld verder van elkaar.', { bron: 'Bruggen hebben kleine openingen tussen de delen van het wegdek. Op een warme dag worden die openingen kleiner.' }],
    ['Welke energievorm zit opgeslagen in een opgewonden veer?', 'Veerenergie (elastische energie)', { bron: 'Een ouderwets speelgoedautootje draai je op met een sleuteltje. Als je het loslaat, rijdt het vanzelf.' }],
    ['Wat gebeurt er met de bewegingsenergie als een fietser remt?', 'Die wordt in de remmen omgezet in warmte.', { bron: 'Na een lange afdaling in de bergen zijn de remschijven van een fiets zo heet dat je ze niet kunt aanraken.' }],
    ['Waarom voelt een metalen leuning in de winter kouder aan dan een houten leuning, terwijl ze even koud zijn?', 'Metaal geleidt warmte goed en voert de warmte van je hand snel af.', { bron: 'Na een nacht met vorst raak je een metalen hek en een houten bank aan. Allebei hebben ze de temperatuur van de buitenlucht.' }],
    ['Hoe kun je een elektromagneet sterker maken?', 'Meer windingen om de kern of een grotere stroom', { bron: 'Bij een proef tilt een spijker met 10 windingen 2 paperclips op. Met 30 windingen zijn het er 7.' }],
    ['Waarom zie je een tomaat als rood?', 'De tomaat weerkaatst rood licht en neemt de andere kleuren op.', { bron: 'In een donkere kamer met alleen een groene lamp ziet een rode tomaat er bijna zwart uit.' }],
    ['Welke drie kleuren licht zijn de primaire kleuren?', 'Rood, groen en blauw', { bron: 'Met een vergrootglas zie je op een beeldscherm kleine stipjes in drie kleuren. Samen maken ze alle kleuren, ook wit.' }],
    ['Een zwembad lijkt minder diep dan het echt is. Wat is de oorzaak?', 'Breking van licht bij het wateroppervlak', { bron: 'Een kind aan de rand van een zwembad schat de diepte op 1 meter. Volgens het bord is het water 1,30 meter diep.' }],
    ['Een boek ligt stil op tafel. Welke uitspraak klopt?', 'De tafel duwt even hard omhoog als de zwaartekracht omlaag trekt.', { bron: 'Een boek van 1 kg ligt al een uur stil op een tafel. De zwaartekracht op het boek is ongeveer 10 N.' }],
    ['Waarom zie je in hijskranen en hoogspanningsmasten veel driehoeken?', 'Een driehoek is een stevige vorm die niet scheef kan worden getrokken.', { bron: 'Een hoogspanningsmast bestaat uit stalen balken die samen veel driehoeken vormen.' }],
    ['Waarom kan een maansverduistering alleen bij volle maan plaatsvinden?', 'Alleen dan staat de aarde tussen de zon en de maan.', { bron: 'Op 7 september 2025 was in Europa een totale maansverduistering te zien: de maan werd donker roodbruin.' }],
  ];
  BRONNEN.forEach(([v, g, b]) => { const q = V.find(x => x.v === v && String(x.goed) === g); if (q) Object.assign(q, b); else (window.TT_BRONFOUT = window.TT_BRONFOUT || []).push(v); });
  const TWEELING = [["Waarom hebben geslachtscellen de helft van het gewone aantal chromosomen?","Waarom hebben geslachtscellen maar de helft van het aantal chromosomen?"],
    ["Hoe lang is de veer met 250 g eraan?","Hoe lang wordt de veer waarschijnlijk met 250 g eraan?"],
    ["Zet de levenscyclus van de kikker in de goede volgorde. Begin bij de eitjes.","Zet de ontwikkeling van een kikker in de goede volgorde."],
    ["Welke energiebron is duurzaam?","Welke energiebron is niet duurzaam?"],
    ["Hoe groot is de druk op de vloer?","Een kist met een gewicht van 600 N staat op een vlak van 0,2 m². Hoe groot is de druk op de grond?"],
    ["Waarom kiezen ontwerpers voor driehoeken?","Waarom zie je in kranen en bruggen veel driehoeken?"],
    ["Wat is bestuiving bij een bloem?","Wat is bestuiving bij planten?"],
    ["Hoe maak je een elektromagneet sterker?","Hoe kun je een elektromagneet sterker maken?"],
    ["Waarom zijn pannen zo gemaakt?","Waarom heeft een pan een metalen bodem en een handvat van kunststof?"],
    ["Schakelaar S1 staat open. Welke lampjes branden?","Schakelaar S1 in de hoofdleiding staat open. Welke lampjes branden?"]];
  TWEELING.forEach((g, k) => V.filter(q => g.includes(q.v)).forEach(q => { q.tw = 'tw' + (k + 1); }));

  window.TT = {
    vak: 'natuur-en-techniek', vakNaam: 'natuur en techniek', sleutel: 'pabo-nt-v1', groepWoord: 'onderdeel',
    domeinen: { A: 'A. Onderzoeken en ontwerpen', B: 'B. Kennis: biologie', N: 'B. Kennis: natuurkunde en techniek' },
    groepen: [
      { id: 'A.1', dom: 'A', naam: 'Onderzoeken' },
      { id: 'A.2', dom: 'A', naam: 'Ontwerpen' },
      { id: 'A.3', dom: 'A', naam: 'Instrumenten, gereedschap en gegevens' },
      { id: 'B.1', dom: 'B', naam: 'Cellen, organen, soorten en ecosystemen' },
      { id: 'B.2', dom: 'B', naam: 'Stofwisseling, voeding en het lichaam' },
      { id: 'B.3', dom: 'B', naam: 'Gedrag en aanpassing' },
      { id: 'B.4', dom: 'B', naam: 'Voortplanting en erfelijkheid' },
      { id: 'B.5', dom: 'B', naam: 'Ontwikkeling en evolutie' },
      { id: 'B.6', dom: 'N', naam: 'Materialen en stoffen' },
      { id: 'B.7', dom: 'N', naam: 'Energie en elektriciteit' },
      { id: 'B.8', dom: 'N', naam: 'Licht en geluid' },
      { id: 'B.9', dom: 'N', naam: 'Krachten en constructies' },
      { id: 'B.10', dom: 'N', naam: 'Weer, aarde en heelal' }
    ],
    doelen: {
      'A.1.1': 'Een onderzoeksmethode kiezen en de fasen van de onderzoekscyclus benoemen.',
      'A.1.2': 'Onderzoeksvraag, voorspelling en opzet kiezen, resultaten verwerken en een conclusie trekken.',
      'A.2.1': 'De fasen van de ontwerpcyclus benoemen.',
      'A.2.2': 'Het programma van eisen koppelen aan materiaal- en vormkeuze.',
      'A.3.1': 'Zorgvuldig omgaan met organismen en de juiste meetinstrumenten, grootheden en eenheden kiezen.',
      'A.3.2': 'Materiaal en gereedschap kiezen voor een prototype.',
      'A.3.3': 'Gegevens uit tabellen en grafieken halen en eenvoudige formules gebruiken.',
      'B.1.1': 'De cel beschrijven: onderdelen en hun functies.',
      'B.1.2': 'Organen van planten, dieren en mensen noemen en vorm en functie verbinden.',
      'B.1.3': 'Planten en dieren indelen op kenmerken; het begrip soort.',
      'B.1.4': 'Een ecosysteem beschrijven: levende en niet-levende factoren.',
      'B.2.1': 'Uitleggen waarom fotosynthese onmisbaar is voor het leven.',
      'B.2.2': 'Ademhaling, transport, stofwisseling en uitscheiding in samenhang toelichten.',
      'B.2.3': 'De functie van voedingsstoffen en gezonde voeding toelichten.',
      'B.2.4': 'De organen voor beweging en hun werking toelichten.',
      'B.2.5': 'Uitleggen hoe het lichaam zich verdedigt tegen ziekteverwekkers.',
      'B.2.6': 'Uitleggen hoe een ecosysteem in evenwicht blijft.',
      'B.3.1': 'De rol van zintuigen, zenuwen en hormonen bij gedrag uitleggen.',
      'B.3.2': 'Gedrag van organismen in verband brengen met hun omgeving.',
      'B.3.3': 'Uitleggen hoe organismen zijn aangepast aan biotische en abiotische factoren.',
      'B.4.1': 'Uitleggen hoe voortplanting verloopt bij planten, dieren en mensen.',
      'B.4.2': 'Kenmerken van organismen koppelen aan de manier van bevruchting.',
      'B.4.3': 'Geslachtscellen en de rol van chromosomen bij erfelijkheid toelichten.',
      'B.5.1': 'De ontwikkeling van mens en zoogdier voor en na de geboorte uitleggen.',
      'B.5.2': 'De ontwikkeling van planten uitleggen.',
      'B.5.3': 'Levenscycli van organismen beschrijven.',
      'B.5.4': 'Uitleggen hoe dieren hun eieren of jongen verzorgen.',
      'B.5.5': 'Uitleggen dat aanleg en omgeving samen de ontwikkeling bepalen.',
      'B.5.6': 'Evolutie beschrijven: variatie, selectie en isolatie.',
      'B.6.1': 'Materialen ordenen op eigenschappen.',
      'B.6.2': 'De materiaalkeuze van een product koppelen aan vorm en functie.',
      'B.6.3': 'Faseovergangen benoemen en aangeven of er energie bij nodig is of vrijkomt.',
      'B.6.4': 'De fase van een stof verklaren met het molecuulmodel.',
      'B.6.5': 'Zuivere stoffen, mengsels en scheidingsmethoden toelichten.',
      'B.7.1': 'Energievormen en (duurzame) energiebronnen onderscheiden.',
      'B.7.2': 'Energieomzettingen uitleggen; energie gaat niet verloren.',
      'B.7.3': 'Warmtetransport beschrijven en isoleren toelichten.',
      'B.7.4': 'Een elektrische huisinstallatie beschrijven, energieverbruik in huis berekenen en een energierekening begrijpen.',
      'B.7.5': 'Statische elektriciteit beschrijven.',
      'B.7.6': 'Een stroomkring beschrijven en stroomsterkte en spanning meten.',
      'B.7.7': 'Magnetisme en elektromagnetisme beschrijven.',
      'B.7.8': 'Eenvoudige stuur- en regelsystemen beschrijven.',
      'B.8.1': 'Lichtbronnen, eigenschappen van licht en schaduw beschrijven.',
      'B.8.2': 'De plaats van een spiegelbeeld bepalen.',
      'B.8.3': 'Kleuren verklaren met primaire kleuren, absorptie en weerkaatsing.',
      'B.8.4': 'Uitleggen dat licht breekt bij de overgang naar een andere stof.',
      'B.8.5': 'Beelden bij een bolle lens beredeneren.',
      'B.8.6': 'Geluidsbronnen en eigenschappen van geluid beschrijven.',
      'B.9.1': 'Krachten herkennen en druk berekenen.',
      'B.9.2': 'Uitleggen dat de resulterende kracht nul is bij rust of constante snelheid.',
      'B.9.3': 'Uitleggen dat versnellen, afremmen of bocht maken een resulterende kracht vraagt.',
      'B.9.4': 'Zinken, zweven en drijven verklaren.',
      'B.9.5': 'Overbrenging met hefbomen, tandwielen en katrollen uitleggen.',
      'B.9.6': 'Stevigheid en stabiliteit van constructies verklaren.',
      'B.9.7': 'De keuze voor een verbinding verklaren vanuit de functie.',
      'B.10.1': 'Weer beschrijven, weerinstrumenten gebruiken en het verband met de seizoenen leggen.',
      'B.10.2': 'Het zonnestelsel beschrijven.',
      'B.10.3': 'Verschijnselen verklaren door de beweging van aarde en maan.'
    },
    // Instaptoets: 20 vragen, uit elk onderdeel minstens één.
    instap: { 'A.1': 2, 'A.2': 1, 'A.3': 2, 'B.1': 1, 'B.2': 2, 'B.3': 1, 'B.4': 1, 'B.5': 2, 'B.6': 1, 'B.7': 2, 'B.8': 2, 'B.9': 2, 'B.10': 1 },
    // Proeftoets: 60 meerkeuzevragen, 30 biologie en 30 natuurkunde en techniek, met vaardigheden daartussen.
    proef: { 'A.1': 4, 'A.2': 3, 'A.3': 3, 'B.1': 5, 'B.2': 5, 'B.3': 5, 'B.4': 5, 'B.5': 5, 'B.6': 5, 'B.7': 5, 'B.8': 5, 'B.9': 5, 'B.10': 5 },
    vragen: V
  };
})();
