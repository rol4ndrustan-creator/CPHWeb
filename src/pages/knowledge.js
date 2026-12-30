// Product knowledge ("Pengetahuan produk"): one learning path for tyres, oil, batteries and parts.
// Every chapter uses the same five steps, so the four topics read as one course and not as pages
// copied from four brand sites:
//   1. What it does   2. Read the code   3. Choose the right one   4. Care and when to replace   5. Go deeper
// The thread through all four: every product carries a code, and reading that code is how a
// shop picks the right replacement. Facts come from the brand guides already on the site
// (Dunlop/Falken catalogue, Mobil 4W deck, GS Astra and INCOE catalogues, Aspira price list).
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s, t } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');

const T = (en, id, zh) => ({ en, id, zh });
const u = (p) => ctx.url(p);
const live = (slug) => require('./retail/index').live().some((l) => l.slug === slug);
const FIND = 'about/retail/find-by-car/';

const X = {
  hubH: T('Product knowledge', 'Pengetahuan produk', '产品知识'),
  hubLead: T('Tyres, oil, batteries and parts explained from zero. Four short chapters, the same five steps each: what it does, how to read its code, how to choose, how to care for it, and where to learn more.', 'Ban, oli, aki dan suku cadang dijelaskan dari nol. Empat bab pendek dengan lima langkah yang sama: fungsinya, cara membaca kodenya, cara memilih, cara merawat, dan tempat belajar lebih dalam.', '从零讲解轮胎、机油、蓄电池和配件。四个短章节，每章同样五步：作用、读懂代码、如何选择、保养与更换、深入学习。'),
  start: T('Start with chapter 1', 'Mulai dari bab 1', '从第 1 章开始'),
  thread: T('Every product carries a code. Read the code, and you know what fits.', 'Setiap produk punya kode. Bisa baca kodenya, berarti tahu mana yang cocok.', '每个产品都有代码。读懂代码，就知道哪个合适。'),
  ch: T('Chapter {n} of 4', 'Bab {n} dari 4', '第 {n} 章，共 4 章'),
  steps: [T('What it does', 'Fungsinya', '作用'), T('Read the code', 'Baca kodenya', '读懂代码'), T('Choose the right one', 'Pilih yang cocok', '选择合适的'), T('Care and replace', 'Rawat & ganti', '保养与更换'), T('Go deeper', 'Belajar lebih dalam', '深入学习')],
  tap: T('Tap each part of the code.', 'Ketuk tiap bagian kode.', '点按代码的每一部分。'),
  find: T('Find it for a car', 'Cari untuk mobil', '按车型查找'),
  guides: T('Full guides', 'Panduan lengkap', '完整指南'),
  lines: T('What we supply', 'Yang kami pasok', '我们供应的产品'),
  next: T('Next chapter', 'Bab berikutnya', '下一章'),
  prev: T('Previous', 'Sebelumnya', '上一章'),
  all: T('All chapters', 'Semua bab', '全部章节'),
  ask: T('Still unsure? Send us the code from the old part on WhatsApp and we check it for you.', 'Masih ragu? Kirim kode dari part lama lewat WhatsApp, kami cek untuk Anda.', '仍不确定？通过 WhatsApp 发送旧件上的代码，我们帮您核对。'),
  askBtn: T('Ask on WhatsApp', 'Tanya lewat WhatsApp', '通过 WhatsApp 咨询'),
  askMsg: T('Hello CPH, I have a question about this code:', 'Halo CPH, saya mau tanya tentang kode ini:', '您好 CPH，我想咨询这个代码：'),
  src: T('Sources: Dunlop and Falken catalogues, Mobil 4W presentation 2026, GS Astra catalogue 2020, INCOE catalogue 2019, Aspira price list, and the published standards for tyre markings (ETRTO/JATMA), engine oil (SAE, API) and battery codes (JIS). General points apply to most cars; the owner’s manual always comes first.', 'Sumber: katalog Dunlop dan Falken, presentasi Mobil 4W 2026, katalog GS Astra 2020, katalog INCOE 2019, daftar harga Aspira, serta standar resmi untuk tanda ban (ETRTO/JATMA), oli mesin (SAE, API) dan kode aki (JIS). Poin umum berlaku untuk kebanyakan mobil; buku manual pemilik selalu jadi acuan utama.', '来源：Dunlop 与 Falken 目录、Mobil 4W 2026 演示、GS Astra 2020 目录、INCOE 2019 目录、Aspira 价目表，以及轮胎标识（ETRTO/JATMA）、机油（SAE、API）和蓄电池代码（JIS）的公开标准。一般要点适用于大多数车辆；以车主手册为准。'),
};

