/* ThunderStudy shell: loader, theme toggle, header menu, floating dock, back-to-top.
   Plain script (not a module) so it also runs on pages without the app, like the FAQ. */
(function () {
  'use strict';

  /* ---------- loader ---------- */
  var loader = document.getElementById('loader');
  function hideLoader() { if (loader) loader.classList.add('hide'); }
  window.addEventListener('DOMContentLoaded', function () { setTimeout(hideLoader, 200); });
  setTimeout(hideLoader, 1500);

  /* ---------- theme (light = blue, dark = purple; never follows the system) ---------- */
  var themeBtn = document.getElementById('themeBtn');
  function syncTheme() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  syncTheme();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var de = document.documentElement;
      var next = de.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      function apply() {
        de.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        var mt = document.getElementById('metaTheme'); if (mt) mt.setAttribute('content', next === 'dark' ? '#9A7AFB' : '#573AFC');
        var ms = document.getElementById('metaScheme'); if (ms) ms.setAttribute('content', next);
        syncTheme();
      }
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduce) { apply(); return; }
      var r = themeBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      de.classList.add('theme-swap');
      var t = document.startViewTransition(apply);
      t.ready.then(function () {
        de.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + rad + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      });
      t.finished.then(function () { de.classList.remove('theme-swap'); }, function () { de.classList.remove('theme-swap'); });
    });
  }

  /* ---------- header menu ---------- */
  var ham = document.getElementById('hamBtn');
  var menu = document.getElementById('mobileMenu');
  function closeMenu() { if (menu && ham) { menu.classList.remove('open'); ham.setAttribute('aria-expanded', 'false'); } }
  if (ham && menu) {
    ham.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      ham.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); ham.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('open') && !menu.contains(e.target) && !ham.contains(e.target)) closeMenu();
    });
  }

  /* ---------- header hides on scroll down, returns on scroll up ---------- */
  (function () {
    var n = document.querySelector('.nav'); if (!n) return;
    var last = window.scrollY, tick = false;
    function f() {
      var y = window.scrollY, d = y - last;
      if (Math.abs(d) > 6) { n.classList.toggle('up', d > 0 && y > 120); last = y; if (n.classList.contains('up')) closeMenu(); }
      if (y < 40) n.classList.remove('up');
      tick = false;
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(f); } }, { passive: true });
  })();

  /* ---------- floating dock(s): sliding indicator, ripple, hide on scroll down ---------- */
  var docks = [].slice.call(document.querySelectorAll('.dock'));
  function placeDock(dock) {
    var ind = dock.querySelector('.dock-indicator'); if (!ind) return;
    var btn = dock.querySelector('.dock-btn[aria-current="page"]'); if (!btn || !btn.offsetWidth) return;
    ind.style.setProperty('--dx', (btn.offsetLeft + (btn.offsetWidth - ind.offsetWidth) / 2) + 'px');
  }
  function placeAll() { docks.forEach(placeDock); }
  window.tsDockPlace = placeAll;
  docks.forEach(function (dock) {
    var ind = dock.querySelector('.dock-indicator');
    if (ind) { ind.classList.add('no-anim'); placeDock(dock); void ind.offsetWidth; ind.classList.remove('no-anim'); }
    dock.querySelectorAll('.dock-btn').forEach(function (b) {
      b.addEventListener('pointerdown', function () {
        var r = document.createElement('span'); r.className = 'dock-ripple'; b.appendChild(r);
        setTimeout(function () { r.remove(); }, 600);
      });
    });
    /* move the indicator whenever the app (or a click) changes which button is current */
    new MutationObserver(function () { placeDock(dock); }).observe(dock, { attributes: true, attributeFilter: ['aria-current'], subtree: true });
  });
  requestAnimationFrame(function () { requestAnimationFrame(placeAll); });
  window.addEventListener('resize', placeAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeAll);
  /* home <-> editor switch changes which dock is visible */
  new MutationObserver(function () { requestAnimationFrame(placeAll); }).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });

  /* links in the home dock: mark the one that was clicked */
  docks.forEach(function (dock) {
    dock.querySelectorAll('a.dock-btn').forEach(function (a) {
      a.addEventListener('click', function () {
        dock.querySelectorAll('.dock-btn').forEach(function (o) { o.removeAttribute('aria-current'); });
        a.setAttribute('aria-current', 'page');
      });
    });
  });

  /* home dock: highlight the section in view */
  (function () {
    var dock = document.getElementById('dockHome'); if (!dock || !('IntersectionObserver' in window)) return;
    var links = [].slice.call(dock.querySelectorAll('a.dock-btn[href^="#"]'));
    var map = {};
    links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) map[el.id] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || document.body.dataset.view === 'editor') return;
        links.forEach(function (o) { o.removeAttribute('aria-current'); });
        map[e.target.id].setAttribute('aria-current', 'page');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  })();

  /* dock hides while scrolling down and returns on scroll up or at the end of the page */
  var lastY = window.pageYOffset, ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.pageYOffset, d = y - lastY;
      var sheetOpen = document.querySelector('.sheet:not([hidden])');
      docks.forEach(function (dock) {
        if (Math.abs(d) > 8) dock.classList.toggle('hide', d > 0 && y > 160 && !sheetOpen);
        if ((window.innerHeight + y) >= document.documentElement.scrollHeight - 4) dock.classList.remove('hide');
      });
      if (Math.abs(d) > 8) lastY = y;
      ticking = false;
    });
  }, { passive: true });

  /* ---------- back to top ---------- */
  var tt = document.getElementById('toTop');
  if (tt) {
    var tk = false;
    var chk = function () { tt.classList.toggle('show', window.pageYOffset > 400); tk = false; };
    window.addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(chk); } }, { passive: true });
    chk();
  }

  /* ---------- install as an app + offline-ready service worker ---------- */
  var deferred = null, installLink = document.getElementById('installApp');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    if (installLink) installLink.hidden = false;
  });
  if (installLink) installLink.addEventListener('click', function (e) {
    e.preventDefault();
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.finally(function () { deferred = null; installLink.hidden = true; closeMenu(); });
  });
  window.addEventListener('appinstalled', function () { if (installLink) installLink.hidden = true; });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
