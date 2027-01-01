// Volumetric light. A wide sun depth map covers the islands around the ship; a ray march at
// quarter resolution walks from the eye through the haze and asks the map which parts of it
// the sun can reach. Searchlights and the lighthouse are solved exactly instead of marched.
import * as THREE from 'three';
import { atmo, ATMO_GLSL, shade } from './atmosphere.js';

const SPAN = 2400, RES = 1024, STEPS = 14;
export const BEAMS = 8;
export const SUN_LAYER = 2;

export class SunMap {
  constructor() {
    const d = new THREE.DepthTexture(RES, RES, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
    this.rt = new THREE.WebGLRenderTarget(RES, RES, { depthTexture: d, generateMipmaps: false });
    this.cam = new THREE.OrthographicCamera(-SPAN, SPAN, SPAN, -SPAN, 50, 9000); this.cam.layers.set(SUN_LAYER);
    this.mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'void main(){ gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.0); }' });
    this.n = 0; shade.uSunMap.value = d;
  }
  // The islands do not move and the sun barely does, so every third frame is enough.
  update(r, scene, focus, dir) {
    if (this.n++ % 3) return;
    const c = this.cam, s = (SPAN * 2) / RES * 8; c.up.set(0, 0, -1);
    c.position.set(Math.round(focus.x / s) * s, Math.round(focus.y / s) * s, Math.round(focus.z / s) * s).addScaledVector(dir, 4500);
    c.lookAt(c.position.x - dir.x, c.position.y - dir.y, c.position.z - dir.z); c.updateMatrixWorld();
    shade.uSunMat.value.makeTranslation(0.5, 0.5, 0.5).scale(new THREE.Vector3(0.5, 0.5, 0.5)).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse); shade.uSunOn.value = 1;
    const auto = scene.matrixWorldAutoUpdate, om = scene.overrideMaterial; scene.matrixWorldAutoUpdate = false; scene.overrideMaterial = this.mat;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); scene.overrideMaterial = om; scene.matrixWorldAutoUpdate = auto;
  }
}

// 1 in sunlight, 0 in the shadow of an island. Fades out at the edge of the map.
export const SHADE_GLSL = /* glsl */`
uniform highp sampler2DShadow uSunMap; uniform mat4 uSunMat; uniform float uSunOn;
float sunShade(vec3 p){
  if (uSunOn < 0.5) return 1.0;
  vec3 q = (uSunMat*vec4(p, 1.0)).xyz; vec2 e = abs(q.xy - 0.5); float m = max(e.x, e.y);
  return m > 0.5 ? 1.0 : mix(texture(uSunMap, vec3(q.xy, q.z - 0.0012)), 1.0, smoothstep(0.42, 0.5, m));
}`;

// Shared by every pass that turns a depth sample back into a place in the world.
export const RAY_GLSL = /* glsl */`
uniform sampler2D tDepth; uniform vec3 uEye, uF, uX, uY; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y - d*(uNF.y - uNF.x)); }
vec3 ray(vec2 uv){ return uF + uX*(uv.x*2.0-1.0) + uY*(uv.y*2.0-1.0); }`;
export const rayUniforms = () => ({ tDepth: { value: null }, uEye: { value: new THREE.Vector3() }, uF: { value: new THREE.Vector3() }, uX: { value: new THREE.Vector3() }, uY: { value: new THREE.Vector3() }, uNF: { value: new THREE.Vector2(1, 1000) } });
export function setRay(u, cam) {
  const e = cam.matrixWorld.elements, t = Math.tan((cam.fov * Math.PI) / 360); u.uEye.value.setFromMatrixPosition(cam.matrixWorld);
  u.uF.value.set(-e[8], -e[9], -e[10]); u.uX.value.set(e[0], e[1], e[2]).multiplyScalar(t * cam.aspect); u.uY.value.set(e[4], e[5], e[6]).multiplyScalar(t); u.uNF.value.set(cam.near, cam.far);
}

export const volUniforms = {
  ...atmo, ...shade, ...rayUniforms(), uKey: { value: new THREE.Color() }, uKeyDir: { value: new THREE.Vector3(0, 1, 0) }, uThin: { value: 1 }, uFrame: { value: 0 },
  uBp: { value: Array.from({ length: BEAMS }, () => new THREE.Vector4()) }, uBd: { value: Array.from({ length: BEAMS }, () => new THREE.Vector4(0, 1, 0, 0.03)) }, uBc: { value: Array.from({ length: BEAMS }, () => new THREE.Vector3()) }, uBn: { value: 0 },
};
// Lamps register here each frame: position, direction, reach, half-angle (tangent) and colour.
export const beams = {
  n: 0, clear() { this.n = 0; },
  add(p, d, reach, tan, r, g, b) { const i = this.n; if (i >= BEAMS) return; this.n++; volUniforms.uBp.value[i].set(p.x, p.y, p.z, reach); volUniforms.uBd.value[i].set(d.x, d.y, d.z, tan); volUniforms.uBc.value[i].set(r, g, b); },
};

export const VOL_FS = /* glsl */`
varying vec2 vUv;
${ATMO_GLSL}${SHADE_GLSL}${RAY_GLSL}
uniform vec3 uKey, uKeyDir; uniform float uThin, uFrame, uBn; uniform vec4 uBp[${BEAMS}], uBd[${BEAMS}]; uniform vec3 uBc[${BEAMS}];
void main(){
  vec3 dir = ray(vUv); float len = length(dir), z = linZ(texture2D(tDepth, vUv).r), zMax = min(z, 3400.0);
  float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), T = 1.0, lit = 0.0, t0 = 0.0; vec3 rd = dir/len;
  for (int i = 0; i < ${STEPS}; i++) {
    float t = zMax*pow((float(i) + j)/${STEPS}.0, 1.5), ds = (t - t0)*len; t0 = t; vec3 p = uEye + dir*t;
    float n = textureLod(uNoise, p.xz*0.00042 + p.y*0.0003 + uTime*0.0008, 1.0).g;
    float s = 0.00012*uThin*exp(-max(p.y + 300.0, 0.0)*0.0011)*(0.35 + 1.3*n), a = exp(-s*ds);
    lit += T*(1.0 - a)*sunShade(p); T *= a;
  }
  float c = dot(rd, uKeyDir), g = 0.72, hg = (1.0 - g*g)/pow(1.0 + g*g - 2.0*g*c, 1.5);
  vec3 col = uKey*lit*(0.12 + 0.26*hg) + mix(uHaze, uHorizon, 0.5)*0.7*(1.0 - T);
  for (int i = 0; i < ${BEAMS}; i++) {
    if (float(i) >= uBn) break;
    vec3 w = uEye - uBp[i].xyz, b = uBd[i].xyz; float a = dot(rd, b), d = dot(rd, w), e = dot(b, w), k = max(1.0 - a*a, 1e-3);
    float s = clamp((e - a*d)/k, 0.0, uBp[i].w), t = clamp(dot(b*s - w, rd), 0.0, z*len); s = clamp(dot(w + rd*t, b), 0.0, uBp[i].w);
    float r = length(w + rd*t - b*s), R = 1.5 + s*uBd[i].w, q = 1.0 - s/uBp[i].w;
    col += uBc[i]*exp(-r*r/(R*R))*q*q*6.0/(6.0 + R)/max(sqrt(k), 0.16);
  }
  gl_FragColor = vec4(col, T);
}`;
