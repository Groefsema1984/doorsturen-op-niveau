/* Medisch Rekenen op Niveau: opgavegenerator (versie 0.1, NIET LIVE, te keuren).
 * Elke opgave komt uit een sjabloon (zie project-files medisch-rekenen/sjablonen.md).
 * Kwaliteitslagen in de code:
 *  - laag 1 bron: alleen middelen en sterktes uit MR.MIDDELEN (= waardelijst v0.3);
 *  - laag 2 sjabloon: de opgave wordt alleen gemaakt als de uitkomst binnen de grens valt;
 *  - laag 3 rekenen: elk antwoord wordt langs drie losse routes uitgerekend (formule,
 *    verhoudingstabel, eenheden); tools/medisch-controle.js eist dat ze gelijk zijn;
 *  - laag 4 fouten: elk fout antwoord hoort bij een benoemde denkfout (fout-label);
 *  - laag 5 afspraken: druppelfactor, afronden en restdruk staan altijd in de vraag.
 * Alleen om te oefenen. In de zorg geldt altijd het protocol van de instelling en het voorschrift. */
(function (wereld) {
  'use strict';

  /* Laag 1: middelen uit de waardelijst (v0.3). Alleen wat de sjablonen hieronder gebruiken. */
  var MIDDELEN = {
    M01: { naam: 'paracetamol', vorm: 'tablet', sterkte: [500], eenheid: 'mg', breken: false },
    M03: { naam: 'paracetamol', vorm: 'drank', per_ml: 24, eenheid: 'mg' },
    M05: { naam: 'metoprololtartraat', vorm: 'tablet', sterkte: [50, 100], eenheid: 'mg', breken: true },
    M06: { naam: 'furosemide', vorm: 'tablet', sterkte: [40], eenheid: 'mg', breken: true },
    M07: { naam: 'furosemide', vorm: 'injectievloeistof', per_ml: 10, eenheid: 'mg', ampul_ml: 2 },
    M08: { naam: 'morfine', vorm: 'injectievloeistof', per_ml: 10, eenheid: 'mg', ampul_ml: 1 },
    M09: { naam: 'heparine', vorm: 'injectievloeistof', per_ml: 5000, eenheid: 'IE', flacon_ml: 5 },
    M12: { naam: 'kaliumchloride', vorm: 'concentraat', per_ml: [1, 2], eenheid: 'mmol', ampul_ml: 10 },
    M24: { naam: 'insuline (kortwerkend)', vorm: 'oplossing in spuitpomp', per_ml: 1, eenheid: 'E', spuit_ml: 50 },
    M14: { naam: 'ceftriaxon', vorm: 'poeder voor injectie', sterkte: [1000], eenheid: 'mg', oplos_ml: 10, per_ml: 100 },
    M13: { naam: 'amoxicilline', vorm: 'suspensie', per_ml: 50, eenheid: 'mg' },
    M16: { naam: 'dopamine', vorm: 'concentraat', per_ml: 40, eenheid: 'mg', ampul_ml: 5 },
    M19: { naam: 'haloperidol', vorm: 'druppels', per_ml: 2, eenheid: 'mg', druppels_per_ml: 20 },
    M20: { naam: 'prednisolon', vorm: 'tablet', sterkte: [5], eenheid: 'mg', breken: false },
    M22: { naam: 'levothyroxine', vorm: 'tablet', sterkte: [25, 50, 75, 100], eenheid: 'microgram', breken: false },
    M04: { naam: 'ibuprofen', vorm: 'tablet', sterkte: [200, 400], eenheid: 'mg', breken: false },
    M11: { naam: 'enoxaparine', vorm: 'voorgevulde spuit', per_ml: 100, eenheid: 'mg' },
    M18: { naam: 'lactulose', vorm: 'drank', per_ml: 667, eenheid: 'mg' },
    M25: { naam: 'metformine', vorm: 'tablet', sterkte: [500, 850, 1000], eenheid: 'mg', breken: false, maxKeer: 1000, maxDag: 3000 },
    M26: { naam: 'amlodipine', vorm: 'tablet', sterkte: [5, 10], eenheid: 'mg', breken: true, maxKeer: 10, maxDag: 10 },
    M27: { naam: 'oxazepam', vorm: 'tablet', sterkte: [10, 50], eenheid: 'mg', breken: false /* herkeuring 16: SmPC noemt een breukstreep, maar niet dat de tablet in gelijke doses te verdelen is */, maxKeer: 50 },
    M28: { naam: 'simvastatine', vorm: 'tablet', sterkte: [10, 20, 40], eenheid: 'mg', breken: true, maxKeer: 40, maxDag: 40 },
    M21: { naam: 'digoxine', vorm: 'tablet', sterkte: [0.125, 0.25], eenheid: 'mg', breken: false },
    /* grote ronde 22-12: ook pen en pompmengsels in de lijst, zodat de controle elke sterkte kan nakijken */
    M10: { naam: 'insuline (pen)', vorm: 'pen', per_ml: 100, eenheid: 'E', pen_ml: 3 },
    M29: { naam: 'heparine (pomp)', vorm: 'oplossing in spuitpomp', per_ml: 500, eenheid: 'IE', mengsel: [25000, 50] },
    M30: { naam: 'morfine (pomp)', vorm: 'oplossing in spuitpomp', per_ml: [1, 2], eenheid: 'mg', mengsel: [[50, 50], [100, 50]] },
    M31: { naam: 'dopamine (pomp)', vorm: 'oplossing in spuitpomp', per_ml: 4, eenheid: 'mg', mengsel: [200, 50] }
  };

  var DOMEINEN = [
    { id: 'basis', naam: 'Basis: eenheden en verhoudingen' },
    { id: 'vast', naam: 'Vaste medicatie' },
    { id: 'vloeibaar', naam: 'Vloeibare medicatie' },
    { id: 'transfusie', naam: 'Transfusie' },
    { id: 'infusie', naam: 'Infusie' },
    { id: 'gassen', naam: 'Medicinale gassen' },
    { id: 'vocht', naam: 'Vochtbalans' }
  ];

  var ROUTES = [
    { id: 1, kort: 'VIG', naam: 'Verzorgende-IG (mbo 3)' },
    { id: 2, kort: 'mbo 4', naam: 'Verpleegkunde (mbo 4)' },
    { id: 3, kort: 'hbo-v', naam: 'Verpleegkunde (hbo-v)' }
  ];

  /* Denkfouten: elk fout antwoord heeft een label, met uitleg en de basisopgave die helpt. */
  var FOUTEN = {
    F10: { naam: 'Factor 10 mis', uitleg: 'Je antwoord is 10 keer te groot of te klein. Kijk waar de komma staat en reken na met een schatting.', basis: 'B11' },
    F100: { naam: 'Factor 100 mis', uitleg: 'Je antwoord is 100 keer te groot of te klein. Kijk goed hoeveel eenheden er in 1 ml zitten.', basis: 'B11' },
    F1000: { naam: 'Factor 1000 mis', uitleg: 'Je hebt gram, milligram en microgram door elkaar gehaald. 1 g = 1000 mg en 1 mg = 1000 microgram. Zet eerst alles in dezelfde eenheid.', basis: 'B01' },
    OMG: { naam: 'Verhouding omgedraaid', uitleg: 'Je hebt de sterkte gedeeld door het voorschrift, in plaats van het voorschrift door de sterkte. Vraag jezelf: heb ik meer of minder dan 1 tablet of 1 ml nodig?', basis: 'B05' },
    DAG: { naam: 'Per dag en per keer verwisseld', uitleg: 'Lees het voorschrift nog eens: gaat het om één keer geven of om de hele dag?', basis: 'B07' },
    T60: { naam: 'Minuten en uren verwisseld', uitleg: 'Een uur heeft 60 minuten. Druppels tel je per minuut, een pomp stel je in per uur.', basis: 'B03' },
    DRF: { naam: 'Verkeerde druppelfactor', uitleg: 'Bij een gewoon infuus is 1 ml 20 druppels. Bij een bloedtransfusie is 1 ml 18 druppels. Kijk welke afspraak in de vraag staat.', basis: 'B10' },
    REST: { naam: 'Restdruk vergeten', uitleg: 'Een cilinder mag nooit helemaal leeg. Trek de restdruk eerst af van de druk op de meter.', basis: 'B12' },
    AFR: { naam: 'Verkeerd afgerond', uitleg: 'Lees de afspraak over afronden in de vraag. Zuurstofminuten rond je naar beneden af, druppels op een heel getal.', basis: 'B09' },
    VOL: { naam: 'Iets vergeten mee te tellen', uitleg: 'Tel alles mee wat erin gaat: drinken, eten, sondevoeding en infuus.', basis: 'B08' },
    PRC: { naam: 'Procent verkeerd omgezet', uitleg: 'Procent betekent per honderd. 1% van een hoeveelheid is die hoeveelheid gedeeld door 100. Bij een oplossing is 1% gelijk aan 1 gram per 100 ml.', basis: 'B04' },
    EEN: { naam: 'Eenheid niet omgerekend', uitleg: 'Je veranderde de eenheid, maar niet het getal. Zet alles eerst in dezelfde eenheid en reken dan.', basis: 'B01' },
    STAP: { naam: 'Een stap vergeten', uitleg: 'Je rekende een tussenstap uit, maar niet het eindantwoord. Lees nog eens wat er gevraagd wordt en maak de laatste stap.', basis: 'B13' },
    PROT: { naam: 'Verkeerd getal uit de vraag', uitleg: 'Je gebruikte een getal uit de vraag dat alleen ter controle is. Reken met het voorschrift.', basis: 'B13' },
    TEK: { naam: 'In en uit verwisseld', uitleg: 'Balans = wat erin gaat min wat eruit komt. Meer uit dan in? Dan is de balans negatief.', basis: 'B08' },
    ETK: { naam: 'Etiket verkeerd gelezen', uitleg: 'Lees op het etiket precies hoeveel werkzame stof er in 1 ml of in 1 tablet zit, en reken daarmee.', basis: 'B05' },
    OPT: { naam: 'Opgeteld in plaats van vermenigvuldigd', uitleg: 'Je telde twee getallen op. Bij medisch rekenen vermenigvuldig of deel je bijna altijd: hoeveelheid × sterkte, of voorschrift : sterkte.', basis: 'B05' },
    BEW: { naam: 'Verkeerde bewerking', uitleg: 'Je koos keer, delen, optellen of aftrekken verkeerd. Vraag jezelf eerst: moet het antwoord groter of kleiner worden dan het getal waarmee je begint?', basis: 'B05' },
    TEL: { naam: 'Verkeerd geteld', uitleg: 'Je telde een uur of een dag te veel of te weinig. Schrijf de begintijd en de eindtijd op en tel de uren daartussen.', basis: 'B03' },
    REK: { naam: 'Rekenfout', uitleg: 'Je aanpak klopt misschien, maar ergens ging een stap mis. Reken de stappen nog eens na.', basis: 'B05' }
  };

  /* Hulpjes */
  function kies(r, lijst) { return lijst[Math.floor(r() * lijst.length)]; }
  function tussen(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function rond(x, d) { var f = Math.pow(10, d || 0); return Math.round(x * f + 1e-9) / f; }
  function nl(x) {
    var s = (Math.round(x * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '');
    var delen = s.split('.');
    if (delen[0].replace('-', '').length > 4) delen[0] = delen[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    var uit = delen.length > 1 ? delen[0] + ',' + delen[1] : delen[0];
    return uit.replace(/^-/, '\u2212'); /* echt min-teken (checkronde 16) */
  }
  function klok(min) { var u = Math.floor(min / 60) % 24, m = Math.round(min % 60); return (u < 10 ? '0' : '') + u + ':' + (m < 10 ? '0' : '') + m; }
  /* Een afleider exact tonen als dat met hoogstens 3 decimalen kan (0,025), anders afronden op 2 (0,67). */
  function toonbaar(x) { return Math.abs(rond(x, 3) - x) < 1e-9 ? rond(x, 3) : rond(x, 2); }
  function uurMin(min) { var u = Math.floor(min / 60), m = min % 60; return m ? u + ' uur en ' + m + ' minuten' : u + ' uur'; }
  function gelijk(a, b) { return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)); }

  /* Laag 3, route C: reken met eenheden. Elke grootheid is {w: waarde, e: {eenheid: macht}}. */
  var BASIS = { g: ['g', 1], mg: ['g', 1e-3], microgram: ['g', 1e-6], l: ['l', 1], ml: ['l', 1e-3], uur: ['s', 3600], min: ['s', 60], IE: ['IE', 1], druppel: ['dr', 1], bar: ['bar', 1], tablet: ['tab', 1], kg: ['kg', 1] };
  function q(w, eenheid) { var e = {}; var b = BASIS[eenheid]; e[b[0]] = 1; return { w: w * b[1], e: e }; }
  function maal(a, b, deel) {
    var e = {}, k;
    for (k in a.e) e[k] = (e[k] || 0) + a.e[k];
    for (k in b.e) e[k] = (e[k] || 0) + (deel ? -b.e[k] : b.e[k]);
    for (k in e) if (e[k] === 0) delete e[k];
    return { w: deel ? a.w / b.w : a.w * b.w, e: e };
  }
  function per(a, b) { return maal(a, b, true); }
  function naar(x, eenheden) { /* eenheden: {eenheid: macht}; controleert dat de dimensie klopt */
    var doel = { w: 1, e: {} };
    for (var k in eenheden) { var m = eenheden[k]; for (var i = 0; i < Math.abs(m); i++) doel = maal(doel, q(1, k), m < 0); }
    var a = Object.keys(x.e).sort().map(function (k) { return k + x.e[k]; }).join();
    var b = Object.keys(doel.e).sort().map(function (k) { return k + doel.e[k]; }).join();
    if (a !== b) throw new Error('Eenheden kloppen niet: ' + a + ' is geen ' + b);
    return x.w / doel.w;
  }

  /* Sjablonen. maak(r, route) geeft null als de opgave niet binnen de grenzen valt (laag 2). */
  var SJ = {};

  SJ.B01 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Milligram en microgram', maak: function (r, route) {
    if (route === 3 && r() < 0.5) {
      var g = kies(r, [0.0005, 0.00125, 0.0025, 0.005]); var mc = rond(g * 1e6, 3); var mg0 = rond(g * 1000, 3);
      return { tekst: 'Op een etiket staat ' + nl(g * 1000) + ' mg. Het voorschrift is in microgram. Hoeveel microgram is ' + nl(g * 1000) + ' mg?', eenheid: 'microgram',
        routes: [mc, g / 1e-6, naar(q(g, 'g'), { microgram: 1 })],
        fouten: [['EEN', mg0, "Je veranderde alleen de eenheid, niet het getal. Microgram is 1000 keer kleiner dan mg, dus het getal wordt 1000 keer groter."], ['F1000', mc * 1000, "Je vermenigvuldigde met 1.000.000. Dat is de stap van gram naar microgram. Van mg naar microgram is één stap: × 1000."], ['F10', mc * 10, "Je vermenigvuldigde met 10.000 in plaats van met 1000. Je antwoord is 10 keer te groot."]],
        stappen: ['1 g = 1000 mg = 1.000.000 microgram.', nl(g * 1000) + ' mg × 1000 = ' + nl(mc) + ' microgram.', 'In gram is dat ' + String(g).replace('.', ',') + ' g.'] };
    }
    var mg = kies(r, [0.025, 0.05, 0.1, 0.125, 0.25, 0.5, 1.5, 2.5]);
    var a = mg * 1000;
    return { tekst: 'Hoeveel microgram is ' + nl(mg) + ' mg?', eenheid: 'microgram',
      routes: [a, mg / 0.001, naar(q(mg, 'mg'), { microgram: 1 })],
      fouten: [['F1000', mg / 1000, "Je deelde door 1000 in plaats van te vermenigvuldigen. Microgram is een kleinere eenheid, dus je krijgt een groter getal."], ['F10', a / 10, "Je vermenigvuldigde met 100 in plaats van met 1000."], ['F10', a * 10, "Je vermenigvuldigde met 10.000 in plaats van met 1000."], ['EEN', mg, "Je veranderde alleen de eenheid, niet het getal. Van mg naar microgram doe je × 1000."]],
      stappen: ['1 mg = 1000 microgram.', nl(mg) + ' × 1000 = ' + nl(a) + ' microgram.'] };
  } };

  SJ.B03 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Uren en minuten', maak: function (r, route) {
    if (route === 3) {
      var min = kies(r, [90, 135, 165, 195, 225, 255, 285, 315]); var h = min / 60; var hu = Math.floor(h), hm = min - hu * 60;
      return { tekst: 'Een infuus loopt ' + min + ' minuten. Hoeveel uur is dat? Geef je antwoord als kommagetal.', eenheid: 'uur',
        routes: [h, min / 6 / 10, naar(q(min, 'min'), { uur: 1 })],
        fouten: [['T60', hu + hm / 100, 'Je schreef ' + hu + ' uur en ' + hm + ' minuten als ' + nl(hu + hm / 100) + '. Maar ' + hm + ' minuten is ' + nl(hm / 60) + ' uur, want je deelt door 60.'], ['T60', min / 100, 'Je deelde door 100. Een uur heeft 60 minuten: deel door 60.'], ['OMG', min * 60, 'Je vermenigvuldigde met 60. Van minuten naar uren deel je door 60.']],
        stappen: [min + ' : 60 = ' + nl(h) + ' uur.', 'Controle: ' + nl(h) + ' uur is ' + hu + ' uur en ' + nl(hm / 60) + ' × 60 = ' + hm + ' minuten. ' + (hu * 60) + ' + ' + hm + ' = ' + min + ' minuten.'] };
    }
    var u = kies(r, [1.5, 2.5, 3, 4, 6, 8, 12]);
    var a = u * 60;
    return { tekst: 'Een infuus loopt ' + nl(u) + ' uur. Hoeveel minuten is dat?', eenheid: 'minuten',
      routes: [a, u * 30 * 2, naar(q(u, 'uur'), { min: 1 })],
      fouten: [['T60', u * 100, "Je rekende met 100 minuten per uur. Een uur heeft 60 minuten."], ['T60', u / 60, "Je deelde door 60. Van uren naar minuten vermenigvuldig je met 60."], ['EEN', u, "Je veranderde alleen de eenheid, niet het getal. 1 uur is 60 minuten: doe × 60."]],
      stappen: ['1 uur = 60 minuten.', nl(u) + ' × 60 = ' + nl(a) + ' minuten.'] };
  } };

  SJ.B05 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Verhoudingstabel', maak: function (r, route) {
    var ml = kies(r, [5, 10]); var mg = kies(r, [100, 125, 250]) * (ml / 5);
    var wil = kies(r, route === 3 ? [0.6, 0.8, 1.2, 1.4, 2.4] : [0.5, 2, 3, 4]) * mg; if (Math.abs(rond(wil, 1) - wil) > 1e-9) return null;
    var a = wil / mg * ml;
    return { tekst: 'In ' + nl(ml) + ' ml drank zit ' + nl(mg) + ' mg. Hoeveel ml bevat ' + nl(wil) + ' mg?', eenheid: 'ml',
      routes: [a, wil / (mg / ml), naar(per(q(wil, 'mg'), per(q(mg, 'mg'), q(ml, 'ml'))), { ml: 1 })],
      fouten: [['OMG', mg / wil * ml, "Je draaide de verhouding om: je deelde de bekende hoeveelheid door de gevraagde hoeveelheid."], ['STAP', wil / mg, "Je rekende uit hoeveel keer zoveel het is, maar vergat dat getal nog keer de ml te doen."], ['F10', a * 10, "De komma staat één plek verkeerd: je antwoord is 10 keer te groot."]],
      stappen: ['Maak een verhoudingstabel: ' + nl(mg) + ' mg hoort bij ' + nl(ml) + ' ml.', nl(wil) + ' mg is ' + nl(wil / mg) + ' keer zoveel.', nl(wil / mg) + ' × ' + nl(ml) + ' ml = ' + nl(a) + ' ml.'] };
  } };

  /* Basissommen per denkfout (ronde 2): wie een denkfout twee keer maakt, oefent eerst deze kale som. */
  SJ.B07 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Per keer en per dag', maak: function (r, route) {
    var keer = kies(r, [2, 3, 4]); var pk = kies(r, route === 1 ? [1, 2] : [1, 2, 250, 500]); var eh = pk > 10 ? 'mg' : 'tablet' + (pk > 1 ? 'ten' : '');
    var vraagDag = r() < 0.5; var a = vraagDag ? keer * pk : pk;
    var vs = keer + ' dd ' + pk + ' ' + eh;
    return { tekst: 'Voorschrift: ' + vs + '. "' + keer + ' dd" betekent ' + keer + ' keer per dag. ' + (vraagDag ? 'Hoeveel ' + (pk > 10 ? 'mg' : 'tabletten') + ' krijgt de patiënt per dag?' : 'Hoeveel ' + (pk > 10 ? 'mg' : 'tabletten') + ' geef je per keer?'), eenheid: pk > 10 ? 'mg' : vraagDag ? 'tabletten per dag' : 'tabletten',
      routes: [a, vraagDag ? pk * keer : keer * pk / keer, vraagDag ? keer * pk : pk],
      fouten: vraagDag ? [['DAG', pk, 'Dit is de hoeveelheid per keer. Per dag doe je nog × ' + keer + '.'], ['DAG', pk * (keer + 1), 'Je rekende met ' + (keer + 1) + ' keer per dag. ' + keer + ' dd is ' + keer + ' keer per dag.'], ['DAG', pk * (keer - 1), 'Je rekende met ' + (keer - 1) + ' keer per dag. ' + keer + ' dd is ' + keer + ' keer per dag.'], ['DAG', keer + pk, 'Je telde op. Per dag = aantal keer × hoeveelheid per keer.'], ['DAG', keer * pk * 2, 'Je rekende elke keer het dubbele. Per keer is ' + pk + ', dus per dag ' + keer + ' × ' + pk + '.']]
        : [['DAG', keer * pk, 'Dit is de hoeveelheid per dag. De vraag is per keer: dat staat in het voorschrift na "dd".'], ['DAG', keer, 'Je gaf het aantal keer per dag. De vraag is hoeveel per keer.'], ['DAG', pk * 2, 'Je verdubbelde. Per keer is precies wat na "dd" staat.'], ['DAG', pk * (keer + 1), 'Je rekende uit hoeveel er per dag nodig is, plus één keer extra. De vraag is per keer.'], ['DAG', pk / 2, 'Je deelde de hoeveelheid per keer door 2. Per keer is precies wat na "dd" staat.']],
      stappen: vraagDag ? [keer + ' dd = ' + keer + ' keer per dag, elke keer ' + pk + ' ' + eh + '.', keer + ' × ' + pk + ' = ' + a + ' per dag.'] : ['Na "' + keer + ' dd" staat de hoeveelheid per keer: ' + pk + ' ' + eh + '.'] };
  } };

  SJ.B08 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Erin en eruit: de balans', maak: function (r) {
    var inn = kies(r, [1500, 1800, 2000, 2200, 2500]); var uit = kies(r, [1400, 1700, 1900, 2100, 2600]); var a = inn - uit; if (!a) return null;
    return { tekst: 'Er ging vandaag ' + nl(inn) + ' ml vocht in de patiënt en er kwam ' + nl(uit) + ' ml uit. Wat is de vochtbalans in ml? Balans = in − uit. Gebruik een min-teken als de balans negatief is.', eenheid: 'ml',
      routes: [a, -(uit - inn), inn + (-uit)],
      fouten: [['TEK', -a, 'Je rekende uit − in. De balans is in − uit.'], ['REK', a + (a > 0 ? -1000 : 1000), 'Je rekende met de duizendtallen verkeerd. ' + nl(inn) + ' − ' + nl(uit) + ' = ' + nl(a) + '.'], ['STAP', inn, 'Je gaf alleen wat erin ging. Trek er nog af wat eruit kwam: ' + nl(inn) + ' − ' + nl(uit) + ' = ' + nl(a) + '.']],
      stappen: ['In − uit = ' + nl(inn) + ' − ' + nl(uit) + ' = ' + nl(a) + ' ml.', a > 0 ? 'Positief: er bleef vocht in het lichaam.' : 'Negatief: er ging meer uit dan erin.'] };
  } };

  SJ.B09 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Afronden', maak: function (r) {
    var x = rond(kies(r, [3, 7, 12, 24, 31, 42]) + kies(r, [0.15, 0.35, 0.45, 0.55, 0.65, 0.85]), 2); var heel = r() < 0.5;
    var a = heel ? Math.round(x) : Math.floor(x);
    return { tekst: 'Je rekende ' + nl(x) + ' uit. ' + (heel ? 'Rond af op een heel getal, zoals bij druppels per minuut.' : 'Rond af naar beneden op hele dagen, want op de laatste dag is er niet genoeg meer.') + ' Wat is het antwoord?', eenheid: '', geheel: true,
      routes: [a, heel ? Math.floor(x + 0.5) : x - (x % 1), heel ? Number(x.toFixed(0)) : Math.trunc(x)],
      fouten: heel ? [['AFR', Math.floor(x) === a ? a + 1 : Math.floor(x), 'Bij afronden kijk je naar het cijfer na de komma: 5 of meer gaat omhoog, minder dan 5 gaat omlaag.'], ['AFR', Math.floor(x) === a ? a - 1 : a + 1, 'Je rondde een hele stap te ver af. Kies het hele getal dat het dichtst bij ' + nl(x) + ' ligt.'], ['AFR', Math.floor(x) === a ? a + 2 : a - 2, 'Je rondde te ver af. Het antwoord ligt vlak bij ' + nl(x) + '.']]
        : [['AFR', a + 1, 'Je rondde naar boven af. Bij dagen voorraad rond je altijd naar beneden af.'], ['AFR', a - 1, 'Je rondde een dag te veel naar beneden af. Laat alleen het deel na de komma weg.'], ['AFR', a + 2, 'Je rondde naar boven af, en nog een dag te ver. Bij dagen voorraad rond je naar beneden af.']],
      stappen: [heel ? 'Kijk naar het eerste cijfer na de komma: ' + String(x).split('.')[1][0] + '. ' + (x % 1 >= 0.5 ? 'Dat is 5 of meer: omhoog.' : 'Dat is minder dan 5: omlaag.') : 'Naar beneden afronden: je laat alles na de komma weg.', 'Antwoord: ' + a + '.'] };
  } };

  SJ.B10 = { domein: 'basis', routes: [2, 3], trede: 1, titel: 'Druppels en milliliter', maak: function (r) {
    var bloed = r() < 0.3; var f = bloed ? 18 : 20; var ml = kies(r, [2, 3, 5, 10, 15]); var a = ml * f;
    return { tekst: 'Afspraak bij ' + (bloed ? 'bloed: 1 ml = 18 druppels' : 'een gewoon infuus: 1 ml = 20 druppels') + '. Hoeveel druppels zijn ' + ml + ' ml?', eenheid: 'druppels',
      routes: [a, f * ml, naar(maal(q(ml, 'ml'), per(q(f, 'druppel'), q(1, 'ml'))), { druppel: 1 })],
      fouten: [['DRF', ml * (bloed ? 20 : 18), 'Je gebruikte de verkeerde druppelfactor. Hier is 1 ml ' + f + ' druppels.'], ['DRF', ml * 15, 'Je rekende met 15 druppels per ml. Gebruik altijd de afspraak uit de vraag: ' + f + '.'], ['OMG', rond(ml / f, 2), 'Je deelde door de druppelfactor. Van ml naar druppels vermenigvuldig je.'], ['DRF', ml * 60, 'Je rekende met 60 druppels per ml (een microdruppelsysteem). Hier is 1 ml ' + f + ' druppels.']],
      stappen: ['1 ml = ' + f + ' druppels.', ml + ' × ' + f + ' = ' + a + ' druppels.'] };
  } };

  SJ.VM01 = { domein: 'vast', routes: [1, 2, 3], trede: 1, titel: 'Tabletten per keer', maak: function (r) {
    var mid = MIDDELEN[kies(r, ['M01', 'M04', 'M05', 'M06', 'M20', 'M25', 'M26', 'M27', 'M28'])];
    var st = kies(r, mid.sterkte);
    var aantal = kies(r, mid.breken ? [0.5, 1, 1.5, 2] : mid.naam === 'paracetamol' || mid.naam === 'ibuprofen' ? [1, 2] : [1, 2, 3]);
    var vs = st * aantal;
    if (aantal < 0.5 || aantal > 3) return null;
    if (mid.naam === 'ibuprofen' && vs > 600) return null; /* gangbaar 200-600 mg per keer (panel 15) */
    if (mid.maxKeer && vs > mid.maxKeer) return null; /* bronnen 21-12: metformine max 1000 mg per keer, amlodipine max 10 mg per dag (1 dd), oxazepam max 50 mg */
    if (mid.naam === 'oxazepam' && st === 50) return null; /* panel 21: 50 mg per keer alleen met context */
    if (mid.naam === 'simvastatine' && [10, 20, 40].indexOf(vs) < 0) return null; /* gangbare doses (SmPC) */
    if (aantal === 1 || aantal === 3 && mid.naam === 'prednisolon') return null; /* panel 21: dan blijven er te weinig echte denkfouten over als keuze */
    var halfTekst = mid.breken ? ' Volgens de bijsluiter mag je deze tablet halveren.' : '';
    var dd = kies(r, { paracetamol: [3, 4], ibuprofen: [3], metoprololtartraat: [2], furosemide: [1], prednisolon: [1], metformine: [2, 3], amlodipine: [1], oxazepam: [3], simvastatine: [1] }[mid.naam] || [1]);
    if (mid.maxDag && vs * dd > mid.maxDag || mid.naam === 'paracetamol' && vs * dd > 4000 || mid.naam === 'ibuprofen' && vs * dd > 2400) return null;
    return { tekst: 'Voorschrift: ' + nl(vs) + ' mg ' + mid.naam + ' per keer, ' + dd + ' dd. Op de afdeling zijn tabletten van ' + nl(st) + ' mg.' + halfTekst + ' Hoeveel tabletten geef je per keer?', eenheid: 'tabletten', beeld: { soort: 'doos', naam: mid.naam, vorm: 'tabletten', sterkte: nl(st) + ' mg per tablet', extra: mid.breken ? 'met breukstreep' : '' }, middel: mid.naam,
      routes: [vs / st, aantal, naar(per(q(vs, 'mg'), per(q(st, 'mg'), q(1, 'tablet'))), { tablet: 1 })],
      fouten: [['OMG', st / vs, "Je deelde de sterkte door het voorschrift. Het moet andersom: voorschrift gedeeld door sterkte."], ['F10', vs / st * 10, "Je antwoord is 10 keer te groot. Zoveel tabletten per keer geef je nooit; schat altijd eerst."], ['EEN', vs, "Je nam het aantal mg als aantal tabletten. Deel het voorschrift door de sterkte van één tablet."], ['DAG', dd > 1 ? aantal * dd : -1, 'Je rekende voor de hele dag (' + dd + ' keer). De vraag is hoeveel tabletten per keer.'], ['STAP', mid.breken ? aantal * 2 : -1, 'Je telde halve tabletten. De vraag is hoeveel hele tabletten: ' + nl(vs) + ' : ' + nl(st) + '.'], ['AFR', aantal % 1 ? Math.ceil(aantal) : -1, 'Je rondde af naar een hele tablet. Deze tablet mag je volgens de bijsluiter halveren, dus een halve tablet kan.']].concat(mid.sterkte.filter(function (x) { return x !== st; }).map(function (x) { return ['ETK', vs / x, 'Je rekende met tabletten van ' + nl(x) + ' mg. Lees het etiket: hier zijn tabletten van ' + nl(st) + ' mg.']; })).filter(function (f) { return f[1] > 0; }),
      stappen: ['Voorschrift gedeeld door sterkte.', nl(vs) + ' mg : ' + nl(st) + ' mg = ' + metEenheid(vs / st, 'tabletten') + '.', vs === st ? 'Schatting: het voorschrift is gelijk aan de sterkte, dus precies één tablet.' : 'Schatting: het voorschrift is ' + (vs > st ? 'meer' : 'minder') + ' dan de sterkte van één tablet, dus ' + (vs > st ? 'meer' : 'minder') + ' dan één tablet.'] };
  } };

  SJ.VM05 = { domein: 'vast', routes: [1, 2, 3], trede: 2, titel: 'Gram en microgram in het voorschrift', maak: function (r) {
    if (r() < 0.5) {
      var g = 1; /* panel 20b: bij 0,5 g blijft er geen tweede echte denkfout over */ var st = 500; var a = g * 1000 / st;
      return { tekst: 'Voorschrift: ' + nl(g) + ' g paracetamol per keer. Je hebt tabletten van ' + st + ' mg. Hoeveel tabletten geef je per keer?', eenheid: 'tabletten', middel: 'paracetamol',
        routes: [a, (g / (st / 1000)), naar(per(q(g, 'g'), per(q(st, 'mg'), q(1, 'tablet'))), { tablet: 1 })],
        fouten: [['EEN', g, "Je nam het aantal gram als aantal tabletten. Zet eerst om: 1 g is 1000 mg; deel daarna door de sterkte van de tablet."], ['OMG', st / (g * 1000), "Je deelde de sterkte door het voorschrift. Het moet andersom."], ['F10', a * 10, "Je rekende 1 g als 10.000 mg. 1 g = 1000 mg."]],
        stappen: ['Zet eerst alles in dezelfde eenheid: ' + nl(g) + ' g = ' + nl(g * 1000) + ' mg.', nl(g * 1000) + ' mg : ' + st + ' mg = ' + metEenheid(a, 'tabletten') + '.'] };
    }
    return null; /* panel 20: levothyroxine wordt in microgram voorgeschreven, niet in mg (zie VM14) */
  } };

  SJ.VL01 = { domein: 'vloeibaar', routes: [1, 2, 3], trede: 1, titel: 'Milliliter drank', maak: function (r) {
    var mid = MIDDELEN[kies(r, ['M03', 'M13'])];
    var ml = kies(r, mid.per_ml === 24 ? [2.5, 5, 7.5, 10, 12.5, 15, 20] : [2.5, 5, 7.5, 10, 12.5, 15]);
    var mg = ml * mid.per_ml;
    return { tekst: 'Voorschrift: ' + nl(mg) + ' mg ' + mid.naam + ' per keer. Op het etiket staat: ' + mid.per_ml + ' mg/ml. Hoeveel ml geef je?', eenheid: 'ml', middel: mid.naam, beeld: { soort: 'fles', naam: mid.naam, vorm: mid.vorm, sterkte: mid.per_ml + ' mg/ml', extra: mid.vorm === 'suspensie' ? 'schudden voor gebruik' : '' },
      routes: [mg / mid.per_ml, ml, naar(per(q(mg, 'mg'), per(q(mid.per_ml, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['OMG', mid.per_ml / mg, "Je deelde de sterkte per ml door het voorschrift. Het moet andersom: voorschrift gedeeld door de sterkte per ml."], ['F10', ml * 10, "Je antwoord is 10 keer te groot. Zoveel ml drank per keer is niet logisch; schat eerst."], ['BEW', mg * mid.per_ml, "Je vermenigvuldigde in plaats van te delen. Om het aantal ml te vinden, deel je het voorschrift door de sterkte per ml."], ['ETK', rond(ml / 2, 2), 'Je rekende met het dubbele van de sterkte. Op het etiket staat ' + mid.per_ml + ' mg per ml.'], ['ETK', ml * 2, 'Je rekende met de helft van de sterkte. Op het etiket staat ' + mid.per_ml + ' mg per ml.']],
      stappen: ['In 1 ml zit ' + mid.per_ml + ' mg.', nl(mg) + ' mg : ' + mid.per_ml + ' mg/ml = ' + nl(ml) + ' ml.'] };
  } };

  SJ.VL03 = { domein: 'vloeibaar', routes: [1, 2], trede: 2, titel: 'Druppels', maak: function (r) {
    var mid = MIDDELEN.M19; var mg = kies(r, [0.5, 1, 1.5, 2, 2.5, 3]);
    var ml = mg / mid.per_ml; var a = ml * mid.druppels_per_ml;
    return { tekst: 'Voorschrift: ' + nl(mg) + ' mg haloperidol per keer. Het flesje bevat ' + mid.per_ml + ' mg/ml. Bij dit flesje geldt: 1 ml = ' + mid.druppels_per_ml + ' druppels. Hoeveel druppels geef je?', eenheid: 'druppels', middel: mid.naam,
      routes: [a, mg * (mid.druppels_per_ml / mid.per_ml), naar(maal(per(q(mg, 'mg'), per(q(mid.per_ml, 'mg'), q(1, 'ml'))), per(q(20, 'druppel'), q(1, 'ml'))), { druppel: 1 })],
      fouten: [['STAP', ml, "Je stopte bij het aantal ml. De vraag gaat over druppels: doe het aantal ml nog keer 20."], ['OMG', Math.round(mid.per_ml / mg * 20), "Je draaide de deling om: je deelde de sterkte door het voorschrift."], ['STAP', mg * 20, "Je deed het aantal mg keer 20, maar vergat eerst om te rekenen naar ml. In 1 ml zit " + mid.per_ml + " mg."]],
      stappen: ['Eerst de ml: ' + nl(mg) + ' mg : ' + mid.per_ml + ' mg/ml = ' + nl(ml) + ' ml.', 'Dan de druppels: ' + nl(ml) + ' ml × 20 = ' + nl(a) + ' druppels.'] };
  } };

  SJ.VL05 = { domein: 'vloeibaar', routes: [2, 3], trede: 2, titel: 'Milliliter uit een ampul', maak: function (r) {
    var mid = MIDDELEN[kies(r, ['M07', 'M08'])];
    var ml = mid.ampul_ml === 2 ? kies(r, [0.5, 1.5, 2]) : kies(r, [0.25, 0.5, 0.75]);
    var mg = ml * mid.per_ml;
    if (ml > mid.ampul_ml) return null;
    return { tekst: 'Voorschrift: ' + nl(mg) + ' mg ' + mid.naam + '. De ampul bevat ' + mid.per_ml + ' mg/ml, ' + mid.ampul_ml + ' ml per ampul. Hoeveel ml trek je op?', eenheid: 'ml', middel: mid.naam, beeld: { soort: 'ampul', naam: mid.naam, vorm: 'injectievloeistof', sterkte: mid.per_ml + ' mg/ml', extra: mid.ampul_ml + ' ml' },
      routes: [mg / mid.per_ml, ml, naar(per(q(mg, 'mg'), per(q(mid.per_ml, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['OMG', mid.per_ml / mg, "Je deelde de sterkte door het voorschrift. Het moet andersom: voorschrift gedeeld door de sterkte per ml."], ['EEN', mg, "Je nam het aantal mg als aantal ml. Deel het voorschrift door de sterkte per ml. Zoveel ml past niet eens in de ampul."], ['STAP', mg / (mid.per_ml * mid.ampul_ml), 'Je rekende uit welk deel van een ampul je nodig hebt. De vraag gaat over ml: één ampul is ' + mid.ampul_ml + ' ml.']],
      stappen: ['In 1 ml zit ' + mid.per_ml + ' mg.', nl(mg) + ' mg : ' + mid.per_ml + ' mg/ml = ' + nl(ml) + ' ml.', 'Controle: dat past in één ampul van ' + mid.ampul_ml + ' ml.'] };
  } };

  SJ.VL07 = { domein: 'vloeibaar', routes: [3], trede: 2, titel: 'Heparine in IE per kg', maak: function (r) {
    var kg = kies(r, [60, 65, 70, 75, 80, 85, 90]); var ie = kg * 80; var ml = ie / 5000;
    return { tekst: 'Een patiënt van ' + kg + ' kg krijgt een oplaaddosis heparine intraveneus van 80 IE per kg. De flacon bevat 5000 IE/ml. Hoeveel ml trek je op? Rond af op twee decimalen.', dec: 2, max: 5, eenheid: 'ml', middel: 'heparine', beeld: { soort: 'flacon', naam: 'heparine', vorm: 'injectievloeistof', sterkte: '5000 IE/ml', extra: '5 ml (25.000 IE)' },
      routes: [ie / 5000, ml, naar(per(q(ie, 'IE'), per(q(5000, 'IE'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['OMG', 5000 / ie, "Je deelde 5000 door het voorschrift. Het moet andersom: voorschrift gedeeld door 5000 IE per ml."], ['F10', ml / 10, "Je antwoord is 10 keer te klein. Reken met 5000 IE per ml, niet met 50.000."], ['F10', ml * 10, "Je antwoord is 10 keer te groot. Reken met 5000 IE per ml, niet met 500."], ['STAP', 5, "Je nam de hele flacon van 5 ml. Daar zit 25.000 IE in: veel te veel. Reken uit hoeveel ml je nodig hebt."], ['OMG', ie / 1000, "Je deelde door 1000 in plaats van door 5000 IE per ml."], ['STAP', 0.02, "Je vergat het gewicht. De dosis is 80 IE per kg: eerst × " + kg + " kg."], ['PROT', rond(kg * 100 / 5000, 2), "Je rekende met 100 IE per kg. Het voorschrift is 80 IE per kg."]],
      stappen: ['Dosis: ' + kg + ' kg × 80 IE = ' + nl(ie) + ' IE.', 'In 1 ml zit 5000 IE.', nl(ie) + ' IE : 5000 IE/ml = ' + nl(ml) + ' ml.'] };
  } };

  SJ.TR01 = { domein: 'transfusie', routes: [2, 3], trede: 2, titel: 'Druppels per minuut bij een transfusie', maak: function (r) {
    var ml = kies(r, [250, 275, 300]); var uur = kies(r, [2, 2.5, 3]);
    var exact = ml * 18 / (uur * 60); var a = Math.round(exact);
    if (a < 10 || a > 60) return null;
    return { tekst: 'Een zak erytrocyten van ' + ml + ' ml moet in ' + nl(uur) + ' uur inlopen. Afspraak bij bloed: 1 ml = 18 druppels. Hoeveel druppels per minuut? Rond af op een heel getal.', eenheid: 'druppels per minuut',
      routes: [a, Math.round(ml / (uur * 60) * 18), Math.round(naar(per(maal(q(ml, 'ml'), per(q(18, 'druppel'), q(1, 'ml'))), q(uur, 'uur')), { druppel: 1, min: -1 }))],
      fouten: [['DRF', Math.round(ml * 20 / (uur * 60)), "Je rekende met 20 druppels per ml. Volgens de afspraak in de vraag is 1 ml bloed 18 druppels."], ['T60', Math.round(ml * 18 / uur), "Je deelde door de uren in plaats van door de minuten. Druppels tel je per minuut."], ['STAP', Math.round(ml / (uur * 60)), "Je vergat de ml om te rekenen naar druppels (× 18)."], ['AFR', exact % 1 >= 0.5 ? Math.floor(exact) : Math.ceil(exact), 'Je rondde de verkeerde kant op af. ' + nl(rond(exact, 2)) + ' wordt ' + a + ': vanaf ,5 rond je naar boven af, daaronder naar beneden.'], ['T60', Math.round(ml * 18 / (uur * 100)), 'Je rekende met 100 minuten per uur. Een uur heeft 60 minuten.']],
      stappen: ['Totaal druppels: ' + nl(ml) + ' ml × 18 = ' + nl(ml * 18) + ' druppels.', 'Totaal minuten: ' + nl(uur) + ' × 60 = ' + nl(uur * 60) + ' minuten.', nl(ml * 18) + ' : ' + nl(uur * 60) + ' = ' + nl(rond(exact, 2)) + ', afgerond ' + a + ' druppels per minuut.'] };
  } };

  SJ.IN01 = { domein: 'infusie', routes: [2, 3], trede: 1, titel: 'Druppels per minuut bij een infuus', maak: function (r) {
    var ml = kies(r, [500, 1000]); var uur = kies(r, [4, 6, 8, 12]);
    var exact = ml * 20 / (uur * 60); var a = Math.round(exact);
    if (a < 10 || a > 60) return null;
    return { tekst: 'Er moet ' + nl(ml) + ' ml NaCl 0,9% in ' + uur + ' uur inlopen. Afspraak: 1 ml = 20 druppels. Hoeveel druppels per minuut? Rond af op een heel getal.', eenheid: 'druppels per minuut',
      routes: [a, Math.round(ml / uur / 60 * 20), Math.round(naar(per(maal(q(ml, 'ml'), per(q(20, 'druppel'), q(1, 'ml'))), q(uur, 'uur')), { druppel: 1, min: -1 }))],
      fouten: [['DRF', Math.round(ml * 18 / (uur * 60)), "Je rekende met 18 druppels per ml. Dat is de afspraak bij bloed; bij een gewoon infuus geldt 20."], ['T60', Math.round(ml * 20 / uur), "Je deelde door de uren in plaats van door de minuten. Druppels tel je per minuut."], ['T60', Math.round(ml / uur), "Je rekende ml per uur uit. De vraag gaat over druppels per minuut."], ['AFR', exact % 1 >= 0.5 ? Math.floor(exact) : Math.ceil(exact), 'Je rondde de verkeerde kant op af. ' + nl(rond(exact, 2)) + ' wordt ' + a + ': vanaf ,5 rond je naar boven af, daaronder naar beneden.'], ['T60', Math.round(ml * 20 / (uur * 100)), 'Je rekende met 100 minuten per uur. Een uur heeft 60 minuten.']],
      stappen: ['Totaal druppels: ' + nl(ml) + ' ml × 20 = ' + nl(ml * 20) + ' druppels.', 'Totaal minuten: ' + uur + ' × 60 = ' + nl(uur * 60) + ' minuten.', nl(ml * 20) + ' : ' + nl(uur * 60) + ' = ' + nl(rond(exact, 2)) + ', afgerond ' + a + ' druppels per minuut.'] };
  } };

  SJ.IN03 = { domein: 'infusie', routes: [2, 3], trede: 1, titel: 'Pompstand in ml per uur', maak: function (r) {
    var ml = kies(r, [250, 500, 1000]); var uur = kies(r, [2, 4, 5, 8, 10]);
    var a = ml / uur;
    if (a < 10 || a > 250 || a !== Math.round(a)) return null;
    return { tekst: 'Er moet ' + nl(ml) + ' ml ' + (uur >= 8 ? 'glucose 5%' : 'NaCl 0,9%') + ' in ' + uur + ' uur inlopen via een infuuspomp. Op welke stand zet je de pomp, in ml per uur?', eenheid: 'ml per uur',
      routes: [a, ml / (uur * 60) * 60, naar(per(q(ml, 'ml'), q(uur, 'uur')), { ml: 1, uur: -1 })],
      fouten: [['T60', ml / (uur * 60), "Je deelde door de minuten. Een pomp stel je in per uur."], ['BEW', ml * uur, "Je vermenigvuldigde volume en uren. Pompstand = volume : uren."], ['TEL', ml / (uur + 1), "Je deelde door een uur te veel. Deel door precies het aantal uren."], ['STAP', ml, 'Je nam het hele volume als pompstand. Deel nog door het aantal uren.'], ['TEL', ml / (uur - 1), 'Je deelde door een uur te weinig. Deel door precies ' + uur + ' uur.']],
      stappen: ['Pompstand = volume : uren.', nl(ml) + ' ml : ' + uur + ' uur = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.IN07 = { domein: 'infusie', routes: [2, 3], trede: 3, titel: 'Heparine in een spuitpomp', maak: function (r) {
    var ie = kies(r, [750, 1000, 1250, 1500]); var conc = 25000 / 50;
    var a = ie / conc;
    return { tekst: 'In een spuit zit 25.000 IE heparine in 50 ml, voor intraveneus gebruik. Voorschrift: ' + nl(ie) + ' IE per uur. Op welke stand zet je de spuitpomp, in ml per uur?', beeld: { soort: 'spuit', naam: 'heparine', vorm: 'spuit voor spuitpomp', sterkte: '25.000 IE in 50 ml', extra: 'hoog risico' }, eenheid: 'ml per uur', middel: 'heparine',
      routes: [a, ie * 50 / 25000, naar(per(per(q(ie, 'IE'), q(1, 'uur')), per(q(25000, 'IE'), q(50, 'ml'))), { ml: 1, uur: -1 })],
      fouten: [['OMG', conc / ie, "Je deelde de concentratie door het voorschrift. Het moet andersom: IE per uur gedeeld door IE per ml."], ['F10', a * 10, "Je antwoord is 10 keer te groot. Reken eerst de concentratie uit: 25.000 IE in 50 ml is 500 IE per ml."], ['T60', a / 60, "Je deelde nog eens door 60. Een spuitpomp stel je in per uur, niet per minuut."], ['ETK', rond(ie / 25000, 3), 'Je rekende alsof alle 25.000 IE in 1 ml zit. In de spuit zit 25.000 IE in 50 ml: 500 IE per ml.']],
      stappen: ['Concentratie: 25.000 IE : 50 ml = 500 IE per ml.', nl(ie) + ' IE per uur : 500 IE/ml = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.IN08 = { domein: 'infusie', routes: [3], trede: 3, titel: 'Microgram per kg per minuut (IC-casus)', maak: function (r) {
    var kg = kies(r, [60, 70, 75, 80, 90]); var dosis = kies(r, [2, 3, 5, 8, 10]);
    var conc = 200 * 1000 / 50; /* 200 mg dopamine in 50 ml = 4000 microgram/ml */
    var a = rond(kg * dosis * 60 / conc, 2);
    if (a < 0.5 || a > 30) return null;
    return { tekst: 'IC-casus. Een patiënt van ' + kg + ' kg krijgt dopamine ' + dosis + ' microgram/kg/min. In de spuit zit 200 mg dopamine in 50 ml. Op welke stand zet je de spuitpomp, in ml per uur? Rond af op twee decimalen.', beeld: { soort: 'spuit', naam: 'dopamine', vorm: 'spuit voor spuitpomp', sterkte: '200 mg in 50 ml', extra: 'hoog risico' }, eenheid: 'ml per uur', dec: 2, middel: 'dopamine',
      routes: [a, rond(kg * dosis * 60 / 1000 * 50 / 200, 2), rond(naar(per(maal(per(q(dosis, 'microgram'), maal(q(1, 'kg'), q(1, 'min'))), q(kg, 'kg')), per(q(200, 'mg'), q(50, 'ml'))), { ml: 1, uur: -1 }), 2)],
      fouten: [['T60', kg * dosis / conc, "Je vergat × 60: de dosis is per minuut, de pomp per uur."], ['F1000', kg * dosis * 60 / (conc / 1000), "Je rekende de concentratie in mg per ml in plaats van in microgram per ml (factor 1000)."], ['OMG', conc / (kg * dosis * 60), "Je draaide de deling om: concentratie gedeeld door de dosis."], ['STAP', rond(4 * a, 2), 'Je gaf het aantal mg dopamine per uur. Deel nog door de concentratie: 4 mg per ml.'], ['ETK', rond(a / 50, 2), 'Je rekende alsof alle 200 mg in 1 ml zit. In de spuit zit 200 mg in 50 ml: 4 mg per ml.']],
      stappen: ['Per minuut: ' + kg + ' kg × ' + dosis + ' = ' + nl(kg * dosis) + ' microgram.', 'Per uur: ' + nl(kg * dosis) + ' × 60 = ' + nl(kg * dosis * 60) + ' microgram.', 'Concentratie: 200 mg in 50 ml = 4 mg/ml = 4000 microgram/ml.', nl(kg * dosis * 60) + ' : 4000 = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.GA02 = { domein: 'gassen', routes: [1, 2, 3], trede: 2, titel: 'Bruikbare liters zuurstof', maak: function (r) {
    var vc = kies(r, [2, 5, 10]); var p = kies(r, [150, 180, 200]); var rest = kies(r, [20, 30]);
    var a = vc * (p - rest);
    return { tekst: 'Een zuurstofcilinder van ' + vc + ' liter staat op ' + p + ' bar. Afspraak: de restdruk is ' + rest + ' bar. Hoeveel liter zuurstof kun je gebruiken?', eenheid: 'liter',
      routes: [a, vc * p - vc * rest, naar(maal(q(vc, 'l'), q(p - rest, 'bar')), { l: 1, bar: 1 })],
      fouten: [['REST', vc * p, "Je vergat de restdruk eerst af te trekken."], ['REST', vc * (p + rest), "Je telde de restdruk erbij in plaats van hem af te trekken."], ['F10', a / 10, "Je antwoord is 10 keer te klein. Liters = inhoud × druk."]],
      stappen: ['Bruikbare druk: ' + p + ' − ' + rest + ' = ' + (p - rest) + ' bar.', 'Liters = inhoud × druk: ' + vc + ' × ' + (p - rest) + ' = ' + nl(a) + ' liter.'] };
  } };

  SJ.GA03 = { domein: 'gassen', routes: [1, 2, 3], trede: 3, titel: 'Hoe lang doe je met zuurstof', maak: function (r) {
    var vc = kies(r, [2, 5]); var p = kies(r, [150, 200]); var rest = 20; var lmin = kies(r, [2, 3, 4, 6]);
    var liters = vc * (p - rest); var a = Math.floor(liters / lmin); if (liters % lmin === 0) return null;
    return { tekst: 'Een cilinder van ' + vc + ' liter staat op ' + p + ' bar, restdruk ' + rest + ' bar. De patiënt krijgt ' + lmin + ' liter per minuut. Hoeveel minuten kun je zuurstof geven? Rond naar beneden af op hele minuten.', eenheid: 'minuten',
      routes: [a, Math.floor((vc * p - vc * rest) / lmin), Math.floor(naar(per(maal(q(vc, 'l'), q(p - rest, 'bar')), per(q(lmin, 'l'), q(1, 'min'))), { min: 1, bar: 1 }) + 1e-9)],
      fouten: [['REST', Math.floor(vc * p / lmin), "Je vergat de restdruk af te trekken."], ['AFR', Math.ceil(liters / lmin), "Je rondde naar boven af. Bij zuurstof rond je naar beneden af, anders kom je tekort."], ['T60', rond(liters / lmin / 60, 1), "Je rekende in uren in plaats van in minuten."]],
      stappen: ['Bruikbare liters: ' + vc + ' × (' + p + ' − ' + rest + ') = ' + nl(liters) + ' liter.', nl(liters) + ' : ' + lmin + ' = ' + nl(rond(liters / lmin, 2)) + ', naar beneden ' + a + ' minuten.'] };
  } };

  SJ.VB03 = { domein: 'vocht', routes: [1, 2, 3], trede: 1, titel: 'Vochtbalans', maak: function (r) {
    var drink = kies(r, [800, 950, 1200, 1500]); var infuus = kies(r, [500, 1000]); var urine = kies(r, [900, 1100, 1400, 1800]); var braak = kies(r, [100, 150, 200]);
    var a = drink + infuus - urine - braak;
    if (a === 0) return null;
    return { tekst: 'In 24 uur: gedronken ' + nl(drink) + ' ml, via het infuus ' + nl(infuus) + ' ml. Uit: urine ' + nl(urine) + ' ml, braaksel ' + nl(braak) + ' ml. Wat is de vochtbalans in ml? Gebruik een min-teken als de balans negatief is.', eenheid: 'ml',
      routes: [a, (drink + infuus) - (urine + braak), naar(per(q(drink + infuus - urine - braak, 'ml'), q(1, 'ml')), {}) * 1],
      fouten: [['TEK', -a, "Je rekende uit min in. Het moet andersom: balans = in − uit."], ['TEK', drink + infuus - urine + braak, "Je telde het braaksel bij de balans op. Braaksel is vocht dat eruit gaat: trek het af."], ['VOL', drink - urine - braak, "Je vergat het infuus mee te tellen bij wat erin ging."], ['TEK', drink + infuus + urine + braak, "Je telde in en uit bij elkaar op. Balans = in − uit."]],
      stappen: ['In: ' + nl(drink) + ' + ' + nl(infuus) + ' = ' + nl(drink + infuus) + ' ml.', 'Uit: ' + nl(urine) + ' + ' + nl(braak) + ' = ' + nl(urine + braak) + ' ml.', 'Balans: ' + nl(drink + infuus) + ' − ' + nl(urine + braak) + ' = ' + nl(a) + ' ml.'] };
  } };


  /* Basissommen bij de grote ronde 22-12: schatten (F10/F100), restdruk (REST) en wat er gevraagd wordt (STAP/PROT). */
  SJ.B11 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Schat eerst: hoe groot is het antwoord?', maak: function (r) {
    var schat = function (x) { return x < 1 ? 'minder dan 1 ml' : x === 1 ? 'precies 1 ml' : x < 10 ? 'tussen 1 en 10 ml' : x === 10 ? 'precies 10 ml' : 'meer dan 10 ml'; };
    var c = kies(r, [{ s: 24, k: [5, 10, 15] }, { s: 50, k: [2, 5, 10] }, { s: 10, k: [0.5, 2, 5] }, { s: 100, k: [0.4, 0.6, 1] }]); var k = kies(r, c.k); var mg = rond(c.s * k, 2);
    return { tekst: 'In 1 ml zit ' + c.s + ' mg. Voorschrift: ' + nl(mg) + ' mg. Schat eerst: is dat minder dan 1 ml, een paar ml of tientallen ml? Reken daarna uit hoeveel ml je geeft.', eenheid: 'ml',
      routes: [k, mg / c.s, naar(per(q(mg, 'mg'), per(q(c.s, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [kies(r, [0, 1]) ? ['F10', k * 10, 'Je antwoord is 10 keer te groot. Schat eerst: ' + nl(mg) + ' mg bij ' + c.s + ' mg per ml is ' + schat(k) + '.'] : ['F10', rond(k / 10, 3), 'Je antwoord is 10 keer te klein. Schat eerst: ' + nl(mg) + ' mg bij ' + c.s + ' mg per ml is ' + schat(k) + '.'], ['OMG', rond(c.s / mg, 2), 'Je deelde de sterkte door het voorschrift. Het moet andersom: voorschrift (mg) gedeeld door de sterkte (mg per ml).'], c.s !== 10 ? ['PROT', mg, 'Je gaf het aantal mg uit het voorschrift. De vraag is hoeveel ml: deel nog door ' + c.s + ' mg per ml.'] : null].filter(function (f) { return f && !gelijk(f[1], k); }),
      stappen: ['Schatting: ' + nl(mg) + ' mg vergeleken met ' + c.s + ' mg in 1 ml.', nl(mg) + ' : ' + c.s + ' = ' + nl(k) + ' ml.'] };
  } };

  SJ.B12 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Restdruk', maak: function (r) {
    var p = kies(r, [80, 100, 120, 150, 180, 200]); var rest = kies(r, [10, 20]); var vc = kies(r, [2, 5, 10]); var a = p - rest;
    return { tekst: 'Een zuurstofcilinder van ' + vc + ' liter staat op ' + p + ' bar. De cilinder mag niet verder leeg dan ' + rest + ' bar (restdruk). Hoeveel bar kun je nog gebruiken?', eenheid: 'bar', max: 300, /* geen cilinderdruk boven 300 bar (keuring 16) */
      routes: [a, p - rest, naar(q(p, 'bar'), { bar: 1 }) - naar(q(rest, 'bar'), { bar: 1 })],
      fouten: [['REST', p, 'Je vergat de restdruk. Een cilinder mag nooit helemaal leeg: ' + p + ' − ' + rest + '.'], ['OPT', p + rest, 'Je telde de restdruk erbij op. De restdruk blijft in de cilinder, dus die trek je eraf.'], ['PROT', rest, 'Dit is de restdruk: die blijft in de cilinder. De vraag is hoeveel bar je nog kunt gebruiken: ' + p + ' − ' + rest + '.']],
      stappen: ['Bruikbaar = druk op de meter − restdruk.', p + ' − ' + rest + ' = ' + a + ' bar.'] };
  } };

  SJ.B13 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Wat wordt er gevraagd?', maak: function (r) {
    var c = kies(r, [{ nm: 'paracetamol', st: 500, dd: [3, 4] }, { nm: 'ibuprofen', st: 200, dd: [3] }, { nm: 'metformine', st: 500, dd: [2, 3] }]); var dd = kies(r, c.dd); var pk = kies(r, [2, 3]); if (pk === 3 && c.nm !== 'ibuprofen') pk = 2; /* 3 tabletten per keer alleen bij ibuprofen 200 mg (600 mg per keer) */ if (pk * dd * c.st > (c.nm === 'paracetamol' ? 4000 : c.nm === 'ibuprofen' ? 2400 : 3000)) return null; var mgk = pk * c.st;
    return { tekst: 'Voorschrift: ' + c.nm + ' ' + dd + ' dd ' + pk + ' tabletten van ' + c.st + ' mg. Lees goed wat er gevraagd wordt: hoeveel mg krijgt de patiënt per keer?', eenheid: 'mg', middel: c.nm,
      routes: [mgk, c.st * pk, naar(maal(per(q(c.st, 'mg'), q(1, 'tablet')), q(pk, 'tablet')), { mg: 1 })],
      fouten: [['DAG', mgk * dd, 'Dit is de hoeveelheid per dag. De vraag is per keer.'], ['PROT', c.st, 'Dit is de sterkte van één tablet. Per keer krijgt de patiënt ' + pk + ' tabletten.']],
      stappen: ['Per keer: ' + pk + ' tabletten.', pk + ' × ' + c.st + ' mg = ' + mgk + ' mg per keer.'] };
  } };

  SJ.B02 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Liter en milliliter', maak: function (r) {
    var l = kies(r, [0.25, 0.5, 1.5, 2, 2.5]); var a = l * 1000;
    return { tekst: 'Hoeveel ml is ' + nl(l) + ' liter?', eenheid: 'ml',
      routes: [a, l / 0.001, naar(q(l, 'l'), { ml: 1 })],
      fouten: [['F10', a / 10, "Je vermenigvuldigde met 100 in plaats van met 1000."], ['F1000', l / 1000, "Je deelde door 1000. Van liter naar ml vermenigvuldig je met 1000."], ['F10', a * 10, "Je vermenigvuldigde met 10.000 in plaats van met 1000."], ['EEN', l, "Je veranderde alleen de eenheid, niet het getal. 1 liter is 1000 ml: doe × 1000."]],
      stappen: ['1 liter = 1000 ml.', nl(l) + ' × 1000 = ' + nl(a) + ' ml.'] };
  } };

  SJ.B04 = { domein: 'basis', routes: [1, 2, 3], trede: 1, titel: 'Procent van een hoeveelheid', maak: function (r) {
    var pr = kies(r, [5, 10, 20, 25, 50]); var n = kies(r, [200, 400, 500, 1000, 1500]); var a = pr / 100 * n;
    return { tekst: 'Van een fles sondevoeding van ' + nl(n) + ' ml is ' + pr + '% ingelopen. Hoeveel ml is dat?', eenheid: 'ml',
      routes: [a, n / 100 * pr, naar(maal(q(n, 'ml'), { w: pr / 100, e: {} }), { ml: 1 })],
      fouten: [['PRC', n / pr, "Je deelde de hoeveelheid door het procent. Reken eerst 1% uit (: 100) en doe dat keer het procent."], ['PRC', pr * n, "Je vergat te delen door 100."], ['F10', a * 10, "Je antwoord is 10 keer te groot. Deel door 100 (niet door 10) om 1% te vinden."]],
      stappen: ['1% van ' + nl(n) + ' ml is ' + nl(n / 100) + ' ml.', pr + '% is ' + pr + ' × ' + nl(n / 100) + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.B06 = { domein: 'basis', routes: [2, 3], trede: 2, titel: 'Procent naar mg per ml', maak: function (r) {
    var pr = kies(r, [0.5, 1, 2, 5, 10]); var a = pr * 10;
    return { tekst: 'Een oplossing is ' + nl(pr) + '%. Afspraak: 1% betekent 1 gram per 100 ml. Hoeveel mg zit er in 1 ml?', eenheid: 'mg',
      routes: [a, pr * 1000 / 100, naar(per(q(pr, 'g'), q(100, 'ml')), { mg: 1, ml: -1 })],
      fouten: [['PRC', pr, "Je nam het procent als mg per ml. 1% is 1 g per 100 ml = 10 mg per ml."], ['F10', a * 10, "Je antwoord is 10 keer te groot: 1 g per 100 ml is 10 mg per ml, niet 100."], ['EEN', pr / 100, "Je rekende het aantal gram per ml uit, maar de vraag gaat over mg. Zet om: 1 g = 1000 mg."]],
      stappen: [nl(pr) + '% = ' + nl(pr) + ' g per 100 ml = ' + nl(pr * 1000) + ' mg per 100 ml.', 'Per ml: ' + nl(pr * 1000) + ' : 100 = ' + nl(a) + ' mg.'] };
  } };

  SJ.VM02 = { domein: 'vast', routes: [1, 2, 3], trede: 1, titel: 'Tabletten per dag', maak: function (r) {
    /* perKeer is steeds 2 tabletten: zo blijven 'per keer' en 'aantal keer' twee verschillende denkfouten */
    var c = kies(r, [{ m: 'M01', st: 500, keer: [3, 4], max: 4000 }, { m: 'M04', st: 200, keer: [3, 4], max: 2400 }]);
    var mid = MIDDELEN[c.m]; var st = c.st; var max = c.max; var perKeer = 2; var keer = kies(r, c.keer);
    if (max && perKeer * st * keer > max) return null;
    var a = perKeer * keer;
    return { tekst: 'Voorschrift: ' + mid.naam + ' ' + keer + ' keer per dag ' + nl(perKeer * st) + ' mg. Je hebt tabletten van ' + st + ' mg. Hoeveel tabletten krijgt de patiënt per dag?', eenheid: 'tabletten', middel: mid.naam,
      routes: [a, perKeer * st * keer / st, naar(per(maal(q(perKeer * st, 'mg'), { w: keer, e: {} }), per(q(st, 'mg'), q(1, 'tablet'))), { tablet: 1 })],
      fouten: [['DAG', perKeer, "Je gaf het aantal tabletten per keer. De vraag gaat over de hele dag."], ['DAG', keer, "Je gaf het aantal keer per dag, niet het aantal tabletten."], ['OMG', 0.5, 'Je deelde de sterkte door de dosis per keer (' + st + ' : ' + (perKeer * st) + '). Het moet andersom: dosis gedeeld door sterkte, en dan keer ' + keer + '.']].filter(function (f) { return f[1] !== a; }),
      stappen: ['Per keer: ' + nl(perKeer * st) + ' mg : ' + st + ' mg = ' + metEenheid(perKeer, 'tabletten') + '.', 'Per dag: ' + perKeer + ' × ' + keer + ' = ' + metEenheid(a, 'tabletten') + '.'].concat(max ? ['Controle: ' + nl(a * st) + ' mg per dag is niet meer dan het maximum van ' + nl(max) + ' mg.'] : []) };
  } };
  SJ.VM03 = { domein: 'vast', routes: [1, 2, 3], trede: 2, titel: 'Hoe lang doe je met een voorraad', maak: function (r) {
    var mid = kies(r, [{ nm: 'furosemide', st: '40 mg', pd: [2] }, { nm: 'metoprololtartraat', st: '50 mg', pd: [2] }, { nm: 'prednisolon', st: '5 mg', pd: [2, 3, 4] }, { nm: 'metformine', st: '500 mg', pd: [2, 3] }, { nm: 'oxazepam', st: '10 mg', pd: [3] }]);
    var voorraad = kies(r, [20, 25, 28, 30, 42, 50, 56, 60]); var perDag = kies(r, mid.pd);
    var exact = voorraad / perDag; var a = Math.floor(exact); if (a < 7 || a > 60 || voorraad * perDag > 120) return null;
    var f = [['DAG', voorraad, "Je rekende alsof de patiënt één tablet per dag krijgt."], ['BEW', voorraad - perDag, "Je trok het aantal per dag af in plaats van te delen."], ['DAG', voorraad * perDag, 'Je vermenigvuldigde. Om het aantal dagen te vinden deel je de voorraad door het aantal per dag.']];
    if (exact % 1) f.unshift(['AFR', Math.ceil(exact), 'Je rondde naar boven af. Op dag ' + Math.ceil(exact) + ' is er niet meer genoeg voor de hele dag: rond naar beneden af.']);
    return { tekst: 'Er zijn nog ' + voorraad + ' tabletten ' + mid.nm + ' ' + mid.st + '. De patiënt krijgt er ' + perDag + ' per dag. Voor hoeveel hele dagen is er genoeg?', eenheid: 'dagen', middel: mid.nm,
      routes: [a, Math.floor(voorraad / perDag), Math.floor(naar(per(q(voorraad, 'tablet'), per(q(perDag, 'tablet'), q(24, 'uur'))), { uur: 1 }) / 24 + 1e-9)],
      fouten: f.filter(function (x, i) { return x[1] !== a && x[1] > 0 && f.findIndex(function (y) { return y[1] === x[1]; }) === i; }),
      stappen: [voorraad + ' tabletten : ' + perDag + ' per dag = ' + nl(rond(exact, 2)) + (exact % 1 ? ', dus ' + a + ' hele dagen (naar beneden afronden).' : ' dagen.')] };
  } };

  SJ.VL02 = { domein: 'vloeibaar', routes: [1, 2, 3], trede: 1, titel: 'Milligram in milliliter drank', maak: function (r) {
    var mid = MIDDELEN[kies(r, ['M13', 'M03'])]; var ml = kies(r, mid.per_ml === 50 ? [5, 7.5, 10, 15] : [5, 10, 15, 20]); var a = ml * mid.per_ml;
    return { tekst: 'Een patiënt krijgt ' + nl(ml) + ' ml ' + mid.naam + ' (' + mid.vorm + ', ' + mid.per_ml + ' mg/ml). Hoeveel mg ' + mid.naam + ' is dat?', eenheid: 'mg', middel: mid.naam, beeld: { soort: 'fles', naam: mid.naam, vorm: mid.vorm, sterkte: mid.per_ml + ' mg/ml', extra: mid.vorm === 'suspensie' ? 'schudden voor gebruik' : '' },
      routes: [a, mid.per_ml * ml, naar(maal(q(ml, 'ml'), per(q(mid.per_ml, 'mg'), q(1, 'ml'))), { mg: 1 })],
      fouten: [['OMG', ml / mid.per_ml, "Je deelde de ml door de sterkte. Om mg te vinden doe je ml × mg per ml."], ['F10', a * 10, "Je antwoord is 10 keer te groot. Kijk waar de komma staat."], ['F10', a / 10, "Je antwoord is 10 keer te klein. Kijk waar de komma staat."], ['OPT', ml + mid.per_ml, "Je telde de ml en de sterkte bij elkaar op. Om mg te vinden doe je ml × mg per ml."], ['STAP', mid.per_ml, "Je gaf de sterkte per ml. De patiënt krijgt " + nl(ml) + " ml: doe nog × " + nl(ml) + "."]],
      stappen: ['In 1 ml zit ' + mid.per_ml + ' mg.', nl(ml) + ' ml × ' + mid.per_ml + ' mg = ' + nl(a) + ' mg.'] };
  } };

  SJ.VL04 = { domein: 'vloeibaar', routes: [3], trede: 3, titel: 'Insuline in een spuitpomp', maak: function (r) {
    var e = kies(r, [0.5, 1.5, 2, 3, 4, 6]);
    return { tekst: 'In een spuit van 50 ml zit 50 E kortwerkende insuline (1 E per ml). Voorschrift volgens protocol: ' + nl(e) + ' E per uur. Op welke stand zet je de spuitpomp, in ml per uur?', beeld: { soort: 'spuit', naam: 'insuline (kortwerkend)', vorm: 'spuit voor spuitpomp', sterkte: '50 E in 50 ml', extra: 'hoog risico, 1 E per ml' }, eenheid: 'ml per uur', middel: 'insuline (kortwerkend)',
      routes: [e, e * 50 / 50, naar(per(per(q(e, 'IE'), q(1, 'uur')), per(q(50, 'IE'), q(50, 'ml'))), { ml: 1, uur: -1 })],
      fouten: [['F100', e / 100, "Je deelde door 100, alsof je met een pen van 100 E per ml rekent. In deze spuit zit 1 E per ml."], ['F10', e * 10, "Je antwoord is 10 keer te groot. In de spuit zit 1 E per ml."], ['T60', e / 60, "Je deelde door 60. Een spuitpomp stel je in per uur."], ['ETK', e / 50, 'Je rekende alsof alle 50 E in 1 ml zitten. In deze spuit zit 50 E in 50 ml: 1 E per ml.'], ['OMG', rond(1 / e, 2), 'Je deelde de concentratie (1 E per ml) door het voorschrift. Het moet andersom: E per uur gedeeld door E per ml.']].filter(function (f) { return f[1] !== e; }),
      stappen: ['Concentratie: 50 E : 50 ml = 1 E per ml.', nl(e) + ' E per uur : 1 E/ml = ' + nl(e) + ' ml per uur.', 'Let op: met een insulinepen reken je alleen in eenheden, niet in ml.'] };
  } };

  SJ.VL12 = { domein: 'vloeibaar', routes: [3], trede: 3, titel: 'Kalium toevoegen', maak: function (r) {
    var mmol = kies(r, [10, 20, 30, 40]); var sterk = kies(r, [1, 2]);
    var a = mmol / sterk;
    return { tekst: 'Voorschrift: ' + mmol + ' mmol kaliumchloride toevoegen aan 1 liter NaCl 0,9%. Op de ampul staat: ' + sterk + ' mmol/ml. Hoeveel ml voeg je toe? (Protocol van deze afdeling: maximaal 40 mmol per liter.)', eenheid: 'ml', middel: 'kaliumchloride', beeld: { soort: 'ampul', naam: 'kaliumchloride', vorm: 'concentraat voor infusie', sterkte: sterk + ' mmol/ml', extra: 'eerst verdunnen', let: true },
      routes: [a, mmol * (1 / sterk), mmol / sterk],
      fouten: [['OMG', sterk / mmol, "Je deelde de sterkte van de ampul door het voorschrift. Het moet andersom."], ['BEW', mmol * sterk, "Je vermenigvuldigde met de sterkte in plaats van te delen. Lees goed hoeveel mmol er in 1 ml zit."], ['F10', a * 10, "Je antwoord is 10 keer te groot. Schat eerst: het voorschrift in mmol gedeeld door de sterkte per ml."], ['PROT', 40 / sterk, "Je nam het maximum uit het protocol (40 mmol) in plaats van het voorschrift. Het voorschrift is leidend; het maximum is alleen ter controle."], ['STAP', mmol * 2 / sterk, 'Je rekende met de helft van de sterkte. Lees goed: ' + sterk + ' mmol per ml.'], ['OPT', mmol + sterk, 'Je telde op in plaats van te delen. Ml = mmol : sterkte per ml.']],
      stappen: ['In 1 ml zit ' + sterk + ' mmol.', mmol + ' mmol : ' + sterk + ' mmol/ml = ' + nl(a) + ' ml.', 'Controle: ' + mmol + ' mmol per liter is niet meer dan 40 mmol per liter. Kijk altijd goed welke sterkte op de ampul staat.'] };
  } };

  SJ.TR02 = { domein: 'transfusie', routes: [2, 3], trede: 2, titel: 'Looptijd van een transfusie', maak: function (r, route) {
    var ml = kies(r, [240, 270, 300]); var dr = kies(r, route === 3 ? [40, 45, 54] : [24, 27, 30, 36]);
    var min = ml * 18 / dr; if (min !== Math.round(min) || min < 90 || min > 180) return null;
    return { tekst: 'Een zak erytrocyten van ' + ml + ' ml loopt met ' + dr + ' druppels per minuut. Afspraak bij bloed: 1 ml = 18 druppels. Hoeveel minuten duurt de transfusie?', eenheid: 'minuten',
      routes: [min, ml / (dr / 18), naar(per(maal(q(ml, 'ml'), per(q(18, 'druppel'), q(1, 'ml'))), per(q(dr, 'druppel'), q(1, 'min'))), { min: 1 })],
      fouten: [['DRF', ml * 20 / dr, "Je rekende met 20 druppels per ml. Volgens de afspraak in de vraag is 1 ml bloed 18 druppels."], ['T60', min / 60, "Je rekende in uren. De vraag gaat over minuten."], ['STAP', ml / dr, "Je vergat de ml om te rekenen naar druppels (× 18)."]],
      stappen: ['Totaal druppels: ' + ml + ' × 18 = ' + nl(ml * 18) + '.', nl(ml * 18) + ' : ' + dr + ' druppels per minuut = ' + nl(min) + ' minuten.', 'Dat is ' + uurMin(min) + '.'] };
  } };

  SJ.TR03 = { domein: 'transfusie', routes: [2, 3], trede: 1, titel: 'Transfusie via een pomp', maak: function (r) {
    var ml = kies(r, [250, 300]); var uur = kies(r, [2, 2.5, 3]); var a = ml / uur;
    if (a !== Math.round(a)) return null;
    return { tekst: 'Een zak erytrocyten van ' + ml + ' ml moet via een pomp in ' + nl(uur) + ' uur inlopen. Op welke stand zet je de pomp, in ml per uur?', eenheid: 'ml per uur',
      routes: [a, ml * 60 / (uur * 60), naar(per(q(ml, 'ml'), q(uur, 'uur')), { ml: 1, uur: -1 })],
      fouten: [['T60', ml / (uur * 60), "Je deelde door de minuten. Een pomp stel je in per uur."], ['STAP', ml * 18 / (uur * 60), "Je rekende druppels per minuut uit. Met een pomp reken je in ml per uur."], ['BEW', ml * uur, "Je vermenigvuldigde volume en uren. Pompstand = volume : uren."]],
      stappen: ['Pompstand = volume : uren.', ml + ' ml : ' + nl(uur) + ' uur = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.IN02 = { domein: 'infusie', routes: [2, 3], trede: 2, titel: 'Looptijd van een infuus', maak: function (r) {
    var ml = kies(r, [500, 1000]); var dr = kies(r, [20, 25, 40, 50]);
    var min = ml * 20 / dr; if (min !== Math.round(min) || min < 120 || min > 720) return null;
    return { tekst: 'Een infuus van ' + nl(ml) + ' ml loopt met ' + dr + ' druppels per minuut. Afspraak: 1 ml = 20 druppels. Hoeveel minuten duurt het infuus?', eenheid: 'minuten',
      routes: [min, ml / (dr / 20), naar(per(maal(q(ml, 'ml'), per(q(20, 'druppel'), q(1, 'ml'))), per(q(dr, 'druppel'), q(1, 'min'))), { min: 1 })],
      fouten: [['T60', min / 60, "Je rekende in uren. De vraag gaat over minuten."], ['DRF', ml * 18 / dr, "Je rekende met 18 druppels per ml. Dat is de afspraak bij bloed."], ['STAP', ml / dr, "Je vergat de ml om te rekenen naar druppels (× 20)."]],
      stappen: ['Totaal druppels: ' + nl(ml) + ' × 20 = ' + nl(ml * 20) + '.', nl(ml * 20) + ' : ' + dr + ' = ' + nl(min) + ' minuten.', 'Dat is ' + uurMin(min) + '.'] };
  } };

  SJ.IN05 = { domein: 'infusie', routes: [2, 3], trede: 1, titel: 'Wat is al ingelopen', maak: function (r, route) {
    var stand = kies(r, [42, 63, 84, 125]); var uur = kies(r, route === 3 ? [1.5, 2.5, 3.5, 4.5] : [2, 3, 4, 6]); var a = stand * uur;
    var duurTekst = uur % 1 ? Math.floor(uur) + ' uur en 30 minuten' : uur + ' uur';
    var fouten = [['T60', stand * uur * 60, "Je vermenigvuldigde ook nog met 60. De pompstand is al per uur."], ['OMG', stand / uur, "Je deelde de stand door de uren. Ingelopen = stand × uren."], ['OPT', stand + uur, "Je telde de uren bij de stand op in plaats van te vermenigvuldigen."]];
    if (uur % 1) fouten.unshift(['T60', stand * (Math.floor(uur) + 0.3), 'Je rekende 30 minuten als 0,3 uur. 30 minuten is een half uur: 0,5 uur.'], ['STAP', stand * Math.floor(uur), 'Je vergat de 30 minuten mee te tellen.']);
    return { tekst: 'Een infuuspomp staat op ' + stand + ' ml per uur. Het infuus loopt nu ' + duurTekst + '. Hoeveel ml is er ingelopen?', eenheid: 'ml',
      routes: [a, stand * uur * 60 / 60, naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(uur * 60, 'min')), { ml: 1 })],
      fouten: fouten,
      stappen: ['Ingelopen = stand × uren.'].concat(uur % 1 ? [duurTekst + ' = ' + nl(uur) + ' uur.'] : []).concat([stand + ' × ' + nl(uur) + ' = ' + nl(a) + ' ml.']) };
  } };

  SJ.IN06 = { domein: 'infusie', routes: [2, 3], trede: 3, titel: 'Spuitpomp in mg per uur', maak: function (r) {
    var mgSpuit = kies(r, [50, 100]); var mlSpuit = 50; var mgu = kies(r, [0.5, 1, 1.5, 2]);
    var a = mgu / (mgSpuit / mlSpuit); if (a === 1) return null; /* bij stand 1 vallen te veel denkfouten samen */
    return { tekst: 'In een spuit zit ' + mgSpuit + ' mg morfine in ' + mlSpuit + ' ml. Voorschrift: ' + nl(mgu) + ' mg per uur. Op welke stand zet je de spuitpomp, in ml per uur?', beeld: { soort: 'spuit', naam: 'morfine', vorm: 'spuit voor spuitpomp', sterkte: nl(mgSpuit) + ' mg in 50 ml', extra: 'hoog risico' }, eenheid: 'ml per uur', middel: 'morfine',
      routes: [a, mgu * mlSpuit / mgSpuit, naar(per(per(q(mgu, 'mg'), q(1, 'uur')), per(q(mgSpuit, 'mg'), q(mlSpuit, 'ml'))), { ml: 1, uur: -1 })],
      fouten: [['OMG', mgSpuit / mlSpuit / mgu, "Je deelde de concentratie door het voorschrift. Het moet andersom: mg per uur gedeeld door mg per ml."], ['F10', a * 10, "Je antwoord is 10 keer te groot. Reken eerst uit hoeveel mg er in 1 ml zit."], ['T60', a / 60, "Je deelde nog eens door 60. Een spuitpomp stel je in per uur."], ['ETK', rond(mgu / mgSpuit, 3), 'Je rekende alsof alle ' + mgSpuit + ' mg in 1 ml zit. In de spuit zit ' + mgSpuit + ' mg in 50 ml: ' + nl(mgSpuit / mlSpuit) + ' mg per ml.']],
      stappen: ['Concentratie: ' + mgSpuit + ' mg : ' + mlSpuit + ' ml = ' + nl(mgSpuit / mlSpuit) + ' mg per ml.', nl(mgu) + ' mg per uur : ' + nl(mgSpuit / mlSpuit) + ' mg/ml = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.IN11 = { domein: 'infusie', routes: [2, 3], trede: 1, titel: 'Sondevoeding via een pomp', maak: function (r) {
    var ml = kies(r, [1000, 1200, 1500, 2000]); var uur = kies(r, [16, 20, 24]); var a = ml / uur; if (uur === 24 && ml === 1200) return null;
    if (a !== Math.round(a) || a < 20 || a > 150) return null;
    return { tekst: 'Een patiënt krijgt ' + nl(ml) + ' ml sondevoeding in ' + uur + ' uur via een voedingspomp. Op welke stand zet je de pomp, in ml per uur?', eenheid: 'ml per uur',
      routes: [a, ml / (uur * 60) * 60, naar(per(q(ml, 'ml'), q(uur, 'uur')), { ml: 1, uur: -1 })],
      fouten: [['T60', ml / (uur * 60), "Je deelde door de minuten. Een pomp stel je in per uur."], ['BEW', ml * uur, "Je vermenigvuldigde volume en uren. Pompstand = volume : uren."], ['STAP', ml, "Je nam het hele volume als pompstand. Deel nog door het aantal uren."], ['DAG', rond(ml / 24, 1), 'Je deelde door 24 uur. De voeding loopt in ' + uur + ' uur.'], ['F10', rond(a * 10, 1), 'Je antwoord is 10 keer te groot. Kijk waar de komma staat: pompstand = volume : uren.']],
      stappen: [nl(ml) + ' ml : ' + uur + ' uur = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.GA01 = { domein: 'gassen', routes: [1, 2, 3], trede: 1, titel: 'Liters in een cilinder', maak: function (r) {
    var vc = kies(r, [2, 3, 5, 10]); var p = kies(r, [80, 100, 120, 150, 180, 200]); var a = vc * p;
    return { tekst: 'Een zuurstofcilinder van ' + vc + ' liter staat op ' + p + ' bar. Hoeveel liter zuurstof zit erin? Reken zonder restdruk.', eenheid: 'liter',
      routes: [a, p * vc, naar(maal(q(vc, 'l'), q(p, 'bar')), { l: 1, bar: 1 })],
      fouten: [vc === 10 ? ['F10', a * 10, "Je antwoord is 10 keer te groot. Kijk waar de komma staat: liters = inhoud × druk."] : ['F10', a / 10, "Je antwoord is 10 keer te klein. Liters = inhoud × druk."], ['OPT', vc + p, "Je telde inhoud en druk op. Je moet ze vermenigvuldigen."], ['OMG', p / vc, "Je deelde de druk door de inhoud. Je moet ze vermenigvuldigen."], ['STAP', p, 'Dit is de druk in bar. Liters = inhoud × druk: doe nog × ' + vc + '.']],
      stappen: ['Liters = inhoud × druk.', vc + ' × ' + p + ' = ' + nl(a) + ' liter.'] };
  } };

  SJ.VB01 = { domein: 'vocht', routes: [1, 2, 3], trede: 1, titel: 'Totaal vocht in', maak: function (r) {
    var bekers = kies(r, [4, 5, 6]); var beker = 150; var soep = kies(r, [150, 200, 250]); var infuus = kies(r, [500, 1000]);
    var a = bekers * beker + soep + infuus;
    return { tekst: 'Een patiënt drinkt ' + bekers + ' bekers thee van ' + beker + ' ml, eet ' + soep + ' ml soep en krijgt ' + nl(infuus) + ' ml via het infuus. Hoeveel ml vocht kreeg de patiënt in totaal binnen?', eenheid: 'ml',
      routes: [a, infuus + soep + beker * bekers, naar(q(a, 'ml'), { ml: 1 })],
      fouten: [['VOL', bekers * beker + soep, "Je vergat het infuus mee te tellen. Ook infuusvocht gaat erin."], ['F10', bekers * 15 + soep + infuus, "Je rekende een beker als 15 ml in plaats van 150 ml: 10 keer te weinig. Kijk waar de komma staat."], ['OPT', bekers + beker + soep + infuus, "Je telde het aantal bekers en de inhoud van één beker bij elkaar op. Reken aantal bekers × inhoud."]],
      stappen: ['Thee: ' + bekers + ' × ' + beker + ' = ' + nl(bekers * beker) + ' ml.', 'Totaal: ' + nl(bekers * beker) + ' + ' + soep + ' + ' + nl(infuus) + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.VB05 = { domein: 'vocht', routes: [2, 3], trede: 2, titel: 'Infuus meetellen in de vochtbalans', maak: function (r) {
    var stand = kies(r, [21, 42, 63, 84]); var drink = kies(r, [500, 800, 1000]); var a = stand * 24 + drink;
    return { tekst: 'Een infuuspomp staat 24 uur lang op ' + stand + ' ml per uur. De patiënt drinkt die dag ook ' + nl(drink) + ' ml. Hoeveel ml vocht kreeg de patiënt in totaal binnen?', eenheid: 'ml',
      routes: [a, drink + stand * 12 * 2, naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(24, 'uur')), { ml: 1 }) + drink],
      fouten: [['STAP', stand + drink, "Je telde de pompstand maar één keer. De pomp loopt 24 uur: stand × 24."], ['VOL', stand * 24, "Je vergat het drinken mee te tellen."], ['PROT', stand * 12 + drink, "Je rekende met 12 uur in plaats van 24 uur."]],
      stappen: ['Infuus: ' + stand + ' × 24 = ' + nl(stand * 24) + ' ml.', 'Totaal: ' + nl(stand * 24) + ' + ' + nl(drink) + ' = ' + nl(a) + ' ml.'] };
  } };


  SJ.VM06 = { domein: 'vloeibaar', routes: [3], trede: 3, titel: 'Kind: dosis per kg per dag', maak: function (r) {
    var kg = kies(r, [12, 16, 20, 24, 32]); var giften = 4; var mgkgdag = 60;
    var perGift = kg * mgkgdag / giften; var a = perGift / 24;
    if (a * 2 !== Math.round(a * 2)) return null;
    return { tekst: 'Een kind van ' + kg + ' kg krijgt paracetamol: 60 mg per kg per dag, verdeeld over 4 giften. Je hebt paracetamoldrank van 24 mg/ml. Hoeveel ml geef je per gift?', eenheid: 'ml', middel: 'paracetamol',
      routes: [a, kg * 60 / 24 / 4, naar(per(per(maal(per(q(60, 'mg'), q(1, 'kg')), q(kg, 'kg')), { w: 4, e: {} }), per(q(24, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['DAG', a * 4, "Je gaf de hoeveelheid voor de hele dag. De vraag gaat over één gift: deel door 4."], ['OMG', 24 / perGift, "Je draaide de laatste deling om: 24 gedeeld door het aantal mg per gift."], ['DAG', kg * 60 / 24 / 3, "Je deelde door 3 giften in plaats van 4."]],
      stappen: ['Per dag: ' + kg + ' kg × 60 mg = ' + nl(kg * 60) + ' mg.', 'Per gift: ' + nl(kg * 60) + ' : 4 = ' + nl(perGift) + ' mg.', nl(perGift) + ' mg : 24 mg/ml = ' + nl(a) + ' ml.'] };
  } };

  SJ.VL08 = { domein: 'vloeibaar', routes: [3], trede: 3, titel: 'Kind: suspensie per kg', maak: function (r) {
    var kg = kies(r, [12, 15, 18, 21, 24, 27, 30]); var mgkgdag = 50; var giften = 3;
    var perGift = kg * mgkgdag / giften; var a = rond(perGift / 50, 2);
    if (Math.abs(a * 10 - Math.round(a * 10)) > 1e-9) return null;
    return { tekst: 'Een kind van ' + kg + ' kg krijgt amoxicilline: 50 mg per kg per dag, verdeeld over 3 giften. Je hebt amoxicilline (suspensie, 50 mg/ml). Hoeveel ml geef je per gift?', eenheid: 'ml', middel: 'amoxicilline',
      routes: [a, rond(kg / 3, 2), rond(naar(per(per(maal(per(q(50, 'mg'), q(1, 'kg')), q(kg, 'kg')), { w: 3, e: {} }), per(q(50, 'mg'), q(1, 'ml'))), { ml: 1 }), 2)],
      fouten: [['DAG', kg, "Je gaf de hoeveelheid voor de hele dag. De vraag gaat over één gift: deel door 3."], ['OMG', 50 / perGift, "Je draaide de laatste deling om: 50 gedeeld door het aantal mg per gift."], ['F10', a * 10, "Je antwoord is 10 keer te groot. Kijk waar de komma staat."], ['STAP', rond(perGift, 2), 'Dit is het aantal mg per gift. Deel nog door 50 mg per ml.']],
      stappen: ['Per dag: ' + kg + ' kg × 50 mg = ' + nl(kg * 50) + ' mg.', 'Per gift: ' + nl(kg * 50) + ' : 3 = ' + nl(perGift) + ' mg.', nl(perGift) + ' mg : 50 mg/ml = ' + nl(a) + ' ml.'] };
  } };

  SJ.IN09 = { domein: 'infusie', routes: [3], trede: 3, titel: 'Pompstand terug naar microgram/kg/min (IC-casus)', maak: function (r) {
    var kg = kies(r, [65, 75, 80]); var dosis = kies(r, [2, 4, 5, 8, 10]);
    var stand = kg * dosis * 60 / 4000; if (Math.abs(stand * 100 - Math.round(stand * 100)) > 1e-9) return null;
    return { tekst: 'IC-casus. De spuitpomp met dopamine (200 mg in 50 ml) staat op ' + nl(stand) + ' ml per uur. De patiënt weegt ' + kg + ' kg. Hoeveel microgram/kg/min krijgt de patiënt?', eenheid: 'microgram/kg/min', middel: 'dopamine',
      routes: [dosis, stand * 4000 / 60 / kg, naar(per(maal(per(q(stand, 'ml'), q(1, 'uur')), per(q(200, 'mg'), q(50, 'ml'))), q(kg, 'kg')), { microgram: 1, kg: -1, min: -1 })],
      fouten: [['T60', dosis * 60, "Je vergat te delen door 60. De pomp loopt per uur, de dosis is per minuut."], ['T60', dosis / 60, "Je deelde nog een extra keer door 60. Deel één keer door 60: van per uur naar per minuut."], ['STAP', stand * 4000 / 60, "Je vergat te delen door het gewicht."], ['F10', dosis * 10, "Je antwoord is 10 keer te groot. Controleer de concentratie: 200 mg in 50 ml is 4 mg per ml = 4000 microgram per ml."]],
      stappen: ['Per uur: ' + nl(stand) + ' ml × 4000 microgram/ml = ' + nl(stand * 4000) + ' microgram.', 'Per minuut: ' + nl(stand * 4000) + ' : 60 = ' + nl(stand * 4000 / 60) + ' microgram.', 'Per kg: ' + nl(stand * 4000 / 60) + ' : ' + kg + ' = ' + nl(dosis) + ' microgram/kg/min.'] };
  } };

  SJ.GA05 = { domein: 'gassen', routes: [3], trede: 3, titel: 'Genoeg zuurstof voor een rit', maak: function (r) {
    var vc = kies(r, [2, 5, 10]); var lmin = kies(r, [1.5, 2, 2.5, 3, 4]); var min = kies(r, [25, 35, 40, 45, 50, 75]); var rest = 20;
    var nodig = lmin * min; var a = Math.ceil(nodig / vc + rest); if (nodig % vc === 0) return null;
    if (a > 200) return null;
    return { tekst: 'Een patiënt gaat ' + min + ' minuten met ' + nl(lmin) + ' liter zuurstof per minuut naar de röntgenafdeling. De cilinder is ' + vc + ' liter, restdruk ' + rest + ' bar. Hoeveel bar moet de cilinder minstens hebben bij vertrek? Rond naar boven af op hele bar.', eenheid: 'bar',
      routes: [a, Math.ceil((lmin * min + vc * rest) / vc), Math.ceil(naar(per(maal(per(q(lmin, 'l'), q(1, 'min')), q(min, 'min')), q(vc, 'l')), {}) + rest - 1e-9)],
      fouten: [['REST', Math.ceil(nodig / vc), "Je vergat de restdruk erbij op te tellen. Bij aankomst moet die er nog in zitten."], ['AFR', Math.floor(nodig / vc + rest), "Je rondde naar beneden af. Hier rond je naar boven af, anders kom je tekort."], ['STAP', Math.ceil(nodig + rest), "Je vergat de liters te delen door de inhoud van de cilinder. Bar = liters : inhoud."]],
      stappen: ['Nodig: ' + nl(lmin) + ' × ' + min + ' = ' + nl(nodig) + ' liter.', 'Druk voor de rit: ' + nl(nodig) + ' : ' + vc + ' = ' + nl(rond(nodig / vc, 2)) + ' bar.', 'Plus restdruk: ' + nl(rond(nodig / vc, 2)) + ' + ' + rest + ' = ' + nl(rond(nodig / vc + rest, 2)) + '. Naar boven afgerond is dat ' + a + ' bar.'] };
  } };


  SJ.VL06 = { domein: 'vloeibaar', routes: [3], trede: 2, titel: 'Poeder oplossen', maak: function (r, route) {
    var kgK = kies(r, [10, 12, 15, 18]); var vs = kgK * 50; var conc = 1000 / 10; var a = vs / conc;
    return { tekst: 'Een flacon bevat 1 g ceftriaxon als poeder. Je lost het op tot een totaal volume van 10 ml. Voorschrift voor een kind van ' + kgK + ' kg: ceftriaxon intraveneus, 50 mg per kg. Hoeveel ml trek je op?', max: 10, eenheid: 'ml', middel: 'ceftriaxon',
      routes: [a, vs * 10 / 1000, naar(per(q(vs, 'mg'), per(q(1, 'g'), q(10, 'ml'))), { ml: 1 })],
      fouten: [['F10', vs / 10, "Je deelde het voorschrift door het aantal ml (10). Reken eerst de concentratie: 1000 mg : 10 ml = 100 mg per ml."], ['OMG', conc / vs, "Je deelde de concentratie door het voorschrift. Het moet andersom."], ['EEN', vs / 1000, "Je rekende met 1000 mg per ml en vergat dat de 1 g in 10 ml zit. De concentratie is 100 mg per ml."], ['STAP', 10, 'Je gaf het hele volume van de flacon. Je hebt maar een deel nodig.'], ['ETK', 2 * a, 'Je rekende met 50 mg per ml. Reken eerst de concentratie: 1000 mg : 10 ml = 100 mg per ml.'], ['PROT', kgK / 10, "Je rekende met 10 mg per kg in plaats van 50. Lees het voorschrift: 50 mg per kg."]],
      stappen: ['1 g = 1000 mg, opgelost in 10 ml: 1000 : 10 = 100 mg per ml.', nl(vs) + ' mg : 100 mg/ml = ' + nl(a) + ' ml.'] };
  } };

  SJ.IN10 = { domein: 'infusie', routes: [2, 3], trede: 2, titel: 'Antibiotica als kort infuus', maak: function (r, route) {
    var ml = kies(r, route === 3 ? [100, 150, 250] : [50, 100]); var min = kies(r, route === 3 ? [20, 30, 40] : [20, 30, 60]); var a = ml / min * 60;
    if (a !== Math.round(a) || a > 300) return null;
    return { tekst: 'Een antibioticum is opgelost en zit in een zakje met in totaal ' + ml + ' ml. Het moet in ' + min + ' minuten inlopen via een infuuspomp. Op welke stand zet je de pomp, in ml per uur?', eenheid: 'ml per uur',
      routes: [a, ml * (60 / min), naar(per(q(ml, 'ml'), q(min, 'min')), { ml: 1, uur: -1 })],
      fouten: [['T60', ml / min, "Je rekende ml per minuut uit. Een pomp stel je in per uur."], ['STAP', ml, "Je nam het volume als pompstand. Dat klopt alleen als het infuus precies een uur loopt."], ['OMG', ml * min / 60, 'Je vermenigvuldigde met de looptijd in uren in plaats van erdoor te delen.'], ['BEW', ml * min, "Je vermenigvuldigde het volume met het aantal minuten. Deel het volume door de looptijd in uren."], ['T60', ml / min * 100, 'Je rekende met 100 minuten in een uur. Een uur heeft 60 minuten.']],
      stappen: [min === 60 ? '60 minuten is precies 1 uur.' : min + ' minuten past ' + nl(60 / min) + ' keer in een uur.', 'Per uur: ' + ml + ' ml × ' + nl(60 / min) + ' = ' + nl(a) + ' ml per uur.'] };
  } };

  SJ.IN04 = { domein: 'infusie', routes: [2, 3], trede: 2, titel: 'Eindtijd van een infuus', maak: function (r, route) {
    var start = kies(r, [6, 7, 8, 9, 10]) * 60 + kies(r, [15, 30, 45]); var ml = kies(r, [500, 1000]); var stand = kies(r, route === 3 ? [80, 120, 150] : [100, 125, 200, 250]);
    var duur = ml / stand * 60; if (duur !== Math.round(duur)) return null;
    var eind = start + duur; if (eind >= 24 * 60) return null;
    return { tekst: 'Om ' + klok(start) + ' start je een infuus van ' + nl(ml) + ' ml. De pomp staat op ' + stand + ' ml per uur. Hoe laat is het infuus klaar?', eenheid: 'tijd',
      routes: [eind, start + ml * 60 / stand, start + naar(per(q(ml, 'ml'), per(q(stand, 'ml'), q(1, 'uur'))), { min: 1 })],
      fouten: [['T60', start + ml / stand * 100, "Je rekende met 100 minuten in een uur. Een uur heeft 60 minuten."], ['T60', start + Math.floor(duur / 60) * 60 + Math.round((duur / 60 % 1) * 100), 'Je las ' + nl(duur / 60) + ' uur als ' + Math.floor(duur / 60) + ' uur en ' + Math.round((duur / 60 % 1) * 100) + ' minuten. Maar ' + nl(duur / 60 % 1) + ' uur is ' + (duur % 60) + ' minuten.'], ['T60', start + ml / stand, "Je telde de looptijd in uren op als minuten. Zet de uren eerst om."], ['STAP', duur, "Je gaf de looptijd als kloktijd. Tel de looptijd nog op bij de starttijd."], ['STAP', Math.floor(start / 60) * 60 + duur, "Je rekende vanaf het hele uur en vergat de minuten van de starttijd."]],
      stappen: ['Looptijd: ' + nl(ml) + ' ml : ' + stand + ' ml per uur = ' + nl(duur / 60) + ' uur' + (duur % 60 ? ' = ' + Math.floor(duur / 60) + ' uur en ' + (duur % 60) + ' minuten.' : '.'), klok(start) + ' + ' + (duur % 60 ? Math.floor(duur / 60) + ' uur en ' + (duur % 60) + ' minuten' : (duur / 60) + ' uur') + ' = ' + klok(eind) + '.'] };
  } };

  SJ.CA03 = { domein: 'infusie', routes: [2, 3], trede: 3, titel: 'Dienstoverdracht: wat zit er nog in de zak', maak: function (r) {
    var ml = 1000; var stand = kies(r, [63, 84, 100, 125]); var start = kies(r, [7, 8]) * 60; var nu = start + kies(r, [3, 4, 5, 6]) * 60;
    var in_ = stand * (nu - start) / 60; var a = ml - in_; if (a <= 0) return null;
    return { tekst: 'Overdracht om ' + klok(nu) + '. Om ' + klok(start) + ' is een zak van 1000 ml aangesloten. De pomp staat op ' + stand + ' ml per uur en heeft niet stilgestaan. Hoeveel ml zit er nog in de zak?', eenheid: 'ml', max: 1000,
      routes: [a, ml - stand * ((nu - start) / 60), naar(q(ml, 'ml'), { ml: 1 }) - naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(nu - start, 'min')), { ml: 1 })],
      fouten: [['TEK', in_, "Je gaf wat er al is ingelopen. De vraag is wat er nog in de zak zit."], ['T60', ml - (nu - start), "Je rekende de uren om naar minuten en trok die af als ml. Reken eerst uit hoeveel ml er per uur inloopt, keer het aantal uren."], ['TEL', ml - stand * ((nu - start) / 60 + 1), "Je telde een uur te veel. Tel de uren van aansluiten tot de overdracht."]],
      stappen: ['Tijd gelopen: van ' + klok(start) + ' tot ' + klok(nu) + ' = ' + (nu - start) / 60 + ' uur.', 'Ingelopen: ' + stand + ' × ' + (nu - start) / 60 + ' = ' + nl(in_) + ' ml.', 'Nog in de zak: 1000 − ' + nl(in_) + ' = ' + nl(a) + ' ml.'] };
  } };


  SJ.VL09 = { domein: 'vloeibaar', routes: [2, 3], trede: 3, titel: 'Concentratie na toevoegen', maak: function (r, route) {
    var d = kies(r, [1000, 2000]); var v1 = d / 100; var tot = kies(r, [50, 100]);
    var a = d / tot; if (Math.abs(rond(a, 3) - a) > 1e-9) return null;
    var basis = 'Voorschrift: ' + nl(d) + ' mg ceftriaxon in een infuus. Je lost ' + (d / 1000) + (d === 1000 ? ' flacon van 1000 mg op in ' : ' flacons van 1000 mg op in samen ') + v1 + ' ml water voor injectie. Je haalt eerst ' + v1 + ' ml uit een zakje van ' + tot + ' ml NaCl 0,9% en spuit daarna de opgeloste ceftriaxon in het zakje. ';
    if (route === 3) {
      var inl = kies(r, [10, 20, 30]); var b = a * inl; if (Math.abs(rond(b, 2) - b) > 1e-9) return null;
      return { tekst: basis + 'Hoeveel mg heeft de patiënt gekregen als er ' + inl + ' ml is ingelopen?', eenheid: 'mg', middel: 'ceftriaxon',
        routes: [b, d * inl / tot, naar(maal(per(q(d, 'mg'), q(tot, 'ml')), q(inl, 'ml')), { mg: 1 })],
        fouten: [['VOL', d / (tot - v1) * inl, 'Je deelde door ' + (tot - v1) + ' ml. Je haalde eerst ' + v1 + ' ml weg en spoot er ' + v1 + ' ml bij: er zit weer ' + tot + ' ml in het zakje.'], ['STAP', a, 'Je rekende alleen de concentratie in mg per ml uit. Doe die nog × ' + inl + ' ml.'], ['STAP', d / v1 * inl, 'Je rekende met de concentratie in de spuit, niet in het zakje.']],
        stappen: ['In het zakje: ' + (tot - v1) + ' + ' + v1 + ' = ' + tot + ' ml.', 'Concentratie: ' + nl(d) + ' mg : ' + tot + ' ml = ' + nl(a) + ' mg per ml.', 'Ingelopen: ' + inl + ' ml × ' + nl(a) + ' mg per ml = ' + nl(b) + ' mg. De hele dosis is pas binnen als alles is ingelopen.'] };
    }
    return { tekst: basis + 'Hoeveel mg per ml zit er daarna in het zakje?', eenheid: 'mg per ml', middel: 'ceftriaxon',
      routes: [a, d / ((tot - v1) + v1), naar(per(q(d, 'mg'), q(tot, 'ml')), { mg: 1, ml: -1 })],
      fouten: [['VOL', d / (tot - v1), 'Je deelde door ' + (tot - v1) + ' ml. Je spoot er ' + v1 + ' ml bij: er zit weer ' + tot + ' ml in het zakje.'], ['STAP', d / v1, 'Je rekende de concentratie in de spuit uit, niet in het zakje.'], ['OMG', tot / d, 'Je deelde het volume door de hoeveelheid. Concentratie = mg : ml.']],
      stappen: ['In het zakje: ' + (tot - v1) + ' + ' + v1 + ' = ' + tot + ' ml.', nl(d) + ' mg : ' + tot + ' ml = ' + nl(a) + ' mg per ml.'] };
  } };

  SJ.VL10 = { domein: 'vloeibaar', routes: [3], trede: 3, titel: 'Verdunnen met de verdunningsformule', algemeen: true /* geen echt middel: alleen de verdunningsformule oefenen */, maak: function (r) {
    var c1 = kies(r, [10, 20, 50]); var c2 = kies(r, [1, 2, 5]); var v2 = kies(r, [20, 50, 100]);
    var v1 = v2 * c2 / c1; if (c2 >= c1 || Math.abs(rond(v1, 2) - v1) > 1e-9 || v1 < 1) return null;
    return { tekst: 'Je moet ' + v2 + ' ml maken met ' + c2 + ' mg/ml. De voorraad bevat ' + c1 + ' mg/ml. Hoeveel ml voorraad heb je nodig? (Daarna vul je aan met NaCl 0,9% tot ' + v2 + ' ml.)', eenheid: 'ml',
      routes: [v1, (v2 * c2) / c1, naar(per(maal(q(v2, 'ml'), per(q(c2, 'mg'), q(1, 'ml'))), per(q(c1, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['OMG', v2 * c1 / c2, 'Je draaide de concentraties om. V1 = V2 × C2 : C1, dus de eindsterkte boven de deelstreep.'], ['STAP', v2 - v1, 'Je gaf de hoeveelheid NaCl om aan te vullen. De vraag is hoeveel ml voorraad je nodig hebt.'], ['STAP', v2 * c2, 'Je vergat te delen door de sterkte van de voorraad. Je antwoord is het aantal mg, niet het aantal ml.']],
      stappen: ['Nodig aan stof: ' + v2 + ' ml × ' + c2 + ' mg/ml = ' + nl(v2 * c2) + ' mg.', 'Uit de voorraad: ' + nl(v2 * c2) + ' mg : ' + c1 + ' mg/ml = ' + nl(v1) + ' ml.', 'Aanvullen met ' + nl(v2 - v1) + ' ml NaCl 0,9% tot ' + v2 + ' ml.'] };
  } };

  SJ.VL11 = { domein: 'vloeibaar', routes: [3], trede: 2, titel: 'Gram stof in een procentuele oplossing', maak: function (r) {
    var pr = kies(r, [5, 10, 20]); var v = kies(r, [250, 500, 1000]); var a = pr * v / 100;
    return { tekst: 'Hoeveel gram glucose zit er in ' + nl(v) + ' ml glucose ' + pr + '%? Afspraak: ' + pr + '% betekent ' + pr + ' gram per 100 ml.', eenheid: 'gram', max: v / 4,
      routes: [a, v / 100 * pr, naar(maal(q(v, 'ml'), per(q(pr, 'g'), q(100, 'ml'))), { g: 1 })],
      fouten: [['PRC', pr * v, 'Je vergat te delen door 100. ' + pr + '% is ' + pr + ' gram per 100 ml, niet per ml.'], ['PRC', v / pr, 'Je deelde het volume door het procent. Reken: volume : 100 × procent.'], ['F10', a * 10, 'Je antwoord is 10 keer te groot. Je deelde door 10 in plaats van door 100.'], ['STAP', pr, 'Je gaf het aantal gram in 100 ml. Reken nog om naar ' + nl(v) + ' ml.'], ['PRC', pr * v / 10, 'Je deelde door 10 in plaats van door 100.'], ['PRC', a / 10, 'Je deelde door 1000 in plaats van door 100. ' + pr + '% is ' + pr + ' gram per 100 ml.'], ['PRC', rond(a / 2, 2), 'Je rekende met ' + nl(pr / 2) + '%. Lees het etiket goed: ' + pr + '%.'], ['PRC', a * 1.5, 'Je rekende met ' + nl(pr * 1.5) + '%. Lees het etiket goed: ' + pr + '%.'], ['PROT', v / 100, 'Je rekende met 1 gram per 100 ml. Het is ' + pr + ' gram per 100 ml: doe nog × ' + pr + '.']],
      stappen: [nl(v) + ' ml is ' + nl(v / 100) + ' keer 100 ml.', nl(v / 100) + ' × ' + pr + ' gram = ' + nl(a) + ' gram glucose.'] };
  } };

  SJ.VM04 = { domein: 'vast', routes: [2, 3], trede: 2, titel: 'Hoeveel mag er vandaag nog', maak: function (r, route) {
    var max = route === 3 ? 3000 : 4000; var giften;
    if (route === 3) giften = kies(r, [[500, 500], [1000, 1000, 500], [1000, 500, 1000]]);
    else { var g = kies(r, [500, 1000]); giften = g === 500 ? kies(r, [[500, 500], [500, 500, 500]]) : kies(r, [[1000, 500], [1000, 1000, 500]]); }
    var al = giften.reduce(function (s, x) { return s + x; }, 0); var a = max - al; if (a <= 0) return null;
    var lijst = giften.every(function (x) { return x === giften[0]; }) ? giften.length + ' keer ' + giften[0] + ' mg' : giften.slice(0, -1).join(' mg, ') + ' mg en ' + giften[giften.length - 1] + ' mg';
    var wie = route === 3 ? 'Bij deze kwetsbare oudere patiënt is het maximum ' + max + ' mg paracetamol per dag (afspraak van de arts). ' : 'Een patiënt mag maximaal ' + max + ' mg paracetamol per dag. ';
    var f = [['STAP', al, 'Je gaf wat de patiënt al heeft gehad. De vraag is hoeveel er nog bij mag: maximum min wat al gegeven is.'], ['DAG', max - giften[0], 'Je trok maar één gift af. De patiënt kreeg al ' + giften.length + ' giften.']];
    f.push(route === 3 ? ['PROT', 4000 - al, 'Je rekende met het gewone maximum van 4000 mg. Voor deze patiënt geldt ' + max + ' mg per dag.'] : ['DAG', max, 'Je gaf het maximum voor de hele dag. Trek er nog af wat al gegeven is.']);
    return { tekst: wie + 'Vandaag kreeg de patiënt al ' + lijst + '. Hoeveel mg mag de patiënt vandaag nog krijgen?', eenheid: 'mg', middel: 'paracetamol',
      routes: [a, giften.reduce(function (s, x) { return s - x; }, max), naar(q(max, 'mg'), { mg: 1 }) - naar(q(al, 'mg'), { mg: 1 })],
      fouten: f,
      stappen: ['Al gegeven: ' + giften.join(' + ') + ' = ' + nl(al) + ' mg.', 'Nog toegestaan: ' + nl(max) + ' − ' + nl(al) + ' = ' + nl(a) + ' mg.', 'Geef alleen wat het voorschrift zegt; het maximum is de grens, geen doel.'] };
  } };

  SJ.VB06 = { domein: 'vocht', routes: [2, 3], trede: 3, titel: 'Vochtbeperking: hoeveel mag nog', maak: function (r) {
    var max = kies(r, [1000, 1500]); var drink = kies(r, [300, 450, 600]); var stand = kies(r, [10, 20]); var uur = kies(r, [8, 12]);
    var inf = stand * uur; var a = max - drink - inf; if (a <= 0) return null;
    return { tekst: 'Een patiënt heeft een vochtbeperking van ' + max + ' ml per 24 uur. Sinds 00:00 uur dronk de patiënt ' + drink + ' ml en liep er ' + uur + ' uur een infuus op ' + stand + ' ml per uur. Hoeveel ml mag de patiënt de rest van het etmaal nog binnenkrijgen?', eenheid: 'ml',
      routes: [a, max - (drink + stand * uur), naar(q(max - drink, 'ml'), { ml: 1 }) - naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(uur, 'uur')), { ml: 1 })],
      fouten: [['VOL', max - drink, 'Je vergat het infuus mee te tellen. Ook infuusvocht telt mee in de vochtbeperking.'], ['STAP', max - drink - stand, 'Je telde het infuus maar één uur mee. Het liep ' + uur + ' uur: ' + stand + ' × ' + uur + '.'], ['STAP', drink + inf, 'Je gaf hoeveel de patiënt al binnen heeft. De vraag is hoeveel er nog mag.']],
      stappen: ['Infuus: ' + stand + ' × ' + uur + ' = ' + inf + ' ml.', 'Al binnen: ' + drink + ' + ' + inf + ' = ' + (drink + inf) + ' ml.', 'Nog toegestaan: ' + max + ' − ' + (drink + inf) + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.TR04 = { domein: 'transfusie', routes: [3], trede: 3, titel: 'Twee eenheden achter elkaar', maak: function (r) {
    var v = kies(r, [250, 300]); var p = kies(r, [100, 120, 150]); var een = v / p * 60; if (een !== Math.round(een) || een < 90 || een > 240) return null;
    var a = 2 * een;
    return { tekst: 'Een patiënt krijgt twee eenheden erytrocyten van elk ' + v + ' ml, na elkaar, via een pomp op ' + p + ' ml per uur. Hoeveel minuten duurt het in totaal? Reken zonder pauze tussen de zakken.', eenheid: 'minuten',
      routes: [a, 2 * v * 60 / p, naar(per(q(2 * v, 'ml'), per(q(p, 'ml'), q(1, 'uur'))), { min: 1 })],
      fouten: [['STAP', een, 'Je rekende maar één eenheid. Er zijn twee zakken van ' + v + ' ml.'], ['T60', 2 * v / p, 'Je rekende in uren. De vraag gaat over minuten: doe × 60.'], ['T60', 2 * v / p * 100, 'Je rekende met 100 minuten in een uur. Een uur heeft 60 minuten.']],
      stappen: ['Totaal volume: 2 × ' + v + ' = ' + (2 * v) + ' ml.', 'Tijd: ' + (2 * v) + ' : ' + p + ' = ' + nl(2 * v / p) + ' uur.', nl(2 * v / p) + ' × 60 = ' + nl(a) + ' minuten.'] };
  } };

  SJ.TR05 = { domein: 'transfusie', routes: [2, 3], trede: 1, titel: 'Wat is er ingelopen bij een transfusie', maak: function (r) {
    var p = kies(r, [100, 120, 150]); var min = kies(r, [30, 45, 60, 90]); var a = p * min / 60; if (a !== Math.round(a) || min === 60) return null;
    return { tekst: 'Een zak erytrocytenconcentraat loopt via een pomp op ' + p + ' ml per uur. Hoeveel ml is er na ' + min + ' minuten ingelopen?', eenheid: 'ml',
      routes: [a, p / 60 * min, naar(maal(per(q(p, 'ml'), q(1, 'uur')), q(min, 'min')), { ml: 1 })],
      fouten: [['T60', p * min, 'Je vermenigvuldigde de pompstand met de minuten. De pompstand is per uur: reken eerst om naar ml per minuut (: 60).'], ['STAP', p, 'Je gaf de pompstand. De vraag is hoeveel ml er in ' + min + ' minuten is ingelopen.'], ['T60', p * min / 100, 'Je rekende met 100 minuten in een uur. Een uur heeft 60 minuten.']],
      stappen: ['Per minuut: ' + p + ' : 60 = ' + nl(rond(p / 60, 2)) + ' ml.', 'Handiger: ' + min + ' minuten is ' + nl(min / 60) + ' uur.', nl(min / 60) + ' × ' + p + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.TR06 = { domein: 'transfusie', routes: [2, 3], trede: 3, titel: 'Eindtijd van een transfusie', maak: function (r) {
    var start = kies(r, [8, 9, 10, 13, 14]) * 60 + kies(r, [0, 15, 30]); var ml = kies(r, [250, 270, 300]); var dr = kies(r, [30, 36, 45, 54]);
    var duur = ml * 18 / dr; if (duur !== Math.round(duur) || duur < 60 || duur > 240) return null;
    var eind = start + duur; var hu = Math.floor(duur / 60), hm = duur % 60;
    var f = [['DRF', start + ml * 20 / dr, 'Je rekende met 20 druppels per ml. Volgens de afspraak in de vraag is 1 ml bloed 18 druppels.'], ['STAP', start + ml / dr, 'Je vergat de ml om te rekenen naar druppels (× 18).']];
    if (hm) f.push(['T60', start + hu * 60 + Math.round(hm / 60 * 100), 'Je las ' + nl(rond(duur / 60, 2)) + ' uur als ' + hu + ' uur en ' + Math.round(hm / 60 * 100) + ' minuten. Maar het is ' + hu + ' uur en ' + hm + ' minuten.']);
    else f.push(['T60', start + duur / 60 * 100, 'Je rekende met 100 minuten in een uur. Een uur heeft 60 minuten.']);
    return { tekst: 'Om ' + klok(start) + ' uur start een transfusie van ' + ml + ' ml met ' + dr + ' druppels per minuut. Afspraak bij bloed: 1 ml = 18 druppels. Hoe laat is de transfusie klaar?', eenheid: 'tijd',
      routes: [eind, start + ml / dr * 18, start + naar(per(maal(q(ml, 'ml'), per(q(18, 'druppel'), q(1, 'ml'))), per(q(dr, 'druppel'), q(1, 'min'))), { min: 1 })],
      fouten: f,
      stappen: ['Totaal druppels: ' + ml + ' × 18 = ' + nl(ml * 18) + '.', 'Looptijd: ' + nl(ml * 18) + ' : ' + dr + ' = ' + duur + ' minuten = ' + uurMin(duur) + '.', klok(start) + ' + ' + uurMin(duur) + ' = ' + klok(eind) + ' uur.'] };
  } };

  SJ.TR07 = { domein: 'transfusie', routes: [3], trede: 3, titel: 'Hoe lang loopt de transfusie nog', maak: function (r) {
    var tot = kies(r, [250, 300]); var min = kies(r, [30, 40, 45, 60]); var tempo = kies(r, [1, 1.25, 1.5, 2]);
    var inl = tempo * min; var rest = tot - inl; var a = rest / tempo;
    if (inl !== Math.round(inl) || a !== Math.round(a) || tot / tempo > 240 || rest <= 0) return null;
    return { tekst: 'Een transfusie van ' + tot + ' ml loopt al ' + min + ' minuten. Er is ' + inl + ' ml ingelopen. Hoeveel minuten duurt het nog als het tempo gelijk blijft?', eenheid: 'minuten',
      routes: [a, (tot - inl) * min / inl, naar(per(q(rest, 'ml'), per(q(inl, 'ml'), q(min, 'min'))), { min: 1 })],
      fouten: [['STAP', tot / tempo, 'Je rekende de hele looptijd uit. Trek de ' + min + ' minuten die al voorbij zijn er nog af.'], ['STAP', tot / tempo + min, 'Je telde de minuten die al voorbij zijn erbij op. Die moeten er juist af.'], ['T60', rond(a / 60, 2), 'Je gaf het antwoord in uren. De vraag is in minuten.']],
      stappen: ['Tempo: ' + inl + ' ml : ' + min + ' minuten = ' + nl(tempo) + ' ml per minuut.', 'Nog in de zak: ' + tot + ' − ' + inl + ' = ' + rest + ' ml.', rest + ' : ' + nl(tempo) + ' = ' + a + ' minuten.'] };
  } };

  SJ.GA06 = { domein: 'gassen', routes: [1, 2, 3], trede: 1, titel: 'Liters zuurstof per uur', maak: function (r) {
    var lmin = kies(r, [0.5, 1, 2, 3, 4, 5]); var uur = kies(r, [1, 2, 3, 4, 8]); var a = lmin * 60 * uur;
    return { tekst: 'Een patiënt krijgt ' + nl(lmin) + ' liter zuurstof per minuut. Hoeveel liter is dat in ' + uur + ' uur? De restdruk speelt hier geen rol.', eenheid: 'liter',
      routes: [a, lmin * uur * 60, naar(maal(per(q(lmin, 'l'), q(1, 'min')), q(uur, 'uur')), { l: 1 })],
      fouten: [['T60', lmin * uur, 'Je vergat de uren om te rekenen naar minuten. ' + uur + ' uur is ' + (uur * 60) + ' minuten.'], ['T60', lmin * 100 * uur, 'Je rekende met 100 minuten in een uur. Een uur heeft 60 minuten.'], ['OMG', rond(uur * 60 / lmin, 2), 'Je deelde de minuten door de liters per minuut. Je moet ze vermenigvuldigen.']],
      stappen: [uur + ' uur = ' + (uur * 60) + ' minuten.', (uur * 60) + ' × ' + nl(lmin) + ' = ' + nl(a) + ' liter.'] };
  } };

  SJ.GA07 = { domein: 'gassen', routes: [2, 3], trede: 2, titel: 'De manometer na gebruik', maak: function (r, route) {
    var vc = kies(r, [5, 10]); var p = kies(r, [150, 200]); var lmin = kies(r, [2, 3, 4, 5]); var min = kies(r, [30, 45, 60, 90]);
    var l = lmin * min; var bar = l / vc; if (bar !== Math.round(bar) || p - bar < 50) return null;
    var basis = 'Een zuurstofcilinder van ' + vc + ' liter staat op ' + p + ' bar. De patiënt krijgt ' + min + ' minuten lang ' + lmin + ' liter per minuut. Reken zonder restdruk. ';
    if (route === 3) return { tekst: basis + 'Wat geeft de manometer daarna aan, in bar?', eenheid: 'bar', max: p, /* nooit meer dan de begindruk (panel 24) */
      routes: [p - bar, p - lmin * min / vc, naar(per(maal(q(p, 'bar'), q(vc, 'l')), q(vc, 'l')), { bar: 1 }) - bar],
      fouten: [['STAP', bar, 'Je gaf hoeveel bar er is gebruikt. Trek dat nog af van de begindruk.'], p - l > 0 ? ['EEN', p - l, 'Je trok de liters af van de bar. Reken eerst om: liters : inhoud = bar.'] : null, ['T60', p - rond(l / 60 / vc, 2), 'Je deelde de minuten door 60. Het verbruik is liter per minuut × het aantal minuten.'], ['F10', p - bar / 10, 'Je verbruik is 10 keer te klein. Reken na: liters : inhoud = bar.']].filter(Boolean),
      stappen: ['Verbruikt: ' + min + ' × ' + lmin + ' = ' + l + ' liter.', 'In bar: ' + l + ' : ' + vc + ' = ' + bar + ' bar.', p + ' − ' + bar + ' = ' + (p - bar) + ' bar.'] };
    return { tekst: basis + 'Hoeveel bar is er verbruikt?', eenheid: 'bar',
      routes: [bar, lmin * min / vc, naar(per(maal(per(q(lmin, 'l'), q(1, 'min')), q(min, 'min')), q(vc, 'l')), {}) ],
      fouten: [(l < p ? ['EEN', l, 'Je gaf het aantal liter. Deel door de inhoud van de cilinder om bar te krijgen.'] : ['T60', rond(l / 60 / vc, 2), 'Je deelde de minuten door 60. Het verbruik is liter per minuut × het aantal minuten.']), ['TEK', p - bar, 'Je gaf wat er nog over is. De vraag is hoeveel er verbruikt is.'], ['F10', bar * 10 < p ? bar * 10 : rond(bar / 10, 1), bar * 10 < p ? 'Je verbruik is 10 keer te groot. Reken na: liters : inhoud = bar.' : 'Je verbruik is 10 keer te klein. Reken na: liters : inhoud = bar.']],
      stappen: ['Verbruikt: ' + min + ' × ' + lmin + ' = ' + l + ' liter.', 'In bar: ' + l + ' : ' + vc + ' = ' + bar + ' bar.'] };
  } };

  SJ.VM08 = { domein: 'vast', routes: [1, 2, 3], trede: 1, titel: 'Tabletten voor een periode', maak: function (r, route) {
    var pk = kies(r, [1, 2]); var uurTussen = route === 3 ? kies(r, [6, 8]) : 0; var freq = route === 3 ? 24 / uurTussen : kies(r, [3, 4]);
    var dagen = route === 3 ? kies(r, [10, 14]) : kies(r, [3, 5, 7]); var a = freq * pk * dagen;
    var vs = route === 3 ? 'elke ' + uurTussen + ' uur ' + pk + ' tablet' + (pk > 1 ? 'ten' : '') + ' paracetamol 500 mg' : freq + ' dd ' + pk + ' tablet' + (pk > 1 ? 'ten' : '') + ' paracetamol 500 mg (' + freq + ' keer per dag ' + pk + (pk > 1 ? ' tabletten' : ' tablet') + ')';
    var f = [['DAG', freq * pk, 'Je rekende maar één dag uit. Doe dat nog × ' + dagen + ' dagen.'], ['DAG', freq * pk * (dagen - 1), 'Je telde een dag te weinig. Het gaat om ' + dagen + ' hele dagen: × ' + dagen + '.']];
    if (route === 3) f.push(['DAG', (freq - 1) * pk * dagen, 'Je telde één keer per dag te weinig. Elke ' + uurTussen + ' uur is 24 : ' + uurTussen + ' = ' + freq + ' keer per dag.']);
    if (route === 3) f.unshift(['DAG', uurTussen * pk * dagen, 'Je las "elke ' + uurTussen + ' uur" als ' + uurTussen + ' keer per dag. Elke ' + uurTussen + ' uur is 24 : ' + uurTussen + ' = ' + freq + ' keer per dag.']);
    if (pk > 1) f.push(['DAG', freq * dagen, 'Je vergat dat de patiënt per keer ' + pk + ' tabletten krijgt.']);
    f.push(['DAG', pk * dagen, 'Je vergat dat de patiënt ' + freq + ' keer per dag tabletten krijgt.']);
    f.push(['DAG', freq * pk * (dagen + 1), 'Je telde een dag te veel. Het gaat om ' + dagen + ' dagen: × ' + dagen + '.']);
    return { tekst: 'Voorschrift: ' + vs + '. Hoeveel tabletten heb je nodig voor ' + dagen + ' dagen?', eenheid: 'tabletten in totaal', middel: 'paracetamol',
      routes: [a, dagen * freq * pk, naar(maal(per(q(freq * pk, 'tablet'), q(24, 'uur')), q(dagen * 24, 'uur')), { tablet: 1 })],
      fouten: f,
      stappen: (route === 3 ? ['Elke ' + uurTussen + ' uur: 24 : ' + uurTussen + ' = ' + freq + ' keer per dag.'] : []).concat(['Per dag: ' + freq + ' × ' + pk + ' = ' + (freq * pk) + ' tablet' + (freq * pk > 1 ? 'ten' : '') + '.', (freq * pk) + ' × ' + dagen + ' dagen = ' + a + ' tabletten.']) };
  } };

  SJ.VM09 = { domein: 'vast', routes: [2, 3], trede: 2, titel: 'Tabletten per dag met dd-voorschrift', maak: function (r) {
    var dosis = kies(r, [25, 50, 100]); var st = kies(r, [50, 100]); var freq = kies(r, [1, 2]); var pk = dosis / st;
    if ([0.5, 1, 2].indexOf(pk) < 0) return null; var a = freq * pk;
    var f = [['DAG', pk, 'Je rekende per keer. Het voorschrift is ' + freq + ' dd: doe nog × ' + freq + '.'], ['OMG', freq * st / dosis, 'Je deelde de sterkte door de dosis. Het aantal tabletten = dosis : sterkte.'], ['DAG', 3 * pk, 'Je las het voorschrift als drie keer per dag. ' + freq + ' dd betekent ' + freq + ' keer per dag.']];
    if (pk === 1) f.push(['OMG', freq / 2, 'Je halveerde de tablet, maar de dosis is gelijk aan de sterkte. Per keer is het 1 hele tablet.']);
    f.push(['DAG', 4 * pk, 'Je las het voorschrift als vier keer per dag. ' + freq + ' dd betekent ' + freq + ' keer per dag.']);
    if (pk === 2) f.push(['OMG', freq * 4, 'Je rekende met een halve tablet per 25 mg. Reken dosis : sterkte: per keer zijn het 2 tabletten.']);
    if (pk % 1) f.splice(2, 0, ['AFR', freq * Math.ceil(pk), 'Je rondde af naar hele tabletten. Deze tablet mag je volgens de bijsluiter halveren, dus een halve tablet kan.']);
    if (freq === 1) f[0] = ['DAG', 2 * pk, 'Je las 1 dd als twee keer per dag. 1 dd betekent één keer per dag.'];
    return { tekst: 'Voorschrift: metoprololtartraat ' + freq + ' dd ' + dosis + ' mg. De tabletten zijn ' + st + ' mg. Volgens de bijsluiter mag je deze tablet halveren. Hoeveel tabletten krijgt de patiënt per dag?', eenheid: 'tabletten per dag', middel: 'metoprololtartraat',
      routes: [a, freq * dosis / st, naar(maal(per(q(dosis, 'mg'), per(q(st, 'mg'), q(1, 'tablet'))), { w: freq, e: {} }), { tablet: 1 })],
      fouten: f,
      stappen: [freq + ' dd betekent ' + freq + ' keer per dag.', 'Per keer: ' + dosis + ' : ' + st + ' = ' + nl(pk) + ' tablet.', 'Per dag: ' + freq + ' × ' + nl(pk) + ' = ' + nl(a) + ' tablet' + (a === 1 ? '' : 'ten') + '.'] };
  } };

  SJ.VB07 = { domein: 'vocht', routes: [1, 2, 3], trede: 1, titel: 'Urine per uur', maak: function (r) {
    var urine = kies(r, [240, 300, 400, 480, 600]); var uur = kies(r, [4, 6, 8, 12]); var a = urine / uur; if (a !== Math.round(a)) return null;
    return { tekst: 'Een patiënt plast in ' + uur + ' uur ' + urine + ' ml. Hoeveel ml urine is dat gemiddeld per uur?', eenheid: 'ml per uur',
      routes: [a, urine * 60 / (uur * 60), naar(per(q(urine, 'ml'), q(uur, 'uur')), { ml: 1, uur: -1 })],
      fouten: [['OMG', rond(uur / urine, 3), 'Je deelde de uren door de ml. Ml per uur = ml : uren.'], ['T60', rond(urine / (uur * 60), 2), 'Je deelde door het aantal minuten. De vraag is per uur.'], ['BEW', urine * uur, 'Je vermenigvuldigde. Gemiddeld per uur reken je met delen: ml : uren.'], ['STAP', urine, 'Je gaf de totale hoeveelheid. Deel nog door het aantal uren.'], ['DAG', rond(urine / 24, 1), 'Je deelde door 24 uur. De patiënt plaste dit in ' + uur + ' uur.']],
      stappen: [urine + ' ml : ' + uur + ' uur = ' + a + ' ml per uur.'] };
  } };

  SJ.VB08 = { domein: 'vocht', routes: [3], trede: 3, titel: 'Urineproductie in ml/kg/uur', maak: function (r) {
    var kg = kies(r, [60, 70, 80, 90, 100]); var uur = kies(r, [4, 6, 8]); var urine = kies(r, [160, 200, 240, 300, 360, 480]);
    var exact = urine / uur / kg; var a = rond(exact, 2); if (exact < 0.2 || exact > 2) return null;
    return { tekst: 'Een patiënt van ' + kg + ' kg heeft in ' + uur + ' uur ' + urine + ' ml urine geproduceerd. Hoeveel ml/kg/uur is dat? Rond af op twee decimalen. (Ter informatie: minder dan 0,5 ml/kg/uur meld je volgens het protocol.)', eenheid: 'ml/kg/uur', dec: 2,
      routes: [a, rond(urine / kg / uur, 2), rond(naar(per(per(q(urine, 'ml'), q(uur, 'uur')), q(kg, 'kg')), { ml: 1, uur: -1, kg: -1 }), 2)],
      fouten: [['STAP', rond(urine / uur, 2), 'Je rekende ml per uur uit. Deel nog door het gewicht.'], ['STAP', rond(urine / kg, 2), 'Je vergat te delen door het aantal uren.'], ['OMG', rond(kg * uur / urine, 2), 'Je draaide de deling om. Ml/kg/uur = ml : uren : kg.'], ['F10', rond(a * 10, 2), 'Je antwoord is 10 keer te groot. Kijk waar de komma staat: een normale urineproductie is ongeveer 0,5 tot 1 ml/kg/uur.']],
      stappen: ['Per uur: ' + urine + ' : ' + uur + ' = ' + nl(rond(urine / uur, 2)) + ' ml.', 'Per kg: ' + nl(rond(urine / uur, 2)) + ' : ' + kg + ' = ' + nl(rond(exact, 4)) + '.', 'Afgerond op twee decimalen: ' + metEenheid(a, 'ml/kg/uur', 2) + '.'] };
  } };

  /* Ronde 2 (20-12): aanvulling VIG en alle routes: insulinepen, sondevoeding, vochtbalans met sondevoeding. */
  /* Ronde 21-12 middag: meer middelen uit de waardelijst. */
  SJ.VM11 = { domein: 'vast', routes: [2, 3], trede: 2, titel: 'Microgram in het voorschrift, mg op de tablet', maak: function (r) {
    var mid = MIDDELEN.M21; var combi = kies(r, [[250, 0.125, '1 dd'], [500, 0.25, 'als eerste gift van de oplaaddosis']]); var mc = combi[0]; var st = combi[1]; var aantal = mc / 1000 / st;
    return { tekst: 'Voorschrift: digoxine ' + nl(mc) + ' microgram ' + combi[2] + '. Op de afdeling zijn tabletten van ' + nl(st) + ' mg. Hoeveel tabletten geef je per keer?', eenheid: 'tabletten', middel: mid.naam,
      beeld: { soort: 'doos', naam: 'digoxine', vorm: 'tabletten', sterkte: nl(st) + ' mg per tablet' },
      routes: [mc / 1000 / st, aantal, naar(per(q(mc, 'microgram'), per(q(st, 'mg'), q(1, 'tablet'))), { tablet: 1 })],
      fouten: [['F1000', mc / st, 'Je deelde de microgrammen door de milligrammen. Zet eerst alles in mg: ' + nl(mc) + ' microgram = ' + nl(mc / 1000) + ' mg.'], ['OMG', rond(st * 1000 / mc, 2), 'Je deelde de sterkte door het voorschrift. Het moet andersom.'], ['F10', aantal * 10, 'Je zette microgram om met : 100. Het is : 1000: ' + nl(mc) + ' microgram = ' + nl(mc / 1000) + ' mg.']].concat(mid.sterkte.filter(function (x) { return x !== st; }).map(function (x) { return ['ETK', mc / 1000 / x, 'Je rekende met tabletten van ' + nl(x) + ' mg. Lees het etiket: hier zijn tabletten van ' + nl(st) + ' mg.']; })).filter(function (f) { return f[1] !== aantal; }),
      stappen: [nl(mc) + ' microgram = ' + nl(mc / 1000) + ' mg (: 1000).', nl(mc / 1000) + ' mg : ' + nl(st) + ' mg = ' + metEenheid(aantal, 'tabletten') + '.'] };
  } };

  SJ.VL15 = { domein: 'vloeibaar', routes: [3], trede: 3, titel: 'Enoxaparine per kg', maak: function (r) {
    var kg = kies(r, [50, 60, 70, 80, 90, 100]); var mg = kg; var a = mg / 100;
    return { tekst: 'Een patiënt van ' + kg + ' kg krijgt enoxaparine subcutaan: 1 mg per kg, 2 dd. De voorgevulde spuit bevat 100 mg/ml (1 ml). Hoeveel ml dien je per keer toe? Rond af op twee decimalen.', eenheid: 'ml', dec: 2, max: 1, middel: 'enoxaparine',
      beeld: { soort: 'spuit', naam: 'enoxaparine', vorm: 'voorgevulde spuit', sterkte: '100 mg/ml', extra: '1 ml' },
      routes: [a, kg * 1 / 100, naar(per(maal(per(q(1, 'mg'), q(1, 'kg')), q(kg, 'kg')), per(q(100, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['DAG', a * 2, 'Je rekende de dosis voor de hele dag. 2 dd betekent twee keer per dag; de vraag is per keer.'], ['STAP', 1, 'Je gaf de hele spuit. Spuit eerst het teveel weg tot ' + nl(a) + ' ml.'], ['F10', a / 10, 'Je antwoord is 10 keer te klein. In 1 ml zit 100 mg, dus in 0,1 ml zit 10 mg.'], ['STAP', rond(a / 2, 2), 'Je deelde de dosis door 2 voor de twee giften. Per keer is het 1 mg per kg.']],
      stappen: ['Dosis per keer: ' + kg + ' kg × 1 mg = ' + kg + ' mg.', kg + ' mg : 100 mg/ml = ' + nl(a) + ' ml.', 'Spuit het teveel weg tot ' + nl(a) + ' ml.'] };
  } };

  SJ.VL16 = { domein: 'vloeibaar', routes: [1, 2], trede: 2, titel: 'Gram lactulose per dag', maak: function (r) {
    var ml = kies(r, [10, 15, 20]); var dd = kies(r, [1, 2, 3]); var exact = ml * dd * 667 / 1000; var a = Math.round(exact);
    if (ml * dd > 45) return null;
    return { tekst: 'Voorschrift: lactulose drank ' + dd + ' dd ' + ml + ' ml. Op de fles staat: 667 mg/ml. Hoeveel gram lactulose krijgt de patiënt per dag? Rond af op een heel getal.', eenheid: 'gram', geheel: true, middel: 'lactulose',
      beeld: { soort: 'fles', naam: 'lactulose', vorm: 'drank', sterkte: '667 mg/ml' },
      routes: [a, Math.round(dd * ml * 0.667), Math.round(naar(maal(q(ml * dd, 'ml'), per(q(667, 'mg'), q(1, 'ml'))), { g: 1 }))],
      fouten: [['DAG', Math.round(ml * 0.667), 'Je rekende voor één keer. Per dag geef je ' + dd + ' keer ' + ml + ' ml.'], ['F1000', Math.round(exact * 1000), 'Dit is het aantal mg. De vraag is in gram: deel door 1000.'], ['STAP', ml * dd, 'Dit is het aantal ml per dag. Reken nog om naar gram: × 667 mg, dan : 1000.'], ['F10', Math.round(exact * 10), 'Je antwoord is 10 keer te groot. 1000 mg is 1 gram.'], ['ETK', Math.round(ml * dd * 0.5), 'Je rekende met 500 mg per ml. Op het etiket staat 667 mg/ml.'], ['DAG', Math.round(ml * (dd + 1) * 0.667), 'Je rekende met ' + (dd + 1) + ' keer per dag. ' + dd + ' dd is ' + dd + ' keer per dag.']].filter(function (f) { return f[1] !== a; }),
      stappen: ['Per dag: ' + dd + ' × ' + ml + ' ml = ' + (ml * dd) + ' ml.', (ml * dd) + ' ml × 667 mg = ' + nl(ml * dd * 667) + ' mg.', nl(ml * dd * 667) + ' mg : 1000 = ' + nl(rond(exact, 2)) + ' g, afgerond ' + a + ' gram.'] };
  } };

  /* Uitbreiding 21-12 (Sander: meer variatie en meer sommen). */
  SJ.VM13 = { domein: 'vast', routes: [1, 2, 3], trede: 2, titel: 'Milligram per dag uit tabletten', maak: function (r) {
    var mid = kies(r, [{ nm: 'paracetamol', st: 500, pk: [2], dd: [3, 4], max: 4000 }, { nm: 'ibuprofen', st: 200, pk: [2], dd: [3], max: 2400 }, { nm: 'furosemide', st: 40, pk: [2], dd: [1], max: 0 }, { nm: 'metformine', st: 500, pk: [2], dd: [3], max: 3000 }, { nm: 'oxazepam', st: 10, pk: [2], dd: [3], max: 0 }]); /* grote ronde 22-12: altijd 2 per keer, zo blijven er drie echte denkfouten */
    var pk = kies(r, mid.pk); var dd = kies(r, mid.dd); var a = mid.st * pk * dd; if (mid.max && a > mid.max) return null;
    return { tekst: 'Voorschrift: ' + mid.nm + ' ' + dd + ' dd ' + pk + ' tablet' + (pk > 1 ? 'ten' : '') + ' van ' + mid.st + ' mg. Hoeveel mg ' + mid.nm + ' krijgt de patiënt per dag?', eenheid: 'mg', middel: mid.nm,
      routes: [a, dd * pk * mid.st, naar(maal(per(q(mid.st, 'mg'), q(1, 'tablet')), q(pk * dd, 'tablet')), { mg: 1 })],
      fouten: [['DAG', mid.st * pk, 'Dit is de hoeveelheid per keer. Per dag doe je nog × ' + dd + '.'], ['STAP', pk * dd, 'Dit is het aantal tabletten per dag. Reken nog om naar mg: × ' + mid.st + ' mg.'], ['DAG', mid.st * dd, 'Je rekende met één tablet per keer. Het voorschrift is ' + pk + ' tablet' + (pk > 1 ? 'ten' : '') + ' per keer.'], ['OPT', mid.st * (pk + dd), 'Je telde het aantal tabletten en het aantal keer op. Per dag = aantal keer × tabletten per keer × sterkte.']].filter(function (f) { return f[1] !== a; }),
      stappen: ['Per keer: ' + pk + ' × ' + mid.st + ' mg = ' + (pk * mid.st) + ' mg.', 'Per dag: ' + dd + ' × ' + (pk * mid.st) + ' mg = ' + nl(a) + ' mg.'].concat(mid.max ? ['Controle: ' + nl(a) + ' mg is niet meer dan het maximum van ' + nl(mid.max) + ' mg per dag.'] : []) };
  } };

  SJ.VM14 = { domein: 'vast', routes: [2, 3], trede: 2, titel: 'Levothyroxine in microgram', maak: function (r) {
    var c = kies(r, [[50, 25, 100], [75, 25, 150], [100, 25, 200]]); /* grote ronde 22-12: alleen combinaties waarin het gekozen doosje ook het logische doosje is */ var st = c[0]; var ander = c[1]; var mc = c[2]; var aantal = mc / st;
    var f = [['F10', aantal * 10, 'Je antwoord is 10 keer te groot. Kijk waar de komma staat: ' + mc + ' : ' + st + ' = ' + aantal + '.'], ['ETK', mc / ander, 'Je rekende met tabletten van ' + ander + ' microgram. Lees het etiket: je pakte het doosje van ' + st + ' microgram.'], ['OMG', rond(st / mc, 2), 'Je deelde de sterkte door het voorschrift. Het moet andersom: voorschrift gedeeld door sterkte.']];
    return { tekst: 'Voorschrift: levothyroxine ' + mc + ' microgram 1 dd, nuchter. In de kast liggen doosjes met tabletten van ' + Math.min(st, ander) + ' en van ' + Math.max(st, ander) + ' microgram. Je pakt het doosje van ' + st + ' microgram. Hoeveel tabletten geef je?', eenheid: 'tabletten', middel: 'levothyroxine',
      beeld: { soort: 'doos', naam: 'levothyroxine', vorm: 'tabletten', sterkte: st + ' microgram per tablet' },
      routes: [mc / st, aantal, naar(per(q(mc, 'microgram'), per(q(st, 'microgram'), q(1, 'tablet'))), { tablet: 1 })],
      fouten: f.filter(function (x, i) { return x[1] !== aantal && f.findIndex(function (y) { return y[1] === x[1]; }) === i; }),
      stappen: [mc + ' microgram : ' + st + ' microgram = ' + metEenheid(aantal, 'tabletten') + '.'] };
  } };

  SJ.VL18 = { domein: 'vloeibaar', routes: [1, 2, 3], trede: 2, titel: 'Hoe lang doe je met een fles drank', maak: function (r) {
    var mid = kies(r, [{ nm: 'amoxicilline-suspensie', fles: [100], ml: [5, 10], dd: [3] }, { nm: 'lactulosedrank', fles: [300, 500], ml: [10, 15], dd: [2, 3] }]);
    var fles = kies(r, mid.fles); var ml = kies(r, mid.ml); var dd = kies(r, mid.dd); var exact = fles / (ml * dd); var a = Math.floor(exact); if (a < 2 || a > 50) return null;
    var f = [['DAG', Math.floor(fles / ml), 'Je deelde door de ml per keer. Per dag gaat er ' + dd + ' × ' + ml + ' = ' + (ml * dd) + ' ml uit de fles.'], ['STAP', ml * dd, 'Dit is het aantal ml per dag. Deel de fles nog door dit getal.'], ['BEW', fles - ml * dd, 'Je trok één dag af van de fles. Deel de fles door het aantal ml per dag.'], ['STAP', fles / dd, 'Je deelde alleen door het aantal keer per dag. Deel ook door de ' + ml + ' ml per keer.'], ['OMG', fles / ml * dd, 'Je vermenigvuldigde met ' + dd + ' in plaats van te delen. Per dag gaat er meer uit de fles, dus je doet er korter mee.']];
    if (exact % 1) f.unshift(['AFR', Math.ceil(exact), 'Je rondde naar boven af. Op dag ' + Math.ceil(exact) + ' is er niet meer genoeg voor de hele dag.']);
    return { tekst: 'Een fles ' + mid.nm + ' bevat ' + fles + ' ml. Voorschrift: ' + dd + ' dd ' + ml + ' ml. Voor hoeveel hele dagen is de fles genoeg?', eenheid: 'dagen', middel: mid.nm.split('-')[0].replace('drank', ''),
      routes: [a, Math.floor(fles / ml / dd), Math.floor(naar(per(q(fles, 'ml'), q(ml * dd, 'ml')), {}) + 1e-9)],
      fouten: f.filter(function (x, i) { return x[1] !== a && x[1] > 0 && f.findIndex(function (y) { return y[1] === x[1]; }) === i; }),
      stappen: ['Per dag: ' + dd + ' × ' + ml + ' ml = ' + (ml * dd) + ' ml.', fles + ' ml : ' + (ml * dd) + ' ml = ' + nl(rond(exact, 2)) + (exact % 1 ? ', dus ' + a + ' hele dagen.' : ' dagen.')] };
  } };

  SJ.GA08 = { domein: 'gassen', routes: [1, 2, 3], trede: 2, titel: 'Hoeveel bar per uur', maak: function (r) {
    var vc = kies(r, [2, 5, 10]); var lmin = kies(r, [0.5, 1, 2, 3, 4]); var a = lmin * 60 / vc; if (a % 1) return null;
    return { tekst: 'Een patiënt krijgt ' + nl(lmin) + ' liter zuurstof per minuut uit een cilinder van ' + vc + ' liter. Hoeveel bar zakt de meter per uur? De restdruk speelt hier geen rol.', eenheid: 'bar',
      routes: [a, lmin * 60 / vc, naar(per(maal(per(q(lmin, 'l'), q(1, 'min')), q(1, 'uur')), q(vc, 'l')), {})],
      fouten: [['STAP', lmin * 60, 'Dit is het aantal liter per uur. Deel nog door de inhoud van de cilinder (' + vc + ' liter): 1 bar is ' + vc + ' liter.'], ['T60', lmin * 100 / vc, 'Je rekende met 100 minuten per uur. Een uur heeft 60 minuten.'], ['STAP', rond(lmin / vc, 2), 'Dit is het aantal bar per minuut. Vermenigvuldig nog met 60 voor een uur.'], ['OMG', lmin * 60 * vc, 'Je vermenigvuldigde met de inhoud van de cilinder. Liters gedeeld door de inhoud geeft het aantal bar.']].filter(function (f) { return f[1] !== a; }),
      stappen: ['Per uur: ' + nl(lmin) + ' × 60 = ' + nl(lmin * 60) + ' liter.', 'Bij een cilinder van ' + vc + ' liter is 1 bar ' + vc + ' liter.', nl(lmin * 60) + ' : ' + vc + ' = ' + nl(a) + ' bar per uur.'] };
  } };

  SJ.TR08 = { domein: 'transfusie', routes: [2, 3], trede: 2, titel: 'Hoeveel is er al ingelopen', maak: function (r) {
    var stand = kies(r, [80, 90, 100, 120, 125, 150]); var min = kies(r, [20, 30, 40, 45, 50, 75, 90]); var a = stand * min / 60; if (a % 1) return null;
    return { tekst: 'Een zak erytrocytenconcentraat loopt via een pomp op ' + stand + ' ml per uur. De transfusie loopt nu ' + min + ' minuten. Hoeveel ml is er al ingelopen?', eenheid: 'ml',
      routes: [a, min / 60 * stand, naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(min, 'min')), { ml: 1 })],
      fouten: [['T60', stand * min / 100, 'Je rekende met 100 minuten per uur. Een uur heeft 60 minuten.'], ['STAP', stand, 'Dit is de stand per uur. De transfusie loopt pas ' + min + ' minuten.'], ['T60', rond(stand / min, 1), 'Je deelde de stand door het aantal minuten. Reken: stand × minuten : 60.']].filter(function (f) { return f[1] !== a; }),
      stappen: [min + ' minuten = ' + nl(min / 60) + ' uur.', stand + ' × ' + nl(min / 60) + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.IN12 = { domein: 'infusie', routes: [2, 3], trede: 2, titel: 'Hoeveel zit er nog in de zak', maak: function (r) {
    var zak = kies(r, [500, 1000]); var stand = kies(r, [50, 75, 80, 100, 125]); var uur = kies(r, [2, 3, 4, 5, 6]); var inn = stand * uur; var a = zak - inn; if (a <= 0 || inn === a || zak - stand === a || zak - stand === inn) return null;
    return { tekst: 'Een zak NaCl 0,9% van ' + zak + ' ml loopt via een infuuspomp op ' + stand + ' ml per uur. Het infuus loopt nu ' + uur + ' uur. Hoeveel ml zit er nog in de zak?', eenheid: 'ml', max: zak,
      routes: [a, zak - stand * uur, naar(q(zak, 'ml'), { ml: 1 }) - naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(uur, 'uur')), { ml: 1 })],
      fouten: [['STAP', inn, 'Dit is wat er al is ingelopen. De vraag is wat er nog in de zak zit: ' + zak + ' − ' + inn + '.'], ['STAP', zak - stand, 'Je trok maar één uur af. Het infuus liep ' + uur + ' uur: ' + stand + ' × ' + uur + ' = ' + inn + ' ml.']].filter(function (f) { return f[1] > 0 && f[1] !== a; }),
      stappen: ['Ingelopen: ' + stand + ' × ' + uur + ' = ' + inn + ' ml.', 'Nog in de zak: ' + zak + ' − ' + inn + ' = ' + nl(a) + ' ml.'] };
  } };

  /* Uitbreiding 21-12 middag 2: meer variatie in vaste en vloeibare medicatie. */
  SJ.VL19 = { domein: 'vloeibaar', routes: [1, 2, 3], trede: 2, titel: 'Milliliter drank per dag', maak: function (r) {
    var mid = MIDDELEN[kies(r, ['M03', 'M13'])]; var mlk = kies(r, mid.per_ml === 24 ? [5, 10, 15, 20] : [2.5, 5, 7.5, 10]); var dd = kies(r, mid.per_ml === 24 ? [3, 4] : [3]);
    var mgk = mlk * mid.per_ml; var a = mlk * dd; if (mid.per_ml === 24 && mgk * dd > 4000) return null;
    return { tekst: 'Voorschrift: ' + mid.naam + ' ' + dd + ' dd ' + nl(mgk) + ' mg. Op de fles staat: ' + mid.per_ml + ' mg/ml. Hoeveel ml krijgt de patiënt per dag?', eenheid: 'ml', middel: mid.naam,
      beeld: { soort: 'fles', naam: mid.naam, vorm: mid.vorm, sterkte: mid.per_ml + ' mg/ml', extra: mid.vorm === 'suspensie' ? 'schudden voor gebruik' : '' },
      routes: [a, mgk * dd / mid.per_ml, naar(per(maal(q(mgk, 'mg'), { w: dd, e: {} }), per(q(mid.per_ml, 'mg'), q(1, 'ml'))), { ml: 1 })],
      fouten: [['DAG', mlk, 'Dit is de hoeveelheid per keer. Per dag doe je nog × ' + dd + '.'], ['STAP', mgk * dd, 'Dit is het aantal mg per dag. Reken nog om naar ml: deel door ' + mid.per_ml + ' mg/ml.'], ['OMG', rond(mid.per_ml * dd / mgk, 2), 'Je deelde de sterkte door het voorschrift. Het moet andersom: mg gedeeld door mg per ml.']].filter(function (f) { return f[1] !== a; }),
      stappen: ['Per keer: ' + nl(mgk) + ' mg : ' + mid.per_ml + ' mg/ml = ' + nl(mlk) + ' ml.', 'Per dag: ' + dd + ' × ' + nl(mlk) + ' ml = ' + nl(a) + ' ml.'] };
  } };

  SJ.VL13 = { domein: 'vloeibaar', routes: [1, 2, 3], trede: 2, titel: 'Insulinepen: vaste dosis plus correctie', maak: function (r) {
    var vast = kies(r, [6, 8, 10, 12, 14]); var gl = kies(r, [9, 11, 13, 15, 17]);
    var extra = gl < 10 ? 0 : gl < 12 ? 2 : gl < 15 ? 4 : 6; var a = vast + extra;
    return { tekst: 'Vóór het eten krijgt een patiënt ' + vast + ' E kortwerkende insuline met de pen. Volgens het correctieschema komt er extra bij: glucose 10 tot 12 mmol/l: 2 E; 12 tot 15 mmol/l: 4 E; 15 mmol/l of hoger: 6 E. De glucose is nu ' + gl + ' mmol/l. Hoeveel eenheden draai je in op de pen?', eenheid: 'E', middel: 'insuline (kortwerkend)',
      routes: [a, vast + (gl >= 15 ? 6 : gl >= 12 ? 4 : gl >= 10 ? 2 : 0), naar(maal(q(1, 'IE'), { w: vast + extra, e: {} }), { IE: 1 })],
      fouten: [['STAP', vast, 'Je vergat de correctie. Kijk in het schema hoeveel E er bij een glucose van ' + gl + ' mmol/l bij komt.'], ['STAP', extra || vast + 2, extra ? 'Je gaf alleen de correctie. Tel de vaste dosis van ' + vast + ' E er nog bij.' : 'Bij ' + gl + ' mmol/l komt er volgens het schema niets bij. Het blijft ' + vast + ' E.'], ['TEK', vast + [0, 2, 4, 6, 6][[0, 2, 4, 6].indexOf(extra) + 1], 'Je las het schema een regel te hoog. ' + gl + ' mmol/l hoort bij ' + (extra ? extra + ' E extra' : 'geen extra insuline') + '.'], ['TEK', vast + [0, 0, 2, 4][[0, 2, 4, 6].indexOf(extra)], 'Je las het schema een regel te laag. ' + gl + ' mmol/l hoort bij ' + (extra ? extra + ' E extra' : 'geen extra insuline') + '.'], ['DAG', a * 2, 'Je verdubbelde de dosis. Je geeft ' + a + ' E voor deze maaltijd.'], ['TEK', Math.max(vast - (extra || 2), 1), extra ? 'Je trok de correctie af. Bij een hoge glucose komt er insuline bij.' : 'Je trok 2 E af. Onder 10 mmol/l komt er volgens dit schema niets bij en gaat er niets af.']],
      stappen: ['Glucose ' + gl + ' mmol/l: volgens het schema ' + (extra ? extra + ' E extra' : 'geen extra insuline') + '.', vast + ' + ' + extra + ' = ' + a + ' E.', 'Met een pen draai je eenheden in, je rekent niet in ml.'] };
  } };

  SJ.VL14 = { domein: 'vloeibaar', routes: [1, 2, 3], trede: 3, titel: 'Insulinepen: voor hoeveel dagen', maak: function (r) {
    var inh = 300; var perDag = kies(r, [16, 20, 24, 28, 32, 36]); var prime = 2; var keer = kies(r, [1, 2]);
    var gebruik = perDag + prime * keer; var a = Math.floor(inh / gebruik); if (inh / gebruik === a) return null;
    return { tekst: 'Een insulinepen bevat 3 ml met 100 E per ml. De patiënt spuit ' + (keer === 1 ? '1 keer per dag ' + perDag + ' E' : perDag + ' E per dag, verdeeld over 2 keer') + '. Vóór elke injectie draai je 2 E weg om de naald te vullen (de airshot of veiligheidstest). Voor hoeveel hele dagen is de pen genoeg? Rond af naar beneden.', eenheid: 'dagen', middel: 'insuline (kortwerkend)',
      routes: [a, Math.floor(300 / (perDag + 2 * keer)), Math.floor(naar(per(q(3 * 100, 'IE'), per(q(gebruik, 'IE'), q(24, 'uur'))), { uur: 1 }) / 24 + 1e-9)],
      fouten: [['STAP', Math.floor(inh / perDag), 'Je vergat de 2 E per injectie die je wegdraait. Per dag gebruik je ' + perDag + ' + ' + (prime * keer) + ' = ' + gebruik + ' E.'], ['AFR', a + 1, 'Je rondde naar boven af. Op de laatste dag is er niet genoeg meer: rond af naar beneden.'], ['EEN', Math.floor(100 / gebruik), 'Je rekende met 100 E in de pen. In de pen zit 3 ml × 100 E = 300 E.'], ['STAP', Math.floor(inh / (perDag + prime)), 'Je telde de 2 E maar één keer per dag. Je spuit ' + keer + ' keer per dag.']],
      stappen: ['In de pen: 3 × 100 = 300 E.', 'Per dag: ' + perDag + ' + ' + keer + ' × 2 = ' + gebruik + ' E.', '300 : ' + gebruik + ' = ' + nl(rond(inh / gebruik, 2)) + ', dus ' + a + ' hele dagen.'] };
  } };

  SJ.VB09 = { domein: 'vocht', routes: [1, 2, 3], trede: 3, titel: 'Vochtbalans met sondevoeding', maak: function (r) {
    var stand = kies(r, [50, 60, 75, 80, 100]); var uur = kies(r, [16, 20]); var spoel = kies(r, [150, 200, 250]); var drink = kies(r, [300, 400, 500]);
    var urine = kies(r, [1200, 1400, 1600, 1800]); var sonde = stand * uur; var inn = sonde + spoel + drink; var a = inn - urine; if (a === 0) return null;
    return { tekst: 'Een patiënt krijgt sondevoeding via een pomp op ' + stand + ' ml per uur, ' + uur + ' uur per dag. Voor en na de voeding spoel je de sonde met in totaal ' + spoel + ' ml water. De patiënt drinkt ook nog ' + drink + ' ml. Er komt ' + nl(urine) + ' ml urine uit. Wat is de vochtbalans in ml? Tel het hele volume sondevoeding als vocht en reken alleen met wat gemeten is. Gebruik een min-teken als de balans negatief is.', eenheid: 'ml', max: 2500, min: -2500,
      routes: [a, stand * uur + spoel + drink - urine, naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(uur, 'uur')), { ml: 1 }) + spoel + drink - urine],
      fouten: [['VOL', spoel + drink - urine, 'Je vergat de sondevoeding mee te tellen. ' + stand + ' ml × ' + uur + ' uur = ' + nl(sonde) + ' ml.'], ['VOL', sonde + drink - urine, 'Je vergat het spoelwater. Dat is ook vocht dat erin gaat.'], ['T60', stand * 24 + spoel + drink - urine, 'Je rekende met 24 uur sondevoeding. De pomp loopt ' + uur + ' uur.'], ['TEK', -a, 'Je rekende uit min in. Balans = in − uit.']],
      stappen: ['Sondevoeding: ' + stand + ' × ' + uur + ' = ' + nl(sonde) + ' ml.', 'In: ' + nl(sonde) + ' + ' + spoel + ' + ' + drink + ' = ' + nl(inn) + ' ml.', 'Balans: ' + nl(inn) + ' − ' + nl(urine) + ' = ' + nl(a) + ' ml.'] };
  } };

  /* Hbo-v (panel ronde 12): vochtbalans over 24 uur met meerdere stappen. */
  SJ.VB11 = { domein: 'vocht', routes: [3], trede: 3, titel: 'Vochtbalans over 24 uur', maak: function (r) {
    var stand = kies(r, [60, 75, 80, 90]); var uur = kies(r, [16, 20]); var inf = kies(r, [20, 40, 50]); var drink = kies(r, [250, 400, 600]);
    var urine = kies(r, [1600, 1900, 2200, 2500]); var drain = kies(r, [150, 250, 350]);
    var sonde = stand * uur; var infuus = inf * 24; var inn = sonde + infuus + drink; var uit = urine + drain; var a = inn - uit; if (a === 0) return null;
    return { tekst: 'Vochtbalans van het afgelopen etmaal (24 uur). Een patiënt krijgt sondevoeding via een pomp op ' + stand + ' ml per uur, ' + uur + ' uur per etmaal. Het infuus loopt het hele etmaal op ' + inf + ' ml per uur. De patiënt drinkt ' + drink + ' ml. Uit: ' + nl(urine) + ' ml urine en ' + drain + ' ml uit de wonddrain. Tel het hele volume sondevoeding als vocht en reken alleen met wat gemeten is. Wat is de vochtbalans in ml? Gebruik een min-teken als de balans negatief is.', eenheid: 'ml', max: 2500, min: -2500,
      routes: [a, stand * uur + inf * 24 + drink - urine - drain, naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(uur, 'uur')), { ml: 1 }) + naar(maal(per(q(inf, 'ml'), q(1, 'uur')), q(24, 'uur')), { ml: 1 }) + drink - uit],
      fouten: [['VOL', a + drain, 'Je vergat de wonddrain. Alles wat eruit komt telt mee: urine én drain.'], ['VOL', a - infuus, 'Je vergat het infuus. ' + inf + ' ml per uur × 24 uur = ' + nl(infuus) + ' ml.'], ['T60', stand * 24 + infuus + drink - uit, 'Je rekende met 24 uur sondevoeding. De pomp loopt ' + uur + ' uur.'], ['STAP', inf + stand + drink - uit, 'Je telde de standen per uur op in plaats van de hoeveelheden. Reken eerst ml per uur × aantal uren.'], ['TEK', -a, 'Je rekende uit min in. Balans = in − uit.']],
      stappen: ['Sondevoeding: ' + stand + ' × ' + uur + ' = ' + nl(sonde) + ' ml.', 'Infuus: ' + inf + ' × 24 = ' + nl(infuus) + ' ml.', 'In: ' + nl(sonde) + ' + ' + nl(infuus) + ' + ' + drink + ' = ' + nl(inn) + ' ml.', 'Uit: ' + nl(urine) + ' + ' + drain + ' = ' + nl(uit) + ' ml.', 'Balans: ' + nl(inn) + ' − ' + nl(uit) + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.VB10 = { domein: 'vocht', routes: [1, 2, 3], trede: 2, titel: 'Sondevoeding: hoe lang loopt de fles', maak: function (r) {
    var fles = kies(r, [500, 750, 1000, 1250, 1500]); var stand = kies(r, [50, 60, 75, 80, 90, 100, 120, 125, 150]); var a = fles / stand; if (a * 4 !== Math.round(a * 4) || a > 20) return null;
    return { tekst: 'Een fles sondevoeding van ' + nl(fles) + ' ml loopt via een voedingspomp op ' + stand + ' ml per uur. Na hoeveel uur is de fles leeg?', eenheid: 'uur',
      routes: [a, fles / stand, naar(per(q(fles, 'ml'), per(q(stand, 'ml'), q(1, 'uur'))), { uur: 1 })],
      fouten: [['OMG', rond(stand / fles * 10, 2) === a ? a + 1 : rond(stand / fles * 10, 2), 'Je deelde de pompstand door de fles. Looptijd = volume : pompstand.'], ['T60', rond(a * 60 / 100, 2), 'Je rekende het aantal minuten om met 100 minuten in een uur. Een uur heeft 60 minuten.'], ['STAP', a * 2, 'Je rekende met de helft van de pompstand. De pomp loopt ' + stand + ' ml per uur.'], ['TEL', a + 1, 'Je telde een uur te veel. ' + nl(fles) + ' : ' + stand + ' = ' + nl(a) + '.']],
      stappen: [nl(fles) + ' ml : ' + stand + ' ml per uur = ' + nl(a) + ' uur.'].concat(a % 1 ? [nl(a) + ' uur is ' + Math.floor(a) + ' uur en ' + Math.round(a % 1 * 60) + ' minuten.'] : []) };
  } };

  SJ.CA05 = { domein: 'infusie', routes: [3], trede: 3, titel: 'Casus: pomp stond stil', maak: function (r) {
    var stand = kies(r, [80, 100, 125]); var stil = kies(r, [30, 60]); var T = kies(r, [5, 6]);
    var inl = stand * (T - stil / 60); var a = 1000 - inl; if (a <= 0 || Math.abs(rond(a, 1) - a) > 1e-9) return null;
    return { tekst: 'Om 08:00 uur start een infuus van 1000 ml op de pomp, stand ' + stand + ' ml per uur. Van 11:00 tot ' + klok(11 * 60 + stil) + ' uur staat de pomp stil. Hoeveel ml zit er om ' + klok((8 + T) * 60) + ' uur nog in de zak?', eenheid: 'ml',
      routes: [a, 1000 - stand * T + stand * stil / 60, 1000 - naar(maal(per(q(stand, 'ml'), q(1, 'uur')), q(T * 60 - stil, 'min')), { ml: 1 })],
      fouten: [['STAP', 1000 - stand * T, 'Je vergat dat de pomp ' + stil + ' minuten stil stond. Die tijd loopt er niets in.'], ['STAP', inl, 'Je gaf hoeveel er is ingelopen. De vraag is hoeveel er nog in de zak zit.'], ['T60', rond(1000 - stand * (T - stil / 100), 1), 'Je rekende ' + stil + ' minuten als ' + nl(stil / 100) + ' uur. Het is ' + nl(stil / 60) + ' uur.']],
      stappen: ['Van 08:00 tot ' + klok((8 + T) * 60) + ' uur is ' + T + ' uur, min ' + stil + ' minuten stilstand = ' + nl(T - stil / 60) + ' uur pompen.', 'Ingelopen: ' + nl(T - stil / 60) + ' × ' + stand + ' = ' + nl(inl) + ' ml.', 'Nog in de zak: 1000 − ' + nl(inl) + ' = ' + nl(a) + ' ml.'] };
  } };

  SJ.CA06 = { domein: 'infusie', routes: [2, 3], trede: 2, titel: 'Casus: loopt het infuus op schema', maak: function (r) {
    var ml = kies(r, [500, 1000]); var uur = kies(r, [4, 5, 8]); var h = kies(r, [1, 2, 3]); var achter = kies(r, [25, 50, 75]);
    var plan = ml / uur * h; if (h >= uur || plan !== Math.round(plan)) return null; var echt = plan - achter; if (echt <= 0) return null;
    return { tekst: 'Een infuus van ' + nl(ml) + ' ml moet in ' + uur + ' uur inlopen. Na ' + h + ' uur is er ' + echt + ' ml ingelopen. Hoeveel ml loopt het infuus achter op schema?', eenheid: 'ml',
      routes: [achter, ml * h / uur - echt, naar(maal(per(q(ml, 'ml'), q(uur, 'uur')), q(h, 'uur')), { ml: 1 }) - echt],
      fouten: [['STAP', plan, 'Je rekende uit wat er had moeten inlopen. Trek daar nog af wat er echt is ingelopen.'], ['STAP', ml - echt, 'Je rekende uit wat er nog in de zak zit. De vraag is hoeveel het achterloopt op schema.'], ['STAP', echt, 'Je gaf wat er echt is ingelopen. Vergelijk dat met wat er volgens schema had moeten inlopen.']],
      stappen: ['Per uur volgens schema: ' + nl(ml) + ' : ' + uur + ' = ' + nl(ml / uur) + ' ml.', 'Na ' + h + ' uur: ' + nl(ml / uur) + ' × ' + h + ' = ' + plan + ' ml.', 'Achter: ' + plan + ' − ' + echt + ' = ' + achter + ' ml.'] };
  } };

  SJ.EX01 = { domein: 'basis', routes: [1, 2, 3], trede: 2, titel: 'BMI berekenen', maak: function (r, route) {
    var m = kies(r, [1.6, 1.65, 1.7, 1.75, 1.8]); var kg = 50 + Math.floor(r() * 56); var dec = route === 3 ? 1 : 0;
    var mm = m * m; var bmi = rond(kg / mm, dec); if (bmi < 17 || bmi > 35) return null;
    return { tekst: 'Een patiënt weegt ' + kg + ' kg en is ' + nl(m) + ' meter lang. Wat is de BMI? BMI = gewicht in kg : (lengte in m × lengte in m). Rond af op ' + (dec ? 'één decimaal' : 'een heel getal') + '.', eenheid: '', dec: dec,
      routes: [bmi, rond(kg / m / m, dec), rond(kg * 10000 / Math.round(mm * 10000), dec)],
      fouten: [['STAP', rond(kg / m, dec), 'Je deelde maar één keer door de lengte. BMI = gewicht : (lengte × lengte).'], ['BEW', rond(kg / (2 * m), dec), 'Je rekende lengte × 2 in plaats van lengte × lengte.'], ['OMG', rond(kg * mm, dec), 'Je vermenigvuldigde met lengte × lengte in plaats van erdoor te delen.']],
      stappen: ['Lengte × lengte: ' + nl(m) + ' × ' + nl(m) + ' = ' + nl(rond(mm, 4)) + '.', kg + ' : ' + nl(rond(mm, 4)) + ' = ' + nl(rond(kg / mm, 3)) + '. Rond pas aan het eind af.', 'Afgerond op ' + (dec ? 'één decimaal' : 'een heel getal') + ': ' + metEenheid(bmi, '', dec) + '.'] };
  } };

  SJ.EX02 = { domein: 'basis', routes: [1, 2, 3], trede: 2, titel: 'Gewichtsverlies in procent', maak: function (r) {
    var oud = kies(r, [50, 60, 75, 80, 100]); var pr = kies(r, [4, 5, 10, 20]); var verschil = oud * pr / 100; var nieuw = oud - verschil;
    if (Math.abs(rond(verschil, 1) - verschil) > 1e-9) return null;
    return { tekst: 'Een patiënt woog ' + nl(oud) + ' kg en weegt nu ' + nl(nieuw) + ' kg. Hoeveel procent is de patiënt afgevallen?', eenheid: '%',
      routes: [pr, verschil / oud * 100, (oud - nieuw) * 100 / oud],
      fouten: [['PRC', verschil, 'Je gaf het aantal kg dat de patiënt afviel, niet het procent. Deel het verschil door het oude gewicht en doe × 100.'], ['OMG', verschil / nieuw * 100, 'Je deelde door het nieuwe gewicht. Procent verlies reken je uit tegen het oude gewicht.'], ['PRC', verschil / oud, 'Je vergat × 100. ' + nl(verschil / oud) + ' is een deel van het geheel, nog geen procent.']],
      stappen: ['Afgevallen: ' + nl(oud) + ' − ' + nl(nieuw) + ' = ' + nl(verschil) + ' kg.', nl(verschil) + ' : ' + nl(oud) + ' × 100 = ' + nl(pr) + '%.'] };
  } };

  /* Maak een opgave met vier keuzes; afleiders komen uit de denkfouten (laag 4). */
  function maak(id, route, r) {
    r = r || Math.random;
    var sj = SJ[id];
    for (var poging = 0; poging < 200; poging++) {
      var o = sj.maak(r, route);
      if (!o) continue;
      var juist = o.routes[0];
      var opties = [{ w: juist, goed: true }];
      /* Geen absurde afleiders: buiten het domein basis (waar de factor-1000-fout juist de les is)
       * ligt een afleider hoogstens 60 keer (de uur-minuutfout) van het goede antwoord en binnen wat in de zorg kan. */
      var plausibel = function (w, eigen) {
        if (!(sj.domein === 'basis' && eigen) && juist > 0 && w > 0 && Math.max(w / juist, juist / w) > 60) return false;
        if (o.max != null && w > o.max) return false;
        if (o.min != null && w < o.min) return false;
        if (o.geheel && w % 1) return false;
        var e = o.eenheid || '';
        if ((e === 'tabletten' || e === 'tabletten per dag') && w > 20) return false;
        if ((e === 'tabletten' || e === 'tabletten per dag') && Math.abs(w * 2 - Math.round(w * 2)) > 1e-9) return false; /* geen 0,33 tablet */
        if (e === 'druppels per minuut' && w > 150) return false;
        if (/druppel/.test(e) && Math.abs(w - Math.round(w)) > 1e-9) return false; /* alleen hele druppels (checkronde 16) */
        if (e === 'ml per uur' && w > 1000) return false;
        if (e === '%' && w > 100) return false;
        if ((e === 'E' || e === 'dagen') && (w % 1 || w > (e === 'E' ? 60 : 120))) return false; /* hele eenheden en dagen */
        if (e === 'uur' && w > 48) return false;
        if (e === 'bar' && w > 300) return false; /* een cilinder gaat niet boven 300 bar (panel 24) */
        return true;
      };
      var komma = function (w) { return juist > 0 && w > 0 && (Math.abs(w / juist / 10 - 1) < 0.02 || Math.abs(juist / w / 10 - 1) < 0.02); };
      o.fouten.forEach(function (f) {
        var w = o.dec ? rond(f[1], o.dec) : toonbaar(f[1]); /* met vaste decimalen: vergelijk zoals het op het scherm staat */
        if (!(w > -1e7) || w === 0 && juist !== 0 || !plausibel(w, true)) return;
        if (o.eenheid === 'tijd' && (w < 0 || w >= 24 * 60)) return;
        if (opties.some(function (x) { return gelijk(x.w, w); })) return;
        /* Keuring 16 (22-12): buiten het domein basis hoogstens één keuze die precies 10 keer te groot of te klein is,
         * welk label die ook heeft. Anders is het goede antwoord het midden van een 1-10-100-reeks en te raden. */
        if (sj.domein !== 'basis' && komma(w) && opties.some(function (x) { return komma(x.w); })) return;
        opties.push({ w: w, fout: f[0], uitleg: f[2] || null });
      });
      /* Reserve-afleiders met een echte denkfout: de komma staat een plek verkeerd. */
      [[juist * 10, 'Je antwoord is 10 keer te groot: de komma staat een plek te ver naar rechts. Schat eerst hoe groot het antwoord ongeveer moet zijn.'],
       [juist / 10, 'Je antwoord is 10 keer te klein: de komma staat een plek te ver naar links. Schat eerst hoe groot het antwoord ongeveer moet zijn.']].forEach(function (f) {
        if (o.eenheid === 'tijd' || o.eenheid === 'dagen' || o.eenheid === 'E' || o.geheel) return; /* ook bij genoeg denkfouten: reserve voor de kant die tekortkomt; niet bij tellingen */
        if (opties.some(function (x) { return komma(x.w); })) return; /* hoogstens één kommafout per opgave (grote ronde 22-12, keuring 16) */
        var w3 = o.dec ? rond(f[0], o.dec) : toonbaar(f[0]);
        if (/^tabletten/.test(o.eenheid || '') && w3 > 10) return; /* 20 tabletten als kommafout is niet geloofwaardig (panel 19) */
        if (w3 <= 0 || !plausibel(w3) || opties.some(function (x) { return gelijk(x.w, w3); })) return;
        opties.push({ w: w3, fout: 'F10', uitleg: f[1] });
      });
      /* Panel 23 (22-12): liever andere getallen dan een opvulkeuze zonder echte denkfout. Opvullen alleen als laatste redmiddel. */
      if (opties.length < 4 && poging < 150) continue;
      if (opties.length < 4) {
        var extra = [juist * 2, juist / 2, juist + 1];
        for (var i = 0; i < extra.length && opties.length < 4; i++) {
          var w2 = rond(extra[i], 2);
          if (w2 > 0 && plausibel(w2) && !opties.some(function (x) { return gelijk(x.w, w2); })) opties.push({ w: w2, fout: 'REK', vul: true, uitleg: w2 > juist ? 'Je antwoord is te groot. Reken de stappen in de uitwerking na.' : 'Je antwoord is te klein. Reken de stappen in de uitwerking na.' });
        }
      }
      if (opties.length < 4) continue;
      /* Kies 3 afleiders zo dat het goede antwoord niet steeds in het midden ligt: neem een
       * willekeurige plek (kleinste t/m grootste) die kan, en vul met de eerste denkfouten aan
       * die kant. Zo levert "kies het op één na grootste" geen voordeel op. */
      var alle = opties.slice(1).filter(function (x) { return !x.vul; }); /* voor open invoer: herken ook denkfouten die niet als keuze staan */
      var onder = opties.slice(1).filter(function (x) { return x.w < juist; }), boven = opties.slice(1).filter(function (x) { return x.w > juist; });
      var lo = Math.max(0, 3 - boven.length), hi = Math.min(3, onder.length);
      var plek = lo + Math.floor(r() * (hi - lo + 1));
      opties = [opties[0]].concat(onder.slice(0, plek), boven.slice(0, 3 - plek));
      if (o.middel && /^(heparine|morfine|kaliumchloride|insuline|dopamine)/.test(o.middel)) o.stappen = o.stappen.concat('Dit is een hoogrisicomiddel. Op de afdeling laat je de berekening altijd dubbel controleren door een collega.');
      for (var j = opties.length - 1; j > 0; j--) { var k = Math.floor(r() * (j + 1)); var t = opties[j]; opties[j] = opties[k]; opties[k] = t; }
      return { id: id, domein: sj.domein, titel: sj.titel, trede: sj.trede, tekst: o.tekst, eenheid: o.eenheid, middel: o.middel || null,
        juist: juist, routes: o.routes, dec: o.dec || 0, beeld: o.beeld || null, denkfouten: alle.map(function (x) { return { w: x.w, fout: x.fout, uitleg: x.uitleg }; }), opties: opties.map(function (x) { return { tekst: metEenheid(x.w, o.eenheid, o.dec), w: x.w, goed: !!x.goed, fout: x.fout || null, uitleg: x.uitleg || null, vul: !!x.vul }; }),
        stappen: o.stappen };
    }
    return null;
  }

  /* Getal met eenheid in goed Nederlands: 1 druppel, ½ tablet, 1½ tablet. */
  function metEenheid(w, eenheid, dec) {
    if (/^tabletten/.test(eenheid)) { /* ook 'tabletten per dag': 1 tablet per dag */
      var rest = eenheid.slice('tabletten'.length);
      if (w === 0.5) return '½ tablet' + rest;
      if (w === 1) return '1 tablet' + rest;
      if (w % 1 === 0.5 && w < 10) return Math.floor(w) + '½ tablet' + rest;
      return nl(w) + ' tabletten' + rest;
    }
    if (eenheid === 'tijd') return klok(w) + ' uur';
    if (eenheid === 'dagen' && w === 1) return '1 dag'; /* panel 17 */
    var getal = dec ? w.toFixed(dec).replace('.', ',') : nl(w); /* 31,0 of 0,20 als de vraag om decimalen vraagt */
    if (!eenheid) return getal;
    if (eenheid === '%') return getal + '%';
    if (/^druppels/.test(eenheid) && w === 1) return '1 ' + eenheid.replace('druppels', 'druppel');
    return getal + ' ' + eenheid;
  }

  /* Open invoer: lees een getal zoals een student het typt (komma of punt, spaties, eenheid erachter, of een tijd als 14:30). */
  function leesGetal(s, eenheid) {
    s = String(s || '').trim().toLowerCase();
    s = s.replace(/^[\u2212\u2013]/, '-');
    if (eenheid === 'tijd') { var m = /^(\d{1,2})[:.](\d{2})/.exec(s); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; }
    /* Keuring 28-12: breuken als 1/2 en 1 1/2 en het woord anderhalf. */
    s = s.replace(/^anderhal(f|ve)\b/, '1,5');
    var br = /^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)(?![\d,.])/.exec(s);
    if (br && +br[3] === 0) return null;
    if (br) s = String((br[1] ? +br[1] : 0) + br[2] / br[3]).replace('.', ',') + s.slice(br[0].length);
    s = s.replace(/\s/g, '').replace(/^½/, '0,5').replace(/½/, ',5').replace(/^een ?halve/, '0,5').replace(/[a-zµ%/].*$/, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
    s = s.replace('−', '-').replace(',', '.');
    if (!/^-?\d*\.?\d+$/.test(s)) return null;
    return parseFloat(s);
  }
  function sjablonenVoor(route, domein) {
    return Object.keys(SJ).filter(function (id) { return SJ[id].routes.indexOf(route) >= 0 && (!domein || SJ[id].domein === domein); });
  }

  /* Gespreide herhaling per domein (grote ronde 22-12), los van de pagina zodat tools/medisch-herhaaltest.js het kan testen.
   * Fout = morgen opnieuw. Goed en op niveau = steeds later terug: na 1, 3, 7 en daarna 14 dagen.
   * De stap gaat alleen verder als het domein aan de beurt was (keuring 16), anders spring je met dagelijks oefenen te snel naar 14 dagen.
   * Verspreid oefenen werkt beter dan veel tegelijk (Cepeda e.a. 2006; Dunlosky e.a. 2013). */
  var STAPPEN = [1, 3, 7, 14];
  function dagNa(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function planHerhaal(e, goed, opNiveau, nu) {
    var v = dagNa(nu, 0);
    if (!goed) { e.stap = 0; e.op = dagNa(nu, 1); }
    else if (opNiveau) { if (!e.op || e.op <= v) { var s = e.stap || 0; e.op = dagNa(nu, STAPPEN[Math.min(s, STAPPEN.length - 1)]); e.stap = s + 1; } }
    else if (!e.op || e.op <= v) e.op = dagNa(nu, 1);
    e.dag = v;
    return e;
  }

  var MR = { MIDDELEN: MIDDELEN, planHerhaal: planHerhaal, dagNa: dagNa, STAPPEN: STAPPEN, DOMEINEN: DOMEINEN, ROUTES: ROUTES, FOUTEN: FOUTEN, SJ: SJ, maak: maak, sjablonenVoor: sjablonenVoor, leesGetal: leesGetal, nl: nl, metEenheid: metEenheid, gelijk: gelijk };
  if (typeof module !== 'undefined' && module.exports) module.exports = MR; else wereld.MR = MR;
})(this);
