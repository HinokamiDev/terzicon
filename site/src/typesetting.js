// Decides where lines may break. The words never change: some spaces become non-breaking.
//
// Weak words such as "the" or "ve" stay with the word they belong to, a number stays with its unit,
// and no paragraph ends in a single word. When such a chain gets too long for a narrow column, its
// weakest link opens again. Works on the server and in the browser.

const words = (text) => new Set(text.trim().split(/\s+/));

const STAYS_WITH_NEXT = {
  en: words(`
    a an and any as at but by ch. dr each every fig. for from her his if in into its least less more
    most mr mrs ms my no no. nor not of on onto or our p. per pp. prof so some st. such than that the
    their these this those to too upon very via vol. with your
  `),
  tr: words(`
    ama ancak av. az bazı bir birkaç birçok bkz. bu bütün daha doç. dr. en fakat hem her hiçbir ile
    kimi ne no. pek prof. s. sayın sf. t.c. tüm ve veya ya yahut çok şu
  `),
};

const STAYS_WITH_PREVIOUS = words(`
  beri bey bile boyunca da dahi de değil diye dolayı doğru efendi gibi göre hanım hoca ile ise
  itibaren için kadar karşı ki mi mu mü mı olarak paşa rağmen sonra yana önce üzere
`);

const PHRASES = {
  en: [
    'icon set',
    'screen reader',
    'screen readers',
    'font weight',
    'ai tool',
    'ai tools',
    'bot check',
    'next to',
    'at least',
  ],
  tr: [
    'yapay zekâ',
    'yapay zekâna',
    'ikon seti',
    'site adresi',
    'sektöre özel',
    '10 saniye',
    'tek başına',
    'tek dosyada',
    'ekran okuyucudan',
    'robot kontrolü',
    'marka ayarına',
    'font-weight değeridir',
  ],
};

// How strongly two neighbors hold together
const WEAK_WORD = 4;
const LAST_TWO = 3.5;
const PHRASE = 3;
const DATE = 2;
const SENTENCE_START = 2;

const NBSP = '\u00a0';

const bare = (word, language) =>
  word.toLocaleLowerCase(language).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');

function findBonds(list, language, keepLastTwo) {
  const bonds = Array(list.length - 1).fill(0);
  const strengthen = (i, strength) => (bonds[i] = Math.max(bonds[i], strength));
  for (let i = 0; i < bonds.length; i++) {
    const [word, next] = [list[i], list[i + 1]];
    if (!/[.,;:!?]$/.test(word)) {
      if (STAYS_WITH_NEXT[language].has(bare(word, language))) strengthen(i, WEAK_WORD);
      if (language === 'tr' && STAYS_WITH_PREVIOUS.has(bare(next, language))) {
        strengthen(i, WEAK_WORD);
      }
      if (/\d/.test(word)) strengthen(i, word.includes('’') ? DATE : PHRASE);
      if (i && /[.!?]$/.test(list[i - 1])) strengthen(i, SENTENCE_START);
    }
    if (bare(word, language) === 'yüzde' && /^\d/.test(next)) strengthen(i, WEAK_WORD);
  }
  const lower = list.map((word) => bare(word, language));
  for (const phrase of PHRASES[language]) {
    const parts = phrase.split(' ');
    for (let i = 0; i + parts.length <= list.length; i++) {
      if (!parts.every((part, j) => lower[i + j] === part)) continue;
      for (let j = 0; j < parts.length - 1; j++) strengthen(i + j, PHRASE);
    }
  }
  if (keepLastTwo && list.length > 2) strengthen(list.length - 2, LAST_TWO);
  return bonds;
}

/** Opens the weakest bond of every chain that is longer than `width` characters. */
function loosen(bonds, list, width) {
  for (let start = 0; start < bonds.length;) {
    let end = start;
    while (end < bonds.length && bonds[end]) end++;
    if (end === start || list.slice(start, end + 1).join(' ').length <= width) {
      start = end + 1;
      continue;
    }
    const weakest = Math.min(...bonds.slice(start, end));
    const middle = (start + end) / 2;
    let opened = -1;
    for (let i = start; i < end; i++) {
      const closer = opened < 0 || Math.abs(i - middle) < Math.abs(opened - middle);
      if (bonds[i] === weakest && closer) opened = i;
    }
    bonds[opened] = 0;
    start = 0;
  }
}

