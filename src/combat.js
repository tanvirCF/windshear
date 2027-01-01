// Projectiles, homing missiles, salvage shards and everything that can be shot.
import * as THREE from 'three';
import { G } from './game.js';
import { worldMat } from './atmosphere.js';
import { Build, GEO, clamp, rand, TAU } from './util.js';

const v = new THREE.Vector3(), w = new THREE.Vector3(), d = new THREE.Vector3(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), s3 = new THREE.Vector3(), FWD = new THREE.Vector3(0, 0, -1), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const MAXB = 420, MAXM = 44, MAXS = 130;

// Closest distance squared from point c to the segment a..a+d; sets hitT along it.
let hitT = 0;
function segDist2(a, dir, c) {
  const L = dir.lengthSq() || 1e-6;
  hitT = clamp(((c.x - a.x) * dir.x + (c.y - a.y) * dir.y + (c.z - a.z) * dir.z) / L, 0, 1);
  const x = a.x + dir.x * hitT - c.x, y = a.y + dir.y * hitT - c.y, z = a.z + dir.z * hitT - c.z;
  return x * x + y * y + z * z;
}

// Time for a shot of speed s to meet a target at relative position r with relative velocity u.
export function interceptTime(r, u, s) {
  const a = u.lengthSq() - s * s, b = 2 * r.dot(u), c = r.lengthSq();
  if (Math.abs(a) < 1) return c / Math.max(1, -b);
  const D = b * b - 4 * a * c; if (D < 0) return r.length() / s;
  const t1 = (-b - Math.sqrt(D)) / (2 * a), t2 = (-b + Math.sqrt(D)) / (2 * a), t = Math.min(t1 > 0 ? t1 : 1e9, t2 > 0 ? t2 : 1e9);
  return t > 1e8 ? r.length() / s : t;
}

