// Page shell V3: fixed header with mega menus, full-screen mobile sheet, footer, WhatsApp button.
const { h, raw } = require('./html');
const ctx = require('./ctx');
// Asset URL with a short content hash, so a new deploy is never mixed with a cached old file.
const VER = {};
const vAsset = (p) => {
  if (!(p in VER)) {
    const f = require('path').join(__dirname, '..', 'assets', p);
    VER[p] = require('fs').existsSync(f) ? require('crypto').createHash('sha1').update(require('fs').readFileSync(f)).digest('hex').slice(0, 8) : '';
  }
  return ctx.asset(p) + (VER[p] ? '?v=' + VER[p] : '');
};
const SG = require('./svcgroups');
const IG = require('./indgroups');
const { L, t, s } = require('./i18n');
const wa = require('./wa');
const C = require('./components');
const categories = require('../../data/categories.json');
const industries = require('../../data/industries.json');
const services = require('../../data/services.json');
const branches = require('../../data/branches.json');
const company = require('../../data/company.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const u = (p) => ctx.url(p);
const heroProduct = { tires: 'tires/ms405', lubricants: 'lubricants/mobil-delvac-modern-15w-40-super-defense', grease: 'grease/mobilgrease-xhp', batteries: 'batteries/gs-astra-maintenance-free' };
// Brands with the most live products, for the Products menu.
const TOP_BRANDS = Object.entries(products.reduce((m, p) => { m[p.brand] = (m[p.brand] || 0) + 1; return m; }, {})).sort((x, y) => y[1] - x[1]).slice(0, 6);
const catImg = (slug) => { const p = products.find((x) => x.id === heroProduct[slug]); return p && p.image ? ctx.asset('img/' + p.image.src) : ''; };

// One heading per subject: company, products, industries, services, shops, workshop, then tools and guides.
// `icon` is shown in the phone menu.
const NAV = [
  { key: 'about', href: 'about/', mega: 'about', icon: 'users' },
  { key: 'products', href: 'products/', mega: 'products', icon: 'grid' },
  { key: 'industries', href: 'industries/', mega: 'industries', icon: 'factory' },
  { key: 'services', label: 'svcShort', href: 'services/', mega: 'services', icon: 'gauge' },
  { key: 'partners', href: 'about/retail/', mega: 'partners', icon: 'box' },
  { key: 'workshop', href: 'about/workshop/', mega: 'workshop', icon: 'wrench' },
  { key: 'resources', href: 'resources/', mega: 'resources', match: ['machines', 'tools'], icon: 'book' },
  { key: 'contact', href: 'contact/', icon: 'mail' },
];
const navLabel = (n) => s('nav.' + (n.label || n.key));
const MC = require('./machines');
const SB = require('./searchbox');
const SUB = {
  about: () => [['about/', s('nav.overview')], ['about/history/', s('nav.history')], ['about/network/', s('nav.network')], ['about/customers/', s('nav.customers')], ['about/awards/', s('nav.awards')]],
  tools: () => [['machines/', s('nav.findMachine')], ...(FINDER() ? [['about/retail/find-by-car/', s('nav.findCarShort')]] : []), ['resources/inside-the-tire/', s('nav.inside')]],
  knowledge: () => [...require('../pages/knowledge').CH.map((c) => [`resources/${c.slug}/`, L(c.name)]), ['resources/', s('nav.guidesDocs')]],
  resources: () => [...SUB.knowledge(), ...SUB.tools()],
  products: () => [['products/', s('nav.allProducts')], ...categories.map((c) => [`products/${c.slug}/`, L(c.name)])],
  industries: () => [...IG.GROUPS.map((g) => [`industries/${g.slug}/`, L(g.name)]), ['industries/', s('nav.allIndustries')]],
  services: () => [...SG.GROUPS.map((g) => [`services/${g.slug}/`, L(g.name)]), ['services/', s('nav.allServices')]],
};

const list = (items) => h`<ul>${items.map(([href, label, n]) => h`<li><a href="${u(href)}"><span>${label}</span>${n !== undefined ? h`<small>${n}</small>` : ''}</a></li>`)}</ul>`;

// Toko brand guides that are live (data/retail/lines.json), for the Partnership menu.
const RETAIL = () => require('../../data/retail/lines.json').filter((l) => l.publish === 'live');
const FINDER = () => require('../pages/retail').hasFinder();
const SHOP = () => require('../pages/retail/catalog').byCategory();

const WSHOPS = () => require('../pages/business').WORKSHOPS;
const shopLines = (c) => c.lines.map((x) => [x.href, x.line ? L(x.line.name) : L(x.label)]);

// Phone menu: [groups of links, closing "all" link]. A group is [heading or null, [[href, label, icon]]].
const CAT_IC = { tires: 'tyre', lubricants: 'drop', grease: 'cog', batteries: 'battery' };
const SHEET = {
  about: () => [[[null, SUB.about()]]],
  products: () => [[[null, categories.map((c) => [`products/${c.slug}/`, L(c.name), CAT_IC[c.slug]])]], ['products/', s('nav.allProducts')]],
  industries: () => [[[null, IG.GROUPS.map((g) => [`industries/${g.slug}/`, L(g.name), g.icon])]], ['industries/', s('nav.allIndustries')]],
  services: () => [[[null, SG.GROUPS.map((g) => [`services/${g.slug}/`, L(g.name), g.icon])]], ['services/', s('nav.allServices')]],
  partners: () => [SHOP().map((c) => [c.name, shopLines(c)]), ['about/retail/', s('nav.shopHub')]],
  workshop: () => [[[s('nav.wsLoc'), WSHOPS().map((w) => [`about/workshop/#ws-${w.key}`, w.name.replace('Mahaputra ', ''), 'pin']).concat([['about/workshop/#booking', s('nav.wsBook'), 'clipboard']])]], ['about/workshop/', s('nav.wsAll')]],
  resources: () => [[[s('nav.productGuides'), SUB.knowledge()], [s('nav.tools'), SUB.tools()]]],
};
const sheetSub = (key) => {
  const [groups, all] = SHEET[key]();
  return h`<div class="sheet-sub">${groups.map(([head, items]) => h`${head ? h`<p>${head}</p>` : ''}<ul${items.some((x) => x[1].length > 24) ? raw(' class="one"') : ''}>${items.map(([href, label, ic]) => h`<li><a href="${u(href)}">${ic ? C.icon(ic) : ''}<span>${label}</span></a></li>`)}</ul>`)}${all ? h`<a class="sheet-all" href="${u(all[0])}">${all[1]}${C.icon('arrow')}</a>` : ''}</div>`;
};

const MEGA = {
  resources: () => h`<div><h3>${s('nav.productGuides')}</h3>${list(SUB.knowledge())}</div>
    <div><h3>${s('nav.tools')}</h3>${list(SUB.tools())}</div>
    <a class="mega-feat" href="${u('resources/')}">${C.img('makassar-tire-stacks', '')}<span class="tc">${s('nav.resources')}</span></a>`,
  partners: () => h`${SHOP().map((c) => h`<div><h3>${C.icon(c.icon)}${c.name}</h3>${list(shopLines(c))}</div>`)}
    <a class="mega-feat" href="${u('about/retail/')}">${C.img('makassar-tire-stacks', '')}<span class="tc">${s('nav.shopHub')}</span></a>`,
  workshop: () => h`<div><h3>${s('nav.wsLoc')}</h3>${list(WSHOPS().map((w) => [`about/workshop/#ws-${w.key}`, w.name]))}</div>
    <a class="mega-feat" href="${u('about/workshop/')}">${C.img('workshop/pitgo-frontage', '')}<span class="tc">${s('nav.wsAll')}</span></a>
    <a class="mega-feat" href="${u('about/workshop/')}#booking">${C.img('workshop/service-yard', '')}<span class="tc">${s('nav.wsBook')}</span></a>`,
  about: () => h`<div><h3>${s('nav.about')}</h3>${list(SUB.about())}</div>
    <a class="mega-feat" href="${u('about/network/')}">${C.img('kendari-drum-hall', '')}<span class="tc">${s('nav.network')}</span></a>
    <a class="mega-feat" href="${u('about/history/')}">${C.img('makassar-branch-frontage', '')}<span class="tc">${s('nav.history')} · 1972</span></a>`,
  products: () => h`<div><h3>${s('nav.products')}</h3><ul class="mega-cats">${categories.map((c) => h`<li><a href="${u(`products/${c.slug}/`)}"><strong>${L(c.name)}</strong><img src="${catImg(c.slug)}" alt="" loading="lazy"></a></li>`)}</ul></div>
    <div><h3>${s('home.brandsH')}</h3>${list(TOP_BRANDS.map(([b, n]) => [`products/?brand=${b}`, C.brandName(b), n]))}</div>
    <a class="mega-feat" href="${u('products/')}">${C.img('makassar-drum-aisle', '')}<span class="tc">${s('nav.allProducts')}</span></a>`,
  industries: () => h`${IG.GROUPS.map((g, n) => h`<div data-mfeat="${n}"><h3><a href="${u(`industries/${g.slug}/`)}">${C.icon(g.icon)}${L(g.short)}</a></h3><ul>${g.industries.map((x) => h`<li><a href="${IG.href(x)}"><span class="mi">${C.icon(IG.ICON[x])}${L(industries.find((y) => y.slug === x).name)}</span></a></li>`)}</ul></div>`)}
    <a class="mega-feat mega-swap" href="${u('industries/')}">${['stock/ind-construction', 'stock/ind-smelters', 'stock/ind-ports'].map((src, n) => C.img(src, '', { cls: n ? '' : 'on' }))}<span class="tc">${s('nav.allIndustries')}</span></a>`,
  services: () => h`${SG.GROUPS.map((g, n) => h`<div data-mfeat="${n}"><h3><a href="${u(`services/${g.slug}/`)}">${C.icon(g.icon)}${L(g.short)}</a></h3><ul>${g.services.map((x) => h`<li><a href="${SG.href(x)}"><span class="mi">${C.icon(SG.ICON[x])}${L(services.find((y) => y.slug === x).name)}</span></a></li>`)}</ul></div>`)}
    <a class="mega-feat mega-swap" href="${u('services/')}">${['field/dual-pressure', 'field/hydro-oil-sample', 'field/hydro-sampling'].map((src, n) => C.img(src, '', { cls: n ? '' : 'on' }))}<span class="tc">${s('nav.allServices')}</span></a>`,
};

const MEGA_CLS = { industries: ' mega-4', services: ' mega-4', partners: ' mega-5' };

const langSwitch = (path) => h`<ul class="lang" aria-label="Language">
  ${Object.keys(ctx.LANGS).map((l) => h`<li><a href="${ctx.url(path, l)}" hreflang="${ctx.LANGS[l].html}" lang="${ctx.LANGS[l].html}" data-lang-link${l === ctx.lang ? raw(' aria-current="true"') : ''}>${t('lang.short', {}, l)}</a></li>`)}
</ul>`;

const header = (section, path) => h`<a class="skip" href="#main">${t('nav.skip')}</a>
<header class="hdr" data-hdr>
  <div class="wrap hdr-in">
    <a class="logo" href="${u('')}" aria-label="PT Catur Putraharmonis, ${s('nav.home')}"><img src="${ctx.asset('img/cph-logo.webp')}" alt="PT Catur Putraharmonis" width="380" height="223"><span class="logo-t" aria-hidden="true"><b>PT Catur Putraharmonis</b><small>${s('nav.since')}</small></span></a>
    <nav class="nav" aria-label="Main">
      <ul class="nav-list">
        ${NAV.map((n) => h`<li class="nav-item"${n.mega ? raw(' data-mega') : ''}>
          <a class="nav-link" href="${u(n.href)}"${n.key === section || (n.match || []).includes(section) ? raw(' aria-current="page"') : ''}${n.mega ? raw(` aria-haspopup="true" aria-expanded="false" aria-controls="mega-${n.key}"`) : ''}>${navLabel(n)}${n.mega ? C.icon('chev') : ''}</a>
          ${n.mega ? h`<div class="mega" id="mega-${n.key}"><div class="wrap mega-in${MEGA_CLS[n.mega] || ''}">${MEGA[n.mega]()}</div></div>` : ''}
        </li>`)}
      </ul>
    </nav>
    <div class="hdr-act">
      <button class="hdr-s" type="button" data-search-open aria-expanded="false" aria-controls="search-panel" aria-label="${s('nav.searchOpen')}">${C.icon('search')}<span>${s('find.btn')}</span></button>
      ${langSwitch(path)}
      <a class="btn btn-red btn-sm hdr-cta" href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa aria-label="${s('nav.talk')} (WhatsApp)">${C.icon('chat')}<span>${s('nav.talk')}</span><span class="sr-only">WhatsApp</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="sheet" data-burger><span class="sr-only">${s('nav.menu')}</span>${C.icon('menu', 'i-open')}${C.icon('close', 'i-close')}</button>
    </div>
  </div>
  <div class="sp" id="search-panel" hidden><div class="wrap sp-in">${SB.box()}<button class="sp-x" type="button" data-search-close aria-label="${s('nav.close')}">${C.icon('close')}</button></div></div>
</header>
<div class="sheet" id="sheet" data-sheet>
  <ul class="sheet-list">
    <li${section === 'home' ? raw(' class="cur"') : ''}><a href="${u('')}">${C.icon('home', 'lead')}<span>${s('nav.home')}</span></a></li>
    ${NAV.map((n) => { const cur = n.key === section || (n.match || []).includes(section) ? raw(' class="cur"') : ''; return n.mega
    ? h`<li${cur}><details name="sheet"><summary>${C.icon(n.icon, 'lead')}<span>${navLabel(n)}</span>${C.icon('plus', 'tog')}</summary>${sheetSub(n.mega)}</details></li>`
    : h`<li${cur}><a href="${u(n.href)}">${C.icon(n.icon, 'lead')}<span>${navLabel(n)}</span>${C.icon('arrow', 'tog')}</a></li>`; })}
  </ul>
  <div class="sheet-foot">${C.waBtn(`${s('nav.talk')} · ${wa.display}`, wa.msg.general(path))}</div>
</div>`;

// Closing contact card on every page: three ways to reach CPH, WhatsApp first.
const cta = (path, msg) => {
  const link = msg || wa.msg.general(path);
  const br = require('../../data/branches.json');
  const company = require('../../data/company.json');
  return h`<section class="cta" aria-labelledby="cta-h"><div class="wrap"><div class="cta-card rv">
  <div class="cta-copy">
    <p class="idx">${s('nav.contact')}</p>
    <h2 id="cta-h">${s('home.ctaH')}</h2>
    <p>${s('home.ctaLead')}</p>
    <ul class="cta-langs" aria-label="WhatsApp"><li>Bahasa Indonesia</li><li>English</li><li>中文</li></ul>
  </div>
  <ul class="cta-routes">
    <li><a class="route route-wa" href="${link}" target="_blank" rel="noopener" data-wa><span class="route-ic">${C.icon('chat')}</span><span><small>WhatsApp</small><strong>${wa.display}</strong></span>${C.icon('arrow')}</a></li>
    <li><a class="route" href="mailto:${company.email.value}"><span class="route-ic">${C.icon('mail')}</span><span><small>Email</small><strong>${company.email.value}</strong></span>${C.icon('arrow')}</a></li>
    <li><a class="route" href="${u('about/network/')}"><span class="route-ic">${C.icon('pin')}</span><span><small>${s('nav.network')}</small><strong>${br.map((b) => b.city).join(' · ')}</strong></span>${C.icon('arrow')}</a></li>
    <li class="cta-note small">${s('common.waNote')}</li>
  </ul>
</div></div></section>`;
};

const footer = (path, fab) => h`<footer class="ftr">
  <div class="wrap">
    <div class="ftr-grid">
      <div class="ftr-id">
        <a class="logo" href="${u('')}"><img src="${ctx.asset('img/cph-logo.webp')}" alt="PT Catur Putraharmonis" width="380" height="223" loading="lazy"></a>
        <p>${t('foot.about')}</p>
        <p><a href="mailto:${company.email.value}">${company.email.value}</a><br><a href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa>WhatsApp ${wa.display}</a></p>
      </div>
      <nav aria-label="${s('nav.about')}"><h3>${s('nav.about')}</h3><ul>${SUB.about().map(([href, label]) => h`<li><a href="${u(href)}">${label}</a></li>`)}<li><a href="${u('about/workshop/')}">${s('nav.workshop')}</a></li><li><a href="${u('contact/')}">${s('nav.contact')}</a></li></ul></nav>
      <nav aria-label="${s('nav.products')}"><h3>${s('nav.products')}</h3><ul>${categories.map((c) => h`<li><a href="${u(`products/${c.slug}/`)}">${L(c.name)}</a></li>`)}<li><a href="${u('products/')}">${s('nav.allProducts')}</a></li><li><a href="${u('about/retail/')}">${s('nav.partners')}</a></li></ul></nav>
      <nav aria-label="${s('nav.industries')}"><h3>${s('nav.industries')}</h3><ul>${IG.GROUPS.map((g) => h`<li><a href="${u(`industries/${g.slug}/`)}">${L(g.short)}</a></li>`)}<li><a href="${u('industries/')}">${s('nav.allIndustries')}</a></li></ul></nav>
      <nav aria-label="${s('nav.services')}"><h3>${s('nav.services')}</h3><ul>${SG.GROUPS.map((g) => h`<li><a href="${u(`services/${g.slug}/`)}">${L(g.name)}</a></li>`)}<li><a href="${u('services/')}">${s('nav.allServices')}</a></li></ul></nav>
      <nav aria-label="${s('nav.resources')}"><h3>${s('nav.resources')}</h3><ul>${[['resources/', s('nav.productGuides')], ...SUB.tools()].map(([href, label]) => h`<li><a href="${u(href)}">${label}</a></li>`)}</ul></nav>
    </div>
    <div class="ftr-big" aria-hidden="true"></div>
    <div class="ftr-legal">
      <p style="margin:0">&copy; ${new Date().getFullYear()} PT Catur Putraharmonis. ${t('foot.rights')} ${t('foot.brands')} <a href="${u('resources/photo-credits/')}" style="color:inherit">${s('common.photoCredits')}</a></p>
      ${langSwitch(path)}
    </div>
  </div>
</footer>
<a class="wa-fab" href="${fab || wa.msg.general(path)}" target="_blank" rel="noopener" data-wa data-fab>${C.icon('chat')}<span>WhatsApp</span></a>`;

function page({ title, description, path, section, body, scripts = [], jsonld = [], bundle = false, hero = false, ctaMsg = null, noCta = false, ogImage = null, waFab = null }) {
  const full = path === '' ? title : `${title} | CPH`;
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'PT Catur Putraharmonis', alternateName: 'CPH', url: ctx.abs(''), logo: ctx.site + ctx.asset('img/cph-logo.png'), email: company.email.value, telephone: company.whatsapp.number, foundingDate: '1972', address: { '@type': 'PostalAddress', streetAddress: 'Jl. Prof. Ir. Sutami No. 12', addressLocality: 'Makassar', addressRegion: 'Sulawesi Selatan', postalCode: '90212', addressCountry: 'ID' }, areaServed: ['Sulawesi', 'Maluku', 'Maluku Utara'] };
  const zhFont = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap';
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
<meta property="og:url" content="${ctx.abs(path)}">
<meta property="og:locale" content="${ctx.LANGS[ctx.lang].og}">
<meta property="og:image" content="${ogImage || ctx.site + ctx.asset('img/share.jpg')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0C0D0F">${process.env.INDEX === '1' ? '' : '\n<meta name="robots" content="noindex">'}
<link rel="icon" href="${ctx.asset('img/cph-mark.png')}" type="image/png">
<link rel="preload" href="${ctx.asset('fonts/archivo-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.asset('fonts/ibm-plex-mono-500-latin.woff2')}" as="font" type="font/woff2" crossorigin>
${ctx.lang === 'zh' ? `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="${zhFont}" rel="stylesheet" media="print" onload="this.media='all'">` : ''}
<link rel="stylesheet" href="${vAsset('css/site.css')}">
<link rel="stylesheet" href="${vAsset('css/machines.css')}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/json" id="search-cfg">${JSON.stringify(SB.cfg()).replace(/</g, '\\u003c')}</script>
<script type="application/ld+json">${JSON.stringify([org, ...jsonld]).replace(/</g, '\\u003c')}</script>
</head>
<body data-lang="${ctx.lang}" data-base="${ctx.base}" data-pub="${ctx.pubBase()}" data-lang-path="${ctx.LANGS[ctx.lang].path}"${hero ? ' data-hero' : ''}${bundle ? ` data-bundle="${ctx.asset(`data/${ctx.lang}.json`)}"` : ''}>
${header(section, path)}
<main id="main" tabindex="-1">
${body}
${noCta ? '' : cta(path, ctaMsg)}
</main>
${footer(path, waFab)}
<script src="${ctx.asset('vendor/gsap.min.js')}" defer></script>
<script src="${ctx.asset('vendor/ScrollTrigger.min.js')}" defer></script>
<script src="${ctx.asset('vendor/lenis.min.js')}" defer></script>
<script src="${vAsset('js/site.js')}" defer></script>
<script src="${vAsset('js/machines.js')}" defer></script>
${scripts.map((x) => `<script src="${vAsset('js/' + x)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

// width/height attributes for a category's cut-out, from the file itself.
const catDims = (slug) => { const u = catImg(slug); if (!u) return ''; const [w, h] = C.webpSize(u.split('/assets/img/')[1]); return raw(` width="${w}" height="${h}"`); };

module.exports = { page, catImg, catDims };
