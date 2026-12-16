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


## Three.js Clock deprecation note

The current stable `@react-three/fiber` v9 line may instantiate `THREE.Clock` internally. Three.js deprecated `Clock` in r183 in favor of `Timer`; this warning is upstream of our scene components, not from a direct `new Clock()` call in this project. We keep the stable v9 renderer for the existing Remotion/WebGL workflow rather than adopting the v10 beta during production validation. Revisit this once v10 is stable and the Remotion/Three.js integration has been verified against its WebGPU/WebGL changes.


## GPU shader overlay

- `ShaderOverlay.tsx` adds a camera-attached fragment-shader layer using Three.js `ShaderMaterial`.
- Presets: `cinematic` (subtle vignette and animated film grain) and `crt` (adds scanline modulation).
- The overlay is deterministic from the Remotion frame and can be disabled by omitting the component or setting its intensity to 0.
- This is an independent implementation inspired by ShaderGlass's GPU-overlay workflow. No ShaderGlass source code or bundled RetroArch shaders are copied. ShaderGlass itself is a separate Windows/Wine desktop-capture app using DirectX 11; this module applies effects only to the Remotion scene output.
