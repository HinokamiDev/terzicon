import { evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Lamp', tr: 'Lamba' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['table lamp', 'lighting', 'bedside lamp'],
    tr: ['abajur', 'masa lambası', 'aydınlatma', 'ışık'],
  },
  aliases: { sfSymbols: ['lamp.table'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.6, 2],
          [16.4, 2],
          [20.4, 12.2],
          [3.6, 12.2],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: ['M12 12.2V21', ground(p, 7, 17)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'room is too dark', 'light next to bed', 'light with a shade', 'light on the desk',
    'standing light', 'mood lighting', 'dim light', 'home decor', 'lighting section',
    'plug in light', 'switch on lamp', 'chandelier', 'lamp', 'desk lamp', 'table lamp', 'lighting',
    'bedside lamp', 'floor lamp', 'lampshade', 'reading light', 'night light', 'turn on the light',
    'light fixture', 'study lamp',
  ],
  tr: [
    'kitap okurken lazım', 'oda karanlık', 'yatağın yanındaki ışık', 'şapkalı ışık',
    'masada duran ışık', 'fişe takılan ışık', 'loş ışık', 'avize', 'aplik', 'aydınlatma ürünleri',
    'ev dekorasyonu', 'ışıklandırma', 'gaz lambası', 'lambayı yak', 'lamba', 'masa lambası',
    'abajur', 'aydınlatma', 'gece lambası', 'okuma lambası', 'lambader', 'ışığı aç',
    'çalışma lambası', 'oda ışığı', 'mobilya aydınlatma', 'başucu lambası', 'lambayı kapat',
    'dekoratif lamba',
  ],
};
