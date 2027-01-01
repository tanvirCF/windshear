import * as THREE from 'three';
import { G } from './game.js';
import { Atmosphere, shade } from './atmosphere.js';
import { Post } from './post.js';
import { CloudSea } from './clouds.js';
import { World } from './world.js';
import { sharedHull, geoWasp, geoTalon, geoMauler, geoPylon } from './models.js';
import { FX } from './fx.js';
import { Combat } from './combat.js';
import { Enemies } from './enemies.js';
import { Player } from './player.js';
import { Cockpit } from './cockpit.js';
import { Ship } from './ship.js';
import { Hud } from './hud.js';
import { Audio } from './audio.js';
import { Missions } from './missions.js';
import { Sim } from './sim.js';
import { Chart } from './map.js';
import { initInput, readInput, releaseAll, inputState } from './input.js';
import { loadSave, loadSettings, newSave, storeSave, storeSettings, UPGRADES } from './save.js';
import { clamp, damp, lerp } from './util.js';

const $ = (s) => document.querySelector(s), gl = $('#gl'), body = document.body;
const params = new URLSearchParams(location.search);
G.settings = loadSettings();
let renderer, post, scene, cam, cockpit, hud, chart, sea, saved = loadSave(), cloudAt = 0, back = 'title', fade = 1, fadeTo = 0, fadeRate = 1.2, lockFails = 0;

const screen = (s) => { body.dataset.screen = s; };
const setState = (s, scr = s) => { G.state = s; screen(scr); const f = document.querySelector(`#${scr} .main`); if (f && !f.hidden) f.focus({ preventScroll: true }); else document.activeElement?.blur?.(); };

/* ---------- quality ---------- */
// sim: particles along one side of the simulation texture (160 means 25,600 of them).
const PRESET = { low: { px: 0.62, shadow: 0, msaa: 0, vol: false, sim: 64, grass: false }, medium: { px: 0.85, shadow: 1024, msaa: 0, vol: true, sim: 128, grass: true }, high: { px: 1.25, shadow: 2048, msaa: 4, vol: true, sim: 224, grass: true }, auto: { px: 1, shadow: 1024, msaa: 0, vol: true, sim: 160, grass: true } };
let Q = PRESET.auto;
const auto = { k: 0.8, cap: 1, hold: 2, wait: 0, calm: 0, bad: 0, late: 0, all: 0, t: 0 };
function applyQuality() {
  const q = (Q = PRESET[G.settings.quality] || PRESET.auto), w = innerWidth, h = innerHeight; let s = Math.min(devicePixelRatio || 1, q.px > 1 ? 1.5 : 1) * q.px; if (G.settings.quality === 'auto') s *= auto.k;
  renderer.setSize(w, h, false); post.setSize(w * s, h * s, q.msaa); G.sim.size(q.sim); G.grass = q.grass; if (!q.vol) shade.uSunOn.value = 0; const sh = G.atm.sun; if (sh.castShadow !== !!q.shadow) sh.castShadow = !!q.shadow;
  if (q.shadow && sh.shadow.mapSize.x !== q.shadow) { sh.shadow.mapSize.set(q.shadow, q.shadow); sh.shadow.map?.dispose(); sh.shadow.map = null; }
}
// Trades resolution for frame rate. It acts on the share of late frames, not the average, and
// remembers the size that was too much so it does not keep climbing back to it.
function autoScale(dt) {
  if (G.settings.quality !== 'auto' || document.hidden) return;
  auto.all++; if (dt > 0.0215) auto.late++; auto.t += dt; if (auto.t < 1) return;
  const share = auto.late / auto.all, old = auto.k; auto.t = auto.late = auto.all = 0; auto.wait -= 1;
  if (auto.hold-- > 0) return; // let things settle after a change
  if (share > 0.1) { auto.calm = 0; if (++auto.bad > 1 || share > 0.3) { auto.cap = Math.max(0.5, old * 0.96); auto.wait = 30; auto.k = Math.max(0.5, old * (share > 0.3 ? 0.84 : 0.91)); auto.bad = 0; } }
  else { auto.bad = 0; if (auto.wait <= 0) { auto.cap = Math.min(1, auto.cap * 1.08); auto.wait = 30; } if (share < 0.03 && ++auto.calm > 2) { auto.calm = 0; auto.k = Math.min(auto.cap, old * 1.07); } }
  if (Math.abs(auto.k - old) > 0.015) { auto.hold = 1; applyQuality(); } else auto.k = old;
}
function resize() { const w = innerWidth, h = innerHeight; gl.width = w; gl.height = h; cam.aspect = w / h; cam.updateProjectionMatrix(); cockpit.resize(w / h); hud.resize(w, h); applyQuality(); if (G.state === 'map') { chart.size(); chart.draw(); } }

