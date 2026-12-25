// Every main word of every icon must find that icon among the first three results. When a new icon
// takes a word away from an older one, this check says so: node tools/check-words.js [accept]
import fs from 'node:fs';
import { createSearch } from '../packages/terzicon/src/search/search.js';
import { loadCatalog } from './catalog.js';

const FILE = new URL('known-word-conflicts.json', import.meta.url);
const catalog = await loadCatalog();
const search = createSearch(catalog);
const known = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE)) : [];
const conflicts = [];
let count = 0;

for (const icon of catalog.icons.filter(({ variantOf }) => !variantOf)) {
  for (const word of [icon.title.en, icon.title.tr, ...icon.words.en, ...icon.words.tr]) {
    count++;
    const found = search(word, 6).icons.map(({ name, variantOf }) => variantOf || name);
    const names = [...new Set(found)];
    const place = names.indexOf(icon.name);
    if (place >= 0 && place <= 2) continue;
    conflicts.push({ text: `${icon.name}: ${word}`, winners: names.slice(0, 3) });
  }
}

if (process.argv[2] === 'accept') {
  fs.writeFileSync(
    FILE,
    JSON.stringify(
      conflicts.map(({ text }) => text),
      null,
      2,
    ) + '\n',
  );
  console.log(`${conflicts.length} conflicts accepted`);
} else {
  const fresh = conflicts.filter(({ text }) => !known.includes(text));
  console.log(`${count} words, ${conflicts.length} hard to find, ${fresh.length} of them new`);
  if (fresh.length) {
    for (const { text, winners } of fresh) {
      const [name, word] = text.split(': ');
      console.log(`"${word}" no longer finds ${name}; it finds ${winners.join(', ')}`);
    }
    console.log(`If one of these icons is yours, take the word out of its words or phrases. If your icon really is
the better answer, accept the change: node tools/check-words.js accept`);
    process.exitCode = 1;
  }
}
