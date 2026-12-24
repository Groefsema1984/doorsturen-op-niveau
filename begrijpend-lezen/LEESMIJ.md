# Begrijpend lezen op Niveau (proefversie)

Adres: `op-niveau.nl/begrijpend-lezen/`. De pagina staat op `noindex` en heeft nog geen link vanaf het startscherm of de site. Sander kiest wanneer hij zichtbaar wordt en hoe hij open gaat (gratis, of als onderdeel van een pakket).

## Wat erin zit (versie 1, 7-12-2026)

- **Groep 5 tot en met 8**, in twee leesniveaus: band A (groep 5-6) en band B (groep 7-8, met feit en mening).
- **Twee thema's als kennisreeks**: *Bijen* en *Nederland en het water*. Per thema en per band staan drie teksten die op elkaar voortbouwen. Samen zijn dat 12 teksten met 66 vragen.
- **39 korte oefenteksten** (één alinea, één vraag), voor de vergelijkbare opgave na een fout en voor het herhalen.
- **Zeven deelvaardigheden**: woorden begrijpen, verwijswoorden, signaalwoorden, hoofdzaak en opbouw, tussen de regels lezen, precies lezen, en feit of mening (alleen groep 7-8).
- **Drie vraagvormen**: meerkeuze (elke foute optie hoort bij één denkfout met een eigen tip), klikken op een zin of woord in de tekst, en waar / niet waar / staat niet in de tekst. Er staan nooit drie keuzevragen achter elkaar.
- **Leerlus**: bij de eerste fout krijg je een tip en licht de alinea op. Bij de tweede fout krijg je uitleg in drie stappen (zoek de plek, lees het verband, conclusie) en licht de bewijszin op. Daarna kun je meteen een vergelijkbare korte tekst doen.
- **Herhalen op de deelvaardigheid**, nooit met dezelfde tekst. Het ritme is 2 dagen, 1 week, 2 weken, 1 maand en 2 maanden.
- **Scherm**: op een tablet of laptop staat de tekst links vast en de vraag rechts. Op een telefoon staat de tekst boven de vraag en kun je hem inklappen. Alinea's zijn genummerd. Er is een voorleesknop voor de tekst en voor de vraag.
- **Anoniem**: alles staat in `localStorage` (`opn-bl`) op het apparaat. Er gaat niets naar een server.

## Bestanden

- `bl-teksten.js`: thema's, teksten, vragen en korte oefenteksten. Uitleg over het formaat staat bovenin.
- `bl.js`: de leeromgeving (schermen, leerlus, herhalen, voorlezen).
- `bl.css`: het leesscherm. Basis: `../huisstijl/op-niveau.css` en `../app/app.css`.
- `../tools/bl-controle.js`: controleert de inhoud, ook in de GitHub-controle. Het kijkt of elke plek in de tekst bestaat, of er precies één goed antwoord is, of elke foute optie een denkfout heeft, of de afwisselregel klopt, of er per deelvaardigheid en band minstens 3 korte teksten zijn, en hoe lang de vraagzinnen zijn.
- De taalcheck (`tools/taalcheck`) controleert alle teksten in deze map.

## Onderbouwing (bronnen nagekeken op 7-12-2026)

