// Lubricant brand guide for shops (kind "lubricants" in data/retail/lines.json): range overview with the
// car finder, one page per product, and a short "know your oil" page built on the maker's slides.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, tabs, sourceList, sheets, linePage, TX } = require('./common');
const finder = require('./finder');

const X = {
  range: T('Range', 'Rangkaian', '产品系列'),
  know: T('Know your oil', 'Kenali oli', '认识机油'),
  ask: T('Ask on WhatsApp', 'Tanya lewat WhatsApp', '通过 WhatsApp 咨询'),
  askLine: T('Hello CPH, I run a shop and would like to ask about Mobil oils:', 'Halo CPH, saya punya toko dan ingin menanyakan oli Mobil:', '您好 CPH，我经营一家门店，想咨询美孚机油：'),
  askProduct: T('Hello CPH, I run a shop and would like to order this oil:', 'Halo CPH, saya punya toko dan ingin memesan oli ini:', '您好 CPH，我经营一家门店，想订购这款机油：'),
  h1: T('Mobil oils for shops', 'Oli Mobil untuk toko', '面向门店的美孚机油'),
  lead: T('{p} engine oils and {g} transmission fluids, from Mobil 1 to Mobil Special and Delvac. Type your customer’s car and see the oil Mobil recommends.', '{p} oli mesin dan {g} oli transmisi, dari Mobil 1 sampai Mobil Special dan Delvac. Ketik mobil pelanggan Anda dan lihat oli yang direkomendasikan Mobil.', '{p} 款机油和 {g} 款变速箱油，从美孚 1 号到 Mobil Special 和 Delvac。输入顾客的车型，即可查看美孚推荐的机油。'),
  byCar: T('Find oil by car', 'Cari oli per mobil', '按车型找机油'),
  statOils: T('engine oils', 'oli mesin', '款机油'),
  statGear: T('transmission fluids', 'oli transmisi', '款变速箱油'),
  statCars: T('car models in Mobil’s table', 'model mobil di tabel Mobil', '款车型在美孚推荐表中'),
  finderH: T('The right oil for each car', 'Oli yang tepat untuk tiap mobil', '按车型选对机油'),
  finderLead: T('Mobil’s own recommendation per model, with the tyres that fit the same car.', 'Rekomendasi Mobil per model, lengkap dengan ban yang cocok untuk mobil yang sama.', '美孚按车型给出的推荐，并附上同一车型适用的轮胎。'),
  rangeH: T('The range', 'Rangkaian produk', '产品系列'),
  rangeLead: T('Filter by fuel and oil type. Each card opens the product with its standards and the cars that use it.', 'Saring berdasarkan bahan bakar dan jenis oli. Setiap kartu membuka produk dengan standar dan mobil yang memakainya.', '按燃油和机油类型筛选。点击卡片可查看产品标准及适用车型。'),
  fuelF: T('Fuel', 'Bahan bakar', '燃油'),
  typeF: T('Type', 'Jenis', '类型'),
  all: T('All', 'Semua', '全部'),
  petrol: T('Petrol', 'Bensin', '汽油'), diesel: T('Diesel', 'Diesel', '柴油'), hybrid: T('Hybrid', 'Hybrid', '混动'),
  full: T('Full synthetic', 'Full synthetic', '全合成'), tech: T('Synthetic technology', 'Synthetic technology', '合成技术'), mineral: T('Mineral', 'Mineral', '矿物油'), gear: T('Transmission', 'Transmisi', '变速箱'),
  shown: T('{n} products', '{n} produk', '{n} 款产品'),
  noneF: T('Nothing matches both filters.', 'Tidak ada yang cocok dengan kedua saringan.', '没有同时符合两个条件的产品。'),
  tier: { flagship: T('Flagship', 'Flagship', '旗舰'), premium: T('Premium', 'Premium', '高端'), standard: T('Standard', 'Standar', '标准'), diesel: T('Diesel', 'Diesel', '柴油'), gear: T('Transmission', 'Transmisi', '变速箱') },
  cmpH: T('Mobil 1 after the engine test', 'Mobil 1 setelah uji mesin', '美孚 1 号发动机测试后'),
  cmpLead: T('Test photos from Mobil. Drag the line: left is the comparison oil, right is Mobil 1.', 'Foto uji dari Mobil. Geser garisnya: kiri oli pembanding, kanan Mobil 1.', '美孚测试照片。拖动分割线：左为对比机油，右为美孚 1 号。'),
  piston: T('Pistons', 'Piston', '活塞'), pan: T('Oil pan', 'Bak oli', '油底壳'),
  other: T('Comparison oil', 'Oli pembanding', '对比机油'),
  slider: T('Compare {x}', 'Bandingkan {x}', '对比{x}'),
  txH: T('Transmission fluid by gearbox', 'Oli transmisi per jenis girboks', '按变速箱类型选油'),
  txLead: T('Pick the gearbox in your customer’s car to see the fluid it takes.', 'Pilih jenis girboks di mobil pelanggan untuk melihat olinya.', '选择顾客车上的变速箱类型，查看对应的油品。'),
  txDoes: T('What the fluid does', 'Fungsi oli', '油品作用'), txVisc: T('Thickness', 'Kekentalan', '黏度'), txSpec: T('Specification', 'Spesifikasi', '规格'), txInt: T('Change every', 'Ganti setiap', '更换周期'),
  product: T('Our product', 'Produk kami', '我们的产品'),
  // product page
  visc: T('Viscosity', 'Viskositas', '黏度'), type: T('Type', 'Jenis', '类型'), fuel: T('Fuel', 'Bahan bakar', '燃油'), pack: T('Pack', 'Kemasan', '包装'),
  whatH: T('Why choose it', 'Kenapa memilih oli ini', '选择理由'),
  claimsH: T('Mobil’s test figures', 'Hasil uji Mobil', '美孚测试数据'),
  claimsNote: T('Figures from Mobil under the test named. Results vary with engine, fuel, temperature and driving.', 'Angka dari Mobil dengan uji yang disebutkan. Hasil bervariasi menurut mesin, bahan bakar, suhu dan cara berkendara.', '数据来自美孚所列测试，实际效果因发动机、燃油、温度和驾驶条件而异。'),
  stdH: T('Standards and approvals', 'Standar dan persetujuan', '标准与认证'),
  stdLead: T('Match these against the owner’s manual. API SQ and SP are the newest petrol engine grades.', 'Cocokkan dengan buku manual pemilik. API SQ dan SP adalah grade terbaru untuk mesin bensin.', '请与车主手册核对。API SQ 和 SP 是最新的汽油发动机等级。'),
  oemH: T('Vehicle maker approvals', 'Persetujuan pabrikan kendaraan', '整车厂认证'),
  makersH: T('Maker specifications it covers', 'Spesifikasi pabrikan yang dipenuhi', '适用的制造商规格'),
  hybridsH: T('Also for these hybrid and electric drives', 'Juga untuk penggerak hybrid dan listrik ini', '也适用于以下混动和电动驱动'),
  slideH: T('The Mobil slide', 'Slide dari Mobil', '美孚资料页'),
  slideLead: T('The maker’s own page for this product. Tap to enlarge.', 'Halaman resmi pabrikan untuk produk ini. Ketuk untuk memperbesar.', '厂商对此产品的官方说明页。点击放大。'),
  carsH: T('Cars Mobil recommends it for', 'Mobil yang direkomendasikan memakai oli ini', '美孚推荐使用此油的车型'),
  carsLead: T('{n} models in Mobil’s table. A filled dot is Mobil’s first choice, an open dot the alternative. Tap a car for its tyres too.', '{n} model di tabel Mobil. Titik penuh adalah pilihan utama Mobil, titik kosong alternatif. Ketuk mobil untuk melihat bannya juga.', '美孚推荐表中共 {n} 款车型。实心点为美孚首选，空心点为备选。点击车型可同时查看轮胎。'),
  family: T('Other grades in this family', 'Grade lain di keluarga ini', '同系列其他等级'),
  fits: T('Fits', 'Cocok untuk', '适用'),
  page: T('Mobil 4W presentation 2026, slide {x}.', 'Presentasi Mobil 4W 2026, slide {x}.', '美孚 4W 产品资料 2026，第 {x} 页。'),
  backAll: T('All Mobil products', 'Semua produk Mobil', '全部美孚产品'),
  // know your oil
  kH1: T('Know your oil', 'Kenali oli', '认识机油'),
  kLead: T('Five things a shop needs to explain engine oil to a customer, each with Mobil’s own picture.', 'Lima hal yang perlu toko ketahui untuk menjelaskan oli kepada pelanggan, masing-masing dengan gambar dari Mobil.', '门店向顾客讲解机油需要了解的五件事，每项都附美孚原图。'),
  baseH: T('Mineral or synthetic', 'Mineral atau sintetis', '矿物油还是合成油'),
  baseText: T('Mineral base oil is distilled from crude oil: its molecules differ in size, so it lubricates less evenly. Synthetic base oil is made chemically: the molecules are all the same size and there is nothing unwanted in it.', 'Base oil mineral dihasilkan dari penyulingan minyak bumi: molekulnya beragam, sehingga pelumasannya tidak seragam. Base oil sintetis dibuat secara kimia: molekulnya seragam dan tidak ada molekul yang tidak diinginkan.', '矿物基础油由原油蒸馏而来，分子大小不一，润滑不够均匀。合成基础油经化学合成，分子大小一致，不含杂质分子。'),
  baseOurs: T('Our range by base oil', 'Produk kami per jenis base oil', '我们的产品按基础油分类'),
  addH: T('What the additives do', 'Fungsi aditif', '添加剂的作用'),
  addText: T('Additives make the base oil better, give it new properties and cancel its weak points.', 'Aditif meningkatkan kemampuan base oil, menambah karakteristik baru dan menetralkan kelemahannya.', '添加剂提升基础油性能，赋予新特性并抵消其弱点。'),
  add: [
    [T('Protect the oil', 'Proteksi pelumas', '保护油品'), T('Anti-oxidants, metal de-activators and anti-foam stop sludge, oxidation and foam.', 'Anti oksidan, metal de-activator dan anti foam mencegah sludge, oksidasi dan buih.', '抗氧化剂、金属钝化剂和抗泡剂防止油泥、氧化和起泡。')],
    [T('Shape how it flows', 'Karakter pelumas', '调节流动特性'), T('Pour point depressants, viscosity index improvers and friction modifiers keep it flowing in the cold and steady across temperatures.', 'Pour point depressant, viscosity index improver dan friction modifier menjaga oli tetap mengalir saat dingin dan stabil di rentang suhu.', '降凝剂、黏度指数改进剂和摩擦改进剂让油在低温下流动，并在不同温度下保持稳定。')],
    [T('Protect the engine', 'Proteksi komponen', '保护发动机'), T('Anti-wear, anti-corrosion, dispersants, detergents and seal-swell controllers cut wear, rust, dirt and leaks.', 'Anti wear, anti corrosion, dispersant, detergent dan seal-swell controller mengurangi keausan, karat, kotoran dan kebocoran.', '抗磨剂、防腐剂、分散剂、清净剂和密封膨胀控制剂减少磨损、锈蚀、污垢和渗漏。')],
  ],
  viscH: T('Reading 0W-20', 'Membaca 0W-20', '读懂 0W-20'),
  viscText: T('Pick a grade. The number before W is the cold start rating, the number after it the thickness when hot.', 'Pilih grade. Angka sebelum W menunjukkan kemampuan start dingin, angka sesudahnya kekentalan saat panas.', '选择一个等级。W 前的数字代表低温启动性能，W 后的数字代表高温时的黏度。'),
  cold: T('Cold start', 'Start dingin', '低温启动'), hot: T('Hot thickness', 'Kekentalan saat panas', '高温黏度'),
  coldText: T('A lower number before W starts more easily in the cold.', 'Angka lebih rendah sebelum W membuat mesin lebih mudah dihidupkan saat dingin.', 'W 前数字越小，低温越容易启动。'),
  hotText: T('A higher number after W suits high speed or heavy load better.', 'Angka lebih tinggi sesudah W lebih cocok untuk kecepatan tinggi atau beban berat.', 'W 后数字越大，越适合高速或重载。'),
  regionH: T('What car makers usually ask for', 'Yang umumnya diminta pabrikan mobil', '各地车企通常要求'),
  apiH: T('API SP and SQ', 'API SP dan SQ', 'API SP 与 SQ'),
  apiText: T('API SP is the American Petroleum Institute grade for modern petrol engines with direct injection and turbo: it protects against low-speed pre-ignition (LSPI), timing chain wear and hot deposits. API SQ goes further: better LSPI protection for small, powerful engines, more wear protection and a cleaner engine.', 'API SP adalah standar American Petroleum Institute untuk mesin bensin modern dengan injeksi langsung dan turbo: melindungi dari pra-pengapian kecepatan rendah (LSPI), keausan rantai waktu dan endapan suhu tinggi. API SQ lebih jauh lagi: perlindungan LSPI lebih baik untuk mesin kecil bertenaga besar, perlindungan keausan lebih tinggi dan mesin lebih bersih.', 'API SP 是美国石油学会针对直喷和涡轮增压现代汽油机的等级：防止低速早燃 (LSPI)、正时链磨损和高温沉积。API SQ 更进一步：为小排量高功率发动机提供更好的 LSPI 保护、更强的抗磨性和更好的清洁性。'),
  apiOurs: T('Ours with API SQ', 'Produk kami dengan API SQ', '我们符合 API SQ 的产品'),
  gearH: T('Gearbox oil is not engine oil', 'Oli girboks bukan oli mesin', '变速箱油不同于机油'),
  gearText: T('Manual gearboxes take thick MTF, automatics ATF, and CVTs the thinnest, CVTF. Each has its own change interval.', 'Girboks manual memakai MTF yang kental, otomatis memakai ATF, dan CVT memakai yang paling encer, CVTF. Masing-masing punya interval ganti sendiri.', '手动变速箱用较稠的 MTF，自动变速箱用 ATF，CVT 用最稀的 CVTF。各有不同的更换周期。'),
  slidesH: T('Mobil’s pictures', 'Gambar dari Mobil', '美孚原图'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
const km = (n) => n.toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US');
const fuels = (p) => p.fuel ? p.fuel.map((x) => L(X[x])).join(' · ') : '';
const baseName = (p) => (p.kind !== 'engine' ? L(X.gear) : L(X[p.base]));

module.exports = function lubricants(line, R) {
  const url = (p = '') => ctx.url(lineUrl(line, p));
  const TABS = [['', X.range], ['know-your-oil/', X.know]];
  const engine = R.products.filter((p) => p.kind === 'engine');
  const gear = R.products.filter((p) => p.kind !== 'engine');
  const lineAsk = (path) => shopMsg(path, X.askLine, [`${L(X.product)}: `]);
  const sources = [R.SOURCE];

  const bottle = (p, eager = false) => C.img(p.img, p.name, eager ? { eager: true } : {});
  const card = (p) => h`<li data-fuel="${(p.fuel || []).join(' ')}" data-base="${p.kind === 'engine' ? p.base : 'gear'}"><a class="lb-card lb-${p.fam.tone}" href="${url(p.slug + '/')}">
    <span class="lb-card-img">${bottle(p)}</span>
    <span class="lb-card-body"><small>${p.kind === 'engine' ? h`${L(X.tier[p.tier])} · ${baseName(p)}` : L(X.tier[p.tier])}</small><strong>${p.name.replace(` ${p.visc}`, '')}</strong><span class="lb-visc mono">${p.visc}</span>${p.fuel ? h`<span class="lb-fuel">${fuels(p)}</span>` : ''}</span>
  </a></li>`;

  // ------------------------------------------------------------ overview
  function overview() {
    const path = lineUrl(line);
    const head = h`<header class="ph rt-ph lb-hero">
  <div class="ph-bg">${C.img('retail/dunlop-falken/scene/sp-sport-maxx-050-plus', '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap lb-hero-in">
    <div>
      ${C.crumbs(crumbsFor(line).slice(0, -1).concat([{ label: L(line.name) }]))}
      <h1 class="rise">${L(X.h1)}</h1>
      <p class="lede rise rise-d1">${f(X.lead, { p: engine.length, g: gear.length })}</p>
      <div class="actions rise rise-d2"><a class="btn btn-red" href="#cari">${C.icon('search')}<span>${L(X.byCar)}</span></a>${C.waBtn(L(X.ask), lineAsk(path), 'line')}</div>
    </div>
    <div class="lb-hero-bottles">${C.img(R.HERO, 'Mobil 1', { eager: true, sizes: '(max-width: 960px) 100vw, 55vw' })}</div>
  </div>
  <div class="wrap"><dl class="rt-stats rise rise-d2"><div><dt>${L(X.statOils)}</dt><dd>${engine.length}</dd></div><div><dt>${L(X.statGear)}</dt><dd>${gear.length}</dd></div><div><dt>${L(X.statCars)}</dt><dd>${R.cars.length}</dd></div></dl></div>
</header>`;
    const chip = (group, key, label, on) => h`<li><button type="button" data-lb-${group}="${key}" aria-pressed="${on ? 'true' : 'false'}">${L(label)}</button></li>`;
    const body = h`
<section class="sec rt fd-sec" aria-labelledby="h-cari"><div class="wrap">
  <div class="rt-head"><h2 id="h-cari">${L(X.finderH)}</h2><p>${L(X.finderLead)}</p></div>
  ${finder.block(path, { id: 'cari' })}
  ${finder.table()}
</div></section>
<section class="sec sec-tight rt rt-band" aria-labelledby="h-range"><div class="wrap" data-lb-filter data-count-t="${L(X.shown)}">
  <div class="rt-head rt-head-row"><h2 id="h-range">${L(X.rangeH)}</h2><p>${L(X.rangeLead)}</p></div>
  <div class="lb-filters">
    <div><span>${L(X.fuelF)}</span><ul>${chip('fuel', '', X.all, true)}${['petrol', 'diesel', 'hybrid'].map((k) => chip('fuel', k, X[k]))}</ul></div>
    <div><span>${L(X.typeF)}</span><ul>${chip('base', '', X.all, true)}${['full', 'tech', 'mineral', 'gear'].map((k) => chip('base', k, X[k]))}</ul></div>
    <p class="lb-count mono" data-lb-count aria-live="polite">${f(X.shown, { n: R.products.length })}</p>
  </div>
  <ul class="lb-cards" data-lb-cards>${R.products.map(card)}</ul>
  <p class="rt-empty" data-lb-empty hidden>${L(X.noneF)}</p>
</div></section>
<section class="sec rt lb-dark" aria-labelledby="h-cmp"><div class="wrap">
  <div class="rt-head"><h2 id="h-cmp">${L(X.cmpH)}</h2><p>${L(X.cmpLead)}</p></div>
  <div class="lb-cmps">${R.COMPARE.map((c) => h`<figure class="lb-cmp" data-cmp style="--p:50%">
    <h3 class="lb-cmp-name">${L(X[c.key])}</h3>
    <div class="lb-cmp-frame">${C.img(c.b, `${L(X[c.key])}: Mobil 1`)}<div class="lb-cmp-a">${C.img(c.a, `${L(X[c.key])}: ${L(X.other)}`)}</div><span class="lb-cmp-line" aria-hidden="true"><i></i></span>
      <span class="lb-cmp-tag lb-cmp-tag-a">${L(X.other)}</span><span class="lb-cmp-tag lb-cmp-tag-b">Mobil 1</span>
      <input type="range" min="0" max="100" value="50" aria-label="${f(X.slider, { x: String(L(X[c.key])).toLowerCase() })}"></div>
  </figure>`)}</div>
</div></section>
<section class="sec rt" aria-labelledby="h-tx"><div class="wrap">
  <div class="rt-head"><h2 id="h-tx">${L(X.txH)}</h2><p>${L(X.txLead)}</p></div>
  <div class="lb-tx" data-lb-tx>
    <div class="lb-tx-tabs" role="tablist" aria-label="${L(X.txH)}">${R.TRANSMISSIONS.map((x, i) => h`<button type="button" role="tab" id="tx-${x.key}" aria-controls="txp-${x.key}" aria-selected="${i ? 'false' : 'true'}" data-tx="${x.key}">${C.img(x.img, '')}<span>${L(x.name)}<small>${x.fluid}</small></span></button>`)}</div>
    ${R.TRANSMISSIONS.map((x, i) => { const p = R.bySlug(x.product); return h`<div class="lb-tx-panel" role="tabpanel" id="txp-${x.key}" aria-labelledby="tx-${x.key}" data-tx-panel="${x.key}"${i ? raw(' data-off') : ''}>
      <dl class="rt-defs"><div><dt>${L(X.txDoes)}</dt><dd>${L(x.does)}</dd></div><div><dt>${L(X.txVisc)}</dt><dd>${L(x.visc)}</dd></div><div><dt>${L(X.txSpec)}</dt><dd>${typeof x.spec === 'string' ? x.spec : L(x.spec)}</dd></div><div><dt>${L(X.txInt)}</dt><dd class="mono">${km(x.interval[0])} – ${km(x.interval[1])} km</dd></div></dl>
      <p class="rt-note">${L(x.note)}</p>
      <a class="lb-mini" href="${url(p.slug + '/')}"><span class="lb-mini-img">${bottle(p)}</span><span><small>${L(X.product)}</small><strong>${p.name}</strong><span>${L(p.fits)}</span></span>${C.icon('arrow')}</a>
    </div>`; })}
  </div>
</div></section>
${sourceList(sources, [TX.notPromise])}`;
    return linePage({ line, path, title: L(X.h1), description: f(X.lead, { p: engine.length, g: gear.length }), headHtml: head, tabsHtml: tabs(line, TABS, ''), body, ctaMsg: lineAsk(path), scripts: ['retail.js'] });
  }

  // ------------------------------------------------------------ product page
  function productPage(p) {
    const path = lineUrl(line, p.slug + '/');
    const ask = shopMsg(path, X.askProduct, [p.name, `${L(X.pack)}: ${(p.pack || []).join(' / ')}`]);
    const cars = R.carsFor(p.slug);
    const makes = [...new Set(cars.map((c) => c.make))];
    const sibs = R.products.filter((x) => x.family === p.family && x.slug !== p.slug);
    const val = (v) => (typeof v === 'string' ? v : L(v));
    const head = h`<header class="ph rt-ph lb-phead lb-${p.fam.tone}">
  <div class="wrap lb-phead-in">
    <div>
      ${C.crumbs(crumbsFor(line, [{ label: p.name }]))}
      <h1 class="rise"><small class="rt-brand">${p.kind === 'engine' ? h`${L(X.tier[p.tier])} · ${baseName(p)}` : L(X.tier[p.tier])}</small> ${p.name}</h1>
      <p class="lede rise rise-d1">${p.fits ? L(p.fits) : L(p.points[0])}</p>
      <div class="actions rise rise-d2">${C.waBtn(L(X.ask), ask, 'wa')}${cars.length ? h`<a class="btn btn-line" href="#p-cars"><span>${L(X.carsH)}</span></a>` : ''}</div>
    </div>
    <div class="lb-phead-img">${bottle(p, true)}</div>
  </div>
</header>
<div class="rt-facts"><div class="wrap"><dl>
  <div><dt>${L(X.visc)}</dt><dd class="mono">${p.visc}</dd></div>
  <div><dt>${L(X.type)}</dt><dd>${p.base ? L(X[p.base]) : L(X.gear)}</dd></div>
  ${p.fuel ? h`<div><dt>${L(X.fuel)}</dt><dd>${fuels(p)}</dd></div>` : ''}
  ${p.pack ? h`<div><dt>${L(X.pack)}</dt><dd class="mono">${p.pack.join(' / ')}</dd></div>` : ''}
</dl></div></div>`;
    const body = h`
<section class="sec sec-tight rt" aria-labelledby="p-why"><div class="wrap rt-two">
  <div>
    <h2 class="rt-h3" id="p-why">${L(X.whatH)}</h2>
    <ul class="rt-list lb-points">${p.points.map((x) => h`<li>${L(x)}</li>`)}</ul>
    ${p.claims.length ? h`<h2 class="rt-h3">${L(X.claimsH)}</h2><ul class="rt-claims">${p.claims.map((c) => h`<li><b class="mono">${val(c.value)}</b><span><strong>${L(c.label)}</strong><small>${L(c.basis)}</small></span></li>`)}</ul><p class="rt-note">${L(X.claimsNote)}</p>` : ''}
  </div>
  <div>
    ${p.api.length ? h`<h2 class="rt-h3">${L(X.stdH)}</h2><ul class="lb-std">${p.api.map((x) => h`<li class="mono">${x}</li>`)}</ul>${p.kind === 'engine' ? h`<p class="rt-note">${L(X.stdLead)} <a href="${url('know-your-oil/')}#api">${L(X.apiH)}</a></p>` : ''}` : ''}
    ${p.oem.length ? h`<h2 class="rt-h3">${L(X.oemH)}</h2><ul class="lb-std lb-std-oem">${p.oem.map((x) => h`<li class="mono">${x}</li>`)}</ul>` : ''}
    ${p.makers ? h`<h2 class="rt-h3">${L(X.makersH)}</h2><ul class="rt-list lb-makers">${p.makers.map((x) => { const [a, b] = x.split(/:\s(.+)/); return h`<li><strong>${a}</strong> ${b}</li>`; })}</ul>` : ''}
    ${p.hybrids ? h`<h2 class="rt-h3">${L(X.hybridsH)}</h2><ul class="lb-std">${p.hybrids.map((x) => h`<li>${x}</li>`)}</ul>` : ''}
  </div>
</div></section>
<section class="sec sec-tight rt rt-band" aria-labelledby="p-slide"><div class="wrap">
  <div class="rt-head"><h2 id="p-slide">${L(X.slideH)}</h2><p>${L(X.slideLead)}</p></div>
  ${sheets([p.slide], X.slideH)}
</div></section>
${cars.length ? h`<section class="sec sec-tight rt" id="p-cars" aria-labelledby="p-cars-h"><div class="wrap">
  <div class="rt-head"><h2 id="p-cars-h">${L(X.carsH)}</h2><p>${f(X.carsLead, { n: cars.length })}</p></div>
  <div class="rt-fitgrid lb-cars">${makes.map((m) => h`<div><h3>${m}</h3><ul>${cars.filter((c) => c.make === m).map((c) => h`<li><a href="${url()}?car=${encodeURIComponent(`${c.make}|${c.model}`)}#cari"><i class="lb-dot${c.rank === 1 ? ' on' : ''}" aria-label="${c.rank === 1 ? L(finder.F.first) : L(finder.F.second)}"></i>${c.model}</a></li>`)}</ul></div>`)}</div>
</div></section>` : ''}
${sibs.length ? h`<section class="sec sec-tight rt rt-band" aria-labelledby="p-fam"><div class="wrap">
  <div class="rt-head"><h2 id="p-fam">${L(X.family)}</h2></div>
  <ul class="lb-cards lb-cards-sm">${sibs.map(card)}</ul>
</div></section>` : ''}
<section class="sec sec-tight rt" aria-label="${L(TX.sources)}"><div class="wrap rt-foot">
  <p class="rt-note">${f(X.page, { x: p.source.page })}</p>
  <p><a class="link" href="${url()}">${L(X.backAll)}${C.icon('arrow')}</a></p>
</div></section>`;
    return linePage({ line, path, title: p.name, description: `${p.name}: ${L(p.points[0])}`, headHtml: head, tabsHtml: tabs(line, TABS, null), body, ctaMsg: ask });
  }

  // ------------------------------------------------------------ know your oil
  function know() {
    const path = lineUrl(line, 'know-your-oil/');
    const grades = [...new Set(engine.map((p) => p.visc))].sort((a, b) => parseInt(a, 10) - parseInt(b, 10) || parseInt(a.split('-')[1], 10) - parseInt(b.split('-')[1], 10));
    const plinks = (list) => list.map((p, i) => h`${i ? ', ' : ''}<a href="${url(p.slug + '/')}">${p.short}</a>`);
    const block = (id, title, text, pics, extra = '') => h`<section class="sec sec-tight rt lb-know" id="${id}" aria-labelledby="k-${id}"><div class="wrap lb-know-in">
  <div><h2 id="k-${id}">${L(title)}</h2><p class="lb-know-text">${L(text)}</p>${extra}</div>
  <div>${sheets(pics.map(R.slide), X.slidesH)}</div>
</div></section>`;
    const body = h`
${block('base', X.baseH, X.baseText, [1], h`<h3 class="rt-h3">${L(X.baseOurs)}</h3><dl class="rt-defs">${['full', 'tech', 'mineral'].map((b) => h`<div><dt>${L(X[b])}</dt><dd>${plinks(engine.filter((p) => p.base === b))}</dd></div>`)}</dl>`)}
${block('additives', X.addH, X.addText, [2], h`<ul class="lb-add">${X.add.map(([a, b]) => h`<li><strong>${L(a)}</strong><span>${L(b)}</span></li>`)}</ul>`)}
${block('viscosity', X.viscH, X.viscText, [32], h`<div class="lb-dec" data-lb-dec>
  <ul class="lb-dec-grades">${grades.map((g, i) => h`<li><button type="button" aria-pressed="${i ? 'false' : 'true'}" data-grade="${g}">${g}</button></li>`)}</ul>
  <div class="lb-dec-out" aria-live="polite"><p class="lb-dec-big mono"><b data-dec-cold>${grades[0].split('W')[0]}W</b>-<b data-dec-hot>${grades[0].split('-')[1]}</b></p>
  <dl class="rt-defs"><div><dt>${L(X.cold)}</dt><dd>${L(X.coldText)}</dd></div><div><dt>${L(X.hot)}</dt><dd>${L(X.hotText)}</dd></div></dl></div>
</div>
<h3 class="rt-h3">${L(X.regionH)}</h3><dl class="rt-defs">${R.REGIONS.map((r) => h`<div><dt>${L(r.name)}</dt><dd>${L(r.oil)} <span class="rt-muted">${r.makes.join(', ')}</span></dd></div>`)}</dl>`)}
${block('api', X.apiH, X.apiText, [29, 30], h`<h3 class="rt-h3">${L(X.apiOurs)}</h3><p>${plinks(engine.filter((p) => p.api.includes('API SQ')))}</p>`)}
${block('gearbox', X.gearH, X.gearText, [27, 20], h`<dl class="rt-defs">${R.TRANSMISSIONS.map((x) => h`<div><dt>${L(x.name)} · ${x.fluid}</dt><dd>${L(x.visc)}. ${L(X.txInt)} <span class="mono">${km(x.interval[0])} – ${km(x.interval[1])} km</span>. <a href="${url(x.product + '/')}">${R.bySlug(x.product).name}</a></dd></div>`)}</dl>`)}
${sourceList(sources)}`;
    return linePage({ line, path, title: `${L(X.kH1)} · ${L(line.name)}`, description: L(X.kLead), head: { crumbs: crumbsFor(line, [{ label: L(X.kH1) }]), h1: L(X.kH1), lead: L(X.kLead), photo: 'retail/dunlop-falken/scene/sp-touring-r1' }, tabsHtml: tabs(line, TABS, 'know-your-oil/'), body, ctaMsg: lineAsk(path), scripts: ['retail.js'] });
  }

  return [overview(), know(), ...R.products.map(productPage)];
};
