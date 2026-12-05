// Reusable view components. All return Raw HTML via h``.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const brands = require('../data/brands');

const brandName = (slug) => (brands.find((b) => b.slug === slug) || { name: slug }).name;

// ---------- Icons: authored SVG, 24px grid, 1.75 stroke ----------
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="2.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.2"/>',
  mail: '<path d="M3.5 6.5h17v11h-17z"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
  camera: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
};
const icon = (name, cls = '') => raw(`<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${ICONS[name]}</svg>`);

// ---------- Review markers (mockup only) ----------
// visible(item): true when the item may appear in the current build.
const visible = (item) => {
  if (!item || typeof item !== 'object') return true;
  if (item.publish === 'hold') return false;
  if (!item.status || item.status === 'confirmed') return true;
  return ctx.review;
};
// review(note): inline "To confirm" marker. Renders nothing in production.
const review = (note, label = 'To confirm') => (ctx.review && note
  ? h`<span class="review" tabindex="0"><span class="review-tag">${label}</span><span class="review-note">${note}</span></span>`
  : '');
const reviewBlock = (note, label = 'To confirm') => (ctx.review && note
  ? h`<p class="review-block"><span class="review-tag">${label}</span> ${note}</p>`
  : '');
const statusMark = (item) => (item && item.status && item.status !== 'confirmed'
  ? review(item.note || (item.status === 'proposal' ? 'Proposed, not yet an approved offer.' : 'Awaiting owner confirmation.'), item.status === 'proposal' ? 'Proposal' : 'To confirm')
  : '');

// ---------- Media ----------
const img = (src, alt, opts = {}) => h`<img src="${ctx.asset('img/' + src)}" alt="${alt}"${raw(opts.eager ? ' fetchpriority="high"' : ' loading="lazy"')} decoding="async"${raw(opts.cls ? ` class="${opts.cls}"` : '')}>`;

const figure = (photo, opts = {}) => h`<figure class="photo ${opts.cls || ''}">
  ${img(photo.src, photo.alt, opts)}
  ${opts.caption ? h`<figcaption>${opts.caption}</figcaption>` : ''}
</figure>`;

// Marked slot for photography that does not exist yet.
const photoSlot = (needed, cls = '') => h`<figure class="photo-slot ${cls}" role="img" aria-label="Photo to be supplied: ${needed}">
  <div class="photo-slot-inner">${icon('camera')}<p><strong>Photo to be supplied</strong>${needed}</p></div>
</figure>`;

// ---------- Navigation helpers ----------
const crumbs = (items) => h`<nav class="crumbs" aria-label="Breadcrumb"><ol>
  <li><a href="${ctx.url('')}">Home</a></li>
  ${items.map((c, i) => (i === items.length - 1 ? h`<li aria-current="page">${c.label}</li>` : h`<li><a href="${ctx.url(c.href)}">${c.label}</a></li>`))}
</ol></nav>`;

const subnav = (label, items, current) => h`<nav class="subnav" aria-label="${label}"><div class="wrap"><ul>
  ${items.map((it) => h`<li><a href="${ctx.url(it.href)}"${raw(it.key === current ? ' aria-current="page"' : '')}>${it.label}</a></li>`)}
</ul></div></nav>`;

const btn = (label, href, kind = 'primary', ic = 'arrow') => h`<a class="btn btn-${kind}" href="${href}"><span>${label}</span>${ic ? icon(ic) : ''}</a>`;

// ---------- Page head ----------
const pageHead = ({ crumbs: c, h1, intro, aside, photo, cls }) => h`<header class="page-head ${cls || ''} ${photo ? 'has-photo' : ''}">
  <div class="wrap page-head-grid">
    <div class="page-head-text">
      ${c ? crumbs(c) : ''}
      <h1>${h1}</h1>
      ${intro ? h`<p class="lede">${intro}</p>` : ''}
      ${aside || ''}
    </div>
    ${photo ? figure(photo, { cls: 'page-head-photo', eager: true }) : ''}
  </div>
</header>`;

