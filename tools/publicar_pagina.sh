#!/bin/bash
# Publica la app en la página de Gonzalo: https://gpereira-ucip.github.io/picu-pocket/ (GitHub Pages sale de la rama main).
# Uso (desde la raíz del repo, en la rama de trabajo, con arucip.html ya generado y las pruebas en «Todo bien»):
#   bash tools/publicar_pagina.sh
# Copia a main solo los archivos de la app (index.html, sw.js, manifest, íconos, css/, js/, assets/, arucip.html).
# No toca nada más de main (por ejemplo, la carpeta vieja carga-mental/).
set -e
cd "$(dirname "$0")/.."
SRC=$(pwd); REV=$(git rev-parse --short HEAD); VER=$(grep -o 'VER="[^"]*"' index.html | head -1 | cut -d'"' -f2)
D=$(mktemp -d)
git fetch -q --depth 20 origin main
git worktree add -q --detach "$D" origin/main
cp index.html sw.js manifest.webmanifest apple-touch-icon.png icon-*.png arucip.html "$D"/
rm -rf "$D/css" "$D/js" "$D/assets"; mkdir "$D/assets"
cp -r css js "$D"/; cp assets/*.* "$D/assets/"; touch "$D/.nojekyll"
cd "$D"; git add -A
if git diff --cached --quiet; then echo "La página ya tenía esta versión"; else
  git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Publicar Arucip v$VER en la página (desde $REV)"
  git -c push.negotiate=true push -q origin HEAD:main
  echo "Publicada Arucip v$VER en https://gpereira-ucip.github.io/picu-pocket/"
fi
cd "$SRC"; git worktree remove --force "$D"
