// Dunlop and Falken range: what CPH stocks for shops (toko), and the product knowledge behind it.
// Pages: overview, one page per pattern, reading a tyre, technology, fitment by car.
// Data: src/data/retail (stock list, pattern notes from the catalogues, dunlop.co.id sizes and fitments).
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const R = require('../data/retail');

const BASE = 'dunlop-falken/';
const u = (p = '') => ctx.url(BASE + p);
const DOCS = {
  cat: 'Dunlop catalogue',
  moto: 'Dunlop motorcycle line-up leaflet',
  falken: 'Falken catalogue',
  leaflet: 'Dunlop leaflet',
  site: 'dunlop.co.id product page',
};

const rims = (p) => {
  const r = [...new Set(p.sizes.map((s) => (s.size.match(/[-R](\d{2}(?:\.\d)?)\b/) || [])[1]).filter(Boolean))].map(Number).sort((a, b) => a - b);
  if (!r.length) return '';
  return r[0] === r[r.length - 1] ? `${r[0]}″` : `${r[0]}–${r[r.length - 1]}″`;
};
const sourceLine = (p) => {
  if (!p.source) return '';
  const doc = DOCS[p.source.doc] || p.source.doc;
  if (p.source.doc === 'leaflet') return p.source.page;
  return p.source.page ? `${doc}, p. ${p.source.page}` : doc;
};
const statusTag = (p) => (p.status === 'legacy'
  ? h`<span class="rt-tag rt-tag--legacy">Not in current catalogue</span>`
  : h`<span class="rt-tag">Current range</span>`);
const oemTag = (p) => (p.oem ? h`<span class="rt-tag rt-tag--oem" title="Listed on Dunlop’s OEM partner page">OEM pattern</span>` : '');
const crumbs = (items) => h`<nav class="rt-crumbs" aria-label="Breadcrumb"><a href="${u()}">Dunlop &amp; Falken</a>${items.map((i) => (i.href ? h` / <a href="${i.href}">${i.label}</a>` : h` / <span>${i.label}</span>`))}</nav>`;
const subnav = (current) => h`<nav class="rt-subnav" aria-label="Dunlop and Falken pages">
  ${[['', 'Range'], ['reading-a-tyre/', 'Reading a tyre'], ['technology/', 'Technology'], ['fitment/', 'Fitment by car']].map(([p, l]) => h`<a href="${u(p)}"${raw(current === p ? ' aria-current="page"' : '')}>${l}</a>`)}
</nav>`;
const shell = ({ title, description, path, body, scripts = [] }) => page({ title, description, path: BASE + path, section: 'retail', body, scripts, close: false });

// ---------------------------------------------------------------- overview
const LADDER = [
  { tier: 'Eco', patterns: ['enasave-ec300-plus', 'enasave-ec350-plus', 'enasave-ec330'], customer: 'Wants low fuel use and long life. City cars, LCGC, compact sedans.' },
  { tier: 'Standard', patterns: ['sp-touring-r1', 'falken-sincera-sn832i', 'sp-sport-300', 'sp-31'], customer: 'Wants a dependable tyre at a good price. Small and mid-size cars, small MPVs.' },
  { tier: 'Comfort', patterns: ['sp-sport-lm705', 'falken-ziex-ze310r'], customer: 'Complains of noise or a hard ride. Family sedans and MPVs.' },
  { tier: 'Smart premium', patterns: ['blue-response-tg'], customer: 'Wants comfort and longer life, or drives an EV or hybrid.' },
  { tier: 'Sport', patterns: ['direzza-dz102'], customer: 'Wants sharper steering and a sporty look on a sedan or hatchback.' },
  { tier: 'Premium sport', patterns: ['sp-sport-maxx-050-plus', 'sp-sport-maxx-060', 'sp-sport-maxx-050'], customer: 'Drives fast, owns a premium or performance car or a large crossover.' },
];

