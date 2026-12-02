#!/bin/sh
# Сборка APK вручную без Gradle.
# Требуется: JDK 17+, Android build-tools 34, платформа android-35 (android.jar).
#
# Переменные окружения:
#   JAVA_HOME           — путь к JDK
#   ANDROID_BUILD_TOOLS — путь к build-tools (папка с aapt2, d8, zipalign, apksigner)
#   ANDROID_JAR         — путь к android.jar платформы
set -e

REPO_DIR=$(cd "$(dirname "$0")/.." && pwd)
WORK_DIR=${WORK_DIR:-/tmp/apk-work}

mkdir -p "$WORK_DIR/assets" "$WORK_DIR/src/com/soup/clicker" "$WORK_DIR/classes" "$WORK_DIR/dexout"
cp "$REPO_DIR/index.html" "$REPO_DIR/style.css" "$REPO_DIR/game.js" \
  "$REPO_DIR/tower-defense.html" "$REPO_DIR/tower-defense.css" "$REPO_DIR/tower-defense.js" "$WORK_DIR/assets/"
cp "$REPO_DIR/android/AndroidManifest.xml" "$WORK_DIR/"
cp "$REPO_DIR/android/src/com/soup/clicker/MainActivity.java" "$WORK_DIR/src/com/soup/clicker/"
cp -r "$REPO_DIR/android/res" "$WORK_DIR/res"

cd "$WORK_DIR"

if [ ! -f debug.keystore ]; then
  keytool -genkeypair -keystore debug.keystore -storepass android -keypass android \
    -alias soupkey -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Soup Clicker, OU=Game, O=Soup, L=Web, ST=Web, C=RU"
fi

aapt2 compile --dir res -o compiled.zip

aapt2 link -o unsigned.apk -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml -A assets compiled.zip \
  --min-sdk-version 21 --target-sdk-version 34 --auto-add-overlay

javac --release 8 -classpath "$ANDROID_JAR" -d classes src/com/soup/clicker/MainActivity.java

d8 --release --lib "$ANDROID_JAR" --output dexout classes/com/soup/clicker/*.class
(cd dexout && zip -q ../unsigned.apk classes.dex)

zipalign -f 4 unsigned.apk aligned.apk

apksigner sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android \
  --ks-key-alias soupkey --out "$REPO_DIR/soup-clicker.apk" aligned.apk

echo "Готово: $REPO_DIR/soup-clicker.apk"
