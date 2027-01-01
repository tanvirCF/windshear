// The story, the radio, and the chance meetings between islands.
import * as THREE from 'three';
import { G } from './game.js';
import { Course, CELL } from './world.js';
import { Dreadnought } from './outposts.js';
import { geoAirship, hullMaterial } from './models.js';
import { rand, pick, clamp, TAU } from './util.js';

const v = new THREE.Vector3(), w = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

export class Missions {
  constructor() { this.extra = []; this.goal = null; this.queue = []; this.boss = null; this.course = null; this.timer = 30; this.tips = []; this.tipT = 0; }
  get freed() { return Object.keys(G.save.freed).length; }

  say(who, text) { const last = this.queue[this.queue.length - 1]; if (last?.text === text) return; this.queue.push({ who, text, t: 0, dur: 2 + text.length * 0.055 }); }

  begin() {
    this.stop(); this.timer = 26;
    const s = G.save.stage;
    if (s === 0) this.gates(); else if (s === 1) this.firstFight(); else if (s === 3) this.spawnBoss();
  }
  stop() {
    this.queue = []; this.extra = []; this.goal = null; this.tip(null); this.seen = false; this.up = false;
    if (this.course) { G.world.features.delete(this.course); this.course.dispose(); this.course = null; }
    if (this.boss) { this.boss.dispose(); this.boss = null; } if (this.ship) this.endEscort(); this.wave = null;
  }
  tip(t) { G.hud.tip = t; }

