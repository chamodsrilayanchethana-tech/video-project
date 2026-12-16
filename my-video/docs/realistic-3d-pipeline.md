# Reference-grade realistic 3D production pipeline

This pipeline upgrades the visual system for future videos, not only the road-traffic sample.

## Target look

Use the supplied architectural road reference as the quality target: real-world scale, detailed buildings and vegetation, believable vehicles, layered city/landscape depth, textured asphalt and paving, natural light, grounded shadows, atmospheric distance, and composed cinematic camera work.

The current `RoadTraffic15Second` sample is an early stylized 3D proof of motion and composition. It is not the final photorealism benchmark. Future scenes should use the realistic environment skill and licensed PBR assets rather than copying its primitive geometry.

## Project components

- `.agents/skills/realistic-3d-environments/SKILL.md`: reusable production instructions for every future video.
- `.agents/skills/realistic-3d-environments/references/asset-sources-and-licenses.md`: approved sources and licensing rules.
- `.agents/skills/realistic-3d-environments/assets/asset-manifest.example.json`: starter list of asphalt, pavement, and grass textures.
- `scripts/download-polyhaven-assets.mjs`: downloads selected assets from the public Poly Haven API, validates the download host and file-size budget, and writes a local credits/checksum manifest.
- `src/graphics/PbrMaterial.tsx`: shared PBR material interface for all R3F scenes.

## Download assets

Run from `my-video/`:

```bash
node scripts/download-polyhaven-assets.mjs
```

Download only selected manifest assets:

```bash
node scripts/download-polyhaven-assets.mjs asphalt_02 concrete_pavement
```

The downloader stores files under `public/assets/polyhaven/` and creates `public/assets/ASSET_CREDITS.json`. The Poly Haven API is free and keyless, but requires a unique User-Agent and visible “Powered by Poly Haven” acknowledgement when integrating the live API. Asset files are CC0; preserve the source and license metadata anyway.

The repository's CI runner may have internet access even when a phone-side development environment does not. If a local download fails due to DNS/network restrictions, use the dedicated asset-pack workflow artifact rather than silently skipping the assets.

## How every new video should use this

1. Read script + narration timing + reference images.
2. Build a shot list with a visual target for each shot.
3. Label each shot as environment, hero prop, character, map, motion graphic, or mixed.
4. Use 3D hero assets and PBR materials for real-world scenes; use procedural geometry for layout, repetition, and distant filler only.
5. Use a shared camera and lighting profile, but customize lens, camera height, time of day, and weather per shot.
6. Keep all motion deterministic from Remotion frames.
7. Render low-resolution contact sheets, inspect them, and fix asset/lighting/camera issues before final render.
8. Run final render + duration + dimensions + frame-integrity checks.

## Render and asset budgets

- Hero surfaces: 2K PBR maps by default; 4K for close-ups only.
- Distant background surfaces: 1K–2K.
- HDRI: 2K–4K by default.
- Use instancing for foliage and repeated props.
- Use LODs or simplified distant silhouettes for large city scenes.
- Never include source 8K/16K maps in a final browser bundle without a clear need.
- Never use a low-resolution thumbnail as a production texture.

## Quality gates

A video must not be marked complete unless:
- all required asset files exist locally;
- every asset has a recorded source, license, and checksum;
- no missing texture/model warnings occur;
- the camera shows readable foreground, midground, and background;
- hero objects are not primitive placeholders;
- shadows and reflections are grounded and plausible;
- no black/blank frames or missing render frames exist;
- duration, frame rate, and dimensions match the requested output;
- a human visual inspection of representative frames has been completed.
