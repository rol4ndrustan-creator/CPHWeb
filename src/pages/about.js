// About: overview, history, network and facilities, customers.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { networkMap } = require('./shared');
const company = require('../../data/company.json');
const branches = require('../../data/branches.json');
const clients = require('../../data/clients.json');
const coverage = require('../../data/coverage.json');
const brands = require('../../data/brands.json');

const u = (p) => ctx.url(p);
const fmt = (n) => n.toLocaleString(ctx.lang === 'id' ? 'id-ID' : 'en-US');
const area = branches.reduce((a, b) => a + (b.area.value || 0), 0);
const crumb = (label, href) => [{ label: s('nav.about'), href: 'about/' }, ...(href ? [{ label, href }] : [])];
const subnav = (cur) => h`<nav class="subnav" aria-label="${s('nav.about')}"><div class="wrap"><ul>
  ${[['about/', s('nav.overview')], ['about/history/', s('nav.history')], ['about/network/', s('nav.network')], ['about/customers/', s('nav.customers')], ['about/workshop/', s('nav.workshop')], ['about/retail/', s('nav.retail')]].map(([href, label]) => h`<li><a href="${u(href)}"${href === cur ? raw(' aria-current="page"') : ''}>${label}</a></li>`)}
</ul></div></nav>`;

const rec = company.recognition;
const awardList = rec.items.flatMap((r) => r.awards);
const awardYears = awardList.map((a) => a.y);
const awardStats = () => h`<div class="award-stats rv">
  <div><b>${awardList.length}</b><span>${s('about.awStat1')}</span></div>
  <div><b>${rec.items.length}</b><span>${s('about.awStat2')}</span></div>
  <div><b>${Math.min(...awardYears)}–${Math.max(...awardYears)}</b><span>${s('about.awStat3')}</span></div>
  <div><b>MURI</b><span>${L(rec.muri)}</span></div>
</div>`;
const awardsShort = () => h`${awardStats()}<p class="rv" style="margin-top:28px"><a class="link" href="${u('about/')}#awards">${s('about.awAll')}${C.icon('arrow')}</a></p>`;
function awards() {
  return h`<div id="awards">${awardStats()}<div class="awards">${rec.items.map((r) => h`<div class="rv"><h3>${r.by}<small>${r.awards.length}</small></h3><ul>${[...r.awards].sort((a, b) => b.y - a.y).map((a) => h`<li><span>${a.y}</span>${a.t}</li>`)}</ul></div>`)}</div></div>`;
}

function overview() {
  const path = 'about/';
  const body = h`${C.pageHead({ crumbs: crumb(), h1: s('about.h1'), lead: s('about.lead'), photo: 'makassar-branch-frontage' })}
${subnav(path)}
<section class="sec"><div class="wrap two">
  <div>
    <p class="idx rv">01 · ${s('about.whatH')}</p>
    <h2 class="h-l rv" style="margin:20px 0 32px;max-width:14ch">${s('about.whatH')}</h2>
    <ol class="ch-list">${s('about.what').map((x) => h`<li class="rv">${x}</li>`)}</ol>
  </div>
  <div class="story-media" style="grid-template-columns:1fr 1fr">
    <figure class="rv-img" style="grid-column:span 2">${C.img('kendari-drum-hall', L({ en: 'Lubricant drums in the CPH Kendari warehouse hall', id: 'Drum pelumas di gudang CPH Kendari', zh: 'CPH 肯达里仓库内的润滑油桶' }))}</figure>
    <figure class="rv-img rv-d1">${C.img('palu-tire-handling', L({ en: 'Tire handling at the CPH Palu warehouse', id: 'Penanganan ban di gudang CPH Palu', zh: 'CPH 帕卢仓库的轮胎搬运' }))}</figure>
    <figure class="rv-img rv-d2">${C.img('jakarta-racking-pallets', L({ en: 'Racked pallets in the CPH Jakarta warehouse', id: 'Palet di rak gudang CPH Jakarta', zh: 'CPH 雅加达仓库的托盘货架' }))}</figure>
  </div>
</div></section>
<section class="sec dark grain"><div class="wrap">
  <div class="two" style="margin-bottom:clamp(48px,6vw,88px)">
    <div><p class="idx rv">02 · ${s('about.vmH')}</p><h2 class="h-l rv" style="margin-top:20px;max-width:14ch">${s('about.vmH')}</h2></div>
    <dl class="vm">
      <div class="rv"><dt>${s('about.vision')}</dt><dd>${L(company.vision)}</dd></div>
      <div class="rv rv-d1"><dt>${s('about.mission')}</dt><dd>${L(company.mission)}</dd></div>
    </dl>
  </div>
  <p class="lede rv" style="margin-bottom:24px">${s('about.valuesLead')}</p>
  <ul class="values">${company.values.map((v, i) => h`<li class="rv rv-d${i % 3}"><b>${v.letter}</b><strong>${L(v.name)}</strong></li>`)}</ul>
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('about.recogH'), s('about.recogLead'), null, '03')}
  ${awards()}
</div></section>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('about.more'), null, null, '04')}
  <div class="res-grid">
    ${[['about/history/', s('nav.history'), s('about.historyLead'), 'cph-mahaputra-frontage'], ['about/network/', s('nav.network'), s('about.networkLead'), 'kendari-tire-yard'], ['about/customers/', s('nav.customers'), s('about.customersLead'), 'morowali-office-exterior']].map(([href, label, lead, photo]) => h`<a class="res-card img-card rv" href="${u(href)}">${C.img(photo, '')}<span class="k">${s('nav.about')}</span><h3>${label}</h3><p>${lead}</p><span class="link">${s('common.learnMore')}${C.icon('arrow')}</span></a>`)}
  </div>
</div></section>`;
  return { path, html: page({ title: s('about.title'), description: s('about.lead'), path, section: 'about', body }) };
}

