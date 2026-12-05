// Product finder: category buttons, brand and industry selects, search.
// State lives in the URL (?category=tires&brand=maxam&industry=mining&q=ms4) so a view can be shared.
// A #model hash opens that row.
(function () {
  'use strict';
  var ctl = document.querySelector('[data-finder-controls]');
  if (!ctl) return;
  var items = Array.prototype.slice.call(document.querySelectorAll('.pf-item'));
  var cats = Array.prototype.slice.call(ctl.querySelectorAll('[data-cat]'));
  var q = ctl.querySelector('[data-q]');
  var brand = ctl.querySelector('[data-brand-select]');
  var ind = ctl.querySelector('[data-ind-select]');
  var countEl = document.querySelector('[data-count]');
  var empty = document.querySelector('[data-empty]');
  var cat = '';

  function apply(push) {
    var terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var n = 0;
    items.forEach(function (it) {
      var d = it.dataset;
      var ok = (!cat || d.category === cat) && (!brand.value || d.brand === brand.value) &&
        (!ind.value || d.industries.split('|').indexOf(ind.value) !== -1) &&
        terms.every(function (t) { return d.text.indexOf(t) !== -1; });
      it.hidden = !ok; if (ok) n++;
    });
    cats.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === cat)); });
    countEl.textContent = n + (n === 1 ? ' model' : ' models');
    empty.hidden = n !== 0;
    if (push) {
      var p = new URLSearchParams();
      if (cat) p.set('category', cat);
      if (brand.value) p.set('brand', brand.value);
      if (ind.value) p.set('industry', ind.value);
      if (q.value.trim()) p.set('q', q.value.trim());
      var s = p.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    }
  }

  var params = new URLSearchParams(location.search);
  cat = params.get('category') || '';
  if (!cats.some(function (b) { return b.dataset.cat === cat; })) cat = '';
  brand.value = params.get('brand') || '';
  ind.value = params.get('industry') || '';
  q.value = params.get('q') || '';

  cats.forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.cat; apply(true); }); });
  brand.addEventListener('change', function () { apply(true); });
  ind.addEventListener('change', function () { apply(true); });
  var t; q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { apply(true); }, 120); });
  apply(false);

  function openHash() {
    var id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
    var el = document.getElementById(id);
    if (el && el.classList.contains('pf-item')) { el.hidden = false; el.querySelector('details').open = true; el.scrollIntoView({ block: 'center' }); }
  }
  window.addEventListener('hashchange', openHash);
  openHash();
})();
