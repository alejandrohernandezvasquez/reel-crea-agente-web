#!/usr/bin/env bash
# Junta cuadros de out/<carpeta> en hojas de revisión: hojas.sh carpeta "0000 0045" "0120 0185"
cd "out/$1" || exit 1; shift; n=1
for grupo in "$@"; do
  a=(); fl=""; s=""; k=0
  for f in $grupo; do a+=(-i "f$f.png"); fl+="[$k]scale=400:-1[s$k];"; s+="[s$k]"; k=$((k+1)); done
  ffmpeg -y -v error "${a[@]}" -filter_complex "${fl}${s}hstack=inputs=$k" -update 1 "hoja_$n.png" || exit 1
  n=$((n+1))
done
ls hoja_*
