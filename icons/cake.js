import { evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Cake', tr: 'Pasta' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['birthday cake', 'dessert', 'celebration cake'],
    tr: ['doğum günü', 'yaş pasta', 'mumlu pasta', 'tatlı'],
  },
  aliases: { sfSymbols: ['birthday.cake'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3, 11],
          [21, 11],
          [21, 21.4, 0],
          [3, 21.4, 0],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    lines: [ground(p), 'M12 11V7.4'],
    solid: ['M12 1.8C12 1.8 13.8 3.6 13.8 4.8A1.8 1.8 0 0 1 10.2 4.8C10.2 3.6 12 1.8 12 1.8z'],
    details: ['M3 15.4C5 15.4 5 17.4 7.5 17.4S10 15.4 12 15.4S14 17.4 16.5 17.4S19 15.4 21 15.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'its my birthday', 'blow out the candles', 'birthday offer', 'birthday discount', 'make a wish',
    'sweet with layers', 'frosting', 'cream cake', 'chocolate cake', 'bakery order',
    'how old are you', 'party cake', 'cake', 'birthday cake', 'birthday', 'party', 'celebration',
    'dessert', 'anniversary', 'happy birthday', 'wedding cake', 'bakery', 'date of birth',
    'candles cake',
  ],
  tr: [
    'kutlama yapacağız', 'çocuğumun doğum günü', 'üfle mumları', 'bugün benim günüm',
    'doğum günüme özel indirim', 'katlı kremalı', 'üstünde mum olan', 'kek', 'kremalı',
    'çikolatalı pasta', 'kaç yaşına girdin', 'partiye pasta', 'nice yıllara', 'yıldönümü kutlaması',
    'pasta', 'yaş pasta', 'doğum günü pastası', 'mumlu pasta', 'doğum günü', 'kutlama',
    'iyi ki doğdun', 'pasta siparişi', 'yıl dönümü', 'parti', 'tatlı', 'pastane', 'düğün pastası',
    'doğum tarihi', 'yaş günü',
  ],
};
