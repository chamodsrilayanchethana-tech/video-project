# Rigged hero character asset pipeline

## Why this is required

The existing `PremiumCharacter.tsx` is a procedural placeholder built from spheres and capsules. Better lights cannot turn that geometry into a high-quality cinematic human character. Close-up shots must use an authored, textured, rigged GLB/GLTF actor.

## Runtime integration

`src/graphics/RiggedGLBCharacter.tsx` loads a local GLB with Three.js' GLTFLoader and evaluates its animation mixer at the exact Remotion frame. This supports deterministic rendering even when frames are rendered out of order.

Default runtime asset URL (pinned version):

```text
https://tevy.dev/models/casual-walker/v1/lod0.glb
```

The model is CC0 1.0, 27,997 triangles, with a 56-bone humanoid skeleton and four looping clips (idle, look-around, walk, wave). The pinned URL is used so the asset version does not silently change. The renderer still accepts an explicit `src` override for a locally bundled asset when one is supplied.

The loader intentionally has no fallback to the old procedural actor. Missing assets should fail the render instead of silently producing a lower-quality result.

## Candidate asset and license review

The selected default is Tevy's Casual Walker, a pinned CC0 1.0 GLB. Its published metadata lists 27,997 triangles, 56 humanoid bones, four looping animations, and a 1.7 MB LOD0 file. Source and license:

https://tevy.dev/models/casual-walker

Pinned binary:

https://tevy.dev/models/casual-walker/v1/lod0.glb

The asset is loaded directly from its public HTTPS URL; it is not vendored into Git. A production render therefore depends on that host being reachable and serving the pinned file with browser-compatible CORS headers. For fully offline/reproducible production, download and vendor the same GLB and change the `src` to `/models/hero-character.glb`.

## Release gate

Do not mark the character upgrade complete until all of these are true:

- The pinned GLB URL is reachable from the rendering environment, or the GLB is vendored at `my-video/public/models/hero-character.glb`.
- The CC0 license and source manifest are stored in this document.
- The model has a usable skeleton and at least one animation clip, or a separately authored animation plan.
- A dedicated composition renders front, three-quarter, profile, and close-up frames.
- Those frames are visually inspected for anatomy, materials, deformation, shadows, and camera framing.
- The final production composition uses the GLB actor, not `PremiumCharacter`.

The original narration WAV is a separate required input for a narrated final video. Its absence must remain a visible release blocker. The remote GLB must be exercised by dedicated front, side, three-quarter, and close-up still renders before the character integration can be marked verified.
