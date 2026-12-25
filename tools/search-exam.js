// Scores the search on questions that people would type: node tools/search-exam.js [tune|check|all]
//
// The questions in search-exam/ were written before the search saw them, four for each icon: from an
// older person, a hurried teenager, a shopkeeper and an English speaker. The last file has the one or
// two words that people type into the search of any icon site. Only the "tune" half may
// be used to change words or numbers; the "check" half tells whether that really helped.
//   accept: for question 1 to 4, every icon that would be a right answer
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { loadCatalog } from './catalog.js';
import { createSearch } from '../packages/terzicon/src/search/search.js';

/** Icons that may drop out of the first three when the set grows. Lower than this fails the build. */
const REQUIRED = { drawn: 0.94, wrongAndCertain: 0.035 };

const part = process.argv[2] || 'all';
const inTuneHalf = ({ icon, notDrawn }) =>
  createHash('md5')
    .update(icon || notDrawn)
    .digest()[0] %
    2 ===
  0;
const search = createSearch(await loadCatalog());
const percent = (n, of) => `${((100 * n) / (of || 1)).toFixed(1)}%`.padStart(6);

const folder = new URL('search-exam/', import.meta.url);
const total = { asked: 0, first: 0, three: 0, certain: 0, wrong: 0 };
for (const file of fs.readdirSync(folder).sort()) {
  const drawn = { asked: 0, first: 0, three: 0, certain: 0, wrong: 0 };
  const missing = { asked: 0, right: 0, misled: 0 };
  for (const entry of JSON.parse(fs.readFileSync(new URL(file, folder)))) {
    if (part !== 'all' && (part === 'tune') !== inTuneHalf(entry)) continue;
    entry.questions.forEach((question, i) => {
      const result = search(question);
      if (entry.notDrawn) {
        missing.asked++;
        if (result.notDrawn?.en === entry.notDrawn) missing.right++;
        if (result.certain) missing.misled++;
        return;
      }
      const accepted = entry.accept?.[i + 1] || [entry.icon];
      const place = result.icons
        .map(({ name, variantOf }) => variantOf || name)
        .findIndex((name) => accepted.includes(name));
      drawn.asked++;
      if (place === 0) drawn.first++;
      if (place >= 0 && place < 3) drawn.three++;
      if (result.certain) drawn.certain++;
      if (result.certain && place !== 0) drawn.wrong++;
    });
  }
  for (const key of Object.keys(total)) total[key] += drawn[key];
  console.log(
    `${file.slice(0, -5)}  first ${percent(drawn.first, drawn.asked)}  top three ${percent(drawn.three, drawn.asked)}` +
      `  certain ${percent(drawn.certain, drawn.asked)}, wrong ${percent(drawn.wrong, drawn.certain)}  (${drawn.asked})` +
      (missing.asked
        ? `  not drawn: ${percent(missing.right, missing.asked)}, misled ${missing.misled}`
        : ''),
  );
}
console.log(
  `all  first ${percent(total.first, total.asked)}  top three ${percent(total.three, total.asked)}  wrong when certain ${percent(total.wrong, total.certain)}`,
);
if (part === 'all') {
  const failed =
    total.three / total.asked < REQUIRED.drawn ||
    total.wrong / total.certain > REQUIRED.wrongAndCertain;
  if (failed) {
    console.error('The search got worse. Look at the words of the icons you changed.');
    process.exit(1);
  }
}
