// Writes the drawings of a set once, and for every framework a thin module that turns them into
// components. A new framework needs a folder with runtime.js and runtime.d.ts, and a line in FRAMEWORKS.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const FRAMEWORKS = ['react', 'vue', 'svelte'];

/** Icons that stand alone and icons next to text: file name, factory and types in runtime.js. */
const KINDS = [
  {
    file: 'index',
    drawings: 'icons',
    factory: 'createIcon',
    type: 'Icon',
    types: ['Icon', 'IconProps', 'IconButtonProps'],
  },
  {
    file: 'text',
    drawings: 'text',
    factory: 'createTextIcon',
    type: 'TextIcon',
    types: ['TextIcon as TextIconComponent', 'TextIconProps'],
  },
];

/** One line for each icon. read-exports.js reads them back. */
const drawingLine = ({ name, component, label }, states) =>
  `export const ${component} = ${JSON.stringify({ name, component, label, states })};`;

/** Every icon has a second name for places where its own is taken. */
const withAlias = (component, line) => [line, `export { ${component} as ${component}Icon };`];

const moduleOf = (icons, { drawings, factory }) => [
  `import * as drawings from '../drawings/${drawings}.js';`,
  `import { ${factory} as icon } from './runtime.js';`,
  ...icons.flatMap(({ component }) =>
    withAlias(component, `export const ${component} = /*#__PURE__*/ icon(drawings.${component});`),
  ),
];

// The type has another name here, because there is an icon called Text: its second name is TextIcon.
const typesOf = (icons, type, source) => [
  `import type { ${type} as Type } from '${source}';`,
  ...icons.flatMap(({ component, title }) => [
    `/** ${title.en} */`,
    ...withAlias(component, `export const ${component}: Type;`),
  ]),
];

// The published package keeps the runtimes next to this code, the repository in src/set or packages/.
function copyRuntime(name, folder) {
  const from = [`./${name}/`, `../../../${name}/`]
    .map((place) => fileURLToPath(new URL(place, import.meta.url)))
    .find((place) => fs.existsSync(place));
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.isFile()) fs.copyFileSync(path.join(from, entry.name), path.join(folder, entry.name));
  }
}

/**
 * @param {object} options
 * @param {string} options.folder
 * @param {object[]} options.icons     catalog entries
 * @param {object} options.drawings    { Cart: { icons: states, text: states } }, colors as roles
 * @param {object} options.brand       what brand.js exports: colors and text
 */
export function writeComponents({ folder, icons, drawings, brand }) {
  for (const name of ['drawings', 'element', ...FRAMEWORKS]) {
    fs.rmSync(path.join(folder, name), { recursive: true, force: true });
    fs.mkdirSync(path.join(folder, name), { recursive: true });
    copyRuntime(name, path.join(folder, name));
  }
  const write = (file, lines) => fs.writeFileSync(path.join(folder, file), lines.join('\n') + '\n');

  write(
    'drawings/brand.js',
    Object.entries(brand).map(
      ([name, value]) => `export const ${name} = ${JSON.stringify(value)};`,
    ),
  );
  for (const kind of KINDS) {
    const lines = icons.flatMap((icon) =>
      withAlias(icon.component, drawingLine(icon, drawings[icon.component][kind.drawings])),
    );
    write(`drawings/${kind.drawings}.js`, lines);
    write(`drawings/${kind.drawings}.d.ts`, typesOf(icons, 'Drawing', './drawing.js'));
    for (const framework of FRAMEWORKS) {
      const isIndex = kind.file === 'index';
      write(`${framework}/${kind.file}.js`, [
        ...moduleOf(icons, kind),
        ...(isIndex ? [`export { IconButton } from './runtime.js';`] : []),
      ]);
      write(`${framework}/${kind.file}.d.ts`, [
        ...typesOf(icons, kind.type, './runtime.js'),
        ...(isIndex ? [`export { IconButton } from './runtime.js';`] : []),
        `export type { ${kind.types.join(', ')} } from './runtime.js';`,
      ]);
    }
  }
}
