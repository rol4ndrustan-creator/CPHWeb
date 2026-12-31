// Compact tyre line (kind "tyrecat"): Hankook & Laufenn, Michelin. Line-specific texts, uses, brands,
// hero and sources come from the line's data (D.TEXT, D.USES, D.BRANDS, D.HERO, D.SOURCES); Hankook's are the defaults. One overview page with a size search and
// use/brand filters over small pattern cards, and one short page per pattern (what it is for, sizes we
// supply, cars that use those sizes). This is the compact layout of the 2026-12 revamp: one screen per
// idea, details folded away, no long copy.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const wa = require('../../lib/wa');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, sourceList, linePage, TX, lineCatalog, detailHead, catCard, sizeKey, tabs } = require('./common');

const X = {
  lead: T('Hankook and its sister brand Laufenn: car, SUV, 4x4 and van tyres. Type a size or pick a use.', 'Hankook dan merek saudaranya, Laufenn: ban mobil, SUV, 4x4 dan van. Ketik ukuran atau pilih kegunaan.', 'Hankook 及其姊妹品牌 Laufenn：轿车、SUV、四驱和厢式车轮胎。输入规格或选择用途。'),
  stat: T('{p} patterns · {s} sizes', '{p} pola · {s} ukuran', '{p} 款花纹 · {s} 个规格'),
  size: T('Tire size', 'Ukuran ban', '轮胎规格'),
  sizePh: T('e.g. 185/65R15 or 1856515', 'mis. 185/65R15 atau 1856515', '例如 185/65R15 或 1856515'),
  all: T('All', 'Semua', '全部'),
  none: T('We do not list this size for Hankook or Laufenn. Ask us on WhatsApp: we check other brands.', 'Ukuran ini tidak ada di daftar Hankook atau Laufenn. Tanyakan lewat WhatsApp: kami cek merek lain.', 'Hankook 与 Laufenn 未列出此规格。请通过 WhatsApp 询问，我们会查询其他品牌。'),
  sizesN: T('{n} sizes', '{n} ukuran', '{n} 个规格'),
  sizes: T('Sizes we supply', 'Ukuran yang kami pasok', '我们供应的规格'),
  fits: T('Cars that use these sizes', 'Mobil yang memakai ukuran ini', '使用这些规格的车型'),
  fitsNote: T('From the Dunlop fitment list, matched by size. Check the size on the car’s tyre before ordering.', 'Dari daftar ukuran bawaan Dunlop, dicocokkan per ukuran. Cek ukuran di ban mobil sebelum memesan.', '来自 Dunlop 原厂规格表，按规格匹配。订购前请核对车上轮胎的规格。'),
  bars: T('Laufenn’s own rating', 'Penilaian Laufenn', 'Laufenn 自评'),
  barsNote: T('Laufenn’s guide for comparing its own patterns.', 'Pedoman Laufenn untuk membandingkan produk-produknya.', 'Laufenn 用于比较自家花纹的参考。'),
  ask: T('Ask for this tyre', 'Tanyakan ban ini', '咨询此轮胎'),
  askLine: T('I would like to order Hankook/Laufenn tires:', 'Saya ingin pesan ban Hankook/Laufenn:', '我想订购韩泰/Laufenn 轮胎：'),
  others: T('Other patterns for {u}', 'Pola lain untuk {u}', '{u} 的其他花纹'),
  xl: T('XL = extra load', 'XL = beban ekstra', 'XL = 加强型'),
  sizeCodes: T('Pattern code', 'Kode pola', '花纹代码'),
  noText: T('Ask us for this pattern’s details: we send the maker’s sheet on WhatsApp.', 'Tanyakan detail pola ini: kami kirim lembar data pabrik lewat WhatsApp.', '如需此花纹详情，请询问我们，我们会通过 WhatsApp 发送厂家资料。'),
  ev: T('For electric cars', 'Untuk mobil listrik', '适用电动车'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
const USES = (D) => D.USES || ['car', 'suv', '4x4', 'van'];
const tx = (D, k) => (D.TEXT && D.TEXT[k]) || X[k];
const codes = (p) => (p.codes.length ? ` (${p.codes.join('/')})` : '');
const POS = { front: T('Front', 'Depan', '前'), rear: T('Rear', 'Belakang', '后') };
// Same tabs as the other tyre line: the tyre guides are shared.
const DF = 'about/retail/dunlop-falken/';
const TABS = () => [['', T('Range', 'Rangkaian', '产品系列')], [`${DF}reading-a-tyre/`, T('Reading a tyre', 'Membaca ban', '读懂轮胎')], [`${DF}technology/`, T('Technology', 'Teknologi', '技术')]];
const BRANDS = (D) => D.BRANDS || ['Hankook', 'Laufenn'];

// Picture for a card: the maker's photo, or a plain brand plate (Hankook photos are not on file yet).
const visual = (p, cut = false) => (p.img
  ? C.img(cut && p.cut ? p.cut : p.img, `${p.brand} ${p.name}`, { sizes: '(max-width: 760px) 50vw, 240px' })
  : h`<span class="pf-plate pf-${p.brand.toLowerCase()}" aria-hidden="true"><b>${p.brand.toUpperCase()}</b><i>${p.name}</i><small class="mono">${p.codes.join(' · ')}</small></span>`);

const rimRange = (p) => (p.rims.length > 1 ? `R${p.rims[0]}–R${p.rims[p.rims.length - 1]}` : `R${p.rims[0]}`);

const card = (line, p) => h`<li data-pf-item data-use="${p.use}" data-brand="${p.brand}" data-sizes="${p.sizes.map((z) => z.key.replace(/[^0-9X.R]/g, '')).join(' ')}">
  <a href="${ctx.url(lineUrl(line, `${p.slug}/`))}">
    <span class="pf-vis">${visual(p)}</span>
    <span class="pf-txt"><small>${p.brand} · ${L(line.data.USE[p.use])}${p.ev ? ' · EV' : ''}</small><strong>${p.name}</strong>
    <span class="pf-meta mono">${rimRange(p)} · ${f(X.sizesN, { n: p.sizes.length })}</span><span class="pf-hit mono" data-pf-hit></span></span>
  </a></li>`;

// One catalogue card per pattern (overview and "other patterns").
const item = (line, D, p, path) => ({
  href: ctx.url(lineUrl(line, `${p.slug}/`)),
  vis: p.img ? C.img(p.img, `${p.brand} ${p.name}`, { sizes: '240px' }) : C.noPhoto(p.brand, p.name),
  kicker: `${p.brand} · ${L(D.USE[p.use])}${p.ev ? ' · EV' : ''}`,
  title: p.name,
  sub: p.codes.length ? p.codes.join(' · ') : (p.tag ? L(p.tag) : ''),
  specs: [[L(T('Rims', 'Pelek', '轮辋')), rimRange(p)], [L(T('Sizes', 'Ukuran', '规格')), String(p.sizes.length)]],
  wa: shopMsg(path, tx(D, 'askLine'), [`${p.brand} ${p.name}${codes(p)}`, `${L(X.size)}: `]),
  f: { use: [p.use], brand: [p.brand], rim: p.rims.map(String) },
  text: [p.brand, p.name, ...p.codes, ...p.sizes.map((z) => `${z.size} ${sizeKey(z.size)}`)].join(' '),
});

// Overview on the shared catalogue layout (common.js lineCatalog), the same as Dunlop & Falken.
function overview(line, D) {
  const path = lineUrl(line);
  const total = D.patterns.reduce((a, p) => a + p.sizes.length, 0);
  const allRims = [...new Set(D.patterns.flatMap((p) => p.rims))].sort((a, b) => a - b);
  const items = D.patterns.map((p) => item(line, D, p, path));
  const facets = [
    { key: 'use', label: T('Use', 'Kegunaan', '用途'), values: USES(D).filter((u) => D.patterns.some((p) => p.use === u)).map((u) => [u, L(D.USE[u])]) },
    ...(BRANDS(D).length > 1 ? [{ key: 'brand', label: T('Brand', 'Merek', '品牌'), values: BRANDS(D).map((b) => [b, b]) }] : []),
    { key: 'rim', label: T('Rims', 'Pelek', '轮辋'), values: allRims.map((r) => [String(r), `${r}″`]) },
  ];
  return lineCatalog({
    line, path, h1: L(line.name), lead: `${L(tx(D, 'lead'))} ${f(X.stat, { p: D.patterns.length, s: total })}.`,
    tabsList: TABS(), facets, items, ask: shopMsg(path, tx(D, 'askLine')),
    searchPh: tx(D, 'searchPh'),
    sourcesHtml: sourceList(D.SOURCES || ['src-cph-stock-hankook-laufenn', 'src-hankook-id-web', 'src-hankook-us-catalog-2025', 'src-laufenn-id-web', 'src-laufenn-catalog-2024']),
  });
}

// Rating names on laufenn.com/id.
const BAR = { Basah: T('Wet', 'Basah', '湿地'), Kering: T('Dry', 'Kering', '干地'), Kenyamanan: T('Comfort', 'Kenyamanan', '舒适性'), Kebisingan: T('Noise', 'Kebisingan', '噪音'), Pengendalian: T('Handling', 'Pengendalian', '操控性'), Pengereman: T('Braking', 'Pengereman', '制动'), Traksi: T('Traction', 'Traksi', '牵引力'), 'Umur pemakaian': T('Tread life', 'Umur pemakaian', '使用寿命'), 'Efisiensi bahan bakar': T('Fuel efficiency', 'Efisiensi bahan bakar', '燃油效率'), 'Jarak tempuh': T('Mileage', 'Jarak tempuh', '行驶里程') };

const { panes, minis } = require('../shared');
function patternPage(line, D, p) {
  const path = lineUrl(line, `${p.slug}/`);
  const byRim = p.rims.map((r) => [r, p.sizes.filter((z) => z.rim === r)]);
  const cars = D.carsFor(p).map((x) => String(x).replace(/^(\S+) (?=\1\b)/i, ''));
  const others = D.patterns.filter((x) => x.use === p.use && x !== p).sort((a, b) => (b.brand === p.brand) - (a.brand === p.brand)).slice(0, 6);
  const msg = shopMsg(path, tx(D, 'askLine'), [`${p.brand} ${p.name}${codes(p)}`, `${L(X.size)}: `]);
  const stock = D.STOCK_SRC || 'src-cph-stock-hankook-laufenn';
  const about = p.pts || p.bars || p.note;
  const what = about ? h`<section class="pf-sec"><div class="wrap rt-two">
  <div>${p.pts ? h`<ul class="pd2-pts">${p.pts.map((x) => h`<li>${C.icon('check')}<span>${L(x)}</span></li>`)}</ul>` : ''}${p.note ? h`<p class="pd2-codes">${L(p.note)}</p>` : ''}</div>
  <div>${p.bars ? h`<div class="pd2-bars" data-bars><p>${L(X.bars)}</p><ul>${p.bars.map(([k, v]) => h`<li><span>${L(BAR[k] || k)}</span><i style="--v:${v}%"></i><b class="mono">${v}</b></li>`)}</ul><small>${L(X.barsNote)}</small></div>` : ''}</div>
</div></section>` : h`<section class="pf-sec"><div class="wrap"><p class="pd2-tag">${L(X.noText)}</p></div></section>`;
  const sizes = h`<section class="pf-sec pf-alt"><div class="wrap">
  <h2 class="pf-h">${L(X.sizes)} <span class="mono">${p.sizes.length}</span></h2>
  <dl class="pf-sizes">${byRim.map(([r, zs]) => h`<div><dt class="mono">R${r}</dt><dd>${zs.map((z) => h`<span class="mono">${z.size}${z.ss ? h` <small>${z.xl ? 'XL ' : ''}${z.ss}</small>` : ''}${z.pos ? h` <em>${L(POS[z.pos])}</em>` : ''}</span>`)}</dd></div>`)}</dl>
  ${p.brand === 'Laufenn' ? h`<p class="rt-note">${L(X.xl)}. ${L(TX.notPromise)}</p>` : h`<p class="rt-note">${L(TX.notPromise)}</p>`}
</div></section>`;
  const fits = cars.length ? h`<p>${cars.join(' · ')}</p><small>${L(X.fitsNote)}</small>` : '';
  const body = h`<section class="p3-sec rt"><div class="wrap">${panes([['pn-sizes', L(X.sizes), sizes], ['pn-about', L(T('About This Tire', 'Tentang Ban Ini', '产品特点')), about ? what : ''], ['pn-fit', L(X.fits), fits]])}${about ? '' : what}
${minis(f(X.others, { u: L(D.USE[p.use]) }), others.map((x) => [ctx.url(lineUrl(line, `${x.slug}/`)), visual(x), x.name, `${x.brand} · ${rimRange(x)}`]))}</div></section>
${p.sourceId ? sourceList([stock, p.sourceId]) : sourceList([stock])}`;
  return linePage({
    line, path, title: `${p.brand} ${p.name}`, description: p.tag ? L(p.tag) : `${p.brand} ${p.name}: ${f(X.sizesN, { n: p.sizes.length })}`,
    headHtml: detailHead({
      line, crumbs: [{ label: p.name, href: path }], kicker: `${p.brand} · ${L(D.USE[p.use])}${p.ev ? ` · ${L(X.ev)}` : ''}`, h1: p.name,
      lede: p.tag ? L(p.tag) : p.codes.length ? `${L(X.sizeCodes)}: ${p.codes.join(' · ')}` : `${p.brand} ${p.name}`, actions: C.waBtn(L(X.ask), msg, 'wa'), img: visual(p, true),
      facts: [...(p.codes.length ? [[L(X.sizeCodes), h`<span class="mono">${p.codes.join(' · ')}</span>`]] : [[L(T('Use', 'Kegunaan', '用途')), L(D.USE[p.use])]]), [L(T('Rims', 'Pelek', '轮辋')), rimRange(p)], [L(X.sizes), String(p.sizes.length)], ...(p.type ? [[L(T('Type', 'Tipe', '类型')), L(p.type)]] : [])],
    }),
    tabsHtml: tabs(line, TABS(), ''), body, ctaMsg: msg, scripts: ['retail.js'],
  });
}

module.exports = (line, D) => {
  line.data = D;
  return [overview(line, D), ...D.patterns.map((p) => patternPage(line, D, p))];
};
