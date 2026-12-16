/* Grafieken (SVG) voor de pabo-toetsen: klimaatgrafiek, lijngrafiek, staafgrafiek, bevolkingspiramide, hoogtelijnen. */
'use strict';
const F = 'font-family="Lexend, Arial, sans-serif"', INKT = '#222', ZACHT = '#888', LIJN = '#c0392b', STAAF = '#5b8fc7';
const MND = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}"${o.includes('font-size') ? '' : ' font-size="12"'}${o.includes('fill=') ? '' : ` fill="${INKT}"`} ${o}>${s}</text>`;
const svg = (w, h, inhoud) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${F}><desc>Eigen werk Op Niveau, alle rechten voorbehouden.</desc><rect width="${w}" height="${h}" fill="#fff"/>${inhoud}</svg>`;

// Klimaatgrafiek: temperatuur (lijn, links, °C) en neerslag (staven, rechts, mm). Vaste schaal: 10 °C = 20 mm.
function klimaat({ titel, temp, neerslag, tMin = -20, tMax = 40 }) {
  const W = 420, H = 320, x0 = 50, x1 = 370, y0 = 40, y1 = 280, bw = (x1 - x0) / 12;
  // Neerslag op een eigen schaal rechts, met dezelfde zes vakken als de temperatuur.
  const vakken = (tMax - tMin) / 10, stap = [10, 20, 25, 50, 100, 150, 200].find(v => v * vakken >= Math.max(...neerslag)) || 200, nMax = stap * vakken;
  const yT = v => y1 - (v - tMin) / (tMax - tMin) * (y1 - y0), yN = v => y1 - v / nMax * (y1 - y0);
  let s = t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"');
  for (let v = tMin; v <= tMax; v += 10) s += `<line x1="${x0}" x2="${x1}" y1="${yT(v)}" y2="${yT(v)}" stroke="#e3e3e3"/>` + t(x0 - 6, yT(v) + 4, v, 'text-anchor="end"');
  for (let i = 0; i <= vakken; i++) s += t(x1 + 6, yN(i * stap) + 4, i * stap, `fill="${STAAF}"`);
  neerslag.forEach((n, i) => { s += `<rect x="${x0 + i * bw + 3}" y="${yN(n)}" width="${bw - 6}" height="${y1 - yN(n)}" fill="${STAAF}"/>`; });
  s += `<polyline points="${temp.map((v, i) => `${x0 + (i + .5) * bw},${yT(v)}`).join(' ')}" fill="none" stroke="${LIJN}" stroke-width="2.5"/>`;
  if (tMin < 0) s += `<line x1="${x0}" x2="${x1}" y1="${yT(0)}" y2="${yT(0)}" stroke="#999"/>`;
  s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#999"/>`;
  MND.forEach((m, i) => { s += t(x0 + (i + .5) * bw, y1 + 16, m, 'text-anchor="middle"'); });
  s += t(x0 - 6, y0 - 8, '°C', 'text-anchor="end" fill="' + LIJN + '"') + t(x1 + 6, y0 - 8, 'mm', 'fill="' + STAAF + '"');
  s += t(x0, H - 6, '— temperatuur', `fill="${LIJN}"`) + t(x0 + 120, H - 6, '▮ neerslag', `fill="${STAAF}"`);
  return svg(W, H + 4, s);
}
// Lijngrafiek met één of meer reeksen: { titel, x:[...], reeksen:[{naam, y:[...]}], yMax, yStap, eenheid }
function lijn({ titel, x, reeksen, yMin = 0, yMax, yStap, eenheid = '', xLabel = '' }) {
  const W = 460, H = 300, x0 = 56, x1 = 440, y0 = 40, y1 = 250, kl = ['#1f5fa8', LIJN, '#2e8b57', '#8e44ad'];
  const xs = v => x0 + (v - x[0]) / (x[x.length - 1] - x[0]) * (x1 - x0), ys = v => y1 - (v - yMin) / (yMax - yMin) * (y1 - y0);
  let s = t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"');
  for (let v = yMin; v <= yMax + 1e-9; v += yStap) s += `<line x1="${x0}" x2="${x1}" y1="${ys(v)}" y2="${ys(v)}" stroke="#e3e3e3"/>` + t(x0 - 6, ys(v) + 4, String(+v.toFixed(2)).replace('.', ','), 'text-anchor="end"');
  x.forEach(v => { s += t(xs(v), y1 + 16, v, 'text-anchor="middle"'); });
  reeksen.forEach((r, i) => { s += `<polyline points="${r.y.map((v, j) => `${xs(x[j])},${ys(v)}`).join(' ')}" fill="none" stroke="${kl[i]}" stroke-width="2.5"/>` + r.y.map((v, j) => `<circle cx="${xs(x[j])}" cy="${ys(v)}" r="3" fill="${kl[i]}"/>`).join(''); if (reeksen.length > 1) s += t(x0 + i * 140, H - 6, '— ' + r.naam, `fill="${kl[i]}"`); });
  s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#999"/>` + t(x0 - 6, y0 - 10, eenheid, 'text-anchor="start" fill="' + ZACHT + '"');
  if (xLabel) s += t((x0 + x1) / 2, y1 + 32, xLabel, 'text-anchor="middle" fill="' + ZACHT + '"');
  return svg(W, H + 4, s);
}
// Staafgrafiek: { titel, labels:[...], waarden:[...], yMax, yStap, eenheid }
function staaf({ titel, labels, waarden, yMax, yStap, eenheid = '' }) {
  const W = 460, H = 300, x0 = 56, x1 = 440, y0 = 40, y1 = 240, bw = (x1 - x0) / labels.length;
  const ys = v => y1 - v / yMax * (y1 - y0);
  let s = t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"');
  for (let v = 0; v <= yMax; v += yStap) s += `<line x1="${x0}" x2="${x1}" y1="${ys(v)}" y2="${ys(v)}" stroke="#e3e3e3"/>` + t(x0 - 6, ys(v) + 4, String(v).replace('.', ','), 'text-anchor="end"');
  waarden.forEach((v, i) => { s += `<rect x="${x0 + i * bw + bw * .18}" y="${ys(v)}" width="${bw * .64}" height="${y1 - ys(v)}" fill="${STAAF}"/>`; });
  labels.forEach((l, i) => { l.split('|').forEach((d, j) => { s += t(x0 + (i + .5) * bw, y1 + 16 + j * 14, d, 'text-anchor="middle"'); }); });
  s += `<line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="#999"/>` + t(x0 - 6, y0 - 10, eenheid, 'fill="' + ZACHT + '"');
  return svg(W, H + 10, s);
}
// Bevolkingspiramide: percentages per leeftijdsgroep van 5 jaar, van jong naar oud. Twee naast elkaar mogelijk.
function piramide({ titels, reeksen: ruw, max = 8 }) {
  // Zet elke piramide om naar procenten van de hele bevolking (mannen + vrouwen = 100).
  const reeksen = ruw.map(r => { const tot = [...r.man, ...r.vrouw].reduce((a, b) => a + b, 0); return { man: r.man.map(v => v * 100 / tot), vrouw: r.vrouw.map(v => v * 100 / tot) }; });
  const n = reeksen[0].man.length, PW = 230, W = PW * reeksen.length + 20, H = 40 + n * 13 + 40;
  let s = '';
  reeksen.forEach((r, k) => {
    const ox = 10 + k * PW, mid = ox + PW / 2, sc = (PW / 2 - 14) / max;
    s += t(mid, 22, titels[k], 'font-size="15" font-weight="700" text-anchor="middle"');
    for (let i = 0; i < n; i++) {
      const y = 40 + (n - 1 - i) * 13;
      s += `<rect x="${mid - 2 - r.man[i] * sc}" y="${y}" width="${r.man[i] * sc}" height="11" fill="#5b8fc7"/><rect x="${mid + 2}" y="${y}" width="${r.vrouw[i] * sc}" height="11" fill="#e39b6b"/>`;
      if (k === 0 && i % 4 === 0) s += t(ox + 2, y + 10, i * 5, 'font-size="10" fill="' + ZACHT + '"');
    }
    s += t(mid - 8, H - 22, 'mannen', 'font-size="11" text-anchor="end" fill="#3b6fa7"') + t(mid + 8, H - 22, 'vrouwen', 'font-size="11" fill="#c06b3b"');
    s += t(mid, H - 6, `% van de bevolking (max ${max})`, 'font-size="10" text-anchor="middle" fill="' + ZACHT + '"');
  });
  return svg(W, H, s);
}
// Hoogtelijnen: heuvel als ellipsen, met een steile kant (lijnen dichter bij elkaar) en punten.
function hoogte({ titel, lijnen = [10, 20, 30, 40, 50], punten = [], steil = 'oost' }) {
  const W = 420, H = 320, cx = 210, cy = 170;
  let s = t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"');
  const dx = steil === 'oost' ? 1 : -1;
  lijnen.forEach((h, i) => {
    const k = lijnen.length - i, rx = 28 + k * 30, ry = 20 + k * 20, verschuif = dx * (k * 14);
    s += `<ellipse cx="${cx - verschuif}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#8a5a2b" stroke-width="1.4"/>`;
    s += t(cx - verschuif, cy - ry - 3, h + ' m', 'font-size="10" text-anchor="middle" fill="#8a5a2b"');
  });
  punten.forEach(p => { s += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#0c1d48"/>` + t(p.x + 8, p.y - 6, p.l, 'font-size="14" font-weight="700" fill="#0c1d48"'); });
  s += `<path d="M395,40 l-6,16 l6,-4 l6,4Z" fill="#0c1d48"/>` + t(395, 70, 'N', 'font-size="11" text-anchor="middle"');
  return svg(W, H, s);
}
// Tijdbalk: { titel, van, tot, stap, merk:[{jaar, l}], vakken:[{van, tot, naam}] }. Negatieve jaren zijn v.C.
function tijdbalk({ titel, van, tot, stap, merk = [], vakken = [] }) {
  const W = 560, H = 190, x0 = 30, x1 = 530, y = 110, xs = j => x0 + (j - van) / (tot - van) * (x1 - x0);
  const jr = j => j < 0 ? `${-j} v.C.` : j === 0 ? 'begin jaartelling' : String(j); // er bestaat geen jaar 0
  let s = titel ? t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"') : '';
  const kl = ['#e8eef7', '#f6ead9'];
  vakken.forEach((v, i) => { s += `<rect x="${xs(v.van)}" y="${y - 14}" width="${xs(v.tot) - xs(v.van)}" height="28" fill="${kl[i % 2]}" stroke="#b9c2d0"/>` + t((xs(v.van) + xs(v.tot)) / 2, y + 4, v.naam, 'font-size="11" text-anchor="middle"'); });
  const ya = vakken.length ? y + 14 : y;
  s += `<line x1="${x0}" x2="${x1}" y1="${ya}" y2="${ya}" stroke="#333" stroke-width="2"/>`;
  for (let j = van; j <= tot; j += stap) s += `<line x1="${xs(j)}" x2="${xs(j)}" y1="${ya - 6}" y2="${ya + 6}" stroke="#333"/>` + t(xs(j), ya + (j === 0 ? 38 : 22), jr(j), 'font-size="12" text-anchor="middle"' + (j === 0 ? ' font-style="italic"' : ''));
  merk.forEach(m => { const x = xs(m.jaar); s += `<line x1="${x}" x2="${x}" y1="${y - 14}" y2="${y - 42}" stroke="#0c1d48" stroke-width="1.5"/><circle cx="${x}" cy="${y - 54}" r="12" fill="#fff" stroke="#0c1d48" stroke-width="1.6"/>` + t(x, y - 49, m.l, 'font-size="14" font-weight="700" text-anchor="middle" fill="#0c1d48"'); });
  return svg(W, H, s);
}
// Stroomkring: soort 'serie' (L1 en L2 achter elkaar) of 'parallel' (L1, L2 en eventueel L3 naast elkaar).
// Schakelaar S1 zit in de hoofdleiding, S2 bij L2 (alleen bij parallel). open: lijst van open schakelaars.
function kring({ soort, lampen = 2, open = [], titel = '' }) {
  const W = 440, H = 290, L = '#222';
  const ln = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${L}" stroke-width="2"/>`;
  const lampV = (x, y, n) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff8d6" stroke="${L}" stroke-width="2"/><path d="M${x - 10},${y - 10}L${x + 10},${y + 10}M${x - 10},${y + 10}L${x + 10},${y - 10}" stroke="${L}" stroke-width="1.5"/>` + t(x + 20, y + 5, n, 'font-size="13" font-weight="700"');
  const schakH = (x, y, n, o) => `<circle cx="${x}" cy="${y}" r="3" fill="${L}"/><circle cx="${x + 36}" cy="${y}" r="3" fill="${L}"/><line x1="${x}" y1="${y}" x2="${x + 34}" y2="${o ? y - 18 : y}" stroke="${L}" stroke-width="2.5"/>` + t(x + 18, y - 24, n, 'font-size="13" font-weight="700" text-anchor="middle"');
  const schakV = (x, y, n, o) => `<circle cx="${x}" cy="${y}" r="3" fill="${L}"/><circle cx="${x}" cy="${y + 36}" r="3" fill="${L}"/><line x1="${x}" y1="${y}" x2="${o ? x + 18 : x}" y2="${y + 34}" stroke="${L}" stroke-width="2.5"/>` + t(x - 22, y + 22, n, 'font-size="13" font-weight="700" text-anchor="middle"');
  let s = titel ? t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"') : '';
  // batterij links (lange streep is de pluspool)
  s += `<line x1="46" y1="140" x2="94" y2="140" stroke="${L}" stroke-width="3"/><line x1="58" y1="152" x2="82" y2="152" stroke="${L}" stroke-width="7"/>`;
  s += ln([[70, 140], [70, 60], [150, 60]]) + schakH(150, 60, 'S1', open.includes('S1'));
  if (soort === 'serie') {
    s += ln([[186, 60], [380, 60], [380, 136]]) + lampV(380, 150, 'L1') + ln([[380, 164], [380, 250], [244, 250]]);
    s += `<circle cx="230" cy="250" r="14" fill="#fff8d6" stroke="${L}" stroke-width="2"/><path d="M220,240L240,260M220,260L240,240" stroke="${L}" stroke-width="1.5"/>` + t(230, 280, 'L2', 'font-size="13" font-weight="700" text-anchor="middle"');
    s += ln([[216, 250], [70, 250], [70, 152]]);
  } else {
    const xs = lampen === 3 ? [200, 290, 380] : [250, 380];
    s += ln([[186, 60], [xs[xs.length - 1], 60]]) + ln([[70, 152], [70, 250], [xs[xs.length - 1], 250]]);
    xs.forEach((x, i) => {
      if (i === 1) s += ln([[x, 60], [x, 80]]) + schakV(x, 80, 'S2', open.includes('S2')) + ln([[x, 116], [x, 146]]) + lampV(x, 160, 'L2') + ln([[x, 174], [x, 250]]);
      else s += ln([[x, 60], [x, 146]]) + lampV(x, 160, 'L' + (i + 1)) + ln([[x, 174], [x, 250]]);
    });
  }
  return svg(W, H, s);
}
// Hefboom: plank met gaatjes -5 tot 5, draaipunt in het midden, gewichten { pos, kg }.
function hefboom({ titel = '', gewichten = [] }) {
  const W = 460, H = 220, cx = 230, y = 120, d = 38;
  let s = titel ? t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"') : '';
  s += `<rect x="${cx - 5.5 * d}" y="${y - 6}" width="${11 * d}" height="12" fill="#c9a26b" stroke="#7a5a2b"/><path d="M${cx},${y + 6} l-22,50 h44Z" fill="#8a8f99"/>`;
  for (let i = -5; i <= 5; i++) s += `<circle cx="${cx + i * d}" cy="${y}" r="2.5" fill="#5a3d16"/>` + (i ? t(cx + i * d, y + 26, Math.abs(i), 'font-size="11" text-anchor="middle" fill="#555"') : '');
  gewichten.forEach(g => { const x = cx + g.pos * d; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 22}" stroke="#333"/><rect x="${x - 15}" y="${y - 52}" width="30" height="30" rx="3" fill="#4a5d7e"/>` + t(x, y - 32, g.kg + ' kg', 'font-size="11" text-anchor="middle" fill="#fff"'); });
  return svg(W, H, s);
}
// Voedselweb: knopen { n, x, y } en pijlen [van, naar] (de pijl wijst naar wie eet).
function web({ titel = '', knopen, pijlen }) {
  const W = 480, H = 320, k = Object.fromEntries(knopen.map(n => [n.n, n]));
  let s = (titel ? t(W / 2, 22, titel, 'font-size="15" font-weight="700" text-anchor="middle"') : '') + '<defs><marker id="p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10Z" fill="#333"/></marker></defs>';
  pijlen.forEach(([a, b]) => {
    const A = k[a], B = k[b], dx = B.x - A.x, dy = B.y - A.y, f = Math.min(56 / Math.abs(dx || 1e-9), 18 / Math.abs(dy || 1e-9));
    s += `<line x1="${A.x + dx * f}" y1="${A.y + dy * f}" x2="${B.x - dx * f}" y2="${B.y - dy * f}" stroke="#333" stroke-width="1.6" marker-end="url(#p)"/>`;
  });
  knopen.forEach(n => { s += `<rect x="${n.x - 52}" y="${n.y - 14}" width="104" height="28" rx="14" fill="#eef4ea" stroke="#5c8a4a"/>` + t(n.x, n.y + 5, n.n, 'font-size="12" text-anchor="middle"'); });
  return svg(W, H, s);
}
module.exports = { klimaat, lijn, staaf, piramide, hoogte, tijdbalk, kring, hefboom, web };
