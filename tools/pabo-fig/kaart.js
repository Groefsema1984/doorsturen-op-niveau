/* Maakt kaarten (SVG) voor de pabo-toetsen uit de kaartgegevens van Topo op Niveau.
   Gebruik: node tools/pabo-fig/maak.js [pad naar topoopniveau/data] */
'use strict';
const fs = require('fs'), path = require('path');
const KLEUR = { zee: '#dfe9f3', buur: '#ecebe6', land: '#fbfaf6', water: '#a9c4de', grens: '#8b8b8b', rivier: '#7fa6cc', meer: '#a9c4de', lijn: '#555' };
const kaarten = {};
function laad(dir, id) {
  if (kaarten[id]) return kaarten[id];
  let d; global.TOPO_DATA = x => { d = x; };
  // eslint-disable-next-line no-eval
  eval(fs.readFileSync(path.join(dir, id + '.js'), 'utf8'));
  return (kaarten[id] = d);
}
const pad = g => g.map(r => 'M' + r.reduce((s, v, i) => s + (i % 2 ? ',' + v : (i ? 'L' : '') + v), '') + 'Z').join('');
const lijn = g => g.map(r => 'M' + r.reduce((s, v, i) => s + (i % 2 ? ',' + v : (i ? 'L' : '') + v), '')).join('');
function midden(it) {
  if (it.lp) return it.lp; if (it.p) return it.p;
  const r = it.g[0]; let x = 0, y = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; } return [x / (r.length / 2), y / (r.length / 2)];
}
/* spec: { kaart:'nl'|'eu'|'wereld', vb:[x,y,w,h], merk:[{id:'plaats:Rotterdam' of item-sleutel, l:'A', vlak:true, dx, dy (label verschuiven, met lijntje), at (0-1: plek op een lijn)}], punten:[{p:[x,y], l:'1'}], titel } */
function zoek(d, id) {
  if (d.items[id]) return d.items[id];
  // ook op naam: 'Rotterdam' of 'rivier:Rijn' (soort vóór de dubbele punt)
  const [soort, naam] = id.includes(':') ? id.split(':') : [null, id];
  const k = Object.keys(d.items).filter(k => d.items[k].n === naam && (!soort || k.startsWith(soort + ':')));
  if (k.length !== 1) throw new Error(`${k.length ? 'Dubbelzinnig' : 'Onbekend'} item ${id} in ${d.id}: ${k.join(', ')}`);
  return d.items[k[0]];
}
// Uitsnede rond de gemarkeerde items, met marge en een verhouding van ongeveer 4 : 3.
function omvang(d, spec) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const neem = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  for (const m of [...(spec.merk || []), ...(spec.ook || []).map(id => ({ id }))]) {
    const it = zoek(d, m.id);
    if (it.p) neem(...it.p); else it.g.forEach(r => { for (let i = 0; i < r.length; i += 2) neem(r[i], r[i + 1]); });
  }
  let w = x1 - x0, h = y1 - y0; const m = spec.zoom === true ? 0.25 : spec.zoom;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; w = Math.max(w * (1 + 2 * m), h * (1 + 2 * m) * 1.25, d.vb[2] / 12); h = w * 0.8;
  return [cx - w / 2, cy - h / 2, w, h].map(v => +v.toFixed(1));
}
function maakKaart(dir, spec) {
  const d = laad(dir, spec.kaart), vb = spec.vb || (spec.zoom ? omvang(d, spec) : d.vb), sch = Math.max(vb[2], vb[3]) / 700;
  const klein = !spec.zoom && spec.kaart !== 'nl', r = (klein ? 14 : 20) * sch, fs_ = (klein ? 17 : 24) * sch, sw = (klein ? 1.8 : 2.2) * sch;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" font-family="Lexend, Arial, sans-serif"><desc>Eigen werk Op Niveau, alle rechten voorbehouden. Kaartgegevens: Natural Earth (publiek domein) en de kaartdata van Topo op Niveau.</desc>`;
  s += `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${KLEUR.zee}"/>`;
  for (const b of d.basis) {
    const k = b.k;
    if (k === 'grens' || k === 'rivier') s += `<path d="${b.d}" fill="none" stroke="${KLEUR[k]}" stroke-width="${(k === 'rivier' ? 1.3 : 0.8) * sch}" stroke-linejoin="round"/>`;
    else s += `<path d="${b.d}" fill="${KLEUR[k] || KLEUR.land}" stroke="${k === 'land' ? '#9a9a9a' : 'none'}" stroke-width="${0.6 * sch}"/>`;
  }
  for (const v of spec.vlakken || []) s += `<path d="${pad(zoek(d, v.id).g)}" fill="${v.kleur}" stroke="#666" stroke-width="${0.7 * sch}"/>`;
  const merk = spec.merk || [];
  for (const m of merk) {
    const it = zoek(d, m.id);
    if (it.v === 'poly' && m.vlak !== false) s += `<path d="${pad(it.g)}" fill="${m.kleur || '#f2b35c'}" fill-opacity="0.75" stroke="#b5651d" stroke-width="${sw}"/>`;
    if (it.v === 'lijn') s += `<path d="${lijn(it.g)}" fill="none" stroke="#c0392b" stroke-width="${3 * sch}" stroke-linecap="round"/>`;
  }
  // Gebied dat in de kaartdata bij een land hoort maar niet gekleurd mag worden (bijv. Westelijke Sahara bij Marokko, VN-grens).
  for (const v of spec.bedek || []) s += `<path d="${pad(zoek(d, v).g)}" fill="${KLEUR.land}" stroke="#9a9a9a" stroke-width="${0.8 * sch}"/>`;
  // Labels: bij een groot vlak in het midden; bij een klein vlak, een rivier of een gebergte ernaast met een lijntje,
  // zodat het label de vorm niet bedekt. Labels overlappen elkaar niet.
  const geplaatst = [], vrij = (x, y) => geplaatst.every(q => Math.hypot(q[0] - x, q[1] - y) > 2.4 * r) && x - r > vb[0] && x + r < vb[0] + vb[2] && y - r > vb[1] && y + r < vb[1] + vb[3];
  const doos = it => { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; (it.g || [it.p]).forEach(g => { for (let i = 0; i < g.length; i += 2) { x0 = Math.min(x0, g[i]); x1 = Math.max(x1, g[i]); y0 = Math.min(y0, g[i + 1]); y1 = Math.max(y1, g[i + 1]); } }); return [x1 - x0, y1 - y0]; };
  const HOEK = [-45, -135, 45, 135, 0, 180, -90, 90].map(a => a * Math.PI / 180);
  const opLijn = (it, f) => { const r = it.g.reduce((a, b) => (b.length > a.length ? b : a)); const i = 2 * Math.round(f * (r.length / 2 - 1)); return [r[i], r[i + 1]]; };
  const labels = [...merk.map(m => { const it = zoek(d, m.id); const [x, y] = m.at != null && it.g ? opLijn(it, m.at) : midden(it); return { it, m, l: m.l, punt: it.v === 'punt', px: x, py: y }; }),
    ...(spec.punten || []).map(p => ({ l: p.l, punt: true, px: p.p[0], py: p.p[1] }))];
  for (const L of labels) {
    if (L.punt) s += `<circle cx="${L.px}" cy="${L.py}" r="${6 * sch}" fill="#0c1d48"/>`;
    if (!L.l) continue;
    let lx = L.px, ly = L.py, lijntje = false;
    if (L.m && (L.m.dx || L.m.dy)) { lx += (L.m.dx || 0) * sch; ly += (L.m.dy || 0) * sch; lijntje = Math.hypot(L.m.dx || 0, L.m.dy || 0) > 1; }
    else {
      const [w, h] = L.it ? doos(L.it) : [0, 0];
      const binnen = L.it && L.it.v === 'poly' && Math.min(w, h) > 3.2 * r && vrij(lx, ly);
      if (!binnen) {
        const afst = L.punt ? 1.9 * r : Math.max(w, h) / 2 * (L.it && L.it.v === 'lijn' ? 0.35 : 1) + 1.7 * r;
        let k = HOEK.map(a => [L.px + Math.cos(a) * afst, L.py + Math.sin(a) * afst]).find(([x, y]) => vrij(x, y));
        if (!k) k = HOEK.map(a => [L.px + Math.cos(a) * afst * 1.8, L.py + Math.sin(a) * afst * 1.8]).find(([x, y]) => vrij(x, y)) || [L.px + afst * 0.7, L.py - afst * 0.7];
        [lx, ly] = k; lijntje = !L.punt;
      }
    }
    geplaatst.push([lx, ly]);
    if (lijntje) s += `<line x1="${L.px}" y1="${L.py}" x2="${lx}" y2="${ly}" stroke="#0c1d48" stroke-width="${1.4 * sch}"/><circle cx="${L.px}" cy="${L.py}" r="${3 * sch}" fill="#0c1d48"/>`;
    s += `<circle cx="${lx}" cy="${ly}" r="${r}" fill="#fff" stroke="#0c1d48" stroke-width="${sw}"/><text x="${lx}" y="${ly + fs_ * 0.36}" font-size="${fs_}" font-weight="700" text-anchor="middle" fill="#0c1d48">${L.l}</text>`;
  }
  if (spec.noord !== false) { const x = vb[0] + vb[2] - 22 * sch, y = vb[1] + 14 * sch; s += `<path d="M${x},${y} l${-6 * sch},${16 * sch} l${6 * sch},${-4 * sch} l${6 * sch},${4 * sch}Z" fill="#0c1d48"/><text x="${x}" y="${y + 30 * sch}" font-size="${11 * sch}" text-anchor="middle" fill="#0c1d48">N</text>`; }
  if (spec.legenda) {
    const sch = vb[2] / 500, x = vb[0] + 10 * sch, h = 22 * sch; let y = vb[1] + vb[3] - (spec.legenda.length * h + 40 * sch);
    s += `<rect x="${x}" y="${y}" width="${210 * sch}" height="${spec.legenda.length * h + 34 * sch}" fill="#fff" stroke="#999" stroke-width="${0.8 * sch}"/>`;
    s += `<text x="${x + 10 * sch}" y="${y + 20 * sch}" font-size="${14 * sch}" font-weight="700" fill="#222">${spec.legendaTitel || 'Legenda'}</text>`;
    spec.legenda.forEach(([kleur, tekst], i) => { const yy = y + 30 * sch + i * h; s += `<rect x="${x + 10 * sch}" y="${yy}" width="${22 * sch}" height="${16 * sch}" fill="${kleur}" stroke="#666" stroke-width="${0.6 * sch}"/><text x="${x + 40 * sch}" y="${yy + 13 * sch}" font-size="${13 * sch}" fill="#222">${tekst}</text>`; });
  }
  return s + '</svg>';
}
module.exports = { maakKaart, laad, zoek };
