import { guessCombination, readCombination } from '../search/combine.js';
import { createSearch } from '../search/search.js';
import { UsageError } from './arguments.js';

const MANY = 4;

/** Search in icons that this set does not have because they belong to another sector. */
function createElsewhere({ elsewhere }) {
  if (!elsewhere.length) return () => null;
  const none = { en: [], tr: [] };
  const search = createSearch({ icons: elsewhere.map((icon) => ({ ...icon, phrases: none })) });
  return (query) => {
    const { certain, icons } = search(query, 1);
    return certain ? icons[0] : null;
  };
}

/** The command that puts a combination into this set. The set itself cannot draw. */
function commandFor(set, name) {
  if (!set.site) return `npx terzicon get ${name}`;
  const { host, pathname } = new URL(set.site);
  return `npx terzicon adapt ${host}${pathname === '/' ? '' : pathname} --name ${set.brand} --add ${name}`;
}

/** Why "umbrella+off" is not here and how to get it, or null when it is no combination. */
export function explainCombination(set, found, say) {
  if (!found || found.icon) return null;
  return found.suits
    ? say.canCombine(found.name, commandFor(set, found.name))
    : say.doesNotSuit(found.name, found.instead && `${found.base.name}+${found.instead}`);
}

export function createFinder(set, language, say) {
  const search = createSearch(set);
  const lookElsewhere = createElsewhere(set);
  return {
    search,
    /** An icon with a sign, spelled out or in words. It is asked only when the search is not sure. */
    combine: (query, result) =>
      readCombination(set, query) || guessCombination(set, search, query, result),
    /** "steering-wheel is not in the sector of this set…", or null */
    explainMissing(query) {
      const icon = lookElsewhere(query);
      return icon && say.otherSector(icon.name, icon.title[language], icon.sectors);
    },
  };
}

function describe(icon, language, say) {
  const title = icon.title[language];
  const words = [title, ...icon.words[language].slice(0, 2)].join(', ');
  const others = (icon.variants || []).map((key) => `${icon.name}-${key}`);
  return `${icon.name}  ${words}${others.length ? say.alsoDrawn(others) : ''}`;
}

/** One line for each query, short enough for a tool that pays by the word. */
function answerBriefly(query, result, missing, say) {
  if (result.certain) {
    const names = result.icons.slice(0, result.single ? 1 : 2).map((icon) => icon.name);
    return `${query}: ${names.join(', ')}`;
  }
  if (missing) return `${query}: ${missing}`;
  const [closest] = result.icons;
  const state = result.notDrawn ? say.short.notDrawn : say.short.none;
  return `${query}: ${state}${closest ? say.short.closest(closest.name) : ''}`;
}

export function runSearch({ set, names, options, language, say, print }) {
  const text = names.join(' ');
  const queries = text
    .split(',')
    .map((query) => query.trim())
    .filter(Boolean);
  if (!queries.length) throw new UsageError(say.nothingToSearch);
  const { search, explainMissing, combine } = createFinder(set, language, say);
  /** The result of the search, and a combination that nobody has made for this set yet. */
  const ask = (query) => {
    const result = search(query);
    const isSpelled = query.includes('+');
    const found = combine(query, result);
    if (!found) return { result };
    if (found.icon)
      return { result: { ...result, icons: [found.icon], certain: true, single: true } };
    return { result, found, isSpelled, offer: explainCombination(set, found, say) };
  };

  if (options.json) {
    const answers = queries.map((query) => {
      const { result, found, isSpelled } = ask(query);
      const { certain, notDrawn } = result;
      const icons = isSpelled ? [] : result.icons;
      const isPossible = found?.suits;
      return {
        query,
        certain,
        icons: icons.map(({ name, component, title }) => ({ name, component, title })),
        ...(notDrawn ? { notDrawn } : {}),
        ...(isPossible
          ? {
              combine: {
                name: found.name,
                title: found.title,
                command: commandFor(set, found.name),
              },
            }
          : {}),
      };
    });
    print(JSON.stringify(answers, null, 1));
    return;
  }

  if (queries.length > 1) {
    for (const query of queries) {
      const { result, isSpelled, offer } = ask(query);
      const missing = result.certain || offer ? null : explainMissing(query);
      const answer = isSpelled ? query : answerBriefly(query, result, missing, say);
      print(offer ? `${answer}. ${offer}` : answer);
    }
    return;
  }

  const [query] = queries;
  const { result, isSpelled, offer } = ask(query);
  if (isSpelled) {
    print(offer);
    return;
  }
  const { certain, ambiguous, notDrawn } = result;
  const missing = certain || offer ? null : explainMissing(query);
  if (missing) throw new UsageError(missing, 1);
  if (!result.icons.length) {
    throw new UsageError(notDrawn ? say.notDrawn(notDrawn[language], false) : say.none, 1);
  }
  if (notDrawn) print(say.notDrawn(notDrawn[language], true));
  else if (!certain) print(ambiguous ? say.ambiguous : say.noExact);
  // A variant says nothing new when its main icon is already on the list.
  const shown = result.icons.filter(
    (icon, i) => !result.icons.slice(0, i).some(({ name }) => name === icon.variantOf),
  );
  for (const icon of shown.slice(0, certain ? MANY - 1 : MANY))
    print(describe(icon, language, say));
  if (offer) print(offer);
}
