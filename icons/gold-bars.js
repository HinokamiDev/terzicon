import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Gold bars', tr: 'Külçe altın' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['gold', 'bullion', 'investment', 'gold ingot', 'precious metal'],
    tr: ['altın', 'gram altın', 'yatırım', 'kıymetli maden', 'birikim'],
  },
};

export function draw(p) {
  const k = (x, y) =>
    path(
      [
        [x + 1.9, y],
        [x + 7.7, y],
        [x + 9.6, y + 7.4],
        [x, y + 7.4],
      ],
      evenRadius(p, 1),
    );
  return {
    body: [k(7.2, 3.6), k(1.9, 13), k(12.5, 13)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'buy gold', 'sell gold', 'gold price', 'price of gold today', 'gold savings', 'gold account',
    'gold bar', 'gold brick', 'stack of gold', 'yellow bricks', 'pure gold', '24 carat', '24k gold',
    'treasure', 'wealth', 'riches', 'gold reserves', 'invest in gold', 'safe haven asset',
    'gram gold', 'savings in gold', 'commodity',
  ],
  tr: [
    'altın almak istiyorum', 'altın bozdurmak istiyorum', 'altın kaç lira', 'altın fiyatları',
    'bugün altın ne kadar', 'altın hesabı', 'altına yatırım', 'altın biriktir',
    'kenara para koymak', 'yastık altı', 'kuyumcu altını', 'saf altın', 'has altın', '24 ayar',
    '24 ayar altın', 'çeyrek altın', 'ziynet', 'altın tuğla', 'altın blok',
    'üst üste sarı kalıplar', 'üst üste külçeler', 'altın rezervi', 'hazine', 'servet', 'zenginlik',
    'düğünde takılan altın',
  ],
};
