import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const sat = (v) => clamp(v, 0, 1);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// Frame-rate independent smoothing toward b.
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const wrapAngle = (a) => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = (arr, r = Math.random) => arr[Math.floor(r() * arr.length)];

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash2(x, y, s = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul((s + 101) | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

/* ---------- gradient noise ---------- */
const P = new Uint8Array(512);
{
  const r = rng(90210);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
}
const GX = new Float32Array(16), GY = new Float32Array(16);
for (let i = 0; i < 16; i++) { GX[i] = Math.cos((i / 16) * TAU); GY[i] = Math.sin((i / 16) * TAU); }

// 2D Perlin noise in about -1..1. With `per` set it tiles every `per` units.
export function noise2(x, y, per = 256) {
  const xf = Math.floor(x), yf = Math.floor(y);
  const fx = x - xf, fy = y - yf;
  const m = (v) => ((v % per) + per) % per & 255;
  const X = m(xf), X1 = m(xf + 1), Y = m(yf), Y1 = m(yf + 1);
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const g = (h, dx, dy) => GX[h & 15] * dx + GY[h & 15] * dy;
  const a = g(P[P[X] + Y], fx, fy), b = g(P[P[X1] + Y], fx - 1, fy);
  const c = g(P[P[X] + Y1], fx, fy - 1), d = g(P[P[X1] + Y1], fx - 1, fy - 1);
  return 1.5 * lerp(lerp(a, b, u), lerp(c, d, u), v);
}
export function fbm2(x, y, oct = 4, per = 256) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * noise2(x * f, y * f, per * f); a *= 0.5; f *= 2; }
  return s;
}
export function ridge2(x, y, oct = 4, per = 256) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * (1 - Math.abs(noise2(x * f, y * f, per * f))); a *= 0.5; f *= 2; }
  return sat((s - 0.45) / 0.5);
}

// One tiling RGBA texture feeds every shader: R soft fbm, G billows, B ridges, A fine grain.
export function makeNoiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  const worley = (x, y, per, seed) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    let best = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const cx = xi + i, cy = yi + j;
      const h = hash2(((cx % per) + per) % per, ((cy % per) + per) % per, seed);
      const dx = cx + (h & 1023) / 1023 - x, dy = cy + ((h >>> 10) & 1023) / 1023 - y;
      best = Math.min(best, dx * dx + dy * dy);
    }
    return Math.sqrt(best);
  };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = (y * size + x) * 4;
    data[i] = 255 * sat(fbm2(u * 4, v * 4, 5, 4) * 0.75 + 0.5);
    data[i + 1] = 255 * sat(1 - (worley(u * 5, v * 5, 5, 1) * 0.62 + worley(u * 11, v * 11, 11, 2) * 0.28 + worley(u * 23, v * 23, 23, 3) * 0.16));
    data[i + 2] = 255 * ridge2(u * 6, v * 6, 4, 6);
    data[i + 3] = 255 * sat(fbm2(u * 24, v * 24, 3, 24) * 0.8 + 0.5);
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

/* ---------- merged geometry builder ---------- */
const _m = new THREE.Matrix4(), _n3 = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _ab = new THREE.Vector3();
const flatCache = new WeakMap();
const srcOf = (geo) => {
  let g = flatCache.get(geo);
  if (!g) { g = geo.index ? geo.toNonIndexed() : geo; flatCache.set(geo, g); }
  return g;
};

// Collects coloured primitives into one geometry, so a whole ship is a single draw call.
export class Build {
  constructor() { this.p = []; this.n = []; this.c = []; this.g = []; this.col = new THREE.Color(); }

