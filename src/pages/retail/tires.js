// Tyre brand guide for shops: range overview, one page per pattern, reading a tyre,
// technology, and fitment by car. Used by every `kind: "tires"` line in data/retail/lines.json.
// The line's data module (data/retail/<slug>/index.js) provides SEGMENTS, patterns, technology,
// vehicles, bySize and SOURCE_IDS. Pattern pages show only the sizes in the line's stock list.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L, s } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, tabs, sourceList, sheets, linePage, TX, lineCatalog, extraFold, sizeKey } = require('./common');

const X = {
  range: T('Range', 'Rangkaian', '产品系列'),
  reading: T('Reading a tyre', 'Membaca ban', '读懂轮胎'),
  technology: T('Technology', 'Teknologi', '技术'),
  fitment: T('Fitment by car', 'Ukuran per mobil', '按车型查规格'),
  pattern: T('Pattern', 'Pola', '花纹'),
  type: T('Type', 'Tipe', '类型'),
  rims: T('Rims', 'Pelek', '轮辋'),
  sizes: T('Sizes', 'Ukuran', '规格'),
  status: T('Status', 'Status', '状态'),
  current: T('Current range', 'Lini terbaru', '现行产品'),
  legacy: T('Not in current catalogue', 'Tidak ada di katalog terbaru', '已不在现行目录'),
  oem: T('OEM pattern', 'Pola OEM', '原厂配套花纹'),
  oemTitle: T('Listed on Dunlop’s OEM partner page', 'Tercantum di halaman mitra OEM Dunlop', '列于 Dunlop 原厂配套合作页面'),
  patternsSizes: T('{p} patterns, {n} sizes', '{p} pola, {n} ukuran', '{p} 款花纹，{n} 个规格'),
  ask: T('Ask on WhatsApp', 'Tanya lewat WhatsApp', '通过 WhatsApp 咨询'),
  askLine: T('Hello CPH, I run a shop and would like to ask about Dunlop and Falken tires:', 'Halo CPH, saya punya toko dan ingin menanyakan ban Dunlop dan Falken:', '您好 CPH，我经营一家门店，想咨询 Dunlop 和 Falken 轮胎：'),
  askPattern: T('Hello CPH, I run a shop and would like to ask about this tire:', 'Halo CPH, saya punya toko dan ingin menanyakan ban berikut:', '您好 CPH，我经营一家门店，想咨询以下轮胎：'),
  askSize: T('Ask', 'Tanya', '咨询'),
  askSizeLabel: T('Ask about {x} on WhatsApp', 'Tanyakan {x} lewat WhatsApp', '通过 WhatsApp 咨询 {x}'),
  sizeLine: T('Size', 'Ukuran', '规格'),
  // overview
  ovH1: T('Dunlop & Falken for shops', 'Dunlop & Falken untuk toko', '面向门店的 Dunlop 与 Falken'),
  ovLead: T('{n} sizes in {p} patterns for car, SUV, van, truck and motorcycle. Each pattern page explains what the tyre is for, the tread, compound and construction behind it, the sizes we supply and the car models that use them.',
    '{n} ukuran dalam {p} pola untuk mobil, SUV, van, truk dan motor. Setiap halaman pola menjelaskan kegunaan ban, desain telapak, kompon dan konstruksinya, ukuran yang kami pasok dan model mobil yang memakainya.',
    '{p} 款花纹共 {n} 个规格，覆盖轿车、SUV、厢式车、卡车和摩托车。每款花纹页面介绍轮胎用途、花纹、胶料与结构、我们供应的规格以及适配车型。'),
  ladderH: T('How the passenger range is laid out', 'Susunan rangkaian ban mobil penumpang', '乘用车胎的产品层级'),
  ladderLead: T('Start from what the customer wants, then find the size. CPH’s selling guide, built on the vehicle types and claims in each Dunlop and Falken leaflet.', 'Mulai dari kebutuhan pelanggan, lalu cari ukurannya. Panduan jual dari CPH, disusun dari jenis kendaraan dan klaim di brosur tiap pola Dunlop dan Falken.', '先了解顾客需求，再找规格。这是 CPH 的销售参考，依据各款 Dunlop 与 Falken 宣传单中的适用车型与说明整理。'),
  tier: T('Tier', 'Kelas', '档次'),
  patterns: T('Patterns', 'Pola', '花纹'),
  customer: T('The customer who', 'Pelanggan yang', '适合的顾客'),
  ladderNote: T('Tiers follow the category names Dunlop and Falken use in their catalogues and website.', 'Kelas mengikuti nama kategori yang dipakai Dunlop dan Falken di katalog dan situs webnya.', '档次名称沿用 Dunlop 与 Falken 目录及官网的分类。'),
  // pattern page
  whatItIs: T('What it is', 'Tentang ban ini', '产品概述'),
  tread: T('Tread pattern', 'Pola telapak', '花纹设计'),
  compound: T('Compound', 'Kompon', '胶料'),
  construction: T('Construction', 'Konstruksi', '结构'),
  sidewall: T('Sidewall', 'Dinding samping', '胎侧'),
  oeH: T('Original equipment', 'Ban bawaan pabrik', '原厂配套'),
  oeText: T('Dunlop states this pattern is fitted as the original tyre on: {x}.', 'Menurut Dunlop, pola ini dipasang sebagai ban bawaan pada: {x}.', 'Dunlop 表示该花纹为以下车型的原厂配套轮胎：{x}。'),
  oemText: T('Dunlop lists {x} on its OEM partner page: it is supplied to vehicle makers as original equipment. A customer replacing factory tyres like-for-like usually asks for this pattern by name.', 'Dunlop mencantumkan {x} di halaman mitra OEM-nya: pola ini dipasok ke pabrikan kendaraan sebagai ban bawaan. Pelanggan yang mengganti ban bawaan dengan yang sama biasanya menyebut pola ini.', 'Dunlop 将 {x} 列于原厂配套合作页面，即作为原厂胎供应给整车厂。按原厂胎更换的顾客通常会指名这款花纹。'),
  replaced: T('Current replacement', 'Pengganti di lini terbaru', '现行替代花纹'),
  replacedSizes: T('{n} of these sizes also in our list', '{n} ukuran yang sama juga ada di daftar kami', '其中 {n} 个规格也在我们的清单中'),
  sellBySize: T('Not in the current Dunlop material. Sell by size.', 'Tidak ada di materi Dunlop terbaru. Jual berdasarkan ukuran.', '已不在 Dunlop 现行资料中，按规格销售。'),
  techH: T('Technology', 'Teknologi', '技术'),
  claimsH: T('Maker’s test figures', 'Hasil uji pabrikan', '厂商测试数据'),
  claimsNote: T('Dunlop and Falken figures under their own test conditions. Results on the road vary.', 'Angka Dunlop dan Falken dalam kondisi uji mereka sendiri. Hasil di jalan bisa berbeda.', 'Dunlop 与 Falken 在其自身测试条件下的数据，实际道路表现会有差异。'),
  whoH: T('Who to offer it to', 'Tawarkan kepada', '推荐给谁'),
  fitOnH: T('Vehicle types (dunlop.co.id)', 'Jenis kendaraan (dunlop.co.id)', '适用车型类别（dunlop.co.id）'),
  sizesH: T('Sizes we supply', 'Ukuran yang kami pasok', '我们供应的规格'),
  sizesLeadCar: T('{n} sizes. Load and speed rating, rim width and inflated dimensions from dunlop.co.id; a dash means Dunlop’s current table does not list that size.', '{n} ukuran. Indeks beban dan kecepatan, lebar pelek dan dimensi saat dipompa dari dunlop.co.id; tanda strip berarti ukuran itu tidak ada di tabel Dunlop saat ini.', '共 {n} 个规格。载重与速度等级、轮辋宽度及充气尺寸取自 dunlop.co.id；短横线表示 Dunlop 现行表格未列出该规格。'),
  sizesLeadMoto: T('{n} sizes. Full size and rating from the catalogue or dunlop.co.id where listed.', '{n} ukuran. Ukuran lengkap dan peringkat dari katalog atau dunlop.co.id bila tercantum.', '共 {n} 个规格。完整规格及等级取自目录或 dunlop.co.id（如有）。'),
  ourSize: T('Our list', 'Daftar kami', '清单规格'),
  fullSize: T('Full size and rating', 'Ukuran lengkap dan peringkat', '完整规格及等级'),
  rimWidth: T('Rim width', 'Lebar pelek', '轮辋宽度'),
  dims: T('Width / diameter mm', 'Lebar / diameter mm', '断面宽 / 外径 mm'),
  notes: T('Notes', 'Catatan', '备注'),
  carModels: T('Car models', 'Model mobil', '车型数'),
  catSizesH: T('Catalogue size list', 'Daftar ukuran di katalog', '目录规格表'),
  motoKey: T('F front, R rear, WT with tube, TL tubeless, REINF reinforced. Load index, then speed symbol after the size (for example 46P: 170 kg at up to 150 km/h).', 'F depan, R belakang, WT dengan ban dalam, TL tubeless, REINF diperkuat. Indeks beban lalu simbol kecepatan setelah ukuran (misalnya 46P: 170 kg sampai 150 km/jam).', 'F 前轮，R 后轮，WT 有内胎，TL 无内胎，REINF 加强型。规格后为载重指数和速度符号（例如 46P：170 公斤，最高 150 公里/小时）。'),
  truckKey: T('Two load indexes (for example 147/143): single and dual fitment.', 'Dua indeks beban (misalnya 147/143): pemasangan tunggal dan ganda.', '两个载重指数（例如 147/143）：单胎与双胎安装。'),
  fitH: T('Car models for these sizes', 'Model mobil untuk ukuran ini', '这些规格的适配车型'),
  fitLead: T('{n} models from {m} makes that Dunlop lists for the sizes above. A listed size is the car’s factory size; check the placard on the driver’s door pillar.', '{n} model dari {m} merek yang dicantumkan Dunlop untuk ukuran di atas. Ukuran yang tercantum adalah ukuran bawaan mobil; cek stiker di pilar pintu pengemudi.', 'Dunlop 为上述规格列出的 {m} 个品牌共 {n} 款车型。所列为原厂规格，请核对驾驶侧门柱上的标签。'),
  allSeg: T('All {x} patterns', 'Semua pola {x}', '全部{x}花纹'),
  front: T('Front', 'Depan', '前轮'), rear: T('Rear', 'Belakang', '后轮'),
  TT: T('Tube type', 'Tube type (ban dalam)', '有内胎'), TL: T('Tubeless', 'Tubeless', '无内胎'), WT: T('With tube', 'Dengan ban dalam', '带内胎'),
  set: T('Set: tyre, tube, flap', 'Set: ban, ban dalam, flap', '套装：外胎、内胎、垫带'),
  pageSource: T('Source: {x}.', 'Sumber: {x}.', '资料来源：{x}。'),
  page: T('p. {x}', 'hlm. {x}', '第 {x} 页'),
  offLink: T('Sizes and car models from dunlop.co.id:', 'Ukuran dan model kendaraan dari dunlop.co.id:', '规格与适配车型来自 dunlop.co.id：'),
  statSizes: T('sizes we supply', 'ukuran yang kami pasok', '个供应规格'),
  statPatterns: T('patterns', 'pola', '款花纹'),
  statModels: T('car models matched', 'model mobil tercocokkan', '款适配车型'),
  statSegs: T('vehicle segments', 'segmen kendaraan', '个车辆类别'),
  segsH: T('Choose the vehicle', 'Pilih jenis kendaraan', '选择车辆类型'),
  segsLead: T('Pick a segment to see its patterns. Each card opens the pattern page with sizes and the cars that use them.', 'Pilih segmen untuk melihat polanya. Setiap kartu membuka halaman pola dengan ukuran dan mobil yang memakainya.', '选择类别查看对应花纹。每张卡片可打开花纹页面，查看规格及适配车型。'),
  sizesN: T('{n} sizes', '{n} ukuran', '{n} 个规格'),
  ladderShort: T('Choose by what the customer wants', 'Pilih sesuai kebutuhan pelanggan', '按顾客需求选择'),
  segment: T('Segment', 'Segmen', '类别'),
  byCar: T('Find by car', 'Cari per mobil', '按车型查找'),
  sizesChipsLead: T('Tap a size to ask about it on WhatsApp. Full table with rim width, dimensions and car models below.', 'Ketuk ukuran untuk menanyakannya lewat WhatsApp. Tabel lengkap dengan lebar pelek, dimensi dan model mobil ada di bawah.', '点击规格即可通过 WhatsApp 咨询。下方有含轮辋宽度、尺寸及车型的完整表格。'),
  fullTable: T('Full size table', 'Tabel ukuran lengkap', '完整规格表'),
  photo: T('Photos: Dunlop Indonesia (dunlop.co.id).', 'Foto: Dunlop Indonesia (dunlop.co.id).', '图片：Dunlop 印度尼西亚（dunlop.co.id）。'),
  more: T('+{n} more', '+{n} lagi', '另有 {n} 款'),
  sheetH: T('Catalogue page', 'Halaman katalog', '目录页'),
  sheetLead: T('The maker’s own page for this tyre, with the tread, compound and construction pictures. Tap to enlarge.', 'Halaman resmi pabrikan untuk ban ini, dengan gambar telapak, kompon dan konstruksi. Ketuk untuk memperbesar.', '厂商对此轮胎的官方介绍页，含花纹、胶料和结构图。点击放大。'),
  sheetLeadShared: T('The maker’s catalogue pages that cover this tyre. Tap to enlarge.', 'Halaman katalog pabrikan yang memuat ban ini. Ketuk untuk memperbesar.', '厂商目录中包含此轮胎的页面。点击放大。'),
  leafH: T('From the leaflet', 'Dari brosur', '宣传页要点'),
  leafLead: T('What Dunlop’s own leaflet shows for this tyre, in plain words.', 'Isi brosur resmi untuk ban ini, dengan bahasa sederhana.', '用通俗的话说明官方宣传页对这款轮胎的介绍。'),
  radarH: T('Performance against {x}', 'Performa dibanding {x}', '与 {x} 的性能对比'),
  radarLead: T('{x} = 100. Further out is better.', '{x} = 100. Makin ke luar makin baik.', '{x} = 100，越靠外越好。'),
  radarTest: T('Test:', 'Kondisi uji:', '测试条件：'),
  barsH: T('Against the {x}', 'Dibanding {x}', '与{x}对比'),
  up: T('higher is better', 'makin tinggi makin baik', '越高越好'), down: T('lower is better', 'makin rendah makin baik', '越低越好'),
  ffbH: T('Feature, what it does, what the customer gets', 'Fitur, fungsi, manfaat', '特点、作用、好处'),
  ffbF: T('Feature', 'Fitur', '特点'), ffbD: T('What it does', 'Fungsi', '作用'), ffbG: T('Customer gets', 'Manfaat', '好处'),
  usesH: T('Made for', 'Untuk', '适用'),
  scaleH: T('Where it sits: street to mud', 'Posisinya: jalan raya sampai lumpur', '定位：从公路到泥地'),
  scale: { st: T('Street terrain', 'Street terrain', '公路型'), at: T('All terrain', 'All terrain', '全地形'), mt: T('Mud terrain', 'Mud terrain', '泥地型') },
  scaleLead: T('Toward MT: bigger blocks, more grip off road, more noise and faster wear on asphalt.', 'Makin ke MT: blok lebih besar, cengkeraman off-road lebih kuat, lebih berisik dan lebih cepat aus di aspal.', '越接近 MT：花纹块越大，越野抓地越强，在沥青路上噪音越大、磨损越快。'),
  noOff: T('No current Dunlop or Falken product page.', 'Tidak ada halaman produk Dunlop atau Falken saat ini.', '目前没有 Dunlop 或 Falken 产品页面。'),
};
const f = (o, vars = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));

