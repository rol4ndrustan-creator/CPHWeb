// Mining lubrication map: the six lubrication points of a haul truck, as listed in the
// Mobil Indonesia mining catalogue, each with the Mobil products CPH supplies for it.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, t, s } = require('./i18n');
const wa = require('./wa');
const C = require('./components');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');

const POINTS = [
  { k: 'A', x: 5, y: 50, items: ['mobil-delvac-modern-coolant'] },
  { k: 'B', x: 15, y: 40, items: ['mobil-delvac-modern-15w-40-super-fleet', 'mobil-delvac-1-5w-40'] },
  { k: 'C', x: 93, y: 54, items: ['mobilgrease-xhp', 'mobilux-ep'] },
  { k: 'D', x: 56, y: 46, items: ['mobil-dte-10-excel', 'mobil-dte-20-ultra', 'mobil-nuto-h'] },
  { k: 'E', x: 72, y: 75, items: ['mobil-delvac-1-gear-oil-75w-90', 'mobilube-hd'] },
  { k: 'F', x: 38, y: 64, items: ['mobil-delvac-1-atf', 'mobiltrans-hd'] },
];

const truck = raw(`<svg class="lm-svg" viewBox="0 0 600 300" aria-hidden="true" focusable="false">
  <line x1="0" y1="271" x2="600" y2="271" class="lm-ground"/>
  <path class="lm-body" d="M232 58 L586 74 L586 168 L252 168 Z"/>
  <path class="lm-line" d="M262 92 L572 104 M272 126 L572 134"/>
  <path class="lm-body" d="M150 60 L232 58 L240 92 L150 92 Z"/>
  <rect class="lm-body" x="118" y="92" width="92" height="80" rx="6"/>
  <rect class="lm-glass" x="132" y="102" width="62" height="34" rx="4"/>
  <rect class="lm-body" x="14" y="118" width="110" height="58" rx="6"/>
  <path class="lm-line" d="M24 128 V166 M34 128 V166 M44 128 V166"/>
  <rect class="lm-frame" x="96" y="168" width="490" height="24" rx="4"/>
  <path class="lm-cyl" d="M300 188 L352 112"/>
  <circle class="lm-wheel" cx="104" cy="226" r="46"/><circle class="lm-hub" cx="104" cy="226" r="17"/>
  <circle class="lm-wheel" cx="432" cy="226" r="46"/><circle class="lm-hub" cx="432" cy="226" r="17"/>
  <circle class="lm-wheel" cx="530" cy="226" r="46"/><circle class="lm-hub" cx="530" cy="226" r="17"/>
</svg>`);

const lubeMap = (id) => {
  const u = (p) => ctx.url(`products/${p.category}/${p.slug}/`);
  const msg = wa.link([t('msg.hello'), s('lm.msg'), '', `${t('msg.page')}: ${ctx.abs('products/lubricants/')}`, '', t('msg.company'), t('msg.site')]);
  return h`<div class="lmap rv" data-lmap>
  <div class="lmap-copy">
    <p class="idx">${s('lm.idx')}</p>
    <h2 class="h-l">${s('lm.h')}</h2>
    <p class="lede">${s('lm.lead')}</p>
  </div>
  <div class="lmap-grid">
    <figure class="lmap-fig">
      ${truck}
      <div class="lm-pts" role="tablist" aria-label="${s('lm.h')}">${POINTS.map((p, n) => h`<button type="button" role="tab" class="lm-pt" id="${id}-t${p.k}" aria-controls="${id}-p${p.k}" aria-selected="${n ? 'false' : 'true'}" tabindex="${n ? '-1' : '0'}" style="left:${p.x}%;top:${p.y}%"><span aria-hidden="true">${p.k}</span><span class="sr-only">${p.k}: ${s('lm.' + p.k)}</span></button>`)}</div>
      <figcaption class="small muted">${s('lm.note')}</figcaption>
    </figure>
    <div class="lm-panels">${POINTS.map((p, n) => {
      const list = p.items.map((x) => products.find((y) => y.slug === x)).filter(Boolean);
      return h`<section class="lm-panel" id="${id}-p${p.k}" role="tabpanel" aria-labelledby="${id}-t${p.k}" tabindex="0"${n ? raw(' data-later') : ''}>
        <p class="lm-k"><b>${p.k}</b>${s('lm.' + p.k)}</p>
        <p>${s('lm.' + p.k + 'd')}</p>
        <ul class="lm-list">${list.map((x) => h`<li><a href="${u(x)}"><span class="oc-img">${C.productVisual(x)}</span><span><small>${C.groupName(x)}</small><strong>${x.model}</strong><em>${L(x.label)}</em></span>${C.icon('arrow')}</a></li>`)}</ul>
      </section>`;
    })}
      ${C.waBtn(s('lm.ask'), msg, 'red')}
    </div>
  </div>
</div>`;
};

module.exports = { lubeMap, POINTS };
