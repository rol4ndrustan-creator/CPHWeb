// Oil: what a drop holds, mineral and synthetic base oil, additives at work, and oil inside an engine.
import * as THREE from 'three';
import { Machine, box, cylX, cylY, cylZ, at, tube, torus, sphere, merge, ring, bar, ext, lathe, circ, gear } from '../kit.js';
const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, rr = (a, b) => a + (b - a) * rnd();
// Molecules are drawn as smooth bead chains.
const chain = (pts, r) => [tube(pts, r * .62, pts.length * 3, 7), ...pts.map((p) => at(sphere(r, 10), ...p))];
const zig = (n, s = .1, a = .035) => Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * s, i % 2 ? a : -a, 0]);
export const paoGeo = () => { const m = zig(11), g = chain(m, .046); for (const [i, d] of [[3, 1], [5, -1], [7, 1]]) g.push(...chain(Array.from({ length: 5 }, (_, k) => [m[i][0] + (k % 2 ? .03 : -.0), m[i][1] + d * (.09 + k * .088), 0]), .042)); return merge(g); };
const mineral = [
  () => merge(chain(zig(15), .046)),
  () => { const g = chain(zig(6).map(([x, y]) => [x + .42, y, 0]), .046); for (let k = 0; k < 2; k++) { const c = Array.from({ length: 7 }, (_, i) => [Math.cos((i / 6) * P * 2) * .13 - .02 - k * .235, Math.sin((i / 6) * P * 2) * .13, 0]); g.push(...chain(c, .046)); } return merge(g); },
  () => { const g = chain(zig(8), .046); g.push(...chain([[-.1, .1, .0], [-.12, .2, .05], [-.05, .28, .1]], .042)); return merge(g); },
  () => merge(chain(zig(4), .05)),
  () => { const g = []; for (let k = 0; k < 3; k++) { const c = Array.from({ length: 7 }, (_, i) => [Math.cos((i / 6) * P * 2) * .13 + (k - 1) * .232, Math.sin((i / 6) * P * 2) * .13, 0]); g.push(...chain(c, .046)); } return merge(g); },
];
const coil = (n = 40, R = .2, sp = .5) => { const o = []; for (let i = 0; i < n; i++) { const a = i * .62; o.push(V(Math.cos(a) * R * (1 + .3 * Math.sin(i * .9)), ((i / n) - .5) * sp, Math.sin(a) * R * (1 + .3 * Math.cos(i * 1.3)))); } return o; };
const polar = () => { const g = [at(sphere(.075, 14), 0, 0, 0)]; return { head: merge(g), tail: merge(chain(Array.from({ length: 6 }, (_, k) => [.1 + k * .075, k % 2 ? .025 : -.025, 0]), .03)) }; };
function cloud(M, sys, mat, geo, n) { const m = new THREE.InstancedMesh(geo, M.mat(sys, mat), n); m.castShadow = true; m.frustumCulled = false; M.group.add(m); return m; }
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), s1 = V(1, 1, 1), v3 = V(0, 0, 0);

