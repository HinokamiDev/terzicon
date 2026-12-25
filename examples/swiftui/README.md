# SwiftUI example

A small shop with a tab bar, a badge on the cart and icons next to text. Needs Xcode 16 or later.

```sh
npm install && npm run build
node examples/native/prepare.js swiftui pebble   # or base, harbor, quill, volta
examples/swiftui/run.sh "iPhone 17"              # a simulator that is already running
```

`prepare.js` writes the icons into `Shop/Generated`, the way `terzicon get … --format swiftui` does in your own project.

With `-sheet` at the end, the app shows every state and size instead. Save a screenshot of it and `node examples/native/compare.js screenshot.png pebble` tells how far it is from the SVG files.
