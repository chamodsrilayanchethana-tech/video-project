---
name: reference-dna-world
description: Replicate the exact high-detail stylized 3D world look from the 10-video reference corpus: textured buildings, roads, vehicles, trees, ground, water, props, PBR + dark ink cel outlines, dynamic sky/lighting shifts, and color palettes.
---

# 3D High-Detail World & Environment DNA

Apply this skill whenever building ANY background, environment, prop, building, vehicle, road, tree, terrain, water, or interior for a `stickman-3d-explainer` video in Remotion + Three.js (`@remotion/three`).

> **Core Contrast Formula:** Everything in the world EXCEPT human story characters is **rich, volumetric, high-detail 3D geometry** combining **real PBR-style surface textures** (bump/normal/roughness/metallic/specular glints) WITH **crisp subtle dark-ink silhouette/crease outlines** (`#161316`, `1.5–3 px` at `720×1280` / `2–4 px` at `1080×1920`). Never build flat untextured boxes or pure photoreal dull grey worlds.

---

## 1. Surface & Texture Bible (Element-by-Element)

### Buildings & Architecture
- **Brick & Masonry (V05 city, V03 furnace, V09 station):** Running-bond brick texture with subtle mortar relief/bump, matte painted variants (turquoise `#27c4a2`, terracotta salmon `#c66c4c`, warm tan `#bda296`), crisp white window frames/sills, recessed dark-glass windows with subtle sky reflection, flat rooftops populated with AC units/vents/parapets.
- **Suburban Homes & Interiors (V01, V04, V07, V10):** Horizontal vinyl clapboard siding with crisp drop shadow lines, white picket fences, pitched shingled roofs, warm wood-plank interior walls/floors/ceilings (individual board seams + dark caulk lines), corrugated sheet-metal bunker roofs (V02), brass/mahogany office desks with framed wall portraits (V04).
- **Industrial / Sci-Fi / Marine Structures (V06):** Riveted steel pressure vessels, raised bolted flange rings, hex nuts, chrome machined rims next to matte painted yellow/cream steel hulls (`roughness: 0.55–0.75` paint vs `0.15–0.28` bare steel), rubber gaskets, caged floodlights, stencil placards (`OPEN`, `DDC 1`, `UNDER PRESSURE`).
- **Architectural Outlines:** Inverted-hull dark-ink outline (`side: THREE.BackSide`, color `#161316`) scaled conservatively (`0.008–0.025` world units depending on camera distance) or screen-space Sobel edge pass so corners read like an illustrated comic graphic novel rendered in full 3D.

### Vehicles & Transport
- **Modern Cars / SUVs / Taxis (V04, V05):** Beveled sculpted chassis (rounded hoods, fenders, recessed grilles, side mirrors, license plates), transparent tinted glass windshields showing **actual interior seats/dashboard/steering wheel**, bright emissive headlights with soft bloom glow halos, spinning spoked wheels with tire tread & dark rim outlines. Taxis add checker-stripe decals and roof light + vehicle number (`2207`).
- **Vintage Vehicles & Ships (V03, V07, V08, V09):** Brass radiators & round lanterns on early-1900s touring cars (`V07`), whitewall tires with gold spokes. Sailing ships with curved planked hulls, dark caulking lines, billowing fabric canvas sails with warm translucency/backlighting, taut dark rope rigging, brass portholes, spoked ship wheel, iron cannons with wood carriages.
- **Trains & Aircraft (V02, V09):** Riveted iron steam locomotive with billowing cel-shaded smoke plume; golden ribbed blimp/zeppelin suspended over battlefield.
- **Interior Vehicle POVs:** Curved dashboard texture with illuminated analog speed/RPM dials, textured leather steering wheel, rear-view mirror reflecting rear traffic, seat fabric weave, seatbelt strap crossing the 2D character, windshield-mounted dual dashcam prop.

### Roads, Streets & Tracks
- **Highway Asphalt (V04):** Coarse dark-grey mineral aggregate grain + specular micro-sparkle noise (`roughness: 0.68–0.85`), crisp dashed white lane lines, solid shoulder stripe, **raised white reflective cat's-eye road studs**, low steel highway guardrails.
- **Urban Sidewalks & Crosswalks (V05):** Light concrete slabs (`#a99d97`) divided by clean dark expansion joints, curb bevels, white crosswalk zebra stripes, subtle contact shadows & rubber skid marks.
- **Railroad Tracks (V07, V09):** Raised I-profile steel rails (bright metallic specular top edge!), dark timber sleepers/ties bolted with tiny steel plates, bed of **individually layered/bumped rounded gravel ballast stones** in dusty tan/grey/rust tones.
- **Dirt / Mud / Battlefields (V02, V07):** Wet dark-brown churned mud with **mirror-like glossy sky-reflecting puddles** (`roughness: 0.05–0.12` inside puddles vs `0.85–0.95` on dry mud), scattered pebbles, tank/boot ruts, wooden duckboards, barbed-wire coils.

### Trees, Foliage & Grass
- **Lawns & Grass (V01, V04):** Saturated vivid green (`#4a9c31`–`#6ab83c`) with subtle directional wind-sway texture/instanced short grass tufts/blades — never a flat uniform green sheet.
- **Conifer / Pine Trees (V07):** Layered tapered dark-pine foliage tiers with alpha/sculpted edge silhouette, snow/dust/sunlight tipping on upper ridges, atmospheric blue-grey distance fade on mountain slopes.
- **Broadleaf / Street Trees (V04, V05):** Multi-branch gnarled brown trunks supporting **clustered rounded/cel-shaded puffy leaf canopies** (3-tone lit/mid/shadow greens with warm yellow-green rim facing the sun).
- **Hero Stylized Trees (V02):** Heavily grooved bark displacement/bump, splintered hollow crown, internal riveted steel cylinder visible on cutaway.

