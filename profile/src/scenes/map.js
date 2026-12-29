// Indonesia in relief with the five CPH sites. Outline: Natural Earth (public domain).
import * as THREE from 'three';
import geo from '../../assets/indonesia.json';
import { Machine, cylY, sphere, torus, at, tube } from '../kit.js';
const K = .34, X = (lng) => (lng - 118) * K, Z = (lat) => -(lat + 2.2) * K; export const SCALE = { X, Z };
export default function map(branches) {
  const M = new Machine(), land = M.piece('land'), sul = M.piece('sulawesi');
  for (const ring of geo) { let cx = 0, cy = 0; ring.forEach((p) => { cx += p[0]; cy += p[1]; }); cx /= ring.length; cy /= ring.length; const s = new THREE.Shape(ring.map(([a, b]) => new THREE.Vector2(X(a), -Z(b)))), isS = cx > 118.6 && cx < 125.4 && cy > -6.4 && cy < 2; const g = new THREE.ExtrudeGeometry(s, { depth: isS ? .3 : .14, bevelEnabled: true, bevelThickness: .015, bevelSize: .012, bevelOffset: -.012, bevelSegments: 1 }).rotateX(-Math.PI / 2); (isS ? sul : land).add(isS ? 'land' : 'land2', g); }
  const hq = branches.find((b) => b.slug === 'makassar'), top = (b) => (b.slug === 'jakarta' ? .16 : .32);
  branches.forEach((b, i) => { const h = .35 + (b.area ? b.area / 20000 : .05) * 1.5, p = M.piece(b.slug, { at: [X(b.lng), top(b), Z(b.lat)] }); p.add('red', cylY(.06, h, .06, 28), [0, h / 2, 0]); p.add('white', cylY(.075, .03, .075, 28), [0, h + .015, 0]); const r = M.piece(b.slug, { at: [X(b.lng), top(b) + .02, Z(b.lat)] }); r.add('red', at(torus(.2, .012, 48, 6), 0, 0, 0, Math.PI / 2)); M.anims.push((t, dt, m) => { const u = (t * .45 + i * .2) % 1; r.o.scale.setScalar(.6 + u * 1.6 * m); }); M.anchor(b.slug, p, [0, h + .05, 0]);
    if (b !== hq) { const a = new THREE.Vector3(X(hq.lng), .34, Z(hq.lat)), c = new THREE.Vector3(X(b.lng), top(b) + .02, Z(b.lat)), mid = a.clone().add(c).multiplyScalar(.5); mid.y += .5 + a.distanceTo(c) * .22; const cv = new THREE.QuadraticBezierCurve3(a, mid, c), l = M.piece('route'); l.add('red', new THREE.TubeGeometry(cv, 40, .012, 6)); for (let k = 0; k < 2; k++) { const d = M.piece('route'); d.add('red', sphere(.045, 12)); M.anims.push((t) => cv.getPoint((t * .16 + k * .5 + i * .13) % 1, d.o.position)); } } });
  M.span = 9; M.view = M.viewX = { az: .06, el: .78, dist: 21, ty: 0, tz: .2 }; return M.finish();
}
