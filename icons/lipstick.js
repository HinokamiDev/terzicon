import { evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Lipstick', tr: 'Ruj' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: { en: ['makeup', 'lip colour', 'lips'], tr: ['makyaj', 'dudak boyası', 'dudak ürünü'] },
};

export function draw(p) {
  return {
    body: [path(rect(6.4, 14.4, 11.2, 7.6), evenRadius(p, 1.6))],
    lines: [
      line(
        [
          [8.4, 14.4],
          [8.4, 9.6],
          [15.6, 9.6],
          [15.6, 14.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    solid: [
      path(
        [
          [9.4, 9.6, 0],
          [9.4, 5.2, 0.6],
          [14.6, 2, 0.6],
          [14.6, 9.6, 0],
        ],
        evenRadius(p, 1.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'color for my lips', 'which shade suits me', 'twist up tube', 'cosmetics',
    'long lasting lipstick', 'liquid lipstick', 'bridal makeup', 'beauty section', 'glam',
    'put on makeup', 'lip care', 'get dolled up', 'lipstick', 'lip color', 'red lipstick', 'makeup',
    'lip gloss', 'lip stick', 'beauty product', 'lip balm', 'matte lipstick', 'lip shade',
    'makeup bag',
  ],
  tr: [
    'dudağım kurudu', 'dudağa sürülen renk', 'bana hangi renk yakışır', 'çevirince çıkan boya',
    'gelin makyajı', 'kozmetik', 'kalıcı ruj', 'likit ruj', 'allık far', 'makyaj ürünleri',
    'sevgilime kozmetik hediye', 'dudak bakımı', 'süslenmek', 'boyanmak', 'bakım güzellik', 'ruj',
    'kırmızı ruj', 'dudak boyası', 'makyaj', 'dudak kalemi', 'dudaklara sür', 'ruj rengi',
    'güzellik ürünü', 'parlatıcı', 'mat ruj', 'makyaj çantası', 'makyaj malzemesi ruj', 'rujlar',
  ],
};
