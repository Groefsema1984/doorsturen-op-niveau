// Maakt oefentoets-groep-8/vragen.js.
// Gebruik: REKENEN=pad/naar/RekenenopNiveau TAAL=pad/naar/TaalopNiveau node tools/oefentoets/gen.cjs
// Vaste selectie uit de gekeurde banken; aangepast na keuring Onderwijskwaliteit 23-12
// (onderwijskwaliteit/keuring/oefentoets-groep8-23-12.tsv).
const fs = require('fs'), vm = require('vm'), path = require('path');
const { laad } = require('./ex.cjs');
const OUT = path.join(__dirname, '../../oefentoets-groep-8/vragen.js');
const kaal = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

// lijst: [leerdoel, vorm, optioneel: regex die de vraag moet bevatten]
function pak(ctx, lijst, seed0) {
  const uit = []; let s = seed0;
  for (const [id, vorm, moet] of lijst) {
    let ok = null;
    for (let t = 0; t < 80 && !ok; t++) {
      let it; try { it = ctx.maakItem(id, { seed: (s += 7919), trede: 3, vorm }) } catch (e) { continue }
      if (it.vorm !== vorm) continue;
      const all = String(it.vraag || '') + String(it.fig || '') + String(it.tekst || '');
      if (/style=|<script|on\w+=/i.test(all) || it.rm) continue;
      if (moet && !moet.test(kaal(it.vraag) + ' ' + (it.opties || []).map(o => o.t).join(' / '))) continue;
      if (vorm === 'open' && (it.antw == null || String(it.antw).length > 30)) continue;
      if (vorm === 'mc' && !(it.opties && it.opties.filter(o => o.goed).length === 1)) continue;
      ok = it;
    }
    if (!ok) throw new Error('geen item voor ' + id);
    const ld = ctx.LDS.find(l => l.id === id);
    let opties = ok.opties ? ok.opties.map(o => ({ t: o.t, goed: !!o.goed, fb: o.fb || '' })) : null;
    // "Zin 1" t/m "Zin 4" in de gewone volgorde
    if (opties && opties.every(o => /^Zin \d$/.test(o.t))) opties.sort((a, b) => a.t.localeCompare(b.t));
    uit.push({ ld: id, niv: ld.niv, vorm, vraag: ok.vraag, fig: ok.model ? '' : (ok.fig || ''), tekst: ok.tekst || '', opties,
      antw: ok.antw == null ? null : ok.antw, eenheid: ok.eenheid || '' });
  }
  return uit;
}

const R = laad(process.env.REKENEN || '../RekenenopNiveau');
const rek = pak(R, [['X5.traktatie', 'open'], ['X6.kaartschaal', 'mc'], ['G1.breukvan', 'open'], ['X2.webshop', 'mc'],
  ['B2.lijngrafiek', 'open'], ['X5.tegels', 'mc'], ['X5.skeelers', 'open'], ['G3.breukoptellen', 'mc'], ['B05.gemiddelde', 'open'],
  ['X5.trein', 'mc'], ['G05.cijferkeer', 'open'], ['M06.hoeken', 'mc']], 1001);
const T = laad(process.env.TAAL || '../TaalopNiveau');
const taal = pak(T, [['S6.ww-bn', 'open', /ontdekken\) geheim/], ['S5.leestekens', 'mc', /Welke zin is goed.*herrie/], ['S6.ww-mix', 'open'],
  ['S6.tussen-n', 'mc'], ['S6.getallen', 'open'], ['S6.apostrof', 'mc'], ['Z6.formuleren', 'mc', /Meestal gaan we altijd/],
  ['S7.engels', 'open', /liken/]], 2002);
// leestekens: alleen de zin met directe rede (komma en aanhalingstekens)
if (!/herrie/.test(kaal(taal[1].opties.map(o => o.t).join(' ')))) throw new Error('S5.leestekens: verkeerde vraag');