function overview() {
  const P = R.patterns;
  const pl = (slug) => P.find((p) => p.slug === slug);
  const seg = (s) => {
    const list = P.filter((p) => p.segment === s.key).sort((a, b) => (a.status === b.status ? 0 : a.status === 'legacy' ? 1 : -1) || b.sizes.length - a.sizes.length);
    return h`<section class="section rt" id="${s.key}" aria-labelledby="h-${s.key}">
  <div class="wrap">
    <div class="rt-segh"><h2 id="h-${s.key}">${s.name}</h2><p>${list.length} patterns, ${list.reduce((n, p) => n + p.sizes.length, 0)} stock items</p></div>
    <table class="rt-table rt-table--range">
      <thead><tr><th scope="col">Pattern</th><th scope="col">Type</th><th scope="col">Rims</th><th scope="col" class="num">Items</th><th scope="col">Status</th></tr></thead>
      <tbody>${list.map((p) => h`<tr${raw(p.status === 'legacy' ? ' class="is-legacy"' : '')}>
        <th scope="row"><a href="${u(p.slug + '/')}">${p.brand === 'Falken' ? 'Falken ' : ''}${p.name}</a></th>
        <td>${p.group}</td><td class="mono">${rims(p)}</td><td class="num">${p.sizes.length}</td><td>${statusTag(p)} ${oemTag(p)}</td></tr>`)}</tbody>
    </table>
  </div>
</section>`;
  };
  const body = h`
<section class="section rt rt-hero" aria-labelledby="rt-h">
  <div class="wrap">
    ${subnav('')}
    <h1 id="rt-h">Dunlop &amp; Falken range</h1>
    <p class="t-lead rt-lede">${R.stock.length} stock items in ${P.length} patterns, for car, SUV, commercial, truck and motorcycle. Each pattern page explains what the tyre is for, the compound and tread design behind it, the sizes CPH carries and the car models Dunlop lists for those sizes.</p>
    <ul class="rt-jump">${R.SEGMENTS.map((s) => h`<li><a href="#${s.key}">${s.name} <span>${P.filter((p) => p.segment === s.key).length}</span></a></li>`)}</ul>
  </div>
</section>
<section class="section rt" aria-labelledby="h-ladder">
  <div class="wrap">
    <div class="rt-segh"><h2 id="h-ladder">How the passenger range is laid out</h2><p>Start from what the customer wants, then find the size. Most popular sizes come in several of these patterns.</p></div>
    <table class="rt-table rt-table--ladder">
      <thead><tr><th scope="col">Tier</th><th scope="col">Patterns</th><th scope="col">The customer who</th></tr></thead>
      <tbody>${LADDER.map((l) => h`<tr><th scope="row">${l.tier}</th><td>${l.patterns.map(pl).filter(Boolean).map((p, i) => h`${i ? ', ' : ''}<a href="${u(p.slug + '/')}">${p.brand === 'Falken' ? 'Falken ' : ''}${p.name}</a>`)}</td><td>${l.customer}</td></tr>`)}</tbody>
    </table>
    <p class="t-small muted rt-note">Tiers follow the category names Dunlop and Falken use on their catalogues and website (Eco, Standard, Comfort, Smart Premium, Sport, Premium).</p>
  </div>
</section>
${R.SEGMENTS.map(seg)}
<section class="section rt" aria-labelledby="h-src">
  <div class="wrap rt-sources">
    <h2 id="h-src">Where this comes from</h2>
    <ul>
      <li>Stock items: the CPH stock list, December 2026. A listing here is not a stock promise.</li>
      <li>Pattern descriptions, technologies and test figures: the Dunlop catalogue (the same pages as “Dunlop NEW Katalog 2026” on Flipsnack), the Dunlop motorcycle leaflet (January 2024), the Falken catalogue (October 2024) and single-pattern leaflets, all published by PT Sumi Rubber Indonesia. Indonesian text translated and condensed.</li>
      <li>Load and speed ratings, inflated dimensions and car models per size: dunlop.co.id, read December 2026.</li>
      <li>Patterns marked “Not in current catalogue” are still in the stock list but no longer in Dunlop’s material. Their pages give the size facts and the current replacement, with no claims.</li>
    </ul>
  </div>
</section>`;
  return shell({ title: 'Dunlop & Falken range for shops | CPH', description: 'Dunlop and Falken tyres stocked by CPH: patterns, compounds, tread designs, sizes and the car models each size fits.', path: '', body });
}

