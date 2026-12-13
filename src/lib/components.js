// Reusable view pieces. All return Raw HTML via h``.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, t, s } = require('./i18n');
const wa = require('./wa');
const brands = require('../../data/brands.json');
const categories = require('../../data/categories.json');

const brandName = (slug) => (brands.find((b) => b.slug === slug) || { name: slug }).name;
// "Mobil DTE 10" already carries its brand; "Hankook AH35" needs it added.
const fullName = (p) => { const b = brandName(p.brand); return p.model.startsWith(b) ? p.model : `${b} ${p.model}`; };
const groupName = (p) => {
  const c = categories.find((x) => x.slug === p.category);
  const g = c && c.groups.find((x) => x.key === p.group);
  return g ? L(g.name) : '';
};

// ---- Icons: one stroke family, 24px grid ----
const P = {
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"/>',
  battery: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M7 4.5v2.5M17 4.5v2.5M6 13.5h3.5M14.5 13.5H18M16.25 11.75v3.5"/>',
  car: '<path d="M3 16.5v-3.2l2-4.6A2 2 0 0 1 6.8 7.5h10.4a2 2 0 0 1 1.8 1.2l2 4.6v3.2"/><path d="M3 13.5h18M2.5 16.5h19"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  moto: '<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M5.5 16.5l4-6h5l4 6M9.5 10.5L8 7.5H5.5M14.5 10.5l1.5-3h2.5"/>',
  truck: '<path d="M2.5 7h11v9h-11z"/><path d="M13.5 10h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
  factory: '<path d="M3 20V10l5 3V10l5 3V6h3l1 14z"/><path d="M3 20h18"/>',
  flame: '<path d="M12 21c4 0 6.5-2.6 6.5-6.2 0-3.4-2.5-5.4-3.6-8.8-1.6 1.7-2.4 3.2-2.5 5-1.3-.8-2-2.2-2.1-4C7.6 9 5.5 11.6 5.5 14.8 5.5 18.4 8 21 12 21z"/>',
  bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  drop: '<path d="M12 3.5s6 6.4 6 10.8a6 6 0 01-12 0C6 9.9 12 3.5 12 3.5z"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/>',
  thermo: '<path d="M10 4.5a2 2 0 014 0v9.3a4 4 0 11-4 0z"/><path d="M12 9v7"/>',
  gauge: '<path d="M4 16a8 8 0 1116 0"/><path d="M12 16l4-5"/><path d="M4 16h2M18 16h2"/>',
  flask: '<path d="M9.5 3.5h5M10.5 3.5v6L5 19.5h14l-5.5-10v-6"/><path d="M7.5 15h9"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 005 5L13 18a2.1 2.1 0 01-3-3l6.5-6.5a4 4 0 00-2-2z"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15.5 5.5a3.2 3.2 0 010 6M18 14.4c1.8.8 3 2.6 3 5.6"/>',
  clipboard: '<path d="M8 4.5H6v16h12v-16h-2"/><path d="M8.5 3h7v3h-7z"/><path d="M9 11h6M9 15h4"/>',
  box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
  route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 000-6H9a3 3 0 010-6h6.8"/>',
  leaf: '<path d="M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-14 15"/><path d="M5 19l7-7"/>',
  anchor: '<circle cx="12" cy="5.5" r="2"/><path d="M12 7.5V21M8 11h8M4.5 14.5a7.5 7.5 0 0015 0"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>',
  mountain: '<path d="M2.5 19.5l6.5-11 4 6.5 2.5-3.5 6 8z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  camera: '<path d="M4 7.5h3.5L9 5h6l1.5 2.5H20v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  tyre: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  wash: '<path d="M7 3s-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6zM17 9s-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6zM6 21h12"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>',
  wave: '<path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 3.5-2 5-1"/><path d="M2 17c2.5-4 5-4 7.5 0s5 4 7.5 0 3.5-2 5-1" opacity=".5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.2"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  print: '<path d="M7 9V4h10v5"/><path d="M5 9h14v8h-3v3H8v-3H5z"/>',
  mail: '<path d="M3.5 6.5h17v11h-17z"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>',
};
const icon = (name, cls = '') => raw(`<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`);

// ---- Buttons and links ----
const btn = (label, href, kind = 'primary', ic = null, attrs = '') => h`<a class="btn btn-${kind}" href="${href}"${raw(attrs)}>${ic ? icon(ic) : ''}<span>${label}</span></a>`;
const waBtn = (label, href, kind = 'wa', extra = '') => h`<a class="btn btn-${kind}" href="${href}" target="_blank" rel="noopener" data-wa${raw(extra)}>${icon('chat')}<span>${label}</span></a>`;

