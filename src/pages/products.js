// Catalogue, category landing pages and product detail pages.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page, catImg } = require('../lib/layout');
const { slimHead } = require('./shared');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');
const categories = require('../../data/categories.json');
const industries = require('../../data/industries.json');
const sources = require('../../data/sources.json');

// Facets per scope. A facet is shown only when it has two or more values and
// covers at least half the products in that scope (so filters never look empty).
const FACETS = {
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

function facets(scope, items) {
  return FACETS[scope].map((f) => {
    const counts = {};
    let covered = 0;
    items.forEach((p) => { const vs = valueOf(p, f); if (vs.length) covered++; vs.forEach((v) => { counts[v] = (counts[v] || 0) + 1; }); });
    const vals = Object.keys(counts);
    if (vals.length < 2 || covered / items.length < 0.5) return '';
    return h`<fieldset class="facet" data-facet="${f}">
      <legend>${t('f.' + f)}</legend>
      ${vals.sort((a, b) => counts[b] - counts[a]).map((v) => h`<label class="chk"><input type="checkbox" name="${f}" value="${v}"><span>${facetLabel(f, v)}</span><small>${counts[v]}</small></label>`)}
    </fieldset>`;
  });
}

// Packaging band (lubricants, Mobil grease). Sizes stated by CPH, 2026-12-13.
const PACKS = { lubricants: [['pail', '20 L'], ['drum', '208 L']], grease: [['pail', '16 kg'], ['drum', '180 kg']] };
const packFor = (p) => (p.category === 'lubricants' && !/coolant/.test(p.slug) ? PACKS.lubricants : p.category === 'grease' && p.brand === 'mobil' ? PACKS.grease : null);
const packText = (packs) => packs.map(([k, v]) => `${s('pack.' + k)} ${v}`).join(' · ');
const tabs = (current) => h`<nav class="cat-tabs" aria-label="${t('f.category')}">
  <a href="${ctx.url('products/')}"${current === 'all' ? raw(' aria-current="page"') : ''}>${t('cat.all')}</a>
  ${categories.map((c) => h`<a href="${ctx.url(`products/${c.slug}/`)}"${current === c.slug ? raw(' aria-current="page"') : ''}>${L(c.name)}</a>`)}
</nav>`;

// The filterable grid shared by the catalogue and each category page.
function browser(scope, items, path) {
  return h`<section class="sec" data-catalog><div class="wrap">
  ${tabs(scope)}
  <div class="cat-layout">
    <aside class="cat-filters" id="filters" aria-label="${t('btn.filters')}" data-filters>
      <div class="cf-head"><h2>${t('btn.filters')}</h2><button type="button" class="link" data-clear>${t('btn.clear')}</button><button type="button" class="cf-close" data-filters-close aria-label="${s('nav.close')}">${C.icon('close')}</button></div>
      ${facets(scope, items)}
      <button type="button" class="btn btn-red cf-apply" data-filters-close><span>${t('btn.applyFilters')}</span></button>
    </aside>
    <div>
      <div class="cat-bar">
        <div class="search"><label class="sr-only" for="cq">${t('catalog.search')}</label>${C.icon('search')}<input id="cq" type="search" placeholder="${t('catalog.search')}" autocomplete="off" data-q></div>
        <button type="button" class="btn btn-line cf-open" data-filters-open aria-controls="filters" aria-expanded="false">${C.icon('filter')}<span>${t('btn.filters')}</span><small data-active></small></button>
        <p class="cat-count" role="status" aria-live="polite" data-cat-count data-tpl="${t('catalog.count', { n: '{n}' })}"></p>
      </div>
      <div class="pgrid" data-grid data-all="${t('catalog.all', { n: '{n}' })}">${items.map((p) => C.productCard(p, { filterData: true }))}</div>
      <div class="empty" data-empty hidden>
        <h2 class="h-m">${t('catalog.empty')}</h2>
        <p class="muted">${t('catalog.emptyHelp')}</p>
        <p class="actions"><button type="button" class="btn btn-line" data-clear><span>${t('btn.clear')}</span></button>${C.waBtn(t('wa.availability'), wa.link([t('msg.hello'), t('msg.availability'), '', `${t('msg.page')}: ${ctx.pub(path)}`]), 'wa')}</p>
      </div>
      <p class="small muted" style="margin-top:20px">${t('catalog.notStock')}</p>
    </div>
  </div>
</div></section>`;
}

// products/: a dense grid; the chosen product shows its sizes, specs and WhatsApp button beside it (catalog.js).
const T = (en, id, zh) => ({ en, id, zh });
const PX = {
  lead: T('Pick a product to see its sizes and specifications. Our sales team confirms availability.', 'Pilih produk, lihat ukuran dan spesifikasinya. Ketersediaan dikonfirmasi oleh tim sales.', '选择产品即可查看规格和参数，供货情况由销售团队确认。'),
  kProd: T('products', 'produk', '款产品'), kBrand: T('brands', 'merek', '个品牌'), kCat: T('categories', 'kategori', '个类别'),
  search: T('Search size or type, e.g. 11.00R20', 'Cari ukuran atau tipe, mis. 11.00R20', '搜索规格或型号，如 11.00R20'),
  allInd: T('All industries', 'Semua industri', '全部行业'), sizes: T('Sizes', 'Ukuran', '规格'), rim: T('Rim', 'Pelek', '轮辋'), od: T('Outer diameter', 'Diameter luar', '外径'),
  wa: T('Ask on WhatsApp', 'Tanya via WhatsApp', 'WhatsApp 咨询'), brandPages: T('Brand pages', 'Halaman merek', '品牌页面'), more: T('{n} more', '{n} ukuran lain', '另有 {n} 种'),
};
const moreRows = (p) => {
  const z = p.sizes || []; const tb = p.tables && p.tables.find((x) => x.title === 'sizes' && x.rows.length === 1); const at = (k) => tb && tb.cols.includes(k) && tb.rows[0][tb.cols.indexOf(k)];
  const od = at('od');
  return [
    ...(z.length ? [[L(PX.sizes), h`${z.slice(0, 5).map((x) => h`<span>${x}</span>`)}${z.length > 5 ? h`<span class="muted">+ ${L(PX.more).replace('{n}', z.length - 5)}</span>` : ''}`]] : []),
    ...(at('rim') ? [[L(PX.rim), cell(at('rim'))]] : []),
    ...(od && /^\d+$/.test(od) ? [[L(PX.od), `${Number(od).toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US')} mm`]] : []),
    ...p.specs.filter((x) => p.category !== 'tires' || !z.length).map((x) => [t('spec.' + x.key), C.specValue(x)]),
  ];
};
function allBrowser(items) {
  const B = require('./brands'); const inds = industries.filter((i) => items.some((p) => p.industries.includes(i.slug)));
  return h`<section class="p3-sec" data-catalog data-single><div class="wrap">
  <div data-filters>
    <div class="px-bar">
      <ul class="px-chips"><li><button type="button" data-clear data-all-btn aria-pressed="true">${t('common.all')}<small>${items.length}</small></button></li>${categories.map((c) => h`<li><label><input type="checkbox" name="category" value="${c.slug}"><span>${L(c.name)}<small>${items.filter((p) => p.category === c.slug).length}</small></span></label></li>`)}</ul>
      <select name="industry" aria-label="${t('f.industry')}"><option value="">${L(PX.allInd)}</option>${inds.map((i) => h`<option value="${i.slug}">${L(i.name)}</option>`)}</select>
      <div class="search"><label class="sr-only" for="cq">${L(PX.search)}</label>${C.icon('search')}<input id="cq" type="search" placeholder="${L(PX.search)}" autocomplete="off" data-q></div>
    </div>
    <ul class="px-brands">${B.SLUGS.map((b) => h`<li><label title="${C.brandName(b)}"><input type="checkbox" name="brand" value="${b}" aria-label="${C.brandName(b)}"><span>${B.logo(b)}</span></label></li>`)}</ul>
  </div>
  <p class="px-count" role="status" aria-live="polite" data-cat-count data-tpl="${t('catalog.count', { n: '{n}' })}"></p>
  <div class="px" data-px data-wa="${L(PX.wa)}" data-more="${t('btn.details')}">
    <div><div class="px-grid" data-grid data-first="18,8" data-all="${t('catalog.all', { n: '{n}' })}">${items.map((p) => C.productCard(p, { filterData: true, more: moreRows(p) }))}</div></div>
    <aside class="px-d" data-px-d aria-live="polite" hidden></aside>
  </div>
  <div class="empty" data-empty hidden>
    <h2 class="h-m">${t('catalog.empty')}</h2><p class="muted">${t('catalog.emptyHelp')}</p>
    <p class="actions"><button type="button" class="btn btn-line" data-clear><span>${t('btn.clear')}</span></button>${C.waBtn(t('wa.availability'), wa.link([t('msg.hello'), t('msg.availability'), '', `${t('msg.page')}: ${ctx.pub('products/')}`]), 'wa')}</p>
  </div>
  <p class="px-foot small"><a href="${ctx.url(require('./choose').ROOT)}"><b>${L(require('./choose').X.h1)}</b></a> ${require('./choose').NEEDS.map((n) => h`<a href="${ctx.url(require('./choose').pathOf(n))}">${L(n.h1)}</a>`)}</p>
  <p class="px-foot small"><b>${L(PX.brandPages)}:</b> ${B.SLUGS.map((b) => h`<a href="${ctx.url(B.pathOf(b))}">${C.brandName(b)}</a>`)}<span class="muted">${t('catalog.notStock')}</span></p>
</div></section>`;
}

// All products: one of each category in turn, so the first rows show the whole range.
const mixed = () => { const rank = (p) => (p.id === 'tires/ms405' ? 0 : p.image && (p.category !== 'tires' || (p.sizes || []).length) ? 1 : 2); const by = categories.map((c) => products.filter((p) => p.category === c.slug).sort((a, b) => rank(a) - rank(b))); const out = []; for (let i = 0; out.length < products.length; i++) by.forEach((l) => { if (l[i]) out.push(l[i]); }); return out; };
function catalog() {
  const path = 'products/';
  const body = h`${slimHead([{ label: s('nav.products'), href: path }], t('catalog.title'), L(PX.lead), [[products.length, L(PX.kProd)], [new Set(products.map((p) => p.brand)).size, L(PX.kBrand)], [categories.length, L(PX.kCat)]])}
${allBrowser(mixed())}`;
  return { path, html: page({ title: t('catalog.title'), description: t('catalog.intro'), path, section: 'products', body, scripts: ['catalog.js'] }) };
}

const SZ = require('../lib/sizes');
const SEO = require('../lib/seo');
const MC = require('../lib/machines');
// Product knowledge chapter that belongs to a category.
const GUIDE = { tires: 'tyres', lubricants: 'oil', grease: 'oil', batteries: 'battery' };
// Search pages and guides that answer the next question.
const MORE = { tires: [['resources/cheap-or-good-tires/', 'pw.guideTire']], lubricants: [['products/lubricants/power-plant/', 'pw.name'], ['resources/choosing-good-oil/', 'pw.guideOil']] };
function category(c) {
  const path = `products/${c.slug}/`;
  const items = products.filter((p) => p.category === c.slug);
  const brands = [...new Set(items.map((p) => C.brandName(p.brand)))];
  const ask = wa.link([t('msg.hello'), t('msg.availability'), `- ${L(c.name)}`, '', `${t('msg.page')}: ${ctx.pub(path)}`, '', t('msg.qty'), t('msg.site'), t('msg.company')]);
  const body = h`<header class="ph dark grain cat-ph">
  <div class="ph-bg" data-parallax>${C.img(c.photo || 'kendari-tire-racks', '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap cat-hero">
    <div>
      ${C.crumbs([{ label: s('nav.products'), href: 'products/' }, { label: L(c.name), href: path }])}
      <h1 class="rise">${s('catH1.' + c.slug)}</h1>
      <p class="lede rise rise-d1">${s('catShort.' + c.slug)}</p>
    </div>
  </div>
</header>
${c.slug === 'batteries' ? require('./hdbatteries').grid(tabs(c.slug), items.map((p) => C.productCard(p)), path) : browser(c.slug, items, path)}
<section class="sec sec-tight cat-about"><div class="wrap">
  <p>${s('catIntro.' + c.slug)}</p>
  ${PACKS[c.slug] ? h`<p><b>${s('pack.k')}: ${c.slug === 'grease' ? 'Mobil · ' : ''}${packText(PACKS[c.slug])}.</b> ${s(c.slug === 'grease' ? 'pack.leadGrease' : 'pack.leadLube')}</p>` : ''}
  <ul class="tags"><li><a href="${ctx.url(`resources/${GUIDE[c.slug]}/`)}">${s('nav.productGuides')}: ${L(c.name)}</a></li><li><a href="${ctx.url('machines/')}">${s('nav.findMachine')}</a></li>${(MORE[c.slug] || []).map(([href, key]) => h`<li><a href="${ctx.url(href)}">${s(key)}</a></li>`)}${require('./choose').linksFor(c.slug).map(([href, label]) => h`<li><a href="${ctx.url(href)}">${label}</a></li>`)}</ul>
</div></section>
${c.slug === 'tires' ? h`<section class="sec sec-tight light2"><div class="wrap"><h2 class="h-s">${s('sz.bySize')}</h2><ul class="tags">${SZ.LIST.map((x) => h`<li><a href="${SZ.href(x)}">${x}</a></li>`)}</ul></div></section>` : ''}
${c.slug === 'batteries' ? require('../lib/vehicles').strip() : ''}
${c.slug === 'grease' ? h`<section class="sec light2"><div class="wrap">${C.fold(s('svc.pubH'), null, require('../lib/cases').caseStudies({ cat: 'grease', head: false }))}</div></section>` : ''}
${c.slug === 'lubricants' ? h`<section class="sec light2"><div class="wrap">${C.fold(s('svc.pubH'), null, require('../lib/cases').caseStudies({ head: false }))}</div></section>` : ''}`;
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: L(c.name), url: ctx.abs(path), hasPart: items.map((p) => ({ '@type': 'Product', name: C.fullName(p), brand: { '@type': 'Brand', name: C.brandName(p.brand) }, url: ctx.abs(`products/${p.category}/${p.slug}/`) })) };
  return { path, html: page({ title: L(c.name), description: s('catIntro.' + c.slug), path, section: 'products', body, scripts: ['catalog.js'], jsonld: [ld], ogImage: ctx.site + catImg(c.slug), waFab: ask }) };
}

