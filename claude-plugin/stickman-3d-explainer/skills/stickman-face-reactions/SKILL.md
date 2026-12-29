---
name: stickman-face-reactions
description: Exact 1-frame pop-swap facial animation library, eye/brow/mouth emotion matrix, face-color shift gags, comic stickers (sweat drop, steam puffs, sparkles, radial impact lines, shockwave arcs), anthropomorphic props, and X-ray/cosmic reaction cutaways.
---

# Stickman Face Animation, Reactions & Comic Stickers

Apply this skill for ALL facial acting, emotion swaps, comic overlays, and visual gags in `stickman-3d-explainer` videos.

> **Core Animation Law (Verified in Frame-by-Frame Strip `V01_swing_smear`):** Expressions **SNAP INSTANTLY (1-frame pop-swap)** directly onto narration beats — **NO slow mushy interpolation/morphing** between faces! That crisp snap sells the comedic timing and viral punch.

---

## 1. Facial Landmark Grid (Inside Oval Head `W=1.0, H=0.92`)

- **Eyes Center Line:** `y ≈ +0.02` (slightly above vertical center, or shifted left/right `±0.08` toward whoever/whatever the character is looking at!).
- **Eye Spacing:** `x ≈ ±0.17 – 0.21` (keep slightly close-set for charming cartoon readability).
- **Eyebrows:** `~0.11 – 0.15` above eye center; thick uniform black ink strokes (`0.032–0.045 × HW`), curved or sharply angled.
- **Mouth:** `y ≈ -0.18 – -0.24` (lower third of face), centered or slightly offset asymmetrically for smirks/shouts.
- **NO NOSE** on default characters! (Clean minimal face maximizes comedic readability on mobile screens.)

---

## 2. Complete Emotion & Expression Swap Matrix (14 Verified Presets)

