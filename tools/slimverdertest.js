// Deel 2 van Slimme Start: nooit een leeg startscherm (melding Sander 28-12, iPad).
// 1) Laadt het tweede vak niet (verbinding, uitrol), dan staat er een knop naar dat vak en een weg terug.
// 2) Gaat het opbouwen van het startscherm mis, dan een knop om opnieuw te laden in plaats van niets.
const { chromium } = require('playwright'); const POORT = process.env.POORT || 8765;
let fout = 0; const ok = (b, t) => { console.log((b ? '✓ ' : '✗ ') + t); if (!b) fout++; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1024, height: 768 } });
  const fouten = []; p.on('pageerror', e => fouten.push(e.message));
  await p.route('https://op-niveau.nl/begrijpend-lezen/**', r => r.fulfill({ status: 204, body: '' }));   // het tweede vak opent niet (204: de pagina blijft staan, zoals wanneer laden blijft steken)
  const basis = `http://127.0.0.1:${POORT}/app/`;
  await p.goto(basis); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('opn-vakken', JSON.stringify({ lezen: 'https://op-niveau.nl/begrijpend-lezen/' })); localStorage.setItem('opn-groep', '6'); localStorage.setItem('opn-slimplan', JSON.stringify({ v: 'lezen', tot: Date.now() + 3600000 })) });
  await p.goto(basis + '?verder=1').catch(() => {});
  await p.waitForSelector('.s-verderknop', { timeout: 15000 }).catch(() => {});
  const t = await p.evaluate(() => (document.getElementById('app') || {}).innerText || '');
  ok(/Deel 2: Begrijpend Lezen/.test(t) && /Ga naar Begrijpend Lezen/.test(t), 'deel 2 laadt niet: knop naar het tweede vak staat in beeld');
  const h = await p.evaluate(() => { const a = document.querySelector('.s-verderknop'); return a && a.getAttribute('href') });
  ok(!!h && /begrijpend-lezen\/\?.*slim=10&deel=nieuw/.test(h), 'de knop gaat naar deel 2 (nieuwe stof, 10 minuten)');
  ok(/Alle vakken/.test(t), 'er is een weg terug naar alle vakken');
  // fout bij het opbouwen: vervalste functie die een fout gooit
  const p2 = await b.newPage(); p2.on('pageerror', e => fouten.push(e.message)); await p2.goto(basis); await p2.evaluate(() => { localStorage.removeItem('opn-slimplan'); window.schilScherm = () => { throw new Error('test') }; schilSchermVeilig() });
  const t2 = await p2.evaluate(() => document.getElementById('app').innerText);
  ok(/Opnieuw laden/.test(t2), 'fout bij opbouwen: knop "Opnieuw laden" in plaats van een leeg scherm');
  ok(!fouten.length, 'geen JS-fouten op de pagina' + (fouten.length ? ': ' + fouten.join(' | ') : ''));
  await b.close(); console.log(fout ? fout + ' fout' : 'slimverdertest: alles goed'); process.exit(fout ? 1 : 0);
})();
