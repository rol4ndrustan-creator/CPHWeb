// Tyre brand guide: the three teaching pages shared by every tyre line.
// Reading a tyre (size, markings, load and speed tables, size calculator), technology terms,
// and fitment by car (search of the car models listed for the sizes in the line).
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L } = require('../../lib/i18n');
const C = require('../../lib/components');
const { T, lineUrl, crumbsFor, tabs, sourceList, sheets, linePage, TX } = require('./common');

// Standard load index values (ETRTO/JATMA) for the range found in tyre stock lists.
const LI = { 33: 115, 34: 118, 35: 121, 36: 125, 37: 128, 38: 132, 39: 136, 40: 140, 41: 145, 42: 150, 43: 155, 44: 160, 45: 165, 46: 170, 47: 175, 48: 180, 49: 185, 50: 190, 51: 195, 52: 200, 53: 206, 54: 212, 55: 218, 56: 224, 57: 230, 58: 236, 59: 243, 60: 250, 61: 257, 62: 265, 63: 272, 64: 280, 65: 290, 66: 300, 67: 307, 68: 315, 69: 325, 70: 335, 71: 345, 72: 355, 73: 365, 74: 375, 75: 387, 76: 400, 77: 412, 78: 425, 79: 437, 80: 450, 81: 462, 82: 475, 83: 487, 84: 500, 85: 515, 86: 530, 87: 545, 88: 560, 89: 580, 90: 600, 91: 615, 92: 630, 93: 650, 94: 670, 95: 690, 96: 710, 97: 730, 98: 750, 99: 775, 100: 800, 101: 825, 102: 850, 103: 875, 104: 900, 105: 925, 106: 950, 107: 975, 108: 1000, 109: 1030, 110: 1060, 111: 1090, 112: 1120, 113: 1150, 114: 1180, 115: 1215, 116: 1250, 117: 1285, 118: 1320, 119: 1360, 120: 1400, 121: 1450, 122: 1500, 123: 1550 };
const SPEED = [['L', 120], ['M', 130], ['N', 140], ['P', 150], ['Q', 160], ['R', 170], ['S', 180], ['T', 190], ['H', 210], ['V', 240], ['W', 270], ['Y', 300]];

