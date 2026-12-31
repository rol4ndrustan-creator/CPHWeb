// Shared parts of the toko (retail) brand guides under about/retail/<line>/.
// Every brand line uses these, whatever its kind (tires, lubricants, batteries, parts).
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L, t, s } = require('../../lib/i18n');
const wa = require('../../lib/wa');
const C = require('../../lib/components');
const { page } = require('../../lib/layout');
const sources = require('../../../data/sources.json');

const T = (en, id, zh) => ({ en, id, zh });
const lineUrl = (line, p = '') => `about/retail/${line.slug}/${p}`;
const pageLine = (path) => `${t('msg.page')}: ${ctx.pub(path)}`;

// Breadcrumb: Home / About / Toko / <line> / ...extra. The last item is the current page.
const crumbsFor = (line, extra = []) => [
  { label: s('nav.partners'), href: 'about/retail/' },
  { label: L(line.name), href: lineUrl(line) },
  ...extra,
];

// WhatsApp message from a shop: what they ask about, then the blanks a shop fills in.
const shopMsg = (path, ask, items = []) => wa.link([
  t('msg.hello'), L(ask), ...items.map((x) => `- ${x}`), '',
  `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, `- ${L(TX.qty)}: `, '', pageLine(path),
]);

const TX = {
  qty: T('Quantity', 'Jumlah', '数量'),
  sources: T('Sources', 'Sumber', '资料来源'),
  notPromise: T('A size listed here is a size we supply, not a stock promise. Stock and prices are confirmed per order on WhatsApp.',
    'Ukuran yang tercantum di sini adalah ukuran yang kami pasok, bukan jaminan stok. Stok dan harga dikonfirmasi per pesanan lewat WhatsApp.',
    '此处列出的是我们供应的规格，不代表现货承诺。库存与价格按单通过 WhatsApp 确认。'),
};

// Tabs between the pages of one brand line. `cur` is the sub-path ('' for the line's first page).
const tabs = (line, items, cur) => h`<nav class="rt-tabs" aria-label="${L(line.name)}"><div class="wrap"><ul>
  ${items.map(([p, label]) => h`<li><a href="${ctx.url(p.startsWith('about/') ? p : lineUrl(line, p))}"${p === cur ? raw(' aria-current="page"') : ''}>${L(label)}</a></li>`)}
</ul></div></nav>`;

// Source list from data/sources.json ids, with an optional extra line.
const sourceList = (ids, extra = []) => {
  const list = ids.map((id) => sources.find((x) => x.id === id)).filter(Boolean);
  return h`<section class="sec-tight rt-sources" aria-label="${L(TX.sources)}"><div class="wrap"><details>
  <summary>${L(TX.sources)}</summary>
  <ul>${list.map((x) => h`<li><strong>${x.label ? L(x.label) : x.title}</strong>${x.version ? h` · ${x.version}` : ''}. <span>${x.titleL ? L({ en: x.title, ...x.titleL }) : x.title}.</span></li>`)}${extra.map((e) => h`<li>${L(e)}</li>`)}</ul>
</details></div></section>`;
};

// Catalogue pages as pictures: a row of thumbnails, each opens the full page in a zoomable viewer
// (retail.js). Without script the link opens the image file itself.
const sheets = (list, label) => (list && list.length ? h`<ul class="rt-sheets" aria-label="${L(label)}">${list.map((x, i) => h`<li><a href="${ctx.asset(`img/${x}.webp`)}" data-zoom aria-label="${L(label)} ${i + 1}/${list.length}">${C.img(x, '', { sizes: '(max-width: 760px) 100vw, 50vw' })}<span class="rt-sheet-zoom" aria-hidden="true">${C.icon('search')}</span></a></li>`)}</ul>` : '');

// A page in a brand line: the site layout with the line's head, tabs and closing call to action.
const guideHead = (line, head) => h`<header class="ph dark grain cat-ph rt-ph rt-guide-ph">
  <div class="ph-bg" data-parallax>${C.img(BG[line.kind] || 'kendari-tire-racks', '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap cat-hero">
    <div>
      ${C.crumbs(head.crumbs)}
      <h1 class="rise">${head.h1}</h1>
      ${head.lead ? h`<p class="lede rise rise-d1">${head.lead}</p>` : ''}
    </div>
  </div>
</header>`;
const linePage = ({ line, path, title, description, head, headHtml, tabsHtml, body, ctaMsg, waFab, scripts = [] }) => ({
  path,
  // Guide pages under a line's tabs (reading a tyre, technology, know your oil) get the same dark head as
  // the line's catalogue, so moving between tabs keeps one layout.
  html: page({ title, description, path, section: 'partners', body: h`${headHtml || guideHead(line, head)}${tabsHtml}${body}`, ctaMsg, waFab, scripts }),
});

// ---- One catalogue layout for every brand line (same as products/: head with cut-out, line tabs,
// filters on the left, search, count, card grid). Content differs per line, layout does not.
// facets: [{ key, label, values: [[value, label]] }]; a facet shows only with 2+ values in use.
// items:  [{ href, vis, kicker, title, sub, specs: [[label, value]], wa, f: { key: [values] }, text }]
const BG = { tires: 'makassar-tire-stacks', tyrecat: 'makassar-tire-stacks', lubricants: 'kendari-drum-stock', batteries: 'jakarta-racking-pallets', parts: 'kendari-pail-stock' };
const catCard = (x) => h`<article class="pc" data-f='${raw(JSON.stringify(x.f || {}).replace(/'/g, '&#39;').replace(/</g, '\\u003c'))}' data-text="${String(x.text || '').toLowerCase()}">
  <div class="pc-media${x.cover ? ' pc-cover' : ''}">${x.vis}</div>
  <div class="pc-body">
    <p class="pc-brand">${x.kicker}</p>
    <h3 class="pc-title"><a href="${x.href}">${x.title}</a></h3>
    ${x.sub ? h`<p class="pc-app">${x.sub}</p>` : ''}
    ${x.specs && x.specs.length ? h`<dl class="pc-more">${x.specs.map(([k, v]) => h`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>` : ''}
  </div>
  <div class="pc-act">
    <a class="btn btn-line btn-sm" href="${x.href}"><span>${t('btn.details')}</span></a>
    ${x.wa ? h`<a class="btn btn-wa btn-sm btn-icon" href="${x.wa}" target="_blank" rel="noopener" data-wa aria-label="WhatsApp: ${x.name || x.title}">${C.icon('chat')}</a>` : ''}
  </div>
</article>`;
const catFacets = (facets, items) => facets.map((fc) => {
  const n = {};
  items.forEach((x) => ((x.f || {})[fc.key] || []).forEach((v) => { n[v] = (n[v] || 0) + 1; }));
  return { key: fc.key, label: L(fc.label), vals: fc.values.filter(([v]) => n[v]).map(([v, label]) => [v, label, n[v]]) };
});
const lineCatalog = ({ line, path, h1, lead, tabsList, facets, items, ask, extra = '', sourcesHtml = '', searchPh }) => {
  const head = h`<header class="ph dark grain cat-ph rt-ph">
  <div class="ph-bg" data-parallax>${C.img(BG[line.kind] || 'kendari-tire-racks', '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap cat-hero">
    <div>
      ${C.crumbs(crumbsFor(line).slice(0, -1).concat([{ label: L(line.name), href: lineUrl(line) }]))}
      <h1 class="rise">${h1}</h1>
      <p class="lede rise rise-d1">${lead}</p>
    </div>
  </div>
</header>`;
  const body = h`${require('../shared').pxCatalog({ facets: catFacets(facets, items), cards: items.map(catCard), search: searchPh ? L(searchPh) : t('catalog.search'), ask, note: L(TX.notPromise) })}
${extra}
<div class="wrap ws-line-w">${require('../shared').workshopLine()}</div>
${sourcesHtml}`;
  return linePage({ line, path, title: typeof h1 === 'string' ? h1 : L(line.name), description: String(lead).replace(/<[^>]+>/g, ''), headHtml: head, tabsHtml: tabs(line, tabsList, ''), body, ctaMsg: ask, waFab: ask, scripts: ['catalog.js', 'retail.js'] });
};
// One head for every detail page of a brand line (pattern, oil, battery family, part group):
// kicker and name, one line, WhatsApp, the product picture on the right, then a strip of key facts.
const detailHead = ({ line, crumbs, kicker, h1, lede, actions, img, photo = false, facts = [], tone = 'lb-ink' }) => h`<header class="ph rt-ph lb-phead ${tone}">
  <div class="wrap lb-phead-in"><div>
    ${C.crumbs(crumbsFor(line, crumbs))}
    <h1 class="rise">${kicker ? h`<small class="rt-brand">${kicker}</small> ` : ''}${h1}</h1>
    ${lede ? h`<p class="lede rise rise-d1">${lede}</p>` : ''}
    <div class="actions rise rise-d2">${actions}</div>
  </div><div class="lb-phead-img${photo ? ' is-photo' : ''}">${img}</div></div>
</header>${facts.length ? h`<div class="rt-facts"><div class="wrap"><dl>${facts.map(([k, v]) => h`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl></div></div>` : ''}`;
// Folded extra section below a line catalogue (comparisons, selectors): same look on every line.
const extraFold = (title, lead, content) => h`<section class="sec-tight"><div class="wrap">${C.fold(L(title), lead ? L(lead) : null, content)}</div></section>`;
// Size key without punctuation, so 185/65R15, 185 65 15 and 1856515 all match.
const sizeKey = (z) => String(z).replace(/[^0-9]/g, '');

module.exports = { lineCatalog, detailHead, catCard, extraFold, sizeKey, T, L, lineUrl, crumbsFor, shopMsg, tabs, sourceList, sheets, linePage, pageLine, TX };