/* What a drop holds */
export function drop() {
  seed = 11; const M = new Machine(), C = V(0, 2.3, 0), RD = 1.72, items = [];
  const shellP = M.piece('shell', { at: [0, 2.3, 0] }); const sg = new THREE.IcosahedronGeometry(RD, 24), sm = shellP.use('shell', sg); sm.castShadow = false; const p0 = sg.attributes.position.array.slice();
  const groups = [['base', 'oil', paoGeo(), 88, -3.1], ['vm', 'red', merge([tube(coil(), .04, 160, 7)]), 6, 0], ['add', 'graph', null, 0, 3.1]], po = polar();
  const mk = (sys, mat, geo, n, x, sc = 1, link) => { const im = cloud(M, sys, mat, geo, n), L = link || Array.from({ length: n }, () => { const a = V(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize().multiplyScalar(RD * .8 * Math.cbrt(rnd())), b = V(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize().multiplyScalar((sys === 'base' ? 1.3 : sys === 'vm' ? .85 : 1.0) * Math.cbrt(rnd())); return { a, b: b.add(V(x, 0, 0)), r: V(rr(0, 6), rr(0, 6), rr(0, 6)), w: rr(.1, .35), sc }; }); items.push({ im, L }); return L; };
  mk('base', 'oil', groups[0][2], 88, -3.0, .92); mk('vm', 'red', groups[1][2], 7, .15, 1.15); const L = mk('add', 'steel', po.head, 26, 3.0, 1.15); mk('add', 'graph', po.tail, 26, 3.0, 1.15, L);
  for (const [k, x, y] of [['base', -3, 1.45], ['vm', .15, 1.2], ['add', 3, 1.25]]) { const p = M.piece('chassis', { at: [x, 2.3 + y, 0] }); M.anchor(k, p, [0, 0, 0]); }
  M.split = 0; M.goal = 0;
  M.anims.push((t, dt, m) => {
    M.split += (M.goal - M.split) * (1 - Math.exp(-2.4 * dt)); const s = M.split; sm.visible = s < .92; M.mat('shell', 'shell').opacity = .26 * (1 - s); shellP.o.scale.setScalar(1 + s * .5);
    const a = sg.attributes.position; for (let i = 0; i < a.count; i++) { const x = p0[i * 3], y = p0[i * 3 + 1], z = p0[i * 3 + 2], k = 1 + .035 * Math.sin(x * 2 + t * 1.3) + .03 * Math.sin(y * 2.4 - t * 1.1) + .02 * Math.sin(z * 3 + t); a.setXYZ(i, x * k, y * k, z * k); } a.needsUpdate = true; sg.computeVertexNormals();
    for (const { im, L } of items) { L.forEach((o, i) => { v3.copy(o.a).lerp(o.b, s).add(C); v3.y += Math.sin(t * o.w * 2 + o.r.x) * .05; e4.set(o.r.x + t * o.w * m, o.r.y + t * o.w * .7 * m, o.r.z); m4.compose(v3, q4.setFromEuler(e4), s1.clone().multiplyScalar(o.sc)); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; }
  });
  M.span = 6; M.view = { az: .3, el: .1, dist: 11, ty: 2.3 }; M.viewX = { az: .12, el: .1, dist: 15, ty: 2.2 }; return M.finish();
}

/* Mineral and synthetic side by side, sheared between two steel faces */
export function base() {
  seed = 23; const M = new Machine(), wx = 3.5, gap = 1.75, y0 = 1.15, mv = [];
  for (const [sys, x] of [['mineral', -2.35], ['synthetic', 2.35]]) { const b = M.piece(sys, { at: [x, 0, 0] }), tp = M.piece(sys, { at: [x, 0, 0] }); b.add('steel', box(wx + .3, .28, 1.7, .05), [0, y0 - .17, 0]); tp.add('steel', box(wx + .3, .28, 1.7, .05), [0, y0 + gap + .17, 0]); M.anchor(sys, tp, [0, y0 + gap + .5, 0]); mv.push([tp, x, sys]); }
  const sets = []; const put = (sys, mat, geo, L) => sets.push({ im: cloud(M, sys, mat, geo, L.length), L, sys });
  const lanes = 6; mineral.forEach((f, k) => { const L = []; for (let i = 0; i < [16, 13, 16, 14, 9][k]; i++) L.push({ x: rr(-1.6, 1.6), y: rr(.12, gap - .12), z: rr(-.62, .62), r: rr(-1.4, 1.4), ry: rr(0, 6), w: rr(.4, 1.6), p: rr(0, 6) }); put('mineral', k % 2 ? 'pale' : 'oil', f(), L); });
  const imp = []; for (let i = 0; i < 12; i++) imp.push({ x: rr(-1.6, 1.6), y: rr(.15, gap - .15), z: rr(-.6, .6), r: 0, ry: 0, w: 1, p: rr(0, 6) }); put('mineral', 'soot', new THREE.DodecahedronGeometry(.085, 0), imp);
  const L = []; for (let j = 0; j < lanes; j++) for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) L.push({ x: -1.36 + i * .91 + (j % 2) * .4, y: .19 + (j * (gap - .38)) / (lanes - 1), z: -.52 + k * .52, r: 0, ry: 0, w: 0, p: j }); put('synthetic', 'oil', (() => { const g = paoGeo(); g.scale(.78, .36, .9); return g; })(), L);
  let ph = 0; M.anims.push((t, dt, m) => { ph += dt * m; for (const [o, x, s] of mv) o.o.position.x = x + Math.sin(ph * .8) * .16;
    for (const { im, L, sys } of sets) { const X = sys === 'mineral' ? -2.35 : 2.35; L.forEach((o, i) => { const sh = (o.y / gap) * Math.sin(ph * .8) * .16, dr = sys === 'mineral' ? ph * .1 * (.4 + o.y / gap) : ph * .16 * (.25 + o.y / gap); let x = ((o.x + dr + 1.75) % 3.5 + 3.5) % 3.5 - 1.75; const e = Math.min(1, (1.75 - Math.abs(x)) * 5), j = sys === 'mineral' ? .06 : .008;
      v3.set(X + x + sh, y0 + o.y + Math.sin(t * 2.1 * o.w + o.p) * j, o.z + Math.cos(t * 1.7 * o.w + o.p) * j); e4.set(sys === 'mineral' ? o.ry : 0, sys === 'mineral' ? o.ry * .3 : 0, o.r + (sys === 'mineral' ? Math.sin(t * o.w + o.p) * .5 : 0)); m4.compose(v3, q4.setFromEuler(e4), s1.clone().multiplyScalar(e)); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; } });
  M.span = 6; M.view = M.viewX = { az: .16, el: .13, dist: 14, ty: 1.95 }; return M.finish();
}

/* Six additive families, each doing its job */
export function additives() {
  seed = 41; const M = new Machine(), po = polar(), cell = (i) => [((i % 3) - 1) * 3.0, i < 3 ? 3.78 : 1.2, 0], names = ['detergent', 'dispersant', 'antiwear', 'antioxidant', 'viscosity', 'antifoam'];
  names.forEach((n, i) => { const [x, y] = cell(i), d = M.piece(n, { at: [x, y - .75, 0] }); d.add('white', cylY(1.12, .1, 1.12, 64)); M.anchor(n, d, [0, -.05, 1.1]); });
  const P0 = (i, o = {}) => M.piece(names[i], { at: cell(i), ...o }), spin = (p, a, b) => M.anims.push((t, dt, m) => { p.o.rotation.y = t * a * m; if (b) p.o.rotation.x = Math.sin(t * .5) * b; });
  const star = (p, n, R, head = 'steel', inward = true, core = null) => { for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + .5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.4, d = V(Math.cos(a) * r, y, Math.sin(a) * r), q = new THREE.Quaternion().setFromUnitVectors(V(1, 0, 0), d); const h = po.head.clone().applyQuaternion(q).translate(d.x * R, d.y * R, d.z * R), t = po.tail.clone().applyQuaternion(q).translate(d.x * R, d.y * R, d.z * R); p.add(head, h); p.add('graph', t); } };
  // detergent: alkaline core with tails, acid particles are absorbed
  const de = P0(0); de.add('white', sphere(.26, 24)); star(de, 26, .28); spin(de, .3, .1);
  for (let k = 0; k < 6; k++) { const a = P0(0); a.add('red', new THREE.OctahedronGeometry(.075, 1)); M.anims.push((t) => { const u = (t * .22 + k / 6) % 1, r = 1.15 * (1 - u) + .25, an = k * 1.05 + u * 1.5; const c = cell(0); a.o.position.set(c[0] + Math.cos(an) * r, c[1] + Math.sin(k * 2) * .4 * (1 - u), Math.sin(an) * r); a.o.scale.setScalar(u > .85 ? (1 - u) / .15 : 1); }); }
  // dispersant: soot held apart
  const c2 = [[-.42, .18, .1], [.4, .3, -.2], [.12, -.32, .3]]; c2.forEach((c, k) => { const p = P0(1); p.add('soot', new THREE.IcosahedronGeometry(.17, 1)); star(p, 14, .19); M.anims.push((t, dt, m) => { const b = cell(1); p.o.position.set(b[0] + c[0] * (1 + .1 * Math.sin(t + k)), b[1] + c[1] + Math.sin(t * .8 + k * 2) * .05, c[2]); p.o.rotation.y = t * .25 * m + k; }); p.o.scale.setScalar(.72); });
  // anti-wear: sacrificial film on steel
  const aw = P0(2), rough = []; aw.add('steel', box(1.7, .22, 1.0, .02), [0, -.46, 0]); for (let i = 0; i < 26; i++) rough.push(at(sphere(rr(.06, .13), 10).scale(1, .55, 1), rr(-.78, .78), -.35, rr(-.42, .42))); aw.add('steel', rough); aw.add('red', box(1.72, .035, 1.02, .015), [0, -.265, 0]);
  for (let i = 0; i < 28; i++) { const x = -.76 + (i % 7) * .253, z = -.36 + Math.floor(i / 7) * .24; aw.add('steel', po.head.clone().scale(.7, .7, .7).translate(x, -.2, z)); aw.add('graph', po.tail.clone().scale(.6, .7, .7).rotateZ(P / 2).translate(x, -.2, z)); }
  const sl = P0(2); sl.add('steel', box(1.5, .2, .9, .02)); M.anims.push((t, dt, m) => { const b = cell(2); sl.o.position.set(b[0] + Math.sin(t * 1.1) * .16 * m, b[1] + .42, 0); });
  // antioxidant: free radicals neutralised
  const ox = P0(3); for (const s of [-1, 1]) ox.add('oil', paoGeo().rotateZ(s * .3).translate(s * .12, s * .32, 0)); for (let k = 0; k < 5; k++) { const g = P0(3); g.add('red', sphere(.07, 14)); const h = P0(3); h.add('white', sphere(.1, 16)); h.add('steel', torus(.15, .012, 28, 6)); M.anims.push((t) => { const u = (t * .25 + k / 5) % 1, b = cell(3), a = k * 1.26, r = 1.05 - Math.min(u * 2, 1) * .55; const x = b[0] + Math.cos(a) * r, y = b[1] + Math.sin(a) * r * .7, z = .35; g.o.position.set(x, y, z); g.o.scale.setScalar(u > .5 ? Math.max(0, 1 - (u - .5) * 6) + .001 : 1); h.o.position.set(b[0] + Math.cos(a) * .42, b[1] + Math.sin(a) * .3, z + .02); h.o.rotation.y = t + k; }); }
  // viscosity improver: coil opens with heat
  const vp = P0(4), vg = tube(coil(60, .3, .7), .042, 200, 7), vm = vp.use('red', vg); M.anims.push((t) => { const h = .5 + .5 * Math.sin(t * .7); vm.scale.set(.75 + h * .85, .75 + h * .75, .75 + h * .85); vm.rotation.y = t * .3; });
  // antifoam: bubbles collapse
  for (let k = 0; k < 11; k++) { const b = P0(5), m = b.use('clear', new THREE.SphereGeometry(.2, 24, 16)); m.castShadow = false; const rs = V(rr(-.6, .6), 0, rr(-.4, .4)), s0 = rr(.55, 1.2); M.anims.push((t) => { const u = (t * .2 + k / 11) % 1, c = cell(5); b.o.position.set(c[0] + rs.x, c[1] - .55 + u * 1.15, rs.z); b.o.scale.setScalar(u > .8 ? Math.max(.001, s0 * (1 + (u - .8) * 1.5) * (1 - (u - .8) / .2)) : s0 * Math.min(1, u * 5)); }); }
  const fl = P0(5); fl.add('oil', cylY(.95, .22, .95, 56), [0, -.58, 0]); fl.add('steel', ring((a, x, z) => at(sphere(.045, 10), x, -.44, z), 9, .6));
  M.span = 7; M.view = M.viewX = { az: .1, el: .1, dist: 17, ty: 2.3 }; return M.finish();
}

/* Oil inside a running four-cylinder */
export function engine() {
  const M = new Machine(), N = 4, pitch = .98, cr = .42, rod = 1.35, bore = .4, cy = 1.15, X = (i) => (i - 1.5) * pitch, ph = [0, P, P, 0];
  const ck = M.piece('crank', { at: [0, cy, 0] }); for (let i = 0; i <= N; i++) ck.add('steel', cylX(.17, .24, .17, 40), [(i - 2) * pitch, 0, 0]); for (let i = 0; i < N; i++) { const s = Math.cos(ph[i]); ck.add('steel', cylX(.15, .32, .15, 40), [X(i), cr * s, 0]); for (const q of [-1, 1]) ck.add('steel', ext([[-.2, -.52, .18], [.2, -.52, .18], [.3, -.2, .1], [.18, .5, .15], [-.18, .5, .15], [-.3, -.2, .1]], .13, .015).rotateY(P / 2).rotateX(s > 0 ? 0 : P).translate(X(i) + q * .24, 0, 0)); }
  ck.add('iron', cylX(.75, .16, .75, 64), [-2.35, 0, 0]); ck.add('iron', gear(.8, 90, .07, .03, .6).rotateY(P / 2), [-2.35, 0, 0]); ck.add('dark', cylX(.42, .2, .42, 48), [2.3, 0, 0]);
  const pist = [], rods = []; for (let i = 0; i < N; i++) { const p = M.piece('piston', { at: [X(i), 0, 0] }); p.add('alu', cylY(bore * .97, .52, bore * .97, 48)); for (const y of [.18, .1, .02]) p.add('dark', at(torus(bore * .975, .013, 48, 6), 0, y, 0, P / 2)); p.add('steel', cylZ(.085, .6)); pist.push(p);
    const r = M.piece('piston', { at: [X(i), 0, 0] }); r.add('steel', cylX(.25, .2, .25, 40).clone()); r.add('steel', ext([[-.1, .2], [.1, .2], [.07, 1.2], [-.07, 1.2]], .1, .015).rotateY(P / 2)); r.add('steel', cylX(.15, .17, .15, 30), [0, rod, 0]); rods.push(r); }
  const bl = M.piece('block', {}); for (let i = 0; i < N; i++) bl.add('iron', lathe([[bore, 2.0], [bore + .055, 2.0], [bore + .055, 3.35], [bore, 3.35], [bore, 2.0]], 48, .6, P * .5, P), [X(i), 0, 0]); bl.add('iron', box(4.2, .16, .42, .03), [0, 3.45, -.35]); bl.add('iron', box(4.2, 1.5, .12, .03), [0, 2.65, -.62]); for (let i = 0; i <= N; i++) { bl.add('iron', ext([...circ(0, 0, .2, P, 0, 10).map((p) => p), [.34, 0, 0], [.34, .8, .05], [-.34, .8, .05], [-.34, 0, 0]], .16, .01).rotateY(P / 2), [(i - 2) * pitch, cy, 0]); }
  // valve train
  const cm = M.piece('valve', { at: [0, 4.12, -.05] }); cm.add('steel', cylX(.07, 4.3)); for (let i = 0; i < N; i++) for (const q of [-.2, .2]) cm.add('steel', ext([[-.11, -.11, .1], [.11, -.11, .1], [.05, .2, .05], [-.05, .2, .05]], .12, .01).rotateY(P / 2).rotateX(i * 1.57 + (q > 0 ? .8 : 0)).translate(X(i) + q, 0, 0)); for (let i = 0; i < N; i++) for (const q of [-.2, .2]) { const v = M.piece('valve', { at: [X(i) + q, 3.6, -.05] }); v.add('steel', cylY(.022, .6)); v.add('steel', cylY(.02, .06, .13, 28), [0, -.27, 0]); v.add('dark', tube(Array.from({ length: 40 }, (_, k) => [Math.cos(k * .9) * .075, .0 + k * .0068, Math.sin(k * .9) * .075]), .011, 90, 5)); M.anims.push((t, dt, m) => { v.o.position.y = 3.62 - Math.max(0, Math.sin(M.w * .5 + i * 1.57 + (q > 0 ? .8 : 0))) * .1; }); }
  // oil: gallery, feeds, moving drops, sump
  const ga = M.piece('oil', {}); const gx = tube([[-2.0, 1.9, -.45], [0, 1.9, -.45], [2.0, 1.9, -.45]], .05, 30, 10); ga.add('oil', gx); const paths = []; for (let i = 0; i <= N; i++) { const x = (i - 2) * pitch, a = [[x, 1.9, -.45], [x, 1.6, -.35], [x, 1.32, -.05]]; ga.add('oil', tube(a, .028, 14, 8)); paths.push(a); } for (let i = 0; i < N; i++) { const a = [[X(i) + .42, 1.9, -.45], [X(i) + .42, 2.9, -.5], [X(i) + .42, 4.0, -.3], [X(i) + .3, 4.2, -.05]]; ga.add('oil', tube(a, .024, 24, 8)); paths.push(a); }
  ga.add('oil', box(4.0, .14, 1.15, .05), [0, .3, 0]); const pa = M.piece('block', {}); pa.add('dark', ext([[-2.2, .5], [-2.1, .18], [2.1, .18], [2.2, .5], [2.12, .5], [2.04, .24], [-2.04, .24], [-2.12, .5]], 1.35, .015)); paths.push([[.6, .32, -.3], [.6, 1.0, -.6], [.2, 1.9, -.45]]); ga.add('oil', tube(paths.at(-1), .045, 20, 10));
  const cv = paths.map((a) => new THREE.CatmullRomCurve3(a.map((p) => V(...p)))), n = 90, dm = cloud(M, 'oil', 'pale', sphere(.045, 10), n), fall = Array.from({ length: 26 }, () => ({ x: rr(-1.9, 1.9), z: rr(-.4, .4), p: rnd() })), fm = cloud(M, 'oil', 'oil', sphere(.032, 8), 26);
  M.w = 0; M.anims.unshift((t, dt, m) => { M.w += dt * 2.6 * m; ck.o.rotation.x = M.w; for (let i = 0; i < N; i++) { const a = M.w + ph[i], y = Math.cos(a) * cr, z = Math.sin(a) * cr, h = y + Math.sqrt(rod * rod - z * z); rods[i].o.position.set(X(i), cy + y, z); rods[i].o.rotation.x = -Math.asin(z / rod); pist[i].o.position.y = cy + h + .06; }
    for (let i = 0; i < n; i++) { const c = cv[i % cv.length], u = (t * .3 + i * .137) % 1; c.getPoint(u, v3); m4.compose(v3, q4.identity(), s1); dm.setMatrixAt(i, m4); } dm.instanceMatrix.needsUpdate = true; fall.forEach((f, i) => { const u = (t * .55 + f.p) % 1; m4.compose(v3.set(f.x, 1.3 - u * u * .95, f.z), q4.identity(), s1); fm.setMatrixAt(i, m4); }); fm.instanceMatrix.needsUpdate = true; });
  M.anchor('crank', ck, [-2.35, 0, 0]); M.anchor('piston', pist[3], [.2, .2, .35]); M.anchor('valve', cm, [1.4, .15, 0]); M.anchor('oil', ga, [-1.9, 1.95, -.4]);
  M.span = 5.5; M.view = M.viewX = { az: .5, el: .16, dist: 13, ty: 2.15 }; return M.finish();
}
