// Page shell: utility bar, main navigation with mega menus, footer, mobile WhatsApp bar.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, t } = require('./i18n');
const wa = require('./wa');
const C = require('./components');
const categories = require('../../data/categories.json');
const industries = require('../../data/industries.json');
const services = require('../../data/services.json');
const branches = require('../../data/branches.json');
const company = require('../../data/company.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const u = (p) => ctx.url(p);
const count = (slug) => products.filter((p) => p.category === slug).length;

const mega = {
  products: () => h`<div class="mega-grid">
    <div class="mega-col mega-wide">
      <p class="mega-h">${t('mega.byCategory')}</p>
      <ul class="mega-cats">${categories.map((c) => h`<li><a href="${u(`products/?category=${c.slug}`)}"><span>${L(c.name)}</span><small>${t('common.models', { n: count(c.slug) })}</small></a></li>`)}</ul>
    </div>
    <div class="mega-col">
      <p class="mega-h">${t('mega.tools')}</p>
      <ul>
        <li><a href="${u('products/')}">${t('cat.all')}</a></li>
        <li><a href="${u('tools/advisor/')}">${t('adv.title')}</a></li>
        <li><a href="${u('tools/compare/')}">${t('cmp.title')}</a></li>
      </ul>
    </div>
    <a class="mega-card" href="${u('products/?category=tires')}">${C.img('kendari-tire-racks', '')}<span>${L(categories[0].name)}</span></a>
  </div>`,
  industries: () => h`<div class="mega-grid">
    <ul class="mega-cols3">${industries.map((i) => h`<li><a href="${u(`industries/${i.slug}/`)}">${L(i.name)}</a></li>`)}</ul>
    <a class="mega-card" href="${u('industries/mining/')}">${C.img('kendari-tire-yard', '')}<span>${L(industries[0].name)}</span></a>
  </div>`,
  solutions: () => h`<div class="mega-grid">
    <ul class="mega-cols2">${services.map((s) => h`<li><a href="${u(`solutions/${s.slug}/`)}"><span>${L(s.name)}</span></a></li>`)}</ul>
    <a class="mega-card" href="${u('solutions/')}">${C.img('kendari-drum-hall', '')}<span>${t('nav.solutions')}</span></a>
  </div>`,
  tools: () => h`<div class="mega-grid">
    <div class="mega-col"><p class="mega-h">${t('mega.tools')}</p><ul>
      <li><a href="${u('tools/advisor/')}">${t('adv.title')}</a></li>
      <li><a href="${u('tools/compare/')}">${t('cmp.title')}</a></li>
    </ul></div>
    <div class="mega-col"><p class="mega-h">${t('mega.calculators')}</p><ul>
      <li><a href="${u('tools/tire-cost/')}">${L(require('../../data/content/pages.json').calc.tire.title)}</a></li>
      <li><a href="${u('tools/lubricant-cost/')}">${L(require('../../data/content/pages.json').calc.lube.title)}</a></li>
      <li><a href="${u('tools/battery-cost/')}">${L(require('../../data/content/pages.json').calc.battery.title)}</a></li>
    </ul></div>
    <div class="mega-col"><p class="mega-h">${t('mega.knowledge')}</p><ul>
      <li><a href="${u('resources/')}">${t('mega.knowledge')}</a></li>
    </ul></div>
  </div>`,
};

const NAV = [
  { key: 'products', href: 'products/', label: 'nav.products', mega: true },
  { key: 'industries', href: 'industries/', label: 'nav.industries', mega: true },
  { key: 'solutions', href: 'solutions/', label: 'nav.solutions', mega: true },
  { key: 'tools', href: 'tools/', label: 'nav.tools', mega: true },
  { key: 'about', href: 'about/', label: 'nav.about' },
];

const langSwitch = (path) => h`<ul class="lang" aria-label="Language">
  ${Object.keys(ctx.LANGS).map((l) => h`<li><a href="${ctx.url(path, l)}" hreflang="${ctx.LANGS[l].html}" lang="${ctx.LANGS[l].html}" data-lang-link${l === ctx.lang ? raw(' aria-current="true"') : ''}>${t('lang.short', {}, l)}</a></li>`)}
</ul>`;

const header = (section, path) => h`<a class="skip" href="#main">${t('nav.skip')}</a>
<div class="util"><div class="wrap util-in">
  <p class="util-pos"><strong>Industrial &amp; Fleet Solutions</strong><span>${t('util.hq')}</span></p>
  <div class="util-r">
    <a class="util-wa" href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa>${C.icon('chat')}${wa.display}</a>
    ${langSwitch(path)}
  </div>
</div></div>
<header class="hdr" data-hdr>
  <div class="wrap hdr-in">
    <a class="logo" href="${u('')}"><img src="${ctx.asset('img/cph-logo.png')}" alt="PT Catur Putraharmonis" width="380" height="223"></a>
    <nav class="nav" id="nav" aria-label="Main">
      <ul class="nav-list">
        ${NAV.map((n) => h`<li class="nav-item${n.mega ? ' has-mega' : ''}">
          <a class="nav-link" href="${u(n.href)}"${n.key === section ? raw(' aria-current="page"') : ''}>${t(n.label)}</a>
          ${n.mega ? h`<button class="nav-exp" type="button" aria-expanded="false" aria-controls="mega-${n.key}"><span class="sr-only">${t(n.label)}</span>${C.icon('chev')}</button>
          <div class="mega" id="mega-${n.key}"><div class="wrap">${mega[n.key]()}</div></div>` : ''}
        </li>`)}
        <li class="nav-item nav-contact-m"><a class="nav-link" href="${u('contact/')}">${t('nav.contact')}</a></li>
      </ul>
      <div class="nav-m-foot">${langSwitch(path)}</div>
    </nav>
    <div class="hdr-act">
      <a class="btn btn-primary hdr-cta" href="${u('contact/')}"${section === 'contact' ? raw(' aria-current="page"') : ''}>${C.icon('chat')}<span>${t('nav.contact')}</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="nav" data-burger><span class="sr-only">${t('nav.menu')}</span>${C.icon('menu', 'i-open')}${C.icon('close', 'i-close')}</button>
    </div>
  </div>
</header>`;

const footer = (path) => h`<footer class="ftr">
  <div class="wrap ftr-cta">
    <div><h2>${L(require('../../data/content/pages.json').home.ctaH)}</h2><p>${L(require('../../data/content/pages.json').home.ctaLead)}</p></div>
    ${C.waBtn(t('wa.contact') + '  ' + wa.display, wa.msg.general(path), 'wa-light')}
  </div>
  <div class="wrap ftr-grid">
    <div class="ftr-id">
      <span class="ftr-logo"><img src="${ctx.asset('img/cph-logo.png')}" alt="PT Catur Putraharmonis" width="380" height="223" loading="lazy"></span>
      <p>${t('foot.about')}</p>
      <p><a href="mailto:${company.email.value}">${company.email.value}</a></p>
    </div>
    <nav aria-label="${t('nav.products')}"><h3>${t('nav.products')}</h3><ul>
      ${categories.map((c) => h`<li><a href="${u(`products/?category=${c.slug}`)}">${L(c.name)}</a></li>`)}
      <li><a href="${u('tools/compare/')}">${t('cmp.title')}</a></li>
    </ul></nav>
    <nav aria-label="${t('nav.industries')}"><h3>${t('nav.industries')}</h3><ul>
      ${industries.map((i) => h`<li><a href="${u(`industries/${i.slug}/`)}">${L(i.name)}</a></li>`)}
    </ul></nav>
    <nav aria-label="${t('nav.solutions')}"><h3>${t('nav.solutions')}</h3><ul>
      ${services.map((s) => h`<li><a href="${u(`solutions/${s.slug}/`)}">${L(s.name)}</a></li>`)}
    </ul></nav>
    <nav aria-label="${t('foot.network')}"><h3>${t('foot.network')}</h3><ul>
      ${branches.map((b) => h`<li><a href="${u('about/#network')}">${b.city}</a></li>`)}
      <li><a href="${u('about/')}">${t('nav.about')}</a></li>
      <li><a href="${u('resources/')}">${t('mega.knowledge')}</a></li>
    </ul></nav>
  </div>
  <div class="wrap ftr-legal">
    <p>&copy; ${new Date().getFullYear()} PT Catur Putraharmonis. ${t('foot.rights')} ${t('foot.brands')}</p>
    ${langSwitch(path)}
  </div>
</footer>
<div class="wa-bar" data-wa-bar><a class="btn btn-wa" href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa>${C.icon('chat')}<span>${t('wa.contact')}</span></a></div>`;

function page({ title, description, path, section, body, scripts = [], jsonld = [], bundle = false }) {
  const full = path === '' ? title : `${title} | CPH`;
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'PT Catur Putraharmonis', alternateName: 'CPH', url: ctx.abs(''), email: company.email.value, telephone: company.whatsapp.number, address: { '@type': 'PostalAddress', streetAddress: 'Jl. Prof. Ir. Sutami No. 12', addressLocality: 'Makassar', addressRegion: 'Sulawesi Selatan', postalCode: '90212', addressCountry: 'ID' } };
  return `<!doctype html>
<html lang="${ctx.LANGS[ctx.lang].html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h`${full}`}</title>
<meta name="description" content="${h`${description}`}">
<link rel="canonical" href="${ctx.abs(path)}">
${Object.keys(ctx.LANGS).map((l) => `<link rel="alternate" hreflang="${ctx.LANGS[l].html}" href="${ctx.abs(path, l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${ctx.abs(path, 'id')}">
<meta property="og:title" content="${h`${full}`}">
<meta property="og:description" content="${h`${description}`}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${ctx.LANGS[ctx.lang].og}">
<meta property="og:image" content="${ctx.site}${ctx.asset('img/makassar-drum-aisle.jpg')}">
<meta name="theme-color" content="#181818">
<link rel="icon" href="${ctx.asset('img/cph-mark.png')}" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,400..800${ctx.lang === 'zh' ? '&family=Noto+Sans+SC:wght@400;500;700' : ''}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${ctx.asset('css/site.css')}">
<script type="application/ld+json">${JSON.stringify([org, ...jsonld]).replace(/</g, '\\u003c')}</script>
</head>
<body data-lang="${ctx.lang}" data-base="${ctx.base}" data-lang-path="${ctx.LANGS[ctx.lang].path}"${bundle ? ` data-bundle="${ctx.asset(`data/${ctx.lang}.json`)}"` : ''}>
${header(section, path)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(path)}
<script src="${ctx.asset('js/site.js')}" defer></script>
${scripts.map((s) => `<script src="${ctx.asset('js/' + s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

module.exports = { page };
