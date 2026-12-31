// "Know your battery": one guide shared by every battery line (GS Astra, Incoe). All of it comes from
// the two catalogues: GS Astra 2020 pages 25 to 30 (function, sizes, terminals, code, handling,
// charging, weak-battery signs, safety, genuine check) and Incoe 2019 pages 7, 38 and 39 (code,
// fitting, charging, MF use, safety and first aid). The code decoder runs in retail.js ([data-jis]).
const { h, raw } = require('../../lib/html');
const ctx = require('../../lib/ctx');
const { L, t, s } = require('../../lib/i18n');
const wa = require('../../lib/wa');
const C = require('../../lib/components');
const { page } = require('../../lib/layout');
const { T, sheets, sourceList, pageLine } = require('./common');

const PATH = 'about/retail/battery-guide/';
const IMG = 'retail/battery-guide';

const G = {
  h1: T('Know your battery', 'Kenali aki', '认识蓄电池'),
  lead: T('What a battery does, how to read its code, and how to fit, charge and handle it safely. Taken from the GS Astra and Incoe catalogues.', 'Fungsi aki, cara membaca kodenya, serta cara memasang, menyetrum dan menanganinya dengan aman. Diambil dari katalog GS Astra dan Incoe.', '蓄电池的作用、代码的读法，以及安全安装、充电和操作的方法。内容取自 GS Astra 和 Incoe 目录。'),
  crumbs: T('Battery guide', 'Panduan aki', '蓄电池指南'),
  jump: T('On this page', 'Di halaman ini', '本页内容'),
  // what it does
  doH: T('What a battery does', 'Fungsi aki', '蓄电池的作用'),
  doLead: T('A battery is a vital part of the vehicle. It is the source of energy for three jobs.', 'Aki adalah komponen vital kendaraan. Aki menjadi sumber energi untuk tiga hal.', '蓄电池是车辆的关键部件，为三项工作提供能量。'),
  does: [
    ['starter', T('Starter', 'Starter', '启动'), T('Gives current and voltage to the starter motor to start the engine.', 'Memberikan arus dan tegangan ke motor starter untuk menyalakan mesin.', '向起动机提供电流和电压，启动发动机。')],
    ['ignition', T('Ignition', 'Pengapian', '点火'), T('Gives a steady current and voltage for the ignition while the engine runs.', 'Menyediakan arus dan tegangan yang stabil untuk pengapian saat mesin menyala.', '发动机运转时为点火系统提供稳定的电流和电压。')],
    ['electric', T('Electrics', 'Kelistrikan', '电器'), T('Powers the lights, horn, audio system and the other electrical parts.', 'Menjadi sumber energi untuk lampu, klakson, sistem audio dan bagian kelistrikan lainnya.', '为车灯、喇叭、音响等电器供电。')],
  ],
  // code
  codeH: T('Reading the type code', 'Membaca kode tipe', '读懂型号代码'),
  codeLead: T('Japanese (JIS) codes such as 46B24L tell you the size and the post side. Type a code from the battery or pick one.', 'Kode Jepang (JIS) seperti 46B24L menunjukkan ukuran dan posisi terminal. Ketik kode dari aki atau pilih salah satu.', '日本 JIS 代码（如 46B24L）表明尺寸和端子位置。输入蓄电池上的代码或选择一个。'),
  codeIn: T('Battery code', 'Kode aki', '蓄电池代码'),
  codePh: T('For example 46B24L or NS60L', 'Misalnya 46B24L atau NS60L', '例如 46B24L 或 NS60L'),
  seg: {
    rank: T('Performance rank', 'Ranking performa', '性能等级'),
    group: T('Case size (width × height)', 'Dimensi (lebar × tinggi)', '外壳尺寸（宽 × 高）'),
    len: T('Battery length', 'Panjang aki', '蓄电池长度'),
    side: T('Terminal position', 'Posisi terminal', '端子位置'),
    big: T('Large terminal', 'Terminal besar', '大端子'),
  },
  segText: {
    rank: T('A higher number is a stronger battery in the same box.', 'Angka lebih tinggi berarti aki lebih kuat di kotak yang sama.', '数字越大，同尺寸蓄电池越强。'),
    group: T('Group {g}: about {w} × {h} mm in the catalogue tables.', 'Grup {g}: sekitar {w} × {h} mm di tabel katalog.', '{g} 组：目录表中约 {w} × {h} mm。'),
    len: T('{n} cm long.', 'Panjang {n} cm.', '长 {n} 厘米。'),
    L: T('L: terminal position left (Incoe catalogue: “L (left)”).', 'L: posisi terminal kiri (katalog Incoe: “L (left)”).', 'L：端子位置在左（Incoe 目录：“L (left)”）。'),
    R: T('R: terminal position right (Incoe catalogue: “R (right)”).', 'R: posisi terminal kanan (katalog Incoe: “R (right)”).', 'R：端子位置在右（Incoe 目录：“R (right)”）。'),
    big: T('(S): the large terminal version.', '(S): versi terminal besar.', '(S)：大端子版本。'),
    noBig: T('No (S): standard terminals.', 'Tanpa (S): terminal standar.', '无 (S)：标准端子。'),
  },
  old: T('Old name', 'Nama lama', '旧型号'),
  oldNew: T('Old name {o} is the same battery as {n}.', 'Nama lama {o} sama dengan aki {n}.', '旧型号 {o} 与 {n} 为同一蓄电池。'),
  notJis: T('This is not a JIS code. DIN (European) and motorcycle batteries use their own codes: look them up in the brand’s tables.', 'Ini bukan kode JIS. Aki DIN (Eropa) dan aki motor memakai kode sendiri: cari di tabel merek.', '这不是 JIS 代码。DIN（欧标）和摩托车蓄电池使用各自的代码，请查阅品牌规格表。'),
  where: T('In our range', 'Di rangkaian kami', '我们的产品'),
  // sizes and terminals
  sizeH: T('Sizes and terminals', 'Ukuran dan terminal', '尺寸与端子'),
  sizeLead: T('Four measures decide whether a battery fits the tray and the clamp. Measure the old battery if the code has worn off.', 'Empat ukuran menentukan apakah aki muat di dudukan dan klemnya. Ukur aki lama bila kodenya sudah tidak terbaca.', '四个尺寸决定蓄电池能否装入托架和夹具。代码磨损时请测量旧蓄电池。'),
  dims: [['L', T('Length', 'Panjang', '长')], ['W', T('Width', 'Lebar', '宽')], ['H', T('Height', 'Tinggi', '高')], ['TH', T('Total height, with the posts', 'Tinggi total, termasuk terminal', '总高（含端子）')]],
  termH: T('Terminal sizes (car)', 'Ukuran terminal (mobil)', '端子尺寸（汽车）'),
  termA: T('Type A, large: positive 19.5 mm, negative 17.9 mm across.', 'Tipe A, besar: positif 19,5 mm, negatif 17,9 mm.', 'A 型（大）：正极 19.5 mm，负极 17.9 mm。'),
  termB: T('Type B, small: positive 14.1 mm, negative 13 mm across.', 'Tipe B, kecil: positif 14,1 mm, negatif 13 mm.', 'B 型（小）：正极 14.1 mm，负极 13 mm。'),
  termNote: T('In both sizes the positive post is the thicker one.', 'Pada kedua ukuran, terminal positif lebih besar.', '两种尺寸中，正极端子都更粗。'),
  // types
  kindsH: T('Battery types compared', 'Perbandingan jenis aki', '蓄电池类型对比'),
  kindsLead: T('Pick the type by how the customer uses the vehicle and how much care they will give it.', 'Pilih jenis sesuai cara pelanggan memakai kendaraan dan seberapa sering ia merawatnya.', '根据顾客的用车方式和保养习惯来选择类型。'),
  kinds: {
    conventional: [T('Conventional (Premium)', 'Konvensional (Premium)', '传统型（Premium）'), T('Filled with battery acid at the shop; the water level is checked and topped up.', 'Diisi accu zuur di toko; air aki dicek dan ditambah secara berkala.', '在门店加注电解液；需定期检查并补水。')],
    hybrid: [T('Hybrid / Gold', 'Hybrid / Gold', 'Hybrid / Gold'), T('Filled and charged at the factory. Less water evaporates, so it is topped up less often.', 'Sudah terisi dan bersetrum dari pabrik. Penguapan air lebih rendah, jadi lebih jarang ditambah.', '出厂已加液充电，水分蒸发少，补水次数更少。')],
    mf: [T('Maintenance free', 'Maintenance free', '免维护'), T('No water to add, ever. Holds its charge longer: good for cars that stand for days and for cold starts.', 'Tidak perlu tambah air sama sekali. Menyimpan setrum lebih lama: cocok untuk mobil yang jarang dipakai dan start dingin.', '无需加水。储电更久，适合常停放的车辆和冷启动。')],
    calcium: [T('Calcium', 'Calcium', 'Calcium'), T('More capacity and starting power in the same size.', 'Kapasitas dan tenaga start lebih besar pada ukuran yang sama.', '同尺寸下容量和启动力更大。')],
    iss: [T('ISS (start-stop)', 'ISS (start-stop)', 'ISS（启停）'), T('Designed for cars with idling start-stop: it takes in a lot of energy in a short time.', 'Dirancang khusus untuk mobil Idling Start Stop: mampu menerima energi besar dalam waktu singkat.', '专为怠速启停车辆设计，可短时间吸收大量电能。')],
    din: [T('DIN (European size)', 'DIN (ukuran Eropa)', 'DIN（欧标尺寸）'), T('For European cars, in the German DIN case sizes.', 'Untuk mobil Eropa, dengan ukuran kotak standar DIN Jerman.', '适用于欧洲车型，采用德国 DIN 外壳尺寸。')],
    hd: [T('Heavy duty', 'Heavy duty', '重载型'), T('High durability for trucks and heavy equipment.', 'Daya tahan tinggi untuk truk dan alat berat.', '高耐久，适用于卡车和重型设备。')],
    vrla: [T('Sealed VRLA (motorcycle)', 'VRLA tertutup (motor)', '密封 VRLA（摩托车）'), T('Sealed and spill-proof (AGM separator), ready to use, no water.', 'Tertutup rapat dan antitumpah (separator AGM), siap pakai, tanpa tambah air.', '全密封防溢漏（AGM 隔板），即装即用，无需加水。')],
    industrial: [T('Deep cycle and traction', 'Deep cycle dan traction', '深循环与牵引型'), T('A small, steady current for a long time: solar, UPS, telecom, golf cars and forklifts.', 'Arus kecil yang stabil untuk waktu lama: solar panel, UPS, telekomunikasi, mobil golf dan forklift.', '长时间输出稳定的小电流：太阳能、UPS、通信、高尔夫球车和叉车。')],
  },
  // fitting
  fitH: T('Taking out and fitting a battery', 'Melepas dan memasang aki', '拆卸与安装蓄电池'),
  fitLead: T('Work in this order and carefully, so nothing shorts the positive post to the negative or to the car body.', 'Kerjakan dengan urutan ini dan hati-hati, agar tidak terjadi hubungan pendek antara terminal positif dan terminal negatif atau bodi mobil.', '按此顺序小心操作，避免正极与负极或车身短路。'),
  remove: T('Taking out', 'Melepas', '拆卸'),
  fit: T('Fitting', 'Memasang', '安装'),
  play: T('Play the steps', 'Putar langkahnya', '播放步骤'),
  removeSteps: [
    [T('Engine off, key out.', 'Mesin mati, cabut kunci kontak.', '熄火，拔出钥匙。'), ''],
    [T('Negative (−) clamp off first.', 'Lepas kepala terminal negatif (−) dulu.', '先拆负极（−）夹头。'), 'neg'],
    [T('Then the positive (+) clamp. Keep both clamps away from the posts.', 'Lalu kepala terminal positif (+). Jauhkan kedua kepala terminal dari aki.', '再拆正极（+）夹头。两个夹头都不要再碰到端子。'), 'pos'],
  ],
  fitSteps: [
    [T('Positive (+) clamp on first and tighten it: it must not be loose.', 'Pasang kepala terminal positif (+) dulu dan kencangkan baut: tidak boleh kendur.', '先装正极（+）夹头并拧紧，不得松动。'), 'pos'],
    [T('Then the negative (−) clamp, tight.', 'Lalu kepala terminal negatif (−), kencang.', '再装负极（−）夹头，拧紧。'), 'neg'],
    [T('Check + and − are not swapped, and the bracket holds the battery firmly.', 'Pastikan + dan − tidak tertukar, dan braket menahan aki dengan kencang.', '确认正负极没有接反，固定架牢固。'), ''],
  ],
  // charging
  chH: T('Charging with a battery charger', 'Menyetrum dengan charger aki', '使用充电器充电'),
  chLead: T('A battery that is not looked after may not hold its charge. If needed, charge it like this.', 'Aki yang tidak terawat bisa tidak terisi setrum dengan baik. Bila perlu, setrum seperti ini.', '缺乏保养的蓄电池可能充不满电。如有需要，按以下步骤充电。'),
  chSteps: [
    T('Take the battery out (steps above).', 'Lepas aki dari mobil (langkah di atas).', '按上述步骤拆下蓄电池。'),
    T('Charger off and unplugged. Red cable to positive (+) first, then black to negative (−).', 'Charger mati dan steker dicabut. Pasang kabel merah ke positif (+) dulu, lalu kabel hitam ke negatif (−).', '充电器关闭并拔下插头。先接红线到正极（+），再接黑线到负极（−）。'),
    T('Only then switch the charger on. No flames or cigarettes nearby, and do not test the battery while it charges.', 'Baru nyalakan charger. Jauhkan api dan rokok, dan jangan tes aki selama disetrum.', '然后再打开充电器。远离明火和香烟，充电时不要测试蓄电池。'),
    T('When done, switch the charger off and unplug it. Black cable off first, then red.', 'Setelah selesai, matikan charger dan cabut steker. Lepas kabel hitam dulu, lalu merah.', '充完后关闭充电器并拔下插头。先拆黑线，再拆红线。'),
    T('Fit the battery back (steps above). Charge in a well-ventilated place, never in a closed room.', 'Pasang kembali aki (langkah di atas). Setrum di tempat berventilasi baik, jangan di ruangan tertutup.', '按上述步骤装回蓄电池。在通风良好的地方充电，切勿在密闭房间内。'),
  ],
  // care, signs, MF
  careH: T('Looking after it', 'Merawat aki', '日常保养'),
  care: [
    T('Do not let crust build up on the posts and clamps. Pour hot water over them to loosen it, then brush them clean.', 'Jangan biarkan kerak menumpuk di kepala dan terminal aki. Siram dengan air panas untuk merontokkan kerak, bantu dengan sikat.', '不要让端子和夹头积垢。用热水冲淋使其松脱，再用刷子刷净。'),
    T('Keep the battery clean, the clamp bolts tight and the bracket firm.', 'Jaga kebersihan aki, kekencangan baut terminal dan braket dudukan aki.', '保持蓄电池清洁，端子螺栓和固定架拧紧。'),
  ],
  mfH: T('Maintenance-free batteries', 'Aki maintenance free', '免维护蓄电池'),
  mf: [
    T('Sold fully charged and filled at the factory, ready to fit.', 'Dijual sudah bermuatan penuh dan terisi dari pabrik, siap pasang.', '出厂已充满电并加液，可直接安装。'),
    T('Do not tilt it or turn it upside down when fitting.', 'Saat dipasang, jangan dimiringkan atau dibalik.', '安装时不要倾斜或倒置。'),
    T('No water to add for its whole life. The electrolyte indicator on top shows its condition.', 'Tidak perlu tambah air sampai umur aki habis. Indikator elektrolit di bagian atas menunjukkan kondisinya.', '整个寿命期间无需加水。顶部的电解液指示器显示其状态。'),
  ],
  signsH: T('Signs of a weak battery', 'Tanda aki lemah', '蓄电池衰弱的迹象'),
  signs: [
    [T('Hard to start, or will not start', 'Mesin sulit atau tidak bisa di-start', '难以启动或无法启动'), T('The battery cannot give the starter enough current and voltage.', 'Aki tidak mampu memberi arus dan tegangan yang cukup ke motor starter.', '蓄电池无法为起动机提供足够的电流和电压。')],
    [T('Does not hold its charge', 'Tidak bisa menyimpan setrum', '无法保持电量'), T('It goes flat quickly even after it has been recharged.', 'Kehilangan arus dan tegangan dalam waktu singkat meski sudah disetrum ulang.', '即使重新充电，也很快亏电。')],
    [T('Weak electrics', 'Kelistrikan lemah', '电器无力'), T('Dim lights, a weak horn and similar signs.', 'Lampu redup, suara klakson lemah dan tanda lainnya.', '车灯昏暗、喇叭无力等。')],
  ],
  // safety
  safeH: T('Safety', 'Keselamatan', '安全'),
  safe: [
    ['flame', T('Flammable', 'Mudah terbakar', '易燃'), T('A battery gives off hydrogen gas. Keep flames, sparks and cigarettes away, above all while charging.', 'Aki menghasilkan gas hidrogen. Jauhkan api, percikan dan rokok, terutama saat menyetrum.', '蓄电池会释放氢气。远离明火、火花和香烟，充电时尤甚。')],
    ['drop', T('Corrosive acid', 'Zat korosif', '腐蚀性酸液'), T('Battery acid burns skin and eats metal. Wear safety glasses and rubber gloves.', 'Accu zuur dapat melukai kulit dan merusak logam. Pakai kacamata pelindung dan sarung tangan karet.', '电解液会灼伤皮肤并腐蚀金属。请佩戴护目镜和橡胶手套。')],
    ['users', T('Keep from children', 'Jauhkan dari anak-anak', '远离儿童'), T('The electrolyte is dangerous and must be handled with care.', 'Cairan elektrolit berbahaya dan harus ditangani dengan hati-hati.', '电解液危险，须小心处理。')],
    ['leaf', T('Recycle the lead', 'Daur ulang timbal', '回收铅'), T('Lead (Pb) must not be thrown away; it can be recycled, and so can the polypropylene case.', 'Timbal (Pb) tidak boleh dibuang sembarangan; dapat didaur ulang, begitu pula kontainer polypropylene.', '铅（Pb）不可随意丢弃，可回收；聚丙烯外壳也可回收。')],
  ],
  aidH: T('If acid gets on someone', 'Bila terkena accu zuur', '接触电解液时'),
  aid: [
    T('On skin or clothes: rinse with water, then neutralise with baking soda and water.', 'Di kulit atau pakaian: bilas dengan air, lalu netralkan dengan baking soda dan air.', '皮肤或衣物：用水冲洗，再用小苏打水中和。'),
    T('In the eyes: open them slowly and rinse with clean water for 5 minutes, then see a doctor.', 'Di mata: buka mata perlahan dan bilas dengan air bersih selama 5 menit, lalu hubungi dokter.', '眼睛：慢慢睁开，用清水冲洗 5 分钟，然后就医。'),
    T('Swallowed: drink as much clean water or milk as possible and see a doctor at once.', 'Tertelan: minum air bersih atau susu sebanyak mungkin dan segera hubungi dokter.', '误饮：尽量多喝清水或牛奶，并立即就医。'),
    T('Mixing acid: pour the acid into the water, never water into the acid.', 'Mencampur accu zuur: tuang asam ke dalam air, bukan sebaliknya.', '配制电解液：把酸倒入水中，切勿把水倒入酸中。'),
  ],
  genH: T('Is it genuine?', 'Asli atau bukan?', '是否正品？'),
  gen: T('A genuine GS Astra battery carries the Astra Otoparts logo (distributor) and the GS Battery logo (maker), and a QR code on top of the case to register it.', 'Aki GS Astra asli memiliki logo PT Astra Otoparts Tbk (distributor) dan logo PT GS Battery (produsen), serta QR code di sisi atas kontainer untuk registrasi aki.', '正品 GS Astra 蓄电池印有 Astra Otoparts（经销商）和 GS Battery（制造商）标志，壳体顶部有用于登记的二维码。'),
  pagesH: T('The catalogue pages', 'Halaman katalog', '目录原页'),
  pagesLead: T('The makers’ own pages this guide is based on. Tap to enlarge.', 'Halaman resmi pabrikan yang menjadi dasar panduan ini. Ketuk untuk memperbesar.', '本指南所依据的厂商原页。点击放大。'),
  page: T('Catalogue page', 'Halaman katalog', '目录页'),
  ask: T('Ask about a battery on WhatsApp', 'Tanya soal aki lewat WhatsApp', '通过 WhatsApp 咨询蓄电池'),
  askLine: T('Hello CPH, I run a shop and have a question about batteries:', 'Halo CPH, saya punya toko dan ada pertanyaan soal aki:', '您好 CPH，我经营一家门店，想咨询蓄电池：'),
};
const f = (o, v = {}) => String(L(o)).replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

