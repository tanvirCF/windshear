// Sky, sun, planet, stars, and the fog that ties every material to the sky colour.
import * as THREE from 'three';
import { makeNoiseTexture, smooth, lerp, TAU } from './util.js';

export const SEA_Y = -620;          // top of the cloud sea
export const DAY_LENGTH = 1100;     // seconds for a full day

export const atmo = {
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunCol: { value: new THREE.Color() },
  uZenith: { value: new THREE.Color() },
  uHorizon: { value: new THREE.Color() },
  uHaze: { value: new THREE.Color() },
  uFogDen: { value: 0.00026 },
  uTime: { value: 0 },
  uNight: { value: 0 },
  uNoise: { value: null },
};
// Filled by the sun map in volumetric.js. uSunOn is 0 while it is switched off.
export const shade = { uSunMap: { value: null }, uSunMat: { value: new THREE.Matrix4() }, uSunOn: { value: 0 } };
// Colour grade for the current time of day, applied in ACEScg by post.js.
export const grade = { uSlope: { value: new THREE.Vector3(1, 1, 1) }, uOffset: { value: new THREE.Vector3() }, uPower: { value: new THREE.Vector3(1, 1, 1) }, uSat: { value: 1 }, uCon: { value: 1 } };

export const ATMO_GLSL = /* glsl */`
uniform vec3 uSunDir, uSunCol, uZenith, uHorizon, uHaze;
uniform float uFogDen, uTime, uNight;
uniform sampler2D uNoise;
vec3 atmoColor(vec3 d){
  float s = max(dot(d, uSunDir), 0.0);
  float s2 = s*s, s6 = s2*s2*s2;
  vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-0.03, 0.8, d.y), 0.62));
  c = mix(c, uHaze, smoothstep(0.02, -0.3, d.y));
  float s48 = s6*s6; s48 *= s48; s48 *= s48;
  return c + uSunCol * (0.16*s6 + 0.3*s48) * smoothstep(-0.5, 0.05, d.y);
}
float atmoFog(float dist){ float x = dist*uFogDen; return 1.0 - exp(-x*x); }
// Image-based light without an image: the sky above, pre-blurred by roughness r.
vec3 atmoEnv(vec3 d, float r){
  vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-0.03 - 0.55*r, 0.8 + 0.3*r, d.y), 0.62));
  c = mix(c, uHaze*0.82, smoothstep(0.02 + 0.5*r, -0.3 - 0.4*r, d.y));
  return c + uSunCol*0.16*pow(max(dot(d, uSunDir), 0.0), mix(7.0, 1.5, r));
}
// Karis' fit of the split-sum GGX table: scale and bias for F0.
vec2 envBRDF(float r, float nv){
  vec4 q = r*vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a = min(q.x*q.x, exp2(-9.28*nv))*q.x + q.y; return vec2(-1.04, 1.04)*a + q.zw;
}
vec3 envSpec(vec3 v, vec3 n, vec3 f0, float r){
  float nv = max(dot(-v, n), 0.0); vec2 ab = envBRDF(r, nv); return atmoEnv(reflect(v, n), r)*(f0*ab.x + ab.y);
}
`;

// Light that enters a thin or waxy surface and leaves somewhere else: wrapped light round the
// terminator, plus sun carried through from behind. Goes in after three's own lights.
// amount: how translucent this pixel is. tint: colour the light picks up inside.
export const sssGLSL = (amount, tint) => `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ float am = ${amount};
  if (am > 0.001) {
    vec3 sL = directionalLights[0].direction, sC = directionalLights[0].color;
    float sSh = clamp(directLight.color.g/max(sC.g, 1e-4), 0.0, 1.0), nl = dot(normal, sL);
    float through = pow(clamp(dot(geometryViewDir, -normalize(sL + normal*0.35)), 0.0, 1.0), 3.0)*1.5 + max(0.0, -nl)*0.5;
    float wrap = max(0.0, (nl + 0.55)/1.55) - max(0.0, nl);
    reflectedLight.directDiffuse += sC*RECIPROCAL_PI*pow(diffuseColor.rgb, vec3(0.75))*(${tint})*am*(through*mix(0.45, 1.0, sSh) + wrap*0.6*mix(0.3, 1.0, sSh));
  } }
#endif`;
// Small surface relief from a height value, using screen derivatives.
export const BUMP_GLSL = `
vec2 dHdxy(float h, float k){ return vec2(dFdx(h), dFdy(h))*k; }
vec3 bumpN(vec3 p, vec3 n, vec2 dH, float fd){
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy,n), r2 = cross(n,sx);
  float det = dot(sx,r1)*fd; vec3 g = sign(det)*(dH.x*r1 + dH.y*r2);
  return normalize(abs(det)*n - g);
}`;

