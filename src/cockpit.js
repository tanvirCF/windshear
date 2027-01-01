// Canopy, dashboard with live instruments, the pilot's arms, guns and the lucky charm. Drawn in its own
// scene after the world so it never clips through scenery.
import * as THREE from 'three';
import { G } from './game.js';
import { Build, GEO, TAU, clamp, damp, lerp, rng, sat } from './util.js';
import { atmo, ATMO_GLSL } from './atmosphere.js';
import { finish } from './models.js';
import { horn, lathe, loft } from './procgen.js';
import { setBone, twoBone } from './ik.js';

const C = { ink: '#0b1a22', paper: '#f3ead8', teal: '#49e0d0', coral: '#ff5a43', amber: '#ffb648', dim: 'rgba(243,234,216,.34)' };
const F = (s, w = 600) => `${w} ${s}px "Barlow Condensed", sans-serif`;
const v = new THREE.Vector3(), q = new THREE.Quaternion();

// The same physically based finish as the hulls, but without world fog. uRot turns view
// directions into world ones, so metal and glass in here reflect the real sky.
const uRot = { value: new THREE.Matrix3() };
function mat() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0, fog: false });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, atmo, { uRot });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vGlow; varying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow; vOP = position*9.0;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vGlow; varying vec3 vOP; uniform mat3 uRot;\n${ATMO_GLSL}`)
      .replace('#include <roughnessmap_fragment>', finish(0.45, 0.1)).replace('#include <metalnessmap_fragment>', 'float metalnessFactor = bare;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb*max(vGlow, 0.0) + envSpec(uRot*normalize(-vViewPosition), uRot*normal, mix(vec3(0.04), diffuseColor.rgb, metalnessFactor), roughnessFactor)*0.6;');
  };
  return m;
}
const tube = (pts, r, flat = 1) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 30, r, 8); return g; };

/* ---------- the pilot ---------- */
const JACKET = 0x3a5f62, CUFF = 0xe9dfc9, GLOVE = 0x8a5a36, UPPER = 0.42, FORE = 0.39;
// A right hand closed round a grip. Wrist at the origin, knuckles toward +Z, thumb side up.
function hand() {
  const b = new Build(), o = { smooth: true, c: GLOVE };
  b.add(loft([[-0.02, 0.027, 0.03], [0.01, 0.022, 0.032], [0.045, 0.02, 0.046, 0, 3], [0.085, 0.018, 0.047, 0, 3], [0.1, 0.011, 0.04, 0, 3]], { seg: 16, steps: 4 }), o);
  for (let i = 0; i < 4; i++) { const y = 0.034 - i * 0.0225, l = [0.96, 1.05, 1, 0.84][i]; b.add(horn([[0.006, y, 0.082], [0.009, y, 0.082 + 0.036 * l], [-0.016, y, 0.082 + 0.05 * l], [-0.046, y, 0.082 + 0.03 * l], [-0.052, y, 0.072]], 0.0125, 0.0098, { seg: 9, rows: 16 }), o); b.add(GEO.ico1, { p: [0.013, y, 0.09], s: [0.008, 0.009, 0.012], c: 0x6d4528, smooth: true }); }
  b.add(horn([[-0.008, 0.03, 0.026], [-0.032, 0.046, 0.05], [-0.047, 0.045, 0.082], [-0.05, 0.036, 0.1]], 0.0165, 0.0115, { seg: 9 }), o);
  b.add(lathe([[0.03, -0.055], [0.0375, -0.045], [0.037, -0.012], [0.03, -0.004]], 16), { smooth: true, c: CUFF }); b.add(GEO.box, { p: [0.034, 0, -0.028], s: [0.01, 0.022, 0.016], c: 0xd9a441 }); return b.done();
}
function sleeve(l, r0, r1, cuff) { // folds of cloth, tighter toward the joint
  const K = []; for (let i = 0; i <= 14; i++) { const t = i / 14, k = lerp(r0, r1, t) * (1 + 0.075 * Math.sin(i * 2.4) * (0.4 + Math.abs(t - 0.5) * 1.4)); K.push([t * l, k, k * 0.96, 0.003 * Math.sin(i * 1.7), 2.1]); }
  const b = new Build().add(loft(K, { seg: 16, steps: 3 }), { smooth: true, paint: (x, y, z) => (cuff && z > l - 0.05 ? CUFF : cuff && z > l - 0.066 ? 0xd9603f : JACKET) }); if (!cuff) b.add(GEO.ico2, { p: [0, 0, l], s: r1 * 1.04, c: JACKET, smooth: true }); return b.done();
}
const BP = { up: new THREE.Vector3(0, 1, 0), knee: new THREE.Vector3(), end: new THREE.Vector3(), t: new THREE.Vector3(), p: new THREE.Vector3(), w: new THREE.Vector3() };

export class Cockpit {
  constructor() {
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(60, 1, 0.05, 40);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.hemi = new THREE.HemisphereLight(0xffffff, 0x555555, 1); this.glow = new THREE.PointLight(0x49e0d0, 0.5, 2.4, 1.5); this.glow.position.set(0, -0.3, -0.75);
    this.flash = new THREE.PointLight(0x8ffff0, 0, 9, 1.4); this.flash.position.set(0, -0.8, -3.6);
    this.scene.add(this.sun, this.sun.target, this.hemi, this.glow, this.flash);
    this.rig = new THREE.Group(); this.scene.add(this.rig);
    const M = mat(), shell = 0x4a5160, dark = 0x1f242e, cream = 0xe9dfc9, orange = 0xd9603f;

    /* dashboard */
    const sh = new THREE.Shape(); sh.moveTo(-1.9, -1); sh.lineTo(-1.9, -0.33); sh.bezierCurveTo(-1.5, -0.34, -1.1, -0.445, -0.72, -0.452); sh.bezierCurveTo(-0.5, -0.452, -0.38, -0.408, -0.24, -0.402); sh.lineTo(0.24, -0.402); sh.bezierCurveTo(0.38, -0.408, 0.5, -0.452, 0.72, -0.452); sh.bezierCurveTo(1.1, -0.445, 1.5, -0.34, 1.9, -0.33); sh.lineTo(1.9, -1);
    const hood = new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 14 });
    const b = new Build(); b.add(hood, { p: [0, 0, -1.42], c: shell, smooth: true });
    b.add(GEO.box, { p: [0, -0.553, -1.235], r: [-0.28, 0, 0], s: [0.44, 0.262, 0.07], c: dark });
    b.pair(GEO.box, { p: [0.47, -0.563, -1.2], r: [-0.28, -0.22, 0], s: [0.385, 0.236, 0.07], c: dark });
    b.pair(GEO.box, { p: [0.86, -0.565, -1.13], r: [-0.3, -0.45, 0], s: [0.26, 0.2, 0.05], c: dark });
    for (let i = 0; i < 5; i++) b.pair(GEO.cyl12, { p: [0.8 + (i % 3) * 0.055, -0.54 - Math.floor(i / 3) * 0.055, -1.125 + (i % 3) * 0.027], r: [1.2, 0, 0], s: [0.0125, 0.02, 0.0125], c: [cream, orange, 0x49e0d0, 0xffb648, cream][i], g: i === 2 || i === 3 ? 1.2 : 0 });
    b.pair(GEO.box, { p: [0.255, -0.418, -1.262], s: [0.01, 0.024, 0.02], c: orange });
    this.rig.add(new THREE.Mesh(b.done(), M));

    /* instruments */
    const screen = (W, H, x, y, z, ry, pw) => {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, (pw * H) / W), new THREE.MeshBasicMaterial({ map: t, fog: false, color: new THREE.Color(1.5, 1.5, 1.5) })); m.position.set(x, y, z); m.rotation.set(-0.28, ry, 0, 'YXZ'); this.rig.add(m); return { c: cv.getContext('2d'), t, W, H };
    };
    this.mid = screen(420, 240, 0, -0.541, -1.192, 0, 0.402); this.left = screen(360, 210, -0.462, -0.551, -1.158, 0.22, 0.334); this.rightS = screen(360, 210, 0.462, -0.551, -1.158, -0.22, 0.334);

    /* canopy frame */
    this.frame = new THREE.Group(); this.rig.add(this.frame);
    const f = new Build(), strut = tube([[1.34, -0.5, -1.15], [1.24, -0.1, -1.26], [1.03, 0.36, -1.22], [0.66, 0.76, -0.98], [0, 0.93, -0.82]], 0.036), inner = tube([[1.3, -0.5, -1.12], [1.2, -0.1, -1.22], [0.995, 0.35, -1.185], [0.635, 0.735, -0.95], [0, 0.9, -0.79]], 0.014);
    f.pair(strut, { c: shell, smooth: true }); f.pair(inner, { c: cream, smooth: true });
    for (let i = 0; i < 4; i++) { const t = [[1.235, -0.1, -1.215], [1.15, 0.13, -1.22], [1.005, 0.36, -1.18], [0.83, 0.57, -1.08]][i]; f.pair(GEO.cyl6, { p: t, r: [Math.PI / 2, 0, 0], s: [0.011, 0.05, 0.011], c: 0x8f97a6 }); }
    this.frame.add(new THREE.Mesh(f.done(), M));

    /* nose and guns */
    const nb = new Build();
    nb.add(GEO.cyl12, { p: [0, -1.62, -5.2], r: [-Math.PI / 2 - 0.06, 0, 0], s: [1, 6.4, 1], c: cream, smooth: true, f: (p) => { const k = lerp(0.84, 0.13, p.y + 0.5); p.x *= k * 1.15; p.z *= k * 0.62; } });
    nb.add(GEO.box, { p: [0, -1.24, -4.7], r: [-0.1, 0, 0], s: [0.09, 0.05, 4.6], c: orange });
    nb.pair(GEO.box, { p: [0.47, -1.44, -4.6], r: [0.02, 0.14, -0.5], s: [0.1, 0.03, 2], c: orange });
    nb.add(GEO.cyl6, { p: [0, -1.63, -8.9], r: [Math.PI / 2, 0, 0], s: [0.025, 1.3, 0.025], c: 0x8f97a6 });
    this.rig.add(this.nose = new THREE.Mesh(nb.done(), M));
    const gb = new Build();
    gb.add(GEO.box, { p: [0, -0.02, 1.1], s: [0.3, 0.26, 2], c: shell }); gb.add(GEO.cyl12, { p: [0, 0, -0.9], r: [Math.PI / 2, 0, 0], s: [0.085, 2.4, 0.085], c: dark });
    for (let i = 0; i < 4; i++) gb.add(GEO.cyl12, { p: [0, 0, -0.2 - i * 0.3], r: [Math.PI / 2, 0, 0], s: [0.125, 0.09, 0.125], c: i === 3 ? orange : 0x6d7585 });
    gb.add(GEO.cyl12, { p: [0, 0, -2.1], r: [Math.PI / 2, 0, 0], s: [0.12, 0.34, 0.12], c: 0x6d7585 });
    const gg = gb.done(); this.guns = [-1, 1].map((s) => { const m = new THREE.Mesh(gg, M); m.position.set(s * 2.15, -1.22, -3.9); m.rotation.y = s * 0.035; this.rig.add(m); return m; });
    const mz = new THREE.PlaneGeometry(1, 1), mm = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform float k; void main(){ float r=length(u), a=atan(u.y,u.x); float f=max(0.,1.-r*(1.15+.55*sin(a*5.+k*40.))); gl_FragColor=vec4(vec3(1.5,4.2,3.7)*f*f*k,1.);}' });
    this.muz = this.guns.map((g) => { const m = new THREE.Mesh(mz, mm()); m.scale.setScalar(1.0); m.position.set(0, 0, -2.5); g.add(m); return m; });

    /* stick, throttle and the arms that work them */
    const con = new Build(); con.pair(loft([[-0.8, 0.07, 0.03, 0, 4], [-0.74, 0.095, 0.05, 0, 4], [-0.25, 0.1, 0.05, 0, 4]], { seg: 16, steps: 2 }), { p: [0.5, -0.45, 0], c: shell, smooth: true }); con.pair(GEO.box, { p: [0.5, -0.402, -0.64], s: [0.12, 0.006, 0.26], c: dark }); this.console = new THREE.Mesh(con.done(), M);
    const st = new Build().add(lathe([[0.03, 0], [0.034, 0.012], [0.014, 0.03], [0.012, 0.06]], 14), { r: [-Math.PI / 2, 0, 0], c: dark, smooth: true }).add(loft([[0.05, 0.015, 0.018], [0.08, 0.02, 0.024], [0.14, 0.017, 0.022], [0.172, 0.022, 0.026], [0.19, 0.016, 0.02]], { seg: 14, steps: 3 }), { r: [-Math.PI / 2, 0, 0], c: 0x2a2f38, smooth: true }).add(GEO.cyl12, { p: [-0.006, 0.193, 0.004], s: [0.007, 0.01, 0.007], c: 0xff5a43, g: 0.8 }).add(GEO.box, { p: [0, 0.155, -0.026], r: [0.25, 0, 0], s: [0.01, 0.026, 0.01], c: orange }).done();
    const th = new Build().add(GEO.box, { p: [0, 0.055, 0], s: [0.014, 0.12, 0.03], c: 0x6d7585 }).add(loft([[-0.036, 0.016, 0.02], [0, 0.021, 0.026], [0.036, 0.016, 0.02]], { seg: 12 }), { p: [0, 0.128, 0], r: [Math.PI / 2, 0, 0], c: 0x2a2f38, smooth: true }).add(GEO.box, { p: [0, 0.172, 0], s: [0.024, 0.01, 0.03], c: orange }).done();
    const pb = new Build().add(GEO.cyl12, { p: [0, 0.012, 0], s: [0.024, 0.03, 0.024], c: dark }).add(GEO.cyl12, { p: [0, 0.032, 0], s: [0.017, 0.018, 0.017], c: 0x49e0d0, g: 0.9 }).done();
    this.pit = new THREE.Group(); this.rig.add(this.pit); this.stick = new THREE.Mesh(st, M); this.lever = new THREE.Mesh(th, M); this.button = new THREE.Mesh(pb, M); this.stick.position.set(0.5, -0.4, -0.68); this.button.position.set(-0.43, -0.402, -0.76); this.pit.add(this.console, this.stick, this.lever, this.button);
    const hg = hand(), ug = sleeve(UPPER, 0.07, 0.055, false), fg = sleeve(FORE, 0.056, 0.038, true); this.arms = [1, -1].map((s) => { const a = { s, root: new THREE.Vector3(s * 0.34, -0.47, 0.03), up: new THREE.Mesh(ug, M), fore: new THREE.Mesh(fg, M), hand: new THREE.Mesh(hg, M), t: new THREE.Vector3(s * 0.44, -0.3, -0.56) }; a.hand.scale.x = -s; this.pit.add(a.up, a.fore, a.hand); return a; }); this.press = 0; this.thr = 0;

    /* lucky charm: a little brass whale on a cord */
    const cb = new Build(); cb.add(GEO.cyl6, { p: [0, -0.075, 0], s: [0.0022, 0.15, 0.0022], c: 0xd9603f });
    cb.add(GEO.ico2, { p: [0, -0.175, 0], s: [0.019, 0.022, 0.036], c: 0xd9a441, smooth: true }); cb.pair(GEO.box, { p: [0.013, -0.163, 0.044], r: [0, -0.5, 0], s: [0.026, 0.005, 0.014], c: 0xd9a441 }); cb.add(GEO.cone6, { p: [0, -0.17, 0.034], r: [Math.PI / 2, 0, 0], s: [0.012, 0.03, 0.012], c: 0xd9a441 });
    this.charm = new THREE.Mesh(cb.done(), M); this.charm.position.set(0.6, 0.66, -1.06); this.charm.scale.setScalar(0.8); this.rig.add(this.charm); this.ch = { x: 0, z: 0, vx: 0, vz: 0 };

    /* glass: sun smear, mist inside cloud, and cracks as the hull fails */
    this.glass = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...atmo, tCrack: { value: this.cracks() }, uCrack: { value: 0 }, uMist: { value: 0 }, uSun: { value: new THREE.Vector3() }, uA: { value: 1.7 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D uNoise, tCrack; uniform float uCrack, uMist, uA; uniform vec3 uSun, uSunCol, uHaze, uHorizon;
void main(){ vec2 p=(vUv-.5)*vec2(uA,1.); float s=max(0.,uSun.z); float dS=length(p-uSun.xy);
float sm=texture2D(uNoise,p*vec2(.5,1.4)+.2).b*texture2D(uNoise,p*1.9).r; vec3 c=uSunCol*(sm*.5*exp(-dS*2.6)+.05*exp(-dS*1.2))*s;
float arc=smoothstep(.012,0.,abs(length(p-vec2(-.35,-1.25))-1.62))*.05+smoothstep(.05,0.,abs(length(p-vec2(-.3,-1.25))-1.72))*.025; c+=uHorizon*arc;
float m=uMist*(.35+.5*texture2D(uNoise,p*.5+.1).g); c=mix(c,uHaze*.8,m);
float k=texture2D(tCrack,vUv).r*smoothstep(1.-uCrack,1.-uCrack+.35,texture2D(tCrack,vUv).g); c+=k*(uHorizon*.7+.12); float a=max(m,k*.55); gl_FragColor=vec4(c,a); }`,
    }));
    this.glass.frustumCulled = false; this.glass.renderOrder = -5; this.scene.add(this.glass);
    this.t = 0; this.sway = new THREE.Vector3();
  }

  // R: crack lines. G: order in which they appear, 1 first.
  cracks() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 576; const g = c.getContext('2d'), r = rng(12); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 576); g.globalCompositeOperation = 'lighter';
    [[170, 150, 1], [880, 210, 0.72], [300, 470, 0.5], [760, 60, 0.3]].forEach(([x, y, o]) => {
      const L = (w, a) => { g.strokeStyle = `rgba(255,${Math.round(o * 255)},0,${a})`; g.lineWidth = w; };
      const arms = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU + r() * 0.4; let px = x, py = y; const pts = [[x, y]]; for (let k = 0; k < 7; k++) { const d = 12 + r() * 26; px += Math.cos(a + (r() - 0.5) * 0.7) * d; py += Math.sin(a + (r() - 0.5) * 0.7) * d; pts.push([px, py]); } return pts; });
      for (const p of arms) { L(1.6, 0.9); g.beginPath(); p.forEach((k, i) => (i ? g.lineTo(...k) : g.moveTo(...k))); g.stroke(); }
      for (const k of [1, 2, 4]) { L(1, 0.6); g.beginPath(); arms.forEach((p, i) => { if (r() < 0.75) { const n = arms[(i + 1) % 11]; g.moveTo(...p[k]); g.lineTo(...n[k]); } }); g.stroke(); }
    });
    const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; return t;
  }

  resize(aspect) { this.cam.aspect = aspect; this.cam.updateProjectionMatrix(); this.frame.scale.x = clamp(aspect / 1.72, 0.72, 1.5); this.pit.position.x = 0; this.wide = clamp(aspect / 1.72, 0.7, 1.15); this.glass.material.uniforms.uA.value = aspect; }

  update(dt, P, atm, cloud) {
    /* lighting follows the world sun, turned into cockpit space */
    q.copy(P.cam.quaternion).invert();
    this.sun.position.copy(atm.lightDir).applyQuaternion(q).multiplyScalar(5); this.sun.color.copy(atm.sun.color); this.sun.intensity = atm.sun.intensity * 0.9;
    this.hemi.color.copy(atm.hemi.color); this.hemi.groundColor.copy(atm.hemi.groundColor).multiplyScalar(0.5); this.hemi.intensity = atm.hemi.intensity * 0.85; this.hemi.position.set(0, 1, 0).applyQuaternion(q);
    this.glow.intensity = 0.25 + atmo.uNight.value * 0.7;
    const g = this.glass.material.uniforms; v.copy(atmo.uSunDir.value).applyQuaternion(q);
    const k = 0.5 / Math.tan((P.cam.fov * Math.PI) / 360); g.uSun.value.set((v.x / Math.max(0.05, -v.z)) * k, (v.y / Math.max(0.05, -v.z)) * k, sat(-v.z * 1.6) * (1 - atmo.uNight.value));
    g.uMist.value = damp(g.uMist.value, cloud * 0.5, 2, dt); g.uCrack.value = damp(g.uCrack.value, P.alive ? sat(1.05 - (P.hull / P.maxHull) * 1.3) : 1, 4, dt);

    /* the cockpit lags the view a little, which sells its weight */
    this.sway.x = damp(this.sway.x, clamp(P.yawV * 0.016, -0.03, 0.03), 7, dt); this.sway.y = damp(this.sway.y, clamp(P.pitchV * -0.014, -0.022, 0.022), 7, dt); this.sway.z = damp(this.sway.z, P.boost * 0.03 + P.shake * 0.01, 5, dt);
    const t = G.time, sk = P.shake * P.shake * 0.006 * (G.settings.shake ? 1 : 0.1);
    this.rig.position.set(this.sway.x + Math.sin(t * 61) * sk, this.sway.y + Math.sin(t * 1.3) * 0.0016 + Math.sin(t * 73) * sk, this.sway.z); this.rig.rotation.set(-this.sway.y * 0.5, this.sway.x * 0.5, this.sway.x * 0.6);

    let fl = 0; this.guns.forEach((m, i) => { const r = P.recoil[i]; m.position.z = -3.9 + r * 0.32; const u = this.muz[i].material.uniforms.k; u.value = r > 0.55 ? r : 0; fl = Math.max(fl, u.value); if (r > 0.9) this.muz[i].rotation.z = Math.random() * 6; }); this.flash.intensity = fl * 5;

    /* arms: the hands go where the controls are, IK bends the elbows */
    uRot.value.setFromMatrix4(P.cam.matrixWorld); this.thr = damp(this.thr, P.throttle * 0.8 + P.boost * 0.3, 9, dt); this.press = damp(this.press, G.time - P.pulseAt < 0.32 ? 1 : 0, 15, dt);
    this.stick.rotation.set(clamp(P.pitchV * 0.16, -0.3, 0.3), 0, clamp(P.yawV * 0.15 + (P.rollT > 0 ? -P.rollDir * 0.3 : 0), -0.34, 0.34)); this.stick.rotation.order = 'ZXY'; this.lever.position.set(-0.5, -0.4, -0.6 - this.thr * 0.11); this.lever.rotation.x = -0.25 + this.thr * -0.3; this.button.position.y = -0.402 - this.press * 0.008;
    for (const a of this.arms) {
      const right = a.s > 0, src = right ? this.stick : this.lever; BP.t.set(a.s * 0.032, right ? 0.128 : 0.126, 0.078).applyEuler(src.rotation).add(src.position); a.hand.rotation.set(0, Math.PI, 0);
      const H = a.hand, tilt = src.rotation; let rx = tilt.x, rz = tilt.z; if (!right) { const k = this.press; BP.p.copy(this.button.position).add(v.set(-0.012, 0.075 - 0.03 * k, 0.13)); BP.t.lerp(BP.p, k); BP.t.y += Math.sin(k * Math.PI) * 0.05; rx = lerp(rx, -0.35, k); }
      BP.p.set(a.s, -0.45, 0.2); twoBone(a.root, BP.t, BP.p, UPPER, FORE, BP.knee, BP.end); setBone(a.up, a.root, BP.knee, BP.up); setBone(a.fore, BP.knee, BP.end, BP.up); H.position.copy(BP.end);
      // The wrist splits the difference between the grip and the forearm.
      BP.w.subVectors(BP.end, BP.knee).normalize(); H.rotation.set(Math.asin(clamp(BP.w.y, -1, 1)) * -0.25 - rx, Math.PI + Math.atan2(BP.w.x, -BP.w.z) * -0.35, -rz, 'YXZ');
    }
    this.pit.scale.x = this.wide;

    /* charm pendulum */
    const c = this.ch; v.copy(P.acc).applyQuaternion(q); const ax = clamp(-v.x * 0.03 - P.yawV * 3.2 - (P.viewRoll || 0) * 9, -14, 14), az = clamp(-v.z * 0.02, -12, 12), h = Math.min(dt, 0.033);
    c.vx += (ax - c.x * 46 - c.vx * 1.5) * h; c.vz += (az - c.z * 46 - c.vz * 1.5) * h; c.x = clamp(c.x + c.vx * h, -0.9, 0.9); c.z = clamp(c.z + c.vz * h, -0.9, 0.9); this.charm.rotation.set(c.z, Math.sin(t * 0.5) * 0.7, c.x, 'ZXY');

    if ((this.t -= dt) < 0) { this.t = 1 / 20; this.drawRadar(P); this.drawShip(P); this.drawArms(P); }
  }

  base(s) { const c = s.c; c.fillStyle = '#071218'; c.fillRect(0, 0, s.W, s.H); c.lineWidth = 2; c.textBaseline = 'alphabetic'; return c; }

  drawRadar(P) {
    const s = this.mid, c = this.base(s), X = s.W / 2, Y = s.H * 0.57, R = 168, K = 0.46, range = 1900;
    c.strokeStyle = 'rgba(73,224,208,.3)'; for (const k of [1, 0.66, 0.33]) { c.beginPath(); c.ellipse(X, Y, R * k, R * K * k, 0, 0, TAU); c.stroke(); }
    c.fillStyle = 'rgba(73,224,208,.1)'; c.beginPath(); c.moveTo(X, Y); c.ellipse(X, Y, R, R * K, 0, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62); c.fill();
    c.fillStyle = C.paper; c.beginPath(); c.moveTo(X, Y - 9); c.lineTo(X + 7, Y + 6); c.lineTo(X - 7, Y + 6); c.fill();
    const sy = Math.sin(P.yaw), cy = Math.cos(P.yaw);
    const blip = (p, col, size, clampR) => {
      const dx = p.x - P.pos.x, dz = p.z - P.pos.z; let x = (dx * cy - dz * sy) / range, z = (dx * sy + dz * cy) / range; const l = Math.hypot(x, z); if (l > 1) { if (!clampR) return; x /= l; z /= l; }
      const h = clamp((p.y - P.pos.y) / 900, -1, 1) * 62, px = X + x * R, py = Y + z * R * K;
      c.strokeStyle = c.fillStyle = col; c.globalAlpha = 0.5; c.beginPath(); c.moveTo(px, py); c.lineTo(px, py - h); c.stroke(); c.globalAlpha = 1; c.fillRect(px - size / 2, py - h - size / 2, size, size);
    };
    for (const d of G.world.docks) blip(d.pos, C.teal, 9);
    for (const t of G.combat.targets) if (t.alive) blip(t.pos, t.isMissile ? '#fff' : t.objective ? C.amber : C.coral, t.isMissile ? 5 : t.max > 300 ? 12 : 8);
    const o = G.missions.goal; if (o?.pos) blip(o.pos, C.amber, 10, true);
    c.font = F(30, 500); c.textAlign = 'left'; c.fillStyle = C.paper; c.fillText(`${Math.round(P.pos.y + 620)} m`, 12, 32); c.textAlign = 'right'; c.fillText(G.atm.clock, s.W - 12, 32);
    s.t.needsUpdate = true;
  }
  bar(c, x, y, w, h, k, col, label, val) {
    c.font = F(31, 500); c.textAlign = 'left'; c.fillStyle = C.paper; c.fillText(label, x, y - 7); c.textAlign = 'right'; c.fillStyle = col; c.fillText(val, x + w, y - 7);
    c.fillStyle = 'rgba(243,234,216,.12)'; c.fillRect(x, y, w, h); c.fillStyle = col; c.fillRect(x, y, w * sat(k), h); c.fillStyle = '#071218'; for (let i = 1; i < 10; i++) c.fillRect(x + (w * i) / 10 - 1, y, 2, h);
  }
  drawShip(P) {
    const s = this.left, c = this.base(s), low = P.hull / P.maxHull < 0.35 && Math.sin(G.time * 9) > 0;
    this.bar(c, 20, 45, 320, 15, P.shield / P.maxShield, P.shield > 0 ? C.teal : C.coral, 'Shield', Math.ceil(P.shield));
    this.bar(c, 20, 111, 320, 15, P.hull / P.maxHull, low ? '#fff' : P.hull / P.maxHull < 0.35 ? C.coral : C.paper, 'Hull', Math.ceil(P.hull));
    this.bar(c, 20, 177, 320, 15, P.energy / P.maxEnergy, P.spent ? C.coral : C.amber, 'Boost', P.spent ? 'Recharging' : Math.ceil(P.energy)); s.t.needsUpdate = true;
  }
  drawArms(P) {
    const s = this.rightS, c = this.base(s);
    this.bar(c, 20, 45, 320, 15, P.heat / 100, P.hot > 0 || P.heat > 75 ? C.coral : C.amber, 'Gun heat', P.hot > 0 ? 'Cooling' : Math.round(P.heat) + '%');
    this.bar(c, 20, 177, 320, 15, P.pulse, P.pulse >= 1 ? (Math.sin(G.time * 7) > 0 ? '#fff' : C.teal) : C.teal, 'Pulse', P.pulse >= 1 ? 'Ready' : Math.floor(P.pulse * 100) + '%');
    c.font = F(31, 500); c.textAlign = 'left'; c.fillStyle = C.paper; c.fillText(G.settings.autoMis ? 'Missiles, auto' : 'Missiles', 20, 104); c.textAlign = 'right'; c.fillStyle = P.mis ? C.teal : C.coral; c.fillText(P.mis, 340, 104);
    const w = 320 / P.maxMis; for (let i = 0; i < P.maxMis; i++) { const x = 20 + i * w, on = i < P.mis; c.fillStyle = on ? C.paper : 'rgba(243,234,216,.14)'; c.beginPath(); c.moveTo(x + 2, 127); c.lineTo(x + 2, 111); c.lineTo(x + w * 0.62, 111); c.lineTo(x + w - 3, 119); c.lineTo(x + w * 0.62, 127); c.fill(); if (!on && i === P.mis) { c.fillStyle = C.teal; c.fillRect(x + 2, 128, (w - 5) * (P.misT / P.misReload), 3); } }
    s.t.needsUpdate = true;
  }
}
