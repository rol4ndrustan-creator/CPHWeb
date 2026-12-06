// Bengkel Mahaputra booking planner: builds a WhatsApp message to the chosen workshop.
// Nothing is sent automatically: wa.me opens the chat for the visitor to review.
(function () {
  'use strict';
  var f = document.querySelector('[data-ws-plan]');
  if (!f) return;
  var err = f.querySelector('.ws-err');
  var date = f.querySelector('[name=date]');
  if (date) date.min = new Date().toISOString().slice(0, 10);
  f.addEventListener('change', function () { if (f.querySelector('[name=svc]:checked')) err.hidden = true; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = f.dataset, svc = Array.prototype.slice.call(f.querySelectorAll('[name=svc]:checked'));
    if (!svc.length) { err.hidden = false; f.querySelector('[name=svc]').focus(); return; }
    var sel = f.querySelector('[name=branch]'), veh = f.querySelector('[name=veh]:checked');
    var model = f.querySelector('[name=model]').value.trim(), name = f.querySelector('[name=name]').value.trim();
    var lines = [d.hello + (name ? ', ' + name : ''), d.want, '',
      '- ' + d.lVeh + ': ' + (veh ? veh.value : '') + (model ? ' (' + model + ')' : ''),
      '- ' + d.lSvc + ' ' + svc.map(function (x) { return x.value; }).join(', '),
      '- ' + sel.options[sel.selectedIndex].text];
    if (date && date.value) lines.push('- ' + d.lDate + ': ' + new Date(date.value + 'T00:00').toLocaleDateString(document.documentElement.lang, { weekday: 'long', day: 'numeric', month: 'long' }));
    if (svc.some(function (x) { return x.hasAttribute('data-tyre'); })) lines.push('', d.tyre);
    lines.push('', d.page);
    window.open('https://wa.me/' + sel.value + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
