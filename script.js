/* ============================================================
   WHISPERING WATERSCAPES - script.js
   Built by OTM Web Design
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Active nav state ---------- */
  (function () {
    var page = document.body.getAttribute('data-page');
    if (!page) return;
    var nodes = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < nodes.length; i++) {
      var values = (nodes[i].getAttribute('data-nav') || '').split(/\s+/);
      if (values.indexOf(page) !== -1) {
        nodes[i].classList.add('is-active');
      }
    }
  })();

  /* ---------- Mobile drawer ---------- */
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
    burger.addEventListener('click', function () {
      if (menu.classList.contains('is-open')) { close(); } else { open(); }
    });
    backdrop.addEventListener('click', close);
    var links = menu.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', close);
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) close();
    });
  })();

  /* ---------- FAQ accordion ---------- */
  (function () {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var btn = item.querySelector('.faq-q');
        var panel = item.querySelector('.faq-a');
        if (!btn || !panel) return;
        btn.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          item.classList.toggle('is-open', !isOpen);
          panel.classList.toggle('is-open', !isOpen);
          btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        });
      })(items[i]);
    }
  })();

  /* ---------- Scroll reveal ---------- */
  (function () {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('is-in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  })();

  /* ---------- Footer year ---------- */
  (function () {
    var nodes = document.querySelectorAll('[data-year]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = String(new Date().getFullYear());
    }
  })();

  /* ---------- Consultation form ---------- */
  (function () {
    var form = document.querySelector('#consult-form');
    if (!form) return;

    var banner = form.querySelector('.form-banner');
    var submit = form.querySelector('button[type="submit"]');
    var submitLabel = submit ? submit.textContent : 'Send';
    var phone = form.querySelector('#phone');

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

    function field(el) { return el.closest('.form-field'); }

    function setError(el, message) {
      var wrap = field(el);
      if (!wrap) return;
      wrap.classList.add('has-error');
      var msg = wrap.querySelector('.field-error');
      if (msg) msg.textContent = message;
    }

    function clearError(el) {
      var wrap = field(el);
      if (wrap) wrap.classList.remove('has-error');
    }

    function digits(value) { return (value || '').replace(/\D/g, ''); }

    /* live phone formatting, capped at 10 digits */
    if (phone) {
      phone.addEventListener('input', function () {
        var d = digits(phone.value).slice(0, 10);
        var out = d;
        if (d.length > 6) {
          out = '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
        } else if (d.length > 3) {
          out = '(' + d.slice(0, 3) + ') ' + d.slice(3);
        } else if (d.length > 0) {
          out = '(' + d;
        }
        phone.value = out;
      });
    }

    /* clear an error as soon as the visitor edits the field */
    var inputs = form.querySelectorAll('input, select, textarea');
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', function () { clearError(this); });
      inputs[i].addEventListener('change', function () { clearError(this); });
    }

    function validate() {
      var first = form.querySelector('#first-name');
      var last = form.querySelector('#last-name');
      var email = form.querySelector('#email');
      var bad = [];

      if (!first.value.trim() || first.value.trim().length < 2) {
        setError(first, 'Please enter your first name.');
        bad.push(first);
      }
      if (!last.value.trim() || last.value.trim().length < 2) {
        setError(last, 'Please enter your last name.');
        bad.push(last);
      }
      if (digits(phone.value).length !== 10) {
        setError(phone, 'Please enter a 10 digit phone number.');
        bad.push(phone);
      }
      if (!EMAIL_RE.test(email.value.trim())) {
        setError(email, 'Please enter a valid email address.');
        bad.push(email);
      }

      if (bad.length) {
        bad[0].focus();
        bad[0].scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'center'
        });
        return false;
      }
      return true;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (banner) banner.classList.remove('is-on');
      if (!validate()) return;

      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Sending...';
      }

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('bad-response');
        window.location.href = new URL('thank-you.html', window.location.href).href;
      }).catch(function () {
        if (submit) {
          submit.disabled = false;
          submit.textContent = submitLabel;
        }
        if (banner) {
          banner.textContent = 'Something went wrong sending that. Please try again, or call us at 817-343-4723.';
          banner.classList.add('is-on');
        }
      });
    });
  })();
})();