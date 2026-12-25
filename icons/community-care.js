import { circle, evenRadius, HEART, movePath, path } from '#draw';

export const about = {
  name: { en: 'Community care', tr: 'Toplum sağlığı' },
  topic: 'Health',
  sectors: ['software', 'health'],
  words: {
    en: ['people and heart', 'caring team', 'employee wellbeing', 'vision and mission'],
    tr: [
      'kalp ve insanlar',
      'ekip ruhu',
      'çalışan mutluluğu',
      'vizyon ve misyon',
      'birlikte sağlık',
    ],
  },
};

export function draw(p) {
  const person = (x) => [
    circle(x, 11.6, 3.2),
    path(
      [
        [x - 4.7, 22, 0.4],
        [x - 4.7, 16, { radius: 3.8 }],
        [x + 4.7, 16, { radius: 3.8 }],
        [x + 4.7, 22, 0.4],
      ],
      evenRadius(p, 1.6),
    ),
  ];
  return {
    body: [...person(6.7), ...person(17.3)],
    solid: [movePath(HEART, 6.96, 0.2, 0.42)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'community health', 'social responsibility', 'volunteering', 'become a volunteer',
    'people first', 'our values', 'who we are', 'our mission', 'we care about people', 'team care',
    'staff benefits', 'wellness program', 'public health', 'solidarity', 'caring community',
    'support group', 'giving back', 'charity work', 'people with a heart', 'stronger together',
    'human centered',
  ],
  tr: [
    'toplum yararına', 'sosyal sorumluluk', 'gönüllülük', 'gönüllü ol', 'insan odaklı',
    'önce insan', 'değerlerimiz', 'biz kimiz', 'misyonumuz', 'ekibimiz sizi önemsiyor',
    'çalışanlarımıza değer veriyoruz', 'yan haklar', 'iyi yaşam programı',
    'birbirimize sahip çıkıyoruz', 'herkes için sağlık', 'halk sağlığı', 'dernek çalışmaları',
    'vakıf faaliyetleri', 'dayanışma', 'yardımlaşma', 'birlikte daha güçlü',
    'insanların üstünde kalp', 'kalpli kalabalık', 'topluma katkı', 'destek grubu',
    'aile ve yakınlar', 'sevgiyle bakım',
  ],
};
