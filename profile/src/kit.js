// Modelling kit: materials, primitives, tires, wheels, engines, and the Machine/part system.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { patch } from './engine.js';

const P = Math.PI;
export const MATS = {
  paint:   { color: 0xd2d2ce, roughness: 0.3, metalness: 0.0, clearcoat: 0.7, clearcoatRoughness: 0.12, wear: 0.03 },
  paint2:  { color: 0x43474c, roughness: 0.42, metalness: 0.15, clearcoat: 0.5, clearcoatRoughness: 0.2, wear: 0.05 },
  red:     { color: 0xb30f24, roughness: 0.32, metalness: 0.0, clearcoat: 0.8, clearcoatRoughness: 0.1, wear: 0.03 },
  steel:   { color: 0xa9acaf, roughness: 0.34, metalness: 1.0, wear: 0.16 },
  chrome:  { color: 0xe6e7e8, roughness: 0.1, metalness: 1.0, wear: 0.03 },
  alu:     { color: 0xb9bcbe, roughness: 0.46, metalness: 0.9, wear: 0.14 },
  iron:    { color: 0x73777c, roughness: 0.58, metalness: 0.7, wear: 0.2 },
  dark:    { color: 0x303338, roughness: 0.6, metalness: 0.35, wear: 0.15 },
  black:   { color: 0x1b1d20, roughness: 0.5, metalness: 0.0, wear: 0.1 },
  rubber:  { color: 0x26272a, roughness: 0.74, metalness: 0.0, wear: 0.12, scale: 26 },
  glass:   { color: 0x161c22, roughness: 0.04, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, wear: 0.0 },
  pane:    { color: 0x24323a, roughness: 0.03, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.38, depthWrite: false, side: 2, wear: 0, grime: .5 },
  lamp:    { color: 0xffffff, roughness: 0.08, metalness: 0.1, clearcoat: 1, emissive: 0xffffff, emissiveIntensity: 0.55, wear: 0 },
  tail:    { color: 0x9c0a1c, roughness: 0.12, metalness: 0.0, clearcoat: 1, emissive: 0xbd1026, emissiveIntensity: 0.5, wear: 0 },
  amber:   { color: 0xc06a08, roughness: 0.12, metalness: 0.0, clearcoat: 1, emissive: 0x8a4300, emissiveIntensity: 0.35, wear: 0 },
  copper:  { color: 0xb8683c, roughness: 0.3, metalness: 1.0, wear: 0.12 },
  fabric:  { color: 0x55585c, roughness: 0.92, metalness: 0.0, wear: 0.1, scale: 30 },
  brick:   { color: 0x8d5a48, roughness: 0.9, metalness: 0.0, wear: 0.1 },
  hot:     { color: 0xff7a1c, roughness: 0.6, metalness: 0.0, emissive: 0xff5a10, emissiveIntensity: 2.4, wear: 0.2 },
  earth:   { color: 0x6d5a4b, roughness: 0.98, metalness: 0.0, wear: 0.05 },
  steelcord: { color: 0xd3d6d8, roughness: 0.3, metalness: 1.0, wear: 0.05 },
  nylon:   { color: 0xe9dfc4, roughness: 0.62, metalness: 0.0, wear: 0.08, scale: 30 },
  skim:    { color: 0x3a3c40, roughness: 0.78, metalness: 0.0, wear: 0.1, scale: 20 },
  liner:   { color: 0x5d6166, roughness: 0.5, metalness: 0.0, wear: 0.06 },
  filler:  { color: 0x6a4a42, roughness: 0.7, metalness: 0.0, wear: 0.06 },
  bronze:  { color: 0xc58a4a, roughness: 0.3, metalness: 1.0, wear: 0.05 },
  oil:     { color: 0xd98a1c, roughness: 0.1, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.04, emissive: 0x9a4e00, emissiveIntensity: 0.4, wear: 0 },
  pale:    { color: 0xf0c56a, roughness: 0.16, metalness: 0.0, clearcoat: 1, emissive: 0xb07818, emissiveIntensity: 0.3, wear: 0 },
  white:   { color: 0xf4f4f2, roughness: 0.3, metalness: 0.0, clearcoat: 0.6, wear: 0.02 },
  blue:    { color: 0x7fb2c9, roughness: 0.08, metalness: 0.0, clearcoat: 1, emissive: 0x2b6076, emissiveIntensity: 0.25, wear: 0 },
  soot:    { color: 0x111214, roughness: 0.95, metalness: 0.0, wear: 0.2 },
  lead:    { color: 0x85898d, roughness: 0.62, metalness: 0.75, wear: 0.2 },
  oxide:   { color: 0x5a3226, roughness: 0.8, metalness: 0.1, wear: 0.15 },
  sep:     { color: 0xe4e7e6, roughness: 0.55, metalness: 0.0, wear: 0.03 },
  land:    { color: 0x34373b, roughness: 0.5, metalness: 0.2, clearcoat: 0.4, wear: 0.06, scale: 3 },
  land2:   { color: 0xb9bab7, roughness: 0.6, metalness: 0.0, wear: 0.05, scale: 3 },
  shell:   { color: 0xf3b04a, roughness: 0.06, metalness: 0.0, clearcoat: 1, transparent: true, opacity: 0.26, depthWrite: false, wear: 0 },
  clear:   { color: 0xffffff, roughness: 0.05, metalness: 0.0, clearcoat: 1, transparent: true, opacity: 0.2, depthWrite: false, wear: 0 },
  graph:   { color: 0x4a4b4f, roughness: 0.5, metalness: 0.5, wear: 0.2 },
};
export function makeMat(name, over = {}, dirt) {
  const { wear, scale, grime = /lamp|tail|amber|glass|chrome/.test(name) ? .45 : 1, ...o } = { ...MATS[name], ...over };
  const m = patch(new THREE.MeshPhysicalMaterial(o), { wear, scale, dirt, grime });
  m.name = name; return m;
}

