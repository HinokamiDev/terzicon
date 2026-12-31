// The page of one icon. What the visitor sets here shows at once and is exactly what the button gives.
import { copyText, labelOf } from './clipboard.js';
import { codeSamples } from './code-samples.js';
import { effectsOf } from './effects.js';
import { exampleBrands } from './example-brands.js';
import { titleOf } from '../../packages/draw/combine.js';
import { componentName } from '../../packages/terzicon/src/set/component-name.js';
import { commandFor } from './frameworks.js';
import { formats } from './icon-code.js';
import { texts } from './i18n.js';
import {
  FIRST_SECTOR,
  OWN_LOOK,
  adjust,
  combination,
  drawExactly,
  drawingFor,
  hasFaceFor,
  paperFor,
  paperOf,
  presetBrand,
  settingsOf,
  signsOf,
  statesOf,
  svgToCopy,
  textSize,
  wordColor,
} from './look.js';
import { saveBrand } from './saved-brand.js';
import { complete, currentBrand } from './share.js';
import { download, loadFlattener } from './svg-files.js';

const $ = (selector) => document.querySelector(selector);
const language = document.documentElement.lang;
const text = texts[language];
const { name, component, label: plainLabel, ownColor } = $('#workshop').dataset;
/** What can be set for this icon: a logo has no corners, and some icons no place for a second color. */
const KEYS = ['corner', 'weight', 'ink', 'accent'].filter((key) => $(`#set-${key}`));
const FORMAT_KEY = 'terzicon-format';
const HERE_KEY = `terzicon-icon-${name}`;

const read = (storage, key) => {
  try {
    return storage.getItem(key);
  } catch {
    return null; // Not remembered then.
  }
};
const remember = (storage, key, value) => {
  try {
    storage.setItem(key, value);
  } catch {
    // Not remembered then.
  }
};

let saved =
  currentBrand() ||
  complete({
    site: null,
    example: OWN_LOOK,
    sector: FIRST_SECTOR,
    base: presetBrand(FIRST_SECTOR),
    overrides: {},
    reasons: {},
  });

const isSame = (a, b) =>
  typeof a === 'number' ? Math.abs(a - b) < 0.006 : a.toUpperCase() === b.toUpperCase();
/** Many brands have one color only. Then there is nothing to show in a second one. */
const hasAccent = ({ ink, accent }) => !isSame(ink, accent);

/** What the brand of the visitor came with, before anything was changed by hand. */
const suggested = saved.suggested || settingsOf(saved.brand);
/** The changes that lead to it. A brand can have corners of two kinds, which one number cannot say. */
const toSuggested = Object.fromEntries(
  Object.entries(suggested).filter(([key, value]) => !isSame(value, settingsOf(saved.base)[key])),
);

let ground = saved.overrides; // where this icon starts: at the set, or at what was suggested
let here = {}; // changes for this icon only
let brand = saved.brand;
let plain = drawingFor(brand, name); // "cart" is a bag or has wheels, depending on the brand
let drawn = plain; // with the sign that was added
let label = plainLabel;
let code = '';
/** What each setting does for the picture on the stage. */
let effects = { corner: null, weight: null, ink: true, accent: true };

// What was changed for this icon stays while the window is open, also after a visit to another one.
const kept = JSON.parse(read(sessionStorage, HERE_KEY) || 'null');
if (kept?.base === JSON.stringify(settingsOf(saved.base))) {
  ({ here } = kept);
  if (kept.isSuggested) ground = toSuggested;
}

const chosen = (group) => $(`[name=${group}]:checked`).value;
const settings = () => {
  const kind = chosen('kind');
  return kind === 'text'
    ? { state: 'default', textWeight: +chosen('text-weight') }
    : { state: kind === 'own' ? 'default' : kind, size: +chosen('size') };
};
/** The brand for one kind of picture: a logo can also have the color of its owner. */
const dressed = (kind) => (kind === 'own' ? { ...brand, ink: ownColor } : brand);
/** Only the own color of a logo may need another paper. A brand is always seen on its own. */
const paperOn = (kind) => (kind === 'own' ? paperFor(dressed(kind)) : paperOf(brand));
const number = (value) => value.toLocaleString(language, { maximumFractionDigits: 2 });

