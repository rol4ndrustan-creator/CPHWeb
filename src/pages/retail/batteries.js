// Battery brand guide for shops (kind "batteries" in data/retail/lines.json): a range page with a
// family selector, one page per family with a type explorer (size drawn to scale, Ah and CCA, the
// cars that take it) and the full spec table, and a "by vehicle" list. GS Astra and INCOE use it.
// Everything shown comes from the line's data module (data/retail/<slug>/index.js and apps.json).
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, tabs, sourceList, linePage, TX } = require('./common');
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
  statFam: T('battery families', 'keluarga aki', '个系列'),
  statTypes: T('types in the tables', 'tipe di tabel', '个型号'),
  statVeh: T('vehicles in the catalogue list', 'kendaraan di daftar katalog', '款车型在目录清单中'),
  famH: T('Which battery for which customer', 'Aki mana untuk pelanggan mana', '哪种蓄电池适合哪位顾客'),
  famLead: T('Each family in one view: what it is, why a customer picks it and the sizes it comes in.', 'Setiap keluarga dalam satu tampilan: jenisnya, alasan pelanggan memilihnya dan ukuran yang tersedia.', '一览每个系列：类型、顾客选择的理由以及可选规格。'),
  types: T('{n} types', '{n} tipe', '{n} 个型号'),
  ahRange: T('{a} to {b} Ah', '{a} sampai {b} Ah', '{a} 至 {b} Ah'),
  ahOne: T('{a} Ah', '{a} Ah', '{a} Ah'),
  see: T('See the types and sizes', 'Lihat tipe dan ukuran', '查看型号与尺寸'),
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
  // facts
  factsH: T('About the maker', 'Tentang pabrikan', '关于制造商'),
  certs: T('Certificates', 'Sertifikat', '认证'),
  oemH: T('Factory fitment', 'Dipakai pabrikan', '原厂配套'),
  guideH: T('Know your battery', 'Kenali aki', '认识蓄电池'),
  guideLead: T('What a battery does, how to read the type code, fitting, charging and safety. Shared by all our battery brands.', 'Fungsi aki, cara membaca kode tipe, pemasangan, penyetruman dan keselamatan. Berlaku untuk semua merek aki kami.', '蓄电池的作用、型号代码的读法、安装、充电与安全。适用于我们所有蓄电池品牌。'),
  guideGo: T('Open the guide', 'Buka panduan', '打开指南'),
  // family page
  featH: T('Why customers pick it', 'Kenapa pelanggan memilihnya', '顾客为何选择'),
  exH: T('Find the type', 'Cari tipenya', '查找型号'),
  exLead: T('Tap a type. The drawing changes to its real proportions; posts are placed as in the catalogue layout drawing.', 'Ketuk sebuah tipe. Gambar berubah sesuai proporsi aslinya; posisi kutub mengikuti gambar layout di katalog.', '点击型号，图示按真实比例变化；极柱位置与目录中的布局图一致。'),
  oldName: T('Old name', 'Nama lama', '旧型号'),
  size: T('Size L × W × H', 'Ukuran P × L × T', '尺寸 长 × 宽 × 高'),
  total: T('Total height', 'Tinggi total', '总高'),
  post: T('Terminal', 'Terminal', '端子'),
  postBig: T('large posts', 'terminal besar', '大端子'),
  postStd: T('standard posts', 'terminal standar', '标准端子'),
  fits: T('In the catalogue list for', 'Di daftar katalog untuk', '目录中适配车型'),
  fitsNone: T('The catalogue’s vehicle list does not name this type. Ask us which cars use it.', 'Daftar kendaraan di katalog tidak mencantumkan tipe ini. Tanyakan kepada kami mobil apa yang memakainya.', '目录的车型清单未列出此型号。欢迎询问适用车型。'),
  andMore: T('and {n} more', 'dan {n} lainnya', '等另外 {n} 款'),
  allVeh: T('All vehicles for this type', 'Semua kendaraan untuk tipe ini', '此型号的全部车型'),
  order: T('Order this type', 'Pesan tipe ini', '订购此型号'),
  tableH: T('Full table', 'Tabel lengkap', '完整规格表'),
  tableSub: T('As printed in the {b} catalogue, page {p}.', 'Sesuai cetakan katalog {b}, halaman {p}.', '与 {b} 目录第 {p} 页一致。'),
  mfH: T('Maintenance Free version', 'Versi Maintenance Free', '免维护版本'),
  premH: T('Premium version', 'Versi Premium', 'Premium 版本'),
  tracH: T('Traction batteries', 'Aki traction', '牵引蓄电池'),
  others: T('Other {b} families', 'Keluarga {b} lainnya', '{b} 其他系列'),
  // by vehicle
  vH1: T('{b} battery by vehicle', 'Aki {b} per kendaraan', '{b} 蓄电池按车型'),
  vLead: T('The catalogue’s list of which battery each vehicle takes. Type the model or pick the make.', 'Daftar dari katalog: aki untuk tiap kendaraan. Ketik modelnya atau pilih mereknya.', '目录中各车型适配的蓄电池。输入车型或选择品牌。'),
  q: T('Vehicle', 'Kendaraan', '车型'),
  qPh: T('For example Avanza, Hilux, Beat', 'Misalnya Avanza, Hilux, Beat', '例如 Avanza、Hilux、Beat'),
  make: T('Make', 'Merek', '品牌'),
  allMakes: T('All makes', 'Semua merek', '全部品牌'),
  count: T('{n} vehicles', '{n} kendaraan', '{n} 款车型'),
  empty: T('Nothing matches. Try a shorter name, or ask us on WhatsApp.', 'Tidak ada yang cocok. Coba nama yang lebih pendek, atau tanya kami lewat WhatsApp.', '没有匹配结果。请尝试更短的名称，或通过 WhatsApp 询问。'),
  grp: { car: T('Cars', 'Mobil', '轿车'), commercial: T('Commercial vehicles', 'Kendaraan komersial', '商用车'), moto: T('Motorcycles', 'Sepeda motor', '摩托车') },
  model: T('Model', 'Model', '车型'), years: T('Years', 'Tahun', '年份'),
  col: { std: T('Standard', 'Standar', '标准'), up: T('Upgrade', 'Upgrade', '升级'), cal: T('Calcium', 'Calcium', 'Calcium'), gold: T('GS Gold', 'GS Gold', 'GS Gold') },
  goldYes: T('Yes', 'Ya', '是'),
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
  if (R.brand === 'INCOE') A.cars.forEach(([k, m, s, sa, u, ua]) => out.push({ k, m, y: '', g: 'car', o: [{ c: 'std', t: s, ah: sa }, { c: 'up', t: u, ah: ua }].filter((x) => x.t) }));
  else {
    ['cars', 'commercial'].forEach((g) => (A[g] || []).forEach(([k, m, y, s, sa, u, ua, c, ca]) => out.push({ k, m, y, g: g === 'cars' ? 'car' : g, o: [{ c: 'std', t: s, ah: sa }, { c: 'up', t: u, ah: ua }, { c: 'cal', t: c, ah: ca }].filter((x) => x.t) })));
    (A.moto || []).forEach(([k, m, y, , s, sa, , u, ua, gold]) => out.push({ k, m, y, g: 'moto', gold, o: [{ c: 'std', t: s, ah: sa }, { c: 'up', t: u, ah: ua }].filter((x) => x.t) }));
  }
  return out;
}
// Readable model names: the GS motorcycle list is in capitals.
const nice = (x) => (x === x.toUpperCase() ? x.toLowerCase().replace(/\b([a-z])/g, (c) => c.toUpperCase()).replace(/\b(Abs|Cbs|Esp|Iss|Fi|Cw|Sp|Cbr|Cb|Vixion|Gp|Mx|Nmax|Xmax|Pcx|Adv|Klx|Ktm|Rr|Gt|Ss)\b/g, (w) => (w === 'Vixion' ? w : w.toUpperCase())) : x);
const vName = (v) => `${v.k} ${nice(v.m)}${v.y ? ` (${v.y})` : ''}`;

