import { line, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Hair dryer', tr: 'Saç kurutma' },
  label: { en: 'Hair care', tr: 'Kişisel bakım' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['personal care', 'hair care'],
    tr: ['saç kurutma makinesi', 'fön', 'kişisel bakım'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 5.2, 0.6],
          [13.6, 3, 1.6],
          [20.8, 3.4, 2],
          [20.8, 12.4, 2],
          [13.6, 13, 0.4],
          [2, 10.8, 0.6],
        ],
        p,
      ),
    ],
    lines: [
      line(
        [
          [10.6, 12.6],
          [12.4, 21],
          [16.4, 21],
          [15.4, 12.8],
        ],
        maxRadius(p, 1.2),
      ),
    ],
    details: p.simple ? null : ['M7 4.4V11.6'],
    cutouts: ['M7 2V14'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hair dryer', 'hairdryer', 'blow dryer', 'personal care', 'hair care', 'blow dry', 'salon tool',
    'dry hair', 'beauty appliance', 'hair styling', 'grooming', 'drier', 'my hair is wet',
    'after shower', 'blows hot air', 'hairdresser', 'beauty salon', 'barber', 'styling tools',
    'bathroom gadget', 'frizzy hair', 'hair tools', 'salon appointment', 'handheld hot blower',
  ],
  tr: [
    'saç kurutma', 'saç kurutma makinesi', 'fön makinesi', 'fön', 'kişisel bakım', 'saç bakımı',
    'saçımı kurutacağım', 'fön çektir', 'kuaför aleti', 'sıcak hava üfleyen', 'güzellik aletleri',
    'banyo aletleri', 'saç şekillendirici', 'tabanca şeklinde kurutucu', 'ıslak saçla çıkamam',
    'duştan sonra', 'saçım ıslak', 'kuaför', 'berber', 'sıcak hava tabancası', 'saç yapımı',
    'maşa ve düzleştirici', 'güzellik salonu', 'bakım ürünleri', 'otel banyosunda var mı',
    'saça şekil ver', 'elektrikli kurutucu', 'saçlarım kabardı', 'föhn', 'saçı kurulayan alet',
  ],
};
