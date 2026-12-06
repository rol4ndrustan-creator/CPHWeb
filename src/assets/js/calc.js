// Calculator page: reads inputs, validates, renders results, chart, WhatsApp summary and print.
(function () {
  'use strict';
  var root = document.querySelector('[data-calc]');
  if (!root) return;
  var kind = root.dataset.calc;
  var form = root.querySelector('[data-calc-form]');
  var out = root.querySelector('[data-calc-results]');
  var chart = root.querySelector('[data-calc-chart]');
  var waBtn = root.querySelector('[data-calc-wa]');
  var lang = document.body.dataset.lang;
  var locale = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'id-ID';
  var REQ = {
    tire: ['positions', 'units', 'annual', 'price_a', 'life_a', 'price_b', 'life_b'],
    lube: ['capacity', 'hours', 'units', 'price_a', 'interval_a', 'price_b', 'interval_b'],
    battery: ['perUnit', 'units', 'price_a', 'life_a', 'price_b', 'life_b'],
  }[kind];
  // Plausibility limits: values outside get a note, not a block.
  var RANGE = { positions: [1, 30], life_a: [100, 400000], life_b: [100, 400000], annual: [1, 400000], interval_a: [10, 5000], interval_b: [10, 5000], hours: [1, 8784], capacity: [0.5, 5000], perUnit: [1, 12] };

  window.CPHData.then(function (D) {
    var T = D.t; var L = D.calc[kind];
    var idr = new Intl.NumberFormat(locale, { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
    var idr2 = new Intl.NumberFormat(locale, { style: 'currency', currency: 'IDR', maximumFractionDigits: 2 });
    var num = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    var pct = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
    var money = function (v) { return isFinite(v) ? (Math.abs(v) < 100 ? idr2 : idr).format(v) : '—'; };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    function unit() { var m = form.elements.mode; return kind === 'tire' && m && m.value === 'h' ? (lang === 'en' ? 'hour' : lang === 'id' ? 'jam' : '小时') : (lang === 'zh' ? '公里' : 'km'); }
    function read() {
      var v = {}; var errs = 0;
      Array.prototype.forEach.call(form.querySelectorAll('input[type="number"]'), function (i) {
        var e = document.getElementById(i.id + '-e');
        var raw = i.value.trim(); var x = raw === '' ? null : Number(raw);
        var required = REQ.indexOf(i.name) !== -1;
        var bad = (required && (x === null || !(x > 0))) || (x !== null && (!isFinite(x) || x < 0));
        i.toggleAttribute('aria-invalid', bad && raw !== '');
        if (bad && raw !== '') { e.hidden = false; e.textContent = T['calc.invalid']; errs++; }
        else if (x !== null && RANGE[i.name] && (x < RANGE[i.name][0] || x > RANGE[i.name][1])) { e.hidden = false; e.textContent = T['calc.unrealistic']; }
        else e.hidden = true;
        v[i.name] = x === null ? 0 : x;
      });
      var missing = REQ.some(function (k) { return !(v[k] > 0); });
      return { v: v, ok: !missing && !errs };
    }
    function side(v, k) { var o = {}; Object.keys(v).forEach(function (key) { var m = key.match(/^(\w+)_([ab])$/); if (m && m[2] === k) o[m[1]] = v[key]; }); return o; }

    function bars(a, b) {
      var max = Math.max(a, b, 1); var W = 520; var bw = function (x) { return Math.max(2, (W - 170) * x / max); };
      return '<svg viewBox="0 0 ' + W + ' 96" role="img" aria-label="' + esc(T['calc.current'] + ' ' + money(a) + ', ' + T['calc.alternative'] + ' ' + money(b)) + '">' +
        '<text x="0" y="26">' + esc(T['calc.current']) + '</text><rect x="110" y="12" height="22" width="' + bw(a) + '" fill="#181818"/><text x="' + (116 + bw(a)) + '" y="28">' + esc(money(a)) + '</text>' +
        '<text x="0" y="70">' + esc(T['calc.alternative']) + '</text><rect x="110" y="56" height="22" width="' + bw(b) + '" fill="#c01824"/><text x="' + (116 + bw(b)) + '" y="72">' + esc(money(b)) + '</text></svg>';
    }
    function table(rows) {
      return '<table class="res-table"><thead><tr><th></th><th>' + esc(T['calc.current']) + '</th><th>' + esc(T['calc.alternative']) + '</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    function keyFig(r) {
      var neg = r.saving < 0;
      return '<dl class="res-key"><div class="' + (neg ? 'neg' : 'pos') + '"><dt>' + esc(T['calc.savingYear']) + '</dt><dd>' + esc(money(r.saving)) + '</dd></div><div class="' + (neg ? 'neg' : 'pos') + '"><dt>' + esc(T['calc.savingPct']) + '</dt><dd>' + esc(isFinite(r.savingPct) ? pct.format(r.savingPct) : '—') + '</dd></div></dl>' +
        (neg ? '<p class="f-warn">' + esc(T['calc.negative']) + '</p>' : '');
    }

    function run() {
      root.querySelectorAll('[data-unit]').forEach(function (s) { s.textContent = '(' + unit() + ')'; });
      var R = read(); var v = R.v;
      if (!R.ok) { out.innerHTML = '<p class="muted">' + esc(T['calc.fill']) + '</p>'; chart.innerHTML = ''; return; }
      var C = window.CPHCalc; var res; var rows; var summary = [];
      if (kind === 'tire') {
        res = C.tire(side(v, 'a'), side(v, 'b'), v);
        var u = unit();
        rows = [[L.costPer.replace('{u}', u), money(res.a.costPerUnitDistance), money(res.b.costPerUnitDistance)],
          [L.fleetPer.replace('{u}', u), money(res.a.costPerUnitDistanceVehicle), money(res.b.costPerUnitDistanceVehicle)],
          [L.annualCost, money(res.a.annualFleet), money(res.b.annualFleet)],
          [L.replacements, num.format(res.a.replacementsPerYear), num.format(res.b.replacementsPerYear)]];
        out.innerHTML = table(rows) + keyFig(res) + '<p>' + esc(L.breakeven) + ': <strong>' + (isFinite(res.breakevenLife) && res.breakevenLife > 0 ? num.format(res.breakevenLife) + ' ' + u : '—') + '</strong></p>';
        chart.innerHTML = bars(res.a.annualFleet, res.b.annualFleet);
      } else if (kind === 'lube') {
        res = C.lube(side(v, 'a'), side(v, 'b'), v);
        rows = [[L.changes, num.format(res.a.changesFleet), num.format(res.b.changesFleet)], [L.litres, num.format(res.a.litresFleet), num.format(res.b.litresFleet)],
          [L.oilCost, money(res.a.oilFleet), money(res.b.oilFleet)], [L.maintCost, money(res.a.serviceFleet), money(res.b.serviceFleet)],
          [L.downTotal, num.format(res.a.downtimeFleet), num.format(res.b.downtimeFleet)], [L.perHour, money(res.a.perHour), money(res.b.perHour)],
          [L.totalYear, money(res.a.totalFleet), money(res.b.totalFleet)]];
        out.innerHTML = table(rows) + keyFig(res) + '<p>' + esc(L.breakeven) + ': <strong>' + (isFinite(res.breakevenPrice) && res.breakevenPrice > 0 ? money(res.breakevenPrice) : '—') + '</strong></p>';
        root.querySelectorAll('[data-interval-warn]').forEach(function (w, i) { w.hidden = !(i === 1 && res.intervalExtended); });
        chart.innerHTML = bars(res.a.totalFleet, res.b.totalFleet);
      } else {
        res = C.battery(side(v, 'a'), side(v, 'b'), v);
        rows = [[L.perMonth, money(res.a.perMonth), money(res.b.perMonth)], [L.annual, money(res.a.annualFleet), money(res.b.annualFleet)]];
        out.innerHTML = table(rows) + keyFig(res);
        chart.innerHTML = bars(res.a.annualFleet, res.b.annualFleet);
      }
      summary = rows.map(function (r) { return '- ' + r[0] + ': ' + r[1] + ' / ' + r[2]; });
      summary.push('- ' + T['calc.savingYear'] + ': ' + money(res.saving) + (isFinite(res.savingPct) ? ' (' + pct.format(res.savingPct) + ')' : ''));
      var inputs = Array.prototype.map.call(form.querySelectorAll('input[type="number"]'), function (i) { return i.value ? '  ' + (form.querySelector('label[for="' + i.id + '"]').textContent.replace(/\s+/g, ' ').trim()) + ': ' + i.value : null; }).filter(Boolean);
      waBtn.href = window.CPHwa(D.wa, [T['msg.hello'], T['msg.calc'], L.title, ''].concat(inputs).concat(['']).concat(summary).concat(['', T['msg.estimate'], T['msg.page'] + ': ' + window.CPHpub(location.href.split('?')[0])]));
    }

    form.addEventListener('input', run);
    form.addEventListener('change', run);
    form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    form.addEventListener('reset', function () { setTimeout(function () { form.querySelectorAll('[aria-invalid]').forEach(function (i) { i.removeAttribute('aria-invalid'); }); form.querySelectorAll('.f-err').forEach(function (e) { e.hidden = true; }); run(); }, 0); });
    root.querySelector('[data-print]').addEventListener('click', function () { window.print(); });
    run();
  });
})();
