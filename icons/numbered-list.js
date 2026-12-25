import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Numbered list', tr: 'Numaralı liste' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['ordered list', 'steps', 'one two three'],
    tr: ['sıralı liste', 'bir iki diye sırala', 'maddeler', 'adımlar'],
  },
  aliases: { sfSymbols: ['list.number'] },
};

export function draw(p) {
  return {
    lines: [5.6, 12, 18.4].map((y) => `M10.6 ${y}H${round(22 - capInset(p))}`),
    fineLines: p.simple
      ? ['M3.4 4.4L5.4 3V9', 'M3 15.8A1.8 1.8 0 0 1 6.5 16.6C6.5 18.2 3 19.4 3 21H6.8']
      : [
          'M3.2 4.2L5.4 2.7V9.4',
          'M2.8 15.6A1.95 1.95 0 0 1 6.6 16.4C6.6 18.2 2.9 19.4 2.9 21.2H6.9',
        ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'numbered', 'numbered steps', 'number list', 'list with numbers', '123', '1 2 3 list',
    'step by step', 'instructions', 'how to', 'in order', 'sequence', 'ranking', 'top ten',
    'table of contents', 'recipe steps', 'numbered bullets', 'number the items', 'what comes first',
    'setup steps', 'digits and lines',
  ],
  tr: [
    'sıra numarası', 'numaralı maddeler', 'numaralandır', 'madde madde yaz', '1 2 3',
    'rakamlı liste', 'sayılı liste', 'önce bu sonra bu', 'yapılacaklar sırası', 'aşama aşama',
    'adım adım anlat', 'nasıl yapılır', 'tarif adımları', 'sırasıyla', 'sıralama', 'ilk on',
    'en iyi on', 'içindekiler', 'kurulum adımları', 'talimatlar', 'rakam ve çizgiler',
    'yanında sayı olan satırlar', 'hangi sırayla yapacağım', 'listeye numara ver', 'öncelik sırası',
    'başvuru adımları',
  ],
};
