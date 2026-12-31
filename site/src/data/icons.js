// Icon data for building pages. Runs on the server only.
import { lookalikes } from '../../../packages/terzicon/data/lookalikes.js';
import { belongsTo } from '../../../packages/terzicon/data/sectors.js';
import { topics } from '../../../packages/terzicon/data/topics.js';
import { FIRST_SECTOR, drawTwoTone, presetBrand, presets, svgToCopy } from '../look.js';

// Vite must leave these alone: they read files and load Skia from their own folder.
const load = (path) => import(/* @vite-ignore */ new URL(path, `file://${process.cwd()}/`).href);
const { loadCatalog } = await load('../tools/catalog.js');
const { loadFlattener } = await load('../packages/terzicon/src/flatten/load-skia.js');

export const catalog = await loadCatalog();
const { flatten } = await loadFlattener();

export const icons = catalog.icons.filter((icon) => !icon.variantOf);
/** Logos are not drawn again for a brand, so they are counted apart. */
export const logoCount = icons.filter(({ logo }) => logo).length;
export const iconCount = icons.length - logoCount;
const byName = new Map(catalog.icons.map((icon) => [icon.name, icon]));
export const findIcon = (name) => byName.get(name);
/** The icon that is drawn already for an icon and a sign: "Delivered" for package and check. */
export const findCombined = (base, sign) =>
  catalog.icons.find(
    (icon) => (icon.base === base && icon.sign === sign) || icon.stands === `${base} ${sign}`,
  );

export const iconsByTopic = topics.map((topic) => ({
  topic,
  icons: icons.filter((icon) => icon.topic === topic.en),
}));

const firstBrand = presetBrand(FIRST_SECTOR);
/** SVG for a visitor without a brand; docs.js makes it again when there is one. */
export const svgFor = (name) => svgToCopy(firstBrand, name, flatten);

/** An icon of one piece has nothing to paint in the second color. */
export const hasTwoTones = (name) => drawTwoTone(firstBrand, name, 24).includes(firstBrand.accent);

export const lookalikesOf = (name) =>
  (lookalikes.find((group) => group.includes(name)) || [])
    .filter((other) => other !== name)
    .map(findIcon);

const shownSectors = Object.keys(presets);
export const sectorCount = shownSectors.length;
export const sectorsOf = (icon) => shownSectors.filter((key) => belongsTo(icon.sectors, [key]));

/** Nearest neighbors in the same topic, without the ones that "Easy to mix up" already shows. */
export function relatedTo(icon, limit = 8) {
  const { icons: neighbors } = iconsByTopic.find(({ topic }) => topic.en === icon.topic);
  const position = neighbors.indexOf(icon);
  const shown = new Set(lookalikesOf(icon.name));
  const away = (other) => Math.abs(neighbors.indexOf(other) - position);
  return neighbors
    .filter((other) => other !== icon && !shown.has(other))
    .sort((a, b) => away(a) - away(b))
    .slice(0, limit);
}
