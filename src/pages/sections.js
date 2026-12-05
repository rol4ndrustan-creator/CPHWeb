// Industries, Solutions & Services, About and Contact pages.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { networkMap, inspectionSheet } = require('./shared');
const PG = require('../../data/content/pages.json');
const industries = require('../../data/industries.json');
const services = require('../../data/services.json');
const branches = require('../../data/branches.json');
const references = require('../../data/references.json');
const company = require('../../data/company.json');
const categories = require('../../data/categories.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');
const u = (p) => ctx.url(p);
const TOOL = { 'tire-cost': PG.calc.tire, 'lubricant-cost': PG.calc.lube, 'battery-cost': PG.calc.battery };

// ---------------- Industries ----------------
function industriesHub() {
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.industries'), href: 'industries/' }], h1: L(PG.home.industriesH), lead: L(PG.home.industriesLead) })}
<section class="sec"><div class="wrap">
  <ul class="ind-mosaic">${industries.map((i, n) => h`<li class="${n === 0 ? 'big' : ''}"><a href="${u(`industries/${i.slug}/`)}">${C.img(i.photo, '')}<div><h2>${L(i.name)}</h2><p>${L(i.equipment).slice(0, 4).join(', ')}</p></div></a></li>`)}</ul>
</div></section>`;
  return { path: 'industries/', html: page({ title: t('nav.industries'), description: L(PG.home.industriesLead), path: 'industries/', section: 'industries', body }) };
}

function industry(i) {
  const path = `industries/${i.slug}/`;
  const items = products.filter((p) => p.industries.includes(i.slug));
  const byCat = categories.map((c) => ({ c, items: items.filter((p) => p.category === c.slug) })).filter((x) => x.items.length);
  const svc = services.filter((s) => i.services.includes(s.slug));
  const refs = references.sectors.filter((s) => i.refs.includes(s.key));
  const br = i.branches.map((s) => branches.find((b) => b.slug === s));
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.industries'), href: 'industries/' }, { label: L(i.name), href: path }], h1: L(i.h1), lead: L(i.intro), photo: i.photo, actions: h`${C.waBtn(t('wa.recommend'), wa.msg.industry(L(i.name), path))}${C.btn(t('btn.advisor'), u(`tools/advisor/?tab=equipment&cat=${i.advisor}`), 'light', 'search')}` })}
<section class="sec"><div class="wrap two">
  <div><h2>${L({ en: 'Equipment we supply for', id: 'Alat yang kami pasok', zh: '供货设备' })}</h2><ul class="eq-list">${L(i.equipment).map((e) => h`<li>${e}</li>`)}</ul></div>
  <div class="panel"><h2>${L({ en: 'What to send with your enquiry', id: 'Data yang perlu dikirim', zh: '询价时请提供' })}</h2><ul class="ticks">${L(i.needs).map((e) => h`<li>${e}</li>`)}</ul>${C.waBtn(t('wa.quote'), wa.msg.industry(L(i.name), path))}</div>
</div></section>
${byCat.map((x, n) => h`<section class="sec${n % 2 ? '' : ' alt'}"><div class="wrap">
  ${C.sectionHead(L(x.c.name), null, { href: u(`products/?category=${x.c.slug}&industry=${i.slug}`), label: `${t('btn.viewAll')} (${x.items.length})` })}
  <div class="pgrid pgrid-4">${x.items.slice(0, 4).map((p) => C.productCard(p))}</div>
</div></section>`)}
<section class="sec dark"><div class="wrap two">
  <div>${C.sectionHead(t('nav.solutions'), L(PG.solutions.scope))}<ul class="sol-list">${svc.map((s) => h`<li><a href="${u(`solutions/${s.slug}/`)}"><strong>${L(s.name)}</strong><span>${L(s.summary)}</span></a></li>`)}</ul></div>
  <div>${C.sectionHead(t('nav.tools'))}<ul class="sol-list">${i.tools.map((k) => h`<li><a href="${u(`tools/${k}/`)}"><strong>${L(TOOL[k].title)}</strong><span>${L(TOOL[k].lead)}</span></a></li>`)}<li><a href="${u(`tools/advisor/?tab=industry&industry=${i.slug}`)}"><strong>${t('adv.title')}</strong><span>${t('adv.intro')}</span></a></li></ul></div>
</div></section>
<section class="sec"><div class="wrap two">
  <div>${C.sectionHead(t('foot.network'))}<ul class="addr-list">${br.map((b) => h`<li><strong>${b.city}</strong><span>${b.address.join(', ')}</span></li>`)}</ul></div>
  ${refs.length ? h`<div>${C.sectionHead(L(PG.home.refsH), L(PG.home.refsLead))}<dl class="ref-ledger">${refs.map((s) => h`<div><dt>${L(s.name)}</dt><dd>${s.items.map((x) => h`<span lang="en">${x.name}</span>`)}</dd></div>`)}</dl></div>` : ''}
</div></section>`;
  return { path, html: page({ title: L(i.h1), description: L(i.intro), path, section: 'industries', body }) };
}

