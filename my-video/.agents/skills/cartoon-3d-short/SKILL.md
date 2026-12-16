---
name: cartoon-3d-short
description: Produce premium cinematic 3D animated Make Explain videos with fully volumetric 3D characters, physically based materials, professional lighting, real shadows, cinematic cameras and high-quality motion using Remotion + Three.js. Use for all new video graphics unless the user explicitly requests 2D.
---

# Make Explain — Premium 3D Graphics Production Engine

This is the default graphics-production standard for the repository. It upgrades the earlier flat-character / simple-toon approach. The target is polished, dimensional, cinematic 3D storytelling—not children's-book drawings, flat 2D cut-outs, emoji-like faces, or primitive-looking scenes.

## Non-negotiable visual direction

- **Default is fully 3D.** Characters must have volume, depth, facial structure, visible side planes, 3D clothing, modeled hands/feet where the shot needs them, and coherent geometry from every camera angle. A 2D billboard, flat SVG, paper-doll rig, or face pasted on a sphere is not an acceptable default.
- Use a premium stylized-realism look: believable proportions, designed silhouettes, refined surface detail, expressive but restrained faces, carefully shaped environments, and physically coherent light.
- 2D characters are allowed only when the user explicitly asks for 2D or the concept specifically requires a graphic/diagram treatment. Never silently fall back to 2D because modeling is difficult.
- Avoid preschool aesthetics: oversized heads, tiny torsos, dot eyes, stick limbs, flat solid fills, thick uniform outlines, primary-colour overload, toy-like props, static front-facing poses, and empty single-colour backgrounds.
- Do not make every video look identical. Design the character, world, palette, lens, lighting and art direction for the actual subject and reference.
- No watermark, fake brand marks, placeholder labels, or unrequested captions. Typography is added deterministically in the compositor, never baked into generated model textures.

## Quality target

### Characters and 3D models
- Build complete 3D characters or use licensed/owned GLB/GLTF assets. Inspect model topology, scale, origin, materials, texture maps, rig, facial controls and animation clips before use.
- For procedural characters, use layered geometry with proper anatomical transitions: skull/jaw/neck, torso volume, shoulder/hip masses, articulated upper/lower limbs, hands and feet. Use joint pivots rather than rotating whole limbs from their centres.
- Use a proportion guide appropriate to the chosen style. Premium stylized realism normally uses a believable adult/teen body ratio; do not use a giant head unless the brief calls for it.
- Faces need shaped eye sockets/eyelids, brows, nose bridge and tip, cheek/jaw planes, ears, mouth volume and controlled expressions. Avoid dot-eye faces as the default.
- Clothing needs seams, folds, thickness, layered materials and contact at joints. Props must have thickness, bevels and correct scale.
- Keep identity locked across shots: same model, proportions, hair, costume, materials, accessories and rig. Record these in a character sheet.
- Use proper skeletal animation or a controlled articulated rig. Add secondary motion (hair, cloth, accessories) only where it improves the performance.

### Materials and shaders
- Prefer MeshStandardMaterial / MeshPhysicalMaterial with calibrated roughness, metalness, clearcoat, transmission or sheen where physically appropriate.
- Use high-quality texture maps where available: base colour, roughness, normal, ambient occlusion and displacement/height. Ensure UVs and texture resolution are suitable for the final frame size.
- Add subtle material variation, micro-roughness and edge wear where the subject needs it. Avoid flat plastic-looking materials and over-glossing everything.
- Use consistent colour management, tone mapping and exposure. Do not compensate for weak lighting by making every material emissive.
- If a custom shader is needed, document its purpose, parameters, performance cost and fallback. Avoid unsupported shader tricks that break Remotion rendering.

### Lighting and shadows
- Every scene must have an intentional lighting plan: key, fill, rim/back light, practical/environment lights and motivated bounce.
- Use soft directional or area-like key lighting, controlled fill ratio, coloured rim separation and environment illumination. Match colour temperature to the scene mood.
- Enable real shadow maps for key lights. Tune shadow map resolution, bias, normalBias, camera bounds and softness; inspect acne, peter-panning and jagged edges.
- Add contact shadows beneath feet and props. Characters must feel grounded; no floating subjects.
- Use ambient occlusion / contact darkening only when supported and performant. Do not fake all depth with black outlines.
- Use volumetric fog, god rays, bloom or lens effects sparingly and only when motivated. Protect highlight detail and skin tones.
- Every shot must pass a lighting check at phone size: subject separation, readable facial planes, no crushed blacks, no blown highlights.

### Environment and composition
- Build layered, spatially coherent worlds with foreground, subject plane and background. Include believable scale, perspective, parallax, set dressing and motivated practical lights.
- Use bevels, edge profiles, surface variation and environmental storytelling. Avoid primitive-only rooms with blank walls unless the story requires abstraction.
- Use depth of field deliberately. Focus must follow the story subject; never blur the information the viewer needs.
- Composition must support vertical 9:16 viewing: readable silhouette, clear focal hierarchy, safe text zones and no important detail hidden behind UI overlays.
- Use camera coverage: wide establishing, medium action, close-up reaction, macro/detail and purposeful transitions. Do not hold the same static angle for an entire scene.

