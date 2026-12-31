// Photos of CPH's trophies and certificates (data/award-photos.json, images in src/assets/img/awards/).
// wall(): the Awards page; moving(): the moving row in the awards tile on the home page.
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

// Awards page: filter by brand, all photos on one wall with a large view beside it, then the full list per brand (data-aw in site.js).
const ITEMS = company.recognition.items;
const main = ITEMS.filter((r) => r.awards.length > 2).sort((a, b) => b.awards.length - a.awards.length);
const rest = ITEMS.filter((r) => r.awards.length <= 2);
const shortBy = (r) => r.by.replace(/ \(.*/, '');
const group = (by) => { const k = main.findIndex((r) => r.by.startsWith(by)); return k < 0 ? 'x' : String(k); };
const rows = (list) => h`<ul>${list.map((a) => h`<li><span>${a.y}</span>${a.t}</li>`)}</ul>`;
const card = (r, g) => { const all = [...r.awards].sort((a, b) => b.y - a.y); return h`<div class="aw-card" data-g="${g}" style="--aw:${r.color}"><h3>${r.logo ? h`<span class="aw-logo">${C.img(r.logo, '', { sizes: '120px' })}</span>` : ''}<span class="${r.logo ? 'sr-only' : 'aw-by'}">${r.by}</span><small>${r.awards.length}</small></h3>
  ${rows(all.slice(0, 2))}${all.length > 2 ? h`<details><summary>${s('about.awOlder', { n: all.length - 2 })}${C.icon('chev')}</summary>${rows(all.slice(2))}</details>` : ''}</div>`; };
const wall = () => {
  const p0 = PHOTOS[0]; const chip = (g, name, n) => h`<li><button type="button" data-f="${g}" aria-pressed="${String(g === 'all')}">${name}<small>${n}</small></button></li>`;
  return h`<div class="aw" id="awards" data-aw>
  <ul class="aw-f" aria-label="${s('about.awFl')}">${chip('all', s('about.awF'), AWARDS.length)}${main.map((r, k) => chip(String(k), shortBy(r), r.awards.length))}${chip('x', s('about.awX'), rest.reduce((n, r) => n + r.awards.length, 0))}</ul>
  <div class="aw-w" id="trophies">
    <ul class="aw-ph">${PHOTOS.map((p, i) => h`<li data-g="${group(p.by)}"><a href="${ctx.asset(`img/awards/${p.f}-lg.webp`)}" target="_blank" rel="noopener" data-by="${p.by} · ${p.y}" data-t="${p.t}"${i ? '' : raw(' aria-current="true"')}>${C.img(`awards/${p.f}`, cap(p), { sizes: '(max-width: 760px) 24vw, 130px', w: 480, h: 600 })}</a></li>`)}</ul>
    <div class="aw-big"><div class="aw-pic"><img src="${ctx.asset(`img/awards/${p0.f}-lg.webp`)}" alt="" width="960" height="1200" data-big><button class="st-pause" type="button" data-aw-pause hidden data-play="${s('ind.play')}" data-stop="${s('ind.pause')}" aria-label="${s('ind.pause')}"><span aria-hidden="true"></span></button></div>
      <div class="aw-cap"><small data-by>${p0.by} · ${p0.y}</small><b data-t>${p0.t}</b><p>${s('about.awPick')} <a class="link" href="${ctx.asset(`img/awards/${p0.f}-lg.webp`)}" target="_blank" rel="noopener" data-full>${s('about.awFull')}</a></p></div></div>
  </div>
  <div class="aw-cards">${main.map((r, k) => card(r, String(k)))}</div>
  <details class="aw-rest" data-g="x"><summary>${s('about.awOthers', { n: rest.length })}${C.icon('chev')}</summary><div class="aw-cards">${rest.map((r) => card(r, 'x'))}</div></details>
</div>`;
};

// Moving row of trophies for the awards tile on the home page.
const moving = () => {
  const list = PHOTOS.slice(0, 14);
  return h`<div class="tr-track"><ul class="tr-row">${list.map((p, i) => tile(p, i))}${list.map((p, i) => tile(p, i, true))}</ul></div>`;
};

module.exports = { wall, moving, COUNT: AWARDS.length };
