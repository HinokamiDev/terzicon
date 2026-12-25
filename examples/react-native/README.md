# React Native example

A small shop with a tab bar, a badge on the cart and icons next to text. Made for React Native 0.89 with react-native-svg 15.

So far this example was checked with the type checker and packed with Metro. It has not run on a device or in a simulator yet.

```sh
npm install && npm run build
node examples/native/prepare.js react-native pebble   # or base, harbor, quill, volta
cd examples/react-native
npm install
npm run platforms      # copies the ios and android folders of React Native's template
(cd ios && pod install)
npm run ios
```

`prepare.js` writes the icons into `icons`, the way `terzicon get … --format react-native --out src/icons` does in your own project.

`SHOW_SHEET` in `index.js` shows every state and size instead. Save a screenshot of it and `node examples/native/compare.js screenshot.png pebble` tells how far it is from the SVG files.
