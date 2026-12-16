---
name: cartoon-3d-short
description: Create original cinematic, story-adaptive 3D Make Explain videos from a supplied script. The world, era, characters, props, palette, atmosphere, camera language and sound must be selected from the actual script, while maintaining the supplied reference video's polished stylized-3D visual grammar.
---

# Make Explain — script-adaptive cinematic 3D production

This is the production contract for the connected Remotion + Three.js repository. The supplied reference video is a **visual-quality reference**, not a fixed Japanese setting. Never reuse its location, characters, story, dialogue, shot sequence, or distinctive assets unless the user's own script independently requires those elements.

## Non-negotiable visual target

- Create a stylized, cinematic **3D world** with real depth, perspective, lighting, shadows, materials, foreground/midground/background separation and deliberate camera movement.
- Characters must be flat 2D illustrated/cartoon designs composited as camera-facing cards inside the 3D world. Give them strong ink outlines, expressive faces, articulated limbs, smooth walk/acting cycles, foot contact and grounded contact shadows. They must remain visually 2D, not 3D models; static unanimated images are not acceptable.
- Match the reference's broad visual grammar: richly dressed environments, stylized forms, warm/cool colour contrast, readable staging, expressive character acting, smooth tracking/push-ins/orbits and purposeful close-ups. Adapt the art direction to the script.
- **No watermark, creator mark, platform logo, fake production logo, or decorative branding anywhere in the rendered frames.** Do not add one at the beginning, end, corners, lower thirds, or metadata overlays. Captions are also off by default; add only when explicitly requested.
- Never use one fixed environment for every topic. The script determines the world. Keep the visual quality consistent, not the setting.
- Prefer original procedural Three.js assets or verified, appropriately licensed assets. Record each external asset's source and license in the video's asset manifest.
- Do not use unverified/missing assets or silently hide failed model loads.

## Script-to-world adaptation (required before coding)

Read the complete approved script first. Do not design scenes from the title alone.

1. Extract the actual subject, time period, geography, culture, scientific domain, key people/characters, important objects, emotional tone, factual beats and intended audience.
2. Build a **world brief** with:
   - world/era/location and why the script supports it;
   - architecture, terrain, vegetation, weather and atmosphere;
   - character roster, age-appropriate neutral appearance, clothing, proportions and continuity IDs;
   - props and their story purpose;
   - material palette, key/fill/rim lighting and time of day;
   - camera grammar and depth-of-field policy;
   - scenes that need visual metaphor rather than a literal impossible event.
3. Route the script to an art direction that fits its content. Examples are guidance, not hard-coded templates:
   - history / ancient cultures: researched period-appropriate settlements, interiors, clothing, tools and landscapes;
   - science / biology: cinematic laboratory, macro-scale or carefully labelled conceptual 3D worlds;
   - space / astronomy: physically coherent celestial scale, spacecraft and atmospheric lighting;
   - psychology / human behaviour: believable everyday locations and symbolic inner-world transitions;
   - technology: accurate device/industrial environments and exploded-view demonstrations;
   - nature / animals: habitat, terrain, weather and species-appropriate movement;
   - mystery: suspenseful lighting and composition without inventing factual evidence.
4. For every narration beat, define the visual information the viewer must understand. Each shot must add a new fact, consequence, reaction or change in scale.
5. If a script does not specify a location or era, do not invent a historically specific one. Choose a neutral illustrative setting or mark the design assumption in the brief.
6. Distinguish verified facts from visual metaphors. Never portray a metaphor as documentary evidence.

## Shot and animation rules

