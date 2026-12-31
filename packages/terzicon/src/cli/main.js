// The command line. Runs in two places: as `terzicon`, and inside every folder that `adapt` builds,
// where it can only search and copy icons.
import fs from 'node:fs';
import path from 'node:path';
import { UsageError, parseArguments } from './arguments.js';
import { runGet } from './get.js';
import { messages } from './messages.js';
import { readSet } from './read-set.js';
import { runSearch } from './search.js';

function runList({ set, options, print }) {
  const names = set.icons.filter((icon) => !icon.variantOf).map((icon) => icon.name);
  print(options.json ? JSON.stringify(names) : names.join(' '));
}

/**
 * @param {string[]} args
 * @param {object} place
 * @param {string} place.folder        the set to search in
 * @param {string} place.packageFile   package.json that knows the version
 * @param {string} [place.skillFolder] missing inside a set, which can neither adapt nor teach
 * @returns {Promise<number>} exit code
 */
export async function main(args, { folder, packageFile, skillFolder }) {
  const canAdapt = !!skillFolder;
  const print = (text) => console.log(text);
  const warn = (text) => console.error(text);
  let say = messages.en;
  try {
    const { command, names, options, language } = parseArguments(args, messages);
    say = messages[language];
    const context = { names, options, language, say, print, warn };
    if (command === 'version') {
      print(JSON.parse(fs.readFileSync(packageFile, 'utf8')).version);
    } else if (command === 'help' || (!canAdapt && ['adapt', 'skill'].includes(command))) {
      print(say.help(canAdapt));
    } else if (command === 'adapt') {
      const { runAdapt } = await import('./adapt.js');
      await runAdapt({ ...context, packageFile });
    } else if (command === 'skill') {
      const { runSkill } = await import('./skill.js');
      runSkill({ ...context, skillFolder });
    } else {
      const set = readSet(path.resolve(folder));
      const isNew = canAdapt && command === 'get' && names.some((name) => /[+-]/.test(name));
      const made = isNew && (await (await import('./combine-set.js')).combineSet(set, names));
      try {
        const run = { search: runSearch, get: runGet, list: runList }[command];
        run({ ...context, set, ...(made ? { set: made.set, names: made.names } : {}) });
      } finally {
        if (made) made.done();
      }
    }
    return 0;
  } catch (error) {
    if (error instanceof UsageError) {
      warn(error.message);
      return error.exitCode;
    }
    if (process.env.DEBUG) throw error;
    warn(say.failed(error.message));
    return 1;
  }
}
