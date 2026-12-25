// Compares the test sheet of an app with the SVG files:
//   node examples/native/compare.js <screenshot.png> <brand> [--left 0] [--top 100] [--out diff.png]
//
// The scale follows from the width of the screenshot: --width is the width of the screen in points.
// Prints how much of the ink is different, and how far each icon is from its place.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { openBrowser } from '../../packages/terzicon/src/measure/browser.js';
import { fileName } from '../../packages/terzicon/src/set/svg-file.js';
import { readExports } from '../../packages/terzicon/src/set/read-exports.js';
import { brands } from '../../tools/brands.js';
import { buildBrand } from './prepare.js';
import { sheetFor } from './sheet.js';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    left: { type: 'string', default: '0' },
    top: { type: 'string' },
    width: { type: 'string', default: '402' },
    out: { type: 'string', default: 'diff.png' },
  },
});
const [screenshot, brand] = positionals;
if (!screenshot || !brand) {
  console.error('Usage: node examples/native/compare.js <screenshot.png> <brand>');
  process.exit(2);
}

const folder = await buildBrand(brand);
const sheet = sheetFor(folder, brands[brand]);
const { icons } = JSON.parse(fs.readFileSync(path.join(folder, 'icons.json'), 'utf8'));
const components = Object.fromEntries(icons.map((icon) => [icon.name, icon.component]));
const drawings = sheet.cells.map(({ name, state, size, weight, rtl }) => {
  const flip = rtl ? 'transform="translate(24 0) scale(-1 1)"' : '';
  let content;
  if (size) {
    const svg = fs.readFileSync(path.join(folder, 'svg', `${fileName(name, state, size)}.svg`));
    content = String(svg).match(/<svg[^>]*>(.*)<\/svg>/s)[1];
  } else {
    const [{ states }] = readExports(folder, 'text', [components[name]]);
    content = states[state][weight]
      .map(([role, data]) => `<path fill="${sheet.colors[role]}" d="${data}"/>`)
      .join('');
  }
  return { side: size || sheet.em * sheet.fontSize, content: `<g ${flip}>${content}</g>` };
});

/** Runs in the page. */
async function compareInPage(url, { cell, columns, left, top, width, ink, background }, icons) {
  const load = async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  };
  const photo = await load(url);
  const scale = photo.width / width;
  const rows = Math.ceil(icons.length / columns);
  const size = {
    width: Math.round(columns * cell * scale),
    height: Math.round(rows * cell * scale),
  };
  const canvas = () => {
    const context = Object.assign(document.createElement('canvas'), size).getContext('2d');
    context.fillStyle = background;
    context.fillRect(0, 0, size.width, size.height);
    return context;
  };
  const app = canvas();
  app.drawImage(photo, -left * scale, -top * scale);
  const svg = canvas();
  const shapes = icons.map(({ side, content }, i) => {
    const x = ((i % columns) + 0.5) * cell - side / 2;
    const y = (Math.floor(i / columns) + 0.5) * cell - side / 2;
    return `<svg x="${x}" y="${y}" width="${side}" height="${side}" viewBox="0 0 24 24">${content}</svg>`;
  });
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" color="${ink}" width="${size.width}" height="${size.height}" viewBox="0 0 ${size.width / scale} ${size.height / scale}">${shapes.join('')}</svg>`;
  svg.drawImage(await load(`data:image/svg+xml,${encodeURIComponent(markup)}`), 0, 0);

  const pixels = [app, svg].map((c) => c.getImageData(0, 0, size.width, size.height).data);
  const paper = [...pixels[1].slice(0, 3)];
  const at = (x, y) => (y * size.width + x) * 4;
  const results = icons.map((_, i) => {
    const x0 = Math.round((i % columns) * cell * scale);
    const y0 = Math.round(Math.floor(i / columns) * cell * scale);
    const side = Math.floor(cell * scale);
    const measure = (dx, dy) => {
      let wrong = 0;
      let amount = 0;
      for (let y = y0 + 6; y < y0 + side - 6; y++) {
        for (let x = x0 + 6; x < x0 + side - 6; x++) {
          for (let c = 0; c < 3; c++) {
            const expected = pixels[1][at(x, y) + c];
            wrong += Math.abs(pixels[0][at(x + dx, y + dy) + c] - expected);
            amount += Math.abs(paper[c] - expected);
          }
        }
      }
      return wrong / amount;
    };
    let best = { error: Infinity };
    for (let dx = -5; dx <= 5; dx++) {
      for (let dy = -5; dy <= 5; dy++) {
        const error = measure(dx, dy);
        if (error < best.error) best = { error, dx, dy };
      }
    }
    return { ...best, inPlace: measure(0, 0) };
  });

  // The app, the SVG files, and black where they differ.
  const picture = Object.assign(document.createElement('canvas'), {
    width: size.width * 3,
    height: size.height,
  }).getContext('2d');
  picture.drawImage(app.canvas, 0, 0);
  picture.drawImage(svg.canvas, size.width, 0);
  app.globalCompositeOperation = 'difference';
  app.drawImage(svg.canvas, 0, 0);
  app.fillStyle = '#fff';
  app.fillRect(0, 0, size.width, size.height);
  picture.drawImage(app.canvas, size.width * 2, 0);
  return { scale, results, picture: picture.canvas.toDataURL('image/png') };
}

const browser = await openBrowser();
try {
  const page = await browser.newPage();
  const url = `data:image/png;base64,${fs.readFileSync(screenshot, 'base64')}`;
  const place = {
    ...sheet,
    left: +values.left,
    top: +(values.top ?? sheet.top),
    width: +values.width,
    cells: undefined,
  };
  const { scale, results, picture } = await page.evaluate(compareInPage, url, place, drawings);
  fs.writeFileSync(values.out, Buffer.from(picture.split(',')[1], 'base64'));
  const percent = (value) => `${(value * 100).toFixed(1)}%`;
  const describe = ({ name, state, size, weight, rtl }) =>
    [name, state, size || `text ${weight}`, rtl && 'rtl'].filter(Boolean).join(' ');
  const worst = results
    .map((result, i) => ({ ...result, cell: describe(sheet.cells[i]) }))
    .sort((a, b) => b.error - a.error);
  const mean = results.reduce((sum, { error }) => sum + error, 0) / results.length;
  const furthest = Math.max(...results.map(({ dx, dy }) => Math.max(Math.abs(dx), Math.abs(dy))));
  console.log(
    `${results.length} icons at ${scale}x. Different ink: ${percent(mean)} on average, ${percent(worst[0].error)} at most. Furthest from its place: ${furthest} px.`,
  );
  for (const { cell, error, dx, dy } of worst.slice(0, 5)) {
    console.log(`  ${cell}: ${percent(error)}, moved ${dx}, ${dy} px`);
  }
  console.log(pathToFileURL(path.resolve(values.out)).href);
} finally {
  await browser.close();
}
