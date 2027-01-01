// Progress and settings in localStorage. Everything still works if storage is blocked.
const KEY = 'windshear.save.v1', SKEY = 'windshear.settings.v1';
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export const newSave = () => ({ stage: 0, salvage: 0, up: { guns: 0, missiles: 0, shield: 0, hull: 0, engine: 0 }, freed: {}, caches: {}, explored: {}, dock: '0,0', kills: 0, carriers: 0, whales: 0, tier: 0, time: 0, day: 0.315, waypoint: null });
export const loadSave = () => { const s = read(KEY); return s ? { ...newSave(), ...s, up: { ...newSave().up, ...s.up } } : null; };
export const storeSave = (s) => write(KEY, s);
const calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEF = { ver: 2, sens: 1, invert: false, sfx: 0.8, music: 0.55, quality: 'auto', view: 'chase', autoMis: true, mblur: !calm, roll: !calm, shake: !calm, fov: 78 };
export const loadSettings = () => {
  const s = read(SKEY) || {};
  if (!(s.ver >= 2)) { delete s.view; s.ver = 2; } // flights used to start in the cockpit; older saved settings move to the outside view once
  return { ...DEF, ...s };
};
export const storeSettings = (s) => write(SKEY, s);

export const UPGRADES = {
  guns: { name: 'Cannons', text: ['Harder hits, cooler barrels'], cost: [120, 260, 480, 800], stat: (l) => `${10 + l * 3} damage` },
  missiles: { name: 'Missiles', text: ['More tubes, more locks'], cost: [110, 240, 440, 760], stat: (l) => `${6 + l * 2} tubes, ${3 + l} locks` },
  shield: { name: 'Shield', text: ['Stronger, faster to recover'], cost: [110, 250, 460, 780], stat: (l) => `${100 + l * 30} shield` },
  hull: { name: 'Hull', text: ['Thicker plating'], cost: [90, 210, 400, 700], stat: (l) => `${100 + l * 30} hull` },
  engine: { name: 'Engine', text: ['Higher speed, longer boost'], cost: [100, 230, 430, 740], stat: (l) => `${Math.round((150 + l * 11) * 3.6)} km/h cruise` },
};
