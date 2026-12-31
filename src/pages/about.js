// About: overview with history, network and facilities, customers.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { networkMap, subnav } = require('./shared');
const company = require('../../data/company.json');
const branches = require('../../data/branches.json');
const clients = require('../../data/clients.json');
const coverage = require('../../data/coverage.json');
const brands = require('../../data/brands.json');

const u = (p) => ctx.url(p);
const fmt = (n) => n.toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US');
const area = branches.reduce((a, b) => a + (b.area.value || 0), 0);
const crumb = (label, href) => [{ label: s('nav.about'), href: 'about/' }, ...(href ? [{ label, href }] : [])];


const rec = company.recognition;
const TL = require('../../data/i18n/site.json').about.tl;
const awardCount = rec.items.reduce((n, r) => n + r.awards.length, 0);
const figures = (list) => h`<ul class="nx-k">${list.map(([n, l, href]) => h`<li>${href ? h`<a href="${u(href)}"><b>${n}</b><span>${l}</span></a>` : h`<b>${n}</b><span>${l}</span>`}</li>`)}</ul>`;
const head = (cr, h1, lead, figs) => h`<header class="ph nx-ph"><div class="wrap">
  ${C.crumbs(cr)}
  <div class="nx-hd"><div><h1>${h1}</h1><p class="lede">${lead}</p></div>${figures(figs)}</div>
</div></header>`;

// Company history on one timeline: a year changes the photo and the story in place (data-hy in site.js).
function timeline() {
  const years = company.timeline; const last = years[years.length - 1].year;
  return h`<div class="hy" id="history" data-hy>
  <h2 class="sr-only">${s('nav.history')}</h2>
  <div class="hy-ps">${years.map((e) => { const x = TL[e.year]; const cap = x.own ? L(x.cap) : `${L(x.cap)} (${s('about.tlNow')})`; return h`<article class="hy-p${e.year === last ? ' on' : ''}${x.img.startsWith('awards/') ? ' hy-aw' : ''}" id="y-${e.year}">
    <figure>${C.img(x.img, L(x.cap), { sizes: '(max-width: 960px) 100vw, 64vw' })}<figcaption>${cap}</figcaption></figure>
    <div class="hy-t"><p class="hy-n">${e.year}</p><h3>${L(x.h)}</h3><p>${L(x.p || e.text)}</p>${e.year === last ? h`<p><a class="link" href="${u('about/network/')}">${s('about.hx3Link')}${C.icon('arrow')}</a></p>` : ''}</div>
  </article>`; })}</div>
  <ul class="hy-y" aria-label="${s('about.tlPick')}">${years.map((e) => h`<li><button type="button" data-y="${e.year}" aria-controls="y-${e.year}" aria-pressed="${String(e.year === last)}"><b>${e.year}</b><span>${L(TL[e.year].l)}</span></button></li>`)}</ul>
</div>`;
}

const OFFER_PIC = ['palu-tire-handling', 'kendari-drum-hall', 'jakarta-racking-pallets', 'field/tyre-tread-depth'];
function overview() {
  const path = 'about/';
  const yrs = (src) => company.timeline.filter((e) => e.source === src).map((e) => e.year).join(', ');
  const body = h`${head(crumb(), s('about.h1'), s('about.lead'), [['1972', s('about.kSince')], [branches.length, s('about.kWh'), 'about/network/'], [`${fmt(area)}+`, s('about.kArea')], [awardCount, s('about.kAw'), 'about/awards/']])}
${subnav(path)}
<section class="sx-sec sx-last ab-sec"><div class="wrap">
  ${timeline()}
  <h2 class="sr-only">${s('about.supplyH')}</h2>
  <ul class="ab-of">${require('../../data/i18n/site.json').about.offers.map((o, i) => h`<li>${C.img(OFFER_PIC[i], '', { sizes: '(max-width: 760px) 110px, 25vw' })}<div><h3>${L(o.t)}</h3><p>${L(o.p)}</p></div></li>`)}</ul>
  <dl class="ab-vis"><div><dt>${s('about.vision')}</dt><dd>${L(company.vision)}</dd></div><div><dt>${s('about.mission')}</dt><dd>${L(company.mission)}</dd></div></dl>
  ${C.fold(s('about.cwH'), null, require('../lib/catur').block())}
  <p class="small muted hx-src">${s('about.hxSrc', { a: yrs('src-cph-profile-2025v3'), b: yrs('src-cph-profile') })}</p>
</div></section>`;
  return { path, html: page({ title: s('about.title'), description: s('about.lead'), path, section: 'about', body }) };
}

function awardsPage() {
  const path = 'about/awards/'; const ys = rec.items.flatMap((r) => r.awards.map((a) => a.y));
  const body = h`${head(crumb(s('nav.awards'), path), s('about.recogH'), s('about.recogLead'), [[awardCount, s('about.kAw')], [rec.items.length, s('about.awK2')], [`${Math.min(...ys)}–${Math.max(...ys)}`, s('about.awK3')], ['MURI', s('about.awK4')]])}
${subnav(path)}
<section class="sx-sec sx-last"><div class="wrap"><h2 class="sr-only">${s('nav.awards')}</h2>${require('../lib/trophies').wall()}</div></section>`;
  return { path, html: page({ title: s('about.recogH'), description: s('about.awardsLead'), path, section: 'about', body }) };
}

// The history now lives on the company page; the old address forwards to it.
function historyStub() {
  const to = `${u('about/')}#history`;
  return { path: 'about/history/', stub: true, html: `<!doctype html><html lang="${ctx.LANGS[ctx.lang].html}"><head><meta charset="utf-8"><title>${s('nav.history')} | CPH</title><meta name="robots" content="noindex"><link rel="canonical" href="${ctx.abs('about/')}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p><a href="${to}">${s('nav.history')}</a></p></body></html>` };
}

