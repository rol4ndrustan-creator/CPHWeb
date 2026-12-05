// Reusable view pieces. All return Raw HTML via h``.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, t } = require('./i18n');
const wa = require('./wa');
const brands = require('../../data/brands.json');
const categories = require('../../data/categories.json');

const brandName = (slug) => (brands.find((b) => b.slug === slug) || { name: slug }).name;
const groupName = (p) => {
  const c = categories.find((x) => x.slug === p.category);
  const g = c && c.groups.find((x) => x.key === p.group);
  return g ? L(g.name) : '';
};

// ---- Icons: one stroke family, 24px grid ----
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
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
const img = (name, alt, opts = {}) => h`<img src="${ctx.asset('img/' + name + (name.includes('.') ? '' : '.webp'))}" alt="${alt}"${raw(opts.eager ? ' fetchpriority="high"' : ' loading="lazy"')} decoding="async"${opts.cls ? h` class="${opts.cls}"` : ''}${opts.w ? h` width="${opts.w}" height="${opts.h}"` : ''}>`;

// Product visual: the real photograph when one exists, otherwise a neutral plate that says so.
const productVisual = (p, size = 'card') => (p.image
  ? h`<figure class="pv pv-photo pv-${size}">${img(p.image.src, L(p.image.alt))}<figcaption>${t('img.warehouse')}</figcaption></figure>`
  : h`<div class="pv pv-plate pv-${size} pv-${p.category}" role="img" aria-label="${brandName(p.brand)} ${p.model}. ${t('img.pending')}">
      ${size === 'card' ? h`<span class="pv-model pv-brandmark">${brandName(p.brand)}</span><span class="pv-brand">${groupName(p)}</span>` : h`<span class="pv-brand">${brandName(p.brand)}</span><span class="pv-model">${p.model}</span>`}
      <span class="pv-note">${t('img.pending')}</span>
    </div>`);

const productUrl = (p, lang) => ctx.url(`products/${p.category}/${p.slug}/`, lang);

const specValue = (s) => {
  const k = `v.${s.value}`;
  try { return t(k); } catch (e) { return s.value; }
};

// Product card: same markup serves grid and list views (CSS switches layout).
const productCard = (p, { compare = true } = {}) => {
  const path = `products/${p.category}/${p.slug}/`;
  const key = p.specs.slice(0, 3);
  return h`<article class="pc" data-id="${p.id}">
  <a class="pc-media" href="${productUrl(p)}" tabindex="-1" aria-hidden="true">${productVisual(p)}</a>
  <div class="pc-body">
    <p class="pc-brand">${brandName(p.brand)} <span>${groupName(p)}</span></p>
    <h3 class="pc-title"><a href="${productUrl(p)}">${p.model}</a></h3>
    <p class="pc-app">${L(p.label)}</p>
    ${key.length ? h`<dl class="pc-specs">${key.map((s) => h`<div><dt>${t('spec.' + s.key)}</dt><dd>${specValue(s)}</dd></div>`)}</dl>` : ''}
  </div>
  <div class="pc-actions">
    <a class="btn btn-ghost btn-sm" href="${productUrl(p)}"><span>${t('btn.details')}</span></a>
    ${compare ? h`<button type="button" class="btn btn-ghost btn-sm cmp-toggle" data-compare="${p.id}" data-category="${p.category}" aria-pressed="false">${icon('plus')}<span class="when-off">${t('btn.compareAdd')}</span><span class="when-on">${t('btn.compareOn')}</span></button>` : ''}
    <a class="btn btn-wa btn-sm btn-icon" href="${wa.msg.product(p, brandName(p.brand), path)}" target="_blank" rel="noopener" data-wa aria-label="${t('wa.quote')}: ${p.model}">${icon('chat')}<span class="sr-only">WhatsApp</span></a>
  </div>
</article>`;
};

const crumbs = (items) => h`<nav class="crumbs" aria-label="Breadcrumb"><ol>
  <li><a href="${ctx.url('')}">${t('nav.home')}</a></li>
  ${items.map((c, i) => (i === items.length - 1 ? h`<li aria-current="page">${c.label}</li>` : h`<li><a href="${ctx.url(c.href)}">${c.label}</a></li>`))}
</ol></nav>`;

const pageHead = ({ crumbs: c, h1, lead, photo, actions, cls = '' }) => h`<header class="ph ${photo ? 'ph-photo' : ''} ${cls}">
  ${photo ? h`<div class="ph-bg">${img(photo, '', { eager: true })}</div>` : ''}
  <div class="wrap ph-inner">
    ${c ? crumbs(c) : ''}
    <h1>${h1}</h1>
    ${lead ? h`<p class="lede">${lead}</p>` : ''}
    ${actions ? h`<div class="actions">${actions}</div>` : ''}
  </div>
</header>`;

const sectionHead = (title, lead, link) => h`<div class="sh">
  <h2>${title}</h2>
  ${lead ? h`<p>${lead}</p>` : ''}
  ${link ? h`<a class="link" href="${link.href}">${link.label}${icon('arrow')}</a>` : ''}
</div>`;

module.exports = { brandName, groupName, icon, btn, waBtn, img, productVisual, productUrl, productCard, crumbs, pageHead, sectionHead, specValue };
