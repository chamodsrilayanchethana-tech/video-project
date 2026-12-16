# Reusable 3D graphics modules

Import these modules inside a `ThreeCanvas` scene.

```tsx
import {CinematicLighting, ShadowGround} from "../../graphics/CinematicLighting";
import {PremiumCharacter} from "../../graphics/PremiumCharacter";

<ThreeCanvas shadows>
  <CinematicLighting mood="dramatic" />
  <ShadowGround color="#383a42" />
  <PremiumCharacter frame={frame} motion="walk" emotion="concerned" />
</ThreeCanvas>
```

- `CinematicLighting` provides a key/fill/rim/practical-light starting rig with shadow-map settings.
- `ShadowGround` receives shadows and gives characters a grounding surface.
- `PremiumCharacter` is a volumetric procedural actor base with articulated limbs and frame-deterministic idle/walk/run motion.
- Treat this actor as a reusable blocking/medium-shot base. For hero close-ups, use a properly modeled and rigged GLB/GLTF with detailed face, hair, clothing, UVs and animation clips.
- The canvas must enable shadows. Inspect shadow acne, detached shadows and contact at feet in the actual render.
- These are starting modules, not a claim that one procedural rig is a finished photorealistic human model.


## Graphics Workshop integration

- `WorkshopPhysicalMaterial.tsx`: PBR surface with deterministic procedural detail and optional toon lighting.
- `WorkshopTerrain.tsx`: procedural terrain geometry for environments.
- Full usage and compatibility notes: `GRAPHICS_WORKSHOP.md`.
