// Product records extracted from Katalog CPH.pdf (owner-supplied, 57 physical pages).
//
// Rules applied (knowledge base, "Catalog implementation plan"):
// - Only models named in the catalog. No sizes, loads or approvals are assigned to a
//   model unless the catalog page states them next to that model.
// - Unknown specification values stay null and render as "On request".
// - Quantified manufacturer claims (e.g. "3x oil life", "up to 3.6% energy efficiency")
//   are withheld from public copy; the datasheet is offered on request instead.
// - Catalog listing is not proof of stock, exclusivity or authorised distributorship.
// - publish: 'live' | 'hold'. Aeolus is on hold: the owner brand roster omits it.
//
// To add a product: append a record with the same shape. `category` must match a slug
// in categories.js and `group` a key in that category's groups.

const SRC = (page, note) => ({ doc: 'Katalog CPH.pdf', page, note: note || null });

const tire = (o) => ({
  category: 'tires',
  spec: { construction: o.construction || null, size_range: null, tread_pattern: o.model, ply_rating: null, load_index: null, speed_symbol: null, tread_depth_mm: null, tube_type: null },
  publish: 'live',
  ...o,
});
const lube = (o) => ({
  category: 'lubricants',
  spec: { product_type: o.type || null, viscosity_grades: null, api_acea: null, oem_approvals: o.approvals || null, base_oil: o.base || null, packaging: null },
  publish: 'live',
  ...o,
});
const grease = (o) => ({
  category: 'grease',
  spec: { nlgi: null, thickener: o.thickener || null, base_oil: o.base || null, operating_temperature: null, packaging: null },
  publish: 'live',
  ...o,
});
const battery = (o) => ({
  category: 'batteries',
  spec: { voltage: null, capacity_ah: null, cca: null, terminal_layout: null, technology: o.technology || null },
  publish: 'live',
  ...o,
});

