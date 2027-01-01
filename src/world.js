// Endless seeded world, streamed in square cells around the player.
import * as THREE from 'three';
import { G } from './game.js';
import { BIOMES, IslandShape, buildIsland, buildArch, terrainMaterial, waterMat } from './islands.js';
import { atmo } from './atmosphere.js';
import { Clouds } from './clouds.js';
import { Build, GEO, TAU, rng, hash2, clamp, lerp, rand, damp } from './util.js';
import { geoDock, geoGate, geoCache, geoWhale, geoAirship, whaleMaterial, sharedHull, hullMaterial, dressHaven, makeBirds } from './models.js';
import { Spire } from './outposts.js';
import { RW, Runway, runwaySpot } from './runway.js';
import { instanced } from './vegetation.js';
import { SUN_LAYER, beams } from './volumetric.js';

export const CELL = 1600;
const VIEW = 5, SEED = 7741;
const HOME_BIOMES = [[0, 0, 0], [3, -2, 1], [-4, -2, 2], [1, 5, 4], [-3, 3, 3]];
export const FIRST_SPIRES = ['3,-2', '-4,-2', '1,5'];
const v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);

const A = ['Kor', 'Vel', 'Ash', 'Mir', 'Tal', 'Or', 'Bren', 'Sul', 'Hest', 'Dra', 'Ith', 'Quen', 'Lor', 'Pel', 'Gar', 'Nim'];
const Bn = ['rin', 'dane', 'mar', 'eth', 'oss', 'wick', 'une', 'aro', 'holt', 'ven', 'ial', 'gard'];

export class World {
  constructor(scene) {
    this.scene = scene;
    this.infoCache = new Map();
    this.cells = new Map();
    this.queue = [];
    this.isles = []; this.arches = []; this.docks = []; this.features = new Set();
    this.near = []; this.nearRocks = []; this.nearArches = [];
    this.clouds = new Clouds(scene);
    this.key = null; this.tick = 0;
    this.haven = new THREE.Vector3(0, 120, 0);
  }

