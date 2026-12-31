// The icon list: search in plain words, and a filter for sectors. The word list loads only when
// someone uses them.
import { sectors } from '../../packages/terzicon/data/sectors.js';
import { normalize } from '../../packages/terzicon/src/search/language.js';
import { guessCombination, readCombination } from '../../packages/terzicon/src/search/combine.js';
import { createSearch } from '../../packages/terzicon/src/search/search.js';
import { showAnswer } from './answer.js';
import { sectorName, texts } from './i18n.js';
import { isOwnOf } from './look.js';
import {
  announce,
  chosenNames,
  isChoosing,
  onlyChosen,
  openSelection,
  showSelection,
} from './selection.js';
import { keepTogether } from './typesetting.js';

const language = document.documentElement.lang;
const text = texts[language];
const $ = (selector) => document.querySelector(selector);

const LOGOS = 'logos';
const narrow = matchMedia('(max-width: 50rem)');
const touch = matchMedia('(pointer: coarse)');

const input = $('#q');
const found = $('#found');
const all = $('#all');
const status = $('#result');
const everything = status.textContent;
const sections = [...all.children];
const items = [...all.querySelectorAll('li')];
const itemOf = new Map(items.map((item) => [item.dataset.name, item]));
const chips = [...document.querySelectorAll('[data-sector]')];

const address = new URLSearchParams(location.search);
const wanted = address.get('sector');
let sector = chips.some((chip) => chip.dataset.sector === wanted) ? wanted : '';

let loading;
const load = () =>
  (loading ??= Promise.all(
    ['/icons.json', '/search.json'].map(async (file) => (await fetch(file)).json()),
  ).then(([{ icons }, { phrases, ...rest }]) => {
    const none = { en: [], tr: [] };
    const complete = icons.map((icon) => ({ ...icon, phrases: phrases[icon.name] || none }));
    return { icons, search: createSearch({ icons: complete, ...rest }) };
  }));

/** "Logos" stands among the sectors, but it is a kind of icon. */
const isInside = (icon) => !sector || (sector === LOGOS ? !!icon.logo : isOwnOf(icon, sector));
const filterName = () => (sector === LOGOS ? text.logos : sectorName(sector, language));

/** One or two letters say little: names that begin with them, and a logo of that name such as X. */
function searchBeginnings(icons, search, letters) {
  const start = letters.toLocaleLowerCase(language);
  const exact = search(letters, 3);
  const begins = icons.filter(({ title, label }) =>
    [title, label].some((it) =>
      it[language]
        .toLocaleLowerCase(language)
        .split(/[\s,]+/)[0]
        .startsWith(start),
    ),
  );
  const byLength = (a, b) => a.title[language].length - b.title[language].length;
  // "Ev" and "wc" are whole words already.
  const first = exact.likely && exact.isWord ? exact.icons.slice(0, 1) : [];
  return {
    icons: [...new Set([...first, ...begins.sort(byLength)])].slice(0, 40),
    certain: true,
    likely: !!first.length,
  };
}

/** "umbrella off" and "umbrella+off": an icon with a sign, when the search has no sure answer. */
function searchCombination(icons, search, query, result) {
  if (!query) return null;
  const set = { icons };
  const made = readCombination(set, query) || guessCombination(set, search, query, result);
  if (made?.icon) return made.icon;
  if (!made?.suits) return null;
  const { base, sign, title } = made;
  return { name: base.name, title, label: title, sign };
}

/** Sections with the most icons of the chosen sector come first. */
function orderSections(inside) {
  if (!sector || sector === LOGOS) return sections;
  const own = new Set(sectors[sector].order);
  const weigh = (section) => {
    const names = [...section.querySelectorAll('li')]
      .map((item) => item.dataset.name)
      .filter((name) => inside.has(name));
    const mine = names.filter((name) => own.has(name)).length;
    return mine && mine + mine / names.length;
  };
  return [...sections].sort(
    (a, b) => weigh(b) - weigh(a) || sections.indexOf(a) - sections.indexOf(b),
  );
}

/** Several names at once, "cart, return, size guide": the best answer to each of them. */
function searchList(search, words) {
  const answers = words.map((word) => ({ word, result: search(word, 1) }));
  const isAnswer = ({ result }) => result.icons.length && result.likely;
  return {
    icons: answers.filter(isAnswer).map(({ result }) => result.icons[0]),
    missing: answers.filter((answer) => !isAnswer(answer)).map(({ word }) => word),
  };
}

function describe(result, names, logos, query) {
  const count = names - logos;
  if (result?.missing) {
    const { missing } = result;
    return [text.fromList(names), ...(missing.length ? [text.notInList(missing)] : [])].join('. ');
  }
  if (result?.notDrawn) {
    // Its name only when that is what was typed: nobody asked for "Two hearts" with "love".
    const name = result.notDrawn[language];
    const asked = normalize(query);
    const isNamed = normalize(name)
      .split(' ')
      .some((word) => word.length > 2 && asked.includes(word.slice(0, 5)));
    return text.notDrawn(isNamed && name, names);
  }
  if (!names) return sector ? text.notInFilter(filterName()) : text.noIcon;
  if (!query && !sector) return everything;
  if (!query && sector !== LOGOS) return text.ownResults(count, filterName());
  if (!query || result.certain) return text.results(count, logos);
  return result.ambiguous ? text.several(names) : text.closest(names);
}

