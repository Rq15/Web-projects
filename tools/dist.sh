#!/bin/sh
# Baut den Ordner dist/ mit genau den Dateien, die online gehen.
# Entwürfe (entwuerfe/) und Werkzeuge bleiben draußen.
# Cloudflare Pages: Build-Befehl "sh tools/dist.sh", Ausgabeordner "dist".
set -e
cd "$(dirname "$0")/.."
node tools/build.mjs
rm -rf dist
mkdir -p dist
cp ./*.html robots.txt sitemap.xml _headers dist/
cp -R assets css js media dist/
rm -f dist/kampagne-vorlage.html
# Cloudflare Pages nimmt keine Datei über 25 MiB an
big=$(find dist -type f -size +25M)
if [ -n "$big" ]; then echo "Zu groß für Cloudflare Pages:"; echo "$big"; exit 1; fi
echo "dist/ fertig: $(find dist -type f | wc -l) Dateien, $(du -sh dist | cut -f1)"
