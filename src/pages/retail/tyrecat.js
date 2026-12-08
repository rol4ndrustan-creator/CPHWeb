// Compact tyre line (kind "tyrecat"): Hankook & Laufenn. One overview page with a size search and
// use/brand filters over small pattern cards, and one short page per pattern (what it is for, sizes we
// supply, cars that use those sizes). This is the compact layout of the 2026-12 revamp: one screen per
// idea, details folded away, no long copy.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const wa = require('../../lib/wa');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, sourceList, linePage, TX } = require('./common');

const X = {
  lead: T('Hankook and its sister brand Laufenn: car, SUV, 4x4 and van tyres. Type a size or pick a use.', 'Hankook dan merek saudaranya, Laufenn: ban mobil, SUV, 4x4 dan van. Ketik ukuran atau pilih kegunaan.', 'Hankook 及其姊妹品牌 Laufenn：轿车、SUV、四驱和厢式车轮胎。输入规格或选择用途。'),
  stat: T('{p} patterns · {s} sizes', '{p} pola · {s} ukuran', '{p} 款花纹 · {s} 个规格'),
  size: T('Tyre size', 'Ukuran ban', '轮胎规格'),
  sizePh: T('e.g. 185/65R15 or 1856515', 'mis. 185/65R15 atau 1856515', '例如 185/65R15 或 1856515'),
  all: T('All', 'Semua', '全部'),
  none: T('We do not list this size for Hankook or Laufenn. Ask us on WhatsApp: we check other brands.', 'Ukuran ini tidak ada di daftar Hankook atau Laufenn. Tanyakan lewat WhatsApp: kami cek merek lain.', 'Hankook 与 Laufenn 未列出此规格。请通过 WhatsApp 询问，我们会查询其他品牌。'),
  sizesN: T('{n} sizes', '{n} ukuran', '{n} 个规格'),
  sizes: T('Sizes we supply', 'Ukuran yang kami pasok', '我们供应的规格'),
  fits: T('Cars that use these sizes', 'Mobil yang memakai ukuran ini', '使用这些规格的车型'),
  fitsNote: T('From the Dunlop fitment list, matched by size. Check the size on the car’s tyre before ordering.', 'Dari daftar ukuran bawaan Dunlop, dicocokkan per ukuran. Cek ukuran di ban mobil sebelum memesan.', '来自 Dunlop 原厂规格表，按规格匹配。订购前请核对车上轮胎的规格。'),
  bars: T('Laufenn’s own rating', 'Penilaian Laufenn', 'Laufenn 自评'),
  barsNote: T('Laufenn’s guide for comparing its own patterns.', 'Pedoman Laufenn untuk membandingkan antar produknya.', 'Laufenn 用于比较自家花纹的参考。'),
  ask: T('Ask for this tyre', 'Tanyakan ban ini', '咨询此轮胎'),
  askLine: T('I would like to order Hankook/Laufenn tyres:', 'Saya ingin pesan ban Hankook/Laufenn:', '我想订购韩泰/Laufenn 轮胎：'),
  others: T('Other patterns for {u}', 'Pola lain untuk {u}', '{u} 的其他花纹'),
  xl: T('XL = extra load', 'XL = beban ekstra', 'XL = 加强型'),
  sizeCodes: T('Pattern code', 'Kode pola', '花纹代码'),
  noText: T('Ask us for this pattern’s details: we send the maker’s sheet on WhatsApp.', 'Tanyakan detail pola ini: kami kirim lembar data pabrik lewat WhatsApp.', '如需此花纹详情，请询问我们，我们会通过 WhatsApp 发送厂家资料。'),
  ev: T('For electric cars', 'Untuk mobil listrik', '适用电动车'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
const USES = ['car', 'suv', '4x4', 'van'];
const BRANDS = ['Hankook', 'Laufenn'];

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

function overview(line, D) {
  const path = lineUrl(line);
  const total = D.patterns.reduce((a, p) => a + p.sizes.length, 0);
  const chips = (name, list, label) => h`<div class="pf-chips" role="group" aria-label="${label}">
    <button type="button" data-pf-${name}="" aria-pressed="true">${L(X.all)}</button>
    ${list.map(([v, l]) => h`<button type="button" data-pf-${name}="${v}" aria-pressed="false">${l}</button>`)}</div>`;
  const body = h`<section class="pf-sec"><div class="wrap">
  <div class="pf-tools" data-pf>
    <label class="pf-size"><span>${L(X.size)}</span><input type="search" inputmode="text" autocomplete="off" placeholder="${L(X.sizePh)}" data-pf-q></label>
    ${chips('use', USES.map((u) => [u, L(D.USE[u])]), 'Use')}
    ${chips('brand', BRANDS.map((b) => [b, b]), 'Brand')}
  </div>
  <p class="pf-none" data-pf-none hidden>${L(X.none)}</p>
  <ul class="pf-grid" data-pf-list>${D.patterns.map((p) => card(line, p))}</ul>
  <p class="rt-note">${L(TX.notPromise)}</p>
</div></section>
${sourceList(['src-cph-stock-hankook-laufenn', 'src-hankook-id-web', 'src-hankook-us-catalog-2025', 'src-laufenn-id-web', 'src-laufenn-catalog-2024'])}`;
  return linePage({
    line, path, title: L(line.name), description: L(line.summary),
    head: { cls: 'ph-lite ph-compact', crumbs: crumbsFor(line).slice(0, 1).concat([{ label: L(line.name), href: path }]), h1: L(line.name), lead: h`${L(X.lead)} <span class="pf-stat mono">${f(X.stat, { p: D.patterns.length, s: total })}</span>` },
    tabsHtml: '', body,
    ctaMsg: shopMsg(path, X.askLine), scripts: ['retail.js'],
  });
}

function patternPage(line, D, p) {
  const path = lineUrl(line, `${p.slug}/`);
  const byRim = p.rims.map((r) => [r, p.sizes.filter((z) => z.rim === r)]);
  const cars = D.carsFor(p);
  const others = D.patterns.filter((x) => x.use === p.use && x !== p).sort((a, b) => (b.brand === p.brand) - (a.brand === p.brand)).slice(0, 6);
  const msg = shopMsg(path, X.askLine, [`${p.brand} ${p.name} (${p.codes.join('/')})`, `${L(X.size)}: `]);
  const body = h`<section class="pf-sec"><div class="wrap pd2">
  <figure class="pd2-vis">${visual(p, true)}</figure>
  <div class="pd2-info">
    <p class="pd2-k">${p.brand} · ${L(D.USE[p.use])}${p.ev ? h` · ${L(X.ev)}` : ''}</p>
    <h1>${p.name}</h1>
    <p class="pd2-codes mono">${L(X.sizeCodes)}: ${p.codes.join(' · ')}${p.type ? h` · ${L(p.type)}` : ''}</p>
    ${p.tag ? h`<p class="pd2-tag">${L(p.tag)}</p>` : ''}
    ${p.pts ? h`<ul class="pd2-pts">${p.pts.map((x) => h`<li>${C.icon('check')}<span>${L(x)}</span></li>`)}</ul>` : h`<p class="pd2-tag">${L(X.noText)}</p>`}
    ${p.note ? h`<p class="pd2-codes">${L(p.note)}</p>` : ''}
    ${p.bars ? h`<div class="pd2-bars" data-bars><p>${L(X.bars)}</p><ul>${p.bars.map(([k, v]) => h`<li><span>${k}</span><i style="--v:${v}%"></i><b class="mono">${v}</b></li>`)}</ul><small>${L(X.barsNote)}</small></div>` : ''}
    <p class="pd2-act">${C.waBtn(L(X.ask), msg)}</p>
  </div>
</div></section>
<section class="pf-sec pf-alt"><div class="wrap">
  <h2 class="pf-h">${L(X.sizes)} <span class="mono">${p.sizes.length}</span></h2>
  <dl class="pf-sizes">${byRim.map(([r, zs]) => h`<div><dt class="mono">R${r}</dt><dd>${zs.map((z) => h`<span class="mono">${z.size}${z.ss ? h` <small>${z.xl ? 'XL ' : ''}${z.ss}</small>` : ''}</span>`)}</dd></div>`)}</dl>
  ${p.brand === 'Laufenn' ? h`<p class="rt-note">${L(X.xl)}. ${L(TX.notPromise)}</p>` : h`<p class="rt-note">${L(TX.notPromise)}</p>`}
  ${cars.length ? h`<details class="pf-fits"><summary>${L(X.fits)} <span class="mono">${cars.length}</span></summary><p>${cars.join(' · ')}</p><small>${L(X.fitsNote)}</small></details>` : ''}
</div></section>
${others.length ? h`<section class="pf-sec"><div class="wrap"><h2 class="pf-h">${f(X.others, { u: L(D.USE[p.use]) })}</h2><ul class="pf-grid pf-grid-s">${others.map((x) => card(line, x))}</ul></div></section>` : ''}
${p.sourceId ? sourceList(['src-cph-stock-hankook-laufenn', p.sourceId]) : sourceList(['src-cph-stock-hankook-laufenn'])}`;
  return linePage({
    line, path, title: `${p.brand} ${p.name}`, description: p.tag ? L(p.tag) : `${p.brand} ${p.name}: ${f(X.sizesN, { n: p.sizes.length })}`,
    headHtml: h`<div class="pf-crumbs"><div class="wrap">${C.crumbs(crumbsFor(line, [{ label: p.name, href: path }]))}</div></div>`,
    tabsHtml: '', body, ctaMsg: msg, scripts: ['retail.js'],
  });
}

module.exports = (line, D) => {
  line.data = D;
  return [overview(line, D), ...D.patterns.map((p) => patternPage(line, D, p))];
};
