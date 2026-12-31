// "Choose by need" pages: products/choose/ and one page per need. A table of products against sizes, grades or uses;
// picking a column brings its products to the top and shows the machines and the WhatsApp message (data-nq in site.js).
// Every mark comes from data/products.json (sizes, specs, tables, applications). No stock, price or performance claims here.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { slimHead, moreRow } = require('./shared');
const M = require('../lib/machines');
const SZ = require('../lib/sizes');
const B = require('./brands');
const { rank } = require('../lib/order');
const u = (p) => ctx.url(p);
const T = (en, id, zh) => ({ en, id, zh });
const same = (x) => T(x, x, x);
const FIRST = 8;
const ROOT = 'products/choose/';

const X = {
  h1: T('Choose by Need', 'Pilih Menurut Kebutuhan', '按需求选择'), title: T('Choose Tires, Oil and Grease by Need', 'Pilih Ban, Oli dan Gemuk Menurut Kebutuhan', '按需求选择轮胎、润滑油和润滑脂'),
  lead: T('Start from the job. Each page shows which products match a size, a grade or a use.', 'Mulai dari pekerjaannya. Tiap halaman menunjukkan produk yang cocok untuk ukuran, grade atau pemakaian Anda.', '从工作需求出发，每个页面列出与规格、等级或用途相符的产品。'),
  desc: T('Find truck, heavy equipment and 4x4 tires, diesel, hydraulic and gear oil, and grease by size, grade or use. Supplied by CPH in Sulawesi.', 'Cari ban truk, alat berat dan 4x4, oli diesel, hidrolik dan gear, serta gemuk menurut ukuran, grade atau pemakaian. Dipasok CPH di Sulawesi.', '按规格、等级或用途查找卡车、工程机械和四驱车轮胎，以及柴油机油、液压油、齿轮油和润滑脂。由 CPH 供应苏拉威西。'),
  product: T('Product', 'Produk', '产品'), match: T('matching products', 'produk cocok', '款相符产品'), match1: T('matching product', 'produk cocok', '款相符产品'),
  used: T('Machines that use it', 'Unit yang memakainya', '使用设备'), ask: T('Ask on WhatsApp', 'Tanya via WhatsApp', 'WhatsApp 咨询'), size: T('Size page', 'Halaman ukuran', '规格页面'),
  need: T('I need: {x}', 'Saya butuh: {x}', '我需要：{x}'), noSize: T('ask for sizes', 'tanyakan ukuran', '规格请咨询'), noPic: T('Photo to follow', 'Foto menyusul', '照片待补'),
  how: T('How to Choose', 'Cara Memilih', '如何选择'), other: T('Other Needs', 'Kebutuhan Lain', '其他需求'), brands: T('Brands We Supply', 'Merek yang Kami Pasok', '供应品牌'), yes: T('yes', 'cocok', '是'),
  machine: T('Not sure? Start from your machine', 'Belum yakin? Mulai dari unit Anda', '不确定？从设备开始'),
};
const bySize = (a, b) => { const k = (x) => { const m = x.match(/(R|-)([\d.]+)$/); return [+m[2], m[1] === 'R' ? 0 : 1, parseFloat(x)]; }; const p = k(a); const q = k(b); return p[0] - q[0] || p[1] - q[1] || p[2] - q[2]; };
const tires = (...groups) => M.PRODUCTS.filter((p) => p.category === 'tires' && groups.includes(p.group));
// One column per tire size the group is listed in.
const sizeCols = (list) => [...new Set(list.flatMap((p) => [...M.sizesOf(p)]))].sort(bySize).map((z) => ({ key: z, label: same(z), items: list.filter((p) => M.sizesOf(p).has(z)).map((p) => p.id), size: z }));
const cols = (list) => list.map(([key, label, items]) => ({ key, label: typeof label === 'string' ? same(label) : label, items }));
const lube = (...x) => x.map((y) => `lubricants/${y}`); const gr = (...x) => x.map((y) => `grease/${y}`);

