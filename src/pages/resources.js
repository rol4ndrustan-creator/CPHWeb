// Resources: catalogue on request, manufacturer data sheets and practical guides.
const PHOTOS = require('../../data/photos.json');
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { slimHead } = require('./shared');
const PG = require('../../data/content/pages.json');
const articles = require('../../data/content/articles.json');
const sources = require('../../data/sources.json');
const categories = require('../../data/categories.json');
const u = (p) => ctx.url(p);
const T = PG.tools;
const topic = (a) => { const c = categories.find((x) => x.slug === a.topic); return c ? L(c.name) : ''; };
const ART_PHOTO = { tires: 'makassar-tire-stacks', lubricants: 'kendari-drum-stock', grease: 'kendari-pail-stock', batteries: 'jakarta-racking-pallets' };

// The library: every title in one list, the chosen one opens beside it (data-lx in site.js). On phones it opens under its title.
// Extra tools live here, not on the homepage: the homepage is only about CPH, its products and its brands.
const TX = (en, id, zh) => ({ en, id, zh });
const LX = {
  lead: TX('Pick a title on the left; it opens on the right.', 'Pilih satu judul, isinya langsung terbuka di halaman ini.', '选择标题，内容在本页打开。'),
  g: [TX('Read the code', 'Baca kodenya', '读懂代码'), TX('Guides', 'Panduan', '指南'), TX('Tools and documents', 'Alat bantu dan dokumen', '工具与文件')],
  h: { tyres: TX('Every Number on the Sidewall Means Something', 'Setiap Angka di Dinding Ban Ada Artinya', '胎侧上的每个数字都有含义'), oil: TX('Two Numbers and One Standard', 'Dua Angka dan Satu Standar', '两个数字和一个标准'), battery: TX('The Code Tells You Size and Terminal Side', 'Kodenya Menunjukkan Ukuran dan Sisi Terminal', '型号说明尺寸和端子位置'), parts: TX('The Old Part Number Is the Safest Guide', 'Nomor Part Lama Adalah Panduan Paling Aman', '旧件零件号是最可靠的依据') },
  load: TX('Load index and the weight one tire may carry', 'Indeks beban dan muatan terbesar per ban', '载重指数与单胎最大载荷'),
  open: TX('Open the full chapter', 'Buka bab lengkap', '打开完整章节'), read: TX('Read the full guide', 'Baca panduan lengkap', '阅读完整指南'), tool: TX('Open the tool', 'Buka alat', '打开工具'), wa: TX('Ask on WhatsApp', 'Tanya via WhatsApp', 'WhatsApp 咨询'),
  inside: TX('In this guide', 'Isi panduan', '本指南内容'), n: TX('{n} links', '{n} tautan', '{n} 个链接'), kt: TX('Tool', 'Alat', '工具'),
};
const LOAD = [['91', 615], ['94', 670], ['97', 730], ['100', 800]]; // ETRTO load index, kg

