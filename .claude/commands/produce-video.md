# Produce a complete video

Use this command to run the repository's reusable video-production workflow for a new video.

## Request
$ARGUMENTS

## Cloud compute requirement — critical
The phone is only the controller. Heavy rendering must run remotely through GitHub Actions or another explicitly configured cloud runner, never on the phone.

GitHub Actions standard runners are CPU machines, not automatic GPUs. Before rendering:
1. Inspect the existing workflow files and their `runs-on` labels.
2. Add or use a remote render workflow that runs on GitHub Actions, accepts safe inputs (composition ID, quality, resolution, output filename), installs locked dependencies, downloads only verified licensed assets, runs the render, validates the MP4, and uploads the video plus logs as artifacts.
3. Run a hardware preflight and record `nvidia-smi`, GPU visibility, driver availability, CPU, RAM, and disk. Do not claim GPU use unless the log proves a GPU was available and the rendering process used it.
4. Use a GPU runner only if the repository owner has provisioned and enabled a real GPU runner group/label. GitHub-hosted GPU larger runners require an eligible Team/Enterprise Cloud organization setup. Never guess labels such as `gpu` or `ubuntu-latest-gpu`.
5. If only a standard CPU runner is available, use it for lint, TypeScript, shot-plan validation, and low-cost CPU preview. For a high-quality render that genuinely requires GPU acceleration, stop and report the missing runner setup instead of pretending a GPU was used or silently downgrading.
6. The final video must be uploaded as a GitHub Actions artifact. Report the exact workflow run and artifact, not a made-up local phone path.

Do not assume a GPU is useful for every Remotion operation. Confirm the actual browser/Three.js rendering backend is hardware accelerated before selecting GPU rendering.

## Instructions
Act as the production engineer and creative lead for this repository. Complete the work, not just provide a plan, while keeping all changes reviewable.

1. Inspect repository instructions and the Remotion app before making changes. Check the current git branch and working tree.
2. Parse the request. Determine the topic, audience, language, duration, aspect ratio, frame rate, visual style/reference, narration/audio status, and delivery format. If a missing detail blocks production, ask one concise question. Otherwise state sensible defaults and continue.
3. Research factual topics responsibly. Keep a source-notes file for factual claims and distinguish facts from creative interpretation.
4. Create or update the script, narration timing map, storyboard/shot list, and asset manifest as appropriate. Match shots to the actual audio duration and timing; do not estimate timing from text when audio is available.
5. Reuse existing graphics and 3D systems first. Add new reusable components only when they benefit future videos. Maintain character, prop, environment, camera, and lighting continuity.
6. Verify every required asset exists locally and has a compatible license. Record source and license. Do not use unlicensed assets, huge downloads without inspection, or runtime network assets.
7. Implement the Remotion composition and connect all required audio, graphics, transitions, and scene timing.
8. Run the applicable validation commands, including `npm run lint` and `npm run plan:validate` from `my-video/`. Discover and run the correct composition validation and render commands from the repository; do not invent them.
9. Render a preview, inspect representative frames and playback, fix issues, then render the final requested output.
10. Validate the final media file with available tools: existence, non-zero size, codec, resolution, frame rate, duration, audio presence, and synchronization. Report any visual review limitations honestly.
11. Summarize changed files, assets and licenses, exact commands and their results, output path and media properties, and unresolved blockers.

## Non-negotiable
- Do not stop after writing a plan if the environment permits implementation.
- Do not claim success without command output and artifact inspection.
- Do not bypass or weaken failing tests.
- Do not merge or push to the default branch without explicit authorization.
- Never expose or commit secrets.
- Keep the video content non-graphic and avoid detailed depictions of real-world violence.
- If an external service, paid API, credential, or user-only approval is required, explain the blocker and continue with the parts that do not require it.

## Run the production workflow from a phone
Use GitHub Actions in the repository:
1. Open **Actions** → **End-to-end video production** → **Run workflow**.
2. For an existing Remotion composition, set its exact ID (for example `RoadTraffic15Second`) and choose `preview` first.
3. For a Blender composite, add the scene at `my-video/production/blender/<name>.blend`; optionally add narration at `my-video/production/audio/<name>.wav` (MP3/M4A/AAC are also accepted). Enter those paths relative to `my-video/`, such as `production/blender/scene.blend`.
4. Optionally add a shot plan under `production/plans/<name>.json`. It is checked by the repository shot-plan validator.
5. Start the workflow. Wait for all jobs to finish, then open the run's `video-production-<run>` artifact. It contains the MP4, QA frames, metadata, hardware preflight, and logs.
6. Review the preview frames and playback. The automated checks validate file integrity and media metadata; they do not replace a human visual review.

The current hosted workflow uses a standard CPU runner and Remotion's software rendering path. It does not perform CUDA rendering. Use the Colab GPU workflow only for the separately verified CUDA smoke test unless a real GPU runner is provisioned and confirmed.
