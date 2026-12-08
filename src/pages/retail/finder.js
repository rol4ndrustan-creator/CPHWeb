// "Find by car": one search for a shop's customer's car that returns Mobil's recommended oil
// (data/retail/mobil-1/cars.js) and the Dunlop and Falken tyres listed for that car
// (dunlop.co.id fitment in data/retail/dunlop-falken). The browser does the search (retail.js)
// from a JSON block on the page; without script the page shows the full tables instead.
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L, t, s } = require('../../lib/i18n');
const wa = require('../../lib/wa');
const C = require('../../lib/components');
const { page } = require('../../lib/layout');
const { T, sourceList, pageLine } = require('./common');

const F = {
  h1: T('Find oil and tyres by car', 'Cari oli dan ban per mobil', '按车型查找机油和轮胎'),
  lead: T('Type the car or pick the make. You get the oil Mobil recommends for it and the Dunlop or Falken tyres in its factory size.', 'Ketik nama mobil atau pilih mereknya. Anda langsung melihat oli yang direkomendasikan Mobil dan ban Dunlop atau Falken untuk ukuran bawaannya.', '输入车型或选择品牌，即可查看美孚推荐的机油，以及符合原厂规格的 Dunlop 或 Falken 轮胎。'),
  search: T('Car model', 'Model mobil', '车型'),
  ph: T('For example Avanza, Xpander, CR-V', 'Misalnya Avanza, Xpander, CR-V', '例如 Avanza、Xpander、CR-V'),
  makes: T('Or pick the make', 'Atau pilih merek', '或选择品牌'),
  more: T('{n} more makes', '{n} merek lain', '其他 {n} 个品牌'),
  models: T('Models', 'Model', '车型'),
  none: T('No car matches “{q}”. Try a shorter name, or ask us on WhatsApp.', 'Tidak ada mobil yang cocok dengan “{q}”. Coba nama yang lebih pendek, atau tanya kami lewat WhatsApp.', '没有与“{q}”匹配的车型。请尝试更短的名称，或通过 WhatsApp 询问。'),
  oil: T('Engine oil', 'Oli mesin', '机油'),
  first: T('Mobil’s first choice', 'Pilihan utama Mobil', '美孚首选'),
  second: T('Also fits', 'Alternatif', '备选'),
  either: T('either one', 'salah satu', '任选其一'),
  noOil: T('Mobil’s table does not list this car. Ask us and we check the owner’s manual grade for you.', 'Tabel Mobil tidak mencantumkan mobil ini. Tanyakan kepada kami, kami cek grade oli dari buku manualnya.', '美孚推荐表未列出此车型。请联系我们，我们会根据车主手册为您确认机油等级。'),
  tyres: T('Tyres in its factory size', 'Ban untuk ukuran bawaannya', '原厂规格轮胎'),
  noTyre: T('Dunlop’s fitment list does not include this car yet. Send us the size on the tyre sidewall.', 'Daftar ukuran Dunlop belum mencantumkan mobil ini. Kirimkan ukuran yang tertulis di dinding ban.', 'Dunlop 的适配表尚未收录此车型。请把轮胎侧面的规格发给我们。'),
  gear: T('Transmission fluid', 'Oli transmisi', '变速箱油'),
  manual: T('Check the owner’s manual for the exact grade. Mobil’s table is a guide.', 'Cek buku manual pemilik untuk grade yang tepat. Tabel Mobil adalah panduan.', '请以车主手册为准，美孚推荐表仅供参考。'),
  ask: T('Ask for this car on WhatsApp', 'Tanyakan untuk mobil ini lewat WhatsApp', '通过 WhatsApp 咨询此车型'),
  askLine: T('Hello CPH, I run a shop. I would like to order for this car:', 'Halo CPH, saya punya toko. Saya ingin pesan untuk mobil ini:', '您好 CPH，我经营一家门店，想为这款车订货：'),
  car: T('Car', 'Mobil', '车型'),
  tyre: T('Tyre', 'Ban', '轮胎'),
  cls: { std: T('Standard class', 'Kelas standar', '标准级'), prem: T('Premium class', 'Kelas premium', '高端级') },
  fuel: { petrol: T('Petrol', 'Bensin', '汽油'), diesel: T('Diesel', 'Solar', '柴油'), hybrid: T('Hybrid', 'Hybrid', '混动') },
  open: T('Open', 'Buka', '打开'),
  count: T('{n} cars', '{n} mobil', '{n} 款车型'),
  clear: T('Clear', 'Hapus', '清除'),
  tx: { mt: T('Manual', 'Manual', '手动'), at: T('Automatic', 'Otomatis', '自动'), cvt: 'CVT' },
  tableH: T('Mobil’s table by car', 'Tabel rekomendasi Mobil per mobil', '美孚按车型推荐表'),
  make: T('Make', 'Merek', '品牌'),
  statCars: T('car models', 'model mobil', '款车型'),
  statMakes: T('makes', 'merek', '个品牌'),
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
  cars.sort((x, y) => x.k.localeCompare(y.k) || x.m.localeCompare(y.m));
  const oils = {};
  M.products.forEach((p) => { oils[p.slug] = { n: p.name, v: p.visc, i: ctx.asset(`img/${p.img}.webp`), h: ctx.url(`about/retail/mobil-1/${p.slug}/`), tone: p.fam.tone }; });
  const tyres = {};
  D.patterns.forEach((p) => { tyres[p.slug] = { n: `${p.brand === 'Falken' ? 'Falken ' : 'Dunlop '}${p.name}`, i: p.tire ? ctx.asset(`img/${p.tire}.webp`) : '', h: ctx.url(`about/retail/dunlop-falken/${p.slug}/`) }; });
  const gear = Object.fromEntries(M.TRANSMISSIONS.map((x) => [x.key, x.product]));
  return { cars, oils, tyres, gear, M, D };
}

