// Finds an icon from what an ordinary person types, in English or Turkish: "where is my order",
// "kargom nerede", "calender". No dependencies; it runs in the browser too.
//
// The set also knows concepts that are not drawn yet. They compete with the rest, so the answer can
// be "not drawn yet" instead of a wrong icon.
//
// The numbers below were chosen on one half of the exam in /tools/search-exam and checked on the
// other half. Four rules keep the search from getting worse as the set grows:
//   1. A word nobody knows does not count as the most important word of the query.
//   2. When a word exists as it is, a match by its root alone is weak evidence.
//   3. A phrase belongs first to the icon that has it as a main word, then to icons that only
//      mention it. A word that many phrases of an icon share is its essence; one mention may be luck.
//   4. Certainty is a clear lead over the second icon, not a high score.
import {
  LIGHT_WORDS,
  STOP_WORDS,
  distance,
  englishRootOf,
  normalize,
  rootOf,
  stemsOf,
} from './language.js';
import { createLogoSearch } from './logos.js';

const STOP_WORD_WEIGHT = 0.15;
const LIGHT_WORD_WEIGHT = 0.35;
const UNKNOWN_WORD = 0.8;
const ROOT_ONLY = 0.7;
const SIMILAR_WORD = 0.9;
const SAME_STEM = 0.9;
const STEM_OF_KNOWN = 0.7;
const ESSENCE = 0.5;
const ESSENCE_HALFWAY = 1.5;
const MENTIONED = 0.82; // everyday phrases, compared to main words
const SWITCHED_OFF = 0.5; // who wants a camera that is off, says so
const NAME_OF_ANOTHER = 0.85; // a word that is the name of a different icon

const EXACT_PHRASE = 10;
const COMMON_WORD = 2; // among icons that share a one-word phrase, for the one that uses it most
const COMMON_WORD_HALFWAY = 3;
const WITHOUT_MARKS = 0.94;
const OTHER_SPELLING = 0.8; // "sort" is no "şort", when "sort" is a word as well
const LOWEST_SCORE = 1.6;
const NOT_DRAWN_SCORE = 4.2;
const CERTAIN_SCORE = 5.4;
const NAME_SCORE = 12; // the query is the name of the icon
const CERTAIN_LEAD = 0.8;
const LIKELY_SCORE = 4; // from here on the first icon is the right one seven times out of ten
const NEAR_AN_ANSWER = 0.58;
const NEAR_A_MISSING_ONE = 0.68; // a wrong neighbor is worse than none

const NEGATION =
  /\b(not|never|didnt|didn|doesnt|doesn|isnt|isn|wont|cant|don|dont|yok|degil|[a-z]+m[aeiu](di|dim|dik|dilar|diler|mis|z|yor|yorum|dan|den))\b/;
const PICTURE_WORDS = /\b(image|picture|resim|resmi)\b/;

const split = (text) => text.split(' ').filter(Boolean);
const withoutStopWords = (text) => {
  const all = split(text);
  const meaningful = all.filter((word) => !STOP_WORDS.has(word));
  return meaningful.length ? meaningful : all;
};
const hasMeaning = (text) => split(text).some((word) => !STOP_WORDS.has(word));
const wordsOf = (text) => (hasMeaning(text) ? split(text) : withoutStopWords(text));

/** Takes turns between two lists, so that both languages stay near the top. */
export const interleave = (a, b) =>
  Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]])
    .flat()
    .filter(Boolean);

/** Phrases of one icon as [text, weight, exact match factor], the strongest first. */
function weightedPhrases({ name, title, words, phrases, variantOf }) {
  const fade = (list, from, drop, over, factor) =>
    list.map((text, i) => [text, from - drop * Math.min(1, i / over), factor]);
  return [
    [title.tr, 1.25],
    ...(name ? [[name.replace(/-/g, ' '), 1.2]] : []),
    ...(variantOf ? [] : [[title.en, 1.2]]),
    ...fade([...words.tr, ...words.en], 1.12, 0.3, 24),
    ...fade(interleave(phrases.tr, phrases.en), 1.05, 0.1, 60, MENTIONED),
  ];
}

const EMPTY = { en: [], tr: [] };

