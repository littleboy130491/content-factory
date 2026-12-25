O="${ORCA_CLI_COMMAND:-orca}"; f=$1; shift; $O keypress --page ID_HALAMAN_FLOW --key Escape >/dev/null; echo "== $(basename $f)"; timeout 55 python3 /tmp/flow2.py "$f" "$@"; sleep 2
