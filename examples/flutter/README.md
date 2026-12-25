# Flutter example

A small shop with a navigation bar, a badge on the cart and icons next to text. Made with Flutter 3.50.

```sh
npm install && npm run build
node examples/native/prepare.js flutter pebble   # or base, harbor, quill, volta
cd examples/flutter
flutter create --platforms ios,android .         # the folders of the platforms are not in Git
flutter run
```

`prepare.js` writes the icons into `lib/generated`, the way `terzicon get … --format flutter --out lib/icons` does in your own project.

`flutter test --update-goldens` draws the pages without a device and saves them in `build/pictures`. `node examples/native/compare.js examples/flutter/build/pictures/sheet.png pebble` tells how far the icons are from the SVG files.
