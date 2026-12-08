// Mobil passenger-car and light-diesel range as CPH supplies it to shops, from the
// ExxonMobil 4W product presentation 2026 (src-mobil-4w-2026). `page` is the slide number.
// Specs, approvals, claims and their test basis are copied from the slides, nothing added.
// Images are cut from the same slides (src/assets/img/retail/mobil-1/bottle/).
const T = (en, id, zh) => ({ en, id, zh });

const FAMILIES = {
  'm1-ultimate': { name: 'Mobil 1 Triple Action Power+', sub: T('Ultimate Full Synthetic', 'Ultimate Full Synthetic', 'Ultimate 全合成'), tone: 'gold', img: 'mobil-1-ultimate' },
  'm1-advanced': { name: 'Mobil 1 Triple Action Power', sub: T('Advanced Full Synthetic', 'Advanced Full Synthetic', 'Advanced 全合成'), tone: 'silver', img: 'mobil-1-advanced' },
  'super-aiop': { name: 'Mobil Super All-In-One Protection', sub: T('Full synthetic', 'Full synthetic', '全合成'), tone: 'steel', img: 'super-aiop' },
  'super-eco': { name: 'Mobil Super All-In-One Protection Eco Car', sub: T('Full synthetic for LCGC', 'Full synthetic untuk LCGC', '面向 LCGC 的全合成'), tone: 'green', img: 'super-eco' },
  'super-ff': { name: 'Mobil Super Friction Fighter', sub: T('Synthetic technology', 'Synthetic technology', '合成技术'), tone: 'blue', img: 'super-ff' },
  special: { name: 'Mobil Special', sub: T('Mineral', 'Mineral', '矿物油'), tone: 'red', img: 'special' },
  'delvac-1': { name: 'Mobil Delvac 1', sub: T('Advanced Full Synthetic diesel oil', 'Oli diesel Advanced Full Synthetic', 'Advanced 全合成柴油机油'), tone: 'black', img: 'delvac-1' },
  'delvac-modern': { name: 'Mobil Delvac Modern', sub: T('Synthetic technology diesel oil', 'Oli diesel synthetic technology', '合成技术柴油机油'), tone: 'navy', img: 'delvac-modern' },
  gear: { name: 'Mobilube and Mobil ATF', sub: T('Transmission fluids', 'Cairan transmisi', '变速箱油'), tone: 'steel', img: 'mobilube-hd' },
};

const TRIPLE_PLUS = [
  T('Performance: a strong engine that lasts.', 'Performa: mesin bertenaga dan tahan lama.', '性能：动力强劲，经久耐用。'),
  T('Protection: 30 times more effective high-temperature protection.', 'Proteksi: perlindungan suhu tinggi 30 kali lebih efektif.', '保护：高温保护效果提升 30 倍。'),
  T('Clean: prevents 99.9% of harmful acid contaminants that damage the engine.', 'Bersih: mencegah 99,9% kontaminan asam berbahaya yang merusak mesin.', '清洁：可防止 99.9% 损害发动机的有害酸性污染物。'),
  T('Plus: better engine efficiency and 20% better fuel economy.', 'Plus: efisiensi mesin meningkat dan bahan bakar 20% lebih hemat.', '加强：发动机效率提升，燃油经济性提高 20%。'),
];
const TRIPLE = [
  T('Performance: keeps the engine feeling new.', 'Performa: menjaga mesin terasa baru.', '性能：让发动机保持如新。'),
  T('Protection: 10 times the high-temperature protection.', 'Proteksi: 10 kali tahan suhu tinggi.', '保护：10 倍耐高温保护。'),
  T('Clean: fights deposits with active cleaning agents.', 'Bersih: melawan endapan kotoran dengan bahan pembersih aktif.', '清洁：活性清洁成分对抗积碳沉积。'),
];
const HEAT = T('Heat Activated Anti-Wear Molecule: protection that increases as the engine gets hotter.', 'Heat Activated Anti-Wear Molecule: perlindungan maksimal saat suhu mesin makin panas.', 'Heat Activated 热激活抗磨分子：发动机温度越高，保护越强。');
const FF = T('Friction Fighter technology for extra engine protection.', 'Teknologi Friction Fighter untuk perlindungan ekstra pada mesin.', 'Friction Fighter 技术，为发动机提供额外保护。');

