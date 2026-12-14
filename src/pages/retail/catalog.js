// One map of what CPH sells to shops, by category, used by the menu, the shop hub and Resources:
// Ban (tyres), Oli (oil), Aki (batteries), Suku cadang (parts). Each category lists the live brand
// lines that belong to it (data/retail/lines.json), plus the general guides kept in one place.
const { s } = require('../../lib/i18n');
const { live, hasFinder, batteryLines } = require('./index');

const T = (en, id, zh) => ({ en, id, zh });
const CATS = [
  { key: 'tyres', label: 'nav.catTyres', icon: 'truck', kinds: ['tires', 'tyrecat'] },
  { key: 'oil', label: 'nav.catOil', icon: 'drop', kinds: ['lubricants'] },
  { key: 'battery', label: 'nav.catBattery', icon: 'battery', kinds: ['batteries'], extra: [['aspira', 'battery/', T('Aspira batteries', 'Aki Aspira', 'Aspira 蓄电池'), 'retail/aspira/battery']] },
  { key: 'parts', label: 'nav.catParts', icon: 'wrench', kinds: ['parts'] },
];

// General knowledge pages, shown together as "Product guides" (Resources and the shop hub).
const GUIDES = () => {
  const has = (slug) => live().some((l) => l.slug === slug);
  return [
    has('dunlop-falken') && ['about/retail/dunlop-falken/reading-a-tyre/', T('Reading a tyre', 'Cara membaca ban', '读懂轮胎'), T('Size, load, speed and date on the sidewall', 'Ukuran, beban, kecepatan dan tanggal di dinding ban', '胎侧上的规格、载重、速度与日期'), 'truck'],
    has('dunlop-falken') && ['about/retail/dunlop-falken/technology/', T('Tyre technology', 'Teknologi ban', '轮胎技术'), T('What is inside a tyre and why it matters', 'Isi di dalam ban dan pengaruhnya', '轮胎内部结构及其作用'), 'shield'],
    has('mobil-1') && ['about/retail/mobil-1/know-your-oil/', T('Know your oil', 'Kenali oli', '认识机油'), T('Viscosity, API and ACEA in plain words', 'Viskositas, API dan ACEA dengan bahasa sederhana', '用通俗语言解释粘度、API 与 ACEA'), 'drop'],
    batteryLines().length && ['about/retail/battery-guide/', T('Know your battery', 'Kenali aki', '认识蓄电池'), T('Type codes, sizes, charging and care', 'Kode tipe, ukuran, pengisian dan perawatan', '型号代码、尺寸、充电与保养'), 'battery'],
  ].filter(Boolean);
};

// Categories with their live lines: [{ ...cat, name, lines: [{href, name, sub}] }].
const byCategory = () => CATS.map((c) => ({
  ...c,
  name: s(c.label),
  lines: [
    ...live().filter((l) => c.kinds.includes(l.kind)).map((l) => ({ href: `about/retail/${l.slug}/`, line: l })),
    ...(c.extra || []).filter(([slug]) => live().some((l) => l.slug === slug)).map(([slug, p, label, photo]) => ({ href: `about/retail/${slug}/${p}`, label, photo })),
  ],
})).filter((c) => c.lines.length);

module.exports = { CATS, GUIDES, byCategory, hasFinder, FIND_PATH: 'about/retail/find-by-car/' };
