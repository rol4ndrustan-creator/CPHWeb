// Bengkel Mahaputra booking: three steps write a WhatsApp message to the chosen workshop, shown before it is sent.
// Nothing is sent automatically: wa.me opens the chat for the visitor to review.
(function () {
  'use strict';
  var f = document.querySelector('[data-ws-plan]');
  if (!f) return;
  var err = f.querySelector('.ws-err'), date = f.querySelector('[name=date]'), out = f.querySelector('[data-preview]');
  var now = new Date(); date.min = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  var picked = function () { return Array.prototype.slice.call(f.querySelectorAll('[name=svc]:checked')); };
  var branch = function () { return f.querySelector('[name=branch]:checked'); };
  function text() {
    var d = f.dataset, svc = picked(), veh = f.querySelector('[name=veh]:checked');
    var model = f.querySelector('[name=model]').value.trim(), name = f.querySelector('[name=name]').value.trim();
    var lines = [d.hello + (name ? ', ' + name : ''), d.want, '', '- ' + d.lVeh + ': ' + veh.value + (model ? ' (' + model + ')' : '')];
    if (svc.length) lines.push('- ' + d.lSvc + ' ' + svc.map(function (x) { return x.value; }).join(', '));
    lines.push('- ' + branch().getAttribute('data-name'));
    if (date.value) lines.push('- ' + d.lDate + ': ' + new Date(date.value + 'T00:00').toLocaleDateString(document.documentElement.lang, { weekday: 'long', day: 'numeric', month: 'long' }));
    if (svc.some(function (x) { return x.hasAttribute('data-tyre'); })) lines.push('', d.tyre);
    return lines.join('\n');
  }
  // Links from the service list and the locations page choose for the visitor: ?svc=2, ?ws=bandara.
  var q = new URLSearchParams(location.search), all = f.querySelectorAll('[name=svc]');
  (q.get('svc') || '').split(',').forEach(function (n) { if (/^\d+$/.test(n) && all[n]) all[n].checked = true; });
  Array.prototype.forEach.call(f.querySelectorAll('[data-key]'), function (x) { if (x.dataset.key === q.get('ws')) x.querySelector('[name=branch]').checked = true; });
  function draw() { out.textContent = text(); if (picked().length) err.hidden = true; }
  f.addEventListener('input', draw); f.addEventListener('change', draw); draw();
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!picked().length) { err.hidden = false; f.querySelector('[name=svc]').focus(); return; }
    window.open('https://wa.me/' + branch().value + '?text=' + encodeURIComponent(text() + '\n\n' + f.dataset.page), '_blank', 'noopener');
  });
})();
