// Runs every check of the finished site at the same time and prints what each of them says.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const NOT_CHECKS = ['all.js', 'contrast.js', 'with-site.js'];
const AT_ONCE = 4;
const folder = import.meta.dirname;
const waiting = fs.readdirSync(folder).filter((file) => !NOT_CHECKS.includes(file));

async function run(file) {
  const child = spawn(process.execPath, [path.join(folder, file)]);
  let output = '';
  for (const stream of [child.stdout, child.stderr]) stream.on('data', (data) => (output += data));
  const code = await new Promise((resolve) => child.once('close', resolve));
  console.log(`${code ? 'FAILED' : 'ok'}  ${file}: ${output.trim().replaceAll('\n', '\n    ')}`);
  if (code) process.exitCode = 1;
}

const worker = async () => {
  while (waiting.length) await run(waiting.shift());
};
await Promise.all(Array.from({ length: AT_ONCE }, worker));
