// Renderer, studio light, scan transition, camera and quality control.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { N8AOPass } from 'n8ao';

export const BG = new THREE.Color('#e9e9e7');
export const RED = new THREE.Color('#bd1026');

// Uniforms shared by every patched material.
export const G = {
  scan: { value: 1000 },          // world x of the scan plane; parts left of it are visible
  scanW: { value: 1.6 },          // width of the hologram band ahead of the plane
  scanOn: { value: 0 },
  time: { value: 0 },
};

// Adds to a standard material: scan reveal, ghosting, red highlight and fine surface wear.
const CLEAN = { value: 0 };
export function patch(mat, { wear = 0.12, scale = 9, dirt = CLEAN, grime = 1 } = {}) {
  const u = (mat.userData.u = { ghost: { value: 0 }, hot: { value: 0 } });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uScan: G.scan, uScanW: G.scanW, uScanOn: G.scanOn, uTime: G.time, uGhost: u.ghost, uHot: u.hot, uBg: { value: BG }, uRed: { value: RED }, uWear: { value: wear }, uWearS: { value: scale }, uDirt: dirt, uGrime: { value: grime } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLow; varying float vLow; varying vec3 vWP; varying vec3 vOP;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wpp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wpp = instanceMatrix * wpp;
        #endif
        vWP = (modelMatrix * wpp).xyz; vOP = position; vLow = aLow;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWP; varying vec3 vOP; varying float vLow; float dustK = 0.;
      uniform float uScan, uScanW, uScanOn, uTime, uGhost, uHot, uWear, uWearS, uDirt, uGrime; uniform vec3 uBg, uRed;
      float h31(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      float sd = vWP.x - uScan; float holo = 0.;
      if (uScanOn > .5 && sd > 0.) {
        if (sd > uScanW) discard;
        vec3 g = abs(fract(vWP*5.)-.5); vec3 fw = fwidth(vWP*5.);
        vec3 l = smoothstep(fw*1.4, vec3(0.), .5-g);
        holo = max(l.x, max(l.y, l.z)) * (1. - sd/uScanW);
        if (holo < .12) discard;
      }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if (uDirt > 0.) { // site dust: heavy near the ground, thin film and run-off streaks above
        float n1 = vn(vOP*2.1)*.55 + vn(vOP*7.3)*.3 + vn(vOP*31.)*.15, st = vn(vec3(vOP.x*9., vOP.y*.7, vOP.z*9.));
        dustK = clamp(smoothstep(.12, .95, vLow*(.5 + n1*.95))*.8 + smoothstep(.52, .85, n1)*.16 + smoothstep(.6, .95, st)*.1, 0., .86) * uDirt * uGrime;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.335, .235, .15)*(.72 + n1*.55), dustK);
      }`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor *= 1. - dustK;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      { roughnessFactor = mix(roughnessFactor, .95, dustK); float n = vn(vOP*uWearS)*.6 + vn(vOP*uWearS*4.3)*.4; roughnessFactor = clamp(roughnessFactor + (n-.5)*uWear*2., .03, 1.); }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      { vec3 V = normalize(vViewPosition); float fr = pow(1.-abs(dot(V, normalize(vNormal))), 2.);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uBg*mix(.97,.62,fr), uGhost*.93);
        float lm = dot(gl_FragColor.rgb, vec3(.3,.59,.11)); gl_FragColor.rgb = mix(gl_FragColor.rgb, uRed*(.45 + lm*1.6 + fr*.9 + .08*sin(uTime*3.)), uHot*.82);
        if (uScanOn > .5) {
          if (holo > 0.) { gl_FragColor.rgb = mix(uBg, uRed*1.1, holo); }
          else gl_FragColor.rgb += uRed*3.*smoothstep(-.14, 0., sd);
        } }`);
  };
  mat.customProgramCacheKey = () => 'cph2';
  return mat;
}

function studio(renderer) {
  const s = new THREE.Scene();
  const add = (w, h, x, y, z, i, c = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 0.41, 0.43), side: THREE.BackSide })));
  add(26, 14, 0, 24, 0, 3.6);            // overhead softbox
  add(5, 22, -24, 8, 14, 5);             // left strip
  add(4, 20, 25, 9, 8, 4.2);             // right strip
  add(30, 5, 0, 7, -27, 3.2);            // rear bank
  add(10, 14, -12, 0, 28, 0.03, 0x000000); // black flags give the metal its dark edges
  add(12, 14, 18, 1, 25, 0.03, 0x000000);
  add(60, 60, 0, -16, 0, 0.62);          // floor bounce
  const p = new THREE.PMREMGenerator(renderer);
  const rt = p.fromScene(s, 0.02); p.dispose();
  return rt.texture;
}

const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));

