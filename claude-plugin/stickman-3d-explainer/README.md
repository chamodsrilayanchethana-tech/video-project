# `stickman-3d-explainer` — Claude Code Plugin

Trained directly from **all 10 unique reference videos** (`V01`–`V10`, ~10 min total, `720×1280` 30 fps) in Google Drive folder `1FUbezTUDDymlEDkLisAu0g2hlX5cpiGQ`.

Once installed/loaded in Claude Code with this Remotion repository (`my-video/`), you only need to supply:
- **Script text**
- **Narration MP3**

You do **not** need to re-upload the 10 reference videos during production.

## Plugin Contents

- `.claude-plugin/plugin.json` — Claude Code plugin manifest
- `MASTER_PROMPT.md` — Copy-pasteable master prompt (ready to use immediately)
- `commands/generate-stickman-3d-video.md` — Slash command workflow
- `references/reference-dna.md` — Full 10-video quantitative metadata, scene/shot maps, palettes, visual DNA, typography specs, audio specs, and pre-render checklist
- `skills/` (6 modular skill docs):
  1. `reference-dna-world/SKILL.md` — High-detail 3D world textures (buildings, vehicles, roads, trees, ground, water, props), ink cel outlines, lighting shifts & measured palettes
  2. `stickman-character-anatomy/SKILL.md` — 2D stickman-bean proportions, head shape, `#171313` outlines, noodle arms/hands, stick legs, body shapes, clothes, headgear, height/width archetypes & shadow grounding
  3. `stickman-face-reactions/SKILL.md` — 1-frame pop-swap face animation, 14-emotion matrix, purple-anger color gag, sweat drops, steam puffs, impact lines, shockwave rings, anthropomorphic props & X-ray cutaways
  4. `stickman-movement-animation/SKILL.md` — Deterministic frame-based idle, acting poses, walk/run/climb/drive cycles, 2–4 frame curved white motion smear arcs, hit-stop/overshoot & crowd choreography
  5. `storytelling-camera-sync/SKILL.md` — Story-to-character engagement, continuous 3D camera moves, transitions, word-locked `70.3%` Y typography, diegetic HUD/signage & `-16.8 dB` zero-dead-air audio/SFX grammar
  6. `remotion-hybrid-pipeline/SKILL.md` — Remotion + `@remotion/three` implementation blueprint, `SHOT_PLAN.json` pipeline, QA gates & GitHub Actions render workflow

## Install / Load in Claude Code

From the repository root:

```bash
claude --plugin-dir ./claude-plugin/stickman-3d-explainer
```

Or paste `MASTER_PROMPT.md` directly into your Claude Code session along with your script and MP3 path.

## Existing Repo Safety

This plugin lives cleanly under `claude-plugin/stickman-3d-explainer/` so it does **not** interfere with `tools/sync-skills.mjs` (which manages the upstream `skills/` directory) or existing `production/analysis/reference-dna.md`.