  // Generates island shapes, yielding between each so the loading bar can move.
  async generate(progress) {
    this.mats = BIOMES.map((_, i) => terrainMaterial(i));
    this.shapes = BIOMES.map(() => []);
    const total = BIOMES.length * 4 + 1; let n = 0;
    const step = async () => { progress(++n / total); await new Promise((r) => setTimeout(r, 0)); };
    for (let b = 0; b < BIOMES.length; b++) {
      for (let i = 0; i < 3; i++) {
        const o = i === 2 ? { plat: 96, platH: 24, river: false, depth: 250 } : {};
        this.shapes[b].push(buildIsland(new IslandShape(100 + b * 17 + i * 5, b, o), { village: i === 0 && (b === 0 || b === 3 || b === 1) ? 9 : 0 }));
        await step();
      }
      this.shapes[b].arch = buildArch(300 + b, b);
      await step();
    }
    this.havenArch = buildIsland(new IslandShape(61, 0, { plat: 92, platH: 26, river: true, ra: 1.15, depth: 230, peak: 92 }), { village: 12, dress: dressHaven });
    await step();

    const rock = new THREE.IcosahedronGeometry(1, 2), rp = rock.attributes.position, rc = [];
    for (let i = 0; i < rp.count; i++) {
      v.fromBufferAttribute(rp, i); const h = 0.75 + 0.3 * Math.sin(v.x * 3.1 + 1) * Math.cos(v.z * 2.7) + 0.18 * Math.sin(v.y * 6 + v.x * 4);
      rp.setXYZ(i, v.x * h, v.y * h * (v.y < 0 ? 1.5 : 0.7), v.z * h); rc.push(0.3, 0.27, 0.3);
    }
    rock.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
    rock.setAttribute('aGlow', new THREE.Float32BufferAttribute(new Float32Array(rp.count).fill(-1), 1));
    rock.computeVertexNormals();
    this.rockMesh = new THREE.InstancedMesh(rock, this.mats[0], 900);
    this.rockMesh.frustumCulled = false; this.rockMesh.count = 0;
    this.rockMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(2700).fill(1), 3);
    this.scene.add(this.rockMesh);
    this.birds = makeBirds(this.scene);
  }

  biome(cx, cz) {
    for (const [x, z, b] of HOME_BIOMES) if (Math.hypot(cx - x, cz - z) < 2.3) return b;
    let best = 1e9, b = 0;
    const gx = Math.floor(cx / 5), gz = Math.floor(cz / 5);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const h = hash2(gx + i, gz + j, 55), x = (gx + i + (h & 255) / 255) * 5, z = (gz + j + ((h >> 8) & 255) / 255) * 5, d = Math.hypot(cx - x, cz - z);
      if (d < best) { best = d; b = (h >>> 16) % 5; }
    }
    return b;
  }

  biomeAt(p) { const x = Math.round(p.x / CELL), z = Math.round(p.z / CELL), k = x + ',' + z; if (this.bk !== k) { this.bk = k; this.bb = this.biome(x, z); } return this.bb; }

  // Everything about a cell, derived from its coordinates alone. The map uses this too.
  info(cx, cz) {
    const key = cx + ',' + cz;
    let o = this.infoCache.get(key);
    if (o) return o;
    const r = rng(hash2(cx, cz, SEED)), d = Math.hypot(cx, cz), biome = this.biome(cx, cz);
    o = { key, cx, cz, biome, kind: 'isle', seed: hash2(cx, cz, 3), rot: r() * TAU, scale: 0.55 + r() * 0.85, arch: r() < 0.5 ? 0 : 1, x: (cx + (r() - 0.5) * 0.5) * CELL, z: (cz + (r() - 0.5) * 0.5) * CELL, y: lerp(-160, 620, Math.pow(r(), 1.3)) };
    const p = r();
    if (!cx && !cz) Object.assign(o, { kind: 'haven', x: 0, y: this.haven.y, z: 0, rot: 0, scale: 1.15, biome: 0, name: 'Haven' });
    else if (FIRST_SPIRES.includes(key) || (d > 5.5 && p < 0.075)) Object.assign(o, { kind: 'spire', arch: 2, scale: 1.3 + r() * 0.2, y: 60 + r() * 300, name: A[Math.floor(r() * A.length)] + Bn[Math.floor(r() * Bn.length)] + ' Spire' });
    else if (p < 0.17) Object.assign(o, { kind: 'arch', scale: 0.8 + r() * 0.7, y: r() * 500 });
    else if (p < 0.25 && d > 1.8) Object.assign(o, { scale: 1.7 + r() * 0.6, mega: true });
    else if (p > 0.8) o.kind = 'void';
    if (d < 1.6 && d > 0) { o.scale = Math.min(o.scale, 0.8); o.y = Math.min(o.y, 260); if (o.kind === 'arch') o.kind = 'isle'; }
    const e = r();
    o.cache = (o.kind === 'arch' || (o.kind === 'isle' && e < 0.24)) && d > 0.5;
    o.course = o.kind === 'void' && e < 0.5;
    o.whales = o.kind === 'void' ? e > 0.72 : o.kind === 'isle' && e > 0.95;
    o.rocks = o.kind === 'void' ? 9 + Math.floor(r() * 12) : Math.floor(r() * 9);
    o.r = r();
    if (key === '0,1') Object.assign(o, { kind: 'void', runway: true, x: RW.x, y: RW.y, z: RW.z, cache: false, course: false, whales: false, rocks: 0 });
    this.infoCache.set(key, o);
    return o;
  }

  /* ---------- streaming ---------- */
  update(dt, p, instant) {
    beams.clear();
    const cx = Math.round(p.x / CELL), cz = Math.round(p.z / CELL), key = cx + ',' + cz;
    if (key !== this.key) {
      this.key = key;
      const want = [];
      for (let i = -VIEW; i <= VIEW; i++) for (let j = -VIEW; j <= VIEW; j++) {
        const d = Math.hypot(i, j); if (d > VIEW + 0.3) continue;
        if (!this.cells.has((cx + i) + ',' + (cz + j))) want.push([d, cx + i, cz + j]);
        if (d < 2.3 && G.state !== 'title' && G.save) G.save.explored[(cx + i) + ',' + (cz + j)] = 1;
      }
      for (const [k, c] of this.cells) if (Math.hypot(c.info.cx - cx, c.info.cz - cz) > VIEW + 1.2) this.unload(k);
      this.queue = want.sort((a, b) => a[0] - b[0]);
      const b = this.biome(cx, cz);
      if (G.state === 'play' && this.lastBiome !== undefined && b !== this.lastBiome) G.hud?.place(BIOMES[b].name);
      if (this.lastBiome === undefined || G.state === 'play') this.lastBiome = b;
    }
    let n = instant ? 999 : 1;
    while (n-- > 0 && this.queue.length) { const [, x, z] = this.queue.shift(); if (!this.cells.has(x + ',' + z)) this.load(x, z); }
    if (this.rocksDirty) this.rebuildRocks();

    if (--this.tick <= 0 || instant) {
      this.tick = 12;
      let bd = 1e9, bi = null;
      this.near = [];
      for (const s of this.isles) {
        const d = Math.hypot(s.pos.x - p.x, s.pos.y - p.y, s.pos.z - p.z);
        s.dist = d;
        const hi = d < 1500 + s.R * 1.2;
        if (hi !== s.hi) { s.hi = hi; s.mesh.geometry = hi ? s.arch.hi : s.arch.lo; }
        s.mesh.castShadow = d < s.R + 700;
        for (const m of s.veg) { m.visible = hi; m.castShadow = d < s.R + 420; }
        if (s.grass) s.grass.visible = G.grass !== false && d < s.R + 380;
        if (s.water) s.water.visible = d < 6200;
        if (d < 4200) this.near.push(s);
        if (d < bd) { bd = d; bi = s; }
      }
      this.nearRocks = this.rocks?.filter((k) => Math.abs(k.p.x - p.x) < 1500 && Math.abs(k.p.z - p.z) < 1500) || [];
      this.nearArches = this.arches.filter((a) => a.pos.distanceTo(p) < 2500);
      if (bi && bi !== this.birdIsle) { this.birdIsle = bi; this.birds.copy(bi.pos); this.birds.y += 90 * bi.scale; }
    }
    for (const f of this.features) f.update(dt, p);
  }

  load(cx, cz) {
    const o = this.info(cx, cz), c = { info: o, objs: [], feats: [], isle: null };
    this.cells.set(o.key, c);
    const r = rng(o.seed);
    const put = (geo, mat, x, y, z, ry, s) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); m.updateMatrixWorld(); m.matrixAutoUpdate = false;
      this.scene.add(m); c.objs.push(m); return m;
    };
    if (o.kind === 'isle' || o.kind === 'haven' || o.kind === 'spire') {
      const arch = o.kind === 'haven' ? this.havenArch : this.shapes[o.biome][o.arch];
      const mesh = put(arch.lo, this.mats[o.biome], o.x, o.y, o.z, o.rot, o.scale);
      mesh.receiveShadow = true; mesh.layers.enable(SUN_LAYER);
      const s = c.isle = { info: o, arch, shape: arch.shape, mesh, hi: false, pos: new THREE.Vector3(o.x, o.y, o.z), scale: o.scale, c: Math.cos(o.rot), s: Math.sin(o.rot), R: arch.shape.maxR * o.scale, T: (arch.shape.maxH + 4) * o.scale, B: (arch.shape.maxD + 4) * o.scale };
      if (arch.water) { s.water = put(arch.water, waterMat, o.x, o.y, o.z, o.rot, o.scale); s.water.renderOrder = 1; }
      const plant = (pk) => { const m = instanced(pk); m.position.copy(mesh.position); m.rotation.copy(mesh.rotation); m.scale.copy(mesh.scale); m.updateMatrixWorld(); m.matrixAutoUpdate = false; m.visible = false; m.receiveShadow = true; this.scene.add(m); c.objs.push(m); return m; };
      s.veg = arch.veg.map(plant); s.grass = arch.grass && plant(arch.grass);
      this.isles.push(s);
      if (o.kind === 'spire') c.feats.push(new Spire(this, s, !!G.save?.freed[o.key]));
      if (o.kind === 'haven') c.feats.push(new Dock(this, v.set(-200, 62, s.R + 90).add(s.pos), 0, 'Haven', o.key));
    }
    if (o.kind === 'arch') {
      const m = put(this.shapes[o.biome].arch, this.mats[o.biome], o.x, o.y, o.z, o.rot, o.scale);
      m.receiveShadow = true; m.castShadow = true; m.layers.enable(SUN_LAYER);
      c.arch = { pos: m.position, scale: o.scale, c: Math.cos(o.rot), s: Math.sin(o.rot) };
      this.arches.push(c.arch);
    }
    c.rocks = [];
    for (let i = 0; i < o.rocks; i++) {
      const a = r() * TAU, R = (o.kind === 'void' ? 120 : 330 * o.scale + 90) + r() * 420;
      const k = { p: new THREE.Vector3(o.x + Math.cos(a) * R, o.y + (r() - 0.6) * 330, o.z + Math.sin(a) * R), s: 8 + r() * r() * 52, ry: r() * TAU, b: o.biome };
      if (Math.abs(k.p.x - RW.x) > 210 || k.p.z < 560 || k.p.z > 2500) c.rocks.push(k); // keep the runway's approaches open
    }
    this.rocksDirty = true;
    if (o.cache && !G.save?.caches[o.key]) c.feats.push(new Cache(this, o, c));
    if (o.runway) c.feats.push(new Runway(this));
    if (o.course) c.feats.push(new Course(this, o));
    if (o.whales) c.feats.push(new Pod(this, o));
    for (const f of c.feats) this.features.add(f);

    const puffs = [], n = o.kind === 'haven' ? 0 : r() < 0.8 ? 1 + Math.floor(r() * 1.7) : 0;
    for (let i = 0; i < n; i++) {
      const s = 0.7 + r() * r() * 2, X = cx * CELL - (o.x - cx * CELL) * 1.3 + (r() - 0.5) * 700 + (i ? 500 : 0), Z = cz * CELL - (o.z - cz * CELL) * 1.3 + (r() - 0.5) * 700;
      if (Math.hypot(X, Z) < 1100 || Math.hypot(X - RW.x, Z - RW.z) < 900) continue;
      if (this.spireNear(cx, cz, X, Z, 620 + 260 * s)) continue; // keep targets visible
      puffs.push(...Clouds.make(X, lerp(-380, 980, r()), Z, s, hash2(cx, cz, 40 + i)));
    }
    this.clouds.add(o.key, puffs);
  }

  spireNear(cx, cz, x, z, r) {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const o = this.info(cx + i, cz + j); if (o.kind === 'spire' && Math.hypot(o.x - x, o.z - z) < r) return true; }
    return false;
  }

  unload(k) {
    const c = this.cells.get(k); this.cells.delete(k);
    for (const m of c.objs) this.scene.remove(m);
    for (const f of c.feats) { f.dispose(); this.features.delete(f); }
    if (c.isle) this.isles.splice(this.isles.indexOf(c.isle), 1);
    if (c.arch) this.arches.splice(this.arches.indexOf(c.arch), 1);
    this.clouds.remove(k);
    this.rocksDirty = true;
  }

  rebuildRocks() {
    this.rocksDirty = false;
    this.rocks = [];
    for (const c of this.cells.values()) this.rocks.push(...c.rocks);
    const tint = [[1.5, 1.4, 1.35], [1.9, 1.35, 1.15], [1.3, 1.6, 2], [1.75, 1.55, 1.75], [0.75, 0.62, 0.66]];
    const n = Math.min(900, this.rocks.length);
    for (let i = 0; i < n; i++) {
      const k = this.rocks[i];
      m4.compose(k.p, q.setFromAxisAngle(UP, k.ry), v.setScalar(k.s)); this.rockMesh.setMatrixAt(i, m4);
      this.rockMesh.instanceColor.setXYZ(i, ...tint[k.b]);
    }
    this.rockMesh.count = n; this.rockMesh.instanceMatrix.needsUpdate = true; this.rockMesh.instanceColor.needsUpdate = true;
  }

  /* ---------- queries ---------- */
  solid(p) {
    for (const s of this.near) {
      const dx = p.x - s.pos.x, dz = p.z - s.pos.z, y = p.y - s.pos.y;
      if (y > s.T || y < -s.B || dx * dx + dz * dz > s.R * s.R) continue;
      const x = (dx * s.c - dz * s.s) / s.scale, z = (dx * s.s + dz * s.c) / s.scale, Y = y / s.scale;
      if (s.shape.k(x, z) < 1 && Y < s.shape.top(x, z) && Y > -s.shape.bot(x, z)) return true;
    }
    for (const a of this.nearArches) if (this.archDist(a, p) < 0) return true;
    for (const k of this.nearRocks) if (k.p.distanceToSquared(p) < k.s * k.s * 0.8) return true;
    return false;
  }
  archDist(a, p) {
    const dx = p.x - a.pos.x, dz = p.z - a.pos.z, x = (dx * a.c - dz * a.s) / a.scale, z = (dx * a.s + dz * a.c) / a.scale, y = (p.y - a.pos.y) / a.scale;
    return (Math.hypot(Math.hypot(x, y) - 120, z) - 27) * a.scale;
  }
  // Pushes a sphere out of terrain. Returns penetration depth and writes the normal.
  collide(p, rad, n) {
    let deep = 0;
    for (const s of this.near) {
      const dx = p.x - s.pos.x, dz = p.z - s.pos.z, y = p.y - s.pos.y;
      if (y > s.T + rad || y < -s.B - rad || Math.hypot(dx, dz) > s.R + rad) continue;
      const x = (dx * s.c - dz * s.s) / s.scale, z = (dx * s.s + dz * s.c) / s.scale, Y = y / s.scale, R = rad / s.scale, r = Math.hypot(x, z) || 1e-3, e = s.shape.edge(x / r, z / r), k = r / e;
      if (k >= 1) continue;
      const up = s.shape.top(x, z) + R - Y, dn = Y + s.shape.bot(x, z) + R;
      if (up < 0 || dn < 0) continue;
      const side = e - r + R, m = Math.min(up, dn, side) * s.scale;
      if (m <= deep) continue;
      deep = m;
      if (up <= dn && up <= side) { s.shape.topNormal(x, z, w, 3); n.set(w.x * s.c + w.z * s.s, w.y, -w.x * s.s + w.z * s.c); }
      else if (dn <= side) n.set(dx, -s.R * 0.9, dz).normalize();
      else n.set(dx, 0, dz).normalize();
    }
    for (const a of this.nearArches) {
      const d = rad - this.archDist(a, p);
      if (d > deep) {
        deep = d; const e = 1.5;
        const g = (x, y, z) => this.archDist(a, w.set(p.x + x, p.y + y, p.z + z));
        n.set(g(e, 0, 0) - g(-e, 0, 0), g(0, e, 0) - g(0, -e, 0), g(0, 0, e) - g(0, 0, -e)).normalize();
      }
    }
    for (const k of this.nearRocks) { const d = k.s * 0.88 + rad - k.p.distanceTo(p); if (d > deep) { deep = d; n.subVectors(p, k.p).normalize(); } }
    return deep;
  }
  clear(a, b, steps = 9) { for (let i = 1; i < steps; i++) if (this.solid(v.lerpVectors(a, b, i / steps))) return false; return true; }

  // Nearest enemy spire that is still standing.
  nextSpire(p) {
    for (const k of FIRST_SPIRES) if (!G.save.freed[k]) return this.info(...k.split(',').map(Number));
    let best = null, bd = 1e12;
    const cx = Math.round(p.x / CELL), cz = Math.round(p.z / CELL);
    for (let i = -14; i <= 14; i++) for (let j = -14; j <= 14; j++) { const o = this.info(cx + i, cz + j); if (o.kind !== 'spire' || G.save.freed[o.key]) continue; const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < bd) { bd = d; best = o; } }
    return best;
  }
  nearestDock(p, max = 1e9, air = false) { let b = null; for (const d of this.docks) { if (air && d.runway) continue; const k = d.pos.distanceTo(p); if (k < max) { max = k; b = d; } } return b; }
  // Spawn point and heading for a dock, loaded or not. Flights from Haven begin on the runway.
  dockSpot(key, ring = false) {
    if (key === '0,0' && !ring) return runwaySpot();
    const o = this.info(...key.split(',').map(Number)), R = (o.kind === 'haven' ? this.havenArch : this.shapes[o.biome][2]).shape.maxR * o.scale;
    return o.kind === 'haven' ? { x: -200, y: o.y + 62, z: R + 90, yaw: Math.PI } : { x: o.x, y: o.y + 130, z: o.z + R + 110, yaw: Math.PI };
  }
}

