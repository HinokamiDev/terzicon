---
title: Install
description: Give your site address and sector, and the icon set is built to match your brand.
---

The command opens your site in the Chrome on your computer, measures it and builds the set in your project. It takes less than a minute. Nothing is sent anywhere. Measure your own site, or one whose owner asked you to.

## What you need

- Node 22 or later
- Chrome, Edge or Chromium

It has been tested on macOS. Windows and Linux have not been tested yet.

## Build the set

```sh
npx terzicon adapt example.com --sector cosmetics
```

This creates a folder called `terzicon-example` in your project. It holds SVG, React, CSS and search, and works on its own. Commit it with your code.

The sector decides which icons come along. With `--sector fashion,cosmetics` you get both. You can write: `shopping`, `fashion`, `cosmetics`, `baby`, `electronics`, `books`, `home`, `automotive`, `logistics`, `finance`, `travel`, `food`, `software`, `health`, `education`.

## Add it to your project

```sh
npm i ./terzicon-example
```

```jsx
import { Cart } from 'terzicon-example';

<Cart />;
```

## Without a brand

The base set works like any other icon package. Its icons take the color of the text around them.

```sh
npm i terzicon
```

```jsx
import { Cart } from 'terzicon';

<Cart />;
```

## If the command asks a question

A line starting with `Ask:` shows something the measurement could not decide. For example, if your logo has two colors, it asks whether to use the second one. You write the answer into the [brand settings](https://terzicon.designedbyburak.com/docs/brand/).

Some sites show a bot check. The command does not get past it and stops. In that case [give the settings yourself](https://terzicon.designedbyburak.com/docs/brand/) and the set is built without measuring.
