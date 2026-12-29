---
name: remotion-hybrid-pipeline
description: Concrete implementation playbook for generating stickman-3d-explainer videos inside the GitHub Remotion + Three.js engine (my-video/) from only a supplied script and MP3 voiceover — no reference video re-upload required.
---

# Remotion + Three.js Hybrid Execution Playbook

Use this skill when building, validating, and rendering a new video in `my-video/` using the `stickman-3d-explainer` style DNA.

> **Input Contract:** The user supplies ONLY:
> 1. **Script text** (narration source of truth)
> 2. **MP3 voiceover** (timing & audio master)
> (Optional: custom aspect ratio, target duration, cast names, or SFX/music preference.)
> **Never ask the user to re-upload the 10 training reference videos.** All visual DNA is locked inside this plugin's `references/reference-dna.md` and `skills/*/SKILL.md`.

---

## 1. Repository Pre-Flight (Mandatory)

1. Read `AGENTS.md`, `my-video/AGENTS.md`, `CLAUDE.md`, `my-video/CLAUDE.md`, and `my-video/package.json`.
2. Inspect `my-video/src/Root.tsx` to preserve ALL existing composition IDs.
3. Inspect the supplied MP3 with `ffprobe` (exact duration, sample rate, channels, bitrate) and measure waveform/pauses/volume. Convert/measure exact **frame count**: `durationInFrames = Math.ceil(audioDurationSec * 30)`.
4. Generate word-level or phrase-level timestamp cues (`captions.json`) aligned strictly to the actual MP3 — **never guess duration from text length!**

---

## 2. Architecture Pattern: 2D Stickman Cards Inside High-Detail 3D Ink-Outlined Worlds

Build reusable modular React/Three.js components under `my-video/src/graphics/stickman3d/`:

1. **`OutlineMesh` / Inverted-Hull Edge Wrapper**
   - Renders high-detail 3D mesh with PBR textures (`map`, `normalMap`, `roughnessMap`, `metalnessMap` — procedural Canvas PBR textures or licensed local CC0 maps) PLUS a back-face ink outline mesh (`side: THREE.BackSide`, color `#161316`, subtle thickness scaled by distance).
   - Never use flat untextured primitive cubes/spheres for hero props, vehicles, buildings, roads, or terrain!

2. **`StickmanBillboard` (2D Character Component in 3D Space)**
   - Renders a crisp high-resolution offscreen `<canvas>` (e.g., `512×768` per character pose/frame or deterministic SVG-rasterized `THREE.CanvasTexture`) OR an upright camera-yaw-locked transparent billboard mesh (`alphaTest: 0.4`, `side: THREE.DoubleSide`).
   - **Must cast real ground shadow:** pair with a matching `customDepthMaterial` or soft dark oval grounded contact-shadow decal directly beneath feet on the 3D floor!
   - **Props & Customization:**
     - `archetype` (`"standard" | "stocky" | "tall-slim" | "kid"`)
     - `headTint` (`"#fafbff"` outdoor cool / `"#fff2e2"` indoor warm / dynamic anger shift `"#6a2eb0"`)
     - `hair`, `hat`, `eyewear`, `facialHair`, `outfit` (flat crisp color + thin interior ink linework + subtle vertical torso gloss streak)
     - `expression` (14 instant pop-swap presets from `stickman-face-reactions`)
     - `pose` (idle, walk, run, point, hip, raiseFist, holdProp, drive, panic, droop)
     - `stickers` (`sweatDrop`, `steamPuffs`, `smearArc`, `sparkle`, `xrayMode`)
     - `phase`, `blinkSeed`, `frame` (100% deterministic from `useCurrentFrame()`!)

3. **`WorldCameraRig` (Continuous 3D Camera Choreography)**
   - Driven purely by `useCurrentFrame()` + `interpolate()` / `spring()` keyframes across shot segments:
     - Aerial establishing → medium 2-shot → tight reaction CU → macro prop insert → cutaway metaphor → payoff.
     - Always includes subtle living drift/orbit + impact micro-shake decay on hard hits.
     - Never uses R3F `useFrame()`!

