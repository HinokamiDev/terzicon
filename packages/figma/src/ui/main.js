// The window of the plugin: search, choose, add. It reads the set; code.js draws in the file.
/* global document, window, parent */
import { topics } from '../../../terzicon/data/topics.js';
import { createFinder } from '../../../terzicon/src/cli/search.js';
import { packFiles, unpackFiles } from '../pack.js';
import { ROLES, STATES, TWO_TONE } from '../names.js';
import {
  drawingOf,
  forFigma,
  hasTwoTones,
  largeDrawingOf,
  readSet,
  statesOf,
} from '../read-set.js';
import { findSet } from './find-set.js';
import { messages } from './messages.js';

const AT_ONCE = 20; // icons sent to Figma together
const RESULTS = 40;
const GUESSES = 8; // when nothing fits, a long list only hides that

const $ = (id) => document.getElementById(id);
const tell = (message) => parent.postMessage({ pluginMessage: message }, '*');

let language = navigator.language?.startsWith('tr') ? 'tr' : 'en';
let say = messages[language];
let set;
let finder;
let inFile = new Set();
let stopWanted = false;
const chosen = new Set();
const waiting = new Map();

/** Sends something to Figma and waits for the answer. */
const ask = (message, answer) =>
  new Promise((resolve, reject) => {
    waiting.set(answer, { resolve, reject });
    tell(message);
  });

function create(tag, properties = {}, ...children) {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
}

const current = () => ({ state: $('state').value, size: Number($('size').value) });

// --- Icons ---

