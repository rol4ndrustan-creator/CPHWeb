// What's New list: category buttons and "Show more". Without JavaScript every post shows.
(function () {
  var box = document.querySelector('[data-nw]'); if (!box) return;
  var step = +box.getAttribute('data-nw'), max = step, cat = '', items = [].slice.call(box.querySelectorAll('.nw-g > li')), bs = [].slice.call(box.querySelectorAll('[data-nw-f]')), more = box.querySelector('.nw-m');
  var draw = function () { var n = 0; items.forEach(function (x) { var fit = !cat || x.getAttribute('data-cat') === cat; if (fit) n++; x.hidden = !fit || n > max; }); more.hidden = n <= max; };
  bs.forEach(function (b) { b.addEventListener('click', function () { cat = b.getAttribute('data-nw-f'); max = step; bs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
  more.firstElementChild.addEventListener('click', function () { var at = max; max += step; draw(); var next = items.filter(function (x) { return !x.hidden; })[at]; if (next) next.firstElementChild.focus(); });
  draw();
})();
