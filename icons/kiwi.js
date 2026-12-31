import { ellipse, round } from '#draw';

export const about = {
  name: { en: 'Kiwi', tr: 'Kivi' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['kiwifruit', 'kiwi slice', 'chinese gooseberry', 'green fruit'],
    tr: ['kivi dilimi', 'yeşil meyve', 'kivi meyvesi', 'tüylü meyve'],
  },
};

/** Oval, unlike a citrus fruit: the seeds stand around a pale core. */
export function draw(p) {
  const count = p.simple ? 7 : 10;
  const turn = -35;
  const seeds = Array.from({ length: count }, (_, i) => {
    const a = (i * 2 * Math.PI) / count;
    const [u, v] = [5 * Math.cos(a), 4 * Math.sin(a)];
    const t = (turn * Math.PI) / 180;
    const [x, y] = [12 + u * Math.cos(t) - v * Math.sin(t), 12 + u * Math.sin(t) + v * Math.cos(t)];
    return ellipse(
      p.simple ? 1.2 : 1.15,
      0.65,
      (Math.atan2(y - 12, x - 12) * 180) / Math.PI,
      round(x),
      round(y),
    );
  });
  return {
    body: [ellipse(10.8, 8.8, turn)],
    dots: [ellipse(2.2, 1.3, turn), ...seeds],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kiwis', 'kiwi fruit', 'sliced kiwi', 'half a kiwi', 'fuzzy fruit', 'fruit with black seeds',
    'sour green fruit', 'vitamin c', 'fruit salad', 'smoothie ingredient', 'new zealand fruit',
    'exotic fruit', 'brown skin fruit', 'kiwi juice', 'fruit allergy', 'green flesh',
    'fuzzy brown skin', 'green with black seeds', 'vitamin c fruit', 'eat with a spoon',
    'new zealand', 'sliced green circle', 'brown outside green inside', 'fruit salad slice',
  ],
  tr: [
    'kiviler', 'yarım kivi', 'kesilmiş kivi', 'kivi suyu', 'c vitamini', 'kahverengi kabuklu meyve',
    'içi yeşil meyve', 'siyah çekirdekli meyve', 'ekşi meyve', 'meyve salatası', 'yalova kivisi',
    'egzotik meyve', 'kaşıkla yenen meyve', 'kış meyvesi', 'bağışıklık', 'meyveli yoğurt',
    'kahverengi kabuklu yeşil', 'içi yeşil siyah çekirdekli', 'dışı tüylü', 'kesilmiş yeşil meyve',
    'ortası beyaz yeşil dilim', 'yalova meyvesi', 'ekşi yeşil', 'minik siyah çekirdekler',
    'yeni zelanda', 'smoothie yeşil', 'pavlova üstü', 'yuvarlak yeşil dilim',
  ],
};