- **Tekststructuur expliciet oefenen**: Bogaerds-Hazenberg, Evers-Vermeul & Van den Bergh (2021), *Reading Research Quarterly*. Een meta-analyse van 44 (quasi-)experimentele studies in groep 6-8, met positieve directe effecten op begrijpend lezen.
- **Lezen gekoppeld aan kennisopbouw**: Hwang, Cabell & Joyner (2022), *Scientific Studies of Reading* 26(3). Een meta-analyse van 35 studies: woordenschat ES 0,91, begrijpend lezen ES 0,40 en op gestandaardiseerde leestoetsen ES 0,25. In het Gemini-gesprek stond hier ten onrechte 0,11.
- **Leesstrategieën in de klas**: Okkinga e.a. (2018), *Educational Psychology Review* 30(4). Dat is niet *Educational Research Review*, zoals in het Gemini-gesprek stond. Het is een meta-analyse van 52 studies: d = 0,43 op eigen toetsen en d = 0,19 op gestandaardiseerde toetsen. Strategieën zijn dus nuttig, maar ze zijn niet genoeg.
- **Infereren**: Elleman (2017), *Journal of Educational Psychology*. De studie bestaat. De effectgroottes uit het Gemini-gesprek heb ik nog niet zelf in de bron gecontroleerd. Gebruik ze daarom nog niet in teksten voor ouders.
- **Kennisrijk curriculum (MORE)**: Kim e.a., Harvard. Er zijn meerdere publicaties. Controleer de precieze cijfers voordat je ze gebruikt.
- **Schrijven om te lezen**: Graham & Hebert (2011), *Harvard Educational Review*. Dit gaat over echt schrijven. Klik- en sleepvragen zijn dus niet hetzelfde en we claimen dat ook niet.
- De "meta-analyse 2026" uit het Gemini-gesprek is niet te vinden. We gebruiken hem niet.

## Feiten in de teksten

Watersnood 1953 (datum, 1836 doden, 72.000 geëvacueerden, meer dan 150 dijkdoorbraken): Rijkswaterstaat. Wilde bijen (360 soorten, meer dan de helft bedreigd): NOS. Honingbij (taken naar leeftijd, kwispeldans, 1500 eitjes per dag): Vroege Vogels. Overige jaartallen (Beemster 1612, Afsluitdijk gesloten 1932, Kinderdijk Werelderfgoed 1997, Maeslantkering 1997) zijn algemeen bekende feiten die in de Canon van Nederland of bij Rijkswaterstaat staan.

## Fase 2 (7-12-2026, gebouwd)

- **Gatentekst** (`vorm: 'gat'`, `plek`, `woord`, `o`): één signaalwoord valt weg in de tekst; het kind kiest het passende woord. Telt als keuzevraag (nooit drie keuzevragen achter elkaar). Foute opties zijn grammaticaal mogelijk maar geven het verkeerde verband; vermijd woorden die ook als bijwoord passen (zoals "toch", "ook", "bijvoorbeeld").
- **Ordenen** (`vorm: 'orden'`): de zinnen van een korte tekst (één alinea, 3-6 zinnen) staan door elkaar. Alleen in korte oefenteksten, met één logische volgorde (verwijswoorden en signaalwoorden dwingen de volgorde af).
- **Thema Verkeer**: drie teksten per band (licht en reflectoren, voorrang, dode hoek; rotonde, telefoonverbod op de fiets, schoolstraat).
- **Niveautoets A -> B**: twee ongeziene teksten (10 vragen) zonder hints; 8 goed = door naar groep 7-8. Beschikbaar na 3 gelezen teksten in band A. Wat misgaat, komt terug in het herhalen.

Feiten verkeer, gecontroleerd 7-12-2026:
- Fietsverlichting voor wit of geel, achter rood; rode achterreflector, gele pedaalreflectoren, reflectie op de wielen: rijksoverheid.nl, "Wat zijn de regels voor fietsverlichting en reflectie op een fiets?"
- Telefoon vasthouden op de fiets verboden sinds 1 juli 2019, ook bij stilstaan voor een stoplicht; houder mag: Staatsblad 2019, 237 en NOS 2252208. Voor automobilisten sinds 2002.
- Gelijkwaardig kruispunt: verkeer van rechts gaat voor (RVV 1990 art. 15).

## Fase 3 (8-12-2026, gebouwd)

