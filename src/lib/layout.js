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
const catImg = (slug) => { const p = products.find((x) => x.id === heroProduct[slug]); return p && p.image ? ctx.asset('img/' + p.image.src) : ''; };

// Five headings. Resources (guides, tools) and Contact are in the footer; "Talk to CPH" is always in the header.
// `icon` is shown in the phone menu.
const NAV = [
  { key: 'about', href: 'about/', icon: 'users' },
  { key: 'products', href: 'products/', icon: 'grid' },
  { key: 'industries', href: 'industries/', icon: 'factory' },
  { key: 'services', label: 'svcShort', href: 'services/', icon: 'gauge' },
  { key: 'partners', label: 'partnersShops', href: 'about/retail/', match: ['workshop'], icon: 'box' },
];
const navLabel = (n) => s('nav.' + (n.label || n.key));
const SB = require('./searchbox');
const SUB = {
  about: () => [['about/', s('nav.profile')], ['about/network/', s('nav.network')], ['about/customers/', s('nav.customers')], ['about/awards/', s('nav.awards')], ['whats-new/', s('nav.news')]],
  tools: () => [['machines/', s('nav.findMachine')], ...(FINDER() ? [['about/retail/find-by-car/', s('nav.findCarShort')]] : [])],
};

const FINDER = () => require('../pages/retail').hasFinder();

// One short list per heading, shared by the desktop drop-down and the phone menu:
// groups of [heading or null, [[href, label, icon]]]. The heading itself is a link, so a list never repeats its page;
// a heading without a list (About) is a plain link.
const MENU = {
  products: () => [[null, [['products/choose/', s('nav.chooseNeed'), 'check'], ['machines/', s('nav.findMachine'), 'truck']]]],
  industries: () => [[null, IG.GROUPS.map((g) => [`industries/${g.slug}/`, L(g.name), g.icon])]],
  services: () => [[null, SG.GROUPS.map((g) => [`services/${g.slug}/`, L(g.name), g.icon])]],
  partners: () => [[null, [['about/retail/', s('nav.shopHub'), 'box'], ...(FINDER() ? [['about/retail/find-by-car/', s('nav.findCarShort'), 'search']] : []), ['about/workshop/', s('nav.workshop'), 'wrench']]]],
};
const menuList = (key) => MENU[key]().map(([head, items]) => h`<div>${head ? h`<p class="menu-h">${head}</p>` : ''}<ul${raw(' class="one"')}>${items.map(([href, label, ic]) => h`<li><a href="${u(href)}">${ic ? C.icon(ic) : ''}<span>${label}</span></a></li>`)}</ul></div>`);

