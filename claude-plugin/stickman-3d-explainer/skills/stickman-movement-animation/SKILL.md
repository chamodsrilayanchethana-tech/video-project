---
name: stickman-movement-animation
description: Deterministic frame-based stickman character movement, noodle-arm acting poses, walk/run cycles, anticipation-overshoot-settle easing, motion smear arcs, prop gripping, and crowd choreography verified from frame-by-frame inspection of the 10 reference videos.
---

# Stickman Movement & Character Animation

Apply this skill whenever animating 2D stickman-bean characters inside Remotion (`useCurrentFrame()` deterministic math ONLY — never `useFrame()`, `Math.random()`, or wall-clock time).

---

## 1. Core Motion Feel (Snappy Limited-Animation + Smooth Camera)

The signature viral polish comes from **contrasting two animation tempos**:
1. **World / Camera:** Silky smooth **30 fps continuous interpolation** (cubic/quintic ease-in-out).
2. **Stickman Acting:** Crisp **snappy key poses** with **quick transitions (`3–6 frames`), subtle overshoot (`1.04–1.08`), and expressive holds** so silhouettes read instantaneously like hand-animated webtoons!

---

## 2. Idle & Living-Hold Motion (Never Freeze a Character!)

Even when standing quietly listening or staring:
- **Breathing Bob:** Head + upper torso gently oscillate `±1.5–2.5%` vertically (`Math.sin(frame * 0.08 + phase)`).
- **Subtle Weight Shift:** Torso tilts `±1.5°–2.5°` slowly (`Math.sin(frame * 0.045 + phase)`).
- **Head-Only Micro-Turn / Glance:** Shift eyes/pupils `±0.06 HW` and head tilt `±3°` on narration emphasis words.
- **Hair/Tie/Hat Secondary Follow-Through:** Small spring-like lag (`frame - 3`) on scarf ends, chef hat tilt, bandana tails, or tassels.
- **Stagger Phase:** Every character in a group receives a unique deterministic `phase` offset so crowds breathe organically instead of moving in sync.

---

## 3. Signature Acting Pose Library (Bezier Noodle Arms + Stick Legs)

- **Hand-on-Hip Authority Pose (Verified `V09_purple_steam`):** One elbow bent sharp outward (`~100°`) touching lower bean flank; opposite arm holding prop (cane, sword, ticket, coffee cup).
- **Pointing / Accusing Pose:** One arm snapped straight outward (`2–4 frames`) toward target prop/character; torso leans `8–12°` forward.
- **Raised Fist / Shouting Pose (Verified `V05` interview):** Arm arcs high above head, slight body bounce, leaning forward aggressively, angry V-brows + jagged mouth.
- **Two-Handed Carry / Pouring Pose (Verified `V03`, `V08`):** Both curved arms wrap forward holding kettle, oil pot, lantern, bomb, or binoculars directly anchored to the 3D prop's local origin!
- **Wide-Arm Panic Flail:** Both arms raised high wavy sinusoidal shake (`Math.sin(frame * 0.9) * 14°`) + rapid leg shuffle + `> <` eyes + sweat drops.
- **Stomp / Lean-Forward Reaction (Verified `V09_purple_steam` Frame 1→2):** Quick `4-frame` forward pitch (`+16°`) with knees bent + `> <` squint, snapping sharply upright (`0°`) with furious glare + cane plant!
- **Sleepy Head-Droop (Verified `V10`):** Slow `1.2 s` downward nod (`-12°`), eyes closed `⌣ ⌣`, hands loosening slightly before props drop.
- **Holding Prop Close-Up / Peek (Verified `V02 01:00`, `V06`):** Hands grip binoculars, coffee mug, soda can, or magnifying glass neatly in front of chest/eye.

---

## 4. Walk, Run, Climb & Vehicle-Drive Cycles

- **Walk Cycle (`~16–20 frames` per full stride at `30 fps`):**
  - Stick legs scissor smoothly via sinusoidal swing (`hipAngle = sin(t) * 28°`); knees bend slightly on passing frame.
  - Torso bounces **twice per stride** (`abs(sin(t)) * 0.05 HW`), leaning slightly forward (`4–6°`).
  - Opposite arm swings counter to leg; feet visually contact ground plane (NO ice-skating drift — sync horizontal travel speed strictly to stride length!).
- **Run / Panic Sprint (`~10–12 frames` per full stride):**
  - Forward torso lean `16–22°`, wider leg scissor (`±42°`), arms bent sharply upward (`>90°`), slight dust puff sprites kicking off heels + **translucent white speed lines** trailing back!
- **Ladder Climbing (Verified `V01 13.1s`):** Alternating left-arm/right-leg upward reach locked tightly to exact rung spacing.
- **Seated Driving / Riding (Verified `V04`, `V05`, `V06`, `V10`):**
  - Legs folded/bent subtly under dashboard or seated smoothly on 3D chair (`hipAngle = -85°`, `kneeAngle = +85°`).
  - Hands locked cleanly onto steering-wheel rim (`steeringWheelRotation` rotates hands together!) or resting on armrests.
  - Subtle vertical engine/road micro-vibration (`±0.4%` at `~12 Hz`).

---

## 5. Action Juice: Smear Arcs, Anticipation & Overshoot

1. **Anticipation (`2–4 frames`):** Before lifting a dome, throwing, pressing a button, or swinging a fist, pull arm/torso slightly *back* (`10–15%`) and tighten face (e.g., clenched teeth).
2. **Smear Frame (`2–4 frames`, verified `V01_swing_smear.jpg`):** Draw a crisp **translucent curved white tapered swoosh polygon** spanning from the arm/prop's start position to its end position (`opacity: 0.45 → 0.85 → 0.0`).
3. **Impact Hold / Hit-Stop (`2–4 frames`):** On hard impacts (button slam `V01`, cannonball splinter `V03`, car rear-end `V04`, ball hitting plate `V10`), freeze main prop/body for `2–3 frames` while firing radial black impact lines / concentric soundwave rings / splinter particles + brief camera micro-shake (`±6 px` decaying over `6 frames`).
4. **Overshoot & Settle (`4–6 frames`):** Land past target slightly (`108%` angle or `1.06` scale) using Remotion `spring({ fps, frame, config: { damping: 14, stiffness: 220, mass: 0.7 } })` and settle crisply onto hold pose.

---

## 6. Crowd Choreography (Verified `V01 49s–56s`, `V05 30s`)

- Generate crowd members **deterministically by seeded index** (varying shirt color, hair/hat, height `0.88–1.12×`, torso width `0.85–1.15×`, and `phase`!).
- Arrange in **layered concentric arcs or staggered rows** facing the focal prop/building (never flat military grid!).
- Give small synchronized wave reactions (e.g., whole crowd turns heads toward button, hops slightly, or flinches together with `1–3 frame` ripple stagger from center outward!).

---

## 7. Movement Checklist

- [ ] 100% deterministic (`useCurrentFrame()` + seeded PRNG only — zero runtime randomness).
- [ ] Every character breathes/shifts slightly during holds — zero frozen cardboard cutouts.
- [ ] Walk/run speed matches stride phase cleanly; feet plant on ground (no sliding).
- [ ] Fast arm swings & prop throws include `2–4 frame` white curved smear arcs.
- [ ] Major impacts use anticipation → hit-stop (`2–3 f`) → radial lines/shockwave + camera micro-shake → spring settle.
- [ ] Props (lantern, cup, cane, mic, ticket, pot) lock seamlessly to hand anchor coordinates.
