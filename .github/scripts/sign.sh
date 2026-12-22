#!/usr/bin/env bash
# sign.sh <apk> <debug keystore>: signs the APK again with Bredbord's own key, with the old debug key's word
# that it takes over. Phones on Android 9 and later go by the new key, older ones by the old one. Reads
# KEYSTORE and LINEAGE (both base64) and PASSWORD from the environment.
set -euo pipefail
apk=$1
debug=$2
tools=$(ls -d "$ANDROID_HOME"/build-tools/3[4-9]* | sort -V | tail -1)
keys=$(mktemp -d)
trap 'rm -rf "$keys"' EXIT
echo "$KEYSTORE" | base64 -d > "$keys/release.jks"
echo "$LINEAGE" | base64 -d > "$keys/lineage.bin"
"$tools/apksigner" sign --lineage "$keys/lineage.bin" --rotation-min-sdk-version 28 \
  --ks "$debug" --ks-pass pass:android \
  --next-signer --ks "$keys/release.jks" --ks-pass env:PASSWORD "$apk"
"$tools/apksigner" verify --verbose --print-certs "$apk"
