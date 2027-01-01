// Airborne enemies: wasps swarm, talons dogfight, maulers lumber and lob missiles.
import * as THREE from 'three';
import { G } from './game.js';
import { geoWasp, geoTalon, geoMauler, hullMaterial } from './models.js';
import { interceptTime } from './combat.js';
import { clamp, rand, damp, TAU } from './util.js';

const SPEC = {
  wasp: { geo: geoWasp, name: 'Wasp', hp: 34, r: 8, v: 125, turn: 2.1, dmg: 6, burst: 2, gap: 0.16, cool: [1.8, 3.2], val: 12, boom: 9, scale: 1.35, trail: 0.8 },
  talon: { geo: geoTalon, name: 'Talon', hp: 96, r: 11, v: 155, turn: 1.5, dmg: 7, burst: 5, gap: 0.1, cool: [2, 3.6], val: 30, boom: 14, scale: 1.25, trail: 1.1 },
  mauler: { geo: geoMauler, name: 'Mauler', hp: 480, r: 20, v: 66, turn: 0.6, dmg: 9, burst: 5, gap: 0.19, cool: [2.4, 4], val: 95, boom: 30, scale: 1.3, trail: 2.2, missiles: true },
};
const v = new THREE.Vector3(), w = new THREE.Vector3(), u = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), m4 = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);

class Ship {
  constructor(mgr, type, pos, o = {}) {
    const S = SPEC[type], tier = G.save?.tier || 0;
    Object.assign(this, { mgr, type, S, name: S.name, r: S.r, alive: true, state: o.engage ? 'attack' : 'patrol', t: rand(1), cool: rand(0.5, 2), burst: 0, gap: 0, mis: rand(3, 6), jink: 0, aimed: 0, probeT: rand(0.2), avoid: 0, quarry: o.quarry || null, anchor: pos.clone(), pa: rand(TAU) });
    this.hp = this.max = S.hp * (1 + tier * 0.09);
    this.pos = pos.clone(); this.dir = (o.dir || v.set(rand(-1, 1), 0, rand(-1, 1))).clone().normalize(); this.vel = this.dir.clone().multiplyScalar(S.v);
    this.up = new THREE.Vector3(0, 1, 0); this.goal = new THREE.Vector3(); this.speed = S.v; this.off = new THREE.Vector3(rand(-1, 1), rand(-0.5, 0.7), rand(-1, 1)); this.evade = new THREE.Vector3();
    this.mat = hullMaterial(); this.mesh = new THREE.Mesh(S.geo(), this.mat); this.mesh.scale.setScalar(S.scale); this.mesh.castShadow = true; mgr.scene.add(this.mesh); G.movers.add(this.mesh);
    this.rib = G.fx.rib.take(0xff3b22, S.trail);
    G.combat.targets.add(this);
  }
  hit(d, p, dir, bullet) {
    if (!this.alive) return;
    this.hp -= d; this.mat.userData.flash.value = 1; if (bullet) G.hud.hit(this.hp <= 0);
    this.quarry = null; if (this.state === 'patrol') this.mgr.alert(this.pos);
    if (this.type === 'talon' && this.jink <= 0 && Math.random() < 0.2) this.dodge();
    if (this.hp <= 0) this.die();
  }
  dodge() { this.jink = 0.9; this.evade.set(rand(-1, 1), rand(-0.7, 1), rand(-1, 1)).cross(this.dir).normalize(); }
  die() {
    this.alive = false; G.combat.targets.delete(this); G.player.kill(this);
    G.combat.drop(this.pos, this.S.val, this.type === 'mauler' ? 9 : 4);
    G.fx.explode(this.pos, this.S.boom, v.copy(this.vel).multiplyScalar(0.5)); G.audio.boom(this.pos, this.type === 'mauler' ? 1.5 : 0.8);
    if (this.type !== 'wasp' && Math.random() < 0.6) { this.dying = rand(0.8, 1.7); this.spin = rand(-6, 6); } else this.dispose();
  }
  dispose() { this.gone = true; this.mgr.scene.remove(this.mesh); this.mat.dispose(); G.fx.rib.free(this.rib); G.combat.targets.delete(this); this.alive = false; }

