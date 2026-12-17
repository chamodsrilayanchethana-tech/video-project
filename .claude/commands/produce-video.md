# Produce a complete video

Use this command to run the repository's reusable video-production workflow for a new video.

## Request
$ARGUMENTS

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
