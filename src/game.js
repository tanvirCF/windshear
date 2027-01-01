// Shared references between systems. Filled in by main.js.
export const G = {
  time: 0,        // seconds of play, stops while paused
  state: 'load',  // load | title | play | pause | dock | map | dead
  settings: null,
};