// ---------------------------------------------------------------- pattern page
function patternPage(p) {
  const off = p.off;
  const techs = (p.tech || []).map(R.techById).filter(Boolean);
  const replaced = p.replacedBy ? R.patternBySlug(p.replacedBy) : null;
  const moto = p.segment === 'moto' || p.segment === 'truck'; // no car fitment or dimension data for these
  const allVehicles = [];
  p.sizes.forEach((s) => s.vehicles.forEach((v) => {
    let e = allVehicles.find((x) => x.brand === v.brand && x.model === v.model);
    if (!e) { e = { ...v, sizes: [] }; allVehicles.push(e); }
    if (!e.sizes.includes(s.key)) e.sizes.push(s.key);
  }));
  allVehicles.sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
  const vBrands = [...new Set(allVehicles.map((v) => v.brand))];

  const prose = [
    ['Tread pattern', p.pattern], ['Compound', p.compound], ['Construction', p.construction], ['Sidewall', p.sidewall],
  ].filter(([, v]) => v);

  // Catalogue sizes are written "F 110/70 R17 M/C 54H"; stock sizes "110/70R17". Compare the size part only.
  const norm = (x) => x.toUpperCase().replace(/^(F\/R|F|R)\s+/, '').replace(/\s*M\/C|\s+MC\b/g, '').replace(/\s*-\s*/, '-').replace(/\s+(Z?R)\s*(?=\d)/, '$1').replace(/ZR(?=\d)/, 'R').trim();
  const catFor = (size) => (p.catSizes || []).filter((c) => (norm(c) + ' ').startsWith(norm(size) + ' ')).map((c) => c.replace(/^(F\/R|F|R)\s+/, ''));
  const sizeRows = p.sizes.map((s) => {
    const sp = s.spec[0];
    const cat = sp ? [] : [...new Set(catFor(s.size))];
    const extra = [s.position, s.variant, s.ply, s.tube && { TT: 'Tube type', TL: 'Tubeless', WT: 'With tube' }[s.tube], s.set ? 'Set: tyre, tube, flap' : ''].filter(Boolean).join(' · ');
    return h`<tr>
      <th scope="row" class="mono">${s.size}</th>
      <td class="mono">${sp ? s.spec.map((x) => x.size).join(' / ') : cat.length ? cat.join(' / ') : '—'}</td>
      ${moto ? '' : h`<td class="num mono">${sp && sp.rimWidth ? sp.rimWidth + '″' : ''}</td><td class="num mono">${sp && sp.section ? `${sp.section} / ${sp.diameter}` : ''}</td>`}
      <td>${extra}</td>
      ${moto ? '' : h`<td class="num">${s.vehicles.length || ''}</td>`}
    </tr>`;
  });

  const body = h`
<section class="section rt rt-hero" aria-labelledby="p-h">
  <div class="wrap">
    ${subnav(null)}
    ${crumbs([{ label: p.segmentInfo.name, href: u('#' + p.segment) }, { label: p.name }])}
    <h1 id="p-h"><span class="rt-brand">${p.brand}</span> ${p.name}</h1>
    <p class="rt-meta">${p.group} ${statusTag(p)} ${oemTag(p)}</p>
    ${p.concept ? h`<p class="t-lead rt-lede">${p.concept[0]}</p>` : ''}
    ${replaced ? h`<p class="rt-replace">Current replacement: <a href="${u(replaced.slug + '/')}">${replaced.brand} ${replaced.name}</a>${replaced.sizes ? h` (${replaced.sizes.filter((s) => p.sizes.some((x) => x.key === s.key)).length} of these sizes also in stock)` : ''}</p>` : ''}
  </div>
</section>
<section class="section rt" aria-label="Product knowledge">
  <div class="wrap rt-2col">
    <div>
      ${p.concept && p.concept.length > 1 ? h`<h2 class="rt-h3">What it is</h2><ul class="rt-list">${p.concept.slice(1).map((c) => h`<li>${c}</li>`)}</ul>` : ''}
      ${prose.map(([k, v]) => h`<h2 class="rt-h3">${k}</h2><p>${v}</p>`)}
      ${p.oe && p.oe.length ? h`<h2 class="rt-h3">Original equipment (from the leaflet)</h2><p>Dunlop states this pattern is fitted as original tyre on: ${p.oe.join(', ')}.</p>` : ''}
      ${p.oem ? h`<h2 class="rt-h3">OEM pattern</h2><p>Dunlop lists ${p.name} on its OEM partner page: it is supplied to vehicle makers as original equipment. A customer replacing factory tyres like-for-like usually asks for this pattern by name.</p>` : ''}
      ${off && off.description && !p.pattern ? h`<h2 class="rt-h3">dunlop.co.id</h2><p>${off.description}</p>` : ''}
      ${off && off.features.length && !p.pattern ? h`<ul class="rt-list">${off.features.map((f) => h`<li><strong>${f.heading}.</strong> ${f.text}</li>`)}</ul>` : ''}
      ${p.status === 'legacy' && !p.concept ? h`<p>Not in the current Dunlop material. Sell by size.</p>` : ''}
    </div>
    <div>
      ${techs.length ? h`<h2 class="rt-h3">Technology</h2><dl class="rt-defs">${techs.map((t) => h`<div><dt><a href="${u('technology/#' + t.id)}">${t.name}</a></dt><dd>${t.notice}</dd></div>`)}</dl>` : ''}
      ${p.claims && p.claims.length ? h`<h2 class="rt-h3">Maker’s test figures</h2><table class="rt-table rt-table--claims"><tbody>${p.claims.map((c) => h`<tr><th scope="row">${c.label}</th><td class="num mono">${c.value}</td><td class="muted">${c.basis}</td></tr>`)}</tbody></table><p class="t-small muted">Dunlop and Falken figures under their own test conditions. Results on the road vary.</p>` : ''}
      ${p.sellingPoints && p.sellingPoints.length ? h`<h2 class="rt-h3">Who to offer it to</h2><ul class="rt-list">${p.sellingPoints.map((c) => h`<li>${c}</li>`)}</ul>` : ''}
      ${off && off.fitOn.length ? h`<h2 class="rt-h3">Vehicle types (dunlop.co.id)</h2><p>${off.fitOn.join(', ')}</p>` : ''}
    </div>
  </div>
</section>
<section class="section rt" aria-labelledby="p-sizes">
  <div class="wrap">
    <div class="rt-segh"><h2 id="p-sizes">Sizes in stock</h2><p>${p.sizes.length} stock items.${moto ? ' Full size and rating from the catalogue or dunlop.co.id where listed.' : ' Rating, rim width and inflated dimensions from dunlop.co.id; a dash means Dunlop’s current table does not list that size.'}</p></div>
    <div class="rt-scroll"><table class="rt-table rt-table--sizes">
      <thead><tr><th scope="col">Stock size</th><th scope="col">Full size and rating</th>${moto ? '' : h`<th scope="col" class="num">Rim width</th><th scope="col" class="num">Width / diameter mm</th>`}<th scope="col">Notes</th>${moto ? '' : h`<th scope="col" class="num">Car models</th>`}</tr></thead>
      <tbody>${sizeRows}</tbody>
    </table></div>
    ${p.catSizes ? h`<h3 class="rt-h3">Catalogue size list</h3><ul class="mono rt-catsizes">${p.catSizes.map((c) => h`<li>${c}</li>`)}</ul>${p.segment === 'moto' ? h`<p class="t-small muted">F front, R rear, WT with tube, TL tubeless, REINF reinforced. Load index then speed symbol after the size (for example 46P: 170 kg at up to 150 km/h). <a href="${u('reading-a-tyre/')}">Reading a tyre</a></p>` : h`<p class="t-small muted">Two load indexes (for example 147/143): single and dual fitment. <a href="${u('reading-a-tyre/')}">Reading a tyre</a></p>`}` : ''}
  </div>
</section>
${allVehicles.length ? h`<section class="section rt" aria-labelledby="p-fit">
  <div class="wrap">
    <div class="rt-segh"><h2 id="p-fit">Car models for these sizes</h2><p>${allVehicles.length} models from ${vBrands.length} makes that Dunlop lists for the sizes above. A listed size is the car’s factory size; check the placard on the driver’s door pillar.</p></div>
    <div class="rt-fitgrid">${vBrands.map((b) => h`<div><h3>${b}</h3><ul>${allVehicles.filter((v) => v.brand === b).map((v) => h`<li>${v.model} <span class="muted">${v.year}</span> <span class="mono rt-fitsize">${v.sizes.join(', ')}</span></li>`)}</ul></div>`)}</div>
  </div>
</section>` : ''}
<section class="section rt" aria-label="Sources">
  <div class="wrap rt-foot">
    <p class="t-small muted">${sourceLine(p) ? `Source: ${sourceLine(p)}. ` : ''}${off ? raw(h`Sizes and fitments: <a href="${off.url}" rel="noopener">${off.name} on dunlop.co.id</a>.`) : 'No current Dunlop or Falken product page.'}</p>
    <div class="btn-row"><a class="btn btn--secondary" href="${u('#' + p.segment)}">All ${p.segmentInfo.name.toLowerCase()} patterns</a><a class="btn btn--primary" href="${ctx.url('request-a-quote/')}">Request a quote</a></div>
  </div>
</section>`;
  return shell({ title: `${p.brand} ${p.name}: sizes, technology, fitment | CPH`, description: `${p.brand} ${p.name} (${p.group}): ${p.sizes.length} sizes in stock at CPH, what the tyre is for and the car models for each size.`, path: p.slug + '/', body });
}

