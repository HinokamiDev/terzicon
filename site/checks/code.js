// Runs the code samples of the icon pages, one page after the other, with the built package: React, Vue
// and Svelte render to HTML, the web component runs on the page. A framework without a way to run its
// sample fails, so that the site never shows code that nobody tried.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';
import { compile as compileSvelte } from 'svelte/compiler';
import { compileScript, parse } from 'vue/compiler-sfc';
import { frameworks } from '../src/frameworks.js';
import { formats } from '../src/icon-code.js';
import { checkSite, wait } from './with-site.js';

const ICONS = [
  'cart',
  'return',
  'store',
  'stroller',
  'search',
  'moon',
  'puzzle',
  'map',
  'star',
  'logo-vue',
];
const ROOT = path.join(import.meta.dirname, '../..');
const PACKAGE = path.join(ROOT, 'packages/terzicon');

/** The package of a brand has the same files as the one of the base set. */
const brandPackage = {
  name: 'brand-package',
  setup({ onResolve, onLoad }) {
    onResolve({ filter: /^terzicon-example/ }, ({ path: name }) => {
      const [, framework = 'react', file = 'index'] = name
        .replace('/text', name.split('/').length > 2 ? '/text' : '/react/text')
        .split('/');
      return { path: path.join(PACKAGE, 'dist', framework, `${file}.js`) };
    });
    onLoad({ filter: /\.svelte$/ }, ({ path: file }) => ({
      contents: compileSvelte(fs.readFileSync(file, 'utf8'), { generate: 'server' }).js.code,
      resolveDir: path.dirname(file),
    }));
  },
};

/** Bundles a module and returns its default export. */
async function load(contents, loader = 'js') {
  const { outputFiles } = await build({
    stdin: { contents, loader, resolveDir: import.meta.dirname },
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    jsx: 'automatic',
    plugins: [brandPackage],
    logLevel: 'error',
  });
  const module = { exports: {} };
  new Function('module', 'exports', 'require', outputFiles[0].text)(
    module,
    module.exports,
    createRequire(import.meta.url),
  );
  return module.exports.default;
}

function runReact(code) {
  const [imports, elements] = code.split(/\n\n/);
  return load(
    `${imports}
import { renderToStaticMarkup } from 'react-dom/server';
export default renderToStaticMarkup(<>${elements}</>);`,
    'jsx',
  );
}

function runVue(code) {
  const { content } = compileScript(parse(code).descriptor, { id: 'sample', inlineTemplate: true });
  return load(`${content.replace('export default', 'const Sample =')}
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
export default renderToString(createSSRApp(Sample));`);
}

function runSvelte(code) {
  const { js } = compileSvelte(code, { generate: 'server', filename: 'Sample.svelte' });
  return load(`${js.code.replace('export default', '')}
import { render } from 'svelte/server';
export default render(Sample).body;`);
}

/** The first line of the sample is the command that makes the file of the second line. */
function runHtml(code) {
  const [, command] = code.match(/<!-- terzicon (.*) -->/);
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-sample-'));
  const bin = path.join(PACKAGE, 'bin/terzicon.js');
  execFileSync(process.execPath, [bin, ...command.split(' '), '--out', folder], { stdio: 'pipe' });
  const script = fs.readFileSync(path.join(folder, 'terzicon-icon.js'), 'utf8');
  fs.rmSync(folder, { recursive: true });
  return { html: code.replace(/<script[^>]*><\/script>/, ''), script };
}

const RUN = { react: runReact, vue: runVue, svelte: runSvelte, html: runHtml };

/** The code that the page of an icon gives: a file of its own, used once in an app. */
const RUN_ALONE = {
  svg: (code) => code,
  html: (code) => code,
  react: (code) =>
    load(
      `import { renderToStaticMarkup } from 'react-dom/server';
${code.replace('export function', 'function')}
export default renderToStaticMarkup(<${code.match(/function (\w+)/)[1]} className="mine" />);`,
      'jsx',
    ),
  vue: (code) => runVue(`<script setup>\nconst nothing = null;\n</script>\n\n${code}`),
  svelte: runSvelte,
};

