// Product advisor: by industry, by equipment, by specification.
// Results come from data (equipment requirements + compatibility mappings), never from page code,
// and are grouped as verified / potential / insufficient. Nothing is called "verified" unless the
// mapping says so, and a mapping can only say so when the equipment requirement is OEM-verified.
(function () {
  'use strict';
  var root = document.querySelector('[data-advisor]');
  if (!root) return;
  var form = root.querySelector('[data-adv-form]');
  var out = root.querySelector('[data-adv-results]');
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-tab]'));
  var tab = 'industry';

  window.CPHData.then(function (D) {
    var T = D.t; var byId = {}; D.products.forEach(function (p) { byId[p.id] = p; });
    var esc = function (s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var F = form.elements;

    function setTab(t) {
      tab = t;
      tabs.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === t)); });
      root.querySelectorAll('[data-pane]').forEach(function (p) { p.hidden = p.dataset.pane !== t; });
      out.innerHTML = '';
    }
    tabs.forEach(function (b) { b.addEventListener('click', function () { setTab(b.dataset.tab); }); });
    tabs.forEach(function (b, i) { b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); setTab(n.dataset.tab);
    }); });

    // ---- cascading equipment selects ----
    function opts(list, first) { return '<option value="">' + esc(first || T['adv.select']) + '</option>' + list.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join(''); }
    function fillMfr() {
      var c = F.cat.value;
      var ms = D.equipment.filter(function (e) { return e.category === c; }).map(function (e) { return e.manufacturer; }).filter(function (m, i, a) { return a.indexOf(m) === i; });
      F.mfr.innerHTML = opts(ms.map(function (m) { return [m, D.manufacturers[m]]; }).concat([['other', T['adv.other']]]));
      F.mfr.disabled = !c; fillModel();
    }
    function fillModel() {
      var c = F.cat.value; var m = F.mfr.value;
      var list = D.equipment.filter(function (e) { return e.category === c && e.manufacturer === m; });
      F.model.innerHTML = opts(list.map(function (e) { return [e.id, e.model + (e.generation ? ' (' + e.generation + ')' : '')]; }).concat([['other', T['adv.other']]]));
      F.model.disabled = !m;
      if (m === 'other') { F.model.value = 'other'; }
      root.querySelector('[data-free]').hidden = !(m === 'other' || F.model.value === 'other');
    }
    F.cat.addEventListener('change', fillMfr);
    F.mfr.addEventListener('change', fillModel);
    F.model.addEventListener('change', function () { root.querySelector('[data-free]').hidden = F.model.value !== 'other'; });
    F.scat.addEventListener('change', function () { root.querySelectorAll('[data-sf]').forEach(function (el) { el.hidden = el.dataset.sf !== F.scat.value; }); });

    // ---- rendering ----
    function visual(p) {
      return p.image ? '<figure class="pv pv-photo"><img src="' + esc(p.image) + '" alt=""></figure>' : '<div class="pv pv-plate pv-' + p.category + '" aria-hidden="true"><span class="pv-model">' + esc(p.model) + '</span></div>';
    }
    function item(p, why, ctxLines) {
      var wa = window.CPHwa(D.wa, [T['msg.hello'], T['msg.product'], '- ' + (p.model.indexOf(p.brand) === 0 ? p.model : p.brand + ' ' + p.model), '- ' + p.url].concat(ctxLines || []).concat(['', T['msg.qty'], T['msg.site']]));
      return '<li class="res-item">' + visual(p) + '<div><h4><a href="' + esc(p.path) + '">' + esc(p.model.indexOf(p.brand) === 0 ? p.model : p.brand + ' ' + p.model) + '</a></h4><p>' + esc(p.label) + '</p>' +
        (why ? '<p class="res-why"><strong>' + esc(T['adv.why']) + ':</strong> ' + esc(why) + '</p>' : '') + '</div>' +
        '<a class="btn btn-wa btn-sm" href="' + esc(wa) + '" target="_blank" rel="noopener" data-wa>' + esc(T['wa.quote']) + '</a></li>';
    }
    function group(status, items) {
      if (!items.length) return '';
      return '<section class="res-group"><h3><span class="badge badge-' + status + '">' + esc(T['adv.' + status]) + '</span><small class="muted">' + esc(T['adv.count'].replace('{n}', items.length)) + '</small></h3><ul>' + items.join('') + '</ul></section>';
    }
    function noMatch(lines) {
      var wa = window.CPHwa(D.wa, [T['msg.hello'], T['msg.equipment']].concat(lines).concat(['', T['msg.page'] + ': ' + window.CPHpub(), T['msg.site'], T['msg.company']]));
      return '<div class="no-match"><span class="badge badge-insufficient">' + esc(T['adv.insufficient']) + '</span><p><strong>' + esc(T['adv.none']) + '</strong></p><p>' + esc(T['adv.noneHelp']) + '</p><a class="btn btn-wa" href="' + esc(wa) + '" target="_blank" rel="noopener" data-wa>' + esc(T['wa.technical']) + '</a></div>';
    }
    function selText(sel) { return sel.value ? sel.options[sel.selectedIndex].text : ''; }

    function runIndustry() {
      var ind = F.industry.value; var need = F.need1.value;
      if (!ind) { F.industry.focus(); return; }
      var list = D.products.filter(function (p) { return p.industries.indexOf(ind) !== -1 && (!need || p.category === need); });
      var ctxL = [T['msg.industry'] + ': ' + D.industries[ind]];
      out.innerHTML = list.length ? group('potential', list.map(function (p) { return item(p, T['adv.whyIndustry'].replace('{ind}', D.industries[ind].toLowerCase()), ctxL); })) + noMatch(ctxL).replace('no-match', 'no-match small-help') : noMatch(ctxL);
    }

    function runEquipment() {
      var model = F.model.value; var need = F.need.value;
      var lines = ['- ' + (selText(F.cat) || '') + ': ' + (F.mfr.value === 'other' ? '' : selText(F.mfr)) + ' ' + (model && model !== 'other' ? selText(F.model) : F.free.value)];
      if (F.year.value) lines.push('- ' + T['adv.year'] + ': ' + F.year.value);
      if (F.config.value) lines.push('- ' + T['adv.config'] + ': ' + F.config.value);
      if (F.cond.value) lines.push('- ' + T['adv.conditions'] + ': ' + selText(F.cond));
      if (need) lines.push('- ' + T['adv.need'] + ': ' + selText(F.need));
      if (!F.cat.value) { F.cat.focus(); return; }
      var eq = D.equipment.find(function (e) { return e.id === model; });
      if (!eq) { out.innerHTML = noMatch(lines); return; }
      var req = Object.keys(eq.requirements).filter(function (k) { return !need || k === need; });
      var html = '<div class="req-box"><h3>' + esc(T['adv.requirement']) + ': ' + esc(D.manufacturers[eq.manufacturer] + ' ' + eq.model) + '</h3><ul>' +
        (req.length ? req.map(function (k) { var r = eq.requirements[k]; return '<li><strong>' + esc(T['adv.req.' + k] || k) + ':</strong> ' + esc(r.value || '—') + ' <span class="badge badge-' + (r.status === 'verified-oem' ? 'verified' : r.status === 'secondary' ? 'potential' : 'insufficient') + '">' + esc(T['adv.st.' + r.status]) + '</span>' +
          (r.sources.length ? '<br>' + r.sources.map(function (s) { return s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>' : esc(s.title); }).join('<br>') : '') + '</li>'; }).join('') : '<li>' + esc(T['adv.st.missing']) + '</li>') + '</ul></div>';
      var maps = D.mappings.filter(function (m) { return m.equipment === eq.id && (!need || m.requirement === need); });
      var groups = { verified: [], potential: [], insufficient: [] };
      var reqLines = lines.concat(req.map(function (k) { return '- ' + (T['adv.req.' + k] || k) + ': ' + (eq.requirements[k].value || '?'); }));
      maps.forEach(function (m) { if (m.product && byId[m.product]) groups[m.status].push(item(byId[m.product], D.reasons[m.reason], reqLines)); });
      var anyInsufficient = maps.some(function (m) { return m.status === 'insufficient'; });
      html += group('verified', groups.verified) + group('potential', groups.potential);
      if (!groups.verified.length) html += noMatch(reqLines.concat(anyInsufficient ? ['- ' + maps.filter(function (m) { return m.status === 'insufficient'; }).map(function (m) { return D.reasons[m.reason]; }).join(' ')] : []));
      out.innerHTML = html;
    }

    function runSpec() {
      var c = F.scat.value; var list = D.products.filter(function (p) { return p.category === c; }); var why = T['adv.specNote']; var lines = [];
      if (c === 'tires') {
        if (F.terrain.value) list = list.filter(function (p) { return p.facets.terrain === F.terrain.value; });
        if (F.size.value) lines.push('- ' + T['adv.tireSize'] + ': ' + F.size.value);
        if (F.terrain.value) lines.push('- ' + T['f.terrain'] + ': ' + selText(F.terrain));
      }
      if (c === 'lubricants') {
        if (F.ltype.value) list = list.filter(function (p) { return p.facets.type === F.ltype.value; });
        var v = F.visc.value.trim().toUpperCase().replace(/\s+/g, '');
        if (v) {
          var withV = list.filter(function (p) { var s = p.specs.find(function (x) { return x.key === 'viscosity'; }); return s && s.value.toUpperCase().replace(/\s+/g, '').indexOf(v.replace(/^SAE/, '')) !== -1; });
          lines.push('- ' + T['adv.visc'] + ': ' + F.visc.value);
          if (withV.length) { list = withV; why = T['spec.viscosity'] + ' ' + F.visc.value + '. ' + T['cmp.verify'] + ': ' + (F.oem.value || 'OEM'); }
        }
        if (F.oem.value) lines.push('- ' + T['adv.oem'] + ': ' + F.oem.value);
      }
      if (c === 'grease' && F.nlgi.value) lines.push('- ' + T['adv.nlgi'] + ': ' + F.nlgi.value);
      if (c === 'batteries' && F.volt.value) lines.push('- ' + T['adv.voltage'] + ': ' + F.volt.value);
      out.innerHTML = (list.length ? group('potential', list.map(function (p) { return item(p, why, lines); })) : '') + noMatch([D.categories[c]].concat(lines));
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); ({ industry: runIndustry, equipment: runEquipment, spec: runSpec })[tab](); out.focus && out.setAttribute('tabindex', '-1'); });

    // Deep links from industry pages and the home quick search
    var q = new URLSearchParams(location.search);
    if (q.get('tab')) setTab(q.get('tab'));
    if (q.get('industry')) { F.industry.value = q.get('industry'); runIndustry(); }
    if (q.get('cat')) { F.cat.value = q.get('cat'); fillMfr(); if (q.get('mfr')) { F.mfr.value = q.get('mfr'); fillModel(); } }
  });
})();
