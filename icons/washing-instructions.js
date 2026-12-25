import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Washing instructions', tr: 'Yıkama talimatı' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'home'],
  words: {
    en: ['wash care', 'laundry symbol', 'wash at 30', 'care label'],
    tr: ['otuz derece', 'çamaşır yıkama', 'bakım talimatı', 'elde yıka'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 5.4, 0.5],
          [5.4, 5.4, 0.3],
          [6.4, 8.2, 0],
          [17.6, 8.2, 0],
          [18.6, 5.4, 0.3],
          [22, 5.4, 0.5],
          [19.4, 20.6],
          [4.6, 20.6],
        ],
        evenRadius(p, 1.6),
      ),
    ]
      .slice(1)
      .concat(
        path(
          [
            [2, 5],
            [22, 5],
            [19.4, 20.8],
            [4.6, 20.8],
          ],
          evenRadius(p, 1.8),
        ),
      ),
    details: ['M2.8 10.6C5.4 8.8 8.6 8.8 12 10.6S18.6 12.4 21.2 10.6'],
    dots: [circle(12, 16, 1.5)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wash symbol', 'care instructions', 'laundry tag', 'tub with water symbol', 'machine washable',
    'can i machine wash', 'how to wash this', 'what temperature', 'hand wash only', 'gentle cycle',
    'delicate wash', 'wash cold', 'fabric care', 'will it shrink', 'product care', 'washing guide',
    'basin with wavy water', 'garment care', 'washable',
  ],
  tr: [
    'yıkama sembolü', 'yıkama etiketi', 'çamaşır işareti', 'leğen işareti', 'su dolu kap sembolü',
    'kaç derecede yıkanır', 'makinede yıkanır mı', 'makinede yıkanabilir', 'nasıl yıkarım',
    'hassas yıkama', 'soğuk suda yıka', 'kırk derece', 'ürün bakımı', 'kumaş bakımı',
    'yıkayınca çeker mi', 'renk atar mı', 'yıkama önerisi', 'etikette yazan talimat',
    'dalgalı su çizgili kap', 'çamaşır ayarı', 'yünlü programı', 'yıkanabilir', 'ters çevirip yıka',
    'yıkama koşulları', 'bakım bilgisi',
  ],
};
