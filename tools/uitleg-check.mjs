// Controle uitlegfilmpjes (uitleg/films): bij elk filmpje in films.json staan mp4, ondertitels en poster,
// en koppeling.json klopt (filmpjes die nog op stem wachten worden alleen gemeld), met leerdoel-ids in een geldige vorm.
// De apps lezen deze twee bestanden; een fout hier laat de filmknop in de app stil verdwijnen.
// Sinds 29-12 staan mp4, vtt en poster op media.op-niveau.nl (repo op-niveau-media). Staat die repo naast deze
// (../op-niveau-media), dan kijkt deze controle daar of de bestanden er zijn; anders alleen de twee json-bestanden.
import fs from 'node:fs';
const MAP = 'uitleg/films/';
const MEDIA = fs.existsSync('../op-niveau-media/uitleg/films/') ? '../op-niveau-media/uitleg/films/' : null;
const fout = [], let_op = [];
const films = JSON.parse(fs.readFileSync(MAP + 'films.json', 'utf8'));
const kop = JSON.parse(fs.readFileSync(MAP + 'koppeling.json', 'utf8'));
const ids = new Set();
for (const f of films) {
  if (!/^[a-z0-9-]+$/.test(f.id || '')) fout.push(`films.json: ongeldige id ${JSON.stringify(f.id)}`);
  if (!f.vak || !f.titel || !(f.groep >= 1)) fout.push(`films.json: ${f.id} mist vak, titel of groep`);
  if (ids.has(f.id)) fout.push(`films.json: ${f.id} staat er twee keer in`);
  ids.add(f.id);
  if (MEDIA) for (const ext of ['.mp4', '.vtt', '-poster.jpg']) {
    const p = `${MEDIA}${f.vak}/${f.id}${ext}`;
    if (!fs.existsSync(p) || fs.statSync(p).size === 0) fout.push(`${p} ontbreekt`);
  }
  const vtt = `${MEDIA || MAP}${f.vak}/${f.id}.vtt`;
  if (fs.existsSync(vtt) && !fs.readFileSync(vtt, 'utf8').startsWith('WEBVTT')) fout.push(`${vtt} is geen WEBVTT`);
}
for (const [vak, lijst] of Object.entries(kop)) {
  if (vak.startsWith('_')) continue;
  for (const [film, lds] of Object.entries(lijst)) {
    const f = films.find(x => x.id === film);
    if (!f) let_op.push(`${vak}/${film}`);
    else if (f.vak !== vak) fout.push(`koppeling.json: ${film} hoort bij ${f.vak}, niet bij ${vak}`);
    if (!Array.isArray(lds) || !lds.length) fout.push(`koppeling.json ${vak}: ${film} heeft geen leerdoelen`);
    else for (const ld of lds) if (typeof ld !== 'string' || !/^[A-Za-z0-9_.:-]+$/.test(ld)) fout.push(`koppeling.json ${vak}: ${film} heeft ongeldig leerdoel ${JSON.stringify(ld)}`);
  }
}
if (let_op.length) console.log(`Let op: nog niet opgenomen (wacht op stem), de app slaat ze over: ${let_op.join(', ')}`);
if (fout.length) { console.log(fout.join('\n')); console.log(`\nuitleg-check: ${fout.length} fout(en)`); process.exit(1); }
console.log(`uitleg-check${MEDIA ? ' (met bestanden op de media-site)' : ' (alleen json; bestanden staan op media.op-niveau.nl)'}: ${films.length} filmpjes en ${Object.keys(kop).filter(k => !k.startsWith('_')).length} vakken in de koppeling kloppen`);