/* ---------- primitives (all return BufferGeometry) ---------- */
export const at = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g;
};
export const box = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cylY = (r, h, r2 = r, n = 28) => bev(r, h, r2, n);
export const cylX = (r, h, r2 = r, n = 28) => bev(r, h, r2, n).rotateZ(-P / 2);
export const cylZ = (r, h, r2 = r, n = 28) => bev(r, h, r2, n).rotateX(P / 2);
function bev(r, h, r2, n) { // cylinder with softened edges; r at the top, r2 at the bottom
  const b = Math.min(r, r2, h / 2) * 0.12, a = [];
  a.push([0, -h / 2], [r2 - b, -h / 2], [r2 - b * 0.3, -h / 2 + b * 0.3], [r2, -h / 2 + b], [r, h / 2 - b], [r - b * 0.3, h / 2 - b * 0.3], [r - b, h / 2], [0, h / 2]);
  return toCreasedNormals(new THREE.LatheGeometry(a.map((p) => new THREE.Vector2(...p)), n), 0.7);
}
export const lathe = (pts, n = 64, crease = 0.6, s = 0, l = P * 2) => toCreasedNormals(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), n, s, l), crease);
export const latheZ = (pts, n, c, s, l) => lathe(pts, n, c, s, l).rotateX(P / 2);
export const sphere = (r, n = 24) => new THREE.SphereGeometry(r, n, Math.round(n * 0.7));
export const torus = (R, r, n = 48, m = 12) => new THREE.TorusGeometry(R, r, m, n);
export const tube = (pts, r, seg = 24, n = 10, closed = false) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))), closed, 'catmullrom', 0.3), seg, r, n, closed);
// Straight-edged polygon with rounded corners: points are [x, y, radius].
export function poly(pts, def = 0.03) {
  const s = new THREE.Shape(), n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], r = p[2] ?? def;
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const ra = Math.min(r, la * 0.49), rb = Math.min(r, lb * 0.49);
    const A = [p[0] + ((a[0] - p[0]) / la) * ra, p[1] + ((a[1] - p[1]) / la) * ra], B = [p[0] + ((b[0] - p[0]) / lb) * rb, p[1] + ((b[1] - p[1]) / lb) * rb];
    if (i) s.lineTo(...A); else s.moveTo(...A);
    if (r > 0) s.quadraticCurveTo(p[0], p[1], ...B);
  }
  s.closePath(); return s;
}
// Side profile extruded across z, centred.
export function ext(pts, d, b = 0.02, def = 0.03, holes = []) {
  const s = pts.getPoints ? pts : poly(pts, def); holes.forEach((h) => s.holes.push(h.getPoints ? h : poly(h, def)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -(d - 2 * b) / 2); return toCreasedNormals(g, 0.55);
}
export const circ = (x, y, r, a0 = 0, a1 = P * 2, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [x + Math.cos(a) * r, y + Math.sin(a) * r, 0]; });
export const ring = (fn, n, R, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + (i / n) * P * 2; return fn(a, Math.cos(a) * R, Math.sin(a) * R, i); });
export const mirrorZ = (fn) => [1, -1].map(fn);
export function rail(pts, r = 0.02) { // hand-rail through straight points
  return pts.slice(1).map((p, i) => bar(pts[i], p, r)).concat(pts.map((p) => at(sphere(r, 8), ...p)));
}
export function bar(a, b, r = 0.03, n = 10) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), n);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); const c = A.add(B).multiplyScalar(0.5); return g.translate(c.x, c.y, c.z);
}
// Square-section member between two points; flat glass from four corners.
export function beam(a, b, t = .06, d = t) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), v = B.clone().sub(A), g = box(t, v.length() + t * .6, d, .012);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize())); const c = A.add(B).multiplyScalar(.5); return g.translate(c.x, c.y, c.z);
}
export function quad(...p) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p.flat(), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g;
}
export function seat(p, x, y, z, s = 1) {
  p.add('fabric', at(ext([[-.24, 0], [.26, .04], [.26, .15], [-.1, .16], [-.25, .82, .06], [-.38, .8, .06], [-.28, .1]].map(([a, b, r]) => [a * s, b * s, (r || .03) * s]), .5 * s, .04 * s), x, y + .28 * s, z)); p.add('fabric', box(.09 * s, .2 * s, .28 * s, .04), [x - .33 * s, y + 1.18 * s, z]); p.add('dark', cylY(.09 * s, .3 * s), [x, y + .14 * s, z]);
}
// Glazed operator cab with a real interior. Corner x values: rear/front at the floor, sill and roof.
export function cabin(p, { r = [-.8, -.8, -.75], f = [.8, .85, .6], y = [0, .7, 1.65], w = 1.4, low = 'paint', post = 'black', roof = 'paint', b = .1, over = .08, at: [ax, ay, az] = [0, 0, 0], drive = true, t = .07 } = {}) {
  const h = w / 2, P3 = (x, yy, z) => [x + ax, yy + ay, z + az], S = [1, -1];
  p.add(low, ext([[r[0], y[0]], [f[0], y[0]], [f[1], y[1]], [r[1], y[1]]].map(([a, c]) => [a + ax, c + ay]), .07, .02, .05).translate(0, 0, h - .035 + az)); p.add(low, ext([[r[0], y[0]], [f[0], y[0]], [f[1], y[1]], [r[1], y[1]]].map(([a, c]) => [a + ax, c + ay]), .07, .02, .05).translate(0, 0, -h + .035 + az));
  p.add(low, beam(P3(f[0] - .03, y[0], 0), P3(f[1] - .03, y[1] - .04, 0), .06, w - .06)); p.add(low, beam(P3(r[0] + .03, y[0], 0), P3(r[1] + .03, y[1] - .04, 0), .06, w - .06)); p.add('dark', box(f[0] - r[0], .07, w - .04, .02), P3((f[0] + r[0]) / 2, y[0] + .02, 0));
  const bx = r[1] + (f[1] - r[1]) * b * 4, bt = r[2] + (f[2] - r[2]) * b * 4;
  for (const s of S) { const z = s * (h - .04); p.add(post, beam(P3(f[1] - .04, y[1], z), P3(f[2] - .04, y[2], z), t)); p.add(post, beam(P3(r[1] + .04, y[1], z), P3(r[2] + .04, y[2], z), t)); p.add(post, beam(P3(bx, y[1], z), P3(bt, y[2], z), t * .8)); p.add(post, beam(P3(r[2], y[2] - .02, z), P3(f[2], y[2] - .02, z), t)); p.add(post, beam(P3(r[1], y[1], z), P3(f[1], y[1], z), t * .7));
    p.add('pane', quad(P3(bx, y[1], s * h * .985), P3(f[1] - .05, y[1], s * h * .985), P3(f[2] - .05, y[2], s * h * .985), P3(bt, y[2], s * h * .985))); p.add('pane', quad(P3(r[1] + .05, y[1], s * h * .985), P3(bx, y[1], s * h * .985), P3(bt, y[2], s * h * .985), P3(r[2] + .05, y[2], s * h * .985))); p.add('dark', box(.12, .03, .03, .01), P3(bx + .14, y[1] - .1, s * (h + .012))); p.add('black', box(.012, y[1] - y[0] - .06, .012, .003), P3(bx - .02, (y[0] + y[1]) / 2, s * (h + .001))); }
  p.add('pane', quad(P3(f[1] - .02, y[1], h - .06), P3(f[1] - .02, y[1], -h + .06), P3(f[2] - .02, y[2], -h + .06), P3(f[2] - .02, y[2], h - .06))); p.add('pane', quad(P3(r[1] + .02, y[1], h - .06), P3(r[1] + .02, y[1], -h + .06), P3(r[2] + .02, y[2], -h + .06), P3(r[2] + .02, y[2], h - .06)));
  p.add(post, beam(P3(f[2] - .04, y[2] - .02, -h + .05), P3(f[2] - .04, y[2] - .02, h - .05), t)); p.add(roof, ext([[r[2] - over, y[2]], [f[2] + over, y[2]], [f[2] + over * .6, y[2] + .1], [r[2] - over * .5, y[2] + .13]].map(([a, c]) => [a + ax, c + ay]), w + over, .03, .05).translate(0, 0, az)); p.add('dark', box(f[2] - r[2] - .1, .02, w - .16, .008), P3((f[2] + r[2]) / 2, y[2] - .015, 0));
  p.add('black', bar(P3(f[1] + .005, y[1] + .02, h * .1), P3(f[2] + (f[1] - f[2]) * .45 + .01, y[1] + (y[2] - y[1]) * .55, h * .5), .011));
  if (drive) { const sx = (f[1] + r[1]) / 2 - .1; seat(p, sx, y[0], 0, Math.min(1, y[2] / 1.6)); p.add('dark', box(.24, y[1] - y[0], w * .5, .05), P3(f[1] - .24, (y[0] + y[1]) / 2 + .05, 0)); p.add('black', at(torus(.19, .017, 28, 8), 0, 0, 0, 0, P / 2, .5), P3(f[1] - .44, y[1] + .16, 0)); p.add('black', bar(P3(f[1] - .44, y[1] + .16, 0), P3(f[1] - .28, y[1] - .1, 0), .022)); for (const s of S) p.add('dark', box(.4, .1, .13, .03), P3(sx + .1, y[0] + .66, s * .32)); }
}
const flat = (a) => (Array.isArray(a) ? a.flat(Infinity) : [a]);
export function merge(list) {
  const gs = flat(list).filter(Boolean).map((g) => {
    const o = new THREE.BufferGeometry(); o.setAttribute('position', g.attributes.position); o.setAttribute('normal', g.attributes.normal);
    const n = g.attributes.position.count; o.setIndex(g.index ? g.index : new THREE.BufferAttribute(Uint32Array.from({ length: n }, (_, i) => i), 1)); return o;
  });
  return mergeGeometries(gs);
}

