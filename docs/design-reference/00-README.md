# Propwash FPV: Design Reference

A self-contained design and engineering reference for **Propwash FPV**, written for reuse in other projects. Every number in these documents is the value the game actually runs with.

## The game in brief

Propwash FPV is a browser-based FPV (first-person view) drone racing game. You fly a small 5-inch-class racing quad through glowing gates on hand-built maps, using only a keyboard and mouse. It opens instantly in any modern desktop browser: no install, no account, no download of large assets, because every world, texture and sound is generated in code.

The core promise is **"flying feels good within the first minute"**. A beginner-friendly flight model (altitude hold, auto-bank, drift assist) sits on top of real tilt-and-thrust physics, so it is easy to start and still has a skill ceiling. Around that core sit a real battery simulation, drone parts with trade-offs, five maps, solo and live multiplayer modes, AI bots, ghosts and leaderboards.

| Fact | Value |
|---|---|
| Genre | Arcade-sim FPV drone racing |
| Platform | Desktop browser (keyboard + mouse) |
| Engine | Three.js + TypeScript, custom physics |
| Hosting | Static site plus a tiny serverless backend on a free hosting tier |
| Players | Solo, async (ghosts, leaderboard), live rooms of up to 8 |
| Maps | 5 (Valley Sprint, Downtown Dash, Downtown Dash: Night, Harbor Run, Glacier Pass) |
| Modes | Free flight, Time trial, Training, Battery Challenge, Live race, Crown chase (Dethrone), Play the bots, Leaderboard ghost races |
| Asset pipeline | 100% procedural: geometry, textures, sky, sound |

## Documents

| # | Document | Covers |
|---|---|---|
| 01 | [Game overview](01-game-overview.md) | Vision, pillars, audience, core loop, progression, non-goals |
| 02 | [Engine and architecture](02-engine-architecture.md) | Stack, layers, frame loop, rendering, flight model, battery, collisions, networking, determinism, performance |
| 03 | [Game modes and races](03-game-modes.md) | Every mode, its rules, scoring, and race formats |
| 04 | [Drone design](04-drone-design.md) | Drone body, propellers, batteries, upgrades, credits, stats, visual variants |
| 05 | [Maps and world assets](05-maps-and-assets.md) | All maps, atmospheres, and every asset: trees, houses, buildings, cars, cranes, ships and more |
| 06 | [Bots and AI](06-bots-and-ai.md) | Bot skills, race bots, crown-chase bots, menu flyby AI, adaptive difficulty |
| 07 | [Menus, HUD and UI](07-menus-hud-ui.md) | Main menu, settings, hangar, lobby, HUD/OSD, cameras, controls, visual identity |
| 08 | [Audio design](08-audio-design.md) | Fully synthesised motor, wind, crash, UI and crown-chase sound |
| 09 | [Tuning cheat sheet](09-tuning-cheat-sheet.md) | All key constants in one place for quick reuse |

## How to reuse

- **Concepts** (modes, parts trade-offs, crown chase rules, bot design) transfer to any racing or vehicle game.
- **Numbers** (flight, battery, collisions, audio) are tuned and playtested starting points: copy them, then tune.
- **Procedural asset recipes** in doc 05 describe each object as primitives, sizes and colours, so they can be rebuilt in any engine.
