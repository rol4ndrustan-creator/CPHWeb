// Homepage (approved sample, 2027-01-02): warehouse photos per city, products, industries and technical team as
// small photo tiles in one row, brands, then customers and awards side by side.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s } = require('../lib/i18n');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const categories = require('../../data/categories.json');
const SG = require('../lib/svcgroups');
const IG = require('../lib/indgroups');
const branches = require('../../data/branches.json');
const brands = require('../../data/brands.json');
const clients = require('../../data/clients.json');
const TR = require('../lib/trophies');

const u = (p) => ctx.url(p);
const area = branches.reduce((a, b) => a + (b.area.value || 0), 0);
const fmt = (n) => n.toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US');

// One photo of CPH's own site per city. Only the first is in the page; site.js adds the others after loading ([data-hm-hero]).
const CITY = { makassar: 'makassar-drum-aisle', kendari: 'kendari-tire-racks', morowali: 'morowali-office-exterior', jakarta: 'jakarta-warehouse-exterior', palu: 'palu-warehouse-hall' };
const cities = [...branches].sort((a, b) => (b.area.value || 0) - (a.area.value || 0));
const photo = (b, eager) => C.img(CITY[b.slug], s('home.cityAlt', { city: b.city }), { eager, sizes: '(max-width: 700px) 100vw, 66vw' });
const hero = () => h`<section class="hm-hero" aria-labelledby="hero-h" data-hm-hero>
  <div class="hm-ph">${cities.map((b, i) => h`<div${i ? '' : raw(' class="on"')}>${i ? h`<template>${photo(b, false)}</template>` : photo(b, true)}</div>`)}</div>
  <button class="hm-pz" type="button" data-hm-pause data-play="${s('home.play')}" data-stop="${s('home.pause')}" hidden>${s('home.pause')}</button>
  <div class="wrap hm-hero-in">
    <div><p class="hm-name">${s('home.name')}</p>
    <h1 id="hero-h">${s('home.h1')}</h1>
    <p class="hm-lead">${s('home.lead2', { n: fmt(area) })}</p></div>
    <ul class="hm-ct" aria-label="${s('home.cities')}">${cities.map((b, i) => h`<li><button type="button" aria-pressed="${String(!i)}"${i ? '' : raw(' class="on"')}><i></i><b>${b.city}</b><span>${fmt(b.area.value)} m²</span></button></li>`)}</ul>
  </div>
</section>`;

const range = () => h`<section class="hm-s" aria-labelledby="prod-h"><div class="wrap">
  <div class="hm-top"><h2 id="prod-h">${s('home.productsH')}</h2><a class="link" href="${u('products/')}">${s('home.allProducts')}</a></div>
  <ul class="hm-range">${categories.map((c) => h`<li><a class="hm-cat" href="${u(`products/${c.slug}/`)}">${C.img(`home/range-${c.slug}`, '', { w: 720, h: 344 })}<b class="tc">${L(c.name)}</b><small>${s(`home.cat.${c.slug}`)}</small></a></li>`)}</ul>
</div></section>`;

// Photo tile: one or two photos [file, focus point]; the second fades in and out.
const tile = ([href, name, pics]) => h`<li><a class="hm-tl" href="${href}">${pics.map(([f, pos]) => C.img(`home/${f}`, '').toString().replace('<img ', `<img style="object-position:${pos}" `)).map(raw)}<span class="tc">${name}</span></a></li>`;
const IND = {
  'mining-construction': [['tyre-haul-road', '50% 78%'], ['ind-construction', '50% 88%']],
  'plants-power': [['ind-smelters', '40% 100%']],
  'transport-plantation': [['ind-ports', '50% 82%'], ['ind-plantation', '50% 30%']],
  power: [['power-oil-sight-glass', '52% 40%'], ['power-plant-pipes', '38% 50%']],
};
const SVC = {
  tires: [['dual-pressure', '50% 76%'], ['tyre-tread-depth', '50% 52%']],
  lubrication: [['hydro-sampling', '50% 46%'], ['excavator-dry-pin', '50% 40%']],
  analysis: [['hydro-oil-sample', '50% 50%']],
  'site-support': [['hydro-governor-check', '20% 30%'], ['crusher-cone', '50% 60%']],
};
const group = (id, title, href, tiles) => h`<section aria-labelledby="${id}"><div class="hm-top"><h2 id="${id}">${title}</h2><a class="link" href="${u(href)}">${s('home.all')}<span class="sr-only">: ${title}</span></a></div><ul class="hm-tt">${tiles.map(tile)}</ul></section>`;
const work = () => {
  const ind = IG.GROUPS.map((g) => [u(`industries/${g.slug}/`), L(g.name), IND[g.slug]]).concat([[u('products/lubricants/power-plant/'), s('pw.name'), IND.power]]);
  const svc = SG.GROUPS.map((g) => [u(`services/${g.slug}/`), L(g.name), SVC[g.slug]]);
  svc.splice(2, 0, [SG.href('lubricant-analysis'), s('home.analysis'), SVC.analysis]);
  return h`<div class="hm-s hm-g"><div class="wrap hm-two">${group('ind-h', s('home.industriesH'), 'industries/', ind)}${group('svc-h', s('home.supportH'), 'services/', svc)}</div></div>`;
};

function trust() {
  const order = ['mobil', 'westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'maxima', 'gs-astra', 'incoe', 'champoil', 'mrf', 'apollo'];
  const list = order.map((slug) => brands.find((b) => b.slug === slug)).filter(Boolean);
  const all = clients.groups.flatMap((g) => g.items);
  return h`<div class="hm-s"><div class="wrap">
  <section aria-labelledby="br-h"><h2 id="br-h" class="sr-only">${s('home.brandsH')}</h2><ul class="hm-br">${list.map((b) => h`<li>${b.logo ? C.img(b.logo, b.name) : h`<b>${b.name}</b>`}</li>`)}</ul></section>
  <div class="hm-ln">
    <section class="hm-cust" aria-labelledby="cl-h"><h2 id="cl-h"><a href="${u('about/customers/')}">${s('home.clientsH')}</a></h2><div class="marquee"><div class="marquee-row" style="animation-duration:${all.length * 3}s">${[...all, ...all].map((c, i) => h`<span${i >= all.length ? raw(' aria-hidden="true"') : ''}>${C.img(c.logo, i >= all.length ? '' : c.name)}</span>`)}</div></div></section>
    <section class="hm-aw" aria-labelledby="aw-h"><h2 id="aw-h"><a href="${u('about/awards/')}">${s('home.awN', { n: TR.COUNT })}</a></h2>${TR.moving()}</section>
  </div>
</div></div>`;
}

module.exports = () => [{
  path: '',
  html: page({
    title: s('home.title'), description: s('home.desc'), path: '', section: 'home',
    body: h`<div class="hm" data-hm>${hero()}${range()}${work()}${trust()}</div>`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PT Catur Putraharmonis', url: ctx.abs(''), inLanguage: ctx.LANGS[ctx.lang].html }],
  }),
}];