/* ---------- tires and wheels: axis along z ---------- */
// Block outline in tread space (u around, v across), raised to height h and bent round the crown.
function block(pts, h, R, crown, b = 0.006) {
  const g = new THREE.ExtrudeGeometry(R < .7 ? new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))) : poly(pts, b * 1.4), { depth: h - b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 2 });
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i), v = p.getY(i), rr = R + p.getZ(i) - crown * v * v, a = u / R;
    p.setXYZ(i, Math.sin(a) * rr, Math.cos(a) * rr, v);
  }
  return toCreasedNormals(g, 0.5);
}
const spinZ = (g, a) => g.clone().rotateZ(a);
export function treadBlocks(type, R, w, seg = 1) {
  const out = [], hw = w / 2, d = { rib: 0.03, mixed: 0.045, lug: 0.05, otr: 0.075, rock: 0.09, car: 0.02 }[type] * R, crown = (0.035 * R) / (hw * hw), R0 = R - d;
  const make = (n, fn) => { const p = (2 * P * R) / n; const proto = fn(p); for (let i = 0; i < Math.round(n * seg); i++) proto.forEach((g) => out.push(spinZ(g, (-i / n) * P * 2))); };
  const b = 0.006 * R, bl = (pts) => block(pts, d, R0, crown, b);
  if (type === 'rib' || type === 'car') {
    const ribs = [[-1, -0.66], [-0.6, -0.24], [-0.18, 0.18], [0.24, 0.6], [0.66, 1]];
    make(type === 'car' ? 54 : 46, (p) => ribs.map(([a, c], k) => { const z = 0.05 * hw * (k % 2 ? 1 : -1), g = p * 0.045, s = k === 0 || k === 4 ? 0 : p * 0.18;
      return bl([[g, a * hw + (k ? z : 0)], [p / 2, a * hw - (k ? z : 0)], [p - g, a * hw + (k ? z : 0)], [p - g + s, c * hw + (k < 4 ? z : 0)], [p / 2 + s, c * hw - (k < 4 ? z : 0)], [g + s, c * hw + (k < 4 ? z : 0)]]); }));
  } else if (type === 'mixed') {
    make(34, (p) => [
      bl([[p * .04, -hw], [p * .66, -hw], [p * .74, -hw * .56], [p * .14, -hw * .56]]),
      bl([[p * .36, -hw * .46], [p * .98, -hw * .5], [p * 1.12, -hw * .22], [p * 1.0, -hw * .05], [p * .4, -hw * .04], [p * .28, -hw * .26]]),
      bl([[p * .06, hw * .05], [p * .68, hw * .04], [p * .82, hw * .24], [p * .7, hw * .46], [p * .1, hw * .5], [p * -.06, hw * .28]]),
      bl([[p * .4, hw * .56], [p * .98, hw * .56], [p * 1.06, hw], [p * .46, hw]]) ]);
  } else if (type === 'lug') { // nylon rib-lug
    make(26, (p) => [
      bl([[0, -hw * .2], [p / 2, -hw * .08], [p, -hw * .2], [p, hw * .08], [p / 2, hw * .2], [0, hw * .08]]),
      bl([[p * .1, -hw], [p * .72, -hw], [p * .8, -hw * .4], [p * .5, -hw * .26], [p * .16, -hw * .4]]),
      bl([[p * .6, hw], [p * 1.22, hw], [p * 1.3, hw * .4], [p * 1.0, hw * .28], [p * .66, hw * .4]]) ]);
  } else { // off-the-road lugs
    const n = type === 'rock' ? 18 : 22, k = type === 'rock' ? 0.7 : 0.62;
    make(n, (p) => [
      bl([[p * .02, -hw], [p * (k + .04), -hw], [p * (k + .12), -hw * .55], [p * (k + .34), -hw * .08], [p * (k + .1), hw * .07], [p * .3, -hw * .1], [p * .08, -hw * .5]]),
      bl([[p * .52, hw], [p * (k + .54), hw], [p * (k + .62), hw * .55], [p * (k + .84), hw * .12], [p * (k + .62), -hw * .03], [p * .82, hw * .14], [p * .58, hw * .5]]) ]);
  }
  // shoulder buttresses
  const nb = { rib: 46, car: 0, mixed: 34, lug: 26, otr: 22, rock: 18 }[type], pb = (2 * P * R) / (nb || 1);
  if (nb) for (const s of [-1, 1]) { const g0 = at(box(pb * 0.56, d * 1.9, 0.05 * R, b), pb * (s < 0 ? 0.34 : type === 'rib' ? 0.34 : 0.72), R - d * 1.35, s * (hw - 0.012 * R), s * 0.18); for (let i = 0; i < Math.round(nb * seg); i++) out.push(spinZ(g0, (-i / nb) * P * 2)); }
  return { geo: out, R0, d };
}
export function sidewall(R0, rim, w) { // outer carcass profile [radius, z], rim edge to rim edge
  const h = R0 - rim, hw = w / 2, o = [];
  const half = [[rim, 0.8], [rim + h * .04, .88], [rim + h * .14, .97], [rim + h * .3, 1.06], [rim + h * .48, 1.1], [rim + h * .64, 1.09], [rim + h * .8, 1.05], [rim + h * .92, 1.0], [R0 - 0.03 * R0, .97]];
  half.forEach(([r, z]) => o.push([r, -z * hw]));
  for (let i = 0; i <= 8; i++) { const v = -0.94 + (1.88 * i) / 8; o.push([R0 - 0.03 * R0 * v * v, v * hw]); }
  half.slice().reverse().forEach(([r, z]) => o.push([r, z * hw])); return o;
}
const cache = new Map();
const memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
export function tireGeo(R, rim, w, type) {
  return memo(`t${R}${rim}${w}${type}`, () => {
    const t = treadBlocks(type, R, w), pr = sidewall(t.R0, rim, w), g = [latheZ(pr, 96, 0.6), ...t.geo];
    for (const s of [-1, 1]) { g.push(at(torus(rim + (R - rim) * .22, .008 * R, 96, 6), 0, 0, s * w * .505)); g.push(at(torus(rim + (R - rim) * .72, .009 * R, 96, 6), 0, 0, s * w * .535)); g.push(at(torus(rim + (R - rim) * .1, .012 * R, 96, 6), 0, 0, s * w * .47)); }
    return merge(g);
  });
}
// style: truck (deep disc, hand holes), otr (multi-piece), front (convex disc), car
export function rimGeo(rim, w, style = 'truck', side = 1) {
  return memo(`r${rim}${w}${style}${side}`, () => {
    const hw = w * .42, z = (v) => v * side, g = [];
    g.push(latheZ([[rim * 1.04, -hw * 1.02], [rim * 1.04, -hw * .92], [rim * .95, -hw * .84], [rim * .9, -hw * .2], [rim * .9, hw * .2], [rim * .95, hw * .84], [rim * 1.04, hw * .92], [rim * 1.04, hw * 1.02], [rim * .99, hw * 1.0], [rim * .92, hw * .82], [rim * .86, hw * .15], [rim * .86, -hw * .15], [rim * .92, -hw * .82], [rim * .99, -hw * 1.0], [rim * 1.04, -hw * 1.02]].map(([a, b]) => [a, b]), 64));
    const f = style === 'front' ? .62 : style === 'otr' ? .42 : -.28; // disc depth
    const disc = [[rim * .88, z(hw * (f - .28))], [rim * .74, z(hw * f)], [rim * .5, z(hw * (f + .1))], [rim * .34, z(hw * (f + .1))], [rim * .34, z(hw * (f - .04))], [rim * .5, z(hw * (f - .04))], [rim * .72, z(hw * (f - .12))], [rim * .86, z(hw * (f - .42))]];
    g.push(latheZ(side > 0 ? disc : disc.slice().reverse(), 64));
    const hub = [[0, z(hw * (f + .52))], [rim * .16, z(hw * (f + .5))], [rim * .2, z(hw * (f + .4))], [rim * .27, z(hw * (f + .14))], [rim * .36, z(hw * (f + .08))], [rim * .36, z(hw * (f - .2))], [0, z(hw * (f - .2))]];
    g.push(latheZ(side > 0 ? hub.slice().reverse() : hub, 40));
    const nuts = style === 'otr' ? 24 : style === 'car' ? 5 : 10;
    ring((a, x, y) => g.push(at(new THREE.CylinderGeometry(rim * .032, rim * .036, rim * .1, 6).rotateX(P / 2), x, y, z(hw * (f + .14)))), nuts, rim * .43);
    if (style === 'otr') ring((a, x, y) => g.push(at(new THREE.CylinderGeometry(rim * .02, rim * .02, rim * .05, 6).rotateX(P / 2), x, y, z(hw * .98))), 30, rim * .965);
    return merge(g);
  });
}
export function rimHoles(rim, w, style, side = 1) { // dark hand holes
  return memo(`h${rim}${w}${style}${side}`, () => { const f = style === 'front' ? .62 : style === 'otr' ? .42 : -.28, hw = w * .42; return merge(ring((a, x, y) => at(new THREE.SphereGeometry(rim * .075, 14, 8).scale(1.15, .8, .22), x, y, side * hw * (f + .015), 0, 0, 0).clone(), style === 'otr' ? 8 : 10, rim * .63)); });
}

