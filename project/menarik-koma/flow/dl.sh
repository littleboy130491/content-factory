O="${ORCA_CLI_COMMAND:-orca}"; P=ID_HALAMAN_FLOW; mkdir -p /tmp/draf
i=$1; out=/tmp/draf/$2.mp4; rm -f $out
X=$($O eval --page $P --expression "(()=>{const g=[...document.querySelectorAll('[role=group]')][$i];g.scrollIntoView({block:'center'});const r=g.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2].join(',')})()" | grep -oE '[0-9.]+,[0-9.]+' | head -1)
$O mouse move --page $P --x 5 --y 5 >/dev/null; $O mouse move --page $P --x ${X%,*} --y ${X#*,} >/dev/null; sleep 1.2
R=$($O snapshot --page $P | awk -v n=$i '/- group "/ && !/Media filters/{k++} k==n && /button "Download" /{print;exit}' | grep -o 'ref=e[0-9]*' | cut -d= -f2)
$O download --page $P --selector @$R --path $out 2>&1 | head -2; ls -la $out; ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration -of csv=p=0 $out | tr '\n' ' '; echo
