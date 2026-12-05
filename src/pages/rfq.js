const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const site = require('../data/site');
const categories = require('../data/categories');
const products = require('../data/products');
const industries = require('../data/industries');
const services = require('../data/services');
const branches = require('../data/branches');

function rfq() {
  const catalog = products.filter(C.visible).map((p) => ({ id: p.id, model: p.model, brand: C.brandName(p.brand), category: p.category }));
  const config = {
    catalog,
    categories: categories.map((c) => ({ slug: c.slug, name: c.name, fields: c.rfqFields })),
    industries: industries.map((i) => ({ slug: i.slug, name: i.name })),
    services: services.items.map((s) => ({ slug: s.slug, name: s.name })),
    branches: branches.map((b) => ({ slug: b.slug, city: b.city })),
    email: site.company.email.value,
  };
  const opt = (v, l) => h`<option value="${v}">${l}</option>`;

  const body = h`
${C.pageHead({ crumbs: [{ label: 'Request a Quote', href: 'request-a-quote/' }], h1: 'Request a quotation', intro: 'Prices are quoted per request, based on product, quantity, delivery point and commercial terms. Fill in what you know; our team will ask for anything missing.', cls: 'rfq-head' })}

<section class="section rfq-section">
  <div class="wrap rfq-grid">
    <form class="rfq-form" data-rfq-form novalidate>
      <fieldset>
        <legend><span class="mono">1</span> Your company</legend>
        <div class="field-row">
          <label class="field"><span>Company name <em>required</em></span><input name="company" autocomplete="organization" required></label>
          <label class="field"><span>Your name <em>required</em></span><input name="name" autocomplete="name" required></label>
        </div>
        <div class="field-row">
          <label class="field"><span>Business email <em>required</em></span><input name="email" type="email" autocomplete="email" required></label>
          <label class="field"><span>Phone or WhatsApp</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label>
        </div>
        <div class="field-row">
          <label class="field"><span>Site or delivery location <em>required</em></span><input name="site" placeholder="e.g. Bungku Tengah, Morowali" required></label>
          <label class="field"><span>Industry</span><select name="industry">${opt('', 'Select')}${industries.map((i) => opt(i.slug, i.name))}${opt('other', 'Other')}</select></label>
        </div>
        <div class="field-row">
          <label class="field"><span>Preferred CPH location</span><select name="branch">${opt('', 'No preference')}${branches.map((b) => opt(b.slug, b.city))}</select></label>
          <label class="field"><span>Reply in</span><select name="language">${opt('en', 'English')}${opt('id', 'Bahasa Indonesia')}${raw('<option value="zh" lang="zh-Hans">简体中文 (Simplified Chinese)</option>')}</select></label>
        </div>
        <p class="field-help" data-zh-note hidden>Chinese-language requests go to our Mandarin-speaking sales contact. ${C.review(site.company.mandarinContact.note)}</p>
      </fieldset>

      <fieldset>
        <legend><span class="mono">2</span> What you need</legend>
        <div class="seg" role="radiogroup" aria-label="Request type">
          <label><input type="radio" name="type" value="products" checked><span>Products</span></label>
          <label><input type="radio" name="type" value="support"><span>Technical support</span></label>
          <label><input type="radio" name="type" value="both"><span>Both</span></label>
        </div>

        <div data-part="products">
          <p class="field-help">One line per product. Add catalog models from any product page with “Add to RFQ list”, or type them in.</p>
          <div class="lines" data-lines></div>
          <button type="button" class="btn btn-ghost" data-add-line>${C.icon('plus')}<span>Add a line</span></button>
          <div class="cat-fields" data-cat-fields></div>
        </div>

        <div data-part="support" hidden>
          <label class="field"><span>Program</span><select name="service">${opt('', 'Select a program')}${services.items.map((s) => opt(s.slug, s.name))}</select></label>
          <label class="field"><span>Equipment and site</span><textarea name="support_scope" rows="3" placeholder="Unit types and counts, site, what you want to look at"></textarea></label>
        </div>

        <div class="field-row">
          <label class="field"><span>Intended application</span><input name="application" placeholder="e.g. haul trucks on laterite haul road"></label>
          <label class="field"><span>Required by</span><input name="required_date" type="date"></label>
        </div>
        <label class="field"><span>Notes</span><textarea name="notes" rows="4" placeholder="Current product, OEM requirement, delivery terms, vendor registration needs"></textarea></label>
        <label class="field file-field"><span>Attachment: RFQ list, photos of sidewall or label</span><input name="attachment" type="file" accept=".pdf,.xlsx,.xls,.csv,.jpg,.jpeg,.png" data-file><small>PDF, Excel, CSV, JPG or PNG, up to 10 MB.</small></label>
      </fieldset>

      <fieldset>
        <legend><span class="mono">3</span> Send</legend>
        <label class="check consent"><input type="checkbox" name="consent" required><span>CPH may use these details to respond to this request and contact me about it. ${C.review('Privacy notice, retention period and lead handling to be approved before go-live.')}</span></label>
        <div class="form-errors" role="alert" data-errors hidden></div>
        <button class="btn btn-primary btn-lg" type="submit"><span>Review request</span>${C.icon('arrow')}</button>
      </fieldset>

      <div class="rfq-result" data-result hidden tabindex="-1">
        <h2>Your request has not been sent yet</h2>
        <p>This website is not connected to CPH’s enquiry system yet. Send the request by email: the button opens your email program with the summary below filled in. Attach any files there.</p>
        <pre class="rfq-summary mono" data-summary></pre>
        <div class="actions">
          <a class="btn btn-primary" data-mailto href="#"><span>Send by email</span>${C.icon('mail')}</a>
          <button type="button" class="btn btn-secondary" data-copy><span>Copy summary</span></button>
          <button type="button" class="btn btn-ghost" data-edit><span>Edit request</span></button>
        </div>
        ${C.reviewBlock('Connect the lead endpoint (routing by location and category, acknowledgement email, RFQ ID) once the owner approves routing. Until then the form only prepares an email.', 'Integration')}
      </div>
    </form>

    <aside class="rfq-aside">
      <section>
        <h2>For procurement teams</h2>
        <dl class="covers compact">
          <div><dt>Pricing</dt><dd>By quotation only. Commercial terms and delivery are agreed per quotation.</dd></div>
          <div><dt>Technical documents</dt><dd>TDS and SDS for quoted products, where available from the manufacturer.</dd></div>
          <div><dt>Vendor registration</dt><dd>Send your vendor registration requirements with the request. ${C.review('Confirm which company documents (NIB, NPWP, distributor letters, certificates) can be provided and in what form.')}</dd></div>
          <div><dt>Delivery</dt><dd>Fulfilling location and estimated date confirmed in the quotation.</dd></div>
        </dl>
      </section>
      <section>
        <h2>What happens next</h2>
        <ol class="workflow compact" role="list">
          <li><strong>Review</strong><span>A sales team member checks the request and asks for anything missing.</span></li>
          <li><strong>Product confirmation</strong><span>Options and availability are confirmed against your specification.</span></li>
          <li><strong>Quotation</strong><span>Price, pack or size, delivery point and terms in writing.</span></li>
        </ol>
      </section>
      <section>
        <h2>Prefer email?</h2>
        <p class="mono"><a href="mailto:${site.company.email.value}">${site.company.email.value}</a></p>
        ${C.review(site.company.phone.note)}
      </section>
    </aside>
  </div>
</section>
<script type="application/json" id="rfq-config">${raw(JSON.stringify(config).replace(/</g, '\\u003c'))}</script>
`;
  return { path: 'request-a-quote/', html: page({ title: 'Request a quotation', description: 'Send a request for quotation for tires, lubricants, grease, batteries or technical support to PT Catur Putraharmonis.', path: 'request-a-quote/', section: 'rfq', body, scripts: ['rfq.js'], bodyClass: 'page-rfq' }) };
}

