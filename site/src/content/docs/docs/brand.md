---
title: Brand settings
description: How color, corners and weight are measured from your site, and how to change them by hand.
---

The command opens your site and looks at four things.

## Line color

The color of the text in the header. If the header is dark, the icons become light.

## Accent

The color found in both the logo and the site. Selected icons and badges use it. If it is too pale for your page, such as yellow on white, the icons get its closest tone that can be seen, and the command says so.

## Corners

The corners of the logo come first. If the logo does not say enough, the corners of buttons and images are measured.

## Weight

The weight of the menu text, so that an icon sits as heavy as the words beside it. If the horizontal strokes of the logo are thin, the horizontals of the icons get thinner too.

## Change it by hand

Add what you want to change to the command. If you change a setting on the home page, the command there already includes it.

```sh
npx terzicon adapt example.com --sector cosmetics --accent "#E31C79" --corner 2
```

| Option     | What it sets                    |
| ---------- | ------------------------------- |
| `--ink`    | Line color                      |
| `--accent` | Selected state and badge        |
| `--corner` | 0 is sharp, 3.6 is the roundest |
| `--weight` | Line weight, from 1.2 to 2.9    |

The settings are kept in `terzicon-example/brand.json`. You can also write them into `override` there:

```json
{ "override": { "corner": 2, "accent": "#E31C79" } }
```

The fields are `ink`, `accent`, `corner` and `weight`.

What you write is kept in later runs. Use the `--refresh` option to measure the site again. The command measures the light theme of the site; ask for the dark one with `--theme dark`.
