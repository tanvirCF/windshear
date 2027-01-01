// Procedural ships, structures and wildlife. Ships face -Z.
import * as THREE from 'three';
import { Build, GEO, TAU, lerp, rng } from './util.js';
import { atmo, sssGLSL, worldMat } from './atmosphere.js';
import { house } from './islands.js';
import { loft, wing, horn, lathe, panels, greeble } from './procgen.js';

// Surface finish from the paint itself: dark and mid greys are bare metal, colours and creams are
// enamel, glass is smooth. Scratches and soot come from noise over the part.
// metal scales how much counts as bare metal, dull adds roughness.
export const finish = (metal = 1, dull = 0) => `float glass = step(vGlow, -0.5), mxC = max(vColor.r, max(vColor.g, vColor.b)), mnC = min(vColor.r, min(vColor.g, vColor.b));
float bare = (1.0 - smoothstep(0.5, 0.72, (mxC - mnC)/max(mxC, 1e-3)))*(1.0 - smoothstep(0.34, 0.6, mxC))*(1.0 - glass)*${metal.toFixed(2)};
float grime = texture2D(uNoise, vOP.xz*0.11 + vOP.y*0.07).b, fine = texture2D(uNoise, vOP.zy*0.43 + vOP.x*0.31).a;
float roughnessFactor = mix(mix(0.46, 0.44, bare) + 0.24*(grime - 0.4) + 0.16*(fine - 0.5) + ${dull.toFixed(2)}, 0.05, glass);
diffuseColor.rgb = mix(diffuseColor.rgb*(1.0 - 0.16*grime), diffuseColor.rgb*1.7 + 0.03, bare); bare *= 0.85;`;

