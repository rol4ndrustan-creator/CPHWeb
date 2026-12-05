// Catalog (grid/list, category-specific filters, compare) and product detail pages.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');
const categories = require('../../data/categories.json');
const industries = require('../../data/industries.json');
const sources = require('../../data/sources.json');

// Facets per category. A facet is shown only when it has two or more values and
// covers at least half the products in that category (data-population rule).
const FACETS = {
  all: ['category', 'brand', 'industry'],
  tires: ['brand', 'construction', 'terrain', 'vehicle', 'industry'],
  lubricants: ['brand', 'type', 'viscosity', 'base', 'industry'],
  grease: ['brand', 'type', 'thickener', 'industry'],
  batteries: ['brand', 'series'],
};
const valueOf = (p, f) => {
  if (f === 'category') return [p.category];
  if (f === 'brand') return [p.brand];
  if (f === 'industry') return p.industries;
  const v = p.facets[f];
  return v ? [v] : [];
};
const facetLabel = (f, v) => {
  if (f === 'category') return L(categories.find((c) => c.slug === v).name);
  if (f === 'brand') return C.brandName(v);
  if (f === 'industry') return L(industries.find((i) => i.slug === v).name);
  try { return t(`v.${v}`); } catch (e) { return v; }
};
const facetTitle = (f) => t({ category: 'f.category', brand: 'f.brand', industry: 'f.industry', construction: 'f.construction', terrain: 'f.terrain', vehicle: 'f.vehicle', type: 'f.type', viscosity: 'f.viscosity', base: 'f.base', thickener: 'f.thickener', series: 'f.series' }[f]);

function facetBlock(scope) {
  const items = scope === 'all' ? products : products.filter((p) => p.category === scope);
  return FACETS[scope].map((f) => {
    const counts = {};
    let covered = 0;
    items.forEach((p) => { const vs = valueOf(p, f); if (vs.length) covered++; vs.forEach((v) => { counts[v] = (counts[v] || 0) + 1; }); });
    const vals = Object.keys(counts);
    if (vals.length < 2 || covered / items.length < 0.5) return '';
    return h`<fieldset class="facet" data-facet="${f}" data-scope="${scope}">
      <legend>${facetTitle(f)}</legend>
      ${vals.sort((a, b) => counts[b] - counts[a]).map((v) => h`<label class="chk"><input type="checkbox" name="${f}" value="${v}"><span>${facetLabel(f, v)}</span><small>${counts[v]}</small></label>`)}
    </fieldset>`;
  });
}

function catalog() {
  const scopes = ['all', ...categories.map((c) => c.slug)];
  const body = h`
<header class="ph ph-compact"><div class="wrap ph-inner">
  ${C.crumbs([{ label: t('nav.products'), href: 'products/' }])}
  <h1>${t('catalog.title')}</h1>
  <p class="lede">${t('catalog.intro')} ${t('catalog.notStock')}</p>
</div></header>
<section class="catalog" data-catalog>
  <div class="wrap">
    <div class="cat-tabs" role="tablist" aria-label="${t('f.category')}">
      ${scopes.map((s) => h`<button type="button" role="tab" data-cat="${s === 'all' ? '' : s}" aria-selected="${s === 'all' ? 'true' : 'false'}">${s === 'all' ? t('cat.all') : L(categories.find((c) => c.slug === s).name)}<small>${s === 'all' ? products.length : products.filter((p) => p.category === s).length}</small></button>`)}
    </div>
    <div class="cat-layout">
      <aside class="cat-filters" id="filters" aria-label="${t('btn.filters')}" data-filters>
        <div class="cf-head"><h2>${t('btn.filters')}</h2><button type="button" class="link" data-clear>${t('btn.clear')}</button><button type="button" class="cf-close" data-filters-close aria-label="${t('nav.close')}">${C.icon('close')}</button></div>
        ${scopes.map((s) => h`<div class="facet-set" data-set="${s}"${s === 'all' ? '' : raw(' hidden')}>${facetBlock(s)}</div>`)}
        <button type="button" class="btn btn-primary cf-apply" data-filters-close>${t('btn.applyFilters')}</button>
      </aside>
      <div class="cat-main">
        <div class="cat-bar">
          <div class="search"><label class="sr-only" for="cq">${t('catalog.search')}</label>${C.icon('search')}<input id="cq" type="search" placeholder="${t('catalog.search')}" autocomplete="off" data-q></div>
          <button type="button" class="btn btn-ghost cf-open" data-filters-open aria-controls="filters">${C.icon('filter')}<span>${t('btn.filters')}</span><small data-active></small></button>
          <p class="cat-count" role="status" data-count>${t('catalog.count', { n: products.length })}</p>
          <div class="view-toggle" role="group" aria-label="View">
            <button type="button" data-view="grid" aria-pressed="true" title="${t('btn.grid')}">${C.icon('grid')}<span class="sr-only">${t('btn.grid')}</span></button>
            <button type="button" data-view="list" aria-pressed="false" title="${t('btn.list')}">${C.icon('list')}<span class="sr-only">${t('btn.list')}</span></button>
          </div>
        </div>
        <div class="pgrid" data-grid>
          ${products.map((p) => raw(String(C.productCard(p)).replace('<article class="pc"', `<article class="pc" data-category="${p.category}" data-f='${JSON.stringify({ brand: [p.brand], industry: p.industries, category: [p.category], ...Object.fromEntries(Object.entries(p.facets).filter(([, v]) => v).map(([k, v]) => [k, [v]])) }).replace(/'/g, '&#39;')}' data-text="${[p.model, C.brandName(p.brand), L(p.label), C.groupName(p)].join(' ').toLowerCase().replace(/"/g, '')}"`)))}
        </div>
        <div class="empty" data-empty hidden>
          <h2>${t('catalog.empty')}</h2>
          <p>${t('catalog.emptyHelp')}</p>
          ${C.waBtn(t('wa.availability'), wa.link([t('msg.hello'), t('msg.availability'), '', `${t('msg.page')}: ${ctx.abs('products/')}`]))}
        </div>
      </div>
    </div>
  </div>
  <div class="cmp-tray" data-cmp-tray data-tpl="${t('cmp.tray')}" hidden><div class="wrap"><p data-cmp-count></p><div class="cmp-tray-act"><button type="button" class="link" data-cmp-clear>${t('btn.clear')}</button><a class="btn btn-primary" data-cmp-open href="${ctx.url('tools/compare/')}">${t('btn.compareOpen')}</a></div></div></div>
