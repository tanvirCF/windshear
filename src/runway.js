// Haven's runway: a floating strip south of the town where every flight from home begins.
import * as THREE from 'three';
import { G } from './game.js';
import { atmo } from './atmosphere.js';
import { hullMaterial } from './models.js';
import { SUN_LAYER } from './volumetric.js';
import { lathe, loft, panels } from './procgen.js';
import { Build, GEO, rng } from './util.js';

export const RW = { x: 60, y: 250, z: 1570, L: 480, W: 46 };
export const GEAR = 3.25;                  // height of the ship's centre when its wheels are down
const S = RW.L / 2, H = RW.W / 2, APRON = [H - 1, 84, 92, S]; // apron: x from, x to, z from, z to
export const runwaySpot = () => ({ x: RW.x, y: RW.y + GEAR, z: RW.z + S - 44, yaw: 0, ground: true });

function strip() {
  const b = new Build(), r = rng(8), D = 0x565b63, D2 = 0x4c5159, PAINT = 0xf2ead8, O = 0xd9603f, ST = 0x8c8f98;
  for (let z = -S, i = 0; z < S; z += 24, i++) for (let j = 0; j < 4; j++) b.add(GEO.box, { p: [-H + (j + 0.5) * (RW.W / 4), -0.6, z + 12], s: [RW.W / 4 - 0.14, 1.2, 23.86], c: new THREE.Color((i + j) % 2 ? D : D2).multiplyScalar(0.92 + r() * 0.16).getHex() });
  b.add(GEO.box, { p: [0, -2.2, 0], s: [RW.W - 2, 2.2, RW.L - 2], c: 0x2f333b });
  const mark = (x, z, w, l, c = PAINT) => b.add(GEO.box, { p: [x, 0.02, z], s: [w, 0.06, l], c });
  for (let z = -S + 62; z < S - 60; z += 24) mark(0, z, 0.9, 12);
  for (const e of [-1, 1]) { for (let i = -5; i <= 5; i++) if (i) mark(i * 3.4, e * (S - 20), 1.7, 20); mark(0, e * (S - 6), RW.W - 5, 1.6, O); for (const x of [-9, 9]) mark(x, e * (S - 74), 3.4, 26); }
  for (const s of [-1, 1]) { mark(s * (H - 2), 0, 0.5, RW.L - 8); b.add(GEO.box, { p: [s * (H + 0.7), -0.7, 0], s: [1.6, 1.8, RW.L], c: O }); }
  // the launch spot: a box to park in and an arrow out of it
  const pz = S - 44; for (const s of [-1, 1]) { mark(s * 11, pz, 0.5, 22, O); mark(s * 1.5, pz - 20, 0.5, 6, O); } mark(0, pz + 11, 22.5, 0.5, O);
  // girders and lift engines below
  for (let z = -S + 30, i = 0; z <= S - 30; z += 70, i++) {
    b.add(loft([[-16, 1.5, 0.9, 0, 4], [-10, 3, 2, -1.5, 4], [10, 3, 2, -1.5, 4], [16, 1.5, 0.9, 0, 4]], { seg: 12, steps: 2 }), { p: [0, -4.4, z], r: [0, Math.PI / 2, 0], c: ST, smooth: true });
    for (const s of [-1, 1]) { b.add(lathe([[2.4, -4], [5.4, -3], [6, 2], [4.4, 5], [1, 6]], 18), { p: [s * 15, -9, z], r: [-Math.PI / 2, 0, 0], smooth: true, paint: panels([ST, 0x7c808b], { size: 2, seed: i }) }); b.add(GEO.cyl20, { p: [s * 15, -12.6, z], s: [3.4, 0.5, 3.4], c: 0x49e0d0, g: 2.6 }); b.add(GEO.box, { p: [s * 15, -4, z], s: [2, 6, 2], c: 0x2f333b }); }
  }
  // apron, hangar, tower
  const ax = (APRON[0] + APRON[1]) / 2, az = (APRON[2] + APRON[3]) / 2; b.add(GEO.box, { p: [ax, -0.62, az], s: [APRON[1] - APRON[0], 1.2, APRON[3] - APRON[2]], c: 0x5b5f66 }); b.add(GEO.box, { p: [ax, -2.4, az], s: [APRON[1] - APRON[0] - 3, 2.4, APRON[3] - APRON[2] - 3], c: 0x2f333b });
  for (const [x, z] of [[40, 110], [70, 110], [40, 220], [70, 220]]) { b.add(lathe([[2.4, -4], [5.4, -3], [6, 2], [4.4, 5], [1, 6]], 18), { p: [x, -10, z], r: [-Math.PI / 2, 0, 0], c: ST, smooth: true }); b.add(GEO.cyl20, { p: [x, -13.6, z], s: [3.4, 0.5, 3.4], c: 0x49e0d0, g: 2.6 }); }
  const roof = new THREE.CylinderGeometry(17, 17, 46, 18, 1, true, 0, Math.PI).rotateX(-Math.PI / 2).rotateZ(Math.PI / 2); // half-pipe hangar, open toward the strip
  const hx = 58, hz = 196; b.add(roof, { p: [hx, 1, hz], r: [0, Math.PI / 2, 0], smooth: true, paint: (x, y, z) => (Math.abs(z) > 20 ? O : Math.floor((z + 50) / 6) % 2 ? 0xe9dfc9 : 0xd8ccb2) }); b.add(roof, { p: [hx, 1, hz], r: [0, Math.PI / 2, 0], s: [-0.95, 0.95, 0.99], c: 0x4b4f58, smooth: true });
  b.add(GEO.box, { p: [hx + 22, 7, hz], s: [0.8, 14, 30], c: 0xb9ae98 }); for (let i = -2; i <= 2; i++) b.add(GEO.box, { p: [hx + 2, 15.2 - Math.abs(i) * 1.5, hz + i * 5], s: [30, 0.3, 0.8], c: 0xffd9a0, g: 0.7 });
  for (let i = 0; i < 9; i++) { const s = 1.6 + r() * 1.4; b.add(GEO.box, { p: [hx + 8 + r() * 11, s / 2, hz - 11 + r() * 22], r: [0, r(), 0], s: [s * 1.3, s, s], c: [0xd9a441, 0x3f8f92, 0xd9603f, 0x8c8078][i % 4] }); }
  const tx = 66, tz = 128; b.add(lathe([[5, 0], [3.4, 5], [3, 22], [6.4, 25.5], [6.8, 26.2]], 12), { p: [tx, 0, tz], r: [-Math.PI / 2, 0, 0], smooth: true, c: 0xe9dfc9 }); b.add(lathe([[6.4, 26.2], [7.2, 31]], 12), { p: [tx, 0, tz], r: [-Math.PI / 2, 0, 0], c: 0x0d2733, g: -1 }); b.add(lathe([[7.8, 31], [7.8, 32.2], [1, 34.4], [0.2, 42]], 12), { p: [tx, 0, tz], r: [-Math.PI / 2, 0, 0], c: O }); b.add(GEO.ico0, { p: [tx, 42.5, tz], s: 0.7, c: 0xff4a3a, g: 4 }); for (let i = 0; i < 3; i++) b.add(GEO.cyl12, { p: [tx, 9 + i * 5, tz], s: [3.5, 0.5, 3.5], c: O });
  b.add(GEO.cyl6, { p: [-H + 1, 5, S - 90], s: [0.14, 10, 0.14], c: 0xe9dfc9 }); b.add(new THREE.ConeGeometry(0.9, 5, 10, 1, true), { p: [-H + 3.4, 9.6, S - 90], r: [0, 0, Math.PI / 2 - 0.25], c: O });
  return b.done();
}

