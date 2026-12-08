// Joins the CPH stock list (stock.txt) to the pattern notes (patterns.js) and the
// dunlop.co.id data (official.json). Throws at build time if a stock line matches no pattern,
// so a new stock item cannot silently drop off the pages.
const fs = require('fs');
const path = require('path');
const patterns = require('./patterns');
const technology = require('./technology');
const official = require('./official.json');

// Patterns Dunlop lists on its OEM partner page (dunlop.co.id/en/oem-partner, December 2026):
// supplied as original equipment to vehicle makers in Indonesia.
const OEM = ['sp sport maxx 050', 'sp sport maxx 060', 'enasave ec300+', 'enasave ec350+', 'enasave ec330', 'enasave ec300', 'sp sport d80v4', 'sp 31', 'sp sport 300', 'grandtrek st30', 'grandtrek st20', 'grandtrek at25', 'sp lt 5', 'sportmax q5a', 'scootsmart', 'tt900', 'd115', 'd102'];

const SEGMENTS = [
  { key: 'car', name: 'Passenger car', short: 'Car' },
  { key: 'suv', name: 'SUV and 4WD', short: 'SUV' },
  { key: 'commercial', name: 'Van, pickup and light truck', short: 'Commercial' },
  { key: 'truck', name: 'Truck and bus', short: 'Truck' },
  { key: 'moto', name: 'Motorcycle', short: 'Motorcycle' },
];

// Size key used to match a stock size to a size in the official table: "215/45ZR17 91Y XL" -> "215/45R17".
const sizeKey = (s) => {
  const m = String(s).toUpperCase().replace(/^LT/, '').match(/^(\d{2,3}(?:\/\d{2,3})?|\d{2}X\d{1,2}\.\d{2})\s*(?:Z?R|-)\s*(\d{2}(?:\.\d)?)(C?)/);
  return m ? `${m[1]}R${m[2]}` : null;
};

function parseLine(line) {
  let t = line.trim();
  const moto = t.startsWith('MTR ');
  if (moto) t = t.slice(4);
  const set = /\(SET\)\s*$/.test(t);
  t = t.replace(/\s*\(SET\)\s*$/, '').replace(/^L\//, '');
  const brandM = t.match(/\s(DUNLOP|FALKEN)\s/);
  if (!brandM) throw new Error(`No brand in stock line: ${line}`);
  const brand = brandM[1] === 'FALKEN' ? 'Falken' : 'Dunlop';
  let left = t.slice(0, brandM.index).trim();
  const rest = t.slice(brandM.index + brandM[0].length).trim().toUpperCase();
  let tube = null; let ply = null; let compound = null;
  left = left.replace(/\s(TT|TL|WT)$/, (_, x) => { tube = x; return ''; });
  left = left.replace(/\s\(Soft\)/i, () => { compound = 'Soft'; return ''; });
  left = left.replace(/\s(\d{1,2}PR)$/, (_, x) => { ply = x; return ''; });
  return { raw: line.trim(), moto, set, brand, size: left.trim(), tube, ply, compound, patternText: rest };
}

// Longest alias first so "SCOOTSMART 2" wins over "SCOOTSMART" and "SP10M" over "SP10".
const aliases = patterns
  .flatMap((p) => p.match.map((a) => ({ a: a.toUpperCase(), p })))
  .sort((x, y) => y.a.length - x.a.length);

function matchPattern(item) {
  const t = item.patternText;
  const hit = aliases.find(({ a, p }) => p.brand === item.brand && t.startsWith(a) && /^$|^[ (]/.test(t.slice(a.length, a.length + 1)));
  if (!hit) throw new Error(`Stock line matches no pattern in patterns.js: ${item.raw}`);
  const suffix = item.patternText.slice(hit.a.length).trim();
  return { pattern: hit.p, suffix };
}

const lines = fs.readFileSync(path.join(__dirname, 'stock.txt'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
const stock = lines.map(parseLine).map((it) => ({ ...it, ...matchPattern(it) }));

const position = (text) => (/\bFR\b/.test(text) ? 'Front' : /\bRR\b/.test(text) ? 'Rear' : '');

// Official records keyed by pattern slug (MT2 has wide and narrow records).
const officialFor = (p) => {
  if (!p.official) return null;
  const rec = official[p.official];
  if (!rec) throw new Error(`official.json has no record "${p.official}" for ${p.slug}`);
  if (p.slug === 'grandtrek-mt2') {
    const narrow = official['grandtrek mt2 (narrow)'];
    return { ...rec, sizes: [...rec.sizes, ...narrow.sizes] };
  }
  return rec;
};

const vehicleIndex = new Map(); // "Brand|Model" -> { brand, model, years:Set, fits:[{size, pattern}] }

const enriched = patterns.map((p) => {
  const off = officialFor(p);
  const items = stock.filter((s) => s.pattern === p);
  const offBySize = new Map();
  (off ? off.sizes : []).forEach((s) => {
    const k = sizeKey(s.size);
    if (!offBySize.has(k)) offBySize.set(k, []);
    offBySize.get(k).push(s);
  });
  const sizes = items.map((it) => {
    const k = sizeKey(it.size);
    const offs = (k && offBySize.get(k)) || [];
    const vehicles = [];
    offs.forEach((o) => o.vehicles.forEach(([b, m, y]) => {
      if (!vehicles.find((v) => v.brand === b && v.model === m && v.year === y)) vehicles.push({ brand: b, model: m, year: y });
    }));
    const variant = [it.suffix.replace(/\b(FR|RR)\b/g, '').replace(/[()]/g, '').trim(), it.compound].filter(Boolean).join(' ');
    return {
      raw: it.raw, size: it.size, key: k, tube: it.tube, ply: it.ply, set: it.set, variant, position: position(it.patternText),
      spec: offs.map((o) => ({ size: o.size, section: o.section, diameter: o.diameter, rimWidth: o.rimWidth && String(o.rimWidth).replace(',', '.') })),
      vehicles,
    };
  });
  sizes.forEach((s) => s.vehicles.forEach((v) => {
    const id = `${v.brand}|${v.model}`;
    if (!vehicleIndex.has(id)) vehicleIndex.set(id, { brand: v.brand, model: v.model, years: new Set(), fits: [] });
    const e = vehicleIndex.get(id);
    if (v.year) e.years.add(v.year);
    if (!e.fits.find((f) => f.size === s.key && f.slug === p.slug)) e.fits.push({ size: s.key, sizeLabel: (s.spec[0] && s.spec[0].size) || s.size, slug: p.slug, name: p.name, brand: p.brand });
  }));
  return { ...p, off, sizes, oem: OEM.includes(p.official), segmentInfo: SEGMENTS.find((x) => x.key === p.segment) };
}).filter((p) => p.sizes.length);

const vehicles = [...vehicleIndex.values()]
  .map((v) => ({ ...v, years: [...v.years].sort() }))
  .sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));

// Sizes stocked in more than one pattern: the "same size, which pattern?" teaching table.
const bySize = new Map();
enriched.filter((p) => p.segment !== 'moto').forEach((p) => p.sizes.forEach((s) => {
  if (!s.key) return;
  if (!bySize.has(s.key)) bySize.set(s.key, new Set());
  bySize.get(s.key).add(p.slug);
}));

module.exports = {
  SEGMENTS, patterns: enriched, technology, vehicles, stock, bySize, sizeKey,
  techById: (id) => technology.find((t) => t.id === id),
  patternBySlug: (slug) => enriched.find((p) => p.slug === slug) || patterns.find((p) => p.slug === slug),
};
