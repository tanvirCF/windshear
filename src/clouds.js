// The cloud sea far below, and drifting cumulus built from sorted soft puffs.
import * as THREE from 'three';
import { atmo, ATMO_GLSL, SEA_Y, shade } from './atmosphere.js';
import { SHADE_GLSL } from './volumetric.js';
import { TAU, rng } from './util.js';

export class CloudSea {
  constructor(scene) {
    const rings = 84, segs = 120, pos = [], idx = [];
    for (let i = 0; i <= rings; i++) {
      const r = i === 0 ? 0 : 30 * Math.pow(15000 / 30, (i - 1) / (rings - 1));
      for (let j = 0; j < segs; j++) { const a = (j / segs) * TAU; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
    }
    for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
      const a = i * segs + j, b = i * segs + ((j + 1) % segs), c = a + segs, d = b + segs;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...atmo, ...shade, uC: { value: new THREE.Vector2() } },
      side: THREE.DoubleSide,
      vertexShader: /* glsl */`
uniform vec2 uC; uniform float uTime; uniform sampler2D uNoise;
varying vec3 vW; varying float vH;
void main(){
  vec2 w = position.xz + uC;
  vec2 q = w + vec2(uTime*5.0, uTime*2.0);
  float h = textureLod(uNoise, q*0.00006, 0.0).g*0.65 + textureLod(uNoise, q*0.00021+0.3, 1.0).g*0.35;
  vH = h;
  vW = vec3(w.x, ${SEA_Y.toFixed(1)} + (h-0.62)*420.0, w.y);
  gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
}`,
      fragmentShader: /* glsl */`
varying vec3 vW; varying float vH;
${ATMO_GLSL}${SHADE_GLSL}
float hh(vec2 q){ return texture2D(uNoise, q*0.00021+0.3).g*0.55 + texture2D(uNoise, q*0.0008).g*0.3 + texture2D(uNoise, q*0.0027).r*0.15; }
void main(){
  vec3 v = vW - cameraPosition; float dist = length(v); vec3 d = v/dist;
  vec2 q = vW.xz + vec2(uTime*5.0, uTime*2.0);
  float h = hh(q), e = 46.0;
  vec3 n = normalize(vec3(h-hh(q+vec2(e,0.0)), 0.13, h-hh(q+vec2(0.0,e))));
  float l = clamp(dot(n, normalize(uSunDir+vec3(0.0,0.25,0.0)))*0.75+0.3, 0.0, 1.0);
  float crest = smoothstep(0.42, 0.86, h*0.6+vH*0.4);
  vec3 shade = mix(uHaze*0.62, uZenith*0.75+uHaze*0.25, 0.45);
  vec3 lit = uHaze*0.55 + uSunCol*0.62 + uHorizon*0.12;
  float sh = sunShade(vW); // islands lay long shadows across the deck
  vec3 c = mix(shade, lit, l*(0.35+0.65*crest)*(0.25+0.75*sh));
  c += uSunCol*0.25*pow(max(dot(d,uSunDir),0.0), 5.0)*crest*sh;
  // lightning under the deck, most visible at night
  float cellT = floor(uTime*1.7); vec2 lc = floor(vW.xz/2600.0);
  float fl = fract(sin(dot(lc+cellT, vec2(12.98,78.23)))*43758.5);
  c += vec3(0.5,0.62,1.0)*step(0.985, fl)*(1.0-crest)*(0.35+uNight)*fract(-uTime*1.7)*smoothstep(1500.0,300.0,length(fract(vW.xz/2600.0)-0.5)*2600.0);
  float f = atmoFog(dist*0.86);
  gl_FragColor = vec4(mix(c, atmoColor(d), f), 1.0);
}`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1;
    scene.add(this.mesh);
  }
  update(cam) { this.mesh.material.uniforms.uC.value.set(cam.x, cam.z); }
}

