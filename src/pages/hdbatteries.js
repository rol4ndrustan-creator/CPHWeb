// Industrial battery catalogue (products/batteries/): one card and one page per battery size used in
// trucks, buses and heavy equipment, with every GS Astra and INCOE version of that size. Car-only and
// motorcycle sizes are left to the shop pages (about/retail/). Sizes kept: JIS D31 and larger
// (E41, F51, G51, H52 = N70 to N200), DIN 100 Ah and up, and the D26 sizes the GS catalogue lists for
// trucks (Hino, Fuso, Colt Diesel, ELF). Everything shown comes from the GS Astra 2020 and INCOE 2019
// catalogues (data/retail/gs-astra, data/retail/incoe).
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const sources = require('../../data/sources.json');
const { key, oldName } = require('../../data/retail/batteries/types');

const T = (en, id, zh) => ({ en, id, zh });
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
const num = (v) => (typeof v === 'number' ? (ctx.lang === 'id' ? String(v).replace('.', ',') : String(v)) : v);

const X = {
  sizesH: T('Fleet batteries, best sellers first', 'Aki armada, terlaris lebih dulu', '车队蓄电池（按畅销排序）'),
  otherSizes: T('Other truck and heavy-equipment sizes', 'Ukuran truk dan alat berat lainnya', '其他卡车与重型设备规格'),
  rankNote: T('Order follows CPH fleet battery sales.', 'Urutan mengikuti penjualan aki armada CPH.', '排序依据 CPH 车队蓄电池销量。'),
  sizesLead: T('The 20 batteries our fleet customers buy most, in order. Each card shows the JIS type, capacity and the units the catalogues fit it to.', 'Dua puluh aki yang paling banyak dibeli pelanggan armada kami, berurutan. Tiap kartu memuat tipe JIS, kapasitas dan unit yang memakainya menurut katalog.', '车队客户购买最多的 20 款蓄电池，按顺序排列。每张卡片显示 JIS 型号、容量及目录中适配的车辆与设备。'),
  search: T('Size, old code or unit, e.g. N150, 145G51, PC400', 'Ukuran, kode lama atau unit, mis. N150, 145G51, PC400', '规格、旧型号或设备，例如 N150、145G51、PC400'),
  brand: T('Brand', 'Merek', '品牌'),
  series: T('Series', 'Seri', '系列'),
  use: T('Used in', 'Dipakai di', '用于'),
  cap: T('Capacity', 'Kapasitas', '容量'),
  size: T('Size L × W × H', 'Ukuran P × L × T', '尺寸 长×宽×高'),
  mm: T('{v} mm', '{v} mm', '{v} mm'),
  versions: T('{n} versions: {x}', '{n} versi: {x}', '{n} 个版本：{x}'),
  oneVersion: T('1 version: {x}', '1 versi: {x}', '1 个版本：{x}'),
  fits: T('Fits {x}', 'Untuk {x}', '适用于 {x}'),
  fitsMore: T('{x} and {n} more', '{x} dan {n} lainnya', '{x} 等 {n} 款'),
  noUnits: T('Ask us which units take this size', 'Tanyakan unit yang memakai ukuran ini', '请咨询适用此规格的设备'),
  details: T('See size', 'Lihat ukuran', '查看规格'),
  g: { truck: T('Trucks, buses and commercial vehicles', 'Truk, bus dan kendaraan niaga', '卡车、客车及商用车'), heavy: T('Heavy equipment', 'Alat berat', '重型设备') },
  bands: [[0, 80, '≤ 80 Ah'], [81, 120, '81–120 Ah'], [121, 170, '121–170 Ah'], [171, 999, '> 170 Ah']],
  seriesH: T('By series', 'Per seri', '按系列'),
  seriesLead: T('The six battery series in the industrial range, with their data sheets.', 'Enam seri aki di rangkaian industri, lengkap dengan lembar datanya.', '工业产品线中的六个蓄电池系列及其资料。'),
  // detail
  kicker: T('Truck and heavy-equipment battery', 'Aki truk dan alat berat', '卡车与重型设备蓄电池'),
  lede: T('12 V battery, {ah}, case {sz} mm. {v}.', 'Aki 12 V, {ah}, ukuran {sz} mm. {v}.', '12 V 蓄电池，{ah}，外形 {sz} mm。{v}。'),
  old: T('Old code', 'Kode lama', '旧型号'),
  th: T('Total height', 'Tinggi total', '总高'),
  term: T('Terminal side', 'Posisi terminal', '端子位置'),
  termV: { R: T('Right (R)', 'Kanan (R)', '右 (R)'), L: T('Left (L)', 'Kiri (L)', '左 (L)'), '': T('See layout', 'Lihat layout', '见布局') },
  avail: T('Brands', 'Merek', '品牌'),
  vH: T('Versions of this size', 'Versi ukuran ini', '该规格的版本'),
  vNote: T('CCA = cold cranking amps (starting power), RC = reserve capacity in minutes, as printed in each catalogue. A version listed is one we supply, not a stock promise.', 'CCA = cold cranking amps (tenaga start), RC = kapasitas cadangan dalam menit, sesuai tiap katalog. Versi yang tercantum adalah yang kami pasok, bukan janji stok.', 'CCA = 冷启动电流（启动力），RC = 储备容量（分钟），数据取自各目录。所列版本为我们供应的型号，不代表现货。'),
  col: { fam: T('Brand and series', 'Merek dan seri', '品牌与系列'), n: T('Type', 'Tipe', '型号'), ah: T('Ah', 'Ah', 'Ah'), cca: T('CCA', 'CCA', 'CCA'), rc: T('RC min', 'RC menit', 'RC 分钟'), kg: T('kg', 'kg', 'kg'), dims: T('L × W × H mm', 'P × L × T mm', '长×宽×高 mm'), unit: T('Unit', 'Unit', '设备'), as: T('Fitted as', 'Sebagai', '配置') },
  fitAs: { std: T('Standard', 'Standar', '标配'), up: T('Upgrade', 'Upgrade', '升级') },
  uH: T('Units that take this size', 'Unit yang memakai ukuran ini', '使用此规格的设备'),
  uNote: T('From the GS Astra catalogue’s vehicle list. Check the battery fitted in the unit before ordering.', 'Dari daftar kendaraan katalog GS Astra. Cek aki yang terpasang di unit sebelum memesan.', '数据来自 GS Astra 目录的车型清单。订货前请核对设备上现装的蓄电池。'),
  otherH: T('Other sizes', 'Ukuran lain', '其他规格'),
  shop: T('Shop page', 'Halaman toko', '门店页面'),
  src: T('Data: {x}', 'Data: {x}', '数据：{x}'),
  msgSize: T('Battery {x}', 'Aki {x}', '蓄电池 {x}'),
};

