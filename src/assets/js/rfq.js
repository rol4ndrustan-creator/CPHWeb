// Quote request form. Prefills from the RFQ list and the URL (?product=, ?industry=, ?type=support).
// Checks on submit, shows each error under its field, then prepares an email. It never says
// "sent": no inbox is connected until the owner approves routing.
(function () {
  'use strict';
  var form = document.querySelector('[data-rfq-form]');
  if (!form) return;
  var cfg = JSON.parse(document.getElementById('rfq-config').textContent);
  var RFQ = window.CPHRFQ;
  var linesEl = form.querySelector('[data-lines]');
  var params = new URLSearchParams(location.search);
  var byId = {}; cfg.catalog.forEach(function (p) { byId[p.id] = p; });
  var catName = {}; cfg.categories.forEach(function (c) { catName[c.slug] = c.name; });
  var lines = []; var uid = 0;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var dl = document.createElement('datalist'); dl.id = 'catalog-models';
  cfg.catalog.forEach(function (p) { var o = document.createElement('option'); o.value = p.model; o.label = p.brand + ', ' + catName[p.category]; dl.appendChild(o); });
  document.body.appendChild(dl);

  function addLine(d) { lines.push(Object.assign({ key: ++uid, id: null, model: '', spec: '', qty: '' }, d || {})); render(); }
  function render() {
    linesEl.innerHTML = lines.map(function (l, i) {
      var n = i + 1;
      return '<div class="rfq-line" data-key="' + l.key + '">' +
        '<div class="field"><label for="l' + l.key + 'm">Product ' + n + '</label><input id="l' + l.key + 'm" data-f="model" list="catalog-models" value="' + esc(l.model) + '" placeholder="Model or product"></div>' +
        '<div class="field"><label for="l' + l.key + 's">Size or specification</label><input id="l' + l.key + 's" data-f="spec" value="' + esc(l.spec) + '" placeholder="12.00R20, SAE 15W-40"></div>' +
        '<div class="field"><label for="l' + l.key + 'q">Quantity</label><input id="l' + l.key + 'q" data-f="qty" value="' + esc(l.qty) + '" placeholder="40 tires, 10 drums"></div>' +
        '<button type="button" class="rfq-remove" data-remove aria-label="Remove product ' + n + '"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" stroke-width="1.5"/></svg></button>' +
        '</div>';
    }).join('');
  }

  linesEl.addEventListener('input', function (e) {
    var row = e.target.closest('.rfq-line'); if (!row) return;
    var l = lines.find(function (x) { return x.key === +row.dataset.key; });
    l[e.target.dataset.f] = e.target.value;
    if (e.target.dataset.f === 'model') {
      var m = cfg.catalog.find(function (p) { return p.model.toLowerCase() === e.target.value.trim().toLowerCase(); });
      l.id = m ? m.id : null;
    }
  });
  linesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-remove]'); if (!b) return;
    var key = +b.closest('.rfq-line').dataset.key;
    var l = lines.find(function (x) { return x.key === key; });
    if (l && l.id && RFQ) RFQ.remove(l.id);
    lines = lines.filter(function (x) { return x.key !== key; });
    if (!lines.length) addLine(); else render();
    form.querySelector('[data-add-line]').focus();
  });
  form.querySelector('[data-add-line]').addEventListener('click', function () {
    addLine(); var r = linesEl.querySelectorAll('.rfq-line'); r[r.length - 1].querySelector('input').focus();
  });

  // Prefill
  (RFQ ? RFQ.read() : []).forEach(function (x) { if (byId[x.id]) addLine({ id: x.id, model: x.model }); });
  var pp = params.get('product');
  if (pp && byId[pp] && !lines.some(function (l) { return l.id === pp; })) addLine({ id: pp, model: byId[pp].model });
  if (!lines.length) addLine();
  if (params.get('industry')) form.elements.industry.value = params.get('industry');
  if (params.get('type') === 'support') form.elements.service.value = 'tire-management';

  function setErr(input, errId, on) {
    var e = document.getElementById(errId);
    if (input) { if (on) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    if (e) e.hidden = !on;
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var F = form.elements; var bad = [];
    [['company', 'f-company-err'], ['name', 'f-name-err'], ['site', 'f-site-err']].forEach(function (x) {
      var ok = !!F[x[0]].value.trim(); setErr(F[x[0]], x[1], !ok); if (!ok) bad.push(F[x[0]]);
    });
    var emOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(F.email.value.trim()); setErr(F.email, 'f-email-err', !emOk); if (!emOk) bad.push(F.email);
    var hasLine = lines.some(function (l) { return (l.model + l.spec).trim(); }) || !!F.service.value;
    var firstLine = linesEl.querySelector('input'); setErr(firstLine, 'f-lines-err', !hasLine); if (!hasLine) bad.push(firstLine);
    setErr(F.consent, 'f-consent-err', !F.consent.checked); if (!F.consent.checked) bad.push(F.consent);
    var status = form.querySelector('[data-status]');
    if (bad.length) { status.textContent = bad.length === 1 ? 'One field needs a look.' : bad.length + ' fields need a look.'; bad[0].focus(); return; }
    status.textContent = '';

    var sel = function (n) { var s = F[n]; return s.value ? s.options[s.selectedIndex].text : ''; };
    var out = ['REQUEST FOR QUOTATION', '', 'Company: ' + F.company.value.trim(), 'Contact: ' + F.name.value.trim(), 'Email: ' + F.email.value.trim()];
    if (F.phone.value.trim()) out.push('Phone: ' + F.phone.value.trim());
    out.push('Delivery point: ' + F.site.value.trim(), 'Reply in: ' + F.language.value);
    if (sel('industry')) out.push('Industry: ' + sel('industry'));
    if (sel('branch')) out.push('Nearest warehouse: ' + sel('branch'));
    var ls = lines.filter(function (l) { return (l.model + l.spec).trim(); });
    if (ls.length) { out.push('', 'PRODUCTS'); ls.forEach(function (l, i) { out.push((i + 1) + '. ' + [l.model.trim(), l.spec.trim(), l.qty.trim() || 'quantity to confirm'].filter(Boolean).join(' | ')); }); }
    if (sel('service')) out.push('', 'Technical support: ' + sel('service'));
    if (F.required_date.value) out.push('Needed by: ' + F.required_date.value);
    if (F.notes.value.trim()) out.push('', F.notes.value.trim());
    var text = out.join('\n');
    form.querySelector('[data-summary]').textContent = text;
    var body = text.length > 1800 ? text.slice(0, 1800) + '\n[shortened]' : text;
    form.querySelector('[data-mailto]').href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent('RFQ: ' + F.company.value.trim()) + '&body=' + encodeURIComponent(body);
    form.querySelectorAll('.rfq-part').forEach(function (p) { p.hidden = true; });
    var res = form.querySelector('[data-result]'); res.hidden = false; res.focus();
  });
  form.querySelector('[data-edit]').addEventListener('click', function () {
    form.querySelectorAll('.rfq-part').forEach(function (p) { p.hidden = false; });
    form.querySelector('[data-result]').hidden = true; form.elements.company.focus();
  });
})();
