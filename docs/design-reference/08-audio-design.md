# 08. Audio Design

Everything is synthesised with Web Audio at runtime: no sound files. Sound starts off until the player enables it (browsers need a click). Buses: Motors, Effects, Ambience → Master → limiter (−10 dB, ratio 12, attack 3 ms, release 200 ms). Defaults: Master 80, others 100. Parameters ramp over 50 ms so nothing clicks.

## Drone motors

- Four voices, one per motor. Each: sawtooth + square at ×1.502 (a slightly harsh fifth) through a low-pass (Q 3).
- Pitch = 120 Hz + 360 Hz × motor load. Cutoff = 700 + 2600 Hz × throttle.
- Detune per motor: −1.2%, +0.9%, +1.5%, −0.7%, so they beat.
- Load shift: nose down loads the rear pair, a bank loads the opposite side, a yaw loads one diagonal (0.35 per rad tilt, 0.12 per rad/s tilt change, 0.05 per rad/s yaw).
- Volume 0.035 + 0.05 × throttle. Motors cut: 0.3 s fade.
- **Prop wash:** band-passed noise at 1.5 kHz, Q 1.2, 24 Hz tremolo; rises with sink rate (2 to 10 m/s) and fast throttle change.
- **Wind:** band-passed noise at 700 + 15 Hz per m/s, volume up to 0.1 at 30 m/s.

## Camera mix

| Camera | Motor | Brightness | Wind |
|---|---|---|---|
| Goggles | 1.0 | 1.0 | 1.0 |
| Seat | 0.8 | 0.85 | 0.8 |
| Chase | 0.55 | 0.7 | 0.6 |
| Broadcast | 0.25 | 0.45 | 0.3 |

## Feedback sounds

| Event | Sound |
|---|---|
| Gate | 660 Hz ping, +1 semitone per gate in a streak (cap 12), 0.25 s decay; crash resets |
| Countdown | 880 Hz tick, 1320 Hz GO |
| Lap | Two notes 784, 1047 Hz |
| Personal best | Three rising notes 784, 988, 1319 Hz |
| Low battery | 2.8 kHz beep, interval 1.2 s down to 0.25 s near empty |

## Crashes (per surface)

Loudness 35% at 3 m/s up to 100% at 25 m/s. Under every crash the motors cut with a falling whine (520 → 60 Hz, 0.45 s; soft surfaces 170 → 40 Hz). Hard crashes over 60% add an ear ringing at 3.3 kHz for 1 s.

| Surface | Thump | Noise | Ringing partials | Extra |
|---|---|---|---|---|
| Ground | 90 Hz | 700 Hz | none | |
| Water | 42 Hz, long | 1 kHz gliding to 160 | none | 3 low bubbles; soft |
| Gate | 140 Hz | 3.5 kHz short | 880, 1320, 2105 | bright metal |
| Factory | 60 Hz | 500 Hz | none | heavy |
| Container | 110 Hz | 1.8 kHz | 340, 560, 870, 1190 | mid metal |
| Building | 55 Hz | 450 Hz | none | heavy |
| Tree | 48 Hz | 800 → 220 Hz | none | leaf rustle taps; soft |
| Vehicle | 100 Hz | 2.2 kHz | 420, 690 | car horn 420/530 Hz |
| Crane | 65 Hz | 1.2 kHz | 150, 237, 410, 655 (1 s) | deep long ring |
| Rock | 80 Hz | 4.2 kHz | none | sharp crack |

## Other pilots (3D)

Each remote drone gets its own voice: two detuned sawtooths (×1.012) + a square fifth, low-pass, then an HRTF panner (reference 4 m, roll-off 1.6). Pitch follows estimated throttle (0.35 + 0.3 × speed ratio + climb term) times Doppler from both velocities (speed of sound 343 m/s, clamped 0.8 to 1.25). Brightness falls with distance (cutoff ÷ (1 + d/60)). Silent beyond 250 m.

## Crown chase

| Cue | Sound |
|---|---|
| Free crown beacon | Two sines 1568 + 1975 Hz with 5 Hz shimmer, louder within 220 m, panned by side relative to heading |
| You claim | Rising chord 523, 659, 784, 1047 Hz |
| You lose it | Falling 392, 330, 262 Hz |
| Someone else claims | 880 Hz ping |
| Crown drops | Swoop 700 → 180 Hz |
| Crown returns | Chime 1319, 1760 Hz |
| Heartbeat (you are king) | 62 Hz lub-dub, 1.0 s interval down to 0.38 s as the hold runs out |
| Proximity pulse | From 25% threat: 0.8 s down to 0.12 s; king hears 940 Hz (danger), chaser 560 Hz (lock-on) |