/* ---------- pointer ---------- */
function grab() {
  if (inputState.free) return; let p; try { p = gl.requestPointerLock({ unadjustedMovement: true }); } catch { p = null; }
  const fail = () => { if (G.state !== 'play') return; if (++lockFails > 3) { inputState.free = true; return; } setState('pause', 'click'); };
  p?.catch?.((e) => { if (e?.name === 'NotSupportedError') gl.requestPointerLock()?.catch?.(fail); else fail(); });
}
const drop = () => { if (document.pointerLockElement) document.exitPointerLock(); };

/* ---------- flow ---------- */
G.persist = () => { G.save.day = G.atm.t; storeSave(G.save); saved = G.save; };
function begin(save, fresh) {
  G.save = save; G.audio.start(); G.time = 0; G.combat.clear(); G.enemies.clear(); hud.reset(); hud.shown = save.salvage; G.missions.stop();
  for (const k of [...G.world.cells.keys()]) G.world.unload(k); G.world.key = null; G.world.lastBiome = undefined; G.atm.t = save.day;
  G.state = 'play'; G.player.reset(); G.player.place(G.world.dockSpot(save.stage === 0 ? '0,0' : save.dock)); post.cut = true; G.world.update(0, G.player.pos, true);
  fade = 1; fadeTo = 0; setState('play'); G.missions.begin(); grab(); if (fresh) hud.place('Haven'); G.persist();
}
function toTitle() { G.combat.clear(); G.enemies.clear(); G.missions.stop(); hud.reset(); setState('title'); refreshTitle(); G.world.update(0, new THREE.Vector3(0, 200, 0), true); fade = 1; fadeTo = 0; }
function refreshTitle() { const c = $('[data-do=continue]'), n = $('[data-do=new]'); c.hidden = !saved; n.classList.toggle('main', !saved); $('#title .ask').hidden = true; }
G.onDeath = () => { const lost = Math.floor(G.save.salvage * 0.2); G.save.salvage -= lost; G.persist(); G.state = 'dead'; $('#dead p').textContent = (lost ? `${lost} salvage went down with her. ` : '') + `Ines has another hull waiting at ${G.world.info(...G.save.dock.split(',').map(Number)).name}.`; setTimeout(() => { if (G.state === 'dead') { drop(); setState('dead'); } }, 1500); };
function respawn() { G.combat.clear(); G.enemies.clear(); G.missions.stop(); hud.reset(); G.player.reset(); G.player.place(G.world.dockSpot(G.save.stage === 0 ? '0,0' : G.save.dock)); post.cut = true; for (const k of [...G.world.cells.keys()]) G.world.unload(k); G.world.key = null; G.world.update(0, G.player.pos, true); fade = 1; fadeTo = 0; setState('play'); grab(); G.missions.begin(); }
G.onWin = () => { if (G.state !== 'play') return; const S = G.save, m = Math.round(S.time / 60); $('.tally').innerHTML = [['Enemies destroyed', S.kills], ['Spires taken', Object.keys(S.freed).length], ['Flight time', `${m} min`]].map(([a, b]) => `<li>${a}<b>${b}</b></li>`).join(''); drop(); setState('pause', 'win'); G.audio.chime(); };
G.travel = (key) => { fade = 1; fadeTo = 0; G.save.dock = key; G.player.place(G.world.dockSpot(key)); post.cut = true; G.combat.clear(); G.enemies.clear(); G.world.update(0, G.player.pos, true); setState('play'); grab(); };