// All the strip's lamps are one instanced mesh. aL: blink group and phase.
function lamps() {
  const L = []; for (let z = -S + 10; z <= S - 10; z += 20) for (const s of [-1, 1]) L.push([s * (H - 0.6), 0.5, z, 1, 0.86, 0.6, 0, 0]);
  for (let i = 0; i < 22; i++) L.push([0, 0.16, S - 66 - i * 18, 0.3, 1, 0.9, 1, i / 22]);              // running lights that chase down the centre line
  for (let i = -9; i <= 9; i++) { L.push([i * 2.3, 0.4, S - 2, 0.2, 1, 0.45, 0, 0]); L.push([i * 2.3, 0.4, -S + 2, 1, 0.16, 0.1, 0, 0]); }
  for (let i = 0; i < 4; i++) L.push([-H + 4 + i * 1.6, 0.8, S - 130, 1, i < 2 ? 0.15 : 1, i < 2 ? 0.1 : 0.9, 0, 0]);
  const g = new THREE.SphereGeometry(0.34, 8, 6), m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
    uniforms: { ...atmo }, vertexShader: 'attribute vec2 aL; varying vec3 vC; uniform float uTime, uNight; void main(){ float k = aL.x > 0.5 ? 0.15 + 4.0*pow(fract(aL.y + uTime*0.9), 6.0) : 1.0; vC = instanceColor*k*mix(2.2, 5.5, uNight); vec4 w = modelMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0); float d = distance(w.xyz, cameraPosition); gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*(1.0 + d*0.0032), 1.0); }',
    fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.0); }' }), L.length), m4 = new THREE.Matrix4(), c = new THREE.Color(), a = new Float32Array(L.length * 2);
  L.forEach((l, i) => { m.setMatrixAt(i, m4.makeTranslation(l[0], l[1], l[2])); m.setColorAt(i, c.setRGB(l[3], l[4], l[5])); a[i * 2] = l[6]; a[i * 2 + 1] = l[7]; }); g.setAttribute('aL', new THREE.InstancedBufferAttribute(a, 2)); m.frustumCulled = false; return m;
}

