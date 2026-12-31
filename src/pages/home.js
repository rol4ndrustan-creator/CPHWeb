// Homepage: a mosaic of tiles (2026-12-31).
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s } = require('../lib/i18n');
const C = require('../lib/components');
const { page, catImg } = require('../lib/layout');
const { networkMap } = require('./shared');
const categories = require('../../data/categories.json');
const SG = require('../lib/svcgroups');
const IG = require('../lib/indgroups');
const branches = require('../../data/branches.json');
const brands = require('../../data/brands.json');
const clients = require('../../data/clients.json');
const wa = require('../lib/wa');
const TR = require('../lib/trophies');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const u = (p) => ctx.url(p);
const area = branches.reduce((a, b) => a + (b.area.value || 0), 0);
const fmt = (n) => n.toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US');
const brandsOf = (cat) => [...new Set(products.filter((p) => p.category === cat).map((p) => C.brandName(p.brand)))];

// One mosaic: each block is a tile, so the whole offer fits in about two screens.
// The company comes first: its name over its own warehouse, then its building.
const hero = () => h`<section class="hm-t hm-hero" aria-labelledby="hero-h">
  ${C.img('makassar-drum-aisle', '', { eager: true, sizes: '(max-width: 960px) 100vw, 66vw' })}
  <div class="hm-hero-in">
    <p class="hm-name">PT Catur Putraharmonis</p>
    <h1 id="hero-h">${s('home.h1')}</h1>
    <p class="hm-lead">${s('home.lead2')}</p>
    <p class="actions">${C.btn(s('home.btnProducts'), u('products/'), 'red', 'arrow')}${C.waBtn('WhatsApp', wa.msg.general(''))}</p>
  </div>
</section>`;

const story = () => h`<section class="hm-t hm-story" aria-labelledby="story-h">
  <figure>${C.img('cph-mahaputra-frontage', s('home.signAlt'), { sizes: '(max-width: 960px) 100vw, 460px' })}</figure>
  <div>
    <h2 id="story-h">${s('home.storyH')}</h2>
    <p>${s('home.storyS')}</p>
    <p><a class="link" href="${u('about/')}">${s('nav.about')}${C.icon('arrow')}</a></p>
    <ul class="hm-facts"><li><b>1972</b><span>${s('home.f1')}</span></li><li><b>${branches.length}</b><span>${s('home.f2')}</span></li><li><b>${fmt(area)}+</b><span>${s('home.f3')}</span></li></ul>
  </div>
</section>`;

const range = () => h`<section class="hm-range" aria-labelledby="prod-h"><h2 id="prod-h" class="sr-only">${s('home.productsH')}</h2>
  <ul>${categories.map((c) => h`<li><a class="hm-t hm-cat" href="${u(`products/${c.slug}/`)}"><span><b class="tc">${L(c.name)}</b><small>${brandsOf(c.slug).join(', ')}</small></span><img src="${catImg(c.slug)}" alt="" loading="lazy"></a></li>`)}</ul>
</section>`;

function brandTile() {
  const order = ['mobil', 'westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'maxima', 'gs-astra', 'incoe', 'champoil', 'mrf', 'apollo'];
  const list = order.map((slug) => brands.find((b) => b.slug === slug)).filter(Boolean);
  return h`<section class="hm-t hm-brands" aria-labelledby="br-h"><h2 id="br-h">${s('home.brandsH')}</h2>
  <ul>${list.map((b) => h`<li>${b.logo ? C.img(b.logo, b.name) : h`<b>${b.name}</b>`}</li>`)}</ul>
</section>`;
}

const awards = () => h`<section class="hm-t hm-aw" aria-labelledby="aw-h">
  <div><h2 id="aw-h"><b>${TR.COUNT}</b> <span>${s('about.awStat1')}</span></h2><p><a class="link" href="${u('about/awards/')}">${s('home.awLink')}${C.icon('arrow')}</a></p></div>
  ${TR.moving()}
</section>`;

const network = () => h`<section class="hm-t hm-net" aria-labelledby="net-h">
  ${networkMap(branches, { id: 'home-map', view: '235 62 560 340', still: true })}
  <h2 id="net-h">${s('home.networkH')}</h2>
  <ul>${[...branches].sort((a, b) => (b.area.value || 0) - (a.area.value || 0)).map((b) => h`<li><a href="${u('about/network/')}#fac-${b.slug}"><b>${b.city}</b><span>${b.area.value ? `${fmt(b.area.value)} m²` : ''}</span></a></li>`)}</ul>
  <p><a class="link" href="${u('about/network/')}">${s('nav.network')}${C.icon('arrow')}</a></p>
</section>`;

function customers() {
  const all = clients.groups.flatMap((g) => g.items);
  const n = Math.ceil(all.length / 3);
  const row = (items, rev) => h`<div class="marquee"><div class="marquee-row${rev ? ' rev' : ''}">${[...items, ...items].map((c, i) => h`<span${i >= items.length ? raw(' aria-hidden="true"') : ''}>${C.img(c.logo, i >= items.length ? '' : c.name)}</span>`)}</div></div>`;
  return h`<section class="hm-t hm-cust" aria-labelledby="cl-h">
  <div class="hm-top"><h2 id="cl-h">${s('home.clientsH')}</h2><a class="link" href="${u('about/customers/')}">${s('home.clientsLink')}${C.icon('arrow')}</a></div>
  ${[0, 1, 2].map((k) => row(all.slice(k * n, (k + 1) * n), k === 1))}
  <p class="small muted">${s('common.logoNote')}</p>
</section>`;
}

const listTile = (id, title, href, rows) => h`<section class="hm-t hm-list" aria-labelledby="${id}">
  <h2 id="${id}"><a href="${u(href)}">${title}</a></h2>
  <ul>${rows.map(([to, name]) => h`<li><a href="${u(to)}"><b class="tc">${name}</b>${C.icon('arrow')}</a></li>`)}</ul>
</section>`;

module.exports = () => [{
  path: '',
  html: page({
    title: s('home.title'), description: s('home.desc'), path: '', section: 'home',
    body: h`<div class="hm"><div class="wrap">${hero()}${story()}${range()}${brandTile()}${awards()}${network()}${customers()}${require('./news').homeRow()}${listTile('ind-h', s('nav.industries'), 'industries/', IG.GROUPS.map((g) => [`industries/${g.slug}/`, L(g.name)]).concat([['products/lubricants/power-plant/', s('pw.name')]]))}${listTile('svc-h', s('nav.services'), 'services/', SG.GROUPS.map((g) => [`services/${g.slug}/`, L(g.name)]).concat([['about/workshop/', s('nav.workshop')]]))}</div></div>`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PT Catur Putraharmonis', url: ctx.abs(''), inLanguage: ctx.LANGS[ctx.lang].html }],
  }),
}];
