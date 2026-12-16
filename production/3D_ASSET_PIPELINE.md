# 3D Asset and Model Pipeline

## Asset priority
1. User-owned or properly licensed GLB/GLTF model with suitable topology, materials and rig.
2. Original model authored specifically for the project.
3. Detailed procedural model when the scene does not require complex anatomy.
4. Simple primitives only for blocking, layout tests or intentionally abstract objects—not as final character art.

## Intake checks
For every model, record source/license, dimensions, scale, origin, forward axis, polygon count, UV status, texture maps, material slots, skeleton, animation clips and known limitations. Open the model in a viewer or render test before production use.

## Character preparation
- Confirm body proportions and facial silhouette from front, side and three-quarter views.
- Confirm pivots at shoulder, elbow, wrist, hip, knee, ankle and neck.
- Test neutral pose, walk, turn, reach, sit and key emotional poses.
- Verify clothing and accessories do not intersect the body during motion.
- Keep one canonical character asset and reuse it across shots.

## Texture and shader preparation
- Keep texture paths local to the repository and include them in the asset manifest.
- Prefer PBR maps (base colour, roughness, normal, AO, metallic, height where appropriate).
- Avoid text baked into textures; render text in Remotion overlays.
- Verify colour space for each map and test roughness under key, fill and rim light.

## Missing asset policy
Never use a broken URL, fake placeholder or untracked file. If an asset is missing, report it and either create an original replacement or leave the affected shot blocked. Keep source/license attribution.

## Performance
Use sensible polygon budgets, texture sizes, instancing and LOD where appropriate. Render at target resolution and measure before adding expensive effects.
