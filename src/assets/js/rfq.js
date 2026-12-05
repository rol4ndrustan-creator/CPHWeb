// RFQ center form.
// - Prefills from the RFQ list (localStorage) and from URL parameters
//   (?product=, ?category=, ?industry=, ?service=, ?branch=, ?brand=, ?type=support).
// - Shows category-specific fields for the categories on the request.
// - Validates, then prepares an email. It never claims the request was sent:
//   no lead endpoint is connected until the owner approves routing.
(function () {
  'use strict';
  var form = document.querySelector('[data-rfq-form]');
  if (!form) return;
  var cfg = JSON.parse(document.getElementById('rfq-config').textContent);
  var RFQ = window.CPHRFQ;
  var linesEl = form.querySelector('[data-lines]');
  var catFieldsEl = form.querySelector('[data-cat-fields]');
  var errorsEl = form.querySelector('[data-errors]');
  var resultEl = form.querySelector('[data-result]');
  var params = new URLSearchParams(location.search);
  var byId = {}; cfg.catalog.forEach(function (p) { byId[p.id] = p; });
  var catName = {}; cfg.categories.forEach(function (c) { catName[c.slug] = c.name; });
  var lines = [];
  var uid = 0;

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]); });
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ---------- Lines ----------
  var dl = el('datalist', { id: 'catalog-models' });
  cfg.catalog.forEach(function (p) { dl.appendChild(el('option', { value: p.model }, '')).setAttribute('label', p.brand + ' · ' + catName[p.category]); });
  document.body.appendChild(dl);

  var SPEC_PH = { tires: 'Size, e.g. 12.00R20', lubricants: 'Grade / OEM spec', grease: 'NLGI / application', batteries: 'V / Ah / code', '': 'Size or specification' };

  function addLine(data) {
    lines.push(Object.assign({ key: ++uid, id: null, category: '', model: '', spec: '', qty: '', unit: 'pcs' }, data || {}));
    renderLines();
  }

  function renderLines() {
    linesEl.innerHTML = '';
    if (!lines.length) {
      linesEl.appendChild(el('p', { class: 'lines-empty' }, 'No lines yet. Add a line, or add catalog models with “Add to RFQ list” on any product page.'));
    }
    lines.forEach(function (l, i) {
      var row = el('div', { class: 'line', 'data-key': l.key });
      var opts = '<option value="">Category</option>' + cfg.categories.map(function (c) { return '<option value="' + c.slug + '"' + (l.category === c.slug ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '<option value="other"' + (l.category === 'other' ? ' selected' : '') + '>Other</option>';
      row.innerHTML =
        '<span class="line-n">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<label><span class="sr-only">Line ' + (i + 1) + ' category</span><select data-f="category">' + opts + '</select></label>' +
        '<label><span class="sr-only">Line ' + (i + 1) + ' product or model</span><input data-f="model" list="catalog-models" class="' + (l.id ? 'line-catalog' : '') + '" placeholder="Product or model" value="' + esc(l.model) + '"></label>' +
        '<label><span class="sr-only">Line ' + (i + 1) + ' size or specification</span><input data-f="spec" placeholder="' + esc(SPEC_PH[l.category] || SPEC_PH['']) + '" value="' + esc(l.spec) + '"></label>' +
        '<label><span class="sr-only">Line ' + (i + 1) + ' quantity</span><input data-f="qty" inputmode="numeric" placeholder="Qty" value="' + esc(l.qty) + '"></label>' +
        '<label><span class="sr-only">Line ' + (i + 1) + ' unit</span><select data-f="unit">' + ['pcs', 'sets', 'drums', 'pails', 'litres', 'kg', 'cartons'].map(function (u) { return '<option' + (l.unit === u ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select></label>' +
        '<button type="button" class="line-remove" data-remove aria-label="Remove line ' + (i + 1) + '"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      linesEl.appendChild(row);
    });
    renderCatFields();
  }

  linesEl.addEventListener('input', onLine);
  linesEl.addEventListener('change', onLine);
  function onLine(e) {
    var row = e.target.closest('.line'); if (!row) return;
    var l = lines.find(function (x) { return x.key === +row.dataset.key; });
    var f = e.target.dataset.f; if (!f) return;
    l[f] = e.target.value;
    if (f === 'model') {
      var match = cfg.catalog.find(function (p) { return p.model.toLowerCase() === e.target.value.trim().toLowerCase(); });
      if (match) { l.id = match.id; if (!l.category) { l.category = match.category; row.querySelector('[data-f="category"]').value = match.category; renderCatFields(); } }
      else l.id = null;
      e.target.classList.toggle('line-catalog', !!l.id);
    }
    if (f === 'category' && e.type === 'change') {
      row.querySelector('[data-f="spec"]').placeholder = SPEC_PH[l.category] || SPEC_PH[''];
      renderCatFields();
    }
    if (f === 'qty' && l.id && RFQ) {
      var list = RFQ.read(); list.forEach(function (x) { if (x.id === l.id) x.qty = l.qty; }); RFQ.write(list);
    }
  }
  linesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-remove]'); if (!b) return;
    var key = +b.closest('.line').dataset.key;
    var l = lines.find(function (x) { return x.key === key; });
    if (l && l.id && RFQ) RFQ.remove(l.id);
    lines = lines.filter(function (x) { return x.key !== key; });
    renderLines();
    var next = linesEl.querySelector('select, input'); if (next) next.focus(); else form.querySelector('[data-add-line]').focus();
  });
  form.querySelector('[data-add-line]').addEventListener('click', function () {
    addLine();
    var rows = linesEl.querySelectorAll('.line'); rows[rows.length - 1].querySelector('select').focus();
  });

  // ---------- Category-specific fields ----------
  var catValues = {};
  function renderCatFields() {
    catFieldsEl.querySelectorAll('[data-cf]').forEach(function (i) { catValues[i.name] = i.value; });
    var cats = []; lines.forEach(function (l) { if (l.category && catName[l.category] && cats.indexOf(l.category) === -1) cats.push(l.category); });
    catFieldsEl.innerHTML = '';
    cats.forEach(function (slug) {
      var c = cfg.categories.find(function (x) { return x.slug === slug; });
      var box = el('div', { class: 'cat-field-group' });
      box.appendChild(el('h3', {}, esc(c.name) + ' details'));
      var row = el('div', { class: 'field-row' });
      c.fields.forEach(function (fd) {
        var name = slug + '__' + fd.name;
        var v = catValues[name] || '';
        var input = fd.type === 'select'
          ? '<select name="' + name + '" data-cf>' + fd.options.map(function (o) { return '<option' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'
          : '<input name="' + name + '" data-cf placeholder="' + esc(fd.placeholder || '') + '" value="' + esc(v) + '">';
        row.appendChild(el('label', { class: 'field' }, '<span>' + esc(fd.label) + '</span>' + input));
      });
      box.appendChild(row);
      catFieldsEl.appendChild(box);
    });
  }

  // ---------- Request type ----------
  function setType(t) {
    form.querySelector('[data-part="products"]').hidden = t === 'support';
    form.querySelector('[data-part="support"]').hidden = t === 'products';
  }
  form.addEventListener('change', function (e) {
    if (e.target.name === 'type') setType(e.target.value);
    if (e.target.name === 'language') form.querySelector('[data-zh-note]').hidden = e.target.value !== 'zh';
  });

  // ---------- Prefill ----------
  (RFQ ? RFQ.read() : []).forEach(function (x) { if (byId[x.id]) addLine({ id: x.id, category: x.category, model: x.model, qty: x.qty || '' }); });
  var pp = params.get('product');
  if (pp && byId[pp] && !lines.some(function (l) { return l.id === pp; })) {
    addLine({ id: pp, category: byId[pp].category, model: byId[pp].model });
    if (RFQ) { RFQ.add({ id: pp, model: byId[pp].model, brand: byId[pp].brand, category: byId[pp].category, qty: '' }); }
  }
  if (params.get('category') && catName[params.get('category')] && !lines.length) addLine({ category: params.get('category') });
  if (params.get('brand') && !lines.length) addLine({ model: params.get('brand').replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }) + ' ' });
  if (!lines.length) addLine();
  if (params.get('industry')) form.elements.industry.value = params.get('industry');
  if (params.get('branch')) form.elements.branch.value = params.get('branch');
  if (params.get('service')) {
    form.elements.service.value = params.get('service');
    form.querySelector('input[name="type"][value="' + (lines.some(function (l) { return l.model || l.category; }) ? 'both' : 'support') + '"]').checked = true;
  }
  if (params.get('type') === 'support') form.querySelector('input[name="type"][value="support"]').checked = true;
  setType(form.elements.type.value);
  renderLines();

  // ---------- Validation ----------
  function validate() {
    var errs = [];
    form.querySelectorAll('[aria-invalid]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
    function need(name, msg) { var i = form.elements[name]; if (!i.value.trim()) { i.setAttribute('aria-invalid', 'true'); errs.push({ el: i, msg: msg }); } }
    need('company', 'Enter your company name.');
    need('name', 'Enter your name.');
    need('email', 'Enter a business email so our team can reply.');
    var em = form.elements.email;
    if (em.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { em.setAttribute('aria-invalid', 'true'); errs.push({ el: em, msg: 'The email address looks incomplete. Check it includes @ and a domain.' }); }
    need('site', 'Enter the site or delivery location. It decides which CPH location quotes.');
    var t = form.elements.type.value;
    if (t !== 'support' && !lines.some(function (l) { return (l.model + l.spec).trim(); })) {
      var first = linesEl.querySelector('[data-f="model"]');
      if (first) first.setAttribute('aria-invalid', 'true');
      errs.push({ el: first || form.querySelector('[data-add-line]'), msg: 'Add at least one product line with a model, size or specification.' });
    }
    if (t !== 'products' && !form.elements.service.value) { form.elements.service.setAttribute('aria-invalid', 'true'); errs.push({ el: form.elements.service, msg: 'Choose the technical support program you want to discuss.' }); }
    var file = form.elements.attachment.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) errs.push({ el: form.elements.attachment, msg: 'The attachment is larger than 10 MB. Send a smaller file, or send it by email after submitting.' });
      if (!/\.(pdf|xlsx?|csv|jpe?g|png)$/i.test(file.name)) errs.push({ el: form.elements.attachment, msg: 'Attach a PDF, Excel, CSV, JPG or PNG file.' });
    }
    if (!form.elements.consent.checked) errs.push({ el: form.elements.consent, msg: 'Confirm that CPH may use these details to respond.' });
    return errs;
  }

  function summary() {
    var F = form.elements; var out = [];
    var sel = function (n) { var s = F[n]; return s.options ? s.options[s.selectedIndex].text : s.value; };
    out.push('REQUEST FOR QUOTATION');
    out.push('');
    out.push('Company:   ' + F.company.value.trim());
    out.push('Contact:   ' + F.name.value.trim());
    out.push('Email:     ' + F.email.value.trim());
    if (F.phone.value.trim()) out.push('Phone:     ' + F.phone.value.trim());
    out.push('Site:      ' + F.site.value.trim());
    if (F.industry.value) out.push('Industry:  ' + sel('industry'));
    if (F.branch.value) out.push('CPH location: ' + sel('branch'));
    out.push('Reply in:  ' + sel('language'));
    var t = F.type.value;
    if (t !== 'support') {
      out.push(''); out.push('PRODUCTS');
      lines.filter(function (l) { return (l.model + l.spec).trim(); }).forEach(function (l, i) {
        out.push((i + 1) + '. ' + [catName[l.category] || (l.category === 'other' ? 'Other' : ''), l.model.trim(), l.spec.trim(), l.qty ? l.qty + ' ' + l.unit : 'qty to confirm'].filter(Boolean).join(' | '));
      });
      var cf = catFieldsEl.querySelectorAll('[data-cf]');
      var cl = [];
      cf.forEach(function (i) { var v = i.value.trim(); if (v && v !== 'Not sure') cl.push(i.closest('.cat-field-group').querySelector('h3').textContent + ', ' + i.closest('label').querySelector('span').textContent + ': ' + v); });
      if (cl.length) { out.push(''); out = out.concat(cl); }
    }
    if (t !== 'products') {
      out.push(''); out.push('TECHNICAL SUPPORT');
      out.push('Program: ' + sel('service'));
      if (F.support_scope.value.trim()) out.push(F.support_scope.value.trim());
    }
    out.push('');
    if (F.application.value.trim()) out.push('Application: ' + F.application.value.trim());
    if (F.required_date.value) out.push('Required by: ' + F.required_date.value);
    if (F.notes.value.trim()) { out.push('Notes:'); out.push(F.notes.value.trim()); }
    if (F.attachment.files[0]) out.push('Attachment to add to this email: ' + F.attachment.files[0].name);
    return out.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errs = validate();
    if (errs.length) {
      errorsEl.hidden = false;
      errorsEl.innerHTML = '<p>Check ' + (errs.length === 1 ? 'this field' : 'these ' + errs.length + ' fields') + ':</p><ul>' + errs.map(function (x, i) { return '<li><a href="#" data-err="' + i + '">' + esc(x.msg) + '</a></li>'; }).join('') + '</ul>';
      errorsEl.onclick = function (ev) { var a = ev.target.closest('[data-err]'); if (a) { ev.preventDefault(); errs[+a.dataset.err].el.focus(); } };
      errorsEl.focus && errorsEl.setAttribute('tabindex', '-1'); errorsEl.focus();
      return;
    }
    errorsEl.hidden = true;
    var text = summary();
    form.querySelector('[data-summary]').textContent = text;
    var subj = 'RFQ: ' + form.elements.company.value.trim();
    var body = text.length > 1800 ? text.slice(0, 1800) + '\n\n[Summary shortened. Paste the full summary from the website here.]' : text;
    form.querySelector('[data-mailto]').href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
    Array.prototype.forEach.call(form.querySelectorAll('fieldset'), function (f) { f.hidden = true; });
    resultEl.hidden = false;
    resultEl.focus();
    window.scrollTo({ top: resultEl.getBoundingClientRect().top + window.scrollY - 120 });
  });

  form.querySelector('[data-edit]').addEventListener('click', function () {
    Array.prototype.forEach.call(form.querySelectorAll('fieldset'), function (f) { f.hidden = false; });
    resultEl.hidden = true;
    form.elements.company.focus();
  });
  form.querySelector('[data-copy]').addEventListener('click', function (e) {
    var b = e.currentTarget;
    navigator.clipboard.writeText(form.querySelector('[data-summary]').textContent).then(function () {
      b.querySelector('span').textContent = 'Copied';
      setTimeout(function () { b.querySelector('span').textContent = 'Copy summary'; }, 2000);
    });
  });
})();
