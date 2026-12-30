// Machine pages: machines/ (all types) and machines/<type>/ (photo with labels, model picker, supply list).
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const M = require('../lib/machines');
const V = require('../lib/machineview');
const { page } = require('../lib/layout');
const IG = require('../lib/indgroups');
const industries = require('../../data/industries.json');
const branches = require('../../data/branches.json');

const pathOf = (m) => `machines/${m.slug}/`;
const h1Of = (m) => { const wheels = m.models.some((x) => x.sizes.length); return s(wheels ? 'mc.h1' : m.id === 'smelter' ? 'mc.h1s' : 'mc.h1l', { n: L(m.plural) }); };
const tireRows = (model) => [...model.sizes.map((x) => [x, false]), ...(model.alt || []).map((x) => [x, true])].map(([size, alt]) => ({ size, alt, products: M.tiresFor([size])[0].products }));

function message(m, model) {
  const tires = model ? tireRows(model).map((r) => `- ${L(M.systems.tire)} ${r.size}: ${r.products.length ? r.products.slice(0, 4).map(C.fullName).join(' / ') : s('mc.onRequest')}`) : [];
  return wa.link([t('msg.hello'), s('mc.msg'), `*${L(m.name)}${model ? `, ${L(M.systems.tire)} ${model.name}` : ''}*`, '', ...tires, ...m.points.map((p) => `- ${L(p.point)}: ${V.nameOf(p)}, ${L(p.grade)}`), '', t('msg.qty'), t('msg.site'), t('msg.company'), '', s('mc.remark'), `${t('msg.page')}: ${ctx.pub(pathOf(m))}${model ? `?size=${model.key}` : ''}`, M.ref(m, model, ctx.lang)]);
}

const thumb = (p) => h`<span class="sl-img">${p.image ? C.img(p.image.src, '', { sizes: '64px' }) : ''}</span>`;
const row = (cap, note, prod, grade, why) => h`<tr><th scope="row">${cap}${note ? h`<small>${note}</small>` : ''}</th><td>${prod}</td><td class="sl-g">${grade}</td><td class="sl-w">${why}</td></tr>`;
const prodCell = (p) => h`<a class="sl-p" href="${C.productUrl(p)}">${thumb(p)}<b>${C.fullName(p)}</b></a>`;

function tires(m, model, on) {
  return h`<tbody data-tires="${model.key}"${on ? '' : raw(' hidden')}>${tireRows(model).map((r) => row(L(M.systems.tire), r.alt ? s('mc.alt') : s(model.confidence === 'usual' ? 'mc.usual' : 'mc.factory'),
    r.products.length ? h`<div class="sl-ps">${r.products.slice(0, 6).map(prodCell)}</div>` : h`<span class="sl-req">${m.shop ? h`<a href="${ctx.url('about/retail/find-by-car/')}">${s('mc.finder')}</a>` : s('mc.onRequest')}</span>`,
    require('../lib/sizes').href(r.size) ? h`<a class="mono" href="${require('../lib/sizes').href(r.size)}"><b>${r.size}</b></a>` : h`<b class="mono">${r.size}</b>`, r.products.length ? '' : m.shop ? '' : h`<a class="link" target="_blank" rel="noopener" data-wa href="${wa.link([t('msg.hello'), s('mc.msg'), `${L(m.name)}: ${L(M.systems.tire)} ${r.size}`, '', t('msg.qty'), t('msg.site'), t('msg.company'), '', M.ref(m, model, ctx.lang)])}">${s('mc.askReq')}</a>`))}</tbody>`;
}

