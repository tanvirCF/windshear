// The Kestrel, your ship, as seen from outside: procedural hull, moving surfaces,
// landing gear, engine flames, wingtip trails and the shield shell.
import * as THREE from 'three';
import { G } from './game.js';
import { atmo } from './atmosphere.js';
import { hullMaterial } from './models.js';
import { setBone, twoBone } from './ik.js';
import { loft, wing, horn, lathe, panels, greeble } from './procgen.js';
import { Build, GEO, TAU, clamp, damp, lerp, rand, rng, sat } from './util.js';

const CREAM = 0xeee4cd, WARM = 0xdccfb2, ORANGE = 0xd9603f, SLATE = 0x3b4250, DARK = 0x1c2029, STEEL = 0x8f97a6, TEAL = 0x49e0d0;
export const MUZZLE = [3.1, -0.62, -6.6];

function kestrel() {
  const b = new Build(), r = rng(21), skinA = panels([CREAM, CREAM, WARM], { size: 1.25, seed: 4, vary: 0.07, rule: (x, y, z) => { if (z < -8.3) return ORANGE; if (y > 0.35 && Math.abs(x) < 0.24 && z > -7) return ORANGE; if (z > -6.2 && z < -5.7) return ORANGE; if (y < -0.62) return SLATE; } });
  const body = loft([[-9.8, 0.05, 0.05, -0.34], [-8.6, 0.34, 0.26, -0.3], [-6.4, 0.74, 0.55, -0.16, 2.4], [-3.6, 1.08, 0.92, 0, 2.6], [-0.4, 1.34, 1.16, 0.08, 2.9], [2.8, 1.4, 1.1, 0.12, 3], [5.6, 1.08, 0.84, 0.16, 2.8], [7.6, 0.56, 0.46, 0.22, 2.4]], { seg: 26, steps: 5 });
  b.add(body, { smooth: true, paint: skinA });
  greeble(b, body, r, { n: 20, u: [0.5, 0.92], v: [0.08, 0.42], size: 0.3, cols: [SLATE, WARM, STEEL] });
  // canopy: a glass blister with a painted frame
  const can = loft([[-5.9, 0.05, 0.04, 0.34], [-5, 0.48, 0.42, 0.45], [-3.4, 0.74, 0.86, 0.62], [-1.7, 0.72, 0.9, 0.7], [0.2, 0.5, 0.55, 0.85], [1.5, 0.16, 0.14, 1]], { seg: 20, steps: 5 });
  b.add(can, { smooth: true, c: 0x0d2733, g: -1 });
  for (const z of [-4.5, -2.6, -0.7]) { const k = can.userData.at((z + 5.9) / 7.4, 0.25); b.add(new THREE.TorusGeometry(1, 0.05, 5, 20, Math.PI), { p: [0, 0.55, z], s: [0.74 - Math.abs(z + 2.6) * 0.09, Math.max(0.4, k[1] - 0.52), 1], c: ORANGE, smooth: true }); }
  // spine behind the canopy
  b.add(loft([[0.3, 0.3, 0.3, 1], [2.5, 0.4, 0.5, 1.1, 3], [5.4, 0.3, 0.34, 0.95], [7, 0.1, 0.1, 0.7]], { seg: 12 }), { smooth: true, paint: (x, y, z) => (z > 2 && z < 2.6 ? SLATE : ORANGE) });
  // engine nacelles with real intakes and bell nozzles
  const nac = loft([[-3.1, 0.82, 0.8, 0, 2.8], [-1.8, 0.98, 0.96, 0, 2.8], [1.5, 1.05, 1.02, 0, 2.6], [4.8, 0.98, 0.98, 0, 2.2], [6.9, 0.8, 0.8, 0, 2]], { seg: 20, steps: 4, capA: false });
  b.pair(nac, { p: [2.15, -0.12, 0], smooth: true, paint: panels([WARM, CREAM], { size: 1.4, seed: 9, vary: 0.08, rule: (x, y, z) => (z > 5.6 ? STEEL : z > 4.2 && z < 4.8 ? ORANGE : z < -2.6 ? ORANGE : undefined) }) });
  b.pair(lathe([[0.02, -1.6], [0.5, -1.65], [0.74, -2], [0.8, -3.08]], 20), { p: [2.15, -0.12, 0], c: DARK, smooth: true });
  b.pair(lathe([[0.02, -3], [0.2, -2.5], [0.3, -1.9]], 12), { p: [2.15, -0.12, 0], c: STEEL, smooth: true });
  for (let i = 0; i < 9; i++) b.pair(GEO.box, { p: [2.15 + Math.cos((i / 9) * TAU) * 0.45, -0.12 + Math.sin((i / 9) * TAU) * 0.45, -2], r: [0, 0, (i / 9) * TAU], s: [0.62, 0.05, 0.24], c: STEEL });
  b.pair(lathe([[0.8, 6.8], [0.94, 7.3], [0.86, 8.25], [0.74, 8.2], [0.6, 7.2], [0.5, 7]], 20), { p: [2.15, -0.12, 0], c: SLATE, smooth: true });
  for (let i = 0; i < 12; i++) b.pair(GEO.box, { p: [2.15 + Math.cos((i / 12) * TAU) * 0.93, -0.12 + Math.sin((i / 12) * TAU) * 0.93, 7.75], r: [0, 0, (i / 12) * TAU], s: [0.09, 0.3, 1], c: DARK });
  b.pair(GEO.cyl20, { p: [2.15, -0.12, 7.15], r: [Math.PI / 2, 0, 0], s: [0.6, 0.1, 0.6], c: TEAL, g: 3 });
  // main wings: cranked, swept, with drooped tips
  const W = wing([[2.6, -0.15, 1.3, 6.6, 0.1], [4.4, 0.05, 2.1, 4.7, 0.09], [6.6, 0.28, 3.3, 3.1, 0.08], [8.3, 0.3, 4.4, 2.1, 0.08], [9.1, -0.35, 5.2, 1.3, 0.08]], { m: 8, steps: 4 });
  b.pair(W, { smooth: true, paint: (x, y, z) => (x > 8.25 ? ORANGE : x > 6.3 && x < 6.9 ? ORANGE : x > 3.1 && x < 3.3 ? SLATE : y < lerp(-0.15, 0.3, sat((x - 2.6) / 5)) - 0.02 ? 0xb9b6ae : CREAM) });
  b.add(GEO.ico0, { p: [9.15, -0.3, 4.7], s: 0.16, c: 0x50ff9a, g: 4 }); b.add(GEO.ico0, { p: [-9.15, -0.3, 4.7], s: 0.16, c: 0xff4a3a, g: 4 });
  // canards, tail fins, ventral strakes
  b.pair(wing([[0.75, -0.1, -5, 1.8, 0.1], [1.9, 0.06, -4.6, 1.1, 0.09], [2.7, 0.12, -4.2, 0.6, 0.09]]), { smooth: true, c: ORANGE });
  b.pair(wing([[2.3, 0.6, 5.2, 3.5, 0.09], [2.75, 1.9, 6.2, 2.4, 0.08], [3.25, 3.2, 7.3, 1.3, 0.08]]), { smooth: true, paint: (x, y) => (y > 2.5 ? ORANGE : y > 1.3 && y < 1.55 ? SLATE : CREAM) });
  b.pair(wing([[1.9, -0.9, 5, 2.4, 0.09], [2.35, -1.8, 5.9, 1.1, 0.08]]), { smooth: true, c: SLATE });
  // cannons, feeds and missile pods
  const [mx, my, mz] = MUZZLE;
  b.pair(loft([[-2.4, 0.2, 0.2], [-1.6, 0.36, 0.34, 0, 3], [1.8, 0.38, 0.36, 0, 3], [3, 0.14, 0.14]], { seg: 12 }), { p: [mx, my, 0], smooth: true, c: SLATE });
  b.pair(lathe([[0.1, -6], [0.1, mz], [0.21, mz], [0.21, -5.8], [0.13, -5.7], [0.13, -5.2], [0.19, -5.1], [0.19, -4.7], [0.13, -4.6], [0.13, -2], [0.02, -2]], 12), { p: [mx, my, 0], smooth: true, paint: (x, y, z) => (z < -5.75 ? ORANGE : DARK) });
  b.pair(horn([[mx - 0.3, my + 0.2, 1], [mx - 0.7, my + 0.1, 1.6], [2.4, -1, 2.2]], 0.1, 0.1, { seg: 6 }), { c: STEEL, smooth: true });
  b.pair(loft([[-1.4, 0.3, 0.26, 0, 3], [-0.8, 0.5, 0.36, 0, 4], [2.2, 0.5, 0.36, 0, 4], [3, 0.26, 0.2]], { seg: 14 }), { p: [1.05, -1.3, 0], smooth: true, c: SLATE });
  for (const x of [0.82, 1.28]) b.pair(GEO.cyl12, { p: [x, -1.3, -1.36], r: [Math.PI / 2, 0, 0], s: [0.15, 0.3, 0.15], c: ORANGE });
  b.add(horn([[0, -0.3, -9.6], [0, -0.33, -11.2]], 0.035, 0.015, { seg: 5, rows: 3 }), { c: STEEL });
  b.add(GEO.ico0, { p: [0, 1.66, 2.6], s: 0.13, c: 0xffffff, g: 2.5 });
  return b.done();
}

