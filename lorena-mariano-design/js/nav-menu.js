/* Menu em tela cheia (overlay) — compartilhado por index.html, cases.html
   e sobre.html. Substitui o bloco que antes vivia solto no <script> de
   cada página (mesmo JS, duplicado 3x) — agora é um arquivo só, igual já
   acontece com rolling-text.js. Além de abrir/fechar, agora também troca
   a foto da área de 65% conforme o link em foco/hover, monta a entrada
   escalonada dos links e tranca o foco (Tab) dentro do overlay enquanto
   ele está aberto. */
(function () {
  var burger = document.getElementById('burger');
  var burgerClose = document.getElementById('burgerClose');
  var navLinks = document.getElementById('navLinks');
  if (!burger || !navLinks) return;

  var navLinkEls = Array.prototype.slice.call(
    navLinks.querySelectorAll('.nav-links-list a[data-nav-key]')
  );
  var mediaEls = Array.prototype.slice.call(
    navLinks.querySelectorAll('.nav-links-media-img')
  );
  var listEl = navLinks.querySelector('.nav-links-list');
  var defaultKey = navLinkEls.length ? navLinkEls[0].getAttribute('data-nav-key') : null;
  var lastFocused = null;

  var setActiveMedia = function (key) {
    mediaEls.forEach(function (m) {
      m.classList.toggle('is-active', m.getAttribute('data-key') === key);
    });
  };

  var highlight = function (key, activeEl) {
    setActiveMedia(key);
    navLinkEls.forEach(function (o) {
      o.classList.toggle('is-dim', o !== activeEl);
    });
  };

  var resetHighlight = function () {
    navLinkEls.forEach(function (o) { o.classList.remove('is-dim'); });
    setActiveMedia(defaultKey);
  };

  navLinkEls.forEach(function (a) {
    var key = a.getAttribute('data-nav-key');
    a.addEventListener('mouseenter', function () { highlight(key, a); });
    a.addEventListener('focus', function () { highlight(key, a); });
  });
  if (listEl) {
    listEl.addEventListener('mouseleave', resetHighlight);
    listEl.addEventListener('focusout', function (e) {
      if (!listEl.contains(e.relatedTarget)) resetHighlight();
    });
  }

  var setMenu = function (open) {
    navLinks.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    if (open) {
      resetHighlight();
      navLinkEls.forEach(function (a, i) {
        a.style.transitionDelay = (0.15 + i * 0.05) + 's';
      });
      lastFocused = document.activeElement;
      document.body.style.overflow = 'hidden';
      window.setTimeout(function () {
        if (burgerClose) burgerClose.focus();
      }, 50);
    } else {
      navLinkEls.forEach(function (a) { a.style.transitionDelay = ''; });
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }
  };

  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  if (burgerClose) {
    burgerClose.addEventListener('click', function () { setMenu(false); });
  }
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (!navLinks.classList.contains('open')) return;
    if (e.key === 'Escape') {
      setMenu(false);
      return;
    }
    if (e.key === 'Tab') {
      var focusables = navLinks.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
