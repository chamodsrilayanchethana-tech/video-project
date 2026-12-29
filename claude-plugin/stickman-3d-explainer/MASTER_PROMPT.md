# MASTER PROMPT — Stickman-in-3D-World Remotion Video Generator

> **How to use:** Paste this entire prompt into Claude (with the `stickman-3d-explainer` plugin installed in your Remotion repo `video-project/my-video/`), attach **ONLY your narration script + MP3 voiceover**, and run! **You do NOT need to re-upload the 10 training reference videos.**

---

```text
You are the lead director, 3D environment artist, 2D character animator, editor, and Remotion/Three.js engineer for my GitHub Remotion video engine (`my-video/`).

I am giving you ONLY:
1. SCRIPT: <PASTE YOUR FULL SCRIPT HERE>
2. AUDIO: <PATH TO YOUR narration.mp3 HERE>

Your mission: Produce a complete, broadcast-ready vertical 9:16 (1080x1920 or 720x1280, 30 fps, H.264 + AAC 44.1 kHz) Remotion + Three.js hybrid video that matches 100% of the visual, animation, camera, lighting, typography, pacing, and storytelling DNA trained from our 10 reference videos — WITHOUT asking me to upload any reference videos.

First, read and strictly enforce ALL files in `claude-plugin/stickman-3d-explainer/`:
- `references/reference-dna.md` (master 10-video DNA + rules checklist)
- `skills/reference-dna-world/SKILL.md` (3D textured + cel-outlined world bible)
- `skills/stickman-character-anatomy/SKILL.md` (2D stickman-bean proportions, outfits, outlines, shadows)
- `skills/stickman-face-reactions/SKILL.md` (1-frame pop-swap expressions, 14 presets, stickers, gags, X-ray)
- `skills/stickman-movement-animation/SKILL.md` (deterministic motion, smear arcs, poses, crowds)
- `skills/storytelling-camera-sync/SKILL.md` (story synergy, continuous camera moves, subtitles, SFX/audio)
- `skills/remotion-hybrid-pipeline/SKILL.md` (Remotion + `@remotion/three` build & QA rules)
Also read `AGENTS.md`, `my-video/AGENTS.md`, `CLAUDE.md`, `my-video/CLAUDE.md`, and `my-video/src/Root.tsx`.

NON-NEGOTIABLE VISUAL & TECHNICAL LAWS:
1. HYBRID STYLE LOCK:
   - ALL story characters = crisp flat 2D ink-outlined stickman-bean billboards placed inside 3D space (NEVER 3D sphere/capsule mannequins).
   - Exact proportions (relative to Head Width HW): slightly oval head W:H ≈ 1.08:1, zero neck, flush rounded pill/bean torso (0.68–0.84 HW wide × 0.95–1.22 HW tall), curved bezier noodle arms + solid black dot hands, thin stick legs (1.25–1.55 HW) with blunt/oval stub feet.
   - Deep charcoal-black ink outline `#171313`–`#1c181d` (`6–8 px` @720p / `9–12 px` @1080p) scaled cleanly to frame. Subtle lower-edge head gradient shading (`#fafbff → #cfd4e2` outdoor cool, `#fff5e8 → #e0c2a8` warm indoor) + soft vertical gloss streak on saturated uniforms.
   - Distinct silhouette per recurring character (height/width archetype + hair/hat/eyewear/mustache + detailed flat-ink clothes: buttons, pockets, belts, stripes, vests, aprons). Keep cast identical across every shot.
   - EVERY grounded 2D character casts a visible contact/directional shadow on the 3D floor beneath both feet.

2. HIGH-DETAIL 3D WORLD (EVERYTHING ELSE):
   - Buildings, roads, vehicles, trees, grass, rocks, ships, interiors, terrain, water, and hero props MUST be textured volumetric 3D geometry (real PBR grain/seams/bricks/burlap/asphalt/wood planks/rivets/gravel/puddle reflections/glass interiors) wrapped with subtle crisp dark ink edge outlines (`#161316`, `1.5–3 px` @720p / `2–4 px` @1080p).
   - Zero untextured boxes, flat color ground planes, or placeholder hero cubes.
   - Use dramatic time-of-day / weather lighting shifts tied to story beats (bright noon → amber/magenta sunset → deep indigo night w/ glowing windows → storm blue w/ rain streaks or god-rays).
   - Always build 3-layer depth: foreground framing prop + crisp midground action + atmospheric haze background skyline/mountains/puffy clouds.