const LADDER = [
  { tier: T('Eco', 'Eco', '节能'), patterns: ['enasave-ec300-plus', 'enasave-ec350-plus', 'enasave-ec330'], customer: T('Wants low fuel use and long life. City cars, LCGC, compact sedans.', 'Ingin hemat bahan bakar dan awet. City car, LCGC, sedan kompak.', '注重省油和耐用。城市车、LCGC、紧凑型轿车。') },
  { tier: T('Standard', 'Standard', '标准'), patterns: ['sp-touring-r1', 'falken-sincera-sn832i', 'sp-sport-300', 'sp-31'], customer: T('Wants a dependable tyre at a good price. Small and mid-size cars, small MPVs.', 'Ingin ban andal dengan harga baik. Mobil kecil dan menengah, MPV kecil.', '想要价格合适、可靠的轮胎。小型及中型车、小型 MPV。') },
  { tier: T('Comfort', 'Comfort', '舒适'), patterns: ['sp-sport-lm705', 'falken-ziex-ze310r'], customer: T('Complains of noise or a hard ride. Family sedans and MPVs.', 'Mengeluh ban berisik atau keras. Sedan dan MPV keluarga.', '抱怨噪音大或乘坐偏硬。家用轿车和 MPV。') },
  { tier: T('Smart premium', 'Smart premium', '智能高端'), patterns: ['blue-response-tg'], customer: T('Wants comfort and longer life, or drives an EV or hybrid.', 'Ingin nyaman dan lebih awet, atau memakai mobil listrik atau hybrid.', '想要舒适且更耐用，或驾驶电动车、混动车。') },
  { tier: T('Sport', 'Sport', '运动'), patterns: ['direzza-dz102'], customer: T('Wants sharper steering and a sporty look on a sedan or hatchback.', 'Ingin kemudi lebih tajam dan tampilan sporty di sedan atau hatchback.', '希望轿车或两厢车转向更精准、外观更运动。') },
  { tier: T('Premium sport', 'Premium sport', '高端运动'), patterns: ['sp-sport-maxx-050-plus', 'sp-sport-maxx-060', 'sp-sport-maxx-050'], customer: T('Drives fast, owns a premium or performance car or a large crossover.', 'Berkendara cepat, memiliki mobil premium, mobil performa atau crossover besar.', '驾驶速度快，拥有高端车、性能车或大型跨界车。') },
];

