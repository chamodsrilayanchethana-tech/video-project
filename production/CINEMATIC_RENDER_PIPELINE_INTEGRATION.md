# Cinematic Render Pipeline Integration

This project keeps Remotion + Three.js as the production renderer. The three referenced repositories are used as design references, not copied as runtime dependencies.

## Adopted ideas

- **StratusGFX (MPL-2.0):** physically based material response, scene-linear lighting, soft shadowing, atmospheric depth, and a filmic display transform. The implementation here uses Three.js `MeshPhysicalMaterial`, the existing procedural material shader, a deterministic lighting rig, ACES tone mapping, and sRGB output.
- **MPC Video Renderer / VideoRenderer (GPL-3.0):** video-output discipline such as explicit display color-space handling, SDR output consistency, and quality checks. It is a Windows DirectShow playback renderer, not a scene renderer; its GPL source is not copied or linked into this project.
- **Revideo (MIT):** TypeScript-authored deterministic scenes, headless rendering, preview/render parity, and frame-accurate media timing. These concepts are already provided by the Remotion composition model, so this project does not introduce a second competing render engine.

## Pipeline stages

1. Remotion evaluates the composition at an exact frame.
2. React Three Fiber / Three.js builds the 3D scene and evaluates deterministic motion.
3. `CinematicColorManagement` applies ACES filmic tone mapping, sRGB output encoding, and PCF soft shadows.
4. `CinematicFinish` adds a restrained vignette, fine grain, and letterbox finish as a separate 2D layer.
5. Remotion encodes the frame sequence; FFmpeg validates the exported MP4 and its duration.

## Output target

The current automated sample is SDR H.264 MP4 at 1280x720, 30 fps. This is not an HDR10/HLG mastering pipeline. HDR export must only be enabled after a separate 10-bit encode, metadata, and display-validation workflow exists.

## Licensing boundary

No source files, shaders, or binaries are copied from the three reference repositories. Their ideas are independently implemented with the project's existing Three.js and Remotion dependencies. Reference licenses: StratusGFX MPL-2.0, MPC Video Renderer GPL-3.0, Revideo MIT.
