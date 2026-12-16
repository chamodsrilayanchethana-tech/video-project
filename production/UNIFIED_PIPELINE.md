# Make Explain — script-adaptive hybrid 3D-world / 2D-character production pipeline

## Goal

Turn each user-approved script into an original vertical cinematic 3D short. The supplied reference video defines a quality target and broad visual grammar; it does **not** lock every video to its Japanese village setting. The script determines the world, era, characters, props, colour palette, atmosphere, camera and sound.

## Repository map

- `production/<video-id>/`: research, approved script, world brief, storyboard, audio, asset manifest and QA.
- `my-video/src/videos/<video-id>/`: Three.js world, 2D character artwork/animation, props, camera, animation and Remotion composition.
- `my-video/src/Root.tsx`: registers each Remotion composition.
- `my-video/.agents/skills/cartoon-3d-short/`: instructions Claude must read before production.
- `.github/workflows/render-remotion.yml`: cloud render and MP4 artifact.

## Production sequence

1. Read the entire script and identify factual beats, period/location, characters, objects, tone and audience.
2. Create `WORLD_BRIEF.md` using `production/VIDEO_BLUEPRINT_TEMPLATE.md`. Do not assume a setting not supported by the script.
3. Research factual details when the script is historical/scientific. Keep sources and separate facts from illustrative metaphors.
4. Create a narration-aligned shot list. Every beat must map to a visual action, reaction, explanation or transition.
5. Create original 2D illustrated characters and original/licensed 3D environments and props. Verify every asset path and license.
6. Implement reusable Three.js modules and a dedicated Remotion composition. Keep continuity across scenes.
7. Add approved voice, honest timing data, original/licensed SFX and music. Never invent word-level timestamps.
8. Run TypeScript and asset checks, render a preview, inspect representative frames and audio, fix issues, then render final.
9. Save the QC report and provide the Actions artifact link only after the artifact exists.

## Visual standard

Use the supplied reference's hybrid grammar: detailed stylized 3D environments, depth layers, flat 2D illustrated characters with smooth acting and expressive poses, grounded shadows, material variation, warm/cool light, close-ups, wide shots and motivated camera motion. All scene choices must adapt to the script. Do not reuse the reference's exact characters, location, shot order or protected assets.

## No-watermark contract

No watermark, channel logo, platform logo, creator mark, fake studio mark, or accidental editor/UI overlay may appear at any point in the video. No opening/end watermark. Captions and title cards are off unless explicitly requested.

## Existing draft status

The older cockroach-fear draft is a 66.76-second 720x1280 procedural 2D draft with approximate phrase timing, no added music/SFX, and no completed full watch-through. It is not a finished 3D production. Preserve it as a historical draft; do not describe it as the target output.

## Render status currently verified

The 3D bridge test composition on branch `feat/make-explain-animation-test` passed GitHub Actions run #7 (TypeScript, Remotion composition discovery, MP4 render, ffprobe verification and artifact upload). This validates the remote rendering path and that sample composition only. It does not prove that a complete script-adaptive production pipeline or all topic-specific worlds are finished.
