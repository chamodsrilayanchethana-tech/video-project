#!/usr/bin/env bash
set -euo pipefail

# Forensic reference-video intake. This tool extracts evidence; it does not
# claim to understand style automatically. A human must review the contact sheets.
INPUT="${1:-}"
OUT="${2:-production/analysis/reference-video}"
if [[ -z "$INPUT" || ! -f "$INPUT" ]]; then
  echo "Usage: $0 path/to/reference.mp4 [output-directory]" >&2
  exit 2
fi
for bin in ffmpeg ffprobe; do
  command -v "$bin" >/dev/null 2>&1 || { echo "Missing required tool: $bin" >&2; exit 3; }
done

mkdir -p "$OUT/frames-1fps" "$OUT/scene-changes"
INPUT_ABS="$(cd "$(dirname "$INPUT")" && pwd)/$(basename "$INPUT")"
OUT_ABS="$(mkdir -p "$OUT" && cd "$OUT" && pwd)"

ffprobe -v error -show_streams -show_format -of json "$INPUT_ABS" > "$OUT_ABS/ffprobe.json"

DURATION="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$INPUT_ABS")"
VIDEO_STREAM="$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt -of default=noprint_wrappers=1 "$INPUT_ABS")"
AUDIO_COUNT="$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$INPUT_ABS" | sed '/^$/d' | wc -l | tr -d ' ')"

# One frame per second provides a broad overview. Scene-change extraction
# captures cuts and large visual transitions between those samples.
ffmpeg -hide_banner -loglevel error -i "$INPUT_ABS" -vf "fps=1,scale=640:-1:flags=lanczos" "$OUT_ABS/frames-1fps/frame-%05d.jpg" -y
ffmpeg -hide_banner -loglevel error -i "$INPUT_ABS" -vf "select='gt(scene,0.28)',scale=960:-1:flags=lanczos" -fps_mode vfr "$OUT_ABS/scene-changes/scene-%04d.jpg" -y

FRAME_COUNT="$(find "$OUT_ABS/frames-1fps" -maxdepth 1 -type f -name '*.jpg' | wc -l | tr -d ' ')"
SCENE_COUNT="$(find "$OUT_ABS/scene-changes" -maxdepth 1 -type f -name '*.jpg' | wc -l | tr -d ' ')"

if [[ "$FRAME_COUNT" -gt 0 ]]; then
  ffmpeg -hide_banner -loglevel error -pattern_type glob -i "$OUT_ABS/frames-1fps/*.jpg" -vf "tile=4x4" -frames:v 1 "$OUT_ABS/contact-sheet-1fps.jpg" -y
fi
if [[ "$SCENE_COUNT" -gt 0 ]]; then
  ffmpeg -hide_banner -loglevel error -pattern_type glob -i "$OUT_ABS/scene-changes/*.jpg" -vf "tile=3x3" -frames:v 1 "$OUT_ABS/contact-sheet-scenes.jpg" -y
fi

cat > "$OUT_ABS/analysis-checklist.md" <<EOF
# Reference video intake

- Source: $INPUT_ABS
- Duration (seconds): $DURATION
- Video stream:
```
$VIDEO_STREAM
```
- Audio stream count: $AUDIO_COUNT
- One-frame-per-second samples: $FRAME_COUNT
- Detected scene-change samples (threshold 0.28): $SCENE_COUNT

## Required human review
- [ ] Watch the complete source video with audio from beginning to end.
- [ ] Review contact-sheet-1fps.jpg and contact-sheet-scenes.jpg.
- [ ] Inspect representative frames at full resolution, including every major scene.
- [ ] Record visual style, character design, geometry/detail level, materials, lighting, colour, depth and environment.
- [ ] Record shot sizes, camera movement, edit rhythm, transitions and animation timing.
- [ ] Record sound design, narration/music balance and any on-screen typography.
- [ ] Separate observed facts from interpretation; do not infer unseen details.
- [ ] Create a timestamped shot list before implementing the remake.

## Important
Scene detection is a sampling aid, not a substitute for watching the entire video.
The script does not generate a style description or certify visual similarity.
Do not approve a production render until the completed shot list and style bible
have been reviewed against the source.
EOF

echo "Reference intake complete: $OUT_ABS"
echo "Review: $OUT_ABS/analysis-checklist.md"
