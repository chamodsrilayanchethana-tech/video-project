# Reusable urban aerial environment

The `UrbanWorld` scene is a reusable procedural 3D city environment for Remotion compositions. It is designed for non-violent explainers about cities, transport, infrastructure, architecture, geography, and urban development.

## Visual language

- Elevated, forward-facing aerial camera with a slow deterministic push.
- Multi-lane asphalt boulevard, lane markings, sidewalks, moving traffic, street lamps, autumn trees, residential blocks, and a distant skyline.
- Physically based road, pavement, and grass materials loaded from local assets.
- Atmospheric distance fog, directional sunlight, soft ambient fill, cast shadows, and a restrained cinematic finishing pass.

## Reuse

Import `UrbanWorld` into a new scene and pass the current Remotion frame:

```tsx
import {UrbanWorld} from "../showcases/UrbanAerialShowcase";

// Inside a ThreeCanvas:
<UrbanWorld frame={useCurrentFrame()} />
```

The scene is deterministic: motion is derived from the frame number, so timeline scrubbing and headless rendering remain repeatable. Keep scene-specific titles, narration overlays, and camera framing in the parent composition rather than hard-coding them into the environment.

## Assets and licensing

Road, pavement, and grass texture maps are downloaded by the existing `scripts/download-polyhaven-assets.mjs` workflow from the asset manifest. The manifest currently restricts selected assets to CC0-1.0 and records the source URL and asset ID. The CI job downloads assets into `public/assets` before rendering, so binary texture files do not need to be committed to Git.

## Current scope

This is the first reusable urban environment module, not a complete photoreal city generator. Buildings, windows, trees, lamps, and vehicles are procedural geometry. The existing Poly Haven manifest also contains optional model assets, but this scene does not yet load those models. A later verified pass can add glTF model loading, more facade variation, road markings, pedestrians, and scene-level quality presets without changing the narration/timing pipeline.
