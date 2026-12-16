# Video production instructions

Before creating or modifying any video, always read:
- `.agents/skills/script-to-cinematic-3d/SKILL.md`
- `.agents/skills/realistic-3d-environments/SKILL.md`
- `.agents/skills/remotion-best-practices/SKILL.md`

## Required script-first process

1. Read the entire user script and all supplied references/timing maps.
2. Create ordered narration beats and a shot plan using `.agents/skills/script-to-cinematic-3d/references/shot-plan.schema.json`.
3. Identify every required subject and scene element from the actual script. Do not restrict asset discovery to buildings, vehicles, and trees: include people, clothing, animals, objects, tools, interiors, architecture, nature, science visualizations, terrain, water, sky, particles, surface materials, and any other story-relevant element.
4. Match each shot to suitable licensed 3D models, scanned assets, PBR maps, HDRI, lighting, camera, and motion. Use detailed procedural modeling only where a suitable licensed asset does not exist.
5. Download dependencies and validate checksums, source/license metadata, and all GLTF references before rendering.
6. Render preview frames for each shot and visually inspect them. Fix errors before final rendering.
7. Produce a visual QA report. A successful CI run is technical validation, not proof of photorealistic quality.

## Hard constraints

- The narration order controls visual order; do not show future-story elements early.
- Keep recurring character, prop, geography, lighting, and screen-direction continuity.
- No hero object may silently fall back to a cube or untextured primitive.
- Use local assets for deterministic final renders; do not rely on live network access during rendering.
- Use frame-based deterministic animation only.
- Preserve no-watermark output unless the user explicitly requests otherwise.
- Never claim an asset is downloaded, a scene rendered, or a visual target achieved without checking the actual file/artifact.