const C = {
  ht30: { value: '30×', label: T('High-temperature protection', 'Perlindungan suhu tinggi', '高温保护'), basis: T('Sequence IIIH, compared with the industry standard limit.', 'Sequence IIIH, dibandingkan dengan batas standar industri.', '依据 Sequence IIIH，与行业标准限值相比。') },
  acid: { value: T('99.9%', '99,9%', '99.9%'), label: T('Harmful acid contaminants prevented', 'Kontaminan asam berbahaya dicegah', '有害酸性污染物防护'), basis: T('Oil changed every 25,000 km on certain vehicle models in the United States, 2024 to 2025.', 'Interval ganti oli 25.000 km pada model kendaraan tertentu di Amerika Serikat, 2024 hingga 2025.', '基于 2024 至 2025 年美国部分车型每 25,000 公里换油的数据。') },
  fe20: { value: '20%', label: T('Better fuel economy', 'Bahan bakar lebih hemat', '燃油经济性提升'), basis: T('Sequence VIE, against the previous-generation industry standard.', 'Sequence VIE, terhadap standar industri generasi sebelumnya.', '依据 Sequence VIE，与上一代行业标准相比。') },
  ht10: { value: '10×', label: T('High-temperature protection', 'Tahan suhu tinggi', '耐高温保护'), basis: T('Sequence IIIH, compared with the industry standard limit.', 'Sequence IIIH, dibandingkan dengan batas standar industri.', '依据 Sequence IIIH，与行业标准限值相比。') },
  y20: { value: T('20 years', '20 tahun', '20 年'), label: T('Proven protection', 'Perlindungan terbukti', '经验证的保护'), basis: T('US field trial under controlled testing with routine oil changes; 20 years based on 16,000 km of driving a year. Results vary with engine design, fuel, temperature and driving.', 'Uji lapangan di AS dalam kondisi terkontrol dengan ganti oli rutin; 20 tahun didasarkan pada jarak berkendara 16.000 km per tahun. Hasil bervariasi menurut desain mesin, bahan bakar, suhu dan cara berkendara.', '美国受控条件下的实地测试，按时换油；20 年按每年行驶 16,000 公里计算。实际效果因发动机设计、燃油、温度和驾驶条件而异。') },
  fe10: { value: '10%', label: T('Fuel economy, up to', 'Hemat bahan bakar, hingga', '燃油经济性，最高'), basis: T('Sequence VIE results against the API SQ engine test requirement (SAE 0W-20).', 'Hasil uji Sequence VIE terhadap persyaratan uji mesin API SQ (SAE 0W-20).', 'Sequence VIE 测试结果，对比 API SQ 发动机测试要求（SAE 0W-20）。') },
  fe5: { value: '5%', label: T('Fuel economy improvement', 'Peningkatan efisiensi bahan bakar', '燃油经济性提升'), basis: T('Sequence VIE results against the API SQ engine test requirement.', 'Hasil uji Sequence VIE terhadap persyaratan uji mesin API SQ.', 'Sequence VIE 测试结果，对比 API SQ 发动机测试要求。') },
};

