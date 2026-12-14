// The 30 vehicles most common in the Sulawesi market (data/vehicles.json), with real colour photos
// (cut-outs in src/assets/img/vehicles/). match(name) finds the photo for a unit name; cards() draws them.
const { h, raw } = require('./html');
const { L, s } = require('./i18n');
const C = require('./components');
const DB = require('../../data/vehicles.json');
const FLEET = DB.fleet.map((v) => ({ ...v, re: new RegExp(v.match, 'i') }));

const match = (name) => FLEET.find((v) => v.re.test(name)) || FLEET.find((v) => v.id === DB.fallback);
const clsLabel = (v) => L(DB.classes[v.cls]);
const fs = require('fs');
const path = require('path');
const HAS = (v) => fs.existsSync(path.join(__dirname, '../assets/img/vehicles', v.id + '.webp'));
const photo = (v, opts = {}) => (!HAS(v) ? h`<span class="fl-none">${v.name}</span>` : C.img(`vehicles/${v.id}`, '', { sizes: opts.sizes || '(max-width: 760px) 50vw, 240px', cls: 'fl-img' }));

// Futuristic fleet cards: unit name, class, the battery or part it takes, and a reference photo.
const cards = (rows) => h`<ul class="fl-grid">${rows.map((r, i) => {
  const v = r.vehicle ? FLEET.find((x) => x.id === r.vehicle) : match(r.name);
  return h`<li class="fl-card">
  <span class="fl-n">${String(i + 1).padStart(2, '0')}</span>
  <span class="fl-stage">${photo(v)}<span class="fl-floor" aria-hidden="true"></span></span>
  <span class="fl-cls">${clsLabel(v)}</span>
  <strong class="fl-name">${r.name}</strong>
  ${r.value ? h`<span class="fl-val"><i aria-hidden="true"></i>${r.value}</span>` : ''}
  <span class="fl-ph">${s('common.photoRef')}: ${v.name}</span>
</li>`;
})}</ul>`;

// Small round thumbnail for table rows.
const thumb = (name) => { const v = match(name); return h`<span class="fl-thumb" title="${v.name}">${photo(v, { sizes: '56px' })}</span>`; };

// Dark scrolling band with all 30 vehicles (doubled for a seamless loop; the copy is hidden from screen readers).
const strip = () => {
  const list = FLEET.filter(HAS);
  if (list.length < 12) return '';
  const item = (v, hidden) => h`<li class="fs-item"${hidden ? raw(' aria-hidden="true"') : ''}><span class="fs-stage">${photo(v, { sizes: '220px' })}</span><span class="fs-cls">${clsLabel(v)}</span><strong>${v.name}</strong></li>`;
  return h`<section class="sec fs-sec" aria-labelledby="fs-h"><div class="wrap">
  <div class="fs-head"><p class="idx">${s('fleet.k')}</p><h2 class="h-l" id="fs-h">${s('fleet.h')}</h2><p class="lede">${s('fleet.lead')}</p></div>
</div>
<div class="fs-track" tabindex="0" aria-label="${s('fleet.h')}"><ul class="fs-row">${list.map((v) => item(v, false))}${list.map((v) => item(v, true))}</ul></div>
<div class="wrap"><p class="small fs-note">${s('fleet.note')}</p></div>
</section>`;
};

module.exports = { match, cards, thumb, strip, FLEET, clsLabel };
