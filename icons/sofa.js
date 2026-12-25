import { capInset, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Sofa', tr: 'Kanepe' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['couch', 'furniture', 'living room', 'seating'],
    tr: ['koltuk takımı', 'mobilya', 'salon', 'oturma odası', 'oturacak yer'],
  },
  aliases: { sfSymbols: ['sofa'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 10.4],
          [6.6, 10.4],
          [6.6, 14.2, 0.4],
          [17.4, 14.2, 0.4],
          [17.4, 10.4],
          [22, 10.4],
          [22, 19.4],
          [2, 19.4],
        ],
        evenRadius(p, 1.9),
      ),
    ],
    lines: [
      line(
        [
          [5, 8.4],
          [5, 4 + p.weight / 2],
          [19, 4 + p.weight / 2],
          [19, 8.4],
        ],
        evenRadius(p, 2.4),
      ),
      `M5.4 19.4V${round(21.8 - capInset(p))}M18.6 19.4V${round(21.8 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'furnishing my home', 'new house furniture', 'sit and watch tv', 'corner sofa', 'sectional',
    'comfy seat for two', 'waiting area', 'home furniture', 'upholstery', 'chesterfield',
    'soft seating', 'sofa cleaning', 'couch', 'settee', 'lounge', 'living room', 'living room set',
    'furniture', 'three seater', 'sofa bed', 'davenport', 'loveseat', 'couch potato',
  ],
  tr: [
    'ev düzüyorum', 'evi yeniliyorum', 'yeni evliyiz', 'salona ne alsam', 'rahat bir yer',
    'üstünde televizyon izlenen', 'iki kişilik oturak', 'köşe takımı', 'yataklı kanepe', 'l koltuk',
    'sofa', 'bekleme salonu', 'ev eşyası', 'döşeme', 'koltuk yıkama', 'kanepe', 'çekyat',
    'üçlü koltuk', 'sedir', 'oturma grubu', 'salon koltuğu', 'salon takımı', 'mobilya', 'uzanmak',
    'oturma odası', 'divan', 'koltuk takımı', 'misafir koltuğu', 'yayılıp oturmak',
  ],
};