// ---- The four chapters ----
const CH = [
  {
    slug: 'tyres', icon: 'truck', img: 'retail/hankook-laufenn/hk-k135', name: T('Tyres', 'Ban', '轮胎'),
    lead: T('The only part of the car that touches the road. Everything a replacement needs is printed on the sidewall.', 'Satu-satunya bagian mobil yang menyentuh jalan. Semua yang dibutuhkan untuk ban pengganti tercetak di dinding samping.', '汽车唯一接触路面的部件。更换所需的一切信息都印在胎侧。'),
    fn: [
      ['gauge', T('Carries the load', 'Menahan beban', '承载重量'), T('The load index says how much one tyre carries at full pressure.', 'Indeks beban menunjukkan berat yang dibawa satu ban pada tekanan penuh.', '载重指数表示单胎在额定气压下的承载量。')],
      ['shield', T('Grips and brakes', 'Mencengkeram dan mengerem', '抓地与制动'), T('Compound and tread design decide grip on dry and wet roads.', 'Kompon dan desain telapak menentukan cengkeraman di jalan kering dan basah.', '胶料与花纹决定干湿路面的抓地力。')],
      ['wave', T('Rides comfortably', 'Meredam guncangan', '舒适减震'), T('A tyre balances grip, wear, rolling resistance, comfort and noise.', 'Ban adalah kompromi antara cengkeraman, keausan, hambatan gulir, kenyamanan dan suara.', '轮胎在抓地、磨耗、滚阻、舒适和噪音之间取得平衡。')],
    ],
    code: { sample: '215/55 R17 94V', parts: [
      ['215', T('Width', 'Lebar', '宽度'), T('215 mm from sidewall to sidewall, inflated.', '215 mm dari dinding ke dinding, saat dipompa.', '充气后两侧胎侧间宽 215 毫米。')],
      ['/55', T('Aspect ratio', 'Rasio aspek', '扁平比'), T('Sidewall height is 55% of the width: 118 mm. A lower number means a shorter, firmer sidewall.', 'Tinggi dinding samping 55% dari lebar: 118 mm. Angka lebih kecil berarti dinding lebih pendek dan lebih keras.', '胎侧高度为宽度的 55%，即 118 毫米。数字越小，胎侧越矮越硬。')],
      ['R', T('Construction', 'Konstruksi', '结构'), T('R is radial. A dash (−) means bias, common on motorcycle and truck tyres.', 'R berarti radial. Tanda strip (−) berarti bias, umum di ban motor dan truk.', 'R 表示子午线。短横 (−) 表示斜交，常见于摩托车和卡车轮胎。')],
      ['17', T('Rim', 'Pelek', '轮辋'), T('Fits a 17-inch rim. It stays the same unless the rim changes.', 'Untuk pelek 17 inci. Tidak berubah kecuali peleknya diganti.', '适配 17 英寸轮辋。除非换轮辋，否则不变。')],
      ['94', T('Load index', 'Indeks beban', '载重指数'), T('94 = 670 kg per tyre. A replacement must be the same or higher.', '94 = 670 kg per ban. Ban pengganti harus sama atau lebih tinggi.', '94 = 每条 670 公斤。替换胎须相同或更高。')],
      ['V', T('Speed symbol', 'Simbol kecepatan', '速度级别'), T('V = 240 km/h at that load. A replacement must be the same or higher.', 'V = 240 km/jam pada beban itu. Ban pengganti harus sama atau lebih tinggi.', 'V = 该载重下 240 公里/小时。替换胎须相同或更高。')],
    ] },
    choose: [
      T('Read the old tyre first and match the size exactly.', 'Baca ban lama dulu dan samakan ukurannya persis.', '先读旧胎，规格完全一致。'),
      T('Load index and speed symbol: the same or higher. Replace XL with XL.', 'Indeks beban dan simbol kecepatan: sama atau lebih tinggi. Ganti XL dengan XL.', '载重指数与速度级别：相同或更高。XL 换 XL。'),
      T('A different size changes the outer diameter, and with it the speedometer reading: check the sizes the car maker approves.', 'Ukuran lain mengubah diameter luar, dan ikut mengubah angka speedometer: cek ukuran yang disetujui pabrikan mobil.', '换规格会改变外径，车速表读数也随之改变：请核对车厂认可的规格。'),
    ],
    care: [
      T('Wear indicator: small bars inside the grooves. When the tread is level with them, replace the tyre.', 'Indikator keausan: tonjolan kecil di dalam alur. Bila telapak sudah rata dengannya, ban wajib diganti.', '磨耗标记：花纹沟内的小凸块。胎面与之齐平时必须更换。'),
      T('Production code: week and year, e.g. “2020” = week 20 of 2020. Sell older stock first.', 'Kode produksi: minggu dan tahun, mis. “2020” = minggu ke-20 tahun 2020. Jual stok lama lebih dulu.', '生产代码：周与年，如 “2020” = 2020 年第 20 周。先卖旧库存。'),
      T('Asymmetric tyres have an “outside” mark: that side faces out.', 'Ban asimetris punya tanda “outside”: sisi itu menghadap ke luar.', '非对称轮胎标有 “outside”：该面朝外。'),
    ],
    deep: () => [live('dunlop-falken') && ['about/retail/dunlop-falken/reading-a-tyre/', T('Reading a tyre', 'Cara membaca ban', '读懂轮胎')], live('dunlop-falken') && ['about/retail/dunlop-falken/technology/', T('Tyre technology', 'Teknologi ban', '轮胎技术')]],
    cat: 'tyres', tab: 'size',
  },
  {
    slug: 'oil', icon: 'drop', img: 'retail/mobil-1/bottle/lineup-mobil-1', name: T('Engine and gear oil', 'Oli mesin & transmisi', '机油与变速箱油'),
    lead: T('Oil keeps metal from rubbing on metal. Two numbers and a standard on the bottle tell you which one an engine needs.', 'Oli menjaga logam tidak saling bergesekan. Dua angka dan satu standar di botol menunjukkan oli yang dibutuhkan mesin.', '机油防止金属直接摩擦。瓶身上的两个数字和一个标准，说明发动机需要哪种机油。'),
    fn: [
      ['shield', T('Less wear', 'Mengurangi keausan', '减少磨损'), T('Anti-wear additives protect moving parts.', 'Aditif anti wear melindungi komponen yang bergerak.', '抗磨添加剂保护运动部件。')],
      ['drop', T('Keeps it clean', 'Menjaga kebersihan', '保持清洁'), T('Detergents and dispersants hold dirt and sludge away.', 'Detergent dan dispersant menahan kotoran dan sludge.', '清净剂和分散剂阻挡污垢和油泥。')],
      ['thermo', T('Flows hot and cold', 'Mengalir saat dingin dan panas', '冷热均可流动'), T('Viscosity improvers keep it stable across temperatures.', 'Viscosity index improver menjaga oli stabil di rentang suhu.', '黏度指数改进剂使其在不同温度下保持稳定。')],
    ],
    code: { sample: '5W-30 API SP', parts: [
      ['5W', T('Cold start', 'Start dingin', '冷启动'), T('The number before W: lower starts the engine more easily when cold.', 'Angka sebelum W: makin rendah, mesin makin mudah dihidupkan saat dingin.', 'W 前的数字：越低，冷启动越容易。')],
      ['-30', T('Hot thickness', 'Kekentalan panas', '高温黏度'), T('The number after W: thickness at engine running temperature (100 °C). A higher number is thicker.', 'Angka sesudah W: kekentalan pada suhu kerja mesin (100 °C). Makin tinggi, makin kental.', 'W 后的数字：发动机工作温度（100 °C）下的黏度。数字越高越稠。')],
      ['API', T('Standard', 'Standar', '标准'), T('American Petroleum Institute: one of the standards car makers name in the owner’s manual.', 'American Petroleum Institute: salah satu standar yang disebut pabrikan di buku manual.', '美国石油学会：车厂在车主手册中列明的标准之一。')],
      ['SP', T('Grade', 'Grade', '等级'), T('SP and SQ are the latest petrol grades: protection against LSPI, timing-chain wear and deposits in turbo engines.', 'SP dan SQ adalah grade terbaru untuk mesin bensin: melindungi dari LSPI, keausan timing chain dan endapan di mesin turbo.', 'SP 与 SQ 是最新的汽油机等级：防 LSPI、正时链磨损和涡轮发动机积碳。')],
    ] },
    choose: [
      T('Follow the owner’s manual: the viscosity and the standard it names.', 'Ikuti buku manual pemilik: viskositas dan standar yang disebut di sana.', '遵循车主手册：其中列明的黏度和标准。'),
      T('Check the oil is rated for the fuel: API petrol grades start with S (SP), diesel grades with C (CK-4). Some oils carry both; Mobil Delvac is made for diesel.', 'Pastikan oli sesuai bahan bakarnya: grade API bensin diawali S (SP), diesel diawali C (CK-4). Ada oli yang punya keduanya; Mobil Delvac dibuat untuk diesel.', '确认机油与燃料类型相符：API 汽油机油等级以 S 开头（如 SP），柴油机油以 C 开头（如 CK-4）。有的机油两者兼具；Mobil Delvac 专为柴油机设计。'),
      T('Gearbox oil is not engine oil: manual uses MTF, automatic ATF, CVT the thinnest, CVTF.', 'Oli girboks bukan oli mesin: manual memakai MTF, otomatis ATF, CVT yang paling encer, CVTF.', '变速箱油不是机油：手动用 MTF，自动用 ATF，CVT 用最稀的 CVTF。'),
    ],
    care: [
      T('Change engine oil at the interval in the owner’s manual. Manuals usually give a shorter interval for severe use, such as short trips or heavy loads.', 'Ganti oli mesin sesuai interval di buku manual. Buku manual biasanya memberi interval lebih pendek untuk pemakaian berat, seperti perjalanan pendek atau beban berat.', '按车主手册规定的周期更换机油。对于严苛工况（如短途或重载），手册通常规定更短的更换周期。'),
      T('Gearbox oil has its own interval. Mobil gives: manual 24,000–48,000 km, automatic 20,000–50,000 km, CVT 40,000–100,000 km.', 'Oli girboks punya interval sendiri. Menurut Mobil: manual 24.000–48.000 km, otomatis 20.000–50.000 km, CVT 40.000–100.000 km.', '变速箱油有单独的更换周期。Mobil 建议：手动 24,000–48,000 公里，自动 20,000–50,000 公里，CVT 40,000–100,000 公里。'),
      T('Mobil explains that synthetic base oil has molecules of one size, so it lubricates more evenly than mineral oil.', 'Menurut Mobil, base oil sintetis punya molekul berukuran sama, sehingga melumasi lebih merata daripada oli mineral.', '据 Mobil 介绍，合成基础油分子大小一致，润滑比矿物油更均匀。'),
    ],
    deep: () => [live('mobil-1') && ['about/retail/mobil-1/know-your-oil/', T('Know your oil', 'Kenali oli', '认识机油')]],
    cat: 'oil', tab: 'oil',
  },
  {
    slug: 'battery', icon: 'battery', img: 'retail/gs-astra/mf', name: T('Batteries', 'Aki', '蓄电池'),
    lead: T('The battery starts the engine and feeds the electrics. Its type code tells you size, strength and which side the posts are on.', 'Aki menyalakan mesin dan memasok listrik ke sistem kelistrikan. Kode tipenya menunjukkan ukuran, kekuatan dan sisi terminalnya.', '蓄电池启动发动机并为电器供电。型号代码说明尺寸、强度和端子位置。'),
    fn: [
      ['bolt', T('Starts the engine', 'Menyalakan mesin', '启动发动机'), T('Gives current and voltage to the starter motor.', 'Memberi arus dan tegangan ke motor starter.', '为起动机提供电流和电压。')],
      ['gauge', T('Steadies the ignition', 'Menstabilkan pengapian', '稳定点火'), T('Stable current for ignition while the engine runs.', 'Arus stabil untuk pengapian saat mesin menyala.', '发动机运转时为点火提供稳定电流。')],
      ['battery', T('Feeds the electrics', 'Memberi daya kelistrikan', '为电器供电'), T('Lights, horn, audio and the rest of the electrics.', 'Lampu, klakson, audio dan kelistrikan lainnya.', '车灯、喇叭、音响等电器。')],
    ],
    code: { sample: '46B24L', parts: [
      ['46', T('Performance rank', 'Ranking performa', '性能等级'), T('The performance ranking: a higher number is a higher-performing battery.', 'Ranking performa: angka lebih tinggi berarti performa aki lebih tinggi.', '性能等级：数字越大，性能越高。')],
      ['B', T('Case size', 'Dimensi', '外壳尺寸'), T('Width × height group of the case.', 'Grup lebar × tinggi kotak aki.', '外壳的宽 × 高分组。')],
      ['24', T('Length', 'Panjang', '长度'), T('About 24 cm long.', 'Panjang sekitar 24 cm.', '长约 24 厘米。')],
      ['L', T('Terminal side', 'Posisi terminal', '端子位置'), T('Terminal position: L (left) or R (right). The old battery’s letter must match.', 'Posisi terminal: L (kiri) atau R (kanan). Hurufnya harus sama dengan aki lama.', '端子位置：L（左）或 R（右），须与旧蓄电池一致。')],
    ] },
    choose: [
      T('Same code, or the same size and terminal side with an equal or higher rank.', 'Kode yang sama, atau ukuran dan sisi terminal sama dengan ranking sama atau lebih tinggi.', '相同代码，或相同尺寸与端子位置、等级相同或更高。'),
      T('No readable code? Measure length, width, height and the terminals of the old battery.', 'Kode tidak terbaca? Ukur panjang, lebar, tinggi dan terminal aki lama.', '代码看不清？测量旧蓄电池的长宽高和端子。'),
      T('Pick the type by use: wet (needs water checks), hybrid, maintenance free, ISS for start-stop cars, DIN for the European size standard.', 'Pilih jenis sesuai pemakaian: basah (cek air), hybrid, maintenance free, ISS untuk mobil start-stop, DIN untuk standar ukuran Eropa.', '按用途选择类型：加水式、混合型、免维护、启停车用 ISS、欧洲尺寸标准用 DIN。'),
    ],
    care: [
      T('Signs of a weak battery: hard starting, it goes flat soon after charging, dim lights and a weak horn.', 'Tanda aki lemah: mesin sulit di-start, cepat soak setelah disetrum, lampu redup dan klakson lemah.', '蓄电池衰弱的迹象：难以启动、充电后很快亏电、车灯昏暗、喇叭无力。'),
      T('Removing: negative (−) first. Fitting: positive (+) first. Tighten both.', 'Melepas: negatif (−) dulu. Memasang: positif (+) dulu. Kencangkan keduanya.', '拆卸：先负极 (−)。安装：先正极 (+)。均需拧紧。'),
      T('Keep terminals free of crust and the bracket tight. Charge only in a ventilated place, away from flames.', 'Jaga terminal bebas kerak dan braket kencang. Setrum hanya di tempat berventilasi, jauh dari api.', '保持端子无锈垢、支架牢固。仅在通风处充电，远离明火。'),
    ],
    deep: () => [require('./retail/index').batteryLines().length && ['about/retail/battery-guide/', T('Know your battery', 'Kenali aki', '认识蓄电池')]],
    cat: 'battery', tab: 'battery',
  },
  {
    slug: 'parts', icon: 'wrench', img: 'retail/aspira/oil-filter', name: T('Spare parts', 'Suku cadang', '配件'),
    lead: T('Filters, brakes, belts and suspension wear out with use. The part number on the old part is the safest way to order the new one.', 'Filter, rem, belt dan suspensi aus seiring pemakaian. Nomor part di part lama adalah cara paling aman untuk memesan yang baru.', '滤清器、刹车、皮带和悬挂会随使用磨损。旧件上的零件号是订购新件最可靠的依据。'),
    fn: [
      ['drop', T('Filters', 'Filter', '滤清器'), T('Catch dirt in the oil, air, fuel and cabin air.', 'Menyaring kotoran di oli, udara, bahan bakar dan udara kabin.', '过滤机油、空气、燃油和车厢空气中的杂质。')],
      ['shield', T('Brakes', 'Rem', '刹车'), T('Pads, shoes and fluid that stop the car.', 'Kampas, sepatu rem dan minyak rem yang menghentikan mobil.', '让车辆停下的刹车片、刹车蹄和刹车油。')],
      ['wrench', T('Steering and suspension', 'Kemudi & suspensi', '转向与悬挂'), T('Shock absorbers, tie rods and joints keep the car steady.', 'Shock absorber, tie rod dan sambungan menjaga mobil tetap stabil.', '减震器、转向拉杆和球头保持车辆稳定。')],
    ],
    code: { sample: '15601-BZ010 → TO-15601-AVZ-1800', parts: [
      ['15601-BZ010', T('OE number', 'Nomor OE', '原厂零件号'), T('The car maker’s own part number, printed on the old part or in the maker’s catalogue.', 'Nomor part dari pabrikan mobil, tercetak di part lama atau di katalog pabrikan.', '汽车厂的原厂零件号，印在旧件或厂家目录上。')],
      ['→', T('Cross reference', 'Padanan', '对照'), T('Look the OE number up in the replacement brand’s table.', 'Cari nomor OE di tabel merek pengganti.', '在替换品牌的对照表中查找原厂零件号。')],
      ['TO-15601-AVZ-1800', T('Aspira number', 'Nomor Aspira', 'Aspira 零件号'), T('The Aspira replacement for that OE number: here the oil filter for Avanza, Rush, Veloz, Agya and Calya.', 'Pengganti Aspira untuk nomor OE itu: di sini filter oli untuk Avanza, Rush, Veloz, Agya dan Calya.', '该原厂号对应的 Aspira 替换件：此处为 Avanza、Rush、Veloz、Agya、Calya 的机油滤清器。')],
    ] },
    choose: [
      T('Start from the car: make, model and engine.', 'Mulai dari mobilnya: merek, model dan mesin.', '从车辆开始：品牌、车型和发动机。'),
      T('Check the OE number on the old part before ordering.', 'Cek nomor OE di part lama sebelum memesan.', '订购前核对旧件上的原厂号。'),
      T('Brake fluid, filters and belts are wear items: replace them with the service schedule.', 'Minyak rem, filter dan belt adalah barang habis pakai: ganti sesuai jadwal servis.', '刹车油、滤清器和皮带是易耗件：按保养计划更换。'),
    ],
    care: [
      T('Follow the service schedule in the owner’s manual for each part.', 'Ikuti jadwal servis di buku manual untuk setiap part.', '每个零件都应按车主手册的保养计划检查和更换。'),
      T('The owner’s manual also gives the oil filter change interval.', 'Buku manual juga mencantumkan interval ganti filter oli.', '车主手册也列明机油滤清器的更换周期。'),
      T('Noise, vibration or pulling to one side are signs to check brakes, steering and suspension.', 'Bunyi, getaran atau mobil menarik ke satu sisi adalah tanda untuk cek rem, kemudi dan suspensi.', '异响、抖动或跑偏是检查刹车、转向和悬挂的信号。'),
    ],
    deep: () => [live('aspira') && ['about/retail/aspira/', T('Aspira parts by group', 'Suku cadang Aspira per grup', '按组浏览 Aspira 配件')]],
    cat: 'parts', tab: 'car',
  },
];

