// All words and product matching for the live company profile. Facts come from ../../src/data.
import site from '../../src/data/site.js'; import branches from '../../src/data/branches.js'; import products from '../../src/data/products.js';
import brands from '../../src/data/brands.js'; import services from '../../src/data/services.js'; import refs from '../../src/data/references.js'; import awards from '../../src/data/awards.js';
export { site, services, refs, awards };
const brandName = Object.fromEntries(brands.map((b) => [b.slug, b.name]));
export const catalogue = products.filter((p) => p.publish === 'live').map((p) => ({ ...p, brandName: brandName[p.brand], short: p.model.replace(/ Series$/, '') }));
const find = (m) => { const p = catalogue.find((x) => x.model === m || x.short === m); if (!p) throw new Error('Unknown or unpublished product: ' + m); return p; };
const ask = (t) => ({ ask: t });
const P = (list) => list.map((x) => (typeof x === 'string' ? find(x) : x));
// Palu's 1,000 m2 is in the printed profile but not yet confirmed.
export const sites = branches.map((b) => ({ ...b, area: b.area.value || (b.slug === 'palu' ? 1000 : null), areaPending: b.area.status !== 'confirmed' }));

const ENGINE = ['Mobil Delvac 1 5W-40', 'Mobil Delvac Modern 15W-40 Super Defense', 'Mobil Delvac Legend 15W-40 Standard Defense'];
const HYD = ['Mobil DTE 10 Excel', 'Mobil DTE 20 Ultra', 'Mobil Nuto H'];
const BATT = ['GS Astra Premium', 'Incoe Premium', 'GS Astra Maintenance Free', 'Incoe Maintenance Free'];
const engine = (note = 'Oil carries heat and soot away from the pistons, bearings and turbocharger.') => ({ name: 'Engine', note, items: P(ENGINE) });
const battery = (note = 'Starting current, and a steady supply when the engine is off.', items = BATT) => ({ name: 'Battery', note, items: P(items) });
export const MACHINES = [
  { id: 'dump', name: 'Mining Dump Truck', line: 'Loaded haul roads, long shifts and steep ramps.', sys: {
    tire: { name: 'Tires', note: 'Haul roads cut and heat a tire at the same time. Tread depth and compound are chosen for the road and the distance.', items: P(['MS401', 'MS405', 'MS301', 'MS330']) },
    engine: engine(), hydraulic: { name: 'Hydraulics', note: 'Hoist and steering cylinders work at high pressure in hot, dusty air.', items: P(HYD) },
    drive: { name: 'Transmission and Final Drive', note: 'The grade is set by the manufacturer specification for the unit.', items: [ask('Transmission and final drive oil')] },
    grease: { name: 'Grease Points', note: 'Suspension, hoist pins and wheel bearings carry shock loads.', items: P(['Mobilgrease XHP', 'Champoil Heavy Loader']) }, battery: battery() } },
  { id: 'excavator', name: 'Excavator', line: 'Digging force comes from oil under pressure.', sys: {
    hydraulic: { name: 'Hydraulics', note: 'Pumps, valves and cylinders share one oil. Clean, stable oil protects all of them.', items: P(HYD) }, engine: engine(),
    drive: { name: 'Swing and Travel Drives', note: 'The grade is set by the manufacturer specification for the unit.', items: [ask('Swing and final drive oil')] },
    grease: { name: 'Slew Ring and Pins', note: 'Bucket and boom pins move slowly under heavy load, often in water and mud.', items: P(['Mobilgrease XHP', 'Champoil Heavy Loader']) }, battery: battery() } },
  { id: 'loader', name: 'Wheel Loader', line: 'Short cycles, sharp rock and constant turning.', sys: {
    tire: { name: 'Tires', note: 'Loaders turn on the spot, so the tread and sidewall must resist cuts.', items: P(['CL728', 'MS405', 'MS301']) }, engine: engine(),
    hydraulic: { name: 'Hydraulics', note: 'Lift, tilt and steering run on every cycle.', items: P(HYD) }, drive: { name: 'Transmission and Axles', note: 'The grade is set by the manufacturer specification for the unit.', items: [ask('Transmission and wet-brake axle oil')] },
    grease: { name: 'Pins and Joints', note: 'The centre joint and bucket linkage need grease that stays in place.', items: P(['Mobilgrease XHP', 'Champoil Heavy Loader']) }, battery: battery() } },
  { id: 'truck', name: 'Highway Truck', line: 'Long distances, where fuel and tread life decide the cost.', sys: {
    tire: { name: 'Tires', note: 'Ribbed treads suit paved long haul. Mixed-service treads suit routes that leave the asphalt.', items: P(['AH51', 'AS868', 'CM958', 'AM09', 'DM04']) }, engine: engine(),
    drive: { name: 'Gearbox and Axles', note: 'The grade is set by the manufacturer specification for the unit.', items: [ask('Gearbox and axle oil')] }, hydraulic: { name: 'Power Steering', note: 'The fluid type is set by the vehicle manual.', items: [ask('Power steering fluid')] },
    grease: { name: 'Fifth Wheel and Bearings', note: 'The coupling plate slides under the full trailer load.', items: P(['Mobilgrease XHP', 'Champoil Wheel Power 200F']) }, battery: battery() } },
  { id: 'coach', name: 'Passenger Bus', line: 'Crew and passenger transport that has to leave on time.', sys: {
    tire: { name: 'Tires', note: 'Regional and long-haul radials for steer and drive positions.', items: P(['AH51', 'AH35', 'CM958']) }, engine: engine('A rear engine bay runs hot, so oxidation resistance matters.'),
    drive: { name: 'Transmission and Axle', note: 'The grade is set by the manufacturer specification for the unit.', items: [ask('Transmission and axle oil')] }, hydraulic: { name: 'Power Steering', note: 'The fluid type is set by the vehicle manual.', items: [ask('Power steering fluid')] },
    grease: { name: 'Wheel Bearings', note: 'Frequent braking puts heat into the hubs.', items: P(['Champoil Wheel Power 200F', 'Mobilgrease XHP']) }, battery: battery('Lights, doors and air conditioning keep drawing power at every stop.') } },
  { id: 'minibus', name: 'Six-Wheel Minibus', line: 'Light-duty transport with twin rear tires.', sys: {
    tire: { name: 'Tires', note: 'Light-truck nylon tires: two at the front, four at the rear.', items: P(['CL891', 'R8037', 'M8087']) }, engine: { ...engine(), items: P(ENGINE.slice(1)) },
    drive: { name: 'Gearbox and Axle', note: 'The grade is set by the manufacturer specification for the unit.', items: [ask('Gearbox and axle oil')] }, hydraulic: { name: 'Power Steering', note: 'The fluid type is set by the vehicle manual.', items: [ask('Power steering fluid')] },
    grease: { name: 'Wheel Bearings', note: 'Hubs and chassis points on a regular service interval.', items: P(['Champoil Wheel Power 200F', 'Mobilux EP']) }, battery: battery() } },
  { id: 'car', name: 'Passenger Car', line: 'Company cars, rental fleets and workshop customers.', sys: {
    tire: { name: 'Tires', note: 'Size, load index and speed symbol come from the vehicle placard.', items: [ask('Hankook and Dunlop passenger tires')] }, engine: { name: 'Engine', note: 'Viscosity and API or ILSAC grade come from the owner manual.', items: [ask('Mobil passenger car engine oil')] },
    drive: { name: 'Transmission', note: 'Automatic, CVT and manual units need different fluids.', items: [ask('Transmission fluid')] }, hydraulic: { name: 'Brakes', note: 'Brake fluid absorbs water over time and is replaced at intervals.', items: [ask('Brake fluid')] },
    battery: battery('Maintenance-free and hybrid types for daily driving.', ['GS Astra Maintenance Free', 'GS Astra Hybrid', 'Incoe Maintenance Free', 'Incoe Hybrid']) } },
  { id: 'smelter', name: 'Nickel Smelter Line', line: 'Kiln, furnace and slag car.', sys: {
    grease: { name: 'Kiln Support Rollers', note: 'The rollers carry the kiln beside a very hot shell, turning slowly without a stop.', items: P(['Mobilith SHC']) }, drive: { name: 'Kiln Gear Drive', note: 'The enclosed gearbox runs loaded, day and night.', items: P(['Mobil SHC Gear', 'Mobil SHC 600', 'Mobilgear 600 XP']) },
    motor: { name: 'Electric Motors', note: 'Motor bearings need a grease made for high speed and long service.', items: P(['Mobil Polyrex EM']) }, hydraulic: { name: 'Electrode Hydraulics', note: 'Cylinders hold and move the electrodes above the furnace.', items: P(['Mobil DTE 10 Excel', 'Mobil DTE 20 Ultra']) },
    slag: { name: 'Slag Car Bearings', note: 'Axle bearings work under radiant heat from molten slag.', items: P(['Mobilith SHC']) }, compressor: { name: 'Air Compressor', note: 'Screw compressors mix oil with hot, compressed air.', items: P(['Mobil Rarus SHC 1020']) } } },
];
export const MATRIX = { cols: [['tire', 'Tires'], ['engine', 'Engine'], ['hydraulic', 'Hydraulics'], ['drive', 'Gears and Drive'], ['grease', 'Grease'], ['battery', 'Battery']] };

