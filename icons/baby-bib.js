import { HEART, movePath } from '#draw';

export const about = {
  name: { en: 'Baby bib', tr: 'Mama önlüğü' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['bib', 'feeding bib'], tr: ['bebek önlüğü', 'önlük', 'mama yerken'] },
};

export function draw() {
  return {
    body: ['M7 2C7 9 17 9 17 2C20 4 21 8 21 13C21 18.6 17 22 12 22S3 18.6 3 13C3 8 4 4 7 2z'],
    dots: [movePath(HEART, 8.2, 10.8, 0.32)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'baby apron', 'dribble bib', 'drool cloth', 'silicone bib', 'cloth tied around neck',
    'baby keeps spilling food', 'keep clothes clean eating', 'weaning bib', 'messy eater',
    'bib with pocket', 'baby feeding accessory', 'baby gift', 'newborn essentials', 'food catcher',
    'waterproof bib', 'teething drool', 'under the chin cloth', 'baby textiles', 'toddler apron',
    'shop baby feeding',
  ],
  tr: [
    'mama önlüğü', 'boyna bağlanan bez', 'bebeğin göğsüne takılan', 'üstü kirlenmesin bebek',
    'salya önlüğü', 'yemek önlüğü bebek', 'silikon önlük', 'cepli mama önlüğü',
    'çocuk yerken dökmesin', 'bebek tekstili', 'ağız bezi', 'mama lekesi',
    'bebek beslenme ürünleri', 'boyunluk bebek', 'yeni doğan hediyesi', 'bebek giyim aksesuarı',
    'üstüne döküyor', 'fular önlük', 'yakaya bağlanan mendil', 'ek gıda önlüğü',
    'su geçirmez bebek önlüğü', 'mama döküntüsü', 'bebek alışverişi', 'çene altı bezi',
    'bebek ürünleri', 'salyalı bebek',
  ],
};