const pn = (p) => `${p.brand === 'Falken' ? 'Falken ' : ''}${p.name}`;
const rims = (p) => {
  const r = [...new Set(p.sizes.map((x) => (x.size.match(/[-R](\d{2}(?:\.\d)?)\b/) || [])[1]).filter(Boolean))].map(Number).sort((a, b) => a - b);
  if (!r.length) return '';
  return r[0] === r[r.length - 1] ? `${r[0]}″` : `${r[0]}–${r[r.length - 1]}″`;
};
const statusTag = (p) => (p.status === 'legacy' ? h`<span class="rt-tag rt-tag-old">${L(X.legacy)}</span>` : h`<span class="rt-tag">${L(X.current)}</span>`);
const oemTag = (p) => (p.oem ? h`<span class="rt-tag rt-tag-oem" title="${L(X.oemTitle)}">${L(X.oem)}</span>` : '');

const ICONS = { tread: 'grid', compound: 'flask', construction: 'cog', sidewall: 'shield' };

const { panes } = require('../shared');
module.exports = function tires(line, R) {
  const url = (p = '') => ctx.url(lineUrl(line, p));
  const TABS = [['', X.range], ['reading-a-tyre/', X.reading], ['technology/', X.technology]];
  const P = R.patterns;
  const total = P.reduce((n, p) => n + p.sizes.length, 0);
  const lineAsk = (path) => shopMsg(path, X.askLine, [`${L(X.sizeLine)}: `]);
  const plink = (p, cls = '') => h`<a href="${url(p.slug + '/')}"${cls ? raw(` class="${cls}"`) : ''}>${pn(p)}</a>`;
  const allSources = [...new Set(['src-cph-retail-stock', ...Object.values(R.SOURCE_IDS)])];
  const tireVis = (p, eager = false) => (p.tire ? C.img(p.tire, `${p.brand} ${p.name}`, eager ? { eager: true } : {}) : C.noPhoto(p.brand, p.name));
  const card = (p) => h`<li><a class="rt-card" href="${url(p.slug + '/')}">
    <span class="rt-card-img">${tireVis(p)}</span>
    <span class="rt-card-body"><small>${L(p.group)}</small><strong>${pn(p)}</strong><span class="rt-card-meta mono">${rims(p)} · ${f(X.sizesN, { n: p.sizes.length })}</span>${p.oem ? oemTag(p) : ''}</span>
  </a></li>`;

  // ------------------------------------------------------------ overview
  // The shared catalogue layout (common.js lineCatalog): filters by brand, vehicle and rim, search by
  // name or size. The "choose by what the customer wants" selector sits folded below it.
  function overview() {
    const path = lineUrl(line);
    const bySlug = (slug) => P.find((p) => p.slug === slug);
    const segName = (k) => L((R.SEGMENTS.find((x) => x.key === k) || {}).name || k);
    const rimList = (p) => [...new Set(p.sizes.map((x) => (x.size.match(/[-R](\d{2}(?:\.\d)?)\b/) || [])[1]).filter(Boolean))];
    const segIx = (p) => R.SEGMENTS.findIndex((x) => x.key === p.segment);
    const order = [...P].sort((a, b) => (a.status === 'legacy') - (b.status === 'legacy') || segIx(a) - segIx(b) || (b.oem - a.oem) || b.sizes.length - a.sizes.length);
    const allRims = [...new Set(P.flatMap(rimList))].sort((a, b) => a - b);
    const items = order.map((p) => ({
      href: url(p.slug + '/'),
      vis: tireVis(p),
      kicker: `${p.brand} · ${segName(p.segment)}`,
      title: p.name,
      sub: p.status === 'legacy' ? L(X.legacy) : L(p.group),
      specs: [[L(X.rims), rims(p)], [L(X.sizes), String(p.sizes.length)]],
      wa: shopMsg(path, X.askPattern, [pn(p), `${L(X.sizeLine)}: `]),
      f: { brand: [p.brand], seg: [p.segment], rim: rimList(p), status: [p.status === 'legacy' ? 'legacy' : 'current'] },
      text: [pn(p), L(p.group), ...p.sizes.map((z) => `${z.key} ${sizeKey(z.key)}`)].join(' '),
    }));
    const facets = [
      { key: 'seg', label: X.segment, values: R.SEGMENTS.map((x) => [x.key, L(x.name)]) },
      { key: 'brand', label: T('Brand', 'Merek', '品牌'), values: [['Dunlop', 'Dunlop'], ['Falken', 'Falken']] },
      { key: 'rim', label: X.rims, values: allRims.map((r) => [r, `${r}″`]) },
      { key: 'status', label: X.status, values: [['current', L(X.current)], ['legacy', L(X.legacy)]] },
    ];
    const ladder = h`<div class="nd" data-needs>
    <div class="nd-tabs" role="tablist" aria-label="${L(X.ladderShort)}">${LADDER.map((l, i) => h`<button type="button" role="tab" id="nd-t${i}" aria-controls="nd-p${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-nd="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span>${L(l.tier)}</button>`)}<span class="nd-bar" aria-hidden="true"></span></div>
    <div class="nd-stage">${LADDER.map((l, i) => {
      const ps = l.patterns.map(bySlug).filter(Boolean);
      return h`<div class="nd-panel" role="tabpanel" id="nd-p${i}" aria-labelledby="nd-t${i}" data-nd-panel="${i}">
        <div class="nd-hero"><span class="nd-tire">${ps[0] ? tireVis(ps[0]) : ''}</span></div>
        <div class="nd-copy">
          <p class="nd-k mono">${String(i + 1).padStart(2, '0')} / ${String(LADDER.length).padStart(2, '0')}</p>
          <h3>${L(l.tier)}</h3>
          <p class="nd-who">${L(l.customer)}</p>
          <ul class="nd-pats">${ps.map((p, j) => h`<li style="--j:${j}"><a href="${url(p.slug + '/')}"><span class="nd-pat-img">${tireVis(p)}</span><span><strong>${pn(p)}</strong><small class="mono">${rims(p)} · ${f(X.sizesN, { n: p.sizes.length })}</small></span>${C.icon('arrow')}</a></li>`)}</ul>
        </div>
      </div>`;
    })}</div>
  </div>
  <p class="rt-note">${L(X.ladderNote)}</p>`;
    return lineCatalog({
      line, path, h1: L(line.name), lead: f(X.ovLead, { n: total, p: P.length }),
      tabsList: TABS, facets, items, ask: lineAsk(path),
      searchPh: T('Pattern or size, e.g. 185/65R15', 'Pola atau ukuran, mis. 185/65R15', '花纹或规格，例如 185/65R15'),
      extra: extraFold(X.ladderShort, X.ladderLead, ladder),
      sourcesHtml: sourceList(allSources, [TX.notPromise, X.photo]),
    });
  }

  // ------------------------------------------------------------ leaflet visuals
  // Radar of the leaflet's performance chart. Server draws the final shape; retail.js grows it from 100.
  const radar = (lf) => {
    const keys = Object.keys(lf.radar.axes); const n = keys.length;
    const vals = keys.map((k) => lf.radar.axes[k]);
    const top = Math.max(130, ...vals); const lo = 70; const RAD = 120; const cx = 170; const cy = 160;
    const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; const r = (RAD * (v - lo)) / (top - lo); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const poly = (vs) => vs.map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(',')).join(' ');
    const label = (i) => { const [x, y] = pt(i, top + 14); const anchor = Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end'; return { x, y, anchor }; };
    const vs = lf.radar.vs;
    return h`<figure class="rd" data-radar data-base="${poly(vals.map(() => 100))}" data-to="${poly(vals)}">
      <svg viewBox="-40 -10 420 340" role="img" aria-label="${f(X.radarH, { x: vs })}">
        ${[100, top].map((g) => h`<polygon class="rd-grid${g === 100 ? ' rd-100' : ''}" points="${poly(vals.map(() => g))}"/>`)}
        ${keys.map((k, i) => { const [x, y] = pt(i, top); return h`<line class="rd-ax" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; })}
        <polygon class="rd-base" points="${poly(vals.map(() => 100))}"/>
        <polygon class="rd-shape" points="${poly(vals)}" data-rd-shape/>
        ${keys.map((k, i) => { const [x, y] = pt(i, vals[i]); return h`<circle class="rd-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" data-rd-dot="${i}"/>`; })}
        ${keys.map((k, i) => { const l = label(i); return h`<text class="rd-lb" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" text-anchor="${l.anchor}"><tspan class="rd-v" x="${l.x.toFixed(1)}" dy="-2">${vals[i]}</tspan><tspan x="${l.x.toFixed(1)}" dy="14">${L(R.AXES[k])}</tspan></text>`; })}
      </svg>
      <table class="sr-only"><caption>${f(X.radarH, { x: vs })}</caption><tbody>${keys.map((k) => h`<tr><th scope="row">${L(R.AXES[k])}</th><td>${lf.radar.axes[k]}</td></tr>`)}</tbody></table>
    </figure>`;
  };
  const bars = (lf, name) => h`<div class="lbar" data-bars>${lf.bars.items.map(([k, v, dir]) => h`<div class="lbar-row">
      <p><strong>${L(R.AXES[k])}</strong> <small>${L(X[dir])}</small></p>
      <div class="lbar-track"><span class="lbar-fill" style="--v:${v / 120}"><b class="mono">${v}</b><em>${name}</em></span></div>
      <div class="lbar-track lbar-old"><span class="lbar-fill" style="--v:${100 / 120}"><b class="mono">100</b><em>${L(lf.bars.vs)}</em></span></div>
    </div>`)}</div>`;
  const ffb = (lf) => h`<div class="ffb" data-ffb>
    <div class="ffb-tabs" role="tablist" aria-label="${L(X.ffbH)}">${lf.ffb.map((x, i) => h`<button type="button" role="tab" id="ffb-t${i}" aria-controls="ffb-p${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-ffb-t="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span>${L(x.feature)}</button>`)}</div>
    <div class="ffb-stage">${lf.ffb.map((x, i) => h`<div class="ffb-flow" role="tabpanel" id="ffb-p${i}" aria-labelledby="ffb-t${i}" data-ffb-p="${i}"><ol>
      <li><small>${L(X.ffbF)}</small><strong>${L(x.feature)}</strong></li>
      <li><small>${L(X.ffbD)}</small><strong>${L(x.does)}</strong></li>
      <li class="ffb-gain"><small>${L(X.ffbG)}</small><strong>${L(x.gives)}</strong></li>
    </ol></div>`)}</div>
  </div>`;
  const scaleBar = (k) => h`<div class="gsc" data-scale="${k}" style="--at:${{ st: 0, at: 1, mt: 2 }[k]}">
    <p class="gsc-h">${L(X.scaleH)}</p>
    <div class="gsc-track"><span class="gsc-mark" aria-hidden="true"></span>${['st', 'at', 'mt'].map((x) => h`<span class="gsc-stop${x === k ? ' on' : ''}"><b class="mono">${x.toUpperCase()}</b><small>${L(X.scale[x])}</small></span>`)}</div>
    <p class="rt-note">${L(X.scaleLead)}</p>
  </div>`;
  const leafSection = (p) => {
    const lf = p.leaflet;
    if (!lf || !(lf.radar || lf.bars || lf.ffb || lf.scale)) return '';
    const chart = lf.radar ? h`<div class="leaf-chart"><h3 class="rt-h3">${f(X.radarH, { x: lf.radar.vs })}</h3><p class="rt-note">${f(X.radarLead, { x: lf.radar.vs })}</p>${radar(lf)}<p class="rd-legend"><span><i class="rd-k1"></i>${pn(p)}</span><span><i class="rd-k2"></i>${lf.radar.vs} = 100</span></p>${lf.radar.test ? h`<p class="rt-note">${L(X.radarTest)} ${L(lf.radar.test)}</p>` : ''}<p class="rt-note">${L(X.claimsNote)}</p></div>`
      : lf.bars ? h`<div class="leaf-chart"><h3 class="rt-h3">${f(X.barsH, { x: L(lf.bars.vs) })}</h3>${bars(lf, pn(p))}<p class="rt-note">${L(X.claimsNote)}</p></div>` : '';
    return h`<section class="sec sec-tight rt leaf" aria-labelledby="p-leaf"><div class="wrap">
  <div class="rt-head"><h2 id="p-leaf">${L(X.leafH)}</h2><p>${L(X.leafLead)}</p></div>
  <div class="leaf-grid${chart ? '' : ' leaf-one'}">
    ${lf.ffb ? h`<div><h3 class="rt-h3">${L(X.ffbH)}</h3>${ffb(lf)}</div>` : ''}
    ${chart}
  </div>
  ${lf.scale ? scaleBar(lf.scale) : ''}