// ---------------------------------------------------------------- reading a tyre
const LI = { 33: 115, 34: 118, 35: 121, 36: 125, 37: 128, 38: 132, 39: 136, 40: 140, 41: 145, 42: 150, 43: 155, 44: 160, 45: 165, 46: 170, 47: 175, 48: 180, 49: 185, 50: 190, 51: 195, 52: 200, 53: 206, 54: 212, 55: 218, 56: 224, 57: 230, 58: 236, 59: 243, 60: 250, 61: 257, 62: 265, 63: 272, 64: 280, 65: 290, 66: 300, 67: 307, 68: 315, 69: 325, 70: 335, 71: 345, 72: 355, 73: 365, 74: 375, 75: 387, 76: 400, 77: 412, 78: 425, 79: 437, 80: 450, 81: 462, 82: 475, 83: 487, 84: 500, 85: 515, 86: 530, 87: 545, 88: 560, 89: 580, 90: 600, 91: 615, 92: 630, 93: 650, 94: 670, 95: 690, 96: 710, 97: 730, 98: 750, 99: 775, 100: 800, 101: 825, 102: 850, 103: 875, 104: 900, 105: 925, 106: 950, 107: 975, 108: 1000, 109: 1030, 110: 1060, 111: 1090, 112: 1120, 113: 1150, 114: 1180, 115: 1215, 116: 1250, 117: 1285, 118: 1320, 119: 1360, 120: 1400, 121: 1450, 122: 1500, 123: 1550 };
const SPEED = [['L', 120], ['M', 130], ['N', 140], ['P', 150], ['Q', 160], ['R', 170], ['S', 180], ['T', 190], ['H', 210], ['V', 240], ['W', 270], ['Y', 300]];