function dockAt(d) {
  G.save.dock = d.key; G.player.refit(); G.combat.clear(); G.player.place(G.world.dockSpot(d.key, !d.runway)); post.cut = true; G.player.vel.set(0, 0, 0); G.persist(); G.audio.chime(); drop(); fade = 0.9; fadeTo = 0; $('#dock h2').textContent = d.name + ' dock'; $('#dock .say').textContent = 'Repaired and rearmed. Your flight is saved.'; shop(); setState('dock');
}
function shop() {
  const S = G.save; $('.purse b').textContent = S.salvage;
  $('.shop').innerHTML = Object.entries(UPGRADES).map(([k, u]) => { const l = S.up[k], max = l >= 4, c = u.cost[l]; return `<li><span><b>${u.name}</b><span class="pips">${[0, 1, 2, 3].map((i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</span></span><small>${u.stat(l)}${max ? '' : ` → ${u.stat(l + 1)}`}</small><button data-up="${k}" ${max || S.salvage < c ? 'disabled' : ''} aria-label="Upgrade ${u.name}${max ? ', complete' : ` for ${c} salvage`}">${max ? 'Complete' : c}</button></li>`; }).join('');
}

const acts = {
  continue: () => saved && begin(saved), new: () => { if (saved) $('#title .ask').hidden = false; else begin(newSave(), true); }, 'new-yes': () => begin(newSave(), true), 'new-no': () => { $('#title .ask').hidden = true; },
  settings: () => { back = body.dataset.screen; openSettings(); }, 'settings-done': () => { storeSettings(G.settings); screen(back); document.querySelector(`#${back} .main`)?.focus(); },
  resume: () => { setState('play'); grab(); }, quit: () => { G.persist(); drop(); toTitle(); }, undock: () => { G.player.refit(); post.cut = true; if (!G.player.grounded) { G.player.vel.copy(G.player.fwd).multiplyScalar(90); G.player.throttle = 0.7; } G.audio.boost(); setState('play'); grab(); },
  respawn, 'map-close': () => closeMap(), 'win-close': () => { setState('play'); grab(); },
};
function openSettings() { const S = G.settings; for (const el of document.querySelectorAll('#settings [id]')) { if (el.type === 'checkbox') el.checked = S[el.id]; else el.value = S[el.id]; label(el); } screen('settings'); }
const label = (el) => { const o = el.parentElement.querySelector('output'); if (o) o.textContent = { sens: (v) => v.toFixed(2) + '×', fov: (v) => v + '°', sfx: (v) => Math.round(v * 100) + '%', music: (v) => Math.round(v * 100) + '%' }[el.id](+el.value); };
function openMap() { if (G.state !== 'play') return; setState('map'); drop(); chart.open(); G.audio.ui(1); }
function closeMap() { setState('play'); grab(); G.audio.ui(); }

function onKey(c) {
  if (c === 'KeyM') { if (G.state === 'map') closeMap(); else openMap(); } else if (c === 'KeyF') { if (G.state === 'play' && hud.canDock && G.player.alive) { if (G.enemies.hot) hud.note('Cannot dock while enemies are close', true); else dockAt(hud.canDock); } else if (G.state === 'dock') acts.undock(); }
  else if (c === 'KeyV') { if (G.state === 'play' && G.player.alive) { G.settings.view = G.player.chase ? 'cockpit' : 'chase'; storeSettings(G.settings); G.player.cy = G.player.yaw; G.player.cp = G.player.pitch; G.player.camK = 1; post.cut = true; fade = 0.45; fadeTo = 0; G.audio.ui(1); } }
  else if (c === 'KeyT') { if (G.state === 'play') { const on = (G.settings.autoMis = !G.settings.autoMis); storeSettings(G.settings); hud.note(on ? 'Automatic missiles on' : 'Missiles on manual'); G.audio.ui(on ? 1 : 0); } }
  else if (c === 'Escape' || c === 'KeyP') { if (G.state === 'map') closeMap(); else if (G.state === 'play') { drop(); setState('pause'); } }
}