// ---------------- Solutions ----------------
function solutionsHub() {
  const S = PG.solutions;
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.solutions'), href: 'solutions/' }], h1: L(S.h1), lead: L(S.lead), photo: 'kendari-drum-hall', actions: C.waBtn(t('wa.technical'), wa.msg.general('solutions/')) })}
<section class="sec"><div class="wrap two">
  <div>${C.sectionHead(L(S.workflowH), L(S.scope))}<ol class="steps">${L(S.workflow).map((w) => h`<li>${w}</li>`)}</ol></div>
  ${inspectionSheet()}
</div></section>
<section class="sec alt"><div class="wrap">
  <ul class="svc-grid">${services.map((s) => h`<li class="${s.lead ? 'lead' : ''}"><a href="${u(`solutions/${s.slug}/`)}">${s.lead ? C.img(s.photo, '') : ''}<div><h2>${L(s.name)}</h2><p>${L(s.summary)}</p><span class="link">${t('btn.details')}${C.icon('arrow')}</span></div></a></li>`)}</ul>
</div></section>`;
  return { path: 'solutions/', html: page({ title: t('nav.solutions'), description: L(S.lead), path: 'solutions/', section: 'solutions', body }) };
}

function service(s) {
  const S = PG.solutions;
  const path = `solutions/${s.slug}/`;
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.solutions'), href: 'solutions/' }, { label: L(s.name), href: path }], h1: L(s.name), lead: L(s.summary), photo: s.photo, actions: C.waBtn(t('wa.technical'), wa.msg.service(L(s.name), path)) })}
<section class="sec"><div class="wrap svc-cols">
  <div><h2>${L(S.expectH)}</h2><ul class="ticks">${L(s.expect).map((x) => h`<li>${x}</li>`)}</ul></div>
  <div><h2>${L(S.inputsH)}</h2><ul class="ticks">${L(s.inputs).map((x) => h`<li>${x}</li>`)}</ul></div>
  <div><h2>${L(S.outputsH)}</h2><ul class="ticks">${L(s.outputs).map((x) => h`<li>${x}</li>`)}</ul></div>
</div></section>
${s.slug === 'tire-management' ? h`<section class="sec alt"><div class="wrap two">${inspectionSheet()}<div>${C.sectionHead(L(PG.calc.tire.title), L(PG.calc.tire.lead), { href: u('tools/tire-cost/'), label: t('btn.open') })}</div></div></section>` : ''}
<section class="sec"><div class="wrap two">
  <div><h2>${L(S.limitsH)}</h2><p class="lede">${L(s.limits)}</p><p class="muted">${L(S.scope)}</p></div>
  <div class="panel">${C.waBtn(t('wa.technical'), wa.msg.service(L(s.name), path))}<p class="small muted">${t('wa.note')}</p></div>
</div></section>`;
  return { path, html: page({ title: L(s.name), description: L(s.summary), path, section: 'solutions', body }) };
}

