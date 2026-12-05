// Knowledge center search over guides and documents.
(function () {
  'use strict';
  var q = document.querySelector('[data-kq]');
  if (!q) return;
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-kc-item]'));
  var empty = document.querySelector('[data-kc-empty]');
  q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean); var n = 0;
    items.forEach(function (i) { var ok = t.every(function (w) { return i.dataset.text.indexOf(w) !== -1; }); i.hidden = !ok; if (ok) n++; });
    empty.hidden = n !== 0;
  });
})();
