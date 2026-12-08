// One product page: the whole catalog as a filterable list. Each row opens in place
// to show applications, catalog notes, the specification and the RFQ actions.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const categories = require('../data/categories');
const products = require('../data/products');
const industries = require('../data/industries');

const LABELS = {
  construction: 'Construction', size_range: 'Sizes', tread_pattern: 'Pattern', ply_rating: 'Ply rating', load_index: 'Load index', speed_symbol: 'Speed symbol', tread_depth_mm: 'Tread depth', tube_type: 'Tube type',
  product_type: 'Type', viscosity_grades: 'Viscosity grades', api_acea: 'API / ACEA', oem_approvals: 'Approvals', base_oil: 'Base oil', packaging: 'Packs',
  nlgi: 'NLGI grade', thickener: 'Thickener', operating_temperature: 'Temperature range',
  voltage: 'Voltage', capacity_ah: 'Capacity', cca: 'Cold cranking amps', terminal_layout: 'Terminal layout', technology: 'Technology',
};
const groupName = (p) => (categories.find((c) => c.slug === p.category).groups.find((g) => g.key === p.group) || {}).name || '';
const indShort = (s) => (industries.find((i) => i.slug === s) || { short: s }).short;

module.exports = function productsPage() {
  const items = products.filter(C.visible);
  const brandsUsed = [...new Set(items.map((p) => p.brand))];

  const row = (p) => {
    const spec = { ...p.spec };
    if (p.sizes) spec.size_range = p.sizes.join(', ');
    const known = Object.entries(spec).filter(([, v]) => v);
    const unknown = Object.entries(spec).filter(([, v]) => !v).map(([k]) => LABELS[k] || k);
    return h`<li class="pf-item" id="${p.slug}" data-category="${p.category}" data-brand="${p.brand}" data-industries="${p.industries.join('|')}" data-text="${[p.model, C.brandName(p.brand), p.applicationLabel, groupName(p), p.tags.join(' ')].join(' ').toLowerCase()}">
  <details>
    <summary>
      <span class="pf-model">${p.model}</span>
      <span class="pf-brand">${C.brandName(p.brand)}</span>
      <span class="pf-app">${p.applicationLabel}</span>
      <svg class="pf-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
    </summary>
    <div class="pf-body">
      <div class="pf-col">
        <p class="pf-group">${groupName(p)}</p>
        ${p.applications.length ? h`<h3>Used for</h3><ul class="pf-list">${p.applications.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
        ${p.features.length ? h`<h3>From the catalog</h3><ul class="pf-list">${p.features.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
        ${!p.applications.length && !p.features.length ? h`<p>Sizes and the full description come from the manufacturer’s data with your quotation.</p>` : ''}
        ${p.withheld ? h`<p class="t-small muted">The maker publishes performance figures for this product. We send them with the data sheet, next to the test conditions they come from.</p>` : ''}
      </div>
      <div class="pf-col">
        ${known.length ? h`<dl class="pf-spec">${known.map(([k, v]) => h`<div><dt>${LABELS[k] || k}</dt><dd>${v}</dd></div>`)}</dl>` : ''}
        <p class="t-small muted">On request: ${unknown.join(', ').toLowerCase()}, data sheet${p.category === 'tires' ? '' : ' and safety data sheet'}.</p>
        ${p.industries.length ? h`<p class="t-small">Industries: ${p.industries.map(indShort).join(', ')}</p>` : ''}
        <div class="btn-row">
          <button type="button" class="btn btn--secondary btn-add" data-rfq-add data-id="${p.id}" data-model="${p.model}" data-brand="${C.brandName(p.brand)}" data-category="${p.category}" aria-pressed="false"><span class="when-off">Add to RFQ list</span><span class="when-on">In your RFQ list</span></button>
          <a class="link" href="${ctx.url(`request-a-quote/?product=${encodeURIComponent(p.id)}`)}">Request a quote for ${p.model}</a>
        </div>
        <p class="t-small muted">Katalog CPH, page ${p.source.page} ${C.review(p.source.note, 'Verify')}</p>
      </div>
    </div>
  </details>
</li>`;
  };

  const body = h`
<section class="section pf-head" aria-labelledby="pf-h">
  <div class="wrap">
    <div class="section-head section-head--row">
      <h1 id="pf-h">Product finder</h1>
      <p>${items.length} models from the CPH catalog. Open a row for its uses and specification, then add it to your RFQ list. A listing is not a stock promise: availability comes with the quotation. Car, motorcycle and light-truck tyres for shops are in the <a href="${ctx.url('dunlop-falken/')}">Dunlop &amp; Falken range</a>.</p>
    </div>
    <div class="pf-filters" data-finder-controls>
      <div class="pf-cats" role="group" aria-label="Category">
        <button type="button" data-cat="" aria-pressed="true">All <span>${items.length}</span></button>
        ${categories.map((c) => h`<button type="button" data-cat="${c.slug}" aria-pressed="false">${c.name} <span>${items.filter((p) => p.category === c.slug).length}</span></button>`)}
      </div>
      <div class="pf-selects">
        <div class="field"><label for="pf-q">Search</label><input id="pf-q" type="search" placeholder="MS401, Delvac, bucket pins" autocomplete="off" data-q></div>
        <div class="field"><label for="pf-brand">Brand</label><select id="pf-brand" data-brand-select><option value="">All brands</option>${brandsUsed.map((b) => h`<option value="${b}">${C.brandName(b)}</option>`)}</select></div>
        <div class="field"><label for="pf-ind">Industry</label><select id="pf-ind" data-ind-select><option value="">All industries</option>${industries.map((i) => h`<option value="${i.slug}">${i.name}</option>`)}</select></div>
      </div>
    </div>
  </div>
</section>
<section class="section pf-results" aria-label="Products">
  <div class="wrap">
    <p class="pf-count" role="status" data-count>${items.length} models</p>
    <ul class="pf" role="list" data-list>${items.map(row)}</ul>
    <div class="pf-empty" data-empty hidden>
      <h2>No catalog model matches</h2>
      <p>The catalog does not list everything we can source. Send the size or specification and we will check.</p>
      <a class="btn btn--primary" href="${ctx.url('request-a-quote/')}">Send a specification</a>
    </div>
  </div>
</section>
`;
  return [{
    path: 'products/',
    html: page({ title: 'Product finder: tires, lubricants, grease and batteries | CPH', description: 'Search Hankook, Westlake, Maxam, Dunlop tires, Mobil lubricants and greases, GS Astra and Incoe batteries from the CPH catalog. Request a quotation.', path: 'products/', section: 'products', body, scripts: ['finder.js'] }),
  }];
};