/* ---------- features ---------- */
export class Dock {
  constructor(world, pos, yaw, name, key) {
    this.world = world; this.pos = pos.clone(); this.name = name; this.key = key;
    this.mesh = new THREE.Mesh(geoDock(), sharedHull);
    this.mesh.position.copy(pos); this.mesh.rotation.y = yaw; this.mesh.castShadow = this.mesh.receiveShadow = true;
    world.scene.add(this.mesh); world.docks.push(this);
    this.ships = [];
    for (let i = 0; i < (key === '0,0' ? 3 : 1); i++) {
      const m = new THREE.Mesh(geoAirship(), sharedHull); m.castShadow = true; world.scene.add(m);
      G.movers.add(m); this.ships.push({ m, a: rand(TAU), R: 420 + i * 170, h: 40 + i * 70, sp: (i % 2 ? -1 : 1) * rand(0.018, 0.03) });
    }
  }
  update(dt) {
    for (const s of this.ships) {
      s.a += s.sp * dt;
      s.m.position.set(this.pos.x + Math.cos(s.a) * s.R, this.pos.y + s.h + Math.sin(s.a * 5) * 6, this.pos.z + 150 + Math.sin(s.a) * s.R);
      s.m.rotation.y = -s.a + (s.sp > 0 ? Math.PI : 0);
    }
    if (this.key === '0,0') { // Haven light
      const a = G.time * 0.42, k = 0.05 + atmo.uNight.value * 1.1;
      for (const s of [-1, 1]) beams.add(v.set(0, 259.7, 0), w.set(Math.cos(a) * s, -0.02, Math.sin(a) * s), 1900, 0.014, 0.75 * k, 0.6 * k, 0.36 * k);
    }
  }
  dispose() { this.world.scene.remove(this.mesh); for (const s of this.ships) this.world.scene.remove(s.m); this.world.docks.splice(this.world.docks.indexOf(this), 1); }
}

