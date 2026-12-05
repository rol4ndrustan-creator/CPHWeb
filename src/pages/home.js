const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page, ARROW } = require('../lib/layout');
const C = require('../lib/components');
const categories = require('../data/categories');
const products = require('../data/products');
const industries = require('../data/industries');
const services = require('../data/services');
const branches = require('../data/branches');
const references = require('../data/references');
const site = require('../data/site');

// Photographs for the five warehouse chapters (none repeats the hero's).
const CHAPTER = {
  makassar: { src: 'makassar-branch-frontage.jpg', pos: '50% 60%' },
  kendari: { src: 'kendari-tire-racks.jpg', pos: '50% 50%' },
  palu: { src: 'palu-warehouse-hall.jpg', pos: '50% 50%' },
  morowali: { src: 'morowali-warehouse-interior.jpg', pos: '50% 40%' },
  jakarta: { src: 'jakarta-racking-aisle.jpg', pos: '50% 60%' },
};

// One line per industry for the index; the long copy stays in industries.js.
const IND_LINE = {
  mining: 'Dump truck and loader tires, diesel engine oil, pin grease.',
  smelters: 'Hydraulic and gear oil, grease and tires for plant and park fleets.',
  logistics: 'Truck tires and engine oil by route, load and service interval.',
  construction: 'Loader, excavator and crusher tires and lubricants.',
  manufacturing: 'Gear, hydraulic, compressor oils and bearing grease to OEM spec.',
  power: 'Turbine, gas engine and gear oils for generating plant.',
  plantation: 'Haul truck and tractor tires for estate roads.',
  ports: 'Tires and lubricants for loading equipment in salt air.',
  rental: 'Repeat orders of tires, oil and batteries by fleet and location.',
};

