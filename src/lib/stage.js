// The stage on each industry tab: real machines with our products on them, or a 3D model that turns.
// Scenes per industry: 'photo:<machine slug>:<model key>' or 'three:<model>'. 3D frames: tools/plant/plant.py and tools/parts.
const fs = require('fs'); const path = require('path');
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const M = require('./machines');
const V = require('./machineview');
const T = (id, en, zh) => ({ id, en, zh });

const SCENES = {
  mining: ['photo:wheel-loader', 'three:tire', 'photo:mining-tipper', 'photo:excavator'],
  construction: ['photo:vibratory-roller', 'photo:motor-grader', 'photo:excavator:caterpillar-320', 'three:tire'],
  rental: ['photo:mobile-crane', 'photo:car-suv:toyota-hilux', 'photo:excavator:hitachi-zaxis-200'],
  smelters: ['photo:nickel-smelter', 'three:gearbox', 'photo:wheel-loader'],
  manufacturing: ['three:gearbox', 'photo:cargo-truck'],
  power: ['three:turbine', 'three:gearbox'],
  logistics: ['photo:cargo-truck', 'photo:light-truck:fuso-canter-fe-74-fe-shdx', 'photo:intercity-bus'],
  ports: ['photo:mobile-crane', 'photo:wheel-loader', 'three:tire'],
  plantation: ['photo:mining-tipper:ud-quester-cwe-280', 'photo:light-truck', 'photo:motor-grader'],
};
// at: position of the point on the first, middle and last frame, in % of the picture.
const THREE = {
  turbine: { w: 900, h: 576, ic: 'bolt', name: T('Turbin 3D', '3D turbine', '3D 汽轮机'), alt: T('Turbin uap dengan casing atas dibuka dan generator', 'Steam turbine with the upper casing lifted off, and its generator', '打开上缸的汽轮机及发电机'), more: ['products/lubricants/power-plant/', 'pw.tableH'],
    list: [['bearing', T('Bearing turbin uap dan air', 'Steam and hydro turbine bearings', '汽轮机和水轮机轴承'), 'lubricants/mobil-dte-named'], ['oil', T('Sistem sirkulasi oli', 'Circulating oil system', '循环油系统'), 'lubricants/mobil-dte-700'], [null, T('Turbin gas', 'Gas turbine', '燃气轮机'), 'lubricants/mobil-shc-800'], [null, T('Mesin gas (PLTMG)', 'Gas engine', '燃气发动机'), 'lubricants/mobil-pegasus-1107'], [null, T('Genset diesel (PLTD)', 'Diesel genset', '柴油发电机组'), 'lubricants/mobil-delvac-modern-15w-40-super-defense'], [null, T('Kompresor udara', 'Air compressor', '空压机'), 'lubricants/mobil-rarus-shc-1020']] },
  gearbox: { w: 900, h: 576, ic: 'cog', name: T('Gearbox 3D', '3D gearbox', '3D 齿轮箱'), alt: T('Motor listrik dan gearbox dengan tutup atas dibuka', 'Electric motor and gearbox with the top cover removed', '电动机与打开上盖的齿轮箱'),
    list: [['gear', T('Roda gigi tertutup', 'Enclosed gears', '闭式齿轮'), 'lubricants/mobilgear-600-xp'], ['bearing', T('Gearbox beban berat', 'Heavily loaded gearbox', '重载齿轮箱'), 'lubricants/mobil-shc-gear'], ['motor', T('Bearing motor listrik', 'Electric motor bearings', '电机轴承'), 'grease/mobil-polyrex-em'], [null, T('Sistem hidrolik', 'Hydraulic system', '液压系统'), 'lubricants/mobil-dte-20-ultra'], [null, T('Bearing umum pabrik', 'General plant bearings', '工厂通用轴承'), 'grease/mobilith-shc'], [null, T('Kompresor udara', 'Air compressor', '空压机'), 'lubricants/mobil-rarus-shc-1020']] },
  tire: { w: 760, h: 684, ic: 'gauge', name: T('Ban OTR 3D', '3D OTR tire', '3D 工程轮胎'), alt: T('Ban alat berat dengan tapak dalam', 'Earthmover tire with a deep tread', '深花纹工程机械轮胎'), more: ['products/tires/', 'ind.seeAll'],
    list: M.PRODUCTS.filter((p) => p.category === 'tires' && p.publish === 'live' && (p.sizes || []).some((z) => /(17\.5|20\.5|23\.5|26\.5|29\.5)R25/.test(z))).slice(0, 3).map((p) => [null, T((p.sizes || []).filter((z) => /R25/.test(z)).slice(0, 2).join(' · '), (p.sizes || []).filter((z) => /R25/.test(z)).slice(0, 2).join(' · '), (p.sizes || []).filter((z) => /R25/.test(z)).slice(0, 2).join(' · ')), p.id]) },
};
const AT = require('../../data/stage-points.json');
const DIR = path.join(__dirname, '../assets/img/parts');
const frames = (k, d) => { const p = `${DIR}/${k}/${d}`; return fs.existsSync(p) ? fs.readdirSync(p).filter((f) => f.endsWith('.webp')).length : 0; };

