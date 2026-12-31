// Shared visual pieces: the network map and equipment category labels.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s } = require('../lib/i18n');
const geo = require('../lib/geo');
const C = require('../lib/components');

const EQ_CATS = {
  'passenger-car': { en: 'Passenger cars', id: 'Mobil penumpang', zh: '乘用车' },
  pickup: { en: 'Pickup trucks', id: 'Pick-up', zh: '皮卡' },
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

// Markets served by delivery, not branches. Plotted at the provincial capital.
const SERVED = [
  { name: 'Sulawesi Utara', lat: 1.47, lng: 124.84 },
  { name: 'Gorontalo', lat: 0.54, lng: 123.06 },
  { name: 'Sulawesi Barat', lat: -2.68, lng: 118.89 },
  { name: 'Maluku Utara', lat: 0.79, lng: 127.38 },
  { name: 'Maluku', lat: -3.69, lng: 128.18 },
];

// Network map: Natural Earth coastlines, branch pins, delivery lines from Makassar.
// `view` sets another crop of the map; `still` gives a picture without controls or caption (home).
function networkMap(branches, { id = 'map', view = '', still = false } = {}) {
  const { VIEW, X, Y } = geo;
  const hub = branches.find((b) => b.slug === 'makassar');
  const lab = { makassar: [-14, 26, 'end'], kendari: [14, 5, 'start'], palu: [-14, 5, 'end'], morowali: [14, 5, 'start'], jakarta: [0, -18, 'middle'] };
  const cap = { en: 'Branches and warehouses (pins) and markets served by delivery (outlined). Coastlines: Natural Earth.', id: 'Cabang dan gudang (pin) serta wilayah yang dilayani via pengiriman (garis putus). Garis pantai: Natural Earth.', zh: '图钉为分公司及仓库，虚线框为配送覆盖区域。海岸线：Natural Earth。' };
  const curve = (b) => { const x1 = X(hub.lng); const y1 = Y(hub.lat); const x2 = X(b.lng); const y2 = Y(b.lat); const mx = (x1 + x2) / 2; const my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.18 - 20; return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`; };
  return h`<figure class="map" data-map="${id}">
  <svg viewBox="${view || `0 0 ${VIEW.w} ${VIEW.h}`}"${view ? raw(' preserveAspectRatio="xMidYMid slice"') : ''}${still ? raw(' aria-hidden="true"') : raw(` role="group" aria-labelledby="${id}-cap"`)}>
    ${[106, 110, 114, 118, 122, 126, 130].map((l) => raw(`<line class="grid" x1="${X(l).toFixed(1)}" y1="0" x2="${X(l).toFixed(1)}" y2="${VIEW.h}"/><text class="gt" x="${(X(l) + 4).toFixed(1)}" y="${VIEW.h - 6}">${l}°E</text>`))}
    ${[2, 0, -2, -4, -6, -8].map((l) => raw(`<line class="grid" x1="0" y1="${Y(l).toFixed(1)}" x2="${VIEW.w}" y2="${Y(l).toFixed(1)}"/><text class="gt" x="4" y="${(Y(l) - 4).toFixed(1)}">${l === 0 ? '0°' : `${Math.abs(l)}°${l > 0 ? 'N' : 'S'}`}</text>`))}
    <g>${geo.land().map((p) => raw(`<path class="land${p.home ? ' home' : ''}" d="${p.d}"/>`))}</g>
    ${SERVED.map((m) => raw(`<g><rect class="served" x="${(X(m.lng) - 5).toFixed(1)}" y="${(Y(m.lat) - 5).toFixed(1)}" width="10" height="10" transform="rotate(45 ${X(m.lng).toFixed(1)} ${Y(m.lat).toFixed(1)})"/><text class="served-t" x="${(X(m.lng) + 10).toFixed(1)}" y="${(Y(m.lat) + 3).toFixed(1)}">${m.name}</text></g>`))}
    ${branches.filter((b) => b !== hub).map((b) => raw(`<path class="ln" d="${curve(b)}"/>`))}
    ${branches.map((b) => { const [dx, dy, an] = lab[b.slug] || [12, 5, 'start']; const x = X(b.lng).toFixed(1); const y = Y(b.lat).toFixed(1); return raw(`<g class="pin${b === hub ? ' hub' : ''}" data-pin="${b.slug}"${still ? '' : ` tabindex="0" role="button" aria-label="${b.city}"`}><circle class="pulse" cx="${x}" cy="${y}" r="9"/><circle class="dot" cx="${x}" cy="${y}" r="7"/><text x="${(+x + dx).toFixed(1)}" y="${(+y + dy).toFixed(1)}" text-anchor="${an}">${b.city}</text></g>`); })}
  </svg>
  ${still ? '' : h`<figcaption id="${id}-cap">${L(cap)}</figcaption>`}
</figure>`;
}

// Sub-navigation for the About section. Links to sibling pages jump to the bar, so switching feels like tabs.
const subnav = (cur) => h`<nav class="subnav" id="sub" aria-label="${s('nav.about')}"><div class="wrap"><ul>
  ${[['about/', s('nav.profile')], ['about/network/', s('nav.network')], ['about/customers/', s('nav.customers')], ['about/awards/', s('nav.awards')]].map(([href, label]) => h`<li><a href="${ctx.url(href)}${href === cur ? '' : '#sub'}"${href === cur ? raw(' aria-current="page"') : ''}>${label}</a></li>`)}
</ul></div></nav>`;

// Sub-navigation for the Partnership section (shops, workshops, brand guides).
const partnersSubnav = (cur) => h`<nav class="subnav" id="sub" aria-label="${s('nav.partners')}"><div class="wrap"><ul>
  ${[['about/retail/', s('nav.retail')], ...(require('./retail').hasFinder() ? [['about/retail/find-by-car/', s('nav.findCarShort')]] : []), ['resources/', s('nav.productGuides')], ['about/workshop/', s('nav.workshop')]].map(([href, label]) => h`<li><a href="${ctx.url(href)}${href === cur ? '' : href.split('/').length > 3 ? '' : '#sub'}"${href === cur ? raw(' aria-current="page"') : ''}>${label}</a></li>`)}
</ul></div></nav>`;

const figures = (list) => h`<ul class="nx-k">${list.map(([n, l, href]) => h`<li>${href ? h`<a href="${ctx.url(href)}"><b>${n}</b><span>${l}</span></a>` : h`<b>${n}</b><span>${l}</span>`}</li>`)}</ul>`;
// Slim page head: breadcrumb, title, one line and up to four figures.
const slimHead = (cr, h1, lead, figs = [], photo = null) => h`<header class="ph nx-ph${photo ? ' has-bg' : ''}">${photo ? h`<div class="ph-bg">${C.img(photo, '', { eager: true, sizes: '100vw' })}</div>` : ''}<div class="wrap">
  ${C.crumbs(cr)}
  <div class="nx-hd"><div><h1>${h1}</h1><p class="lede">${lead}</p></div>${figs.length ? figures(figs) : ''}</div>
</div></header>`;

// A row of buttons, each opens one block below it (data-mr in site.js). Items: [id, title, content, dark].
const moreRow = (items, links = []) => h`<div class="in-more" data-mr>
  <ul class="mr-b">${items.map(([id, title]) => h`<li><button type="button" aria-expanded="false" aria-controls="${id}"><span class="tc">${title}</span>${C.icon('plus')}</button></li>`)}${links.map(([href, title]) => h`<li><a href="${href}"><span class="tc">${title}</span>${C.icon('arrow')}</a></li>`)}</ul>
  ${items.map(([id, title, content]) => h`<div class="mr-p" id="${id}"><h2>${title}</h2>${content}</div>`)}
</div>`;

module.exports = { networkMap, EQ_CATS, SERVED, subnav, partnersSubnav, figures, slimHead, moreRow };
