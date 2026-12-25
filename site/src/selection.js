// Choosing several icons in the list, to download them or to send them as a link. The check boxes
// appear only while somebody is choosing: until then every icon is a plain link to its page.
import { labelOf, onCopy } from './clipboard.js';
import { texts } from './i18n.js';
import { FIRST_SECTOR, OWN_LOOK, presetBrand } from './look.js';
import { readBrand } from './saved-brand.js';
import { linkParams } from './share.js';
import { download, license, svgFiles } from './svg-files.js';
import { zip } from './zip.js';

const text = texts[document.documentElement.lang];
const $ = (selector) => document.querySelector(selector);
const bar = $('#selection');
const opener = $('#select');
const KEPT = 'terzicon-chosen';
/** What is chosen stays while the window is open, also after a look at the page of an icon. */
const readChosen = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEPT)) || [];
  } catch {
    return [];
  }
};
const chosen = new Set(readChosen());
export const chosenNames = () => chosen;
let isOnlyChosen = false;
/** Whether the list shows only what is chosen. With a value it changes that. */
export function onlyChosen(value = isOnlyChosen) {
  isOnlyChosen = value;
  return isOnlyChosen;
}
const shownItems = () =>
  [...document.querySelectorAll('.tiles li[data-name]')].filter((item) => item.checkVisibility());

/** terzicon-harbor, or just terzicon in the look of this site */
function fileNameFor(saved) {
  const owner = (saved?.site || saved?.example || OWN_LOOK).replace(/\..*$/, '');
  return owner === OWN_LOOK ? 'terzicon' : `terzicon-${owner}`;
}

let announcing;
export function announce(message, delay = 600) {
  clearTimeout(announcing);
  announcing = setTimeout(() => ($('#announce').textContent = message), delay);
}

export const isChoosing = () => !bar.hidden;

function boxFor(item) {
  let box = item.querySelector('input');
  if (!box) {
    box = document.createElement('input');
    box.type = 'checkbox';
    box.setAttribute('aria-label', item.querySelector('span').textContent);
    item.append(box);
  }
  return box;
}

/** Brings the list in line with what is chosen. Search results are copies, so they need it too. */
export function showSelection() {
  document.documentElement.toggleAttribute('data-choosing', isChoosing());
  for (const item of document.querySelectorAll('.tiles li[data-name]')) {
    const link = item.querySelector('a');
    if (isChoosing()) {
      boxFor(item).checked = chosen.has(item.dataset.name);
      link.tabIndex = -1;
    } else {
      item.querySelector('input')?.remove();
      link.removeAttribute('tabindex');
    }
  }
  $('#selected').textContent = text.selected(chosen.size);
  document.documentElement.style.setProperty('--bar', `${bar.offsetHeight + 28}px`);
  for (const id of ['download-selection', 'copy-selection', 'clear-selection', 'show-selection']) {
    $(`#${id}`).disabled = !chosen.size;
  }
  $('#show-selection').textContent = isOnlyChosen ? text.showAll : text.showSelected;
  const shown = shownItems();
  $('#select-shown').disabled =
    isOnlyChosen || !shown.length || shown.every((item) => chosen.has(item.dataset.name));
  const isOpen = isChoosing();
  labelOf(opener).textContent = isOpen
    ? text.stopSelecting
    : chosen.size
      ? text.selectIconsWith(chosen.size)
      : text.selectIcons;
  try {
    sessionStorage.setItem(KEPT, JSON.stringify([...chosen]));
  } catch {
    // Then it is only kept on this page.
  }
}

function choose(name, isChosen) {
  if (isChosen) chosen.add(name);
  else chosen.delete(name);
  showSelection();
  if (isOnlyChosen) $('#result').textContent = text.selected(chosen.size);
  announce(text.selected(chosen.size));
}

function showOnly(value) {
  if (isOnlyChosen === value) return;
  onlyChosen(value);
  dispatchEvent(new Event('selection-view'));
}

function toggle(open) {
  bar.hidden = !open;
  opener.setAttribute('aria-expanded', String(open));
  if (!open) showOnly(false);
  showSelection();
  dispatchEvent(new Event('selection-view'));
}

opener.addEventListener('click', () => {
  toggle(!isChoosing());
  if (isChoosing()) announce(text.selected(chosen.size));
});
// From anywhere in the long list straight to the buttons.
document.addEventListener('keydown', ({ key, target }) => {
  if (key === 'Escape' && isChoosing() && target.closest('.tiles')) {
    (chosen.size ? $('#download-selection') : opener).focus();
  }
});

for (const list of [$('#all'), $('#found')]) {
  list.addEventListener('click', (event) => {
    const item = event.target.closest('li[data-name]');
    if (!isChoosing() || !item || event.metaKey || event.ctrlKey) return;
    const { name } = item.dataset;
    if (event.target.matches('input')) {
      choose(name, event.target.checked);
      return;
    }
    event.preventDefault();
    choose(name, !chosen.has(name));
  });
}

$('#select-shown').addEventListener('click', () => {
  for (const item of shownItems()) chosen.add(item.dataset.name);
  showSelection();
  $('#download-selection').focus({ preventScroll: true });
  announce(text.selected(chosen.size));
});
$('#show-selection').addEventListener('click', () => showOnly(!isOnlyChosen));
$('#clear-selection').addEventListener('click', () => {
  chosen.clear();
  showOnly(false);
  showSelection();
  announce(text.selected(0));
  opener.focus({ preventScroll: true });
});

onCopy(
  $('#copy-selection'),
  () => {
    const saved = readBrand();
    const params = saved ? linkParams(saved) : new URLSearchParams();
    params.delete('sector'); // here it would filter the list
    params.set('icons', [...chosen].join(','));
    return `${location.origin}${location.pathname}?${params}`;
  },
  { ...text, announce },
);

$('#download-selection').addEventListener('click', async ({ currentTarget: button }) => {
  const saved = readBrand();
  const names = [...chosen];
  button.disabled = true;
  try {
    const files = await svgFiles(saved?.brand || presetBrand(FIRST_SECTOR), names, (done) => {
      if (names.length > 24) $('#selected').textContent = text.preparing(done, names.length);
    });
    download(zip([...files, license]), `${fileNameFor(saved)}.zip`);
    $('#selected').textContent = text.downloaded(files.length);
    announce(text.downloaded(files.length));
  } catch {
    $('#selected').textContent = text.notDownloaded;
    announce(text.notDownloaded);
  }
  button.disabled = false;
  if (document.activeElement === document.body) button.focus(); // a disabled button lets go of it
});

/** Opens a list that somebody sent: /icons/?icons=cart,return */
export function openSelection(names) {
  for (const name of names) chosen.add(name);
  if (!names.length) return;
  toggle(true);
  showOnly(true); // these are what the sender meant, not the thousand around them
  showSelection();
}
showSelection();
