import assert from 'node:assert/strict';
import test from 'node:test';
import { loadCatalog } from '../../../tools/catalog.js';
import { createSearch, findIcon } from '../src/search/search.js';

const catalog = await loadCatalog();
const search = createSearch(catalog);
const first = (query) => search(query).icons[0]?.name;

test('ordinary words find the icon, in both languages', () => {
  const expected = {
    'where is my order': 'track-order',
    'kargom nerede': 'track-order',
    'test drive': 'test-drive',
    'üretim yeri': 'made-in',
    'add to bag': 'add-to-cart',
    wishlist: 'favorite',
    profil: 'account',
    'sepete at': 'add-to-cart',
  };
  for (const [query, name] of Object.entries(expected)) assert.equal(first(query), name, query);
});

test('the thing itself comes before what only mentions it', () => {
  const expected = {
    çanta: 'handbag', // a briefcase is one too, but that is not all it is
    'anneme hediye': 'gift', // whom it is for does not matter
    'sepetime ekle': 'add-to-cart',
    idea: 'light-bulb',
    people: 'group',
  };
  for (const [query, name] of Object.entries(expected)) assert.equal(first(query), name, query);
});

test('what is not drawn has neighbors that make sense', () => {
  const { notDrawn, icons } = search('tavus kuşu figürü');
  assert.equal(notDrawn.en, 'Peacock');
  assert.deepEqual(
    icons.map(({ name }) => name),
    ['bird', 'feather'],
  );
});

test('typing errors are forgiven', () => {
  const expected = {
    septe: 'cart',
    sepeet: 'cart',
    karşılaştr: 'compare',
    magza: 'store',
    calender: 'appointment',
    telfon: 'phone',
  };
  for (const [query, name] of Object.entries(expected)) assert.equal(first(query), name, query);
});

test('British spelling and other names lead to the same icon', () => {
  const expected = {
    favourite: 'favorite',
    colour: 'color',
    tyre: 'tire',
    aubergine: 'eggplant',
    football: 'soccer-ball',
  };
  for (const [query, name] of Object.entries(expected)) assert.equal(first(query), name, query);
});

test('names from SF Symbols and Lucide are understood', () => {
  const expected = {
    'chevron.right': 'chevron-right',
    'arrow.right': 'arrow-right',
    magnifyingglass: 'search',
    xmark: 'close',
    'heart.fill': 'favorite',
    'trash-2': 'delete',
    'volume-2': 'sound',
    zap: 'energy',
    file: 'document',
  };
  for (const [query, name] of Object.entries(expected)) {
    const { icons, certain } = search(query);
    assert.equal(icons[0].name, name, query);
    assert.ok(certain, query);
  }
  for (const [alias, name] of Object.entries(catalog.aliases)) {
    if (/[.-]/.test(alias)) assert.equal(first(alias), name, alias);
  }
});

test('it does not claim to know what it does not have', () => {
  for (const query of ['peacock', 'tavus kuşu', 'akrep', 'sunroof', 'parachute', 'paraşüt']) {
    assert.equal(search(query).certain, false, query);
  }
  assert.equal(search('peacock').notDrawn?.en, 'Peacock');
});

test('a query with two meanings is not certain', () => {
  for (const query of ['arrow', 'chevron']) {
    assert.equal(search(query).certain, false, query);
  }
});

test('an unknown word does not outweigh a known one', () => {
  const near = (query, name) =>
    assert.ok(
      search(query, 3).icons.some((icon) => icon.name.startsWith(name)),
      query,
    );
  near('randevum kesinmi', 'appointment');
  near('burglar stealing things', 'theft');
  near('müşteriyle canlı yazışma kutusu', 'chat');
});

test('findIcon takes names, titles and clear words, and refuses unclear ones', () => {
  assert.equal(findIcon(catalog, 'cart').name, 'cart');
  assert.equal(findIcon(catalog, 'Sepet').name, 'cart');
  assert.equal(findIcon(catalog, 'cart-wheels').name, 'cart-wheels');
  assert.equal(findIcon(catalog, 'chevron.right').name, 'chevron-right');
  assert.equal(findIcon(catalog, 'peacock'), null);
});

test('what did not happen is not shown as done', () => {
  assert.equal(first('ürün elime ulaşmadı'), 'track-order');
  assert.ok(!search('siparişim teslim edilmedi').certain);
});

test('a company without a logo in the set gets a plain answer', () => {
  const { icons, notDrawn } = search('linkedin');
  assert.deepEqual([icons, notDrawn.en], [[], 'LinkedIn logo']);
  assert.equal(first('visa'), 'logo-visa');
});

test('a logo is found by the name of its owner and by nothing else', () => {
  const first = (text) => search(text).icons[0]?.name;
  assert.equal(first('react'), 'logo-react');
  assert.equal(first('insta'), 'logo-instagram');
  assert.equal(first('apple'), 'apple');
  assert.equal(first('apple logosu'), 'logo-apple');
  assert.equal(first('x'), 'close');
  assert.ok(!search('express shipping').icons.some(({ logo }) => logo));
  assert.ok(!search('kredi kartı').icons.some(({ logo }) => logo));
});