function readingPage() {
  const liCols = [[33, 59], [60, 86], [87, 113], [114, 123]];
  const body = h`
<section class="section rt rt-hero" aria-labelledby="r-h">
  <div class="wrap">
    ${subnav('reading-a-tyre/')}
    <h1 id="r-h">Reading a tyre</h1>
    <p class="t-lead rt-lede">Everything needed to sell the right replacement is printed on the sidewall. Read the old tyre first, then match size, load index and speed symbol.</p>
  </div>
</section>
<section class="section rt" aria-labelledby="r-size">
  <div class="wrap rt-2col">
    <div>
      <h2 id="r-size" class="rt-h2">The size: 215/55 R17 94V</h2>
      <dl class="rt-defs rt-defs--wide">
        <div><dt class="mono">215</dt><dd>Section width in millimetres, sidewall to sidewall, inflated.</dd></div>
        <div><dt class="mono">55</dt><dd>Aspect ratio: sidewall height as a percentage of width. 55% of 215 mm is 118 mm. Lower number, shorter sidewall: sharper steering, firmer ride.</dd></div>
        <div><dt class="mono">R</dt><dd>Radial construction. ZR on sport tyres marks a rating above 240 km/h. A dash (−) instead of R means bias construction, common on motorcycle and truck tyres.</dd></div>
        <div><dt class="mono">17</dt><dd>Rim diameter in inches.</dd></div>
        <div><dt class="mono">94</dt><dd>Load index: the most weight one tyre carries at full pressure. 94 = 670 kg. See the table below.</dd></div>
        <div><dt class="mono">V</dt><dd>Speed symbol: the highest sustained speed at that load. V = 240 km/h.</dd></div>
      </dl>
      <p class="t-small muted">Example from the Falken catalogue “Fakta Ban” page.</p>
    </div>
    <div>
      <h2 class="rt-h2">Other size formats in the stock list</h2>
      <table class="rt-table"><tbody>
        <tr><th scope="row" class="mono">31X10.50R15</th><td>Flotation (off-road) size in inches: 31″ overall diameter, 10.50″ section width, 15″ rim. Grandtrek AT5, MT2.</td></tr>
        <tr><th scope="row" class="mono">LT265/75R16</th><td>LT: light-truck construction for load and off-road use.</td></tr>
        <tr><th scope="row" class="mono">195R15C 8PR</th><td>No aspect ratio printed means the older standard (about 80%). C: commercial. 8PR: strength class. SP LT5.</td></tr>
        <tr><th scope="row" class="mono">11R22.5 16PR</th><td>Truck tubeless radial: 11″ width, 22.5″ rim (tubeless truck rims end in .5).</td></tr>
        <tr><th scope="row" class="mono">10.00-20 16PR</th><td>Truck bias, tube type: 10″ width, 20″ rim. Sold alone or as a set with tube and flap.</td></tr>
        <tr><th scope="row" class="mono">2.75-17 41P</th><td>Motorcycle, older inch sizing: 2.75″ wide, 17″ rim, load index 41 (145 kg), speed P (150 km/h).</td></tr>
        <tr><th scope="row" class="mono">80/90-17 M/C 44P</th><td>Motorcycle, metric: 80 mm wide, 90% aspect, bias, 17″ rim. M/C marks a motorcycle tyre.</td></tr>
        <tr><th scope="row" class="mono">120/70 ZR17 (58W)</th><td>Motorcycle radial. Rating in brackets: the tyre is tested above W (270 km/h).</td></tr>
        <tr><th scope="row" class="mono">60/100-12</th><td>Mini-motocross sizes (10–14″ rims) for small off-road bikes.</td></tr>
      </tbody></table>
    </div>
  </div>
</section>
<section class="section rt" aria-labelledby="r-marks">
  <div class="wrap">
    <div class="rt-segh"><h2 id="r-marks">Other sidewall markings</h2><p>The same codes appear in the stock list.</p></div>
    <table class="rt-table"><tbody>
      <tr><th scope="row" class="mono">XL</th><td>Extra load: a reinforced passenger tyre with a higher load index than standard in that size. Replace XL with XL.</td></tr>
      <tr><th scope="row" class="mono">TL / TT / WT</th><td>Tubeless; tube type; with tube. Motorcycle tyres in the stock list carry one of these.</td></tr>
      <tr><th scope="row" class="mono">REINF</th><td>Reinforced motorcycle tyre for heavier scooters (ScootSmart 2 rear sizes, TT93GP rear).</td></tr>
      <tr><th scope="row" class="mono">FR / RR, F / R</th><td>Front or rear only. Motorcycle front and rear patterns differ: do not fit a front tyre on the rear.</td></tr>
      <tr><th scope="row" class="mono">WLT / OWL / BLT</th><td>White lettering, outline white lettering, black lettering (Grandtrek AT5 sizes).</td></tr>
      <tr><th scope="row" class="mono">Week + year (4 digits)</th><td>Production code. “2020” means week 20 of 2020. Sell older stock first.</td></tr>
      <tr><th scope="row" class="mono">Wear indicator</th><td>Raised bars in the grooves (TWI). When the tread is level with them the tyre must be replaced. Falken adds “Special Eyes” markers: the shape changes to show when to rotate and when to replace.</td></tr>
      <tr><th scope="row" class="mono">OUTSIDE</th><td>Asymmetric tyres (Sport Maxx 050+, 060) must be mounted with this side facing out.</td></tr>
    </tbody></table>
  </div>
</section>
<section class="section rt" aria-labelledby="r-li">
  <div class="wrap rt-2col rt-2col--wide">
    <div>
      <h2 id="r-li" class="rt-h2">Load index</h2>
      <p>Maximum load per tyre in kilograms. The replacement must have the same or a higher index. Truck tyres show two numbers (for example 147/143): single and dual fitment.</p>
      <div class="rt-li">${liCols.map(([a, b]) => h`<table class="rt-table rt-table--li"><thead><tr><th scope="col">LI</th><th scope="col" class="num">kg</th></tr></thead><tbody>${Object.entries(LI).filter(([k]) => +k >= a && +k <= b).map(([k, v]) => h`<tr><th scope="row" class="mono">${k}</th><td class="num mono">${v}</td></tr>`)}</tbody></table>`)}</div>
      <p class="t-small muted">Standard load index values (ETRTO/JATMA), for the range found in the stock list.</p>
    </div>
    <div>
      <h2 class="rt-h2">Speed symbol</h2>
      <p>The highest sustained speed the tyre is built for. The replacement must have the same or a higher symbol.</p>
      <table class="rt-table rt-table--li"><thead><tr><th scope="col">Symbol</th><th scope="col" class="num">km/h</th></tr></thead><tbody>${SPEED.map(([s, v]) => h`<tr><th scope="row" class="mono">${s}</th><td class="num mono">${v}</td></tr>`)}</tbody></table>
      <p class="t-small">Several sizes come in two ratings, for example Enasave EC300+ 185/65R15 in S and H, Grandtrek ST20 215/65R16 in H and S. Match what the car came with.</p>
    </div>
  </div>
</section>
<section class="section rt" aria-labelledby="r-calc">
  <div class="wrap rt-2col">
    <div>
      <h2 id="r-calc" class="rt-h2">Changing size</h2>
      <p>Overall diameter = rim × 25.4 + 2 × (width × aspect ÷ 100). If a customer wants a different size (wider, or a bigger rim), keep the new overall diameter close to the original so the speedometer, ABS and clearance stay correct. Most fitment guides allow about ±3%.</p>
      <p>The size tables on each pattern page give Dunlop’s measured inflated width and diameter, which is the number to compare.</p>
    </div>
    <form class="rt-calc" data-size-calc aria-label="Size comparison calculator" onsubmit="return false">
      <div class="field"><label for="c-a">Original size</label><input id="c-a" value="185/65R15" data-a autocomplete="off" inputmode="text"></div>
      <div class="field"><label for="c-b">New size</label><input id="c-b" value="195/55R16" data-b autocomplete="off" inputmode="text"></div>
      <output class="rt-calc__out" data-out aria-live="polite"></output>
    </form>
  </div>
</section>`;
  return shell({ title: 'Reading a tyre: size, load index, speed symbol | CPH', description: 'How to read a tyre size and sidewall markings, load index and speed symbol tables, and how to compare sizes.', path: 'reading-a-tyre/', body, scripts: ['retail.js'] });
}

