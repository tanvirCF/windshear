// Particles (simulated on the GPU), ribbon trails, debris and shockwaves.
import * as THREE from 'three';
import { atmo, ATMO_GLSL } from './atmosphere.js';
import { sharedHull } from './models.js';
import { G } from './game.js';
import { rand } from './util.js';

const v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);

class Particles {
  constructor(scene, max, smoke) {
    this.max = max; this.i = 0; this.lo = Infinity; this.hi = -1;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const mk = (n, name) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * n), n).setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a; };
    this.P = mk(4, 'aP'); this.V = mk(4, 'aV'); this.T = mk(4, 'aT'); this.C = mk(4, 'aC');
    for (let i = 0; i < max; i++) this.P.array[i * 4 + 3] = -1e6;
    g.instanceCount = max;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...atmo }, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: smoke ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor,
      vertexShader: /* glsl */`
attribute vec4 aP, aV, aT, aC; // pos+birth, vel+drag, life+size0+size1+stretch, colour+alpha
uniform float uTime; varying vec2 vQ; varying vec4 vC; varying float vK; varying vec3 vV; varying float vS;
void main(){
  float age = uTime - aP.w, k = age/aT.x;
  if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0,2.0,2.0,1.0); return; }
  vec3 p = aP.xyz + aV.xyz*(aV.w > 0.01 ? (1.0-exp(-aV.w*age))/aV.w : age);
  float s = mix(aT.y, aT.z, 1.0-(1.0-k)*(1.0-k));
  vec4 mv = viewMatrix*vec4(p, 1.0);
  vec2 o = position.xy*s;
  if (aT.w > 0.0) { // streak along the velocity
    vec3 vv = mat3(viewMatrix)*aV.xyz*exp(-aV.w*age); float L = length(vv.xy);
    vec2 d = L > 0.001 ? vv.xy/L : vec2(0.0,1.0);
    o = d*position.y*(s + L*aT.w) + vec2(d.y,-d.x)*position.x*s;
  } else { float a = aP.w*37.0 + k*1.2*sign(fract(aP.w*91.0)-0.5), c = cos(a), n = sin(a); o = vec2(c*o.x-n*o.y, n*o.x+c*o.y); }
  mv.xy += o;
  vQ = position.xy; vC = aC; vK = k; vS = fract(aP.w*13.7); vV = (vec4(mv.xyz,0.0)*viewMatrix).xyz;
  gl_Position = projectionMatrix*mv;
}`,
      fragmentShader: smoke ? /* glsl */`
varying vec2 vQ; varying vec4 vC; varying float vK; varying vec3 vV; varying float vS;
${ATMO_GLSL}
void main(){
  float r2 = dot(vQ,vQ); if (r2 > 1.0) discard;
  float n = texture2D(uNoise, vQ*0.24+vS).g, d = length(vV);
  float a = smoothstep(0.1+vK*0.45, 0.85, (1.0-r2)*0.8+n*0.45)*vC.a*(1.0-vK)*smoothstep(4.0,30.0,d);
  if (a < 0.004) discard;
  vec3 c = vC.rgb*(uHaze*0.5+uSunCol*(0.25+0.4*(vQ.y*0.5+0.5))+0.06);
  gl_FragColor = vec4(mix(c, atmoColor(vV/d), atmoFog(d))*a, a);
}` : /* glsl */`
varying vec2 vQ; varying vec4 vC; varying float vK; varying vec3 vV; varying float vS;
uniform float uFogDen;
void main(){
  float r2 = dot(vQ,vQ); if (r2 > 1.0) discard;
  float a = (1.0-r2); a *= a*(0.35+0.65*a); float x = length(vV)*uFogDen;
  gl_FragColor = vec4(vC.rgb*(a*vC.a*(1.0-vK*vK)*exp(-x*x)*smoothstep(1.5,12.0,length(vV))), 1.0);
}`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = smoke ? 2 : 4;
    scene.add(this.mesh);
  }
  emit(p, vel, drag, life, s0, s1, stretch, r, g, b, a) {
    const i = this.i, j = i * 4; this.i = (i + 1) % this.max;
    this.P.array.set([p.x, p.y, p.z, atmo.uTime.value + Math.random() * 0.004], j);
    this.V.array.set([vel.x, vel.y, vel.z, drag], j);
    this.T.array.set([life, s0, s1, stretch], j);
    this.C.array.set([r, g, b, a], j);
    if (i < this.lo) this.lo = i; if (i > this.hi) this.hi = i;
  }
  flush() {
    if (this.hi < 0) return;
    for (const a of [this.P, this.V, this.T, this.C]) { a.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); a.needsUpdate = true; }
    this.lo = Infinity; this.hi = -1;
  }
}