function resources() {
  const path = 'resources/';
  const K = require('./knowledge');
  // One data sheet per product: the ones product pages link to (no older regional duplicates), A to Z.
  const linked = new Set(require('../../data/products.json').filter((p) => p.publish === 'live' && p.tds).map((p) => p.tds));
  const docs = sources.filter((x) => x.public && x.type === 'tds' && x.url && linked.has(x.id)).sort((a, b) => a.title.localeCompare(b.title));
  const catMsg = wa.link([t('msg.hello'), L(T.catalogDoc), '', t('msg.company')]);
  const ask = (name) => C.waBtn(L(LX.wa), wa.link([t('msg.hello'), name, '', `${t('msg.page')}: ${ctx.pub(path)}`]));
  const btn = (href, label) => h`<a class="btn btn-red" href="${u(href)}"><span>${L(label)}</span></a>`;
  // [id, label, note, link without JavaScript, content]
  const groups = [
    K.CH.map((c, i) => [c.slug, L(c.name), c.code.sample.split(' → ')[0], u(`resources/${c.slug}/`), h`<p class="lx-k">${L(K.X.ch).replace('{n}', i + 1)} · ${L(c.name)}</p><h2>${L(LX.h[c.slug])}</h2><p>${L(c.lead)}</p>
      <div class="lx-2"><div>${K.decoder(c)}${c.slug === 'tyres' ? h`<p class="lx-lt">${L(LX.load)}</p><ul class="lx-li">${LOAD.map(([n, kg]) => h`<li${n === '94' ? raw(' class="on"') : ''}>${n}<b>${kg} kg</b></li>`)}</ul>` : ''}</div>${C.img(c.img, '', { sizes: '340px' })}</div>
      <ol class="lx-st">${K.X.steps.map((x, k) => h`<li><a href="${u(`resources/${c.slug}/`)}#st-${k}"><span>${k + 1}. ${L(x)}</span></a></li>`)}</ol>
      <p class="lx-act">${btn(`resources/${c.slug}/`, LX.open)}${ask(`${L(c.name)}: ${c.code.sample.split(' → ')[0]}`)}</p>`]),
    articles.map((a) => { const hs = L(a.body).filter((b) => b.h).map((b) => b.h); return [`guide-${a.slug}`, L(a.title), topic(a), u(`resources/${a.slug}/`), h`<p class="lx-k">${topic(a)}</p><h2>${L(a.title)}</h2><div class="lx-2"><div><p>${L(a.summary)}</p><p>${(L(a.body).find((b) => b.p) || {}).p || ''}</p>${hs.length ? h`<p class="lx-lt">${L(LX.inside)}</p><ul class="lx-ul">${hs.map((x) => h`<li>${x}</li>`)}</ul>` : ''}</div><span class="lx-ph">${C.img(ART_PHOTO[a.topic] || 'kendari-drum-hall', '', { sizes: '340px' })}</span></div><p class="lx-act">${btn(`resources/${a.slug}/`, LX.read)}${ask(L(a.title))}</p>`]; }),
    [
      ...require('../../data/i18n/site.json').homeTools.map((x, i) => [`tool-${i + 1}`, L(x.t), L(LX.kt), u(x.href), h`<p class="lx-k">${L(LX.kt)}</p><h2>${L(x.t)}</h2><p>${L(x.p)}</p><div class="lx-big">${C.img(x.img, '', { sizes: '700px' })}</div><p class="lx-act">${btn(x.href, LX.tool)}</p>`]),
      ...(docs.length ? [['data-sheets', L(T.docsH), L(LX.n).replace('{n}', docs.length), '#data-sheets', h`<p class="lx-k">PDF</p><h2>${L(T.docsH)}</h2><p>${L(T.docsNote)}</p><ul class="lx-docs">${docs.map((d) => h`<li><a href="${d.url}" target="_blank" rel="noopener">${C.icon('doc')}<span>${d.title.replace(/, product data sheet$/, '')}</span></a></li>`)}</ul>`]] : []),
      ['catalogue', L(T.catalogDoc), 'WhatsApp', '#catalogue', h`<p class="lx-k">PDF</p><h2>${L(T.catalogDoc)}</h2><p>${s('res.catLead')}</p><div class="lx-cat" aria-hidden="true">${['tires/ms401', 'lubricants/mobil-delvac-modern-15w-40-super-defense', 'batteries/gs-astra-maintenance-free'].map((x) => C.img(`products/${x}`, ''))}</div><p class="lx-act">${C.waBtn(s('res.catBtn'), catMsg)}</p><p class="small">${s('common.waNote')}</p>`],
    ],
  ];
  const rows = groups.reduce((n, g) => n + g.length + 1, 0);
  const body = h`${slimHead([{ label: s('nav.resources'), href: path }], L(K.X.hubH), L(LX.lead))}
<section class="p3-sec"><div class="wrap">
  <div class="lx" data-lx style="--rows:${rows}">${groups.map((g, gi) => h`<h2 class="lx-h">${L(LX.g[gi])}</h2>${g.map(([id, label, note, href, content], i) => { const on = !gi && !i; return h`<a class="lx-a" href="${href}" aria-controls="${id}" aria-expanded="${String(on)}"><span class="tc">${label}</span><small>${note}</small></a><div class="lx-p${on ? ' on' : ''}" id="${id}">${content}</div>`; })}`)}</div>
</div></section>`;
  return { path, html: page({ title: s('res.h1'), description: s('res.lead'), path, section: 'resources', body }) };
}