// ---- data ----
const LINES = [['gs-astra', require('../../data/retail/gs-astra/index.js')], ['incoe', require('../../data/retail/incoe/index.js')]];
const BRAND = { 'gs-astra': 'GS Astra', incoe: 'INCOE' };
// Sub-tables some INCOE families carry next to their main rows.
const SUB = { mf: ' MF', premium: ' Premium' };
// Industrial series pages for a shop family, where one exists.
const SERIES_PAGE = { 'gs-astra/premium': 'gs-astra-premium', 'gs-astra/hybrid': 'gs-astra-hybrid', 'gs-astra/maintenance-free': 'gs-astra-maintenance-free', 'incoe/premium': 'incoe-premium', 'incoe/maintenance-free': 'incoe-maintenance-free' };

// "95D31L" -> "95D31", "MF600-38" -> "600-38", "N150" -> "145G51".
const sid = (n) => {
  const k = key(n);
  let m = k.match(/^(\d{2,3}[A-H]\d{2})[LR]?(\(S\))?$/);
  if (m) return m[1];
  m = k.match(/^(\d{3}-\d{2})/);
  return m ? m[1] : '';
};
const side = (n) => { const m = key(n).match(/\d([LR])(\(S\))?$/); return m ? m[1] : ''; };
const group = (id) => (id.match(/^\d+([A-H]\d{2})$/) || [])[1] || 'DIN';
const BIG = new Set(['D31', 'E41', 'F51', 'G51', 'H52']);
const fixUnit = (x) => x.replace(/\bDozeer\b/, 'Dozer').replace(/\bDum Truk\b/, 'Dump Truck').replace(/\bGreder\b/, 'Grader').replace(/\s+\)/g, ')').replace(/;/g, '; ');

