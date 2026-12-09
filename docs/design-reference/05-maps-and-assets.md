# 05. Maps and World Assets

Everything is procedural: primitives, merged meshes and instancing, painted canvas textures. No model or image files. Coordinates: metres, +X east, +Z south, Y up.

## Maps

| Map | Family | Atmosphere | Play area | Ceiling | Lap | Gates |
|---|---|---|---|---|---|---|
| Valley Sprint | valley | Day (golden hour) | ±900 m | 300 m | ~1.1 km | 12 |
| Downtown Dash | city | Day | ±320 m | 170 m | ~1.4 km | 12 |
| Downtown Dash: Night | city | Night | ±320 m | 170 m | ~1.4 km | 12 |
| Harbor Run | harbor | Dusk | ±360 m | 130 m | ~1.07 km | 12 |
| Glacier Pass | glacier | Alpine | ±500 m | 400 m | ~1.53 km | 12 |

Bot lap times scale per map: Harbor ≈ Valley, City ≈ +27%, Glacier ≈ +41%.

### Valley Sprint

A 2.6 × 2.6 km valley. Gentle floor within 150 m of centre, mountain ring from 460 m (scenery). Zones: pit area and start straight, the old factory ("bando") at (112, 100), the lake at (−40, 74) radius 44 m (surface 2.2 m below shore, touching it is a crash), forest hills, a hamlet of 8 houses near (40, −30) as size references.

Route: start straight → wide right sweep → through the factory → over the lake low → forest hills → back.

### Downtown Dash (day and night)

A 4 × 4 grid of blocks. Avenues 28 m wide every 120 m. Blocks 92 m with four lots each.

- Lot heights: towers 60 to 110 m (25%), mid-rise 25 to 55 m (45%), low 10 to 20 m (rest).
- Plaza block (start), park block with pond, trees and bandstand.
- **Skybridge** between two 78 m towers at z = 38, bottom 22 m, 6 m deep and high.
- **Window portals:** 6 buildings (55 m tall) with a flyable tunnel 8 m wide, 5 m high, floor at 3 m.
- Route: north up the main avenue and under the skybridge, east, through two tower portals, a high arch over the avenue, down the east avenue, west through the park over the pond, back south.

### Harbor Run

Container port at golden hour. Water at 0, quay at 1 m.

- Land: the yard north of z = −120, an east pier, a west pier, a small jetty.
- Container yard: blocks 24 × 15.6 m, 2 to 5 levels of 2.6 m, aisles at x = −20 and x = 110 and along z = −262.
- Cargo ship: hull 140 × 24 m, 9 m high, cargo stack to 24 m with an 8 m wide tunnel (11 to 19 m high), bridge tower to 34 m.
- Two gantry cranes: legs 26 m apart, boom at 37 m, trolley carrying a 12 m container (bottom 5 m) sliding ±22.5 m on a 14 s cycle; blocks the line under 30% of the time.
- Warehouse on the west pier: 30 × 60 m, 14 m high, tunnel 9 × 8 m.
- Lighthouse at the harbor mouth (r 5 m, 48 m tall), breakwaters with a gap.
- Water splash and skim spray particles.

### Glacier Pass

Mountains everywhere, a race route carved through them by one height function.

- Route widths: valley 30 m, ridge 50 m, canyon 9 m with walls to 60+ m, lake basin 90 m.
- Snow line 48 m, rock on slopes over 0.55, ice on the frozen lake (solid, not water).
- Rock arch: pillars at ±7.5 m, opening up to 16 m, lintel 16 to 22 m.
- Ski lodge 26 × 14 m, walls 7 m, roof 4 m.
- 650 snow-capped pines.
- **Wind:** 5 zones (strength 1.2 to 3.4 m/s², gust periods 5 to 11 s, gusts 65 to 100%), air speed = strength × 2.2 m/s, capped at 4 m/s². Blowing-snow streaks mark each zone, HUD wind gauge shows direction relative to the nose.

## Atmospheres

| Setting | Day | Night | Dusk | Alpine |
|---|---|---|---|---|
| Exposure | 0.68 | 1.0 | 0.85 | 0.5 |
| Sun/moon intensity | 1.7 | 1.1 | 2.0 | 2.3 |
| Light colour | #FFDCB4 | #8AA6FF | #FFA860 | #FFF6E6 |
| Sun elevation / azimuth | 15° / 205° | −4° (moon 38° / 120°) | 5° / 250° | 38° / 140° |
| Hemisphere sky / ground | #BCD2FF / #5A4A35 | #34508F / #14161C | #FFD2A0 / #3A2E28 | #CFE3FF / #DFE8F2 |
| Fog colour / density | #C8B8A4 / 0.0011 | #101A38 / 0.0017 | #E0A574 / 0.0014 | #BCD0E6 / 0.0006 |
| Sky turbidity / rayleigh | 3.5 / 1.4 | 2 / 1.1 | 6 / 2.2 | 2 / 2.4 |
| Stars | No | 1,500 + moon | No | No |

