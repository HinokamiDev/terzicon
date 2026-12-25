import fs from 'node:fs';
import path from 'node:path';
import { UsageError } from './arguments.js';

/** Writes the instructions for an AI tool where Claude Code looks for them. */
export function runSkill({ skillFolder, options, language, say, print }) {
  const folder = options.out ?? path.join('.claude', 'skills', 'terzicon');
  const file = path.join(folder, 'SKILL.md');
  const content = fs.readFileSync(
    path.join(skillFolder, language === 'tr' ? 'SKILL.tr.md' : 'SKILL.md'),
  );
  if (fs.existsSync(file) && !fs.readFileSync(file).equals(content) && !options.overwrite) {
    throw new UsageError(say.fileDiffers([file]), 1);
  }
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(file, content);
  print(file.split(path.sep).join('/'));
}
