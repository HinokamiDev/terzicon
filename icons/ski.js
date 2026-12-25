import { capInset, circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Ski', tr: 'Kayak' },
  topic: 'Games and culture',
  sectors: ['travel', 'health'],
  words: {
    en: ['skiing', 'skier', 'downhill', 'ski resort'],
    tr: ['kayak yapmak', 'kayakçı', 'kayak merkezi', 'kar sporu'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    solid: [circle(16, 4.4, 2.3)],
    lines: [
      `M${2.2 + c} 14.6L16 20.4C18 21.2 19.8 21 ${22 - c} 19.6`,
      line(
        [
          [12.4, 8.2],
          [7.8, 11],
          [12.8, 13.8],
          [11, 18.2],
        ],
        evenRadius(p, 1),
      ),
      line(
        [
          [12.4, 8.2],
          [14.4, 11.2],
          [18.6, 10.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    // The pole is thinner than the arm and ends above the ski.
    fineLines: ['M18.2 8.4L20.6 16.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'winter sport', 'ski slope', 'ski holiday', 'ski pass', 'ski lesson', 'ski rental',
    'going down the mountain', 'powder snow', 'ski trip', 'slalom', 'ski poles', 'winter holiday',
    'alpine skiing', 'hit the slopes', 'ski season', 'learn to ski', 'skis', 'ski boots',
    'ski equipment', 'ski gear', 'snow sport', 'ski shop', 'pair of skis', 'go skiing',
  ],
  tr: [
    'kayak tatili', 'kayak pisti', 'dağdan aşağı kaymak', 'karda kaymak', 'kayak takımı kirala',
    'kayak dersi', 'kış tatili', 'kış sporu', 'kayak sezonu', 'pist açık mı', 'kar kalınlığı',
    'slalom', 'baton', 'kayak hocası', 'sömestirde kayak', 'kayağa gidelim', 'alp disiplini',
    'kayak oteli', 'kayak takımı', 'kayak botu', 'kayak malzemesi', 'kayak sopası',
    'kayak kiralama', 'kayak merkezi ekipmanı', 'iki uzun tahta', 'kayağa gitmek', 'pist',
    'kayak mağazası',
  ],
};
