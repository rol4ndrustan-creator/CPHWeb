// Hand-drawn SVG diagrams, one per technical service. Animated by CSS once
// the figure scrolls into view (.ill-in); static under reduced motion.
const ctx = require('./ctx');

const T = {
  depth: { id: 'Kedalaman tapak', en: 'Tread depth', zh: '花纹深度' },
  press: { id: 'Tekanan', en: 'Pressure', zh: '气压' },
  pos: { id: 'Posisi', en: 'Position', zh: '轮位' },
  serial: { id: 'Nomor seri', en: 'Serial no.', zh: '序列号' },
  meter: { id: 'Km / jam', en: 'Km / hours', zh: '公里 / 小时' },
  register: { id: 'Register ban', en: 'Tire register', zh: '轮胎档案' },
  sample: { id: 'Sampel oli', en: 'Oil sample', zh: '油样' },
  lab: { id: 'Lab program', en: 'Program lab', zh: '项目实验室' },
  report: { id: 'Laporan', en: 'Report', zh: '报告' },
  wear: { id: 'Logam aus', en: 'Wear metals', zh: '磨损金属' },
  dirt: { id: 'Kontaminasi', en: 'Contamination', zh: '污染' },
  visc: { id: 'Viskositas', en: 'Viscosity', zh: '粘度' },
  action: { id: 'Tindakan', en: 'Action', zh: '措施' },
  manual: { id: 'Manual OEM', en: 'OEM manual', zh: 'OEM手册' },
  cond: { id: 'Kondisi kerja', en: 'Operating conditions', zh: '工况' },
  spec: { id: 'Spesifikasi', en: 'Specification', zh: '规格' },
  product: { id: 'Produk + dokumen', en: 'Product + documents', zh: '产品 + 文件' },
  price: { id: 'Harga beli', en: 'Purchase price', zh: '采购价' },
  perKm: { id: 'Biaya per km', en: 'Cost per km', zh: '每公里成本' },
  tireA: { id: 'Ban A', en: 'Tire A', zh: '轮胎A' },
  tireB: { id: 'Ban B', en: 'Tire B', zh: '轮胎B' },
  illus: { id: 'Ilustrasi konsep', en: 'Concept illustration', zh: '概念示意' },
  schedule: { id: 'Jadwal inspeksi', en: 'Inspection schedule', zh: '检查计划' },
  findings: { id: 'Register tindakan', en: 'Action register', zh: '措施登记' },
  select: { id: 'Pilih', en: 'Select', zh: '选型' },
  store: { id: 'Simpan', en: 'Store', zh: '储存' },
  transfer: { id: 'Transfer', en: 'Handle', zh: '转运' },
  monitor: { id: 'Pantau', en: 'Monitor', zh: '监测' },
  train: { id: 'Latih', en: 'Train', zh: '培训' },
  walk: { id: 'Peninjauan aset', en: 'Asset walk-through', zh: '设备巡查' },
  base: { id: 'Baseline', en: 'Baseline', zh: '基线' },
  target: { id: 'Target', en: 'Target', zh: '目标' },
  clinic: { id: 'Klinik di lokasi', en: 'On-site clinic', zh: '现场讲座' },
  cert: { id: 'Materi sesuai unit Anda', en: 'Content for your equipment', zh: '按设备定制内容' },
  branch: { id: 'Cabang CPH', en: 'CPH branch', zh: 'CPH 网点' },
  site: { id: 'Site Anda', en: 'Your site', zh: '贵方现场' },
  commission: { id: 'Commissioning', en: 'Commissioning', zh: '调试' },
  trouble: { id: 'Telusuri masalah', en: 'Troubleshooting', zh: '故障排查' },
};
const tw = (s, px) => [...s].reduce((a, c) => a + (/[\u2E80-\u9FFF\uFF00-\uFFEF]/.test(c) ? px * 1.9 : px), 0);
const l = (k) => (T[k][ctx.lang] || T[k].en);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const tx = (x, y, k, cls = '', anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${esc(l(k))}</text>`;
const chip = (x, y, k, d = 1, w = null) => { const s = l(k); const W = w || Math.max(84, tw(s, 7.4) + 28); return `<g class="pop d${d}"><rect x="${x}" y="${y}" width="${W}" height="30" rx="15" class="chip"/><text x="${x + W / 2}" y="${y + 20}" text-anchor="middle" class="t-s">${esc(s)}</text></g>`; };
const tick = (x, y, d) => `<g class="pop d${d}"><circle cx="${x}" cy="${y}" r="11" class="ok"/><path d="M${x - 5} ${y}l3.5 3.5 6.5-7" class="tk"/></g>`;
const arrow = (x1, y1, x2, y2, d = 1) => `<path d="M${x1} ${y1}L${x2} ${y2}" class="dash draw d${d}"/><path d="M${x2 - 8} ${y2 - 6}L${x2} ${y2}L${x2 - 8} ${y2 + 6}" class="ln pop d${d + 1}"/>`;

const scenes = {
  'tire-management': () => `
  <g class="pop d1"><circle cx="180" cy="215" r="138" class="tire"/><circle cx="180" cy="215" r="122" class="tread"/>
  <circle cx="180" cy="215" r="78" class="rim"/><circle cx="180" cy="215" r="30" class="hub"/>
  ${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${180 + 52 * Math.cos(a * Math.PI / 180)}" cy="${215 + 52 * Math.sin(a * Math.PI / 180)}" r="6" class="hub"/>`).join('')}</g>
  <path d="M270 105L330 70H372" class="ln draw d2"/><circle cx="270" cy="105" r="5" class="dot pop d2"/>${tx(380, 75, 'depth', 't-m')}
  <g class="pop d3"><circle cx="475" cy="185" r="62" class="card"/><path d="M432 214A50 50 0 1 1 518 214" class="arc"/><path d="M501 158A50 50 0 0 1 518 214" class="arc-r"/>
  <line x1="475" y1="185" x2="475" y2="145" class="needle"/><circle cx="475" cy="185" r="6" class="dot"/><text x="475" y="226" text-anchor="middle" class="t-xs">PSI</text></g>
  ${tx(475, 270, 'press', 't-m', 'middle')}
  <g class="pop d4"><rect x="380" y="292" width="232" height="108" rx="14" class="card"/>${tx(396, 316, 'register', 't-s b')}
  ${['pos', 'serial', 'meter'].map((k, i) => `<line x1="396" x2="596" y1="${330 + i * 22}" y2="${330 + i * 22}" class="hair"/>${tx(396, 347 + i * 22, k, 't-xs')}${tick(586, 341 + i * 22, 5 + i)}`).join('')}</g>`,

  'lubricant-analysis': () => `
  <g class="pop d1"><rect x="62" y="150" width="70" height="120" rx="12" class="card"/><rect x="74" y="126" width="46" height="26" rx="6" class="cap"/><rect x="70" y="196" width="54" height="66" rx="8" class="oil fill-up"/></g>
  ${tx(97, 300, 'sample', 't-m', 'middle')}
  ${arrow(150, 210, 214, 210, 2)}
  <g class="pop d3"><path d="M250 132h44M260 132v52l-32 70a14 14 0 0 0 13 20h62a14 14 0 0 0 13-20l-32-70v-52" class="ln thick"/><path d="M238 238h88l10 22a10 10 0 0 1-9 14h-90a10 10 0 0 1-9-14z" class="oil"/>
  <circle cx="268" cy="226" r="5" class="bub b1"/><circle cx="288" cy="214" r="4" class="bub b2"/></g>
  ${tx(282, 300, 'lab', 't-m', 'middle')}
  ${arrow(348, 210, 400, 210, 4)}
  <g class="pop d5"><rect x="414" y="96" width="196" height="240" rx="16" class="card"/>${tx(432, 126, 'report', 't-s b')}
  ${[['wear', 120, 0], ['dirt', 64, 1], ['visc', 92, 0]].map(([k, w, red], i) => `${tx(432, 160 + i * 52, k, 't-xs')}<rect x="432" y="${168 + i * 52}" width="160" height="12" rx="6" class="track"/><rect x="432" y="${168 + i * 52}" width="${w}" height="12" rx="6" class="${red ? 'bar-r' : 'bar'} grow-x d${6 + i}"/>`).join('')}
  <g class="pop d9"><circle cx="590" cy="214" r="12" class="warn"/><text x="590" y="219" text-anchor="middle" class="t-w">!</text></g>
  <line x1="432" x2="592" y1="306" y2="306" class="hair"/>${tick(444, 320, 9)}${tx(462, 325, 'action', 't-xs b')}</g>`,

  'lubricant-selection': () => `
  <g class="pop d1"><path d="M60 120h92a14 14 0 0 1 14 14v150H74a14 14 0 0 1-14-14z" class="card"/><path d="M74 284a14 14 0 0 1 0-28h92" class="ln"/>
  ${[150, 170, 190, 210].map((y, i) => `<line x1="80" x2="${140 - i * 10}" y1="${y}" y2="${y}" class="hair-d"/>`).join('')}</g>${tx(113, 320, 'manual', 't-m', 'middle')}
  ${arrow(186, 200, 250, 200, 2)}
  <g class="pop d3"><rect x="262" y="126" width="140" height="148" rx="16" class="card"/>
  ${['SAE', 'API', 'ISO VG', 'NLGI'].map((s, i) => `<rect x="280" y="${144 + i * 30}" width="104" height="22" rx="11" class="${i === 0 ? 'chip-r' : 'chip'}"/><text x="332" y="${159 + i * 30}" text-anchor="middle" class="t-xs ${i === 0 ? 'w' : ''}">${s}</text>`).join('')}</g>
  ${tx(332, 320, 'spec', 't-m', 'middle')}
  ${arrow(420, 200, 484, 200, 4)}
  <g class="pop d5"><rect x="500" y="132" width="96" height="132" rx="10" class="drum"/><rect x="494" y="124" width="108" height="16" rx="8" class="drum-l"/><rect x="494" y="190" width="108" height="10" rx="5" class="drum-l"/><rect x="494" y="252" width="108" height="16" rx="8" class="drum-l"/></g>
  ${tx(548, 320, 'product', 't-m', 'middle')}
  ${chip(36, 356, 'cond', 6)}`,

  'cost-analysis': () => {
    const bar = (x, hgt, cls, d) => `<rect x="${x}" y="${330 - hgt}" width="54" height="${hgt}" rx="8" class="${cls} grow-y d${d}"/>`;
    return `
  <line x1="70" x2="600" y1="330" y2="330" class="ln"/>
  ${bar(110, 150, 'bar-g', 2)}${bar(172, 190, 'bar', 3)}
  ${bar(370, 210, 'bar-g', 5)}${bar(432, 160, 'bar', 6)}
  ${tx(168, 360, 'price', 't-m', 'middle')}${tx(428, 360, 'perKm', 't-m', 'middle')}
  <g class="pop d7"><path d="M459 162c40-30 80-30 110-10" class="dash"/><circle cx="569" cy="152" r="22" class="ok"/><path d="M559 152l7 7 13-14" class="tk"/></g>
  ${chip(70, 52, 'tireA', 1, 90)}${chip(172, 52, 'tireB', 1, 90)}
  <rect x="78" y="62" width="10" height="10" rx="3" class="bar-g"/><rect x="180" y="62" width="10" height="10" rx="3" class="bar"/>
  <text x="600" y="72" text-anchor="end" class="t-xs muted">${esc(l('illus'))}</text>`;
  },

  'engineering-services': () => `
  <g class="pop d1"><rect x="56" y="84" width="300" height="258" rx="16" class="card"/>${tx(76, 116, 'schedule', 't-s b')}
  ${Array.from({ length: 20 }, (_, i) => { const x = 76 + (i % 5) * 54, y = 134 + Math.floor(i / 5) * 48; const on = [1, 6, 8, 12, 15, 18].includes(i); return `<rect x="${x}" y="${y}" width="44" height="38" rx="8" class="${on ? 'cell-on' : 'cell'}"/>${on ? tick(x + 22, y + 19, 2 + (i % 6)) : ''}`; }).join('')}</g>
  <g class="gear-wrap pop d3"><g class="spin"><path d="${gear(470, 140, 46, 34, 10)}" class="gear"/><circle cx="470" cy="140" r="14" class="hub-w"/></g></g>
  <g class="pop d5"><rect x="384" y="214" width="216" height="128" rx="16" class="card"/>${tx(402, 244, 'findings', 't-s b')}
  ${[0, 1, 2].map((i) => `<rect x="402" y="${258 + i * 24}" width="12" height="12" rx="3" class="${i === 2 ? 'chip-r' : 'ok'}"/><line x1="424" x2="${560 - i * 30}" y1="${264 + i * 24}" y2="${264 + i * 24}" class="hair-d"/>`).join('')}</g>`,

  'lubrication-management': () => {
    const ks = ['select', 'store', 'transfer', 'monitor', 'train'];
    const cx = 320, cy = 215, R = 140;
    return `
  <circle cx="${cx}" cy="${cy}" r="${R}" class="ring"/><circle cx="${cx}" cy="${cy}" r="${R}" class="ring-run"/>
  <g class="pop d1"><rect x="${cx - 42}" y="${cy - 56}" width="84" height="112" rx="10" class="drum"/><rect x="${cx - 48}" y="${cy - 62}" width="96" height="14" rx="7" class="drum-l"/><rect x="${cx - 48}" y="${cy - 6}" width="96" height="10" rx="5" class="drum-l"/><rect x="${cx - 48}" y="${cy + 46}" width="96" height="14" rx="7" class="drum-l"/></g>
  ${ks.map((k, i) => { const a = (-90 + i * 72) * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); const s = l(k), w = Math.max(76, tw(s, 8) + 52);
    return `<g class="pop d${i + 2}"><rect x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="19" class="${i === 0 ? 'chip-r' : 'chip-w'}"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="t-s b ${i === 0 ? 'w' : ''}">${String(i + 1).padStart(2, '0')} ${esc(s)}</text></g>`; }).join('')}`;
  },

  'plant-study': () => `
  <g class="pop d1"><rect x="50" y="70" width="350" height="290" rx="16" class="card"/>
  ${[[80, 100, 90, 70], [210, 100, 160, 60], [80, 210, 70, 110], [180, 200, 90, 50], [300, 200, 70, 120], [180, 280, 90, 50]].map(([x, y, w, hh]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8" class="cell"/>`).join('')}</g>
  <path d="M60 340H165V182H392V340" class="dash-r draw d2"/>
  ${[[125, 135], [290, 130], [225, 225], [335, 260]].map(([x, y], i) => `<g class="pop d${3 + i}"><circle cx="${x}" cy="${y}" r="15" class="pin"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="t-s b w">${i + 1}</text></g>`).join('')}
  ${tx(225, 392, 'walk', 't-m', 'middle')}
  <g class="pop d6"><rect x="430" y="110" width="180" height="230" rx="16" class="card"/>
  <rect x="460" y="${300 - 150}" width="46" height="150" rx="8" class="bar-g grow-y d7"/><rect x="532" y="${300 - 100}" width="46" height="100" rx="8" class="bar grow-y d8"/>
  ${tx(483, 324, 'base', 't-xs', 'middle')}${tx(555, 324, 'target', 't-xs', 'middle')}</g>`,

  training: () => `
  <g class="pop d1"><rect x="150" y="56" width="340" height="190" rx="14" class="screen"/><rect x="306" y="246" width="28" height="30" class="hub"/>
  <path d="M190 210L250 160L300 185L360 120L440 150" class="ln-w draw d2"/>${[[250, 160], [300, 185], [360, 120]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" class="dot-w pop d${3 + i}"/>`).join('')}</g>
  ${[0, 1, 2, 3, 4].map((i) => { const x = 130 + i * 95; return `<g class="pop d${3 + i}"><circle cx="${x}" cy="318" r="20" class="${i === 2 ? 'pin' : 'head'}"/><path d="M${x - 34} 380a34 34 0 0 1 68 0" class="${i === 2 ? 'pin' : 'head'}"/></g>`; }).join('')}
  ${chip(40, 70, 'clinic', 6)}${chip(454, 270, 'cert', 7)}`,

  'field-support': () => `
  <path d="M40 300c80-40 120 30 200-10s110-120 200-90 120 30 160 10" class="land"/>
  <path id="route" d="M110 300C190 300 210 170 330 190S470 130 540 120" class="dash-r draw d1"/>
  <g class="pop d2"><path d="M110 298c-20-24-30-38-30-52a30 30 0 0 1 60 0c0 14-10 28-30 52z" class="pin"/><circle cx="110" cy="246" r="10" class="hub-w"/></g>
  <g class="pop d3"><path d="M540 118c-20-24-30-38-30-52a30 30 0 0 1 60 0c0 14-10 28-30 52z" class="head"/><circle cx="540" cy="66" r="10" class="hub-w"/></g>
  ${tx(110, 330, 'branch', 't-m', 'middle')}${tx(540, 150, 'site', 't-m', 'middle')}
  <g class="van"><rect x="-26" y="-16" width="40" height="24" rx="5" class="pin"/><path d="M14-10h8l8 9v9H14z" class="pin"/><circle cx="-14" cy="10" r="6" class="hub"/><circle cx="20" cy="10" r="6" class="hub"/></g>
  ${chip(300, 300, 'commission', 5)}${chip(300, 340, 'trouble', 6)}`,
};

function gear(cx, cy, ro, ri, n) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro, a0 = (i / (n * 2)) * Math.PI * 2, a1 = ((i + 1) / (n * 2)) * Math.PI * 2;
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)}L${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`;
  }
  return d + 'Z';
}

// Returns the SVG for a service, or '' when none is drawn.
module.exports = (slug, label) => scenes[slug]
  ? `<svg class="ill ill-${slug}" viewBox="0 0 640 420" role="img" aria-label="${esc(label)}">${scenes[slug]()}</svg>`
  : '';