/* ---------- engines, gears, common assemblies ---------- */
export function gearShape(R, n, h, hole = 0) {
  const s = new THREE.Shape(), st = (2 * P) / n;
  for (let i = 0; i < n; i++) { const a = i * st; [[0, R - h], [.18, R - h], [.32, R], [.52, R], [.66, R - h]].forEach(([f, r], k) => { const x = Math.cos(a + f * st) * r, y = Math.sin(a + f * st) * r; i || k ? s.lineTo(x, y) : s.moveTo(x, y); }); }
  s.closePath(); if (hole) { const p = new THREE.Path(); p.absarc(0, 0, hole, 0, P * 2, true); s.holes.push(p); } return s;
}
export function gear(R, n, w, h = R * .1, hole = R * .3) { return ext(gearShape(R, n, h, hole), w, Math.min(.012, h * .15)); }

// Inline or V diesel. Length runs along x, crank at y = 0. Adds to a piece.
export function diesel(p, { cyl = 6, L = 1.6, v = false, s = 1 } = {}) {
  const W = .52 * s, H = .62 * s, pitch = L / cyl, bank = v ? [-.42, .42] : [0];
  p.add('iron', box(L, H * .8, W * (v ? 1.15 : .8), .03 * s), [0, H * .38, 0]);
  for (let i = 0; i < cyl; i++) p.add('iron', box(pitch * .5, H * .34, W * (v ? 1.24 : .88), .02 * s), [-L / 2 + pitch * (i + .5), H * .28, 0]);
  p.add('dark', ext([[-L * .48, 0], [L * .48, 0], [L * .4, -H * .42], [-L * .1, -H * .48], [-L * .42, -H * .26]], W * .74, .03 * s, .06 * s));
  for (const b of bank) {
    const rot = (g, x, y, z) => { at(g, x, y, z); return b ? g.rotateX(b) : g; };
    p.add('iron', rot(box(L * .98, H * .24, W * .56, .025 * s), 0, H * .92, 0));
    for (let i = 0; i < cyl; i++) { const x = -L / 2 + pitch * (i + .5);
      p.add('paint2', rot(box(pitch * .84, H * .2, W * .46, .035 * s), x, H * 1.13, 0));
      p.add('steel', rot(cylY(.016 * s, .04 * s, .016 * s, 6), x, H * 1.25, 0));
      const side = b < 0 ? 1 : -1; p.add('steel', rot(tube([[x, H * .95, side * W * .27], [x, H * 1.0, side * W * .42], [x + pitch * .1, H * 1.02, side * W * .52]], .034 * s, 8, 10), 0, 0, 0));
      p.add('steel', rot(tube([[x, H * 1.2, -side * W * .12], [x - pitch * .1, H * 1.16, -side * W * .3], [x - pitch * .1, H * .86, -side * W * .36]], .011 * s, 10, 6), 0, 0, 0)); }
    const side = b < 0 ? 1 : -1;
    p.add('graph', rot(cylX(.055 * s, L * .96), 0, H * 1.02, side * W * .54)); // exhaust manifold
    p.add('alu', rot(box(L * .9, H * .16, W * .2, .04 * s), 0, H * .98, -side * W * .4)); // intake
  }
  // turbo
  const tz = v ? 0 : -W * .74, ty = v ? H * 1.42 : H * 1.16, tx = -L * .22;
  for (const k of v ? [-1, 1] : [1]) { const x = v ? tx * k * 1.2 : tx;
    p.add('alu', at(torus(.1 * s, .052 * s, 28, 14), x + .09 * s, ty, tz, 0, P / 2)); p.add('graph', at(torus(.095 * s, .056 * s, 28, 14), x - .09 * s, ty, tz, 0, P / 2));
    p.add('steel', cylX(.05 * s, .26 * s), [x, ty, tz]); p.add('alu', cylX(.075 * s, .12 * s), [x + .2 * s, ty, tz]); }
  // front drive: damper, pulleys, belt, fan
  const fx = L / 2;
  p.add('dark', cylX(.17 * s, .07 * s), [fx + .06 * s, 0, 0]); p.add('steel', cylX(.09 * s, .06 * s), [fx + .06 * s, H * .5, W * .1]); p.add('steel', cylX(.06 * s, .07 * s), [fx + .06 * s, H * .72, -W * .42]);
  p.add('alu', cylX(.1 * s, .2 * s), [fx - .08 * s, H * .72, -W * .46]); // alternator
  p.add('black', tube([[fx + .07 * s, -.17 * s, 0], [fx + .07 * s, .02 * s, .17 * s], [fx + .07 * s, H * .55, W * .1 + .09 * s], [fx + .07 * s, H * .78, -W * .4], [fx + .07 * s, H * .4, -W * .4], [fx + .07 * s, 0, -.17 * s]], .014 * s, 48, 6, true));
  p.add('alu', box(.1 * s, H * 1.1, W * .8, .03 * s), [-fx - .04 * s, H * .4, 0]); p.add('iron', cylX(.3 * s, .14 * s, .27 * s, 40), [-fx - .15 * s, H * .22, 0]);
  // filters and sump plug
  for (const k of [0, 1]) p.add('red', cylY(.055 * s, .24 * s), [L * (.1 + k * .13), H * .12, W * (v ? .74 : .56)]);
  ring((a, x, y) => p.add('steel', cylX(.012 * s, .02 * s, .012 * s, 6), [-fx - .23 * s, H * .22 + y, x]), 12, .25 * s);
  return { H, W };
}
export function fan(p, R, x, y, z, n = 8) { p.add('dark', cylX(R * .22, .07), [x, y, z]); ring((a) => p.add('dark', at(box(.018, R * .8, R * .3, .008), 0, R * .56, 0, 0, .5, 0).rotateX(a).translate(x, y, z)), n, 1); }
export function radiator(p, w, h, x, y, z, t = .1) {
  p.add('dark', box(t, h, w, .015), [x, y, z]); const n = Math.round(h / .05); for (let i = 0; i < n; i++) p.add('alu', box(t * 1.12, .012, w * .92, .004), [x, y - h * .46 + (h * .92 * i) / (n - 1), z]);
  p.add('black', box(t * 1.25, h * .06, w * 1.02, .015), [x, y + h / 2, z]); p.add('black', box(t * 1.25, h * .06, w * 1.02, .015), [x, y - h / 2, z]);
}
export function batteryBox(p, x, y, z, n = 2, s = 1) {
  for (let i = 0; i < n; i++) { const zz = z + (i - (n - 1) / 2) * .3 * s; p.add('paint', box(.5 * s, .2 * s, .25 * s, .015), [x, y, zz]); p.add('black', box(.51 * s, .055 * s, .26 * s, .012), [x, y + .12 * s, zz]);
    p.add('red', cylY(.022 * s, .05 * s), [x - .19 * s, y + .17 * s, zz + .06 * s]); p.add('steel', cylY(.022 * s, .05 * s), [x + .19 * s, y + .17 * s, zz + .06 * s]); }
}
export function axle(p, track, x, y, r = .1, diff = .24) { p.add('iron', cylZ(r, track), [x, y, 0]); if (diff) { p.add('iron', sphere(diff, 28).scale(.85, 1, 1), [x, y, 0]); p.add('iron', cylX(diff * .5, diff * 1.4, diff * .7), [x + diff * .9, y, 0]); ring((a, c, s) => p.add('steel', cylX(.018, .02, .018, 6), [x - diff * .5, y + s, c]), 10, diff * .72); } }
export function leaf(p, x, y, z, L = 1.2, n = 5) { for (let i = 0; i < n; i++) p.add('dark', tube([[x - L / 2 * (1 - i * .15), y + .09 - i * .022, z], [x, y - i * .022, z], [x + L / 2 * (1 - i * .15), y + .09 - i * .022, z]], .012, 12, 4)); }

