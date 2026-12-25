import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Fountain', tr: 'Çeşme' },
  topic: 'Stores and places',
  sectors: ['travel', 'home'],
  words: {
    en: ['water fountain', 'water feature', 'water jet'],
    tr: ['fıskiye', 'süs havuzu', 'şadırvan'],
  },
};

export function draw(p) {
  const top = round(2 + p.weight / 2);
  return {
    body: [
      path(
        [
          [2, 16, 0.4],
          [22, 16, 0.4],
          [20, 22],
          [4, 22],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    solid: [
      path(
        [
          [6, 9.6, 0.3],
          [18, 9.6, 0.3],
          [15, 12.6],
          [9, 12.6],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [
      'M12 12V16.6',
      `M12 10V${round(top + 2.6)}A2.6 2.6 0 0 0 6.8 ${round(top + 2.6)}V${round(7.4 - capInset(p) * 0.6)}`,
      `M12 ${round(top + 2.6)}A2.6 2.6 0 0 1 17.2 ${round(top + 2.6)}V${round(7.4 - capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fountain', 'park fountain', 'public square', 'wishing well', 'landmark', 'city decoration',
    'garden fountain', 'throw a coin', 'water show', 'dancing water', 'courtyard',
    'meet at the fountain', 'stone fountain', 'garden decoration', 'town square', 'splashing water',
    'fountain pump', 'spouting water', 'make a wish coin', 'marble fountain', 'pond with a jet',
    'water spraying up', 'plaza fountain', 'landscaping water feature',
    'birds drinking water outside', 'city park landmark', 'tiered fountain', 'trevi like fountain',
  ],
  tr: [
    'çeşme', 'fıskiyeli havuz', 'park havuzu', 'su gösterisi', 'meydan çeşmesi', 'fışkıran su',
    'süs çeşmesi', 'parktaki havuz', 'su fışkırtan', 'dilek havuzu', 'bahçe fıskiyesi',
    'meydanda buluşalım', 'havuza para atmak', 'avludaki havuz', 'bahçe süsü', 'taş çeşme',
    'tarihi çeşme', 'sebil', 'hayrat', 'suyu yukarı fışkırtan şey', 'fıskiye motoru',
    'parkta serinlemek', 'şehir meydanı', 'taş havuzdan akan su', 'selsebil', 'köy çeşmesi',
    'belediye parkı', 'peyzaj havuzu', 'mermer süs havuzu', 'kuşların su içtiği havuz',
    'havuzlu bahçe', 'su perdesi',
  ],
};
