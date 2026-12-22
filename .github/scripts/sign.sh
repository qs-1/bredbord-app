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
# Whose key each phone goes by: Android 9 to 12 read one kind of handover, 13 and later another.
new=$(keytool -list -v -keystore "$keys/release.jks" -storepass:env PASSWORD | sed -n 's/.*SHA256: //p' | tr -d ':' | tr 'A-F' 'a-f')
old=$(keytool -list -v -keystore "$debug" -storepass android | sed -n 's/.*SHA256: //p' | tr -d ':' | tr 'A-F' 'a-f')
goes_by() { # goes_by <min sdk> <max sdk> <certificate>
  local said
  said=$("$tools/apksigner" verify --min-sdk-version "$1" --max-sdk-version "$2" --print-certs "$apk")
  if ! grep -q "SHA-256 digest: $3" <<< "$said"; then
    echo "Android API $1 to $2 would go by another key:"
    echo "$said"
    exit 1
  fi
}
goes_by 24 27 "$old"
goes_by 28 32 "$new"
goes_by 33 36 "$new"
echo "Signed: the old key up to Android 8, the new one from Android 9"
