// The stage on each industry tab: real machines with our products on them, or a 3D model that turns.
// Scenes per industry: 'photo:<machine slug>:<model key>' or 'three:<model>'. 3D frames: tools/plant/plant.py. No 3D tires (owner, 2026-12-31).
const fs = require('fs'); const path = require('path');
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const M = require('./machines');
const V = require('./machineview');
const T = (id, en, zh) => ({ id, en, zh });

const SCENES = {
  mining: ['photo:wheel-loader', 'photo:mining-tipper', 'photo:excavator'],
  construction: ['photo:vibratory-roller', 'photo:motor-grader', 'photo:excavator:caterpillar-320'],
  rental: ['photo:mobile-crane', 'photo:car-suv:toyota-hilux', 'photo:excavator:hitachi-zaxis-200'],
  smelters: ['photo:nickel-smelter', 'three:gearbox', 'photo:wheel-loader'],
  manufacturing: ['three:gearbox', 'photo:cargo-truck'],
  power: ['three:turbine', 'three:gearbox'],
  logistics: ['photo:cargo-truck', 'photo:light-truck:fuso-canter-fe-74-fe-shdx', 'photo:intercity-bus'],
  ports: ['photo:mobile-crane', 'photo:wheel-loader'],
  plantation: ['photo:mining-tipper:ud-quester-cwe-280', 'photo:light-truck', 'photo:motor-grader'],
};
// at: position of the point on the first, middle and last frame, in % of the picture.
const THREE = {
  turbine: { w: 900, h: 576, ic: 'bolt', name: T('Turbin 3D', '3D turbine', '3D 汽轮机'), alt: T('Turbin uap dengan casing atas dibuka dan generator', 'Steam turbine with the upper casing lifted off, and its generator', '打开上缸的汽轮机及发电机'), more: ['products/lubricants/power-plant/', 'pw.tableH'],
    list: [['bearing', T('Bearing turbin uap dan air', 'Steam and hydro turbine bearings', '汽轮机和水轮机轴承'), 'lubricants/mobil-dte-named'], ['oil', T('Sistem sirkulasi oli', 'Circulating oil system', '循环油系统'), 'lubricants/mobil-dte-700'], [null, T('Turbin gas', 'Gas turbine', '燃气轮机'), 'lubricants/mobil-shc-800'], [null, T('Mesin gas (PLTMG)', 'Gas engine', '燃气发动机'), 'lubricants/mobil-pegasus-1107'], [null, T('Genset diesel (PLTD)', 'Diesel genset', '柴油发电机组'), 'lubricants/mobil-delvac-modern-15w-40-super-defense'], [null, T('Kompresor udara', 'Air compressor', '空压机'), 'lubricants/mobil-rarus-shc-1020']] },
  gearbox: { w: 900, h: 576, ic: 'cog', name: T('Gearbox 3D', '3D gearbox', '3D 齿轮箱'), alt: T('Motor listrik dan gearbox dengan tutup atas dibuka', 'Electric motor and gearbox with the top cover removed', '电动机与打开上盖的齿轮箱'),
    list: [['gear', T('Roda gigi tertutup', 'Enclosed gears', '闭式齿轮'), 'lubricants/mobilgear-600-xp'], ['bearing', T('Gearbox beban berat', 'Heavily loaded gearbox', '重载齿轮箱'), 'lubricants/mobil-shc-gear'], ['motor', T('Bearing motor listrik', 'Electric motor bearings', '电机轴承'), 'grease/mobil-polyrex-em'], [null, T('Sistem hidrolik', 'Hydraulic system', '液压系统'), 'lubricants/mobil-dte-20-ultra'], [null, T('Bearing umum pabrik', 'General plant bearings', '工厂通用轴承'), 'grease/mobilith-shc'], [null, T('Kompresor udara', 'Air compressor', '空压机'), 'lubricants/mobil-rarus-shc-1020']] },
};
const AT = require('../../data/stage-points.json');
const DIR = path.join(__dirname, '../assets/img/parts');
const frames = (k, d) => { const p = `${DIR}/${k}/${d}`; return fs.existsSync(p) ? fs.readdirSync(p).filter((f) => f.endsWith('.webp')).length : 0; };