function showSource() {
  const words = () => {
    if (saved.site) return text.sourceSite(saved.site);
    if (saved.fromMap) return text.sourceMap;
    if (exampleBrands[saved.example]) return text.sourceExample(exampleBrands[saved.example].name);
    return Object.keys(saved.overrides).length ? text.sourceHand : text.sourceOwn;
  };
  $('#source-name').textContent = words();
}

/** Only what changes the picture is there to be set. One color can always get a second one. */
const canSet = (key, now) => {
  if (key === 'corner' || key === 'weight') return !!effects[key];
  if (chosen('kind') === 'own') return false; // the color of the owner
  if (!hasAccent(now)) return key === 'ink' || !ownColor;
  return effects[key];
};

/** A value as this icon shows it: past the end of a slider it gets no rounder and no heavier. */
const shownValue = (key, value) =>
  typeof value === 'number' ? number(Math.min(value, effects[key][1])) : value;

/** Settings that look different from the ones of `other` on this picture. */
let differing = [];
const differences = (open, now, other) =>
  open.filter((key) => {
    if (key === 'accent' && hasAccent(now) !== hasAccent(other)) return true;
    if (key === 'accent' && !hasAccent(now)) return false;
    return shownValue(key, now[key]) !== shownValue(key, other[key]);
  });

let applied = ''; // the names of what just went to the whole set
/** How this icon and the set differ, and the button that makes them the same. */
function showDifference(changed) {
  const isBack = differing.length > 0 && !changed.length; // it went back, the set did not
  $('#only-here').hidden = !differing.length && !applied;
  $('#whole-set').hidden = !differing.length;
  $('#only-here > span').textContent = !differing.length
    ? applied && text.setChanged(applied)
    : isBack
      ? text.setStillChanged
      : text.onlyHere(text.settingNames(differing, !!ownColor));
  $('#whole-set [data-label]').textContent = isBack ? text.setBackToo : text.forWholeSet;
}

function showPanel() {
  const now = settingsOf(brand);
  const open = KEYS.filter((key) => canSet(key, now));
  const changed = differences(open, now, suggested);
  for (const key of KEYS) {
    const input = $(`#set-${key}`);
    const isSlider = input.type === 'range';
    $(isSlider ? `#slider-${key}` : `#color-${key}`).hidden = !open.includes(key);
    if (!open.includes(key)) continue;
    if (isSlider) [input.min, input.max] = effects[key];
    input.value = now[key];
    const isEmpty = key === 'accent' && !hasAccent(now);
    const wasEmpty = key === 'accent' && !hasAccent(suggested);
    const plain = isEmpty ? text.noAccent : shownValue(key, now[key]);
    // Some brands cut two corners of a button and round the others.
    const value = key === 'corner' && brand.corners ? text.cornerPair(plain) : plain;
    const hint = wasEmpty ? text.none : shownValue(key, suggested[key]);
    const isChanged = changed.includes(key);
    if (key === 'accent') $('#color-accent').classList.toggle('is-empty', isEmpty);
    $(`#set-${key}-value`).textContent = isChanged ? `${value} (${text.suggested(hint)})` : value;
    if (isSlider) {
      const mark = $(`#set-${key}-mark`);
      const [from, to] = effects[key];
      mark.style.setProperty('--at', (Math.min(suggested[key], to) - from) / (to - from));
      mark.hidden = !isChanged; // it would only stick out from under the handle
    }
  }
  $('.colors').hidden = !open.some((key) => ['ink', 'accent'].includes(key));
  // It keeps its place when there is nothing to go back to, so that the sliders below stand still.
  $('#suggested').disabled = !changed.length;
  differing = differences(open, now, settingsOf(saved.brand));
  showDifference(changed);
}

/** The icon beside its word, as large as the stage allows. */
function showWithText(options) {
  const { textWeight } = options;
  const { em, align } = textSize(textWeight);
  const large = $('#large');
  large.innerHTML = `<b style="font-weight:${textWeight};--em:${em}em;--align:${align}em">${drawExactly(brand, drawn, options)} <span></span></b>`;
  const line = large.firstChild;
  line.lastChild.textContent = label;
  const room = $('#stage').clientWidth - 48;
  const largest = room > 420 ? 72 : 48;
  line.style.fontSize = `${largest}px`;
  line.style.fontSize = `${Math.max(24, Math.min(largest, (largest * room) / line.scrollWidth))}px`;
}

