const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const industries = require('../data/industries');
const products = require('../data/products');
const categories = require('../data/categories');
const services = require('../data/services');
const branches = require('../data/branches');
const references = require('../data/references');
const { breadcrumbLd } = require('./shared');

const indNav = (current) => C.subnav('Industries', [{ key: 'all', label: 'Overview', href: 'industries/' }, ...industries.map((i) => ({ key: i.slug, label: i.short, href: `industries/${i.slug}/` }))], current);

function overview() {
  const body = h`
${C.pageHead({ crumbs: [{ label: 'Industries', href: 'industries/' }], h1: 'Products for different working conditions', intro: 'The right tire or lubricant depends on the unit, the load and the ground it works on. Choose your industry to see what to include in a request and which catalog products apply.' })}
${indNav('all')}
<section class="section">
  <div class="wrap">
    <ol class="industry-table" role="list">
      ${industries.map((i) => {
        const n = products.filter(C.visible).filter((p) => p.industries.includes(i.slug)).length;
        return h`<li><a href="${ctx.url(`industries/${i.slug}/`)}">
          <span class="it-name">${i.name}</span>
          <span class="it-text">${i.problem}</span>
          <span class="it-meta mono">${n} catalog products</span>
          ${C.icon('arrow', 'it-arrow')}
        </a></li>`;
      })}
    </ol>
    ${C.reviewBlock(industries.held.map((x) => `${x.name}: ${x.reason}`).join(' '), 'Held')}
  </div>
</section>
${C.rfqBand()}
`;
  return { path: 'industries/', html: page({ title: 'Industries: mining, smelters, logistics, construction, power', description: 'Tire, lubricant and grease supply for mining, smelters, logistics, construction, manufacturing, power, plantation, ports and rental fleets in Sulawesi.', path: 'industries/', section: 'industries', body }) };
}

function industry(i) {
  const items = products.filter(C.visible).filter((p) => p.industries.includes(i.slug));
  const byCat = categories.map((c) => ({ c, items: items.filter((p) => p.category === c.slug) })).filter((x) => x.items.length);
  const svc = services.items.filter((s) => i.services.includes(s.slug));
  const br = i.branches.map((s) => branches.find((b) => b.slug === s));
  const refs = references.sectors.filter((s) => s.industry === i.slug || (i.slug === 'mining' && s.key === 'nickel'));
  const crumbsArr = [{ label: 'Industries', href: 'industries/' }, { label: i.name, href: `industries/${i.slug}/` }];

  const body = h`
<header class="page-head industry-head">
  <div class="wrap page-head-grid">
    <div class="page-head-text">
      ${C.crumbs(crumbsArr)}
      <h1>${i.h1}</h1>
      <p class="lede">${i.problem}</p>
      <div class="actions">${C.btn('Request a quote', ctx.url(`request-a-quote/?industry=${i.slug}`))}</div>
      ${i.chinese ? h`<p class="lang-note" lang="en">Chinese-speaking purchasing and technical teams can write to us in Simplified Chinese. ${C.review('A designated Mandarin-speaking salesperson is to be named; contact details pending.')}</p>` : ''}
    </div>
    ${i.photo ? C.figure(i.photo, { eager: true }) : C.photoSlot(i.photoNeeded, 'page-head-photo')}
  </div>
</header>
${indNav(i.slug)}

<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>Include in your request</h2><p>The more of this we have, the fewer questions before a quotation.</p></div>
    <ul class="checklist" role="list">${i.send.map((s) => h`<li>${C.icon('check')}<span>${s}</span></li>`)}</ul>
  </div>
</section>

${byCat.length ? h`<section class="section section-stone" aria-labelledby="h-prod">
  <div class="wrap">
    ${C.sectionHead('Catalog products used in this work', { id: 'h-prod', text: 'Matched from the applications stated in the CPH catalog. Final selection follows your equipment and the manufacturer’s documentation.' })}
    ${byCat.map((x) => h`<div class="group-block"><h3 class="group-title"><a href="${ctx.url(`products/${x.c.slug}/`)}">${x.c.name}</a> <span class="mono">${x.items.length}</span></h3>${C.productList(x.items)}</div>`)}
  </div>
</section>` : ''}

<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>Technical support</h2><p>${services.scopeNote}</p></div>
    <ul class="service-lines" role="list">${svc.map((s) => h`<li><a href="${ctx.url(`technical-support/${s.slug}/`)}"><strong>${s.name}</strong><span>${s.summary}</span>${C.icon('arrow')}</a></li>`)}</ul>
  </div>
  <div class="wrap split related">
    <div class="section-head"><h2>Nearest locations</h2></div>
    <ul class="branch-lines" role="list">${br.map((b) => h`<li><a href="${ctx.url(`distribution/${b.slug}/`)}"><strong>${b.city}</strong><span class="mono">${b.address.join(', ')}</span>${C.icon('arrow')}</a></li>`)}</ul>
  </div>
  ${refs.length && C.visible(references) ? h`<div class="wrap split related">
    <div class="section-head"><h2>References in this sector</h2></div>
    <div>${C.reviewBlock(references.note)}<p class="ref-names">${refs.flatMap((s) => s.items.map((r) => r.name)).join(' · ')}</p></div>
  </div>` : ''}
</section>
${C.rfqBand({ query: `industry=${i.slug}` })}
`;
  return { path: `industries/${i.slug}/`, html: page({ title: i.h1, description: `${i.problem.split('. ')[0]}. CPH supplies tires, lubricants and grease from Sulawesi branches. Request a quotation.`, path: `industries/${i.slug}/`, section: 'industries', body, jsonld: [breadcrumbLd(crumbsArr)] }) };
}

module.exports = () => [overview(), ...industries.map(industry)];
