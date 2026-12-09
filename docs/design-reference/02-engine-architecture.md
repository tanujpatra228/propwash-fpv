# 02. Engine and Architecture

## Technology stack

| Layer | Choice | Why |
|---|---|---|
| 3D | Three.js (WebGL) | Light, huge community, enough visual quality |
| Language | TypeScript, strict mode | Catches mistakes early, self-documenting |
| Build | Vite | Fast dev server, small static output |
| Physics | Custom flight model + simple collision shapes | Drone flight is simple; a full physics engine is unnecessary |
| Audio | Web Audio API, fully synthesised | Zero sound files to download |
| Textures | Seeded canvas painting at startup | Zero image files to download |
| Backend | Serverless worker + SQLite database + one stateful object per live room (WebSockets) | Fits free-tier limits |
| Package manager | pnpm, exact version pins | Reproducible builds |

## Module layers

Imports only flow one way (left to right):

```
config → core → physics / world / input → drone → ui → game → main
```

| Layer | Responsibility |
|---|---|
| **config** | The single source of truth for every tunable number (flight, battery, maps, parts, bots, audio, quality presets) |
| **core** | Pure helpers: math, seeded noise and RNG, storage, formatting, renderer and post-processing, ghost codec, room protocol and room logic, crown game engine, shared clock |
| **physics** | Collider world (boxes, cylinders, dynamic boxes), collision queries and response, world bounds |
| **world** | Terrain, water, sky, stars, clouds, track spline, gates, scenery and per-map builders (city, harbor, glacier), wind field |
| **input** | Named actions and key bindings, keyboard and pointer-lock mouse, drag fallback |
| **drone** | Drone 3D model, flight model, battery, parts and stats, ghost recorder/player, track-following AI, bot racer, crown model |
| **ui** | DOM-only screens and widgets: menu, hangar, lobby, HUD, OSD, gauges, minimap, banners, dialogs |
| **game** | The state machine, frame loop, modes, camera rig, lap tracker, audio director, online services |

Rule: shared logic has exactly one home. For example, battery current is computed by one function used by the battery, the Hangar estimate and the HUD.

## Frame loop

Each frame, in order:

1. Read input (keys, mouse delta).
2. Step the flight model (or AI drones in the menu). Time step clamped to 1/20 s max (protects physics after a stall) and 0.0001 s min.
3. Collisions: sub-stepped so the drone never moves more than 0.25 m between checks (max 8 sub-steps).
4. Lap and gate logic.
5. Mode logic (timers, scoring, banners).
6. Camera rig.
7. HUD (text every 3rd frame, moving markers every frame, minimap every 2nd frame).
8. Audio parameters.
9. Render + post-processing.

## Game modes as plug-ins

Each mode implements one interface and receives a **ModeHost** that exposes only what a mode may use: the flight model, battery, lap tracker, gates, landing-pad pose, ground height, `placeDrone`, `flashBanner`, `offerNextSteps` (a "what next?" dialog). Modes never touch the scene, DOM or renderer directly, which makes them unit-testable with a fake host.

Mode ids: `free`, `trial`, `training`, `challenge`, `live`, `crown`.

## Procedural world, deterministic everywhere

- All noise uses a fixed integer hash; placement uses a seeded RNG, never a random call. Every player sees the identical world.
- A map is **a world family plus an atmosphere** (for example the night city is the city family with the night atmosphere).
- Each map has a **world version** number. Changing a world bumps it, which automatically invalidates saved ghosts and best laps for that map.
- The active map is chosen at page load (URL parameter, then saved choice, then default). Switching maps reloads the page. Trade-off: about 2 s to switch, but no memory for unused worlds and no swap bugs.

## Track system

- Each track is a closed **spline through control points** `[x, z, clearance above ground]`, with special named clearances (for example "fly 3.4 m above the factory floor", "2.4 m above the lake").
- 4,000 samples along the spline, smoothed (4 passes) and kept at least 1.8 m above ground.
- Curvature is computed and smoothed so AI and ghosts can bank realistically (max 22 m/s² sideways).
- Always **12 gates** per track. Gates are spaced evenly or placed at hand-picked anchors.
- `poseAt(distance, lateralOffset, speed)` returns a banked pose on the line: used by menu drones, bots and replays.

## Flight model ("beginner angle mode")

Inputs: forward/back, slide left/right, up/down, yaw (keys, mouse delta, or drag stick).

| Step | Rule |
|---|---|
| Yaw | Keys at 2.2 rad/s × (0.85 + 0.15 × grip), plus mouse delta as a direct angle |
| Auto-bank | Roll += yaw rate × 0.14, capped at 0.45 rad, scaled in by horizontal speed up to 12 m/s |
| Tilt | Pitch and roll ease toward ±0.72 rad (41°) at 6 /s × grip |
| Wobble | Small value-noise jitter on pitch/roll, up to 0.04 rad × prop wobble, at 9 Hz |
| Thrust | g / max(0.4, up.y) × (lift × stock mass / mass) × power factor. Tilting never loses height |
| Vertical | Altitude hold: velocity eases toward climb 6 m/s or descend 5 m/s at 3 /s |
| Drag | Per second: 0.007 × speed + 0.1, both divided by topSpeedFactor² |
| Drift assist | When not sliding on purpose, bleed sideways speed at 1.2 /s × grip |
| Wind | Air movement added directly to position; drift assist does not fight it, so the pilot steers into it |
| Motors cut | Battery empty: gravity and drag only |
| Effort output | 0.45 × tilt ratio + 0.35 × climb + 0.2 × speed ratio², feeds the battery |