const f = (o, v) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
const chUrl = (c) => `resources/${c.slug}/`;
const DEEP = {}; // deep guide path -> chapter slug, for the knowledge bar on guide pages
CH.forEach((c) => c.deep().filter(Boolean).forEach(([href]) => { DEEP[href] = c.slug; }));

// The bar shown on every knowledge page and on the deep guide pages: one course, four chapters.
function knNav(active) {
  return h`<nav class="kn-nav" aria-label="${L(X.hubH)}"><div class="wrap kn-nav-in">
  <a class="kn-home${active ? '' : ' on'}" href="${u('resources/')}"${active ? '' : raw(' aria-current="page"')}>${C.icon('book')}<span>${L(X.hubH)}</span></a>
  <ol>${CH.map((c, i) => h`<li><a href="${u(chUrl(c))}"${active === c.slug ? raw(' aria-current="page" class="on"') : ''}><b>${i + 1}</b><span>${L(c.name)}</span></a></li>`)}</ol>
</div></nav>`;
}

// Interactive code: tap a part, read what it means. Same component for all four chapters.
const decoder = (c) => h`<div class="kd" data-kd>
  <p class="kd-code mono" role="tablist" aria-label="${L(X.steps[1])}">${c.code.parts.map(([tok], i) => h`<button type="button" role="tab" aria-selected="${i ? 'false' : 'true'}" data-kd-i="${i}">${tok}</button>`)}</p>
  <div class="kd-out">${c.code.parts.map(([, label, text], i) => h`<div class="kd-p" role="tabpanel" data-kd-p="${i}"${i ? raw(' hidden') : ''}><strong>${L(label)}</strong><p>${L(text)}</p></div>`)}</div>
  <p class="kd-hint small muted">${L(X.tap)}</p>
</div>`;

