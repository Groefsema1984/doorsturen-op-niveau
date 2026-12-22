/* Pabo op Niveau: anonieme cijfers per vraag en ijking met echte uitslagen (grote ronde 22-12-2026, akkoord Sander).
   Anoniem door ontwerp. Per antwoord sturen we alleen een vraagcode (het onderdeel en een korte code van de vraag) en
   goed of fout, in groepjes van hooguit 40. Geen account, geen apparaat-id, geen naam, geen datum. Zo zien we welke vragen
   te moeilijk of te makkelijk zijn. Bij de ijking deelt de student zelf, vrijwillig, of de toets gehaald is, samen met de
   gemiddelde score van zijn laatste proefexamens (hooguit twee, per 5%). Met genoeg uitslagen tonen we een slaagkans per
   score. De server bewaart geen IP-adres; bij drukte (429) bewaren we het groepje en sturen het later opnieuw.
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
  // geeft het antwoord terug, of { druk: true } als de server het nu te druk heeft (429)
  function stuur(body) {
    if (!live()) { (W.PTEL_TEST = W.PTEL_TEST || []).push(body); return Promise.resolve(W.PTEL_NEP ? W.PTEL_NEP(body) : null); }
    try {
      return fetch(ADRES, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
        .then(r => r.status === 429 ? { druk: true } : r.ok ? r.json() : null).catch(() => null);
    } catch (e) { return Promise.resolve(null); }
  }
  // Bij drukte gaat het groepje terug in de rij; het gaat mee met het volgende groepje (hooguit 200 antwoorden bewaren).
  function leeg() {
    Object.keys(rij).forEach(t => {
      while (rij[t].length) {
        const deel = rij[t].splice(0, 40);
        stuur({ actie: 'pabo-tel', t, r: deel }).then(r => { if (r && r.druk) rij[t] = deel.concat(rij[t]).slice(0, 200); });
      }
    });
  }
  // bezwaar (keuring B10): wie niet wil meetellen, zet dat op de privacypagina uit; dan sturen we op dit apparaat niets
  const uit = () => { try { return W.localStorage.getItem('pabo-niet-tellen') === '1'; } catch (e) { return false; } };
  function tel(t, q, goed) {
    if (uit()) return;
    try { const c = code(q); if (!CODE.test(c)) return; (rij[t] = rij[t] || []).push([c, goed ? 1 : 0]); if (rij[t].length >= 20) leeg(); } catch (e) { /* tellen mag nooit het oefenen storen */ }
  }
  if (W.addEventListener) W.addEventListener('pagehide', leeg);
  if (W.document) W.document.addEventListener('visibilitychange', () => { if (W.document.visibilityState === 'hidden') leeg(); });
  // gemiddelde van de laatste proefexamens (hooguit twee), afgerond op 5%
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
      <p><b>Echte toets al gedaan?</b> Help andere studenten en deel anoniem je uitslag. We sturen alleen of je geslaagd bent en de gemiddelde score van je laatste proefexamens (hooguit twee: ${b}%). Geen naam, geen datum.</p>
      <div class="p-knoppen"><button type="button" class="on-knop on-knop-rand" data-ijk="geslaagd">Ik ben geslaagd</button><button type="button" class="on-knop on-knop-rand" data-ijk="niet">Niet geslaagd</button></div>
      <p class="p-slaag zacht p-klein" hidden></p>
    </div>`;
  }
  function koppel(doos) {
    doos.querySelectorAll('.p-ijk[data-band]').forEach(el => {
      const id = el.dataset.ijkt, b = +el.dataset.band;
      el.querySelectorAll('[data-ijk]').forEach(k => k.onclick = () => {
        stuur({ actie: 'pabo-ijk', t: TOETS[id], band: b, uitslag: k.dataset.ijk }).then(r => {
          if (r && r.druk) { el.querySelector('.p-slaag').textContent = 'Het is nu even druk. Probeer het later nog eens.'; el.querySelector('.p-slaag').hidden = false; return; }
          try { W.localStorage.setItem('pabo-ijk-' + id, '1'); } catch (e) { /* privémodus */ }
          el.innerHTML = '<p class="zacht p-klein">Dank je wel! Je uitslag is anoniem gedeeld. Zo kunnen we later laten zien hoe groot de slaagkans is bij elke score.</p>';
        });
      });
      // Slaagkans tonen zodra er genoeg uitslagen zijn (minstens 200 per toets)
      stuur({ actie: 'pabo-slaagkans', t: TOETS[id] }).then(r => {
        // de server geeft alleen afgeronde vensters van ±5% met minstens 20 uitslagen
        if (!r || !r.genoeg || !Array.isArray(r.vensters)) return;
        const v = r.vensters.find(y => y.band === b); if (!v) return;
        const p = el.querySelector('.p-slaag'); p.textContent = `Studenten met ongeveer jouw score (${b}%) slaagden in ${Math.round(10 * v.kans)} van de 10 gevallen (ongeveer ${v.n} gedeelde uitslagen). Dit komt uit uitslagen die studenten zelf deelden; het is geen voorspelling.`; p.hidden = false;
      });
    });
  }
  // knop op de privacypagina: meetellen aan of uit (alleen op dit apparaat)
  function knop() {
    const k = W.document && W.document.querySelector('[data-niet-tellen]'); if (!k) return;
    const zet = () => { k.textContent = uit() ? 'Weer meetellen op dit apparaat' : 'Niet meetellen op dit apparaat'; k.setAttribute('aria-pressed', String(uit())); };
    k.hidden = false; zet();
    k.onclick = () => { try { if (uit()) W.localStorage.removeItem('pabo-niet-tellen'); else { W.localStorage.setItem('pabo-niet-tellen', '1'); Object.keys(rij).forEach(t => { rij[t] = []; }); } } catch (e) { /* privémodus */ } zet(); };
  }
  if (W.document) { if (W.document.readyState === 'loading') W.document.addEventListener('DOMContentLoaded', knop); else knop(); }
  W.PTEL = { tel, leeg, code, hash, band, html, koppel, TOETS };
})(window);
