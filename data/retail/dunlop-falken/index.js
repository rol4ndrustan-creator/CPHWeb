// Joins the CPH stock list (stock.txt) to the pattern notes (patterns.js) and the
// dunlop.co.id data (official.json). Throws at build time if a stock line matches no pattern,
// so a new stock item cannot silently drop off the pages.
const fs = require('fs');
const path = require('path');
const patterns = require('./patterns');
const technology = require('./technology');
const official = require('./official.json');
const ID = require('./i18n.id');
const ZH = require('./i18n.zh');
const IMAGES = require('./images.json');
const LEAF = require('./leaflet');
Object.keys(LEAF.patterns).forEach((k) => { if (!patterns.find((p) => p.slug === k)) throw new Error(`leaflet.js: unknown pattern ${k}`); });

// Patterns Dunlop lists on its OEM partner page (dunlop.co.id/en/oem-partner, December 2026):
// supplied as original equipment to vehicle makers in Indonesia.
const OEM = ['sp sport maxx 050', 'sp sport maxx 060', 'enasave ec300+', 'enasave ec350+', 'enasave ec330', 'enasave ec300', 'sp sport d80v4', 'sp 31', 'sp sport 300', 'grandtrek st30', 'grandtrek st20', 'grandtrek at25', 'sp lt 5', 'sportmax q5a', 'scootsmart', 'tt900', 'd115', 'd102'];

const T = (en, id, zh) => ({ en, id, zh });
const SEGMENTS = [
  { key: 'car', name: T('Passenger car', 'Mobil penumpang', '乘用车') },
  { key: 'suv', name: T('SUV and 4WD', 'SUV dan 4WD', 'SUV 与四驱车') },
  { key: 'commercial', name: T('Van, pickup and light truck', 'Van, pick-up dan truk ringan', '厢式车、皮卡与轻卡') },
  { key: 'truck', name: T('Truck and bus', 'Truk dan bus', '卡车与客车') },
  { key: 'moto', name: T('Motorcycle', 'Sepeda motor', '摩托车') },
];

// Where each pattern note comes from: the `source.doc` codes in patterns.js, mapped to data/sources.json.
const SOURCE_IDS = { cat: 'src-dunlop-catalog-2026', moto: 'src-dunlop-moto-leaflet-2024', falken: 'src-falken-catalog-2024', leaflet: 'src-dunlop-leaflets', site: 'src-dunlop-website' };

// Language overlays: turn each English text field into {en, id, zh}. A field an overlay leaves out
// falls back to English. Throws when an overlay names an unknown pattern or a list is out of step.
const merge = (en, tr, zh, where) => {
  if (Array.isArray(en)) {
    [[tr, 'Indonesian'], [zh, 'Chinese']].forEach(([x, n]) => { if (x !== undefined && (!Array.isArray(x) || x.length !== en.length)) throw new Error(`${where}: ${n} list has ${x && x.length} items, English ${en.length}`); });
    return en.map((x, i) => ({ en: x, id: tr && tr[i], zh: zh && zh[i] }));
  }
  return { en, id: tr, zh };
};
[[ID, 'i18n.id.js'], [ZH, 'i18n.zh.js']].forEach(([O, f]) => {
  Object.keys(O.patterns).forEach((k) => { if (!patterns.find((p) => p.slug === k)) throw new Error(`${f}: unknown pattern ${k}`); });
  Object.keys(O.technology).forEach((k) => { if (!technology.find((t) => t.id === k)) throw new Error(`${f}: unknown technology ${k}`); });
});
const TEXT = ['group', 'pattern', 'compound', 'construction', 'sidewall', 'concept', 'sellingPoints'];
const localise = (p) => {
  const tr = ID.patterns[p.slug] || {};
  const zh = ZH.patterns[p.slug] || {};
  const out = { ...p };
  TEXT.forEach((f) => {
    if (p[f] !== undefined) out[f] = merge(p[f], tr[f], zh[f], `${p.slug}.${f}`);
    else if (tr[f] !== undefined || zh[f] !== undefined) throw new Error(`i18n overlay ${p.slug}.${f}: no English text`);
  });
  if (p.claims) {
    if (tr.claims && tr.claims.length !== p.claims.length) throw new Error(`i18n.id.js ${p.slug}.claims: out of step`);
    if (zh.claims && zh.claims.length !== p.claims.length) throw new Error(`i18n.zh.js ${p.slug}.claims: out of step`);
    out.claims = p.claims.map((c, i) => ({ value: c.value, label: { en: c.label, id: tr.claims && tr.claims[i][0], zh: zh.claims && zh.claims[i][0] }, basis: { en: c.basis, id: tr.claims && tr.claims[i][1], zh: zh.claims && zh.claims[i][1] } }));
  }
  if (p.source && !SOURCE_IDS[p.source.doc]) throw new Error(`${p.slug}: unknown source doc ${p.source.doc}`);
  if (p.source) out.source = { ...p.source, id: SOURCE_IDS[p.source.doc] };
  return out;
};
const techL = technology.map((t) => {
  const tr = ID.technology[t.id] || {};
  const zh = ZH.technology[t.id] || {};
  const f = (k) => ({ en: t[k], id: tr[k], zh: zh[k] });
  return { ...t, name: f('name'), what: f('what'), does: f('does'), notice: f('notice') };
});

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

const position = (text) => (/\bFR\b/.test(text) ? 'front' : /\bRR\b/.test(text) ? 'rear' : '');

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
  const im = IMAGES.patterns[p.slug] || {};
  return { ...localise(p), tire: im.tire ? `retail/dunlop-falken/tire/${p.slug}` : null, scene: `retail/dunlop-falken/scene/${im.scene || IMAGES.segments[p.segment]}`, off, sizes, oem: OEM.includes(p.official), segmentInfo: SEGMENTS.find((x) => x.key === p.segment), sheets: (IMAGES.sheets[p.slug] || []).map((x) => `retail/dunlop-falken/sheet/${x}`), leaflet: LEAF.patterns[p.slug] || null };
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
  SEGMENTS: SEGMENTS.map((x) => ({ ...x, scene: `retail/dunlop-falken/scene/${IMAGES.segments[x.key]}` })), HERO: `retail/dunlop-falken/scene/${IMAGES.hero}`, SOURCE_IDS, TECH_SHEETS: IMAGES.techSheets.map((x) => `retail/dunlop-falken/sheet/${x}`), patterns: enriched, technology: techL, vehicles, stock, bySize, sizeKey,
  AXES: LEAF.AXES, USES: LEAF.USES,
  techById: (id) => techL.find((t) => t.id === id),
  patternBySlug: (slug) => enriched.find((p) => p.slug === slug),
};