// The machine is the menu: each point is a button, its product shows beside the picture (data-pt in machines.js).
const wa = require('./wa');
const { t } = require('./i18n');
function side(pts, id, on, about, path) {
  return h`<div class="sg-side">${pts.map((x) => { const p = x.p; const name = p ? C.fullName(p) : x.text;
    const link = p ? wa.msg.product(p, C.brandName(p.brand), `products/${p.category}/${p.slug}/`) : wa.link([t('msg.hello'), t('msg.general'), `- ${about}: ${x.cap}`, '', `${t('msg.page')}: ${ctx.pub(path)}`]);
    const f = p ? (L(p.features) || []).slice(0, 3) : [];
    return h`<article class="pp${x.n === on ? ' on' : ''}" id="${id}-${x.n}">
      ${p ? h`<div class="pp-pic">${C.productVisual(p)}</div>` : h`<div class="pp-pic pp-none">${C.icon('gauge')}</div>`}
      <p class="pp-cap">${x.cap}</p><h3>${name}</h3>${p ? h`<p class="pp-lab">${L(p.label)}</p>` : ''}
      ${f.length ? h`<ul>${f.map((y) => h`<li>${y}</li>`)}</ul>` : ''}
      ${x.alts && x.alts.length ? h`<p class="pp-alt"><b>${s('pw.alts')}:</b> ${x.alts.map((y) => h`<a href="${C.productUrl(y)}">${C.fullName(y)}</a>`)}</p>` : ''}
      <p class="pp-act">${C.waBtn(s('ind.ask'), link, 'wa')}${x.href ? h`<a class="btn btn-line" href="${x.href}"><span>${s('ind.detail')}</span></a>` : ''}</p>
    </article>`; })}</div>`;
}
const chips = (pts, id, on, cls = '') => h`<ul class="sg-chips ${cls}" aria-label="${s('ind.partsL')}">${pts.map((x) => h`<li><button type="button" data-pt="${x.n}" aria-controls="${id}-${x.n}" aria-pressed="${String(x.n === on)}"><i>${x.n}</i>${x.cap}</button></li>`)}</ul>`;
// Side of each label (right or left of its point) so that labels cover neither each other nor another point.
const TIRE = T('Ban', 'Tire', '轮胎');
function sides(pts, w, h) {
  // Pixel boxes on a picture of w x h: each label may sit right or left of its point, level with it or a little above or below.
  const len = (x) => 20 + [...x.cap].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 13 : 7), 0);
  const px = pts.map((x) => [x.at[0] / 100 * w, x.at[1] / 100 * h]);
  const states = [0, -22, 22].flatMap((dy) => [[0, dy], [1, dy]]);
  const box = (i, [l, dy]) => { const [a, y] = px[i]; const n = len(pts[i]); return l ? [a - 22 - n, a - 20, y + dy - 13, y + dy + 13] : [a + 20, a + 22 + n, y + dy - 13, y + dy + 13]; };
  const hit = (p, q) => Math.max(0, Math.min(p[1], q[1]) - Math.max(p[0], q[0])) * Math.max(0, Math.min(p[3], q[3]) - Math.max(p[2], q[2]));
  const cur = pts.map(() => states[0]);
  const cost = (i, st) => { const b = box(i, st); let c = st[0] * 4 + (st[1] ? 60 : 0) + (Math.max(0, b[1] - w - 60) + Math.max(0, -60 - b[0])) * 50;
    px.forEach(([a, y], j) => { if (j !== i) c += 2 * hit(b, [a - 15, a + 15, y - 15, y + 15]) + 2 * hit(b, box(j, cur[j])); }); return c; };
  for (let r = 0; r < 6; r++) pts.forEach((x, i) => { cur[i] = states.reduce((m, st) => (cost(i, st) < cost(i, m) ? st : m), cur[i]); });
  return pts.map((x, i) => ({ ...x, left: cur[i][0], dy: cur[i][1] }));
}
// On phones close points are pushed apart until their numbers no longer cover each other (offsets in px).
function spread(pts, ar) {
  const w = Math.min(326, 230 * ar); const h = w / ar; const MIN = 24;
  const q = pts.map((x) => [x.at[0] / 100 * w, x.at[1] / 100 * h]);
  for (let r = 0; r < 60; r++) for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) {
    const dx = q[j][0] - q[i][0]; const dy = q[j][1] - q[i][1]; const d = Math.hypot(dx, dy) || 0.01; if (d >= MIN) continue;
    const k = (MIN - d) / d / 2; q[i][0] -= dx * k; q[i][1] -= dy * k; q[j][0] += dx * k; q[j][1] += dy * k;
  }
  return pts.map((x, i) => ({ ...x, mx: Math.round(q[i][0] - x.at[0] / 100 * w), my: Math.round(q[i][1] - x.at[1] / 100 * h) }));
}
const dot = (x, id, on, at, attr = '') => h`<button type="button" class="sg-dot${x.left ? ' l' : ''}" data-pt="${x.n}" aria-controls="${id}-${x.n}" aria-pressed="${String(x.n === on)}" style="left:${at[0]}%;top:${at[1]}%${x.mx || x.my ? `;--mx:${x.mx}px;--my:${x.my}px` : ''}"${attr}><i>${x.n}</i><span${x.dy ? raw(` style="margin-top:${x.dy}px"`) : ''}>${x.cap}</span></button>`;

