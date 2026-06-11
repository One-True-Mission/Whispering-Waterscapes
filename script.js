/* ============================================================
   WHISPERING WATERSCAPES - script.js
   Built by OTM Web Design
   ============================================================ */

/* ---------- Active nav state ---------- */
(function () {
  var page = document.body.getAttribute('data-page');
  if (!page) return;
  document.querySelectorAll('[data-nav]').forEach(function (link) {
    if (link.getAttribute('data-nav') === page) {
      link.classList.add('is-active');
    }
  });
})();

/* ---------- Mobile hamburger menu ---------- */
(function () {
  var burger = document.querySelector('.hamburger');
  var menu = document.querySelector('.mobile-menu');
  var backdrop = document.querySelector('.nav-backdrop');
  if (!burger || !menu || !backdrop) return;

  function open() {
    burger.classList.add('is-open');
    menu.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.classList.add('nav-open');
    burger.setAttribute('aria-expanded', 'true');
  }
  function close() {
    burger.classList.remove('is-open');
    menu.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  function toggle() {
    if (menu.classList.contains('is-open')) { close(); } else { open(); }
  }

  burger.addEventListener('click', toggle);
  backdrop.addEventListener('click', close);
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) close();
  });
})();

/* ---------- Gallery carousel (peek pattern, 5-state) ---------- */
(function () {
  var track = document.querySelector('.car-track');
  if (!track) return;
  var slides = Array.prototype.slice.call(track.querySelectorAll('.car-slide'));
  var dotsWrap = document.querySelector('.car-dots');
  var prevBtn = document.querySelector('.car-prev');
  var nextBtn = document.querySelector('.car-next');
  var total = slides.length;
  if (total === 0) return;

  var current = 0;
  var timer = null;
  var INTERVAL = 2000;

  var dots = [];
  if (dotsWrap) {
    slides.forEach(function (_, i) {
      var d = document.createElement('button');
      d.className = 'car-dot';
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', function () { goTo(i); restart(); });
      dotsWrap.appendChild(d);
      dots.push(d);
    });
  }

  function render() {
    slides.forEach(function (slide, idx) {
      slide.classList.remove('is-far-left', 'is-prev', 'is-active', 'is-next', 'is-far-right');
      var rel = (idx - current + total) % total;
      if (rel === 0) {
        slide.classList.add('is-active');
      } else if (rel === 1) {
        slide.classList.add('is-next');
      } else if (rel === total - 1) {
        slide.classList.add('is-prev');
      } else if (rel <= Math.floor(total / 2)) {
        slide.classList.add('is-far-right');
      } else {
        slide.classList.add('is-far-left');
      }
    });
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
  }

  function goTo(idx) { current = (idx + total) % total; render(); }
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function play() { timer = setInterval(next, INTERVAL); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function restart() { stop(); play(); }

  if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });
  if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });

  slides.forEach(function (slide, idx) {
    slide.addEventListener('click', function () {
      if (slide.classList.contains('is-prev') || slide.classList.contains('is-next')) {
        goTo(idx); restart();
      }
    });
  });

  var viewport = document.querySelector('.car-viewport');
  if (viewport) {
    viewport.addEventListener('mouseenter', stop);
    viewport.addEventListener('mouseleave', play);
    viewport.addEventListener('touchstart', stop, { passive: true });
    viewport.addEventListener('touchend', play, { passive: true });
  }

  /* swipe */
  var startX = 0;
  if (viewport) {
    viewport.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { if (dx < 0) next(); else prev(); restart(); }
    }, { passive: true });
  }

  /* keyboard arrows when not in a form field */
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowRight') { next(); restart(); }
    if (e.key === 'ArrowLeft') { prev(); restart(); }
  });

  render();
  play();
})();

/* ---------- Footer year ---------- */
(function () {
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();