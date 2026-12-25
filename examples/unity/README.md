# Unity example

A small shop in UI Toolkit with a tab bar, a badge on the cart and icons next to text. Made with Unity 6000.7, without extra packages.

```sh
npm install && npm run build
node examples/native/prepare.js uitoolkit pebble   # or base, harbor, quill, volta
Unity -batchmode -projectPath examples/unity -executeMethod Capture.Run
```

The last command plays the example without a window and saves pictures of it in `shots`. The page is `Assets/Resources/Shop.uxml`, its style is `Shop.uss`.

`prepare.js` writes the icons into `Assets/Generated`, the way `terzicon get … --format uitoolkit --out Assets/Icons` does in your own project. `node examples/native/compare.js examples/unity/shots/sheet.png pebble` tells how far they are from the SVG files; `shots/svg.png` shows the same icons as imported SVG files.