- Create a shot list before writing scene code. Each shot includes narration range, duration/frame range, environment, cast, action, props, camera lens/framing/move, lighting, transition and sound cues.
- Use 30 fps and vertical 1080x1920 by default; target duration follows the script and user brief, not an arbitrary fixed runtime.
- Every shot has an intentional composition: foreground, subject plane, background, readable silhouette and clear eye-line.
- Use camera movement with purpose: tracking for travel, push-in for discovery, orbit for revealing spatial relationships, locked framing for key explanations. Avoid random motion.
- Characters must act, not merely stand: walk cycles, weight shifts, hand gestures, head turns, facial expressions, prop interaction and reactions as required by narration.
- Preserve model identity, clothing, scale, props, world geography, screen direction and lighting continuity across connected shots.
- Build transitions from the story (match cut, motivated pan, foreground wipe, scale transition, time/weather transition); avoid unrelated template transitions.
- Avoid excessive depth of field, bloom, particles, lens flares, camera shake or visual clutter. Readability wins.
- Do not show a later story event before the narration reaches it.

## Audio and narration

- Use user-approved narration audio. Never claim to have generated or aligned voice audio unless the actual file and process exist.
- Store voice audio and timing data under `production/<video-id>/audio/`.
- Use word-level timestamps only when produced by a reliable aligner and reviewed. Otherwise label phrase-level timing as approximate.
- Keep music and SFX below speech. Use original or properly licensed sounds and document their provenance.
- Time reactions, gestures, cuts and sound cues to the supplied narration timings.

## Project layout

- `production/<video-id>/SCRIPT.md`: approved script, facts and sources.
- `production/<video-id>/WORLD_BRIEF.md`: script-derived environment and character art direction.
- `production/<video-id>/storyboard/shot-list.md`: shot-by-shot plan.
- `production/<video-id>/audio/`: approved voice, timing and sound cue data.
- `production/<video-id>/assets/manifest.md`: asset path, source, license and verification.
- `production/<video-id>/qc/`: still-frame, render and final review reports.
- `my-video/src/videos/<video-id>/`: scene, world, characters, camera, animation and composition modules.
- Register each finished composition in `my-video/src/Root.tsx`. Keep the starter project and existing Remotion skills intact.

## Asset integrity

- Check every referenced asset path before render.
- A missing required model, texture, font or audio file is a blocking error unless a documented procedural replacement is implemented.
- Do not silently catch model-load errors and continue with an empty scene.
- Prefer original procedural geometry when a suitable asset is unavailable. Keep an asset manifest and include license/source for every downloaded asset.
- Do not copy the reference video's distinctive characters, backgrounds, props, exact framing sequence or other protected expression.

## Quality gates (all required)

1. **Brief gate:** script, factual source notes and world brief exist.
2. **Storyboard gate:** every narration beat maps to a shot; no future event appears early.
3. **Asset gate:** all required files exist, load, and have recorded provenance/licensing.
4. **Code gate:** TypeScript passes; no missing imports or unresolved asset paths.
5. **Render gate:** MP4 exists; verify dimensions, fps, duration, audio streams and non-zero file size with ffprobe.
6. **Visual gate:** inspect opening, middle, ending and representative action frames for genuine 3D depth, character continuity, clipping, frozen/black frames, readability and unwanted overlays.
7. **Audio gate:** listen/check voice presence, clipping, sync, music/SFX balance and ending.
8. **Final gate:** report exactly what was tested. Do not claim a full watch-through unless it was actually completed.

## Phone-first cloud workflow

Use the connected GitHub workspace for source edits and GitHub Actions for remote rendering. The user's phone is the control surface, not the render machine. Render a low-cost preview first, review it, then render final quality. Give exact run and artifact links only after they exist. If Actions fails, inspect the job log, fix the cause and rerun; never report an unrendered MP4 as complete.

## Existing dependencies

The current project already pins Remotion 4, Three.js, `@remotion/three` and `@react-three/fiber`. Reuse the existing versions unless a concrete compatibility failure requires a targeted change. The original uploaded bridge skill references Kenney GLB files that were not included in that ZIP; do not assume those files exist.


## Mandatory executable production workflow

Before designing any shots, place the complete approved script at production/input/script.md and run from the repository root:

    node production/engine/script-to-blueprint.mjs production/input/script.md

Treat the compiler's theme as a hint only. Read the entire original script and rewrite every shot into a concrete, narration-specific design. Never leave TODO fields, generic environment descriptions, or future-story imagery in the final blueprint.

