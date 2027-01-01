// The player's ship: flight model, weapons, shields. The mouse moves an aim point
// that stays fixed in the world while the nose swings round to meet it.
import * as THREE from 'three';
import { G } from './game.js';
import { interceptTime } from './combat.js';
import { SEA_Y } from './atmosphere.js';
import { GEAR } from './runway.js';
import { clamp, damp, lerp, rand, sat, smooth, wrapAngle, TAU } from './util.js';

const v = new THREE.Vector3(), w = new THREE.Vector3(), n = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), e = new THREE.Euler(0, 0, 0, 'YXZ');
const GUN_SPEED = 1450, LIFT_OFF = 66; // m/s

export class Player {
  constructor(camera) {
    this.cam = camera; this.pos = new THREE.Vector3(0, 300, 1300); this.vel = new THREE.Vector3(); this.fwd = new THREE.Vector3(0, 0, -1); this.right = new THREE.Vector3(1, 0, 0); this.aim = new THREE.Vector3(0, 0, -1);
    this.acc = new THREE.Vector3(); this.r = 5; this.alive = true; this.name = 'You'; this.locks = []; this.queue = [];
    this.reset();
  }
  stats() {
    const u = G.save.up;
    this.dmg = 10 + u.guns * 3; this.heatPer = 2.3 - u.guns * 0.22;
    this.maxMis = 6 + u.missiles * 2; this.maxLock = 3 + u.missiles; this.misReload = 6.5 - u.missiles * 0.8;
    this.maxShield = 100 + u.shield * 30; this.regen = 17 + u.shield * 5;
    this.maxHull = 100 + u.hull * 30;
    this.cruise = 150 + u.engine * 11; this.boostV = 335 + u.engine * 24; this.maxEnergy = 100 + u.engine * 18;
  }
  reset() {
    if (G.save) this.stats();
    Object.assign(this, { yaw: 0, pitch: 0, aimYaw: 0, aimPitch: 0, yawV: 0, pitchV: 0, spin: 0, braking: false, camD: 0, roll: 0, rollV: 0, strafe: 0, throttle: 0.65, energy: this.maxEnergy || 100, heat: 0, hot: 0, shield: this.maxShield || 100, hull: this.maxHull || 100, mis: this.maxMis || 6, misT: 0, pulse: 0, gunT: 0, gunSide: 1, sinceHurt: 9, rollT: 0, rollDir: 1, rollCd: 0, shake: 0, hurtFx: 0, shieldFx: 0, surge: 0, alive: true, lockT: 0, locking: false, boost: 0, queueT: 0, recoil: [0, 0], combo: 0, focus: null, coolDelay: 0 });
    Object.assign(this, { grounded: false, gear: 0, sink: 0, sinkV: 0, airT: 9, autoK: 0, autoT: 0, autoCd: 1, pulseAt: -9 }); this.auto = null;
    this.locks.length = 0; this.queue.length = 0; this.vel.set(0, 0, 0);
  }
  place(s) { this.pos.set(s.x, s.y, s.z); this.yaw = this.aimYaw = s.yaw; this.pitch = this.aimPitch = 0; this.cy = this.yaw; this.cp = 0; this.vectors(); this.grounded = !!s.ground; this.gear = s.ground ? 1 : 0; this.sink = this.sinkV = 0; this.auto = null; if (s.ground) { this.deckY = s.y - GEAR; this.throttle = 0; this.vel.set(0, 0, 0); } else this.vel.copy(this.fwd).multiplyScalar(60); }
  refit() { this.stats(); this.shield = this.maxShield; this.hull = this.maxHull; this.mis = this.maxMis; this.energy = this.maxEnergy; this.heat = 0; }
  vectors() {
    this.fwd.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    this.right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    this.aim.set(-Math.sin(this.aimYaw) * Math.cos(this.aimPitch), Math.sin(this.aimPitch), -Math.cos(this.aimYaw) * Math.cos(this.aimPitch));
  }
  get rolling() { return this.rollT > 0.18; }

