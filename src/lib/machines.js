// Machines CPH supplies (data/machines.json) joined to live products.
// Tires match a factory size exactly; radial (29.5R25) and bias (29.5-25) are different sizes.
const DATA = require('../../data/machines.json');
const PRODUCTS = require('../../data/products.json').filter((p) => p.publish === 'live');
const TIRES = PRODUCTS.filter((p) => p.category === 'tires');

// "LT265/75R16 112/109Q" and "185R14C 8PR" reduce to the size alone.
const sizeOf = (s) => { const m = String(s).toUpperCase().match(/^(?:LT|P)?(\d[\d./X]*(?:R|-)\d+(?:\.\d)?)/); return m ? m[1] : null; };
const sizesOf = (p) => new Set((p.sizes || []).map(sizeOf).filter(Boolean));
const tiresFor = (sizes) => sizes.map((size) => ({ size, products: TIRES.filter((p) => sizesOf(p).has(size)) }));
const product = (id) => PRODUCTS.find((p) => p.id === id);
const machines = DATA.machines;
const bySlug = (slug) => machines.find((m) => m.slug === slug);
// Picture of a machine: the chosen model's own photo, else the reference picture (m.pic), else another model's photo.
const picOf = (m, model) => (model && model.photo ? model : m.pic || m.models.find((x) => x.photo) || null);
const labelsOf = (photo) => (photo && DATA.labels[photo]) || {};
// Short model name for the message reference: "Komatsu WA500" -> "WA500".
const ref = (m, model, lang) => `Ref: M-${m.id} / ${model ? model.name.replace(/^(Komatsu|Caterpillar|Volvo|SANY|XCMG|Mercedes-Benz|Mitsubishi Fuso|Mitsubishi|Fuso|Isuzu|Hamm|Bomag|Dynapac|Tadano|Zoomlion|Epiroc|Sandvik|Scania|Toyota|Suzuki|Daihatsu|Sinotruk|UD|Hino)\s/, '') : '-'} / ${model && model.sizes[0] ? model.sizes[0] : '-'} / ${lang.toUpperCase()}`;
// Every tire size known to the site, with the products and the machines that take it.
const allSizes = () => {
  const map = new Map(); const at = (k) => map.get(k) || map.set(k, { size: k, products: [], machines: [] }).get(k);
  TIRES.forEach((p) => sizesOf(p).forEach((k) => at(k).products.push(p)));
  machines.forEach((m) => m.models.forEach((x) => [...x.sizes, ...(x.alt || [])].forEach((k) => at(k).machines.push({ m, x }))));
  return [...map.values()];
};
module.exports = { DATA, PRODUCTS, machines, groups: DATA.groups, systems: DATA.systems, bySlug, product, tiresFor, sizeOf, sizesOf, picOf, labelsOf, ref, allSizes };
