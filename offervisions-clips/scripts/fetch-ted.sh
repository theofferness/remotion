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
fetch_list() { # playlist -> segments joined byte for byte (keeps their own timestamps)
  local pl="$1" out="$2" n=0
  local segs=()
  for seg in $(curl -s --max-time 30 "$base/$pl" | grep -v '^#'); do
    n=$((n+1)); f="$tmp/$out-$(printf %05d $n).ts"
    curl -s --retry 3 --max-time 60 -o "$f" "$seg" &
    segs+=("$f")
    (( n % 8 == 0 )) && wait
  done
  wait
  cat "${segs[@]}" > "$tmp/$out.ts"
}
echo "Downloading $id..."
fetch_list "$video" v
fetch_list "$audio" a
mkdir -p public/speeches
FF="npx remotion ffmpeg"
FP="npx remotion ffprobe"
# Video and audio arrive as separate tracks. Keep their original timestamps
# (-copyts) so they stay in sync, and shift both together to start at zero.
vs="$($FP -v error -select_streams v:0 -show_entries stream=start_time -of csv=p=0 "$tmp/v.ts" | head -1)"
as="$($FP -v error -select_streams a:0 -show_entries stream=start_time -of csv=p=0 "$tmp/a.ts" | head -1)"
off="$(python3 -c "print(-min($vs, $as))")"
$FF -v error -y -copyts -itsoffset "$off" -i "$tmp/v.ts" -itsoffset "$off" -i "$tmp/a.ts" \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "public/speeches/$id.mp4"
echo "  -> public/speeches/$id.mp4 (video starts ${vs}s, audio ${as}s)"
