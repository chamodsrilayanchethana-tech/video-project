# Make Explain production engine

This is the deterministic front-end of the script-adaptive workflow. It converts a complete script into a structured brief. Claude's cartoon-3d-short skill must then design the fully 3D world, flat 2D illustrated characters, props, shots and Remotion scene modules.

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
- Fully 3D environments with flat 2D illustrated characters; no static character cut-outs.
- No watermark, platform logo, creator mark, fake studio mark or unrequested title cards.
- No missing assets silently skipped. Procedural replacements must be explicit and documented.
- Preserve approved narration and align actions, captions (if requested), and SFX to it.
- Record origin/license for every non-original asset.
- Deliver MP4 and QA report, not just source code.

## Limitation

The theme guess is only a starting hint. Production-ready output requires Claude to interpret the full script and author/verify actual 3D environment assets and animated 2D character artwork. Passing the validator alone does not certify visual quality.


## Reference fidelity contract

The complete visual scan and reusable rules for the supplied reference live in `production/reference/REFERENCE_ANALYSIS.md` and `production/reference/REFERENCE_DNA.md`. The connected `cartoon-3d-short` skill must read both before scene design. The compiler now emits explicit shot-level TODO fields for emotional performance, 3D depth construction and material detail; the validator blocks rendering until these are concretely authored. A technical render pass does not mean the reference look has passed.
