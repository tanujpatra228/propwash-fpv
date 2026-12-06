# Feature: Dethrone (Crown Chase)

Status: In progress (built, needs playtest)
Phase: 7
Branch: `feat/phase-7`
Last updated: 2026-11-14

## Summary

A live-room game mode that is not a race. The crown starts free at a point in the middle of the map. Pilots race to claim it. The king wears it for at most 30 seconds in a row, and everyone else tries to dethrone them by touching their drone. If nobody does, the crown drops, respawns at its point after 5 seconds, and the scramble starts again. Every second on the crown is a point. Most points after three minutes wins. It works on every map and uses the existing rooms, lobby, name tags and minimap, so a friend can be invited with the same link.

## Player experience

- In the lobby the host picks **Race** or **Crown chase** (laps do not apply to crown chase). Everyone readies up as usual.
- 3, 2, 1, GO. Everyone starts on the starting grid. Nobody has the crown at GO: it floats free at the map's crown point.
- **The free crown:** a big spinning gold crown with a light beam hangs at the crown point. It also shows on the minimap and as a "Crown" name tag with distance. Fly into it (within 4 m) to claim it. The closest pilot wins a tie.
- **Hold limit:** a king keeps the crown for 30 seconds at most. The HUD hint counts the seconds down. A steal gives the new king a fresh 30 seconds. When time runs out the crown drops, a banner says so, and it is back at the crown point after 5 seconds (the beam is hidden meanwhile).
- The king wears a gold crown above their drone, a gold name tag, and a gold dot on everyone's minimap. A king sees it on their own drone in the chase camera and gets a banner.
- **Dethroning:** touch the king: fly into their drone. The crown changes hands at once. **Drones do not crash into each other** (they pass through); touching is only a scoring event, so a clash costs nobody a respawn.
- **Closing in:** when a chaser is within 14 m, the king sees "A chaser is close!" and the chaser sees "Close! Touch the king!".
- **Protection:** a new king cannot be dethroned for 3 seconds, so the crown cannot ping-pong.
- **Scoring:** 1 point per second on the crown. A standings panel lists points live. Three minutes, then results (rank and seconds on the crown) and a rematch.
- A crash respawns you on your starting-grid slot (no gates in this mode). The world is solid and the king can use it: lead the pack through tight gaps.

## Rules in numbers (all in `config.ts` `CROWN`)

| Rule | Value |
|---|---|
| Match length | 180 s |
| Touching distance | 1.8 m between drone centres, checked along the path each drone flew between its last two updates, so a fast pass through the king counts |
| Protection after a steal or a claim | 3 s |
| Longest hold in one stretch | 30 s |
| Crown respawn delay at the crown point | 5 s |
| Pick-up range at the crown point | 4 m, checked along the flown path |
| Warning range | 14 m |
| Pose older than | 1.5 s does not count (a frozen tab cannot steal or be stolen from) |
| Points | 1 per second on the crown |
| Players | 2 to 8, same as races |

If the king leaves, the crown drops and respawns at the crown point after the delay. If only one pilot is left, the match ends and they win.

## Server design (free-plan note)

- All scoring is on the server, driven by the position updates the room already receives (10 per second per pilot). There is **no extra timer**: the engine advances when a pose arrives, and a single alarm ends the match. A 3 minute match with 8 pilots costs the same request count as a race of that length (about 700 billed requests), well inside the 100,000 per day.
- New outgoing `crown` messages (holder, scores, how close the nearest chaser is, time left) are sent at most every 250 ms; outgoing messages are free.
- Positions are client-reported, so this is friendly-play fairness, not anti-cheat, as with races.

## Technical design

