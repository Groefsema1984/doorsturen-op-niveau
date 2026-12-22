/* Pabo op Niveau: meedoen met het groepsoverzicht van je opleiding (grote ronde 22-12-2026).
   De student vult op Mijn dashboard de groepscode van zijn docent in. Daarna stuurt deze browser af en toe per toets
   alleen vier cirkelscores, of de instaptoets gedaan is en hoeveel proefexamens. Met een willekeurig token dat deze
   browser zelf maakt (de server bewaart alleen een HMAC met een geheime sleutel). Geen naam, geen e-mail, geen account.
   De docent ziet met een aparte docentcode alleen afgeronde totalen van de groep (met vaste ruis), pas vanaf 10 studenten die
   minstens 7 dagen meedoen, de verdeling over niveaus vanaf 20, en hooguit
   één keer per dag ververst. Stoppen wist de scores op de server; pas als dat gelukt is, vergeet deze browser het token.
   Alleen op op-niveau.nl; elders (testen) gaat alles naar window.PGROEP_TEST. */
(function () {
  'use strict';
  const ADRES = 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller';
  const SLEUTEL = 'pabo-groep-v1', ELK_UUR = 60 * 60 * 1000;
  const TOETS = { rekentoets: 'rwt', aardrijkskunde: 'ak', geschiedenis: 'gs', 'natuur-en-techniek': 'nt' };
  const echt = () => /(^|\.)op-niveau\.nl$/.test(location.hostname);
  const lees = () => { try { return JSON.parse(localStorage.getItem(SLEUTEL)) || null; } catch (e) { return null; } };
  const schrijf = g => { try { if (g) localStorage.setItem(SLEUTEL, JSON.stringify(g)); else localStorage.removeItem(SLEUTEL); } catch (e) { /* privémodus */ } };
  const token = () => { const b = new Uint8Array(18); crypto.getRandomValues(b); return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };

  async function roep(body) {
    if (!echt()) {
      (window.PGROEP_TEST = window.PGROEP_TEST || []).push(body);
      if (body.actie === 'pabo-groep') return body.code === "TESTTEST" ? { ok: true, opleiding: 'Testopleiding', groep: 'Testgroep' } : { ok: false, fout: 'Deze groepscode klopt niet.' };
      return { ok: true };
    }
    const r = await fetch(ADRES, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    return r.json().catch(() => ({ ok: false, fout: 'Er ging iets mis. Probeer het later nog eens.' }));
  }

  function html(esc) {
    const g = lees();
    if (g) return `<div class="p-kaart p-groep" id="groep"><h2>Groepsoverzicht van je opleiding</h2>
      <p>Je doet mee met <b>${esc(g.groep)}</b> van <b>${esc(g.opleiding)}</b>. Je docent ziet alleen afgeronde totalen van de hele groep, pas vanaf 10 studenten. Jij telt na 7 dagen mee. Je naam ziet je docent nooit.</p>
      <p class="zacht">We sturen per toets alleen je scores van de vier cirkels, of je de instaptoets deed en hoeveel proefexamens je maakte. In een kleine groep kan je docent soms toch afleiden hoe jij ervoor staat. Meedoen is vrijwillig.</p>
      <p><button type="button" class="on-knop on-knop-rand" data-groep-uit>Stoppen met delen</button> <span class="zacht">Je scores worden dan meteen gewist. Het overzicht van je docent wordt hooguit één keer per dag bijgewerkt.</span></p>
      <p class="p-groep-melding" role="status" aria-live="polite"></p></div>`;
    return `<div class="p-kaart p-groep" id="groep"><h2>Doet je opleiding mee?</h2>
      <p>Heeft je docent je een groepscode gegeven? Vul die hier in als je wilt. Je docent ziet dan hoe de groep ervoor staat: alleen afgeronde totalen vanaf 10 studenten, nooit jouw naam. Je scores staan wel zonder naam onder een willekeurige code op onze server. Meedoen is vrijwillig en je kunt altijd stoppen. <a href="../privacy.html">Meer over privacy</a></p>
      <form class="p-groep-form" data-groep-form novalidate><label for="groepCode">Groepscode</label>
        <input id="groepCode" name="code" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="ABCD-EFGH">
        <button type="submit" class="on-knop on-knop-actie">Meedoen</button></form>
      <p class="p-groep-melding" role="status" aria-live="polite"></p></div>`;
  }

  // Per toets: vier cirkelscores (zoals op het dashboard), instaptoets gedaan en aantal proefexamens.
  function stand(geg) {
    const s = {};
    for (const [id, d] of Object.entries(geg)) {
      if (!d || !d.instap || !TOETS[id]) continue;
      const sc = d.cirkels.map(c => Math.max(0, Math.min(100, Math.round(c))));
      if (sc.length !== 4) continue;
      s[TOETS[id]] = { sc, i: true, p: Math.min(4, d.proef || 0) };
    }
    return s;
  }
  async function stuur(geg, nu) {
    const g = lees(); if (!g) return;
    const s = stand(geg);
    if (!Object.keys(s).length) return;
    const tijd = Date.now();
    if (!nu && g.laatst && tijd - g.laatst < ELK_UUR) return;
    g.laatst = tijd; schrijf(g);
    try { await roep({ actie: 'pabo-groepstand', code: g.code, st: g.st, s }); } catch (e) { /* offline: volgende keer */ }
  }

  function koppel(doos, geg, opnieuw) {
    const el = doos.querySelector('#groep'); if (!el) return;
    const form = el.querySelector('[data-groep-form]');
    if (form) form.addEventListener('submit', async e => {
      e.preventDefault();
      const code = String(form.code.value || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), mld = el.querySelector('.p-groep-melding');
      if (code.length !== 8) { mld.textContent = 'Een groepscode heeft 8 letters en cijfers, bijvoorbeeld ABCD-EFGH.'; return; }
      mld.textContent = 'Even controleren…';
      try {
        const r = await roep({ actie: 'pabo-groep', code });
        if (!r.ok) { mld.textContent = r.fout || 'Deze groepscode klopt niet.'; return; }
        schrijf({ code, st: token(), opleiding: r.opleiding, groep: r.groep, laatst: 0 });
        await stuur(geg(), true);
        opnieuw();
      } catch (x) { mld.textContent = 'Er ging iets mis. Probeer het later nog eens.'; }
    });
    const uit = el.querySelector('[data-groep-uit]');
    if (uit) uit.addEventListener('click', async () => {
      const g = lees(), mld = el.querySelector('.p-groep-melding');
      if (!g) { opnieuw(); return; }
      mld.textContent = 'Even wissen…';
      // Pas als de server de scores echt heeft gewist, vergeten we het token. Anders kun je het later opnieuw proberen.
      let r = null; try { r = await roep({ actie: 'pabo-groepweg', code: g.code, st: g.st }); } catch (e) { r = null; }
      if (!r || !r.ok) { mld.textContent = 'Stoppen lukte nu niet. Je scores staan nog in het overzicht. Probeer het later opnieuw.'; return; }
      schrijf(null); opnieuw();
    });
  }

  window.PGROEP = { html, koppel, stuur, stand, lees };
})();
