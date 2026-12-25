// Chosen icons in one file, for pages that come from a server: shop themes, WordPress, plain HTML.
// Every state and size is inside, and the font-weights that were asked for.
import fs from 'node:fs';
import path from 'node:path';
import { SIZES } from '../set/draw-set.js';
import { readExports } from '../set/read-exports.js';
import { cssPaths, fileName, symbolTag } from '../set/svg-file.js';

const onlyWeights = ({ states, ...drawing }, weights) => ({
  ...drawing,
  states: Object.fromEntries(
    Object.entries(states).map(([state, drawings]) => [
      state,
      Object.fromEntries(weights.map((weight) => [weight, drawings[weight]])),
    ]),
  ),
});

function read({ folder }, icons, weights) {
  const components = icons.map((icon) => icon.component);
  const text = weights.length ? readExports(folder, 'text', components) : [];
  return {
    alone: readExports(folder, 'icons', components),
    text: text.map((drawing) => onlyWeights(drawing, weights)),
  };
}

/** Meant to be pasted into the page, so it takes no room. `<use href="#cart">` shows an icon. */
function sprite(set, icons, weights) {
  const [colors] = readExports(set.folder, 'brand', ['colors']);
  const { alone, text } = read(set, icons, weights);
  const symbols = (drawings, keys, idOf) =>
    drawings.flatMap(({ name, states }) =>
      Object.entries(states).flatMap(([state, paths]) =>
        keys.map((key) => symbolTag(idOf(name, state, key), cssPaths(paths[key], colors))),
      ),
    );
  const all = [
    ...symbols(alone, SIZES, fileName),
    ...symbols(text, weights, (name, state, weight) => `${fileName(name, state)}-text-${weight}`),
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" display="none">${all.join('')}</svg>\n`;
}

/** The web component and its drawings as a plain script, without imports. */
function element(set, icons, weights) {
  const files = ['drawings/brand.js', 'drawings/core.js', 'element/motion.js', 'element/index.js'];
  const code = files.map((file) =>
    fs
      .readFileSync(path.join(set.folder, file), 'utf8')
      .replace(/^import [^;]+;\n/gm, '')
      .replace(/^export /gm, ''),
  );
  const { alone, text } = read(set, icons, weights);
  const drawings = [...alone, ...text].map((drawing) => JSON.stringify(drawing));
  return `(() => {\n${code.join('\n')}\ndefine([\n${drawings.join(',\n')}\n]);\n})();\n`;
}

export const ONE_FILE = {
  sprite: { file: 'terzicon-sprite.svg', write: sprite },
  element: { file: 'terzicon-icon.js', write: element },
};
