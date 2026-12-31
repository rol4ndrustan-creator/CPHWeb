// What the Dunlop and Falken leaflets show in pictures, as data for the pattern pages:
//   radar  the "Perbandingan performa" chart: index per property against the named predecessor (= 100).
//   ffb    feature → what it does → what the customer gets ("Fitur / Fungsi / Manfaat").
//   uses   the vehicle icons in the leaflet's header band.
//   scale  where a Grandtrek pattern sits on Dunlop's ST – AT – MT scale.
// Every value was read off the leaflet named in `sheet` (images in src/assets/img/retail/dunlop-falken/sheet/).
// Nothing is added that the leaflet does not show. Text: English, Indonesian (from the leaflet wording), Chinese.

const T = (en, id, zh) => ({ en, id, zh });

const AXES = {
  quiet: T('Quietness', 'Kesenyapan', '静音'),
  comfort: T('Comfort', 'Kenyamanan', '舒适'),
  wear: T('Wear life', 'Umur pakai', '耐磨寿命'),
  wetBrake: T('Wet braking', 'Pengereman jalan basah', '湿地制动'),
  dryBrake: T('Dry braking', 'Pengereman jalan kering', '干地制动'),
  dryPerf: T('Dry road performance', 'Performa jalan kering', '干地性能'),
  rolling: T('Rolling resistance', 'Hambatan gulir', '滚动阻力'),
  wetGrip: T('Wet grip', 'Grip jalan basah', '湿地抓地力'),
  dryGrip: T('Dry grip', 'Grip jalan kering', '干地抓地力'),
  handling: T('Handling', 'Handling', '操控'),
  hydro: T('Hydroplaning', 'Hydroplaning', '抗滑水'),
  dryHandling: T('Dry handling', 'Pengendalian jalan kering', '干地操控'),
  wetHandling: T('Wet handling', 'Pengendalian jalan basah', '湿地操控'),
  stability: T('Handling stability', 'Kestabilan pengendalian', '操控稳定性'),
};

const USES = {
  onroad: T('On road', 'Jalan raya', '公路'), sedan: T('Sedan', 'Sedan', '轿车'), city: T('City car', 'City car', '城市车'), mpv: T('MPV', 'MPV', 'MPV'),
  sport: T('Sports car', 'Mobil sport', '跑车'), suv: T('SUV', 'SUV', 'SUV'), ev: T('EV', 'Mobil listrik', '电动车'), van: T('Van', 'Van', '厢式车'),
  pickup: T('Pick-up', 'Pick-up', '皮卡'), box: T('Box truck', 'Truk boks', '厢式货车'), truck: T('Truck', 'Truk', '卡车'), bus: T('Bus', 'Bus', '客车'),
  passenger: T('Passenger car', 'Mobil penumpang', '乘用车'), offroad: T('Off road', 'Off road', '越野'),
};

const F = (feature, does, gives) => ({ feature, does, gives });

