// Passenger car. Body from "Car Concept" by Eric Chadwick, (c) 2024 Darmstadt Graphics Group GmbH,
// CC BY 4.0. Textures removed, geometry simplified, materials replaced. Running gear is our own.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import data from '../../assets/car.glb';
import { Machine, box, cylX, cylZ, at, mirrorZ, bar, diesel, radiator, fan, batteryBox, tireGeo, tube } from '../kit.js';
const matOf = (n, node) => /Paint 1/.test(n) ? 'red' : /Paint 2/.test(n) ? 'paint2' : /Glass/.test(n) ? 'glass' : /Headlight/.test(n) ? 'lamp' : /Brakelight|Signal/.test(n) ? 'tail' : /Disc/.test(n) ? 'steel' : /Brake/.test(n) ? 'red' : /Rim|Mirror|Hardware/.test(n) ? 'alu' : /Tire/.test(n) ? 'rubber' : /Interior 3/.test(n) ? 'fabric' : /Mechanical/.test(n) ? 'dark' : /Seat/.test(node) ? 'dark' : 'black';
const RULES = [ // node pattern, system, explode offset, delay
  [/^Engine$|^Axles$/, null], [/Wheel(Front|Rear)[LR]/, 'wheel'],
  [/BodyDoorR|InteriorDoorR/, 'body', [0, .15, 1.15]], [/BodyDoorL|InteriorDoorL/, 'body', [0, .15, -1.15]],
  [/BodyHood/, 'body', [.55, 1.1, 0]], [/BodyRoof|Windshield|BodyPillars|BodyRear|RearHatch|RearPanels|WindowsRear|Taillights|Turnsignals/, 'body', [-.2, 1.75, 0]],
  [/BodyPanelsColor2/, 'body', [0, .0, 0]], [/Interior/, 'chassis', [0, .62, 0]], [/.*/, 'chassis', [0, 0, 0]] ];
export default async function car() {
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(Uint8Array.from(atob(data.slice(data.indexOf(',') + 1)), (c) => c.charCodeAt(0)).buffer, '');
  const M = new Machine(), R = .38, map = new Map(); gltf.scene.updateMatrixWorld(true);
  const turn = new THREE.Matrix4().makeRotationY(Math.PI / 2), nameOf = (o) => { let n = o, s = ''; while (n) { s += ' ' + n.name; n = n.parent; } return s; };
  gltf.scene.traverse((o) => { if (!o.isMesh) return; const own = o.name + ' ' + (o.parent?.name || ''), full = nameOf(o);
    let rule = RULES.find((r) => r[0].test(full) && (r[0].source.length > 3)) ; const wh = full.match(/Wheel(Front|Rear)(L|R)/); if (/\bEngine\b|\bAxles\b/.test(full)) return; if (!rule) rule = RULES.at(-1);
    const g = o.geometry.clone(); for (const k of ['position', 'normal']) { const a = g.attributes[k], f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); } g.setAttribute(k, new THREE.BufferAttribute(f, 3)); }
    g.applyMatrix4(o.matrixWorld).applyMatrix4(turn); const mn = o.material.name || '', mat = matOf(mn, full);
    if (wh) { const s = wh[2] === 'L' ? -1 : 1, x = wh[1] === 'Front' ? 1.49 : -1.31, key = wh[0]; if (mat === 'rubber') return; if (!map.has(key)) map.set(key, M.piece('tire', { at: [x, R, s * .98], ex: [0, 0, s * .95] })); const p = map.get(key); g.translate(-x, -R, -s * .98);
      if (/Brake|Disc/.test(mn)) { const kb = key + 'b'; if (!map.has(kb)) map.set(kb, M.piece('hydraulic', { at: [x, R, s * .98], ex: [0, 0, s * .3] })); map.get(kb).add(mat, g); } else p.add(mat, g); return; }
    const key = rule[1] + rule[2]; if (!map.has(key)) map.set(key, M.piece(rule[1], { ex: rule[2] })); map.get(key).add(mat, g); });
  for (const k of ['FrontL', 'FrontR', 'RearL', 'RearR']) { const p = map.get('Wheel' + k); if (!p) continue; p.use('rubber', tireGeo(R, .262, .25, 'car')); p.roll = 1 / R; (M.rollers ||= []).push(p); }
  const e = M.piece('engine', { at: [1.5, .4, 0], ex: [.75, .48, 0], d: .1, rot: [0, Math.PI / 2, 0] }); diesel(e, { cyl: 4, L: .42, s: .4 }); M.anchor('engine', e, [0, .34, 0]);
  const rd = M.piece('engine', { at: [2.0, .5, 0], ex: [1.0, .05, 0] }); radiator(rd, .7, .36, 0, 0, 0, .05); fan(rd, .15, -.07, 0, -.16, 7); fan(rd, .15, -.07, 0, .16, 7);
  const g = M.piece('drive', { at: [1.35, .4, -.42], ex: [.75, .1, -.35] }); g.add('alu', cylZ(.16, .26, .19)); g.add('alu', box(.24, .22, .2, .04), [-.12, -.04, -.05]); g.add('steel', bar([-.02, -.02, -.4], [-.02, -.02, 1.15], .018)); M.anchor('drive', g, [0, .18, 0]);
  const bt = M.piece('battery', { at: [1.05, .6, .5], ex: [.9, .62, .75] }); batteryBox(bt, 0, 0, 0, 1, .55); M.anchor('battery', bt, [0, .12, 0]);
  const ch = M.piece('chassis'); ch.add('dark', cylZ(.035, 1.7), [-1.31, R, 0]); ch.add('dark', cylZ(.03, 1.6), [1.49, R - .08, 0]); ch.add('steel', tube([[1.0, .2, .1], [0, .17, .1], [-1.2, .2, .2], [-2.0, .25, .5]], .028, 30, 8)); M.anchor('chassis', ch, [-.4, .4, .7]);
  const fr = map.get('WheelFrontR'); if (fr) M.anchor('tire', fr, [0, 0, .15]); const hb = map.get('WheelRearRb'); if (hb) M.anchor('hydraulic', hb, [0, 0, .1]);
  M.span = 4; M.view = { az: .68, el: .15, dist: 10.5, ty: .62, tx: .05 }; M.viewX = { az: .74, el: .27, dist: 15.5, ty: 1.05, tx: .15 }; return M.finish();
}
