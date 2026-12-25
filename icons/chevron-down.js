import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Chevron down', tr: 'Aşağı ok ucu' },
  label: { en: 'Expand', tr: 'Aç' },
  hint: { en: 'A closed section or list opens.', tr: 'Kapalı bölüm ya da liste açılıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['chevron', 'dropdown', 'expand', 'down'],
    tr: ['aşağı ok', 'açılır liste', 'genişlet', 'aşağı'],
  },
  aliases: { sfSymbols: ['chevron.down'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6, 9],
          [12, 15],
          [18, 9],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'arrow down', 'down arrow', 'chevron down', 'caret down', 'down', 'dropdown arrow', 'expand',
    'unfold', 'open accordion', 'show details', 'drop down', 'point down', 'whats underneath',
    'show the answer', 'open this section', 'see options below', 'unroll', 'click to reveal',
    'pull down', 'downward', 'go lower', 'open the list', 'letter v shape', 'reveal more below',
  ],
  tr: [
    'aşağı ok', 'aşağı', 'aşağı bakan ok', 'açılır liste', 'açılır menü oku', 'aşağı açılır',
    'genişlet', 'akordeonu aç', 'detayları göster', 'devamını aç', 'aşağı köşeli ok', 'listeyi aç',
    'alttakileri göster', 'v işareti', 'aşağı yön', 'altında ne var', 'cevabı göster', 'burayı aç',
    'liste açılsın', 'hepsini gör aşağıda', 'aşağı in', 'altını aç', 'gizli kısmı göster',
    'açılan kutu', 'kıvrımı aç', 'sorunun cevabını aç', 'aşağıya doğru uç', 'tıklayınca açılan yer',
    'alt bölümü gör', 'seçenekler insin', 'uzun yazının gerisi',
  ],
};
