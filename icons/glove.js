import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Glove', tr: 'Eldiven' },
  label: { en: 'Gloves', tr: 'Eldiven' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: { en: ['gloves', 'mitten'], tr: ['atkı bere eldiven', 'kış aksesuarı'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 16.4, 0.2],
          [8, 13.6, 0.5],
          [3.8, 10.6, 0.9],
          [5.9, 7, 0.9],
          [8.6, 9, 0.2],
          [8.6, 2, { radius: 4.8 }],
          [19, 2, { radius: 4.8 }],
          [19, 16.4, 0.2],
        ],
        { ...p, radius: Math.min(Math.max(p.radius, 0.8), 2.4) },
      ),
      path(rect(7, 17.6, 13, 4.4, 0.5), maxRadius(p, 2)),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'glove', 'gloves', 'mitten', 'mittens', 'winter gloves', 'hand wear', 'ski gloves',
    'warm hands', 'knit gloves', 'work gloves', 'winter accessory', 'hand protection',
    'my fingers are cold', 'cover my hands', 'for snowball fights', 'leather hand cover',
    'thing you wear on hands', 'hand warmer', 'gardening hands', 'motorcycle hand gear', 'gauntlet',
    'five fingers cover', 'winter handwear', 'keep hands dry',
  ],
  tr: [
    'eldiven', 'eldivenler', 'kış eldiveni', 'tek parmak eldiven', 'el giysisi', 'el üşümesi',
    'ellerim üşüyor', 'kayak eldiveni', 'ellerimi sıcak tutsun', 'kışlık eldiven', 'el koruyucu',
    'yün eldiven', 'kış aksesuarı', 'iş eldiveni', 'soğukta elime ne giysem', 'parmaklarım donuyor',
    'kartopu oynarken', 'ellik', 'parmaksız', 'ele takılan',
    'dokunmatik telefonla kullanılan eldiven', 'deri eldiven', 'çocuğa kışlık el giysisi',
    'bahçe işi için el koruma', 'soğuktan koruyan el şeyi', 'parmakları saran',
    'çift olarak giyilen el şeyi', 'bulaşık yaparken takılan', 'motorcu eldiveni',
    'avuç içi koruma',
  ],
};
