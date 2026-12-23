/* Pabo op Niveau: meedoen met het groepsoverzicht van je opleiding (grote ronde 22-12-2026; keuze Sander 23-12).
   De student vult op Mijn dashboard de groepscode van zijn docent in. Daarna stuurt deze browser af en toe alleen
   voor welke toetsen de student oefent (instaptoets gedaan). Geen kleur, geen scores. Met een willekeurig token dat deze
   browser zelf maakt (de server bewaart alleen een HMAC met een geheime sleutel). Geen naam, geen e-mail, geen account.
   De docent ziet met een aparte docentcode per toets alleen hoeveel studenten de laatste 14 dagen actief waren, afgerond op
   tientallen, pas vanaf 20, en hooguit één keer per week opnieuw berekend. Stoppen wist de gegevens op de server; pas
   als dat gelukt is, vergeet deze browser het token. Alleen op op-niveau.nl; elders (testen) gaat alles naar window.PGROEP_TEST. */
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
      <p>Je doet mee met <b>${esc(g.groep)}</b> van <b>${esc(g.opleiding)}</b>. Je docent ziet per toets alleen hoeveel studenten de laatste 14 dagen actief waren, afgerond op tientallen en pas vanaf 20 studenten. Jij telt na 7 dagen mee. Je naam en je scores ziet je docent nooit.</p>
      <p class="zacht">We sturen alleen voor welke toetsen je oefent. Geen scores en geen niveau. Wel eerlijk: je opleiding ziet hoeveel studenten actief zijn. Doen er weinig mensen mee, dan kan een docent soms raden dat jij oefent. Meedoen is vrijwillig en je kunt altijd stoppen. <a href="../privacy.html">Meer over privacy</a></p>
      <p><button type="button" class="on-knop on-knop-rand" data-groep-uit>Stoppen met delen</button> <span class="zacht">Je gegevens worden dan meteen gewist. Het overzicht van je docent wordt hooguit één keer per week opnieuw berekend.</span></p>
      <p class="p-groep-melding" role="status" aria-live="polite"></p></div>`;
    return `<div class="p-kaart p-groep" id="groep"><h2>Doet je opleiding mee?</h2>
      <p>Heeft je docent je een groepscode gegeven? Vul die hier in als je wilt. Je docent ziet dan per toets hoeveel studenten de laatste 14 dagen actief waren, afgerond op tientallen en pas vanaf 20 studenten. Nooit jouw naam, je scores of je niveau. Wel staat zonder naam onder een willekeurige code op onze server voor welke toetsen je oefent. Doen er weinig mensen mee, dan kan een docent soms raden dat jij oefent. Meedoen is vrijwillig en je kunt altijd stoppen. <a href="../privacy.html">Meer over privacy</a></p>
      <form class="p-groep-form" data-groep-form novalidate><label for="groepCode">Groepscode</label>
        <input id="groepCode" name="code" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="ABCD-EFGH">
        <button type="submit" class="on-knop on-knop-actie">Meedoen</button></form>
      <p class="p-groep-melding" role="status" aria-live="polite"></p></div>`;
  }

  // Per toets alleen dat de student daar oefent (instaptoets gedaan). Geen kleur en geen scores (keuze Sander 23-12).
  function stand(geg) {
    const s = {};
    for (const [id, d] of Object.entries(geg)) if (d && d.instap && TOETS[id]) s[TOETS[id]] = { i: true };
    return s;
  }
  async function stuur(geg, nu) {
    const g = lees(); if (!g) return;
    const s = stand(geg);
    if (!Object.keys(s).length) return;
    const tijd = Date.now();
    if (!nu && g.laatst && tijd - g.laatst < ELK_UUR) return;
    g.laatst = tijd; schrijf(g);
    try { return await roep({ actie: 'pabo-groepstand', code: g.code, st: g.st, s }); } catch (e) { return null; /* offline: volgende keer */ }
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
        const z = await stuur(geg(), true);
        // keuring N7: weigert de server (bijvoorbeeld te veel aanmeldingen vandaag), dan zeggen we dat eerlijk
        if (z && !z.ok) { schrijf(null); mld.textContent = z.fout || 'Meedoen lukte nu niet. Probeer het later nog eens.'; return; }
        opnieuw();
      } catch (x) { mld.textContent = 'Er ging iets mis. Probeer het later nog eens.'; }
    });
    const uit = el.querySelector('[data-groep-uit]');
    if (uit) uit.addEventListener('click', async () => {
      const g = lees(), mld = el.querySelector('.p-groep-melding');
      if (!g) { opnieuw(); return; }
      mld.textContent = 'Even wissen…';
      // Pas als de server de gegevens echt heeft gewist, vergeten we het token. Anders kun je het later opnieuw proberen.
      let r = null; try { r = await roep({ actie: 'pabo-groepweg', code: g.code, st: g.st }); } catch (e) { r = null; }
      if (!r || !r.ok) { mld.textContent = 'Stoppen lukte nu niet. Je gegevens staan nog op de server. Probeer het later opnieuw.'; return; }
      schrijf(null); opnieuw();
    });
  }

  window.PGROEP = { html, koppel, stuur, stand, lees };
})();
