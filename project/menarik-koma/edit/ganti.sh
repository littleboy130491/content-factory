#!/usr/bin/env bash
# Ganti beberapa shot saja tanpa merender semuanya: bash edit/ganti.sh lama.mp4 baru.mp4 14 18
set -euo pipefail
cd "$(dirname "$0")/.."; lama=$1; baru=$2; shift 2; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; pids=()
for s in "$@"; do uv run -q edit/susun.py "$T/$s.mp4" "$s" & pids+=($!); done; for p in "${pids[@]}"; do wait "$p"; done
python3 - "$lama" "$baru" "$T" "$@" <<'P'
import json,subprocess,sys
lama,baru,T,*ids=sys.argv[1:]; d=json.load(open('previz/shots.json')); S=d['shots']; N=round(d['duration']*24)
b=[round(s['start']*24) for s in S]+[N]; inp=['-i',lama]; f=[]; tag=[]; k=0; n=1
for i,s in enumerate(S):
    if s['id'] not in ids: continue
    if b[i]>k: f.append(f'[0:v]trim=start_frame={k}:end_frame={b[i]},setpts=PTS-STARTPTS,fps=24[a{i}]'); tag.append(f'[a{i}]')
    inp+=['-i',f"{T}/{s['id']}.mp4"]; f.append(f'[{n}:v]setpts=PTS-STARTPTS,fps=24[g{i}]'); tag.append(f'[g{i}]'); n+=1; k=b[i+1]
if k<N: f.append(f'[0:v]trim=start_frame={k},setpts=PTS-STARTPTS,fps=24[z]'); tag.append('[z]')
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-i','edit/audio.wav','-filter_complex',';'.join(f)+';'+''.join(tag)+f'concat=n={len(tag)}:v=1[v]','-map','[v]','-map',f'{n}:a','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',baru],check=True)
P
