// vak-sync: zet de live tak van een vak in zijn map op op-niveau.nl.
// Gebruik: node tools/verhuizen/sync.mjs <vak> <pad-naar-uitgecheckte-vakrepo> [--droog]
// - kopieert alleen de bestanden van het vak (git ls-files), zonder tools, tests, .md en dergelijke
// - houdt bij welke bestanden van het vak zijn (<map>/.vak-bestanden) en verwijdert alleen die als ze weg zijn
// - weigert als een bestand al bestaat dat niet van het vak is (zoals de zoekpagina's in /rekenen/)
// - haalt de meta refresh met data-verhuis eruit (die hoort alleen op het oude domein)
// - live=false: elke html-pagina krijgt noindex
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const R = path.resolve(new URL('../..', import.meta.url).pathname);
const [vak, bron, ...rest] = process.argv.slice(2); const droog = rest.includes('--droog');
const cfg = JSON.parse(fs.readFileSync(path.join(R, 'tools/verhuizen/vakken.json'), 'utf8'))[vak];
if (!cfg || !bron) { console.error('gebruik: sync.mjs <vak> <vakrepo> [--droog]'); process.exit(2) }
const WEG = [/^\.git/, /^\.github\//, /^\.gitignore$/, /^CNAME$/, /^LICENSE$/, /^_config\.yml$/, /\.md$/i, /^tools\//, /^tests?\//,
  /(^|\/)node_modules\//, /^package(-lock)?\.json$/, /^taalcheck\.json$/, /^robots\.txt$/, /^sitemap\.xml$/,
  ...(cfg.weg || []).map(w => new RegExp('^' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(/|$)'))];
const bestanden = execFileSync('git', ['-C', bron, 'ls-files', '-z']).toString().split('\0').filter(Boolean).filter(f => !WEG.some(r => r.test(f)));
const doel = path.join(R, cfg.map), lijstPad = path.join(doel, '.vak-bestanden');
const oud = fs.existsSync(lijstPad) ? fs.readFileSync(lijstPad, 'utf8').split('\n').filter(Boolean) : [];
const oudSet = new Set(oud), nieuwSet = new Set(bestanden);
const botsing = bestanden.filter(f => !oudSet.has(f) && fs.existsSync(path.join(doel, f)));
if (botsing.length) { console.error(`✗ ${vak}: deze bestanden bestaan al op op-niveau.nl en zijn niet van het vak:\n  ` + botsing.slice(0, 20).join('\n  ')); process.exit(1) }
let nieuw = 0, anders = 0, weg = 0;
for (const f of bestanden) {
  const van = path.join(bron, f), naar = path.join(doel, f);
  let inhoud = fs.readFileSync(van);
  if (f.endsWith('.html')) {
    let t = inhoud.toString('utf8');
    t = t.replace(/[ \t]*<noscript>\s*<meta[^>]*\bdata-verhuis\b[^>]*>\s*<\/noscript>\s*\n?/gi, '');
    t = t.replace(/[ \t]*<meta[^>]*\bdata-verhuis\b[^>]*>\s*\n?/gi, '');
    if (!cfg.live && !/<meta name="robots"/i.test(t)) t = t.replace(/<head([^>]*)>/i, '<head$1>\n<meta name="robots" content="noindex">');
    if (!cfg.live) t = t.replace(/<meta name="robots" content="[^"]*">/i, '<meta name="robots" content="noindex">');
    inhoud = Buffer.from(t, 'utf8');
  }
  const was = fs.existsSync(naar) ? fs.readFileSync(naar) : null;
  if (was && was.equals(inhoud)) continue;
  was ? anders++ : nieuw++;
  if (!droog) { fs.mkdirSync(path.dirname(naar), { recursive: true }); fs.writeFileSync(naar, inhoud) }
}
for (const f of oud) if (!nieuwSet.has(f)) { weg++; if (!droog) fs.rmSync(path.join(doel, f), { force: true }) }
if (!droog) fs.writeFileSync(lijstPad, bestanden.join('\n') + '\n');
const mb = bestanden.reduce((s, f) => s + fs.statSync(path.join(bron, f)).size, 0) / 1e6;
console.log(`${droog ? '(droog) ' : ''}${vak} -> /${cfg.map}/: ${bestanden.length} bestanden (${mb.toFixed(1)} MB), ${nieuw} nieuw, ${anders} gewijzigd, ${weg} weg${cfg.live ? '' : ', noindex'}`);
