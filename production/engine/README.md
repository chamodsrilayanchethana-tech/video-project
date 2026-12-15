# Make Explain production engine

This is the deterministic front-end of the script-adaptive workflow. It converts a complete script into a structured brief. Claude's cartoon-3d-short skill must then design the world, characters, assets, shots and Remotion scene modules.

## Phone-first workflow

1. Put the complete approved narration in production/input/script.md.
2. In Claude Code / Claude's connected GitHub workspace, invoke the cartoon-3d-short skill and ask it to produce the full video package from that script and the supplied visual reference.
3. Run:
   node production/engine/script-to-blueprint.mjs production/input/script.md
   node production/engine/validate-blueprint.mjs production/output/video-blueprint.json
4. Claude must replace every TODO with concrete narration-specific scene decisions and create world bible, character bible, asset manifest, scene modules and audio plan.
5. Validate again. Do not render while any required asset is missing or TODO remains.
6. Render with GitHub Actions and inspect the MP4 before publishing.

## Non-negotiable rules

- Reference controls visual grammar and quality, not the story setting.
- Each script gets its own era, location, palette, props, characters and camera plan.
- Fully 3D characters and environments; no flat SVG or 2D-only substitutes.
- No watermark, platform logo, creator mark, fake studio mark or unrequested title cards.
- No missing assets silently skipped. Procedural replacements must be explicit and documented.
- Preserve approved narration and align actions, captions (if requested), and SFX to it.
- Record origin/license for every non-original asset.
- Deliver MP4 and QA report, not just source code.

## Limitation

The theme guess is only a starting hint. Production-ready output requires Claude to interpret the full script and author/verify actual 3D assets. Passing the validator alone does not certify visual quality.


## Reference-video forensic intake

Before designing or rendering a remake, place the supplied reference video in the workspace
(or upload it as a temporary workflow asset) and run:

```bash
bash production/engine/analyze-reference-video.sh /path/to/reference.mp4 production/analysis/reference-video
```

The tool records ffprobe metadata, extracts one frame per second, extracts high-change
frames, and creates contact sheets. It also writes an analysis checklist. It does **not**
automatically infer art direction or certify a match: watch the entire reference with audio,
inspect the extracted frames, and write the timestamped shot list and style bible from
observed evidence. Keep the original reference out of public repository history unless
the user explicitly wants it stored there and has the rights to share it.

Do not use the old bridge prototype as a stand-in for reference analysis. A successful
Remotion render only proves that the composition rendered; it does not prove reference
fidelity or production quality.