- **Schema invullen** (`vorm: 'schema'`, `vakken`, `items` in de goede volgorde): de tekst blijft staan; het kind tikt de kopjes aan in de volgorde van de vakken (per alinea, of oorzaak -> gevolgen). Zelfde bediening als ordenen.
- **Thema De ruimte**: maan, zon, ISS (groep 5-6); Pluto, Mars, ruimteafval (groep 7-8).

Feiten ruimte, gecontroleerd 8-12-2026: maan gemiddeld 384.000 km; zonlicht ruim 8 minuten, Proxima Centauri ruim 4 lichtjaar; meer dan een miljoen aardes in de zon, oppervlak ongeveer 5500 °C; ISS ongeveer 400 km hoog, rondje ongeveer 92 minuten (16 zonsopkomsten per dag); André Kuipers 2004 en 2011-2012 (193 dagen); IAU-definitie planeet 2006; Mars gemiddeld ongeveer -60 °C, reis ongeveer 7 maanden; ESA: tienduizenden stukken > 10 cm, meer dan een miljoen van 1-10 cm.

## Fase 4 (8-12-2026, gebouwd)

- Kwaliteitsronde over alle teksten en vragen (dubbele onderwerpen in oefenteksten vervangen, feiten opnieuw nagekeken).
- **Thema Dieren in de winter**: drie manieren van overwinteren, de egel, vogels helpen (groep 5-6); vogeltrek, winterslaap of winterrust, vogels voeren (groep 7-8).

Feiten winter, gecontroleerd 8-12-2026: winterslaap (temperatuur tot een paar graden boven nul, egel, vleermuis, hazelmuis) en winterrust (das, beer; eekhoorn gebruikt zijn voorraad): Universiteit Utrecht, "Waarom houden sommige dieren een winterslaap?". Het Geel treft vooral groenlingen, voederplek vaak schoonmaken en verplaatsen: Vroege Vogels / Dutch Wildlife Health Centre. Boerenzwaluw overwintert in zuidelijk Afrika (ongeveer 10.000 km); jonge koekoeken trekken zonder ouders.

## Volgende stappen (fase 4)

Citeervragen (VO), groep 3-4 en VO, meer thema's (aansluitend op Topo, Geschiedenis en Natuur), een tegel op het startscherm en een koppeling met het ouderaccount.

## Groep 3, 4 en 6 (8 december)

Elk niveau heeft nu 24 teksten in 8 thema's. Nieuwe tekstsoorten: uitnodiging en kaart (`soort: 'brief'`), gedicht (`soort: 'gedicht'`, elke regel apart), recept en spelregels (instructie), nieuwsbericht en stappenplan.

Gecontroleerde feiten (groep 3-6):
- Egel: winterslaap in een nest van bladeren; eet o.a. kevers en wormen. Egel overdag in de winter = hulp nodig, geen melk geven (egelopvang).
- Specht: hakt een nestholte in een boom. Eekhoorn: verstopt noten in de herfst, vergeten noten kunnen kiemen.
- Melktanden: 20; wisselen vanaf ongeveer 6 jaar; 2x per dag 2 minuten poetsen. Handen wassen ongeveer 20 seconden.
- Giraf: 7 nekwervels, tong ongeveer 45-50 cm. Honingbij sterft meestal na steken van een mens (weerhaak).
- Vetbollen zonder netje, water verversen (Vogelbescherming). Bijenhotel: holle stengels/bamboe, zonnige plek.
- Kraanwater: grondwater en oppervlaktewater (Rijn, Maas), duininfiltratie; gebruik bijna 130 liter per persoon per dag (Vewin).
- Strandvlaggen: rood = zwemverbod, geel = gevaarlijk.
- Hans Brinker: boek van Mary Mapes Dodge (1865); de jongen in het dijkverhaal heeft in het boek geen naam; beeld in Spaarndam (1950).
- Verkeersborden: rond rood = verbod, rond blauw = gebod, driehoek = waarschuwing, omgekeerde driehoek = voorrang verlenen. Verkeersexamen in groep 7 (VVN), theorie + praktijk met fietscontrole.
- Hommel: warmt op door trillen van de vliegspieren, volk van enkele honderden, alleen jonge koninginnen overwinteren.
- Planeten: 8, Jupiter grootste. André Kuipers: 2004 (ongeveer 11 dagen) en december 2011 - juli 2012 (193 dagen) in het ISS. Perseïden in augustus.
- Sneeuwhaas: wit in de winter, zwarte oorpuntjes; hermelijn in Nederland soms wit. Kolganzen/brandganzen overwinteren in Nederland, broeden o.a. in Siberië; V-vorm bespaart energie.
- Hartslag kind in rust ongeveer 80-100 per minuut. Slaap 6-12 jaar: 9-12 uur. Gebroken arm: ongeveer 6 weken gips.
- Klittenband: George de Mestral, 1941 wandeling, patent 1955. Post-it: Spencer Silver 1968, Art Fry 1974, te koop vanaf 1980. Gloeilamp: Edison 1879.
- Beweegrichtlijn kinderen: elke dag minstens een uur (Gezondheidsraad 2017).