## Battery model

A real 4S LiPo simulation.

- Current = (8 A hover + 42 A × effort^1.5) × drain factor. Hover ≈ 8 A, racing ≈ 35 A.
- Charge drops by mAh used / capacity.
- Voltage = cells × per-cell curve (4.20 V full, 3.95 at 80%, 3.80 at 50%, 3.65 at 20%, 3.55 at 10%, 3.30 empty) minus sag (current × 0.012 Ω for 4S).
- Below 20%: power factor eases from 1 to 0.6 (the drone gets weak). At 0%: motors cut and it falls.
- "Time left" uses an 8 s smoothed average current.
- Result: about 3 to 4 laps per stock pack at racing pace.

## Collisions

| Rule | Value |
|---|---|
| Drone radius | 0.18 m |
| Ground | Crash above 8 m/s; else rest 0.1 m above, slide keeping 85% speed per 1/60 s |
| Water | Any contact = crash |
| Obstacles | Crash above 4 m/s; else bump (push out, 30% restitution) |
| Shapes | Oriented boxes (buildings, gates, containers), stacked vertical cylinders (trees), dynamic boxes (vehicles, crane loads) |
| Broad phase | Uniform grid, 16 m cells |
| Crash | 1.6 s of static, then respawn at last gate facing the next one |
| World bounds | Hard invisible wall with a faint grid that fades in within 140 m |

Every collider carries a **kind** (ground, water, gate, factory, container, building, tree, vehicle, crane, rock) which drives the crash message and the crash sound.

## Rendering

- WebGL renderer, ACES tone mapping, soft shadows from one directional light that follows the camera.
- Sky dome shader + image-based lighting from the same sky; exponential fog per atmosphere.
- Post chain: render → (bloom, disabled: it white-washed views into the sun) → output → **FPV lens pass** (barrel distortion 0.22, chromatic aberration 0.0022, vignette, grain, analog static).
- Instancing everywhere (trees, rocks, grass, cars, pedestrians, lamps). Scenery is split into 200 m chunks so the GPU culls off-screen chunks.
- Static geometry (buildings, factory, gates) is merged into a few meshes; each part still gets its own collider.

### Quality presets

| Preset | Pixel ratio | Shadow map | Grass |
|---|---|---|---|
| Low | 0.75 | Off | Off |
| Medium (default) | 1.0 | 1024 px | On |
| High | 1.75 | 2048 px | On |

Performance targets: 60 fps at 1080p on Medium on a mid-range laptop, under 150 to 250 draw calls, tiny initial download.

## Networking

### Async (leaderboard and ghosts)

- Small JSON API: submit best lap, read leaderboard (cached 30 s), fetch ghost (cached 300 s, immutable).
- One best lap per pilot per map version. Server sanity checks: lap 30 to 600 s, ghost length matches lap time within 5%, no sample jump faster than 45 m/s, ghost starts within 30 m of the start gate, body under 40 KB, one submission per 10 s.
- Pilot identity is a random id stored in the browser plus a display name. No accounts.

### Ghost format

20 Hz samples of position (1 cm steps) and yaw/pitch/roll (0.01 rad steps), delta-encoded integers. A 45 s lap is about 5,400 numbers, under 20 KB.

### Live rooms

- One stateful server object per room, WebSockets with hibernation (idle rooms cost nothing).
- Room code: 5 characters from an alphabet without look-alikes (`ABCDEFGHJKMNPQRSTUVWXYZ23456789`).
- The room logic is a **pure state machine** (messages + clock in, state + messages out). The same code runs on the server and in the browser for solo bot games.
- Phases: lobby → countdown (3 s) → racing → results → lobby.
- Clients send pose at 10 Hz only during a race (cm and 0.01 rad integers, plus distance to next gate). Server relays immediately.
- Clients draw others 100 ms in the past with interpolation, extrapolate up to 250 ms, fade a silent drone after 5 s.
- Gates must arrive in order and at least 1 s apart; finish order is decided by server clock.
- Limits: 8 pilots, 512-byte frames, 20 messages/s, chat 120 chars and 1 msg/s, race hard stop 15 min, idle room deleted after 1 hour.
- Budget maths: 8 pilots × 10 Hz × 240 s = 19,200 incoming messages ≈ 960 billed requests per race, about 100 full races per day inside a 100k/day free limit.

### Shared clock

Moving hazards (traffic, cranes, wind gusts, wildlife) are pure functions of a wall-clock time, so every player in a room sees the same car and the same crane position with no network traffic.

## Storage (browser)

All keys share one prefix and a version suffix, and corrupt data always falls back to defaults: key bindings, mouse sensitivity, quality, pilot settings, audio levels, training progress, best laps and ghosts per map version, hangar progress, bot pace per skill, selected map, pilot name and id, pending upload.

## Testing approach

- Pure modules (flight, battery, room logic, crown engine, bots, track, plans) have unit tests.
- World tests prove the racing line never touches a solid (1.2 m margin), stays 1.8 m above ground, and moving hazards block the line less than 30% of the time.
- Headless-browser runs fly synthetic laps through all 12 gates.
