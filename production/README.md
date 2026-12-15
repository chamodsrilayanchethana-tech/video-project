# Make Explain — Cockroach Fear Video

A first rendered draft and its standalone editable source package were produced from the supplied voice-over, reference video and Inter font files.

## Render specification
- MP4 / H.264 + AAC
- 720 × 1280 (9:16), 30 fps
- 66.76 seconds
- Original mono 24 kHz voice-over retained as the audio master

## Source and status
The standalone Python/Pillow + FFmpeg source project, fonts, WAV, SRT and production reports are delivered as `Make_Explain_Cockroach_Fear_Source.zip` in the ChatGPT conversation. The MP4 is delivered separately there. The project is not yet integrated into the Remotion starter under `my-video/` because the local environment could not clone the repository; this folder records the production notes without replacing the existing starter.

## Important limitations
This is a first draft using procedural 2D vector-style artwork, not a final match for the reference's polished 3D animation. Caption windows are phrase-level approximations from detected silence gaps, not word-level forced alignment. No music or sound effects were supplied or added. See `qc/qc-report.md` in the source package.