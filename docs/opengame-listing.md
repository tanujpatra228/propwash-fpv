# OpenGame listing (draft)

The words for the game's page on OpenGame, written from what the game actually does (OpenGame treats a description that promises modes the game does not have as a review finding). This is a draft: nothing here is in `opengame.json` or on OpenGame yet. Field limits are OpenGame's: title 3 to 40 characters, tagline up to 140, description 40 to 500.

## Manifest fields

| Field | Value | Length |
|---|---|---|
| `title` | Propwash FPV | 12 |
| `tagline` | FPV drone racing in your browser: fly gates through a valley, a city, a harbor and a glacier, then beat the AI pilots. | 118 |
| `description` | Fly a first-person-view racing drone through gates across five maps: a valley, a city by day and night, a container harbor and an alpine glacier with gusting wind. Chase your own ghost in time trials, learn in six short lessons, upgrade propellers and batteries in the hangar, or race AI pilots and play crown chase against them. The full online version adds live rooms with friends. | 383 |
| `genre` | `racing-sports` | |
| `controls` | `["keyboard", "mouse"]` | |
| players | single (`opengame init . --players single`): the OpenGame build is played alone, against bots. The live rooms are in the full online version | |
| `requires` | `{ "desktopOnly": true, "renderer": "webgl2" }`: it needs a keyboard and mouse, and a browser with WebGL 2 | |

## Controls (for the page)

Click the view to steer with the mouse. Every key can be changed in Settings, Change controls.

| Action | Key |
|---|---|
| Fly forward / back | W / S (or the up and down arrows) |
| Slide left / right | A / D (or the left and right arrows) |
| Go up / down | Space / Left Shift |
| Turn | Mouse, or Q / E |
| Switch camera (goggles, chase, seat) | C |
| Reset to the last gate | R |
| Analog video static on / off | G |
| Motor sound on / off | M |
| Pause, back to the menu | P |

Sound is off until you press M, because browsers only allow sound after a key press.

## Feature list (for the page)

- **Five maps.** Valley Sprint (forest, lake and a factory), Downtown Dash by day and by night (traffic, birds, towers and windows to fly through), Harbor Run (cranes that swing on a timer, a cargo ship, open water) and Glacier Pass (a frozen canyon with wind that pushes you around).
- **Time trial with a ghost.** Race your own best lap, with splits at every gate.
- **Training.** Six short lessons that teach the flying, with a checklist that remembers your progress.
- **The hangar.** Earn credits and upgrade propellers and batteries. See them on a 3D turntable. Heavier packs last longer; lighter drones turn faster.
- **Battery Challenge.** Finish the laps before the pack runs out.
- **Play the bots.** Race 1 to 5 AI pilots at Easy, Medium, Hard or Pro, or play crown chase against them: take the crown, hold it for up to 30 seconds, and keep the chasers off you. In solo mode the bots tune themselves to you, so the race stays close as you improve.
- **Three cameras.** FPV goggles with analog video effects, a chase camera, and a close seat camera.
- **Real feel.** Four-motor sound with prop wash and wind, crash sounds that depend on what you hit, a battery with a low-voltage beep, and an artificial horizon, height gauge and minimap.
- **Your settings.** Graphics presets for older laptops, remappable keys, mouse sensitivity, field of view, and metric or imperial units.

## Online play (what the page should say, and what the game says)

OpenGame hosts games as static files, so live rooms, the online leaderboard and shared ghosts are not in this build. The game says so itself: choosing Race friends or Leaderboard opens a notice, "Online play is in the full version", with a button that opens the full online version through OpenGame's own link confirmation. In the full version up to 8 friends can race the same track or fight over the crown, in rooms joined by a code or a link. Suggested last line for the page: "Want to race your friends live? Open the full online version from the menu."

## Before this is used

- The jam closes on 18 December, 11:59 pm PT. Until then OpenGame lists a new original game only as a jam entry, which the owner chose not to do. The plan is a private preview and then a gallery publish on or after 19 December, each only after the owner says yes.
- The jam's "made during the jam" rule is not met by this game (first commit 1 November), which is another reason this is not a jam entry.
- Check on the first preview that the notice's link opens through OpenGame's confirmation, and that every claim above is still true of the build.
