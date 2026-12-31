// Side businesses: the Bengkel Mahaputra workshops and supply for tire, oil and battery shops.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s, SITE } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { slimHead, linkLine } = require('./shared');

const u = (p) => ctx.url(p);
const crumb = (label, href) => [{ label: s('nav.partners'), href: 'about/retail/' }, { label, href }];
const pageLine = (path) => `${t('msg.page')}: ${ctx.pub(path)}`;

const T = (en, id, zh) => ({ en, id, zh });
const products = require('../../data/products.json');
const retailLines = require('./retail').live;

// Bengkel Mahaputra. Branch numbers and hours are from the office pages on catur-putraharmonis.com
// (checked 2026-12); services, staff and facilities from the CPH company profile (2023–24).
// The general number is the one on bengkelmahaputra.com.
const WS_WA = '628114117887';
const DAILY = T('Daily 08.00–17.00', 'Setiap hari 08.00–17.00', '每天 08:00–17:00');
const MONSAT = T('Mon–Sat 08.00–17.00 · Sunday closed', 'Sen–Sab 08.00–17.00 · Minggu tutup', '周一至周六 08:00–17:00 · 周日休息');
const WORKSHOPS = [
  { key: 'bandang', name: 'Mahaputra Bandang', address: 'Jl. Bandang No. 33, Makassar 90156', tel: '+62 411 3610362', wa: '6281524222887', hours: MONSAT, tag: T('The first workshop', 'Bengkel pertama', '首家门店') },
  { key: 'bandara', name: 'Mahaputra Bandara', address: 'Jl. Perintis Kemerdekaan, Tunas Jaya No. 1, Makassar 90242', tel: '+62 411 555118', wa: '6281524422887', hours: DAILY, tag: T('Truck service', 'Servis truk', '卡车服务') },
  { key: 'pettarani', name: 'Mahaputra Pettarani', address: 'Jl. A. P. Pettarani No. 53, Makassar 90233', tel: '+62 411 423950', wa: '6281526122887', hours: MONSAT, tag: T('City centre', 'Tengah kota', '市中心') },
  { key: 'hertasning', name: 'Mahaputra Hertasning', address: 'Jl. Hertasning Baru, Makassar 90233', tel: '+62 411 8990579', wa: '6281524122887', hours: DAILY, photo: 'workshop/hertasning-entrance', tag: T('Service, oil, car wash', 'Servis, oli, cuci mobil', '保养、换油、洗车') },
  { key: 'alauddin', name: 'Mahaputra Alauddin (Pit & Go)', address: 'Jl. Sultan Alauddin, Makassar 90221', tel: '+62 411 888877', wa: '628164322887', hours: T('Mon–Sat 08.00–17.00 · Sunday: ask on WhatsApp', 'Sen–Sab 08.00–17.00 · Minggu: tanyakan via WhatsApp', '周一至周六 08:00–17:00 · 周日请先 WhatsApp 咨询'), photo: 'workshop/pitgo-frontage', tag: T('Pit & Go', 'Pit & Go', 'Pit & Go') },
];
const maps = (w) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bengkel ${w.name.replace(/ \(.*\)/, '')}, ${w.address}`)}`;

