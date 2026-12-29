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

const M = require('../lib/machines');
const V = require('../lib/machineview');
const SB = require('../lib/searchbox');

function hero() {
  const loader = M.bySlug('wheel-loader');
  const quick = ['excavator', 'wheel-loader', 'bulldozer', 'mining-tipper', 'cargo-truck', 'intercity-bus'].map(M.bySlug);
  return h`<section class="hero hx" aria-labelledby="hero-h"><div class="wrap hx-in">
  <div class="hx-copy">
    <h1 id="hero-h">${s('home.h1')}</h1>
    <p class="lede">${s('home.lead2')}</p>
    ${SB.box()}
    <nav class="hx-quick" aria-label="${s('home.pick')}"><ul>${quick.map((m) => h`<li><a href="${u(`machines/${m.slug}/`)}">${C.img(`vehicles/${m.models.find((x) => x.photo).photo}`, '', { sizes: '120px', w: 960, h: 600 })}<span>${L(m.short)}</span></a></li>`)}</ul></nav>
  </div>
  <div class="hx-stage">${V.photo(loader, loader.models[0], { eager: true })}</div>
</div>
<div class="wrap"><div class="hero-strip n4">
  <div><b>1972</b><span>${s('home.f1')}</span></div>
  <div><b>${branches.length}</b><span>${s('home.f2')}</span></div>
  <div><b>${fmt(area)}+</b><span>${s('home.f3')}</span></div>
  <div><b>${company.recognition.items.reduce((n, r) => n + r.awards.length, 0)}</b><span>${s('home.f4')}</span></div>
</div></div></section>`;
}

// Pick a machine; photo, labels and sizes change in place. Each panel links to the machine's page.
function served() {
  const list = M.groups.flatMap((g) => M.machines.filter((m) => m.group === g.key));
  const start = list.find((m) => m.id === 'excavator');
  return h`<section class="sec mc-sec" aria-labelledby="mc-h"><div class="wrap">
  ${C.sectionHead(s('home.mcH'), s('home.mcLead'), { href: u('machines/'), label: s('nav.allMachines') }, null, 'mc-h')}
  <div class="mc" data-mc>
    <div class="mc-list" role="tablist" aria-labelledby="mc-h">${M.groups.map((g) => h`<div role="presentation" class="mc-g"><p role="presentation">${L(g.name)}</p>${M.machines.filter((m) => m.group === g.key).map((m) => h`<button type="button" role="tab" id="mt-${m.id}" data-mc-tab="${m.id}" aria-controls="mc-${m.id}" aria-selected="${m === start}"${m === start ? '' : raw(' tabindex="-1"')}>${L(m.short)}</button>`)}</div>`)}</div>
    <div class="mc-stage">${list.map((m) => { const x = m.models.find((y) => y.photo) || m.models[0] || null; const sizes = [...new Set(m.models.flatMap((y) => y.sizes))].slice(0, 5); return h`<div class="mc-p" role="tabpanel" id="mc-${m.id}" aria-labelledby="mt-${m.id}"${m === start ? '' : raw(' hidden')}>
      <div class="mc-head"><div><h3>${L(m.name)}</h3><p>${L(m.lead)}</p></div>${C.btn(s('mc.open', { n: ctx.lang === 'zh' ? L(m.short) : L(m.short).toLowerCase().replace('suv', 'SUV').replace('akap', 'AKAP') }), u(`machines/${m.slug}/`), 'red', 'arrow')}</div>
      ${x && x.photo ? V.photo(m, x, { sizes: '(max-width: 960px) 100vw, 900px' }) : V.tiles(m)}
      ${sizes.length ? h`<ul class="mc-sizes" aria-label="${s('find.s')}">${sizes.map((z) => h`<li class="mono">${z}</li>`)}</ul>` : ''}
    </div>`; })}</div>
  </div>
</div></section>`;
}

