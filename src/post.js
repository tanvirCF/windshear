// The frame, in order: world, volumetric light, velocity, motion blur, cockpit, bloom, ACES grade.
import * as THREE from 'three';
import { atmo, grade } from './atmosphere.js';
import { SunMap, VOL_FS, RAY_GLSL, beams, rayUniforms, setRay, volUniforms } from './volumetric.js';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
export const pass = (fragmentShader, uniforms, extra) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false, ...extra });
const TILE = 16; // in velocity-buffer pixels

/* ---------- who moved, and how far ---------- */
// Every moving mesh gets a stand-in that is drawn into the velocity buffer with this frame's
// and last frame's transform. Instanced meshes keep last frame's matrices as an attribute.
export class Movers {
  constructor(root) {
    this.root = root; this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = false; this.list = []; this.pvp = new THREE.Matrix4();
    const u = (this.u = { uCur: { value: new THREE.Matrix4() }, uPrev: { value: new THREE.Matrix4() }, tDepth: { value: null }, uNF: { value: new THREE.Vector2() }, uPx: { value: new THREE.Vector2() }, uShut: { value: 1 }, uLim: { value: 0.03 }, uAsp: { value: 1.7 } });
    const mk = (inst) => new THREE.ShaderMaterial({
      uniforms: u, side: THREE.DoubleSide,
      vertexShader: `uniform mat4 uCur, uPrev; varying vec4 vA, vB; ${inst ? 'attribute mat4 aPrev;' : ''}
void main(){ vec4 p = vec4(position, 1.0), q = p; ${inst ? 'p = instanceMatrix*p; q = dot(aPrev[0].xyz, aPrev[0].xyz) < 1e-8 ? p : aPrev*q;' : ''} vA = uCur*p; vB = uPrev*q; gl_Position = vA; }`,
      fragmentShader: `varying vec4 vA, vB; uniform sampler2D tDepth; uniform vec2 uNF, uPx; uniform float uShut, uLim, uAsp;
void main(){ float z = vA.w, s = uNF.x*uNF.y/(uNF.y - texture2D(tDepth, gl_FragCoord.xy*uPx).r*(uNF.y - uNF.x)); if (z > s*1.01 + 0.4) discard;
  vec2 v = (vA.xy/vA.w - vB.xy/max(vB.w, 0.1))*0.5*uShut; float l = length(v*vec2(uAsp, 1.0)); gl_FragColor = vec4(v*min(1.0, uLim/max(l, 1e-6)), z, 1.0); }`,
    });
    this.mat = mk(false); this.imat = mk(true);
  }
  add(...meshes) {
    for (const m of meshes) {
      let p;
      if (m.isInstancedMesh) { p = new THREE.InstancedMesh(m.geometry, this.imat, 1); p.instanceMatrix = m.instanceMatrix; m.geometry.setAttribute('aPrev', (p.prevI = new THREE.InstancedBufferAttribute(m.instanceMatrix.array.slice(), 16).setUsage(THREE.DynamicDrawUsage))); } else p = new THREE.Mesh(m.geometry, this.mat);
      p.src = m; p.prev = new THREE.Matrix4().copy(m.matrixWorld); p.fresh = true; p.matrixAutoUpdate = false; p.matrixWorld = m.matrixWorld; p.frustumCulled = m.frustumCulled;
      p.onBeforeRender = (r, s, cam, g, mat) => { this.u.uCur.value.multiplyMatrices(this.vp, m.matrixWorld); this.u.uPrev.value.multiplyMatrices(this.pvp, p.prev); mat.uniformsNeedUpdate = true; };
      this.scene.add(p); this.list.push(p);
    }
    return meshes[0];
  }
  // Drops stand-ins whose mesh has left the world and hides those whose mesh is hidden.
  sync(vp) {
    this.vp = vp; let gone = false;
    for (const p of this.list) { let o = p.src, vis = true; while (o && o !== this.root) { vis &&= o.visible; o = o.parent; } p.dead = !o; gone ||= p.dead; p.visible = vis && !p.dead; if (p.fresh) { p.prev.copy(p.matrixWorld); p.fresh = false; } if (p.prevI) p.count = p.src.count; }
    if (gone) { for (const p of this.list) if (p.dead) this.scene.remove(p); this.list = this.list.filter((p) => !p.dead); }
  }
  commit() { for (const p of this.list) { p.prev.copy(p.matrixWorld); if (p.prevI) { p.prevI.array.set(p.src.instanceMatrix.array); p.prevI.needsUpdate = true; } } this.pvp.copy(this.vp); }
}

