# 04. Drone Design

The drone is a 5-inch-style racing quad built entirely from primitives, drawn at 1.35× real scale so it reads well on screen. One shared set of geometries serves every drone (player, ghosts, bots, remote pilots); only materials differ.

## Body recipe (metres, before the 1.35× scale)

| Part | Shape | Size | Material |
|---|---|---|---|
| Body plate | Box | 0.075 × 0.012 × 0.15 | Carbon |
| Arms (×2, X frame at ±45°) | Box | 0.30 × 0.008 × 0.032 | Carbon |
| Canopy | Box | 0.058 × 0.034 × 0.095 | Accent (pilot colour) |
| Electronics stack | Box | 0.036 × 0.03 × 0.078 | Carbon |
| FPV camera | Box, tilted up 0.4 rad | 0.026 × 0.024 × 0.024 | Carbon |
| Lens | Cylinder | r 0.008, h 0.006 | Metal |
| Underglow LED strip | Box under the body | 0.06 × 0.006 × 0.12 | Emissive pilot colour, intensity 3.5 |
| Antenna | Thin cylinder, angled back | r 0.002, h 0.07 | Carbon |
| Motors (×4) | Cylinder | r 0.014 to 0.015, h 0.022 | Metal |
| Motor positions | ±0.106, ±0.106 | Diagonal X layout | |
| Prop blades | Box from hub outward | 0.062 × 0.002 × 0.016 | Accent |
| Prop blur disc | Circle | r 0.064 | Dark, 16% opacity |

### Materials

| Name | Colour | Roughness | Metalness |
|---|---|---|---|
| Carbon | #1B1E22 | 0.45 | 0.3 |
| Accent | Pilot colour (player orange #FF7A1A) | 0.35 | 0.1 |
| Metal | #A7AFB8 | 0.3 | 0.9 |
| LED | Pilot colour, emissive 3.5 | | |

### Animated details

- Props spin 60 rad/s at idle up to 420 rad/s at full throttle, alternating direction per motor (diagonals match).
- Visual variants update live when parts change: blade count and battery size/label colour.

### Ghost variant

All materials white, 38% opacity, no depth write, pale-blue emissive #BFE6FF at 0.8, no shadows. Instantly readable as "not real".

### Pilot colours (live rooms, by grid slot)

| Slot | Colour |
|---|---|
| 1 | #FF7A1A orange |
| 2 | #2EC4FF cyan |
| 3 | #7DFF5A lime |
| 4 | #FF4FA3 pink |
| 5 | #FFE14A yellow |
| 6 | #B07CFF violet |
| 7 | #4AFFD8 aqua |
| 8 | #FF5A4A red |

### Crown (crown chase)

A gold open band (r 0.052 to 0.046, h 0.026) with small cone spikes around it, gold #FFC83A, emissive #FFA800 at 0.9, roughness 0.25, metalness 0.8. Floats above the king's drone.

## Stats model

Every setup is reduced to one `DroneStats` object read by the flight model and battery. Parts only change these numbers.

| Stat | Effect |
|---|---|
| topSpeedFactor | Drag divided by factor², so top speed scales with it |
| gripFactor | Tilt response, drift assist, keyboard turn rate (0.85 + 0.15 × grip) |
| liftFactor | Climb, descend and horizontal acceleration |
| drainFactor | Battery current multiplier |
| wobble (0 to 1) | Random pitch/roll jitter up to 0.04 rad: the twitchy feel |
| massKg | All-up weight. Thrust scales by stock mass / mass |
| cells, capacityMah | Battery voltage and size |

Stock drone: 457 g dry + 185 g battery = 642 g all-up, 4S 1500 mAh, all factors 1.

## Propellers

More blades = more grip and lift, more drain, lower top speed. Fewer blades = faster and efficient but loose and twitchy. More blades are drawn narrower so the difference reads at a glance.

| Prop | Blades | Top speed | Grip | Lift | Drain | Wobble | Price | Character |
|---|---|---|---|---|---|---|---|---|
| Swift | 2 | ×1.10 | ×0.75 | ×0.90 | ×0.80 | 0.6 | 300 | Fastest and most efficient, loose and twitchy |
| Allround (stock) | 3 | ×1.00 | ×1.00 | ×1.00 | ×1.00 | 0 | Free | Balanced |
| Grip | 4 | ×0.95 | ×1.15 | ×1.10 | ×1.15 | 0 | 300 | Sharper, steadier turns, stronger climbs |
| Hauler | 5 | ×0.88 | ×1.30 | ×1.20 | ×1.30 | 0 | 600 | Smoothest and strongest, thirsty |

## Batteries

Weight is the hidden stat: lighter packs accelerate and climb harder through the mass term.

| Battery | Cells | Capacity | Weight | Top speed | Lift | Drain | Size (w × h × l m) | Label colour | Price | Character |
|---|---|---|---|---|---|---|---|---|---|---|
| Light 1100 | 4S | 1100 mAh | 140 g | ×1 | ×1 | ×1 | 0.030 × 0.020 × 0.066 | #5CC8FF blue | 200 | Lighter, quicker, short flights |
| Standard 1500 (stock) | 4S | 1500 mAh | 185 g | ×1 | ×1 | ×1 | 0.032 × 0.026 × 0.080 | #FFC94A amber | Free | Balanced |
| Long 1800 | 4S | 1800 mAh | 215 g | ×1 | ×1 | ×1 | 0.034 × 0.030 × 0.094 | #5FE08C green | 400 | Heavier, long flights |
| Punch 1300 | 6S | 1300 mAh | 220 g | ×1.12 | ×1.10 | ×1.25 | 0.036 × 0.032 × 0.088 | #FF5A6A red | 900 | More voltage, faster and punchier, hungry |

Battery visual: dark body #15181C, a glowing label band in the pack's colour (half height, 40% length), and two straps in the pilot's accent colour, sitting on top of the stack.

## Upgrades

Each owned part goes from level 1 to 3.

| Part | Level 2 | Level 3 | Price |
|---|---|---|---|
| Propellers | −5% drain, −20% wobble | −10% drain, −40% wobble | 150 then 400 |
| Batteries | +10% capacity, same weight | +20% capacity | 150 then 400 |

## Credits economy

| Earned for | Credits |
|---|---|
| Any completed lap | 10 |
| New personal best | 50 |
| Battery Challenge star (first time each) | 100 |

## Hangar comparison

The Hangar shows stat bars (green better, red worse than current) and an **estimated flight time** at a steady racing effort of 0.6, computed by the same battery formula the game uses, so the estimate is honest.

## Classes

- **Spec:** stock Allround + Standard 1500, level 1. Fair comparison.
- **Open:** any setup; the setup name is shown next to the time, e.g. "Allround 3-blade · Standard 1500".