// The tire opens as the page scrolls. Frames are rendered offline by tools/parts/tire.py.
function part() {
  const fs = require('fs'); const dir = require('path').join(__dirname, '../assets/img/parts/tire');
  const count = (d) => (fs.existsSync(`${dir}/${d}`) ? fs.readdirSync(`${dir}/${d}`).filter((f) => f.endsWith('.webp')).length : 0);
  return h`<section class="part dark" aria-labelledby="part-h" data-part data-src="${ctx.asset('img/parts/tire/')}" data-nd="${count('d')}" data-nm="${count('m')}"><div class="part-pin"><div class="wrap part-in">
  <div class="part-copy"><h2 id="part-h">${s('home.partH')}</h2><p class="lede">${s('home.partLead')}</p>
    <ol>${require('../../data/i18n/site.json').part.map((x, i) => h`<li data-step="${i}"${i ? '' : raw(' class="on"')}><b>${L(x.t)}</b><p>${L(x.p)}</p></li>`)}</ol>
    ${C.btn(s('home.partBtn'), u('machines/wheel-loader/'), 'line', 'arrow')}
  </div>
  <figure class="part-fig">${C.img('parts/tire/still', L({ en: 'Cutaway of a radial loader tire: tread, steel belts, casing, liner and bead', id: 'Potongan ban loader radial: tapak, sabuk baja, karkas, liner dan bead', zh: '子午线装载机轮胎剖面：胎面、钢丝带束层、胎体、气密层和胎圈' }), { w: 1000, h: 900, sizes: '(max-width: 760px) 100vw, 55vw' })}<canvas aria-hidden="true" width="1000" height="900"></canvas><figcaption>${s('home.partNote')}</figcaption></figure>
</div></div></section>`;
}

function story() {
  return h`<section class="sec" aria-labelledby="story-h"><div class="wrap story">
  <div class="story-copy">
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
    const list = products.filter((p) => p.category === cat && p.image && !/to confirm/.test(p.label.en));
    const out = []; const seen = {};
    for (let round = 0; out.length < 6 && round < 6; round++) list.forEach((p) => { if (out.length < 6 && !out.includes(p) && (seen[p.brand] || 0) === round) { out.push(p); seen[p.brand] = round + 1; } });
    const { rank } = require('../lib/order');
    return out.map((p, i) => [p, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map((x) => x[0]);
  };
  return h`<section class="sec" aria-labelledby="prod-h"><div class="wrap">
  ${C.sectionHead(s('home.productsH'), s('home.productsLead'), { href: u('products/'), label: s('nav.allProducts') }, null)}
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
  ${C.sectionHead(s('home.industriesH'), s('home.industriesLead'), null, null, 'ind-h')}
  <div class="ind-switch" data-ind>
    <ul class="ind-list ind-list-g">${G.map(({ g, list }, n) => h`<li><a href="${u(`industries/${g.slug}/`)}" data-ind-key="${n}"${n === 0 ? raw(' class="on"') : ''}><strong class="tc">${L(g.name)}</strong><small>${list.map((i) => L(i.name)).join(' · ')}</small>${C.icon('arrow')}</a></li>`)}</ul>
    <div class="ind-stage" data-grow aria-hidden="true">${G.map(({ g, list }, n) => h`<figure class="${n === 0 ? 'on' : ''}" data-ind-fig="${n}">${C.img((list.map((i) => C.stock(`ind-${i.slug}`)).find(Boolean) || { src: list[0].photo }).src, '')}<figcaption><b class="tc">${L(g.toolH)}</b><p>${L(g.lead)}</p></figcaption></figure>`)}</div>
  </div>
</div></section>`;
}

function support() {
  return h`<section class="sec graphite grain" aria-labelledby="sup-h"><div class="wrap support support-g">
  <div>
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
  const order = ['mobil', 'westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'maxima', 'gs-astra', 'incoe', 'champoil', 'mrf', 'apollo', 'exxonmobil'];
  const list = order.map((slug) => brands.find((b) => b.slug === slug) || (slug === 'exxonmobil' ? null : null)).filter(Boolean);
  return h`<section class="sec white" aria-labelledby="br-h"><div class="wrap">
  ${C.sectionHead(s('home.brandsH'), s('home.brandsLead'), null, null, 'br-h')}
  <ul class="brand-wall rv">${list.map((b) => h`<li><small>${b.categories.map((c) => L(categories.find((x) => x.slug === c).name)).join(' / ')}</small>${b.logo ? C.img(b.logo, b.name) : h`<span class="wm">${b.name}</span>`}</li>`)}</ul>
</div></section>`;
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
    body: h`${hero()}${served()}${part()}${chapters()}${clientWall()}${require('../lib/trophies').strip()}${brandWall()}${network()}${industriesSwitch()}${support()}${story()}`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PT Catur Putraharmonis', url: ctx.abs(''), inLanguage: ctx.LANGS[ctx.lang].html }],
  }),
}];
