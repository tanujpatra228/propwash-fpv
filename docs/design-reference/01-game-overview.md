# 01. Game Overview

## Vision

A drone racing game anyone can pick up in a browser tab and enjoy within a minute, that still rewards practice like a real FPV sim. Fly fast, thread gates, race friends, chase your own ghost.

## Design pillars

1. **Fun first.** Flight must feel good immediately, even for someone who has never flown a drone or played a simulator.
2. **Realistic enough.** Semi-realistic look (real lighting, shadows, materials, atmosphere), not photoreal. 60 fps on a mid-range laptop.
3. **Simple controls.** Keyboard and mouse only. Every key remappable.
4. **Play with friends.** Async first (ghosts, leaderboards), then live rooms shared by link.
5. **Zero hosting cost.** Everything heavy runs in the browser. The server only relays and stores small data, inside free-tier limits.

## Target audience

- Casual players curious about FPV drones.
- Real FPV pilots who want a quick, no-setup practice toy.
- Friend groups who want a link-and-play race.

## Core gameplay loop

1. Pick a map and a mode.
2. Fly the gates in order; the next gate is always marked.
3. Watch the clock **and** the battery.
4. Beat your ghost, your friends, or the bots.
5. Earn credits, buy and upgrade parts in the Hangar, change how the drone flies.
6. Repeat on a harder map or a harder challenge.

## The flying experience

- **Horizontal:** real tilt physics. The drone tilts, thrust pushes it, air drag caps top speed near 100 km/h (28 m/s).
- **Vertical:** altitude hold. Space climbs at 6 m/s, Shift descends at 5 m/s, release both and it holds height.
- **Assists:** auto-bank leans into turns; drift assist bleeds sideways slide so turns follow the nose.
- **Feel targets:** holding Space 2 s gives about 10 m; W reaches about 60 km/h in 3 s.

## Progression systems

| System | What it gives |
|---|---|
| Training | Six lessons that teach take off, hover, land, move, turn, gates |
| Credits | Earned by laps (10), personal bests (50), challenge stars (100 each, first time) |
| Hangar | 4 propeller sets, 4 batteries, each upgradeable to level 3 |
| Battery Challenges | 1 to 3 stars per challenge |
| Best laps and ghosts | Per map, saved locally and optionally uploaded |
| Adaptive bots | Solo bots speed up when you beat them, slow down when they beat you |

## Fairness model

- **Spec class:** stock parts only, for fair comparison.
- **Open class:** any setup, shown next to the time.
- Not anti-cheat: the game is built for friends. Server checks only stop accidents and obvious junk.

## Non-goals

- Gamepad, RC transmitter, mobile or touch (kept out of scope for focus).
- Photoreal graphics, huge open world, full aerodynamic simulation.
- Accounts and passwords. Players join with a name and a link.
- Drone-to-drone collisions (drones pass through each other in multiplayer).

## Map and mode matrix

Every mode works on every map.

| Map | Theme | Signature challenge |
|---|---|---|
| Valley Sprint | Golden-hour nature valley | Factory fly-through, low lake pass |
| Downtown Dash | Daytime city | Live traffic, tower "window" portals, skybridge |
| Downtown Dash: Night | Same city after dark | Neon, lit windows, headlights, reduced visibility |
| Harbor Run | Container port at dusk | Timed swinging crane containers, ship cargo tunnel, water |
| Glacier Pass | Alpine mountain pass | Wind gusts, narrow canyon, frozen lake |

## Future concepts (designed, not built)

- Track editor with share codes.
- Drone types (racer, freestyle, cinewhoop), more parts (motors, frames), paint shop.
- Freestyle mode with trick scoring.