// ---- Images ----
// Photos with an -800 variant get a srcset, so phones download the smaller file.
const fs = require('fs');
const path = require('path');
const IMG_DIR = path.join(__dirname, '../assets/img/');
// Shop product photos: a clean single-product cut-out in img/retail/cards/ replaces the original where one exists.
const cutout = (name) => (name.startsWith('retail/') && !name.startsWith('retail/cards/') && fs.existsSync(`${IMG_DIR}retail/cards/${name.slice(7)}.webp`) ? `retail/cards/${name.slice(7)}` : name);
const img = (name, alt, opts = {}) => {
  name = cutout(name);
  const file = name + (name.includes('.') ? '' : '.webp');
  const small = file.replace(/\.webp$/, '-800.webp');
  const set = file !== small && fs.existsSync(IMG_DIR + small) ? raw(` srcset="${ctx.asset('img/' + small)} 800w, ${ctx.asset('img/' + file)} 1600w" sizes="${opts.sizes || '(max-width: 960px) 100vw, 50vw'}"`) : '';
  return h`<img src="${ctx.asset('img/' + file)}"${set} alt="${alt}"${raw(opts.eager ? ' fetchpriority="high"' : ' loading="lazy"')} decoding="async"${opts.cls ? h` class="${opts.cls}"` : ''}${opts.w ? h` width="${opts.w}" height="${opts.h}"` : ''}>`;
};

// Product visual: catalogue cut-out on a light plate. Products without an image show a labelled plate.
const productAlt = (p) => `${fullName(p)}, ${L(p.label)}`;
const productVisual = (p, size = 'card') => (p.image
  ? img(p.image.src, productAlt(p), { ...(size === 'large' ? { eager: true } : {}), ...(p.image.photo ? { cls: 'is-photo' } : {}) })
  : ['lubricants', 'grease'].includes(p.category) ? packPlate(p)
  : h`<span class="pv-plate" role="img" aria-label="${fullName(p)}">${brandName(p.brand)}</span>`);

// Drawn, unbranded pail for oils without a pack shot on file: shows the product name, not a label.
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const packPlate = (p) => {
  const words = p.model.replace(/^Mobil(?=\s)/, '').trim().split(/\s+/);
  const lines = []; words.forEach((w) => { const l = lines[lines.length - 1]; if (l && (l + ' ' + w).length <= 12) lines[lines.length - 1] = l + ' ' + w; else lines.push(w); });
  const txt = lines.slice(0, 3).map((l, i) => `<text x="100" y="${128 + i * 17 - (Math.min(lines.length, 3) - 1) * 8}" text-anchor="middle">${esc(l)}</text>`).join('');
  return h`<span class="pv-pack" role="img" aria-label="${fullName(p)}">${raw(`<svg viewBox="0 0 200 220" aria-hidden="true"><path d="M48 52 Q100 6 152 52" fill="none" stroke="#3a3b3e" stroke-width="5"/><path d="M34 56h132l-9 150H43z" fill="#EDEDE9" stroke="#3a3b3e" stroke-width="3"/><rect x="28" y="46" width="144" height="16" rx="4" fill="#2a2b2e"/><path d="M38 80h124" stroke="#3a3b3e" stroke-width="2" opacity=".3"/><rect x="50" y="94" width="100" height="78" rx="4" fill="#fff" stroke="#d9d9d4"/><rect x="50" y="94" width="100" height="10" rx="4" fill="#C8102E"/><g font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="700" font-size="13" fill="#0C0D0F">${txt}</g></svg>`)}<span class="pv-note">${s('common.packIllu')}</span></span>`;
};

const productUrl = (p, lang) => ctx.url(`products/${p.category}/${p.slug}/`, lang);

const specValue = (s) => {
  const k = `v.${s.value}`;
  try { return t(k); } catch (e) { return s.value; }
};

