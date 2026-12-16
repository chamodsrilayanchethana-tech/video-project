#!/usr/bin/env bash
set -euo pipefail
if [[ $# -ne 2 ]]; then echo "Usage: qa-video.sh <input.mp4> <output-dir>" >&2; exit 2; fi
INPUT="$1"; OUT="$2"; EXPECTED_WIDTH=1080; EXPECTED_HEIGHT=1920; EXPECTED_FPS=30
REQUIRE_AUDIO="${REQUIRE_AUDIO:-0}"
for bin in ffprobe ffmpeg awk; do command -v "$bin" >/dev/null 2>&1 || { echo "Missing required tool: $bin" >&2; exit 2; }; done
test -s "$INPUT" || { echo "Missing or empty MP4: $INPUT" >&2; exit 1; }
mkdir -p "$OUT"
WIDTH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$INPUT")
HEIGHT=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$INPUT")
FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate -of csv=p=0 "$INPUT")
DURATION=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$INPUT")
VIDEO_CODEC=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$INPUT")
AUDIO_COUNT=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$INPUT" | sed '/^$/d' | wc -l | tr -d ' ')
[[ "$WIDTH" == "$EXPECTED_WIDTH" && "$HEIGHT" == "$EXPECTED_HEIGHT" ]] || { echo "FAIL: expected 1080x1920, got ${WIDTH}x${HEIGHT}" >&2; exit 1; }
[[ "$VIDEO_CODEC" == "h264" ]] || { echo "FAIL: expected H.264, got $VIDEO_CODEC" >&2; exit 1; }
awk -v fps="$FPS" 'BEGIN { split(fps,a,"/"); if (a[2]==0 || a[1]/a[2] != 30) exit 1 }' || { echo "FAIL: expected 30fps, got $FPS" >&2; exit 1; }
awk -v d="$DURATION" 'BEGIN { if (d+0 <= 0) exit 1 }' || { echo "FAIL: invalid duration: $DURATION" >&2; exit 1; }
if [[ "$REQUIRE_AUDIO" == "1" && "$AUDIO_COUNT" -lt 1 ]]; then echo "FAIL: narration/audio stream required but none found" >&2; exit 1; fi
for P in 0.10 0.50 0.90; do
 SEC=$(awk -v d="$DURATION" -v p="$P" 'BEGIN { printf "%.3f", d*p }'); LABEL=$(echo "$P" | tr -d '.')
 ffmpeg -hide_banner -loglevel error -y -ss "$SEC" -i "$INPUT" -frames:v 1 -q:v 2 "$OUT/frame-$LABEL.jpg"
 test -s "$OUT/frame-$LABEL.jpg" || { echo "Failed to extract review frame at $P" >&2; exit 1; }
done
BLACK_LOG="$OUT/black-detect.txt"
ffmpeg -hide_banner -i "$INPUT" -vf "blackdetect=d=1.0:pix_th=0.10" -an -f null - 2>"$BLACK_LOG"
{
 echo "Make Explain technical QA"; echo "File: $INPUT"; echo "Duration: $DURATION seconds"
 echo "Video: $VIDEO_CODEC ${WIDTH}x${HEIGHT} $FPS fps"; echo "Audio streams: $AUDIO_COUNT (REQUIRE_AUDIO=$REQUIRE_AUDIO)"
 echo "Review frames: frame-010.jpg, frame-050.jpg, frame-090.jpg"
 echo "Black-frame scan log: $BLACK_LOG (detected intervals require human review)"
 echo "Watermark/logo inspection: MANUAL REVIEW REQUIRED"; echo "Visual quality/continuity: MANUAL REVIEW REQUIRED"
 echo "Narration/SFX sync and mix: MANUAL REVIEW REQUIRED"
} > "$OUT/report.txt"
cat "$OUT/report.txt"
