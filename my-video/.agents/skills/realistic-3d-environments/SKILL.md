---
name: realistic-3d-environments
description: Build reusable, realistic, texture-rich 3D scenes for any Remotion video using physically based materials, real-world assets, cinematic lighting, and deterministic frame animation.
---

# Realistic 3D Environment Production Skill

Use this skill whenever a script or shot list calls for a real-world location, object, building, vehicle, landscape, street, room, product, nature scene, or cinematic establishing shot. This is a project-wide visual capability, not a one-video preset.

## Visual target

Match the supplied reference's visual language: grounded real-world scale, dense but readable environments, textured surfaces, detailed geometry silhouettes, natural daylight or motivated practical lighting, believable shadows, atmospheric perspective, and a cinematic camera. Prefer photorealistic or high-end archviz quality where the shot and render budget permit. Do not substitute flat color primitives for hero assets.

## Required workflow

1. Read the complete script, shot list, narration timing map, and any reference images before choosing assets.
2. Convert each shot into an environment brief: location type, time of day, weather, camera lens/height/angle, hero objects, background layers, movement, and required continuity.
3. Choose a scene strategy:
   - Real 3D environment / scanned asset for hero shots.
   - Modular kitbash for streets, interiors, towns, industrial areas, and landscapes.
   - Procedural geometry only for repeatable background structure or when no suitable licensed model exists.
   - 2.5D / photographic plates only when the shot does not require parallax or object interaction.
4. Search the approved asset sources. Download only assets with a verified license and keep the asset ID, creator, source URL, license, resolution, and local path in `public/assets/ASSET_CREDITS.json`.
5. Prefer PBR texture sets (base color/albedo, normal, roughness, ambient occlusion, and displacement/height when useful). Never plug a normal or roughness map into the color channel. Set color-space correctly: color maps use sRGB; data maps use linear/no-color-space.
6. Use real-world scale, correct proportions, bevels, rounded edges, layered geometry, varied roughness, subtle imperfections, and non-repeating variation. Avoid primitive-only hero objects, identical repeated trees/buildings, flat untextured roads, and toy-like proportions.
7. Light with an HDRI or physically motivated environment plus a key light, fill/bounce, and contact shadows. Use fog/atmosphere only when appropriate to distance and weather. Avoid blown highlights, crushed blacks, and uniformly bright ambient lighting.
8. Compose with a clear foreground, midground, and background. Use focal length and camera height appropriate to the shot. Use depth of field sparingly and never blur essential explanatory content.
9. Animate deterministically from Remotion's frame number. Do not use wall-clock time, random values without a fixed seed, or non-deterministic render-time simulation. Motion must scrub and render identically at any frame.
10. Render preview frames from beginning, middle, end, and all major camera/scene changes. Inspect them before final render. Fix clipping, z-fighting, texture stretching, floating props, scale mismatch, missing assets, and broken shadows.
11. Final render QA must verify duration, fps, dimensions, no missing textures/models, no console errors, no blank/black frames, and visual quality on a representative frame set.

## Approved asset sources

- Poly Haven: CC0 models, HDRIs, and PBR materials. If using its live API, show a visible “Powered by Poly Haven” credit in the project UI/docs and send a unique User-Agent.
- ambientCG: CC0 PBR materials and HDRIs. Verify the asset's license and retain its source metadata.
- Kenney: use only packs with a license appropriate to the intended use; stylized packs are not a substitute for photoreal hero assets.
- Other sources require an explicit per-asset license review. Never scrape or bundle assets from unclear-license model sites.

## Remotion / Three.js constraints

- Use `@remotion/three` and `ThreeCanvas` for frame-synchronised R3F scenes.
- Drive every animated transform from `useCurrentFrame()` and Remotion interpolation.
- Keep rendering declarative; do not animate with R3F `useFrame()` in Remotion compositions.
- Use `width` and `height` on `ThreeCanvas`.
- For server-side renders, configure Chromium's supported GL backend as documented by Remotion and verify the same settings in API render calls; the CLI config alone may not cover API renders.
- Use instancing/LOD and texture resolution budgets for repeated foliage, street furniture, and distant buildings.
- Keep asset loading deterministic and local for final renders. A network outage must fail clearly or use a documented local fallback; never silently replace a missing hero asset with a cube.

## Default quality profile

- Landscape: 1920x1080 where the render budget supports it; 1280x720 for previews/CI.
- Portrait: 1080x1920.
- Frame rate: match the project sequence, normally 30 fps.
- Hero PBR maps: 2K by default; 4K only for close-up hero surfaces.
- HDRI: 2K–4K for most shots; higher only when justified.
- Shadows: soft but grounded; use contact shadows/AO without excessive dark halos.
- Color: filmic/ACES-like restrained highlight rolloff, natural saturation, consistent white balance.
- No watermark, no unlicensed logo, no accidental text, no visible debug geometry.

## Required output per shot

Produce a shot-specific scene plan, asset manifest, camera plan, lighting plan, motion plan, and QA checklist. If the requested quality cannot be achieved because an asset is missing or a render environment lacks GPU/GL support, report the exact blocker and do not label the shot complete.