export class Post {
  constructor(renderer, root) {
    this.r = renderer;
    this.scene = new THREE.Scene(); this.cam = new THREE.Camera();
    this.quad = new THREE.Mesh(tri); this.quad.frustumCulled = false; this.scene.add(this.quad);
    this.mips = []; this.sun = new SunMap(); this.movers = new Movers(root); this.vp = new THREE.Matrix4(); this.cut = true;

    this.vol = pass(VOL_FS, volUniforms);
    // Averages the 4x4 dither of the march, staying on one side of depth edges.
    this.volBlur = pass(`varying vec2 vUv; uniform sampler2D tVol; uniform vec2 uPx; ${RAY_GLSL}
      void main(){ float z = linZ(texture2D(tDepth, vUv).r); vec4 s = vec4(0.0); float w = 0.0;
        for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) { vec2 q = vUv + (vec2(x, y) - 1.5)*uPx; float k = 1.0/(0.02 + abs(linZ(texture2D(tDepth, q).r) - z)/z); s += texture2D(tVol, q)*k; w += k; }
        gl_FragColor = s/w; }`, { ...rayUniforms(), tVol: { value: null }, uPx: { value: new THREE.Vector2() } });

    // Velocity of everything that stands still, from depth and last frame's camera.
    this.camVel = pass(`varying vec2 vUv; ${RAY_GLSL} uniform mat4 uPvp; uniform float uShut, uLim, uAsp;
      void main(){ float z = linZ(texture2D(tDepth, vUv).r); vec4 p = uPvp*vec4(uEye + ray(vUv)*z, 1.0);
        vec2 v = (vUv - (p.xy/max(p.w, 0.1)*0.5 + 0.5))*uShut; float l = length(v*vec2(uAsp, 1.0)); gl_FragColor = vec4(v*min(1.0, uLim/max(l, 1e-6)), z, 1.0); }`,
    { ...rayUniforms(), uPvp: { value: this.movers.pvp }, uShut: this.movers.u.uShut, uLim: this.movers.u.uLim, uAsp: this.movers.u.uAsp });
    const biggest = (n, step) => `varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx;
      void main(){ vec2 b = vec2(0.0); float m = -1.0; for (int x = 0; x < ${n}; x++) for (int y = 0; y < ${n}; y++) { vec2 v = texture2D(t, vUv + (vec2(x, y) - ${((n - 1) / 2).toFixed(1)})*uPx*${step}).xy; float l = dot(v, v); if (l > m) { m = l; b = v; } } gl_FragColor = vec4(b, 0.0, 1.0); }`;
    this.tileMax = pass(biggest(8, '2.0'), { t: { value: null }, uPx: { value: new THREE.Vector2() } });
    this.nearMax = pass(biggest(3, '1.0'), { t: { value: null }, uPx: { value: new THREE.Vector2() } });

    // Gathers along the strongest nearby motion. A sample counts when it is moving far enough to
    // smear over this pixel, or when this pixel is smearing over it (McGuire et al. 2012).
    this.join = pass(/* glsl */`
      varying vec2 vUv; ${RAY_GLSL} uniform sampler2D tScene, tVol, tVel, tNear; uniform vec2 uRes, uVp; uniform float uMB, uVolOn, uT;
      float cone(float t, float v){ return clamp(1.0 - t/v, 0.0, 1.0); }
      float cyl(float t, float v){ return 1.0 - smoothstep(0.95*v, 1.05*v, t); }
      void main(){
        vec3 c = texture2D(tScene, vUv).rgb; float ign = fract(52.9829189*fract(dot(gl_FragCoord.xy + uT*5.588, vec2(0.06711056, 0.00583715))));
        if (uMB > 0.5) {
          vec2 n = texture2D(tNear, vUv + (ign - 0.5)*${(TILE).toFixed(1)}/uRes).xy; float L = length(n*uRes);
          if (L > 0.75) {
            vec4 v0 = texture2D(tVel, vUv); float l0 = max(length(v0.xy*uRes), 0.5), w = 1.0/l0, ext = 0.6 + v0.z*0.04; vec3 s = c*w;
            for (int i = 0; i < 7; i++) {
              float k = mix(-1.0, 1.0, (float(i) + ign + 0.5)/8.0), T = abs(k)*L; vec2 q = vUv + n*k; vec4 v = texture2D(tVel, q); float l = max(length(v.xy*uRes), 0.5);
              float f = clamp(1.0 - (v.z - v0.z)/ext, 0.0, 1.0), b = clamp(1.0 - (v0.z - v.z)/ext, 0.0, 1.0);
              float a = f*cone(T, l) + b*cone(T, l0) + cyl(T, l)*cyl(T, l0)*2.0; s += min(texture2D(tScene, q).rgb, 24.0)*a; w += a;
            }
            c = s/w;
          }
        }
        if (uVolOn > 0.5) { // depth-aware upsample from quarter size
          float z = linZ(texture2D(tDepth, vUv).r); vec2 p = vUv*uVp - 0.5, f = fract(p), b = (floor(p) + 0.5)/uVp; vec4 s = vec4(0.0); float w = 0.0;
          for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1), q = b + o/uVp, g = mix(1.0 - f, f, o); float k = (g.x*g.y + 0.001)/(0.01 + abs(linZ(texture2D(tDepth, q).r) - z)/z); s += texture2D(tVol, q)*k; w += k; }
          s /= w; c = c*s.a + s.rgb;
        }
        gl_FragColor = vec4(c, 1.0);
      }`, { ...rayUniforms(), tScene: { value: null }, tVol: { value: null }, tVel: { value: null }, tNear: { value: null }, uRes: { value: new THREE.Vector2() }, uVp: { value: new THREE.Vector2() }, uMB: { value: 0 }, uVolOn: { value: 0 }, uT: { value: 0 } });

    this.down = pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = texture2D(t, vUv+o*px).rgb;
        if (first > 0.5) { float m = max(c.r,max(c.g,c.b)); c = min(c, 30.0)*smoothstep(1.1, 2.1, m); }
        return c; }
      void main(){ gl_FragColor = vec4(s(vec2(0.0))*0.5 + (s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*0.125, 1.0); }`,
    { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.up = pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
      vec3 s(float x, float y){ return texture2D(t, vUv+vec2(x,y)*px).rgb; }
      void main(){ gl_FragColor = vec4((s(-2.,0.)+s(2.,0.)+s(0.,2.)+s(0.,-2.)+2.*(s(-1.,1.)+s(1.,1.)+s(1.,-1.)+s(-1.,-1.)))/12.0*0.72, 1.0); }`,
    { t: { value: null }, px: { value: new THREE.Vector2() } }, { blending: THREE.AdditiveBlending, transparent: true });

