// Starts a file for a new icon: npm run new-icon -- "Paper plane" "Kâğıt uçak"
import fs from 'node:fs';
import { format } from 'prettier';

const NOT_DRAWN = new URL('../packages/terzicon/data/not-drawn.json', import.meta.url);

const [title, turkish] = process.argv.slice(2);
if (!title || !turkish) {
  console.error(
    'Give the English and the Turkish name: npm run new-icon -- "Paper plane" "Kâğıt uçak"',
  );
  process.exit(2);
}
const name = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const file = new URL(`../icons/${name}.js`, import.meta.url);
if (fs.existsSync(file)) {
  console.error(`icons/${name}.js is already there`);
  process.exit(1);
}

// The search already knows many things that nobody has drawn yet. Their words move to the new icon.
const lines = fs.readFileSync(NOT_DRAWN, 'utf8').split('\n');
const readEntry = (line) => (line.startsWith('{') ? JSON.parse(line.replace(/,$/, '')) : null);
const isThisIcon = (line) => readEntry(line)?.name.en.toLowerCase() === title.toLowerCase();
const known = readEntry(lines.find(isThisIcon) || '');
if (known) {
  const rest = lines.filter((line) => !isThisIcon(line)).join('\n');
  fs.writeFileSync(NOT_DRAWN, rest.replace(/,(\s*\])/, '$1'));
}
const nothing = { en: [], tr: [] };
const { words = nothing, phrases = nothing } = known || {};

const code = `import { circle, path, rect } from '#draw';

export const about = {
  name: ${JSON.stringify({ en: title, tr: turkish })},
  topic: '', // choose one of packages/terzicon/data/topics.js
  sectors: [], // from packages/terzicon/data/sectors.js, or 'core' when every brand needs it
  words: ${JSON.stringify(words)}, // three to six other names
};

/** Drawn on a 24 unit grid, between 2 and 22. \`p\` is the profile of the brand. */
export function draw(p) {
  return {
    body: [path(rect(3, 3, 18, 18), p)], // closed outline: a line by default, filled when selected
    dots: [circle(12, 12, 2)], // small shapes inside the body
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
export const phrases = ${JSON.stringify(phrases)};
`;
const style = { parser: 'babel', singleQuote: true, printWidth: 100 };
fs.writeFileSync(file, await format(code, style));
console.log(`icons/${name}.js${known ? ', with the search phrases it already had' : ''}
See it: npm run preview -- ${name}`);