function buildIndex(icons, notDrawn) {
  const byPhrase = new Map(); // phrase → [document, weight, as written]
  const byWord = new Map(); // word, ~root or ^English root → [document, phrase, weight]
  const add = (map, key, value) => {
    if (map.has(key)) map.get(key).push(value);
    else map.set(key, [value]);
  };

  const names = new Map();
  for (const icon of icons) {
    if (icon.variantOf) continue;
    for (const title of [icon.title.tr, icon.title.en]) {
      const key = normalize(title);
      if (!names.has(key)) names.set(key, icon.name);
    }
  }

  const documents = [
    ...icons.filter((icon) => !icon.variantOf || icon.words.en.length || icon.words.tr.length),
    ...notDrawn.map(({ name, words = EMPTY, phrases = EMPTY, nearest }) => ({
      title: name,
      words,
      phrases,
      nearest,
      notDrawn: true,
    })),
  ].map((entry, number) => {
    const seen = new Set();
    const phrases = [];
    for (const [text, base, factor = 1] of weightedPhrases(entry)) {
      const phrase = normalize(text || '');
      if (!phrase || seen.has(phrase)) continue;
      seen.add(phrase);
      const owner = names.get(phrase);
      const borrowed =
        factor === 1 && base < 1.15 && owner && owner !== (entry.variantOf || entry.name);
      const weight = borrowed ? base * NAME_OF_ANOTHER : base;
      const exact = weight * (borrowed ? MENTIONED : factor);
      phrases.push({ words: wordsOf(phrase), weight });
      add(byPhrase, phrase, [number, exact, String(text).toLocaleLowerCase('tr')]);
      // In a question "image" is only a way to say icon. In the name "Image file" it is the point:
      // without it that icon would answer to every "file".
      const core = PICTURE_WORDS.test(phrase) ? phrase : withoutStopWords(phrase).join(' ');
      if (core !== phrase) add(byPhrase, core, [number, exact * 0.97]);
    }
    return { entry, phrases };
  });

  const usage = new Map();
  documents.forEach(({ phrases }, number) => {
    const roots = new Set();
    phrases.forEach(({ words }, position) => {
      for (const word of words) {
        const root = `~${rootOf(word)}`;
        roots.add(root);
        add(byWord, word, [number, position, 1]);
        add(byWord, root, [number, position, 0.92]);
        add(byWord, `^${englishRootOf(word)}`, [number, position, 0.88]);
      }
    });
    for (const root of roots) usage.set(root, (usage.get(root) || 0) + 1);
  });

  /** Between 0 and 1: a word that few icons use says more. */
  const total = documents.length;
  const importance = (word) =>
    STOP_WORDS.has(word)
      ? STOP_WORD_WEIGHT
      : Math.log(1 + total / (0.6 + (usage.get(`~${rootOf(word)}`) || 0))) /
        Math.log(1 + total / 1.6);

  // "Sepete ekle" also speaks of "sepet", as soon as that is a word of the dictionary.
  for (const [word, places] of [...byWord]) {
    if (!/^[a-z]/.test(word) || STOP_WORDS.has(word)) continue;
    const stem = stemIn({ byWord }, word);
    if (!stem) continue;
    const longer = places.filter(([, , weight]) => weight === 1);
    byWord.get(stem).push(...longer.map(([number, position]) => [number, position, SAME_STEM]));
  }

  const vocabulary = [...byWord.keys()].filter((key) => /^[a-z0-9]{4,}$/.test(key));
  return { documents, byPhrase, byWord, importance, vocabulary };
}

/** The longest word of the dictionary that is left when the endings come off: "sepetime" → "sepet". */
const stemIn = ({ byWord }, word) =>
  stemsOf(word).find((stem) => byWord.has(stem) && !STOP_WORDS.has(stem));

/**
 * Every phrase that contains a word of the query: as it is, by its root, by its beginning, or with a
 * typing error. Returns strengths by "document:phrase".
 */
