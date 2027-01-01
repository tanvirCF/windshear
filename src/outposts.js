// Enemy spires and the carrier Vesper.
import * as THREE from 'three';
import { G } from './game.js';
import { geoSpire, geoCore, geoPylon, dreadnought, hullMaterial } from './models.js';
import { Turret } from './turret.js';
import { Strider } from './strider.js';
import { SUN_LAYER, beams } from './volumetric.js';
import { atmo } from './atmosphere.js';
import { Dock } from './world.js';
import { TAU, rand, rng } from './util.js';

const v = new THREE.Vector3(), w = new THREE.Vector3();
const RED = new THREE.Color(1, 0.13, 0.07), TEALC = new THREE.Color(0.1, 0.85, 0.75);

const SHIELD = (col) => new THREE.ShaderMaterial({
  uniforms: { uC: { value: new THREE.Color(...col) }, uHit: { value: 0 }, uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: 'varying vec3 vN, vP, vO; void main(){ vO = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalMatrix*normal; vP = mv.xyz; gl_Position = projectionMatrix*mv; }',
  fragmentShader: 'varying vec3 vN, vP, vO; uniform vec3 uC; uniform float uHit, uT; void main(){ float f = pow(1.0-abs(dot(normalize(vN), normalize(vP))), 2.5); float l = smoothstep(0.9,1.0,sin(vO.y*26.0+uT*2.0)); gl_FragColor = vec4(uC*(f*(0.6+uHit*2.0)+l*0.07+uHit*0.16), 1.0); }',
});

export class Spire {
  constructor(world, isle, free) {
    Object.assign(this, { world, isle, free, info: isle.info, scene: world.scene });
    const k = 1.2, y = isle.shape.o.platH * isle.scale;
    this.g = new THREE.Group(); this.g.position.copy(isle.pos); this.g.position.y += y; this.scene.add(this.g);
    this.mat = hullMaterial(); this.tint = this.mat.userData.tint.value; this.tint.copy(free ? TEALC : RED);
    const tower = new THREE.Mesh(geoSpire(), this.mat); tower.scale.setScalar(k); tower.castShadow = tower.receiveShadow = true; tower.layers.enable(SUN_LAYER); G.movers.add(tower);
    this.coreM = new THREE.Mesh(geoCore(), this.mat); this.coreM.position.y = 142 * k;
    this.g.add(tower, this.coreM); this.g.updateWorldMatrix(true, true);
    this.pos = new THREE.Vector3().setFromMatrixPosition(this.coreM.matrixWorld);
    this.turrets = []; this.pylons = [];
    const self = this;
    this.block = { test: (p, r) => { const h = p.y - self.g.position.y; if (h < 0 || h > 190 * k) return false; const R = (h < 40 * k ? 28 - h * 0.3 : 14 - h * 0.045) * k + r; return (p.x - self.g.position.x) ** 2 + (p.z - self.g.position.z) ** 2 < R * R; } };
    G.combat.blocks.add(this.block);
    if (free) { this.addDock(); return; }

    this.shield = new THREE.Mesh(new THREE.SphereGeometry(46, 32, 20), SHIELD([2.4, 0.5, 0.35])); this.shield.position.copy(this.coreM.position); this.shield.renderOrder = 3; this.g.add(this.shield);
    const r = rng(isle.info.seed + 1), a0 = r() * TAU;
    for (let i = 0; i < 3; i++) {
      const a = a0 + (i / 3) * TAU, R = isle.R * 1.05 + 30;
      const mat = hullMaterial(), m = new THREE.Mesh(geoPylon(), mat); m.scale.setScalar(1.35);
      m.position.set(isle.pos.x + Math.cos(a) * R, this.g.position.y + 62 + i * 34, isle.pos.z + Math.sin(a) * R); m.castShadow = true; this.scene.add(m);
      const len = m.position.distanceTo(this.pos), beam = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, len, 6, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.5, 0.35), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      beam.position.lerpVectors(m.position, this.pos, 0.5); beam.quaternion.setFromUnitVectors(v.set(0, 1, 0), w.subVectors(this.pos, m.position).normalize()); beam.renderOrder = 3; this.scene.add(beam);
      const t = { m, beam, hp: 170, max: 170, r: 19, alive: true, pos: m.position, vel: new THREE.Vector3(), name: 'Shield pylon', val: 24, objective: true, y: m.position.y };
      t.hit = (d, p, dir, bullet) => {
        if (!t.alive) return; t.hp -= d; mat.userData.flash.value = 1; if (bullet) G.hud.hit(t.hp <= 0);
        if (t.hp > 0) return;
        t.alive = false; G.combat.targets.delete(t); G.fx.explode(t.pos, 24); G.audio.boom(t.pos, 1.2); this.scene.remove(m, beam); G.combat.drop(t.pos, t.val, 6); G.player.kill(t);
        const left = this.pylons.filter((x) => x.alive).length;
        if (left) G.hud.note(`Shield pylon down. ${left} left`);
        else { this.shield.visible = false; G.fx.wave(this.pos, 130, 0.9, [3, 0.9, 0.6]); G.audio.shieldDown(); G.hud.note('Shield down. Destroy the core'); }
      };
      this.pylons.push(t); G.combat.targets.add(t);
    }
    const n = new THREE.Vector3(), tier = G.save?.tier || 0, count = Math.min(6, 3 + Math.floor(tier / 2));
    for (let i = 0, tries = 0; i < count && tries < 200; tries++) {
      const a = a0 + 0.5 + (i / count) * TAU + (r() - 0.5) * 0.3, e = isle.shape.edge(Math.cos(a), Math.sin(a)), R = e * (0.5 + r() * 0.34), x = Math.cos(a) * R, z = Math.sin(a) * R;
      isle.shape.topNormal(x, z, n, 7); if (n.y < 0.8 && tries < 160) continue;
      v.set((x * isle.c + z * isle.s) * isle.scale, isle.shape.top(x, z) * isle.scale - y, (-x * isle.s + z * isle.c) * isle.scale);
      this.turrets.push(new Turret(this.g, v)); i++;
    }
    for (let i = 0; i < (tier > 2 ? 3 : 2); i++) this.turrets.push(new Strider(this, a0 + 1 + i * (TAU / (tier > 2 ? 3 : 2)), isle.R * (0.42 + 0.12 * (i % 2))));
    const c = this.core = { hp: 560, max: 560, r: 26, alive: true, pos: this.pos, vel: new THREE.Vector3(), name: 'Spire core', val: 120, objective: true, shielded: () => this.pylons.some((x) => x.alive) };
    c.hit = (d, p, dir, bullet) => {
      if (!c.alive) return;
      if (c.shielded()) { this.shield.material.uniforms.uHit.value = 1; if (bullet) G.hud.hit(false, true); return; }
      c.hp -= d; this.mat.userData.flash.value = 0.6; if (bullet) G.hud.hit(c.hp <= 0);
      if (c.hp <= 0) this.liberate();
    };
    G.combat.targets.add(c);
    this.guardT = 3;
  }

  addDock() {
    const s = this.world.dockSpot(this.info.key);
    this.dock = new Dock(this.world, v.set(s.x, s.y, s.z), 0, this.info.name, this.info.key);
  }

  liberate() {
    this.core.alive = false; G.combat.targets.delete(this.core);
    this.free = true; G.save.freed[this.info.key] = 1;
    G.fx.explode(this.pos, 55); G.fx.wave(this.pos, 620, 1.8, [0.8, 3, 2.8]); G.audio.boom(this.pos, 2); G.player.shake = 1.4;
    G.combat.drop(this.pos, this.core.val, 16);
    this.turrets.forEach((t, i) => { if (t.alive) this.later.push([0.5 + i * 0.28, () => t.alive && t.die(true)]); });
    this.later.push([1.3, () => { this.tint.copy(TEALC); this.addDock(); G.fx.wave(this.dock.pos, 160, 1, [0.8, 3, 2.8]); }]);
    G.missions.liberated(this.info);
  }
  later = [];

  update(dt, p) {
    this.coreM.rotation.y += dt * 0.6; this.coreM.position.y = 142 * 1.2 + Math.sin(G.time * 0.9) * 2;
    for (let i = this.later.length - 1; i >= 0; i--) if ((this.later[i][0] -= dt) <= 0) this.later.splice(i, 1)[0][1]();
    this.dock?.update(dt);
    const f = this.mat.userData.flash; f.value = Math.max(0, f.value - dt * 6);
    for (const t of this.turrets) t.update(dt);
    // Searchlights: red while the spire is theirs, slow and teal once it is ours.
    if (p.distanceTo(this.pos) < 5500) for (let i = 0; i < 2; i++) { const a = G.time * (this.free ? 0.12 : 0.34) * (i ? -1 : 1) + i * 2, l = this.free ? 0.5 : 0.12 + 0.28 * Math.sin(G.time * 0.23 + i * 3), k = 0.07 + atmo.uNight.value * 0.35; w.set(Math.cos(a) * Math.cos(l), Math.sin(l), Math.sin(a) * Math.cos(l)); beams.add(v.copy(this.pos).setY(this.pos.y - 24), w, 1500, 0.02, ...(this.free ? [0.35 * k, 1.5 * k, 1.35 * k] : [2 * k, 0.42 * k, 0.28 * k])); }
    if (this.free) return;
    const u = this.shield.material.uniforms; u.uHit.value = Math.max(0, u.uHit.value - dt * 4); u.uT.value += dt;
    for (const t of this.pylons) if (t.alive) { t.m.rotation.y += dt * 0.9; t.m.material.userData.flash.value = Math.max(0, t.m.material.userData.flash.value - dt * 6); }
    // Scramble defenders when the player arrives.
    const d = p.distanceTo(this.pos);
    for (const t of this.pylons) t.beam.visible = d < 3800;
    if (d < 1700 && G.state === 'play' && G.player.alive && (this.guardT -= dt) < 0 && G.enemies.list.length < 4) {
      const tier = G.save.tier; this.guardT = 34;
      const squad = this.waved ? ['wasp', 'wasp', ...(tier > 1 ? ['talon'] : ['wasp'])] : ['wasp', 'wasp', 'wasp', 'talon', ...(tier > 0 ? ['talon'] : []), ...(tier > 1 ? ['mauler'] : [])];
      this.waved = true;
      G.enemies.squad(squad, v.copy(this.pos).add(w.set(rand(-250, 250), 90, rand(-250, 250))), { engage: true });
    }
  }
  dispose() {
    this.scene.remove(this.g); G.combat.blocks.delete(this.block);
    for (const t of this.turrets) { G.combat.targets.delete(t); t.dispose?.(); }
    for (const t of this.pylons) { G.combat.targets.delete(t); this.scene.remove(t.m, t.beam); }
    if (this.core) G.combat.targets.delete(this.core);
    this.dock?.dispose();
  }
}

