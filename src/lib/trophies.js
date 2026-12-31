// Photos of CPH's trophies and certificates (data/award-photos.json, images in src/assets/img/awards/).
// gallery(): grid on the About page; strip(): scrolling band with the award count on the home page.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { s } = require('./i18n');
const C = require('./components');
const PHOTOS = require('../../data/award-photos.json').photos;
const company = require('../../data/company.json');

const AWARDS = company.recognition.items.flatMap((r) => r.awards);
const YEARS = AWARDS.map((a) => a.y);
const cap = (p) => `${p.by} · ${p.y} · ${p.t}`;
const tile = (p, i, hidden = false) => h`<li class="tr-tile"${hidden ? raw(' aria-hidden="true"') : ''}><a href="${ctx.asset(`img/awards/${p.f}-lg.webp`)}" target="_blank" rel="noopener"${hidden ? raw(' tabindex="-1"') : ''}>
  <span class="tr-img">${C.img(`awards/${p.f}`, hidden ? '' : cap(p), { sizes: '(max-width: 600px) 45vw, 220px', w: 480, h: 600 })}</span>
  <span class="tr-cap"><small>${p.by} · ${p.y}</small><span>${p.t}</span></span>
</a></li>`;

const gallery = () => h`<div class="tr-gal" id="trophies">
  <div class="tr-head"><h3 class="h-m">${s('about.trophyH')}</h3><p class="muted">${s('about.trophyLead')}</p></div>
  <ul class="tr-grid">${PHOTOS.slice(0, 12).map((p, i) => tile(p, i))}</ul>
  <details class="tr-all"><summary>${s('about.trophyAll', { n: PHOTOS.length })}</summary><ul class="tr-grid">${PHOTOS.slice(12).map((p, i) => tile(p, i + 12))}</ul></details>
</div>`;

const strip = (extra = '') => {
  const list = PHOTOS.slice(0, 14);
  return h`<section class="sec tr-sec" aria-labelledby="tr-h"><div class="wrap tr-top">
  <div><p class="idx rv">03 · ${s('home.awK')}</p><h2 class="h-l rv" id="tr-h">${s('home.awH')}</h2></div>
  <div class="tr-stat rv"><b>${AWARDS.length}</b><span>${s('about.awStat1')}</span><p>${s('home.awLead', { a: Math.min(...YEARS), b: Math.max(...YEARS) })}</p>
  <a class="link" href="${ctx.url('about/')}#awards">${s('about.awAll')}${C.icon('arrow')}</a></div>
</div>
<div class="tr-track"><ul class="tr-row">${list.map((p, i) => tile(p, i))}${list.map((p, i) => tile(p, i, true))}</ul></div>
${extra}
</section>`;
};

module.exports = { gallery, strip };
