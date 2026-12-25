import { circle, rotatePath } from '#draw';

export const about = {
  name: { en: 'Avocado', tr: 'Avokado' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['avo', 'guacamole', 'alligator pear'],
    tr: ['guakamole', 'yeşil meyve', 'amerikan armudu'],
  },
};

// Leaning, so that it does not read as a pear.
export function draw() {
  return {
    body: [
      rotatePath(
        'M12 1.2C14.8 1.2 16 3.6 16.7 6.4C17.4 9.2 19.8 11.2 19.8 15C19.8 19.4 16.4 22.6 12 22.6C7.6 22.6 4.2 19.4 4.2 15C4.2 11.2 6.6 9.2 7.3 6.4C8 3.6 9.2 1.2 12 1.2z',
        35,
      ),
    ],
    dots: [circle(10.3, 14.4, 3)],
  };
}

export const options = { inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'avocado', 'avo', 'guacamole', 'superfood', 'healthy fats', 'vegan food', 'keto', 'diet food',
    'green fruit', 'alligator pear', 'healthy eating', 'toast topping', 'fruit with a big pit',
    'brunch', 'salad ingredient', 'plant based', 'avocado toast', 'green stuff on toast',
    'buttery green fruit', 'brown ball in the middle', 'still hard not ripe', 'hass',
    'burrito topping', 'chips and dip', 'poke bowl', 'cut in half with stone', 'good fats',
    'green mash with lime', 'clean eating',
  ],
  tr: [
    'avokado', 'yeşil meyve', 'çekirdekli meyve', 'tropik meyve', 'sağlıklı yağ', 'diyet yiyeceği',
    'vegan', 'meksika sosu', 'guakamole', 'fit beslenme', 'salata malzemesi',
    'kocaman çekirdekli meyve', 'ekmek üstü avokado', 'bitkisel beslenme', 'ketojenik',
    'kahvaltıda ekmeğe sürülen yeşil şey', 'içi yeşil kabuğu sert', 'tereyağı gibi meyve',
    'ezip limon sıkılan', 'avakado', 'avokadolu tost', 'aligator armudu', 'brunch menüsü',
    'sağlıklı tabak', 'olgunlaşmamış sert kaldı', 'ortasında koca top olan', 'yarım kesilmiş yeşil',
    'kase menü', 'glutensiz tarifler',
  ],
};
