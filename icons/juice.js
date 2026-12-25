import { capInset, circle, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Juice', tr: 'Meyve suyu' },
  topic: 'Food and drink',
  sectors: ['food', 'baby'],
  words: {
    en: ['juice box', 'fruit juice', 'juice carton'],
    tr: ['kutu meyve suyu', 'meyve nektarı', 'pipetli kutu'],
  },
};

export function draw(p) {
  const h = p.weight / 2;
  return {
    body: [path(rect(4.6, 7, 14.8, 15), p)],
    lines: [
      line(
        [
          [11, 7.4],
          [12, 2 + h],
          [round(17 - capInset(p)), 2 + h],
        ],
        evenRadius(p, 0.6),
      ),
    ],
    dots: [
      circle(12, 16, 3),
      'M12.2 12.2C12.6 10.8 13.8 10.2 15.6 10.4C15.2 12.2 13.8 12.8 12.2 12.2z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'juice', 'fruit juice', 'juice box', 'apple juice', 'orange juice', 'kids drink',
    'lunch box drink', 'carton with a straw', 'fresh juice', 'vitamin drink', 'no added sugar',
    'fruit drink', 'smoothie', 'something fruity', 'non alcoholic', 'breakfast drink',
    'thirsty kid', 'tetra pak', 'cold pressed', 'juice bar', 'detox drink', 'apple juice box',
    'cranberry', 'grape juice', 'straw poked in', 'carton drink', 'juice cleanse',
  ],
  tr: [
    'meyve suyu', 'kutu meyve suyu', 'portakal suyu', 'elma suyu', 'vişne suyu', 'kayısı nektarı',
    'pipetli içecek', 'çocuk içeceği', 'beslenme çantası', 'küçük kutu içecek', 'meyveli içecek',
    'şekersiz meyve suyu', 'taze sıkılmış', 'okul kantini', 'yüzde yüz meyve', 'kahvaltıda içilen',
    'alkolsüz içecek', 'çocuk susadı', 'meyva suyu', 'meyve kokteyli alkolsüz',
    'yanında pipeti olan', 'şeftali suyu', 'karışık meyve', 'atom içecek', 'detoks suyu',
    'sıkma portakal', 'vitamin barı', 'okula içecek', 'nar suyu', 'soğuk pres', 'kutu içecek',
    'tatlı içecek menüsü',
  ],
};