function findWord(index, word) {
  const { byWord, importance, vocabulary } = index;
  const strengths = new Map();
  const take = (key, factor) => {
    for (const [document, phrase, weight] of byWord.get(key) || []) {
      const place = `${document}:${phrase}`;
      const strength = weight * factor;
      if (!(strengths.get(place) >= strength)) strengths.set(place, strength);
    }
  };
  if (STOP_WORDS.has(word)) {
    take(word, 1);
    return { strengths, weight: importance(word) };
  }

  const known = byWord.has(word);
  const misspelled =
    !known &&
    word.length >= 5 &&
    vocabulary.some(
      (other) =>
        other[0] === word[0] &&
        distance(word, other, 1) === 1 &&
        !other.startsWith(word) &&
        !word.startsWith(other),
    );
  take(word, 1);
  const stem = stemIn(index, word);
  if (stem) take(stem, known ? STEM_OF_KNOWN : SAME_STEM);
  take(`~${rootOf(word)}`, misspelled ? 0.6 : known ? ROOT_ONLY : 1);
  take(`^${englishRootOf(word)}`, 1);
  if (known) return { strengths, weight: importance(word) };

  const rootKnown = strengths.size > 0 && !misspelled;
  const trust = (misspelled ? 1.1 : strengths.size ? 0.55 : 1) * SIMILAR_WORD;
  let heaviest = 0;
  const corrections = [];
  const completions = [];
  for (const other of word.length >= 3 ? vocabulary : []) {
    if (other.startsWith(word) && other.length - word.length <= 5) {
      take(other, 0.86 * trust); // the word may not be finished yet
      heaviest = Math.max(heaviest, importance(other));
      completions.push(other);
      continue;
    }
    if (word.length < 4) continue;
    const errors = distance(word, other, word.length >= 8 ? 2 : 1);
    if (errors === Infinity) continue;
    const sameStart = other[0] === word[0];
    heaviest = Math.max(heaviest, importance(other));
    if (errors === 1 && sameStart) corrections.push(other);
    const strength =
      (errors === 1 ? 0.78 : 0.6) * trust * (sameStart ? 1 : 0.6) * (word.length === 4 ? 0.6 : 1);
    take(other, strength);
    take(`~${rootOf(other)}`, strength * 0.95);
  }
  const weight = rootKnown ? importance(word) : heaviest ? heaviest * UNKNOWN_WORD : 0.4;
  // The most common word is meant, without its endings: "septe" is "sepet" rather than "sepete". A
  // word that somebody is still typing comes before a wrong one: "karg" is "kargo" and not "kare".
  const meant = completions.length ? completions : corrections;
  const common = meant.sort((a, b) => importance(a) - importance(b))[0];
  const stems = common ? stemsOf(common) : [];
  const correction = meant.find((other) => stems.includes(other)) || common;
  return { strengths, weight, correction };
}

