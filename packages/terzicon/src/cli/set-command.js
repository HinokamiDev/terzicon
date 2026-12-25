#!/usr/bin/env node
// The command inside a set. It only knows the icons around it: search, get and list.
import { fileURLToPath } from 'node:url';
import { main } from './main.js';

const folder = fileURLToPath(new URL('..', import.meta.url));

process.exitCode = await main(process.argv.slice(2), {
  folder,
  packageFile: `${folder}package.json`,
});
