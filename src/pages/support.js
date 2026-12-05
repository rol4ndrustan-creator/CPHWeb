const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const services = require('../data/services');
const { breadcrumbLd } = require('./shared');

const svcNav = (current) => C.subnav('Technical support', [{ key: 'all', label: 'Overview', href: 'technical-support/' }, ...services.items.map((s) => ({ key: s.slug, label: s.name.replace(/ \(.*\)/, ''), href: `technical-support/${s.slug}/` }))], current);

function overview() {
  const body = h`
${C.pageHead({ crumbs: [{ label: 'Technical Support', href: 'technical-support/' }], h1: 'Tire monitoring, lubricant analysis and technical support', intro: 'CPH works with maintenance and procurement teams to review tire and lubricant condition, assess product requirements and define follow-up actions based on operating conditions. Program scope depends on equipment, location and customer needs.', photo: { src: 'kendari-pail-stock.jpg', alt: 'Red Mobil grease pails stacked on pallets in the CPH Kendari warehouse' } })}
${svcNav('all')}
<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>How a program starts</h2><p>Every program begins with your data. We do not promise savings or uptime figures; results are measured against a baseline agreed with you.</p>${C.review(services.scopeNote + ' All programs are proposed until the owner confirms which branches can deliver each one.', 'Proposal')}</div>
    <ol class="workflow workflow-wide" role="list">${services.workflow.map((w) => h`<li><strong>${w.step}</strong><span>${w.text}</span></li>`)}</ol>
  </div>
</section>
<section class="section section-stone" aria-labelledby="h-prog">
  <div class="wrap">
    ${C.sectionHead('Programs', { id: 'h-prog' })}
    <ul class="service-table" role="list">
      ${services.items.map((s) => h`<li><a href="${ctx.url(`technical-support/${s.slug}/`)}">
        <span class="st-name">${s.name}</span><span class="st-text">${s.summary}</span><span class="st-cta">${s.cta}${C.icon('arrow')}</span>
      </a></li>`)}
    </ul>
  </div>
</section>
${C.rfqBand({ title: 'Start with a conversation', text: 'Tell us the equipment, the site and what you want to understand better. Our team will propose a scope.', query: 'type=support' })}
`;
  return { path: 'technical-support/', html: page({ title: 'Technical support: tire monitoring and lubricant analysis', description: 'Tire monitoring and inspection, Mobil Lubricant Analysis coordination, lubricant consultation and training for fleets and industrial sites in Sulawesi.', path: 'technical-support/', section: 'technical-support', body }) };
}

const calculator = () => h`<section class="section section-stone" aria-labelledby="h-calc">
  <div class="wrap split">
    <div class="section-head">
      <h2 id="h-calc">Compare cost per kilometre or hour</h2>
      <p>A non-binding comparison using your own numbers. Compare tires on the same unit type, route and load. Nothing is sent to CPH.</p>
    </div>
    <form class="calc" data-calc novalidate>
      <fieldset class="calc-basis"><legend>Measure by</legend>
        <label class="radio"><input type="radio" name="basis" value="km" checked><span>Kilometres</span></label>
        <label class="radio"><input type="radio" name="basis" value="h"><span>Hours</span></label>
      </fieldset>
      <div class="calc-cols">
        ${['A', 'B'].map((k) => h`<fieldset class="calc-col"><legend>Tire ${k}</legend>
          <label>Description <input name="name${k}" type="text" placeholder="${k === 'A' ? 'e.g. current tire' : 'e.g. alternative tire'}"></label>
          <label>Purchase cost per tire (IDR) <input name="cost${k}" type="number" inputmode="numeric" min="0" step="1000" required></label>
          <label><span data-basis-label>Kilometres achieved</span> <input name="life${k}" type="number" inputmode="numeric" min="1" required></label>
          <p class="calc-out" aria-live="polite" data-out="${k}">—</p>
        </fieldset>`)}
      </div>
      <p class="small">Assumptions: purchase cost divided by distance or hours achieved. Fitting, retreading, downtime and casing value are not included. Use actual recorded figures for like-for-like conditions.</p>
    </form>
  </div>
</section>`;

function service(s) {
  const crumbsArr = [{ label: 'Technical Support', href: 'technical-support/' }, { label: s.name, href: `technical-support/${s.slug}/` }];
  const body = h`
${C.pageHead({ crumbs: crumbsArr, h1: s.h1, intro: s.summary, aside: h`<div class="actions">${C.btn(s.cta, ctx.url(`request-a-quote/?service=${s.slug}`))}</div>${C.statusMark({ status: services.status, note: services.scopeNote + ' Confirm branch coverage before advertising.' })}` })}
${svcNav(s.slug)}
<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>What it covers</h2></div>
    <dl class="covers">${s.covers.map((c) => h`<div><dt>${c.title}</dt><dd>${c.text}</dd></div>`)}</dl>
  </div>
  <div class="wrap split related">
    <div class="section-head"><h2>${s.slug === 'tire-management' ? 'What we record' : 'What we collect'}</h2></div>
    <div>
      <ul class="record-sheet mono" role="list">${s.records.map((r) => h`<li>${r}</li>`)}</ul>
      ${s.sampleReport ? C.reviewBlock(s.sampleReport.note) : ''}
    </div>
  </div>
  <div class="wrap split related">
    <div class="section-head"><h2>Limits</h2></div>
    <p class="limits">${s.limits}</p>
  </div>
</section>
${s.calculator ? calculator() : ''}
${C.rfqBand({ title: s.cta, text: 'Describe the equipment, the site and what you want to look at. Our team will reply with a proposed scope.', query: `service=${s.slug}` })}
`;
  return { path: `technical-support/${s.slug}/`, html: page({ title: s.h1, description: s.summary, path: `technical-support/${s.slug}/`, section: 'technical-support', body, scripts: s.calculator ? ['calc.js'] : [], jsonld: [breadcrumbLd(crumbsArr)] }) };
}

module.exports = () => [overview(), ...services.items.map(service)];