## Groep 8 (8-9 december)

24 teksten in 8 thema's (nieuw: Kritisch kijken). Tekstsoorten: betoog (bijenkasten, tegels, maan, plastic, gym), column, vraag-en-antwoord, nieuws/uitleg, verhaal. Elke tekst heeft minstens één kritisch-lezenvraag (standpunt, argument/tegenargument, feit/mening, bedoeling van de schrijver, neutraal of niet).

Gecontroleerde feiten (groep 8):
- Bijen in Nederland: ruim 350 soorten, ongeveer de helft van de wilde bijen op de Rode Lijst; concurrentie honingbij/wilde bij bij hoge kastdichtheid.
- Aziatische hoornaar: sinds 2017 in Nederland, in 2004 voor het eerst in Frankrijk; jaagt voor bijenkasten; melden via waarneming.nl.
- Verzilting: zoute kwel, droge zomers 2018 en 2022. Drijvende woningen IJburg (Waterbuurt), Floating Office Rotterdam (hout, zonnepanelen).
- KNMI: zware buien vaker door klimaatverandering. E-bike ondersteuning tot 25 km/u; speedpedelec tot 45 km/u, kenteken, helm, 16+.
- Fietsenstalling Utrecht Centraal: ongeveer 12.500 plaatsen, 2019, drie lagen, eerste 24 uur gratis.
- Zwart gat: eerste foto 2019 (M87, ongeveer 55 miljoen lichtjaar), Event Horizon Telescope, Heino Falcke; 2022 Sagittarius A*.
- Noorderlicht 10-11 mei 2024 in heel Nederland; zonnecyclus ongeveer 11 jaar, maximum 2024-2025; zuurstof groen/rood, stikstof blauw/paars.
- Maan: 12 mensen 1969-1972; Artemis (VS), plannen China; waterijs bij de zuidpool waarschijnlijk.
- Boskikker (Lithobates sylvaticus, Canada/noorden VS): tot ongeveer 2/3 van het lichaamswater bevriest, glucose als antivries.
- Tegenstroomprincipe in eendenpoten; ook pinguïns, dolfijnen; warmteterugwinning in ventilatie.
- Overwinterende insecten: lieveheersbeestjes in groepen, citroenvlinder als volwassen vlinder, muggenvrouwtjes in schuren.
- Internet: 29 oktober 1969 "LO" (UCLA), ARPANET 4 computers, CWI Amsterdam 1988, Berners-Lee 1989 (CERN), eerste website 1991.
- Kevlar: Stephanie Kwolek 1965 (DuPont, sinds 1946), vijf keer sterker dan staal bij hetzelfde gewicht. Bakeliet: Leo Baekeland 1907. Statiegeld kleine flesjes 1 juli 2021, blikjes 31 december 2022.
- Bewegingsonderwijs: sinds 1 augustus 2023 minimaal 2 lesuren per week (groep 3-8). Doping: WADA 1999, Dopingautoriteit; Armstrong 7 Tourzeges afgenomen in 2012.
- Paralympisch: Ludwig Guttmann, Stoke Mandeville, 29 juli 1948 (16 deelnemers boogschieten), Rome 1960 (ongeveer 400 sporters, 23 landen).
- Influencers: #reclame/#adv volgens de Reclamecode Social Media. Telefoons uit de klas: landelijke afspraak sinds 2024.

