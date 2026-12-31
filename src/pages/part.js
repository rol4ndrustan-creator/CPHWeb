// resources/inside-the-tire/: the 3D tire, on a page of its own.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, s } = require('../lib/i18n');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const u = (p) => ctx.url(p);

// The tire opens as the page scrolls. Frames are rendered offline by tools/parts/tire.py.
function part(crumbs) {
  const fs = require('fs'); const dir = require('path').join(__dirname, '../assets/img/parts/tire');
  const count = (d) => (fs.existsSync(`${dir}/${d}`) ? fs.readdirSync(`${dir}/${d}`).filter((f) => f.endsWith('.webp')).length : 0);
  return h`<section class="part dark" aria-labelledby="part-h" data-part data-src="${ctx.asset('img/parts/tire/')}" data-nd="${count('d')}" data-nm="${count('m')}"><div class="part-pin"><div class="wrap part-in">
  <div class="part-copy">${C.crumbs(crumbs)}<h1 id="part-h">${s('home.partH')}</h1><p class="lede">${s('home.partLead')}</p>
    <ol class="part-steps">${require('../../data/i18n/site.json').part.map((x, i) => h`<li data-step="${i}"${i ? '' : raw(' class="on"')}><b>${L(x.t)}</b><p>${L(x.p)}</p></li>`)}</ol>
    ${C.btn(s('home.partBtn'), u('machines/wheel-loader/'), 'line', 'arrow')}
  </div>
  <figure class="part-fig">${C.img('parts/tire/still', L({ en: 'Cutaway of a radial loader tire: tread, steel belts, casing, liner and bead', id: 'Potongan ban loader radial: tapak, sabuk baja, karkas, liner dan bead', zh: '子午线装载机轮胎剖面：胎面、钢丝带束层、胎体、气密层和胎圈' }), { w: 1000, h: 900, sizes: '(max-width: 760px) 100vw, 55vw' })}<canvas aria-hidden="true" width="1000" height="900"></canvas><figcaption>${s('home.partNote')}</figcaption></figure>
</div></div></section>`;
}

const path = 'resources/inside-the-tire/';
module.exports = () => [{ path, html: page({ title: s('home.partH'), description: s('home.partLead'), path, section: 'resources', body: part([{ label: s('nav.resources'), href: 'resources/' }, { label: s('home.partH'), href: path }]) }) }];
