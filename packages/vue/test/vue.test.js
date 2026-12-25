import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import zlib from 'node:zlib';
import { build } from 'esbuild';
import * as icons from 'terzicon/vue';
import * as text from 'terzicon/vue/text';
import { h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { checkExample, hasBrowser, prepareExamples, run } from '../../../tools/examples.js';
import { assertSameAsReact } from '../../../tools/same-as-react.js';

const ROOT = path.join(import.meta.dirname, '../../..');

test('Vue writes what React writes, also on a server', () =>
  assertSameAsReact((module, component, { icon, ...props }) =>
    renderToString(
      h({ icons, text }[module][component], { ...props, ...(icon ? { icon: icons[icon] } : {}) }),
    ),
  ));

for (const kind of ['plain', 'brand']) {
  const skip = hasBrowser() ? false : 'no browser';
  test(`the Vue shop looks like the SVG files: ${kind} set`, { skip }, async (t) => {
    const { project, set, remove } = await prepareExamples(kind);
    t.after(remove);
    const folder = path.join(project, 'vue');
    run(folder, 'npm', 'run', 'build');
    const { icons: compared } = await checkExample({ root: path.join(folder, 'dist'), set });
    assert.equal(compared, 32);
  });
}

test('one icon stays small in a bundle', async () => {
  const { outputFiles } = await build({
    stdin: {
      contents: `import { Cart } from 'terzicon/vue'; console.log(Cart);`,
      resolveDir: ROOT,
    },
    bundle: true,
    minify: true,
    format: 'esm',
    external: ['vue'],
    write: false,
  });
  const size = zlib.gzipSync(outputFiles[0].contents).length;
  assert.ok(size < 3600, `${size} bytes`);
});

test('types catch mistakes', (t) => {
  const folder = fs.mkdtempSync(path.join(ROOT, 'node_modules/.vue-types-'));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  const compilerOptions = {
    strict: true,
    target: 'esnext',
    module: 'esnext',
    moduleResolution: 'bundler',
    types: [],
  };
  fs.writeFileSync(
    path.join(folder, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions,
      include: ['*.vue'],
      vueCompilerOptions: { strictTemplates: true },
    }),
  );
  const check = (template) => {
    fs.writeFileSync(
      path.join(folder, 'Use.vue'),
      `<script setup lang="ts">
import { Cart, IconButton } from 'terzicon/vue';
import { Cart as TextCart } from 'terzicon/vue/text';
void [Cart, IconButton, TextCart];
</script>
<template>${template}</template>
`,
    );
    const tsc = path.join(ROOT, 'node_modules/vue-tsc/bin/vue-tsc.js');
    return spawnSync(process.execPath, [tsc, '--noEmit', '-p', folder], { encoding: 'utf8' });
  };
  const good = check(
    '<Cart selected badge size="1em" title="Cart" /><TextCart :weight="600" /><IconButton :icon="Cart" label="x" />',
  );
  assert.equal(good.status, 0, good.stdout);
  assert.match(check('<Cart :size="true" />').stdout, /not assignable to type/);
  assert.match(check('<Cart :weight="600" />').stdout, /weight/);
  assert.match(check('<IconButton label="x" />').stdout, /icon/);
});
