// Side businesses: the Bengkel Mahaputra workshops and supply for tire, oil and battery shops.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s, SITE } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { partnersSubnav: subnav } = require('./shared');
const { page } = require('../lib/layout');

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
  eyebrow: T('Since 1972 · Makassar', 'Sejak 1972 · Makassar', '始于1972年 · 望加锡'),
  h1a: T('Cars and trucks,', 'Mobil dan truk,', '轿车、卡车，'),
  h1b: T('serviced in one place.', 'beres di satu bengkel.', '一家店全搞定。'),
  lead: T('Bengkel Mahaputra is where CPH began. Five workshops in Makassar fit tires, change oil, replace batteries, service AC and repair cars and trucks, with parts and tires supplied straight from the CPH warehouse.',
    'Bengkel Mahaputra adalah awal mula CPH. Lima bengkel di Makassar melayani pasang ban, ganti oli, ganti aki, servis AC dan perbaikan mobil maupun truk, dengan ban dan suku cadang langsung dari gudang CPH.',
    'Mahaputra 汽修厂是 CPH 的起点。望加锡五家门店为轿车和卡车提供轮胎安装、换油、更换蓄电池、空调维修及综合维修，轮胎和配件直接来自 CPH 仓库。'),
  book: T('Book on WhatsApp', 'Booking lewat WhatsApp', 'WhatsApp 预约'),
  find: T('Find the nearest workshop', 'Cari bengkel terdekat', '查找最近门店'),
  chips: [T('Tires', 'Ban', '轮胎'), T('Wheel alignment', 'Spooring', '四轮定位'), T('Oil change', 'Ganti oli', '换油'), T('Batteries', 'Aki', '蓄电池'), T('AC service', 'Servis AC', '空调'), T('Car wash', 'Cuci mobil', '洗车')],
  stats: [['5', T('Workshops in Makassar', 'Bengkel di Makassar', '望加锡门店')], ['70+', T('Technicians', 'Teknisi', '技师')], ['100+', T('Professionals on the team', 'Tenaga profesional di tim', '专业人员')], ['MURI', T('Record: largest workshop company by floor area', 'Rekor perusahaan bengkel terluas', '纪录：占地面积最大的汽修企业')]],
  marquee: [T('Tire fitting', 'Pasang ban', '轮胎安装'), T('3D wheel alignment for trucks', 'Spooring 3D truk', '卡车 3D 四轮定位'), T('Balancing', 'Balancing', '动平衡'), T('Nitrogen', 'Nitrogen', '充氮'), T('Oil change', 'Ganti oli', '换油'), T('Battery delivery', 'Antar aki', '蓄电池送货'), T('AC service', 'Servis AC', '空调维修'), T('Engine scanning', 'Scanning mesin', '发动机检测'), T('Tune-up', 'Tune-up', '发动机调校'), T('Brakes and clutch', 'Rem dan kopling', '制动与离合'), T('Car wash', 'Cuci mobil', '洗车'), T('Window film', 'Kaca film', '车窗贴膜')],
  whyIdx: T('Why Mahaputra', 'Kenapa Mahaputra', '为何选择 Mahaputra'),
  whyH: T('Why drivers and fleets come back', 'Kenapa pelanggan dan pemilik armada terus kembali', '车主和车队为何一再光顾'),
  why: [
    ['wrench', T('Everything in one visit', 'Semua dalam satu kunjungan', '一次到店全搞定'), T('Tires, oil, batteries, AC, repair and a wash in one place, so you don\'t have to drive between shops.', 'Ban, oli, aki, AC, perbaikan dan cuci di satu tempat, jadi tidak perlu pindah-pindah bengkel.', '轮胎、机油、蓄电池、空调、维修和洗车都在一处完成，不用来回跑几家店。')],
    ['box', T('Stock from the distributor', 'Stok langsung dari distributor', '经销商直供库存'), T('Tires, oil and batteries come from the CPH warehouse: Dunlop, Hankook, Michelin, Mobil, GS Astra and more.', 'Ban, oli dan aki dipasok dari gudang CPH: Dunlop, Hankook, Michelin, Mobil, GS Astra dan lainnya.', '轮胎、机油和蓄电池来自 CPH 仓库：邓禄普、韩泰、米其林、美孚、GS Astra 等。')],
    ['truck', T('Trucks too', 'Truk juga bisa', '卡车也能修'), T('Truck tire fitting and 3D wheel alignment for trucks, from the team that supplies Sulawesi fleets.', 'Pasang ban truk dan spooring 3D untuk truk, dari tim yang memasok armada di Sulawesi.', '卡车轮胎安装及卡车3D定位，由服务苏拉威西车队的团队完成。')],
    ['users', T('A large, trained team', 'Tim besar dan terlatih', '规模大、训练有素的团队'), T('More than 100 people, including 70 technicians, across five workshops.', 'Lebih dari 100 tenaga profesional, termasuk 70 teknisi, di lima bengkel.', '五家门店共100多名专业人员，其中技师70名。')],
    ['clipboard', T('Over 50 years of workshop work', 'Lebih dari 50 tahun pengalaman', '50余年维修经验'), T('Serving Makassar since 1972. The workshop grew into CPH, a distributor across Sulawesi.', 'Melayani Makassar sejak 1972. Bengkel ini tumbuh menjadi CPH, distributor di seluruh Sulawesi.', '自1972年起服务望加锡，并由此发展为覆盖苏拉威西的经销商 CPH。')],
    ['shield', T('Comfortable while you wait', 'Nyaman selama menunggu', '等候舒适'), T('Customer waiting room and prayer room (musholla) on site.', 'Tersedia ruang tunggu pelanggan dan musholla.', '设有客户休息室和祈祷室（musholla）。')],
  ],
  msIdx: T('Track record', 'Rekam jejak', '发展足迹'),
  msH: T('Milestones of Bengkel Mahaputra', 'Tonggak perjalanan Bengkel Mahaputra', 'Mahaputra 修理厂大事记'),
  msLead: T('Dates as listed in the CPH company profile.', 'Tahun sesuai profil perusahaan CPH.', '年份以 CPH 公司简介为准。'),
  ms: [
    ['1972', T('Opens in Makassar as a car workshop. CPH grows out of it.', 'Berdiri di Makassar sebagai bengkel mobil, cikal bakal CPH.', '在望加锡开业，最初是一家汽车修理厂，CPH 由此起步。')],
    ['2011', T('MURI record for the largest workshop company by floor area. The fifth workshop opens in Makassar.', 'Mencatat rekor MURI sebagai perusahaan bengkel terluas. Bengkel kelima dibuka di Makassar.', '获 MURI 认证为占地面积最大的汽修企业；望加锡第五家门店开业。')],
    ['2012', T('3D wheel alignment for trucks, the only one in Makassar at the time.', 'Spooring 3D untuk truk, satu-satunya di Makassar saat itu.', '引进卡车3D四轮定位，为当时望加锡唯一一台。')],
    ['2017', T('Appointed Ford RMA Service Partner (FRSP).', 'Ditunjuk sebagai Ford RMA Service Partner (FRSP).', '成为 Ford RMA 服务合作伙伴（FRSP）。')],
    ['2018', T('Becomes a Hyundai Authorized Workshop (AWS).', 'Menjadi bengkel resmi Hyundai (Authorized Workshop/AWS).', '成为现代（Hyundai）授权维修站（AWS）。')],
  ],
  galH: T('Inside the workshops', 'Suasana bengkel', '门店实景'),
  gal: [['workshop/pitgo-frontage', T('Mahaputra Alauddin, Pit & Go', 'Mahaputra Alauddin, Pit & Go', 'Mahaputra Alauddin（Pit & Go）')], ['workshop/hertasning-entrance', T('Mahaputra Hertasning: service, oil and car wash', 'Mahaputra Hertasning: servis, oli dan cuci mobil', 'Mahaputra Hertasning：保养、换油、洗车')], ['workshop/service-yard', T('Service bays and forecourt', 'Area servis dan halaman depan', '维修工位与门前场地')], ['workshop/dunlop-showroom', T('Tire showroom', 'Showroom ban', '轮胎展厅')]],
  prodIdx: T('What we fit', 'Yang kami pasang', '可安装产品'),
  prodH: T('Products we fit and sell', 'Produk yang kami pasang dan jual', '我们安装和销售的产品'),
  prodLead: T('A few of the tires, oils and batteries in stock. Ask the workshop for your size.', 'Sebagian ban, oli dan aki yang tersedia. Tanyakan ukuran Anda ke bengkel.', '部分在售轮胎、机油和蓄电池。请向门店咨询您需要的规格。'),
  prodAll: T('See the full catalog', 'Lihat katalog lengkap', '查看完整目录'),
  planIdx: T('Plan your service', 'Rencanakan servis', '规划保养'),
  planH: T('Get a time and an estimate in one message', 'Jadwal dan estimasi biaya dalam satu pesan', '一条消息，同时获取预约时间和费用估算'),
  planLead: T('Choose your vehicle, the work you need and a workshop. We prepare a WhatsApp message to that workshop. Replacing tires? Send a photo of the size on the sidewall and we check stock and price.', 'Pilih kendaraan, pekerjaan yang dibutuhkan dan bengkel. Kami siapkan pesan WhatsApp untuk bengkel itu. Mau ganti ban? Kirim foto ukuran yang tertulis di dinding ban, nanti kami cek stok dan harganya.', '选择车辆、所需服务和门店，我们会生成发给该门店的 WhatsApp 消息。需要换胎？发送胎侧规格照片，我们为您查库存和价格。'),
  perks: [T('Reply with an available time', 'Dibalas dengan jadwal yang tersedia', '回复可预约时间'), T('Estimate before work starts', 'Estimasi sebelum pekerjaan dimulai', '施工前先报价'), T('Tire size check from a photo', 'Cek ukuran ban dari foto', '凭照片核对轮胎规格')],
  fVeh: T('Vehicle', 'Kendaraan', '车辆'),
  veh: [T('Car / MPV', 'Mobil / MPV', '轿车 / MPV'), T('SUV / 4x4', 'SUV / 4x4', 'SUV / 四驱'), T('Pickup / van', 'Pick-up / van', '皮卡 / 厢式车'), T('Truck / bus', 'Truk / bus', '卡车 / 客车')],
  fModel: T('Make and model (optional)', 'Merek dan tipe (opsional)', '品牌和车型（可选）'),
  fSvc: T('What do you need?', 'Butuh servis apa?', '需要什么服务？'),
  svcOpt: [T('Tires', 'Ban', '轮胎'), T('Wheel alignment and balancing', 'Spooring dan balancing', '定位和动平衡'), T('Oil change', 'Ganti oli', '换油'), T('Battery', 'Aki', '蓄电池'), T('AC service', 'Servis AC', '空调'), T('General service / repair', 'Servis umum / perbaikan', '保养 / 维修'), T('Car wash', 'Cuci mobil', '洗车')],
  fWs: T('Workshop', 'Bengkel', '门店'),
  fDate: T('Preferred day', 'Hari yang diinginkan', '希望日期'),
  fName: T('Your name', 'Nama Anda', '您的姓名'),
  fErr: T('Choose at least one service.', 'Pilih minimal satu layanan.', '请至少选择一项服务。'),
  fBtn: T('Open WhatsApp to the workshop', 'Buka WhatsApp ke bengkel', '打开 WhatsApp 联系门店'),
  fNote: T('Nothing is sent until you press send in WhatsApp.', 'Pesan baru terkirim setelah Anda menekan kirim di WhatsApp.', '在 WhatsApp 中点击发送之前，消息不会发出。'),
  mHello: T('Hello Bengkel Mahaputra', 'Halo Bengkel Mahaputra', '您好，Mahaputra 汽修厂'),
  mWant: T('I would like to book a service.', 'Saya ingin booking servis.', '我想预约服务。'),
  mTyre: T('(I will send a photo of the tire size.)', '(Saya akan kirim foto ukuran ban.)', '（我会发送轮胎规格照片。）'),
  locIdx: T('Locations', 'Lokasi', '门店'),
  locH: T('Five workshops across Makassar', 'Lima bengkel di Makassar', '望加锡五家门店'),
  locLead: T('Each workshop answers its own WhatsApp. Pick the nearest one.', 'Setiap bengkel punya nomor WhatsApp sendiri. Pilih yang paling dekat.', '每家门店有独立的 WhatsApp，请选择离您最近的门店。'),
  waBranch: T('WhatsApp this workshop', 'WhatsApp bengkel ini', 'WhatsApp 联系该门店'),
  call: T('Call', 'Telepon', '致电'),
  dir: T('Directions', 'Petunjuk arah', '路线'),
  faqH: T('Questions', 'Pertanyaan', '常见问题'),
  faq: [
    [T('What are the opening hours?', 'Jam berapa bengkel buka?', '营业时间是几点？'), T('All workshops open at 08.00 and close at 17.00. Bandara and Hertasning also open on Sunday; Bandang and Pettarani are closed on Sunday. For Alauddin on Sunday, ask on WhatsApp.', 'Semua bengkel buka pukul 08.00 dan tutup 17.00. Bandara dan Hertasning juga buka hari Minggu; Bandang dan Pettarani tutup hari Minggu. Untuk Alauddin di hari Minggu, tanyakan via WhatsApp.', '所有门店 08:00 开门、17:00 关门。Bandara 和 Hertasning 周日营业；Bandang 和 Pettarani 周日休息。Alauddin 周日营业情况请通过 WhatsApp 咨询。')],
    [T('Do you service trucks?', 'Apakah bisa servis truk?', '可以维修卡车吗？'), T('Yes. Truck tire fitting and 3D wheel alignment for trucks are available. Ask on WhatsApp which workshop suits your vehicle.', 'Bisa. Tersedia pasang ban truk dan spooring 3D untuk truk. Tanyakan via WhatsApp bengkel mana yang sesuai untuk kendaraan Anda.', '可以。提供卡车轮胎安装和卡车3D定位。请通过 WhatsApp 咨询适合您车辆的门店。')],
    [T('Do I need to book?', 'Perlu booking dulu?', '需要预约吗？'), T('Booking on WhatsApp lets the workshop prepare a time and check stock for your size before you arrive.', 'Booking lewat WhatsApp membantu bengkel menyiapkan jadwal dan mengecek stok ukuran Anda sebelum datang.', '通过 WhatsApp 预约，门店可提前安排时间并核对您所需规格的库存。')],
    [T('Can I buy online?', 'Bisa beli online?', '可以网上购买吗？'), T('Bengkel Mahaputra also sells on Tokopedia.', 'Bengkel Mahaputra juga berjualan di Tokopedia.', 'Mahaputra 汽修厂也在 Tokopedia 开店。')],
  ],
  tokped: T('Open the Tokopedia store', 'Buka toko Tokopedia', '打开 Tokopedia 店铺'),
  ctaH: T('Book your next service', 'Jadwalkan servis berikutnya', '预约下一次保养'),
  ctaLead: T('Message the workshop team. We reply with a time.', 'Kirim pesan ke tim bengkel. Kami balas dengan jadwal.', '给门店团队发消息，我们会回复预约时间。'),
  note: T('Branch numbers and hours are from the CPH website; services and team size from the CPH company profile. Please confirm on WhatsApp before you visit.', 'Nomor dan jam buka cabang dari situs CPH; layanan dan jumlah tim dari profil perusahaan CPH. Mohon konfirmasi lewat WhatsApp sebelum datang.', '门店电话和营业时间来自 CPH 网站，服务项目和团队规模来自 CPH 公司简介。到店前请通过 WhatsApp 确认。'),
};
const FEATURED = ['tires/grandtrek-at5', 'tires/dynapro-mt2-rt05', 'tires/vantra-lt-ra18', 'tires/sp-lt-5', 'lubricants/mobil-delvac-modern-15w-40-super-defense', 'batteries/gs-astra-maintenance-free', 'batteries/incoe-premium', 'tires/ah35'];
const SVC_ICONS = ['gauge', 'drop', 'wrench', 'shield'];

