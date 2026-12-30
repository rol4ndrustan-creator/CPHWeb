// Aspira (Astra Otoparts) for shops: car batteries, car and truck parts, commercial tyres.
// Source: the Aspira price list for CPH, effective 1 September 2026 (src-aspira-pl-2026).
// Only the product range is used: vehicle model, OE number and Aspira SKU per line, battery
// capacities, and the feature icons on the category posters. Prices and box quantities are NOT
// copied (CPH confirms prices per order on WhatsApp). parts.json is read from the PDF tables.
const T = (en, id, zh) => ({ en, id, zh });
const parts = require('./parts.json');

const SOURCE = 'src-aspira-pl-2026';
const IMG = 'retail/aspira';

// One entry per category as printed in the price list. `what` is a plain description of the part,
// `features` are the icons on the category poster.
const CATS = {
  'oil-filter': { name: T('Oil filter', 'Filter oli', '机油滤清器'), what: T('Catches dirt in the engine oil.', 'Menyaring kotoran di oli mesin.', '过滤机油中的杂质。') },
  'air-filter': { name: T('Air filter', 'Filter udara', '空气滤清器'), what: T('Cleans the air going into the engine.', 'Menyaring udara yang masuk ke mesin.', '过滤进入发动机的空气。') },
  'fuel-filter': { name: T('Fuel filter', 'Filter bahan bakar', '燃油滤清器'), what: T('Cleans the fuel before it reaches the engine.', 'Menyaring bahan bakar sebelum masuk ke mesin.', '燃油进入发动机前进行过滤。') },
  'cabin-filter': { name: T('Cabin air filter', 'Filter kabin', '空调滤清器'), what: T('Cleans the air that the AC blows into the cabin.', 'Menyaring udara AC yang masuk ke kabin.', '过滤空调送入车厢的空气。') },
  'brake-pad': { name: T('Brake pads (disc)', 'Kampas rem cakram', '刹车片（盘式）'), what: T('Front disc brakes on most cars.', 'Untuk rem cakram, biasanya roda depan.', '用于盘式制动器，多为前轮。') },
  'brake-shoe': { name: T('Brake shoes (drum)', 'Kampas rem tromol', '刹车蹄（鼓式）'), what: T('Drum brakes, usually the rear wheels.', 'Untuk rem tromol, biasanya roda belakang.', '用于鼓式制动器，多为后轮。') },
  'brake-lining': { name: T('Brake lining (truck)', 'Kampas rem lining', '刹车衬片（卡车）'), what: T('Lining for truck drum brakes.', 'Lining untuk rem tromol truk.', '卡车鼓式制动器衬片。') },
  'brake-fluid': { name: T('Brake fluid', 'Minyak rem', '刹车油'), what: T('DOT 3 brake fluid.', 'Minyak rem DOT 3.', 'DOT 3 刹车油。') },
  'gasket-graphite': { name: T('Head gasket, graphite', 'Paking head graphite', '缸垫（石墨）'), what: T('Seals the cylinder head to the engine block.', 'Menyekat kepala silinder dengan blok mesin.', '密封缸盖与缸体。') },
  'gasket-na': { name: T('Head gasket, non-asbestos', 'Paking head non asbes', '缸垫（无石棉）'), what: T('Seals the cylinder head to the engine block.', 'Menyekat kepala silinder dengan blok mesin.', '密封缸盖与缸体。') },
  'engine-mount': { name: T('Engine mounting', 'Engine mounting', '发动机支架'), what: T('Holds the engine and absorbs its vibration.', 'Menopang mesin dan meredam getarannya.', '支撑发动机并吸收振动。') },
  'fan-belt': { name: T('Fan belt (rib)', 'Tali kipas (fan belt rib)', '多楔带'), what: T('Drives the alternator, AC and power steering.', 'Memutar alternator, AC dan power steering.', '驱动发电机、空调和助力转向。') },
  'cross-joint': { name: T('Cross joint', 'Cross joint (joint kopel)', '十字轴'), what: T('Joins the propeller shaft on rear-wheel-drive cars and trucks.', 'Sambungan as kopel pada mobil dan truk penggerak roda belakang.', '后驱车辆和卡车传动轴的连接件。') },
  'trans-mount': { name: T('Transmission mounting', 'Trans mounting', '变速箱支架'), what: T('Holds the gearbox.', 'Menopang transmisi.', '支撑变速箱。') },
  hanger: { name: T('Propeller shaft rubber hanger', 'Rubber hanger kopel', '传动轴吊胶'), what: T('Holds the propeller shaft under the car.', 'Menahan as kopel di bawah mobil.', '在车底吊挂传动轴。') },
  'center-bearing': { name: T('Center bearing', 'Center bearing', '中间轴承'), what: T('Supports a two-piece propeller shaft in the middle.', 'Menopang as kopel dua bagian di tengahnya.', '支撑两段式传动轴的中部。') },
  clutch: { name: T('Clutch disc and cover', 'Kampas kopling dan dekrup', '离合器片与压盘'), what: T('Connects the engine to the manual gearbox.', 'Menghubungkan mesin ke transmisi manual.', '连接发动机与手动变速箱。') },
  'torque-rod': { name: T('Torque rod bush', 'Bush torque rod', '推力杆衬套'), what: T('Bush for the truck axle torque rod.', 'Bush untuk torque rod gardan truk.', '卡车车桥推力杆衬套。') },
  'tie-rod': { name: T('Tie rod end', 'Tie rod', '转向横拉杆球头'), what: T('Links the steering to each front wheel.', 'Menghubungkan kemudi ke roda depan.', '连接转向机与前轮。') },
  'rack-end': { name: T('Rack end', 'Rack end', '转向横拉杆内球头'), what: T('Inner joint of the steering rack.', 'Sambungan dalam pada steering rack.', '转向齿条的内球头。') },
  'drag-link': { name: T('Drag link', 'Drag link', '直拉杆'), what: T('Steering link on trucks and older 4×4s.', 'Batang kemudi pada truk dan 4×4 lama.', '卡车和老款四驱车的转向拉杆。') },
  'ball-joint': { name: T('Ball joint', 'Ball joint', '球头'), what: T('Pivot between the suspension arm and the wheel hub.', 'Engsel antara lengan suspensi dan roda.', '悬架摆臂与轮毂之间的球铰。') },
  'lower-arm': { name: T('Lower arm assy', 'Lower arm assy', '下摆臂总成'), what: T('Lower suspension arm, complete.', 'Lengan suspensi bawah, satu set.', '下悬架摆臂总成。') },
  'upper-arm': { name: T('Upper arm assy', 'Upper arm assy', '上摆臂总成'), what: T('Upper suspension arm, complete.', 'Lengan suspensi atas, satu set.', '上悬架摆臂总成。') },
  'bush-arm': { name: T('Arm bush', 'Bush arm shaft', '摆臂衬套'), what: T('Rubber bush in the suspension arm.', 'Bush karet pada lengan suspensi.', '悬架摆臂橡胶衬套。') },
  'stabilizer-link': { name: T('Stabilizer link', 'Stabilizer link', '稳定杆连杆'), what: T('Connects the anti-roll bar to the suspension.', 'Menghubungkan stabilizer ke suspensi.', '连接稳定杆与悬架。') },
  'shock-support': { name: T('Shock absorber support', 'Support shock absorber', '减震器顶座'), what: T('Top mount of the front shock absorber.', 'Dudukan atas shock absorber depan.', '前减震器顶座。') },
  cartridge: { name: T('Shock absorber cartridge', 'Cartridge shock absorber', '减震器芯'), what: T('Insert for a strut that takes a cartridge.', 'Isi untuk strut yang memakai cartridge.', '可更换芯式减震器的内芯。') },
  shock: { name: T('Shock absorber', 'Shock absorber', '减震器'), what: T('Damps the bounce of the springs.', 'Meredam pantulan per.', '抑制弹簧的回弹。') },
  wiper: { name: T('Wiper blade', 'Wiper blade', '雨刮片'), what: T('Conventional hook-type blades from 14 to 24 inches.', 'Wiper konvensional tipe hook, 14 sampai 24 inci.', '传统钩式雨刮片，14 至 24 英寸。') },
  'stay-damper': { name: T('Stay damper', 'Stay damper', '尾门撑杆'), what: T('Gas strut that holds up the tailgate or bonnet.', 'Penahan pintu belakang atau kap mesin.', '支撑尾门或发动机盖的气弹簧。') },
  'wheel-bearing': { name: T('Wheel bearing', 'Wheel bearing', '轮毂轴承'), what: T('Lets the wheel turn smoothly on its hub.', 'Agar roda berputar halus pada porosnya.', '让车轮在轮毂上平顺转动。') },
  bulb: { name: T('Standard bulbs', 'Bohlam standar', '标准灯泡'), what: T('Indicator, brake, tail and accessory bulbs, 12 V and 24 V.', 'Bohlam sein, rem, senja dan aksesori, 12 V dan 24 V.', '转向、刹车、示宽及附件灯泡，12 V 与 24 V。') },
  'bulb-halogen': { name: T('Halogen headlight bulbs', 'Bohlam halogen', '卤素大灯灯泡'), what: T('H4 P43T headlight bulbs.', 'Bohlam lampu depan H4 P43T.', 'H4 P43T 大灯灯泡。') },
  horn: { name: T('Horn', 'Klakson', '喇叭'), what: T('Disc and snail types.', 'Tipe disc dan snail.', '盘式和蜗牛式。') },
  tire: { name: T('Tyres and packages', 'Ban dan paket ban', '轮胎及套装'), what: T('Light truck and pickup tyres, also as tyre, tube and flap packages.', 'Ban truk ringan dan pick-up, juga paket ban luar, ban dalam dan ban perut.', '轻卡与皮卡轮胎，也有外胎、内胎和垫带套装。') },
  tube: { name: T('Tubes and flaps', 'Ban dalam dan ban perut', '内胎与垫带'), what: T('Butyl inner tubes and flaps for truck tyres.', 'Ban dalam butyl dan ban perut untuk ban truk.', '卡车轮胎丁基内胎与垫带。') },
};