// Photo credits for the freely licensed photos (data/photos.json), linked from the footer of every page.
function credits() {
  const path = 'resources/photo-credits/';
  const body = h`<section class="sec" style="padding-top:calc(var(--hdr) + 64px)"><div class="wrap">
  <h1 class="h-l" style="margin-bottom:16px">${s('common.photoCredits')}</h1>
  <p class="small muted" style="max-width:70ch">${s('res.creditsNote')}</p>
  <h2 class="sr-only">${s('common.photoCredits')}</h2>
  <ul class="credits-list">${Object.values(PHOTOS).map((p) => h`<li>${p.page ? h`<a href="${p.page}" target="_blank" rel="noopener">${p.title}</a>` : p.title} · ${p.author} · ${p.licenseUrl ? h`<a href="${p.licenseUrl}" target="_blank" rel="noopener license">${p.license}</a>` : p.license}</li>`)}</ul>
</div></section>`;
  return { path, html: page({ title: s('common.photoCredits'), description: s('res.creditsNote'), path, section: 'resources', body, noCta: true }) };
}

function article(a) {
  const path = `resources/${a.slug}/`;
  const src = a.sources.map((x) => sources.find((y) => y.id === x)).filter((x) => x && x.public && x.url);
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 6);
  const msg = wa.link([t('msg.hello'), L(a.title), '', `${t('msg.page')}: ${ctx.pub(path)}`]);
  // The text is laid out as short blocks, one per heading, next to the other guides.
  const blocks = L(a.body).reduce((out, b) => { if (b.h || !out.length) out.push([]); out[out.length - 1].push(b); return out; }, []);
  // Guides with a figure: it takes the place of the block(s) it draws.
  const D = require('../lib/drawings'); const para = (b) => h`<p>${b.p}</p>`; let fig = '';
  if (a.slug === 'tire-inspection-checklist') fig = D.wear(blocks.shift().map(para));
  if (a.slug === 'engine-oil-api-categories') fig = D.ladder();
  if (a.slug === 'cheap-or-good-tires') { const [intro, example] = blocks.splice(0, 2); fig = D.cost(intro.map(para), example.filter((b) => b.p).slice(1).map(para)); }
  const body = h`${require('./shared').slimHead([{ label: s('nav.resources'), href: 'resources/' }, { label: L(a.title), href: path }], L(a.title), L(a.summary), [], ART_PHOTO[a.topic])}
<article class="p3-sec"><div class="wrap ar">
  <div class="ar-g">${fig}${blocks.map((bs) => h`<section>${bs.map((b) => (b.h ? h`<h2>${b.h}</h2>` : b.list ? h`<ul>${b.list.map((x) => h`<li>${x}</li>`)}</ul>` : h`<p>${b.p}</p>`))}</section>`)}</div>
  <aside class="ar-s">
    <p>${C.waBtn(s('common.waTech'), msg, 'wa')}</p>
    <h2>${s('res.moreH')}</h2>
    <ul>${others.map((x) => h`<li><a href="${u(`resources/${x.slug}/`)}"><b>${L(x.title)}</b><small>${topic(x)}</small></a></li>`)}</ul>
    <p><a class="link" href="${u('resources/')}">${s('nav.resources')}${C.icon('arrow')}</a></p>
    ${src.length ? h`<p class="small"><strong>${t('spec.source')}:</strong> ${src.map((x) => h`<a href="${x.url}" target="_blank" rel="noopener">${x.title}</a> `)}</p>` : ''}
  </aside>
</div></article>`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: L(a.title), description: L(a.summary), inLanguage: ctx.LANGS[ctx.lang].html, publisher: { '@type': 'Organization', name: 'PT Catur Putraharmonis' }, mainEntityOfPage: ctx.abs(path) };
  return { path, html: page({ title: L(a.title), description: L(a.summary), path, section: 'resources', body, jsonld: [ld], ctaMsg: msg }) };
}

module.exports = () => [resources(), credits(), ...articles.map(article)];
