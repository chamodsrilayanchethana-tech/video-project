# Video compositions

Create each new short in its own folder:

```text
src/videos/<video-id>/
  <VideoName>.tsx
  story.ts
  world.ts
  build.ts
  paint.ts
  toon.ts
  cast.ts
  lights.ts
  shade.ts
  ink.ts
  grade.ts
  lensblur.ts
```

Register the composition in `src/Root.tsx` with a unique ID and the correct frame count, fps, width, and height.

Do not copy the bridge demo into this folder until its required public assets are present. The demo loads files from `public/bridge/kenney/*.glb`, but those GLB files are not included in the supplied ZIP. A new short can instead start with a smaller original procedural world and add external assets only when needed.

Keep voice audio, scripts, source notes, and QA reports under the repository's top-level `production/<video-id>/` folder, not inside the Remotion source folder.
