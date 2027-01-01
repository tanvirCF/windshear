// Particles simulated on the GPU. Positions and velocities live in two float textures; a shader
// moves every particle each frame through wind, curling air, gravity, the ship's wake and blast
// waves, and bounces them off whatever is in the depth buffer. They fill a box round the camera
// that wraps, so there is always air to fly through: pollen, leaves, snow, petals or embers.
import * as THREE from 'three';
import { atmo } from './atmosphere.js';
import { BIOMES } from './islands.js';
import { RAY_GLSL, rayUniforms, setRay } from './volumetric.js';
import { damp } from './util.js';

const BOX = 78;
//            colour A, colour B, size, gravity, drag, glow by day, glow by night, how much it tumbles
const KIND = {
  verdant: [0xf4f3c0, 0xcfe59a, 0.05, 0.25, 1.5, 0, 1.5, 0],
  amber: [0xe07a2c, 0xb93f28, 0.17, 2.1, 1.3, 0, 0, 1],
  frost: [0xffffff, 0xdcecff, 0.085, 2.6, 1.7, 0, 0.15, 0],
  blossom: [0xffc4d6, 0xf58fb2, 0.15, 1.5, 1.4, 0, 0, 1],
  ember: [0xff8a3a, 0xff5a22, 0.065, -2.2, 1.2, 2.2, 4, 0],
};

const SIM_FS = /* glsl */`
precision highp sampler2D;
layout(location = 0) out vec4 oP; layout(location = 1) out vec4 oV;
uniform sampler2D tP, tV; uniform float uDt, uT, uInit, uHit; uniform vec3 uC, uShip, uShipV; uniform vec4 uPhys, uBl[4]; uniform mat4 uVP;
${RAY_GLSL.replace('texture2D', 'texture')}
vec3 h3(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz)*q.zyx); }
vec3 curl(vec3 p){ return vec3(sin(p.z) + cos(p.y), sin(p.x) + cos(p.z), sin(p.y) + cos(p.x)); } // ABC flow: swirls, never piles up
vec3 at(vec2 uv){ return uEye + ray(uv)*linZ(texture(tDepth, uv).r); }
void main(){
  ivec2 i = ivec2(gl_FragCoord.xy);
  if (uInit > 0.5) { vec3 h = h3(gl_FragCoord.xy); oP = vec4(uC + (h - 0.5)*${(BOX * 2).toFixed(1)}, h3(gl_FragCoord.yx + 7.0).x); oV = vec4(0.0); return; }
  vec4 P = texelFetch(tP, i, 0), V = texelFetch(tV, i, 0); vec3 p = P.xyz, v = V.xyz;
  vec3 air = vec3(5.5, 0.0, 2.6) + curl(p*0.023 + uT*0.13)*3.0 + curl(p.yzx*0.071 - uT*0.33)*1.5;
  // wake: air dragged along behind the ship and wound up by its engines, pushed aside at the nose
  vec3 r = p - uShip; float sp = length(uShipV); vec3 f = uShipV/max(sp, 1.0); float back = -dot(r, f); vec3 rad = r + f*back; float rr = max(length(rad), 0.4);
  float wk = smoothstep(-6.0, 5.0, back)*exp(-max(back, 0.0)*0.016)*exp(-rr*rr/110.0)*min(sp/120.0, 2.4);
  air += wk*(f*sp*0.4 + cross(f, rad/rr)*24.0) + rad/rr*exp(-dot(r, r)/80.0)*sp*0.22;
  for (int k = 0; k < 4; k++) { vec3 d = p - uBl[k].xyz; float q = dot(d, d); v += d/sqrt(q + 4.0)*uBl[k].w*exp(-q/1600.0); }
  v += (air - v)*(1.0 - exp(-uPhys.y*uDt)); v.y -= uPhys.x*uPhys.y*(0.6 + 0.8*P.w)*uDt;
  vec3 n = p + v*uDt;
  if (uHit > 0.5) { // bounce off what was drawn last frame
    vec4 c = uVP*vec4(n, 1.0); vec2 uv = c.xy/c.w*0.5 + 0.5;
    if (c.w > 2.0 && all(greaterThan(uv, vec2(0.01))) && all(lessThan(uv, vec2(0.99)))) {
      float z = linZ(texture(tDepth, uv).r);
      if (c.w > z && c.w < z + 5.0) { vec2 e = vec2(0.004, 0.0); vec3 a = at(uv), N = normalize(cross(at(uv + e) - a, at(uv + e.yx) - a)); if (dot(N, uEye - a) < 0.0) N = -N; if (dot(v, N) < 0.0) v = reflect(v, N)*0.4; n = a + N*0.25; }
    }
  }
  n = uC + mod(n - uC + ${BOX}.0, ${BOX * 2}.0) - ${BOX}.0;
  oP = vec4(n, P.w); oV = vec4(v, 0.0);
}`;