// Poster feature icons, per poster.
const F = {
  oilFuel: [
    T('Anti-drain back system', 'Anti-drain back system', '防回流系统'), T('Bypass valve system', 'Bypass valve system', '旁通阀系统'),
    T('Filter paper with overlap stitching', 'Filter paper sistem jahit overlap', '滤纸叠缝工艺'), T('OEM specification', 'Spesifikasi OEM', 'OEM 规格'),
    T('Quality paper', 'Kertas berkualitas', '优质滤纸'), T('Precise O-ring', 'O-ring presisi', '精密 O 形圈'), T('Steel cover', 'Cover baja', '钢制外壳'),
  ],
  air: [
    T('Quality paper joined with a double knit or a metal clip', 'Paper berkualitas dengan sambungan model double knit atau clip metal', '优质滤纸，双针织或金属夹接缝'),
    T('Outer or inner cover made of perforated or expanded plate', 'Cover luar atau dalam dari perforating plate atau expander plate', '内外护网采用冲孔板或拉伸网'),
    T('End plate made of rust-resistant steel', 'End plate dari besi tahan karat', '端板采用防锈钢材'),
  ],
  cabin: [T('Maximum protection', 'Proteksi maksimal', '最大防护'), T('Maximum airflow', 'Embusan maksimal', '最大风量'), T('Easy to fit', 'Mudah dipasang', '安装简便')],
  brake: [T('Firm and responsive', 'Pakem dan responsif', '制动有力、响应灵敏'), T('No squeal', 'Tidak berdecit', '无异响'), T('Lasts longer', 'Lebih awet', '更耐用')],
  fluid: [
    T('Boiling point up to 255 °C', 'Titik didih mencapai 255 °C', '沸点高达 255 °C'), T('Does not damage wheel cylinder rubber', 'Tidak merusak karet wheel cylinder', '不损伤轮缸橡胶件'),
    T('Available in red and clear', 'Tersedia dalam warna merah dan clear', '有红色和透明两种'), T('OEM specification, passes standard tests', 'Spesifikasi OEM dan lulus uji standar', 'OEM 规格，通过标准测试'),
    T('Protects the whole brake system', 'Proteksi di seluruh bagian brake system', '保护整个制动系统'),
  ],
  gasket: [T('Withstands load', 'Mampu menahan beban', '耐受负荷'), T('Prevents leaks', 'Mampu mencegah kebocoran', '防止泄漏'), T('Copes with temperature changes', 'Mampu beradaptasi terhadap perubahan temperatur', '适应温度变化'), T('Resists chemicals', 'Tahan terhadap bahan kimia', '耐化学品')],
  belt: [T('Resists oil and heat', 'Tahan oli dan panas', '耐油耐热'), T('Environmentally friendly', 'Ramah lingkungan', '环保'), T('Lasts longer', 'Penggunaan lebih lama', '使用寿命更长')],
  cross: [
    T('Hardness test: cap, cross body and rollers are hardness-tested so they last.', 'Hardness test: cap, cross body dan roller melalui tes kekerasan sehingga awet.', '硬度测试：轴承杯、十字轴体和滚针经硬度测试，经久耐用。'),
    T('Roughness test: very smooth finish, so no noise and no vibration.', 'Roughness test: hasil sangat halus sehingga tidak berisik dan tidak bergetar.', '粗糙度测试：表面极其光滑，无噪音、无振动。'),
    T('Grease nipple: for regreasing the rollers and cross body.', 'Nipple dan grease: nipple untuk isi ulang grease yang melumasi roller dan cross body.', '注脂嘴：可补充润滑脂，润滑滚针与十字轴体。'),
  ],
  steer: [T('Quality carbon steel', 'Baja karbon berkualitas', '优质碳钢'), T('Heat treated, so it lasts', 'Melalui proses heat treatment sehingga awet dan tahan lama', '经热处理，经久耐用')],
  shock: [
    T('Chrome-plated piston rod: protection against rust and corrosion', 'Chrome plating piston rod: perlindungan maksimal terhadap karat dan korosi', '镀铬活塞杆：防锈防腐'),
    T('Original-equipment oil seal (NOK): seals without leaks', 'Original equipment oil seal (NOK): menyekat dengan sempurna agar tidak bocor', '原厂级油封（NOK）：密封不漏油'),
    T('Seamless tube: the piston moves smoothly', 'Seamless tube: piston bergerak lancar tanpa hambatan', '无缝管：活塞运动顺畅'),
  ],
  wiper: [T('Low noise', 'Tidak berisik', '低噪音'), T('Easy to fit', 'Pemasangan mudah', '安装简便'), T('Aerodynamic design', 'Desain aerodinamis', '空气动力学设计')],
  bulb: [T('Strong tube and filament', 'Desain tabung dan filamen kuat', '灯管与灯丝坚固'), T('Made with precision', 'Dibuat dengan presisi', '精密制造'), T('Brighter light', 'Menghasilkan cahaya lebih terang', '光线更亮'), T('12 V H4 P43T: 60/55 W for everyday use, 100/90 W for special use', '12 V H4 P43T: 60/55 W untuk pemakaian sehari-hari, 100/90 W untuk pemakaian khusus', '12 V H4 P43T：60/55 W 日常使用，100/90 W 特殊用途')],
  horn: [
    T('Disc type: a soft, elegant sound that carries far', 'Tipe disc: suara lembut dan elegan hingga jarak jauh', '盘式：声音柔和优雅，传得远'),
    T('Snail type: a loud, focused sound that carries far', 'Tipe snail: suara keras dan terfokus hingga jarak jauh', '蜗牛式：声音响亮集中，传得远'),
    T('No relay needed', 'Tidak perlu menggunakan relay', '无需继电器'), T('High durability', 'Tingkat durabilitas tinggi', '高耐久'), T('Low power use', 'Konsumsi daya rendah', '低功耗'),
    T('Splash resistant', 'Tahan percikan air', '防溅水'), T('Rust resistant', 'Antikarat', '防锈'),
  ],
};

