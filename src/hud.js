// Everything projected on the glass: reticle, target brackets, markers, compass, radio.
import * as THREE from 'three';
import { G } from './game.js';
import { clamp, damp, lerp, sat, wrapAngle, TAU } from './util.js';

const INK = 'rgba(6,20,28,.62)', PAPER = '#fbf4e4', TEAL = '#5cf0e0', CORAL = '#ff6a52', AMBER = '#ffbe55';
const v = new THREE.Vector3();
const fmtD = (d) => (d < 1000 ? `${Math.round(d / 10) * 10} m` : `${(d / 1000).toFixed(1)} km`);

export class Hud {
  constructor(canvas) { this.cv = canvas; this.c = canvas.getContext('2d'); this.notes = []; this.hits = []; this.kills = []; this.radio = null; this.hm = 0; this.gainV = 0; this.gainT = 0; this.shown = 0; this.tip = null; this.placeT = 0; this.boxes = new Map(); }
  resize(w, h) { const d = Math.min(window.devicePixelRatio || 1, 1.5); this.W = w; this.H = h; this.cv.width = w * d; this.cv.height = h * d; this.c.setTransform(d, 0, 0, d, 0, 0); this.u = clamp(h / 900, 0.72, 1.5); }

  /* events */
  note(text, bad) { const n = this.notes.find((x) => x.text === text); if (n) { n.t = 0; return; } this.notes.unshift({ text, bad, t: 0 }); this.notes.length = Math.min(3, this.notes.length); }
  hit(kill, blocked) { this.hm = 1; this.hmK = kill; this.hmB = blocked; if (!this.hs || G.time - this.hs > 0.05) { this.hs = G.time; G.audio.hitmark(kill); } }
  gain(n) { this.gainV += n; this.gainT = 1.6; }
  killed(t) { this.kills.unshift({ text: t.name, t: 0 }); this.kills.length = Math.min(4, this.kills.length); }
  hurtFrom(dir) { this.hits.push({ d: dir.clone(), t: 1 }); if (this.hits.length > 5) this.hits.shift(); }
  place(name) { this.placeN = name; this.placeT = 4; }
  reset() { this.notes = []; this.hits = []; this.kills = []; this.radio = null; this.boxes.clear(); }