/** Leaves out every kind of picture that would look like another one. */
function showKinds() {
  const states = statesOf(drawn);
  const { accent } = settingsOf(brand);
  const canSplit = () =>
    hasAccent(settingsOf(brand)) &&
    drawExactly(brand, drawn, { state: 'two-tone' }).toUpperCase().includes(accent);
  for (const place of document.querySelectorAll('.kinds label')) {
    const { kind } = place.dataset;
    if (['default', 'text', 'own'].includes(kind)) continue;
    place.hidden = kind === 'two-tone' ? !canSplit() : !states.includes(kind);
    if (place.hidden && chosen('kind') === kind) $('[name=kind][value=default]').checked = true;
  }
}

function showSamples() {
  const textWeight = +chosen('text-weight');
  for (const sample of document.querySelectorAll('.sample')) {
    const { kind } = sample.dataset;
    const look = dressed(kind);
    sample.style.background = paperOn(kind);
    sample.style.color = wordColor(brand);
    if (kind === 'text') {
      sample.style.fontWeight = textWeight;
      sample.querySelector('.word').textContent = label;
    }
    const options =
      kind === 'text'
        ? { textWeight, width: 23 }
        : { state: kind === 'own' ? 'default' : kind, width: 40 };
    sample.querySelector('.icon').innerHTML = drawExactly(look, drawn, options);
  }
  for (const sample of document.querySelectorAll('[data-drawing]')) {
    sample.style.background = paperOf(brand);
    sample.querySelector('.icon').innerHTML = drawExactly(brand, sample.dataset.drawing, {
      width: 32,
    });
  }
}

function showIcon() {
  const options = settings();
  const { size, textWeight } = options;
  const look = dressed(chosen('kind'));
  const stage = $('#stage');
  const background = paperOn(chosen('kind'));
  stage.style.background = background;
  stage.style.color = wordColor({ ...brand, background });
  stage.classList.toggle('with-text', !!textWeight);
  if (textWeight) showWithText(options);
  else $('#large').innerHTML = drawExactly(look, drawn, { ...options, width: 300 });
  const real = $('#real');
  if (textWeight) {
    real.innerHTML = `<b style="font-weight:${textWeight}">${drawExactly(brand, drawn, options)} </b>`;
    real.firstChild.append(label);
  } else {
    real.innerHTML = drawExactly(look, drawn, { ...options, width: size });
    real.append(`${size} px`);
  }
  showSamples();
  $('#sizes').hidden = !!textWeight;
  $('#text-weights').hidden = !textWeight;
  $('#size-note').textContent = size === 48 && !ownColor ? text.sizeNote : '';
}

/** "cart" for the drawing that the brand prefers, "cart-wheels" for another. */
const packageName = () => (plain === drawingFor(brand, name) ? name : plain);

/** The name in the package, and how to ask for it: "cart-lock" is spelled "cart+lock". */
function drawing() {
  const own = packageName();
  const { sign, isInside } = chosenSign();
  if (!sign) {
    const choice = $('[name=drawing]:checked');
    return own === name
      ? { name, component, spelled: name }
      : { name: own, component: choice.dataset.component, spelled: own };
  }
  const { spelled } = combination(own, sign, isInside);
  const file = spelled.replaceAll('+', '-');
  return { name: file, component: componentName(file), spelled };
}

/** The sign that is chosen, if there is one and it suits the drawing. */
function chosenSign() {
  const sign = $('[name=sign]:checked')?.value;
  if (!sign || !signsOf(plain).includes(sign)) return {};
  const isInside = hasFaceFor(plain, sign) && $('[name=sign-place]:checked')?.value === 'inside';
  return { sign, isInside };
}

