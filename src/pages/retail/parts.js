// Parts brand guide for shops (kind "parts" in data/retail/lines.json): Aspira. A range page with
// the part groups and the battery ranges, one page per group (what each part does, the poster's
// feature list, the poster itself and a searchable vehicle / OE number / SKU table) and a battery
// page. Data: data/retail/aspira (from the price list; prices and box quantities are not used).
const { h } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, shopMsg, tabs, sourceList, sheets, linePage, TX } = require('./common');
const finder = require('./finder');
const guide = require('./battery-guide');

const X = {
  range: T('Range', 'Rangkaian', '产品系列'),
  battery: T('Batteries', 'Aki', '蓄电池'),
  know: T('Know your battery', 'Kenali aki', '认识蓄电池'),
  h1: T('Aspira parts and batteries for shops', 'Suku cadang dan aki Aspira untuk toko', '面向门店的 Aspira 配件与蓄电池'),
  ask: T('Ask on WhatsApp', 'Tanya lewat WhatsApp', '通过 WhatsApp 咨询'),
  askLine: T('Hello CPH, I run a shop and would like to ask about Aspira parts:', 'Halo CPH, saya punya toko dan ingin menanyakan suku cadang Aspira:', '您好 CPH，我经营一家门店，想咨询 Aspira 配件：'),
  askPart: T('Hello CPH, I run a shop and would like to order these Aspira parts:', 'Halo CPH, saya punya toko dan ingin memesan suku cadang Aspira ini:', '您好 CPH，我经营一家门店，想订购以下 Aspira 配件：'),
  askBat: T('Hello CPH, I run a shop and would like to order Aspira batteries:', 'Halo CPH, saya punya toko dan ingin memesan aki Aspira:', '您好 CPH，我经营一家门店，想订购 Aspira 蓄电池：'),
  part: T('Part / SKU', 'Part / SKU', '配件 / SKU'),
  byCar: T('Find parts by car', 'Cari suku cadang per mobil', '按车型找配件'),
  statCats: T('part categories', 'kategori suku cadang', '个配件类别'),
  statLines: T('part numbers', 'nomor part', '个零件号'),
  statBat: T('battery types', 'tipe aki', '个蓄电池型号'),
  groupsH: T('The range', 'Rangkaian produk', '产品系列'),
  groupsLead: T('Aspira is Astra Otoparts’ own brand of everyday replacement parts. Each group lists the vehicles, the original (OE) part number and the Aspira number.', 'Aspira adalah merek suku cadang pengganti milik Astra Otoparts. Setiap grup mencantumkan kendaraan, nomor part asli (OE) dan nomor Aspira.', 'Aspira 是 Astra Otoparts 旗下的日常替换配件品牌。每组列出适用车型、原厂（OE）零件号和 Aspira 编号。'),
  lines: T('{n} part numbers', '{n} nomor part', '{n} 个零件号'),
  batH: T('Aspira batteries', 'Aki Aspira', 'Aspira 蓄电池'),
  batLead: T('Three ranges in the common JIS sizes, from NS40 to N200, with the vehicles the price list names for each type.', 'Tiga rangkaian dalam ukuran JIS yang umum, dari NS40 sampai N200, dengan kendaraan yang disebut di daftar harga untuk tiap tipe.', '三个系列，覆盖 NS40 至 N200 常用 JIS 尺寸，并列出价目表中每个型号的适用车型。'),
  batGo: T('See the battery types', 'Lihat tipe aki', '查看蓄电池型号'),
  // group page
  jump: T('In this group', 'Di grup ini', '本组内容'),
  feat: T('From the Aspira poster', 'Dari poster Aspira', '来自 Aspira 海报'),
  poster: T('Aspira poster', 'Poster Aspira', 'Aspira 海报'),
  q: T('Vehicle, OE or Aspira number', 'Kendaraan, nomor OE atau Aspira', '车型、OE 或 Aspira 编号'),
  qPh: T('For example Avanza or 15601', 'Misalnya Avanza atau 15601', '例如 Avanza 或 15601'),
  make: T('Make', 'Merek', '品牌'),
  allMakes: T('All makes', 'Semua merek', '全部品牌'),
  count: T('{n} part numbers', '{n} nomor part', '{n} 个零件号'),
  empty: T('Nothing matches. Try a shorter word, or send us the OE number on WhatsApp.', 'Tidak ada yang cocok. Coba kata yang lebih pendek, atau kirim nomor OE lewat WhatsApp.', '没有匹配结果。请尝试更短的关键词，或通过 WhatsApp 发送 OE 编号。'),
  vehicle: T('Vehicle', 'Kendaraan', '车型'),
  desc: T('Description', 'Keterangan', '说明'),
  oe: T('OE number', 'Nomor OE', 'OE 编号'),
  sku: T('Aspira number', 'Nomor Aspira', 'Aspira 编号'),
  pNote: T('Vehicle names and numbers as printed in the Aspira price list. Check the OE number on the old part before ordering.', 'Nama kendaraan dan nomor sesuai daftar harga Aspira. Cek nomor OE di part lama sebelum memesan.', '车型与编号均按 Aspira 价目表。订货前请核对旧件上的 OE 编号。'),
  other: T('Other groups', 'Grup lainnya', '其他组别'),
  // battery page
  bH1: T('Aspira batteries', 'Aki Aspira', 'Aspira 蓄电池'),
  bLead: T('Premium (conventional), Hybrid and Maintenance Free in the common JIS sizes. Pick the type the car uses; the vehicles listed are the ones the price list names.', 'Premium (konvensional), Hybrid dan Maintenance Free dalam ukuran JIS yang umum. Pilih tipe yang dipakai mobil; kendaraan yang tercantum adalah yang disebut di daftar harga.', 'Premium（传统型）、Hybrid 和免维护三个系列，覆盖常用 JIS 尺寸。选择车辆使用的型号；所列车型均来自价目表。'),
  rangesH: T('Three ranges', 'Tiga rangkaian', '三个系列'),
  typesH: T('Types and vehicles', 'Tipe dan kendaraan', '型号与适用车型'),
  type: T('Type', 'Tipe', '型号'),
  ah: T('Ah', 'Ah', 'Ah'),
  in: T('Ranges', 'Rangkaian', '系列'),
  for: T('Vehicles in the price list', 'Kendaraan di daftar harga', '价目表中的车型'),
  convH: T('Premium and Hybrid', 'Premium dan Hybrid', 'Premium 与 Hybrid'),
  mfH: T('Maintenance Free', 'Maintenance Free', '免维护'),
  newCode: T('JIS code', 'Kode JIS', 'JIS 代码'),
  typesN: T('{n} types', '{n} tipe', '{n} 个型号'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

// The price list is in capitals. Write names in normal case, keeping codes (anything with a digit),
// short model codes and known acronyms in capitals.
const KEEP = new Set(['AC', 'ABS', 'AT', 'MT', 'CVT', 'EFI', 'DOHC', 'SOHC', 'VVT', 'VVTI', 'VGT', 'CRDI', 'GL', 'GX', 'DX', 'SX', 'LX', 'EX', 'RS', 'GT', 'XL', 'APV', 'SUV', 'MPV', 'OEM', 'OE', 'HD', 'PS', 'HP', 'LCGC', 'PU', 'BU', 'MF', 'DOT', 'NA', 'CR', 'FR', 'RR', 'RH', 'LH', '4WD', '2WD', 'AM', 'CRV', 'CR-V', 'HR-V', 'BR-V', 'WR-V', 'XL7', 'MPI', 'FWD', 'RWD', 'II', 'III', 'IV', 'NV']);
const SMALL = new Set(['ALL', 'NEW', 'DAN', 'LAMA', 'BARU', 'AND', 'THE', 'FOR', 'ATAU', 'TIPE', 'BAN', 'DEPAN', 'BELAKANG', 'KANAN', 'KIRI', 'ATAS', 'BAWAH']);
const readable = (x) => String(x || '').replace(/[A-Z][A-Z'-]*/g, (w) => {
  if (KEEP.has(w) || /\d/.test(w)) return w;
  if (w.length <= 2 && !SMALL.has(w)) return w;
  return w.charAt(0) + w.slice(1).toLowerCase();
});
const makesOf = (k) => (k ? k.split(/\s*&\s*/) : []);

module.exports = function parts(line, R) {
  const url = (p = '') => ctx.url(lineUrl(line, p));
  const TABS = [['', X.range], ['battery/', X.battery], [guide.PATH, X.know]];
  const ask = (path) => shopMsg(path, X.askLine, [`${L(X.part)}: `]);
  const catCount = (g) => R.parts.filter((p) => g.cats.includes(p.c)).length;

  function overview() {
    const path = lineUrl(line);
    const head = h`<header class="ph rt-ph lb-hero bt-hero">
  <div class="wrap lb-hero-in">
    <div>
      ${C.crumbs(crumbsFor(line).slice(0, -1).concat([{ label: L(line.name) }]))}
      <h1 class="rise">${L(X.h1)}</h1>
      <p class="lede rise rise-d1">${L(line.summary)}</p>
      <div class="actions rise rise-d2"><a class="btn btn-red" href="${ctx.url(finder.FIND_PATH)}">${C.icon('search')}<span>${L(X.byCar)}</span></a>${C.waBtn(L(X.ask), ask(path), 'line')}</div>
    </div>
    <div class="bt-hero-img">${C.img(`${R.IMG}/cover`, 'Aspira', { eager: true, sizes: '(max-width: 960px) 100vw, 50vw' })}</div>
  </div>
  <div class="wrap"><dl class="rt-stats rise rise-d2"><div><dt>${L(X.statCats)}</dt><dd>${Object.keys(R.CATS).length}</dd></div><div><dt>${L(X.statLines)}</dt><dd>${R.parts.length}</dd></div><div><dt>${L(X.statBat)}</dt><dd>${R.BAT.length}</dd></div></dl></div>
</header>`;
    const groups = h`<section class="sec rt" aria-labelledby="h-groups"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-groups">${L(X.groupsH)}</h2></div><div><p class="lede">${L(X.groupsLead)}</p></div></div>
  <ul class="ap-groups">${R.GROUPS.map((g, i) => h`<li class="rv" style="--j:${i % 4}"><a href="${url(`${g.slug}/`)}">
    <span class="ap-g-img">${C.img(g.img, '', { sizes: '(max-width: 760px) 100vw, 33vw' })}</span>
    <span class="ap-g-txt"><strong>${L(g.name)}</strong><small>${g.cats.map((c) => L(R.CATS[c].name)).join(' · ')}</small><span class="mono">${f(X.lines, { n: catCount(g) })}</span></span>
  </a></li>`)}</ul>
</div></section>`;
    const bat = h`<section class="sec rt rt-band" aria-labelledby="h-bat"><div class="wrap rt-two">
  <div><h2 id="h-bat">${L(X.batH)}</h2><p class="lede">${L(X.batLead)}</p>
    <ul class="ap-ranges">${Object.values(R.BAT_RANGES).map((r) => h`<li><strong>${r.name}</strong><span>${L(r.tag)}</span></li>`)}</ul>
    <p><a class="btn btn-primary" href="${url('battery/')}"><span>${L(X.batGo)}</span>${C.icon('arrow')}</a></p></div>
  <figure class="ap-bat-img">${C.img(`${R.IMG}/battery`, 'Aspira')}</figure>
</div></section>`;
    const body = h`<section class="sec sec-tight rt"><div class="wrap">${finder.launcher({ title: X.byCar })}</div></section>
${groups}${bat}
<section class="sec sec-tight rt"><div class="wrap"><p class="rt-note">${L(TX.notPromise)}</p></div></section>
${sourceList([R.SOURCE])}`;
    return linePage({ line, path, title: L(X.h1), description: L(line.summary), headHtml: head, tabsHtml: tabs(line, TABS, ''), body, ctaMsg: ask(path), scripts: ['retail.js'] });
  }

  function groupPage(g) {
    const path = lineUrl(line, `${g.slug}/`);
    const rows = R.parts.filter((p) => g.cats.includes(p.c));
    const makes = [...new Set(rows.flatMap((p) => makesOf(p.k)))].sort();
    const isTyre = (c) => c === 'tire' || c === 'tube';
    const cats = g.cats.filter((c) => rows.some((p) => p.c === c));
    const table = (c) => {
      const list = rows.filter((p) => p.c === c);
      const hasMake = list.some((p) => p.k); const hasOe = list.some((p) => p.o);
      const firstCol = isTyre(c) || !hasMake ? X.desc : X.vehicle;
      return h`<div class="rt-scroll"><table class="rt-table ap-table" data-tf-list><caption class="sr-only">${L(R.CATS[c].name)}</caption><thead><tr>${hasMake ? h`<th scope="col">${L(X.make)}</th>` : ''}<th scope="col">${L(firstCol)}</th>${hasOe ? h`<th scope="col">${L(X.oe)}</th>` : ''}<th scope="col">${L(X.sku)}</th></tr></thead>
<tbody>${list.map((p) => h`<tr data-make="${makesOf(p.k).join('|')}" data-text="${[p.k, p.m, p.o, p.s, p.g].join(' ').toLowerCase()}">${hasMake ? h`<td>${p.k || '—'}</td>` : ''}<th scope="row">${readable(p.m)}${p.g ? h`<small class="ap-sub">${readable(p.g)}</small>` : ''}</th>${hasOe ? h`<td class="mono">${p.o || '—'}</td>` : ''}<td class="mono">${p.s}</td></tr>`)}</tbody></table></div>`;
    };
    const posters = g.posters.map((x) => `${R.IMG}/sheet/${x}`);
    const body = h`<section class="sec sec-tight rt"><div class="wrap">
  <nav class="ap-jump" aria-label="${L(X.jump)}"><ul>${cats.map((c) => h`<li><a href="#c-${c}">${L(R.CATS[c].name)} <span class="mono">${rows.filter((p) => p.c === c).length}</span></a></li>`)}</ul></nav>
  <div class="ap-intro rt-two">
    <div>${cats.filter((c) => g.features[c]).filter((c, i, a) => a.findIndex((d) => g.features[d] === g.features[c]) === i).map((c) => h`<div class="ap-feat"><h2 class="bt-sub">${L(X.feat)}: ${cats.filter((d) => g.features[d] === g.features[c]).map((d) => L(R.CATS[d].name)).join(', ')}</h2><ul class="rt-list">${g.features[c].map((x) => h`<li>${L(x)}</li>`)}</ul></div>`)}
</div>
    <dl class="rt-defs ap-what">${cats.map((c) => h`<div><dt>${L(R.CATS[c].name)}</dt><dd>${L(R.CATS[c].what)}</dd></div>`)}</dl>
  </div>
  <div class="ap-posters"><p class="bt-sub">${L(X.poster)}</p>${sheets(posters, X.poster)}</div>
</div></section>
<section class="sec rt" aria-label="${L(g.name)}"><div class="wrap">
  <div class="rt-filter" data-tf data-count-t="${L(X.count)}">
    <div class="rt-field rt-field-q"><label for="tf-q">${L(X.q)}</label><input id="tf-q" type="search" placeholder="${L(X.qPh)}" autocomplete="off" data-tf-q></div>
    ${makes.length > 1 ? h`<div class="rt-field"><label for="tf-m">${L(X.make)}</label><select id="tf-m" data-tf-make><option value="">${L(X.allMakes)}</option>${makes.map((m) => h`<option value="${m}">${m}</option>`)}</select></div>` : ''}
    <p class="rt-count mono" data-tf-count aria-live="polite">${f(X.count, { n: rows.length })}</p>
  </div>
  ${cats.map((c) => h`<div class="ap-cat" id="c-${c}" data-tf-group><h2>${L(R.CATS[c].name)}</h2><p class="ap-cat-what">${L(R.CATS[c].what)}</p>${table(c)}</div>`)}
  <p class="rt-empty" data-tf-empty hidden>${L(X.empty)}</p>
  <p class="rt-note">${L(X.pNote)} ${L(TX.notPromise)}</p>
</div></section>
<section class="sec sec-tight rt"><div class="wrap"><h2 class="bt-others-h">${L(X.other)}</h2><ul class="ap-groups ap-groups-s">${R.GROUPS.filter((x) => x !== g).map((x) => h`<li><a href="${url(`${x.slug}/`)}"><span class="ap-g-img">${C.img(x.img, '', { sizes: '(max-width: 760px) 50vw, 25vw' })}</span><span class="ap-g-txt"><strong>${L(x.name)}</strong></span></a></li>`)}</ul></div></section>
${sourceList([R.SOURCE])}`;
    return linePage({
      line, path, title: `Aspira: ${L(g.name)}`, description: `${cats.map((c) => L(R.CATS[c].name)).join(', ')}. ${L(X.groupsLead)}`,
      headHtml: h`<header class="ph rt-ph ap-head"><div class="ph-bg">${C.img(g.img, '', { eager: true, sizes: '100vw' })}</div><div class="wrap">
  ${C.crumbs(crumbsFor(line, [{ label: L(g.name) }]))}
  <p class="bt-kick mono">Aspira · ${f(X.lines, { n: rows.length })}</p>
  <h1 class="rise">${L(g.name)}</h1>
  <p class="lede rise rise-d1">${cats.map((c) => L(R.CATS[c].name)).join(' · ')}</p>
  <div class="actions rise rise-d2">${C.waBtn(L(X.ask), shopMsg(path, X.askPart, [`${L(X.part)}: `]), 'wa')}</div>
</div></header>`,
      tabsHtml: tabs(line, TABS, ''), body, ctaMsg: shopMsg(path, X.askPart, [`${L(X.part)}: `]), scripts: ['retail.js'],
    });
  }

  function batteryPage() {
    const path = lineUrl(line, 'battery/');
    const { key } = require('../../../data/retail/batteries/types');
    const rangeCards = h`<ul class="ap-rcards">${Object.entries(R.BAT_RANGES).map(([k, r], i) => h`<li class="rv" style="--j:${i}"><p class="mono">${r.code}</p><h3>${r.name}</h3><p>${L(r.tag)}</p><p class="bt-nd-meta mono">${f(X.typesN, { n: R.BAT.filter((b) => b.ranges.includes(k)).length })}</p></li>`)}</ul>`;
    const body = h`<section class="sec rt" aria-labelledby="h-ranges"><div class="wrap">
  <h2 id="h-ranges">${L(X.rangesH)}</h2>
  ${rangeCards}
  <div class="rt-two ap-batfeat">
    <div><h3 class="bt-sub">${L(X.convH)}</h3><ul class="rt-list">${R.BAT_FEATURES.conventional.map((x) => h`<li>${L(x)}</li>`)}</ul>${sheets([`${R.IMG}/sheet/battery`], X.poster)}</div>
    <div><h3 class="bt-sub">${L(X.mfH)}</h3><ul class="rt-list">${R.BAT_FEATURES.mf.map((x) => h`<li>${L(x)}</li>`)}</ul>${sheets([`${R.IMG}/sheet/battery-mf`], X.poster)}</div>
  </div>
</div></section>
<section class="sec rt" aria-labelledby="h-types"><div class="wrap">
  <h2 id="h-types">${L(X.typesH)}</h2>
  <div class="rt-filter" data-tf data-count-t="${L(X.typesN)}">
    <div class="rt-field rt-field-q"><label for="tf-q">${L(X.vehicle)}</label><input id="tf-q" type="search" placeholder="${L({ en: 'For example Avanza or NS60', id: 'Misalnya Avanza atau NS60', zh: '例如 Avanza 或 NS60' })}" autocomplete="off" data-tf-q></div>
    <p class="rt-count mono" data-tf-count aria-live="polite">${f(X.typesN, { n: R.BAT.length })}</p>
  </div>
  <div data-tf-group><div class="rt-scroll"><table class="rt-table ap-table" data-tf-list><thead><tr><th scope="col">${L(X.type)}</th><th scope="col">${L(X.newCode)}</th><th scope="col" class="num">${L(X.ah)}</th>${Object.values(R.BAT_RANGES).map((r) => h`<th scope="col">${r.name.replace('Aspira ', '')}</th>`)}<th scope="col">${L(X.for)}</th></tr></thead>
  <tbody>${R.BAT.map((b) => h`<tr data-make="" data-text="${[b.type, key(b.type), b.apps, ...b.skus].join(' ').toLowerCase()}"><th scope="row" class="mono">${b.type}</th><td class="mono">${key(b.type) !== b.type ? key(b.type) : '—'}</td><td class="num">${b.ah}</td>${Object.keys(R.BAT_RANGES).map((k) => h`<td>${b.ranges.includes(k) ? h`<span class="ap-yes" title="11-${R.BAT_RANGES[k].code}-${b.type}">${C.icon('check')}<span class="sr-only">11-${R.BAT_RANGES[k].code}-${b.type}</span></span>` : '—'}</td>`)}<td>${b.apps || '—'}</td></tr>`)}</tbody></table></div></div>
  <p class="rt-empty" data-tf-empty hidden>${L(X.empty)}</p>
  <p class="rt-note">${L(TX.notPromise)}</p>
</div></section>
${sourceList([R.SOURCE])}`;
    return linePage({
      line, path, title: L(X.bH1), description: L(X.bLead),
      headHtml: h`<header class="ph rt-ph lb-hero bt-hero"><div class="wrap lb-hero-in"><div>
  ${C.crumbs(crumbsFor(line, [{ label: L(X.battery) }]))}
  <h1 class="rise">${L(X.bH1)}</h1>
  <p class="lede rise rise-d1">${L(X.bLead)}</p>
  <div class="actions rise rise-d2">${C.waBtn(L(X.ask), shopMsg(path, X.askBat, [`${L(X.type)}: `]), 'wa')}</div>
</div><div class="bt-hero-img">${C.img(`${R.IMG}/battery-mf`, 'Aspira Maintenance Free', { eager: true, sizes: '(max-width: 960px) 100vw, 50vw' })}</div></div></header>`,
      tabsHtml: tabs(line, TABS, 'battery/'), body, ctaMsg: shopMsg(path, X.askBat, [`${L(X.type)}: `]), scripts: ['retail.js'],
    });
  }

  return [overview(), ...R.GROUPS.map(groupPage), batteryPage()];
};
module.exports.readable = readable;