function picture(icon, { state, size }) {
  const plain = !set.brand;
  const shapes = drawingOf(set, icon, state, size).map(
    ([role, data]) => `<path fill="${plain ? 'currentColor' : set.colors[role]}" d="${data}"/>`,
  );
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${shapes.join('')}</svg>`;
}

function tile(icon) {
  const wanted = current();
  const title = icon.title[language];
  const button = create('button', { type: 'button', className: 'icon', draggable: true });
  button.dataset.name = icon.name;
  button.dataset.size = wanted.size;
  button.innerHTML = picture(icon, wanted);
  button.append(create('span', { textContent: title }));
  const box = create('input', {
    type: 'checkbox',
    className: 'choose',
    checked: chosen.has(icon.name),
    ariaLabel: say.choose(title),
  });
  box.dataset.name = icon.name;
  return create('li', {}, button, box);
}

const list = (icons) => create('ul', {}, ...icons.map(tile));

function browse(icons) {
  return topics.flatMap((topic) => {
    const own = icons.filter((icon) => icon.topic === topic.en);
    if (!own.length) return [];
    return [create('section', {}, create('h2', { textContent: topic[language] }), list(own))];
  });
}

function find(query, hasState) {
  const { icons, certain, ambiguous, notDrawn } = finder.search(query, RESULTS);
  const elsewhere = certain ? null : finder.explainMissing(query);
  const fits = certain || ambiguous;
  const shown = icons.filter(hasState).slice(0, fits ? RESULTS : GUESSES);
  const note = (text) => create('p', { textContent: text });
  const missing = notDrawn && say.notDrawn(notDrawn[language], icons.length > 0);
  if (!icons.length) return [note(elsewhere || missing || say.none)];
  if (!shown.length) return [note(say.noState)];
  const lead = elsewhere || missing || (ambiguous && say.ambiguous) || (!certain && say.closest);
  return [...(lead ? [note(lead)] : []), list(shown)];
}

function showIcons() {
  const { state } = current();
  const hasState = (icon) => state === TWO_TONE || statesOf(icon).includes(state);
  const query = $('search').value.trim();
  $('results').replaceChildren(
    ...(query ? find(query, hasState) : browse(set.icons.filter(hasState))),
  );
}

function showActions() {
  const icons = wantedIcons();
  const update = icons.every(({ name }) => inFile.has(name));
  const label = chosen.size
    ? say[update ? 'updateChosen' : 'saveChosen']
    : say[update ? 'updateAll' : 'saveAll'];
  $('save').textContent = label(icons.length);
  $('clear').hidden = !chosen.size;
  $('results').classList.toggle('choosing', chosen.size > 0);
}

const show = (text) => ($('message').textContent = text);

// --- Set ---

/** Light ink needs dark paper behind it. */
function paperFor(ink) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(ink.slice(at, at + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#1e1e1e' : '#ffffff';
}

function useSet(next) {
  set = next;
  finder = createFinder(set, language, say);
  chosen.clear();
  document.documentElement.style.setProperty(
    '--paper',
    set.brand ? paperFor(set.colors.ink) : 'transparent',
  );
  showEverything();
}

const plainSet = async () =>
  readSet(
    await unpackFiles(
      Uint8Array.from(atob($('plain-set').textContent.trim()), (letter) => letter.charCodeAt(0)),
    ),
  );

async function openFolder(files) {
  let found;
  let next;
  try {
    found = await findSet(files);
    next = found && readSet(found);
  } catch {
    show(say.brokenSet);
    return;
  }
  if (!next) {
    show(say.noSet);
    return;
  }
  useSet(next);
  show(say.hint);
  tell({ type: 'remember', bytes: await packFiles(found) });
}

// --- Language and labels ---

function fillSelect(select, options) {
  const { value } = select;
  select.replaceChildren(
    ...options.map(([key, text]) => create('option', { value: key, textContent: text })),
  );
  if (options.some(([key]) => String(key) === value)) select.value = value;
}

function speak(next) {
  language = next;
  say = messages[language];
}

function showEverything() {
  document.documentElement.lang = language;
  Object.assign($('search'), { placeholder: say.example, ariaLabel: say.search });
  const states = Object.keys(STATES).filter((state) =>
    set.icons.some((icon) => statesOf(icon).includes(state)),
  );
  fillSelect(
    $('state'),
    [...(hasTwoTones(set) ? [TWO_TONE] : []), ...states]
      .sort((a, b) => (b === 'default') - (a === 'default'))
      .map((state) => [state, say.states[state]]),
  );
  fillSelect(
    $('size'),
    set.sizes.map((size) => [size, `${size} px`]),
  );
  $('state').ariaLabel = say.state;
  $('size').ariaLabel = say.size;
  $('language').textContent = say.otherLanguage;
  $('language').lang = language === 'tr' ? 'en' : 'tr';
  $('stop').textContent = say.stop;
  $('clear').textContent = say.clear;
  $('open').textContent = say.open;
  $('open').title = say.openHint;
  $('plain').textContent = say.backToPlain;
  $('plain').hidden = !set.brand;
  $('set-name').textContent = set.brand || say.plainSet;
  $('set-count').textContent = say.icons(set.icons.length);
  $('set-count').hidden = Boolean(set.brand);
  $('colors').replaceChildren(
    ...ROLES.filter((role) => set.colors[role]).map((role) => {
      const dot = create('i', { title: role });
      dot.style.background = set.colors[role];
      return dot;
    }),
  );
  showIcons();
  showActions();
}

// --- Actions ---

const byName = (name) => set.icons.find((icon) => icon.name === name);

const wantedIcons = () =>
  chosen.size ? set.icons.filter(({ name }) => chosen.has(name)) : set.icons;

const insertion = (name) => ({
  icon: forFigma(set, byName(name)),
  options: {
    ...current(),
    colors: set.colors,
    drawing:
      current().state === TWO_TONE
        ? drawingOf(set, byName(name), TWO_TONE, current().size)
        : undefined,
    large: largeDrawingOf(set, byName(name), current().state),
  },
});

async function insert(name) {
  await ask({ type: 'insert', ...insertion(name) }, 'inserted');
}

async function save() {
  const icons = wantedIcons();
  const total = { added: 0, updated: 0, same: 0 };
  stopWanted = false;
  $('saving').hidden = false;
  $('actions').hidden = true;
  $('stop').focus();
  Object.assign($('progress'), { max: icons.length, value: 0 });
  try {
    for (let i = 0; i < icons.length && !stopWanted; i += AT_ONCE) {
      show(say.progress(i, icons.length));
      const part = icons.slice(i, i + AT_ONCE);
      const last = i + AT_ONCE >= icons.length;
      const result = await ask(
        { type: 'save', icons: part.map((icon) => forFigma(set, icon)), colors: set.colors, last },
        'saved',
      );
      for (const key of Object.keys(total)) total[key] += result[key];
      for (const { name } of part) inFile.add(name);
      $('progress').value = i + part.length;
    }
    show([stopWanted && say.stopped, say.result(total)].filter(Boolean).join(' '));
  } finally {
    $('saving').hidden = true;
    $('actions').hidden = false;
    $('save').focus();
    showActions();
  }
}

const run = (action) => action.catch(() => show(say.failed));

$('search').addEventListener('input', showIcons);
$('state').addEventListener('change', showIcons);
$('size').addEventListener('change', showIcons);
$('language').addEventListener('click', () => {
  speak(language === 'tr' ? 'en' : 'tr');
  tell({ type: 'language', language });
  finder = createFinder(set, language, say);
  show(say.hint);
  showEverything();
});
$('results').addEventListener('click', ({ target }) => {
  const icon = target.closest('.icon');
  if (icon) run(insert(icon.dataset.name));
});
$('results').addEventListener('change', ({ target }) => {
  chosen[target.checked ? 'add' : 'delete'](target.dataset.name);
  showActions();
});
// Figma does not see a drag from inside this window, so the window tells where it ended.
$('results').addEventListener('dragend', (event) => {
  const icon = event.target.closest?.('.icon');
  if (!icon || event.view.length === 0) return;
  const data = JSON.stringify(insertion(icon.dataset.name));
  const { clientX, clientY } = event;
  const items = [{ type: 'application/x-terzicon', data }];
  parent.postMessage({ pluginDrop: { clientX, clientY, items } }, '*');
});
$('save').addEventListener('click', () => run(save()));
$('stop').addEventListener('click', () => (stopWanted = true));
$('clear').addEventListener('click', () => {
  chosen.clear();
  showIcons();
  showActions();
});
$('open').addEventListener('click', () => $('folder').click());
$('folder').addEventListener('change', async ({ target }) => {
  await openFolder([...target.files]);
  target.value = '';
});
$('plain').addEventListener('click', async () => {
  useSet(await plainSet());
  show(say.hint);
  tell({ type: 'remember' });
});

const answers = {
  async start({ saved, language: last }) {
    if (messages[last]) speak(last);
    const files = saved && (await unpackFiles(saved).catch(() => null));
    useSet(files ? readSet(files) : await plainSet());
    show(say.hint);
    $('search').focus();
  },
  // A drop has no question to answer, so every icon that arrives is announced here.
  inserted({ name, instance }) {
    show(say.inserted(byName(name).title[language], instance));
  },
  'in-file'({ icons }) {
    inFile = new Set(icons);
    if (set) showActions();
  },
  failed({ action, detail }) {
    if (action === 'remember') show(say.notRemembered);
    for (const { reject } of waiting.values()) reject(new Error(detail));
    waiting.clear();
  },
};

window.onmessage = ({ data }) => {
  const message = data.pluginMessage;
  if (!message) return;
  answers[message.type]?.(message);
  waiting.get(message.type)?.resolve(message);
  waiting.delete(message.type);
};

tell({ type: 'open' });
