# Asset inventory — Cockroach Fear

| Asset | Current location / source | Format | Known technical details | Role | Status |
|---|---|---|---|---|---|
| Original narration | Previously uploaded as `why_people_fear_cockroaches_2_storyteller.wav`; not present in current repo tree | WAV | Recorded analysis: 66.76 s, mono, 24 kHz, 16-bit PCM | Master audio | Missing from current repo; required before final audio master |
| Captions | Library asset `captions.srt` | SRT | 11 phrase-level entries | Exact narration text and approximate caption windows | Available as source; restore into project assets before final render |
| Reference video | Earlier reviewed file, currently unavailable in working session | MP4 | Previously recorded: 47.77 s, 720×1280, 30 fps, H.264 | Broad visual production benchmark | Original bytes unavailable; prior notes retained in `analysis/reference-dna.md` |
| Production skill | `my-video/.agents/skills/cartoon-3d-short/SKILL.md` | Markdown | Project adapter for 3D toon world + 2D stickman | Mandatory style and workflow rules | Present in repo |
| Remotion skill | `my-video/.agents/skills/remotion-best-practices/` | Markdown | Remotion 4.0.550 guidance | Implementation rules | Present in repo |
| 3D scene source | `my-video/src/videos/cockroach-fear/CockroachFear.tsx` | TypeScript/TSX | Procedural scene; 1080×1920 target; 30 fps; 2003 frames | Picture-only scene composition | Added on PR branch; awaiting cloud validation |
| Storyboard | `production/storyboard/shot-list.md` | Markdown | 11 shots / phrase-level timing | Shot-by-shot plan | Updated |
| Reference DNA | `production/analysis/reference-dna.md` | Markdown | Previously recorded reference observations; no fresh audit | Visual blueprint | Updated with explicit confidence/limitations |
| VO timing | `production/audio/voiceover-timing-map.md` | Markdown | Approximate phrase-level windows | Master timeline | Updated; no word-level alignment claim |
| Sound design | `production/audio/sound-design-map.md` | Markdown | Proposed cues only | Mix plan | Added; no supplied music/SFX assumed |

## Not found / not verified
- No supplied music file or sound-effect library is confirmed in the current repository tree.
- No font asset is currently referenced by the new composition; captions use a system sans-serif fallback.
- No Kenney GLB files are required by the new procedural scene; the bridge template's external model dependencies are not referenced.
