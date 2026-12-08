// GS Astra batteries for shops, from Katalog GS Astra 2020 (src-gs-astra-2020).
// Spec tables are copied row by row from the catalogue (pages 7 to 21); the "Keunggulan" lists are
// translated from the same pages. apps.json holds the catalogue's battery-per-vehicle lists
// (pages 13 to 19 cars and commercial vehicles, 22 to 24 motorcycles), read from the PDF.
// Nothing here comes from elsewhere. Pictures are cut from the catalogue pages.
const T = (en, id, zh) => ({ en, id, zh });
const apps = require('./apps.json');
const { parseRows, registerPairs } = require('../batteries/types');

const SOURCE = 'src-gs-astra-2020';
const IMG = 'retail/gs-astra';

// Column orders as printed. n = JIS type (new), o = old JIS name, ah = capacity, cca, L W H TH in mm,
// acid = acid volume in litres, lay = layout number, term = terminal letter.
const FAMILIES = [
  {
    slug: 'premium', name: 'GS Premium', kind: 'conventional', use: 'car', page: 6, img: `${IMG}/premium`,
    tag: T('Conventional, filled with battery acid at the shop', 'Konvensional, diisi accu zuur di toko', '传统型，在门店加注电解液'),
    features: [
      T('Conventional car battery: trusted quality, strong and long-lasting.', 'Aki konvensional untuk mobil dengan kualitas terpercaya, kuat dan awet.', '传统汽车蓄电池：品质可靠，坚固耐用。'),
      T('Special Quick Activation: full power straight after it is filled with battery acid.', 'Special Quick Activation: aki langsung bertenaga optimal segera setelah diisi accu zuur.', '快速激活：加注电解液后即可发挥最佳性能。'),
      T('OEM quality: the first choice of almost every vehicle maker in Indonesia.', 'OEM Quality: menjadi pilihan utama hampir seluruh produsen kendaraan bermotor di Indonesia.', 'OEM 品质：印尼几乎所有汽车制造商的首选。'),
    ],
    cols: ['n', 'o', 'ah', 'L', 'W', 'H', 'TH', 'acid', 'lay', 'term'],
    rows: `32B20R NS40 32 197 129 203 227 2.6 2 B
32B20L NS40L 32 197 129 203 227 2.6 1 B
34B19R - 34 187 127 203 227 2.5 2 B
34B19L - 34 187 127 203 227 2.5 1 B
36B20R NS40Z 35 197 129 203 227 2.4 2 B
36B20L NS40ZL 35 197 129 203 227 2.4 1 B
36B20L(S) NS40ZL(S) 35 197 129 203 227 2.4 1 A
32C24R N40 40 238 135 207 232 3.3 2 A
46B24R NS60 45 238 129 203 227 3.2 2 B
46B24L NS60L 45 238 129 203 227 3.2 1 B
46B24R(S) NS60(S) 45 238 129 203 227 3.2 2 A
46B24L(S) NS60L(S) 45 238 129 203 227 3.2 1 A
48D26R N50 50 260 173 204 225 5.0 2 A
48D26L N50L 50 260 173 204 225 5.0 1 A
55D26R N50Z 60 260 173 204 225 4.8 2 A
55D26L N50ZL 60 260 173 204 225 4.8 1 A
55D23R - 60 232 173 204 225 3.9 2 A
55D23L - 60 232 173 204 225 3.9 1 A
65D26R NS70 65 260 173 204 225 4.7 2 A
65D26L NS70L 65 260 173 204 225 4.7 1 A
80D26L NX110-5L 70 260 173 204 225 4.5 1 A
65D31R N70 70 306 173 204 225 5.6 2 A
75D31R N70Z 75 306 173 204 225 5.4 2 A
75D31L N70ZL 75 306 173 204 225 5.4 1 A
95D31R NX120-7 80 306 173 204 225 5.2 2 A
95D31L NX120-7L 80 306 173 204 225 5.2 1 A
95E41R N100 100 410 176 213 234 7.8 2 A
115F51 N120 120 505 182 213 257 9.9 2 A
145G51 N150 150 508 222 213 257 12.0 2 A
190H52 N200 200 521 278 220 270 16.4 2 A
555-59 - 55 248 175 190 190 3.5 1 A
580-24C - 80 308 175 190 190 4.0 1 A`,
  },
  {
    slug: 'hybrid', name: 'GS Hybrid', kind: 'hybrid', use: 'car', page: 8, img: `${IMG}/hybrid`,
    tag: T('Low maintenance, ready to use', 'Minim perawatan, siap pakai', '低维护，即装即用'),
    features: [
      T('Low maintenance: hybrid technology means less water evaporates, so topping up is needed 4 to 5 times less often than with a conventional battery.', 'Minim perawatan: teknologi Hybrid membuat penguapan air aki lebih rendah, penambahan air aki 4 sampai 5 kali lebih lama dibanding aki konvensional.', '低维护：混合技术减少水分蒸发，补水间隔是传统蓄电池的 4 至 5 倍。'),
      T('Ready to use: filled with factory-standard battery acid and already charged.', 'Siap pakai: sudah terisi accu zuur standar pabrik dan sudah terisi setrum.', '即装即用：出厂已加注标准电解液并已充电。'),
      T('Electrolyte indicator: shows the acid level and the charge at a glance.', 'Indikator elektrolit: untuk mengetahui kondisi permukaan, isi air aki dan daya setrum aki.', '电解液指示器：一眼看出液位和电量。'),
    ],
    cols: ['n', 'o', 'ah', 'L', 'W', 'H', 'TH', 'lay', 'term'],
    rows: `32B20R NS40 32 197 129 203 227 2 B
34B19R - 34 187 127 203 227 2 A
34B19L(S) - 34 187 127 203 227 1 A
36B20R NS40Z 35 197 129 203 227 2 B
36B20L NS40ZL 35 197 129 203 227 1 B
46B24R NS60 45 238 129 203 227 2 B
46B24L NS60L 45 238 129 203 227 1 B
46B24R(S) NS60(S) 45 238 129 203 227 2 A
46B24L(S) NS60L(S) 45 238 129 203 227 1 A
48D26R N50 50 260 173 204 225 2 A
55D23L - 60 232 173 204 225 1 A
55D26R N50Z 60 260 173 204 225 2 A
65D26R NS70 65 260 173 204 225 2 A
80D26L NX110-5L 70 260 173 204 225 1 A
65D31R N70 70 306 173 204 225 2 A
75D31R N70Z 75 306 173 204 225 2 A`,
  },
  {
    slug: 'maintenance-free', name: 'GS Maintenance Free', kind: 'mf', use: 'car', page: 9, img: `${IMG}/mf`,
    tag: T('No topping up, ever', 'Tanpa tambah air aki', '免维护，无需补水'),
    features: [
      T('Built for Indonesia’s tropical climate.', 'Tangguh untuk iklim tropis Indonesia, didesain khusus untuk iklim tropis Indonesia.', '专为印尼热带气候设计。'),
      T('No maintenance: no checking or topping up the water, which saves time and service cost.', 'Tanpa perawatan: tidak perlu lagi mengecek dan menambah air aki, sehingga menghemat waktu dan biaya perawatan.', '免维护：无需检查或补水，省时省钱。'),
      T('High starting power: holds its charge longer, good for cars that are not driven often and for cold starts.', 'Daya start tinggi: menyimpan energi lebih lama, cocok untuk kendaraan yang relatif jarang dipakai atau pada kondisi mesin dingin.', '启动力强：储电时间更长，适合不常用的车辆和冷启动。'),
      T('No corrosion: keeps the battery and engine bay clean.', 'Bebas korosi/karat: kebersihan ruang mesin dan aki lebih terjaga.', '无腐蚀：保持蓄电池和发动机舱清洁。'),
    ],
    cols: ['n', 'o', 'ah', 'cca', 'L', 'W', 'H', 'TH'],
    rows: `32B20R NS40 32 225 197 129 203 227
34B19L - 34 272 187 127 203 227
36B20R NS40Z 35 274 197 129 203 227
36B20L NS40ZL 35 274 197 129 203 227
46B24R NS60 45 325 238 129 203 227
46B24L NS60L 45 325 238 129 203 227
46B24R(S) NS60(S) 45 325 238 129 203 227
46B24L(S) NS60L(S) 45 325 238 129 203 227
48D26R N50 50 278 260 173 204 225
55D26R N50Z 60 348 260 173 204 225
65D26R NS70 65 413 260 173 204 225
55D23L - 60 356 232 173 204 225
80D26L NX110-5L 70 582 260 173 204 225
65D31R N70 70 389 306 173 204 225
75D31R N70Z 75 447 306 173 204 225`,
    note: T('Every type has an electrolyte indicator and a double-sealed lid.', 'Semua tipe dilengkapi indikator elektrolit dan tutup double sealed.', '所有型号均配电解液指示器和双重密封盖。'),
  },
  {
    slug: 'oem', name: 'GS OEM', kind: 'mf', use: 'car', page: 10, img: `${IMG}/oem`,
    tag: T('The battery fitted at the factory', 'Aki bawaan pabrik mobil', '原厂配套蓄电池'),
    features: [
      T('OEM quality: the first choice of vehicle makers in Indonesia.', 'OEM Quality: pilihan utama produsen kendaraan bermotor di Indonesia.', 'OEM 品质：印尼汽车制造商的首选。'),
      T('No maintenance: no checking or topping up the water.', 'Tanpa perawatan: tidak perlu lagi mengecek dan menambah air aki.', '免维护：无需检查或补水。'),
      T('No corrosion: keeps the battery and engine bay clean.', 'Bebas korosi/karat: kebersihan ruang mesin dan aki lebih terjaga.', '无腐蚀：保持蓄电池和发动机舱清洁。'),
    ],
    cols: ['n', 'ah', 'cca', 'L', 'W', 'H', 'TH'],
    rows: `355LN2 60 360 242 175 190 190
370LN3 65 490 278 175 190 190
55B24LS 45 420 240 129 204 225`,
  },
  {
    slug: 'calcium', name: 'GS Calcium', kind: 'calcium', use: 'car', page: 11, img: `${IMG}/calcium`, extra: `${IMG}/calchart`,
    tag: T('More power in the same size', 'Performa ekstra dengan dimensi sama', '同尺寸，更强性能'),
    features: [
      T('New active material gives more capacity without changing the size: 20% more Ah (55 Ah against 45 Ah for an ordinary battery of the same size).', 'Inovasi material aktif terbaru menghasilkan kapasitas lebih tinggi tanpa mengubah ukuran: kapasitas Ah 20% lebih tinggi (55 Ah dibanding 45 Ah aki biasa).', '新型活性材料在尺寸不变的情况下提高容量：容量高 20%（55 Ah 对比同尺寸普通蓄电池的 45 Ah）。'),
      T('Additives and a stronger grid design give high starting power and durability: 40% more CCA.', 'Penambahan zat aditif dan penguatan desain grid menghasilkan daya starter besar dan berdaya tahan tinggi: kapasitas CCA 40% lebih tinggi.', '添加剂与强化板栅设计带来强劲启动力和耐久性：CCA 高 40%。'),
      T('Ceramic vent plug, high ampere, high CCA, high durability on every type.', 'Ceramic vent plug, Hi-Ampere, Hi-CCA dan Hi-Durability di semua tipe.', '所有型号均配陶瓷排气塞，高电流、高 CCA、高耐久。'),
    ],
    cols: ['n', 'ah', 'cca', 'L', 'W', 'H', 'TH'],
    rows: `65B24 55 460 240 129 204 225
65B24L 55 460 240 129 204 225
65B24LS 55 460 240 129 204 225
75D23L 65 465 230 171 204 225
105D31 80 655 306 173 204 225
105D31L 80 655 306 173 204 225`,
    // Page 11 chart: same size, more capacity and CCA.
    gain: { ah: [45, 55], ahPct: 20, ccaPct: 40 },
  },
  {
    slug: 'iss', name: 'GS ISS', kind: 'iss', use: 'car', page: 12, img: `${IMG}/iss`,
    tag: T('For cars with idling start-stop', 'Untuk mobil Idling Start Stop', '适用于怠速启停车辆'),
    features: [
      T('Specially designed for ISS (idling start-stop) cars.', 'Specially designed for ISS car: dirancang khusus untuk mobil dengan Idling Start Stop System.', '专为怠速启停（ISS）车辆设计。'),
      T('Takes in a large amount of electrical energy in a short time (regenerated energy).', 'Mampu menerima energi listrik dalam jumlah besar dalam waktu singkat.', '能在短时间内吸收大量电能（回收能量）。'),
      T('High performance, so the battery lasts.', 'Memiliki performa tinggi sehingga aki memiliki daya tahan tinggi.', '性能强劲，经久耐用。'),
    ],
    cols: ['n', 'ah', 'cca', 'L', 'W', 'H', 'TH'],
    rows: `Q85 65 520 230 171 200 225
S95 72 622 260 173 204 225`,
    note: T('Both types: quick charge and start-stop.', 'Kedua tipe: quick charge dan start stop.', '两款均支持快速充电与启停。'),
  },
  {
    slug: 'motorcycle', name: 'GS Premium (motor)', kind: 'conventional', use: 'moto', page: 20, img: `${IMG}/moto`,
    tag: T('Motorcycle batteries with acid pack', 'Aki motor dengan accu zuur', '摩托车蓄电池（附电解液）'),
    features: [
      T('Higher starting current and faster charging: the Polymion separator gives 30% more starting power and shortens charging time (GM series).', 'Arus start lebih tinggi dan waktu penyetruman lebih cepat: separator “Polymion” menghasilkan kemampuan start 30% lebih tinggi dan menyingkat waktu penyetruman aki (seri GM).', '启动电流更高、充电更快：“Polymion”隔板使启动能力提高 30%，并缩短充电时间（GM 系列）。'),
      T('Comes with factory-standard battery acid, so the battery works at its best and lasts.', 'Dilengkapi accu zuur standar pabrik sehingga kerja aki maksimal dan awet.', '附带出厂标准电解液，性能最佳、经久耐用。'),
      T('OEM quality: the choice of almost every vehicle maker in Indonesia.', 'OEM Quality: menjadi pilihan hampir seluruh produsen kendaraan bermotor di Indonesia.', 'OEM 品质：印尼几乎所有车辆制造商的选择。'),
    ],
    cols: ['n', 'v', 'ah', 'L', 'W', 'H', 'acid', 'term'],
    rows: `12N10-3B 12 10 136 92 146 0.81 D
12N5-3B 12 5 121 61 131 0.42 D
12N9-4B-1 12 9 136 76 143 0.6 G
GM2,5A-3C-2 12 2.5 81 71 106 0.24 B
GM3-3B 12 3 99 57 111 0.25 D
GM5Z-3B 12 5 121 61 131 0.42 D
GM7B-4B 12 7 151 61 131 0.49 E`,
    ahBasis: 10,
  },
  {
    slug: 'sealed-mf', name: 'GS Sealed MF (VRLA)', kind: 'vrla', use: 'moto', page: 21, img: `${IMG}/motomf`,
    tag: T('Sealed, spill-proof motorcycle batteries', 'Aki motor kering, anti tumpah', '密封防漏摩托车蓄电池'),
    features: [
      T('Maintenance free: Valve Regulated Lead Acid technology, no water to add.', 'Bebas perawatan: dengan teknologi Valve Regulated Lead Acid, aki tidak perlu ditambahkan air lagi.', '免维护：阀控式铅酸（VRLA）技术，无需加水。'),
      T('Ready to use: filled with factory-standard acid and charged.', 'Siap pakai: sudah terisi accu zuur standar pabrik dan sudah terisi setrum.', '即装即用：出厂已加注电解液并已充电。'),
      T('Spill-proof: the AGM (Absorbent Glass Mat) separator holds the acid.', 'Anti tumpah/bocor: accu zuur dijamin tidak tumpah atau bocor karena memakai separator AGM (Absorbent Glass Mat).', '防溢漏：AGM（吸附式玻璃纤维）隔板吸附电解液。'),
      T('Long-lasting: lead-calcium grid holds the charge longer with low self-discharge, so the battery does not go flat quickly.', 'Awet dan tahan lama: grid lead calcium alloy menyimpan setrum lebih lama dan hanya sedikit kehilangan muatan (low self discharge), sehingga aki tidak cepat soak.', '经久耐用：铅钙合金板栅储电更久、自放电低，不易亏电。'),
      T('Safer: a safety valve releases gas when overcharged so the battery does not swell; a ceramic filter keeps sparks away from the gas inside.', 'Lebih aman: katup pengaman melepas gas bila terjadi overcharging agar aki tidak menggelembung; filter keramik menahan kontak api dengan gas dari dalam.', '更安全：过充时安全阀排气，防止鼓包；陶瓷过滤器阻隔火花与内部气体接触。'),
    ],
    cols: ['n', 'v', 'ah', 'L', 'W', 'H', 'term'],
    rows: `GTZ4V 12 3 113 70 85 A
GTZ5S 12 3.5 113 70 85 A
GTZ6V 12 5 113 70 105 A
GTZ7S 12 5.5 113 70 105 A
GTZ7V 12 6 113 70 120 A
GTZ8V 12 7.4 113 70 130 A
GT6A 12 5 121 61 131 A`,
    note: T('GS Gold (GTZ5S) comes with a 2-year warranty.', 'GS Gold (GTZ5S) bergaransi 2 tahun.', 'GS Gold（GTZ5S）提供 2 年质保。'),
    ahBasis: 10,
  },
].map((f) => ({ ...f, rows: parseRows(f.rows, f.cols), source: { id: SOURCE, page: f.page } }));
FAMILIES.forEach((f) => { registerPairs(f.rows); if (f.mf) registerPairs(f.mf); });

