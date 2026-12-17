---
name: script-to-cinematic-3d
description: Convert any supplied video script into a shot-by-shot, semantically accurate, realistic 3D/2.5D production plan with matched assets, PBR materials, HDRI lighting, cameras, motion, and QA.
---

# Script-to-Cinematic 3D Production

Use this skill for every new video script unless the user explicitly requests another visual style. This is a project-wide production workflow, not a preset tied to one sample video.

## Non-negotiable rule

The script is the source of truth. Every shot must depict the exact narration moment it belongs to. Never choose an asset only because it is available. Never add a future event, object, person, location, costume, symbol, or visual metaphor before the narration introduces it. If a detail is unknown, use a neutral historically/technically plausible choice and mark the assumption in the shot plan.

## Stage 1 — Understand the whole script

1. Read the complete script, all narration lines, supplied references, and timing information before planning visuals.
2. Split the narration into ordered visual beats. Preserve the original narration text and exact sequence.
3. For every beat, identify:
   - subject and action;
   - location and environment;
   - time period, time of day, weather, and geographic/cultural context when stated;
   - hero objects, secondary props, people/characters, clothing, vehicles, architecture, and background elements;
   - emotional tone and intended viewer understanding;
   - continuity links to earlier/later shots;
   - what must not appear yet.
4. Distinguish literal visuals from explanatory diagrams, reconstructions, and metaphorical visuals. Label each choice.

## Stage 2 — Build a scene plan before rendering

Create one structured shot-plan record per narration beat. Include:
- stable shot ID and narration line ID;
- narration text and estimated/known frame range;
- visual intent and factual grounding;
- scene category (interior, exterior, landscape, city, historical reconstruction, science visualization, product, abstract, etc.);
- foreground, midground, background;
- hero assets and supporting assets;
- required 3D models, geometry, PBR material sets, decals, particles, vegetation, and props;
- HDRI/environment choice and key/fill/rim/practical lights;
- camera position, lens/FOV, movement, framing, focus target, and depth of field;
- character/object animation and deterministic frame-based motion;
- continuity requirements;
- asset/license status and missing-asset fallback;
- preview-frame and final QA checks.

Do not start final rendering while a hero asset, important shot fact, or continuity decision remains unresolved.

## Stage 3 — Semantic asset discovery

Search the approved asset catalogs using the actual shot brief, not a fixed category checklist. Search for all visual classes required by the script, including but not limited to:
- architecture, interiors, rooms, streets, bridges, terrain, landscapes, sky and water;
- people, clothing, hair, faces, animals and creatures;
- vehicles, machinery, tools, furniture, electronics and products;
- food, plants, trees, flowers, rocks, buildings, infrastructure and small props;
- scientific objects, microscopic structures, planets, spacecraft, historical artifacts and diagrams;
- surface materials, decals, signage, typography, particles and atmospheric effects.

Use real scanned or carefully modelled assets for hero subjects when suitable assets exist. Use modular kits for large environments. Use procedural geometry for flexible set dressing, motion paths, repeated structures, and assets that do not exist in the approved libraries. Procedural assets must have believable proportions, bevels, layered detail, UVs/materials, and physically plausible shading; they must not look like placeholder cubes.

## Stage 4 — Match materials and lighting to the scene

Choose PBR maps according to the actual material: base color/albedo, normal, roughness, metallic, ambient occlusion, opacity, and height/displacement where useful. Use sRGB only for color maps and linear/no-color-space for data maps. Choose HDRI by location, time of day, weather, and light direction. Combine environment lighting with motivated key/fill/rim/practical lights. Set exposure, white balance, shadow softness, atmospheric perspective, reflections, and color management to suit the scene.

Do not put one HDRI or one material preset on every shot. Maintain continuity within a scene and change it when the script changes location, time, or mood.

## Stage 5 — Asset licensing and download

- Prefer project-approved CC0 assets from Poly Haven and ambientCG.
- For other sources, verify the exact asset's license, download permissions, attribution, redistribution conditions, and intended use before downloading.
- Never scrape login-only or unclear-license assets.
- Keep source page, asset ID, creator, license identifier, license evidence, file list, resolution, byte size, and SHA-256 in `public/assets/ASSET_CREDITS.json`.
- Download only assets actually needed for the script; do not bulk mirror entire libraries.
- Keep production assets local so final renders do not depend on a live network.
- Fail loudly if a required hero asset is missing. A missing model must not silently become a cube or flat color.

## Stage 6 — Build and animate

Use Remotion frame numbers as the only animation clock. Every moving object, camera, particle system, and transition must be deterministic and seekable at any frame. Use GLTF/GLB models where available, instancing/LODs for repeated objects, and optimized texture sizes. Maintain consistent character identity, object scale, scene geography, lighting direction, and screen direction across connected shots.

Use 3D when it materially improves the shot. Use 2.5D photographic plates or clean diagrams only when they better serve the script and do not require interactive parallax. Do not force every topic into the same visual treatment.

## Stage 7 — Review before final render

Render preview frames at the start, middle, end, and every major shot change. Inspect actual images, not just a successful process exit. Check:
- narration-to-image synchronization and no premature/future visuals;
- correct subject, period, location, props, and continuity;
- realistic scale, geometry, texture detail, reflections, lighting, shadows, atmosphere, and camera composition;
- no missing models/textures, broken UVs, black/blank frames, clipping, z-fighting, floating objects, or placeholder hero geometry;
- no accidental watermark, unlicensed brand/logo, or unwanted text;
- render duration, fps, dimensions, audio sync, and final encode integrity.

If a shot misses the visual target, fix and rerender it. A green CI result proves technical checks only; visual quality must be reviewed separately.

## Deliverables

For each script, create:
1. `SCRIPT_BREAKDOWN.md` — ordered narration beats and visual intent.
2. `SHOT_PLAN.json` — complete structured shot plan.
3. `ASSET_REQUIREMENTS.md` — exact required assets, source, license, download status, and blockers.
4. `SCENE_BUILD_REPORT.md` — per-shot scene implementation and continuity notes.
5. `VISUAL_QA_REPORT.md` — preview-frame review, defects, fixes, and final verdict.

Do not call the video complete while any required shot, asset, render, or visual QA item is pending.