function build() {
  // Units from the GS catalogue's commercial list: Komatsu = heavy equipment, the rest trucks, buses, pickups.
  const units = [];
  LINES.forEach(([, R]) => (R.apps.commercial || []).forEach(([k, m, y, s1, a1, s2, a2]) => {
    [['std', s1, a1], ['up', s2, a2]].forEach(([c, ty, ah]) => { if (ty && sid(ty)) units.push({ name: `${k} ${fixUnit(m)}`, y, g: k === 'Komatsu' ? 'heavy' : 'truck', c, t: ty, ah, id: sid(ty) }); });
  }));
  const usedByTrucks = new Set(units.map((u) => u.id));
  const sizes = new Map();
  LINES.forEach(([line, R]) => R.FAMILIES.forEach((fam) => {
    if (fam.use === 'moto' || fam.use === 'industrial') return;
    const tables = [['', fam.rows], ...Object.keys(SUB).filter((k) => fam[k]).map((k) => [SUB[k], fam[k]])];
    tables.forEach(([suffix, rows]) => rows.forEach((r) => {
      const id = sid(r.n);
      if (!id) return;
      const g = group(id);
      const keep = BIG.has(g) || (g === 'DIN' && r.ah >= 100) || (g === 'D26' && usedByTrucks.has(id));
      if (!keep) return;
      if (!sizes.has(id)) sizes.set(id, { id, g, versions: [], units: units.filter((u) => u.id === id) });
      const z = sizes.get(id);
      const name = `${fam.name}${suffix}`;
      let v = z.versions.find((x) => x.name === name && x.ah === r.ah);
      if (!v) { v = { line, brand: BRAND[line], fam, name, ah: r.ah, rows: [], sides: new Set() }; z.versions.push(v); }
      v.rows.push(r); v.sides.add(side(r.n));
    }));
  }));
  const list = [...sizes.values()].map((z) => {
    const ah = z.versions.map((v) => v.ah).filter(Boolean);
    const dim = z.versions.flatMap((v) => v.rows).find((r) => r.L && r.W && r.H);
    const old = z.g === 'DIN' ? '' : [oldName(`${z.id}R`), oldName(z.id)].find(Boolean) || '';
    const use = [...new Set([...z.units.map((u) => u.g), ...z.versions.map((v) => ({ truck: 'truck', heavy: 'heavy' })[v.fam.use]).filter(Boolean)])];
    return { ...z, ah, lo: Math.min(...ah), hi: Math.max(...ah), dim, old: old.replace(/L$/, ''), use, slug: (z.g === 'DIN' ? `din-${z.id}` : z.id).toLowerCase() };
  });
  return list.sort((a, b) => (a.g === 'DIN') - (b.g === 'DIN') || a.lo - b.lo || a.hi - b.hi || a.id.localeCompare(b.id));
}
let CACHE;
const SIZES = () => (CACHE = CACHE || build());

