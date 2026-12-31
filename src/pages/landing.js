// Search landing pages: one per common tire size (products/tires/size/<size>/) and one per Sulawesi warehouse (areas/<city>/).
// Kept plain on purpose: what CPH sells, where it is, and how to ask.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const M = require('../lib/machines');
const SZ = require('../lib/sizes');
const IG = require('../lib/indgroups');
const { rank } = require('../lib/order');
const { page, catImg } = require('../lib/layout');
const industries = require('../../data/industries.json');
const categories = require('../../data/categories.json');
const branches = require('../../data/branches.json');

const u = (p) => ctx.url(p);
const tags = (items) => h`<ul class="tags">${items.map(([href, label]) => h`<li><a href="${href}">${label}</a></li>`)}</ul>`;
const crumbLd = (list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ label: s('nav.home'), href: '' }, ...list].map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.label, item: ctx.abs(x.href) })) });
const brandList = (list) => [...new Set(list.map((p) => C.brandName(p.brand)))].join(', ');
const AREAS = {
  morowali: { industries: ['smelters', 'mining', 'ports'], machines: ['smelter', 'loader', 'dump', 'tipper', 'excavator'] },
  kendari: { industries: ['mining', 'construction', 'ports'], machines: ['excavator', 'tipper', 'adt', 'dozer', 'grader'] },
  palu: { industries: ['construction', 'mining', 'logistics'], machines: ['tipper', 'loader', 'grader', 'truck', 'light'] },
  makassar: { industries: ['logistics', 'ports', 'construction', 'manufacturing'], machines: ['truck', 'coach', 'light', 'loader', 'pickup'] },
};
// Chinese place names, as used in data/branches.json.
const ZH = { morowali: '莫罗瓦利', kendari: '肯达里', palu: '帕卢', makassar: '望加锡' };
const cityOf = (b) => (ctx.lang === 'zh' ? ZH[b.slug] : b.city);
const areaTags = () => tags(Object.keys(AREAS).map((k) => [u(`areas/${k}/`), cityOf(branches.find((b) => b.slug === k))]));

// Load and speed index printed in the brand's table for this size, where the brand gives one.
function indexOf(p, size) {
  const out = []; (p.tables || []).filter((x) => x.title === 'sizes').forEach((x) => { const i = x.cols.indexOf('si'); if (i > -1) x.rows.forEach((r) => { if (M.sizeOf(r[0]) === size && r[i]) out.push(String(r[i]).replace(/\s+/g, '')); }); });
  return [...new Set(out)];
}

