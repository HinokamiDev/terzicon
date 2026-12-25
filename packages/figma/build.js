// Builds the plugin into packages/figma/dist: node packages/figma/build.js
// Figma takes two files: code.js, and ui.html with everything inside it, the plain set too.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { packFiles } from './src/pack.js';
import { SET_FILES } from './src/read-set.js';

const at = (file) => fileURLToPath(new URL(file, import.meta.url));
const PLAIN_SET = at('../terzicon/dist/');

if (!SET_FILES.every((file) => fs.existsSync(PLAIN_SET + file))) {
  console.error('The plain set is missing. Run `npm run build` first.');
  process.exit(1);
}

async function bundle(file, target) {
  const { outputFiles } = await build({
    entryPoints: [at(file)],
    bundle: true,
    write: false,
    minify: true,
    format: 'iife',
    charset: 'utf8',
    target,
    legalComments: 'none',
  });
  return outputFiles[0].text;
}

const files = SET_FILES.map((file) => [file, fs.readFileSync(PLAIN_SET + file, 'utf8')]);
const plainSet = await packFiles(Object.fromEntries(files));
const script = await bundle('src/ui/main.js', 'chrome110');
const parts = {
  '/* style */': fs.readFileSync(at('src/ui/style.css'), 'utf8'),
  '<!-- plain set -->': Buffer.from(plainSet).toString('base64'),
  '/* script */': script.replaceAll('</script', '<\\/script'),
};
let html = fs.readFileSync(at('src/ui/index.html'), 'utf8');
for (const [place, content] of Object.entries(parts)) html = html.replace(place, () => content);

fs.mkdirSync(at('dist'), { recursive: true });
fs.writeFileSync(at('dist/ui.html'), html);
fs.writeFileSync(at('dist/code.js'), await bundle('src/code.js', 'es2017'));
for (const file of ['ui.html', 'code.js']) {
  console.log(`${file} ${Math.round(fs.statSync(at(`dist/${file}`)).size / 1024)} KB`);
}