// Product card. data-* attributes feed the client-side filter.
const productCard = (p, { filterData = false } = {}) => {
  const path = `products/${p.category}/${p.slug}/`;
  const key = p.specs.slice(0, 2);
  const fd = filterData ? raw(` data-category="${p.category}" data-f='${JSON.stringify({ brand: [p.brand], industry: p.industries, category: [p.category], ...Object.fromEntries(Object.entries(p.facets).filter(([, v]) => v).map(([k, v]) => [k, [v]])) }).replace(/'/g, '&#39;')}' data-text="${[p.model, brandName(p.brand), L(p.label), groupName(p), ...(p.sizes || [])].join(' ').toLowerCase().replace(/"/g, '')}"`) : '';
  return h`<article class="pc"${fd}>
  <div class="pc-media">${productVisual(p)}</div>
  <div class="pc-body">
    <p class="pc-brand">${brandName(p.brand)} · ${groupName(p)}</p>
    <h3 class="pc-title"><a href="${productUrl(p)}">${p.model}</a></h3>
    <p class="pc-app">${L(p.label)}</p>
    ${key.length ? h`<dl class="pc-specs">${key.map((x) => h`<div><dt>${t('spec.' + x.key)}</dt><dd>${specValue(x)}</dd></div>`)}</dl>` : ''}
  </div>
  <div class="pc-act">
    <a class="btn btn-line btn-sm" href="${productUrl(p)}"><span>${t('btn.details')}</span></a>
    <a class="btn btn-wa btn-sm btn-icon" href="${wa.msg.product(p, brandName(p.brand), path)}" target="_blank" rel="noopener" data-wa aria-label="WhatsApp: ${fullName(p)}">${icon('chat')}</a>
  </div>
</article>`;
};

const crumbs = (items) => h`<nav class="crumbs" aria-label="Breadcrumb"><ol>
  <li><a href="${ctx.url('')}">${t('nav.home')}</a></li>
  ${items.map((c, i) => (i === items.length - 1 ? h`<li aria-current="page">${c.label}</li>` : h`<li><a href="${ctx.url(c.href)}">${c.label}</a></li>`))}
</ol></nav>`;

// ---- Freely licensed photos (data/photos.json): source, author and licence travel with the image ----
const PHOTOS = require('../../data/photos.json');
const stock = (key) => PHOTOS[key] || null;
const credit = (ph, cls = '') => ph ? h`<a class="credit ${cls}" href="${ph.page}" target="_blank" rel="noopener license">${s('common.photoBy')}: ${ph.author} · ${ph.license}</a>` : '';

const pageHead = ({ crumbs: cr, h1, lead, photo, actions, cls = '', photoCredit = null }) => h`<header class="ph ${cls}">
  ${photo ? h`<div class="ph-bg" data-parallax>${img(photo, '', { eager: true, sizes: '100vw' })}</div>` : ''}
  <div class="wrap">
    ${cr ? crumbs(cr) : ''}
    <h1 class="rise">${h1}</h1>
    ${lead ? h`<p class="lede rise rise-d1">${lead}</p>` : ''}
    ${actions ? h`<div class="actions rise rise-d2">${actions}</div>` : ''}
  </div>
  ${credit(photoCredit, 'credit-ph')}
</header>`;

const sectionHead = (title, lead, link, idx, hid) => h`<div class="sh sh-split">
  <div>${idx ? h`<p class="idx rv">${idx}</p>` : ''}<h2 class="rv"${hid ? raw(` id="${hid}"`) : ''}>${title}</h2></div>
  <div>${lead ? h`<p class="lede rv rv-d1">${lead}</p>` : ''}
  ${link ? h`<p style="margin:20px 0 0"><a class="link" href="${link.href}">${link.label}${icon('arrow')}</a></p>` : ''}</div>
</div>`;

// Folded block for secondary content: a heading row that opens the rest. Keeps pages to one screen per idea.
const fold = (title, lead, content, { open = false, id = '' } = {}) => h`<details class="fold"${id ? raw(` id="${id}"`) : ''}${open ? raw(' open') : ''}>
  <summary><span class="fold-t"><h2>${title}</h2>${lead ? h`<small>${lead}</small>` : ''}</span><span class="fold-ic" aria-hidden="true">${icon('plus')}</span></summary>
  <div class="fold-in">${content}</div>
</details>`;

module.exports = { fold, stock, credit, brandName, fullName, groupName, icon, btn, waBtn, img, productVisual, productAlt, productUrl, productCard, crumbs, pageHead, sectionHead, specValue };

// Intrinsic size of a WebP (VP8, VP8L or VP8X), so width/height attributes match the file.
function webpSize(rel) {
  const b = fs.readFileSync(IMG_DIR + rel);
  const fmt = b.toString('ascii', 12, 16);
  if (fmt === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (fmt === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
module.exports.webpSize = webpSize;
