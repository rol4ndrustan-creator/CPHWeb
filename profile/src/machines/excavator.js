// Hydraulic excavator, 30-35 t class.
import * as THREE from 'three';
import { Machine, box, cylX, cylY, cylZ, ext, at, mirrorZ, rail, bar, tube, ring, gear, circ, diesel, radiator, fan, batteryBox, lathe, torus, merge, cabin } from '../kit.js';
const P = Math.PI;
export default function excavator() {
  const M = new Machine(); M.pal = { paint: { color: 0xd9480f, roughness: .44, clearcoat: .3, clearcoatRoughness: .35, wear: .08 }, paint2: { color: 0x2b2d30 }, iron: { color: 0x55585c, roughness: .55 } }; M.dirt = { value: .85 }; M.dustH = 2.1;
  // undercarriage
  const u = M.piece('chassis', {}); u.add('paint2', box(2.2, .4, 1.5, .1), [0, .78, 0]); u.add('paint2', cylY(.75, .3), [0, 1.0, 0]);
  mirrorZ((s) => { u.add('paint2', ext([[-1.75, .32], [1.7, .32], [1.75, .72], [.7, .84], [-.7, .84], [-1.75, .72]], .36, .03, .08), [0, 0, s * 1.28]); mirrorZ((k) => u.add('paint2', at(box(1.5, .34, .5, .08), 0, 0, 0, 0, -k * s * .5, 0).translate(k * .75, .72, s * .82))); });
  const tr = (s) => { // track on one side
    const p = M.piece('drive', { at: [0, 0, s * 1.28], ex: [0, 0, s * 1.9] }), L = 1.72, r = .43, h = .52;
    const path = [], n = 48, per = 4 * L + 2 * P * r;
    for (let i = 0; i < n; i++) { let d = (i / n) * per, x, y, a; if (d < 2 * L) { x = -L + d; y = h + r; a = 0; } else if ((d -= 2 * L) < P * r) { a = -d / r; x = L + Math.sin(d / r) * r; y = h + Math.cos(d / r) * r; } else if ((d -= P * r) < 2 * L) { x = L - d; y = h - r; a = P; } else { d -= 2 * L; a = P - d / r; x = -L - Math.sin(d / r) * r; y = h - Math.cos(d / r) * r; } path.push([x, y, a]); }
    const shoe = merge([box(.2, .035, .6, .008), at(box(.028, .06, .6, .006), -.05, .035, 0), at(box(.028, .06, .6, .006), .05, .035, 0), at(box(.17, .08, .06, .015), 0, -.05, .1), at(box(.17, .08, .06, .015), 0, -.05, -.1)]);
    const im = new THREE.InstancedMesh(shoe, M.mat('drive', 'iron'), n); im.castShadow = im.receiveShadow = true; p.o.add(im); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), Z = new THREE.Vector3(0, 0, 1); let off = 0;
    const put = () => { for (let i = 0; i < n; i++) { let d = (((i / n) * per + off) % per + per) % per, x, y, a; if (d < 2 * L) { x = -L + d; y = h + r; a = 0; } else if ((d -= 2 * L) < P * r) { a = -d / r; x = L + Math.sin(d / r) * r; y = h + Math.cos(d / r) * r; } else if ((d -= P * r) < 2 * L) { x = L - d; y = h - r; a = P; } else { d -= 2 * L; a = P - d / r; x = -L - Math.sin(d / r) * r; y = h - Math.cos(d / r) * r; } m.compose(v.set(x, y, 0), q.setFromAxisAngle(Z, a), one); im.setMatrixAt(i, m); } im.instanceMatrix.needsUpdate = true; }; put();
    M.anims.push((t, dt, mo) => { if (M.e < .02) return; off += dt * .12 * mo; put(); });
    p.add('iron', gear(.4, 20, .09, .05, .16), [-L, h, 0]); p.add('iron', cylZ(.22, .4), [-L, h, 0]); ring((a, x, y) => p.add('steel', cylZ(.02, .03, .02, 6), [-L + x, h + y, s * .21]), 14, .18);
    p.add('iron', cylZ(.36, .12), [L, h, 0]); p.add('iron', cylZ(.2, .34), [L, h, 0]); for (let i = 0; i < 8; i++) p.add('iron', cylZ(.12, .3), [-1.25 + i * .36, .25, 0]); for (const x of [-.5, .5]) p.add('iron', cylZ(.09, .26), [x, .82, 0]); return p; };
  const t1 = tr(1); tr(-1); M.anchor('drive', t1, [-1.72, .7, .3]);
  // slewing ring
  const sr = M.piece('grease', { at: [0, 1.22, 0], ex: [0, .55, 0] }); sr.add('steel', lathe([[.62, -.08], [.82, -.08], [.82, .08], [.62, .08], [.62, -.08]], 72)); ring((a, x, z) => sr.add('iron', cylY(.022, .03, .022, 6), [x, .09, z]), 30, .72); sr.add('iron', gear(.62, 60, .12, .035, .5).rotateX(P / 2)); M.anchor('grease', sr, [.3, .1, .75]);
  // upper frame
  const U = M.piece('chassis', { at: [0, 1.36, 0], ex: [0, 1.0, 0] }); U.add('paint2', ext([[-2.5, 0], [1.4, 0], [1.4, .16], [-2.5, .16]], 2.7, .03)); mirrorZ((s) => U.add('paint2', ext([[.1, .1], [1.55, .1], [1.55, .55], [1.1, .7], [.1, .3]], .09, .015), [0, 0, s * .3])); M.anchor('chassis', U, [1.2, .2, 1.2]);
  // engine
  const e = M.piece('engine', { at: [-1.55, 1.86, 0], ex: [-.4, 2.3, 0], d: .2, rot: [0, P / 2, 0] }); diesel(e, { cyl: 6, L: 1.25, s: 1 }); M.anchor('engine', e, [0, .8, .1]);
  const rd = M.piece('engine', { at: [-1.6, 2.05, -1.12], ex: [-.4, 1.2, -1.7], rot: [0, P / 2, 0] }); radiator(rd, .95, .95, 0, 0, 0, .14); fan(rd, .42, -.18, 0, 0, 7);
  // hydraulics: pump, valve, tank, swing motor
  const pu = M.piece('hydraulic', { at: [-1.55, 1.95, .92], ex: [-.4, 1.2, 1.5] }); pu.add('iron', cylZ(.2, .5)); pu.add('iron', box(.34, .3, .24, .04), [0, 0, .2]); pu.add('steel', tube([[.1, .15, .2], [.4, .35, .2], [.8, .3, .1], [1.2, .1, -.2]], .035, 20, 8)); pu.add('dark', tube([[-.1, .15, .2], [.3, .45, .3], [.9, .4, .2]], .03, 20, 8)); M.anchor('hydraulic', pu, [0, .2, .3]);
  const vb = M.piece('hydraulic', { at: [-.35, 1.78, -.1], ex: [.1, 1.7, 0], d: .1 }); vb.add('iron', box(.7, .34, .42, .03)); for (let i = 0; i < 7; i++) { vb.add('steel', cylZ(.04, .56), [-.28 + i * .093, .05, 0]); vb.add('dark', tube([[-.28 + i * .093, .17, 0], [-.28 + i * .093, .32, .02], [-.1 + i * .06, .4, .2]], .022, 10, 6)); }
  const sw = M.piece('hydraulic', { at: [.2, 1.8, 0], ex: [.2, 2.3, 0], d: .15 }); sw.add('iron', cylY(.2, .5)); sw.add('iron', cylY(.26, .12), [0, -.2, 0]); sw.add('steel', gear(.13, 14, .14, .03, .02).rotateX(P / 2), [0, -.42, 0]);
  const tk = M.piece('hydraulic', { at: [-.55, 2.05, -.95], ex: [.2, .8, -1.7] }); tk.add('paint', box(.85, .95, .62, .06)); tk.add('dark', cylY(.09, .07), [.15, .5, 0]);
  // body panels
  const hd = M.piece('body', { at: [-1.6, 2.5, 0], ex: [-.5, 3.4, 0] }); hd.add('paint', ext([[-.75, .0], [.75, 0], [.75, .22], [.6, .3], [-.6, .3], [-.75, .2]], 2.64, .04, .06)); for (let i = 0; i < 6; i++) hd.add('dark', box(.5, .02, .04, .005), [-.2, .31, -.5 + i * .09]); hd.add('dark', cylY(.07, .3), [.4, .4, .7]); hd.add('dark', rail([[-.65, .3, 1.2], [-.65, .62, 1.2], [.6, .62, 1.2], [.6, .3, 1.2]], .018));
  mirrorZ((s) => { const d = M.piece('body', { at: [-1.6, 2.02, s * 1.3], ex: [-.6, .5, s * (2.5)] }); d.add('paint', box(1.48, .95, .05, .02)); for (let i = 0; i < 9; i++) d.add('dark', box(.5, .022, .03, .004), [-.3, -.2 + i * .06, s * .022]); d.add('dark', box(.1, .05, .03, .01), [.55, 0, s * .03]); });
  const cw = M.piece('body', { at: [-2.55, 1.5, 0], ex: [-2.2, .4, 0] }); const c = []; for (let i = 0; i <= 14; i++) { const a = -1.0 + (2.0 * i) / 14; c.push([Math.sin(a) * 1.6, -(Math.cos(a) * 1.2 - .55)]); } cw.add('paint', ext([[-1.34, .1, 0], ...c.slice().map(([x, y]) => [x, y, .02]), [1.34, .1, 0]], 1.05, .07).rotateX(-P / 2).rotateY(P / 2).translate(.05, .55, 0)); cw.add('red', box(.02, .1, 1.2, .005), [-.61, .4, 0]);
  const bxs = M.piece('body', { at: [.55, 1.95, -.95], ex: [.6, .6, -1.6] }); bxs.add('paint', ext([[-.55, -.4], [.8, -.4], [.8, 0], [.5, .35], [-.55, .42]], .75, .04, .06)); bxs.add('dark', rail([[.7, .05, -.3], [.7, .75, -.3], [-.4, .95, -.3], [-.4, .4, -.3]], .018));
  const cb = M.piece('body', { at: [.55, 1.55, .9], ex: [1.0, 2.9, 1.0] }); cabin(cb, { r: [-.75, -.78, -.72], f: [.78, .88, .5], y: [0, .42, 1.72], w: .96, over: .03, b: .11 }); mirrorZ((s) => cb.add('lamp', box(.06, .08, .16, .02), [.52, 1.88, s * .28])); cb.add('dark', bar([.82, .5, .5], [.98, 1.2, .66], .014)); cb.add('dark', box(.05, .34, .18, .03), [.98, 1.3, .68]);
  cw.decal('EX 12', 1.1, .34, [-.63, .62, 0], [0, -P / 2, 0]);
  const bt = M.piece('battery', { at: [.55, 1.75, -.95], ex: [1.9, .2, -2.6] }); batteryBox(bt, 0, 0, 0, 2, 1); M.anchor('battery', bt, [0, .2, 0]);
  // working arm
  const J = [.75, 1.95, 0];
  const bm = M.piece('body', { at: J, ex: [1.4, .9, 0] }); bm.add('paint', ext([[-.12, -.12, .1], [.25, -.14, .1], [2.5, 1.5, .5], [5.0, 1.62, .1], [5.08, 1.86, .08], [4.7, 2.0, .1], [2.35, 2.24, .6], [.9, 1.3, .3], [-.15, .16, .1]], .46, .03)); bm.add('iron', cylZ(.14, .62)); bm.decal('EX 12', 1.0, .26, [3.7, 1.86, .235]); bm.add('iron', cylZ(.12, .6), [4.98, 1.75, 0]); bm.add('iron', cylZ(.1, .72), [2.15, 1.45, 0]); bm.add('iron', box(.3, .26, .1, .03), [2.5, 2.28, 0]);
  mirrorZ((s) => bm.add('dark', tube([[.2, .3, s * .12], [1.1, 1.45, s * .13], [2.4, 2.3, s * .14], [4.2, 2.14, s * .14]], .022, 24, 6)));
  const st = M.piece('body', { at: [4.98, 1.75, 0], ex: [1.1, .5, 0], parent: bm }); st.add('paint', ext([[-.75, .28, .1], [-.55, .5, .1], [.2, .22, .1], [.22, -.2, .1], [.12, -2.55, .06], [-.14, -2.55, .06], [-.32, -.25, .2]], .36, .025)); st.add('iron', cylZ(.1, .5)); st.add('iron', cylZ(.08, .46), [0, -2.5, 0]); st.add('iron', cylZ(.07, .5), [-.62, .4, 0]);
  const bk = M.piece('grease', { at: [0, -2.5, 0], ex: [.3, -.7, 0], parent: st }); const bs = [[.12, .15, .06], [.3, -.12, .1], [.18, -.75, .3], [-.35, -1.12, .4], [-1.0, -.92, .3], [-1.22, -.55, .03], [-1.14, -.5, .02], [-.94, -.8, .25], [-.38, -.98, .35], [.05, -.68, .25], [.14, -.2, .1], [-.1, .08, .05]];
  bk.add('iron', ext(bs, 1.2, .012, .1)); mirrorZ((s) => bk.add('iron', ext([[.15, .12], [.3, -.12], [.18, -.75, .3], [-.35, -1.12, .4], [-1.0, -.92, .3], [-1.22, -.55, .03], [-.1, .1]], .06, .012), [0, 0, s * .6])); for (let i = 0; i < 5; i++) bk.add('steel', ext([[-1.18, -.62], [-1.5, -.3, .01], [-1.12, -.46]], .12, .015), [0, 0, -.5 + i * .25]); bk.add('steel', cylZ(.09, .5)); bk.add('steel', cylZ(.08, .5), [.24, .02, 0]);
  const lk = M.piece('grease', { at: [.02, -2.0, 0], parent: st, ex: [.5, 0, 0] }); lk.add('iron', bar([0, 0, .22], [.42, -.1, .22], .05)); lk.add('iron', bar([0, 0, -.22], [.42, -.1, -.22], .05)); lk.add('iron', bar([.42, -.1, 0], [.26, -.5, 0], .07)); lk.add('steel', cylZ(.055, .56), [.42, -.1, 0]);
  mirrorZ((s) => M.ram('hydraulic', U, [1.2, .35, s * .36], bm, [2.15, 1.45, s * .36], .1, .6).off.set(.2, -.3, s * 1.3));
  M.ram('hydraulic', bm, [2.5, 2.36, 0], st, [-.62, .4, 0], .105, .62).off.set(0, .9, 0); M.ram('hydraulic', st, [.3, -.1, 0], lk, [.42, -.1, 0], .085, .6).off.set(.7, .2, 0);
  st.add('iron', box(.2, .2, .1, .03), [.24, -.1, 0]);
  M.arm = [bm, st, bk]; bm.o.rotation.z = -.12; st.o.rotation.z = -.35; bk.o.rotation.z = -.15;
  M.anims.push((t, dt, m) => { const k = m * (M.work ?? 1); bm.o.rotation.z = -.12 + Math.sin(t * .5) * .07 * k; st.o.rotation.z = -.35 + Math.sin(t * .5 + 1) * .16 * k; bk.o.rotation.z = -.15 + Math.sin(t * .5 + 1.7) * .28 * k; });
  M.span = 9; M.view = { az: .62, el: .17, dist: 25, ty: 2.1, tx: 1.8 }; M.viewX = { az: .66, el: .25, dist: 34, ty: 3, tx: 1.6 };
  return M.finish();
}
