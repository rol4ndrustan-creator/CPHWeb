// Joins the CPH stock lists (hankook-stock.txt, laufenn-stock.txt) to the pattern notes (patterns.js).
// Throws at build time when a stock line names an unknown pattern code, so nothing drops off silently.
// Car fitment comes from the Dunlop fitment list by size (same factory size = same tyre size), so the
// "fits" list on a pattern page and the finder use one source of car data.
const fs = require('fs');
const path = require('path');
const { hankook, laufenn } = require('./patterns');

const sizeKey = (s) => {
  const m = String(s).toUpperCase().replace(/^LT/, '').match(/^(\d{2,3}(?:\/\d{2,3})?|\d{2}X\d{1,2}\.\d{2})\s*(?:Z?R|-)\s*(\d{2}(?:\.\d)?)(C?)/);
  return m ? `${m[1]}R${m[2]}` : null;
};
const slugify = (x) => x.toLowerCase().replace(/\+/g, '-plus').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split('\t').map((x) => x.trim()));

// Load index and speed symbol per size from laufenn.com/id (laufenn-sizes-site.txt: "group size | XL | speed").
const LF_GROUP = { 102: 'LH01', 103: 'LK01', 104: 'LH41', 105: 'LK41', 106: 'LA41', 107: 'LD01', 108: 'LC01', 109: 'LV01' };
const lfSite = new Map();
fs.readFileSync(path.join(__dirname, 'laufenn-sizes-site.txt'), 'utf8').split('\n').filter(Boolean).forEach((l) => {
  const [g, rest] = [l.slice(0, 3), l.slice(4)];
  const [size, xl, ss] = rest.split('|').map((x) => x.trim());
  lfSite.set(`${LF_GROUP[g]}|${sizeKey(size)}`, { xl: xl === 'XL', ss: ss && ss !== '-' ? ss : '' });
});

const USE = {
  car: { en: 'Car', id: 'Mobil', zh: '轿车' },
  suv: { en: 'SUV', id: 'SUV', zh: 'SUV' },
  '4x4': { en: '4x4 and off-road', id: '4x4 & off-road', zh: '四驱与越野' },
  van: { en: 'Van and light truck', id: 'Van & niaga', zh: '厢式车与轻卡' },
};

function build(brand, list, file) {
  const byCode = new Map();
  list.forEach((p) => p.codes.forEach((c) => byCode.set(c, p)));
  const rows = read(file);
  const out = list.map((p) => ({ ...p, brand, slug: slugify(`${brand} ${p.name}`), sizes: [] }));
  rows.forEach(([size, code]) => {
    const p = byCode.get(code);
    if (!p) throw new Error(`${file}: unknown pattern code ${code} (${size})`);
    const e = out.find((x) => x.name === p.name);
    const key = sizeKey(size);
    if (!key) throw new Error(`${file}: cannot read size ${size}`);
    if (e.sizes.find((z) => z.size === size && z.code === code)) return;
    const site = brand === 'Laufenn' ? lfSite.get(`${code}|${key}`) : null;
    e.sizes.push({ size, key, code, rim: Number(key.match(/R(\d+)/)[1]), xl: site ? site.xl : false, ss: site ? site.ss : '' });
  });
  out.forEach((p) => p.sizes.sort((a, b) => a.rim - b.rim || a.size.localeCompare(b.size)));
  return out.filter((p) => p.sizes.length);
}

const patterns = [...build('Hankook', hankook, 'hankook-stock.txt'), ...build('Laufenn', laufenn, 'laufenn-stock.txt')];
const SRC = { 'hk-id': 'src-hankook-id-web', 'hk-us': 'src-hankook-us-catalog-2025', 'lf-id': 'src-laufenn-id-web' };
patterns.forEach((p) => {
  p.sourceId = p.src ? SRC[p.src] : null;
  // Hankook photos: hk-<first code>.webp from hankooktire.com (manufacturer pages only; see README).
  const IMG = path.join(__dirname, '../../../src/assets/img/retail/hankook-laufenn/');
  if (!p.img && p.brand === 'Hankook' && fs.existsSync(`${IMG}hk-${p.codes[0].toLowerCase()}.webp`)) p.img = `hk-${p.codes[0].toLowerCase()}`;
  p.cut = p.img && fs.existsSync(`${IMG}${p.img}-cut.webp`) ? `retail/hankook-laufenn/${p.img}-cut` : null;
  p.img = p.img ? `retail/hankook-laufenn/${p.img}` : null;
  p.rims = [...new Set(p.sizes.map((z) => z.rim))].sort((a, b) => a - b);
});

// Cars per size, from the Dunlop fitment list (dunlop.co.id).
let fitCache = null;
const fitsBySize = () => {
  if (fitCache) return fitCache;
  fitCache = new Map();
  require('../dunlop-falken').vehicles.forEach((v) => v.fits.forEach((f) => {
    if (!fitCache.has(f.size)) fitCache.set(f.size, []);
    const list = fitCache.get(f.size);
    const name = `${v.brand} ${v.model}`;
    if (!list.includes(name)) list.push(name);
  }));
  return fitCache;
};
const carsFor = (p) => {
  const all = new Set();
  p.sizes.forEach((z) => (fitsBySize().get(z.key) || []).forEach((c) => all.add(c)));
  return [...all].sort();
};

module.exports = { patterns, USE, sizeKey, carsFor, fitsBySize, bySlug: (s) => patterns.find((p) => p.slug === s) };