  // o: { p, r, s | m: matrix, c: colour, g: glow (negative = glass), smooth, f: vertex deform, paint(x,y,z): per-face colour }
  add(geo, o = {}) {
    const src = srcOf(geo), sp = src.attributes.position, sn = src.attributes.normal;
    const s = o.s === undefined ? [1, 1, 1] : typeof o.s === 'number' ? [o.s, o.s, o.s] : o.s;
    _e.set(...(o.r || [0, 0, 0]));
    if (o.m) _m.copy(o.m); else _m.compose(_a.set(...(o.p || [0, 0, 0])), _q.setFromEuler(_e), _b.set(...s));
    const flip = _m.determinant() < 0;
    _n3.getNormalMatrix(_m);
    this.col.set(o.c ?? 0xffffff);
    let { r, g, b } = this.col, glow = o.g || 0; const v = [_a, _b, _c];
    for (let i = 0; i < sp.count; i += 3) {
      for (let k = 0; k < 3; k++) {
        const j = i + (flip ? 2 - k : k);
        v[k].fromBufferAttribute(sp, j);
        if (o.f) o.f(v[k]);
      }
      if (o.paint) { // colour chosen from the face centre, in the part's own space
        // Skinned shapes store each quad as two triangles: both take the quad's colour, which keeps stripes straight.
        const t = i / 3, quad = t < (geo.userData.quads || 0);
        if (!quad || t % 2 === 0) {
          let x = (_a.x + _b.x + _c.x) / 3, y = (_a.y + _b.y + _c.y) / 3, z = (_a.z + _b.z + _c.z) / 3;
          if (quad) { _ab.fromBufferAttribute(sp, i + 4); x = (_a.x + _b.x + _c.x + _ab.x) / 4; y = (_a.y + _b.y + _c.y + _ab.y) / 4; z = (_a.z + _b.z + _c.z + _ab.z) / 4; }
          const q = o.paint(x, y, z); this.col.set(Array.isArray(q) ? q[0] : q); ({ r, g, b } = this.col); glow = Array.isArray(q) ? q[1] : o.g || 0;
        }
      }
      for (let k = 0; k < 3; k++) { v[k].applyMatrix4(_m); this.p.push(v[k].x, v[k].y, v[k].z); }
      if (o.smooth && sn) {
        for (let k = 0; k < 3; k++) {
          const j = i + (flip ? 2 - k : k);
          _ab.fromBufferAttribute(sn, j).applyMatrix3(_n3).normalize();
          this.n.push(_ab.x, _ab.y, _ab.z);
        }
      } else {
        _c.sub(_a); _b.sub(_a); _ab.crossVectors(_b, _c).normalize();
        for (let k = 0; k < 3; k++) this.n.push(_ab.x, _ab.y, _ab.z);
      }
      for (let k = 0; k < 3; k++) { this.c.push(r, g, b); this.g.push(glow); }
    }
    return this;
  }
  // Adds the part and its mirror image across x = 0.
  pair(geo, o) {
    this.add(geo, o);
    const s = o.s === undefined ? [1, 1, 1] : typeof o.s === 'number' ? [o.s, o.s, o.s] : [...o.s];
    const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0];
    return this.add(geo, { ...o, p: [-p[0], p[1], p[2]], r: [r[0], -r[1], -r[2]], s: [-s[0], s[1], s[2]] });
  }
  done() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aGlow', new THREE.Float32BufferAttribute(this.g, 1));
    g.computeBoundingSphere();
    return g;
  }
}

// Shared primitives.
export const GEO = {
  box: new THREE.BoxGeometry(1, 1, 1),
  ico0: new THREE.IcosahedronGeometry(1, 0),
  ico1: new THREE.IcosahedronGeometry(1, 1),
  ico2: new THREE.IcosahedronGeometry(1, 2),
  octa: new THREE.OctahedronGeometry(1, 0),
  cyl6: new THREE.CylinderGeometry(1, 1, 1, 6),
  cyl12: new THREE.CylinderGeometry(1, 1, 1, 12),
  cyl20: new THREE.CylinderGeometry(1, 1, 1, 20),
  cone5: new THREE.ConeGeometry(1, 1, 5),
  cone6: new THREE.ConeGeometry(1, 1, 6),
  cone4: new THREE.ConeGeometry(1, 1, 4),
  cone12: new THREE.ConeGeometry(1, 1, 12),
  torus: new THREE.TorusGeometry(1, 0.08, 6, 32),
  torusHex: new THREE.TorusGeometry(1, 0.07, 4, 6),
};
