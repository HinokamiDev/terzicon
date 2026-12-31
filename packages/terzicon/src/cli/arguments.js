// Reads the command line. Commands and options work in English and in Turkish; inside the program
// only the English names exist.
import { distance } from '../search/language.js';

const COMMANDS = {
  adapt: 'uyarla',
  search: 'ara',
  get: 'al',
  list: 'liste',
  skill: 'beceri',
  help: 'yardim',
};

const OPTIONS = {
  sector: 'sektor',
  name: 'ad',
  out: 'yer',
  refresh: 'yeniden',
  ink: 'murekkep',
  accent: 'vurgu',
  corner: 'kose',
  weight: 'kalinlik',
  theme: 'tema',
  size: 'boy',
  state: 'hal',
  format: 'bicim',
  text: 'yazi',
  color: 'renk',
  overwrite: 'uzerine',
  json: 'json',
  lang: 'dil',
  add: 'ekle',
};

const SWITCHES = new Set(['refresh', 'overwrite', 'json']);
const EVERYWHERE = ['json', 'lang'];
export const ALLOWED = {
  adapt: ['sector', 'add', 'name', 'out', 'refresh', 'ink', 'accent', 'corner', 'weight', 'theme'],
  search: [],
  get: ['size', 'state', 'format', 'text', 'color', 'accent', 'out', 'overwrite'],
  list: [],
  skill: ['out', 'overwrite'],
  help: [],
};

const STATES = {
  selected: 'secili',
  badge: 'rozet',
  'selected-badge': 'secili-rozet',
  half: 'yarim',
  'two-tone': 'iki-renk',
};

const translate = (table, word) =>
  Object.keys(table).find((key) => key === word || table[key] === word);

/** Name of a command, option or state in the language of the person. */
const spell = (table) => (key, language) => (language === 'tr' && table[key]) || key;
export const spellOption = spell(OPTIONS);
export const spellState = spell(STATES);
export const readState = (text) => translate(STATES, text);

/** A mistake in the command itself. The exit code is 2, as it is for most tools. */
export class UsageError extends Error {
  constructor(message, exitCode = 2) {
    super(message);
    this.exitCode = exitCode;
  }
}

function closestCommand(word, language) {
  const names = Object.keys(COMMANDS).map((key) => (language === 'tr' ? COMMANDS[key] : key));
  return names.find((name) => distance(word, name, 2) <= 2);
}

const systemLanguage = () =>
  /^tr/i.test(process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || '')
    ? 'tr'
    : 'en';

function readLanguage(args, command, word) {
  const position = args.findIndex((arg) => /^--(lang|dil)(=|$)/.test(arg));
  const wanted = args[position]?.split('=')[1] || (position >= 0 && args[position + 1]);
  if (wanted === 'tr' || wanted === 'en') return wanted;
  if (command && COMMANDS[command] === word) return 'tr';
  return command && word === command ? 'en' : systemLanguage();
}

/**
 * @param {string[]} args
 * @param {object} messages
 * @returns {{ command: string, names: string[], options: object, language: 'en' | 'tr' }}
 */
export function parseArguments(args, messages) {
  const [word, ...rest] = args;
  if (['--version', '-v', '--surum'].includes(word)) {
    return { command: 'version', names: [], options: {}, language: 'en' };
  }
  const asksHelp = !word || ['--help', '-h', '--yardim', 'yardım'].includes(word);
  const command = asksHelp ? 'help' : translate(COMMANDS, word);
  const language = readLanguage(args, command, word);
  const say = messages[language];
  if (command && rest.some((it) => ['--help', '-h', '--yardim'].includes(it))) {
    return { command: 'help', names: [], options: {}, language };
  }
  if (!command) throw new UsageError(say.unknownCommand(word, closestCommand(word, language)));

  const names = [];
  const options = {};
  for (let i = 0; i < rest.length; i++) {
    if (!rest[i].startsWith('--')) {
      names.push(rest[i]);
      continue;
    }
    const [written, inline] = rest[i].slice(2).split(/=(.*)/s);
    const option = translate(OPTIONS, written);
    const known = [...ALLOWED[command], ...EVERYWHERE];
    if (!known.includes(option)) {
      const spelled = known.map((key) => `--${spellOption(key, language)}`);
      throw new UsageError(say.unknownOption(written, spelled));
    }
    if (SWITCHES.has(option)) {
      options[option] = true;
      continue;
    }
    const value = inline ?? rest[++i];
    if (value === undefined) throw new UsageError(say.missingValue(written));
    options[option] = value;
  }
  return { command, names, options, language };
}