Create production/output/asset-manifest.json with one entry for every model, texture, audio file, font, procedural geometry module and external asset used. Each entry must include id, path, type and license_or_origin. For original procedural work, identify it as original project code and give its source path. Verify every local path.

Before rendering, run:

    node production/engine/validate-blueprint.mjs production/output/video-blueprint.json

The validator must pass with no missing asset, incomplete shot, generic TODO, or missing manifest. Do not bypass it to force a render.

For every final video, provide a per-shot visual review report and audio review report in production/<video-id>/qc/. Include representative opening, middle, ending and action frames. A successful TypeScript build or MP4 render alone is not visual approval.


## Reference-video visual benchmark (measurable art direction)

The supplied 47.77-second reference is a polished, stylized 3D animated short in a vertical 9:16 frame. Its visual language is **not photorealism and not low-poly minimalism**. It combines deliberately simplified, expressive cartoon characters with richly dressed, dimensional environments and cinematic presentation.

### Character target
- Use flat 2D illustrated characters with coherent head, face, torso, separate limbs, hands and feet. Animate them with pose changes, walk cycles, gestures, facial expressions, blinks and follow-through. Composite them into the 3D world with perspective scaling and contact shadows. Do not convert them into volumetric 3D models or leave them static.
- Preserve expressive face design: readable eyes and brows, mouth shapes, cheek/jaw silhouette and head turns. Expressions must change with the action and narration.
- Clothing must read as constructed garments: layered pieces, collars/cuffs/waist ties, folds, seams and material response. Avoid a single plain capsule or featureless shirt.
- Use proper rigging or articulated joints. Actions need anticipation, follow-through, weight transfer, foot contact and believable prop interaction. No floating feet, sliding, stiff T-poses or loop-only movement where the story calls for acting.
- Maintain consistent character proportions, face, wardrobe, accessories and scale in every shot.

### Environment and materials target
- Build complete sets, not a ground plane with a few primitives. Every shot needs intentional foreground, subject area and background layers.
- Use script-appropriate architecture, set dressing, vegetation, furniture, tools, signs and story props. Populate the world with purposeful detail while keeping the subject readable.
- Materials need visible identity and variation: wood grain, stone/tile joints, fabric, metal, painted plaster, glass and foliage should not all look like flat single-colour plastic.
- Use high-quality hand-painted or physically based textures where appropriate, bevelled edges, varied roughness, subtle wear and contact detail. Avoid obvious primitive-only geometry as the final asset treatment.
- Light the scene with a motivated key light, soft fill, rim separation where useful, contact shadows, ambient occlusion and a deliberate warm/cool palette. Reflections should match the material and environment.
- Establish depth with parallax, atmospheric perspective and layered set dressing. Use depth of field only when it improves focus; never blur away required story information.

### Cinematography and edit target
- Compose for mobile vertical viewing. Keep faces, hands, props and essential action clear inside safe margins.
- Use a mixture of establishing wides, medium character action, close facial reactions and prop inserts. Camera movement must reveal or follow the story, not drift randomly.
- Use smooth tracking, motivated pans, push-ins and occasional orbits with stable horizon and consistent screen direction.
- Keep motion fluid at 30 fps. Avoid abrupt pose jumps, frozen characters, repeated identical cycles, clipping through props and camera collisions.
- Transitions must preserve spatial and narrative continuity. Each cut should advance the narration or show a meaningful reaction.

### Subtitle treatment
- Match the reference's bold, high-contrast, lower-centre word/phrase captions when narration is supplied, unless the user asks for no captions.
- Captions must use the approved narration language and reliable phrase/word timing; use a readable bold sans-serif face, white fill, dark outline/shadow and mobile-safe placement.
- Never invent captions, display future narration early, or cover faces and important props. No title cards, logos, watermarks or decorative overlays.

