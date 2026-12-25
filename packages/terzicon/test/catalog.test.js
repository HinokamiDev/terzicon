import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { loadCatalog } from '../../../tools/catalog.js';
import { lookalikes } from '../data/lookalikes.js';
import { sectors } from '../data/sectors.js';
import { topics } from '../data/topics.js';
import { checkCatalog, componentName } from '../src/set/catalog.js';

const { library, icons, notDrawn, aliases } = await loadCatalog();
const names = new Set(icons.map((icon) => icon.name));

test('icon files are complete', () => {
  assert.deepEqual(checkCatalog(library), []);
});

// People import these names. Renaming or removing one breaks their code.
test('no published name is gone', () => {
  const FILE = new URL('names.json', import.meta.url);
  if (process.env.ACCEPT) {
    const all = new Set([...JSON.parse(fs.readFileSync(FILE)), ...names]);
    fs.writeFileSync(FILE, JSON.stringify([...all].sort(), null, 2) + '\n');
  }
  const published = JSON.parse(fs.readFileSync(FILE));
  assert.deepEqual(
    published.filter((name) => !names.has(name)),
    [],
    'a name can be added, never changed',
  );
  assert.deepEqual(
    [...names].filter((name) => !published.includes(name)),
    [],
    'new icons: npm run accept-drawings',
  );
});

test('names use American spelling and no trademarks', () => {
  const british =
    /colour|favour|centre|neighbour|jewell|tyre|instalment|cancelled|\bgrey|theatre|licence|catalogue|cheque|doughnut|aubergine|trouser|aeroplane|pyjama|programme|fibre|litre|metre\b|organis|recognis|travell|labell/i;
  const trademarks = /face id|touch id|airplay|airpods|iphone|ipad|google|whatsapp/i;
  for (const { title, label } of icons.filter(({ logo }) => !logo)) {
    for (const text of [title.en, label.en]) {
      assert.doesNotMatch(text, british);
      assert.doesNotMatch(text, trademarks);
    }
  }
});

test('a logo keeps its shape and says where it is from', () => {
  const logos = icons.filter(({ logo }) => logo);
  assert.ok(logos.length > 100);
  for (const { name, logo, states } of logos) {
    assert.match(name, /^logo-/);
    assert.match(logo.color, /^#[0-9A-F]{6}$/);
    assert.match(logo.source, /^https:/);
    assert.deepEqual(states, []);
    const [sharp, round] = [
      { radius: 0, weight: 1.2 },
      { radius: 3.6, weight: 2.9, roundCaps: true },
    ].map((profile) => JSON.stringify(library.shapesOf(name, profile)));
    assert.equal(sharp, round, name);
  }
});

test('component names are valid and different', () => {
  assert.equal(componentName('add-to-cart'), 'AddToCart');
  assert.equal(componentName('3d-view'), 'View3d'); // React needs a capital letter first
  const components = icons.map((icon) => icon.component);
  assert.equal(new Set(components).size, components.length);
  for (const name of components) assert.match(name, /^[A-Z][A-Za-z0-9]*$/);
});

test('a variant starts with the name of its main icon', () => {
  for (const icon of icons.filter(({ variantOf }) => variantOf)) {
    const main = icons.find(({ name }) => name === icon.variantOf);
    for (const language of ['en', 'tr']) {
      assert.ok(icon.title[language].startsWith(`${main.title[language]}, `), icon.name);
    }
  }
});

test('lists only mention icons that exist', () => {
  const listed = [
    ...topics.flatMap(({ order }) => order),
    ...Object.values(sectors).flatMap(({ order }) => order),
    ...lookalikes.flat(),
    ...Object.values(aliases),
    ...notDrawn.flatMap(({ nearest }) => nearest || []),
  ];
  assert.deepEqual(
    listed.filter((name) => !names.has(name)),
    [],
  );
});

test('every icon that people mix up explains itself', () => {
  for (const name of lookalikes.flat()) {
    assert.ok(icons.find((icon) => icon.name === name).hint?.en, `${name} has no hint`);
  }
});

test('an icon that was drawn leaves the list of missing ones', () => {
  const titles = new Set(icons.map(({ title }) => title.en.toLowerCase()));
  const drawn = notDrawn
    .map(({ name }) => name.en)
    .filter((name) => titles.has(name.toLowerCase()));
  assert.deepEqual(drawn, [], 'remove these from packages/terzicon/data/not-drawn.json');
});