function workshop() {
  const path = 'about/workshop/';
  const msg = (lines) => [L(WS.mHello), ...lines, '', pageLine(path)];
  const waMain = wa.to(WS_WA, msg([L(WS.mWant)]));
  const feat = FEATURED.map((id) => products.find((p) => p.id === id && p.publish === 'live')).filter(Boolean);
  const body = h`<header class="ph ws-hero grain">
  <div class="ph-bg" data-parallax>${C.img('workshop/pitgo-frontage', '', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap">
    ${C.crumbs(crumb(s('nav.workshop'), path))}
    <div class="ws-brand rv"><img src="${ctx.asset('img/workshop/mahaputra-logo.webp')}" alt="" width="72" height="60"><span><strong>Bengkel Mahaputra</strong><small>${L(WS.eyebrow)}</small></span></div>
    <h1>${L(WS.h1a)} <em>${L(WS.h1b)}</em></h1>
    <p class="lede">${L(WS.lead)}</p>
    <ul class="ws-chips" aria-label="${s('biz.svcH')}">${WS.chips.map((c, i) => h`<li style="--i:${i}">${L(c)}</li>`)}</ul>
    <p class="actions">${C.waBtn(L(WS.book), waMain, 'red')}<a class="btn btn-line ws-line" href="#lokasi">${C.icon('pin')}<span>${L(WS.find)}</span></a></p>
  </div>
</header>
${subnav(path)}
<section class="sec dark ws-stats"><div class="wrap">
  <div class="hero-strip" style="margin:0">${WS.stats.map(([n, l]) => h`<div><b>${n}</b><span>${L(l)}</span></div>`)}</div>
</div></section>
<div class="ws-band" aria-hidden="true"><div class="marquee"><div class="marquee-row">${[...WS.marquee, ...WS.marquee].map((m) => h`<span>${L(m)}</span>`)}</div></div></div>
<section class="sec"><div class="wrap">
  ${C.sectionHead(L(WS.whyH), null, null, '01 · ' + L(WS.whyIdx))}
  <ul class="ws-why">${WS.why.map(([ic, t1, t2], i) => h`<li class="rv rv-d${(i % 3) + 1}"><span class="ws-ic">${C.icon(ic)}</span><h3>${L(t1)}</h3><p>${L(t2)}</p></li>`)}</ul>
</div></section>
<section class="sec dark grain" aria-labelledby="ws-ms-h"><div class="wrap">
  ${C.sectionHead(L(WS.msH), L(WS.msLead), null, L(WS.msIdx), 'ws-ms-h')}
  <ol class="ws-ms">${WS.ms.map(([y, tx], i) => h`<li class="rv rv-d${(i % 3) + 1}"><b>${y}</b><p>${L(tx)}</p></li>`)}</ol>
</div></section>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(L(WS.galH), null, null, '02')}
  <div class="ws-gal">${WS.gal.map(([src, cap], i) => h`<figure class="rv-img rv-d${i + 1}">${C.img(src, L(cap))}<figcaption>${L(cap)}</figcaption></figure>`)}</div>
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('biz.svcH'), s('biz.svcLead'), null, '03')}
  <div class="awards biz-svc">${SITE.biz.svc.map((g, i) => h`<div class="rv rv-d${i + 1}"><span class="ws-ic">${C.icon(SVC_ICONS[i])}</span><h3>${L(g.h)}</h3><ul>${g.items.map((x) => h`<li>${C.icon('check')}${L(x)}</li>`)}</ul></div>`)}</div>
</div></section>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(L(WS.prodH), L(WS.prodLead), { href: u('products/'), label: L(WS.prodAll) }, '04 · ' + L(WS.prodIdx))}
  <div class="pgrid ws-prod">${feat.map((p) => C.productCard(p))}</div>
</div></section>
<section class="sec dark grain" id="booking"><div class="wrap ws-plan">
  <div>
    <p class="idx rv">05 · ${L(WS.planIdx)}</p>
    <h2 class="h-l rv" style="margin:20px 0 24px">${L(WS.planH)}</h2>
    <p class="lede rv">${L(WS.planLead)}</p>
    <ul class="ws-perks">${WS.perks.map((x) => h`<li class="rv">${C.icon('check')}${L(x)}</li>`)}</ul>
  </div>
  <form class="ws-form rv" data-ws-plan novalidate
    data-hello="${L(WS.mHello)}" data-want="${L(WS.mWant)}" data-tyre="${L(WS.mTyre)}" data-page="${pageLine(path)}"
    data-l-veh="${L(WS.fVeh)}" data-l-model="${L(WS.fModel).replace(/ \(.*\)/, '')}" data-l-svc="${L(WS.fSvc)}" data-l-date="${L(WS.fDate)}" data-l-name="${L(WS.fName)}">
    <fieldset class="ws-seg"><legend>${L(WS.fVeh)}</legend>${WS.veh.map((v, i) => h`<label><input type="radio" name="veh" value="${L(v)}"${i === 0 ? ' checked' : ''}><span>${L(v)}</span></label>`)}</fieldset>
    <div class="f"><label for="ws-model">${L(WS.fModel)}</label><input id="ws-model" name="model" type="text" autocomplete="off" placeholder="Toyota Avanza 2019"></div>
    <fieldset class="ws-svc" aria-describedby="ws-err"><legend>${L(WS.fSvc)}</legend>${WS.svcOpt.map((v, i) => h`<label><input type="checkbox" name="svc" value="${L(v)}"${i === 0 ? raw(' data-tyre') : ''}><span>${L(v)}</span></label>`)}<p id="ws-err" class="ws-err" hidden>${L(WS.fErr)}</p></fieldset>
    <div class="ws-row">
      <div class="f"><label for="ws-branch">${L(WS.fWs)}</label><select id="ws-branch" name="branch">${WORKSHOPS.map((w) => h`<option value="${w.wa}">${w.name}</option>`)}</select></div>
      <div class="f"><label for="ws-date">${L(WS.fDate)}</label><input id="ws-date" name="date" type="date"></div>
    </div>
    <div class="f"><label for="ws-name">${L(WS.fName)}</label><input id="ws-name" name="name" type="text" autocomplete="name"></div>
    <button class="btn btn-red" type="submit">${C.icon('chat')}<span>${L(WS.fBtn)}</span></button>
    <p class="small muted" style="margin:12px 0 0">${L(WS.fNote)}</p>
  </form>
</div></section>
<section class="sec" id="lokasi"><div class="wrap">
  ${C.sectionHead(L(WS.locH), L(WS.locLead), null, '06 · ' + L(WS.locIdx))}
  <div class="ws-locs">${WORKSHOPS.map((w, i) => h`<article class="ws-loc rv rv-d${(i % 3) + 1}${w.photo ? ' has-photo' : ''}">
    ${w.photo ? h`<figure>${C.img(w.photo, w.name, { sizes: '(max-width: 960px) 100vw, 33vw' })}</figure>` : h`<div class="ws-loc-ph" aria-hidden="true"><img src="${ctx.asset('img/workshop/mahaputra-logo.webp')}" alt="" width="56" height="47" loading="lazy"><span>${w.name.replace('Mahaputra ', '')}</span></div>`}
    <div class="ws-loc-b">
      <p class="role">${L(w.tag)}</p>
      <h3>${w.name}</h3>
      <address>${w.address}</address>
      <p class="ws-hours">${C.icon('info')}${L(w.hours)}</p>
      <p class="ws-loc-a">${C.waBtn(L(WS.waBranch), wa.to(w.wa, msg([L(WS.mWant), `- ${L(WS.fWs)}: ${w.name}`])), 'wa')}
        <a class="btn btn-line" href="tel:${w.tel.replace(/\s/g, '')}"><span>${L(WS.call)} ${w.tel}</span></a>
        <a class="link" href="${maps(w)}" target="_blank" rel="noopener">${L(WS.dir)}${C.icon('arrow')}</a></p>
    </div>
  </article>`)}</div>
</div></section>
<section class="sec light2"><div class="wrap two">
  <div><p class="idx rv">07</p><h2 class="h-l rv" style="margin-top:20px">${L(WS.faqH)}</h2></div>
  <div class="ws-faq">${WS.faq.map(([q, a], i) => h`<details class="rv"${i === 0 ? raw(' open') : ''}><summary>${L(q)}${C.icon('plus')}</summary><p>${L(a)}${i === 3 ? h` <a class="link" href="https://www.tokopedia.com/bengkelmahaputra" target="_blank" rel="noopener">${L(WS.tokped)}${C.icon('ext')}</a>` : ''}</p></details>`)}</div>
</div></section>
<section class="cta ws-cta"><div class="wrap"><div class="cta-card rv">
  <div class="cta-copy"><p class="idx">Bengkel Mahaputra</p><h2>${L(WS.ctaH)}</h2><p>${L(WS.ctaLead)}</p>
    <p class="actions" style="margin-top:24px">${C.waBtn(L(WS.book), waMain, 'wa')}<a class="btn btn-line ws-line" href="#booking"><span>${L(WS.planIdx)}</span></a></p></div>
  <p class="small" style="opacity:.7;align-self:end">${L(WS.note)}</p>
</div></div></section>`;
  return { path, html: page({ title: s('biz.wsTitle'), description: L(WS.lead), path, section: 'partners', body, noCta: true, waFab: waMain, scripts: ['workshop.js'] }) };
}

