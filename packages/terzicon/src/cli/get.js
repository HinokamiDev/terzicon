import fs from 'node:fs';
import path from 'node:path';
import { readCombination } from '../search/combine.js';
import { findIcon } from '../search/search.js';
import { readExports } from '../set/read-exports.js';
import { fileName, svgTag } from '../set/svg-file.js';
import { UsageError, readState, spellOption, spellState } from './arguments.js';
import { ONE_FILE } from './one-file.js';
import { PLATFORMS, readDrawings } from './platforms.js';
import { createFinder, explainCombination } from './search.js';

const FORMATS = ['svg', 'react', 'unity', ...Object.keys(ONE_FILE), ...Object.keys(PLATFORMS)];

/** Unity needs a shape that covers the whole square, or it crops the icon to its outline. */
const UNITY_FRAME = '<path fill="#000000" fill-opacity="0" d="M0 0L24 0L24 24L0 24Z"/>';

function pickIcons({ set, names, language, say }) {
  const { search, explainMissing } = createFinder(set, language, say);
  const find = (name) => findIcon(set, name) || readCombination(set, name)?.icon;
  const found = names.map((name) => [name, find(name)]);
  const missing = found.filter(([, icon]) => !icon).map(([name]) => name);
  if (missing.length) {
    const lines = missing.map(
      (name) =>
        explainMissing(name) ||
        explainCombination(set, readCombination(set, name), say) ||
        say.noIcon(
          name,
          search(name, 3).icons.map((icon) => icon.name),
        ),
    );
    throw new UsageError(lines.join('\n'), 1);
  }
  return [...new Set(found.map(([, icon]) => icon))];
}

