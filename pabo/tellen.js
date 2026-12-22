/* Pabo op Niveau: anonieme cijfers per vraag en ijking met echte uitslagen (grote ronde 22-12-2026, akkoord Sander).
   Anoniem door ontwerp. Per antwoord sturen we alleen een vraagcode (het onderdeel en een korte code van de vraag) en
   goed of fout, in groepjes van hooguit 40. Geen account, geen apparaat-id, geen naam, geen datum. Zo zien we welke vragen
   te moeilijk of te makkelijk zijn. Bij de ijking deelt de student zelf, vrijwillig, of de toets gehaald is, samen met de
   gemiddelde score van zijn laatste twee proefexamens (per 5%). Met genoeg uitslagen tonen we een slaagkans per score.
   Alleen op op-niveau.nl (niet in tests en niet in de app). */
(function (W) {
  'use strict';
  const ADRES = 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller';
  const CODE = /^[0-9A-D](\.[0-9]{1,2}){1,2}:[a-z0-9]{1,12}$/;
  const TOETS = { rekentoets: 'rwt', aardrijkskunde: 'ak', geschiedenis: 'gs', 'natuur-en-techniek': 'nt' };
  const live = () => W.location && W.location.hostname === 'op-niveau.nl' && !/OpNiveauApp/i.test(W.navigator ? W.navigator.userAgent : '');
  const rij = {};
  // korte, vaste code van een tekst (FNV-1a, 32 bits)
  const hash = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
  function code(q) {
    if (q.id && !q.ld) return q.id + ':' + (q.f3 ? 'f3' : 'b');   // rekentoets: de opgave wordt telkens opnieuw gemaakt, dus per eindterm
    const t = q.soort === 'jo' ? q.stellingen.map(s => s[0]).sort().join('|')
      : q.soort === 'volgorde' ? (q.items || []).slice().sort().join('|')
      : q.v + '|' + (q.goed || '');
    return q.ld + ':' + hash(t);
  }
  function stuur(body) {
    if (!live()) { (W.PTEL_TEST = W.PTEL_TEST || []).push(body); return Promise.resolve(null); }
    try {
      return fetch(ADRES, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
        .then(r => r.ok ? r.json() : null).catch(() => null);
    } catch (e) { return Promise.resolve(null); }
  }
  function leeg() { Object.keys(rij).forEach(t => { while (rij[t].length) stuur({ actie: 'pabo-tel', t, r: rij[t].splice(0, 40) }); }); }
  function tel(t, q, goed) {
    try { const c = code(q); if (!CODE.test(c)) return; (rij[t] = rij[t] || []).push([c, goed ? 1 : 0]); if (rij[t].length >= 20) leeg(); } catch (e) { /* tellen mag nooit het oefenen storen */ }
  }
  if (W.addEventListener) W.addEventListener('pagehide', leeg);
  if (W.document) W.document.addEventListener('visibilitychange', () => { if (W.document.visibilityState === 'hidden') leeg(); });
  // gemiddelde van de laatste twee proefexamens, afgerond op 5%
  function band(examens) {
    const l = Object.values(examens || {}).filter(x => x && typeof x.p === 'number').sort((a, b) => String(b.datum).localeCompare(String(a.datum))).slice(0, 2);
    if (!l.length) return null;
    return Math.round(l.reduce((s, x) => s + x.p, 0) / l.length * 100 / 5) * 5;
  }
  const gedeeld = id => { try { return W.localStorage.getItem('pabo-ijk-' + id) === '1'; } catch (e) { return false; } };
  // Blok op het dashboard: na minstens één proefexamen
  function html(id, d, esc) {
    const b = band(d && d.examens); if (b == null || !TOETS[id]) return '<div class="p-ijk-leeg"></div>';   // lege rij houdt de kaarten gelijk
    if (gedeeld(id)) return `<div class="p-ijk" data-ijkt="${id}"><p class="zacht p-klein">Je hebt je uitslag gedeeld. Dank je wel!</p></div>`;
    return `<div class="p-ijk" data-ijkt="${id}" data-band="${b}">
      <p><b>Echte toets al gedaan?</b> Help andere studenten en deel anoniem je uitslag. We sturen alleen of je geslaagd bent en de gemiddelde score van je laatste twee proefexamens (${b}%). Geen naam, geen datum.</p>
      <div class="p-knoppen"><button type="button" class="on-knop on-knop-rand" data-ijk="geslaagd">Ik ben geslaagd</button><button type="button" class="on-knop on-knop-rand" data-ijk="niet">Niet geslaagd</button></div>
      <p class="p-slaag zacht p-klein" hidden></p>
    </div>`;
  }
  function koppel(doos) {
    doos.querySelectorAll('.p-ijk[data-band]').forEach(el => {
      const id = el.dataset.ijkt, b = +el.dataset.band;
      el.querySelectorAll('[data-ijk]').forEach(k => k.onclick = () => {
        stuur({ actie: 'pabo-ijk', t: TOETS[id], band: b, uitslag: k.dataset.ijk });
        try { W.localStorage.setItem('pabo-ijk-' + id, '1'); } catch (e) { /* privémodus */ }
        el.innerHTML = '<p class="zacht p-klein">Dank je wel! Je uitslag is anoniem gedeeld. Zo kunnen we later laten zien hoe groot de slaagkans is bij elke score.</p>';
      });
      // Slaagkans tonen zodra er genoeg uitslagen zijn (minstens 200 per toets)
      stuur({ actie: 'pabo-slaagkans', t: TOETS[id] }).then(r => {
        if (!r || !r.genoeg) return;
        const x = r.banden.filter(y => Math.abs(y.band - b) <= 5), n = x.reduce((s, y) => s + y.n, 0), g = x.reduce((s, y) => s + y.geslaagd, 0);
        if (n < 20) return;
        const p = el.querySelector('.p-slaag'); p.textContent = `Studenten met ongeveer jouw score (${b}%) slaagden in ${Math.round(10 * g / n)} van de 10 gevallen (${n} gedeelde uitslagen).`; p.hidden = false;
      });
    });
  }
  W.PTEL = { tel, leeg, code, hash, band, html, koppel, TOETS };
})(window);
