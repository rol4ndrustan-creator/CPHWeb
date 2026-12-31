// Homepage V3.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page, catImg, catDims } = require('../lib/layout');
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

function hero() {
  const shots = [['makassar-drum-aisle', 'Makassar · Jl. Prof. Ir. Sutami'], ['kendari-tire-racks', 'Kendari · Jl. Y Wayong'], ['jakarta-racking-aisle', 'Jakarta · Koja'], ['kendari-drum-hall', 'Kendari · drum hall']];
  return h`<section class="hero grain" aria-labelledby="hero-h">
  <div class="hero-media" data-hero-seq>
    ${shots.map(([src, cap], i) => h`<figure class="${i === 0 ? 'on' : ''}" data-cap="${cap}">${C.img(src, '', i === 0 ? { eager: true, sizes: '100vw' } : { sizes: '100vw' })}</figure>`)}
    <video class="hero-film" muted loop playsinline preload="none" aria-hidden="true" data-hero-film data-wide="${ctx.asset('video/hero')}" data-tall="${ctx.asset('video/hero-tall')}" data-shot="3.5"></video>
  </div>
  <img class="hero-tire" src="${ctx.asset('img/products/tires/ms401.webp')}" alt="" data-hero-tire width="232" height="174">
  <p class="hero-cap" aria-hidden="true"><i></i><span data-hero-cap>${shots[0][1]}</span></p>
  <div class="wrap hero-in">
    <h1 id="hero-h"><span class="ln"><span>${s('home.h1a')}</span></span><span class="ln"><span><em>${s('home.h1b')}</em></span></span></h1>
    <p class="lede rise rise-d1">${s('home.lead')}</p>
    <div class="actions rise rise-d2">
      ${C.btn(s('home.explore'), u('products/'), 'red', 'arrow')}
      ${C.waBtn(s('nav.talk'), wa.msg.general(''), 'line')}
    </div>
    <div class="hero-strip n4 rise rise-d3">
      <div><b>1972</b><span>${s('home.f1')}</span></div>
      <div><b>${branches.length}</b><span>${s('home.f2')}</span></div>
      <div><b>${fmt(area)}+</b><span>${s('home.f3')}</span></div>
      <div><b>${company.recognition.items.reduce((n, r) => n + r.awards.length, 0)}</b><span>${s('home.f4')}</span></div>
    </div>
  </div>
</section>`;
}

function story() {
  return h`<section class="sec" aria-labelledby="story-h"><div class="wrap story">
  <div class="story-copy">
    <p class="idx rv">01 · ${s('nav.about')}</p>
    <h2 id="story-h" class="h-l rv" style="margin:20px 0 28px;max-width:16ch">${s('home.storyH')}</h2>
    <p class="big rv rv-d1">${s('home.storyP')}</p>
    <p class="rv rv-d2"><a class="link" href="${u('about/history/')}">${s('home.storyLink')}${C.icon('arrow')}</a></p>
  </div>
  <div class="story-media" data-grow>
    <figure class="rv-img">${C.img('makassar-tire-aisle', L({ en: 'Truck tires stacked along an aisle in the CPH Makassar warehouse', id: 'Ban truk tersusun di sepanjang lorong gudang CPH Makassar', zh: 'CPH 望加锡仓库通道旁堆放的卡车轮胎' }))}</figure>
    <figure class="rv-img rv-d1">${C.img('makassar-branch-frontage', L({ en: 'CPH Makassar branch frontage with delivery trucks', id: 'Tampak depan cabang CPH Makassar dengan truk pengiriman', zh: 'CPH 望加锡分公司门面及送货卡车' }))}</figure>
    <figure class="rv-img rv-d2">${C.img('morowali-office-exterior', L({ en: 'CPH Morowali office and warehouse', id: 'Kantor dan gudang CPH Morowali', zh: 'CPH 莫罗瓦利办公室及仓库' }))}</figure>
  </div>
</div></section>`;
}