const G = {
  sheetsH: T('Technology pages from the catalogues', 'Halaman teknologi dari katalog', '目录中的技术页'),
  sheetsLead: T('Dunlop and Falken explain their technology best in their own pictures. Tap a page to enlarge it.', 'Gambar teknologi paling jelas dari katalog Dunlop dan Falken sendiri. Ketuk halaman untuk memperbesar.', 'Dunlop 与 Falken 目录中的原图最能说明其技术。点击页面放大。'),
  rH1: T('Reading a tyre', 'Cara membaca ban', '读懂轮胎'),
  rLead: T('Everything needed to sell the right replacement is printed on the sidewall. Read the old tyre first, then match size, load index and speed symbol.', 'Semua yang diperlukan untuk menjual ban pengganti yang tepat tercetak di dinding samping. Baca ban lama dulu, lalu samakan ukuran, indeks beban dan simbol kecepatan.', '选对替换胎所需的信息都印在胎侧上。先读旧胎，再核对规格、载重指数和速度符号。'),
  sizeH: T('The size: 215/55 R17 94V', 'Ukuran: 215/55 R17 94V', '规格：215/55 R17 94V'),
  size: [
    ['215', T('Section width in millimetres, sidewall to sidewall, inflated.', 'Lebar penampang dalam milimeter, dari dinding ke dinding, saat dipompa.', '充气后两侧胎侧之间的断面宽度（毫米）。')],
    ['55', T('Aspect ratio: sidewall height as a percentage of width. 55% of 215 mm is 118 mm. A lower number means a shorter sidewall.', 'Rasio aspek: tinggi dinding samping sebagai persentase lebar. 55% dari 215 mm adalah 118 mm. Angka lebih kecil berarti dinding lebih pendek.', '扁平比：胎侧高度占宽度的百分比。215 毫米的 55% 为 118 毫米。数字越小，胎侧越矮。')],
    ['R', T('Radial construction. ZR on sport tyres marks a rating above 240 km/h. A dash (−) instead of R means bias construction, common on motorcycle and truck tyres.', 'Konstruksi radial. ZR pada ban sport menandai peringkat di atas 240 km/jam. Tanda strip (−) sebagai pengganti R berarti konstruksi bias, umum di ban motor dan truk.', '子午线结构。运动胎上的 ZR 表示速度等级高于 240 公里/小时。用短横线（−）代替 R 表示斜交结构，常见于摩托车胎和卡车胎。')],
    ['17', T('Rim diameter in inches.', 'Diameter pelek dalam inci.', '轮辋直径（英寸）。')],
    ['94', T('Load index: the most weight one tyre carries at full pressure. 94 = 670 kg. See the table below.', 'Indeks beban: berat maksimum yang dibawa satu ban pada tekanan penuh. 94 = 670 kg. Lihat tabel di bawah.', '载重指数：单条轮胎在满气压下的最大承载。94 = 670 公斤，见下表。')],
    ['V', T('Speed symbol: the highest sustained speed at that load. V = 240 km/h.', 'Simbol kecepatan: kecepatan tertinggi yang dapat dipertahankan pada beban itu. V = 240 km/jam.', '速度符号：该载重下可持续的最高速度。V = 240 公里/小时。')],
  ],
  sizeSrc: T('Example from the “Fakta Ban” page of the Falken catalogue.', 'Contoh dari halaman “Fakta Ban” di katalog Falken.', '示例取自 Falken 目录的“轮胎知识”页。'),
  decH: T('Tap a part of the size', 'Ketuk bagian ukuran', '点击规格的各部分'),
  decLead: T('Every replacement starts here. Pick an example, then tap each part to see what it means.', 'Semua penggantian ban dimulai dari sini. Pilih contoh, lalu ketuk tiap bagian untuk melihat artinya.', '每次换胎都从这里开始。选一个示例，再点击各部分查看含义。'),
  examples: T('Examples', 'Contoh', '示例'),
  part: {
    w: [T('Width', 'Lebar', '宽度'), T('{w} mm from sidewall to sidewall, inflated.', '{w} mm dari dinding ke dinding, saat dipompa.', '充气后两侧胎侧之间宽 {w} 毫米。')],
    a: [T('Aspect ratio', 'Rasio aspek', '扁平比'), T('The sidewall is {a}% of the width: {h} mm tall. A lower number means a shorter sidewall.', 'Tinggi dinding samping {a}% dari lebar: {h} mm. Angka lebih kecil berarti dinding lebih pendek.', '胎侧高度为宽度的 {a}%，即 {h} 毫米。数字越小，胎侧越矮。')],
    c: [T('Construction', 'Konstruksi', '结构'), T('R is radial: cords run straight across the tyre under steel belts. ZR marks a rating above 240 km/h; a dash (−) means bias, common on motorcycle and truck tyres.', 'R berarti radial: benang ban melintang lurus di bawah sabuk baja. ZR menandai peringkat di atas 240 km/jam; tanda strip (−) berarti bias, umum di ban motor dan truk.', 'R 表示子午线结构：帘线横向排列，上覆钢丝带束。ZR 表示速度等级高于 240 公里/小时；短横线（−）表示斜交，常见于摩托车胎和卡车胎。')],
    r: [T('Rim', 'Pelek', '轮辋'), T('Fits a {r}-inch rim. Rim size never changes between old and new tyre unless the wheel changes.', 'Untuk pelek {r} inci. Ukuran pelek tidak berubah antara ban lama dan baru kecuali peleknya diganti.', '适配 {r} 英寸轮辋。除非换轮毂，新旧胎的轮辋尺寸不变。')],
    l: [T('Load index', 'Indeks beban', '载重指数'), T('Up to {kg} kg per tyre at full pressure, {kg4} kg for four. The new tyre needs the same or a higher number.', 'Maksimal {kg} kg per ban pada tekanan penuh, {kg4} kg untuk empat ban. Ban pengganti harus sama atau lebih tinggi.', '满气压下每条胎最多承载 {kg} 公斤，四条共 {kg4} 公斤。新胎指数须相同或更高。')],
    s: [T('Speed symbol', 'Simbol kecepatan', '速度符号'), T('Up to {kmh} km/h at that load. The new tyre needs the same or a higher symbol.', 'Maksimal {kmh} km/jam pada beban itu. Ban pengganti harus sama atau lebih tinggi.', '该载重下最高 {kmh} 公里/小时。新胎符号须相同或更高。')],
  },
  liTry: T('Load index lookup', 'Cek indeks beban', '载重指数速查'),
  liTryLead: T('Slide to any load index.', 'Geser ke indeks beban mana pun.', '拖动到任一载重指数。'),
  perTyre: T('per tyre', 'per ban', '每条'),
  spTry: T('Speed symbol lookup', 'Cek simbol kecepatan', '速度符号速查'),
  tables: T('Full tables', 'Tabel lengkap', '完整表格'),
  fmtH: T('Other size formats in the list', 'Format ukuran lain di daftar', '清单中的其他规格写法'),
  fmt: [
    ['31X10.50R15', T('Flotation (off-road) size in inches: 31″ overall diameter, 10.50″ section width, 15″ rim. Grandtrek AT5, MT2.', 'Ukuran flotation (off-road) dalam inci: diameter luar 31″, lebar 10.50″, pelek 15″. Grandtrek AT5, MT2.', '越野英制规格：外径 31″，断面宽 10.50″，轮辋 15″。Grandtrek AT5、MT2。')],
    ['LT265/75R16', T('LT: light-truck construction for load and off-road use.', 'LT: konstruksi truk ringan untuk muatan dan off-road.', 'LT：轻卡结构，用于载重和越野。')],
    ['195R15C 8PR', T('No aspect ratio printed means the older standard (about 80%). C: commercial. 8PR: strength class. SP LT5.', 'Tanpa rasio aspek berarti standar lama (sekitar 80%). C: komersial. 8PR: kelas kekuatan. SP LT5.', '未标扁平比表示旧标准（约 80%）。C：商用。8PR：强度等级。SP LT5。')],
    ['11R22.5 16PR', T('Truck tubeless radial: 11″ width, 22.5″ rim (tubeless truck rims end in .5).', 'Radial truk tubeless: lebar 11″, pelek 22.5″ (pelek truk tubeless berakhiran .5).', '卡车无内胎子午胎：宽 11″，轮辋 22.5″（无内胎卡车轮辋以 .5 结尾）。')],
    ['10.00-20 16PR', T('Truck bias, tube type: 10″ width, 20″ rim. Sold alone or as a set with tube and flap.', 'Bias truk, tube type: lebar 10″, pelek 20″. Dijual ban saja atau satu set dengan ban dalam dan flap.', '卡车斜交胎，有内胎：宽 10″，轮辋 20″。可单卖或与内胎、垫带成套。')],
    ['2.75-17 41P', T('Motorcycle, older inch sizing: 2.75″ wide, 17″ rim, load index 41 (145 kg), speed P (150 km/h).', 'Motor, ukuran inci lama: lebar 2.75″, pelek 17″, indeks beban 41 (145 kg), kecepatan P (150 km/jam).', '摩托车旧英制：宽 2.75″，轮辋 17″，载重指数 41（145 公斤），速度 P（150 公里/小时）。')],
    ['80/90-17 M/C 44P', T('Motorcycle, metric: 80 mm wide, 90% aspect, bias, 17″ rim. M/C marks a motorcycle tyre.', 'Motor, metrik: lebar 80 mm, rasio 90%, bias, pelek 17″. M/C menandai ban motor.', '摩托车公制：宽 80 毫米，扁平比 90%，斜交，轮辋 17″。M/C 表示摩托车胎。')],
    ['120/70 ZR17 (58W)', T('Motorcycle radial. Rating in brackets: the tyre is tested above W (270 km/h).', 'Radial motor. Peringkat dalam kurung: ban diuji di atas W (270 km/jam).', '摩托车子午胎。括号内等级表示测试速度高于 W（270 公里/小时）。')],
    ['60/100-12', T('Mini-motocross sizes (10–14″ rims) for small off-road bikes.', 'Ukuran mini-motocross (pelek 10–14″) untuk motor off-road kecil.', '小型越野摩托车的迷你越野规格（10–14″ 轮辋）。')],
  ],
  marksH: T('Other sidewall markings', 'Tanda lain di dinding samping', '胎侧上的其他标记'),
  marksLead: T('The same codes appear in the size list.', 'Kode yang sama muncul di daftar ukuran.', '规格清单中也会出现这些代码。'),
  marks: [
    ['XL', T('Extra load: a reinforced passenger tyre with a higher load index than standard in that size. Replace XL with XL.', 'Extra load: ban penumpang yang diperkuat dengan indeks beban lebih tinggi dari standar di ukuran itu. Ganti XL dengan XL.', '加强型：同规格下载重指数更高的乘用车胎。XL 要换 XL。')],
    ['TL / TT / WT', T('Tubeless; tube type; with tube. Motorcycle tyres in the list carry one of these.', 'Tubeless; tube type; dengan ban dalam. Ban motor di daftar memakai salah satunya.', '无内胎；有内胎；带内胎。清单中的摩托车胎都标有其中一种。')],
    ['REINF', T('Reinforced motorcycle tyre for heavier scooters (ScootSmart 2 rear sizes, TT93GP rear).', 'Ban motor yang diperkuat untuk skutik yang lebih berat (ukuran belakang ScootSmart 2, TT93GP belakang).', '加强型摩托车胎，用于较重的踏板车（ScootSmart 2 后轮规格、TT93GP 后轮）。')],
    ['FR / RR, F / R', T('Front or rear only. Motorcycle front and rear patterns differ: do not fit a front tyre on the rear.', 'Khusus depan atau belakang. Pola depan dan belakang motor berbeda: jangan pasang ban depan di belakang.', '仅限前轮或后轮。摩托车前后花纹不同：不要把前轮胎装在后轮。')],
    ['WLT / OWL / BLT', T('White lettering, outline white lettering, black lettering (Grandtrek AT5 sizes).', 'Tulisan putih, tulisan putih bergaris luar, tulisan hitam (ukuran Grandtrek AT5).', '白字、白边字、黑字（Grandtrek AT5 规格）。')],
    ['DOT 2020', T('Production code: week and year. “2020” means week 20 of 2020. Sell older stock first.', 'Kode produksi: minggu dan tahun. “2020” berarti minggu ke-20 tahun 2020. Jual stok lama lebih dulu.', '生产代码：周与年。“2020” 表示 2020 年第 20 周。先卖旧库存。')],
    ['TWI', T('Wear indicator: raised bars in the grooves. When the tread is level with them the tyre must be replaced. Falken adds “Special Eyes” markers: the shape changes to show when to rotate and when to replace.', 'Indikator keausan: tonjolan di dalam alur. Bila telapak sudah rata dengannya, ban wajib diganti. Falken menambah tanda “Special Eyes”: bentuknya berubah untuk menunjukkan kapan rotasi dan kapan ganti.', '磨损指示：花纹沟内的凸条。胎面磨到与其齐平时必须更换。Falken 另有“Special Eyes”标记，形状变化提示何时换位、何时更换。')],
    ['OUTSIDE', T('Asymmetric tyres (Sport Maxx 050+, 060) must be mounted with this side facing out.', 'Ban asimetris (Sport Maxx 050+, 060) wajib dipasang dengan sisi ini menghadap ke luar.', '非对称胎（Sport Maxx 050+、060）安装时此面必须朝外。')],
  ],
  liH: T('Load index', 'Indeks beban', '载重指数'),
  liLead: T('Maximum load per tyre in kilograms. The replacement must have the same or a higher index. Truck tyres show two numbers (for example 147/143): single and dual fitment.', 'Beban maksimum per ban dalam kilogram. Ban pengganti harus berindeks sama atau lebih tinggi. Ban truk memakai dua angka (misalnya 147/143): pemasangan tunggal dan ganda.', '每条轮胎的最大载重（公斤）。替换胎指数须相同或更高。卡车胎有两个数字（例如 147/143）：单胎与双胎。'),
  liNote: T('Standard load index values (ETRTO/JATMA).', 'Nilai indeks beban standar (ETRTO/JATMA).', '标准载重指数（ETRTO/JATMA）。'),
  spH: T('Speed symbol', 'Simbol kecepatan', '速度符号'),
  spLead: T('The highest sustained speed the tyre is built for. The replacement must have the same or a higher symbol.', 'Kecepatan tertinggi yang dapat dipertahankan ban. Ban pengganti harus bersimbol sama atau lebih tinggi.', '轮胎可持续的最高速度。替换胎符号须相同或更高。'),
  spNote: T('Several sizes come in two ratings, for example Enasave EC300+ 185/65R15 in S and H, Grandtrek ST20 215/65R16 in H and S. Match what the car came with.', 'Beberapa ukuran tersedia dalam dua peringkat, misalnya Enasave EC300+ 185/65R15 dalam S dan H, Grandtrek ST20 215/65R16 dalam H dan S. Samakan dengan bawaan mobil.', '部分规格有两种等级，例如 Enasave EC300+ 185/65R15 有 S 和 H，Grandtrek ST20 215/65R16 有 H 和 S。按原车配置选择。'),
  calcH: T('Changing size', 'Mengganti ukuran', '更换规格'),
  calc1: T('Overall diameter = rim × 25.4 + 2 × (width × aspect ÷ 100). If a customer wants a different size (wider, or a bigger rim), the new overall diameter changes what the speedometer shows and the clearance in the wheel arch. Keep it as close to the original as possible, and check the car maker’s approved sizes before changing.', 'Diameter luar = pelek × 25,4 + 2 × (lebar × rasio ÷ 100). Bila pelanggan ingin ukuran lain (lebih lebar, atau pelek lebih besar), diameter luar yang baru mengubah angka di speedometer dan jarak di ruang roda. Jaga sedekat mungkin dengan aslinya, dan cek ukuran yang disetujui pabrikan mobil sebelum mengganti.', '外径 = 轮辋 × 25.4 + 2 ×（宽度 × 扁平比 ÷ 100）。顾客想换规格（更宽或更大轮辋）时，新外径会改变车速表读数和轮拱间隙。应尽量接近原规格，更换前请核对车厂认可的规格。'),
  calc2: T('The size tables on each pattern page give Dunlop’s measured inflated width and diameter, which is the number to compare.', 'Tabel ukuran di setiap halaman pola mencantumkan lebar dan diameter terukur Dunlop saat dipompa, angka itulah yang dibandingkan.', '各花纹页的规格表列有 Dunlop 实测的充气宽度和外径，可直接比较。'),
  calcLabel: T('Size comparison calculator', 'Kalkulator perbandingan ukuran', '规格对比计算器'),
  orig: T('Original size', 'Ukuran asli', '原规格'),
  next: T('New size', 'Ukuran baru', '新规格'),
  // strings used by retail.js in the browser
  js: {
    bad: T('Type sizes like 185/65R15.', 'Ketik ukuran seperti 185/65R15.', '请输入如 185/65R15 的规格。'),
    dia: T('Overall diameter', 'Diameter luar', '外径'),
    side: T('Sidewall height', 'Tinggi dinding samping', '胎侧高度'),
    width: T('Section width', 'Lebar penampang', '断面宽度'),
    diff: T('Difference {d}%.', 'Selisih {d}%.', '相差 {d}%。'),
    ok: T('', '', ''),
    warn: T('', '', ''),
    speed: T('At an indicated 100 km/h the car would travel {v} km/h.', 'Saat speedometer menunjukkan 100 km/jam, mobil sebenarnya melaju {v} km/jam.', '车速表显示 100 公里/小时时，实际车速约 {v} 公里/小时。'),
    count: T('{n} models', '{n} model', '{n} 款车型'),
  },
  truckLink: T('Truck and OTR sizes are explained in', 'Ukuran truk dan OTR dijelaskan di', '卡车和工程胎规格详见'),
  // technology
  tH1: T('Compounds, construction and tread design', 'Kompon, konstruksi dan desain telapak', '胶料、结构与花纹设计'),
  tLead: T('The terms used in the Dunlop and Falken catalogues, explained by what they do. A tyre is a balance of grip, wear, rolling resistance, comfort and noise; these are the technologies Dunlop and Falken name for it.', 'Istilah yang dipakai di katalog Dunlop dan Falken, dijelaskan dari fungsinya. Ban adalah keseimbangan antara cengkeraman, keausan, hambatan gulir, kenyamanan dan suara; inilah teknologi yang disebut Dunlop dan Falken untuk itu.', 'Dunlop 与 Falken 目录中的术语，按其作用解释。轮胎是抓地、耐磨、滚动阻力、舒适与噪音之间的平衡；以下是 Dunlop 与 Falken 为此列出的技术。'),
  groups: [
    ['compound', T('Compound: the rubber', 'Kompon: karetnya', '胶料')],
    ['construction', T('Construction: inside the tyre', 'Konstruksi: bagian dalam ban', '结构：轮胎内部')],
    ['tread', T('Tread design', 'Desain telapak', '花纹设计')],
    ['sidewall', T('Sidewall', 'Dinding samping', '胎侧')],
    ['moto', T('Motorcycle off-road', 'Off-road motor', '摩托车越野')],
    ['buying', T('Buying', 'Pembelian', '采购')],
  ],
  anH: T('Inside a tyre', 'Isi sebuah ban', '轮胎内部'),
  anLead: T('Tap a layer to lift it out and see the technology Dunlop and Falken build into it.', 'Ketuk satu lapisan untuk mengangkatnya dan melihat teknologi Dunlop dan Falken di dalamnya.', '点击某一层，将其抽出，查看 Dunlop 与 Falken 在其中采用的技术。'),
  explode: T('Take it apart', 'Bongkar lapisan', '拆开各层'),
  join: T('Put it back', 'Satukan lagi', '合上'),
  compoundSub: T('The rubber', 'Karetnya', '胶料'), treadSub: T('The pattern', 'Polanya', '花纹'),
  noTech: T('No named technology in our range for this layer.', 'Belum ada teknologi khusus di rangkaian kami untuk lapisan ini.', '我们的产品中此层没有特别命名的技术。'),
  otherH: T('Motorcycle off-road and buying', 'Off-road motor dan pembelian', '摩托车越野与采购'),
  layers: [
    ['tread', T('Tread', 'Telapak', '胎面'), T('The rubber that touches the road. Its compound decides grip, wear and fuel use; its pattern decides water clearing, noise and handling.', 'Karet yang menyentuh jalan. Komponnya menentukan cengkeraman, keausan dan konsumsi BBM; polanya menentukan pembuangan air, suara dan handling.', '与路面接触的橡胶。胶料决定抓地、磨耗和油耗；花纹决定排水、噪音和操控。')],
    ['band', T('Nylon band', 'Nylon band', '尼龙冠带'), T('Nylon cord wound over the steel belts. It holds them in place at speed and under load.', 'Benang nilon yang dililitkan di atas sabuk baja. Menahan sabuk tetap di tempatnya saat melaju kencang dan berbeban.', '缠绕在钢丝带束上的尼龙帘线，在高速和负载下固定带束层。')],
    ['belt', T('Steel belts', 'Sabuk baja', '钢丝带束'), T('Layers of steel cord under the tread. They keep the tread flat and stiff on the road.', 'Lapisan benang baja di bawah telapak. Menjaga telapak tetap rata dan kaku di jalan.', '胎面下的钢丝帘线层，使胎面平整、刚性好。')],
    ['ply', T('Casing ply', 'Casing ply', '胎体帘布'), T('The body cords from bead to bead. They carry the load and the air pressure. Radial or bias describes how they run.', 'Benang badan ban dari bead ke bead. Menahan beban dan tekanan angin. Radial atau bias menunjukkan arah benang ini.', '从胎圈到胎圈的胎体帘线，承受载荷和气压。子午线或斜交指的就是它的排列方式。')],
    ['sidewall', T('Sidewall', 'Dinding samping', '胎侧'), T('The rubber side of the tyre. It flexes for comfort, carries the size markings and takes kerb scuffs.', 'Sisi karet ban. Melentur untuk kenyamanan, memuat tulisan ukuran dan menahan gesekan trotoar.', '轮胎侧面的橡胶，弯曲以提供舒适性，印有规格标记，并承受路缘刮擦。')],
    ['liner', T('Inner liner', 'Inner liner', '气密层'), T('Airtight rubber on the inside. It keeps air in and moisture out of the casing; SP320 uses a new inner liner formula for this.', 'Karet kedap udara di bagian dalam. Menjaga udara tetap di dalam dan kelembapan tidak masuk ke casing; SP320 memakai formula inner liner baru untuk ini.', '内侧的气密橡胶，保持气压并防止水汽进入胎体；SP320 为此采用了新的气密层配方。')],
    ['bead', T('Bead', 'Bead', '胎圈'), T('A bundle of steel wire that locks the tyre onto the rim. SP571 has a reinforced bead structure for durability.', 'Gulungan kawat baja yang mengunci ban di pelek. SP571 memakai struktur bead yang diperkuat untuk daya tahan.', '把轮胎锁在轮辋上的钢丝束。SP571 采用加强胎圈结构以提高耐久性。')],
  ],
  what: T('What it is', 'Apa itu', '是什么'),
  does: T('What it does', 'Fungsinya', '作用'),
  notice: T('What the driver notices', 'Yang dirasakan pengemudi', '驾驶者的感受'),
  inRange: T('In our range', 'Di rangkaian kami', '我们供应的花纹'),
  // fitment
  fH1: T('Fitment by car', 'Ukuran ban per mobil', '按车型查轮胎规格'),
  fLead: T('{n} car models from {m} makes, with the sizes Dunlop lists for them and the Dunlop and Falken patterns we supply in each size. Use it to learn which sizes the common cars use, and to answer “what fits my car?”.', '{n} model mobil dari {m} merek, dengan ukuran yang dicantumkan Dunlop dan pola Dunlop dan Falken yang kami pasok di setiap ukuran. Gunakan untuk mempelajari ukuran mobil-mobil umum dan menjawab “ban apa yang cocok untuk mobil saya?”.', '{m} 个品牌共 {n} 款车型，列出 Dunlop 对应的规格以及我们在各规格供应的 Dunlop 和 Falken 花纹。可用来了解常见车型的规格，并回答“我的车配什么胎？”。'),
  search: T('Search car or size', 'Cari mobil atau ukuran', '搜索车型或规格'),
  make: T('Make', 'Merek', '品牌'),
  allMakes: T('All makes', 'Semua merek', '全部品牌'),
  model: T('Model', 'Model', '车型'),
  years: T('Years', 'Tahun', '年份'),
  sizesPatterns: T('Sizes and patterns', 'Ukuran dan pola', '规格与花纹'),
  empty: T('No car model matches. Search by size instead, or check the size on the old tyre.', 'Tidak ada model mobil yang cocok. Cari berdasarkan ukuran, atau cek ukuran di ban lama.', '没有匹配的车型。请改用规格搜索，或查看旧胎上的规格。'),
  emptyAsk: T('Ask us on WhatsApp', 'Tanya kami lewat WhatsApp', '通过 WhatsApp 询问'),
  fNote: T('Car models per size as listed on dunlop.co.id, December 2026. Only sizes in our list are shown. A model can use more than one size by variant: check the door-pillar placard or the old tyre. Motorcycle original fitments are on each motorcycle pattern page.', 'Model mobil per ukuran sesuai dunlop.co.id, Desember 2026. Hanya ukuran di daftar kami yang ditampilkan. Satu model bisa memakai lebih dari satu ukuran tergantung varian: cek stiker di pilar pintu atau ban lama. Ban bawaan motor ada di setiap halaman pola motor.', '各规格对应车型取自 dunlop.co.id（2026 年 12 月）。仅显示我们清单中的规格。同一车型不同版本可能使用不同规格：请核对门柱标签或旧胎。摩托车原配信息见各摩托车花纹页。'),
  multiH: T('One size, several patterns', 'Satu ukuran, beberapa pola', '同一规格，多款花纹'),
  multiLead: T('The sizes we supply in four or more car and SUV patterns. This is where a shop can offer a choice: eco, standard, comfort, premium or sport in the same size.', 'Ukuran yang kami pasok dalam empat pola mobil dan SUV atau lebih. Di sinilah toko bisa menawarkan pilihan: eco, standard, comfort, premium atau sport di ukuran yang sama.', '我们以四款或以上轿车及 SUV 花纹供应的规格。门店可在同一规格下提供节能、标准、舒适、高端或运动等选择。'),
  sizeCol: T('Size', 'Ukuran', '规格'),
  nPat: T('Patterns', 'Pola', '花纹数'),
  inList: T('In our list', 'Di daftar kami', '清单中的花纹'),
};

