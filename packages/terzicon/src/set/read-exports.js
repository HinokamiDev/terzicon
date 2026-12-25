// Reads single drawings back from the modules in drawings/. They are not stored twice: this data is
// the largest part of a set.
import fs from 'node:fs';
import path from 'node:path';

/**
 * @param {string} folder
 * @param {'icons' | 'text' | 'brand'} file
 * @param {string[]} names  such as Cart
 * @returns {object[]} what the module exports under these names
 */
export function readExports(folder, file, names) {
  const lines = fs.readFileSync(path.join(folder, `drawings/${file}.js`), 'utf8').split('\n');
  return names.map((name) => {
    const start = `export const ${name} = `;
    const line = lines.find((text) => text.startsWith(start));
    return JSON.parse(line.slice(start.length, -1));
  });
}