/* ---------- boot ---------- */
async function boot() {
  const fail = () => screen('fail'); if (!document.createElement('canvas').getContext('webgl2')) return fail();
  try { renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch { return fail(); }
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.setPixelRatio(1); renderer.info.autoReset = false;
  scene = G.scene = new THREE.Scene(); cam = G.camera = new THREE.PerspectiveCamera(G.settings.fov, innerWidth / innerHeight, 1.5, 16000); cam.rotation.order = 'YXZ';
  G.hull = sharedHull; G.atm = new Atmosphere(scene); post = new Post(renderer, scene); G.movers = post.movers; G.sim = new Sim(scene); G.fx = new FX(scene); G.combat = new Combat(scene); G.world = new World(scene); G.enemies = new Enemies(scene); G.audio = new Audio(); G.missions = new Missions(); G.save = saved || newSave(); G.player = new Player(cam); hud = G.hud = new Hud($('#hud')); cockpit = G.cockpit = new Cockpit(); G.ship = new Ship(scene); sea = new CloudSea(scene); chart = new Chart($('#map'));
  await Promise.all([500, 600, 700].map((w) => document.fonts.load(`${w} 20px "Barlow Condensed"`)).concat(document.fonts.load('italic 800 90px "Barlow Condensed"'))).catch(() => {});
  await new Promise((r) => requestAnimationFrame(r)); await G.world.generate((k) => { $('#load i').style.width = k * 100 + '%'; });
  G.world.update(0, new THREE.Vector3(0, 200, 0), true); resize(); addEventListener('resize', resize); G.atm.update(0, cam.position, 300);
  // Compile shaders up front so the first fight does not stutter.
  const warm = [geoWasp, geoTalon, geoMauler, geoPylon].map((g) => { const m = new THREE.Mesh(g(), sharedHull); m.position.set(0, -400, 0); m.castShadow = true; scene.add(m); return m; }); renderer.compile(scene, cam); warm.forEach((m) => scene.remove(m));
  initInput(gl, onKey);
  document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) lockFails = 0; else if (G.state === 'play' && !inputState.free) setState('pause'); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-do],[data-up]'); if (body.dataset.screen === 'click') { setState('play'); grab(); return; } if (!b) return; G.audio.start(); if (b.dataset.up) { const k = b.dataset.up, u = UPGRADES[k], c = u.cost[G.save.up[k]]; if (G.save.salvage >= c) { G.save.salvage -= c; G.save.up[k]++; G.player.refit(); G.persist(); G.audio.buy(); shop(); $(`[data-up=${k}]`).focus(); } return; } G.audio.ui(1); acts[b.dataset.do]?.(); });
  $('#settings').addEventListener('input', (e) => { const el = e.target, S = G.settings; S[el.id] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value : el.value; label(el); G.audio.vol(); if (el.id === 'quality') { auto.k = 0.8; auto.cap = 1; applyQuality(); } });
  addEventListener('beforeunload', () => { if (G.state !== 'title') G.persist(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && G.state === 'play') { drop(); setState('pause'); } });
  setState('title'); refreshTitle(); requestAnimationFrame(loop);
  if (params.has('debug')) window.G = Object.assign(G, { renderer, post, cockpit, inputState, begin, newSave, auto, dockAt, step, setState, respawn, applyQuality });
}

let last = 0;
function loop(t) { requestAnimationFrame(loop); const raw = Math.min(0.1, (t - last) / 1000 || 0.016); last = t; if (G.manual) return; autoScale(raw); step(raw); }

