// What CPH supplies for each machine and vehicle.
// Lubricants follow the company's own guide, "Product Knowledge Lube" (general recommendation; the equipment manual decides).
// Factory tire sizes come from maker data sheets and brochures, listed in README.md. Stock is matched from the catalogue at run time,
// so a size with no pattern in the catalogue shows as "Available on request".
//
// models: [photo id or null, name, factory sizes, options]   options: alt = radial or bias equivalent, common = usual sizes for the class, not checked for this model
// hot: where each system sits on the photo, in % of the photo's width and height

const DELVAC = ['engine', 'Engine', 'mobil-delvac-modern-15w-40-super-defense', 'SAE 15W-40', 'Mixed diesel fleets'], DELVAC1 = ['engine', 'Engine, longer drain', 'mobil-delvac-1-5w-40', 'SAE 5W-40, synthetic', 'High-load engines, including EGR'], LEGEND = ['engine', 'Engine, standard', 'mobil-delvac-legend-15w-40', 'SAE 15W-40', 'Older diesel engines'];
const HYD = ['hydraulic', 'Hydraulics', 'mobil-dte-10-excel', 'ISO VG 32, 46 or 68', 'High pressure and heat'], HYD2 = ['hydraulic', 'Hydraulics, option', 'mobil-dte-20-ultra', 'ISO VG 32, 46 or 68', 'Keeps valves free of deposits'];
const HD = (point, grade, why = 'Caterpillar TO-4') => ['drive', point, 'mobiltrans-hd', grade, why], G140 = (point) => ['drive', point, 'mobilube-hd-85w-140', 'SAE 85W-140', 'API GL-5 and MT-1'], G90 = (point) => ['drive', point, 'mobilube-hd-80w-90', 'SAE 80W-90', 'API GL-5'];
const XHP = (point, grade, why) => ['grease', point, 'mobilgrease-xhp', grade, why], EP = (point) => ['grease', point, 'mobilux-ep', 'EP 2 or EP 3', 'General chassis points'], CAL = (point, id = 'champoil-heavy-loader') => ['grease', point, id, 'Calcium grease', 'Resists water, up to 70 °C'];
const N200 = ['battery', 'Battery', 'gs-astra-premium', 'N100 to N200', 'Heavy equipment sizes'], N150 = ['battery', 'Battery', 'gs-astra-premium', 'N70 to N150', 'Truck and bus sizes'];
const STEER = 'Mobil Multipurpose ATF for steering';