let geo = null, mat = null; // painted steel and asphalt: nothing here is polished
export class Runway {
  constructor(world) {
    this.world = world; this.g = new THREE.Group(); this.g.position.set(RW.x, RW.y, RW.z); const m = new THREE.Mesh((geo ??= strip()), (mat ??= hullMaterial({ metal: 0.12, dull: 0.26 }))); m.castShadow = m.receiveShadow = true; m.layers.enable(SUN_LAYER); this.lamps = lamps(); this.g.add(m, this.lamps); world.scene.add(this.g); this.g.updateMatrixWorld(true);
    // You can dock here as well: taxi in, stop, press F.
    this.dock = { pos: new THREE.Vector3(RW.x, RW.y + 2, RW.z + S - 44), name: 'Haven', label: 'Haven runway', key: '0,0', runway: true }; world.docks.push(this.dock); world.runway = this;
    const box = (x0, x1, y0, y1, z0, z1, deck) => ({ deck, test: (p, r) => { const x = p.x - RW.x, y = p.y - RW.y, z = p.z - RW.z; return x > x0 - r && x < x1 + r && y > y0 - r && y < y1 + r && z > z0 - r && z < z1 + r; } });
    this.blocks = [box(-H - 1.5, H + 1.5, -13, 0, -S, S, true), box(H, APRON[1], -13, 0, APRON[2], APRON[3], true), box(58 - 17, 58 + 23, 0, 18, 196 - 24, 196 + 24), box(66 - 7, 66 + 7, 0, 36, 128 - 7, 128 + 7)]; for (const b of this.blocks) G.combat.blocks.add(b);
  }
  // Height of the deck under a point, or null when there is no deck there.
  deck(p) { const x = p.x - RW.x, z = p.z - RW.z; return (Math.abs(x) < H + 1.5 && Math.abs(z) < S) || (x > 0 && x < APRON[1] && z > APRON[2] && z < APRON[3]) ? RW.y : null; }
  left(p) { return p.z - (RW.z - S); } // metres to the far end
  update() {}
  dispose() { this.world.scene.remove(this.g); this.lamps.material.dispose(); this.lamps.dispose(); for (const b of this.blocks) G.combat.blocks.delete(b); this.world.docks.splice(this.world.docks.indexOf(this.dock), 1); this.world.runway = null; }
}
