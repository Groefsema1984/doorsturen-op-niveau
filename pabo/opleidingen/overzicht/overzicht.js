/* Pabo op Niveau: echt groepsoverzicht voor opleidingen (grote ronde 22-12-2026, klein gebouwd na keuring 3).
   De docent vult de docentcode in; de server geeft per toets alleen hoeveel studenten rood, oranje en groen zijn,
   afgerond op tientallen, pas vanaf 20 studenten met de instaptoets, en rekent het overzicht hooguit één keer per week
   opnieuw uit. Geen scores, geen gemiddelden, geen namen of losse studenten. De code blijft alleen in deze tab bewaard
   (sessionStorage). Buiten op-niveau.nl (testen) komt het antwoord uit window.POVZ_NEP. */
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
  const nivKleur = ['rood', 'oranje', 'groen'];

  async function haal(code) {
    const body = { actie: 'pabo-groepsoverzicht', code };
    if (!/(^|\.)op-niveau\.nl$/.test(location.hostname)) return window.POVZ_NEP ? window.POVZ_NEP(body) : { ok: false, fout: 'Het overzicht werkt alleen op op-niveau.nl.' };
    const r = await fetch(ADRES, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    return r.json().catch(() => ({ ok: false, fout: 'Er ging iets mis. Probeer het later nog eens.' }));
  }

  const datum = d => { const x = new Date(d + 'T12:00:00'); return isNaN(x) ? '' : x.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }); };
  function toetsKaart(def, x, min) {
    if (!x || !x.genoeg) return `<div class="p-kaart p-od-toets"><div class="p-vg-kop"><h3>${esc(def.naam)}</h3><small>minder dan ${min} studenten</small></div>
      <p class="p-od-uitleg">Zodra ${min} of meer studenten de instaptoets hebben gemaakt, ziet u hier hoeveel studenten rood, oranje en groen zijn.</p></div>`;
    const tel = [x.rood, x.oranje, x.groen], som = tel.reduce((a, b) => a + b, 0) || 1;
    const namen = ['nog op niveau 1 (rood)', 'op niveau 2 (oranje)', 'toetsklaar (groen)'];
    return `<div class="p-kaart p-od-toets"><div class="p-vg-kop"><h3>${esc(def.naam)}</h3><small>ongeveer ${x.n} studenten</small></div>
      <span class="p-vg-balk p-od-balk" role="img" aria-label="ongeveer ${tel[0]} studenten rood, ${tel[1]} oranje en ${tel[2]} groen">${tel.map((b, j) => b ? `<span class="${nivKleur[j]} p-od-w${Math.round(100 * b / som / 5) * 5}"></span>` : '').join('')}</span>
      <ul class="p-od-kleuren">${tel.map((b, j) => `<li><i class="p-stip ${nivKleur[j]}"></i>${b ? `ongeveer ${b}` : "minder dan 5"} ${namen[j]}</li>`).join('')}</ul></div>`;
  }

  function toon(r, doel) {
    const el = doel || document.getElementById('overzicht');
    const rwt = r.toetsen.find(t => t.toets === 'rwt');
    el.innerHTML = `
      <h2 class="p-od-kop">${esc(r.opleiding)} · ${esc(r.groep)}</h2>
      <div class="p-od-tegels">
        <div class="p-kaart"><b>${r.toetsen.filter(t => t.genoeg).length} van 4</b><span>toetsen met ${r.min} of meer studenten</span></div>
        <div class="p-kaart"><b>${rwt && rwt.genoeg ? '± ' + rwt.groen : '–'}</b><span>studenten toetsklaar (groen) op de RWT</span></div>
        <div class="p-kaart"><b>${r.berekend ? esc(datum(r.berekend)) : '–'}</b><span>laatst berekend (hooguit één keer per week)</span></div>
      </div>
      <h2 class="p-od-kop">Per toets</h2>
      <p class="p-od-uitleg">Per toets ziet u hoeveel studenten rood, oranje en groen zijn, net als de kleur op Mijn dashboard van de student. Alle aantallen zijn afgerond op tientallen en u ziet ze pas vanaf ${r.min} studenten met de instaptoets. Er staan geen scores, gemiddelden of namen in. Een nieuwe student telt na ${r.wacht || 7} dagen mee.</p>
      <div class="p-vgd">${TOETSEN.map(def => toetsKaart(def, r.toetsen.find(t => t.toets === def.t), r.min)).join('')}</div>
      <p class="p-voet">Studenten doen vrijwillig mee door de groepscode in te vullen op Mijn dashboard. Ze kunnen altijd stoppen met delen; hun gegevens worden dan meteen gewist en tellen bij de volgende berekening niet meer mee. Dit overzicht wordt hooguit één keer per week opnieuw berekend. Gegevens die 180 dagen niet zijn bijgewerkt, worden gewist. Voeg zelf geen nepdeelnemers toe; dat staat in de afspraken met de opleiding.</p>`;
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
