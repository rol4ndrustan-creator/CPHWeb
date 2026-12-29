// Grease: thickener net holding oil, lithium complex and calcium soap, and a greased bearing.
import * as THREE from 'three';
import { Machine, box, cylX, cylY, cylZ, at, tube, torus, sphere, merge, ring, latheZ, lathe } from '../kit.js';
const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z); let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, rr = (a, b) => a + (b - a) * rnd();
const inBall = (R) => { let v; do v = V(rr(-1, 1), rr(-1, 1), rr(-1, 1)); while (v.length() > 1); return v.multiplyScalar(R); };
// Twisted rope-like fibre wandering inside a ball
function fibre(R, len, n, r, twist = true) { const p = [inBall(R)], d = V(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize(); for (let i = 1; i < n; i++) { d.add(V(rr(-.55, .55), rr(-.55, .55), rr(-.55, .55))).normalize(); const q = p[i - 1].clone().addScaledVector(d, len / n); if (q.length() > R) { d.reflect(q.clone().normalize()); q.setLength(R); } p.push(q); }
  const c = new THREE.CatmullRomCurve3(p); if (!twist) return [new THREE.TubeGeometry(c, n * 3, r, 6)]; const S = n * 9, a = [], b = [], fr = c.computeFrenetFrames(S); for (let i = 0; i <= S; i++) { const u = c.getPointAt(i / S), an = i * .85, o = fr.normals[i].clone().multiplyScalar(Math.cos(an) * r * .75).addScaledVector(fr.binormals[i], Math.sin(an) * r * .75); a.push(u.clone().add(o)); b.push(u.clone().sub(o)); } return [new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a), S, r * .72, 5), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(b), S, r * .72, 5)]; }