function history() {
  const path = 'about/history/';
  const photo = { 1972: 'cph-mahaputra-frontage', 1993: 'kendari-tire-yard', 1996: 'makassar-branch-frontage', 2005: 'palu-office-entrance', 2011: 'makassar-tire-aisle', 2026: 'morowali-office-exterior' };
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.history'), path), h1: s('about.historyH1'), lead: s('about.historyIntro'), photo: 'cph-mahaputra-frontage' })}
${subnav(path)}
<section class="sec dark"><div class="wrap">
  <div class="tl" data-tl>
    <span class="tl-rail" aria-hidden="true"></span><span class="tl-fill" aria-hidden="true"></span>
    <ol>${company.timeline.map((e) => h`<li>
      <span class="yr rv">${e.year}</span>
      <div class="rv rv-d1">
        <p>${L(e.text)}</p>
        ${photo[e.year] ? h`<figure class="rv-img" style="margin-top:24px">${C.img(photo[e.year], '')}</figure>` : ''}
      </div>
    </li>`)}</ol>
  </div>
  <p class="small muted" style="margin-top:64px">${s('about.historySource')}</p>
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('about.recogH'), s('about.recogLead'), null, '')}
  ${awardsShort()}
</div></section>`;
  return { path, html: page({ title: s('about.historyH1'), description: s('about.historyIntro'), path, section: 'about', body }) };
}

function network() {
  const path = 'about/network/';
  const dir = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(['PT Catur Putraharmonis', ...b.address].join(', '))}`;
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.network'), path), h1: s('about.networkH1'), lead: s('about.networkIntro'), photo: 'kendari-drum-hall' })}
${subnav(path)}
<section class="sec dark"><div class="wrap">
  <div class="hero-strip" style="margin:0 0 clamp(40px,5vw,72px)">
    <div><b>${branches.length}</b><span>${s('home.f2')}</span></div>
    <div><b>${fmt(area)}+</b><span>${s('home.f3')}</span></div>
    <div><b>${coverage.length}</b><span>${s('about.provinces')}</span></div>
    <div><b>${company.staff.makassar + company.staff.kendari}+</b><span>${s('about.staffNote')}</span></div>
  </div>
  <div class="net" data-net>
    ${networkMap(branches, { id: 'net-map' })}
    <ul class="branch-list">${branches.map((b) => h`<li><button type="button" data-branch="${b.slug}">${C.img(b.photos[0].src.replace('.webp', ''), '', { sizes: '80px' })}<span><strong>${b.city}</strong><span>${L(b.role)}</span></span><b>${b.area.value ? `${fmt(b.area.value)} m²` : ''}</b></button></li>`)}</ul>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('about.facilities'), null, null, '01')}
  <div class="fac">${branches.map((b) => h`<article id="fac-${b.slug}" class="rv">
    <div class="fac-photos${b.photos.length < 3 ? ' two-up' : ''}">${b.photos.slice(0, 3).map((p) => C.img(p.src.replace('.webp', ''), L(p.alt)))}</div>
    <div class="fac-body">
      <p class="role">${L(b.role)}</p>
      <h3>${b.city}</h3>
      <p class="muted" style="margin:0">${L(b.summary)}</p>
      <dl>
        ${b.area.value ? h`<div><dt>${s('about.area')}</dt><dd>${fmt(b.area.value)} m²</dd></div>` : ''}
        ${company.staff[b.slug] ? h`<div><dt>${s('about.staff')}</dt><dd>${company.staff[b.slug]}</dd></div>` : ''}
        <div><dt>${s('about.province')}</dt><dd style="font-size:var(--t-l)">${L(b.province)}</dd></div>
      </dl>
      <address style="font-style:normal" class="small">${b.address.map((l, i) => h`${i ? raw('<br>') : ''}${l.replace(b.province.en, L(b.province))}`)}</address>
      <p class="actions" style="margin-top:8px">
        ${C.waBtn(s('about.contactBranch', { city: b.city }), wa.link([t('msg.hello'), s('about.waBranch', { city: b.city }), '', `${t('msg.page')}: ${ctx.abs(path)}`]), 'red')}
        <a class="btn btn-line" href="${dir(b)}" target="_blank" rel="noopener">${C.icon('pin')}<span>${s('about.directions')}</span></a>
      </p>
    </div>
  </article>`)}</div>
</div></section>
<section class="sec graphite"><div class="wrap two">
  <div><p class="idx rv">02</p><h2 class="h-l rv" style="margin:20px 0 24px">${s('about.coverageH')}</h2><p class="lede rv">${s('about.coverageNote')}</p></div>
  <ul class="cov rv">${coverage.map((c) => h`<li><span>${L(c.name)}</span><small class="${c.branches.length ? 'p' : ''}">${c.branches.length ? `${s('about.physical')} · ${c.branches.map((x) => branches.find((b) => b.slug === x).city).join(', ')}` : s('about.served')}</small></li>`)}</ul>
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
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('about.recogH'), s('about.recogLead'), null, '')}
  ${awardsShort()}
</div></section>`;
  return { path, html: page({ title: s('about.customersH1'), description: s('about.customersIntro'), path, section: 'about', body }) };
}

module.exports = () => [overview(), history(), network(), customers()];