function sizePage(size) {
  const path = SZ.path(size); const { products, machines } = M.allSizes().find((x) => x.size === size);
  const list = [...products].sort((a, b) => rank(a) - rank(b)); const name = s('sz.h1', { n: size });
  const crumbs = [{ label: s('nav.products'), href: 'products/' }, { label: L(categories.find((c) => c.slug === 'tires').name), href: 'products/tires/' }, { label: size, href: path }];
  const [, width, build, rim] = size.match(/^([\d.]+)(R|-)([\d.]+)$/);
  const other = SZ.LIST.find((x) => x !== size && x === `${width}${build === 'R' ? '-' : 'R'}${rim}`);
  const msg = wa.link([t('msg.hello'), s('sz.msg', { n: size }), '', ...list.slice(0, 6).map((p) => `- ${C.fullName(p)}`), '', t('msg.qty'), t('msg.site'), t('msg.company'), '', `${t('msg.page')}: ${ctx.pub(path)}`, `Ref: T-${size} / ${ctx.lang.toUpperCase()}`]);
  const send = h`<a class="btn btn-wa" href="${msg}" target="_blank" rel="noopener" data-wa>${C.icon('chat')}<span>${s('sz.ask', { n: size })}</span></a>`;
  const hasIx = list.some((p) => indexOf(p, size).length);
  const by = new Map(); machines.forEach(({ m, x }) => by.set(m, [...(by.get(m) || []), x]));
  const lead = s(list.length > 1 ? 'sz.lead' : 'sz.lead1', { c: list.length, n: size, b: brandList(list) });
  return { path, html: page({
    title: `${name}: ${brandList(list)}`, description: `${lead} ${by.size ? s('sz.descFor', { m: [...new Set(machines.map((x) => L(x.m.name).toLowerCase().replace(/\bsuv/, 'SUV')))].slice(0, 3).join(', ') }) : ''}`.trim(), path, section: 'products', waFab: msg,
    jsonld: [crumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'ItemList', name, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: C.fullName(p), url: ctx.site + C.productUrl(p) })) }],
    body: h`<header class="md lp dark"><div class="wrap md-in">
  <div class="md-copy">${C.crumbs(crumbs)}<h1>${name}</h1><p class="lede">${lead}</p><div class="md-act">${send}</div></div>
  <ul class="lp-pics" aria-hidden="true">${list.filter((p) => p.image).slice(0, 3).map((p) => h`<li>${C.img(p.image.src, '', { eager: true, sizes: '260px' })}</li>`)}</ul>
</div></header>
<section class="sec sec-tight" aria-labelledby="lp-h"><div class="wrap">
  <h2 id="lp-h" class="h-m">${s('sz.listH', { n: size })}</h2>
  <div class="sl-wrap"><table class="sl sl-sz"><thead><tr><th scope="col">${s('sz.thPattern')}</th><th scope="col">${s('sz.thUse')}</th><th scope="col">${s('sz.thVersion')}</th>${hasIx ? h`<th scope="col">${s('sz.thIndex')}</th>` : ''}</tr></thead><tbody>${list.map((p) => { const ix = indexOf(p, size); return h`<tr>
    <th scope="row"><a class="sl-p" href="${C.productUrl(p)}"><span class="sl-img">${p.image ? C.img(p.image.src, '', { sizes: '64px' }) : ''}</span><b>${C.fullName(p)}</b></a></th>
    <td>${/to confirm/.test(p.label.en) ? C.groupName(p) : L(p.label)}</td><td class="mono">${p.sizes.filter((x) => M.sizeOf(x) === size).join(', ')}</td>${hasIx ? h`<td class="mono">${ix.length ? h`<small class="sl-cap">${s('sz.thIndex')}</small>${ix.join(', ')}` : ''}</td>` : ''}</tr>`; })}</tbody></table></div>
  <div class="sl-foot"><p class="remark">${C.icon('info')}<span>${s('mc.remark')}</span></p>${send}</div>
</div></section>
<section class="sec sec-tight light2"><div class="wrap lp-two">
  ${by.size ? h`<div><h2 class="h-s">${s('sz.machinesH', { n: size })}</h2><ul class="lp-list">${[...by].map(([m, xs]) => h`<li><a href="${u(`machines/${m.slug}/?size=${xs[0].key}`)}"><b>${L(m.name)}</b><span>${L(m.lead)}</span></a></li>`)}</ul></div>` : ''}
  <div><h2 class="h-s">${s('sz.readH', { n: size })}</h2><dl class="lp-read"><div><dt class="mono">${width}</dt><dd>${s('sz.width')}</dd></div><div><dt class="mono">${build}</dt><dd>${s(build === 'R' ? 'sz.radial' : 'sz.bias')}</dd></div><div><dt class="mono">${rim}</dt><dd>${s('sz.rim')}</dd></div></dl>
    ${other ? h`<p class="small"><a class="link" href="${SZ.href(other)}">${s('sz.other', { n: other })}${C.icon('arrow')}</a></p>` : ''}</div>
</div></section>
<section class="sec sec-tight"><div class="wrap lp-two">
  <div><h2 class="h-s">${s('sz.moreH')}</h2>${tags(SZ.LIST.filter((x) => x !== size).map((x) => [SZ.href(x), x]))}</div>
  <div><h2 class="h-s">${s('mc.whH')}</h2>${areaTags()}</div>
</div></section>` }) };
}

