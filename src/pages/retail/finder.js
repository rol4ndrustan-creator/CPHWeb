// "Find by car": one search for a shop's customer's car that returns Mobil's recommended oil
// (data/retail/mobil-1/cars.js), the Dunlop and Falken tyres listed for that car (dunlop.co.id
// fitment in data/retail/dunlop-falken), the battery from the GS Astra and Incoe catalogue lists,
// and the Aspira parts and battery types whose price-list line names the car (data/retail/aspira).
// Cars are matched by make and model name (toks); battery and parts lists are matched on the
// car's model word (modelWord), so a result can show several rows: each keeps its own model text.
// The browser does the search (retail.js) from a JSON block on the page; without script the page
// shows the full Mobil table instead.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L, t, s } = require('../../lib/i18n');
const wa = require('../../lib/wa');
const C = require('../../lib/components');
const { page } = require('../../lib/layout');
const { T, sourceList, pageLine } = require('./common');

const F = {
  h1: T('Find by car', 'Cari per mobil', '按车型查找'),
  lead: T('Type the car or pick the make. You get the oil Mobil recommends, every tyre we stock in its factory size (Dunlop, Falken, Hankook, Laufenn, Michelin), the battery it takes and the Aspira parts listed for it.', 'Ketik nama mobil atau pilih mereknya. Anda langsung melihat oli rekomendasi Mobil, semua ban yang kami pasok di ukuran bawaannya (Dunlop, Falken, Hankook, Laufenn, Michelin), aki yang cocok dan suku cadang Aspira untuk mobil itu.', '输入车型或选择品牌，即可查看美孚推荐的机油、符合原厂规格的 Dunlop 或 Falken 轮胎、适配的蓄电池以及该车的 Aspira 配件。'),
  search: T('Car model', 'Model mobil', '车型'),
  ph: T('For example Avanza, Xpander, CR-V', 'Misalnya Avanza, Xpander, CR-V', '例如 Avanza、Xpander、CR-V'),
  or: T('or', 'atau', '或'),
  go: T('Search', 'Cari', '搜索'),
  launchH: T('What fits this car?', 'Apa yang cocok untuk mobil ini?', '这款车配什么？'),
  launchLead: T('Type the customer’s car: oil, tyres, battery and parts that fit it, in one search.', 'Ketik mobil pelanggan: oli, ban, aki dan suku cadang yang cocok, dalam satu pencarian.', '输入顾客的车型：一次搜索即可看到适配的机油、轮胎、蓄电池和配件。'),
  launchN: T('{n} car models from {m} makes', '{n} model mobil dari {m} merek', '{m} 个品牌共 {n} 款车型'),
  model: T('Model', 'Model', '车型'),
  pickMake: T('Choose make', 'Pilih merek', '选择品牌'),
  pickModel: T('Choose model', 'Pilih model', '选择车型'),
  popular: T('Most common', 'Paling umum', '常见品牌'),
  otherMakes: T('Other makes', 'Merek lain', '其他品牌'),
  models: T('Models', 'Model', '车型'),
  none: T('No car matches “{q}”. Try a shorter name, or ask us on WhatsApp.', 'Tidak ada mobil yang cocok dengan “{q}”. Coba nama yang lebih pendek, atau tanya kami lewat WhatsApp.', '没有与“{q}”匹配的车型。请尝试更短的名称，或通过 WhatsApp 询问。'),
  oil: T('Engine oil', 'Oli mesin', '机油'),
  first: T('Mobil’s first choice', 'Pilihan utama Mobil', '美孚首选'),
  second: T('Also fits', 'Alternatif', '备选'),
  either: T('either one', 'salah satu', '任选其一'),
  noOil: T('Mobil’s table does not list this car. Ask us and we check the owner’s manual grade for you.', 'Tabel Mobil tidak mencantumkan mobil ini. Tanyakan kepada kami, kami cek grade oli dari buku manualnya.', '美孚推荐表未列出此车型。请联系我们，我们会根据车主手册为您确认机油等级。'),
  tyres: T('Tyres in its factory size', 'Ban untuk ukuran bawaannya', '原厂规格轮胎'),
  noTyre: T('Our fitment list does not include this car yet. Send us the size on the tyre sidewall, or search by size on the tyre pages.', 'Daftar ukuran kami belum mencantumkan mobil ini. Kirimkan ukuran yang tertulis di dinding ban, atau cari per ukuran di halaman ban.', 'Dunlop 的适配表尚未收录此车型。请把轮胎侧面的规格发给我们。'),
  gear: T('Transmission fluid', 'Oli transmisi', '变速箱油'),
  manual: T('Check the owner’s manual for the exact grade. Mobil’s table is a guide.', 'Cek buku manual pemilik untuk grade yang tepat. Tabel Mobil adalah panduan.', '请以车主手册为准，美孚推荐表仅供参考。'),
  ask: T('Ask for this car on WhatsApp', 'Tanyakan untuk mobil ini lewat WhatsApp', '通过 WhatsApp 咨询此车型'),
  askLine: T('Hello CPH, I run a shop. I would like to order for this car:', 'Halo CPH, saya punya toko. Saya ingin pesan untuk mobil ini:', '您好 CPH，我经营一家门店，想为这款车订货：'),
  car: T('Car', 'Mobil', '车型'),
  tyre: T('Tyre', 'Ban', '轮胎'),
  moreTyres: T('+{n} more', '+{n} lainnya', '另有 {n} 款'),
  cls: { std: T('Standard class', 'Kelas standar', '标准级'), prem: T('Premium class', 'Kelas premium', '高端级') },
  fuel: { petrol: T('Petrol', 'Bensin', '汽油'), diesel: T('Diesel', 'Solar', '柴油'), hybrid: T('Hybrid', 'Hybrid', '混动') },
  open: T('Open', 'Buka', '打开'),
  count: T('{n} cars', '{n} mobil', '{n} 款车型'),
  clear: T('Clear', 'Hapus', '清除'),
  tx: { mt: T('Manual', 'Manual', '手动'), at: T('Automatic', 'Otomatis', '自动'), cvt: 'CVT' },
  tableH: T('Mobil’s table by car', 'Tabel rekomendasi Mobil per mobil', '美孚按车型推荐表'),
  battery: T('Battery', 'Aki', '蓄电池'),
  noBat: T('The GS Astra and Incoe lists do not name this car. Send us the code printed on the old battery.', 'Daftar GS Astra dan Incoe tidak mencantumkan mobil ini. Kirimkan kode yang tertulis di aki lama.', 'GS Astra 和 Incoe 清单未列出此车型。请把旧蓄电池上的代码发给我们。'),
  batCol: { std: T('Standard', 'Standar', '标准'), up: T('Upgrade', 'Upgrade', '升级'), cal: T('Calcium', 'Calcium', 'Calcium') },
  batAspira: T('Aspira battery for this model', 'Aki Aspira untuk model ini', '适用此车型的 Aspira 蓄电池'),
  batCheck: T('Lists from the battery catalogues. Check the battery in the car: rows are by model and year.', 'Dari daftar katalog aki. Cek aki di mobil: baris disusun per model dan tahun.', '数据来自蓄电池目录。请核对车上的蓄电池：各行按车型和年份列出。'),
  parts: T('Aspira parts', 'Suku cadang Aspira', 'Aspira 配件'),
  partsN: T('{n} Aspira part numbers name this model', '{n} nomor part Aspira menyebut model ini', '{n} 个 Aspira 零件号适用此车型'),
  partsNote: T('As printed in the Aspira price list: check the model text and the OE number on the old part.', 'Sesuai daftar harga Aspira: cek keterangan model dan nomor OE di part lama.', '按 Aspira 价目表：请核对车型说明及旧件 OE 编号。'),
  oe: T('OE', 'OE', 'OE'),
  moreBat: T('{n} more rows for other years and versions', '{n} baris lagi untuk tahun dan versi lain', '另有 {n} 行（其他年份和版本）'),
  battery1: T('Battery', 'Aki', '蓄电池'),
  part1: T('Parts', 'Suku cadang', '配件'),
  make: T('Make', 'Merek', '品牌'),
  statCars: T('car models', 'model mobil', '款车型'),
  statMakes: T('makes', 'merek', '个品牌'),
  kit: { oil: T('Oil', 'Oli', '机油'), tyre: T('Tyres', 'Ban', '轮胎'), bat: T('Battery', 'Aki', '蓄电池'), parts: T('Parts', 'Suku cadang', '配件') },
  kitLabel: T('Products for this car', 'Produk untuk mobil ini', '适用此车型的产品'),
  sizesN: T('{n} sizes', '{n} ukuran', '{n} 个规格'),
  partsShort: T('{n} parts', '{n} part', '{n} 个零件'),
  sizeLabel: T('Factory tyre size', 'Ukuran ban bawaan', '原厂轮胎规格'),
  none2: T('Ask us', 'Tanyakan', '请咨询'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

// Name matching between Mobil's table and Dunlop's fitment list.
const toks = (x) => x.toLowerCase().replace(/\((bensin|solar)\)/g, '').replace(/\b(all new|the new|new)\b/g, ' ').replace(/[()]/g, ' ').replace(/[-.,]/g, '').split(/\s+/).filter(Boolean);
const tyreMatch = (vehicles, make, model, alias) => {
  const pool = vehicles.filter((v) => v.brand === make);
  const find = (want) => pool.filter((v) => { const have = toks(v.model); return want.every((w) => have.includes(w)); });
  let want = toks(alias || model); if (make !== 'MG') want = want.filter((w) => w !== make.toLowerCase());
  let hit = find(want);
  if (!hit.length && want.includes('hybrid')) hit = find(want.filter((w) => w !== 'hybrid'));
  return hit;
};
const pack = (fits) => {
  const out = [];
  fits.forEach((x) => { let e = out.find((y) => y.s === x.slug); if (!e) { e = { s: x.slug, z: [] }; out.push(e); } if (!e.z.includes(x.size)) e.z.push(x.size); });
  return out;
};

function data() {
  const M = require('../../../data/retail/mobil-1');
  const D = require('../../../data/retail/dunlop-falken');
  const used = new Set();
  const cars = M.cars.map((c) => {
    const hit = tyreMatch(D.vehicles, c.make, c.model, M.TYRE_ALIAS[`${c.make}|${c.model}`]);
    hit.forEach((v) => used.add(v));
    return { k: c.make, m: c.model, c: c.cls, u: c.fuel, a: c.first, b: c.second, t: pack(hit.flatMap((v) => v.fits)) };
  });
  // Cars Dunlop lists that Mobil's table does not: tyres only.
  D.vehicles.filter((v) => !used.has(v)).forEach((v) => cars.push({ k: v.brand, m: v.model, y: v.years.join(', '), t: pack(v.fits) }));
  addBatteriesAndParts(cars);
  cars.sort((x, y) => x.k.localeCompare(y.k) || x.m.localeCompare(y.m));
  const oils = {};
  M.products.forEach((p) => { oils[p.slug] = { n: p.name, v: p.visc, i: ctx.asset(`img/${p.img}.webp`), h: ctx.url(`about/retail/mobil-1/${p.slug}/`), tone: p.fam.tone }; });
  const tyres = {};
  D.patterns.forEach((p) => { tyres[p.slug] = { n: `${p.brand === 'Falken' ? 'Falken ' : 'Dunlop '}${p.name}`, b: p.brand, i: p.tire ? ctx.asset(`img/${p.tire}.webp`) : '', h: ctx.url(`about/retail/dunlop-falken/${p.slug}/`) }; });
  // Every tyre brand we stock, by size: the finder lists all patterns in the car's factory size,
  // not only the ones Dunlop's fitment list names (ts: size -> pattern slugs).
  const ts = {};
  const addTs = (key, slug) => { if (!key) return; if (!ts[key]) ts[key] = []; if (!ts[key].includes(slug)) ts[key].push(slug); };
  D.patterns.filter((p) => p.segment !== 'moto').forEach((p) => p.sizes.forEach((z) => addTs(z.key, p.slug)));
  const live = require('./index').live().map((l) => l.slug);
  if (live.includes('hankook-laufenn')) {
    const HL = require('../../../data/retail/hankook-laufenn');
    HL.patterns.forEach((p) => {
      tyres[p.slug] = { n: `${p.brand} ${p.name}`, b: p.brand, i: p.img ? ctx.asset(`img/${p.img}.webp`) : '', h: ctx.url(`about/retail/hankook-laufenn/${p.slug}/`) };
      p.sizes.forEach((z) => addTs(z.key, p.slug));
    });
  }
  if (live.includes('michelin')) {
    // Michelin: van tyres only (Agilis 3, XCD2); its motorcycle tyres do not belong in a car finder.
    require('../../../data/retail/michelin').patterns.filter((p) => !p.moto).forEach((p) => {
      tyres[p.slug] = { n: `${p.brand} ${p.name}`, b: p.brand, i: p.img ? ctx.asset(`img/${p.img}.webp`) : '', h: ctx.url(`about/retail/michelin/${p.slug}/`) };
      p.sizes.forEach((z) => addTs(z.key, p.slug));
    });
  }
  const tsAll = JSON.parse(JSON.stringify(ts));
  const usedSizes = new Set(cars.flatMap((c) => (c.t || []).flatMap((x) => x.z)));
  Object.keys(ts).forEach((k) => { if (!usedSizes.has(k)) delete ts[k]; });
  const gear = Object.fromEntries(M.TRANSMISSIONS.map((x) => [x.key, x.product]));
  return { cars, oils, tyres, ts, tsAll, gear, M, D, extra: EXTRA };
}

// Batteries (GS Astra, Incoe) and Aspira parts per car. Rows are stored once (EXTRA) and cars point
// to them by index: c.bt battery rows, c.ab Aspira battery types, c.p Aspira part rows.
const SKIP = new Set(['all', 'new', 'grand', 'the', 'great', 'next', 'bensin', 'solar', 'hybrid', 'diesel', 'ev', 'phev', 'gr', 'sport']);
const modelWord = (make, model) => toks(model).filter((w) => w !== make.toLowerCase()).find((w) => !SKIP.has(w) && /[a-z]/.test(w) && w.length > 1) || '';
const plain = (x) => x.replace(/\([^)]*\)/g, ' ').replace(/\b(19|20)\d\d\s*-?\s*((19|20)\d\d)?/g, ' ').replace(/\s+/g, ' ').trim();
let EXTRA = null;
function addBatteriesAndParts(cars) {
  const live = require('./index').live().map((l) => l.slug);
  const lc = (x) => x.toLowerCase();
  const bats = []; const urls = []; const brands = [];
  const { key } = require('../../../data/retail/batteries/types');
  ['gs-astra', 'incoe'].filter((x) => live.includes(x)).forEach((slug) => {
    const R = require(`../../../data/retail/${slug}`);
    const bi = brands.push({ n: R.brand, h: ctx.url(`about/retail/${slug}/by-vehicle/`) }) - 1;
    const fam = new Map();
    R.FAMILIES.forEach((f) => [f.rows, f.mf, f.premium].filter(Boolean).flat().forEach((r) => { if (!fam.has(key(r.n))) fam.set(key(r.n), ctx.url(`about/retail/${slug}/${f.slug}/`)); }));
    const ui = (t) => { const u = fam.get(key(t)); if (!u) return -1; let i = urls.indexOf(u); if (i < 0) i = urls.push(u) - 1; return i; };
    require('./batteries').vehicles(R).filter((v) => v.g !== 'moto').forEach((v) => bats.push({ b: bi, k: v.k, m: v.m, y: v.y, o: v.o.map((o) => [o.c, o.t, o.ah || 0, ui(o.t)]), w: modelWord(v.k, v.m) }));
  });
  const A = live.includes('aspira') ? require('../../../data/retail/aspira') : null;
  const readable = A ? require('./parts').readable : null;
  const partRows = A ? A.parts.filter((p) => p.k && p.m) : [];
  const pTok = partRows.map((p) => new Set(toks(p.m.replace(/[,/&]/g, ' '))));
  const used = new Set();
  const attach = (c) => {
    const w = modelWord(c.k, c.m); if (!w) return;
    const bt = bats.map((b, i) => (lc(b.k) === lc(c.k) && toks(b.m).includes(w) ? i : -1)).filter((i) => i >= 0);
    bt.forEach((i) => used.add(i));
    if (bt.length) c.bt = bt;
    if (A) {
      const ab = A.BAT.map((b, i) => (toks(b.apps.replace(/,/g, ' ')).includes(w) ? i : -1)).filter((i) => i >= 0);
      if (ab.length) c.ab = ab;
      const p = partRows.map((r, i) => (pTok[i].has(w) && (w.length >= 4 || r.k.split(/\s*&\s*/).some((k) => lc(k) === lc(c.k))) ? i : -1)).filter((i) => i >= 0);
      if (p.length) c.p = p;
    }
  };
  cars.forEach(attach);
  // Battery-list cars that no oil or tyre list names: one entry per make and model word.
  const extra = new Map();
  bats.forEach((b, i) => { if (used.has(i) || !b.w) return; const k = `${b.k}|${b.w}`; if (!extra.has(k)) extra.set(k, { k: b.k, m: (plain(b.m) || b.m).replace(new RegExp(`^${b.k}\\s+`, 'i'), '') }); else if (plain(b.m).length < extra.get(k).m.length) extra.get(k).m = plain(b.m); });
  extra.forEach((c) => { if (!cars.some((x) => x.k === c.k && x.m === c.m)) { attach(c); cars.push(c); } });
  const cats = A ? Object.keys(A.CATS) : [];
  EXTRA = {
    brands, urls,
    bats: bats.map((b) => [b.b, b.m, b.y, b.o]),
    ab: A ? A.BAT.map((b) => [b.type, b.ah, b.ranges.map((r) => A.BAT_RANGES[r].name.replace('Aspira ', ''))]) : [],
    abUrl: A ? ctx.url('about/retail/aspira/battery/') : '',
    cats: cats.map((c) => L(A.CATS[c].name)),
    pUrl: A ? Object.fromEntries(A.GROUPS.flatMap((g) => g.cats.map((c) => [cats.indexOf(c), ctx.url(`about/retail/aspira/${g.slug}/`)]))) : {},
    parts: partRows.map((p) => [cats.indexOf(p.c), p.s, p.o, readable(p.m)]),
  };
}

// The finder block. `id` keeps two on one site distinct; `path` is the page it sits on.
function block(path, { id = 'cari', dark = false } = {}) {
  const d = data();
  const makes = [...new Set(d.cars.map((c) => c.k))];
  const top = ['Toyota', 'Daihatsu', 'Honda', 'Suzuki', 'Mitsubishi', 'Nissan', 'Hyundai', 'Wuling', 'Mazda', 'Kia'];
  const order = [...top.filter((m) => makes.includes(m)), ...makes.filter((m) => !top.includes(m)).sort()];
  const strings = {
    none: L(F.none), oil: L(F.oil), first: L(F.first), second: L(F.second), either: L(F.either), noOil: L(F.noOil), tyres: L(F.tyres), noTyre: L(F.noTyre), moreTyres: L(F.moreTyres),
    gear: L(F.gear), manual: L(F.manual), ask: L(F.ask), count: L(F.count), open: L(F.open),
    cls: { std: L(F.cls.std), prem: L(F.cls.prem) }, fuel: { petrol: L(F.fuel.petrol), diesel: L(F.fuel.diesel), hybrid: L(F.fuel.hybrid) }, tx: { mt: L(F.tx.mt), at: L(F.tx.at), cvt: F.tx.cvt },
    battery: L(F.battery), noBat: L(F.noBat), batCol: { std: L(F.batCol.std), up: L(F.batCol.up), cal: L(F.batCol.cal) }, batAspira: L(F.batAspira), batCheck: L(F.batCheck),
    kit: { oil: L(F.kit.oil), tyre: L(F.kit.tyre), bat: L(F.kit.bat), parts: L(F.kit.parts) }, kitLabel: L(F.kitLabel), sizesN: L(F.sizesN), partsShort: L(F.partsShort), sizeLabel: L(F.sizeLabel), none2: L(F.none2),
    ic: { oil: String(C.icon('drop')), tyre: String(C.icon('tyre')), bat: String(C.icon('battery')), parts: String(C.icon('wrench')) },
    parts: L(F.parts), partsN: L(F.partsN), partsNote: L(F.partsNote), oe: L(F.oe), moreBat: L(F.moreBat),
    wa: { base: `https://wa.me/${wa.NUMBER}?text=`, lines: [t('msg.hello'), L(F.askLine)], car: L(F.car), oil: L(F.oil), tyre: L(F.tyre), battery: L(F.battery1), parts: L(F.part1), tail: ['', `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, `- ${L({ en: 'Quantity', id: 'Jumlah', zh: '数量' })}: `, '', pageLine(path)] },
  };
  const json = JSON.stringify({ cars: d.cars, oils: d.oils, tyres: d.tyres, ts: d.ts, gear: d.gear, x: d.extra, t: strings }).replace(/</g, '\\u003c');
  return h`<div class="fd${dark ? ' fd-dark' : ''}" id="${id}" data-finder>
  <div class="fd-top">
  <div class="fd-search">
    <label for="${id}-q">${L(F.search)}</label>
    <div class="fd-field">${C.icon('search')}<input id="${id}-q" type="search" autocomplete="off" placeholder="${L(F.ph)}" data-fd-q aria-controls="${id}-list"><button type="button" class="fd-clear" data-fd-clear hidden>${L(F.clear)}</button></div>
    <div class="fd-list" id="${id}-list" data-fd-list hidden></div>
  </div>
  <div class="fd-pickers">
    <span class="fd-or">${L(F.or)}</span>
    <div class="fd-sel"><label for="${id}-mk">${L(F.make)}</label><select id="${id}-mk" data-fd-make><option value="">${L(F.pickMake)}</option><optgroup label="${L(F.popular)}">${order.slice(0, top.length).map((m) => h`<option value="${m}">${m}</option>`)}</optgroup><optgroup label="${L(F.otherMakes)}">${order.slice(top.length).map((m) => h`<option value="${m}">${m}</option>`)}</optgroup></select></div>
    <div class="fd-sel"><label for="${id}-md">${L(F.model)}</label><select id="${id}-md" data-fd-model disabled><option value="">${L(F.pickModel)}</option></select></div>
  </div>
  </div>
  <div class="fd-result" data-fd-result aria-live="polite"></div>
  <script type="application/json" data-fd-data>${raw(json)}</script>
</div>`;
}

// ---- Search tabs: by car, by tyre size, oil by grade, battery by type code ----
const TB = {
  car: T('By car', 'Per mobil', '按车型'),
  size: T('Tire size', 'Ukuran ban', '轮胎规格'),
  oil: T('Oil', 'Oli', '机油'),
  battery: T('Battery', 'Aki', '蓄电池'),
  w: T('Width', 'Lebar', '宽度'), a: T('Ratio', 'Rasio', '扁平比'), r: T('Rim', 'Pelek', '轮辋'),
  pick: T('Choose', 'Pilih', '选择'), noRatio: T('none (e.g. 195R14)', 'tanpa (mis. 195R14)', '无（如 195R14）'),
  sizeHint: T('Read the size on the old tyre’s sidewall, then pick it here. Every brand we stock in that size appears.', 'Baca ukuran di dinding ban lama, lalu pilih di sini. Semua merek yang kami pasok di ukuran itu akan muncul.', '读取旧胎胎侧的规格并在此选择，将显示我们在该规格供应的所有品牌。'),
  sizeN: T('{n} patterns in {z}', '{n} pola di ukuran {z}', '{z} 共 {n} 款花纹'),
  fuel: T('Engine', 'Mesin', '发动机'), visc: T('Viscosity', 'Viskositas', '黏度'), any: T('All', 'Semua', '全部'),
  oilHint: T('Use the grade in the owner’s manual, e.g. 5W-30. Not sure? Search by car instead.', 'Pakai grade di buku manual, mis. 5W-30. Ragu? Cari per mobil saja.', '使用车主手册中的等级，如 5W-30。不确定？请按车型查找。'),
  oilN: T('{n} oils', '{n} oli', '{n} 款机油'),
  type: T('Type code', 'Kode tipe', '型号代码'),
  batHint: T('The code is printed on the old battery, e.g. 46B24L or NS60.', 'Kode tercetak di aki lama, mis. 46B24L atau NS60.', '代码印在旧蓄电池上，如 46B24L 或 NS60。'),
  batN: T('{n} batteries with code {c}', '{n} aki dengan kode {c}', '型号 {c} 共 {n} 款'),
  learn: T('New to this? Learn to read the code', 'Baru belajar? Pelajari cara membaca kodenya', '初次了解？学习读懂代码'),
};
const FUELS = ['petrol', 'diesel'];
function tabData() {
  const d = data();
  const live = require('./index').live().map((l) => l.slug);
  // Tyres by size: every size we stock (not only sizes the car lists name).
  const sizes = Object.keys(d.tsAll).map((k) => { const m = k.match(/^(\d+(?:\.\d+)?)(?:\/(\d+)|X(\d+\.\d+))?R(\d+(?:\.\d)?)$/); return m ? [m[1], m[2] || (m[3] ? `x${m[3]}` : ''), m[4], k] : null; }).filter(Boolean);
  // Oils: engine oils with fuel and viscosity.
  const oils = d.M.products.filter((p) => p.kind === 'engine').map((p) => [p.slug, p.visc, p.fuel.filter((x) => FUELS.includes(x))]);
  // Batteries by JIS code (old NS names map to the same type).
  const { key } = require('../../../data/retail/batteries/types');
  const bat = {};
  const add = (code, alt, row) => { const k = key(code); if (!k) return; if (!bat[k]) bat[k] = { c: code, o: alt || '', r: [] }; bat[k].r.push(row); };
  ['gs-astra', 'incoe'].filter((x) => live.includes(x)).forEach((slug) => {
    const R = require(`../../../data/retail/${slug}`);
    R.FAMILIES.filter((f) => f.slug !== 'motorcycle' && f.kind !== 'moto').forEach((f) => [f.rows, f.mf, f.premium].filter(Boolean).flat().forEach((r) => add(r.n, r.o, [R.brand, typeof f.name === 'object' ? L(f.name) : f.name, r.ah || 0, ctx.url(`about/retail/${slug}/${f.slug}/`)])));
  });
  if (live.includes('aspira')) { const A = require('../../../data/retail/aspira'); A.BAT.forEach((b) => b.ranges.forEach((rg) => add(b.type, '', ['Aspira', A.BAT_RANGES[rg].name.replace('Aspira ', ''), b.ah, ctx.url('about/retail/aspira/battery/')]))); }
  Object.values(bat).forEach((b) => { const seen = new Set(); b.r = b.r.filter((r) => { const k = r.join('|'); if (seen.has(k)) return false; seen.add(k); return true; }); });
  return { d, sizes, oils, bat };
}

function searchTabs(path) {
  const { d, sizes, oils, bat } = tabData();
  const tabs = [['car', TB.car, 'truck'], ['size', TB.size, 'gauge'], ['oil', TB.oil, 'drop'], ['battery', TB.battery, 'battery']];
  const sel = (k, label) => h`<div class="fd-sel"><label for="ft-${k}">${L(label)}</label><select id="ft-${k}" data-ft-${k} disabled><option value="">${L(TB.pick)}</option></select></div>`;
  const viscs = [...new Set(oils.map((o) => o[1]))].sort();
  const json = JSON.stringify({
    sizes, ts: d.tsAll, tyres: d.tyres, oils: Object.fromEntries(oils.map(([sl, v, fu]) => [sl, { ...d.oils[sl], f: fu }])), bat,
    t: { pick: L(TB.pick), noRatio: L(TB.noRatio), sizeN: L(TB.sizeN), oilN: L(TB.oilN), batN: L(TB.batN), fuel: Object.fromEntries(FUELS.map((x) => [x, L(F.fuel[x])])) },
  }).replace(/</g, '\\u003c');
  return h`<div class="ft" data-ft>
  <div class="ft-tabs" role="tablist" aria-label="${L(F.h1)}">${tabs.map(([k, label, ic], i) => h`<button type="button" role="tab" id="ftt-${k}" aria-controls="ftp-${k}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-ft-tab="${k}">${C.icon(ic)}<span>${L(label)}</span></button>`)}</div>
  <div class="ft-panel" role="tabpanel" id="ftp-car" aria-labelledby="ftt-car" data-ft-panel="car">${block(path, { id: 'cari' })}</div>
  <div class="ft-panel" role="tabpanel" id="ftp-size" aria-labelledby="ftt-size" data-ft-panel="size" hidden>
    <p class="ft-hint">${L(TB.sizeHint)} <a href="${ctx.url('resources/tyres/')}">${L(TB.learn)}</a></p>
    <div class="ft-row">${sel('w', TB.w)}<span class="ft-sep" aria-hidden="true">/</span>${sel('a', TB.a)}<span class="ft-sep" aria-hidden="true">R</span>${sel('r', TB.r)}</div>
    <div class="ft-out" data-ft-out="size" aria-live="polite"></div>
  </div>
  <div class="ft-panel" role="tabpanel" id="ftp-oil" aria-labelledby="ftt-oil" data-ft-panel="oil" hidden>
    <p class="ft-hint">${L(TB.oilHint)} <a href="${ctx.url('resources/oil/')}">${L(TB.learn)}</a></p>
    <div class="ft-row">
      <div class="fd-sel"><span class="ft-lab">${L(TB.fuel)}</span><div class="ft-chips" role="group" aria-label="${L(TB.fuel)}"><button type="button" aria-pressed="true" data-ft-fuel="">${L(TB.any)}</button>${FUELS.map((x) => h`<button type="button" aria-pressed="false" data-ft-fuel="${x}">${L(F.fuel[x])}</button>`)}</div></div>
      <div class="fd-sel"><label for="ft-v">${L(TB.visc)}</label><select id="ft-v" data-ft-v><option value="">${L(TB.any)}</option>${viscs.map((v) => h`<option value="${v}">${v}</option>`)}</select></div>
    </div>
    <div class="ft-out" data-ft-out="oil" aria-live="polite"></div>
  </div>
  <div class="ft-panel" role="tabpanel" id="ftp-battery" aria-labelledby="ftt-battery" data-ft-panel="battery" hidden>
    <p class="ft-hint">${L(TB.batHint)} <a href="${ctx.url('resources/battery/')}">${L(TB.learn)}</a></p>
    <div class="ft-row"><div class="fd-sel"><label for="ft-b">${L(TB.type)}</label><select id="ft-b" data-ft-b><option value="">${L(TB.pick)}</option>${Object.keys(bat).sort((x, y) => x.localeCompare(y, 'en', { numeric: true })).map((k) => h`<option value="${k}">${bat[k].c}${bat[k].o ? ` (${bat[k].o})` : ''}</option>`)}</select></div></div>
    <div class="ft-out" data-ft-out="battery" aria-live="polite"></div>
  </div>
  <script type="application/json" data-ft-data>${raw(json)}</script>
</div>`;
}

// A small search bar that opens the finder page. A plain GET form: it works without script.
const FIND_PATH = 'about/retail/find-by-car/';
function launcher({ title, lead, dark = false } = {}) {
  const d = data();
  return h`<form class="fd-launch${dark ? ' fd-launch-dark' : ''}" action="${ctx.url(FIND_PATH)}" method="get" role="search">
  <div class="fd-launch-text"><p class="fd-launch-k">${C.icon('search')}<span>${L(F.h1)}</span></p><h2>${L(title || F.launchH)}</h2><p>${L(lead || F.launchLead)}</p></div>
  <div class="fd-launch-go">
    <label class="sr-only" for="fl-q">${L(F.search)}</label>
    <div class="fd-field">${C.icon('search')}<input id="fl-q" name="q" type="search" autocomplete="off" placeholder="${L(F.ph)}"><button type="submit" class="btn btn-red"><span>${L(F.go)}</span></button></div>
    <p class="fd-launch-n">${f(F.launchN, { n: d.cars.length, m: new Set(d.cars.map((c) => c.k)).size })}</p>
  </div>
</form>`;
}

// Static table of Mobil's recommendations, for readers without script and for search engines.
function table() {
  const M = require('../../../data/retail/mobil-1');
  const name = (sl) => M.bySlug(sl).short;
  const makes = [...new Set(M.cars.map((c) => c.make))];
  return h`<details class="rt-more fd-table"><summary>${L(F.tableH)}</summary>
  <div class="rt-scroll"><table class="rt-table"><thead><tr><th scope="col">${L(F.make)}</th><th scope="col">${L(F.car)}</th><th scope="col">${L(F.first)}</th><th scope="col">${L(F.second)}</th></tr></thead>
  <tbody>${makes.map((mk) => M.cars.filter((c) => c.make === mk).map((c) => h`<tr><td>${c.make}</td><th scope="row">${c.model}</th><td>${c.first.map(name).join(' / ')}</td><td>${c.second.map(name).join(' / ') || '—'}</td></tr>`))}</tbody></table></div>
  <p class="rt-note">${L(F.manual)}</p>
</details>`;
}

function findPage() {
  const path = FIND_PATH;
  const d = data();
  const hero = h`<header class="ph rt-ph fd-hero">
  <div class="ph-bg" data-parallax>${C.img('retail/dunlop-falken/scene/sp-sport-lm705', '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap">
    ${C.crumbs([{ label: s('nav.partners'), href: 'about/retail/' }, { label: L(F.h1) }])}
    <h1 class="rise">${L(F.h1)}</h1>
    <p class="lede rise rise-d1">${L(F.lead)}</p>
    <dl class="rt-stats rise rise-d2"><div><dt>${L(F.statCars)}</dt><dd>${d.cars.length}</dd></div><div><dt>${L(F.statMakes)}</dt><dd>${new Set(d.cars.map((c) => c.k)).size}</dd></div></dl>
  </div>
</header>`;
  const body = h`${hero}
<section class="sec sec-tight rt fd-sec" aria-label="${L(F.h1)}"><div class="wrap">${searchTabs(path)}${table()}${require('../shared').workshopLine()}</div></section>
${sourceList(['src-mobil-4w-2026', 'src-dunlop-website'])}`;
  return { path, html: page({ title: L(F.h1), description: L(F.lead), path, section: 'partners', body, ctaMsg: wa.link([t('msg.hello'), L(F.askLine), '', pageLine(path)]), scripts: ['retail.js'] }) };
}

module.exports = { block, table, findPage, launcher, data, F, FIND_PATH };