const MAX = 3400;
export class Clouds {
  constructor(scene) {
    this.cells = new Map();
    this.list = [];
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.aP = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.aD = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aP', this.aP);
    g.setAttribute('aD', this.aD);
    this.geo = g;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...atmo }, transparent: true, depthWrite: false, premultipliedAlpha: true,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: /* glsl */`
attribute vec4 aP; attribute vec3 aD;
varying vec2 vQ; varying vec3 vV; varying vec3 vI; varying vec3 vSun; uniform vec3 uSunDir;
void main(){
  vec4 mv = viewMatrix*vec4(aP.xyz, 1.0);
  float c = cos(aD.x), s = sin(aD.x);
  vec2 q = position.xy; vec2 o = vec2(c*q.x - s*q.y, (s*q.x + c*q.y));
  mv.xy += o*aP.w*vec2(1.0,0.82);
  vQ = q; vI = aD; vV = (vec4(mv.xyz,0.0)*viewMatrix).xyz;
  vec3 sv = mat3(viewMatrix)*uSunDir;
  vSun = vec3(c*sv.x + s*sv.y, -s*sv.x + c*sv.y, sv.z);
  gl_Position = projectionMatrix*mv;
}`,
      fragmentShader: /* glsl */`
varying vec2 vQ; varying vec3 vV; varying vec3 vI; varying vec3 vSun;
${ATMO_GLSL}
void main(){
  float r2 = dot(vQ,vQ); if (r2 > 1.0) discard;
  float dist = length(vV); vec3 d = vV/dist;
  vec4 nz = texture2D(uNoise, vQ*0.21 + vI.x*3.7);
  float n = nz.g*0.75 + texture2D(uNoise, vQ*0.55 + vI.x*1.3).r*0.25;
  float body = (1.0-r2);
  float a = smoothstep(0.16, 0.72, body*0.95 + (n-0.55)*1.05);
  a *= vI.z*smoothstep(25.0, 210.0, dist);
  if (a < 0.006) discard;
  vec3 nn = normalize(vec3(vQ*0.95, sqrt(1.0-r2)*0.75) + vec3(nz.r-0.5, nz.g-0.5, 0.0)*1.1);
  float l = clamp(dot(nn, vSun)*0.55+0.5, 0.0, 1.0);
  l = mix(l, 1.0, vI.y*0.35)*(0.42+0.58*vI.y);
  vec3 shade = mix(uZenith*0.8+uHaze*0.22, uHaze*0.7, 0.45);
  vec3 lit = uSunCol*0.74 + uHaze*0.38 + uHorizon*0.1;
  vec3 c = mix(shade, lit, l);
  float fw = max(dot(d,uSunDir),0.0); fw *= fw; fw *= fw;
  c += uSunCol*fw*(1.0-a)*0.9;
  c = mix(c, atmoColor(d), atmoFog(dist));
  gl_FragColor = vec4(c*a, a);
}`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    scene.add(this.mesh);
    this.tick = 0;
  }

  // Deterministic puffs for one cloud.
  static make(x, y, z, scale, seed) {
    const r = rng(seed), out = [], n = Math.round(13 + scale * 11), W = 230 * scale, H = 95 * scale, sx = 0.7 + r() * 0.8;
    for (let i = 0; i < n; i++) {
      const a = r() * TAU, k = Math.sqrt(r()), px = Math.cos(a) * k * W * sx, pz = Math.sin(a) * k * W;
      const h = (1 - k * k) * r();
      out.push({ x: x + px, y: y + h * H * 1.7, z: z + pz, s: (78 + 78 * (1 - k) + r() * 42) * (0.62 + scale * 0.38), r: r() * TAU, h: 0.3 + 0.7 * h + r() * 0.1, a: 0.92 });
    }
    return out;
  }

  add(key, puffs) { this.cells.set(key, puffs); this.dirty = true; }
  remove(key) { if (this.cells.delete(key)) this.dirty = true; }

  update(cam) {
    if (this.dirty) {
      this.list = [];
      for (const p of this.cells.values()) this.list.push(...p);
      this.dirty = false; this.tick = 0;
    }
    if (this.tick-- > 0) return;
    this.tick = 7;
    const L = this.list;
    for (const p of L) { const dx = p.x - cam.x, dy = p.y - cam.y, dz = p.z - cam.z; p.d = dx * dx + dy * dy + dz * dz; }
    L.sort((a, b) => b.d - a.d);
    const off = Math.max(0, L.length - MAX), n = L.length - off, P = this.aP.array, D = this.aD.array;
    for (let i = 0; i < n; i++) {
      const p = L[i + off];
      P[i * 4] = p.x; P[i * 4 + 1] = p.y; P[i * 4 + 2] = p.z; P[i * 4 + 3] = p.s;
      D[i * 3] = p.r; D[i * 3 + 1] = Math.min(1, p.h); D[i * 3 + 2] = p.a;
    }
    this.geo.instanceCount = n;
    for (const a of [this.aP, this.aD]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; }
  }

  // How deep in cloud a point is, 0..1. Used for canopy mist and audio.
  density(p) {
    let m = 0;
    for (const c of this.list) { if (Math.abs(c.x - p.x) > c.s) continue; const d = Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z) / c.s; if (d < 1) m += (1 - d) * 0.8; }
    return Math.min(1, m);
  }
}
