# Reference DNA — reusable Make Explain visual benchmark

This is a transferable visual grammar, not a command to copy the Japanese setting. Every new script must receive its own researched world, cast, props and palette while retaining the following craft rules.

## Format
- Vertical 9:16; reference source is 720x1280 at 30 fps and 47.7667 seconds.
- Target production output remains 1080x1920 at 30 fps.
- Keep faces, hands, props and captions inside phone-safe margins.

## Visual construction
1. Build a complete stylized 3D environment with foreground, middle-ground and background planes; use architecture, set dressing, terrain/vegetation, atmosphere and spatially coherent props.
2. Use designed, bevelled geometry and material-specific texture/roughness. Avoid primitive-only blockouts, flat single-colour surfaces and repetitive identical asset silhouettes.
3. Use layered parallax and motivated camera movement to reveal real depth. The background must remain dimensional in wide, medium and close shots.
4. Use stylized PBR/toon shading, warm/cool contrast, soft fill, directional key light, contact shadows and atmospheric perspective. Reflections must be physically/materially plausible and restrained.
5. Environment style follows the story; do not reuse the Japanese courtyard unless the script calls for it.

## Character construction and acting
1. Characters are flat 2D illustrated performers in the 3D world, with bold ink outlines and designed clothing/silhouettes.
2. Build independent face controls for brows, eyelids, pupils/gaze and mouth shapes. Required expression library: neutral, curious, happy, worried, angry/determined, surprised, speaking.
3. Build articulated head, torso, shoulder, elbow, wrist, hip, knee and ankle poses. No single sprite drawing with only a repeated walk offset as the finished character system.
4. Every action has anticipation → action → follow-through → settle, with weight transfer and secondary motion.
5. Facial expression, gaze, head angle and body gesture must change in response to the actual narration beat. A determined action needs focused eyes/brows, a planted stance and purposeful arm/torso motion; a reveal needs a visible reaction; explanation needs a gaze/gesture toward the relevant prop.
6. Prop interactions must be continuous and physically legible: reach, grip, move/use, release. Hands, prop and target must share a consistent coordinate space.
7. Maintain character identity, costume, proportions and screen direction across cuts. Use distinct secondary character silhouettes and varied reaction timing.
8. Keep feet grounded with contact shadows, perspective scaling, occlusion and correct depth ordering.

## Camera and editing
- Alternate establishing wide, medium action, close reaction and macro/prop insert shots.
- Track or push toward the subject when the narration reveals something; reframe to the prop for demonstrations; return to group context for reactions.
- Use foreground objects as occasional depth frames, not constant clutter.
- Cuts must advance information or reaction. Avoid random camera drift and one unbroken camera move for the entire short.
- Preserve stable horizon and readable screen direction; use controlled easing and settle.

## Typography and graphics
- If captions are requested and approved narration timing exists: bold white sans-serif, thick dark outline/shadow, lower-centre, phrase-synchronous and never covering faces/hands/props.
- Object callouts (arrow, line, highlight) are sparse, purposeful and tied to a specific explanatory beat.
- No watermark, logo, fake studio mark, platform UI or unrequested text.

## Shot-card minimum fields
For each shot record: narration beat; story purpose; world/set details; foreground/midground/background; character identity and continuity; emotional intention; start/end facial expression; eye target; head/torso pose; arm/hand gesture; locomotion/weight shift; prop contact; anticipation/action/follow-through/settle; camera framing/move/easing; lighting/material notes; transition; caption and SFX only when supported by supplied assets/timing.

## Hard rejection criteria
Reject the render if any of the following occurs:
- Background reads as a flat card, empty floor, primitive blockout or toy-like untextured set.
- No meaningful parallax/depth separation or no designed close-up/insert shots.
- Character face stays unchanged through emotional beats, body is stiff, limbs do not articulate, or characters only loop-walk.
- Character floats/slides, prop interaction is faked, hands miss the prop, or the target object does not respond.
- Repeated identical extras, broken silhouettes, clipping, reflection artifacts, unreadable captions or accidental branding.

## Preview review protocol
Review at native 1080x1920: (1) wide environment, (2) medium acting, (3) close facial reaction, (4) prop insert, (5) action/reaction continuity. A successful render command or TypeScript check is not evidence of reference fidelity. Record each criterion as PASS/FAIL with frame/time evidence.
