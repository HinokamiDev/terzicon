// Builds a set for one brand: measures the site, picks the icons of its sectors, writes a folder that
// works on its own. The settings stay in brand.json; later runs read them from there.
import fs from 'node:fs';
import path from 'node:path';
import { applyOverrides, BASE_BRAND, completeBrand } from '../../../draw/brand.js';
import { loadIcons } from '../../../draw/load.js';
import { insteadOf, suits } from '../../../draw/combine.js';
import notDrawn from '../../data/not-drawn.json' with { type: 'json' };
import { findSector, sectors as allSectors } from '../../data/sectors.js';
import { MeasureError, openBrowser } from '../measure/browser.js';
import { explainQuestion, explainReason } from '../measure/explain.js';
import { measure } from '../measure/measure.js';
import { chooseSettings } from '../measure/settings.js';
import { buildSet } from '../set/build-set.js';
import { collectAliases, createCatalog, describeAll } from '../set/catalog.js';
import { peers, setExports } from '../set/exports.js';
import { UsageError, spellOption } from './arguments.js';
import { nameFromHost, plainName, publicAddress, readRecord, writeRecord } from './brand-record.js';
import { readmeFor } from './set-readme.js';

const LIMITS = { corner: [0, 3.6], weight: [1.2, 2.9] };

const isLocal = (text) => /^(localhost|127\.|\[::1\])/.test(text);

function readSite(text, sectorNames, say) {
  if (!text) throw new UsageError(say.siteMissing(sectorNames));
  try {
    if (/^https?:/.test(text)) return new URL(text);
    return new URL(`${isLocal(text) ? 'http' : 'https'}://${text}`);
  } catch {
    throw new UsageError(say.notAnAddress(text));
  }
}

const EVERY_SECTOR = ['all', 'hepsi'];

/** Without --sector a second run keeps the sectors of the first. */
function readSectors(text, earlier, sectorNames, say) {
  if (text === undefined && earlier) return earlier.sectors;
  if (EVERY_SECTOR.includes(text)) return Object.keys(allSectors);
  const wanted = (text || '')
    .split(',')
    .map((key) => key.trim())
    .filter(Boolean);
  const unknown = wanted.filter((key) => !findSector(key));
  if (unknown.length) throw new UsageError(say.noSector(unknown, sectorNames));
  if (!wanted.length) throw new UsageError(say.sectorMissing(sectorNames));
  return wanted.map(findSector);
}

const THEMES = { light: 'light', dark: 'dark', acik: 'light', koyu: 'dark' };

function readTheme(options, earlier, language, say) {
  if (options.theme === undefined) return earlier?.theme || 'light';
  const theme = THEMES[options.theme];
  if (theme) return theme;
  const known = language === 'tr' ? ['acik', 'koyu'] : ['light', 'dark'];
  throw new UsageError(say.notOneOf(spellOption('theme', language), options.theme, known));
}

