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
  zhNote: T('', '', '本页产品说明暂以英文提供。规格、尺寸和适配车型与原始资料一致。'),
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
  <ul>${list.map((x) => h`<li><strong>${x.label ? L(x.label) : x.title}</strong>${x.version ? h` · ${x.version}` : ''}. <span>${x.title}.</span></li>`)}${extra.map((e) => h`<li>${L(e)}</li>`)}</ul>
</details></div></section>`;
};

// Catalogue pages as pictures: a row of thumbnails, each opens the full page in a zoomable viewer
// (retail.js). Without script the link opens the image file itself.
const sheets = (list, label) => (list && list.length ? h`<ul class="rt-sheets" aria-label="${L(label)}">${list.map((x, i) => h`<li><a href="${ctx.asset(`img/${x}.webp`)}" data-sheet aria-label="${L(label)} ${i + 1}/${list.length}">${C.img(x, '', { sizes: '(max-width: 760px) 100vw, 50vw' })}<span class="rt-sheet-zoom" aria-hidden="true">${C.icon('search')}</span></a></li>`)}</ul>` : '');

const zhNote = () => (ctx.lang === 'zh' ? h`<p class="rt-langnote">${TX.zhNote.zh}</p>` : '');

// A page in a brand line: the site layout with the line's head, tabs and closing call to action.
const linePage = ({ line, path, title, description, head, headHtml, tabsHtml, body, ctaMsg, scripts = [] }) => ({
  path,
  html: page({ title, description, path, section: 'partners', body: h`${require('../knowledge').DEEP[path] ? require('../knowledge').knNav(require('../knowledge').DEEP[path]) : ''}${headHtml || C.pageHead({ ...head, cls: `rt-ph ${head.cls || ''}` })}${tabsHtml}${body}`, ctaMsg, scripts }),
});

module.exports = { T, L, lineUrl, crumbsFor, shopMsg, tabs, sourceList, sheets, zhNote, linePage, pageLine, TX };
