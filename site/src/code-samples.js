// The samples under "your whole set" are colored when the site is built, with the plain icon. When a
// visitor adds a sign or takes another drawing, their names have to follow, or the code that is
// copied gives an icon that nobody chose.
import { frameworks } from './frameworks.js';

const KEYS = ['name', 'component', 'label', 'spelled'];
/** A letter that no code has, for each part that changes. */
const MARKS = Object.fromEntries(KEYS.map((key, i) => [key, String.fromCharCode(0xe000 + i)]));

/** Where the changing parts are. The label and the component can be the same word, so no searching. */
function partsOf(marked, values) {
  const parts = [];
  let text = '';
  for (const letter of marked) {
    const key = KEYS.find((it) => MARKS[it] === letter);
    if (key) parts.push({ key, start: text.length, end: text.length + values[key].length });
    text += key ? values[key] : letter;
  }
  return { parts, text };
}

/** The pieces of text of a block that hold a changing part. The block itself stays: its button works. */
function piecesOf(block, { parts, text }) {
  const pieces = [];
  const lines = text.split('\n');
  let lineStart = 0;
  block.querySelectorAll('.ec-line .code').forEach((line, i) => {
    let start = lineStart;
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const plain = node.data;
      const own = parts
        .filter((part) => part.start >= start && part.end <= start + plain.length)
        .map((part) => ({ key: part.key, from: part.start - start, to: part.end - start }))
        .reverse();
      if (own.length) pieces.push({ node, plain, own });
      start += plain.length;
    }
    lineStart += lines[i].length + 1;
  });
  return pieces;
}

/** Finds the samples of the page once, and returns what writes them again for another drawing. */
export function codeSamples(root, about, commandOf) {
  const marks = { ...about, ...MARKS };
  const marked = frameworks.flatMap(({ example, nextToText }) => [
    example(marks),
    ...(nextToText ? [nextToText(marks)] : []),
  ]);
  marked.push(commandOf(MARKS.spelled));
  const blocks = [...root.querySelectorAll('.expressive-code')];
  if (blocks.length !== marked.length) throw new Error('The samples and the page do not agree');
  const plain = { ...about, spelled: about.name };
  const found = blocks.map((block, i) => {
    const code = partsOf(marked[i], plain);
    const pieces = piecesOf(block, code);
    const count = pieces.reduce((sum, { own }) => sum + own.length, 0);
    if (count !== code.parts.length) throw new Error('A sample does not show its own code');
    return { pieces, button: block.querySelector('[data-code]') };
  });
  return (now) =>
    found.forEach(({ pieces, button }, i) => {
      for (const { node, plain: before, own } of pieces)
        node.data = own.reduce(
          (text, { key, from, to }) => text.slice(0, from) + now[key] + text.slice(to),
          before,
        );
      // Expressive Code keeps the lines of the copy button apart with this letter.
      if (button) button.dataset.code = partsOf(marked[i], now).text.replaceAll('\n', '\u007f');
    });
}
