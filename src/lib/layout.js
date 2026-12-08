// Page shell on the taste-skill system (assets/kit): fixed nav, main, footer.closing.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const site = require('../data/site');
const branches = require('../data/branches');
const categories = require('../data/categories');
const { review, visible } = require('./components');
const references = require('../data/references');

const ARROW = raw('<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>');

// Nav order is fixed by the brief. Industries, support, distribution and about live on the home page.
const NAV = [
  { key: 'products', label: 'Products', href: 'products/' },
  { key: 'industries', label: 'Industries', href: '#industries' },
  { key: 'support', label: 'Technical Support', href: '#support' },
  { key: 'distribution', label: 'Distribution', href: '#distribution' },
  { key: 'about', label: 'About CPH', href: '#about' },
];
const homeLink = (hash, isHome) => (isHome ? hash : ctx.url('') + hash);
const navHref = (n, isHome) => (n.href.startsWith('#') ? homeLink(n.href, isHome) : ctx.url(n.href));

const header = (section) => {
  const isHome = section === 'home';
  return h`<header class="nav nav--split">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="${ctx.url('')}" aria-label="PT Catur Putraharmonis, home"><img class="cph-logo" src="${ctx.asset('img/cph-logo.png')}" alt="" width="380" height="223"></a>
    <nav class="nav__links" aria-label="Main">
      ${NAV.map((n) => h`<div class="nav__item"><a class="nav__link" href="${navHref(n, isHome)}"${raw(n.key === section || (n.key === 'products' && section === 'retail') ? ' aria-current="page"' : '')}>${n.label}</a></div>`)}
    </nav>
    <div class="nav__actions">
      <a class="nav__link rfq-tray" href="${ctx.url('request-a-quote/')}" data-rfq-tray>RFQ list <span class="rfq-count" data-rfq-count>0</span></a>
      <a class="btn btn--primary" href="${ctx.url('request-a-quote/')}">Request a quote</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</header>`;
};

const footer = (section, close) => {
  const isHome = section === 'home';
  return h`<footer class="footer closing${close === false ? ' closing--plain' : ''}" id="contact" aria-label="Contact and links">
  <div class="wrap">
    ${close === false ? '' : h`<div class="closing__cta close--word">
      <div class="section-head--split">
        <div><h2 id="close-h">Request a quote</h2><p class="t-lead">Send sizes, specifications and quantities. A CPH sales team member replies with a quotation or with questions.</p></div>
        <a class="btn btn--primary" href="${ctx.url('request-a-quote/')}">Request a quote${ARROW}</a>
      </div>
      <p class="close__word" aria-hidden="true">Since 1972</p>
    </div>`}
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <img class="cph-logo cph-logo--foot" src="${ctx.asset('img/cph-logo.png')}" alt="PT Catur Putraharmonis" width="380" height="223" loading="lazy">
          <p class="footer__lede">Tires, lubricants, grease and batteries for Sulawesi and Eastern Indonesia.</p>
        </div>
        <div class="span-2 footer__col"><h3>Products</h3><ul>
          ${categories.map((c) => h`<li><a href="${ctx.url(`products/?category=${c.slug}`)}">${c.name}</a></li>`)}
          <li><a href="${ctx.url('dunlop-falken/')}">Dunlop &amp; Falken range</a></li>
        </ul></div>
        <div class="span-2 footer__col"><h3>Warehouses</h3><ul>
          ${branches.map((b) => h`<li><a href="${homeLink('#distribution', isHome)}">${b.city}</a></li>`)}
        </ul></div>
        <div class="span-2 footer__col"><h3>Company</h3><ul>
          <li><a href="${homeLink('#about', isHome)}">About CPH</a></li>
          ${visible(references) ? h`<li><a href="${homeLink('#customers', isHome)}">Customers</a></li>` : ''}
          <li><a href="${homeLink('#support', isHome)}">Technical support</a></li>
        </ul></div>
        <div class="span-2 footer__col"><h3>Contact</h3><ul>
          <li><a href="${ctx.url('request-a-quote/')}">Request a quote</a></li>
          <li><a href="mailto:${site.company.email.value}">Email the sales team</a></li>
        </ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; ${new Date().getFullYear()} PT Catur Putraharmonis ${review(site.company.legalNameNote)}</span>
        ${ctx.review ? h`<button type="button" class="link review-toggle" data-review-toggle aria-pressed="true">Hide review tags</button>` : ''}
      </div>
    </div>
  </div>
</footer>`;
};