/** Scores of every document for a query, the best first. */
function score(index, query, text) {
  const { documents, byPhrase, importance } = index;
  const scores = new Map();
  const raise = (document, value) => {
    if (!(scores.get(document) >= value)) scores.set(document, value);
  };

  // The whole query is a phrase we know.
  const asWritten = text.trim().toLocaleLowerCase('tr');
  const exact = new Set();
  const same = byPhrase.get(query) || [];
  const isWord = same.some(([, , written]) => written === asWritten);
  for (const [document, weight, written] of same) {
    // "bag" is no "bağ": without its marks a word is only a likely match.
    const isAsWritten = written === asWritten;
    if (written && (isAsWritten || !isWord)) exact.add(document);
    raise(
      document,
      EXACT_PHRASE * weight * (isAsWritten ? 1 : isWord ? OTHER_SPELLING : WITHOUT_MARKS) +
        (isAsWritten ? 0.6 : 0),
    );
  }
  const core = withoutStopWords(query);
  for (const [document, weight] of byPhrase.get(core.join(' ')) || []) {
    raise(document, 9.6 * weight);
  }

  const words = wordsOf(query);
  const found = words.map((word) => findWord(index, word));
  const corrected = words.map((word, i) => found[i].correction || word).join(' ');
  if (corrected !== words.join(' ')) {
    for (const [document, weight] of byPhrase.get(corrected) || []) raise(document, 8.4 * weight);
  }

  const weights = words.map(
    (word, i) =>
      found[i].weight * (core.length > 1 && LIGHT_WORDS.has(word) ? LIGHT_WORD_WEIGHT : 1),
  );
  const total = weights.reduce((sum, w) => sum + w, 0) || 1;

  const places = new Map(); // "document:phrase" → strength of each query word
  const best = new Map(); // document → best strength of each query word
  const mentions = found.map(({ strengths }, i) => {
    const count = new Map();
    for (const [place, strength] of strengths) {
      const [document, phrase] = place.split(':').map(Number);
      if (strength >= 0.6) count.set(document, (count.get(document) || 0) + 1);
      if (!places.has(place)) places.set(place, { document, phrase, matches: new Map() });
      places.get(place).matches.set(i, strength);
      if (!best.has(document)) best.set(document, []);
      if (!(best.get(document)[i] >= strength)) best.get(document)[i] = strength;
    }
    return count;
  });
  const essence = (i, document) => {
    const times = mentions[i].get(document) || 1;
    const share = ((1 + ESSENCE_HALFWAY / 6) * times) / (times + ESSENCE_HALFWAY);
    return 1 - ESSENCE + ESSENCE * share;
  };

  for (const { document, phrase, matches } of places.values()) {
    const { words: phraseWords, weight } = documents[document].phrases[phrase];
    let matched = 0;
    for (const [i, strength] of matches) matched += weights[i] * strength;
    const phraseTotal = phraseWords.reduce((sum, word) => sum + importance(word), 0);
    const share = matched / total; // how much of the query this phrase explains
    const fullness = Math.min(1, matched / Math.max(phraseTotal, 0.01));
    const anywhere =
      best
        .get(document)
        .reduce(
          (sum, strength, i) => sum + (strength || 0) * essence(i, document) * weights[i],
          0,
        ) / total;
    raise(document, weight * (1.8 * share + 1.6 * share * fullness + 5.8 * anywhere));
  }

  // "Bag" is one phrase of a briefcase, but what a handbag is all about. It changes the order only:
  // being used often does not make an answer more certain.
  const uses = core.length === 1 && mentions[words.indexOf(core[0])];
  const common = (document) => {
    const times = (exact.has(document) && uses && uses.get(document)) || 0;
    return (COMMON_WORD * times) / (times + COMMON_WORD_HALFWAY);
  };

  // Between equals the plain icon comes first: "Cart" before "Add to cart".
  return [...scores]
    .map(([document, value]) => {
      const { entry } = documents[document];
      const penalty =
        (entry.notDrawn ? 0 : -0.12) +
        0.06 * (entry.title.tr.split(' ').length - 1) +
        (entry.variantOf ? 0.45 : 0) +
        (entry.base ? 0.35 : 0) +
        (entry.name?.endsWith('-off') ? SWITCHED_OFF : 0);
      return {
        entry,
        value: value - penalty + common(document),
        plain: value - penalty,
        // One word that stands in one phrase of an icon, as "halal" in "halal meat", says little.
        hasWord: best.get(document)?.some((strength) => strength >= SAME_STEM),
        isAside: core.length === 1 && !exact.has(document) && !(uses?.get(document) > 1),
        document,
      };
    })
    .sort((a, b) => b.value - a.value || a.document - b.document);
}

const NOTHING = {
  icons: [],
  certain: false,
  likely: false,
  single: false,
  ambiguous: false,
  notDrawn: null,
};

/**
 * @param {object} data
 * @param {object[]} data.icons     entries of icons.json
 * @param {object[]} data.notDrawn  concepts the set does not have yet
 * @param {object} data.aliases     names in other sets: { "chevron.right": "chevron-right" }
 */