## Groep 5 en 7 aangevuld (9 december)

Groep 5 kreeg 9 teksten erbij (dierentuin, je lijf, uitvindingen), groep 7 ook 9 (Kritisch kijken, sport, je lijf). Daarmee hebben alle zes niveaus 24 teksten.

Gecontroleerde feiten (groep 5 en 7):
- Zebrastrepen: geen twee patronen gelijk; proeven met paarden in gestreepte dekens (Caro e.a., 2019): veel minder landende dazen. Verwarringstheorie is ouder en omstreden, daarom "misschien".
- Skelet: volwassene ongeveer 206 botten, baby meer (botten groeien samen); dijbeen grootste, stijgbeugel kleinste bot.
- Braille: Louis Braille (1809), blind na ongeluk in de werkplaats van zijn vader op 3-jarige leeftijd, schrift met zes puntjes bedacht rond zijn vijftiende.
- Ijslolly: verhaal over Frank Epperson (1905, 11 jaar), daarom "Er gaat een verhaal rond". Pleister: Earle Dickson, rond 1920, Johnson & Johnson (Band-Aid).
- Nepfoto's en AI: algemene kenmerken (handen, tekst, schaduwen), advies om bron en eerdere verschijning na te gaan.
- Marathon: legende Marathon-Athene (niet bewezen), 1896 ongeveer 40 km, Londen 1908 Windsor-stadion 42,195 km, vaste afstand sinds 1921.
- Spierpijn: niet door melkzuur (binnen een à twee uur weg), maar door kleine beschadigingen in spiervezels; pijn 24-48 uur later.
- Elfstedentocht: bijna 200 km, ijs overal minstens 15 cm, laatste 4 januari 1997 (winnaar Henk Angenent); KNMI: kans neemt af door klimaatverandering.
- Ebbinghaus: vergeetcurve (1885), herhalen met groeiende tussenpozen, zelf overhoren werkt beter dan teruglezen, slaap helpt bij opslaan.
- Vaccinatie: Edward Jenner 1796 (koepokken, melkmeisje, jongen James Phipps), Rijksvaccinatieprogramma sinds 1957, pokken wereldwijd uitgeroeid (1980).
- Suiker: blikje gewone cola 33 cl ongeveer 35 gram (bijna 9 klontjes van 4 gram); suiker in sap van nature; advies Voedingscentrum: water, thee zonder suiker, melk.

## Niveautoetsen per overgang (9 december)

Elke overgang (groep 3→4 tot en met 7→8) heeft nu een niveautoets van 15 vragen over 3 nieuwe teksten op het volgende niveau, zonder hints. Grens 80% (12 van 15). De toets verschijnt na 3 gelezen teksten. De controle bewaakt ook over de tekstgrens heen dat er nooit drie keuzevragen achter elkaar komen. In groep 3-4 wordt "alinea" ook in de vraag zelf "stukje".

