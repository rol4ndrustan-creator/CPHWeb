// Non-binding tire cost comparison: purchase cost / distance (or hours).
// Uses only the visitor's own numbers; nothing is stored or sent.
(function () {
  'use strict';
  var f = document.querySelector('[data-calc]');
  if (!f) return;
  var idr = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  var idr2 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

  function val(n) { var v = parseFloat(f.elements[n].value); return isFinite(v) && v > 0 ? v : null; }
  function run() {
    var basis = f.elements.basis.value;
    var unit = basis === 'km' ? 'km' : 'hour';
    f.querySelectorAll('[data-basis-label]').forEach(function (l) { l.textContent = basis === 'km' ? 'Kilometres achieved' : 'Hours achieved'; });
    var res = {};
    ['A', 'B'].forEach(function (k) {
      var c = val('cost' + k); var l = val('life' + k);
      var out = f.querySelector('[data-out="' + k + '"]');
      out.classList.remove('is-lower');
      if (c && l) { res[k] = c / l; out.innerHTML = 'IDR ' + (res[k] < 100 ? idr2 : idr).format(res[k]) + ' <small>per ' + unit + '</small>'; }
      else { out.innerHTML = '—<small>Enter cost and ' + (basis === 'km' ? 'kilometres' : 'hours') + '</small>'; }
    });
    if (res.A && res.B && res.A !== res.B) {
      var low = res.A < res.B ? 'A' : 'B';
      f.querySelector('[data-out="' + low + '"]').classList.add('is-lower');
    }
  }
  f.addEventListener('input', run);
  f.addEventListener('change', run);
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  run();
})();
