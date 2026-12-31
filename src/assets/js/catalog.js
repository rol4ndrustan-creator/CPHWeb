// Catalogue filters: search, checkbox facets, URL state (?q=&brand=a,b), live count,
// empty state and a slide-in drawer on small screens. Without JS every product is listed.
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
  var picks = $$('[data-filters] select[name]');
  var single = root.hasAttribute('data-single'); // products/: one category and one brand at a time
  var px = root.querySelector('[data-px]');

  // Long lists open with the first rows only; the button shows the rest. Search and filters always cover every product.
  var first = (grid.getAttribute('data-first') || '24,10').split(',');
  var FIRST = +first[window.matchMedia('(max-width: 699px)').matches ? 1 : 0];
  var all = !!(history.state && history.state.all);
  var more = document.createElement('button');
  more.type = 'button'; more.className = 'btn btn-line pg-more'; more.hidden = true; more.setAttribute('data-show-all', '');
  if (grid.getAttribute('data-all')) grid.parentNode.insertBefore(more, grid.nextSibling);
  more.addEventListener('click', function () {
    var next = cards.filter(function (c) { return c.classList.contains('late'); })[0];
    all = true; history.replaceState({ all: 1 }, '', location.href); apply(false);
    var a = next && next.querySelector('a'); if (a) a.focus({ preventScroll: true });
  });

  function selected() {
    var sel = {};
    boxes.forEach(function (i) { if (i.checked) (sel[i.name] = sel[i.name] || []).push(i.value); });
    picks.forEach(function (i) { if (i.value) sel[i.name] = [i.value]; });
    return sel;
  }
  function apply(push) {
    var sel = selected(); var keys = Object.keys(sel);
    var terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var n = 0;
    cards.forEach(function (c) {
      var ok = keys.every(function (k) { var have = c._f[k] || []; return sel[k].some(function (v) { return have.indexOf(v) > -1; }); })
        && terms.every(function (w) { return c._t.indexOf(w) > -1; });
      c.hidden = !ok; if (ok) n++;
      c.classList.toggle('late', ok && !all && !!grid.getAttribute('data-all') && n > FIRST);
    });
    countEl.textContent = (keys.length || terms.length) ? tpl.replace('{n}', n) : '';
    more.hidden = all || n <= FIRST; more.textContent = (grid.getAttribute('data-all') || '').replace('{n}', n);
    empty.hidden = n > 0; grid.hidden = n === 0;
    var nSel = keys.reduce(function (a, k) { return a + sel[k].length; }, 0);
    $$('[data-all-btn]').forEach(function (b) { b.setAttribute('aria-pressed', nSel ? 'false' : 'true'); });
    if (px) pxSync();
    if (active) active.textContent = nSel ? '(' + nSel + ')' : '';
    if (push !== false) {
      var p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      keys.forEach(function (k) { p.set(k, sel[k].join(',')); });
      var s = p.toString();
      history.replaceState(history.state, '', location.pathname + (s ? '?' + s : ''));
      document.querySelectorAll('[data-lang-link]').forEach(function (a) { a.href = a.href.split('?')[0] + (s ? '?' + s : ''); });
    }
  }
  // Restore from the URL.
  var params = new URLSearchParams(location.search);
  if (params.get('q')) q.value = params.get('q');
  boxes.forEach(function (i) { var v = params.get(i.name); if (v && v.split(',').indexOf(i.value) > -1) i.checked = true; });
  picks.forEach(function (i) { var v = params.get(i.name); if (v && i.querySelector('option[value="' + CSS.escape(v) + '"]')) i.value = v; });

  var timer;
  q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(apply, 120); });
  boxes.forEach(function (i) { i.addEventListener('change', function () {
    if (single && i.checked) {
      boxes.forEach(function (x) { if (x !== i && x.name === i.name) x.checked = false; });
      // A brand outside the chosen category (or the other way round) replaces the older choice instead of showing nothing.
      var sel = selected(); var hit = cards.some(function (c) { return Object.keys(sel).every(function (k) { return sel[k].some(function (v) { return (c._f[k] || []).indexOf(v) > -1; }); }); });
      if (!hit) { boxes.forEach(function (x) { if (x !== i) x.checked = false; }); picks.forEach(function (x) { x.value = ''; }); }
    }
    apply();
  }); });
  picks.forEach(function (i) { i.addEventListener('change', apply); });
  $$('[data-clear]').forEach(function (b) { b.addEventListener('click', function () { boxes.forEach(function (i) { i.checked = false; }); picks.forEach(function (i) { i.value = ''; }); q.value = ''; apply(); }); });

  function setDrawer(v) {
    drawer.classList.toggle('open', v);
    opener.setAttribute('aria-expanded', v ? 'true' : 'false');
    document.body.style.overflow = v ? 'hidden' : '';
    if (window.cphLenis) { if (v) window.cphLenis.stop(); else window.cphLenis.start(); }
    if (v) { var f = drawer.querySelector('input,button'); if (f) f.focus(); } else opener.focus();
  }
  if (opener) opener.addEventListener('click', function () { setDrawer(true); });
  var fb = root.querySelector('[data-px-f]'); // phones: the filter lists open under their button
  if (fb) { fb.addEventListener('click', function () { var on = fb.getAttribute('aria-expanded') !== 'true'; fb.setAttribute('aria-expanded', on); }); if (picks.some(function (i) { return i.value; })) fb.setAttribute('aria-expanded', 'true'); }
  $$('[data-filters-close]').forEach(function (b) { b.addEventListener('click', function () { setDrawer(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false); });

  // products/: a click shows the product beside the grid; on narrow screens the panel opens under its row.
  var side = px && root.querySelector('[data-px-d]'), home = side && side.parentNode, narrow = window.matchMedia('(max-width: 1023px)'), cur = null;
  function shown(c) { return !c.hidden && !c.classList.contains('late'); }
  function pxShow(c) {
    cur = c; cards.forEach(function (x) { x.classList.toggle('on', x === c); }); side.hidden = !c;
    if (!c) return;
    var a = c.querySelector('.pc-title a'), pic = document.createElement('div'), act = document.createElement('p'), h2 = document.createElement('h2');
    side.textContent = ''; pic.className = 'px-pic'; pic.appendChild(c.querySelector('.pc-media').firstElementChild.cloneNode(true)); h2.textContent = a.textContent;
    act.className = 'px-act'; var w = c.querySelector('[data-wa]').cloneNode(true); w.className = 'btn btn-wa'; w.removeAttribute('aria-label'); var sp = document.createElement('span'); sp.textContent = px.getAttribute('data-wa'); w.appendChild(sp);
    var m = document.createElement('a'); m.className = 'btn btn-line'; m.href = a.href; m.textContent = px.getAttribute('data-more'); act.appendChild(w); act.appendChild(m);
    side.appendChild(pic); [c.querySelector('.pc-brand'), h2, c.querySelector('.pc-app'), c.querySelector('.pc-more')].forEach(function (x) { if (x) side.appendChild(x === h2 ? x : x.cloneNode(true)); });
    side.appendChild(act); side.classList.remove('in'); void side.offsetWidth; side.classList.add('in'); pxPlace();
  }
  function pxPlace() {
    if (!narrow.matches || !cur) { if (side.parentNode !== home) home.appendChild(side); return; }
    side.remove(); var row = cards.filter(function (x) { return shown(x) && x.offsetTop === cur.offsetTop; }); row[row.length - 1].after(side);
  }
  function pxSync() {
    if (narrow.matches) { if (cur && !shown(cur)) pxShow(null); else if (cur) pxPlace(); return; }
    if (!cur || !shown(cur)) pxShow(cards.filter(shown)[0] || null);
  }
  if (px) {
    grid.addEventListener('click', function (e) {
      var c = e.target.closest('.pc'); if (!c || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); pxShow(narrow.matches && cur === c ? null : c);
      if (narrow.matches && cur && side.getBoundingClientRect().bottom > window.innerHeight) side.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    narrow.addEventListener('change', function () { pxPlace(); pxSync(); });
    window.addEventListener('resize', function () { if (narrow.matches && cur) pxPlace(); });
  }

  apply(false);
})();
