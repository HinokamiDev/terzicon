import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Skateboard', tr: 'Kaykay' },
  topic: 'Games and culture',
  sectors: ['fashion', 'baby', 'books'],
  words: { en: ['skate', 'street sport', 'deck'], tr: ['kaykaycı', 'sokak sporu', 'tahta'] },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + capInset(p) * 0.6)} ${round(7.4 + capInset(p) * 0.4)}C3.6 9.8 4.8 10.6 7 10.6H17C19.2 10.6 20.4 9.8 ${round(22 - capInset(p) * 0.6)} ${round(7.4 + capInset(p) * 0.4)}`,
      'M7.4 10.6V14M16.6 10.6V14',
    ],
    body: [circle(7.4, 16.4, 3), circle(16.6, 16.4, 3)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skateboard', 'skate', 'skateboarding', 'skate deck', 'board', 'skate park', 'ramp',
    'street sport', 'extreme sports', 'skater', 'four wheels', 'kickflip', 'board with wheels',
    'kids ride it outside', 'ollie', 'tony hawk', 'longboard', 'half pipe', 'grip tape',
    'learn to skate', 'skate shop', 'grind a rail', 'balance on a board', 'skateboarding lessons',
  ],
  tr: [
    'kaykay', 'kaykay tahtası', 'paten tahtası', 'tekerlekli tahta', 'kaykay yapmak',
    'kaykay parkı', 'rampa', 'sokak sporu', 'genç sporları', 'kaymak', 'ekstrem spor', 'kaykaycı',
    'dört tekerlekli tahta', 'hobi', 'altında teker olan tahta', 'ayakta kayılan tahta',
    'gençlerin üstünde kaydığı', 'sokakta takur tukur giden', 'sıkeytbort', 'skeyt', 'oli yapmak',
    'penny board', 'kask dizlik', 'kaykay dersi', 'kaykaycı ayakkabısı', 'denge tahtası',
    'merdivenden atlamak',
  ],
};
