# Rigged hero character asset pipeline

## Why this is required

The existing `PremiumCharacter.tsx` is a procedural placeholder built from spheres and capsules. Better lights cannot turn that geometry into a high-quality cinematic human character. Close-up shots must use an authored, textured, rigged GLB/GLTF actor.

## Runtime integration

`src/graphics/RiggedGLBCharacter.tsx` loads a local GLB with Three.js' GLTFLoader and evaluates its animation mixer at the exact Remotion frame. This supports deterministic rendering even when frames are rendered out of order.

Expected asset location:

```text
my-video/public/models/hero-character.glb
```

The loader intentionally has no fallback to the old procedural actor. Missing assets should fail the render instead of silently producing a lower-quality result.

## Candidate asset and license review

A possible CC0 candidate is Innerscene's "Run - Harper 3D Person, Animated". Its listing describes a skinned character, rig, and one looping animation, and states CC0 / public-domain dedication:

https://www.innerscene.com/tools/library/3d-parts/run-harper-3d-person-animated-a726b25c

This is a candidate only, not yet vendored or approved in this repository. The source file must be downloaded, inspected in a 3D viewer, checked for animation/material quality, and added with its license/manifest before it can be used in a final render.

## Release gate

Do not mark the character upgrade complete until all of these are true:

- The GLB exists at the expected local path and is committed to the project.
- The GLB license and source manifest are stored alongside it.
- The model has a usable skeleton and at least one animation clip, or a separately authored animation plan.
- A dedicated composition renders front, three-quarter, profile, and close-up frames.
- Those frames are visually inspected for anatomy, materials, deformation, shadows, and camera framing.
- The final production composition uses the GLB actor, not `PremiumCharacter`.

The original narration WAV is a separate required input for a narrated final video. Its absence must remain a visible release blocker.