// Products: one compact block, a tab per category with real models (brand-mixed, photos first).
function chapters() {
  const blurbs = { tires: s('catIntro.tires'), lubricants: s('catIntro.lubricants'), grease: s('catIntro.grease'), batteries: s('catIntro.batteries') };
  const pick = (cat) => {
    const list = products.filter((p) => p.category === cat && p.image);
    const out = []; const seen = {};
    for (let round = 0; out.length < 6 && round < 6; round++) list.forEach((p) => { if (out.length < 6 && !out.includes(p) && (seen[p.brand] || 0) === round) { out.push(p); seen[p.brand] = round + 1; } });
    const { rank } = require('../lib/order');
    return out.map((p, i) => [p, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map((x) => x[0]);
  };
  return h`<section class="sec dark" aria-labelledby="prod-h"><div class="wrap">
  ${C.sectionHead(s('home.productsH'), s('home.productsLead'), { href: u('products/'), label: s('nav.allProducts') }, '01 · ' + s('nav.products'))}
  <div class="ptabs" role="tablist" aria-label="${s('nav.products')}" data-ptabs>${categories.map((c, i) => h`<button type="button" class="ptab" role="tab" id="pt-${c.slug}" aria-controls="pp-${c.slug}" aria-selected="${i ? 'false' : 'true'}"${i ? raw(' tabindex="-1"') : ''}><img src="${catImg(c.slug)}" alt="" loading="lazy"><span><strong${i === 0 ? raw(' id="prod-h"') : ''}>${L(c.name)}</strong></span></button>`)}</div>
  ${categories.map((c, i) => h`<div class="ppanel" role="tabpanel" id="pp-${c.slug}" aria-labelledby="pt-${c.slug}">
    <div class="ppanel-head"><p>${blurbs[c.slug]}</p><p class="ppanel-meta"><span>${brandsOf(c.slug).join(' · ')}</span>${C.btn(s('home.viewRange'), u(`products/${c.slug}/`), 'line', 'arrow')}</p></div>
    <ul class="pmini">${pick(c.slug).map((p) => h`<li><a href="${u(`products/${p.category}/${p.slug}/`)}"><span class="pmini-img">${C.productVisual(p)}</span><small>${C.brandName(p.brand)}</small><strong>${p.model}</strong><em>${C.groupName(p)}</em></a></li>`)}</ul>
  </div>`)}
</div></section>`;
}

// Industries and technical services in one band: two scannable columns, each row links on.
function fieldBand() {
  const G = IG.GROUPS.map((g) => ({ g, list: g.industries.map((x) => industries.find((y) => y.slug === x)) }));
  return h`<section class="sec graphite grain fb-sec" aria-labelledby="fb-h"><div class="wrap">
  ${C.sectionHead(s('home.fieldH'), s('home.fieldLead'), null, '02 · ' + s('nav.indsvc'), 'fb-h')}
  <div class="fb">
    <div class="fb-col"><h3 class="fb-k">${s('nav.industries')}</h3>
      <ul class="fb-list">${G.map(({ g, list }) => h`<li><a href="${u(`industries/${g.slug}/`)}"><span class="fb-ph">${C.img((list.map((i) => C.stock(`ind-${i.slug}`)).find(Boolean) || { src: list[0].photo }).src, '', { sizes: '96px' })}</span><span><strong class="tc">${L(g.name)}</strong><small>${list.map((i) => L(i.name)).join(' · ')}</small></span>${C.icon('arrow')}</a></li>`)}</ul>
      <p class="fb-more"><a class="link" href="${u('industries/')}">${s('nav.industries')}${C.icon('arrow')}</a></p></div>
    <div class="fb-col"><h3 class="fb-k">${s('nav.services')}</h3>
      <ul class="fb-list">${SG.GROUPS.map((g, n) => h`<li><a href="${u(`services/${g.slug}/`)}"><span class="fb-n">0${n + 1}</span><span><strong class="tc">${L(g.name)}</strong><small>${g.services.map((x) => L(services.find((y) => y.slug === x).name)).join(' · ')}</small></span>${C.icon('arrow')}</a></li>`)}</ul>
      <p class="fb-more"><a class="link" href="${u('services/')}">${s('nav.allServices')}${C.icon('arrow')}</a></p></div>
  </div>
</div></section>`;
}

// Brand logos and customer logos, appended to the awards band so all proof sits in one place.
function proofRows() {
  const order = ['mobil', 'westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'maxima', 'gs-astra', 'incoe', 'champoil', 'mrf', 'apollo'];
  const list = order.map((slug) => brands.find((b) => b.slug === slug)).filter((b) => b && b.logo);
  const all = clients.groups.flatMap((g) => g.items);
  return h`<div class="wrap pr">
  <div class="pr-row"><h3 class="pr-k">${s('home.brandsH')}</h3><ul class="pr-brands">${list.map((b) => h`<li>${C.img(b.logo, b.name, { sizes: '120px' })}</li>`)}</ul></div>
  <div class="pr-row"><h3 class="pr-k">${s('home.clientsH')}</h3><div class="marquee pr-cl"><div class="marquee-row">${[...all, ...all].map((c, i) => h`<span${i >= all.length ? raw(' aria-hidden="true"') : ''}>${C.img(c.logo, i >= all.length ? '' : c.name)}</span>`)}</div></div>
    <p class="pr-note"><a class="link" href="${u('about/customers/')}">${s('home.clientsLink')}${C.icon('arrow')}</a> <span>${s('common.logoNote')}</span></p></div>
</div>`;
}

function network() {
  return h`<section class="sec dark" aria-labelledby="net-h"><div class="wrap">
  ${C.sectionHead(s('home.networkH'), s('home.networkLead'), { href: u('about/network/'), label: s('nav.network') }, '04 · ' + s('nav.network'), 'net-h')}
  <div class="net" data-net>
    ${networkMap(branches, { id: 'home-map' })}
    <ul class="branch-list">${branches.map((b) => h`<li><button type="button" data-branch="${b.slug}">${C.img(b.photos[0].src.replace('.webp', ''), '', { sizes: '80px' })}<span><strong>${b.city}</strong><span>${L(b.role)}</span></span><b>${b.area.value ? `${fmt(b.area.value)} m²` : ''}</b></button></li>`)}</ul>
  </div>
</div></section>`;
}

module.exports = () => [{
  path: '',
  html: page({
    title: s('home.title'), description: s('home.desc'), path: '', section: 'home', hero: true,
    body: h`${hero()}${chapters()}${fieldBand()}${require('../lib/trophies').strip(proofRows())}${network()}`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PT Catur Putraharmonis', url: ctx.abs(''), inLanguage: ctx.LANGS[ctx.lang].html }],
  }),
}];