const lineCards = (key) => {
  const cat = require('./retail/catalog').byCategory().find((x) => x.key === key);
  if (!cat) return '';
  return h`<ul class="kn-lines">${cat.lines.map((x) => h`<li><a href="${u(x.href)}"><span class="kn-lines-img">${C.img((x.line && x.line.photo) || x.photo, '', { sizes: '64px' })}</span><span><strong>${x.line ? L(x.line.name) : L(x.label)}</strong>${x.line ? h`<small>${L(x.line.category)}</small>` : ''}</span>${C.icon('arrow')}</a></li>`)}</ul>`;
};

function chapter(c, n) {
  const path = chUrl(c);
  const prev = CH[n - 1];
  const next = CH[n + 1];
  const deep = c.deep().filter(Boolean);
  const hasFinder = require('./retail/index').hasFinder();
  const msg = wa.link([L(X.askMsg), '', `${t('msg.page')}: ${ctx.pub(path)}`]);
  const step = (i, body, cls = '') => h`<section class="kn-step ${cls}" aria-labelledby="st-${i}"><div class="kn-step-k"><span class="mono">${String(i + 1).padStart(2, '0')}</span><h2 id="st-${i}">${L(X.steps[i])}</h2></div><div class="kn-step-b">${body}</div></section>`;
  const body = h`${knNav(c.slug)}
<header class="kn-head"><div class="wrap kn-head-in">
  <div>
    <p class="kn-k mono">${f(X.ch, { n: n + 1 })}</p>
    <h1>${L(c.name)}</h1>
    <p class="kn-lead">${L(c.lead)}</p>
    <ol class="kn-toc">${X.steps.map((x, i) => h`<li><a href="#st-${i}"><span class="mono">${i + 1}</span>${L(x)}</a></li>`)}</ol>
  </div>
  <figure class="kn-head-img${c.fit ? ' kn-fit-cover' : ''}">${C.img(c.img, '', { eager: true, sizes: '(max-width: 760px) 40vw, 260px' })}</figure>
</div></header>
<div class="wrap kn-body">
  ${step(0, h`<ul class="kn-fn">${c.fn.map(([ic, t1, t2]) => h`<li>${C.icon(ic)}<span><strong>${L(t1)}</strong><small>${L(t2)}</small></span></li>`)}</ul>`)}
  ${step(1, decoder(c), 'kn-step-code')}
  ${step(2, h`<ol class="kn-list">${c.choose.map((x) => h`<li>${L(x)}</li>`)}</ol>${hasFinder ? h`<p class="kn-act"><a class="btn btn-red btn-sm" href="${u(FIND)}?tab=${c.tab}">${C.icon('search')}<span>${L(X.find)}</span></a></p>` : ''}`)}
  ${step(3, h`<ul class="kn-list kn-check">${c.care.map((x) => h`<li>${C.icon('check')}<span>${L(x)}</span></li>`)}</ul>`)}
  ${step(4, h`${deep.length ? h`<p class="kn-sub">${L(X.guides)}</p><ul class="kn-deep">${deep.map(([href, title]) => h`<li><a href="${u(href)}">${C.icon('book')}<span>${L(title)}</span>${C.icon('arrow')}</a></li>`)}</ul>` : ''}<p class="kn-sub">${L(X.lines)}</p>${lineCards(c.cat)}`)}
  <div class="kn-ask"><p>${L(X.ask)}</p>${C.waBtn(L(X.askBtn), msg, 'wa')}</div>
  <nav class="kn-pn" aria-label="${L(X.all)}">
    ${prev ? h`<a class="kn-prev" href="${u(chUrl(prev))}"><small>${L(X.prev)}</small><strong>${L(prev.name)}</strong></a>` : h`<a class="kn-prev" href="${u('resources/')}"><small>${L(X.all)}</small><strong>${L(X.hubH)}</strong></a>`}
    ${next ? h`<a class="kn-next" href="${u(chUrl(next))}"><small>${L(X.next)}</small><strong>${L(next.name)}</strong></a>` : ''}
  </nav>
  <p class="kn-src small muted">${L(X.src)}</p>
</div>`;
  return { path, html: page({ title: `${L(c.name)} · ${L(X.hubH)}`, description: L(c.lead), path, section: 'resources', body, ctaMsg: msg }) };
}

