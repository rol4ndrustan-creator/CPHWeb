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
    <div class="facts rv rv-d2">
      <div><b>1972</b><span>Bengkel Mahaputra, Makassar</span></div>
      <div><b>${fmt(area)}+</b><span>${s('home.f3')}</span></div>
      <div><b>${clients.groups.reduce((a, g) => a + g.items.length, 0)}+</b><span>${s('home.clientsH')}</span></div>
      <div><b>${company.recognition.items.reduce((n, r) => n + r.awards.length, 0)}</b><span>${s('home.fAw').replace('{n}', company.recognition.items.length)}</span></div>
    </div>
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
    return out;
  };
  return h`<section class="sec dark" aria-labelledby="prod-h"><div class="wrap">
  ${C.sectionHead(s('home.productsH'), s('home.productsLead'), { href: u('products/'), label: s('nav.allProducts') }, '02 · ' + s('nav.products'))}
  <div class="ptabs" role="tablist" aria-label="${s('nav.products')}" data-ptabs>${categories.map((c, i) => h`<button type="button" class="ptab" role="tab" id="pt-${c.slug}" aria-controls="pp-${c.slug}" aria-selected="${i ? 'false' : 'true'}"${i ? raw(' tabindex="-1"') : ''}><img src="${catImg(c.slug)}" alt="" loading="lazy"><span><strong${i === 0 ? raw(' id="prod-h"') : ''}>${L(c.name)}</strong></span></button>`)}</div>
  ${categories.map((c, i) => h`<div class="ppanel" role="tabpanel" id="pp-${c.slug}" aria-labelledby="pt-${c.slug}">
    <div class="ppanel-head"><p>${blurbs[c.slug]}</p><p class="ppanel-meta"><span>${brandsOf(c.slug).join(' · ')}</span>${C.btn(s('home.viewRange'), u(`products/${c.slug}/`), 'line', 'arrow')}</p></div>
    <ul class="pmini">${pick(c.slug).map((p) => h`<li><a href="${u(`products/${p.category}/${p.slug}/`)}"><span class="pmini-img">${C.productVisual(p)}</span><small>${C.brandName(p.brand)}</small><strong>${p.model}</strong><em>${C.groupName(p)}</em></a></li>`)}</ul>
  </div>`)}
</div></section>`;
}

function industriesSwitch() {
  const G = IG.GROUPS.map((g) => ({ g, list: g.industries.map((x) => industries.find((y) => y.slug === x)) }));
  return h`<section class="sec" aria-labelledby="ind-h"><div class="wrap">
  ${C.sectionHead(s('home.industriesH'), s('home.industriesLead'), null, '03 · ' + s('nav.industries'), 'ind-h')}
  <div class="ind-switch" data-ind>
    <ul class="ind-list ind-list-g">${G.map(({ g, list }, n) => h`<li><a href="${u(`industries/${g.slug}/`)}" data-ind-key="${n}"${n === 0 ? raw(' class="on"') : ''}><strong class="tc">${L(g.name)}</strong><small>${list.map((i) => L(i.name)).join(' · ')}</small>${C.icon('arrow')}</a></li>`)}</ul>
    <div class="ind-stage" data-grow aria-hidden="true">${G.map(({ g, list }, n) => h`<figure class="${n === 0 ? 'on' : ''}" data-ind-fig="${n}">${C.img((list.map((i) => C.stock(`ind-${i.slug}`)).find(Boolean) || { src: list[0].photo }).src, '')}<figcaption><b class="tc">${L(g.toolH)}</b><p>${L(g.lead)}</p></figcaption></figure>`)}</div>
  </div>
</div></section>`;
}

function support() {
  return h`<section class="sec graphite grain" aria-labelledby="sup-h"><div class="wrap support support-g">
  <div>
    <p class="idx rv">04 · ${s('nav.services')}</p>
    <h2 id="sup-h" class="h-l rv" style="margin:20px 0 24px;max-width:15ch">${s('home.supportH')}</h2>
    <p class="lede rv rv-d1">${s('home.supportLead')}</p>
    <p style="margin-top:32px" class="rv"><a class="link" href="${u('services/')}">${s('nav.allServices')}${C.icon('arrow')}</a></p>
  </div>
  <ol class="svc-groups">${SG.GROUPS.map((g, n) => h`<li class="rv rv-d${n + 1}"><a href="${u(`services/${g.slug}/`)}">
    <span class="n">0${n + 1}</span>
    <span><strong class="tc">${L(g.name)}</strong><small>${g.services.map((x) => L(services.find((y) => y.slug === x).name)).join(' · ')}</small><em>${C.icon(g.tool === 'request' ? 'chat' : 'gauge')}${g.tool === 'request' ? s('svc.reqBtn') : s('svc.toolBtn')}</em></span>
    ${C.icon('arrow')}</a></li>`)}</ol>
</div></section>`;
}

