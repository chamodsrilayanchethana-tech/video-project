---
name: cartoon-3d-short
description: Produce original 55-70 second vertical Make Explain shorts with flat 2D characters in custom 3D toon environments, using the existing Remotion + Three.js project. Use when the user asks for the cartoon 3D short style or this production pipeline.
---

# Cartoon 3D short — Make Explain adapter

This skill adapts the supplied `claude-animated-shorts` workflow to the existing `my-video/` Remotion project. It is an integration guide, not a claim that the original bridge demo's complete assets are already installed.

## Project rules

- Work inside `my-video/`; do not replace the existing Remotion starter or its skills.
- Keep production notes and source media under `production/`.
- Create each new video in `my-video/src/videos/<video-id>/`, with a dedicated Remotion composition registered in `my-video/src/Root.tsx`.
- Use original scripts, characters, narration, scene layouts, and sound. Reference material is for broad visual analysis only; never copy another creator's script, characters, shots, or video.
- Default output: vertical 1080x1920, 30 fps, approximately 55-70 seconds. Upscale only after a clean 1080x1920 render.
- Default visual direction: flat 2D cartoon characters with clean dark outlines inside colourful, custom 3D toon environments; warm key light, cool blue/purple shadows, selective depth of field, smooth purposeful camera movement.
- No captions, labels, or title cards inside the video unless the user explicitly asks for them.
- Narration should be clear and steady. Keep sound effects and original music below speech; never let them obscure narration.
- Do not invent word timestamps. If only phrase-level timing exists, mark it approximate and do not claim word-level sync.

## Pipeline

1. **Brief and facts**
   - Confirm topic, audience, target duration, language, and visual mode.
   - Research factual claims and keep source URLs in `production/<video-id>/SCRIPT.md`.
   - Prefer a visually explainable cause-and-effect story.

2. **Script**
   - Aim for 55-70 seconds unless the user specifies otherwise.
   - Use a direct hook, concrete setting, escalating visual beats, a clear explanation, and an ending payoff.
   - Keep narration natural; do not describe every visible action redundantly.

3. **Voice and timing**
   - Save the approved narration audio as `production/<video-id>/audio/voice.wav`.
   - Create `words.json` with word-level start/end times when a reliable aligner is available.
   - Hand-check timing around important visual reactions.
   - If alignment is unavailable, use a clearly labelled phrase-level timing map and keep the animation timing honest.

4. **Story plan**
   - Write `production/<video-id>/storyboard/shot-list.md` first.
   - Then implement `story.ts` in the video's source folder. Use frame numbers at 30 fps, explicit shot boundaries, camera keys, lighting changes, and transition points.
   - Every visual reaction should land on or just before the relevant narration word where exact timings exist.

5. **World and characters**
   - Build only the scenery required by the story. Prefer reusable procedural Three.js geometry and lightweight textures.
   - Keep character design, proportions, face library, and palette consistent across shots.
   - Use camera-facing character cards only where they improve readability; ensure scene lighting and ground shadows match the world.
   - Do not assume the bridge demo's Kenney GLB files exist. Check `public/bridge/kenney/` before referencing them. If missing, either create original procedural props or ask the user to provide an asset pack.

6. **Post and sound**
   - Add outlines, depth of field, bloom, and colour grade only where they improve readability.
   - Keep post-processing settings scalable with output resolution.
   - Build an original sound cue list; mix voice first, then music and effects beneath it.
   - Lock picture timing before final sound mix.

7. **Preview and quality checks**
   - Render a few representative stills before the full video.
   - Check character continuity, camera motion, text/caption policy, clipping, black/white/frozen frames, audio sync, and final duration.
   - Fix issues and render again. Do not claim a full watch-through unless one was actually completed.

8. **Final export**
   - Render a 1080x1920, 30 fps H.264 preview first.
   - Use the phone-first GitHub Actions workflow in `.github/workflows/render-remotion.yml` for cloud rendering and download the artifact from the Actions run.
   - Upscale to 1440x2560 only after the 1080x1920 version passes QA.
   - Save final reports under `production/<video-id>/qc/`.

## Existing project compatibility

The current package already includes Remotion 4, Three.js, `@remotion/three`, and `@react-three/fiber`. Reuse those pinned dependencies. Do not run a broad dependency upgrade as part of creating a short.

The uploaded skill's bridge source expects additional `public/bridge/kenney/*.glb` files. Those files are not included in the uploaded ZIP, so the bridge demo is not render-ready merely by copying its TypeScript files. Build or obtain the required assets before using code paths that call `staticFile("bridge/kenney/...")`.

## Phone-only operating rule

The user edits and directs the project from a phone. Avoid requiring a local desktop Chrome install or local GPU. Use Claude to edit source files in the connected GitHub workspace, and use GitHub Actions as the remote render runner. If Actions are unavailable or the run fails, report the exact failure and do not imply that a render completed.
