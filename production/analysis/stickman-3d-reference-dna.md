# Reference DNA — 2D Stickman Characters in High-Detail 3D Worlds (10-Video Corpus)

Mirror of `claude-plugin/stickman-3d-explainer/references/reference-dna.md` (kept alongside existing `production/analysis/reference-dna.md` so prior samurai showcase notes remain preserved).

See full master document and modular skills in:
- [reference-dna.md](../../claude-plugin/stickman-3d-explainer/references/reference-dna.md)
- [MASTER_PROMPT.md](../../claude-plugin/stickman-3d-explainer/MASTER_PROMPT.md)
- [reference-dna-world/SKILL.md](../../claude-plugin/stickman-3d-explainer/skills/reference-dna-world/SKILL.md)
- [stickman-character-anatomy/SKILL.md](../../claude-plugin/stickman-3d-explainer/skills/stickman-character-anatomy/SKILL.md)
- [stickman-face-reactions/SKILL.md](../../claude-plugin/stickman-3d-explainer/skills/stickman-face-reactions/SKILL.md)
- [stickman-movement-animation/SKILL.md](../../claude-plugin/stickman-3d-explainer/skills/stickman-movement-animation/SKILL.md)
- [storytelling-camera-sync/SKILL.md](../../claude-plugin/stickman-3d-explainer/skills/storytelling-camera-sync/SKILL.md)
- [remotion-hybrid-pipeline/SKILL.md](../../claude-plugin/stickman-3d-explainer/skills/remotion-hybrid-pipeline/SKILL.md)

## Quick Verified Snapshot
- **10 unique videos analyzed** (`V01`–`V10`), `720×1280` (9:16), `30 fps`, H.264 / AAC 44.1 kHz stereo.
- **Audio:** `-16.6` to `-17.2 dB` mean, `-1.7` to `-3.0 dB` peak, `0` silence gaps > 0.3s across all 10 videos.
- **Visual Style:** Flat 2D crisp ink-outlined stickman-bean characters (`~1.08:1` oval white head, no neck, pill torso with detailed flat linework clothes, noodle arms, stick legs, pop-swap cartoon expressions & stickers, cast shadows) composited inside **high-detail textured 3D cel-outlined worlds** (PBR roughness/metallic/bump + `1.5–3px` dark ink silhouette outlines).
- **Subtitles:** 1–3 words max, bold white sans-serif with heavy black stroke, centered at `~70.3%` vertical frame height (`y=882..926px` at `720×1280`), no background box.