// Source line and manufacturer data tables (typical properties, sizes, fitment).
const srcLine = (x) => {
  if (x.id === 'src-cph-catalog') return t('spec.catalog', { p: x.page });
  const src = sources.find((y) => y.id === x.id);
  return src && src.label ? L(src.label) + (x.page ? `, ${/^\d+$/.test(x.page) ? L({ en: `page ${x.page}`, id: `halaman ${x.page}`, zh: `第 ${x.page} 页` }) : x.page}` : '') : '';
};
const cell = (v) => (v && typeof v === 'object' ? L(v) : v);
const dataTable = (x, p) => {
  const src = sources.find((y) => y.id === x.source);
  const notes = [x.title === 'props' && x.note !== 'limits' ? t('tbl.typical') : '', x.note === 'limits' ? t('tbl.limits') : '', x.title === 'sizes' && p.category === 'tires' && p.sizes ? t('tbl.sizesNote') : '', x.note === 'moly' ? t('tbl.moly') : '', x.note === 'fit' ? t('tbl.fitNote') : ''].filter(Boolean);
  if (x.title === 'fit' && x.cols[0] === 'unit') {
    return h`<div class="dtab dtab-fit rv">
  <h2 class="h-m">${t('tbl.' + x.title)}</h2>
  ${require('../lib/vehicles').cards(x.rows.map((r) => ({ name: cell(r[0]), value: cell(r[1]) })))}
  <p class="small muted">${[...notes, src && src.label ? t('tbl.source', { s: L(src.label) }) : ''].filter(Boolean).join(' ')}</p>
</div>`;
  }
  return h`<div class="dtab rv">
  <h2 class="h-m">${t('tbl.' + x.title)}</h2>
  <div class="dtab-scroll" tabindex="0" role="region" aria-label="${t('tbl.' + x.title)}: ${p.model}">
    <table class="dtab-t">
      <thead><tr>${x.cols.map((c) => h`<th scope="col">${t('col.' + c)}</th>`)}</tr></thead>
      <tbody>${x.rows.map((r) => h`<tr>${r.map((v, i) => (i === 0 ? h`<th scope="row">${cell(v)}</th>` : h`<td>${cell(v)}</td>`))}</tr>`)}</tbody>
    </table>
  </div>
  <p class="small muted">${[...notes, src && src.label ? t('tbl.source', { s: L(src.label) }) : ''].filter(Boolean).join(' ')}</p>
</div>`;
};