class Cache {
  constructor(world, o, cell) {
    this.world = world; this.o = o;
    this.pos = new THREE.Vector3(o.x, o.y, o.z);
    if (o.kind === 'isle') { const s = cell.isle, a = o.r * TAU; this.pos.set(o.x + Math.cos(a) * s.R * 1.12, o.y - s.B * 0.28, o.z + Math.sin(a) * s.R * 1.12); }
    this.mesh = new THREE.Mesh(geoCache(), sharedHull); this.mesh.scale.setScalar(1.5); world.scene.add(this.mesh);
  }
  update(dt, p) {
    this.mesh.position.set(this.pos.x, this.pos.y + Math.sin(G.time * 1.3) * 3, this.pos.z); this.mesh.rotation.y += dt * 0.7;
    if (G.state !== 'play' || !G.player.alive || this.got || p.distanceTo(this.mesh.position) > 42) return;
    this.got = true; G.save.caches[this.o.key] = 1;
    const val = 70 + Math.round(this.o.r * 70);
    G.combat.drop(this.mesh.position, val, 9); G.fx.wave(this.mesh.position, 60, 0.5, [3, 1.8, 0.5]); G.audio.chime(); G.hud.note('Salvage cache found');
    this.world.scene.remove(this.mesh);
  }
  dispose() { this.world.scene.remove(this.mesh); }
}