| Emotion | Eyes | Eyebrows | Mouth | Optional Sticker / FX |
|---------|------|----------|-------|----------------------|
| **Neutral / Deadpan** | Flat horizontal half-lids or simple dots | Straight flat level bars | Tiny short flat line or dot | None (peak comedic foil — V08 chef, V04 detective) |
| **Smug / Confident** | Half-lidded ovals (`⌒` bottom flat top), pupils glancing side | One raised arch, one flat/angled | Asymmetric crooked smirk line | Tiny sparkle glint on glasses/hat |
| **Happy / Cheerful** | Closed upturned crescents `⌒ ⌒` or bright dots w/ sparkle | Soft raised arcs | Wide curved U-smile or white-teeth grin | Soft pink cheek blush ovals |
| **Excited / Mischievous** | Wide crisp circles, small centered pupils | High curved arches | Huge toothy grin (solid black mouth + crisp white teeth strip) | Slight bounce/scale pop (`1.0 → 1.07 → 1.0`) |
| **Surprised / Shocked** | Huge round white sclera circles + **tiny pinpoint dot pupils** | Very high curved eyebrows | Small-to-medium open black oval `O` (or vertical capsule) | 1 crisp white teardrop **sweat drop** + tiny pop-back bounce |
| **Anxious / Nervous** | Wide circles + tiny shaky pupils (optional 1-px jitter) | Tilted **up in center** (`/ \`) | Clenched white **teeth-grid rectangle** (`||||`) OR wavy squiggle | 1–2 white/blue **sweat drops** on upper temple |
| **Panicking / Straining** | Crisp angular **`> <` squint eyes** (verified V01, V03, V09!) | Angled tight inward | Open shout oval OR clenched grimace box | Sweating drops + rapid body micro-shake |
| **Angry / Furious** | Tight lowered flat-top ovals OR small piercing pupils | Thick heavy **`\ /` V-brows** plunging between eyes | Wide jagged open shout OR downturned frown bar w/ grit teeth | **Face tint shift** (pink→red→**solid purple `#6a2eb0`**!) + **steam puffs**! |
| **Suspicious / Skeptical** | Narrow horizontal slit ovals (`- -`), pupils locked sideways | Steep asymmetrical furrow | Tiny pursed line / crooked wavy frown | Slight slow lean toward camera/target |
| **Sleepy / Unconscious** | Closed downturned soft curves `⌣ ⌣` | Relaxed soft drooping curves | Tiny loose open dot `o` or slack line | Slow rhythmic head-droop + gentle sway (V10) |
| **Realization / "Aha!"** | Eyes snap wide from half-closed in **1 frame** | Snap up high | Sharp upward smile or open `O` | Bright overhead idea bulb / radial flash / comic ring |
| **Crying / Devastated** | Tight `> <` or giant glossy white circles | Pitched high in middle | Giant trembling open shout U-box | Blue tear arcs / puddles |
| **Creepy / Intense Focus** | Sudden extreme **full-screen anime eye zoom** (V02 `40s`, V10 `27s`) | Sharp angled bold brows | Cropped out or intense thin line | Crisp white **4-point iris star-glint** + glowing concentric iris rings |
| **Pitch-Dark Silhouette** | Solid black body/head card (`#0b152a`) in dark room | Hidden | Optional tiny white dot | **Glowing bright white eyes (`> <` or `o o`)** piercing the darkness (V06 `25s`) |

---

## 3. Face-Changing Animation & Signature Gags

1. **Instant Pop-Swap Chain (Verified `V01_swing_smear.jpg`):**
   - Example beat progression within `0.5s`:
     - `f=0`: Concerned wide eyes + tiny dot mouth + sweat drop
     - `f=3`: Wide anxious grin (`swap` on lift anticipation)
     - `f=5`: Clenched teeth rectangle (`||||`) (effort frame during arm whip)
     - `f=12`: Open `O` gasp (hold during reaction settle)
   - Trigger optional micro **scale punch (`scale: [1.0, 1.06, 1.0]` over 4 frames)** on major emotion snaps so the swap *feels* physical!
2. **Full Face Color-Shift Anger Gag (Verified `V09 16.292s`):**
   - Smoothly or snappily shift head fill: `#fafbff` (white) → `#ff9999` (flushed pink) → **`#6a2eb0` (deep enraged purple!)**
   - Simultaneously emit **twin symmetrical billowing white cartoon steam puffs** shooting horizontally out both ear positions (`±0.52 × HW`) with subtle scale-pop dissipation!
3. **Blink Cadence:**
   - Deterministic, non-periodic blinking every `~2.2–4.0 s` (`65–120 frames`), lasting **`3–4 frames`** (1 frame half-lid -> 2 frames flat black horizontal line -> 1 frame open). Stagger blink phases across multi-character scenes so characters never blink simultaneously like robots.
4. **Lip/Mouth Talk Sync (Narration & Dialogue Quotes):**
   - When a character speaks quoted dialogue (e.g., `"Are you insane?"` in V05), swap between `closed / small oval / wide open oval / teeth bar` every `3–5 frames` synced to audio amplitude syllables!
   - When narrated in third-person, characters keep expressive **reaction mouths** (silent acting) rather than flapping lips awkwardly over the narrator's voice.

---

## 4. Comic Sticker, VFX & Overlay Library

Deploy these crisp 2D flat-vector stickers around characters and hero props to amplify story clarity:
- **Sweat Drop:** Crisp white/pale-cyan teardrop with dark `#171313` outline, perched on upper temple (`+0.36, +0.26`), popping in at `scale 0→1.1→1.0` and drifting slightly down.
- **Steam Puffs (Anger/Heat):** Rounded cloud-puff clusters in pure white with thin dark ink outline shooting left/right from ears or off sizzling props.
- **Radial Impact Lines (Verified `V01 58.95s`):** 12–20 crisp uneven dark-ink tapered spikes radiating outward from hit point (`button press`, `collision`, `slap`, `slam`) lasting `4–8 frames`.
- **Concentric Soundwave / Shock Rings (Verified `V10 15.6s, 33.2s`):** 3–4 curved white/ink double-arc rings expanding outward from clanging plates, alarms, shouting mouths, or booms.
- **Specular Star Glint:** Crisp 4-point pure white diamond star twinkling briefly on sharp spikes (`V05`), gold flakes (`V07`), gleaming teeth, or magnifying glass (`V02`).
- **Curved Motion Smear Arc (Verified `V01 39.3s`):** Translucent curved white tapered swoosh polygon trailing fast arm swings, thrown objects, or doors snapping shut (`2–4 frames`).
- **Anthropomorphic Object Faces (Verified `V03 28.6s`):** When explaining chemistry/physics/props (e.g., `POWDER` sack, heart, coin, battery, brain), slap exact 2D stickman eyes + brows + mouth + sweat drop straight onto the 3D prop surface!
- **Translucent X-Ray Body Cutaway (Verified `V10 11.7–17.6s`):** Swap character shell to glowing translucent cyan (`#4db8ff`, `opacity ~0.55`) with bright outlined internal organs (pink brain, glowing yellow nerve bolt, pulsing heart/icon) when narrating biology/psychology!
- **Diegetic Magnifying / PiP Lens Insert (Verified `V02 01:00`):** Crisp circular ink-rimmed magnifying glass or binoculars circle revealing zoomed-in distant 3D detail right beside the character's eye!

---

## 5. Facial Reaction Checklist

- [ ] Instant 1-frame pop-swaps used (zero sluggish vector morphing).
- [ ] Every reaction matches the exact current narration word / comedic punchline.
- [ ] Multi-character scenes stagger blink phases and contrast emotions (e.g., smug boss vs sweating worker; panicked civilian vs deadpan pro).
- [ ] No nose on standard cast; thick clear eyes/brows readable even on a small phone screen.
- [ ] At least 2 contextual comic stickers/FX (sweat drop, smear arc, radial lines, shock rings, steam puff, star glint, or X-ray) appear at key climax beats.