### Camera and animation
- Define camera lens/FOV, sensor/framing intent, focal target, start/end transform, movement, easing and focus distance per shot.
- Use motivated dolly, truck, orbit, crane, push-in, rack focus and handheld micro-motion. Avoid random zooming or constant camera drift.
- Animation needs anticipation, clear action, follow-through, weight, overlap, easing and intentional holds. Avoid linear robotic motion.
- Use pose-to-pose animation and clean transitions. Ensure foot contact, no sliding, no joint popping, no mesh intersections and no sudden scale changes.
- Cut on action, narration emphasis or visual reveal. Each shot must have a distinct visual job.

## Production workflow

1. **Inspect before editing.** Read this skill, package versions, current project files and relevant source assets. Never replace the Remotion starter or remove existing skills.
2. **Brief and reference.** Identify topic, audience, aspect ratio, duration, approved script, actual VO and reference. If a reference file is missing, mark it missing; do not claim to have inspected it.
3. **Visual treatment.** Create a subject-specific style frame, palette, material guide, lighting diagram, camera language, character sheets and environment design.
4. **Model and asset build.** Prefer suitable licensed/owned GLB/GLTF models or create detailed procedural 3D assets. Validate model scale, pivots, UVs, materials, rig and animation before composing shots.
5. **Storyboard.** Every shot specifies narration beat, visual purpose, model/prop list, camera start/end, lens/FOV, lighting, action, material cues, transition, typography and sound.
6. **Build reusable modules.** Separate characters, rigs, environments, lights, cameras, FX and typography. Avoid one giant scene component.
7. **Animation and compositing.** Use frame-deterministic Remotion timing. Keep captions and labels as crisp compositor layers, never model textures.
8. **Render tests.** Render representative stills from beginning, middle, end, close-ups and difficult lighting. Inspect at full resolution and actual phone size.
9. **Full render and QC.** Verify the full video, motion continuity, flicker, shadows, materials, audio sync, black frames, missing assets, clipping and watermark absence. A successful CLI exit is not a substitute for visual review.
10. **Deliver.** Provide MP4, editable source, asset manifest, render settings and QC report. Never call a silent preview a narrated master.

## Technical constraints

- Work inside `my-video/`; create each video under `my-video/src/videos/<video-id>/`.
- Keep production notes and approved media under `production/<video-id>/`.
- Register compositions in `my-video/src/Root.tsx`.
- Current stack uses Remotion 4, Three.js, `@remotion/three` and `@react-three/fiber`. Reuse pinned versions; do not perform broad dependency upgrades without a compatibility plan.
- Use `ThreeCanvas` with shadow support when the scene requires real-time shadows. Configure renderer output colour space, tone mapping, exposure and shadow maps intentionally.
- All animation must be deterministic from `useCurrentFrame()`; do not use wall-clock timers or random values without a seeded deterministic source.
- Use GitHub Actions for phone-first cloud rendering. Do not require a local desktop GPU or Chrome.
- Never reference missing GLB/texture/audio files. Check that every `staticFile()` path exists before render.
- Keep performance practical: instancing for repeated objects, sensible polygon counts, texture atlases where useful, and avoid expensive post effects on every frame.

## Acceptance gate — reject the render if any apply

- Character is a flat 2D card, stick figure or paper cut-out without explicit approval.
- Character or environment reads as preschool clip-art / children's colouring-book art.
- Lighting is flat, shadows are absent/inconsistent, or subjects float.
- Materials look like unshaded plastic or flat colour blocks.
- Camera is static without a story reason, or motion is robotic.
- Models change identity/proportions between shots.
- Missing assets are hidden by placeholders.
- Captions are baked into images or are unreadable on a phone.
- No complete playback review is performed but the result is described as fully QC-approved.

## Phone-only operating rule

The creator directs and edits from a phone. Use the connected GitHub workspace for source edits and GitHub Actions for remote rendering. Keep commits small and reviewable. Report exact failures. Do not imply a render completed unless an artifact exists.


## Graphics Workshop-derived techniques

- Use `WorkshopPhysicalMaterial` for procedural world-space surface variation while retaining Three.js physical lighting, shadows and tone mapping.
- Use `WorkshopPhysicalMaterial mode="toon"` only when the shot intentionally calls for stylized quantized lighting; the default remains `pbr`.
- Use `WorkshopTerrain` for deterministic procedural landscape blocking and environment shots. Increase mesh segments only when camera distance and final resolution justify it.
- See `my-video/src/graphics/GRAPHICS_WORKSHOP.md` for the adapted workflow and compatibility notes.
- The upstream workshop is a GLSL/WebGL learning harness, not a complete character-animation or production asset library. Do not substitute its sample meshes for a custom rigged hero character.
