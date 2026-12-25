import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Car', tr: 'Araba' },
  label: { en: 'Vehicle', tr: 'Araç' },
  topic: 'Vehicles',
  sectors: ['automotive', 'finance'],
  words: { en: ['vehicle', 'suv', 'sedan'], tr: ['araç', 'araç modeli', 'otomobil', 'modeller'] },
  aliases: { sfSymbols: ['car'] },
};

export function draw(p, behindSign) {
  const y = behindSign ? 15.4 : 14.5;
  // Thick lines leave no air between a light and the sign.
  const lights = behindSign && p.weight > 2.4 ? 'M6.2 15.4H8.2' : `M6.2 ${y}H8.2M15.8 ${y}H17.8`;
  return {
    body: [
      path(
        [
          [6.4, 3.4],
          [17.6, 3.4],
          [19.9, 10, 0.2],
          [22, 12.2, 0.5],
          [22, 18.8, 0.5],
          [2, 18.8, 0.5],
          [2, 12.2, 0.5],
          [4.1, 10, 0.2],
        ],
        p,
      ),
    ],
    details: ['M4.4 10.3H19.6', lights],
    cutouts: ['M6 10.3H18', lights],
    solid: [
      path(
        [
          [3.2, 17.6, 0],
          [7.4, 17.6, 0],
          [7.4, 21.4],
          [3.2, 21.4],
        ],
        maxRadius(p, 1),
      ),
      path(
        [
          [16.6, 17.6, 0],
          [20.8, 17.6, 0],
          [20.8, 21.4],
          [16.6, 21.4],
        ],
        maxRadius(p, 1),
      ),
    ],
  };
}

export const options = { signCorner: 'top' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'car', 'vehicle', 'automobile', 'auto', 'cars', 'my car', 'models', 'drive', 'motor car',
    'test drive', 'driving', 'four wheels', 'new car', 'what we drive', 'see all models', 'ride',
    'vehicle range', 'in my garage', 'family car', 'passenger car', 'go by car', 'wheels',
    'showroom models', 'motorcar', 'automotive', 'motor vehicle',
  ],
  tr: [
    'araba', 'araç', 'otomobil', 'binek araç', 'modeller', 'araçlar', 'sedan', 'araç modeli',
    'taşıt', 'aracım', 'sürüş', 'vasıta', 'önden araba', 'test sürüşü', 'dört teker',
    'yeni araba bakıyorum', 'otomobil modellerini gör', 'oto', 'hususi araç', 'makina',
    'yola çıkacağım', 'arabayla gelmek', 'direksiyon başına', 'model listesi', 'sıfır araç',
    'showroom', 'garajımdaki', 'trafikte sürülen', 'kapımın önündeki araç', 'ayağımı yerden kessin',
    'arabam', 'araç sahibi', 'direksiyon başı', 'yandan araba', 'otomotiv', 'araba sürmek',
  ],
};
