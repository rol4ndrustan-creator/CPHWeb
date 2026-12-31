// Catalogue filters: search, checkbox facets, URL state (?q=&brand=a,b), live count,
// empty state, a slide-in drawer on small screens and paging (first PAGE matches, then
// "show more"). Without JS every product is listed.
(function () {
  'use strict';
  var root = document.querySelector('[data-catalog]');
  if (!root) return;
  var $$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var cards = $$('.pc[data-f]');
  cards.forEach(function (c) { c._f = JSON.parse(c.getAttribute('data-f')); c._t = c.getAttribute('data-text') || ''; });
  var q = root.querySelector('[data-q]');
  var countEl = root.querySelector('[data-cat-count]');
  var tpl = countEl.getAttribute('data-tpl');
  var empty = root.querySelector('[data-empty]');
  var grid = root.querySelector('[data-grid]');
  var active = root.querySelector('[data-active]');
  var drawer = root.querySelector('[data-filters]');
  var opener = root.querySelector('[data-filters-open]');
  var boxes = $$('[data-filters] input[type=checkbox]');
  // Paging: long grids show PAGE cards, then a button adds PAGE more. Filters and search reset it.
  var cols = (getComputedStyle(grid).gridTemplateColumns || '').split(' ').filter(Boolean).length || 4;
  var PAGE = Math.max(12, Math.min(24, cols * 3)), limit = PAGE;
  var LBL = { id: 'Tampilkan {n} lagi', en: 'Show {n} more', zh: '再显示 {n} 个' }[(document.documentElement.lang || 'id').slice(0, 2)] || 'Show {n} more';
  var more = null;
  if (cards.length > Math.max(24, PAGE + 8)) {
    more = document.createElement('p'); more.className = 'pg-more';
    more.innerHTML = '<button type="button" class="btn btn-line"><span></span></button>';
    grid.parentNode.insertBefore(more, grid.nextSibling);
    more.querySelector('button').addEventListener('click', function () {
      var first = cards.filter(function (c) { return c._ok && c.hidden; })[0];
      limit += PAGE; apply(false, true);
      if (first) { var a = first.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
    });
  }

  function selected() {
    var sel = {};
    boxes.forEach(function (i) { if (i.checked) (sel[i.name] = sel[i.name] || []).push(i.value); });
    return sel;
  }
  function apply(push, keep) {
    if (!keep) limit = PAGE;
    var sel = selected(); var keys = Object.keys(sel);
    var terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var n = 0;
    cards.forEach(function (c) {
      var ok = keys.every(function (k) { var have = c._f[k] || []; return sel[k].some(function (v) { return have.indexOf(v) > -1; }); })
        && terms.every(function (w) { return c._t.indexOf(w) > -1; });
      c._ok = ok; if (ok) n++;
      c.hidden = !ok || (more && n > limit);
    });
    if (more) { var left = n - Math.min(n, limit); more.hidden = left <= 0; more.querySelector('span').textContent = LBL.replace('{n}', Math.min(left, PAGE)); }
    countEl.textContent = (keys.length || terms.length) ? tpl.replace('{n}', n) : '';
    empty.hidden = n > 0; grid.hidden = n === 0;
    var nSel = keys.reduce(function (a, k) { return a + sel[k].length; }, 0);
    if (active) active.textContent = nSel ? '(' + nSel + ')' : '';
    if (push !== false) {
      var p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      keys.forEach(function (k) { p.set(k, sel[k].join(',')); });
      var s = p.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
      document.querySelectorAll('[data-lang-link]').forEach(function (a) { a.href = a.href.split('?')[0] + (s ? '?' + s : ''); });
    }
  }
  // Restore from the URL.
  var params = new URLSearchParams(location.search);
  if (params.get('q')) q.value = params.get('q');
  boxes.forEach(function (i) { var v = params.get(i.name); if (v && v.split(',').indexOf(i.value) > -1) i.checked = true; });

  var timer;
  q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(apply, 120); });
  boxes.forEach(function (i) { i.addEventListener('change', apply); });
  $$('[data-clear]').forEach(function (b) { b.addEventListener('click', function () { boxes.forEach(function (i) { i.checked = false; }); q.value = ''; apply(); }); });

  function setDrawer(v) {
    drawer.classList.toggle('open', v);
    opener.setAttribute('aria-expanded', v ? 'true' : 'false');
    document.body.style.overflow = v ? 'hidden' : '';
    if (window.cphLenis) { if (v) window.cphLenis.stop(); else window.cphLenis.start(); }
    if (v) { var f = drawer.querySelector('input,button'); if (f) f.focus(); } else opener.focus();
  }
  opener.addEventListener('click', function () { setDrawer(true); });
  $$('[data-filters-close]').forEach(function (b) { b.addEventListener('click', function () { setDrawer(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false); });

  apply(false);
})();
