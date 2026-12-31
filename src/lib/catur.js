// "Cara kami bekerja di lapangan": the five C.A.T.U.R. values as one panel of real CPH work photos.
// Each scene is a photo (U has two) on a fixed 4:3 stage with a thin red SVG overlay placed on a detail
// of the photo (coordinates in a 400 x 300 box; the 4:3 stage keeps the crop identical at every width).
// The markup is the final frame. site.js arms the panel (.cw-js), switches scenes and adds .play to
// run a scene's motion once; without JS or with reduced motion the final frame stays.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const company = require('../../data/company.json');
const TAGS = require('../../data/i18n/site.json').about.cwTags;

const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tw = (t) => [...t].reduce((n, ch) => n + (ch.charCodeAt(0) > 0x2e80 ? 12.5 : 6.9), 0);
// A label chip: dark pill with white text, anchored at its left (or right) edge.
const chip = (x, y, key, cls = '', right = false) => {
  const t = L(TAGS[key]); const w = Math.round(tw(t) + 16); const x0 = right ? x - w : x;
  return `<g class="cw-chip ${cls}"><rect x="${x0}" y="${y - 12}" width="${w}" height="22" rx="11"/><text x="${x0 + 8}" y="${y + 4}">${esc(t)}</text></g>`;
};

const SCENES = {
  C: {
    photos: [['field/tyre-tread-depth', { en: 'Checking tread depth on a worn tyre during an inspection', id: 'Pengecekan kedalaman tapak pada ban yang aus saat inspeksi', zh: '巡检时测量磨损轮胎的花纹深度' }]],
    art: () => `<ellipse class="cw-red cw-draw cw-d0" pathLength="1" cx="306" cy="168" rx="52" ry="40"/>
<path class="cw-red cw-draw cw-d1" pathLength="1" d="M336 134L356 82"/>
<circle class="cw-red-fill cw-pop cw-d1" cx="356" cy="82" r="3"/>${chip(388, 66, 'wear', 'cw-pop cw-d2', true)}`,
  },
  A: {
    photos: [['field/tyre-haul-road', { en: 'Loaded dump truck on a dusty mining haul road', id: 'Dump truck bermuatan di jalan hauling tambang yang berdebu', zh: '满载自卸车行驶在扬尘的矿区运输道路上' }]],
    art: () => `<path class="cw-red cw-draw cw-d0" pathLength="1" d="M150 282C200 270 260 268 330 274"/>${chip(250, 252, 'haul', 'cw-pop cw-d0')}
<g class="cw-move"><circle class="cw-red" cx="0" cy="0" r="24"/><circle class="cw-red-fill" cx="0" cy="0" r="3"/></g>${chip(62, 172, 'wheel', 'cw-pop cw-d4')}`,
  },
  T: {
    photos: [['kendari-tire-racks', { en: 'Truck tyres racked in the CPH Kendari warehouse', id: 'Ban truk di rak gudang CPH Kendari', zh: 'CPH 肯达里仓库货架上的卡车轮胎' }]],
    art: () => `<g class="cw-seek"><circle class="cw-red" cx="0" cy="0" r="15"/><circle class="cw-red-fill" cx="0" cy="0" r="3"/></g>
<path class="cw-red cw-draw cw-d2" pathLength="1" d="M70 150H112V100"/>${chip(120, 96, 'stock', 'cw-pop cw-d2')}${chip(120, 122, 'origin', 'cw-pop cw-d3')}${chip(120, 148, 'eta', 'cw-pop cw-d4')}`,
  },
  U: {
    photos: [['field/dual-valve', { en: 'Inspecting the inner valve of a dual truck tyre', id: 'Inspeksi valve ban dual dalam pada truk', zh: '检查卡车内侧双胎气门嘴' }], ['palu-tire-handling', { en: 'Truck tyres prepared on a pallet at the CPH Palu warehouse', id: 'Ban truk disiapkan di atas palet di gudang CPH Palu', zh: 'CPH 帕卢仓库中托盘上备好的卡车轮胎' }]],
    art: () => `<g class="cw-u1"><circle class="cw-red" cx="196" cy="128" r="18"/><path class="cw-red cw-draw cw-d0" pathLength="1" d="M214 132C280 150 340 150 400 146"/>${chip(150, 92, 'finding')}</g>
<g class="cw-u2"><path class="cw-red cw-draw cw-d2" pathLength="1" d="M0 146C40 146 70 150 96 158"/><circle class="cw-red-fill" cx="96" cy="158" r="3"/>${chip(108, 196, 'prep', 'cw-pop cw-d3')}</g>`,
  },
  R: {
    photos: [['field/dual-pressure', { en: 'Checking tyre pressure with a gauge', id: 'Mengecek tekanan angin ban dengan pressure gauge', zh: '用胎压表检查胎压' }]],
    art: () => `<circle class="cw-red cw-draw cw-d0" pathLength="1" cx="164" cy="168" r="44"/><path class="cw-red cw-draw cw-d1" pathLength="1" d="M196 138L222 104"/>${chip(224, 96, 'cond', 'cw-pop cw-d1')}
${chip(388, 40, 'cpk', 'cw-pop cw-d3', true)}`,
  },
};

const values = company.values;
const id = (v) => `cw-${v.letter.toLowerCase()}`;

function block() {
  return h`<div class="cw" data-cw>
  <h3 class="cw-h">${s('about.cwH')}</h3>
  <div class="cw-nav" role="tablist" aria-label="${s('about.cwNav')}">${values.map((v, i) => h`<button type="button" class="cw-tab" role="tab" id="${id(v)}-tab" aria-controls="${id(v)}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}" data-cw-tab="${v.letter}"><b>${v.letter}</b><span>${L(v.name)}</span></button>`)}</div>
  <div class="cw-stage" aria-hidden="true">${values.map((v, i) => {
    const sc = SCENES[v.letter];
    return h`<div class="cw-scene cw-${v.letter}${i ? '' : ' on'}" data-cw-scene="${v.letter}">${sc.photos.map(([src], n) => h`<span class="cw-ph cw-ph${n + 1}">${C.img(src, '', { sizes: '(max-width: 960px) 100vw, 56vw' })}</span>`)}<svg class="cw-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" focusable="false">${raw(sc.art())}</svg></div>`;
  })}</div>
  <div class="cw-panels">${values.map((v, i) => h`<div class="cw-panel" role="tabpanel" id="${id(v)}" aria-labelledby="${id(v)}-tab" data-cw-panel="${v.letter}"${i ? raw(' data-cw-rest') : ''}>
    <h4><b>${v.letter}</b> · ${L(v.name)}</h4>
    <p>${L(v.field)}</p>
    <p class="cw-cap">${SCENES[v.letter].photos.map(([, alt]) => L(alt)).join(' → ')}</p>
  </div>`)}</div>
</div>`;
}

module.exports = { block };
