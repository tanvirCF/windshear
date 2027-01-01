# Windshear

A first-person, open-world sky combat game built with three.js.

**Play online:** https://tanvircf.github.io/windshear/

**Play offline:** open `index.html` in Chrome, Edge or Firefox. No server is needed.

Every flight from Haven starts on the runway: hold **W**, then pull up with the mouse. To land, come in slowly and level, touch down and hold **Space**. Flights start in the outside view; press **V** to switch to the cockpit and back.

Missiles lock and launch on their own at enemies near your aim. Press **T** to turn that off, or hold the right mouse button to lock by hand.

If the game runs slowly, lower the quality in Settings. Automatic quality changes the resolution to hold 60 frames a second. Motion blur has its own switch.

There are no model or texture files. Every shape, texture and sound is generated in code when the game loads.

**Change it:** the source is in `src/`. The page runs the bundle in `dist/`, so rebuild after editing.

    npm install      # once
    npm run dev      # rebuilds on save, serves http://localhost:5173
    npm run build    # one build into dist/

| File | What it does |
| --- | --- |
| `world.js`, `islands.js` | the endless seeded world, island shapes, collision |
| `atmosphere.js`, `clouds.js` | sky, day and night, colour grade for each hour, reflections, light through thin material, clouds |
| `post.js` | per-object motion blur, bloom, ACES tone mapping |
| `volumetric.js` | sunlight and lamp beams in the haze |
| `vegetation.js` | instanced trees and grass |
| `sim.js`, `fx.js` | particles simulated on the GPU, explosions and trails |
| `procgen.js` | the geometry toolkit: lofted hulls, airfoil wings, horns, lathes, surface detail |
| `runway.js` | Haven's runway, hangar and tower |
| `ik.js`, `strider.js`, `turret.js` | two-bone inverse kinematics, the walking gun, the fixed gun |
| `ship.js`, `models.js` | your ship from outside, enemies, carrier, spires, docks, whales |
| `player.js`, `cockpit.js`, `hud.js` | flight model, weapons and both cameras, cockpit, markers |
| `enemies.js`, `outposts.js`, `combat.js` | enemy ships, spires and the carrier, projectiles |
| `missions.js`, `map.js`, `save.js` | story and encounters, chart, saves and upgrade prices |

Enemy health, speed and damage are in `SPEC` at the top of `enemies.js`. Upgrade costs are in `save.js`.
