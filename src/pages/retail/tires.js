// Tyre brand guide for shops: range overview, one page per pattern, reading a tyre,
// technology, and fitment by car. Used by every `kind: "tires"` line in data/retail/lines.json.
// The line's data module (data/retail/<slug>/index.js) provides SEGMENTS, patterns, technology,
// vehicles, bySize and SOURCE_IDS. Pattern pages show only the sizes in the line's stock list.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L, s } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, tabs, sourceList, zhNote, linePage, TX } = require('./common');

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
  askLine: T('Hello CPH, I run a shop and would like to ask about Dunlop and Falken tyres:', 'Halo CPH, saya punya toko dan ingin menanyakan ban Dunlop dan Falken:', '您好 CPH，我经营一家门店，想咨询 Dunlop 和 Falken 轮胎：'),
  askPattern: T('Hello CPH, I run a shop and would like to ask about this tyre:', 'Halo CPH, saya punya toko dan ingin menanyakan ban berikut:', '您好 CPH，我经营一家门店，想咨询以下轮胎：'),
  askSize: T('Ask', 'Tanya', '咨询'),
  askSizeLabel: T('Ask about {x} on WhatsApp', 'Tanyakan {x} lewat WhatsApp', '通过 WhatsApp 咨询 {x}'),
  sizeLine: T('Size', 'Ukuran', '规格'),
  // overview
  ovH1: T('Dunlop & Falken for shops', 'Dunlop & Falken untuk toko', '面向门店的 Dunlop 与 Falken'),
  ovLead: T('{n} sizes in {p} patterns for car, SUV, van, truck and motorcycle. Each pattern page explains what the tyre is for, the tread, compound and construction behind it, the sizes we supply and the car models that use them.',
    '{n} ukuran dalam {p} pola untuk mobil, SUV, van, truk dan motor. Setiap halaman pola menjelaskan kegunaan ban, desain telapak, kompon dan konstruksinya, ukuran yang kami pasok dan model mobil yang memakainya.',
    '{p} 款花纹共 {n} 个规格，覆盖轿车、SUV、厢式车、卡车和摩托车。每款花纹页面介绍轮胎用途、花纹、胶料与结构、我们供应的规格以及适配车型。'),
  ladderH: T('How the passenger range is laid out', 'Susunan rangkaian ban mobil penumpang', '乘用车胎的产品层级'),
  ladderLead: T('Start from what the customer wants, then find the size. Most popular sizes come in several of these patterns.', 'Mulai dari kebutuhan pelanggan, lalu cari ukurannya. Ukuran yang laris umumnya tersedia di beberapa pola ini.', '先了解顾客需求，再找规格。热门规格通常有多款花纹可选。'),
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
  offLink: T('Sizes and car models from dunlop.co.id:', 'Ukuran dan model mobil dari dunlop.co.id:', '规格与适配车型来自 dunlop.co.id：'),
  noOff: T('No current Dunlop or Falken product page.', 'Tidak ada halaman produk Dunlop atau Falken saat ini.', '目前没有 Dunlop 或 Falken 产品页面。'),
};
const f = (o, vars = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));