function readOptions({ set, options, language, say }) {
  const oneOf = (option, value, known) => {
    if (known.includes(value)) return value;
    throw new UsageError(say.notOneOf(spellOption(option, language), options[option], known));
  };
  const size = oneOf('size', Number(options.size ?? 24), [set.display, ...set.sizes]);
  const format = oneOf('format', options.format ?? 'svg', FORMATS);
  const needless = ['size', 'state', 'text', 'color'].filter((option) => options[option]);
  if (format in PLATFORMS && needless.length) {
    const spelled = needless.map((option) => `--${spellOption(option, language)}`);
    throw new UsageError(say.wholeIcon(format, spelled));
  }
  const state = options.state ? readState(options.state) : 'default';
  if (!state) {
    const known = ['two-tone', 'selected', 'badge', 'selected-badge', 'half'];
    oneOf(
      'state',
      options.state,
      known.map((key) => spellState(key, language)),
    );
  }
  // One file holds every size and state, and can hold several font-weights.
  const isOneFile = format in ONE_FILE;
  const tooMuch = ['size', 'state', 'color'].find((key) => isOneFile && options[key] !== undefined);
  if (tooMuch) throw new UsageError(say.notWithFormat(spellOption(tooMuch, language), format));
  const wantedWeights = options.text === undefined ? [] : options.text.split(',').map(Number);
  if (
    wantedWeights.some((weight) => !(weight >= 100 && weight <= 900)) ||
    (wantedWeights.length > 1 && !isOneFile)
  ) {
    throw new UsageError(say.notANumber(spellOption('text', language), 100, 900));
  }
  if (wantedWeights.length && options.size !== undefined) throw new UsageError(say.textAndSize);
  const nearest = (wanted) =>
    set.text.weights.reduce((a, b) => (Math.abs(b - wanted) < Math.abs(a - wanted) ? b : a));
  const fontWeights = [...new Set(wantedWeights.map(nearest))];
  for (const color of [options.color, options.accent]) {
    if (color !== undefined && !/^(#[0-9a-f]{3,8}|[a-z]+)$/i.test(color)) {
      throw new UsageError(say.notAColor(color));
    }
  }
  const accent = options.accent ?? set.colors.a;
  if (state === 'two-tone') {
    if (wantedWeights.length || !['svg', 'react'].includes(format)) {
      throw new UsageError(say.twoToneOnly);
    }
    if (accent === set.colors.i) throw new UsageError(say.noAccent);
  } else if (options.accent !== undefined) throw new UsageError(say.accentIsForTwoTone);
  return { size, format, state, fontWeights, color: options.color, accent };
}

function readTwoTone(set, icon, { size, accent }) {
  const shapes = set.twoTones[icon.name]?.[size].map(
    ([role, data]) => `<path fill="${role === 'a' ? accent : set.colors.i}" d="${data}"/>`,
  );
  return shapes && `${svgTag(size)}${shapes.join('')}</svg>\n`;
}

/** --color replaces the ink of the set, and the accent too in a brand of one color. */
function withInk(set, color) {
  const { i: ink } = set.colors;
  const colors = Object.entries(set.colors).map(([role, value]) => [
    role,
    value === ink ? color : value,
  ]);
  return { ...set, colors: Object.fromEntries(colors), inkOnDisk: ink };
}

function readSvg(set, icon, { state, size, accent, fontWeights: [fontWeight] }) {
  if (state === 'two-tone') {
    const drawing = readTwoTone(set, icon, { size, accent });
    return drawing || readSvg(set, icon, { state: 'default', size, fontWeights: [] });
  }
  if (!fontWeight && size === set.display) {
    const file = path.join(set.folder, 'display.json');
    const shapes = JSON.parse(fs.readFileSync(file, 'utf8'))[fileName(icon.name, state)].map(
      ([role, data]) => `<path fill="${set.colors[role]}" d="${data}"/>`,
    );
    return `${svgTag(size)}${shapes.join('')}</svg>\n`;
  }
  if (!fontWeight) {
    const file = path.join(set.folder, 'svg', `${fileName(icon.name, state, size)}.svg`);
    const svg = fs.readFileSync(file, 'utf8');
    if (!set.inkOnDisk) return svg;
    return svg.replaceAll(`fill="${set.inkOnDisk}"`, `fill="${set.colors.i}"`);
  }
  const [{ states }] = readExports(set.folder, 'text', [icon.component]);
  const shapes = states[state][fontWeight].map(
    ([role, data]) => `<path fill="${set.colors[role]}" d="${data}"/>`,
  );
  return `${svgTag(24)}${shapes.join('')}</svg>\n`;
}

function toReact(svg, component, size, typed) {
  const content = svg.match(/<svg[^>]*>(.*)<\/svg>/s)[1];
  return `${typed ? "import type * as React from 'react';\n\n" : ''}export function ${component}(props${typed ? ': React.SVGProps<SVGSVGElement>' : ''}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      ${content}
    </svg>
  );
}
`;
}

/** Without --overwrite nothing is written when one of the files is there and differs. */
/** Paths are printed the same way on every system. */
const shown = (file) => file.split(path.sep).join('/');

function writeFiles(files, { overwrite, say }) {
  const different = files
    .filter(([file, content]) => fs.existsSync(file) && fs.readFileSync(file, 'utf8') !== content)
    .map(([file]) => file);
  if (different.length && !overwrite) throw new UsageError(say.fileDiffers(different), 1);
  for (const [file, content] of files) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
}

/** For an app: a folder that Xcode, Gradle, Unity or Flutter takes as it is. */
function writePlatform({ set, icons, format, folder, options, say, print }) {
  const files = PLATFORMS[format]({ set, icons, drawingsOf: readDrawings(set.folder, icons) });
  writeFiles(
    files.map(([file, content]) => [path.join(folder, file), content]),
    { overwrite: options.overwrite, say },
  );
  // Hundreds of files can belong to one folder; the first part of the path says enough.
  const tops = [...new Set(files.map(([file]) => shown(path.join(folder, file.split('/')[0]))))];
  if (options.json) print(JSON.stringify(tops));
  else for (const top of tops) print(top);
}

export function runGet({ set, names, options, language, say, print, warn }) {
  if (!names.length) throw new UsageError(say.nothingToGet);
  const wanted = readOptions({ set, options, language, say });
  const { size, format, state, fontWeights, color } = wanted;
  const [fontWeight] = fontWeights;
  if (color) set = withInk(set, color);
  const icons = pickIcons({ set, names, language, say });
  if (state === 'two-tone') {
    const file = path.join(set.folder, 'two-tone.json');
    set = { ...set, twoTones: JSON.parse(fs.readFileSync(file, 'utf8')) };
    const single = icons.filter(({ name }) => !set.twoTones[name]).map(({ name }) => name);
    if (single.length) warn(say.onePiece(single));
  }
  const isSpecial = state !== 'default' && state !== 'two-tone';
  const without = isSpecial && icons.filter((icon) => !icon.states.includes(state));
  if (without?.length) {
    const lines = without.map((icon) =>
      say.noState(
        icon.name,
        spellState(state, language),
        icon.states.map((key) => spellState(key, language)),
      ),
    );
    throw new UsageError(lines.join('\n'));
  }

  const folder = options.out ?? 'icons';
  if (format in PLATFORMS) {
    writePlatform({ set, icons, format, folder, options, say, print });
    return;
  }
  const typed = fs.existsSync('tsconfig.json');
  const oneFile = ONE_FILE[format];
  const oneByOne = (icon) => {
    // A page can have a rule such as `svg { stroke: … }`; it must not make these shapes fatter.
    let svg = readSvg(set, icon, wanted).replaceAll('<path ', '<path stroke="none" ');
    if (format === 'unity') {
      svg = svg
        .replace('viewBox="0 0 24 24">', `viewBox="0 0 24 24">${UNITY_FRAME}`)
        .replaceAll('currentColor', '#FFFFFF');
    }
    if (format === 'react') {
      const file = `${icon.component}.${typed ? 'tsx' : 'jsx'}`;
      return [path.join(folder, file), toReact(svg, icon.component, size, typed)];
    }
    return [path.join(folder, `${fileName(icon.name, state, size)}.svg`), svg];
  };
  const files = oneFile
    ? [[path.join(folder, oneFile.file), oneFile.write(set, icons, fontWeights)]]
    : icons.map(oneByOne);

  writeFiles(files, { overwrite: options.overwrite, say });
  if (options.json) print(JSON.stringify(files.map(([file]) => shown(file))));
  else for (const [file] of files) print(shown(file));
  if (oneFile) {
    warn(say.howToUse[format](icons[0].name, fontWeight));
    return;
  }
  if (fontWeight) print(say.textSize(set.text, fontWeight));
  if (!set.brand && format === 'svg' && !color) warn(say.imageColor);
  if (!set.brand) warn(say.notYourBrand);
}