const WS = {
  h1: T('Car and Truck Workshops in Makassar', 'Bengkel Mobil dan Truk di Makassar', '望加锡轿车与卡车维修店'),
  doH: T('What we do', 'Yang kami kerjakan', '服务项目'),
  more: T('Products by car and brand', 'Produk per mobil dan merek', '按车型和品牌查看产品'),
  locH: T('Five workshops in Makassar', 'Lima bengkel di Makassar', '望加锡五家门店'),
  ctaH: T('Need a service?', 'Butuh servis?', '需要保养或维修？'),
  ctaLead: T('Choose the service and the workshop, then send the message on WhatsApp.', 'Pilih layanan dan bengkel, lalu kirim pesannya lewat WhatsApp.', '选择服务和门店，再通过 WhatsApp 发送消息。'),
  askWa: T('Ask on WhatsApp', 'Tanya via WhatsApp', 'WhatsApp 咨询'),
  locH1: T('Bengkel Mahaputra Locations in Makassar', 'Lokasi Bengkel Mahaputra di Makassar', 'Mahaputra 汽修厂望加锡门店地址'),
  locP: T('Address, opening hours, phone and WhatsApp of the five Bengkel Mahaputra workshops: Bandang, Bandara, Pettarani, Hertasning and Alauddin.', 'Alamat, jam buka, telepon dan WhatsApp lima Bengkel Mahaputra: Bandang, Bandara, Pettarani, Hertasning dan Alauddin.', '五家 Mahaputra 汽修厂的地址、营业时间、电话和 WhatsApp：Bandang、Bandara、Pettarani、Hertasning 和 Alauddin。'),
  locT: T('Workshop addresses in Makassar: Bengkel Mahaputra', 'Alamat Bengkel Mobil di Makassar: Bengkel Mahaputra', '望加锡汽修店地址：Mahaputra 汽修厂'),
  unsureH: T('Not Sure Which Workshop?', 'Belum Tahu Bengkel Mana?', '不确定去哪家门店？'),
  unsureP: T('Tell us your vehicle and the service you need. We will point you to the right workshop.', 'Sebutkan kendaraan dan servis yang dibutuhkan. Kami arahkan ke bengkel yang sesuai.', '告诉我们您的车辆和所需服务，我们会为您推荐合适的门店。'),
  bookHere: T('Book here', 'Pesan di sini', '预约此门店'),
  bkH1: T('Book a Service at Bengkel Mahaputra', 'Pesan Servis di Bengkel Mahaputra', '预约 Mahaputra 汽修厂服务'),
  bkP: T('Choose the service, the workshop and the day. Your WhatsApp message to the workshop writes itself.', 'Pilih layanan, bengkel dan hari. Pesan WhatsApp ke bengkel langsung tersusun.', '选择服务、门店和日期，发给门店的 WhatsApp 消息会自动生成。'),
  bkT: T('Book a car service in Makassar: Bengkel Mahaputra', 'Booking Servis Mobil di Makassar: Bengkel Mahaputra', '望加锡汽车保养预约：Mahaputra 汽修厂'),
  lead: T('Bengkel Mahaputra is where CPH began. Five workshops in Makassar fit tires, change oil, replace batteries, service AC and repair cars and trucks, with parts and tires supplied straight from the CPH warehouse.',
    'Bengkel Mahaputra adalah awal mula CPH. Lima bengkel di Makassar melayani pasang ban, ganti oli, ganti aki, servis AC dan perbaikan mobil maupun truk, dengan ban dan suku cadang langsung dari gudang CPH.',
    'Mahaputra 汽修厂是 CPH 的起点。望加锡五家门店为轿车和卡车提供轮胎安装、换油、更换蓄电池、空调维修及综合维修，轮胎和配件直接来自 CPH 仓库。'),
  mSvc: T('Service:', 'Servis:', '服务：'),
  kWs: T('workshops', 'bengkel', '家门店'), kTech: T('technicians', 'teknisi', '名技师'), kMuri: T('largest by floor area', 'bengkel terluas', '占地面积最大'),
  s1: T('Vehicle and Service', 'Kendaraan dan Servis', '车辆与服务'), s2: T('Choose a Workshop', 'Pilih Bengkel', '选择门店'), s3: T('Send the Message', 'Kirim Pesan', '发送消息'),
  msShort: T('Our Story since 1972', 'Perjalanan Sejak 1972', '1972年以来的历程'),
  whyH: T('Why drivers and fleets come back', 'Kenapa pelanggan dan pemilik armada terus kembali', '车主和车队为何一再光顾'),
  why: [
    ['wrench', T('Everything in one visit', 'Semua dalam satu kunjungan', '一次到店全搞定'), T('Tires, oil, batteries, AC, repair and a wash in one place, so you don\'t have to drive between shops.', 'Ban, oli, aki, AC, perbaikan dan cuci di satu tempat, jadi tidak perlu pindah-pindah bengkel.', '轮胎、机油、蓄电池、空调、维修和洗车都在一处完成，不用来回跑几家店。')],
    ['box', T('Stock from the distributor', 'Stok langsung dari distributor', '经销商直供库存'), T('Tires, oil and batteries come from the CPH warehouse: Dunlop, Hankook, Michelin, Mobil, GS Astra and more.', 'Ban, oli dan aki dipasok dari gudang CPH: Dunlop, Hankook, Michelin, Mobil, GS Astra dan lainnya.', '轮胎、机油和蓄电池来自 CPH 仓库：邓禄普、韩泰、米其林、美孚、GS Astra 等。')],
    ['truck', T('Trucks too', 'Truk juga bisa', '卡车也能修'), T('Truck tire fitting and 3D wheel alignment for trucks, from the team that supplies Sulawesi fleets.', 'Pasang ban truk dan spooring 3D untuk truk, dari tim yang memasok armada di Sulawesi.', '卡车轮胎安装及卡车3D定位，由服务苏拉威西车队的团队完成。')],
    ['users', T('A large, trained team', 'Tim besar dan terlatih', '规模大、训练有素的团队'), T('More than 100 people, including 70 technicians, across five workshops.', 'Lebih dari 100 tenaga profesional, termasuk 70 teknisi, di lima bengkel.', '五家门店共100多名专业人员，其中技师70名。')],
    ['clipboard', T('Over 50 years of workshop work', 'Lebih dari 50 tahun pengalaman', '50余年维修经验'), T('Serving Makassar since 1972. The workshop grew into CPH, a distributor across Sulawesi.', 'Melayani Makassar sejak 1972. Bengkel ini tumbuh menjadi CPH, distributor di seluruh Sulawesi.', '自1972年起服务望加锡，并由此发展为覆盖苏拉威西的经销商 CPH。')],
    ['shield', T('Comfortable while you wait', 'Nyaman selama menunggu', '等候舒适'), T('Customer waiting room and prayer room (musala) on site.', 'Tersedia ruang tunggu pelanggan dan musala.', '设有客户休息室和祈祷室（musala）。')],
  ],
  msLead: T('Dates as listed in the CPH company profile.', 'Tahun sesuai profil perusahaan CPH.', '年份以 CPH 公司简介为准。'),
  ms: [
    ['1972', T('Opens in Makassar as a car workshop. CPH grows out of it.', 'Berdiri di Makassar sebagai bengkel mobil, cikal bakal CPH.', '在望加锡开业，最初是一家汽车修理厂，CPH 由此起步。')],
    ['2011', T('MURI record for the largest workshop company by floor area. The fifth workshop opens in Makassar.', 'Mencatat rekor MURI sebagai perusahaan bengkel terluas. Bengkel kelima dibuka di Makassar.', '获 MURI 认证为占地面积最大的汽修企业；望加锡第五家门店开业。')],
    ['2012', T('3D wheel alignment for trucks, the only one in Makassar at the time.', 'Spooring 3D untuk truk, satu-satunya di Makassar saat itu.', '引进卡车3D四轮定位，为当时望加锡唯一一台。')],
    ['2017', T('Appointed Ford RMA Service Partner (FRSP).', 'Ditunjuk sebagai Ford RMA Service Partner (FRSP).', '成为 Ford RMA 服务合作伙伴（FRSP）。')],
    ['2018', T('Becomes a Hyundai Authorized Workshop (AWS).', 'Menjadi bengkel resmi Hyundai (Authorized Workshop/AWS).', '成为现代（Hyundai）授权维修站（AWS）。')],
  ],
  gal: [['workshop/pitgo-frontage', T('Mahaputra Alauddin, Pit & Go', 'Mahaputra Alauddin, Pit & Go', 'Mahaputra Alauddin（Pit & Go）')], ['workshop/hertasning-entrance', T('Mahaputra Hertasning: service, oil and car wash', 'Mahaputra Hertasning: servis, oli dan cuci mobil', 'Mahaputra Hertasning：保养、换油、洗车')], ['workshop/service-yard', T('Service bays and forecourt', 'Area servis dan halaman depan', '维修工位与门前场地')], ['workshop/dunlop-showroom', T('Tire showroom', 'Showroom ban', '轮胎展厅')]],
  prodH: T('Products we fit and sell', 'Produk yang kami pasang dan jual', '我们安装和销售的产品'),
  prodLead: T('A few of the tires, oils and batteries in stock. Ask the workshop for your size.', 'Sebagian ban, oli dan aki yang tersedia. Tanyakan ukuran Anda ke bengkel.', '部分在售轮胎、机油和蓄电池。请向门店咨询您需要的规格。'),
  prodAll: T('See the full catalog', 'Lihat katalog lengkap', '查看完整目录'),
  fVeh: T('Vehicle', 'Kendaraan', '车辆'),
  veh: [T('Car / MPV', 'Mobil / MPV', '轿车 / MPV'), T('SUV / 4x4', 'SUV / 4x4', 'SUV / 四驱'), T('Pickup / van', 'Pick-up / van', '皮卡 / 厢式车'), T('Truck / bus', 'Truk / bus', '卡车 / 客车')],
  fModel: T('Make and model (optional)', 'Merek dan tipe (opsional)', '品牌和车型（可选）'),
  fSvc: T('What do you need?', 'Butuh servis apa?', '需要什么服务？'),
  svcOpt: [T('Tires', 'Ban', '轮胎'), T('Wheel alignment and balancing', 'Spooring dan balancing', '定位和动平衡'), T('Oil change', 'Ganti oli', '换油'), T('Battery', 'Aki', '蓄电池'), T('AC service', 'Servis AC', '空调'), T('General service / repair', 'Servis umum / perbaikan', '保养 / 维修'), T('Car wash', 'Cuci mobil', '洗车')],
  fWs: T('Workshop', 'Bengkel', '门店'),
  fDate: T('Preferred day', 'Hari yang diinginkan', '期望日期'),
  fName: T('Your name', 'Nama Anda', '您的姓名'),
  fErr: T('Choose at least one service.', 'Pilih minimal satu layanan.', '请至少选择一项服务。'),
  fBtn: T('Open WhatsApp to the workshop', 'Buka WhatsApp ke bengkel', '打开 WhatsApp 联系门店'),
  fNote: T('Nothing is sent until you press send in WhatsApp.', 'Pesan baru terkirim setelah Anda menekan kirim di WhatsApp.', '在 WhatsApp 中点击发送之前，消息不会发出。'),
  mHello: T('Hello Bengkel Mahaputra', 'Halo Bengkel Mahaputra', '您好，Mahaputra 汽修厂'),
  mWant: T('I would like to book a service.', 'Saya ingin booking servis.', '我想预约服务。'),
  mTyre: T('(I will send a photo of the tire size.)', '(Saya akan kirim foto ukuran ban.)', '（我会发送轮胎规格照片。）'),
  dir: T('Directions', 'Petunjuk arah', '路线'),
  faqH: T('Questions', 'Pertanyaan', '常见问题'),
  faq: [
    [T('What are the opening hours?', 'Jam berapa bengkel buka?', '营业时间是几点？'), T('All workshops open at 08.00 and close at 17.00. Bandara and Hertasning also open on Sunday; Bandang and Pettarani are closed on Sunday. For Alauddin on Sunday, ask on WhatsApp.', 'Semua bengkel buka pukul 08.00 dan tutup 17.00. Bandara dan Hertasning juga buka hari Minggu; Bandang dan Pettarani tutup hari Minggu. Untuk Alauddin di hari Minggu, tanyakan via WhatsApp.', '所有门店 08:00 开门、17:00 关门。Bandara 和 Hertasning 周日营业；Bandang 和 Pettarani 周日休息。Alauddin 周日营业情况请通过 WhatsApp 咨询。')],
    [T('Do you service trucks?', 'Apakah bisa servis truk?', '可以维修卡车吗？'), T('Yes. Truck tire fitting and 3D wheel alignment for trucks are available. Ask on WhatsApp which workshop suits your vehicle.', 'Bisa. Tersedia pasang ban truk dan spooring 3D untuk truk. Tanyakan via WhatsApp bengkel mana yang sesuai untuk kendaraan Anda.', '可以。提供卡车轮胎安装和卡车3D定位。请通过 WhatsApp 咨询适合您车辆的门店。')],
    [T('Do I need to book?', 'Perlu booking dulu?', '需要预约吗？'), T('Booking on WhatsApp lets the workshop prepare a time and check stock for your size before you arrive.', 'Booking lewat WhatsApp membantu bengkel menyiapkan jadwal dan mengecek stok ukuran Anda sebelum datang.', '通过 WhatsApp 预约，门店可提前安排时间并核对您所需规格的库存。')],
    [T('Can I buy online?', 'Bisa beli online?', '可以网上购买吗？'), T('Bengkel Mahaputra also sells on Tokopedia.', 'Bengkel Mahaputra juga berjualan di Tokopedia.', 'Mahaputra 汽修厂也在 Tokopedia 开店。')],
  ],
  tokped: T('Open the Tokopedia store', 'Buka toko Tokopedia', '打开 Tokopedia 店铺'),
  note: T('Branch numbers and hours are from the CPH website; services and team size from the CPH company profile. Please confirm on WhatsApp before you visit.', 'Nomor dan jam buka cabang dari situs CPH; layanan dan jumlah tim dari profil perusahaan CPH. Mohon konfirmasi lewat WhatsApp sebelum datang.', '门店电话和营业时间来自 CPH 网站，服务项目和团队规模来自 CPH 公司简介。到店前请通过 WhatsApp 确认。'),
};
const FEATURED = ['tires/grandtrek-at5', 'tires/vantra-lt-ra18', 'lubricants/mobil-delvac-modern-15w-40-super-defense', 'batteries/gs-astra-maintenance-free', 'tires/dynapro-mt2-rt05', 'tires/sp-lt-5', 'batteries/incoe-premium', 'tires/ah35'];
const SVC_ICONS = ['gauge', 'drop', 'wrench', 'shield'];
const WS_SVC_IC = ['tyre', 'cog', 'drop', 'battery', 'thermo', 'wrench', 'wash'];

