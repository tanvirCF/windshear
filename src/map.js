// The chart: a hand-drawn style map of every cell you have been near.
import { G } from './game.js';
import { CELL } from './world.js';
import { BIOMES } from './islands.js';
import { clamp, TAU } from './util.js';

export class Chart {
  constructor(root) {
    this.root = root; this.cv = root.querySelector('canvas'); this.c = this.cv.getContext('2d'); this.info = root.querySelector('.info'); this.go = root.querySelector('.go'); this.x = this.z = 0; this.k = 0.055; let drag = null, moved = 0;
    this.cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; moved = 0; this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; moved += Math.abs(dx) + Math.abs(dy); drag = [e.clientX, e.clientY]; this.x -= dx / this.k; this.z -= dy / this.k; this.draw(); });
    this.cv.addEventListener('pointerup', (e) => { drag = null; if (moved < 6) this.click(e); });
    this.cv.addEventListener('wheel', (e) => { e.preventDefault(); this.k = clamp(this.k * Math.exp(-e.deltaY * 0.0012), 0.012, 0.16); this.draw(); }, { passive: false });
    this.go.addEventListener('click', () => this.sel && G.travel(this.sel));
  }
  open() { this.x = G.player.pos.x; this.z = G.player.pos.z; this.sel = null; this.size(); this.pickInfo(); this.draw(); }
  size() { const d = Math.min(devicePixelRatio || 1, 2), r = this.cv.getBoundingClientRect(); this.W = r.width; this.H = r.height; this.cv.width = r.width * d; this.cv.height = r.height * d; this.c.setTransform(d, 0, 0, d, 0, 0); }
  at(x, z) { return [(x - this.x) * this.k + this.W / 2, (z - this.z) * this.k + this.H / 2]; }
  docks() { return ['0,0', ...Object.keys(G.save.freed)].map((k) => G.world.info(...k.split(',').map(Number))); }
  click(e) {
    const r = this.cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top; this.sel = null;
    for (const o of this.docks()) { const [x, y] = this.at(o.x, o.z); if (Math.hypot(x - mx, y - my) < 24) this.sel = o.key; }
    if (!this.sel) { const w = { x: this.x + (mx - this.W / 2) / this.k, z: this.z + (my - this.H / 2) / this.k }, p = G.save.waypoint; G.save.waypoint = p && Math.hypot(p.x - w.x, p.z - w.z) * this.k < 16 ? null : w; }
    G.audio.ui(); this.pickInfo(); this.draw();
  }
  pickInfo() {
    const o = this.sel && G.world.info(...this.sel.split(',').map(Number)), hot = G.enemies.hot > 0;
    this.info.textContent = o ? (hot ? `${o.name}. You cannot travel while enemies are close.` : o.name) : 'Click open sky to set a waypoint, or a dock to travel there. Drag to move, scroll to zoom.'; this.go.hidden = !o || hot;
  }
  draw() {
    const c = this.c, { W, H, k } = this; c.fillStyle = '#efe2c6'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.strokeStyle = 'rgba(64,92,104,.16)'; c.lineWidth = 1; const g = CELL * 2; for (let x = Math.floor((this.x - W / 2 / k) / g) * g; x < this.x + W / 2 / k; x += g) { const [a] = this.at(x, 0); c.beginPath(); c.moveTo(a, 0); c.lineTo(a, H); c.stroke(); } for (let z = Math.floor((this.z - H / 2 / k) / g) * g; z < this.z + H / 2 / k; z += g) { const [, b] = this.at(0, z); c.beginPath(); c.moveTo(0, b); c.lineTo(W, b); c.stroke(); }
    for (const key in G.save.explored) {
      const o = G.world.info(...key.split(',').map(Number)), [x, y] = this.at(o.x, o.z); if (x < -60 || y < -60 || x > W + 60 || y > H + 60) continue;
      if (o.runway) { c.fillStyle = '#4c5159'; c.strokeStyle = '#fffaf0'; c.lineWidth = 1.5; const a = Math.max(5, 46 * k), b = Math.max(20, 480 * k); c.fillRect(x - a / 2, y - b / 2, a, b); c.strokeRect(x - a / 2, y - b / 2, a, b); continue; }
      if (o.kind === 'void') { c.fillStyle = 'rgba(64,92,104,.35)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x + Math.cos(i * 2 + o.r * 6) * 260 * k, y + Math.sin(i * 2.6 + o.r * 6) * 260 * k, Math.max(1, 34 * k), 0, TAU); c.fill(); } continue; }
      if (o.kind === 'arch') { c.strokeStyle = '#6b5a50'; c.lineWidth = Math.max(2, 46 * k); c.beginPath(); c.arc(x, y, Math.max(3, 120 * o.scale * k), 0, TAU); c.stroke(); continue; }
      const sh = (o.kind === 'haven' ? G.world.havenArch : G.world.shapes[o.biome][o.arch]).shape; c.beginPath(); for (let i = 0; i <= 28; i++) { const a = (i / 28) * TAU, e = sh.edge(Math.cos(a), Math.sin(a)) * o.scale * k, b = a - o.rot; c.lineTo(x + Math.cos(b) * e, y + Math.sin(b) * e); } c.fillStyle = BIOMES[o.biome].map; c.fill(); c.strokeStyle = '#3c4a50'; c.lineWidth = 1.5; c.stroke();
    }
    const mark = (x, y, col, s, name) => { c.fillStyle = col; c.strokeStyle = '#fffaf0'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s, y); c.lineTo(x, y + s); c.lineTo(x - s, y); c.closePath(); c.stroke(); c.fill(); if (name) { c.font = '700 17px "Barlow Condensed", sans-serif'; c.lineWidth = 4; c.strokeStyle = '#efe2c6'; c.strokeText(name, x, y - s - 12); c.fillStyle = '#1d2f38'; c.fillText(name, x, y - s - 12); } };
    const tgt = G.missions.sp; if (tgt && G.save.stage === 2) mark(...this.at(tgt.x, tgt.z), '#cf3a28', 9, tgt.name);
    for (const o of this.docks()) { const p = this.at(o.x, o.z); if (this.sel === o.key) { c.strokeStyle = '#1d2f38'; c.lineWidth = 2; c.beginPath(); c.arc(...p, 19, 0, TAU); c.stroke(); } mark(...p, '#0f8f88', 9, o.name); }
    if (G.missions.boss) mark(...this.at(G.missions.boss.pos.x, G.missions.boss.pos.z), '#cf3a28', 12, 'Carrier Vesper');
    const w = G.save.waypoint; if (w) { const [x, y] = this.at(w.x, w.z); c.strokeStyle = '#1d2f38'; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(...this.at(G.player.pos.x, G.player.pos.z)); c.lineTo(x, y); c.stroke(); c.setLineDash([]); mark(x, y, '#1d2f38', 7, 'Waypoint'); }
    const [px, py] = this.at(G.player.pos.x, G.player.pos.z); c.save(); c.translate(px, py); c.rotate(-G.player.yaw); c.fillStyle = '#e0562f'; c.strokeStyle = '#fffaf0'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -14); c.lineTo(9, 10); c.lineTo(0, 5); c.lineTo(-9, 10); c.closePath(); c.stroke(); c.fill(); c.restore();
  }
}
