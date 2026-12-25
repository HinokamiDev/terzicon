// The home page: measure a site, change the settings, watch the whole wall follow.
import { onCopy } from './clipboard.js';
import { exampleBrands } from './example-brands.js';
import { address as addressOf, commandParts, sectorName, shortReason, texts } from './i18n.js';
import {
  FIRST_SECTOR,
  OWN_LOOK,
  describeSet,
  drawOnWall,
  drawSectorIcon,
  favicon,
  iconsForSector,
  inkContrast,
  presetBrand,
  presets,
  settingsOf,
  writeCommand,
} from './look.js';
import { createMap } from './map.js';
import { drawPlacedIcons } from './page-icons.js';
import { saveBrand } from './saved-brand.js';
import { commandSettings, complete, currentBrand, linkParams } from './share.js';
import { shopFor } from './shop.js';
import { createStitch } from './stitch.js';
import { keepTogether } from './typesetting.js';

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const language = root.lang;
const text = texts[language];
const icons = JSON.parse($('#icons').textContent);
const titles = Object.fromEntries(icons.map(({ name, title }) => [name, title]));
const calm = matchMedia('(prefers-reduced-motion:reduce)');

let site = null; // address of a measured site
let isShared = false; // it came with a link and was not measured in this browser
let example = OWN_LOOK; // or a made-up brand; null when a site was measured
let sector = FIRST_SECTOR; // null until the person says it, for a site that was just measured
let base; // the measured or prepared look
let overrides = {}; // what the person changed; the command carries exactly these
let brand;
let reasons = {}; // why each setting is what it is
let suggested; // the settings that a brand came with; changes by hand leave them alone
let fromMap = false;
let shot = null; // the header of a measured site, as it looked
const stitch = createStitch(language);

/** Icons need less contrast than words, but below this they are hard to make out. */
const LEAST_CONTRAST = 3;

function explain(key) {
  if (key === 'ink' && inkContrast(brand) < LEAST_CONTRAST) return text.hardToSee;
  if (key === 'accent' && !hasAccent()) return text.noAccent;
  if (reasons[key]) return text.measuredFrom(shortReason(reasons[key], language));
  if (key === 'accent') return text.accentUse;
  return WORDS[key] ? WORDS[key](settingsOf(brand)[key]) : '';
}

/** Many brands have one color only. */
const hasAccent = () => {
  const { ink, accent } = settingsOf(brand);
  return ink !== accent;
};

/** What a slider is set to, in a word: the number alone says little. */
const WORDS = {
  corner: (value) => text.cornerWords[value < 0.5 ? 0 : value < 2.4 ? 1 : 2],
  weight: (value) => text.weightWords[value < 1.7 ? 0 : value < 2.3 ? 1 : 2],
};

/** Where "Reset" leads: to what was chosen, a brand or a place on the map, without the later changes. */
const startingPoint = () => (fromMap ? { ...suggested } : {});

function showSettings() {
  $('#favicon').href = favicon(brand);
  drawPlacedIcons(brand);
  $('#color-accent').classList.toggle('is-empty', !hasAccent());
  for (const label of document.querySelectorAll('#sectors label')) {
    const key = label.htmlFor.slice('sector-'.length);
    label.querySelector('i').innerHTML = drawSectorIcon(brand, key);
  }
  const values = {
    ink: brand.ink,
    accent: brand.accent || brand.ink,
    corner: brand.radius,
    weight: brand.weight,
  };
  for (const [key, value] of Object.entries(values)) {
    const input = $(`#${key}`);
    input.value = value;
    const written = typeof value === 'number' ? value.toLocaleString(language) : value;
    $(`#${key}-value`).textContent = key === 'accent' && !hasAccent() ? '' : written;
    if (WORDS[key]) input.setAttribute('aria-valuetext', `${value}, ${WORDS[key](value)}`);
    $(`#${key}-reason`).textContent = keepTogether(explain(key), { language, width: 24 });
  }
  $('#reset').disabled = JSON.stringify(overrides) === JSON.stringify(startingPoint());
  $('.command-note').textContent = site ? text.commandNoteOwn : text.commandNote;
  $('#command').innerHTML = writeCommand(...details().slice(0, 2), language, details()[2]);
}

