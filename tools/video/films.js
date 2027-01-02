const CUT=["t0000.png", "t0029.png", "t0057.png", "t0086.png", "t0114.png", "t0143.png", "t0171.png", "t0200.png", "t0229.png", "t0257.png", "t0286.png", "t0314.png", "t0343.png", "t0371.png", "t0400.png", "t0429.png", "t0457.png", "t0486.png", "t0514.png", "t0543.png", "t0571.png", "t0600.png", "t0629.png", "t0657.png", "t0686.png", "t0714.png", "t0743.png", "t0771.png", "t0800.png", "t0829.png", "t0857.png", "t0886.png", "t0914.png", "t0943.png", "t0971.png", "t1000.png"];
const FILMS={
 "1-utama-cph": {
  "title": "Video Utama PT Catur Putraharmonis",
  "scenes": [
   {
    "t": "photo",
    "d": 5,
    "img": "makassar-drum-aisle",
    "h": "PT Catur|Putraharmonis",
    "p": "Distributor ban dan pelumas untuk Indonesia Timur",
    "z0": 1.25,
    "z1": 1.0
   },
   {
    "t": "photo",
    "d": 4,
    "img": "workshop/pitgo-frontage",
    "h": "Sejak 1972,|dari Makassar",
    "p": "Berawal sebagai Bengkel Mahaputra.",
    "tr": "push",
    "x0": 3,
    "z0": 1.1,
    "z1": 1.06
   },
   {
    "t": "row",
    "d": 6,
    "h": "Yang kami pasok",
    "tr": "slab",
    "items": [
     {
      "n": "Ban",
      "s": "Truk, bus, alat berat dan kendaraan ringan",
      "img": "products/tires/ms405",
      "c": 1
     },
     {
      "n": "Pelumas",
      "s": "Oli mesin, hidrolik, transmisi dan industri",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "n": "Gemuk",
      "s": "Bearing, pin, sasis dan motor listrik",
      "img": "products/grease/mobilgrease-xhp",
      "c": 1
     },
     {
      "n": "Aki",
      "s": "Truk, bus, alat berat dan mobil",
      "img": "products/batteries/gs-astra-maintenance-free",
      "c": 1
     }
    ]
   },
   {
    "t": "wall",
    "d": 4,
    "h": "Merek yang kami jual",
    "cols": 5,
    "logos": [
     "/logo/b-mobil.webp",
     "/logo/b-westlake.webp",
     "/logo/b-maxam.webp",
     "/logo/b-hankook.webp",
     "/logo/b-dunlop.webp",
     "/logo/b-michelin.webp",
     "/logo/b-gs-astra.webp",
     "/logo/b-incoe.webp",
     "/logo/b-champoil.webp",
     "/logo/b-laufenn.webp"
    ],
    "w": "76%",
    "top": 290,
    "tr": "up"
   },
   {
    "t": "map",
    "d": 7,
    "h": "Lima gudang,|empat di Sulawesi",
    "p": "Lebih dari 30.300 m² luas gudang",
    "tr": "slab"
   },
   {
    "t": "stats",
    "d": 5,
    "img": "kendari-tire-racks",
    "h": "Stok dekat dengan|lokasi kerja",
    "items": [
     [
      1972,
      "berdiri di Makassar"
     ],
     [
      50300,
      "m² luas gudang",
      "+"
     ],
     [
      70,
      "penghargaan diraih"
     ]
    ],
    "tr": "cut"
   },
   {
    "t": "photo",
    "d": 2,
    "img": "stock/ind-construction",
    "h": "Tambang",
    "p": "Alat berat dan truk angkut",
    "cr": "Derek Harper, Wikimedia Commons, CC BY-SA 2.0",
    "tr": "slab",
    "z0": 1.1,
    "z1": 1.02
   },
   {
    "t": "photo",
    "d": 2,
    "img": "stock/ind-smelters",
    "h": "Smelter",
    "p": "Kiln, tungku dan konveyor",
    "cr": "Donvikro, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "cut",
    "z0": 1.1,
    "z1": 1.02
   },
   {
    "t": "photo",
    "d": 2,
    "img": "stock/ind-ports",
    "h": "Pelabuhan",
    "p": "Alat bongkar muat",
    "cr": "King of Hearts, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "cut",
    "z0": 1.1,
    "z1": 1.02
   },
   {
    "t": "photo",
    "d": 2,
    "img": "stock/ind-plantation",
    "h": "Perkebunan",
    "p": "Traktor dan truk angkut",
    "cr": "CEphoto, Uwe Aranas, Wikimedia Commons, CC BY-SA 3.0",
    "tr": "cut",
    "z0": 1.1,
    "z1": 1.02
   },
   {
    "t": "tire",
    "d": 4,
    "h": "Ban OTR|untuk alat berat",
    "p": "Dari 17.5R25 sampai 29.5R25.",
    "tr": "push"
   },
   {
    "t": "split",
    "d": 5,
    "img": "field/tyre-tread-depth",
    "h": "Tim teknis datang|ke site Anda",
    "li": [
     "Inspeksi dan manajemen ban",
     "Analisis oli Mobil (MLA)",
     "Studi pabrik dan pelatihan"
    ],
    "dk": 1,
    "tr": "slab",
    "fs": 82
   },
   {
    "t": "wall",
    "d": 5,
    "h": "Pelanggan kami",
    "cols": 6,
    "logos": [
     "clients/imip",
     "clients/iwip",
     "clients/antam",
     "clients/indonesia-power",
     "clients/harita",
     "clients/trakindo",
     "clients/hillcon",
     "clients/kalla",
     "clients/pln-np",
     "clients/japfa",
     "clients/cngr",
     "clients/qmb",
     "clients/trac",
     "clients/assa",
     "clients/bgr",
     "clients/huabao",
     "clients/vdni",
     "clients/masmindo"
    ],
    "top": 270,
    "tr": "up"
   },
   {
    "t": "end",
    "d": 5,
    "h": "Sebutkan unit,|ukuran dan lokasi",
    "p": "Tim sales kami membalas lewat WhatsApp.",
    "note": "",
    "tr": "slab",
    "fs": 84
   }
  ]
 },
 "2-tambang": {
  "title": "Ban dan Pelumas untuk Tambang",
  "scenes": [
   {
    "t": "photo",
    "d": 4,
    "img": "stock/ind-construction",
    "h": "Ban dan pelumas|untuk tambang",
    "p": "PT Catur Putraharmonis, distributor di Sulawesi",
    "cr": "Derek Harper, Wikimedia Commons, CC BY-SA 2.0",
    "z0": 1.2
   },
   {
    "t": "machine",
    "d": 6,
    "n": "Ekskavator",
    "sub": "Contoh unit: Komatsu PC200",
    "img": "vehicles/pc200",
    "items": [
     {
      "at": "Hidrolik",
      "n": "Mobil DTE 10 Excel",
      "s": "ISO VG 32, 46 atau 68",
      "img": "products/lubricants/mobil-dte-10-excel",
      "c": 1
     },
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac Modern 15W-40",
      "s": "SAE 15W-40",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "at": "Pin bucket dan boom",
      "n": "Mobilgrease XHP Series",
      "s": "XHP 223 atau 462 Moly",
      "img": "products/grease/mobilgrease-xhp",
      "c": 1
     },
     {
      "at": "Swing dan final drive",
      "n": "Mobiltrans HD",
      "s": "SAE 30, 50 atau 60",
      "img": "products/lubricants/mobiltrans-hd",
      "c": 1
     }
    ],
    "cr": "Bijay Chaurasia, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "slab"
   },
   {
    "t": "machine",
    "d": 6,
    "side": "r",
    "n": "Wheel loader",
    "sub": "Contoh unit: Komatsu WA500",
    "img": "vehicles/wa",
    "items": [
     {
      "at": "Ban",
      "n": "Maxam MS405",
      "s": "29.5R25",
      "img": "products/tires/ms405",
      "c": 1
     },
     {
      "at": "Hidrolik",
      "n": "Mobil DTE 10 Excel",
      "s": "ISO VG 32, 46 atau 68",
      "img": "products/lubricants/mobil-dte-10-excel",
      "c": 1
     },
     {
      "at": "Transmisi",
      "n": "Mobiltrans HD",
      "s": "SAE 30 atau 50",
      "img": "products/lubricants/mobiltrans-hd",
      "c": 1
     },
     {
      "at": "Pin bucket dan lift arm",
      "n": "Mobilgrease XHP Series",
      "s": "Tahan beban kejut",
      "img": "products/grease/mobilgrease-xhp",
      "c": 1
     }
    ],
    "cr": "Syced, Wikimedia Commons, CC0",
    "tr": "push"
   },
   {
    "t": "tire",
    "d": 4,
    "h": "29.5R25",
    "fs": 170,
    "p": "Untuk wheel loader dan articulated truck. Pilihan: Maxam MS405 dan MS301.",
    "tr": "cut"
   },
   {
    "t": "tire",
    "d": 8,
    "kind": "cut",
    "h": "Di dalam|ban radial",
    "fs": 88,
    "li": [
     [
      "Tapak",
      "Mencengkeram dan melindungi"
     ],
     [
      "Sabuk baja",
      "Menahan tusukan dan menjaga bentuk tapak"
     ],
     [
      "Karkas baja",
      "Memikul beban bersama tekanan angin"
     ],
     [
      "Inner liner",
      "Menahan angin di dalam ban"
     ]
    ],
    "tr": "cut"
   },
   {
    "t": "machine",
    "d": 6,
    "n": "Tipper tambang",
    "sub": "Contoh unit: Sinotruk HOWO 6x4",
    "img": "vehicles/howo",
    "items": [
     {
      "at": "Ban",
      "n": "Westlake CB972",
      "s": "12.00R20",
      "img": "products/tires/cb972",
      "c": 0
     },
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac Modern 15W-40",
      "s": "SAE 15W-40",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "at": "Hidrolik",
      "n": "Mobil DTE 10 Excel",
      "s": "ISO VG 32, 46 atau 68",
      "img": "products/lubricants/mobil-dte-10-excel",
      "c": 1
     },
     {
      "at": "Diferensial",
      "n": "Mobilube HD 85W-140",
      "s": "API GL-5",
      "img": "products/lubricants/mobilube-hd-85w-140",
      "c": 1
     }
    ],
    "cr": "Sulthan Naufal, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "slab"
   },
   {
    "t": "machine",
    "d": 6,
    "side": "r",
    "n": "Motor grader",
    "sub": "Contoh unit: kelas Komatsu GD",
    "img": "vehicles/gd",
    "items": [
     {
      "at": "Ban",
      "n": "Maxam MS905",
      "s": "13.00-24 dan 14.00-24",
      "img": "products/tires/ms905",
      "c": 0
     },
     {
      "at": "Hidrolik",
      "n": "Mobil DTE 10 Excel",
      "s": "ISO VG 32, 46 atau 68",
      "img": "products/lubricants/mobil-dte-10-excel",
      "c": 1
     },
     {
      "at": "Transmisi",
      "n": "Mobiltrans HD",
      "s": "SAE 30 atau 50",
      "img": "products/lubricants/mobiltrans-hd",
      "c": 1
     },
     {
      "at": "Aki",
      "n": "GS Astra Premium",
      "s": "N100 sampai N200",
      "img": "products/batteries/gs-astra-premium",
      "c": 1
     }
    ],
    "cr": "Hunini, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "push"
   },
   {
    "t": "machine",
    "d": 5,
    "n": "Bulldozer",
    "sub": "Contoh unit: Komatsu D85",
    "img": "vehicles/d85",
    "items": [
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac Modern 15W-40",
      "s": "SAE 15W-40",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "at": "Hidrolik",
      "n": "Mobil DTE 10 Excel",
      "s": "ISO VG 32, 46 atau 68",
      "img": "products/lubricants/mobil-dte-10-excel",
      "c": 1
     },
     {
      "at": "Transmisi",
      "n": "Mobiltrans HD",
      "s": "SAE 30 atau 50",
      "img": "products/lubricants/mobiltrans-hd",
      "c": 1
     },
     {
      "at": "Pin blade dan ripper",
      "n": "Mobilgrease XHP Series",
      "s": "XHP 223 atau 462 Moly",
      "img": "products/grease/mobilgrease-xhp",
      "c": 1
     }
    ],
    "cr": "Marc Ryckaert, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "push"
   },
   {
    "t": "map",
    "d": 7,
    "h": "Lima gudang,|empat di Sulawesi",
    "p": "Lebih dari 30.300 m² luas gudang",
    "tr": "slab"
   },
   {
    "t": "end",
    "d": 5,
    "h": "Sebutkan unit|dan ukuran ban",
    "p": "Ukuran lain tersedia berdasarkan permintaan.",
    "note": "Pilihan produk adalah saran. Cocokkan dengan buku manual unit sebelum memesan.",
    "tr": "slab",
    "fs": 84
   }
  ]
 },
 "3-smelter": {
  "title": "Pelumas untuk Smelter dan Kawasan Industri",
  "scenes": [
   {
    "t": "photo",
    "d": 5,
    "img": "stock/ind-smelters",
    "h": "Pelumas|untuk smelter",
    "p": "Kiln, tungku dan konveyor berjalan siang malam dalam panas dan debu.",
    "cr": "Donvikro, Wikimedia Commons, CC BY-SA 4.0",
    "z0": 1.22
   },
   {
    "t": "row",
    "d": 7,
    "h": "Kiln dan konveyor",
    "tr": "slab",
    "items": [
     {
      "n": "Mobilith SHC Series",
      "s": "Support roller kiln dan bearing slag car",
      "img": "products/grease/mobilith-shc",
      "c": 1
     },
     {
      "n": "Mobil SHC Gear Series",
      "s": "Gearbox kiln dengan beban berat",
      "img": "products/lubricants/mobil-shc-gear",
      "c": 1
     },
     {
      "n": "Mobilgear 600 XP Series",
      "s": "Konveyor dan crusher, ISO VG 150 sampai 460",
      "img": "products/lubricants/mobilgear-600-xp",
      "c": 1
     }
    ]
   },
   {
    "t": "row",
    "d": 7,
    "h": "Motor, hidrolik dan kompresor",
    "tr": "push",
    "items": [
     {
      "n": "Mobil Polyrex EM",
      "s": "Bearing motor listrik dan fan",
      "img": "products/grease/mobil-polyrex-em",
      "c": 1
     },
     {
      "n": "Mobil DTE 20 Ultra",
      "s": "Hidrolik kiln dan elektroda",
      "img": "products/lubricants/mobil-dte-20-ultra",
      "c": 1
     },
     {
      "n": "Mobil Rarus SHC 1020",
      "s": "Kompresor udara sekrup dan vane",
      "img": "products/lubricants/mobil-rarus-shc-1020",
      "c": 1
     }
    ]
   },
   {
    "t": "machine",
    "d": 6,
    "n": "Alat pendukung",
    "sub": "Wheel loader untuk stockpile dan umpan tungku",
    "img": "vehicles/wa",
    "items": [
     {
      "at": "Ban",
      "n": "Maxam MS405",
      "s": "29.5R25",
      "img": "products/tires/ms405",
      "c": 1
     },
     {
      "at": "Ban",
      "n": "Westlake CB760",
      "s": "23.5R25",
      "img": "products/tires/cb760",
      "c": 1
     },
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac Modern 15W-40",
      "s": "SAE 15W-40",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "at": "Hidrolik",
      "n": "Mobil DTE 10 Excel",
      "s": "ISO VG 32, 46 atau 68",
      "img": "products/lubricants/mobil-dte-10-excel",
      "c": 1
     }
    ],
    "cr": "Syced, Wikimedia Commons, CC0",
    "tr": "slab"
   },
   {
    "t": "split",
    "d": 5,
    "img": "field/hydro-oil-sample",
    "h": "Kondisi oli|terpantau",
    "p": "Sampel oli diuji lewat Mobil Lubricant Analysis, lalu hasilnya dibahas bersama tim Anda.",
    "side": "l",
    "tr": "cut"
   },
   {
    "t": "photo",
    "d": 5,
    "img": "morowali-warehouse-interior",
    "h": "Gudang|di Morowali",
    "p": "8.000 m² di Bungku Tengah, Morowali",
    "tr": "push",
    "pos": "50% 97%"
   },
   {
    "t": "wall",
    "d": 5,
    "h": "Pelanggan di industri nikel",
    "cols": 5,
    "logos": [
     "clients/imip",
     "clients/iwip",
     "clients/antam",
     "clients/harita",
     "clients/vdni",
     "clients/oss",
     "clients/cngr",
     "clients/huayou",
     "clients/qmb",
     "clients/huabao",
     "clients/tsingshan",
     "clients/lygend",
     "clients/dexin",
     "clients/zhongtsing",
     "clients/ipip"
    ],
    "top": 270,
    "tr": "up"
   },
   {
    "t": "end",
    "d": 5,
    "h": "Sebutkan mesin|dan titik pelumasan",
    "p": "Tim kami membalas dalam bahasa Indonesia, Inggris dan Mandarin.",
    "note": "Pilihan produk adalah saran. Cocokkan dengan buku manual unit sebelum memesan.",
    "tr": "slab",
    "fs": 84
   }
  ]
 },
 "4-bus-dan-truk": {
  "title": "Ban dan Oli untuk Bus dan Truk",
  "scenes": [
   {
    "t": "hero",
    "d": 4,
    "h": "Untuk bus|dan truk Anda",
    "p": "Ban, oli dan aki dari satu distributor",
    "img": "vehicles/quester",
    "st": "right:40px;bottom:60px;width:930px",
    "cr": "Sulthan Naufal, Wikimedia Commons, CC BY 4.0"
   },
   {
    "t": "machine",
    "d": 6,
    "n": "Bus antarkota",
    "sub": "Contoh unit: Hino RK8, Mercedes-Benz OH 1626",
    "img": "vehicles/hinobus",
    "items": [
     {
      "at": "Ban",
      "n": "Westlake AS858",
      "s": "11R22.5 dan 295/80R22.5",
      "img": "products/tires/as858",
      "c": 1
     },
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac 1 5W-40",
      "s": "SAE 5W-40, sintetik",
      "img": "products/lubricants/mobil-delvac-1-5w-40",
      "c": 1
     },
     {
      "at": "Transmisi otomatis",
      "n": "Mobil Delvac 1 ATF",
      "s": "ATF sintetik",
      "img": "products/lubricants/mobil-delvac-1-atf",
      "c": 1
     },
     {
      "at": "Aki",
      "n": "GS Astra Premium",
      "s": "N70 sampai N150",
      "img": "products/batteries/gs-astra-premium",
      "c": 1
     }
    ],
    "cr": "brsyauqi, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "slab"
   },
   {
    "t": "row",
    "d": 6,
    "h": "Pilihan ban 11R22.5",
    "tr": "push",
    "items": [
     {
      "n": "Westlake AS858",
      "s": "11R22.5 dan 295/80R22.5",
      "img": "products/tires/as858",
      "c": 1
     },
     {
      "n": "Hankook DM04",
      "s": "11R22.5",
      "img": "products/tires/dm04",
      "c": 1
     },
     {
      "n": "Dunlop SP343",
      "s": "11R22.5",
      "img": "products/tires/sp343",
      "c": 1
     }
    ]
   },
   {
    "t": "machine",
    "d": 6,
    "side": "r",
    "n": "Truk kargo",
    "sub": "Contoh unit: Hino 500",
    "img": "vehicles/ranger",
    "items": [
     {
      "at": "Ban",
      "n": "Westlake CR952",
      "s": "11.00-20 dan 10.00-20",
      "img": "products/tires/cr952",
      "c": 0
     },
     {
      "at": "Ban radial",
      "n": "Hankook AH30",
      "s": "11.00R20",
      "img": "products/tires/ah30",
      "c": 1
     },
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac Modern 15W-40",
      "s": "SAE 15W-40",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "at": "Diferensial",
      "n": "Mobilube HD 85W-140",
      "s": "API GL-5",
      "img": "products/lubricants/mobilube-hd-85w-140",
      "c": 1
     }
    ],
    "cr": "Sulthan Naufal, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "slab"
   },
   {
    "t": "machine",
    "d": 6,
    "n": "Truk enam roda",
    "sub": "Contoh unit: Mitsubishi Fuso Canter",
    "img": "vehicles/canter",
    "items": [
     {
      "at": "Ban",
      "n": "Westlake CL891",
      "s": "7.50-16",
      "img": "products/tires/cl891",
      "c": 0
     },
     {
      "at": "Oli mesin",
      "n": "Mobil Delvac Modern 15W-40",
      "s": "SAE 15W-40",
      "img": "products/lubricants/mobil-delvac-modern-15w-40-super-defense",
      "c": 1
     },
     {
      "at": "Bearing roda",
      "n": "Mobilgrease XHP Series",
      "s": "XHP 222",
      "img": "products/grease/mobilgrease-xhp",
      "c": 1
     },
     {
      "at": "Aki",
      "n": "GS Astra Maintenance Free",
      "s": "Sampai N70Z",
      "img": "products/batteries/gs-astra-maintenance-free",
      "c": 1
     }
    ],
    "cr": "Sulthan Naufal, Wikimedia Commons, CC BY-SA 4.0",
    "tr": "push"
   },
   {
    "t": "line",
    "d": 5,
    "h": "Sampai angkutan kota",
    "p": "Isuzu Elf, Mitsubishi L300, Gran Max dan Suzuki Carry",
    "tr": "slab",
    "items": [
     {
      "img": "vehicles/elf",
      "n": "Isuzu Elf",
      "x": 60,
      "w": 600
     },
     {
      "img": "vehicles/l300",
      "n": "Mitsubishi L300",
      "x": 640,
      "w": 500
     },
     {
      "img": "vehicles/granmax",
      "n": "Daihatsu Gran Max",
      "x": 1080,
      "w": 430
     },
     {
      "img": "vehicles/carry",
      "n": "Suzuki Carry",
      "x": 1440,
      "w": 440
     }
    ],
    "cr": "Foto: Nikolai Bulykin (CC BY-SA 4.0); オーバードライブ83 (CC BY-SA 4.0); RichardSummersault (CC0); TTTNIS (CC0)"
   },
   {
    "t": "photo",
    "d": 5,
    "img": "workshop/pitgo-frontage",
    "h": "Bengkel|Mahaputra",
    "p": "Lima lokasi di Makassar. Servis truk di Mahaputra Bandara.",
    "tr": "push",
    "x0": 3,
    "z0": 1.1,
    "z1": 1.06
   },
   {
    "t": "end",
    "d": 5,
    "h": "Sebutkan armada|dan ukuran ban",
    "p": "Tim sales kami membalas lewat WhatsApp.",
    "note": "Pilihan produk adalah saran. Cocokkan dengan buku manual unit sebelum memesan.",
    "tr": "slab",
    "fs": 84
   }
  ]
 },
 "5-untuk-toko": {
  "title": "Pasokan untuk Toko dan Bengkel",
  "scenes": [
   {
    "t": "photo",
    "d": 4,
    "img": "kendari-tire-racks",
    "h": "Stok untuk toko|dan bengkel",
    "p": "Ban, oli, aki dan suku cadang dari gudang CPH",
    "z0": 1.2
   },
   {
    "t": "row",
    "d": 7,
    "h": "Ban",
    "tr": "slab",
    "items": [
     {
      "n": "Dunlop",
      "s": "Mobil, SUV, van, truk dan motor",
      "img": "products/tires/sp343",
      "c": 1
     },
     {
      "n": "Hankook dan Laufenn",
      "s": "Mobil, SUV, 4x4 dan van",
      "img": "retail/cards/hankook-laufenn/lk41",
      "c": 1
     },
     {
      "n": "Michelin",
      "s": "Motor dan van",
      "img": "retail/michelin/pilot-street-2",
      "c": 1
     },
     {
      "n": "Falken",
      "s": "Mobil dan SUV",
      "img": "retail/dunlop-falken/tire/falken-wildpeak-at3wa",
      "c": 1
     }
    ]
   },
   {
    "t": "row",
    "d": 6,
    "h": "Oli Mobil",
    "tr": "push",
    "items": [
     {
      "n": "Mobil 1",
      "s": "Oli mesin sintetik, SAE 0W-20",
      "img": "retail/cards/mobil-1/bottle/mobil-1-ultimate",
      "c": 1
     },
     {
      "n": "Mobil 1",
      "s": "Oli mesin sintetik, SAE 5W-30",
      "img": "retail/cards/mobil-1/bottle/mobil-1-advanced",
      "c": 1
     },
     {
      "n": "Mobil Super",
      "s": "Eco Car, SAE 0W-20",
      "img": "retail/cards/mobil-1/bottle/super-eco",
      "c": 1
     },
     {
      "n": "Mobil Delvac",
      "s": "Diesel, SAE 15W-40",
      "img": "retail/cards/mobil-1/bottle/delvac-modern",
      "c": 1
     }
    ]
   },
   {
    "t": "row",
    "d": 6,
    "h": "Aki GS Astra, INCOE dan Aspira",
    "tr": "slab",
    "items": [
     {
      "n": "GS Astra MF",
      "s": "Mobil, tanpa isi ulang air",
      "img": "retail/cards/gs-astra/mf",
      "c": 1
     },
     {
      "n": "GS Astra Premium",
      "s": "Truk dan bus",
      "img": "products/batteries/gs-astra-premium",
      "c": 1
     },
     {
      "n": "GS Astra Motor",
      "s": "Aki kering untuk motor",
      "img": "retail/cards/gs-astra/motomf",
      "c": 1
     },
     {
      "n": "INCOE Premium",
      "s": "Truk dan alat berat",
      "img": "products/batteries/incoe-premium",
      "c": 1
     }
    ]
   },
   {
    "t": "row",
    "d": 6,
    "h": "Suku cadang Aspira",
    "tr": "push",
    "items": [
     {
      "n": "Rem",
      "s": "Kampas rem",
      "img": "retail/cards/aspira/brake",
      "c": 1
     },
     {
      "n": "Filter",
      "s": "Oli, udara dan bahan bakar",
      "img": "retail/cards/aspira/oil-filter",
      "c": 1
     },
     {
      "n": "Suspensi",
      "s": "Shock absorber",
      "img": "retail/cards/aspira/shock",
      "c": 1
     },
     {
      "n": "Penggerak",
      "s": "Cross joint",
      "img": "retail/cards/aspira/cross-joint",
      "c": 1
     }
    ]
   },
   {
    "t": "steps",
    "d": 7,
    "h": "Cara memesan",
    "items": [
     "Kirim nama toko, kota, merek, ukuran dan jumlah.",
     "Kami konfirmasi stok dan harga dari cabang terdekat.",
     "Sepakati pengiriman atau ambil di gudang."
    ],
    "tr": "slab"
   },
   {
    "t": "map",
    "d": 7,
    "h": "Lima gudang,|empat di Sulawesi",
    "p": "Lebih dari 30.300 m² luas gudang",
    "tr": "slab"
   },
   {
    "t": "end",
    "d": 5,
    "h": "Kirim daftar|kebutuhan toko",
    "p": "Sebutkan merek, ukuran dan jumlah.",
    "note": "",
    "tr": "slab",
    "fs": 84
   }
  ]
 },
 "6-layanan": {
  "title": "Layanan Teknis CPH",
  "scenes": [
   {
    "t": "split",
    "d": 5,
    "img": "field/tyre-tread-depth",
    "h": "Tim teknis kami|datang ke site",
    "p": "Periksa, ukur, catat, lalu beri rekomendasi.",
    "dk": 1,
    "fs": 92
   },
   {
    "t": "split",
    "d": 6,
    "img": "field/dual-pressure",
    "h": "Manajemen ban",
    "li": [
     "Kedalaman tapak dan tekanan angin",
     "Riwayat pakai setiap ban",
     "Perbandingan biaya per km"
    ],
    "side": "l",
    "tr": "slab"
   },
   {
    "t": "split",
    "d": 6,
    "img": "field/hydro-oil-sample",
    "h": "Analisis oli (MLA)",
    "li": [
     "Pengambilan sampel di unit",
     "Uji lewat Mobil Lubricant Analysis",
     "Hasil dibahas bersama tim Anda"
    ],
    "tr": "push"
   },
   {
    "t": "split",
    "d": 5,
    "img": "field/mla-report-trend",
    "h": "Tren kondisi|terbaca jelas",
    "p": "Contoh laporan: viskositas, keausan dan kontaminan dari waktu ke waktu.",
    "fit": 1,
    "side": "l",
    "tr": "cut"
   },
   {
    "t": "split",
    "d": 6,
    "img": "field/hydro-sampling",
    "h": "Inspeksi|dan studi pabrik",
    "li": [
     "Planned Engineering Services (PES)",
     "Studi pabrik dan keandalan",
     "Dukungan teknis lapangan"
    ],
    "dk": 1,
    "tr": "slab",
    "pos": "50% 35%"
   },
   {
    "t": "split",
    "d": 5,
    "img": "field/bearing-repack-xhp222",
    "h": "Klinik pelumasan|dan pelatihan",
    "p": "Praktik pelumasan yang benar, langsung bersama mekanik.",
    "side": "l",
    "tr": "push"
   },
   {
    "t": "steps",
    "d": 9,
    "h": "Cara program dimulai",
    "items": [
     "Anda sebutkan unit, lokasi dan yang ingin diperiksa.",
     "Kami kumpulkan daftar unit, produk dan kondisi kerja.",
     "Aplikasi dicocokkan dengan dokumen pabrikan.",
     "Anda menerima rekomendasi dan penawaran tertulis.",
     "Lingkup, jadwal dan laporan disepakati."
    ],
    "tr": "slab"
   },
   {
    "t": "end",
    "d": 5,
    "h": "Minta kunjungan|teknis",
    "p": "Sebutkan unit, lokasi dan masalahnya.",
    "note": "",
    "tr": "slab",
    "fs": 84
   }
  ]
 }
};
