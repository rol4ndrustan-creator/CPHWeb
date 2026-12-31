// Photos of CPH's trophies and certificates (data/award-photos.json, images in src/assets/img/awards/).
// gallery(): grid on the About page; moving(): the moving row in the awards tile on the home page.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { s } = require('./i18n');
const C = require('./components');
const PHOTOS = require('../../data/award-photos.json').photos;
const company = require('../../data/company.json');

const AWARDS = company.recognition.items.flatMap((r) => r.awards);
const cap = (p) => `${p.by} · ${p.y} · ${p.t}`;
const tile = (p, i, hidden = false) => h`<li class="tr-tile"${hidden ? raw(' aria-hidden="true"') : ''}><a href="${ctx.asset(`img/awards/${p.f}-lg.webp`)}" target="_blank" rel="noopener"${hidden ? raw(' tabindex="-1"') : ''}>
  <span class="tr-img">${C.img(`awards/${p.f}`, hidden ? '' : cap(p), { sizes: '(max-width: 600px) 45vw, 220px', w: 480, h: 600 })}</span>
  <span class="tr-cap"><small>${p.by} · ${p.y}</small><span>${p.t}</span></span>
</a></li>`;

const gallery = () => h`<div class="tr-gal" id="trophies">
  <div class="tr-head"><h3 class="h-m">${s('about.trophyH')}</h3><p class="muted">${s('about.trophyLead')}</p></div>
  <ul class="tr-grid">${PHOTOS.slice(0, 4).map((p, i) => tile(p, i))}</ul>
  <details class="more"><summary>${s('about.trophyMore', { n: PHOTOS.length - 4 })}${C.icon('chev')}</summary><ul class="tr-grid">${PHOTOS.slice(4).map((p, i) => tile(p, i + 4))}</ul></details>
</div>`;

// Moving row of trophies for the awards tile on the home page.
const moving = () => {
  const list = PHOTOS.slice(0, 14);
  return h`<div class="tr-track"><ul class="tr-row">${list.map((p, i) => tile(p, i))}${list.map((p, i) => tile(p, i, true))}</ul></div>`;
};

module.exports = { gallery, moving, COUNT: AWARDS.length };
