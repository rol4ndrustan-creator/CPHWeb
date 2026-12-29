// Passenger buses: 12 m coach (rear engine) and six-wheel minibus (front engine, twin rear tires).
import { Machine, box, cylX, cylY, cylZ, ext, at, mirrorZ, bar, tube, circ, diesel, radiator, fan, batteryBox, axle, leaf } from '../kit.js';
const P = Math.PI;
function bus(o) {
  const M = new Machine(), { L, H, wd, y0, R, rim, w, fx, bx, mini } = o, hl = L / 2, hw = wd / 2, W = { R, rim, w };
  const f = M.piece('chassis'); mirrorZ((s) => { f.add('paint2', box(L * .94, .22, .09, .015), [0, R + .12, s * .42]); }); for (let i = 0; i < 7; i++) f.add('paint2', box(.1, .16, .85, .02), [-hl * .88 + (i * L * .88) / 6, R + .12, 0]); M.anchor('chassis', f, [mini ? -.3 : 1, R + .2, .45]);
  const fl = M.piece('chassis', { ex: [0, mini ? .75 : .95, 0] }); fl.add('dark', box(L * .93, .06, wd * .93, .02), [0, y0 + .32, 0]);
  const rows = mini ? 6 : 11, r0 = mini ? 1.35 : 4.0, dr = mini ? .82 : .84; for (let i = 0; i < rows; i++) for (const z of mini ? [-.62, .2, .62] : [-.88, -.43, .43, .88]) { const x = r0 - i * dr; if (Math.abs(x) > hl - .5) continue; fl.add('fabric', at(ext([[-.22, .32], [.24, .36], [.24, .46], [-.1, .46], [-.24, 1.12, .05], [-.36, 1.1, .05], [-.24, .4]], .4, .03, .04), x, y0 + .33, z)); fl.add('dark', bar([x, y0 + .35, z], [x, y0 + .7, z], .03)); }
  fl.add('fabric', at(ext([[-.22, .32], [.24, .36], [.24, .46], [-.1, .46], [-.24, 1.12, .05], [-.36, 1.1, .05], [-.24, .4]], .46, .03, .04), hl - (mini ? 1.55 : 1.15), y0 + .33, .6)); fl.add('dark', at(cylY(.21, .03), 0, 0, 0, 0, 0, .5).translate(hl - (mini ? 1.0 : .62), y0 + 1.05, .6)); fl.add('dark', ext([[-.12, 0], [.2, 0], [.12, .72], [-.1, .7]], wd * .82, .04), [hl - (mini ? .72 : .38), y0 + .33, 0]);
  // body shell with real wheel arches
  const c = M.piece('body', { ex: [0, mini ? 2.3 : 3.0, 0], d: .1 }), ar = R + .1; const arch = (x) => circ(x, R, ar, P, 0, 14).filter((p) => p[1] >= y0 - .02);
  const prof = mini
    ? [[-hl, y0 + .08, .06], ...[[bx - ar, y0, 0]], ...arch(bx), [bx + ar, y0, 0], [fx - ar, y0, 0], ...arch(fx), [fx + ar, y0, 0], [hl - .06, y0 + .05, .08], [hl, y0 + .72, .14], [hl - .38, y0 + 1.05, .2], [hl - .95, H - .1, .28], [hl - 1.5, H, .3], [-hl + .1, H, .14]]
    : [[-hl, y0 + .1, .08], [bx - ar, y0, 0], ...arch(bx), [bx + ar, y0, 0], [fx - ar, y0, 0], ...arch(fx), [fx + ar, y0, 0], [hl - .1, y0 + .04, .1], [hl, y0 + .6, .15], [hl - .06, y0 + 1.1, .2], [hl - .42, H - .06, .35], [hl - 1.2, H, .3], [-hl + .25, H, .3], [-hl, H - .5, .4]];
  c.add('paint', ext(prof, wd, mini ? .1 : .09, .02));
  const wy = y0 + (mini ? .98 : 1.22), wt = H - (mini ? .3 : .42), n = mini ? 4 : 6, x0 = -hl + (mini ? .3 : .5), x1 = hl - (mini ? 1.55 : 1.75), ww = (x1 - x0) / n;
  mirrorZ((s) => { c.add('glass', ext([[x0 - .06, wy - .04], [x1 + .05, wy - .04], [x1 + .05, wt + .04], [x0 - .06, wt + .04]], .02, .006, .1), [0, 0, s * (hw + .004)]); for (let i = 1; i < n; i++) c.add('black', box(.045, wt - wy + .06, .02, .004), [x0 + i * ww, (wt + wy) / 2, s * (hw + .012)]);
    c.add('red', box(L * (mini ? .74 : .82), mini ? .07 : .1, .012, .003), [mini ? -.45 : -.35, wy - .2, s * (hw + .002)]); c.add('dark', box(L * .9, .02, .01, .003), [-.1, y0 + (mini ? .42 : .55), s * (hw + .002)]);
    if (!mini) for (let i = 0; i < 4; i++) c.add('dark', box(.012, .5, .01, .003), [-1.9 + i * 1.35, y0 + .3, s * (hw + .002)]);
    c.add('dark', tube([[hl - (mini ? .75 : .25), wt - .05, s * hw * .96], [hl + (mini ? -.45 : .1), wt - .02, s * (hw + .2)], [hl + (mini ? -.4 : .15), wt - .25, s * (hw + .22)]], .02, 12, 6)); c.add('dark', box(.09, mini ? .34 : .5, .2, .05), [hl + (mini ? -.4 : .15), wt - (mini ? .42 : .5), s * (hw + .22)]); });
  // cab side glass, door
  mirrorZ((s) => c.add('glass', ext(mini ? [[x1 + .14, wy - .04], [hl - .62, wy - .04], [hl - 1.0, wt - .02], [x1 + .14, wt + .02]] : [[x1 + .14, wy - .2], [hl - .2, wy - .2], [hl - .42, wt - .05], [x1 + .14, wt + .02]], .02, .006, .08), [0, 0, s * (hw + .004)]));
  c.add('dark', ext([[x1 + .18, y0 + .1], [x1 + .22 + (mini ? .75 : .95), y0 + .1], [x1 + .22 + (mini ? .7 : .85), wt + .04], [x1 + .18, wt + .06]], .015, .005, .06), [0, 0, -(hw + .001)]); for (const k of [0, 1]) c.add('glass', box(mini ? .3 : .38, (wt - y0) * .84, .02, .02), [x1 + .38 + k * (mini ? .34 : .43), (wt + y0) / 2 + .08, -(hw + .014)]);
  // windscreen, rear glass, lamps
  const strip = (a, b, t, z) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / d * t, ny = -(b[0] - a[0]) / d * t; c.add('glass', ext([[a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny]], z, .008, .01)); };
  if (mini) strip([hl - .46, y0 + 1.18], [hl - .88, H - .24], .022, wd * .86); else { strip([hl - .06, y0 + 1.02], [hl - .37, H - .36], .022, wd * .9); c.add('dark', box(.1, .26, wd * .7, .05), [hl - .44, H - .22, 0]); }
  c.add('glass', box(.03, .7, wd * .72, .03), [-hl + .012, wt - .35, 0]);
  mirrorZ((s) => { c.add('dark', box(.07, .22, .42, .05), [hl - .015, y0 + .48, s * hw * .72]); c.add('lamp', cylX(.075, .05), [hl + .015, y0 + .48, s * hw * .8]); c.add('lamp', cylX(.06, .05), [hl + .015, y0 + .48, s * hw * .62]); c.add('tail', box(.04, .42, .14, .03), [-hl, y0 + .65, s * hw * .84]); });
  c.add('dark', box(.05, .13, wd * .5, .03), [hl + .0, y0 + .38, 0]); c.add('paint', box(mini ? 1.2 : 2.6, .16, wd * .66, .07), [-.6, H + .07, 0]); for (let i = 0; i < 6; i++) c.add('dark', box(mini ? .9 : 2.1, .01, .02, .003), [-.6, H + .152, -.2 + i * .08]);
  // power train
  const ex = mini ? fx + .1 : -hl + .95, es = mini ? .72 : .95, e = M.piece('engine', { at: [ex, R + .22, 0], ex: mini ? [1.9, .55, 0] : [-2.3, .75, 0], d: .1, rot: [0, mini ? 0 : P, 0] }); diesel(e, { cyl: mini ? 4 : 6, L: mini ? .8 : 1.15, s: es }); M.anchor('engine', e, [0, .7, .1]);
  const rd = M.piece('engine', mini ? { at: [hl - .2, R + .35, 0], ex: [2.3, .2, 0] } : { at: [-hl + .55, R + .45, hw - .22], ex: [-2.3, .4, 1.7], rot: [0, -P / 2, 0] }); radiator(rd, mini ? .7 : .9, mini ? .55 : .8, 0, 0, 0, .1); fan(rd, mini ? .24 : .36, -.13, 0, 0, 7);
  const g = M.piece('drive', { at: [mini ? fx - .75 : -hl + 2.0, R + .1, 0], ex: mini ? [.5, .4, 0] : [-1.3, .55, 0] }); g.add('alu', cylX(.17, .5, mini ? .17 : .24)); for (let i = 0; i < 4; i++) g.add('alu', box(.02, .38, .38, .01), [-.18 + i * .11, 0, 0]); if (mini) g.add('steel', cylX(.04, 1.6), [-1.05, -.05, 0]); M.anchor('drive', g, [0, .25, .05]);
  const a = M.piece('drive', { at: [bx, R, 0], ex: [0, -.05, 0] }); axle(a, wd * .7, 0, 0, .08, .19); mirrorZ((s) => a.add('iron', cylZ(.17, .18), [0, 0, s * wd * .33]));
  const sp = M.piece('grease', { at: [fx, R, 0], ex: [mini ? 0 : .3, -.02, 0] }); sp.add('iron', cylZ(.06, wd * .68)); mirrorZ((s) => { mini ? leaf(sp, 0, .08, s * .42, 1.1, 4) : (sp.add('black', cylY(.13, .24), [-.18, .2, s * .45]), sp.add('black', cylY(.13, .24), [.18, .2, s * .45])); sp.add('steel', cylZ(.1, .16), [0, 0, s * wd * .33]); sp.add('dark', cylY(.035, .4), [.3, .2, s * .55]); }); M.anchor('grease', sp, [0, .06, wd * .33]);
  const hy = M.piece('hydraulic', { at: [fx + (mini ? .35 : .75), R + .1, .5], ex: [.7, .15, mini ? 1.2 : 1.6] }); hy.add('iron', box(.2, .2, .16, .03)); hy.add('iron', cylX(.07, .34), [-.1, .06, 0]); hy.add('steel', bar([0, -.08, .06], [-.5, -.1, .1], .022)); hy.add('steel', cylY(.018, .5), [.02, .3, 0]); M.anchor('hydraulic', hy, [0, .12, .05]);
  const bt = M.piece('battery', { at: [mini ? -.4 : .9, y0 + .12, hw - .3], ex: [0, -.05, mini ? 1.4 : 1.9] }); batteryBox(bt, 0, 0, 0, mini ? 1 : 2, mini ? .85 : 1); M.anchor('battery', bt, [0, .2, 0]);
  mirrorZ((s) => { const zf = hw - w * .56 - .03, p = M.wheel('tire', fx, R, s * zf, { ...W, type: 'rib', style: 'front', side: s, ex: [0, 0, s * 1.3] }); if (s > 0) M.anchor('tire', p, [0, 0, .15]);
    M.wheel('tire', bx, R, s * zf, { ...W, type: mini ? 'lug' : 'rib', side: s, ex: [0, 0, s * 1.6] }); M.wheel('tire', bx, R, s * (zf - w * 1.14), { ...W, type: mini ? 'lug' : 'rib', side: s, ex: [0, 0, s * .85] }); });
  M.span = o.span; M.view = o.view; M.viewX = o.viewX; return M.finish();
}
export const coach = () => bus({ L: 12, H: 3.45, wd: 2.5, y0: .36, R: .52, rim: .285, w: .29, fx: 3.45, bx: -2.75, span: 9, view: { az: .66, el: .13, dist: 24, ty: 1.6 }, viewX: { az: .72, el: .22, dist: 34, ty: 2.7 } });
export const minibus = () => bus({ mini: true, L: 6.6, H: 2.72, wd: 2.05, y0: .4, R: .385, rim: .205, w: .2, fx: 2.05, bx: -1.6, span: 6, view: { az: .7, el: .14, dist: 15.5, ty: 1.2 }, viewX: { az: .74, el: .23, dist: 23, ty: 2 } });