const BK = 'about/workshop/booking/'; const LOC = 'about/workshop/locations/'; const WSP = 'about/workshop/';
const wsMsg = (lines, path) => [L(WS.mHello), ...lines, '', pageLine(path)];
const wsCrumbs = (label, path) => [{ label: s('nav.workshop'), href: WSP }, ...(path ? [{ label, href: path }] : [])];
// The booking option each service group starts with (index in WS.svcOpt).
const SVC_BOOK = [0, 2, 5, 6];
// The three workshop pages, each with its own content: what we do, where, and booking.
const wsNav = (cur) => h`<nav class="bw-nav" aria-label="${s('nav.workshop')}"><ul>${[[WSP, s('nav.wsAll'), 'wrench'], [LOC, s('nav.wsLoc'), 'pin'], [BK, s('nav.wsBook'), 'clipboard']].map(([href, label, ic]) => h`<li><a href="${u(href)}"${href === cur ? raw(' aria-current="page"') : ''}>${C.icon(ic)}<span>${label}</span></a></li>`)}</ul></nav>`;

// about/workshop/: what the workshops do, their story, and why people come. Everything is open to read.
function workshop() {
  const path = WSP;
  const waMain = wa.to(WS_WA, wsMsg([L(WS.mWant)], path));
  const feat = FEATURED.map((id) => products.find((p) => p.id === id && p.publish === 'live')).filter(Boolean);
  const body = h`${slimHead(wsCrumbs(), L(WS.h1), L(WS.lead), [[5, L(WS.kWs)], ['70+', L(WS.kTech)], ['MURI', L(WS.kMuri)]], 'workshop/pitgo-frontage')}
<section class="p3-sec"><div class="wrap">
  ${wsNav(path)}
  <section class="bw" id="services" aria-labelledby="bw-s"><div class="bw-h"><h2 id="bw-s">${L(WS.doH)}</h2><p>${s('biz.svcLead')}</p></div>
    <div class="bw-svc">${SITE.biz.svc.map((g, i) => h`<article><h3>${C.icon(SVC_ICONS[i])}${L(g.h)}</h3><ul>${g.items.map((x) => h`<li>${C.icon('check')}${L(x)}</li>`)}</ul><a class="link" href="${u(BK)}?svc=${SVC_BOOK[i]}">${s('nav.wsBook')}${C.icon('arrow')}</a></article>`)}</div>
  </section>
  <section class="bw" id="story" aria-labelledby="bw-m"><div class="bw-h"><h2 id="bw-m">${L(WS.msShort)}</h2><p>${L(WS.msLead)}</p></div>
    <div class="bw-story"><ol>${WS.ms.map(([y, tx]) => h`<li><b>${y}</b><p>${L(tx)}</p></li>`)}</ol>
    <ul class="bw-gal">${WS.gal.map(([src, cap]) => h`<li>${C.img(src, L(cap), { sizes: '(max-width: 760px) 50vw, 25vw' })}<span>${L(cap)}</span></li>`)}</ul></div>
  </section>
  <section class="bw" id="why" aria-labelledby="bw-w"><div class="bw-h"><h2 id="bw-w">${L(WS.whyH)}</h2></div>
    <ul class="bw-why">${WS.why.map(([ic, t1, t2]) => h`<li>${C.icon(ic)}<div><h3>${L(t1)}</h3><p>${L(t2)}</p></div></li>`)}</ul>
  </section>
  <section class="bw" id="products" aria-labelledby="bw-p"><div class="bw-h"><h2 id="bw-p">${L(WS.prodH)}</h2><p>${L(WS.prodLead)}</p></div>
    <ul class="bw-prod">${feat.map((p) => h`<li><a href="${C.productUrl(p)}">${C.productVisual(p)}<b>${C.fullName(p)}</b></a></li>`)}</ul>
    ${linkLine(L(WS.more), [...(require('./retail').hasFinder() ? [[u('about/retail/find-by-car/'), s('nav.findCarShort')]] : []), ...[['dunlop-falken', 'Dunlop, Falken'], ['hankook-laufenn', 'Hankook, Laufenn'], ['michelin', 'Michelin'], ['mobil-1', 'Mobil'], ['gs-astra', 'GS Astra'], ['incoe', 'Incoe'], ['aspira', 'Aspira']].map(([k, n]) => [u(`about/retail/${k}/`), n])])}
  </section>
  <div class="bw-end">
    <section id="lokasi" aria-labelledby="bw-l"><h2 id="bw-l">${L(WS.locH)}</h2><ul>${WORKSHOPS.map((w) => h`<li><a href="${u(LOC)}#ws-${w.key}"><b>${w.name.replace('Mahaputra ', '')}</b><span>${w.address.replace(/,? Makassar \d+$/, '')}</span>${C.icon('arrow')}</a></li>`)}</ul></section>
    <section id="faq" aria-labelledby="bw-f"><h2 id="bw-f">${L(WS.faqH)}</h2><div class="ws-faq">${WS.faq.map(([q, a], i) => h`<details${i === 0 ? raw(' open') : ''}><summary>${L(q)}${C.icon('plus')}</summary><p>${L(a)}${i === 3 ? h` <a class="link" href="https://www.tokopedia.com/bengkelmahaputra" target="_blank" rel="noopener">${L(WS.tokped)}${C.icon('ext')}</a>` : ''}</p></details>`)}</div></section>
  </div>
  <div class="bw-cta" id="booking"><p><b>${L(WS.ctaH)}</b><span>${L(WS.ctaLead)}</span></p><a class="btn btn-red" href="${u(BK)}">${C.icon('clipboard')}<span>${s('nav.wsBook')}</span></a>${C.waBtn(L(WS.askWa), waMain, 'wa')}</div>
  <p class="small muted p3-note">${L(WS.note)}</p>
</div></section>`;
  return { path, html: page({ title: s('biz.wsTitle'), description: L(WS.lead), path, section: 'workshop', body, noCta: true, waFab: waMain }) };
}