Gecontroleerde feiten (toetsen):
- Draisine: loopmachine van Karl Drais, 1817; veiligheidsfiets rond 1885, luchtband kort daarna (Dunlop 1888).
- Kameel: bult bevat vet, geen water; kan meer dan een week zonder drinken en daarna in korte tijd circa 100 liter drinken.
- Egel: 5000 tot 7000 stekels, nachtdier, winterslaap. Brandaris op Terschelling (1594), een van de oudste vuurtorens van Nederland.
- Tulp: wild in Centraal-Azië, gekweekt in het Ottomaanse Rijk, Clusius Leiden 1593, tulpenmanie 1636-1637 (omvang van de schade omstreden, Goldgar 2007).
- Penicilline: Fleming 1928, Florey en Chain maakten het bruikbaar, Nobelprijs 1945.
- Afsluitdijk: Lely (minister van Waterstaat in 1916), overstroming 1916, bouw 1927, gesloten 28 mei 1932, ongeveer 32 km, vismigratie bij de spuisluizen.
- Vleermuizen: echolocatie, motten die zich laten vallen, sonar, klikkende blinde mensen; ongeveer 20 soorten in Nederland, alle beschermd.

## Instaptoets (9 december)

Na het kiezen van de groep krijgt een kind de keuze: eerst de instaptoets, of meteen beginnen. De instaptoets gebruikt per niveau één eigen tekst (instap-1 tot en met instap-6) met 5 vragen, zonder hints:
- Tekst op het niveau van de groep. 4 of 5 goed: nog een tekst een niveau hoger. Daarop 4 of 5 goed: daar beginnen, anders op het eigen niveau.
- 2 of minder goed op de eerste tekst: een niveau lager beginnen (niet onder groep 3). 3 goed: op het eigen niveau.
- Nooit meer dan één niveau verschil; daarna gaat het verder met de niveautoetsen. Wat misging, komt meteen in het herhalen.
- De uitslag staat alleen in localStorage (B.instap), net als alle voortgang.

Gecontroleerde feiten (instaptoets): gebroeders Wright 17 december 1903, Orville vloog 12 seconden en ongeveer 37 meter (120 voet); zout verlaagt het vriespunt van water, pekel, nadelen roest en bermen; limes langs de Rijn, Werelderfgoed UNESCO sinds 2021 (Neder-Germaanse Limes), Romeinse resten onder het Domplein (Utrecht).

## Voorleesstem (8 december)

Voorlezen gebruikt dezelfde stem als de andere vakken: Aoede (Google Chirp 3 HD) via de functie `stem` van de Op Niveau-server (`aoede.js`, kopie uit Taal op Niveau; bij een wijziging overal bijwerken). De app stuurt alleen de zin en de taal, nooit iets over het kind. Elke zin wordt één keer opgenomen en daarna uit de opslag gespeeld. Lukt dat niet, dan leest de Nederlandse stem van het apparaat die zin voor. Tempo: groep 3-4 0,8, groep 5-6 0,88, groep 7-8 0,95 (opname iets sneller afgespeeld, maximaal 1). De CSP van de pagina staat verbindingen en geluid van `pgdnappzbdlukhtjpkhk.supabase.co` toe.

## Verbeterplan neerlandicus en didacticus (10 december)

Review en literatuur: https://claude.ai/artifact/C6ykmv2TvQBaAQhcvYPtSA. Alle tien punten zijn uitgevoerd.

