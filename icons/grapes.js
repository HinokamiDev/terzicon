import { circle } from '#draw';

export const about = {
  name: { en: 'Grapes', tr: 'Üzüm' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['vineyard', 'bunch of grapes', 'fruit'], tr: ['bağ', 'salkım', 'asma', 'meyve'] },
};

export function draw() {
  return {
    solid: [
      [6.6, 9.2],
      [12, 9.2],
      [17.4, 9.2],
      [9.3, 13.9],
      [14.7, 13.9],
      [12, 18.6],
    ].map(([x, y]) => circle(x, y, 2.45)),
    lines: ['M12 6.8V4.6A2.4 2.4 0 0 1 14.4 2.8H16.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wine', 'wine tasting', 'raisins', 'cluster of small fruits', 'green grapes', 'seedless grapes',
    'vineyard tour', 'winemaker', 'red wine', 'grapevine', 'goes with cheese', 'small round fruits',
    'grapes', 'grape', 'bunch of grapes', 'vineyard', 'vine', 'grape cluster', 'purple grapes',
    'wine grapes', 'grape juice', 'harvest', 'fresh grapes', 'fruit bunch', 'winery',
  ],
  tr: [
    'asma yaprağı', 'küçük yuvarlak meyveler', 'tane tane meyve', 'çekirdeksiz üzüm', 'siyah üzüm',
    'yeşil üzüm', 'şarap', 'şarap evi', 'bağ evi', 'pekmez', 'üzüm kasası', 'bağcılık',
    'sofralık üzüm', 'peynirin yanına', 'bağ gezisi', 'üzüm', 'üzüm salkımı', 'salkım', 'mor üzüm',
    'yuvarlak mor taneler', 'bağ', 'asma', 'şaraplık üzüm', 'meyve üzüm', 'üzüm suyu', 'bağ bozumu',
    'taze üzüm', 'üzüm taneleri', 'manav', 'kuru üzüm',
  ],
};
