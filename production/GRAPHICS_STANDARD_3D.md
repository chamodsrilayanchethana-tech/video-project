# Premium 3D Graphics Standard — Make Explain

## Art direction
Target premium cinematic stylized realism. The output should feel like a carefully art-directed 3D animated explainer or short-film sequence, not a children's colouring-book illustration. Choose a distinct visual identity for each topic.

## Character model checklist
- Full volumetric mesh, front/side/back readable silhouette.
- Believable skull, jaw, neck, shoulders, rib cage, pelvis and articulated limbs.
- Defined face planes and expressive facial controls; no default dot eyes.
- Detailed hair/clothing/footwear/props with thickness and material response.
- Proper pivot hierarchy or skeletal rig; consistent scale and identity.
- UVs and texture maps inspected at final output resolution.

## Material/shader checklist
- PBR base colour, roughness and metalness tuned per material.
- Normal/AO/roughness maps where appropriate; no generic glossy plastic.
- MeshPhysicalMaterial features (clearcoat, sheen, transmission) only where justified.
- Consistent colour management, tone mapping and exposure.
- Custom shaders documented and tested in Remotion's headless render environment.

## Lighting recipe per scene
1. Key: large soft source, motivated direction and colour temperature.
2. Fill: controlled, lower intensity; preserve dimensional contrast.
3. Rim: separate silhouette from background without an artificial halo.
4. Practical: lamps, windows, screens or environmental sources visible/motivated in scene.
5. Bounce: subtle colour spill from nearby surfaces.
6. Shadows: real shadow maps plus contact grounding; inspect bias and softness.
7. Atmosphere: optional fog/volumetrics only when story and performance justify it.

Record light positions, intensity, colour, shadow settings and exposure in each shot card.

## Camera grammar
Specify lens/FOV, camera position, target, movement, easing, focus and depth-of-field. Use wide/medium/close-up/macro coverage. Camera movement must be motivated by the action or narration, not added as random motion.

## Animation grammar
Use anticipation, clear silhouette, weight, overlap, follow-through and holds. Check foot locking, body balance, facial acting, prop contact, collision and frame-to-frame continuity.

## Environment
Use layered foreground/midground/background, spatial depth, bevelled forms, believable scale, surface detail, atmospheric perspective and purposeful set dressing. Avoid blank planes and primitive boxes as finished art direction.

## Mobile readability
Design at 1080x1920. Keep focal subject clear, preserve safe zones, avoid tiny surface details that disappear on phone screens, and verify text after compositing.

## Render/QC gate
Render selected stills under multiple lighting conditions, then the complete MP4. Check the actual artifact at full size and phone size. No claim of final approval without playback review. No watermark.
