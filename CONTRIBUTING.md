# Contributing

Thank you for helping. There are two ways to add an icon, and both are welcome.

## Suggest an icon without code

Open an [icon request](../../issues/new?template=icon-request.yml). Say what the icon means, where you would use it and what you typed to look for it. If you are a designer you can attach an SVG:

- 24 by 24, the drawing between 2 and 22 on both axes
- 2 units thick lines, **not** outlined, so that the thickness can change
- your own drawing, not taken from another set

Somebody turns it into code. The drawing has to change with the brand, so the final shape may differ a little.

## Set up

You need Node 22 or later, and Chrome, Edge or Chromium for a few tests.

```sh
npm install && npm run build && npm test
```

## Draw an icon

Start a file with its English and Turkish name:

```sh
npm run new-icon -- "Paper plane" "Kâğıt uçak"
```

This writes `icons/paper-plane.js`. If the search already knew the thing as "not drawn yet", its search phrases move into the file and it leaves that list. Draw in it, then look at the result in every brand, state and size:

```sh
npm run preview -- paper-plane
```

It prints the path of a page. Open it in your browser, and run the command again after a change.

If you do not speak Turkish, write the English name twice and say so in your pull request.

### The drawing

`draw(p)` returns shapes on a 24 unit grid. You describe one skeleton; the default, selected and badge states come from it.

| Field           | What it is                                              | When selected |
| --------------- | ------------------------------------------------------- | ------------- |
| `body`          | closed outlines, drawn as a line **inside** the outline | filled        |
| `lines`         | strokes outside the body                                | the same      |
| `details`       | strokes inside the body                                 | cut out       |
| `cutouts`       | what to cut instead of `details`                        | cut out       |
| `dots`          | small filled shapes inside the body                     | cut out       |
| `holes`         | outlined shapes inside the body, such as a camera lens  | cut out       |
| `solid`         | shapes that are always filled, such as wheels           | the same      |
| `gap`           | room cut out of the body for a part in front of it      | the same      |
| `fineLines`     | thinner strokes                                         | the same      |
| `rings`         | `[x, y, radius, thickness]`                             | the same      |
| `linesDefault`  | strokes that only the default state has                 | gone          |
| `solidSelected` | shapes that only the selected state has                 | shown         |
| `selected`      | an object that replaces any of the fields above         | used          |

Each field is a list of SVG path strings. Helpers from `#draw` build them:

- `path(points, p)` is a closed outline and `line(points, p)` an open one. They round corners the way the brand does. A point is `[x, y]`; `[x, y, 0]` keeps that corner sharp, `[x, y, 0.5]` rounds it half as much.
- `rect`, `circle`, `ellipse`, `star`, `ground`, `textLines` and others are in [`geometry.js`](packages/draw/geometry.js) and [`shapes.js`](packages/draw/shapes.js).
- `p` is the brand. [`profile.js`](packages/draw/profile.js) lists what it carries. Use `p.weight` when something must touch the edge of a line, and `p.simple` to leave out details in small drawings.
- Round line ends reach half a line past their end. `capInset(p)` is that distance; add it where a line starts at 2 or stops at 22.
- Some brands round only two of the four corners. On a rectangle that looks right, on a tapered or narrow shape it does not. Pass `evenRadius(p, max)` instead of `p` there. `maxRadius(p, max)` limits the corners, `noRadius(p)` turns them off.

[`icons/appointment.js`](icons/appointment.js) and [`icons/lock.js`](icons/lock.js) are good ones to read first.

### An icon with a sign

"Cart" plus "check" is "Added to cart". Do not draw it, combine it:

```js
export const mark = { base: 'cart', sign: 'check' };
```

Anybody can put a sign on an icon without a file, `camera+lock`; [`combine.js`](packages/draw/combine.js) makes it on the spot. A file is for a combination with a name of its own. After a new icon or a change run `npm run measure-fits`: it finds the better corner and leaves out the signs that ruin the icon. What only an eye can see goes into `tools/fits-by-eye.json`.

Lines of the base end cleanly before the sign. If too little of the base is left to recognize it, `draw(p, behindSign)` can return a smaller or simpler drawing when `behindSign` is true; [`icons/energy.js`](icons/energy.js) does.