export const GROUPS = [['site', 'Mine, Site and Smelter'], ['road', 'Road Transport']];
export const FLEET = [
  { id: 'dump', group: 'site', name: 'Mining Dump Truck', tab: 'Haul Truck', plural: 'Mining Dump Trucks', line: 'Rigid and wide-body haul trucks on loaded ramps.', scene: 'dump',
    models: [['hd785', 'Komatsu HD785-7', ['27.00R49']], ['cat777', 'Caterpillar 777', ['27.00R49']], [null, 'Komatsu HD465, Caterpillar 773', ['24.00R35']], [null, 'SANY SKT90S', ['14.00R25']], [null, 'SANY SKT105S, XCMG XDR80', ['16.00R25']]],
    lubes: [DELVAC, DELVAC1, HYD, HD('Transmission', 'SAE 30'), HD('Differential and final drive', 'SAE 50 or 60'), XHP('Wheel bearings', 'XHP 222 or 223', 'Holds under shock load and water'), EP('Chassis and joints'), N200],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, Mobil SHC Gear 680 OH and Mobilube XFD 60 for final drives, ${STEER}.` },
  { id: 'adt', group: 'site', name: 'Articulated Dump Truck', tab: 'Articulated', plural: 'Articulated Dump Trucks', line: 'Wet, soft and steep haul roads at nickel laterite sites.',
    models: [['adt', 'Volvo A40', ['29.5R25']], [null, 'Komatsu HM400', ['29.5R25']], [null, 'Caterpillar 745', ['29.5R25']], [null, 'Volvo A30', ['750/65R25']]],
    lubes: [DELVAC, DELVAC1, HYD, HD('Transmission', 'SAE 30'), HD('Differential and final drive', 'SAE 50 or 60'), XHP('Wheel bearings', 'XHP 222 or 223', 'Holds under shock load and water'), EP('Chassis and joints'), N200],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, Mobil SHC Gear 680 OH and Mobilube XFD 60 for final drives, ${STEER}.` },
  { id: 'tipper', group: 'site', name: 'Mining Tipper', tab: 'Tipper', plural: 'Mining Tippers', line: 'Highway chassis with a dump body, from the pit to the jetty.',
    models: [['howo', 'Sinotruk HOWO 6x4', ['12.00R20']], ['quester', 'UD Quester CWE 280', ['11.00-20'], { alt: ['11.00R20'] }], ['ranger', 'Hino 500 FM 260 JD Mining', ['11.00-20'], { alt: ['11.00R20'] }], [null, 'Mercedes-Benz Axor 2528', ['325/95R24']]],
    lubes: [DELVAC, DELVAC1, HYD, G90('Gearbox'), G140('Differential'), XHP('Wheel bearings', 'XHP 222 or 223', 'Holds under shock load and water'), CAL('Chassis points', 'champoil-wheel-power-200f'), N150],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, Mobiltrans HD 30 for transmissions, ${STEER}.` },
  { id: 'excavator', group: 'site', name: 'Excavator and Shovel', tab: 'Excavator', plural: 'Excavators and Shovels', line: 'Oil under pressure does the digging. Pins and bushings work in dust and mud.', scene: 'excavator',
    models: [['pc200', 'Komatsu PC200-8'], ['cat320', 'Caterpillar 320'], ['zx200', 'Hitachi Zaxis 200'], ['sany', 'SANY SY210C'], ['pc2000', 'Komatsu PC8000 shovel']],
    lubes: [DELVAC, DELVAC1, HYD, HD('Swing and final drives', 'SAE 30, 50 or 60'), XHP('Swing bearing', 'XHP 223', 'Stays in place in the ring'), XHP('Bucket and boom pins', 'XHP 223 or 462 Moly', 'Moly for the highest loads'), ['drive', 'Track rollers and idlers', 'mobil-delvac-legend-15w-40', 'SAE 15W-40', 'Engine oil, as the guide sets'], N200],
    also: 'Also in our lubricant guide: Mobil Delvac Coolant, Mobil Dynagear 4000 for the swing ring, Mobilith SHC 220 for pins, Champoil Heavy Loader for bushings.' },
  { id: 'dozer', group: 'site', name: 'Bulldozer', tab: 'Bulldozer', plural: 'Bulldozers', line: 'Ripping, pushing and bench preparation, with the undercarriage in the dirt.',
    models: [['d85', 'Komatsu D85PX']],
    lubes: [DELVAC, DELVAC1, HYD, HD('Transmission', 'SAE 30 or 50'), HD('Final drive', 'SAE 50 or 60'), XHP('Blade and ripper pins', 'XHP 223 or 462 Moly', 'Moly for the highest loads'), ['drive', 'Track rollers and idlers', 'mobil-delvac-legend-15w-40', 'SAE 15W-40', 'Engine oil, as the guide sets'], N200],
    also: 'Also in our lubricant guide: Mobil Delvac Coolant, Mobilube XFD 60 for final drives, Mobilux EP 2 and EP 3 for the chassis.' },
  { id: 'loader', group: 'site', name: 'Wheel Loader', tab: 'Loader', plural: 'Wheel Loaders', line: 'Stockpile work, crusher feeding and port handling.', scene: 'loader',
    models: [['wa', 'Komatsu WA500', ['29.5R25', '29.5-25']], [null, 'Komatsu WA470, Caterpillar 966', ['26.5R25']], [null, 'Komatsu WA380', ['23.5R25', '23.5-25']], [null, 'Caterpillar 950', ['23.5R25', '23.5-25']]],
    lubes: [DELVAC, DELVAC1, HYD, HD('Transmission', 'SAE 30 or 50'), G140('Differential and final drive'), XHP('Bucket and lift arm pins', 'XHP 223 or 462 Moly', 'Stays in place under shock load'), EP('Chassis and joints'), N200],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, Mobilith SHC 220 for pins, ${STEER}.` },
  { id: 'grader', group: 'site', name: 'Motor Grader', tab: 'Grader', plural: 'Motor Graders', line: 'Keeps haul roads level and drained.',
    models: [['gd', 'Komatsu GD505A', ['13.00-24', '14.00-24', '17.5R25'], { common: true }], [null, 'Komatsu GD535', ['13.00-24', '14.00-24']], [null, 'Komatsu GD705', ['16.00-24']], [null, 'Caterpillar 140', ['14.00R24', '17.5R25']]],
    lubes: [DELVAC, DELVAC1, ['hydraulic', 'Hydraulics and steering', ...HYD.slice(2)], HD('Transmission', 'SAE 30 or 50'), G140('Differential and final drive'), XHP('Wheel bearings and pins', 'XHP 222 or 462 Moly', 'Holds under shock load and water'), EP('Chassis and joints'), N200],
    also: 'Also in our lubricant guide: Mobil Delvac Coolant, Mobilith SHC 220 for bearings and pins, Mobil Multipurpose ATF for the brakes.' },
  { id: 'roller', group: 'site', name: 'Vibratory Roller', tab: 'Roller', plural: 'Vibratory Rollers', line: 'Compacts the haul road base and embankments.',
    models: [['roller', 'Bomag BW 211 D', ['23.1-26']], [null, 'Hamm 3411', ['23.1-26']], [null, 'Caterpillar CS56', ['23.1-26']], [null, 'Dynapac CA250', ['23.1-26']]],
    lubes: [DELVAC, DELVAC1, ['hydraulic', 'Hydraulics and steering', ...HYD.slice(2)], HD('Transmission', 'SAE 30 or 50'), G140('Differential'), XHP('Bearings and pins', 'XHP 222', 'Holds under vibration and water'), EP('Chassis and joints'), N200],
    also: 'Also in our lubricant guide: Mobil Delvac Coolant, Mobilith SHC 220 for bearings and pins.' },
  { id: 'crane', group: 'site', name: 'Mobile Crane', tab: 'Crane', plural: 'Mobile Cranes', line: 'Maintenance bays, component swaps and laydown yards.',
    models: [['crane', 'Tadano rough terrain crane', ['23.5-25', '29.5-25'], { quote: true }], [null, 'Zoomlion RT55', ['26.5-25'], { quote: true }]],
    lubes: [DELVAC, DELVAC1, HYD, HYD2, HD('Transmission', 'By manual'), XHP('Bearings and pins', 'XHP 222 or 223', 'Holds under shock load and water'), EP('Chassis and joints'), N200],
    also: 'We match the final product and grade to the crane manual before supply.' },
  { id: 'drill', group: 'site', name: 'Mining Drill', tab: 'Drill', plural: 'Mining Drills', line: 'Blasthole rigs on tracks, with a compressor working next to the engine.',
    models: [[null, 'Epiroc SmartROC D65'], [null, 'Sandvik Leopard DI650i'], [null, 'Caterpillar MD6250']],
    lubes: [DELVAC, DELVAC1, HYD, HYD2, HD('Track final drives', 'By manual'), ['compressor', 'Air compressor', 'mobil-rarus-shc-1020', 'Synthetic, grade by manual', 'Oil-injected screw compressors'], XHP('Boom, mast and feed points', 'XHP 222 or 462 Moly', 'Holds under shock load and water'), N200],
    also: 'We match the final product and grade to the drill manual before supply.' },
  { id: 'smelter', group: 'site', name: 'Nickel Smelter Line', tab: 'Smelter', plural: 'the nickel smelter line', line: 'Kiln, furnace and slag car, running day and night in heat and dust.', scene: 'smelter', photo: 's-smelter', models: [],
    lubes: [['grease', 'Kiln support rollers', 'mobilith-shc', 'Mobilith SHC 1500', 'Rotary kiln and slag car bearings'], ['slag', 'Slag car bearings', 'mobilith-shc', 'Mobilith SHC 1500', 'Radiant heat from the slag'], ['drive', 'Kiln gearbox', 'mobil-shc-gear', 'Synthetic gear oil', 'Heavily loaded gearboxes'], ['drive', 'Conveyors and crushers', 'mobilgear-600-xp', 'ISO VG 150 to 460', 'Enclosed industrial gears'], ['motor', 'Electric motors', 'mobil-polyrex-em', 'Polyurea grease', 'Motor and fan bearings'], ['hydraulic', 'Kiln and electrode hydraulics', 'mobil-dte-20-ultra', 'ISO VG 32, 46 or 68', 'Keeps servo valves clean'], ['compressor', 'Air compressors', 'mobil-rarus-shc-1020', 'Synthetic compressor oil', 'Screw and vane compressors']],
    also: 'Also in our lubricant guide: Mobil Pyrotec HFD 46B and Nyvac FR 200D fire-resistant fluids, Mobiltac NC for open gears, Unirex N2 and N3 for motors.' },

  { id: 'truck', group: 'road', name: 'Cargo and Wingbox Truck', tab: 'Cargo Truck', plural: 'Cargo and Wingbox Trucks', line: 'Tronton haulers from the port of Makassar along the Trans-Sulawesi road.', scene: 'truck',
    models: [['ranger', 'Hino 500 FM 260 JD', ['11.00R20']], ['giga', 'Isuzu Giga FVM, FVZ', ['11.00-20'], { alt: ['11.00R20'] }], ['fighter', 'Mitsubishi Fuso Fighter FN 62', ['11.00-20'], { alt: ['11.00R20'] }], [null, 'Mitsubishi Fuso Fighter FN 61', ['10.00-20'], { alt: ['10.00R20'] }]],
    lubes: [DELVAC, DELVAC1, LEGEND, G90('Gearbox'), G140('Differential'), XHP('Wheel bearings', 'XHP 222 or 223', 'Braking heat in the hubs'), CAL('Chassis points', 'champoil-wheel-power-200f'), N150],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, Mobiltrans HD 30 for transmissions, ${STEER}.` },
  { id: 'coach', group: 'road', name: 'Intercity Bus', tab: 'Bus', plural: 'Intercity Buses', line: 'Makassar to Palopo and Morowali, overnight and on schedule.', scene: 'coach',
    models: [['oh1626', 'Mercedes-Benz OH 1626', ['11R22.5']], ['hinobus', 'Hino RK8', ['11R22.5'], { common: true }], [null, 'Hino RK280, RM280', ['11R22.5']], [null, 'Mercedes-Benz O 500 RSD', ['295/80R22.5']], [null, 'Volvo B11R, Scania K410IB', ['295/80R22.5']]],
    lubes: [DELVAC1, DELVAC, ['drive', 'Automatic transmission', 'mobil-delvac-1-atf', 'Synthetic ATF', 'Allison TES-295'], G90('Manual gearbox'), G140('Differential'), XHP('Wheel bearings', 'XHP 222 or 223', 'Braking heat in the hubs'), CAL('Chassis points', 'champoil-wheel-power-200f'), N150],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, ${STEER}.` },
  { id: 'light', group: 'road', name: 'Six-Wheel Truck and Microbus', tab: 'Light Truck and Microbus', plural: 'Six-Wheel Trucks and Microbuses', line: 'Twin rear tires for city freight, tippers and shuttle service.', scene: 'minibus',
    models: [['dutro', 'Hino Dutro 130 and 136', ['7.50-16'], { alt: ['7.50R16'] }], ['canter', 'Fuso Canter FE 74, FE SHDX', ['7.50-16'], { alt: ['7.50R16'] }], ['elf', 'Isuzu Elf NMR', ['7.50-16'], { alt: ['7.50R16'] }], [null, 'Fuso Canter FE 71, Isuzu Elf NLR', ['7.50-15'], { alt: ['7.50R15'] }], [null, 'Isuzu Elf microbus', ['225/75R16']]],
    lubes: [DELVAC, LEGEND, G90('Gearbox'), G140('Differential'), ['grease', 'Wheel bearings', 'mobilgrease-xhp', 'XHP 222', 'Braking heat in the hubs'], CAL('Chassis points', 'champoil-wheel-power-200f'), ['battery', 'Battery', 'gs-astra-maintenance-free', 'Up to N70Z', 'Sealed, no water top-up'], ['battery', 'Battery, option', 'gs-astra-hybrid', 'Up to N70Z', 'Fewer water top-ups']],
    also: `Also in our lubricant guide: Mobil Delvac Coolant, ${STEER}.` },
  { id: 'pickup', group: 'road', name: 'Pickup and Pete-Pete', tab: 'Pickup and Pete-Pete', plural: 'Pickups and Pete-Petes', line: 'Last-mile freight, market runs and city passengers.',
    models: [['l300', 'Mitsubishi L300', ['185R14']], ['carry', 'Suzuki Carry', ['165R13', '175R13']], ['granmax', 'Daihatsu Gran Max', ['175R13', '175R14']]],
    lubes: [['engine', 'Petrol engine', 'car-super-aiop', 'SAE 0W-20 to 10W-40', 'Full synthetic'], ['engine', 'Diesel engine, L300', 'car-delvac-modern', 'SAE 15W-40', 'Synthetic technology'], G90('Gearbox and axle'), ['hydraulic', 'Brakes', 'aspira-brake', 'Brake pads', 'By vehicle model'], EP('Wheel bearings and joints'), ['battery', 'Battery', 'incoe-maintenance-free', 'By vehicle model', 'Sealed, no water top-up'], ['battery', 'Battery, option', 'gs-astra-hybrid', 'By vehicle model', 'Fewer water top-ups']] },
  { id: 'car', group: 'road', name: 'Car, SUV and Double Cab', tab: 'Car and SUV', plural: 'Cars, SUVs and Double Cabs', line: 'Company cars, site double cabs and rental fleets.',
    models: [['innova', 'Toyota Innova Zenix', ['205/65R16', '215/60R17', '225/50R18']], ['hilux', 'Toyota Hilux', ['265/65R17', '265/60R18']], ['fortuner', 'Toyota Fortuner', ['265/65R17', '265/60R18']], ['triton', 'Mitsubishi Triton Ultimate', ['265/60R18']], ['avanza', 'Toyota Avanza', ['185/65R15', '195/60R16']], ['xpander', 'Mitsubishi Xpander', ['195/65R16', '205/55R17']]],
    lubes: [['engine', 'Petrol engine, top range', 'car-m1-ultimate', 'SAE 0W-20, 0W-40', 'Full synthetic'], ['engine', 'Petrol engine', 'car-super-aiop', 'SAE 0W-20 to 10W-40', 'Full synthetic'], ['engine', 'Diesel double cab and SUV', 'car-delvac-modern', 'SAE 15W-40', 'Synthetic technology'], ['drive', 'Automatic transmission', 'car-dexron-vi', 'Dexron-VI', 'Automatic gearboxes'], ['drive', 'CVT', 'car-cvtf', 'CVT fluid', 'Belt and chain CVTs'], ['hydraulic', 'Brakes', 'aspira-brake', 'Brake pads', 'By vehicle model'], ['battery', 'Battery', 'incoe-maintenance-free', 'By vehicle model', 'Sealed, no water top-up']] },
];

