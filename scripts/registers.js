// Writes PRODUCT_SOURCE_REGISTER.csv and ASSET_REGISTER.csv from the data files.
//   node scripts/registers.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const D = (f) => require(path.join(ROOT, 'data', f));
const products = D('products.json');
const sources = D('sources.json');
const brands = D('brands.json');
const clients = D('clients.json');
const branches = D('branches.json');

const csv = (rows) => rows.map((r) => r.map((v) => {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}).join(',')).join('\n') + '\n';
const src = (id) => { const s = sources.find((x) => x.id === id); return s ? s.title : id; };

// ---- Products ----
const P = [['product_id', 'publish', 'category', 'brand', 'model', 'catalogue_source', 'catalogue_pages', 'specs (key=value [source])', 'sizes', 'data_sheet', 'data_sheet_public_url', 'image', 'image_source', 'withheld_claims', 'industries']];
for (const p of products) {
  const tds = p.tds && sources.find((s) => s.id === p.tds);
  P.push([
    p.id, p.publish, p.category, (brands.find((b) => b.slug === p.brand) || {}).name || p.brand, p.model,
    src(p.source.id), p.source.page,
    p.specs.map((s) => `${s.key}=${s.value} [${s.source}]`).join('; '),
    (p.sizes || []).join('; '),
    tds ? tds.title : '', tds && tds.public ? tds.url || '' : '',
    p.image ? `src/assets/img/${p.image.src}` : '', p.image ? src(p.image.source) : '',
    p.withheld ? 'yes: claims held back until the current document is checked' : 'no',
    p.industries.join('; '),
  ]);
}
fs.writeFileSync(path.join(ROOT, 'PRODUCT_SOURCE_REGISTER.csv'), csv(P));

// ---- Assets ----
const used = (rel) => {
  const p = products.find((x) => x.image && x.image.src === rel);
  if (p) return `Product image: ${p.id}`;
  const c = clients.groups.flatMap((g) => g.items).find((x) => x.logo === rel.replace(/\.webp$/, '') || x.logo === rel);
  if (c) return `Customer logo: ${c.name}`;
  const b = brands.find((x) => x.logo && (x.logo === rel.replace(/\.webp$/, '') || x.logo === rel));
  if (b) return `Brand logo: ${b.name}`;
  const br = branches.find((x) => x.photos.some((ph) => ph.src === rel || ph.src === rel.replace('-800.webp', '.webp')));
  if (br) return `Facility photo: ${br.city}`;
  return '';
};
const PHOTOS = require(path.join(ROOT, 'data/photos.json'));
const A = [['file', 'type', 'source', 'used_for', 'permission_status', 'notes']];
const walk = (dir) => fs.readdirSync(dir).flatMap((f) => { const p = path.join(dir, f); return fs.statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk(path.join(ROOT, 'src/assets/img')).sort()) {
  const rel = path.relative(path.join(ROOT, 'src/assets/img'), f).split(path.sep).join('/');
  if (rel.endsWith('.jpg') && !rel.endsWith('share.jpg')) continue; // originals kept for re-export; not published
  let type; let source; let perm; let notes = '';
  if (rel.startsWith('products/')) { type = 'product cut-out'; source = 'CPH product catalogue (PDF), embedded image'; perm = 'CPH material; manufacturer imagery as supplied in the catalogue'; notes = 'Source resolution 300-400 px; request high-resolution files from principals'; }
  else if (rel.startsWith('clients/')) { type = 'customer logo'; source = 'COMPANY PROFILE CPH 2025 v3, customer slides'; perm = 'NOT CONFIRMED: owner to confirm each customer agrees to logo use'; }
  else if (rel.startsWith('brands/')) { type = 'brand logo'; source = 'CPH company profile / product catalogue'; perm = 'Trademark of each brand owner; shown to identify supplied products'; }
  else if (rel.startsWith('stock/')) {
    const key = rel.replace(/^stock\//, '').replace(/(-800)?\.webp$/, ''); const ph = PHOTOS[key] || {};
    type = rel.includes('-800.') ? 'stock photo (800 px variant)' : 'stock photo'; source = `Wikimedia Commons: ${ph.title || '?'} (${ph.page || ''})`;
    perm = `${ph.license || 'UNKNOWN'} by ${ph.author || '?'}; credited on the page and in Resources > Photo credits`; notes = 'Resized for web';
  }
  else if (rel.startsWith('cph-')) { type = 'CPH brand / photo'; source = 'Owner-supplied'; perm = 'CPH owned'; }
  else if (rel === 'share.jpg') { type = 'social share image'; source = 'Built from owner photo'; perm = 'CPH owned'; }
  else if (rel === 'network-map.webp') { type = 'legacy map image'; source = 'Earlier site'; perm = 'CPH owned'; notes = 'Not used by V3 (map is generated SVG)'; }
  else { type = rel.includes('-800.') ? 'facility photo (800 px variant)' : 'facility photo'; source = 'Owner-supplied site photos'; perm = 'CPH owned'; }
  A.push([`src/assets/img/${rel}`, type, source, used(rel), perm, notes]);
}
for (const f of walk(path.join(ROOT, 'src/assets/fonts')).sort()) A.push([path.relative(ROOT, f), 'font', /jakarta/.test(f) ? 'Plus Jakarta Sans (Fontsource), latin' : 'Inter (Fontsource), latin', 'Typography', 'SIL Open Font License 1.1', '']);
A.push(['(generated) network map SVG', 'map', 'Natural Earth coastlines via world-atlas (npm)', 'About / network and home', 'Public domain (Natural Earth)', 'Built at build time in src/lib/geo.js']);
A.push(['src/assets/vendor/gsap.min.js, ScrollTrigger.min.js', 'script', 'GSAP 3 (npm)', 'Scroll motion', 'GSAP standard "no charge" licence', '']);
A.push(['src/assets/vendor/lenis.min.js', 'script', 'Lenis 1 (npm)', 'Smooth scrolling on desktop pointers', 'MIT', '']);
fs.writeFileSync(path.join(ROOT, 'ASSET_REGISTER.csv'), csv(A));
console.log(`PRODUCT_SOURCE_REGISTER.csv: ${P.length - 1} products; ASSET_REGISTER.csv: ${A.length - 1} assets`);