/** Settings chosen by hand. They win over the measurement and stay in brand.json. */
function readOverrides(options, language, say) {
  const chosen = {};
  for (const key of ['ink', 'accent']) {
    if (options[key] === undefined) continue;
    if (!/^#[0-9a-f]{6}$/i.test(options[key])) throw new UsageError(say.notAColor(options[key]));
    chosen[key] = options[key].toUpperCase();
  }
  for (const [key, [from, to]] of Object.entries(LIMITS)) {
    if (options[key] === undefined) continue;
    const value = Number(options[key]);
    if (!(value >= from && value <= to)) {
      throw new UsageError(say.notANumber(spellOption(key, language), from, to));
    }
    chosen[key] = value;
  }
  return chosen;
}

/** Tests measure pages that are there at once. TERZICON_WAIT shortens the time a real site gets. */
const pace = () => (process.env.TERZICON_WAIT ? { settle: +process.env.TERZICON_WAIT } : {});

async function measureSite(site, theme) {
  const browser = await openBrowser();
  try {
    return chooseSettings(await measure(browser, site.href, { theme, ...pace() }));
  } finally {
    await browser.close();
  }
}

/** Without a measurement: plain corners and the typeface of the base set. */
const settingsByHand = () => ({
  brand: { ...applyOverrides({ ...BASE_BRAND, weight: 2 }, { corner: 1 }) },
  reasons: [{ id: 'by-hand' }],
  questions: [],
});

async function findSettings({ site, theme, overrides, say, warn }) {
  warn(say.measuring(site.hostname));
  try {
    return await measureSite(site, theme);
  } catch (error) {
    if (!(error instanceof MeasureError)) throw error;
    if (overrides.ink) {
      const isComplete = overrides.corner !== undefined && overrides.weight !== undefined;
      warn([say.errors[error.code], isComplete ? '' : say.notMeasured].join(' ').trim());
      return settingsByHand();
    }
    throw new UsageError(`${say.errors[error.code]}\n${say.byHand}`, 1);
  }
}

function packageFor(name) {
  return {
    name: `terzicon-${name}`,
    version: '0.1.0',
    private: true,
    license: 'MIT',
    type: 'module',
    bin: { [`terzicon-${name}`]: 'bin/terzicon.js' },
    exports: setExports('.'),
    sideEffects: ['*.css'],
    ...peers(),
  };
}

/**
 * A set searches and copies its icons without the package it came from. The published package brings
 * that command as one file. In this repository the set borrows the source instead.
 */
function writeCommand(folder) {
  const bundled = new URL('./set-command.js', import.meta.url);
  const target = path.join(folder, 'bin', 'terzicon.js');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const isSource = fs.existsSync(new URL('./main.js', import.meta.url));
  if (!isSource) {
    fs.copyFileSync(bundled, target);
    return;
  }
  const source = fs.readFileSync(bundled, 'utf8');
  const main = new URL('./main.js', import.meta.url).href;
  fs.writeFileSync(target, source.replace("'./main.js'", JSON.stringify(main)));
}

/** The license lies next to the package file; in this repository at the top. */
const findLicense = (packageFile) =>
  [path.dirname(packageFile), path.join(path.dirname(packageFile), '../..')]
    .map((folder) => path.join(folder, 'LICENSE'))
    .find((file) => fs.existsSync(file));

const relativeTo = (folder) => {
  const relative = path.relative(process.cwd(), folder) || '.';
  return relative.startsWith('..') ? folder : relative;
};

const SETTINGS = ['ink', 'accent', 'corner', 'weight'];

/** Reasons of the measurement, without those that a setting chosen by hand has replaced. */
function reasonsFor({ reasons, override }) {
  const replaced = {
    ink: ['ink', 'default-ink'],
    accent: ['accent'],
    corner: ['corner', 'round-logo'],
    weight: ['weight', 'lighter-weight'],
  };
  const gone = Object.keys(override).flatMap((key) => replaced[key] || []);
  const chosen = SETTINGS.filter((key) => override[key] !== undefined).map((key) => ({
    id: 'chosen',
    setting: key,
    value: override[key],
  }));
  return [...chosen, ...reasons.filter(({ id }) => !gone.includes(id))];
}

/**
 * Combinations such as "camera+off" that this set gets on top of its sectors. brand.json keeps them, so
 * a later run brings them again.
 */
function readCombinations(text, earlier, library, say) {
  const asked = (text || '')
    .split(',')
    .map((name) =>
      name
        .trim()
        .toLowerCase()
        .replace(/\s*\+\s*/g, '+'),
    )
    .filter(Boolean);
  const problems = [];
  const added = asked.flatMap((name) => {
    let icon;
    try {
      icon = library.get(name);
    } catch {
      problems.push(say.noCombination(name));
      return [];
    }
    if (!icon.combined) return [icon.name]; // drawn already, perhaps for another sector
    const { base, variant, sign, inside } = icon.mark;
    const drawing = variant ? `${base}-${variant}` : library.resolve(base, {}).name;
    if (!suits(drawing, sign, inside)) {
      const other = insteadOf(drawing, sign);
      problems.push(say.doesNotSuit(name, other && `${drawing}+${other}`));
      return [];
    }
    return [icon.name];
  });
  if (problems.length) throw new UsageError(problems.join('\n'), 1);
  return [...new Set([...(earlier?.added || []), ...added])];
}

export async function runAdapt({ names, options, language, say, print, warn, packageFile }) {
  const sectorNames = Object.entries(allSectors)
    .map(([key, sector]) => (language === 'tr' ? `${sector.alias} (${sector.tr})` : key))
    .join(', ');
  const site = readSite(names[0], sectorNames, say);
  const overrides = readOverrides(options, language, say);
  const name = plainName(options.name || nameFromHost(site.hostname.replace(/^www\./, '')));
  if (!name) throw new UsageError(say.noName);
  const folder = path.resolve(options.out || `terzicon-${name}`);
  const earlier = readRecord(folder, say);
  const address = publicAddress(site);
  if (earlier && earlier.site !== address) {
    throw new UsageError(say.otherSite(relativeTo(folder), earlier.site), 1);
  }
  const sectors = readSectors(options.sector, earlier, sectorNames, say);
  const theme = readTheme(options, earlier, language, say);
  const library = await loadIcons();
  const added = readCombinations(options.add, earlier, library, say);
  // A record without a measurement is no reason to skip the next one.
  const wasMeasured = earlier && !earlier.reasons?.some(({ id }) => id === 'by-hand');
  const override = { ...earlier?.override, ...overrides };
  const isKnown = wasMeasured && !options.refresh && (earlier.theme || 'light') === theme;
  const settings = isKnown
    ? earlier
    : {
        measured: new Date().toISOString().slice(0, 10),
        ...(await findSettings({ site, theme, overrides: override, say, warn })),
      };
  const record = {
    site: address,
    version: JSON.parse(fs.readFileSync(packageFile, 'utf8')).version,
    measured: settings.measured,
    theme,
    sectors,
    ...(added.length ? { added } : {}),
    override,
    brand: settings.brand,
    reasons: settings.reasons,
    questions: settings.questions,
  };

  const catalog = createCatalog(library);
  const total = catalog.filter(({ variantOf }) => !variantOf).length;
  const combined = added.filter((icon) => library.get(icon).combined);
  const icons = [...catalog, ...describeAll(library, combined)];
  const brand = completeBrand(applyOverrides(record.brand, record.override));
  fs.mkdirSync(folder, { recursive: true });
  // First of all, so that a run that stops halfway can be repeated.
  writeRecord(folder, record);
  const { count } = await buildSet({
    icons,
    aliases: collectAliases(library),
    notDrawn,
    brand,
    name,
    sectors,
    wanted: added,
    folder,
  });
  const reasons = reasonsFor(record).map((reason) => explainReason(reason, language));
  const questions = record.questions
    .filter(({ id }) => record.override[id] === undefined)
    .map((question) => explainQuestion(question, language));
  writeCommand(folder);
  fs.writeFileSync(
    path.join(folder, 'package.json'),
    JSON.stringify(packageFor(name), null, 2) + '\n',
  );
  fs.copyFileSync(findLicense(packageFile), path.join(folder, 'LICENSE'));
  const readme = readmeFor(language, {
    name,
    count,
    host: site.hostname,
    sectors: sectors.map((key) => allSectors[key][language]).join(', '),
    folder: path.basename(folder),
    reasons,
    questions,
  });
  fs.writeFileSync(path.join(folder, 'README.md'), readme);

  const shown = relativeTo(folder);
  if (options.json) {
    print(JSON.stringify({ folder: shown, count, total, ...record }, null, 1));
    return;
  }
  print(say.ready(count - combined.length, total, shown));
  if (added.length) print(say.added(added));
  for (const reason of reasons) print(reason);
  for (const question of questions) print(say.ask(question));
  print(say.usage(path.join(shown, 'README.md')));
}