// Brand guides for shops: one card per live line in data/retail/lines.json (about/retail/<line>/).
const GUIDE = {
  h: T('Product knowledge for shops', 'Pengetahuan produk untuk toko', '门店产品知识'),
  lead: T('Brand by brand: what each product is for, how to read it, and which size or type fits which vehicle. More brands are added one at a time.', 'Per merek: kegunaan setiap produk, cara membacanya, dan ukuran atau tipe yang cocok untuk setiap kendaraan. Merek lain ditambahkan satu per satu.', '按品牌介绍：每款产品的用途、如何读懂规格，以及哪种规格或型号适合哪种车辆。其他品牌将陆续加入。'),
  open: T('Open the guide', 'Buka panduan', '打开指南'),
  tires: [T('Range', 'Rangkaian', '产品系列'), T('Reading a tyre', 'Cara membaca ban', '读懂轮胎'), T('Technology', 'Teknologi', '技术'), T('Fitment by car', 'Ukuran ban per mobil', '按车型查规格')],
};
GUIDE.lubricants = [T('Range', 'Rangkaian', '产品系列'), T('Know your oil', 'Kenali oli', '认识机油')];
const GUIDE_LINKS = { tires: ['', 'reading-a-tyre/', 'technology/', 'fitment/'], lubricants: ['', 'know-your-oil/'] };
const FIND = {
  h: T('Find oil and tyres by car', 'Cari oli dan ban per mobil', '按车型查找机油和轮胎'),
  lead: T('Type your customer’s car. You see Mobil’s recommended oil and the Dunlop or Falken tyres in its factory size, then send the order on WhatsApp.', 'Ketik mobil pelanggan Anda. Anda langsung melihat oli rekomendasi Mobil dan ban Dunlop atau Falken untuk ukuran bawaannya, lalu kirim pesanan lewat WhatsApp.', '输入顾客的车型，即可看到美孚推荐的机油和符合原厂规格的 Dunlop 或 Falken 轮胎，然后通过 WhatsApp 下单。'),
};
function findBlock() {
  const R = require('./retail');
  if (!R.hasFinder()) return '';
  return h`<section class="sec fd-sec" aria-labelledby="rt-find"><div class="wrap">
  <div class="sh sh-split"><div><h2 class="rv" id="rt-find">${L(FIND.h)}</h2></div><div><p class="lede rv rv-d1">${L(FIND.lead)}</p></div></div>
  ${require('./retail/finder').block('about/retail/', { id: 'cari' })}
</div></section>`;
}
function guides() {
  const list = retailLines();
  if (!list.length) return '';
  return h`<section class="sec sec-tight" aria-labelledby="rt-guides"><div class="wrap">
  <div class="sh sh-split"><div><p class="idx rv">01</p><h2 class="rv" id="rt-guides">${L(GUIDE.h)}</h2></div><div><p class="lede rv rv-d1">${L(GUIDE.lead)}</p></div></div>
  <ul class="rt-lines">${list.map((l) => h`<li class="rt-line rv">
    <a class="rt-line-main" href="${u(`about/retail/${l.slug}/`)}">
      ${l.photo ? h`<span class="rt-line-img">${C.img(l.photo, '')}${l.showcase ? h`<span class="rt-line-show">${l.showcase.map((x) => C.img(x, ''))}</span>` : ''}</span>` : ''}
      <span class="rt-line-txt"><small>${L(l.category)}</small><strong class="tc">${L(l.name)}</strong><span>${L(l.summary)}</span><span class="link">${L(GUIDE.open)}${C.icon('arrow')}</span></span>
    </a>
    ${GUIDE_LINKS[l.kind] ? h`<ul class="chips">${GUIDE_LINKS[l.kind].slice(1).map((p, i) => h`<li><a href="${u(`about/retail/${l.slug}/${p}`)}">${L(GUIDE[l.kind][i + 1])}</a></li>`)}</ul>` : ''}
  </li>`)}</ul>
</div></section>`;
}

