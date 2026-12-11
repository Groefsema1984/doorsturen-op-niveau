/* Voorpagina op-niveau.nl: proefvraag met hint en uitleg, filmpje bovenaan, seizoenskaarten en de vaste knop op de telefoon.
   Er wordt niets bewaard of verstuurd. */
(function () {
  'use strict';

  // Seizoenskaart (zoals de kerstquiz) verdwijnt na de datum in data-tot (JJJJ-MM-DD).
  var vandaag = new Date().toISOString().slice(0, 10);
  Array.prototype.forEach.call(document.querySelectorAll('[data-tot]'), function (el) {
    if (vandaag > el.getAttribute('data-tot')) el.remove();
  });

  // Filmpje: speelt zonder geluid vanzelf als het in beeld is (niet bij "minder beweging").
  var video = document.querySelector('.vp-film video');
  var rustig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Databesparing of trage verbinding: niet vanzelf laden (scheelt ~1 MB); met de knop speelt het wel.
  var nc = navigator.connection || {};
  var zuinig = nc.saveData === true || /(^|-)2g$/.test(nc.effectiveType || '');
  if (video && zuinig) video.preload = 'none';
  if (video && !rustig && !zuinig && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (items) {
      items.forEach(function (it) {
        if (it.isIntersecting && video.muted) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!it.isIntersecting && video.muted) video.pause();
      });
    }, { threshold: 0.4 }).observe(video);
    // Zonder geluid: alleen het deel met de app laten zien (9 tot 34 sec), zonder titel- en eindkaart.
    video.addEventListener('timeupdate', function () {
      if (video.muted && (video.currentTime < 9 || video.currentTime > 34)) video.currentTime = 9;
    });
  }
  // Knop "Bekijk het filmpje": van voren af aan, met geluid.
  Array.prototype.forEach.call(document.querySelectorAll('[data-film]'), function (k) {
    k.addEventListener('click', function (e) {
      if (!video) {
        // Geen filmpje bovenaan: open de rondleiding (drie minuten) en speel die af.
        var d = document.getElementById('rondleiding'), v = d && d.querySelector('video');
        if (!d) return;
        e.preventDefault(); d.open = true;
        d.scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: 'center' });
        if (v) { var q = v.play(); if (q && q.catch) q.catch(function () {}); }
        return;
      }
      e.preventDefault();
      video.scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: 'center' });
      video.loop = false; video.muted = false; video.currentTime = 0;
      var p = video.play(); if (p && p.catch) p.catch(function () {});
    });
  });

  // Proefvraag: eerste fout een hint, tweede fout de uitleg.
  var vraag = document.querySelector('[data-vraag]');
  if (vraag) {
    var fouten = 0, klaar = false, live = vraag.querySelector('[data-live]');
    var toon = function (sel) { var el = vraag.querySelector(sel); el.hidden = false; live.textContent = el.textContent; };
    Array.prototype.forEach.call(vraag.querySelectorAll('[data-optie]'), function (knop) {
      knop.addEventListener('click', function () {
        if (klaar || knop.disabled) return;
        if (knop.getAttribute('data-optie') === 'goed') {
          klaar = true; knop.classList.add('goed');
          vraag.querySelector('[data-hint]').hidden = true;
          vraag.querySelector('[data-uitleg]').hidden = fouten < 2;
          toon('[data-goed]');
          Array.prototype.forEach.call(vraag.querySelectorAll('[data-optie]'), function (b) { b.disabled = true; });
          return;
        }
        fouten++; knop.classList.add('fout'); knop.disabled = true;
        if (fouten === 1) toon('[data-hint]');
        else { vraag.querySelector('[data-hint]').hidden = true; toon('[data-uitleg]'); }
      });
    });
  }

  // Telefoon: vaste knop onderin zodra de grote knoppen uit beeld zijn.
  var plak = document.querySelector('.vp-plak'), held = document.querySelector('.vp-held .vp-knoppen') || document.querySelector('header.on-banner');
  if (plak && held && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (items) {
      plak.classList.toggle('zichtbaar', !items[0].isIntersecting && items[0].boundingClientRect.top < 0);
    }).observe(held);
  }
})();
