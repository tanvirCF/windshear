// Floating island shapes. Each shape is an analytic height function, so the mesh
// and the collision test always agree.
import * as THREE from 'three';
import { Build, GEO, TAU, clamp, sat, smooth, lerp, noise2, fbm2, ridge2, rng, pick } from './util.js';
import { atmo, ATMO_GLSL, BUMP_GLSL, sssGLSL, worldMat } from './atmosphere.js';
import { packGrass, packTrees } from './vegetation.js';

export const BIOMES = [
  { id: 'verdant', name: 'Verdant Reach', g1: 0x6fae3f, g2: 0x3f8a4a, dirt: 0x9c7a4c, r1: 0x8d8078, r2: 0x5d5560, leaf: [0x2f7d46, 0x4b9a45, 0x7bb04a], trunk: 0x6b4a34, tree: 'round', trees: 190, hill: 44, peak: 46, map: '#6aa84f' },
  { id: 'amber', name: 'Amber Shelf', g1: 0xd0a24a, g2: 0xb9803a, dirt: 0xa86a42, r1: 0xb0785a, r2: 0x74495a, leaf: [0xd8632f, 0xe89436, 0xb8403a], trunk: 0x5a3c34, tree: 'round', trees: 170, hill: 40, peak: 74, map: '#d08a3c' },
  { id: 'frost', name: 'Pale Teeth', g1: 0xe9f1f7, g2: 0xc5d8e8, dirt: 0x8ea0b2, r1: 0x77889c, r2: 0x475770, leaf: [0x2e5c5e, 0x3f7471, 0x28505a], trunk: 0x4b4048, tree: 'pine', trees: 150, hill: 46, peak: 150, map: '#c9dcea', snow: true },
  { id: 'blossom', name: 'Petal Drift', g1: 0x8fc46a, g2: 0x5fa873, dirt: 0xb3926a, r1: 0x9a8b98, r2: 0x665a78, leaf: [0xf19ab4, 0xf7bccb, 0xde7098], trunk: 0x5f4149, tree: 'round', trees: 180, hill: 40, peak: 60, map: '#ec9ab2' },
  { id: 'ember', name: 'Cinder Reef', g1: 0x574b52, g2: 0x43383f, dirt: 0x352a30, r1: 0x40343b, r2: 0x271f29, leaf: [0x8a3b2f, 0x6b2f30, 0x3f2a2e], trunk: 0x2c2023, tree: 'spike', trees: 70, hill: 38, peak: 118, map: '#a8443a', lava: true },
];

const R0 = 240;