let round = 0;
/** Fills the wall. With `wave` the change spreads out from where the person clicked. */
function showWall(wave) {
  const names = iconsForSector(icons, sector);
  const wall = $('#set');
  const current = ++round;
  while (wall.children.length > names.length) wall.lastChild.remove();
  while (wall.children.length < names.length) {
    const item = document.createElement('li');
    item.innerHTML = '<a><i></i><span></span></a>';
    wall.append(item);
  }
  const place = (item, [name, isOwn]) => {
    const link = item.firstChild;
    link.href = addressOf(`/icons/${name}/`, language);
    link.firstChild.innerHTML = drawOnWall(brand, name, isOwn);
    link.lastChild.textContent = titles[name];
  };
  $('#count').innerHTML = describeSet(names, language);
  const items = [...wall.children];
  if (!wave || calm.matches) {
    names.forEach((entry, i) => place(items[i], entry));
    return;
  }
  const center = (element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return [x + width / 2, y + height / 2];
  };
  const [startX, startY] = center(wave);
  const distances = items.map((item) => {
    const [x, y] = center(item);
    return Math.hypot(x - startX, y - startY);
  });
  names.forEach((entry, i) => {
    if (distances[i] > 2200) {
      place(items[i], entry); // far below the screen
      return;
    }
    setTimeout(() => {
      if (current !== round) return;
      place(items[i], entry);
      items[i].querySelector('i').animate(
        [
          { opacity: 0, transform: 'scale(.55)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1.2)' },
      );
    }, distances[i] * 0.42);
  });
}

/** `wave` is the element that the change starts from. */
function show({ wave = null } = {}) {
  const saved = complete({
    ...{ site, isShared, example, sector, base, overrides, reasons, suggested, fromMap },
  });
  brand = saved.brand;
  saveBrand(saved);
  window.terzicon.dress(saved);
  showSettings();
  stitch.dress(brand, shopFor({ brand, site, example, overrides, shot }, language));
  showWall(wave);
  // One choice for the whole page: the map at the top shows it too.
  const isChosen = !!site || example !== OWN_LOOK || Object.keys(overrides).length > 0;
  if (isChosen) map.showBrand(brand);
  else if (map.isUsed) map.release();
}

const checkSector = () => {
  for (const input of document.querySelectorAll('[name=sector]')) {
    input.checked = input.value === sector;
  }
};

let announcing;
/** Tells screen reader users what changed elsewhere on the page. */
function announce(message) {
  clearTimeout(announcing);
  announcing = setTimeout(() => ($('#announce').textContent = message), 400);
}
const announceSector = () =>
  announce(text.sectorChanged(sectorName(sector, language), iconsForSector(icons, sector).length));

function say(message, isError = false) {
  const status = $('#status');
  status.textContent = keepTogether(message, { language, width: 30 });
  status.classList.toggle('error', isError);
  $('#address').setAttribute('aria-invalid', String(isError));
}

function chooseExample(key) {
  site = null;
  isShared = false;
  example = key;
  overrides = {};
  const chosen = exampleBrands[key];
  sector = chosen?.sector || FIRST_SECTOR;
  base = chosen?.look || presetBrand(FIRST_SECTOR);
  reasons = { ...chosen?.reasons };
  suggested = settingsOf(base);
  fromMap = false;
  shot = null;
  checkSector();
  $('#address').value = '';
  say(text.whatItDoes);
}

$('#brands').addEventListener('change', ({ target }) => {
  chooseExample(target.value);
  show({ wave: target.closest('label') });
  announceSector();
});

$('#sectors').addEventListener('change', ({ target }) => {
  sector = target.value;
  show({ wave: target.closest('label') });
  if (site) say(text.ready(iconsForSector(icons, sector).length));
  announceSector();
});

let frame;
for (const key of ['ink', 'accent', 'corner', 'weight']) {
  $(`#${key}`).addEventListener('input', ({ target }) => {
    const isColor = target.type === 'color';
    if (key === 'ink' && base.accent && !hasAccent()) {
      overrides.accent = target.value.toUpperCase(); // one color stays one color
    }
    overrides[key] = isColor ? target.value.toUpperCase() : +target.value;
    delete reasons[key];
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => show());
  });
}

let measuredReasons = {};
$('#reset').addEventListener('click', () => {
  overrides = startingPoint();
  reasons = { ...(site ? measuredReasons : exampleBrands[example]?.reasons) };
  show();
  $('#ink').focus({ preventScroll: true }); // the button is gone now
  announce(text.resetDone);
});

// Escape hides the name of an icon, which may cover the one below it.
addEventListener('keydown', ({ key }) => key === 'Escape' && $('#set').classList.add('quiet'));
for (const type of ['pointermove', 'focusin']) {
  $('#set').addEventListener(type, () => $('#set').classList.remove('quiet'));
}