// Replace the built-in fog so lit materials fade into the same sky the dome draws.
THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
varying vec3 vFogVec;
#endif`;
THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
vFogVec = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz;
#endif`;
THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
varying vec3 vFogVec;
${ATMO_GLSL}
#endif`;
THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
{ float fd = length(vFogVec); gl_FragColor.rgb = mix(gl_FragColor.rgb, atmoColor(vFogVec/fd), atmoFog(fd)); }
#endif`;

// Gives a built-in material the shared sky uniforms plus an optional extra patch.
export function worldMat(mat, key = '', hook) {
  mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, atmo); hook?.(s); };
  mat.customProgramCacheKey = () => 'w:' + key;
  return mat;
}

export const PLANET_DIR = new THREE.Vector3(-0.42, 0.3, -0.86).normalize();

const C = (h) => new THREE.Color(h);
// Keyed on sun height (sine of elevation).
const KEYS = [
  { e: -0.24, g: [[1.5, 1.6, 1.72], [0.001, 0.002, 0.006], [1, 1, 0.98], 0.88, 1.0], zen: C('#070c22'), hor: C('#22356b'), haze: C('#18244d'), sun: C('#000000'), key: C('#7f9be8'), ki: 1.5, sky: C('#4a66b4'), gnd: C('#26356a'), hi: 1.7, night: 1 },
  { e: -0.06, g: [[1.0, 0.99, 1.02], [0.002, 0.001, 0.008], [1, 1, 0.98], 0.9, 1.03], zen: C('#19245c'), hor: C('#c86a7e'), haze: C('#6d4f86'), sun: C('#ff6a4a'), key: C('#ff8a70'), ki: 0.35, sky: C('#6a62a8'), gnd: C('#6b4a78'), hi: 1.3, night: 0.8 },
  { e: 0.1, g: [[1.09, 1, 0.9], [0, 0.001, 0.007], [0.98, 1, 1.03], 1.06, 1.06], zen: C('#3160a8'), hor: C('#ffbe8c'), haze: C('#e9a695'), sun: C('#ffa860'), key: C('#ffb477'), ki: 3.3, sky: C('#8fa6dc'), gnd: C('#c98f86'), hi: 1.35, night: 0.12 },
  { e: 0.34, g: [[1.03, 1, 0.97], [-0.001, 0.001, 0.005], [1, 1, 1], 1.14, 1.08], zen: C('#3b80c4'), hor: C('#bfe0ea'), haze: C('#d3e4e6'), sun: C('#ffe2b0'), key: C('#ffe7c4'), ki: 3.9, sky: C('#9cc6ee'), gnd: C('#a8b4b0'), hi: 1.45, night: 0 },
  { e: 0.9, g: [[1.01, 1, 0.99], [-0.001, 0.001, 0.004], [1, 1, 1], 1.14, 1.08], zen: C('#3277c2'), hor: C('#b4dcf0'), haze: C('#d6e8ee'), sun: C('#fff2d8'), key: C('#fff4e0'), ki: 4.1, sky: C('#a4d0f4'), gnd: C('#acbcb8'), hi: 1.5, night: 0 },
];

