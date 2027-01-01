// All sound is synthesised: engine, wind, guns, explosions and an adaptive score.
import { G } from './game.js';
import { clamp, damp, rand } from './util.js';

const hz = (m) => 440 * 2 ** ((m - 69) / 12);
export class Audio {
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const x = this.ctx = new A();
    this.master = x.createDynamicsCompressor(); this.master.threshold.value = -14; this.master.ratio.value = 5; this.master.connect(x.destination);
    this.sfx = x.createGain(); this.sfx.connect(this.master); this.mus = x.createGain(); this.mus.connect(this.master);
    const n = this.noise = x.createBuffer(1, x.sampleRate * 2, x.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // short hall for the score and big booms
    const ir = x.createBuffer(2, x.sampleRate * 2.6, x.sampleRate); for (let c = 0; c < 2; c++) { const k = ir.getChannelData(c); for (let i = 0; i < k.length; i++) k[i] = (Math.random() * 2 - 1) * (1 - i / k.length) ** 2.6; }
    this.rev = x.createConvolver(); this.rev.buffer = ir; const rg = x.createGain(); rg.gain.value = 0.5; this.rev.connect(rg); rg.connect(this.master);
    const loop = (type, f, q) => { const s = x.createBufferSource(); s.buffer = n; s.loop = true; const fl = x.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = x.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.sfx); s.start(0, Math.random()); return { fl, g }; };
    this.wind = loop('bandpass', 500, 0.6); this.rumble = loop('lowpass', 140, 0.8); this.rush = loop('highpass', 2600, 0.4);
    this.eng = [0, 7.02, 12.04].map((s, i) => { const o = x.createOscillator(); o.type = i === 1 ? 'triangle' : 'sawtooth'; const g = x.createGain(); g.gain.value = 0; const f = x.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; o.connect(f); f.connect(g); g.connect(this.sfx); o.start(); return { o, g, f, s }; });
    this.vol(); this.step = 0; this.next = x.currentTime + 0.2; this.heat = 0;
  }
  vol() { if (!this.ctx) return; this.sfx.gain.value = G.settings.sfx ** 1.5 * 0.9; this.mus.gain.value = G.settings.music ** 1.5 * 0.62; }
  get on() { return this.ctx && this.ctx.state === 'running'; }

  /* building blocks */
  tone(f0, f1, dur, { type = 'sine', g = 0.2, at = 0, out, a = 0.004, rev = 0 } = {}) {
    if (!this.on) return; const x = this.ctx, t = x.currentTime + at, o = x.createOscillator(), k = x.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(12, f1), t + dur);
    k.gain.setValueAtTime(0.0001, t); k.gain.linearRampToValueAtTime(g, t + a); k.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(k); k.connect(out || this.sfx); if (rev) { const r = x.createGain(); r.gain.value = rev; k.connect(r); r.connect(this.rev); } o.start(t); o.stop(t + dur + 0.05);
  }
  hiss(f0, f1, dur, { type = 'lowpass', g = 0.3, q = 0.7, at = 0, pan = 0, out, rev = 0 } = {}) {
    if (!this.on) return; const x = this.ctx, t = x.currentTime + at, s = x.createBufferSource(), f = x.createBiquadFilter(), k = x.createGain(), p = x.createStereoPanner(); s.buffer = this.noise; s.playbackRate.value = rand(0.8, 1.2); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    k.gain.setValueAtTime(g, t); k.gain.exponentialRampToValueAtTime(0.0001, t + dur); p.pan.value = pan; s.connect(f); f.connect(k); k.connect(p); p.connect(out || this.sfx); if (rev) { const r = x.createGain(); r.gain.value = rev; p.connect(r); r.connect(this.rev); } s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  at(p) { if (!p) return [1, 0]; const P = G.player, dx = p.x - P.pos.x, dy = p.y - P.pos.y, dz = p.z - P.pos.z, d = Math.hypot(dx, dy, dz); return [1 / (1 + (d / 260) ** 1.4), d < 8 ? 0 : clamp(((dx * P.right.x + dz * P.right.z) / d) * 0.8, -0.8, 0.8)]; }

  /* events */
  gun() { const r = rand(0.94, 1.06); this.hiss(5200 * r, 500, 0.085, { g: 0.2, type: 'bandpass', q: 0.8 }); this.tone(620 * r, 130, 0.075, { type: 'square', g: 0.055 }); this.tone(170 * r, 52, 0.1, { g: 0.24 }); }
  shot(p) { const [g, pan] = this.at(p); if (g < 0.05 || this.lastShot > this.ctx?.currentTime - 0.05) return; this.lastShot = this.ctx?.currentTime; this.hiss(2400, 260, 0.14, { g: 0.24 * g, pan }); this.tone(330, 90, 0.12, { type: 'sawtooth', g: 0.07 * g }); }
  boom(p, s = 1) { const [k, pan] = this.at(p), g = Math.min(1, k * (0.7 + s * 0.4)); if (g < 0.03) return; this.hiss(1700, 60, 0.5 + s * 0.6, { g: 0.62 * g, pan, rev: 0.35 * g }); this.tone(120, 26, 0.35 + s * 0.35, { g: 0.55 * g }); this.hiss(5000, 900, 0.12, { type: 'highpass', g: 0.16 * g, pan }); }
  launch(p) { const [g, pan] = this.at(p); this.hiss(500, 3800, 0.5, { type: 'bandpass', g: 0.3 * g, pan, q: 1.2 }); this.tone(190, 70, 0.22, { g: 0.2 * g }); }
  whizz() { if (this.lastW > G.time - 0.12) return; this.lastW = G.time; this.hiss(3600, 800, 0.16, { type: 'bandpass', g: 0.13, q: 3, pan: rand(-0.8, 0.8) }); }
  hitmark(kill) { this.tone(kill ? 1250 : 1900, kill ? 620 : 1500, kill ? 0.14 : 0.035, { type: 'triangle', g: kill ? 0.13 : 0.06 }); }
  kill() { this.tone(540, 1080, 0.13, { type: 'triangle', g: 0.09, at: 0.05 }); }
  lock(n) { this.tone(880 * 2 ** (Math.min(n, 9) / 12), 880 * 2 ** (Math.min(n, 9) / 12), 0.09, { type: 'square', g: 0.05 }); }
  shieldHit() { this.tone(900, 260, 0.16, { type: 'triangle', g: 0.14 }); this.hiss(5000, 1600, 0.12, { type: 'bandpass', g: 0.1 }); }
  hullHit() { this.hiss(1100, 110, 0.24, { g: 0.48 }); this.tone(145, 46, 0.2, { type: 'square', g: 0.15 }); }
  scrape(s) { this.hiss(900, 200, 0.35, { g: clamp(0.15 + s * 0.003, 0, 0.55), type: 'bandpass', q: 1.5 }); this.tone(90, 40, 0.25, { g: 0.3 }); }
  shieldDown() { this.tone(720, 90, 0.6, { type: 'sawtooth', g: 0.12 }); this.tone(1440, 180, 0.5, { g: 0.1 }); }
  shieldUp() { [0, 4, 7].forEach((s, i) => this.tone(hz(64 + s), hz(64 + s), 0.24, { type: 'triangle', g: 0.07, at: i * 0.07 })); }
  overheat() { this.hiss(5000, 1200, 0.9, { type: 'highpass', g: 0.2 }); this.tone(300, 120, 0.3, { type: 'square', g: 0.07 }); }
  ready() { this.tone(660, 990, 0.1, { type: 'triangle', g: 0.07 }); }
  roll() { this.hiss(400, 2600, 0.42, { type: 'bandpass', g: 0.36, q: 0.9 }); }
  boost() { this.hiss(240, 2200, 0.7, { type: 'bandpass', g: 0.42 }); this.tone(60, 135, 0.5, { type: 'sawtooth', g: 0.11 }); }
  pulse() { this.tone(70, 640, 0.25, { type: 'sawtooth', g: 0.18 }); this.tone(220, 28, 1.2, { g: 0.7, at: 0.1 }); this.hiss(4200, 90, 1.3, { g: 0.55, at: 0.1, rev: 0.5 }); }
  pickup() { const k = (this.pk = G.time - (this.pkT || 0) < 0.5 ? Math.min(12, (this.pk || 0) + 1) : 0); this.pkT = G.time; const s = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28][k]; this.tone(hz(76 + s), hz(76 + s), 0.13, { type: 'triangle', g: 0.07 }); }
  gate(i) { [0, 7].forEach((s, k) => this.tone(hz(67 + i * 2 + s), hz(67 + i * 2 + s), 0.3, { type: 'triangle', g: 0.09, at: k * 0.05, rev: 0.4 })); this.hiss(700, 3000, 0.4, { type: 'bandpass', g: 0.2 }); }
  chime() { [0, 4, 7, 11, 14].forEach((s, i) => this.tone(hz(69 + s), hz(69 + s), 0.6, { type: 'triangle', g: 0.08, at: i * 0.075, rev: 0.5 })); }
  alert() { [0, 0.16].forEach((t) => this.tone(740, 560, 0.13, { type: 'square', g: 0.055, at: t })); }
  warn() { this.tone(1180, 1180, 0.07, { type: 'square', g: 0.055 }); }
  low() { this.tone(520, 430, 0.2, { type: 'square', g: 0.05 }); }
  radio() { this.hiss(2600, 1900, 0.09, { type: 'bandpass', g: 0.11, q: 4 }); this.tone(1320, 1320, 0.05, { type: 'square', g: 0.02, at: 0.05 }); }
  ui(k = 0) { this.tone(k ? 880 : 620, k ? 1180 : 620, 0.07, { type: 'triangle', g: 0.08 }); }
  buy() { [0, 5, 12].forEach((s, i) => this.tone(hz(64 + s), hz(64 + s), 0.2, { type: 'triangle', g: 0.1, at: i * 0.06, rev: 0.3 })); }
  whale() { for (let i = 0; i < 3; i++) { this.tone(110 + i * 24, 210 - i * 36, 2.4, { g: 0.15, at: i * 1.7, a: 0.7, rev: 0.9 }); this.tone(223 + i * 48, 418 - i * 72, 2.2, { g: 0.05, at: i * 1.7 + 0.05, a: 0.8, rev: 0.9 }); } }

  /* continuous sounds and score */
  update(dt) {
    if (!this.on) return;
    const P = G.player, play = G.state === 'play' && P.alive, k = play ? P.vel.length() / 150 : 0, b = play ? P.boost : 0, t = this.ctx.currentTime;
    const set = (p, v) => p.setTargetAtTime(v, t, 0.07);
    set(this.wind.g.gain, play ? 0.03 + Math.min(0.17, k * 0.075) : G.state === 'title' ? 0.05 : 0); set(this.wind.fl.frequency, 320 + k * 430); set(this.rumble.g.gain, play ? 0.07 + b * 0.26 : 0); set(this.rush.g.gain, b * 0.055);
    this.eng.forEach((e, i) => { const f = (38 + k * 24 + b * 12) * 2 ** (e.s / 12); set(e.o.frequency, f); set(e.f.frequency, 170 + k * 250 + b * 620); set(e.g.gain, play ? [0.085, 0.06, 0.028][i] * (0.6 + k * 0.35 + b * 0.4) : 0); });
    if (play) {
      const inc = G.combat.incoming; if (inc < 1200 && (this.wt = (this.wt || 0) - dt) < 0) { this.wt = clamp(inc / 1500, 0.07, 0.6); this.warn(); }
      if (P.hull / P.maxHull < 0.3 && (this.lt = (this.lt || 0) - dt) < 0) { this.lt = 1.1; this.low(); }
    }
    this.heat = damp(this.heat, play && (G.enemies.hot || G.missions.boss) ? 1 : 0, play && G.enemies.hot ? 1.2 : 0.35, dt);
    while (this.next < t + 0.15) { this.beat(this.next); this.next += 60 / 104 / 4; }
  }
  beat(t) {
    const s = this.step++, bar = Math.floor(s / 16), i = s % 16, at = Math.max(0, t - this.ctx.currentTime), H = this.heat, boss = G.missions?.boss;
    const prog = boss ? [[45, 52, 57, 60], [41, 48, 53, 60], [43, 50, 55, 59], [40, 47, 56, 59]] : [[45, 57, 60, 64], [41, 53, 57, 64], [48, 55, 60, 64], [43, 55, 59, 62]], ch = prog[Math.floor(bar / 2) % 4], out = this.mus;
    if (i === 0 && bar % 2 === 0) ch.forEach((m, k) => { const dur = (60 / 104) * 8.4; this.pad(hz(m + (k ? 0 : 0)), at, dur, k ? 0.042 : 0.07); });
    const arp = [0, 2, 1, 3, 2, 1, 3, 2]; if (i % 2 === 0 && (H > 0.25 || (bar % 8 > 3 && i % 4 === 0))) { const m = ch[arp[(i / 2) % 8]] + 12 + (i % 6 === 0 ? 12 : 0); this.tone(hz(m), hz(m), 0.3, { type: 'triangle', g: 0.032 + H * 0.022, at, out, rev: 0.35 }); }
    if (H > 0.3) {
      if (i % 8 === 0 || (boss && i === 6)) this.tone(125, 38, 0.2, { g: 0.44 * H, at, out }); if (i % 8 === 4) this.hiss(2100, 700, 0.15, { type: 'bandpass', g: 0.24 * H, at, out, rev: 0.2 }); if (i % 2 === 0) this.hiss(8000, 6000, 0.035, { type: 'highpass', g: (i % 4 === 2 ? 0.11 : 0.05) * H, at, out });
      if ([0, 3, 6, 8, 11, 14].includes(i)) this.tone(hz(ch[0] - 12 + (i === 11 ? 12 : 0)), hz(ch[0] - 12 + (i === 11 ? 12 : 0)), 0.17, { type: 'sawtooth', g: 0.115 * H, at, out });
    }
  }
  pad(f, at, dur, g) {
    const x = this.ctx, t = x.currentTime + at, k = x.createGain(), fl = x.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(380, t); fl.frequency.linearRampToValueAtTime(1100 + this.heat * 900, t + dur * 0.5); fl.frequency.linearRampToValueAtTime(380, t + dur);
    k.gain.setValueAtTime(0.0001, t); k.gain.linearRampToValueAtTime(g, t + 1.1); k.gain.linearRampToValueAtTime(0.0001, t + dur); fl.connect(k); k.connect(this.mus); k.connect(this.rev); for (const d of [-5, 6]) { const o = x.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; o.connect(fl); o.start(t); o.stop(t + dur + 0.1); }
  }
}
