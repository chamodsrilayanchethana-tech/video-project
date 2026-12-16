# Graphics Workshop integration

This folder adapts selected ideas from [ekzhang/graphics-workshop](https://github.com/ekzhang/graphics-workshop) to the existing Remotion 4 + Three.js + React Three Fiber stack.

## Included

- `WorkshopPhysicalMaterial`: keeps Three.js' physical material, direct/ambient lighting, shadow maps and tone mapping, while adding deterministic world-space procedural surface variation. Optional `toon` mode quantizes the lit result for intentional stylized shots.
- `WorkshopTerrain`: creates deterministic layered-noise terrain geometry with computed normals and UVs. No downloaded runtime asset is required.

## Example

```tsx
import {WorkshopTerrain} from "../graphics/WorkshopTerrain";
import {CinematicLighting, ShadowGround} from "../graphics/CinematicLighting";

<ThreeCanvas shadows>
  <CinematicLighting mood="dramatic" />
  <WorkshopTerrain size={28} segments={96} seed={4} />
  <ShadowGround size={50} y={-0.35} />
</ThreeCanvas>
```

For a character or hero prop, use a properly authored and licensed GLB/GLTF with UVs, texture maps, rig and animation clips. The workshop's OBJ-derived JSON meshes are teaching samples, not rigged character assets.

## Compatibility decisions

The upstream workshop uses a small WebGL 1 / GLSL ES 1.00 + regl harness. Its fragment shaders use legacy interfaces such as `varying` and `gl_FragColor`; they are not drop-in Three.js shader files. The concepts have therefore been adapted to Three.js' `MeshPhysicalMaterial.onBeforeCompile` pipeline rather than copied as standalone shaders. The original ray-tracing demo is a learning example; production scenes should use Three.js geometry, physical materials, shadow maps and tested reflection/environment techniques.

## Determinism and performance

The procedural terrain is generated from fixed parameters, not wall-clock time or unseeded randomness. Keep segment counts appropriate to shot size and use instancing for repeated objects. Render representative frames and inspect shadow quality, surface scale and phone-size readability before full export.
