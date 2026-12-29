---
name: stickman-character-anatomy
description: Copy the exact 2D stickman-bean character proportions, face shape, ink outline thickness, hand/leg style, body shape, clothing detail, height/width ratios, appearance archetypes, and 3D shadow grounding from the 10 reference videos.
---

# 2D Stickman Character Anatomy, Proportions & Style

Apply this skill whenever designing, drawing, or coding ANY character SVG/Canvas/React component for a `stickman-3d-explainer` video.

> **Golden Rule:** Characters are **flat 2D high-contrast ink-outlined stickman-bean cards** placed inside 3D space. **NEVER** model story characters as 3D sphere/capsule mannequins (the only exception is a literal decoy/dummy prop like V02's painted head on a stick).

---

## 1. Exact Proportions & Dimensions (Pixel-Verified at `720×1280` / Scalable)

| Part | Exact Ratio (relative to Head Width `HW = 1.0`) | Visual Shape & Geometry |
|------|------------------------------------------------|-------------------------|
| **Total Height** (no hat) | `~4.1 – 4.5 × HW` | Compact, readable on phones at wide, medium, and close-up range. |
| **Head Shape** | `W = 1.00 × HW`, `H = 0.90–0.94 × HW` | Slightly horizontally-oval circle (`W:H ≈ 1.08:1`), smooth hand-inked curve (never sharp corners). |
| **Neck** | **`0.0` (none!)** | Torso attaches **flush** directly under the bottom chin edge of the head outline. |
| **Torso (Body Shape)** | `W = 0.68 – 0.84 × HW`, `H = 0.95 – 1.22 × HW` | Vertical rounded **bean / pill / capsule** (slightly wider at belly or tapered lightly at shoulders). Short-round archetypes (captains, bosses) push `W = 0.88–0.96`; tall-slim archetypes (chefs, reporters, techs) push `W = 0.62–0.72, H = 1.25`. |
| **Arms** | Thickness `0.045 – 0.055 × HW` · Length `0.85 – 1.15 × HW` | Pure single-stroke **curved bezier noodle lines** (round caps & joins) emerging from upper shoulders (`~20%` down torso). Smoothly bend at midpoint elbow. |
| **Hands** | Diameter `0.11 – 0.14 × HW` | Solid ink-black circular knob/mitten dots at arm tips (simple & hyper-readable!). Only switch to tiny flat white/skin oval grip with minimal finger arc on extreme close-up prop holds. |
| **Legs** | Thickness `0.045 – 0.058 × HW` · Length `1.25 – 1.55 × HW` | Two straight or very slightly bowed stick lines originating cleanly near bottom torso edge, spaced `~0.28–0.36 × HW` apart in subtle A-stance. Slight inward/outward bow during walk/jump/stamp. |
| **Feet / Shoes** | Default: blunt stick end or tiny `0.14×0.07 HW` dark oval | Default historical/military/street look: clean flat-bottomed stick ends or minimal dark stub feet (`L`-tick pointing slightly forward/outward). Optional simple flat rounded shoes/sandals/boots only if story calls for them (e.g., V01 red-shirt kid). |

---

## 2. Ink Outline & Color Shading Style

- **Primary Ink Color:** Deep charcoal-espresso **`#171313` – `#1c181d`** (NEVER washed-out grey; slightly warmer than pure digital `#000000` so it harmonizes with lit 3D worlds).
- **Outer Outline Thickness (Uniform):**
  - At `720×1280` reference: **`6–8 px`** on medium shots (`~4.5–5.5%` of head width).
  - At `1080×1920` production: **`9–12 px`**.
  - Maintain **proportional screen-space weight** when compositing inside 3D — never let lines vanish to 1px hairlines on wide shots or bloat to messy blobs on close-ups!
- **Interior Clothing Linework:** Thinner crisp dark ink lines (`~40–55%` of outer outline width) for pockets, lapels, zippers, buttons, belts, epaulettes, stripes, stitching, vests, aprons.
- **Head Fill & Subtle 2D Gradient (NOT flat dead white!):**
  - Outdoor cool/neutral scenes (V02, V04, V05, V06, V07, V08, V09): crisp off-white **`#fafbff`** shading softly to a subtle **cool grey-blue lower rim crescent `#cfd4e2`** along the bottom/shadow cheek edge!
  - Warm indoor / kid / parlor scenes (V01, V10): warm ivory-cream **`#fff5e8` / `#ffe4cc`** shading subtly to warm peach-taupe **`#e0c2a8`**.
  - Optional tiny bright white rim-highlight edge facing a strong backlight/sun/lamp (V04 car interior, V09 canyon sun).
- **Torso Glossy Highlight Streak (Signature Touch):**
  - On dark/saturated uniforms & jackets (like V08 navy captain tunic, V04 hoodies, V05 vests), add ONE subtle translucent white **soft vertical curved highlight pill** (`opacity 0.14–0.22`) along the light-facing flank of the bean torso! It instantly pops the 2D character into the 3D lighting!

---

## 3. Character Archetypes, Height/Width Variety & Appearance Identity

Every recurring character MUST be instantly distinguishable by **silhouette alone (fill black test)**:

1. **Height / Width Contrast:** Pair characters with contrasting builds (e.g., V08 **short wide round captain** beside **tall slim chef**; V05 **stocky angry citizen** beside **smaller lean bob-hair reporter**; V09 **wide bowler-hat boss** beside **slimmer train engineer**).
2. **Signature Hair Styles (Flat Cel-Filled + Thick Ink Outline + 2–3 Subtle Shade Lines):**
   - Messy brown spiky/shaggy mop (`V01` boy, `V06` diver)
   - Neat side-parted brown/black hair (`V04`, `V05`, `V10`)
   - Rounded brown bob / helmet-cut hair (`V05` female reporter)
   - Curly dark cloud crop (`V04` hoodie driver, `V06` bunkmate)
   - Bald shine + bushy mustache / white beard (`V07`, `V08` elders/villains)
3. **Headgear & Accessories (High-Recognition Signifiers — Can Carry 2.5D Rim Shading!):**
   - Military helmets (olive Brodie helmet w/ rivet glint V02, Pickelhaube spiked helmet V02)
   - Caps & hats (police peaked cap w/ badge V01/V05, striped engineer cap V09, black bowler hat V07/V09, tall white top hat V07/V09, pleated tall white chef toque V08, pirate bandana V03, wide-brim detective hat V04, bicycle helmet V01, hard hat w/ comms headset V06)
   - Eyewear (round gold sunglasses perched on forehead V04, thick black rectangular spectacles V01 mom, cracked goggles V02, diver mask V06)
   - Facial hair (bushy walrus mustache V02/V07/V08, goatee, stubble)
4. **Clothes Detail Library (Flat Color Fill + Thin Crisp Ink Detail Inside Bean):**
   - Uniforms: pockets, brass buttons, ammo cartridge belt, shoulder epaulettes, red waist sash, tie/bowtie, pocket watch chain, high-vis neon lime vest with white reflective stripes (`V05`).
   - Casual: solid hoodie w/ drawstring cords, striped pirate/sailor tee, apron over shirt, sweater vest over collared shirt, suspenders, vest + rolled sleeves, rose lapel pin (`V07` villain).
   - **Rule:** Keep recurring character **exact colors, hat, hair, glasses, buttons, and body ratio locked** across every single shot in the video.

---

## 4. Compositing 2D Characters Inside the 3D World

- **Billboard Orientation:** Always face the camera yaw smoothly (`THREE.Billboard` or locked vertical Y-axis rotation toward camera XZ — keep upright vertical `Y=up` so characters never tilt backward weirdly on high crane shots!).
- **Real Ground Cast Shadow:** Enable shadow casting from the character silhouette cutout (alphaTest material or shadow proxy plane) onto the 3D ground, concrete sidewalk, wooden ship deck, or floor beneath them (verified in `V05/kf_04_28.9s.jpg` and `V07/kf_03_19.5s.jpg`!).
- **Subtle Environmental Tint:** Gently multiply character tint slightly toward scene ambient color (cool `#dce6ff` at night/storm/underwater, warm `#ffe9cf` under sunset/lanterns, deep dark silhouette `#102040` with glowing white eyes in pitch-dark gag shots like `V06 25.388s`!).
- **Vehicle Seating Integration:** When driving/riding inside a 3D car/train/ship, clip/position the 2D torso neatly inside the 3D seat behind the steering wheel and dashboard, draw a crisp **diagonal dark seatbelt strap** across the bean torso (`V04`, `V05`), and keep head cleanly visible through the tinted windshield!

---

## 5. Character Anatomy Checklist

- [ ] Head is slightly oval (`W:H ≈ 1.08:1`), zero neck, flush bean torso underneath.
- [ ] Uniform bold `#171313` outline (`6–8 px` @720p / `9–12 px` @1080p) scaled consistently with framing.
- [ ] Soft subtle inner head crescent shading + optional vertical torso gloss streak matching key light side.
- [ ] Thin curved black noodle arms (`round` caps) + solid black knob hands; stick legs (`~1.25–1.55 × HW`) in readable stance.
- [ ] Clothing details drawn crisp inside torso (buttons, pockets, stripes, vest, straps, tie) — zero blurry textures on 2D cards.
- [ ] Distinct silhouette per cast member (height/width ratio + hat/hair + palette).
- [ ] Ground contact/cast shadow lands cleanly on the 3D surface under both feet — zero floating!
