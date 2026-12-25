#!/usr/bin/env bash
# Render tiga bagian bersamaan lalu sambung dan beri suara: bash edit/susun.sh keluaran.mp4
set -euo pipefail
cd "$(dirname "$0")/.."; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
mapfile -t ID < <(python3 -c "import json;[print(s['id']) for s in json.load(open('previz/shots.json'))['shots']]")
N=${#ID[@]}; B=$(( (N+2)/3 )); pids=()
for k in 0 1 2; do uv run -q edit/susun.py "$T/$k.mp4" "${ID[@]:k*B:B}" & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
printf "file '%s'\n" "$T"/{0,1,2}.mp4 > "$T/daftar"
ffmpeg -v error -y -f concat -safe 0 -i "$T/daftar" -i edit/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$1"