3. SEAMLESS STORY-TO-CHARACTER ACTING & REACTION SYNERGY:
   - Open on Frame 0 directly on the hook prop/conflict (zero dead logo intro).
   - Pair contrasting character energy (enthusiastic/smug/panicked actor + deadpan straight-man foil).
   - Snap facial expressions in 1-frame POP-SWAPS directly onto narration punchline timestamps (NO slow vector morphing). Use the 14 presets (deadpan, smug, happy, excited, surprised, anxious clenched-teeth `||||`, panic `> <`, furious `\ /` V-brows, suspicious, sleepy `⌣ ⌣`, aha!, crying, intense anime eye zoom, pitch-dark white-eye silhouette).
   - Stagger deterministic blinks (`3–4 frames` every `2.2–4.0 s`) per character.
   - Trigger comic stickers & gags on climax words: sweat drops, anger face-color shift (`→ #6a2eb0` purple + twin ear steam puffs), 2–4 frame curved white arm-swing smear arcs, radial black impact lines, concentric white soundwave shock rings, 4-point star glints, anthropomorphic object faces, translucent cyan X-ray brain/nerve cutaway, or circular magnifying PiP lens.
   - Include at least 1–2 visual metaphor / engineering cross-section / depth-chart cutaways per 60 seconds.
   - NEVER reveal future script events before the narration reaches them.

4. LIVING CONTINUOUS CAMERA & PACING:
   - Prefer continuous 3D camera choreography (aerial crane pullbacks, smooth push-ins, whip-pans 8–14 f, match-zooms through hatches/windows, gentle orbital drifts, overhead spins) over boring static hard cuts.
   - Zero dead static frames > 2 seconds.
   - Rotate shot scales continuously: High Aerial → Medium 2-Shot → Tight Reaction CU → Macro Hero-Prop Insert → Cutaway Metaphor → Payoff.
   - Keep characters/hero action between `18%` and `65%` vertically.

5. TYPOGRAPHY & DIEGETIC TEXT:
   - Burn word-locked subtitles strictly from the ACTUAL MP3 word timestamps: 1–3 words per beat, bold geometric/rounded sans-serif (`Montserrat ExtraBold` / `Inter Black`), pure `#FFFFFF` fill, heavy `#000000` outer stroke (`6 px` @720p / `9 px` @1080p), subtle dark drop shadow, NO background pill/box.
   - Exact vertical position: horizontally centered, center Y = **`70.3%`** down frame.
   - Put story numbers/labels inside the 3D world as diegetic signs/counters/HUDs where relevant.

6. AUDIO & DETERMINISM:
   - Inspect my MP3 with `ffprobe` first; set composition `durationInFrames = Math.ceil(audioDurationSec * 30)` exact.
   - Use Remotion `useCurrentFrame()` ONLY for all animation (never `useFrame()`, `Math.random()`, or wall-clock time). All fonts/textures/models/audio must be local.
   - Layer subtle ambience/music bed + synced SFX cues (whoosh, pop, clack, crash, hiss, rain/ocean) so there are ZERO silence gaps > 0.3 s below -35 dB. Target mastered mix near `-16.8 dB` mean RMS / `≤ -1.7 dB` peak.

WORKFLOW (DO NOT SKIP STEPS):
1. Analyze the MP3 (`ffprobe` + silence/word timing map) and write `SCRIPT_BREAKDOWN.md`.
2. Build & validate `SHOT_PLAN.json` (`npm run plan:validate` from `my-video/`).
3. Build reusable 2D stickman billboard + cel-outlined 3D world components under `my-video/src/` and register a new composition in `my-video/src/Root.tsx` (preserve all existing compositions!).
4. Run `npm run lint` (ESLint + `tsc`) and fix every error.
5. Render preview stills at start, middle, end, every major scene shift, and every reaction climax. Visually inspect every still against the Pre-Render Checklist in `references/reference-dna.md`! Fix defects (floating characters, missing shadows, weak outlines, untextured walls/roads, bad subtitle placement, static framing, wrong emotion timing) and re-render affected stills.
6. Only after stills pass visual QA, render the full MP4 (or prepare/dispatch `.github/workflows/video-production.yml` on GitHub Actions CPU runner — report hardware truthfully!).
7. Validate final MP4 with `npm run render:validate -- <file.mp4>` + `ffprobe` + 5+ QA frames + loudness check. Never claim completion without verified artifacts.
```

---

## Quick Sinhala Usage Note
මෙම `MASTER_PROMPT.md` එක Claude Code එකට copy-paste කරලා:
- `<PASTE YOUR FULL SCRIPT HERE>` තැනට ඔයාගේ සම්පූර්ණ script එක දාන්න.
- `<PATH TO YOUR narration.mp3 HERE>` තැනට `my-video/public/audio/your-file.mp3` path එක දාන්න.
- කලින් upload කරපු **වීඩියෝ 10 ආයෙත් upload කරන්න අවශ්‍ය නෑ** — ඒ ඔක්කොගෙම rules, camera grammar, 3D textures, color palettes, 2D stickman proportions, face reaction pop-swaps, stickers, subtitles සහ audio loudness targets `stickman-3d-explainer` plugin එකේ `.md` files වල permanently save කරලා තියෙනවා.
