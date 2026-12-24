/* Pabo op Niveau: voortgang veilig bewaren en meenemen naar een ander apparaat (grote ronde 22-12, Wat kan erbij 6).
   - Vraagt de browser om de opslag niet zomaar te wissen (navigator.storage.persist).
   - Maakt een link met je voortgang erin, ook als QR-code. De voortgang staat achter het #-teken: dat deel stuurt de browser
     nooit naar een server. Er gaat dus niets naar ons; de link gaat rechtstreeks van jouw ene apparaat naar het andere.
   - Je licentie gaat niet mee: die activeer je op het andere apparaat met je licentiecode (hooguit 2 apparaten). */
(function (W) {
  'use strict';
  const SLEUTELS = ['pabo-rwt-v1', 'pabo-ak-v1', 'pabo-gs-v1', 'pabo-nt-v1', 'pabo-planner-v1', 'pabo-gratis-instap'];
  const TOETS = { 'pabo-rwt-v1': 'de rekentoets', 'pabo-ak-v1': 'aardrijkskunde', 'pabo-gs-v1': 'geschiedenis', 'pabo-nt-v1': 'natuur en techniek' };
  const QR_MAX = 1800; // langere links worden een te dichte QR-code; dan alleen de link
  const ls = { get: k => { try { return W.localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { W.localStorage.setItem(k, v); return true; } catch (e) { return false; } } };

  // Vraag één keer per bezoek om blijvende opslag. Safari en Chrome wissen die dan niet bij ruimtegebrek of na een week niet bezoeken.
  function bewaarVeilig() {
    try { if (navigator.storage && navigator.storage.persist) return navigator.storage.persist().catch(() => false); } catch (e) { /* oude browser */ }
    return Promise.resolve(false);
  }

  const b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = t => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/')); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  const MAX = 1000000; // uitpakken stopt bij 1 MB (keuring MEE2: een kleine link mag niet tot honderden MB uitpakken)
  async function stroom(bytes, soort, Klasse) {
    const lezer = new Blob([bytes]).stream().pipeThrough(new Klasse(soort)).getReader(), delen = []; let n = 0;
    for (;;) { const { done, value } = await lezer.read(); if (done) break; n += value.length; if (n > MAX) { lezer.cancel(); throw new Error('te groot'); } delen.push(value); }
    const uit = new Uint8Array(n); let i = 0; for (const d of delen) { uit.set(d, i); i += d.length; } return uit;
  }

  // Code: 'z' + gecomprimeerd (deflate-raw) of 'j' + gewone JSON, allebei base64url.
  async function maakCode() {
    const d = {};
    SLEUTELS.forEach(k => { const v = ls.get(k); if (v != null) d[k] = v; });
    if (!Object.keys(d).length) return '';
    const ruw = new TextEncoder().encode(JSON.stringify({ v: 1, d }));
    if (W.CompressionStream) { try { return 'z' + b64(await stroom(ruw, 'deflate-raw', CompressionStream)); } catch (e) { /* val terug op gewone JSON */ } }
    return 'j' + b64(ruw);
  }
  async function leesCode(code) {
    let bytes = unb64(code.slice(1));
    if (code.length > 2 * MAX) throw new Error('te groot');
    if (code[0] === 'z') { if (!W.DecompressionStream) throw new Error('oud'); bytes = await stroom(bytes, 'deflate-raw', DecompressionStream); }
    else if (code[0] !== 'j') throw new Error('onbekend');
    const o = JSON.parse(new TextDecoder().decode(bytes));
    if (!o || o.v !== 1 || !o.d || typeof o.d !== 'object' || Array.isArray(o.d)) throw new Error('onbekend');
    // Alleen bekende sleutels, en alleen tekst die zelf geldige JSON is (een object; bij de gratis instaptoets de naam van de toets).
    // Wat via een link binnenkomt, vertrouwen we niet blind (keuring MEE2).
    const d = {};
    for (const k of SLEUTELS) {
      const v = o.d[k]; if (typeof v !== 'string' || v.length > MAX) continue;
      if (k === 'pabo-gratis-instap') { if (/^[a-z-]{1,30}$/.test(v)) d[k] = v; continue; }
      let x; try { x = JSON.parse(v); } catch (e) { continue; }
      if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
      d[k] = v;
    }
    return d;
  }
  const link = code => `${location.origin}/pabo/voortgang/#mee=${code}`;

  // Hoeveel vragen per toets al geoefend zijn: per toets houden we de voortgang met de meeste geoefende vragen.
  const geoefend = v => { try { const o = JSON.parse(v) || {}; const per = o.g || o.et || {}; return Object.values(per).reduce((s, e) => s + (e.g || 0) + (e.f || 0), 0) + (o.instap ? 1 : 0); } catch (e) { return 0; } };
  function neemOver(d) {
    const uit = [];
    for (const k of SLEUTELS) {
      if (d[k] == null) continue;
      const hier = ls.get(k);
      if (TOETS[k]) { if (hier == null || geoefend(d[k]) >= geoefend(hier)) { ls.set(k, d[k]); uit.push(TOETS[k]); } }
      else if (k === 'pabo-planner-v1') { let a = {}, b = {}; try { a = JSON.parse(hier) || {}; b = JSON.parse(d[k]) || {}; } catch (e) { /* leeg */ } ls.set(k, JSON.stringify(Object.assign(a, b))); }
      else if (hier == null) ls.set(k, d[k]);
    }
    return uit;
  }

  function laadQr() {
    if (W.qrcode) return Promise.resolve();
    return new Promise((ok, nee) => { const s = document.createElement('script'); s.src = '../../vendor/qrcode-generator-1.4.4.js'; s.onload = ok; s.onerror = nee; document.body.appendChild(s); });
  }

  const KAART = `<div class="p-kaart p-mee" id="meenemen">
    <h2>Je voortgang op een ander apparaat</h2>
    <p>Je voortgang staat alleen op dit apparaat. Wil je ook op je laptop of telefoon verder? Maak een link of QR-code en open die op het andere apparaat.</p>
    <p class="p-knoppen"><button type="button" class="on-knop on-knop-rand" id="pMee">Maak een link en QR-code</button></p>
    <div id="pMeeUit" aria-live="polite"></div>
    <p class="zacht p-klein">De voortgang zit in de link zelf, achter het #-teken. Dat deel gaat nooit naar een server. Je licentie gaat niet mee: vul op het andere apparaat je licentiecode in (hooguit 2 apparaten).</p>
  </div>`;

  function koppel(doos) {
    const knop = doos.querySelector('#pMee'), uit = doos.querySelector('#pMeeUit');
    if (!knop) return;
    knop.onclick = async () => {
      const code = await maakCode();
      if (!code) { uit.innerHTML = '<p>Er is nog geen voortgang om mee te nemen. Doe eerst een instaptoets.</p>'; return; }
      const url = link(code);
      let qr = '';
      if (url.length <= QR_MAX) {
        try { await laadQr(); const q = W.qrcode(0, 'L'); q.addData(url, 'Byte'); q.make(); qr = `<img class="p-mee-qr" src="${q.createDataURL(4, 4)}" alt="QR-code met je voortgang" width="${q.getModuleCount() * 4 + 32}" height="${q.getModuleCount() * 4 + 32}">`; } catch (e) { qr = ''; }
      }
      uit.innerHTML = `${qr ? `<p>Scan deze code met de camera van je andere apparaat:</p>${qr}` : '<p>Je voortgang is te groot voor een QR-code. Kopieer de link en open hem op je andere apparaat, bijvoorbeeld via een berichtje aan jezelf.</p>'}
        <p class="p-knoppen"><button type="button" class="on-knop on-knop-actie" id="pMeeKopie">Kopieer de link</button></p>
        <p class="zacht p-klein">Deel deze link niet met anderen: wie hem opent, krijgt jouw voortgang.</p>`;
      const kopie = uit.querySelector('#pMeeKopie');
      kopie.onclick = async () => {
        try { await navigator.clipboard.writeText(url); kopie.textContent = 'Gekopieerd'; }
        catch (e) { const t = document.createElement('textarea'); t.value = url; t.setAttribute('readonly', ''); t.className = 'p-mee-tekst'; kopie.after(t); t.select(); kopie.textContent = 'Kopieer de link hieronder'; }
      };
    };
  }

  // Komt iemand binnen met #mee=..., dan eerst vragen of de voortgang overgenomen mag worden.
  async function ontvang(doos, klaar) {
    const m = location.hash.match(/^#mee=([A-Za-z0-9_-]+)$/);
    if (!m) return false;
    const weg = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; } };
    let d;
    try { d = await leesCode(m[1]); } catch (e) {
      doos.insertAdjacentHTML('afterbegin', `<div class="p-kaart p-mee"><p><b>Deze link kunnen we niet lezen.</b> ${e.message === 'oud' ? 'Je browser is te oud om hem uit te pakken. Werk je browser bij en probeer het opnieuw.' : 'Maak op je andere apparaat een nieuwe link.'}</p></div>`);
      weg(); return true;
    }
    doos.insertAdjacentHTML('afterbegin', `<div class="p-kaart p-mee" id="pOntvang"><h2>Voortgang overnemen?</h2>
      <p>Deze link bevat voortgang van een ander apparaat. Per toets houden we de voortgang waarin je de meeste vragen hebt geoefend.</p>
      <p class="p-knoppen"><button type="button" class="on-knop on-knop-actie" id="pOntvangJa">Neem over</button><button type="button" class="on-knop on-knop-rand" id="pOntvangNee">Niet overnemen</button></p></div>`);
    doos.querySelector('#pOntvangNee').onclick = () => { weg(); doos.querySelector('#pOntvang').remove(); };
    doos.querySelector('#pOntvangJa').onclick = () => {
      const lijst = neemOver(d); weg();
      klaar(lijst.length ? `Overgenomen: ${lijst.join(', ')}.` : 'Op dit apparaat stond al meer voortgang. Er is niets veranderd.');
    };
    return true;
  }

  W.PM = { bewaarVeilig, maakCode, leesCode, neemOver, KAART, koppel, ontvang, SLEUTELS };
})(window);
