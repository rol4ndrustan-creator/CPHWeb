const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page, ARROW } = require('../lib/layout');
const C = require('../lib/components');
const site = require('../data/site');
const categories = require('../data/categories');
const products = require('../data/products');
const industries = require('../data/industries');
const services = require('../data/services');
const branches = require('../data/branches');

module.exports = function rfq() {
  const config = {
    catalog: products.filter(C.visible).map((p) => ({ id: p.id, model: p.model, brand: C.brandName(p.brand), category: p.category })),
    categories: categories.map((c) => ({ slug: c.slug, name: c.name })),
    email: site.company.email.value,
  };
  const field = (id, label, input, err, opts = {}) => h`<div class="field${opts.cls ? ' ' + opts.cls : ''}"><label for="${id}">${label}${opts.optional ? h` <span class="muted">optional</span>` : ''}</label>${input}${err ? h`<p class="field__error" id="${id}-err" hidden>${err}</p>` : ''}</div>`;

  const body = h`
<section class="section rfq-head" aria-labelledby="rfq-h">
  <div class="wrap grid grid--top">
    <div class="span-7">
      <h1 id="rfq-h">Request a quote</h1>
      <p class="t-lead">Prices are quoted per request: product, quantity, delivery point and terms. Fill in what you know and we will ask for the rest.</p>
    </div>
    <dl class="rfq-facts span-4 start-9">
      <div><dt>Reply</dt><dd>A CPH sales team member reviews each request and answers by email.</dd></div>
      <div><dt>Documents</dt><dd>Data sheets and safety data sheets for quoted products, where the maker provides them. Send your vendor registration list with the request. ${C.review('Confirm which company documents (NIB, NPWP, distributor letters) can be shared and how.')}</dd></div>
      <div><dt>Email</dt><dd><a class="link" href="mailto:${site.company.email.value}">${site.company.email.value}</a> ${C.review(site.company.phone.note)}</dd></div>
    </dl>
  </div>
</section>

<section class="section rfq-body" aria-label="Quote request form">
  <div class="wrap">
    <form class="rfq" data-rfq-form novalidate>
      <div class="rfq-part">
        <h2>Your company</h2>
        <div class="rfq-fields">
          ${field('f-company', 'Company', raw('<input id="f-company" name="company" autocomplete="organization" required aria-describedby="f-company-err">'), 'Write the company name for the quotation.')}
          ${field('f-name', 'Your name', raw('<input id="f-name" name="name" autocomplete="name" required aria-describedby="f-name-err">'), 'Write who the quotation goes to.')}
          ${field('f-email', 'Business email', raw('<input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="f-email-err">'), 'Write an email address with an @, like name@company.co.id.')}
          ${field('f-phone', 'Phone or WhatsApp', raw('<input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel">'), null, { optional: true })}
          ${field('f-site', 'Site or delivery point', raw('<input id="f-site" name="site" required aria-describedby="f-site-err">'), 'Write where the goods go, for example Bungku Tengah, Morowali.')}
          ${field('f-lang', 'Reply in', raw('<select id="f-lang" name="language"><option value="English">English</option><option value="Bahasa Indonesia">Bahasa Indonesia</option><option value="Simplified Chinese" lang="zh-Hans">简体中文</option></select>'))}
        </div>
      </div>

      <div class="rfq-part">
        <h2>What you need</h2>
        <p class="t-small muted">One line per product. Type a model or a size; catalog models fill in as you type.</p>
        <div class="rfq-lines" data-lines aria-describedby="f-lines-err"></div>
        <p class="field__error" id="f-lines-err" hidden>Add at least one line with a model, a size or a specification.</p>
        <button type="button" class="link rfq-addline" data-add-line>Add a line</button>
        <div class="rfq-fields">
          ${field('f-service', 'Technical support', raw(`<select id="f-service" name="service"><option value="">None</option>${services.items.map((s) => `<option value="${s.slug}">${s.name}</option>`).join('')}</select>`), null, { optional: true })}
          ${field('f-industry', 'Industry', raw(`<select id="f-industry" name="industry"><option value="">Select</option>${industries.map((i) => `<option value="${i.slug}">${i.name}</option>`).join('')}</select>`), null, { optional: true })}
          ${field('f-date', 'Needed by', raw('<input id="f-date" name="required_date" type="date">'), null, { optional: true })}
          ${field('f-branch', 'Nearest CPH warehouse', raw(`<select id="f-branch" name="branch"><option value="">No preference</option>${branches.map((b) => `<option value="${b.city}">${b.city}</option>`).join('')}</select>`), null, { optional: true })}
          ${field('f-notes', 'Notes', raw('<textarea id="f-notes" name="notes" rows="4" placeholder="Current product, OEM requirement, delivery terms"></textarea>'), null, { optional: true, cls: 'field--wide' })}
        </div>
      </div>

      <div class="rfq-part">
        <h2>Send</h2>
        <label class="rfq-consent"><input type="checkbox" name="consent" required aria-describedby="f-consent-err"> <span>CPH may use these details to answer this request. ${C.review('Privacy notice and data retention to be approved before launch.')}</span></label>
        <p class="field__error" id="f-consent-err" hidden>Tick the box so we may reply to you.</p>
        <div class="btn-row"><button class="btn btn--primary" type="submit">Prepare the request${ARROW}</button></div>
        <p class="form__status t-small" role="status" data-status></p>
      </div>

      <div class="rfq-result" data-result hidden tabindex="-1">
        <h2>Your request is ready to send</h2>
        <p>The online form is not connected to our sales inbox yet, so nothing has been sent. Send it by email: the button opens your mail app with the request filled in. Attach photos or an RFQ list there.</p>
        <pre class="rfq-summary" data-summary></pre>
        <div class="btn-row">
          <a class="btn btn--primary" data-mailto href="mailto:${site.company.email.value}">Send by email</a>
          <button type="button" class="btn btn--secondary" data-edit>Edit the request</button>
        </div>
        ${C.review('Connect the form to the sales inbox once routing by location and category is approved.', 'Integration')}
      </div>
    </form>
  </div>
</section>
<script type="application/json" id="rfq-config">${raw(JSON.stringify(config).replace(/</g, '\\u003c'))}</script>
`;
  return [{
    path: 'request-a-quote/',
    html: page({ title: 'Request a quote | PT Catur Putraharmonis', description: 'Send a request for quotation for tires, lubricants, grease, batteries or technical support to CPH in Makassar.', path: 'request-a-quote/', section: 'rfq', body, scripts: ['rfq.js'], close: false }),
  }];
};