// Landing gear. Hips sit in the belly, feet reach for the ground, IK finds the knees.
const WHEEL = 0.46, UP1 = 1.5, LO1 = 1.35;
const LEGS = [{ hip: [0, -0.5, -4.6], foot: [0, -3.25, -5.3] }, { hip: [1.5, -0.95, 2.1], foot: [2.7, -3.25, 2.9] }, { hip: [-1.5, -0.95, 2.1], foot: [-2.7, -3.25, 2.9] }].map((l) => ({ hip: new THREE.Vector3(...l.hip), foot: new THREE.Vector3(...l.foot) }));
function gearParts() {
  const up = new Build().add(loft([[-0.1, 0.17, 0.17], [0.3, 0.2, 0.24, 0, 4], [1.1, 0.15, 0.17, 0, 4], [UP1, 0.17, 0.17]], { seg: 10, steps: 2 }), { c: CREAM, smooth: true }).add(GEO.cyl12, { p: [0, 0, UP1], r: [0, 0, Math.PI / 2], s: [0.2, 0.5, 0.2], c: STEEL, smooth: true }).add(GEO.cyl6, { p: [0, 0.24, 0.75], r: [Math.PI / 2, 0, 0], s: [0.06, 1.1, 0.06], c: STEEL }).done();
  const lo = new Build().add(lathe([[0.14, 0], [0.14, 0.7], [0.085, 0.72], [0.085, LO1]], 10), { c: STEEL, smooth: true }).add(GEO.box, { p: [0, 0.15, 0.3], s: [0.1, 0.16, 0.5], c: ORANGE }).add(GEO.cyl12, { p: [0, 0, LO1], r: [0, 0, Math.PI / 2], s: [0.1, 0.7, 0.1], c: STEEL }).done();
  const wh = new Build(); for (const x of [-0.24, 0.24]) { wh.add(lathe([[0.2, -0.1], [WHEEL * 0.86, -0.12], [WHEEL, -0.06], [WHEEL, 0.06], [WHEEL * 0.86, 0.12], [0.2, 0.1]], 18), { p: [x, 0, 0], r: [0, Math.PI / 2, 0], c: 0x24262b, smooth: true, g: 0 }); wh.add(GEO.cyl6, { p: [x, 0, 0], r: [0, 0, Math.PI / 2], s: [0.19, 0.26, 0.19], c: STEEL }); }
  return [up, lo, wh.done()];
}

