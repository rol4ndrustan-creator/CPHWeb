// Tire anatomy: radial (steel) and nylon (bias) cut open layer by layer.
import * as THREE from 'three';
import { Machine, treadBlocks, sidewall, torus, merge, at, tube } from '../kit.js';
const P = Math.PI, D = P / 180;
const R = 1.8, RIM = .98, W = 1.02;
const resample = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = L.at(-1), o = []; let k = 0; for (let i = 0; i <= n; i++) { const s = (T * i) / n; while (k < L.length - 2 && L[k + 1] < s) k++; const f = (s - L[k]) / (L[k + 1] - L[k] || 1); o.push([p[k][0] + (p[k + 1][0] - p[k][0]) * f, p[k][1] + (p[k + 1][1] - p[k][1]) * f]); } return o; };
const inset = (p, d) => p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1, t = typeof d === 'function' ? d(q, i / (p.length - 1)) : d; return [q[0] - (y / l) * t, q[1] + (x / l) * t]; });
const pt = (r, z, f) => new THREE.Vector3(Math.sin(f) * r, -Math.cos(f) * r, z);
// Solid layer between two profiles over an arc, closed at both cut faces.
function layer(o, i, f0, f1, seg = 120) {
  const pos = [], idx = [], n = o.length, S = Math.max(8, Math.round(((f1 - f0) / (2 * P)) * seg)), quad = (a, b, c, d) => idx.push(a, b, c, a, c, d);
  const grid = (pr, flip) => { const b = pos.length / 3; for (let s = 0; s <= S; s++) for (const [r, z] of pr) { const v = pt(r, z, f0 + ((f1 - f0) * s) / S); pos.push(v.x, v.y, v.z); } for (let s = 0; s < S; s++) for (let k = 0; k < pr.length - 1; k++) { const a = b + s * pr.length + k; flip ? quad(a, a + pr.length, a + pr.length + 1, a + 1) : quad(a, a + 1, a + pr.length + 1, a + pr.length); } };
  grid(o, false); grid(i, true);
  const cap = (f, flip) => { const b = pos.length / 3; for (let k = 0; k < n; k++) for (const [r, z] of [o[k], i[k]]) { const v = pt(r, z, f); pos.push(v.x, v.y, v.z); } for (let k = 0; k < n - 1; k++) { const a = b + k * 2; flip ? quad(a, a + 1, a + 3, a + 2) : quad(a, a + 2, a + 3, a + 1); } };
  cap(f0, false); cap(f1, true);
  for (const e of [0, n - 1]) { const b = pos.length / 3; for (let s = 0; s <= S; s++) for (const [r, z] of [o[e], i[e]]) { const v = pt(r, z, f0 + ((f1 - f0) * s) / S); pos.push(v.x, v.y, v.z); } for (let s = 0; s < S; s++) { const a = b + s * 2; e ? quad(a, a + 1, a + 3, a + 2) : quad(a, a + 2, a + 3, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// Cords laid across a profile. tan = 0 is 90 degrees to the rolling direction (radial).
function cords(prof, tan, f0, f1, gap, r) {
  const out = [], n = prof.length, off = [0]; for (let i = 1; i < n; i++) off.push(off[i - 1] + (tan * Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1])) / prof[i][0]);
  const span = off.at(-1), lo = f0 - Math.max(0, span), hi = f1 - Math.min(0, span), df = gap / R;
  for (let f = lo + df / 2; f < hi; f += df) { let run = []; const flush = () => { if (run.length > 2) out.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(run), Math.max(6, Math.round(run.length * .7)), r, 4)); run = []; };
    for (let i = 0; i < n; i++) { const a = f + off[i]; if (a >= f0 && a <= f1) run.push(pt(prof[i][0], prof[i][1], a)); else flush(); } flush(); }
  return merge(out);
}
export function buildTire(M, kind, ox = 0) {
  const rad = kind === 'radial', T = treadBlocks(rad ? 'mixed' : 'lug', R, W, 230 / 360), S = (k) => kind + ':' + k, base = [ox, R, 0];
  const out = resample(sidewall(T.R0, RIM, W), 60), crown = (q) => THREE.MathUtils.smoothstep(q[0], T.R0 * .8, T.R0 * .93);
  const E = 430 * D, st = rad ? { tread: 200, belt: [186, 172, 158, 146], ply: [116], liner: 84 } : { tread: 200, belt: [182, 168], ply: [150, 132, 114, 98], liner: 78 };
  const nb = st.belt.length, np = st.ply.length, tb = .022, tp = rad ? .028 : .022, beltD = .05, plyD = beltD + nb * tb + .006, linD = plyD + np * tp;
  const mid = (q) => beltD + (plyD - beltD) * (1 - crown(q)); // rubber fills the sidewall down to the carcass
  const tr = M.piece(S('tread'), { at: base, ex: [0, 0, -2.9] }); tr.add('rubber', layer(out, inset(out, mid), st.tread * D, E)); tr.add('rubber', T.geo.map((g) => g.rotateZ(250 * D)));
  M.anchor(S('tread'), tr, [Math.sin(212 * D) * R, -Math.cos(212 * D) * R, .1]);
  for (const s of [-1, 1]) for (const [k, z, t] of [[.72, .535, .018], [.22, .505, .014], [.1, .47, .022]]) tr.add('rubber', new THREE.TorusGeometry(RIM + (R - RIM) * k, t, 6, 90, 230 * D).rotateZ((st.tread - 90) * D).translate(0, 0, s * z * W));
  const crownPart = out.filter((q) => Math.abs(q[1]) < W * .42 && q[0] > T.R0 * .8);
  st.belt.forEach((a, i) => { const w = 1 - i * .0, pr = resample(inset(crownPart, beltD + i * tb).filter((q) => Math.abs(q[1]) < W * (.41 - (i === 0 ? .1 : i === nb - 1 ? .05 : 0))), 18), b = M.piece(S('belt'), { at: base, ex: [0, 0, -1.5 + i * (rad ? .3 : .45)] });
    b.add('skim', layer(pr, inset(pr, tb * .8), a * D, E - .02)); b.add(rad ? 'steelcord' : 'nylon', cords(inset(pr, -.004), (i % 2 ? -1 : 1) * (rad ? 2.6 : 1.15), a * D, E - .03, rad ? .034 : .045, rad ? .0085 : .012)); if (i === 0) M.anchor(S('belt'), b, [Math.sin((a + 8) * D) * T.R0 * .97, -Math.cos((a + 8) * D) * T.R0 * .97, 0]); });
  st.ply.forEach((a, i) => { const pr = resample(inset(out, plyD + i * tp), 48), p = M.piece(S('casing'), { at: base, ex: [0, 0, rad ? .15 : -.35 + i * .5] });
    p.add('skim', layer(pr, inset(pr, tp * .8), a * D, E - .03)); p.add(rad ? 'steelcord' : 'nylon', cords(inset(pr, -.005), rad ? 0 : (i % 2 ? -1 : 1) * .85, a * D, E - .04, rad ? .042 : .05, rad ? .011 : .0135)); if (i === 0) M.anchor(S('casing'), p, [Math.sin((a + 8) * D) * T.R0 * .8, -Math.cos((a + 8) * D) * T.R0 * .8, W * .55]); });
  const li = resample(inset(out, linD), 48), l = M.piece(S('liner'), { at: base, ex: [0, 0, rad ? 1.55 : 2.0] }); l.add('liner', layer(li, inset(li, .016), st.liner * D, E - .04)); M.anchor(S('liner'), l, [Math.sin((st.liner + 9) * D) * T.R0 * .9, -Math.cos((st.liner + 9) * D) * T.R0 * .9, 0]);
  const bd = M.piece(S('bead'), { at: base, ex: [0, 0, rad ? 2.8 : 3.2] }), rings = rad ? [0] : [0, .075];
  for (const s of [-1, 1]) for (const dz of rings) { const z0 = s * (W * .4 - .085 - dz), g = []; for (let a = 0; a < 5; a++) for (let b = 0; b < (rad ? 5 : 3); b++) g.push(at(torus(RIM + .035 + a * .0165, .0082, 110, 6), 0, 0, z0 + (b - (rad ? 2 : 1)) * .0165)); bd.add('bronze', g);
    bd.add('filler', layer([[RIM + .125, z0 - .035], [RIM + .3, z0 + s * .045 - .004]], [[RIM + .125, z0 + .035], [RIM + .3, z0 + s * .045 + .004]], 60 * D, E - .05)); }
  M.anchor(S('bead'), bd, [Math.sin(68 * D) * (RIM + .07), -Math.cos(68 * D) * (RIM + .07), W * .32]);
}
export default function tire() {
  const M = new Machine(); M.gR = new THREE.Group(); buildTire(M, 'radial'); const nR = M.pieces.length; buildTire(M, 'nylon');
  M.finish(); M.sets = { radial: M.pieces.slice(0, nR), nylon: M.pieces.slice(nR) }; M.off = { radial: 0, nylon: 0 }; M.vis = { radial: 1, nylon: 1 };
  // show: 'radial' | 'nylon' | 'both'; positions glide so the change reads as one move
  M.tx = { radial: 0, nylon: 7 }; M.cx = { radial: 0, nylon: 9 };
  M.show = (m) => { M.mode = m; M.tx = m === 'both' ? { radial: -2.15, nylon: 2.15 } : m === 'radial' ? { radial: 0, nylon: 14 } : { radial: -14, nylon: 0 }; };
  M.anims.push((t, dt) => { for (const k of ['radial', 'nylon']) { M.cx[k] += (M.tx[k] - M.cx[k]) * (1 - Math.exp(-3.2 * dt)); for (const p of M.sets[k]) { p.o.position.x = M.cx[k]; p.o.visible = Math.abs(M.cx[k]) < 9; } } });
  M.span = 6; M.show('radial'); M.view = { az: .62, el: .16, dist: 11.5, ty: 1.8 }; M.viewX = { az: 1.02, el: .2, dist: 19, ty: 1.8, tz: 0 }; return M;
}
