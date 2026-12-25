import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Bubble tea', tr: 'Baloncuklu çay' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['boba', 'pearl tea', 'tapioca tea'], tr: ['boba', 'incili çay', 'tapyokalı çay'] },
};

export function draw(p) {
  const h = p.weight / 2;
  const pearls = p.simple
    ? [
        [9.7, 18],
        [14.3, 18],
      ]
    : [
        [8.9, 18.7],
        [12, 18.7],
        [15.1, 18.7],
        [10.4, 15.8],
        [13.6, 15.8],
      ];
  return {
    body: [
      path(
        [
          [4.2, 9, 0],
          [19.8, 9, 0],
          [17.9, 22],
          [6.1, 22],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    // A dome and a wide straw, because a flat lid with a thin one is the soft drink.
    lines: [
      `M${round(5 + h)} 9.4A${round(7 - h)} ${round(6.8 - h)} 0 0 1 ${round(19 - h)} 9.4`,
      `M${round(3 + capInset(p))} 10H${round(21 - capInset(p))}`,
    ],
    solid: [p.simple ? 'M12 10L13.8 1.4L16.6 2L14.9 10z' : 'M11.6 10L13.6 1.4L17 2.2L15.2 10z'],
    dots: pearls.map(([x, y]) => circle(x, y, p.simple ? 1.35 : 1.15)),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'boba tea', 'pearl tea', 'milk tea', 'tapioca', 'taiwanese drink', 'iced tea', 'beverage',
    'cafe drink', 'straw cup', 'popping pearls', 'drink with balls in it', 'cup with a wide straw',
    'chewy pearls', 'taro milk tea', 'cold tea with milk', 'dome lid cup', 'boba shop',
    'balls at the bottom', 'suck balls through the straw', 'kids love this drink', 'matcha',
    'brown sugar milk', 'plastic cup with sealed top', 'asian cafe', 'choose sugar level',
    'add toppings', 'fruit tea', 'black balls in a cup', 'chewy drink',
  ],
  tr: [
    'incili çay', 'bubble tea', 'boba çayı', 'patlayan boba', 'tapyoka', 'sütlü çay',
    'pipetli içecek', 'tayvan çayı', 'soğuk içecek', 'bardakta toplar', 'içecek', 'kafe menüsü',
    'meyveli çay', 'kalın pipet', 'dibinde toplar olan içecek', 'buzlu sütlü çay',
    'çiğnenen toplar', 'kubbe kapaklı bardak', 'gençlerin içtiği toplu içecek',
    'içinde bilye gibi şeyler', 'pipetten top gelen', 'siyah topları olan bardak', 'babıl ti',
    'bubıl tea', 'baloncuklu içecek', 'mango patlayan top', 'kore kafesi', 'taro',
    'şeffaf plastik bardakta çay', 'topingli içecek', 'avmdeki çay standı', 'şeker oranını seç',
  ],
};
