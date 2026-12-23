/* Pabo op Niveau: echt groepsoverzicht voor opleidingen (grote ronde 22-12-2026; keuze Sander 23-12).
   De docent vult de docentcode in; de server geeft per toets alleen hoeveel studenten de laatste 14 dagen actief waren,
   afgerond op tientallen, pas vanaf 20, en rekent het overzicht hooguit één keer per week opnieuw uit. Geen kleuren,
   scores, gemiddelden of namen. De code blijft alleen in deze tab bewaard (sessionStorage). Buiten op-niveau.nl
   (testen) komt het antwoord uit window.POVZ_NEP. */
(function () {
  'use strict';
  const PH = window.PH, el = document.getElementById('overzicht'), form = document.getElementById('docentForm'), mld = document.getElementById('docentMelding');
  if (!PH) return;
  const ADRES = 'https://pgdnappzbdlukhtjpkhk.supabase.co/functions/v1/teller';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const TOETSEN = [
    { id: 'rekentoets', t: 'rwt', naam: 'Rekentoets (RWT)' },
    { id: 'aardrijkskunde', t: 'ak', naam: 'Aardrijkskunde' },
    { id: 'geschiedenis', t: 'gs', naam: 'Geschiedenis' },
    { id: 'natuur-en-techniek', t: 'nt', naam: 'Natuur en techniek' }
  ];

  async function haal(code) {
    const body = { actie: 'pabo-groepsoverzicht', code };
    if (!/(^|\.)op-niveau\.nl$/.test(location.hostname)) return window.POVZ_NEP ? window.POVZ_NEP(body) : { ok: false, fout: 'Het overzicht werkt alleen op op-niveau.nl.' };
    const r = await fetch(ADRES, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    return r.json().catch(() => ({ ok: false, fout: 'Er ging iets mis. Probeer het later nog eens.' }));
  }

  const datum = d => { const x = new Date(d + 'T12:00:00'); return isNaN(x) ? '' : x.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }); };
  function toetsKaart(def, x, min) {
    return `<div class="p-kaart p-od-toets"><div class="p-vg-kop"><h3>${esc(def.naam)}</h3></div>
      <p class="p-od-getal"><b>${x && x.genoeg ? 'ongeveer ' + x.n : 'minder dan ' + min}</b> studenten waren de laatste 14 dagen actief</p></div>`;
  }

  function toon(r, doel) {
    const el = doel || document.getElementById('overzicht');
    el.innerHTML = `
      <h2 class="p-od-kop">${esc(r.opleiding)} · ${esc(r.groep)}</h2>
      <p class="p-od-uitleg">Per toets ziet u hoeveel studenten van deze groep de laatste ${r.actief || 14} dagen actief waren op Pabo op Niveau (ze openden de site en deden eerder de instaptoets van die toets). De aantallen zijn afgerond op tientallen en u ziet ze pas vanaf ${r.min} studenten. Er staan geen namen, scores, niveaus of gemiddelden in. Een nieuwe student telt na ${r.wacht || 7} dagen mee.${r.berekend ? ` Laatst berekend: ${esc(datum(r.berekend))} (hooguit één keer per week).` : ''}</p>
      <div class="p-vgd">${TOETSEN.map(def => toetsKaart(def, r.toetsen.find(t => t.toets === def.t), r.min)).join('')}</div>
      <p class="p-voet">Studenten doen vrijwillig mee door de groepscode in te vullen op Mijn dashboard. Ze kunnen altijd stoppen met delen; hun gegevens worden dan meteen gewist en tellen bij de volgende berekening niet meer mee. Gegevens die 30 dagen niet zijn bijgewerkt, worden gewist. Voeg zelf geen nepdeelnemers toe; dat staat in de afspraken met de opleiding.</p>`;
  }

  // ook gebruikt door de demo (opleidingen/demo.js), zodat de demo precies laat zien wat het echte overzicht toont
  window.POVZ = { toon };
  if (!el || !form) return;

  async function laad(code) {
    mld.textContent = 'Overzicht ophalen…';
    try {
      const r = await haal(code);
      if (!r || !r.ok) { mld.textContent = (r && r.fout) || 'Deze docentcode klopt niet.'; el.innerHTML = ''; try { sessionStorage.removeItem('pabo-docent'); } catch (e) { /* */ } return; }
      try { sessionStorage.setItem('pabo-docent', code); } catch (e) { /* privémodus */ }
      mld.textContent = '';
      toon(r);
    } catch (x) { mld.textContent = 'Er ging iets mis. Probeer het later nog eens.'; }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const code = String(form.code.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 8) { mld.textContent = 'Een docentcode heeft 8 letters en cijfers, bijvoorbeeld ABCD-EFGH.'; return; }
    laad(code);
  });
  let eerder = null; try { eerder = sessionStorage.getItem('pabo-docent'); } catch (e) { /* */ }
  if (eerder) laad(eerder);
})();
