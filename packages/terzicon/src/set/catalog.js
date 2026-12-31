// Everything there is to know about the icons, apart from their drawings. icons.json comes from here.
import { sectors } from '../../data/sectors.js';
import { topics } from '../../data/topics.js';
import { componentName } from './component-name.js';

export { componentName };

const both = (value = {}) => ({ en: value.en || [], tr: value.tr || [] });

/** Curated names first, in their order, then the rest alphabetically. */
export function inOrder(names, curated) {
  const position = new Map(curated.map((name, i) => [name, i]));
  const place = (name) => position.get(name) ?? Infinity;
  return [...names].sort((a, b) => {
    const [first, second] = [place(a), place(b)];
    return first === second ? a.localeCompare(b, 'en') : first - second;
  });
}

function describe(library, name) {
  const icon = library.get(name);
  const { about, variants, parent, mark, stands, combined, options } = icon;
  return {
    name,
    component: componentName(name),
    title: about.name,
    label: about.label || about.name,
    topic: about.topic,
    sectors: about.sectors,
    states: library.statesOf(name).slice(1),
    words: both(about.words),
    phrases: parent ? both() : both(icon.phrases),
    ...(about.hint && !parent ? { hint: about.hint } : {}),
    ...(variants ? { variants: Object.keys(variants) } : {}),
    ...(parent ? { variantOf: parent } : {}),
    ...(mark && !parent ? { base: mark.base, sign: mark.sign } : {}),
    ...(stands ? { stands } : {}),
    // Made for this set, because somebody asked for it: combine.js.
    ...(combined ? { combined: true } : {}),
    ...(combined && mark.variant ? { baseVariant: mark.variant } : {}),
    ...(combined && mark.inside ? { inside: true } : {}),
    ...(options.mirrorInRtl ? { mirrorInRtl: true } : {}),
    ...(options.logo ? { logo: { color: options.color, ...about.logo } } : {}),
  };
}

/** All icons in the order of the website: by topic, each icon followed by its variants. */
export function createCatalog(library) {
  const main = library.names.filter((name) => !library.get(name).parent);
  const topicOf = (name) => library.get(name).about.topic;
  const ordered = topics.flatMap(({ en, order }) =>
    inOrder(
      main.filter((name) => topicOf(name) === en),
      order,
    ),
  );
  return ordered.flatMap((name) => [
    describe(library, name),
    ...Object.keys(library.get(name).variants || {}).map((key) =>
      describe(library, `${name}-${key}`),
    ),
  ]);
}

/** Entries for combinations such as "folder+minus", which are not in the catalog. */
export const describeAll = (library, names) => names.map((name) => describe(library, name));

/** Names in other sets, collected from the icon files: { "chevron.right": "chevron-right" } */
export function collectAliases(library) {
  const aliases = {};
  for (const name of library.names) {
    const { about, parent } = library.get(name);
    const own = parent ? library.get(parent).variants[name.slice(parent.length + 1)] : about;
    for (const alias of Object.values(own.aliases || {}).flat()) aliases[alias] = name;
  }
  return aliases;
}

/** Problems in icon files, in words that help to fix them. An empty list means all is well. */
export function checkCatalog(library) {
  const problems = [];
  const titles = new Map();
  const aliases = new Map();
  for (const name of library.names) {
    const { about, parent, draw, mark, variants, options } = library.get(name);
    const file = options?.logo ? 'logos/logos.json' : `icons/${parent || name}.js`;
    const report = (text) => problems.push(`${file}: ${text}`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) report(`"${name}" must be lower case with dashes`);
    if (!draw && !mark && !variants) report('needs `draw`, `mark` or `variants`');
    for (const language of ['en', 'tr']) {
      const title = about.name?.[language];
      if (!title) {
        report(`about.name.${language} is missing`);
        continue;
      }
      const key = `${language} ${title.toLocaleLowerCase(language)}`;
      if (titles.has(key)) report(`"${title}" is already the name of ${titles.get(key)}`);
      titles.set(key, name);
      const words = about.words?.[language];
      if (!words) report(`about.words.${language} is missing for ${name}`);
      if (words?.some((word) => !word.trim())) report(`about.words.${language} has an empty word`);
    }
    if (parent) continue;
    if (!topics.some(({ en }) => en === about.topic)) {
      report(
        `unknown topic "${about.topic}", choose one of: ${topics.map(({ en }) => en).join(', ')}`,
      );
    }
    if (!about.sectors?.length) {
      report(`about.sectors is empty, choose from: core, ${Object.keys(sectors).join(', ')}`);
    }
    if (new Set(about.sectors).size < about.sectors?.length) report('a sector is listed twice');
    for (const key of about.sectors || []) {
      if (key !== 'core' && !sectors[key]) {
        report(`unknown sector "${key}", choose from: core, ${Object.keys(sectors).join(', ')}`);
      }
    }
    for (const alias of Object.values(about.aliases || {}).flat()) {
      if (!/^[a-z0-9]+([.-][a-z0-9]+)*$/.test(alias)) report(`"${alias}" is not a valid alias`);
      if (aliases.has(alias)) report(`alias "${alias}" already belongs to ${aliases.get(alias)}`);
      aliases.set(alias, name);
    }
  }
  return problems;
}