</section>`;
  return { path: 'products/', html: page({ title: t('catalog.title'), description: t('catalog.intro'), path: 'products/', section: 'products', body, scripts: ['catalog.js'], bundle: true }) };
}

function detail(p) {
  const path = `products/${p.category}/${p.slug}/`;
  const cat = categories.find((c) => c.slug === p.category);
  const brand = C.brandName(p.brand);
  const related = products.filter((x) => x.category === p.category && x.group === p.group && x.id !== p.id).slice(0, 4);
  const tds = p.tds && sources.find((s) => s.id === p.tds);
  const apps = L(p.applications); const feats = L(p.features);
  const crumbsArr = [{ label: t('nav.products'), href: 'products/' }, { label: L(cat.name), href: `products/?category=${cat.slug}` }, { label: p.model, href: path }];
  const body = h`
<section class="pd-top">
  <div class="wrap">
    ${C.crumbs(crumbsArr)}
    <div class="pd-grid">
      <div class="pd-visual">${C.productVisual(p, 'large')}</div>
      <div class="pd-info">
        <p class="pd-brand">${brand} <span>${C.groupName(p)}</span></p>
        <h1 class="pd-title">${p.model}</h1>
        <p class="lede">${L(p.label)}</p>
        <table class="spec">
          <caption>${t('spec.title')}</caption>
          <tbody>
            <tr><th scope="row">${t('spec.application')}</th><td>${L(p.label)}</td></tr>
            ${p.specs.map((s) => h`<tr><th scope="row">${t('spec.' + s.key)}</th><td>${C.specValue(s)}</td></tr>`)}
          </tbody>
        </table>
        <p class="small">${t('spec.onRequestList')}</p>
        <div class="actions">
          ${C.waBtn(t('wa.quote'), wa.msg.product(p, brand, path))}
          ${C.waBtn(t('wa.availability'), wa.msg.product(p, brand, path, 'availability'), 'ghost')}
          <button type="button" class="btn btn-ghost cmp-toggle" data-compare="${p.id}" data-category="${p.category}" aria-pressed="false">${C.icon('plus')}<span class="when-off">${t('btn.compareAdd')}</span><span class="when-on">${t('btn.compareOn')}</span></button>
        </div>
        <p class="small muted">${t('wa.note')}</p>
      </div>
    </div>
  </div>
</section>
<section class="sec pd-body">
  <div class="wrap pd-cols">
    <div>
      ${apps.length ? h`<h2>${t('pd.uses')}</h2><ul class="ticks">${apps.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
      ${feats.length ? h`<h2>${t('pd.features')}</h2><ul class="ticks">${feats.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
      ${!apps.length && !feats.length ? h`<p class="lede">${t('pd.noDetails')}</p>` : ''}
      ${p.withheld ? h`<p class="note">${t('spec.withheld')}</p>` : ''}
    </div>
    <aside>
      <h2>${t('pd.docs')}</h2>
      <ul class="docs">
        ${tds && tds.url ? h`<li><a href="${tds.url}" target="_blank" rel="noopener">${C.icon('doc')}<span>${t('spec.tds')}<small>${tds.title}</small></span>${C.icon('ext')}</a></li>` : ''}
        <li><span class="doc-req">${C.icon('doc')}<span>${t('pd.docsRequest')}</span></span></li>
      </ul>
      <p class="small muted">${t('spec.source')}: ${t('spec.catalog', { p: p.source.page })}</p>
      ${p.industries.length ? h`<h2>${t('pd.industries')}</h2><ul class="chips">${p.industries.map((i) => h`<li><a href="${ctx.url(`industries/${i}/`)}">${L(industries.find((x) => x.slug === i).name)}</a></li>`)}</ul>` : ''}
    </aside>
  </div>
</section>
${related.length ? h`<section class="sec alt"><div class="wrap">${C.sectionHead(t('pd.related'))}<div class="pgrid pgrid-4">${related.map((r) => C.productCard(r))}</div></div></section>` : ''}
<div class="cmp-tray" data-cmp-tray data-tpl="${t('cmp.tray')}" hidden><div class="wrap"><p data-cmp-count></p><div class="cmp-tray-act"><button type="button" class="link" data-cmp-clear>${t('btn.clear')}</button><a class="btn btn-primary" data-cmp-open href="${ctx.url('tools/compare/')}">${t('btn.compareOpen')}</a></div></div></div>`;
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ label: t('nav.home'), href: '' }, ...crumbsArr].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: ctx.abs(c.href) })) };
  return { path, html: page({ title: `${brand} ${p.model}`, description: `${brand} ${p.model}: ${L(p.label)}. ${t('catalog.notStock')}`, path, section: 'products', body, scripts: ['catalog.js'], jsonld: [ld] }) };
}

module.exports = () => [catalog(), ...products.map(detail)];
