// Striders: four-legged guns that walk the spire islands. The body glides along a path and each
// foot stays planted until it is left behind, then steps ahead. Knees are solved by IK.
import * as THREE from 'three';
import { G } from './game.js';
import { Turret } from './turret.js';
import { hullMaterial } from './models.js';
import { boneMatrix, twoBone } from './ik.js';
import { loft, greeble, lathe, panels } from './procgen.js';
import { Build, GEO, TAU, damp, rng } from './util.js';

const L1 = 13, L2 = 17, RIDE = 13, REACH = 15, HIP = 5.2, STEP = 0.34;
const DARK = 0x2c2f3c, MID = 0x474b5c, TRIM = 0x8c2f3a, STEEL = 0x6a7082;
const v = new THREE.Vector3(), w = new THREE.Vector3(), n = new THREE.Vector3(), K = new THREE.Vector3(), E = new THREE.Vector3(), H = new THREE.Vector3(), pole = new THREE.Vector3(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
let parts = null;
const build = () => (parts ??= (() => {
  const b = new Build(), hull = loft([[-6.5, 1.6, 1, 0, 4], [-4, 4.2, 2.2, 0.2, 4.5], [3, 4.6, 2.6, 0.3, 4.5], [6.4, 2.6, 1.6, 0.4, 4]], { seg: 20, steps: 3 });
  b.add(hull, { smooth: true, paint: panels([DARK, 0x343846], { size: 1.8, seed: 11, vary: 0.24, rule: (x, y, z) => (z < -5 ? TRIM : undefined) }) }); greeble(b, hull, rng(9), { n: 26, size: 0.9, lights: 5, cols: [MID, STEEL, 0x1a1d25] });
  for (let i = 0; i < 4; i++) { const a = (i + 0.5) * (TAU / 4); b.add(GEO.ico1, { p: [Math.sin(a) * HIP, 0, Math.cos(a) * HIP], s: 1.9, c: STEEL, smooth: true }); }
  const up = new Build().add(loft([[0, 1.1, 1.1, 0, 3], [2, 1.5, 1.3, 0, 4], [9, 1, 1, 0, 4], [L1, 0.8, 0.8, 0, 2.4]], { seg: 12, steps: 3 }), { smooth: true, c: MID }).add(loft([[2.4, 1.1, 0.5, 1.4, 4], [8.6, 0.8, 0.4, 1, 4]], { seg: 10, steps: 1 }), { smooth: true, c: TRIM }).add(GEO.ico1, { p: [0, 0, L1], s: 1.25, c: STEEL, smooth: true }).add(GEO.cyl6, { p: [0, -1.5, 6], r: [Math.PI / 2, 0, 0], s: [0.28, 9, 0.28], c: STEEL }).done();
  const lo = new Build().add(loft([[0, 0.8, 0.8, 0, 2.6], [3, 1.15, 1, 0, 4], [11, 0.62, 0.62, 0, 3], [L2, 0.3, 0.3]], { seg: 12, steps: 3 }), { smooth: true, c: DARK }).add(lathe([[0.36, 3.2], [0.36, 10]], 8), { p: [0, 1.1, 0], c: STEEL, smooth: true }).done();
  const ft = new Build().add(lathe([[2.3, 0], [2.1, 0.5], [0.9, 1.4], [0.5, 2.4]], 8), { r: [-Math.PI / 2, 0, 0], c: STEEL }).done();
  return { body: b.done(), up, lo, ft };
})());

export class Strider extends Turret {
  constructor(spire, a, radius) {
    const body = new THREE.Group(); spire.scene.add(body);
    super(body, v.set(0, -5.4, 0), { scale: 0.95, hp: 190, name: 'Strider', range: 1150 });
    Object.assign(this, { spire, body, a, radius, sp: 7, val: 34, r: 11, h: a, t: 0, dirn: 1 }); this.base.visible = false;
    const P = build(); this.shell = new THREE.Mesh(P.body, this.mat); this.shell.castShadow = true; body.add(this.shell);
    this.legs = [P.up, P.lo, P.ft].map((g) => { const m = new THREE.InstancedMesh(g.clone(), this.mat, 4); m.frustumCulled = false; m.castShadow = true; spire.scene.add(m); return m; });
    this.feet = Array.from({ length: 4 }, (_, i) => ({ p: new THREE.Vector3(), from: new THREE.Vector3(), to: new THREE.Vector3(), k: 1, ang: (i + 0.5) * (TAU / 4) }));
    this.walk(0); for (const f of this.feet) { this.home(f, f.p, 0); f.from.copy(f.p); f.to.copy(f.p); } this.walk(0); this.pose(0); G.movers.add(this.shell, this.head, ...this.legs);
  }
  // Ground under a world position, from the same height function the island mesh uses.
  ground(x, z) { const s = this.spire.isle, dx = x - s.pos.x, dz = z - s.pos.z; return s.pos.y + s.shape.top((dx * s.c - dz * s.s) / s.scale, (dx * s.s + dz * s.c) / s.scale) * s.scale; }
  home(f, out, lead) { const a = f.ang + this.h; out.set(this.body.position.x + Math.sin(a) * REACH, 0, this.body.position.z + Math.cos(a) * REACH); out.x += -Math.sin(this.h) * lead; out.z += -Math.cos(this.h) * lead; out.y = this.ground(out.x, out.z); return out; }
  walk(dt) {
    const s = this.spire.isle, b = this.body.position; this.a += (this.dirn * this.sp * dt) / this.radius; v.set(s.pos.x + Math.cos(this.a) * this.radius, 0, s.pos.z + Math.sin(this.a) * this.radius);
    this.h = Math.atan2(Math.sin(this.a) * this.dirn, -Math.cos(this.a) * this.dirn); // face along the path
    const y = this.feet ? this.feet.reduce((t, f) => t + f.p.y, 0) / 4 : this.ground(v.x, v.z), g = this.ground(v.x, v.z) + RIDE * 0.55; v.y = Math.max(y + RIDE, g); b.x = v.x; b.z = v.z; b.y = dt ? damp(b.y, v.y, 5, dt) : v.y;
    if (dt && Math.abs(this.ground(v.x - Math.sin(this.h) * 26, v.z - Math.cos(this.h) * 26) - this.ground(v.x, v.z)) > 24 && (this.turnT = (this.turnT || 0) - dt) < 0) { this.dirn *= -1; this.turnT = 6; }
  }
  pose(dt) {
    const F = this.feet, B = this.body; this.t += dt;
    // Opposite corners step together, and a pair waits for the other to land.
    for (let i = 0; i < 4; i++) {
      const f = F[i]; if (f.k < 1) { f.k = Math.min(1, f.k + dt / STEP); const k = f.k * f.k * (3 - 2 * f.k); f.p.lerpVectors(f.from, f.to, k); f.p.y += Math.sin(k * Math.PI) * 5; if (f.k === 1 && B.position.distanceTo(G.player.pos) < 700) G.fx.puff(f.p, v.set(0, 3, 0), 2, 0.9, 0.5, 0.35); continue; }
      if (F[(i + 1) % 4].k < 1 || F[(i + 3) % 4].k < 1) continue; this.home(f, v, 0); if (Math.hypot(v.x - f.p.x, v.z - f.p.z) > 5.5) { f.from.copy(f.p); this.home(f, f.to, this.sp * STEP + 5); f.k = 0; }
    }
    // Lean the body with the ground under its feet.
    v.subVectors(F[0].p, F[2].p); w.subVectors(F[1].p, F[3].p); n.crossVectors(v, w).normalize(); if (n.y < 0) n.negate(); n.lerp(UP, 0.45).normalize();
    q.setFromUnitVectors(UP, n).multiply(Q2.setFromAxisAngle(UP, this.h)); B.quaternion.slerp(q, dt ? 1 - Math.exp(-dt * 4) : 1); B.updateMatrixWorld(true);
    for (let i = 0; i < 4; i++) {
      const f = F[i]; H.set(Math.sin(f.ang) * HIP, 0, Math.cos(f.ang) * HIP).applyMatrix4(B.matrixWorld); v.copy(f.p); v.y += 1.2; pole.subVectors(H, B.position).normalize().addScaledVector(UP, 1.5); twoBone(H, v, pole, L1, L2, K, E);
      this.legs[0].setMatrixAt(i, boneMatrix(m4, H, K, UP)); this.legs[1].setMatrixAt(i, boneMatrix(m4, K, E, UP)); this.legs[2].setMatrixAt(i, m4.makeTranslation(f.p.x, f.p.y, f.p.z));
    }
    for (const l of this.legs) l.instanceMatrix.needsUpdate = true;
  }
  update(dt) {
    const far = this.body.position.distanceTo(G.player.pos) > 2600;
    if (this.alive) { if (!far) { v.copy(this.body.position); this.walk(dt); if (dt > 0) this.vel.subVectors(this.body.position, v).divideScalar(dt); this.pose(dt); } }
    else if (this.drop > 0) { this.drop -= dt; this.body.position.y = Math.max(this.body.position.y - 26 * dt, this.ground(this.body.position.x, this.body.position.z) + 2.4); this.body.rotateZ(dt * 0.35); for (const f of this.feet) f.k = 1; this.pose2(); }
    super.update(dt, true);
  }
  pose2() { const B = this.body; B.updateMatrixWorld(true); for (let i = 0; i < 4; i++) { const f = this.feet[i]; H.set(Math.sin(f.ang) * HIP, 0, Math.cos(f.ang) * HIP).applyMatrix4(B.matrixWorld); v.copy(f.p); v.y += 1.2; pole.subVectors(H, B.position).normalize().addScaledVector(UP, 1.5); twoBone(H, v, pole, L1, L2, K, E); this.legs[0].setMatrixAt(i, boneMatrix(m4, H, K, UP)); this.legs[1].setMatrixAt(i, boneMatrix(m4, K, E, UP)); } for (const l of this.legs) l.instanceMatrix.needsUpdate = true; }
  die(reward) { super.die(reward); this.drop = 1.1; this.vel.set(0, 0, 0); }
  dispose() { const s = this.spire.scene; s.remove(this.body, ...this.legs); this.legs.forEach((l) => l.dispose()); this.mat.dispose(); }
}
const Q2 = new THREE.Quaternion();
