// Packs the package, installs it in an empty project and uses it as a stranger would:
// npm run check-package
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { findBrowser } from '../packages/terzicon/src/measure/browser.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/terzicon/package.json')));
const project = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-project-'));
const isWindows = process.platform === 'win32';
const execute = promisify(execFile);
const run = async (command, ...args) => {
  const options = { cwd: project, shell: isWindows, env: { ...process.env, LANG: 'en_US.UTF-8' } };
  return (await execute(command, args, options)).stdout.trim();
};

const PAGE = `<!doctype html><title>Shop</title><style>header{background:#fff;color:#123456;height:80px;font:16px Arial}
button{background:#c2185b;color:#fff;border:0;border-radius:8px;height:40px;width:120px}</style>
<header><nav><a>Women</a> <a>Men</a> <a>Children</a></nav></header><main>Products <button>Buy</button></main>`;
const server = http.createServer((_, response) => {
  response.writeHead(200, { 'content-type': 'text/html' });
  response.end(PAGE);
});

try {
  fs.writeFileSync(path.join(project, 'package.json'), '{ "private": true, "type": "module" }');
  await run(
    'npm',
    'i',
    '--prefer-offline',
    '--no-audit',
    '--no-fund',
    'react',
    'react-dom',
    path.join(ROOT, `dist/terzicon-${version}.tgz`),
  );

  assert.equal(await run('npx', 'terzicon', '--version'), version);
  assert.match(await run('npx', 'terzicon', 'search', 'wishlist'), /^favorite /m);
  assert.match(await run('npx', 'terzicon', 'skill'), /SKILL\.md$/);

  const packages = ['terzicon'];
  if (findBrowser()) {
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const site = `http://127.0.0.1:${server.address().port}`;
    await run('npx', 'terzicon', 'adapt', site, '--sector', 'fashion', '--name', 'shop');
    // The set has to work without the package that made it.
    await run('npm', 'uninstall', '--no-audit', '--no-fund', 'terzicon');
    await run('npm', 'i', '--prefer-offline', '--no-audit', '--no-fund', './terzicon-shop');
    const found = await run('node', 'terzicon-shop/bin/terzicon.js', 'search', 'wishlist');
    assert.match(found, /^favorite /m);
    const logo = await run('node', 'terzicon-shop/bin/terzicon.js', 'search', 'instagram');
    assert.match(logo, /^logo-instagram /);
    for (const format of ['swiftui', 'android', 'react-native', 'flutter', 'uitoolkit']) {
      const args = ['get', 'cart', '--format', format, '--out', format];
      const files = await run('node', 'terzicon-shop/bin/terzicon.js', ...args);
      for (const file of files.split('\n'))
        assert.ok(fs.existsSync(path.join(project, file)), file);
    }
    packages[0] = 'terzicon-shop';
  } else console.log('No browser on this computer: `adapt` was not tried');

  fs.writeFileSync(
    path.join(project, 'use.js'),
    `import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Cart } from '${packages[0]}';
import { Cart as TextCart } from '${packages[0]}/text';
console.log(renderToStaticMarkup(createElement('p', null, createElement(Cart), createElement(TextCart))));`,
  );
  assert.match(await run('node', 'use.js'), /^<p><svg.*<svg.*<\/p>$/s);
  console.log(`${packages[0]} works in an empty project`);
} finally {
  server.close();
  fs.rmSync(project, { recursive: true, force: true });
}