export function structure() {
  seed = 5; const M = new Machine(), c = [0, 2.2, 0], R = 1.65; const f = M.piece('thickener', { at: c, ex: [0, 0, 0] }); for (let i = 0; i < 34; i++) f.add('white', fibre(R, 4.2, 9, .042));
  const oils = [], o = Array.from({ length: 120 }, () => ({ p: inBall(R * .94), s: rr(.5, 1.25), k: rnd() })), im = new THREE.InstancedMesh(sphere(.13, 14), M.mat('oil', 'oil'), 120); im.castShadow = true; im.frustumCulled = false; M.group.add(im); const ad = M.piece('additive', { at: c }); const ads = []; for (let i = 0; i < 30; i++) ad.add(i % 3 ? 'red' : 'graph', at(new THREE.OctahedronGeometry(.075, 1), ...inBall(R * .95).toArray()));
  M.anchor('thickener', f, [-1.15, 1.05, .5]); M.anchor('additive', ad, [.2, -1.35, .9]); const op = M.piece('oil', { at: c }); M.anchor('oil', op, [1.35, .6, .5]);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = V(0, 0, 0), sc = V(1, 1, 1); M.press = 0; M.goal = 0;
  M.anims.push((t, dt, m) => { M.press += (M.goal - M.press) * (1 - Math.exp(-2.5 * dt)); const br = M.press * (.5 + .5 * Math.sin(t * 1.2)) * .32 * m, sy = 1 - br, sx = 1 + br * .35, a = t * .12 * m; for (const p of [f, ad]) { p.o.scale.set(sx, sy, sx); p.o.rotation.y = a; }
    o.forEach((e, i) => { const out = Math.max(0, br * 3.2 * (e.k > .55 ? e.k : 0)); v.copy(e.p).applyAxisAngle(V(0, 1, 0), a); const l = Math.hypot(v.x, v.z) || 1; v.x *= sx * (1 + out * .4 / l); v.z *= sx * (1 + out * .4 / l); v.y *= sy; v.x += c[0]; v.y += c[1]; m4.compose(v, q, sc.setScalar(e.s)); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; });
  M.span = 5; M.view = M.viewX = { az: .35, el: .1, dist: 10.5, ty: 2.15 }; return M.finish();
}
export function compare() {
  seed = 19; const M = new Machine(), R = 1.3, L = M.piece('lithium', { at: [-2.1, 2.25, 0] }), C = M.piece('calcium', { at: [2.1, 2.25, 0] });
  for (let i = 0; i < 40; i++) L.add('white', fibre(R, 3.8, 9, .036)); for (let i = 0; i < 150; i++) { const g = fibre(R, .62, 4, .038, false); C.add('white', g); }
  for (const [p, s] of [[L, 'lithium'], [C, 'calcium']]) { for (let i = 0; i < 46; i++) p.add('oil', at(sphere(rr(.06, .13), 12), ...inBall(R * .95).toArray())); M.anchor(s, p, [0, R + .35, 0]); }
  // water beads meet the calcium grease and run off
  for (let k = 0; k < 9; k++) { const w = M.piece('calcium', {}); w.add('blue', sphere(.085, 14)); const a = rr(0, 6), sp = rr(.8, 1.2); M.anims.push((t) => { const u = (t * .24 * sp + k / 9) % 1, r = R + .16; let x, y; if (u < .3) { x = Math.cos(a) * .35; y = 2.25 + r + (1 - u / .3) * 1.1; } else { const f = Math.min(1, (u - .3) / .5) * 2.0 + .25; x = Math.sin(f) * r; y = 2.25 + Math.cos(f) * r - Math.max(0, u - .8) * 4; } w.o.position.set(2.1 + Math.cos(a) * x, y, Math.sin(a) * x); w.o.scale.setScalar(u > .9 ? Math.max(.001, (1 - u) * 10) : 1); }); }
  // heat shimmer ring on the lithium side
  const h = M.piece('lithium', { at: [-2.1, .55, 0] }); h.add('iron', cylY(.95, .14, .95, 56)); h.add('hot', at(torus(.72, .03, 60, 8), 0, .08, 0, P / 2)); h.add('hot', at(torus(.45, .03, 50, 8), 0, .08, 0, P / 2)); const h2 = M.piece('calcium', { at: [2.1, .55, 0] }); h2.add('iron', cylY(.95, .14, .95, 56)); h2.add('blue', cylY(.8, .03, .8, 48), [0, .08, 0]);
  M.anims.push((t, dt, m) => { L.o.rotation.y = t * .12 * m; C.o.rotation.y = -t * .12 * m; }); M.span = 6; M.view = M.viewX = { az: .12, el: .1, dist: 14, ty: 2.1 }; return M.finish();
}
export function bearing() {
  const M = new Machine(), y = 2.0, n = 14, Rm = 1.12; const o = M.piece('ring', { at: [0, y, 0], ex: [0, 0, 2.5] }); o.add('steel', latheZ([[1.42, -.46], [1.72, -.46], [1.75, -.43], [1.75, .43], [1.72, .46], [1.42, .46], [1.38, .3], [1.34, 0], [1.38, -.3], [1.42, -.46]], 120));
  const i = M.piece('ring', { at: [0, y, 0], ex: [0, 0, -2.5] }); i.add('steel', latheZ([[.55, -.46], [.84, -.46], [.88, -.3], [.92, 0], [.88, .3], [.84, .46], [.55, .46], [.52, .43], [.52, -.43], [.55, -.46]], 120));
  const r = M.piece('roller', { at: [0, y, 0], ex: [0, 0, 1.0] }); ring((a, x, Y) => r.add('chrome', cylZ(.205, .68, .205, 36), [x, Y, 0]), n, Rm + .01);
  const c = M.piece('cage', { at: [0, y, 0], ex: [0, 0, -.55] }); for (const z of [-.4, .4]) c.add('bronze', at(latheZ([[1.05, -.03], [1.24, -.03], [1.24, .03], [1.05, .03], [1.05, -.03]], 100), 0, 0, z)); ring((a) => c.add('bronze', at(box(.08, .1, .8, .015), 0, Rm + .02, 0).rotateZ(a + P / n)), n, 1);
  const g = M.piece('grease', { at: [0, y, 0], ex: [0, 0, -1.4] }); ring((a, x, Y, k) => { g.add('oil', at(sphere(.16, 16).scale(1.0, 1.15, 1.6), Math.cos(a + P / n) * Rm, Math.sin(a + P / n) * Rm, .12)); }, n, Rm); g.add('oil', at(torus(Rm, .085, 90, 12), 0, 0, .36)); g.add('oil', at(torus(Rm, .085, 90, 12), 0, 0, -.36));
  M.anchor('ring', o, [1.2, 1.2, .3]); M.anchor('roller', r, [0, Rm + .2, .2]); M.anchor('cage', c, [-.9, .85, 0]); M.anchor('grease', g, [.1, -Rm - .1, .3]);
  M.anims.push((t, dt, m) => { i.o.rotation.z += dt * .7 * m; for (const p of [r, c, g]) p.o.rotation.z += dt * .3 * m; }); M.span = 5; M.view = { az: .55, el: .14, dist: 11, ty: 2 }; M.viewX = { az: .95, el: .18, dist: 15, ty: 2 }; return M.finish();
}
