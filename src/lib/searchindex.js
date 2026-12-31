// Search index for one language: [group, title, note, path, keywords, extra]. Loaded by the browser on first use.
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const M = require('./machines');
const LANGS = Object.keys(ctx.LANGS);
const every = (o) => (typeof o === 'object' ? LANGS.map((l) => o[l]).join(' ') : o);
// Keywords also hold the text without hyphens, dots or spaces inside codes: "15W-40" is found by "15w40".
const kw = (...a) => { const x = a.flat().filter(Boolean).join(' ').toLowerCase(); const c = x.split(/\s+/).filter((w) => /\d/.test(w) && /[-.]/.test(w) && !/^\d[\d./x]*-\d/.test(w)).map((w) => w.replace(/[-.]/g, '')); return [...new Set(`${x} ${c.join(' ')}`.split(/\s+/))].join(' '); };
module.exports = () => {
  const out = [];
  const add = (g, title, note, path, keys, extra) => out.push([g, String(title), String(note || ''), path, kw(title, note, keys), ...(extra ? [extra] : [])]);
  M.machines.forEach((m) => {
    add('m', L(m.name), m.models.slice(0, 3).map((x) => x.name).join(' · ') || L(m.lead), `machines/${m.slug}/`, [every(m.name), every(m.short), m.known.map((x) => `${x.name} ${x.key.replace(/-/g, '')}`).join(' ')]);
  });
  const sizes = M.allSizes(); const has = new Set(sizes.map((x) => x.size));
  sizes.forEach(({ size, products, machines }) => {
    const other = size.includes('R') ? size.replace('R', '-') : size.replace('-', 'R');
    const fits = [...new Set(machines.map((x) => L(x.m.name)))].slice(0, 3).join(', ');
    const path = require('./sizes').path(size) || (products.length ? `products/tires/?q=${encodeURIComponent(size)}` : `machines/${machines[0].m.slug}/?size=${machines[0].x.key}`);
    add('s', size, [products.length ? [...new Set(products.map((p) => C.fullName(p)))].slice(0, 3).join(', ') : s('mc.onRequest'), fits].filter(Boolean).join(' · '), path, ['ban tire tyre 轮胎'], has.has(other) ? other : null);
  });
  const points = {}; M.machines.forEach((m) => m.points.forEach((x) => { if (x.product) (points[x.product] = points[x.product] || new Set()).add(every(x.point)).add(every(x.grade)); }));
  const cats = require('../../data/categories.json');
  add('p', s('pw.name'), s('pw.lead'), 'products/lubricants/power-plant/', ['oli pembangkit listrik power plant oil PLTU PLTD PLTG PLTMG PLTA PLTMH turbin turbine genset generator 电厂']);
  { const N = require('../pages/choose'); N.NEEDS.forEach((n) => add('p', L(n.h1), L(n.lead), N.pathOf(n), [every(n.h1), every(n.title), every(n.noun)])); }
  M.PRODUCTS.forEach((p) => add('p', C.fullName(p), L(p.label), `products/${p.category}/${p.slug}/`, [every(p.label), every(cats.find((c) => c.slug === p.category).name), C.groupName(p), (p.sizes || []).join(' '), p.specs.map((x) => x.value).join(' '), [...(points[p.id] || [])].join(' ')]));
  require('../pages/hdbatteries').SIZES().forEach((z) => add('p', [z.old, z.id].filter(Boolean).join(' / '), s('mc.batterySize'), `products/batteries/${z.slug}/`, ['aki battery 蓄电池', z.old]));
  require('../../data/services.json').forEach((x) => { const g = require('./svcgroups').groupOf(x.slug); if (g) add('v', L(x.name), s('nav.services'), `services/${g.slug}/#${x.slug}`, [every(x.name)]); });
  require('./news').posts().forEach((x) => { const N = require('./news'); add('n', N.pick(x.title), `${s('nav.news')} · ${N.date(x.date)}`, `whats-new/${x.slug}/`, [every(x.title)]); });
  const R = require('../pages/retail'); if (R.hasFinder()) { const F = require('../pages/retail/finder'); F.data().cars.forEach((c) => add('c', `${c.k} ${c.m}`, s('nav.findCarShort'), `${F.FIND_PATH}?car=${encodeURIComponent(`${c.k}|${c.m}`)}`, ['mobil car 汽车'])); }
  return out;
};