module.exports = {
  AXES, USES,
  patterns: {
    'sp-sport-lm705': {
      sheet: 'lm705-1', keepClaims: [0, 1], uses: ['onroad', 'sedan', 'city', 'mpv'],
      radar: { vs: 'SP Sport LM704', axes: { quiet: 115, comfort: 115, wear: 110, rolling: 110, wetBrake: 105, dryPerf: 105 }, test: T('185/55 R16, 35 psi, 80 km/h, 1,500 cc front-wheel drive, 25,000 km on asphalt and concrete.', '185/55 R16, 35 psi, 80 km/jam, 1.500 cc penggerak roda depan, 25.000 km di aspal dan beton.', '185/55 R16，35 psi，80 公里/小时，1500 cc 前驱，沥青与水泥路面 25,000 公里。') },
      ffb: [
        F(T('New tread pattern with more blocks', 'Pola telapak baru dengan jumlah blok lebih banyak', '花纹块更多的新花纹'), T('Spreads road shocks over many small blocks', 'Menyebarkan serapan kejutan ke banyak blok kecil', '把路面冲击分散到许多小花纹块'), T('Less vibration from the road surface', 'Getaran dari permukaan jalan teredam', '路面振动更小')),
        F(T('Rounder tread profile', 'Profil telapak membulat', '更圆润的胎面轮廓'), T('The tread meets the road gradually, from centre to edge', 'Telapak menyentuh jalan bertahap dari pusat ke tepi', '胎面从中心到边缘逐步接地'), T('Pattern noise 15% lower than LM704', 'Suara pola 15% lebih rendah dari LM704', '花纹噪音比 LM704 低 15%')),
        F(T('Flexible sidewall (Shinobi Technology)', 'Dinding samping lentur (Shinobi Technology)', '柔性胎侧（Shinobi 技术）'), T('The whole sidewall bends like a softer spring', 'Seluruh dinding samping melentur seperti pegas yang lebih lembut', '整个胎侧像更软的弹簧一样弯曲'), T('16% less vibration over bumps', 'Getaran saat melewati gundukan 16% lebih kecil', '过颠簸时振动减少 16%')),
      ],
    },
    'blue-response-tg': {
      sheet: 'blue-1', uses: ['ev', 'city', 'sedan', 'mpv', 'suv'],
      radar: { vs: 'SP Sport LM705', axes: { stability: 115, wear: 130, comfort: 100, quiet: 100, rolling: 100, wetBrake: 115 }, test: T('215/55 R17 98W XL, 240 kPa, Toyota Camry, asphalt, Okayama test circuit (Japan).', '215/55 R17 98W XL, 240 kPa, Toyota Camry, aspal, Sirkuit tes Okayama (Jepang).', '215/55 R17 98W XL，240 kPa，丰田凯美瑞，沥青路面，冈山测试场（日本）。') },
      ffb: [
        F(T('New profile, stiffer sideways', 'Profil baru, lebih kaku ke samping', '侧向更刚性的新轮廓'), T('The tyre answers the steering faster', 'Ban merespons kemudi lebih cepat', '轮胎对转向响应更快'), T('Handling stability up 15%', 'Kestabilan pengendalian naik 15%', '操控稳定性提升 15%')),
        F(T('Shallower grooves, new tread polymer', 'Alur lebih dangkal, polimer telapak baru', '更浅的沟槽与新胎面聚合物'), T('More rubber on the road and a harder-wearing compound', 'Lebih banyak karet menapak jalan, kompon lebih tahan aus', '更多橡胶接地，胶料更耐磨'), T('Wear life up 30%', 'Umur pakai naik 30%', '耐磨寿命提升 30%')),
        F(T('“Seamless” centre groove', 'Alur tengah “seamless”', '“无缝”中央沟槽'), T('Blocks meet the road in a continuous line, not one by one', 'Blok menapak jalan berkesinambungan, tidak satu per satu', '花纹块连续接地，而非逐块撞击'), T('As quiet as LM705', 'Sesenyap LM705', '与 LM705 一样安静')),
        F(T('Wider lateral grooves at the shoulder', 'Alur melintang lebih lebar di bahu', '胎肩横沟更宽'), T('Clears water from under the tyre', 'Membuang air dari bawah ban', '排出胎下积水'), T('Wet braking up 15%', 'Pengereman jalan basah naik 15%', '湿地制动提升 15%')),
      ],
    },
    'direzza-dz102': {
      sheet: 'direzza-1', uses: ['onroad', 'sport', 'sedan'],
      radar: { vs: 'Direzza DZ101', axes: { wear: 130, wetGrip: 117, dryGrip: 108, comfort: 100, hydro: 100, handling: 105, quiet: 127 } },
      ffb: [
        F(T('Full + Edge nylon band, stiffer breaker cord', 'Full + Edge nylon band, cord breaker lebih kaku', '全幅 + 边缘尼龙冠带，更硬的带束层帘线'), T('Holds the breaker still so the tread wears evenly', 'Menahan breaker agar telapak aus merata', '固定带束层，使胎面均匀磨损'), T('Wear life up 30%', 'Umur pakai naik 30%', '耐磨寿命提升 30%')),
        F(T('Optimised tread blocks', 'Blok telapak yang dioptimalkan', '优化的花纹块'), T('Changes block pitch and angle to cut pattern noise', 'Mengubah jarak dan sudut blok untuk menekan suara pola', '调整花纹块节距和角度以降低噪音'), T('1.0 dB(A) quieter: quietness index 127', '1,0 dB(A) lebih senyap: indeks kesenyapan 127', '噪音降低 1.0 dB(A)：静音指数 127')),
        F(T('New abrasion-resistant carbon and brake slots', 'Karbon abrasi baru dan brake slot', '新型耐磨炭黑与制动槽'), T('More rubber in contact with the road, more edges for braking', 'Lebih banyak karet menapak jalan, lebih banyak tepi untuk mengerem', '更多橡胶接地，更多制动边缘'), T('Braking up 8% dry and 17% wet', 'Pengereman naik 8% kering dan 17% basah', '干地制动提升 8%，湿地提升 17%')),
      ],
    },
    'sp-sport-maxx-050-plus': {
      sheet: 'maxx050-1', uses: ['onroad', 'sport', 'sedan'],
      radar: { vs: 'SP Sport Maxx TT', axes: { dryHandling: 105, dryBrake: 103, wetHandling: 108, wetBrake: 107, hydro: 104, quiet: 100, comfort: 100, wear: 100 } },
      ffb: [
        F(T('Asymmetric tread: wet inside, dry outside', 'Telapak asimetris: sisi dalam basah, sisi luar kering', '非对称花纹：内侧排水，外侧干地'), T('The inner half drains water, the outer half grips in corners', 'Sisi dalam membuang air, sisi luar mencengkeram saat menikung', '内侧排水，外侧过弯抓地'), T('Wet braking 107, aquaplaning 104', 'Pengereman basah 107, aquaplaning 104', '湿地制动 107，抗滑水 104')),
        F(T('Stiff shoulder blocks and a straight centre rib', 'Blok bahu kaku dan rib lurus di tengah', '刚性胎肩块与直线中央花纹条'), T('Keeps the contact patch steady when cornering and braking', 'Menjaga bidang kontak stabil saat menikung dan mengerem', '过弯和制动时保持接地面稳定'), T('Dry handling 105, dry braking 103', 'Pengendalian kering 105, pengereman kering 103', '干地操控 105，干地制动 103')),
        F(T('Two high-stability nylon band layers', 'Dua lapis nylon band berstabilitas tinggi', '两层高稳定性尼龙冠带'), T('Stops the tread changing shape at high speed', 'Menahan profil telapak agar tidak berubah di kecepatan tinggi', '防止高速时胎面变形'), T('Stable at high speed', 'Stabil di kecepatan tinggi', '高速稳定')),
      ],
    },
    'grandtrek-at5': {
      sheet: 'at5-1', uses: ['onroad', 'offroad', 'suv'], scale: 'at',
      radar: { vs: 'Grandtrek AT1', axes: { wear: 145, stability: 120, rolling: 105, wetGrip: 105, quiet: 110 } },
      ffb: [
        F(T('Long connected blocks', 'Blok panjang yang terhubung', '纵向连接的长花纹块'), T('Raise tread stiffness around the tyre', 'Menambah kekakuan telapak melingkar', '提高周向胎面刚性'), T('Stable in a straight line and when cornering', 'Stabil saat lurus dan menikung', '直行和过弯稳定')),
        F(T('Large blocks', 'Blok besar', '大花纹块'), T('Raise stiffness sideways and spread contact pressure', 'Menambah kekakuan melintang dan meratakan tekanan kontak', '提高横向刚性并均匀接地压力'), T('Wear life up 45%', 'Umur pakai naik 45%', '耐磨寿命提升 45%')),
        F(T('Stone ejectors', 'Ejektor batu', '排石器'), T('Push out stones caught in the grooves', 'Mendorong keluar batu yang terselip di alur', '推出卡在沟槽中的石子'), T('The tread stays undamaged', 'Telapak tetap terjaga', '胎面不易受损')),
      ],
    },
    'falken-ziex-ze310r': {
      sheet: 'falken-06', uses: ['passenger'],
      radar: { vs: 'Falken Ziex ZE914', axes: { dryHandling: 105, wetHandling: 105, comfort: 100, rolling: 100, wear: 109, quiet: 113 }, test: T('215/55 R17, 240 kPa, Toyota Camry HB, 60 km/h to 100 km/h, SRI Okayama proving ground and HQ testing lab (Japan).', '215/55 R17, 240 kPa, Toyota Camry HB, 60–100 km/jam, SRI Okayama Tire Proving Ground dan HQ Testing Labo (Jepang).', '215/55 R17，240 kPa，丰田凯美瑞 HB，60–100 公里/小时，SRI 冈山轮胎试验场与总部测试实验室（日本）。') },
      ffb: [
        F(T('Straight, wide grooves', 'Alur air yang lurus dan lebar', '笔直宽阔的排水沟'), T('Clear water efficiently', 'Membuang air dengan efisien', '高效排水'), T('Safe and confident on wet roads', 'Aman dan percaya diri di jalan basah', '湿地行驶安全安心')),
        F(T('Even block stiffness across the tread', 'Kekakuan blok merata di seluruh telapak', '整个胎面花纹块刚性均匀'), T('Keeps the contact patch steady on uneven roads', 'Menjaga kontak telapak stabil di jalan tidak rata', '在不平路面保持接地稳定'), T('A steady, stable ride', 'Kestabilan berkendara yang prima', '行驶平稳')),
        F(T('Multi-functionalized SBR with 4D Nano Design', 'SBR multi-fungsi dengan 4D Nano Design', '采用 4D Nano Design 的多功能化 SBR'), T('Spreads silica evenly and holds it to the polymer', 'Menyebarkan silika merata dan mengikatnya ke polimer', '使白炭黑均匀分散并与聚合物结合'), T('Longer life, good grip wet and dry', 'Umur pakai panjang, traksi bagus kering dan basah', '寿命更长，干湿抓地良好')),
      ],
    },
    'falken-sincera-sn832i': {
      sheet: 'falken-07', uses: ['passenger', 'city', 'mpv'],
      ffb: [
        F(T('Optimised contact pressure', 'Kontak telapak dan tekanan kontak dioptimalkan', '优化的接地压力'), T('Pressure spreads over nearly the whole tread', 'Tekanan tersebar di hampir seluruh permukaan telapak', '压力分布于几乎整个胎面'), T('Even wear when driving straight and cornering', 'Keausan merata saat jalan lurus dan menikung', '直行和过弯均匀磨损')),
        F(T('Four-rib pattern with even stiffness', 'Pola 4 rib dengan kekakuan merata', '刚性均匀的四肋花纹'), T('Keeps blocks strong even in small sizes', 'Menjaga blok tetap kuat bahkan di ukuran kecil', '即使小尺寸花纹块也保持坚固'), T('Long life on small and mid-size cars', 'Awet untuk mobil kecil dan sedang', '小型和中型车更耐用')),
        F(T('Wider jointless nylon band and steel belt', 'Jointless full nylon band dan steel belt lebih lebar', '更宽的无接头尼龙冠带与钢丝带束'), T('Holds the tyre’s round shape under tension', 'Menjaga bentuk profil melingkar saat tegang', '在张力下保持轮胎圆度'), T('Strong construction', 'Konstruksi yang kuat', '结构坚固')),
      ],
    },
    'falken-wildpeak-at3wa': {
      sheet: 'falken-08', uses: ['suv', 'offroad'],
      ffb: [
        F(T('Zig-zag centre rib and shoulder grooves', 'Rib tengah dan alur bahu zig-zag', '锯齿形中央花纹条与胎肩沟'), T('Add edges and push mud out', 'Menambah sudut gigitan dan mendorong lumpur keluar', '增加抓地边缘并排出泥浆'), T('Traction on every surface, self-cleaning in mud', 'Traksi di segala medan, membersihkan diri di lumpur', '各种路面都有牵引力，泥地自清洁')),
        F(T('Long, wide centre blocks', 'Blok telapak panjang dan lebar di tengah', '中央长而宽的花纹块'), T('Stiffen the tread and spread contact pressure', 'Meningkatkan kekakuan dan meratakan tekanan kontak', '提高刚性并均匀接地压力'), T('Better braking and traction on loose ground', 'Pengereman dan traksi lebih baik di permukaan tidak stabil', '松软路面制动与牵引更好')),
        F(T('Stepped shoulder and tough upper sidewall', 'Bahu bertingkat dan dinding samping atas kokoh', '阶梯式胎肩与坚固的上胎侧'), T('Grip at the tyre edge', 'Cengkeraman di tepi ban', '轮胎边缘抓地'), T('Protects against sharp rocks off road', 'Melindungi dari bebatuan tajam di medan off-road', '越野时防护尖石')),
      ],
    },
    'sp-van-01': {
      sheet: 'commercial-1', uses: ['onroad', 'van', 'pickup', 'box'],
      ffb: [
        F(T('Optimised centre rib groove', 'Alur rib tengah yang dioptimalkan', '优化的中央花纹条沟'), T('Keeps contact pressure even across the tread', 'Menjaga tekanan kontak konsisten di seluruh telapak', '保持整个胎面接地压力一致'), T('Stable when steering, shorter braking, better grip', 'Stabil bermanuver, jarak pengereman lebih pendek, cengkeraman lebih baik', '转向稳定，刹车距离更短，抓地更好')),
        F(T('Flat, wide tread profile', 'Profil telapak rata dan lebar', '平而宽的胎面轮廓'), T('Keeps the contact area large on any surface', 'Menjaga area kontak maksimal di berbagai permukaan', '在各种路面保持最大接地面积'), T('Strong grip, even wear', 'Cengkeraman kuat, keausan merata', '抓地强，磨损均匀')),
        F(T('Sidewall protector', 'Pelindung dinding samping', '胎侧保护条'), T('Stiffens the sidewall where it rubs', 'Menambah kekakuan dinding samping di area gesekan', '加强易摩擦处的胎侧'), T('Sidewall holds up to scuffing', 'Dinding samping tahan gesekan', '胎侧耐刮擦')),
        F(T('Rounded sidewall profile', 'Profil dinding samping membulat', '圆润的胎侧轮廓'), T('Flexes evenly under cornering and load changes', 'Melentur merata saat menikung dan beban berubah', '过弯和载荷变化时均匀弯曲'), T('Comfortable and stable', 'Nyaman dan stabil', '舒适稳定')),
      ],
    },
    'enasave-ec300-plus': {
      sheet: 'enasave-1', uses: ['onroad', 'sedan', 'city', 'mpv'],
      bars: { vs: T('previous tyre', 'ban sebelumnya', '上一代轮胎'), items: [['wear', 110, 'up'], ['rolling', 90, 'down']] },
      ffb: [
        F(T('Four-rib design', 'Desain 4 rib', '四肋设计'), T('Higher tread stiffness, even at the rear axle', 'Kekakuan telapak lebih tinggi, bahkan di poros belakang', '胎面刚性更高，后轴亦然'), T('Less wear: mileage index 110', 'Keausan berkurang: indeks jarak tempuh 110', '磨损更少：里程指数 110')),
        F(T('Multi-functional polymer', 'Polimer multi-fungsi', '多功能聚合物'), T('Binds silica to the polymer, cutting needless heat', 'Mengikat silika ke polimer, mencegah panas yang tidak perlu', '使白炭黑与聚合物结合，减少无谓发热'), T('Rolling resistance 10% lower: less fuel', 'Hambatan gulir 10% lebih rendah: lebih hemat BBM', '滚动阻力降低 10%：更省油')),
        F(T('Smaller cross-groove volume, rounded profile', 'Volume alur melintang lebih kecil, profil membulat', '更小的横沟容积，圆润轮廓'), T('Fewer cross grooves to make noise; the round profile absorbs shocks', 'Lebih sedikit alur melintang yang berisik; profil membulat menyerap kejutan', '产生噪音的横沟更少；圆润轮廓吸收冲击'), T('Quieter and more comfortable', 'Lebih senyap dan nyaman', '更安静舒适')),
      ],
    },
    'sp-touring-r1': {
      sheet: 'touring-1', uses: ['onroad', 'sedan', 'city', 'mpv'],
      ffb: [
        F(T('Four-rib tread', 'Telapak 4 rib', '四肋胎面'), T('Stiffer tread than five ribs on small sizes', 'Telapak lebih kaku dibanding 5 rib di ukuran kecil', '小尺寸上比五肋胎面更刚'), T('Lasts longer on small and mid-size cars', 'Lebih awet untuk mobil kecil dan sedang', '小型和中型车更耐用')),
        F(T('Jointless band, wider steel belt, high-tension ply', 'Jointless band, steel belt lebih lebar, ply bertegangan tinggi', '无接头冠带、更宽钢丝带束、高张力帘布'), T('The shoulder meets the road fully; the sidewall keeps its shape', 'Bahu ban menapak sempurna; dinding samping tidak mudah berubah bentuk', '胎肩充分接地；胎侧保持形状'), T('Even contact pressure, steady handling', 'Tekanan kontak merata, handling mantap', '接地压力均匀，操控稳健')),
        F(T('Wider shoulder rib and grooves', 'Rib bahu dan alur lebih lebar', '更宽的胎肩花纹条和沟槽'), T('Drain water and keep the pattern looking sharp', 'Membuang air dan menjaga tampilan pola', '排水并保持花纹外观'), T('Sporty look even at 80% wear', 'Tampilan sporty bahkan saat aus 80%', '磨损 80% 仍有运动外观')),
      ],
    },
    sp320: {
      sheet: 'truck-1', uses: ['truck', 'bus'],
      ffb: [
        F(T('Five deep, wide ribs', 'Pola 5 rib yang lebih dalam dan lebar', '五条更深更宽的花纹条'), T('More rubber to wear before replacement', 'Lebih banyak karet sebelum harus diganti', '更换前可磨耗的橡胶更多'), T('Longer tyre life', 'Usia pakai ban lebih panjang', '轮胎寿命更长')),
        F(T('Compound made with 4D Nano Design', 'Kompon dengan teknologi 4D Nano Design', '采用 4D Nano Design 的胶料'), T('Better wear performance with low rolling resistance', 'Performa keausan lebih baik dengan hambatan gulir rendah', '耐磨更好，滚动阻力低'), T('More kilometres per tyre', 'Lebih banyak kilometer per ban', '每条胎行驶里程更多')),
        F(T('Larger stone ejectors', 'Ejektor batu lebih besar', '更大的排石器'), T('Stop stones lodging in the grooves', 'Mencegah batu terselip di alur', '防止石子卡入沟槽'), T('Grooves stay clear of stones and debris', 'Alur bebas dari batu dan benda asing', '沟槽不夹石子和异物')),
      ],
    },
    sp571: {
      sheet: 'truck-1', uses: ['truck'],
      ffb: [
        F(T('Zig-zag groove blocks, deep tread', 'Blok alur zig-zag, telapak dalam', '锯齿形花纹块，深胎面'), T('Grip around and across the tyre', 'Cengkeraman melingkar dan melintang', '周向和横向抓地'), T('Safe on any axle position, long life', 'Aman di semua posisi roda, umur pakai panjang', '任何轴位都安全，寿命长')),
        F(T('Stronger bead structure', 'Struktur bead diperkuat', '加强的胎圈结构'), T('Adds durability to the tyre body', 'Menambah daya tahan ban', '增加轮胎耐久性'), T('Tougher tyre', 'Ban lebih tangguh', '轮胎更坚韧')),
        F(T('Larger stone ejectors', 'Ejektor batu lebih besar', '更大的排石器'), T('Stop stones lodging in the grooves', 'Mencegah batu terselip di alur', '防止石子卡入沟槽'), T('Grooves stay clear of stones and debris', 'Alur bebas dari batu dan benda asing', '沟槽不夹石子和异物')),
      ],
    },
    'grandtrek-at20': { scale: 'at' }, 'grandtrek-at22': { scale: 'at' }, 'grandtrek-at25': { scale: 'at' },
    'grandtrek-st30': { scale: 'st' }, 'grandtrek-st20': { scale: 'st' }, 'grandtrek-mt2': { scale: 'mt' },
  },
};
