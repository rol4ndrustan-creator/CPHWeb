const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const site = require('../data/site');
const categories = require('../data/categories');
const products = require('../data/products');
const brands = require('../data/brands');
const industries = require('../data/industries');
const services = require('../data/services');
const branches = require('../data/branches');
const references = require('../data/references');
const { networkDiagram } = require('./shared');

module.exports = function home() {
  const live = products.filter(C.visible);
  const catBrands = (slug) => [...new Set(live.filter((p) => p.category === slug).map((p) => C.brandName(p.brand)))];

  const body = h`
<section class="home-open">
  <div class="home-open-grid">
    <div class="home-open-text">
      <h1>Tires and lubricants for fleet and industrial operations.</h1>
      <p class="lede">PT Catur Putraharmonis supplies tires, lubricants, grease and related products for business operations. Founded as a workshop in Makassar in 1972, CPH has developed a distribution network across Sulawesi and Jakarta.</p>
      <div class="actions">
        ${C.btn('Request a quote', ctx.url('request-a-quote/'))}
        ${C.btn('Browse products', ctx.url('products/'), 'secondary', null)}
      </div>
    </div>
    <figure class="home-open-photo">
      ${C.img('makassar-drum-aisle.jpg', 'Red lubricant drums racked three levels high along a central aisle in the CPH Makassar warehouse', { eager: true })}
      <figcaption><span class="mono">Makassar warehouse</span> Jl. Prof. Ir. Sutami No. 12</figcaption>
    </figure>
  </div>
  <div class="wrap"><dl class="ledger-head" aria-label="Company summary">
    <div><dt>Origin</dt><dd>Makassar, 1972</dd></div>
    <div><dt>Locations</dt><dd>Makassar · Kendari · Palu · Morowali · Jakarta</dd></div>
    <div><dt>Supplies</dt><dd>Tires · Lubricants · Grease · Batteries</dd></div>
    <div><dt>Pricing</dt><dd>By quotation</dd></div>
  </dl></div>
</section>

<section class="section home-products" aria-labelledby="h-products">
  <div class="wrap split">
    ${C.sectionHead('What we supply', { id: 'h-products', text: 'Tires and lubricants lead. Grease and batteries are supplied alongside them, mostly to the same fleets. Every model in the catalog has a page; quotations confirm size, pack and availability.', link: { href: ctx.url('products/'), label: 'Open the product finder' } })}
    <div>
      <form class="finder-quick" action="${ctx.url('products/')}" method="get" role="search">
        <label for="q-home">Search by model, size or product</label>
        <div class="finder-quick-row">
          <input id="q-home" name="q" type="search" placeholder="e.g. MS401, Delvac, XHP 462" autocomplete="off">
          <button class="btn btn-primary" type="submit"><span>Search</span>${C.icon('search')}</button>
        </div>
      </form>
      <ol class="category-index" role="list">
        ${categories.map((c) => h`<li>
          <a href="${ctx.url(`products/${c.slug}/`)}">
            <span class="ci-name">${c.name}</span>
            <span class="ci-brands mono">${catBrands(c.slug).join(' / ')}</span>
            <span class="ci-count">${live.filter((p) => p.category === c.slug).length} catalog entries</span>
            ${C.icon('arrow', 'ci-arrow')}
          </a>
        </li>`)}
      </ol>
      ${C.reviewBlock(categories.conditional.map((c) => `${c.name}: ${c.note}`).join(' '), 'Not yet listed')}
    </div>
  </div>
</section>

<section class="section section-stone home-industries" aria-labelledby="h-ind">
  <div class="wrap">
    ${C.sectionHead('Industries', { id: 'h-ind', text: 'Each industry page lists what to include in a request, the catalog products that fit, and the nearest branches.', link: { href: ctx.url('industries/'), label: 'All industries' } })}
    <ul class="industry-index" role="list">
      ${industries.map((i) => h`<li><a href="${ctx.url(`industries/${i.slug}/`)}"><span class="ii-name">${i.name}</span><span class="ii-text">${i.problem.split('. ')[0]}.</span></a></li>`)}
    </ul>
  </div>
</section>

<section class="section home-support" aria-labelledby="h-sup">
  <div class="wrap support-grid">
    <figure class="photo support-photo">
      ${C.img('kendari-tire-racks.jpg', 'Truck tires stored on high racks in the CPH Kendari warehouse')}
      <figcaption><span class="mono">Kendari warehouse</span></figcaption>
    </figure>
    <div>
      <h2 id="h-sup">Tire monitoring, lubricant analysis and technical support ${C.review(services.scopeNote + ' Programs are proposed until the owner confirms scope by branch.', 'Proposal')}</h2>
      <p class="lede">CPH works with maintenance and procurement teams to review tire and lubricant condition, assess product requirements and define follow-up actions based on operating conditions. Program scope depends on equipment, location and customer needs.</p>
      <ol class="workflow" role="list">
        ${services.workflow.map((w) => h`<li><strong>${w.step}</strong><span>${w.text}</span></li>`)}
      </ol>
      <ul class="link-list" role="list">
        ${services.items.filter((s) => s.lead).map((s) => h`<li><a class="link-arrow" href="${ctx.url(`technical-support/${s.slug}/`)}">${s.name}${C.icon('arrow')}</a></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="section section-ink home-network" aria-labelledby="h-net">
  <div class="wrap network-grid">
    <div>
      <h2 id="h-net">Five locations, run from Makassar</h2>
      <p>Warehouses in Makassar, Kendari, Palu, Morowali and Jakarta. Ask our team which location fulfils your order and the expected delivery time for your site.</p>
      ${networkDiagram(branches)}
    </div>
    <ul class="branch-index" role="list">
      ${branches.map((b) => h`<li>
        <a href="${ctx.url(`distribution/${b.slug}/`)}">
          ${C.img(b.photos[0].src, b.photos[0].alt)}
          <span class="bi-city">${b.city}</span>
          <span class="bi-role">${b.role}</span>
          <span class="bi-area mono">${b.area.value ? `${b.area.value.toLocaleString('en-US')} m²` : 'Area not stated'}</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

${C.visible(references) ? h`<section class="section home-refs" aria-labelledby="h-refs">
  <div class="wrap split">
    ${C.sectionHead('Selected customer references', { id: 'h-refs', text: 'Companies named in CPH’s 2026 company profile, grouped by sector.', link: { href: ctx.url('about/customers/'), label: 'References by sector' } })}
    <div>
      ${C.reviewBlock(references.note)}
      <dl class="ref-sectors">
        ${references.sectors.map((s) => h`<div><dt>${s.name}</dt><dd>${s.items.map((i) => i.name).join(', ')}</dd></div>`)}
      </dl>
    </div>
  </div>
</section>` : ''}

${C.rfqBand()}
`;

  return [{
    path: '',
    html: page({
      title: 'Tire and Industrial Lubricant Supplier, Sulawesi | PT Catur Putraharmonis',
      description: 'CPH supplies tires, lubricants, grease and batteries for fleets, mining and industry from Makassar, Kendari, Palu, Morowali and Jakarta. Request a quotation.',
      path: '', section: 'home', body, bodyClass: 'page-home',
    }),
  }];
};