// about/workshop/locations/: address, hours, phone and WhatsApp of each workshop.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
function workshopLocations() {
  const path = LOC;
  const waMain = wa.to(WS_WA, wsMsg([L(WS.mWant)], path));
  const ld = WORKSHOPS.map((w) => ({ '@context': 'https://schema.org', '@type': 'AutoRepair', name: `Bengkel ${w.name}`, url: `${ctx.abs(path)}#ws-${w.key}`, telephone: w.tel, image: ctx.site + ctx.asset(`img/${w.photo || 'workshop/pitgo-frontage'}.webp`),
    address: { '@type': 'PostalAddress', streetAddress: w.address.replace(/,? Makassar \d+$/, ''), addressLocality: 'Makassar', addressRegion: 'Sulawesi Selatan', postalCode: w.address.match(/\d+$/)[0], addressCountry: 'ID' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: w.hours === DAILY ? DAYS : DAYS.slice(0, 6), opens: '08:00', closes: '17:00' }], parentOrganization: { '@type': 'Organization', name: 'PT Catur Putraharmonis' } }));
  const body = h`${slimHead(wsCrumbs(s('nav.wsLoc'), path), L(WS.locH1), L(WS.locP), [], null)}
<section class="p3-sec"><div class="wrap">
  ${wsNav(path)}
  <div class="bw-locs">${WORKSHOPS.map((w) => h`<article class="bw-loc" id="ws-${w.key}">
    ${w.photo ? h`<figure>${C.img(w.photo, w.name, { sizes: '(max-width: 760px) 100vw, 33vw' })}</figure>` : h`<div class="ws-loc-ph" aria-hidden="true"><img src="${ctx.asset('img/workshop/mahaputra-logo.webp')}" alt="" width="56" height="47" loading="lazy"><span>${w.name.replace('Mahaputra ', '')}</span></div>`}
    <div><p class="bw-tag">${L(w.tag)}</p><h2>${w.name}</h2><address>${w.address}</address><p class="bw-hr">${L(w.hours)}</p><p><a href="tel:${w.tel.replace(/\s/g, '')}">${w.tel}</a><a href="${maps(w)}" target="_blank" rel="noopener">${L(WS.dir)}</a></p>
    <p class="bw-act"><a class="btn btn-red" href="${u(BK)}?ws=${w.key}"><span>${L(WS.bookHere)}</span></a>${C.waBtn('WhatsApp', wa.to(w.wa, wsMsg([L(WS.mWant), `- ${L(WS.fWs)}: ${w.name}`], path)), 'wa')}</p></div>
  </article>`)}<div class="bw-ask"><h2>${L(WS.unsureH)}</h2><p>${L(WS.unsureP)}</p>${C.waBtn(L(WS.askWa), waMain, 'wa')}</div></div>
  <p class="small muted p3-note">${L(WS.note)}</p>
</div></section>`;
  return { path, html: page({ title: L(WS.locT), description: L(WS.locP), path, section: 'workshop', body, noCta: true, waFab: waMain, jsonld: ld }) };
}