- `src/core/crown-game.ts` (pure): the match engine (`start`, `setPose`, `advance`, `remove`, `scores`, `threat` (how close the nearest chaser is), snapshot). Fully unit tested.
- `src/core/room-logic.ts`: room `mode` (`race` or `crown`), the host's `mode` message, delegating to the engine, results as ranked points.
- `src/core/room-protocol.ts`: `mode` and `crown` messages, `mode` in the room message, `score` in result rows.
- `src/game/modes/live-crown.ts`: the client mode (countdown, poses, standings by points, banners, results dialog).
- `src/drone/crown.ts`: the crown model; `RemoteDrones` parents it on the king, the player's own drone shows it when they are king.
- HUD: standings rows can carry their own detail text; name tags and minimap dots take a king style; hints tell the king and the chaser when they are close.
- Lobby: mode toggle for the host.

## Edge cases

- Two pilots touching at once: the closest one takes the crown.
- A pilot who joined late: joining during a match is refused, as for races.
- Everyone far apart: the king keeps scoring until the 30 s hold ends, then the crown drops.
- A pilot waiting at the crown point cannot take the crown before it respawns; the first update after the delay claims it.
- Network lag: positions arrive ten times a second, so touching is judged on the path between two updates, not on a single snapshot.
- Reconnecting mid-match is not supported (same as races).

## Acceptance criteria

- [ ] Host can switch mode; the lobby, countdown and results work for both modes.
- [ ] The crown starts free at the crown point, the first pilot to reach it claims it, and it drops after 30 s and respawns after 5 s.
- [ ] Touching the king takes the crown; a near miss does not; a new king is protected for 3 s.
- [ ] Points accrue only to the holder; results rank by points.
- [ ] King's crown, tag and minimap marker show for everyone; the king and the chaser see their own status.
- [ ] Works on every map.
- [ ] The match ends on time and when too few pilots remain.

## Test cases

| # | Steps | Expected | Type |
|---|---|---|---|
| 1 | Engine: touch after the protection | Steals at once; scores continue for the new king | Unit |
| 2 | Engine: fast pass through the king between updates; near miss; side by side | Pass counts; the others do not | Unit |
| 3 | Engine: steal then immediate chase | Protected for 3 s | Unit |
| 4 | Engine: king leaves | Crown goes to the top scorer | Unit |
| 5 | Engine: stale pose | Does not count | Unit |
| 5b | Engine: two touch at once | The closest wins | Unit |
| 6 | Room: mode switch by non-host, during a match | Ignored | Unit |
| 7 | Room: crown match runs to the end alarm and ranks by points | Results correct | Unit |
| 8 | Two browsers in a crown room | Both see the crown, a steal works, results appear | Browser |

## Verification and known gaps

- Verified: 17 engine tests (touch, fast pass, near miss, side by side, protection, stale poses, ties, leaving, hibernation), room tests (mode switch, crown match to the end alarm, ranking, rematch), crown mode tests, and two headless browsers on the city map: the host switched to Crown chase, both entered the match, the crown moved when one pilot touched the other, standings and hints updated.
- Not verified: how touching feels with real latency (1.8 m is a first guess), whether 3 s protection is right, the crown's look from the chase camera, a full 3 minute match with 4 to 8 pilots, results screen in a real match.
- Drones were never solid to each other, so "no crashes between drones" needed no physics change.

- 2026-11-15 bug fixed: in the first release the other pilots' drones, name tags and minimap dots were never updated in Crown chase (only in races), so pilots could not see each other. `isRoomMode` now decides which modes move the remote drones, with a test.

## Out of scope

Power-ups, hitting or pushing drones, teams, a solo version against bots (later), spectators.

## Changelog

- 2026-11-14: Created.
- 2026-11-15: The crown starts free at a central crown point (`crownSpawn` per map in `TRACK_DEFS`, picked on the racing line so it is always flyable). 30 s hold limit, 5 s respawn, beacon, minimap marker and hints. Server messages gained `holdLeftMs` and `respawnLeftMs`. No new Cloudflare usage: the same pose-driven engine, still not persisted per step. Crown spawn points are first guesses and need a playtest on every map.
- 2026-11-21: Bots can play crown chase (see `race-bots.md`): the room flies them along the racing line on the server and they follow the same rules as pilots.
- 2026-12-06: Bots chase a king who has left the racing line along the king's own flight path (see `race-bots.md`).