function measure({ html, script }) {
  document.body.innerHTML = html;
  if (script && !customElements.get('terzicon-icon')) (0, eval)(script);
  return [...document.querySelectorAll('svg, terzicon-icon')].map((icon) => {
    const svg = icon.shadowRoot?.querySelector('svg') || icon;
    const { width, height } = svg.getBBox();
    const name = [icon, svg].some(
      (it) => it.getAttribute('aria-label') || it.querySelector('title') || it.title,
    );
    const isHidden = [icon, svg].some((it) => it.getAttribute('aria-hidden') === 'true');
    return { size: Math.round(Math.max(width, height)), isNamed: !!name || isHidden };
  });
}

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;
  const page = await browser.newPage();
  for (const name of ICONS) {
    const file = path.join(import.meta.dirname, `../dist/icons/${name}/index.html`);
    if (!fs.existsSync(file)) continue;
    await page.goto(`${site}/icons/${name}/`);
    await wait(200);
    const samples = await page.evaluate(() =>
      [...document.querySelectorAll('[role=tabpanel]')].map((panel) =>
        [...panel.querySelectorAll('[data-code]')].map((button) =>
          button.dataset.code.replaceAll('\u007f', '\n'),
        ),
      ),
    );
    for (const [i, { id, label }] of frameworks.entries()) {
      if (!RUN[id]) {
        problems.push(`${label}: nobody runs this sample`);
        continue;
      }
      if (!samples[i]?.length) problems.push(`${name}, ${label}: no sample on the page`);
      for (const code of samples[i] || []) {
        count++;
        const wanted = (code.match(/<(terzicon-icon|[A-Z]\w*)/g) || []).length;
        const result = await RUN[id](code);
        const icons = await page.evaluate(measure, result.html ? result : { html: result });
        const drawn = icons.filter(({ size, isNamed }) => size > 8 && isNamed);
        if (!wanted || drawn.length !== wanted) {
          problems.push(`${name}, ${label}: ${drawn.length} of ${wanted} icons appear`);
        }
      }
    }
  }
  for (const name of ICONS) {
    await page.goto(`${site}/icons/${name}/`);
    await wait(500);
    for (const kind of ['default', 'text']) {
      await page.evaluate((k) => document.querySelector(`[name=kind][value=${k}]`).click(), kind);
      for (const format of Object.keys(formats)) {
        const what = `${name}, ${formats[format].label} alone, ${kind}`;
        const code = await page.evaluate(async (key) => {
          document.querySelector('#preview').textContent = '';
          const input = document.querySelector(`[name=format][value=${key}]`);
          input.checked = true;
          input.dispatchEvent(new Event('change', { bubbles: true }));
          for (let i = 0; i < 50; i++) {
            const text = document.querySelector('#preview').textContent;
            if (text) return text;
            await new Promise((resolve) => setTimeout(resolve, 60));
          }
          return '';
        }, format);
        count++;
        if (!RUN_ALONE[format]) problems.push(`${what}: nobody runs this code`);
        else if (!code) problems.push(`${what}: no code`);
        else {
          const html = await RUN_ALONE[format](code);
          if (format === 'react' && !html.includes('class="mine"')) {
            problems.push(`${what}: ignores attributes`);
          }
          if (kind === 'text' && !/vertical-align:\s*-/.test(html)) {
            problems.push(`${what}: does not sit on the line of the text`);
          }
          const seen = await page.evaluate((markup) => {
            const box = document.createElement('div');
            box.innerHTML = markup;
            document.body.append(box);
            const { width, height } = box.querySelector('svg')?.getBBox() || {};
            box.remove();
            return Math.max(width || 0, height || 0);
          }, html);
          if (!(seen > 8)) problems.push(`${what}: nothing appears`);
        }
      }
    }
  }
  return { checked: `${count} samples`, problems };
});