const SEG = 26, RIB = 40;
class Ribbons {
  constructor(scene) {
    const n = RIB * SEG * 2, idx = [];
    const g = this.g = new THREE.BufferGeometry();
    g.setAttribute('position', this.P = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', this.C = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    for (let r = 0; r < RIB; r++) for (let i = 0; i < SEG - 1; i++) { const a = (r * SEG + i) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 3;
    scene.add(this.mesh);
    this.slots = Array.from({ length: RIB }, () => ({ on: false, pts: [], t: 0 }));
  }
  take(color, width) {
    const s = this.slots.find((x) => !x.on && !x.pts.length);
    if (!s) return null;
    Object.assign(s, { on: true, color: new THREE.Color(color), width, t: 0, gain: 1, near: false });
    return s;
  }
  update(dt, cam) {
    const P = this.P.array, C = this.C.array;
    this.slots.forEach((s, r) => {
      const base = r * SEG * 2;
      if (!s.on && s.pts.length) { s.pts.length = Math.max(0, s.pts.length - Math.ceil(dt * 45)); }
      if (!s.pts.length) { if (s.clean) return; s.clean = true; P.fill(0, base * 3, (base + SEG * 2) * 3); C.fill(0, base * 3, (base + SEG * 2) * 3); return; }
      s.clean = false;
      for (let i = 0; i < SEG; i++) {
        const a = s.pts[Math.min(i, s.pts.length - 1)], b = s.pts[Math.min(i + 1, s.pts.length - 1)], c = s.pts[Math.max(0, Math.min(i, s.pts.length - 1) - 1)];
        v.subVectors(c, b); w.subVectors(cam, a); const d = w.length(); v.cross(w).normalize();
        const k = 1 - i / (SEG - 1), wd = s.width * (0.35 + 0.65 * k) * (1 + d * 0.0009), j = (base + i * 2) * 3;
        P[j] = a.x + v.x * wd; P[j + 1] = a.y + v.y * wd; P[j + 2] = a.z + v.z * wd;
        P[j + 3] = a.x - v.x * wd; P[j + 4] = a.y - v.y * wd; P[j + 5] = a.z - v.z * wd;
        const f = k * k * s.gain * (i >= s.pts.length - 1 ? 0 : 1) * Math.exp(-((d * 0.00026) ** 2)) * (s.near ? Math.min(1, Math.max(0, d - 9) / 14) : Math.min(1, Math.max(0, d - 25) / 90));
        for (const o of [0, 3]) { C[j + o] = s.color.r * f; C[j + o + 1] = s.color.g * f; C[j + o + 2] = s.color.b * f; }
      }
    });
    this.P.needsUpdate = this.C.needsUpdate = true;
  }
  push(s, p, dt) {
    if (!s) return;
    s.t -= dt;
    if (s.t <= 0 || !s.pts.length) { s.t = 0.045; const o = s.pts.length >= SEG ? s.pts.pop() : new THREE.Vector3(); s.pts.unshift(o.copy(p)); } else s.pts[0].copy(p);
  }
  free(s) { if (s) s.on = false; }
}

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.add = new Particles(scene, 5000, false);
    this.smoke = new Particles(scene, 2200, true);
    this.rib = new Ribbons(scene);

