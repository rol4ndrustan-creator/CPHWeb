// Rigid mining haul truck, about 100 t class. x forward, metres.
import { Machine, box, cylX, cylY, cylZ, ext, at, mirrorZ, rail, bar, tube, ring, sphere, diesel, radiator, fan, batteryBox, lathe, cabin, chevron } from '../kit.js';
export default function dump() {
  const M = new Machine(), R = 1.35, rim = .66, w = .82, fx = 3.05, bx = -1.95; M.pal = { paint: { color: 0xe39a00, roughness: .46, clearcoat: .3, clearcoatRoughness: .35, wear: .08 }, paint2: { color: 0x2c2e31 } }; M.dirt = { value: .8 }; M.dustH = 3.2;
  // frame
  const f = M.piece('chassis', { ex: [0, 0, 0] });
  mirrorZ((s) => { f.add('paint2', ext([[-4.0, 1.75], [-3.7, 1.42], [-1.2, 1.36], [1.2, 1.28], [4.3, 1.28], [4.3, 1.68], [1.4, 1.72], [-.6, 1.98], [-3.6, 2.06], [-4, 2]], .2, .025, .1), [0, 0, s * .62]); });
  for (const x of [-3.7, -2.6, -.4, 1.2, 4.1]) f.add('paint2', cylZ(.13, 1.2), [x, 1.62, 0]);
  f.add('paint', box(.35, .55, 5.0, .06), [4.35, 1.35, 0]); // bumper
  mirrorZ((s) => { f.add('dark', box(.1, .3, .8, .03), [4.55, 1.35, s * 1.6]); f.add('paint2', at(box(.5, 1.1, .3, .05), fx, 1.7, s * .85)); });
  M.anchor('chassis', f, [-3.4, 1.9, .7]);
  // engine
  const e = M.piece('engine', { at: [2.35, 1.95, 0], ex: [-.2, 1.9, 0], d: .3 }); diesel(e, { cyl: 6, L: 2.3, v: true, s: 1.45 });
  M.anchor('engine', e, [.2, 1.3, .5]);
  const c = M.piece('engine', { at: [4.15, 2.45, 0], ex: [2.8, .2, 0], d: .1 }); radiator(c, 2.3, 1.75, 0, 0, 0, .22); fan(c, .8, -.35, 0, 0, 9);
  // transmission + drive line
  const tr = M.piece('drive', { at: [.45, 1.6, 0], ex: [-.9, 1.7, 0], d: .35 });
  tr.add('iron', cylX(.42, .5, .5)); tr.add('iron', box(.9, .7, .72, .1), [-.6, 0, 0]); tr.add('steel', cylX(.12, .3), [-1.15, 0, 0]); ring((a, x, y) => tr.add('steel', cylX(.02, .04, .02, 6), [.27, y, x]), 14, .4);
  for (let i = 0; i < 6; i++) tr.add('iron', box(.03, .76, .78, .01), [-.95 + i * .14, 0, 0]);
  const ax = M.piece('drive', { at: [bx, R, 0], ex: [0, 1.15, 0], d: .2 });
  ax.add('iron', cylZ(.34, 3.3)); ax.add('iron', sphere(.62, 32).scale(.85, 1, 1)); ax.add('iron', cylX(.3, .7, .42), [.7, .02, 0]); ax.add('steel', cylX(.1, 1.1), [1.5, .1, 0]);
  mirrorZ((s) => { ax.add('steel', cylZ(.44, .5, .44, 40), [0, 0, s * 1.75]); ring((a, x, y) => ax.add('steel', cylZ(.025, .05, .025, 6), [x, y, s * 2.02]), 20, .38); });
  M.anchor('drive', ax, [.5, .5, .6]);
  // hydraulics: hoist rams, steering, tank, pumps
  const ht = M.piece('hydraulic', { at: [-.1, 1.35, 1.35], ex: [0, .4, 2.6] });
  ht.add('paint', box(1.35, .8, .72, .12)); ht.add('dark', cylY(.09, .08), [.35, .44, 0]); ht.add('glass', box(.06, .3, .02, .01), [.45, 0, .37]); for (const k of [-.4, .1]) ht.add('dark', box(.05, .84, .76, .02), [k, 0, 0]);
  const pm = M.piece('hydraulic', { at: [.95, 1.35, .55], ex: [.2, .9, 2.4] }); pm.add('iron', cylX(.17, .5)); pm.add('iron', box(.2, .3, .3, .04), [-.3, 0, 0]); pm.add('dark', tube([[-.3, .12, 0], [-.6, .3, .2], [-1, .1, .5]], .045, 16, 8));
  // fuel tank
  const ft = M.piece('chassis', { at: [-.1, 1.35, -1.35], ex: [0, .4, -2.6] }); ft.add('paint', box(1.35, .8, .72, .12)); for (const k of [-.4, .1]) ft.add('dark', box(.05, .84, .76, .02), [k, 0, 0]);
  // body
  const bd = M.piece('body', { at: [-3.55, 2.15, 0], ex: [-1.4, 3.3, 0], d: .15 });
  const side = [[-1.0, .55, .1], [-.6, .25, .1], [3.6, -.05, .15], [4.6, 1.55, .1], [4.65, 1.95, .06], [-1.0, 1.55, .06]];
  mirrorZ((s) => { bd.add('paint', ext(side, .12, .03), [0, .35, s * 2.45]); bd.add('paint', box(5.75, .22, .26, .05), [1.82, 2.12, s * 2.45], null);
    for (let i = 0; i < 7; i++) { const x = -.55 + i * .72; bd.add('paint', box(.16, 1.5 + (i < 2 ? -.1 : .05), .16, .03), [x, 1.42 - i * .03, s * 2.56]); } });
  bd.add('paint', ext([[-1.05, .75, 0], [-.6, .5], [3.55, .2], [4.6, 1.85], [6.75, 2.32], [6.75, 2.44], [4.5, 2.0], [3.45, .38], [-.6, .66], [-1.05, .92, 0]], 4.9, .02, .06));
  for (let i = 0; i < 6; i++) bd.add('paint', box(.2, .2, 4.8, .03), [-.35 + i * .72, .44 - i * .052, 0]);
  mirrorZ((s) => { bd.add('paint', ext([[3.5, .1], [4.65, 1.8], [6.7, 2.26], [6.7, 2.4], [4.5, 1.98], [3.3, .3]], .14, .02), [0, 0, s * .75]); bd.add('iron', cylZ(.16, .3), [0, .22, s * .62]); });
  for (let i = 0; i < 3; i++) bd.add('paint', box(.14, .14, 4.9, .03), [5 + i * .72, 2.14 + i * .15, 0]);
  M.bed = bd;
  mirrorZ((s) => { M.ram('hydraulic', f, [.35, 1.5, s * .95], bd, [3.25, .28, s * .95], .15, .56).off.set(0, 0, s * 1.7); });
  M.anchor('hydraulic', ht, [0, .5, .3]);
  M.anims.push((t, dt, m) => { bd.o.rotation.z = m * M.e * 0 + (M.tip || 0); });
  // deck, cab, rails, ladder
  const dk = M.piece('body', { at: [3.2, 3.25, 0], ex: [.6, 3.0, 0], d: .1 });
  dk.add('paint', box(2.5, .12, 5.0, .03)); dk.add('paint2', box(1.6, .5, .12, .03), [0, -.3, 2.2]); dk.add('paint2', box(1.6, .5, .12, .03), [0, -.3, -2.2]);
  dk.add('dark', rail([[1.2, .1, -2.42], [1.2, 1.0, -2.42], [1.2, 1.0, .1], [1.2, .1, .1]], .022)); dk.add('dark', rail([[1.2, .55, -2.42], [1.2, .55, .1]], .018)); dk.add('dark', rail([[1.2, 1, -2.42], [-1.1, 1, -2.42], [-1.1, .1, -2.42]], .022)); dk.add('dark', bar([1.2, .55, -2.42], [-1.1, .55, -2.42], .018)); for (const z of [-1.8, -1.2, -.5]) dk.add('dark', bar([1.2, 0, z], [1.2, 1, z], .02)); for (const x of [-.4, .4]) dk.add('dark', bar([x, 0, -2.42], [x, 1, -2.42], .02));
  dk.add('paint', box(1.0, .55, .9, .06), [.2, .33, -1.4]); dk.add('dark', cylY(.24, .5), [.2, .75, -1.4]); // air cleaner
  mirrorZ((s) => { dk.add('paint', ext([[-1.4, 0], [1.25, 0], [1.25, .12], [-1.4, .12]], .9, .03), [0, -.28, s * 2.02]); dk.add('lamp', cylX(.13, .06), [1.42, -1.1, s * 1.55]); dk.add('lamp', cylX(.13, .06), [1.42, -1.1, s * 1.95]); dk.add('dark', box(.12, .36, .95, .05), [1.34, -1.1, s * 1.75]); });
  const cb = M.piece('body', { at: [3.35, 3.32, 1.45], ex: [.8, 4.5, .5], d: .05 });
  cabin(cb, { r: [-.85, -.85, -.85], f: [.8, .92, .7], y: [0, .72, 1.62], w: 1.5, over: .22 });
  cb.add('dark', box(.06, .46, .24, .03), [1.02, 1.2, 1.12]); cb.add('dark', bar([.8, 1.5, .7], [1.02, 1.42, 1.12], .015)); cb.add('amber', cylY(.07, .13), [-.4, 1.83, 0]); mirrorZ((s) => cb.add('lamp', box(.06, .1, .2, .02), [.86, 1.68, s * .5]));
  cb.decal('HT 07', .8, .26, [-.1, .36, .763]); dk.decal('07', .62, .42, [1.262, -.72, -1.75], [0, Math.PI / 2, 0]); f.decal(chevron(), 4.6, .3, [4.533, 1.35, 0], [0, Math.PI / 2, 0], 1024);
  const ld = M.piece('body', { at: [4.6, 1.2, -.2], ex: [1.5, 0, 0] }); mirrorZ((s) => ld.add('dark', bar([0, .1, s * .28 - 1.2], [-.12, 2.1, s * .28 + .9], .025))); for (let i = 0; i < 8; i++) ld.add('dark', box(.12, .03, .56, .01), [-.015 * i, .2 + i * .25, -1.2 + .26 * i + .02]);
  // electrics
  const bt = M.piece('battery', { at: [4.45, 1.85, 1.75], ex: [1.5, 0, 2.0] }); batteryBox(bt, 0, 0, 0, 4, 1.05); bt.add('dark', box(.75, .05, 1.4, .02), [0, -.13, 0]); M.anchor('battery', bt, [0, .2, .3]);
  // suspension + greased pins
  mirrorZ((s) => { const p = M.piece('grease', { at: [fx, R, s * 1.35], ex: [0, .5, s * 1.0], d: .1 }); p.add('steel', cylY(.17, .9), [0, .75, -.2 * s]); p.add('chrome', cylY(.13, .5), [0, .35, -.2 * s]); p.add('iron', cylZ(.3, .5), [0, 0, s * .1]); p.add('iron', box(.4, .5, .3, .06), [0, 0, -.2 * s]); if (s > 0) M.anchor('grease', p, [0, 1.1, .1]);
    const q = M.piece('grease', { at: [-3.3, 1.75, s * .85], ex: [-1.1, .2, s * .8] }); q.add('steel', cylY(.14, .8)); q.add('chrome', cylY(.1, .5), [0, -.45, 0]); q.add('iron', cylZ(.16, .3), [0, .4, 0]); });
  // wheels
  const W = { R, rim, w, type: 'otr' };
  mirrorZ((s) => { const p = M.wheel('tire', fx, R, s * 1.98, { ...W, style: 'otr', side: s, mat: 'paint', ex: [0, 0, s * 2.3] }); if (s > 0) M.anchor('tire', p, [0, 0, .5]);
    M.wheel('tire', bx, R, s * 2.12, { ...W, style: 'otr', side: s, mat: 'paint', ex: [-.3, 0, s * 3.4] }); M.wheel('tire', bx, R, s * 1.2, { ...W, style: 'truck', side: s, ex: [-.3, 0, s * 1.75] }); });
  M.span = 10; M.view = { az: .72, el: .2, dist: 26, ty: 2.1 }; M.viewX = { az: .74, el: .3, dist: 37, ty: 3.5 };
  return M.finish();
}
