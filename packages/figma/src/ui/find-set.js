// Finds a set among the files of the folder that a person chose. They may choose the set itself, its
// react folder's parent or their whole project.
import { SET_FILES } from '../read-set.js';

const folderOf = (file) => file.webkitRelativePath.split('/').slice(0, -1).join('/');
const depthOf = (folder) => folder.split('/').length;

/** @param {File[]} files @returns {Promise<Record<string, string> | null>}  null without a set */
export async function findSet(files) {
  const folders = new Map();
  for (const file of files) {
    if (!SET_FILES.includes(file.name)) continue;
    const folder = folderOf(file);
    folders.set(folder, { ...folders.get(folder), [file.name]: file });
  }
  const [closest] = [...folders]
    .filter(([, found]) => SET_FILES.every((name) => found[name]))
    .sort(([a], [b]) => depthOf(a) - depthOf(b));
  if (!closest) return null;
  const texts = await Promise.all(SET_FILES.map((name) => closest[1][name].text()));
  return Object.fromEntries(SET_FILES.map((name, i) => [name, texts[i]]));
}
