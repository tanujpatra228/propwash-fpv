# 07. Menus, HUD and UI

## Visual identity

| Token | Value | Use |
|---|---|---|
| Ink | #0A1118 | Page background |
| Panel | rgba(11,19,27,0.74) | Glass panels |
| Panel hi | rgba(22,34,46,0.86) | Hover, active |
| Line | rgba(176,206,230,0.18) | Borders |
| Foreground | #EAF1F6 | Text |
| Muted | #93A6B6 | Secondary text |
| Gate orange | #FF7A1A (hi #FFB35E) | Brand, primary buttons, gates |
| Sky | #5CC8FF | Info, links |
| OK | #5FE08C | Safe, faster split |
| Warn | #FFC94A | Low height, low battery |
| Bad | #FF5A6A | Danger, slower split |

Fonts: **Saira Condensed** (display, bold uppercase), **Barlow** (body), **Share Tech Mono** (FPV OSD). Dark theme. Title "PROPWASH" with "PROP" in orange.

## Main menu

Live background: AI drones racing with broadcast camera cuts. Loading screen ("Building the valley…") fades into it. Left column of large uppercase buttons with subtitles:

| Button | Subtitle |
|---|---|
| Free flight (primary) | Explore the valley at your own pace |
| Time trial | "Best lap 0:45.27" or "Set your first lap time" |
| Training | "Lesson n of 6 · Title" or "Learn to fly in six short lessons" |
| Hangar | Propellers and batteries |
| Battery Challenge | Finish the laps before the battery dies |
| Maps | Cards for every map |
| Race friends | Live race with up to 7 others |
| Play the bots | Solo race or crown chase against AI pilots |
| Leaderboard | Fastest laps. Race a friend's ghost |
| Controls | Change keys and mouse speed |
| Settings | Graphics quality, battery |

## Settings

- Graphics quality: Low / Medium / High with a one-line description and a live fps readout ("Running at about 58 frames per second").
- Goggles camera: Field of view 70° to 110° (default 86°), Camera tilt 0° to 50° (default 25°).
- Sound: Master, Motors, Effects, Ambience sliders (0 to 100, gain = (v/100)²).
- Mouse: Normal / Inverted turning.
- Units: Metric (km/h, m) / Imperial (mph, ft).
- Wind: On / Off (free flight and training only; races always windy).
- Battery drain in free flight: On / Off.

## Maps screen

One card per map: an inline vector illustration, name, one-line blurb, your best lap there. Picking one reloads the game into that map.

## Hangar

The drone on a lit stand, slowly turning. Two tabs: Propellers, Batteries. Each part card: name, blades or cells/capacity, blurb, price or "Owned", level pips 1 to 3, Upgrade button. Stat bars (top speed, grip, lift, drain, weight) compare to the current setup in green/red. Estimated flight time at racing pace. Credits balance at the top. The 3D model updates instantly (blade count, battery size and label colour).

## Lobby (live room and solo bots)

Room code (big), Copy invite link, pilot list (colour chip, name, robot tag for bots, ready tick, ping), chat, host controls: mode (Race / Crown chase), laps 1 to 5, bots count 0 to 5 and skill, Battery race (Off / On), Drones (Stock drones / Hangar setups). Ready / Start race. Guests see host controls disabled. Solo shows "They tune to you: +n%".

## In-flight HUD

### FPV OSD (goggles view only, white mono text with black outline)

| Corner | Content |
|---|---|
| Top left | Voltage with sag (e.g. 16.4V, yellow below 20%), mAh used, blinking LOW BATTERY |
| Top right | ● REC (red), LQ 97–99, flight timer mm:ss |
| Bottom left | ANGLE (flight mode), THR 42% |
| Bottom right | Speed (84 km/h) |
| Centre | Crosshair and a horizon line that tilts with roll and moves with pitch, corrected for camera uptilt |

### Game HUD (all cameras)

| Element | Where | Content |
|---|---|---|
| Race panel | Top left | Lap n, current, last, best, split (green/red); "Lap n / N" in challenges |
| Mode tag | Top left | e.g. "Free flight" + hint |
| Lesson panel | Top left | Training checklist |
| Standings | Side | Live positions or crown points |
| Gate counter | Top centre | GATE n / 12 |
| Next-gate marker | On the gate, clamped to screen edge | Diamond + distance |
| Minimap | Bottom right, round | Track, landmarks, your arrow, ghost and pilot dots, gold crown dot |
| Height gauge | Bottom left | Big value, bar (square-root scale to 30 m), green ≥ 2 m, yellow 0.6 to 2, red < 0.6 |
| Battery gauge | Bottom left | %, bar, time left, pad-swap ring; green > 50%, yellow > 20%, red |
| Speed gauge, wind gauge | Bottom | Wind arrow relative to the nose on windy maps |
| Flight menu | Top right | Camera, Analog static, Motor sound, Reset to last gate, Change controls, Exit to menu, each with its key |
| Help bar | Bottom centre | Current keys |
| Countdown, banners | Centre | 3 2 1 GO; Crashed + reason; New best lap; Low battery; Battery empty; Fresh battery; Lesson complete |
| Name tags | Above drones | Fade 60 m to 400 m (to 40%), distance shown when near; gold for the king |
| Ground line | Chase camera | Dashed line (0.22 m dash, 0.16 m gap) and ring under the drone, height colours |

Layout adapts below 1100 px and 760 px wide.

## Cameras

| Camera | Setup |
|---|---|
| Goggles | 0.035 m up, 0.07 m forward, uptilt 25°, FOV 86°, lens pass, own drone hidden |
| Chase | 3.6 m behind, 1.15 m up, looks 2 m ahead, smoothing 8 /s, FOV 70°, ≥ 0.5 m above ground |
| Seat | One third of chase: 1.2 m behind, 0.38 m up |
| Broadcast (menu) | Chase / side / trackside cuts every 7 s |

C cycles goggles → chase → seat. **FPV lens:** barrel distortion, chromatic aberration, vignette 0.85, grain 0.05 analog or 0.012 clean. **Analog static** rises from 260 m to 420 m from the pits (up to 0.5), 0.12 inside the factory, 0.4 to 1.0 during a crash; G toggles.

## Controls (all remappable, two slots each)

| Action | Default | Alternate |
|---|---|---|
| Fly forward / backward | W / S | ↑ / ↓ |
| Slide left / right | A / D | ← / → |
| Go up / down | Space / Left Shift | |
| Turn left / right | Q / E (and mouse) | |
| Switch camera | C | |
| Reset to last gate | R | |
| Analog static | G | |
| Sound on/off | M | |
| Pause / menu | P | |

Mouse turns via pointer lock (click the view, Esc releases); if refused, click-and-drag acts as a joystick. Mouse speed 0.3× to 3.0×. Rebind: click a slot, press a key; a key already in use moves and the panel says so; Esc cancels, Backspace clears; browser keys cannot be bound. Blur releases held keys.

## Pilot names

2 to 12 visible characters, any language, emoji count as one, separators space _ - . not at the ends; markup, control and invisible characters refused (never silently changed).

## Static-host fallback

When hosted on a static-only portal, Race friends and Leaderboard open a notice ("Online play is in the full version") with Open the full version / Keep playing; everything offline still works.
