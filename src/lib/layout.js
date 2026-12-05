const { h, raw } = require('./html');
const ctx = require('./ctx');
const site = require('../data/site');
const categories = require('../data/categories');
const services = require('../data/services');
const branches = require('../data/branches');
const { icon, review, visible } = require('./components');
const references = require('../data/references');
const awards = require('../data/awards');

const header = (section) => h`<header class="site-header" data-header>
  <div class="wrap header-bar">
    <a class="brand" href="${ctx.url('')}" aria-label="PT Catur Putraharmonis, home">
      <img src="${ctx.asset('img/cph-logo.png')}" alt="PT Catur Putraharmonis" width="380" height="223">
    </a>
    <nav class="primary-nav" id="primary-nav" aria-label="Main">
      <ul>
        ${site.nav.map((n) => h`<li><a href="${ctx.url(n.href)}"${raw(n.key === section ? ' aria-current="true"' : '')}>${n.label}</a></li>`)}
        <li class="nav-rfq-mobile"><a href="${ctx.url('request-a-quote/')}">Request a Quote</a></li>
      </ul>
    </nav>
    <div class="header-actions">
      <a class="rfq-tray" href="${ctx.url('request-a-quote/')}" data-rfq-tray aria-label="RFQ list, 0 items">
        ${icon('list')}<span class="rfq-tray-label">RFQ list</span><span class="rfq-count" data-rfq-count>0</span>
      </a>
      <a class="btn btn-primary btn-header" href="${ctx.url('request-a-quote/')}"${raw(section === 'rfq' ? ' aria-current="true"' : '')}><span>Request a Quote</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-menu-toggle>
        <span class="when-closed">${icon('menu')}<span class="sr-only">Open menu</span></span>
        <span class="when-open">${icon('close')}<span class="sr-only">Close menu</span></span>
      </button>
    </div>
  </div>
</header>`;

const footer = () => h`<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-id">
      <span class="footer-logo"><img src="${ctx.asset('img/cph-logo.png')}" alt="PT Catur Putraharmonis" width="380" height="223" loading="lazy"></span>
      <p>Tires, lubricants, grease and batteries for fleet and industrial operations in Sulawesi and Eastern Indonesia, supported from Jakarta. Started in Makassar in 1972.</p>
      <p class="mono"><a href="mailto:${site.company.email.value}">${site.company.email.value}</a></p>
      ${review(site.company.phone.note)}
    </div>
    <nav aria-label="Products"><h2>Products</h2><ul>
      ${categories.map((c) => h`<li><a href="${ctx.url(`products/${c.slug}/`)}">${c.name}</a></li>`)}
      <li><a href="${ctx.url('products/brands/')}">Brands</a></li>
      <li><a href="${ctx.url('products/')}">Product finder</a></li>
    </ul></nav>
    <nav aria-label="Technical support"><h2>Technical support</h2><ul>
      ${services.items.filter((s) => s.lead).map((s) => h`<li><a href="${ctx.url(`technical-support/${s.slug}/`)}">${s.name}</a></li>`)}
      <li><a href="${ctx.url('technical-support/')}">All programs</a></li>
    </ul></nav>
    <nav aria-label="Distribution"><h2>Distribution</h2><ul>
      ${branches.map((b) => h`<li><a href="${ctx.url(`distribution/${b.slug}/`)}">${b.city}</a></li>`)}
    </ul></nav>
    <nav aria-label="Company"><h2>Company</h2><ul>
      <li><a href="${ctx.url('about/')}">About CPH</a></li>
      ${visible(references) ? h`<li><a href="${ctx.url('about/customers/')}">Customer references</a></li>` : ''}
      ${visible(awards) ? h`<li><a href="${ctx.url('about/awards/')}">Recognition</a></li>` : ''}
      <li><a href="${ctx.url('request-a-quote/')}">Request a quote</a></li>
      <li><a href="${ctx.url('contact/')}">Contact</a></li>
    </ul></nav>
  </div>
  <div class="wrap footer-legal">
    <p>© ${new Date().getFullYear()} ${site.company.name} ${review(site.company.legalNameNote)}</p>
    <p class="lang-switch" aria-label="Language">
      <span aria-current="true">English</span>
      <span class="lang-soon" title="After design approval">Bahasa Indonesia</span>
      <span class="lang-soon" lang="zh-Hans" title="After design approval">简体中文</span>
    </p>
  </div>
</footer>`;

const reviewBar = () => (ctx.review ? h`<div class="review-bar" data-review-bar>
  <div class="wrap"><p><strong>Review build.</strong> <span class="review-bar-more">Yellow markers show facts, names and programs awaiting owner confirmation. They and the items they mark are removed from the production build.</span></p>
  <button type="button" data-review-toggle aria-pressed="true">Hide markers</button></div>
</div>` : '');

function page({ title, description, path, section, body, jsonld, scripts = [], bodyClass = '' }) {
  const fullTitle = path === '' ? title : `${title} | PT Catur Putraharmonis`;
  const ld = [{
    '@context': 'https://schema.org', '@type': 'Organization', name: 'PT Catur Putraharmonis', alternateName: 'CPH',
    url: 'https://www.catur-putraharmonis.com/', email: 'support@catur-putraharmonis.com', foundingLocation: 'Makassar, South Sulawesi',
    address: { '@type': 'PostalAddress', streetAddress: 'Jl. Prof. Ir. Sutami No. 12 (Tol)', addressLocality: 'Makassar', postalCode: '90212', addressRegion: 'South Sulawesi', addressCountry: 'ID' },
  }].concat(jsonld || []);
  return `<!DOCTYPE html>
<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h`${fullTitle}`}</title>
<meta name="description" content="${h`${description}`}">
<link rel="canonical" href="${ctx.abs(path)}">
${ctx.review ? '<meta name="robots" content="noindex, nofollow">' : ''}
<meta property="og:title" content="${h`${fullTitle}`}">
<meta property="og:description" content="${h`${description}`}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#181818">
<link rel="icon" href="${ctx.asset('img/cph-mark.png')}">
<link rel="preload" href="${ctx.asset('fonts/archivo-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.asset('fonts/archivo-narrow-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ctx.asset('css/site.css')}">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="${bodyClass}${ctx.review ? ' is-review' : ''}" data-base="${ctx.base}" data-lang="${ctx.lang}">
<a class="skip-link" href="#main">Skip to content</a>
${reviewBar()}
${header(section)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
<script src="${ctx.asset('js/site.js')}" defer></script>
${scripts.map((s) => `<script src="${ctx.asset('js/' + s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

module.exports = { page };