// Leestekst: Begrijpend Lezen n6-bij-1, met de verbeteringen uit de keuring (zinnen korter, feit, accent)
const c = { console, window: {}, document: {} }; vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../../begrijpend-lezen/bl-teksten.js'), 'utf8') + ';globalThis.T=BL_TEKSTEN;', c);
const t = c.T.find(x => x.id === 'n6-bij-1');
const al = JSON.parse(JSON.stringify(t.al));
const zet = (a, z, oud, nieuw) => { const i = al[a].indexOf(oud); if (i < 0 || (z != null && i !== z)) throw new Error('tekst veranderd: ' + oud); al[a].splice(i, 1, ...nieuw) };
zet(0, 1, 'Bedrijven, scholen en buurtverenigingen beginnen er een, omdat ze iets willen doen voor de bij.', ['Bedrijven, scholen en buurtverenigingen beginnen er één, omdat ze iets willen doen voor de bij.']);
zet(1, 2, 'Bijna alle andere soorten zijn wilde bijen, en de helft daarvan staat op de Rode Lijst van bedreigde soorten.', ['Alle andere soorten zijn wilde bijen.', 'Ongeveer de helft daarvan staat op de Rode Lijst van bedreigde soorten.']);
zet(2, 2, 'Staan er veel kasten bij elkaar, dan halen die bijen een groot deel van de nectar en het stuifmeel weg.', ['Staan er veel kasten bij elkaar?', 'Dan halen die bijen veel nectar en stuifmeel weg.']);
zet(4, 1, 'Een bijenkast op het dak lijkt een groene keuze, maar meer bloemen helpen de natuur meer.', ['Een bijenkast op het dak lijkt een groene keuze.', 'Maar meer bloemen helpen de natuur meer.']);
const V = t.vragen, o = (txt, ok) => ok ? { t: txt, ok: 1 } : { t: txt };
// goede antwoorden op wisselende plekken (C, B, -, D, -, A, -, C)
const zetGoed = (q, plek) => { const goed = q.o.find(x => x.ok), rest = q.o.filter(x => !x.ok); rest.splice(plek, 0, goed); return rest };
const lees = [
  { vorm: 'mc', v: V[0].v, o: zetGoed(V[0], 2), uitleg: V[0].uitleg },
  { vorm: 'mc', v: V[1].v, o: zetGoed(V[1], 1), uitleg: V[1].uitleg },
  { vorm: 'klik', v: 'Klik op een zin waarin de schrijver zelf een mening geeft.', ok: [[0, 2], [4, 0], [4, 1], [4, 2]], al: null,
    uitleg: '"Ik vind dat een goed advies" en "Dat klinkt sympathiek" zeggen wat de schrijver zelf vindt. Dat is een mening, geen feit.' },
  { vorm: 'mc', v: V[3].v, o: zetGoed(V[3], 3), uitleg: V[3].uitleg },
  { vorm: 'wn', v: V[4].v, ok: V[4].ok, uitleg: V[4].uitleg },
  { vorm: 'mc', v: 'In alinea 4 staat: "Daar hebben alle soorten iets aan." Waar verwijst "Daar" naar?',
    o: [o('de berm, de tuin zonder tegels en het bijenhotel', 1), o('de bijenkasten op het dak'), o('de onderzoekers'), o('de wilde bijen')],
    uitleg: '"Daar" gaat terug naar de zin ervoor: een bloemrijke berm, een tuin zonder tegels of een bijenhotel.' },
  { vorm: 'wn', v: V[6].v, ok: V[6].ok, uitleg: V[6].uitleg },
  { vorm: 'mc', v: 'In alinea 1 staat: "Dat klinkt sympathiek." Wat betekent "sympathiek" hier?',
    o: [o('duur'), o('moeilijk'), o('aardig en goedbedoeld', 1), o('gevaarlijk')],
    uitleg: 'Iets sympathieks klinkt aardig: de bedrijven en scholen willen de bij helpen.' }
];
for (const q of lees) if (q.vorm === 'mc' && q.o.filter(x => x.ok).length !== 1) throw new Error('mc zonder één goed antwoord');
const lezen = { id: t.id, titel: t.titel, al, vragen: lees };
const data = { gemaakt: '2026-12-23', bron: 'Rekenen op Niveau, Taal op Niveau en Begrijpend Lezen (groep 7-8), vaste selectie', rekenen: rek, taal, lezen };
fs.writeFileSync(OUT, '/* Oefentoets groep 8: vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen.\n   Gemaakt met tools/oefentoets/gen.cjs. Niet met de hand wijzigen. */\nconst OT_VRAGEN = ' + JSON.stringify(data, null, 1) + ';\n');
console.log(rek.length, taal.length, lezen.vragen.length);
for (const x of [...rek, ...taal]) console.log(x.ld, x.vorm, '|', kaal(x.vraag).slice(-110), '|', x.opties ? x.opties.map(o => (o.goed ? '*' : '') + o.t).join(' / ') : x.antw + ' ' + x.eenheid);