function retail() {
  const path = 'about/retail/';
  const waLink = wa.link([t('msg.hello'), s('biz.waRt'), '', `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, `- ${s('biz.items')}: `, '', pageLine(path)]);
  const catHref = ['products/tires/', 'products/tires/', 'products/lubricants/', 'products/batteries/'];
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.retail'), path), h1: s('biz.rtH1'), lead: s('biz.rtLead'), photo: 'makassar-tire-stacks', actions: C.waBtn(s('biz.rtBtn'), waLink, 'red') })}
${subnav(path)}
${findBlock()}
${guides()}
<section class="sec"><div class="wrap two">
  <div>
    <p class="idx rv">02</p>
    <h2 class="h-l rv" style="margin:20px 0 32px;max-width:14ch">${s('biz.whatH')}</h2>
    <ol class="ch-list">${s('biz.what').map((x, i) => h`<li class="rv"><a href="${u(catHref[i])}">${L(x)}</a></li>`)}</ol>
    <p class="rv" style="margin-top:24px"><a class="link" href="${u('products/')}">${s('biz.seeCat')}${C.icon('arrow')}</a></p>
  </div>
  <div class="story-media" style="grid-template-columns:1fr 1fr">
    <figure class="rv-img" style="grid-column:span 2">${C.img('makassar-tire-aisle', L({ en: 'Tire stock in the CPH Makassar warehouse', id: 'Stok ban di gudang CPH Makassar', zh: 'CPH 望加锡仓库的轮胎库存' }))}</figure>
    <figure class="rv-img rv-d1">${C.img('palu-carton-stock', L({ en: 'Lubricant cartons in the CPH Palu warehouse', id: 'Karton pelumas di gudang CPH Palu', zh: 'CPH 帕卢仓库的润滑油纸箱' }))}</figure>
    <figure class="rv-img rv-d2">${C.img('kendari-drum-stock', L({ en: 'Lubricant drums in the CPH Kendari warehouse', id: 'Drum pelumas di gudang CPH Kendari', zh: 'CPH 肯达里仓库的润滑油桶' }))}</figure>
  </div>
</div></section>
<section class="sec dark grain" id="join"><div class="wrap two">
  <div><p class="idx rv">03</p><h2 class="h-l rv" style="margin-top:20px">${s('biz.howH')}</h2></div>
  <div>
    <ol class="steps">${s('biz.how').map((x) => h`<li class="rv">${L(x)}</li>`)}</ol>
    <p class="actions rv" style="margin-top:32px">${C.waBtn(s('biz.rtBtn'), waLink, 'red')}<a class="btn btn-line" href="${u('about/network/')}"><span>${s('nav.network')}</span></a></p>
    <p class="small muted rv" style="margin-top:16px">${s('biz.rtCtaLead')}</p>
  </div>
</div></section>`;
  return { path, html: page({ title: s('biz.rtTitle'), description: s('biz.rtLead'), path, section: 'partners', body, ctaMsg: waLink, scripts: ['retail.js'] }) };
}

module.exports = () => [workshop(), retail()];