### Ground, Terrain, Rock & Water
- **Canyon & Mine Rock (V07, V09):** Horizontally stratified sandstone cliffs (`#958065`, `#cf612b`, `#a66d66`, `#7e4b39`) with stepped sculpted rock faces, crisp dark crevice ink lines, scattered foreground scree pebbles & boulders.
- **Wood Decks & Floors (V03, V06, V08, V09):** Warm honey-oak/teak planks (`#b68458`–`#cd874b`), alternating board tones, clear wood-grain streaks, dark inset plank seams, slight satin sheen (`roughness: 0.42–0.58`) catching sky/sun/lantern reflections.
- **Ocean / Sea / Waves (V03, V06, V08):** Multi-stop teal-to-cobalt water (`#0f6a85` -> `#178ca3` -> `#59b3d6` sunny; `#223875` -> `#3c3cc8` stormy), stylized wave crests with crisp white foam ribbons, soft glowing water-surface reflections, subsurface turquoise translucency on towering curled storm waves (`V08`).
- **Sky & Clouds:** Smooth vertical sky gradient + **crisp flat-bottomed puffy cartoon clouds** drifting lazily; switch sky palette dramatically with story beats (bright cyan noon → amber/magenta sunset → deep indigo night with stars/warm window glows → moody slate-blue rainstorm with diagonal falling rain streaks!).

### Props & Diegetic Storytelling Surfaces
- **Signature Hero Props (Macro-Ready):** Give hero props *extra* modeling love because the camera pushes into extreme macro shots (`V01` brass button + rolling odometer + scratch tally marks; `V02` woven burlap sandbags + field lantern + tactical map; `V03` brick furnace + glowing molten grate; `V05` chrome steering-wheel spike + glinting star; `V06` red valve wheel + hex bolts + `Plunk COLA` can; `V07` gold pan with glittering flakes + `TIMBERLINE` dynamite; `V09` caliper measuring rail gap; `V10` corkboard with red yarn + sketched clue cards).
- **Textural Micro-Imperfections:** Add subtle scratches, tally marks, rivets, stitching, woven burlap grain, peeling paint edges, rust streaks, puddle ripples, dust motes, or glowing embers so close-ups feel handcrafted.

---

## 2. Verified Reference Color Palettes

Choose ONE cohesive dominant palette per story world, then shift its lighting temperature across acts:

| World Archetype | Key Measured Hex Values | Mood / Lighting Pairing |
|---|---|---|
| **Town / Suburban Day** (V01, V04) | `#c6bda3` stone · `#4a9c31` grass · `#985352` hero red · `#50576a` slate · `#5e588d` dusk | Bright cyan noon → golden sunset → indigo night w/ `#ffca6b` windows |
| **Urban City Grid** (V05) | `#a99d97` concrete · `#bda296` warm brick · `#27c4a2` teal facade · `#25b660` hi-vis · `#27222d` asphalt | Crisp daylight blue sky + hard cast shadows + warm dusk streetlamps |
| **WWI Muddy Trench** (V02) | `#a1acd1` dawn sky · `#ad9579` burlap · `#966042` mud · `#6d4b3c` dirt · `#211f36` trench shadow | Backlit golden-cream horizon `#fffdfa` reflecting in mirror puddles |
| **Pirate / Maritime Sun** (V03, V08) | `#b68458` oak deck · `#36221f` hull · `#0f6a85`→`#59b3d6` sea · `#ccad88` cliffs · `#fee855` gold/oil | Bright turquoise daylight → blazing fire-lantern dusk → `#3b4dcd` storm |
| **Deep-Sea / Industrial** (V06) | `#0e56c1`→`#60a4e0` ocean · `#cd874b` teak · `#949593` steel · `#e7d8c6` hatch | Cool blue abyss w/ bright diver spotlight cones + warm interior bulbs |
| **Desert Canyon / Mine** (V07, V09) | `#bf9c7a` sandstone · `#cf612b` red rock · `#77563f` timber · `#661223` velvet · `#b5c7ea` sky | Hard warm desert sun + blue chasm shadow + orange lantern interiors |
| **Moody Parlor / Science Lab** (V10) | `#1e1618` dark wall · `#271e19` wood · `#96572d` bulb glow · `#6b574b` rug | Single warm overhead tungsten cone + dramatic indigo sleep-zone shift |

---

## 3. Lighting & Atmosphere Checklist (Per Scene)

- [ ] **Three-Point + Motivated Practical:** Warm directional key light + cool ambient/hemisphere fill + subtle rim separation + glowing practicals (lamps, headlights, windows, lanterns, sparks, dashboard gauges).
- [ ] **Ink Outline Consistency:** Subtle dark outlines (`#161316`) wrap buildings, vehicles, props, terrain edges, and hero assets without crushing surface textures.
- [ ] **Contact Shadows & Reflections:** Grounded contact shadows beneath every vehicle, prop, sandbag, building, and **2D stickman billboard**. Glossy reflections on puddles, water, chrome, glass, and headlights.
- [ ] **3-Layer Depth:** Foreground framing element (railing, sandbag, car hood, cannon, window frame) + crisp midground subject + haze-softened background skyline/mountains/clouds.
- [ ] **Dynamic Mood Arc:** At least one intentional lighting shift (e.g. noon → sunset → night, or calm sun → dark rainstorm, or warm lab → cool indigo cutaway) synchronized to a story turn.
- [ ] **No Naked Primitives:** Zero flat untextured cubes, spheres, or solid-color ground planes anywhere in frame.