function contact() {
  const body = h`
${C.pageHead({ crumbs: [{ label: 'Contact', href: 'contact/' }], h1: 'Contact the CPH team', intro: 'For quotations, use the request form so the right team receives your details. For anything else, email us or contact the nearest location.' })}
<section class="section">
  <div class="wrap split">
    <div class="section-head">
      <h2>Head office</h2>
      <p class="mono">Jl. Prof. Ir. Sutami No. 12 (Tol)<br>Makassar 90212, South Sulawesi</p>
      <p class="mono"><a href="mailto:${site.company.email.value}">${site.company.email.value}</a></p>
      ${C.review(site.company.phone.note)}
      <div class="actions">${C.btn('Request a quote', ctx.url('request-a-quote/'))}</div>
    </div>
    <ul class="branch-lines" role="list">${branches.map((b) => h`<li><a href="${ctx.url(`distribution/${b.slug}/`)}"><strong>${b.city}</strong><span class="mono">${b.address.join(', ')}</span>${C.icon('arrow')}</a></li>`)}</ul>
  </div>
</section>
`;
  return { path: 'contact/', html: page({ title: 'Contact', description: 'Contact PT Catur Putraharmonis in Makassar, Kendari, Palu, Morowali or Jakarta.', path: 'contact/', section: 'contact', body }) };
}

module.exports = () => [rfq(), contact()];
