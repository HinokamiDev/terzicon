---
title: Usage
description: Using the icons in React, Vue, Svelte, plain HTML and Unity, with states, sizes and icons next to text.
---

## Standalone icons

```jsx
import { Cart, Favorite } from 'terzicon-example';

<Cart />
<Favorite selected />
<Cart badge />
```

Do not look for a separate icon for selected and badge states. The same component draws both, and you can pass `selected` and `badge` together. Four icons have a badge: `Cart`, `Favorite`, `Account` and `Notification`.

Every icon also comes with an `Icon` ending. Use it where a name is already taken, as with `Map` or `Image`:

```jsx
import { MapIcon } from 'terzicon-example';
```

## An icon with a sign

Write an icon, a plus and a sign: `umbrella+off`, `folder+plus`, `card+lock`. Add them to your set once:

```sh
npx terzicon adapt example.com --add "umbrella+off, folder+plus, card+lock"
```

```jsx
import { UmbrellaOff, NewFolder, CardSecurity } from 'terzicon-example';
```

They have every state and size of the other icons. Some are drawn already under a name of their own, as `NewFolder` is; the command tells you.

- `off` crosses the icon out.
- `plus`, `minus`, `check`, `cross`, `lock`, `search`, `clock`, `alert`, `heart`, `pencil`, `arrow`, `down`, `swap`, `incoming`, `outgoing` and `truck` stand in a corner.
- `folder+plus+inside` puts the sign on the folder: into it, and not one more of it.

Not every sign suits every icon. A crossed-out clock loses its hands, so the command refuses it and offers `clock+cross`.

## Vue and Svelte

The same components, from another path. The props are the same as in React.

```html
<script setup>
  import { Cart } from 'terzicon-example/vue';
  import { Support } from 'terzicon-example/vue/text';
</script>

<template>
  <Cart badge />
  <a href="/support"><Support :weight="600" /> Write to us</a>
</template>
```

```svelte
<script>
  import { Cart } from 'terzicon-example/svelte';
  import { Support } from 'terzicon-example/svelte/text';
</script>

<Cart badge />
<a href="/support"><Support weight={600} /> Write to us</a>
```

## Color

The line takes the color of the text around it, so it turns white on a dark button. The selected state and the badge use the accent of your brand. You can change both with CSS:

```css
.sidebar {
  --terzicon-ink: #14161a;
  --terzicon-accent: #0a6f95;
}
```

## Next to text

```jsx
import { Support } from 'terzicon-example/text';

<a href="/support">
  <Support weight={600} /> Write to us
</a>;
```

`weight` is the `font-weight` of the text beside it. The icon is drawn for that weight and grows with the text.

## Sizes

Icons are drawn separately for 24, 20 and 16 pixels. At small sizes the line gets heavier and details drop out. Pick the closest size instead of scaling to one in between. For a picture of 40 pixels or more there is a drawing with a lighter line:

```sh
npx terzicon get cart --size 48
```

### Two colors

The outline keeps the line color and one smaller part gets the accent of your brand. An icon of one piece, such as a cloud, stays in one color.

```sh
npx terzicon get camera --state two-tone
npx terzicon get camera --state two-tone --accent "#B11F24"
```

## As files

On the website, choose _Select icons_ in the [icon list](https://terzicon.designedbyburak.com/icons/) and download them together. In a project the command does the same. It is the command of your own set, so the icons come in your brand:

```sh
node terzicon-example/bin/terzicon.js get cart return --out src/icons
node terzicon-example/bin/terzicon.js get cart --size 16 --state selected
node terzicon-example/bin/terzicon.js get cart --format unity
```

Choose `svg`, `react`, `element`, `sprite` or `unity` with `--format`.

## Shop themes, WordPress and plain HTML

Pick the icons you need. The command writes them into one file, `assets/terzicon-icon.js`:

```sh
node terzicon-example/bin/terzicon.js get cart favorite support --format element --text 400,600 --out assets
```

Add the file to the page once and use the icons anywhere, also in HTML that a script adds later:

```html
<script src="assets/terzicon-icon.js" defer></script>

<terzicon-icon name="cart" badge></terzicon-icon>
<terzicon-icon name="favorite" size="20" selected></terzicon-icon>
<a href="/support"><terzicon-icon name="support" weight="600"></terzicon-icon> Write to us</a>
```

A script changes the state with an attribute: `icon.toggleAttribute('selected')`.

Without JavaScript, use the sprite of the set:

```html
<link rel="stylesheet" href="terzicon.css" />
<svg class="terzicon" aria-hidden="true"><use href="sprite.svg#cart"></use></svg>
```

## Iconify

`terzicon-example/iconify.json` holds the whole set in the format of Iconify, with the names of the SVG files: `cart`, `cart-selected`, `cart-16`.

## Accessibility

Icons next to text are hidden from screen readers; the component does this for you. Give a name to buttons that contain only an icon:

```jsx
<button aria-label="My cart">
  <Cart />
</button>
```

If an icon stands without a button, name the icon itself and screen readers will read it:

```jsx
<Cart aria-label="My cart" />
```