Night sky: a gradient dome #04081A top to #23356B horizon, a moon disc #DFE8FF. Clouds are skipped at night (they would glow).

## Asset catalogue

### Race gate

| Part | Spec |
|---|---|
| Opening | 4.2 m wide × 3.0 m high |
| Frame | 0.3 m thick padded bars, orange #FF6A10, emissive #FF5A00 at 0.55 |
| LED strip | 0.05 m inset strip, #FFD0A0 emissive #FFA040 at 3.2 |
| Legs | Cylinders r 0.07 m to the ground (+0.4 m buried), steel #8B9096; none if under 0.2 m |
| Start banner | Checkered banner 0.75 m above the start gate, 1.6 m wider |

### Pine tree (valley)

Three stacked 8-sided cones: r 2.7 h 4.6 at y 4.4; r 2.0 h 3.9 at y 6.8; r 1.25 h 3.3 at y 9.0. Trunk cylinder r 0.16 to 0.28, h 3.2, #4A3626. Palette #2C4A25, #33552A, #253F22, #3B5A2C with small hue/lightness jitter. Scale 0.8 to 1.7, height stretch 0.9 to 1.2, tilt ±0.05 rad, sunk 0.3 m. Count 3,400. Collider: trunk cylinder + three cylinders at 75% of each tier radius.

### Broadleaf tree (valley)

Icosahedron crown r 2.6 (detail 1), vertices pushed by noise ±22% and squashed to 85% height, centred at 4.8 m, flat shaded. Same trunk. Palette #557A2E, #6B8A34, #4A6E2A, #8A8A3A. Scale 0.7 to 1.3. Count 900 (within 420 m of centre). Collider: trunk + wide band + taller core.

### Rock

Dodecahedron r 1, random rotation, non-uniform scale (0.5 to 2.4, 0.4 to 1.4, 0.5 to 2.2), #7A756D flat shaded. Count 500.

### Grass

Single 0.09 m wide plane blades, double sided, wind sway in the vertex shader. Palette #5D7A2C, #6F8634, #4F6C26, #84893E. Up to 70,000 within 34 m of the track and pits. Off on Low quality.

### Placement rules

Seeded scatter, rejected when: too close to the track (trees 13 m, broadleaf 12 m, rocks 6 m, houses 22 m), slope over 0.9 (grass 0.6), in the lake, factory (44 m) or pad area (22 m), or too high. Scenery is chunked into 200 m tiles for culling.

### House (valley hamlet)

| Part | Spec |
|---|---|
| Walls | Box, 6 to 9 m wide, 5 to 7.5 m deep, 3.1 m tall, painted plaster texture with windows |
| Wall tints | #F2E6D0, #E8C9A0, #D9D4C8, #CFA88A, #E6DFC9 |
| Roof | Triangular prism (3-sided cylinder), 0.9 m overhang, pitch 0.45 × depth, flat shaded |
| Roof tints | #8A3A2A, #6B4A3A, #4D5A64, #7A5A3A |
| Rotation | 15° steps |
| Colliders | Wall box + two 0.5 m roof slabs |

8 houses, at least 15 m apart. Two instanced meshes for the whole hamlet.

### Old factory ("bando")

Aligned to the track. 8 concrete pillars 0.8 × 9.2 m (x ±7.5, z −13, −4.3, 4.3, 13), roof slab 17.5 × 0.55 × 29, rusty steel beams #5B3F30 (metalness 0.6), broken side walls with window gaps, 9 debris blocks, 5 shipping containers around it. Concrete uses a painted stained-concrete texture.

### Shipping container

Box 2.44 × 2.6 × 6 m (harbor yard uses longer stacks), ribbed-steel canvas texture, roughness 0.7, metalness 0.3. Colours #8A3A2A rust, #2F5D7A blue, #3C6A3C green, #A7752E amber, #6B6B6B grey, plus harbor extras #B3B3A8, #7A2F4A.

### Pit area

Landing pad cylinder r 1.4 to 1.5, 0.12 m, dark #2B2E33 with a painted H/target texture; pop-up tent with an orange #FF7A1A 4-sided cone roof (r 2.6, h 1) on four steel legs 2.5 m; folding table 1.8 × 0.8; two containers.