// Pages: one per group. `posters` are the category posters (zoom viewer).
const GROUPS = [
  { slug: 'filters', name: T('Filters', 'Filter', '滤清器'), cats: ['oil-filter', 'air-filter', 'fuel-filter', 'cabin-filter'], img: `${IMG}/oil-filter`, posters: ['oil-filter', 'air-filter', 'fuel-filter', 'cabin-filter'], features: { 'oil-filter': F.oilFuel, 'fuel-filter': F.oilFuel, 'air-filter': F.air, 'cabin-filter': F.cabin } },
  { slug: 'brakes', name: T('Brakes', 'Rem', '制动系统'), cats: ['brake-pad', 'brake-shoe', 'brake-lining', 'brake-fluid'], img: `${IMG}/brake`, posters: ['brake', 'brake-fluid'], features: { 'brake-pad': F.brake, 'brake-shoe': F.brake, 'brake-fluid': F.fluid } },
  { slug: 'engine', name: T('Engine parts', 'Komponen mesin', '发动机部件'), cats: ['gasket-graphite', 'gasket-na', 'engine-mount', 'fan-belt'], img: `${IMG}/gasket`, posters: ['gasket', 'fan-belt'], features: { 'gasket-graphite': F.gasket, 'gasket-na': F.gasket, 'fan-belt': F.belt } },
  { slug: 'drivetrain', name: T('Drivetrain', 'Penggerak', '传动系统'), cats: ['cross-joint', 'center-bearing', 'hanger', 'trans-mount', 'clutch', 'torque-rod'], img: `${IMG}/cross-joint`, posters: ['cross-joint'], features: { 'cross-joint': F.cross } },
  { slug: 'steering', name: T('Steering', 'Kemudi', '转向系统'), cats: ['tie-rod', 'rack-end', 'drag-link'], img: `${IMG}/steering`, posters: ['steering'], features: { 'tie-rod': F.steer, 'rack-end': F.steer, 'drag-link': F.steer } },
  { slug: 'suspension', name: T('Suspension', 'Suspensi', '悬架'), cats: ['shock', 'cartridge', 'shock-support', 'ball-joint', 'lower-arm', 'upper-arm', 'bush-arm', 'stabilizer-link'], img: `${IMG}/shock`, posters: ['shock'], features: { shock: F.shock } },
  { slug: 'body-electrical', name: T('Wipers, lamps and horns', 'Wiper, lampu dan klakson', '雨刮、灯泡与喇叭'), cats: ['wiper', 'bulb-halogen', 'bulb', 'horn', 'stay-damper', 'wheel-bearing'], img: `${IMG}/wiper`, posters: ['wiper', 'bulb', 'horn'], features: { wiper: F.wiper, 'bulb-halogen': F.bulb, horn: F.horn } },
  { slug: 'tyres', name: T('Truck tires and tubes', 'Ban truk dan ban dalam', '卡车轮胎与内胎'), cats: ['tire', 'tube'], img: `${IMG}/sheet/tire`, posters: ['tire'], features: {} },
];

