import { circle } from '#draw';

export const about = {
  name: { en: 'Turtle', tr: 'Kaplumbağa' },
  topic: 'Weather and nature',
  sectors: ['travel', 'software'],
  words: {
    en: ['tortoise', 'slow', 'sea turtle', 'shell'],
    tr: ['tosbağa', 'yavaş', 'deniz kaplumbağası', 'kabuk'],
  },
};

/** High shell on short legs, head up. */
export function draw(p) {
  return {
    body: ['M5.4 17C5.4 9.6 8.8 4.4 13.4 4.4C18 4.4 21.4 9.6 21.4 17z'],
    solid: [
      'M7.4 16.8C5 16.8 5.4 14.4 4.4 13.6C2.8 13.4 1.8 12.2 1.8 10.6C1.8 8.8 3.2 7.6 4.8 7.6C7 7.6 7.6 9.4 7.6 11.4z' +
        (p.simple ? '' : circle(4.6, 10.4, 0.8)),
      'M7.4 16.4H11.8V18.8A2 2 0 0 1 9.8 20.8H7.4z',
      'M15 16.4H19.4V18.8A2 2 0 0 1 17.4 20.8H15z',
      'M20 14C20.6 15.4 21.4 16.1 22.4 16.3C22 17.6 21 18 20 17z',
    ],
    dots: ['M13.4 8.2L16.4 9.9V13.3L13.4 15L10.4 13.3V9.9z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turtle', 'tortoise', 'slow and steady', 'slow down', 'slow motion', 'shell', 'sea turtle',
    'terrapin', 'reduce speed', 'slow mode', 'patience', 'reptile', 'long life', 'playback speed',
    'taking it slow', 'hides in its shell', 'raced the hare', 'no hurry', 'lays eggs on the beach',
    'hard shell on its back', 'lives a hundred years', 'loggerhead', 'leatherback',
    'pet with a shell', 'snapper', 'ninja turtle', 'slow speed setting', 'save ocean animals',
  ],
  tr: [
    'kaplumbağa', 'tosbağa', 'kabuklu hayvan', 'yavaşlat', 'ağır çekim', 'deniz kaplumbağası',
    'kara kaplumbağası', 'caretta caretta', 'sabır', 'oynatma hızını düşür', 'yavaş mod',
    'uzun ömür', 'sürüngen', 'kabuğuna çekilmek', 'yavaş ama emin', 'evini sırtında taşıyan',
    'ağır ağır ilerleyen', 'acele etmeden', 'tavşanla yarışan', 'taş gibi sırtı olan',
    'kumsala yumurta bırakan', 'tosba', 'caretta', 'su kaplumbağası', 'yüz yıl yaşayan',
    'kabuklu evcil hayvan', 'iztuzu', 'yavaş çekim', 'deniz canlılarını koru', 'ninja kaplumbağa',
  ],
};
