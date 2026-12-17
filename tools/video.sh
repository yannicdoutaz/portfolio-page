#!/bin/sh
# Video fürs Web aufbereiten: ohne Tonspur, kleiner, mit Posterbild.
#
# Aufruf im Projektordner:
#   tools/video.sh <original> <name> [poster-sekunde]
#   tools/video.sh "Videos/natur/Hobbyvideo Jagd und Wildtierfotografie.mp4" jagd-und-wildtiere 130
#
# Ergebnis in assets/video/:
#   <name>.mp4         H.264, 1280 px breit, für alle Browser
#   <name>.webm        VP9, meist kleiner, Browser wählen selbst
#   <name>-poster.webp Standbild, das vor dem Abspielen zu sehen ist
#
# Wichtig: -an entfernt die Tonspur ganz. Das Attribut muted im HTML würde sie nur
# stummschalten, wer die Datei herunterlädt, hörte den Ton trotzdem.
# Das Original bleibt unverändert. Braucht ffmpeg (brew install ffmpeg).

set -eu

original=${1:?Original fehlt}
name=${2:?Name fehlt}
poster=${3:-1}
ziel=assets/video
mkdir -p "$ziel"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# H.264 in zwei Durchgängen: feste Zielrate (900 kbit/s) hält die Datei unter 20 MB.
# faststart schiebt das Inhaltsverzeichnis an den Anfang, damit der Browser früh abspielt.
for pass in 1 2; do
    if [ "$pass" = 1 ]; then aus=/dev/null; format="-f mp4"; else aus="$ziel/$name.mp4"; format=""; fi
    ffmpeg -v error -y -i "$original" -an -map_metadata -1 \
        -vf "scale=1280:-2" -c:v libx264 -preset slow -b:v 900k -maxrate 1500k -bufsize 3000k \
        -pix_fmt yuv420p -pass "$pass" -passlogfile "$tmp/x264" -movflags +faststart $format "$aus"
done

# VP9 mit Qualitätsziel (crf) statt fester Rate.
ffmpeg -v error -y -i "$original" -an -map_metadata -1 \
    -vf "scale=1280:-2" -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 "$ziel/$name.webm"

# Posterbild aus der gewünschten Sekunde. Das ffmpeg von Homebrew kann kein WebP,
# darum erst PNG, dann cwebp (brew install webp).
ffmpeg -v error -y -ss "$poster" -i "$original" -frames:v 1 -vf "scale=1280:-2" "$tmp/poster.png"
cwebp -quiet -q 80 "$tmp/poster.png" -o "$ziel/$name-poster.webp"

# Kontrolle: Es darf keine Tonspur übrig sein.
for datei in "$ziel/$name.mp4" "$ziel/$name.webm"; do
    if [ -n "$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$datei")" ]; then
        echo "Fehler: $datei enthält noch eine Tonspur." >&2
        exit 1
    fi
done
ls -lh "$ziel/$name".* "$ziel/$name-poster.webp"