const FACTS = {
  since: 1972,
  milestones: [
    [1972, T('PT GS Battery founded on 19 December 1972.', 'PT GS Battery didirikan pada 19 Desember 1972.', 'PT GS Battery 于 1972 年 12 月 19 日成立。')],
    [1976, T('First batteries supplied to vehicle makers (OEM).', 'Aki pertama mulai dipasok ke pelanggan OEM.', '首批蓄电池开始供应整车厂（OEM）。')],
    [2002, T('VRLA motorcycle battery launched.', 'Peluncuran aki motor jenis VRLA.', '推出 VRLA 摩托车蓄电池。')],
    [2011, T('Full maintenance-free car battery launched for Indonesia.', 'Peluncuran aki tipe Full Maintenance Free untuk pasar Indonesia.', '面向印尼推出全免维护汽车蓄电池。')],
    [2016, T('Battery for idling start-stop cars launched.', 'Peluncuran aki mobil dengan teknologi Idling Start Stop System.', '推出怠速启停车辆蓄电池。')],
    [2017, T('GS MF LN series and GS Calcium launched; QR code added to every battery.', 'Peluncuran GS MF tipe LN dan GS Calcium; QR code mulai dipasang di aki.', '推出 GS MF LN 系列和 GS Calcium；蓄电池加印二维码。')],
    [2021, T('300 million vehicle batteries produced.', 'Mencapai produksi 300 juta unit aki kendaraan bermotor.', '累计生产 3 亿只车用蓄电池。')],
  ],
  maker: T('Made by PT GS Battery (plants in Karawang and Semarang) and distributed by PT Astra Otoparts Tbk.', 'Diproduksi oleh PT GS Battery (pabrik di Karawang dan Semarang) dan dipasarkan oleh PT Astra Otoparts Tbk.', '由 PT GS Battery（工厂位于卡拉旺和三宝垄）生产，PT Astra Otoparts Tbk 经销。'),
  genuine: T('Genuine GS Astra batteries carry the Astra Otoparts logo (distributor) and the GS Battery logo (maker), and a QR code on top of the case to register the battery.', 'Aki GS Astra asli memiliki logo PT Astra Otoparts Tbk (distributor) dan logo PT GS Battery (produsen), serta QR code di sisi atas kontainer untuk registrasi aki.', '正品 GS Astra 蓄电池印有 Astra Otoparts（经销商）和 GS Battery（制造商）标志，壳体顶部有用于登记的二维码。'),
};

module.exports = {
  SOURCE, SOURCE_IDS: { catalogue: SOURCE }, IMG, FAMILIES, FACTS, apps,
  HERO: `${IMG}/cover`, brand: 'GS Astra',
  bySlug: (s) => FAMILIES.find((f) => f.slug === s),
};
