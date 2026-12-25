#!/usr/bin/env bash
# Sambung segmen per shot (01.mp4 .. 23.mp4) dan beri suara: bash edit/gabung.sh folder keluaran.mp4
set -euo pipefail
cd "$(dirname "$0")/.."; for i in $(seq -w 1 23); do echo "file '$1/$i.mp4'"; done > "$1/daftar"
ffmpeg -v error -y -f concat -safe 0 -i "$1/daftar" -i edit/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$2"
