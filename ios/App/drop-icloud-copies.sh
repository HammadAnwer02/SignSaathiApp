#!/bin/sh
# This project sits in a folder iCloud syncs. Each time the generated web folder is rebuilt, iCloud puts the last
# build's files back beside the new ones as numbered copies ("mother 2.bin" next to "mother.bin"), some of them only
# placeholders for files still in iCloud. Xcode runs this before it copies the web files into the app, so it never
# waits on one of those, and again on the app itself, in case more turned up meanwhile.
#
# A copy goes only when its original is right beside it.
#
#   drop-icloud-copies.sh <folder>
set -eu

dir=$1
[ -d "$dir" ] || exit 0

find "$dir" -depth -name '* [0-9]*' -print | (
  dropped=0
  while IFS= read -r copy; do
    parent=${copy%/*}
    name=${copy##*/}
    case $name in
      *.*) stem=${name%.*} ext=.${name##*.} ;;
      *) stem=$name ext= ;;
    esac
    number=${stem##* }
    case $number in '' | *[!0-9]*) continue ;; esac
    [ -e "$parent/${stem% *}$ext" ] || continue
    rm -rf "$copy"
    dropped=$((dropped + 1))
  done
  echo "$dropped numbered copies dropped from $dir"
)