// Physically based hull: painted panels are dielectric, bare greys are worn metal, and noise
// breaks up the polish. Glow, glass and a hit flash come from per-vertex data.
export function hullMaterial({ anim = '', coat = 0, sss = '', metal = 1, dull = 0 } = {}) {
  const flash = { value: 0 }, tint = { value: new THREE.Color(1, 1, 1) };
  const mat = coat ? new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, clearcoat: coat, clearcoatRoughness: 0.12 }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0 });
  worldMat(mat, 'hull' + anim + sss + (coat ? 'C' : '') + metal + dull, (s) => {
    s.uniforms.uFlash = flash; s.uniforms.uTint = tint;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vGlow; varying vec3 vOP; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvGlow = aGlow; vOP = position;${anim}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow; varying vec3 vOP; uniform float uFlash; uniform vec3 uTint;\n#include <fog_pars_fragment>')
      .replace(/#include <fog_pars_fragment>(?![\s\S]*#include <fog_pars_fragment>)/, '')
      .replace('#include <roughnessmap_fragment>', finish(metal, dull))
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = bare;')
      .replace('#include <lights_fragment_end>', sss ? sssGLSL(sss, 'vec3(0.6, 1.0, 1.25)') : '#include <lights_fragment_end>')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ vec3 vd = normalize(vFogVec), nw = normalize((vec4(normal, 0.0)*viewMatrix).xyz);
  vec3 f0 = mix(vec3(glass > 0.5 ? 0.07 : 0.04), diffuseColor.rgb, metalnessFactor);
  vec3 es = envSpec(vd, nw, f0, roughnessFactor); totalEmissiveRadiance += mix(es, vec3(dot(es, vec3(0.3, 0.5, 0.2))), 0.55*metalnessFactor)*(glass > 0.5 ? 1.5 : 1.0);
  ${coat ? `float cv = max(dot(-vd, nw), 0.0); totalEmissiveRadiance += atmoEnv(reflect(vd, nw), 0.08)*(0.04 + 0.96*pow(1.0 - cv, 5.0))*${coat.toFixed(2)};` : ''} }
totalEmissiveRadiance += vColor.rgb*uTint*max(vGlow,0.0)*((vGlow > 0.0 && vGlow < 1.0) ? uNight*6.0 : 1.0) + vec3(1.0,0.62,0.42)*uFlash*uFlash*0.5;`);
  });
  mat.userData = { flash, tint };
  return mat;
}
export const sharedHull = hullMaterial();

const DARK = 0x2c2f3c, MID = 0x474b5c, TRIM = 0x8c2f3a, RED = 0xff3a2a, BONE = 0xefe6d2, TEAL = 0x2fe0cf, AMBER = 0xffab3a;
const taper = (k, ky = k) => (v) => { const t = 0.5 - v.z; v.x *= 1 - t * (1 - k); v.y *= 1 - t * (1 - ky); }; // narrows toward -Z

const cache = {};
const once = (key, fn) => (cache[key] ??= fn());

// Insect drone: segmented abdomen, one eye, three scythe wings.
export const geoWasp = () => once('wasp', () => {
  const b = new Build(), body = loft([[-3.6, 0.5, 0.45], [-2.6, 1.35, 1.2], [-1.2, 1.5, 1.35], [-0.5, 1.05, 0.95], [0.5, 1.75, 1.55], [2.2, 1.5, 1.35], [3.8, 0.85, 0.8], [4.8, 0.5, 0.5]], { seg: 16, steps: 4 });
  b.add(body, { smooth: true, paint: (x, y, z) => (z > 0.2 && Math.floor(z * 1.7) % 2 === 0 ? TRIM : z < -3 ? 0x171922 : DARK) });
  b.add(GEO.ico1, { p: [0, 0.1, -3.2], s: [0.95, 0.8, 0.95], c: RED, g: 3.2, smooth: true });
  b.add(lathe([[0.86, -3.5], [1.16, -3.2], [1.2, -2.5]], 16), { c: MID, smooth: true });
  const blade = wing([[1.1, 0, 0.6, 2.4, 0.16], [2.7, 0, 1.5, 2, 0.13], [4.3, 0, 1.2, 1.7, 0.11], [5.5, 0, -0.4, 1.2, 0.1], [6, 0, -2.6, 0.4, 0.1]], { m: 5, steps: 3 });
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + Math.PI / 2; b.add(blade, { r: [0, 0, a], smooth: true, paint: (x) => (x > 4.6 ? TRIM : MID) }); b.add(GEO.ico0, { p: [Math.cos(a) * 3.1, Math.sin(a) * 3.1, 2], s: [0.3, 0.3, 0.8], c: RED, g: 2.4 }); }
  for (const s of [-1, 1]) b.add(horn([[s * 0.7, -0.7, -3], [s * 1.3, -1.3, -4.3], [s * 0.6, -1.2, -5.5]], 0.24, 0.04, { seg: 6 }), { c: 0x8c8f9c, smooth: true });
  b.add(lathe([[0.5, 4.4], [0.8, 4.7], [0.9, 5.5], [0.7, 5.4], [0.5, 4.8]], 14), { c: 0x171922, smooth: true });
  b.add(GEO.cyl12, { p: [0, 0, 5], r: [Math.PI / 2, 0, 0], s: [0.66, 0.1, 0.66], c: RED, g: 4 });
  return b.done();
});

// Interceptor: needle fuselage, forward-swept wings that hook at the tips.
export const geoTalon = () => once('talon', () => {
  const b = new Build(), body = loft([[-10.5, 0.06, 0.06, -0.2], [-8.5, 0.36, 0.3, -0.15], [-5, 0.86, 0.72, 0], [-1, 1.3, 1, 0.1, 2.8], [3, 1.75, 1.05, 0.1, 3.4], [6.6, 1.5, 0.9, 0.1, 3]], { seg: 20, steps: 4 });
  b.add(body, { smooth: true, paint: panels([DARK, DARK, 0x343846], { size: 1.3, seed: 3, vary: 0.22, rule: (x, y, z) => (z < -8.9 ? TRIM : y > 0.55 && Math.abs(x) < 0.3 ? TRIM : undefined) }) });
  greeble(b, body, rng(8), { n: 16, u: [0.45, 0.95], v: [0.05, 0.45], size: 0.36, cols: [MID, 0x171922] });
  b.add(loft([[-5.4, 0.05, 0.05, 0.5], [-3.9, 0.44, 0.52, 0.68], [-2, 0.5, 0.62, 0.8], [0.4, 0.14, 0.16, 1]], { seg: 14 }), { smooth: true, c: RED, g: 1.9 });
  b.pair(wing([[1.5, 0, 3.2, 5.4, 0.1], [4.4, -0.1, 2, 3.7, 0.09], [7.4, -0.05, 0.1, 2.3, 0.08], [9.3, 0.5, -2, 1.5, 0.08], [9.7, 1.7, -3.7, 0.7, 0.08]], { m: 7, steps: 4 }), { smooth: true, paint: (x, y) => (x > 8.4 || y > 0.45 ? TRIM : x > 5.6 && x < 6.1 ? RED : x > 3 && x < 3.3 ? 0x171922 : MID) });
  b.pair(wing([[1.5, 0.7, 5, 3, 0.09], [2.5, 2.2, 6.5, 2, 0.08], [3, 3.7, 8.2, 0.8, 0.08]]), { smooth: true, c: TRIM });
  b.pair(loft([[0.4, 0.72, 0.62, 0, 3.4], [2, 0.95, 0.85, 0, 3], [6.4, 0.95, 0.9, 0, 2.3], [8, 0.78, 0.78]], { seg: 16, capA: false }), { p: [2.35, -0.25, 0], smooth: true, c: DARK });
  b.pair(lathe([[0.02, 1.3], [0.7, 0.42]], 14), { p: [2.35, -0.25, 0], c: 0x0c0e13 });
  b.pair(lathe([[0.76, 7.8], [0.98, 8.3], [0.9, 9.3], [0.76, 9.2], [0.6, 8.2]], 16), { p: [2.35, -0.25, 0], c: 0x171922, smooth: true });
  b.pair(GEO.cyl12, { p: [2.35, -0.25, 8.4], r: [Math.PI / 2, 0, 0], s: [0.66, 0.1, 0.66], c: RED, g: 4.4 });
  b.pair(lathe([[0.16, -4.3], [0.24, -4.2], [0.24, -3.4], [0.14, -3.3], [0.14, 0]], 8), { p: [3.5, -0.65, 1], c: 0x8c8f9c, smooth: true });
  return b.done();
});

// Gunship: slab-sided armoured hull crusted with machinery, two drum engines, chin turret.
export const geoMauler = () => once('mauler', () => {
  const b = new Build(), r = rng(31), hull = loft([[-17, 1.6, 1.3, -1, 3.5], [-14, 3.6, 2.8, -0.6, 4], [-7, 5.2, 3.8, 0, 5], [4, 6, 4.4, 0.2, 5.5], [12, 5.2, 4, 0.4, 4.5], [16, 3.6, 3, 0.6, 3.5]], { seg: 28, steps: 4 });
  b.add(hull, { smooth: true, paint: panels([DARK, 0x343846, 0x262934], { size: 2.3, seed: 6, vary: 0.26, rule: (x, y, z) => (z < -12.6 ? TRIM : z > -5.4 && z < -4.4 ? TRIM : undefined) }) });
  greeble(b, hull, r, { n: 70, u: [0.18, 0.95], size: 0.95, lights: 14, cols: [MID, 0x23262f, 0x5b6072] });
  b.add(loft([[-7.5, 1, 0.3, 4], [-5, 2.3, 1.5, 4.8, 4], [2, 2.6, 2, 5, 4], [9, 1.7, 1.2, 4.8, 3.5]], { seg: 18 }), { smooth: true, paint: panels([MID, 0x3c4050], { size: 1.8, seed: 2, vary: 0.2, rule: (x, y, z) => (z < -5 && y > 4.8 ? [RED, 3] : undefined) }) });
  const drum = lathe([[2.5, -9.6], [3.1, -9.9], [3.7, -9], [3.5, -7.4], [3.9, -6.8], [3.9, 2], [3.5, 2.8], [3.7, 8.5], [2.9, 11], [2.7, 11], [2.3, 9.6]], 22);
  b.pair(drum, { p: [10.6, -0.6, 2.4], smooth: true, paint: panels([MID, 0x3c4050], { size: 2.6, seed: 5, vary: 0.22, rule: (x, y, z) => (z < -8.6 ? TRIM : z > 2 && z < 3.2 ? 0x171922 : undefined) }) });
  b.pair(lathe([[0.02, -6.5], [2.55, -7]], 18), { p: [10.6, -0.6, 2.4], c: 0x0c0e13 });
  for (let i = 0; i < 8; i++) b.pair(GEO.box, { p: [10.6, -0.6, -5.2], r: [0, 0, (i / 8) * Math.PI], s: [4.9, 0.22, 0.7], c: 0x6a7082 });
  b.pair(GEO.cyl20, { p: [10.6, -0.6, 12.2], r: [Math.PI / 2, 0, 0], s: [2.35, 0.2, 2.35], c: RED, g: 3.6 });
  b.pair(wing([[5, 0.4, 3, 10, 0.2], [8.2, 0, 3, 8, 0.2]]), { smooth: true, c: TRIM });
  for (const z of [-3, 1, 5]) b.pair(horn([[5.4, 2.6, z], [7.6, 3.5, z + 0.5], [9.4, 2.6, z + 0.6]], 0.42, 0.34, { seg: 7 }), { c: 0x6a7082, smooth: true });
  b.add(lathe([[0.02, -3.2], [1.6, -2.9], [2.9, -1.6], [3.1, 0], [2.9, 1.4]], 18), { p: [0, -4.6, -4], r: [-Math.PI / 2, 0, 0], c: MID, smooth: true });
  b.pair(lathe([[0.34, -9.5], [0.5, -9.5], [0.5, -8.4], [0.32, -8.3], [0.32, -2]], 10), { p: [1, -6.2, -2.4], c: 0x14161d, smooth: true });
  b.pair(loft([[-2.6, 1, 0.9, 0, 5], [2.6, 1, 0.9, 0, 5]], { seg: 16, steps: 1 }), { p: [3.4, 5, 4], r: [-0.5, 0, 0], c: 0x343846, smooth: true });
  return b.done();
});

export const geoTurretBase = () => once('tbase', () => {
  const b = new Build();
  b.add(GEO.cyl6, { p: [0, -2, 0], s: [8, 12, 8], c: DARK });
  b.add(GEO.cyl6, { p: [0, 4.6, 0], s: [6, 1.6, 6], c: TRIM });
  b.add(GEO.cyl12, { p: [0, 6.4, 0], s: [3, 3, 3], c: MID });
  return b.done();
});
export const geoTurretHead = () => once('thead', () => {
  const b = new Build(), h = loft([[-4, 1.5, 1, 0.3, 4], [-1.6, 3, 2, 0.1, 4.5], [2.4, 3.6, 2.5, 0.2, 4.5], [4.8, 2.4, 1.6, 0.3, 4]], { seg: 20, steps: 3 });
  b.add(h, { smooth: true, paint: panels([MID, 0x3c4050], { size: 1.6, seed: 7, vary: 0.2 }) });
  greeble(b, h, rng(3), { n: 14, v: [0.05, 0.45], u: [0.4, 0.95], size: 0.6, cols: [DARK, 0x6a7082] });
  b.add(GEO.box, { p: [0, 1.1, -3.3], s: [2.3, 0.7, 0.9], c: RED, g: 3.4 });
  b.pair(lathe([[0.5, -11.8], [0.85, -11.8], [0.85, -10.2], [0.55, -10], [0.55, -6.4], [0.8, -6.2], [0.8, -3]], 12), { p: [2.3, -0.3, 0], c: 0x14161d, smooth: true });
  b.pair(loft([[-2, 0.5, 2.3, 0, 4], [3, 0.7, 2.9, 0, 4]], { seg: 14, steps: 2 }), { p: [4.2, 0.4, 0.6], smooth: true, c: TRIM });
  return b.done();
});

// Enemy relay tower. Its lights are tinted teal once liberated.
// A twisted tower ringed with light. Its claws hold the core.
export const geoSpire = () => once('spire', () => {
  const b = new Build(), up = { r: [-Math.PI / 2, 0, 0] }; // lofts grow along +Z, so stand them up
  const tower = loft(Array.from({ length: 9 }, (_, i) => { const t = i / 8, w = lerp(15, 4.6, Math.pow(t, 0.72)); return [8 + t * 118, w, w, 0, 1.55, 0, t * 2.7]; }), { seg: 24, steps: 7 });
  b.add(tower, { ...up, smooth: true, paint: panels([DARK, MID, 0x363a49], { size: 5, seed: 12, vary: 0.24 }) });
  greeble(b, { userData: { at: (u, v) => { const p = tower.userData.at(u, v); return [p[0], p[2], -p[1]]; } } }, rng(14), { n: 46, u: [0.03, 0.7], size: 1.6, cols: [MID, DARK, 0x5b6072] });
  b.add(lathe([[36, -4], [35, 4], [28, 7], [27, 10], [20, 12], [14, 18]], 6), { ...up, paint: panels([DARK, 0x363a49], { size: 4, seed: 3, vary: 0.2 }) });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, c = Math.cos(a), s = Math.sin(a); b.add(horn([[c * 31, 4, s * 31], [c * 27, 24, s * 27], [c * 17, 38, s * 17], [c * 9, 46, s * 9]], 4.2, 1.2, { seg: 7 }), { c: i % 2 ? DARK : MID, smooth: true }); }
  for (let i = 0; i < 6; i++) { const t = (16 + i * 16) / 118, w = lerp(15, 4.6, Math.pow(t, 0.72)); b.add(lathe([[w * 0.8, -0.9], [w * 1.13, -0.7], [w * 1.13, 0.7], [w * 0.8, 0.9]], 24), { p: [0, 24 + i * 16, 0], ...up, c: 0xffffff, g: 2.3 }); }
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU, c = Math.cos(a), s = Math.sin(a); b.add(horn([[c * 4, 118, s * 4], [c * 18, 128, s * 18], [c * 21, 146, s * 21], [c * 9, 168, s * 9]], 2.6, 0.3, { seg: 7, rows: 18 }), { c: DARK, smooth: true }); }
  return b.done();
});
export const geoCore = () => once('core', () => new Build().add(GEO.ico1, { s: 11, c: 0xffffff, g: 2.2 }).done());
export const geoPylon = () => once('pylon', () => {
  const b = new Build();
  b.add(GEO.octa, { s: [5, 15, 5], c: RED, g: 2 });
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; b.add(GEO.box, { p: [Math.cos(a) * 8, 0, Math.sin(a) * 8], r: [0, -a, 0], s: [2.5, 26, 6], c: DARK, f: (v) => { v.x += Math.abs(v.y) * -1.6; } }); }
  b.add(GEO.cyl6, { p: [0, 15, 0], s: [4, 3, 4], c: MID }); b.add(GEO.cyl6, { p: [0, -15, 0], s: [4, 3, 4], c: MID });
  return b.done();
});

// Friendly landing ring and platform.
export const geoDock = () => once('dock', () => {
  const b = new Build();
  b.add(GEO.torusHex, { s: [44, 44, 60], c: BONE });
  b.add(GEO.torusHex, { s: [40.5, 40.5, 24], c: TEAL, g: 2.4 });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; b.add(GEO.box, { p: [Math.cos(a) * 46, Math.sin(a) * 46, 0], r: [0, 0, a], s: [9, 13, 13], c: i % 2 ? 0xd9784a : BONE }); }
  b.add(GEO.box, { p: [0, -49, 0], s: [52, 4, 60], c: 0xc9bea6 });
  b.add(GEO.cone6, { p: [0, -62, 0], r: [Math.PI, 0, 0], s: [24, 22, 24], c: 0x8c8078 });
  b.pair(GEO.box, { p: [17, -43, 14], s: [9, 9, 20], c: 0xd9784a }); b.pair(GEO.box, { p: [17, -43, 3.8], s: [5, 3, 0.5], c: 0xffc879, g: 0.5 });
  return b.done();
});

export const geoGate = () => once('gate', () => {
  const b = new Build();
  b.add(new THREE.TorusGeometry(30, 1.6, 6, 28), { c: 0xffffff, g: 2.2 });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.785; b.add(GEO.box, { p: [Math.cos(a) * 33, Math.sin(a) * 33, 0], r: [0, 0, a], s: [7, 5, 5], c: BONE }); }
  return b.done();
});

export const geoCache = () => once('cache', () => {
  const b = new Build();
  b.add(GEO.box, { s: [7, 5, 10], c: 0xd9a441 });
  b.add(GEO.box, { s: [7.6, 1, 10.6], c: 0x54483f });
  b.pair(GEO.box, { p: [0, 0, 3], s: [7.8, 5.6, 1], c: 0x54483f });
  b.add(GEO.box, { p: [0, 0, -5.2], s: [2.6, 1.8, 0.5], c: AMBER, g: 3 });
  b.add(GEO.box, { p: [0, 0, 5.2], s: [2.6, 1.8, 0.5], c: AMBER, g: 3 });
  return b.done();
});

// Civilian airship.
export const geoAirship = () => once('airship', () => {
  const b = new Build();
  b.add(GEO.ico2, { s: [13, 13, 36], c: BONE, smooth: true });
  for (let i = 0; i < 5; i++) { const z = -22 + i * 11, k = Math.sqrt(1 - (z / 36) ** 2) * 13.25; b.add(GEO.cyl20, { p: [0, 0, z], r: [Math.PI / 2, 0, 0], s: [k, 1.3, k], c: i === 2 ? 0xd9603f : 0x3f8f92 }); }
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU; b.add(GEO.box, { p: [Math.cos(a) * 11, Math.sin(a) * 11, 30], r: [0, 0, a], s: [13, 0.8, 12], c: 0xd9603f, f: (v) => { v.z += v.x * 0.5; } }); }
  b.add(GEO.box, { p: [0, -16, -2], s: [6, 5, 22], c: 0x7a5138, f: taper(0.6, 0.8) });
  b.pair(GEO.box, { p: [3, -15.6, -1], s: [0.5, 1.6, 15], c: 0xffc879, g: 1 });
  b.pair(GEO.cyl12, { p: [9, -13, 12], r: [Math.PI / 2, 0, 0], s: [2, 6, 2], c: 0x54483f });
  return b.done();
});

export const geoWhale = () => once('whale', () => {
  const b = new Build(), g = new THREE.SphereGeometry(1, 26, 18);
  b.add(g, { s: 1, c: 0x35587c, smooth: true, f: (v) => { const t = (v.z + 1) / 2; const w = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.8); const l = Math.hypot(v.x, v.y) || 1; v.x = (v.x / l) * w * 13 * Math.min(1, l * 4); v.y = (v.y / l) * w * (v.y < 0 ? 12.5 : 10) * Math.min(1, l * 4) + t * t * 3; v.z *= 48; } });
  // pale throat
  for (let i = 0; i < b.p.length / 3; i++) if (b.n[i * 3 + 1] < -0.35 && b.p[i * 3 + 2] < 18) { b.c[i * 3] = 0.72; b.c[i * 3 + 1] = 0.78; b.c[i * 3 + 2] = 0.8; }
  b.pair(GEO.box, { p: [19, -5, -14], r: [0.1, 0.5, -0.3], s: [26, 1.3, 9], c: 0x2c4a6a, f: (v) => { const t = v.x + 0.5; v.z = v.z * (1 - t * 0.7) + t * 0.5; } });
  b.pair(GEO.box, { p: [8.5, 3.6, 50], r: [0, -0.35, 0.05], s: [18, 1.2, 9], c: 0x2c4a6a, f: (v) => { const t = v.x + 0.5; v.z = v.z * (1 - t * 0.6) + t * 0.5; } });
  b.pair(GEO.ico1, { p: [9.6, -0.8, -33], s: 0.9, c: 0x9fe8ff, g: 1.5 });
  for (let i = 0; i < 7; i++) b.pair(GEO.ico0, { p: [9 - i * 0.5, 5.6 - i * 0.1, -18 + i * 7], s: 0.7, c: 0x7fe6ff, g: 2 });
  return b.done();
});
export const whaleMaterial = hullMaterial({ anim: 'float wz = position.z/50.0 + 0.6; transformed.y += sin(uTime*1.1 - wz*2.2)*wz*wz*3.2; transformed.y -= step(13.5,abs(position.x))*sin(uTime*1.1)*(abs(position.x)-13.5)*0.28;', sss: 'vGlow > 0.0 ? 0.0 : 0.3 + 0.7*smoothstep(12.0, 17.0, abs(vOP.x))' });

// The carrier. Returns hull geometry plus mount points for its parts.
export function dreadnought() {
  return once('dread', () => {
    const b = new Build();
    const r = rng(77), plate = (seed, rule) => panels([DARK, 0x343846, 0x262934, 0x3a3e4e], { size: 11, seed, vary: 0.28, rule });
    const hull = loft([[-206, 1.5, 1.5, -2, 3], [-172, 8, 6.5, -1, 3.5], [-132, 15, 11, 0, 4.5], [-80, 22, 15, 0, 5], [0, 29, 19, 0, 5.5], [80, 32, 20.5, 0, 5.5], [130, 31, 19, 0, 5], [152, 25, 15, 0, 4]], { seg: 36, steps: 6 });
    b.add(hull, { smooth: true, paint: plate(1, (x, y, z) => (z < -182 ? TRIM : z > -62 && z < -55 ? TRIM : undefined)) });
    greeble(b, hull, r, { n: 300, u: [0.3, 0.96], size: 3, lights: 70, cols: [MID, 0x20232c, 0x5b6072, 0x343846] });
    const deck = loft([[-62, 8, 2, 17, 4], [-40, 13, 6, 22, 5], [30, 19, 8, 24, 6], [100, 20, 8.5, 24, 6], [118, 15, 5, 22, 5]], { seg: 26, steps: 5 }); b.add(deck, { smooth: true, paint: plate(2) });
    greeble(b, deck, r, { n: 90, v: [0.05, 0.45], size: 2.4, lights: 16, cols: [MID, 0x5b6072, 0x20232c] });
    for (let i = 0; i < 7; i++) b.pair(horn([[22 + i, 14, -34 + i * 19], [29 + i * 0.5, 22, -32 + i * 19], [19, 29, -30 + i * 19]], 1.5, 1, { seg: 7 }), { c: 0x6a7082, smooth: true });
    b.add(GEO.box, { p: [0, 46, 74], s: [26, 34, 42], c: DARK, f: taper(0.7) });
    b.add(GEO.box, { p: [0, 60, 52.6], s: [19, 3, 1], c: RED, g: 3 });
    b.add(GEO.box, { p: [0, 72, 84], s: [5, 30, 12], c: TRIM });
    b.pair(wing([[22, 2, 46, 112, 0.13], [50, 0, 56, 78, 0.12], [78, -5, 64, 58, 0.14], [94, -8, 68, 52, 0.14]], { m: 9, steps: 4 }), { smooth: true, paint: (x, y, z) => plate(4)(x * 0.4, y, z) });
    const pod = loft([[8, 2, 3, 0, 3], [24, 6, 9, 0, 4], [64, 8, 12.5, 0, 4.5], [104, 7.5, 11, 0, 4], [122, 5, 6, 0, 3]], { seg: 24, steps: 5 });
    b.pair(pod, { p: [94, -8, 0], smooth: true, paint: plate(5, (x, y) => (Math.abs(y) < 1.3 ? TRIM : undefined)) });
    greeble(b, pod, r, { n: 50, size: 2, lights: 10, off: [94, -8, 0], cols: [MID, 0x5b6072] }); greeble(b, pod, r, { n: 50, size: 2, lights: 10, off: [-94, -8, 0], cols: [MID, 0x5b6072] });
    b.pair(lathe([[5, 119], [8.5, 121], [8, 129], [6.8, 128], [5.6, 122]], 20), { p: [94, -8, 0], c: 0x171922, smooth: true }); b.pair(GEO.cyl20, { p: [94, -8, 123], r: [Math.PI / 2, 0, 0], s: [6, 0.6, 6], c: RED, g: 3 });
    for (const x of [-18, 0, 18]) { b.add(lathe([[6, 148], [9.5, 150], [9, 160], [7.8, 159], [6.4, 152]], 20), { p: [x, x ? -5 : 6, 0], c: 0x171922, smooth: true }); b.add(GEO.cyl20, { p: [x, x ? -5 : 6, 153], r: [Math.PI / 2, 0, 0], s: [7, 0.6, 7], c: RED, g: 3 }); }
    const keel = loft([[-90, 5, 3, -16, 4], [-50, 11, 6, -21, 5], [60, 14, 8, -25, 5], [124, 10, 5, -22, 4]], { seg: 22, steps: 5 }); b.add(keel, { smooth: true, paint: plate(6) }); greeble(b, keel, r, { n: 60, v: [0.55, 0.95], size: 2.4, lights: 10, cols: [MID, 0x20232c] });
    b.add(horn([[0, 62, 84], [0, 80, 90], [0, 104, 96]], 1.1, 0.2), { c: TRIM, smooth: true }); b.pair(horn([[6, 62, 80], [9, 74, 84], [10, 88, 88]], 0.8, 0.15), { c: 0x6a7082, smooth: true });
    for (let i = 0; i < 12; i++) b.pair(GEO.box, { p: [24.5 + i * 0.68, 4, -84 + i * 18], s: [2, 1.6, 7], c: RED, g: 1.6 });
    return {
      geo: b.done(),
      turrets: [[0, 22, -96], [0, 36, -20], [26, 24, 110], [-26, 24, 110], [62, 6, 40], [-62, 6, 40], [0, -36, -40, 1], [0, -36, 70, 1]],
      reactors: [[94, 12, 74], [-94, 12, 74], [0, -40, 128]],
      core: [0, 0, -138],
      // half-extents of hull boxes for collision
      boxes: [[0, 0, 20, 30, 20, 130], [0, 0, -130, 18, 12, 70], [0, 30, 40, 20, 14, 74], [0, 50, 74, 13, 24, 22], [60, -3, 55, 40, 7, 40], [-60, -3, 55, 40, 7, 40], [94, -8, 66, 9, 13, 52], [-94, -8, 66, 9, 13, 52]],
    };
  });
}

// Haven: town, lighthouse and terraces on the home island.
export function dressHaven(hi, lo, shape) {
  const y = shape.o.platH;
  for (const b of [hi, lo]) {
    b.add(GEO.cyl12, { p: [0, y + 2, 0], s: [30, 8, 30], c: 0xcfc2a6 });
    b.add(GEO.cyl12, { p: [0, y + 46, 0], s: [1, 84, 1], c: 0xf2e7d0, f: (v) => { const k = 11.5 - (v.y + 0.5) * 4.6; v.x *= k; v.z *= k; } });
    for (const h of [18, 42, 66]) b.add(GEO.cyl12, { p: [0, y + h, 0], s: [11.6 - h * 0.056, 5, 11.6 - h * 0.056], c: 0xd9603f });
    b.add(GEO.cyl12, { p: [0, y + 90, 0], s: [11, 2.4, 11], c: 0x54483f });
    b.add(GEO.cyl12, { p: [0, y + 95.5, 0], s: [6, 9, 6], c: 0xffd28a, g: 2.4 });
    b.add(GEO.cone12, { p: [0, y + 104, 0], s: [9.5, 9, 9.5], c: 0x2f7f86 });
  }
  const r = rng(5);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + 0.1, R = 47 + (i % 2) * 19; house(hi, r, Math.cos(a) * R, y, Math.sin(a) * R, -a, 1.15, i % 5 === 0 ? 2 : 1); }
  for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; hi.add(GEO.cyl6, { p: [Math.cos(a) * 36, y + 3, Math.sin(a) * 36], s: [0.3, 7, 0.3], c: 0x54483f }); hi.add(GEO.ico0, { p: [Math.cos(a) * 36, y + 7, Math.sin(a) * 36], s: 0.9, c: 0xffc879, g: 1.4 }); }
}

// Instanced birds that flap in the vertex shader and orbit their flock centre.
export function makeBirds(scene, n = 90) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -1.4, 3.6, 0, 0.5, 0, 0, 0.9, 0, 0, -1.4, 0, 0, 0.9, -3.6, 0, 0.5], 3));
  const d = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) d[i] = Math.random();
  g.setAttribute('aR', new THREE.InstancedBufferAttribute(d, 4));
  g.instanceCount = n;
  const u = { ...atmo, uA: { value: new THREE.Vector3(0, -9999, 0) } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: u, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 aR; uniform float uTime; uniform vec3 uA; void main(){
      float a = aR.x*0.9 + uTime*(0.10+0.02*aR.y); float R = 190.0 + aR.z*70.0;
      vec3 c = uA + vec3(cos(a)*R, sin(a*2.0+aR.w*2.0)*14.0 + aR.w*34.0, sin(a)*R);
      vec3 p = position; p.y += abs(p.x)*(0.15+0.55*sin(uTime*(7.0+aR.y*3.0)+aR.z*40.0));
      float h = -a; p = vec3(cos(h)*p.x + sin(h)*p.z, p.y, -sin(h)*p.x + cos(h)*p.z);
      gl_Position = projectionMatrix*viewMatrix*vec4(c+p, 1.0); }`,
    fragmentShader: `uniform vec3 uHaze, uZenith; void main(){ gl_FragColor = vec4(mix(uHaze, uZenith*0.4, 0.55), 1.0); }`,
  }));
  m.frustumCulled = false;
  scene.add(m);
  return u.uA.value;
}