export function createSearch({ icons, notDrawn = [], aliases = {} }) {
  const index = buildIndex(
    icons.filter(({ logo }) => !logo),
    notDrawn,
  );
  const withLogos = createLogoSearch(icons);
  const byName = new Map(icons.map((icon) => [icon.name, icon]));

  /** Icon for a name from SF Symbols or Lucide: "chevron.right", "heart.fill", "trash-2". */
  function findAlias(text) {
    let name = text.trim().toLowerCase();
    if (!/^[a-z0-9]+([.-][a-z0-9]+)*$/.test(name)) return null;
    for (;;) {
      if (Object.hasOwn(aliases, name)) return byName.get(aliases[name]) || null;
      const shorter = name.replace(/\.(fill|circle|square)$/, '');
      if (shorter === name) return null;
      name = shorter;
    }
  }

  function searchPhrases(text, limit) {
    const query = normalize(text);
    if (!query) return NOTHING;
    const ranked = score(index, query, text);
    if (!ranked.length || ranked[0].value < LOWEST_SCORE) return NOTHING;

    // A missing concept that only mentions the words gives way to a drawn icon that fits as well:
    // "holiday" is a hotel or a tent, and not "Palm tree: not drawn yet".
    const [top] = ranked;
    const isVague = top.entry.notDrawn && top.plain < NAME_SCORE;
    const drawn = isVague && ranked.find(({ entry }) => !entry.notDrawn);
    const first = drawn && drawn.value >= top.value * 0.9 ? drawn : top;
    const missing = first.entry.notDrawn && first.value >= NOT_DRAWN_SCORE ? first.entry : null;
    const family = ({ variantOf, name }) => variantOf || name;
    const second =
      ranked.find(({ entry }) => !entry.notDrawn && family(entry) !== family(first.entry))?.value ||
      0;
    const { value, plain } = first;
    const lead = second <= value * CERTAIN_LEAD;
    // "Did not arrive" shares its words with "arrived".
    const isDenied = plain < EXACT_PHRASE && NEGATION.test(query);
    const certain =
      !missing &&
      !isDenied &&
      !first.entry.notDrawn &&
      (plain >= NAME_SCORE || // the name of the icon
        (plain >= 10.5 && second <= value * 0.96) || // one of its main words
        (plain >= CERTAIN_SCORE && lead));
    // After a clear answer only what comes near it helps. When nothing is clear, a longer list does.
    const isPhrase = plain >= EXACT_PHRASE * MENTIONED;
    const nearness = missing ? NEAR_A_MISSING_ONE : certain || isPhrase ? NEAR_AN_ANSWER : 0.42;
    const likely = certain || (!missing && !first.isAside && plain >= LIKELY_SCORE);
    // Nobody reads forty guesses.
    const most = Math.min(limit, likely ? 24 : 8);
    let found = ranked
      .filter(({ entry, value: own }) => !entry.notDrawn && own >= first.value * nearness)
      .filter((it) => !isPhrase || !first.hasWord || it.hasWord) // beside a known word, not what is spelled like it
      .slice(0, most)
      .map(({ entry }) => entry);
    const nearest = (missing?.nearest || []).map((name) => byName.get(name)).filter(Boolean);
    found = [...new Set([...nearest, ...found])].slice(0, most);
    return {
      icons: found,
      certain,
      likely,
      isWord: isPhrase,
      single: certain && lead,
      ambiguous: !certain && !missing && value >= 9,
      notDrawn: missing ? missing.title : null,
    };
  }

  /**
   * @returns {{ icons: object[], certain: boolean, likely: boolean, single: boolean, ambiguous: boolean,
   *   notDrawn: { en: string, tr: string } | null }}
   *   `certain`: the first icon is the answer. `likely`: it probably is. `single`: nothing else comes close.
   *   `ambiguous`: several icons fit equally well. `notDrawn`: the set has no icon for this yet.
   */
  return function search(text, limit = 5) {
    const alias = findAlias(text);
    const only = (rest) => ({
      ...NOTHING,
      icons: [alias, ...rest.filter((icon) => icon !== alias)].slice(0, limit),
      certain: true,
      likely: true,
      single: true,
    });
    // A name with a dot or a dash comes from another set. A plain word, such as "mail" or "bolt",
    // goes there only when the search itself is not sure.
    if (alias && /[.-]/.test(text)) return only([]);
    const result = withLogos(text, searchPhrases(text, limit), limit);
    return alias && !result.certain ? only(result.icons) : result;
  };
}

/** The one icon a person means by a name, a title or a main word; null when it is not clear. */
export function findIcon({ icons, aliases = {} }, text) {
  const wanted = normalize(text);
  const exact =
    icons.find(({ name }) => name === text) ||
    (/[.-]/.test(text) && icons.find(({ name }) => name === aliases[text.toLowerCase()])) ||
    icons.find(({ name }) => normalize(name) === wanted) ||
    icons.find(({ title }) => normalize(title.en) === wanted || normalize(title.tr) === wanted);
  if (exact) return exact;
  const byWord = icons.filter(({ words }) =>
    [...words.en, ...words.tr].some((word) => normalize(word) === wanted),
  );
  return byWord.length === 1 ? byWord[0] : null;
}
