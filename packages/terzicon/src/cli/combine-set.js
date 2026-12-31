// `terzicon get umbrella+off` without a set of your own: draws what is asked for in the plain look. The
// result is a small set in a temporary folder, so that every format works as it does for other icons.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BASE_BRAND, completeBrand } from '../../../draw/brand.js';
import { loadIcons } from '../../../draw/load.js';
import { findIcon } from '../search/search.js';
import { readCombination } from '../search/combine.js';
import { buildSet } from '../set/build-set.js';
import { describeAll } from '../set/catalog.js';
import { readSet } from './read-set.js';

/**
 * @param {object} set      the plain set
 * @param {string[]} names  as the person wrote them
 * @returns {Promise<{ set: object, names: string[], done: () => void } | null>}  what to get instead;
 *   null when nothing has to be drawn
 */
export async function combineSet(set, names) {
  const found = names.map((name) => {
    const icon = findIcon(set, name);
    if (icon) return { icon };
    return readCombination(set, name);
  });
  if (found.every((it) => it?.icon)) return null;
  // Nothing is written when one of the names is wrong, and only that one is worth a message.
  const wrong = names.filter((_, i) => !found[i] || (!found[i].icon && !found[i].suits));
  if (wrong.length) return { set, names: wrong, done() {} };
  const library = await loadIcons();
  const wanted = found.map((it) => (it.icon ? it.icon.name : library.get(it.name).name));
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-'));
  await buildSet({
    icons: describeAll(library, [...new Set(wanted)]),
    brand: completeBrand(BASE_BRAND),
    folder,
    notDrawn: [],
    aliases: {},
  });
  return {
    set: readSet(folder),
    names: wanted,
    done: () => fs.rmSync(folder, { recursive: true, force: true }),
  };
}
