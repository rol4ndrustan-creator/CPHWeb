// ExxonMobil proof-of-performance case studies (Mobil Indonesia mining catalogue).
const { h } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const CASES = require('../../data/content/cases.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const card = (c) => {
  const p = products.find((x) => x.slug === c.products[0]);
  return h`<article class="cs-card rv">
  <p class="cs-prod">${p ? h`<a href="${ctx.url(`products/${p.category}/${p.slug}/`)}">${c.product}${C.icon('arrow')}</a>` : c.product}</p>
  <h3>${L(c.headline)}</h3>
  <p class="cs-who"><strong>${c.customer}</strong><span>${C.icon('pin')}${L(c.where)}</span><span>${L(c.equipment)}</span></p>
  <dl class="cs-stats">${c.stats.map((x) => h`<div><dt>${L(x.l)}</dt><dd>${ctx.lang === 'id' ? x.v.replace(/(\d),(?=\d{3})/g, '$1.') : x.v}</dd></div>`)}</dl>
  <details class="cs-more"><summary>${s('cs.more')}</summary>
    <p><b>${s('cs.sit')}.</b> ${L(c.situation)}</p>
    <p><b>${s('cs.act')}.</b> ${L(c.action)}</p>
    ${c.note ? h`<p class="small muted">${L(c.note)}</p>` : ''}
  </details>
</article>`;
};

// list: case objects; head: whether to print the section heading
const caseStudies = ({ slug = null, cat = null, head = true } = {}) => {
  const inCat = (c) => c.products.some((x) => (products.find((p) => p.slug === x) || {}).category === cat);
  const list = slug ? CASES.filter((c) => c.products.includes(slug)) : cat ? CASES.filter(inCat) : CASES;
  if (!list.length) return '';
  return h`<div class="cs">
  ${head ? h`<div class="cs-head"><p class="idx">${s('cs.idx')}</p><h2 class="h-l">${s('cs.h')}</h2><p class="lede">${s('cs.lead')}</p></div>` : h`<h2 class="h-m">${s('cs.pd')}</h2>`}
  <div class="cs-grid n${Math.min(list.length, 4)}">${list.map(card)}</div>
  <p class="small muted cs-disc">${s('cs.disc')}</p>
</div>`;
};

module.exports = { caseStudies, CASES };