  hurt(d, dir) {
    if (!this.alive || G.god) return;
    this.sinceHurt = 0;
    const s = Math.min(this.shield, d); this.shield -= s; d -= s;
    if (s > 0) { this.shieldFx = Math.min(1, this.shieldFx + 0.5); G.audio.shieldHit(); if (this.shield <= 0) { G.audio.shieldDown(); G.hud.note('Shield down', true); } }
    if (d > 0) { this.hull -= d; this.hurtFx = Math.min(1, this.hurtFx + 0.3 + d * 0.025); G.audio.hullHit(); }
    this.shake = Math.min(1.5, this.shake + 0.14 + (s + d) * 0.018);
    if (dir) G.hud.hurtFrom(v.copy(dir).normalize().negate());
    if (this.hull <= 0) this.die();
  }
  die() {
    this.hull = 0; this.alive = false; this.shake = 2;
    G.fx.explode(v.copy(this.pos).addScaledVector(this.fwd, this.chase ? 0 : 14), this.chase ? 16 : 24, this.vel); G.audio.boom(this.pos, 2.2); G.onDeath();
  }
  kill(t) {
    if (t.isMissile) return;
    const val = t.val || t.S?.val || 10;
    G.save.kills++; this.pulse = Math.min(1, this.pulse + clamp(val / 190, 0.07, 0.4)); G.hud.killed(t); G.audio.kill();
  }