function three(k) {
  const x = THREE[k]; const src = k === 'tire' ? 'otr' : k; let n = 0;
  const rows = x.list.filter(([, , id]) => M.product(id)).map(([pt, cap, id]) => { const p = M.product(id); return { pt, cap: L(cap), p, n: pt ? ++n : 0 }; });
  return h`<div class="st-3d" data-turn data-src="${ctx.asset(`img/parts/${src}/`)}" data-nd="${frames(src, 'd')}" data-nm="${frames(src, 'm')}">
    <div class="st-view" style="--ar:${(x.w / x.h).toFixed(3)}">${C.img(`parts/${src}/still`, L(x.alt), { w: x.w, h: x.h, sizes: '(max-width: 960px) 100vw, 55vw' })}<canvas aria-hidden="true" width="${x.w}" height="${x.h}"></canvas>
      ${rows.filter((r) => r.pt).map((r) => h`<i class="st-dot" data-at="${JSON.stringify(AT[k][r.pt])}" style="left:${AT[k][r.pt][1][0]}%;top:${AT[k][r.pt][1][1]}%" aria-hidden="true">${r.n}</i>`)}</div>
    <label class="st-turn"><span>${s('ind.turn')}</span><input type="range" min="0" max="100" value="50" data-turn-in></label>
    <ul class="st-list">${rows.map((r) => h`<li><a href="${C.productUrl(r.p)}">${r.n ? h`<i>${r.n}</i>` : ''}<span class="st-th">${C.productVisual(r.p)}</span><span><small>${r.cap}</small><b>${C.fullName(r.p)}</b></span></a></li>`)}</ul>
    <p class="st-note">${s('ind.drawn')}${x.more ? h` <a class="link" href="${ctx.url(x.more[0])}">${s(x.more[1])}${C.icon('arrow')}</a>` : ''}</p>
  </div>`;
}
function photo(slug, key) {
  const m = M.bySlug(slug); const known = m.known.find((x) => (key ? x.key === key : x.photo)) || null;
  const model = known ? { ...known, name: L(m.name) } : m.models[0] || null;
  return h`${V.photo(m, model, { thumbs: true, sizes: '(max-width: 960px) 100vw, 50vw' })}<p class="st-note"><a class="link" href="${ctx.url(`machines/${m.slug}/`)}">${s('ind.allFor', { n: L(m.name) })}${C.icon('arrow')}</a></p>`;
}
function stage(slug) {
  const list = SCENES[slug].map((x) => { const [kind, a, b] = x.split(':'); return { kind, name: kind === 'three' ? L(THREE[a].name) : L(M.bySlug(a).short || M.bySlug(a).name), body: kind === 'three' ? three(a) : photo(a, b) }; });
  return h`<div class="stage" data-ind-stage>
  <div class="st-bar"><div class="st-tabs" role="group" aria-label="${s('ind.stageL')}">${list.map((x, k) => h`<button type="button" data-st="${k}" aria-pressed="${k ? 'false' : 'true'}">${x.name}</button>`)}</div><button class="st-pause" type="button" data-st-pause hidden data-play="${s('ind.play')}" data-stop="${s('ind.pause')}" aria-label="${s('ind.pause')}"><span aria-hidden="true"></span></button></div>
  ${list.map((x, k) => h`<div class="st-scene" data-scene${k ? raw(' hidden') : ''}>${x.body}</div>`)}
  <p class="st-rem">${s('mc.remark')}</p>
</div>`;
}
// Picture on the industry group cards.
const cover = (g) => { const k = { 'mining-construction': 'sany8x4', 'transport-plantation': 'ranger' }[g.slug]; return h`<span class="ig-pic" aria-hidden="true">${k ? V.plain({ photo: k, name: '' }) : C.img('parts/turbine/still', '', { w: 900, h: 576, sizes: '(max-width: 760px) 90vw, 30vw' })}</span>`; };
module.exports = { stage, cover, SCENES, THREE };
