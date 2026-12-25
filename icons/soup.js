import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Soup', tr: 'Çorba' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['hot soup', 'soup of the day', 'broth', 'ramen'],
    tr: ['sıcak çorba', 'mercimek', 'günün çorbası', 'dumanı tüten kase'],
  },
};

export function draw(p) {
  return {
    body: ['M2 11H22C22 16.6 19 19.8 15.6 21.4H8.4C5 19.8 2 16.6 2 11z'],
    lines: [9, 15].map(
      (x) =>
        `M${x} 8C${round(x - 1.8)} 6.4 ${round(x + 1.6)} 4.8 ${x} ${round(2.6 + capInset(p) * 0.5)}`,
    ),
    details: p.simple ? null : ['M2.6 14.8H21.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'soup', 'bowl', 'soup bowl', 'hot meal', 'broth', 'starter', 'lunch', 'warm food',
    'noodle soup', 'food menu', 'steaming bowl', 'i have a cold', 'comfort food',
    'eat with a spoon', 'chicken broth', 'tomato soup', 'lentil soup', 'chowder', 'minestrone',
    'bisque', 'homemade meal', 'soup kitchen', 'potage',
  ],
  tr: [
    'çorba', 'çorba kasesi', 'kase', 'sıcak yemek', 'dumanı tüten kase', 'öğle yemeği', 'çorbacı',
    'mercimek çorbası', 'ramen', 'şifa çorbası', 'başlangıç yemeği', 'sulu yemek', 'kaşık',
    'yemek menüsü', 'iftar çorbası', 'hastayım içim ısınsın', 'kaşıkla içilen', 'tasta sıcak yemek',
    'ezogelin', 'tarhana', 'yayla çorbası', 'işkembe', 'kelle paça', 'domates çorbası',
    'tavuk suyu', 'şorba', 'gece çorbacısı', 'günün menüsü', 'çorba içmek', 'aşevi',
    'sahurda içilen',
  ],
};
