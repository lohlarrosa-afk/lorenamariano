(function () {
  var coarse = window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(hover: none)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (coarse || reduce) return;

  var cursor = document.createElement('div');
  cursor.className = 'cc';
  cursor.setAttribute('aria-hidden', 'true');
  var label = document.createElement('span');
  label.className = 'cc-label';
  cursor.appendChild(label);
  document.body.appendChild(cursor);
  document.documentElement.classList.add('has-custom-cursor');

  var tx = window.innerWidth / 2;
  var ty = window.innerHeight / 2;
  var cx = tx;
  var cy = ty;
  var EASE = 0.18;

  var render = function () {
    cx += (tx - cx) * EASE;
    cy += (ty - cy) * EASE;
    cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
    window.requestAnimationFrame(render);
  };
  window.requestAnimationFrame(render);

  document.addEventListener('mousemove', function (e) {
    tx = e.clientX;
    ty = e.clientY;
  });

  var setState = function (state, text) {
    cursor.classList.remove('is-link', 'is-project', 'is-drag', 'is-text');
    if (state) cursor.classList.add(state);
    label.textContent = text || '';
  };

  document.addEventListener('mouseover', function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest('.case-trigger, [data-cursor="view"]')) { setState('is-project', 'VER ↗'); return; }
    if (t.closest('[data-cursor="drag"]')) { setState('is-drag', 'ARRASTE'); return; }
    if (t.closest('input, textarea, select')) { setState('is-text'); return; }
    if (t.closest('a, button, [role="button"], label')) { setState('is-link'); return; }
    setState(null);
  });

  document.documentElement.addEventListener('mouseleave', function () {
    cursor.classList.add('is-hidden');
  });
  document.documentElement.addEventListener('mouseenter', function () {
    cursor.classList.remove('is-hidden');
  });
  window.addEventListener('blur', function () {
    cursor.classList.add('is-hidden');
  });
  window.addEventListener('focus', function () {
    cursor.classList.remove('is-hidden');
  });
})();
