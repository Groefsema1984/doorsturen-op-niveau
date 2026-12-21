/* ===== Pabo op Niveau: volledige toegang kopen en een licentiecode gebruiken =====
   Anoniem: geen account, geen naam, geen e-mailadres. De student krijgt na betalen een licentiecode (XXXX-XXXX).
   De server (functie 'ouder', acties pabo_*) controleert de code en laat hem op hoogstens 2 apparaten werken.
   Op dit apparaat bewaren we alleen: een willekeurig apparaat-id, de code en de einddatum. */
(function (W) {
  'use strict';
  const C = W.OPNIVEAU || {};
  const LIC = 'pabo-licentie', APP = 'pabo-apparaat', GEHEIM = 'pabo-geheim', CHECK = 'pabo-gecontroleerd';
  const ls = { get: k => { try { return W.localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { W.localStorage.setItem(k, v); } catch (e) { /* privémodus */ } }, weg: k => { try { W.localStorage.removeItem(k); } catch (e) { /* */ } } };
  function apparaat() {
    let a = ls.get(APP);
    if (!a || !/^[A-Za-z0-9_-]{16,100}$/.test(a)) {
      const b = new Uint8Array(18); (W.crypto || {}).getRandomValues ? W.crypto.getRandomValues(b) : b.forEach((_, i) => { b[i] = Math.floor(Math.random() * 256); });
      a = 'p' + Array.from(b, x => x.toString(36).padStart(2, '0')).join('').slice(0, 30); ls.set(APP, a);
    }
    return a;
  }
  async function server(body) {
    if (!C.supabaseUrl) throw new Error('Kopen kan op dit adres niet. Ga naar op-niveau.nl/pabo.');
    const r = await fetch(C.supabaseUrl + '/functions/v1/ouder', { method: 'POST', headers: { apikey: C.supabaseAnonKey, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.status === 429) throw new Error('Te veel pogingen. Probeer het over een kwartier opnieuw.');
    const j = await r.json().catch(() => ({ fout: 'Geen geldig antwoord van de server (' + r.status + ').' }));
    if (j.fout) throw new Error(j.fout);
    return j;
  }
  const normaal = c => { const s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return s.length === 8 ? s.slice(0, 4) + '-' + s.slice(4) : s; };
  const licentie = () => { try { return JSON.parse(ls.get(LIC) || 'null'); } catch (e) { return null; } };
  const REDEN = { onbekend: 'Deze code kennen we niet. Kijk of je hem goed hebt overgenomen.', verlopen: 'Deze code is verlopen.', ingetrokken: 'Deze code werkt niet meer, omdat de betaling is teruggedraaid.', apparaten: 'Deze code wordt al op twee apparaten gebruikt. Meer kan niet.' };
  async function gebruik(code) {
    const c = normaal(code);
    if (!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c)) throw new Error('Een licentiecode heeft 8 tekens, bijvoorbeeld AB12-CD34.');
    const j = await server({ actie: 'pabo_controleren', code: c, apparaat: apparaat() });
    if (!j.geldig) throw new Error(REDEN[j.reden] || 'Deze code werkt niet.');
    ls.set(LIC, JSON.stringify({ code: c, tot: String(j.tot).slice(0, 10) })); ls.set(CHECK, new Date().toISOString().slice(0, 10));
    return j;
  }
  // Eén keer per dag stil nakijken of de code nog geldig is (bijvoorbeeld na een teruggeboekte betaling).
  async function nakijken() {
    const l = licentie(), vandaag = new Date().toISOString().slice(0, 10);
    if (!l || !C.supabaseUrl || ls.get(CHECK) === vandaag) return;
    try {
      const j = await server({ actie: 'pabo_controleren', code: l.code, apparaat: apparaat() });
      ls.set(CHECK, vandaag);
      if (j.geldig) { if (String(j.tot).slice(0, 10) !== l.tot) ls.set(LIC, JSON.stringify({ code: l.code, tot: String(j.tot).slice(0, 10) })); }
      else { ls.weg(LIC); if (W.PH && W.PH.alles) W.location.reload(); }
    } catch (e) { /* geen verbinding: morgen opnieuw */ }
  }
  // Actiecode van een studievereniging (Sander 21-12): ?code=PABLO in de link of QR. We onthouden alleen de code op dit apparaat;
  // bij kopen rekent de server de ledenprijs. Er gaat niets over de student naar de vereniging.
  const ACTIE = 'pabo-actie';
  const actieNormaal = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
  const actie = () => { const c = actieNormaal(ls.get(ACTIE)); return c.length >= 3 ? c : null; };
  const zetActie = c => { c = actieNormaal(c); if (c.length >= 3) ls.set(ACTIE, c); else ls.weg(ACTIE); };
  W.PT = { apparaat, server, gebruik, licentie, normaal, nakijken, GEHEIM, ls, actie, zetActie };
  if (W.document && W.location) {
    const m = /[?&]code=([A-Za-z0-9]{3,16})(&|$)/.exec(W.location.search);
    if (m) zetActie(m[1]);
    // Mollie stuurt terug naar /pabo/?betaling=terug: daar laten we de code zien.
    if (/betaling=terug/.test(W.location.search) && !/toegang\.html$/.test(W.location.pathname)) W.location.replace(W.location.pathname.replace(/[^/]*$/, '') + 'toegang.html?betaling=terug');
    else if (/(^|\.)op-niveau\.nl$/.test(W.location.hostname)) W.addEventListener('load', nakijken);
  }
})(typeof window !== 'undefined' ? window : globalThis);