function step(raw) {
  let dt = Math.min(raw, 0.05); const P = G.player, st = G.state;
  if (G.slow > 0) { G.slow -= raw; dt *= 0.35; } else G.slow = 0;
  const live = st === 'play' || st === 'dead'; fade = fade > fadeTo ? Math.max(fadeTo, fade - raw * fadeRate) : Math.min(fadeTo, fade + raw * fadeRate);
  let focus = P.pos;
  if (live) {
    G.time += dt; const I = readInput(onKey); if (G.bot) Object.assign(I, G.bot(dt)); P.update(dt, I); G.world.update(dt, P.pos); G.enemies.update(dt); if (G.state === 'play' || st === 'dead') { G.combat.update(dt); G.missions.update(dt); } P.view(dt); if (P.alive) G.ship.update(dt, P); G.fx.update(dt, cam.position);
  } else if (st === 'title') {
    G.time += dt; const a = performance.now() * 0.000025 + 0.9; cam.position.set(Math.sin(a) * 900, 330 + Math.sin(a * 3) * 60, Math.cos(a) * 900); cam.fov = 55; cam.updateProjectionMatrix(); cam.lookAt(-120 * Math.cos(a), 150, 120 * Math.sin(a)); focus = cam.position.clone().multiplyScalar(0.3); G.world.update(dt, focus);
    // The ship holds formation with the title camera, flying across the view.
    cam.updateMatrixWorld(); const sway = performance.now() * 0.001; G.ship.stand(dt, 0, null, 0); G.ship.pose(v0.set(7 + Math.sin(sway * 0.35) * 1.2, 4.6 + Math.sin(sway * 0.6) * 0.5, -31).applyMatrix4(cam.matrixWorld), Math.atan2(-Math.cos(a), Math.sin(a)) - 0.5, 0.05 + Math.sin(sway * 0.6) * 0.03, -0.3 + Math.sin(sway * 0.45) * 0.1, 0.9); G.fx.update(dt, cam.position); releaseAll();
  } else { releaseAll(); if (st === 'dock') { P.orbit(dt); P.shake = 0; G.time += dt; G.world.update(dt, P.pos); } }
  const inside = st !== 'title' && st !== 'dock' && !P.chase; G.ship.show(st === 'title' || ((st === 'dock' || P.chase) && P.alive));
  cam.updateMatrixWorld(); const idle = st === 'pause' || st === 'map';
  if (!idle) { G.atm.update(st === 'title' ? dt * 0.3 : dt, v0.copy(focus).addScaledVector(P.fwd, st === 'title' ? 0 : 260), cam.position.y); G.world.clouds.update(cam.position); sea.update(cam.position); cloudAt = damp(cloudAt, st === 'title' ? 0 : G.world.clouds.density(cam.position), 3, dt); }
  G.audio.update(raw); const u = post.u; u.uT.value = G.time % 100;
  const inShip = st !== 'title'; if (inShip && !idle) cockpit.update(dt, P, G.atm, cloudAt); if (st === 'dock') { if (P.grounded) { G.ship.pose(P.pos, P.yaw, 0, 0, 0); G.ship.stand(dt, 1, P.deckY, 0); } else { G.ship.pose(P.pos, P.yaw, 0, Math.sin(G.time * 0.8) * 0.02, 0.12); G.ship.stand(dt, 0, null, 0); } }
  u.uHurt.value = inShip ? P.hurtFx : 0; u.uShield.value = inShip ? P.shieldFx : 0; u.uLow.value = inShip && P.alive ? clamp((0.34 - P.hull / P.maxHull) * 3, 0, 1) : st === 'dead' ? 1 : 0; u.uFade.value = st === 'dead' ? Math.min(0.55, fade + 0.35) : fade * fade; u.uFadeCol.value.set(st === 'dead' ? 0x2a0c08 : 0xf3e6cf);
  if (G.norender) return; // tests step the simulation without drawing
  renderer.info.reset(); if (renderer.shadowMap.enabled) G.atm.sun.shadow.autoUpdate = !idle;
  const sdt = idle ? 0 : dt; G.sim.update(renderer, post, cam, sdt, st === 'title' ? AWAY : P, G.world.biomeAt(cam.position), cam.position.y > -560);
  post.render({ scene, cam, over: inside && P.alive ? [cockpit.scene, cockpit.cam] : null, dt: sdt, vol: Q.vol, blur: G.settings.mblur, atm: G.atm, focus }); G.sim.seen(post, cam); hud.draw(raw);
}
const v0 = new THREE.Vector3(), AWAY = { pos: new THREE.Vector3(0, -1e4, 0), vel: new THREE.Vector3() };
boot();
