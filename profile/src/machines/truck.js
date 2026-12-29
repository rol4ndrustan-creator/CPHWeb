// 6x4 tractor with a 20 ft container trailer.
import { Machine, box, cylX, cylY, cylZ, ext, at, mirrorZ, bar, tube, ring, circ, lathe, diesel, radiator, fan, batteryBox, axle, leaf } from '../kit.js';
const arch = (x, r, y = .5) => circ(x, y, r, Math.PI, 0, 12);
export default function truck() {
  const M = new Machine(), R = .52, rim = .285, w = .29, W = { R, rim, w };
  const f = M.piece('chassis'); mirrorZ((s) => { f.add('paint2', box(6.6, .26, .09, .015), [2.2, .92, s * .42]); f.add('paint2', box(7.2, .32, .1, .015), [-4.0, 1.22, s * .5]); });
  for (const x of [-.9, .2, 1.6, 3.2, 5.2]) f.add('paint2', box(.12, .2, .8, .02), [x, .92, 0]); for (let i = 0; i < 8; i++) f.add('paint2', box(.1, .14, 2.44, .02), [-7.4 + i * .98, 1.34, 0]);
  mirrorZ((s) => { f.add('paint2', box(7.3, .16, .08, .015), [-4, 1.32, s * 1.2]); f.add('iron', box(.12, .8, .12, .02), [-2.1, .85, s * .75]); f.add('dark', bar([-3.2, .62, s * 1.18], [-5.0, .62, s * 1.18], .03)); f.add('dark', bar([-3.2, .85, s * 1.18], [-5.0, .85, s * 1.18], .03)); }); f.add('paint2', box(.12, .14, 2.3, .03), [-7.6, .75, 0]); mirrorZ((s) => f.add('tail', box(.04, .12, .4, .02), [-7.67, .75, s * .9])); M.anchor('chassis', f, [-4, 1.3, 1.2]);
  const e = M.piece('engine', { at: [4.35, 1.05, 0], ex: [.2, 1.75, 0], d: .2 }); diesel(e, { cyl: 6, L: 1.2, s: .95 }); M.anchor('engine', e, [0, .8, .1]);
  const rd = M.piece('engine', { at: [5.25, 1.2, 0], ex: [1.7, .2, 0] }); radiator(rd, .95, .95, 0, 0, 0, .12); fan(rd, .4, -.15, 0, 0, 8);
  const g = M.piece('drive', { at: [3.1, .98, 0], ex: [-.1, 1.35, 0], d: .1 }); g.add('alu', cylX(.22, .75, .3)); g.add('alu', box(.35, .3, .36, .05), [-.3, .05, 0]); for (let i = 0; i < 5; i++) g.add('alu', box(.025, .5, .5, .01), [.25 - i * .12, 0, 0]); g.add('steel', cylX(.055, 1.7), [-1.35, -.08, 0]); g.add('iron', cylX(.1, .1), [-.52, -.05, 0]); M.anchor('drive', g, [0, .35, .1]);
  for (const x of [1.05, -.3]) { const a = M.piece('drive', { at: [x, R, 0], ex: [0, .0, 0] }); axle(a, 1.7, 0, 0, .09, .22); mirrorZ((s) => a.add('iron', cylZ(.2, .22), [0, 0, s * .82])); }
  const fa = M.piece('chassis', { at: [4.55, R, 0] }); fa.add('iron', box(.16, .14, 1.75, .03), [0, -.06, 0]); mirrorZ((s) => { leaf(fa, 0, .12, s * .42, 1.5, 3); fa.add('dark', cylY(.04, .4), [.25, .25, s * .55]); });
  for (const x of [-5.4, -6.65]) { const a = M.piece('chassis', { at: [x, R, 0] }); a.add('iron', cylZ(.07, 1.8)); mirrorZ((s) => leaf(a, 0, .14, s * .5, 1.1, 5)); }
  const fw = M.piece('grease', { at: [.4, 1.12, 0], ex: [0, .75, 0] }); fw.add('iron', ext([[-.55, -.42, .1], [-.55, -.08, .05], [-.08, -.05, .05], [-.08, .05, .05], [-.55, .08, .05], [-.55, .42, .1], [.1, .45, .3], [.45, .28, .2], [.45, -.28, .2], [.1, -.45, .3]], .08, .015).rotateX(-Math.PI / 2)); mirrorZ((s) => fw.add('iron', box(.3, .16, .1, .02), [0, -.1, s * .4])); M.anchor('grease', fw, [0, .06, .3]);
  // cab
  const c = M.piece('body', { at: [4.7, .72, 0], ex: [.7, 3.0, 0], d: .1 });
  c.add('paint', ext([[-1.05, .55], [-.7, .55], ...arch(-.12, .62, -.2).filter((p) => p[1] > .3), [.95, .32, .05], [1.02, 1.1, .1], [.82, 2.35, .2], [.35, 2.95, .35], [-1.05, 3.0, .15]], 2.42, .09, .05));
  c.add('glass', ext([[-.4, 1.35], [.5, 1.35], [.62, 1.5], [.5, 2.25, .1], [-.4, 2.25]], 2.44, .01, .08)); c.add('glass', at(box(.03, 1.05, 2.1, .02), 0, 0, 0, 0, 0, .155).translate(.955, 1.78, 0));
  c.add('dark', ext([[.95, .35], [1.08, .4], [1.1, 1.1], [1.02, 1.15]], 1.7, .02)); for (let i = 0; i < 7; i++) c.add('paint', box(.03, .035, 1.6, .01), [1.1, .45 + i * .095, 0]); c.add('red', box(.02, .05, 1.7, .005), [1.075, 1.2, 0]);
  c.add('paint', ext([[-1.05, 2.95], [.25, 2.95], [-.1, 3.35, .3], [-1.05, 3.4]], 2.1, .06, .1)); c.add('dark', at(box(.02, .2, 2.3, .01), 0, 0, 0, 0, 0, .3).translate(.98, 2.42, 0));
  mirrorZ((s) => { c.add('dark', bar([.85, 2.2, s * 1.2], [1.05, 2.1, s * 1.42], .02)); c.add('dark', box(.1, .7, .22, .05), [1.02, 1.8, s * 1.45]); c.add('dark', box(.02, .04, .2, .01), [-.42, 1.2, s * 1.215]); c.add('dark', box(.015, 1.9, .012, .004), [-.48, 1.35, s * 1.212]); c.add('dark', box(.015, 1.5, .012, .004), [.62, 1.35, s * 1.212]); });
  const bp = M.piece('body', { at: [5.65, .62, 0], ex: [2.4, -.1, 0] }); bp.add('paint', ext([[-.45, -.22], [.12, -.22, .08], [.16, .25, .08], [-.45, .3]], 2.44, .06, .05)); mirrorZ((s) => { bp.add('dark', box(.08, .24, .5, .05), [.15, .06, s * .88]); bp.add('lamp', box(.05, .13, .36, .04), [.185, .07, s * .88]); }); bp.add('dark', box(.05, .14, 1.0, .03), [.16, -.04, 0]);
  mirrorZ((s) => { const st = M.piece('body', { at: [3.95, .55, s * 1.0], ex: [0, 0, s * 1.6] }); if (s > 0) return; });
  const ft = M.piece('chassis', { at: [2.3, .78, -.95], ex: [0, 0, -1.7] }); ft.add('alu', box(1.4, .6, .55, .14)); for (const k of [-.45, .45]) ft.add('dark', box(.05, .64, .59, .03), [k, 0, 0]); ft.add('dark', cylY(.07, .05), [.5, .32, .05]);
  const ad = M.piece('body', { at: [2.05, .78, .98], ex: [0, 0, 1.7] }); ad.add('black', box(.6, .55, .5, .1)); ad.add('dark', cylY(.06, .05), [.15, .3, 0]);
  const bt = M.piece('battery', { at: [2.95, .72, 1.0], ex: [.1, .1, 2.3] }); batteryBox(bt, 0, 0, 0, 2, 1); bt.add('dark', box(.62, .04, .62, .01), [0, -.13, 0]); M.anchor('battery', bt, [0, .2, .1]);
  const hy = M.piece('hydraulic', { at: [4.85, .85, .55], ex: [.6, .3, 1.7] }); hy.add('iron', box(.24, .22, .18, .04)); hy.add('iron', cylX(.08, .4), [-.1, .08, 0]); hy.add('steel', bar([0, -.1, .08], [-.5, -.3, .15], .025)); hy.add('dark', tube([[-.2, .1, 0], [-.4, .3, -.1], [-.6, .1, -.3]], .018, 14, 6)); M.anchor('hydraulic', hy, [0, .15, .05]);
  // container
  const ct = M.piece('body', { at: [-3.95, 1.42, 0], ex: [-.3, 2.35, 0], d: .1 }); ct.add('red', box(6.95, 2.42, 2.34, .02), [0, 1.3, 0]); for (let i = 0; i < 30; i++) mirrorZ((s) => ct.add('red', box(.12, 2.22, .06, .02), [-3.32 + i * .229, 1.3, s * 1.17]));
  for (const y of [.06, 2.54]) { mirrorZ((s) => ct.add('red', box(7.1, .12, .1, .015), [0, y, s * 1.18])); mirrorZ((s) => ct.add('red', box(.1, .12, 2.44, .015), [s * 3.52, y, 0])); } for (const x of [-3.5, 3.5]) mirrorZ((s) => { ct.add('red', box(.14, 2.6, .14, .02), [x, 1.3, s * 1.16]); for (const y of [.05, 2.55]) ct.add('red', box(.18, .13, .17, .02), [x, y, s * 1.16]); });
  for (let i = 0; i < 14; i++) ct.add('red', box(.05, 2.2, .08, .015), [3.48, 1.3, -1.0 + i * .154]); mirrorZ((s) => { for (const k of [.3, .8]) ct.add('steel', cylY(.02, 2.4), [-3.56, 1.3, s * k]); });
  // wheels
  mirrorZ((s) => { const p = M.wheel('tire', 4.55, R, s * 1.04, { ...W, type: 'rib', style: 'front', side: s, ex: [0, 0, s * 1.5] }); if (s > 0) M.anchor('tire', p, [0, 0, .2]);
    for (const [x, ty] of [[1.05, 'mixed'], [-.3, 'mixed'], [-5.4, 'rib'], [-6.65, 'rib']]) { M.wheel('tire', x, R, s * 1.1, { ...W, type: ty, side: s, ex: [0, 0, s * 1.7] }); M.wheel('tire', x, R, s * .77, { ...W, type: ty, side: s, ex: [0, 0, s * .8] }); } });
  M.group.position.x = 1; M.span = 10.5; M.view = { az: .62, el: .15, dist: 27, ty: 1.7, tx: .4 }; M.viewX = { az: .66, el: .24, dist: 36, ty: 2.6, tx: .4 };
  return M.finish();
}
