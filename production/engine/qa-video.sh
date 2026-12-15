#!/usr/bin/env bash
set -euo pipefail

INPUT="${1:?Usage: qa-video.sh <input.mp4> <output-directory>}"
OUT="${2:?Usage: qa-video.sh <input.mp4> <output-directory>}"
EXPECTED_WIDTH=1080
EXPECTED_HEIGHT=1920
EXPECTED_FPS=30
REQUIRE_AUDIO="${REQUIRE_AUDIO:-0}"

mkdir -p "$OUT/review-frames" "$OUT/contact-sheets"
test -s "$INPUT"

probe() {
  ffprobe -v error "$@"
}
WIDTH=$(probe -select_streams v:0 -show_entries stream=width -of csv=p=0 "$INPUT")
HEIGHT=$(probe -select_streams v:0 -show_entries stream=height -of csv=p=0 "$INPUT")
FPS=$(probe -select_streams v:0 -show_entries stream=avg_frame_rate -of csv=p=0 "$INPUT")
DURATION=$(probe -show_entries format=duration -of csv=p=0 "$INPUT")
VIDEO_CODEC=$(probe -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$INPUT")
AUDIO_COUNT=$(probe -select_streams a -show_entries stream=index -of csv=p=0 "$INPUT" | sed '/^$/d' | wc -l | tr -d ' ')

if [[ "$WIDTH" != "$EXPECTED_WIDTH" || "$HEIGHT" != "$EXPECTED_HEIGHT" ]]; then
  echo "FAIL: expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${WIDTH}x${HEIGHT}"; exit 1
fi
if [[ "$FPS" != "$EXPECTED_FPS/1" ]]; then
  echo "FAIL: expected 30fps, got $FPS"; exit 1
fi
if [[ "$VIDEO_CODEC" != "h264" ]]; then
  echo "FAIL: expected H.264, got $VIDEO_CODEC"; exit 1
fi
if [[ "$REQUIRE_AUDIO" == "1" && "$AUDIO_COUNT" -lt 1 ]]; then
  echo "FAIL: final render requires an audio stream"; exit 1
fi

# Extract a frame every second so reviewers can inspect the complete timeline.
ffmpeg -hide_banner -loglevel error -y -i "$INPUT" -vf "fps=1,scale=270:-1" -q:v 3 "$OUT/review-frames/frame-%04d.jpg"
# Contact sheets make long videos practical to review on a phone.
ffmpeg -hide_banner -loglevel error -y -i "$INPUT" -vf "fps=1,scale=270:-1,tile=4x4" -frames:v 1 "$OUT/contact-sheets/contact-sheet.jpg"

BLACK_LOG="$OUT/black-detect.txt"
FREEZE_LOG="$OUT/freeze-detect.txt"
SILENCE_LOG="$OUT/silence-detect.txt"
ffmpeg -hide_banner -i "$INPUT" -vf "blackdetect=d=0.5:pix_th=0.10" -an -f null - 2>"$BLACK_LOG" || true
ffmpeg -hide_banner -i "$INPUT" -vf "freezedetect=n=-60dB:d=2" -an -f null - 2>"$FREEZE_LOG" || true
if [[ "$AUDIO_COUNT" -gt 0 ]]; then
  ffmpeg -hide_banner -i "$INPUT" -af "silencedetect=noise=-45dB:d=1" -vn -f null - 2>"$SILENCE_LOG" || true
else
  echo "No audio stream present." > "$SILENCE_LOG"
fi

FRAME_COUNT=$(find "$OUT/review-frames" -maxdepth 1 -type f -name '*.jpg' | wc -l | tr -d ' ')
{
  echo "Make Explain technical and review QA"
  echo "File: $INPUT"
  echo "Duration: $DURATION seconds"
  echo "Video: $VIDEO_CODEC ${WIDTH}x${HEIGHT} $FPS fps"
  echo "Audio streams: $AUDIO_COUNT"
  echo "One-second review frames: $FRAME_COUNT (see review-frames/)"
  echo "Contact sheet: contact-sheets/contact-sheet.jpg"
  echo "Black-frame scan: $BLACK_LOG (review every detected interval)"
  echo "Freeze scan: $FREEZE_LOG (review every detected interval; intentional holds may be valid)"
  echo "Silence scan: $SILENCE_LOG (silence is not automatically an audio defect)"
  echo "Watermark/logo inspection: MANUAL FULL-TIMELINE REVIEW REQUIRED"
  echo "Reference-style match: MANUAL FULL-TIMELINE REVIEW REQUIRED"
  echo "Character continuity, acting, clipping, environment detail, lighting and camera: MANUAL REVIEW REQUIRED"
  echo "Narration/subtitle/SFX sync and final mix: MANUAL REVIEW REQUIRED"
  if [[ "$AUDIO_COUNT" -eq 0 ]]; then
    echo "STATUS: TECHNICAL PREVIEW ONLY — no audio stream."
  else
    echo "STATUS: TECHNICAL CHECKS PASSED — visual/audio approval still requires human review."
  fi
} > "$OUT/report.txt"
cat "$OUT/report.txt"