export class IslandShape {
  constructor(seed, biome, o = {}) {
    const r = rng(seed);
    this.seed = seed; this.biome = biome;
    const B = BIOMES[biome];
    this.o = {
      sx: r() * 90 + 20, sz: r() * 90 + 20, f: 0.0068 + r() * 0.0035,
      hill: B.hill * (0.75 + r() * 0.6), peak: B.peak * (0.5 + r() * 0.9),
      depth: 150 + r() * 150, plat: 46 + r() * 26, platH: 17 + r() * 9, terrace: 9 + r() * 8,
      river: !B.lava && r() < 0.62, ra: r() * TAU, riverH: 7, ...o,
    };
    this.o.rc = Math.cos(this.o.ra); this.o.rs = Math.sin(this.o.ra);
    this.maxR = 0; this.maxH = 0; this.maxD = 0;
    for (let i = 0; i < 64; i++) this.maxR = Math.max(this.maxR, this.edge(Math.cos((i / 64) * TAU), Math.sin((i / 64) * TAU)));
  }
  edge(c, s) {
    const { sx, sz } = this.o;
    return R0 * (0.86 + 0.34 * noise2(c * 1.15 + sx, s * 1.15 + sz) + 0.11 * noise2(c * 4.2 + sz, s * 4.2 + sx));
  }
  k(x, z) { const r = Math.hypot(x, z); return r < 1e-3 ? 0 : r / this.edge(x / r, z / r); }
  top(x, z) {
    const o = this.o, r = Math.hypot(x, z), k = this.k(x, z);
    if (k >= 1) return 0;
    let h = Math.pow(sat(fbm2(x * o.f + o.sx, z * o.f + o.sz, 5) * 0.9 + 0.5), 1.35) * o.hill;
    const m = ridge2(x * o.f * 0.9 + o.sz, z * o.f * 0.9 + o.sx, 4);
    h += m * m * o.peak * (1 - smooth(0.3, 0.92, k));
    const t = h / o.terrace, ft = Math.floor(t);
    h = lerp(h, (ft + smooth(0.45, 1, t - ft)) * o.terrace, 0.72) + 5;
    h = lerp(h, o.platH, 1 - smooth(o.plat, o.plat * 1.75, r));
    if (o.river) {
      const al = x * o.rc + z * o.rs, pe = Math.abs(-x * o.rs + z * o.rc + Math.sin(al * 0.035) * 9);
      if (al > o.plat * 0.9) h = Math.min(h, lerp(o.riverH, h, smooth(8, 30, pe)));
    }
    h *= 1 - 0.55 * smooth(0.82, 1, k);
    return h * (1 - smooth(0.96, 1, k));
  }
  bot(x, z) {
    const o = this.o, k = this.k(x, z);
    if (k >= 1) return 0;
    const q = Math.pow(1 - Math.pow(k, 1.55), 0.92);
    const rd = ridge2(x * 0.0095 + o.sx, z * 0.0095 + o.sz, 4), b = noise2(x * 0.021 + o.sz, z * 0.021 + o.sx);
    return q * o.depth * (0.42 + 0.78 * rd) + q * Math.max(0, b) * 70 + 9 * (1 - smooth(0.9, 1, k));
  }
  topNormal(x, z, out, e = 2.5) {
    return out.set(this.top(x - e, z) - this.top(x + e, z), 2 * e, this.top(x, z - e) - this.top(x, z + e)).normalize();
  }
}