const NEEDS = [
  { slug: 'truck-bus-tires', cat: 'tires', pic: 'tires/cr926-plus', first: '10.00R20', col: T('Tire size', 'Ukuran ban', '轮胎规格'), noun: T('Radial truck tires', 'Ban radial truk', '子午线卡车轮胎'),
    h1: T('Radial Tires for Trucks and Buses', 'Ban Radial untuk Truk dan Bus', '卡客车子午线轮胎'), title: T('Truck and Bus Tires in Sulawesi: Radial Sizes', 'Ban Truk dan Bus Radial di Sulawesi', '苏拉威西卡客车子午线轮胎'),
    lead: T('Highway, regional and mixed-service patterns. Pick your size.', 'Pola untuk jalan raya, antarkota dan jalan campuran. Pilih ukuran Anda.', '适用于公路、城际及混合路面的花纹。请选择规格。'),
    list: () => tires('tbr-longhaul', 'tbr-mixed', 'tbr-other'), cols: sizeCols,
    how: [T('Copy the size from the sidewall. 10.00R20 is radial; 10.00-20 is bias, a different tire.', 'Salin ukuran dari dinding ban. 10.00R20 adalah radial; 10.00-20 adalah bias, ban yang berbeda.', '按胎侧标注抄录规格。10.00R20 为子午线胎，10.00-20 为斜交胎，两者不同。'), T('Match the pattern to the road: long haul for asphalt, mixed service for asphalt and unpaved roads.', 'Sesuaikan pola dengan jalan: jarak jauh untuk aspal, campuran untuk aspal dan jalan tanah.', '按路况选花纹：长途花纹用于铺装路面，混合花纹用于铺装及非铺装路面。'), T('Tell us the axle, the load and the current tire.', 'Sebutkan posisi as, muatan dan ban yang dipakai sekarang.', '请告知轴位、载重和目前使用的轮胎。')] },
  { slug: 'truck-bias-tires', cat: 'tires', pic: 'tires/mrf-m77', first: '10.00-20', col: T('Tire size', 'Ukuran ban', '轮胎规格'), noun: T('Bias truck tires', 'Ban bias truk', '斜交卡车轮胎'),
    h1: T('Bias Tires for Trucks', 'Ban Bias untuk Truk', '卡车斜交轮胎'), title: T('Bias Truck Tires in Sulawesi: 7.50-16 to 12.00-24', 'Ban Truk Bias di Sulawesi: 7.50-16 sampai 12.00-24', '苏拉威西卡车斜交轮胎'),
    lead: T('Lug and rib patterns for light, medium and heavy trucks. Pick your size.', 'Pola lug dan rib untuk truk ringan, menengah dan berat. Pilih ukuran Anda.', '适用于轻、中、重型卡车的块状及条形花纹。请选择规格。'),
    list: () => tires('tbb', 'lt'), cols: sizeCols,
    how: [T('A dash in the size, as in 10.00-20, means bias.', 'Tanda hubung pada ukuran, seperti 10.00-20, berarti bias.', '规格中的短横线（如 10.00-20）表示斜交胎。'), T('Rib patterns run along the tire; lug patterns run across it and grip loose ground.', 'Pola rib searah putaran ban; pola lug melintang dan lebih mencengkeram di tanah gembur.', '条形花纹沿圆周方向；块状花纹为横向，在松软地面抓地力更好。'), T('Do not mix bias and radial tires on one axle.', 'Jangan campur ban bias dan radial pada satu as.', '同一车轴不要混装斜交胎和子午线胎。')] },
  { slug: 'heavy-equipment-tires', cat: 'tires', pic: 'tires/ms405', first: '29.5R25', col: T('Tire size', 'Ukuran ban', '轮胎规格'), noun: T('Heavy equipment tires', 'Ban alat berat', '工程机械轮胎'),
    h1: T('Tires for Loaders, Dump Trucks and Graders', 'Ban Loader, Dump Truck dan Grader', '装载机、自卸车与平地机轮胎'), title: T('Heavy Equipment and OTR Tires in Sulawesi', 'Ban Alat Berat dan OTR di Sulawesi', '苏拉威西工程机械与 OTR 轮胎'),
    lead: T('Off-the-road tires for mines, quarries and construction sites. Pick your size.', 'Ban off-the-road untuk tambang, quarry dan proyek konstruksi. Pilih ukuran Anda.', '适用于矿山、采石场和建筑工地的工程轮胎。请选择规格。'),
    list: () => tires('otr', 'construction'), cols: sizeCols,
    how: [T('Copy the full size, including R or the dash, and TL (tubeless) or TT (tube type).', 'Salin ukuran lengkap, termasuk R atau tanda hubung, serta TL (tubeless) atau TT (pakai ban dalam).', '抄录完整规格，包括 R 或短横线，以及 TL（无内胎）或 TT（有内胎）。'), T('The code E is for hauling, L for loaders and G for graders. A higher number means a deeper tread.', 'Kode E untuk angkutan, L untuk loader dan G untuk grader. Angka lebih besar berarti tapak lebih dalam.', '代码 E 用于运输，L 用于装载机，G 用于平地机。数字越大，花纹越深。'), T('Tell us the machine, the ground and the travel distance.', 'Sebutkan unit, kondisi tanah dan jarak tempuhnya.', '请告知设备、地面状况和行驶距离。')] },
  { slug: '4x4-pickup-tires', cat: 'tires', pic: 'tires/dynapro-mt2-rt05', first: 'R16', col: T('Rim size', 'Ukuran pelek', '轮辋尺寸'), noun: T('4x4, pickup or van tires, rim', 'Ban 4x4, pikap atau van, pelek', '四驱车、皮卡或厢式车轮胎，轮辋'), detail: true,
    h1: T('Tires for 4x4, Pickup and Van', 'Ban 4x4, Pikap dan Van', '四驱车、皮卡与厢式车轮胎'), title: T('4x4, Pickup and Van Tires in Sulawesi', 'Ban 4x4, Pikap dan Van di Sulawesi', '苏拉威西四驱车、皮卡与厢式车轮胎'),
    lead: T('Mud terrain, all terrain and van tires for site vehicles. Pick your rim size.', 'Ban mud terrain, all terrain dan van untuk kendaraan site. Pilih ukuran pelek Anda.', '适用于现场车辆的泥地、全地形和厢式车轮胎。请选择轮辋尺寸。'),
    list: () => tires('lv'), cols: (list) => { const rim = (z) => `R${z.match(/R(\d+)/)[1]}`; const all = [...new Set(list.flatMap((p) => [...M.sizesOf(p)].map(rim)))].sort(); return all.map((r) => { const f = (p) => p.sizes.filter((z) => rim(z.toUpperCase()) === r); return { key: r, label: same(r), items: list.filter((p) => f(p).length).map((p) => p.id), sizes: Object.fromEntries(list.map((p) => [p.id, f(p)])), all: list.flatMap((p) => f(p).map(M.sizeOf)) }; }); },
    how: [T('The number after R is the rim diameter in inches: 265/70R17 fits a 17-inch rim.', 'Angka setelah R adalah diameter pelek dalam inci: 265/70R17 untuk pelek 17 inci.', 'R 后面的数字为轮辋直径（英寸）：265/70R17 适用 17 英寸轮辋。'), T('Mud terrain is for mud and rock; all terrain suits mixed road and site use.', 'Mud terrain untuk lumpur dan batu; all terrain untuk pemakaian campuran jalan dan site.', '泥地胎适用于泥泞和岩石路面；全地形胎适合公路与现场混合使用。'), T('A replacement tire needs the same load index as the original, or higher.', 'Ban pengganti perlu indeks beban yang sama dengan aslinya, atau lebih tinggi.', '更换轮胎的载重指数须不低于原装轮胎。')] },
  { slug: 'diesel-engine-oil', cat: 'lubricants', pic: 'lubricants/mobil-delvac-modern-15w-40-super-defense', first: '15w40', col: T('Grade or standard', 'Grade atau standar', '等级或标准'), noun: T('Diesel engine:', 'Mesin diesel:', '柴油发动机：'),
    h1: T('Diesel Engine Oil for Trucks and Heavy Equipment', 'Oli Mesin Diesel untuk Truk dan Alat Berat', '卡车与工程机械柴油机油'), title: T('Diesel Engine Oil in Sulawesi: SAE 15W-40, 5W-40', 'Oli Mesin Diesel di Sulawesi: SAE 15W-40, 5W-40', '苏拉威西柴油机油：SAE 15W-40、5W-40'),
    lead: T('Mobil Delvac oil and coolant for trucks, buses, gensets and heavy equipment.', 'Oli dan coolant Mobil Delvac untuk truk, bus, genset dan alat berat.', '适用于卡车、客车、发电机组和工程机械的 Mobil Delvac 机油与冷却液。'),
    cols: () => cols([['15w40', 'SAE 15W-40', lube('mobil-delvac-modern-15w-40-super-defense', 'mobil-delvac-modern-15w-40-super-fleet', 'mobil-delvac-legend-15w-40')], ['5w40', T('SAE 5W-40, synthetic', 'SAE 5W-40, sintetis', 'SAE 5W-40，合成'), lube('mobil-delvac-1-5w-40')], ['ci4', 'API CI-4', lube('mobil-delvac-modern-15w-40-super-fleet', 'mobil-delvac-1-5w-40')], ['ci4p', 'API CI-4 PLUS', lube('mobil-delvac-1-5w-40')], ['ch4', 'API CH-4', lube('mobil-delvac-1-5w-40')], ['cool', T('Coolant', 'Coolant', '冷却液'), lube('mobil-delvac-modern-coolant')]]),
    how: [T('Read two things in the engine manual: the SAE grade and the API category.', 'Baca dua hal di buku manual mesin: grade SAE dan kategori API.', '查看发动机手册中的两项：SAE 粘度等级和 API 级别。'), T('SAE is the thickness; API is the performance level the engine maker asks for.', 'SAE adalah kekentalan; API adalah tingkat kinerja yang diminta pembuat mesin.', 'SAE 表示粘度，API 表示发动机制造商要求的性能级别。'), T('Categories not marked in the table are not on our file yet. Ask before you order.', 'Kategori yang tidak ditandai di tabel belum ada di data kami. Tanyakan sebelum memesan.', '表中未标注的级别目前不在我们的资料中，订购前请先咨询。')] },
  { slug: 'hydraulic-oil', cat: 'lubricants', pic: 'lubricants/mobil-dte-10-excel', first: 'vg46', col: T('Viscosity grade', 'Grade viskositas', '粘度等级'), noun: T('Hydraulic oil', 'Oli hidrolik', '液压油'),
    h1: T('Hydraulic Oil for Heavy Equipment and Plants', 'Oli Hidrolik untuk Alat Berat dan Pabrik', '工程机械与工厂液压油'), title: T('Hydraulic Oil in Sulawesi: ISO VG 32, 46, 68', 'Oli Hidrolik di Sulawesi: ISO VG 32, 46, 68', '苏拉威西液压油：ISO VG 32、46、68'),
    lead: T('Three Mobil ranges, from general systems to high pressure. Pick the grade in your manual.', 'Tiga seri Mobil, dari sistem umum sampai tekanan tinggi. Pilih grade sesuai buku manual.', '美孚三个系列，从通用系统到高压系统。请按手册选择等级。'),
    cols: () => cols(['15', '22', '32', '46', '68', '100', '150'].map((g) => [`vg${g}`, `ISO VG ${g}`, lube(...(['32', '46', '68'].includes(g) ? ['mobil-nuto-h', 'mobil-dte-20-ultra', 'mobil-dte-10-excel'] : ['mobil-dte-10-excel']))])),
    how: [T('The ISO VG number is the thickness at 40 °C. Use the grade in the machine manual.', 'Angka ISO VG adalah kekentalan pada 40 °C. Pakai grade yang tertulis di buku manual unit.', 'ISO VG 数字表示 40 °C 时的粘度。请按设备手册选用。'), T('Nuto H suits general systems. DTE 20 Ultra suits systems prone to deposits. DTE 10 Excel suits high pressure and high temperature.', 'Nuto H untuk sistem umum. DTE 20 Ultra untuk sistem yang rawan endapan. DTE 10 Excel untuk tekanan dan suhu tinggi.', 'Nuto H 适用于通用系统，DTE 20 Ultra 适用于易产生沉积物的系统，DTE 10 Excel 适用于高压高温系统。'), T('In the DTE 20 Ultra range, DTE 24 is ISO VG 32, DTE 25 is 46 and DTE 26 is 68.', 'Pada seri DTE 20 Ultra, DTE 24 adalah ISO VG 32, DTE 25 adalah 46 dan DTE 26 adalah 68.', 'DTE 20 Ultra 系列中，DTE 24 为 ISO VG 32，DTE 25 为 46，DTE 26 为 68。')] },
  { slug: 'gear-oil', cat: 'lubricants', pic: 'lubricants/mobilgear-600-xp', first: 'axle', col: T('Where it is used', 'Dipakai di', '使用部位'), noun: T('Gear or transmission oil:', 'Oli gear atau transmisi:', '齿轮油或变速箱油：'),
    h1: T('Gear and Transmission Oil', 'Oli Gardan, Transmisi dan Gearbox', '齿轮油与变速箱油'), title: T('Gear and Transmission Oil in Sulawesi', 'Oli Gardan, Transmisi dan Gearbox di Sulawesi', '苏拉威西齿轮油与变速箱油'),
    lead: T('From truck axles to plant gearboxes. Pick the part you need to fill.', 'Dari gardan truk sampai gearbox pabrik. Pilih bagian yang akan diisi.', '从卡车车桥到工厂齿轮箱，请选择需要加注的部位。'),
    cols: () => cols([['axle', T('Axle and final drive', 'Gardan dan final drive', '车桥与终传动'), lube('mobilube-hd-80w-90', 'mobilube-hd-85w-140')], ['manual', T('Manual transmission', 'Transmisi manual', '手动变速箱'), lube('mobilube-hd-85w-140')], ['power', T('Powershift transmission', 'Transmisi powershift', '动力换挡变速箱'), lube('mobiltrans-hd')], ['auto', T('Automatic transmission', 'Transmisi otomatis', '自动变速箱'), lube('mobil-delvac-1-atf')], ['box', T('Industrial gearbox', 'Gearbox industri', '工业齿轮箱'), lube('mobilgear-600-xp', 'mobilgear-ep', 'mobil-shc-gear')], ['worm', T('Worm gear', 'Worm gear', '蜗轮蜗杆'), lube('mobilgear-ep', 'mobil-shc-600')], ['hot', T('High temperature', 'Suhu tinggi', '高温工况'), lube('mobil-shc-gear', 'mobil-shc-600')], ['sea', T('Marine gear', 'Gear kapal', '船用齿轮'), lube('mobilgear-600-xp')]]),
    how: [T('Axles usually call for an API GL-5 oil such as SAE 80W-90 or 85W-140. Check the manual.', 'Gardan umumnya meminta oli API GL-5 seperti SAE 80W-90 atau 85W-140. Cek buku manual.', '车桥通常要求 API GL-5 齿轮油，如 SAE 80W-90 或 85W-140，请查阅手册。'), T('Powershift transmissions of heavy equipment often call for the TO-4 standard, which is a different oil from ATF.', 'Transmisi powershift alat berat sering meminta standar TO-4, yang berbeda dari ATF.', '工程机械动力换挡变速箱通常要求 TO-4 标准，与 ATF 不同。'), T('For a plant gearbox, send a photo of its nameplate and the current oil.', 'Untuk gearbox pabrik, kirim foto pelat nama dan oli yang dipakai sekarang.', '工厂齿轮箱请发送铭牌照片及目前用油。')] },
  { slug: 'grease', cat: 'grease', pic: 'grease/mobilgrease-xhp', first: 'pin', col: T('Where it is used', 'Dipakai di', '使用部位'), noun: T('Grease:', 'Gemuk:', '润滑脂：'),
    h1: T('Grease by Lubrication Point', 'Gemuk Menurut Titik Pelumasan', '按润滑部位选择润滑脂'), title: T('Heavy Equipment and Bearing Grease in Sulawesi', 'Gemuk Alat Berat dan Bearing di Sulawesi', '苏拉威西工程机械与轴承润滑脂'),
    lead: T('For pins, chassis, bearings and electric motors. Pick the point to lubricate.', 'Untuk pin, sasis, bearing dan motor listrik. Pilih titik yang akan dilumasi.', '适用于销轴、底盘、轴承和电机。请选择润滑部位。'),
    cols: () => cols([['pin', T('Pins and bushings', 'Pin dan bushing', '销轴与衬套'), gr('mobilgrease-xhp', 'mobilux-ep')], ['chassis', T('Chassis', 'Sasis', '底盘'), gr('mobilgrease-xhp', 'champoil-heavy-loader', 'champoil-wheel-power-200f')], ['bearing', T('General bearings', 'Bearing umum', '通用轴承'), gr('mobilux-ep', 'champoil-heavy-loader')], ['central', T('Central lubrication', 'Pelumasan terpusat', '集中润滑'), gr('mobilux-ep')], ['motor', T('Electric motors', 'Motor listrik', '电机'), gr('mobil-polyrex-em', 'mobilith-shc')], ['hot', T('High temperature', 'Suhu tinggi', '高温工况'), gr('mobil-polyrex-em', 'mobilith-shc')], ['wet', T('Wet conditions', 'Kondisi basah', '潮湿环境'), gr('mobilgrease-xhp', 'champoil-heavy-loader', 'champoil-wheel-power-200f')]]),
    how: [T('The NLGI number is the stiffness: 0 flows easily, 2 is common for bearings, 3 is stiffer.', 'Angka NLGI adalah kekakuan gemuk: 0 mudah mengalir, 2 umum untuk bearing, 3 lebih kaku.', 'NLGI 数字表示稠度：0 号易流动，2 号常用于轴承，3 号更硬。'), T('Do not mix greases with different thickeners without asking first.', 'Jangan campur gemuk dengan pengental berbeda tanpa bertanya dulu.', '不同稠化剂的润滑脂请勿随意混用，请先咨询。'), T('Champoil grease works up to 70 to 75 °C; choose a synthetic grease for hotter points.', 'Gemuk Champoil bekerja sampai 70 hingga 75 °C; pilih gemuk sintetis untuk titik yang lebih panas.', 'Champoil 润滑脂适用温度上限为 70 至 75 °C；温度更高的部位请选择合成润滑脂。')] },
];
const pathOf = (n) => `${ROOT}${n.slug}/`;
const POWER = 'products/lubricants/power-plant/';
const tags = (list) => h`<ul class="tags">${list.map(([href, label]) => h`<li><a href="${u(href)}">${label}</a></li>`)}</ul>`;
const linksFor = (cat, skip) => NEEDS.filter((n) => n.cat === cat && n.slug !== skip).map((n) => [pathOf(n), L(n.h1)]);
const crumbLd = (list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ label: s('nav.home'), href: '' }, ...list].map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.label, item: ctx.abs(x.href) })) });
const get = (id) => { const p = M.product(id); if (!p) throw new Error(`choose: ${id} is not a live product`); return p; };
const pic = (p, sizes) => (p.image ? C.img(p.image.src, '', { sizes }) : h`<small>${L(X.noPic)}</small>`);

