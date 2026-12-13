// Vehicle types common in Indonesia: name, matcher and a drawn side view.
// Data in data/vehicle-types.json. Use classify(name) to pick a type and pic(type) to draw it.
const { h, raw } = require('./html');
const { L } = require('./i18n');
const DB = require('../../data/vehicle-types.json');
const TYPES = DB.types.map((x) => ({ ...x, re: new RegExp(x.match, 'i') }));

const classify = (name, fallback = DB.default) => (TYPES.find((x) => x.re.test(name)) || {}).id || fallback;
const type = (id) => TYPES.find((x) => x.id === id);
const label = (id) => L(type(id).name);

// Side views, 160 x 80, ink fill; wheels get a paper hub. Kept simple so they read at 48px.
const W = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${(r * 0.42).toFixed(1)}" class="vh-hub"/>`;
const ART = {
  car: `<path d="M8 60V50q0-6 6-8l18-4 16-12q4-3 9-3h44q6 0 10 4l13 12 22 4q6 1 6 7v10z"/><path class="vh-win" d="M52 38l10-9h22v9zm36 0v-9h14q3 0 5 2l7 7z"/>${W(40, 62, 11)}${W(122, 62, 11)}`,
  pickup: `<path d="M6 60V40h66l8-17q2-3 6-3h26q4 0 6 3l10 16h20q6 0 6 6v15z"/><path class="vh-win" d="M12 44h54v4H12zm72-6l6-12h14l7 12z"/>${W(36, 62, 11)}${W(124, 62, 11)}`,
  'light-truck': `<path d="M6 60V26q0-8 8-8h28q5 0 7 5l6 15v22z"/><rect x="58" y="10" width="96" height="44" rx="2"/><path class="vh-win" d="M12 24h26l5 12H12z"/><rect x="6" y="54" width="148" height="6"/>${W(30, 62, 11)}${W(128, 62, 11)}`,
  'heavy-truck': `<path d="M4 62V22q0-10 10-10h26q6 0 8 6l6 20v24z"/><rect x="56" y="6" width="100" height="48" rx="2"/><path class="vh-win" d="M10 20h28l5 14H10z"/><rect x="4" y="54" width="152" height="8"/>${W(26, 64, 10)}${W(110, 64, 10)}${W(134, 64, 10)}`,
  bus: `<rect x="4" y="12" width="152" height="46" rx="8"/><path class="vh-win" d="M12 20h20v16H12zm26 0h22v16H38zm28 0h22v16H66zm28 0h22v16H94zm28 0h26v16h-26z"/>${W(34, 60, 10)}${W(124, 60, 10)}`,
  'haul-truck': `<path d="M44 10l112 4-8 34H58z"/><path d="M8 52V30q0-4 4-4h18l4-8h10v34z"/><rect x="8" y="46" width="146" height="8"/><path class="vh-win" d="M14 30h14v8H14z"/>${W(36, 60, 17)}${W(126, 60, 17)}`,
  excavator: `<rect x="18" y="58" width="92" height="16" rx="8"/><rect x="28" y="40" width="70" height="18" rx="2"/><path d="M30 40V22q0-4 4-4h16v22z"/><path d="M88 44l34-30 6 6-30 28z"/><path d="M122 14l26 24-6 6-24-22z"/><path d="M140 38l14 4-6 16-14-6z"/><path class="vh-win" d="M34 22h12v12H34z"/><circle cx="30" cy="66" r="4" class="vh-hub"/><circle cx="98" cy="66" r="4" class="vh-hub"/>`,
  dozer: `<rect x="24" y="56" width="96" height="18" rx="9"/><path d="M34 56V36h56l10 10v10z"/><path d="M44 36V16q0-4 4-4h22v24z"/><path d="M124 22q14 16 0 52h8q14-26 0-52z"/><path d="M100 50l26-4v4l-26 6z"/><path class="vh-win" d="M50 18h16v12H50z"/><circle cx="36" cy="65" r="5" class="vh-hub"/><circle cx="108" cy="65" r="5" class="vh-hub"/>`,
  grader: `<path d="M8 48V22q0-4 4-4h20v30z"/><path d="M8 48h150v6H8z"/><path d="M32 40h40l70 4v8H32z"/><path d="M78 56l30 0-4 8H82z"/><path class="vh-win" d="M12 22h16v12H12z"/>${W(24, 62, 10)}${W(50, 62, 10)}${W(144, 62, 10)}`,
  loader: `<path d="M20 56V34h56v22z"/><path d="M28 34V14q0-4 4-4h22v24z"/><path d="M70 40l40-10 4 6-40 12z"/><path d="M108 24h30l8 30h-34z"/><path class="vh-win" d="M34 14h16v14H34z"/><rect x="14" y="50" width="80" height="8"/>${W(32, 60, 14)}${W(86, 60, 14)}`,
  motorcycle: `<path d="M40 44l24-6h30l14-16h10l-4 6 10 18-6 4-10-14-12 14H58z"/><path d="M56 38q8-8 22-6l4 6z"/>${W(36, 58, 16)}${W(124, 58, 16)}`,
  genset: `<rect x="14" y="18" width="132" height="44" rx="4"/><path class="vh-win" d="M24 28h4v24h-4zm10 0h4v24h-4zm10 0h4v24h-4zm10 0h4v24h-4zm10 0h4v24h-4z"/><rect x="96" y="28" width="38" height="16" rx="2" class="vh-win"/><rect x="8" y="62" width="144" height="8" rx="2"/><path d="M118 18v-10h8v10z"/>`,
};

const pic = (id, title = '') => raw(`<svg class="vh" viewBox="0 0 160 80" role="img" aria-label="${title || label(id)}"><g fill="currentColor">${ART[id] || ART[DB.default]}</g></svg>`);

// Card grid: units with a vehicle drawing, name and the battery/part they take.
const cards = (rows) => h`<ul class="vh-grid">${rows.map((r) => {
  const id = r.type || classify(r.name);
  return h`<li class="vh-card"><span class="vh-art">${pic(id)}</span><span class="vh-type">${label(id)}</span><strong class="vh-name">${r.name}${r.note ? h` <span class="muted">(${r.note})</span>` : ''}</strong>${r.value ? h`<span class="vh-val">${r.value}</span>` : ''}</li>`;
})}</ul>`;

module.exports = { classify, label, pic, cards, TYPES };