export class Atmosphere {
  constructor(scene) {
    atmo.uNoise.value = makeNoiseTexture();
    this.t = 0.315;
    this.scene = scene;
    scene.fog = new THREE.FogExp2(0xffffff, 0.0002); // switches USE_FOG on; the colour comes from atmoColor

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
    scene.add(this.sun, this.sun.target, this.hemi);
    const sh = this.sun.shadow;
    sh.mapSize.set(1536, 1536);
    Object.assign(sh.camera, { left: -520, right: 520, top: 520, bottom: -520, near: 10, far: 3200 });
    sh.bias = -0.0006; sh.normalBias = 2.2;
    this.lightDir = new THREE.Vector3(0, 1, 0);

    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({
      uniforms: { ...atmo, uPlanet: { value: PLANET_DIR } },
      side: THREE.BackSide, depthWrite: false, depthTest: true,
      vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */`
varying vec3 vD;
uniform vec3 uPlanet;
${ATMO_GLSL}
float h31(vec3 p){ p = fract(p*vec3(443.897,441.423,437.195)); p += dot(p, p.yzx+19.19); return fract((p.x+p.y)*p.z); }
void main(){
  vec3 d = normalize(vD);
  vec3 c = atmoColor(d);
  float up = smoothstep(0.0, 0.25, d.y);

  // stars
  if (uNight > 0.05) {
    vec3 q = d*170.0; vec3 id = floor(q); float h = h31(id);
    if (h > 0.985) {
      vec3 f = fract(q)-0.5;
      float tw = 0.65 + 0.35*sin(uTime*2.0 + h*900.0);
      c += uNight*up*tw*smoothstep(0.32, 0.0, length(f))*mix(vec3(1.0,0.8,0.65), vec3(0.7,0.85,1.0), fract(h*777.0))*1.6;
    }
    float milky = exp(-pow(dot(d, normalize(vec3(0.5,0.35,-0.6)))*3.2, 2.0));
    c += uNight*up*milky*vec3(0.10,0.11,0.2)*texture2D(uNoise, d.xz*0.9 + d.y*0.5).g;
  }

  // ringed planet
  {
    const float R = 0.19;
    float b = dot(d, uPlanet);
    vec3 N = normalize(vec3(0.34, 0.86, 0.38));
    float disc = b*b - (1.0 - R*R);
    float tS = 1e9;
    vec4 pl = vec4(0.0);
    if (b > 0.0 && disc > 0.0) {
      tS = b - sqrt(disc);
      vec3 n = (d*tS - uPlanet)/R;
      float lat = dot(n, N);
      float w = texture2D(uNoise, vec2(atan(n.x,n.z)*0.12, lat*0.7)).r;
      float band = texture2D(uNoise, vec2(0.37, lat*0.75 + w*0.05)).r;
      vec3 pc = mix(vec3(0.86,0.52,0.38), vec3(1.0,0.86,0.68), smoothstep(0.35,0.65,band));
      pc = mix(pc, vec3(0.55,0.36,0.46), smoothstep(0.5, 1.0, abs(lat)));
      float lit = smoothstep(-0.15, 0.55, dot(n, normalize(uSunDir + vec3(0.25,0.35,0.5))));
      float limb = pow(1.0 - max(dot(n,-d),0.0), 3.0);
      pl = vec4(pc*lit*1.05 + limb*uHorizon*0.25, smoothstep(0.0, 0.0016, disc));
    }
    float tR = dot(uPlanet, N)/dot(d, N);
    vec4 rg = vec4(0.0);
    if (tR > 0.0) {
      vec3 p = d*tR - uPlanet; float rr = length(p)/R;
      float a = smoothstep(1.32,1.38,rr)*smoothstep(2.25,2.15,rr);
      a *= 0.25 + 0.75*smoothstep(0.3,0.62, texture2D(uNoise, vec2(rr*0.55, 0.11)).r);
      a *= 1.0 - 0.85*smoothstep(0.03,0.0,abs(rr-1.83));
      rg = vec4(vec3(1.0,0.84,0.68)*0.95, a*0.85);
    }
    vec4 o = tR < tS ? vec4(mix(pl.rgb, rg.rgb, rg.a), max(pl.a, rg.a)) : vec4(mix(rg.rgb, pl.rgb, pl.a), max(pl.a, rg.a));
    float vis = mix(0.42, 0.95, uNight)*smoothstep(-0.02, 0.16, d.y);
    c = mix(c, o.rgb*mix(1.0, 0.8, uNight) + c*0.25, o.a*vis);
  }

  // high, thin cloud
  if (d.y > 0.02) {
    vec2 uv = d.xz/(d.y+0.12);
    float n = texture2D(uNoise, uv*vec2(0.10,0.045) + uTime*0.0004).r*0.65 + texture2D(uNoise, uv*vec2(0.33,0.13) - uTime*0.0006).b*0.35;
    float a = smoothstep(0.52, 0.86, n)*smoothstep(0.03,0.3,d.y)*0.55;
    c = mix(c, uHorizon*1.05 + uSunCol*0.22*(0.4+pow(max(dot(d,uSunDir),0.0),4.0)), a*(1.0-0.7*uNight));
  }

  // sun
  float s = dot(d, uSunDir);
  c += uSunCol*(smoothstep(0.99935, 0.9996, s)*26.0 + pow(max(s,0.0), 900.0)*1.6);
  gl_FragColor = vec4(c, 1.0);
}`,
    }));
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
    scene.add(this.dome);
    this.a = { ...KEYS[3] };
    this.cur = { key: new THREE.Color(), sky: new THREE.Color(), gnd: new THREE.Color() };
  }

  get elevation() { return Math.sin((this.t - 0.25) * TAU); }
  get clock() { const m = Math.floor(this.t * 1440); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }

  update(dt, focus, camY) {
    this.t = (this.t + dt / DAY_LENGTH) % 1;
    const a = (this.t - 0.25) * TAU, el = Math.sin(a);
    atmo.uSunDir.value.set(Math.cos(a) * 0.88, el, 0.42 + 0.1 * Math.cos(a)).normalize();
    atmo.uTime.value += dt;

    let i = 0;
    while (i < KEYS.length - 2 && el > KEYS[i + 1].e) i++;
    const A = KEYS[i], B = KEYS[i + 1], k = smooth(A.e, B.e, el);
    atmo.uZenith.value.lerpColors(A.zen, B.zen, k);
    atmo.uHorizon.value.lerpColors(A.hor, B.hor, k);
    atmo.uHaze.value.lerpColors(A.haze, B.haze, k);
    atmo.uSunCol.value.lerpColors(A.sun, B.sun, k);
    atmo.uNight.value = lerp(A.night, B.night, k);
    this.cur.key.lerpColors(A.key, B.key, k);
    this.cur.sky.lerpColors(A.sky, B.sky, k);
    this.cur.gnd.lerpColors(A.gnd, B.gnd, k);

    const ga = A.g, gb = B.g; ['uSlope', 'uOffset', 'uPower'].forEach((n, j) => grade[n].value.set(...[0, 1, 2].map((c) => lerp(ga[j][c], gb[j][c], k))));
    grade.uSat.value = lerp(ga[3], gb[3], k); grade.uCon.value = lerp(ga[4], gb[4], k);

    // At night the planet takes over as the key light; the swap happens while the key is dim.
    const night = el < -0.1;
    this.lightDir.copy(night ? PLANET_DIR : atmo.uSunDir.value);
    if (night) this.lightDir.y += 0.45; else this.lightDir.y = Math.max(this.lightDir.y, 0.1);
    this.lightDir.normalize();
    const dip = night ? smooth(-0.1, -0.2, el) : smooth(-0.1, 0.06, el);
    this.sun.color.copy(this.cur.key);
    this.sun.intensity = lerp(A.ki, B.ki, k) * dip;
    this.hemi.color.copy(this.cur.sky);
    this.hemi.groundColor.copy(this.cur.gnd);
    this.hemi.intensity = lerp(A.hi, B.hi, k);

    // Inside or under the cloud sea everything closes in.
    const under = this.under = smooth(SEA_Y + 70, SEA_Y - 90, camY);
    atmo.uFogDen.value = lerp(0.00026, 0.0042, under * under);
    if (under > 0) {
      atmo.uZenith.value.lerp(atmo.uHaze.value, under * 0.9).multiplyScalar(1 - under * 0.45);
      atmo.uHorizon.value.lerp(atmo.uHaze.value, under).multiplyScalar(1 - under * 0.45);
      atmo.uHaze.value.multiplyScalar(1 - under * 0.6);
    }

    // Keep the shadow map centred near the ship, snapped to texels so edges do not crawl.
    const s = 1040 / this.sun.shadow.mapSize.x;
    const f = this.sun.target.position;
    f.set(Math.round(focus.x / s) * s, Math.round(focus.y / s) * s, Math.round(focus.z / s) * s);
    this.sun.position.copy(f).addScaledVector(this.lightDir, 1600);
  }
}
