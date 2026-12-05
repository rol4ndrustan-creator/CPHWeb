// Catalog: category tabs, category-specific filters, search, grid/list view.
// State lives in the URL (?category=tires&brand=maxam&industry=mining&q=ms4&view=list).
(function () {
  'use strict';
  var root = document.querySelector('[data-catalog]');
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll('.pc[data-f]'));
  cards.forEach(function (c) { c._f = JSON.parse(c.dataset.f); });
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-cat]'));
  var sets = Array.prototype.slice.call(root.querySelectorAll('[data-set]'));
  var q = root.querySelector('[data-q]');
  var countEl = root.querySelector('[data-count]');
  var empty = root.querySelector('[data-empty]');
  var grid = root.querySelector('[data-grid]');
  var activeEl = root.querySelector('[data-active]');
  var filters = root.querySelector('[data-filters]');
  var countTpl = countEl.textContent.replace(/\d+/, '{n}');
  var cat = '';

  function activeSet() { return root.querySelector('[data-set="' + (cat || 'all') + '"]'); }
  function selected() {
    var sel = {};
    activeSet().querySelectorAll('input:checked').forEach(function (i) { (sel[i.name] = sel[i.name] || []).push(i.value); });
    return sel;
  }
  function apply(push) {
    tabs.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.cat === cat)); });
    sets.forEach(function (s) { s.hidden = s.dataset.set !== (cat || 'all'); });
    var sel = selected(); var keys = Object.keys(sel);
    var terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var n = 0;
    cards.forEach(function (c) {
      var ok = (!cat || c.dataset.category === cat) &&
        keys.every(function (k) { var v = c._f[k] || []; return sel[k].some(function (x) { return v.indexOf(x) !== -1; }); }) &&
        terms.every(function (t) { return c.dataset.text.indexOf(t) !== -1; });
      c.hidden = !ok; if (ok) n++;
    });
    countEl.textContent = countTpl.replace('{n}', n);
    empty.hidden = n !== 0;
    var a = keys.reduce(function (s, k) { return s + sel[k].length; }, 0);
    activeEl.textContent = a ? '(' + a + ')' : '';
    if (push) {
      var p = new URLSearchParams();
      if (cat) p.set('category', cat);
      keys.forEach(function (k) { sel[k].forEach(function (v) { p.append(k, v); }); });
      if (q.value.trim()) p.set('q', q.value.trim());
      if (grid.classList.contains('list')) p.set('view', 'list');
      var s = p.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    }
  }

  // Initial state from the URL
  var params = new URLSearchParams(location.search);
  cat = params.get('category') || '';
  if (!tabs.some(function (b) { return b.dataset.cat === cat; })) cat = '';
  var set = activeSet();
  params.forEach(function (v, k) {
    var i = set.querySelector('input[name="' + k + '"][value="' + (window.CSS && CSS.escape ? CSS.escape(v) : v) + '"]');
    if (i) i.checked = true;
  });
  q.value = params.get('q') || '';
  if (params.get('view') === 'list') setView('list');

  tabs.forEach(function (b) { b.addEventListener('click', function () {
    cat = b.dataset.cat;
    root.querySelectorAll('[data-set] input:checked').forEach(function (i) { i.checked = false; });
    apply(true);
  }); });
  root.addEventListener('change', function (e) { if (e.target.matches('[data-set] input')) apply(true); });
  var tm; q.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { apply(true); }, 120); });
  root.querySelector('[data-clear]').addEventListener('click', function () {
    root.querySelectorAll('[data-set] input:checked').forEach(function (i) { i.checked = false; }); q.value = ''; apply(true);
  });

  function setView(v) {
    grid.classList.toggle('list', v === 'list');
    root.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === v)); });
  }
  root.querySelectorAll('[data-view]').forEach(function (b) { b.addEventListener('click', function () { setView(b.dataset.view); apply(true); }); });

  // Mobile filter drawer
  root.querySelectorAll('[data-filters-open]').forEach(function (b) { b.addEventListener('click', function () { filters.classList.add('open'); document.body.classList.add('nav-open'); filters.querySelector('input, button').focus(); }); });
  root.querySelectorAll('[data-filters-close]').forEach(function (b) { b.addEventListener('click', function () { filters.classList.remove('open'); document.body.classList.remove('nav-open'); root.querySelector('[data-filters-open]').focus(); }); });

  apply(false);
})();