const flameMat = () => new THREE.ShaderMaterial({
  uniforms: { uP: { value: 0 }, uB: { value: 0 }, uTime: atmo.uTime, uNoise: atmo.uNoise }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: 'varying vec3 vO, vN, vP; void main(){ vO = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalMatrix*normal; vP = mv.xyz; gl_Position = projectionMatrix*mv; }',
  fragmentShader: `varying vec3 vO, vN, vP; uniform float uP, uB, uTime; uniform sampler2D uNoise;
void main(){ float k = vO.z; float f = abs(dot(normalize(vN), normalize(-vP))); float n = texture2D(uNoise, vec2(atan(vO.y,vO.x)*0.16, k*0.5 - uTime*2.6)).r;
float d = 0.72 + 0.5*pow(0.5+0.5*cos(k*(26.0-8.0*uB)), 3.0)*(1.0-k); float a = pow(1.0-k, 1.5)*pow(f, 1.3)*(0.5+n)*d*uP;
vec3 c = mix(vec3(0.5,3.4,3.3), vec3(3.4,5.2,6.0), pow(f,3.0)*(1.0-k)); gl_FragColor = vec4(c*a, 1.0); }`,
});

const v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion(), K = new THREE.Vector3(), E = new THREE.Vector3(), POLE = new THREE.Vector3(0, 0.1, 1), UP = new THREE.Vector3(0, 1, 0), e = new THREE.Euler(0, 0, 0, 'YXZ');

export class Ship {
  constructor(scene) {
    this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g);
    this.mat = hullMaterial({ coat: 0.8 }); this.flash = this.mat.userData.flash;
    this.hull = new THREE.Mesh(kestrel(), this.mat); this.hull.castShadow = true; this.hull.receiveShadow = true; this.g.add(this.hull);

