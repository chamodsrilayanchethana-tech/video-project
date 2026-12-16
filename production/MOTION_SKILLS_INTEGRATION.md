# Motion Skills Integration

## Purpose

This project uses Remotion + React Three Fiber + Three.js as its single deterministic video renderer. The upstream `iart-ai/motion-skills` repository is an agent-skill library, not a replacement rendering engine. Its skills guide planning, scene authoring, animation, and verification; Remotion remains responsible for frame evaluation and MP4 rendering.

## Curated skills mirrored into this repository

Every installable skill folder containing `SKILL.md` is mirrored from all 19 configured source pack repositories by `tools/sync-skills.mjs` (the CI minimum is 56 unique skills). The upstream pack repositories remain the source of truth, with narrowly scoped local compatibility overlays only where an upstream skill references a helper that its pack does not ship.

| Skill | Production role |
|---|---|
| `explainer-video` | Script, storyboard, narration-aware explainer production |
| `repo-launch-video` | Evidence-based launch videos from repository content |
| `remotion-video` | React/Remotion composition authoring and rendering |
| `motion-art-direction` | Visual language, pacing, transitions, continuity |
| `animation-principles` | Timing, easing, anticipation, follow-through |
| `chart-animation` | Frame-accurate animated charts |
| `animated-infographic` | Counters, stat cards, infographic sequences |
| `talking-head-b-roll` | Timed supporting visuals over talking-head footage |
| `javascript-animation` | Canvas-based procedural animation |
| `lower-thirds` | Transparent titles and lower-third overlays |

## Full upstream pack catalog

The upstream project currently documents these 19 separately installable packs. Run `bash tools/install-all-motion-packs.sh` from the repository root to install them into the local agent workspace. The installer does not add another video renderer.

- `tiktok-video-skills` — TikTok, Reels and Shorts
- `text-message-video-skills` — text-message story videos
- `youtube-video-skills` — YouTube and podcast videos
- `ecommerce-video-skills` — product and e-commerce videos
- `ad-video-skills` — advertising and brand creative
- `data-animation-skills` — data-driven charts and visualizations
- `explainer-video-skills` — educational explainers and repo launch videos
- `map-animation-skills` — editorial map animation
- `web-animation-skills` — GSAP, SVG, Lottie and web motion
- `motion-design-skills` — motion design and Remotion
- `kinetic-typography-skills` — animated typography
- `freelance-motion-skills` — studio and freelance workflows
- `webgl-animation-skills` — Three.js, WebGL and shader animation
- `manim-skills` — mathematical animation
- `generative-illustration-skills` — generative illustration
- `javascript-animation-skills` — code-drawn canvas films
- `lower-thirds-skills` — transparent titles and overlays
- `b-roll-skills` — supporting b-roll
- `talking-head-skills` — talking-head video workflows

## Renderer integration policy

- Remotion is the only final video renderer. No duplicate render engine is introduced.
- Three.js/WebGL skills author scene content inside Remotion compositions where appropriate.
- Chart, infographic, typography, map, and lower-third skills produce reusable React/Remotion overlays or compositions.
- Manim and standalone web-animation outputs are treated as source assets or references; they are not silently substituted for the final Remotion timeline.
- Existing 3D character, lighting, ACES color management, cinematic finish, and 30-second sample compositions remain intact.
- All generated motion must use deterministic frame-based timing. Avoid wall-clock animation in render code.
- A skill being installed does not itself prove a rendered effect works. The CI workflow checks skill structure, TypeScript, bundling, and actual render outputs separately.

## Validation

The motion-skills workflow:
1. Syncs every discoverable skill from all 19 upstream pack repositories.
2. Applies the local `photo-slideshow` manifest-builder compatibility helper because the upstream skill references `scripts/build-manifest.mjs` but the upstream pack does not include that file.
3. Checks frontmatter names, folder names, duplicate names, and every referenced local script/reference.
4. Smoke-tests the manifest builder against sample PNGs for natural filename ordering and image dimensions.
5. Runs `npm ci`, `npm run lint`, and `npm run build` in `my-video/`.
6. Renders the existing 30-second portrait sample and representative 3D QA views through their dedicated workflows.

The full 19-pack installer is an optional local agent setup step because those packs target different workflows and should not all be forced into every render.