// ---------------------------------------------------------------- technology
const TGROUPS = [['compound', 'Compound: the rubber'], ['construction', 'Construction: inside the tyre'], ['tread', 'Tread design'], ['sidewall', 'Sidewall'], ['moto', 'Motorcycle off-road'], ['buying', 'Buying']];
function technologyPage() {
  const usedBy = (id) => R.patterns.filter((p) => (p.tech || []).includes(id));
  const body = h`
<section class="section rt rt-hero" aria-labelledby="t-h">
  <div class="wrap">
    ${subnav('technology/')}
    <h1 id="t-h">Compounds, construction and tread design</h1>
    <p class="t-lead rt-lede">The terms used in the Dunlop and Falken catalogues, explained by what they do and what the driver notices. A tyre is a compromise between grip, wear, rolling resistance, comfort and noise: each technology moves one of these without giving up another.</p>
    <ul class="rt-jump">${TGROUPS.map(([g, n]) => h`<li><a href="#g-${g}">${n}</a></li>`)}</ul>
  </div>
</section>
${TGROUPS.map(([g, n]) => h`<section class="section rt" id="g-${g}" aria-labelledby="h-g-${g}">
  <div class="wrap">
    <div class="rt-segh"><h2 id="h-g-${g}">${n}</h2></div>
    <div class="rt-tech">${R.technology.filter((t) => t.group === g).map((t) => {
      const ps = usedBy(t.id);
      return h`<article class="rt-tech__item" id="${t.id}">
        <h3>${t.name}</h3>
        <dl class="rt-defs"><div><dt>What it is</dt><dd>${t.what}</dd></div><div><dt>What it does</dt><dd>${t.does}</dd></div><div><dt>What the driver notices</dt><dd>${t.notice}</dd></div></dl>
        <p class="t-small">In stock: ${ps.length ? ps.map((p, i) => h`${i ? ', ' : ''}<a href="${u(p.slug + '/')}">${p.name}</a>`) : t.used}</p>
      </article>`;
    })}</div>
  </div>
</section>`)}`;
  return shell({ title: 'Tyre technology explained: compounds, construction, tread | CPH', description: 'Dunlop and Falken technologies explained for shop staff: compounds, belts and bands, tread designs, sidewalls and motorcycle off-road features.', path: 'technology/', body });
}