  update(dt) {
    const S = this.S, P = G.player;
    const f = this.mat.userData.flash; f.value = Math.max(0, f.value - dt * 8);
    if (this.dying) {
      this.dying -= dt; this.vel.y -= 60 * dt; this.pos.addScaledVector(this.vel, dt); this.mesh.position.copy(this.pos); this.mesh.rotateZ(this.spin * dt);
      G.fx.puff(this.pos, v.set(0, 6, 0), 4, 1.5, 0.14, 0.7); G.fx.glow(this.pos, this.vel, 7, 0.12, [6, 2, 0.6]);
      if (this.dying <= 0 || G.world.solid(this.pos)) { G.fx.explode(this.pos, S.boom * 1.2); G.audio.boom(this.pos, 1); this.dispose(); }
      return;
    }
    this.t -= dt;
    const T = this.quarry?.alive ? this.quarry : P;
    w.subVectors(T.pos, this.pos); const dist = w.length();
    const chasing = this.state !== 'patrol' && T.alive;
    let speed = S.v;

    if (!T.alive) this.state = 'patrol';
    if (this.state === 'patrol') {
      this.pa += dt * 0.25; this.goal.copy(this.anchor).add(v.set(Math.cos(this.pa + this.off.x) * 320, this.off.y * 90, Math.sin(this.pa + this.off.x) * 320)); speed *= 0.55;
      if (P.alive && P.pos.distanceTo(this.pos) < 1250 && G.state === 'play') this.mgr.alert(this.pos);
    } else if (this.state === 'attack') {
      const t = interceptTime(w, v.subVectors(T.vel, this.vel), 540); this.goal.copy(T.pos).addScaledVector(v, t * 0.9);
      if (this.type === 'mauler') { this.goal.copy(T.pos).addScaledVector(v.copy(w).normalize(), -520).addScaledVector(UP, 60); }
      const close = this.type === 'mauler' ? 0 : 130 + S.r * 3;
      if (dist < close || (this.t < -7 && dist < 900)) this.breakOff(T);
    } else if (this.state === 'break') {
      if (this.pos.distanceTo(this.goal) < 130 || this.t < 0) { this.state = 'attack'; this.t = rand(1); }
      speed *= 1.25;
    }
    // Keep pace with a player who is boosting away, and ease in when close behind.
    if (chasing && dist > 750) speed *= clamp(dist / 650, 1, 2.3);
    if (this.state === 'attack' && dist < 420 && this.type !== 'mauler') speed = Math.min(speed, Math.max(70, T.vel.length() * 0.9 + 25));

    v.subVectors(this.goal, this.pos).normalize();
    // Dodge when the player's guns settle on us.
    if (this.type !== 'mauler' && dist < 900 && P.alive) { u.copy(w).negate().normalize(); this.aimed = P.aim.dot(u) > 0.9985 ? this.aimed + dt : Math.max(0, this.aimed - dt); if (this.aimed > (this.type === 'wasp' ? 1.1 : 0.65) && this.jink <= 0) { this.aimed = -0.8; this.dodge(); } }
    if (this.jink > 0) { this.jink -= dt; v.addScaledVector(this.evade, 1.5).normalize(); }
    for (const o of this.mgr.list) if (o !== this && o.alive) { u.subVectors(this.pos, o.pos); const d = u.length(); if (d < 62) v.addScaledVector(u, (62 - d) / 62 / Math.max(d, 1)); }
    if ((this.probeT -= dt) < 0) {
      this.probeT = 0.16; this.avoid = 0;
      for (const k of [50, 120, 210]) { u.copy(this.pos).addScaledVector(this.dir, k); const c = G.world.collide(u, 32, X); if (c > 0) { this.avoid = 1; this.an = (this.an || new THREE.Vector3()).copy(X); break; } }
      if (!this.avoid) for (const b of G.combat.blocks) if (b.test(u.copy(this.pos).addScaledVector(this.dir, 130), 26)) { this.avoid = 1; this.an = (this.an || new THREE.Vector3()).copy(UP); }
    }
    if (this.avoid) v.addScaledVector(this.an, 2.4).addScaledVector(UP, 0.5);
    if (this.pos.y < -480) v.y += 1.2;
    v.normalize();

    const ang = this.dir.angleTo(v), turn = S.turn * (this.avoid || this.jink > 0 ? 1.7 : 1), k = Math.min(1, (turn * dt) / (ang + 1e-4));
    u.copy(this.dir); this.dir.lerp(v, k).normalize(); u.subVectors(this.dir, u).divideScalar(Math.max(dt, 1e-3)); // turn rate vector
    this.speed = damp(this.speed, speed, 1.6, dt);
    this.vel.copy(this.dir).multiplyScalar(this.speed); if (this.jink > 0) this.vel.addScaledVector(this.evade, 62);
    this.pos.addScaledVector(this.vel, dt);
    if (G.world.collide(this.pos, 7, X) > 0) { this.pos.addScaledVector(X, 5); this.dir.addScaledVector(X, 0.6).normalize(); if (this.type === 'wasp') this.hit(999); if (!this.alive) return; }
    v.copy(UP).addScaledVector(u, this.type === 'mauler' ? 0.3 : 0.85).normalize(); this.up.lerp(v, 1 - Math.exp(-dt * 5)).normalize();
    Z.copy(this.dir).negate(); X.crossVectors(this.up, Z).normalize(); Y.crossVectors(Z, X); m4.makeBasis(X, Y, Z);
    this.mesh.quaternion.setFromRotationMatrix(m4); if (this.jink > 0 && this.type === 'talon') this.mesh.rotateZ((this.jink / 0.9) * TAU);
    this.mesh.position.copy(this.pos);
    v.copy(this.dir).multiplyScalar(-S.r * 0.9).add(this.pos); G.fx.rib.push(this.rib, v, dt);
    if (this.hp < this.max * 0.45 && Math.random() < dt * 20) G.fx.puff(this.pos, v.copy(this.vel).multiplyScalar(0.2), 3, 1.1, 0.18, 0.6);

    /* guns */
    if (!chasing || G.state !== 'play') return;
    if (this.burst > 0) {
      if ((this.gap -= dt) < 0) {
        this.gap = S.gap; this.burst--;
        const t = interceptTime(w.subVectors(T.pos, this.pos), v.subVectors(T.vel, this.vel), 540);
        w.addScaledVector(v, t * rand(0.8, 1.02)).normalize(); if (w.dot(this.dir) < (this.type === 'mauler' ? -0.4 : 0.9)) { this.burst = 0; }
        w.x += rand(-1, 1) * 0.017; w.y += rand(-1, 1) * 0.017; w.z += rand(-1, 1) * 0.017; w.normalize();
        u.copy(this.pos).addScaledVector(w, S.r + 3);
        G.combat.fire(u, w, 540, S.dmg * (1 + (G.save.tier || 0) * 0.05), true, { life: 2, inherit: v.copy(this.vel).multiplyScalar(0.25) }); G.fx.glow(u, this.vel, 5, 0.07, [7, 2, 0.8]); G.audio.shot(u, true);
      }
      if (!this.burst) this.mgr.tokens = Math.max(0, this.mgr.tokens - 1);
    } else if ((this.cool -= dt) < 0 && dist < 820) {
      const need = this.type === 'mauler' ? -0.4 : 0.965;
      if (w.normalize().dot(this.dir) > need && this.mgr.tokens < 2 + Math.min(2, G.save.tier >> 1)) {
        // Hold back a little when the player cannot see the shooter.
        const seen = P.fwd.dot(u.copy(w).negate()) > 0.35; this.cool = rand(...S.cool) * (seen ? 1 : 1.7);
        if (G.world.clear(this.pos.clone(), T.pos, 6)) { this.burst = S.burst; this.mgr.tokens++; this.mgr.tokT = 1.5; }
      }
    }
    if (S.missiles && (this.mis -= dt) < 0 && dist < 1300 && T === P) { this.mis = rand(7, 10); G.combat.launch(v.copy(this.pos).addScaledVector(UP, 8), w.set(rand(-0.4, 0.4), 1, rand(-0.4, 0.4)).addScaledVector(this.dir, 1), this.vel, P, true, { dmg: 16, speed: 265, turn: 1.15, life: 8 }); G.audio.launch(this.pos); }
  }