// about/workshop/booking/: three steps write the message (workshop.js); ?svc= and ?ws= choose for the visitor.
function workshopBooking() {
  const path = BK;
  const waMain = wa.to(WS_WA, wsMsg([L(WS.mWant)], path));
  const step = (n, title, body) => h`<section class="bk-s"><h2><i>${n}</i>${title}</h2>${body}</section>`;
  const body = h`${slimHead(wsCrumbs(s('nav.wsBook'), path), L(WS.bkH1), L(WS.bkP), [], null)}
<section class="p3-sec"><div class="wrap">
  ${wsNav(path)}
  <form class="bk" data-ws-plan novalidate
    data-hello="${L(WS.mHello)}" data-want="${L(WS.mWant)}" data-tyre="${L(WS.mTyre)}" data-page="${pageLine(path)}"
    data-l-veh="${L(WS.fVeh)}" data-l-svc="${L(WS.mSvc)}" data-l-date="${L(WS.fDate)}">
    ${step(1, L(WS.s1), h`<fieldset class="bk-o"><legend class="sr-only">${L(WS.fVeh)}</legend>${WS.veh.map((v, i) => h`<label><input type="radio" name="veh" value="${L(v)}"${i === 0 ? ' checked' : ''}><span>${L(v)}</span></label>`)}</fieldset>
    <fieldset class="bk-o" aria-describedby="ws-err"><legend>${L(WS.fSvc)}</legend>${WS.svcOpt.map((v, i) => h`<label><input type="checkbox" name="svc" value="${L(v)}"${i === 0 ? raw(' data-tyre') : ''}><span>${C.icon(WS_SVC_IC[i] || 'wrench')}${L(v)}</span></label>`)}<p id="ws-err" class="ws-err" hidden>${L(WS.fErr)}</p></fieldset>
    <div class="p3-f"><label for="ws-model">${L(WS.fModel)}</label><input id="ws-model" name="model" type="text" autocomplete="off" placeholder="Toyota Avanza 2019"></div>`)}
    ${step(2, L(WS.s2), h`<fieldset class="bk-w"><legend class="sr-only">${L(WS.fWs)}</legend>${WORKSHOPS.map((w, i) => h`<div class="ws-loc" id="ws-${w.key}" data-key="${w.key}"><label><input type="radio" name="branch" value="${w.wa}" data-name="${w.name}"${i === 0 ? ' checked' : ''}><b>${w.name}</b><em>${L(w.tag)}</em><span>${w.address.replace(/,? Makassar \d+$/, '')}</span><small>${L(w.hours)}</small></label>
      <p><a href="tel:${w.tel.replace(/\s/g, '')}">${w.tel}</a><a href="${maps(w)}" target="_blank" rel="noopener">${L(WS.dir)}</a><a href="${wa.to(w.wa, wsMsg([L(WS.mWant), `- ${L(WS.fWs)}: ${w.name}`], path))}" target="_blank" rel="noopener" data-wa>WhatsApp</a></p></div>`)}</fieldset>`)}
    ${step(3, L(WS.s3), h`<div class="bk-2"><div class="p3-f"><label for="ws-date">${L(WS.fDate)}</label><input id="ws-date" name="date" type="date"></div>
    <div class="p3-f"><label for="ws-name">${L(WS.fName)}</label><input id="ws-name" name="name" type="text" autocomplete="name"></div></div>
    <div class="p3-chat"><p data-preview aria-live="polite">${L(WS.mHello)}, ${L(WS.mWant)}</p></div>
    <button class="btn btn-wa" type="submit">${C.icon('chat')}<span>${L(WS.fBtn)}</span></button>
    <p class="small muted">${L(WS.fNote)}</p>`)}
  </form>
  <p class="small muted p3-note">${L(WS.note)}</p>
</div></section>`;
  return { path, html: page({ title: L(WS.bkT), description: L(WS.bkP), path, section: 'workshop', body, noCta: true, waFab: waMain, scripts: ['workshop.js'] }) };
}

