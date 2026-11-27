#!/usr/bin/env bash
# Kullanım: bash shot.sh "<sorgu>" <çıktı.png> [genişlik] [yükseklik] [şeffaf:1/0]
# Örnek:   bash shot.sh "poz=08-kutlama" maskot/08-kutlama.png 1024 1024 1
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
Q="$1"; OUT="$2"; W="${3:-1024}"; H="${4:-1024}"; T="${5:-1}"
OUTWIN="$(cygpath -w "$(cd "$(dirname "$OUT")" && pwd)")\\$(basename "$OUT")"
URL="file:///$(cygpath -m "$DIR")/pozlar.html?$Q"
URL="${URL// /%20}"
BG=""; [ "$T" = "1" ] && BG="--default-background-color=00000000"
"$CH" --headless=new --disable-gpu --hide-scrollbars $BG --window-size=$W,$H --screenshot="$OUTWIN" "$URL" >/dev/null 2>&1
echo "$OUT"