// Hub block for resources/: the course at a glance.
function hubBlock() {
  return h`${knNav(null)}
<header class="kn-head kn-hub"><div class="wrap">
  ${C.crumbs([{ label: s('nav.resources'), href: 'resources/' }])}
  <h1>${L(X.hubH)}</h1>
  <p class="kn-lead">${L(X.hubLead)}</p>
  <p class="kn-thread">${C.icon('search')}<span>${L(X.thread)}</span></p>
</div></header>
<section class="sec-tight kn-path"><div class="wrap">
  <ol class="kn-chs">${CH.map((c, i) => h`<li><a href="${u(chUrl(c))}">
    <span class="kn-chs-n mono">${String(i + 1).padStart(2, '0')}</span>
    <span class="kn-chs-img${c.fit ? ' kn-fit-cover' : ''}">${C.img(c.img, '', { sizes: '120px' })}</span>
    <strong>${L(c.name)}</strong>
    <code class="mono">${c.code.sample.split(' → ')[0]}</code>
    <small>${L(c.lead)}</small>
    <span class="kn-chs-go">${C.icon('arrow')}</span>
  </a></li>`)}</ol>
</div></section>`;
}

module.exports = Object.assign(() => CH.map(chapter), { hubBlock, knNav, DEEP, CH });
