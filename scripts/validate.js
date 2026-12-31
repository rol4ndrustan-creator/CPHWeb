// Validates every data file against its schema and checks the links between files.
// Run: node scripts/validate.js   (build.js runs it first and stops on any error)
const fs = require('fs'); const path = require('path');
const Ajv = require('ajv');
const D = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', f), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false });
ajv.addFormat('date', /^\d{4}-\d{2}-\d{2}$/);
const errors = [];
const check = (schemaFile, items, label) => {
  const v = ajv.compile(D('schema/' + schemaFile));
  items.forEach((it, i) => { if (!v(it)) errors.push(`${label}[${it.id || i}]: ${ajv.errorsText(v.errors)}`); });
};
const products = D('products.json'); const models = D('equipment/models.json'); const sources = D('sources.json');
const compat = D('compatibility.json'); const mfr = D('equipment/manufacturers.json');
check('product.schema.json', products, 'products');
check('equipment.schema.json', models, 'equipment');
check('source.schema.json', sources, 'sources');
check('mapping.schema.json', compat.mappings, 'compatibility');
const ids = new Set(products.map((p) => p.id)); const srcIds = new Set(sources.map((s) => s.id));
const eqIds = new Set(models.map((m) => m.id)); const mIds = new Set(mfr.map((m) => m.id));
if (ids.size !== products.length) errors.push('products: duplicate id');
products.forEach((p) => {
  p.specs.forEach((s) => { if (!srcIds.has(s.source)) errors.push(`products[${p.id}] spec ${s.key}: unknown source ${s.source}`); });
  if (p.tds && !srcIds.has(p.tds)) errors.push(`products[${p.id}] tds: unknown source ${p.tds}`);
  ['applications', 'features'].forEach((f) => { const n = p[f].en.length; if (p[f].id.length !== n || p[f].zh.length !== n) errors.push(`products[${p.id}] ${f}: languages out of step`); });
});
models.forEach((m) => {
  if (!mIds.has(m.manufacturer)) errors.push(`equipment[${m.id}]: unknown manufacturer ${m.manufacturer}`);
  Object.entries(m.requirements).forEach(([k, r]) => r.sources.forEach((s) => { if (!srcIds.has(s)) errors.push(`equipment[${m.id}].${k}: unknown source ${s}`); }));
});
compat.mappings.forEach((x, i) => {
  if (!eqIds.has(x.equipment)) errors.push(`compatibility[${i}]: unknown equipment ${x.equipment}`);
  if (x.product && !ids.has(x.product)) errors.push(`compatibility[${i}]: unknown product ${x.product}`);
  if (!compat.reasons[x.reason]) errors.push(`compatibility[${i}]: unknown reason ${x.reason}`);
  if (x.status === 'verified') { const m = models.find((e) => e.id === x.equipment); if (!m || m.requirements[x.requirement]?.status !== 'verified-oem') errors.push(`compatibility[${i}]: "verified" needs an OEM-verified requirement`); }
});
// every {en,id,zh} object in content files is complete
const walk = (o, where) => {
  if (Array.isArray(o)) return o.forEach((x, i) => walk(x, `${where}[${i}]`));
  if (o && typeof o === 'object') {
    const k = Object.keys(o);
    if (k.includes('en') && (k.includes('id') || k.includes('zh')) && !Array.isArray(o.en) && typeof o.en === 'string') {
      ['en', 'id', 'zh'].forEach((l) => { if (!o[l]) errors.push(`${where}: missing ${l}`); });
      return;
    }
    k.forEach((x) => walk(o[x], `${where}.${x}`));
  }
};
['i18n/ui.json', 'content/pages.json', 'content/articles.json', 'industries.json', 'services.json', 'categories.json', 'branches.json', 'company.json', 'machines.json', 'i18n/site.json'].forEach((f) => walk(D(f), f));
// Machines: products are live, sizes are readable, label positions sit on the photo.
const MC = D('machines.json'); const liveIds = new Set(products.filter((p) => p.publish === 'live').map((p) => p.id));
if (new Set(MC.machines.map((m) => m.slug)).size !== MC.machines.length) errors.push('machines.json: duplicate slug');
MC.machines.forEach((m) => {
  if (new Set(m.models.map((x) => x.key)).size !== m.models.length) errors.push(`machines[${m.id}]: duplicate model key`);
  m.models.forEach((x) => [...x.sizes, ...(x.alt || [])].forEach((z) => { if (!/^\d[\d./X]*(R|-)\d+(\.\d)?$/.test(z)) errors.push(`machines[${m.id}] ${x.key}: unreadable size ${z}`); }));
  m.models.forEach((x) => { if (!['maker', 'dealer', 'usual'].includes(x.confidence)) errors.push(`machines[${m.id}] ${x.key}: confidence missing`); if (x.photo && !MC.labels[x.photo]) errors.push(`machines[${m.id}] ${x.key}: no labels for photo ${x.photo}`); });
  m.points.forEach((p) => { if (p.product ? !liveIds.has(p.product) : !p.href) errors.push(`machines[${m.id}] ${p.point.en}: product ${p.product} is not live`); });
});
Object.entries(MC.labels).forEach(([k, v]) => Object.values(v).forEach(([x, y]) => { if (!(x >= 0 && x <= 100 && y >= 0 && y <= 100)) errors.push(`machines labels ${k}: off the photo`); }));
// Size pages need at least one live product each.
const SM = require('../src/lib/machines');
require('../src/lib/sizes').LIST.forEach((z) => { if (!SM.tiresFor([z])[0].products.length) errors.push(`sizes: ${z} has a page but no live product`); });
// Retail (toko) brand lines: registry, brands, generator, and each live line's own data checks.
const lines = D('retail/lines.json'); const brandSlugs = new Set(D('brands.json').map((b) => b.slug));
if (new Set(lines.map((l) => l.slug)).size !== lines.length) errors.push('retail/lines.json: duplicate slug');
lines.forEach((l) => {
  if (!['live', 'planned'].includes(l.publish)) errors.push(`retail[${l.slug}]: publish must be live or planned`);
  l.brands.forEach((b) => { if (!brandSlugs.has(b)) errors.push(`retail[${l.slug}]: unknown brand ${b}`); });
  if (l.publish !== 'live') return;
  if (!fs.existsSync(path.join(__dirname, '..', 'src/pages/retail', `${l.kind}.js`))) errors.push(`retail[${l.slug}]: no generator src/pages/retail/${l.kind}.js`);
  try {
    const R = require(path.join(__dirname, '..', 'data/retail', l.slug));
    (R.patterns || []).forEach((p) => { if (p.source && !srcIds.has(p.source.id)) errors.push(`retail[${l.slug}] ${p.slug}: unknown source ${p.source.id}`); });
  } catch (e) { errors.push(`retail[${l.slug}]: ${e.message}`); }
});
walk(lines, 'retail/lines.json');
if (errors.length) { console.error(`Data validation failed (${errors.length}):\n` + errors.join('\n')); process.exit(1); }
console.log(`Data OK: ${products.length} products, ${lines.filter((l) => l.publish === 'live').length} retail lines, ${models.length} equipment models, ${compat.mappings.length} mappings, ${sources.length} sources`);
