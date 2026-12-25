// Installs the packed package in a copy of each example outside the repository, builds it as a stranger
// would and compares its icons with the SVG files: npm run check-examples
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkExample, hasBrowser, run } from './examples.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/terzicon/package.json')));
const PAGES = { element: '', sprite: 'dist/', vue: 'dist/', svelte: 'dist/' };

if (!hasBrowser()) {
  console.error('This needs Chrome, Edge or Chromium');
  process.exit(1);
}
const project = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-examples-'));
try {
  fs.cpSync(path.join(ROOT, 'examples'), project, {
    recursive: true,
    filter: (file) => !['node_modules', 'dist', 'icons'].includes(path.basename(file)),
  });
  for (const [example, page] of Object.entries(PAGES)) {
    const folder = path.join(project, example);
    const file = path.join(folder, 'package.json');
    const manifest = JSON.parse(fs.readFileSync(file));
    manifest.dependencies.terzicon = `file:${ROOT}dist/terzicon-${version}.tgz`;
    fs.writeFileSync(file, JSON.stringify(manifest));
    run(folder, 'npm', 'install', '--prefer-offline', '--no-audit', '--no-fund');
    run(folder, 'npm', 'run', 'build');
    // Vite writes addresses from the root of the site.
    const isVite = 'vite' in (manifest.devDependencies || {});
    const { icons } = await checkExample({
      root: isVite ? path.join(folder, page) : project,
      page: isVite ? '' : `${example}/${page}`,
      set: path.join(folder, 'node_modules/terzicon/dist'),
    });
    console.log(`${example}: ${icons} icons look like their SVG files`);
    fs.rmSync(path.join(folder, 'node_modules'), { recursive: true, force: true });
  }
} finally {
  fs.rmSync(project, { recursive: true, force: true });
}
