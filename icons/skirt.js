import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Skirt', tr: 'Etek' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: { en: ['pleated skirt', 'mini skirt'], tr: ['mini etek', 'pileli etek', 'midi etek'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.4, 2.6],
          [17.6, 2.6],
          [22, 21.4],
          [2, 21.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: [
      'M5.4 7H18.6',
      ...(p.simple ? ['M12 11V21.4'] : ['M9.6 11.4L8.2 21.4M14.4 11.4L15.8 21.4']),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skirts', 'maxi skirt', 'midi skirt', 'pencil skirt', 'a line skirt', 'flared skirt',
    'denim skirt', 'tennis skirt', 'school skirt', 'ruffle skirt', 'slit skirt', 'leather skirt',
    'womens bottoms', 'worn from the waist down', 'instead of trousers', 'skort', 'skirt length',
    'bottom wear', 'flowy clothing',
  ],
  tr: [
    'etek modelleri', 'uzun etek', 'maksi etek', 'kalem etek', 'kloş etek', 'a kesim etek',
    'kot etek', 'tenis eteği', 'okul eteği', 'volanlı etek', 'yırtmaçlı etek', 'deri etek',
    'tül etek', 'belden aşağı giysi', 'kadın alt giyim', 'pantolon yerine giyilen',
    'belden bağlanıp açılan giysi', 'dizde biten giysi', 'aşağı doğru genişleyen kıyafet',
    'alt giyim', 'yazlık etek', 'ofis eteği', 'şort etek', 'etek boyu', 'dönünce açılan kıyafet',
  ],
};
