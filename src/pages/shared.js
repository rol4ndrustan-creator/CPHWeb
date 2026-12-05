// Shared visual pieces: the network map, the inspection record format, equipment category labels.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L } = require('../lib/i18n');

const EQ_CATS = {
  'passenger-car': { en: 'Passenger cars', id: 'Mobil penumpang', zh: '乘用车' },
  pickup: { en: 'Pickup trucks', id: 'Pikap', zh: '皮卡' },
  'light-truck': { en: 'Light trucks', id: 'Truk ringan', zh: '轻型卡车' },
  'heavy-truck': { en: 'Heavy trucks', id: 'Truk berat', zh: '重型卡车' },
  'dump-truck': { en: 'Dump trucks', id: 'Dump truck', zh: '自卸车' },
  'tractor-head': { en: 'Tractor heads', id: 'Tractor head', zh: '牵引车' },
  excavator: { en: 'Excavators', id: 'Ekskavator', zh: '挖掘机' },
  'wheel-loader': { en: 'Wheel loaders', id: 'Wheel loader', zh: '轮式装载机' },
  bulldozer: { en: 'Bulldozers', id: 'Bulldozer', zh: '推土机' },
  'motor-grader': { en: 'Motor graders', id: 'Motor grader', zh: '平地机' },
  forklift: { en: 'Forklifts', id: 'Forklift', zh: '叉车' },
  crane: { en: 'Cranes', id: 'Crane', zh: '起重机' },
  generator: { en: 'Generators', id: 'Genset', zh: '发电机组' },
  industrial: { en: 'Industrial machinery', id: 'Mesin industri', zh: '工业设备' },
};

// Branch positions plotted from city coordinates (no coastline drawn, nothing approximated).
function networkMap(branches) {
  const W = 560; const H = 300; const pad = 40;
  const lngMin = 105.8; const lngMax = 123.4; const latMax = -0.2; const latMin = -6.8;
  const s = Math.min((W - pad * 2) / (lngMax - lngMin), (H - pad * 2) / (latMax - latMin));
  const x = (v) => (pad + (v - lngMin) * s).toFixed(1);
  const y = (v) => (pad + (latMax - v) * s).toFixed(1);
  const hub = branches.find((b) => b.slug === 'makassar');
  const lab = { makassar: [12, 18], kendari: [12, 5], palu: [12, 5], morowali: [12, 5], jakarta: [-4, -14] };
  const t = { en: 'CPH locations plotted by latitude and longitude. Lines show supply from the Makassar head office.', id: 'Lokasi CPH berdasarkan lintang dan bujur. Garis menunjukkan pasokan dari kantor pusat Makassar.', zh: '按经纬度标注的 CPH 网点，连线表示由望加锡总部供货。' };
  return h`<figure class="netmap">
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L(t)}">
    ${[106, 110, 114, 118, 122].map((l) => raw(`<line class="g" x1="${x(l)}" y1="${pad - 14}" x2="${x(l)}" y2="${H - pad + 14}"/><text class="gt" x="${+x(l) + 3}" y="${H - pad + 26}">${l}°E</text>`))}
    ${[-1, -3, -5].map((l) => raw(`<line class="g" x1="${pad - 14}" y1="${y(l)}" x2="${W - pad + 14}" y2="${y(l)}"/><text class="gt" x="${pad - 12}" y="${+y(l) - 5}">${Math.abs(l)}°S</text>`))}
    ${branches.filter((b) => b !== hub).map((b) => raw(`<line class="ln" x1="${x(hub.lng)}" y1="${y(hub.lat)}" x2="${x(b.lng)}" y2="${y(b.lat)}"/>`))}
    ${branches.map((b) => { const [dx, dy] = lab[b.slug]; return raw(`<g class="nd${b === hub ? ' hub' : ''}"><circle cx="${x(b.lng)}" cy="${y(b.lat)}" r="${b === hub ? 7 : 5}"/><text x="${+x(b.lng) + dx}" y="${+y(b.lat) + dy}">${b.city}</text></g>`); })}
  </svg>
  <figcaption>${L(t)}</figcaption>
</figure>`;
}

// Illustrative report format with blank rows; never customer data.
function inspectionSheet() {
  const P = require('../../data/content/pages.json').solutions;
  const cols = { en: ['Unit', 'Position', 'Serial', 'Tread (mm)', 'Pressure (psi)', 'Observation'], id: ['Unit', 'Posisi', 'No. seri', 'Tapak (mm)', 'Tekanan (psi)', 'Temuan'], zh: ['设备', '轮位', '序列号', '花纹深度(mm)', '气压(psi)', '观察'] };
  return h`<figure class="sheet">
  <figcaption><strong>${L(P.sampleH)}</strong><span>${L(P.sampleNote)}</span></figcaption>
  <table><thead><tr>${L(cols).map((c) => h`<th scope="col">${c}</th>`)}</tr></thead>
  <tbody>${[1, 2, 3, 4, 5].map(() => h`<tr>${L(cols).map(() => h`<td></td>`)}</tr>`)}</tbody></table>
</figure>`;
}

module.exports = { networkMap, inspectionSheet, EQ_CATS };
