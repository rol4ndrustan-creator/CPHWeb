// Brand pages: products/brand/<slug>/, one per brand with a live product. One table (pattern, use, sizes)
// and the chosen product beside it. CPH "supplies" these brands: never write "authorised distributor" here.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { slimHead, moreRow } = require('./shared');
const M = require('../lib/machines');
const SZ = require('../lib/sizes');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');
const brands = require('../../data/brands.json');
const branches = require('../../data/branches.json');
const u = (p) => ctx.url(p);
const T = (en, id, zh) => ({ en, id, zh });

// Order = number of products, largest first.
const SLUGS = [...new Set(products.map((p) => p.brand))].map((b) => [b, products.filter((p) => p.brand === b).length]).sort((a, b) => b[1] - a[1]).map(([b]) => b);
const pathOf = (slug) => `products/brand/${slug}/`;
const FIRST = 8;

// Title and one line per brand. Both only repeat what the catalogue data says.
const TEXT = {
  mobil: [T('Mobil Oil and Grease for Industry and Fleets', 'Oli dan Gemuk Mobil untuk Industri dan Armada', '美孚工业与车队用油脂'), T('Engine, gear, hydraulic, turbine and compressor oils, plus grease.', 'Oli mesin, gear, hidrolik, turbin dan kompresor, serta gemuk.', '发动机油、齿轮油、液压油、汽轮机油、压缩机油及润滑脂。')],
  westlake: [T('Westlake Tires for Trucks and Heavy Equipment', 'Ban Westlake untuk Truk dan Alat Berat', 'Westlake 卡车与工程机械轮胎'), T('Radial and bias truck tires for highway and mixed roads, and off-the-road tires for loaders.', 'Ban truk radial dan bias untuk jalan aspal dan campuran, serta ban OTR untuk loader.', '适用于公路和混合路面的子午线及斜交卡车轮胎，以及装载机用工程轮胎。')],
  hankook: [T('Hankook Tires for Trucks, Pickups and Vans', 'Ban Hankook untuk Truk, Pikap dan Van', '韩泰卡车、皮卡与厢式车轮胎'), T('Radial truck tires for highway and mixed use, and mud and all-terrain tires for 4x4 vehicles.', 'Ban truk radial untuk jalan raya dan campuran, serta ban mud terrain dan all terrain untuk 4x4.', '公路及混合用途子午线卡车轮胎，以及四驱车泥地和全地形轮胎。')],
  dunlop: [T('Dunlop Tires for Trucks and 4x4 Vehicles', 'Ban Dunlop untuk Truk dan 4x4', '邓禄普卡车与四驱车轮胎'), T('Radial and bias truck tires, light commercial tires and the Grandtrek range for SUVs.', 'Ban truk radial dan bias, ban niaga ringan, dan seri Grandtrek untuk SUV.', '子午线及斜交卡车轮胎、轻型商用车轮胎，以及 SUV 用 Grandtrek 系列。')],
  maxam: [T('Maxam Tires for Mining and Heavy Equipment', 'Ban Maxam untuk Tambang dan Alat Berat', 'Maxam 矿山与工程机械轮胎'), T('Off-the-road tires for loaders, dump trucks, graders and compactors.', 'Ban off-the-road untuk loader, dump truck, grader dan compactor.', '装载机、自卸车、平地机和压路机用工程轮胎。')],
  apollo: [T('Apollo Truck Tires', 'Ban Truk Apollo', 'Apollo 卡车轮胎'), T('Bias and radial tires for highway, mixed and off-road mine use.', 'Ban bias dan radial untuk jalan raya, campuran dan off-road tambang.', '适用于公路、混合路面及矿山非公路的斜交和子午线轮胎。')],
  'gs-astra': [T('GS Astra Batteries for Trucks and Heavy Equipment', 'Aki GS Astra untuk Truk dan Alat Berat', 'GS Astra 卡车与工程机械蓄电池'), T('Conventional, hybrid and maintenance-free batteries.', 'Aki basah, hybrid dan bebas perawatan.', '传统型、混合型和免维护蓄电池。')],
  incoe: [T('Incoe Batteries for Trucks and Fleets', 'Aki Incoe untuk Truk dan Armada', 'Incoe 卡车与车队蓄电池'), T('Premium, hybrid and maintenance-free batteries.', 'Aki seri premium, hybrid dan bebas perawatan.', '高级型、混合型和免维护蓄电池。')],
  champoil: [T('Champoil Grease for Chassis and Heavy Equipment', 'Gemuk Champoil untuk Sasis dan Alat Berat', 'Champoil 底盘与工程机械润滑脂'), T('Calcium grease for chassis and heavy equipment.', 'Gemuk kalsium untuk sasis dan alat berat.', '底盘和工程机械用钙基润滑脂。')],
  mrf: [T('MRF Truck Tires', 'Ban Truk MRF', 'MRF 卡车轮胎'), T('Bias truck tires with lug and rib patterns.', 'Ban truk bias dengan pola lug dan rib.', '块状和条形花纹的斜交卡车轮胎。')],
};
const X = {
  supplied: T('Supplied by CPH in Sulawesi and Eastern Indonesia.', 'Dipasok CPH di Sulawesi dan Indonesia Timur.', '由 CPH 供应苏拉威西及印尼东部。'),
  kProd: T('products', 'produk', '款产品'), kPat: T('tread patterns', 'pola tapak', '种花纹'), kSize: T('sizes', 'pilihan ukuran', '种规格'),
  cPat: T('Pattern', 'Pola', '花纹'), cProd: T('Product', 'Produk', '产品'), cUse: T('Used for', 'Dipakai untuk', '用途'), cSize: T('Sizes in the CPH catalogue', 'Ukuran di katalog CPH', 'CPH 目录规格'), cSpec: T('Specification', 'Spesifikasi', '规格参数'),
  wa: T('Ask on WhatsApp', 'Tanya via WhatsApp', 'WhatsApp 咨询'), noPic: T('Photo to follow', 'Foto menyusul', '照片待补'), ask: T('Ask', 'Tanyakan', '请咨询'),
  fit: T('Which Machines It Fits', 'Cocok untuk Unit Apa', '适用哪些设备'), fitLead: T('Machines that take a tire size on this page. These are suggestions; check the size on your machine first.', 'Unit yang memakai ukuran ban di halaman ini. Ini saran saja; cek dulu ukuran di unit Anda.', '使用本页轮胎规格的设备。仅供参考，请先核对您设备上的规格。'),
  other: T('Other Brands', 'Merek Lain', '其他品牌'), wh: T('Nearest Warehouse', 'Gudang Terdekat', '就近仓库'),
  read: T('How to Read Tire Sizes', 'Cara Membaca Ukuran Ban', '如何读懂轮胎规格'), oil: T('How to Choose Good Oil', 'Cara Memilih Oli Bagus', '如何选好机油'), bat: T('How to Read Battery Codes', 'Cara Membaca Kode Aki', '如何读懂蓄电池型号'),
  shop: T('For Cars and Shops', 'Untuk Mobil dan Toko', '轿车与门店产品'),
  title: { tires: T('{b} Tires in Sulawesi and Makassar', 'Ban {b} di Sulawesi dan Makassar', '苏拉威西与望加锡 {b} 轮胎'), lubricants: T('{b} Industrial Oil in Sulawesi and Makassar', 'Oli {b} Industri di Sulawesi dan Makassar', '苏拉威西与望加锡 {b} 工业润滑油'), grease: T('{b} Grease in Sulawesi and Makassar', 'Gemuk {b} di Sulawesi dan Makassar', '苏拉威西与望加锡 {b} 润滑脂'), batteries: T('{b} Batteries in Sulawesi and Makassar', 'Aki {b} di Sulawesi dan Makassar', '苏拉威西与望加锡 {b} 蓄电池') },
};
const GUIDE = { tires: ['resources/reading-tire-sizes/', X.read], lubricants: ['resources/choosing-good-oil/', X.oil], grease: ['resources/choosing-good-oil/', X.oil], batteries: ['resources/battery/', X.bat] };
const SHOP = { mobil: 'mobil-1', hankook: 'hankook-laufenn', dunlop: 'dunlop-falken', 'gs-astra': 'gs-astra', incoe: 'incoe' };
const logo = (b) => { const x = brands.find((y) => y.slug === b); return x && x.logo ? C.img(x.logo, x.name) : h`<b>${C.brandName(b)}</b>`; };
// Every brand as a logo that opens its page; shared with the Customers page.
const wall = (skip = null) => h`<ul class="p3-brands">${SLUGS.filter((b) => b !== skip).map((b) => h`<li><a href="${u(pathOf(b))}" aria-label="${C.brandName(b)}">${logo(b)}</a></li>`)}</ul>`;

