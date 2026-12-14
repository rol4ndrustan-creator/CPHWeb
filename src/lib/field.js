// Field reports: anonymised CPH tire inspection reports and Engineering Service Notices from CPH lube engineers, with photos from the reports.
const { h } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const R = require('../../data/content/field.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const ALT = {
  'dual-sidewall-cut': { en: 'Cut in the sidewall of a dual truck tire', id: 'Luka sobek di sidewall ban dual truk', zh: '卡车双胎胎侧的割伤' },
  'dual-valve': { en: 'Inner dual valve behind a small rim vent hole', id: 'Valve ban dual dalam di balik lubang ventilasi rim yang kecil', zh: '位于轮辋小通风孔后方的内侧双胎气门嘴' },
  'dual-pressure': { en: 'Checking tire pressure with a gauge', id: 'Mengecek tekanan angin ban dengan pressure gauge', zh: '用胎压表检查胎压' },
  'tyre-haul-road': { en: 'Loaded dump truck on a dusty mining haul road', id: 'Dump truck bermuatan di jalan hauling tambang yang berdebu', zh: '满载自卸车行驶在扬尘的矿区运输道路上' },
  'tyre-tread-depth': { en: 'Measuring remaining tread depth with a digital gauge', id: 'Mengukur sisa kedalaman tapak dengan tread depth gauge digital', zh: '用数显花纹深度尺测量剩余花纹深度' },
  'tyre-chipping': { en: 'Chipping on a truck tire tread from sharp rock', id: 'Chipping pada tapak ban truk akibat batu tajam', zh: '尖锐碎石造成的卡车胎面崩块' },
  'hydro-sampling': { en: 'CPH and ExxonMobil engineers taking an oil sample at a hydro turbine', id: 'Engineer CPH dan ExxonMobil mengambil sampel oli di turbin mini hydro', zh: 'CPH 与埃克森美孚工程师在水轮机处采集油样' },
  'hydro-temp-gun': { en: 'Temperature gun reading on a generator housing', id: 'Pengukuran temperatur housing generator dengan temp gun', zh: '用测温枪测量发电机壳体温度' },
  'hydro-oil-sample': { en: 'Labelled turbine oil sample bottle', id: 'Botol sampel oli turbin berlabel', zh: '贴有标签的水轮机油样瓶' },
  'bearing-old-grease': { en: 'Black, degraded grease on a dump truck wheel hub', id: 'Grease hitam dan rusak di hub roda dump truck', zh: '自卸车轮毂上发黑变质的润滑脂' },
  'bearing-repack-xhp222': { en: 'Repacking a wheel bearing with Mobilgrease XHP 222', id: 'Mengisi ulang bearing roda dengan Mobilgrease XHP 222', zh: '用美孚力富 XHP 222 重新填充轮毂轴承' },
  'bearing-refit': { en: 'Greased bearing refitted on the hub', id: 'Bearing yang sudah di-grease dipasang kembali ke hub', zh: '加脂后的轴承重新装回轮毂' },
  'crusher-cone': { en: 'Cone crusher lubrication system on site', id: 'Sistem pelumasan cone crusher di lokasi', zh: '现场圆锥破碎机润滑系统' },
  'crusher-drum-dust': { en: 'Oil drum stored outdoors with dust and stones on the lid', id: 'Drum oli disimpan di luar dengan debu dan batu di atas tutupnya', zh: '露天存放、桶盖积满灰尘碎石的油桶' },
  'crusher-dry-grease': { en: 'Dried-out grease removed from the crusher', id: 'Grease yang mengering dari unit crusher', zh: '从破碎机上清出的干涸润滑脂' },
  'excavator-dry-pin': { en: 'Dry, dusty excavator attachment pin', id: 'Pin attachment ekskavator yang kering dan berdebu', zh: '干涩积尘的挖掘机工作装置销轴' },
  'excavator-bushing': { en: 'Excavator bushing with too little grease', id: 'Bushing ekskavator yang kekurangan grease', zh: '润滑脂不足的挖掘机衬套' },
  'mla-report-trend': { en: 'Mobil Lubricant Analysis report: sample data and viscosity, wear and contaminant trends', id: 'Laporan Mobil Lubricant Analysis: data sampel serta tren viskositas, keausan dan kontaminan', zh: 'Mobil 油液分析报告：样品数据及黏度、磨损、污染物趋势' },
};
const MONTHS = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'] };
const date = (d) => { const [y, m] = d.split('-').map(Number); return ctx.lang === 'zh' ? `${y}年${m}月` : `${MONTHS[ctx.lang][m - 1]} ${y}`; };

const card = (r, i) => {
  const prods = r.products.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean);
  return h`<article class="fr-card rv rv-d${(i % 2) + 1}" id="field-${r.slug}">
  <div class="fr-ph n${r.photos.length}">${r.photos.map((p) => h`<figure>${C.img('field/' + p, L(ALT[p]), { sizes: '(max-width: 900px) 100vw, 40vw' })}</figure>`)}</div>
  <div class="fr-b">
    <p class="fr-meta"><span class="fr-kind">${L(r.kind)}</span><span>${date(r.date)}</span></p>
    <h3>${L(r.title)}</h3>
    <p class="fr-where">${C.icon('pin')}${L(r.where)}</p>
    <ul class="fr-facts">${r.facts.map((f) => h`<li>${C.icon('check')}<span>${L(f)}</span></li>`)}</ul>
    <dl class="fr-dl"><div><dt>${s('fr.finding')}</dt><dd>${L(r.finding)}</dd></div><div><dt>${s('fr.action')}</dt><dd>${L(r.action)}</dd></div></dl>
    ${prods.length ? h`<p class="fr-prod">${prods.map((p) => h`<a class="link" href="${ctx.url(`products/${p.category}/${p.slug}/`)}">${C.fullName(p)}${C.icon('arrow')}</a>`)}</p>` : ''}
  </div>
</article>`;
};

const fieldReports = ({ only = null } = {}) => {
  const list = only ? R.filter((r) => only.includes(r.slug)) : R;
  return h`<div class="fr-grid">${list.map(card)}</div>
<p class="small muted fr-note">${s('fr.note')}</p>`;
};
module.exports = { fieldReports, REPORTS: R };