/** Every sign on this very icon. Those that would ruin it are not there. */
function showSigns() {
  const list = $('#signs');
  if (!list) return;
  const suiting = signsOf(plain);
  list.hidden = !suiting.length;
  for (const sample of list.querySelectorAll('.sign')) {
    const { sign } = sample.dataset;
    sample.parentElement.hidden = !!sign && !suiting.includes(sign);
    if (sample.parentElement.hidden) continue;
    sample.style.background = paperOf(brand);
    const shown = sign ? combination(plain, sign).drawing : plain;
    sample.innerHTML = drawExactly(brand, shown, { width: 30 });
  }
  const { sign } = chosenSign();
  if (!sign) list.querySelector('[value=""]').checked = true;
  const place = $('#sign-place');
  if (place) place.hidden = !sign || !hasFaceFor(plain, sign);
}

/** The drawing on the stage: the icon, or the icon with its sign. */
function combine() {
  const { sign, isInside } = chosenSign();
  drawn = sign ? combination(plain, sign, isInside).drawing : plain;
  // Some are drawn already and have a name of their own: "Delivered".
  const own = sign && !isInside && $('[name=sign]:checked').dataset.label;
  label = sign ? own || titleOf(plainLabel, sign, isInside, language) : plainLabel;
}

async function writeCode() {
  const { flatten } = await loadFlattener();
  const look = dressed(chosen('kind'));
  const svg = svgToCopy(look, drawn, flatten, settings());
  return formats[chosen('format')].write({ svg, ink: look.ink, ...drawing() });
}

const nameSamples = codeSamples(
  $('#samples'),
  { name, component, label: plainLabel, states: $('#samples').dataset.states.split(' '), language },
  (spelled) => commandFor(spelled, language),
);

let round = 0;
function showCode() {
  const current = ++round;
  code = null;
  nameSamples({ ...drawing(), label });
  const format = chosen('format');
  labelOf($('#take-copy')).textContent = text.copyFormat[format];
  $('#format-hint').textContent = text.formatHints[format];
  $('#file-name').textContent = formats[format].file(drawing());
  const { copy } = $('.workshop [data-prompt]').dataset;
  if (copy) {
    const { prompt } = $('.workshop [data-prompt]').dataset;
    $('.workshop [data-prompt]').dataset.copy = prompt.replace(
      `"${name}"`,
      `"${drawing().spelled}"`,
    );
  }
  writeCode()
    .then((written) => {
      if (current !== round) return;
      code = written;
      $('#preview').textContent = written;
      $('#workshop').dataset.ready = 'yes';
    })
    .catch(() => {}); // the button tries again
}

let frame;
let turn = 0;
/** @param {{ isMoving?: boolean }} [options]  while a slider moves, its end must not run away */
function show({ isMoving = false } = {}) {
  brand = adjust(saved.base, { ...ground, ...here });
  combine();
  showKinds();
  showPanel();
  const current = ++turn;
  if (!isMoving) {
    delete $('#workshop').dataset.measured;
    effectsOf(dressed(chosen('kind')), drawn, settings()).then((found) => {
      if (current !== turn) return;
      effects = found;
      showPanel();
      $('#workshop').dataset.measured = 'yes';
    });
  }
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    showSigns();
    showIcon();
    showCode();
  });
}

/** Keeps what was changed for this icon while the window is open. */
function keep() {
  const isSuggested = ground === toSuggested;
  const base = JSON.stringify(settingsOf(saved.base));
  const isNothing = !Object.keys(here).length && !isSuggested;
  remember(sessionStorage, HERE_KEY, isNothing ? '' : JSON.stringify({ base, here, isSuggested }));
}

/** Goes to a picture that has the second color, so that a new one shows at once. */
function showAccent() {
  if (!['default', 'text'].includes(chosen('kind'))) return;
  const kinds = [...document.querySelectorAll('[name=kind]')];
  const withAccent = kinds.find(({ value }) => !['default', 'text'].includes(value));
  if (withAccent) withAccent.checked = true;
}

let announcing;
function announce(message) {
  clearTimeout(announcing);
  announcing = setTimeout(() => ($('#announce').textContent = message), 200);
}

