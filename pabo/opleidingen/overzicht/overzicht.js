/* Pabo op Niveau: echt groepsoverzicht voor opleidingen (grote ronde 22-12-2026).
   De docent vult de docentcode in; de server geeft alleen afgeronde totalen met vaste ruis per toets en per cirkel terug,
   pas vanaf 10 studenten (de verdeling over niveaus vanaf 20, dan c.pct), en ververst het overzicht hooguit één keer per dag.
   Er staan geen namen of losse studenten in. De code blijft alleen in deze tab bewaard (sessionStorage).
   Zelfde cirkels als Mijn dashboard (PH.ring en PH.CIRKELS uit herhaal.js). Buiten op-niveau.nl (testen) komt het
   antwoord uit window.POVZ_NEP. */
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

  function toetsKaart(def, x, min) {
    if (!x || !x.genoeg) return `<div class="p-kaart p-od-toets"><div class="p-vg-kop"><h3>${esc(def.naam)}</h3><small>minder dan ${min} studenten</small></div>
      <p class="p-od-uitleg">Zodra ${min} of meer studenten de instaptoets hebben gemaakt, ziet u hier de cirkels van de groep.</p></div>`;
    const namen = PH.CIRKELS[def.id] || [];
    const cirkels = x.cirkels.map((c, k) => {
      const naam = (namen[k] || {}).naam || '';
      return `<div class="p-ringvak">${PH.ring(c.gem, naam)}<span class="p-ringnaam">${esc(naam)}</span>
        ${c.pct ? `<span class="p-vg-balk p-od-balk" role="img" aria-label="ongeveer ${c.pct[0]}% op niveau 1, ${c.pct[1]}% op niveau 2, ${c.pct[2]}% op niveau 3">${c.pct.map((b, j) => b ? `<span class="${nivKleur[j]} p-od-w${Math.round(b / 5) * 5}"></span>` : '').join('')}</span>
        <small class="p-od-tel">${c.pct[0]}% · ${c.pct[1]}% · ${c.pct[2]}%</small>` : ''}</div>`;
    }).join('');
    return `<div class="p-kaart p-od-toets"><div class="p-vg-kop"><h3>${esc(def.naam)}</h3><small>${x.n} of meer studenten met de instaptoets gedaan</small></div>
      <div class="p-ringen">${cirkels}</div>
      <p class="p-vg-tel"><span><i class="p-stip groen"></i>Toetsklaar (groen): ongeveer ${x.groen}%</span><span>Proefexamens per student: gemiddeld ${String(x.proef).replace('.', ',')}</span></p></div>`;
  }

  function aandacht(r) {
    const rijen = [];
    TOETSEN.forEach(def => {
      const x = r.toetsen.find(t => t.toets === def.t);
      if (!x || !x.genoeg) return;
      x.cirkels.forEach((c, k) => rijen.push({ def, naam: ((PH.CIRKELS[def.id] || [])[k] || {}).naam || '', gem: c.gem, laag: c.pct ? c.pct[0] : null }));
    });
    rijen.sort((a, b) => a.gem - b.gem);
    return rijen.slice(0, 4).map(x => `<li><span><b>${esc(x.def.naam)} · ${esc(x.naam)}</b>${x.laag == null ? '' : `<span class="p-od-sub">Ongeveer ${x.laag}% van de groep nog op niveau 1.</span>`}</span><small>${x.gem}%</small></li>`).join('');
  }

  function toon(r, doel) {
    const el = doel || document.getElementById('overzicht');
    const n = r.studenten, groen = r.toetsen.find(t => t.toets === 'rwt');
    const lijst = aandacht(r);
    el.innerHTML = `
      <h2 class="p-od-kop">${esc(r.opleiding)} · ${esc(r.groep)}</h2>
      <div class="p-od-tegels">
        <div class="p-kaart"><b>${n == null ? `< ${r.min}` : n + '+'}</b><span>studenten doen mee</span></div>
        <div class="p-kaart"><b>${r.actief == null ? '–' : typeof r.actief === 'number' ? r.actief + '+' : '< 5'}</b><span>de laatste 14 dagen geoefend</span></div>
        <div class="p-kaart"><b>${r.toetsen.filter(t => t.genoeg).length} van 4</b><span>toetsen met genoeg studenten</span></div>
        <div class="p-kaart"><b>${groen && groen.genoeg ? '± ' + groen.groen + '%' : '–'}</b><span>toetsklaar (groen) op de RWT</span></div>
      </div>
      <h2 class="p-od-kop">Per toets</h2>
      <p class="p-od-uitleg">De cirkel is het gemiddelde van de groep, net als op Mijn dashboard van de student. Vanaf 20 studenten laat het balkje eronder zien welk deel van de groep op elk niveau zit (rood · oranje · groen). Alle getallen zijn afgerond en een klein beetje verschoven, zodat losse studenten moeilijk te herkennen zijn. Een nieuwe student telt na 7 dagen mee.</p>
      <div class="p-vgd">${TOETSEN.map(def => toetsKaart(def, r.toetsen.find(t => t.toets === def.t), r.min)).join('')}</div>
      ${lijst ? `<h2 class="p-od-kop">Extra aandacht nodig</h2>
      <div class="p-kaart"><p class="p-od-uitleg">De vier onderdelen waar de groep het laagst scoort. Handig om in een werkcollege samen te bespreken.</p><ul class="p-vg-lijst">${lijst}</ul></div>` : ''}
      <p class="p-voet">Studenten doen vrijwillig mee door de groepscode in te vullen op Mijn dashboard. Ze kunnen altijd stoppen met delen; hun scores worden dan meteen gewist en het groepstotaal wordt binnen 7 dagen opnieuw berekend. Dit overzicht wordt hooguit één keer per dag bijgewerkt, en alleen als er minstens 3 studenten zijn veranderd. Gegevens die 180 dagen niet zijn bijgewerkt, worden gewist.</p>`;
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