const FIND = {
  h: T('Find by car', 'Cari per mobil', '按车型查找'),
  lead: T('Type your customer’s car. You see the oil, tyres, battery and parts that fit it, then send the order on WhatsApp.', 'Ketik mobil pelanggan Anda. Anda langsung melihat oli, ban, aki dan suku cadang yang cocok, lalu kirim pesanan lewat WhatsApp.', '输入顾客的车型，即可看到适配的机油、轮胎、蓄电池和配件，然后通过 WhatsApp 下单。'),
};
function findBlock() {
  const R = require('./retail');
  if (!R.hasFinder()) return '';
  return h`<section class="sec sec-tight" aria-label="${L(FIND.h)}"><div class="wrap">${require('./retail/finder').launcher()}</div></section>`;
}
// Shop hub, by category: Ban, Oli, Aki, Suku cadang, each with its brands; general guides in one row.
const HUB = {
  catH: T('What we supply to shops', 'Yang kami pasok untuk toko', '我们为门店供应的产品'),
  guidesH: T('Full guides', 'Panduan lengkap', '完整指南'),
  guidesLead: T('General know-how, one page each.', 'Pengetahuan umum, satu halaman per topik.', '通用知识，每个主题一页。'),
  knLead: T('A short course for you and your customers: what each product does, how to read its code, how to choose it.', 'Kursus singkat untuk Anda dan pelanggan: fungsi produk, cara membaca kodenya, cara memilihnya.', '为您和顾客准备的简短课程：产品作用、代码读法和选择方法。'),
};
function categories() {
  const K = require('./retail/catalog');
  const cats = K.byCategory();
  if (!cats.length) return '';
  return h`<section class="sec sec-tight" aria-labelledby="hub-cats"><div class="wrap">
  <h2 class="pf-h" id="hub-cats">${L(HUB.catH)}</h2>
  <div class="hub-cats">${cats.map((c) => h`<section class="hub-cat rv"><h3>${C.icon(c.icon)}${c.name}</h3><ul>${c.lines.map((x) => h`<li><a href="${u(x.href)}">${(x.line && x.line.photo) || x.photo ? h`<span class="hub-img">${C.img((x.line && x.line.photo) || x.photo, '', { sizes: '96px' })}</span>` : h`<span class="hub-img hub-img-none">${C.icon(c.icon)}</span>`}<span><strong>${x.line ? L(x.line.name) : L(x.label)}</strong>${x.line ? h`<small>${L(x.line.category)}</small>` : ''}</span>${C.icon('arrow')}</a></li>`)}</ul></section>`)}</div>
</div></section>`;
}
function guides() {
  const G = require('./retail/catalog').GUIDES();
  if (!G.length) return '';
  return h`<section class="sec sec-tight pf-alt" id="guides" aria-labelledby="hub-guides"><div class="wrap">
  <div class="pf-hrow"><h2 class="pf-h" id="hub-guides">${L(HUB.guidesH)}</h2><p class="muted small">${L(HUB.guidesLead)}</p></div>
  <ul class="hub-guides">${G.map(([href, title, sub, icon]) => h`<li><a href="${u(href)}">${C.icon(icon)}<span><strong>${L(title)}</strong><small>${L(sub)}</small></span></a></li>`)}</ul>
</div></section>`;
}
// One row to the product knowledge course (resources/): the four chapters, nothing else.
function knowledgeRow() {
  const K = require('./knowledge');
  return h`<section class="sec sec-tight pf-alt" aria-labelledby="hub-kn"><div class="wrap">
  <div class="pf-hrow"><h2 class="pf-h" id="hub-kn"><a href="${u('resources/')}">${s('nav.productGuides')}</a></h2><p class="muted small">${L(HUB.knLead)}</p></div>
  <ul class="hub-guides">${K.CH.map((c) => h`<li><a href="${u(`resources/${c.slug}/`)}">${C.icon(c.icon)}<span><strong>${L(c.name)}</strong><small>${L(c.lead)}</small></span></a></li>`)}</ul>
</div></section>`;
}
function retail() {
  const path = 'about/retail/';
  const waLink = wa.link([t('msg.hello'), s('biz.waRt'), '', `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, `- ${s('biz.items')}: `, '', pageLine(path)]);
  const body = h`${require('./shared').slimHead(crumb(s('nav.retail'), path), s('biz.rtH1'), s('biz.rtLead'), [], 'makassar-tire-stacks')}
${categories()}
<section class="p3-sec" id="join" aria-labelledby="join-h"><div class="wrap sx-how"><div><h2 id="join-h">${s('biz.howH')}</h2><p>${s('biz.rtCtaLead')}</p><p class="actions">${C.waBtn(s('biz.rtBtn'), waLink, 'wa')}</p></div><ol>${s('biz.how').map((x) => h`<li>${L(x)}</li>`)}</ol></div></section>
${knowledgeRow()}`;
  return { path, html: page({ title: s('biz.rtTitle'), description: s('biz.rtLead'), path, section: 'partners', body, ctaMsg: waLink, scripts: ['retail.js'] }) };
}

module.exports = Object.assign(() => [workshop(), workshopLocations(), workshopBooking(), retail()], { guidesBlock: guides, catsBlock: categories, findBlock, knowledgeRow, WORKSHOPS });
