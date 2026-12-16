# Claude production task — use this for each new script

Read the complete script at production/input/script.md and the connected cartoon-3d-short skill. Treat the supplied reference video strictly as a visual-quality grammar reference, not as a setting/template.

Build the complete video package, not a proposal:
- Interpret the entire narration and establish facts, era, place, mood and story beats.
- Run the script-to-blueprint compiler and replace every generic field with concrete decisions.
- Design a unique fully 3D world and flat 2D illustrated characters that fit this script. Animate the 2D characters with articulated limbs, expressions, walk cycles and prop interaction; do not convert them into 3D models or leave them as static cut-outs.
- Build shot-by-shot scenes, camera, character animation, lighting, materials, transitions and prop continuity synchronized to narration.
- Include approved narration, word/phrase timing, original/licensed music and scene-specific SFX when source files are supplied.
- Create an asset manifest with file path and license/origin for every asset. Verify every path and load.
- Register the final Remotion composition and keep the project compiling.
- Run the strict blueprint validator, TypeScript, composition discovery and cloud render.
- Run the video QA script, inspect its frames, and record a real visual/audio QA report.
- Remove all watermark, creator mark, platform logo and unsolicited text overlays from the authored composition. Do not add them elsewhere in post.
- Fix every discovered error and rerun the affected tests.

Do not say complete while any shot is generic, asset is missing, test is failing, render is unverified, or visual/audio QA is unfinished. Report only verified results and remaining blockers.
