# Claude Code — Repository Operating Instructions

## Mission
Operate this repository as a reusable, end-to-end video production system. Do not treat the current urban aerial showcase as the only supported video. Build future productions from reusable modules and preserve existing working capabilities.

## Operating principles
- Inspect the repository before changing anything. Read the relevant README files, package manifests, scripts, compositions, asset manifests, and existing tests.
- Work in small, reviewable steps. Before editing, state the intended files and reason briefly.
- Never claim a task, render, test, download, or validation succeeded unless its command completed and the result was checked.
- Never hide failures. Capture the exact failing command and useful error output, fix the root cause, and rerun the failed check plus relevant regression checks.
- Do not delete working features, replace real project functionality with mock output, or silently weaken tests to make checks pass.
- Do not commit secrets, API keys, credentials, private user data, or licensed assets without verifying their usage rights.
- Prefer permissively licensed assets (CC0/public domain or another license explicitly compatible with the intended use). Record source, creator, license, download date, and local path in the asset manifest. Do not assume a search result grants permission.
- Keep network downloads out of render-time code. Download assets in a preparation step and render from local, pinned files.
- Avoid huge assets by default. Inspect file size, format, resolution, polygon count, texture dimensions, and license before downloading. Prefer optimized glTF/GLB and suitable texture resolutions.
- Do not add watermarks unless the user explicitly asks.
- Keep video content safe and non-graphic. For historical or action scenes, use nonviolent visual storytelling rather than detailed weapon-use or attack choreography.

## End-to-end production workflow
For each new video request:
1. **Intake:** identify topic, audience, target platform, aspect ratio, duration, language, visual reference, narration status, and required deliverables. Ask only for information that blocks production; otherwise use clearly stated defaults.
2. **Research and script:** separate sourced facts from creative framing. Draft the narration and retain source notes for factual claims. Do not invent quotations, statistics, or citations.
3. **Timing:** create sentence/shot-level timing from the supplied or generated narration audio. Inspect duration, sample rate, channels, clipping/peak levels, and pauses. Align every shot to the actual narration timeline.
4. **Storyboard:** create a shot list with one visual beat per narration segment. Maintain continuity of characters, props, lighting, geography, and screen direction. Do not reveal later story beats early.
5. **Asset plan:** map each shot to reusable project graphics, locally available 3D models, textures, fonts, and audio. Verify licenses and asset availability before production.
6. **Build:** prefer reusable React/Three.js/Remotion components, deterministic seeds, explicit composition inputs, and local assets. Keep visual systems modular and configurable rather than hard-coding one video.
7. **Render:** render a low-cost preview first when practical, inspect it, then render the requested final resolution and frame rate.
8. **Quality assurance:** verify the output file exists and is non-empty; inspect codec, dimensions, frame rate, duration, audio stream, and any requested format constraints. Review representative frames and the full video for visual defects, missing assets, broken transitions, text overflow, black frames, and audio sync.
9. **Delivery:** provide the exact output path, technical properties, test results, known limitations, and any remaining user decisions. Never call a render complete if validation is incomplete.

## Repository safety and Git workflow
- Work on a feature branch unless the user explicitly requests otherwise.
- Do not push directly to main, merge pull requests, rewrite shared history, or delete branches without explicit user authorization.
- Before opening a PR, run all relevant project checks and summarize their actual results.
- Do not merge until required CI checks pass and mergeability is confirmed. If any check is red, diagnose and fix it rather than bypassing it.
- Keep commits focused and describe what changed.

## Project-specific commands
The Remotion application is under `my-video/`. First inspect its package scripts and lockfile. Known scripts currently include:
- `npm run lint` — ESLint and TypeScript checks.
- `npm run plan:validate` — shot-plan validation.

Run commands from `my-video/` using the package manager and lockfile already present. Discover the correct composition ID and render command from the existing project before rendering; do not guess composition IDs or invent scripts. Also run any repository CI validation relevant to changed files.

## Completion report
At the end, report:
- Files changed and purpose.
- Commands actually run and pass/fail status.
- Rendered output path and verified media properties, if a render was requested.
- Asset sources and licenses, if assets were added.
- Remaining limitations or blockers.