module.exports = function guides(line, R, { X, TABS, url, plink, lineAsk, allSources }) {
  const f = (o, vars = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  const head = (title, lead, extra = {}) => ({ crumbs: crumbsFor(line, [{ label: L(title) }]), h1: L(title), lead: L(lead), img: 'retail/dunlop-falken/tire/sp-sport-maxx-050-plus', ...extra });

  const { panes } = require('../shared');
  function reading() {
    const path = lineUrl(line, 'reading-a-tyre/');
    const cols = [[33, 59], [60, 86], [87, 113], [114, 123]];
    const js = Object.fromEntries(Object.entries(G.js).map(([k, v]) => [k, L(v)]));
    const EX = ['215/55 R17 94V', '185/65 R15 88H', '265/65 R17 112S'];
    const parts = Object.fromEntries(Object.entries(G.part).map(([k, [n, d]]) => [k, [L(n), L(d)]]));
    const dec = JSON.stringify({ parts, li: LI, sp: Object.fromEntries(SPEED) });
    const xp = (id, title, lead, list) => h`<div class="xp" data-xp>
      <h2 id="${id}" class="rt-h2">${L(title)}</h2>${lead ? h`<p>${L(lead)}</p>` : ''}
      <div class="xp-keys" role="tablist" aria-labelledby="${id}">${list.map(([k], i) => h`<button type="button" role="tab" class="mono" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-xp-k="${i}">${k}</button>`)}</div>
      <div class="xp-panels">${list.map(([k, v], i) => h`<div class="xp-p" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" data-xp-p="${i}"><b class="mono">${k}</b><p>${L(v)}</p></div>`)}</div>
    </div>`;
    const parts0 = h`<section class="sec rt dec-sec" aria-labelledby="r-dec"><div class="wrap">
  <div class="rt-head"><h2 id="r-dec">${L(G.decH)}</h2><p>${L(G.decLead)}</p></div>
  <div class="dec" data-dec="${dec}">
    <div class="dec-vis">
      <svg class="dec-wall" viewBox="0 0 600 300" aria-hidden="true">
        <defs><path id="dec-arc" d="M 48 300 A 252 252 0 0 1 552 300"/><radialGradient id="dec-g" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#2a2c30"/><stop offset="1" stop-color="#0c0d0f"/></radialGradient></defs>
        <path d="M 0 300 A 300 300 0 0 1 600 300 L 520 300 A 220 220 0 0 0 80 300 Z" fill="url(#dec-g)"/>
        <path d="M 80 300 A 220 220 0 0 1 520 300" fill="none" stroke="#3a3d42" stroke-width="2"/>
        <text class="dec-txt"><textPath href="#dec-arc" startOffset="50%" text-anchor="middle" data-dec-arc>${EX[0]}</textPath></text>
      </svg>
      <div class="dec-code" role="group" aria-label="${L(G.decH)}" data-dec-code></div>
      <div class="dec-ex"><span>${L(G.examples)}</span>${EX.map((x, i) => h`<button type="button" class="mono" data-dec-ex="${x}" aria-pressed="${i ? 'false' : 'true'}">${x}</button>`)}</div>
    </div>
    <div class="dec-card" aria-live="polite">
      <svg class="dec-diag" viewBox="0 0 320 220" aria-hidden="true" data-dec-diag>
        <rect class="dd-rim" x="110" y="150" width="100" height="70"/>
        <path class="dd-tyre" d="M 70 150 C 66 80 80 40 100 34 L 220 34 C 240 40 254 80 250 150 L 210 150 L 210 160 L 110 160 L 110 150 Z"/>
        <g class="dd-cords"><path d="M 90 50 L 90 145 M 120 36 L 120 150 M 160 34 L 160 150 M 200 36 L 200 150 M 230 50 L 230 145"/></g>
        <g class="dd-w"><path d="M 72 18 L 248 18 M 72 12 L 72 24 M 248 12 L 248 24"/></g>
        <g class="dd-a"><path d="M 272 34 L 272 150 M 266 34 L 278 34 M 266 150 L 278 150"/></g>
        <g class="dd-r"><path d="M 160 160 L 160 216 M 112 188 L 208 188"/></g>
        <g class="dd-l"><path d="M 160 -6 L 160 26 M 150 16 L 160 28 L 170 16"/></g>
        <g class="dd-s"><path d="M 20 120 A 34 34 0 0 1 60 88"/><path class="dd-needle" d="M 40 120 L 40 92"/></g>
      </svg>
      <p class="dec-k mono" data-dec-k></p>
      <p class="dec-big" data-dec-big></p>
      <p class="dec-t" data-dec-t></p>
    </div>
  </div>
  <noscript><dl class="rt-defs rt-defs-code">${G.size.map(([k, v]) => h`<div><dt class="mono">${k}</dt><dd>${L(v)}</dd></div>`)}</dl></noscript>
  <p class="rt-note">${L(G.sizeSrc)}</p>
</div></section>`;
    const look = h`<section class="sec sec-tight rt" aria-labelledby="r-li"><div class="wrap rt-two">
  <div class="look" data-li-look>
    <h2 id="r-li" class="rt-h2">${L(G.liTry)}</h2>
    <p>${L(G.liLead)}</p>
    <label class="look-row"><span class="sr-only">${L(G.liH)}</span><input type="range" min="60" max="123" value="94" data-li-in></label>
    <p class="look-out"><b class="mono" data-li-n>94</b><span><strong class="mono" data-li-kg>670 kg</strong> ${L(G.perTyre)}</span></p>
    <div class="look-bar"><span data-li-bar style="--v:.43"></span></div>
  </div>
  <div class="look" data-sp-look>
    <h2 class="rt-h2">${L(G.spTry)}</h2>
    <p>${L(G.spLead)}</p>
    <div class="look-sp" role="group" aria-label="${L(G.spH)}">${SPEED.map(([k], i) => h`<button type="button" class="mono" data-sp="${k}" aria-pressed="${k === 'V' ? 'true' : 'false'}">${k}</button>`)}</div>
    <div class="gauge"><svg viewBox="0 0 200 116" aria-hidden="true"><path class="g-bg" d="M 16 106 A 84 84 0 0 1 184 106"/><path class="g-fg" d="M 16 106 A 84 84 0 0 1 184 106" pathLength="100" data-sp-arc style="--v:80"/><line class="g-needle" x1="100" y1="106" x2="100" y2="34" data-sp-needle style="--deg:54deg"/><circle cx="100" cy="106" r="6"/></svg><p><b class="mono" data-sp-kmh>240</b> km/h</p></div>
    <p class="rt-note">${L(G.spNote)}</p>
  </div>
</div>
<div class="wrap"><details class="rt-more"><summary>${L(G.tables)}</summary>
  <div class="rt-two rt-two-wide">
    <div><h3 class="rt-h3">${L(G.liH)}</h3><div class="rt-li">${cols.map(([a, b]) => h`<table class="rt-table"><thead><tr><th scope="col">LI</th><th scope="col" class="num">kg</th></tr></thead><tbody>${Object.entries(LI).filter(([k]) => +k >= a && +k <= b).map(([k, v]) => h`<tr><th scope="row" class="mono">${k}</th><td class="num mono">${v}</td></tr>`)}</tbody></table>`)}</div><p class="rt-note">${L(G.liNote)}</p></div>
    <div><h3 class="rt-h3">${L(G.spH)}</h3><table class="rt-table rt-speed"><thead><tr><th scope="col">${L(G.spH)}</th><th scope="col" class="num">km/h</th></tr></thead><tbody>${SPEED.map(([k, v]) => h`<tr><th scope="row" class="mono">${k}</th><td class="num mono">${v}</td></tr>`)}</tbody></table></div>
  </div>
</details></div></section>`;
    const marks = h`<section class="sec sec-tight rt" aria-label="${L(G.marksH)}"><div class="wrap rt-two">
  ${xp('r-marks', G.marksH, G.marksLead, G.marks)}
  <div>${xp('r-fmt', G.fmtH, null, G.fmt)}
    <p class="rt-note">${L(G.truckLink)} <a href="${ctx.url('resources/reading-tire-sizes/')}">${ctx.lang === 'zh' ? '如何读懂卡车和工程胎尺寸' : ctx.lang === 'id' ? 'Cara membaca ukuran ban truk dan OTR' : 'How to read truck and OTR tire sizes'}</a>.</p></div>
</div></section>`;
    const calc = h`<section class="sec sec-tight rt" aria-labelledby="r-calc"><div class="wrap rt-two">
  <div>
    <h2 id="r-calc" class="rt-h2">${L(G.calcH)}</h2>
    <p>${L(G.calc1)}</p>
    <p>${L(G.calc2)}</p>
  </div>
  <form class="rt-calc" data-size-calc data-t="${JSON.stringify(js)}" data-orig="${L(G.orig)}" data-next="${L(G.next)}" aria-label="${L(G.calcLabel)}" onsubmit="return false">
    <div class="rt-field"><label for="c-a">${L(G.orig)}</label><input id="c-a" value="185/65R15" data-a autocomplete="off"></div>
    <div class="rt-field"><label for="c-b">${L(G.next)}</label><input id="c-b" value="195/55R16" data-b autocomplete="off"></div>
    <output class="rt-out" data-out aria-live="polite"></output>
  </form>
</div></section>`;
    const body = h`<section class="p3-sec rt"><div class="wrap">${panes([['pn-dec', L(G.decH), parts0], ['pn-li', `${L(G.liH)} · ${L(G.spH)}`, look], ['pn-marks', L(G.marksH), marks], ['pn-calc', L(G.calcH), calc]])}</div></section>`;
    return linePage({ line, path, title: `${L(G.rH1)} · ${L(line.name)}`, description: L(G.rLead), head: head(G.rH1, G.rLead), tabsHtml: tabs(line, TABS, 'reading-a-tyre/'), body, ctaMsg: lineAsk(path), scripts: ['retail.js'] });
  }

  function technology() {
    const path = lineUrl(line, 'technology/');
    const usedBy = (id) => R.patterns.filter((p) => (p.tech || []).includes(id));
    const byGroup = (g) => R.technology.filter((x) => x.group === g);
    const ids = (list) => list.map(R.techById).filter(Boolean);
    const LAYER_TECH = {
      tread: [[G.compoundSub, byGroup('compound')], [G.treadSub, byGroup('tread')]],
      band: [[null, ids(['jointless-band', 'full-edge-band', 'high-stability-band'])]],
      belt: [[null, ids(['wide-steel-belt'])]],
      ply: [[null, ids(['high-tension-ply', 'radial-vs-bias', 'c-tyre', 'carcass-mx'])]],
      sidewall: [[null, [...ids(['shinobi', 'flexible-sidewall']), ...byGroup('sidewall')]]],
      liner: [], bead: [],
    };
    const item = (x) => {
      const ps = usedBy(x.id);
      return h`<details class="an-t" id="${x.id}"><summary><strong>${L(x.name)}</strong><span>${L(x.notice)}</span></summary>
        <dl class="rt-defs"><div><dt>${L(G.what)}</dt><dd>${L(x.what)}</dd></div><div><dt>${L(G.does)}</dt><dd>${L(x.does)}</dd></div></dl>
        ${ps.length ? h`<p class="rt-used"><span>${L(G.inRange)}:</span> ${ps.map((p, i) => h`${i ? ', ' : ''}${plink(p)}`)}</p>` : ''}
      </details>`;
    };
    const svg = h`<svg class="an-svg" viewBox="0 -90 400 440" aria-hidden="true">
      <g class="ly ly-sidewall" data-ly="sidewall"><path d="M 66 74 C 44 120 44 236 104 304" /><path d="M 334 74 C 356 120 356 236 296 304" /></g>
      <g class="ly ly-ply" data-ly="ply"><path d="M 118 300 C 98 278 70 236 70 170 C 70 122 76 102 86 100 L 314 100 C 324 102 330 122 330 170 C 330 236 302 278 282 300 C 276 312 262 312 262 300 M 118 300 C 124 312 138 312 138 300" /></g>
      <g class="ly ly-liner" data-ly="liner"><path d="M 128 292 C 112 272 86 234 86 170 C 86 132 90 116 98 114 L 302 114 C 310 116 314 132 314 170 C 314 234 288 272 272 292" /></g>
      <g class="ly ly-bead" data-ly="bead"><circle cx="128" cy="304" r="10"/><circle cx="272" cy="304" r="10"/></g>
      <g class="ly ly-belt" data-ly="belt"><rect x="90" y="86" width="220" height="6" rx="2"/><rect x="96" y="77" width="208" height="6" rx="2"/></g>
      <g class="ly ly-band" data-ly="band"><rect x="80" y="67" width="240" height="7" rx="3"/></g>
      <g class="ly ly-tread" data-ly="tread"><path d="M 66 66 L 66 46 Q 68 30 84 30 L 316 30 Q 332 30 334 46 L 334 66 Z"/><g class="gr"><rect x="118" y="30" width="10" height="20"/><rect x="168" y="30" width="10" height="20"/><rect x="222" y="30" width="10" height="20"/><rect x="272" y="30" width="10" height="20"/></g></g>
    </svg>`;
    const inside = h`<section class="sec rt an-sec" aria-labelledby="t-an"><div class="wrap">
  <div class="rt-head"><h2 id="t-an">${L(G.anH)}</h2><p>${L(G.anLead)}</p></div>
  <div class="an" data-an data-on="tread">
    <div class="an-vis">
      ${svg}
      <button type="button" class="btn btn-line an-x" data-an-x aria-pressed="false" data-a="${L(G.explode)}" data-b="${L(G.join)}"><span>${L(G.explode)}</span></button>
    </div>
    <div class="an-side">
      <div class="an-keys" role="tablist" aria-label="${L(G.anH)}">${G.layers.map(([k, n], i) => h`<button type="button" role="tab" id="an-t-${k}" aria-controls="an-p-${k}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-an-k="${k}"><i class="sw sw-${k}" aria-hidden="true"></i>${L(n)}</button>`)}</div>
      ${G.layers.map(([k, n, d]) => h`<div class="an-p" role="tabpanel" id="an-p-${k}" aria-labelledby="an-t-${k}" data-an-p="${k}">
        <h3>${L(n)}</h3><p class="an-d">${L(d)}</p>
        ${LAYER_TECH[k].length ? LAYER_TECH[k].map(([sub, list]) => h`${sub ? h`<h4 class="an-sub">${L(sub)}</h4>` : ''}<div class="an-list">${list.map(item)}</div>`) : h`<p class="rt-note">${L(G.noTech)}</p>`}
      </div>`)}
    </div>
  </div>
</div></section>`;
    const rest = h`<section class="sec sec-tight rt" aria-labelledby="t-other"><div class="wrap">
  <div class="rt-head"><h2 id="t-other">${L(G.otherH)}</h2></div>
  <div class="an-list an-list-2">${[...byGroup('moto'), ...byGroup('buying')].map(item)}</div>
</div></section>`;
    const cat = h`<section class="sec sec-tight rt rt-band" aria-labelledby="h-sheets"><div class="wrap">
  <div class="rt-head"><h2 id="h-sheets">${L(G.sheetsH)}</h2><p>${L(G.sheetsLead)}</p></div>
  ${sheets([...R.TECH_SHEETS, ...['maxx050-1', 'blue-2', 'enasave-1', 'at5-1', 'direzza-1', 'mx34-2'].map((x) => `retail/dunlop-falken/sheet/${x}`)], G.sheetsH)}
</div></section>`;
    const body = h`<section class="p3-sec rt"><div class="wrap">${panes([['pn-in', L(G.anH), inside], ['pn-other', L(G.otherH), rest], ['pn-cat', L(G.sheetsH), cat]])}</div></section>
${sourceList(allSources.filter((x) => x !== 'src-cph-retail-stock' && x !== 'src-dunlop-website'))}`;
    return linePage({ line, path, title: `${L(G.tH1)} · ${L(line.name)}`, description: L(G.tLead), head: head(G.tH1, G.tLead), tabsHtml: tabs(line, TABS, 'technology/'), body, ctaMsg: lineAsk(path), scripts: ['retail.js'] });
  }

  function fitment() {
    const path = lineUrl(line, 'fitment/');
    const V = R.vehicles;
    const makes = [...new Set(V.map((v) => v.brand))];
    const bySlug = (slug) => R.patterns.find((p) => p.slug === slug);
    const multi = [...R.bySize.entries()].filter(([, set]) => set.size >= 4).sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));
    const lead = f(G.fLead, { n: V.length, m: makes.length });
    const body = h`
<section class="sec sec-tight rt" aria-label="${L(G.fH1)}"><div class="wrap">
  <div class="rt-filter" data-fit-controls data-count-t="${L(G.js.count)}">
    <div class="rt-field rt-field-q"><label for="f-q">${L(G.search)}</label><input id="f-q" type="search" placeholder="Avanza, Xpander, 185/65R15" autocomplete="off" data-q></div>
    <div class="rt-field"><label for="f-make">${L(G.make)}</label><select id="f-make" data-make><option value="">${L(G.allMakes)}</option>${makes.map((m) => h`<option>${m}</option>`)}</select></div>
  </div>
  <p class="rt-count" role="status" data-count>${f(G.js.count, { n: V.length })}</p>
  <div class="rt-scroll"><table class="rt-table rt-fit" data-list>
    <thead><tr><th scope="col">${L(G.make)}</th><th scope="col">${L(G.model)}</th><th scope="col">${L(G.years)}</th><th scope="col">${L(G.sizesPatterns)}</th></tr></thead>
    <tbody>${V.map((v) => {
      const sizes = [...new Set(v.fits.map((x) => x.size))];
      return h`<tr data-make="${v.brand}" data-text="${`${v.brand} ${v.model} ${sizes.join(' ')}`.toLowerCase()}">
        <td>${v.brand}</td><th scope="row">${v.model}</th><td class="rt-muted">${v.years.join(', ')}</td>
        <td><ul class="rt-fitlines">${sizes.map((sz) => h`<li><span class="mono">${sz}</span><span>${v.fits.filter((x) => x.size === sz).map((x, j) => h`${j ? ', ' : ''}${plink(bySlug(x.slug))}`)}</span></li>`)}</ul></td></tr>`;
    })}</tbody>
  </table></div>
  <div class="rt-empty" data-empty hidden><p>${L(G.empty)}</p>${C.waBtn(L(G.emptyAsk), lineAsk(path), 'wa')}</div>
  <p class="rt-note">${L(G.fNote)}</p>
</div></section>
<section class="sec sec-tight rt" aria-labelledby="f-multi"><div class="wrap">
  <div class="rt-head"><h2 id="f-multi">${L(G.multiH)}</h2><p>${L(G.multiLead)}</p></div>
  <div class="rt-scroll"><table class="rt-table">
    <thead><tr><th scope="col">${L(G.sizeCol)}</th><th scope="col" class="num">${L(G.nPat)}</th><th scope="col">${L(G.inList)}</th></tr></thead>
    <tbody>${multi.map(([sz, set]) => h`<tr><th scope="row" class="mono">${sz}</th><td class="num mono">${set.size}</td><td>${[...set].map(bySlug).sort((a, b) => (a.status === 'legacy') - (b.status === 'legacy')).map((p, j) => h`${j ? ', ' : ''}${plink(p, p.status === 'legacy' ? 'rt-muted' : '')}`)}</td></tr>`)}</tbody>
  </table></div>
</div></section>
${sourceList(['src-dunlop-website', 'src-cph-retail-stock'], [TX.notPromise])}`;
    return linePage({ line, path, title: `${L(G.fH1)} · ${L(line.name)}`, description: lead, head: head(G.fH1, lead), tabsHtml: tabs(line, TABS, 'fitment/'), body, ctaMsg: lineAsk(path), scripts: ['retail.js'] });
  }

  // The per-car fitment table is covered by the site-wide car finder (Cari per mobil), so it is not built.
  return [reading(), technology()];
};
