# Changelog

Names of icons and components never change. Everything else follows [semantic versioning](https://semver.org).

## 0.3.0, 1 January 2027

- 158 new icons, about 1,180 in all: animals from lion to dolphin, simit, baklava, cezve, the evil eye bead, waving hand, broken heart, monitor, webcam, donut chart, submarine, saxophone and more
- A line that is cut just around a square corner has no small notch any more. It showed in brands with sharp corners on a few icons with a sign, such as `stairs+incoming`
- The room for a sign is cut out of `screwdriver+search` in brands with sharp corners too
- An outline whose two ends just touch is no longer filled, such as the hammer of `auction+swap` at one exact line weight

## 0.2.0, 31 December 2026

- Icons made of two: `camera+off`, `folder+plus`, `card+lock`. There are 17 signs. They stand in a corner, a few icons take them on their face (`folder+plus+inside`), and `+off` crosses the icon out. A combination has every state, size and font weight of a drawn icon
  - `terzicon adapt <site> --add "camera+off, folder+plus"` puts them into the set of your brand and keeps them in later runs
  - `terzicon get umbrella+off` gives one in the plain look
  - The website has "Add a sign" on the page of every icon that can take one
- Where a sign would ruin an icon the command says so and names one that works. All 1,012 drawings were measured in several brands
- A new sign: minus
- `adapt` tries a slow browser a second time before it gives up
- What is drawn already is found by its parts: `package+check` is `delivered`

## 0.1.2, 27 December 2026

- An accent too pale for its page, such as yellow on white, becomes its closest tone that can be seen. The measured color stays in `brand.json` as `color`

## 0.1.1, 25 December 2026

- `get --color` works in a set built for a brand. Before, it was ignored there without a word

## 0.1.0, 25 December 2026

- About 1,000 icons with default, selected and badge states, drawn for 24, 20 and 16 pixels and for every font weight
- Logos of about 150 companies and projects, in their official shape
- `terzicon adapt`: measures a site and builds a set for its brand
- `terzicon search`, `get` and `list` in English and Turkish
- SVG, sprite, React, Vue, Svelte, web component, Iconify and Unity output
- A Figma plugin
