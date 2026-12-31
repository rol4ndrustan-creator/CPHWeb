// Our own technical drawings (SVG, no makes): power plant hall, excavator, haul truck, tread wear.
// Points are buttons placed over the drawing; a picked point lights up its part and opens its text (data-dw in machines.js).
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const M = require('./machines');
const T = (id, en, zh) => ({ id, en, zh });

const F = (k) => `url(#dw-${k})`;
const grad = (k, ...st) => `<linearGradient id="dw-${k}" x2="0" y2="1">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const DEFS = `<defs>${grad('st', [0, '#E9EDF0'], [.45, '#AEB6BD'], [1, '#6C757D'])}${grad('dk', [0, '#59616A'], [1, '#2B3036'])}${grad('rd', [0, '#E5384F'], [1, '#A10D22'])}${grad('bl', [0, '#7FA3B8'], [1, '#3D5B6D'])}</defs>`;
const r = (x, y, w, hh, f = F('st'), q = 3, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${q}" fill="${f}" ${e}/>`;
const c = (x, y, q, f = F('dk'), e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const p = (d, f = F('st'), e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const ln = (d, col = '#8A939B', w = 3, e = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const ribs = (x, y, w, hh, n, col = 'rgba(12,13,15,.35)') => Array.from({ length: n }, (_, i) => `<path d="M${(x + w * (i + 1) / (n + 1)).toFixed(1)} ${y}v${hh}" stroke="${col}" stroke-width="2"/>`).join('');
const g = (n, body) => `<g class="dw-g" data-g="${n}">${body}</g>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const hall = () => `
${p('M20 110 L480 34 L940 110 V446 H20Z', '#1B1E22')}${ln('M20 110 L480 34 L940 110', '#59616A', 5)}${ln('M40 118V446M250 82V120M480 46V84M710 82V120M920 118V446', '#30353B', 4)}${ln('M40 122H920', '#30353B', 6)}
${r(24, 254, 912, 8, '#3A4047', 0)}${r(24, 440, 912, 10, '#3A4047', 0)}
${g(1, `${r(70, 232, 470, 22, '#2B3036', 2)}${p('M100 188 L150 166 H196 L250 142 H282 V232 H100Z')}${ribs(150, 160, 130, 72, 5)}${r(282, 184, 40, 12, F('dk'), 2)}${r(322, 150, 58, 82, F('rd'), 4)}${ribs(322, 152, 58, 78, 2, 'rgba(0,0,0,.25)')}${r(380, 186, 30, 9, F('dk'), 2)}${r(410, 146, 120, 86, F('bl'), 8)}${ribs(410, 150, 120, 78, 6)}${r(446, 132, 48, 16, F('dk'), 3)}${ln('M120 188V150H96V122', '#AEB6BD', 9)}`)}
${g(2, `${r(600, 232, 300, 22, '#2B3036', 2)}${p('M620 160 L676 176 V222 L620 236Z', F('dk'))}${p('M676 172 H744 L770 156 H812 L846 170 V226 H676Z')}${ribs(690, 174, 120, 50, 6)}${times(4, (i) => r(752 + i * 17, 146 - (i % 2) * 3, 11, 18, F('rd'), 3))}${p('M846 160 L890 140 V232 L846 224Z', F('dk'))}`)}
${g(3, `${r(56, 424, 210, 16, '#2B3036', 2)}${r(66, 352, 118, 72, F('st'), 5)}${times(5, (i) => r(71 + i * 22.5, 334, 17, 22, F('rd'), 3))}${r(66, 384, 118, 5, 'rgba(12,13,15,.3)', 0)}${r(184, 372, 16, 28, F('dk'), 2)}${r(200, 356, 58, 68, F('bl'), 6)}${ribs(200, 358, 58, 64, 3)}${ln('M76 334V306H150', '#AEB6BD', 8)}`)}
${g(4, `${r(300, 424, 180, 16, '#2B3036', 2)}${p('M306 344h20v80h-20z', F('dk'))}${ribs(306, 346, 20, 76, 3)}${r(328, 358, 84, 66, '#D9A62B', 4)}${r(336, 340, 68, 20, F('st'), 3)}${r(328, 392, 84, 4, 'rgba(12,13,15,.3)', 0)}${r(414, 368, 58, 56, F('bl'), 6)}${ribs(414, 370, 58, 52, 3)}`)}
${g(5, `${r(590, 424, 78, 16, '#2B3036', 2)}${r(576, 394, 18, 9, F('dk'), 2)}${p('M594 366h58l10 14v44h-68z')}${c(612, 398, 14)}${c(646, 398, 10)}`)}
${g(6, `${r(700, 384, 86, 56, F('rd'), 4)}${r(712, 352, 24, 34, F('bl'), 4)}${ln('M748 384V362H774V384', '#D5DADF', 5)}${c(762, 350, 10, '#fff')}${ln('M762 350l5-5', '#C8102E', 2)}`)}
${g(7, `${r(816, 392, 104, 34, F('st'), 17)}${ln('M836 426V440M900 426V440', '#8A939B', 6)}${r(828, 360, 40, 32, F('bl'), 5)}${r(876, 366, 30, 26, F('dk'), 4)}${ln('M868 376H876', '#8A939B', 5)}`)}
${g(8, `${r(514, 424, 72, 16, '#2B3036', 2)}${r(520, 376, 56, 48, F('bl'), 7)}${ribs(520, 378, 56, 44, 4)}`)}`;

const excavator = () => `<ellipse cx="330" cy="404" rx="330" ry="14" fill="#000" opacity=".4"/>
${g(2, `${ln('M306 250 C330 130 400 70 486 74', '#C9CFD4', 34)}${ln('M486 74 L640 214', '#C9CFD4', 25)}${ln('M306 250 C330 130 400 70 486 74', '#EEF1F3', 10)}${ln('M486 74 L640 214', '#EEF1F3', 8)}${ln('M286 262 L392 116', '#59616A', 13)}${ln('M340 188 L392 116', '#fff', 5)}${ln('M420 58 L540 96', '#59616A', 11)}${ln('M486 78 L540 96', '#fff', 5)}${ln('M560 118 L662 194', '#59616A', 10)}`)}
${p('M622 200 L664 186 L690 236 C704 286 668 330 604 326 L588 304 C628 296 640 268 622 200Z', F('dk'))}${p('M588 304 l-14 16 32 6z', '#D5DADF')}
${p('M96 210 H330 V300 H110 C92 296 86 280 86 256Z', 'rgba(233,237,240,.26)', 'stroke="#D5DADF" stroke-width="3"')}${p('M86 226 C82 262 90 296 112 300 H142 V210 H100Z', F('dk'))}
${p('M250 132 H314 L330 210 V262 H244 V150Z', 'rgba(127,163,184,.45)', 'stroke="#D5DADF" stroke-width="4"')}${ln('M262 146 H304 L316 204 H262Z', '#D5DADF', 2)}
${g(1, `${r(152, 232, 66, 52, F('rd'), 5)}${times(4, (i) => r(156 + i * 16, 220, 10, 14, F('dk'), 2))}`)}${r(150, 206, 24, 14, '#5FA777', 2)}
${g(2, `${r(222, 268, 18, 24, '#D9A62B', 3)}${ln('M236 276 H300 V232 M300 232 C318 150 392 92 480 88 L610 206', '#F2B134', 4, 'class="dw-flow" stroke-dasharray="9 7"')}`)}
${g(5, r(176, 300, 118, 16, '#D9A62B', 3))}
${r(64, 320, 340, 74, '#24282D', 37, 'stroke="#8A939B" stroke-width="6" stroke-dasharray="15 5"')}
${g(3, `${c(102, 357, 27, F('st'))}${c(102, 357, 11, F('rd'))}`)}${g(6, `${c(366, 357, 25, F('st'))}${c(366, 357, 9, '#59616A')}${[152, 194, 236, 278, 320].map((x) => c(x, 378, 11, F('st'))).join('')}${[190, 280].map((x) => c(x, 336, 8, F('st'))).join('')}`)}
${g(4, [[306, 250], [486, 76], [640, 212], [392, 116]].map(([x, y]) => c(x, y, 9, '#C8102E', 'stroke="#fff" stroke-width="3"')).join(''))}
${ln('M170 246 L132 182', '#fff', 1.5)}${ln('M268 308H436', '#fff', 1.5)}`;

const wheel = (x, y, q) => c(x, y, q, '#1C1F23', 'stroke="#59616A" stroke-width="4"') + times(20, (i) => `<path d="M${x} ${y - q - 1}v9" stroke="#8A939B" stroke-width="4" transform="rotate(${i * 18} ${x} ${y})"/>`) + c(x, y, q * .58, F('st')) + c(x, y, q * .24) + times(8, (i) => `<circle cx="${x}" cy="${y - q * .4}" r="${(q * .06).toFixed(1)}" fill="#2B3036" transform="rotate(${i * 45} ${x} ${y})"/>`);
const truck = () => `${g(6, `${p('M0 372 C160 364 300 378 460 368 C600 360 700 372 760 368 V430 H0Z', '#3A3530')}${[[60, 384], [210, 392], [330, 382], [470, 392], [600, 384], [700, 394]].map(([x, y]) => p(`M${x} ${y}l10-10 14 3 6 11z`, '#7A716A')).join('')}`)}
${p('M28 122 H350 L372 250 H74Z', F('rd'))}${ribs(70, 128, 280, 118, 6, 'rgba(0,0,0,.28)')}${p('M28 122 H350 L346 108 H20Z', '#E5384F')}${r(60, 262, 470, 20, F('dk'), 2)}
${p('M392 142 H468 C484 142 492 152 498 168 L514 216 V286 H392Z')}${p('M432 156 H466 C476 156 480 162 484 174 L496 212 H432Z', '#4F6E80')}${r(500, 252, 24, 34, F('dk'), 3)}${r(404, 226, 14, 4, '#2B3036', 1)}
${g(5, wheel(126, 322, 48) + wheel(234, 322, 48))}${wheel(450, 322, 48)}
<path d="M476 300 L560 190" stroke="#fff" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="640" cy="172" r="112" fill="#15171A" stroke="#fff" stroke-width="2"/>${wheel(640, 172, 94)}`;

// at: position of the button in drawing units; tx: label drawn inside the picture on wide screens (x, y, anchor).
const ART = {
  hall: { w: 960, h: 470, draw: hall, alt: T('Gambar ruang pembangkit listrik: turbin, mesin gas, genset, gearbox, motor, unit hidrolik dan kompresor', 'Drawing of a power plant hall: turbines, gas engine, genset, gearbox, motor, hydraulic unit and compressor', '电厂厂房示意图：汽轮机、燃气轮机、燃气发动机、柴油机组、齿轮箱、电机、液压站和空压机'),
    pts: [
      [T('Turbin uap dan air', 'Steam and hydro turbine', '汽轮机和水轮机'), [214, 196], [304, 248]], [T('Turbin gas', 'Gas turbine', '燃气轮机'), [756, 200], [756, 248]], [T('Mesin gas', 'Gas engine', '燃气发动机'), [124, 402], [226, 346]], [T('Genset diesel', 'Diesel genset', '柴油机组'), [372, 408], [386, 330]],
      [T('Gearbox', 'Gearbox', '齿轮箱'), [630, 398], [634, 356]], [T('Hidrolik', 'Hydraulics', '液压'), [743, 414], [743, 334]], [T('Kompresor udara', 'Air compressor', '空压机'), [868, 410], [862, 350]], [T('Motor', 'Motor', '电机'), [548, 400], [548, 366]]] },
  excavator: { w: 760, h: 430, draw: excavator, alt: T('Gambar ekskavator dengan enam titik pelumasan', 'Drawing of an excavator with six lubrication points', '挖掘机示意图，标出六个润滑点'),
    pts: [
      [T('Mesin', 'Engine', '发动机'), [186, 258], [120, 176, 'end']], [T('Hidrolik', 'Hydraulics', '液压系统'), [430, 96], [440, 44]], [T('Swing dan final drive', 'Swing and final drives', '回转与终传动'), [102, 357], [102, 420]], [T('Pin bucket dan boom', 'Bucket and boom pins', '铲斗与动臂销轴'), [640, 212], [752, 172, 'end']], [T('Bearing swing', 'Swing bearing', '回转支承'), [250, 308], [444, 313, 'start']], [T('Track roller dan idler', 'Track rollers and idlers', '支重轮与引导轮'), [236, 378], [280, 420]]] },
  truck: { w: 760, h: 430, draw: truck, alt: T('Gambar dump truck dengan enam hal yang diperiksa pada ban', 'Drawing of a dump truck with the six tire checks', '自卸车示意图，标出六项轮胎检查'),
    pts: [
      [T('Kedalaman tapak', 'Tread depth', '花纹深度'), [574, 106]], [T('Tekanan angin', 'Pressure', '气压'), [640, 78]], [T('Sobekan dan chipping', 'Cuts and chipping', '割伤与崩块'), [706, 106]], [T('Pelek dan tutup pentil', 'Rim and valve cap', '轮辋与气门帽'), [640, 226]], [T('Ban dual dalam', 'Inner dual tire', '双胎内侧'), [180, 322]], [T('Jalan hauling', 'Haul road', '运输道路'), [330, 398]]] },
};
const cap = (key, i) => L(ART[key].pts[i][0]);
const svg = (key) => { const a = ART[key]; const text = a.pts.map(([t, , x]) => (x ? `<text class="dw-t" x="${x[0]}" y="${x[1]}" text-anchor="${x[2] || 'middle'}">${L(t)}</text>` : '')).join('');
  return raw(`<svg viewBox="0 0 ${a.w} ${a.h}" role="img" aria-label="${L(a.alt)}">${DEFS}${a.draw()}${text}</svg>`); };
const pic = (key, id) => { const a = ART[key]; return h`<div class="dw-pic" style="--ar:${(a.w / a.h).toFixed(3)}" data-on="1">${svg(key)}${a.pts.map(([t, [x, y]], i) => h`<button type="button" class="sg-dot" data-pt="${i + 1}" aria-controls="${id}-${i + 1}" aria-pressed="${String(!i)}" style="left:${(x / a.w * 100).toFixed(2)}%;top:${(y / a.h * 100).toFixed(2)}%"><i>${i + 1}</i><b class="sr-only">${L(t)}</b></button>`)}</div>`; };

// Drawing beside the text of a service: six points, each with a value and one line of detail.
// rows: [value, detail (html)] in the order of the points.
function figure(key, id, label, rows, note) {
  return h`<div class="dw" data-dw role="group" aria-label="${label}">${pic(key, id)}
  <ul class="dw-c">${rows.map(([val], i) => h`<li><button type="button" data-pt="${i + 1}" aria-controls="${id}-${i + 1}" aria-pressed="${String(!i)}"><i>${i + 1}</i><span><b>${cap(key, i)}</b><small>${val}</small></span></button></li>`)}</ul>
  <div class="dw-d">${rows.map(([, text], i) => h`<p class="pp-t${i ? '' : ' on'}" id="${id}-${i + 1}"><b class="dw-nj">${i + 1}. ${cap(key, i)}: </b>${text}</p>`)}</div>
  <p class="dw-n">${note}</p></div>`;
}
const NOTE = { lube: T('Ilustrasi. Grade akhir mengikuti manual unit.', 'Illustration. The unit manual sets the final grade.', '示意图。最终牌号以设备手册为准。'), tire: T('Ilustrasi titik periksa. Cakupan inspeksi disepakati per site.', 'Illustration of the checks. The scope is agreed per site.', '检查点示意图，检查范围按现场约定。') };
// Excavator: grades and products come from data/machines.json.
function lubePoints() {
  const e = M.bySlug('excavator'); const pick = [0, 2, 3, 4, 5, 6].map((i) => e.points[i]);
  return figure('excavator', 'lb', L(ART.excavator.alt), pick.map((x) => { const pr = M.product(x.product); return [L(x.grade), pr ? h`${L(x.why)}. <a href="${C.productUrl(pr)}">${C.fullName(pr)}</a>` : h`${L(x.why)}.`]; }), L(NOTE.lube));
}
const CHECKS = [
  [T('Gauge digital', 'Digital gauge', '数显深度尺'), T('Diukur di titik yang sama setiap kali, supaya keausan bisa dibandingkan.', 'Measured at the same points every time, so wear can be compared.', '每次在相同位置测量，便于比较磨耗。')],
  [T('Gauge terkalibrasi', 'Calibrated gauge', '校准气压表'), T('Diukur saat ban dingin, sebelum shift pertama.', 'Measured cold, before the first shift.', '在首班前冷态测量。')],
  [T('Difoto per ban', 'Photo of each tire', '逐胎拍照'), T('Foto disimpan bersama nomor seri ban.', 'Photos are kept with the tire serial number.', '照片与轮胎序列号一起存档。')],
  [T('Bengkok atau hilang', 'Bent or missing', '变形或缺失'), T('Pelek bengkok dan tutup pentil yang hilang dicatat di daftar tindakan.', 'Bent rims and missing valve caps go on the action list.', '变形的轮辋和缺失的气门帽列入措施清单。')],
  [T('Ikut diukur', 'Measured too', '同样测量'), T('Ban dalam pada roda ganda ikut dicek, karena sulit terlihat dari luar.', 'The inner tire of a dual pair is checked too, because it is hard to see from outside.', '双胎内侧轮胎从外面不易看到，也会检查。')],
  [T('Disusuri', 'Driven', '沿线查看'), T('Kami menyusuri jalan hauling untuk melihat apa yang merusak ban.', 'We drive the haul road to see what damages the tires.', '我们沿运输道路查看是什么损伤了轮胎。')],
];
const tirePoints = () => figure('truck', 'tr', L(ART.truck.alt), CHECKS.map(([a, b]) => [L(a), L(b)]), L(NOTE.tire));

// ---- figures for the guides ----
const tread = (dep, marks) => { const b = 124; const top = b - 26 - dep; return raw(`<svg viewBox="0 0 240 146" aria-hidden="true">${p(`M0 ${top + 14} Q0 ${top} 14 ${top} H226 Q240 ${top} 240 ${top + 14} V${b} H0Z`, '#2B3036')}${[42, 98, 154, 210].map((x) => `<rect x="${x - 11}" y="${top - 1}" width="22" height="${dep + 1}" fill="#fff"/><rect x="${x - 11}" y="${b - 38}" width="22" height="12" fill="#C8102E"/>`).join('')}<rect y="${b}" width="240" height="14" fill="#8A939B"/><rect y="${b + 14}" width="240" height="5" fill="#59616A"/>${marks ? [42, 98, 154].map((x, i) => `<path d="M${x} 20V84" stroke="#C8102E" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${x}" cy="13" r="12" fill="#fff" stroke="#C8102E" stroke-width="2"/><text x="${x}" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="#0C0D0F">${i + 1}</text>`).join('') : ''}</svg>`); };
const WEAR = { h: T('Kapan ban perlu diganti', 'When a tire needs replacing', '何时需要更换轮胎'), key: T('Indikator keausan (TWI) di dasar alur. Ukur kedalaman di tiga titik yang sama.', 'Wear indicator (TWI) at the bottom of the groove. Measure depth at the same three points.', '沟底的磨耗标记（TWI）。在相同的三个位置测量深度。'), note: T('Ilustrasi penampang tapak. Batas lepas mengikuti aturan site dan pabrikan ban.', 'Drawing of a tread section. The removal limit follows the site rules and the tire maker.', '胎面断面示意图。拆胎限值以现场规定和轮胎制造商为准。'),
  st: [['ok', 62, 'check', T('Baik', 'Good', '良好'), T('Alur masih jauh di atas indikator keausan.', 'The groove is well above the wear indicator.', '花纹远高于磨耗标记。')], ['watch', 28, 'alert', T('Pantau', 'Watch', '关注'), T('Alur mendekati indikator. Jadwalkan ban pengganti.', 'The groove is close to the indicator. Plan the replacement.', '花纹接近标记，请安排更换。')], ['out', 12, 'close', T('Ganti', 'Replace', '更换'), T('Tapak sudah rata dengan indikator.', 'The tread is level with the indicator.', '胎面已与标记齐平。')]] };
const SIGN = { ok: '✓', watch: '!', out: '×' };
const wear = (intro) => h`<section class="fg"><h2>${L(WEAR.h)}</h2><p class="fg-k"><i></i>${L(WEAR.key)}</p><ul class="fg-w">${WEAR.st.map(([k, d, , a, b], i) => h`<li class="${k}">${tread(d, !i)}<div><b><i aria-hidden="true">${SIGN[k]}</i>${L(a)}</b><span>${L(b)}</span></div></li>`)}</ul><p class="fg-n">${L(WEAR.note)}</p>${intro}</section>`;

const num = (v, d = 0) => v.toLocaleString({ id: 'id-ID', en: 'en-US', zh: 'zh-CN' }[ctx.lang] || 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const COST = { h: T('Ban B lebih mahal, tetapi lebih hemat', 'Tire B costs more to buy and less to run', '轮胎 B 购价更高，但使用成本更低'), a: T('Ban A', 'Tire A', '轮胎 A'), b: T('Ban B', 'Tire B', '轮胎 B'), note: T('Contoh ini memakai angka indeks, bukan harga CPH.', 'This example uses index figures, not CPH prices.', '本例使用指数，并非 CPH 价格。') };
const cost = (intro, after) => { const row = (t, a, b, f, n) => h`<li><h3>${L(t)}</h3>${[['a', a], ['b', b]].map(([k, v]) => h`<p class="${k}"><span>${L(COST[k])}</span><i style="--w:${(v / Math.max(a, b) * 100).toFixed(0)}%"></i><b>${f(v)}</b></p>`)}<small>${L(n)}</small></li>`;
  return h`<section class="fg"><h2>${L(COST.h)}</h2>${intro}<ul class="fg-c">
  ${row(T('Harga beli (indeks)', 'Purchase price (index)', '购价（指数）'), 100, 130, (v) => num(v), T('Ban B lebih mahal saat dibeli', 'Tire B costs more to buy', '轮胎 B 购价更高'))}
  ${row(T('Jarak pakai', 'Distance covered', '行驶里程'), 50000, 80000, (v) => `${num(v)} km`, T('Ban B bertahan lebih jauh', 'Tire B lasts longer', '轮胎 B 跑得更远'))}
  ${row(T('Biaya per 1.000 km', 'Cost per 1,000 km', '每 1,000 公里成本'), 100 / 50, 130 / 80, (v) => num(v, 1), T('Ban B lebih murah saat dipakai', 'Tire B costs less to run', '轮胎 B 使用成本更低'))}</ul>
  <p class="fg-n">${L(COST.note)}</p>${after}</section>`; };
const API = { h: T('Tangga kategori API untuk mesin diesel', 'The API category ladder for diesel engines', '柴油机油 API 等级阶梯'), up: T('CK-4 dapat dipakai bila manual meminta salah satu kategori ini', 'CK-4 can be used where the manual asks for any of these', '手册要求以下任一等级时，均可使用 CK-4'), note: T('Kategori lama tidak menggantikan yang baru. Manual unit tetap menentukan.', 'An older category does not replace a newer one. The unit manual still decides.', '旧等级不能替代新等级，仍以设备手册为准。') };
const ladder = () => h`<section class="fg"><h2>${L(API.h)}</h2><p class="fg-up">${L(API.up)}</p><ol class="fg-l">${['CH-4', 'CI-4', 'CI-4 PLUS', 'CJ-4', 'CK-4'].map((x, i) => h`<li style="--s:${i}"><b>${x}</b></li>`)}</ol><p class="fg-n">${L(API.note)}</p></section>`;

module.exports = { ART, cap, pic, lubePoints, tirePoints, wear, cost, ladder };
