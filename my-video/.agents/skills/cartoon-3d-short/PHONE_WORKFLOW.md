# Phone-first workflow

The phone is the control surface. GitHub Actions performs the remote render; do not require a local desktop GPU or local Chrome.

## For each new script

1. Upload/provide the complete approved script and the narration audio if available.
2. Ask Claude to read `my-video/.agents/skills/cartoon-3d-short/SKILL.md` and `REFERENCE_STYLE_ENGINE.md`.
3. Claude must create a script-derived world brief and narration-aligned shot list before coding. The reference video is a visual-quality reference only; never use its Japanese setting unless the script is about that setting.
4. Keep each video's source in `my-video/src/videos/<video-id>/` and notes/assets/audio/QC in `production/<video-id>/`.
5. Verify all models, textures, audio and fonts exist. Missing required assets are blockers until replaced or repaired.
6. Commit changes and allow the GitHub Actions render workflow to run.
7. Open the successful Actions run and download the `remotion-video` artifact.

## Cloud rendering

The workflow runs on GitHub-hosted Ubuntu with Node 22, installs FFmpeg and project dependencies, runs TypeScript validation, lists Remotion compositions, renders the selected composition, verifies the MP4 with ffprobe and uploads the artifact.

## Current validated milestone

The procedural 3D bridge test composition passed run #7 on 2026-12-15. That run confirms the code compiles, Remotion can render the composition, ffprobe accepts the MP4 and the artifact uploaded. It is a test composition, not yet the complete multi-topic production pipeline.

## Important

- Never claim an MP4 was rendered unless the Actions run and artifact are present.
- GitHub artifact retention is limited; download final exports promptly.
- Actions quotas and availability depend on account/repository settings.
- If a render fails, inspect its exact failing step and log before changing code.
