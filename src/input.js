// Keyboard, mouse and gamepad, folded into one intent object per frame.
import { G } from './game.js';
import { clamp } from './util.js';

const held = new Set(), once = new Set();
let mx = 0, my = 0, px = 0, py = 0, b0 = false, b2 = false, padPrev = [];
export const inputState = { locked: false, free: false }; // free: pointer lock is unavailable, steer by cursor position

export function initInput(el, onKey) {
  addEventListener('keydown', (e) => { if (e.target.matches?.('input,select')) return; if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code) && G.state === 'play') e.preventDefault(); if (!e.repeat) { held.add(e.code); once.add(e.code); onKey(e.code); } });
  addEventListener('keyup', (e) => held.delete(e.code));
  addEventListener('blur', () => { held.clear(); b0 = b2 = false; });
  addEventListener('mousemove', (e) => { if (inputState.locked) { mx += clamp(e.movementX, -250, 250); my += clamp(e.movementY, -250, 250); } px = (e.clientX / innerWidth) * 2 - 1; py = (e.clientY / innerHeight) * 2 - 1; });
  addEventListener('mousedown', (e) => { if (G.state !== 'play') return; if (e.button === 0) b0 = true; if (e.button === 2) b2 = true; });
  addEventListener('mouseup', (e) => { if (e.button === 0) b0 = false; if (e.button === 2) b2 = false; });
  addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('pointerlockchange', () => { inputState.locked = document.pointerLockElement === el; });
}
export const releaseAll = () => { held.clear(); once.clear(); b0 = b2 = false; mx = my = 0; };

const dz = (v) => (Math.abs(v) < 0.14 ? 0 : Math.sign(v) * ((Math.abs(v) - 0.14) / 0.86) ** 1.6);
export function readInput(onKey) {
  const k = (...c) => c.some((x) => held.has(x)), o = (...c) => c.some((x) => once.has(x));
  const I = { mx, my, ax: 0, ay: 0, thr: (k('KeyW') ? 1 : 0) - (k('KeyS') ? 1 : 0), strafe: (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0), lift: 0, boost: k('ShiftLeft', 'ShiftRight'), brake: k('Space'), fire: b0 || k('Enter'), lock: b2 || k('KeyX'), roll: (o('KeyE') ? 1 : 0) - (o('KeyQ') ? 1 : 0), pulse: o('KeyR') };
  I.ax += (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0); I.ay += (k('ArrowDown') ? 1 : 0) - (k('ArrowUp') ? 1 : 0);
  if (inputState.free && !I.ax && !I.ay) { I.ax = dz(px) * 1.5; I.ay = dz(py) * 1.5; }
  const pad = navigator.getGamepads?.()?.find?.((g) => g?.connected && g.mapping === 'standard');
  if (pad) {
    const B = pad.buttons.map((b) => b.pressed), hit = (i) => B[i] && !padPrev[i]; I.ax += dz(pad.axes[2]) * 1.35; I.ay += dz(pad.axes[3]) * 1.35; I.strafe = clamp(I.strafe + dz(pad.axes[0]), -1, 1); I.thr = clamp(I.thr - dz(pad.axes[1]), -1, 1);
    I.fire ||= B[7]; I.lock ||= B[6]; I.boost ||= B[0]; I.brake ||= B[1]; if (hit(4)) I.roll = -1; if (hit(5)) I.roll = 1; I.pulse ||= hit(3); if (hit(2)) onKey('KeyF'); if (hit(8)) onKey('KeyM'); if (hit(11)) onKey('KeyV'); if (hit(12)) onKey('KeyT'); if (hit(9)) onKey('Escape'); padPrev = B;
  }
  mx = my = 0; once.clear(); return I;
}