function three(k, id, path) {
  const x = THREE[k]; const src = k;
  const pts = x.list.filter(([, , pid]) => M.product(pid)).map(([pt, cap, pid], i) => { const p = M.product(pid); return { n: i + 1, pt, at: pt ? AT[k][pt][1] : null, cap: L(cap), p, href: C.productUrl(p) }; });
  return h`<div class="sg-l"><div class="st-3d" data-turn data-src="${ctx.asset(`img/parts/${src}/`)}" data-nd="${frames(src, 'd')}" data-nm="${frames(src, 'm')}">
    <div class="st-view" style="--ar:${(x.w / x.h).toFixed(3)}">${C.img(`parts/${src}/still`, L(x.alt), { w: x.w, h: x.h, sizes: '(max-width: 960px) 100vw, 55vw' })}<canvas aria-hidden="true" width="${x.w}" height="${x.h}"></canvas>
      ${sides(pts.filter((r) => r.pt), 300 * x.w / x.h, 300).map((r) => dot(r, id, 1, r.at, raw(` data-at="${JSON.stringify(AT[k][r.pt])}"`)))}</div>
    <label class="st-turn"><span>${s('ind.turn')}</span><input type="range" min="0" max="100" value="50" data-turn-in></label></div>
    ${chips(pts, id, 1, 'all')}
    <p class="st-note">${s('ind.drawn')}${x.more ? h` <a class="link" href="${ctx.url(x.more[0])}">${s(x.more[1])}${C.icon('arrow')}</a>` : ''}</p></div>
  ${side(pts, id, 1, L(x.name), path)}`;
}
function photo(slug, key, id, path) {
  const m = M.bySlug(slug); const known = m.known.find((x) => (key ? x.key === key : x.photo)) || null;
  const model = known ? { ...known, name: L(m.name) } : m.models[0] || null;
  const pic = M.picOf(m, model); const name = pic.drawn ? L(pic.name) : L(m.name);
  const pts = Object.entries(M.labelsOf(pic.photo)).map(([sys, at]) => ({ sys, at, ...V.labelFor(m, model, sys) })).filter((x) => x.cap).sort((a, b) => a.at[0] - b.at[0]).map((x, i) => ({ ...x, n: i + 1, cap: x.sys === 'tire' ? `${L(TIRE)} ${x.cap}` : x.cap }));
  const on = (pts.find((x) => x.sys === 'tire' && x.p) || pts.find((x) => x.p) || pts[0]).n;
  const [cx, cy, cw, ch, iw, ih] = M.DATA.crop[pic.photo]; const pct = (v) => `${(v * 100).toFixed(2)}%`;
  return h`<div class="sg-l"><div class="sg-pic" style="--ar:${(cw / ch).toFixed(3)}">
      <span class="sg-cr" style="left:${pct(-cx / cw)};top:${pct(-cy / ch)};width:${pct(iw / cw)};height:${pct(ih / ch)}">${C.img(`vehicles/${pic.photo}`, name, { sizes: '(max-width: 960px) 100vw, 60vw', w: 960, h: 600 })}</span>
      ${spread(sides(pts, 360 * cw / ch, 360), cw / ch).map((x) => dot(x, id, on, x.at))}</div>
    ${chips(pts, id, on)}
    <p class="st-note">${pic.drawn ? h`${name}. ` : ''}<a class="link" href="${ctx.url(`machines/${m.slug}/`)}">${s('ind.allFor', { n: L(m.name) })}${C.icon('arrow')}</a></p></div>
  ${side(pts, id, on, L(m.name), path)}`;
}
function stage(slug, path) {
  const list = SCENES[slug].map((x, k) => { const [kind, a, b] = x.split(':'); const id = `sp-${slug}-${k}`; return { name: kind === 'three' ? L(THREE[a].name) : L(M.bySlug(a).short || M.bySlug(a).name), body: kind === 'three' ? three(a, id, path) : photo(a, b, id, path) }; });
  return h`<div class="stage" data-ind-stage>
  <div class="st-bar"><div class="st-tabs" role="group" aria-label="${s('ind.stageL')}">${list.map((x, k) => h`<button type="button" data-st="${k}" aria-pressed="${k ? 'false' : 'true'}">${x.name}</button>`)}</div><button class="st-pause" type="button" data-st-pause hidden data-play="${s('ind.play')}" data-stop="${s('ind.pause')}" aria-label="${s('ind.pause')}"><span aria-hidden="true"></span></button></div>
  ${list.map((x, k) => h`<div class="st-scene" data-scene${k ? raw(' hidden') : ''}>${x.body}</div>`)}
  <p class="st-rem">${s('mc.remark')}</p>
</div>`;
}
// One of our own drawings (drawings.js) as a stage. rows: { cap, list: [products] } in the order of its points.
function drawing(key, id, rows, about, path) {
  const D = require('./drawings');
  const pts = rows.map((x, i) => ({ n: i + 1, cap: x.cap, p: x.list[0], alts: x.list.slice(1), href: C.productUrl(x.list[0]) }));
  return h`<div class="stage dw-stage" data-dw><div class="st-scene"><div class="sg-l">${D.pic(key, id)}${chips(pts.map((x, i) => ({ ...x, cap: D.cap(key, i) })), id, 1)}</div>
  ${side(pts, id, 1, about, path)}</div><p class="st-rem">${s('mc.remark')}</p></div>`;
}
// Picture on the industry group cards.
const cover = (g) => { const k = { 'mining-construction': 'sany8x4', 'transport-plantation': 'ranger' }[g.slug]; return h`<span class="ig-pic" aria-hidden="true">${k ? V.plain({ photo: k, name: '' }) : C.img('parts/turbine/still', '', { w: 900, h: 576, sizes: '(max-width: 760px) 90vw, 30vw' })}</span>`; };
module.exports = { stage, drawing, cover, SCENES, THREE };
