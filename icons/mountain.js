import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Mountain', tr: 'Dağ' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['peak', 'hiking', 'nature', 'summit', 'ski resort'],
    tr: ['doğa', 'tırmanış', 'zirve', 'kayak merkezi', 'yayla'],
  },
  aliases: { sfSymbols: ['mountain.2'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 20.4, 0.6],
          [9, 4.4, 0.7],
          [13, 12.4, 0],
          [15.4, 8.8, 0.7],
          [22, 20.4, 0.6],
        ],
        evenRadius(p, 1.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'get away from the city', 'ski trip', 'snowy peak', 'pointy hills', 'triangle shapes with snow',
    'altitude', 'elevation', 'alpine', 'mountain lodge', 'outdoor gear', 'go hiking', 'the alps',
    'mountain', 'mountains', 'peak', 'summit', 'hill', 'hiking', 'trekking', 'climbing',
    'landscape', 'terrain', 'mountain view', 'outdoors', 'mountaineering',
  ],
  tr: [
    'yükseklere çıkmak istiyorum', 'şehirden kaçmak istiyorum', 'dağ evi', 'kayağa gidelim',
    'sivri tepeler', 'üçgen tepeler', 'karlı tepe', 'yaylaya çıkmak', 'outdoor ürünleri',
    'doğa sporları', 'rakım', 'yükseklik', 'dağ bayır', 'trekking rotası', 'dağ havası', 'dağ',
    'dağlar', 'zirve', 'dağ tepesi', 'doğa yürüyüşü', 'tırmanış', 'dağcılık', 'manzara', 'yayla',
    'doruk', 'tepe', 'kamp yapılacak dağ', 'arazi', 'karlı zirve', 'doğa manzarası',
  ],
};
