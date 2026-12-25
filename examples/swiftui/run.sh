#!/bin/sh
# Builds the example and opens it in a simulator that is already running:
#   examples/swiftui/run.sh <simulator name or id> [-sheet]
set -e
cd "$(dirname "$0")"
device=$1
shift
xcodebuild -quiet -project Shop.xcodeproj -target Shop -sdk iphonesimulator -arch arm64 \
  SYMROOT="$PWD/build" OBJROOT="$PWD/build/obj" build
xcrun simctl install "$device" build/Debug-iphonesimulator/Shop.app
xcrun simctl launch --terminate-running-process "$device" dev.terzicon.shop "$@"
