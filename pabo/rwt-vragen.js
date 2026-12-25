/* ===== Pabo op Niveau: vragengenerator Reken- en wiskundetoets (RWT) =====
   Eén generator per eindterm uit de handreiking RWT (Cito, versie 3.1): 0.1 t/m D.5.
   Elke aanroep maakt een nieuwe opgave met nieuwe getallen, een hint en uitleg in stappen.
   g(hr): hr = true geeft een opgave die uit het hoofd kan (deel 1 van de toets, geen rekenmachine).
   Soorten antwoord: getal, mc (meerkeuze), tijd (uu:mm), punt ((x, y)), breuk (a/b), volgorde.
   Dit zijn eigen opgaven van Op Niveau, geen Cito-opgaven. */
(function (W) {
  'use strict';
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const kies = a => a[Math.floor(Math.random() * a.length)];
  const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rond = (x, d = 6) => { const f = Math.pow(10, d); return Math.round((x + Number.EPSILON) * f) / f; };
  const ggd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  // Nederlandse notatie: komma voor decimalen, punt voor duizendtallen vanaf 10.000
  function nl(x, d) {
    let s = d == null ? String(rond(x, 6)) : rond(x, d).toFixed(d);
    if (/e/.test(s)) s = Number(x).toFixed(0);
    let [h, k] = s.split('.');
    const neg = h[0] === '-'; if (neg) h = h.slice(1);
    if (h.length > 4) h = h.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? '−' : '') + h + (k ? ',' + k : '');
  }
  const euro = x => '€ ' + nl(x, 2);
  const br = (t, n) => `<span class="br"><i>${t}</i><i>${n}</i></span>`;
  const mc = (goed, fout) => schud([goed, ...fout.filter((f, i, a) => f !== goed && a.indexOf(f) === i)].slice(0, 4));
  function tabel(kop, rijen) {
    return `<div class="p-tabelwrap" tabindex="0" role="region" aria-label="Tabel"><table class="p-tabel"><thead><tr>${kop.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${rijen.map(rij => `<tr>${rij.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function staaf(titel, labels, waarden, eenheid) {
    const max = Math.max(...waarden), stap = max > 50 ? (max > 200 ? 50 : 10) : (max > 20 ? 5 : 2), top = Math.ceil(max / stap) * stap;
    const B = 320, H = 180, x0 = 40, y0 = 150, bw = (B - x0 - 10) / labels.length;
    let s = `<svg class="p-grafiek" viewBox="0 0 ${B} ${H + 10}" role="img" aria-label="${titel}. ${labels.map((l, i) => l + ': ' + nl(waarden[i])).join(', ')} (${eenheid}).">`;
    for (let v = 0; v <= top; v += stap) { const y = y0 - v / top * 130; s += `<line x1="${x0}" x2="${B - 5}" y1="${y}" y2="${y}" class="lijn"/><text x="${x0 - 5}" y="${y + 4}" text-anchor="end">${nl(v)}</text>`; }
    labels.forEach((l, i) => { const h = waarden[i] / top * 130; s += `<rect x="${x0 + i * bw + bw * .18}" y="${y0 - h}" width="${bw * .64}" height="${h}" class="staaf"/><text x="${x0 + i * bw + bw / 2}" y="${y0 + 16}" text-anchor="middle">${l}</text>`; });
    return s + `<text x="${x0}" y="${H + 6}" class="as">${eenheid}</text></svg>`;
  }

  const G = {};
  const D = (id, naam, domein, hr, rm, f) => { G[id] = { id, naam, domein, hr, rm, f }; };

  // ---------- 0. Algemene kennis ----------
  D('0.1', 'Meetinstrumenten aflezen', 'A', true, false, () => {
    const t = r(0, 1);
    if (t === 0) {
      const stap = kies([20, 25, 50]), basis = kies([100, 200, 300]), n = r(2, 3), a = basis + n * stap;
      return { v: `Op een maatbeker staat om de ${stap} ml een streepje. Het water staat ${n} streepjes boven de ${basis} ml. Hoeveel ml water zit erin?`, soort: 'getal', a, eenheid: 'ml',
        hint: 'Begin bij het getal dat je kent en tel per streepje verder.', aanpak: 'De waarde van één streepje is gegeven. Tel vanaf het bekende getal het aantal streepjes verder.',
        uitleg: [`${n} streepjes × ${stap} ml = ${n * stap} ml.`, `${basis} ml + ${n * stap} ml = ${a} ml.`] };
    }
    const stap = kies([0.5, 2]), n = r(3, 5), a = -n * stap;
    return { v: `Op een thermometer staat om de ${nl(stap)} °C een streepje. De vloeistof staat ${n} streepjes onder de 0. Welke temperatuur is het?`, soort: 'getal', a, eenheid: '°C',
      hint: 'Onder de 0 is het een negatief getal.', aanpak: 'De waarde van één streepje is gegeven. Tel vanaf 0 het aantal streepjes naar beneden.',
      uitleg: [`${n} × ${nl(stap)} = ${nl(n * stap)}.`, `Onder de 0, dus ${nl(a)} °C.`] };
  });
  D('0.2', 'Referentiematen en schatten', 'A', true, false, () => {
    const set = kies([
      ['Hoe hoog is een binnendeur ongeveer?', '2 m', ['5 m', '80 cm', '35 cm'], 'Denk aan je eigen lengte: een deur is iets hoger dan een volwassene.', ['Een volwassene is ongeveer 1,80 m. Een deur is daar net boven, dus ongeveer 2 m.', '5 m is zo hoog als bijna twee verdiepingen. 80 cm en 35 cm zijn lager dan een kind.']],
      ['Hoeveel weegt een pak melk van 1 liter ongeveer?', '1 kg', ['100 g', '10 kg', '250 g'], 'Denk aan een fles water van 1 liter: hoe zwaar voelt die?', ['1 liter water weegt 1 kg. Melk is ongeveer even zwaar, een fractie zwaarder zelfs.', '100 g en 250 g zijn een reep chocola en een pakje boter. 10 kg is een volle emmer water.']],
      ['Hoeveel past er ongeveer in een gewone emmer?', '10 liter', ['1 liter', '100 liter', '250 ml'], 'Een grote fles frisdrank is 1,5 liter. Hoeveel flessen passen in een emmer?', ['In een emmer passen zes à zeven grote flessen van 1,5 liter. Dat is ongeveer 10 liter.', '250 ml is een glas en 1 liter een pak melk. 100 liter is een halve badkuip.']],
      ['Hoe lang is een voetbalveld ongeveer?', '100 m', ['10 m', '1 km', '30 m'], 'Een sprinter loopt de lengte van een voetbalveld in ongeveer 10 seconden.', ['Een sprinter loopt ongeveer 10 m per seconde. In 10 seconden is dat ongeveer 100 m.', '10 m is een klaslokaal en 30 m iets langer dan een gewoon zwembad van 25 meter. 1 km is zo lang als tien voetbalvelden.']],
      ['Hoe breed is je duim ongeveer?', '2 cm', ['2 mm', '8 cm', '2 dm'], 'Een centimeter is ongeveer de breedte van je pink.', ['Je pink is ongeveer 1 cm breed. Je duim is ongeveer twee keer zo breed: 2 cm.', '2 mm is de dikte van een munt. 8 cm is de breedte van je hand en 2 dm de breedte van een schrift.']],
      ['Hoeveel weegt een appel ongeveer?', '150 g', ['15 g', '1,5 kg', '15 kg'], 'Een pak suiker weegt 1 kg. Daar gaan zo’n zes tot acht appels in.', ['Zes tot acht appels wegen samen ongeveer 1 kg. Eén appel weegt dus ongeveer 150 g.', '15 g zijn een paar suikerklontjes. 1,5 kg is een grote fles water.']]
    ]);
    return { v: set[0], soort: 'mc', a: set[1], opties: mc(set[1], set[2]), hint: set[3],
      uitleg: [...set[4], 'Referentiematen helpen om te controleren of een uitkomst kan kloppen.'] };
  });

  // ---------- A. Hele getallen ----------
  D('A.1', 'Negatieve getallen en grote getallen', 'A', true, false, (hr) => {
    const t = r(0, 2);
    if (t === 0) {
      const a = -r(3, 12), b = r(4, 15);
      return { v: `Om 6:00 uur is het ${nl(a)} °C. Om 14:00 uur is het ${b} °C. Hoeveel graden is het warmer geworden?`, soort: 'getal', a: b - a, eenheid: '°C',
        hint: 'Tel eerst van de negatieve temperatuur op naar 0, en daarna van 0 naar de positieve temperatuur.',
        uitleg: [`Van ${nl(a)} naar 0 is ${-a} graden.`, `Van 0 naar ${b} is ${b} graden.`, `Samen ${-a} + ${b} = ${b - a} graden warmer.`] };
    }
    if (t === 1) {
      const m = r(1, 9), h = kies([250, 400, 500, 750]), a = m * 1e9 + h * 1e6;
      return { v: `Een land heeft ${m} miljard ${h} miljoen euro schuld. Schrijf dit bedrag in cijfers.`, soort: 'getal', a, eenheid: 'euro',
        hint: 'Een miljard heeft 9 nullen, een miljoen heeft 6 nullen.',
        uitleg: [`${m} miljard = ${nl(m * 1e9)}.`, `${h} miljoen = ${nl(h * 1e6)}.`, `Samen: ${nl(a)}.`] };
    }
    const a = -r(5, 20), b = r(-9, -2), c = a - b;
    return { v: `Bereken: ${nl(a)} − (${nl(b)})`, soort: 'getal', a: c,
      hint: 'Min een negatief getal is hetzelfde als plus dat getal.',
      uitleg: [`${nl(a)} − (${nl(b)}) = ${nl(a)} + ${-b}.`, `Uitkomst: ${nl(c)}.`] };
  });
  D('A.2', 'Rekentaal en symbolen', 'A', true, false, (hr) => {
    const t = r(0, 3);
    if (t === 0) { const a = r(11, 19), b = kies([5, 15, 20, 25]); return { v: `Wat is het product van ${a} en ${b}?`, soort: 'getal', a: a * b, hint: 'Het product is de uitkomst van een keersom.', uitleg: ['Product betekent: vermenigvuldigen.', `${a} × ${b} = ${a * b}.`] }; }
    if (t === 1) { const b = r(6, 12), q = r(12, 25); return { v: `Wat is het quotiënt van ${b * q} en ${b}?`, soort: 'getal', a: q, hint: 'Het quotiënt is de uitkomst van een deelsom.', uitleg: ['Quotiënt betekent: delen.', `${b * q} : ${b} = ${q}.`] }; }
    if (t === 2) { const a = r(60, 140), b = r(15, 55); return { v: `Wat is het verschil tussen ${a} en ${b}?`, soort: 'getal', a: a - b, hint: 'Het verschil is de uitkomst van een minsom: het grootste getal min het kleinste.', uitleg: [`${a} − ${b} = ${a - b}.`] }; }
    const n = r(20, 60), opties = [`${n} ≤ x`, `x < ${n}`, `x ≥ ${n}`, `x > ${n}`];
    return { v: `Hoe schrijf je met symbolen: "x is kleiner dan ${n}"?`, soort: 'mc', a: `x < ${n}`, opties: schud(opties), hint: 'De punt van het teken wijst naar het kleinste getal.',
      uitleg: ['Het teken < betekent "kleiner dan".', 'Het teken ≤ betekent "kleiner dan of gelijk aan".', `Dus x < ${n}.`], aanpak: 'Lees het teken van links naar rechts. De punt van het teken wijst naar de kleinste kant: x < n betekent "x is kleiner dan n".' };
  });
  D('A.3', 'Ordenen, afronden en schatten', 'A', true, false, (hr) => {
    const t = r(0, 2);
    if (t === 0) {
      const g = r(12000, 98000) + r(0, 999) / 1, n = kies([100, 1000]), a = Math.round(g / n) * n;
      return { v: `Rond ${nl(g)} af op ${n === 100 ? 'honderdtallen' : 'duizendtallen'}.`, soort: 'getal', a,
        hint: `Kijk naar het cijfer rechts van de ${n === 100 ? 'honderdtallen' : 'duizendtallen'}. Is dat 5 of meer? Dan rond je naar boven af.`,
        uitleg: [`${nl(g)} ligt tussen ${nl(Math.floor(g / n) * n)} en ${nl(Math.ceil(g / n) * n)}.`, `Het ligt het dichtst bij ${nl(a)}.`] };
    }
    if (t === 1) {
      const a = kies([49, 51, 98, 102, 199]), b = kies([19, 21, 31, 29, 39]), s = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return { v: `Schat: ${a} × ${b} is ongeveer ...`, soort: 'mc', a: nl(s), opties: mc(nl(s), [nl(s / 10), nl(s * 10), nl(s / 2)]),
        hint: 'Rond beide getallen af op een mooi rond getal en vermenigvuldig dan.',
        uitleg: [`${a} is ongeveer ${Math.round(a / 10) * 10} en ${b} is ongeveer ${Math.round(b / 10) * 10}.`, `${Math.round(a / 10) * 10} × ${Math.round(b / 10) * 10} = ${nl(s)}.`], aanpak: 'Rond elk getal af op een mooi rond getal en reken daarmee. Kijk daarna of de uitkomst kan kloppen.' };
    }
    const g = schud([-r(2, 9) * 10 - r(1, 9), r(-9, -1), r(3, 9), r(100, 300), -r(100, 300)]).filter((x, i, a) => a.indexOf(x) === i);
    const goed = g.slice().sort((p, q) => p - q).map(x => nl(x));
    return { v: 'Zet de getallen op volgorde, van klein naar groot.', soort: 'volgorde', a: goed, items: schud(goed),
      hint: 'Hoe verder een negatief getal van 0 af ligt, hoe kleiner het is.',
      uitleg: [`Van klein naar groot: ${goed.join(' ; ')}.`, 'Een negatief getal is altijd kleiner dan 0 en dus kleiner dan elk positief getal.'], aanpak: 'Zet de getallen op een getallenlijn. Negatieve getallen staan links van 0; hoe verder van 0, hoe kleiner.' };
  });
  D('A.4', 'Bewerkingen, rekenvolgorde, kwadraten en wortels', 'A', true, false, (hr) => {
    const t = hr ? r(0, 2) : r(0, 4);
    if (t === 0) { const a = r(2, 9), b = r(3, 9), c = r(10, 40); return { v: `Bereken: ${c} + ${a} × ${b}`, soort: 'getal', a: c + a * b, hint: 'Eerst keer en delen, daarna plus en min.', uitleg: [`Eerst ${a} × ${b} = ${a * b}.`, `Dan ${c} + ${a * b} = ${c + a * b}.`, `Een veelgemaakte fout is eerst ${c} + ${a} doen: dat geeft ${(c + a) * b}.`] }; }
    if (t === 1) { const n = kies([11, 12, 13, 14, 15, 20, 25]); return { v: `Bereken: ${n}²`, soort: 'getal', a: n * n, hint: `${n}² betekent ${n} × ${n}.`, uitleg: [`${n}² = ${n} × ${n} = ${n * n}.`, 'De kwadraten van 1 tot en met 15, 20 en 25 moet je uit je hoofd kennen.'] }; }
    if (t === 2) { const n = kies([6, 7, 8, 9, 11, 12, 13, 14, 15]); return { v: `Bereken: √${n * n}`, soort: 'getal', a: n, hint: 'Welk getal keer zichzelf geeft dit getal?', uitleg: [`${n} × ${n} = ${n * n}.`, `Dus √${n * n} = ${n}.`] }; }
    if (t === 3) { const b = r(13, 28), q = r(120, 480); return { v: `Bereken: ${nl(b * q)} : ${b}`, soort: 'getal', a: q, hint: 'Deel in stappen: hoe vaak past het in de honderdtallen, dan in de rest?', uitleg: [`${b} × ${q} = ${nl(b * q)}.`, `Dus ${nl(b * q)} : ${b} = ${q}.`] }; }
    const a = r(4, 9) * 6, b = r(2, 5), c = a / 6; const tel = r(10, 30);
    return { v: `Bereken: ${tel * 6} : (${a} − ${a - 6})`, soort: 'getal', a: tel, hint: 'Reken eerst uit wat tussen de haakjes staat.', uitleg: [`Tussen de haakjes: ${a} − ${a - 6} = 6.`, `Dan ${tel * 6} : 6 = ${tel}.`] };
  });
  D('A.5', 'Gemiddelde berekenen', 'A', true, false, (hr) => {
    const n = hr ? 4 : 5, gem = r(hr ? 5 : 30, hr ? 9 : 80);
    let lijst = Array.from({ length: n - 1 }, () => gem + r(-6, 6)); lijst.push(gem * n - lijst.reduce((s, x) => s + x, 0));
    if (lijst.some(x => x < 1)) lijst = Array(n).fill(gem).map((x, i) => x + [2, -2, 1, -1, 0][i]);
    const som = lijst.reduce((s, x) => s + x, 0);
    return { v: hr ? `Vier leerlingen hebben ${lijst.join(', ')} punten. Wat is het gemiddelde?` : `Vijf groepen halen bij een sponsorloop ${lijst.map(x => euro(x)).join(', ')} op. Hoeveel is dat gemiddeld per groep?`, soort: 'getal', a: gem, eenheid: hr ? 'punten' : 'euro',
      hint: 'Tel alles op en deel door het aantal.', uitleg: [`Samen: ${lijst.join(' + ')} = ${som}.`, `${som} : ${n} = ${gem}.`] };
  });

  // ---------- B. Verhoudingen, procenten, breuken en decimale getallen ----------
  D('B.1', 'Notatie en taal van verhoudingen, procenten, breuken en kommagetallen', 'B', true, false, () => {
    const t = r(0, 2);
    if (t === 0) { const p = r(2, 19) * 5; return { v: `Schrijf ${nl(p / 100)} als percentage.`, soort: 'getal', a: p, eenheid: '%', hint: 'Procent betekent "per honderd". Vermenigvuldig met 100.', aanpak: 'Procent betekent per honderd: vermenigvuldig het kommagetal met 100.', uitleg: [`${nl(p / 100)} = ${p} honderdsten = ${p}%.`] }; }
    if (t === 1) { const n = kies([24, 25, 28, 30]), t2 = r(3, 9); return { v: `In een klas van ${n} leerlingen zijn ${t2} leerlingen jarig in de zomer. Welk deel van de klas is dat? Schrijf je antwoord als breuk.`, soort: 'breuk', a: [t2, n], hint: 'Het deel schrijf je als breuk: het aantal jarigen boven de streep, de hele klas eronder.', aanpak: 'Een deel van een groep schrijf je als breuk: het deel is de teller, de hele groep de noemer.', uitleg: [`${t2} van de ${n} leerlingen is ${t2}/${n}.`, ggd(t2, n) > 1 ? `Vereenvoudigd: ${t2 / ggd(t2, n)}/${n / ggd(t2, n)}.` : 'Deze breuk kun je niet verder vereenvoudigen.'] }; }
    return { v: 'In een klas is de verhouding jongens : meisjes = 2 : 3. Wat betekent dat?', soort: 'mc', a: 'Op elke 2 jongens zijn er 3 meisjes.',
      opties: schud(['Op elke 2 jongens zijn er 3 meisjes.', '2/3 deel van de klas is jongen.', 'Er is 1 meisje meer dan er jongens zijn.', '2/5 deel van de klas is meisje.']),
      hint: 'Een verhouding vergelijkt twee groepen met elkaar, niet een groep met het geheel.',
      uitleg: ['2 : 3 betekent: 2 delen jongens tegen 3 delen meisjes.', 'Het geheel is dan 5 delen, dus 2/5 deel is jongen en 3/5 deel is meisje.', 'Over de precieze aantallen zegt de verhouding niets: 4 jongens en 6 meisjes is ook 2 : 3.'] };
  });
  D('B.2', 'Kommagetallen afronden', 'B', true, false, () => {
    let x; do { x = r(1000, 99999) / 1000; } while (x * 1000 % 10 === 0); const d = kies([0, 1, 2]), a = rond(x, d);
    const w = ['een heel getal', 'één decimaal', 'twee decimalen'][d];
    return { v: `Rond ${nl(x)} af op ${w}.`, soort: 'getal', a, exact: true, dec: d,
      hint: 'Kijk naar het cijfer direct na de plek waarop je afrondt. Is dat 5 of meer? Dan rond je naar boven af.',
      uitleg: [`Je kijkt naar het cijfer na de ${['komma', 'eerste decimaal', 'tweede decimaal'][d]}.`, `${nl(x)} wordt ${nl(a, d)}.`] };
  });
  D('B.3', 'Rekenen met kommagetallen', 'B', true, false, (hr) => {
    const t = r(0, 3);
    if (t === 0) { const a = kies([0.4, 0.5, 0.2, 0.25]), b = kies([2.5, 1.2, 4.8, 3.6]); const c = rond(a * b); return { v: `Bereken: ${nl(b)} × ${nl(a)}`, soort: 'getal', a: c, hint: 'Reken eerst zonder komma’s en zet de komma daarna terug. Tel hoeveel cijfers achter de komma staan.', uitleg: [`${nl(b * 10)} × ${nl(a * (a === 0.25 ? 100 : 10))} = ${nl(rond(b * 10 * a * (a === 0.25 ? 100 : 10)))}.`, `Er staan samen ${a === 0.25 ? 3 : 2} cijfers achter de komma, dus ${nl(c)}.`] }; }
    if (t === 1) { const b = kies([0.3, 0.4, 0.6, 0.8, 0.9]), q = r(3, 12); const a = rond(b * q); return { v: `Bereken: ${nl(a)} : ${nl(b)}`, soort: 'getal', a: q, hint: 'Maak van de deler een heel getal: vermenigvuldig beide getallen met 10.', uitleg: [`${nl(a)} : ${nl(b)} = ${nl(a * 10)} : ${nl(b * 10)}.`, `${nl(a * 10)} : ${nl(b * 10)} = ${q}.`] }; }
    if (t === 2) { const x = r(101, 999) / 100, n = kies([10, 100, 1000]), keer = r(0, 1); const a = keer ? rond(x * n) : rond(x / n); return { v: `Bereken: ${nl(x)} ${keer ? '×' : ':'} ${n}`, soort: 'getal', a, hint: `${keer ? 'Keer' : 'Gedeeld door'} ${n}: de komma schuift ${String(n).length - 1} ${String(n).length - 1 === 1 ? 'plaats' : 'plaatsen'} naar ${keer ? 'rechts' : 'links'}.`, uitleg: [`${nl(x)} ${keer ? '×' : ':'} ${n} = ${nl(a)}.`] }; }
    const a = r(105, 795) / 100, b = r(15, 95) / 10; return { v: `Bereken: ${nl(a)} + ${nl(b)}`, soort: 'getal', a: rond(a + b), hint: 'Zet de komma’s onder elkaar. Vul aan met een 0: ' + nl(b) + ' = ' + nl(b, 2) + '.', uitleg: [`${nl(a, 2)} + ${nl(b, 2)} = ${nl(rond(a + b), 2)}.`] };
  });
  D('B.4', 'Getallen ordenen en vergelijken', 'B', true, false, () => {
    const sets = [[['0,55', .55], ['3/5', .6], ['5/8', .625], ['0,7', .7]], [['0,3', .3], ['1/3', 1 / 3], ['0,35', .35], ['2/5', .4]], [['3/4', .75], ['0,8', .8], ['82%', .82], ['5/6', 5 / 6]], [['1/8', .125], ['0,2', .2], ['1/4', .25], ['30%', .3]]];
    const s = kies(sets), goed = s.slice().sort((p, q) => p[1] - q[1]).map(x => x[0]);
    return { v: 'Zet op volgorde, van klein naar groot.', soort: 'volgorde', a: goed, items: schud(goed),
      hint: 'Schrijf alles als kommagetal met drie decimalen. Dan kun je ze makkelijk vergelijken.',
      uitleg: [s.map(x => `${x[0]} = ${nl(rond(x[1], 3), 3)}`).join('; ') + '.', `Volgorde: ${goed.join(' ; ')}.`] };
  });
  D('B.5', 'Rekenen met verhoudingen', 'B', true, true, (hr) => {
    const t = r(0, 1);
    if (t === 0) { const n = kies([3, 4, 5]), p = kies([1.5, 2, 2.5, 1.2]) * n, m = r(6, 11); const a = rond(p / n * m); return { v: `${n} schriften kosten samen ${euro(p)}. Hoeveel kosten ${m} schriften?`, soort: 'getal', a, eenheid: 'euro', hint: 'Reken eerst uit wat één schrift kost. Een verhoudingstabel helpt.', uitleg: [`1 schrift kost ${euro(p)} : ${n} = ${euro(rond(p / n))}.`, `${m} schriften kosten ${m} × ${euro(rond(p / n))} = ${euro(a)}.`] }; }
    const x = r(1, 3), y = x + r(1, 3), z = x + y, tot = z * r(4, 15) * 2; const a = tot / z * x;
    return { v: `Twee klassen verdelen ${euro(tot)} in de verhouding ${x} : ${y}. Hoeveel krijgt de klas met het kleinste deel?`, soort: 'getal', a, eenheid: 'euro', hint: `Tel de delen op: ${x} + ${y} = ${z} delen. Wat is één deel waard?`, uitleg: [`${x} + ${y} = ${z} delen.`, `Eén deel is ${euro(tot)} : ${z} = ${euro(tot / z)}.`, x === 1 ? `De klas met het kleinste deel krijgt 1 deel: ${euro(a)}.` : `De klas met het kleinste deel krijgt ${x} delen: ${x} × ${euro(tot / z)} = ${euro(a)}.`] };
  });
  D('B.6', 'Rekenen met breuken', 'B', true, false, (hr) => {
    const t = r(0, 3);
    if (t === 0) { const a = r(2, 5), b = a + r(1, 4), k = r(2, 6); return { v: `Vereenvoudig zo ver mogelijk: ${a * k}/${b * k}`, soort: 'breuk', a: [a / ggd(a, b), b / ggd(a, b)], eenvoudig: true, hint: 'Zoek het grootste getal waardoor je teller én noemer kunt delen.', aanpak: 'Deel teller en noemer door hetzelfde getal, net zo lang tot dat niet meer kan.', uitleg: [`Deel teller en noemer door ${k * ggd(a, b)}.`, `${a * k}/${b * k} = ${a / ggd(a, b)}/${b / ggd(a, b)}.`] }; }
    if (t === 1) { const [p, q] = kies([[3, 4], [2, 3], [3, 5], [5, 6], [3, 8]]); const n = q * r(4, 15); return { v: `Hoeveel is ${p}/${q} van ${n}?`, soort: 'getal', a: n / q * p, hint: `Wat is eerst 1/${q} van ${n}?`, aanpak: 'Deel het getal door de noemer en vermenigvuldig de uitkomst met de teller.', uitleg: [`${n} : ${q} = ${n / q}.`, `${p} × ${n / q} = ${n / q * p}.`] }; }
    if (t === 2) { const [a, b, c, d] = kies([[1, 3, 1, 4], [1, 2, 1, 3], [2, 3, 1, 6], [3, 4, 1, 6], [2, 5, 1, 4]]); const N = b * d / ggd(b, d), T = a * N / b + c * N / d, g = ggd(T, N);
      return { v: `Bereken: ${a}/${b} + ${c}/${d}`, soort: 'breuk', a: [T / g, N / g], hint: 'Maak de breuken eerst gelijknamig: zoek een noemer die in allebei past.', uitleg: [`Gelijknamig: ${a * N / b}/${N} + ${c * N / d}/${N}.`, `Samen ${T}/${N}${g > 1 ? ` = ${T / g}/${N / g}` : ''}.`, `Fout is: tellers en noemers apart optellen (${a + c}/${b + d}).`] }; }
    const [a, b, c, d] = kies([[2, 3, 3, 5], [3, 4, 2, 9], [5, 6, 3, 10], [4, 5, 5, 8]]); const T = a * c, N = b * d, g = ggd(T, N);
    return { v: `Bereken: ${a}/${b} × ${c}/${d}`, soort: 'breuk', a: [T / g, N / g], hint: 'Teller keer teller, noemer keer noemer. Vereenvoudig daarna.', uitleg: [`${a} × ${c} = ${T} en ${b} × ${d} = ${N}.`, `${T}/${N} = ${T / g}/${N / g}.`] };
  });
  D('B.7', 'Procenten en promille', 'B', true, true, (hr) => {
    const t = hr ? r(0, 1) : r(0, 4);
    if (t === 0) { const p = kies([10, 20, 25, 30, 40]), b = kies([40, 60, 80, 120, 150]); return { v: `Een jas kost ${euro(b)}. Je krijgt ${p}% korting. Hoeveel betaal je?`, soort: 'getal', a: b * (100 - p) / 100, eenheid: 'euro', hint: `Reken eerst uit hoeveel ${p}% van ${euro(b)} is.`, uitleg: [`${p}% van ${euro(b)} = ${euro(b * p / 100)}.`, `${euro(b)} − ${euro(b * p / 100)} = ${euro(b * (100 - p) / 100)}.`] }; }
    if (t === 1) { const pm = kies([2, 3, 5]), b = kies([4000, 5000, 8000, 12000]); return { v: `Hoeveel is ${pm}‰ van ${nl(b)}?`, soort: 'getal', a: b * pm / 1000, hint: 'Promille (‰) betekent "per duizend".', uitleg: [`1‰ van ${nl(b)} is ${nl(b / 1000)}.`, `${pm}‰ is ${pm} × ${nl(b / 1000)} = ${nl(b * pm / 1000)}.`], aanpak: 'Promille is per duizend. Reken eerst 1‰ uit door te delen door 1000, en vermenigvuldig dan.' }; }
    if (t === 2) { const p = kies([20, 25, 40]), na = kies([48, 60, 72, 96]); const oud = na / (100 - p) * 100; return { v: `Na ${p}% korting kost een tas nog ${euro(na)}. Wat was de prijs zonder korting?`, soort: 'getal', a: rond(oud, 2), eenheid: 'euro', hint: `${euro(na)} is ${100 - p}% van de oude prijs. Reken terug naar 100%.`, uitleg: [`${euro(na)} hoort bij ${100 - p}%.`, `1% = ${euro(na)} : ${100 - p} = ${euro(rond(na / (100 - p), 4))}.`, `100% = ${euro(rond(oud, 2))}.`, `Fout is: ${p}% van ${euro(na)} erbij optellen.`] }; }
    if (t === 3) { const oud = kies([80, 120, 160, 240]), p = kies([5, 15, 35]); const nw = oud * (100 + p) / 100; return { v: `Het aantal leerlingen op een school groeit van ${oud} naar ${nw}. Met hoeveel procent is het aantal gegroeid?`, soort: 'getal', a: p, eenheid: '%', hint: 'Reken eerst de toename uit. Deel die door het oude aantal.', uitleg: [`Toename: ${nw} − ${oud} = ${nw - oud}.`, `${nw - oud} : ${oud} = ${nl((nw - oud) / oud)}.`, `Dat is ${p}%.`] }; }
    const ex = kies([30, 45, 60, 85]); const inc = rond(ex * 1.21, 2); return { v: `Een boek kost ${euro(ex)} zonder btw. De btw is 21%. Wat kost het boek met btw?`, soort: 'getal', a: inc, eenheid: 'euro', hint: 'Met btw is 121% van de prijs zonder btw.', uitleg: [`121% van ${euro(ex)} = 1,21 × ${nl(ex)}.`, `= ${euro(inc)}.`] };
  });
  D('B.8', 'Omzetten tussen breuken, kommagetallen en procenten', 'B', true, false, () => {
    const [p, q] = kies([[1, 8], [3, 8], [5, 8], [1, 5], [3, 4], [2, 5], [7, 20], [3, 25]]); const k = rond(p / q, 3), t = r(0, 1);
    if (t === 0) return { v: `Schrijf ${p}/${q} als kommagetal.`, soort: 'getal', a: k, hint: `Deel ${p} door ${q}, of maak een breuk met noemer 10, 100 of 1000.`, uitleg: [`${p}/${q} = ${p} : ${q} = ${nl(k)}.`] };
    return { v: `Hoeveel procent is ${p}/${q}?`, soort: 'getal', a: rond(k * 100, 1), eenheid: '%', hint: 'Schrijf de breuk eerst als kommagetal en vermenigvuldig met 100.', uitleg: [`${p}/${q} = ${nl(k)}.`, `${nl(k)} × 100 = ${nl(rond(k * 100, 1))}%.`] };
  });
  D('B.9', 'Combinaties van getalvormen', 'B', true, true, () => {
    const t = r(0, 1);
    if (t === 0) { let n, p, a, b, x; do { n = kies([200, 400, 600, 800, 1200]); p = kies([25, 40, 50, 75]); [a, b] = kies([[3, 4], [1, 2], [2, 5], [1, 4]]); x = n * p / 100 * a / b; } while (!Number.isInteger(x));
      const fr = { '3/4': 'driekwart', '1/2': 'de helft', '2/5': 'twee vijfde', '1/4': 'een kwart' }[a + '/' + b];
      const c = kies([
        [`Een school heeft ${n} leerlingen. ${p}% daarvan komt met de fiets. Van de fietsers komt ${fr} uit een ander dorp. Hoeveel leerlingen zijn dat?`, 'leerlingen', 'fietsers'],
        [`Een bibliotheek heeft ${n} kinderboeken. ${p}% daarvan is een prentenboek. Van de prentenboeken is ${fr} uitgeleend. Hoeveel prentenboeken zijn uitgeleend?`, 'boeken', 'prentenboeken'],
        [`Op een zomerdag komen ${n} mensen naar het zwembad. ${p}% daarvan is kind. Van die kinderen heeft ${fr} een abonnement. Hoeveel kinderen met een abonnement zijn dat?`, 'kinderen', 'kinderen'],
        [`Een schoolbestuur bestelt ${n} schriften. ${p}% daarvan is gelinieerd. Van de gelinieerde schriften gaat ${fr} naar de bovenbouw. Hoeveel schriften zijn dat?`, 'schriften', 'gelinieerde schriften']]);
      return { v: c[0], soort: 'getal', a: x, eenheid: c[1], hint: 'Reken in twee stappen: eerst het percentage, daarna het deel daarvan.', aanpak: 'Reken in twee stappen: eerst het percentage van het geheel, daarna de breuk van dat deel.', uitleg: [`${p}% van ${n} = ${n * p / 100} ${c[2]}.`, `${fr[0].toUpperCase() + fr.slice(1)} van ${n * p / 100} = ${x}.`] }; }
    const s = kies([[['3/5', .6], ['58%', .58], ['0,62', .62]], [['7/8', .875], ['86%', .86], ['0,87', .87]], [['2/3', 2 / 3], ['65%', .65], ['0,67', .67]]]);
    const best = s.slice().sort((p, q) => q[1] - p[1])[0][0];
    return { v: `Welk getal is het grootst?`, soort: 'mc', a: best, opties: schud(s.map(x => x[0])), hint: 'Zet alle getallen om naar dezelfde vorm, bijvoorbeeld een kommagetal.', uitleg: [s.map(x => `${x[0]} = ${nl(rond(x[1], 3))}`).join('; ') + '.', `Het grootst is ${best}.`] };
  });
  D('B.10', 'Vergroten en verkleinen met procenten', 'B', false, true, () => {
    const t = r(0, 3);
    if (t === 0) { const [b, h] = kies([[10, 15], [13, 18], [15, 20], [20, 30]]), p = kies([120, 150, 75, 80]);
      return { v: `Een foto is ${b} cm breed en ${h} cm hoog. Je drukt hem af op ${p}%. Hoe hoog wordt de afdruk?`, soort: 'getal', a: rond(h * p / 100, 2), eenheid: 'cm', hint: `Op ${p}% betekent: elke lengte wordt ${nl(p / 100)} keer zo groot.`, aanpak: 'Afdrukken op een percentage betekent: elke lengte keer dat percentage gedeeld door 100.', uitleg: [`${p}% = ${nl(p / 100)}.`, `${h} cm × ${nl(p / 100)} = ${nl(rond(h * p / 100, 2))} cm.`] }; }
    if (t === 1) { const b = kies([12, 16, 18, 24]), p = kies([50, 75, 125, 150]);
      return { v: `Je kopieert een tekening van ${b} cm breed op ${p}%. Hoe breed wordt de kopie?`, soort: 'getal', a: rond(b * p / 100, 2), eenheid: 'cm', hint: p < 100 ? 'Onder de 100% wordt de kopie kleiner.' : 'Boven de 100% wordt de kopie groter.', aanpak: 'Kopiëren op een percentage betekent: elke lengte keer dat percentage gedeeld door 100.', uitleg: [`${p}% = ${nl(p / 100)}.`, `${b} cm × ${nl(p / 100)} = ${nl(rond(b * p / 100, 2))} cm.`] }; }
    if (t === 2) { const o = kies([240, 360, 420, 480]), p = kies([5, 10, 15, 20]); const n = rond(o * (100 + p) / 100, 2);
      return { v: `Een jaarabonnement op de bibliotheek kost ${euro(o / 10)}. Volgend jaar wordt het ${p}% duurder. Wat kost het dan?`, soort: 'getal', a: rond(n / 10, 2), eenheid: 'euro', hint: `Na de stijging betaal je ${100 + p}% van de oude prijs.`, uitleg: [`${100 + p}% = ${nl((100 + p) / 100)}.`, `${nl((100 + p) / 100)} × ${euro(o / 10)} = ${euro(rond(n / 10, 2))}.`] }; }
    const i = kies([2400, 3600, 4800, 6000]), p = kies([5, 10, 15, 25]); const n = i * (100 - p) / 100;
    return { v: `Een dorp had ${nl(i)} inwoners. In tien jaar daalde het aantal met ${p}%. Hoeveel inwoners zijn er nu?`, soort: 'getal', a: n, eenheid: 'inwoners', hint: `Na een daling van ${p}% blijft ${100 - p}% over.`, uitleg: [`${100 - p}% = ${nl((100 - p) / 100)}.`, `${nl((100 - p) / 100)} × ${nl(i)} = ${nl(n)} inwoners.`] };
  });
  D('B.11', 'Eenvoudige kansberekening', 'B', false, true, () => {
    const t = r(0, 1);
    if (t === 0) { const rood = r(2, 6), blauw = r(3, 7), geel = r(2, 4), n = rood + blauw + geel, g = ggd(rood, n); return { v: `In een zak zitten ${rood} rode, ${blauw} blauwe en ${geel} gele knikkers. Je pakt zonder te kijken één knikker. Hoe groot is de kans op rood? Geef je antwoord als breuk.`, soort: 'breuk', a: [rood / g, n / g], hint: 'Kans = aantal gunstige uitkomsten / aantal mogelijke uitkomsten.', uitleg: [`Er zijn ${n} knikkers, waarvan ${rood} rood.`, `De kans is ${rood}/${n}${g > 1 ? ` = ${rood / g}/${n / g}` : ''}.`] }; }
    const s = kies([['een getal groter dan 4', 2], ['een even getal', 3], ['een 6', 1], ['een getal kleiner dan 3', 2]]); const g = ggd(s[1], 6);
    return { v: `Je gooit één keer met een gewone dobbelsteen. Hoe groot is de kans op ${s[0]}? Geef je antwoord als breuk.`, soort: 'breuk', a: [s[1] / g, 6 / g], hint: 'Een dobbelsteen heeft 6 uitkomsten. Hoeveel daarvan passen bij de vraag?', uitleg: [`Er zijn ${s[1]} van de 6 uitkomsten goed.`, `De kans is ${s[1]}/6${g > 1 ? ` = ${s[1] / g}/${6 / g}` : ''}.`] };
  });

  // ---------- C. Meten en meetkunde ----------
  D('C.1', 'Meetkundige vaktaal en symbolen', 'C', true, false, () => {
    const s = kies([
      ['Hoe heet een hoek van meer dan 90° en minder dan 180°?', 'stompe hoek', ['scherpe hoek', 'rechte hoek', 'gestrekte hoek'], 'Een scherpe hoek is kleiner dan 90°, een rechte hoek is precies 90°.', 'Een stompe hoek ligt tussen 90° en 180°. Scherp is kleiner dan 90°, recht is precies 90° en gestrekt is precies 180°.'],
      ['Wat is de straal van een cirkel?', 'de afstand van het middelpunt tot de rand', ['de afstand dwars door het middelpunt', 'de lengte van de rand', 'de oppervlakte gedeeld door 2'], 'De middellijn gaat dwars door het middelpunt en is twee keer de straal.', 'De straal loopt van het middelpunt naar de rand. Dwars door het middelpunt loopt de middellijn; de lengte van de rand is de omtrek.'],
      ['Wat betekent het symbool ⊥ tussen twee lijnen?', 'De lijnen staan loodrecht op elkaar.', ['De lijnen zijn evenwijdig.', 'De lijnen zijn even lang.', 'De lijnen snijden elkaar niet.'], 'Evenwijdig schrijf je als //.', '⊥ betekent loodrecht: de lijnen maken een hoek van 90°. Evenwijdig schrijf je als //. Over de lengte van de lijnen zegt ⊥ niets.'],
      ['Hoe heet een vierhoek met vier gelijke zijden, maar zonder rechte hoeken?', 'ruit', ['rechthoek', 'trapezium', 'vierkant'], 'Een vierkant heeft ook vier gelijke zijden, maar wel rechte hoeken.', 'Een ruit heeft vier gelijke zijden. Een vierkant heeft rechte hoeken, een rechthoek niet altijd gelijke zijden en een trapezium één paar evenwijdige zijden.']
    ]);
    return { v: s[0], soort: 'mc', a: s[1], opties: mc(s[1], s[2]), hint: s[3], uitleg: [s[4]] };
  });
  D('C.2', 'Metriek stelsel en eenheden omrekenen', 'C', true, false, () => {
    const s = kies([
      () => { const x = r(12, 95) / 10; return [`${nl(x)} km = ... m`, rond(x * 1000), 'm', 'Kilo betekent duizend: 1 km = 1000 m.', [`${nl(x)} × 1000 = ${nl(rond(x * 1000))} m.`]]; },
      () => { const x = r(15, 95) / 10; return [`${nl(x)} dm² = ... cm²`, rond(x * 100), 'cm²', 'Bij oppervlakte is elke stap 100 keer zo groot: 1 dm² = 100 cm².', [`1 dm = 10 cm, dus 1 dm² = 10 × 10 = 100 cm².`, `${nl(x)} × 100 = ${nl(rond(x * 100))} cm².`]]; },
      () => { const x = r(11, 95) * 25; return [`${nl(x)} g = ... kg`, rond(x / 1000, 3), 'kg', 'Naar een grotere eenheid deel je: 1 kg = 1000 g.', [`${nl(x)} : 1000 = ${nl(rond(x / 1000, 3))} kg.`]]; },
      () => { const x = r(12, 45) / 10; return [`${nl(x)} m³ = ... liter`, rond(x * 1000), 'liter', '1 dm³ = 1 liter en 1 m³ = 1000 dm³.', [`${nl(x)} m³ = ${nl(rond(x * 1000))} dm³ = ${nl(rond(x * 1000))} liter.`]]; },
      () => { const x = r(3, 18) * 25; return [`${x} cl = ... liter`, rond(x / 100), 'liter', '1 liter = 100 cl.', [`${x} : 100 = ${nl(rond(x / 100))} liter.`]]; },
      () => { const x = r(2, 9) / 2; return [`${nl(x)} ha = ... m²`, rond(x * 10000), 'm²', '1 ha is een vierkant van 100 m bij 100 m.', [`1 ha = 10.000 m².`, `${nl(x)} × 10.000 = ${nl(rond(x * 10000))} m².`]]; }
    ])();
    return { v: s[0], soort: 'getal', a: s[1], hint: s[3], uitleg: s[4] };
  });
  D('C.3', 'Samengestelde grootheden', 'C', true, true, (hr) => {
    const t = r(0, 2);
    if (t === 0) { const ms = kies([5, 10, 15, 20, 25]); return { v: `${ms <= 5 ? 'Een fietser' : ms <= 10 ? 'Een scooter' : 'Een auto'} rijdt ${nl(ms * 3.6)} km/u. Hoeveel meter per seconde is dat?`, soort: 'getal', a: ms, eenheid: 'm/s', hint: 'Hoeveel meter is 1 km, en hoeveel seconden heeft een uur?', uitleg: [`${nl(ms * 3.6)} km/u = ${nl(ms * 3600)} m per 3600 s.`, `${nl(ms * 3600)} : 3600 = ${ms} m/s.`] }; }
    if (t === 1) { const km = kies([3, 4.5, 6, 7.5]), min = kies([15, 20, 30]); const kmu = rond(km * 60 / min); return { v: `Een fietser legt ${nl(km)} km af in ${min} minuten. Wat is de gemiddelde snelheid in km/u?`, soort: 'getal', a: kmu, eenheid: 'km/u', hint: `Hoe vaak past ${min} minuten in een uur?`, uitleg: [`60 : ${min} = ${60 / min}.`, `${nl(km)} km × ${60 / min} = ${nl(kmu)} km/u.`] }; }
    const pkg = kies([10.8, 12.8, 14.4, 16]), g = kies([250, 500, 750]); return { v: `Kaas kost ${euro(pkg)} per kilo. Hoeveel betaal je voor ${g} gram?`, soort: 'getal', a: rond(pkg * g / 1000, 2), eenheid: 'euro', hint: `${g} gram is welk deel van een kilo?`, aanpak: 'Reken eerst om naar de eenheid van de prijs (gram naar kilo) en vermenigvuldig dan met de prijs per kilo.', uitleg: [`${g} g = ${nl(g / 1000)} kg.`, `${nl(g / 1000)} × ${euro(pkg)} = ${euro(rond(pkg * g / 1000, 2))}.`] };
  });
  D('C.4', 'Schaal en werkelijke afmetingen', 'C', true, true, (hr) => {
    const t = r(0, 1);
    if (t === 0) { const s = kies([25000, 50000, 100000]), cm = kies([4, 6, 8, 12]); const km = rond(cm * s / 100000); return { v: `Een kaart heeft schaal 1 : ${nl(s)}. Twee dorpen liggen op de kaart ${cm} cm uit elkaar. Hoeveel km is dat in het echt?`, soort: 'getal', a: km, eenheid: 'km', hint: `1 cm op de kaart is ${nl(s)} cm in het echt. Reken om naar km: 1 km = 100.000 cm.`, uitleg: [`${cm} × ${nl(s)} = ${nl(cm * s)} cm.`, `${nl(cm * s)} cm = ${nl(km)} km.`] }; }
    const s = kies([50, 100, 200]), cm = kies([3, 4.5, 6, 7.5]); const m = rond(cm * s / 100); return { v: `Op een plattegrond met schaal 1 : ${s} is een lokaal ${nl(cm)} cm lang. Hoe lang is het lokaal in het echt?`, soort: 'getal', a: m, eenheid: 'm', hint: `Elke cm op de tekening is ${s} cm in het echt.`, uitleg: [`${nl(cm)} × ${s} = ${nl(cm * s)} cm.`, `${nl(cm * s)} cm = ${nl(m)} m.`] };
  });
  D('C.5', 'Plattegronden, werktekeningen en routes', 'C', true, true, () => {
    const t = r(0, 1);
    if (t === 0) { const s = kies([['noorden', 'rechtsom', 'oosten'], ['oosten', 'rechtsom', 'zuiden'], ['noorden', 'linksom', 'westen'], ['zuiden', 'linksom', 'oosten']]); return { v: `Je kijkt naar het ${s[0]} en draait een kwartslag ${s[1]}. Welke kant kijk je nu op?`, soort: 'mc', a: s[2], opties: schud(['noorden', 'oosten', 'zuiden', 'westen']), hint: 'Rechtsom gaat met de klok mee: noorden, oosten, zuiden, westen. Linksom gaat tegen de klok in: noorden, westen, zuiden, oosten.', uitleg: [s[1] === 'rechtsom' ? 'Rechtsom gaat met de klok mee: noorden → oosten → zuiden → westen → noorden.' : 'Linksom gaat tegen de klok in: noorden → westen → zuiden → oosten → noorden.', `Een kwartslag is één stap: vanaf het ${s[0]} kom je bij het ${s[2]}.`], aanpak: 'Teken een windroos met N boven. Rechtsom is met de klok mee, linksom tegen de klok in; een kwartslag is één stap.' }; }
    const l = kies([4, 5, 6]), b = kies([3, 3.5, 4.5]); const opp = rond(l * b);
    return { v: `Op een plattegrond met schaal 1 : 100 is een kamer ${l} cm lang en ${nl(b)} cm breed. Hoe groot is de vloer in het echt?`, soort: 'getal', a: opp, eenheid: 'm²', hint: 'Reken eerst de echte lengte en breedte uit in meter. Vermenigvuldig daarna.', uitleg: [`${l} cm wordt ${l} m en ${nl(b)} cm wordt ${nl(b)} m.`, `${l} × ${nl(b)} = ${nl(opp)} m².`, `Let op: niet eerst de oppervlakte op de tekening × 100 doen.`], aanpak: 'Reken eerst elke lengte om naar het echt en vermenigvuldig daarna. De oppervlakte op de tekening keer de schaal geeft een verkeerde uitkomst.' };
  });
  D('C.6', 'Lijnsymmetrie en draaisymmetrie', 'C', true, false, () => {
    const s = kies([
      ['Hoeveel symmetrieassen heeft een regelmatige zeshoek?', '6', ['3', '2', '12'], 'Er gaan assen door tegenover elkaar liggende hoekpunten en door het midden van tegenover elkaar liggende zijden.', 'Drie assen gaan door tegenover elkaar liggende hoekpunten en drie door de middens van tegenover elkaar liggende zijden. Samen zijn dat er 6.'],
      ['Hoeveel symmetrieassen heeft een rechthoek die geen vierkant is?', '2', ['4', '1', '0'], 'De diagonalen van een rechthoek zijn geen symmetrieassen: als je vouwt, vallen de hoeken niet op elkaar.', 'Er is één as van boven naar beneden en één van links naar rechts: samen 2. Alleen bij een vierkant zijn de diagonalen ook assen.'],
      ['Een figuur valt na een draai van 120° weer op zichzelf. Welke figuur kan dat zijn?', 'een gelijkzijdige driehoek', ['een vierkant', 'een rechthoek', 'een regelmatige vijfhoek'], 'Bedenk bij elke figuur na hoeveel graden draaien hij voor het eerst weer op zichzelf past.', '360° : 120° = 3 gelijke delen: een gelijkzijdige driehoek. Een vierkant past na 90°, een vijfhoek na 72° en een rechthoek pas na 180°.'],
      ['Welke hoofdletter heeft precies één symmetrieas?', 'A', ['H', 'N', 'Z'], 'Stel je voor dat je elke letter dubbelvouwt. Bij welke letter vallen de helften maar op één manier precies op elkaar?', 'De A heeft één as van boven naar beneden. De H heeft er twee; N en Z hebben er geen, maar passen wel na een halve draai.']
    ]);
    return { v: s[0], soort: 'mc', a: s[1], opties: mc(s[1], s[2]), hint: s[3], uitleg: [s[4]] };
  });
  D('C.7', 'Spiegelen, uitslagen, doorsneden en aanzichten', 'C', true, false, () => {
    const s = kies([
      ['Je zaagt een cilinder recht door, evenwijdig aan het grondvlak. Welke vorm heeft het zaagvlak?', 'een cirkel', ['een rechthoek', 'een ovaal', 'een driehoek'], 'Welk vlak van de cilinder ligt evenwijdig aan het zaagvlak?', 'Evenwijdig aan het grondvlak krijg je de vorm van het grondvlak: een cirkel. Een rechthoek krijg je als je van boven naar beneden zaagt, een ovaal als je schuin zaagt.'],
      ['Je kijkt recht van boven op een kegel die op zijn grondvlak staat. Wat zie je?', 'een cirkel met een punt in het midden', ['een driehoek', 'een vierkant', 'een halve cirkel'], 'Stel je voor dat je boven op de kegel kijkt: welke rand zie je en waar zit de punt?', 'Van boven zie je de ronde rand van het grondvlak, met de top als punt in het midden. Een driehoek zie je pas als je van opzij kijkt.'],
      ['Uit hoeveel vlakken bestaat de uitslag van een driezijdige piramide (een piramide met een driehoek als grondvlak)?', '4', ['3', '5', '6'], 'Tel het grondvlak en de zijvlakken.', 'Het grondvlak is één driehoek en er zijn drie driehoekige zijvlakken: 1 + 3 = 4. Een piramide met een vierkant grondvlak heeft er 5.'],
      ['Je spiegelt het punt (3, 2) in de y-as. Waar komt het punt terecht?', '(−3, 2)', ['(3, −2)', '(−3, −2)', '(2, 3)'], 'Bij spiegelen in de y-as verandert alleen het teken van de x-coördinaat.', 'De y-as is de verticale as. Alleen x krijgt het andere teken: (3, 2) wordt (−3, 2). (3, −2) krijg je bij spiegelen in de x-as.']
    ]);
    return { v: s[0], soort: 'mc', a: s[1], opties: mc(s[1], s[2]), hint: s[3], uitleg: [s[4]] };
  });
  D('C.8', 'Coördinaten in een rooster', 'C', true, false, () => {
    const x = r(-3, 5), y = r(-2, 6), dx = r(2, 5), dy = r(2, 6), omhoog = r(0, 1);
    const ex = x + dx, ey = omhoog ? y + dy : y - dy;
    return { v: `Punt A ligt op (${nl(x)}, ${nl(y)}). Je gaat ${dx} hokjes naar rechts en ${dy} hokjes ${omhoog ? 'omhoog' : 'omlaag'}. Op welk punt kom je uit? Schrijf als (x, y).`, soort: 'punt', a: [ex, ey],
      hint: 'Naar rechts verandert de x-coördinaat, omhoog of omlaag verandert de y-coördinaat.',
      uitleg: [`x: ${nl(x)} + ${dx} = ${nl(ex)}.`, `y: ${nl(y)} ${omhoog ? '+' : '−'} ${dy} = ${nl(ey)}.`, `Je komt uit op (${nl(ex)}, ${nl(ey)}).`] };
  });
  D('C.9', 'Klokkijken en rekenen met tijd', 'C', true, false, () => {
    const t = r(0, 1);
    if (t === 0) { const h = r(8, 14), m = kies([35, 40, 45, 50, 55]), d = kies([45, 50, 75, 90, 105]); const tot = h * 60 + m + d, eh = Math.floor(tot / 60), em = tot % 60; return { v: `Een les begint om ${h}:${m} uur en duurt ${d} minuten. Hoe laat is de les afgelopen?`, soort: 'tijd', a: [eh, em], hint: 'Reken eerst door naar het volgende hele uur.', uitleg: [`Van ${h}:${m} tot ${h + 1}:00 is ${60 - m} minuten.`, `Er blijft ${d - (60 - m)} minuten over.`, `De les eindigt om ${eh}:${String(em).padStart(2, '0')} uur.`] }; }
    const s = kies([['kwart voor drie ’s middags', 14, 45], ['tien over half acht ’s avonds', 19, 40], ['vijf voor half elf ’s ochtends', 10, 25], ['kwart over negen ’s avonds', 21, 15], ['twintig over vier ’s middags', 16, 20], ['tien voor half zeven ’s ochtends', 6, 20], ['vijf over half twaalf ’s avonds', 23, 35], ['kwart voor één ’s middags', 12, 45]]);
    const tt = `${s[1]}:${String(s[2]).padStart(2, '0')}`;
    return { v: `Hoe schrijf je ${s[0]} met de 24-uursklok?`, soort: 'tijd', a: [s[1], s[2]], hint: s[1] < 12 ? 'Bepaal eerst het uur en de minuten. ’s Ochtends verandert er verder niets.' : 'Na 12 uur ’s middags tel je 12 bij het uur op: 1 uur ’s middags is 13:00.', aanpak: 'Zet de tijd eerst om naar uren en minuten. Na 12 uur ’s middags tel je 12 bij het uur op.', uitleg: [`${s[0][0].toUpperCase() + s[0].slice(1)} is ${tt}.`] };
  });
  D('C.10', 'Oppervlakte', 'C', true, true, (hr) => {
    const t = hr ? r(0, 1) : r(0, 3);
    if (t === 0) { const b = kies([6, 8, 10, 12]), h = kies([5, 7, 9]); return { v: `Een driehoek heeft een basis van ${b} cm en een hoogte van ${h} cm. Wat is de oppervlakte?`, soort: 'getal', a: b * h / 2, eenheid: 'cm²', hint: 'Oppervlakte driehoek = basis × hoogte : 2.', uitleg: [`${b} × ${h} = ${b * h}.`, `${b * h} : 2 = ${nl(b * h / 2)} cm².`] }; }
    if (t === 1) { const b = kies([8, 12, 15]), h = kies([4, 6, 5]); return { v: `Een parallellogram heeft een basis van ${b} m en een hoogte van ${h} m. Wat is de oppervlakte?`, soort: 'getal', a: b * h, eenheid: 'm²', hint: 'Een parallellogram kun je ombouwen tot een rechthoek met dezelfde basis en hoogte.', uitleg: [`${b} × ${h} = ${b * h} m².`, 'Let op: gebruik de hoogte (loodrecht op de basis), niet de schuine zijde.'] }; }
    if (t === 2) { const rr = kies([3, 4, 5, 6, 10]); return { v: `Een rond kleed heeft een straal van ${rr} dm. Bereken de oppervlakte. Gebruik de π-knop of 3,14 en rond af op een heel getal.`, soort: 'getal', a: Math.round(Math.PI * rr * rr), tol: Math.max(1, Math.abs(Math.round(Math.PI * rr * rr) - Math.round(3.14 * rr * rr))), aanpak: 'Oppervlakte cirkel = π × straal × straal. Gebruik de straal, niet de middellijn.', eenheid: 'dm²', hint: 'Oppervlakte cirkel = π × straal × straal.', uitleg: [`π × ${rr} × ${rr} = π × ${rr * rr}.`, `Met de π-knop: ≈ ${Math.round(Math.PI * rr * rr)} dm². Met 3,14: ${nl(rond(3.14 * rr * rr, 2))} ≈ ${Math.round(3.14 * rr * rr)} dm². Beide zijn goed.`] }; }
    const l = kies([4, 5, 6]), b = kies([2, 3]), h = kies([2, 3, 4]); const o = 2 * (l * b + l * h + b * h);
    return { v: `Een doos (balk) is ${l} dm lang, ${b} dm breed en ${h} dm hoog. Hoeveel dm² karton is nodig voor de hele buitenkant?`, soort: 'getal', a: o, eenheid: 'dm²', hint: 'Een balk heeft 6 vlakken: steeds twee dezelfde.', uitleg: [`Onder en boven: 2 × ${l} × ${b} = ${2 * l * b}.`, `Voor en achter: 2 × ${l} × ${h} = ${2 * l * h}.`, `Zijkanten: 2 × ${b} × ${h} = ${2 * b * h}.`, `Samen ${o} dm².`] };
  });
  D('C.11', 'Omtrek', 'C', true, true, (hr) => {
    const t = hr ? 0 : r(0, 1);
    if (t === 0) { const l = r(12, 40), b = r(5, 11); return { v: `Een moestuin is ${l} m lang en ${b} m breed. Hoeveel meter hek is nodig voor een hek rondom?`, soort: 'getal', a: 2 * (l + b), eenheid: 'm', hint: 'De omtrek is de lengte van alle zijden samen.', uitleg: [`${l} + ${b} + ${l} + ${b} = ${2 * (l + b)} m.`, `Fout is: ${l} × ${b}; dat is de oppervlakte.`] }; }
    const d = kies([40, 60, 80, 120]); return { v: `Een ronde tafel heeft een middellijn van ${d} cm. Hoe lang is de rand van de tafel? Gebruik de π-knop of 3,14 en rond af op een heel getal.`, soort: 'getal', a: Math.round(Math.PI * d), tol: Math.max(1, Math.abs(Math.round(Math.PI * d) - Math.round(3.14 * d))), eenheid: 'cm', hint: 'Omtrek cirkel = π × middellijn.', uitleg: [`Omtrek = π × ${d}.`, `Met de π-knop: ≈ ${Math.round(Math.PI * d)} cm. Met 3,14: ${nl(rond(3.14 * d, 2))} ≈ ${Math.round(3.14 * d)} cm. Beide zijn goed.`] };
  });
  D('C.12', 'Inhoud van balk, cilinder en bol', 'C', false, true, () => {
    const t = r(0, 2);
    if (t === 0) { const l = kies([40, 50, 60]), b = kies([30, 40]), h = kies([25, 30, 50]); const lit = l * b * h / 1000; return { v: `Een aquarium is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Hoeveel liter water past erin?`, soort: 'getal', a: lit, eenheid: 'liter', hint: 'Inhoud balk = lengte × breedte × hoogte. 1000 cm³ = 1 liter.', uitleg: [`${l} × ${b} × ${h} = ${nl(l * b * h)} cm³.`, `${nl(l * b * h)} : 1000 = ${nl(lit)} liter.`] }; }
    if (t === 1) { const rr = kies([5, 10]), h = kies([20, 30]); const cm3 = Math.PI * rr * rr * h; return { v: `Een cilindervormige pot heeft een straal van ${rr} cm en is ${h} cm hoog. Hoeveel liter past erin? Gebruik de π-knop of 3,14 en rond af op één decimaal.`, soort: 'getal', a: rond(cm3 / 1000, 1), tol: 0.1, eenheid: 'liter', hint: 'Inhoud cilinder = oppervlakte grondvlak × hoogte = π × r × r × h.', uitleg: [`π × ${rr} × ${rr} × ${h} ≈ ${nl(Math.round(cm3))} cm³ (met 3,14: ${nl(rond(3.14 * rr * rr * h, 1))} cm³).`, `1000 cm³ = 1 liter, dus ≈ ${nl(rond(cm3 / 1000, 1))} liter.`] }; }
    const rr = kies([3, 6, 9]); const v = 4 / 3 * Math.PI * rr ** 3; return { v: `Een bal heeft een straal van ${rr} cm. Bereken de inhoud met de formule inhoud = 4/3 × π × r³. Gebruik de π-knop of 3,14 en rond af op een heel getal.`, soort: 'getal', a: Math.round(v), tol: Math.max(1, Math.abs(Math.round(v) - Math.round(4 / 3 * 3.14 * rr ** 3))), aanpak: 'Vul de straal in de formule in: eerst r³ uitrekenen, dan keer π en daarna keer 4/3.', eenheid: 'cm³', hint: `r³ = ${rr} × ${rr} × ${rr}.`, uitleg: [`r³ = ${rr} × ${rr} × ${rr} = ${rr ** 3}.`, `4/3 × π × ${rr ** 3} ≈ ${nl(Math.round(v))} cm³ met de π-knop, of ${nl(Math.round(4 / 3 * 3.14 * rr ** 3))} cm³ met 3,14. Beide zijn goed.`] };
  });
  D('C.13', 'Vergroten: oppervlakte en inhoud', 'C', false, true, () => {
    const k = kies([2, 3, 4]), t = r(0, 1);
    if (t === 0) return { v: `Alle lengtes van een tekening worden ${k} keer zo groot. Hoeveel keer zo groot wordt de oppervlakte?`, soort: 'getal', a: k * k, hint: 'Oppervlakte is lengte × breedte. Allebei worden ze groter.', uitleg: [`Lengte × ${k} en breedte × ${k}.`, `Oppervlakte × ${k} × ${k} = × ${k * k}.`] };
    return { v: `Een kubus wordt vergroot: elke ribbe wordt ${k} keer zo lang. Hoeveel keer zo groot wordt de inhoud?`, soort: 'getal', a: k ** 3, hint: 'Inhoud is lengte × breedte × hoogte.', uitleg: [`Alle drie de afmetingen worden ${k} keer zo groot.`, `${k} × ${k} × ${k} = ${k ** 3}.`] };
  });
  D('C.14', 'Meetkundige patronen', 'C', true, false, () => {
    const n = r(12, 30);
    const p = kies([
      ['Je legt een rij vierkantjes van lucifers. Eén vierkantje kost 4 lucifers, twee vierkantjes naast elkaar 7 en drie vierkantjes 10.', 'vierkantjes', 'lucifers', 3, 1],
      ['Je legt een rij driehoekjes van lucifers, om en om met de punt omhoog en omlaag. Eén driehoekje kost 3 lucifers, twee 5 en drie 7.', 'driehoekjes', 'lucifers', 2, 1],
      ['Tafels staan in een lange rij tegen elkaar. Aan 1 tafel passen 4 stoelen, aan 2 tafels 6 en aan 3 tafels 8.', 'tafels', 'stoelen', 2, 2],
      ['Rond een rij witte tegels leg je een rand van grijze tegels. Bij 1 witte tegel zijn er 8 grijze, bij 2 witte 10 en bij 3 witte 12.', 'witte tegels', 'grijze tegels', 2, 6]]);
    const a = p[3] * n + p[4], rij = [1, 2, 3].map(k => p[3] * k + p[4]);
    return { v: `${p[0]} Hoeveel ${p[2]} heb je nodig bij ${n} ${p[1]}?`, soort: 'getal', a, eenheid: p[2],
      hint: `Hoeveel ${p[2]} komen er bij elke stap bij?`,
      uitleg: [`Het patroon: ${rij.join(', ')}, ... steeds +${p[3]}.`, `Aantal ${p[2]} = ${p[3]} × aantal ${p[1]} + ${p[4]}.`, `${p[3]} × ${n} + ${p[4]} = ${a}.`] };
  });

  // ---------- D. Verbanden en statistiek ----------
  D('D.1', 'Diagrammen, grafieken en de termen daarbij', 'D', false, true, () => {
    const t = r(0, 2);
    if (t === 0) return { v: 'Je wilt laten zien welk deel van alle leerlingen met de fiets, de bus of lopend komt. Welk diagram past daar het best bij?', soort: 'mc', a: 'een cirkeldiagram', opties: schud(['een cirkeldiagram', 'een lijndiagram', 'een spreidingsdiagram', 'een boomdiagram']), hint: 'Het gaat om delen van een geheel.', uitleg: ['Een cirkeldiagram laat delen van een geheel zien.', 'Een lijndiagram gebruik je voor een verandering in de tijd. Een spreidingsdiagram toont het verband tussen twee getallen, een boomdiagram alle mogelijke uitkomsten.'], aanpak: 'Vraag je af wat je wilt laten zien. Delen van een geheel: cirkeldiagram. Verandering in de tijd: lijndiagram. Aantallen vergelijken: staafdiagram.' };
    const lijst = Array.from({ length: 7 }, () => r(4, 10)).sort((p, q) => p - q);
    if (t === 1) return { v: `Toetscijfers van zeven leerlingen: ${schud(lijst).join(', ')}. Wat is de mediaan?`, soort: 'getal', a: lijst[3], hint: 'Zet de getallen eerst op volgorde. De mediaan is het middelste getal.', uitleg: [`Op volgorde: ${lijst.join(', ')}.`, `Het middelste (vierde) getal is ${lijst[3]}.`], aanpak: 'Zet de getallen eerst op volgorde. De mediaan is het middelste getal: bij zeven getallen het vierde.' };
    const s = schud([7, 7, 7, 6, 8, 9, 5].map(x => x + kies([0, 1]) * 0)); return { v: `Toetscijfers: ${s.join(', ')}. Wat is de modus?`, soort: 'getal', a: 7, hint: 'De modus is de waarde die het vaakst voorkomt.', uitleg: ['7 komt drie keer voor, de andere cijfers één keer.', 'De modus is 7.'], aanpak: 'Tel hoe vaak elke waarde voorkomt. De modus is de waarde die het vaakst voorkomt.' };
  });
  D('D.2', 'Informatie uit grafieken en tabellen combineren', 'D', false, true, () => {
    const t = r(0, 1);
    if (t === 0) {
      const dagen = ['ma', 'di', 'wo', 'do', 'vr'], w = dagen.map(() => r(2, 10) * 10), i = r(0, 4); let j = (i + r(1, 4)) % 5; if (w[i] === w[j]) w[j] += 10;
      return { v: `De grafiek toont hoeveel leerlingen per dag de overblijf gebruiken. Hoeveel leerlingen meer waren er op ${['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'][w[i] >= w[j] ? i : j]} dan op ${['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'][w[i] >= w[j] ? j : i]}?` + staaf('Overblijf per dag', dagen, w, 'leerlingen'), soort: 'getal', a: Math.abs(w[i] - w[j]), hint: 'Lees beide staven af en trek ze van elkaar af.', uitleg: [`De staven zijn ${Math.max(w[i], w[j])} en ${Math.min(w[i], w[j])}.`, `Verschil: ${Math.abs(w[i] - w[j])}.`] };
    }
    const prijzen = [['schrift', kies([1.2, 1.5, 1.8])], ['pen', kies([0.8, 1.1, 1.3])], ['liniaal', kies([0.6, 0.9])]], ns = [r(20, 30), r(20, 30), r(10, 15)];
    const tot = rond(prijzen.reduce((s, p, i) => s + p[1] * ns[i], 0), 2);
    return { v: `Een leerkracht bestelt voor de klas ${ns[0]} schriften, ${ns[1]} pennen en ${ns[2]} linialen. Hoeveel kost de bestelling?` + tabel(['artikel', 'prijs per stuk'], prijzen.map(p => [p[0], euro(p[1])])), soort: 'getal', a: tot, eenheid: 'euro', hint: 'Reken per artikel aantal × prijs uit en tel alles op.', uitleg: [...prijzen.map((p, i) => `${ns[i]} × ${euro(p[1])} = ${euro(rond(p[1] * ns[i], 2))}`), `Samen ${euro(tot)}.`] };
  });
  D('D.3', 'Gegevens ordenen en presenteren', 'D', false, true, () => {
    const t = r(0, 1);
    if (t === 0) { const p = kies([15, 20, 25, 30, 35, 40, 45]); return { v: `In een cirkeldiagram hoort ${p}% bij de groep "lopend". Hoe groot is de hoek van dat deel?`, soort: 'getal', a: rond(p * 3.6), eenheid: '°', hint: 'De hele cirkel is 360°. 1% is dus 3,6°.', uitleg: [`${p}% van 360° = ${p} × 3,6°.`, `= ${nl(rond(p * 3.6))}°.`], aanpak: 'Een hele cirkel is 360° en dat is 100%. Reken via 1% = 3,6°.' }; }
    const vervoer = ['fiets', 'lopend', 'auto', 'bus'], n = vervoer.map(() => r(2, 9)), tot = n.reduce((s, x) => s + x, 0), k = r(0, 3);
    const pc = n[k] / tot * 100, heel = Math.abs(pc - Math.round(pc)) < 1e-9, is = heel ? '=' : '≈';
    return { v: `Een klas noteert hoe iedereen naar school komt. Welk percentage van de klas komt ${vervoer[k] === 'lopend' ? 'lopend' : 'met de ' + vervoer[k]}?${heel ? '' : ' Rond af op een heel getal.'}` + tabel(['vervoer', 'aantal'], vervoer.map((v, i) => [v, n[i]])), soort: 'getal', a: Math.round(pc), tol: heel ? 0 : 1, eenheid: '%', hint: 'Tel eerst het totaal. Deel het aantal door het totaal.', uitleg: [`Totaal: ${n.join(' + ')} = ${tot}.`, `${n[k]} : ${tot} ${is} ${nl(rond(n[k] / tot, 3))}.`, `${is} ${Math.round(pc)}%.`], aanpak: 'Tel eerst het totaal. Deel het aantal door het totaal en vermenigvuldig met 100.' };
  });
  D('D.4', 'Patronen en (woord)formules', 'D', false, true, () => {
    const t = r(0, 2);
    const c = kies([
      { wie: 'Een taxi', start: kies([3.5, 4, 2.95]), per: kies([1.8, 2.2, 2.5]), x: 'aantal kilometers', e: 'km', ding: 'rit', k: [6, 18] },
      { wie: 'Een fietsverhuur', start: kies([5, 7.5]), per: kies([2.5, 3, 3.5]), x: 'aantal uren', e: 'uur', ding: 'huur', k: [2, 9] },
      { wie: 'Een speeltuin', start: kies([20, 25, 30]), per: kies([6.5, 7.5, 8]), x: 'aantal kinderen', e: 'kinderen', ding: 'kinderfeest', k: [6, 14] }]);
    const zin = `${c.wie} rekent: prijs = ${euro(c.start)} + ${euro(c.per)} × ${c.x}.`;
    if (t === 0) { const k = r(c.k[0], c.k[1]); const a = rond(c.start + c.per * k, 2); return { v: `${zin} Wat kost een ${c.ding} van ${k} ${c.e}?`, soort: 'getal', a, eenheid: 'euro', hint: 'Vul het getal in de formule in. Eerst keer, dan plus.', uitleg: [`${euro(c.per)} × ${k} = ${euro(rond(c.per * k, 2))}.`, `${euro(c.start)} + ${euro(rond(c.per * k, 2))} = ${euro(a)}.`] }; }
    if (t === 1) { const k = r(c.k[0], c.k[1]); const p = rond(c.start + c.per * k, 2); return { v: `${zin} Een ${c.ding} kost ${euro(p)}. Hoeveel ${c.e} ${c.e === 'kinderen' ? 'waren er' : 'was het'}?`, soort: 'getal', a: k, eenheid: c.e, hint: 'Werk terug: haal eerst het vaste bedrag eraf.', uitleg: [`${euro(p)} − ${euro(c.start)} = ${euro(rond(p - c.start, 2))}.`, `${euro(rond(p - c.start, 2))} : ${euro(c.per)} = ${k}, dus ${k} ${c.e}.`] }; }
    const z = kies([6, 7, 8, 9, 11, 12]); return { v: `Voor een vierkant geldt: oppervlakte = zijde × zijde. Wat is de oppervlakte bij zijde ${z}?` + tabel(['zijde', '1', '2', '3', '4'], [['oppervlakte', '1', '4', '9', '16']]), soort: 'getal', a: z * z, aanpak: 'Vul het getal in de formule in. Kijk niet alleen naar de toename in de tabel: die wordt steeds groter.', hint: 'Dit verband is niet lineair: de toename wordt steeds groter.', uitleg: [`${z} × ${z} = ${z * z}.`, 'Fout is: steeds hetzelfde getal erbij tellen (bijvoorbeeld steeds 7), of zijde × 4 doen.'] };
  });
  D('D.5', 'Rekenen in verbandvraagstukken', 'D', false, true, () => {
    const c = kies([
      { v: kies([12, 15, 18, 20]), t: [0, 0.5, 1, 1.5, 2], f: [2.5, 3, 3.5], zin: 'een fietstocht met een constante snelheid', vr: d => `Na hoeveel uur heeft de fietser ${nl(d)} km gereden?`, kt: 'tijd (uur)', kg: 'afstand (km)', e: 'uur', een: 'km', per: 'in één uur' },
      { v: kies([4, 5, 6]), t: [0, 0.5, 1, 1.5, 2], f: [2.5, 3, 4.5], zin: 'een wandeling met een vast tempo', vr: d => `Na hoeveel uur heeft de wandelaar ${nl(d)} km gelopen?`, kt: 'tijd (uur)', kg: 'afstand (km)', e: 'uur', een: 'km', per: 'in één uur' },
      { v: kies([8, 10, 12, 15]), t: [0, 2, 4, 6, 8], f: [10, 12, 14], zin: 'een bad dat met een kraan wordt gevuld', vr: d => `Na hoeveel minuten zit er ${nl(d)} liter in het bad?`, kt: 'tijd (min)', kg: 'water (liter)', e: 'minuten', een: 'liter', per: 'in één minuut' },
      { v: kies([20, 25, 30]), t: [0, 1, 2, 3, 4], f: [5, 6, 7.5], zin: 'een printer die met een vaste snelheid print', vr: d => `Na hoeveel minuten heeft de printer ${nl(d)} pagina’s geprint?`, kt: 'tijd (min)', kg: 'pagina’s', e: 'minuten', een: 'pagina’s', per: 'in één minuut' }]);
    const d = rond(c.v * kies(c.f));
    return { v: `De tabel hoort bij ${c.zin}. ${c.vr(d)}${Number.isInteger(d / c.v) ? '' : ' Geef je antwoord als kommagetal.'}` + tabel([c.kt, ...c.t.map(u => nl(u))], [[c.kg, ...c.t.map(u => nl(c.v * u))]]), soort: 'getal', a: rond(d / c.v, 2), eenheid: c.e, hint: `Hoeveel ${c.een} is het ${c.per}?`, uitleg: [`${c.per[0].toUpperCase() + c.per.slice(1)}: ${c.v} ${c.een}.`, `${nl(d)} : ${c.v} = ${nl(rond(d / c.v, 2))} ${c.e}.`] };
  });

  // ---------- antwoord nakijken ----------
  function leesGetal(s) {
    s = String(s).trim().replace(/[€\s]/g, '').replace(/[−–]/g, '-').replace(/(%|°)$/, '');
    if (!s) return NaN;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  function nakijken(q, in1) {
    if (q.soort === 'mc') return in1 === q.a;
    if (q.soort === 'volgorde') return Array.isArray(in1) && in1.join('|') === q.a.join('|');
    if (q.soort === 'vakken') { if (!Array.isArray(in1) || in1.length !== q.a.length) return null; const u = q.a.map((v, i) => nakijken(Object.assign({ soort: 'getal' }, v), in1[i])); return u.includes(null) ? null : u.every(Boolean); }
    if (q.soort === 'getal') {
      // Een punt kan een duizendtalpunt (6.750) of een decimaalteken (0.423) zijn: beide lezingen tellen.
      const t = String(in1).trim();
      // Bij kg of liter kan 1.650 zowel 1,65 als 1650 betekenen: dan vragen we om het met een komma te schrijven.
      if (/^(kg|liter|l)$/.test(q.eenheid || '') && /^[1-9]\d{0,2}\.\d{3}$/.test(t.replace(/[\s]/g, ''))) return null;
      if (!q.exact && /^-?\d{1,3}(\.\d{3})+$/.test(t.replace(/[€\s]/g, '')) && /^-?\d+\.\d+$/.test(t.replace(/[€\s]/g, '')) && Math.abs(parseFloat(t.replace(/[€\s]/g, '')) - q.a) <= (q.tol || 1e-6)) return true;
      const x = leesGetal(in1); if (isNaN(x)) return null; if (q.exact) return rond(x, 6) === rond(q.a, 6) && (String(in1).split(/[,.]/)[1] || '').length === q.dec; return Math.abs(x - q.a) <= (q.tol || 1e-6) || (q.ook || []).some(w => Math.abs(x - w) <= 1e-6); }
    if (q.soort === 'tijd') { const m = String(in1).trim().match(/^(\d{1,2})[:.](\d{2})$/); if (!m) return null; return +m[1] === q.a[0] && +m[2] === q.a[1]; }
    if (q.soort === 'punt') { const m = String(in1).replace(/[−–]/g, '-').replace(/\s/g, '').match(/^\(?(-?\d+)[;,](-?\d+)\)?$/); if (!m) return null; return +m[1] === q.a[0] && +m[2] === q.a[1]; }
    if (q.soort === 'breuk') { const m = String(in1).replace(/\s/g, '').match(/^(\d+)\/(\d+)$/); if (!m) return null; const t = +m[1], n = +m[2]; if (!n) return false; if (t * q.a[1] !== n * q.a[0]) return false; return q.eenvoudig ? ggd(t, n) === 1 : true; }
    return false;
  }
  function antwoordTekst(q) {
    if (q.soort === 'getal') { if (q.eenheid === 'euro') return Math.abs(q.a) < 1e6 ? euro(q.a) : '€ ' + nl(q.a); return nl(q.a, q.exact ? q.dec : undefined) + (q.eenheid ? (/^(%|°)$/.test(q.eenheid) ? '' : ' ') + q.eenheid : ''); }
    if (q.soort === 'tijd') return `${q.a[0]}:${String(q.a[1]).padStart(2, '0')}`;
    if (q.soort === 'punt') return `(${nl(q.a[0])}, ${nl(q.a[1])})`;
    if (q.soort === 'breuk') { const g = ggd(q.a[0], q.a[1]); return `${q.a[0]}/${q.a[1]}` + (g > 1 ? ` (= ${q.a[0] / g}/${q.a[1] / g})` : ''); }
    if (q.soort === 'volgorde') return q.a.join(' ; ');
    if (q.soort === 'vakken') return q.a.map(v => `${v.label.toLowerCase()}: ${antwoordTekst(Object.assign({ soort: 'getal' }, v))}`).join('; ');
    return q.a;
  }
  // ---------- Toetsniveau 3F: opgaven in meer stappen (niveau 3 "toetsklaar" en de proeftoets) ----------
  // Zoals in de Cito-handreiking 3.1: een tussenstap, gegevens combineren of mogelijkheden tellen.
  const F3 = {};
  F3['A.1'] = () => {
    if (r(0, 1) === 0) {
      const t0 = kies([-12, -10, -8.5]), s = kies([0.5, 1, 1.5]), h1 = r(12, 14), d = kies([1, 1.5, 2]), h2 = h1 + r(2, 4), ams = kies([2.5, 4, 5.5, 7]);
      const top = rond(t0 + (h1 - 6) * s), oslo = rond(top - (h2 - h1) * d), a = rond(Math.abs(ams - oslo));
      const ws = v => v < 0 ? '(' + nl(v) + ')' : nl(v);
      return { v: `In Oslo is het om 6 uur 's ochtends ${nl(t0)} °C. Tot ${h1} uur stijgt de temperatuur daar elk uur ${nl(s)} °C. Daarna daalt hij elk uur ${nl(d)} °C. In Amsterdam is het om ${h2} uur ${nl(ams)} °C. Hoeveel graden verschilt de temperatuur in de twee steden om ${h2} uur?`, soort: 'getal', a, eenheid: '°C',
        hint: `Hoe warm is het om ${h1} uur in Oslo? En om ${h2} uur?`,
        uitleg: [`Oslo, van 6 tot ${h1} uur: ${h1 - 6} × ${nl(s)} = ${nl(rond((h1 - 6) * s))} °C erbij, dus ${nl(t0)} + ${nl(rond((h1 - 6) * s))} = ${nl(top)} °C.`, `Van ${h1} tot ${h2} uur: ${h2 - h1} × ${nl(d)} = ${nl(rond((h2 - h1) * d))} °C eraf, dus ${nl(oslo)} °C.`, `Verschil: ${nl(Math.max(ams, oslo))} − ${ws(Math.min(ams, oslo))} = ${nl(a)} °C. In ${ams > oslo ? 'Amsterdam' : 'Oslo'} is het warmer.`] };
    }
    // Verzonnen bedragen; grote getallen met miljard en miljoen.
    let mld, mln, dagen, per, a;
    do { mld = kies([10.5, 11.2, 12, 12.6, 14.4]); mln = kies([1.2, 1.4, 1.5, 1.6]); dagen = kies([180, 200]); per = mld * 1e9 / (mln * 1e6); a = per / dagen; } while (Math.abs(per - Math.round(per)) > 1e-6 || Math.abs(a * 100 - Math.round(a * 100)) > 1e-6);
    return { v: `Een land geeft in een jaar ${nl(mld)} miljard euro uit aan het basisonderwijs. Er zitten ${nl(mln)} miljoen kinderen op de basisschool. Een schooljaar heeft ${dagen} schooldagen. Hoeveel euro is dat per kind per schooldag? (De bedragen zijn verzonnen.)`, soort: 'getal', a: rond(a, 2), eenheid: 'euro', tol: 0.005,
      hint: 'Hoeveel nullen heeft een miljard, en hoeveel een miljoen?',
      uitleg: [`${nl(mld)} miljard = ${nl(mld * 1e9)} euro; ${nl(mln)} miljoen = ${nl(mln * 1e6)} kinderen.`, `Per kind per jaar: ${nl(mld * 1e9)} : ${nl(mln * 1e6)} = ${euro(per)}.`, `Per schooldag: ${euro(per)} : ${dagen} = ${euro(rond(a, 2))}.`] };
  };
  F3['A.3'] = () => {
    let ll, per, doos, tot, a;
    do { ll = r(380, 620); per = kies([3, 4, 5]); doos = kies([24, 25, 36, 50]); tot = ll * per; } while (tot % doos === 0);
    a = Math.ceil(tot / doos) * doos - tot;
    return { v: `Een school met ${ll} leerlingen bestelt voor elke leerling ${per} schriften. De schriften worden alleen per doos van ${doos} geleverd. De school bestelt zo weinig mogelijk dozen. Hoeveel schriften blijven er over?`, soort: 'getal', a, eenheid: a === 1 ? 'schrift' : 'schriften',
      hint: 'Hoeveel schriften zijn er nodig? Is een deel van een doos genoeg?',
      uitleg: [`${ll} × ${per} = ${nl(tot)} schriften nodig.`, `${nl(tot)} : ${doos} ≈ ${nl(rond(tot / doos, 2))}, dus ${Math.ceil(tot / doos)} dozen: ${Math.ceil(tot / doos)} × ${doos} = ${nl(Math.ceil(tot / doos) * doos)} schriften.`, `Over: ${nl(Math.ceil(tot / doos) * doos)} − ${nl(tot)} = ${a} ${a === 1 ? 'schrift' : 'schriften'}.`] };
  };
  F3['A.4'] = () => {
    const k = kies([12, 13, 14, 15, 20]), w = kies([[64, 8], [81, 9], [100, 10], [121, 11], [144, 12]]), m = kies([2, 3, 4]), p = kies([2, 3, 4, 5]);
    const bin = w[1] + p * p, a = k * k - m * bin;
    return { v: `Bereken zonder rekenmachine: ${k}² − ${m} × (√${w[0]} + ${p}²)`, soort: 'getal', a, alleen2: true,
      hint: 'Eerst wat tussen haakjes staat, dan kwadraten en wortels, dan keer, en als laatste min.',
      uitleg: [`Tussen haakjes: √${w[0]} = ${w[1]} en ${p}² = ${p * p}, samen ${bin}.`, `${m} × ${bin} = ${m * bin}.`, `${k}² = ${k * k}.`, `${k * k} − ${m * bin} = ${nl(a)}.`] };
  };
  F3['A.5'] = () => {
    let n, g, doel, a;
    do { n = kies([3, 4, 5]); g = kies([5.8, 6, 6.2, 6.5, 6.8]); doel = rond(g + kies([0.2, 0.3, 0.4, 0.5])); a = rond(doel * (n + 1) - g * n); } while (a > 10 || a < 5.5);
    return { v: `Een student heeft ${n} toetsen gemaakt. Haar gemiddelde is ${nl(g, 1)}. Welk cijfer moet ze voor de volgende toets halen om gemiddeld een ${nl(doel, 1)} te staan? Alle toetsen tellen even zwaar.`, soort: 'getal', a,
      hint: 'Reken met totalen: hoeveel punten heeft ze nu samen, en hoeveel moet het na de volgende toets zijn?',
      uitleg: [`Nu samen: ${n} × ${nl(g, 1)} = ${nl(rond(g * n))} punten.`, `Nodig na ${n + 1} toetsen: ${n + 1} × ${nl(doel, 1)} = ${nl(rond(doel * (n + 1)))} punten.`, `${nl(rond(doel * (n + 1)))} − ${nl(rond(g * n))} = ${nl(a)}.`] };
  };
  F3['B.3'] = () => {
    // Prijzen met hooguit één decimaal en gewichten in hele 100 g: elk bedrag komt uit op hele centen.
    const w1 = kies([300, 400, 600, 700]), p1 = kies([14.5, 15.2, 15.9]), p2 = kies([22.8, 24.5, 25.9]), bt = kies([20, 25, 30]);
    const c1 = Math.round(w1 / 100 * p1 * 10), rest = bt * 100 - c1, a = Math.floor(rest / (p2 * 100) * 1000);
    return { v: `Bij de kaasboer kost jonge kaas ${euro(p1)} per kilo en oude kaas ${euro(p2)} per kilo. Je hebt € ${bt},00. Je koopt eerst ${w1} gram jonge kaas. Hoeveel gram oude kaas kun je nog kopen van het geld dat over is? Rond af op hele grammen naar beneden.`, soort: 'getal', a, eenheid: 'gram',
      hint: 'Hoeveel geld heb je nog na de jonge kaas? Wat kost 1 gram oude kaas?',
      uitleg: [`${w1} gram = ${nl(w1 / 1000)} kg: ${nl(w1 / 1000)} × ${euro(p1)} = ${euro(c1 / 100)}.`, `Over: € ${bt},00 − ${euro(c1 / 100)} = ${euro(rest / 100)}.`, `${euro(rest / 100)} : ${euro(p2)} ≈ ${nl(rond(rest / (p2 * 100), 4))} kg ≈ ${nl(rond(rest / (p2 * 100) * 1000, 1))} gram; naar beneden: ${a} gram.`] };
  };
  F3['B.5'] = () => {
    if (r(0, 1) === 0) {
      const siroop = kies([500, 600, 750, 1000]), x = kies([4, 5, 6, 7, 9]), glas = kies([200, 250]); const tot = siroop * (x + 1), a = Math.floor(tot / glas);
      return { v: `Je hebt een fles met ${siroop} ml siroop. Je maakt ranja met siroop en water in de verhouding 1 : ${x}. Hoeveel glazen van ${glas} ml kun je helemaal vullen als je alle siroop gebruikt?`, soort: 'getal', a, eenheid: 'glazen',
        hint: 'Hoeveel ml ranja wordt het in totaal?',
        uitleg: [`Bij 1 deel siroop horen ${x} delen water: samen ${x + 1} delen.`, `Ranja: ${x + 1} × ${siroop} = ${nl(tot)} ml.`, `${nl(tot)} : ${glas} = ${nl(rond(tot / glas, 2))}${tot % glas ? `, dus ${a} volle glazen` : ' glazen'}.`] };
    }
    const p = kies([4, 6]), g = kies([300, 360, 420]), k = kies([24, 28, 32]), f = kies([[1, 2, 'een halve'], [3, 4, 'driekwart']]); const a = g / p * k * f[0] / f[1];
    return { v: `Een recept voor ${p} personen gebruikt ${g} gram pasta. Je kookt voor ${k} kinderen. Een kind eet ${f[2]} portie van een volwassene. Hoeveel gram pasta heb je nodig?`, soort: 'getal', a, eenheid: 'gram', alleen2: true,
      hint: 'Hoeveel pasta krijgt één persoon?',
      uitleg: [`1 persoon: ${g} : ${p} = ${nl(g / p)} gram.`, `1 kind: ${f[0]}/${f[1]} × ${nl(g / p)} = ${nl(rond(g / p * f[0] / f[1]))} gram.`, `${k} kinderen: ${k} × ${nl(rond(g / p * f[0] / f[1]))} = ${nl(a)} gram.`] };
  };
  F3['B.6'] = () => {
    const [a, b] = kies([[1, 3], [2, 5], [1, 4], [3, 8], [2, 7]]), [c, d] = kies([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]);
    const T = (b - a) * (d - c), N = b * d, g = ggd(T, N);
    return { v: `Van een rol stof gebruikt een juf ${a}/${b} voor gordijnen. Van wat overblijft, gebruikt ze ${c}/${d} voor kussens. Welk deel van de hele rol is daarna nog over? Geef je antwoord als breuk.`, soort: 'breuk', a: [T / g, N / g],
      hint: 'Welk deel van de rol is er na de gordijnen nog?',
      uitleg: [`Na de gordijnen is ${b - a}/${b} over.`, `Daarvan blijft ${d - c}/${d} over na de kussens.`, `${d - c}/${d} × ${b - a}/${b} = ${T}/${N}${g > 1 ? ` = ${T / g}/${N / g}` : ''}.`] };
  };
  F3['B.7'] = () => {
    if (r(0, 1) === 0) {
      const ex = kies([40, 50, 60, 80, 120, 150]), inc = rond(ex * 1.21, 2);
      return { v: `Een rekenmethode kost ${euro(inc)}, inclusief 21% btw. Hoeveel kost de methode zonder btw?`, soort: 'getal', a: ex, eenheid: 'euro',
        hint: 'Hoeveel procent van de prijs zonder btw is de prijs met btw?',
        uitleg: ['Zonder btw = 100%, met btw = 121%.', `1% = ${euro(inc)} : 121 = ${euro(rond(inc / 121, 4))}.`, `100% = ${euro(ex)}.`] };
    }
    const p1 = kies([10, 20, 25, 30]), p2 = kies([10, 20, 50]); const a = rond(100 - (100 - p1) * (100 - p2) / 100);
    return { v: `Een winkel geeft ${p1}% korting. Aan de kassa krijg je nog eens ${p2}% korting op de nieuwe prijs. Hoeveel procent korting heb je in totaal gekregen?`, soort: 'getal', a, eenheid: '%',
      hint: 'Wat betaal je van € 100 na de eerste korting?',
      uitleg: [`Stel de prijs is € 100. Na ${p1}% korting: ${euro(100 - p1)}.`, `${p2}% van ${euro(100 - p1)} is ${euro(rond((100 - p1) * p2 / 100, 2))}; je betaalt ${euro(rond((100 - p1) * (100 - p2) / 100, 2))}.`, `Totale korting: ${nl(a)}%, dus niet ${p1 + p2}%.`] };
  };
  F3['B.9'] = () => {
    const [a, b] = kies([[3, 8], [2, 5], [3, 4], [1, 4], [5, 8]]), p = kies([20, 40, 60]); const x = rond(a / b * p);
    return { v: `Van alle leerlingen van een school komt ${a}/${b} met de fiets. Van de fietsers fietst ${p}% langer dan een kwartier. Hoeveel procent van alle leerlingen fietst langer dan een kwartier?`, soort: 'getal', a: x, eenheid: '%', alleen2: true,
      hint: `Welk deel van alle leerlingen zijn de fietsers, in procenten?`,
      uitleg: [`${a}/${b} = ${nl(rond(a / b * 100, 1))}%.`, `${p}% daarvan: ${p / 100 === 0.2 ? '0,2' : nl(p / 100)} × ${nl(rond(a / b * 100, 1))} = ${nl(x)}%.`] };
  };
  F3['B.10'] = () => {
    if (r(0, 1) === 0) {
      const oud = kies([40, 45, 60, 75, 80, 120]), p = kies([20, 25, 50]), nw = rond(oud * (100 + p) / 100, 2);
      return { v: `Na een prijsstijging van ${p}% kost een schoolreisje ${euro(nw)} per leerling. Wat kostte het reisje vóór de stijging?`, soort: 'getal', a: oud, eenheid: 'euro',
        hint: 'Hoeveel procent van de oude prijs is de nieuwe prijs?',
        uitleg: [`${euro(nw)} is ${100 + p}%.`, `1% = ${euro(nw)} : ${100 + p} = ${euro(rond(nw / (100 + p), 4))}.`, `100% = ${euro(oud)}.`] };
    }
    // Alleen combinaties met een heel aantal bomen: geen afronding nodig.
    let b, p, j, x, st;
    do { b = kies([400, 500, 800, 1000, 1200, 2000]); p = kies([5, 10, 15, 20]); j = kies([2, 3]); x = b; st = []; for (let i = 1; i <= j; i++) { const nx = rond(x * (1 + p / 100), 6); st.push(`Na ${i} jaar: ${nl(x)} × ${nl(1 + p / 100)} = ${nl(nx)}.`); x = nx; } } while (Math.abs(x - Math.round(x)) > 1e-6);
    return { v: `Een gemeente heeft ${nl(b)} bomen. Elk jaar komen er ${p}% bij, gerekend over het aantal van dat moment. Hoeveel bomen zijn er na ${j} jaar?`, soort: 'getal', a: Math.round(x), eenheid: 'bomen',
      hint: 'Over welk aantal neem je in het tweede jaar het percentage?',
      uitleg: st };
  };
  F3['B.11'] = () => {
    const t = r(0, 2);
    if (t === 0) {
      const s = kies([4, 5, 6, 8, 9, 10]); const n = 6 - Math.abs(7 - s), g = ggd(n, 36);
      return { v: `Je gooit met twee gewone dobbelstenen en telt de ogen op. Hoe groot is de kans dat je samen ${s} gooit? Geef je antwoord als breuk.`, soort: 'breuk', a: [n / g, 36 / g],
        hint: 'Bekijk alle uitkomsten (6 × 6). Let op: 2 en 3 is een andere uitkomst dan 3 en 2.',
        uitleg: ['Twee dobbelstenen: 6 × 6 = 36 uitkomsten, allemaal even waarschijnlijk.', `Samen ${s}: ${Array.from({ length: 6 }, (_, i) => i + 1).filter(x => s - x >= 1 && s - x <= 6).map(x => `${x}+${s - x}`).join(', ')}, dat zijn ${n} uitkomsten.`, `Kans = ${n}/36${g > 1 ? ` = ${n / g}/${36 / g}` : ''}.`] };
    }
    if (t === 1) {
      const s = kies([8, 9, 10]); let n = 0; for (let x = 1; x <= 6; x++) for (let y = 1; y <= 6; y++) if (x + y > s) n++; const g = ggd(n, 36);
      return { v: `Je gooit met twee gewone dobbelstenen en telt de ogen op. Hoe groot is de kans dat je samen meer dan ${s} gooit? Geef je antwoord als breuk.`, soort: 'breuk', a: [n / g, 36 / g],
        hint: 'Bekijk alle uitkomsten (6 × 6). Welke sommen zijn groter dan ' + s + '?',
        uitleg: ['Twee dobbelstenen: 6 × 6 = 36 uitkomsten.', `Meer dan ${s}: ${Array.from({ length: 12 - s }, (_, i) => s + 1 + i).map(t2 => `som ${t2}: ${6 - Math.abs(7 - t2)}`).join(', ')}; samen ${n} uitkomsten.`, `Kans = ${n}/36${g > 1 ? ` = ${n / g}/${36 / g}` : ''}.`] };
    }
    return { v: 'Je gooit met twee gewone dobbelstenen. Hoe groot is de kans dat er minstens één zes bij zit? Geef je antwoord als breuk.', soort: 'breuk', a: [11, 36],
      hint: 'Bekijk alle uitkomsten (6 × 6). Bij hoeveel uitkomsten zit er géén zes bij?',
      uitleg: ['Twee dobbelstenen: 6 × 6 = 36 uitkomsten.', 'Zonder zes: 5 × 5 = 25 uitkomsten.', 'Minstens één zes: 36 − 25 = 11 uitkomsten, kans = 11/36.'] };
  };
  F3['C.2'] = () => {
    let l, b, h, kr, lit;
    do { l = kies([50, 60, 75, 80, 100, 120]); b = kies([30, 40, 50]); h = kies([20, 25, 30, 35, 40, 45]); kr = kies([4, 5, 6, 8, 9, 10, 12, 15]); lit = l * b * h / 1000; } while (lit % kr);
    const a = lit / kr;
    return { v: `Een bak voor de schooltuin is binnen ${l} cm lang, ${b} cm breed en ${h} cm hoog. Je vult hem met een kraan die ${kr} liter per minuut geeft. Hoeveel minuten duurt het tot de bak vol is?`, soort: 'getal', a, eenheid: 'minuten', alleen2: true,
      hint: 'Hoeveel liter past erin? Denk eraan: 1 liter = 1 dm³.',
      uitleg: [`In dm: ${nl(l / 10)} × ${nl(b / 10)} × ${nl(h / 10)} = ${nl(lit)} dm³ = ${nl(lit)} liter.`, `${nl(lit)} : ${kr} = ${nl(a)} minuten.`] };
  };
  F3['C.3'] = () => {
    const soortC3 = r(0, 2);
    if (soortC3 === 1) {
      // Eerst een tijd met een snelheid, daarna een afstand met een andere snelheid.
      let t1, v1, d2, v2, d1, t2, a;
      do { t1 = kies([20, 30, 40, 45]); v1 = kies([60, 72, 75, 80, 90]); d2 = kies([5, 6, 8, 9, 10, 12, 15]); v2 = kies([30, 36, 40, 45, 50]); d1 = v1 * t1 / 60; t2 = d2 / v2 * 60; a = (d1 + d2) / ((t1 + t2) / 60); }
      while (d1 % 1 || t2 % 1 || Math.abs(a - Math.round(a)) > 1e-9 || a === (v1 + v2) / 2);
      return { v: `Een bus rijdt eerst ${t1} minuten over de snelweg met ${v1} km per uur. Daarna rijdt hij nog ${d2} km door de stad met ${v2} km per uur. Wat is de gemiddelde snelheid over de hele rit?`, soort: 'getal', a: Math.round(a), eenheid: 'km/u',
        hint: 'Hoeveel km rijdt de bus in totaal, en hoeveel minuten doet hij erover?',
        uitleg: [`Snelweg: ${t1} minuten met ${v1} km/u is ${v1} × ${t1} : 60 = ${nl(d1)} km.`, `Stad: ${d2} km met ${v2} km/u duurt ${d2} : ${v2} × 60 = ${t2} minuten.`, `Samen ${nl(d1 + d2)} km in ${t1 + t2} minuten.`, `${nl(d1 + d2)} : ${t1 + t2} × 60 = ${Math.round(a)} km/u.`, `Let op: dat is niet (${v1} + ${v2}) : 2 = ${nl((v1 + v2) / 2)}.`], vsn: [v1, v2] };
    }
    if (soortC3 === 0) {
      // Twee even lange delen met verschillende snelheden: het gemiddelde is dan niet het gemiddelde van de twee snelheden.
      let d, v1, v2, t1, t2, a;
      do { d = kies([12, 15, 18, 20, 24, 30, 36, 40]); v1 = kies([60, 70, 72, 75, 80, 90]); v2 = kies([30, 36, 40, 45, 48, 50]); t1 = d / v1 * 60; t2 = d / v2 * 60; a = 2 * d / ((t1 + t2) / 60); }
      while (v1 === v2 || t1 !== Math.round(t1) || t2 !== Math.round(t2) || Math.abs(a - Math.round(a)) > 1e-9 || a === (v1 + v2) / 2);
      return { v: `Een bus rijdt ${d} km over de dijk met een snelheid van ${v1} km per uur. Daarna rijdt hij nog ${d} km door de stad met ${v2} km per uur. Wat is de gemiddelde snelheid over de hele rit?`, soort: 'getal', a: Math.round(a), eenheid: 'km/u',
        hint: 'Hoe lang doet de bus over elk deel?',
        uitleg: [`Eerste deel: ${d} km met ${v1} km/u duurt ${d} : ${v1} × 60 = ${t1} minuten. Tweede deel: ${d} : ${v2} × 60 = ${t2} minuten.`, `Samen ${2 * d} km in ${t1 + t2} minuten.`, `${2 * d} : ${t1 + t2} × 60 = ${Math.round(a)} km/u.`, `Let op: dat is niet (${v1} + ${v2}) : 2 = ${nl((v1 + v2) / 2)}, want de bus rijdt langer met de lage snelheid.`], vsn: [v1, v2] };
    }
    const z = kies([15, 18, 20]), pr = kies([1.85, 1.95, 2.05]), lit = kies([30, 36, 40, 45]); const bedrag = rond(lit * pr, 2), a = lit * z;
    return { v: `Een auto rijdt 1 op ${z}: met 1 liter benzine kom je ${z} km ver. Een liter benzine kost ${euro(pr)}. Je tankt voor ${euro(bedrag)}. Hoeveel kilometer kun je met die benzine rijden?`, soort: 'getal', a, eenheid: 'km', alleen2: true,
      hint: 'Hoeveel liter heb je voor dat bedrag getankt?',
      uitleg: [`${euro(bedrag)} : ${euro(pr)} = ${lit} liter.`, `${lit} × ${z} = ${nl(a)} km.`] };
  };
  F3['C.4'] = () => {
    let s, cm, v, km, a;
    do { s = kies([25000, 50000]); cm = kies([12, 15, 18, 20, 24]); v = kies([12, 15, 18, 20]); km = rond(cm * s / 100000, 3); a = km / v * 60; } while (Math.abs(a - Math.round(a)) > 1e-9);
    return { v: `Op een kaart met schaal 1 : ${nl(s)} is een fietsroute ${cm} cm lang. Je fietst ${v} km per uur. Hoeveel minuten ben je onderweg?`, soort: 'getal', a: Math.round(a), eenheid: 'minuten',
      hint: 'Hoe lang is de route in het echt, in kilometers?',
      uitleg: [`1 cm op de kaart is ${nl(s)} cm = ${nl(s / 100000)} km.`, `${cm} cm is ${cm} × ${nl(s / 100000)} = ${nl(km)} km.`, `${v} km per uur is ${v} km in 60 minuten; ${nl(km)} km duurt ${nl(km)} : ${v} × 60 = ${Math.round(a)} minuten.`] };
  };
  F3['C.9'] = () => {
    const tt = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
    if (r(0, 1) === 0) {
      let n, les, p1, p2; do { n = kies([4, 5, 6, 7, 8]); les = kies([30, 40, 45, 50, 60]); p1 = kies([10, 15, 20]); p2 = kies([25, 30, 40, 45, 60]); } while ((n * les + p1 + p2) % 60 < 2); const start = kies([8 * 60 + 15, 8 * 60 + 20, 8 * 60 + 30, 8 * 60 + 45]);
      const eind = start + n * les + p1 + p2;
      return { v: `De laatste les van een schooldag is om ${tt(eind)} afgelopen. Die dag waren er ${n} lessen van ${les} minuten, een kleine pauze van ${p1} minuten en een middagpauze van ${p2} minuten. De lessen en pauzes volgen zonder tussentijd op elkaar. Hoe laat begon de eerste les?`, soort: 'tijd', a: [Math.floor(start / 60), start % 60],
        hint: 'Hoeveel tijd zit er tussen het begin en het einde van de dag?',
        uitleg: [`Lessen: ${n} × ${les} = ${n * les} minuten. Pauzes: ${p1} + ${p2} = ${p1 + p2} minuten.`, `Samen ${n * les + p1 + p2} minuten = ${Math.floor((n * les + p1 + p2) / 60)} uur en ${(n * les + p1 + p2) % 60} minuten.`, `Terugrekenen: ${tt(eind)} − die tijd = ${tt(start)}.`] };
    }
    const v = kies([[8, 40], [9, 10], [9, 25]]); let du, pz; do { du = kies([[1.75, 105], [2.25, 135], [2.8, 168], [2.75, 165], [3.2, 192], [3.4, 204], [2.4, 144], [4.15, 249]]); pz = kies([15, 20, 25, 35, 40]); } while ((du[1] + pz) % 60 < 2);
    const eind = v[0] * 60 + v[1] + du[1] + pz;
    return { v: `Een schoolreis begint om ${v[0]}:${String(v[1]).padStart(2, '0')}. De bus rijdt in totaal ${nl(du[0])} uur en onderweg is er ${pz} minuten pauze. Hoe laat is de bus op de plaats van bestemming?`, soort: 'tijd', a: [Math.floor(eind / 60), eind % 60],
      hint: `Hoeveel minuten is ${nl(du[0])} uur?`,
      uitleg: [`${nl(du[0])} uur = ${nl(du[0])} × 60 = ${du[1]} minuten.`, `Met pauze: ${du[1]} + ${pz} = ${du[1] + pz} minuten = ${Math.floor((du[1] + pz) / 60)} uur en ${(du[1] + pz) % 60} minuten.`, `${v[0]}:${String(v[1]).padStart(2, '0')} + die tijd = ${tt(eind)}.`] };
  };
  F3['C.10'] = () => {
    if (r(0, 1) === 0) {
      const l = kies([20, 24, 30]), b = kies([12, 15, 18]), d = kies([4, 6]); const cirkel = Math.PI * (d / 2) * (d / 2), a = Math.round(l * b - cirkel);
      return { v: `Een schoolplein is een rechthoek van ${l} m bij ${b} m. In het midden ligt een rond plantvak met een middellijn van ${d} m. De rest wordt betegeld. Hoeveel m² wordt er betegeld? Rond af op een hele m². Gebruik oppervlakte cirkel = π × straal × straal.`, soort: 'getal', a, eenheid: 'm²', tol: 0.5,
        hint: 'Welke oppervlakte haal je van de rechthoek af? Let op: de straal is de helft van de middellijn.',
        uitleg: [`Rechthoek: ${l} × ${b} = ${l * b} m².`, `Straal ${nl(d / 2)} m; cirkel: π × ${nl(d / 2)} × ${nl(d / 2)} ≈ ${nl(rond(cirkel, 2))} m².`, `${l * b} − ${nl(rond(cirkel, 2))} ≈ ${a} m².`] };
    }
    const l = kies([30, 40, 50]), b = kies([10, 12, 20]); const half = Math.PI * (b / 2) * (b / 2) / 2, a = Math.round(l * b + 2 * half);
    return { v: `Een speelveld bestaat uit een rechthoek van ${l} m bij ${b} m, met aan beide korte kanten een halve cirkel. De middellijn van elke halve cirkel is ${b} m. Wat is de oppervlakte van het hele veld? Rond af op een hele m². Gebruik oppervlakte cirkel = π × straal × straal.`, soort: 'getal', a, eenheid: 'm²', tol: 0.5,
      hint: 'Twee halve cirkels samen vormen één hele cirkel.',
      uitleg: [`Rechthoek: ${l} × ${b} = ${l * b} m².`, `Twee halve cirkels = één cirkel met straal ${nl(b / 2)} m: π × ${nl(b / 2)} × ${nl(b / 2)} ≈ ${nl(rond(2 * half, 2))} m².`, `Samen ≈ ${nl(rond(l * b + 2 * half, 2))}, afgerond ${a} m².`] };
  };
  F3['C.11'] = () => {
    const d = kies([6, 8, 10]), af = kies([1.5, 2, 2.5]); const om = Math.PI * d, a = Math.ceil(om / af);
    return { v: `Om een rond zwembadje met een middellijn van ${d} m komt een hekje. Om de ${nl(af)} m (of minder) moet een paaltje staan. Hoeveel paaltjes zijn er minstens nodig? Gebruik omtrek cirkel = π × middellijn.`, soort: 'getal', a, eenheid: 'paaltjes',
      hint: 'Wat is de omtrek? Rond je daarna naar boven of naar beneden af?',
      uitleg: [`Omtrek: π × ${d} ≈ ${nl(rond(om, 2))} m.`, `${nl(rond(om, 2))} : ${nl(af)} ≈ ${nl(rond(om / af, 2))}.`, `Bij een rondje is het aantal paaltjes gelijk aan het aantal stukken; naar boven afronden: ${a} paaltjes.`] };
  };
  F3['C.12'] = () => {
    const rr = kies([5, 6, 8]), h = kies([20, 25, 30]), gl = kies([200, 250]); const ml = Math.PI * rr * rr * h, a = Math.floor(ml / gl);
    return { v: `Een cilindervormige kan is binnen ${h} cm hoog en heeft een straal van ${rr} cm. Hoeveel glazen van ${gl} ml kun je helemaal vullen met een volle kan? Gebruik inhoud cilinder = π × straal × straal × hoogte.`, soort: 'getal', a, eenheid: 'glazen',
      hint: 'Reken de inhoud uit in cm³. 1 cm³ = 1 ml.',
      uitleg: [`π × ${rr} × ${rr} × ${h} ≈ ${nl(rond(ml, 1))} cm³ = ${nl(rond(ml, 1))} ml.`, `${nl(rond(ml, 1))} : ${gl} ≈ ${nl(rond(ml / gl, 2))}.`, `Helemaal vullen, dus naar beneden afronden: ${a} glazen.`] };
  };
  F3['C.13'] = () => {
    const k = kies([2, 3, 10]), l = kies([2, 3, 5]);
    return { v: `Een kleine doos heeft een inhoud van ${l} liter. Een grote doos heeft dezelfde vorm, maar elke lengte is ${k} keer zo groot. Wat is de inhoud van de grote doos?`, soort: 'getal', a: l * k * k * k, eenheid: 'liter',
      hint: 'Wat gebeurt er met de inhoud als alleen de lengte ' + k + ' keer zo groot wordt? En als ook de breedte en de hoogte groter worden?',
      uitleg: [`De inhoud wordt ${k} × ${k} × ${k} = ${k * k * k} keer zo groot.`, `${l} × ${k * k * k} = ${nl(l * k * k * k)} liter.`] };
  };
  F3['D.4'] = () => {
    const t = r(0, 2);
    if (t === 0) {
      let c, f, rome;
      do { c = kies([15, 20, 25, 30]); f = rond(1.8 * c + 32); rome = c + kies([-6, -4, 3, 5, 8]); } while (rome === c);
      const a = Math.abs(rome - c), warm = rome > c ? 'Rome' : 'New York';
      return { v: `Je rekent graden Celsius om naar graden Fahrenheit met: F = 1,8 × C + 32. In New York is het ${nl(f)} °F, in Rome is het ${rome} °C. Hoeveel graden Celsius is het verschil tussen de twee steden?`, soort: 'getal', a, eenheid: '°C',
        hint: 'Je kunt alleen vergelijken als beide temperaturen in dezelfde eenheid staan.',
        uitleg: [`New York terugrekenen: ${nl(f)} − 32 = ${nl(rond(f - 32))}, en ${nl(rond(f - 32))} : 1,8 = ${c} °C.`, `Verschil: ${Math.max(rome, c)} − ${Math.min(rome, c)} = ${a} °C. In ${warm} is het warmer.`] };
    }
    if (t === 1) { const c = kies([-10, -5, 5, 10, 25, 35]); const f = rond(1.8 * c + 32);
      return { v: `Je rekent graden Celsius om naar graden Fahrenheit met: F = 1,8 × C + 32. In Chicago is het ${nl(f)} °F. Hoeveel graden Celsius is dat?`, soort: 'getal', a: c, eenheid: '°C',
        hint: 'Welke C geeft in de formule dit getal? Werk de formule van achter naar voren terug.',
        uitleg: [`${nl(f)} − 32 = ${nl(rond(f - 32))}.`, `${nl(rond(f - 32))} : 1,8 = ${nl(c)} °C.`] }; }
    const pat = kies([{ f: n => n * n + 1, z: 'n × n + 1' }, { f: n => n * (n + 1), z: 'n × (n + 1)' }, { f: n => n * n + 2 * n, z: 'n × n + 2 × n' }]); const m = kies([10, 12, 15, 20]);
    return { v: `Een tegelpatroon groeit zo:` + tabel(['figuur', '1', '2', '3', '4'], [['aantal tegels', ...[1, 2, 3, 4].map(n => String(pat.f(n)))]]) + `De toename wordt steeds groter. Hoeveel tegels heeft figuur ${m}?`, soort: 'getal', a: pat.f(m), eenheid: 'tegels',
      hint: 'Kijk naar de toenames. Welk bekend rijtje getallen lijkt op de tabel?',
      uitleg: [`De toename is niet steeds even groot, dus het patroon is niet lineair.`, `Het aantal tegels is ${pat.z}; controleer: figuur 3 geeft ${pat.f(3)}.`, `Figuur ${m}: ${pat.z.replace(/n/g, m)} = ${nl(pat.f(m))}.`] };
  };
  F3['D.5'] = () => {
    let k, ab, pk, x;
    do { k = kies([5.5, 6, 6.5, 7]); ab = kies([40, 45, 50, 60]); pk = kies([2.5, 3, 3.5]); x = ab / (k - pk); } while (x !== Math.round(x) || x < 8 || x > 30);
    return { v: `Een zwembad verkoopt losse kaartjes van ${euro(k)}. Je kunt ook een jaarabonnement nemen van ${euro(ab)}; dan betaal je nog ${euro(pk)} per keer. Bij hoeveel keer zwemmen per jaar zijn beide manieren even duur?`, soort: 'getal', a: x, eenheid: 'keer',
      hint: 'Hoeveel bespaar je per keer met het abonnement?',
      uitleg: [`Per keer bespaar je met het abonnement ${euro(k)} − ${euro(pk)} = ${euro(rond(k - pk, 2))}.`, `Het abonnement kost vooraf ${euro(ab)}.`, `${euro(ab)} : ${euro(rond(k - pk, 2))} = ${x} keer.`] };
  };
  F3['D.2'] = () => {
    // Afstanden per spoor vanaf Amsterdam, afgerond.
    const ritten = [['Alkmaar', 37], ['Utrecht', 36], ['Zwolle', 104]], tar = kies([[0.21, 0.19], [0.23, 0.2], [0.25, 0.22]]);
    const [stad, km] = kies(ritten), nv = kies([1, 2, 3]), ns = kies([2, 3, 4, 5]);
    const pv = rond(km * tar[0], 2), ps = rond(km * tar[1], 2), a = rond(2 * (nv * pv + ns * ps), 2);
    return { v: 'Vanuit Amsterdam gelden deze afstanden en tarieven (verzonnen tarieven):' + tabel(['Bestemming', ...ritten.map(x => x[0])], [['Afstand (km, ongeveer)', ...ritten.map(x => String(x[1]))]]) + tabel(['Tarief', 'Volwassene', 'Student'], [['Per km', euro(tar[0]), euro(tar[1])]]) + `Een groep van ${nv} ${nv === 1 ? 'docent (volwassene)' : 'docenten (volwassenen)'} en ${ns} studenten reist heen en terug naar ${stad}. Wat kost dat samen?`, soort: 'getal', a, eenheid: 'euro', tol: 0.011,
      hint: 'Welke gegevens uit de twee tabellen heb je nodig? Gelden voor iedereen dezelfde tarieven?',
      uitleg: [`Afstand naar ${stad}: ${km} km.`, `Enkele reis volwassene: ${km} × ${euro(tar[0])} = ${euro(pv)}; student: ${km} × ${euro(tar[1])} = ${euro(ps)}.`, `Enkele reis voor de groep: ${nv} × ${euro(pv)} + ${ns} × ${euro(ps)} = ${euro(rond(nv * pv + ns * ps, 2))}.`, `Heen en terug: × 2 = ${euro(a)}.`] };
  };
  F3['D.3'] = () => {
    if (r(0, 1) === 0) {
      let f, tot, n, a;
      do { f = [r(1, 4), r(3, 7), r(5, 9), r(3, 7), r(1, 4)]; n = f.reduce((x, y) => x + y, 0); tot = f.reduce((x, y, i) => x + y * (i + 4), 0); a = rond(tot / n, 1); } while (Math.abs(a - tot / n) > 1e-9 || (f[0] === f[4] && f[1] === f[3]) || a === 6);
      return { v: 'Een klas heeft een toets gemaakt. De tabel laat zien hoeveel leerlingen elk cijfer haalden.' + tabel(['Cijfer', '4', '5', '6', '7', '8'], [['Aantal leerlingen', ...f.map(String)]]) + 'Wat is het gemiddelde cijfer van de klas?', soort: 'getal', a, alleen2: true,
        hint: 'Hoeveel punten zijn er in totaal gehaald, en door hoeveel leerlingen?',
        uitleg: [`Totaal: ${f.map((x, i) => `${i + 4} × ${x}`).join(' + ')} = ${tot}.`, `Aantal leerlingen: ${f.join(' + ')} = ${n}.`, `${tot} : ${n} = ${nl(a)}.`] };
    }
    let f, x, n, s, g;
    do { f = [r(1, 3), r(2, 6), r(4, 8), r(3, 6)]; x = r(2, 6); n = f.reduce((p, q) => p + q, 0); s = f.reduce((p, q, i) => p + q * (i + 4), 0); g = (s + 8 * x) / (n + x); } while (Math.abs(g * 10 - Math.round(g * 10)) > 1e-9 || g === Math.round(g));
    return { v: 'Een klas heeft een toets gemaakt. Bij het cijfer 8 is het aantal leerlingen weggevallen.' + tabel(['Cijfer', '4', '5', '6', '7', '8'], [['Aantal leerlingen', ...f.map(String), '?']]) + `Het gemiddelde cijfer van de klas is ${nl(g, 1)}. Hoeveel leerlingen haalden een 8?`, soort: 'getal', a: x, eenheid: 'leerlingen',
      hint: 'Noem het onbekende aantal x. Hoe hoog is het totaal aan punten met en zonder de achten?',
      uitleg: [`Zonder de achten: ${f.map((y, i) => `${i + 4} × ${y}`).join(' + ')} = ${s} punten van ${n} leerlingen.`, `Met x achten: (${s} + 8x) : (${n} + x) = ${nl(g, 1)}, dus ${s} + 8x = ${nl(g, 1)} × (${n} + x).`, `Bij een gemiddelde van ${nl(g, 1)} zouden die ${n} leerlingen samen ${nl(g, 1)} × ${n} = ${nl(rond(g * n, 1))} punten hebben. Ze komen ${nl(rond(g * n - s, 1))} punten tekort.`, `Elke acht ligt ${nl(rond(8 - g, 1))} boven het gemiddelde en maakt dus ${nl(rond(8 - g, 1))} punt van dat tekort goed.`, `${nl(rond(g * n - s, 1))} : ${nl(rond(8 - g, 1))} = ${x} leerlingen. Controle: (${s} + ${8 * x}) : ${n + x} = ${nl(g, 1)}.`] };
  };
  // 2F-opgaven uit deze lijst (alleen2) komen alleen op niveau 2, niet in niveau 3 of de proeftoets.
  // Bij een antwoord van 1 het enkelvoud: "1 schrift", niet "1 schriften".
  const ENKEL = { schriften: 'schrift', leerlingen: 'leerling', glazen: 'glas', dozen: 'doos', emmers: 'emmer', paaltjes: 'paaltje', bomen: 'boom', tegels: 'tegel', minuten: 'minuut', personen: 'persoon', blokjes: 'blokje', getallen: 'getal', bussen: 'bus', boeken: 'boek' };
  // ---------- 3F-opgaven voor de eindtermen die nog geen opgave in meer stappen hadden (grote ronde 22-12) ----------
  // Elke opgave vraagt een tussenstap of het combineren van gegevens, in een context zoals in de Cito-handreiking.
  F3['0.1'] = () => {
    // Een getekende schaal met alleen getallen bij de hele kilo's: je moet zelf uitzoeken wat één vakje is.
    const max = kies([2, 3, 4]), st = max === 4 ? kies([3, 4]) : kies([3, 4, 9]), vak = 1000 / (st + 1), heel = r(0, max - 1), k = r(1, st), af = kies([150, 350, 450, 650]);
    const op = heel * 1000 + k * vak, a = rond((op - af) / 1000, 3);
    if (op - af <= 0) return F3['0.1']();
    const B = 320, x0 = 20, x1 = 300, px = v => x0 + v / (max * 1000) * (x1 - x0);
    let svg = `<svg class="p-grafiek" viewBox="0 0 ${B} 80" role="img" aria-label="Schaal van een weegschaal van 0 tot ${max} kg. Tussen twee hele kilo’s staan ${st} kleine streepjes. De rode pijl staat ${k === 0 ? 'op' : 'op het ' + k + 'e streepje na'} ${heel} kg.">`;
    svg += `<line x1="${x0}" x2="${x1}" y1="40" y2="40" stroke="#3A4458" stroke-width="2"/>`;
    for (let g = 0; g <= max * 1000 + 1e-9; g += vak) { const hel = Math.abs(g / 1000 - Math.round(g / 1000)) < 1e-9; svg += `<line x1="${px(g)}" x2="${px(g)}" y1="${hel ? 28 : 33}" y2="40" stroke="#3A4458"/>`; if (hel) svg += `<text x="${px(g)}" y="58" text-anchor="middle">${Math.round(g / 1000)} kg</text>`; }
    svg += `<path d="M${px(op)} 26 l-6 -12 h12 z" fill="#C8102E"/></svg>`;
    return { v: 'Hieronder zie je de schaal van een keukenweegschaal. De rode pijl wijst aan hoe zwaar een pan met soep is.' + svg + `Je schept er ${af} gram soep uit. Hoeveel kilogram wijst de weegschaal dan aan?`, soort: 'getal', a, eenheid: 'kg', tol: 0.0005,
      hint: 'Tel hoeveel vakjes er tussen twee hele kilo’s zitten. Hoeveel gram is één vakje?',
      uitleg: [`Tussen twee hele kilo’s zitten ${st + 1} vakjes. 1 kg = 1000 gram, dus één vakje is 1000 : ${st + 1} = ${nl(rond(vak, 1))} gram.`, `De pijl staat ${k} ${k === 1 ? 'vakje' : 'vakjes'} na ${heel} kg: ${heel} kg + ${k} × ${nl(rond(vak, 1))} gram = ${nl(rond(op, 1))} gram.`, `${nl(rond(op, 1))} − ${af} = ${nl(rond(op - af, 1))} gram = ${nl(a)} kg.`] };
  };
  F3['0.2'] = () => {
    if (r(0, 1) === 0) {
      const pak = kies([10, 20, 24, 30]), kg = pak * 500 * 5 / 1000, f = x => nl(x) + ' kg';
      const a = f(kg);
      return { v: `Een school bestelt ${pak} pakken printpapier. In elk pak zitten 500 vellen A4. Ongeveer hoe zwaar is de hele bestelling?`, soort: 'mc', a, opties: schud([a, f(kg / 10), f(kg * 10), f(kg / 100)]),
        hint: 'Gebruik een referentiemaat: hoeveel weegt één vel A4 ongeveer?',
        uitleg: ['Eén vel A4 weegt ongeveer 5 gram (gewoon papier is 80 gram per m², een A4 is ongeveer 1/16 m²).', `${pak} × 500 = ${nl(pak * 500)} vellen.`, `${nl(pak * 500)} × 5 gram = ${nl(pak * 2500)} gram = ${f(kg)}.`] };
    }
    if (r(0, 2) === 0) {
      const n = kies([60, 75, 90, 120]), m = n * 2 / 100, f = x => nl(x) + ' meter';
      const a = f(m);
      return { v: `In de schoolbibliotheek leg je ${n} gewone leesboeken plat op elkaar. Ongeveer hoe hoog wordt de stapel?`, soort: 'mc', a, opties: schud([a, f(m / 10), f(m * 10), f(m * 5)]),
        hint: 'Gebruik een referentiemaat: hoe dik is een gewoon leesboek ongeveer?',
        uitleg: ['Een gewoon leesboek is ongeveer 2 cm dik.', `${n} × 2 cm = ${n * 2} cm.`, `${n * 2} cm = ${f(m)}. Ter vergelijking: een deur is ongeveer 2 meter hoog.`] };
    }
    const kl = kies([24, 26, 28, 30]), dag = kies([3, 4, 5]), l = rond(kl * 0.25 * dag), f = x => nl(x) + ' liter';
    const a = f(l);
    return { v: `Elke leerling van een klas met ${kl} kinderen drinkt in de pauze één beker melk. De klas doet dat ${dag} dagen per week. Ongeveer hoeveel melk is dat per week?`, soort: 'mc', a, opties: schud([a, f(rond(l / 10)), f(l * 10), f(rond(l * 4))]),
      hint: 'Gebruik een referentiemaat: hoeveel past er ongeveer in een beker?',
      uitleg: ['In een beker gaat ongeveer 250 ml: een kwart liter.', `Per dag: ${kl} × 0,25 liter = ${nl(rond(kl * 0.25))} liter.`, `Per week: ${dag} × ${nl(rond(kl * 0.25))} = ${f(l)}.`] };
  };
  F3['A.2'] = () => {
    if (r(0, 1) === 0) {
      const d = kies([2, 3, 5]), lo = r(4, 20), hi = lo + r(8, 16);
      let a = 0; for (let x = lo + 1; x <= hi; x++) if (x % d === 0) a++;
      if (a < 2) return F3['A.2']();
      return { v: `Voor een heel getal x geldt: ${lo} < x ≤ ${hi}, en x is een veelvoud van ${d}. Hoeveel getallen voldoen hieraan?`, soort: 'getal', a, eenheid: 'getallen',
        hint: `Let op het verschil tussen < en ≤. Doet ${lo} mee? En ${hi}?`,
        uitleg: [`${lo} < x betekent: x is groter dan ${lo}, dus ${lo} doet niet mee. x ≤ ${hi} betekent: ${hi} doet wel mee.`, `Veelvouden van ${d} van ${lo + 1} tot en met ${hi}: ${(() => { const l = []; for (let x = lo + 1; x <= hi; x++) if (x % d === 0) l.push(x); return l.join(', '); })()}.`, `Dat zijn er ${a}.`] };
    }
    let p, q, k, m, n, a;
    do { q = kies([6, 7, 8, 9]); p = q * r(6, 12); k = r(3, 7); m = r(4, 9); n = r(5, 12); a = m * n - (p / q + k * k); } while (a <= 0);
    return { v: `Neem het quotiënt van ${p} en ${q}. Tel daar het kwadraat van ${k} bij op. Trek die uitkomst af van het product van ${m} en ${n}. Wat krijg je?`, soort: 'getal', a,
      hint: 'Quotiënt betekent delen, product betekent vermenigvuldigen, kwadraat betekent een getal keer zichzelf.',
      uitleg: [`Quotiënt: ${p} : ${q} = ${p / q}. Kwadraat van ${k}: ${k} × ${k} = ${k * k}. Samen ${p / q + k * k}.`, `Product: ${m} × ${n} = ${m * n}.`, `${m * n} − ${p / q + k * k} = ${a}.`] };
  };
  F3['B.1'] = () => {
    const [x, y] = kies([[2, 3], [3, 5], [3, 4], [2, 5], [4, 5], [3, 7]]), k = kies([3, 4, 5, 6]), j = x * k, m = y * k, n = j + m;
    const c = kies([
      { zin: `In een klas zitten ${j} jongens en ${m} meisjes.`, deel: 'Van de klas is', een: 'jongen', twee: 'meisje', mv1: 'jongens', mv2: 'meisjes', samen: 'leerlingen' },
      { zin: `In een dierenasiel zitten ${j} katten en ${m} honden.`, deel: 'Van de dieren in het asiel is', een: 'kat', twee: 'hond', mv1: 'katten', mv2: 'honden', samen: 'dieren' },
      { zin: `In een kist liggen ${j} appels en ${m} peren.`, deel: 'Van het fruit in de kist is', een: 'appel', twee: 'peer', mv1: 'appels', mv2: 'peren', samen: 'stuks fruit' }]);
    const g = ggd(x, x + y), pctM = rond(100 * m / n, 1);
    const a = `${c.deel} ${x / g}/${(x + y) / g} deel ${c.een}.`;
    return { v: `${c.zin} Welke uitspraak klopt?`, soort: 'mc', a,
      opties: schud([a, `De verhouding ${c.mv1} : ${c.mv2} is ${x} : ${x + y}.`, `${c.deel} ${nl(rond(100 * j / n, 1))}% ${c.twee}.`, `Op elke ${y} ${c.mv1} zijn er ${x} ${c.mv2}.`]),
      hint: 'Een verhouding vergelijkt twee groepen. Een breuk of percentage vergelijkt een groep met het geheel.',
      uitleg: [`Samen ${j} + ${m} = ${n} ${c.samen}.`, `${c.mv1[0].toUpperCase() + c.mv1.slice(1)}: ${j}/${n} = ${x / g}/${(x + y) / g} deel. ${c.mv2[0].toUpperCase() + c.mv2.slice(1)}: ${m}/${n} ≈ ${nl(pctM)}%.`, `De verhouding ${c.mv1} : ${c.mv2} is ${j} : ${m} = ${x} : ${y}, dus op elke ${x} ${c.mv1} ${y} ${c.mv2}.`] };
  };
  F3['B.2'] = () => {
    if (r(0, 1) === 0) {
      let ll, bg, bus; do { ll = r(120, 260); bg = r(8, 18); bus = kies([48, 50, 52, 56]); } while ((ll + bg) % bus === 0);
      const nb = Math.ceil((ll + bg) / bus), prijs = kies([395, 450, 525, 610]), per = nb * prijs / ll, a = rond(per, 2);
      return { v: `Een school gaat met ${ll} leerlingen en ${bg} begeleiders op schoolreis. In een bus passen ${bus} personen. Een bus huren kost ${euro(prijs)}. De begeleiders betalen niets; de leerlingen delen de kosten eerlijk. Hoeveel betaalt elke leerling? Rond af op hele centen.`, soort: 'getal', a, eenheid: 'euro', tol: 0.006,
        hint: 'Hoeveel bussen zijn er nodig als iedereen mee moet? Wie betaalt er mee?',
        uitleg: [`Samen ${ll} + ${bg} = ${ll + bg} personen. ${ll + bg} : ${bus} ≈ ${nl(rond((ll + bg) / bus, 2))}, en iedereen moet mee: ${nb} bussen.`, `Kosten: ${nb} × ${euro(prijs)} = ${euro(nb * prijs)}.`, `Alleen de ${ll} leerlingen betalen: ${euro(nb * prijs)} : ${ll} ≈ ${euro(a)}.`] };
    }
    let bedr, p, per, a;
    do { bedr = r(2000, 9000) / 100; p = kies([3, 4, 6, 7]); per = bedr / p; a = Math.round(per * 20) / 20; } while (Math.abs(per * 20 - Math.round(per * 20)) < 0.1 || Math.abs(per * 20 % 1 - 0.5) < 0.05);
    return { v: `${p} vrienden delen een rekening van ${euro(bedr)} eerlijk. Ze betalen contant. Contant wordt het bedrag afgerond op 5 cent. Hoeveel betaalt ieder?`, soort: 'getal', a: rond(a, 2), eenheid: 'euro',
      hint: 'Reken eerst het precieze bedrag per persoon uit. Welk veelvoud van 5 cent ligt het dichtst bij?',
      uitleg: [`${euro(bedr)} : ${p} ≈ € ${nl(rond(per, 4))}.`, `De veelvouden van 5 cent eromheen: ${euro(Math.floor(per * 20) / 20)} en ${euro(Math.ceil(per * 20) / 20)}.`, `Het dichtstbij is ${euro(rond(a, 2))}.`] };
  };
  F3['B.4'] = () => {
    const sets = [
      [['0,375', .375], ['37%', .37], ['2/5', .4], ['0,36', .36], ['7/20', .35]],
      [['1/6', 1 / 6], ['0,16', .16], ['17%', .17], ['0,168', .168], ['3/20', .15]],
      [['0,07', .07], ['7‰', .007], ['0,8%', .008], ['1/14', 1 / 14], ['6,5%', .065]],
      [['2,5%', .025], ['1/50', .02], ['0,03', .03], ['0,0275', .0275], ['2,2%', .022]],
      [['0,449', .449], ['4/9', 4 / 9], ['44%', .44], ['0,455', .455], ['9/20', .45]],
      [['3/8', .375], ['0,379', .379], ['37,7%', .377], ['0,3708', .3708], ['19/50', .38]],
      [['1,2', 1.2], ['5/4', 1.25], ['123%', 1.23], ['1,205', 1.205], ['11/9', 11 / 9]],
      [['0,09', .09], ['1/11', 1 / 11], ['9,5%', .095], ['0,0899', .0899], ['2/25', .08]]];
    let s; do { s = kies(sets); } while (new Set(s.map(x => rond(x[1], 4))).size !== s.length);
    const goed = s.slice().sort((p, q) => p[1] - q[1]).map(x => x[0]);
    const is = x => Math.abs(rond(x[1], 4) - x[1]) < 1e-12 ? '=' : '≈';
    return { v: 'Zet op volgorde, van klein naar groot. Let op: de getallen liggen dicht bij elkaar.', soort: 'volgorde', a: goed, items: schud(goed),
      hint: 'Schrijf alles eerst als kommagetal met vier decimalen. Rond niet af, maar reken door tot de vierde decimaal.',
      uitleg: [s.map(x => `${x[0]} ${is(x)} ${nl(rond(x[1], 4), 4)}`).join('; ') + '.', `Van klein naar groot: ${goed.join(' ; ')}.`] };
  };
  F3['B.8'] = () => {
    // Twee groepen vergelijken: een breuk tegenover een percentage (3/8 staat al in de gewone B.8, dus niet hier).
    const [p, q] = kies([[5, 8], [7, 20], [3, 16], [9, 40], [7, 25], [5, 12]]), k = p / q, n1 = q * kies([2, 3, 4]);
    const pctB = kies([30, 35, 40, 45, 55, 60]), n2 = 20 * kies([2, 3, 4, 5]), a1 = rond(k * 100, 2), f1 = n1 * p / q, f2 = n2 * pctB / 100;
    if (Math.abs(a1 - pctB) < 1) return F3['B.8']();
    return { v: `In groep A met ${n1} leerlingen komt ${p}/${q} deel met de fiets. In groep B met ${n2} leerlingen komt ${pctB}% met de fiets. Vul in: welk percentage van groep A komt met de fiets, en hoeveel fietsers zijn er in de twee groepen samen?`, soort: 'vakken',
      a: [{ label: 'Procent groep A', a: a1, eenheid: '%', tol: q === 12 ? 0.05 : 0, ook: q === 16 ? [18.8] : undefined }, { label: 'Fietsers samen', a: f1 + f2, eenheid: 'leerlingen' }],
      hint: 'Schrijf de breuk eerst als kommagetal. Reken daarna per groep het aantal fietsers uit.',
      uitleg: [`${p}/${q} = ${p} : ${q} ${q === 12 ? '≈' : '='} ${nl(rond(k, 4))}, dus ${q === 12 ? 'ongeveer ' + nl(rond(k * 100, 1)) : nl(a1)}%${q === 16 ? ' (afgerond 18,8%)' : ''}.`, `Groep A: ${p}/${q} van ${n1} = ${n1} : ${q} × ${p} = ${f1}. Groep B: ${pctB}% van ${n2} = ${f2}.`, `Samen ${f1} + ${f2} = ${f1 + f2} fietsers. Groep ${a1 > pctB ? 'A' : 'B'} heeft het grootste deel fietsers.`] };
  };
  F3['C.1'] = () => {
    const c = kies([
      ['Elk vierkant is een ruit.', ['Elke ruit is een vierkant.', 'Elke rechthoek is een vierkant.', 'Elk parallellogram is een rechthoek.'], 'Een vierkant heeft vier gelijke zijden, dus het is altijd een ruit. Een ruit heeft niet altijd rechte hoeken, dus niet elke ruit is een vierkant.'],
      ['Elke rechthoek is een parallellogram.', ['Elk parallellogram is een rechthoek.', 'Elke ruit is een rechthoek.', 'Elke vlieger is een ruit.'], 'Een rechthoek heeft twee paar evenwijdige zijden, dus het is een parallellogram. Een parallellogram heeft niet altijd rechte hoeken.'],
      ['Een gelijkzijdige driehoek is ook gelijkbenig.', ['Een gelijkbenige driehoek is ook gelijkzijdig.', 'Elke rechthoekige driehoek is gelijkbenig.', 'Een stomphoekige driehoek heeft twee stompe hoeken.'], 'Gelijkbenig betekent: minstens twee gelijke zijden. Een gelijkzijdige driehoek heeft er drie, dus is ook gelijkbenig. Een rechthoekige driehoek is alleen gelijkbenig als de twee andere hoeken allebei 45° zijn.'],
      ['Elke ruit is een vlieger.', ['Elke vlieger is een ruit.', 'Elke ruit heeft vier rechte hoeken.', 'Elk trapezium is een parallellogram.'], 'Een vlieger heeft twee paar gelijke aanliggende zijden. Een ruit heeft vier gelijke zijden, dus is altijd een vlieger. Een vlieger heeft niet altijd vier gelijke zijden, dus niet elke vlieger is een ruit.'],
      ['De diagonalen van een ruit staan loodrecht op elkaar.', ['De diagonalen van een rechthoek staan loodrecht op elkaar.', 'De diagonalen van een parallellogram zijn even lang.', 'De diagonalen van een vlieger zijn even lang.'], 'De diagonalen van een ruit snijden elkaar altijd loodrecht. Bij een rechthoek zijn de diagonalen even lang, maar loodrecht staan ze alleen bij een vierkant. Bij een parallellogram en een vlieger zijn de diagonalen meestal niet even lang.'],
      ['De middellijn van een cirkel is twee keer zo lang als de straal.', ['De straal van een cirkel is twee keer zo lang als de middellijn.', 'Elke koorde van een cirkel gaat door het middelpunt.', 'De omtrek van een cirkel is drie keer de straal.'], 'De straal loopt van het middelpunt naar de rand. De middellijn loopt van rand tot rand door het middelpunt: twee stralen. Een koorde verbindt twee punten op de cirkel, maar hoeft niet door het middelpunt te gaan. De omtrek is π keer de middellijn, ongeveer 6,28 keer de straal.'],
      ['In een plat vlak zijn twee lijnen die allebei loodrecht staan op dezelfde lijn, evenwijdig.', ['In een plat vlak staan twee lijnen die elkaar snijden altijd loodrecht op elkaar.', 'In een plat vlak snijden twee evenwijdige lijnen elkaar in één punt.', 'In een plat vlak staan twee lijnen die niet evenwijdig zijn altijd loodrecht op elkaar.'], 'Staan twee lijnen allebei loodrecht op dezelfde lijn, dan lopen ze in dezelfde richting en snijden ze elkaar nooit: ze zijn evenwijdig. Lijnen die elkaar snijden, kunnen elke hoek maken, niet alleen 90°. Evenwijdige lijnen snijden elkaar nooit.'],
      ['De drie hoeken van een driehoek zijn samen 180°.', ['De vier hoeken van een vierhoek zijn samen 180°.', 'Een driehoek kan twee rechte hoeken hebben.', 'In een gelijkbenige driehoek zijn alle hoeken even groot.'], 'De hoeken van een driehoek zijn samen altijd 180°, die van een vierhoek 360°. Met twee rechte hoeken heb je al 180°, dan blijft er niets over voor de derde hoek. In een gelijkbenige driehoek zijn alleen de twee basishoeken gelijk.']]);
    return { v: 'Welke uitspraak is altijd waar?', soort: 'mc', a: c[0], opties: schud([c[0], ...c[1]]),
      hint: 'Ga per figuur na welke eigenschappen die altijd heeft. Zoek bij de andere uitspraken een voorbeeld dat niet klopt.',
      uitleg: [c[2], 'Staat er altijd in een uitspraak, dan is één tegenvoorbeeld genoeg om hem onwaar te maken. Hier geldt de ruime definitie: een vierkant telt ook als ruit en als rechthoek, een ruit ook als vlieger.'] };
  };
  F3['C.5'] = () => {
    // Geen 1 : 100 (die staat al in de gewone C.5). Het antwoord is exact; afronden op twee decimalen mag ook.
    const [s, wat] = kies([[50, 'een kantoortje'], [200, 'een gymzaal'], [250, 'een schoolplein']]), l = r(s === 50 ? 8 : 6, 18) / 2, b = r(s === 50 ? 8 : 5, 14) / 2;
    const L = l * s / 100, B = b * s / 100, a = rond(L * B, 4), heel = Math.abs(rond(L * B, 2) - L * B) < 1e-9;
    return { v: `Op een plattegrond met schaal 1 : ${s} is ${wat} ${nl(l)} cm lang en ${nl(b)} cm breed. Hoeveel m² is ${wat === 'een kantoortje' ? 'het kantoortje' : wat === 'een gymzaal' ? 'de gymzaal' : 'het schoolplein'} in het echt?`, soort: 'getal', a, eenheid: 'm²', tol: 0.0051,
      hint: 'Reken eerst de echte lengte en breedte uit in meter. Pas daarna de oppervlakte.',
      uitleg: [`1 cm op de kaart is ${s} cm = ${nl(s / 100)} m in het echt.`, `Lengte: ${nl(l)} × ${nl(s / 100)} = ${nl(L)} m. Breedte: ${nl(b)} × ${nl(s / 100)} = ${nl(B)} m.`, `Oppervlakte: ${nl(L)} × ${nl(B)} = ${nl(a)} m²${heel ? '' : ` (afgerond ${nl(rond(a, 2))} m² is ook goed)`}. Fout is: eerst ${nl(l)} × ${nl(b)} uitrekenen en dan maar één keer met de schaal vermenigvuldigen.`] };
  };
  F3['C.6'] = () => {
    // Geen regelmatige zeshoek (die staat al in de gewone C.6); ook figuren die niet regelmatig zijn.
    const [n, hoek, naam] = kies([[3, 120, 'gelijkzijdige driehoek'], [5, 72, 'regelmatige vijfhoek'], [8, 45, 'regelmatige achthoek'], [10, 36, 'regelmatige tienhoek'], [12, 30, 'regelmatige twaalfhoek'], [4, 90, 'vierkant'], [2, 180, 'ruit die geen vierkant is'], [0, 180, 'parallellogram dat geen rechthoek en geen ruit is'], [1, 360, 'gelijkbenig trapezium'], [1, 360, 'gelijkbenige driehoek die niet gelijkzijdig is'], [2, 180, 'hoofdletter H'], [0, 180, 'hoofdletter N'], [0, 180, 'hoofdletter S']]);
    return { v: `Bekijk een ${naam}. Hoeveel symmetrieassen heeft de figuur? En wat is de kleinste draaihoek (groter dan 0°) waarbij de figuur weer op zichzelf valt?`, soort: 'vakken',
      a: [{ label: 'Symmetrieassen', a: n }, { label: 'Kleinste draaihoek', a: hoek, eenheid: '°' }],
      hint: 'Zoek lijnen waarlangs je de figuur kunt vouwen. Valt de figuur pas na een volle draai weer op zichzelf, dan is de draaihoek 360°.',
      uitleg: [`Een ${naam}${/ (die|dat) /.test(naam) ? ',' : ''} heeft ${n === 0 ? 'geen symmetrieas' : n === 1 ? '1 symmetrieas' : n + ' symmetrieassen'}.`, hoek === 360 ? 'De figuur valt pas na een volle draai op zichzelf, dus de kleinste draaihoek is 360°.' : `De figuur valt ${360 / hoek} keer op zichzelf bij een volle draai, dus de kleinste draaihoek is 360° : ${360 / hoek} = ${hoek}°.`] };
  };
  F3['C.7'] = () => {
    const t = r(0, 2), n = t === 2 ? kies([4, 5, 6, 7, 8]) : kies([3, 4, 5, 6, 7, 8]), wat = ['precies 2', 'precies 1', 'geen'][t];
    const a = [12 * (n - 2), 6 * (n - 2) * (n - 2), (n - 2) ** 3][t];
    return { v: `Een grote kubus is gemaakt van ${n} × ${n} × ${n} kleine blokjes. De buitenkant van de grote kubus wordt helemaal rood geverfd. Hoeveel kleine blokjes hebben ${wat} rode ${t === 1 ? 'kant' : 'kanten'}?`, soort: 'getal', a, eenheid: 'blokjes',
      hint: 'Waar liggen die blokjes: op een hoekpunt, op een ribbe, midden op een zijvlak of helemaal binnenin?',
      uitleg: [['Twee rode kanten hebben de blokjes op een ribbe, maar niet op een hoekpunt.', 'Eén rode kant hebben de blokjes midden op een zijvlak.', 'Geen rode kant hebben de blokjes helemaal binnenin.'][t],
        [`Een kubus heeft 12 ribben, met op elke ribbe ${n} − 2 = ${n - 2} zulke blokjes: 12 × ${n - 2} = ${a}.`, `Een kubus heeft 6 zijvlakken, met elk ${n - 2} × ${n - 2} = ${(n - 2) ** 2} zulke blokjes: 6 × ${(n - 2) ** 2} = ${a}.`, `Binnenin zit een kubus van ${n - 2} × ${n - 2} × ${n - 2} = ${a} blokjes.`][t]] };
  };
  F3['C.8'] = () => {
    const namen = ['A', 'B', 'C', 'D'], pt = p => `(${nl(p[0])}, ${nl(p[1])})`, plus = v => v < 0 ? `− ${nl(-v)}` : `+ ${nl(v)}`;
    if (r(0, 1) === 0) {
      // Een scheef (gedraaid) vierkant: de zijden lopen niet langs de roosterlijnen.
      let dx, dy; do { dx = r(1, 4) * kies([1, -1]); dy = r(1, 4) * kies([1, -1]); } while (Math.abs(dx) === Math.abs(dy));
      const A = [r(-3, 2), r(-3, 2)], B = [A[0] + dx, A[1] + dy], D = [A[0] - dy, A[1] + dx], C = [B[0] - dy, B[1] + dx];
      return { v: `ABCD is een vierkant. De hoekpunten liggen tegen de klok in: A, B, C, D. Je weet A${pt(A)} en B${pt(B)}. Wat zijn de coördinaten van D?`, soort: 'punt', a: D,
        hint: 'Hoeveel stappen ga je van A naar B, in x en in y? De zijde AD staat daar loodrecht op en is even lang.',
        uitleg: [`Van A naar B: ${nl(dx)} in x en ${nl(dy)} in y.`, `De zijde AD is die stap een kwartslag tegen de klok in gedraaid: ${nl(-dy)} in x en ${nl(dx)} in y.`, `D = (${nl(A[0])} ${plus(-dy)}, ${nl(A[1])} ${plus(dx)}) = ${pt(D)}. Controle: C${pt(C)} ligt dan ook op dezelfde afstand van B.`] };
    }
    // Parallellogram: het vierde punt vind je met dezelfde stap als bij de overkant.
    let P; do { const A = [r(-5, 1), r(-4, 1)], u = [r(3, 6), r(-1, 2)], w = [r(-2, 3), r(2, 5)]; P = [A, [A[0] + u[0], A[1] + u[1]], [A[0] + u[0] + w[0], A[1] + u[1] + w[1]], [A[0] + w[0], A[1] + w[1]]]; } while (P[1][1] === P[0][1] && P[3][0] === P[0][0]);
    const mis = r(0, 3), X = P[mis], vb = P[(mis + 1) % 4], tg = P[(mis + 2) % 4], va = P[(mis + 3) % 4];
    const gegeven = P.map((p, i) => i === mis ? null : `${namen[i]}${pt(p)}`).filter(Boolean).join(', ');
    return { v: `In een assenstelsel liggen ${gegeven}. Samen met punt ${namen[mis]} vormen ze parallellogram ABCD. Wat zijn de coördinaten van ${namen[mis]}?`, soort: 'punt', a: X,
      hint: 'In een parallellogram zijn de overstaande zijden even lang en evenwijdig. Welke stap maak je langs de zijde tegenover het punt dat je zoekt?',
      uitleg: [`Van ${namen[(mis + 2) % 4]} naar ${namen[(mis + 3) % 4]} is de stap ${nl(va[0] - tg[0])} in x en ${nl(va[1] - tg[1])} in y.`, `Dezelfde stap van ${namen[(mis + 1) % 4]} naar ${namen[mis]}: ${pt(vb)} + (${nl(va[0] - tg[0])}, ${nl(va[1] - tg[1])}) = ${pt(X)}.`, `Dus ${namen[mis]}${pt(X)}.`] };
  };
  F3['C.14'] = () => {
    // Andere reeksen dan in de gewone C.14 (die heeft vierkantjes, driehoekjes en tafels in een rij).
    const c = kies([[6, 5, 'een rij zeshoekjes van rietjes', 'rietjes', 'twee buren in de rij delen een rietje'], [5, 4, 'een rij vijfhoekjes van stokjes', 'stokjes', 'twee buren in de rij delen een stokje'],
      [7, 5, 'een strook van twee rijen vierkantjes van lucifers (figuur 1 is 2 vierkantjes boven elkaar)', 'lucifers', 'naast elkaar liggende vierkantjes delen lucifers'], [8, 7, 'een rij huisjes van lucifers met een schoorsteen (elk huisje: een vierkant, een dak van twee lucifers en een schoorsteen van twee lucifers)', 'lucifers', 'twee huisjes naast elkaar delen een muur']]);
    const [s, d, wat, ding, want] = c, f = n => s + d * (n - 1);
    if (r(0, 1) === 0) {
      const n = kies([15, 20, 25, 30, 40]);
      return { v: `Je maakt ${wat}. Figuur 1 heeft ${f(1)} ${ding}, figuur 2 heeft ${f(2)} en figuur 3 heeft ${f(3)}. Hoeveel ${ding} heeft figuur ${n}?`, soort: 'getal', a: f(n), eenheid: ding,
        hint: 'Hoeveel komt er bij elke nieuwe figuur bij? Hoeveel heb je aan het begin?',
        uitleg: [`Elke figuur komen er ${d} ${ding} bij.`, `Figuur ${n}: ${s} + ${d} × (${n} − 1) = ${s} + ${d * (n - 1)} = ${f(n)}.`, `Fout is: ${n} × ${s} rekenen, want ${want}.`] };
    }
    const tot = kies([100, 120, 150, 200]), n = Math.floor((tot - s) / d) + 1;
    return { v: `Je maakt ${wat}. Figuur 1 heeft ${f(1)} ${ding}, figuur 2 heeft ${f(2)} en figuur 3 heeft ${f(3)}. Je hebt ${tot} ${ding}. Wat is het nummer van de grootste figuur die je helemaal kunt maken?`, soort: 'getal', a: n,
      hint: 'Schrijf een regel: aantal = begin + toename × (nummer − 1). Werk dan terug.',
      uitleg: [`Aantal = ${s} + ${d} × (nummer − 1).`, `${tot} − ${s} = ${tot - s}; ${tot - s} : ${d} ${(tot - s) % d ? '≈' : '='} ${nl(rond((tot - s) / d, 2))}, dus hooguit ${n - 1} keer erbij.`, `Figuur ${n} gebruikt ${f(n)} ${ding}; figuur ${n + 1} zou ${f(n + 1)} nodig hebben.`] };
  };
  F3['D.1'] = () => {
    if (r(0, 1) === 0) {
      // Stijging aflezen uit een staafdiagram: welke maand groeide het meest ten opzichte van de maand ervoor?
      const mnd = ['sep', 'okt', 'nov', 'dec', 'jan', 'feb'], vol = ['september', 'oktober', 'november', 'december', 'januari', 'februari'];
      let w, st, i; do { w = mnd.map(() => r(4, 15) * 10); st = w.slice(1).map((x, k) => x - w[k]); i = st.indexOf(Math.max(...st)); } while (st[i] <= 0 || st.filter(x => x === st[i]).length > 1 || w.indexOf(Math.max(...w)) === i + 1);
      const goed = vol[i + 1], hoog = vol[w.indexOf(Math.max(...w))];
      const opties = [...new Set([goed, hoog, ...schud(vol.slice(1))])].slice(0, 4);
      return { v: 'Het staafdiagram laat zien hoeveel boeken er per maand uit de schoolbibliotheek zijn geleend. In welke maand was de stijging ten opzichte van de maand ervoor het grootst?' + staaf('Geleende boeken per maand', mnd, w, 'boeken'), soort: 'mc', a: goed, opties: schud(opties),
        hint: 'Let op: de vraag gaat niet over de hoogste staaf, maar over het grootste verschil met de staaf ervoor.',
        uitleg: [`Lees elke staaf af: ${mnd.map((m, k) => `${m} ${w[k]}`).join(', ')}.`, `Verschil met de maand ervoor: ${mnd.slice(1).map((m, k) => `${m} ${st[k] > 0 ? '+' : ''}${st[k]}`).join(', ')}.`, `De grootste stijging is +${st[i]}, in ${goed}. De hoogste staaf (${hoog}) is iets anders.`] };
    }
    // Mediaan uit een staafdiagram met aantallen.
    let f, n, lijst, med, mod; do { f = [0, 1, 2, 3, 4, 5].map(() => r(1, 6) * 2); n = f.reduce((a, b) => a + b, 0); lijst = []; f.forEach((x, k) => { for (let j = 0; j < x; j++) lijst.push(k); }); med = (lijst[n / 2 - 1] + lijst[n / 2]) / 2; mod = f.indexOf(Math.max(...f)); } while (f.filter(x => x === f[mod]).length > 1 || med === mod);
    return { v: 'In een klas is gevraagd hoeveel boeken iedereen deze maand heeft gelezen. Het staafdiagram laat zien hoeveel leerlingen elk aantal boeken lazen. Wat is de mediaan van het aantal gelezen boeken?' + staaf('Aantal leerlingen per aantal gelezen boeken', ['0', '1', '2', '3', '4', '5'], f, 'leerlingen'), soort: 'getal', a: med, eenheid: 'boeken',
      hint: 'Tel eerst hoeveel leerlingen er zijn. De mediaan is de middelste waarde als je alle leerlingen op volgorde zet. De hoogste staaf is de modus, niet de mediaan.',
      uitleg: [`Aantal leerlingen: ${f.join(' + ')} = ${n}.`, `Bij een even aantal liggen leerling ${n / 2} en ${n / 2 + 1} in het midden. Tel de staven op van links: leerling ${n / 2} las ${lijst[n / 2 - 1]} ${lijst[n / 2 - 1] === 1 ? 'boek' : 'boeken'} en leerling ${n / 2 + 1} las ${lijst[n / 2]} ${lijst[n / 2] === 1 ? 'boek' : 'boeken'}.`, `Mediaan: ${med === Math.round(med) ? med : `(${lijst[n / 2 - 1]} + ${lijst[n / 2]}) : 2 = ${nl(med)}`} boeken. De modus is ${mod}, want die staaf is het hoogst.`] };
  };
  Object.keys(F3).forEach(k => { const f = F3[k]; F3[k] = () => { const q = f(); if (q.a === 1 && ENKEL[q.eenheid]) { const mv = q.eenheid; q.eenheid = ENKEL[mv]; q.uitleg = q.uitleg.map(x => String(x).replace(new RegExp('(^|[^0-9,])1 ' + mv + '\\b', 'g'), (m, voor) => voor + '1 ' + ENKEL[mv])); } return q; }; });
  // Aanpak per eindterm: getoond bij de uitwerking, naast de stappen en de eindterm zelf.
  const STRATEGIE = { "0.1": "Zoek eerst uit hoeveel één streepje waard is: neem het verschil tussen twee getallen op de schaal en deel door het aantal stapjes ertussen.", "0.2": "Vergelijk met een maat die je van jezelf kent, zoals je eigen lengte, je stap of een pak suiker, en schat vanuit die maat.", "A.1": "Zet negatieve getallen op een getallenlijn en tel de stappen. Bij grote getallen helpt het om ze uit te schrijven in miljoenen, duizenden en eenheden.", "A.2": "Vertaal de woorden eerst naar een som: “verschil” is aftrekken, “product” is vermenigvuldigen, “quotiënt” is delen.", "A.3": "Kijk bij afronden alleen naar het cijfer direct rechts van de plek waarop je afrondt: 5 of meer gaat omhoog, minder dan 5 blijft.", "A.4": "Houd de rekenvolgorde aan: eerst haakjes, dan machten en wortels, dan vermenigvuldigen en delen, en als laatste optellen en aftrekken.", "A.5": "Tel alle waarden op en deel door het aantal waarden. Controleer: het gemiddelde ligt altijd tussen de kleinste en de grootste waarde.", "B.1": "Lees precies welk deel bij welk geheel hoort. “3 op de 4” is 3/4 en dus 75%.", "B.2": "Kijk naar het eerste cijfer na de plek waarop je afrondt. Let op: bij geld rond je af op twee cijfers achter de komma.", "B.3": "Reken eerst zonder komma en zet de komma op het eind terug. Schat vooraf, zodat je ziet of de komma op de goede plek staat.", "B.4": "Maak alle getallen even lang achter de komma, of zet ze om naar dezelfde vorm, en vergelijk dan.", "B.5": "Zet de gegevens in een verhoudingstabel en maak steeds dezelfde stap in beide rijen, bijvoorbeeld via 1 of via een handig getal.", "B.6": "Maak bij optellen en aftrekken eerst de noemers gelijk. Bij vermenigvuldigen doe je teller keer teller en noemer keer noemer.", "B.7": "Reken via 1% of 10%, of gebruik een verhoudingstabel met 100% als geheel.", "B.8": "Onthoud vaste paren, zoals 1/2 = 0,5 = 50% en 1/4 = 0,25 = 25%. Reken de rest uit met een deling.", "B.9": "Zet alle getallen eerst om naar dezelfde vorm, bijvoorbeeld kommagetallen, en reken dan verder.", "B.10": "Bij een stijging van 20% is het nieuwe bedrag 120% van het oude, dus keer 1,2. Bij een daling van 20% is het 80%, dus keer 0,8.", "B.11": "Kans = aantal gunstige uitkomsten gedeeld door het totale aantal uitkomsten. Tel beide zorgvuldig.", "C.1": "Ken de vaste woorden: loodrecht, evenwijdig, diagonaal, straal en middellijn. Teken zo nodig een schets.", "C.2": "Gebruik het trapje: naar een kleinere eenheid vermenigvuldig je, naar een grotere eenheid deel je (10, 100 of 1000 per stap).", "C.3": "Schrijf de eenheid op als breuk, bijvoorbeeld km per uur = km : uur, en reken daarmee verder.", "C.4": "Schaal 1 : 50.000 betekent: 1 cm op de kaart is 50.000 cm in het echt. Reken daarna om naar meters of kilometers.", "C.5": "Volg de route stap voor stap op de tekening en noteer bij elke stap de richting of de afstand.", "C.6": "Zoek een lijn waarlangs je de figuur kunt vouwen, of een punt waarom je hem kunt draaien zodat hij op zichzelf past.", "C.7": "Stel je de vouw, het aanzicht of de doorsnede echt voor. Een snelle schets helpt meer dan alleen in je hoofd draaien.", "C.8": "Eerst de x (horizontaal), dan de y (verticaal): “eerst langs de gang, dan de trap op”.", "C.9": "Reken eerst door tot een heel uur en tel daarna de rest erbij. Een uur heeft 60 minuten, geen 100.", "C.10": "Rechthoek: lengte × breedte. Driehoek: de helft van basis × hoogte. Splits een lastige figuur in rechthoeken en driehoeken.", "C.11": "Tel alle zijden langs de rand op. Bij een cirkel is de omtrek π × de middellijn.", "C.12": "Balk: lengte × breedte × hoogte. Cilinder: grondvlak × hoogte. Let goed op de eenheden: 1 dm³ = 1 liter.", "C.13": "Wordt elke lengte k keer zo groot, dan wordt de oppervlakte k² keer en de inhoud k³ keer zo groot.", "C.14": "Zoek wat er bij elke stap bijkomt en controleer je regel op twee stappen voordat je verder rekent.", "D.1": "Lees eerst de titel, de assen en de eenheden. Pas daarna kijk je naar de staven of de lijn.", "D.2": "Zoek in elke grafiek of tabel alleen het getal dat je nodig hebt, schrijf het op en combineer pas daarna.", "D.3": "Een heel cirkeldiagram is 100% en 360°, dus 1% is 3,6°. Een percentage uit een tabel vind je met aantal gedeeld door totaal, keer 100. Voor een gemiddelde uit een tabel doe je elke waarde keer het aantal, telt alles op en deelt door het totale aantal.", "D.4": "Vul het bekende getal in de formule in en reken uit. Is de uitkomst gegeven, werk dan terug: haal eerst het vaste bedrag eraf en deel daarna.", "D.5": "Maak een tabel met de twee grootheden naast elkaar, of schrijf een woordformule op, en reken stap voor stap." };
  // Geen dezelfde opgave kort na elkaar: onthoud de laatste 200 opgaven (alleen op dit apparaat) en maak zo nodig een nieuwe (hooguit 30 pogingen).
  const RKEY = 'pabo-rwt-recent';
  const RECENT = (() => { try { return JSON.parse(W.localStorage.getItem(RKEY) || '[]').slice(-200); } catch (e) { return []; } })();
  // niv: 1 basis, 2 toetsniveau, 3 toetsklaar. Op niveau 3 meestal een 3F-opgave in meer stappen, op niveau 2 soms.
  // vast: voor de vaste proefexamens. Dan geen 'recent'-controle, zodat iedereen dezelfde opgaven krijgt.
  function maak(id, hr, niv, vast) {
    let f3 = !hr && F3[id] && Math.random() < (niv >= 3 ? 0.7 : niv === 2 ? 0.3 : 0); const g = G[id]; let q;
    for (let p = 0; p < 30; p++) {
      q = f3 ? F3[id]() : g.f(!!hr);
      if (f3 && q.alleen2 && niv >= 3) { if (p > 10) { f3 = false; } continue; }
      if (vast || !RECENT.includes(q.v + '|' + antwoordTekst(q))) break;
    }
    q.f3 = !!f3;
    if (!vast) {
      RECENT.push(q.v + '|' + antwoordTekst(q)); if (RECENT.length > 200) RECENT.shift();
      try { W.localStorage.setItem(RKEY, JSON.stringify(RECENT)); } catch (e) { /* geen opslag: alleen in deze sessie */ }
    }
    q.id = id; q.domein = g.domein; q.rm = g.rm && !hr; q.f3 = f3; return q;
  }

  W.RWT = {
    G, F3, maak, nakijken, antwoordTekst, nl, STRATEGIE,
    DOMEINEN: { A: 'Hele getallen', B: 'Verhoudingen, procenten, breuken en kommagetallen', C: 'Meten en meetkunde', D: 'Verbanden en statistiek' },
    lijst: () => Object.values(G),
    hrLijst: () => Object.values(G).filter(g => g.hr)
  };
})(typeof window !== 'undefined' ? window : globalThis);
