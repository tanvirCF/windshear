// A gun on a mount. Spires and the carrier bolt them down; striders carry them about.
import * as THREE from 'three';
import { G } from './game.js';
import { geoTurretBase, geoTurretHead, hullMaterial } from './models.js';
import { interceptTime } from './combat.js';
import { rand } from './util.js';

const v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion(), FWD = new THREE.Vector3(0, 0, -1);

// A gun that tracks the player. `host` supplies its world transform.
export class Turret {
  constructor(parent, pos, { scale = 1.5, hp = 110, flip = false, range = 1250, src = null, name = 'Turret' } = {}) {
    this.root = new THREE.Group(); this.root.position.copy(pos); this.root.scale.set(scale, flip ? -scale : scale, scale);
    this.mat = hullMaterial();
    this.base = new THREE.Mesh(geoTurretBase(), this.mat); this.head = new THREE.Mesh(geoTurretHead(), this.mat);
    this.head.position.y = 10; this.base.castShadow = this.head.castShadow = true;
    this.root.add(this.base, this.head); parent.add(this.root);
    Object.assign(this, { parent, hp, max: hp, r: 9 * scale, range, src, name, alive: true, pos: new THREE.Vector3(), vel: new THREE.Vector3(), val: 18, cool: rand(1, 3), burst: 0, gap: 0, see: false, seeT: rand(0.5), aim: new THREE.Vector3(0, 0, -1), scale });
    this.flash = this.mat.userData.flash;
    this.place(); G.combat.targets.add(this); G.movers.add(this.head);
  }
  place() { this.root.updateWorldMatrix(true, false); this.pos.setFromMatrixPosition(this.root.matrixWorld); this.pos.y += Math.sign(this.root.scale.y) * 10 * this.scale; }
  hit(d, p, dir, bullet) {
    if (!this.alive) return;
    this.hp -= d; this.flash.value = 1; if (bullet) G.hud.hit(this.hp <= 0);
    if (this.hp <= 0) this.die(true);
  }
  die(reward) {
    this.alive = false; G.combat.targets.delete(this);
    G.fx.explode(this.pos, 16, this.vel); G.audio.boom(this.pos, 0.9);
    this.head.visible = false; this.mat.color.setScalar(0.25);
    if (reward) { G.combat.drop(this.pos, this.val, 4); G.player.kill(this); }
    this.onDie?.();
  }
  update(dt, moved) {
    this.flash.value = Math.max(0, this.flash.value - dt * 7);
    if (moved) this.place();
    if (!this.alive) { if (Math.random() < dt * 5) G.fx.puff(this.pos, v.set(rand(-4, 4), 18, rand(-4, 4)), 5, 2.4, 0.16, 0.6); return; }
    const P = G.player; w.subVectors(P.pos, this.pos); const d = w.length();
    if (d > this.range * 1.3 || !P.alive) { this.burst = 0; return; }
    const t = interceptTime(w, v.subVectors(P.vel, this.vel), 460);
    w.addScaledVector(v, t * 0.92).normalize();
    const a = this.aim.angleTo(w); this.aim.lerp(w, Math.min(1, (1.3 * dt) / (a + 1e-4))).normalize();
    this.head.quaternion.setFromUnitVectors(FWD, v.copy(this.aim).applyQuaternion(this.parent.getWorldQuaternion(q).invert()).multiply(w.set(1, Math.sign(this.root.scale.y), 1)));
    if ((this.seeT -= dt) < 0) { this.seeT = 0.5; this.see = d < this.range && (this.src ? true : G.world.clear(v.copy(this.pos).addScaledVector(this.aim, 16).clone(), P.pos)); }
    if (this.burst > 0) {
      if ((this.gap -= dt) < 0) {
        this.gap = 0.15; this.burst--;
        v.copy(this.aim).add(w.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(0.016)).normalize();
        w.copy(this.pos).addScaledVector(this.aim, 12 * this.scale * 0.7);
        G.combat.fire(w, v, 460, 8, true, { life: 3.2, src: this.src }); G.fx.glow(w, this.vel, 7, 0.08, [7, 2, 0.8]); G.audio.shot(w, true);
      }
    } else if ((this.cool -= dt) < 0 && this.see && a < 0.12) { this.burst = 3; this.cool = rand(2, 3.4); }
  }
}
