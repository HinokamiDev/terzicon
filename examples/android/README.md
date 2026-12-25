# Android example

A small shop with a tab bar, a badge on the cart and icons next to text. It uses plain Android views and vector drawables, without a library. Needs Gradle 9 and the Android SDK.

```sh
npm install && npm run build
node examples/native/prepare.js android pebble   # or base, harbor, quill, volta
cd examples/android
gradle installDebug
adb shell am start -n dev.terzicon.shop/.ShopActivity
```

`prepare.js` writes the icons into `app/generated`, the way `terzicon get … --format android --out app/src/main` does in your own project.

`SheetActivity` shows every state and size instead. Save a screenshot of it and `node examples/native/compare.js screenshot.png pebble --width 411` tells how far it is from the SVG files; `--width` is the width of the screen in dp.
