# Video production inputs

This directory is the repository-owned input area for repeatable video jobs.

## Blender scenes

Place a Blender project at `production/blender/<scene-name>.blend`. The on-demand workflow can render it to MP4 on a standard GitHub-hosted runner. Cycles scenes are explicitly rendered on CPU there; the runner is not a CUDA GPU. Eevee or other render engines must be compatible with the runner's headless graphics environment.

## Voice-over

Place narration audio at `production/audio/<voiceover-file>` using WAV, MP3, M4A, or AAC. The Blender-to-Remotion composite workflow accepts this file as an optional narration track.

## Shot plans

Place a JSON shot plan at `production/plans/<plan-name>.json`. Validate it against `.agents/skills/script-to-cinematic-3d/references/shot-plan.schema.json` and the repository's `scripts/validate-shot-plan.mjs` rules before rendering. Hero assets marked as required or missing must be resolved before production.

## Output

Generated MP4 files, preview frames, render metadata, hardware preflight, and logs are written under `out/production/` and uploaded as a GitHub Actions artifact. Generated media is not committed to Git.

Do not commit API keys, private data, or assets without verifying their license. Poly Haven assets downloaded by the workflow are CC0 and are checked against the repository manifest.
