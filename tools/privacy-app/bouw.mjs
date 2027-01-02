// Bouwt app/privacy.html: de privacyverklaring zonder menu, voettekst, prijzen of links, voor in de app (App Store / Google Play).
// Bron is privacy.html; draai dit na elke wijziging daarvan. Met --check faalt het als app/privacy.html niet gelijk is.
import { readFileSync, writeFileSync } from 'node:fs';
const bron = readFileSync('privacy.html', 'utf8');
const kop = bron.match(/<h1>[\s\S]*?<\/h1>/)[0];
let main = bron.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
main = main.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/g, '$1');          // links weg, tekst blijft
main = main.replace(/<script[\s\S]*?<\/script>/g, '');
if (/€\s?\d/.test(main)) { console.error('privacy-app: prijs in de privacytekst, haal die eruit'); process.exit(1); }
const html = `<!doctype html>
<html lang="nl" data-thema="licht">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="light">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; font-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex">
<title>Privacyverklaring · Op Niveau</title>
<link rel="canonical" href="https://op-niveau.nl/privacy.html">
<link rel="stylesheet" href="../huisstijl/op-niveau.css">
<link rel="stylesheet" href="../site.css?v=34">
</head>
<body class="on-body">
<!-- Gemaakt door tools/privacy-app/bouw.mjs uit privacy.html. Niet met de hand aanpassen. -->
<main class="wrap juridisch">
${kop}
${main.trim()}
</main>
</body>
</html>
`;
if (process.argv.includes('--check')) {
  let nu = ''; try { nu = readFileSync('app/privacy.html', 'utf8'); } catch (e) {}
  if (nu !== html) { console.error('app/privacy.html loopt achter op privacy.html: draai node tools/privacy-app/bouw.mjs'); process.exit(1); }
  console.log('privacy-app: gelijk met privacy.html');
} else { writeFileSync('app/privacy.html', html); console.log('app/privacy.html gemaakt'); }
