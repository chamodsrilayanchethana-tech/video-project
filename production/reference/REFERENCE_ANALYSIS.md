# Reference Forensic Analysis — supplied 47.77s video

## Inspection record
- Source: user-supplied `reference-video-1.mp4`.
- Full duration: 47.766667 s; 1,433 frames; 30 fps; 720x1280; 9:16 portrait.
- Audio: AAC stereo, 44.1 kHz. Audio is present; this document does not claim a verified transcript or exact sound-cue transcription.
- Inspection: metadata probe; visual contact sheet sampled every 3 seconds across the complete duration; selected full-resolution frame checks around major action changes; frame-difference scan at 0.5-second intervals. This covers the full timeline but is not a manual frame-by-frame inspection of all 1,433 frames. Time ranges below are approximate scene groups, not asserted edit-frame boundaries.
- No visible watermark or creator/platform logo in sampled frames.

## What the reference actually looks like
The reference is a polished, stylized hybrid animation: a dimensional, richly dressed 3D Japanese village / smithy courtyard with flat 2D cartoon people composited into the 3D world. It is not a plain vector background, not a low-poly greybox, not photorealistic, and not 3D human characters. The 3D set has layered roofs, pagoda, timber buildings, tiled stone paving, bamboo, autumn trees, workshop tools, anvils, fire/forge details, atmospheric sky and visible spatial separation. The characters have bold dark outlines, pale expressive faces, simplified but designed garments, distinct silhouettes and readable facial acting.

## Approximate scene / visual-beat map
| Approx. time | Visual evidence and purpose |
|---|---|
| 0–6 s | Establishing view of the courtyard and pagoda; foreground bamboo/roof edges, middle-ground characters, deep background architecture and autumn trees. The camera moves through the world rather than showing a flat backdrop. |
| 6–13 s | Move into the group / smithy activity. Several characters have distinct silhouettes, costumes and reactions. The active character is larger and more prominent than onlookers. |
| 13–18 s | Medium action framing: samurai-like character raises/uses the sword against bamboo; the pose is determined and physically readable. The sword, hands and target share a clear action space. |
| 18–25 s | Character reaction and explanation beats. Group faces, eye-lines and gestures provide context; shots vary between group and closer framing. |
| 25–33 s | Demonstration and reaction sequence. The camera reframes to show who acts, what object is affected, and how observers respond. |
| 33–40 s | Close / insert views of the blade and bamboo. The environment remains spatially present behind the insert; the graphic arrow/line callout clarifies the cutting direction. |
| 40–47.77 s | Return to broader action / result framing, resolving the demonstration in the same courtyard world. |

## Shot and composition observations
- Frequent changes in scale: wide establishing shots, medium group/action shots, close character reactions, and tight object inserts.
- The main actor is usually the clearest silhouette and occupies a strong central or near-central position; onlookers form a readable supporting row or cluster.
- Foreground bamboo, roof edges and other objects sometimes frame or partially occlude the scene, creating depth.
- Background architecture remains detailed and coherent even when characters are the focus.
- Camera changes are motivated by the narration/action: reveal the world, move toward the actor, show the prop interaction, then isolate the blade detail.
- Lower-centre captions are bold white sans-serif with a thick dark outline/shadow. They are timed to spoken phrases. Do not reuse the wording; reproduce the treatment only when captions are requested and actual narration timing is available.

## Character performance observations
- Faces are not frozen: brows, eyes and mouths change to communicate determination, surprise, curiosity, concern and explanation.
- Body poses support the face: raised sword, forward lean, planted stance, arm extension, looking toward the prop, and turning toward other characters.
- The group reacts as a group but not as identical copies; individuals have different hats, hair, facial hair, garments, heights and silhouettes.
- The hero action includes a clear relationship between hand, sword, bamboo and body weight. The prop is not a detached graphic floating near the character.
- Character artwork is flat 2D with inked contours; it is composited into the 3D space with perspective size, ground contact and shadows.

## Environment, lighting and materials
- Stylized warm/cool palette: warm red/orange/yellow buildings and autumn foliage against a blue sky and cooler shadow tones; green bamboo provides a strong natural accent.
- Surfaces are visually differentiated: roof tiles, timber, plaster, stone paving, metal tools, cloth and foliage do not share one flat material.
- The paving has large tile joints, surface variation and glossy/wet-looking reflections. Those reflections are part of the stylized environment finish, not a generic mirror plane.
- Sunlit key direction, soft ambient fill, cast shadows and atmospheric depth give the scene volume.
- Repeated architecture and foliage are arranged with scale and perspective variation; the world feels populated rather than made from a few isolated primitives.

## Sound / edit evidence limits
Audio stream is confirmed. Exact dialogue, music identity and individual SFX timestamps have not been transcribed in this forensic pass, so no exact audio cue times are asserted. Production must listen to the source and map speech, ambience, impacts and transitions before attempting audio matching.

## Direct comparison with the current rebuild
The existing `ReferenceStyleRebuild.tsx` uses a genuine Three.js scene and a 2D canvas character texture, but the current implementation is still a blockout: many environment elements are simple boxes/cylinders/spheres; house and foliage shapes are repetitive; the hero and supporting characters share a single basic drawing recipe; the face has almost fixed brows/eyes/mouth; limb motion is driven mainly by a small sinusoidal walk offset; arms do not form expressive, articulated acting; there is no proper grip/reach/action/release sequence; and there are no true shot-specific facial reaction poses. Its camera moves, but the world detail and character performance do not yet reach the reference's visual quality. This explains the user's two specific observations: the background does not read as convincingly 3D, and the character animation does not feel emotional.

## Confidence and limitations
This is a visual style and production-grammar analysis of the complete clip. Scene boundaries and shot durations are approximate because a formal edit-decision list has not been extracted. No claim is made about the original software, 3D renderer, character rigging technique, exact lens, exact light intensity or source assets.
