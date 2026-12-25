// Writes the page the way a server does: a theme, a WordPress plugin or a template language only needs
// the function `icon`. The sprite is in the page once, every icon points to a symbol in it.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const icon = (name, size = 24) =>
  `<svg class="terzicon terzicon-${size}" aria-hidden="true"><use href="#${name}${size === 24 ? '' : `-${size}`}"/></svg>`;
const textIcon = (name, weight) =>
  `<svg class="terzicon-text" aria-hidden="true"><use href="#${name}-text-${weight}"/></svg>`;

const stars = (score) =>
  [1, 2, 3, 4, 5]
    .map((n) => (score >= n ? 'star-selected' : score > n - 1 ? 'star-half' : 'star'))
    .map((name) => icon(name, 16))
    .join(' ');

const read = (file) => fs.readFileSync(new URL(file, import.meta.url), 'utf8');
const css = read(import.meta.resolve('terzicon/terzicon.css'));

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Shop with a sprite</title>
    <style>${css}</style>
    <link rel="stylesheet" href="../../shop.css" />
  </head>
  <body>
    ${read('icons/terzicon-sprite.svg')}
    <header>
      <button aria-label="Menu">${icon('menu')}</button>
      <strong>Shop</strong>
      <span class="promise">${textIcon('delivery', 400)} Free delivery</span>
      <button aria-label="Search">${icon('search')}</button>
      <a href="#cart" data-action="cart" aria-label="My cart, empty">${icon('cart')}</a>
    </header>
    <main>
      <div class="product">
        <h1>Linen shirt</h1>
        <button data-action="favorite" aria-label="Save" aria-pressed="false">
          ${icon('favorite')}
        </button>
      </div>
      <div role="img" aria-label="3.5 out of 5 stars">${stars(3.5)}</div>
      <button class="buy" data-action="buy">${textIcon('cart', 600)} Add to cart</button>
      <a href="#support">${textIcon('support', 400)} Write to us</a>
      <div class="note">
        Returns are free for 30 days.
        <button aria-label="Close">${icon('close', 20)}</button>
      </div>
    </main>
    <nav>
      <button data-action="home" aria-current="page">${icon('home-selected')} Home</button>
      <button data-action="categories">${icon('categories')} Categories</button>
      <button data-action="account">${icon('account-badge')} Account</button>
    </nav>
    <script>
      const find = (action) => document.querySelector('[data-action="' + action + '"]');
      const show = (action, name) =>
        find(action).querySelector('use').setAttribute('href', '#' + name);

      find('favorite').addEventListener('click', () => {
        const saved = find('favorite').getAttribute('aria-pressed') !== 'true';
        find('favorite').setAttribute('aria-pressed', saved);
        show('favorite', saved ? 'favorite-selected' : 'favorite');
      });
      find('buy').addEventListener('click', () => {
        find('cart').setAttribute('aria-label', 'My cart, 1 item');
        show('cart', 'cart-badge');
      });
      find('account').addEventListener('click', () => {
        find('home').removeAttribute('aria-current');
        find('account').setAttribute('aria-current', 'page');
        show('home', 'home');
        show('account', 'account-selected-badge');
      });
    </script>
  </body>
</html>
`;

const folder = new URL('dist/', import.meta.url);
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(new URL('index.html', folder), page);
console.log(fileURLToPath(new URL('index.html', folder)));
