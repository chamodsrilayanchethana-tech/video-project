# Optional video engines — integration plan

This repository keeps Remotion + Three.js as the deterministic scene renderer. The two external repositories have different responsibilities and are not drop-in replacements for the current renderer.

## 1. Helios — optional generative-video asset provider

Source: https://github.com/PKU-YuanGroup/Helios
License: Apache-2.0 (verify the upstream LICENSE before redistributing any copied files).

What it does:
- 14B autoregressive video generation with text-to-video, image-to-video and video-to-video modes.
- The upstream README reports 19.5 FPS on one H100 GPU. This is a hardware-specific benchmark, not a promise for GitHub-hosted runners, phones or ordinary PCs.
- It has model checkpoints and CUDA/PyTorch installation requirements; inference is a separate GPU service workload.

Integration boundary:
- Do not install Helios into the standard Remotion GitHub Actions job.
- Keep it as an optional remote worker that can return a generated MP4 or image/video asset.
- A future adapter must accept a shot brief plus optional approved reference frame, request a clip from a configured Helios service, validate the returned file with ffprobe, and save it into the asset manifest with provenance.
- Do not claim this adapter is active until a real service URL, authentication method, request/response schema and a successful end-to-end test exist.
- Helios-generated footage is an optional source asset, not a replacement for the hand-authored 3D environment, 2D character rig or final Remotion composition. It cannot guarantee exact character identity, articulated 2D acting, or deterministic shot continuity.

Required future configuration (names only; no credentials committed):
- HELIOS_API_URL
- HELIOS_API_TOKEN (GitHub Actions secret / deployment secret, never in source)

## 2. Short Video Maker — optional narration and caption sidecar

Source: https://github.com/gyoridavid/short-video-maker
Upstream status: archived/read-only as of 2026-12-01.
License: MIT; retain the copyright and license notice if any upstream source is copied.

What it does:
- Kokoro TTS for narration, Whisper.cpp for caption timing, Pexels for stock background clips, and Remotion/FFmpeg for assembling conventional short videos.
- Its documented TTS/caption path is English-only. The project uses Pexels stock footage and explicitly does not generate custom scenes from image prompts.

Integration boundary:
- Do not use its stock-video composition as the main Make Explain visual renderer; it would replace the requested designed 3D world + 2D illustrated characters with stock footage.
- Reuse only the optional narration/caption workflow concepts: narration audio, word/phrase timing, subtitle styling, and audio-track validation.
- Keep the current Remotion composition as the final compositor so captions and narration can be synchronized with authored animation.
- Treat the upstream as archived; pin any reviewed source snapshot and dependencies before reuse. Do not pull an unpinned moving branch into production.
- Do not silently substitute English TTS when a script requires another language. If the voice/caption service is unavailable, fail clearly or let the creator supply approved audio and timed captions.

Required future configuration:
- SHORT_VIDEO_MAKER_URL (only if deployed as a separate service)
- PEXELS_API_KEY (only if stock-footage search is explicitly enabled; disabled by default)

## 3. Target pipeline

1. Approved script -> current script-to-blueprint compiler.
2. Claude production skill -> concrete 3D environment, flat 2D character acting, shot plan and verified asset manifest.
3. Optional Helios worker -> selected generated background/establishing assets only, with provenance and QA.
4. Optional TTS/caption sidecar -> narration audio plus timestamped caption file.
5. Remotion + Three.js -> deterministic final composition with the authored 3D world and 2D characters.
6. FFmpeg/ffprobe QA -> duration, frame rate, resolution, audio stream, black/frozen frames, and artifact verification.

## 4. Activation gates

Neither integration is considered enabled until:
- Its service is explicitly configured and reachable.
- The request/response schema is documented and validated.
- Timeouts, retries, output size limits and error handling are tested.
- Asset provenance and licensing are recorded.
- A sample completes end-to-end without breaking the existing offline/manual Remotion path.

The default GitHub Actions workflow remains a safe, deterministic Remotion smoke-test path and must not require either external service.