function areaPage(slug) {
  const b = branches.find((x) => x.slug === slug); const A = AREAS[slug]; const path = `areas/${slug}/`; const city = cityOf(b); const name = s('ar.h1', { n: city });
  const crumbs = [{ label: s('nav.network'), href: 'about/network/' }, { label: city, href: path }];
  const ms = A.machines.map((id) => M.machines.find((m) => m.id === id));
  const sizes = SZ.LIST.filter((x) => ms.some((m) => m.models.some((y) => [...y.sizes, ...(y.alt || [])].includes(x))));
  const msg = wa.link([t('msg.hello'), s('ar.msg', { n: city }), '', `- ${s('ar.need')}: `, t('msg.qty'), t('msg.site'), t('msg.company'), '', `${t('msg.page')}: ${ctx.pub(path)}`, `Ref: A-${slug} / ${ctx.lang.toUpperCase()}`]);
  const live = M.PRODUCTS; const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(['PT Catur Putraharmonis', ...b.address].join(', '))}`;
  const addr = b.address.map((l) => l.replace(b.province.en, L(b.province)));
  return { path, html: page({
    title: name, description: s('ar.desc', { n: city, p: L(b.province) }), path, section: 'about', waFab: msg,
    jsonld: [crumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: `PT Catur Putraharmonis ${b.city}`, url: ctx.abs(path), image: ctx.site + ctx.asset(`img/${b.photos[0].src}`), address: { '@type': 'PostalAddress', streetAddress: b.address[0], addressLocality: b.city, addressRegion: b.province.en, addressCountry: 'ID' } }],
    body: h`<header class="md lp dark"><div class="wrap md-in">
  <div class="md-copy">${C.crumbs(crumbs)}<h1>${name}</h1><p class="lede">${s('ar.lead')} ${L(b.summary)}</p>
    <address class="lp-addr">${C.icon('pin')}<span>${addr.map((l, i) => h`${i ? raw('<br>') : ''}${l}`)}</span></address>
    <div class="md-act actions"><a class="btn btn-wa" href="${msg}" target="_blank" rel="noopener" data-wa>${C.icon('chat')}<span>${s('ar.ask', { n: city })}</span></a><a class="btn btn-line" href="${maps}" target="_blank" rel="noopener"><span>${s('about.directions')}</span></a></div></div>
  <div class="lp-ph">${b.photos.slice(0, 2).map((p, i) => C.img(p.src.replace('.webp', ''), L(p.alt), { eager: i === 0, sizes: '(max-width: 960px) 100vw, 40vw' }))}</div>
</div></header>
<section class="sec sec-tight" aria-labelledby="lp-h"><div class="wrap">
  <h2 id="lp-h" class="h-m">${s('home.productsH')}</h2>
  <ul class="lp-cats">${categories.map((c) => h`<li><a href="${u(`products/${c.slug}/`)}"><img src="${catImg(c.slug)}" alt="" loading="lazy"><span><b class="tc">${L(c.name)}</b><small>${brandList(live.filter((p) => p.category === c.slug))}</small></span></a></li>`)}</ul>
</div></section>
<section class="sec sec-tight light2"><div class="wrap lp-two">
  <div><h2 class="h-s">${s('ar.machinesH')}</h2>${tags(ms.map((m) => [u(`machines/${m.slug}/`), L(m.name)]))}</div>
  ${sizes.length ? h`<div><h2 class="h-s">${s('ar.sizesH')}</h2>${tags(sizes.map((x) => [SZ.href(x), x]))}</div>` : ''}
  <div><h2 class="h-s">${s('nav.industries')}</h2>${tags(A.industries.map((x) => [IG.href(x), L(industries.find((i) => i.slug === x).name)]))}</div>
  <div><h2 class="h-s">${s('ar.otherH')}</h2>${tags(Object.keys(AREAS).filter((k) => k !== slug).map((k) => [u(`areas/${k}/`), cityOf(branches.find((x) => x.slug === k))]))}</div>
