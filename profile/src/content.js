// All words and product matching for the live company profile. Facts and products come from ../data/site.json (see sync.mjs).
import src from '../data/site.json'; import raw from '../assets/img/index.js';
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

/* === WHAT CPH SUPPLIES FOR EACH MACHINE ===
   tires: [product, position or use, size filter]   lubes: [3D part, lubrication point, product, grade, why] */
const DELVAC = ['engine', 'Engine', 'mobil-delvac-modern-15w-40-super-defense', 'SAE 15W-40', 'One oil for mixed diesel fleets'], DELVAC1 = ['engine', 'Engine, longer drain', 'mobil-delvac-1-5w-40', 'SAE 5W-40, synthetic', 'High-load engines, including EGR'];
const LEGEND = ['engine', 'Engine, standard', 'mobil-delvac-legend-15w-40', 'SAE 15W-40', 'Older diesel engines'];
const HYD = ['hydraulic', 'Hydraulics', 'mobil-dte-10-excel', 'ISO VG 32, 46 or 68', 'High pressure and heat'], HYD2 = ['hydraulic', 'Hydraulics', 'mobil-dte-20-ultra', 'ISO VG 32, 46 or 68', 'Keeps valves free of deposits'];
const TO4 = ['drive', 'Transmission', 'mobiltrans-hd', 'SAE 10W, 30, 50, 60', 'Caterpillar TO-4'], AXLE = ['drive', 'Axles and final drive', 'mobilube-hd-85w-140', 'SAE 85W-140', 'API GL-5 and MT-1'], GEAR = ['drive', 'Gearbox and axle', 'mobilube-hd-80w-90', 'SAE 80W-90', 'API GL-5'];
const XHP = (n, why) => ['grease', n, 'mobilgrease-xhp', 'NLGI 2, lithium complex', why], CHASSIS = ['grease', 'Chassis points', 'champoil-wheel-power-200f', 'Calcium grease', 'Resists water'];
const BAT = (id, g, why) => ['battery', 'Battery', id, g, why];
const RAW = [
  { id: 'dump', name: 'Mining Dump Truck', plural: 'Mining Dump Trucks', line: 'Loaded haul roads, long shifts and steep ramps.', units: ['howo', 'quester'],
    tires: [['cb332', 'All positions, mud and rock', /^12/], ['cb972', 'On and off road', /^12|^325/], ['dm04', 'Drive axle', /^12/], ['apollo-minelug', 'All positions', /./], ['ms405', 'Articulated truck, E4 deep tread', /./], ['ms301', 'Articulated truck, E3', /./]],
    more: 'Rigid haul truck sizes such as 27.00R49 are supplied on request.', lubes: [DELVAC, DELVAC1, HYD, TO4, AXLE, XHP('Wheel bearings and pins', 'Holds under shock load and water'), BAT('gs-astra-premium', 'N100 to N200', 'Heavy equipment sizes')] },
  { id: 'excavator', name: 'Excavator', plural: 'Excavators', line: 'Digging force comes from oil under pressure. Pins and bushings work in dust and mud.', units: ['pc200', 'cat320', 'zx200'], tires: [],
    lubes: [DELVAC, HYD, HYD2, ['drive', 'Swing and travel drives', 'mobilube-hd-80w-90', 'SAE 80W-90', 'Where the manual asks for API GL-5'], XHP('Bucket and boom pins', 'XHP 462 Moly for the pins'), ['grease', 'Slew ring and chassis', 'champoil-heavy-loader', 'Calcium grease', 'Resists water, protects open parts'], BAT('gs-astra-premium', 'N100 to N200', 'Heavy equipment sizes')] },
  { id: 'loader', name: 'Wheel Loader', plural: 'Wheel Loaders', line: 'Short cycles, sharp rock and constant turning.', units: ['wa', 'gd'],
    tires: [['ms405', 'E4/L4 deep tread, rock', /./], ['ms301', 'E3/L3 rock lug', /./], ['cb760', 'E3/L3 radial', /./], ['cl728', 'Nylon, cut resistant', /./], ['ms330', 'Small loader and grader', /./], ['ms905', 'Grader and telehandler', /./]],
    lubes: [DELVAC, DELVAC1, HYD, TO4, AXLE, XHP('Centre joint and bucket pins', 'Stays in place under shock load'), BAT('gs-astra-premium', 'N100 to N200', 'Heavy equipment sizes')] },
  { id: 'truck', name: 'Highway Truck', plural: 'Highway Trucks', line: 'Long distances, where fuel and tread life decide the cost.', units: ['fighter', 'ranger', 'giga'],
    tires: [['as858', 'Long haul, steer and trailer', /./], ['ah30', 'Regional, steer', /./], ['sp320', 'Highway', /./], ['cr926-plus', 'Highway and unpaved', /^1/], ['dm04', 'Drive axle', /^1/], ['cr952', 'Nylon, rough routes', /./]],
    more: 'Also in 10.00-20 and 11.00-20 nylon: Dunlop RM9 and LE, MRF M77 and Muscle Miler, Apollo XPR HD.',
    lubes: [DELVAC, DELVAC1, LEGEND, GEAR, XHP('Fifth wheel and wheel bearings', 'XHP 462 Moly for the fifth wheel'), CHASSIS, BAT('gs-astra-premium', 'N70 to N150', 'Truck and bus sizes')] },
  { id: 'coach', name: 'Passenger Bus', plural: 'Passenger Buses', line: 'Crew and passenger transport that has to leave on time.', units: ['hinobus'],
    tires: [['as858', 'Long haul', /./], ['ah51', 'Long haul, regional and urban', /./], ['sp343', 'Highway', /./], ['sp571', 'Highway and regional', /22/], ['apollo-endurace-ra', 'Regional, all positions', /./], ['ah30', 'Regional, steer', /./]],
    lubes: [DELVAC1, DELVAC, ['drive', 'Automatic transmission', 'mobil-delvac-1-atf', 'Synthetic ATF', 'Allison TES-295'], ['drive', 'Manual gearbox and axle', 'mobilube-hd-80w-90', 'SAE 80W-90', 'API GL-5'], XHP('Wheel bearings', 'Braking heat in the hubs'), CHASSIS, BAT('gs-astra-premium', 'N70 to N150', 'Truck and bus sizes')] },
  { id: 'minibus', name: 'Six-Wheel Minibus', plural: 'Six-Wheel Minibuses', line: 'Light-duty transport with twin rear tires. The same range fits light trucks.', units: ['elf', 'dutro', 'canter'],
    tires: [['ah35', 'Radial, highway', /./], ['cm988', 'Radial, mixed service', /^7/], ['am09', 'Radial, mixed service', /./], ['r8037', 'Nylon, rib', /./], ['dunlop-dr2', 'Nylon', /./], ['mrf-m77', 'Nylon, lug', /^7/]],
    more: 'Also in 7.50R16: Westlake CR926, CB972, AZ601 and EZ377, Dunlop SP571. In 7.50-16: Westlake CL891 and M8087, Apollo AWR-HD.',
    lubes: [DELVAC, LEGEND, GEAR, ['grease', 'Wheel bearings', 'mobilux-ep', 'Extreme-pressure grease', 'General bearings and bushings'], CHASSIS, BAT('gs-astra-maintenance-free', 'Up to N70Z', 'Sealed, no water top-up'), BAT('gs-astra-hybrid', 'Up to N70Z', 'Tops up 4 to 5 times less often')] },
  { id: 'car', name: 'Passenger Car', plural: 'Cars, SUVs and Pickups', line: 'Company cars, site pickups and rental fleets.', units: ['innova', 'fortuner', 'hilux'],
    tires: [['hankook-kinergy-eco2', 'City car and MPV', /5R1[56]/], ['hankook-ventus-prime4', 'Sedan and MPV', /5R1[67]/], ['enasave-ec300-plus', 'City car and MPV', /5R1[56]/], ['hankook-dynapro-hpx', 'SUV', /R1[78]/], ['grandtrek-at5', 'SUV, all terrain', /R1[78]/], ['dynapro-mt2-rt05', 'Site pickup, mud', /R1[78]/]],
    more: 'Also Laufenn, Falken and Michelin. Type any size in the tire size finder.',
    lubes: [['engine', 'Petrol engine, top range', 'car-m1-ultimate', 'SAE 0W-20, 0W-40', 'Full synthetic'], ['engine', 'Petrol engine', 'car-super-aiop', 'SAE 0W-20 to 10W-40', 'Full synthetic'], ['engine', 'Diesel pickup and SUV', 'car-delvac-modern', 'SAE 15W-40', 'Synthetic technology'], ['drive', 'Automatic transmission', 'car-dexron-vi', 'Dexron-VI', 'Automatic gearboxes'], ['drive', 'CVT', 'car-cvtf', 'CVT fluid', 'Belt and chain CVTs'], ['hydraulic', 'Brakes', 'aspira-brake', 'Brake pads', 'By vehicle model'], BAT('incoe-maintenance-free', 'By vehicle model', 'Sealed, no water top-up')] },
  { id: 'smelter', name: 'Nickel Smelter Line', plural: 'the Nickel Smelter Line', line: 'Kiln, furnace and slag car, running day and night in heat and dust.', photo: 's-smelter', units: [], tires: [],
    lubes: [['grease', 'Kiln support rollers', 'mobilith-shc', 'Mobilith SHC 1500', 'Rotary kiln and slag car bearings'], ['slag', 'Slag car bearings', 'mobilith-shc', 'Mobilith SHC 1500', 'Radiant heat from the slag'], ['drive', 'Kiln gear drive', 'mobil-shc-gear', 'Synthetic gear oil', 'Heavily loaded gearboxes'], ['drive', 'Conveyors and crushers', 'mobilgear-600-xp', 'ISO VG 150 to 460', 'Enclosed industrial gears'], ['motor', 'Electric motors', 'mobil-polyrex-em', 'Polyurea grease', 'Motor and fan bearings'], ['hydraulic', 'Electrode hydraulics', 'mobil-dte-20-ultra', 'ISO VG 32, 46 or 68', 'Keeps servo valves clean'], ['compressor', 'Air compressors', 'mobil-rarus-shc-1020', 'Synthetic compressor oil', 'Screw and vane compressors']] },
];
export const MACHINES = RAW.map((m) => {
  const tires = m.tires.map(([id, use, re]) => { const p = find(id); return { p, use, sizes: [...new Set(p.sizes.map((s) => s.replace(/ \(.*\)/, '').replace(' ★★', '').replace(/ T[TL]\b/, '')).filter((s) => re.test(s)))] }; });
  const lubes = m.lubes.map(([k, point, id, grade, why]) => ({ k, point, p: find(id), grade, why })), sys = {};
  if (tires.length) sys.tire = { name: 'Tires', items: tires.map((t) => ({ ...t, point: t.use, grade: t.sizes.slice(0, 2).join(', ') || 'Sizes on request' })) };
  for (const l of lubes) (sys[l.k] ||= { name: l.point.split(',')[0], items: [] }).items.push(l);
  if (sys.drive?.items.length > 1) sys.drive.name = m.id === 'smelter' ? 'Gear Drives' : 'Transmission and Axles'; if (sys.grease) sys.grease.name = m.id === 'smelter' ? 'Kiln Support Rollers' : 'Grease Points'; if (sys.engine) sys.engine.name = 'Engine';
  return { ...m, tires, lubes, sys };
});
export const SIZES = [['Mining and Earthmoving', ['29.5R25', '23.5R25', '23.5-25', '17.5R25', '14.00R25', '14.00-24', '13.00-24', '23.1-26', '12.00-24']], ['Truck and Bus', ['12.00R24', '325/95R24', '12.00R20', '11.00R20', '10.00R20', '295/80R22.5', '11R22.5', '11.00-20', '10.00-20', '9.00-20']], ['Light Truck and Minibus', ['7.50R16', '7.50-16', '8.25-16', '7.50R15', '195R14', '185R14']], ['Car, SUV and Pickup', ['185/65R15', '205/65R15', '205/65R16', '215/65R16', '265/65R17', '265/60R18']]];

/* === HISTORY === photos show the sites as they are today */
const T = Object.fromEntries(D.timeline.map((t) => [t.year, t.text]));
const ERAS = [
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