/** Text with non-breaking spaces where a line should not end. */
export function keepTogether(text, { language, width = 26, keepLastTwo = true }) {
  const list = text.trim().split(/ +/);
  if (list.length < 2) return text;
  const bonds = findBonds(list, language, keepLastTwo);
  loosen(bonds, list, width);
  return list.map((word, i) => (i ? (bonds[i - 1] ? NBSP : ' ') : '') + word).join('');
}

/** A headline is written with "|" between its phrases; it breaks there first. */
export const setHeadline = (text, language) =>
  text
    .split('|')
    .map(
      (phrase) =>
        `<span class="phrase">${keepTogether(phrase, { language, width: 30, keepLastTwo: false })}</span>`,
    )
    .join(' ');

const BLOCK =
  /^<\/?(p|h[1-6]|li|dd|dt|td|th|div|section|figcaption|summary|button|a|label|legend|ul|ol|main|small|span|br)\b/;
const INLINE_START = /^<(a|code|b|strong|em)\b/;
const INLINE_END = /^<\/(a|code|b|strong|em)\b/;
const UNTOUCHED = /^(script|style|svg|pre|code|template)$/;

/** Whether a text ends its block: only closing inline tags may follow. */
function endsBlock(parts, position) {
  for (const part of parts.slice(position + 1)) {
    if (!part.startsWith('<')) {
      if (part.trim()) return false;
      continue;
    }
    if (/^<\/(a|span|b|i|em|strong)\b/.test(part)) continue;
    return BLOCK.test(part) && !/^<(a|span)\b/.test(part);
  }
  return true;
}

/** Goes through the main part of a finished page. data-typeset="no" leaves an element alone. */
export function typesetPage(html) {
  const start = html.search(/<main[\s>]/);
  if (start < 0) return html;
  const language = /<html[^>]*lang="tr/.test(html) ? 'tr' : 'en';
  const parts = html
    .slice(start)
    .split(/(<!--[\s\S]*?-->|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>)/);
  const skipped = []; // open tags inside an element that must stay as it is

  parts.forEach((part, i) => {
    if (part.startsWith('<')) {
      const [, closing, name] = part.match(/^<(\/?)([\w-]+)/) || [];
      if (!name || part.endsWith('/>')) return;
      if (skipped.length) {
        if (name !== skipped[0]) return;
        if (closing) skipped.pop();
        else skipped.push(name);
      } else if (!closing && (UNTOUCHED.test(name) || part.includes('data-typeset="no"'))) {
        skipped.push(name);
      }
      return;
    }
    if (skipped.length || !part.trim()) return;
    const before = parts[i - 1] || '';
    if (part.includes('|') && before.includes('data-headline')) {
      parts[i] = setHeadline(part, language);
      return;
    }
    let [, leading, text, trailing] = part.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const list = text.split(/\s+/);
    // A weak word also stays with the link or code that follows it.
    const lastIsWeak = STAYS_WITH_NEXT[language].has(bare(list.at(-1), language));
    if (trailing && INLINE_START.test(parts[i + 1] || '') && lastIsWeak) trailing = NBSP;
    const firstIsWeak = language === 'tr' && STAYS_WITH_PREVIOUS.has(bare(list[0], language));
    if (leading && INLINE_END.test(before) && firstIsWeak) leading = NBSP;
    const width = before.includes('data-narrow') ? 16 : before.startsWith('<h1') ? 18 : 26;
    const flat = text.replace(/\s*\n\s*/g, ' ');
    const options = { language, width, keepLastTwo: endsBlock(parts, i) };
    parts[i] = leading + keepTogether(flat, options) + trailing;
  });
  return html.slice(0, start) + parts.join('');
}