const products = [
  // ---------------------------------------------------------------- Mobil 1
  { slug: 'm1-0w20', family: 'm1-ultimate', tier: 'flagship', kind: 'engine', base: 'full', visc: '0W-20', fuel: ['petrol', 'diesel', 'hybrid'], pack: ['1 L', '4 L'],
    api: ['API SQ', 'API SP', 'API SN', 'ILSAC GF-7A', 'ACEA C5'], oem: ['Chrysler MS-6359', 'Ford WSS-M2C962-A1', 'FIAT 9.55535-CR1'],
    points: TRIPLE_PLUS, claims: [C.ht30, C.acid, C.fe20], source: { page: 7 } },
  { slug: 'm1-0w40', family: 'm1-ultimate', tier: 'flagship', kind: 'engine', base: 'full', visc: '0W-40', fuel: ['petrol', 'diesel', 'hybrid'], pack: ['1 L', '4 L'],
    api: ['API SQ', 'API SP', 'API CF', 'ACEA A3/B4'], oem: ['FIAT 9.55535-M2', 'MB-Approval 229.3', 'MB-Approval 229.5', 'VW 502 00 / 505 00', 'Porsche A40', 'Nissan Genuine Performance'],
    points: TRIPLE_PLUS, claims: [C.ht30, C.acid, C.fe20], source: { page: 7 } },
  { slug: 'm1-5w30', family: 'm1-advanced', tier: 'flagship', kind: 'engine', base: 'full', visc: '5W-30', fuel: ['petrol', 'diesel', 'hybrid'], pack: ['1 L', '4 L'],
    api: ['API SQ', 'API SP', 'API SN', 'ILSAC GF-7A', 'ACEA A5/B5', 'ACEA C2'], oem: ['Chrysler MS-6359', 'Chrysler MS-13340', 'FIAT 9.55535-CR1', 'Ford WSS-M2C961-A1', 'Ford WSS-M2C929-A', 'Ford WSS-M2C946-A', 'Ford WSS-M2C946-B1', 'Honda/Acura HTO-06'],
    points: TRIPLE, claims: [C.ht10], source: { page: 8 } },
  { slug: 'm1-5w50', family: 'm1-advanced', tier: 'flagship', kind: 'engine', base: 'full', visc: '5W-50', fuel: ['petrol', 'diesel'], pack: ['1 L', '4 L'],
    api: ['API SQ', 'API SP', 'API SN', 'API CF', 'ACEA A3/B4'], oem: ['MB-Approval 229.3', 'Lexus LFA Service Fill', 'FIAT 9.55535-M2'],
    points: TRIPLE, claims: [C.ht10], source: { page: 8 } },
  // ---------------------------------------------------------------- Mobil Super
  { slug: 'aiop-0w20', family: 'super-aiop', tier: 'premium', kind: 'engine', base: 'full', visc: '0W-20', fuel: ['petrol', 'hybrid'], pack: ['1 L', '4 L'], img: 'aiop-0w20',
    api: ['API SQ', 'API SP', 'API SN Plus', 'ILSAC GF-7A'], oem: ['Ford WSS-M2C972-A1'], points: [HEAT], claims: [C.y20, C.fe10], source: { page: 12 } },
  { slug: 'aiop-5w30', family: 'super-aiop', tier: 'premium', kind: 'engine', base: 'full', visc: '5W-30', fuel: ['petrol', 'hybrid', 'diesel'], pack: ['1 L', '4 L'], img: 'aiop-5w30',
    api: ['API SQ', 'API SP', 'API CF', 'ILSAC GF-7A'], oem: ['Ford WSS-M2C961-A1'], points: [HEAT], claims: [C.y20, C.fe5], source: { page: 16 } },
  { slug: 'aiop-5w40', family: 'super-aiop', tier: 'premium', kind: 'engine', base: 'full', visc: '5W-40', fuel: ['petrol', 'diesel'], pack: ['1 L', '4 L'], img: 'aiop-5w40',
    api: ['API SQ', 'API SP', 'API SN Plus', 'API CF', 'ACEA A3/B4'], oem: [], points: [HEAT], claims: [], source: { page: 12 } },
  { slug: 'aiop-10w40', family: 'super-aiop', tier: 'premium', kind: 'engine', base: 'full', visc: '10W-40', fuel: ['petrol', 'diesel'], pack: ['1 L', '4 L'], img: 'aiop-10w40',
    api: ['API SQ', 'API SP', 'API SN Plus', 'API CF'], oem: [], points: [HEAT], claims: [C.y20], source: { page: 12 } },
  { slug: 'eco-0w20', family: 'super-eco', tier: 'premium', kind: 'engine', base: 'full', visc: '0W-20', fuel: ['petrol'], pack: ['3 L'], lcgc: true,
    api: ['API SP', 'API SN Plus'], oem: ['Ford WSS-M2C961-A1'], points: [HEAT, T('Made for LCGC petrol engines that call for API SP and SAE 0W-20 or 5W-30.', 'Diformulasikan untuk mesin bensin LCGC dengan API SP dan viskositas SAE 0W-20 atau SAE 5W-30.', '专为要求 API SP 及 SAE 0W-20 或 5W-30 的 LCGC 汽油发动机配制。')], claims: [], source: { page: 13 } },
  { slug: 'eco-5w30', family: 'super-eco', tier: 'premium', kind: 'engine', base: 'full', visc: '5W-30', fuel: ['petrol'], pack: ['3 L'], lcgc: true,
    api: ['API SP', 'API SN Plus'], oem: ['Ford WSS-M2C961-A1'], points: [HEAT, T('Made for LCGC petrol engines that call for API SP and SAE 0W-20 or 5W-30.', 'Diformulasikan untuk mesin bensin LCGC dengan API SP dan viskositas SAE 0W-20 atau SAE 5W-30.', '专为要求 API SP 及 SAE 0W-20 或 5W-30 的 LCGC 汽油发动机配制。')], claims: [], source: { page: 13 } },
  { slug: 'ff-10w30', family: 'super-ff', tier: 'premium', kind: 'engine', base: 'tech', visc: '10W-30', fuel: ['petrol', 'diesel'], img: 'ff-10w30',
    api: ['API SQ', 'API SP', 'API SN Plus', 'API SN', 'API CF', 'ILSAC GF-7A'], oem: [],
    points: [FF, T('From the makers of Mobil 1: a synthetic-technology oil built to improve wear protection and extend engine life.', 'Dari pembuat Mobil 1: oli berteknologi sintetis yang dirancang untuk meningkatkan perlindungan keausan dan memperpanjang usia mesin.', '来自美孚 1 号的制造商：合成技术机油，提升抗磨保护，延长发动机寿命。')], claims: [C.y20], source: { page: 14 } },
  { slug: 'ff-15w40', family: 'super-ff', tier: 'premium', kind: 'engine', base: 'tech', visc: '15W-40', fuel: ['petrol', 'diesel'], img: 'ff-15w40',
    api: ['API SN Plus', 'API SN', 'API CF', 'ACEA A3', 'ACEA B3-16'], oem: [],
    points: [FF, T('Forms a protective layer on moving parts, including in the frequent start-stop of daily traffic.', 'Membentuk lapisan pelindung di bagian mesin yang bergerak, termasuk saat start-stop yang sering terjadi di lalu lintas sehari-hari.', '在运动部件表面形成保护层，包括日常交通中频繁启停时。'), T('High-temperature protection under severe operating conditions.', 'Perlindungan suhu tinggi dalam kondisi operasi berat.', '在严苛工况下提供高温保护。')], claims: [], source: { page: 14 } },
  // ---------------------------------------------------------------- Mobil Special
  { slug: 'special-20w50', family: 'special', tier: 'standard', kind: 'engine', base: 'mineral', visc: '20W-50', fuel: ['petrol'], img: 'special-20w50',
    api: ['API SL'], oem: [], points: [T('Protects the engine and keeps it clean, for petrol engines in a wide range of uses and conditions.', 'Memberikan perlindungan dan kebersihan mesin, untuk mesin bensin di berbagai aplikasi dan kondisi pengoperasian.', '保护发动机并保持清洁，适用于各种用途和工况的汽油发动机。'), T('Helps reduce engine wear and corrosion.', 'Membantu mengurangi keausan dan korosi mesin.', '有助于减少发动机磨损和腐蚀。')], claims: [], source: { page: 15 } },
  // ---------------------------------------------------------------- Diesel
  { slug: 'delvac1-5w40', family: 'delvac-1', tier: 'diesel', kind: 'engine', base: 'full', visc: '5W-40', fuel: ['diesel'], pack: ['1 L', '5 L'],
    api: ['API CI-4 PLUS', 'ACEA E4', 'ACEA E7'], oem: ['Cummins CES 20071/20072/20075', 'Ford WSS-M2C171-D', 'MB-Approval 228.5', 'Volvo VDS-2', 'Volvo VDS-3'],
    points: [T('High-performance diesel engines, turbocharged or naturally aspirated.', 'Mesin diesel berperforma tinggi, dengan turbocharger maupun aspirasi alami.', '高性能柴油发动机，涡轮增压或自然吸气均可。'), T('On-road engines at high speed and load, short-haul pickup and delivery; off-road and marine engines at very low speed and heavy load.', 'Mesin jalan raya pada kecepatan dan beban tinggi, angkutan jarak pendek; mesin di luar jalan raya dan kelautan pada kecepatan sangat rendah dan beban sangat berat.', '高速高负荷的公路发动机、短途取送货；低速重载的非公路及船用发动机。'), T('Diesel equipment from European makers.', 'Peralatan bertenaga diesel dari produsen Eropa.', '欧洲制造商的柴油设备。')], claims: [], source: { page: 17 } },
  { slug: 'delvac-fp-15w40', family: 'delvac-modern', tier: 'diesel', kind: 'engine', base: 'tech', visc: '15W-40', variant: 'Full Protection', fuel: ['diesel'], pack: ['1 L', '5 L'],
    api: ['API CK-4', 'ACEA E7', 'ACEA E9', 'JASO DH-2'], oem: ['Cummins CES 20086/20081', 'MB 228.31', 'Volvo VDS-4.5', 'Volvo VDS-4', 'Volvo VDS-3'],
    points: [T('For demanding diesel engines from Caterpillar, Cummins, Detroit, Mack, Mercedes-Benz, Renault, MAN, Volvo and others.', 'Untuk mesin diesel bertuntutan tinggi seperti Caterpillar, Cummins, Detroit, Mack, Mercedes-Benz, Renault, MAN, Volvo dan lainnya.', '适用于 Caterpillar、Cummins、Detroit、Mack、梅赛德斯-奔驰、雷诺、MAN、沃尔沃等高要求柴油发动机。'), T('Meets or exceeds API SN, SM and SL for petrol engines in mixed fleets.', 'Memenuhi atau melampaui API SN, SM dan SL untuk mesin bensin di armada campuran.', '满足或超过 API SN、SM、SL，适用于混合车队中的汽油发动机。'), T('Fully compatible with Mobil Delvac MX ESP 15W-40 and can replace it.', 'Kompatibel sepenuhnya dengan Mobil Delvac MX ESP 15W-40 dan dapat menggantikannya.', '与 Mobil Delvac MX ESP 15W-40 完全兼容，可直接替换。')], claims: [], source: { page: 18 } },
  { slug: 'delvac-sd-15w40', family: 'delvac-modern', tier: 'diesel', kind: 'engine', base: 'tech', visc: '15W-40', variant: 'Super Defence', fuel: ['diesel'], pack: ['1 L', '5 L'],
    api: ['API CI-4', 'ACEA E7', 'JASO DH-1'], oem: ['Cummins CES 20078/20077/20076', 'MB-Approval 228.3', 'Volvo VDS-3'],
    points: [T('Naturally aspirated and turbocharged diesel equipment from European, Japanese and American makers.', 'Peralatan diesel aspirasi alami dan turbo buatan produsen Eropa, Jepang dan Amerika.', '欧洲、日本和美国制造商的自然吸气及涡轮增压柴油设备。'), T('Light and heavy duty on-road trucks.', 'Truk tugas ringan dan tugas berat di jalan raya.', '公路轻型和重型卡车。'), T('Off-road industries: mining, construction, quarrying and farming. Mixed fleets.', 'Industri di luar jalan raya: pertambangan, konstruksi, penggalian dan pertanian. Armada campuran.', '非公路行业：采矿、建筑、采石和农业；混合车队。')], claims: [], source: { page: 18 } },
  // ---------------------------------------------------------------- Transmission
  { slug: 'mobilube-hd', family: 'gear', tier: 'gear', kind: 'mt', base: null, visc: '80W-90', name: 'Mobilube HD 80W-90', img: 'mobilube-hd', pack: ['1 L'],
    api: ['API GL-5', 'SAE 80W-90', 'SAE 85W-140'], oem: [],
    points: [T('Heavy duty axles and final drives that call for API GL-5.', 'Heavy duty axle dan penggerak akhir yang membutuhkan kinerja API GL-5.', '要求 API GL-5 性能的重载车桥和主减速器。'), T('Passenger cars, light and heavy trucks and commercial vehicles on the road.', 'Mobil penumpang, truk ringan dan berat serta kendaraan komersial di jalan raya.', '公路上的乘用车、轻型和重型卡车及商用车。'), T('Off-highway: construction, mining, quarrying and farming. Hypoid gears under shock load, high speed with low torque, or low speed with high torque.', 'Off-highway: konstruksi, pertambangan, penggalian dan pertanian. Roda gigi hypoid dengan beban kejut, kecepatan tinggi torsi rendah, atau kecepatan rendah torsi tinggi.', '非公路：建筑、采矿、采石和农业。承受冲击载荷、高速低扭或低速高扭的双曲面齿轮。')],
    fits: T('All types of manual vehicles.', 'Semua jenis kendaraan manual.', '各类手动挡车辆。'), claims: [], source: { page: 22 } },
  { slug: 'dexron-vi', family: 'gear', tier: 'gear', kind: 'at', base: 'full', visc: 'ATF', name: 'Mobil Dexron-VI ATF', img: 'dexron-vi', pack: ['1 L'],
    api: ['DEXRON-VI'], oem: [],
    makers: ['Toyota/Lexus: D-II, D-III, T-III, T-IV, WS (JWS 3324), JWS 3309', 'Daihatsu: AMMIX ATF D-II, AMMIX ATF D-III SP', 'Honda/Acura: DW-1, ATF-Z1', 'Suzuki: ATF AW-1, 2326, 2384K, 3309, 3314, 3317, OIL 5D06', 'Mitsubishi: ATF-J2, J3, Dia Queen ATF-PA, SK, SP, SP-II, SP-III, SP-IV, AW, MA1', 'Mazda: A7, D-II, FZ, F-1, S-1, N-1, 3317, M-III, M-V', 'Nissan: Matic-C, Matic-D, Matic-J, Matic-K, Matic-S, Matic-W', 'Mercedes-Benz: MB ZF 4HP20, MB 236.1 to 236.41', 'BMW: ATF 6, JWS 3309 (T-IV), LT71141, ZF 5 HP 18FL/24/30, 7045E, LA 2634, ETL-8072B', 'Hyundai/Kia: JWS 3314, NWS-9638, Red-1, SP-II, SP-III, SP-IV, SP-IV M, SP-IV-RR', 'Ford: Mercon, WSS M2C 138CJ, 166H, 922A1, 924A, XT-2-QDX, XT-2-QSM, XL-12'],
    points: [T('Full synthetic automatic transmission fluid for many vehicles: American, Japanese, Korean and European automatic and power-shift transmissions.', 'Oli transmisi otomatis full synthetic untuk berbagai kendaraan: transmisi otomatis maupun power shift standar Amerika, Jepang, Korea dan Eropa.', '全合成自动变速箱油，适用于多种车辆：美、日、韩、欧标准的自动变速箱和动力换挡变速箱。'), T('Quiet running, smooth shifts and wear protection.', 'Kinerja senyap, perpindahan gigi halus dan perlindungan terhadap keausan.', '运行安静，换挡平顺，防止磨损。')],
    fits: T('Automatic transmission (AT) vehicles made after 2011.', 'Kendaraan transmisi otomatis (AT) keluaran di atas 2011.', '2011 年以后生产的自动挡 (AT) 车辆。'), claims: [], source: { page: 24 } },
  { slug: 'cvtf', family: 'gear', tier: 'gear', kind: 'cvt', base: 'tech', visc: 'CVTF', name: 'Mobil CVTF Multi-Vehicle', img: 'cvtf', pack: ['1 L'],
    api: [], oem: [],
    makers: ['Daihatsu: AMMIX CVTF DFE, DC, DFC, TC', 'Ford: WSD-M2C-199A', { en: 'Honda: HCF2, Multimatic HMMF and Z-1 (without starter clutch), CVT (not for Honda models with a starter clutch)', id: 'Honda: HCF2, Multimatic HMMF dan Z-1 (tanpa starter clutch), CVT (bukan untuk model Honda dengan starter clutch)', zh: 'Honda: HCF2、Multimatic HMMF 和 Z-1（无起步离合器），CVT（不适用于带起步离合器的本田车型）' }, 'Hyundai/Kia: CVT-1, SP-III (CVT models)', 'Mazda: JWS 3320', 'Mitsubishi: CVTF-J1, CVTF-J4 and J4+, SP-III (CVT models), ECO J4, MA1', 'Nissan: NS-1, NS-2, NS-2V, NS-3, NS-CVT', 'Suzuki: CVTF TC, CVTF 3320, CVTF 4401, NS-2, Green 1, Green 1V, Green 2', 'Toyota: CVTF TC, FE'],
    hybrids: ['Ford Escape Hybrid (eCVT)', 'Honda e:HEV, i-MMD', 'Jatco JR712E, CVT8 Hybrid', 'Mazda SKYACTIV-HYBRID', 'Nissan e-Power, Altima Hybrid', 'Tesla Model S, Model 3', 'Toyota THS II / Prius, THS 5th generation / Noah, Voxy'],
    points: [T('For belt and chain continuously variable transmissions in a wide range of cars.', 'Untuk transmisi CVT sabuk maupun rantai di berbagai mobil.', '适用于多种车辆的钢带式和链条式无级变速箱。'), T('Also suitable for some hybrid and electric drive units (list below).', 'Juga cocok untuk sebagian penggerak hybrid dan listrik (daftar di bawah).', '也适用于部分混动和电动驱动单元（见下表）。')],
    fits: T('All types of CVT automatic vehicles.', 'Semua jenis kendaraan otomatis CVT.', '各类 CVT 自动挡车辆。'), claims: [], source: { page: 26 } },
];

