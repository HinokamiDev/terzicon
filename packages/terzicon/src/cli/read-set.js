// Opens a set on disk: icons.json, and search.json when it is needed.
import fs from 'node:fs';
import path from 'node:path';

const readJson = (folder, file) => JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'));

export function readSet(folder) {
  const set = readJson(folder, 'icons.json');
  const search = readJson(folder, 'search.json');
  const none = { en: [], tr: [] };
  for (const icon of set.icons) icon.phrases = search.phrases[icon.name] || none;
  // A set of a brand knows its site, for the command that adds icons to it.
  const record = path.join(folder, 'brand.json');
  const { site } = fs.existsSync(record) ? readJson(folder, 'brand.json') : {};
  return { folder, site, ...set, ...search };
}
