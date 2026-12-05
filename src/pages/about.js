const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const site = require('../data/site');
const references = require('../data/references');
const awards = require('../data/awards');
const { breadcrumbLd } = require('./shared');

const aboutNav = (current) => C.subnav('About CPH', [
  { key: 'about', label: 'Company', href: 'about/' },
  C.visible(references) && { key: 'customers', label: 'Customer references', href: 'about/customers/' },
  C.visible(awards) && { key: 'awards', label: 'Recognition', href: 'about/awards/' },
].filter(Boolean), current);

function about() {
  const co = site.company;
  const tl = co.timeline.filter(C.visible);
  const body = h`
${C.pageHead({ crumbs: [{ label: 'About CPH', href: 'about/' }], h1: 'From a workshop in Makassar, since 1972', intro: 'CPH started as Bengkel Mahaputra, a vehicle workshop in Makassar. As commercial and industrial vehicle needs grew, CPH widened its services and product distribution. Our focus is helping companies get the products that fit how they operate.', photo: { src: 'makassar-branch-frontage.jpg', alt: 'CPH Makassar branch frontage with delivery trucks in the yard' } })}
${aboutNav('about')}
<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>Timeline</h2>${C.reviewBlock(co.timelineNote)}</div>
    <ol class="timeline" role="list">${tl.map((t) => h`<li class="${t.status !== 'confirmed' ? 'is-pending' : ''}"><span class="tl-year mono">${t.year}</span><span class="tl-text">${t.text} ${C.statusMark(t)}</span></li>`)}</ol>
  </div>
</section>
<section class="section section-stone">
  <div class="wrap split">
    <div class="section-head"><h2>Vision and mission</h2></div>
    <dl class="covers">
      <div><dt>Vision</dt><dd>${co.vision}</dd></div>
      <div><dt>Mission</dt><dd>${co.mission}</dd></div>
    </dl>
  </div>
  <div class="wrap split related">
    <div class="section-head"><h2>Values</h2></div>
    <ul class="values" role="list">${co.values.map((v) => h`<li><span class="v-letter">${v.letter}</span><span>${v.name}</span></li>`)}</ul>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div class="section-head"><h2>More about CPH</h2></div>
    <ul class="service-lines" role="list">
      <li><a href="${ctx.url('distribution/')}"><strong>Distribution network</strong><span>Five locations with addresses and warehouse photographs.</span>${C.icon('arrow')}</a></li>
      <li><a href="${ctx.url('products/brands/')}"><strong>Brands</strong><span>The current brand roster and catalog entries.</span>${C.icon('arrow')}</a></li>
      ${C.visible(references) ? h`<li><a href="${ctx.url('about/customers/')}"><strong>Customer references</strong><span>Selected references by sector.</span>${C.icon('arrow')}</a></li>` : ''}
      ${C.visible(awards) ? h`<li><a href="${ctx.url('about/awards/')}"><strong>Recognition</strong><span>Awards from principals, by issuer.</span>${C.icon('arrow')}</a></li>` : ''}
    </ul>
  </div>
</section>
${C.rfqBand()}
`;
  return { path: 'about/', html: page({ title: 'About CPH: from a Makassar workshop since 1972', description: 'PT Catur Putraharmonis started in 1972 as Bengkel Mahaputra in Makassar and now supplies tires, lubricants, grease and batteries across Sulawesi and Jakarta.', path: 'about/', section: 'about', body }) };
}

function customers() {
  const crumbsArr = [{ label: 'About CPH', href: 'about/' }, { label: 'Customer references', href: 'about/customers/' }];
  const body = h`
${C.pageHead({ crumbs: crumbsArr, h1: 'Selected customer references', intro: 'A selection of companies named in CPH’s 2026 company profile, grouped by sector. We describe specific work only where it is documented and the customer has approved it.' })}
${aboutNav('customers')}
<section class="section">
  <div class="wrap">
    ${C.reviewBlock(references.note + ' Logos are not shown until permission is confirmed.')}
    <div class="ref-grid">
      ${references.sectors.map((s) => h`<section class="ref-sector" aria-labelledby="ref-${s.key}">
        <h2 id="ref-${s.key}">${s.name}</h2>
        <ul role="list">${s.items.map((r) => h`<li><span class="ref-name">${r.name}</span>${r.full !== r.name ? h`<span class="ref-full">${r.full}</span>` : ''}${r.zh ? h`<span class="ref-zh" lang="zh-Hans">${r.zh}</span>` : ''}${C.review(r.note)}</li>`)}</ul>
        <a class="link-arrow" href="${ctx.url(`industries/${s.industry}/`)}">${s.name.split(' ')[0]} industry page${C.icon('arrow')}</a>
      </section>`)}
    </div>
  </div>
</section>
<section class="section section-stone">
  <div class="wrap split">
    <div class="section-head"><h2>Case studies</h2></div>
    <div>
      <p class="limits">Case studies will be published once the site, assets, products supplied, support scope, baseline, measured result, measurement period and method are documented and the customer has approved the text.</p>
      ${C.reviewBlock(`Case study fields: ${references.caseStudyModel.join(', ')}.`, 'Data model')}
    </div>
  </div>
</section>
${C.rfqBand()}
`;
  return { path: 'about/customers/', html: page({ title: 'Customer references by sector', description: 'Selected CPH customer references in nickel processing, mining, cement, power, logistics and rental.', path: 'about/customers/', section: 'about', body, jsonld: [breadcrumbLd(crumbsArr)] }) };
}

function awardsPage() {
  const crumbsArr = [{ label: 'About CPH', href: 'about/' }, { label: 'Recognition', href: 'about/awards/' }];
  const body = h`
${C.pageHead({ crumbs: crumbsArr, h1: 'Recognition from principals', intro: 'Awards CPH has received from the brands it distributes, listed by issuer and year.' })}
${aboutNav('awards')}
<section class="section">
  <div class="wrap">
    ${C.reviewBlock(awards.note)}
    ${C.visible(awards.muri) ? h`<p class="muri">${awards.muri.text} ${C.statusMark(awards.muri)}</p>` : ''}
    <div class="award-grid">
      ${awards.clusters.map((c) => h`<section aria-labelledby="aw-${c.issuer.replace(/\W+/g, '')}">
        <h2 id="aw-${c.issuer.replace(/\W+/g, '')}">${c.issuer}</h2>
        <table class="award-table"><tbody>${c.items.map(([t, y]) => h`<tr><td>${t}</td><td class="mono">${y}</td></tr>`)}</tbody></table>
      </section>`)}
    </div>
  </div>
</section>
${C.rfqBand()}
`;
  return { path: 'about/awards/', html: page({ title: 'Recognition', description: 'Distributor awards received by PT Catur Putraharmonis from Hankook, ExxonMobil, Astra Otoparts and others.', path: 'about/awards/', section: 'about', body, jsonld: [breadcrumbLd(crumbsArr)] }) };
}

module.exports = () => {
  const out = [about()];
  if (C.visible(references)) out.push(customers());
  if (C.visible(awards)) out.push(awardsPage());
  return out;
};
