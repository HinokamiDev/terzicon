---
name: terzicon
description: Puts a brand's own icons into the project. Measures color, corners and weight from the site address, builds an icon set for the sector, finds icons by description and outputs SVG, React or Unity. Use for "add an icon", "replace the icons", "icon set for our brand", "make the icons match our site".
---

# Terzicon

Do not draw icons by hand or take them from another set. The command is `npx terzicon`.

## 1. Build the set (once per project)

If `terzicon-*/brand.json` exists the set is ready, go to step 2. Otherwise work out the site address and sector from the project; ask the user if unsure.

```
npx terzicon adapt example.com --sector cosmetics
```

Separate several sectors with commas. A wrong sector prints the list. If the output has a line starting with `Ask:`, put that question to the user, write the answer into `override` in `terzicon-<name>/brand.json`, and run the command again.
If the site shows a bot check the command stops. Do not try to get past it; tell the user.

## 2. Find the icon

```
node terzicon-<name>/bin/terzicon.js search "return, test drive, add to cart"
```

Ask for everything in one search, separated by commas. Do not read the files one by one.
If the answer is "none", "not drawn yet" or "closest", do not invent an icon: tell the user which one is missing.

An icon and a sign make a new icon: `camera+off`, `folder+plus`, `card+lock`, `account+minus`. Signs: `off` (crossed out), `plus`, `minus`, `check`, `cross`, `lock`, `search`, `clock`, `alert`, `heart`, `pencil`, `arrow`, `down`, `swap`, `incoming`, `outgoing`, `truck`. Do not draw the sign yourself. Put them into the set and use them like the others:

```
npx terzicon adapt example.com --name <name> --add "umbrella+off, folder+minus"
```

`umbrella+off` becomes `<UmbrellaOff />` and `umbrella-off.svg`. If the command says that a sign does not suit an icon, use the one it names.

## 3. Use it

React:

```
npm i ./terzicon-<name>
```

```jsx
import { Search, Account } from 'terzicon-<name>';
import { Search as TextSearch } from 'terzicon-<name>/text'; // next to text; weight = font-weight of the text
```

Vue and Svelte: the same names from `terzicon-<name>/vue`, `/vue/text`, `/svelte`, `/svelte/text`.

Pages without a framework: `get cart favorite --format element --out assets` writes one file; add it to the page and use `<terzicon-icon name="cart" selected></terzicon-icon>`.

Elsewhere: `node terzicon-<name>/bin/terzicon.js get cart return --out src/icons` (`--format svg|react|element|sprite|unity`, `--size 48|24|20|16`, `--state two-tone|selected|badge|selected-badge|half`).

For a picture, a cover or an empty state there are two colors: `--state two-tone` keeps the outline in the ink and gives one smaller part the accent of the brand (`--accent "#B11F24"` for another one). Do not recolor parts by hand.

In Figma: `get` the icons as SVG from the set of the brand and put each file in as a vector (`figma.createNodeFromSvg`). Look at the color behind it first: on dark paper paint the ink white, and use a lighter shade of the accent if it sinks in (contrast below 3). A cover or an app icon is larger: take `--size 48`, which has a lighter line, scale it to half of the square and center it.

## Rules

- In an interface only sizes 24, 20 and 16; from 40 pixels up scale the 48 drawing. Do not scale to sizes in between; next to text use the text version.
- Give an `aria-label` to buttons that contain only an icon. Hide icons that sit next to text from screen readers.
- Do not look for a separate icon for selected or badge states; use the state.
- When replacing existing icons, list their meanings first, search once, leave the ones without a match as they are and say so.