</div></section>`;
  };

  // ------------------------------------------------------------ pattern page
  function patternPage(p) {
    const path = lineUrl(line, p.slug + '/');
    const off = p.off;
    const techs = (p.tech || []).map(R.techById).filter(Boolean);
    const replaced = p.replacedBy ? R.patternBySlug(p.replacedBy) : null;
    const moto = p.segment === 'moto' || p.segment === 'truck';
    const vehicles = [];
    p.sizes.forEach((x) => x.vehicles.forEach((v) => {
      let e = vehicles.find((y) => y.brand === v.brand && y.model === v.model);
      if (!e) { e = { ...v, sizes: [] }; vehicles.push(e); }
      if (!e.sizes.includes(x.key)) e.sizes.push(x.key);
    }));
    vehicles.sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
    const makes = [...new Set(vehicles.map((v) => v.brand))];
    const lfc = p.leaflet && (p.leaflet.radar || p.leaflet.bars);
    const claims = (p.claims || []).filter((c, i) => !lfc || (p.leaflet.keepClaims || []).includes(i));
    const prose = [['tread', X.tread, p.pattern], ['compound', X.compound, p.compound], ['construction', X.construction, p.construction], ['sidewall', X.sidewall, p.sidewall]].filter(([, , v]) => v);
    const ask = (size) => shopMsg(path, X.askPattern, [`${p.brand} ${p.name}`, `${L(X.sizeLine)}: ${size || ''}`]);
    const norm = (x) => x.toUpperCase().replace(/^(F\/R|F|R)\s+/, '').replace(/\s*M\/C|\s+MC\b/g, '').replace(/\s*-\s*/, '-').replace(/\s+(Z?R)\s*(?=\d)/, '$1').replace(/ZR(?=\d)/, 'R').trim();
    // Truck catalogue lines carry rim and load words: say them in the page language.
    const catLoc = (c) => c.replace(/, rim ([\d.]+), single ([\d,]+) kg at (\d+) psi, dual ([\d,]+) kg/, (m, r, sg, ps, d) => L(T(m, `, pelek ${r}, tunggal ${sg.replace(',', '.')} kg pada ${ps} psi, ganda ${d.replace(',', '.')} kg`, `，轮辋 ${r}，单胎 ${sg} kg（${ps} psi），双胎 ${d} kg`)));
    const catFor = (size) => (p.catSizes || []).filter((c) => (`${norm(c)} `).startsWith(`${norm(size)} `)).map((c) => catLoc(c.replace(/^(F\/R|F|R)\s+/, '')));
    const extraOf = (x) => [x.position && L(X[x.position]), x.variant, x.ply, x.tube && L(X[x.tube]), x.set ? L(X.set) : ''].filter(Boolean).join(' · ');
    const fullOf = (x) => (x.spec[0] ? x.spec.map((y) => y.size).join(' / ') : [...new Set(catFor(x.size))].join(' / '));
    const showCars = !moto && p.sizes.some((x) => x.vehicles.length);
    const showNotes = p.sizes.some((x) => extraOf(x));
    const rows = p.sizes.map((x) => {
      const sp = x.spec[0];
      return h`<tr>
      <th scope="row" class="mono">${x.size}</th>
      <td class="mono">${fullOf(x) || '—'}</td>
      ${moto ? '' : h`<td class="num mono">${sp && sp.rimWidth ? `${sp.rimWidth}″` : ''}</td><td class="num mono">${sp && sp.section ? `${sp.section} / ${sp.diameter}` : ''}</td>`}
      ${showNotes ? h`<td>${extraOf(x)}</td>` : ''}
      ${showCars ? h`<td class="num mono">${x.vehicles.length || ''}</td>` : ''}
    </tr>`;
    });
    const chips = p.sizes.map((x) => {
      const full = fullOf(x); const rating = full ? (full.match(/\s(\(?\d{2,3}(?:\/\d{2,3})?[A-Z]\)?(?:\s(?:XL|REINF))?)/) || [])[1] : '';
      return h`<li><a href="${ask(x.size)}" target="_blank" rel="noopener" data-wa aria-label="${f(X.askSizeLabel, { x: `${p.name} ${x.size}` })}"><strong class="mono">${x.size}</strong><small>${[rating, extraOf(x)].filter(Boolean).join(' · ')}</small></a></li>`;
    });
    const srcLine = p.source ? (() => {
      const label = require('../../../data/sources.json').find((y) => y.id === p.source.id);
      const doc = label && label.label ? L(label.label) : p.source.doc;
      return f(X.pageSource, { x: p.source.doc === 'leaflet' ? p.source.page : p.source.page ? `${doc}, ${f(X.page, { x: p.source.page })}` : doc });
    })() : '';
    const lead = p.concept ? L(p.concept[0]) : L(p.group);
    const head = h`<header class="ph rt-ph rt-phead">
  <div class="ph-bg" data-parallax>${C.img(p.scene, '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap rt-phead-in">
    <div>
      ${C.crumbs(crumbsFor(line, [{ label: L(p.segmentInfo.name), href: `${lineUrl(line)}#${p.segment}` }, { label: p.name }]))}
      <h1 class="rise"><small class="rt-brand">${p.brand} · ${L(p.group)}</small> ${p.name}</h1>
      <p class="lede rise rise-d1">${lead}</p>
      <p class="rt-tags rise rise-d1">${statusTag(p)}${oemTag(p)}${p.leaflet && p.leaflet.uses ? p.leaflet.uses.map((u) => h`<span class="rt-tag rt-tag-use">${L(R.USES[u])}</span>`) : ''}</p>
      <div class="actions rise rise-d2">${C.waBtn(L(X.ask), ask(''), 'wa')}</div>
    </div>
    <div class="rt-phead-tire rise rise-d1">${tireVis(p, true)}</div>
  </div>
</header>
<div class="rt-facts"><div class="wrap"><dl>
  <div><dt>${L(X.segment)}</dt><dd>${L(p.segmentInfo.name)}</dd></div>
  <div><dt>${L(X.rims)}</dt><dd class="mono">${rims(p) || '—'}</dd></div>
  <div><dt>${L(X.sizes)}</dt><dd class="mono">${p.sizes.length}</dd></div>
  ${vehicles.length ? h`<div><dt>${L(X.carModels)}</dt><dd class="mono">${vehicles.length}</dd></div>` : ''}
  ${techs.length ? h`<div><dt>${L(X.techH)}</dt><dd class="mono">${techs.length}</dd></div>` : ''}
</dl></div></div>`;
    const hasAbout = replaced || (p.concept && p.concept.length > 1) || prose.length || (p.oe && p.oe.length) || p.oem || claims.length || techs.length || (p.sellingPoints && p.sellingPoints.length) || (off && off.description && !p.pattern && ctx.lang === 'en') || (p.status === 'legacy' && !p.concept);
    const about = hasAbout ? h`<section class="sec sec-tight rt" aria-label="${L(X.whatItIs)}"><div class="wrap rt-two">
  <div>
    ${replaced ? h`<p class="rt-replace">${L(X.replaced)}: ${plink(replaced)} <span>(${f(X.replacedSizes, { n: replaced.sizes.filter((x) => p.sizes.some((y) => y.key === x.key)).length })})</span></p>` : ''}
    ${p.concept && p.concept.length > 1 ? h`<ul class="rt-list rt-concept">${p.concept.slice(1).map((c) => h`<li>${L(c)}</li>`)}</ul>` : ''}
    ${prose.length ? h`<div class="rt-know">${prose.map(([k, label, v]) => h`<article><span class="rt-know-ic">${C.icon(ICONS[k])}</span><h2 class="rt-h3">${L(label)}</h2><p>${L(v)}</p></article>`)}</div>` : ''}
    ${p.oe && p.oe.length ? h`<div class="rt-callout"><h2 class="rt-h3">${L(X.oeH)}</h2><p>${f(X.oeText, { x: p.oe.join(', ') })}</p></div>` : ''}
    ${p.oem ? h`<div class="rt-callout rt-callout-red"><h2 class="rt-h3">${L(X.oem)}</h2><p>${f(X.oemText, { x: p.name })}</p></div>` : ''}
    ${off && off.description && !p.pattern && ctx.lang === 'en' ? h`<p>${off.description}</p>` : ''}
    ${p.status === 'legacy' && !p.concept ? h`<p>${L(X.sellBySize)}</p>` : ''}
  </div>
  <div>
    ${claims.length ? h`<h2 class="rt-h3">${L(X.claimsH)}</h2><ul class="rt-claims">${claims.map((c) => h`<li><b class="mono">${c.value}</b><span><strong>${L(c.label)}</strong><small>${L(c.basis)}</small></span></li>`)}</ul><p class="rt-note">${L(X.claimsNote)}</p>` : ''}
    ${techs.length ? h`<h2 class="rt-h3">${L(X.techH)}</h2><ul class="rt-techchips">${techs.map((x) => h`<li><a href="${url('technology/')}#${x.id}"><strong>${L(x.name)}</strong><span>${L(x.notice)}</span></a></li>`)}</ul>` : ''}
    ${p.sellingPoints && p.sellingPoints.length ? h`<h2 class="rt-h3">${L(X.whoH)}</h2><ul class="rt-list">${p.sellingPoints.map((c) => h`<li>${L(c)}</li>`)}</ul>` : ''}
  </div>
</div></section>` : '';
    const pages = p.sheets.length ? h`<section class="sec sec-tight rt" aria-labelledby="p-sheet"><div class="wrap">
  <div class="rt-head"><h2 id="p-sheet">${L(X.sheetH)}</h2><p>${L(p.sheets.length > 1 || p.segment === 'moto' ? X.sheetLeadShared : X.sheetLead)}</p></div>
  ${sheets(p.sheets, X.sheetH)}
</div></section>` : '';
    const sizes = h`<section class="sec sec-tight rt rt-band" id="p-sizes" aria-labelledby="p-sizes-h"><div class="wrap">
  <div class="rt-head"><h2 id="p-sizes-h">${L(X.sizesH)}</h2><p>${f(X.sizesN, { n: p.sizes.length })}. ${L(X.sizesChipsLead)} ${L(TX.notPromise)}</p></div>
  <ul class="rt-chips">${chips}</ul>
  <details class="rt-more"><summary>${L(X.fullTable)}</summary>
    <p class="rt-note">${f(moto ? X.sizesLeadMoto : X.sizesLeadCar, { n: p.sizes.length })}</p>
    <div class="rt-scroll"><table class="rt-table rt-sizes">
      <thead><tr><th scope="col">${L(X.ourSize)}</th><th scope="col">${L(X.fullSize)}</th>${moto ? '' : h`<th scope="col" class="num">${L(X.rimWidth)}</th><th scope="col" class="num">${L(X.dims)}</th>`}${showNotes ? h`<th scope="col">${L(X.notes)}</th>` : ''}${showCars ? h`<th scope="col" class="num">${L(X.carModels)}</th>` : ''}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${p.catSizes ? h`<h3 class="rt-h3">${L(X.catSizesH)}</h3><ul class="mono rt-catsizes">${p.catSizes.map((c) => h`<li>${catLoc(c)}</li>`)}</ul><p class="rt-note">${L(p.segment === 'moto' ? X.motoKey : X.truckKey)} <a href="${url('reading-a-tyre/')}">${L(X.reading)}</a></p>` : ''}
  </details>
</div></section>`;
    const fits = vehicles.length ? h`<section class="sec sec-tight rt" aria-labelledby="p-fit"><div class="wrap">
  <div class="rt-head"><h2 id="p-fit">${L(X.fitH)}</h2><p>${f(X.fitLead, { n: vehicles.length, m: makes.length })}</p></div>
  <div class="rt-fitgrid">${makes.map((b) => h`<div><h3>${b}</h3><ul>${vehicles.filter((v) => v.brand === b).map((v) => h`<li>${v.model} <span class="rt-muted">${v.year}</span> <span class="mono rt-fitsize">${v.sizes.join(', ')}</span></li>`)}</ul></div>`)}</div>
</div></section>` : '';
    const body = h`<section class="p3-sec rt"><div class="wrap">${panes([['pn-sizes', L(X.sizesH), sizes], ['pn-about', L(X.whatItIs), about], ['pn-leaf', L(X.leafH), leafSection(p)], ['pn-sheet', L(X.sheetH), pages], ['pn-fit', L(X.fitH), fits]])}</div></section>
<section class="rt-end" aria-label="${L(TX.sources)}"><div class="wrap rt-foot">
  <p class="rt-note">${srcLine} ${off ? h`${L(X.offLink)} <a href="${off.url}" target="_blank" rel="noopener">${off.name}</a>.` : L(X.noOff)} ${p.tire ? L(X.photo) : ''}</p>
  <p><a class="link" href="${url()}#${p.segment}">${f(X.allSeg, { x: String(L(p.segmentInfo.name)).replace(/^(?!4x4)[A-Z](?=[a-z])/, (c) => c.toLowerCase()) })}${C.icon('arrow')}</a></p>
</div></section>`;
    return linePage({
      line, path, title: `${p.brand} ${p.name}`,
      description: `${p.brand} ${p.name} (${L(p.group)}): ${lead}`,
      headHtml: head, tabsHtml: tabs(line, TABS, null), body, ctaMsg: ask(''), scripts: ['retail.js'],
    });
  }

  return [overview(), ...require('./tires-guides')(line, R, { X, TABS, url, plink, pn, lineAsk, allSources, f }), ...P.map(patternPage)];
};
