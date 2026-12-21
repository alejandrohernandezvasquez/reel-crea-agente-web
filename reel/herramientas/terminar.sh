#!/usr/bin/env bash
# Iguala el volumen a -14 LUFS en dos pasadas, sin tocar la imagen, y verifica el MP4 final.
# Se corre desde studio/ después del render a out/agente-web-bruto.mp4.
set -euo pipefail
IN=${1:-out/agente-web-bruto.mp4}
OUT=${2:-out/agente-web-vertical.mp4}
META="I=-14:TP=-1.5:LRA=11"
medida=$(ffmpeg -hide_banner -i "$IN" -vn -af "loudnorm=$META:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$medida" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
ffmpeg -y -v error -i "$IN" -c:v copy -af "loudnorm=$META:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true" \
  -ar 48000 -c:a aac -b:a 256k -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,pix_fmt,nb_frames -show_entries format=duration,size -of compact "$OUT"
ffmpeg -hide_banner -i "$OUT" -vn -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E 'I:|Peak:|LRA:'
