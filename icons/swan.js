import { ellipse } from '#draw';

export const about = {
  name: { en: 'Swan', tr: 'Kuğu' },
  topic: 'Weather and nature',
  sectors: ['travel', 'fashion', 'books'],
  words: {
    en: ['cygnet', 'waterfowl', 'swan lake'],
    tr: ['kuğu gölü', 'su kuşu', 'kuğu yavrusu'],
  },
};

/** Neck like an S, wing raised, afloat. */
export function draw(p) {
  return {
    body: [
      'M3.6 15.6C5 12.8 8.4 13.2 11.4 12.4C15.4 11.4 19 9.8 22 7C22.6 15 19.4 21 12 21C7.4 21 3.2 19.2 3.6 15.6z',
    ],
    solid: [
      'M6.86 5.54C7.09 4.56 9.4 3.37 9.4 6.2C9.4 8.55 4.06 9.82 3.6 15.72A1 1 0 0 0 5.6 15.88C5.95 11.39 11.79 11.04 11.8 6.2C11.79 1.43 4.92 0.65 3.94 4.86A1.5 1.5 0 0 0 6.86 5.54z' +
        (p.simple ? '' : ellipse(0.7, 0.7, 0, 7, 4)),
      'M4.4 4C3.2 5.2 2.4 6.4 2 8.2C4.6 8.2 6.6 7.6 7.2 5.6L5 3.8z',
    ],
    details: p.simple ? null : ['M18.4 13.4C16.8 16.2 13.6 17 10.4 16.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swan', 'white swan', 'cygnet', 'elegance', 'graceful', 'long neck', 'swan lake',
    'ugly duckling', 'waterfowl', 'black swan', 'elegant bird', 'lake bird', 'wedding bird',
    'mates for life', 'ballet', 'swan song', 'floats on the lake', 'swan boat', 'white lake bird',
    'tchaikovsky', 'two make a heart', 'curved neck white', 'big white duck', 'hotel towel shape',
    'romantic bird', 'ballerina', 'glides on water', 'natalie portman film',
  ],
  tr: [
    'kuğu', 'beyaz kuğu', 'uzun boyunlu kuş', 'zarafet', 'zarif', 'çirkin ördek yavrusu',
    'gölde yüzen', 'kuğu gölü', 'asil', 'siyah kuğu', 'kuğu gibi', 'kuğulu park', 'düğün kuşu',
    'bale', 'kuğu yavrusu', 'narin boyunlu', 'suda süzülen beyaz kuş', 'zarif kuş',
    'göldeki beyaz kuş', 'boynu kıvrık beyaz', 'çaykovski balesi', 'iki kuş kalp yapan',
    'aşk sembolü kuş', 'ördeğe benzeyen büyük', 'ankara parkı', 'zarif beyaz',
    'suda sessizce kayan', 'kuğular', 'ömür boyu eş', 'otel havlusu şekli', 'balerin', 'göl gezisi',
  ],
};
