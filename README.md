# Terzicon

**Icons tailored to your brand.** Give the address of your site and get icons that share its color, corners and line weight, as SVG and as React, Vue and Svelte components. There are about 1,000; you get the few hundred that belong to your sector, or all of them with `--sector all`.

**[See it move](https://terzicon.designedbyburak.com)** · [All icons](https://terzicon.designedbyburak.com/icons/) · [Documentation](https://terzicon.designedbyburak.com/docs/install/) · [Türkçe](README.tr.md)

If you like the idea, a star helps other people find it.

![The same ten icons drawn for four made-up brands](.github/brands.svg)

Those are the same icons, drawn four times. Terzicon does not recolor a finished set: every icon is a small function that draws itself for the brand it gets.

## Try it

```sh
npx terzicon adapt example.com --sector fashion
```

The command opens the site in the Chrome on your computer, measures the header, the logo, the buttons and the typeface, and writes a folder called `terzicon-example`. Nothing is sent anywhere.

```sh
npm i ./terzicon-example
```

```jsx
import { Cart, Favorite } from 'terzicon-example';
import { Support } from 'terzicon-example/text';

<Cart badge />
<Favorite selected />
<a href="/support"><Support weight={600} /> Write to us</a>
```

No brand yet? `npm i terzicon` gives you the plain set with the same components.

## What is different

- **Next to text, the icon matches the text.** There is a separate drawing for each font weight, as thick as the letters beside it.
- **An icon and a sign make a new icon.** `camera+off`, `folder+plus`, `card+lock`: 17 signs, drawn for your brand in every state and size. Where a sign would ruin an icon it says so.
- **Selected and badge states are drawn, not faked.** One component, `selected` and `badge` props.
- **24, 20 and 16 pixels are separate drawings.** Small ones have heavier lines and fewer details.
- **Two colors without coloring.** `--state two-tone` keeps the outline and gives the right small part your accent.
- **You can search the way you talk.** `npx terzicon search "where is my order"` finds `track-order`, in English and Turkish. Names from SF Symbols and Lucide work too.
- **It says when it does not have something.** `Giraffe: not drawn yet`, and then the closest ones by name, instead of a wrong animal without a word.
- **Logos too.** React, Instagram, Visa and about 150 more, in their official shape and in your color. They belong to their owners: [where they are from](logos/logos.json).
- **AI tools can use it.** Start with `skill/SKILL.md` in the npm package: build the set of the brand first, then search it. `npx terzicon skill` writes the same file for Claude Code; `search`, `list`, `get` and `adapt` have `--json`.

## When something else is better

- You want the largest choice in one neutral style: [Lucide](https://lucide.dev) and [Tabler](https://tabler.io/icons) have more icons.
- You want one special picture that no set has: have it drawn.
- You have no brand yet, and no site: the plain set works, but this is where Terzicon has the least to add.

Measure your own site, or one whose owner asked you to. The look of somebody else's brand is theirs.

## What works today

| Where                                                    | State                                                               |
| -------------------------------------------------------- | ------------------------------------------------------------------- |
| SVG files, sprite                                        | Tested                                                              |
| React 17 and later                                       | Tested with React 19, with types                                    |
| Vue 3                                                    | Tested with Vue 3.5, with types                                     |
| Svelte 5                                                 | Tested with Svelte 5.63, with types                                 |
| Web component, for shop themes, WordPress and plain HTML | Tested in Chrome                                                    |
| SwiftUI                                                  | `--format swiftui`, custom SF Symbols; ran on the iOS 27 simulator  |
| Android views                                            | `--format android`, vector drawables; ran on the API 35 emulator    |
| Figma                                                    | A plugin in [`packages/figma`](packages/figma), built from here     |
| Unity UI Toolkit                                         | `--format uitoolkit`; ran in Unity 6000.7                           |
| Flutter                                                  | `--format flutter`; ran in `flutter test`, not on a device yet      |
| React Native                                             | `--format react-native`; compiles, not run on a device yet          |
| Iconify                                                  | Every set has an `iconify.json`; not tried in the Iconify tools yet |
| Jetpack Compose                                          | Not yet                                                             |

Needs Node 22 or later. Measuring a site also needs Chrome, Edge or Chromium. The tests run on macOS, Windows and Linux.

## Documentation

- [Install](site/src/content/docs/docs/install.md)
- [Usage](site/src/content/docs/docs/usage.md): states, sizes, text, plain HTML, accessibility
- [Brand settings](site/src/content/docs/docs/brand.md): what is measured and how to change it by hand
- [Give it to your AI tool](site/src/content/docs/docs/ai.md)

## Work on it

```sh
npm install && npm run build && npm test
```

One icon is one file in [`icons/`](icons). [CONTRIBUTING.md](CONTRIBUTING.md) shows how to draw one, and how to suggest one without writing code.

## License

[MIT](LICENSE), code and icons. Use them in commercial work; no visible credit is needed. Keep the license file when you pass the set on. [NOTICE](NOTICE) lists the open sources behind the search words and the libraries.
