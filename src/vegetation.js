// Trees and grass, drawn with GPU instancing: one small mesh per kind, hundreds of copies per
// island, each with its own matrix and tint. Leaves let sunlight through (see sssGLSL).
import * as THREE from 'three';
import { Build, GEO, TAU, fbm2, rng } from './util.js';
import { BUMP_GLSL, sssGLSL, worldMat } from './atmosphere.js';
import { horn, lathe } from './procgen.js';

// In these meshes aGlow says how leafy a vertex is: 0 wood, 1 leaf. Leaves take the instance tint.
function foliage(key, { grass = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0, side: grass ? THREE.DoubleSide : THREE.FrontSide });
  return worldMat(m, key, (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vLeaf; varying vec3 vOP; uniform float uTime;')
      .replace('#include <color_vertex>', `vColor = vec4(color, 1.0);
#ifdef USE_INSTANCING_COLOR
vColor.rgb = mix(color, instanceColor*color, aGlow);
#endif`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vLeaf = aGlow; vec3 at = instanceMatrix[3].xyz; vOP = position + at;
float gust = sin(uTime*1.3 + at.x*0.021 + at.z*0.017)*0.6 + sin(uTime*3.1 + at.x*0.09 + position.y*0.6)*0.25;
transformed.xz += vec2(0.8, 0.45)*gust*position.y*${grass ? '0.16' : '0.012'};
${grass ? 'transformed *= 1.0 - smoothstep(230.0, 360.0, distance(cameraPosition, (modelMatrix*vec4(at, 1.0)).xyz));' : ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <fog_pars_fragment>', '').replace('#include <common>', `#include <common>\n#include <fog_pars_fragment>\nvarying float vLeaf; varying vec3 vOP;${BUMP_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float lf = texture2D(uNoise, vOP.xy*0.052 + vOP.z*0.037).g; float lf2 = texture2D(uNoise, vOP.zy*0.083 + vOP.x*0.061).g; ${grass ? '' : 'diffuseColor.rgb *= mix(1.0, 0.25 + 0.7*lf + 0.75*lf2, vLeaf);'}`)
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
${grass ? 'normal = normalize(mix(normal, normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz), 0.75));' : 'if (vLeaf > 0.2) normal = bumpN(-vViewPosition, normal, dHdxy(lf + lf2*0.8, 1.1), faceDirection);'}`)
      .replace('#include <lights_fragment_end>', sssGLSL(grass ? '0.9*vLeaf' : 'vLeaf', 'vec3(1.25, 1.2, 0.62)'));
  });
}
export const treeMat = foliage('tree'), grassMat = foliage('grass', { grass: true });

// A leafy clump: a ball pushed about by noise, darker underneath.
const clump = (seed) => (v) => { const n = 1 + 0.42 * fbm2(v.x * 2.1 + seed * 3.7, v.y * 2.1 + v.z * 1.7 + seed, 3); v.multiplyScalar(n); };
const shadeY = (lo, hi) => (x, y) => { const k = lo + (hi - lo) * Math.min(1, Math.max(0, y * 0.5 + 0.5)); return new THREE.Color(k, k, k).getHex(); };

const cache = {};
// kind: round, pine or spike. Two variants each, about 13 units tall.
export function treeGeo(kind, variant, trunk) {
  return (cache[kind + variant + trunk] ??= (() => {
    const b = new Build(), r = rng(700 + variant * 31 + kind.length), leaf = (g, o) => b.add(g, { ...o, g: o.g ?? 1, smooth: true });
    if (kind === 'pine') {
      b.add(lathe([[0.7, -3], [0.55, 1], [0.1, 15]], 7), { r: [-Math.PI / 2, 0, 0], c: trunk, smooth: true });
      const n = 5; for (let i = 0; i < n; i++) { const t = i / (n - 1), R = 4.5 * (1 - t * 0.74) * (0.9 + r() * 0.2), y = 3.6 + i * 2.75; const skirt = new THREE.ConeGeometry(1, 1, 9, 2, true); leaf(skirt, { p: [(r() - 0.5) * 0.3, y + 2, (r() - 0.5) * 0.3], s: [R, 4.7, R], r: [(r() - 0.5) * 0.12, r() * TAU, (r() - 0.5) * 0.12], g: 1 - t * 0.42 - r() * 0.1, c: 0xf2f7fb, f: (v) => { const a = Math.atan2(v.z, v.x), k = Math.hypot(v.x, v.z); v.y -= k * k * (0.14 + 0.1 * Math.sin(a * 4.5 + i)); } }); }
    } else if (kind === 'spike') {
      b.add(horn([[0, -1, 0], [0.5, 5, 0.3], [-0.5, 10, -0.2], [0.6, 15, 0.4]], 0.95, 0.06, { seg: 6, rows: 8 }), { c: trunk, smooth: true });
      for (let i = 0; i < 3 + variant; i++) { const a = r() * TAU, h = 4 + r() * 6, l = 3 + r() * 2.5; b.add(horn([[0, h, 0], [Math.cos(a) * l * 0.6, h + 1, Math.sin(a) * l * 0.6], [Math.cos(a) * l, h + 3.4, Math.sin(a) * l]], 0.36, 0.04, { seg: 5, rows: 6 }), { c: trunk, smooth: true }); if (r() < 0.75) leaf(GEO.ico1, { p: [Math.cos(a) * l, h + 3.2, Math.sin(a) * l], s: [1.5, 0.9, 1.5], c: 0xffffff, f: clump(i) }); }
    } else {
      const lean = (r() - 0.5) * 1.6;
      b.add(horn([[0, -1, 0], [lean * 0.3, 3, 0.2], [lean, 7.5, 0]], 0.72, 0.34, { seg: 7, rows: 6 }), { c: trunk, smooth: true });
      const n = 5; for (let i = 0; i < n; i++) {
        const a = (i / (n - 1)) * TAU + r(), d = i ? 2.9 + r() * 0.8 : 0, q = i ? 2.5 + r() * 0.8 : 3.9, y = i ? 6.6 + r() * 2.2 : 10.2, x = lean + Math.cos(a) * d, z = Math.sin(a) * d;
        if (i) b.add(horn([[lean * 0.4, 4.2, 0], [x * 0.6, 5.6, z * 0.6], [x, y, z]], 0.24, 0.1, { seg: 5, rows: 4 }), { c: trunk, smooth: true });
        leaf(GEO.ico1, { p: [x, y, z], s: [q, q * 0.82, q], r: [0, a, 0], c: 0xffffff, paint: shadeY(0.62, 1), f: clump(i + variant * 7) });
      }
    }
    return b.done();
  })());
}

// A tuft of bent blades.
const tuft = () => (cache.tuft ??= (() => {
  const r = rng(4), p = [], n = [], c = [], g = [];
  for (let i = 0; i < 7; i++) {
    const a = r() * TAU, d = r() * 0.55, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.7 + r() * 0.6, w = 0.075, lx = Math.cos(a) * 0.45 * h, lz = Math.sin(a) * 0.45 * h, sx = -Math.sin(a) * w, sz = Math.cos(a) * w;
    const A = [x - sx, 0, z - sz], B = [x + sx, 0, z + sz], C = [x - sx * 0.7 + lx * 0.35, h * 0.6, z - sz * 0.7 + lz * 0.35], D = [x + sx * 0.7 + lx * 0.35, h * 0.6, z + sz * 0.7 + lz * 0.35], E = [x + lx, h, z + lz];
    for (const [q, k] of [[A, 0.45], [B, 0.45], [C, 0.85], [B, 0.45], [D, 0.85], [C, 0.85], [C, 0.85], [D, 0.85], [E, 1.1]]) { p.push(...q); n.push(Math.cos(a) * 0.5, 0.8, Math.sin(a) * 0.5); c.push(k, k, k); g.push(1); }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); o.setAttribute('aGlow', new THREE.Float32BufferAttribute(g, 1)); o.computeBoundingSphere(); return o;
})());

// Packs placements into buffers that every copy of an island shares.
const q = new THREE.Quaternion(), e = new THREE.Euler(), m4 = new THREE.Matrix4(), v = new THREE.Vector3(), s3 = new THREE.Vector3();
function pack(geo, mat, list, sphere) {
  const M = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 16), 16), C = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
  list.forEach((t, i) => { m4.compose(v.set(t.x, t.y, t.z), q.setFromEuler(e.set(t.rx || 0, t.ry, t.rz || 0)), s3.set(t.s, t.s * (t.h || 1), t.s)).toArray(M.array, i * 16); C.setXYZ(i, t.c.r, t.c.g, t.c.b); });
  return { geo, mat, M, C, n: list.length, sphere };
}
export function packTrees(B, list, R) {
  const sphere = new THREE.Sphere(new THREE.Vector3(0, 40, 0), R + 90);
  return [0, 1].map((k) => pack(treeGeo(B.tree, k, B.trunk), treeMat, list.filter((_, i) => i % 2 === k), sphere)).filter((p) => p.n);
}
export const packGrass = (list, R) => pack(tuft(), grassMat, list, new THREE.Sphere(new THREE.Vector3(0, 40, 0), R + 60));
export function instanced(p) {
  const m = new THREE.InstancedMesh(p.geo, p.mat, 1); m.instanceMatrix = p.M; m.instanceColor = p.C; m.count = p.n; m.boundingSphere = p.sphere; return m;
}