// A run of gates. Fly them in order to refill boost and earn salvage.
export class Course {
  constructor(world, o, pts) {
    this.world = world; this.o = o; this.i = 0; this.t = 0;
    const r = rng(o.seed + 9);
    let yaw = r() * TAU, pitch = 0; const c = new THREE.Vector3(o.x, o.y, o.z), P = pts || [];
    if (!pts) for (let i = 0; i < 9; i++) { P.push({ p: c.clone(), yaw, pitch }); yaw += (r() - 0.5) * 1.1; pitch = clamp(pitch + (r() - 0.5) * 0.7, -0.45, 0.45); c.add(v.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(250)); }
    this.gates = P.map((g) => {
      const mat = hullMaterial(), m = new THREE.Mesh(geoGate(), mat);
      m.position.copy(g.p); m.rotation.set(g.pitch || 0, g.yaw, 0, 'YXZ'); world.scene.add(m);
      return { m, p: g.p, n: new THREE.Vector3(0, 0, -1).applyEuler(m.rotation), last: 0 };
    });
    this.reward = pts ? 30 : 110;
  }
  get next() { return this.gates[this.i]; }
  update(dt, p) {
    this.gates.forEach((g, i) => {
      const t = g.m.material.userData.tint.value;
      if (this.done || i < this.i) t.setRGB(0.05, 0.16, 0.15); else if (i === this.i) t.setRGB(1, 0.62, 0.16).multiplyScalar(0.9 + 0.35 * Math.sin(G.time * 6)); else t.setRGB(0.14, 0.6, 0.56);
    });
    if (this.done || G.state !== 'play') return;
    if (this.i > 0 && (this.t += dt) > 14 && !this.tutorial) { this.i = 0; this.t = 0; G.hud.note('Slipstream run lost'); }
    const g = this.next, s = v.subVectors(p, g.p).dot(g.n), rad = v.addScaledVector(g.n, -s).length();
    if (g.last * s < 0 && Math.abs(s) < 40 && Math.abs(g.last) < 40 && rad < 36) {
      this.i++; this.t = 0; G.player.energy = Math.min(G.player.maxEnergy, G.player.energy + 30); G.player.surge = 1;
      G.fx.wave(g.p, 70, 0.5, [0.6, 2.6, 2.4]); G.audio.gate(this.i);
      if (this.i >= this.gates.length) { this.done = true; G.combat.drop(v.copy(p).addScaledVector(G.player.vel, 0.5), this.reward, 9); G.hud.note('Slipstream run complete'); G.audio.chime(); this.onDone?.(); }
      else this.gates[this.i].last = 0;
    } else g.last = s;
  }
  dispose() { for (const g of this.gates) { this.world.scene.remove(g.m); g.m.material.dispose(); } }
}

