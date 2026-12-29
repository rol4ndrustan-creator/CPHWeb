// 12 V lead-acid battery opened up, and three constructions side by side.
import { Machine, box, cylY, cylZ, at, ext, lathe, sphere, torus } from '../kit.js';
const P = Math.PI;
function lid(p, kind, L, W, y) { p.add('black', box(L, .28, W, .05), [0, y, 0]); p.add('black', box(L * .92, .1, W * .5, .03), [0, y + .17, -W * .04]);
  if (kind === 'wet') for (let i = 0; i < 6; i++) { p.add('red', cylY(.12, .1, .12, 28), [-L * .38 + i * L * .152, y + .26, -W * .04]); p.add('red', box(.17, .03, .035, .008), [-L * .38 + i * L * .152, y + .32, -W * .04]); }
  if (kind === 'hybrid') for (let i = 0; i < 2; i++) p.add('dark', box(L * .4, .07, W * .24, .03), [(i - .5) * L * .45, y + .24, -W * .04]);
  if (kind === 'mf') { p.add('dark', cylY(.1, .05, .1, 28), [L * .28, y + .23, -W * .04]); p.add('blue', cylY(.065, .055, .065, 24), [L * .28, y + .235, -W * .04]); }
  for (const [s, m] of [[-1, 'red'], [1, 'dark']]) { const x = s * L * .41, z = W * .34; p.add(m, cylY(.17, .04, .17, 32), [x, y + .16, z]); p.add('lead', cylY(.1, .26, .115, 32), [x, y + .27, z]); } }
export default function battery() {
  const M = new Machine(), L = 3.3, W = 1.7, y0 = .1, H = 1.75;
  const cs = M.piece('case', { ex: [0, 0, 0] }); const t = .06; cs.add('white', box(L, t, W, .02), [0, y0, 0]); for (const s of [-1, 1]) { cs.add('white', box(L, H, t, .02), [0, y0 + H / 2, s * (W / 2 - t / 2)]); cs.add('white', box(t, H, W, .02), [s * (L / 2 - t / 2), y0 + H / 2, 0]); } for (let i = 1; i < 6; i++) cs.add('white', box(.035, H * .97, W - .08, .008), [-L / 2 + (i * L) / 6, y0 + H / 2, 0]); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) cs.add('white', box(.05, H * .85, .04, .012), [-L * .44 + i * L * .147, y0 + H * .48, s * W / 2]); cs.add('red', box(L * .62, .06, .02, .004), [0, y0 + H * .3, W / 2 + .022]); M.anchor('case', cs, [-1.3, .8, W / 2]);
  const cw = L / 6, n = 11, pg = (x) => [x, y0 + .85, 0]; const pos = M.piece('positive', { at: [0, 0, 0], ex: [0, 3.05, 0], d: .1 }), neg = M.piece('negative', { ex: [0, 3.05, 0], d: .1 }), sep = M.piece('separator', { ex: [0, 3.05, 0], d: .1 });
  // one cell fans out toward the viewer; the other five stay as packs
  const plate = (p, m, x, z, rx = 0) => { p.add('lead', box(.018, 1.22, 1.42, .004), [x, y0 + .85, z]); p.add(m, box(.03, 1.14, 1.34, .006), [x, y0 + .85, z]); };
  for (let c = 0; c < 5; c++) for (let k = 0; k < n; k++) { const x = -L / 2 + cw * (c + .5) + ((k - (n - 1) / 2) * cw * .8) / n; if (k % 2) plate(pos, 'oxide', x, 0); else plate(neg, 'lead', x, 0); }
  for (let c = 0; c < 5; c++) { const x = -L / 2 + cw * (c + .5); neg.add('lead', box(cw * .74, .06, .16, .015), [x, y0 + 1.53, -.45]); pos.add('lead', box(cw * .74, .06, .16, .015), [x, y0 + 1.53, .45]); for (let k = 0; k < n; k++) sep.add('sep', box(.01, 1.27, 1.48, .003), [x + ((k + .5 - (n - 1) / 2) * cw * .8) / n, y0 + .85, 0]); }
  const fan = [['negative', 'lead'], ['separator', 'sep'], ['positive', 'oxide'], ['separator', 'sep'], ['negative', 'lead'], ['separator', 'sep'], ['positive', 'oxide']]; fan.forEach(([s, m], k) => { const x = -L / 2 + cw * 5.5 + ((k - 3) * cw * .8) / 7, p = M.piece(s, { at: [x, y0 + .85, 0], ex: [.55 + k * .38, 3.05 - y0 * 0, 0], d: .25 });
    if (m === 'sep') p.add('sep', box(.014, 1.27, 1.48, .004)); else { p.add('steel', box(.03, 1.22, 1.42, .004)); p.add(m, box(.05, 1.12, 1.32, .006)); p.add('lead', box(.03, .16, .14, .01), [0, .67, m === 'oxide' ? .45 : -.45]); }
    if (k === 2) M.anchor('positive', p, [0, .3, .7]); if (k === 3) M.anchor('separator', p, [0, -.45, .74]); if (k === 6) null; if (k === 0) M.anchor('negative', p, [0, .72, -.4]); });
  const ac = M.piece('electrolyte', { ex: [0, 1.4, 0] }); const am = ac.use('clear', box(L - .16, 1.05, W - .16, .03)); am.position.y = y0 + .72; am.castShadow = false; M.mat('electrolyte', 'clear').color.set(0xa9d3e2); M.mat('electrolyte', 'clear').opacity = .34; M.anchor('electrolyte', ac, [-1.5, .75, .75]);
  const ld = M.piece('lid', { ex: [0, 5.0, 0], d: .05 }); lid(ld, 'mf', L + .02, W + .02, y0 + H + .1); M.anchor('lid', ld, [1.2, y0 + H + .3, .55]);
  M.span = 6; M.view = { az: .55, el: .22, dist: 11.5, ty: 1.05 }; M.viewX = { az: .5, el: .16, dist: 21, ty: 3.5, tx: .6 }; return M.finish();
}
export function types() {
  const M = new Machine(); [['wet', -3.3], ['hybrid', 0], ['mf', 3.3]].forEach(([k, x]) => { const p = M.piece(k, { at: [x, 0, 0] }), L = 2.45, W = 1.35, H = 1.45; p.add(k === 'mf' ? 'paint2' : 'white', box(L, H, W, .06), [0, H / 2 + .02, 0]); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) p.add(k === 'mf' ? 'paint2' : 'white', box(.05, H * .8, .04, .012), [-L * .44 + i * L * .147, H * .5, s * W / 2]); p.add('red', box(L * .6, k === 'wet' ? .05 : .05, .02, .004), [0, H * .3, W / 2 + .02]); lid(p, k, L + .02, W + .02, H + .12); M.anchor(k, p, [0, H + .75, 0]); });
  M.span = 6; M.view = M.viewX = { az: .2, el: .24, dist: 15.5, ty: 1.1 }; return M.finish();
}