    const dg = new THREE.TetrahedronGeometry(1), n = dg.attributes.position.count;
    dg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(0.12), 3));
    dg.setAttribute('aGlow', new THREE.Float32BufferAttribute(new Float32Array(n), 1));
    this.debris = new THREE.InstancedMesh(dg, sharedHull, 110);
    this.debris.frustumCulled = false;
    this.bits = Array.from({ length: 110 }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), a: new THREE.Vector3(), t: 0, s: 1 }));
    m4.makeScale(0, 0, 0); for (let i = 0; i < 110; i++) this.debris.setMatrixAt(i, m4);
    this.bi = 0; scene.add(this.debris); G.movers.add(this.debris);

    this.waves = Array.from({ length: 10 }, () => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), new THREE.ShaderMaterial({
        uniforms: { uK: { value: 0 }, uCol: { value: new THREE.Color() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        vertexShader: 'varying vec3 vN, vP; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalMatrix*normal; vP = mv.xyz; gl_Position = projectionMatrix*mv; }',
        fragmentShader: 'varying vec3 vN, vP; uniform float uK; uniform vec3 uCol; void main(){ float f = pow(1.0-abs(dot(normalize(vN), normalize(vP))), 3.5); gl_FragColor = vec4(uCol*f*(1.0-uK)*(1.0-uK), 1.0); }',
      }));
      m.visible = false; m.renderOrder = 4; scene.add(m);
      return { m, t: 1, dur: 1, r: 1 };
    });

    this.light = new THREE.PointLight(0xffa060, 0, 500, 1.6);
    scene.add(this.light);
  }

  spark(p, dir, col = [6, 3, 1], n = 7, speed = 90) {
    for (let i = 0; i < n; i++) {
      v.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().addScaledVector(dir, 0.7).multiplyScalar(speed * rand(0.3, 1.2));
      this.add.emit(p, v, 2.5, rand(0.2, 0.55), 0.5, 0.15, 0.05, ...col, 1);
    }
    this.add.emit(p, v.set(0, 0, 0), 0, 0.13, 4, 7, 0, ...col, 0.5);
  }

  explode(p, size = 10, vel = null, col = null) {
    G.sim?.blast(p, size * 4);
    const z = vel || v.set(0, 0, 0).clone();
    const A = col || [7, 3.1, 0.9], B = col ? [col[0] * 0.5, col[1] * 0.5, col[2] * 0.5] : [4.5, 1.2, 0.3];
    this.add.emit(p, z, 0, 0.17, size * 1.8, size * 3.2, 0, A[0] * 1.2, A[1] * 1.5, A[2] * 2, 1);
    for (let i = 0; i < 16; i++) {
      v.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(size * 3.4).add(z);
      this.add.emit(p, v, 2.6, rand(0.3, 0.75), size * rand(0.5, 1), size * rand(1.1, 1.9), 0, ...(i % 2 ? A : B), 0.5);
    }
    for (let i = 0; i < 26; i++) {
      v.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(size * rand(6, 17)).add(z);
      this.add.emit(p, v, 1.5, rand(0.5, 1.3), size * 0.07 + 0.2, 0.1, 0.045, ...A, 1);
    }
    for (let i = 0; i < 11; i++) {
      v.set(rand(-1, 1), rand(-0.5, 1), rand(-1, 1)).multiplyScalar(size * 1.5).addScaledVector(z, 0.5);
      const g = rand(0.16, 0.42);
      this.smoke.emit(p, v, 1.2, rand(1.3, 2.8), size * 0.7, size * rand(1.9, 3.1), 0, g, g * 0.93, g * 0.95, 0.8);
    }
    const n = Math.min(14, 3 + Math.floor(size / 3));
    for (let i = 0; i < n; i++) {
      const b = this.bits[this.bi = (this.bi + 1) % this.bits.length];
      b.life = rand(1.4, 2.6); b.p.copy(p); b.v.set(rand(-1, 1), rand(-0.3, 1), rand(-1, 1)).multiplyScalar(size * 4).addScaledVector(z, 0.7);
      b.a.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(); b.t = rand(6, 15); b.s = size * rand(0.05, 0.17);
    }
    this.wave(p, size * 6, 0.45, col ? [A[0] * 0.4, A[1] * 0.4, A[2] * 0.4] : [2.2, 1.3, 0.7]);
    this.light.position.copy(p); this.light.color.setRGB(A[0] / 7, A[1] / 7, A[2] / 7); this.light.intensity = size * 2400; this.light.distance = size * 50;
  }

  wave(p, r, dur, col) {
    const s = this.waves.find((x) => x.t >= 1) || this.waves[0];
    if (r > 200) G.sim?.blast(p, 90); s.t = 0; s.dur = dur; s.r = r; s.m.position.copy(p); s.m.visible = true; s.m.material.uniforms.uCol.value.setRGB(...col);
  }

  puff(p, vel, size, life, g = 0.8, a = 0.5) { this.smoke.emit(p, vel, 0.9, life, size, size * 3, 0, g, g, g, a); }
  glow(p, vel, size, life, c, a = 1) { this.add.emit(p, vel, 0.5, life, size, size * 0.2, 0, ...c, a); }

  update(dt, cam) {
    for (let i = 0; i < this.bits.length; i++) {
      const b = this.bits[i]; if (b.life <= 0) continue;
      b.life -= dt; b.v.y -= 46 * dt; b.p.addScaledVector(b.v, dt);
      q.setFromAxisAngle(b.a, b.t * b.life);
      const s = b.life > 0 ? b.s * Math.min(1, b.life * 2) : 0;
      m4.compose(b.p, q, v.copy(one).multiplyScalar(s).multiply(w.set(1, 0.5, 1.8)));
      this.debris.setMatrixAt(i, m4);
      if (s && Math.random() < dt * 22) this.smoke.emit(b.p, w.set(0, 0, 0), 0, 0.9, b.s * 1.4, b.s * 4, 0, 0.2, 0.19, 0.2, 0.5);
    }
    this.debris.instanceMatrix.needsUpdate = true;
    for (const s of this.waves) {
      if (s.t >= 1) continue;
      s.t += dt / s.dur; if (s.t >= 1) { s.m.visible = false; continue; }
      s.m.scale.setScalar(Math.max(0.01, s.r * (1 - (1 - s.t) ** 3))); s.m.material.uniforms.uK.value = s.t;
    }
    this.light.intensity *= Math.exp(-dt * 9);
    this.rib.update(dt, cam);
    this.add.flush(); this.smoke.flush();
  }
}
