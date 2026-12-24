/* Pabo op Niveau: herhaalmomenten per onderdeel, alleen op dit apparaat.
   Fout = morgen opnieuw. Goed en op niveau = steeds later terug: na 1, 3, 7 en daarna 14 dagen.
   Oefenen verspreid over dagen en jezelf overhoren werkt beter dan veel tegelijk (Cepeda e.a. 2006, Dunlosky e.a. 2013). */
(function (W) {
  'use strict';
  const STAPPEN = [1, 3, 7, 14];
  const dag = d => { const x = new Date(d || Date.now()); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const plus = (v, n) => { const [j, m, d] = v.split('-').map(Number); return dag(new Date(j, m - 1, d + n)); };
  const opNiveau = (e, min) => !!(e.laatste && e.laatste.length >= min && e.laatste.reduce((s, x) => s + x, 0) / e.laatste.length >= .8);
  // Na elk antwoord: e is het voortgangsobject van één onderdeel, min het aantal antwoorden voor 'op niveau'.
  function plan(e, goed, min, nu) {
    const v = dag(nu);
    if (!goed) { e.stap = 0; e.herhaal = plus(v, 1); }
    else if (opNiveau(e, min)) {
      if (e.dag !== v || !e.herhaal || e.herhaal <= v) { const s = e.stap || 0; e.herhaal = plus(v, STAPPEN[Math.min(s, STAPPEN.length - 1)]); e.stap = s + 1; }
    } else if (!e.herhaal || e.herhaal <= v) e.herhaal = plus(v, 1);
    e.dag = v;
    return e;
  }
  // Onderdelen die vandaag (of eerder) aan de beurt zijn.
  const teHerhalen = (lijst, nu) => { const v = dag(nu); return Object.keys(lijst || {}).filter(id => lijst[id].herhaal && lijst[id].herhaal <= v); };
  // Adaptief oefenen: elk onderdeel heeft drie niveaus.
  // 1 Basis: eenvoudiger vragen, bij rekenen met een tip vooraf. 2 Toetsniveau: vragen zoals in de toets, met een hint bij een fout.
  // 3 Toetsklaar: de moeilijkste vragen, één poging, zonder hint, zoals in de echte toets.
  // Omhoog na 4 goed van de laatste 5 (of 4 van 4). Omlaag na 3 fout van de laatste 5. De instaptoets bepaalt waar je begint.
  const NIVEAUS = ['Basis', 'Toetsniveau', 'Toetsklaar'];
  function niveauStap(e, goed) {
    e.niv = e.niv || 1; e.rij = (e.rij || []).concat(goed ? 1 : 0).slice(-5);
    const g = e.rij.reduce((s, x) => s + x, 0), f = e.rij.length - g;
    if (e.niv < 3 && e.rij.length >= 4 && f <= 1 && g >= 4) { e.niv++; e.rij = []; delete e.start; return 1; }
    if (e.niv > 1 && f >= 3) { e.niv--; e.rij = []; delete e.start; return -1; }
    return 0;
  }
  const startNiveau = p => p >= .8 ? 3 : p >= .5 ? 2 : 1;
  const niveauChip = n => `<span class="p-niv n${n || 1}" title="Niveau ${n || 1} van 3">Niveau ${n || 1} · ${NIVEAUS[(n || 1) - 1]}</span>`;
  const niveauMelding = r => r > 0 ? '<div class="p-fb goed p-nivmeld"><b>Niveau omhoog!</b> Je maakt dit onderdeel goed. De volgende vragen worden moeilijker.</div>' : r < 0 ? '<div class="p-fb hint p-nivmeld"><b>Even een stapje terug.</b> We oefenen dit onderdeel eerst op een lager niveau, daarna ga je weer omhoog.</div>' : '';
  // Toegang: alleen de instaptoetsen zijn open. Volledige toegang (oefenen, proeftoets, tempo, herhalen) komt met de licentie.
  // Testen: ?alles=1 zet alles open op dit apparaat, ?alles=0 zet het weer dicht.
  // Volledige toegang = een geldige licentiecode op dit apparaat (zie toegang.js; de server controleert de code en het aantal apparaten).
  // Alleen op test-adressen (niet op op-niveau.nl) kan ?alles=1 alles openzetten, om te bekijken. ?alles=0 zet het weer dicht.
  let alles = false;
  try {
    const host = W.location ? W.location.hostname : '';
    const test = !/(^|\.)op-niveau\.nl$/.test(host);
    const q = new URLSearchParams(W.location ? W.location.search : '').get('alles');
    if (test && q === '1') W.localStorage.setItem('pabo-alles', '1'); else if (q === '0') W.localStorage.removeItem('pabo-alles');
    const lic = JSON.parse(W.localStorage.getItem('pabo-licentie') || 'null');
    alles = !!(lic && lic.code && lic.tot && lic.tot >= dag()) || (test && W.localStorage.getItem('pabo-alles') === '1');
  } catch (e) { /* geen opslag: dicht */ }
  const DICHT = ['oefenen', 'oefen', 'proef', 'tempo', 'herhaal', 'gaverder'];
  const slot = (wat, aanvragen) => `<div class="p-kaart p-slot"><span class="p-label">Volledige toegang</span><h2 tabindex="-1" id="pVraag">${wat} hoort bij volledige toegang</h2>
    <p>De instaptoets is gratis. Met volledige toegang oefen je adaptief op drie niveaus per onderdeel, met uitleg bij elke fout, herhaalmomenten en proeftoetsen zoals de echte. Voor alle vier de toetsen, een jaar lang${W.PABO_WINKEL ? '' : ', voor €49'}.</p>
    <div class="p-knoppen"><a class="on-knop on-knop-actie" href="${aanvragen.replace('aanvragen.html', 'toegang.html')}${W.PABO_WINKEL ? '#code' : ''}">${W.PABO_WINKEL ? 'Vul je licentiecode in' : 'Bekijk volledige toegang'}</a><a class="on-knop on-knop-rand" href="#instap">Doe eerst de gratis instaptoets</a></div></div>`;
  // Eén gratis instaptoets: zonder volledige toegang kun je bij één van de vier toetsen één keer de instaptoets doen.
  // We onthouden alleen welke toets dat was, op dit apparaat.
  const GRATIS = 'pabo-gratis-instap';
  const TOETSNAAM = { rekentoets: 'de reken- en wiskundetoets', aardrijkskunde: 'aardrijkskunde', geschiedenis: 'geschiedenis', 'natuur-en-techniek': 'natuur en techniek' };
  const gratisGedaan = () => { try { return W.localStorage.getItem(GRATIS); } catch (e) { return null; } };
  const instapMag = () => alles || !gratisGedaan();
  const instapGedaan = vak => { if (alles) return; try { if (!gratisGedaan()) W.localStorage.setItem(GRATIS, vak); } catch (e) { /* privémodus */ } };
  const instapSlot = () => { const v = gratisGedaan(); return `<div class="p-kaart p-slot"><span class="p-label">Gratis instaptoets</span><h2 tabindex="-1" id="pVraag">Je gratis instaptoets heb je al gedaan</h2>
    <p>Zonder account kun je één keer gratis een instaptoets doen. Jij deed die bij ${TOETSNAAM[v] || 'een van de toetsen'}. Met volledige toegang maak je de instaptoetsen van alle vier de toetsen, en oefen je adaptief verder met uitleg, herhaalmomenten en vier proefexamens per toets.</p>
    <div class="p-knoppen"><a class="on-knop on-knop-actie" href="../toegang.html${W.PABO_WINKEL ? '#code' : ''}">${W.PABO_WINKEL ? 'Vul je licentiecode in' : 'Bekijk volledige toegang'}</a><a class="on-knop on-knop-rand" href="../voortgang/">Bekijk je uitslag</a></div></div>`; };
  // Vier vaste proefexamens per toets: met een vast zaadje krijgt iedereen bij examen 1 dezelfde vragen.
  const EXAMENS = [1, 2, 3, 4];
  function metZaad(zaad, fn) {
    const oud = Math.random; let s = zaad >>> 0 || 1;
    Math.random = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    try { return fn(); } finally { Math.random = oud; }
  }
  const zaadVan = (tekst, k) => { let h = 2166136261; for (const c of tekst + '#' + k) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const examenKeuze = (uitslagen, wat) => `<div class="p-kaart"><h2 tabindex="-1" id="pVraag">Kies een proefexamen</h2>
    <p>${wat} Er zijn vier vaste proefexamens. Maak ze verspreid over de weken voor je toets: zo zie je of je vooruitgaat.</p>
    <div class="p-keuzes p-examens">${EXAMENS.map(k => { const u = uitslagen && uitslagen[k]; return `<a class="p-keuze" href="#proef-${k}"><b>Proefexamen ${k}</b><span>${u ? `Laatste keer: ${Math.round(Number(u.p) * 100) || 0}% goed ${typeof u.datum === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(u.datum) ? `(${u.datum.split('-').reverse().join('-')})` : ''}` : 'Nog niet gemaakt'}</span></a>`; }).join('')}</div>
    <div class="p-knoppen"><a class="on-knop on-knop-rand" href="#">Terug</a></div></div>`;
  // Voortgang als cirkel: 0-50% = niveau 1 (rood), 50-80% = niveau 2 (oranje), 80-100% = niveau 3 (groen).
  // De instaptoets bepaalt waar je begint (startNiveau gebruikt dezelfde grenzen). Binnen een niveau loopt de cirkel vol
  // met je goede antwoorden op weg naar het volgende niveau (4 van de 5). Op niveau 3 telt hoeveel van je laatste 5 goed waren.
  const BAND = [[0, 50], [50, 80], [80, 100]];
  function score(e) {
    if (!e || (!e.niv && !(e.laatste && e.laatste.length))) return 0;
    const n = e.niv || 1, [a, b] = BAND[n - 1], rij = e.rij || [];
    let f = n < 3 ? Math.min(1, rij.reduce((s, x) => s + x, 0) / 4) * .95 : (() => { const l = (e.laatste || []).slice(-5); return l.length ? Math.min(1, l.reduce((s, x) => s + x, 0) / 5) : 0; })();
    let p = a + (b - a) * f;
    if (typeof e.start === 'number') p = Math.max(p, Math.min(b - 1, Math.max(a, Math.round(e.start * 100))));
    return Math.round(Math.max(0, Math.min(100, p)));
  }
  const gemiddeld = (ids, per) => ids.length ? Math.round(ids.reduce((s, id) => s + score(per[id]), 0) / ids.length) : 0;
  const nivVanScore = p => p >= 80 ? 3 : p >= 50 ? 2 : 1;
  // De cirkel is een SVG met attributen (geen inline style: de CSP van de site staat dat niet toe).
  const KLEUR = ['#D64545', '#F28C28', '#22A06B'], OMTREK = 2 * Math.PI * 42;
  const boog = (van, tot, k) => tot > van ? `<circle cx="50" cy="50" r="42" fill="none" stroke="${k}" stroke-width="11" stroke-dasharray="${(OMTREK * (tot - van) / 100).toFixed(2)} ${OMTREK.toFixed(2)}" stroke-dashoffset="${(-OMTREK * van / 100).toFixed(2)}" transform="rotate(-90 50 50)"/>` : '';
  // Drie rondjes: eerst loopt de cirkel rood vol (0-50%), dan oranje over het rode rondje heen (50-80%), dan groen over het oranje (80-100%).
  const ringSvg = p => { const n = nivVanScore(p), [van, tot] = [[0, 50], [50, 80], [80, 100]][n - 1], deel = Math.min(100, Math.max(0, (p - van) / (tot - van) * 100));
    return `<svg class="p-ring-rand" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="${n > 1 ? KLEUR[n - 2] : '#E6E9F0'}" stroke-width="11"/>${boog(0, deel, KLEUR[n - 1])}</svg>`; };
  const ring = (p, naam, klein) => `<span class="p-ring${klein ? ' klein' : ''}" role="img" aria-label="${naam}: ${p}%, niveau ${nivVanScore(p)} van 3">${ringSvg(p)}<span class="p-ring-in"><b>${p}%</b><small>niveau ${nivVanScore(p)}</small></span></span>`;
  // Eén cirkel per domein. Tik je erop, dan zie je de onderwerpen van dat domein met elk een balkje.
  // domeinen: [{ naam, ids: [{id, naam}] }], per: voortgang per onderwerp.
  const balk = p => `<svg class="p-mini" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="8" rx="4" fill="#E6E9F0"/>${p ? `<rect width="${Math.max(p, 4)}" height="8" rx="4" fill="${KLEUR[nivVanScore(p) - 1]}"/>` : ''}</svg>`;
  const ringen = (domeinen, per, esc, oefenUrl) => `<div class="p-ringen">${domeinen.map(d => { const p = gemiddeld(d.ids.map(x => x.id), per); return `<details class="p-ringvak"><summary>${ring(p, d.naam)}<span class="p-ringnaam">${esc(d.naam)}</span></summary>
    <ul class="p-ringlijst">${d.ids.map(x => { const q = score(per[x.id]); const t = `<span>${esc(x.id)} ${esc(x.naam)}</span><span class="p-ringwaarde">${balk(q)}<small>${q}%</small></span>`; return `<li>${oefenUrl ? `<a class="p-ringlink" href="${oefenUrl}#oefen-${esc(x.id)}">${t}</a>` : t}</li>`; }).join('')}</ul></details>`; }).join('')}</div>
    <p class="p-ringuitleg"><span><i class="p-stip rood"></i>0 tot 50% beheersing: niveau 1</span><span><i class="p-stip oranje"></i>50 tot 80% beheersing: niveau 2</span><span><i class="p-stip groen"></i>80 tot 100% beheersing: niveau 3, toetsklaar</span></p>`;
  // Ga verder: net als in de vakken van Op Niveau kiest de site wat je nu oefent. Eerst wat vandaag herhaald moet worden,
  // daarna de onderwerpen met de laagste score. Een ronde mengt drie onderwerpen.
  function gaVerder(ids, per, nu) {
    const due = teHerhalen(per, nu).filter(id => ids.includes(id));
    const rest = ids.filter(id => !due.includes(id)).sort((a, b) => score(per[a]) - score(per[b]) || (Math.random() - .5));
    return due.concat(rest).slice(0, 3);
  }
  // Vier cirkels per toets: dezelfde opbouw voor alle vier. Rekentoets = de vier domeinen; de anderen = gebundelde onderdelen.
  const r = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => p + (a + i));
  const CIRKELS = {
    rekentoets: [{ naam: 'Hele getallen', ids: ['0.1', '0.2'].concat(r(1, 5, 'A.')) }, { naam: 'Verhoudingen', ids: r(1, 11, 'B.') }, { naam: 'Meten en meetkunde', ids: r(1, 14, 'C.') }, { naam: 'Verbanden en statistiek', ids: r(1, 5, 'D.') }],
    aardrijkskunde: [{ naam: 'Vaardigheden en kaarten', ids: r(1, 3, 'A.') }, { naam: 'Aarde en natuur', ids: ['B.1', 'B.6', 'B.8'] }, { naam: 'Mens en ruimte', ids: ['B.2', 'B.5'] }, { naam: 'Economie en ontwikkeling', ids: ['B.3', 'B.4', 'B.7'] }],
    geschiedenis: [{ naam: 'Historische vaardigheden', ids: r(1, 5, 'A.') }, { naam: 'Tijdvak 1 t/m 4', ids: r(1, 4, 'B.') }, { naam: 'Tijdvak 5 t/m 7', ids: r(5, 7, 'B.') }, { naam: 'Tijdvak 8 t/m 10', ids: r(8, 10, 'B.') }],
    'natuur-en-techniek': [{ naam: 'Onderzoeken en ontwerpen', ids: r(1, 3, 'A.') }, { naam: 'Biologie', ids: r(1, 5, 'B.') }, { naam: 'Stoffen, energie en elektriciteit', ids: ['B.6', 'B.7'] }, { naam: 'Licht, krachten, weer en heelal', ids: r(8, 10, 'B.') }]
  };
  // namen: { id: naam } van de onderdelen van die toets.
  const cirkels = (vak, namen) => (CIRKELS[vak] || []).map(c => ({ naam: c.naam, ids: c.ids.map(id => ({ id, naam: namen[id] || '' })) }));
  // Voor de instaptoets ligt er een kader over de cirkels. Zonder volledige toegang is één instaptoets gratis:
  // daarna gaan de andere toetsen op slot en vraagt het kader om volledige toegang.
  // instapUrl: link naar de instaptoets van deze toets; toegangUrl: link naar de prijspagina.
  function ringenOfSlot(domeinen, per, esc, instapGedaanHier, instapUrl, toegangUrl, oefenUrl) {
    if (instapGedaanHier) return ringen(domeinen, per, esc, oefenUrl);
    const mag = instapMag();
    return `<div class="p-ringwrap"><div class="p-ringen p-ringen-leeg" aria-hidden="true">${domeinen.map(d => `<div class="p-ringvak"><span class="p-ring">${ringSvg(0)}</span><span class="p-ringnaam">${esc(d.naam)}</span></div>`).join('')}</div>
      <div class="p-ringslot${mag ? '' : ' op-slot'}">${mag
        ? `<b>Doe eerst de instaptoets</b><span>Daarna zie je per onderdeel hoe je ervoor staat.${alles ? '' : ' Eén instaptoets is gratis.'}</span><a class="on-knop on-knop-actie" href="${instapUrl}">Doe de instaptoets</a>`
        : `<b>🔒 Op slot</b><span>Je gratis instaptoets deed je bij ${TOETSNAAM[gratisGedaan()] || 'een andere toets'}. Met volledige toegang doe je alle vier de instaptoetsen en oefen je verder.</span><a class="on-knop on-knop-actie" href="${toegangUrl}${W.PABO_WINKEL ? '#code' : ''}">${W.PABO_WINKEL ? 'Vul je licentiecode in' : 'Koop volledige toegang'}</a>`}</div></div>`;
  }
  W.PH = { STAPPEN, dag, plus, plan, teHerhalen, opNiveau, alles, DICHT, slot, NIVEAUS, niveauStap, startNiveau, niveauChip, niveauMelding, gratisGedaan, instapMag, instapGedaan, instapSlot, EXAMENS, metZaad, zaadVan, examenKeuze, score, gemiddeld, nivVanScore, ring, ringen, gaVerder, CIRKELS, cirkels, ringenOfSlot };
})(typeof window !== 'undefined' ? window : globalThis);
