# Terzicon for Figma

A plugin that puts the icons of a set into a Figma file as components. The plain set comes with it; the set that `terzicon adapt` made for your brand opens from its folder. It uses no network.

## Try it

```sh
npm run build
node packages/figma/build.js
```

In the Figma desktop app choose Plugins, Development, Import plugin from manifest, and pick [`manifest.json`](manifest.json). Run the build again after a change.

## What it does

- Search in everyday words, in English and Turkish, with the same search as the command line.
- Click an icon to add it, or drag it onto the canvas. If the file has the component you get an instance.
- Add chosen icons, or all of them, as components. Every icon is a component set with two properties, `State` and `Size`, and has the same name as in code: `Cart`.
- Colors are variables called `ink`, `accent`, `secondary` and `tint`. A color that you change in Figma stays.
- Run it again with another set, and the same components are redrawn in place. Instances and their own colors stay.

A file holds one set. Icons are filled shapes, not lines, because every size is a separate drawing. To change the line weight, build the set again and update.

## Where things are

| File              | What is in it                                                   |
| ----------------- | --------------------------------------------------------------- |
| `src/read-set.js` | reads the files of a set and prepares an icon for Figma         |
| `src/library.js`  | draws in the file: variables, component sets, single icons      |
| `src/code.js`     | the part that runs in Figma: messages from the window           |
| `src/ui`          | the window                                                      |
| `copy.js`         | `svgForFigma` and `sheetForFigma`, for a "Copy to Figma" button |
| `test`            | tests with an imitation of Figma, and the window in a browser   |

`npx tsc -p packages/figma` checks the types.
