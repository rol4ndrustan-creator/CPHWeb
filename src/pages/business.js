// Side businesses: the Bengkel Mahaputra workshops and supply for tyre, oil and battery shops.
const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s, SITE } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');

const u = (p) => ctx.url(p);
const crumb = (label, href) => [{ label: s('nav.about'), href: 'about/' }, { label, href }];
const pageLine = (path) => `${t('msg.page')}: ${ctx.abs(path)}`;

// Workshop locations from the CPH company profile (2023–24). Phone numbers are left out: bookings go through WhatsApp.
const WORKSHOPS = [
  { name: 'Mahaputra Bandang', address: 'Jl. Bandang No. 33, Makassar 90156' },
  { name: 'Mahaputra Bandara', address: 'Jl. Perintis Kemerdekaan, Tunas Jaya No. 1, Makassar 90242' },
  { name: 'Mahaputra Pettarani', address: 'Jl. A. P. Pettarani No. 53, Makassar 90233' },
  { name: 'Mahaputra Hertasning', address: 'Jl. Hertasning Baru, Makassar 90233' },
  { name: 'Mahaputra Alauddin', address: 'Jl. Sultan Alauddin, Makassar 90221' },
];
const maps = (w) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bengkel ${w.name}, ${w.address}`)}`;

function workshop() {
  const path = 'about/workshop/';
  const waLink = wa.link([t('msg.hello'), s('biz.waWs'), '', `- ${s('biz.items')}: `, `- ${s('biz.city')}: Makassar`, '', pageLine(path)]);
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.workshop'), path), h1: s('biz.wsH1'), lead: s('biz.wsLead'), photo: 'cph-mahaputra-frontage', actions: C.waBtn(s('biz.ctaBtn'), waLink, 'red') })}
<section class="sec dark"><div class="wrap">
  <div class="hero-strip" style="margin:0">
    <div><b>${WORKSHOPS.length}</b><span>${s('biz.fWs')}</span></div>
    <div><b>70</b><span>${s('biz.fTech')}</span></div>
    <div><b>08.00</b><span>${s('biz.fOpen')}</span></div>
    <div><b>1972</b><span>${s('biz.fSince')}</span></div>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('biz.svcH'), s('biz.svcLead'), null, '01')}
  <div class="awards biz-svc rv">${SITE.biz.svc.map((g) => h`<div><h3>${L(g.h)}</h3><ul>${g.items.map((x) => h`<li>${L(x)}</li>`)}</ul></div>`)}</div>
</div></section>
<section class="sec graphite"><div class="wrap two">
  <div><p class="idx rv">02</p><h2 class="h-l rv" style="margin:20px 0 24px">${s('biz.locH')}</h2><p class="lede rv">${s('biz.locLead')}</p></div>
  <ul class="biz-loc rv">${WORKSHOPS.map((w) => h`<li><span><strong>${w.name}</strong><small>${w.address}</small></span><a class="link" href="${maps(w)}" target="_blank" rel="noopener">${s('biz.directions')}${C.icon('arrow')}</a></li>`)}</ul>
</div></section>
<section class="sec"><div class="wrap two">
  <div><p class="idx rv">03</p><h2 class="h-l rv" style="margin:20px 0 24px">${s('biz.ctaH')}</h2><p class="lede rv">${s('biz.ctaLead')}</p>
    <p class="actions rv" style="margin-top:24px">${C.waBtn(s('biz.ctaBtn'), waLink, 'red')}<a class="btn btn-line" href="${u('about/history/')}"><span>${s('nav.history')}</span></a></p></div>
  <p class="small muted rv" style="align-self:end">${s('biz.wsNote')}</p>
</div></section>`;
  return { path, html: page({ title: s('biz.wsTitle'), description: s('biz.wsLead'), path, section: 'about', body, ctaMsg: waLink }) };
}

function retail() {
  const path = 'about/retail/';
  const waLink = wa.link([t('msg.hello'), s('biz.waRt'), '', `- ${s('biz.shopName')}: `, `- ${s('biz.city')}: `, `- ${s('biz.items')}: `, '', pageLine(path)]);
  const catHref = ['products/tires/', 'products/tires/', 'products/lubricants/', 'products/batteries/'];
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.retail'), path), h1: s('biz.rtH1'), lead: s('biz.rtLead'), photo: 'makassar-tire-stacks', actions: C.waBtn(s('biz.rtBtn'), waLink, 'red') })}
<section class="sec"><div class="wrap two">
  <div>
    <p class="idx rv">01</p>
    <h2 class="h-l rv" style="margin:20px 0 32px;max-width:14ch">${s('biz.whatH')}</h2>
    <ol class="ch-list">${s('biz.what').map((x, i) => h`<li class="rv"><a href="${u(catHref[i])}">${L(x)}</a></li>`)}</ol>
    <p class="rv" style="margin-top:24px"><a class="link" href="${u('products/')}">${s('biz.seeCat')}${C.icon('arrow')}</a></p>
  </div>
  <div class="story-media" style="grid-template-columns:1fr 1fr">
    <figure class="rv-img" style="grid-column:span 2">${C.img('makassar-tire-aisle', 'Tyre stock in the CPH Makassar warehouse')}</figure>
    <figure class="rv-img rv-d1">${C.img('palu-carton-stock', 'Lubricant cartons in the CPH Palu warehouse')}</figure>
    <figure class="rv-img rv-d2">${C.img('kendari-drum-stock', 'Lubricant drums in the CPH Kendari warehouse')}</figure>
  </div>
</div></section>
<section class="sec dark grain"><div class="wrap two">
  <div><p class="idx rv">02</p><h2 class="h-l rv" style="margin-top:20px">${s('biz.howH')}</h2></div>
  <div>
    <ol class="steps">${s('biz.how').map((x) => h`<li class="rv">${L(x)}</li>`)}</ol>
    <p class="actions rv" style="margin-top:32px">${C.waBtn(s('biz.rtBtn'), waLink, 'red')}<a class="btn btn-line" href="${u('about/network/')}"><span>${s('nav.network')}</span></a></p>
    <p class="small muted rv" style="margin-top:16px">${s('biz.rtCtaLead')}</p>
  </div>
</div></section>`;
  return { path, html: page({ title: s('biz.rtTitle'), description: s('biz.rtLead'), path, section: 'about', body, ctaMsg: waLink }) };
}

module.exports = () => [workshop(), retail()];