### City buildings

Each building is 1 to 3 boxes (setbacks), merged into one mesh. Facade UVs tile one window bay per 6 m and one floor per 4 m over a painted glass-and-concrete texture, tinted per building: #D8C9B0, #B9C2C9, #9FB7C8, #E6E2DA, #C7B8A8, #8FA4B5. Roughness 0.5, metalness 0.15. At night a shader lights about 40% of windows warm #FFC27A by hashing each window cell.

### Roads and ground

Asphalt #35383D with painted texture, sidewalks #8A8A85 (curbs), plaza paving #A49D8E, park grass #4B7A2E, lane dashes 0.22 × 3.2 m #F2F2EA, zebra crossings 1 × 3 m stripes, pond cylinder #3F86A8 (glossy, 85% opacity).

### Vehicles (city traffic)

| Type | L × W × H | Share |
|---|---|---|
| Car | 4.4 × 1.9 × 1.45 | 60% |
| Van | 5.4 × 2.1 × 2.2 | 25% |
| Bus | 11 × 2.6 × 3.1 | 15% |

Body box + dark glass cabin #1B2630. Colours: #D23A2F, #2F6FD2, #E8E8E8, #1F1F22, #F0C230, #3AA870, #B0B4B8, #E07A2A, #7A3FB0. At night headlights #FFF0C8 and tail lights #FF2A22. Lanes 7 m off centre, 1 to 2 vehicles per block lane, stop-and-go traffic lights on a 40 s cycle (18 s green per axis), one block per green. Solid: hitting one is a crash with a horn.

### City life (scenery, never solid)

| Thing | Recipe | Count |
|---|---|---|
| Pedestrians | Capsule r 0.22, 1.1 m, random colours, walk 1.3 m/s, 6 m inside the block edge | 160 |
| Birds | Dark body + two white 0.55 m flapping wing boxes; flock over the park and drifting between towers | 26 park + 16 tower |
| Delivery drones | Dark 0.9 × 0.22 × 0.9 body, 4 translucent rotors, a hanging 0.6 m package; 14 to 22 m/s at 16 to 28 m altitude | 6 |
| Park trees | Trunk r 0.3 to 0.42, h 3.4; dodecahedron crown r 2.7 #4F8A35 | 46 |

### Street furniture

- Street lamps: 9 m poles #3A3D42, 0.5 × 0.18 × 1.1 head; at night the head glows #FFE2A8 and a soft 7 m light pool decal sits on the road (no real lights, so it is cheap).
- Neon signs: 34 glowing boxes on tall buildings, colours #FF2D95, #2DD4FF, #FFB02D, #7DFF5A, #B07CFF.

### Harbor assets

| Asset | Recipe |
|---|---|
| Quay and piers | Concrete slabs #8D8B84 |
| Water | Large plane #3A8CA6 with drifting ripple normal map, glitter at dusk |
| Ship hull | #2B3A4A box; cargo spans rust, blue, green, amber; bridge #D9D9D2 |
| Gantry crane | Steel #3A3D42 legs 1.6 m, boom, trolley 4 × 5 m, thin cable, hanging red container #C4382C 12 × 2.6 × 2.6 |
| Warehouse | Box #B9B2A4 with tunnel, orange trims #D9892B |
| Lighthouse | Tapering stacked bands alternating white #E9E4DA and red #C4382C, dark gallery, glowing lamp #FFF1B8 |
| Breakwater | Stone boxes #77736B |

### Glacier assets

| Asset | Recipe |
|---|---|
| Terrain colours | Snow #DDE5EC, rock #77757A, ice #C6E4F2, valley floor #6F8160, scree #9A948A (vertex colours, 300 × 300 cells) |
| Snow pine | Trunk r 0.35 to 0.5, h 2.6 #4D3B2C; cone crown r 2.4 h 8.5 #2F5238; snow cap cone r 1.5 h 3.2 #F4F7FA |
| Rock arch | Two 3 m pillars and a lintel, solid |
| Ski lodge | Box walls 7 m + gable roof |
| Wind streaks | Instanced white streaks flowing with the zone direction |

### Sky and weather

- Clouds: 12 soft billboard sprites (painted cloud texture, #FFF1E4 tint).
- World edge: faint cyan grid #A8E6FF (25 m cells, 30% max opacity) fading in within 140 m of the wall.

### Procedural textures (seeded canvas)

Terrain detail, stained concrete, container ribs, house wall with windows, checkered banner, landing pad, cloud puff, city facade, asphalt, water ripples. Same pixels for every player.
