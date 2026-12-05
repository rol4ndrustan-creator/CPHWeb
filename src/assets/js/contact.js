// Contact page: builds a WhatsApp message from the form; nothing is sent until the visitor sends it in WhatsApp.
(function () {
  'use strict';
  var f = document.querySelector('[data-msg-builder]');
  if (!f) return;
  window.CPHData.then(function (D) {
    var T = D.t;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var need = f.elements.need; var err = document.getElementById('m-need-e');
      var ok = need.value.trim().length > 0;
      need.toggleAttribute('aria-invalid', !ok); err.hidden = ok;
      if (!ok) { need.focus(); return; }
      var lines = [T['msg.hello'], need.value.trim(), ''];
      if (f.elements.company.value.trim()) lines.push(T['msg.company'] + ' ' + f.elements.company.value.trim());
      if (f.elements.name.value.trim()) lines.push(f.elements.name.value.trim());
      if (f.elements.site.value.trim()) lines.push(T['msg.site'] + ' ' + f.elements.site.value.trim());
      window.open(window.CPHwa(D.wa, lines), '_blank', 'noopener');
    });
  });
})();
