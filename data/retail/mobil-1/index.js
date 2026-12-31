// Mobil line for shops: products (products.js), Mobil's per-car recommendation table (cars.js)
// and the slide pictures. Throws at build time if the car table names a product that does not exist.
const { FAMILIES, products, TRANSMISSIONS } = require('./products');
const { cars, TYRE_ALIAS, REGIONS } = require('./cars');

const SOURCE = 'src-mobil-4w-2026';
const IMG = 'retail/mobil-1';
const slide = (n) => `${IMG}/slide/s${String(n).padStart(2, '0')}`;

const list = products.map((p) => {
  const fam = FAMILIES[p.family];
  const name = p.name || `${fam.name}${p.variant ? ` ${p.variant}` : ''} ${p.visc}`;
  return { ...p, fam, name, short: name.replace(/^Mobil /, ''), img: `${IMG}/bottle/${p.img || fam.img}`, slide: slide(p.source.page), source: { id: SOURCE, page: p.source.page } };
});
const bySlug = (s) => list.find((p) => p.slug === s);

cars.forEach((c) => [...c.first, ...c.second].forEach((s) => { if (!bySlug(s)) throw new Error(`mobil-1/cars.js: ${c.make} ${c.model} names unknown product ${s}`); }));
TRANSMISSIONS.forEach((t) => { if (!bySlug(t.product)) throw new Error(`mobil-1: transmission ${t.key} names unknown product ${t.product}`); });

// Cars that list a product, for the product page.
const carsFor = (slug) => cars.filter((c) => c.first.includes(slug) || c.second.includes(slug)).map((c) => ({ ...c, rank: c.first.includes(slug) ? 1 : 2 }));

module.exports = {
  SOURCE_IDS: { deck: SOURCE }, SOURCE, FAMILIES, products: list, bySlug, cars, carsFor, TYRE_ALIAS, REGIONS,
  TRANSMISSIONS: TRANSMISSIONS.map((t) => ({ ...t, img: `${IMG}/photo/${t.img}`, slide: slide(t.source) })),
  slide, IMG,
  HERO: `${IMG}/bottle/lineup-mobil-1`, SUPER: `${IMG}/bottle/lineup-super`,
  COMPARE: [{ key: 'piston', a: `${IMG}/photo/piston-a`, b: `${IMG}/photo/piston-b`, page: 9 }, { key: 'pan', a: `${IMG}/photo/pan-a`, b: `${IMG}/photo/pan-b`, page: 10 }],
};
