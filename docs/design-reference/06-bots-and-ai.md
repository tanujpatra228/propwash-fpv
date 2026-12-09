# 06. Bots and AI

Three kinds of AI: the menu flyby racers, race bots, and crown-chase bots. None of them collide with anything; they follow known-safe paths.

## Skill table

| Skill | Description | Top speed | Cornering (sideways accel) | Acceleration | Valley lap |
|---|---|---|---|---|---|
| Easy | A relaxed casual pilot | 15 m/s | 12 m/s² | 0.9 /s | ~74 s |
| Medium | Beatable without perfect lines | 21 m/s | 16 m/s² | 1.2 /s | ~53 s |
| Hard | Quick and clean, takes a good lap | 26 m/s | 21 m/s² | 1.7 /s | ~43 s |
| Pro | At the drone's limits | 28 m/s | 26 m/s² | 2.4 /s | ~39 s |

Cornering is the key lever: a skill changes how hard bots take bends, not only straight-line speed. Bot names: Ava, Kai, Zed, Mia, Rex, Nova, Jet, Sky. Max 5 bots per room; they count toward the 8-pilot limit; a human joining a full room replaces a bot.

## Race bots

- **Racing line follower:** each bot moves along the track spline. Target speed at each point = min(top speed, sqrt(cornering / curvature)). It looks ahead (about 0.6 s) to slow before bends, speeds up gently, brakes harder (2.5 /s in the menu version).
- Small lateral offsets and wobble so bots do not fly in lockstep.
- **Deterministic:** a pure function of race time with a fixed 1/60 s step. Every browser simulates the same bots from GO, so bot movement costs **zero network traffic**.
- **Host reports progress:** the host's browser tells the server each bot's gates and race time at most twice a second (and on finish). If the host leaves, the next host continues: the simulation is identical everywhere.
- The server ranks bots by reported finish time, so close finishes are ordered by real race time.
- Bots in battery-themed races do not drain.

### Adaptive difficulty (solo only)

After each solo race: **+5% speed when you beat them all, −4% when a bot won**, cornering scales with the square, clamped to 75% to 125%. Saved per skill. The lobby shows "They tune to you: +10%". A Pro bot at +25% is faster than the drone is meant to fly, so there is always a harder target.

## Crown-chase bots

Run on the server inside the crown engine, stepped whenever a human pose arrives (no extra timers or messages; about 0.03 ms per step for 5 bots).

| Skill | Accel | Reaction | Approach range | Lead | Flee look-ahead |
|---|---|---|---|---|---|
| Easy | 5 m/s² | 0.9 s | 6 m | 0 s | 1.2 s |
| Medium | 9 | 0.5 s | 9 m | 0.3 s | 2.2 s |
| Hard | 13 | 0.25 s | 12 m | 0.5 s | 3.2 s |
| Pro | 18 | 0.12 s | 16 m | 0.8 s | 4 s |

Behaviour:

- **Crown free or respawning:** fly the line to the crown point and wait; go straight for it within 14 m once claimable.
- **Someone else is king:** aim ahead of the king by the lead time. If the king is within 8 m of the racing line, go to the nearest line point. If the king is off the line, **follow the king's own recent flight path** (sampled every 0.1 s, up to 600 points, reset on a 40 m jump) because a human already proved it clear of walls. Leave the path for a direct touch inside the approach range.
- **Wearing the crown:** run along the line in the direction that keeps the most distance from the nearest pilot a few seconds ahead.
- Brake 14 m/s², drift back to the line at 8 m/s, step 1/30 s, catch up at most 0.25 s after a stall (no teleporting).
- Bots play by exactly the same claim, touch, protection and hold rules as humans.
- The server needs each map's racing line without loading the world, so each line is stored as a small table (8 m spacing, about 11 KB); a test fails if the real track changes.

## Menu flyby AI

Three drones (cyan #3EC7FF 25.7 m/s, magenta #FF4FA3 25.0 m/s, lime #B6FF3B 24.2 m/s) race the track behind the main menu with lateral offsets −1, +1, −0.2 m and max 18 m/s² cornering. A broadcast director cuts every 7 s between chase (7 m behind), side tracking (13 m out) and fixed trackside (120 m ahead, 3 m up) shots. Racers start halfway between gates so the camera never sits inside a frame.

## Design lessons

- A bot that never gets faster becomes dull as the player improves: add a skill at the physical limit and adapt in solo.
- Determinism + shared clock means multiplayer AI for free.
- Let bots borrow human paths instead of building navigation meshes.
