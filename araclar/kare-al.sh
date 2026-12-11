#!/usr/bin/env bash
# Real product frames for the site, without ever touching the screen.
#
# The app can draw its own window (--ekran-png) and its own WebView2 page (-sayfa.png). We run it
# against a scratch profile with TERN_VERI_KOKU, so the visitor profile on this machine is never
# used, and we paste the page capture into the window capture. A screen copy would catch whatever
# window happens to be in front, which on a busy machine is the wrong one.
#
#   bash araclar/kare-al.sh "D:/Projelerim/Poyraz/src/Tern/bin/Release/net8.0-windows/Tern.exe"
#
# Frames land in _kare/ next to the repository: yeni (new tab), makale (a real page) and ayarlar
# (Settings, Privacy), light and dark, English and Turkish. Convert the -kare.png files to WebP at
# 1180 px wide and drop them into assets/img/<lang>/.
set -u
EXE=${1:?usage: bash araclar/kare-al.sh <path to Tern.exe>}
KOK=$(cd "$(dirname "$0")/.." && pwd)
OUT="$KOK/../_tmp_sumru-kare"
mkdir -p "$OUT/kok/Tern"
WIN_OUT=$(cygpath -w "$OUT" 2>/dev/null || echo "$OUT")
WIN_KOK=$(cygpath -w "$OUT/kok" 2>/dev/null || echo "$OUT/kok")
printf '   \n' > "$OUT/yeni-sekme.txt"

calistir() { # dil tema ad ek argümanlar...
  local dil=$1 tema=$2 ad=$3; shift 3
  printf '{"uiLanguage":"%s","theme":"%s"}\n' "$dil" "$tema" > "$OUT/kok/Tern/settings.json"
  rm -f "$OUT/$ad.png" "$OUT/$ad-sayfa.png"
  TERN_VERI_KOKU="$WIN_KOK" "$EXE" --cikti "$WIN_OUT\\$ad.json" --ekran-png "$WIN_OUT\\$ad.png" "$@" > "$OUT/$ad.log" 2>&1
  python "$KOK/araclar/kare-birlestir.py" "$OUT" "$ad"
}

YENI="$WIN_OUT\\yeni-sekme.txt"
calistir en light en-yeni --sekmeler "$YENI"
calistir en dark  en-yeni-koyu --sekmeler "$YENI"
calistir tr light tr-yeni --sekmeler "$YENI"
calistir tr dark  tr-yeni-koyu --sekmeler "$YENI"
calistir en dark  en-ayarlar --sekmeler "$YENI" --panel Ayarlar --ayarlar-bolum Gizlilik
calistir tr dark  tr-ayarlar --sekmeler "$YENI" --panel Ayarlar --ayarlar-bolum Gizlilik
echo "frames in $OUT"