    // Control surfaces hinge on their leading edges.
    const ail = new Build().add(wing([[0, 0, 0.55, 1.1, 0.1], [3.3, 0.22, 0.45, 0.8, 0.1]]), { smooth: true, c: ORANGE }).done(), brk = new Build().add(GEO.box, { p: [0, 0, 0.8], s: [0.9, 0.08, 1.6], c: ORANGE }).add(GEO.box, { p: [0, -0.06, 0.8], s: [0.7, 0.06, 1.3], c: DARK }).done();
    this.ail = [1, -1].map((s) => { const m = new THREE.Mesh(ail, this.mat), h = new THREE.Group(); h.position.set(s * 4.5, 0.07, 4.02); h.scale.x = s; h.rotation.y = -0.25 * s; m.castShadow = true; h.add(m); this.g.add(h); return m; });
    this.brk = [1, -1].map((s) => { const m = new THREE.Mesh(brk, this.mat); m.position.set(s * 2.15, 0.92, 1.6); this.g.add(m); return m; });

    const [gu, gl, gw] = gearParts(); this.legs = LEGS.map((l) => { const m = [gu, gl, gw].map((g) => { const k = new THREE.Mesh(g, this.mat); k.castShadow = true; k.visible = false; this.g.add(k); return k; }); return { ...l, m, k: 0 }; }); this.spin = 0;
    G.movers.add(this.hull, ...this.ail, ...this.brk, ...this.legs.flatMap((l) => l.m));

