# QC report — production continuation

## Verified source facts
- Existing project timing record: narration duration 66.76 s, mono PCM, 24 kHz, 16-bit.
- Existing captions file: 11 phrase entries, covering the supplied cockroach-fear narration.
- Existing phrase-level pause map is documented in `audio/voiceover-timing-map.md`.
- Installed project adapter specifies 9:16, 1080×1920, 30 fps; 2D hand-drawn stickman billboard characters in a custom 3D toon world; warm key light, cool blue/purple shadows and purposeful camera motion.

## Reference limitation
The original reference MP4 is not currently attached to this working session. This report retains the earlier written observations in `analysis/reference-dna.md`; it does not claim a fresh full-video review or frame extraction in this continuation.

## Open production blockers
1. The original narration WAV is not present in the current repository tree. Restore it at `my-video/public/cockroach-fear/voice.wav` before creating the final narrated MP4.
2. Existing timing is phrase-level only; word-level forced alignment remains outstanding.
3. The reference MP4 is unavailable for renewed forensic verification.
4. No supplied music or SFX files are confirmed in the current repo. Use original restrained procedural/recorded cues only if licensed and available; do not imply supplied tracks exist.
5. The full 66.76 s composition must be rendered and inspected at 1080×1920/30 fps before any final-master claim.

## Acceptance checklist
- [ ] 1080×1920, 30 fps, H.264 MP4, 66.76 s.
- [ ] Original WAV muxed without time stretch or pitch shift; full audio tail retained.
- [ ] SRT wording preserved; word-level sync verified or explicitly labelled phrase-level.
- [ ] 3D environment depth, lighting, shadows and camera movement present in every scene.
- [ ] Character/roach continuity verified across all shots.
- [ ] No missing assets, black/frozen frames, clipping or broken transitions.
- [ ] No watermark.
- [ ] Full render watched; representative frames and audio inspected.
