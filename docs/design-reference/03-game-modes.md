# 03. Game Modes and Races

All modes work on all five maps. Every track is a closed loop of 12 gates passed in order; a lap ends when you cross the start gate after gate 12.

## Mode list

| Mode | Players | Goal | Battery | Timer |
|---|---|---|---|---|
| Free flight | 1 | Explore, learn | Drains (can be turned off); swap on the pad | None |
| Time trial | 1 | Best lap vs your ghost | One pack per run | Lap clock |
| Training | 1 | Learn to fly in 6 lessons | Never drains | None |
| Battery Challenge | 1 | Finish N laps before the pack dies | One pack, no swap | Par time |
| Leaderboard ghost race | 1 (+ a recorded pilot) | Beat another pilot's best lap | One pack | Lap clock |
| Race friends (live race) | 2 to 8 | Finish first | Per race | Race clock |
| Crown chase (Dethrone) | 2 to 8 | Hold the crown longest | Not a factor | 3 min match |
| Play the bots | 1 + 1 to 5 bots | Race or crown chase vs AI, offline | As above | As above |

## Free flight

- Start landed on the pit pad, facing the start straight. No countdown.
- Gates still glow; passing them updates the gate counter and respawn point.
- **Battery swap:** land on the pad (under 0.15 m high, within 1.4 m of centre, under 0.5 m/s) and hold still 2 s. A progress ring fills, then "Fresh battery".
- Empty battery: motors cut, drone falls, respawn on the pad with a fresh pack (3 s grace).
- Wind can be switched off here (and in Training).

## Time trial (with ghost)

- Drone hovers 4 m behind gate 0. 3, 2, 1, GO (input locked during countdown; "GO" shown 0.9 s).
- **Flying start:** lap 1 starts when you cross gate 0. Later laps start the instant the previous one ends.
- **Splits:** at each gate, your time vs the same gate on your best lap, green ahead, red behind, for 2 s.
- **Crash or R:** respawn at last gate, clock keeps running, battery not refilled.
- **One battery per run:** keep lapping until it dies. Summary: "Battery empty · n laps · best m:ss.ss". A lap in progress does not count.
- **Ghost:** your best lap replays as a translucent pale-blue drone tagged "Best lap", starting with your current lap.
- New best: "New best lap" banner, three-note chime, ghost replaced.

## Training

No battery drain, no timer. Checklist panel ticks steps live. Progress saved per finished lesson.

| # | Lesson | Steps |
|---|---|---|
| 1 | Take off | Rise to 3 m |
| 2 | Hover and land | Rise to 3 m; hover 5 s (above 1.5 m, under 3 m/s); land on the pad |
| 3 | Fly forward | Fly 40 m from the pad; return and land on the pad |
| 4 | Turn | Full circle one way; full circle the other way |
| 5 | Your first gate | Fly through the start gate |
| 6 | A short course | Fly the first four gates in order |

Landing counts within 1.6 m of the pad centre, on the ground, under 0.5 m/s. Crash respawn: pad for lessons 1 to 4, last gate for 5 and 6. Finish: dialog with Back to menu / Try a time trial / Keep flying.

## Battery Challenge

Finish the laps before the single pack dies. Setup choice in the Hangar is part of the puzzle.

| Challenge | Goal | Par | Rule |
|---|---|---|---|
| Three on a pack | 3 laps | 2:30 | Easy on stock |
| Five on a pack | 5 laps | 4:10 | Needs an efficient setup and smooth flying |
| Heavy sprint | 2 laps | 1:25 | Hauler 5-blade props required |
| Endurance | As many laps as possible | none | Score = laps + fraction of last lap |

- **Stars:** 1 for finishing, 2 for finishing with at least 15% battery, 3 for finishing under par.
- 100 credits per star, first time only.
- In flight the battery gauge projects "Battery needed ≈ 62%" from the average drain per lap so far.
- Fail: "Out of battery on lap 4".

## Online leaderboard and ghost races

- Your personal best uploads automatically after the lap under a pilot name (no account). Offline laps queue and send later.
- Leaderboard shows the top 20 per map with time and gap to first.
- **Race this ghost** starts a time trial against that pilot's ghost. **Copy link** shares a URL that starts the ghost race directly.
- Never blocks play: if the server is down the board says "Offline".

## Race friends (live race rooms)

1. Create a room or type a code. Lobby shows the 5-letter code, Copy invite link, pilots (name, ready, ping), chat, lap count (host picks 1 to 5, default 3), mode (Race or Crown chase) and bots.
2. Friends open the link and press Ready.
3. Host starts (at least 2 humans, everyone ready). Server-timed 3-2-1-GO so all start together.
4. **Starting grid:** two columns 1.2 m either side of centre, first row 4 m behind the start gate, rows 3.5 m apart. Each slot has its own drone colour.
5. Race: others appear as coloured drones with name tags and minimap dots, heard in 3D. **Drones never collide with each other.**
6. Live position: ranked by laps, then gates, then distance to the next gate. Panel shows "2nd / 4".
7. Finish banner per finisher. Results when all finish or 60 s after the first finisher: place, name, total time, best lap. **Rematch** returns to the lobby.

Rules: host hands over to the longest-present pilot if they leave; joining mid-race is refused; a disconnected racer fades after 5 s and is DNF; a different map or world version is refused with a clear message (and an offer to switch).

## Crown chase (Dethrone)

A non-race multiplayer mode: tag meets king of the hill.

| Rule | Value |
|---|---|
| Match length | 3 minutes |
| Start | Crown floats free at the map's crown point (a big spinning gold crown with a light beam) |
| Claim | Fly within 4 m of the free crown (checked along the flown path; closest wins ties) |
| Dethrone | Touch the king: pass within 1.8 m between drone centres, checked along both flight paths between updates, so fast passes count |
| Protection | New king cannot be dethroned for 3 s |
| Hold limit | 30 s max in one stretch, then the crown drops |
| Respawn | Dropped crown returns to the crown point after 5 s |
| Warning | Chaser within 14 m: king sees "A chaser is close!", chaser sees "Close! Touch the king!" |
| Scoring | 1 point per second wearing the crown |
| Stale data | Positions older than 1.5 s ignored (a frozen tab cannot steal or be stolen from) |
| Crashes | Respawn at your grid slot; the world is solid and the king can use it to shake chasers |

The king wears a gold crown above the drone, a gold name tag and a gold minimap dot. A hold-time countdown, heartbeat audio that speeds up as the hold runs out, and a sonar pulse as chasers close in drive the tension. Scoring runs on the server, advanced by incoming poses, so it costs no extra network traffic.

## Play the bots (solo)

Opens the same lobby as a live room, but with you plus three bots and no server: the room logic runs in the page. Choose Race or Crown chase, laps, bot count (0 to 5) and skill (Easy, Medium, Hard, Pro), **Battery race** (Off: battery never ends the race; On: run out before the finish and you are out) and **Drones** (Stock drones: everyone flies the same drone; Hangar setups: everyone flies their own parts). The same two options exist in live rooms. Bots adapt to you after each race (see doc 06).

## Race formats summary

| Format | Win condition |
|---|---|
| Lap time (time trial, ghost race) | Fastest single lap |
| Multi-lap race (live, bots) | First across the line after N laps |
| Endurance | Most laps on one pack |
| Battery Challenge | Finish N laps on one pack, stars for margin and pace |
| Crown chase | Most seconds holding the crown |

## Respawn rules (all modes)

- Crash or R: last passed gate, 2 m ahead of it, at least 0.3 m above ground, facing the next gate, zero velocity.
- Free flight with no gate yet: the pad.
- Crown chase: your grid slot.
