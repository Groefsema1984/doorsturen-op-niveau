/* Pabo op Niveau: studieplanner met toetsdatum (grote ronde 22-12, Wat kan erbij 2).
   Je vult per toets je toetsdatum in. Die staat alleen op dit apparaat (localStorage), er gaat niets naar een server.
   Je krijgt een aftelling, een plan in twee fasen, vaste momenten voor de vier proefexamens, een checklist voor de toetsdag
   en een agendabestand (.ics) om te downloaden. Zonder account en zonder naam. */
(function (W) {
  'use strict';
  const SLEUTEL = 'pabo-planner-v1', DAG = 864e5;
  const lees = () => { try { return JSON.parse(localStorage.getItem(SLEUTEL)) || {}; } catch (e) { return {}; } };
  const schrijf = d => { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch (e) { /* privémodus: dan alleen voor nu */ } };
  const vandaag = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const naarDatum = v => { const [j, m, d] = String(v).split('-').map(Number); return new Date(j, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const mooi = d => d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
  const plusDagen = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const hoofd = s => s.charAt(0).toUpperCase() + s.slice(1);
  const verschil = (a, b) => Math.round((b - a) / DAG);

  // Vaste momenten voor de vier proefexamens: 4, 3 en 1,5 week en 4 dagen voor de toets.
  // Is er minder tijd, dan verdelen we ze gelijk over de dagen die er nog zijn (minstens 1 dag tussen het laatste examen en de toets).
  function proefMomenten(nu, toets) {
    const dagen = verschil(nu, toets);
    if (dagen <= 1) return [];
    const vast = [28, 21, 10, 4].map(o => plusDagen(toets, -o));
    if (vast[0] > nu) return vast;
    const n = Math.max(1, Math.min(4, Math.floor((dagen - 1) / 2)));
    return Array.from({ length: n }, (_, i) => plusDagen(nu, Math.max(1, Math.round((i + 1) * (dagen - 1) / (n + 1)))));
  }

  function plan(t, toetsDatum, zwak, examens) {
    const nu = vandaag(), toets = naarDatum(toetsDatum), dagen = verschil(nu, toets);
    const proef = proefMomenten(nu, toets);
    const grens = plusDagen(toets, -14);
    return { nu, toets, dagen, proef, grens, zwak, examens: examens || {} };
  }

  const CHECKLIST = [
    'Lees de uitnodiging van je pabo goed: tijd, plek en wat je mee moet nemen.',
    'Neem een geldig identiteitsbewijs mee.',
    'Leer de dag ervoor geen nieuwe stof meer. Lees alleen de samenvatting van je zwakste onderdeel.',
    'Ga op tijd slapen en eet iets voordat je gaat.',
    'Wees ruim op tijd, zodat je rustig kunt beginnen.',
    'Lees bij elke vraag eerst de bron en dan pas de antwoorden. Sla een moeilijke vraag over en kom er later op terug.',
  ];

  function html(t, d, zwak, esc) {
    const p = lees(), v = p[t.id];
    if (!v) return `<details class="p-plan"><summary>Wanneer maak je de toets? Maak een studieplan</summary>
      <p>Vul je toetsdatum in. Je krijgt dan een plan per week, vaste momenten voor de proefexamens en een agendabestand. De datum blijft op dit apparaat.</p>
      <p class="p-plan-in"><label>Toetsdatum <input type="date" data-plan-datum="${t.id}" min="${iso(vandaag())}"></label><button type="button" class="on-knop on-knop-actie" data-plan-zet="${t.id}">Maak mijn plan</button></p>
    </details>`;
    const P = plan(t, v, zwak, d.examens);
    if (P.dagen < 0) return `<div class="p-plan p-plan-aan"><p><b>Je toetsdatum (${esc(mooi(P.toets))}) is voorbij.</b> Hoe ging het? Kies een nieuwe datum als je de toets nog een keer maakt.</p>
      <p class="p-plan-in"><button type="button" class="on-knop on-knop-rand" data-plan-weg="${t.id}">Datum verwijderen</button></p></div>`;
    const weken = Math.floor(P.dagen / 7);
    const aftel = P.dagen === 0 ? 'Vandaag is je toets. Succes!' : P.dagen === 1 ? 'Morgen is je toets.' : `Nog ${P.dagen} dagen${weken >= 2 ? ` (ruim ${weken} weken)` : ''} tot je toets op ${esc(mooi(P.toets))}.`;
    const zw = zwak.length ? `Begin met ${zwak.length === 1 ? 'je zwakste onderdeel' : 'je zwakste onderdelen'}: ${zwak.map(esc).join(', ')}.` : (d.instap ? 'Oefen de onderdelen die nog niet groen zijn.' : 'Doe eerst de instaptoets, dan weet je waar je moet beginnen.');
    const stappen = [];
    if (P.grens > P.nu) stappen.push([P.nu, `<li><b>Tot ${esc(mooi(P.grens))}:</b> oefen 3 keer per week 20 minuten. ${zw}</li>`]);
    if (P.dagen > 1) stappen.push([P.grens > P.nu ? P.grens : P.nu, `<li><b>De laatste ${Math.min(14, P.dagen)} dagen:</b> herhaal elke dag 15 minuten. Klik op “Herhaal vandaag” en oefen de onderdelen die nog niet groen zijn.</li>`]);
    P.proef.forEach((dt, i) => { const k = ['A', 'B', 'C', 'D'][i], klaar = P.examens[k]; stappen.push([dt, `<li${klaar ? ' class="klaar"' : ''}><b>${esc(hoofd(mooi(dt)))}:</b> proefexamen ${i + 1}${klaar ? ` (gedaan: ${Math.round(klaar.p * 100)}%)` : ''}. Maak het in één keer, zonder pauze.</li>`]); });
    return `<div class="p-plan p-plan-aan">
      <p class="p-plan-aftel"><b>${aftel}</b></p>
      <ol class="p-plan-stappen">${stappen.sort((a, b) => a[0] - b[0]).map(x => x[1]).join('')}</ol>
      <details><summary>Checklist voor de toetsdag</summary><ul>${CHECKLIST.map(c => `<li>${esc(c)}</li>`).join('')}</ul></details>
      <p class="p-plan-in"><button type="button" class="on-knop on-knop-rand" data-plan-ics="${t.id}">Zet in mijn agenda (.ics)</button><button type="button" class="p-linkknop" data-plan-weg="${t.id}">Andere datum</button></p>
    </div>`;
  }

  // Agendabestand: de toets, de proefexamens, oefenen op maandag, woensdag en zaterdag, en de laatste twee weken elke dag herhalen.
  // Er staat niets persoonlijks in: geen naam, geen e-mailadres.
  function ics(t, d, zwak) {
    const v = lees()[t.id]; if (!v) return '';
    const P = plan(t, v, zwak, d.examens);
    const dt = x => iso(x).replace(/-/g, '');
    const tijd = (x, u) => `${dt(x)}T${u}00`;
    const tekst = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const nu = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const url = `https://op-niveau.nl/pabo/${t.id}/`;
    let n = 0;
    const ev = (start, eind, titel, oms, extra) => ['BEGIN:VEVENT', `UID:pabo-${t.id}-${dt(P.toets)}-${++n}@op-niveau.nl`, `DTSTAMP:${nu}`, start, eind, `SUMMARY:${tekst(titel)}`, `DESCRIPTION:${tekst(oms)}`, `URL:${url}`].concat(extra || [], ['END:VEVENT']).join('\r\n');
    const r = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Op Niveau//Pabo op Niveau//NL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    r.push(ev(`DTSTART;VALUE=DATE:${dt(P.toets)}`, `DTEND;VALUE=DATE:${dt(plusDagen(P.toets, 1))}`, `Toets ${t.naam}`, 'Neem een geldig identiteitsbewijs mee en wees ruim op tijd. Succes!'));
    P.proef.forEach((x, i) => r.push(ev(`DTSTART:${tijd(x, '1900')}`, `DTEND:${tijd(x, '2100')}`, `Proefexamen ${i + 1} ${t.naam}`, `Pabo op Niveau: maak proefexamen ${i + 1} in één keer. ${url}#proef`)));
    let morgen = plusDagen(P.nu, 1);
    while (![1, 3, 6].includes(morgen.getDay())) morgen = plusDagen(morgen, 1); // eerste maandag, woensdag of zaterdag
    if (P.grens > morgen) r.push(ev(`DTSTART:${tijd(morgen, '1930')}`, `DTEND:${tijd(morgen, '1950')}`, `Oefenen ${t.naam} (20 min)`, `Pabo op Niveau: oefen 20 minuten. ${url}#gaverder`, [`RRULE:FREQ=WEEKLY;BYDAY=MO,WE,SA;UNTIL=${dt(plusDagen(P.grens, -1))}T235959`]));
    const start = P.grens > P.nu ? P.grens : plusDagen(P.nu, 1), eind = plusDagen(P.toets, -1);
    if (eind >= start) r.push(ev(`DTSTART:${tijd(start, '1930')}`, `DTEND:${tijd(start, '1945')}`, `Herhalen ${t.naam} (15 min)`, `Pabo op Niveau: herhaal je foute vragen. ${url}#herhaal`, [`RRULE:FREQ=DAILY;UNTIL=${dt(eind)}T235959`]));
    r.push('END:VCALENDAR');
    // Regels langer dan 75 tekens vouwen, zoals de standaard (RFC 5545) vraagt.
    const vouw = l => { const uit = []; let rest = l; while (new TextEncoder().encode(rest).length > 73) { let n = 73; while (new TextEncoder().encode(rest.slice(0, n)).length > 73) n--; uit.push(rest.slice(0, n)); rest = rest.slice(n); } uit.push(rest); return uit.join('\r\n '); };
    return r.join('\r\n').split('\r\n').map(vouw).join('\r\n') + '\r\n';
  }

  function koppel(doos, gegevens, opnieuw) {
    doos.querySelectorAll('[data-plan-zet]').forEach(b => b.onclick = () => {
      const id = b.dataset.planZet, inp = doos.querySelector(`[data-plan-datum="${id}"]`), v = inp && inp.value;
      if (!v || naarDatum(v) < vandaag()) { inp && inp.focus(); return; }
      const p = lees(); p[id] = v; schrijf(p); opnieuw(id);
    });
    doos.querySelectorAll('[data-plan-weg]').forEach(b => b.onclick = () => { const p = lees(); delete p[b.dataset.planWeg]; schrijf(p); opnieuw(b.dataset.planWeg); });
    doos.querySelectorAll('[data-plan-ics]').forEach(b => b.onclick = () => {
      const g = gegevens(b.dataset.planIcs), inhoud = ics(g.t, g.d, g.zwak);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([inhoud], { type: 'text/calendar;charset=utf-8' }));
      a.download = `pabo-op-niveau-${g.t.id}.ics`;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
  }

  W.PL = { html, ics, koppel, proefMomenten, plan, SLEUTEL };
})(window);