  update(dt, I) {
    const set = G.settings;
    this.rollCd -= dt; this.sinceHurt += dt; this.surge = damp(this.surge, 0, 1.5, dt);
    this.hurtFx = damp(this.hurtFx, 0, 2.6, dt); this.shieldFx = damp(this.shieldFx, 0, 4, dt); this.shake = damp(this.shake, 0, 3.2, dt);
    if (!this.alive) return;

    /* steering */
    const sens = 0.0019 * set.sens, inv = set.invert ? -1 : 1, zoom = this.locking ? 0.75 : 1;
    this.aimYaw -= I.mx * sens * zoom + I.ax * dt * 1.9; this.aimPitch -= (I.my * sens * zoom + I.ay * dt * 1.5) * inv;
    this.aimYaw = this.yaw + clamp(this.aimYaw - this.yaw, -0.62, 0.62);
    this.aimPitch = clamp(this.pitch + clamp(this.aimPitch - this.pitch, -0.44, 0.44), -1.45, 1.45);
    const boosting = I.boost && this.energy > 0 && !this.spent, brake = I.brake, gs = this.grounded ? this.vel.length() : 0;
    if (this.grounded) { this.aimYaw = this.yaw + clamp(this.aimYaw - this.yaw, -0.3, 0.3); this.aimPitch = clamp(this.aimPitch, -0.04, 0.4); }
    const mx = 2.0 * (boosting ? 0.66 : brake ? 1.35 : 1), yE = this.aimYaw - this.yaw, pE = this.aimPitch - this.pitch;
    this.yawV = damp(this.yawV, clamp(yE * 4.4, -mx, mx), 9, dt); this.pitchV = damp(this.pitchV, clamp(pE * 4.4, -mx * 0.85, mx * 0.85), 9, dt);
    if (this.grounded) { this.yawV *= 1 - Math.exp(-gs * 0.06); this.yawV = clamp(this.yawV, -0.55, 0.55); this.pitchV = clamp((gs > LIFT_OFF * 0.86 ? Math.max(0, this.aimPitch) * 0.35 : 0) - this.pitch, -0.5, 0.5) * 4; }
    this.yaw += this.yawV * dt; this.pitch = clamp(this.pitch + this.pitchV * dt, -1.45, 1.45);
    if (Math.abs(this.yaw) > 20) { const k = Math.round(this.yaw / TAU) * TAU; this.yaw -= k; this.aimYaw -= k; this.cy -= k; }

    /* barrel roll */
    if (I.roll && this.rollCd <= 0 && this.energy > 14 && !this.grounded) { this.rollT = 0.72; this.rollDir = I.roll; this.rollCd = 1; this.energy -= 14; G.audio.roll(); }
    if (this.rollT > 0) this.rollT -= dt;
    this.strafe = damp(this.strafe, I.strafe, 6, dt);
    const spin = this.rollT > 0 ? -this.rollDir * TAU * (1 - smooth(0, 1, this.rollT / 0.72)) : 0;
    if (this.grounded) this.strafe = 0;
    this.roll = damp(this.roll, this.grounded ? 0 : clamp(this.yawV * 0.34 - this.strafe * 0.2, -0.75, 0.75), 5, dt);
    this.spin = spin; this.braking = brake;
    this.viewRoll = (this.roll + (set.roll ? spin : spin * 0)) * (set.roll ? 1 : 0.35);

    /* thrust */
    this.throttle = clamp(this.throttle + I.thr * dt * 0.75, 0, 1);
    if (boosting) { this.energy -= dt * 21; this.boost = damp(this.boost, 1, 5, dt); this.rest = 0; if (this.energy <= 0) { this.energy = 0; this.spent = true; } }
    else { this.boost = damp(this.boost, 0, 3, dt); this.rest = (this.rest || 0) + dt; if (this.rest > 0.7) this.energy = Math.min(this.maxEnergy, this.energy + dt * 19); if (this.energy > 22) this.spent = false; }
    if (boosting && !this.wasBoost) G.audio.boost(); this.wasBoost = boosting;
    this.vectors();
    let sp = lerp(18, this.cruise, this.throttle); if (brake) sp *= 0.12; if (boosting) sp = this.boostV; sp *= 1 + this.surge * 0.45;
    v.copy(this.vel); this.airT += dt;
    if (this.grounded) this.taxi(dt, I, boosting, brake); else {
    w.copy(this.fwd).multiplyScalar(sp).addScaledVector(this.right, this.strafe * 62 + (this.rollT > 0 ? this.rollDir * 175 : 0));
    w.y += I.lift * 58;
    this.vel.lerp(w, 1 - Math.exp(-dt * (brake ? 2.6 : boosting ? 3 : 2.3)));
    }
    if (this.pos.y > 2300) this.vel.y -= (this.pos.y - 2300) * 0.35 * dt * 2;
    this.acc.subVectors(this.vel, v).divideScalar(Math.max(dt, 1e-3));
    this.pos.addScaledVector(this.vel, dt);
    this.wheels(dt);

    /* terrain and hulls */
    const deep = G.world.collide(this.pos, 7, n);
    if (deep > 0) this.bounce(deep);
    for (const b of G.combat.blocks) if (!b.deck && b.test(this.pos, this.grounded ? 3 : 7)) { n.copy(this.vel).normalize().negate(); if (n.lengthSq() < 0.5) n.copy(UP); this.pos.addScaledVector(this.vel, -dt * 1.5); this.bounce(1); }

    /* static storm under the cloud sea */
    this.storm = this.pos.y < SEA_Y + 30;
    if (this.storm) { this.hurtT = (this.hurtT || 0) - dt; if (this.hurtT <= 0) { this.hurtT = 0.7; this.hurt(7 + (SEA_Y - this.pos.y) * 0.02); } if (this.pos.y < SEA_Y - 260) this.vel.y += 260 * dt; }

    /* systems */
    if (this.sinceHurt > 5) { if (this.shield < this.maxShield && !this.regening) { this.regening = true; if (this.shield < this.maxShield * 0.6) G.audio.shieldUp(); } this.shield = Math.min(this.maxShield, this.shield + this.regen * dt); } else this.regening = false;
    if (this.mis < this.maxMis) { this.misT += dt; if (this.misT > this.misReload) { this.misT = 0; this.mis++; } }
    this.fireGuns(dt, I); this.fireMissiles(dt, I);
    if (I.pulse) this.firePulse();
  }

