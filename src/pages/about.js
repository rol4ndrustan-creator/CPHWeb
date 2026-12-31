// About: overview, history, network and facilities, customers.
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
const awardList = rec.items.flatMap((r) => r.awards);
const awardYears = awardList.map((a) => a.y);
const awardStats = () => h`<div class="award-stats rv">
  <div class="aw-key">${C.icon('trophy')}<b>${awardList.length}</b><span>${s('about.awStat1')}</span></div>
  <div><b>${rec.items.length}</b><span>${s('about.awStat2')}</span></div>
  <div><b>${Math.min(...awardYears)}–${Math.max(...awardYears)}</b><span>${s('about.awStat3')}</span></div>
  <div><b>MURI</b><span>${L(rec.muri)}</span></div>
</div>`;
const awardsShort = () => h`${awardStats()}<p class="rv" style="margin-top:28px"><a class="link" href="${u('about/')}#awards">${s('about.awAll')}${C.icon('arrow')}</a></p>`;
function awards() {
  return h`<div id="awards">${awardStats()}<div class="awards">${rec.items.filter((r) => r.awards.length > 2).map((r) => h`<div class="rv aw-card" style="--aw:${r.color};--aw-ink:${r.ink}"><h3>${r.logo ? h`<span class="aw-logo">${C.img(r.logo, '', { sizes: '120px' })}</span>` : h`<span class="aw-logo aw-ic">${C.icon('trophy')}</span>`}<span class="aw-by">${r.by}</span><small>${r.awards.length}</small></h3>${(() => { const all = [...r.awards].sort((a, b) => b.y - a.y); const li = (a) => h`<li><span>${a.y}</span>${a.t}</li>`; return all.length > 5 ? h`<ul>${all.slice(0, 4).map(li)}</ul><details class="aw-more"><summary>${s('about.awMore', { n: all.length - 4 })}</summary><ul>${all.slice(4).map(li)}</ul></details>` : h`<ul>${all.map(li)}</ul>`; })()}</div>`)}${(() => { const few = rec.items.filter((r) => r.awards.length <= 2); return few.length ? h`<div class="rv aw-card aw-few" style="--aw:#6B7280;--aw-ink:#4B5563"><h3><span class="aw-logo aw-ic">${C.icon('trophy')}</span><span class="aw-by">${s('about.awOthers')}</span><small>${few.reduce((n, r) => n + r.awards.length, 0)}</small></h3><ul>${few.flatMap((r) => [...r.awards].sort((a, b) => b.y - a.y).map((a) => h`<li><span>${a.y}</span><span class="aw-few-t"><b>${r.by}</b> ${a.t}</span></li>`))}</ul></div>` : ''; })()}</div>${require('../lib/trophies').gallery()}</div>`;
}

