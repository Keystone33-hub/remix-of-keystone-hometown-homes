#!/usr/bin/env bash
# Copies the original photos into public/images/ with web-friendly names.
# Run it from the project root:   bash copy-images.sh
# By default it looks for the originals in the folder ABOVE this project.
# If they're somewhere else:          bash copy-images.sh /path/to/photos
set -e
SRC="${1:-..}"
DEST="$(cd "$(dirname "$0")" && pwd)/public/images"
mkdir -p "$DEST"
copy() {
  if [ -f "$SRC/$1" ]; then cp "$SRC/$1" "$DEST/$2"; echo "  ok      $1 -> images/$2"
  else echo "  MISSING $1 (looked in $SRC)"; fi
}
copy "Keystone_Logo.jpg"              "keystone-logo.jpg"
copy "Stacey_Headshot_ArmsCrossed.png" "stacey-headshot-arms-crossed.png"
copy "Stacey_Headshot_Blazer.png"      "stacey-headshot-blazer.png"
copy "Stacey_Headshot_Seated.png"      "stacey-headshot-seated.png"
copy "Team_Fireplace.jpg"             "team-fireplace.jpg"
copy "Team_Kitchen.jpg"               "team-kitchen.jpg"
copy "Team_Table.jpg"                 "team-table.jpg"
copy "Brian_Versetti_Headshot.jpg"    "brian-versetti-headshot.jpg"
