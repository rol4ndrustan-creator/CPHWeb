// Battery brand guide for shops (kind "batteries" in data/retail/lines.json): a range page with a
// family selector, one page per family with a type explorer (size drawn to scale, Ah and CCA, the
// cars that take it) and the full spec table, and a "by vehicle" list. GS Astra and Incoe use it.
// Everything shown comes from the line's data module (data/retail/<slug>/index.js and apps.json).
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, tabs, sourceList, linePage, TX, lineCatalog, detailHead, extraFold } = require('./common');
const { key, decode } = require('../../../data/retail/batteries/types');
const finder = require('./finder');
const guide = require('./battery-guide');

const X = {
  range: T('Range', 'Rangkaian', '产品系列'),
  byVehicle: T('By vehicle', 'Per kendaraan', '按车型'),
  know: T('Know your battery', 'Kenali aki', '认识蓄电池'),
  h1: T('{b} batteries for shops', 'Aki {b} untuk toko', '面向门店的 {b} 蓄电池'),
  ask: T('Ask on WhatsApp', 'Tanya lewat WhatsApp', '通过 WhatsApp 咨询'),
  askLine: T('Hello CPH, I run a shop and would like to ask about {b} batteries:', 'Halo CPH, saya punya toko dan ingin menanyakan aki {b}:', '您好 CPH，我经营一家门店，想咨询 {b} 蓄电池：'),
  askType: T('Hello CPH, I run a shop and would like to order this battery:', 'Halo CPH, saya punya toko dan ingin memesan aki ini:', '您好 CPH，我经营一家门店，想订购这款蓄电池：'),
  type: T('Type', 'Tipe', '型号'),
  byCar: T('Find a battery by car', 'Cari aki per mobil', '按车型找蓄电池'),
  types: T('{n} types', '{n} tipe', '{n} 个型号'),
  ahRange: T('{a} to {b} Ah', '{a} sampai {b} Ah', '{a} 至 {b} Ah'),
  ahOne: T('{a} Ah', '{a} Ah', '{a} Ah'),
  use: { car: T('Cars', 'Mobil', '轿车'), moto: T('Motorcycles', 'Motor', '摩托车'), truck: T('Trucks and buses', 'Truk dan bus', '卡车与客车'), heavy: T('Heavy equipment', 'Alat berat', '重型设备'), industrial: T('Industrial', 'Industri', '工业') },
  // comparison
  cmpH: T('Same size, more power', 'Ukuran sama, tenaga lebih', '同尺寸，更强动力'),
  cmpLead: T('Pick a size. The bars show the cold cranking amps (CCA, the starting power) of each family in exactly that size.', 'Pilih ukuran. Batang menunjukkan cold cranking amps (CCA, tenaga start) tiap keluarga pada ukuran yang sama persis.', '选择一个尺寸。条形图显示各系列在同一尺寸下的冷启动电流（CCA，即启动力）。'),
  gainH: T('Calcium: more in the same box', 'Calcium: lebih bertenaga di kotak yang sama', 'Calcium：同样的尺寸，更多的能量'),
  gainLead: T('GS’s own comparison on catalogue page 11: a Calcium battery against an ordinary battery of the same size.', 'Perbandingan GS sendiri di halaman katalog 11: aki Calcium dibanding aki biasa dengan ukuran sama.', 'GS 目录第 11 页的对比：Calcium 蓄电池与同尺寸普通蓄电池。'),
  ordinary: T('Ordinary battery', 'Aki biasa', '普通蓄电池'),
  capacity: T('Capacity', 'Kapasitas', '容量'),
  cca: T('Starting power (CCA)', 'Tenaga start (CCA)', '启动力（CCA）'),
  more: T('+{n}%', '+{n}%', '+{n}%'),
  // type catalogue
  family: T('Family', 'Keluarga', '系列'),
  inFams: T('Available as', 'Tersedia sebagai', '可选系列'),
  fitsShort: T('Fits {x}', 'Cocok untuk {x}', '适用于 {x}'),
  fitsMore: T('{x} and {n} more', '{x} dan {n} lainnya', '{x}，以及另外 {n} 款'),
  fitsAsk: T('Not in the catalogue’s vehicle list: ask us which vehicles take it', 'Tidak ada di daftar kendaraan katalog: tanyakan kendaraan yang memakainya', '目录车型清单未列出：欢迎询问适用车型'),
  sizeShort: T('Size', 'Ukuran', '尺寸'),
  ahBand: T('Capacity', 'Kapasitas', '容量'),
  typeSearch: T('Type code or vehicle, e.g. 46B24L, Avanza', 'Kode tipe atau kendaraan, mis. 46B24L, Avanza', '型号或车型，例如 46B24L、Avanza'),
  guideH: T('Know your battery', 'Kenali aki', '认识蓄电池'),
  guideLead: T('What a battery does, how to read the type code, fitting, charging and safety. Shared by all our battery brands.', 'Fungsi aki, cara membaca kode tipe, pemasangan, penyetruman dan keselamatan. Berlaku untuk semua merek aki kami.', '蓄电池的作用、型号代码的读法、安装、充电与安全。适用于我们所有蓄电池品牌。'),
  guideGo: T('Open the guide', 'Buka panduan', '打开指南'),
  // family page
  featH: T('Why customers pick it', 'Kenapa pelanggan memilihnya', '顾客为何选择'),
  exH: T('Find the type', 'Cari tipenya', '查找型号'),
  exLead: T('Tap a type. The drawing changes to its real proportions; posts are placed as in the catalogue layout drawing.', 'Ketuk sebuah tipe. Gambar berubah sesuai proporsi aslinya; posisi kutub mengikuti gambar layout di katalog.', '点击型号，图示按真实比例变化；端子位置与目录中的布局图一致。'),
  oldName: T('Old name', 'Nama lama', '旧型号'),
  size: T('Size L × W × H', 'Ukuran P × L × T', '尺寸 长 × 宽 × 高'),
  total: T('Total height', 'Tinggi total', '总高'),
  post: T('Terminal', 'Terminal', '端子'),
  postBig: T('large posts', 'terminal besar', '大端子'),
  postStd: T('standard posts', 'terminal standar', '标准端子'),
  fits: T('In the catalogue list for', 'Di daftar katalog untuk', '目录中适配车型'),
  fitsNone: T('The catalogue’s vehicle list does not name this type. Ask us which cars use it.', 'Daftar kendaraan di katalog tidak mencantumkan tipe ini. Tanyakan kepada kami mobil apa yang memakainya.', '目录的车型清单未列出此型号。欢迎询问适用车型。'),
  andMore: T('and {n} more', 'dan {n} lainnya', '以及另外 {n} 款'),
  allVeh: T('All vehicles for this type', 'Semua kendaraan untuk tipe ini', '此型号的全部车型'),
  order: T('Order this type', 'Pesan tipe ini', '订购此型号'),
  tableH: T('Full table', 'Tabel lengkap', '完整规格表'),
  tableSub: T('As printed in the {b} catalogue, page {p}.', 'Sesuai cetakan katalog {b}, halaman {p}.', '与 {b} 目录第 {p} 页一致。'),
  mfH: T('Maintenance Free version', 'Versi Maintenance Free', '免维护版本'),
  premH: T('Premium version', 'Versi Premium', 'Premium 版本'),
  tracH: T('Traction batteries', 'Aki traction', '牵引蓄电池'),
  others: T('Other {b} families', 'Keluarga {b} lainnya', '{b} 其他系列'),
  // by vehicle
  vH1: T('{b} battery by vehicle', 'Aki {b} per kendaraan', '按车型查找 {b} 蓄电池'),
  vLead: T('The catalogue’s list of which battery each vehicle takes. Type the model or pick the make.', 'Daftar dari katalog: aki untuk tiap kendaraan. Ketik modelnya atau pilih mereknya.', '目录中各车型适配的蓄电池。输入车型或选择品牌。'),
  q: T('Vehicle', 'Kendaraan', '车型'),
  qPh: T('For example Avanza, Hilux, Beat', 'Misalnya Avanza, Hilux, Beat', '例如 Avanza、Hilux、Beat'),
  make: T('Make', 'Merek', '品牌'),
  allMakes: T('All makes', 'Semua merek', '全部品牌'),
  count: T('{n} vehicles', '{n} kendaraan', '{n} 款车型'),
  empty: T('Nothing matches. Try a shorter name, or ask us on WhatsApp.', 'Tidak ada yang cocok. Coba nama yang lebih pendek, atau tanya kami lewat WhatsApp.', '没有匹配结果。请尝试更短的名称，或通过 WhatsApp 询问。'),
  grp: { car: T('Cars', 'Mobil', '轿车'), commercial: T('Commercial vehicles', 'Kendaraan komersial', '商用车'), moto: T('Motorcycles', 'Sepeda motor', '摩托车') },
  col: { std: T('Standard', 'Standar', '标准'), up: T('Upgrade', 'Upgrade', '升级'), cal: T('Calcium', 'Calcium', 'Calcium'), gold: T('GS Gold', 'GS Gold', 'GS Gold') },
  all: T('All', 'Semua', '全部'),
  showMore: T('Show {n} more', 'Tampilkan {n} lagi', '再显示 {n} 款'),
  shown: T('{a} of {n} vehicles', '{a} dari {n} kendaraan', '{n} 款中显示 {a} 款'),
  segLabel: T('Vehicle type', 'Jenis kendaraan', '车辆类型'),
  makeLabel: T('Make', 'Merek', '品牌'),
  vNote: T('From the catalogue’s vehicle list. Check the battery in the car before ordering: a previous owner may have fitted another size.', 'Dari daftar kendaraan di katalog. Cek aki di mobil sebelum memesan: pemilik sebelumnya mungkin memasang ukuran lain.', '数据来自目录的车型清单。订货前请核对车上的蓄电池，前车主可能换过其他规格。'),
};
// Column labels of the spec tables.
const COL = {
  n: T('Type', 'Tipe', '型号'), o: T('Old JIS', 'JIS lama', '旧 JIS'), v: T('Volt', 'Volt', '电压'), ah: T('Ah', 'Ah', 'Ah'),
  cca: T('CCA', 'CCA', 'CCA'), ccaDin: T('CCA DIN', 'CCA DIN', 'CCA DIN'), rc: T('RC min', 'RC menit', 'RC 分钟'),
  L: T('L mm', 'P mm', '长 mm'), W: T('W mm', 'L mm', '宽 mm'), H: T('H mm', 'T mm', '高 mm'), TH: T('TH mm', 'TT mm', '总高 mm'),
  acid: T('Acid l', 'Accu zuur l', '电解液 L'), kg: T('kg', 'kg', 'kg'), plates: T('Plates', 'Pelat', '极板'), lay: T('Layout', 'Layout', '布局'),
  term: T('Terminal', 'Terminal', '端子'), hold: T('Hold-down', 'Hold-down', '固定'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
const num = (v) => (typeof v === 'number' ? (ctx.lang === 'id' ? String(v).replace('.', ',') : String(v)) : v);
const subTables = (fam) => [['mf', X.mfH], ['premium', X.premH], ['traction', X.tracH]].filter(([k]) => fam[k]);
const allRows = (fam) => [fam.rows, ...subTables(fam).map(([k]) => fam[k])].flat();

// The catalogue's vehicle lists in one shape: { k make, m model, y years, g group, o: [{ c column, t type, ah }] }.
function vehicles(R) {
  const A = R.apps;
  const out = [];
  if (R.brand === 'Incoe') A.cars.forEach(([k, m, s, sa, u, ua]) => out.push({ k, m, y: '', g: 'car', o: [{ c: 'std', t: s, ah: sa }, { c: 'up', t: u, ah: ua }].filter((x) => x.t) }));
  else {
    ['cars', 'commercial'].forEach((g) => (A[g] || []).forEach(([k, m, y, s, sa, u, ua, c, ca]) => out.push({ k, m, y, g: g === 'cars' ? 'car' : g, o: [{ c: 'std', t: s, ah: sa }, { c: 'up', t: u, ah: ua }, { c: 'cal', t: c, ah: ca }].filter((x) => x.t) })));
    (A.moto || []).forEach(([k, m, y, , s, sa, , u, ua, gold]) => out.push({ k, m, y, g: 'moto', gold, o: [{ c: 'std', t: s, ah: sa }, { c: 'up', t: u, ah: ua }].filter((x) => x.t) }));
  }
  return out;
}
// Readable model names: the GS motorcycle list is in capitals.
const nice = (x) => (x === x.toUpperCase() ? x.toLowerCase().replace(/\b([a-z])/g, (c) => c.toUpperCase()).replace(/\b(Abs|Cbs|Esp|Iss|Fi|Cw|Sp|Cbr|Cb|Vixion|Gp|Mx|Nmax|Xmax|Pcx|Adv|Klx|Ktm|Rr|Gt|Ss)\b/g, (w) => (w === 'Vixion' ? w : w.toUpperCase())) : x);
const vName = (v) => `${v.k} ${nice(v.m)}${v.y ? ` (${v.y})` : ''}`;

const { panes, minis } = require('../shared');
module.exports = function batteries(line, R) {
  const url = (p = '') => ctx.url(lineUrl(line, p));
  const TABS = [['', X.range], ['by-vehicle/', X.byVehicle], [guide.PATH, X.know]];
  const B = R.brand;
  const V = vehicles(R);
  const carsFor = (k) => V.filter((v) => v.o.some((o) => key(o.t) === k));
  const ahSpan = (rows) => { const a = rows.map((r) => r.ah).filter(Boolean); const lo = Math.min(...a); const hi = Math.max(...a); return lo === hi ? f(X.ahOne, { a: num(lo) }) : f(X.ahRange, { a: num(lo), b: num(hi) }); };
  const ask = (path) => shopMsg(path, { en: X.askLine.en.replace('{b}', B), id: X.askLine.id.replace('{b}', B), zh: X.askLine.zh.replace('{b}', B) }, [`${L(X.type)}: `]);

  // ------------------------------------------------------------ overview
  function overview() {
    const path = lineUrl(line);
    // Same size, more power: CCA of each car family for one size (only where the catalogue gives CCA for 2+ families).
    const carFams = R.FAMILIES.filter((fam) => fam.use === 'car' && fam.rows.some((r) => r.cca) && fam.kind !== 'din');
    const sizes = [...new Set(carFams.flatMap((fam) => fam.rows.map((r) => key(r.n))))]
      .map((k) => ({ k, at: carFams.map((fam) => ({ fam, r: fam.rows.find((r) => key(r.n) === k && r.cca) })).filter((x) => x.r) }))
      .filter((x) => x.at.length >= 3);
    const gainFam = R.FAMILIES.find((fam) => fam.gain);
    let cmp = '';
    let cmpT = X.cmpH; let cmpL = X.cmpLead;
    if (sizes.length >= 3) {
      const max = Math.max(...sizes.flatMap((s) => s.at.map((x) => x.r.cca)));
      const pick = sizes.filter((s) => /^(36B20L|46B24L|55D23L|65D26R|75D31R|80D26L|95D31R)$/.test(s.k));
      const list = pick.length >= 3 ? pick : sizes.slice(0, 6);
      cmp = h`<div class="bt-cmp-sec">
  <div class="xp bt-cmp" data-xp>
    <div class="xp-keys" role="tablist" aria-label="${L(X.cmpH)}">${list.map((s, i) => h`<button type="button" role="tab" class="mono" id="cmp-t${i}" aria-controls="cmp-p${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-xp-k="${i}">${s.k}</button>`)}</div>
    <div class="xp-panels">${list.map((s, i) => h`<div class="xp-p" role="tabpanel" id="cmp-p${i}" aria-labelledby="cmp-t${i}" data-xp-p="${i}">
      <ul class="bt-bars" data-bars>${s.at.map((x, j) => h`<li style="--v:${(x.r.cca / max).toFixed(3)};--j:${j}"><span class="bt-bar-l"><a href="${url(`${x.fam.slug}/`)}">${x.fam.name}</a><small>${num(x.r.ah)} Ah</small></span><span class="bt-bar"><i></i></span><b class="mono">${x.r.cca} A</b></li>`)}</ul>
    </div>`)}</div>
  </div>
</div>`;
    } else if (gainFam) {
      const g = gainFam.gain;
      cmpT = X.gainH; cmpL = X.gainLead;
      cmp = h`<div class="bt-cmp-sec rt-two">
  <div>
    <ul class="bt-bars bt-gain" data-bars>
      <li style="--v:${(g.ah[0] / g.ah[1]).toFixed(3)};--j:0"><span class="bt-bar-l">${L(X.ordinary)}<small>${L(X.capacity)}</small></span><span class="bt-bar bt-bar-mute"><i></i></span><b class="mono">${g.ah[0]} Ah</b></li>
      <li style="--v:1;--j:1"><span class="bt-bar-l"><a href="${url(`${gainFam.slug}/`)}">${gainFam.name}</a><small>${L(X.capacity)}</small></span><span class="bt-bar"><i></i></span><b class="mono">${g.ah[1]} Ah</b></li>
      <li style="--v:${(100 / (100 + g.ccaPct)).toFixed(3)};--j:2"><span class="bt-bar-l">${L(X.ordinary)}<small>${L(X.cca)}</small></span><span class="bt-bar bt-bar-mute"><i></i></span><b class="mono">100%</b></li>
      <li style="--v:1;--j:3"><span class="bt-bar-l"><a href="${url(`${gainFam.slug}/`)}">${gainFam.name}</a><small>${L(X.cca)}</small></span><span class="bt-bar"><i></i></span><b class="mono">${f(X.more, { n: g.ccaPct })}</b></li>
    </ul>
  </div>
  <figure class="bt-chart">${C.img(gainFam.extra, `${gainFam.name}: ${L(X.gainH)}`)}</figure>
</div>`;
    }

    // One card per type code: the families that carry it, its capacity and size, and the vehicles the
    // catalogue's list names for it (the recommendation a shop needs at the counter).
    const BANDS = [[0, 10, '≤ 10 Ah'], [10.01, 45, '11–45 Ah'], [45.01, 70, '46–70 Ah'], [70.01, 100, '71–100 Ah'], [100.01, 1e9, '> 100 Ah']];
    const band = (ah) => (BANDS.find(([lo, hi]) => ah >= lo && ah <= hi) || [])[2];
    const famShort = (fam) => fam.name.replace(/^(GS Astra|GS|Incoe) /, '');
    const types = new Map();
    R.FAMILIES.forEach((fam) => allRows(fam).forEach((r) => {
      const k = key(r.n);
      if (!types.has(k)) types.set(k, { k, n: r.n, o: r.o, rows: [], fams: [] });
      const t = types.get(k); t.rows.push(r); if (!t.fams.includes(fam)) t.fams.push(fam);
    }));
    const useOrder = Object.keys(X.use);
    const list = [...types.values()].map((t) => {
      const ah = t.rows.map((r) => Number(r.ah)).filter((x) => x > 0);
      return { ...t, use: [...new Set(t.fams.map((x) => x.use))], ah, lo: ah.length ? Math.min(...ah) : 0, hi: ah.length ? Math.max(...ah) : 0, size: t.rows.find((r) => r.L && r.W && r.H) };
    }).sort((a, b) => useOrder.indexOf(a.use[0]) - useOrder.indexOf(b.use[0]) || a.lo - b.lo || a.n.localeCompare(b.n));
    const items = list.map((t) => {
      const cars = carsFor(t.k);
      const models = [...new Set(cars.map((v) => nice(v.m).replace(/\s*\(.*$/, '')))];
      const top = models.slice(0, 3).join(', ');
      const fam = t.fams[0];
      const ahTxt = t.lo ? (t.lo === t.hi ? `${num(t.lo)} Ah` : `${num(t.lo)}–${num(t.hi)} Ah`) : '';
      return {
        href: `${url(`${fam.slug}/`)}#t-${t.k.replace(/[()]/g, '')}`, vis: C.img(fam.img, `${B} ${famShort(fam)} ${t.n}`, { sizes: '240px' }),
        kicker: `${B} · ${t.use.map((u) => L(X.use[u])).join(' · ')}`, title: t.n, name: `${B} ${t.n}`,
        sub: models.length ? (models.length > 3 ? f(X.fitsMore, { x: f(X.fitsShort, { x: top }), n: models.length - 3 }) : f(X.fitsShort, { x: top })) : L(X.fitsAsk),
        specs: [[L(X.inFams), t.fams.map(famShort).join(' · ')], ...(ahTxt ? [[L(X.capacity), ahTxt]] : []), ...(t.size ? [[L(X.sizeShort), `${t.size.L}×${t.size.W}×${t.size.H} mm`]] : [])],
        wa: shopMsg(path, X.askType, [`${L(X.type)}: ${B} ${t.n}${t.fams.length === 1 ? ` (${famShort(fam)})` : ''}`]),
        f: { use: t.use, fam: t.fams.map((x) => x.slug), ah: [...new Set(t.ah.map(band).filter(Boolean))] },
        text: [t.n, t.k, t.o || '', ...t.rows.map((r) => r.o || ''), ...t.fams.map((x) => x.name), ...cars.map((v) => `${v.k} ${v.m}`)].join(' '),
      };
    });
    const facets = [
      { key: 'use', label: T('Vehicle', 'Kendaraan', '车辆'), values: Object.keys(X.use).map((k) => [k, L(X.use[k])]) },
      { key: 'fam', label: X.family, values: R.FAMILIES.map((x) => [x.slug, famShort(x)]) },
      { key: 'ah', label: X.ahBand, values: BANDS.map(([, , b]) => [b, b]) },
    ];
    return lineCatalog({
      line, path, h1: L(line.name), lead: L(line.summary), tabsList: TABS, facets, items, ask: ask(path),
      searchPh: X.typeSearch,
      extra: cmp ? extraFold(cmpT, cmpL, cmp) : '',
      sourcesHtml: sourceList([R.SOURCE]),
    });
  }

  // ------------------------------------------------------------ family page
  function famPage(fam) {
    const path = lineUrl(line, `${fam.slug}/`);
    const rows = fam.rows;
    const maxL = Math.max(...rows.map((r) => r.L || 0));
    const maxH = Math.max(...rows.map((r) => r.H || 0));
    const maxAh = Math.max(...rows.map((r) => r.ah || 0));
    const maxCca = Math.max(...rows.map((r) => r.cca || 0));
    const used = new Map(); // two rows can share a type code: the first keeps the plain id (links point there)
    const items = rows.map((r) => {
      const k = key(r.n); const d = decode(r.n); const cars = carsFor(k);
      const base = `t-${k.replace(/[()]/g, '')}`; const n = (used.get(base) || 0) + 1; used.set(base, n);
      return { r, k, id: n > 1 ? `${base}-${n}` : base, side: d ? d.side : '', big: d ? d.big || r.term === 'A' : r.term === 'A', cars };
    });
    const ex = h`<section class="sec rt bt-ex-sec" aria-labelledby="h-ex"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-ex">${L(X.exH)}</h2></div><div><p class="lede">${L(X.exLead)}</p></div></div>
  <div class="bx" data-bx>
    <div class="bx-keys" role="tablist" aria-label="${L(X.exH)}">${items.map((x, i) => h`<button type="button" role="tab" class="mono" id="${x.id}" aria-controls="bxp-${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-bx-k="${i}" data-l="${((x.r.L || maxL) / maxL).toFixed(3)}" data-h="${((x.r.H || maxH) / maxH).toFixed(3)}" data-side="${x.side}" data-big="${x.big ? 1 : 0}">${x.r.n}</button>`)}</div>
    <div class="bx-stage">
      <div class="bx-draw" aria-hidden="true"><div class="bx-box" style="--l:1;--h:1"><span class="bx-post bx-pos">+</span><span class="bx-post bx-neg">−</span><span class="bx-brand">${B}</span></div></div>
      ${items.map((x, i) => h`<div class="bx-p" role="tabpanel" id="bxp-${i}" aria-labelledby="${x.id}" data-bx-p="${i}">
        <p class="bx-name"><b class="mono">${x.r.n}</b>${x.r.o ? h`<small>${L(X.oldName)} <span class="mono">${x.r.o}</span></small>` : ''}</p>
        <ul class="bt-bars bx-bars">
          ${x.r.ah ? h`<li style="--v:${(x.r.ah / maxAh).toFixed(3)}"><span class="bt-bar-l">${L(X.capacity)}</span><span class="bt-bar"><i></i></span><b class="mono">${num(x.r.ah)} Ah</b></li>` : ''}
          ${x.r.cca ? h`<li style="--v:${(x.r.cca / maxCca).toFixed(3)}"><span class="bt-bar-l">${L(X.cca)}</span><span class="bt-bar"><i></i></span><b class="mono">${x.r.cca} A</b></li>` : ''}
        </ul>
        <dl class="bx-dl">
          ${x.r.L ? h`<div><dt>${L(X.size)}</dt><dd class="mono">${x.r.L} × ${x.r.W} × ${x.r.H} mm</dd></div>` : ''}
          ${x.r.TH ? h`<div><dt>${L(X.total)}</dt><dd class="mono">${x.r.TH} mm</dd></div>` : ''}
          ${x.r.term ? h`<div><dt>${L(X.post)}</dt><dd>${x.r.term} · ${L(x.big ? X.postBig : X.postStd)}</dd></div>` : ''}
        </dl>
        <div class="bx-cars"><p class="bx-cars-h">${L(X.fits)}</p>${x.cars.length ? h`<p>${x.cars.slice(0, 8).map(vName).join(' · ')}${x.cars.length > 8 ? h` · <a href="${url(`by-vehicle/?q=${encodeURIComponent(x.r.n)}`)}">${f(X.andMore, { n: x.cars.length - 8 })}</a>` : ''}</p>` : h`<p class="rt-note">${L(X.fitsNone)}</p>`}</div>
        <p class="bx-act">${C.waBtn(L(X.order), shopMsg(path, X.askType, [`${L(X.type)}: ${fam.name} ${x.r.n}`]), 'wa')}</p>
      </div>`)}
    </div>
  </div>
</div></section>`;

    const tbl = (list, cols, label) => h`<div class="rt-scroll"><table class="rt-table bt-table"><caption class="sr-only">${label}</caption><thead><tr>${cols.map((c) => h`<th scope="col"${c === 'n' || c === 'o' ? '' : raw(' class="num"')}>${L(COL[c])}${c === 'ah' && fam.ahBasis ? ` (${fam.ahBasis} h)` : ''}</th>`)}</tr></thead>
<tbody>${list.map((r) => h`<tr>${cols.map((c, i) => (i === 0 ? h`<th scope="row" class="mono">${r[c] || '—'}</th>` : h`<td class="${c === 'o' ? 'mono' : 'num'}">${r[c] !== undefined ? num(r[c]) : '—'}</td>`))}</tr>`)}</tbody></table></div>`;
    const colsOf = (list) => Object.keys(COL).filter((c) => list.some((r) => r[c] !== undefined));
    const others = R.FAMILIES.filter((x) => x !== fam);
    const why = h`<section class="sec rt"><div class="wrap bt-why">
  <h2 class="bt-h">${L(X.featH)}</h2><ul class="bt-why-l">${fam.features.map((x, i) => h`<li class="rv" style="--j:${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><p>${L(x)}</p></li>`)}</ul>${fam.note ? h`<p class="rt-note">${L(fam.note)}</p>` : ''}
</div></section>
${fam.pics ? h`<section class="sec sec-tight rt"><div class="wrap"><ul class="bt-pics">${fam.pics.map((p) => h`<li>${C.img(p, '')}</li>`)}</ul></div></section>` : ''}
${fam.extra ? h`<section class="sec sec-tight rt"><div class="wrap"><figure class="bt-chart bt-chart-c">${C.img(fam.extra, fam.name)}</figure></div></section>` : ''}`;
    const table = h`<section class="sec rt bt-tables" aria-labelledby="h-tbl"><div class="wrap">
  <h2 class="bt-h" id="h-tbl">${L(X.tableH)}</h2><p class="rt-note">${f(X.tableSub, { b: B, p: fam.page })}</p>
  ${tbl(rows, colsOf(rows), fam.name)}
  ${subTables(fam).map(([k, label]) => h`<h3 class="bt-sub">${L(label)}</h3>${tbl(fam[k], colsOf(fam[k]), L(label))}`)}
  <p class="rt-note">${L(TX.notPromise)}</p>
</div></section>`;
    const body = h`<section class="p3-sec rt"><div class="wrap">${panes([['pn-types', L(X.exH), rows.every((r) => r.L && r.H) ? ex : ''], ['pn-why', L(X.featH), why], ['pn-table', L(X.tableH), table]])}
${minis(f(X.others, { b: B }), others.map((x) => [url(`${x.slug}/`), C.img(x.img, ''), x.name, L(x.tag)]))}</div></section>
${sourceList([R.SOURCE])}`;
    const headHtml = detailHead({
      line, crumbs: [{ label: fam.name }], kicker: `${B} · ${L(X.use[fam.use])}`, h1: fam.name, lede: L(fam.tag),
      actions: C.waBtn(L(X.ask), shopMsg(path, X.askType, [`${L(X.type)}: ${fam.name} `]), 'wa'),
      img: C.img(fam.img, fam.name, { eager: true, sizes: '(max-width: 960px) 100vw, 40vw' }),
      facts: [[L(T('Vehicle', 'Kendaraan', '车辆')), L(X.use[fam.use])], [L(X.type), f(X.types, { n: allRows(fam).length })], [L(X.capacity), ahSpan(allRows(fam))]],
    });
    return linePage({ line, path, title: fam.name, description: `${L(fam.tag)}. ${fam.features.map((x) => L(x)).join(' ')}`, headHtml, tabsHtml: tabs(line, TABS, ''), body, ctaMsg: shopMsg(path, X.askType, [`${L(X.type)}: ${fam.name} `]), scripts: ['retail.js'] });
  }

  // ------------------------------------------------------------ by vehicle
  function byVehicle() {
    const path = lineUrl(line, 'by-vehicle/');
    const groups = ['car', 'commercial', 'moto'].filter((g) => V.some((v) => v.g === g));
    const gIcon = { car: 'car', commercial: 'truck', moto: 'moto' };
    // Makes by number of vehicles, most first; each chip knows its groups so the JS can hide the ones not in the segment.
    const makeN = new Map(); V.forEach((v) => makeN.set(v.k, (makeN.get(v.k) || 0) + 1));
    const makes = [...makeN].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([m]) => m);
    const makeGroups = (m) => [...new Set(V.filter((v) => v.k === m).map((v) => v.g))].join(' ');
    // The family picture for a battery option: Calcium column → the Calcium family, otherwise the first family with the type.
    const famFor = (o) => {
      const k = key(o.t);
      const cands = R.FAMILIES.filter((fam) => allRows(fam).some((r) => key(r.n) === k));
      return (o.c === 'cal' && cands.find((x) => /calcium/i.test(x.name))) || cands[0];
    };
    const opt = (o) => {
      const fam = famFor(o);
      const inner = h`${fam ? C.img(fam.img, '', { sizes: '56px', cls: 'bv-th' }) : h`<span class="bv-th bv-th-none">${C.icon('battery')}</span>`}<span class="bv-o-t"><small>${L(X.col[o.c])}</small><b class="mono">${o.t}</b>${fam ? h`<span class="sr-only"> (${fam.name})</span>` : ''}</span>${o.ah ? h`<span class="bv-o-ah mono">${num(o.ah)} Ah</span>` : ''}`;
      return h`<li>${fam ? h`<a href="${url(`${fam.slug}/`)}#t-${key(o.t).replace(/[()]/g, '')}">${inner}</a>` : h`<span>${inner}</span>`}</li>`;
    };
    const card = (v) => h`<li class="bv-card" data-g="${v.g}" data-make="${v.k}" data-text="${[v.k, nice(v.m), v.y, ...v.o.map((o) => `${o.t} ${key(o.t)}`)].join(' ').toLowerCase()}">
      <div class="bv-head"><span class="bv-ic" aria-hidden="true">${C.icon(gIcon[v.g])}</span><div><p class="bv-make">${v.k}</p><h3 class="bv-model">${nice(v.m)}</h3></div>${v.y ? h`<span class="bv-y mono">${v.y}</span>` : ''}</div>
      <ul class="bv-opts">${v.o.map(opt)}</ul>
      ${v.gold ? h`<p class="bv-gold">GS Gold</p>` : ''}
    </li>`;
    const segBtn = (g, n) => h`<button type="button" class="bv-seg-b" data-bv-g="${g}" aria-pressed="${g ? 'false' : 'true'}">${g ? C.icon(gIcon[g]) : ''}<span>${g ? L(X.grp[g]) : L(X.all)}</span><small class="mono">${n}</small></button>`;
    const body = h`<section class="sec rt bv-sec"><div class="wrap">
  <div class="bv" data-bv data-page="12" data-count-t="${L(X.count)}" data-shown-t="${L(X.shown)}" data-more-t="${L(X.showMore)}">
    <div class="bv-bar">
      ${groups.length > 1 ? h`<div class="bv-seg" role="group" aria-label="${L(X.segLabel)}">${segBtn('', V.length)}${groups.map((g) => segBtn(g, V.filter((v) => v.g === g).length))}</div>` : ''}
      <div class="bv-q"><label class="sr-only" for="bv-q">${L(X.q)}</label>${C.icon('search')}<input id="bv-q" type="search" placeholder="${L(X.qPh)}" autocomplete="off" data-bv-q></div>
    </div>
    <div class="bv-ms"><select aria-label="${L(X.makeLabel)}" data-bv-ms><option value="">${L(X.allMakes)}</option>${makes.map((m) => h`<option value="${m}">${m} (${makeN.get(m)})</option>`)}</select></div>
    <div class="bv-makes" role="group" aria-label="${L(X.makeLabel)}"><button type="button" class="bv-chip" data-bv-m="" aria-pressed="true">${L(X.allMakes)}</button>${makes.map((m) => h`<button type="button" class="bv-chip" data-bv-m="${m}" data-gs="${makeGroups(m)}" aria-pressed="false">${m}<small>${makeN.get(m)}</small></button>`)}</div>
    <p class="bv-count mono" data-bv-count aria-live="polite">${f(X.count, { n: V.length })}</p>
    <h2 class="sr-only">${L(X.q)}</h2>
    <ul class="bv-grid" data-bv-grid>${V.map(card)}</ul>
    <p class="rt-empty" data-bv-empty hidden>${L(X.empty)}</p>
    <p class="bv-more-row"><button type="button" class="btn btn-line" data-bv-more hidden><span></span></button></p>
  </div>
  <p class="rt-note">${L(X.vNote)}</p>
</div></section>
${sourceList([R.SOURCE])}`;
    return linePage({
      line, path, title: f(X.vH1, { b: B }), description: L(X.vLead),
      head: { crumbs: crumbsFor(line, [{ label: L(X.byVehicle) }]), h1: f(X.vH1, { b: B }), lead: L(X.vLead), cls: 'bt-vhead' },
      tabsHtml: tabs(line, TABS, 'by-vehicle/'), body, ctaMsg: ask(path), scripts: ['retail.js'],
    });
  }

  return [overview(), ...R.FAMILIES.map(famPage), byVehicle()];
};
module.exports.vehicles = vehicles;