// Breadcrumb data for search engines, read from the breadcrumb on the page unless the page gives its own.
const crumbLd = (body, path, own) => {
  const m = !own.some((x) => x['@type'] === 'BreadcrumbList') && body.match(/<nav class="crumbs"[\s\S]*?<\/nav>/); if (!m) return [];
  const text = (x) => x.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();
  const list = [...m[0].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(([, x]) => [text(x), (x.match(/href="([^"#]*)/) || [])[1]]);
  return [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: href ? ctx.site + href : ctx.abs(path) })) }];
};

const langSwitch = (path) => h`<ul class="lang" aria-label="Language">
  ${Object.keys(ctx.LANGS).map((l) => h`<li><a href="${ctx.url(path, l)}" hreflang="${ctx.LANGS[l].html}" lang="${ctx.LANGS[l].html}" data-lang-link${l === ctx.lang ? raw(' aria-current="true"') : ''}>${t('lang.short', {}, l)}</a></li>`)}
</ul>`;

// Header: one small button with the current language; the other languages open below it.
const langMenu = (path) => h`<details class="lang-m" data-lang-m><summary aria-label="${s('nav.lang')}: ${t('lang.short')}">${t('lang.short')}${C.icon('chev')}</summary>${langSwitch(path)}</details>`;

// What's New is the last item of the phone and laptop menus, after Shops & Workshop (Roland, 2026-12-31).
const isNews = (path) => path.startsWith('whats-new/');
const header = (section, path) => h`<a class="skip" href="#main">${t('nav.skip')}</a>
<header class="hdr" data-hdr>
  <div class="wrap hdr-in">
    <a class="logo" href="${u('')}" aria-label="PT Catur Putraharmonis, ${s('nav.home')}"><img src="${ctx.asset('img/cph-logo.webp')}" alt="PT Catur Putraharmonis" width="380" height="223"><span class="logo-t" aria-hidden="true"><b>PT Catur Putraharmonis</b><small>${s('nav.since')}</small></span></a>
    <nav class="nav" aria-label="Main">
      <ul class="nav-list">
        ${NAV.map((n) => h`<li class="nav-item"${MENU[n.key] ? raw(' data-mega') : ''}>
          <a class="nav-link" href="${u(n.href)}"${!isNews(path) && (n.key === section || (n.match || []).includes(section)) ? raw(' aria-current="page"') : ''}${MENU[n.key] ? raw(` aria-haspopup="true" aria-expanded="false" aria-controls="mega-${n.key}"`) : ''}>${navLabel(n)}${MENU[n.key] ? C.icon('chev') : ''}</a>
          ${MENU[n.key] ? h`<div class="mega" id="mega-${n.key}">${menuList(n.key)}</div>` : ''}
        </li>`)}
        <li class="nav-item"><a class="nav-link" href="${u('whats-new/')}"${isNews(path) ? raw(' aria-current="page"') : ''}>${s('nav.news')}</a></li>
      </ul>
    </nav>
    <div class="hdr-act">
      <button class="hdr-s" type="button" data-search-open aria-expanded="false" aria-controls="search-panel" aria-label="${s('nav.searchOpen')}">${C.icon('search')}<span>${s('find.btn')}</span></button>
      ${langMenu(path)}
      <a class="btn btn-red btn-sm hdr-cta" href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa aria-label="${s('nav.talk')} (WhatsApp)">${C.icon('chat')}<span>${s('nav.talk')}</span><span class="sr-only">WhatsApp</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="sheet" data-burger><span class="sr-only">${s('nav.menu')}</span>${C.icon('menu', 'i-open')}${C.icon('close', 'i-close')}</button>
    </div>
  </div>
  <div class="sp" id="search-panel" hidden><div class="wrap sp-in">${SB.box()}<button class="sp-x" type="button" data-search-close aria-label="${s('nav.close')}">${C.icon('close')}</button></div></div>
</header>
<div class="sheet" id="sheet" data-sheet>
  <ul class="sheet-list">
    <li${section === 'home' ? raw(' class="cur"') : ''}><a href="${u('')}">${C.icon('home', 'lead')}<span>${s('nav.home')}</span></a></li>
    ${NAV.map((n) => { const cur = !isNews(path) && (n.key === section || (n.match || []).includes(section)) ? raw(' class="cur"') : ''; const name = h`${C.icon(n.icon, 'lead')}<span>${navLabel(n)}</span>`; const ctl = raw(` type="button" data-sheet-t aria-expanded="false" aria-controls="sub-${n.key}"`);
      // The name opens the page, the plus opens the list; shops and workshop share a heading but no page, so there the whole row opens the list.
      return h`<li${cur}>${!MENU[n.key] ? h`<a href="${u(n.href)}">${name}</a>` : h`<div class="sheet-row">${n.key === 'partners' ? h`<button class="sheet-n"${ctl}>${name}${C.icon('plus', 'tog')}</button>` : h`<a href="${u(n.href)}">${name}</a><button class="sheet-t"${ctl} aria-label="${navLabel(n)}: ${s('nav.menu')}">${C.icon('plus', 'tog')}</button>`}</div><div class="sheet-sub" id="sub-${n.key}" hidden>${menuList(n.key)}</div>`}</li>`; })}
    <li${isNews(path) ? raw(' class="cur"') : ''}><a href="${u('whats-new/')}">${C.icon('news', 'lead')}<span>${s('nav.news')}</span></a></li>
  </ul>
  <div class="sheet-foot">${C.waBtn(`${s('nav.talk')} · ${wa.display}`, wa.msg.general(path))}</div>
</div>`;

// Closing contact bar on every page: WhatsApp first, then email.
const cta = (path, msg) => h`<section class="cta" aria-labelledby="cta-h"><div class="wrap">
  <div><h2 id="cta-h">${s('home.ctaH')}</h2><p>${s('home.ctaLead')}</p></div>
  <p class="cta-b">${C.waBtn(`WhatsApp ${wa.display}`, msg || wa.msg.general(path), 'wa', ` title="${s('common.waNote')}"`)}<a class="btn btn-line" href="mailto:${company.email.value}">${C.icon('mail')}<span>${company.email.value}</span></a></p>
</div></section>`;

// The contact bar above already gives WhatsApp and email, so the footer repeats them only on pages without that bar.
const footer = (path, fab, noCta) => h`<footer class="ftr">
  <div class="wrap">
    <div class="ftr-grid">
      <div class="ftr-id">
        <a class="logo" href="${u('')}"><img src="${ctx.asset('img/cph-logo.webp')}" alt="PT Catur Putraharmonis" width="380" height="223" loading="lazy"></a>
        <p>${t('foot.about')}</p>
        ${noCta ? h`<p><a href="mailto:${company.email.value}">${company.email.value}</a><br><a href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa>WhatsApp ${wa.display}</a></p>` : ''}
      </div>
      <nav aria-label="${s('nav.about')}"><h3><a href="${u('about/')}">${s('nav.about')}</a></h3><ul>${SUB.about().map(([href, label]) => h`<li><a href="${u(href)}">${label}</a></li>`)}<li><a href="${u('about/workshop/')}">${s('nav.workshop')}</a></li><li><a href="${u('contact/')}">${s('nav.contact')}</a></li></ul></nav>
      <nav aria-label="${s('nav.products')}"><h3><a href="${u('products/')}">${s('nav.products')}</a></h3><ul>${categories.map((c) => h`<li><a href="${u(`products/${c.slug}/`)}">${L(c.name)}</a></li>`)}<li><a href="${u('about/retail/')}">${s('nav.partners')}</a></li></ul></nav>
      <nav aria-label="${s('nav.industries')}"><h3><a href="${u('industries/')}">${s('nav.industries')}</a></h3><ul>${IG.GROUPS.map((g) => h`<li><a href="${u(`industries/${g.slug}/`)}">${L(g.short)}</a></li>`)}</ul></nav>
      <nav aria-label="${s('nav.services')}"><h3><a href="${u('services/')}">${s('nav.services')}</a></h3><ul>${SG.GROUPS.map((g) => h`<li><a href="${u(`services/${g.slug}/`)}">${L(g.name)}</a></li>`)}</ul></nav>
      <nav class="keep" aria-label="${s('nav.resources')}"><h3>${s('nav.resources')}</h3><ul>${[['resources/', s('nav.productGuides')], ...SUB.tools()].map(([href, label]) => h`<li><a href="${u(href)}">${label}</a></li>`)}</ul></nav>
    </div>
    <div class="ftr-legal">
      <p style="margin:0">&copy; ${new Date().getFullYear()} PT Catur Putraharmonis. ${t('foot.rights')} ${t('foot.brands')} <a href="${u('resources/photo-credits/')}" style="color:inherit">${s('common.photoCredits')}</a></p>
      ${langSwitch(path)}
    </div>
  </div>
</footer>
<a class="wa-fab" href="${fab || wa.msg.general(path)}" target="_blank" rel="noopener" data-wa data-fab>${C.icon('chat')}<span>WhatsApp</span></a>`;

function page({ title, description: descriptionIn, path, section, body, scripts = [], jsonld = [], bundle = false, hero = false, ctaMsg = null, noCta = false, ogImage = null, waFab = null }) {
  const { full, description } = require('./seo').meta(path, title, descriptionIn);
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
<link rel="stylesheet" href="${vAsset('css/compact.css')}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/json" id="search-cfg">${JSON.stringify(SB.cfg()).replace(/</g, '\\u003c')}</script>
<script type="application/ld+json">${JSON.stringify([org, ...jsonld, ...crumbLd(String(body), path, jsonld)]).replace(/</g, '\\u003c')}</script>
</head>
<body data-lang="${ctx.lang}" data-base="${ctx.base}" data-pub="${ctx.pubBase()}" data-lang-path="${ctx.LANGS[ctx.lang].path}"${hero ? ' data-hero' : ''}${bundle ? ` data-bundle="${ctx.asset(`data/${ctx.lang}.json`)}"` : ''}>
${header(section, path)}
<main id="main" tabindex="-1">
${body}
${noCta ? '' : cta(path, ctaMsg)}
</main>
${footer(path, waFab, noCta)}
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

module.exports = { page, catImg };