async function update({ keepAddress = true } = {}) {
  const { icons: everyIcon, search } = await load();
  const icons = everyIcon.filter((icon) => !icon.variantOf); // a variant is on the page of its icon
  const query = input.value.trim();
  const words = query.split(',').map((word) => word.trim());
  const isList = words.filter(Boolean).length > 1;
  const inside = new Set(icons.filter(isInside).map(({ name }) => name));
  const single = () => {
    if (!query) return null;
    return query.length < 3 ? searchBeginnings(icons, search, query) : search(query, 40);
  };
  const picked = onlyChosen()
    ? { icons: icons.filter(({ name }) => chosenNames().has(name)) }
    : null;
  let result = picked || (isList ? searchList(search, words.filter(Boolean)) : single());
  const made = picked || isList ? null : searchCombination(everyIcon, search, query, result);
  // That is the answer. The icons it is made of are close enough to stand below it.
  if (made) result = { icons: result.icons.slice(0, 5), certain: true };

  all.hidden = !!result;
  let count;
  let isAnswer = false;
  if (result) {
    const names = new Set(
      result.icons
        .map((icon) => icon.variantOf || icon.name)
        .filter((name) => picked || inside.has(name)),
    );
    count = names.size;
    // One question gets one large answer. While somebody chooses, all of them are for ticking.
    const [first] = names;
    const answer = made || (result.likely && everyIcon.find(({ name }) => name === first));
    isAnswer = !!answer && !picked && !isList && !isChoosing();
    showAnswer(isAnswer ? answer : null, { isCertain: result.certain || !!made });
    if (isAnswer) names.delete(answer.sign && !answer.base ? '' : answer.name);
    found.hidden = !names.size;
    $('#others').hidden = !isAnswer || !names.size;
    found.replaceChildren(
      ...[...names].map((name) => {
        const copy = itemOf.get(name).cloneNode(true);
        copy.hidden = false; // a filter may have hidden the one in the list
        return copy;
      }),
    );
  } else {
    showAnswer(null);
    found.hidden = true;
    $('#others').hidden = true;
    all.append(...orderSections(inside));
    for (const item of items) item.hidden = !inside.has(item.dataset.name);
    for (const section of sections) section.hidden = !section.querySelector('li:not([hidden])');
    count = inside.size;
  }
  const shown = result ? result.icons.map((icon) => icon.variantOf || icon.name) : [...inside];
  const logos = new Set(shown.filter((name) => name.startsWith('logo-') && inside.has(name))).size;
  const message = picked ? text.selected(count) : describe(result, count, logos, query);
  $('#in-all').hidden = !(query && sector && !count && (result.icons?.length || result.notDrawn));
  status.textContent = keepTogether(message, { language });
  const heard = isAnswer ? `${$('#answer-title').textContent}. ${message}` : message;
  if (keepAddress) announce(heard);
  document.documentElement.toggleAttribute('data-searching', !!query);
  showSelection();

  for (const chip of chips) {
    chip.setAttribute('aria-pressed', String(chip.dataset.sector === sector));
  }
  if (!keepAddress) return;
  const next = new URLSearchParams();
  if (query) next.set('q', query);
  if (sector) next.set('sector', sector);
  history.replaceState(null, '', next.size ? `?${next}` : location.pathname);
}

input.value = address.get('q') || '';
/** The answer comes up beside the box. On a phone the keyboard would hide it otherwise. */
function bringUp() {
  const bar = parseFloat(getComputedStyle(input.parentElement).top) || 0;
  const top = scrollY + $('.say').getBoundingClientRect().bottom - bar;
  if (scrollY > top || (narrow.matches && input.value)) scrollTo({ top, behavior: 'instant' });
}
input.addEventListener('focus', () => load().catch(() => (loading = null)), { once: true }); // ready sooner
input.addEventListener('input', async () => {
  onlyChosen(false);
  await update();
  bringUp();
});
$('#filter').addEventListener('submit', () => touch.matches && input.blur()); // the keyboard goes
$('#in-all').addEventListener('click', () => {
  sector = '';
  update();
  input.focus();
});
addEventListener(
  'selection-view',
  () => (input.value || onlyChosen() || !found.hidden) && update(),
);
for (const chip of chips) {
  chip.addEventListener('click', () => {
    sector = chip.dataset.sector;
    onlyChosen(false);
    update();
  });
}
if (input.value || sector) update({ keepAddress: false });

const sent = new Set((address.get('icons') || '').split(','));
openSelection(items.map((item) => item.dataset.name).filter((name) => sent.has(name)));

// The menu beside the documentation leads here with a sector: mark the one that is open.
for (const link of document.querySelectorAll('.sidebar-content a[href*="/icons/"]')) {
  const isHere = (new URL(link.href).searchParams.get('sector') || '') === sector;
  if (isHere) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
}
