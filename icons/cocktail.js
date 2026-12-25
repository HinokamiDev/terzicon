import { circle, ground } from '#draw';

export const about = {
  name: { en: 'Cocktail', tr: 'Kokteyl' },
  topic: 'Food and drink',
  sectors: ['food', 'travel'],
  words: {
    en: ['martini', 'mixed drink', 'long drink'],
    tr: ['martini', 'karışık içki', 'aperatif'],
  },
};

export function draw(p) {
  return {
    body: ['M2 7H22L12 17.2z'],
    // The garnish stays above the rim, where it does not fill up the narrow glass.
    lines: ['M12 16V21', ground(p, 6.4, 17.6), 'M11.6 8L15 4.4'],
    solid: [circle(16.4, 3.6, 2.2)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cocktail', 'martini glass', 'cocktail glass', 'mixed drink', 'party', 'nightlife',
    'drinks menu', 'bartender', 'alcohol', 'happy hour', 'cocktail bar', 'cocktail hour',
    'aperitif', 'rooftop bar', 'ladies night', 'welcome drink', 'adults only',
    'drinks with friends', 'margarita', 'shaken not stirred', 'olive on a stick', 'girls night out',
    'mocktail', 'bachelorette', 'bar menu', 'mixologist', 'stemmed v glass', 'sundowner',
    'daiquiri', 'fancy drink',
  ],
  tr: [
    'kokteyl', 'kokteyl kadehi', 'martini bardağı', 'içki bardağı', 'üçgen kadeh', 'barmen',
    'parti içeceği', 'gece hayatı', 'içki menüsü', 'karışım içecek', 'alkollü içecek',
    'kokteyl menüsü', 'akşam eğlencesi', 'kokteyl bar', 'aperitif', 'hoş geldin içeceği',
    'akşam çıkalım', 'mojito', 'otel barı', 'çatı barı', 'koktil', 'sek martini', 'zeytinli içki',
    'içine zeytin atılan', 'bir şeyler içelim', 'barda ne içsem', 'cin tonik', 'v şeklinde bardak',
    'bekarlığa veda', 'shaker', 'alkolsüz kokteyl', 'düğün kokteyli', 'miksoloji',
    'james bond içkisi',
  ],
};