// Batteries: one table per type with the vehicles the price list names, and which of the three
// ranges (Premium, Hybrid, Maintenance Free) carry it. Vehicle text is from the price list,
// written in normal case; the SKU is Aspira's (11-ASPR / 11-ASHY / 11-ASMF + type).
const BAT_RANGES = {
  premium: { code: 'ASPR', name: 'Aspira Premium', tag: T('Conventional', 'Konvensional', '传统型') },
  hybrid: { code: 'ASHY', name: 'Aspira Hybrid', tag: T('Low maintenance', 'Minim perawatan', '低维护') },
  mf: { code: 'ASMF', name: 'Aspira Maintenance Free', tag: T('No topping up', 'Tanpa tambah air aki', '免补水') },
};
const BAT = [
  ['NS40', 32, ['premium', 'hybrid'], 'Avanza, Xenia, Rush, Terios'],
  ['NS40L', 32, ['premium', 'hybrid'], 'Agya, Calya, Corolla Altis, Hilux, Ayla, Sigra, Sirion, Honda City, Jazz, Brio, Mobilio'],
  ['NS40Z', 35, ['premium', 'hybrid', 'mf'], 'Avanza, Xenia, Rush, Terios, APV'],
  ['NS40ZL', 35, ['premium', 'hybrid', 'mf'], 'Agya, Calya, Corolla Altis, Hilux, Ayla, Sigra, Sirion, Honda City, Jazz, Brio, Mobilio'],
  ['NS60', 45, ['premium', 'hybrid', 'mf'], 'Avanza, Rush, Xenia, Atoz, Katana, Starlet'],
  ['NS60L', 45, ['premium', 'hybrid', 'mf'], 'Corolla series, Corolla Altis, Charade, Travera, City, Karimun Estilo, Karimun, Baleno, Mazda Capella, Datsun Go, Neo Suny, Livina, Evalia'],
  ['NS60LS', 45, ['premium', 'hybrid', 'mf'], 'Yaris, Civic, CR-V, Accord, Limo'],
  ['N50', 50, ['premium', 'hybrid'], 'Kijang, Colt Diesel 110/125 PS, Fuso'],
  ['N50Z', 60, ['premium', 'hybrid'], 'New Dyna, Isuzu Elf 95, Mitsubishi Colt Diesel, Fuso, Hyundai H1, Nissan Terrano'],
  ['NS70', 65, ['premium', 'hybrid'], 'Panther series, Elf NKR 66, Borneo (F series), L-300 (D) series, E-2000 (D), Coupe, Grandeur, Santa Fe, Bus FB, FF / FL 172 NA, Ranger, Kijang (D), Chevrolet Trooper, Hino Bus FB, Hino Dutro truck, Hino truck FM, Isuzu MU-X, Isuzu Elf NKR 66, Isuzu Panther, Elf NKR 58, Bison, Colt Diesel (FE series), Fuso truck, Bus BM155L, Escape, Kijang Grand, Dyna 200 (new)'],
  ['N70', 70, ['premium', 'hybrid'], 'Mitsubishi Kuda series (diesel), L-200 (double cabin), L-200 (super pick-up), L-300 series (diesel), Komatsu excavator PC 100F-6'],
  ['N70Z', 75, ['premium', 'hybrid'], 'Isuzu Elf, MU-X, Mitsubishi L-300'],
  ['55D23L', 60, ['premium', 'mf'], 'Fortuner 08-12 AT (petrol), Kijang Innova 04-15 AT (petrol), Alphard, Camry, Escudo, Grand Vitara, Juke, X-Trail, Serena, Teana'],
  ['80D26L', 68, ['premium', 'mf'], 'Fortuner 08-12 MT/AT (diesel), Kijang Innova 04-15 MT/AT (diesel), Pajero Sport Exceed 09-15 MT/AT (diesel), Biante, Lexus'],
  ['95D31L', 80, ['premium', 'mf'], 'Fortuner VNT 13-15 MT/AT (diesel), Pajero Sport and New Pajero, Sport Dakar 12-on MT/AT (diesel), H1, Santa Fe, Ranger'],
  ['LN2', 62, ['mf'], 'Innova Reborn petrol (2015-2024), Fortuner SRZ petrol (2016-on)'],
  ['LN3', 80, ['mf'], 'Innova Reborn diesel (2015-on), Fortuner VRZ diesel (2016-on)'],
  ['N100', 100, ['premium'], 'Dyna/Rhino, Isuzu Elf, Taft series/Rocky, Nissan logging truck, Mazda T-3000/7000, Mitsubishi bus, Volvo N-10, Komatsu excavator PC 200, Hino bus'],
  ['N120', 120, ['premium'], 'Mazda T3000/T7000 truck, Mitsubishi bus/truck 220 PS, Nissan logging truck (diesel), Toyota truck DA, Volvo truck N-10, Nissan Cabal truck'],
  ['N150', 150, ['premium'], 'Komatsu excavator PC2300 and PC400, dozer D85ESS and D68ESS, grader GD511A-1, Mercedes-Benz truck/bus 508, 911/914/917/OH/GF/OF, Volvo'],
  ['N200', 200, ['premium'], 'Mercedes-Benz truck OH, genset, tractor, boats, Komatsu dump truck 785, solar panel'],
].map(([type, ah, ranges, apps]) => ({ type, ah, ranges, apps, skus: ranges.map((r) => `11-${BAT_RANGES[r].code}-${type}`) }));