  /* ---------- on the runway ---------- */
  taxi(dt, I, boosting, brake) {
    w.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); let s = Math.max(0, this.vel.dot(w)); const top = this.throttle * this.cruise * 0.8;
    if (brake) s = Math.max(0, s - 44 * dt); else if (boosting) s += 72 * dt; else s = s < top ? Math.min(top, s + (7 + 17 * this.throttle) * dt) : Math.max(top, s - 10 * dt);
    this.vel.copy(w).multiplyScalar(s); const rw = G.world.runway, deck = rw?.deck(this.pos) ?? null, far = rw ? rw.left(this.pos) : 0;
    if (s > LIFT_OFF && (this.aimPitch > 0.07 || far < 70)) this.liftOff(s); else if (deck === null) { this.grounded = false; this.airT = 0; this.throttle = Math.max(this.throttle, 0.35); }
    if (s > 30 && Math.random() < dt * 20) { n.copy(this.pos).addScaledVector(this.fwd, -4); n.y = this.deckY + 0.3; G.fx.puff(n, w.set(rand(-4, 4), 3, rand(-4, 4)), 0.8, 0.7, 0.8, 0.12); }
  }
  liftOff(s) {
    this.grounded = false; this.airT = 0; this.vel.y = 9 + s * 0.05; this.throttle = Math.max(this.throttle, 0.7); this.aimPitch = Math.max(this.aimPitch, 0.16); G.audio.boost(); G.hud.note('Airborne'); this.flown = true;
  }
  // Gear, suspension and touchdown.
  wheels(dt) {
    const rw = G.world.runway, deck = rw?.deck(this.pos) ?? null;
    if (this.grounded) { this.pos.y = this.deckY + GEAR; this.vel.y = 0; }
    else if (deck !== null && this.airT > 0.8) {
      const h = this.pos.y - deck - GEAR;
      if (h < 0 && h > -9) {
        const down = -this.vel.y; this.pos.y = deck + GEAR;
        if (down < 34 && this.pitch > -0.5 && this.gear > 0.5) {
          this.grounded = true; this.deckY = deck; this.sinkV = Math.min(6, 1.2 + down * 0.22); this.vel.y = 0; this.pitch = Math.max(0, this.pitch); this.aimPitch = Math.max(0, this.aimPitch); this.throttle = Math.min(this.throttle, clamp(this.vel.length() / (this.cruise * 0.8), 0, 1)) * 0.5; this.shake = Math.min(1, this.shake + 0.25 + down * 0.012); G.audio.scrape(20);
          for (const s of [-2.7, 2.7]) for (let i = 0; i < 5; i++) { v.copy(this.pos).addScaledVector(this.right, s); v.y = deck + 0.4; G.fx.puff(v, n.set(rand(-5, 5), 4, rand(-5, 5)), 1, 1.1, 0.85, 0.4); }
        } else if (down > 0) { n.copy(UP); this.bounce(0.1); }
      } else if (h <= -9 && h > -17) { n.set(0, -1, 0); this.pos.y = deck - 14; this.bounce(0.1); }
    }
    // Wheels come down for an approach and go up once clear of the strip.
    const near = deck !== null && this.pos.y - deck < 80, slow = this.vel.length() < 150, want = this.grounded || (this.airT < 1.1 && this.flown) || (near && slow && this.airT > 4);
    this.gear = clamp(this.gear + (want ? dt * 1.6 : -dt * 0.9), 0, 1);
    // Spring and damper: squats under braking and on landing.
    if (this.grounded) { const a = this.acc.dot(this.fwd); this.sinkV += ((0.16 + clamp(-a * 0.006, -0.08, 0.2) - this.sink) * 90 - this.sinkV * 11) * Math.min(dt, 0.033); this.sink = clamp(this.sink + this.sinkV * Math.min(dt, 0.033), -0.1, 0.9); } else this.sink = damp(this.sink, 0, 4, dt);
  }

  bounce(deep) {
    this.pos.addScaledVector(n, deep + 0.05);
    const vn = this.vel.dot(n); if (vn >= 0) return;
    this.vel.addScaledVector(n, -vn * 1.45);
    // Ease the nose away from the surface so a scrape does not become a stall.
    const t = this.fwd.dot(n); if (t < 0) { v.copy(this.fwd).addScaledVector(n, -t * 1.25).normalize(); const y = Math.atan2(-v.x, -v.z), p = Math.asin(clamp(v.y, -1, 1)), dy = wrapAngle(y - this.yaw), k = 0.35; this.yaw += dy * k; this.aimYaw += dy * k; const dp = (p - this.pitch) * k; this.pitch += dp; this.aimPitch += dp; }
    if (this.scrapeT > G.time - 0.25) return; this.scrapeT = G.time;
    const d = Math.max(0, -vn - 22) * 0.24; if (d > 1) this.hurt(Math.min(d, 46)); this.shake = Math.min(1.4, this.shake + 0.25 - vn * 0.003);
    v.copy(this.pos).addScaledVector(n, -5); G.fx.spark(v, n, [6, 3.5, 1.5], 10); G.audio.scrape(-vn);
  }

  // Nearest enemy to the line of fire, plus where to shoot to hit it.
  acquire() {
    let best = null, ba = 0.5; this.leads = this.leads || new Map(); this.leads.clear();
    for (const t of G.combat.targets) {
      if (!t.alive) continue;
      w.subVectors(t.pos, this.pos); const d = w.length(); if (d > 1750) continue;
      const a = this.aim.angleTo(w) * (t.isMissile ? 1.6 : 1); if (a < ba) { ba = a; best = t; }
    }
    this.focus = best;
    if (best) { w.subVectors(best.pos, this.pos); const u = v.copy(best.vel || v.set(0, 0, 0)).addScaledVector(this.vel, -0.25); this.lead = (this.lead || new THREE.Vector3()).copy(best.pos).addScaledVector(u, interceptTime(w, u, GUN_SPEED)); }
  }

  fireGuns(dt, I) {
    this.acquire();
    this.recoil[0] = damp(this.recoil[0], 0, 16, dt); this.recoil[1] = damp(this.recoil[1], 0, 16, dt);
    this.gunT -= dt; this.coolDelay -= dt;
    if (this.hot > 0) { this.hot -= dt; this.heat = damp(this.heat, 0, 1.6, dt); if (this.hot <= 0) { this.heat = 0; G.audio.ready(); } return; }
    if (this.coolDelay < 0) this.heat = Math.max(0, this.heat - dt * 44);
    if (!I.fire || this.grounded || this.gunT > 0 || I.boost && this.boost > 0.5) return;
    this.gunT = 0.078; this.coolDelay = 0.22; this.heat += this.heatPer;
    if (this.heat >= 100) { this.hot = 1.7; this.heat = 100; G.audio.overheat(); G.hud.note('Guns overheated', true); }
    const s = (this.gunSide *= -1); this.recoil[s > 0 ? 1 : 0] = 1;
    const cr = Math.cos(this.viewRoll || 0), sr = Math.sin(this.viewRoll || 0);
    if (this.chase) { G.ship.muzzle(s, w); G.fx.glow(w, n.copy(this.vel), 1.3, 0.05, [2, 5, 4.6]); }
    else { w.copy(this.pos).addScaledVector(this.right, s * 3.1 * cr).addScaledVector(this.fwd, 9); w.y += -1.7 + s * 3.1 * sr; }
    // Aim assist: shots bend to the lead point when the reticle is close to it or to the target.
    let d = 900; v.copy(this.aim);
    if (this.focus) {
      const t = this.focus, L = n.subVectors(this.lead, this.pos), dist = L.length(), a1 = this.aim.angleTo(L), a2 = this.aim.angleTo(L.subVectors(t.pos, this.pos)), tol = 0.026 + (t.r / dist) * 0.8;
      d = dist; if (Math.min(a1, a2) < tol) v.subVectors(this.lead, this.pos).normalize();
    }
    v.multiplyScalar(d).add(this.pos).sub(w).normalize(); v.x += rand(-1, 1) * 0.0016; v.y += rand(-1, 1) * 0.0016;
    G.combat.fire(w, v, GUN_SPEED, this.dmg, false, { inherit: n.copy(this.vel).multiplyScalar(0.25), life: 1.25 });
    this.shake = Math.max(this.shake, 0.07); G.audio.gun();
  }

  fireMissiles(dt, I) {
    this.locks = this.locks.filter((t) => t.alive);
    if (I.lock && this.mis > 0) {
      if (!this.locking) { this.locking = true; this.lockT = 0.12; }
      const cap = Math.min(this.maxLock, this.mis);
      if ((this.lockT -= dt) < 0 && this.locks.length < cap) {
        let best = null, ba = 0.34;
        for (const t of G.combat.targets) {
          if (!t.alive || t.isMissile || t.shielded?.() || (this.locks.filter((x) => x === t).length >= (t.max > 90 ? 3 : 1))) continue;
          w.subVectors(t.pos, this.pos); const d = w.length(); if (d > 1900) continue;
          const a = this.aim.angleTo(w) + this.locks.filter((x) => x === t).length * 0.12; if (a < ba) { ba = a; best = t; }
        }
        if (best) { this.locks.push(best); this.lockT = 0.2; G.audio.lock(this.locks.length); } else this.lockT = 0.05;
      }
    } else if (this.locking) {
      this.locking = false; this.queue = this.locks.length ? [...this.locks] : this.mis > 0 && G.state === 'play' ? [null] : []; this.locks = []; this.queueT = 0;
    }
    if (this.queue.length && (this.queueT -= dt) < 0) {
      this.queueT = 0.085; const t = this.queue.shift(); if (this.mis <= 0) { this.queue.length = 0; return; } this.launchAt(t, this.queue.length % 2 ? 1 : -1);
    }
    this.autoMissiles(dt, I);
  }

  launchAt(t, s) {
    this.mis--; w.copy(this.pos).addScaledVector(this.right, s * 4).addScaledVector(this.fwd, 5); w.y -= 2.5;
    v.copy(this.aim).addScaledVector(this.right, s * rand(0.2, 0.5)).addScaledVector(UP, rand(0, 0.35)); if (!t) v.copy(this.aim);
    G.combat.launch(w, v, this.vel, t, false, { dmg: 72, speed: 560, turn: 3.6, life: 5 }); G.audio.launch(null); this.shake = Math.max(this.shake, 0.22);
  }

  // Automatic missiles: hold an enemy near the reticle and the seeker locks, launches, and moves
  // on. It sends only as many as the target needs. Holding the right button takes over.
  autoMissiles(dt, I) {
    this.autoCd -= dt; const off = !G.settings.autoMis || I.lock || this.grounded || this.queue.length || this.mis <= 0 || G.state !== 'play';
    const fits = (t, cone) => { if (!t.alive || t.isMissile || t.shielded?.() || (t.state === 'patrol' && t.hp === t.max)) return 9; w.subVectors(t.pos, this.pos); const d = w.length(); if (d > 1500 || d < 60) return 9; const a = this.aim.angleTo(w); return a < cone ? a + d * 0.00008 : 9; };
    if (off || (this.auto && fits(this.auto, 0.42) > 8)) { this.auto = null; this.autoK = 0; }
    if (off) return;
    if (!this.auto && (this.autoT -= dt) < 0) {
      this.autoT = 0.1; const sent = new Map(); for (const m of G.combat.m) if (m.on && !m.foe && m.target) sent.set(m.target, (sent.get(m.target) || 0) + 1);
      let best = null, ba = 8; for (const t of G.combat.targets) { const a = fits(t, 0.34); if (a < ba && (sent.get(t) || 0) < Math.min(3, Math.ceil(t.hp / 72)) && G.world.clear(this.pos, t.pos, 7)) { ba = a; best = t; } }
      if (best) { this.auto = best; this.autoK = 0; G.audio.lock(1); }
    }
    if (!this.auto) return;
    this.autoK = Math.min(1, this.autoK + dt / 0.65);
    if (this.autoK >= 1 && this.autoCd <= 0) { this.autoSide = -(this.autoSide || 1); this.launchAt(this.auto, this.autoSide); this.autoCd = 0.5 + 1.1 * (1 - this.mis / this.maxMis); this.auto = null; this.autoK = 0; }
  }

  firePulse() {
    if (this.pulse < 1) { if (!this.nag || this.nag < G.time) { this.nag = G.time + 1; G.hud.note(`Pulse at ${Math.floor(this.pulse * 100)}%`); } return; }
    this.pulse = 0; this.pulseAt = G.time; this.shake = 1; G.fx.wave(this.pos, 460, 0.9, [0.9, 4, 3.8]); G.audio.pulse(); G.slow = 0.35;
    for (const m of G.combat.m) if (m.on && m.foe) G.combat.killMissile(m, true);
    for (const b of G.combat.b) if (b.foe && b.p.distanceTo(this.pos) < 460) b.life = 0;
    G.combat.blast(this.pos, 440, 150, null);
  }

  get chase() { return G.settings.view === 'chase'; }

  // Chase camera: trails the nose, leans into turns, drops back under boost and
  // slides in when an island or a hull would block it.
  follow(dt) {
    const c = this.cam, t = G.time, sh = (G.settings.shake ? 1 : 0.15) * this.shake * this.shake * 0.035;
    this.cy = damp(this.cy ?? this.yaw, this.yaw + (this.aimYaw - this.yaw) * 0.38, 7.5, dt); this.cp = damp(this.cp ?? this.pitch, this.pitch + (this.aimPitch - this.pitch) * 0.38, 7.5, dt);
    e.set(this.cp + sh * Math.sin(t * 47), this.cy + sh * Math.sin(t * 53 + 2), (this.roll || 0) * (G.settings.roll ? 0.42 : 0.12)); c.quaternion.setFromEuler(e);
    this.camB = damp(this.camB || 0, this.boost * 5.5 + clamp(this.acc.dot(this.fwd) * 0.012, -2.5, 3) - (this.locking ? 3 : 0), 4, dt);
    this.camG = damp(this.camG ?? (this.grounded ? 1 : 0), this.grounded ? 1 : 0, 1.4, dt); const back = 22.5 + this.camB - this.camG * 3.5, up = 6.1 + this.camB * 0.12 - this.camG * 1.6; n.set(0, up, back).applyQuaternion(c.quaternion); let k = 1;
    for (let i = 3; i <= 8; i++) { v.copy(this.pos).addScaledVector(n, i / 8 + 0.06); let hit = G.world.solid(v); if (!hit) for (const b of G.combat.blocks) if (b.test(v, 1.5)) hit = true; if (hit) { k = Math.max(0.34, (i - 1) / 8); break; } }
    this.camK = k < (this.camK ?? 1) ? k : damp(this.camK ?? 1, k, 2.5, dt);
    c.position.copy(this.pos).addScaledVector(n, this.camK);
    this.lens(G.settings.fov - 8 + this.boost * 13 + this.surge * 7 - (this.locking ? 6 : 0), dt);
  }
  lens(f, dt) { const c = this.cam, k = damp(c.fov, f, 6, dt); if (Math.abs(k - c.fov) > 0.01) { c.fov = k; c.updateProjectionMatrix(); } }
  // Slow walk-round while docked.
  orbit(dt) {
    const c = this.cam; this.oa = (this.oa || 0.5) + dt * 0.14; const a = this.yaw + this.oa, k = G.settings.fov; v.set(-3.5, 0, 0).applyAxisAngle(UP, a);
    c.position.copy(this.pos).add(w.set(Math.sin(a) * 23, 6.5 + Math.sin(this.oa * 0.7) * 3.5, Math.cos(a) * 23)); c.lookAt(n.copy(this.pos).sub(v)); this.lens(Math.min(k, 58), 1);
  }

  // Cockpit camera: shake, roll and a speed-dependent field of view.
  view(dt) {
    if (this.chase) return this.follow(dt);
    const c = this.cam, t = G.time, s = (G.settings.shake ? 1 : 0.15) * this.shake * this.shake * 0.05 + this.boost * 0.0016 * (G.settings.shake ? 1 : 0);
    e.set(this.pitch + s * Math.sin(t * 47) + s * 0.6 * Math.sin(t * 83), this.yaw + s * Math.sin(t * 53 + 2), (this.viewRoll || 0) + s * 1.3 * Math.sin(t * 41 + 4));
    c.quaternion.setFromEuler(e); c.position.copy(this.pos);
    this.lens(G.settings.fov + this.boost * 11 + this.surge * 7 - (this.locking ? 5 : 0), dt);
  }
}