export const TIRE = {
  radial: { title: 'Inside a Radial Tire', line: 'Steel cords run straight from bead to bead. Steel belts brace the tread.', parts: [
    ['tread', 'Tread', 'Meets the road. Pattern and compound set grip, wear and heat.'], ['belt', 'Steel Belts', 'Crossed steel layers that keep the tread flat and resist punctures.'], ['casing', 'Radial Casing', 'One steel-cord ply at about 90° to the direction of travel.'], ['liner', 'Inner Liner', 'Airtight rubber that holds pressure in a tubeless tire.'], ['bead', 'Bead', 'Steel wire bundles that lock the tire to the rim.']] },
  nylon: { title: 'Inside a Nylon Tire', line: 'Nylon plies cross each other at an angle, layer over layer.', parts: [
    ['tread', 'Tread', 'Meets the road. Often deep, for rough or unpaved ground.'], ['belt', 'Breakers', 'Narrow nylon layers that spread impacts under the tread.'], ['casing', 'Crossed Nylon Plies', 'Several plies laid diagonally from bead to bead. Tread and sidewall flex together.'], ['liner', 'Inner Liner', 'Protects the casing, or the tube where one is fitted.'], ['bead', 'Bead', 'Wire bundles, often doubled, that anchor the plies to the rim.']] },
  rows: [['Casing', 'Steel cords at about 90°, one ply', 'Nylon cords crossing at an angle, many plies'], ['Heat', 'Runs cooler: tread and sidewall move separately', 'Runs warmer: plies rub as the tire flexes'], ['Sidewall', 'Flexible, with a flat, stable footprint', 'Stiff and thick, tolerant of rough handling'], ['Best suited to', 'Long distance, higher speed, fuel economy', 'Short distance, low speed, rough roads'], ['In our range', 'Hankook, Westlake, Dunlop TBR', 'Westlake TBB and light truck']],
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
  rows: [['Soap structure', 'Long, twisted fibres in a dense net', 'Short fibres or plates, smooth texture'], ['Dropping point', 'About 260 °C', 'Simple soap: about 80–93 °C. Complex: up to about 260 °C'], ['Water', 'Good', 'Very good, a natural strength of calcium soap'], ['Typical use', 'Hot, fast or heavily loaded bearings', 'Wet, slower and cooler points such as chassis and pumps'], ['In our range', 'Mobilgrease XHP, Mobilith SHC', 'On request']],
  bearing: [['ring', 'Inner and Outer Rings', 'Hardened steel tracks.'], ['roller', 'Rollers', 'Carry the load on a film thinner than a hair.'], ['cage', 'Cage', 'Keeps the rollers apart.'], ['grease', 'Grease', 'Releases oil into the contact and keeps dirt and water out.']],
};
export const BATTERY = {
  parts: [['lid', 'Lid and Terminals', 'Sealed cover with positive and negative posts.'], ['positive', 'Positive Plates', 'Lead dioxide on a lead-alloy grid.'], ['separator', 'Separators', 'Porous sheets that stop plates touching and let ions pass.'], ['negative', 'Negative Plates', 'Spongy lead on a grid.'], ['electrolyte', 'Electrolyte', 'Dilute sulfuric acid that carries the charge.'], ['case', 'Case', 'Six cells in series, about 2 V each.']],
  types: [['wet', 'Premium', 'Conventional filler caps. Electrolyte level is checked and topped up.', ['GS Astra Premium', 'Incoe Premium']], ['hybrid', 'Hybrid', 'Uses less water than a conventional battery. Fewer checks.', ['GS Astra Hybrid', 'Incoe Hybrid']], ['mf', 'Maintenance-Free', 'Sealed cover. No topping up in normal use.', ['GS Astra Maintenance Free', 'Incoe Maintenance Free']]].map((t) => [...t.slice(0, 3), P(t[3])]),
};