  /* drawing helpers */
  text(s, x, y, size, col = PAPER, align = 'left', w = 600, a = 1) {
    const c = this.c; c.font = `${w} ${size * this.u}px "Barlow Condensed", sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.globalAlpha = a; c.lineJoin = 'round'; c.lineWidth = 3.5 * this.u; c.strokeStyle = INK; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.globalAlpha = 1;
  }
  line(pts, col, w = 2, close) { const c = this.c; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = (w + 2.4) * this.u; c.stroke(); c.strokeStyle = col; c.lineWidth = w * this.u; c.stroke(); }
  arc(x, y, r, a0, a1, col, w) { const c = this.c; c.beginPath(); c.arc(x, y, r, a0, a1); c.lineCap = 'butt'; c.strokeStyle = col; c.lineWidth = w * this.u; c.stroke(); }
  // Screen position of a world point; off says whether it needs an edge arrow.
  proj(p) {
    v.copy(p).applyMatrix4(G.camera.matrixWorldInverse); const behind = v.z > -1; v.applyMatrix4(G.camera.projectionMatrix);
    let x = v.x, y = v.y; if (behind) { x = -x; y = -y; }
    const off = behind || Math.abs(x) > 0.97 || Math.abs(y) > 0.95; return { x: (x * 0.5 + 0.5) * this.W, y: (-y * 0.5 + 0.5) * this.H, off, nx: x, ny: y };
  }
  edge(p, col, size = 11) { // arrow on an ellipse round the reticle
    const a = Math.atan2(-p.ny * this.H, p.nx * this.W), rx = Math.min(this.W * 0.4, this.H * 0.62), ry = this.H * 0.33, x = this.W / 2 + Math.cos(a) * rx, y = this.H * 0.45 + Math.sin(a) * ry, s = size * this.u, c = Math.cos(a), n = Math.sin(a);
    this.c.fillStyle = col; this.line([[x + c * s * 1.25, y + n * s * 1.25], [x - c * s * 0.6 - n * s * 0.8, y - n * s * 0.6 + c * s * 0.8], [x - c * s * 0.15, y - n * s * 0.15], [x - c * s * 0.6 + n * s * 0.8, y - n * s * 0.6 - c * s * 0.8]], col, 1.5, true); this.c.fill(); return [x, y, c, n];
  }
  diamond(x, y, s, col, fill) { s *= this.u; this.line([[x, y - s], [x + s, y], [x, y + s], [x - s, y]], col, 2, true); if (fill) { this.c.fillStyle = col; this.c.fill(); } }
  marker(pos, label, col, always) {
    const p = this.proj(pos), d = pos.distanceTo(G.player.pos), u = this.u;
    if (p.off) { if (!always) return; const [x, y, c, n] = this.edge(p, col); this.text(fmtD(d), x - c * 30 * u, y - n * 22 * u, 15, col, 'center'); return; }
    const near = Math.hypot(p.x - this.ax, p.y - this.ay) < 105 * u, a = near ? 0.55 : 1; this.c.globalAlpha = a; this.diamond(p.x, p.y, near ? 4 : 7, col, true); this.c.globalAlpha = 1; if (near) return; this.text(label, p.x, p.y - 24 * u, 17, col, 'center', 600, a); this.text(fmtD(d), p.x, p.y + 20 * u, 15, PAPER, 'center', 500, a);
  }

  draw(dt) {
    const c = this.c, P = G.player, W = this.W, H = this.H, u = this.u; c.clearRect(0, 0, W, H);
    if (G.state === 'title' || G.state === 'load' || G.state === 'dock' || G.state === 'map') return;
    const t = G.time, ap = this.proj(v.copy(P.pos).addScaledVector(P.aim, 600).clone()), ax = (this.ax = ap.x), ay = (this.ay = ap.y), cx = W / 2, cy = H / 2;
    if (P.alive) this.targets(dt, P);
    if (P.alive) this.reticle(dt, P, ax, ay, cx, cy);
    this.hm = Math.max(0, this.hm - dt * 6);

    /* incoming-fire arcs */
    for (const h of this.hits) { h.t -= dt * 1.1; if (h.t <= 0) continue; const r = h.d.dot(P.right), f = h.d.dot(P.fwd), a = Math.atan2(-f, r); c.globalAlpha = Math.min(1, h.t * 1.6); this.arc(cx, cy, H * 0.2, a - 0.24, a + 0.24, CORAL, 7 * h.t + 2); c.globalAlpha = 1; }
    this.hits = this.hits.filter((h) => h.t > 0);
    if (!P.alive) return;

    /* markers */
    const g = G.missions.goal; if (g?.pos) this.marker(g.pos, g.label || g.text, AMBER, true);
    for (const e of G.missions.extra) this.marker(e.pos, e.label, e.col || TEAL, true);
    if (G.save.waypoint) { const wp = this.wp || (this.wp = new THREE.Vector3()); wp.set(G.save.waypoint.x, P.pos.y, G.save.waypoint.z); if (wp.distanceTo(P.pos) < 320) { G.save.waypoint = null; this.note('Waypoint reached'); } else this.marker(wp, 'Waypoint', PAPER, true); }
    const dk = P.grounded ? null : G.world.nearestDock(P.pos, 2600); if (dk && !(g?.pos && g.pos.distanceTo(dk.pos) < 60)) this.marker(dk.pos, dk.label || dk.name + ' dock', TEAL, false);

    this.compass(P, g, cx);

    /* objective and salvage */
    const m = 26 * u; if (g) { this.text(g.text, m, 34 * u, 25, PAPER, 'left', 700); this.text(g.sub || '', m, 60 * u, 18, AMBER, 'left', 600); }
    this.shown = damp(this.shown, G.save.salvage, 8, dt); this.gainT -= dt; if (this.gainT <= 0) this.gainV = 0;
    const sx = W - m; this.text(Math.round(this.shown), sx, 34 * u, 29, PAPER, 'right', 700); const tw = c.measureText(Math.round(this.shown)).width; this.diamond(sx - tw - 17 * u, 34 * u, 7, AMBER, true); this.text('salvage', sx, 60 * u, 16, PAPER, 'right', 500, 0.85); if (this.gainV) this.text('+' + this.gainV, sx - tw - 34 * u, 34 * u, 21, AMBER, 'right', 700, sat(this.gainT * 2));

    /* boss bar */
    let top = 74 * u; const B = G.missions.boss; if (B?.alive) { const w = 460 * u, x = cx - w / 2, y = 84 * u; this.text('Carrier Vesper', cx, y - 1, 21, PAPER, 'center', 700); c.fillStyle = INK; c.fillRect(x - 3, y + 15 * u, w + 6, 13 * u); c.fillStyle = CORAL; c.fillRect(x, y + 18 * u, w * B.health, 7 * u); top = 128 * u; }

    /* radio */
    const R = this.radio; if (R) { R.t += dt; if (R.t > R.dur) this.radio = null; else { const a = Math.min(1, R.t * 5, (R.dur - R.t) * 3), n = Math.floor(R.t * 52); c.font = `600 ${22 * u}px "Barlow Condensed", sans-serif`; const mw = Math.min(620 * u, W * 0.62); if (R.w !== mw) { R.w = mw; R.lines = []; let l = ''; for (const wd of R.text.split(' ')) { if (c.measureText(l + wd).width > mw) { R.lines.push(l.trim()); l = ''; } l += wd + ' '; } R.lines.push(l.trim()); } this.text(R.who, cx, top, 18, TEAL, 'center', 700, a); let k = n; R.lines.forEach((l, i) => { if (k > 0) this.text(l.slice(0, k), cx, top + (26 + i * 26) * u, 22, PAPER, 'center', 600, a); k -= l.length; }); } }

    /* place name */
    if (this.placeT > 0) { this.placeT -= dt; const a = Math.min(1, this.placeT, (4 - this.placeT) * 2); this.text(this.placeN, cx, H * 0.27, 46, PAPER, 'center', 700, a); }

    /* notes */
    this.notes = this.notes.filter((n) => (n.t += dt) < 2.4); this.notes.forEach((n, i) => this.text(n.text, cx, H * (P.chase ? 0.79 : 0.635) + i * 27 * u, 23, n.bad ? CORAL : PAPER, 'center', 700, Math.min(1, n.t * 9, (2.4 - n.t) * 3)));
    this.kills = this.kills.filter((k) => (k.t += dt) < 2); this.kills.forEach((k, i) => this.text(k.text + ' destroyed', cx + 118 * u, cy - 62 * u - i * 23 * u, 19, AMBER, 'left', 700, Math.min(1, k.t * 9, (2 - k.t) * 2)));

    /* warnings and prompts */
    const blink = Math.sin(t * 12) > -0.2; let wy = H * 0.3;
    if (P.storm && blink) { this.text('Static storm. Climb', cx, wy, 30, CORAL, 'center', 700); wy += 34 * u; }
    if (G.combat.incoming < 1200 && blink) { this.text('Missile', cx, wy, 30, CORAL, 'center', 700); this.keys([['Q', ''], ['E', 'roll']], cx, wy + 32 * u); }
    if (P.chase) this.instruments(W, H, u);
    const ky = H * (P.chase ? 0.9 : 0.715), gs = P.vel.length(), rw = G.world.runway?.dock, nd = P.grounded ? (gs < 9 ? rw : null) : G.world.nearestDock(P.pos, 210, true); this.canDock = nd;
    if (P.grounded) { const fast = gs > 60; this.keys(fast ? [['Mouse', 'pull up']] : P.throttle > 0.9 && gs > 12 ? [['Shift', 'catapult']] : [['W', 'hold to take off'], ...(nd && G.save.stage ? [['F', 'dock']] : [])], cx, ky); } else if (nd && !G.enemies.hot) this.keys([['F', `Dock at ${nd.name}`]], cx, ky); else if (this.tip) this.keys(this.tip, cx, ky);
  }

  // Outside the ship the cockpit screens move to the corners of the glass.
  instruments(W, H, u) {
    const c = this.c, K = G.cockpit, m = 20 * u, w = Math.min(232 * u, W * 0.24), put = (s, x, wd) => { const h = (wd * s.H) / s.W, y = H - m - h; c.save(); c.globalAlpha = 0.84; c.beginPath(); c.roundRect(x, y, wd, h, 7 * u); c.clip(); c.drawImage(s.c.canvas, x, y, wd, h); c.restore(); };
    put(K.left, m, w); put(K.rightS, W - m - w, w); const r = w * 1.0208; put(K.mid, W - m - w - r - 10 * u, r);
  }

  keys(list, x, y) {
    const c = this.c, u = this.u; c.font = `600 ${20 * u}px "Barlow Condensed", sans-serif`; const M = list.map(([k, l]) => [Math.max(26 * u, c.measureText(k).width + 15 * u), l ? c.measureText(l).width + 24 * u : 6 * u]); let X = x - M.reduce((s, m) => s + m[0] + m[1], 0) / 2;
    list.forEach(([k, l], i) => { const [a, b] = M[i]; c.fillStyle = PAPER; c.beginPath(); c.roundRect(X, y - 14 * u, a, 28 * u, 5 * u); c.fill(); c.fillStyle = '#10212b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${19 * u}px "Barlow Condensed", sans-serif`; c.fillText(k, X + a / 2, y + 1); if (l) this.text(l, X + a + 8 * u, y, 20); X += a + b; });
  }

  reticle(dt, P, x, y, cx, cy) {
    const c = this.c, u = this.u, r = 17 * u, on = P.focus && P.lead, hot = P.hot > 0;
    const far = Math.hypot(x - cx, y - cy); if (far > 26 * u) { c.globalAlpha = 0.5; this.line([[cx - 8 * u, cy], [cx - 3 * u, cy]], PAPER, 1.5); this.line([[cx + 3 * u, cy], [cx + 8 * u, cy]], PAPER, 1.5); c.globalAlpha = 1; }
    const sp = r + (P.recoil[0] + P.recoil[1]) * 5 * u, col = hot ? CORAL : PAPER; for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4, k = Math.cos(a), n = Math.sin(a); this.line([[x + k * sp * 0.62, y + n * sp * 0.62], [x + k * sp * 1.05, y + n * sp * 1.05]], col, 2); } c.fillStyle = col; c.beginPath(); c.arc(x, y, 1.8 * u, 0, TAU); c.fill();
    const R = 46 * u, A = 0.95; const gauge = (side, k, col, bg = 0.3) => { const m = side > 0 ? 0 : Math.PI; c.globalAlpha = bg; this.arc(x, y, R, m - A / 2, m + A / 2, INK, 6); this.arc(x, y, R, m - A / 2, m + A / 2, PAPER, 2); c.globalAlpha = 1; if (k > 0.005) { const a = m + (side > 0 ? A / 2 : -A / 2); this.arc(x, y, R, side > 0 ? a - A * k : a, side > 0 ? a : a + A * k, col, 4); } };
    gauge(1, sat(P.heat / 100), hot || P.heat > 75 ? CORAL : AMBER); gauge(-1, sat(P.energy / P.maxEnergy), P.spent ? CORAL : TEAL);
    if (P.locking) this.arc(x, y, 0.3 * this.H * 0.5 / Math.tan((G.camera.fov * Math.PI) / 360) * 1.1, 0, TAU, 'rgba(92,240,224,.35)', 1.5);
    this.text(Math.round(P.vel.length() * 3.6), x - 62 * u, y + 44 * u, 19, PAPER, 'right', 600, 0.9); this.text('km/h', x - 58 * u, y + 45 * u, 13, PAPER, 'left', 500, 0.7);
    if (this.hm > 0) { const k = this.hmK ? 1.5 : 1, a = 9 * u * k, b = (16 + (1 - this.hm) * 5) * u * k, col = this.hmB ? '#8fd4ff' : this.hmK ? CORAL : '#fff'; c.globalAlpha = this.hm; for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) this.line([[x + i * a, y + j * a], [x + i * b, y + j * b]], col, this.hmK ? 3.4 : 2.4); c.globalAlpha = 1; }
  }

  targets(dt, P) {
    const u = this.u, c = this.c; const locks = new Map(); for (const t of P.locks) locks.set(t, (locks.get(t) || 0) + 1);
    for (const t of G.combat.targets) {
      if (!t.alive) continue; const d = t.pos.distanceTo(P.pos); if (d > 2700) continue; const p = this.proj(t.pos), focus = t === P.focus;
      if (p.off) { if ((t.state && t.state !== 'patrol' && d < 1500) || (t.isMissile && t.target === P)) this.edge(p, t.isMissile ? '#fff' : CORAL, t.isMissile ? 8 : 10); continue; }
      const col = t.isMissile ? '#ffd0c4' : t.objective ? AMBER : CORAL, s = clamp((t.r * 1.25 / d) * this.H * 0.5 / Math.tan((G.camera.fov * Math.PI) / 360), 9 * u, 150 * u), k = s * 0.42, a = focus ? 1 : d > 1500 ? 0.5 : 0.8; c.globalAlpha = a;
      for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) this.line([[p.x + i * s, p.y + j * (s - k)], [p.x + i * s, p.y + j * s], [p.x + i * (s - k), p.y + j * s]], col, focus ? 2.2 : 1.5); c.globalAlpha = 1;
      if (focus && !t.isMissile) { const w = 58 * u, y = p.y - s - 12 * u, sh = t.shielded?.(); c.fillStyle = INK; c.fillRect(p.x - w / 2 - 2, y - 2, w + 4, 5 * u + 4); c.fillStyle = sh ? '#8fd4ff' : col; c.fillRect(p.x - w / 2, y, w * (sh ? 1 : sat(t.hp / t.max)), 5 * u); this.text(sh ? `${t.name}, shielded` : t.name, p.x, y - 13 * u, 17, PAPER, 'center', 600); this.text(fmtD(d), p.x, p.y + s + 15 * u, 16, PAPER, 'center', 500); }
      const n = locks.get(t); if (n) { const q = s + 9 * u + Math.sin(G.time * 14) * 1.5; this.line([[p.x, p.y - q], [p.x + q, p.y], [p.x, p.y + q], [p.x - q, p.y]], TEAL, 2.4, true); if (n > 1) this.text('×' + n, p.x + q + 10 * u, p.y, 18, TEAL, 'left', 700); }
    }
    // Automatic seeker: a ring that closes on its target, then lets go.
    if (P.auto?.alive) { const t = P.auto, p = this.proj(t.pos); if (!p.off) { const k = P.autoK, e = 1 - (1 - k) ** 3, q = lerp(74, 21, e) * u, rot = (1 - e) * 1.6, on = k >= 1; for (let i = 0; i < 4; i++) { const a = rot + (i * TAU) / 4; this.arc(p.x, p.y, q, a - 0.42, a + 0.42, INK, 5.5); this.arc(p.x, p.y, q, a - 0.42, a + 0.42, on ? PAPER : TEAL, 2.6); } this.text(on ? 'Locked' : 'Locking', p.x + q + 9 * u, p.y, 16, TEAL, 'left', 600); } }
    const f = P.focus; if (f && !f.isMissile && f.pos.distanceTo(P.pos) < 1500 && (f.vel?.lengthSq() || 0) > 1) { const p = this.proj(f.pos), l = this.proj(P.lead); if (!l.off && !p.off) { c.setLineDash([3, 5]); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(l.x, l.y); c.strokeStyle = 'rgba(251,244,228,.55)'; c.lineWidth = 1.4 * u; c.stroke(); c.setLineDash([]); c.beginPath(); c.arc(l.x, l.y, 7 * u, 0, TAU); c.strokeStyle = INK; c.lineWidth = 4.5 * u; c.stroke(); c.strokeStyle = PAPER; c.lineWidth = 2 * u; c.stroke(); } }
  }

  compass(P, g, cx) {
    const c = this.c, u = this.u, w = 210 * u, y = 30 * u, span = 1.15, hd = -P.yaw; const at = (a) => { const d = wrapAngle(a - hd); return Math.abs(d) < span ? [cx + (d / span) * w, 1 - Math.abs(d / span) ** 3] : null; };
    for (let i = 0; i < 24; i++) { const p = at((i * TAU) / 24); if (!p) continue; c.globalAlpha = p[1]; if (i % 6 === 0) this.text('NESW'[i / 6], p[0], y, 21, PAPER, 'center', 700, p[1]); else this.line([[p[0], y - (i % 3 ? 3 : 6) * u], [p[0], y + (i % 3 ? 3 : 6) * u]], PAPER, 1.4); c.globalAlpha = 1; }
    const mk = (pos, col, s) => { const p = at(Math.atan2(pos.x - P.pos.x, -(pos.z - P.pos.z))); if (p) { c.globalAlpha = p[1]; this.diamond(p[0], y + 19 * u, s, col, true); c.globalAlpha = 1; } };
    for (const d of G.world.docks) mk(d.pos, TEAL, 4); for (const s of G.enemies.list) if (s.alive) mk(s.pos, CORAL, 3.4); if (g?.pos) mk(g.pos, AMBER, 5.5);
  }
}
