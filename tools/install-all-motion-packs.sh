#!/usr/bin/env bash
set -euo pipefail

# Installs all 19 official iart-ai motion skill packs into the current agent workspace.
# Run from the repository root. Each pack remains independently maintained upstream.
packs=(
  tiktok-video-skills
  text-message-video-skills
  youtube-video-skills
  ecommerce-video-skills
  ad-video-skills
  data-animation-skills
  explainer-video-skills
  map-animation-skills
  web-animation-skills
  motion-design-skills
  kinetic-typography-skills
  freelance-motion-skills
  webgl-animation-skills
  manim-skills
  generative-illustration-skills
  javascript-animation-skills
  lower-thirds-skills
  b-roll-skills
  talking-head-skills
)

for pack in "${packs[@]}"; do
  echo "Installing iart-ai/${pack}"
  npx skills add "iart-ai/${pack}"
done

echo "Installed all ${#packs[@]} official motion skill packs."