function detail(p) {
  const path = `products/${p.category}/${p.slug}/`;
  const cat = categories.find((c) => c.slug === p.category);
  const brand = C.brandName(p.brand);
  const sameGroup = products.filter((x) => x.category === p.category && x.group === p.group && x.id !== p.id);
  const related = [...sameGroup, ...products.filter((x) => x.category === p.category && x.group !== p.group && x.id !== p.id)].slice(0, 3);
  const tds = p.tds && sources.find((x) => x.id === p.tds);
  const apps = L(p.applications); const feats = L(p.features);
  const cr = [{ label: s('nav.products'), href: 'products/' }, { label: L(cat.name), href: `products/${cat.slug}/` }, { label: p.model, href: path }];
  const body = h`<section class="wrap pd">
  <div class="pd-media">
    <figure class="pd-stage rv-img">
      <span class="ghost" aria-hidden="true">${p.model.replace(/^Mobil(grease)?\s/, '').split(' ').slice(0, 2).join(' ')}</span>
      ${C.productVisual(p, 'large')}
      ${p.image ? h`<figcaption>${s(p.image.source === 'src-cph-catalog' ? 'common.photoNote' : /photo/.test(p.image.source) ? 'common.photoNoteCph' : 'common.photoNoteMfr')}</figcaption>` : ''}
    </figure>
  </div>
  <div class="pd-info">
    ${C.crumbs(cr)}
    <p class="pd-brand">${brand} · ${C.groupName(p)}</p>
    <h1 class="pd-title">${p.model}</h1>
    <p class="lede">${L(p.label)}</p>
    <div class="actions" style="margin-bottom:32px">
      ${C.waBtn(s('common.waQuote'), wa.msg.product(p, brand, path), 'red')}
      ${C.waBtn(s('common.waStock'), wa.msg.product(p, brand, path, 'availability'), 'line')}
    </div>
    <table class="spec">
      <caption>${t('spec.title')}</caption>
      <tbody>
        <tr><th scope="row">${t('spec.application')}</th><td>${L(p.label)}</td></tr>
        ${p.specs.map((x) => h`<tr><th scope="row">${t('spec.' + x.key)}</th><td>${C.specValue(x)}</td></tr>`)}
        ${packFor(p) ? h`<tr><th scope="row">${s('pack.k')}</th><td>${packText(packFor(p))}</td></tr>` : ''}
        <tr><th scope="row">${t('f.industry')}</th><td>${p.industries.map((i) => L(industries.find((x) => x.slug === i).name)).join(', ') || '—'}</td></tr>
      </tbody>
    </table>
    ${p.sizes && p.sizes.length ? h`<table class="sizes" style="margin-bottom:24px"><caption class="sr-only">${s('common.sizes')}</caption><thead><tr><th scope="col">${s('common.sizes')}</th></tr></thead><tbody>${p.sizes.map((z) => { const to = SZ.href(MC.sizeOf(z)); return h`<tr><td>${to ? h`<a href="${to}">${z}</a>` : z}</td></tr>`; })}</tbody></table>` : ''}
    <p class="pd-note">${t('spec.onRequestList')} ${t('wa.note')}</p>
  </div>
</section>
${(p.tables || []).length ? h`<section class="sec pd-data"><div class="wrap">${p.tables.map((x) => dataTable(x, p))}</div></section>` : ''}
${require('../lib/cases').CASES.some((x) => x.products.includes(p.slug)) ? h`<section class="sec pd-data"><div class="wrap">${require('../lib/cases').caseStudies({ slug: p.slug, head: false })}</div></section>` : ''}
<section class="sec"><div class="wrap pd-cols">
  <div>
    ${apps.length ? h`<h2 class="h-m" style="margin-bottom:24px">${t('pd.uses')}</h2><ul class="ticks" style="margin-bottom:48px">${apps.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
    ${feats.length ? h`<h2 class="h-m" style="margin-bottom:24px">${t('pd.features')}</h2><ul class="ticks">${feats.map((a) => h`<li>${a}</li>`)}</ul>` : ''}
    ${!apps.length && !feats.length ? h`<p class="lede">${t('pd.noDetails')}</p>` : ''}
    ${p.withheld ? h`<p class="pd-note">${t('spec.withheld')}</p>` : ''}
  </div>
  <aside>
    <h2 class="h-s" style="margin-bottom:16px">${t('pd.docs')}</h2>
    <ul class="addr">
      ${tds && tds.url && tds.public ? h`<li><a class="link" href="${tds.url}" target="_blank" rel="noopener">${t('spec.tds')}${C.icon('ext')}</a><span class="muted">${tds.title}</span></li>` : ''}
      <li><span>${t('pd.docsRequest')}</span><a class="link" href="${wa.link([t('msg.hello'), t('pd.docsRequest'), `- ${C.fullName(p)}`, `- ${ctx.pub(path)}`])}" target="_blank" rel="noopener" data-wa>WhatsApp${C.icon('arrow')}</a></li>
    </ul>
    <p class="small muted" style="margin-top:16px">${t('spec.source')}: ${srcLine(p.source)}</p>
    ${p.industries.length ? h`<h2 class="h-s" style="margin:40px 0 16px">${t('pd.industries')}</h2><ul class="chips">${p.industries.map((i) => h`<li><a href="${require('../lib/indgroups').href(i)}">${L(industries.find((x) => x.slug === i).name)}</a></li>`)}</ul>` : ''}
  </aside>
</div></section>
${related.length ? h`<section class="sec light2"><div class="wrap">${C.sectionHead(t('pd.related'), null, { href: ctx.url(`products/${cat.slug}/`), label: L(cat.name) })}<div class="pgrid rows">${related.map((r) => C.productCard(r))}</div></div></section>` : ''}`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ label: s('nav.home'), href: '' }, ...cr].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: ctx.abs(c.href) })) },
    { '@context': 'https://schema.org', '@type': 'Product', name: C.fullName(p), brand: { '@type': 'Brand', name: brand }, category: L(cat.name), description: L(p.label), url: ctx.abs(path), ...(p.image ? { image: ctx.site + ctx.asset('img/' + p.image.src) } : {}) },
  ];
  return { path, html: page({ title: SEO.productTitle(p.category, C.fullName(p), /to confirm/.test(p.label.en) ? '' : L(p.label)), description: `${C.fullName(p)}: ${/to confirm/.test(p.label.en) ? C.groupName(p) : L(p.label)}. ${s('sz.prodDesc')}`, path, section: 'products', body, jsonld: ld, ctaMsg: wa.msg.product(p, brand, path), ogImage: p.image ? ctx.site + ctx.asset('img/' + p.image.src) : null }) };
}

module.exports = () => [catalog(), ...categories.map(category), ...products.map(detail), ...require('./hdbatteries').pages()];