const specs = (p) => p.specs.filter((x) => !['construction', 'type', 'greaseType', 'series'].includes(x.key)).map((x) => C.specValue(x));
const size = (x) => { const k = M.sizeOf(x); const href = k && SZ.href(k); return href ? h`<a href="${href}">${x}</a>` : x; };

function brandPage(b) {
  const path = pathOf(b); const name = C.brandName(b); const [h1, line] = TEXT[b];
  const items = products.filter((p) => p.brand === b);
  const cat = items[0].category; const tires = cat === 'tires';
  const sizes = [...new Set(items.flatMap((p) => [...M.sizesOf(p)]))];
  const fits = tires ? M.machines.filter((m) => m.models.some((x) => x.sizes.some((z) => sizes.includes(z)))) : [];
  const lead = `${L(line)}${ctx.lang === 'zh' ? '' : ' '}${L(X.supplied)}`;
  const figs = [[items.length, L(tires ? X.kPat : X.kProd)], ...(tires ? [[sizes.length, L(X.kSize)]] : [])];
  const row = (p, i) => { const list = tires ? p.sizes || [] : specs(p); return h`<tr data-bp-row="${p.slug}"${i ? '' : raw(' class="on"')}${i >= FIRST ? raw(' data-late') : ''}>
    <td class="bp-pic">${p.image ? C.img(p.image.src, '', { sizes: '72px' }) : h`<small>${L(X.noPic)}</small>`}</td>
    <th scope="row"><a href="${C.productUrl(p)}">${p.model}</a></th><td>${L(p.label)}</td><td class="bp-sz">${list.length ? list.map((x) => h`<span>${tires ? size(x) : x}</span>`) : h`<span class="muted">${L(X.ask)}</span>`}</td></tr>`; };
  const panel = (p, i) => h`<div class="bp-p${i ? '' : ' on'}" id="bp-${p.slug}">
    <div class="bp-img">${p.image ? C.img(p.image.src, C.productAlt(p), { sizes: '360px' }) : h`<span>${L(X.noPic)}</span>`}</div>
    <h2>${p.model}</h2><p>${(L(p.features) || [])[0] || L(p.label)}</p>
    <p class="bp-act">${C.waBtn(L(X.wa), wa.msg.product(p, name, `products/${p.category}/${p.slug}/`))}<a class="btn btn-line" href="${C.productUrl(p)}"><span>${t('btn.details')}</span></a></p></div>`;
  const body = h`${slimHead([{ label: s('nav.products'), href: 'products/' }, { label: name, href: path }], L(h1), lead, figs)}
<section class="p3-sec"><div class="wrap">
  <div class="bp" data-bp>
    <div class="bp-t"><table>
      <thead><tr><th><span class="sr-only">${s('common.photoBy')}</span></th><th>${L(tires ? X.cPat : X.cProd)}</th><th>${L(X.cUse)}</th><th>${L(tires ? X.cSize : X.cSpec)}</th></tr></thead>
      <tbody>${items.map(row)}</tbody></table>
      ${items.length > FIRST ? h`<button type="button" class="btn btn-line pg-more" data-bp-all><span>${t('catalog.all', { n: items.length })}</span></button>` : ''}</div>
    <div class="bp-side"><span class="bp-logo">${logo(b)}</span><div class="bp-ps">${items.map(panel)}</div></div>
  </div>
  ${moreRow([
    ...(fits.length ? [['fit', L(X.fit), h`<p class="mr-l">${L(X.fitLead)}</p><ul class="tags">${fits.map((m) => h`<li><a href="${u(`machines/${m.slug}/`)}">${L(m.name)}</a></li>`)}</ul>`]] : []),
    ['brands', L(X.other), wall(b)],
    ['warehouses', L(X.wh), h`<ul class="p3-wh">${branches.map((x) => h`<li><a href="${u('about/network/')}#fac-${x.slug}"><b>${x.city}</b><span>${x.address[0]}</span></a></li>`)}</ul>`],
  ], [[u(GUIDE[cat][0]), L(GUIDE[cat][1])], ...(SHOP[b] ? [[u(`about/retail/${SHOP[b]}/`), L(X.shop)]] : [])])}
  <p class="small muted p3-note">${t('catalog.notStock')}</p>
</div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: L(h1), url: ctx.abs(path), about: { '@type': 'Brand', name }, hasPart: items.map((p) => ({ '@type': 'Product', name: C.fullName(p), brand: { '@type': 'Brand', name }, url: ctx.abs(`products/${p.category}/${p.slug}/`) })) };
  const ask = wa.link([t('msg.hello'), t('msg.availability'), `- ${name}`, '', `${t('msg.page')}: ${ctx.pub(path)}`, '', t('msg.qty'), t('msg.site'), t('msg.company')]);
  return { path, html: page({ title: L(X.title[cat]).replace('{b}', name), description: lead, path, section: 'products', body, jsonld: [ld], waFab: ask, ctaMsg: ask }) };
}
module.exports = Object.assign(() => SLUGS.map(brandPage), { SLUGS, pathOf, wall, logo });