export class Combat {
  constructor(scene) {
    this.targets = new Set(); // things the player can damage
    this.allies = new Set();  // things enemies can damage besides the player
    this.blocks = new Set();  // solid moving hulls: { test(p, r) -> normal or null }

    const bolt = new THREE.CylinderGeometry(0.5, 0.5, 1, 5, 1).rotateX(Math.PI / 2);
    this.bm = new THREE.InstancedMesh(bolt, worldMat(new THREE.MeshBasicMaterial({ color: 0xffffff }), 'bolt'), MAXB);
    this.bm.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAXB * 3), 3);
    this.b = Array.from({ length: MAXB }, () => ({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, dmg: 0, foe: false, len: 1, wd: 1, q: new THREE.Quaternion() }));
    this.bi = 0;

    const mb = new Build().add(GEO.cyl6, { r: [Math.PI / 2, 0, 0], s: [0.45, 3.6, 0.45], c: 0xefe6d2 }).add(GEO.cone6, { p: [0, 0, -2.4], r: [-Math.PI / 2, 0, 0], s: [0.45, 1.3, 0.45], c: 0xd9603f });
    for (let i = 0; i < 4; i++) mb.add(GEO.box, { p: [Math.cos(i * TAU / 4) * 0.8, Math.sin(i * TAU / 4) * 0.8, 1.4], r: [0, 0, i * TAU / 4], s: [1, 0.1, 1], c: 0x54483f });
    this.mm = new THREE.InstancedMesh(mb.done(), G.hull, MAXM);
    this.m = Array.from({ length: MAXM }, () => ({ on: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), dir: new THREE.Vector3(), r: 9, rib: null }));

    this.sm = new THREE.InstancedMesh(new Build().add(GEO.octa, { s: [1, 1.5, 1], c: 0xffb640, g: 2.6 }).done(), G.hull, MAXS);
    this.s = Array.from({ length: MAXS }, () => ({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, val: 0, t: 0 }));
    this.si = 0;
    for (const [mesh, n] of [[this.bm, MAXB], [this.mm, MAXM], [this.sm, MAXS]]) { mesh.frustumCulled = false; for (let i = 0; i < n; i++) mesh.setMatrixAt(i, ZERO); scene.add(mesh); }
    G.movers.add(this.mm, this.sm);
  }

  clear() {
    for (const b of this.b) b.on = false;
    for (const m of this.m) if (m.on) this.killMissile(m, false);
    for (const s of this.s) s.on = false;
    for (const [mesh, n] of [[this.bm, MAXB], [this.mm, MAXM], [this.sm, MAXS]]) for (let i = 0; i < n; i++) mesh.setMatrixAt(i, ZERO);
  }

  fire(p, dir, speed, dmg, foe, { inherit, life = 1.2, color = foe ? [9, 1.7, 0.9] : [2.2, 7.5, 6.8], len = foe ? 13 : 24, wd = foe ? 1.5 : 0.75, src } = {}) {
    const i = (this.bi = (this.bi + 1) % MAXB), b = this.b[i];
    b.on = true; b.p.copy(p); b.v.copy(dir).multiplyScalar(speed); if (inherit) b.v.add(inherit);
    b.life = life; b.dmg = dmg; b.foe = foe; b.len = len; b.wd = wd; b.src = src; b.age = 0;
    b.q.setFromUnitVectors(FWD, d.copy(b.v).normalize());
    this.bm.instanceColor.setXYZ(i, ...color); this.bm.instanceColor.needsUpdate = true;
  }

  launch(p, dir, vel, target, foe, { dmg = 70, speed = 430, turn = 2.6, life = 6 } = {}) {
    const m = this.m.find((x) => !x.on); if (!m) return null;
    Object.assign(m, { on: true, target, foe, dmg, max: speed, speed: vel.length() + 40, turn, life, age: 0, hp: 1, alive: true, lost: false, name: 'Missile', isMissile: true });
    m.pos.copy(p); m.dir.copy(dir).normalize(); m.vel.copy(vel);
    m.rib = G.fx.rib.take(foe ? 0xff5533 : 0xbff4ff, 1.2);
    if (foe) { m.hit = () => this.killMissile(m, true); this.targets.add(m); }
    return m;
  }
  killMissile(m, boom) {
    if (!m.on) return;
    m.on = false; m.alive = false; G.fx.rib.free(m.rib); m.rib = null; this.targets.delete(m);
    if (boom) { G.fx.explode(m.pos, 7); G.audio.boom(m.pos, 0.5); }
  }

  drop(p, value, n = 5) {
    for (let i = 0; i < n; i++) {
      const s = this.s[this.si = (this.si + 1) % MAXS];
      Object.assign(s, { on: true, life: 26, val: Math.max(1, Math.round(value / n)), t: rand(9) });
      s.p.copy(p); s.v.set(rand(-1, 1), rand(-0.2, 1), rand(-1, 1)).multiplyScalar(46);
    }
  }

  // Damage in a sphere. Used by missiles and the pulse.
  blast(p, r, dmg, from) {
    for (const t of [...this.targets]) { const k = t.pos.distanceTo(p) - t.r; if (k < r && t.alive) t.hit(dmg * (1 - 0.5 * Math.max(0, k) / r), t.pos, from); }
  }

  update(dt) {
    const P = G.player, W = G.world;
    /* bolts */
    for (let i = 0; i < MAXB; i++) {
      const b = this.b[i];
      if (!b.on) continue;
      b.life -= dt; b.age += dt;
      d.copy(b.v).multiplyScalar(dt);
      let dead = b.life <= 0;
      if (!dead && !b.foe) {
        let best = 2, hit = null;
        for (const t of this.targets) {
          const R = t.r * (t.r < 16 ? 1.35 : 1) + 1.5;
          if (Math.abs(t.pos.x - b.p.x) > R + 60) continue;
          // Work in the target's frame so fast crossings still register.
          w.copy(d); if (t.vel) w.addScaledVector(t.vel, -dt);
          if (segDist2(b.p, w, t.pos) < R * R && hitT < best) { best = hitT; hit = t; }
        }
        if (hit) {
          v.copy(b.p).addScaledVector(d, best);
          G.fx.spark(v, w.copy(b.v).normalize().negate(), hit.shielded?.() ? [1.5, 4, 7] : [6, 3.4, 1.2], 6);
          hit.hit(b.dmg, v, w, true); dead = true;
        }
      } else if (!dead) {
        if (P.alive) {
          w.copy(d).addScaledVector(P.vel, -dt);
          if (segDist2(b.p, w, P.pos) < 30) { dead = true; if (!P.rolling) P.hurt(b.dmg, b.v); else G.hud.note('Evaded'); }
          else if (!b.near && hitT < 1 && segDist2(b.p, w, P.pos) < 900) { b.near = true; G.audio.whizz(); }
        }
        for (const t of this.allies) if (!dead && segDist2(b.p, d, t.pos) < t.r * t.r) { t.hit(b.dmg); G.fx.spark(b.p, w.copy(b.v).normalize().negate(), [6, 3, 1], 4); dead = true; }
      }
      if (!dead) {
        b.p.add(d);
        for (const h of this.blocks) if (b.src !== h && h.test(b.p, 0)) { dead = true; G.fx.spark(b.p, w.copy(b.v).normalize().negate(), [3, 2, 1.2], 4, 60); break; }
        if (!dead && W.solid(b.p)) { dead = true; G.fx.spark(b.p, w.set(0, 1, 0), b.foe ? [5, 1.5, 0.7] : [2, 4, 3.6], 5, 60); G.fx.puff(b.p, w.set(0, 10, 0), 2.5, 0.8, 0.5, 0.5); }
      }
      if (dead) { b.on = false; b.near = false; this.bm.setMatrixAt(i, ZERO); continue; }
      const L = Math.min(b.len, b.age * b.v.length() + 1);
      m4.compose(b.p, b.q, s3.set(b.wd, b.wd, L)); this.bm.setMatrixAt(i, m4);
    }
    this.bm.instanceMatrix.needsUpdate = true;

    /* missiles */
    let incoming = 1e9;
    for (let i = 0; i < MAXM; i++) {
      const m = this.m[i];
      if (!m.on) { this.mm.setMatrixAt(i, ZERO); continue; }
      m.life -= dt; m.age += dt;
      const t = m.target;
      if (t && (t.alive === false)) m.target = m.foe ? null : this.nearest(m.pos, 700);
      if (m.target && !m.lost && m.age > 0.22) {
        v.subVectors(m.target.pos, m.pos); const dist = v.length();
        if (m.target.vel) v.addScaledVector(m.target.vel, Math.min(1.2, dist / m.speed) * 0.85);
        v.normalize();
        const ang = m.dir.angleTo(v); if (ang > 0.001) m.dir.lerp(v, Math.min(1, (m.turn * dt) / ang)).normalize();
        if (m.foe && m.target === P) {
          incoming = Math.min(incoming, dist);
          if (P.rolling && dist < 330) { m.lost = true; G.hud.note('Missile shaken'); }
        }
      }
      m.speed = Math.min(m.max, m.speed + 420 * dt);
      m.vel.copy(m.dir).multiplyScalar(m.speed);
      m.pos.addScaledVector(m.vel, dt);
      w.copy(m.dir).multiplyScalar(-2.4).add(m.pos);
      G.fx.rib.push(m.rib, w, dt);
      if (Math.random() < dt * 46) G.fx.puff(w, v.copy(m.vel).multiplyScalar(0.12), 1.6, 1.1, 0.95, 0.42);
      G.fx.glow(w, v.copy(m.vel).multiplyScalar(0.8), 2.6, 0.08, m.foe ? [7, 2, 0.8] : [3, 5, 6]);
      let boom = m.life <= 0 || W.solid(m.pos);
      if (!boom) for (const h of this.blocks) if (m.age > 0.5 && h.test(m.pos, 1)) boom = true;
      if (m.foe) { if (P.alive && m.pos.distanceTo(P.pos) < 11) { if (!P.rolling) P.hurt(m.dmg, m.vel); boom = true; } }
      else for (const x of this.targets) if (x.alive && m.pos.distanceTo(x.pos) < x.r + 9) { boom = true; break; }
      if (boom) { this.killMissile(m, true); if (!m.foe) this.blast(m.pos, 26, m.dmg, m.dir); this.mm.setMatrixAt(i, ZERO); continue; }
      m4.compose(m.pos, q.setFromUnitVectors(FWD, m.dir), s3.setScalar(1.4)); this.mm.setMatrixAt(i, m4);
    }
    this.mm.instanceMatrix.needsUpdate = true;
    this.incoming = incoming;

    /* salvage */
    for (let i = 0; i < MAXS; i++) {
      const s = this.s[i]; if (!s.on) continue;
      s.life -= dt; s.t += dt;
      v.subVectors(P.pos, s.p); const dist = v.length();
      if (P.alive && dist < 14) { s.on = false; this.sm.setMatrixAt(i, ZERO); G.save.salvage += s.val; G.hud.gain(s.val); G.audio.pickup(); continue; }
      if (P.alive && dist < 520 && s.life < 25.5) { v.multiplyScalar((P.vel.length() + 260) / dist); s.v.lerp(v, 1 - Math.exp(-dt * 4.5)); } else s.v.multiplyScalar(Math.exp(-dt * 1.4));
      s.p.addScaledVector(s.v, dt);
      if (s.life <= 0) { s.on = false; this.sm.setMatrixAt(i, ZERO); continue; }
      m4.compose(s.p, q.setFromAxisAngle(w.set(0, 1, 0), s.t * 3), v.setScalar(2.1 * Math.min(1, s.life))); this.sm.setMatrixAt(i, m4);
    }
    this.sm.instanceMatrix.needsUpdate = true;
  }

  nearest(p, max) {
    let best = null, bd = max;
    for (const t of this.targets) { if (!t.alive || t.isMissile || t.shielded?.()) continue; const k = t.pos.distanceTo(p); if (k < bd) { bd = k; best = t; } }
    return best;
  }
}
