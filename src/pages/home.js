// Homepage V3.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s } = require('../lib/i18n');
const C = require('../lib/components');
const { page, catImg } = require('../lib/layout');
const { networkMap } = require('./shared');
const categories = require('../../data/categories.json');
const industries = require('../../data/industries.json');
const SG = require('../lib/svcgroups');
const IG = require('../lib/indgroups');
const services = require('../../data/services.json');
const branches = require('../../data/branches.json');
const brands = require('../../data/brands.json');
const clients = require('../../data/clients.json');
const company = require('../../data/company.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const u = (p) => ctx.url(p);
const area = branches.reduce((a, b) => a + (b.area.value || 0), 0);
const fmt = (n) => n.toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US');
const brandsOf = (cat) => [...new Set(products.filter((p) => p.category === cat).map((p) => C.brandName(p.brand)))];

// The company opens the page: its name, its own warehouse, what it sells.
function hero() {
  return h`<section class="hero hc" aria-labelledby="hero-h">
<div class="hc-bg" aria-hidden="true">${C.img('makassar-drum-aisle', '', { eager: true, sizes: '100vw' })}</div>
<div class="wrap hc-in">
  <p class="hc-name">PT Catur Putraharmonis</p>
  <h1 id="hero-h">${s('home.h1')}</h1>
  <p class="lede">${s('home.lead2')}</p>
  <div class="actions">${C.btn(s('home.btnProducts'), u('products/'), 'red', 'arrow')}${C.btn(s('nav.about'), u('about/'), 'line')}</div>
</div>
<div class="wrap"><div class="hero-strip n4">
  <div><b>1972</b><span>${s('home.f1')}</span></div>
  <div><b>${branches.length}</b><span>${s('home.f2')}</span></div>
  <div><b>${fmt(area)}+</b><span>${s('home.f3')}</span></div>
  <div><b>${company.recognition.items.reduce((n, r) => n + r.awards.length, 0)}</b><span>${s('home.f4')}</span></div>
</div></div></section>`;
}

function story() {
  return h`<section class="sec" aria-labelledby="story-h"><div class="wrap who">
  <figure>${C.img('cph-mahaputra-frontage', s('home.signAlt'), { sizes: '(max-width: 900px) 100vw, 620px' })}</figure>
  <div>
    <h2 id="story-h" class="h-l">${s('home.storyH')}</h2>
    <p>${s('home.storyP')}</p>
    <ul class="tags">${['overview', 'history', 'network', 'customers', 'awards'].map((k) => h`<li><a href="${u(k === 'overview' ? 'about/' : `about/${k}/`)}">${s('nav.' + k)}</a></li>`)}</ul>
  </div>
</div></section>`;
}

// Four product groups with their brands, then the brand logos.
function range() {
  return h`<section class="sec white" aria-labelledby="prod-h"><div class="wrap">
  ${C.sectionHead(s('home.productsH'), s('home.productsLead'), { href: u('products/'), label: s('nav.allProducts') }, null, 'prod-h')}
  <ul class="lp-cats">${categories.map((c) => h`<li><a href="${u(`products/${c.slug}/`)}"><img src="${catImg(c.slug)}" alt="" loading="lazy"><span><b class="tc">${L(c.name)}</b><small>${brandsOf(c.slug).join(', ')}</small></span></a></li>`)}</ul>
  <h3 class="h-m br-h">${s('home.brandsH')}</h3>
  ${brandWall()}
</div></section>`;
}

// Industries and services in one block; their own pages hold the detail.
function serve() {
  const col = (title, href, all, rows) => h`<div><h3 class="h-s">${title}</h3><ul class="lp-list">${rows.map(([to, name, small]) => h`<li><a href="${to}"><b class="tc">${name}</b><span>${small}</span></a></li>`)}</ul><p><a class="link" href="${u(href)}">${all}${C.icon('arrow')}</a></p></div>`;
  return h`<section class="sec" aria-labelledby="serve-h"><div class="wrap">
  <h2 id="serve-h" class="h-l">${s('home.serveH')}</h2>
  <div class="lp-two">
    ${col(s('nav.industries'), 'industries/', s('nav.allIndustries'), IG.GROUPS.map((g) => [u(`industries/${g.slug}/`), L(g.name), g.industries.map((x) => L(industries.find((y) => y.slug === x).name)).join(' · ')]))}
    ${col(s('nav.services'), 'services/', s('nav.allServices'), SG.GROUPS.map((g) => [u(`services/${g.slug}/`), L(g.name), g.services.map((x) => L(services.find((y) => y.slug === x).name)).join(' · ')]))}
  </div>
</div></section>`;
}

function brandWall() {
  const order = ['mobil', 'westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'maxima', 'gs-astra', 'incoe', 'champoil', 'mrf', 'apollo', 'exxonmobil'];
  const list = order.map((slug) => brands.find((b) => b.slug === slug) || (slug === 'exxonmobil' ? null : null)).filter(Boolean);
  return h`<ul class="brand-wall rv">${list.map((b) => h`<li><small>${b.categories.map((c) => L(categories.find((x) => x.slug === c).name)).join(' / ')}</small>${b.logo ? C.img(b.logo, b.name) : h`<span class="wm">${b.name}</span>`}</li>`)}</ul>`;
}

function network() {
  return h`<section class="sec dark" aria-labelledby="net-h"><div class="wrap">
  ${C.sectionHead(s('home.networkH'), s('home.networkLead'), { href: u('about/network/'), label: s('nav.network') }, null, 'net-h')}
  <div class="net" data-net>
    ${networkMap(branches, { id: 'home-map' })}
    <ul class="branch-list">${branches.map((b) => h`<li><button type="button" data-branch="${b.slug}">${C.img(b.photos[0].src.replace('.webp', ''), '', { sizes: '80px' })}<span><strong>${b.city}</strong><span>${L(b.role)}</span></span><b>${b.area.value ? `${fmt(b.area.value)} m²` : ''}</b></button></li>`)}</ul>
  </div>
</div></section>`;
}

function clientWall() {
  const all = clients.groups.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  const row = (items, rev) => h`<div class="marquee"><div class="marquee-row${rev ? ' rev' : ''}">${[...items, ...items].map((c, i) => h`<span${i >= items.length ? raw(' aria-hidden="true"') : ''}>${C.img(c.logo, i >= items.length ? '' : c.name)}</span>`)}</div></div>`;
  return h`<section class="sec light2" aria-labelledby="cl-h">
  <div class="wrap">${C.sectionHead(s('home.clientsH'), s('home.clientsLead'), { href: u('about/customers/'), label: s('home.clientsLink') }, null, 'cl-h')}</div>
  ${row(all.slice(0, half), false)}${row(all.slice(half), true)}
  <div class="wrap"><p class="small muted" style="margin-top:20px">${s('common.logoNote')}</p></div>
</section>`;
}

module.exports = () => [{
  path: '',
  html: page({
    title: s('home.title'), description: s('home.desc'), path: '', section: 'home', hero: true,
    body: h`${hero()}${story()}${range()}${network()}${clientWall()}${require('../lib/trophies').strip()}${serve()}`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PT Catur Putraharmonis', url: ctx.abs(''), inLanguage: ctx.LANGS[ctx.lang].html }],
  }),
}];
