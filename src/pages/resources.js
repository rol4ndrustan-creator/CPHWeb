// Resources: catalogue on request, manufacturer data sheets and practical guides.
const PHOTOS = require('../../data/photos.json');
const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const PG = require('../../data/content/pages.json');
const articles = require('../../data/content/articles.json');
const sources = require('../../data/sources.json');
const categories = require('../../data/categories.json');
const u = (p) => ctx.url(p);
const T = PG.tools;
const topic = (a) => { const c = categories.find((x) => x.slug === a.topic); return c ? L(c.name) : ''; };
const ART_PHOTO = { tires: 'makassar-tire-stacks', lubricants: 'kendari-drum-stock', grease: 'kendari-pail-stock', batteries: 'jakarta-racking-pallets' };

// Extra tools live here, not on the homepage: the homepage is only about CPH, its products and its brands.
function tools() {
  return h`<section class="sec light2" aria-labelledby="tools-h"><div class="wrap">
  <h2 class="h-l" id="tools-h">${s('home.toolsH')}</h2>
  <ul class="tools3">${require('../../data/i18n/site.json').homeTools.map((x) => h`<li><a href="${u(x.href)}"><span class="tools3-img">${C.img(x.img, '', { sizes: '(max-width: 700px) 120px, 400px', w: 960, h: 600 })}</span><span><b class="tc">${L(x.t)}</b><small>${L(x.p)}</small></span></a></li>`)}</ul>
</div></section>`;
}

function resources() {
  const path = 'resources/';
  // One data sheet per product: the ones product pages link to (no older regional duplicates), A to Z.
  const linked = new Set(require('../../data/products.json').filter((p) => p.publish === 'live' && p.tds).map((p) => p.tds));
  const docs = sources.filter((x) => x.public && x.type === 'tds' && x.url && linked.has(x.id)).sort((a, b) => a.title.localeCompare(b.title));
  const catMsg = wa.link([t('msg.hello'), L(T.catalogDoc), '', t('msg.company')]);
  const body = h`${require('./knowledge').hubBlock()}
${tools()}
<section class="sec"><div class="wrap">
  <div class="cat-dl rv">
    <div>
      <p class="idx">PDF · ${s('res.catIdx')}</p>
      <h2 class="h-l" style="margin:16px 0">${L(T.catalogDoc)}</h2>
      <p class="lede">${s('res.catLead')}</p>
      <p class="actions">${C.waBtn(s('res.catBtn'), catMsg, 'red')}</p>
      <p class="small muted" style="margin:0">${s('common.waNote')}</p>
    </div>
    <div class="cat-dl-img" aria-hidden="true">
      <img src="${ctx.asset('img/products/tires/ms401.webp')}" alt="" loading="lazy">
      <img src="${ctx.asset('img/products/lubricants/mobil-delvac-modern-15w-40-super-defense.webp')}" alt="" loading="lazy">
      <img src="${ctx.asset('img/products/batteries/gs-astra-maintenance-free.webp')}" alt="" loading="lazy">
    </div>
  </div>
</div></section>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('res.guidesH'), s('res.guidesLead'), null, '01')}
  <div class="res-grid">${articles.map((a) => h`<a class="res-card img-card rv" href="${u(`resources/${a.slug}/`)}">${C.img(ART_PHOTO[a.topic] || 'kendari-drum-hall', '')}<span class="k">${topic(a)}</span><h3>${L(a.title)}</h3><p>${L(a.summary)}</p><span class="link">${s('common.readArticle')}${C.icon('arrow')}</span></a>`)}</div>
</div></section>
${docs.length ? h`<section class="sec"><div class="wrap">
  ${C.sectionHead(L(T.docsH), L(T.docsNote), null, '02')}
  <ul class="addr doc-list">${docs.map((d) => h`<li class="rv"><a class="doc-row" href="${d.url}" target="_blank" rel="noopener">${C.icon('doc')}<span><strong>${d.title.replace(/, product data sheet$/, '')}</strong><span class="muted small">${d.manufacturer}</span></span>${C.icon('ext')}</a></li>`)}</ul>
</div></section>` : ''}
`;
  return { path, html: page({ title: s('res.h1'), description: s('res.lead'), path, section: 'resources', body }) };
}

// Photo credits for the freely licensed photos (data/photos.json), linked from the footer of every page.
function credits() {
  const path = 'resources/photo-credits/';
  const body = h`<section class="sec" style="padding-top:calc(var(--hdr) + 64px)"><div class="wrap">
  <h1 class="h-l" style="margin-bottom:16px">${s('common.photoCredits')}</h1>
  <p class="small muted" style="max-width:70ch">${s('res.creditsNote')}</p>
  <h2 class="sr-only">${s('common.photoCredits')}</h2>
  <ul class="credits-list">${Object.values(PHOTOS).map((p) => h`<li><a href="${p.page}" target="_blank" rel="noopener">${p.title}</a> · ${p.author} · ${p.licenseUrl ? h`<a href="${p.licenseUrl}" target="_blank" rel="noopener license">${p.license}</a>` : p.license}</li>`)}</ul>
</div></section>`;
  return { path, html: page({ title: s('common.photoCredits'), description: s('res.creditsNote'), path, section: 'resources', body, noCta: true }) };
}

function article(a) {
  const path = `resources/${a.slug}/`;
  const src = a.sources.map((x) => sources.find((y) => y.id === x)).filter((x) => x && x.public && x.url);
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const msg = wa.link([t('msg.hello'), L(a.title), '', `${t('msg.page')}: ${ctx.pub(path)}`]);
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.resources'), href: 'resources/' }, { label: L(a.title), href: path }], h1: L(a.title), lead: L(a.summary), photo: ART_PHOTO[a.topic] })}
<article class="sec"><div class="wrap prose">
  ${L(a.body).map((b) => (b.h ? h`<h2>${b.h}</h2>` : b.list ? h`<ul>${b.list.map((x) => h`<li>${x}</li>`)}</ul>` : h`<p>${b.p}</p>`))}
  ${src.length ? h`<div class="src"><p><strong>${t('spec.source')}</strong></p><ul>${src.map((x) => h`<li><a href="${x.url}" target="_blank" rel="noopener">${x.title}</a></li>`)}</ul></div>` : ''}
  <p class="actions" style="margin-top:40px">${C.waBtn(s('common.waTech'), msg, 'red')}</p>
</div></article>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('res.moreH'), null, { href: u('resources/'), label: s('nav.resources') })}
  <div class="res-grid">${others.map((x) => h`<a class="res-card rv" href="${u(`resources/${x.slug}/`)}"><span class="k">${topic(x)}</span><h3>${L(x.title)}</h3><p>${L(x.summary)}</p><span class="link">${s('common.readArticle')}${C.icon('arrow')}</span></a>`)}</div>
</div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: L(a.title), description: L(a.summary), inLanguage: ctx.LANGS[ctx.lang].html, publisher: { '@type': 'Organization', name: 'PT Catur Putraharmonis' }, mainEntityOfPage: ctx.abs(path) };
  return { path, html: page({ title: L(a.title), description: L(a.summary), path, section: 'resources', body, jsonld: [ld], ctaMsg: msg }) };
}

module.exports = () => [resources(), credits(), ...articles.map(article)];