// ---- shared bits ----
const title = (z) => (z.g === 'DIN' ? `DIN ${z.id}` : z.old ? `${z.id} · ${z.old}` : z.id);
const ahText = (z) => (z.lo === z.hi ? `${num(z.lo)} Ah` : `${num(z.lo)}–${num(z.hi)} Ah`);
const dimText = (r) => (r ? `${r.L} × ${r.W} × ${r.H}` : '—');
const pathOf = (z) => `products/batteries/${z.slug}/`;
const famUrl = (v) => ctx.url(`about/retail/${v.line}/${v.fam.slug}/`);
// Product picture: a clean single-battery shot. GS Premium first, then INCOE HD; the INCOE Commercial
// picture on file is a cropped banner, so it is used last.
const PIC_ORDER = ['gs-astra/premium', 'incoe/heavy-duty', 'incoe/din', 'gs-astra/calcium', 'incoe/maintenance-free', 'incoe/premium'];
const pic = (z) => {
  const ks = z.versions.map((v) => `${v.line}/${v.fam.slug}`);
  const k = PIC_ORDER.find((x) => ks.includes(x));
  return (k ? z.versions[ks.indexOf(k)] : z.versions[0]).fam.img;
};
const vShort = (v) => v.name.replace(/^GS /, 'GS ');
const uniqNames = (z) => [...new Set(z.versions.map(vShort))];
const unitNames = (z) => [...new Set(z.units.map((u) => u.name))];
const fitsLine = (z) => {
  const u = unitNames(z);
  if (!u.length) return L(X.noUnits);
  return f(X.fits, { x: u.length > 3 ? f(X.fitsMore, { x: u.slice(0, 3).join(', '), n: u.length - 3 }) : u.join(', ') });
};
const band = (z) => X.bands.filter(([a, b]) => z.ah.some((x) => x >= a && x <= b)).map(([, , l]) => l);
const seriesOf = (v) => v.name.replace(/^(GS|INCOE) /, '');
const msg = (z, path, kind = 'product') => wa.link([t('msg.hello'), t(kind === 'product' ? 'msg.product' : 'msg.availability'), `- ${f(X.msgSize, { x: title(z) })} (${ahText(z)})`, '', `${t('msg.page')}: ${ctx.pub(path)}`, '', t('msg.qty'), t('msg.site'), t('msg.company')]);
const srcLine = () => f(X.src, { x: ['src-gs-astra-2020', 'src-incoe-2019'].map((id) => sources.find((x) => x.id === id)).filter(Boolean).map((x) => (x.titleL && x.titleL[ctx.lang]) || x.title).join('; ') });

