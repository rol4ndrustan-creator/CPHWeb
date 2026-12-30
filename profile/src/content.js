// All words and product matching for the live company profile. Facts and products come from ../data/site.json (see sync.mjs).
import src from '../data/site.json'; import raw from '../assets/img/index.js'; import { FLEET, HOT } from './fleet.js'; export { GROUPS } from './fleet.js';
const D = JSON.parse(JSON.stringify(src).replace(/\blitres\b/g, 'liters').replace(/\btyre/g, 'tire').replace(/\bTyre(?!s"|Tyres)/g, 'Tire').replace(/f-tire-/g, 'f-tyre-').replace(/"tire-(haul-road|tread-depth|chipping)"/g, '"tyre-$1"'));
// Photos are embedded as text; turn each into one shared object so slides can reuse it cheaply.
export const IMG = Object.fromEntries(Object.entries(raw).map(([k, u]) => { const b = atob(u.slice(u.indexOf(',') + 1)), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return [k, URL.createObjectURL(new Blob([a], { type: 'image/webp' }))]; }));
export const { company, clients, awards, awardList, whatsapp, vehicles, services, work, field, cases, credits } = D;
export const sites = D.branches;
export const BRANDS = { hankook: 'Hankook', westlake: 'Westlake', dunlop: 'Dunlop', maxam: 'MAXAM', michelin: 'Michelin', apollo: 'Apollo', mrf: 'MRF', falken: 'Falken', laufenn: 'Laufenn', mobil: 'Mobil', champoil: 'Champoil', 'gs-astra': 'GS Astra', incoe: 'Incoe', aspira: 'Aspira' };
export const logoOf = (b) => IMG[D.brands[b]] || null;
const RANK = ['otr', 'construction', 'tbr-mixed', 'tbr-longhaul', 'tbr-other', 'tbb', 'lt', 'lv'];
const rank = (p) => (p.group === 'car' ? 20 : 0) + Math.max(0, RANK.indexOf(p.group)) + (p.img ? 0 : 50);
export const catalogue = D.products.map((p) => ({ ...p, brandName: BRANDS[p.brand], short: p.model.replace(/ Series$/, '') })).sort((a, b) => rank(a) - rank(b));
const find = (id) => { const p = catalogue.find((x) => x.id === id); if (!p) throw new Error('Unknown product: ' + id); return p; };
export const sizeKey = (s) => s.toUpperCase().split(' ')[0].replace(/(?<=R\d+)C$/, '');
export const nylon = (p) => ['tbb', 'lt'].includes(p.group) || /bias/i.test(p.label) || p.id === 'cl728';

/* === WHAT CPH SUPPLIES FOR EACH MACHINE === the matching itself lives in fleet.js */
const inSize = (p, keys) => p.sizes.filter((s) => keys.includes(sizeKey(s)));
const tidy = (s) => s.replace(/ \(.*\)/, '').replace(' ★★', '').replace(/ T[TL]\b/, '').replace(/ E3\/L3/, '');
// Catalogue patterns in a model's factory size first, then the equivalent in the same nominal size.
function fit(sizes, alt = []) {
  const T = catalogue.filter((p) => p.cat === 'tires'), get = (keys, kind) => T.map((p) => ({ p, kind, sizes: [...new Set(inSize(p, keys).map(tidy))] })).filter((x) => x.sizes.length);
  const a = get(sizes, 'factory'), seen = new Set(a.map((x) => x.p)); return [...a, ...get(alt, 'alt').filter((x) => !seen.has(x.p))];
}
export const MACHINES = FLEET.map((m) => {
  const models = m.models.map(([photo, name, sizes = [], o = {}]) => ({ photo: photo && IMG['v-' + photo] ? 'v-' + photo : null, hot: HOT[photo] || {}, name, sizes, ...o, fit: o.quote ? [] : fit(sizes, o.alt) }));
  const lubes = m.lubes.map(([k, point, id, grade, why]) => ({ k, point, p: find(id), grade, why })), sys = {}, hasT = models.some((v) => v.sizes.length);
  for (const l of lubes) (sys[l.k] ||= { name: l.point.split(',')[0], items: [] }).items.push(l);
  if (sys.drive?.items.length > 1) sys.drive.name = m.id === 'smelter' ? 'Gear Drives' : m.id === 'excavator' ? 'Swing, Travel and Track' : 'Transmission and Axles'; if (sys.grease) sys.grease.name = m.id === 'smelter' ? 'Kiln Support Rollers' : 'Grease Points'; if (sys.engine) sys.engine.name = 'Engine';
  if (sys.hydraulic && ['car', 'pickup'].includes(m.id)) sys.hydraulic.name = 'Brakes';
  return { ...m, models, lubes, sys, hasT, lead: models.find((v) => v.photo) || null };
});
export const SIZES = [['Mining and Earthmoving', ['29.5R25', '23.5R25', '23.5-25', '17.5R25', '14.00R25', '14.00-24', '13.00-24', '23.1-26', '12.00-24']], ['Truck and Bus', ['12.00R24', '325/95R24', '12.00R20', '11.00R20', '10.00R20', '295/80R22.5', '11R22.5', '11.00-20', '10.00-20', '9.00-20']], ['Light Truck and Minibus', ['7.50R16', '7.50-16', '8.25-16', '7.50R15', '195R14', '185R14']], ['Car, SUV and Pickup', ['185/65R15', '205/65R15', '205/65R16', '215/65R16', '265/65R17', '265/60R18']]];

/* === HISTORY === photos show the sites as they are today */
const T = Object.fromEntries(D.timeline.map((t) => [t.year, t.text]));
export const ERAS = [
  ['1972', 'A Workshop in Makassar', [['1972', T[1972]]], 's-mahaputra-frontage', 'Bengkel Mahaputra, Makassar, today'],
  ['1993', 'First Step Out of Makassar', [['1993', T[1993]]], 's-kendari-tire-yard', 'Kendari branch today'],
  ['1996', 'The Company Is Formed', [['1996', T[1996]]], 's-makassar-branch-frontage', 'Makassar head office today'],
  ['2005', 'Central Sulawesi', [['2005', T[2005]]], 's-palu-warehouse-hall', 'Palu warehouse today'],
  ['2011', 'A National Record', [['2011', T[2011]], ['2012', T[2012]]], 's-pitgo-frontage', 'Pitgo workshop, Makassar, today'],
  ['2017', 'Trusted by Car Makers', [['2017', T[2017]], ['2018', T[2018]]], 's-hertasning-entrance', 'Hertasning workshop, Makassar, today'],
  ['2020', 'Three Awards in One Year', [['2020', T[2020]]], 's-makassar-drum-aisle', 'Lubricant hall, Makassar'],
  ['2026', 'Next to the Nickel Industry', [['2026', T[2026]]], 's-morowali-office-exterior', 'Morowali branch, Bahomoleo'],
];

export const HISTORY = [['From One Workshop to a Distributor', ERAS.slice(0, 4)], ['From a National Record to the Nickel Industry', ERAS.slice(4)]];

/* === AFTER-SALES === each service is shown beside a real field report */
const S = (slug, title, report, extra) => ({ slug, title, w: work[slug], f: field.find((x) => x.slug === report), ...extra });
export const AFTER = [
  S('tire-management', 'Tire Inspection', 'haul-road-tires'), S('field-support', 'Field Troubleshooting', 'dual-tire-cuts'), S('cost-analysis', 'Tire Cost per Kilometer', null, { photo: 'f-tyre-tread-depth' }),
  S('lubricant-analysis', 'Oil Analysis', 'heat-transfer-oil'), S('lubricant-selection', 'Product Selection and Trials', 'wheel-bearing-trial'), S('lubrication-management', 'Lubrication Audit', 'stone-crusher'),
  S('engineering-services', 'Scheduled Inspections', 'excavator'), S('plant-study', 'Plant Study', 'mini-hydro'), S('training', 'Training on Your Site', null, { photo: 'f-bearing-repack-xhp222', photos: ['f-bearing-repack-xhp222', 'f-hydro-governor-check', 'f-bearing-refit'] }),
];

/* === TECHNICAL APPENDIX === */
export const TIRE = {
  radial: { title: 'Inside a Radial Tire', line: 'Steel cords run straight from bead to bead. Steel belts brace the tread.', parts: [
    ['tread', 'Tread', 'Meets the road. Pattern and compound set grip, wear and heat.'], ['belt', 'Steel Belts', 'Crossed steel layers that keep the tread flat and resist punctures.'], ['casing', 'Radial Casing', 'One steel-cord ply at about 90° to the direction of travel.'], ['liner', 'Inner Liner', 'Airtight rubber that holds pressure in a tubeless tire.'], ['bead', 'Bead', 'Steel wire bundles that lock the tire to the rim.']] },
  nylon: { title: 'Inside a Nylon Tire', line: 'Nylon plies cross each other at an angle, layer over layer.', parts: [
    ['tread', 'Tread', 'Meets the road. Often deep, for rough or unpaved ground.'], ['belt', 'Breakers', 'Narrow nylon layers that spread impacts under the tread.'], ['casing', 'Crossed Nylon Plies', 'Several plies laid diagonally from bead to bead. Tread and sidewall flex together.'], ['liner', 'Inner Liner', 'Protects the casing, or the tube where one is fitted.'], ['bead', 'Bead', 'Wire bundles, often doubled, that anchor the plies to the rim.']] },
  rows: [['Casing', 'Steel cords at about 90°, one ply', 'Nylon cords crossing at an angle, many plies'], ['Heat', 'Runs cooler: tread and sidewall move separately', 'Runs warmer: plies rub as the tire flexes'], ['Sidewall', 'Flexible, with a flat, stable footprint', 'Stiff and thick, tolerant of rough handling'], ['Best suited to', 'Long distance, higher speed, fuel economy', 'Short distance, low speed, rough roads'], ['In our range', 'Hankook, Westlake, Dunlop, Apollo, MAXAM', 'Westlake, Dunlop, MRF, Apollo']],
};
export const OIL = {
  parts: [['base', 'Base Oil', '75–83%', 'Carries the load, the heat and everything else in the blend.'], ['vm', 'Viscosity Modifier', '5–8%', 'Long polymers that slow the oil’s thinning as it heats up.'], ['add', 'Additive Package', '12–18%', 'Chemistry that cleans, protects and prevents breakdown.']],
  compare: [['Mineral Base Oil', 'Refined from crude. Molecules differ in size and shape, with traces of wax and sulfur.'], ['Synthetic Base Oil (PAO)', 'Built from one starting molecule. Uniform chains slide past each other with less internal friction.']],
  data: [['Viscosity index', 'Higher means less change with temperature', 'Mobilgear 600 XP 220', 97, 'Mobil SHC Gear 220', 180, ''], ['Pour point', 'Lower means it still flows when cold', 'Mobilgear 600 XP 220', -24, 'Mobil SHC Gear 220', -45, ' °C']],
  adds: [['detergent', 'Detergent', 'Neutralises acids and keeps hot metal clean.'], ['dispersant', 'Dispersant', 'Holds soot apart so it cannot form sludge.'], ['antiwear', 'Anti-Wear', 'Builds a sacrificial film where metal meets metal.'], ['antioxidant', 'Antioxidant', 'Stops the chain reaction that thickens old oil.'], ['viscosity', 'Viscosity Improver', 'Coils open with heat to hold the oil film.'], ['antifoam', 'Antifoam', 'Collapses air bubbles before they reach the pump.']],
  engine: [['piston', 'Pistons and Rings', 'Detergents limit deposits. The film seals the ring.'], ['crank', 'Crankshaft Bearings', 'Pressurised oil keeps the shaft off the shell.'], ['valve', 'Cams and Valves', 'Anti-wear film works where contact is hardest.'], ['oil', 'Sump and Gallery', 'Dispersants hold soot until the filter or drain.']],
};
export const GREASE = {
  parts: [['oil', 'Base Oil', '70–90%', 'Does the lubricating. Mineral or synthetic.'], ['thickener', 'Thickener', '5–20%', 'A fibre network that holds oil like a sponge.'], ['additive', 'Additives', 'Balance', 'Extreme pressure, anti-wear, rust protection and solids such as moly.']],
  rows: [['Soap structure', 'Long, twisted fibres in a dense net', 'Short fibres or plates, smooth texture'], ['Dropping point', 'About 260 °C', 'Simple soap: about 80–93 °C. Complex: up to about 260 °C'], ['Water', 'Good', 'Very good, a natural strength of calcium soap'], ['Typical use', 'Hot, fast or heavily loaded bearings', 'Wet, slower and cooler points such as chassis and pumps'], ['In our range', 'Mobilgrease XHP, Mobilith SHC', 'Champoil Heavy Loader, Wheel Power 200F']],
  bearing: [['ring', 'Inner and Outer Rings', 'Hardened steel tracks.'], ['roller', 'Rollers', 'Carry the load on a film thinner than a hair.'], ['cage', 'Cage', 'Keeps the rollers apart.'], ['grease', 'Grease', 'Releases oil into the contact and keeps dirt and water out.']],
};
export const BATTERY = {
  parts: [['lid', 'Lid and Terminals', 'Sealed cover with positive and negative posts.'], ['positive', 'Positive Plates', 'Lead dioxide on a lead-alloy grid.'], ['separator', 'Separators', 'Porous sheets that stop plates touching and let ions pass.'], ['negative', 'Negative Plates', 'Spongy lead on a grid.'], ['electrolyte', 'Electrolyte', 'Dilute sulfuric acid that carries the charge.'], ['case', 'Case', 'Six cells in series, about 2 V each.']],
  types: [['wet', 'Premium', 'Conventional filler caps. Electrolyte level is checked and topped up.', ['gs-astra-premium', 'incoe-premium']], ['hybrid', 'Hybrid', 'Uses less water than a conventional battery. Fewer checks.', ['gs-astra-hybrid', 'incoe-hybrid']], ['mf', 'Maintenance-Free', 'Sealed cover. No topping up in normal use.', ['gs-astra-maintenance-free', 'incoe-maintenance-free']]].map((t) => [...t.slice(0, 3), t[3].map(find)]),
};