/* ---------- Machine ---------- */
export const plate = (t) => (x, w, h) => { x.fillStyle = '#f4f4f0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#111'; x.lineWidth = h * .05; x.strokeRect(h * .05, h * .05, w - h * .1, h * .9); x.fillStyle = '#111'; x.font = `700 ${h * .62}px Archivo, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h * .54, w * .9); };
export const chevron = (a = '#c81420', b = '#f2f2ee') => (x, w, h) => { x.fillStyle = b; x.fillRect(0, 0, w, h); x.fillStyle = a; for (let i = -2; i < w / h + 2; i++) { x.beginPath(); x.moveTo(i * h * 1.2, h); x.lineTo(i * h * 1.2 + h * .6, h); x.lineTo(i * h * 1.2 + h * 1.6, 0); x.lineTo(i * h * 1.2 + h, 0); x.fill(); } };
const M4 = new THREE.Matrix4(), va = new THREE.Vector3(), vb = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export class Machine {
  constructor() { this.group = new THREE.Group(); this.pieces = []; this.mats = new Map(); this.anchors = {}; this.anims = []; this.links = []; this.e = 0; this.sel = null; }
  mat(sys, name) { const k = sys + '|' + name; if (!this.mats.has(k)) { const m = makeMat(name, this.pal?.[name], (this.dirt ||= { value: 0 })); m.userData.sys = sys; this.mats.set(k, m); } return this.mats.get(k); }
  piece(sys, { at: a = [0, 0, 0], ex = [0, 0, 0], d = 0, parent = null, rot = null } = {}) {
    const o = new THREE.Group(); o.position.set(...a); if (rot) o.rotation.set(...rot); (parent ? parent.o : this.group).add(o);
    const p = { sys, o, home: o.position.clone(), ex: new THREE.Vector3(...ex), d, g: {} };
    p.add = (mat, geo, pos, r) => { flat(geo).forEach((x) => { if (r) at(x, 0, 0, 0, ...r); if (pos) x.translate(...pos); (p.g[mat] ||= []).push(x); }); return p; };
    p.use = (mat, geo) => { const m = new THREE.Mesh(geo, this.mat(sys, mat)); m.castShadow = m.receiveShadow = true; o.add(m); return m; };
    // Painted lettering, number plates and warning stripes. rot faces the decal: 0 = +z side.
    p.decal = (draw, w, h, pos, rot = [0, 0, 0], px = 512) => {
      const c = document.createElement('canvas'); c.width = px; c.height = Math.round((px * h) / w); const x = c.getContext('2d'); if (typeof draw === 'string') { x.fillStyle = '#16181a'; x.font = `800 ${c.height * .86}px Archivo, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(draw, px / 2, c.height * .54, px * .98); } else draw(x, px, c.height);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = patch(new THREE.MeshPhysicalMaterial({ map: t, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.FrontSide }), { wear: 0, dirt: (this.dirt ||= { value: 0 }) }); m.userData.sys = sys; this.mats.set('decal' + this.mats.size, m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(...pos); q.rotation.set(...rot); q.receiveShadow = true; o.add(q); return p;
    };
    this.pieces.push(p); return p;
  }
  // Full wheel as its own piece. side: +1 outward toward +z
  wheel(sys, x, y, z, { R, rim, w, type, style = 'truck', side = 1, ex, parent, d = 0, roll = 1, mat = 'alu' }) {
    const p = this.piece(sys, { at: [x, y, z], ex, parent, d });
    p.use('rubber', tireGeo(R, rim, w, type)); p.use(mat, rimGeo(rim, w, style, side)); p.use('black', rimHoles(rim, w, style, side));
    p.roll = roll / R; this.rollers = (this.rollers || []).concat(p); return p;
  }
  anchor(sys, piece, pos) { const o = new THREE.Object3D(); o.position.set(...pos); piece.o.add(o); this.anchors[sys] = o; }
  // Hydraulic cylinder that always joins two moving points.
  ram(sys, pa, a, pb, b, r, ratio = .55) {
    const mk = () => { const o = new THREE.Group(); this.group.add(o); return o; };
    const A = mk(), B = mk(), L0 = 1; const l = { pa, a: new THREE.Vector3(...a), pb, b: new THREE.Vector3(...b), A, B, r, ratio, sys, len: 0, off: new THREE.Vector3() };
    l.build = (len) => {
      const add = (o, mat, g) => { const m = new THREE.Mesh(g, this.mat(sys, mat)); m.castShadow = m.receiveShadow = true; o.add(m); };
      add(A, 'paint2', merge([at(cylY(r, len * ratio), 0, len * ratio / 2, 0), at(cylY(r * 1.18, r * .8), 0, len * ratio, 0), at(cylZ(r * 1.1, r * 2.1), 0, 0, 0), at(cylY(r * 1.12, r * .5), 0, r * 1.1, 0)]));
      add(A, 'dark', tube([[r * 1.1, r * 1.4, 0], [r * 1.35, len * ratio * .5, 0], [r * 1.1, len * ratio * .92, 0]], r * .16, 12, 6));
      add(B, 'chrome', at(cylY(r * .55, len * .8), 0, len * .4, 0)); add(B, 'iron', cylZ(r * .95, r * 2)); l.len = len; };
    this.links.push(l); return l;
  }
  finish() {
    for (const p of this.pieces) for (const m in p.g) p.use(m, merge(p.g[m])).name = m;
    this.group.updateMatrixWorld(true); const v = new THREE.Vector3(), H = this.dustH || 1.6; // height above ground drives the dust
    this.group.traverse((m) => { const g = m.geometry; if (!g || g.attributes.aLow) return; const a = g.attributes.position, f = new Float32Array(a.count); for (let i = 0; i < a.count; i++) f[i] = m.isInstancedMesh ? .8 : Math.max(0, 1 - v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).y / H); g.setAttribute('aLow', new THREE.BufferAttribute(f, 1)); });
    this.updateLinks(true); this.pieces.forEach((p) => delete p.g);
    this.systems = [...new Set([...this.mats.values()].map((m) => m.userData.sys))]; return this;
  }
  updateLinks() {
    if (!this.links.length) return; this.group.updateMatrixWorld(true); M4.copy(this.group.matrixWorld).invert();
    for (const l of this.links) {
      va.copy(l.a).applyMatrix4(l.pa.o.matrixWorld).applyMatrix4(M4); vb.copy(l.b).applyMatrix4(l.pb.o.matrixWorld).applyMatrix4(M4);
      if (!l.len) l.build(va.distanceTo(vb));
      const k = l.off, d = vb.clone().sub(va).normalize(); l.A.position.copy(va).addScaledVector(k, this.e); l.B.position.copy(vb).addScaledVector(k, this.e); l.A.quaternion.setFromUnitVectors(UP, d); l.B.quaternion.setFromUnitVectors(UP, d.negate());
    }
  }
  explode(e) { this.e = e; for (const p of this.pieces) { const k = THREE.MathUtils.clamp(e * (1 + p.d) - p.d, 0, 1), s = k * k * (3 - 2 * k); p.o.position.copy(p.home).addScaledVector(p.ex, s); } }
  select(sys) { this.sel = sys; }
  tick(t, dt, motion = 1) {
    for (const f of this.anims) f(t, dt, motion);
    if (this.rollers) for (const p of this.rollers) p.o.rotation.z -= p.roll * dt * .5 * motion;
    this.updateLinks();
    for (const m of this.mats.values()) { const u = m.userData.u, on = this.sel && m.userData.sys === this.sel, gh = this.sel && !on ? 1 : 0; const k = 1 - Math.exp(-6 * dt); u.ghost.value += (gh - u.ghost.value) * k; u.hot.value += ((on ? 1 : 0) - u.hot.value) * k; }
  }
}