function overview() {
  const path = 'about/';
  const body = h`${C.pageHead({ crumbs: crumb(), h1: s('about.h1'), lead: s('about.lead'), photo: 'makassar-branch-frontage' })}
${subnav(path)}
<section class="sec ab-supply" aria-labelledby="ab-supply-h"><div class="wrap ab-sup">
  <header class="ab-sup-head">
    <p class="idx rv">01 · ${s('about.whatH')}</p>
    <h2 class="h-l rv" id="ab-supply-h">${s('about.supplyH')}</h2>
    <p class="lede rv rv-d1">${s('about.supplyLead')}</p>
  </header>
  <ol class="ab-offers">${require('../../data/i18n/site.json').about.offers.map((o, i) => h`<li class="rv"><span class="n">0${i + 1}</span><div><h3>${L(o.t)}</h3><p>${L(o.p)}</p></div></li>`)}</ol>
  <p class="ab-sup-link rv"><a class="link" href="${u('services/')}">${s('about.supplyLink')}${C.icon('arrow')}</a></p>
  <div class="ab-gal">
  <figure class="ab-ph ab-ph-main rv-img">${C.img('kendari-drum-hall', L({ en: 'Lubricant drums in the CPH Kendari warehouse hall', id: 'Drum pelumas di gudang CPH Kendari', zh: 'CPH 肯达里仓库内的润滑油桶' }), { sizes: '(max-width: 900px) 100vw, 50vw' })}<figcaption>${s('about.capKendari')}</figcaption></figure>
  <div class="ab-ph-sup">
    <figure class="ab-ph rv-img rv-d1">${C.img('palu-tire-handling', L({ en: 'Tire handling at the CPH Palu warehouse', id: 'Penanganan ban di gudang CPH Palu', zh: 'CPH 帕卢仓库的轮胎搬运' }), { sizes: '(max-width: 900px) 50vw, 25vw' })}<figcaption>${s('about.capPalu')}</figcaption></figure>
    <figure class="ab-ph rv-img rv-d2">${C.img('jakarta-racking-pallets', L({ en: 'Racked pallets in the CPH Jakarta warehouse', id: 'Palet di rak gudang CPH Jakarta', zh: 'CPH 雅加达仓库的托盘货架' }), { sizes: '(max-width: 900px) 50vw, 25vw' })}<figcaption>${s('about.capJakarta')}</figcaption></figure>
  </div>
  </div>
</div></section>
<section class="sec dark grain ab-dark" aria-labelledby="ab-vm-h"><div class="wrap">
  <p class="idx rv">02 · ${s('about.vmH')}</p>
  <h2 class="h-l rv" id="ab-vm-h">${s('about.vmH2')}</h2>
  <dl class="ab-vm">
    <div class="rv"><dt>${s('about.vision')}</dt><dd>${L(company.vision)}</dd></div>
    <div class="rv rv-d1"><dt>${s('about.mission')}</dt><dd>${L(company.mission)}</dd></div>
  </dl>
  ${require('../lib/catur').block()}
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
  const T = Object.fromEntries(company.timeline.map((e) => [e.year, e]));
  const yrs = (src) => company.timeline.filter((e) => e.source === src).map((e) => e.year).join(', ');
  const major = ['1993', '1996', '2005'];
  const brief = ['2011', '2012', '2017', '2018', '2020'];
  const fig = (img, cap, cls, sizes) => h`<figure class="hx-ph ${cls}">${C.img(img, cap, { sizes })}<figcaption>${cap}</figcaption></figure>`;
  const body = h`${C.pageHead({ crumbs: crumb(s('nav.history'), path), h1: s('about.historyH1'), lead: s('about.historyIntro'), photo: 'cph-mahaputra-frontage' })}
${subnav(path)}
<section class="sec hx" aria-label="${s('nav.history')}"><div class="wrap">
  <article class="hx-ch hx-1" data-hx>
    <div class="hx-txt"><p class="hx-yr">1972</p><h2 class="h-l">${s('about.hx1T')}</h2><p class="lede">${s('about.hx1P')}</p></div>
    ${fig('workshop/pitgo-frontage', s('about.hx1Cap'), 'hx-ph-wide', '(max-width: 900px) 100vw, 50vw')}
  </article>
  <article class="hx-ch hx-2" data-hx>
    <header class="hx-head"><p class="hx-yr">1993–2020</p><h2 class="h-l">${s('about.hx2T')}</h2></header>
    <dl class="hx-major">${major.map((y) => h`<div><dt>${y}</dt><dd>${L(T[y].text)}</dd></div>`)}</dl>
    <ul class="hx-brief">${brief.map((y) => h`<li><b>${y}</b><span>${L(T[y].text)}</span></li>`)}</ul>
    <div class="hx-pics">${fig('kendari-tire-yard', s('about.hx2CapK'), 'hx-ph-k', '(max-width: 900px) 100vw, 40vw')}${fig('palu-office-entrance', s('about.hx2CapP'), 'hx-ph-p', '(max-width: 900px) 100vw, 40vw')}</div>
  </article>
  <article class="hx-ch hx-3" data-hx>
    <div class="hx-txt"><p class="hx-yr">2026</p><h2 class="h-l">${s('about.hx3T')}</h2><p class="lede">${s('about.hx3P')}</p>
      <p><a class="link" href="${u('about/network/')}">${s('about.hx3Link')}${C.icon('arrow')}</a></p></div>
    ${fig('morowali-office-exterior', s('about.hx3Cap'), 'hx-ph-tall', '(max-width: 900px) 100vw, 36vw')}
  </article>
  <p class="small muted hx-src">${s('about.hxSrc', { a: yrs('src-cph-profile-2025v3'), b: yrs('src-cph-profile') })}</p>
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
        ${C.waBtn(s('about.contactBranch', { city: b.city }), wa.link([t('msg.hello'), s('about.waBranch', { city: b.city }), '', `${t('msg.page')}: ${ctx.pub(path)}`]), 'red')}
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