const H = (tire, engine, drive, grease, battery, hydraulic) => ({ tire, engine, drive, grease, battery, hydraulic });
export const HOT = {
  howo: H([73, 84], [32, 62], [80, 74], [73, 74], [84, 64], [90, 58]), quester: H([57, 88], [25, 58], [75, 84], [57, 80], [67, 78], [88, 60]), ranger: H([58, 87], [22, 62], [82, 76], [58, 80], [69, 74], [76, 62]),
  giga: H([33, 86], [9, 62], [53, 82], [33, 78], [47, 66]), fighter: H([46, 86], [74, 70], [31, 72], [46, 78], [36, 74]), pc200: H(null, [84, 44], [43, 92], [9, 66], [76, 58], [30, 12]), cat320: H(null, [40, 60], [42, 93], [86, 90], [18, 60], [66, 28]),
  zx200: H(null, [93, 58], [58, 78], [15, 58], [84, 64], [72, 18]), sany: H(null, [92, 50], [57, 86], [6, 74], [82, 60], [46, 8]), pc2000: H(null, [82, 42], [65, 82], [46, 66], [90, 60], [56, 38]), d85: H(null, [60, 42], [38, 80], [87, 72], [28, 46], [74, 34]),
  wa: H([47, 80], [10, 38], [33, 60], [68, 40], [8, 58], [62, 36]), gd: H([56, 78], [92, 46], [93, 62], [72, 66], [84, 44], [60, 44]),
  dutro: H([58, 88], [24, 62], [82, 62], [58, 80], [70, 74]), canter: H([31, 88], [52, 66], [10, 70], [31, 80], [22, 62]), elf: H([57, 86], [66, 64], [38, 66], [57, 78], [46, 66]), hinobus: H([35, 88], [6, 58], [14, 78], [35, 80], [22, 64]),
  l300: H([49, 82], [33, 54], [66, 72], [83, 74], [56, 66], [49, 74]), carry: H([56, 88], [60, 66], [74, 80], [88, 74], [70, 70], [56, 80]), granmax: H([26, 88], [56, 50], [14, 58], [26, 80], [32, 62], [31, 84]),
  innova: H([59, 82], [22, 30], [40, 66], null, [34, 27], [59, 75]), hilux: H([53, 84], [20, 30], [44, 62], null, [32, 24], [53, 76]), fortuner: H([26, 86], [62, 26], [44, 62], null, [48, 34], [24, 78]), avanza: H([53, 82], [80, 38], [64, 62], null, [70, 32], [53, 74]), xpander: H([51, 82], [20, 32], [36, 58], null, [32, 28], [51, 74]), triton: H([49, 84], [72, 28], [38, 58], null, [60, 28], [49, 76]),
};
