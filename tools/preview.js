// Draws icons on one page, in every made-up brand, state and size: npm run preview -- cart lock
import fs from 'node:fs';
import path from 'node:path';
import { loadIcons } from '../packages/draw/load.js';
import { render } from '../packages/draw/render.js';
import { brands } from './brands.js';

const library = await loadIcons();
const names = process.argv.slice(2);
if (!names.length) {
  console.error('Which icons? Example: npm run preview -- cart lock');
  process.exit(2);
}

const draw = (name, brand, options) => render(library, name, brand, options);
const row = (name, [brandName, brand]) => {
  const large = library.statesOf(name).map((state) => draw(name, brand, { state, width: 96 }));
  const small = [24, 20, 16].map((size) => draw(name, brand, { size, width: size }));
  const text = Object.keys(brand.typeface.stems).map((weight) =>
    draw(name, brand, { textWeight: +weight, width: 32 }),
  );
  const style = `background:${brand.background || '#fff'};color:${brand.ink}`;
  const group = (label, drawings) =>
    `<figure><div>${drawings.join('')}</div><figcaption>${label}</figcaption></figure>`;
  const groups = [
    group(library.statesOf(name).join(', '), large),
    group('24, 20, 16 px', small),
    group(`next to text of weight ${Object.keys(brand.typeface.stems).join(', ')}`, text),
  ];
  return `<section style="${style}"><b>${name}, ${brandName}</b><div>${groups.join('')}</div></section>`;
};
const sections = names.flatMap((name) => Object.entries(brands).map((entry) => row(name, entry)));
const file = path.resolve('dist/preview.html');
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(
  file,
  `<!doctype html><meta charset="utf-8"><title>Preview</title>
<style>body{margin:0;font:14px system-ui}section{padding:16px 24px}div{display:flex;gap:24px;align-items:center}figure{margin:12px 32px 0 0}figcaption{margin-top:8px;opacity:.7}</style>
${sections.join('\n')}`,
);
console.log(file);
