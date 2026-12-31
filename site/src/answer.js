// The first answer of the search, large and in the look of the visitor, ready to be copied.
import { copyText, labelOf } from './clipboard.js';
import { address, texts } from './i18n.js';
import {
  FIRST_SECTOR,
  combination,
  drawExactly,
  paperOf,
  presetBrand,
  settingsOf,
  statesOf,
  svgToCopy,
  wordColor,
} from './look.js';
import { readBrand } from './saved-brand.js';
import { loadFlattener } from './svg-files.js';

const $ = (selector) => document.querySelector(selector);
const language = document.documentElement.lang;
const text = texts[language];
const panel = $('#answer');
const calm = matchMedia('(prefers-reduced-motion:reduce)');

let shown = null; // the icon in the panel
let state = 'default';
/** An icon with a sign, such as "umbrella+off", is on the page of the icon. */
const drawingOf = ({ name, sign, base }) =>
  sign && !base ? combination(name, sign).drawing : name;
const brandNow = () => readBrand()?.brand || presetBrand(FIRST_SECTOR);

/** The states that look different in this brand. */
function kindsOf(brand, name) {
  const { ink, accent } = settingsOf(brand);
  const canSplit =
    ink !== accent &&
    drawExactly(brand, name, { state: 'two-tone' }).toUpperCase().includes(accent);
  return ['default', ...(canSplit ? ['two-tone'] : []), ...statesOf(name).slice(1)];
}

function draw() {
  const brand = brandNow();
  $('#answer-picture').innerHTML = drawExactly(brand, drawingOf(shown), { state, width: 168 });
  const chosen = new URLSearchParams();
  if (shown.sign && !shown.base) chosen.set('sign', shown.sign);
  if (state !== 'default') chosen.set('state', state);
  const page = address(`/icons/${shown.name}/`, language);
  const link = chosen.size ? `${page}?${chosen}` : page;
  for (const id of ['stage', 'open']) $(`#answer-${id}`).href = link;
  for (const button of panel.querySelectorAll('[data-state]')) {
    button.setAttribute('aria-pressed', String(button.dataset.state === state));
  }
}

function drawKinds(brand) {
  const kinds = kindsOf(brand, drawingOf(shown));
  const list = $('#answer-kinds');
  list.hidden = kinds.length < 2;
  list.replaceChildren(
    ...kinds.map((kind) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.state = kind;
      const sample = document.createElement('i');
      sample.innerHTML = drawExactly(brand, drawingOf(shown), { state: kind, width: 28 });
      sample.style.background = paperOf(brand);
      const name = document.createElement('span');
      name.textContent = text.states[kind];
      button.append(sample, name);
      return button;
    }),
  );
}

/** @param {object | null} icon  an entry of icons.json; null puts the panel away */
export function showAnswer(icon, { isCertain } = {}) {
  panel.hidden = !icon;
  const isNew = icon?.name !== shown?.name || icon?.sign !== shown?.sign;
  shown = icon;
  if (!icon) return;
  const brand = brandNow();
  $('#answer-stage').style.background = paperOf(brand);
  $('#answer-stage').style.color = wordColor(brand);
  $('#answer-kicker').textContent = isCertain ? '' : text.didYouMean;
  $('#answer-title').textContent = icon.logo ? icon.label[language] : icon.title[language];
  $('#answer-hint').textContent = icon.hint?.[language] || '';
  if (isNew) state = 'default';
  drawKinds(brand);
  draw();
  if (isNew && !calm.matches) {
    $('#answer-picture').animate(
      [
        { opacity: 0, transform: 'scale(.82)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1.2)' },
    );
  }
}

$('#answer-kinds').addEventListener('click', ({ target }) => {
  const button = target.closest('[data-state]');
  if (!button) return;
  state = button.dataset.state;
  draw();
});
// Room for the longest of its words, so that the link beside it stays where it is.
const widest = [text.copyFormat.svg, text.copied, text.notCopied].sort(
  (a, b) => b.length - a.length,
);
labelOf($('#answer-copy')).dataset.widest = widest[0];
$('#answer-copy').addEventListener('click', async ({ currentTarget: button }) => {
  const place = labelOf(button);
  const name = drawingOf(shown);
  const chosen = state;
  const svg = loadFlattener().then(({ flatten }) =>
    svgToCopy(brandNow(), name, flatten, { state: chosen }),
  );
  try {
    await copyText(svg);
    place.textContent = text.copied;
  } catch {
    place.textContent = text.notCopied;
  }
  $('#announce').textContent = place.textContent;
  setTimeout(() => (place.textContent = text.copyFormat.svg), 1800);
});
