#!/usr/bin/env bash
# Downloads a talk from ted.com (official stream, best quality) as public/speeches/<id>.mp4
#   npm run fetch-ted -- 07-running-on-empty https://www.ted.com/talks/arianna_huffington_how_to_succeed_get_more_sleep
set -euo pipefail
id="$1"; url="$2"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
page="$(curl -sL --max-time 30 "$url")"
master="$(printf '%s' "$page" | grep -oE 'https://hls\.ted\.com/project_masters/[0-9]+/manifest\.m3u8' | head -1)"
[ -n "$master" ] || { echo "No TED stream found on $url" >&2; exit 1; }
base="${master%/manifest.m3u8}"
m="$(curl -s --max-time 30 "$master")"
# Highest-bandwidth video variant, and the "high" audio rendition.
video="$(printf '%s\n' "$m" | awk '/^#EXT-X-STREAM-INF/{bw=$0; sub(/.*BANDWIDTH=/,"",bw); sub(/,.*/,"",bw); getline u; print bw, u}' | sort -n | tail -1 | cut -d' ' -f2)"
audio="$(printf '%s\n' "$m" | grep 'TYPE=AUDIO' | grep 'NAME="high"' | grep -oE 'URI="[^"]+"' | cut -d'"' -f2 || true)"
[ -n "$audio" ] || audio="$(printf '%s\n' "$m" | grep 'TYPE=AUDIO' | grep 'DEFAULT=YES' | grep -oE 'URI="[^"]+"' | cut -d'"' -f2)"
fetch_list() { # playlist -> concat list of downloaded segments
  local pl="$1" out="$2" n=0
  : > "$tmp/$out.list"
  for seg in $(curl -s --max-time 30 "$base/$pl" | grep -v '^#'); do
    n=$((n+1)); f="$tmp/$out-$n.ts"
    curl -s --retry 3 --max-time 60 -o "$f" "$seg" &
    echo "file '$f'" >> "$tmp/$out.list"
    (( n % 8 == 0 )) && wait
  done
  wait
}
echo "Downloading $id..."
fetch_list "$video" v
fetch_list "$audio" a
mkdir -p public/speeches
FF="npx remotion ffmpeg"
$FF -v error -y -f concat -safe 0 -i "$tmp/v.list" -c copy "$tmp/v.ts"
$FF -v error -y -f concat -safe 0 -i "$tmp/a.list" -c copy "$tmp/a.ts"
$FF -v error -y -i "$tmp/v.ts" -i "$tmp/a.ts" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "public/speeches/$id.mp4"
echo "  -> public/speeches/$id.mp4"