1. **Geen lengte-aanwijzing meer.** Het goede antwoord is niet meer vaak het langste. `bl-controle.js` meldt een fout als dat per niveau bij meer dan 35% van de meerkeuzevragen zo is.
2. **Waar, niet waar, staat niet in de tekst.** Vanaf groep 4 is er een derde knop: "staat niet in de tekst". Per niveau zijn de drie in balans; de controle bewaakt dat (waar en niet waar elk minstens 25%, vanaf groep 5 "staat niet" minstens 20%).
3. **Fouten uit de review hersteld.** Twee goede antwoorden bij klikvragen zijn opgelost; `tools/bl-klikscan.js` zoekt naar zinnen die ook goed zouden kunnen zijn.
4. **Samenvatten en zelf een vraag bedenken** na elke tekst, om en om (Graham en Hebert 2010; Rosenshine e.a. 1996). Groep 3-4 vertelt het na. Elke tekst van groep 5-8 heeft een voorbeeldsamenvatting (`sam`). Wat het kind schrijft, wordt niet bewaard of verstuurd.
5. **Meer tekstsoorten.** Label per tekst (`soort`): betoog, column, nieuws, instructie, brief, e-mail, interview, tekst met tabel, verhaal, twee teksten. Groep 7-8 heeft lange teksten van 330-520 woorden (`lang: true`).
6. **Voorkennis en leesreeksen.** Bij de eerste tekst van een onderwerp: "Wat weet je al?" en themawoorden (`BL_VOORKENNIS`). Daarna eerst de hele tekst lezen, pas dan de vragen. Per niveau is één onderwerp een leesreeks van zes teksten (kennis opbouwen, Hwang e.a. 2022).
7. **Tekststructuur met vaste schema's** (`struct`, `BL_STRUCT`): opsomming, tijdsvolgorde, oorzaak-gevolg, probleem-oplossing, vergelijking, betoog (Hebert e.a. 2016). Bij elke tekst van groep 5-8 vraagt de app welk schema past.
8. **Zeker of gok?** Eén keer per tekst schat het kind in hoe zeker het is, vóór de feedback. Het overzicht laat zien hoe vaak de inschatting klopte.
9. **Twee teksten vergelijken** (groep 7-8, soort `twee`, veld `delen`): afzender, doel, bron en tegenstrijdigheid (Bråten e.a. 2011; Primor en Katzir 2018).
   Thema `bronnen` (Twee bronnen, kerndoelenadvies 24-12 punt 3): groep 5 tot en met klas 2 (niveau 3-8), 3 teksten per niveau. Elke bron heeft een bronkaartje (maker, tekstsoort, datum). Vragen over feit of mening, perspectief, doel van de maker, datum en welke bron betrouwbaarder is; in dit thema mag feit/mening al vanaf groep 5. Leerdoel `niv{N}.bronnen` (2A, 2B, 2C). Losse bronkaartjes en misleidende koppen zitten in Taal (`L{N}.bronnen`).
10. **Leesplezier:** vrije leestekst zonder vragen (iets onder het eigen niveau, met 👍/👎) met een boekentip voor de eigen groep, en boekentips per leeftijd. Na elke tekst kiest het kind zelf wat het hierna leest, uit drie onderwerpen (De Naeghel e.a. 2012). De keuze en de tip worden niet bewaard (test: tools/bl-keuzetest.js).

Extra: **Zo doe je dat** (`BL_VOORDOEN`): per vaardigheid doet een goede lezer het hardop voor in vier denkstappen, dan oefen je samen (met de tip erbij) en dan zelf (directe instructie, Okkinga e.a. 2018).

## Kerndoelen
`kerndoelen/koppeling.json` koppelt elk leerdoel (niveau x deelvaardigheid, examenbegrip, samenvatten, lezen voor je plezier) aan de kerndoelen Nederlands (Stb. 2026, 198), in dezelfde vorm als Taal op Niveau. Maken: `node tools/bl-kerndoelen.js`; de controle (`--check`) faalt als het bestand niet bij de teksten past.

## Twee inhoudsbestanden (sinds 14-12)
- `bl-teksten.js`: groep 3-8 (niveau 1-6), Leer samenvatten, voordoen, thema's en voorkennis van de basisschool.
- `bl-teksten-vo.js`: voortgezet onderwijs (niveau 7-12), examenbegrippen, oefenexamens en open examenvragen. Nieuwe VO-inhoud hoort hier, binnen de functie `blVoInhoud` (vóór de sluitende `}`).
- `bl-vo.js` laadt het VO-bestand alleen als het nodig is: bij een bewaarde klas, een klas uit de app of de demo meteen, anders zodra een kind een klas kiest of er via het account een VO-niveau binnenkomt. Test: `node tools/bl-vo-laadtest.js`.
- In Node (alle tools) voegt `bl-teksten.js` het VO-bestand zelf toe, dus `require('bl-teksten.js')` geeft alles. Tools die met `vm` werken laden beide bestanden.
- Na een wijziging: `?v=` van het gewijzigde bestand ophogen, ook in `BL_VO_BESTAND` in bl-vo.js.

