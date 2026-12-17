# Reusable urban aerial environment

The `UrbanWorld` scene is a reusable procedural 3D city environment for Remotion compositions. It is designed for non-violent explainers about cities, transport, infrastructure, architecture, geography, and urban development.

## Visual language

- Elevated, forward-facing aerial camera with a slow deterministic push.
- Multi-lane asphalt boulevard, lane markings, sidewalks, moving traffic, street lamps, autumn trees, residential blocks, and a distant skyline.
- Physically based road, pavement, grass, facade, brick, roof-tile, foliage, and bark materials.
- Normal, roughness, and ambient-occlusion maps add surface variation; selected facade and brick sets also include displacement maps.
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

The manifest downloads CC0-1.0 Poly Haven texture sets at 2K resolution for asphalt, pavement, grass, concrete-tile facades, brick walls, clay roof tiles, forest leaves, and pine bark. The downloader records the asset IDs, source URLs, license, file paths, byte sizes, and SHA-256 checksums in `public/assets/ASSET_CREDITS.json`. Binary assets are downloaded by CI into `public/assets` before rendering and are not committed to Git.

## Current scope

This upgrade improves material detail but does not yet turn the scene into a fully photogrammetric city. Buildings, windows, trees, lamps, and vehicles are still procedural geometry; the new PBR maps make their surfaces more detailed. The manifest contains optional glTF models, but this composition does not yet load them. A separate verified model-integration pass can replace selected procedural props with licensed, optimized glTF assets and add LODs without changing the narration/timing pipeline.
