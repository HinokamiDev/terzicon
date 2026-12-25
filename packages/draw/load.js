// Loads every file of the icons folder and the logos. Node only; the website uses a generated list.
import fs from 'node:fs';
import { createLibrary } from './library.js';
import { logoModules } from './logos.js';

const FOLDER = new URL('../../icons/', import.meta.url);
const LOGOS = new URL('../../logos/logos.json', import.meta.url);

export async function loadIcons(folder = FOLDER) {
  const files = fs.readdirSync(folder).filter((file) => file.endsWith('.js'));
  const modules = await Promise.all(files.map((file) => import(new URL(file, folder))));
  return createLibrary({
    ...Object.fromEntries(files.map((f, i) => [f.slice(0, -3), modules[i]])),
    ...logoModules(JSON.parse(fs.readFileSync(LOGOS))),
  });
}
