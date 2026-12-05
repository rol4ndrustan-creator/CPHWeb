const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { networkMap } = require('./shared');
const P = require('../../data/content/pages.json').home;
const products = require('../../data/products.json').filter((p) => p.publish === 'live');
const categories = require('../../data/categories.json');
const industries = require('../../data/industries.json');
const services = require('../../data/services.json');
const branches = require('../../data/branches.json');
const references = require('../../data/references.json');
const brands = require('../../data/brands.json');
const equipment = require('../../data/equipment/models.json');
const mfr = require('../../data/equipment/manufacturers.json');

const FEATURED = ['tires/ah51', 'tires/dm04', 'tires/ms401', 'tires/cl728', 'lubricants/mobil-delvac-modern-15w-40-super-defense', 'lubricants/mobil-dte-10-excel', 'grease/mobilgrease-xhp', 'batteries/gs-astra-maintenance-free'];
const u = (p) => ctx.url(p);

module.exports = function home() {
  const count = (slug) => products.filter((p) => p.category === slug).length;
  const catBrands = (slug) => [...new Set(products.filter((p) => p.category === slug).map((p) => C.brandName(p.brand)))].join(', ');
  const cat = (slug) => categories.find((c) => c.slug === slug);
  const feat = FEATURED.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const facts = [
    ['1972', { en: 'Founded in Makassar as Bengkel Mahaputra', id: 'Berdiri di Makassar sebagai Bengkel Mahaputra', zh: '以 Mahaputra 汽修厂之名在望加锡创立' }],
    ['5', { en: 'Warehouses: Makassar, Kendari, Palu, Morowali, Jakarta', id: 'Gudang: Makassar, Kendari, Palu, Morowali, Jakarta', zh: '个仓库：望加锡、肯达里、帕卢、莫罗瓦利、雅加达' }],
    ['20,000 m²', { en: 'Stated warehouse area in Makassar, and again in Kendari', id: 'Luas gudang Makassar, dan juga Kendari', zh: '望加锡仓库面积，肯达里亦同' }],
    ['8,000 m²', { en: 'Morowali warehouse, Bahomoleo, Bungku Tengah', id: 'Gudang Morowali, Bahomoleo, Bungku Tengah', zh: '莫罗瓦利仓库，位于 Bungku Tengah 的 Bahomoleo' }],
    [String(brands.filter((b) => b.inRoster).length), { en: 'Brands on the current supply roster', id: 'Merek dalam daftar pasokan saat ini', zh: '个品牌在当前供货名单中' }],
    [String(products.length), { en: 'Catalog models with product pages', id: 'Model katalog dengan halaman produk', zh: '个目录型号设有产品页' }],
  ];
  const ADV_CATS = [...new Set(equipment.map((e) => e.category))];

  const body = h`
<section class="hero">
  <div class="hero-media">${C.img('makassar-drum-aisle', L({ en: 'Red Mobil lubricant drums racked three high along an aisle in the CPH Makassar warehouse', id: 'Drum pelumas Mobil merah tersusun tiga tingkat di lorong gudang CPH Makassar', zh: 'CPH 望加锡仓库通道两侧三层堆放的红色美孚润滑油桶' }), { eager: true })}</div>
  <div class="wrap hero-in">
    <div class="hero-panel">
      <h1>${L(P.h1)}</h1>
      <p class="lede">${L(P.lead)}</p>
      <div class="actions">
        ${C.waBtn(t('wa.contact'), wa.msg.general(''))}
        ${C.btn(t('btn.viewAll'), u('products/'), 'light')}
      </div>
      <form class="hero-search" action="${u('products/')}" method="get" role="search">
        <label for="hq">${L(P.searchLabel)}</label>
        <div class="field-inline"><input id="hq" name="q" type="search" placeholder="${t('catalog.search')}" autocomplete="off"><button class="btn btn-primary" type="submit">${C.icon('search')}<span class="sr-only">${L(P.searchLabel)}</span></button></div>
      </form>
    </div>
    <p class="hero-cap">${L({ en: 'Makassar warehouse, Jl. Prof. Ir. Sutami', id: 'Gudang Makassar, Jl. Prof. Ir. Sutami', zh: '望加锡仓库，Jl. Prof. Ir. Sutami' })}</p>
  </div>
</section>

<section class="sec portfolio">
  <div class="wrap">
    ${C.sectionHead(L(P.portfolioH), L(P.portfolioLead))}
    <div class="pf-lead">
      ${['tires', 'lubricants'].map((s) => h`<a class="pf-tile" href="${u(`products/?category=${s}`)}">
        ${C.img(cat(s).photo, '')}
        <div class="pf-tile-txt"><h3>${L(cat(s).name)}</h3><p>${L(s === 'tires' ? P.tiresBlurb : P.lubesBlurb)}</p><p class="pf-meta">${catBrands(s)} <span>${t('common.models', { n: count(s) })}</span></p></div>
      </a>`)}
    </div>
    <div class="pf-sub">
      ${['grease', 'batteries'].map((s) => h`<a class="pf-row" href="${u(`products/?category=${s}`)}">
        <h3>${L(cat(s).name)}</h3><p>${L(s === 'grease' ? P.greaseBlurb : P.battBlurb)}</p><span class="pf-meta">${t('common.models', { n: count(s) })}</span>${C.icon('arrow')}
      </a>`)}
    </div>
    <div class="shelf" aria-label="${L({ en: 'Selected models', id: 'Model pilihan', zh: '精选型号' })}">
      <div class="shelf-track">${feat.map((p) => C.productCard(p, { compare: false }))}</div>
    </div>
    <div class="brand-row"><h3>${L(P.brandsH)}</h3><ul>${brands.filter((b) => b.inRoster && b.status === 'confirmed').map((b) => h`<li>${b.name}</li>`)}</ul></div>
  </div>
</section>

<section class="sec cred">
  <div class="wrap cred-grid">
    <div class="cred-txt">
      ${C.sectionHead(L(P.credH), L(P.credLead), { href: u('about/'), label: t('nav.about') })}
      <dl class="ledger">${facts.map(([n, d]) => h`<div><dt>${n}</dt><dd>${L(d)}</dd></div>`)}</dl>
    </div>
    <div class="cred-photos">
      ${C.img('kendari-drum-hall', L({ en: 'Lubricant drums on pallets in the Kendari warehouse', id: 'Drum pelumas di gudang Kendari', zh: '肯达里仓库托盘上的润滑油桶' }), { cls: 'cp-a' })}
      ${C.img('kendari-tire-yard', L({ en: 'Truck tires stacked outside the Kendari branch', id: 'Ban truk tersusun di halaman cabang Kendari', zh: '肯达里分公司外堆放的卡车轮胎' }), { cls: 'cp-b' })}
      ${C.img('morowali-office-exterior', L({ en: 'CPH office in Morowali', id: 'Kantor CPH di Morowali', zh: 'CPH 莫罗瓦利办事处' }), { cls: 'cp-c' })}
    </div>
  </div>
</section>

<section class="sec inds">
  <div class="wrap">
    ${C.sectionHead(L(P.industriesH), L(P.industriesLead), { href: u('industries/'), label: t('nav.industries') })}
    <div class="inds-grid">
      <a class="ind-feature" href="${u('industries/mining/')}">
        ${C.img(industries[0].photo, '')}
        <div><h3>${L(industries[0].name)}</h3><p>${L(industries[0].intro)}</p><span class="link">${L(industries[0].h1)}${C.icon('arrow')}</span></div>
      </a>
      <ul class="ind-list">${industries.slice(1).map((i) => h`<li><a href="${u(`industries/${i.slug}/`)}">${C.img(i.photo, '')}<span><strong>${L(i.name)}</strong><small>${L(i.equipment).slice(0, 3).join(', ')}</small></span>${C.icon('arrow')}</a></li>`)}</ul>
    </div>
  </div>
</section>

<section class="sec dark sol">
  <div class="wrap sol-grid">
    <div>
      ${C.sectionHead(L(P.solutionsH), L(P.solutionsLead), { href: u('solutions/'), label: t('nav.solutions') })}
      <ul class="sol-list">${services.filter((s) => s.lead).map((s) => h`<li><a href="${u(`solutions/${s.slug}/`)}"><strong>${L(s.name)}</strong><span>${L(s.summary)}</span></a></li>`)}</ul>
    </div>
    ${require('./shared').inspectionSheet()}
  </div>
</section>

<section class="sec tools-band">
  <div class="wrap tools-grid">
    <div>
      ${C.sectionHead(L(P.toolsH), L(P.toolsLead))}
      <form class="adv-quick" action="${u('tools/advisor/')}" method="get">
        <input type="hidden" name="tab" value="equipment">
        <div class="f"><label for="aq-cat">${t('adv.category')}</label><select id="aq-cat" name="cat"><option value="">${t('adv.select')}</option>${ADV_CATS.map((c) => h`<option value="${c}">${L(require('./shared').EQ_CATS[c])}</option>`)}</select></div>
        <div class="f"><label for="aq-mfr">${t('adv.manufacturer')}</label><select id="aq-mfr" name="mfr"><option value="">${t('adv.select')}</option>${mfr.filter((m) => equipment.some((e) => e.manufacturer === m.id)).map((m) => h`<option value="${m.id}">${m.name}</option>`)}</select></div>
        <button class="btn btn-primary" type="submit">${C.icon('search')}<span>${t('btn.advisor')}</span></button>
      </form>
    </div>
    <ul class="tool-links">
      <li><a href="${u('tools/compare/')}"><strong>${t('cmp.title')}</strong><span>${L(require('../../data/content/pages.json').tools.compareBlurb)}</span>${C.icon('arrow')}</a></li>
      <li><a href="${u('tools/tire-cost/')}"><strong>${L(require('../../data/content/pages.json').calc.tire.title)}</strong><span>${L(require('../../data/content/pages.json').calc.tire.lead)}</span>${C.icon('arrow')}</a></li>
      <li><a href="${u('tools/lubricant-cost/')}"><strong>${L(require('../../data/content/pages.json').calc.lube.title)}</strong><span>${L(require('../../data/content/pages.json').calc.lube.lead)}</span>${C.icon('arrow')}</a></li>
    </ul>
  </div>
</section>

<section class="sec refs">
  <div class="wrap refs-grid">
    ${C.sectionHead(L(P.refsH), L(P.refsLead))}
    <dl class="ref-ledger">${references.sectors.map((s) => h`<div><dt>${L(s.name)}</dt><dd>${s.items.map((i) => h`<span lang="en">${i.name}</span>`)}</dd></div>`)}</dl>
  </div>
</section>

<section class="sec net" id="network">
  <div class="wrap">
    ${C.sectionHead(L(P.networkH), L(P.networkLead), { href: u('about/#network'), label: t('foot.network') })}
    <div class="net-grid">
      ${networkMap(branches)}
      <ul class="net-list">${branches.map((b) => h`<li>${C.img(b.photos[0].src.replace('.webp', ''), '')}<div><strong>${b.city}</strong><span>${L(b.role)}</span><small>${b.area.value ? b.area.value.toLocaleString('en-US') + ' m²' : ''}</small></div></li>`)}</ul>
    </div>
  </div>
</section>
`;
  return [{ path: '', html: page({ title: L(P.title), description: L(P.desc), path: '', section: 'home', body }) }];
};