const reviewBar = () => (ctx.review ? h`<div class="review-bar" data-review-bar><p><strong>Review build.</strong><span class="review-bar-more"> Yellow tags mark facts waiting for owner confirmation.</span></p><button type="button" data-review-toggle aria-pressed="true">Hide tags</button></div>` : '');

function page({ title, description, path, section, body, scripts = [], moments = [], close, kind = 'product' }) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'PT Catur Putraharmonis', alternateName: 'CPH',
    url: 'https://www.catur-putraharmonis.com/', email: site.company.email.value,
    address: { '@type': 'PostalAddress', streetAddress: 'Jl. Prof. Ir. Sutami', addressLocality: 'Makassar', addressRegion: 'South Sulawesi', addressCountry: 'ID' },
  };
  return `<!doctype html>
<html lang="${ctx.lang}" data-type="${kind}" data-radius="sharp" data-buttons="block" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${h`${title}`}</title>
<meta name="description" content="${h`${description}`}">
<meta property="og:type" content="website">
<meta property="og:title" content="${h`${title}`}">
<meta property="og:description" content="${h`${description}`}">
<meta property="og:image" content="${ctx.asset('img/share.jpg')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${ctx.asset('img/cph-mark.png')}" type="image/png">
<meta name="theme-color" content="#ffffff">
<!-- canonical: ${ctx.abs(path)} once the domain points here -->
${ctx.review ? '<meta name="robots" content="noindex, nofollow">' : ''}
<meta name="site-kind" content="other">
<meta name="page-type" content="${kind}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${ctx.asset('kit/system.css')}">
<link rel="stylesheet" href="${ctx.asset('kit/ui/cards.css')}">
<link rel="stylesheet" href="${ctx.asset('kit/motion/motion.css')}">
<link rel="stylesheet" href="${ctx.asset('kit/layout/layout.css')}">
<link rel="stylesheet" href="${ctx.asset('kit/icons/icon.css')}">
<style>
:root {
  --p-bg: #ffffff; --p-surface: #e9e9e7; --p-ink: #1a1a1a; --p-muted: #5c5b57;
  --p-accent: #bd1026; --p-accent-ink: #ffffff; --p-action: #bd1026; --p-action-ink: #ffffff;
  --p-inv-bg: #1a1a1a; --p-inv-surface: #262626; --p-inv-ink: #f5f5f3; --p-inv-muted: #a3a29e;
  --p-inv-accent: #f5f5f3; --p-inv-accent-ink: #1a1a1a; --p-inv-action: #f5f5f3; --p-inv-action-ink: #1a1a1a;
  --font-display: "Archivo", system-ui, sans-serif;
  --font-text: "Archivo", system-ui, sans-serif;
  --display-weight: 700;
  --display-tracking: -0.005em;
  --display-tracking-xl: -0.01em;
  --display-stretch: 68%;
  --ly-scale: 1.08;
}
</style>
<link rel="stylesheet" href="${ctx.asset('css/cph.css')}">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
${moments.length ? `<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="${ctx.asset('kit/moments/moments.js')}"><link rel="modulepreload" href="${ctx.asset('kit/moments/lib.js')}">
${moments.map((m) => `<link rel="modulepreload" href="${ctx.asset(`kit/moments/${m}/moment.js`)}">`).join('')}` : ''}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="${ctx.review ? 'is-review' : ''}">
<!-- type: product (a distributor of physical goods, site-kind other)
     deal: hero photo (data-calm left), nav split, close word, footer columns, rhythm dark-band, buttons block, logo: the client's own
     palette: the client's own (CPH red #BD1026 on white, concrete #E9E9E7, ink #1A1A1A); type: archivo at 68% width, 700
     moments: photo-chapters (#distribution), word-highlight (#about) -->
${header(section)}
<main id="top">
${body}
</main>
${footer(section, close)}
<script type="module" src="${ctx.asset('kit/system.js')}"></script>
<script type="module" src="${ctx.asset('kit/motion/motion.js')}"></script>
<script type="module" src="${ctx.asset('kit/layout/layout.js')}"></script>
<script src="${ctx.asset('js/site.js')}" defer></script>
${scripts.map((s) => `<script src="${ctx.asset('js/' + s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

module.exports = { page, ARROW };
