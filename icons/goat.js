import { circle } from '#draw';

export const about = {
  name: { en: 'Goat', tr: 'Keçi' },
  topic: 'Weather and nature',
  sectors: ['food', 'books'],
  words: {
    en: ['billy goat', 'goat milk', 'livestock', 'capricorn'],
    tr: ['teke', 'oğlak', 'küçükbaş', 'keçi sütü'],
  },
};

/** One great horn swept back, beard under the chin. */
export function draw() {
  return {
    body: [
      'M10.2 5.8C13.2 6 15.2 8.4 16.2 11.6C17.2 15 18 18 18.4 22H9.6C9.8 19.4 10.6 17.4 10.2 15C9.2 15.8 8.2 16 7.2 16.4C6 17.2 4.2 17.4 3.2 16.4C2.2 15.4 2.2 14.2 2.8 13L6.4 7.8C7.4 6.4 8.6 5.8 10.2 5.8z',
    ],
    solid: [
      'M9.4 6.8C9.2 3.8 11.6 1.6 15 1.6C19.6 1.7 22.6 5.6 22.2 11.6C21 7.6 18.8 5 16 5C14.2 5 13 6 12.8 7.8z',
      'M4.6 16.4L8.8 15.4C8.8 18 8 20.4 6 22C5.4 20.2 4.8 18.4 4.6 16.4z',
    ],
    dots: [circle(9, 10.2, 1.2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'goat', 'billy goat', 'nanny goat', 'kid goat', 'goat milk', 'goat cheese', 'capricorn',
    'horned farm animal', 'bleat', 'livestock goat', 'mountain goat', 'animal with a beard',
    'goat head', 'goatee', 'goat farm', 'climbs cliffs', 'greatest of all time', 'goat horn',
    'bearded animal', 'best player ever', 'curved back horns', 'eats anything',
    'mountain climber animal', 'cashmere', 'angora wool', 'heidi', 'maa sound', 'feta milk',
  ],
  tr: [
    'keçi', 'oğlak', 'teke', 'dağ keçisi', 'keçi sütü', 'boynuzlu çiftlik hayvanı',
    'sakallı hayvan', 'oğlak burcu', 'keçi peyniri', 'melemek', 'inatçı keçi', 'küçükbaş hayvan',
    'keçi çiftliği', 'tırmanan hayvan', 'günah keçisi', 'keçi kafası', 'keçi inadı',
    'maraş dondurması sütü', 'kayalara tırmanan', 'çene sakallı hayvan', 'dağda otlayan boynuzlu',
    'çoban sürüsü', 'meee diyen', 'kurbanlık', 'ankara keçisi', 'tiftik yünü', 'çalıları yiyen',
    'gelmiş geçmiş en iyi', 'kaşmir yünü', 'arkaya kıvrık boynuz', 'heidi', 'yamaçta otlayan',
    'ezine peyniri sütü',
  ],
};