module.exports = function batteries(line, R) {
  const url = (p = '') => ctx.url(lineUrl(line, p));
  const TABS = [['', X.range], ['by-vehicle/', X.byVehicle], [guide.PATH, X.know]];
  const B = R.brand;
  const V = vehicles(R);
  // Which family carries a type key: the first family in catalogue order (sub-tables count too).
  const famOf = new Map();
  R.FAMILIES.forEach((fam) => allRows(fam).forEach((r) => { const k = key(r.n); if (!famOf.has(k)) famOf.set(k, fam); }));
  const typeLink = (t, cls = '') => {
    const fam = famOf.get(key(t));
    return fam ? h`<a class="mono ${cls}" href="${url(`${fam.slug}/`)}#t-${key(t).replace(/[()]/g, '')}">${t}</a>` : h`<span class="mono ${cls}">${t}</span>`;
  };
  const carsFor = (k) => V.filter((v) => v.o.some((o) => key(o.t) === k));
  const ahSpan = (rows) => { const a = rows.map((r) => r.ah).filter(Boolean); const lo = Math.min(...a); const hi = Math.max(...a); return lo === hi ? f(X.ahOne, { a: num(lo) }) : f(X.ahRange, { a: num(lo), b: num(hi) }); };
  const ask = (path) => shopMsg(path, { en: X.askLine.en.replace('{b}', B), id: X.askLine.id.replace('{b}', B), zh: X.askLine.zh.replace('{b}', B) }, [`${L(X.type)}: `]);
  const typeCount = R.FAMILIES.reduce((n, fam) => n + allRows(fam).length, 0);

  // ------------------------------------------------------------ overview
  function overview() {
    const path = lineUrl(line);
    const head = h`<header class="ph rt-ph lb-hero bt-hero">
  <div class="wrap lb-hero-in">
    <div>
      ${C.crumbs(crumbsFor(line).slice(0, -1).concat([{ label: L(line.name) }]))}
      <h1 class="rise">${f(X.h1, { b: B })}</h1>
      <p class="lede rise rise-d1">${L(line.summary)}</p>
      <div class="actions rise rise-d2"><a class="btn btn-red" href="${ctx.url(finder.FIND_PATH)}">${C.icon('search')}<span>${L(X.byCar)}</span></a>${C.waBtn(L(X.ask), ask(path), 'line')}</div>
    </div>
    <div class="bt-hero-img">${C.img(R.HERO, B, { eager: true, sizes: '(max-width: 960px) 100vw, 50vw' })}</div>
  </div>
  <div class="wrap"><dl class="rt-stats rise rise-d2"><div><dt>${L(X.statFam)}</dt><dd>${R.FAMILIES.length}</dd></div><div><dt>${L(X.statTypes)}</dt><dd>${typeCount}</dd></div><div><dt>${L(X.statVeh)}</dt><dd>${V.length}</dd></div></dl></div>
</header>`;

    const fams = h`<section class="sec rt nd-sec" aria-labelledby="h-fam"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-fam">${L(X.famH)}</h2></div><div><p class="lede">${L(X.famLead)}</p></div></div>
  <div class="nd" data-needs>
    <div class="nd-tabs" role="tablist" aria-label="${L(X.famH)}">${R.FAMILIES.map((fam, i) => h`<button type="button" role="tab" id="nd-t${i}" aria-controls="nd-p${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-nd="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span>${fam.name.replace(`${B} `, '').replace('GS ', '')}</button>`)}<span class="nd-bar" aria-hidden="true"></span></div>
    <div class="nd-stage">${R.FAMILIES.map((fam, i) => h`<div class="nd-panel" role="tabpanel" id="nd-p${i}" aria-labelledby="nd-t${i}" data-nd-panel="${i}">
      <div class="nd-hero bt-nd-hero"><span class="nd-tire">${C.img(fam.img, fam.name, { sizes: '(max-width: 900px) 90vw, 40vw' })}</span></div>
      <div class="nd-copy">
        <p class="nd-k mono">${String(i + 1).padStart(2, '0')} / ${String(R.FAMILIES.length).padStart(2, '0')} · ${L(X.use[fam.use])}</p>
        <h3>${fam.name}</h3>
        <p class="nd-who">${L(fam.tag)}</p>
        <ul class="rt-list bt-feat">${fam.features.slice(0, 3).map((x) => h`<li>${L(x)}</li>`)}</ul>
        <p class="bt-nd-meta mono">${f(X.types, { n: allRows(fam).length })} · ${ahSpan(allRows(fam))}</p>
        <p><a class="btn btn-primary" href="${url(`${fam.slug}/`)}"><span>${L(X.see)}</span>${C.icon('arrow')}</a></p>
      </div>
    </div>`)}</div>
  </div>
</div></section>`;

    // Same size, more power: CCA of each car family for one size (only where the catalogue gives CCA for 2+ families).
    const carFams = R.FAMILIES.filter((fam) => fam.use === 'car' && fam.rows.some((r) => r.cca) && fam.kind !== 'din');
    const sizes = [...new Set(carFams.flatMap((fam) => fam.rows.map((r) => key(r.n))))]
      .map((k) => ({ k, at: carFams.map((fam) => ({ fam, r: fam.rows.find((r) => key(r.n) === k && r.cca) })).filter((x) => x.r) }))
      .filter((x) => x.at.length >= 3);
    const gainFam = R.FAMILIES.find((fam) => fam.gain);
    let cmp = '';
    if (sizes.length >= 3) {
      const max = Math.max(...sizes.flatMap((s) => s.at.map((x) => x.r.cca)));
      const pick = sizes.filter((s) => /^(36B20L|46B24L|55D23L|65D26R|75D31R|80D26L|95D31R)$/.test(s.k));
      const list = pick.length >= 3 ? pick : sizes.slice(0, 6);
      cmp = h`<section class="sec rt bt-cmp-sec" aria-labelledby="h-cmp"><div class="wrap">
  <div class="sh sh-split"><div><h2 class="bt-h" id="h-cmp">${L(X.cmpH)}</h2></div><div><p class="lede">${L(X.cmpLead)}</p></div></div>
  <div class="xp bt-cmp" data-xp>
    <div class="xp-keys" role="tablist" aria-label="${L(X.cmpH)}">${list.map((s, i) => h`<button type="button" role="tab" class="mono" id="cmp-t${i}" aria-controls="cmp-p${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-xp-k="${i}">${s.k}</button>`)}</div>
    <div class="xp-panels">${list.map((s, i) => h`<div class="xp-p" role="tabpanel" id="cmp-p${i}" aria-labelledby="cmp-t${i}" data-xp-p="${i}">
      <ul class="bt-bars" data-bars>${s.at.map((x, j) => h`<li style="--v:${(x.r.cca / max).toFixed(3)};--j:${j}"><span class="bt-bar-l"><a href="${url(`${x.fam.slug}/`)}">${x.fam.name}</a><small>${num(x.r.ah)} Ah</small></span><span class="bt-bar"><i></i></span><b class="mono">${x.r.cca} A</b></li>`)}</ul>
    </div>`)}</div>
  </div>
</div></section>`;
    } else if (gainFam) {
      const g = gainFam.gain;
      cmp = h`<section class="sec rt bt-cmp-sec" aria-labelledby="h-cmp"><div class="wrap rt-two">
  <div>
    <h2 class="bt-h" id="h-cmp">${L(X.gainH)}</h2>
    <p class="lede">${L(X.gainLead)}</p>
    <ul class="bt-bars bt-gain" data-bars>
      <li style="--v:${(g.ah[0] / g.ah[1]).toFixed(3)};--j:0"><span class="bt-bar-l">${L(X.ordinary)}<small>${L(X.capacity)}</small></span><span class="bt-bar bt-bar-mute"><i></i></span><b class="mono">${g.ah[0]} Ah</b></li>
      <li style="--v:1;--j:1"><span class="bt-bar-l"><a href="${url(`${gainFam.slug}/`)}">${gainFam.name}</a><small>${L(X.capacity)}</small></span><span class="bt-bar"><i></i></span><b class="mono">${g.ah[1]} Ah</b></li>
      <li style="--v:${(100 / (100 + g.ccaPct)).toFixed(3)};--j:2"><span class="bt-bar-l">${L(X.ordinary)}<small>${L(X.cca)}</small></span><span class="bt-bar bt-bar-mute"><i></i></span><b class="mono">100%</b></li>
      <li style="--v:1;--j:3"><span class="bt-bar-l"><a href="${url(`${gainFam.slug}/`)}">${gainFam.name}</a><small>${L(X.cca)}</small></span><span class="bt-bar"><i></i></span><b class="mono">${f(X.more, { n: g.ccaPct })}</b></li>
    </ul>
  </div>
  <figure class="bt-chart">${C.img(gainFam.extra, `${gainFam.name}: ${L(X.gainH)}`)}</figure>
</div></section>`;
    }

    const F = R.FACTS;
    const facts = h`<section class="sec rt-facts bt-facts" aria-labelledby="h-facts"><div class="wrap rt-two">
  <div><h2 class="bt-h" id="h-facts">${L(X.factsH)}</h2><p class="lede">${L(F.maker)}</p>${F.oem ? h`<p class="bt-oem">${L(F.oem)}</p>` : ''}${F.certs ? h`<dl><div><dt>${L(X.certs)}</dt><dd>${F.certs.join(' · ')}</dd></div></dl>` : ''}${F.genuine ? h`<p class="bt-oem">${L(F.genuine)}</p>` : ''}</div>
  ${F.milestones ? h`<ol class="bt-time">${F.milestones.map(([y, x], i) => h`<li style="--j:${i}"><b class="mono">${y}</b><span>${L(x)}</span></li>`)}</ol>` : ''}
</div></section>`;

    const know = h`<section class="sec rt" aria-labelledby="h-know"><div class="wrap"><a class="bt-guide" href="${ctx.url(guide.PATH)}">
  <span class="bt-guide-pics">${['starter', 'ignition', 'electric'].map((x) => C.img(`retail/battery-guide/${x}`, ''))}</span>
  <span class="bt-guide-txt"><strong id="h-know">${L(X.guideH)}</strong><span>${L(X.guideLead)}</span><span class="link">${L(X.guideGo)}${C.icon('arrow')}</span></span>
</a></div></section>`;

    const body = h`<section class="sec sec-tight rt"><div class="wrap">${finder.launcher({ title: X.byCar })}</div></section>
${fams}${cmp}${know}${facts}
${sourceList([R.SOURCE])}`;
    return linePage({ line, path, title: f(X.h1, { b: B }), description: L(line.summary), headHtml: head, tabsHtml: tabs(line, TABS, ''), body, ctaMsg: ask(path), scripts: ['retail.js'] });
  }

  // ------------------------------------------------------------ family page
  function famPage(fam) {
    const path = lineUrl(line, `${fam.slug}/`);
    const rows = fam.rows;
    const maxL = Math.max(...rows.map((r) => r.L || 0));
    const maxH = Math.max(...rows.map((r) => r.H || 0));
    const maxAh = Math.max(...rows.map((r) => r.ah || 0));
    const maxCca = Math.max(...rows.map((r) => r.cca || 0));
    const items = rows.map((r) => {
      const k = key(r.n); const d = decode(r.n); const cars = carsFor(k);
      return { r, k, id: `t-${k.replace(/[()]/g, '')}`, side: d ? d.side : '', big: d ? d.big || r.term === 'A' : r.term === 'A', cars };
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
    const body = h`<section class="sec rt"><div class="wrap bt-why">
  <h2 class="bt-h">${L(X.featH)}</h2><ul class="bt-why-l">${fam.features.map((x, i) => h`<li class="rv" style="--j:${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><p>${L(x)}</p></li>`)}</ul>${fam.note ? h`<p class="rt-note">${L(fam.note)}</p>` : ''}
</div></section>
${fam.pics ? h`<section class="sec sec-tight rt"><div class="wrap"><ul class="bt-pics">${fam.pics.map((p) => h`<li>${C.img(p, '')}</li>`)}</ul></div></section>` : ''}
${rows.every((r) => r.L && r.H) ? ex : ''}
${fam.extra ? h`<section class="sec sec-tight rt"><div class="wrap"><figure class="bt-chart bt-chart-c">${C.img(fam.extra, fam.name)}</figure></div></section>` : ''}
<section class="sec rt bt-tables" aria-labelledby="h-tbl"><div class="wrap">
  <h2 class="bt-h" id="h-tbl">${L(X.tableH)}</h2><p class="rt-note">${f(X.tableSub, { b: B, p: fam.page })}</p>
  ${tbl(rows, colsOf(rows), fam.name)}
  ${subTables(fam).map(([k, label]) => h`<h3 class="bt-sub">${L(label)}</h3>${tbl(fam[k], colsOf(fam[k]), L(label))}`)}
  <p class="rt-note">${L(TX.notPromise)}</p>
</div></section>
<section class="sec sec-tight rt"><div class="wrap"><h2 class="bt-others-h">${f(X.others, { b: B })}</h2><ul class="bt-others">${others.map((x) => h`<li><a href="${url(`${x.slug}/`)}">${C.img(x.img, '')}<span><strong>${x.name}</strong><small>${L(x.tag)}</small></span></a></li>`)}</ul></div></section>
${sourceList([R.SOURCE])}`;
    const headHtml = h`<header class="ph rt-ph lb-hero bt-hero bt-fam-hero">
  <div class="wrap lb-hero-in"><div>
    ${C.crumbs(crumbsFor(line, [{ label: fam.name }]))}
    <p class="bt-kick mono">${L(X.use[fam.use])} · ${f(X.types, { n: allRows(fam).length })} · ${ahSpan(allRows(fam))}</p>
    <h1 class="rise">${fam.name}</h1>
    <p class="lede rise rise-d1">${L(fam.tag)}</p>
    <div class="actions rise rise-d2">${C.waBtn(L(X.ask), shopMsg(path, X.askType, [`${L(X.type)}: ${fam.name} `]), 'wa')}</div>
  </div><div class="bt-hero-img">${C.img(fam.img, fam.name, { eager: true, sizes: '(max-width: 960px) 100vw, 50vw' })}</div></div>
</header>`;
    return linePage({ line, path, title: fam.name, description: `${L(fam.tag)}. ${fam.features.map((x) => L(x)).join(' ')}`.slice(0, 300), headHtml, tabsHtml: tabs(line, TABS, ''), body, ctaMsg: shopMsg(path, X.askType, [`${L(X.type)}: ${fam.name} `]), scripts: ['retail.js'] });
  }

  // ------------------------------------------------------------ by vehicle
  function byVehicle() {
    const path = lineUrl(line, 'by-vehicle/');
    const makes = [...new Set(V.map((v) => v.k))].sort();
    const groups = ['car', 'commercial', 'moto'].filter((g) => V.some((v) => v.g === g));
    const cols = (g) => ['std', 'up', ...(g === 'moto' ? ['gold'] : V.some((v) => v.g === g && v.o.some((o) => o.c === 'cal')) ? ['cal'] : [])];
    const cell = (v, c) => {
      if (c === 'gold') return v.gold ? L(X.goldYes) : '—';
      const o = v.o.find((x) => x.c === c);
      return o ? h`${typeLink(o.t)}${o.ah ? h` <small>${num(o.ah)} Ah</small>` : ''}` : '—';
    };
    const hasYears = (g) => V.some((v) => v.g === g && v.y);
    const body = h`<section class="sec rt"><div class="wrap">
  <div class="rt-filter" data-tf data-count-t="${L(X.count)}">
    <div class="rt-field rt-field-q"><label for="tf-q">${L(X.q)}</label><input id="tf-q" type="search" placeholder="${L(X.qPh)}" autocomplete="off" data-tf-q></div>
    <div class="rt-field"><label for="tf-m">${L(X.make)}</label><select id="tf-m" data-tf-make><option value="">${L(X.allMakes)}</option>${makes.map((m) => h`<option value="${m}">${m}</option>`)}</select></div>
    <p class="rt-count mono" data-tf-count aria-live="polite">${f(X.count, { n: V.length })}</p>
  </div>
  ${groups.map((g) => h`<div class="bt-vgrp" data-tf-group><h2 class="bt-sub">${L(X.grp[g])}</h2><div class="rt-scroll"><table class="rt-table bt-vtable" data-tf-list><thead><tr><th scope="col">${L(X.make)}</th><th scope="col">${L(X.model)}</th>${hasYears(g) ? h`<th scope="col">${L(X.years)}</th>` : ''}${cols(g).map((c) => h`<th scope="col">${L(X.col[c])}</th>`)}</tr></thead>
  <tbody>${V.filter((v) => v.g === g).map((v) => h`<tr data-make="${v.k}" data-text="${[v.k, v.m, v.y, ...v.o.map((o) => `${o.t} ${key(o.t)}`)].join(' ').toLowerCase()}"><td>${v.k}</td><th scope="row">${nice(v.m)}</th>${hasYears(g) ? h`<td class="mono">${v.y || '—'}</td>` : ''}${cols(g).map((c) => h`<td>${cell(v, c)}</td>`)}</tr>`)}</tbody></table></div></div>`)}
  <p class="rt-empty" data-tf-empty hidden>${L(X.empty)}</p>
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
