import { evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Period after opening', tr: 'Açıldıktan sonra kullanım süresi' },
  topic: 'Cart and product',
  sectors: ['cosmetics'],
  words: {
    en: ['shelf life', 'expiry'],
    tr: ['pao', 'raf ömrü', 'son kullanma', 'kapağı açık kavanoz'],
  },
};

/** Open jar, the sign on packaging for how long a product keeps after opening. */
export function draw(p) {
  return {
    body: [path(rect(4.2, 12.4, 15.6, 9.6), evenRadius(p, 2.6))],
    lines: [
      `M${p.roundCaps ? 3 + p.weight / 2 : 3} ${round(12.4 + p.weight / 2 - 0.6)}H${p.roundCaps ? 21 - p.weight / 2 : 21}`,
    ],
    solid: [
      path(
        [
          [4.6, 7.6],
          [17.4, 2.2],
          [18.9, 5.8],
          [6.1, 11.2],
        ].map(([x, y]) => [x, round(y - 0.2)]),
        evenRadius(p, 1),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'period after opening', 'shelf life', 'open jar', 'use within months', 'expiry after opening',
    'best before', 'how long it lasts', 'product lifetime', 'cosmetic expiry', 'opened jar symbol',
    'use by', 'is it still good', 'when to throw it away', '12m symbol', 'has my cream gone off',
    'how many months once opened', 'jar with lid off', 'keeps for', 'after opening lasts',
    'number on the jar', 'expired makeup', 'stays fresh for', 'finish it before',
  ],
  tr: [
    'kullanım süresi', 'açıldıktan sonra kullanım süresi', 'pao', 'açık kavanoz',
    'kapağı açık kavanoz', 'raf ömrü', 'son kullanma', 'kaç ay kullanılır',
    'açtıktan sonra ne kadar dayanır', 'kozmetik ömrü', 'ürün bozulur mu', 'kullanma ömrü',
    'ay sayılı kavanoz', 'dayanma süresi', 'geçen yıl açmıştım olur mu', 'krem bayatlar mı',
    'ne zaman atmalıyım', 'on iki ay', 'açınca kaç ay gider', '6m 12m yazısı',
    'kutunun üstündeki kavanoz', 'bozulmuş mu bu krem', 'skt', 'tarihi geçmiş mi', 'miadı doldu mu',
    'ne kadar sürede bitirmeliyim', 'taze kalma süresi', 'kapağı yana kaymış kap',
    'ambalajdaki ay işareti', 'açılmış ürünün ömrü',
  ],
};
