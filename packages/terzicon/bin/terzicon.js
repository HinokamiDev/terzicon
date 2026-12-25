#!/usr/bin/env node
import { fileURLToPath } from 'node:url';
import { main } from '../src/cli/main.js';

const file = (path) => fileURLToPath(new URL(path, import.meta.url));

process.exitCode = await main(process.argv.slice(2), {
  folder: file('../dist/'),
  packageFile: file('../package.json'),
  skillFolder: file('../skill/'),
});
