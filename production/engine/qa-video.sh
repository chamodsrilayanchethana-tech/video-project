#!/usr/bin/env bash
set -euo pipefail
INPUT="$1"
OUT="$2"
EXPECTED_WIDTH=1080
EXPECTED_HEIGHT=1920
EXPECTED_FPS=30
mkdir -p "$OUT"
test -s "$INPUT"
WIDTH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$INPUT")
HEIGHT=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$INPUT")
FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate -of csv=p=0 "$INPUT")
DURATION=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$INPUT")
VIDEO_CODEC=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$INPUT")
AUDIO_COUNT=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$INPUT" | wc -l | tr -d ' ')
if [[ "$WIDTH" != "$EXPECTED_WIDTH" || "$HEIGHT" != "$EXPECTED_HEIGHT" ]]; then echo "FAIL: wrong dimensions: " "$WIDTH"x"$HEIGHT"; exit 1; fi
if [[ "$FPS" != "$EXPECTED_FPS/1" ]]; then echo "FAIL: expected 30fps, got $FPS"; exit 1; fi
if [[ "$VIDEO_CODEC" != "h264" ]]; then echo "FAIL: expected H.264, got $VIDEO_CODEC"; exit 1; fi
for P in 0.10 0.50 0.90; do
  SEC=$(awk -v d="$DURATION" -v p="$P" 'BEGIN { printf "%.3f", d*p }')
  LABEL=$(echo "$P" | tr -d '.')
  ffmpeg -hide_banner -loglevel error -y -ss "$SEC" -i "$INPUT" -frames:v 1 -q:v 2 "$OUT/frame-$LABEL.jpg"
done
BLACK_LOG="$OUT/black-detect.txt"
ffmpeg -hide_banner -i "$INPUT" -vf "blackdetect=d=1.0:pix_th=0.10" -an -f null - 2>"$BLACK_LOG" || true
{
 echo "Make Explain technical QA"
 echo "File: $INPUT"
 echo "Duration: $DURATION seconds"
 echo "Video: $VIDEO_CODEC ${WIDTH}x${HEIGHT} $FPS fps"
 echo "Audio streams: $AUDIO_COUNT"
 echo "Review frames: frame-010.jpg, frame-050.jpg, frame-090.jpg"
 echo "Black-frame scan: $BLACK_LOG (review detected intervals; intentional fades may be valid)"
 echo "Watermark/logo inspection: MANUAL REVIEW REQUIRED"
 echo "Visual quality/continuity: MANUAL REVIEW REQUIRED"
 echo "Narration/SFX sync and mix: MANUAL REVIEW REQUIRED"
} > "$OUT/report.txt"
cat "$OUT/report.txt"
