// The catalog of all icons, as the tools and tests need it.
import fs from 'node:fs';
import { loadIcons } from '../packages/draw/load.js';
import { collectAliases, createCatalog } from '../packages/terzicon/src/set/catalog.js';

const NOT_DRAWN = new URL('../packages/terzicon/data/not-drawn.json', import.meta.url);

export async function loadCatalog() {
  const library = await loadIcons();
  return {
    library,
    icons: createCatalog(library),
    aliases: collectAliases(library),
    notDrawn: JSON.parse(fs.readFileSync(NOT_DRAWN)),
  };
}
