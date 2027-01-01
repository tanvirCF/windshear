// Procedural geometry toolkit: every ship in the game is grown from these few shapes.
//   loft   a hull skinned over a spine of superellipse cross-sections
//   wing   an airfoil swept through any number of stations
//   horn   a tube that follows a curve and tapers
//   lathe  a turned profile, for nozzles and gun barrels
//   greeble, panels   surface detail placed by rule, not by hand
import * as THREE from 'three';
import { GEO, TAU, clamp, hash2, lerp } from './util.js';

const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
// Smoothly interpolates rows of numbers. u runs 0..1 over the whole list.
function spline(keys, u) {
  const n = keys.length - 1, x = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i, K = (k) => keys[clamp(k, 0, n)];
  return keys[0].map((_, j) => cr(K(i - 1)[j], K(i)[j], K(i + 1)[j], K(i + 2)[j], t));
}

// Skins a grid of points and closes the ends. point(i, j) -> [x, y, z], rows i, loop j.
function skin(rows, seg, point, capA, capB) {
  const pos = [], idx = [], at = (i, j) => i * seg + (j % seg);
  for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) pos.push(...point(i, j));
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < seg; j++) { const a = at(i, j), b = at(i, j + 1), c = at(i + 1, j), d = at(i + 1, j + 1); idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const N = [...g.attributes.normal.array];
  const cap = (row, flip) => {
    const P = Array.from({ length: seg }, (_, j) => point(row, j)), c = [0, 1, 2].map((k) => P.reduce((s, p) => s + p[k], 0) / seg), base = pos.length / 3;
    const e1 = new THREE.Vector3(...P[0]).sub(new THREE.Vector3(...c)), e2 = new THREE.Vector3(...P[Math.floor(seg / 4)]).sub(new THREE.Vector3(...c)), n = e1.cross(e2).normalize().multiplyScalar(flip ? -1 : 1);
    for (const p of [c, ...P]) { pos.push(...p); N.push(n.x, n.y, n.z); }
    for (let j = 0; j < seg; j++) { const a = base + 1 + j, b = base + 1 + ((j + 1) % seg); if (flip) idx.push(base, b, a); else idx.push(base, a, b); }
  };
  if (capA) cap(0, true); if (capB) cap(rows - 1, false);
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setIndex(idx); o.userData.quads = (rows - 1) * seg * 2; return o;
}

// keys: [z, halfWidth, halfHeight, y = 0, squareness = 2.2, x = 0, twist = 0]. 2 is an ellipse, 4 and up is boxy.
export function loft(keys, { seg = 20, steps = 4, capA = true, capB = true } = {}) {
  keys = keys.map((k) => [k[0], k[1], k[2], k[3] ?? 0, k[4] ?? 2.2, k[5] ?? 0, k[6] ?? 0]);
  const at = (u, v) => { // u along the spine, v around it
    const [z, w, h, y, n, x, tw] = spline(keys, u), a = v * TAU, c = Math.cos(a), s = Math.sin(a), e = 2 / Math.max(1.2, n), px = Math.max(0.001, w) * Math.sign(c) * Math.abs(c) ** e, py = Math.max(0.001, h) * Math.sign(s) * Math.abs(s) ** e, ct = Math.cos(tw), st = Math.sin(tw);
    return [x + px * ct - py * st, y + px * st + py * ct, z];
  };
  const rows = (keys.length - 1) * steps + 1, g = skin(rows, seg, (i, j) => at(i / (rows - 1), j / seg), capA, capB); g.userData.at = at; return g;
}