const products = [
  // ---------------- Hankook TBR (catalog p.4–8) ----------------
  tire({ brand: 'hankook', model: 'AH51', group: 'tbr-longhaul', construction: 'Radial (TBR)',
    applicationLabel: 'Long haul, regional and urban',
    tags: ['Long haul', 'Regional', 'Urban'], industries: ['logistics', 'rental'],
    features: ['Full-depth 3D sipes keep traction through the life of the tread and lock adjacent blocks together', 'Hidden grooves open up as the tread wears, restoring water channels for wet grip', 'Tread Wear Equalised Stepper (T.W.E.S.): small stepped blocks even out wear and help prevent stone trapping', 'Wide blocks add tread strength'],
    source: SRC('4–5') }),
  tire({ brand: 'hankook', model: 'AH35', group: 'tbr-longhaul', construction: 'Radial (TBR)',
    applicationLabel: 'Long haul, regional and urban',
    tags: ['Long haul', 'Regional', 'Urban'], industries: ['logistics', 'rental'],
    features: ['Wide tread footprint for mileage', 'Four wavy straight grooves for traction and water drainage on long-haul and regional routes', '3D sipes for traction', 'Profile designed with Stiffness Control Contour Theory (SCCT) for handling, braking and durability'],
    source: SRC('4, 6') }),
  tire({ brand: 'hankook', model: 'AM09', group: 'tbr-mixed', construction: 'Radial (TBR)',
    applicationLabel: 'Mixed service',
    tags: ['Mixed service', 'On/off road'], industries: ['construction', 'mining', 'plantation', 'logistics'],
    features: ['Closed shoulder blocks with shoulder lugs for driving stability and lower tread temperature', 'Polygonal blocks with stepped edge grooves for braking and stability', 'Wide tread profile for even contact and tread life', 'High-structure carbon black compound', 'Stone ejectors keep grooves clear'],
    source: SRC('4, 7') }),
  tire({ brand: 'hankook', model: 'DM04', group: 'tbr-mixed', construction: 'Radial (TBR)',
    applicationLabel: 'Mixed service, drive axle',
    tags: ['Mixed service', 'On/off road'], industries: ['construction', 'mining', 'plantation'],
    features: ['Aggressive lug pattern with open shoulder blocks for grip and stone ejection', 'Four-belt casing construction with a protective layer', 'Large tread blocks and compound for resistance to cuts, chipping and abrasion'],
    source: SRC('4, 8') }),

  // ---------------- Westlake TBR / TBB / OTR (catalog p.9–18) ----------------
  // Feature text on p.11–15 is not reliably tied to model names in the extract, so
  // per-model features are left empty until checked against the original pages.
  tire({ brand: 'westlake', model: 'AS868', group: 'tbr-longhaul', construction: 'Radial (TBR)', applicationLabel: 'Long haul', tags: ['Long haul'], industries: ['logistics'], features: [], source: SRC('9') }),
  tire({ brand: 'westlake', model: 'AS858', group: 'tbr-longhaul', construction: 'Radial (TBR)', applicationLabel: 'Long haul', tags: ['Long haul'], industries: ['logistics'], features: [], source: SRC('9') }),
  tire({ brand: 'westlake', model: 'CM958', group: 'tbr-longhaul', construction: 'Radial (TBR)', applicationLabel: 'Regional (inter-city)', tags: ['Regional'], industries: ['logistics', 'rental'], features: [], source: SRC('9') }),
  tire({ brand: 'westlake', model: 'CR926+', slug: 'cr926-plus', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'Mixed service, highway and unpaved', tags: ['Mixed service', 'On/off road'], industries: ['mining', 'construction', 'plantation'], features: [], source: SRC('9') }),
  tire({ brand: 'westlake', model: 'CB972', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'Mixed service, highway and unpaved', tags: ['Mixed service', 'On/off road'], industries: ['mining', 'construction', 'plantation'], features: [], source: SRC('9') }),
  tire({ brand: 'westlake', model: 'AZ601', group: 'tbr-other', construction: 'Radial (TBR)', applicationLabel: 'Application to be confirmed', tags: [], industries: [], features: [], source: SRC('9', 'Column position on p.9 does not settle the application group. Verify against the original page.') }),
  tire({ brand: 'westlake', model: 'CB332', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'Mixed service', tags: ['Mixed service'], industries: ['construction', 'plantation'], features: [], source: SRC('10') }),
  tire({ brand: 'westlake', model: 'CM988', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'Mixed service', tags: ['Mixed service'], industries: ['construction', 'plantation'], features: [], source: SRC('10') }),
  tire({ brand: 'westlake', model: 'EZ377', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'Mixed service', tags: ['Mixed service'], industries: ['construction', 'plantation'], features: [], source: SRC('10') }),
  tire({ brand: 'westlake', model: 'CL891', group: 'lt', construction: 'Light truck, nylon', applicationLabel: 'Light truck', tags: ['Light truck'], industries: ['logistics', 'plantation'], features: [], source: SRC('10, 16', 'Catalog heading reads "radial nylon truk ringan" under a TBB section. Confirm construction.') }),
  tire({ brand: 'westlake', model: 'R8037', group: 'lt', construction: 'Light truck, nylon', applicationLabel: 'Light truck', tags: ['Light truck'], industries: ['logistics'], features: [], source: SRC('10, 16', 'Confirm construction.') }),
  tire({ brand: 'westlake', model: 'M8087', group: 'lt', construction: 'Light truck, nylon', applicationLabel: 'Light truck', tags: ['Light truck'], industries: ['logistics', 'plantation'], features: [], source: SRC('10, 16', 'Owner context lists M8087 in 7.50-16. Confirm.') }),
  tire({ brand: 'westlake', model: 'M9097', group: 'tbb', construction: 'Bias (TBB)', applicationLabel: 'Medium and heavy truck', tags: ['Bias', 'Heavy truck'], industries: ['mining', 'construction', 'plantation'], features: [], source: SRC('10, 17') }),
  tire({ brand: 'westlake', model: 'R9037', group: 'tbb', construction: 'Bias (TBB)', applicationLabel: 'Medium and heavy truck', tags: ['Bias', 'Heavy truck'], industries: ['mining', 'construction'], features: [], source: SRC('10, 17') }),
  tire({ brand: 'westlake', model: 'CR952', group: 'tbb', construction: 'Bias (TBB)', applicationLabel: 'Medium and heavy truck', tags: ['Bias', 'Heavy truck'], industries: ['mining', 'construction'], features: [], source: SRC('10, 17') }),
  tire({ brand: 'westlake', model: 'CL728', group: 'otr', construction: 'Off-the-road (OTR)', applicationLabel: 'Loader, earthmover and grader', tags: ['Loader', 'Grader', 'Earthmover'], industries: ['mining', 'construction', 'ports'],
    features: ['Classic non-directional tread with cut-resistant compound', 'Heavy-duty nylon carcass for cut resistance in hard working conditions'],
    source: SRC('9, 18', 'Features from the Westlake OTR page (p.18); confirm the page refers to CL728.') }),

  // ---------------- Dunlop TBR (catalog p.19–20) ----------------
  tire({ brand: 'dunlop', model: 'SP343', group: 'tbr-other', construction: 'Radial (TBR)', applicationLabel: 'Commercial radial', tags: [], industries: ['logistics'], features: [], source: SRC('19–20', 'Application and sizes are in catalog graphics, not the text extract.') }),
  tire({ brand: 'dunlop', model: 'SP320', group: 'tbr-other', construction: 'Radial (TBR)', applicationLabel: 'Commercial radial', tags: [], industries: ['logistics'], features: [], source: SRC('19–20', 'Application and sizes are in catalog graphics.') }),
  tire({ brand: 'dunlop', model: 'SP571', group: 'tbr-other', construction: 'Radial (TBR)', applicationLabel: 'Commercial radial', tags: [], industries: ['logistics'], features: [], source: SRC('19–20', 'Application and sizes are in catalog graphics.') }),

  // ---------------- Aeolus TBR (catalog p.21) — HOLD ----------------
  tire({ brand: 'aeolus', model: 'ASR35', group: 'tbr-longhaul', construction: 'Radial (TBR)', applicationLabel: 'Steer, regional', tags: ['Regional'], industries: [], features: [], sizes: ['7.50R15'], source: SRC('21'), publish: 'hold' }),
  tire({ brand: 'aeolus', model: 'NEO MINE G', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'Drive, on and off road', tags: [], industries: [], features: [], sizes: ['7.50R16', '12.00R24', '325/95R24'], source: SRC('21'), publish: 'hold' }),
  tire({ brand: 'aeolus', model: 'Neo AGC23', group: 'tbr-mixed', construction: 'Radial (TBR)', applicationLabel: 'All position', tags: [], industries: [], features: [], sizes: ['7.50R16', '8.25R16', '10.00R20'], source: SRC('21'), publish: 'hold' }),

  // ---------------- Maxam OTR & construction (catalog p.22–25) ----------------
  tire({ brand: 'maxam', model: 'MS405', group: 'otr', construction: 'Off-the-road (OTR)', applicationLabel: 'Off-the-road', tags: ['OTR'], industries: ['mining', 'construction'],
    features: ['Deep tread for puncture resistance', 'Casing built to allow retreading', 'Wear- and tear-resistant tread compound', 'Wide, flat footprint for stability and even wear'], source: SRC('22–23') }),
  tire({ brand: 'maxam', model: 'MS330', group: 'otr', construction: 'Off-the-road (OTR)', applicationLabel: 'Off-the-road', tags: ['OTR'], industries: ['mining', 'construction'],
    features: ['Thick undertread for puncture resistance', 'Casing built to allow retreading', 'Wear- and tear-resistant tread compound'], source: SRC('22–23') }),
  tire({ brand: 'maxam', model: 'MS301', group: 'otr', construction: 'Off-the-road (OTR)', applicationLabel: 'Off-the-road', tags: ['OTR'], industries: ['mining', 'construction'],
    features: ['Thick undertread for puncture resistance', 'Casing built to allow retreading', 'Wear- and tear-resistant tread compound', 'Wide, flat tread profile for stability and even wear'], source: SRC('22, 24') }),
  tire({ brand: 'maxam', model: 'MS401', group: 'otr', construction: 'Off-the-road (OTR)', applicationLabel: 'Off-the-road, haul road', tags: ['OTR', 'Haul road'], industries: ['mining'],
    features: ['Tread depth designed to run cooler at higher TKPH/TMPH speeds', 'Wide, square footprint spreads load to limit haul-road damage'], source: SRC('22, 24') }),
  tire({ brand: 'maxam', model: 'MS905', group: 'construction', construction: 'Construction', applicationLabel: 'Construction equipment', tags: ['Construction'], industries: ['construction', 'ports'],
    features: ['Tread designed to self-clean mud', 'Centre tie bar reduces vibration on paved roads', 'Deep undertread for puncture resistance', 'Wear- and tear-resistant compound'], source: SRC('22, 25') }),
  tire({ brand: 'maxam', model: 'MS938', group: 'construction', construction: 'Construction', applicationLabel: 'Construction equipment', tags: ['Construction'], industries: ['construction', 'plantation'],
    features: ['Thick undertread for puncture resistance', 'Low ground pressure to limit soil disturbance', 'Wear- and tear-resistant compound'], source: SRC('22, 25') }),

  // ---------------- Mobil hydraulic oils (catalog p.26–28) ----------------
  lube({ brand: 'mobil', model: 'Mobil DTE 10 Excel Series', slug: 'mobil-dte-10-excel', group: 'hydraulic', type: 'Hydraulic oil, high performance',
    applicationLabel: 'High-pressure, high-temperature hydraulic systems', tags: ['Hydraulic', 'High performance'], industries: ['mining', 'construction', 'manufacturing', 'smelters'],
    applications: ['Hydraulic systems in industrial and mobile equipment operating at high pressure and temperature', 'Systems prone to deposit build-up', 'Systems with cold starts and high operating temperatures', 'Systems needing high load-carrying capacity and anti-wear protection'],
    features: ['Hydraulic efficiency', 'Zinc-free formulation with low deposit formation'], withheld: true, source: SRC('26–27') }),
  lube({ brand: 'mobil', model: 'Mobil DTE 20 Ultra Series', slug: 'mobil-dte-20-ultra', group: 'hydraulic', type: 'Hydraulic oil, high performance',
    applicationLabel: 'Hydraulic systems prone to deposits', tags: ['Hydraulic', 'High performance'], industries: ['mining', 'construction', 'manufacturing', 'smelters'],
    applications: ['Hydraulic systems prone to deposits and sludge with conventional oils', 'Systems needing high load-carrying capacity', 'Systems where small amounts of water cannot be avoided'],
    features: ['Deposit control', 'Wear protection', 'High load-carrying capacity'], withheld: true, source: SRC('26–27') }),
  lube({ brand: 'mobil', model: 'Mobil Nuto H Series', slug: 'mobil-nuto-h', group: 'hydraulic', type: 'Hydraulic oil, standard',
    applicationLabel: 'General hydraulic systems', tags: ['Hydraulic', 'Standard'], industries: ['manufacturing', 'construction', 'ports'],
    applications: ['Systems with gear, vane, radial and axial piston pumps', 'Systems with gears and bearings needing mild anti-wear properties', 'Where contamination or leakage cannot be avoided', 'Where small amounts of water cannot be avoided'],
    features: ['Anti-wear performance', 'Corrosion protection', 'Filterability, including with water present'], source: SRC('26, 28') }),

  // ---------------- Mobil gear oils (catalog p.29–31) ----------------
  lube({ brand: 'mobil', model: 'Mobil SHC Gear Series', slug: 'mobil-shc-gear', group: 'gear', type: 'Industrial gear oil, synthetic', base: 'Synthetic',
    approvals: 'Catalog states ISO VG 150, 220, 320, 460 and 680 are approved under General Electric (GE) D50E35 for off-highway gear drives. Verify against current TDS.',
    applicationLabel: 'Heavily loaded enclosed gearboxes', tags: ['Gear', 'Synthetic'], industries: ['manufacturing', 'smelters', 'mining'],
    applications: ['Modern, heavily loaded gearboxes in paper, steel, oil, textile, timber and cement industries', 'Plastic extruder gearboxes'],
    features: ['Micropitting protection', 'High viscosity index and low traction coefficient', 'Oxidation resistance at high temperature'], withheld: true, source: SRC('29–30') }),
  lube({ brand: 'mobil', model: 'Mobil SHC 600 Series', slug: 'mobil-shc-600', group: 'gear', type: 'Gear and bearing oil, synthetic', base: 'Synthetic',
    approvals: 'Catalog states Mobil SHC 629, 630, 632, 634, 636 and 639 are approved by Siemens AG for Flender gearboxes. Verify against current TDS.',
    applicationLabel: 'High-temperature gears, bearings and compressors', tags: ['Gear', 'Synthetic', 'Compressor'], industries: ['manufacturing', 'power', 'smelters'],
    applications: ['Gearboxes that must stay filled, especially high-ratio or low-efficiency worm gears', 'Roll gearboxes, plastic calender roll-neck gearboxes and centrifuge applications', 'Oil-flooded rotary screw compressors handling natural gas, refinery gas, CO2 and other process gases'],
    features: ['Thermal and oxidation resistance at high temperature', 'High viscosity index, wax-free', 'Low traction coefficient'], source: SRC('29–30') }),
  lube({ brand: 'mobil', model: 'Mobilgear 600 XP Series', slug: 'mobilgear-600-xp', group: 'gear', type: 'Industrial gear oil, mineral', base: 'Mineral',
    applicationLabel: 'Industrial and marine enclosed gears', tags: ['Gear', 'Mineral'], industries: ['manufacturing', 'mining', 'ports', 'smelters'],
    applications: ['Industrial gears for conveyors, agitators, dryers, extruders, fans, mixers, presses, pulpers, pumps and screens', 'Marine gearing including main propulsion, centrifuges, deck machinery such as cranes, turning gears, pumps, elevators and rudder carriers', 'Non-gear applications including shaft couplings and slow-speed heavily loaded gearboxes'],
    features: ['Micropitting protection for gears', 'Bearing wear protection'], withheld: true, source: SRC('29, 31') }),
  lube({ brand: 'mobil', model: 'Mobilgear EP Series', slug: 'mobilgear-ep', group: 'gear', type: 'Industrial gear oil, extreme pressure', base: 'Mineral',
    applicationLabel: 'Steel-on-steel gearing', tags: ['Gear', 'Mineral', 'EP'], industries: ['manufacturing', 'mining', 'plantation'],
    applications: ['Worm, helical and bevel gears, steel on steel, including drives for conveyors, agitators, dryers, fans, mixers, pulpers, pumps, screens and extruders'],
    features: ['Extreme-pressure wear protection', 'Demulsibility', 'Oxidation resistance'], source: SRC('29, 31') }),

  // ---------------- Mobil heavy-duty diesel engine oils (catalog p.32–34) ----------------
  lube({ brand: 'mobil', model: 'Mobil Delvac 1 5W-40', slug: 'mobil-delvac-1-5w-40', group: 'engine', type: 'Heavy-duty diesel engine oil', base: 'Synthetic',
    applicationLabel: 'High-performance diesel engines, including EGR', tags: ['Engine oil', '5W-40'], industries: ['logistics', 'rental', 'mining'],
    applications: ['High-performance diesel engines, including modern low-emission designs with exhaust gas recirculation (EGR)', 'On-highway vehicles in high-speed, high-load and stop-start conditions', 'Most European-built diesel equipment'],
    features: ['Corrosion resistance', 'Low-temperature pumpability', 'Sludge and varnish control'], source: SRC('32–33') }),
  lube({ brand: 'mobil', model: 'Mobil Delvac Modern 15W-40 Super Defense', slug: 'mobil-delvac-modern-15w-40-super-defense', group: 'engine', type: 'Heavy-duty diesel engine oil',
    applicationLabel: 'Mixed fleets, on- and off-highway', tags: ['Engine oil', '15W-40'], industries: ['mining', 'construction', 'logistics', 'plantation', 'rental'],
    applications: ['Naturally aspirated and turbocharged diesel equipment from Japanese, European and American manufacturers', 'Light- and heavy-duty on-highway trucks', 'Off-highway industries including construction, mining, quarrying and agriculture'],
    features: ['Thermal and oxidation stability', 'TBN reserve', 'Shear stability', 'One oil for mixed fleets'], source: SRC('32–33') }),
  lube({ brand: 'mobil', model: 'Mobil Delvac Legend 15W-40 Standard Defense', slug: 'mobil-delvac-legend-15w-40', group: 'engine', type: 'Heavy-duty diesel engine oil',
    applicationLabel: 'Diesel trucks and heavy equipment', tags: ['Engine oil', '15W-40'], industries: ['logistics', 'construction', 'plantation', 'rental'],
    applications: ['Diesel heavy equipment from leading engine manufacturers', 'Light- and heavy-duty on-highway trucks', 'Truck fleets, construction, quarrying and agriculture'],
    features: ['Thermal and oxidation stability', 'Detergency and dispersancy for soot and deposit control', 'Shear stability'], source: SRC('32, 34') }),

  // ---------------- Mobil turbine oils (catalog p.35–37) ----------------
  lube({ brand: 'mobil', model: 'Mobil DTE 700 Series', slug: 'mobil-dte-700', group: 'turbine', type: 'Turbine oil',
    applicationLabel: 'Power generation turbines', tags: ['Turbine'], industries: ['power', 'smelters'],
    applications: ['High-output base-load utility power generation', 'Combined-cycle gas turbine plants in base-load or peaking mode', 'Gas turbines in captive power plants', 'Hydroelectric turbine prime movers'],
    features: ['Oxidation, chemical and colour stability', 'Water separation', 'Rust and corrosion protection'], source: SRC('35–36') }),
  lube({ brand: 'mobil', model: 'Mobil DTE Named Series', slug: 'mobil-dte-named', group: 'turbine', type: 'Turbine and circulating oil',
    applicationLabel: 'Steam, hydro and gas turbine circulation systems', tags: ['Turbine', 'Circulating'], industries: ['power', 'manufacturing', 'ports'],
    applications: ['Land and marine steam turbines, hydro turbines and some gas turbine circulation systems, including pumps, valves and auxiliaries', 'Continuous service on plain and rolling bearings and parallel-shaft gears', 'Turbines lubricated by splash, bath, ring-oiling or other mechanical feed', 'Moderate-duty hydraulic pumps'],
    features: ['Chemical and thermal stability', 'Water release', 'Anti-wear protection'], source: SRC('35–36') }),
  lube({ brand: 'mobil', model: 'Mobil SHC 800 Series', slug: 'mobil-shc-800', group: 'turbine', type: 'Turbine oil, synthetic', base: 'Synthetic',
    applicationLabel: 'Heavy-duty stationary gas turbines', tags: ['Turbine', 'Synthetic'], industries: ['power'],
    applications: ['Heavy-duty stationary gas turbines, particularly units for standby power generation', 'Industrial gas turbines in low-temperature or remote locations', 'Total energy systems'],
    features: ['Thermal and oxidative stability with deposit control', 'Low-temperature fluidity', 'Naturally high viscosity index'], source: SRC('35, 37', 'Catalog text reads "unit di bawah 3.00hp"; figure unclear. Verify against TDS before quoting.') }),

  // ---------------- Gas engine oils (catalog p.38–40) ----------------
  lube({ brand: 'mobil', model: 'Jenbacher N Oil 40', slug: 'jenbacher-n-oil-40', group: 'gas-engine', type: 'Gas engine oil',
    approvals: 'Catalog states approval for all Jenbacher natural gas engines, Types 2, 3, 4, 6 and 9. Verify current approval letter.',
    applicationLabel: 'Jenbacher natural gas engines', tags: ['Gas engine'], industries: ['power', 'smelters'],
    applications: ['Jenbacher natural gas engines, Types 2, 3, 4, 6 and 9'],
    features: ['Valve protection', 'Engine cleanliness', 'High-temperature control'], withheld: true,
    source: SRC('38–39', 'Listed in the Mobil gas engine section. Confirm brand ownership and labelling.') }),
  lube({ brand: 'mobil', model: 'Mobil Pegasus 1107 Series', slug: 'mobil-pegasus-1107', group: 'gas-engine', type: 'Gas engine oil',
    applicationLabel: 'Turbocharged four-stroke gas engines', tags: ['Gas engine'], industries: ['power', 'smelters'],
    applications: ['GE Jenbacher, MAN, MTU and other turbocharged or naturally aspirated medium- to high-speed four-stroke gas engines', 'Lean-burn and stoichiometric four-stroke gas engines under high load, temperature and pressure', 'Pegasus 1107: steel-piston engines with high BMEP (22 bar or more)'],
    features: ['Detergent and dispersant system', 'Oxidation stability', 'Anti-wear properties'], source: SRC('38–39', 'Page text also refers to Pegasus 1105. Confirm which grades are supplied.') }),
  lube({ brand: 'mobil', model: 'Mobil Pegasus 1005', slug: 'mobil-pegasus-1005', group: 'gas-engine', type: 'Gas engine oil',
    applicationLabel: 'Cogeneration and catalyst-equipped gas engines', tags: ['Gas engine'], industries: ['power'],
    applications: ['Lean-burn and stoichiometric four-stroke engines under high load and temperature', 'High-speed four-stroke gas engines in cogeneration', 'Natural gas engines fitted with catalytic converters', 'Alternative fuels with low sulphur or chlorine content'],
    features: ['Long oil life', 'Combustion chamber and piston deposit control', 'Low oil consumption'], source: SRC('38, 40') }),

  // ---------------- Specialty oils (catalog p.41–43) ----------------
  lube({ brand: 'mobil', model: 'Mobil Rarus SHC 1020 Series', slug: 'mobil-rarus-shc-1020', group: 'specialty', type: 'Air compressor oil, synthetic', base: 'Synthetic',
    applicationLabel: 'Rotary screw and vane air compressors', tags: ['Compressor', 'Synthetic'], industries: ['manufacturing', 'mining', 'smelters'],
    applications: ['Rotary screw and vane air compressors', 'Oil-injected rotary screw compressors', 'Units in severe service', 'Multistage units with a history of oil degradation on mineral oils'],
    features: ['Synthetic base stock', 'Water separation', 'Rust and corrosion protection'], source: SRC('41–42') }),
  lube({ brand: 'mobil', model: 'Mobil Vacuoline 500 Series', slug: 'mobil-vacuoline-500', group: 'specialty', type: 'Circulating oil',
    applicationLabel: 'Circulating systems and rolling mills', tags: ['Circulating'], industries: ['manufacturing', 'smelters'],
    applications: ['Non-twist rod mills', 'Moderate-duty spur, bevel, helical and herringbone gear units', 'Circulating systems', 'Vacuoline 525, 528 and 533 also in hydraulic systems with gear, vane, radial and axial piston pumps needing high-viscosity anti-wear fluid'],
    features: [], source: SRC('41–42', 'Feature lines on p.42 repeat the compressor oil text and are not used.') }),
  lube({ brand: 'mobil', model: 'Mobil Vactra Oil No. 2 Series', slug: 'mobil-vactra-no-2', group: 'specialty', type: 'Slideway oil',
    approvals: 'Catalog states suitability where Fives Cincinnati P53, P47 and P50 are specified. Verify against current TDS.',
    applicationLabel: 'Machine tool slideways', tags: ['Slideway'], industries: ['manufacturing'],
    applications: ['Vactra No. 1 and 2: horizontal slideways on small to medium machine tools', 'Vactra No. 3 and 4: large machines needing high pressure and precision'],
    features: ['Controlled friction characteristics to help prevent stick-slip', 'Compatible with a range of slideway materials', 'Separation from water and coolant'], source: SRC('41, 43') }),

  // ---------------- Mobil grease (catalog p.44–46) ----------------
  grease({ brand: 'mobil', model: 'Mobilith SHC Series', slug: 'mobilith-shc', group: 'synthetic', base: 'Synthetic',
    applicationLabel: 'High and low temperature bearings', tags: ['Synthetic grease', 'Bearings'], industries: ['smelters', 'manufacturing', 'ports', 'mining'],
    applications: ['Mobilith SHC 460: steel mills, paper mills and marine applications', 'Mobilith SHC 1500: rotary kiln roller bearings and slag transfer car bearings', 'Mobilith SHC 100: high-speed applications such as electric motors', 'Mobilith SHC 220: heavy-duty automotive and industrial applications'],
    features: ['High- and low-temperature performance', 'Wear, rust and corrosion protection', 'Thermal and oxidation stability'], source: SRC('44–45') }),
  grease({ brand: 'mobil', model: 'Mobil Polyrex EM Series', slug: 'mobil-polyrex-em', group: 'synthetic', thickener: 'Polyurea',
    applicationLabel: 'Electric motor and high-temperature bearings', tags: ['Polyurea', 'Electric motors'], industries: ['manufacturing', 'power', 'smelters'],
    applications: ['Electric motor bearings', 'Fin fan bearings', 'High-temperature pump bearings', 'Factory-filled, sealed-for-life ball bearings', 'Ball and roller bearings at high temperature needing low oil separation', 'Noise-sensitive bearing applications'],
    features: ['Polyurea thickener', 'Water and corrosion resistance', 'Rust and corrosion protection'], source: SRC('44–45') }),
  grease({ brand: 'mobil', model: 'Mobilgrease XHP Series', slug: 'mobilgrease-xhp', group: 'mineral', base: 'Mineral',
    applicationLabel: 'Wet, heavy-duty equipment and pins', tags: ['Mineral grease', 'Pins', 'Water resistant'], industries: ['mining', 'construction', 'ports', 'plantation', 'logistics'],
    applications: ['Mobilgrease XHP 461: marine, chassis components and agricultural equipment', 'Mobilgrease XHP 462 series: felt roll, wet end and press section bearings, general mill, marine, chassis and agricultural use', 'Mobilgrease XHP 462 Moly: bucket pins and fifth wheels'],
    features: ['Resistance to water washout and spray', 'Adhesive and cohesive structure', 'Rust and corrosion protection'], source: SRC('44, 46') }),
  grease({ brand: 'mobil', model: 'Mobilux EP Series', slug: 'mobilux-ep', group: 'mineral', base: 'Mineral',
    applicationLabel: 'General-purpose bearings and central lubrication', tags: ['Mineral grease', 'Central lube'], industries: ['manufacturing', 'plantation', 'construction'],
    applications: ['Centralised lubrication systems and applications needing low-temperature performance', 'General-purpose anti-friction and plain bearings, bushings and pins in normal operation'],
    features: ['Rust and corrosion protection', 'Wear protection under shock load and vibration'], source: SRC('44, 46') }),

  // ---------------- Champoil grease (catalog p.47–49) ----------------
  grease({ brand: 'champoil', model: 'Champoil Heavy Loader', slug: 'champoil-heavy-loader', group: 'heavy-duty',
    applicationLabel: 'Heavy-duty, extreme performance', tags: ['Heavy duty'], industries: ['mining', 'construction'],
    applications: [], features: [], source: SRC('47–48', 'Detail page content is graphic only. Request TDS from principal.') }),
  grease({ brand: 'champoil', model: 'Champoil Wheel Power 200F', slug: 'champoil-wheel-power-200f', group: 'heavy-duty',
    applicationLabel: 'Wheel bearing grease', tags: ['Wheel bearings'], industries: ['logistics', 'rental'],
    applications: [], features: [], source: SRC('47, 49', 'Detail page content is graphic only. Request TDS from principal.') }),

  // ---------------- Batteries (catalog p.50–55) ----------------
  battery({ brand: 'gs-astra', model: 'GS Astra Premium Series', slug: 'gs-astra-premium', group: 'premium', applicationLabel: 'Premium series', tags: ['Premium'], industries: ['logistics', 'rental', 'construction'], features: [], source: SRC('50–51') }),
  battery({ brand: 'gs-astra', model: 'GS Astra Maintenance Free', slug: 'gs-astra-maintenance-free', group: 'mf', technology: 'Maintenance-free', applicationLabel: 'Maintenance-free', tags: ['Maintenance-free'], industries: ['logistics', 'rental'], features: [], source: SRC('50, 52') }),
  battery({ brand: 'gs-astra', model: 'GS Astra Hybrid Series', slug: 'gs-astra-hybrid', group: 'hybrid', technology: 'Hybrid', applicationLabel: 'Hybrid series', tags: ['Hybrid'], industries: ['logistics', 'plantation', 'construction'], features: [], source: SRC('50, 52') }),
  battery({ brand: 'incoe', model: 'Incoe Premium Series', slug: 'incoe-premium', group: 'premium', applicationLabel: 'Premium series', tags: ['Premium'], industries: ['logistics', 'rental'], features: [], source: SRC('50, 53') }),
  battery({ brand: 'incoe', model: 'Incoe Maintenance Free', slug: 'incoe-maintenance-free', group: 'mf', technology: 'Maintenance-free', applicationLabel: 'Maintenance-free', tags: ['Maintenance-free'], industries: ['logistics', 'rental'], features: [], source: SRC('50, 54') }),
  battery({ brand: 'incoe', model: 'Incoe Hybrid Series', slug: 'incoe-hybrid', group: 'hybrid', technology: 'Hybrid', applicationLabel: 'Hybrid series', tags: ['Hybrid'], industries: ['logistics', 'plantation'], features: [], source: SRC('50, 55') }),
];

const slugify = (s) => s.toLowerCase().replace(/\+/g, '-plus').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

products.forEach((p) => {
  if (!p.slug) p.slug = slugify(p.model);
  p.id = `${p.category}/${p.slug}`;
  p.applications = p.applications || [];
  p.features = p.features || [];
  p.industries = p.industries || [];
  p.tags = p.tags || [];
});

// Duplicate guard (knowledge base: dedupe by brand + model).
const seen = new Set();
products.forEach((p) => {
  const k = `${p.brand}|${p.model.toLowerCase()}`;
  if (seen.has(k)) throw new Error(`Duplicate product ${k}`);
  seen.add(k);
});

module.exports = products;