  gates() {
    const P = [[62, 318, 960], [200, 292, 640], [480, 244, 420], [640, 250, 20], [440, 300, -470]].map((p) => new THREE.Vector3(...p));
    const pts = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = new THREE.Vector3().subVectors(b, a).normalize(); return { p, yaw: Math.atan2(-d.x, -d.z), pitch: Math.asin(d.y) }; });
    const c = (this.course = new Course(G.world, { seed: 1, x: 0, y: 0, z: 0 }, pts)); c.tutorial = true; c.onDone = () => { G.save.stage = 1; G.persist(); this.firstFight(); }; G.world.features.add(c);
    this.say('Ines', 'Haven Tower to Kestrel. Morning. The runway is yours. Full throttle, then pull up before you run out of it.');
  }
  firstFight() {
    this.say('Ines', 'Wasps, three of them, coming out of the cloud. Guns free, Kestrel.'); const P = G.player;
    this.delay = [3.2, () => { v.copy(P.pos).addScaledVector(P.fwd, 1250).addScaledVector(UP, 90); this.wave = G.enemies.squad(['wasp', 'wasp', 'wasp'], v, { engage: true }); G.audio.alert(); }];
  }

  liberated(info) {
    const n = this.freed; G.save.tier = Math.min(12, n); G.save.dock = info.key; G.persist();
    const need = 3 * (G.save.carriers + 1);
    if (n >= need) { this.say('Ines', G.save.carriers ? 'Another carrier is coming to answer for that spire. Dock first if you need to.' : 'That is the third one, and it got her attention. Carrier Vesper is under way. Dock first if you need to.'); G.save.stage = 3; this.delay = [9, () => this.spawnBoss()]; }
    else if (n === 1) this.say('Ines', `${info.name} is ours. They are opening a dock for you, so you can repair and refit there.`);
    else this.say('Ines', `${info.name} is ours. ${need - n} to go.`);
  }
  spawnBoss() {
    if (this.boss) return; const P = G.player, a = Math.atan2(P.pos.z, P.pos.x) + 0.6;
    this.boss = new Dreadnought(G.scene, v.set(P.pos.x + Math.cos(a) * 2900, 1060, P.pos.z + Math.sin(a) * 2900), G.save.carriers); this.boss.a = a + 2.4; this.seen = false;
  }
  bossDying() { this.queue = []; if (G.hud.radio) G.hud.radio = null; this.say('Ines', 'She is breaking up! Get clear, Kestrel!'); }
  bossDown() { this.boss = null; G.save.carriers++; G.save.stage = 2; G.persist(); const first = G.save.carriers === 1; this.say('Ines', first ? 'Vesper is down. The whole town is out on the terraces. Come home when you like, there is supper.' : 'That is another carrier in the clouds. Good flying, Kestrel.'); if (first) this.delay = [7, () => G.onWin()]; }

  /* chance meetings */
  encounter() {
    const P = G.player, t = G.save.tier; v.copy(P.vel).setY(0); if (v.lengthSq() < 1) v.copy(P.fwd); v.normalize();
    const at = new THREE.Vector3().copy(P.pos).addScaledVector(v, 1900).addScaledVector(P.right, rand(-700, 700)); at.y = clamp(P.pos.y + rand(-80, 200), 60, 1100);
    for (let i = 0; i < 8 && G.world.collide(at, 90, w) > 0; i++) at.y += 130;
    if (Math.random() < 0.34) return this.escort(at);
    const sets = [['wasp', 'wasp', 'wasp'], ['wasp', 'wasp', 'wasp', 'wasp'], ['talon', 'talon']]; if (t > 0) sets.push(['talon', 'wasp', 'wasp', 'wasp'], ['mauler', 'wasp', 'wasp']); if (t > 2) sets.push(['talon', 'talon', 'talon'], ['mauler', 'talon', 'talon']); if (t > 4) sets.push(['mauler', 'mauler', 'talon'], ['talon', 'talon', 'talon', 'talon']);
    G.enemies.squad(pick(sets), at);
  }
  escort(at) {
    const m = new THREE.Mesh(geoAirship(), hullMaterial()); m.castShadow = true; G.scene.add(m); G.movers.add(m); const a = rand(TAU), names = ['Marigold', 'Old Tamsin', 'Second Breakfast', 'Patient Ox', 'Lark of Haven'];
    const s = (this.ship = { mesh: m, pos: at.clone(), vel: new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a)).multiplyScalar(17), r: 24, hp: 300, max: 300, alive: true, name: pick(names), yaw: a });
    s.hit = (d) => { if (!s.alive) return; s.hp -= d * 0.7; m.material.userData.flash.value = 0.7; if (s.hp <= 0) { s.alive = false; G.fx.explode(s.pos, 40); G.audio.boom(s.pos, 1.6); this.say('Ines', `We lost the ${s.name}. Make them pay for it.`); this.endEscort(); } };
    G.combat.allies.add(s); s.foes = G.enemies.squad(G.save.tier > 1 ? ['talon', 'talon', 'wasp', 'wasp'] : ['wasp', 'wasp', 'wasp', 'wasp'], v.copy(at).add(w.set(260, 60, 260)), { engage: true, quarry: s });
    this.say(s.name, 'Mayday, any pilot. We have raiders on us and no guns aboard.');
  }
  endEscort() { G.combat.allies.delete(this.ship); G.scene.remove(this.ship.mesh); this.ship = null; }

  update(dt) {
    const P = G.player, S = G.save; S.time += dt;
    if (!G.hud.radio && this.queue.length && P.alive) { G.hud.radio = this.queue.shift(); G.audio.radio(); }
    if (this.delay && (this.delay[0] -= dt) <= 0) { const f = this.delay[1]; this.delay = null; f(); }
    this.boss?.update(dt); this.extra.length = 0;

    if (this.ship) {
      const s = this.ship; s.pos.addScaledVector(s.vel, dt); s.mesh.position.copy(s.pos); s.mesh.rotation.y = s.yaw; const f = s.mesh.material.userData.flash; f.value = Math.max(0, f.value - dt * 5);
      if (!s.safe) this.extra.push({ pos: s.pos, label: `${s.name}, ${Math.ceil((s.hp / s.max) * 100)}%` });
      if (!s.safe && s.foes.every((x) => !x.alive)) { s.safe = true; G.combat.allies.delete(s); this.say(s.name, 'You are a welcome sight. We are sending over what we can spare.'); G.combat.drop(s.pos, 130, 12); G.audio.chime(); }
      if (s.pos.distanceTo(P.pos) > 4600) this.endEscort();
    }

    /* objective */
    if (P.grounded && S.stage === 0) { this.goal = { text: 'Take off', sub: `${Math.round(P.vel.length() * 3.6)} km/h` }; this.tip(null); }
    else if (S.stage === 0 && this.course) { const n = this.course.next; if (!this.up) { this.up = true; this.say('Ines', 'Clean lift. Take her round the gates while the engine warms up.'); } this.goal = n ? { text: 'Fly through the gates', sub: `${this.course.i} of ${this.course.gates.length}`, pos: n.p, label: 'Gate' } : null; this.tip(this.course.i === 0 ? [['Mouse', 'steer'], ['W', ''], ['S', 'speed']] : this.course.i === 1 ? [['Shift', 'boost'], ['A', ''], ['D', 'slide']] : this.course.i === 2 ? [['V', G.player.chase ? 'back to the cockpit' : 'see your ship from outside']] : [['Q', ''], ['E', 'barrel roll'], ['Space', 'brake']]); }
    else if (S.stage === 1) {
      const left = this.wave?.filter((x) => x.alive).length; this.goal = { text: 'Shoot down the wasps', sub: this.wave ? `${left} left` : 'Inbound' };
      const A = G.settings.autoMis; this.tip(P.locking ? [['Right mouse', 'release to launch']] : left > 2 || !this.wave ? [['Left mouse', 'fire at the circle ahead of them']] : A ? [['T', 'missiles launch themselves, press for manual']] : [['Right mouse', 'hold to lock missiles']]);
      if (this.wave && !left) { this.wave = null; S.stage = 2; this.tip(null); G.persist(); this.timer = 40; this.say('Ines', 'Clean work. They fly from Vesper, a carrier, and she keeps three spires around here.'); this.say('Ines', 'Break the spires and the islands come back to us. I have marked the nearest. Press M for your chart.'); }
    } else if (S.stage === 3) { this.goal = this.boss ? { text: 'Bring down Carrier Vesper', sub: this.boss.core.shielded() ? `Reactors: ${this.boss.reactors.filter((x) => x.alive).length} left` : 'Destroy the core in the bow', pos: this.boss.core.shielded() ? this.boss.pos : this.boss.core.pos, label: 'Vesper' } : { text: 'Vesper is coming', sub: 'Repair and refit while you can' }; if (this.boss && !this.seen && this.boss.pos.distanceTo(P.pos) < 2100) { this.seen = true; this.say('Ines', 'There she is. Three reactors hold her shield up: one on each wing, one under the stern.'); } }
    else {
      if (!this.sp || this.spN !== this.freed || (this.spT -= dt) < 0) { this.spN = this.freed; this.spT = 6; this.sp = G.world.nextSpire(P.pos); this.spV = this.sp && new THREE.Vector3(this.sp.x, this.sp.y + 240, this.sp.z); }
      const o = this.sp, live = [...G.world.features].find((f) => f.core && f.info === o), need = 3 * (S.carriers + 1); let sub = `${Math.max(0, this.freed - 3 * S.carriers)} of 3 taken`;
      if (live && !live.free && live.pos.distanceTo(P.pos) < 2200) { const py = live.pylons.filter((x) => x.alive); sub = py.length ? `Shield pylons: ${py.length} left` : 'Destroy the core at the top'; if (!this.taught && this.freed === 0) { this.taught = true; this.say('Ines', 'See the beams? Three pylons feed that shield. Take them first, then the core at the top.'); } if (S.pulseTip !== 1 && P.pulse >= 1) { S.pulseTip = 1; } }
      this.goal = o ? { text: `Take ${o.name}`, sub, pos: live && !live.free ? live.pos : this.spV, label: o.name } : null;
      this.tip(P.pulse >= 1 && !S.pulsed ? [['R', 'release the pulse']] : null); if (P.pulse < 0.05 && S.pulseTip) S.pulsed = 1;
    }

    /* encounters only in open sky */
    if (S.stage === 2 && P.alive && !G.enemies.list.length && !this.ship) {
      const quiet = P.pos.length() < 2300 || G.world.nearestDock(P.pos, 1000) || (this.spV && this.spV.distanceTo(P.pos) < 2400);
      if (!quiet && (this.timer -= dt) < 0) { this.timer = rand(38, 70); this.encounter(); }
    }
  }
}
