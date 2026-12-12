// Manifest alleen als het mag. Op een iPad/iPhone in Safari met gekoppelde vakken NIET: dan maakt "Zet op beginscherm"
// een icoon dat in Safari opent (zelfde opslag, dus de koppeling blijft). Met manifest wordt het een losse webapp
// met een eigen, lege opslag (iOS 18 heeft geen schakelaar "Open als webapp"). © 2026 Op Niveau
(function () { try {
  var ua = navigator.userAgent || '', ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), v = {};
  try { v = JSON.parse(localStorage.getItem('opn-vakken') || '{}') || {}; } catch (e) {}
  if (ios && navigator.standalone !== true && !/OpNiveauApp/.test(ua) && Object.keys(v).length) return;
  var l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l);
} catch (e) {} })();