### Quality rejection rules
Reject a render as **not reference-matched** if any of these are true:
- The main character is assembled from a few capsules/spheres and lacks designed clothing, face detail or articulated acting.
- The environment is mostly empty, uses obvious repeated primitive trees/buildings, or lacks material/texture variation and set dressing.
- Shadows, reflections, depth layers or camera composition are missing or visibly broken.
- Characters slide, float, clip, freeze, lose identity or fail to interact with props.
- Captions are absent when requested, mistimed, misspelled or cover the action.
- Any watermark, platform logo, accidental UI, creator mark or unrequested text appears.
A successful render command is only a technical pass. Reference matching requires visual review of the complete video, not only three still frames.


## Mandatory reference-scan lock (2026-12-16)
Before creating or changing any scene, read both repository documents:
- production/reference/REFERENCE_ANALYSIS.md
- production/reference/REFERENCE_DNA.md

These documents are based on the full 47.7667-second timeline (30 fps, 9:16, 720x1280, with audio): metadata probe, 3-second contact-sheet sampling, 0.5-second frame-difference scan and selected full-resolution frame checks. This is a timeline-wide forensic sample, not a manual inspection of every individual frame. Treat the documents as the active visual benchmark. Do not merely mention these rules in a prompt: implement them in the actual scene modules and inspect rendered frames against them.

### Required 3D world construction
A 3D look is not achieved by adding a perspective camera to a few boxes. Each shot must have a designed, coherent set with at least three readable depth planes (foreground occluders, active character/prop plane, and background architecture/landscape), dimensional silhouettes, bevelled edges, varied physically plausible materials, texture scale, contact shadows and motivated light. Build roofs, walls, windows, doors, paving, foliage, furniture and hero props as designed assets, not stacks of identical cubes. Add parallax through camera travel and spatially separated set pieces. Use a coherent stylized/toon PBR finish rather than photorealism or low-poly placeholder geometry. Ground reflections only when the surface and lighting justify them; never use a planar mirror effect as a substitute for polished material response.

### Required 2D character acting
Characters remain flat 2D illustrations, but must be authored as expressive, articulated performers rather than one static canvas drawing with a sinusoidal walk. Each recurring character needs a locked design sheet and reusable pose/face library. At minimum support neutral, curious, happy, worried, angry/determined, surprised and speaking expressions using independently animated brows, eyes/lids, pupils and mouth shapes. Add head tilt/turn, blink, gaze target, torso lean, shoulder movement, arm/elbow/wrist and leg/ankle poses. Use anticipation, action, follow-through, settle and secondary motion. Reactions must be legible at phone size. A scene must select the expression and body pose from the narration beat; do not keep a neutral smile through tense, surprising or explanatory moments.

### Character-to-world integration
Keep the character artwork visually 2D and camera-facing, with consistent perspective scale and orientation. The character's feet must meet the ground plane; add soft contact shadows and ensure the character's movement respects world depth, occlusion and props. A prop interaction must show the hand reaching, gripping, moving the prop and releasing it in a continuous sequence. Do not fake sword/tool interaction by rotating an unrelated floating rectangle. Characters must not slide, hover, face the camera constantly or repeat the same walk loop while supposedly acting.

### Shot-level mandatory performance fields
Every shot card and blueprint shot must explicitly specify: emotional intention; starting facial expression; expression transition; eye/gaze target; head/torso posture; hand/arm gesture; locomotion/weight shift; prop contact; anticipation; action; follow-through; settle; and background/camera response. If a field is genuinely irrelevant, state why. A shot with only "walks" or "moves naturally" is incomplete.

### Visual acceptance gate
A technical render pass is not a style pass. Reject and revise if the environment reads as a flat stage, sparse primitive blockout, untextured toy set, or static backdrop; if the character's face is unchanged across emotional beats; if arms/legs do not articulate; if the action does not make contact with props; or if the camera has no purposeful relation to the action. Review at least one wide, one medium, one facial close-up, one prop insert and one action/reaction frame at native vertical resolution. No final approval until the 3D environment and expressive 2D acting both visibly match the reference's quality level.