const VS = /* glsl */`
precision highp sampler2D;
uniform sampler2D tP, tV; uniform int uN; uniform vec3 uCamV, uA, uB, uSunDir, uSunCol, uHaze; uniform vec4 uLook; uniform float uShut, uT, uNight, uAspect; varying vec2 vQ; varying vec4 vC;
void main(){
  ivec2 i = ivec2(gl_InstanceID % uN, gl_InstanceID/uN); vec4 P = texelFetch(tP, i, 0); vec3 v = texelFetch(tV, i, 0).xyz;
  vec3 to = P.xyz - cameraPosition; float d = length(to);
  vec3 a = (viewMatrix*vec4(P.xyz, 1.0)).xyz, b = a - mat3(viewMatrix)*(v - uCamV)*uShut; // where it was when the shutter opened
  if (a.z > -1.0 || b.z > -0.6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float s = uLook.x*(0.55 + 0.9*P.w), w = s*mix(1.0, 0.35 + 0.65*abs(cos(uT*(2.0 + 3.0*P.w) + P.w*40.0)), uLook.w);
  vec4 A = projectionMatrix*vec4(a, 1.0), B = projectionMatrix*vec4(b, 1.0); vec2 D = (B.xy/B.w - A.xy/A.w)*vec2(uAspect, 1.0); float L = length(D), S = s*projectionMatrix[1][1]/A.w; vec2 u = L > 1e-5 ? D/L : vec2(0.0, 1.0);
  float k = position.y*0.5 + 0.5; gl_Position = mix(A, B, k); gl_Position.xy += (u*position.y*s + vec2(u.y, -u.x)*position.x*w)*projectionMatrix[1][1]/vec2(uAspect, 1.0);
  vec3 col = mix(uA, uB, fract(P.w*7.3)); float glow = mix(uLook.y, uLook.z*(0.25 + 0.75*pow(0.5 + 0.5*sin(uT*(0.8 + P.w*2.0) + P.w*60.0), 3.0)), uNight);
  float through = pow(max(dot(to/d, uSunDir), 0.0), 3.0); // thin things light up against the sun
  vec3 lit = col*(uHaze*0.55 + uSunCol*(0.35 + 1.1*through)) + col*glow;
  float al = smoothstep(2.0, 7.0, d)*smoothstep(${BOX}.0, ${(BOX * 0.6).toFixed(1)}, d)*(0.14 + 0.66*S/(S + L*0.5));
  vQ = position.xy; vC = vec4(lit*al, al*(1.0 - min(glow, 1.0)));
}`;