/* ---------- material ---------- */
export function terrainMaterial(biome) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 });
  const lava = !!BIOMES[biome].lava, snow = !!BIOMES[biome].snow;
  return worldMat(mat, 'terrain' + (lava ? 'L' : '') + (snow ? 'S' : ''), (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vGlow; varying vec3 vLP; varying vec3 vLN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow; vLP = position; vLN = normal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
varying float vGlow; varying vec3 vLP; varying vec3 vLN;${BUMP_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float ground = step(vGlow, -0.5); float rockiness = 0.0; float detail = 0.5; float relief = 0.5; float camD = length(vViewPosition);
if (ground > 0.5) {
  vec3 w = abs(vLN); w = w*w*w; w /= (w.x+w.y+w.z);
  vec3 p = vLP*0.021;
  vec4 a = texture2D(uNoise, p.zy*vec2(1.0,1.7))*w.x + texture2D(uNoise, p.xz)*w.y + texture2D(uNoise, p.xy*vec2(1.0,1.7))*w.z;
  vec3 p2 = vLP*0.083 + 0.37;
  vec4 b = texture2D(uNoise, p2.zy)*w.x + texture2D(uNoise, p2.xz)*w.y + texture2D(uNoise, p2.xy)*w.z;
  rockiness = 1.0 - smoothstep(0.55, 0.9, vLN.y);
  float nearK = 1.0 - smoothstep(900.0, 2600.0, camD);
  float strata = sin(vLP.y*0.42 + a.r*9.0)*0.5+0.5;
  detail = mix(a.a*0.5+b.a*0.5, a.b*0.42 + b.g*0.4 + strata*0.18, rockiness);
  relief = mix(a.a, a.b*0.6 + a.g*0.6 + b.g*0.25*nearK, rockiness);
  diffuseColor.rgb *= mix(1.0, mix(0.72+0.56*detail, 0.58+0.8*detail, rockiness), 0.35+0.65*nearK);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(1.12,1.05,0.8), (1.0-rockiness)*smoothstep(0.45,0.7,a.r)*0.55);
}`)
      // Grass and soil are dull, rock faces a little less so, snow and cooled lava catch the light.
      .replace('#include <roughnessmap_fragment>', `float icy = ${snow ? 'smoothstep(0.55, 0.85, min(vColor.r, vColor.b))*ground' : '0.0'};
float roughnessFactor = ground > 0.5 ? mix(mix(0.96 - 0.1*detail, 0.86 - 0.3*detail, rockiness), 0.5 + 0.3*detail, ${lava ? '0.8' : 'icy'}) : 0.72;`)
      .replace('#include <lights_fragment_end>', snow ? sssGLSL('icy*0.55', 'vec3(0.5, 0.85, 1.3)') : '#include <lights_fragment_end>')
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
if (ground > 0.5 && camD < 2200.0) normal = bumpN(-vViewPosition, normal, dHdxy(relief, mix(0.9, 5.5, rockiness)*(1.0-camD/2200.0)), faceDirection);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (vGlow > 0.0) totalEmissiveRadiance += vColor.rgb*vGlow*(vGlow < 1.0 ? uNight*6.0 : 1.0);
{ vec3 vd = normalize(vFogVec), nw = normalize((vec4(normal, 0.0)*viewMatrix).xyz); totalEmissiveRadiance += envSpec(vd, nw, vec3(0.04), roughnessFactor)*(0.55 + 0.45*nw.y)*0.8; }
${lava ? `if (ground > 0.5) {
  float cr = abs(texture2D(uNoise, (vLP.xz + vLP.y*0.6)*0.0062).r - 0.5) + 0.05*abs(texture2D(uNoise, vLP.xz*0.03+vLP.y*0.02).r-0.5);
  float lv = smoothstep(0.026, 0.0, cr)*(0.65+0.35*sin(uTime*0.8+vLP.x*0.02));
  totalEmissiveRadiance += vec3(3.4,0.72,0.12)*lv*lv;
}` : ''}`);
    // The detail code samples the shared noise, which is declared with the fog block.
    s.fragmentShader = s.fragmentShader.replace('#include <fog_pars_fragment>', '').replace('#include <common>', '#include <common>\n#include <fog_pars_fragment>');
  });
}

