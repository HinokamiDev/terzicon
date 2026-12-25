// Draws the picture that stands beside a shared link of the site: node tools/share-picture.js
import fs from 'node:fs';
import sharp from 'sharp';
import { loadIcons } from '../packages/draw/load.js';
import { render } from '../packages/draw/render.js';
import { openBrowser } from '../packages/terzicon/src/measure/browser.js';
import { brands } from './brands.js';

const ICONS = [
  ['cart'],
  ['favorite', 'selected'],
  ['delivery'],
  ['store'],
  ['gift'],
  ['notification', 'selected'],
];
const PAPER = { harbor: '#F3F1EC', pebble: '#FFFFFF', quill: '#FBF1F5', volta: '#16191D' };
const BY_HAND = ['tint', 'corners', 'variants']; // the command does not measure these
const [WIDTH, HEIGHT] = [1200, 630];

const library = await loadIcons();
const rows = Object.entries(brands).map(([key, made]) => {
  const brand = Object.fromEntries(
    Object.entries(made).filter(([name]) => !BY_HAND.includes(name)),
  );
  const icons = ICONS.map(([name, state]) => render(library, name, brand, { state, width: 74 }));
  return `<div style="background:${PAPER[key]}">${icons.join('')}</div>`;
});
const font = fs.readFileSync(new URL('../site/public/archivo.woff2', import.meta.url), 'base64');
const page = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:${WIDTH}px;height:${HEIGHT}px;display:grid;grid-template-columns:474px 1fr;font-family:Archivo;color:#1E3554;background:#FFF}
header{padding:56px 0 52px 60px;display:flex;flex-direction:column;justify-content:space-between}
b{font-size:34px;font-weight:700;letter-spacing:-.01em}
h1{font-size:80px;line-height:.98;letter-spacing:-.04em;font-weight:700}
p{font-size:25px;line-height:1.35;font-weight:500}
main{display:grid;grid-template-rows:repeat(4,1fr)}
main div{display:flex;align-items:center;justify-content:space-evenly;padding:0 22px}
</style><header><b>Terzicon</b><h1>Icons<br>cut to fit<br>your brand</h1><p>1,000 open source icons.<br>SVG, React, Vue, Svelte.</p></header><main>${rows.join('')}</main>`;

const browser = await openBrowser();
try {
  const tab = await browser.newPage();
  await tab.setViewport({ width: WIDTH, height: HEIGHT });
  await tab.goto(`data:text/html;base64,${Buffer.from(page).toString('base64')}`);
  await tab.evaluate(() => globalThis.document.fonts.ready.then(() => true));
  const shot = await tab.screenshot({ x: 0, y: 0, width: WIDTH, height: HEIGHT });
  const file = new URL('../site/public/share.png', import.meta.url);
  await sharp(Buffer.from(shot, 'base64')).png({ palette: true }).toFile(file.pathname);
} finally {
  await browser.close();
}