// Tracked and fixed machines: the search description must not offer tires.
const NO_TIRES = { en: ['Tires, engine oil', 'Engine oil'], id: ['Ban, oli mesin', 'Oli mesin'], zh: ['轮胎、', ''] };
function detail(m) {
  const first = m.models[0] || null; const n = L(m.name); const path = pathOf(m);
  const crumbs = [{ label: s('nav.machines'), href: 'machines/' }, { label: n, href: path }];
  const hasPic = !!M.picOf(m);
  const stage = hasPic ? !m.models.length ? V.photo(m, null, { eager: true }) : m.models.map((x, i) => h`<div data-stage="${x.key}"${i ? raw(' hidden') : ''}>${V.photo(m, x, { eager: i === 0 })}</div>`) : V.tiles(m);
  const send = (cls) => h`<a class="btn btn-wa ${cls}" href="${message(m, first)}" target="_blank" rel="noopener" data-wa data-list-wa>${C.icon('chat')}<span>${s('mc.send')}</span></a>`;
  const inds = m.group === 'site' ? ['mining', 'construction', 'smelters', 'ports'] : ['logistics', 'mining', 'plantation', 'rental'];
  return {
    path,
    html: page({
      title: h1Of(m), path, section: 'machines', waFab: message(m, first), noCta: false,
      description: s('mc.desc', { n: ctx.lang === 'zh' ? n : L(m.plural).toLowerCase().replace(/\bsuv/, 'SUV'), m: m.models.slice(0, 4).map((x) => x.name).join(', ') || L(m.lead).replace(/[.。]$/, '') }).replace(m.models.some((x) => x.sizes.length) ? '' : NO_TIRES[ctx.lang][0], m.models.some((x) => x.sizes.length) ? '' : NO_TIRES[ctx.lang][1]),
      jsonld: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['', s('nav.home')], ['machines/', s('nav.machines')], [path, n]].map(([p, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ctx.abs(p) })) },
        { '@context': 'https://schema.org', '@type': 'ItemList', name: h1Of(m), itemListElement: [...new Set(m.points.map((p) => p.product).filter(Boolean))].map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: C.fullName(M.product(id)), url: ctx.site + C.productUrl(M.product(id)) })) }],
      body: h`<div data-machine>
<header class="md dark"><div class="wrap md-in">
  <div class="md-copy">
    ${C.crumbs(crumbs)}
    <h1>${h1Of(m)}</h1>
    <p class="lede">${L(m.lead)}</p>
    ${m.models.length ? h`<p class="md-pick">${s('mc.model')}</p><div class="md-models" role="group" aria-label="${s('mc.model')}">${m.models.map((x, i) => h`<button type="button" data-model="${x.key}" data-href="${message(m, x)}" aria-pressed="${i ? 'false' : 'true'}"><b class="mono">${x.name}</b></button>`)}</div>` : ''}
    <div class="md-act">${send('')}</div>
  </div>
  <div class="md-stage">${stage}</div>
</div></header>
<section class="sec sec-tight" aria-labelledby="sl-h"><div class="wrap">
  <h2 id="sl-h" class="h-m">${s('mc.tableH', { n: m.id === 'smelter' && ctx.lang === 'en' ? `the ${L(m.plural)}` : L(m.plural) })}</h2>
  <div class="sl-wrap"><table class="sl"><thead><tr><th scope="col">${s('mc.thPoint')}</th><th scope="col">${s('mc.thProduct')}</th><th scope="col">${s('mc.thGrade')}</th><th scope="col">${s('mc.thWhy')}</th></tr></thead>
    ${m.models.filter((x) => x.sizes.length).map((x) => tires(m, x, x === first))}
    <tbody>${m.points.map((p) => { const x = p.product && M.product(p.product); return row(L(p.point), '', x ? prodCell(x) : h`<a class="sl-p" href="${ctx.url(p.href)}"><b>${p.label}</b></a>`, L(p.grade), L(p.why)); })}</tbody>
  </table></div>
  <div class="sl-foot"><p class="remark">${C.icon('info')}<span>${s('mc.remark')}</span></p>${send('')}</div>
</div></section>
<section class="sec sec-tight light2"><div class="wrap md-rel">
  <div><h2 class="h-s">${s('mc.whH')}</h2><ul class="tags">${branches.map((b) => h`<li><a href="${ctx.url(b.slug === 'jakarta' ? 'about/network/' : `areas/${b.slug}/`)}">${b.city}</a></li>`)}</ul></div>
  <div><h2 class="h-s">${s('nav.industries')}</h2><ul class="tags">${inds.map((x) => h`<li><a href="${IG.href(x)}">${L(industries.find((i) => i.slug === x).name)}</a></li>`)}</ul></div>
  <div><h2 class="h-s">${s('mc.related')}</h2><ul class="tags">${M.machines.filter((x) => x !== m && x.group === m.group).map((x) => h`<li><a href="${ctx.url(pathOf(x))}">${L(x.name)}</a></li>`)}</ul></div>
</div></section></div>`,
    }),
  };
}

// A machine without a photo is shown by a tire in its size, or by the product that sets it apart.
const COVER = { drill: 'lubricants/mobil-rarus-shc-1020', smelter: 'grease/mobilith-shc' };
const cover = (m) => M.tiresFor(m.models.flatMap((x) => x.sizes)).flatMap((x) => x.products).find((p) => p.image) || M.product(COVER[m.id] || m.points.find((p) => p.product).product);

function hub() {
  return {
    path: 'machines/',
    html: page({
      title: s('mc.hubH1'), description: s('mc.hubLead'), path: 'machines/', section: 'machines',
      body: h`<header class="md md-hub dark"><div class="wrap">${C.crumbs([{ label: s('nav.machines'), href: 'machines/' }])}<h1>${s('mc.hubH1')}</h1><p class="lede">${s('mc.hubLead')}</p>${require('../lib/searchbox').box()}</div></header>
${M.groups.map((g) => h`<section class="sec sec-tight" aria-labelledby="g-${g.key}"><div class="wrap"><h2 class="h-m" id="g-${g.key}">${L(g.name)}</h2><ul class="mgrid">${M.machines.filter((m) => m.group === g.key).map((m) => { const pic = M.picOf(m, m.models[0]); return h`<li><a href="${ctx.url(pathOf(m))}"><span class="mgrid-img${pic ? '' : ' is-prod'}">${pic ? C.img(`vehicles/${pic.photo}`, '', { sizes: '300px', w: 960, h: 600 }) : C.productVisual(cover(m))}</span><b class="tc">${L(m.name)}</b><small>${m.models.slice(0, 3).map((x) => x.name).join(' · ') || L(m.lead)}</small></a></li>`; })}</ul></div></section>`)}`,
    }),
  };
}
module.exports = () => [hub(), ...M.machines.map(detail)];
module.exports.pathOf = pathOf;