</div></section>` }) };
}
// Oil for power plants: one row per kind of equipment, products from data/products.json.
const EQ = [
  [{ en: 'Steam and hydro turbines', id: 'Turbin uap dan air (PLTU, PLTA, PLTMH)', zh: '汽轮机和水轮机' }, ['mobil-dte-named']],
  [{ en: 'Gas turbines and combined cycle', id: 'Turbin gas dan siklus gabungan (PLTG, PLTGU)', zh: '燃气轮机与联合循环机组' }, ['mobil-dte-700', 'mobil-shc-800']],
  [{ en: 'Gas engines', id: 'Mesin gas (PLTMG)', zh: '燃气发动机' }, ['mobil-pegasus-1107', 'mobil-pegasus-1005', 'jenbacher-n-oil-40']],
  [{ en: 'Diesel gensets', id: 'Genset diesel (PLTD)', zh: '柴油发电机组' }, ['mobil-delvac-modern-15w-40-super-defense', 'mobil-delvac-1-5w-40']],
  [{ en: 'Gearboxes, conveyors and fans', id: 'Gearbox, konveyor dan kipas', zh: '齿轮箱、输送机和风机' }, ['mobilgear-600-xp', 'mobil-shc-gear']],
  [{ en: 'Hydraulic systems', id: 'Sistem hidrolik', zh: '液压系统' }, ['mobil-dte-10-excel', 'mobil-dte-20-ultra']],
  [{ en: 'Air compressors', id: 'Kompresor udara', zh: '空压机' }, ['mobil-rarus-shc-1020']],
  [{ en: 'Electric motor bearings', id: 'Bearing motor listrik', zh: '电机轴承' }, ['mobil-polyrex-em']],
];
function powerPage() {
  const path = 'products/lubricants/power-plant/'; const ind = industries.find((i) => i.slug === 'power');
  const get = (slug) => { const p = M.PRODUCTS.find((x) => x.slug === slug); if (!p) throw new Error(`power page: ${slug} is not live`); return p; };
  const rows = EQ.map(([name, slugs]) => ({ name: L(name), list: slugs.map(get) })); const all = rows.flatMap((r) => r.list);
  const crumbs = [{ label: s('nav.products'), href: 'products/' }, { label: L(categories.find((c) => c.slug === 'lubricants').name), href: 'products/lubricants/' }, { label: s('pw.name'), href: path }];
  const msg = wa.link([t('msg.hello'), s('pw.msg'), '', `- ${s('pw.unit')}: `, t('msg.qty'), t('msg.site'), t('msg.company'), '', `${t('msg.page')}: ${ctx.pub(path)}`, `Ref: P-power / ${ctx.lang.toUpperCase()}`]);
  const send = h`<a class="btn btn-wa" href="${msg}" target="_blank" rel="noopener" data-wa>${C.icon('chat')}<span>${s('pw.ask')}</span></a>`;
  return { path, html: page({
    title: s('pw.h1'), description: s('pw.lead'), path, section: 'products', waFab: msg,
    jsonld: [crumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'ItemList', name: s('pw.h1'), itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: C.fullName(p), url: ctx.site + C.productUrl(p) })) }],
    body: h`<header class="md lp dark"><div class="wrap md-in">
  <div class="md-copy">${C.crumbs(crumbs)}<h1>${s('pw.h1')}</h1><p class="lede">${s('pw.lead')}</p><div class="md-act">${send}</div></div>
  <ul class="lp-pics" aria-hidden="true">${all.filter((p) => p.image).slice(0, 3).map((p) => h`<li>${C.img(p.image.src, '', { eager: true, sizes: '260px' })}</li>`)}</ul>
</div></header>
<section class="sec sec-tight" aria-labelledby="lp-h"><div class="wrap">
  <h2 id="lp-h" class="h-m">${s('pw.tableH')}</h2>
  <div class="sl-wrap"><table class="sl"><thead><tr><th scope="col">${s('pw.thEq')}</th><th scope="col">${s('mc.thProduct')}</th><th scope="col">${s('sz.thUse')}</th></tr></thead><tbody>${rows.map((r) => r.list.map((p, i) => h`<tr><th scope="row">${i ? h`<span class="sr-only">${r.name}</span>` : r.name}</th><td><a class="sl-p" href="${C.productUrl(p)}"><span class="sl-img">${p.image ? C.img(p.image.src, '', { sizes: '64px' }) : ''}</span><b>${C.fullName(p)}</b></a></td><td class="sl-w">${L(p.label)}</td></tr>`))}</tbody></table></div>
  <p class="small" style="margin-top:14px">${s('pw.other')}</p>
  <div class="sl-foot"><p class="remark">${C.icon('info')}<span>${s('mc.remark')}</span></p>${send}</div>
</div></section>
<section class="sec sec-tight light2"><div class="wrap lp-two">
  <div><h2 class="h-s">${s('pw.needH')}</h2><ul class="lp-need">${L(ind.needs).map((x) => h`<li>${x}</li>`)}</ul></div>
  <div><h2 class="h-s">${s('pw.relH')}</h2>${tags([[IG.href('power'), L(ind.name)], [u('services/lubrication/'), s('pw.program')], [u('services/site-support/#field'), s('pw.field')], [u('resources/choosing-good-oil/'), s('pw.guideOil')]])}
    <h2 class="h-s" style="margin-top:20px">${s('mc.whH')}</h2>${areaTags()}</div>
</div></section>` }) };
}
module.exports = () => [powerPage(), ...SZ.LIST.map(sizePage), ...Object.keys(AREAS).map(areaPage)];
module.exports.AREAS = AREAS;