// stations: [x, y, z (mid-chord), chord, thickness ratio]. Symmetrical NACA section.
export function wing(stations, { m = 7, steps = 3 } = {}) {
  const prof = []; const th = (x) => 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
  for (let i = 0; i <= m; i++) { const x = (1 - Math.cos((i / m) * Math.PI)) / 2; prof.push([x, th(x)]); } for (let i = m - 1; i > 0; i--) { const x = (1 - Math.cos((i / m) * Math.PI)) / 2; prof.push([x, -th(x)]); }
  const rows = (stations.length - 1) * steps + 1, R = Array.from({ length: rows }, (_, i) => spline(stations, i / (rows - 1)));
  return skin(rows, prof.length, (i, j) => { const [x, y, z, c, t] = R[i], A = R[Math.max(0, i - 1)], B = R[Math.min(rows - 1, i + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, h = prof[j][1] * t * c; return [x - (dy / l) * h, y + (dx / l) * h, z + (prof[j][0] - 0.5) * c]; }, true, true);
}

// Tapered tube through points.
export function horn(pts, r0, r1, { seg = 8, rows = 14, flat = 1 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), F = c.computeFrenetFrames(rows - 1), P = c.getPoints(rows - 1);
  return skin(rows, seg, (i, j) => { const a = (j / seg) * TAU, r = lerp(r0, r1, i / (rows - 1)), n = F.normals[i], b = F.binormals[i], x = Math.cos(a) * r, y = Math.sin(a) * r * flat; return [P[i].x + n.x * x + b.x * y, P[i].y + n.y * x + b.y * y, P[i].z + n.z * x + b.z * y]; }, true, true);
}

// profile: [radius, z] pairs turned around the Z axis. Runs toward +Z face out, runs toward -Z face in.
export const lathe = (profile, seg = 18) => new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(Math.max(0.001, r), z)), seg).rotateX(Math.PI / 2);

// Paint rule that splits a surface into panels with slightly different shades.
export function panels(cols, { size = 1.6, seed = 1, vary = 0.1, rule } = {}) {
  const c = new THREE.Color();
  return (x, y, z) => {
    const q = rule?.(x, y, z); if (q !== undefined && q !== null) return q;
    const k = hash2(Math.floor(z / size), Math.floor((Math.atan2(y, x) / TAU) * 9), seed), h = (k & 1023) / 1023;
    return c.set(cols[(k >>> 12) % cols.length]).multiplyScalar(1 - vary / 2 + h * vary).getHex();
  };
}

// Scatters vents, boxes and pipes over a loft, seated on its surface.
const P = new THREE.Vector3(), Q = new THREE.Vector3(), R = new THREE.Vector3(), N = new THREE.Vector3(), X = new THREE.Vector3(), Z = new THREE.Vector3(), M = new THREE.Matrix4(), S = new THREE.Matrix4();
export function greeble(b, hull, rnd, { n = 40, u = [0.15, 0.9], v = [0, 1], size = 1, cols = [0x3a3e4c, 0x555a6b], lights = 0, light = 0xff3a2a, off = [0, 0, 0] } = {}) {
  const at = hull.userData.at;
  for (let i = 0; i < n; i++) {
    const U = lerp(...u, rnd()), V = lerp(...v, rnd()); P.fromArray(at(U, V)); Q.fromArray(at(Math.min(1, U + 0.01), V)).sub(P); R.fromArray(at(U, V + 0.01)).sub(P);
    N.crossVectors(R, Q).normalize(); Z.copy(Q).normalize(); X.crossVectors(N, Z).normalize(); if (!isFinite(X.x) || N.lengthSq() < 0.5) continue;
    M.makeBasis(X, N, Z).setPosition(P.x + off[0], P.y + off[1], P.z + off[2]); const t = rnd(), s = size * (0.5 + rnd());
    const put = (g, sx, sy, sz, c, gl = 0) => b.add(g, { m: M.clone().multiply(S.makeScale(sx, sy, sz)), c, g: gl }), col = cols[Math.floor(rnd() * cols.length)];
    if (i < lights) put(GEO.box, s * 0.35, s * 0.25, s * 1.1, light, 2);
    else if (t < 0.45) put(GEO.box, s * (0.5 + rnd()), s * 0.34, s * (0.8 + rnd() * 1.6), col);
    else if (t < 0.7) put(GEO.cyl6, s * 0.35, s * 0.7, s * 0.35, col);
    else { put(GEO.box, s * 1.1, s * 0.22, s * 1.5, col); for (let k = -1; k <= 1; k++) b.add(GEO.box, { m: M.clone().multiply(S.makeScale(1, 1, 1).setPosition(0, s * 0.14, k * s * 0.42)).multiply(new THREE.Matrix4().makeScale(s * 0.85, s * 0.12, s * 0.16)), c: 0x14161d }); }
  }
}
