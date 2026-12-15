# Make Explain — unified animation production pipeline

This document connects the existing production-notes structure with the Remotion project and the phone-first cartoon short skill.

## Responsibilities

- `production/<video-id>/`: research, script, voice audio, timing maps, shot lists, and QA reports.
- `my-video/src/videos/<video-id>/`: reusable Three.js world, character, camera, and post-processing code for that short.
- `my-video/src/Root.tsx`: Remotion composition registration.
- `my-video/.agents/skills/cartoon-3d-short/`: the production instructions Claude should follow.
- `.github/workflows/render-remotion.yml`: remote rendering from GitHub Actions.

## Cockroach-fear draft status

The existing `production/` notes describe a 66.76-second, 720x1280 first draft. Its voice timing map is phrase-level only; word-level forced alignment was not completed. The QC report also says the draft uses procedural 2D vector-style art, has limited camera/character motion, has no added music or SFX, and did not receive a complete real-time watch-through.

Do not silently treat that draft as a finished 3D short or claim exact word sync. The next production pass should use the existing script/audio package if it is available to Claude, create a new shot plan, and build a fresh Remotion composition without deleting the first draft notes.

## First implementation milestone

1. Confirm GitHub Actions can render the existing `HelloWorld` composition.
2. Add a small vertical test composition using original procedural geometry.
3. Connect the approved voice audio and timing map.
4. Add character and camera animation in separate source modules.
5. Run still-frame and full-video QA before final export.