function network() {
  const path = 'about/network/';
  const dir = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(['PT Catur Putraharmonis', ...b.address].join(', '))}`;
  const first = 'makassar';
  // The map is the page: a pin or a city button changes the panel beside the map (data-nx in site.js).
  const body = h`<header class="ph nx-ph"><div class="wrap">
  ${C.crumbs(crumb(s('nav.network'), path))}
  <div class="nx-hd"><div><h1>${s('about.networkH1')}</h1><p class="lede">${s('about.networkIntro')}</p></div>
  <ul class="nx-k"><li><b>${branches.length}</b><span>${s('home.f2')}</span></li><li><b>${fmt(area)}+</b><span>${s('home.f3')}</span></li><li><b>${coverage.length}</b><span>${s('about.provinces')}</span></li></ul></div>
</div></header>
${subnav(path)}
<section class="nx-sec" aria-label="${s('about.cities')}"><div class="wrap"><div class="nx" data-nx>
  <div class="nx-map">
    ${networkMap(branches, { id: 'net-map', view: '300 20 640 369' })}
    <p class="nx-hint">${s('about.mapHint')}</p>
    <button type="button" class="nx-west" data-branch="jakarta" aria-pressed="false">${C.icon('arrow')}<span>Jakarta</span></button>
  </div>
  <ul class="nx-tabs">${branches.map((b) => h`<li><button type="button" data-branch="${b.slug}" aria-pressed="${b.slug === first}" aria-controls="fac-${b.slug}"><b>${b.city}</b><span>${L(b.role)}</span></button></li>`)}</ul>
  <div class="fac nx-panels" aria-live="polite">${branches.map((b) => h`<article id="fac-${b.slug}" class="nx-p${b.slug === first ? ' on' : ''}">
    <div class="nx-pics${b.photos.length < 3 ? ' two' : ''}">${b.photos.slice(0, 3).map((p) => C.img(p.src.replace('.webp', ''), L(p.alt), { sizes: '(max-width: 960px) 60vw, 300px' }))}</div>
    <div class="nx-b">
      <h2>${b.slug === 'jakarta' ? b.city : h`<a href="${u(`areas/${b.slug}/`)}">${b.city}</a>`}</h2>
      <p class="muted">${L(b.role)} · ${L(b.province)}</p>
      <div class="nx-f">
        ${b.area.value ? h`<p><b>${fmt(b.area.value)} m²</b><span>${s('about.area')}</span></p>` : ''}
        ${company.staff[b.slug] ? h`<p><b>${company.staff[b.slug]}</b><span>${s('about.staff')}</span></p>` : ''}
        <address>${b.address.map((l, i) => h`${i ? raw('<br>') : ''}${l.replace(b.province.en, L(b.province))}`)}</address>
      </div>
      <p>${L(b.summary)}</p>
      <p class="actions">${C.waBtn(s('about.contactBranch', { city: b.city }), wa.link([t('msg.hello'), s('about.waBranch', { city: b.city }), '', `${t('msg.page')}: ${ctx.pub(path)}`]))}<a class="btn btn-line" href="${dir(b)}" target="_blank" rel="noopener">${C.icon('pin')}<span>${s('about.directions')}</span></a></p>
    </div>
  </article>`)}</div>
</div></div></section>
<section class="nx-cov" aria-labelledby="cov-h"><div class="wrap">
  <div><h2 id="cov-h">${s('about.coverageH')}</h2><p>${s('about.coverageNote')}</p></div>
  <ul>${coverage.map((c) => h`<li${c.branches.length ? raw(' class="y"') : ''}><b>${L(c.name)}</b><span>${c.branches.length ? c.branches.map((x) => branches.find((b) => b.slug === x).city).join(', ') : s('about.served')}</span></li>`)}</ul>
</div></section>`;
  return { path, html: page({ title: s('about.networkH1'), description: s('about.networkIntro'), path, section: 'about', body }) };
}

function customers() {
  const path = 'about/customers/';
  const total = clients.groups.reduce((a, g) => a + g.items.length, 0);
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.customers'), path), h1: s('about.customersH1'), lead: s('about.customersIntro'), photo: 'morowali-warehouse-interior' })}
${subnav(path)}
<section class="sec"><div class="wrap">
  <div class="logo-groups">${clients.groups.map((g, i) => h`<section class="logo-group" aria-labelledby="lg-${g.key}">
    <h2 id="lg-${g.key}" class="rv"><small>0${i + 1}</small>${L(g.name)}<small>${g.items.length}</small></h2>
    <ul class="logo-grid rv">${g.items.map((c) => h`<li>${C.img(c.logo, c.name)}<span>${c.name}</span></li>`)}</ul>
  </section>`)}</div>
  <p class="small muted" style="margin-top:32px">${s('common.logoNote')} ${s('about.customersCount', { n: total })}</p>
</div></section>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('about.partnersH'), s('about.partnersLead'), { href: u('products/'), label: s('nav.allProducts') }, '')}
  <ul class="brand-wall rv">${brands.filter((b) => b.logo && b.status !== 'hold').map((b) => h`<li>${C.img(b.logo, b.name)}</li>`)}</ul>
</div></section>`;
  return { path, html: page({ title: s('about.customersH1'), description: s('about.customersIntro'), path, section: 'about', body }) };
}

module.exports = () => [overview(), historyStub(), network(), customers(), awardsPage()];
