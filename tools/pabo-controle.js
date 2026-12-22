// Pabo op Niveau: controle van de vragengenerator voor de rekentoets (pabo/rwt-vragen.js).
// Maakt per eindterm 400 opgaven (ook in de hoofdrekenvorm) en controleert:
// tekst, hint en uitleg aanwezig; geen NaN/undefined; meerkeuze met het goede antwoord en zonder dubbele opties;
// het eigen goede antwoord wordt goed nagekeken; volgorde zonder dubbele blokjes. Alle 37 eindtermen aanwezig.
require('../pabo/rwt-vragen.js');
const R = globalThis.RWT;
const VERWACHT = ['0.1', '0.2', 'A.1', 'A.2', 'A.3', 'A.4', 'A.5', 'B.1', 'B.2', 'B.3', 'B.4', 'B.5', 'B.6', 'B.7', 'B.8', 'B.9', 'B.10', 'B.11',
  'C.1', 'C.2', 'C.3', 'C.4', 'C.5', 'C.6', 'C.7', 'C.8', 'C.9', 'C.10', 'C.11', 'C.12', 'C.13', 'C.14', 'D.1', 'D.2', 'D.3', 'D.4', 'D.5'];
let n = 0, fouten = [];
const ontbreekt = VERWACHT.filter(id => !R.G[id]);
if (ontbreekt.length) fouten.push('Eindtermen ontbreken: ' + ontbreekt.join(', '));
// Ook de 3F-opgaven (niveau 3 en proeftoets) worden gecontroleerd: hr = '3f'.
for (const g of R.lijst()) for (let i = 0; i < 400; i++) for (const hr of [false, true, '3f']) {
  if (hr === true && !g.hr) continue;
  if (hr === '3f' && !R.F3[g.id]) continue;
  const q = hr === '3f' ? Object.assign(R.F3[g.id](), { id: g.id }) : R.maak(g.id, hr); n++;
  const fout = m => fouten.push(`${g.id}: ${m} — ${JSON.stringify(q).slice(0, 200)}`);
  if (!q.v || !q.hint || !q.uitleg || !q.uitleg.length) fout('tekst, hint of uitleg ontbreekt');
  if (!(R.STRATEGIE || {})[g.id]) fout('aanpak (STRATEGIE) ontbreekt voor deze eindterm');
  if (/NaN|undefined|Infinity/.test(JSON.stringify(q))) fout('NaN of undefined in de opgave');
  if (q.soort === 'mc' && (!q.opties.includes(q.a) || q.opties.length < 3 || new Set(q.opties).size !== q.opties.length)) fout('meerkeuze klopt niet');
  if (q.soort === 'volgorde' && new Set(q.a).size !== q.a.length) fout('dubbele blokjes');
  if (['getal', 'tijd', 'punt'].includes(q.soort)) { const t = q.soort === 'getal' ? (q.eenheid === 'euro' ? R.antwoordTekst(q) : R.antwoordTekst(q).split(' ')[0]) : R.antwoordTekst(q); if (R.nakijken(q, t) !== true) fout('eigen antwoord wordt fout nagekeken: ' + t); }
  // Varianten die ook goed zijn: een punt als decimaalteken, en bij breuken de vereenvoudigde vorm.
  if (q.soort === 'getal' && !q.exact) { const t = R.antwoordTekst(q).replace(/^€ /, '').split(' ')[0]; if (/^−?\d+,\d+$/.test(t) && R.nakijken(q, t.replace(',', '.').replace('−', '-')) !== true) fout('antwoord met een punt wordt fout nagekeken: ' + t); }
  if (q.soort === 'vakken') { const t = q.a.map(v => R.antwoordTekst(Object.assign({ soort: 'getal' }, v)).replace(/^€ /, '').split(' ')[0]); if (R.nakijken(q, t) !== true) fout('eigen antwoorden in de vakken worden fout nagekeken: ' + t.join(' | ')); if (q.a.length < 2 || q.a.some(v => !v.label)) fout('vakken zonder label'); }
  if (q.soort === 'breuk') { const [a, b] = q.a; if (R.nakijken(q, a + '/' + b) !== true) fout('eigen breuk wordt fout nagekeken'); const k = [2, 3].find(f => !q.eenvoudig); if (k && R.nakijken(q, a * k + '/' + b * k) !== true) fout('gelijkwaardige breuk wordt fout nagekeken'); }
  // Een echte uitwerking: bij meerkeuze niet alleen "Het goede antwoord is" plus de hint.
  if (q.uitleg.some(s => /^Het goede antwoord is/.test(s)) || q.uitleg.includes(q.hint)) fout('uitwerking herhaalt alleen het antwoord of de hint');
  // Een verhouding met twee gelijke delen heeft geen kleinste deel.
  if (/verhouding (\d+) : \1\b/.test(q.v)) fout('verhouding met twee gelijke delen');
  // Bedragen met een spatie na het euroteken (Taaladvies: € 3,60).
  if (/€\d/.test(JSON.stringify(q))) fout('euroteken zonder spatie');
  // Gemiddelde snelheid: realistische snelheden, en het gewone gemiddelde van de snelheden mag niet ook goed zijn.
  if (q.vsn) { if (q.vsn.some(v => v > 100)) fout('snelheid boven 100 km/u'); if (q.a === (q.vsn[0] + q.vsn[1]) / 2) fout('gemiddelde snelheid is gelijk aan het gewone gemiddelde'); }
  if (hr === '3f' && /gemiddelde snelheid/.test(q.v) && !q.vsn) fout('opgave over gemiddelde snelheid zonder controle op de snelheden');
  // Enkelvoud bij 1: "1 schrift", niet "1 schriften".
  if (/(^|[^0-9,])1 (schriften|leerlingen|glazen|dozen|emmers|paaltjes|bomen|tegels|minuten|personen)\b/.test(R.antwoordTekst(q) + ' ' + q.uitleg.join(' '))) fout('meervoud na 1');
  if (fouten.length > 20) break;
}
if (fouten.length) { console.error(fouten.slice(0, 20).join('\n')); process.exit(1); }
console.log(`Pabo-rekentoets: ${n} opgaven uit ${R.lijst().length} eindtermen gecontroleerd (waarvan ${Object.keys(R.F3).length} met 3F-opgaven in meer stappen), alles in orde.`);