function brandWall() {
  const order = ['mobil', 'hankook', 'westlake', 'dunlop', 'maxam', 'michelin', 'maxima', 'gs-astra', 'incoe', 'champoil', 'mrf', 'apollo', 'exxonmobil'];
  const list = order.map((slug) => brands.find((b) => b.slug === slug) || (slug === 'exxonmobil' ? null : null)).filter(Boolean);
  return h`<section class="sec white" aria-labelledby="br-h"><div class="wrap">
  ${C.sectionHead(s('home.brandsH'), s('home.brandsLead'), null, '05 · ' + s('home.brandsH'), 'br-h')}
  <ul class="brand-wall rv">${list.map((b) => h`<li><small>${b.categories.map((c) => L(categories.find((x) => x.slug === c).name)).join(' / ')}</small>${b.logo ? C.img(b.logo, b.name) : h`<span class="wm">${b.name}</span>`}</li>`)}</ul>
</div></section>`;
}

function awardsBlock() {
  const rec = company.recognition;
  const all = rec.items.flatMap((r) => r.awards);
  const ys = all.map((a) => a.y);
  const pick = [['Hankook', 'Best of the Best'], ['Dunlop (PT Sumi Rubber Indonesia)', '1st Best Performance Distributor'], ['ExxonMobil', 'Best IL Distributor, Mining Sector'], ['ExxonMobil', 'Circle of Excellence'], ['Michelin', '1st Team Challenge'], ['Astra Otoparts', 'Best Performance Product GS AMB (Kendari)']];
  const hi = pick.map(([by, tt]) => { const g = rec.items.find((r) => r.by === by); return { by: by.replace(/ \(.*\)$/, ''), logo: g.logo, color: g.color,  ink: g.ink, a: g.awards.find((x) => x.t === tt) }; });
  return h`<section class="sec" aria-labelledby="aw-h"><div class="wrap">
  ${C.sectionHead(s('home.awH'), s('home.awLead'), { href: u('about/') + '#awards', label: s('home.awLink') }, '06 · ' + s('home.awIdx'), 'aw-h')}
  <div class="award-stats rv">
    <div class="aw-key">${C.icon('trophy')}<b>${all.length}</b><span>${s('about.awStat1')}</span></div>
    <div><b>${rec.items.length}</b><span>${s('about.awStat2')}</span></div>
    <div><b>${Math.min(...ys)}–${Math.max(...ys)}</b><span>${s('about.awStat3')}</span></div>
    <div><b>MURI</b><span>${L(rec.muri)}</span></div>
  </div>
  <ul class="aw-hi">${hi.map((x, i) => h`<li class="rv rv-d${i % 3}" style="--aw:${x.color};--aw-ink:${x.ink}"><span class="aw-hi-top">${x.logo ? C.img(x.logo, '', { sizes: '120px' }) : ''}<span class="aw-yr">${C.icon('trophy')}${x.a.y}</span></span><strong>${x.a.t}</strong><small>${x.by}</small></li>`)}</ul>
</div></section>`;
}

function network() {
  return h`<section class="sec dark" aria-labelledby="net-h"><div class="wrap">
  ${C.sectionHead(s('home.networkH'), s('home.networkLead'), { href: u('about/network/'), label: s('nav.network') }, '07 · ' + s('nav.network'), 'net-h')}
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
  <div class="wrap">${C.sectionHead(s('home.clientsH'), s('home.clientsLead'), { href: u('about/customers/'), label: s('home.clientsLink') }, '08 · ' + s('nav.customers'), 'cl-h')}</div>
  ${row(all.slice(0, half), false)}${row(all.slice(half), true)}
  <div class="wrap"><p class="small muted" style="margin-top:20px">${s('common.logoNote')}</p></div>
</section>`;
}

module.exports = () => [{
  path: '',
  html: page({
    title: s('home.title'), description: s('home.desc'), path: '', section: 'home', hero: true,
    body: h`${hero()}${story()}${chapters()}${industriesSwitch()}${support()}${brandWall()}${awardsBlock()}${network()}${clientWall()}`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PT Catur Putraharmonis', url: ctx.abs(''), inLanguage: ctx.LANGS[ctx.lang].html }],
  }),
}];
