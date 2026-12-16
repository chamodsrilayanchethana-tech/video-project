# Make Explain — Script-Adaptive Cinematic 3D Video System

A phone-first Remotion + Three.js production repository for creating original vertical educational videos from an approved narration script.

## Visual target

Use the supplied reference video as a visual-quality guide only: stylized cinematic 3D environments with flat 2D illustrated characters, expressive acting, layered depth, polished materials, motivated camera movement, soft shadows, reflections and carefully staged shots. The script determines the actual world, era, locations, characters, props, palette and atmosphere. Do not reuse the reference's Japanese setting unless the new script calls for it.

**No watermark or unsolicited branding anywhere in the final frames.** Characters must stay flat 2D illustrations animated inside the 3D scene; do not replace them with 3D models or static unanimated images.

## Repository map

- my-video/ — Remotion 4 + Three.js compositions and Claude skills.
- my-video/.agents/skills/cartoon-3d-short/ — full production contract and phone workflow.
- production/engine/ — script-to-blueprint compiler, strict pre-render validator and smoke test.
- production/input/ — place the approved script here.
- production/output/ — generated blueprint and asset manifest.
- .github/workflows/render-remotion.yml — cloud render, TypeScript checks, engine smoke tests, MP4 verification and artifact upload.

## Quick start

From the repository root:

    node production/engine/script-to-blueprint.mjs production/input/script.md
    node production/engine/validate-blueprint.mjs production/output/video-blueprint.json

The first command creates a structured draft. Claude must turn every shot into concrete script-specific 3D scene decisions and create the asset manifest before the strict validator will pass. A theme guess or successful compile is not a finished video.

Then use the cartoon-3d-short skill to build the world, characters, props, shot modules, narration timing and audio mix. Render with GitHub Actions and inspect the MP4.

## Quality gates

Dependency installation, Node syntax/smoke tests, TypeScript, Remotion composition discovery, MP4 rendering, ffprobe metadata checks and artifact upload are automated. Visual review, continuity, factual correctness, watermark inspection and audio synchronization must also be checked for each final video.

See production/engine/README.md and the skill files for the complete workflow.