/** Lets the wall breathe while the site is being measured. */
function breathe() {
  if (calm.matches) return null;
  return setInterval(() => {
    for (const item of $('#set').children) {
      const { top, left } = item.getBoundingClientRect();
      if (top > innerHeight) continue;
      item.firstChild.animate([{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], {
        duration: 900,
        delay: left * 0.9,
      });
    }
  }, 2300);
}

async function measure(address) {
  let response;
  try {
    response = await fetch('/measure', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ address }),
    });
  } catch {
    throw new Error('network');
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(answer.error || 'network');
  return answer;
}

const REASON_FOR = {
  ink: 'ink',
  accent: 'accent',
  corner: 'corner',
  'round-logo': 'corner',
  weight: 'weight',
  'lighter-weight': 'weight',
};

let busy = false;
$('#form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (busy) return;
  const field = $('#address');
  const button = $('#measure');
  const address = field.value.trim();
  if (!address) {
    say(text.addressFirst, true);
    field.focus();
    return;
  }
  busy = true;
  if (matchMedia('(pointer:coarse)').matches) field.blur(); // the keyboard would cover the result
  button.setAttribute('aria-disabled', 'true');
  button.textContent = text.measuring;
  say(text.pleaseWait);
  const breathing = breathe();
  try {
    const answer = await measure(address);
    const isNew = answer.site !== site;
    site = answer.site;
    isShared = false;
    example = null;
    if ($('[name=brand]:checked')) $('[name=brand]:checked').checked = false;
    base = answer.brand;
    overrides = {}; // a new brand starts without the changes made to the last one
    suggested = settingsOf(base);
    fromMap = false;
    if (isNew) sector = null; // the site does not say its sector, so the person does
    checkSector();
    reasons = Object.fromEntries(
      answer.reasons
        .filter(({ id }) => REASON_FOR[id])
        .map((reason) => [REASON_FOR[reason.id], reason]),
    );
    measuredReasons = { ...reasons };
    shot = answer.headerShot || null;
    show({ wave: button });
    $('#shop-stage').scrollIntoView({
      behavior: calm.matches ? 'auto' : 'smooth',
      block: 'nearest',
    });
    say(sector ? text.ready(iconsForSector(icons, sector).length) : text.readyWithoutSector);
  } catch (error) {
    say(text.errors[error.message] || text.errors.failed, true);
  } finally {
    clearInterval(breathing);
    busy = false;
    button.removeAttribute('aria-disabled');
    button.textContent = text.measure;
  }
});

/** Without a sector the command cannot run, so the copy buttons ask for it first. */
function withSector(getText) {
  return () => {
    if (sector) return getText();
    $('#sectors input').focus();
    announce(text.sectorFirst);
    return null;
  };
}
onCopy(
  $('#copy-link'),
  () => {
    const params = linkParams({ site, example, sector, overrides, brand });
    return `${location.origin}${location.pathname}?${params}`;
  },
  { ...text, announce },
);
/** The command carries what is on the screen, also the look of a made-up brand. */
function details() {
  const state = { site, isShared, example, base, overrides };
  return [site || text.exampleSite, sector, commandSettings(state)];
}
const copyTexts = { ...text, announce };
onCopy(
  $('#copy-command'),
  withSector(() => commandParts(...details(), language).join(' ')),
  copyTexts,
);
onCopy(
  $('#copy-prompt'),
  withSector(() => text.prompt(...details())),
  copyTexts,
);

const map = createMap({
  language,
  text,
  onKeep(settings, paper) {
    chooseExample(OWN_LOOK);
    base = { ...base, background: paper }; // the other pages keep the color of the map
    overrides = settings;
    suggested = { ...settings };
    fromMap = true;
    for (const input of document.querySelectorAll('[name=brand]')) input.checked = false;
    show();
  },
});

const saved = currentBrand();
const isKnown = saved && (saved.site || saved.example === OWN_LOOK || exampleBrands[saved.example]);
if (isKnown && (!saved.sector || presets[saved.sector])) {
  ({ site, example, sector, base, overrides, reasons } = saved);
  isShared = !!saved.isShared;
  suggested = saved.suggested || settingsOf(saved.brand);
  fromMap = Boolean(saved.fromMap);
  measuredReasons = { ...reasons };
  if (site) $('#address').value = site;
  checkSector();
} else {
  chooseExample(OWN_LOOK);
}
for (const input of document.querySelectorAll('[name=brand]')) {
  input.checked = input.value === example && !fromMap;
}
show();
root.dataset.ready = 'yes';