// The finder block. `id` keeps two on one site distinct; `path` is the page it sits on.
function block(path, { id = 'cari', dark = false } = {}) {
  const d = data();
  const makes = [...new Set(d.cars.map((c) => c.k))];
  const top = ['Toyota', 'Daihatsu', 'Honda', 'Suzuki', 'Mitsubishi', 'Nissan', 'Hyundai', 'Wuling', 'Mazda', 'Kia'];
  const SHOW = top.length;
  const order = [...top.filter((m) => makes.includes(m)), ...makes.filter((m) => !top.includes(m))];
  const strings = {
    none: L(F.none), oil: L(F.oil), first: L(F.first), second: L(F.second), either: L(F.either), noOil: L(F.noOil), tyres: L(F.tyres), noTyre: L(F.noTyre),
    gear: L(F.gear), manual: L(F.manual), ask: L(F.ask), count: L(F.count), open: L(F.open),
    cls: { std: L(F.cls.std), prem: L(F.cls.prem) }, fuel: { petrol: L(F.fuel.petrol), diesel: L(F.fuel.diesel), hybrid: L(F.fuel.hybrid) }, tx: { mt: L(F.tx.mt), at: L(F.tx.at), cvt: F.tx.cvt },
    wa: { base: `https://wa.me/${wa.NUMBER}?text=`, lines: [t('msg.hello'), L(F.askLine)], car: L(F.car), oil: L(F.oil), tyre: L(F.tyre), tail: ['', `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, `- ${L({ en: 'Quantity', id: 'Jumlah', zh: '数量' })}: `, '', pageLine(path)] },
  };
  const json = JSON.stringify({ cars: d.cars, oils: d.oils, tyres: d.tyres, gear: d.gear, t: strings }).replace(/</g, '\\u003c');
  return h`<div class="fd${dark ? ' fd-dark' : ''}" id="${id}" data-finder>
  <div class="fd-search">
    <label for="${id}-q">${L(F.search)}</label>
    <div class="fd-field">${C.icon('search')}<input id="${id}-q" type="search" autocomplete="off" placeholder="${L(F.ph)}" data-fd-q aria-controls="${id}-list"><button type="button" class="fd-clear" data-fd-clear hidden>${L(F.clear)}</button></div>
  </div>
  <p class="fd-label" id="${id}-mk">${L(F.makes)}</p>
  <ul class="fd-makes" aria-labelledby="${id}-mk" data-fd-makes>${order.map((m, i) => h`<li${i >= SHOW ? raw(' class="fd-x"') : ''}><button type="button" data-fd-make="${m}" aria-pressed="false">${m}<small>${d.cars.filter((c) => c.k === m).length}</small></button></li>`)}${order.length > SHOW ? h`<li class="fd-morel"><button type="button" class="fd-morebtn" data-fd-more aria-expanded="false">${f(F.more, { n: order.length - SHOW })}</button></li>` : ''}</ul>
  <div class="fd-list" id="${id}-list" data-fd-list hidden></div>
  <div class="fd-result" data-fd-result aria-live="polite"></div>
  <script type="application/json" data-fd-data>${raw(json)}</script>
</div>`;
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
  const path = 'about/retail/find-by-car/';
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
<section class="sec sec-tight rt fd-sec" aria-label="${L(F.h1)}"><div class="wrap">${block(path, { id: 'cari' })}${table()}</div></section>
${sourceList(['src-mobil-4w-2026', 'src-dunlop-website'])}`;
  return { path, html: page({ title: L(F.h1), description: L(F.lead), path, section: 'partners', body, ctaMsg: wa.link([t('msg.hello'), L(F.askLine), '', pageLine(path)]), scripts: ['retail.js'] }) };
}

module.exports = { block, table, findPage, data, F };
