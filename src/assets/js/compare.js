// Side-by-side comparison of 2 to 4 products from one category.
// Differences are marked with neutral statuses; no product is ranked. Missing values read
// "Requires verification" because absence of data is not a difference.
(function () {
  'use strict';
  var root = document.querySelector('[data-compare-page]');
  if (!root) return;
  var out = root.querySelector('[data-cmp-out]');
  var msg = root.querySelector('[data-cmp-msg]');
  var add = root.querySelector('[data-cmp-add]');
  var onlyDiff = root.querySelector('[data-only-diff]');
  var actions = root.querySelector('[data-cmp-actions]');
  var waBtn = root.querySelector('[data-cmp-wa]');
  var CMP = window.CPHCompare;

  window.CPHData.then(function (D) {
    var T = D.t; var byId = {}; D.products.forEach(function (p) { byId[p.id] = p; });
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

    // Selection: ?ids= wins over the stored list, then is stored.
    var p = new URLSearchParams(location.search).get('ids');
    if (p) {
      var ids = p.split(',').filter(function (i) { return byId[i]; });
      CMP.write(ids.map(function (i) { return { id: i, cat: byId[i].category }; }));
    }

    function fillPicker(sel) {
      var cat = sel.length ? byId[sel[0]].category : null;
      add.innerHTML = '<option value="">' + esc(T['adv.select']) + '</option>' + Object.keys(D.categories).map(function (c) {
        if (cat && c !== cat) return '';
        return '<optgroup label="' + esc(D.categories[c]) + '">' + D.products.filter(function (x) { return x.category === c && sel.indexOf(x.id) === -1; })
          .map(function (x) { return '<option value="' + x.id + '">' + esc(x.brand + ' ' + x.model) + '</option>'; }).join('') + '</optgroup>';
      }).join('');
      add.disabled = sel.length >= 4;
    }

    function rows(items) {
      var cat = items[0].category;
      var R = [];
      R.push({ label: T['spec.application'], vals: items.map(function (x) { return x.label; }), info: true });
      R.push({ label: T['f.brand'], vals: items.map(function (x) { return x.brand; }), info: true });
      R.push({ label: T['spec.series'] && cat === 'batteries' ? T['spec.series'] : (T['f.type'] || ''), vals: items.map(function (x) { return x.group; }), info: true });
      var keys = [];
      items.forEach(function (x) { x.specs.forEach(function (s) { if (keys.indexOf(s.key) === -1) keys.push(s.key); }); });
      keys.forEach(function (k) {
        R.push({ label: (items.map(function (x) { var s = x.specs.find(function (y) { return y.key === k; }); return s && s.label; }).filter(Boolean)[0]) || k,
          vals: items.map(function (x) { var s = x.specs.find(function (y) { return y.key === k; }); return s ? s.value : null; }) });
      });
      R.push({ label: T['pd.industries'], vals: items.map(function (x) { return x.industries.map(function (i) { return D.industries[i]; }).join(', ') || null; }), info: true });
      R.push({ label: T['pd.uses'], vals: items.map(function (x) { return x.applications.length ? x.applications.join('; ') : null; }), long: true });
      R.push({ label: T['spec.tds'], vals: items.map(function (x) { return x.tds ? '<a href="' + esc(x.tds.url) + '" target="_blank" rel="noopener">' + esc(x.tds.title) + '</a>' : null; }), html: true });
      if (cat === 'tires') R.push({ label: T['spec.sizes'], vals: items.map(function () { return null; }) });
      return R;
    }

    function render() {
      var sel = CMP.read().map(function (x) { return x.id; }).filter(function (i) { return byId[i]; });
      fillPicker(sel);
      var items = sel.map(function (i) { return byId[i]; });
      msg.textContent = '';
      if (items.length < 2) { out.innerHTML = items.length ? head(items) : ''; msg.textContent = T['cmp.empty']; actions.hidden = true; return; }
      var cats = items.map(function (x) { return x.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; });
      if (cats.length > 1) { msg.textContent = T['cmp.mixed']; out.innerHTML = ''; actions.hidden = true; return; }
      var R = rows(items);
      var html = '<table class="cmp-table"><thead>' + head(items, true) + '</thead><tbody>';
      R.forEach(function (r) {
        var known = r.vals.filter(function (v) { return v; });
        var allSame = known.length === r.vals.length && known.every(function (v) { return v === known[0]; });
        var diff = !allSame;
        if (onlyDiff.checked && !diff) return;
        html += '<tr class="' + (diff && !r.info ? 'diff' : '') + '"><th scope="row">' + esc(r.label) + '</th>' + r.vals.map(function (v) {
          var st = !v ? '<span class="badge badge-insufficient st">' + esc(T['cmp.verify']) + '</span>'
            : (diff && !r.info && known.length > 1 ? '<span class="badge badge-potential st">' + esc(T['cmp.diff']) + '</span>' : '');
          return '<td>' + (v ? (r.html ? v : esc(v)) : '') + st + '</td>';
        }).join('') + '</tr>';
      });
      out.innerHTML = html + '</tbody></table>';
      actions.hidden = false;
      waBtn.href = window.CPHwa(D.wa, [T['msg.hello'], T['msg.compare']].concat(items.map(function (x) { return '- ' + x.brand + ' ' + x.model + ' (' + window.CPHpub(x.url) + ')'; })).concat(['', T['msg.page'] + ': ' + window.CPHpub(), '', T['msg.qty'], T['msg.site'], T['msg.company']]));
    }
    function head(items, row) {
      var cells = items.map(function (x) {
        var vis = x.image ? '<figure class="pv pv-photo"><img src="' + esc(x.image) + '" alt=""></figure>'
          : '<div class="pv pv-plate pv-' + x.category + '" aria-hidden="true"><span class="pv-model">' + esc(x.model) + '</span></div>';
        return '<th scope="col" class="cmp-head">' + vis + '<a href="' + esc(x.path) + '"><strong>' + esc(x.model) + '</strong></a><span class="muted">' + esc(x.brand) + '</span><br><button type="button" class="link" data-rm="' + x.id + '">' + esc(T['cmp.remove']) + '</button></th>';
      }).join('');
      return row ? '<tr><th scope="col"></th>' + cells + '</tr>' : '<table class="cmp-table"><thead><tr><th></th>' + cells + '</tr></thead></table>';
    }

    add.addEventListener('change', function () { if (add.value) { CMP.toggle(add.value, byId[add.value].category); render(); } });
    onlyDiff.addEventListener('change', render);
    out.addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (b) { var id = b.dataset.rm; CMP.toggle(id, byId[id].category); render(); } });
    render();
  });
})();