// ---- best sellers (data/retail/batteries/fleet-rank.json) ----
const RANK = require('../../data/retail/batteries/fleet-rank.json').rank;
const LINE_DATA = Object.fromEntries(LINES);
const famRows = (fam) => [...(fam.rows || []), ...Object.keys(fam).filter((k) => k !== 'rows' && Array.isArray(fam[k]) && fam[k][0] && fam[k][0].n).flatMap((k) => fam[k])];
const strip = (x) => (x || '').replace(/^MF/, '');
function rankItems() {
  return RANK.map((e, i) => {
    const fams = LINE_DATA[e.line].FAMILIES; const pref = fams.find((f) => f.slug === e.fam);
    for (const fam of [pref, ...fams.filter((f) => f !== pref)]) {
      const rows = famRows(fam).filter((r) => [r.o, r.n].some((x) => strip(x) === e.code));
      const r = rows.find((x) => (e.mf ? /^MF/.test(x.n) || /^MF/.test(x.o || '') : !/^MF/.test(x.n))) || rows[0];
      if (!r) continue;
      const z = SIZES().find((x) => x.id === sid(r.n));
      return { i: i + 1, e, fam, r, z, line: e.line, jis: strip(r.n), href: z ? ctx.url(pathOf(z)) : ctx.url(`about/retail/${e.line}/${fam.slug}/`) };
    }
    return null;
  }).filter(Boolean);
}
const rankBand = (it) => X.bands.filter(([a, b]) => it.r.ah >= a && it.r.ah <= b).map(([, , l]) => l);
function rankCard(it) {
  const units = it.z ? unitNames(it.z) : [];
  const fd = { brand: [it.line], series: [it.fam.name], cap: rankBand(it) };
  const text = [it.e.label, it.jis, it.e.code, it.fam.name, ...units].join(' ').toLowerCase().replace(/"/g, '');
  const m = wa.link([t('msg.hello'), t('msg.product'), `- ${it.e.label} (${it.jis}, ${num(it.r.ah)} Ah)`, '', `${t('msg.page')}: ${ctx.pub('products/batteries/')}`, '', t('msg.qty'), t('msg.site'), t('msg.company')]);
  return h`<article class="pc hb-card" data-f='${raw(JSON.stringify(fd).replace(/'/g, '&#39;'))}' data-text="${text}">
  <div class="pc-media">${C.img(it.fam.img, '', { sizes: '(max-width: 600px) 50vw, 240px' })}<span class="hb-rank mono">#${it.i}</span></div>
  <div class="pc-body">
    <p class="pc-brand">${BRAND[it.line]} · ${it.fam.name.replace(/^(GS|INCOE) /, '')}</p>
    <h3 class="pc-title"><a href="${it.href}">${it.e.label}</a></h3>
    <p class="pc-app">${units.length ? f(X.fits, { x: units.length > 3 ? f(X.fitsMore, { x: units.slice(0, 3).join(', '), n: units.length - 3 }) : units.join(', ') }) : L(X.noUnits)}</p>
    <dl class="pc-specs"><div><dt>JIS</dt><dd>${it.jis}</dd></div><div><dt>${L(X.cap)}</dt><dd>${num(it.r.ah)} Ah</dd></div></dl>
  </div>
  <div class="pc-act">
    <a class="btn btn-line btn-sm" href="${it.href}"><span>${L(X.details)}</span></a>
    <a class="btn btn-wa btn-sm btn-icon" href="${m}" target="_blank" rel="noopener" data-wa aria-label="WhatsApp: ${it.e.label}">${C.icon('chat')}</a>
  </div>
</article>`;
}
function rankFacets(items) {
  const defs = [['brand', X.brand, Object.keys(BRAND).map((b) => [b, BRAND[b]]), (it) => [it.line]], ['series', X.series, [...new Set(items.map((it) => it.fam.name))].map((x) => [x, x.replace(/^GS /, 'GS Astra ')]), (it) => [it.fam.name]], ['cap', X.cap, X.bands.map(([, , l]) => [l, l]), rankBand]];
  return defs.map(([k, label, vals, get]) => {
    const counted = vals.map(([v, l]) => [v, l, items.filter((it) => get(it).includes(v)).length]).filter((x) => x[2]);
    if (counted.length < 2) return '';
    return h`<fieldset class="facet" data-facet="${k}"><legend>${L(label)}</legend>${counted.map(([v, l, n]) => h`<label class="chk"><input type="checkbox" name="${k}" value="${v}"><span>${l}</span><small>${n}</small></label>`)}</fieldset>`;
  });
}

// ---- category grid (replaces the generic grid on products/batteries/) ----
function sizeCard(z) {
  const path = pathOf(z);
  const fd = { brand: [...new Set(z.versions.map((v) => v.line))], series: [...new Set(z.versions.map(seriesOf))], use: z.use, cap: band(z) };
  const text = [z.id, z.old, title(z), ...z.versions.flatMap((v) => [v.name, ...v.rows.flatMap((r) => [r.n, r.o])]), ...unitNames(z)].filter(Boolean).join(' ').toLowerCase().replace(/"/g, '');
  return h`<article class="pc hb-card" data-f='${raw(JSON.stringify(fd).replace(/'/g, '&#39;'))}' data-text="${text}">
  <div class="pc-media">${C.img(pic(z), '', { sizes: '(max-width: 600px) 50vw, 240px' })}<span class="hb-g mono">${z.g === 'DIN' ? 'DIN' : `JIS ${z.g}`}</span></div>
  <div class="pc-body">
    <p class="pc-brand">${[...new Set(z.versions.map((v) => v.brand))].join(' · ')}</p>
    <h3 class="pc-title"><a href="${ctx.url(path)}">${title(z)}</a></h3>
    <p class="pc-app">${fitsLine(z)}</p>
    <dl class="pc-specs"><div><dt>${L(X.cap)}</dt><dd>${ahText(z)}</dd></div><div><dt>${L(X.size)}</dt><dd>${dimText(z.dim)}</dd></div></dl>
    <ul class="hb-vers">${Object.keys(BRAND).map((b) => { const ser = [...new Set(z.versions.filter((v) => v.line === b).map(seriesOf))]; return ser.length ? h`<li><b>${BRAND[b]}</b> ${ser.join(' · ')}</li>` : ''; })}</ul>
  </div>
  <div class="pc-act">
    <a class="btn btn-line btn-sm" href="${ctx.url(path)}"><span>${L(X.details)}</span></a>
    <a class="btn btn-wa btn-sm btn-icon" href="${msg(z, path)}" target="_blank" rel="noopener" data-wa aria-label="WhatsApp: ${title(z)}">${C.icon('chat')}</a>
  </div>
</article>`;
}

function facetsHtml(list) {
  const defs = [
    ['use', X.use, Object.keys(X.g).map((g) => [g, L(X.g[g])])],
    ['brand', X.brand, Object.keys(BRAND).map((b) => [b, BRAND[b]])],
    ['series', X.series, [...new Set(list.flatMap((z) => z.versions.map(seriesOf)))].map((x) => [x, x])],
    ['cap', X.cap, X.bands.map(([, , l]) => [l, l])],
  ];
  return defs.map(([k, label, vals]) => {
    const counted = vals.map(([v, l]) => [v, l, list.filter((z) => (k === 'use' ? z.use : k === 'brand' ? z.versions.map((x) => x.line) : k === 'series' ? z.versions.map(seriesOf) : band(z)).includes(v)).length]).filter((x) => x[2]);
    if (counted.length < 2) return '';
    return h`<fieldset class="facet" data-facet="${k}"><legend>${L(label)}</legend>${counted.map(([v, l, n]) => h`<label class="chk"><input type="checkbox" name="${k}" value="${v}"><span>${l}</span><small>${n}</small></label>`)}</fieldset>`;
  });
}

// The size grid, filters and search; uses catalog.js like every other category.
function grid(tabsHtml, seriesCards, path) {
  const list = SIZES();
  const items = rankItems();
  return h`<section class="sec" style="padding-top:clamp(32px,4vw,56px)" data-catalog><div class="wrap">
  ${tabsHtml}
  <div class="hb-intro"><h2 class="h-m">${L(X.sizesH)}</h2><p class="muted">${L(X.sizesLead)}</p></div>
  <div class="cat-layout">
    <aside class="cat-filters" id="filters" aria-label="${t('btn.filters')}" data-filters>
      <div class="cf-head"><h2>${t('btn.filters')}</h2><button type="button" class="link" data-clear>${t('btn.clear')}</button><button type="button" class="cf-close" data-filters-close aria-label="${s('nav.close')}">${C.icon('close')}</button></div>
      ${rankFacets(items)}
      <button type="button" class="btn btn-red cf-apply" data-filters-close><span>${t('btn.applyFilters')}</span></button>
    </aside>
    <div>
      <div class="cat-bar">
        <div class="search"><label class="sr-only" for="cq">${t('catalog.search')}</label>${C.icon('search')}<input id="cq" type="search" placeholder="${L(X.search)}" autocomplete="off" data-q></div>
        <button type="button" class="btn btn-line cf-open" data-filters-open aria-controls="filters" aria-expanded="false">${C.icon('filter')}<span>${t('btn.filters')}</span><small data-active></small></button>
        <p class="cat-count" role="status" aria-live="polite" data-cat-count data-tpl="${t('catalog.count', { n: '{n}' })}"></p>
      </div>
      <div class="pgrid" data-grid data-all="${t('catalog.all', { n: '{n}' })}">${items.map(rankCard)}</div>
      <div class="empty" data-empty hidden>
        <h2 class="h-m">${t('catalog.empty')}</h2>
        <p class="muted">${t('catalog.emptyHelp')}</p>
        <p class="actions"><button type="button" class="btn btn-line" data-clear><span>${t('btn.clear')}</span></button>${C.waBtn(t('wa.availability'), wa.link([t('msg.hello'), t('msg.availability'), '', `${t('msg.page')}: ${ctx.pub(path)}`]), 'wa')}</p>
      </div>
      <p class="small muted" style="margin-top:20px">${L(X.rankNote)} ${t('catalog.notStock')} ${srcLine()}</p>
      <h3 class="h-s" style="margin:36px 0 14px">${L(X.otherSizes)}</h3>
      <ul class="chips hb-other">${list.map((o) => h`<li><a href="${ctx.url(pathOf(o))}">${title(o)} <small>${ahText(o)}</small></a></li>`)}</ul>
    </div>
  </div>
</div></section>`;
}

// ---- one page per size ----
function detail(z, i, list) {
  const path = pathOf(z);
  const cr = [{ label: s('nav.products'), href: 'products/' }, { label: L(require('../../data/categories.json').find((c) => c.slug === 'batteries').name), href: 'products/batteries/' }, { label: title(z), href: path }];
  const sides = [...new Set(z.versions.flatMap((v) => [...v.sides]))].filter(Boolean).sort().reverse();
  const top = z.versions.flatMap((v) => v.rows).find((r) => r.TH);
  const vers = z.versions.map((v) => {
    const r = v.rows[0];
    return { v, r, types: [...new Set(v.rows.map((x) => x.n))].join(' / ') };
  });
  const uses = z.use.map((u) => L(X.g[u]).toLowerCase());
  const lede = f(X.lede, { ah: ahText(z), sz: dimText(z.dim), v: [...new Set(z.versions.map((v) => v.brand))].join(' & ') + (uses.length ? ` · ${uses.join(', ')}` : '') });
  const seriesLinks = [...new Set(z.versions.map((v) => `${v.line}/${v.fam.slug}`))].map((k) => SERIES_PAGE[k]).filter(Boolean);
  const body = h`<section class="wrap pd hb-pd">
  <div class="pd-media">
    <figure class="pd-stage rv-img">
      <span class="ghost" aria-hidden="true">${z.id}</span>
      ${C.img(pic(z), title(z), { eager: true })}
    </figure>
  </div>
  <div class="pd-info">
    ${C.crumbs(cr)}
    <p class="pd-brand">${L(X.kicker)} · ${z.g === 'DIN' ? 'DIN' : `JIS ${z.g}`}</p>
    <h1 class="pd-title">${title(z)}</h1>
    <p class="lede">${lede}</p>
    <div class="actions" style="margin-bottom:32px">
      ${C.waBtn(s('common.waQuote'), msg(z, path), 'red')}
      ${C.waBtn(s('common.waStock'), msg(z, path, 'availability'), 'line')}
    </div>
    <table class="spec">
      <caption>${t('spec.title')}</caption>
      <tbody>
        ${z.old ? h`<tr><th scope="row">${L(X.old)}</th><td>${z.old}</td></tr>` : ''}
        <tr><th scope="row">${L(X.cap)}</th><td>${ahText(z)}</td></tr>
        <tr><th scope="row">${L(X.size)}</th><td>${f(X.mm, { v: dimText(z.dim) })}</td></tr>
        ${top ? h`<tr><th scope="row">${L(X.th)}</th><td>${f(X.mm, { v: top.TH })}</td></tr>` : ''}
        ${sides.length ? h`<tr><th scope="row">${L(X.term)}</th><td>${sides.map((x) => L(X.termV[x])).join(' · ')}</td></tr>` : ''}
        <tr><th scope="row">${L(X.avail)}</th><td>${uniqNames(z).join(', ')}</td></tr>
      </tbody>
    </table>
    <p class="pd-note">${t('spec.onRequestList')} ${t('wa.note')}</p>
  </div>
</section>
<section class="sec pd-data"><div class="wrap">
  <div class="dtab rv">
    <h2 class="h-m">${L(X.vH)}</h2>
    <div class="dtab-scroll" tabindex="0" role="region" aria-label="${L(X.vH)}">
      <table class="dtab-t">
        <thead><tr>${['fam', 'n', 'ah', 'cca', 'rc', 'kg', 'dims'].map((c) => h`<th scope="col">${L(X.col[c])}</th>`)}</tr></thead>
        <tbody>${vers.map(({ v, r, types }) => h`<tr><th scope="row"><a class="hb-fam" href="${famUrl(v)}">${C.img(v.fam.img, '', { sizes: '40px', cls: 'hb-th' })}<span>${v.name}</span></a></th><td class="mono">${types}</td><td>${num(r.ah) || '—'}</td><td>${r.cca || r.ccaDin || '—'}</td><td>${r.rc || '—'}</td><td>${r.kg ? num(r.kg) : '—'}</td><td>${dimText(r.L ? r : null)}</td></tr>`)}</tbody>
      </table>
    </div>
    <p class="small muted">${L(X.vNote)} ${srcLine()}</p>
  </div>
  ${z.units.length ? h`<div class="dtab rv">
    <h2 class="h-m">${L(X.uH)}</h2>
    <div class="dtab-scroll" tabindex="0" role="region" aria-label="${L(X.uH)}">
      <table class="dtab-t">
        <thead><tr><th scope="col">${L(X.col.unit)}</th><th scope="col">${L(X.use)}</th><th scope="col">${L(X.col.as)}</th><th scope="col">${L(X.col.n)}</th></tr></thead>
        <tbody>${z.units.map((u) => h`<tr><th scope="row">${require('../lib/vehicles').thumb(u.name)}${u.name}${u.y ? h` <span class="muted">(${u.y})</span>` : ''}</th><td>${L(X.g[u.g])}</td><td>${L(X.fitAs[u.c])}</td><td class="mono">${u.t}</td></tr>`)}</tbody>
      </table>
    </div>
    <p class="small muted">${L(X.uNote)}</p>
  </div>` : ''}
</div></section>
<section class="sec sec-tight"><div class="wrap">
  <h2 class="h-s" style="margin-bottom:16px">${L(X.otherH)}</h2>
  <ul class="chips hb-other">${list.map((o) => h`<li><a href="${ctx.url(pathOf(o))}"${o === z ? raw(' aria-current="page"') : ''}>${title(o)} <small>${ahText(o)}</small></a></li>`)}</ul>
</div></section>
${seriesLinks.length ? h`<section class="sec light2"><div class="wrap">${C.sectionHead(L(X.seriesH), null, { href: ctx.url('products/batteries/'), label: cr[1].label })}<div class="pgrid">${seriesLinks.map((sl) => require('../../data/products.json').find((p) => p.slug === sl && p.publish === 'live')).filter(Boolean).map((p) => C.productCard(p))}</div></div></section>` : ''}`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ label: s('nav.home'), href: '' }, ...cr].map((c, n) => ({ '@type': 'ListItem', position: n + 1, name: c.label, item: ctx.abs(c.href) })) },
    { '@context': 'https://schema.org', '@type': 'Product', name: `${L(X.kicker)} ${title(z)}`, description: lede, url: ctx.abs(path), brand: [...new Set(z.versions.map((v) => v.brand))].map((b) => ({ '@type': 'Brand', name: b })) },
  ];
  return { path, html: page({ title: `${f(X.msgSize, { x: title(z) })} · ${ahText(z)}`, description: `${lede} ${fitsLine(z)}.`.slice(0, 300), path, section: 'products', body, jsonld: ld, ctaMsg: msg(z, path) }) };
}

const pages = () => { const list = SIZES(); return list.map((z, i) => detail(z, i, list)); };

module.exports = { grid, pages, SIZES };
