// Product finder: client-side filtering over server-rendered rows.
// Filters are OR within a facet and AND across facets. State syncs to the URL
// (?category=tires&brand=maxam&q=ms4) so filtered views can be shared and bookmarked.
(function () {
  'use strict';
  var root = document.querySelector('[data-finder]');
  if (!root) return;
  var rows = Array.prototype.slice.call(root.querySelectorAll('.finder-row'));
  var q = root.querySelector('[data-q]');
  var countEl = root.querySelector('[data-count]');
  var empty = root.querySelector('[data-empty]');
  var activeEl = root.querySelector('[data-active-count]');
  var facets = ['category', 'brand', 'type', 'industry', 'tag'];
  var attr = { category: 'category', brand: 'brand', type: 'type', industry: 'industries', tag: 'tags' };

  function selected(name) {
    return Array.prototype.map.call(root.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }

  function apply(push) {
    var sel = {}; var active = 0;
    facets.forEach(function (f) { sel[f] = selected(f); active += sel[f].length; });
    var terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    rows.forEach(function (r) {
      var ok = facets.every(function (f) {
        if (!sel[f].length) return true;
        var vals = (r.dataset[attr[f]] || '').split('|');
        return sel[f].some(function (v) { return vals.indexOf(v) !== -1; });
      }) && terms.every(function (t) { return r.dataset.text.indexOf(t) !== -1; });
      r.hidden = !ok;
      if (ok) shown++;
    });
    countEl.textContent = shown + (shown === 1 ? ' product' : ' products');
    empty.hidden = shown !== 0;
    activeEl.textContent = active ? '(' + active + ')' : '';
    if (push) {
      var p = new URLSearchParams();
      facets.forEach(function (f) { sel[f].forEach(function (v) { p.append(f, v); }); });
      if (q.value.trim()) p.set('q', q.value.trim());
      var s = p.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    }
  }

  // Initial state from URL
  var params = new URLSearchParams(location.search);
  facets.forEach(function (f) {
    params.getAll(f).forEach(function (v) {
      var i = root.querySelector('input[name="' + f + '"][value="' + CSS.escape(v) + '"]');
      if (i) i.checked = true;
    });
  });
  if (params.get('q')) q.value = params.get('q');
  if (window.matchMedia('(max-width: 860px)').matches) {
    var det = root.querySelector('[data-rail]');
    if (det) det.open = false;
  }

  root.addEventListener('change', function (e) { if (e.target.matches('input[type="checkbox"]')) apply(true); });
  var t; q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { apply(true); }, 120); });
  root.querySelector('[data-clear]').addEventListener('click', function () {
    root.querySelectorAll('input[type="checkbox"]:checked').forEach(function (i) { i.checked = false; });
    q.value = '';
    apply(true);
  });
  apply(false);
})();