// ---------------- About ----------------
function about() {
  const A = PG.about;
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.about'), href: 'about/' }], h1: L(A.h1), lead: L(A.lead), photo: 'makassar-branch-frontage' })}
<section class="sec"><div class="wrap two">
  <dl class="vm"><div><dt>${L(A.visionH)}</dt><dd>${L(company.vision)}</dd></div><div><dt>${L(A.missionH)}</dt><dd>${L(company.mission)}</dd></div></dl>
  <div><h2>${L(A.valuesH)}</h2><ul class="values">${company.values.map((v) => h`<li><span>${v.letter}</span>${L(v.name)}</li>`)}</ul></div>
</div></section>
<section class="sec alt" id="network"><div class="wrap">
  ${C.sectionHead(L(A.networkH), L(PG.home.networkLead))}
  <div class="net-grid">${networkMap(branches)}<div class="photo-pair">${C.img('jakarta-racking-aisle', '')}${C.img('palu-warehouse-hall', '')}</div></div>
  <ul class="branch-cards">${branches.map((b) => h`<li>${C.img(b.photos[0].src.replace('.webp', ''), b.photos[0].alt)}<div><h3>${b.city}</h3><p class="muted">${L(b.role)}, ${L(b.province)}</p><p>${b.address.join(', ')}</p>${b.area.value ? h`<p class="area">${b.area.value.toLocaleString('en-US')} m²</p>` : ''}<p>${L(b.summary)}</p></div></li>`)}</ul>
</div></section>
<section class="sec" id="customers"><div class="wrap refs-grid">
  ${C.sectionHead(L(A.refsH), L(PG.home.refsLead))}
  <dl class="ref-ledger">${references.sectors.map((s) => h`<div><dt>${L(s.name)}</dt><dd>${s.items.map((x) => h`<span lang="en">${x.name}</span>`)}</dd></div>`)}</dl>
</div></section>`;
  return { path: 'about/', html: page({ title: L(A.title), description: L(A.lead), path: 'about/', section: 'about', body }) };
}

// ---------------- Contact ----------------
function contact() {
  const K = PG.contact;
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.contact'), href: 'contact/' }], h1: L(K.h1), lead: L(K.lead), cls: 'ph-compact' })}
<section class="sec"><div class="wrap contact-grid">
  <div class="contact-main">
    <div class="wa-card">
      <h2>${L(K.waH)}</h2>
      <p class="wa-num"><a href="${wa.msg.general('contact/')}" target="_blank" rel="noopener" data-wa>${wa.display}</a></p>
      ${C.waBtn(t('wa.contact'), wa.msg.general('contact/'))}
      <p class="small muted">${t('wa.note')}</p>
      <h3>${L(K.emailH)}</h3><p><a href="mailto:${company.email.value}">${company.email.value}</a></p>
    </div>
    <form class="msg-builder" data-msg-builder novalidate>
      <h2>${L(K.builderH)}</h2><p class="muted">${L(K.builderLead)}</p>
      <div class="f"><label for="m-co">${L(K.fCompany)}</label><input id="m-co" name="company" autocomplete="organization"></div>
      <div class="f"><label for="m-name">${L(K.fName)}</label><input id="m-name" name="name" autocomplete="name"></div>
      <div class="f"><label for="m-need">${L(K.fNeed)} <small>${t('common.required')}</small></label><textarea id="m-need" name="need" rows="4" placeholder="${L(K.fNeedPh)}" required aria-describedby="m-need-e"></textarea><p class="f-err" id="m-need-e" hidden>${L(K.fErr)}</p></div>
      <div class="f"><label for="m-site">${L(K.fSite)}</label><input id="m-site" name="site"></div>
      <button class="btn btn-wa" type="submit">${C.icon('chat')}<span>${L(K.fSend)}</span></button>
    </form>
  </div>
  <aside><h2>${L(K.branchesH)}</h2><ul class="addr-list">${branches.map((b) => h`<li><strong>${b.city}</strong><span class="muted">${L(b.role)}</span><span>${b.address.join(', ')}</span><a class="link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.address.join(', '))}" target="_blank" rel="noopener">Maps${C.icon('ext')}</a></li>`)}</ul></aside>
</div></section>`;
  return { path: 'contact/', html: page({ title: L(K.title), description: L(K.lead), path: 'contact/', section: 'contact', body, scripts: ['contact.js'], bundle: true }) };
}

module.exports = () => [industriesHub(), ...industries.map(industry), solutionsHub(), ...services.map(service), about(), contact()];