for (const key of KEYS) {
  const input = $(`#set-${key}`);
  input.addEventListener('input', () => {
    const before = settingsOf(brand);
    applied = '';
    here[key] = input.type === 'color' ? input.value.toUpperCase() : +input.value;
    if (key === 'ink' && !hasAccent(before)) here.accent = here.ink; // one color stays one color
    // Back where it started, by hand: then it is not a change any more.
    const start = settingsOf(adjust(saved.base, ground));
    for (const own of Object.keys(here)) if (isSame(here[own], start[own])) delete here[own];
    brand = adjust(saved.base, { ...ground, ...here });
    if (key === 'accent') {
      showKinds();
      showAccent();
    }
    show({ isMoving: input.type === 'range' });
    keep();
  });
  input.addEventListener('change', () => show());
}
for (const group of ['kind', 'size', 'text-weight', 'format', 'drawing', 'sign', 'sign-place']) {
  for (const input of document.querySelectorAll(`[name=${group}]`)) {
    input.addEventListener('change', () => {
      if (group === 'format') remember(localStorage, FORMAT_KEY, input.value);
      if (group === 'drawing') plain = input.value;
      if (group === 'sign') announce(input.getAttribute('aria-label'));
      show();
    });
  }
}

/** After a button that goes away once it is pressed. */
const focusPanel = () =>
  [...document.querySelectorAll('.panel input')]
    .find((input) => input.checkVisibility())
    ?.focus({ preventScroll: true });

$('#suggested').addEventListener('click', () => {
  here = {};
  ground = toSuggested;
  applied = '';
  show();
  keep();
  focusPanel();
  announce(text.suggestedAgain);
});
$('#whole-set').addEventListener('click', () => {
  const now = settingsOf(brand);
  applied = text.settingNames(differing, !!ownColor);
  let overrides = { ...toSuggested };
  if (Object.keys(here).length || ground !== toSuggested) {
    // Exactly what the sentence beside the button names.
    const isPlain = differing.includes('ink') && !hasAccent(now);
    const keys = isPlain ? [...differing, 'accent'] : differing;
    overrides = { ...saved.overrides, ...Object.fromEntries(keys.map((key) => [key, now[key]])) };
    for (const key of keys) delete here[key];
  }
  saved = complete({ ...saved, suggested, overrides });
  ground = saved.overrides;
  saveBrand(saved);
  keep();
  window.terzicon.dress(saved);
  dispatchEvent(new CustomEvent('set-changed', { detail: saved }));
  showSource();
  show();
  focusPanel();
  announce(text.setChanged(applied));
});

$('#take-copy').addEventListener('click', async ({ currentTarget: button }) => {
  const place = labelOf(button);
  try {
    await copyText(code || writeCode());
    place.textContent = text.copied;
  } catch {
    place.textContent = text.notCopied;
  }
  announce(place.textContent);
  setTimeout(() => (place.textContent = text.copyFormat[chosen('format')]), 1800);
});
$('#take-file').addEventListener('click', async () => {
  const format = chosen('format');
  const type = format === 'svg' ? 'image/svg+xml' : 'text/plain';
  try {
    const file = new Blob([code || (await writeCode())], { type });
    download(file, formats[format].file(drawing()));
  } catch {
    announce(text.notDownloaded);
    const place = labelOf($('#take-file'));
    const usual = place.textContent;
    place.textContent = text.notDownloaded;
    setTimeout(() => (place.textContent = usual), 2400);
  }
});

const remembered = read(localStorage, FORMAT_KEY);
if (Object.hasOwn(formats, remembered)) $(`[name=format][value=${remembered}]`).checked = true;
const usual = $(`[name=drawing][value="${plain}"]`);
if (usual) usual.checked = true;
const { searchParams } = new URL(location.href);
const askedSign = $(`[name=sign][value="${CSS.escape(searchParams.get('sign') || '')}"]`);
if (askedSign) askedSign.checked = true;
const asked = searchParams.get('state'); // chosen in the search already
const askedKind = asked && document.getElementsByName('kind');
for (const input of askedKind || []) if (input.value === asked) input.checked = true;
showSource();
show();
addEventListener('resize', () => chosen('kind') === 'text' && showIcon());
// The browser puts old values back into the fields when somebody returns to the page.
addEventListener('pageshow', () => show());
