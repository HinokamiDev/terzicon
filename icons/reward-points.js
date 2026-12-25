import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Reward points', tr: 'Puan' },
  label: { en: 'Points', tr: 'Puanlarım' },
  hint: { en: 'Loyalty points.', tr: 'Sadakat puanı.' },
  topic: 'Price and offers',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['points', 'loyalty', 'reward', 'rewards', 'my points'],
    tr: ['puanlarım', 'sadakat puanı', 'ödül', 'puan kazan'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    dots: [
      path(
        [...Array(10)].map((_, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const size = i % 2 ? 2.5 : 5.3;
          return [
            round(12 + size * Math.cos(a)),
            round(12.3 + size * Math.sin(a)),
            i % 2 ? 0 : 0.25,
          ];
        }),
        p,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'reward points', 'points', 'loyalty', 'loyalty points', 'rewards', 'earn points',
    'redeem points', 'my points', 'points balance', 'bonus points', 'reward program', 'perks',
    'spend my points', 'how many points i have', 'earn as you shop', 'loyal customer',
    'collect and win', 'token', 'coin with star', 'pay with points', 'do my points expire',
    'cashback points', 'air miles', 'frequent buyer',
  ],
  tr: [
    'puan', 'puanlarım', 'sadakat puanı', 'ödül puanı', 'puan kazan', 'puan kullan', 'biriken puan',
    'para puan', 'sadakat programı', 'ödüllerim', 'kazandığım puanlar', 'hediye puan',
    'puan bakiyesi', 'madalyon gibi puan', 'alışveriş yaptıkça kazan', 'kaç puanım var',
    'puanımı harcayayım', 'parapuan', 'birikenlerimi kullan', 'jeton', 'ödül kazan',
    'sadık müşteri', 'bonus', 'her alışverişte biriken', 'rozet', 'puanla öde', 'mil biriktir',
    'hediye kazanmak', 'puanım ne işe yarar', 'puanım yandı mı',
  ],
};