Signs: `plus`, `cross`, `check`, `arrow`, `incoming`, `outgoing`, `down`, `swap`, `truck`, `search`, `clock`, `alert`, `lock`, `heart`, `pencil`.

### Options

`export const options = { … }`, all of them optional:

- `maxWeight`: for dense icons next to text. Above this thickness the line grows more slowly. For an icon that stands alone nobody has to guess: `npm run measure-limits` finds the heaviest line at which it stays open.
- `accent`: which part gets the second color in the two color drawing, when the rule in [`two-tone.js`](packages/draw/two-tone.js) picks the wrong one: `'lines'`, `'lines 0 2'`, `'rest'` or `'none'`.
- `notification: true`: the icon has a badge state.
- `half: true`: the icon has a half filled state.
- `signCorner: 'top'`: signs go to the top right corner.
- `mirrorInRtl: true`: the icon turns around in right to left languages.

### Several drawings for one meaning

`cart` can be a bag, a handbag or a cart on wheels. Such icons have `variants`, and the first one is the default. See [`icons/cart.js`](icons/cart.js).

### How it should look

- The meaning is clear without its name. Show it to somebody and ask.
- It reads at 16 pixels, and in the heaviest and the thinnest brand of the preview.
- The outline reaches 2 and 22 on at least one axis; round shapes may use all of it.
- Leave air between lines, so that they do not melt together at 16 pixels.
- No text, no trademarks and no product shapes that belong to one company. Logos have [their own place](#logos).
- Do not trace or convert icons from another set, whatever its license is.

### Its place

- `topic`: the group on the website, one of [`topics.js`](packages/terzicon/data/topics.js).
- `sectors`: who gets the icon, from [`sectors.js`](packages/terzicon/data/sectors.js). A lighthouse is for `travel`. `core` goes to every brand, so keep it for things that every site needs, such as search or close.

### Its words

- `words`: three to six other names, in both languages.
- `phrases`: a separate export, `{ en: [], tr: [] }`, with what people type when they do not know the name, such as "when does it arrive". Optional, but it is what makes the search good.
- Names use American spelling. British spellings go into `words`.
- A published name never changes, because people import it. A new meaning gets a new name.

## Logos

Logos of other companies and projects are not icons: nobody draws them again. They live in [`logos/logos.json`](logos/logos.json), each with its official shape fitted between 2 and 22, the color of its owner, `source` (where the shape is from), `guidelines` and `license`. A brand changes their size and color, never their shape.

- Take the shape from the owner or from [Simple Icons](https://simpleicons.org).
- Read what the owner allows. A logo whose owner does not want it in icon sets stays out.
- The search finds a logo by the name of its owner only, so `words` holds other names of the owner, not what the product does.

## Before the pull request

```sh
npm run accept-drawings
npm run format
npm test
npm run check
npm run lint
```

`accept-drawings` records a fingerprint of every drawing and the name of every icon. Look at `git diff`: in `drawings.json` only the icons you meant to change should be there, and `names.json` should only grow.

`check` makes sure that no icon gets thinner next to bolder text and that your words did not take a search away from an older icon. If they did, it says which word it was and what to do.

GitHub also installs the package in an empty project and checks the website. You can run both with `npm run check-package` and `npm run site-checks`, but for a new icon you do not have to.

## Where things are

| Folder                                                | What is in it                                                           |
| ----------------------------------------------------- | ----------------------------------------------------------------------- |
| `icons`                                               | one file for each icon: names, words and drawing                        |
| `logos`                                               | logos of other companies, with where each one is from                   |
| `packages/draw`                                       | the drawing engine: geometry, brand profiles, states, signs             |
| `packages/terzicon`                                   | the npm package: command line, measuring, search, writing SVG and React |
| `packages/figma`                                      | the Figma plugin                                                        |
| `packages/vue`, `packages/svelte`, `packages/element` | what these frameworks add to a set                                      |
| `examples`                                            | one small shop in every framework, used by the tests                    |
| `site`                                                | the website, with its own checks in `site/checks`                       |
| `tools`                                               | build, preview, packing and checks                                      |

`npm run site` builds the website and serves it at the address it prints. `npm run check-site` runs its checks.

## Report a problem

Use the [bug report](../../issues/new?template=bug-report.yml). If a site was measured wrong, its address helps the most.
