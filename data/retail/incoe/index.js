// INCOE batteries for shops, from Katalog INCOE 2019 (src-incoe-2019), PT Century Batteries Indonesia.
// Spec tables are copied row by row from catalogue pages 11 to 37; the feature lists are translated
// from the same pages. apps.json is the catalogue's battery-per-vehicle list (pages 22 to 33),
// read from the PDF. Pictures are the catalogue's own section pictures.
const T = (en, id, zh) => ({ en, id, zh });
const apps = require('./apps.json');
const { parseRows, registerPairs } = require('../batteries/types');

const SOURCE = 'src-incoe-2019';
const IMG = 'retail/incoe';

const JIS_FULL = ['o', 'n', 'v', 'ah', 'cca', 'rc', 'L', 'W', 'H', 'TH'];
const FAMILIES = [
  {
    slug: 'premium', name: 'INCOE Premium', kind: 'conventional', use: 'car', page: 11, img: `${IMG}/jis`,
    tag: T('Conventional, filled with battery acid at the shop', 'Konvensional, diisi accu zuur di toko', '传统型，在门店加注电解液'),
    features: [
      T('Conventional battery of prime quality.', 'Aki konvensional dengan kualitas prima.', '优质传统蓄电池。'),
      T('Powered up straight after it is filled with battery acid.', 'Aki langsung bertenaga setelah diisi accu zuur.', '加注电解液后即可使用。'),
      T('Trusted as original equipment by car makers in Indonesia.', 'Dipercaya sebagai suku cadang asli oleh produsen mobil di Indonesia.', '被印尼汽车制造商选作原厂配件。'),
      T('Types for every kind of car.', 'Tersedia dalam berbagai tipe untuk semua jenis mobil.', '型号齐全，适配各类车型。'),
    ],
    cols: [...JIS_FULL, 'plates', 'kg', 'acid', 'lay', 'term'],
    rows: `NS40 32B20R 12 32 243 36 197 129 203 227 9 5.9 2.7 1 B
NS40(S) 32B20R(S) 12 32 243 36 197 129 203 227 9 5.9 2.7 1 A
NS40L 32B20L 12 32 243 36 197 129 203 227 9 5.9 2.7 2 B
NS40Z 36B20R 12 35 288 39 197 129 203 227 11 6.9 2.6 1 B
NS40ZL 36B20L 12 35 288 39 197 129 203 227 11 6.9 2.6 2 B
NS40ZL(S) 36B20L(S) 12 35 288 39 197 129 203 227 11 6.9 2.6 2 A
N40 32C24R 12 40 249 40 238 129 203 227 11 7.0 3.2 1 A
NS60 46B24R 12 45 341 56 238 129 203 227 13 8.0 3.0 1 B
NS60L 46B24L 12 45 341 56 238 129 203 227 13 8.0 3.0 2 B
NS60(S) 46B24R(S) 12 45 341 56 238 129 203 227 13 8.0 3.0 1 A
NS60L(S) 46B24L(S) 12 45 341 56 238 129 203 227 13 8.0 3.0 2 A
N50 48D26R 12 50 278 72 260 173 204 225 9 8.4 5.3 1 A
N50L 48D26L 12 50 278 72 260 173 204 225 9 8.4 5.3 2 A
N50Z 55D26R 12 60 365 82 260 173 204 225 11 9.9 5.1 1 A
N50ZL 55D26L 12 60 365 82 260 173 204 225 11 9.9 5.1 2 A
55D23R 55D23R 12 60 373 74 232 173 204 225 11 10.2 4.2 1 A
55D23L 55D23L 12 60 373 74 232 173 204 225 11 10.2 4.2 2 A
NS70 65D26R 12 65 433 89 260 173 204 225 13 10.4 4.9 1 A
NS70L 65D26L 12 65 433 89 260 173 204 225 13 10.4 4.9 2 A
NX110-5 80D26R 12 68 490 103 260 173 204 225 13 10.6 4.7 1 A
NX110-5L 80D26L 12 68 490 103 260 173 204 225 13 10.6 4.7 2 A
N70 65D31R 12 70 408 97 306 173 204 225 13 11.1 6.0 1 A
N70L 65D31L 12 70 408 97 306 173 204 225 13 11.1 6.0 2 A
N70Z 75D31R 12 75 469 116 306 173 204 225 15 12.4 5.7 1 A
N70ZL 75D31L 12 75 469 116 306 173 204 225 15 12.4 5.7 2 A
NX120-7 95D31R 12 80 653 125 306 173 204 225 17 14.0 5.2 1 A
NX120-7L 95D31L 12 80 653 125 306 173 204 225 17 14.0 5.2 2 A`,
  },
  {
    slug: 'gold', name: 'INCOE Gold', kind: 'hybrid', use: 'car', page: 12, img: `${IMG}/range`,
    tag: T('More power, filled at the factory', 'Tenaga lebih besar, terisi dari pabrik', '动力更强，出厂已加液'),
    features: [
      T('More power.', 'Tenaga lebih besar.', '动力更强。'),
      T('Filled with battery acid at the factory.', 'Telah terisi accu zuur dari pabrik.', '出厂已加注电解液。'),
      T('Lower evaporation: the water needs topping up less often.', 'Tingkat penguapan lebih rendah, jarang menambah air aki.', '蒸发更少，补水次数更少。'),
      T('Calcium on the negative plate, so it needs recharging less often.', 'Kalsium pada plate negatif, sehingga lebih jarang perlu disetrum ulang.', '负极板含钙，延长充电间隔。'),
    ],
    cols: [...JIS_FULL, 'kg', 'hold', 'lay', 'term'],
    rows: `NS40 32B20R 12 32 300 36 195 127 201 225 9.7 - 1 B
NS40L 32B20L 12 32 300 36 195 127 201 225 9.7 - 2 B
NS40(S) 32B20R(S) 12 32 270 36 195 127 201 225 9.7 - 1 A
NS40L(S) 32B20L(S) 12 32 300 36 195 127 201 225 9.7 - 2 A
34B20R 34B20R 12 35 352 36 195 127 201 225 9.7 - 1 B
34B20L 34B20L 12 35 352 36 195 127 201 225 9.7 - 2 B
NS40Z 36B20R 12 35 350 39 195 127 201 225 10.6 - 1 B
NS40ZL 36B20L 12 35 350 39 195 127 201 225 10.6 - 2 B
NS40Z(S) 36B20R(S) 12 35 350 39 195 127 201 225 10.6 - 1 A
NS40ZL(S) 36B20L(S) 12 35 350 39 195 127 201 225 10.6 - 2 A
NS60 46B24R 12 45 370 56 236 127 201 225 12.6 - 1 B
NS60L 46B24L 12 45 370 56 236 127 201 225 12.6 - 2 B
NS60(S) 46B24R(S) 12 45 370 56 236 127 201 225 12.6 - 1 A
NS60L(S) 46B24L(S) 12 45 370 56 236 127 201 225 12.6 - 2 A
55D23R 55D23R 12 60 373 74 230 171 200 225 15.7 B6 1 A
55D23L 55D23L 12 60 373 74 230 171 200 225 15.7 B6 2 A
N50 48D26R 12 50 430 72 257 171 200 225 15.7 B6 1 A
N50L 48D26L 12 50 430 72 257 171 200 225 15.7 B6 2 A
N50Z 55D26R 12 60 480 82 257 171 200 225 16.7 B6 1 A
N50ZL 55D26L 12 60 480 82 257 171 200 225 16.7 B6 2 A
NS70 65D26R 12 65 530 89 257 171 200 225 17.2 B6 1 A
NS70L 65D26L 12 65 530 89 257 171 200 225 17.2 B6 2 A
NX110-5 80D26R 12 68 550 103 257 171 200 225 18.2 B6 1 A
NX110-5L 80D26L 12 68 550 103 257 171 200 225 18.2 B6 2 A
N70 65D31R 12 70 555 97 303 171 198 219 19.7 B7 1 A
N70L 65D31L 12 70 555 97 303 171 198 219 19.7 B7 2 A
N70Z 75D31R 12 75 610 116 303 171 198 219 20.7 B7 1 A
N70ZL 75D31L 12 75 610 116 303 171 198 219 20.7 B7 2 A
NX120-7 95D31R 12 80 650 125 303 171 198 219 21.7 B7 1 A
NX120-7L 95D31L 12 80 650 125 303 171 198 219 21.7 B7 2 A`,
  },
  {
    slug: 'maintenance-free', name: 'INCOE Maintenance Free', kind: 'mf', use: 'car', page: 13, img: `${IMG}/range2`,
    tag: T('No topping up, ready to fit', 'Tanpa tambah air, siap pakai', '免补水，即装即用'),
    features: [
      T('Ready to use.', 'Siap pakai.', '即装即用。'),
      T('Good for cars that are not driven often.', 'Cocok untuk mobil yang jarang digunakan.', '适合不常使用的车辆。'),
      T('Starts a cold engine easily.', 'Mudah menghidupkan mesin dingin.', '冷车易启动。'),
      T('No water to add: practical to use.', 'Penambahan air tidak dibutuhkan dan praktis untuk digunakan.', '无需补水，使用方便。'),
      T('No corrosion: keeps the engine parts clean.', 'Bebas korosi, menjaga bagian-bagian mesin tetap bersih.', '无腐蚀，保持发动机部件清洁。'),
    ],
    cols: [...JIS_FULL, 'kg', 'hold', 'lay', 'term'],
    rows: `MF12N24-4 MF26A19R 12 26 275 29 185 126 154 172 7.6 - 1 C
NS40 32B20R 12 32 300 36 195 127 201 225 9.7 - 1 B
NS40L 32B20L 12 32 300 36 195 127 201 225 9.7 - 2 B
NS40Z 36B20R 12 35 350 39 195 127 201 225 10.6 - 1 B
NS40ZL 36B20L 12 35 350 39 195 127 201 225 10.6 - 2 B
NS40ZL(S) 36B20L(S) 12 35 350 39 195 127 201 225 10.6 - 2 A
N40 32C24R 12 40 360 40 236 127 201 225 11.6 - 1 A
NS60 46B24R 12 45 370 56 236 127 201 225 12.6 - 1 B
NS60L 46B24L 12 45 370 56 236 127 201 225 12.6 - 2 B
NS60(S) 46B24R(S) 12 45 370 56 236 127 201 225 12.6 - 1 A
NS60L(S) 46B24L(S) 12 45 370 56 236 127 201 225 12.6 - 2 A
55D23R 55D23R 12 60 465 74 230 171 200 225 15.7 B6 1 A
55D23L 55D23L 12 60 465 74 230 171 200 225 15.7 B6 2 A
N50 48D26R 12 50 430 72 257 171 200 225 15.7 B6 1 A
N50L 48D26L 12 50 430 72 257 171 200 225 15.7 B6 2 A
N50Z 55D26R 12 60 480 82 257 171 200 225 16.7 B6 1 A
N50ZL 55D26L 12 60 480 82 257 171 200 225 16.7 B6 2 A
NS70 65D26R 12 65 530 89 257 171 200 225 17.2 B6 1 A
NS70L 65D26L 12 65 530 89 257 171 200 225 17.2 B6 2 A
NX110-5 80D26R 12 68 595 103 257 171 200 225 18.2 B6 1 A
NX110-5L 80D26L 12 68 595 103 257 171 200 225 18.2 B6 2 A
N70 65D31R 12 70 555 97 303 171 198 219 19.7 B7 1 A
N70L 65D31L 12 70 555 97 303 171 198 219 19.7 B7 2 A
N70Z 75D31R 12 75 610 116 303 171 198 219 20.7 B7 1 A
N70ZL 75D31L 12 75 610 116 303 171 198 219 20.7 B7 2 A
NX120-7 95D31R 12 80 700 125 303 171 198 219 21.7 B7 1 A
NX120-7L 95D31L 12 80 700 125 303 171 198 219 21.7 B7 2 A
N70ZZ 105D31R 12 90 730 132 303 171 198 219 22.1 B7 1 A
N70ZZL 105D31L 12 90 730 132 303 171 198 219 22.1 B7 2 A`,
  },
  {
    slug: 'din', name: 'INCOE DIN', kind: 'din', use: 'car', page: 15, img: `${IMG}/din`,
    tag: T('European size (DIN), Premium and MF', 'Ukuran Eropa (DIN), Premium dan MF', '欧标尺寸（DIN），Premium 与 MF'),
    features: [
      T('Built to the German Institute for Standardization (DIN) specification, for European cars.', 'Sesuai spesifikasi German Institute for Standardization (DIN), untuk mobil Eropa.', '符合德国标准化学会（DIN）规格，适用于欧洲车型。'),
      T('Premium: conventional, powered up straight after it is filled with battery acid. Central ventilation on every type.', 'Premium: aki konvensional, langsung bertenaga setelah diisi accu zuur. Semua tipe dengan ventilasi tengah (central ventilation).', 'Premium：传统型，加注电解液即可使用；全系中央排气。'),
      T('MF: ready to use and maintenance free.', 'MF: aki siap pakai dan bebas perawatan.', 'MF：即装即用，免维护。'),
    ],
    cols: ['n', 'v', 'ah', 'cca', 'ccaDin', 'L', 'W', 'H', 'TH', 'kg', 'lay', 'term'],
    rows: `MF544-59 12 44 360 190 208 175 190 190 12.6 2 A
MF544-64 12 44 360 190 208 175 190 190 12.6 1 A
MF555-59 12 55 430 235 246 175 190 190 15.4 1 A
MF555-65 12 55 430 235 246 175 190 190 15.4 1 A
MF555-66 12 55 520 280 246 175 175 175 14.5 1 A
MF562-19 12 62 480 265 246 175 190 190 15.8 2 A
MF566-38 12 66 510 280 280 175 190 190 17.2 2 A
MF580-24 12 80 600 325 280 175 190 190 18.6 2 A
MF588-27 12 88 630 350 357 175 190 190 22.9 2 A
MF600-38 12 100 710 380 357 175 190 190 23.8 2 A
MF670-18 12 170 1150 725 510 213 182 203 47.5 4 A
MF720-18 12 220 1250 950 517 274 214 234 56.4 4 A`,
    premium: parseRows(`544-59 12 44 210 208 175 190 190
555-59 12 55 255 246 175 190 190
555-65 12 55 255 246 175 190 190
562-19 12 62 280 249 175 190 190
566-38 12 66 300 306 175 190 190
580-24 12 80 300 306 175 190 190
588-27 12 88 395 377 175 190 190`, ['n', 'v', 'ah', 'ccaDin', 'L', 'W', 'H', 'TH']),
    note: T('The MF table gives cold cranking amps by SAE and by DIN. The Premium table gives DIN only.', 'Tabel MF mencantumkan CCA menurut SAE dan DIN. Tabel Premium hanya DIN.', 'MF 表同时列出 SAE 与 DIN 冷启动电流，Premium 表仅列 DIN。'),
  },
  {
    slug: 'commercial', name: 'INCOE Commercial', kind: 'conventional', use: 'truck', page: 17, img: `${IMG}/commercial`,
    tag: T('Trucks and buses, 100 to 200 Ah', 'Truk dan bus, 100 sampai 200 Ah', '卡车与客车，100 至 200 Ah'),
    features: [
      T('A trusted partner for running and growing your business.', 'Rekan tepercaya dalam menjalankan dan mengembangkan bisnis Anda.', '助力您经营和发展业务的可靠伙伴。'),
      T('Reliable power for commercial vehicles, in Premium (conventional) and Maintenance Free.', 'Memberikan pelayanan energi kendaraan komersial dengan andal, dalam varian Premium (konvensional) dan Maintenance Free.', '为商用车提供可靠电力，提供 Premium（传统型）和免维护两种。'),
    ],
    cols: [...JIS_FULL, 'plates', 'kg', 'acid'],
    rows: `N100 95E41R 12 100 537 150 410 176 213 234 17 15.2 8.1
N120 115F51 12 120 669 180 505 182 213 257 21 18.6 9.6
N150 145G51 12 150 791 240 508 222 213 257 27 22.8 12.6
N150L 145G51 12 150 791 240 508 222 213 257 27 22.8 12.6
N200 190H52 12 200 1100 370 521 278 220 270 37 30.9 16.8`,
    mf: parseRows(`MFN100 MF95E41R 12 100 600 150 410 176 213 234 25.0
MFN120 MF115F51 12 120 815 180 505 182 213 257 31.4
MFN150 MF145G51 12 150 980 240 508 222 213 257 38.0
MFN200 MF190H52 12 200 1160 370 521 278 220 270 52.0`, [...JIS_FULL, 'kg']),
  },
  {
    slug: 'heavy-duty', name: 'INCOE HD', kind: 'hd', use: 'heavy', page: 19, img: `${IMG}/hd`,
    tag: T('High durability for heavy equipment', 'Daya tahan tinggi untuk alat berat', '重型设备用高耐久蓄电池'),
    features: [
      T('High Durability batteries for heavy equipment, in Premium HD and Maintenance Free HD.', 'Aki High Durability untuk alat berat, dalam varian Premium HD dan Maintenance Free HD.', '重型设备用高耐久蓄电池，提供 Premium HD 和免维护 HD。'),
      T('Cold cranking amps are given at −18 °C and reserve capacity at 25 A.', 'CCA diukur pada −18 °C dan reserve capacity pada 25 A.', '冷启动电流按 −18 °C 测定，备用容量按 25 A 测定。'),
    ],
    cols: ['n', 'v', 'ah', 'cca', 'rc', 'L', 'W', 'H', 'TH', 'kg', 'acid'],
    rows: `N70 12 70 450 130 306 173 204 225 13.5 6.5
N100 12 100 620 200 410 176 213 234 19.0 9.1
N120 12 120 770 252 505 182 213 257 22.5 10.6
N150 12 150 910 359 508 222 213 257 27.1 13.6
N200 12 200 1270 407 521 278 220 270 35.2 18.8
650-38 12 150 700 - 510 213 182 203 - 12.0
670-18 12 170 700 - 510 213 182 203 - 11.8
700-27 12 200 900 - 510 213 182 203 - 15.2`,
    mf: parseRows(`N70 12 70 540 140 303 171 198 219 20.7
N100 12 110 800 160 410 176 213 234 28.5
N120 12 130 850 240 505 182 213 257 35.5
N150 12 160 1000 300 508 222 213 257 42.5
N200 12 210 1550 400 521 278 220 270 59.3`, ['n', 'v', 'ah', 'cca', 'rc', 'L', 'W', 'H', 'TH', 'kg']),
  },
  {
    slug: 'industrial', name: 'INCOE Industrial', kind: 'industrial', use: 'industrial', page: 35, img: `${IMG}/industrial`,
    tag: T('Solar, UPS, telecom, golf cars and forklifts', 'Solar panel, UPS, telekomunikasi, mobil golf dan forklift', '太阳能、UPS、通信、高尔夫球车与叉车'),
    features: [
      T('Deep cycle (Premium, Maintenance Free, AGM and Gel): gives a small, steady current for a long time. It powers the system when the main supply fails, steadies the voltage when the power fluctuates, and bridges the switch from one power source to another.', 'Deep cycle (Premium, Maintenance Free, AGM dan Gel): menghasilkan arus listrik relatif kecil secara konstan untuk waktu lama. Memberi arus saat sumber daya utama tidak berfungsi, menstabilkan tegangan saat terjadi fluktuasi, dan menjadi tenaga cadangan saat berpindah dari satu pembangkit ke pembangkit lain.', '深循环（Premium、免维护、AGM 和胶体）：长时间稳定输出较小电流。主电源故障时供电，电压波动时稳压，并在电源切换时提供备用电力。'),
      T('Traction: for golf cars, sweeper cars, hand lifts, automated guided vehicles (AGV) and gensets.', 'Traction: untuk mobil golf, sweeper car, handlift, automated guided vehicle (AGV) dan genset.', '牵引型：用于高尔夫球车、清扫车、搬运车、AGV 和发电机组。'),
      T('Telecom: designed to last with a low self-discharge rate; RisTi certified.', 'Telecom: desain khusus agar tahan lama dengan tingkat self-discharge rendah; bersertifikat RisTi.', '通信型：专为长寿命设计，自放电率低，获 RisTi 认证。'),
    ],
    cols: ['n', 'v', 'ah', 'kg', 'L', 'W', 'H', 'TH'],
    rows: `SA100-12 12 100 31.5 329 172 228 228
SA65-12 12 65 22 350 167 173 173
SA105FT-12 12 105 33 395 110 286 286`,
    traction: parseRows(`6D115 6 225 264 181 244 283 19.8
6D135 6 235 264 181 244 283 21.7
8D90 8 165 264 181 244 283 23.4`, ['n', 'v', 'ah', 'L', 'W', 'H', 'TH', 'kg']),
    ahBasis: 10,
    note: T('SA100-12 and SA65-12 are AGM deep cycle; SA105FT-12 is the telecom battery. Capacities at 10 hours; traction capacities at 20 hours.', 'SA100-12 dan SA65-12 adalah AGM deep cycle; SA105FT-12 adalah aki telekom. Kapasitas 10 jam; kapasitas traction 20 jam.', 'SA100-12 与 SA65-12 为 AGM 深循环；SA105FT-12 为通信蓄电池。容量按 10 小时率；牵引型按 20 小时率。'),
    pics: [`${IMG}/deepcycle`, `${IMG}/telecom`, `${IMG}/traction`],
  },
].map((f) => ({ ...f, rows: parseRows(f.rows, f.cols), source: { id: SOURCE, page: f.page } }));
FAMILIES.forEach((f) => { registerPairs(f.rows); if (f.mf) registerPairs(f.mf); });

const FACTS = {
  maker: T('Made by PT Century Batteries Indonesia to SNI, JIS, DIN, IEC and BCI standards.', 'Diproduksi oleh PT Century Batteries Indonesia mengacu pada SNI, JIS, DIN, IEC dan BCI.', '由 PT Century Batteries Indonesia 按 SNI、JIS、DIN、IEC 和 BCI 标准生产。'),
  oem: T('Fitted at the factory by international car makers such as Hyundai, Isuzu, Daihatsu and Toyota (on the Agya and Ayla).', 'Digunakan pabrikan OEM internasional seperti Hyundai, Isuzu, Daihatsu dan Toyota pada Agya-Ayla.', '为现代、五十铃、大发和丰田（Agya、Ayla）等国际整车厂原厂配套。'),
  certs: ['SNI 0038:2009', 'IATF 16949', 'ISO 14001', 'ISO 9001'],
};

module.exports = {
  SOURCE, SOURCE_IDS: { catalogue: SOURCE }, IMG, FAMILIES, FACTS, apps,
  HERO: `${IMG}/cover`, brand: 'INCOE',
  bySlug: (s) => FAMILIES.find((f) => f.slug === s),
};
