const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const categories = require('../data/categories');
const products = require('../data/products');
const brands = require('../data/brands');
const industries = require('../data/industries');
const { breadcrumbLd } = require('./shared');

const live = () => products.filter(C.visible);
const catName = (slug) => categories.find((c) => c.slug === slug).name;
const groupName = (p) => (categories.find((c) => c.slug === p.category).groups.find((g) => g.key === p.group) || { name: '' }).name;
const indName = (slug) => (industries.find((i) => i.slug === slug) || { short: slug }).short;

const catNav = (current) => C.subnav('Product categories', [
  { key: 'all', label: 'All products', href: 'products/' },
  ...categories.map((c) => ({ key: c.slug, label: c.name, href: `products/${c.slug}/` })),
  { key: 'brands', label: 'Brands', href: 'products/brands/' },
], current);

// ---------------- Finder ----------------
function finder() {
  const items = live();
  const count = (fn) => items.filter(fn).length;
  const facet = (name, legend, options) => h`<fieldset class="facet" data-facet="${name}">
    <legend>${legend}</legend>
    ${options.map((o) => h`<label class="check"><input type="checkbox" name="${name}" value="${o.value}"><span>${o.label}</span><span class="facet-n mono">${o.n}</span></label>`)}
  </fieldset>`;

  const brandOpts = [...new Set(items.map((p) => p.brand))].map((b) => ({ value: b, label: C.brandName(b), n: count((p) => p.brand === b) }));
  const tagCounts = {};
  items.forEach((p) => p.tags.forEach((t) => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
  const tagOpts = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).map(([t, n]) => ({ value: t, label: t, n }));
  const typeOpts = [];
  categories.forEach((c) => c.groups.forEach((g) => { const n = count((p) => p.category === c.slug && p.group === g.key); if (n) typeOpts.push({ value: `${c.slug}:${g.key}`, label: g.name, n }); }));

  const row = (p) => h`<li class="stock-row finder-row" data-id="${p.id}" data-category="${p.category}" data-brand="${p.brand}" data-type="${p.category}:${p.group}" data-tags="${p.tags.join('|')}" data-industries="${p.industries.join('|')}" data-text="${[p.model, C.brandName(p.brand), p.applicationLabel, groupName(p), p.tags.join(' '), (p.sizes || []).join(' ')].join(' ').toLowerCase()}">
    <a class="stock-model" href="${C.productUrl(p)}"><span class="code">${p.model}</span></a>
    <span class="stock-brand">${C.brandName(p.brand)}</span>
    <span class="stock-cat">${catName(p.category)}</span>
    <span class="stock-app">${p.applicationLabel}${p.industries.length ? h`<span class="stock-ind">${p.industries.map(indName).join(', ')}</span>` : ''}</span>
    ${C.addToRfq(p, 'btn-add-sm')}
  </li>`;

  const body = h`
${C.pageHead({
    crumbs: [{ label: 'Products', href: 'products/' }],
    h1: 'Find the product for your unit',
    intro: 'Choose a category, filter by brand, construction or application, or search by model. If you do not see what you need, send the unit specification, operating condition and quantity. Our team reviews the request and confirms product options and availability.',
  })}
${catNav('all')}
<section class="section finder" data-finder>
  <div class="wrap finder-grid">
    <aside class="finder-rail" aria-label="Filters">
      <details class="rail-details" open data-rail>
        <summary>${C.icon('filter')}Filters <span class="mono" data-active-count></span></summary>
        <div class="rail-body">
          ${facet('category', 'Category', categories.map((c) => ({ value: c.slug, label: c.name, n: count((p) => p.category === c.slug) })))}
          ${facet('brand', 'Brand', brandOpts)}
          ${facet('type', 'Type and construction', typeOpts)}
          ${facet('industry', 'Industry', industries.map((i) => ({ value: i.slug, label: i.short, n: count((p) => p.industries.includes(i.slug)) })).filter((o) => o.n))}
          ${facet('tag', 'Application', tagOpts)}
          <button type="button" class="btn btn-ghost" data-clear>Clear all filters</button>
        </div>
      </details>
    </aside>
    <div class="finder-main">
      <div class="finder-bar" role="search">
        <label class="sr-only" for="q">Search products</label>
        <div class="search-field">${C.icon('search')}<input id="q" name="q" type="search" placeholder="Model, brand or application, e.g. MS401, Delvac, bucket pins" autocomplete="off" data-q></div>
        <p class="finder-count" aria-live="polite" data-count>${items.length} products</p>
      </div>
      <div class="stock-head" aria-hidden="true"><span>Model</span><span>Brand</span><span>Category</span><span>Application</span><span></span></div>
      <ul class="stock-list finder-list" role="list" data-list>${items.map(row)}</ul>
      <div class="finder-empty" hidden data-empty>
        <h2>No catalog entry matches</h2>
        <p>The catalog does not list everything CPH can source. Send the size or specification and our team will check.</p>
        ${C.btn('Send a specification', ctx.url('request-a-quote/'))}
      </div>
      <p class="finder-note">Listings come from the CPH product catalog. A listing does not confirm stock: availability, sizes and pack options are confirmed in the quotation.</p>
    </div>
  </div>
</section>
${C.rfqBand({ title: 'Not in the list?', text: 'Send the tire size, OEM lubricant specification or battery code with the unit it is for. The catalog does not cover every product CPH can supply.' })}
`;
  return { path: 'products/', html: page({ title: 'Product finder: tires, lubricants, grease, batteries', description: 'Search CPH catalog products by category, brand, construction, application and industry. Request a quotation for any model.', path: 'products/', section: 'products', body, scripts: ['finder.js'], jsonld: [breadcrumbLd([{ label: 'Products', href: 'products/' }])] }) };
}

// ---------------- Category ----------------
function category(c) {
  const items = live().filter((p) => p.category === c.slug);
  const relInd = industries.filter((i) => items.some((p) => p.industries.includes(i.slug)));
  const catBrands = brands.filter((b) => b.categories.includes(c.slug) && b.inRoster);
  const groups = c.groups.map((g) => ({ ...g, items: items.filter((p) => p.group === g.key) })).filter((g) => g.items.length);

  const body = h`
${C.pageHead({ crumbs: [{ label: 'Products', href: 'products/' }, { label: c.name, href: `products/${c.slug}/` }], h1: c.h1, intro: c.intro, photo: c.photo })}
${catNav(c.slug)}
<section class="section">
  <div class="wrap split">
    <div class="section-head">
      <h2>What to send us</h2>
      <p>These details let our team confirm the right product the first time.</p>
      ${C.btn(c.ask, ctx.url(`request-a-quote/?category=${c.slug}`))}
    </div>
    <div>
      <ul class="checklist" role="list">${c.sendUs.map((s) => h`<li>${C.icon('check')}<span>${s}</span></li>`)}</ul>
      ${c.profileSizes ? h`<div class="note-line"><h3>Sizes named in the company profile</h3><p class="mono sizes">${c.profileSizes.value.join('   ')}</p><p>${c.profileSizes.note}</p></div>` : ''}
      ${c.capacityRange && C.visible(c.capacityRange) ? h`<div class="note-line"><h3>Capacity range</h3><p class="mono sizes">${c.capacityRange.value}</p>${C.statusMark(c.capacityRange)}</div>` : ''}
    </div>
  </div>
</section>

<section class="section section-stone" aria-labelledby="h-models">
  <div class="wrap">
    ${C.sectionHead(`${c.name} in the CPH catalog`, { id: 'h-models', text: `${items.length} entries from ${[...new Set(items.map((p) => C.brandName(p.brand)))].join(', ')}. Open a model for applications, catalog features and documents.` })}
    ${groups.map((g) => h`<div class="group-block">
      <h3 class="group-title">${g.name} <span class="mono">${g.items.length}</span></h3>
      ${C.productList(g.items)}
    </div>`)}
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>Brands</h2><p>Brands in CPH’s current roster for this category. A listed brand is not a claim of authorised distributorship for every product family or territory.</p></div>
    <ul class="brand-line" role="list">${catBrands.map((b) => h`<li><span class="brand-name">${b.name}</span>${C.statusMark(b)}</li>`)}</ul>
  </div>
  ${relInd.length ? h`<div class="wrap split related">
    <div class="section-head"><h2>Used in</h2></div>
    <ul class="pill-links" role="list">${relInd.map((i) => h`<li><a href="${ctx.url(`industries/${i.slug}/`)}">${i.name}</a></li>`)}</ul>
  </div>` : ''}
</section>
${C.rfqBand({ query: `category=${c.slug}` })}
`;
  return { path: `products/${c.slug}/`, html: page({ title: `${c.name}: ${c.h1}`, description: c.intro, path: `products/${c.slug}/`, section: 'products', body, jsonld: [breadcrumbLd([{ label: 'Products', href: 'products/' }, { label: c.name, href: `products/${c.slug}/` }])] }) };
}

// ---------------- Product detail ----------------
function detail(p) {
  const c = categories.find((x) => x.slug === p.category);
  const brand = brands.find((b) => b.slug === p.brand);
  const related = live().filter((x) => x.category === p.category && x.group === p.group && x.id !== p.id);
  const crumbsArr = [{ label: 'Products', href: 'products/' }, { label: c.name, href: `products/${c.slug}/` }, { label: p.model, href: `products/${c.slug}/${p.slug}/` }];
  const spec = { ...p.spec };
  if (p.sizes) spec.size_range = p.sizes.join(', ');

  const body = h`
<header class="product-head">
  <div class="wrap">
    ${C.crumbs(crumbsArr)}
    <div class="product-head-grid">
      <div>
        <p class="product-brand">${brand.name}${brand.maker ? h` <span>(${brand.maker})</span>` : ''} ${C.statusMark(brand)}</p>
        <h1 class="product-title"><span class="code">${p.model}</span></h1>
        <p class="product-group">${groupName(p)}</p>
        <p class="lede">${p.applicationLabel}.</p>
      </div>
      <div class="product-actions">
        ${C.addToRfq(p)}
        ${C.btn('Request a quote for this model', ctx.url(`request-a-quote/?product=${encodeURIComponent(p.id)}`))}
        <p class="small">No public prices. Our team confirms specification, pack or size, and availability in the quotation.</p>
      </div>
    </div>
  </div>
</header>

<section class="section product-body">
  <div class="wrap product-grid">
    <div class="product-main">
      ${p.applications.length ? h`<h2>Applications</h2><ul class="plain-list" role="list">${p.applications.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
      ${p.features.length ? h`<h2>From the catalog</h2><ul class="plain-list" role="list">${p.features.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
      ${!p.applications.length && !p.features.length ? h`<h2>Details on request</h2><p>The catalog lists ${p.model} under ${groupName(p).toLowerCase()}. Sizes, ratings and the full description are confirmed from the manufacturer’s documentation with your quotation.</p>` : ''}
      ${p.withheld ? h`<p class="note">The manufacturer publishes performance figures for this product. We provide them with the technical data sheet so they can be read with the test conditions they come from.</p>` : ''}
      ${p.industries.length ? h`<h2>Industries</h2><ul class="pill-links" role="list">${p.industries.map((i) => h`<li><a href="${ctx.url(`industries/${i}/`)}">${indName(i)}</a></li>`)}</ul>` : ''}
    </div>
    <aside class="product-side">
      <h2>Specification</h2>
      ${C.specTable(spec)}
      <p class="small">Values marked “On request” are confirmed from the current manufacturer data sheet. We do not publish unverified figures.</p>
      <h2>Documents</h2>
      <ul class="doc-list" role="list">
        <li>${C.icon('doc')}<span>Technical data sheet (TDS)</span><span class="on-request">On request</span></li>
        <li>${C.icon('doc')}<span>${p.category === 'tires' ? 'Manufacturer size and load table' : 'Safety data sheet (SDS)'}</span><span class="on-request">On request</span></li>
      </ul>
      <p class="source mono">Source: ${p.source.doc}, p. ${p.source.page}</p>
      ${C.reviewBlock(p.source.note, 'Verify')}
    </aside>
  </div>
</section>

${related.length ? h`<section class="section section-stone" aria-labelledby="h-rel">
  <div class="wrap">
    ${C.sectionHead(`Other ${groupName(p).toLowerCase()}`, { id: 'h-rel' })}
    ${C.productList(related)}
  </div>
</section>` : ''}
${C.rfqBand({ query: `product=${encodeURIComponent(p.id)}` })}
`;
  return { path: `products/${c.slug}/${p.slug}/`, html: page({ title: `${p.model}, ${brand.name} ${c.singular}`, description: `${p.model} (${brand.name}): ${p.applicationLabel}. Catalog details, specification on request and quotation from PT Catur Putraharmonis.`, path: `products/${c.slug}/${p.slug}/`, section: 'products', body, jsonld: [breadcrumbLd(crumbsArr)] }) };
}

// ---------------- Brands ----------------
function brandsPage() {
  const items = live();
  const roster = brands.filter((b) => b.inRoster).filter(C.visible);
  const body = h`
${C.pageHead({ crumbs: [{ label: 'Products', href: 'products/' }, { label: 'Brands', href: 'products/brands/' }], h1: 'Brands CPH supplies', intro: 'The current brand roster. Brands with catalog entries link to their models; for the others, send the product and size you need and our team will confirm what can be supplied. Inclusion here does not mean CPH is the authorised distributor for every product family or territory of a brand.' })}
${catNav('brands')}
<section class="section">
  <div class="wrap">
    <table class="brand-table">
      <thead><tr><th scope="col">Brand</th><th scope="col">Category</th><th scope="col">Catalog entries</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
      <tbody>
        ${roster.map((b) => {
          const n = items.filter((p) => p.brand === b.slug).length;
          return h`<tr>
            <th scope="row"><span class="brand-name">${b.name}</span> ${C.statusMark(b)}</th>
            <td>${b.categories.length ? b.categories.map(catName).join(', ') : h`<span class="on-request">To be confirmed</span>`}</td>
            <td class="mono">${n || '—'}</td>
            <td>${n ? h`<a class="link-arrow" href="${ctx.url(`products/?brand=${b.slug}`)}">View models${C.icon('arrow')}</a>` : h`<a class="link-arrow" href="${ctx.url(`request-a-quote/?brand=${b.slug}`)}">Request a quote${C.icon('arrow')}</a>`}</td>
          </tr>`;
        })}
      </tbody>
    </table>
    ${C.reviewBlock('Brand logos are not shown until approved logo files and usage permission are confirmed. Confirm current principal letters and territory for each brand.')}
  </div>
</section>
${C.rfqBand()}
`;
  return { path: 'products/brands/', html: page({ title: 'Brands: Mobil, Hankook, Westlake, Maxam and more', description: 'Tire, lubricant, grease and battery brands supplied by PT Catur Putraharmonis.', path: 'products/brands/', section: 'products', body }) };
}

module.exports = function productsPages() {
  return [finder(), ...categories.map(category), ...live().map(detail), brandsPage()];
};
