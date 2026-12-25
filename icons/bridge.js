import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Bridge', tr: 'Köprü' },
  topic: 'Stores and places',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['suspension bridge', 'toll bridge', 'crossing'],
    tr: ['boğaz köprüsü', 'köprü geçişi', 'asma köprü'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + capInset(p))} 16H${round(22 - capInset(p))}`,
      `M7 ${round(3 + capInset(p))}V${round(21 - capInset(p))}M17 ${round(3 + capInset(p))}V${round(21 - capInset(p))}`,
      `M7 4.6C8.6 14 15.4 14 17 4.6M7 4.6C6.4 9 4.6 11.4 ${round(2 + capInset(p))} 12M17 4.6C17.6 9 19.4 11.4 ${round(22 - capInset(p))} 12`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bridges', 'bridge toll', 'road over water', 'arch bridge', 'footbridge', 'overpass', 'viaduct',
    'cross the river', 'connect two sides', 'two towers and cables', 'span', 'pay the toll',
    'bridge traffic', 'famous bridge', 'stone bridge', 'get to the other side', 'flyover',
    'is the bridge open', 'river crossing', 'landmark bridge', 'link between shores',
  ],
  tr: [
    'köprüden geçmek', 'köprü ücreti', 'köprü trafiği', 'iki yakayı bağlayan',
    'nehrin üstünden yol', 'karşıya geçiş', 'kemerli köprü', 'taş köprü', 'demir köprü',
    'yaya köprüsü', 'üst geçit', 'otoyol ve köprü', 'köprü yol durumu', 'halatlı köprü', 'viyadük',
    'geçiş ücreti öde', 'köprü bağlantısı', 'suyun üstünden geçiş', 'tarihi köprü', 'ayaklı yol',
    'karşı kıyı', 'bağlantı kurmak', 'iki kule arası halat', 'köprü kapalı mı',
    'köprü borcu sorgulama', 'mühendislik yapısı',
  ],
};