/* ---------- the carrier ---------- */
export class Dreadnought {
  constructor(scene, centre, tier = 0) {
    const D = dreadnought(); this.D = D; this.scene = scene; this.c = centre.clone(); this.a = 0; this.name = 'Carrier Vesper';
    this.g = new THREE.Group(); scene.add(this.g);
    this.mat = hullMaterial(); this.hull = new THREE.Mesh(D.geo, this.mat); this.hull.castShadow = true; this.hull.receiveShadow = true; this.hull.layers.enable(SUN_LAYER); this.g.add(this.hull); G.movers.add(this.hull);
    this.vel = new THREE.Vector3(); this.pos = this.g.position; this.alive = true; this.t = 0; this.launchT = 12; this.misT = 9; this.inv = new THREE.Matrix4();
    const k = 1 + tier * 0.12;
    const src = { test: (p, r) => this.test(p, r) }; this.block = src; G.combat.blocks.add(src);
    this.move(0);
    this.turrets = D.turrets.map(([x, y, z, f]) => new Turret(this.g, v.set(x, y, z), { scale: 1.5, hp: 130 * k, flip: !!f, range: 1400, src }));
    this.reactors = D.reactors.map(([x, y, z]) => {
      const mat = hullMaterial(), m = new THREE.Mesh(geoPylon(), mat); m.position.set(x, y, z); m.rotation.x = Math.PI / 2; m.scale.setScalar(1.25); this.g.add(m);
      const t = { m, hp: 420 * k, max: 420 * k, r: 21, alive: true, pos: new THREE.Vector3(), vel: this.vel, name: 'Reactor', val: 60, objective: true };
      t.hit = (d, p, dir, bullet) => {
        if (!t.alive) return; t.hp -= d; mat.userData.flash.value = 1; if (bullet) G.hud.hit(t.hp <= 0); if (t.hp > 0) return;
        t.alive = false; m.visible = false; G.combat.targets.delete(t); G.fx.explode(t.pos, 42, this.vel); G.audio.boom(t.pos, 1.8); G.player.shake = 0.8; G.combat.drop(t.pos, t.val, 9); G.player.kill(t);
        const n = this.reactors.filter((x) => x.alive).length;
        if (n) G.hud.note(`Reactor destroyed. ${n} left`); else { this.shield.visible = false; G.audio.shieldDown(); G.missions.say('Ines', 'Her shield is gone! The core is in the bow. Put everything into it.'); }
      };
      G.combat.targets.add(t); return t;
    });
    this.shield = new THREE.Mesh(new THREE.SphereGeometry(40, 28, 18), SHIELD([2.4, 0.5, 0.35])); this.shield.position.set(...D.core); this.shield.renderOrder = 3; this.g.add(this.shield);
    this.coreM = new THREE.Mesh(geoCore(), this.mat); this.coreM.position.set(...D.core); this.coreM.scale.setScalar(1.9); this.mat.userData.tint.value.set(1, 1, 1); this.g.add(this.coreM);
    this.coreM.material = hullMaterial(); this.coreM.material.userData.tint.value.copy(RED);
    const c = this.core = { hp: 1500 * k, max: 1500 * k, r: 32, alive: true, pos: new THREE.Vector3(), vel: this.vel, name: 'Vesper core', val: 400, objective: true, shielded: () => this.reactors.some((x) => x.alive) };
    c.hit = (d, p, dir, bullet) => {
      if (!c.alive) return;
      if (c.shielded()) { this.shield.material.uniforms.uHit.value = 1; if (bullet) G.hud.hit(false, true); return; }
      c.hp -= d; this.coreM.material.userData.flash.value = 1; if (bullet) G.hud.hit(c.hp <= 0); if (c.hp <= 0) this.die();
    };
    G.combat.targets.add(c);
    this.move(0);
  }
  get health() { const r = this.reactors.reduce((s, x) => s + Math.max(0, x.hp), 0), R = this.reactors.reduce((s, x) => s + x.max, 0); return (r + Math.max(0, this.core.hp)) / (R + this.core.max); }
  test(p, r) {
    v.copy(p).applyMatrix4(this.inv);
    for (const [x, y, z, a, b, c] of this.D.boxes) if (Math.abs(v.x - x) < a + r && Math.abs(v.y - y) < b + r && Math.abs(v.z - z) < c + r) return true;
    return false;
  }
  move(dt) {
    const R = 760, sp = this.alive ? 24 : 12; this.a += (sp / R) * dt;
    v.copy(this.g.position);
    this.g.position.set(this.c.x + Math.cos(this.a) * R, this.c.y + Math.sin(this.t * 0.2) * 14 - (this.fall || 0), this.c.z + Math.sin(this.a) * R);
    this.g.rotation.set((this.fall || 0) * -0.0009, -this.a + Math.PI, (this.fall || 0) * 0.0006, 'YXZ');
    if (dt > 0) this.vel.subVectors(this.g.position, v).divideScalar(dt);
    this.g.updateMatrixWorld(true); this.inv.copy(this.g.matrixWorld).invert();
    for (const t of this.reactors || []) t.pos.setFromMatrixPosition(t.m.matrixWorld);
    if (this.core) this.core.pos.setFromMatrixPosition(this.coreM.matrixWorld);
  }
  update(dt) {
    this.t += dt; this.move(dt);
    for (const t of this.turrets) { t.vel.copy(this.vel); t.update(dt, true); }
    for (const t of this.reactors) { t.m.rotation.y += dt; const f = t.m.material.userData.flash; f.value = Math.max(0, f.value - dt * 6); }
    const u = this.shield.material.uniforms; u.uHit.value = Math.max(0, u.uHit.value - dt * 4); u.uT.value += dt;
    const f = this.coreM.material.userData.flash; f.value = Math.max(0, f.value - dt * 6); this.coreM.rotation.y += dt;
    if (!this.alive) {
      this.fall += this.fallV * dt; this.fallV += 9 * dt;
      if ((this.boomT -= dt) < 0) { this.boomT = rand(0.1, 0.3); const b = this.D.boxes[Math.floor(rand(3))]; v.set(b[0] + rand(-1, 1) * b[3], b[1] + rand(-1, 1) * b[4], b[2] + rand(-1, 1) * b[5]).applyMatrix4(this.g.matrixWorld); G.fx.explode(v, rand(18, 44), this.vel); G.audio.boom(v, 1.2); }
      if (this.t > this.end) { G.fx.explode(this.pos, 150); G.fx.wave(this.pos, 1500, 2.6, [3, 1.8, 1]); G.audio.boom(G.player.pos, 2.4); G.player.shake = 2; this.dispose(); G.missions.bossDown(); }
      return;
    }
    const P = G.player, d = P.pos.distanceTo(this.pos);
    if (!P.alive || d > 2600 || G.state !== 'play') return;
    if ((this.launchT -= dt) < 0) {
      this.launchT = 24;
      if (G.enemies.list.length < 5) { G.enemies.squad(this.core.shielded() ? ['wasp', 'wasp', 'wasp'] : ['talon', 'talon', 'wasp'], v.set(0, -60, 60).applyMatrix4(this.g.matrixWorld), { engage: true }); }
    }
    if ((this.misT -= dt) < 0 && d < 1700) {
      this.misT = this.core.shielded() ? 11 : 7.5;
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { v.set(s * 30, 42, 20 + i * 22).applyMatrix4(this.g.matrixWorld); G.combat.launch(v, w.set(s * 0.6, 1, rand(-0.3, 0.3)), this.vel, P, true, { dmg: 15, speed: 265, turn: 1.15, life: 8 }); }
      G.audio.launch(this.pos);
    }
    if (Math.random() < dt * 8) for (const t of this.reactors) if (!t.alive) G.fx.puff(t.pos, v.set(0, 20, 0), 12, 2.6, 0.15, 0.7);
  }
  die() {
    this.core.alive = false; this.alive = false; G.combat.targets.delete(this.core); this.coreM.visible = false; this.fall = 0; this.fallV = 4; this.boomT = 0; this.end = this.t + 6.5;
    for (const t of this.turrets) if (t.alive) t.die(false);
    G.combat.drop(this.core.pos, this.core.val, 30); G.fx.explode(this.core.pos, 80, this.vel); G.player.kill(this.core); G.slow = 1.4; G.missions.bossDying();
  }
  dispose() {
    if (this.gone) return; this.gone = true; this.scene.remove(this.g); G.combat.blocks.delete(this.block);
    for (const t of [...this.turrets, ...this.reactors, this.core]) G.combat.targets.delete(t);
  }
}
