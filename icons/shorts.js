import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Shorts', tr: 'Şort' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: { en: ['bermuda', 'short trousers', 'swim shorts'], tr: ['kısa pantolon', 'deniz şortu'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4.2, 4],
          [19.8, 4],
          [22, 20],
          [13.8, 20],
          [12, 12.8, 0.4],
          [10.2, 20],
          [2, 20],
        ],
        evenRadius(p, 1.5),
      ),
    ],
    details: ['M3.6 8.2H20.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shorts', 'short pants', 'swim shorts', 'trunks', 'sportswear', 'summer clothes', 'bottoms',
    'running shorts', 'swimwear', 'boxers', 'beachwear', 'clothing', 'too hot for long pants',
    'above the knee pants', 'cut offs', 'denim shorts', 'cargo shorts', 'board shorts',
    'gym shorts', 'short bottoms', 'mens shorts', 'elastic waist', 'cycling shorts', 'bermudas',
  ],
  tr: [
    'şort', 'kısa pantolon', 'mayo şort', 'deniz şortu', 'yazlık giyim', 'alt giyim', 'spor şortu',
    'erkek şort', 'kadın şort', 'bermuda', 'kapri', 'plaj kıyafeti', 'iç çamaşırı',
    'yaz koleksiyonu', 'koşu şortu', 'hava çok sıcak pantolon giyilmez',
    'tatile giderken giyilecek', 'denize girerken giyilen', 'dizin üstünde biten pantolon',
    'kesik pantolon', 'kot şort', 'keten şort', 'bisikletçi şortu', 'basketbol şortu', 'slip don',
    'paçası kısa', 'beli lastikli', 'şortlar reyonu', 'çocuk şortu', 'pijama altı kısa',
  ],
};
