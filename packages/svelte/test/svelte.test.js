import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { pathToFileURL } from 'node:url';
import zlib from 'node:zlib';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { build } from 'vite';
import { checkExample, hasBrowser, prepareExamples, run } from '../../../tools/examples.js';
import { assertSameAsReact } from '../../../tools/same-as-react.js';

const ROOT = path.join(import.meta.dirname, '../../..');
const folder = fs.mkdtempSync(path.join(ROOT, '.try-svelte-'));
after(() => fs.rmSync(folder, { recursive: true, force: true }));

/** Compiles a module that uses the set, as a project does. */
async function compile(name, code, options) {
  const entry = path.join(folder, `${name}.js`);
  fs.writeFileSync(entry, code);
  const outDir = path.join(folder, name);
  await build({
    root: folder,
    configFile: false,
    logLevel: 'error',
    plugins: [svelte({ configFile: false })],
    ...options,
    build: { outDir, ...options.build(entry) },
  });
  const [file] = fs.readdirSync(outDir).filter((entryName) => /\.m?js$/.test(entryName));
  return path.join(outDir, file);
}

test('Svelte writes what React writes, also on a server', async () => {
  const file = await compile(
    'server',
    `import { render } from 'svelte/server';
import * as icons from 'terzicon/svelte';
import * as text from 'terzicon/svelte/text';
export const write = (module, component, { icon, ...props }) =>
  render({ icons, text }[module][component], {
    props: { ...props, ...(icon ? { icon: icons[icon] } : {}) },
  }).body;`,
    { ssr: { noExternal: true }, build: (entry) => ({ ssr: entry }) },
  );
  const { write } = await import(pathToFileURL(file).href);
  await assertSameAsReact(write);
});

for (const kind of ['plain', 'brand']) {
  const skip = hasBrowser() ? false : 'no browser';
  test(`the Svelte shop looks like the SVG files: ${kind} set`, { skip }, async (t) => {
    const { project, set, remove } = await prepareExamples(kind);
    t.after(remove);
    const shop = path.join(project, 'svelte');
    run(shop, 'npm', 'run', 'build');
    const { icons } = await checkExample({ root: path.join(shop, 'dist'), set });
    assert.equal(icons, 32);
  });
}

test('one icon stays small in a bundle', async () => {
  const file = await compile('one', `import { Cart } from 'terzicon/svelte'; console.log(Cart);`, {
    build: (entry) => ({
      lib: { entry, formats: ['es'] },
      rollupOptions: { external: /^svelte(\/|$)/ },
      minify: true,
    }),
  });
  const code = fs.readFileSync(file);
  assert.ok(!code.includes('Favorite'));
  const size = zlib.gzipSync(code).length;
  assert.ok(size < 3900, `${size} bytes`);
});

test('types catch mistakes', () => {
  const place = path.join(folder, 'types');
  fs.mkdirSync(place);
  const compilerOptions = {
    strict: true,
    target: 'esnext',
    module: 'esnext',
    moduleResolution: 'bundler',
    types: [],
  };
  fs.writeFileSync(
    path.join(place, 'tsconfig.json'),
    JSON.stringify({ compilerOptions, include: ['*.svelte'] }),
  );
  const check = (markup) => {
    fs.writeFileSync(
      path.join(place, 'Use.svelte'),
      `<script lang="ts">
  import { Cart, IconButton } from 'terzicon/svelte';
  import { Cart as TextCart } from 'terzicon/svelte/text';
  void [Cart, IconButton, TextCart];
</script>
${markup}
`,
    );
    const command = path.join(ROOT, 'node_modules/svelte-check/bin/svelte-check');
    const flags = ['--workspace', place, '--tsconfig', path.join(place, 'tsconfig.json')];
    return spawnSync(process.execPath, [command, ...flags, '--output', 'human'], {
      encoding: 'utf8',
    });
  };
  const good = check(
    '<Cart selected badge size="1em" title="Cart" /><TextCart weight={600} /><IconButton icon={Cart} label="x" />',
  );
  assert.equal(good.status, 0, good.stdout);
  assert.match(check('<Cart size={true} />').stdout, /not assignable to type/);
  assert.match(check('<Cart weight={600} />').stdout, /weight/);
  assert.match(check('<IconButton label="x" />').stdout, /icon/);
});
