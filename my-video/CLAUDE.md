# Claude Code — Remotion Application Instructions

This folder contains the Remotion video application. Follow the repository-level `/CLAUDE.md` as well as these application-specific rules.

## Before editing
- Read `package.json`, the lockfile, `src/Root.tsx`, the target composition, and any graphics/components/assets directly involved.
- Identify the existing composition IDs, props, frame rate, dimensions, and render scripts from source. Never guess them.
- Preserve existing composition IDs and working showcases unless the requested change explicitly replaces them.
- Run `npm run lint` and `npm run plan:validate` when applicable.

## Visual and technical standards
- Build reusable visual components with typed props and deterministic output.
- Use Three.js / React Three Fiber only where they add meaningful 3D depth; use Remotion for deterministic timeline, camera, transitions, typography, and compositing.
- Prefer detailed geometry, physically plausible materials, coherent scale, layered lighting, atmospheric depth, and intentional camera motion over flat placeholder meshes.
- Keep scene complexity and texture sizes appropriate for the target resolution and render environment.
- Provide graceful fallbacks for optional assets, but never silently substitute a placeholder when a required asset is missing. Clearly report the missing asset.
- Avoid runtime network requests in compositions. All render dependencies must be available locally and reproducibly.
- Keep animation driven by Remotion's frame/time model. Avoid nondeterministic randomness, wall-clock time, and uncontrolled asynchronous effects in render paths.
- Use accessible, readable typography and keep important text within safe margins for the selected aspect ratio.

## Render validation
- Discover the composition ID and use the project's installed Remotion CLI.
- Render a short preview before an expensive final render when possible.
- Confirm output file existence and inspect metadata with available media tools such as ffprobe.
- Check representative frames and audio/video synchronization. A successful process exit alone is not proof of visual quality.
- If browser, codec, GPU, memory, or asset download limitations block rendering, report the exact limitation and do not label the render successful.

## ProductionVideo composite
- `src/ProductionVideo.tsx` composites a locally rendered Blender MP4 with an optional narration audio file. Its metadata (duration, frame rate, width, and height) is supplied from the inspected Blender MP4 by the on-demand workflow.
- The helper `scripts/render-blender-video.py` preserves the scene's configured render engine and scene range; it explicitly selects CPU for Cycles on standard hosted runners and writes an H.264 MP4.
- Use `production/blender/<scene>.blend`, `production/audio/<voiceover>.wav|mp3|m4a|aac`, and `production/plans/<plan>.json` as the workflow input locations. Do not commit generated MP4 outputs.
- The on-demand workflow is `.github/workflows/video-production.yml`. Run `npm run test:render` for validator tests and inspect the uploaded preview frames before accepting visual quality.