const { panes } = require('../shared');
function buildPage(lines) {
  const path = PATH;
  const { key, GROUP, OLD } = require('../../../data/retail/batteries/types');
  const R = lines.map((line) => ({ line, R: require(`../../../data/retail/${line.slug}`) }));
  // Where each type is in our range: key -> [[label, url]].
  const where = {};
  R.forEach(({ line, R: D }) => D.FAMILIES.forEach((fam) => [fam.rows, fam.mf, fam.premium].filter(Boolean).flat().forEach((r) => {
    const k = key(r.n); (where[k] = where[k] || []);
    if (!where[k].some((x) => x[0] === fam.name)) where[k].push([fam.name, ctx.url(`about/retail/${line.slug}/${fam.slug}/`)]);
  })));
  const json = JSON.stringify({ G: GROUP, O: Object.fromEntries(OLD), W: where, t: {
    rank: L(G.seg.rank), group: L(G.seg.group), len: L(G.seg.len), side: L(G.seg.side), big: L(G.seg.big),
    rankT: L(G.segText.rank), groupT: L(G.segText.group), lenT: L(G.segText.len), L: L(G.segText.L), R: L(G.segText.R), bigT: L(G.segText.big), noBig: L(G.segText.noBig),
    oldNew: L(G.oldNew), notJis: L(G.notJis), where: L(G.where),
  } }).replace(/</g, '\\u003c');
  const kindsLive = Object.keys(G.kinds).map((k) => ({ k, fams: R.flatMap(({ line, R: D }) => D.FAMILIES.filter((fam) => fam.kind === k).map((fam) => [fam.name, `about/retail/${line.slug}/${fam.slug}/`])) })).filter((x) => x.fams.length);
  const toc = [['h-do', G.doH], ['h-code', G.codeH], ['h-size', G.sizeH], ['h-kinds', G.kindsH], ['h-fit', G.fitH], ['h-ch', G.chH], ['h-care', G.careH], ['h-safe', G.safeH]];
  const samples = ['36B20L', '46B24L(S)', '55D23L', '75D31R', '95E41R', 'NS60L'];
  const steps = (id, list) => h`<ol class="bg-steps" data-steps="${id}">${list.map(([x, post], i) => h`<li data-post="${post}" style="--j:${i}"><span class="mono">${i + 1}</span><p>${L(x)}</p></li>`)}</ol>`;

  const hero = h`<header class="ph rt-ph bg-hero">
  <div class="wrap bg-hero-in">
    <div>
      ${C.crumbs([{ label: s('nav.partners'), href: 'about/retail/' }, { label: L(G.crumbs) }])}
      <h1 class="rise">${L(G.h1)}</h1>
      <p class="lede rise rise-d1">${L(G.lead)}</p>
    </div>
  </div>
</header>`;

  const body = h`${hero}
<section class="p3-sec rt"><div class="wrap">${panes([
['pn-do', L(G.doH), h`<section class="sec rt" aria-labelledby="h-do"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-do">${L(G.doH)}</h2></div><div><p class="lede">${L(G.doLead)}</p></div></div>
  <ul class="bg-does">${G.does.map(([img, x, d], i) => h`<li class="rv" style="--j:${i}">${C.img(`${IMG}/${img}`, '')}<h3>${L(x)}</h3><p>${L(d)}</p></li>`)}</ul>
</div></section>`],
['pn-code', L(G.codeH), h`<section class="sec rt nd-sec" aria-labelledby="h-code"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-code">${L(G.codeH)}</h2></div><div><p class="lede">${L(G.codeLead)}</p></div></div>
  <div class="jis" data-jis>
    <div class="jis-in">
      <label for="jis-q">${L(G.codeIn)}</label>
      <input id="jis-q" type="text" autocomplete="off" spellcheck="false" value="46B24L(S)" placeholder="${L(G.codePh)}" data-jis-q>
      <ul class="jis-samples">${samples.map((x) => h`<li><button type="button" class="mono" data-jis-s="${x}">${x}</button></li>`)}</ul>
    </div>
    <div class="jis-out" aria-live="polite" data-jis-out>
      <p class="jis-code mono"><span class="jis-s1">46</span><span class="jis-s2">B</span><span class="jis-s3">24</span><span class="jis-s4">L</span><span class="jis-s5">(S)</span></p>
      <dl class="rt-defs jis-defs">
        <div><dt>46 · ${L(G.seg.rank)}</dt><dd>${L(G.segText.rank)}</dd></div>
        <div><dt>B · ${L(G.seg.group)}</dt><dd>${f(G.segText.group, { g: 'B', w: GROUP.B.W, h: GROUP.B.H })}</dd></div>
        <div><dt>24 · ${L(G.seg.len)}</dt><dd>${f(G.segText.len, { n: 24 })}</dd></div>
        <div><dt>L · ${L(G.seg.side)}</dt><dd>${L(G.segText.L)}</dd></div>
        <div><dt>(S) · ${L(G.seg.big)}</dt><dd>${L(G.segText.big)}</dd></div>
      </dl>
    </div>
  </div>
  <script type="application/json" data-jis-data>${raw(json)}</script>
</div></section>`],
['pn-size', L(G.sizeH), h`<section class="sec rt" aria-labelledby="h-size"><div class="wrap rt-two">
  <div>
    <h2 class="bt-h" id="h-size">${L(G.sizeH)}</h2>
    <p class="lede">${L(G.sizeLead)}</p>
    <dl class="rt-defs rt-defs-code bg-dims">${G.dims.map(([k, x]) => h`<div><dt class="mono">${k}</dt><dd>${L(x)}</dd></div>`)}</dl>
  </div>
  <div>
    <figure class="bg-box" data-bars aria-hidden="true">
      <svg viewBox="0 0 320 220" class="bg-box-svg"><g class="bg-box-b"><rect x="70" y="58" width="180" height="120" rx="6"/><rect x="90" y="44" width="22" height="14" rx="2"/><rect x="208" y="44" width="22" height="14" rx="2"/></g>
      <g class="bg-dim bg-dim-l"><path d="M70 30h180M70 24v12M250 24v12"/><text x="160" y="20">L</text></g>
      <g class="bg-dim bg-dim-h"><path d="M270 58v120M264 58h12M264 178h12"/><text x="284" y="122">H</text></g>
      <g class="bg-dim bg-dim-th"><path d="M40 44v134M34 44h12M34 178h12"/><text x="14" y="116">TH</text></g>
      <g class="bg-dim bg-dim-w"><path d="M70 198l-26 14M44 212h0"/><text x="30" y="214">W</text></g></svg>
    </figure>
    <h3 class="bg-h3">${L(G.termH)}</h3>
    <ul class="bg-terms">
      <li><span class="bg-post bg-post-a" aria-hidden="true"><i>+</i><i>−</i></span><p>${L(G.termA)}</p></li>
      <li><span class="bg-post bg-post-b" aria-hidden="true"><i>+</i><i>−</i></span><p>${L(G.termB)}</p></li>
    </ul>
    <p class="rt-note">${L(G.termNote)}</p>
  </div>
</div></section>`],
['pn-kinds', L(G.kindsH), h`<section class="sec rt bg-kinds-sec" aria-labelledby="h-kinds"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-kinds">${L(G.kindsH)}</h2></div><div><p class="lede">${L(G.kindsLead)}</p></div></div>
  <ul class="bg-kinds">${kindsLive.map(({ k, fams }, i) => h`<li class="rv" style="--j:${i % 3}"><h3>${L(G.kinds[k][0])}</h3><p>${L(G.kinds[k][1])}</p><p class="bg-kind-links">${fams.map(([n, p]) => h`<a href="${ctx.url(p)}">${n}</a>`)}</p></li>`)}</ul>
</div></section>`],
['pn-fit', L(G.fitH), h`<section class="sec rt nd-sec" aria-labelledby="h-fit"><div class="wrap">
  <div class="sh sh-split"><div><h2 id="h-fit">${L(G.fitH)}</h2></div><div><p class="lede">${L(G.fitLead)}</p></div></div>
  <div class="bg-fit" data-fit>
    <div class="bg-fit-draw" aria-hidden="true"><div class="bg-bat"><span class="bg-bat-pos">+</span><span class="bg-bat-neg">−</span></div><span class="bg-clamp bg-clamp-pos"></span><span class="bg-clamp bg-clamp-neg"></span></div>
    <div class="bg-fit-cols">
      <div><h3>${L(G.remove)}</h3>${steps('remove', G.removeSteps)}</div>
      <div><h3>${L(G.fit)}</h3>${steps('fit', G.fitSteps)}</div>
    </div>
  </div>
</div></section>`],
['pn-ch', L(G.chH), h`<section class="sec rt" aria-labelledby="h-ch"><div class="wrap rt-two">
  <div><h2 class="bt-h" id="h-ch">${L(G.chH)}</h2><p class="lede">${L(G.chLead)}</p></div>
  <ol class="bg-num">${G.chSteps.map((x, i) => h`<li class="rv" style="--j:${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><p>${L(x)}</p></li>`)}</ol>
</div></section>`],
['pn-care', L(G.careH), h`<section class="sec rt rt-band" aria-labelledby="h-care"><div class="wrap bg-three">
  <div><h2 id="h-care">${L(G.careH)}</h2><ul class="rt-list">${G.care.map((x) => h`<li>${L(x)}</li>`)}</ul><h3 class="bg-h3">${L(G.mfH)}</h3><ul class="rt-list">${G.mf.map((x) => h`<li>${L(x)}</li>`)}</ul></div>
  <div><h2>${L(G.signsH)}</h2><dl class="rt-defs">${G.signs.map(([x, d]) => h`<div><dt>${L(x)}</dt><dd>${L(d)}</dd></div>`)}</dl></div>
  <div><h2>${L(G.genH)}</h2><p>${L(G.gen)}</p></div>
</div></section>`],
['pn-safe', L(G.safeH), h`<section class="sec rt" aria-labelledby="h-safe"><div class="wrap">
  <h2 class="bt-h" id="h-safe">${L(G.safeH)}</h2>
  <ul class="bg-safe">${G.safe.map(([ic, x, d], i) => h`<li class="rv" style="--j:${i}"><span class="bg-safe-ic">${C.icon(ic)}</span><h3>${L(x)}</h3><p>${L(d)}</p></li>`)}</ul>
  <div class="bg-aid"><h3>${L(G.aidH)}</h3><ul class="rt-list">${G.aid.map((x) => h`<li>${L(x)}</li>`)}</ul></div>
</div></section>`],
['pn-pages', L(G.pagesH), h`<section class="sec-tight rt" id="h-pages"><div class="wrap"><p>${L(G.pagesLead)}</p>${sheets([...['25', '26', '27', '28', '29', '30'].map((n) => `${IMG}/gs-${n}`), ...['7', '38', '39'].map((n) => `${IMG}/incoe-${n}`)], G.page)}</div></section>`]])}</div></section>
${sourceList(['src-gs-astra-2020', 'src-incoe-2019'])}`;
  const ctaMsg = wa.link([t('msg.hello'), L(G.askLine), '', `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, '', pageLine(path)]);
  return { path, html: page({ title: L(G.h1), description: L(G.lead), path, section: 'resources', body: h`${require('../knowledge').knNav('battery')}${body}`, ctaMsg, scripts: ['retail.js'] }) };
}

module.exports = { PATH, buildPage, G };