export const waterMat = new THREE.ShaderMaterial({
  uniforms: atmo, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  vertexShader: `attribute vec3 aF; varying vec3 vF; varying vec3 vV; void main(){ vF = aF; vec4 mv = modelViewMatrix*vec4(position,1.0); vV = (vec4(mv.xyz,0.0)*viewMatrix).xyz; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: /* glsl */`varying vec3 vF; varying vec3 vV;
${ATMO_GLSL}
void main(){
  float fall = vF.z, x = vF.x*2.0-1.0;
  float s = texture2D(uNoise, vec2(vF.x*0.35, vF.y*0.0042 - uTime*mix(0.06,0.34,min(fall*6.0,1.0)))).r;
  float s2 = texture2D(uNoise, vec2(vF.x*1.1+0.4, vF.y*0.011 - uTime*mix(0.1,0.52,min(fall*6.0,1.0)))).b;
  float foam = smoothstep(0.42, 0.75, s*0.55+s2*0.5);
  float white = mix(foam*0.55, 0.45+0.55*foam, min(fall*8.0,1.0));
  vec3 water = mix(uZenith*0.35+vec3(0.02,0.14,0.16), uHorizon*0.9, 0.25);
  vec3 c = mix(water, uHaze*0.55+uSunCol*0.5+uHorizon*0.2, white);
  float a = mix(0.94, 0.35+0.6*foam, min(fall*5.0,1.0))*smoothstep(1.0, 0.72, abs(x)+(s-0.5)*0.35*min(fall*9.0,1.0))*(1.0-smoothstep(0.35,1.0,fall));
  float fd = length(vV);
  gl_FragColor = vec4(mix(c, atmoColor(vV/fd), atmoFog(fd)), a);
}`,
});

/* ---------- meshes ---------- */
const cA = new THREE.Color(), cB = new THREE.Color(), cC = new THREE.Color(), nn = new THREE.Vector3();

function terrainMesh(shape, rings, segs, botRings) {
  const B = BIOMES[shape.biome], pos = [], nor = [], col = [], glow = [], idx = [];
  const g1 = new THREE.Color(B.g1), g2 = new THREE.Color(B.g2), dirt = new THREE.Color(B.dirt), r1 = new THREE.Color(B.r1), r2 = new THREE.Color(B.r2);
  const put = (x, y, z, n, c) => { pos.push(x, y, z); nor.push(n.x, n.y, n.z); col.push(c.r, c.g, c.b); glow.push(-1); };
  const sheet = (rg, isTop) => {
    const base = pos.length / 3;
    for (let i = 0; i <= rg; i++) {
      const k = Math.pow(i / rg, isTop ? 0.86 : 0.72);
      for (let j = 0; j < segs; j++) {
        const a = (j / segs) * TAU, c = Math.cos(a), s = Math.sin(a), r = k * shape.edge(c, s), x = c * r, z = s * r;
        if (isTop) {
          const y = shape.top(x, z);
          shape.topNormal(k > 0.97 ? x * 0.97 : x, k > 0.97 ? z * 0.97 : z, nn, 3);
          const n1 = fbm2(x * 0.02 + 7, z * 0.02 + 3, 3);
          cA.lerpColors(g1, g2, sat(0.5 + n1 * 1.3));
          cB.lerpColors(r1, r2, sat(0.35 + n1));
          const slope = smooth(0.9, 0.62, nn.y + n1 * 0.08);
          cA.lerp(dirt, smooth(0.86, 1, k) * 0.8);
          cA.lerp(cB, slope);
          if (B.snow) cA.lerp(cC.set(0xf4f9ff), smooth(50, 90, y) * smooth(0.5, 0.75, nn.y));
          shape.maxH = Math.max(shape.maxH, y);
          put(x, y, z, nn, cA);
        } else {
          const y = -shape.bot(x, z), e = 4, q = Math.min(1, 0.985 / Math.max(k, 0.01)), X = x * q, Z = z * q;
          nn.set(shape.bot(X - e, Z) - shape.bot(X + e, Z), -2 * e, shape.bot(X, Z - e) - shape.bot(X, Z + e));
          nn.normalize();
          const t = sat(-y / (shape.o.depth * 0.9)), n1 = noise2(x * 0.03, y * 0.06 + z * 0.03);
          cA.lerpColors(r1, r2, sat(t * 1.1 + n1 * 0.35));
          cA.lerp(cB.lerpColors(g2, dirt, 0.4), smooth(18, 3, -y) * 0.75);
          shape.maxD = Math.max(shape.maxD, -y);
          put(x, y, z, nn, cA);
        }
      }
    }
    for (let i = 0; i < rg; i++) for (let j = 0; j < segs; j++) {
      const a = base + i * segs + j, b = base + i * segs + ((j + 1) % segs), c = a + segs, d = b + segs;
      if (isTop) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
    }
  };
  sheet(rings, true);
  sheet(botRings, false);
  return { pos, nor, col, glow, idx };
}

// Terrain is indexed, dressing is not: join them with a trivial index for the dressing.
function join(t, b) {
  const n = t.pos.length / 3, g = new THREE.BufferGeometry();
  const cat = (x, y) => { const o = new Float32Array(x.length + y.length); o.set(x); o.set(y, x.length); return o; };
  const idx = new Uint32Array(t.idx.length + b.p.length / 3);
  idx.set(t.idx);
  for (let i = 0; i < b.p.length / 3; i++) idx[t.idx.length + i] = n + i;
  g.setAttribute('position', new THREE.BufferAttribute(cat(t.pos, b.p), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(cat(t.nor, b.n), 3));
  g.setAttribute('color', new THREE.BufferAttribute(cat(t.col, b.c), 3));
  g.setAttribute('aGlow', new THREE.BufferAttribute(cat(t.glow, b.g), 1));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}

function tree(b, B, r, x, y, z, s, lod) {
  const c = new THREE.Color(pick(B.leaf, r)).offsetHSL((r() - 0.5) * 0.02, 0, (r() - 0.5) * 0.07);
  const ry = r() * TAU;
  if (lod) { b.add(B.tree === 'round' ? GEO.octa : GEO.cone4, { p: [x, y + s * (B.tree === 'round' ? 8 : 9), z], s: B.tree === 'round' ? [s * 5.5, s * 6.5, s * 5.5] : [s * 4, s * 18, s * 4], r: [0, ry, 0], c, smooth: true }); return; }
  if (B.tree === 'pine') {
    b.add(GEO.cyl6, { p: [x, y + s * 2, z], s: [s * 0.55, s * 5, s * 0.55], c: B.trunk });
    for (let i = 0; i < 3; i++) b.add(GEO.cone6, { p: [x, y + s * (6.5 + i * 4.6), z], s: [s * (4.3 - i * 1.15), s * 7.2, s * (4.3 - i * 1.15)], r: [0, ry + i, 0], c: cC.copy(c).lerp(cB.set(0xf2f7fb), i * 0.24 + r() * 0.1), smooth: true });
  } else if (B.tree === 'spike') {
    b.add(GEO.cone5, { p: [x, y + s * 6, z], s: [s * 1.1, s * 15, s * 1.1], r: [(r() - 0.5) * 0.5, ry, (r() - 0.5) * 0.5], c: B.trunk });
    if (r() < 0.5) b.add(GEO.ico0, { p: [x, y + s * 10, z], s: [s * 3, s * 1.6, s * 3], r: [0, ry, 0], c, smooth: true });
  } else {
    b.add(GEO.cyl6, { p: [x, y + s * 3, z], s: [s * 0.7, s * 7, s * 0.7], c: B.trunk });
    for (let i = 0; i < 3; i++) {
      const a = ry + i * 2.1, d = i ? s * 2.7 : 0, q = s * (i ? 3.1 : 4.4);
      b.add(GEO.ico0, { p: [x + Math.cos(a) * d, y + s * (i ? 7 + r() * 2 : 10), z + Math.sin(a) * d], s: [q, q * 0.85, q], r: [r(), a, 0], c: i ? cC.copy(c).multiplyScalar(0.86) : c, smooth: true });
    }
  }
}

export function house(b, r, x, y, z, ry, s = 1, tall = 1) {
  const wall = pick([0xf1e4cc, 0xe8d2b0, 0xdde3df, 0xf3dcc8], r), roof = pick([0xc9543f, 0xb8483f, 0x3f7f86, 0xd58a3c], r);
  const w = (7 + r() * 4) * s, d = (8 + r() * 5) * s, h = (6 + r() * 4) * s * tall, c = Math.cos(ry), sn = Math.sin(ry);
  const at = (lx, ly, lz) => [x + lx * c + lz * sn, y + ly, z - lx * sn + lz * c];
  b.add(GEO.box, { p: at(0, h / 2 - 2, 0), s: [w, h + 4, d], r: [0, ry, 0], c: wall });
  b.add(GEO.cone4, { p: at(0, h + 2.4 * s, 0), s: [w * 0.82, 5 * s, d * 0.82], r: [0, ry + Math.PI / 4, 0], c: roof });
  for (const side of [-1, 1]) for (let f = 0; f < tall; f++) for (const o of [-0.25, 0.25]) {
    b.add(GEO.box, { p: at(w * o, (f + 0.5) * (h / tall), (side * d) / 2), s: [1.5 * s, 2 * s, 0.4], r: [0, ry, 0], c: 0xffc879, g: 0.5 });
    b.add(GEO.box, { p: at((side * w) / 2, (f + 0.5) * (h / tall), d * o), s: [0.4, 2 * s, 1.5 * s], r: [0, ry, 0], c: 0xffc879, g: 0.5 });
  }
}

export function buildIsland(shape, { village = 0, dress } = {}) {
  const B = BIOMES[shape.biome], r = rng(shape.seed + 77), n = new THREE.Vector3();
  const hi = new Build(), lo = new Build(), o = shape.o;
  const spot = (kMin, kMax) => {
    const a = r() * TAU, c = Math.cos(a), s = Math.sin(a), R = lerp(kMin, kMax, Math.sqrt(r())) * shape.edge(c, s);
    return [c * R, s * R];
  };
  let placed = 0; const trees = [], grass = [];
  for (let i = 0; i < B.trees * 4 && placed < B.trees; i++) {
    const [x, z] = spot(0.05, 0.93);
    if (Math.hypot(x, z) < o.plat * 1.15) continue;
    if (fbm2(x * 0.013 + 40, z * 0.013 + 11, 3) < -0.05 && r() < 0.8) continue;
    if (o.river) { const al = x * o.rc + z * o.rs, pe = Math.abs(-x * o.rs + z * o.rc + Math.sin(al * 0.035) * 9); if (al > o.plat * 0.7 && pe < 22) continue; }
    shape.topNormal(x, z, n); if (n.y < 0.8) continue;
    const y = shape.top(x, z), s = 0.75 + r() * 0.75;
    trees.push({ x, y: y - 0.6, z, s, h: 0.9 + r() * 0.3, ry: r() * TAU, rx: (r() - 0.5) * 0.12, rz: (r() - 0.5) * 0.12, c: new THREE.Color(pick(B.leaf, r)).offsetHSL((r() - 0.5) * 0.025, 0, (r() - 0.5) * 0.08) });
    if (placed % 2 === 0) tree(lo, B, r, x, y - 1, z, s * 1.3, 1);
    placed++;
  }
  for (let i = 0; i < 26; i++) {
    const [x, z] = spot(0.2, 0.95), s = 2 + r() * 6;
    hi.add(GEO.ico1, { p: [x, shape.top(x, z) + s * 0.1, z], s: [s, s * (0.6 + r() * 0.5), s * (0.8 + r() * 0.4)], r: [r() * 3, r() * 3, 0], c: cC.set(B.r1).lerp(cB.set(B.r2), r() * 0.6) });
  }
  if (B.snow || B.lava) for (let i = 0; i < 8; i++) {
    const [x, z] = spot(0.3, 0.92), y = shape.top(x, z), q = 0.7 + r();
    for (let k = 0; k < 4; k++) { const e = { p: [x + (r() - 0.5) * 9 * q, y + 5 * q, z + (r() - 0.5) * 9 * q], s: [1.7 * q, (9 + r() * 9) * q, 1.7 * q], r: [(r() - 0.5) * 0.7, r() * 3, (r() - 0.5) * 0.7], c: B.lava ? 0xff6a30 : 0x6fd8f2, g: B.lava ? 1.6 : 1.1 }; hi.add(GEO.octa, e); if (k < 2) lo.add(GEO.octa, e); }
  }
  for (let i = 0, t = 0; i < village && t < 300; t++) {
    const a = r() * TAU, R = o.plat * (0.35 + r() * 1.15), x = Math.cos(a) * R, z = Math.sin(a) * R;
    shape.topNormal(x, z, n, 5); if (n.y < 0.86) continue;
    house(hi, r, x, shape.top(x, z), z, r() * TAU, 1.1, r() < 0.25 ? 2 : 1); i++;
  }
  dress?.(hi, lo, shape, r);
  // Grass grows in patches on gentle ground.
  if (!B.lava) for (let i = 0; i < 9000 && grass.length < 2400; i++) {
    const [x, z] = spot(0.04, 0.94); if (fbm2(x * 0.021 + 9, z * 0.021 + 4, 2) < -0.04 || (village && Math.hypot(x, z) < o.plat * 0.9)) continue;
    const y = shape.top(x, z); if (o.river && y < o.riverH + 1.5) continue; if (Math.abs(shape.top(x + 2, z) - y) + Math.abs(shape.top(x, z + 2) - y) > 1.5) continue;
    grass.push({ x, y: y - 0.1, z, s: 1.3 + r() * 1.3, h: 0.8 + r() * 0.5, ry: r() * TAU, c: cC.set(B.g1).lerp(cB.set(B.g2), r()).multiplyScalar(B.snow ? 0.8 : 1.15).clone() });
  }

  const out = { shape, hi: join(terrainMesh(shape, 46, 132, 24), hi), lo: join(terrainMesh(shape, 15, 48, 9), lo), water: null, veg: packTrees(B, trees, shape.maxR), grass: grass.length ? packGrass(grass, shape.maxR) : null };

  if (o.river) { // one ribbon: along the channel, over the lip, then down
    const pts = [], W = 11; let y = 0;
    for (let al = o.plat * 0.92; ; al += 6) {
      const pe = -Math.sin(al * 0.035) * 9, x = al * o.rc - pe * o.rs, z = al * o.rs + pe * o.rc;
      if (shape.k(x, z) > 0.985) break;
      y = Math.max(shape.top(x, z) + 0.9, 1.5); pts.push([x, y, z, 0]);
    }
    const L = pts[pts.length - 1], H = 250 + r() * 130;
    if (L) for (let i = 1; i <= 22; i++) { const t = i / 22, d = Math.pow(t, 0.55) * 26; pts.push([L[0] + o.rc * d, L[1] + 0.5 - t * t * H * 0.55 - t * H * 0.45 + (i < 2 ? 4 : 0), L[2] + o.rs * d, t]); }
    const p = [], f = [], ix = [];
    let len = 0;
    pts.forEach((q, i) => {
      if (i) len += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1], q[2] - pts[i - 1][2]);
      const w = W * (1 + q[3] * 1.3);
      p.push(q[0] + o.rs * w, q[1], q[2] - o.rc * w, q[0] - o.rs * w, q[1], q[2] + o.rc * w);
      f.push(0, len, q[3], 1, len, q[3]);
      if (i) { const a = i * 2; ix.push(a - 2, a - 1, a, a - 1, a + 1, a); }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('aF', new THREE.Float32BufferAttribute(f, 3));
    g.setIndex(ix);
    g.computeBoundingSphere();
    out.water = g;
  }
  return out;
}

// Displaced ring of rock that ships can fly through.
export function buildArch(seed, biome) {
  const B = BIOMES[biome], r = rng(seed), b = new Build(), g = new THREE.TorusGeometry(120, 26, 14, 56);
  const p = g.attributes.position, v = new THREE.Vector3(), ox = r() * 50;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.y, v.x), cx = Math.cos(a) * 120, cy = Math.sin(a) * 120, n = 1 + 0.55 * fbm2(Math.cos(a) * 2.4 + ox + v.z * 0.02, Math.sin(a) * 2.4 + Math.hypot(v.x - cx, v.y - cy) * 0.02, 4) + 0.25 * Math.max(0, -Math.sin(a));
    p.setXYZ(i, cx + (v.x - cx) * n, cy + (v.y - cy) * n, v.z * n);
  }
  g.computeVertexNormals();
  const t = { pos: [...p.array], nor: [...g.attributes.normal.array], col: [], glow: [], idx: [...g.index.array] };
  for (let i = 0; i < p.count; i++) {
    const up = g.attributes.normal.getY(i);
    cA.lerpColors(cB.set(B.r1), cC.set(B.r2), sat(0.4 + fbm2(p.getX(i) * 0.03, p.getY(i) * 0.03, 2)));
    cA.lerp(cB.set(B.g1), smooth(0.55, 0.85, up));
    t.col.push(cA.r, cA.g, cA.b); t.glow.push(-1);
  }
  for (let i = 0; i < 16; i++) { const a = 0.5 + r() * 2.1, R = 146; tree(b, B, r, Math.cos(a) * R, Math.sin(a) * R - 4, (r() - 0.5) * 24, 0.7 + r() * 0.4, 0); }
  return join(t, b);
}
