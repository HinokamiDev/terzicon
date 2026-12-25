import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Hanger', tr: 'Askı' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'home'],
  words: {
    en: ['clothes hanger', 'wardrobe', 'closet', 'outfit'],
    tr: ['elbise askısı', 'gardırop', 'gömlek askısı', 'kombin'],
  },
};

export function draw(p) {
  return {
    lines: [
      'M9.6 5.9A2.4 2.4 0 1 1 12.4 8.1C12.1 8.2 12 8.4 12 8.8V10.4',
      path(
        [
          [12, 10.2, 0.8],
          [22 - p.weight * 0.5, 17.6],
          [22 - p.weight * 0.5, 19.4],
          [2 + p.weight * 0.5, 19.4],
          [2 + p.weight * 0.5, 17.6],
        ],
        evenRadius(p, 1.4),
      ),
    ],
  };
}

export const options = { accent: 'rest' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hanger', 'coat hanger', 'clothes hanger', 'wardrobe', 'closet', 'cloakroom', 'hang clothes',
    'apparel', 'fitting room', 'coat check', 'dressing room', 'my outfits', 'clothes rack',
    'clothing rail', 'hanger rack', 'garment rack', 'collection', 'fashion', 'apparel section',
    'coat rack', 'boutique', 'hanging clothes',
  ],
  tr: [
    'askı', 'elbise askısı', 'giysi askısı', 'gardırop', 'kıyafet asmak', 'portmanto', 'vestiyer',
    'gömlek askısı', 'kıyafetlerim', 'dolaba as', 'soyunma odası', 'butik', 'üçgen kancalı askı',
    'ceketi as', 'askılık', 'elbise askılığı', 'konfeksiyon askısı', 'kıyafet rafı',
    'askıdaki kıyafetler', 'dolap düzeni', 'koleksiyon', 'reyon', 'mağaza askısı', 'moda',
    'giysi askılığı', 'deneme reyonu',
  ],
};