const LADDER = [
  { tier: T('Eco', 'Eco', '节能'), patterns: ['enasave-ec300-plus', 'enasave-ec350-plus', 'enasave-ec330'], customer: T('Wants low fuel use and long life. City cars, LCGC, compact sedans.', 'Ingin hemat bahan bakar dan awet. City car, LCGC, sedan kompak.', '注重省油和耐用。城市车、LCGC、紧凑型轿车。') },
  { tier: T('Standard', 'Standard', '标准'), patterns: ['sp-touring-r1', 'falken-sincera-sn832i', 'sp-sport-300', 'sp-31'], customer: T('Wants a dependable tyre at a good price. Small and mid-size cars, small MPVs.', 'Ingin ban andal dengan harga baik. Mobil kecil dan menengah, MPV kecil.', '想要价格合适、可靠的轮胎。小型及中型车、小型 MPV。') },
  { tier: T('Comfort', 'Comfort', '舒适'), patterns: ['sp-sport-lm705', 'falken-ziex-ze310r'], customer: T('Complains of noise or a hard ride. Family sedans and MPVs.', 'Mengeluh ban berisik atau keras. Sedan dan MPV keluarga.', '抱怨噪音大或乘坐偏硬。家用轿车和 MPV。') },
  { tier: T('Smart premium', 'Smart premium', '智选高端'), patterns: ['blue-response-tg'], customer: T('Wants comfort and longer life, or drives an EV or hybrid.', 'Ingin nyaman dan lebih awet, atau memakai mobil listrik atau hybrid.', '想要舒适且更耐用，或驾驶电动车、混动车。') },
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

module.exports = function tires(line, R) {
  const url = (p = '') => ctx.url(lineUrl(line, p));
  const TABS = [['', X.range], ['reading-a-tyre/', X.reading], ['technology/', X.technology], ['fitment/', X.fitment]];
  const P = R.patterns;
  const total = P.reduce((n, p) => n + p.sizes.length, 0);
  const lineAsk = (path) => shopMsg(path, X.askLine, [`${L(X.sizeLine)}: `]);
  const plink = (p, cls = '') => h`<a href="${url(p.slug + '/')}"${cls ? raw(` class="${cls}"`) : ''}>${pn(p)}</a>`;
  const allSources = [...new Set(['src-cph-retail-stock', ...Object.values(R.SOURCE_IDS)])];

  // ------------------------------------------------------------ overview
  function overview() {
    const path = lineUrl(line);
    const bySlug = (slug) => P.find((p) => p.slug === slug);
    const seg = (sg) => {
      const list = P.filter((p) => p.segment === sg.key).sort((a, b) => (a.status === b.status ? 0 : a.status === 'legacy' ? 1 : -1) || b.sizes.length - a.sizes.length);
      return h`<section class="sec sec-tight rt" id="${sg.key}" aria-labelledby="h-${sg.key}"><div class="wrap">
  <div class="rt-head"><h2 id="h-${sg.key}">${L(sg.name)}</h2><p>${f(X.patternsSizes, { p: list.length, n: list.reduce((n, p) => n + p.sizes.length, 0) })}</p></div>
  <div class="rt-scroll"><table class="rt-table">
    <thead><tr><th scope="col">${L(X.pattern)}</th><th scope="col">${L(X.type)}</th><th scope="col">${L(X.rims)}</th><th scope="col" class="num">${L(X.sizes)}</th><th scope="col">${L(X.status)}</th></tr></thead>
    <tbody>${list.map((p) => h`<tr${raw(p.status === 'legacy' ? ' class="is-old"' : '')}>
      <th scope="row">${plink(p)}</th><td>${L(p.group)}</td><td class="mono">${rims(p)}</td><td class="num mono">${p.sizes.length}</td><td><span class="rt-tags">${statusTag(p)}${oemTag(p)}</span></td></tr>`)}</tbody>
  </table></div>
</div></section>`;
    };
    const body = h`
<section class="sec sec-tight rt" aria-labelledby="h-ladder"><div class="wrap">
  <ul class="rt-jump">${R.SEGMENTS.map((sg) => h`<li><a href="#${sg.key}">${L(sg.name)} <span>${P.filter((p) => p.segment === sg.key).length}</span></a></li>`)}</ul>
  <div class="rt-head"><h2 id="h-ladder">${L(X.ladderH)}</h2><p>${L(X.ladderLead)}</p></div>
  <div class="rt-scroll"><table class="rt-table rt-ladder">
    <thead><tr><th scope="col">${L(X.tier)}</th><th scope="col">${L(X.patterns)}</th><th scope="col">${L(X.customer)}</th></tr></thead>
    <tbody>${LADDER.map((l) => h`<tr><th scope="row">${L(l.tier)}</th><td>${l.patterns.map(bySlug).filter(Boolean).map((p, i) => h`${i ? ', ' : ''}${plink(p)}`)}</td><td>${L(l.customer)}</td></tr>`)}</tbody>
  </table></div>
  <p class="rt-note">${L(X.ladderNote)}</p>
</div></section>
${R.SEGMENTS.map(seg)}
${sourceList(allSources, [TX.notPromise])}`;
    return linePage({
      line, path, title: L(X.ovH1), description: f(X.ovLead, { n: total, p: P.length }),
      head: { crumbs: crumbsFor(line).slice(0, -1).concat([{ label: L(line.name) }]), h1: L(X.ovH1), lead: f(X.ovLead, { n: total, p: P.length }), photo: line.photo, actions: C.waBtn(L(X.ask), lineAsk(path), 'red') },
      tabsHtml: tabs(line, TABS, ''), body, ctaMsg: lineAsk(path),
    });
  }

  // ------------------------------------------------------------ pattern page
  function patternPage(p) {
    const path = lineUrl(line, p.slug + '/');
    const off = p.off;
    const techs = (p.tech || []).map(R.techById).filter(Boolean);
    const replaced = p.replacedBy ? R.patternBySlug(p.replacedBy) : null;
    const moto = p.segment === 'moto' || p.segment === 'truck'; // no car fitment or dimension data for these
    const vehicles = [];
    p.sizes.forEach((x) => x.vehicles.forEach((v) => {
      let e = vehicles.find((y) => y.brand === v.brand && y.model === v.model);
      if (!e) { e = { ...v, sizes: [] }; vehicles.push(e); }
      if (!e.sizes.includes(x.key)) e.sizes.push(x.key);
    }));
    vehicles.sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
    const makes = [...new Set(vehicles.map((v) => v.brand))];
    const prose = [[X.tread, p.pattern], [X.compound, p.compound], [X.construction, p.construction], [X.sidewall, p.sidewall]].filter(([, v]) => v);
    const ask = (size) => shopMsg(path, X.askPattern, [`${p.brand} ${p.name}`, `${L(X.sizeLine)}: ${size || ''}`]);

    // Catalogue sizes read "F 110/70 R17 M/C 54H"; our list "110/70R17". Compare the size part only.
    const norm = (x) => x.toUpperCase().replace(/^(F\/R|F|R)\s+/, '').replace(/\s*M\/C|\s+MC\b/g, '').replace(/\s*-\s*/, '-').replace(/\s+(Z?R)\s*(?=\d)/, '$1').replace(/ZR(?=\d)/, 'R').trim();
    const catFor = (size) => (p.catSizes || []).filter((c) => (`${norm(c)} `).startsWith(`${norm(size)} `)).map((c) => c.replace(/^(F\/R|F|R)\s+/, ''));
    const extraOf = (x) => [x.position && L(X[x.position]), x.variant, x.ply, x.tube && L(X[x.tube]), x.set ? L(X.set) : ''].filter(Boolean).join(' · ');
    const showCars = !moto && p.sizes.some((x) => x.vehicles.length);
    const showNotes = p.sizes.some((x) => extraOf(x));
    const rows = p.sizes.map((x) => {
      const sp = x.spec[0];
      const cat = sp ? [] : [...new Set(catFor(x.size))];
      const extra = extraOf(x);
      return h`<tr>
      <th scope="row" class="mono">${x.size}</th>
      <td class="mono">${sp ? x.spec.map((y) => y.size).join(' / ') : cat.length ? cat.join(' / ') : '—'}</td>
      ${moto ? '' : h`<td class="num mono">${sp && sp.rimWidth ? `${sp.rimWidth}″` : ''}</td><td class="num mono">${sp && sp.section ? `${sp.section} / ${sp.diameter}` : ''}</td>`}
      ${showNotes ? h`<td>${extra}</td>` : ''}
      ${showCars ? h`<td class="num mono">${x.vehicles.length || ''}</td>` : ''}
      <td class="rt-ask"><a href="${ask(x.size)}" target="_blank" rel="noopener" data-wa aria-label="${f(X.askSizeLabel, { x: `${p.name} ${x.size}` })}">${C.icon('chat')}<span>${L(X.askSize)}</span></a></td>
    </tr>`;
    });
    const srcLine = p.source ? (() => {
      const label = require('../../../data/sources.json').find((y) => y.id === p.source.id);
      const doc = label && label.label ? L(label.label) : p.source.doc;
      return f(X.pageSource, { x: p.source.doc === 'leaflet' ? p.source.page : p.source.page ? `${doc}, ${f(X.page, { x: p.source.page })}` : doc });
    })() : '';
    const lead = p.concept ? L(p.concept[0]) : L(p.group);
    const body = h`
${zhNote() ? h`<div class="wrap">${zhNote()}</div>` : ''}
<section class="sec sec-tight rt" aria-label="${L(X.whatItIs)}"><div class="wrap rt-two">
  <div>
    <p class="rt-tags">${statusTag(p)}${oemTag(p)}</p>
    ${replaced ? h`<p class="rt-replace">${L(X.replaced)}: ${plink(replaced)} <span>(${f(X.replacedSizes, { n: replaced.sizes.filter((x) => p.sizes.some((y) => y.key === x.key)).length })})</span></p>` : ''}
    ${p.concept && p.concept.length > 1 ? h`<h2 class="rt-h3">${L(X.whatItIs)}</h2><ul class="rt-list">${p.concept.slice(1).map((c) => h`<li>${L(c)}</li>`)}</ul>` : ''}
    ${prose.map(([k, v]) => h`<h2 class="rt-h3">${L(k)}</h2><p>${L(v)}</p>`)}
    ${p.oe && p.oe.length ? h`<h2 class="rt-h3">${L(X.oeH)}</h2><p>${f(X.oeText, { x: p.oe.join(', ') })}</p>` : ''}
    ${p.oem ? h`<h2 class="rt-h3">${L(X.oem)}</h2><p>${f(X.oemText, { x: p.name })}</p>` : ''}
    ${off && off.description && !p.pattern && ctx.lang === 'en' ? h`<h2 class="rt-h3">dunlop.co.id</h2><p>${off.description}</p>${off.features.length ? h`<ul class="rt-list">${off.features.map((x) => h`<li><strong>${x.heading}.</strong> ${x.text}</li>`)}</ul>` : ''}` : ''}
    ${p.status === 'legacy' && !p.concept ? h`<p>${L(X.sellBySize)}</p>` : ''}
  </div>
  <div>
    ${techs.length ? h`<h2 class="rt-h3">${L(X.techH)}</h2><dl class="rt-defs">${techs.map((x) => h`<div><dt><a href="${url('technology/')}#${x.id}">${L(x.name)}</a></dt><dd>${L(x.notice)}</dd></div>`)}</dl>` : ''}
    ${p.claims && p.claims.length ? h`<h2 class="rt-h3">${L(X.claimsH)}</h2><table class="rt-table rt-claims"><tbody>${p.claims.map((c) => h`<tr><th scope="row">${L(c.label)}</th><td class="num mono">${c.value}</td><td class="rt-muted">${L(c.basis)}</td></tr>`)}</tbody></table><p class="rt-note">${L(X.claimsNote)}</p>` : ''}
    ${p.sellingPoints && p.sellingPoints.length ? h`<h2 class="rt-h3">${L(X.whoH)}</h2><ul class="rt-list">${p.sellingPoints.map((c) => h`<li>${L(c)}</li>`)}</ul>` : ''}
    ${off && off.fitOn.length && ctx.lang === 'en' ? h`<h2 class="rt-h3">${L(X.fitOnH)}</h2><p>${off.fitOn.join(', ')}</p>` : ''}
  </div>
</div></section>
<section class="sec sec-tight rt" aria-labelledby="p-sizes"><div class="wrap">
  <div class="rt-head"><h2 id="p-sizes">${L(X.sizesH)}</h2><p>${f(moto ? X.sizesLeadMoto : X.sizesLeadCar, { n: p.sizes.length })} ${L(TX.notPromise)}</p></div>
  <div class="rt-scroll"><table class="rt-table rt-sizes">
    <thead><tr><th scope="col">${L(X.ourSize)}</th><th scope="col">${L(X.fullSize)}</th>${moto ? '' : h`<th scope="col" class="num">${L(X.rimWidth)}</th><th scope="col" class="num">${L(X.dims)}</th>`}${showNotes ? h`<th scope="col">${L(X.notes)}</th>` : ''}${showCars ? h`<th scope="col" class="num">${L(X.carModels)}</th>` : ''}<th scope="col"><span class="sr-only">WhatsApp</span></th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  ${p.catSizes ? h`<h3 class="rt-h3">${L(X.catSizesH)}</h3><ul class="mono rt-catsizes">${p.catSizes.map((c) => h`<li>${c}</li>`)}</ul><p class="rt-note">${L(p.segment === 'moto' ? X.motoKey : X.truckKey)} <a href="${url('reading-a-tyre/')}">${L(X.reading)}</a></p>` : ''}
</div></section>
${vehicles.length ? h`<section class="sec sec-tight rt" aria-labelledby="p-fit"><div class="wrap">
  <div class="rt-head"><h2 id="p-fit">${L(X.fitH)}</h2><p>${f(X.fitLead, { n: vehicles.length, m: makes.length })}</p></div>
  <div class="rt-fitgrid">${makes.map((b) => h`<div><h3>${b}</h3><ul>${vehicles.filter((v) => v.brand === b).map((v) => h`<li>${v.model} <span class="rt-muted">${v.year}</span> <span class="mono rt-fitsize">${v.sizes.join(', ')}</span></li>`)}</ul></div>`)}</div>
</div></section>` : ''}
<section class="sec sec-tight rt" aria-label="${L(TX.sources)}"><div class="wrap rt-foot">
  <p class="rt-note">${srcLine} ${off ? h`${L(X.offLink)} <a href="${off.url}" target="_blank" rel="noopener">${off.name}</a>.` : L(X.noOff)}</p>
  <p><a class="link" href="${url()}#${p.segment}">${f(X.allSeg, { x: String(L(p.segmentInfo.name)).toLowerCase() })}${C.icon('arrow')}</a></p>
</div></section>`;
    return linePage({
      line, path, title: `${p.brand} ${p.name}`,
      description: `${p.brand} ${p.name} (${L(p.group)}): ${lead}`,
      head: { crumbs: crumbsFor(line, [{ label: L(p.segmentInfo.name), href: `${lineUrl(line)}#${p.segment}` }, { label: p.name }]), h1: h`<small class="rt-brand">${p.brand}</small> ${p.name}`, lead, cls: 'ph-lite', actions: C.waBtn(L(X.ask), ask(''), 'wa') },
      tabsHtml: tabs(line, TABS, null), body, ctaMsg: ask(''),
    });
  }

  return [overview(), ...require('./tires-guides')(line, R, { X, TABS, url, plink, pn, lineAsk, allSources, f }), ...P.map(patternPage)];
};