// ---------- Products ----------
const productUrl = (p) => ctx.url(`products/${p.category}/${p.slug}/`);

const addToRfq = (p, cls = '') => h`<button type="button" class="btn-add ${cls}" data-rfq-add data-id="${p.id}" data-model="${p.model}" data-brand="${brandName(p.brand)}" data-category="${p.category}" aria-pressed="false">
  <span class="when-off">${icon('plus')}Add to RFQ list</span><span class="when-on">${icon('check')}In RFQ list</span>
</button>`;

// Stock-list row: the primary way products are listed across the site.
const productRow = (p, opts = {}) => h`<li class="stock-row" data-product="${p.id}">
  <a class="stock-model" href="${productUrl(p)}"><span class="code">${p.model}</span></a>
  <span class="stock-brand">${brandName(p.brand)}</span>
  <span class="stock-app">${p.applicationLabel}</span>
  ${opts.noAdd ? '' : addToRfq(p, 'btn-add-sm')}
</li>`;

const productList = (items, opts = {}) => h`<ul class="stock-list" role="list">${items.map((p) => productRow(p, opts))}</ul>`;

// Ruled two-column specification table (the "drum label").
const LABELS = {
  construction: 'Construction', size_range: 'Sizes', tread_pattern: 'Pattern', ply_rating: 'Ply rating', load_index: 'Load index', speed_symbol: 'Speed symbol', tread_depth_mm: 'Tread depth (mm)', tube_type: 'Tube type',
  product_type: 'Product type', viscosity_grades: 'Viscosity grades', api_acea: 'API / ACEA', oem_approvals: 'OEM approvals', base_oil: 'Base oil', packaging: 'Packaging',
  nlgi: 'NLGI grade', thickener: 'Thickener', operating_temperature: 'Operating temperature',
  voltage: 'Voltage', capacity_ah: 'Capacity (Ah)', cca: 'Cold cranking amps', terminal_layout: 'Terminal layout', technology: 'Technology',
};
const specTable = (spec) => h`<table class="spec">
  <tbody>${Object.entries(spec).map(([k, v]) => h`<tr><th scope="row">${LABELS[k] || k}</th><td>${v === null || v === undefined ? h`<span class="on-request">On request</span>` : v}</td></tr>`)}</tbody>
</table>`;

// ---------- RFQ band ----------
const rfqBand = ({ title, text, query } = {}) => h`<section class="rfq-band" aria-labelledby="rfq-band-h">
  <div class="wrap rfq-band-grid">
    <h2 id="rfq-band-h">${title || 'Send us your requirement'}</h2>
    <div>
      <p>${text || 'Product, size or specification, quantity, site location and required date. A CPH sales team member reviews each request and replies with a quotation or questions.'}</p>
      <div class="rfq-band-actions">
        ${btn('Request a quote', ctx.url('request-a-quote/' + (query ? '?' + query : '')), 'light')}
        <a class="link-light" href="mailto:support@catur-putraharmonis.com">support@catur-putraharmonis.com</a>
      </div>
    </div>
  </div>
</section>`;

const sectionHead = (title, opts = {}) => h`<div class="section-head ${opts.cls || ''}">
  <h2${raw(opts.id ? ` id="${opts.id}"` : '')}>${title}</h2>
  ${opts.text ? h`<p>${opts.text}</p>` : ''}
  ${opts.link ? h`<a class="link-arrow" href="${opts.link.href}">${opts.link.label}${icon('arrow')}</a>` : ''}
</div>`;

module.exports = {
  icon, visible, review, reviewBlock, statusMark, img, figure, photoSlot, crumbs, subnav, btn, pageHead,
  productUrl, productRow, productList, addToRfq, specTable, rfqBand, sectionHead, brandName,
};