const BAT_FEATURES = {
  conventional: [T('Quick start, long life', 'Quick start long life', '快速启动，经久耐用'), T('Always at full performance', 'Performa selalu maksimal', '性能始终出色'), T('Indonesian National Standard (SNI)', 'Standar Nasional Indonesia (SNI)', '印尼国家标准（SNI）'), T('Astra quality guarantee', 'Garansi kualitas Astra', 'Astra 品质保证')],
  mf: [T('Ready to use: fit it straight away, no preparation', 'Ready to use: dapat langsung dipakai tanpa persiapan tambahan', '即装即用：无需额外准备'), T('Maintenance free: no checking or topping up the water', 'Maintenance free: tidak memerlukan pengecekan dan penambahan air aki', '免维护：无需检查或补水'), T('High cranking ampere: steady, reliable starter power in all conditions', 'High cranking ampere: kinerja listrik starter yang stabil dan andal dalam berbagai kondisi', '高启动电流：各种条件下启动稳定可靠')],
};

// Check the data once at load: every part line has a category, a SKU and is in a group.
const inGroup = new Set(GROUPS.flatMap((g) => g.cats));
parts.forEach((p) => {
  if (!CATS[p.c]) throw new Error(`aspira/parts.json: unknown category ${p.c}`);
  if (!inGroup.has(p.c)) throw new Error(`aspira: category ${p.c} is in no group`);
  if (!p.s) throw new Error(`aspira/parts.json: line without SKU in ${p.c}`);
});

module.exports = { SOURCE, SOURCE_IDS: { pricelist: SOURCE }, IMG, CATS, GROUPS, parts, BAT, BAT_RANGES, BAT_FEATURES, HERO: `${IMG}/battery`, brand: 'Aspira' };