4. **`StickmanSubtitleOverlay` (Remotion 2D HTML/SVG Layer Over `<ThreeCanvas>`)**
   - Placed strictly inside `<AbsoluteFill>` above `<ThreeCanvas>`.
   - Displays **1–3 words** locked to `captions.json` timestamps.
   - Styled identically to reference DNA:
     ```css
     position: absolute;
     left: 50%;
     top: 70.3%;
     transform: translate(-50%, -50%);
     font-family: 'Montserrat', 'Inter', 'Poppins', sans-serif;
     font-weight: 900;
     font-size: 58px; /* at 1080x1920; 39px at 720x1280 */
     color: #FFFFFF;
     -webkit-text-stroke: 9px #000000; /* 6px at 720x1280 */
     paint-order: stroke fill;
     text-shadow: 0 4px 10px rgba(0, 0, 0, 0.72);
     text-align: center;
     white-space: nowrap;
     ```
   - Optional separate `<AbsoluteFill>` overlay for comic **radial impact lines**, **rain streaks**, **dashcam HUD (`● REC`)**, **binoculars circular mask**, or **floating shockwave arcs**.

5. **Audio Layer (`<Audio>` in Remotion)**
   - Main MP3 voiceover pinned locally in `my-video/public/audio/<slug>.mp3`.
   - Subtle ambient/music bed + synced SFX hits positioned via `<Sequence from={cueFrame}><Audio ... /></Sequence>` so there are **zero silence gaps > 0.3s** and mixed loudness targets **`-16.8 dB` mean / `≤ -1.7 dB` peak**.

---

## 3. Strict Shot-Plan & Deliverable Sequence

For every new video:
1. `SCRIPT_BREAKDOWN.md` — exact narration beats, emotions, jokes, visual metaphors, lighting shifts, future-spoiler guards.
2. `SHOT_PLAN.json` — validated with `npm run plan:validate` (shot IDs, MP3 frame ranges, camera path, 3D world elements, cast expressions/poses/stickers, SFX cues, transitions).
3. Build reusable 3D world assets + 2D character rigs under `my-video/src/`.
4. Register composition in `my-video/src/Root.tsx` (`1080×1920` or `720×1280`, `30 fps`, exact MP3 `durationInFrames`).
5. Run `npm run lint` (ESLint + `tsc`) and fix all errors.
6. Render **preview stills** at start, middle, end, every major scene change, and every reaction climax — **visually inspect every single frame** against `references/reference-dna.md` checklist!
7. Fix visual defects (floating feet, missing shadows, weak outlines, untextured surfaces, subtitle collision, wrong expressions, dead camera) and re-verify stills.
8. Render final MP4 (or dispatch `.github/workflows/video-production.yml` on GitHub Actions CPU runner — clearly report CPU software rendering, never falsely claim GPU!).
9. Validate final MP4 with `npm run render:validate -- <file.mp4>` + `ffprobe` + 5+ QA frames + audio sync check (`-16.8 dB` mean, zero clipping, zero dead air).

---

## 4. Non-Negotiable Quality Gates

- [ ] No runtime network calls inside Remotion compositions — all fonts, textures, models, MP3, and SFX are local.
- [ ] Every character is a crisp 2D stickman-bean billboard (NO 3D sphere/capsule humans).
- [ ] Every 3D surface has believable texture detail + subtle `#161316` cel-ink edge outline.
- [ ] Every grounded character casts a visible contact shadow on the 3D floor.
- [ ] Frame-based deterministic animation (`useCurrentFrame()` only) — scrubbing/rendering any single frame produces identical pixels.
- [ ] Subtitles sit at `70.3%` vertical height, 1–3 words, white fill + heavy black stroke, no pill background.
- [ ] No watermarks, no missing assets, no broken GLTF refs, no black/blank frames.