export class Sim {
  constructor(scene) {
    this.scene = scene; this.n = 0; this.blasts = []; this.bi = 0; this.on = false; this.camP = new THREE.Vector3(); this.camV = new THREE.Vector3(); this.biome = -1; this.k = [0, 0, 0, 0, 0, 0];
    this.sc = new THREE.Scene(); this.cam = new THREE.Camera(); const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.u = { ...rayUniforms(), tP: { value: null }, tV: { value: null }, uDt: { value: 0 }, uT: { value: 0 }, uInit: { value: 1 }, uHit: { value: 0 }, uC: { value: new THREE.Vector3() }, uShip: { value: new THREE.Vector3(0, -1e4, 0) }, uShipV: { value: new THREE.Vector3() }, uPhys: { value: new THREE.Vector4() }, uVP: { value: new THREE.Matrix4() }, uBl: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) } };
    const q = new THREE.Mesh(tri, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: SIM_FS })); q.frustumCulled = false; this.sc.add(q);
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.g = g;
    this.du = { ...atmo, tP: this.u.tP, tV: this.u.tV, uN: { value: 1 }, uCamV: { value: this.camV }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uLook: { value: new THREE.Vector4(0.06, 0, 0, 0) }, uShut: { value: 1 / 90 }, uT: this.u.uT, uAspect: { value: 1.7 } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.du, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: VS, fragmentShader: 'varying vec2 vQ; varying vec4 vC; void main(){ float r = dot(vQ, vQ); if (r > 1.0) discard; gl_FragColor = vC*smoothstep(1.0, 0.25, r); }' }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; this.mesh.visible = false; scene.add(this.mesh);
  }
  // n: particles along one side of the texture, so n * n in all. 0 switches the simulation off.
  size(n) {
    if (n === this.n) return; this.n = n; this.a?.dispose(); this.b?.dispose(); this.a = this.b = null; if (!n) return;
    const mk = () => new THREE.WebGLRenderTarget(n, n, { count: 2, type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, depthBuffer: false });
    this.a = mk(); this.b = mk(); this.du.uN.value = n; this.g.instanceCount = n * n; this.u.uInit.value = 1;
  }
  blast(p, power) { const b = this.blasts[this.bi = (this.bi + 1) % 4] || (this.blasts[this.bi] = { p: new THREE.Vector3(), w: 0 }); b.p.copy(p); b.w = power; }

  update(r, post, cam, dt, ship, biome, show) {
    this.mesh.visible = !!this.n && show; if (!this.n || !show) return;
    const K = KIND[BIOMES[biome].id], u = this.u, L = this.du, j = this.biome < 0 ? 1 : 1 - Math.exp(-dt * 0.8); this.biome = biome;
    this.k = this.k.map((x, i) => x + (K[i + 2] - x) * j); L.uA.value.lerp(C1.set(K[0]), j); L.uB.value.lerp(C1.set(K[1]), j);
    L.uLook.value.set(this.k[0], this.k[3], this.k[4], this.k[5]); u.uPhys.value.set(this.k[1], this.k[2], 0, 0); L.uAspect.value = cam.aspect;
    V1.setFromMatrixPosition(cam.matrixWorld); if (dt > 0) { V2.subVectors(V1, this.camP).divideScalar(dt); if (V2.length() > 1500) V2.set(0, 0, 0); this.camV.copy(V2); } this.camP.copy(V1); if (dt <= 0) return;
    u.uC.value.copy(V1); u.uDt.value = Math.min(dt, 0.05); u.uT.value = (u.uT.value + dt) % 1000; u.uShip.value.copy(ship.pos); u.uShipV.value.copy(ship.vel);
    for (let i = 0; i < 4; i++) { const b = this.blasts[i], x = u.uBl.value[i]; if (b?.w) { x.set(b.p.x, b.p.y, b.p.z, b.w); b.w = 0; } else x.w = 0; }
    u.uHit.value = post.rt?.depthTexture && this.ready ? 1 : 0; u.tDepth.value = post.rt?.depthTexture; u.tP.value = this.a.textures[0]; u.tV.value = this.a.textures[1];
    r.setRenderTarget(this.b); r.render(this.sc, this.cam); [this.a, this.b] = [this.b, this.a]; u.tP.value = this.a.textures[0]; u.tV.value = this.a.textures[1]; u.uInit.value = 0;
  }
  // Remembers the view the depth buffer was drawn with.
  seen(post, cam) { setRay(this.u, cam); this.u.uVP.value.copy(post.vp); this.ready = true; }
}
const C1 = new THREE.Color(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3();
