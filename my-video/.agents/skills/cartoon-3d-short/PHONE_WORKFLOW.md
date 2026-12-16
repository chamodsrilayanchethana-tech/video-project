# Phone-first workflow — Premium 3D

This repository is operated from a phone; rendering runs on GitHub Actions, not on the phone's CPU/GPU.

## Editing
1. Read `my-video/.agents/skills/cartoon-3d-short/SKILL.md` before changing visuals.
2. Default to full 3D models and environments. 2D is permitted only when the creator explicitly requests it.
3. Keep each video in `my-video/src/videos/<video-id>/`; keep production notes in `production/<video-id>/`.
4. Separate model/rig, environment, lighting, camera, animation, FX and typography modules.
5. Inspect all referenced GLB/GLTF, texture, audio and font paths. Do not invent missing assets.
6. Commit small, reviewable changes; preserve the existing starter and skills.

## Quality review before rendering
- Render stills for a wide shot, medium shot, face close-up, dark scene and bright scene.
- Inspect model volume, face detail, material response, contact shadows, key/fill/rim separation, camera framing and phone-size readability.
- Confirm no flat 2D cut-out, children's-book aesthetic, missing texture, shadow acne, floating feet, clipping or watermarks.
- Only then run the full render.

## Cloud rendering
1. Push the selected branch.
2. Open Actions → Render Remotion video.
3. Run the workflow with the exact composition ID registered in `my-video/src/Root.tsx`.
4. Wait for a successful render and uploaded `remotion-video` artifact.
5. Download and inspect the artifact. A successful Action alone is not visual QC.

## Limits
- GitHub Actions must be enabled.
- Missing models, textures, fonts, audio, browser dependencies or TypeScript errors can stop rendering.
- This workflow uses the repository's pinned Remotion/Three.js stack; avoid blind package upgrades.
- Artifact retention and execution limits depend on GitHub account settings.