// Machines for a column: by tire size, or by the lubrication points that name one of its products.
function machinesFor(c, tire) {
  const z = c.all || [c.size];
  return M.machines.filter((m) => (tire ? m.models.some((x) => [...x.sizes, ...(x.alt || [])].some((y) => z.includes(M.sizeOf(y) || y))) : m.points.some((x) => c.items.includes(x.product))));
}

function needPage(n) {
  const path = pathOf(n); const tire = n.cat === 'tires';
  const base = n.list ? [...n.list()].sort((a, b) => rank(a) - rank(b)) : null;
  const columns = n.cols(base); const first = columns.find((c) => c.key === n.first); if (!first) throw new Error(`choose: ${n.slug} has no column ${n.first}`);
  const items = base || [...new Set(columns.flatMap((c) => c.items))].map(get);
  const has = (p, c) => c.items.includes(p.id); const marks = (p) => columns.filter((c) => has(p, c));
  const order = [...items].sort((a, b) => has(b, first) - has(a, first) || (marks(b).length > 0) - (marks(a).length > 0));
  const limit = Math.max(FIRST, first.items.length);
  const row = (p, i) => h`<tr data-nq-r="${marks(p).map((c) => c.key).join(' ')}"${has(p, first) ? raw(' class="on"') : ''}${i >= limit ? raw(' data-late') : ''}>
    <th scope="row"><a href="${C.productUrl(p)}"><span class="nq-t">${pic(p, '56px')}</span><span><b>${C.fullName(p)}</b><small>${L(p.label)}${marks(p).length ? '' : ` · ${L(X.noSize)}`}</small></span></a></th>
    ${columns.map((c) => h`<td data-c="${c.key}"${c === first ? raw(' class="on"') : ''}>${has(p, c) ? h`<i aria-hidden="true"></i><span class="nq-v">${L(c.label)}</span>` : ''}</td>`)}</tr>`;
  const panel = (c) => {
    const list = c.items.map((id) => items.find((p) => p.id === id)).sort((a, b) => !!b.image - !!a.image); const ms = machinesFor(c, tire); const href = c.size && SZ.path(c.size);
    const what = `${L(n.noun)} ${L(c.label)}`;
    const msg = wa.link([t('msg.hello'), L(X.need).replace('{x}', what), '', ...list.slice(0, 6).map((p) => `- ${C.fullName(p)}`), '', t('msg.qty'), t('msg.site'), t('msg.company'), '', `${t('msg.page')}: ${ctx.pub(path)}`]);
    return h`<div class="nq-p${c === first ? ' on' : ''}" data-nq-p="${c.key}"><p class="nq-k">${L(n.col)}</p><h2>${L(c.label)}</h2><p>${list.length} ${L(list.length === 1 ? X.match1 : X.match)}</p>
      <ul class="nq-pics">${list.slice(0, 3).map((p) => h`<li><a href="${C.productUrl(p)}"><span>${pic(p, '130px')}</span>${p.model}</a></li>`)}</ul>
      ${n.detail ? h`<dl class="nq-d">${list.map((p) => h`<div><dt>${C.fullName(p)}</dt><dd>${c.sizes[p.id].join(', ')}</dd></div>`)}</dl>` : ''}
      ${ms.length ? h`<h3>${L(X.used)}</h3><ul class="nq-m">${ms.slice(0, 5).map((m) => h`<li><a href="${u(`machines/${m.slug}/`)}">${L(m.name)}</a></li>`)}</ul>` : ''}
      <p class="nq-act">${C.waBtn(L(X.ask), msg)}${href ? h`<a class="btn btn-line" href="${u(href)}"><span>${L(X.size)}</span></a>` : ''}</p></div>`;
  };
  const crumbs = [{ label: s('nav.products'), href: 'products/' }, { label: L(X.h1), href: ROOT }, { label: L(n.h1), href: path }];
  const desc = `${L(n.lead)}${ctx.lang === 'zh' ? '' : ' '}${L(T('Supplied by CPH in Sulawesi and Eastern Indonesia.', 'Dipasok CPH di Sulawesi dan Indonesia Timur.', '由 CPH 供应苏拉威西及印尼东部。'))}`;
  const ask = wa.link([t('msg.hello'), t('msg.availability'), `- ${L(n.h1)}`, '', t('msg.qty'), t('msg.site'), t('msg.company'), '', `${t('msg.page')}: ${ctx.pub(path)}`]);
  const body = h`${slimHead(crumbs, L(n.h1), L(n.lead), [[items.length, L(T('products', 'produk', '款产品'))], [new Set(items.map((p) => p.brand)).size, L(new Set(items.map((p) => p.brand)).size === 1 ? T('brand', 'merek', '个品牌') : T('brands', 'merek', '个品牌'))]])}
<section class="p3-sec"><div class="wrap">
  <div class="nq cut${columns.length > 6 ? ' many' : ''}" data-nq="${first.key}">
    <div class="nq-l"><table style="--n:${columns.length}">
      <thead><tr><th scope="col">${L(n.col)}</th>${columns.map((c) => h`<th scope="col"${c === first ? raw(' class="on"') : ''}><button type="button" data-nq-c="${c.key}" aria-pressed="${String(c === first)}">${raw(L(c.label).replace(/\//, '/<wbr>'))}</button></th>`)}</tr></thead>
      <tbody>${order.map(row)}</tbody></table>
      <button type="button" class="btn btn-line pg-more" data-nq-all><span>${t('catalog.all', { n: items.length })}</span></button></div>
    <div class="nq-s" aria-live="polite">${columns.map(panel)}</div>
  </div>
  <p class="small muted p3-note">${s('mc.remark')} ${t('catalog.notStock')}</p>
  ${moreRow([
    ['how', L(X.how), h`<ol class="nq-how">${n.how.map((x) => h`<li>${L(x)}</li>`)}</ol>`],
    ['needs', L(X.other), tags([...NEEDS.filter((x) => x !== n).map((x) => [pathOf(x), L(x.h1)]), [POWER, s('pw.name')]])],
    ['brands', L(X.brands), B.wall()],
  ], [[u('machines/'), L(X.machine)]])}
</div></section>`;
  return { path, html: page({ title: L(n.title), description: desc, path, section: 'products', body, waFab: ask, ctaMsg: ask,
    jsonld: [crumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'ItemList', name: L(n.h1), itemListElement: order.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: C.fullName(p), url: ctx.site + C.productUrl(p) })) }] }) };
}

function hub() {
  const tile = (href, img, title, note) => h`<li><a href="${u(href)}"><span>${C.img(img, '', { sizes: '(max-width: 760px) 40vw, 200px' })}</span><h2>${title}</h2><p>${note}</p></a></li>`;
  const crumbs = [{ label: s('nav.products'), href: 'products/' }, { label: L(X.h1), href: ROOT }];
  const note = (n) => { const c = n.cols(n.list && n.list()); return c.slice(0, 4).map((x) => L(x.label)).join(' · '); };
  const body = h`${slimHead(crumbs, L(X.h1), L(X.lead))}
<section class="p3-sec"><div class="wrap">
  <ul class="nq-hub">${NEEDS.map((n) => tile(pathOf(n), get(n.pic).image.src, L(n.h1), note(n)))}${tile(POWER, get('lubricants/mobil-dte-named').image.src, s('pw.name'), 'PLTU · PLTG · PLTMG · PLTD')}</ul>
  <p class="nq-foot"><a class="link" href="${u('machines/')}">${L(X.machine)}${C.icon('arrow')}</a></p>
</div></section>`;
  return { path: ROOT, html: page({ title: L(X.title), description: L(X.desc), path: ROOT, section: 'products', body, jsonld: [crumbLd(crumbs)] }) };
}
module.exports = Object.assign(() => [hub(), ...NEEDS.map(needPage)], { NEEDS, ROOT, pathOf, linksFor, X });