    this.u = {
      tScene: { value: null }, tBloom: { value: null }, uPx: { value: new THREE.Vector2() }, ...grade,
      uHurt: { value: 0 }, uShield: { value: 0 }, uLow: { value: 0 }, uFade: { value: 0 },
      uFadeCol: { value: new THREE.Color(0, 0, 0) }, uT: { value: 0 }, uAspect: { value: 1 }, uExposure: { value: 1.2 }, uFxaa: { value: 1 },
    };
    this.final = pass(/* glsl */`
      varying vec2 vUv;
      uniform sampler2D tScene, tBloom; uniform vec2 uPx;
      uniform float uHurt, uShield, uLow, uFade, uT, uAspect, uExposure, uFxaa, uSat, uCon; uniform vec3 uFadeCol, uSlope, uOffset, uPower;
      float luma(vec3 c){ c = c/(1.0+c); return dot(c, vec3(0.299,0.587,0.114)); }
      vec3 fxaa(vec2 uv){
        vec3 m = texture2D(tScene, uv).rgb;
        if (uFxaa < 0.5) return m;
        float nw = luma(texture2D(tScene, uv+vec2(-1.,-1.)*uPx).rgb), ne = luma(texture2D(tScene, uv+vec2(1.,-1.)*uPx).rgb);
        float sw = luma(texture2D(tScene, uv+vec2(-1.,1.)*uPx).rgb), se = luma(texture2D(tScene, uv+vec2(1.,1.)*uPx).rgb);
        float lm = luma(m), mn = min(lm,min(min(nw,ne),min(sw,se))), mx = max(lm,max(max(nw,ne),max(sw,se)));
        if (mx-mn < max(0.02, mx*0.11)) return m;
        vec2 d = vec2(-((nw+ne)-(sw+se)), (nw+sw)-(ne+se));
        float r = 1.0/(min(abs(d.x),abs(d.y)) + max((nw+ne+sw+se)*0.03125, 0.0078));
        d = clamp(d*r, -6.0, 6.0)*uPx;
        vec3 a = 0.5*(texture2D(tScene, uv-d*0.1667).rgb + texture2D(tScene, uv+d*0.1667).rgb);
        vec3 b = a*0.5 + 0.25*(texture2D(tScene, uv-d*0.5).rgb + texture2D(tScene, uv+d*0.5).rgb);
        float lb = luma(b);
        return (lb < mn || lb > mx) ? a : b;
      }
      // Grade in ACEScg, then Stephen Hill's fit of the ACES RRT and sRGB ODT.
      const mat3 TO_AP1 = mat3(0.613097,0.070194,0.020616, 0.339523,0.916354,0.109570, 0.047379,0.013452,0.869815);
      const mat3 RRT_SAT = mat3(0.970889,0.0108892,0.0108892, 0.0269633,0.986963,0.0269633, 0.00214758,0.00214758,0.96215);
      const mat3 ODT = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
      vec3 aces(vec3 c){
        c = TO_AP1*c;
        c = pow(max(c*uSlope + uOffset, 0.0), uPower);                            // CDL: slope, offset, power
        c = exp2((log2(max(c, 1e-6)) + 2.4739)*uCon - 2.4739);                    // contrast round middle grey, in stops
        c = max(mix(vec3(dot(c, vec3(0.272229,0.674082,0.053690))), c, uSat*(1.0 - uLow*0.55)), 0.0);
        c = RRT_SAT*c; c = (c*(c + 0.0245786) - 0.000090537)/(c*(0.983729*c + 0.432951) + 0.238081);
        return clamp(ODT*c, 0.0, 1.0);
      }
      void main(){
        vec2 q = vUv-0.5; float r2 = dot(q*vec2(uAspect,1.0), q*vec2(uAspect,1.0));
        vec3 c = fxaa(vUv) + texture2D(tBloom, vUv).rgb*0.2;
        c = aces(c*uExposure*(1.0 - 0.32*smoothstep(0.18, 0.95, r2)));
        float edge = smoothstep(0.16, 0.9, r2);
        c = mix(c, vec3(0.95,0.16,0.10), edge*min(0.6, uHurt*0.62 + uLow*(0.2+0.1*sin(uT*5.0))));
        c = mix(c, vec3(0.35,0.9,0.95), edge*uShield*0.5);
        c = mix(c, uFadeCol, uFade);
        c = mix(c*12.92, 1.055*pow(max(c,0.0), vec3(1.0/2.4))-0.055, step(0.0031308, c));
        gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453)-0.5)/255.0, 1.0);
      }`, this.u);
  }

  setSize(w, h, samples) {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    if (this.w === w && this.h === h && this.samples === samples) return;
    Object.assign(this, { w, h, samples });
    for (const t of [this.rt, this.rt2, this.volA, this.volB, this.vel, this.tile, this.near, ...this.mips]) { t?.depthTexture?.dispose(); t?.dispose(); }
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }, N = { ...o, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, T = (x, y, k = o) => new THREE.WebGLRenderTarget(Math.max(2, Math.ceil(x)), Math.max(2, Math.ceil(y)), { ...k, depthBuffer: !!k.depthBuffer });
    const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); d.minFilter = d.magFilter = THREE.NearestFilter;
    this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, samples, depthBuffer: true, depthTexture: d });
    this.rt2 = new THREE.WebGLRenderTarget(w, h, { ...o, samples, depthBuffer: true });
    this.volA = T(w / 4, h / 4); this.volB = T(w / 4, h / 4);
    this.vel = T(w / 2, h / 2, { ...N, depthBuffer: true }); this.tile = T(w / 2 / TILE, h / 2 / TILE, N); this.near = T(w / 2 / TILE, h / 2 / TILE, N);
    this.mips = []; let a = w, b = h;
    for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push(T(a, b)); }
    for (const m of [this.vol, this.volBlur, this.camVel, this.join]) m.uniforms.tDepth.value = d; this.movers.u.tDepth.value = d;
    this.volBlur.uniforms.tVol.value = this.volA.texture; this.volBlur.uniforms.uPx.value.set(1 / this.volA.width, 1 / this.volA.height);
    this.tileMax.uniforms.t.value = this.vel.texture; this.tileMax.uniforms.uPx.value.set(1 / this.vel.width, 1 / this.vel.height);
    this.nearMax.uniforms.t.value = this.tile.texture; this.nearMax.uniforms.uPx.value.set(1 / this.tile.width, 1 / this.tile.height);
    this.movers.u.uPx.value.set(1 / this.vel.width, 1 / this.vel.height); this.movers.u.uAsp.value = w / h;
    const j = this.join.uniforms; j.tScene.value = this.rt.texture; j.tVol.value = this.volB.texture; j.tVel.value = this.vel.texture; j.tNear.value = this.near.texture; j.uRes.value.set(w, h); j.uVp.value.set(this.volA.width, this.volA.height);
    this.u.uPx.value.set(1 / w, 1 / h); this.u.uAspect.value = w / h; this.u.uFxaa.value = samples ? 0 : 1; this.cut = true;
  }

  blit(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }

  // o: { scene, cam, over: [scene, cam] drawn sharp on top, dt, vol, blur, atm, focus }
  render(o) {
    const r = this.r, { cam } = o; r.autoClear = false;
    if (o.vol) this.sun.update(r, o.scene, o.focus, o.atm.lightDir);
    r.setRenderTarget(this.rt); r.clear(); r.render(o.scene, cam);
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);

    const j = this.join.uniforms; j.uVolOn.value = o.vol ? 1 : 0; setRay(j, cam);
    if (o.vol) {
      const u = volUniforms; setRay(u, cam); setRay(this.volBlur.uniforms, cam); u.uBn.value = beams.n; u.uKeyDir.value.copy(o.atm.lightDir); u.uKey.value.copy(o.atm.sun.color).multiplyScalar(o.atm.sun.intensity * 0.3); u.uThin.value = 1 - (o.atm.under || 0);
      this.blit(this.vol, this.volA); this.blit(this.volBlur, this.volB);
    }
    // Velocity is scaled to a fixed shutter time, so the look does not depend on frame rate.
    const M = this.movers, blur = o.blur && !this.cut && o.dt > 0; M.sync(this.vp); j.uMB.value = blur ? 1 : 0; j.uT.value = (j.uT.value + 1) % 64;
    if (blur) {
      M.u.uShut.value = (0.5 * (1 / 75)) / o.dt; M.u.uNF.value.set(cam.near, cam.far); setRay(this.camVel.uniforms, cam);
      r.setRenderTarget(this.vel); r.clearDepth(); this.blit(this.camVel, this.vel); r.render(M.scene, cam);
      this.blit(this.tileMax, this.tile); this.blit(this.nearMax, this.near);
    }
    if (o.dt > 0 || this.cut) M.commit(); this.cut = false;

    r.setRenderTarget(this.rt2); r.clearDepth(); this.blit(this.join, this.rt2);
    if (o.over) { r.clearDepth(); r.render(...o.over); }

    let src = this.rt2;
    for (let i = 0; i < this.mips.length; i++) {
      const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i ? 0 : 1; this.blit(this.down, this.mips[i]); src = this.mips[i];
    }
    for (let i = this.mips.length - 1; i > 0; i--) { const u = this.up.uniforms; u.t.value = this.mips[i].texture; u.px.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.blit(this.up, this.mips[i - 1]); }
    this.u.tScene.value = this.rt2.texture; this.u.tBloom.value = this.mips[0].texture;
    this.blit(this.final, null);
  }
}
