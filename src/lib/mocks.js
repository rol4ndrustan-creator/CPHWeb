// Sample deliverables, one per technical service: what the customer actually
// receives, drawn as an interface. Illustrative data only, labelled as a sample.
// Numbered markers (.mk) match the numbered points beside the mock.
const ctx = require('./ctx');

const W = {
  tireReg: { id: 'Register ban', en: 'Tire register', zh: '轮胎档案' },
  dt6x4: { id: 'Dump truck 6x4 · 10 ban', en: '6x4 dump truck · 10 tires', zh: '6x4自卸车 · 10条轮胎' },
  pos: { id: 'Pos.', en: 'Pos.', zh: '轮位' },
  serial: { id: 'Nomor seri', en: 'Serial', zh: '序列号' },
  tread: { id: 'Tapak (mm)', en: 'Tread (mm)', zh: '花纹 (mm)' },
  ok: { id: 'Baik', en: 'Good', zh: '良好' },
  watch: { id: 'Pantau', en: 'Watch', zh: '关注' },
  replace: { id: 'Ganti', en: 'Replace', zh: '更换' },
  safety: { id: 'Temuan keselamatan', en: 'Safety finding', zh: '安全隐患' },
  safetyT: { id: 'P8 tapak 3,4 mm. Diteruskan ke tim teknis.', en: 'P8 tread 3.4 mm. Escalated to the technical team.', zh: 'P8 花纹 3.4 mm，已上报技术团队。' },
  mla: { id: 'Laporan analisis oli', en: 'Oil analysis report', zh: '油品分析报告' },
  engine: { id: 'Mesin · DT-07 · sampel #6', en: 'Engine · DT-07 · sample #6', zh: '发动机 · DT-07 · 第6次取样' },
  caution: { id: 'Perhatian', en: 'Caution', zh: '注意' },
  fe: { id: 'Besi (Fe) ppm', en: 'Iron (Fe) ppm', zh: '铁 (Fe) ppm' },
  si: { id: 'Silikon (Si) ppm', en: 'Silicon (Si) ppm', zh: '硅 (Si) ppm' },
  limit: { id: 'batas', en: 'limit', zh: '限值' },
  action: { id: 'Tindakan', en: 'Action', zh: '措施' },
  actionT: { id: 'Cek filter udara dan saluran intake. Ambil sampel ulang di 250 jam.', en: 'Check the air filter and intake. Resample at 250 hours.', zh: '检查空滤和进气管路，250小时后复检取样。' },
  checked: { id: 'Dicek di sampel #7', en: 'Checked at sample #7', zh: '第7次取样复查' },
  rec: { id: 'Rekomendasi pelumas', en: 'Lubricant recommendation', zh: '润滑油推荐' },
  exc: { id: 'Excavator 20 ton', en: '20-tonne excavator', zh: '20吨挖掘机' },
  comp: { id: 'Kompartemen', en: 'Compartment', zh: '部位' },
  oem: { id: 'Syarat OEM', en: 'OEM requirement', zh: 'OEM要求' },
  prod: { id: 'Produk', en: 'Product', zh: '推荐产品' },
  cEngine: { id: 'Mesin', en: 'Engine', zh: '发动机' },
  cHyd: { id: 'Hidrolik', en: 'Hydraulics', zh: '液压' },
  cFinal: { id: 'Final drive', en: 'Final drive', zh: '终传动' },
  cPin: { id: 'Pin & bushing', en: 'Pins & bushings', zh: '销轴与衬套' },
  pEngine: { id: 'Oli mesin diesel 15W-40', en: 'Diesel engine oil 15W-40', zh: '柴油机油 15W-40' },
  pHyd: { id: 'Oli hidrolik VG 46', en: 'Hydraulic oil VG 46', zh: '液压油 VG 46' },
  pGear: { id: 'Oli gardan 80W-90', en: 'Gear oil 80W-90', zh: '齿轮油 80W-90' },
  pGrease: { id: 'Gemuk EP NLGI 2', en: 'EP grease NLGI 2', zh: 'EP润滑脂 NLGI 2' },
  tds: { id: 'Lembar data teknis', en: 'Technical data sheet', zh: '技术数据表' },
  costT: { id: 'Biaya per km: dua pilihan ban', en: 'Cost per km: two tire options', zh: '每公里成本：两款轮胎对比' },
  example: { id: 'Contoh hitungan', en: 'Worked example', zh: '计算示例' },
  tireA: { id: 'Ban A', en: 'Tire A', zh: '轮胎A' },
  tireB: { id: 'Ban B', en: 'Tire B', zh: '轮胎B' },
  price: { id: 'Harga ban', en: 'Tire price', zh: '轮胎价格' },
  service: { id: 'Pasang dan servis', en: 'Fitting and service', zh: '安装与服务' },
  life: { id: 'Umur tercatat', en: 'Recorded life', zh: '记录寿命' },
  perKm: { id: 'Biaya per km', en: 'Cost per km', zh: '每公里成本' },
  cheaper: { id: 'lebih hemat per km', en: 'cheaper per km', zh: '每公里更省' },
  dearer: { id: 'lebih mahal saat beli', en: 'more expensive to buy', zh: '采购价更高' },
  pesT: { id: 'Register tindakan', en: 'Action register', zh: '措施登记' },
  crusher: { id: 'Area crusher · 8 minggu', en: 'Crusher area · 8 weeks', zh: '破碎区 · 8周' },
  sched: { id: 'Jadwal inspeksi', en: 'Inspection schedule', zh: '检查计划' },
  finding: { id: 'Temuan', en: 'Finding', zh: '发现' },
  owner: { id: 'PIC', en: 'Owner', zh: '负责人' },
  status: { id: 'Status', en: 'Status', zh: '状态' },
  f1: { id: 'Seal gearbox bocor', en: 'Gearbox seal leaking', zh: '齿轮箱油封渗漏' },
  f2: { id: 'Breather tersumbat', en: 'Breather blocked', zh: '呼吸器堵塞' },
  f3: { id: 'Getaran motor naik', en: 'Motor vibration rising', zh: '电机振动上升' },
  f4: { id: 'Level oli rendah', en: 'Oil level low', zh: '油位偏低' },
  done: { id: 'Selesai', en: 'Closed', zh: '已关闭' },
  prog: { id: 'Proses', en: 'In progress', zh: '处理中' },
  open: { id: 'Terbuka', en: 'Open', zh: '未处理' },
  tlmT: { id: 'Penilaian pelumasan site', en: 'Site lubrication assessment', zh: '现场润滑评估' },
  score: { id: 'Skor 1–5', en: 'Score 1–5', zh: '评分 1–5' },
  a1: { id: 'Pemilihan', en: 'Selection', zh: '选型' },
  a2: { id: 'Penyimpanan', en: 'Storage', zh: '储存' },
  a3: { id: 'Transfer', en: 'Transfer', zh: '转运' },
  a4: { id: 'Pemantauan', en: 'Monitoring', zh: '监测' },
  a5: { id: 'Pelatihan', en: 'Training', zh: '培训' },
  prio: { id: 'Prioritas tindakan', en: 'Priority actions', zh: '优先措施' },
  t1: { id: 'Tutup dan beri label semua drum', en: 'Close and label every drum', zh: '所有油桶加盖并贴标签' },
  t2: { id: 'Pakai pompa berfilter saat transfer', en: 'Use a filtered pump for transfers', zh: '转运使用带滤芯的油泵' },
  t3: { id: 'Rampingkan 14 jenis oli menjadi 8', en: 'Cut 14 oil types down to 8', zh: '油品从14种精简到8种' },
  psT: { id: 'Peluang perbaikan', en: 'Improvement opportunities', zh: '改进机会' },
  psSub: { id: 'Studi pabrik · 3 aset', en: 'Plant study · 3 assets', zh: '工厂调研 · 3台设备' },
  opp: { id: 'Peluang', en: 'Opportunity', zh: '机会' },
  base: { id: 'Baseline', en: 'Baseline', zh: '基线' },
  measure: { id: 'Cara ukur', en: 'Measured by', zh: '衡量方法' },
  o1: { id: 'Interval ganti oli kompresor', en: 'Compressor oil drain interval', zh: '空压机换油周期' },
  o2: { id: 'Pemakaian gemuk konveyor', en: 'Conveyor grease use', zh: '输送机润滑脂用量' },
  o3: { id: 'Kerusakan bearing pompa', en: 'Pump bearing failures', zh: '泵轴承故障' },
  b1: { id: '1.000 jam', en: '1,000 h', zh: '1000小时' },
  b2: { id: '12 kg/bulan', en: '12 kg/month', zh: '12公斤/月' },
  b3: { id: '3 kali/tahun', en: '3 per year', zh: '每年3次' },
  m1: { id: 'Analisis oli', en: 'Oil analysis', zh: '油品分析' },
  m2: { id: 'Catatan pemakaian', en: 'Usage log', zh: '用量记录' },
  m3: { id: 'Log kerusakan', en: 'Failure log', zh: '故障记录' },
  agreed: { id: 'Baseline dan cara ukur disepakati', en: 'Baseline and method agreed', zh: '基线与方法已商定' },
  trT: { id: 'Agenda klinik pelumasan', en: 'Lubrication clinic agenda', zh: '润滑讲座议程' },
  onsite: { id: 'Di lokasi Anda', en: 'At your site', zh: '在贵方现场' },
  lang: { id: 'Bahasa Indonesia', en: 'Bahasa Indonesia', zh: '印尼语' },
  s1: { id: 'Dasar pelumasan dan viskositas', en: 'Lubrication and viscosity basics', zh: '润滑与黏度基础' },
  s2: { id: 'Produk yang dipakai di unit Anda', en: 'The products used on your units', zh: '贵方设备在用产品' },
  s3: { id: 'Penyimpanan dan kontrol kontaminasi', en: 'Storage and contamination control', zh: '储存与污染控制' },
  s4: { id: 'Praktik: mengambil sampel oli', en: 'Hands-on: taking an oil sample', zh: '实操：采集油样' },
  min: { id: 'mnt', en: 'min', zh: '分钟' },
  units: { id: 'Unit di site Anda', en: 'Units on your site', zh: '贵方现场设备' },
  fsT: { id: 'Catatan dukungan lapangan', en: 'Field support notes', zh: '现场支持记录' },
  fsSub: { id: 'DT-12 · ban depan', en: 'DT-12 · front tires', zh: 'DT-12 · 前轮' },
  e1: { id: 'Permintaan', en: 'Request', zh: '需求' },
  e1t: { id: 'Ban depan DT-12 aus tidak rata', en: 'DT-12 front tires wearing unevenly', zh: 'DT-12 前轮偏磨' },
  e2: { id: 'Di lapangan', en: 'On site', zh: '现场' },
  e2t: { id: 'Cek tekanan, pola aus dan muatan bersama mekanik', en: 'Pressure, wear pattern and load checked with the mechanic', zh: '与技师一起检查气压、磨损形态和载荷' },
  e3: { id: 'Temuan', en: 'Finding', zh: '发现' },
  e3t: { id: 'Tekanan di bawah rekomendasi', en: 'Pressure below recommendation', zh: '气压低于推荐值' },
  e4: { id: 'Langkah lanjut', en: 'Next step', zh: '后续步骤' },
  e4t: { id: 'Cek tekanan harian sebelum shift pertama', en: 'Daily pressure check before the first shift', zh: '每天首班前检查气压' },
  chat: { id: 'Halo CPH, ban depan DT-12 aus di sisi luar. Bisa dicek?', en: 'Hi CPH, DT-12 front tires are wearing on the outside. Can you take a look?', zh: '您好CPH，DT-12前轮外侧磨损，能来看看吗？' },
};
const l = (k) => W[k][ctx.lang] || W[k].en;
const nf = (n) => new Intl.NumberFormat(ctx.lang === 'en' ? 'en-US' : ctx.lang === 'zh' ? 'zh-CN' : 'id-ID').format(n);
const mk = (n) => `<span class="mk" data-n="${n}" aria-hidden="true">${n}</span>`;
const a = (i) => `data-a style="--i:${i}"`;
const head = (title, sub, tag) => `<div class="mk-head" ${a(0)}><div><p class="mk-t">${title}</p><p class="mk-s">${sub}</p></div>${tag || ''}</div>`;
const chip = (cls, txt) => `<span class="st st-${cls}">${txt}</span>`;
const spark = (pts, max, limit, hot) => {
  const w = 220, h = 86, x = (i) => 6 + i * ((w - 12) / (pts.length - 1)), y = (v) => h - 8 - (v / max) * (h - 18);
  const line = pts.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" aria-hidden="true"><line x1="0" x2="${w}" y1="${y(limit)}" y2="${y(limit)}" class="lim"/><text x="4" y="${y(limit) - 5}" class="lim-t">${l('limit')} ${limit}</text>
    <polyline points="${line}" pathLength="1" class="pl"/>${pts.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${i === pts.length - 1 ? 4.5 : 3}" class="${i === pts.length - 1 && hot ? 'pt hot' : 'pt'}" style="--i:${i + 3}"/>`).join('')}</svg>`;
};

const M = {
  'tire-management': () => {
    // Top view: 2 steer + 8 drive tires; colour = condition
    const tyres = [[22, 18, 'ok', 1], [118, 18, 'ok', 2], [10, 104, 'ok', 3], [30, 104, 'ok', 4], [110, 104, 'ok', 6], [130, 104, 'ok', 7], [10, 150, 'watch', 5], [30, 150, 'ok', 0], [110, 150, 'ok', 0], [130, 150, 'bad', 8]];
    const rows = [['P1', 'MS21-0381', 14.2, 'ok'], ['P2', 'MS21-0377', 13.8, 'ok'], ['P5', 'MS20-1190', 6.1, 'watch'], ['P8', 'MS20-1102', 3.4, 'bad']];
    const lab = { ok: l('ok'), watch: l('watch'), bad: l('replace') };
    return `<div class="mock">
    ${head(l('tireReg') + ' · DT-07', l('dt6x4'), `<span class="tag">${l('sampleTag')}</span>`)}
    <div class="mk-tire">
      <svg viewBox="0 0 160 200" class="truck" aria-hidden="true" ${a(1)}><rect x="52" y="6" width="56" height="44" rx="8" class="cab"/><rect x="60" y="56" width="40" height="136" rx="6" class="chassis"/>
      ${tyres.map(([x, y, c, p]) => `<rect x="${x}" y="${y}" width="18" height="36" rx="5" class="ty ty-${c}"/>${p ? `<text x="${x + 9}" y="${y + 22}" text-anchor="middle" class="ty-n">${p}</text>` : ''}`).join('')}</svg>
      <div class="tbl" role="presentation">
        <div class="tr th" ${a(2)}><span>${l('pos')}</span><span>${l('serial')} ${mk(1)}</span><span>${l('tread')} ${mk(2)}</span><span>PSI</span><span></span></div>
        ${rows.map(([p, s, d, c], i) => `<div class="tr" ${a(3 + i)}><span class="b">${p}</span><span class="mono">${s}</span><span class="tread"><span class="trk"><i style="--w:${Math.round(d / 16 * 100)}%" class="tb-${c}"></i></span><em>${nf(d)}</em></span><span class="mono">${[120, 118, 104, 96][i]}</span><span>${chip(c, lab[c])}${c === 'bad' ? mk(3) : ''}</span></div>`).join('')}
      </div>
    </div>
    <div class="mock-float mf-alert" ${a(8)}><span class="mf-ic">!</span><div><p class="mk-t">${l('safety')}</p><p class="mk-s">${l('safetyT')}</p></div></div>
  </div>`;
  },

  'lubricant-analysis': () => `<div class="mock">
    ${head(l('mla'), l('engine'), chip('watch', l('caution')))}
    <div class="mk-2col">
      <div class="mk-card" ${a(1)}><p class="mk-l">${l('fe')} ${mk(1)}</p>${spark([18, 21, 19, 24, 23, 27], 60, 50, false)}</div>
      <div class="mk-card" ${a(2)}><p class="mk-l">${l('si')} ${mk(2)}</p>${spark([7, 8, 9, 8, 11, 26], 30, 20, true)}</div>
    </div>
    <div class="mk-action" ${a(4)}><p class="mk-l">${l('action')} ${mk(3)}</p><p>${l('actionT')}</p><p class="ok-line">✓ ${l('checked')}</p></div>
    <div class="mock-float mf-bottle" ${a(6)}><svg viewBox="0 0 40 60" aria-hidden="true"><rect x="11" y="2" width="18" height="9" rx="2" class="cap"/><rect x="6" y="11" width="28" height="46" rx="6" class="btl"/><rect x="9" y="26" width="22" height="28" rx="4" class="oil"/></svg><div><p class="mk-t">#6 · 250 h</p><p class="mk-s">DT-07</p></div></div>
  </div>`,

  'lubricant-selection': () => {
    const nw = (t) => t.replace(/\S*\d\S*-\S+/g, (m) => `<span class="nw">${m}</span>`);
    const rows = [['cEngine', 'SAE 15W-40 · API CK-4', 'pEngine'], ['cHyd', 'ISO VG 46 · AW', 'pHyd'], ['cFinal', 'SAE 80W-90 · API GL-5', 'pGear'], ['cPin', 'NLGI 2 · EP', 'pGrease']];
    return `<div class="mock">
    ${head(l('rec'), l('exc'), `<span class="tag">${l('sampleTag')}</span>`)}
    <div class="tbl tbl-sel" role="presentation">
      <div class="tr th" ${a(1)}><span>${l('comp')}</span><span>${l('oem')} ${mk(1)}</span><span>${l('prod')} ${mk(2)}</span><span>TDS ${mk(3)}</span></div>
      ${rows.map(([c, s, p], i) => `<div class="tr" ${a(2 + i)}><span class="b">${l(c)}</span><span class="mono">${nw(s)}</span><span class="arrow-cell">${nw(l(p))}</span><span><span class="doc-ic">PDF</span></span></div>`).join('')}
    </div>
    <div class="mock-float mf-doc" ${a(7)}><span class="doc-big"><i></i><i></i><i></i></span><div><p class="mk-t">${l('tds')}</p><p class="mk-s">PDF · SDS</p></div></div>
  </div>`;
  },

  'cost-analysis': () => {
    const A = { p: 4200000, s: 300000, km: 60000 }, B = { p: 5000000, s: 300000, km: 85000 };
    const ck = (x) => (x.p + x.s) / x.km, ca = ck(A), cb = ck(B);
    const col = (k, x, c, win, i, m) => `<div class="cost-col${win ? ' win' : ''}" ${a(i)}>
      <p class="mk-t">${l(k)}</p>
      <dl><dt>${l('price')}${m ? mk(1) : ''}</dt><dd>Rp ${nf(x.p)}</dd><dt>${l('service')}</dt><dd>Rp ${nf(x.s)}</dd><dt>${l('life')}${m ? mk(2) : ''}</dt><dd>${nf(x.km)} km</dd></dl>
      <div class="cost-res"><span>${l('perKm')}${win ? mk(3) : ''}</span><b>Rp ${nf(Math.round(c))}</b></div>
      <span class="cost-bar"><i style="--w:${Math.round(c / ca * 100)}%"></i></span>
    </div>`;
    return `<div class="mock">
    ${head(l('costT'), '', `<span class="tag">${l('example')}</span>`)}
    <div class="cost-grid">${col('tireA', A, ca, false, 1, true)}${col('tireB', B, cb, true, 2, false)}</div>
    <div class="mock-float mf-win" ${a(5)}><b>−${Math.round((1 - cb / ca) * 100)}%</b><div><p class="mk-t">${l('tireB')}: ${l('cheaper')}</p><p class="mk-s">${Math.round((B.p / A.p - 1) * 100)}% ${l('dearer')}</p></div></div>
  </div>`;
  },

  'engineering-services': () => {
    const rows = [['f1', 'Maint.', 'W3', 'ok', 'done'], ['f2', 'Lube', 'W4', 'ok', 'done'], ['f3', 'Elect.', 'W6', 'watch', 'prog'], ['f4', 'Lube', 'W7', 'bad', 'open']];
    return `<div class="mock">
    ${head(l('pesT'), l('crusher'), `<span class="tag">${l('sampleTag')}</span>`)}
    <div class="weeks" ${a(1)}><p class="mk-l">${l('sched')} ${mk(1)}</p><div>${[1, 2, 3, 4, 5, 6, 7, 8].map((w) => `<span class="wk${w <= 5 ? ' done' : ''}${w === 6 ? ' now' : ''}"><i></i>W${w}</span>`).join('')}</div></div>
    <div class="tbl tbl-pes" role="presentation">
      <div class="tr th" ${a(2)}><span>${l('finding')}</span><span>${l('owner')} ${mk(2)}</span><span>W</span><span>${l('status')} ${mk(3)}</span></div>
      ${rows.map(([f, o, w, c, s], i) => `<div class="tr" ${a(3 + i)}><span class="b">${l(f)}</span><span><span class="av">${o[0]}</span>${o}</span><span class="mono">${w}</span><span>${chip(c, l(s))}</span></div>`).join('')}
    </div>
  </div>`;
  },

  'lubrication-management': () => {
    const sc = [['a1', 4], ['a2', 2], ['a3', 2], ['a4', 3], ['a5', 3]];
    return `<div class="mock">
    ${head(l('tlmT'), l('score'), `<span class="tag">${l('sampleTag')}</span>`)}
    <div class="mk-2col">
      <div class="scores" ${a(1)}>${mk(1)}${sc.map(([k, v], i) => `<div class="sc" style="--i:${i + 2}"><span>${l(k)}</span><span class="sc-bar"><i class="${v <= 2 ? 'low' : ''}" style="--w:${v * 20}%"></i></span><b>${v}</b>${i === 1 ? mk(2) : ''}</div>`).join('')}</div>
      <div class="mk-card prio" ${a(3)}><p class="mk-l">${l('prio')} ${mk(3)}</p><ol>${['t1', 't2', 't3'].map((k, i) => `<li ${a(4 + i)}><b>${i + 1}</b>${l(k)}</li>`).join('')}</ol></div>
    </div>
  </div>`;
  },

  'plant-study': () => {
    const rows = [['o1', 'b1', 'm1'], ['o2', 'b2', 'm2'], ['o3', 'b3', 'm3']];
    return `<div class="mock">
    ${head(l('psT'), l('psSub'), `<span class="tag">${l('sampleTag')}</span>`)}
    <div class="tbl tbl-ps" role="presentation">
      <div class="tr th" ${a(1)}><span>${l('opp')} ${mk(1)}</span><span>${l('base')} ${mk(2)}</span><span>${l('measure')} ${mk(3)}</span></div>
      ${rows.map(([o, b, m], i) => `<div class="tr" ${a(2 + i)}><span class="b">${l(o)}</span><span class="mono big">${l(b)}</span><span>${chip('info', l(m))}</span></div>`).join('')}
    </div>
    <div class="mock-float mf-ok" ${a(6)}><span class="mf-ic ok">✓</span><p class="mk-t">${l('agreed')}</p></div>
  </div>`;
  },

  training: () => {
    const ses = [['s1', 45], ['s2', 45], ['s3', 60], ['s4', 60]];
    return `<div class="mock">
    ${head(l('trT'), '', `<span class="tag">${l('sampleTag')}</span>`)}
    <div class="chips-row" ${a(1)}>${chip('info', l('onsite'))}${mk(2)}${chip('info', l('lang'))}${mk(3)}</div>
    <ol class="agenda">${ses.map(([k, m], i) => `<li ${a(2 + i)}><span class="ag-n">${String(i + 1).padStart(2, '0')}</span><span class="b">${l(k)}${i === 1 ? mk(1) : ''}</span><span class="mono">${m} ${l('min')}</span></li>`).join('')}</ol>
    <div class="mock-float mf-units" ${a(7)}><p class="mk-l">${l('units')}</p><p class="mk-t">${({ en: 'Excavator · Dump truck · Genset', id: 'Ekskavator · Dump truck · Genset', zh: '挖掘机 · 自卸车 · 发电机组' })[ctx.lang] || 'Excavator · Dump truck · Genset'}</p></div>
  </div>`;
  },

  'field-support': () => {
    const ev = [['e1', 'e1t', 'wa'], ['e2', 'e2t', 'ink'], ['e3', 'e3t', 'watch'], ['e4', 'e4t', 'ok']];
    return `<div class="mock">
    ${head(l('fsT'), l('fsSub'), `<span class="tag">${l('sampleTag')}</span>`)}
    <ol class="tl-mock">${ev.map(([k, t, c], i) => `<li class="ev-${c}" ${a(1 + i)}><span class="dot"></span><p class="mk-l">${l(k)}${i === 0 ? mk(1) : i === 1 ? mk(2) : i === 3 ? mk(3) : ''}</p><p class="b">${l(t)}</p></li>`).join('')}</ol>
    <div class="mock-float mf-chat" ${a(6)}><p>${l('chat')}</p></div>
  </div>`;
  },
};
W.sampleTag = { id: 'Contoh', en: 'Sample', zh: '示例' };

module.exports = (slug) => (M[slug] ? M[slug]() : '');
