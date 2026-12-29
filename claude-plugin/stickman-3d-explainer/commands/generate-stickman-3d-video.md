# Generate a Stickman-in-3D-World Remotion Video

Use the trained `stickman-3d-explainer` plugin DNA to turn a supplied narration script + MP3 into a complete vertical 9:16 Remotion + Three.js hybrid video in `my-video/` **without requiring reference video uploads**.

## Input
$ARGUMENTS

## Required Plugin Context (Read First)
Before designing or editing code, read:
- `claude-plugin/stickman-3d-explainer/references/reference-dna.md`
- `claude-plugin/stickman-3d-explainer/skills/reference-dna-world/SKILL.md`
- `claude-plugin/stickman-3d-explainer/skills/stickman-character-anatomy/SKILL.md`
- `claude-plugin/stickman-3d-explainer/skills/stickman-face-reactions/SKILL.md`
- `claude-plugin/stickman-3d-explainer/skills/stickman-movement-animation/SKILL.md`
- `claude-plugin/stickman-3d-explainer/skills/storytelling-camera-sync/SKILL.md`
- `claude-plugin/stickman-3d-explainer/skills/remotion-hybrid-pipeline/SKILL.md`
- `AGENTS.md`, `my-video/AGENTS.md`, `CLAUDE.md`, `my-video/CLAUDE.md`, and `my-video/src/Root.tsx`

## Execution Steps
1. **Audio & Script Intake:** Locate the supplied script and MP3. Run `ffprobe` on the MP3 to get exact duration (`durationInFrames = Math.ceil(durationSec * 30)` at `30 fps`), sample rate, channels, and loudness. Build word/phrase timing cues (`captions.json`) aligned strictly to the MP3.
2. **Breakdown & Shot Plan:** Write `SCRIPT_BREAKDOWN.md` and `SHOT_PLAN.json` following `storytelling-camera-sync` + `reference-dna.md`. Validate with `npm run plan:validate` inside `my-video/`.
3. **3D World + 2D Cast Implementation:** Build reusable textured + cel-outlined 3D environments/props (`reference-dna-world`) and crisp 2D stickman-bean billboards (`stickman-character-anatomy`, `stickman-face-reactions`, `stickman-movement-animation`) with cast ground shadows, continuous `useCurrentFrame()` camera choreography, word-locked white-stroke captions at `70.3%` Y, and zero-dead-air SFX/ambience bed.
4. **Static Checks:** Run `npm run lint` in `my-video/` (ESLint + `tsc`) and resolve every error.
5. **Visual QA Stills:** Render preview frames covering hook, establishing aerial, medium 2-shot, close-up reactions, macro prop insert, cutaway metaphor, lighting shift, and ending payoff. Visually inspect every still against the Pre-Render Rules Checklist in `references/reference-dna.md`. Fix defects before final render.
6. **Render & Validate:** Render locally if requested or dispatch `.github/workflows/video-production.yml` on GitHub Actions (report CPU software rendering honestly). Validate output with `npm run render:validate -- <file.mp4>`, `ffprobe`, loudness check (`~-16.8 dB` mean, `≤ -1.7 dB` peak, zero silence gaps > 0.3s), and QA frames.
7. **Report:** List changed files, commands + pass/fail status, media specs, assets/licenses, and any remaining limitations. Do not claim completion without verified artifacts.
