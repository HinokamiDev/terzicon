import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Coffee', tr: 'Kahve' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: { en: ['cup', 'drink'], tr: ['hediye kahve', 'içecek', 'kafe', 'cafe'] },
  aliases: { sfSymbols: ['mug'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 8.8],
          [19, 8.8],
          [17.5, 22],
          [6.5, 22],
        ],
        maxRadius(p, 2),
      ),
    ],
    solid: [
      path(
        [
          [7, 2, 0.7],
          [17, 2, 0.7],
          [18, 4.4, 0],
          [20.4, 4.4, 0.5],
          [20.4, 7.6, 0.5],
          [3.6, 7.6, 0.5],
          [3.6, 4.4, 0.5],
          [6, 4.4, 0],
        ],
        maxRadius(p, 1.2),
      ),
    ],
    details: ['M5 14.8H19'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'coffee', 'coffee cup', 'cup', 'mug', 'cafe', 'hot drink', 'beverage', 'tea', 'coffee break',
    'buy me a coffee', 'steaming cup', 'coffee shop', 'free coffee', 'need to wake up',
    'lets meet at the cafe', 'java', 'morning drink', 'cappuccino', 'latte', 'fancy a cuppa',
    'tip the creator', 'mug with handle', 'take a breather', 'warm drink', 'caffeine',
  ],
  tr: [
    'kahve', 'kahve fincanı', 'fincan', 'kupa', 'sıcak içecek', 'kafe', 'hediye kahve', 'çay',
    'buharlı fincan', 'mola', 'kahve molası', 'kahve ısmarla', 'bir kahve iç', 'içecek ikramı',
    'kahveci', 'uykum geldi', 'ayılamadım', 'biraz dinleneyim', 'çay mı kahve mi', 'türk kahvesi',
    'espresso', 'bir fincan ikram', 'destek ol kahve al', 'kulplu bardak', 'dumanı tüten bardak',
    'cafede buluşalım', 'sabah içilen', 'kahvehane', 'köşedeki kafe', 'sıcak bir şey içelim',
    'bekleme salonu ikramı',
  ],
};