  // Loop round to a spot the player is likely to be looking at, so fights stay on screen.
  breakOff(T) {
    this.state = 'break'; this.t = rand(2, 3.4);
    const s = Math.random() < 0.5 ? -1 : 1;
    if (Math.random() < 0.78) this.goal.copy(T.pos).addScaledVector(G.player.fwd, rand(480, 820)).addScaledVector(G.player.right, s * rand(140, 420)).addScaledVector(UP, rand(-60, 190));
    else this.goal.copy(this.pos).addScaledVector(this.dir, 520).addScaledVector(UP, rand(-100, 220));
    if (T.vel) this.goal.addScaledVector(T.vel, 1.5);
  }
}

export class Enemies {
  constructor(scene) { this.scene = scene; this.list = []; this.tokens = 0; this.tokT = 0; }
  squad(types, at, o = {}) {
    return types.map((t, i) => { const s = new Ship(this, t, v.copy(at).add(w.set((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 46, (i % 3) * 20 - 20, i * 24)).clone(), o); this.list.push(s); return s; });
  }
  alert(p) { let first = false; for (const s of this.list) if (s.state === 'patrol' && s.pos.distanceTo(p) < 900) { s.state = 'attack'; s.t = rand(2); first = true; } if (first) { G.audio.alert(); } }
  get hot() { let n = 0; for (const s of this.list) if (s.alive && s.state !== 'patrol' && s.pos.distanceTo(G.player.pos) < 1900) n++; return n; }
  clear() { for (const s of this.list) s.dispose(); this.list = []; this.tokens = 0; }
  update(dt) {
    if ((this.tokT -= dt) < 0) this.tokens = 0; // safety: a shooter may die mid-burst
    for (const s of this.list) { s.update(dt); if (!s.gone && !s.dying && s.pos.distanceTo(G.player.pos) > 5200) s.dispose(); }
    this.list = this.list.filter((s) => !s.gone);
  }
}