// ---------------------------------------------------------------- fitment by car
function fitmentPage() {
  const V = R.vehicles;
  const makes = [...new Set(V.map((v) => v.brand))];
  const P = (slug) => R.patterns.find((p) => p.slug === slug);
  const multi = [...R.bySize.entries()].filter(([, s]) => s.size >= 4).sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));
  const body = h`
<section class="section rt rt-hero" aria-labelledby="f-h">
  <div class="wrap">
    ${subnav('fitment/')}
    <h1 id="f-h">Fitment by car</h1>
    <p class="t-lead rt-lede">${V.length} car models from ${makes.length} makes, with the sizes Dunlop lists for them and the Dunlop and Falken patterns CPH stocks in each size. Use it to learn which sizes the common cars use, and to answer “what fits my car?”.</p>
    <div class="rt-filter" data-fit-controls>
      <div class="field"><label for="f-q">Search car or size</label><input id="f-q" type="search" placeholder="Avanza, Xpander, 185/65R15" autocomplete="off" data-q></div>
      <div class="field"><label for="f-make">Make</label><select id="f-make" data-make><option value="">All makes</option>${makes.map((m) => h`<option>${m}</option>`)}</select></div>
    </div>
  </div>
</section>
<section class="section rt" aria-label="Car models">
  <div class="wrap">
    <p class="pf-count" role="status" data-count>${V.length} models</p>
    <div class="rt-scroll"><table class="rt-table rt-table--fit" data-list>
      <thead><tr><th scope="col">Make</th><th scope="col">Model</th><th scope="col">Years</th><th scope="col" colspan="2">Sizes and patterns in stock</th></tr></thead>
      <tbody>${V.map((v) => {
        const sizes = [...new Set(v.fits.map((f) => f.size))];
        return h`<tr data-make="${v.brand}" data-text="${`${v.brand} ${v.model} ${sizes.join(' ')}`.toLowerCase()}">
          <td>${v.brand}</td><th scope="row">${v.model}</th><td class="muted">${v.years.join(', ')}</td>
          <td colspan="2"><ul class="rt-fitlines">${sizes.map((sz) => h`<li><span class="mono">${sz}</span><span>${v.fits.filter((f) => f.size === sz).map((f, j) => h`${j ? ', ' : ''}<a href="${u(f.slug + '/')}">${f.brand === 'Falken' ? 'Falken ' : ''}${f.name}</a>`)}</span></li>`)}</ul></td></tr>`;
      })}</tbody>
    </table></div>
    <p class="pf-empty" data-empty hidden>No car model matches. Search by size instead, or check the size on the old tyre.</p>
    <p class="t-small muted rt-note">Car models per size as listed on dunlop.co.id, December 2026. Only sizes CPH stocks are shown. A model can use more than one size by variant: check the door-pillar placard or the old tyre. Motorcycle original fitments are on each motorcycle pattern page.</p>
  </div>
</section>
<section class="section rt" aria-labelledby="f-multi">
  <div class="wrap">
    <div class="rt-segh"><h2 id="f-multi">One size, several patterns</h2><p>The sizes CPH stocks in four or more car and SUV patterns. This is where a shop can offer a choice: eco, standard, comfort, premium or sport in the same size.</p></div>
    <div class="rt-scroll"><table class="rt-table">
      <thead><tr><th scope="col">Size</th><th scope="col" class="num">Patterns</th><th scope="col">In stock</th></tr></thead>
      <tbody>${multi.map(([sz, set]) => h`<tr><th scope="row" class="mono">${sz}</th><td class="num">${set.size}</td><td>${[...set].map(P).sort((a, b) => (a.status === 'legacy') - (b.status === 'legacy')).map((p, j) => h`${j ? ', ' : ''}<a href="${u(p.slug + '/')}"${raw(p.status === 'legacy' ? ' class="muted"' : '')}>${p.brand === 'Falken' ? 'Falken ' : ''}${p.name}</a>`)}</td></tr>`)}</tbody>
    </table></div>
  </div>
</section>`;
  return shell({ title: 'Tyre fitment by car: sizes and Dunlop & Falken patterns | CPH', description: 'Car models with their tyre sizes and the Dunlop and Falken patterns CPH stocks in each size.', path: 'fitment/', body, scripts: ['retail.js'] });
}

module.exports = function retailPages() {
  const pages = [
    { path: BASE, html: overview() },
    { path: BASE + 'reading-a-tyre/', html: readingPage() },
    { path: BASE + 'technology/', html: technologyPage() },
    { path: BASE + 'fitment/', html: fitmentPage() },
    ...R.patterns.map((p) => ({ path: `${BASE}${p.slug}/`, html: patternPage(p) })),
  ];
  return pages;
};