module.exports = function home() {
  const live = products.filter(C.visible);
  const count = (slug) => live.filter((p) => p.category === slug).length;
  const catBrands = (slug) => [...new Set(live.filter((p) => p.category === slug).map((p) => C.brandName(p.brand)))];

  const body = h`
<section class="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
  ${C.img('makassar-drum-aisle.jpg', 'Red Mobil lubricant drums racked three high on both sides of an aisle in the CPH Makassar warehouse', { cls: 'hero__bg', eager: true, style: '--ly-pos: 62% 50%; --ly-pos-phone: 70% 50%' })}
  <div class="wrap"><div class="hero-text">
    <div class="hero__text">
      <h1 id="hero-h">Tires and lubricants for Sulawesi industry</h1>
      <p class="hero__lead">Hankook, Westlake and Maxam tires and Mobil oils for haul trucks, smelters and fleets. Five warehouses from Makassar to Jakarta, every order priced by quotation.</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="${ctx.url('request-a-quote/')}">Request a quote${ARROW}</a>
        <a class="btn btn--secondary" href="${ctx.url('products/')}">Find a product</a>
      </div>
    </div>
  </div></div>
</section>

<section class="section" id="products" aria-labelledby="products-h">
  <div class="wrap grid grid--top supply">
    <div class="span-6">
      <div class="section-head">
        <h2 id="products-h">What CPH supplies</h2>
        <p>Tires and lubricants are most of the business. Grease and batteries go to the same fleets. Your quotation confirms size, pack and delivery date.</p>
      </div>
      <ul class="lines" role="list">
        ${categories.map((c) => h`<li><a class="line" href="${ctx.url(`products/?category=${c.slug}`)}">
          <span class="line__name">${c.name}</span>
          <span class="line__brands">${catBrands(c.slug).join(', ')}</span>
          <span class="line__count">${count(c.slug)} models</span>
        </a></li>`)}
      </ul>
    </div>
    <div class="span-6 start-7 frame frame--photo supply__pic">
      ${C.img('makassar-tire-stacks.jpg', 'Truck tires stacked on pallets in the CPH Makassar warehouse', { cls: 'frame__img' })}
    </div>
  </div>
</section>

<section class="section ground-inverse" id="industries" aria-labelledby="ind-h">
  <div class="wrap">
    <div class="section-head">
      <h2 id="ind-h">Industries we supply</h2>
      <p>Open one to see the catalog models that fit that work.</p>
    </div>
    <ul class="ind-grid" role="list">
      ${industries.map((i) => h`<li><a href="${ctx.url(`products/?industry=${i.slug}`)}"><span class="ind__name">${i.name}</span><span class="ind__line">${IND_LINE[i.slug]}</span></a></li>`)}
    </ul>
  </div>
</section>

<section class="section" id="distribution" data-moment="photo-chapters" aria-labelledby="dist-h">
  <div class="wrap mo-ph">
    <div class="mo-ph__head"><h2 id="dist-h">Five warehouses, Makassar to Jakarta</h2><p>Ask which one fulfils your order. The delivery date comes with the quotation.</p></div>
    <ol class="mo-ph__list">
      ${branches.map((b) => h`<li class="mo-ph__ch" id="${b.slug}">
        <figure class="mo-ph__pic"><img src="${ctx.asset('img/' + CHAPTER[b.slug].src)}" alt="${b.photos.find((p) => p.src === CHAPTER[b.slug].src)?.alt || b.photos[0].alt}" style="object-position: ${CHAPTER[b.slug].pos}" loading="lazy" data-source="client" data-subject="CPH ${b.city} warehouse"></figure>
        <h3>${b.city}${b.slug === 'makassar' ? ', head office' : ''}</h3>
        <p>${b.address.slice(0, 2).join(', ')}. ${b.area.value ? `${b.area.value.toLocaleString('en-US')} m² of warehouse.` : 'Warehouse and office.'} ${b.area.value ? '' : C.review(b.area.note)}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section ground-surface" id="support" style="--hm: 2" aria-labelledby="sup-h">
  <div class="wrap grid grid--top">
    <div class="span-6">
      <div class="section-head">
        <h2 id="sup-h">Tire monitoring and lubricant analysis</h2>
        <p>We record tire and oil condition on your units, check it against the maker’s documentation and give you the follow-up in writing. We quote a saving only against a baseline agreed with you first.</p>
        <p>${C.review(services.scopeNote + ' Programs stay proposals until the owner confirms which branches deliver each one.', 'Proposal')}</p>
        <div class="btn-row"><a class="btn btn--secondary" href="${ctx.url('request-a-quote/?type=support')}">Ask for a site visit</a></div>
      </div>
      <div class="frame frame--photo support__pic">${C.img('kendari-pail-stock.jpg', 'Red Mobil grease pails stacked on pallets in the CPH Kendari warehouse', { cls: 'frame__img' })}</div>
    </div>
    <ul class="rows programs span-6 start-7" role="list">
      ${services.items.map((s) => h`<li><span class="rows__name">${s.name}<small>${s.summary}</small></span></li>`)}
    </ul>
  </div>
</section>

<section class="section statement" id="about" data-moment="word-highlight" aria-label="About CPH">
  <div class="wrap">
    <p class="mo-wh__text">CPH began in 1972 as Bengkel Mahaputra, a vehicle workshop in <strong>Makassar</strong>. More than fifty years later it supplies tires, lubricants, grease and batteries to mines, smelters, plants and fleets from five warehouses, and quotes every order separately.</p>
    <dl class="about-facts">
      <div><dt>Vision</dt><dd>${site.company.vision}</dd></div>
      <div><dt>Values</dt><dd>${site.company.values.map((v) => v.name).join(', ')}</dd></div>
    </dl>
  </div>
</section>

${C.visible(references) ? h`<section class="section" id="customers" aria-labelledby="cust-h">
  <div class="wrap grid grid--top">
    <div class="span-6">
      <div class="section-head">
        <h2 id="cust-h">Customers by sector</h2>
        <p>Named in the CPH company profile, 2026. Chinese-speaking purchasing teams can write to us in Simplified Chinese.</p>
        <p>${C.review(references.note + ' ' + site.company.mandarinContact.note)}</p>
      </div>
    </div>
    <ul class="rows span-6 start-7" role="list">
      ${references.sectors.map((s) => h`<li><span class="rows__name">${s.name}<small>${s.items.map((i) => i.name).join(', ')}</small></span></li>`)}
    </ul>
  </div>
</section>` : ''}
`;

  return [{
    path: '',
    html: page({
      title: 'PT Catur Putraharmonis: tires and lubricants for Sulawesi industry',
      description: 'Hankook, Westlake, Maxam tires and Mobil lubricants for mines, smelters and fleets, from warehouses in Makassar, Kendari, Palu, Morowali and Jakarta.',
      path: '', section: 'home', body, moments: ['photo-chapters', 'word-highlight'],
    }),
  }];
};
