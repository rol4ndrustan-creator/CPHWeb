// What's New: whats-new/ (list) and whats-new/<slug>/ (one post). Posts come from the admin page; the field reports
// already on the service pages are listed too and open there, so their text stays in one place.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s } = require('../lib/i18n');
const C = require('../lib/components');
const N = require('../lib/news');
const { page } = require('../lib/layout');
const { slimHead } = require('./shared');
const fmt = require('../assets/js/newsfmt');
const wa = require('../lib/wa');
const T = (en, id, zh) => ({ en, id, zh });
const X = {
  h1: T("What's New at CPH", 'Kabar Terbaru CPH', 'CPH 最新动态'),
  lead: T('Industry news, tire and oil guides, and field work from our teams in Sulawesi.', 'Info industri, panduan ban dan oli, serta kerja lapangan tim kami di Sulawesi.', '行业资讯、轮胎与润滑油指南，以及我们苏拉威西团队的现场工作。'),
  read: T('Read more', 'Baca selengkapnya', '阅读全文'), more: T('Show more', 'Tampilkan lagi', '显示更多'), other: T('Other news', 'Kabar lainnya', '其他动态'),
  all: T('All news', 'Semua kabar', '全部动态'), only: T('This post is available in Indonesian.', '', '本文目前仅提供印尼语版本。'), photo: T('Photo', 'Foto', '照片'), small: T('reduced in size', 'diperkecil', '已缩小'),
  rel: T('Related pages', 'Halaman terkait', '相关页面'), src: T('Sources', 'Sumber', '资料来源'), ask: T('Ask on WhatsApp', 'Tanya lewat WhatsApp', '通过 WhatsApp 咨询'),
};
const LIST = 'whats-new/';
const GROUP = { 'haul-road-tires': 'tires', 'dual-tire-cuts': 'tires', 'mini-hydro': 'site-support' };
// One list for both kinds: { date, cat, title, text, href, img }
function entries() {
  const own = N.posts().map((x) => ({ slug: x.slug, date: x.date, cat: x.category, title: N.pick(x.title), text: N.pick(x.summary), id: !N.has(x), href: ctx.url(`${LIST}${x.slug}/`), img: x.photos[0] ? h`<img src="${N.src(x, x.photos[0].s)}" alt="" loading="lazy" decoding="async">` : null }));
  const field = require('../lib/field').REPORTS.map((r) => ({ date: r.date, cat: 'field', title: L(r.title), text: L(r.where), href: `${ctx.url(`services/${GROUP[r.slug] || 'lubrication'}/`)}#field-${r.slug}`, img: C.img('field/' + r.photos[0], '', { sizes: '(max-width: 700px) 100vw, 400px' }) }));
  return [...own, ...field].sort((a, b) => b.date.localeCompare(a.date));
}
const langOf = (x) => (x.id && ctx.lang !== 'id' ? raw(' lang="id"') : '');
const card = (x) => h`<li data-cat="${x.cat}"><a class="nw-c" href="${x.href}"><span class="nw-i">${x.img || C.icon('chat')}</span><span class="nw-t"><small><b>${L(N.CATS[x.cat])}</b> ${N.date(x.date)}</small><strong class="tc"${langOf(x)}>${x.title}</strong><span${langOf(x)}>${x.text}</span><em class="link">${L(X.read)}${C.icon('arrow')}</em></span></a></li>`;
function list() {
  const all = entries(); const cats = Object.keys(N.CATS).filter((k) => all.some((x) => x.cat === k));
  const body = h`${slimHead([{ label: s('nav.news'), href: LIST }], L(X.h1), L(X.lead), [], 'makassar-branch-frontage')}
<section class="p3-sec"><div class="wrap" data-nw="9">
  <h2 class="sr-only">${s('nav.news')}</h2>
  ${cats.length > 1 ? h`<ul class="nw-f"><li><button type="button" data-nw-f="" aria-pressed="true">${L(X.all)}</button></li>${cats.map((k) => h`<li><button type="button" data-nw-f="${k}" aria-pressed="false">${L(N.CATS[k])}</button></li>`)}</ul>` : ''}
  <ul class="nw-g">${all.map(card)}</ul>
  <p class="nw-m" hidden><button type="button" class="btn btn-line" data-nw-more><span>${L(X.more)}</span></button></p>
</div></section>`;
  return { path: LIST, html: page({ title: L(X.h1), description: L(X.lead), path: LIST, section: 'about', body, scripts: ['news.js'] }) };
}
// Photos by others carry their maker and licence right under the picture.
const credit = (x) => { const l = x.photos.filter((p) => p.credit); return l.length ? h`<p class="nw-cr">${x.photos.length > 1 ? '' : `${L(X.photo)}: `}${l.map((p, i) => h`${i ? ' · ' : ''}${x.photos.length > 1 ? `${L(X.photo)} ${x.photos.indexOf(p) + 1}: ` : ''}<a href="${p.credit.u}" target="_blank" rel="noopener">${p.credit.by}</a>, ${p.credit.lu ? h`<a href="${p.credit.lu}" target="_blank" rel="noopener license">${p.credit.l}</a>` : p.credit.l}`)}, Wikimedia Commons (${L(X.small)})</p>` : ''; };
function post(x) {
  const path = `${LIST}${x.slug}/`; const id = N.has(x) ? '' : raw(' lang="id"'); const title = N.pick(x.title);
  const img = (p, big) => h`<a href="${N.src(x, p.f)}" target="_blank" rel="noopener"><img src="${N.src(x, big ? p.f : p.s)}" width="${p.w}" height="${p.h}" alt="${(p.alt && N.pick({ id: '', ...p.alt })) || `${L(X.photo)}: ${title}`}"${raw(big ? ' fetchpriority="high"' : ' loading="lazy"')} decoding="async"></a>`;
  const others = entries().filter((e) => e.slug !== x.slug).slice(0, 4);
  const ask = x.ask ? wa.msg.ask(N.pick(x.ask), path) : wa.msg.general(path);
  const body = h`${slimHead([{ label: s('nav.news'), href: LIST }, { label: title, href: path }], title, `${L(N.CATS[x.category])} · ${N.date(x.date)}${x.place ? ` · ${x.place}` : ''}`)}
<section class="p3-sec"><div class="wrap nw-p">
  <article data-rev="${x.updated || ''}"${id}>
    ${id && L(X.only) ? h`<p class="small muted" lang="${ctx.LANGS[ctx.lang].html}">${L(X.only)}</p>` : ''}
    ${x.photos.length ? h`<div class="nw-ph n${Math.min(x.photos.length, 4)}">${x.photos.map((p, i) => img(p, !i))}</div>` : ''}
    ${credit(x)}
    <p class="nw-lead">${N.pick(x.summary)}</p>
    <div class="nw-b">${raw(fmt.html(N.pick(x.body)))}</div>
    ${x.ask ? h`<p class="nw-ask"><a class="btn btn-wa" href="${ask}" target="_blank" rel="noopener">${C.icon('chat')}<span>${L(X.ask)}</span></a></p>` : ''}
    ${x.links && x.links.length ? h`<div class="nw-x"><h2>${L(X.rel)}</h2><ul>${x.links.map((l) => h`<li><a href="${ctx.url(l.p)}">${N.pick(l.t)}</a></li>`)}</ul></div>` : ''}
    ${x.sources && x.sources.length ? h`<div class="nw-x nw-src"><h2>${L(X.src)}</h2><ul>${x.sources.map((l) => { const t = typeof l.t === 'string' ? l.t : N.pick(l.t); return h`<li>${l.u ? h`<a href="${l.u}" target="_blank" rel="noopener">${t}</a>` : t}</li>`; })}</ul></div>` : ''}
  </article>
  <aside><h2>${L(X.other)}</h2><ul>${others.map((e) => h`<li><a href="${e.href}"><small>${N.date(e.date)}</small><b class="tc"${langOf(e)}>${e.title}</b></a></li>`)}</ul><p><a class="link" href="${ctx.url(LIST)}">${L(X.all)}${C.icon('arrow')}</a></p></aside>
</div></section>`;
  const photo = x.photos[0] && ctx.site + N.src(x, x.photos[0].f);
  const org = { '@type': 'Organization', name: 'PT Catur Putraharmonis' };
  const ld = { '@context': 'https://schema.org', '@type': x.category === 'guide' ? 'Article' : 'NewsArticle', headline: title, datePublished: x.date, ...(x.updated ? { dateModified: x.updated } : {}), ...(photo ? { image: [photo] } : {}), inLanguage: N.has(x) ? ctx.LANGS[ctx.lang].html : 'id', author: org, publisher: org, mainEntityOfPage: ctx.abs(path) };
  return { path, html: page({ title, description: N.pick(x.summary), path, section: 'about', body, jsonld: [ld], ogImage: photo || null, ctaMsg: ask }) };
}
// Homepage: the three newest in one row.
const homeRow = () => h`<section class="hm-t hm-news" aria-labelledby="nw-h"><div class="hm-top"><h2 id="nw-h">${s('nav.news')}</h2><a class="link" href="${ctx.url(LIST)}">${L(X.all)}${C.icon('arrow')}</a></div><ul>${entries().slice(0, 3).map((x) => h`<li><a href="${x.href}"><small>${L(N.CATS[x.cat])} · ${N.date(x.date)}</small><b class="tc"${langOf(x)}>${x.title}</b></a></li>`)}</ul></section>`;
module.exports = Object.assign(() => [list(), ...N.posts().map(post)], { homeRow, entries });
