# 09. Tuning Cheat Sheet

Units: metres, seconds, radians, amps unless noted.

## Flight

| Constant | Value |
|---|---|
| Gravity | 9.81 |
| Max tilt | 0.72 rad (41°) |
| Tilt response | 6 /s |
| Min "up" for thrust | 0.4 |
| Climb / descend | 6 / 5 m/s |
| Vertical response | 3 /s |
| Drag quadratic / linear | 0.007 / 0.1 |
| Key turn rate | 2.2 rad/s |
| Yaw smoothing | 8 /s |
| Auto-bank gain / max / full at | 0.14 / 0.45 rad / 12 m/s |
| Drift assist | 1.2 /s |
| Top speed | 28 m/s (~100 km/h) |
| Wobble max / rate | 0.04 rad / 9 Hz |
| Throttle response | 6 /s |

## Battery

| Constant | Value |
|---|---|
| Hover current / extra | 8 A / 42 A |
| Effort exponent | 1.5 |
| Internal resistance (4S) | 0.012 Ω |
| Low threshold | 20% |
| Low power | 0.6 + 2 × charge |
| Avg current time constant | 8 s |
| Cell curve | 0:3.30, 0.1:3.55, 0.2:3.65, 0.5:3.80, 0.8:3.95, 1:4.20 V |

## Collisions and respawn

| Constant | Value |
|---|---|
| Drone radius | 0.18 |
| Ground crash speed | 8 m/s |
| Obstacle crash speed | 4 m/s |
| Bump restitution | 0.3 |
| Max step / substeps | 0.25 m / 8 |
| Crash duration | 1.6 s |
| Respawn ahead of gate | 2 m |

## Race rules

| Constant | Value |
|---|---|
| Gates per track | 12 |
| Gate opening | 4.2 × 3.0 m |
| Countdown | 3 s |
| Start behind gate | 4 m |
| Split shown | 2 s |
| Ghost | 20 Hz, 1 cm, 0.01 rad, max 600 s |
| Online lap range | 30 to 600 s |
| Room size | 2 to 8, 1 to 5 laps (default 3) |
| Pose rate | 10 Hz |
| Interpolation delay / max extrapolation | 100 / 250 ms |
| Finish grace | 60 s after first finisher |
| Race hard stop | 15 min |

## Crown chase

Match 180 s · touch 1.8 m · warn 14 m · protect 3 s · hold max 30 s · respawn 5 s · claim 4 m · stale pose 1.5 s · 1 pt/s · broadcast every 250 ms.

## Battery Challenge

3 laps par 150 s · 5 laps par 250 s · Hauler 2 laps par 85 s · Endurance · 2 stars ≥ 15% left.

## Economy

Lap 10 · PB 50 · star 100 · Swift/Grip 300 · Hauler 600 · Light 200 · Long 400 · Punch 900 · upgrades 150 / 400.

## Free flight pad swap

Height < 0.15 m · within 1.4 m · speed < 0.5 m/s · hold 2 s · skip above 97%.

## Training

Takeoff 3 m · hover ≥ 1.5 m, < 3 m/s, 5 s · land < 0.2 m, within 1.6 m, < 0.5 m/s · far 40 m · course 4 gates.