class Pod {
  constructor(world, o) {
    this.world = world; this.o = o; this.a = o.r * TAU;
    this.w = [[0, 0, 1.3], [-0.16, 46, 0.85], [-0.27, -30, 0.55]].map(([a, h, s]) => { const m = new THREE.Mesh(geoWhale(), whaleMaterial); m.scale.setScalar(s * 1.6); m.castShadow = true; m.frustumCulled = false; world.scene.add(m); G.movers.add(m); return { m, a, h, s }; });
  }
  update(dt, p) {
    this.a += dt * 0.022;
    for (const k of this.w) {
      const a = this.a + k.a, R = 620 + k.h;
      k.m.position.set(this.o.x + Math.cos(a) * R, this.o.y + k.h + Math.sin(a * 3) * 90, this.o.z + Math.sin(a) * R);
      k.m.rotation.set(Math.cos(a * 3) * 0.3, -a + Math.PI, 0, 'YXZ');
    }
    const d = p.distanceTo(this.w[0].m.position);
    if (d < 900 && !this.sang && G.state === 'play') { this.sang = true; G.audio.whale(); if (!G.save.whales) G.missions.say('Ines', 'Sky whales. They keep clear of the guns, so please keep the guns clear of them.'); G.save.whales = (G.save.whales || 0) + 1; }
    if (d > 2500) this.sang = false;
  }
  dispose() { for (const k of this.w) this.world.scene.remove(k.m); }
}
