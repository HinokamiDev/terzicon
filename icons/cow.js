import { circle, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'Cow', tr: 'İnek' },
  topic: 'Weather and nature',
  sectors: ['food'],
  words: {
    en: ['cattle', 'dairy', 'livestock', 'beef'],
    tr: ['sığır', 'büyükbaş', 'süt hayvanı', 'hayvancılık'],
  },
};

/** Ears and horns sit on the outline; the wide muzzle with its nostrils makes it a cow. */
export function draw(p) {
  const ear = 'M17.4 6.8C19 5.4 21.4 5.4 22.6 6.4C22.4 9.4 20.4 11 17.4 10.6z';
  const horn = `M15.4 5C16.8 4.8 17.4 ${round(3.4 + p.weight / 4)} 17.2 ${round(1.6 + p.weight / 2)}`;
  return {
    body: [
      'M12 4C16 4 18.4 5.8 18.4 8.8C18.4 11 18.2 12.2 18.8 13.8C19.3 15 19.6 16 19.6 17.2C19.6 20.4 16.6 22 12 22C7.4 22 4.4 20.4 4.4 17.2C4.4 16 4.7 15 5.2 13.8C5.8 12.2 5.6 11 5.6 8.8C5.6 5.8 8 4 12 4z',
    ],
    lines: [horn, mirrorPath(horn)],
    solid: [ear, mirrorPath(ear)],
    dots: [
      circle(9.4, 10.2, 1.25),
      circle(14.6, 10.2, 1.25),
      circle(9.4, 17.8, 1.1),
      circle(14.6, 17.8, 1.1),
    ],
    details: p.simple ? null : ['M4 14.4H20'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cow', 'cattle', 'dairy cow', 'moo', 'farm animal', 'livestock', 'calf', 'dairy', 'ox', 'bull',
    'milk cow', 'bovine', 'beef', 'contains milk', 'gives milk', 'cattle farm', 'grass fed',
    'cow head', 'milking', 'barn animal', 'heifer', 'holstein', 'black and white spots',
    'farm fresh milk', 'lactose', 'steak comes from', 'goes moo', 'ranch', 'pasture', 'cattle feed',
  ],
  tr: [
    'inek', 'sığır', 'büyükbaş hayvan', 'süt veren hayvan', 'möö', 'çiftlik hayvanı', 'dana',
    'öküz', 'mandıra', 'hayvancılık', 'süt sığırı', 'buzağı', 'boğa', 'inek sütü', 'dana eti',
    'büyükbaş kurban', 'besi çiftliği', 'merada otlayan', 'sarı kız', 'düve', 'süt sağmak',
    'ahırdaki hayvan', 'mööö diye bağıran', 'süt ürünleri', 'laktoz içerir', 'kasap dana',
    'memeli çiftlik hayvanı', 'siyah beyaz benekli', 'kurbanlık dana', 'köy sütü',
    'yem ve besicilik', 'sağmal inek', 'sığır filetosu',
  ],
};