export class Engine {
  constructor(canvas) {
    const q = new URLSearchParams(location.search);
    this.fixedQ = q.has('q') ? +q.get('q') : null;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('shot') });
    const r = this.r;
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.scene.background = BG.clone();
    this.scene.environment = studio(r); this.scene.environmentIntensity = 0.95;
    this.cam = new THREE.PerspectiveCamera(26, 16 / 9, 0.1, 400);
    const key = (this.key = new THREE.DirectionalLight(0xfffaf2, 1.75));
    key.position.set(-7, 15, 10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; key.shadow.radius = 7;
    this.scene.add(key, key.target);
    const rim = new THREE.DirectionalLight(0xffffff, 0.7); rim.position.set(9, 6, -12); this.scene.add(rim);
    this.floorC = new THREE.Mesh(new THREE.CircleGeometry(34, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: BG }));
    this.floorS = new THREE.Mesh(new THREE.CircleGeometry(33, 64).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.2, color: 0x101214 }));
    this.floorS.receiveShadow = true; this.floorS.position.y = 0.004;
    this.scene.add(this.floorC, this.floorS);
    this.setSpan(9);

    this.view = { az: 0.7, el: 0.25, dist: 20, tx: 0, ty: 1, tz: 0, shift: 0, lift: 0 };
    this.goal = { ...this.view };
    this.user = { az: 0, el: 0, zoom: 1, gaz: 0, gel: 0, gzoom: 1 };
    this.sway = 1; this.lambda = 2.6;

    this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType }));
    this.ao = new N8AOPass(this.scene, this.cam, 8, 8);
    Object.assign(this.ao.configuration, { aoRadius: 1.5, distanceFalloff: 0.9, intensity: 3.6, halfRes: true, gammaCorrection: false, accumulate: false });
    this.ao.configuration.color = new THREE.Color(0x0c0d10);
    this.ao.setQualityMode('Medium');
    this.plain = new RenderPass(this.scene, this.cam); this.composer.addPass(this.plain); this.composer.addPass(this.ao);
    this.composer.addPass(new OutputPass());
    this.smaa = new SMAAPass(8, 8); this.composer.addPass(this.smaa);
    this.level = this.fixedQ ?? 2; this.ft = 16; this.slow = 0; this.frames = 0;
    this.updaters = new Set();
  }
  setSpan(s) { // shadow frustum follows subject size
    const c = this.key.shadow.camera; c.left = -s; c.right = s; c.top = s; c.bottom = -s; c.near = 0.5; c.far = 60 + s * 2; c.updateProjectionMatrix();
    this.key.position.set(-7, 15, 10).multiplyScalar(Math.max(1, s / 10));
  }
  resize(w, h) {
    this.w = w; this.h = h;
    const max = [0.75, 1, 1.5, 2][this.level];
    const pr = Math.min(devicePixelRatio || 1, max);
    this.r.setPixelRatio(pr); this.r.setSize(w, h, false);
    this.composer.setPixelRatio(pr); this.composer.setSize(w, h);
    this.plain.enabled = this.level === 0; this.ao.enabled = this.level > 0;
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  look(v, snap) {
    Object.assign(this.goal, v); this.user.gaz = this.user.gel = 0; this.user.gzoom = 1;
    if (snap) { Object.assign(this.view, this.goal); Object.assign(this.user, { az: 0, el: 0, zoom: 1 }); }
  }
  place(dt) {
    const v = this.view, g = this.goal, u = this.user;
    for (const k in g) v[k] = damp(v[k], g[k], this.lambda, dt);
    u.az = damp(u.az, u.gaz, 7, dt); u.el = damp(u.el, u.gel, 7, dt); u.zoom = damp(u.zoom, u.gzoom, 7, dt);
    const t = G.time.value;
    const az = v.az + u.az + Math.sin(t * 0.22) * 0.07 * this.sway, el = Math.min(1.45, Math.max(0.02, v.el + u.el + Math.sin(t * 0.17) * 0.012 * this.sway));
    const d = v.dist * u.zoom, ce = Math.cos(el);
    this.cam.position.set(v.tx + d * ce * Math.sin(az), v.ty + d * Math.sin(el), v.tz + d * ce * Math.cos(az));
    this.cam.lookAt(v.tx, v.ty, v.tz);
    if (this.cam.position.y < 0.15) this.cam.position.y = 0.15;
    this.cam.setViewOffset(this.w, this.h, -v.shift * this.w, v.lift * this.h, this.w, this.h);
  }
  render(dt) {
    G.time.value += dt;
    this.place(dt);
    this.updaters.forEach((f) => f(G.time.value, dt));
    this.composer.render(dt);
  }
  // Steps quality down when the machine cannot hold a smooth rate.
  govern(ms) {
    if (this.fixedQ !== null || document.hidden) return;
    this.frames++; if (this.frames < 90 || ms > 400) return;
    this.ft += (ms - this.ft) * 0.05;
    if (this.ft > 30 && this.level > 0) { this.slow += ms; if (this.slow > 2500) { this.level--; this.slow = 0; this.ft = 16; this.frames = 0; this.resize(this.w, this.h); } } else this.slow = 0;
  }
}
