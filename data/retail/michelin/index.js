// Michelin motorcycle (2W) and van (4W) tyres CPH stocks.
// stock-2w.txt: the Michelin 2W shop price list (June 2026); stock-4w.txt: Roland's 4W list. Prices are not kept.
// patterns.js: names, use and text from michelin.co.id. michelin-web.json: each pattern's sizes on
// michelin.co.id with load/speed index and front/rear position, used to label the sizes we stock.
// Photos: src/assets/img/retail/michelin/<slug>.webp (michelin.co.id product images, transparent).
// Throws at build time when a stock line names an unknown pattern, so nothing drops off silently.
const fs = require('fs');
const path = require('path');
const list = require('./patterns');
const web = require('./michelin-web.json');

const T = (en, id, zh) => ({ en, id, zh });
const USE = {
  city: T('Everyday and scooter', 'Harian & skuter', '日常与踏板车'),
  sport: T('Sport and track', 'Sport & lintasan', '运动与赛道'),
  touring: T('Sport touring', 'Sport touring', '运动旅行'),
  adventure: T('Adventure and on/off', 'Petualangan & on/off', '探险与公路越野'),
  cruiser: T('Cruiser and touring', 'Cruiser & touring', '巡航与旅行'),
  offroad: T('Off-road', 'Off-road', '越野'),
  van: T('Van and light truck', 'Van & niaga', '厢式车与轻卡'),
};
const USES = ['city', 'sport', 'touring', 'adventure', 'cruiser', 'offroad', 'van'];

// "120/70-13", "150/70R17", "130/80B17", "3.50-10", "185R14", "160/60ZR17 (69W)" -> width, ratio, rim.
const parse = (s) => {
  const m = String(s).toUpperCase().match(/^([\d.]+)(?:\/(\d+))?\s*(ZR|R|B|-)\s*(\d+)/);
  return m ? { w: m[1], r: m[2] && m[2] !== '0' ? m[2] : '', c: m[3], rim: Number(m[4]) } : null;
};
const match = (a, b) => a && b && Number(a.w) === Number(b.w) && a.r === b.r && a.rim === b.rim;
const sizeKey = (s) => { const p = parse(s); return p ? `${p.w}${p.r ? `/${p.r}` : ''}${p.c === '-' ? '-' : p.c === 'B' ? 'B' : 'R'}${p.rim}` : null; };
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split('\t').map((x) => x.trim()));
const IMG = path.join(__dirname, '../../../src/assets/img/retail/michelin/');

const patterns = list.map((p) => ({ ...p, brand: 'Michelin', codes: [], slug: `michelin-${p.slug}`, key: p.slug, moto: p.use !== 'van', sizes: [] }));
const bySlug = new Map(patterns.map((p) => [p.key, p]));
const POS = { F: 'front', R: 'rear' };
[...read('stock-2w.txt'), ...read('stock-4w.txt')].forEach(([size, slug, pos = '', tube = '', reinf = '']) => {
  const p = bySlug.get(slug);
  if (!p) throw new Error(`michelin stock: unknown pattern ${slug} (${size})`);
  const q = parse(size);
  if (!q) throw new Error(`michelin stock: cannot read size ${size}`);
  // Load and speed index from michelin.co.id, same size and (where the list says) same position.
  const w = web[slug] ? web[slug].sizes.map(([d, ps]) => ({ d, ps, q: parse(d) })).filter((x) => match(x.q, q)) : [];
  const hit = w.find((x) => !pos || x.ps === POS[pos] || x.ps === 'both') || w[0];
  const ss = hit ? (hit.d.match(/\s\(?([\d/]+[A-Z])\)?$/) || [])[1] || '' : '';
  const position = pos ? POS[pos] : hit && hit.ps !== 'both' ? hit.ps : '';
  if (p.sizes.find((z) => z.size === size && z.pos === position)) return;
  p.sizes.push({ size, key: sizeKey(size), code: '', rim: q.rim, xl: false, ss, pos: position, tube, reinf: reinf === 'REINF' });
});
patterns.forEach((p) => {
  p.sizes.sort((a, b) => a.rim - b.rim || parseFloat(a.size) - parseFloat(b.size) || a.size.localeCompare(b.size));
  p.rims = [...new Set(p.sizes.map((z) => z.rim))].sort((a, b) => a - b);
  p.img = fs.existsSync(`${IMG}${p.key}.webp`) ? `retail/michelin/${p.key}` : null;
  p.cut = null;
  p.sourceId = web[p.key] ? 'src-michelin-id-web' : null;
  p.href = web[p.key] ? web[p.key].href : null;
});
const live = patterns.filter((p) => p.sizes.length);

// Vans: cars per size from the Dunlop fitment list (same as Hankook & Laufenn). Motorcycles: none listed.
let fitCache = null;
const fitsBySize = () => {
  if (fitCache) return fitCache;
  fitCache = new Map();
  require('../dunlop-falken').vehicles.forEach((v) => v.fits.forEach((f) => {
    if (!fitCache.has(f.size)) fitCache.set(f.size, []);
    const l = fitCache.get(f.size); const name = `${v.brand} ${v.model}`;
    if (!l.includes(name)) l.push(name);
  }));
  return fitCache;
};
const carsFor = (p) => {
  if (p.moto) return [];
  const all = new Set();
  p.sizes.forEach((z) => (fitsBySize().get(z.key) || []).forEach((c) => all.add(c)));
  return [...all].sort();
};

module.exports = {
  patterns: live, USE, USES, BRANDS: ['Michelin'], sizeKey, carsFor, fitsBySize, bySlug: (s) => live.find((p) => p.slug === s),
  HERO: 'retail/michelin/road-6',
  STOCK_SRC: 'src-cph-stock-michelin',
  SOURCES: ['src-cph-stock-michelin', 'src-michelin-id-web'],
  TEXT: {
    lead: T('Michelin motorcycle tyres, from everyday scooters to sport, touring, adventure and cruiser bikes, plus Agilis 3 and XCD2 for vans. Type a size or pick a use.', 'Ban motor Michelin, dari skuter harian sampai motor sport, touring, petualangan dan cruiser, ditambah Agilis 3 dan XCD2 untuk van. Ketik ukuran atau pilih kegunaan.', '米其林摩托车轮胎，涵盖日常踏板车、运动、旅行、探险与巡航车型，另有适用厢式车的 Agilis 3 和 XCD2。输入规格或选择用途。'),
    askLine: T('I would like to order Michelin tyres:', 'Saya ingin pesan ban Michelin:', '我想订购米其林轮胎：'),
    searchPh: T('Pattern or size, e.g. 90/90-14', 'Pola atau ukuran, mis. 90/90-14', '花纹或规格，例如 90/90-14'),
  },
};