// Transmission types (slides 21 to 27): what the fluid does, how thick it is, when to change it.
const TRANSMISSIONS = [
  { key: 'mt', product: 'mobilube-hd', img: 'tx-mt', name: T('Manual (MT)', 'Manual (MT)', '手动 (MT)'), fluid: 'MTF',
    does: T('Lubricates the gears and bearings, carries away heat from friction and keeps parts clean.', 'Melumasi komponen gir dan bearing, menyerap panas dari gesekan dan menjaga kebersihan komponen.', '润滑齿轮和轴承，带走摩擦产生的热量，保持部件清洁。'),
    visc: T('Thick', 'Kental', '黏稠'), spec: 'API GL-4 / API GL-5', interval: [24000, 48000],
    note: T('GL-5 has more extreme-pressure additive than GL-4 and is for heavier loads; GL-4 is for light vehicles.', 'GL-5 berisi aditif EP lebih banyak daripada GL-4 dan untuk beban berat; GL-4 untuk kendaraan beban ringan.', 'GL-5 的极压添加剂多于 GL-4，用于重载；GL-4 用于轻载车辆。'), source: 21 },
  { key: 'at', product: 'dexron-vi', img: 'tx-at', name: T('Automatic (AT)', 'Otomatis (AT)', '自动 (AT)'), fluid: 'ATF',
    does: T('Lubricates the clutch packs and gears and works the hydraulic system that shifts them.', 'Melumasi kopling dan transmisi serta menggerakkan sistem hidrolik yang memindahkan gigi.', '润滑离合器片和齿轮，并驱动换挡液压系统。'),
    visc: T('Thinner than MTF, thicker than CVTF', 'Lebih encer dari MTF, lebih kental dari CVTF', '比 MTF 稀，比 CVTF 稠'), spec: 'Dexron, Mercon, Type F', interval: [20000, 50000],
    note: T('Dexron VI for modern vehicles, Mercon for Ford and some Japanese cars, Type F for Ford and Japanese cars with different friction needs.', 'Dexron VI untuk kendaraan modern, Mercon untuk Ford dan sebagian mobil Jepang, Type F untuk Ford dan mobil Jepang dengan karakteristik friksi berbeda.', 'Dexron VI 适用于现代车辆，Mercon 适用于福特及部分日系车，Type F 适用于摩擦特性不同的福特和日系车。'), source: 23 },
  { key: 'cvt', product: 'cvtf', img: 'tx-cvt', name: T('CVT', 'CVT', '无级变速 (CVT)'), fluid: 'CVTF',
    does: T('Lubricates the belt and pulleys and gives the grip the belt needs. It must be safe for the CVT’s electronics.', 'Melumasi sabuk dan pulley serta memberi cengkeraman yang dibutuhkan sabuk. Harus aman untuk chip elektronik CVT.', '润滑钢带和带轮并提供所需摩擦力，且须对 CVT 电子元件安全。'),
    visc: T('Thinner than ATF', 'Lebih encer dari ATF', '比 ATF 稀'), spec: T('Follow the vehicle maker’s specification', 'Ikuti spesifikasi pabrikan kendaraan', '遵循车辆制造商规格'), interval: [40000, 100000],
    note: T('Choose by the right viscosity, CVT compatibility and the maker’s certification.', 'Pilih berdasarkan viskositas yang tepat, kecocokan dengan komponen CVT dan sertifikasi pabrikan.', '按正确黏度、与 CVT 部件的兼容性及制造商认证来选择。'), source: 25 },
];

module.exports = { FAMILIES, products, TRANSMISSIONS };