    const fg = new THREE.ConeGeometry(1, 1, 20, 8, true).rotateX(Math.PI / 2).translate(0, 0, 0.5);
    this.fl = [1, -1].map((s) => { const m = new THREE.Mesh(fg, flameMat()); m.position.set(s * 2.15, -0.12, 7.5); m.renderOrder = 4; this.g.add(m); return m; });
    const sg = new THREE.PlaneGeometry(1, 1); this.muz = [-1, 1].map((s) => { const m = new THREE.Mesh(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*3.4; gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 u; uniform float k; void main(){ float r=length(u), a=atan(u.y,u.x); float f=max(0.,1.-r*(1.2+.5*sin(a*5.+k*40.))); gl_FragColor=vec4(vec3(1.8,5.,4.6)*f*f*k,1.); }' })); m.position.set(s * MUZZLE[0], MUZZLE[1], MUZZLE[2] - 0.3); m.renderOrder = 4; this.g.add(m); return m; });

    this.shell = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 20), new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, uTime: atmo.uTime, uNoise: atmo.uNoise }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec3 vN, vP, vO; void main(){ vO=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vP=mv.xyz; gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'varying vec3 vN, vP, vO; uniform float k, uTime; uniform sampler2D uNoise; void main(){ float f=pow(1.-abs(dot(normalize(vN),normalize(vP))),2.2); float n=texture2D(uNoise, vO.xy*.5+vO.z*.3+uTime*.15).b; gl_FragColor=vec4(vec3(.35,1.9,2.)*(f*.9+n*n*.5)*k,1.); }' }));
    this.shell.scale.set(10.6, 5, 11.6); this.shell.visible = false; this.g.add(this.shell);
    this.roll = 0; this.tilt = 0; this.ribs = null; this.smokeT = 0;
  }
  show(on) { if (this.g.visible === on) return; this.g.visible = on; if (!on && this.ribs) { this.ribs.forEach((r) => G.fx.rib.free(r)); this.ribs = null; } }
  // World position of a gun muzzle. side is -1 or 1.
  muzzle(side, out) { return out.set(side * MUZZLE[0], MUZZLE[1], MUZZLE[2]).applyQuaternion(this.g.quaternion).add(this.g.position); }

  // Free placement for the title screen and docks.
  pose(pos, yaw, pitch, roll, power = 0.5) { this.g.position.copy(pos); e.set(pitch, yaw, roll); this.g.quaternion.setFromEuler(e); this.power(power, 0); this.shell.visible = false; this.ail.forEach((m) => (m.rotation.x = 0)); this.brk.forEach((m) => (m.rotation.x = 0)); this.muz.forEach((m) => (m.material.uniforms.k.value = 0)); this.g.updateMatrixWorld(); }

  // Places the legs. gear: 0 stowed, 1 down. deck: height of the ground under the wheels, if any.
  stand(dt, gear, deck, speed) {
    this.spin += (speed * dt) / WHEEL;
    for (const l of this.legs) {
      const on = gear > 0.02; l.m.forEach((m) => (m.visible = on)); if (!on) continue;
      v.copy(l.foot); if (deck !== null) { w.copy(v).applyQuaternion(this.g.quaternion).add(this.g.position); w.y = Math.max(w.y, deck + WHEEL); v.copy(w).sub(this.g.position).applyQuaternion(q.copy(this.g.quaternion).invert()); }
      w.copy(l.hip); w.y += 0.2; w.z += 2.1; v.lerpVectors(w, v, gear); // stowed, the foot folds back against the belly
      twoBone(l.hip, v, POLE, UP1, LO1, K, E); setBone(l.m[0], l.hip, K, UP); setBone(l.m[1], K, E, UP); l.m[2].position.copy(E); l.m[2].rotation.x = -this.spin; for (const m of l.m) m.scale.setScalar(Math.min(1, gear * 3));
    }
  }

  power(p, b) { const t = atmo.uTime.value; this.fl.forEach((m, i) => { const k = 1 + 0.06 * Math.sin(t * 57 + i * 2); m.scale.set(0.66 + b * 0.16, 0.66 + b * 0.16, (1.6 + p * 4 + b * 7) * k); m.material.uniforms.uP.value = 0.35 + p * 0.65 + b * 0.7; m.material.uniforms.uB.value = b; }); }

  update(dt, P) {
    this.roll = damp(this.roll, clamp(P.yawV * 0.62 - P.strafe * 0.42, -1.15, 1.15), 6, dt); this.tilt = damp(this.tilt, clamp(P.pitchV * 0.16, -0.3, 0.3), 6, dt);
    const s = G.settings.shake ? P.shake * P.shake * 0.05 : 0, t = G.time;
    this.g.position.copy(P.pos); this.g.position.y += P.grounded ? -P.sink : Math.sin(t * 1.4) * 0.12;
    e.set(P.pitch + this.tilt + s * Math.sin(t * 51), P.yaw + P.yawV * 0.07, this.roll + P.spin + s * Math.sin(t * 43)); this.g.quaternion.setFromEuler(e); this.g.updateMatrixWorld();
    const pw = clamp(P.vel.length() / (P.cruise || 150), 0, 1.2); this.power(pw, P.boost);
    this.stand(dt, P.gear, P.grounded ? P.deckY : null, P.grounded ? P.vel.length() : 0);
    this.ail[0].rotation.x = clamp(-this.roll * 0.3 + P.pitchV * 0.25 + P.yawV * 0.3, -0.5, 0.5); this.ail[1].rotation.x = clamp(this.roll * 0.3 + P.pitchV * 0.25 - P.yawV * 0.3, -0.5, 0.5);
    this.open = damp(this.open || 0, P.braking ? 1 : 0, 8, dt); this.brk.forEach((m) => (m.rotation.x = -this.open * 0.95));
    this.muz.forEach((m, i) => { const r = P.recoil[i]; m.material.uniforms.k.value = r > 0.5 ? r : 0; });
    this.shell.visible = P.shieldFx > 0.02; this.shell.material.uniforms.k.value = P.shieldFx; this.flash.value = P.hurtFx * 0.9;

    // Wingtip trails show up in hard turns and under boost.
    if (!this.ribs && this.g.visible) { this.ribs = [1, -1].map(() => G.fx.rib.take(0xbfeff2, 0.16)); for (const r of this.ribs) if (r) { r.near = true; r.gain = 0; } }
    this.ribs?.forEach((r, i) => { if (!r) return; w.set(i ? -9.1 : 9.1, -0.35, 5.8).applyQuaternion(this.g.quaternion).add(this.g.position); G.fx.rib.push(r, w, dt); r.gain = damp(r.gain, clamp(Math.abs(P.yawV) * 0.35 + Math.abs(P.pitchV) * 0.35 + P.boost * 0.6 + (P.rollT > 0 ? 0.7 : 0) - 0.18, 0, 0.5), 6, dt); });
    const hurt = 1 - P.hull / P.maxHull; if (hurt > 0.5 && Math.random() < dt * 26 * hurt) { w.set(rand(-1.5, 1.5), 0.6, 4).applyQuaternion(this.g.quaternion).add(this.g.position); G.fx.puff(w, v.copy(P.vel).multiplyScalar(0.55), 0.9, 0.9, 0.16, 0.45); if (hurt > 0.75) G.fx.glow(w, v.copy(P.vel).multiplyScalar(0.9), 1.2, 0.12, [5, 1.6, 0.5]); }
  }
}