## Uitlegfilmpjes

`bl-films.js` laadt `../uitleg/films/films.json` en `koppeling.json` (vak en sleutel `lezen`, map `uitleg/films/lezen/`, leerdoel-id's zoals in `kerndoelen/koppeling.json`, bijvoorbeeld `niv4.signaal` of `examen.tekstdoel`). Na 2 fouten op hetzelfde leerdoel in één ronde (niet in één keer goed) komt onder de uitleg een kaartje "Bekijk de uitleg". Het is nooit verplicht en komt hoogstens 1x per dag per leerdoel, niet in toetsen en examens. Na het filmpje opent "Probeer er nu zelf een" de vergelijkbare opgave. Op het beginscherm staat een knop naar de bibliotheek. Wat aangeboden en bekeken is, staat alleen in localStorage `opn-films-begrijpend-lezen`. Test: `node tools/bl-filmtest.js`.

## Zwakke begrippen in herhalen

Een examenbegrip dat in een oefenexamen onder de 75% bleef (`B.zwak`), krijgt een herhaalmoment in `B.bg` (zelfde ritme 2/7/14/30/60 dagen). Een herhaalronde neemt hoogstens 2 zwakke begrippen mee, met steeds een volgende vraag uit de oefentekst van het begrip. Is een begrip twee keer achter elkaar goed in het herhalen, of wordt het begrip zelf goed geoefend, dan is het niet meer zwak. Test: `node tools/bl-begripherhaaltest.js`.

## Leesnorm per zin

Vaste regel (kwaliteitsronde 14-12): een zin in vraag, keuze, hint of uitleg is op niveau 1-2 (groep 3-4) hoogstens 8 woorden, op niveau 3-4 (groep 5-6) hoogstens 12 en op niveau 5-6 (groep 7-8) hoogstens 15. Citaten van 12 of meer tekens tussen aanhalingstekens tellen niet mee. `node tools/bl-leesnorm.js` blokkeert in de controle; de leesteksten zelf worden alleen geteld. Nieuwe of gewijzigde zinnen krijgen een nieuwe stem: verhoog `tools/bl-stem/start.txt`.

## Nakijken van woordklikvragen

Klikt een kind op hetzelfde goede woord op een andere plek in de tekst, dan telt dat ook als goed (`woordElders` in bl.js). Noemt de vraag waar je moet klikken ("Klik in alinea 3", "Klik in de zin ervoor"), dan telt het woord alleen binnen die alinea of zin. Dit geldt niet bij signaalwoordvragen (`vh: 'signaal'`), want "maar" is niet altijd een tegenstelling. Het geldt ook niet bij vragen met `streng: 1`, waar hetzelfde woord elders iets anders betekent (bijvoorbeeld "uur" of "satellieten"). Een schema met `wissel: [a, b]` accepteert de vakken a en b in beide volgordes. Test: `node tools/bl-nakijktest.js`.

## Voorleestest

`node tools/bl-voorleestest.js` leest alle teksten en vragen zoals de stem ze voorleest en zoekt emoji, dubbele zinnen, aan elkaar geplakte woorden, kapotte tekst en voorgelezen uitleg (VOORLEZEN-STANDAARD). Nagekeken meldingen die geen fout zijn (merknamen in reclameteksten, een klikkeuze die ook een tekstzin is) staan in `tools/bl-voorlees-akkoord.json`. Een nieuwe melding maakt de controle rood. Herstel de tekst, of kijk de melding na en draai `node tools/bl-voorleestest.js --akkoord`.
